import argparse
from datetime import datetime, timezone
import json
import os
import re
import sys
import time
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()


def init_gemini():
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        print("Error: GEMINI_API_KEY no encontrada en variables de entorno.")
        sys.exit(1)
    return genai.Client(api_key=api_key)


def load_db(db_path="data/liturgia_db.js"):
    if not os.path.exists(db_path):
        return {}
    try:
        with open(db_path, "r", encoding="utf-8") as f:
            content = f.read().strip()
        json_str = re.sub(r"^window\.liturgiaData\s*=\s*", "", content)
        json_str = re.sub(r";\s*$", "", json_str)
        return json.loads(json_str)
    except Exception as exc:
        print(f"Advertencia leyendo {db_path}: {exc}")
        return {}


def save_db(db, db_path="data/liturgia_db.js"):
    os.makedirs(os.path.dirname(db_path), exist_ok=True)
    with open(db_path, "w", encoding="utf-8") as f:
        f.write("window.liturgiaData = ")
        json.dump(db, f, indent=2, ensure_ascii=False)
        f.write(";\n")


def generate_beuron_woodcut(client, target_date, titulo_celebracion, inscripcion, lectura_1_cita, evangelio_cita):
    """Genera el grabado xilográfico 4:3 estilo Misal Romano / Escuela de Beuron."""
    os.makedirs("public/arte", exist_ok=True)
    rel_url = f"/arte/{target_date}.jpg"
    out_file = f"public{rel_url}"
    if os.path.exists(out_file) and os.path.getsize(out_file) > 10_000:
        return rel_url

    titulo_corto = re.sub(r"\s+", " ", (titulo_celebracion or "Liturgia del Día")).strip().upper()[:42]
    epigrafe = re.sub(r"\s+", " ", (inscripcion or "")).strip().strip('"').strip("“”")

    img_prompt = (
        "Ilustración litúrgica plana y frontal de página completa estilo grabado xilográfico "
        "monástico del Misal Romano clásico y la Escuela de Beuron sobre textura de papel algodón "
        "color crema marfil (#FAF7F2), ejecutada exclusivamente en negro carbón (#231F20), "
        "rojo rúbrica litúrgico (#922728) y detalles discretos de lámina de oro mate (#8C6535). "
        f"Composición simétrica, hierática y serena sin perspectiva fotográfica ni 3D que articula "
        f"el misterio bíblico de {titulo_celebracion} ({lectura_1_cita} y {evangelio_cita}), "
        "sin altar lateral con cáliz salvo que el Evangelio sea estrictamente eucarístico. "
        "En la cartela inferior integrada al marco geométrico, tipografía romana clásica solo en español "
        "(cero latín, cero números): arriba en rojo rúbrica mayúsculas "
        f"'{titulo_corto}' y debajo en tinta negra entre comillas dobles: '“{epigrafe}”'. "
        "Trazo limpio de grabado sacro, sin marcas de agua."
    )

    for model_name in ("imagen-3.0-generate-002", "imagen-3.0-fast-generate-001"):
        try:
            res = client.models.generate_images(
                model=model_name,
                prompt=img_prompt,
                config=types.GenerateImagesConfig(
                    number_of_images=1,
                    aspect_ratio="4:3",
                    output_mime_type="image/jpeg",
                ),
            )
            if res and getattr(res, "generated_images", None):
                img_bytes = res.generated_images[0].image.image_bytes
                with open(out_file, "wb") as img_f:
                    img_f.write(img_bytes)
                print(f"Grabado Beuron 4:3 generado en {out_file}")
                return rel_url
        except Exception as exc:
            print(f"Aviso: {model_name} no disponible ({exc}); intentando respaldo.")
    return "/arte/default_beuron.jpg"


def prompt_gemini_for_day(client, db, target_date, generate_image=True):
    if target_date not in db:
        db[target_date] = {"fecha": target_date, "liturgia_palabra": {}, "liturgia_eucaristica": {}}

    # Fuente canónica obligatoria: public/data/misal_oficial.json (CEM México)
    oficial_path = os.path.join("public", "data", "misal_oficial.json")
    if os.path.exists(oficial_path):
        try:
            with open(oficial_path, "r", encoding="utf-8") as mf:
                oficial_all = json.load(mf)
            if target_date in oficial_all:
                of_day = oficial_all[target_date]
                db[target_date].update(
                    {
                        k: v
                        for k, v in of_day.items()
                        if k in ("titulo_celebracion", "celebracion", "tiempo_liturgico", "grado", "color", "liturgia_palabra")
                        and v
                    }
                )
        except Exception as exc:
            print(f"Aviso leyendo {oficial_path}: {exc}")

    dia_data = db[target_date]
    palabra = dia_data.get("liturgia_palabra", {})

    titulo = dia_data.get("titulo_celebracion") or f"Celebración Litúrgica {target_date}"
    tiempo = dia_data.get("tiempo_liturgico") or "Tiempo Ordinario"
    grado = dia_data.get("grado") or "Feria"
    color = dia_data.get("color") or "Verde"

    p1 = palabra.get("primera_lectura", {})
    sal = palabra.get("salmo_responsorial", {})
    p2 = palabra.get("segunda_lectura", {})
    ev = palabra.get("evangelio", {})

    es_domingo = ("domingo" in grado.lower()) or ("solemnidad" in grado.lower()) or (
        datetime.strptime(target_date, "%Y-%m-%d").weekday() == 6
    )

    prompt = f"""
Ejecuta el Motor Homilético, Patrístico, Visual y Narrativo (v12.0 — Cura de Almas y Grabado de Misal Romano) para la Parroquia de San Pedro Apóstol en Ciudad de Allende, Nuevo León (Arquidiócesis de Monterrey, Año Jubilar 250 Años).

DATOS LITÚRGICOS DEL DÍA:
- Fecha: {target_date}
- Celebración: {titulo} ({grado} · {tiempo} · Color {color})
- Primera Lectura ({p1.get('cita', 'Según calendario CEM')}): {p1.get('texto', '')[:1800]}
- Salmo Responsorial ({sal.get('cita', '')} · R/. {sal.get('respuesta', '')}): {sal.get('texto', '')[:900]}
- Segunda Lectura ({p2.get('cita', 'No aplica en feria')}): {p2.get('texto', '')[:1400]}
- Evangelio ({ev.get('cita', 'Según calendario CEM')}): {ev.get('texto', '')[:2200]}

REGLA CANÓNICA INQUEBRANTABLE SOBRE LAS LECTURAS:
- Comenta, cita y construye toda la homilía y el bisturí exegético EXCLUSIVAMENTE sobre las lecturas exactas entregadas arriba (Primera Lectura, Salmo, Segunda Lectura si existe, y Evangelio).
- QUEDA ESTRICTAMENTE PROHIBIDO sustituir o mencionar lecturas opcionales o de otro ciclo litúrgico (por ejemplo, si la Primera Lectura entregada es Génesis y la Segunda es Hebreos, NUNCA menciones Sirácide ni Colosenses).
- El campo "citas_lecturas" debe reflejar exactamente las citas entregadas arriba. Solo si algún texto bíblico viene completamente vacío podrás consultar las lecturas del Leccionario Romano de México (CEM) para {target_date}.

LEYES GLOBALES OBLIGATORIAS:
1. 100% en español llano, sobrio y encarnado (cero latín, cero emojis, cero saludos clericales como "Queridos hermanos" o "La liturgia hoy nos invita", cero jerga psicológica como "ego", "resiliencia", "sanar", "espacio seguro", "zona de confort", cero muletillas recicladas como "sostener máscaras" o "manos vacías", cero tono de pedestal).
2. Cura de almas: elige UN solo Padre de la Iglesia o maestro espiritual verdaderamente pertinente al nudo dramático de hoy (rotando entre Juan Crisóstomo, Basilio Magno, Cirilo de Alejandría, Orígenes, Ambrosio, León Magno, Bernardo, Agustín, Gregorio Magno, Beda el Venerable, Ignacio de Loyola, Teresa de Jesús, Juan de la Cruz) como medicina espiritual, mostrando primero qué obra la gracia de Dios antes de cualquier deber moral.
3. En "homilia_adultos", entrega 3 párrafos fluidos (400 a 500 palabras en total) incluyendo exactamente 3 oraciones clave envueltas en **negritas** (Anclas de Ambón: apertura vital + verdad central del Evangelio + sentencia mistagógica en el Altar).
4. En "homilia_ninos", {"entrega una adaptación de 3 párrafos para niños de 7 a 11 años (Misa de 10:00 AM en Allende) fiel a todas las lecturas, cálida y sin regaños escolares" if es_domingo else "entrega un arreglo vacío [] si es feria entre semana"}.
5. En "medula_espiritual", un párrafo contemplativo de 50 a 70 palabras cerrando con una pregunta interior en segunda persona ("tú").
6. En "inscripcion_autonoma", una sentencia clara y autónoma de 6 a 12 palabras comprensible en 3 segundos fuera de contexto (sin citas numéricas ni latín).
7. Incluye también síntesis pastorales breves y originales (no copias literales extensas) de cada lectura para lectura móvil en caso de que el fiel consulte el resumen del día, moniciones litúrgicas breves y 4 peticiones de Oración de los Fieles arraigadas en la Iglesia, México, los enfermos/adultos mayores y la comunidad de Allende.

Responde ÚNICAMENTE con un objeto JSON válido con esta estructura exacta:
{{
  "titulo_celebracion_oficial": "...",
  "citas_lecturas": "1ª Lectura · Salmo · (2ª Lectura) · Evangelio",
  "monicion_entrada": "...",
  "monicion_primera_lectura": "...",
  "monicion_segunda_lectura": "...",
  "monicion_evangelio": "...",
  "sintesis_lecturas": {{
    "primera_lectura": {{"cita": "...", "sintesis": "..."}},
    "salmo_responsorial": {{"cita": "...", "respuesta": "...", "sintesis": "..."}},
    "segunda_lectura": {{"cita": "...", "sintesis": "..."}},
    "evangelio": {{"cita": "...", "sintesis": "..."}}
  }},
  "oracion_colecta_guia": "...",
  "oracion_fieles": ["...", "...", "...", "..."],
  "bisturi_exegetico": {{
    "lecturas": "...",
    "raiz_y_contexto": "...",
    "conflicto_y_arco": "...",
    "luz_patristica": "..."
  }},
  "homilia_adultos": ["Párrafo 1...", "Párrafo 2...", "Párrafo 3..."],
  "homilia_ninos": ["Párrafo 1...", "Párrafo 2...", "Párrafo 3..."],
  "medula_espiritual": "...",
  "inscripcion_autonoma": "...",
  "notebooklm_narrativo": "...",
  "notebooklm_visual": "..."
}}
"""

    data_ia = None
    for attempt in range(3):
        try:
            response = client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    temperature=0.65,
                ),
            )
            raw = (response.text or "").strip()
            match = re.search(r"\{.*\}", raw, re.DOTALL)
            data_ia = json.loads(match.group(0) if match else raw)
            break
        except Exception as exc:
            print(f"Intento {attempt + 1}/3 falló en Gemini: {exc}")
            if attempt < 2:
                time.sleep(3)
            else:
                return False

    if not data_ia:
        return False

    sint = data_ia.get("sintesis_lecturas", {})
    grabado_url = "/arte/default_beuron.jpg"
    if generate_image:
        grabado_url = generate_beuron_woodcut(
            client=client,
            target_date=target_date,
            titulo_celebracion=data_ia.get("titulo_celebracion_oficial") or titulo,
            inscripcion=data_ia.get("inscripcion_autonoma", ""),
            lectura_1_cita=sint.get("primera_lectura", {}).get("cita", p1.get("cita", "")),
            evangelio_cita=sint.get("evangelio", {}).get("cita", ev.get("cita", "")),
        )

    # Limpiar negritas Markdown para la vista plana de atril de LiturgiaPro, conservándolas en motor_homiletico
    plain_homily = [re.sub(r"\*\*(.*?)\*\*", r"\1", p) for p in data_ia.get("homilia_adultos", [])]

    if "primera_lectura" in palabra and data_ia.get("monicion_primera_lectura"):
        palabra["primera_lectura"]["monicion"] = data_ia["monicion_primera_lectura"]
    if "segunda_lectura" in palabra and data_ia.get("monicion_segunda_lectura"):
        palabra["segunda_lectura"]["monicion"] = data_ia["monicion_segunda_lectura"]
    if "evangelio" in palabra and data_ia.get("monicion_evangelio"):
        palabra["evangelio"]["monicion"] = data_ia["monicion_evangelio"]

    dia_data["titulo_celebracion"] = data_ia.get("titulo_celebracion_oficial") or titulo
    dia_data["monicion_entrada"] = data_ia.get("monicion_entrada")
    dia_data["reflexion_homiletica"] = plain_homily
    dia_data["oracion_fieles"] = data_ia.get("oracion_fieles", [])
    dia_data["grabado_url"] = grabado_url
    dia_data["motor_homiletico"] = {
        "bisturi_exegetico": data_ia.get("bisturi_exegetico", {}),
        "homilia_adultos": data_ia.get("homilia_adultos", []),
        "homilia_ninos": data_ia.get("homilia_ninos", []),
        "medula_espiritual": data_ia.get("medula_espiritual", ""),
        "inscripcion_autonoma": data_ia.get("inscripcion_autonoma", ""),
        "notebooklm_narrativo": data_ia.get("notebooklm_narrativo", ""),
        "notebooklm_visual": data_ia.get("notebooklm_visual", ""),
        "sintesis_lecturas": sint,
        "oracion_colecta_guia": data_ia.get("oracion_colecta_guia", ""),
    }

    # Construir citas oficiales determinísticas desde el Misal/Leccionario CEM si están presentes
    citas_partes = [
        p1.get("cita", "").strip(),
        sal.get("cita", "").strip(),
        p2.get("cita", "").strip(),
        ev.get("cita", "").strip(),
    ]
    citas_oficiales = " · ".join([c for c in citas_partes if c])

    # Exportar JSON ligero diario para React (public/data/dias/YYYY-MM-DD.json)
    os.makedirs("public/data/dias", exist_ok=True)
    day_payload = {
        "fecha": target_date,
        "compilado_en": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "titulo_celebracion": dia_data["titulo_celebracion"],
        "tiempo_liturgico": tiempo,
        "color": color,
        "grado": grado,
        "citas_lecturas": citas_oficiales or data_ia.get("citas_lecturas", ""),
        "monicion_entrada": dia_data["monicion_entrada"],
        "oracion_colecta": dia_data.get("oracion_colecta") or data_ia.get("oracion_colecta_guia", ""),
        "oracion_fieles": dia_data["oracion_fieles"],
        "grabado_url": grabado_url,
        "motor_homiletico": dia_data["motor_homiletico"],
    }
    with open(f"public/data/dias/{target_date}.json", "w", encoding="utf-8") as jf:
        json.dump(day_payload, jf, indent=2, ensure_ascii=False)

    return day_payload


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Motor Homilético Diario para LiturgiaPro")
    parser.add_argument("--date", required=True, help="Fecha YYYY-MM-DD")
    parser.add_argument("--no-image", action="store_true", help="Omitir generación de grabado 4:3")
    args = parser.parse_args()

    client = init_gemini()
    db = load_db()
    payload = prompt_gemini_for_day(client, db, args.date, generate_image=not args.no_image)
    if payload:
        save_db(db)
        with open("public/data/boletin_hoy.json", "w", encoding="utf-8") as hf:
            json.dump(payload, hf, indent=2, ensure_ascii=False)
        print(f"Boletín diario compilado con éxito para {args.date}.")
    else:
        sys.exit(1)
