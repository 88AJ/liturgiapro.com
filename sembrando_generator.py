"""
Generador automático del Boletín Parroquial «Sembrando» (4 páginas)
Parroquia San Pedro Apóstol · Allende, Nuevo León · Arquidiócesis de Monterrey

Fuentes automáticas semanales:
  - Página 1: Carta a la Comunidad (lecturas del domingo vigente, firmada por los tres sacerdotes)
              + Nuestra Oración (Intención mensual del Papa / Iglesia en México)
  - Página 2: «Reflexionemos» (Conferencia del Episcopado Mexicano — cem.org.mx + canal WhatsApp CEM)
              + «Cuestiones» (Pastoral Siglo XXI — pastoralsiglo21.org / arquidiocesismty.org + Facebook)
  - Página 3: «Actualidad» y «Pastoral» (Arquidiócesis de Monterrey — arquidiocesismty.org)
  - Página 4: «¡Sonríe!» (humor blanco parroquial que rota automáticamente)
              (Los Servicios, Avisos Parroquiales y Subsidios PDF se leen en vivo de
               public/parroquias/san-pedro-allende.json, avisos.json y subsidios.json)
"""

import argparse
from datetime import datetime, timedelta, timezone
import html
import json
import os
import re
import xml.etree.ElementTree as ET

import requests
from bs4 import BeautifulSoup
from google.genai import types

from gemini_liturgo import init_gemini, load_db

CEM_WHATSAPP_URL = "https://whatsapp.com/channel/0029Vb7Jt3MCBtxCuMqSKq3f"
PASTORAL_SIGLO21_FB_URL = "https://www.facebook.com/PastoralSiglo21/"
ARQUI_MTY_URL = "https://www.arquidiocesismty.org/"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (compatible; SembrandoBoletinBot/1.0; "
        "+https://liturgiapro.com/#allende)"
    ),
    "Accept": "application/rss+xml, application/xml, text/xml, text/html;q=0.9, */*;q=0.8",
}

# Intenciones mensuales de oración del Papa (Red Mundial de Oración del Papa)
POPE_INTENTIONS = {
    "2026-12": {
        "origen": "Intención del Papa · Diciembre 2026",
        "titulo": "Por las familias monoparentales",
        "intencion": (
            "Oremos por las familias que experimentan la ausencia de una madre o un padre, "
            "para que encuentren apoyo y acompañamiento en la Iglesia, y ayuda y fortaleza "
            "en la fe durante los tiempos difíciles."
        ),
    },
    "2027-01": {
        "origen": "Intención del Papa · Enero 2027",
        "titulo": "Por el descubrimiento de la fuerza de la oración",
        "intencion": (
            "Oremos para que todos en la Iglesia descubramos el poder de la oración como "
            "encuentro personal con el Señor, que transforma nuestro corazón y el mundo."
        ),
    },
    "2027-02": {
        "origen": "Intención del Papa · Febrero 2027",
        "titulo": "Por las familias en dificultad",
        "intencion": (
            "Oremos por las familias que atraviesan pruebas económicas, enfermedad o división, "
            "para que encuentren consuelo, solidaridad y esperanza en la comunidad cristiana."
        ),
    },
    "2027-03": {
        "origen": "Intención del Papa · Marzo 2027",
        "titulo": "Por la reconciliación y la paz en México y el mundo",
        "intencion": (
            "Oremos para que el Espíritu Santo impulse caminos de conversión, justicia y paz "
            "en nuestros pueblos y fortalezca a quienes trabajan por la reconciliación."
        ),
    },
}

MESES_ES = [
    "",
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
]


def get_target_sunday(ref_date: datetime) -> datetime:
    """Devuelve el domingo vigente de la edición (hoy si es domingo, o el próximo domingo)."""
    days_ahead = (6 - ref_date.weekday()) % 7
    return ref_date + timedelta(days=days_ahead)


def get_liturgical_cycle(dt: datetime) -> str:
    """Calcula el ciclo dominical romano (A, B o C) a partir del 1.er Domingo de Adviento."""
    christmas = datetime(dt.year, 12, 25)
    # 4.° domingo de Adviento es el domingo anterior o igual al 24 de diciembre
    days_since_sunday = (christmas.weekday() + 1) % 7
    fourth_advent = christmas - timedelta(days=days_since_sunday if days_since_sunday != 0 else 7)
    first_advent = fourth_advent - timedelta(days=21)
    lit_year = dt.year + 1 if dt.date() >= first_advent.date() else dt.year
    return {1: "Ciclo A", 2: "Ciclo B", 0: "Ciclo C"}[lit_year % 3]


def format_spanish_date(dt: datetime) -> str:
    return f"{dt.day} de {MESES_ES[dt.month]} de {dt.year}"


def clean_html_text(raw: str, max_chars: int = 900) -> str:
    if not raw:
        return ""
    soup = BeautifulSoup(raw, "html.parser")
    text = soup.get_text(" ", strip=True)
    text = html.unescape(text)
    text = re.sub(r"\s+", " ", text).strip()
    return text[:max_chars]


def fetch_rss_items(feed_urls: list[str], limit: int = 4) -> list[dict]:
    """Lee artículos recientes de feeds WordPress/RSS con tolerancia a fallos."""
    for url in feed_urls:
        try:
            resp = requests.get(url, headers=HEADERS, timeout=12)
            if resp.status_code != 200 or not resp.content:
                continue
            root = ET.fromstring(resp.content)
            items = []
            # RSS 2.0
            for item in root.findall(".//item")[:limit]:
                title = (item.findtext("title") or "").strip()
                link = (item.findtext("link") or "").strip()
                pub = (item.findtext("pubDate") or "").strip()
                desc = item.findtext("description") or ""
                content_encoded = item.findtext("{http://purl.org/rss/1.0/modules/content/}encoded") or ""
                body = clean_html_text(content_encoded or desc, max_chars=1200)
                if title and link:
                    items.append(
                        {
                            "titulo": html.unescape(title),
                            "url": link,
                            "fecha": pub,
                            "extracto": body,
                        }
                    )
            if items:
                return items
        except Exception as exc:
            print(f"Aviso leyendo RSS {url}: {exc}")
    return []


def fetch_html_headlines(page_url: str, domain_hint: str, limit: int = 4) -> list[dict]:
    """Respaldo HTML ligero si el RSS del sitio estuviera deshabilitado."""
    try:
        resp = requests.get(page_url, headers=HEADERS, timeout=12)
        if resp.status_code != 200:
            return []
        soup = BeautifulSoup(resp.text, "html.parser")
        seen = set()
        items = []
        for article in soup.find_all(["article", "h2", "h3"]):
            a = article.find("a", href=True) if article.name != "a" else article
            if not a:
                continue
            href = a["href"].strip()
            title = re.sub(r"\s+", " ", a.get_text(" ", strip=True)).strip()
            if len(title) < 20 or href in seen:
                continue
            if href.startswith("/"):
                href = page_url.rstrip("/") + href
            if domain_hint not in href:
                continue
            seen.add(href)
            p_tag = article.find("p") if article.name == "article" else None
            extracto = clean_html_text(str(p_tag), 450) if p_tag else title
            items.append({"titulo": title, "url": href, "fecha": "", "extracto": extracto})
            if len(items) >= limit:
                break
        return items
    except Exception as exc:
        print(f"Aviso leyendo HTML {page_url}: {exc}")
        return []


def gather_official_sources() -> dict:
    """Recolecta artículos recientes de CEM, Pastoral Siglo XXI y Arquidiócesis de Monterrey."""
    cem_items = fetch_rss_items(
        ["https://cem.org.mx/feed/", "https://cem.org.mx/category/comunicados/feed/"],
        limit=4,
    ) or fetch_html_headlines("https://cem.org.mx/", "cem.org.mx", limit=4)

    ps21_items = fetch_rss_items(
        ["https://pastoralsiglo21.org/feed/", "https://www.pastoralsiglo21.org/feed/"],
        limit=4,
    ) or fetch_html_headlines("https://pastoralsiglo21.org/", "pastoralsiglo21.org", limit=4)

    arqui_items = fetch_rss_items(
        ["https://www.arquidiocesismty.org/feed/", "https://arquidiocesismty.org/feed/"],
        limit=6,
    ) or fetch_html_headlines("https://www.arquidiocesismty.org/", "arquidiocesismty.org", limit=6)

    print(
        f"Fuentes recolectadas -> CEM: {len(cem_items)} | "
        f"Pastoral Siglo XXI: {len(ps21_items)} | Arquidiócesis MTY: {len(arqui_items)}"
    )
    return {
        "cem": cem_items,
        "pastoral_siglo21": ps21_items,
        "arquidiocesis_mty": arqui_items,
    }


def load_sunday_liturgy(sunday_key: str, db: dict | None = None) -> dict:
    """Obtiene los datos litúrgicos del domingo priorizando siempre public/data/misal_oficial.json (CEM)."""
    merged: dict = {"fecha": sunday_key}

    dia_path = os.path.join("public", "data", "dias", f"{sunday_key}.json")
    if os.path.exists(dia_path):
        try:
            with open(dia_path, "r", encoding="utf-8") as f:
                merged.update(json.load(f))
        except Exception:
            pass

    if db and sunday_key in db:
        merged.update(db[sunday_key])

    # Fuente única de verdad para lecturas proclamadas: misal_oficial.json
    oficial_path = os.path.join("public", "data", "misal_oficial.json")
    if os.path.exists(oficial_path):
        try:
            with open(oficial_path, "r", encoding="utf-8") as f:
                oficial_all = json.load(f)
            if sunday_key in oficial_all:
                of_day = oficial_all[sunday_key]
                merged.update(of_day)
                lp = of_day.get("liturgia_palabra") or {}
                citas_parts = []
                for key in ("primera_lectura", "salmo_responsorial", "segunda_lectura", "evangelio"):
                    blk = lp.get(key) or {}
                    if blk.get("cita"):
                        citas_parts.append(blk["cita"].strip())
                if citas_parts:
                    merged["citas_lecturas"] = " · ".join(citas_parts)
        except Exception as exc:
            print(f"Aviso leyendo {oficial_path} en sembrando_generator: {exc}")

    return merged


def get_pope_intention_for_date(dt: datetime) -> dict:
    ym = dt.strftime("%Y-%m")
    if ym in POPE_INTENTIONS:
        return POPE_INTENTIONS[ym]
    mes_nombre = MESES_ES[dt.month].capitalize()
    return {
        "origen": f"Intención de Oración de la Iglesia · {mes_nombre} {dt.year}",
        "titulo": "Por la Iglesia, la paz en México y nuestras familias",
        "intencion": (
            "Oremos en comunión con el Santo Padre y con la Iglesia en México, "
            "para que el Señor fortalezca la fe de nuestras familias, bendiga las vocaciones "
            "y nos conceda la paz en nuestra comunidad."
        ),
    }


def parse_json_response(raw_text: str) -> dict:
    cleaned = raw_text.strip()
    cleaned = re.sub(r"^```json\s*", "", cleaned)
    cleaned = re.sub(r"^```\s*", "", cleaned)
    cleaned = re.sub(r"\s*```$", "", cleaned)
    return json.loads(cleaned)


def compile_sembrando(client, ref_date: datetime, db: dict | None = None, force: bool = False) -> dict | None:
    """Compila la edición semanal de «Sembrando» (4 páginas) para el domingo vigente."""
    sunday_dt = get_target_sunday(ref_date)
    sunday_key = sunday_dt.strftime("%Y-%m-%d")
    out_path = os.path.join("public", "parroquias", "sembrando.json")

    if not force and os.path.exists(out_path):
        try:
            with open(out_path, "r", encoding="utf-8") as existing_f:
                existing = json.load(existing_f)
            if existing.get("edicion", {}).get("domingo_fecha") == sunday_key:
                print(
                    f"Boletín «Sembrando» ya está actualizado para el domingo {sunday_key}; "
                    "se conserva la edición vigente (usa --force para regenerar)."
                )
                return existing
        except Exception:
            pass

    print(f"\n=============================================")
    print(f"COMPILANDO BOLETÍN «SEMBRANDO» PARA DOMINGO: {sunday_key}")
    print(f"=============================================")

    sources = gather_official_sources()
    liturgia = load_sunday_liturgy(sunday_key, db)
    pope_intention = get_pope_intention_for_date(sunday_dt)

    week_end = sunday_dt + timedelta(days=6)
    periodo_texto = (
        f"Semana del {sunday_dt.day} de {MESES_ES[sunday_dt.month]} al "
        f"{week_end.day} de {MESES_ES[week_end.month]} de {week_end.year}"
    )

    titulo_liturgico = liturgia.get("titulo_celebracion") or f"Domingo {format_spanish_date(sunday_dt)}"
    citas_lecturas = liturgia.get("citas_lecturas") or "Según el Leccionario Romano de México (CEM)"
    color_liturgico = liturgia.get("color") or "Blanco"
    ciclo = liturgia.get("ciclo") or get_liturgical_cycle(sunday_dt)

    lp = liturgia.get("liturgia_palabra") or {}
    p1_txt = ((lp.get("primera_lectura") or {}).get("texto") or "")[:900]
    p1_cita = (lp.get("primera_lectura") or {}).get("cita") or ""
    sal_resp = (lp.get("salmo_responsorial") or {}).get("respuesta") or ""
    sal_cita = (lp.get("salmo_responsorial") or {}).get("cita") or ""
    p2_txt = ((lp.get("segunda_lectura") or {}).get("texto") or "")[:900]
    p2_cita = (lp.get("segunda_lectura") or {}).get("cita") or ""
    ev_txt = ((lp.get("evangelio") or {}).get("texto") or "")[:1200]
    ev_cita = (lp.get("evangelio") or {}).get("cita") or ""

    prompt = f"""
Eres el editor del boletín parroquial semanal «Sembrando» de la Parroquia San Pedro Apóstol en Allende, Nuevo León (Arquidiócesis de Monterrey, Año Jubilar 250 Años 1777–2027).

DATOS DE ESTA EDICIÓN:
- Domingo de la edición: {sunday_key} ({format_spanish_date(sunday_dt)})
- Celebración litúrgica: {titulo_liturgico} ({ciclo} · Color {color_liturgico})
- Lecturas exactas proclamadas este domingo: {citas_lecturas}
  * Primera Lectura ({p1_cita}): {p1_txt}
  * Salmo ({sal_cita}): R. {sal_resp}
  * Segunda Lectura ({p2_cita}): {p2_txt}
  * Evangelio ({ev_cita}): {ev_txt}
- Intención oficial del mes: {json.dumps(pope_intention, ensure_ascii=False)}

REGLA CANÓNICA INQUEBRANTABLE:
- En la Carta a la Comunidad comenta EXCLUSIVAMENTE las lecturas exactas entregadas arriba. NUNCA menciones ni sustituyas por lecturas de otro ciclo litúrgico (por ejemplo, no menciones Sirácide ni Colosenses si las lecturas entregadas son Génesis y Hebreos).

ARTÍCULOS RECIENTES RECOLECTADOS DE FUENTES OFICIALES (usa SOLO datos reales de estos resúmenes; si alguna lista viene vacía, redacta una reflexión fiel a la Iglesia en México / Arquidiócesis de Monterrey y al tiempo litúrgico actual sin inventar enlaces ni fechas falsas):
- CEM (Conferencia del Episcopado Mexicano): {json.dumps(sources["cem"], ensure_ascii=False)[:3200]}
- Pastoral Siglo XXI (periódico oficial de la Arquidiócesis de Monterrey): {json.dumps(sources["pastoral_siglo21"], ensure_ascii=False)[:3200]}
- Arquidiócesis de Monterrey (arquidiocesismty.org): {json.dumps(sources["arquidiocesis_mty"], ensure_ascii=False)[:4200]}

REGLAS EDITORIALES ESTRICTAS:
1. Español de México cálido, claro, pastoral y cercano para familias de Allende, N.L. Cero tono robótico, cero latín innecesario, cero emojis.
2. PÁGINA 1 — «Carta a la Comunidad»:
   - NUNCA pongas "Nuestro Párroco" ni hables en primera persona singular ("yo"), porque en la parroquia sirven tres sacerdotes (Párroco y dos Vicarios). Habla siempre en primera persona plural ("nosotros", "tus sacerdotes") como una carta pastoral cercana a los cristianos de San Pedro Apóstol comentando las lecturas de este domingo.
   - 3 a 4 párrafos claros y humanos (260 a 340 palabras en total), con título atractivo y firma colectiva: "Con afecto y bendición, tus sacerdotes de la Parroquia San Pedro Apóstol".
   - Incluye «Nuestra Oración» basada en la intención del mes del Papa / México proporcionada arriba (una oración breve de 2 a 3 párrafos cortos cerrando con "Amén.").
3. PÁGINA 2 — «Reflexionemos» (CEM) y «Cuestiones» (Pastoral Siglo XXI / Arquidiócesis de Monterrey):
   - En «Reflexionemos»: toma el mensaje o comunicado más pertinente de la CEM (o de la Arquidiócesis si CEM vino vacío) y preséntalo en 3 párrafos claros de lectura familiar (180 a 230 palabras). Conserva el enlace real `url` si vino en la lista; si no, usa "https://cem.org.mx/".
   - En «Cuestiones»: formula una pregunta clara de fe o vida cristiana inspirada en Pastoral Siglo XXI o en la Arquidiócesis de Monterrey (ej. "¿Cómo vivir...?" o "¿Qué significa...?") y respóndela con claridad catequética en 3 párrafos breves (180 a 230 palabras). Conserva el enlace real si vino en la lista; si no, usa "https://www.arquidiocesismty.org/".
4. PÁGINA 3 — «Actualidad» y «Pastoral» (Arquidiócesis de Monterrey):
   - En «Actualidad»: sintetiza una noticia o comunicado reciente de `arquidiocesismty.org` en 3 párrafos breves (170 a 220 palabras) y conserva su `url` real (o "https://www.arquidiocesismty.org/").
   - En «Pastoral»: sintetiza un segundo tema pastoral de la Arquidiócesis de Monterrey (o sobre la solemnidad/fiesta próxima y el Año Jubilar 250 Años) en 3 párrafos breves (170 a 220 palabras) y conserva su `url` real (o "https://www.arquidiocesismty.org/").
5. PÁGINA 4 — «¡Sonríe!»:
   - Entrega exactamente 2 chistes blancos, cortos, simpáticos y familiares aptos para toda la comunidad parroquial.

Responde ÚNICAMENTE con un objeto JSON válido con esta estructura exacta:
{{
  "pagina1": {{
    "etiqueta": "Carta a la Comunidad",
    "titulo_carta": "...",
    "subtitulo_liturgico": "{titulo_liturgico}",
    "citas_lecturas": "{citas_lecturas}",
    "carta_parrafos": ["...", "...", "...", "..."],
    "firma": "Con afecto y bendición, tus sacerdotes · Parroquia San Pedro Apóstol",
    "oracion_mes": {{
      "etiqueta": "Nuestra Oración",
      "origen": "{pope_intention['origen']}",
      "titulo": "{pope_intention['titulo']}",
      "intencion": "{pope_intention['intencion']}",
      "parrafos": ["...", "..."]
    }}
  }},
  "pagina2": {{
    "reflexionemos": {{
      "etiqueta": "Reflexionemos",
      "fuente": "Iglesia en México · CEM",
      "titulo": "...",
      "parrafos": ["...", "...", "..."],
      "enlace_articulo": "https://cem.org.mx/",
      "enlace_canal": "{CEM_WHATSAPP_URL}",
      "texto_canal": "Canal oficial de WhatsApp CEM"
    }},
    "cuestiones": {{
      "etiqueta": "Cuestiones",
      "fuente": "Pastoral Siglo XXI · Arquidiócesis de Monterrey",
      "pregunta": "...",
      "parrafos": ["...", "...", "..."],
      "enlace_articulo": "https://pastoralsiglo21.org/",
      "enlace_canal": "{PASTORAL_SIGLO21_FB_URL}",
      "texto_canal": "Pastoral Siglo XXI en Facebook"
    }}
  }},
  "pagina3": {{
    "actualidad": {{
      "etiqueta": "Actualidad",
      "fuente": "Arquidiócesis de Monterrey",
      "titulo": "...",
      "parrafos": ["...", "...", "..."],
      "enlace_articulo": "{ARQUI_MTY_URL}"
    }},
    "pastoral": {{
      "etiqueta": "Pastoral",
      "fuente": "Arquidiócesis de Monterrey",
      "titulo": "...",
      "parrafos": ["...", "...", "..."],
      "enlace_articulo": "{ARQUI_MTY_URL}"
    }}
  }},
  "pagina4": {{
    "sonrie": {{
      "etiqueta": "¡Sonríe!",
      "chistes": ["...", "..."]
    }}
  }}
}}
"""

    generated = None
    for model_name in ("gemini-2.5-flash", "gemini-2.5-pro"):
        try:
            response = client.models.generate_content(
                model=model_name,
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    temperature=0.55,
                ),
            )
            generated = parse_json_response(response.text)
            print(f"Boletín «Sembrando» generado con {model_name}.")
            break
        except Exception as exc:
            print(f"Aviso generando «Sembrando» con {model_name}: {exc}")

    if not generated:
        print("Error: no se pudo generar «Sembrando» en esta corrida; se conserva el archivo previo.")
        return None

    payload = {
        "nombre": "Sembrando",
        "subtitulo": "Boletín Parroquial · Parroquia San Pedro Apóstol, Allende, N.L.",
        "compilado_en": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "edicion": {
            "anio": sunday_dt.year,
            "mes_anio": f"{MESES_ES[sunday_dt.month].upper()} DE {sunday_dt.year}",
            "periodo_texto": periodo_texto,
            "domingo_fecha": sunday_key,
            "domingo_etiqueta": f"Domingo {format_spanish_date(sunday_dt)}",
            "titulo_liturgico": titulo_liturgico,
            "color_liturgico": color_liturgico,
            "ciclo": ciclo,
            "citas_lecturas": citas_lecturas,
        },
        "pagina1": generated.get("pagina1", {}),
        "pagina2": generated.get("pagina2", {}),
        "pagina3": generated.get("pagina3", {}),
        "pagina4": generated.get("pagina4", {}),
    }

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)

    archive_dir = os.path.join("public", "parroquias", "ediciones")
    os.makedirs(archive_dir, exist_ok=True)
    archive_path = os.path.join(archive_dir, f"sembrando-{sunday_key}.json")
    with open(archive_path, "w", encoding="utf-8") as af:
        json.dump(payload, af, indent=2, ensure_ascii=False)

    print(f"Boletín «Sembrando» guardado en {out_path} y archivado en {archive_path}")
    return payload


def main():
    parser = argparse.ArgumentParser(description="Compilador automático del Boletín Sembrando")
    parser.add_argument(
        "--date",
        type=str,
        default=datetime.now().strftime("%Y-%m-%d"),
        help="Fecha de referencia YYYY-MM-DD (toma el domingo vigente)",
    )
    parser.add_argument("--force", action="store_true", help="Regenera aunque la edición del domingo ya exista")
    args = parser.parse_args()

    ref_date = datetime.strptime(args.date, "%Y-%m-%d")
    client = init_gemini()
    db = load_db()
    compile_sembrando(client, ref_date, db=db, force=args.force)


if __name__ == "__main__":
    main()
