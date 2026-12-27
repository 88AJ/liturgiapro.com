import argparse
from datetime import datetime, timedelta, timezone
import json
import os
import re

from gemini_liturgo import init_gemini, load_db, prompt_gemini_for_day, save_db

# Importaciones opcionales tolerantes a fallos para que un bloqueo de scraping en GitHub Actions nunca detenga el cron diario
try:
    from ordo_parser import extract_ordo_for_date
except Exception:
    extract_ordo_for_date = None

try:
    from scraper_motor import extract_cem_data, extract_usccb_data
except Exception:
    extract_cem_data = None
    extract_usccb_data = None

try:
    from misal_rag import extract_misal_prayers
except Exception:
    extract_misal_prayers = None

try:
    from liturgia_pdf_parser import get_tomo_for_date, parse_with_gemini
except Exception:
    get_tomo_for_date = None
    parse_with_gemini = None

try:
    from sembrando_generator import compile_sembrando
except Exception:
    compile_sembrando = None

try:
    from misal_cem_sync import sync_current_month
except Exception:
    sync_current_month = None

try:
    from usccb_sync import sync_usccb_range
except Exception:
    sync_usccb_range = None


def compile_day(client, date_obj, db, generate_image=False):
    date_key = date_obj.strftime("%Y-%m-%d")
    print(f"\n=============================================")
    print(f"COMPILANDO LITURGIA Y BOLETÍN DIARIO: {date_key}")
    print(f"=============================================")

    if date_key not in db:
        db[date_key] = {"fecha": date_key, "liturgia_palabra": {}, "liturgia_eucaristica": {}}

    # 1. Ordo local (si existe)
    ordo = None
    if extract_ordo_for_date:
        try:
            ordo = extract_ordo_for_date(date_key)
        except Exception as exc:
            print(f"Aviso en ordo_parser ({date_key}): {exc}")

    if ordo:
        t_low = ordo.get("titulo_primario", "").lower()
        tiempo = "Tiempo Ordinario"
        if "navidad" in t_low:
            tiempo = "Navidad"
        elif "adviento" in t_low:
            tiempo = "Adviento"
        elif "cuaresma" in t_low:
            tiempo = "Cuaresma"
        elif "pascua" in t_low:
            tiempo = "Pascua"
        db[date_key]["tiempo_liturgico"] = tiempo
        db[date_key]["titulo_celebracion"] = ordo.get("titulo_primario", "")
        db[date_key]["color"] = ordo.get("color", "Verde").capitalize()
        db[date_key]["grado"] = ordo.get("grado", "Feria")
        grado_l = db[date_key]["grado"].lower()
        db[date_key]["gloria"] = any(x in grado_l for x in ("domingo", "fiesta", "solemnidad"))

    # 2. Lecturas (tolerante a bloqueos de IP / Cloudflare)
    if extract_cem_data:
        try:
            data_es = extract_cem_data(date_obj) or {}
            for key in ("primera_lectura", "salmo_responsorial", "segunda_lectura", "evangelio"):
                if key in data_es and data_es[key]:
                    db[date_key]["liturgia_palabra"].setdefault(key, {}).update(data_es[key])
        except Exception as exc:
            print(f"Aviso: scraper CEM omitido por red ({exc}); Gemini usará referencias canónicas.")

    if extract_usccb_data:
        try:
            data_en = extract_usccb_data(date_obj) or {}
            for key in ("primera_lectura", "salmo_responsorial", "segunda_lectura", "evangelio"):
                if key in data_en and data_en[key]:
                    db[date_key]["liturgia_palabra"].setdefault(key, {}).update(data_en[key])
        except Exception as exc:
            print(f"Aviso: scraper USCCB omitido ({exc}).")

    # 3. Eucología del Misal PDF local (si existe)
    if extract_misal_prayers and ordo and ordo.get("misal_paginas"):
        try:
            eucologia = extract_misal_prayers(date_key, ordo)
            if eucologia:
                db[date_key]["oracion_colecta"] = eucologia.get("oracion_colecta")
                db[date_key]["antifona_entrada"] = eucologia.get("antifona_entrada")
                euc = db[date_key].setdefault("liturgia_eucaristica", {})
                euc["oracion_ofrendas"] = eucologia.get("oracion_ofrendas")
                euc["antifona_comunion"] = eucologia.get("antifona_comunion")
                euc["oracion_despues_comunion"] = eucologia.get("oracion_despues_comunion")
        except Exception as exc:
            print(f"Aviso en misal_rag: {exc}")

    # 4. Liturgia de las Horas (opcional si existen URIs)
    uris_path = "data/tomos_uris.json"
    if parse_with_gemini and get_tomo_for_date and os.path.exists(uris_path):
        try:
            with open(uris_path, "r", encoding="utf-8") as uf:
                uris = json.load(uf)
            tomo = get_tomo_for_date(date_obj)
            horas_data = parse_with_gemini(client, date_obj, tomo, uris)
            if horas_data:
                if "laudes" in horas_data:
                    db[date_key]["laudes"] = horas_data["laudes"]
                if "visperas" in horas_data:
                    db[date_key]["visperas"] = horas_data["visperas"]
        except Exception as exc:
            print(f"Aviso en Liturgia de las Horas: {exc}")

    # 5. Motor Homilético v12.0 + Grabado 4:3 + Exportación JSON del Boletín Diario
    payload = prompt_gemini_for_day(client, db, date_key, generate_image=generate_image)
    return payload


def main():
    parser = argparse.ArgumentParser(description="Compilador Diario LiturgiaPro + San Pedro Apóstol")
    parser.add_argument("--start", type=str, required=True, help="YYYY-MM-DD")
    parser.add_argument("--end", type=str, required=True, help="YYYY-MM-DD")
    parser.add_argument("--ahead-images", type=int, default=2, help="Días desde hoy para generar grabado 4:3")
    parser.add_argument("--force-sembrando", action="store_true", help="Fuerza la regeneración semanal de Sembrando")
    args = parser.parse_args()

    start_date = datetime.strptime(args.start, "%Y-%m-%d")
    end_date = datetime.strptime(args.end, "%Y-%m-%d")

    client = init_gemini()
    db = load_db()

    # 0. Sincronizar textos oficiales del Misal Romano y Leccionario de México (CEM) + USCCB (Inglés)
    misal_oficial = {}
    if sync_current_month:
        try:
            misal_oficial = sync_current_month("public/data/misal_oficial.json")
            for k, entry in misal_oficial.items():
                db.setdefault(k, {}).update(entry)
        except Exception as exc:
            print(f"Aviso sincronizando misal oficial CEM: {exc}")

    if sync_usccb_range:
        try:
            month_start = start_date.replace(day=1).strftime("%Y-%m-%d")
            sync_usccb_range("public/data/misal_usccb.json", start_iso=month_start, days_count=40)
        except Exception as exc:
            print(f"Aviso sincronizando lecturas USCCB (Inglés): {exc}")

    today_payload = None
    curr = start_date
    day_idx = 0
    while curr <= end_date:
        gen_img = (day_idx < args.ahead_images) or (curr.weekday() == 6)
        payload = compile_day(client, curr, db, generate_image=gen_img)
        if day_idx == 0 and payload:
            today_payload = payload
        save_db(db)
        curr += timedelta(days=1)
        day_idx += 1

    os.makedirs("public/data", exist_ok=True)
    if today_payload:
        today_payload["compilado_en"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        with open("public/data/boletin_hoy.json", "w", encoding="utf-8") as hf:
            json.dump(today_payload, hf, indent=2, ensure_ascii=False)

    if compile_sembrando:
        try:
            compile_sembrando(client, start_date, db=db, force=args.force_sembrando)
        except Exception as exc:
            print(f"Aviso compilando Boletín «Sembrando»: {exc}")

    print("\nCompilación diaria de LiturgiaPro finalizada correctamente.")


if __name__ == "__main__":
    main()
