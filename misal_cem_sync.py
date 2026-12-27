"""
Sincronizador del Misal Romano y Leccionario Oficial de México (CEM)
Extrae únicamente los textos litúrgicos puros del mes publicado (Antífonas,
Oraciones del Misal, Lecturas, Salmo, Aclamación y Evangelio), sin referencias
diocesanas locales, y los guarda en public/data/misal_oficial.json.
"""

import argparse
from datetime import datetime
import html
import json
import os
import re
import time

from bs4 import BeautifulSoup
import requests

SOURCE_URL_TEMPLATE = "https://arquidiocesisgdl.org/lectura_dia{day}.php"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (compatible; LiturgiaProCEMSync/1.0; "
        "+https://liturgiapro.com)"
    ),
    "Accept": "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
}

MESES_MAP = {
    "enero": 1,
    "febrero": 2,
    "marzo": 3,
    "abril": 4,
    "mayo": 5,
    "junio": 6,
    "julio": 7,
    "agosto": 8,
    "septiembre": 9,
    "setiembre": 9,
    "octubre": 10,
    "noviembre": 11,
    "diciembre": 12,
}

DIAS_SEMANA = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
    "Domingo",
]

SECTION_MARKERS = [
    ("antifona_entrada", r"^ANT[IÍ]FONA\s+DE\s+ENTRADA\b"),
    ("oracion_colecta", r"^ORACI[OÓ]N\s+COLECTA\b"),
    ("primera_lectura", r"^PRIMERA\s+LECTURA\b"),
    ("salmo_responsorial", r"^SALMO\s+RESPONSORIAL\b"),
    ("segunda_lectura", r"^SEGUNDA\s+LECTURA\b"),
    ("secuencia", r"^SECUENCIA\b"),
    ("aclamacion_evangelio", r"^ACLAMACI[OÓ]N\s+ANTES\s+DEL\s+EVANGELIO\b"),
    ("evangelio", r"^EVANGELIO\b"),
    ("oracion_fieles", r"^ORACI[OÓ]N\s+DE\s+LOS\s+FIELES\b"),
    ("reflexion", r"^REFLEXI[OÓ]N\b"),
    ("oracion_ofrendas", r"^ORACI[OÓ]N\s+SOBRE\s+LAS\s+OFRENDAS\b"),
    ("prefacio", r"^PREFACIO\b"),
    ("antifona_comunion", r"^ANT[IÍ]FONA\s+DE\s+LA\s+COMUNI[OÓ]N\b"),
    ("oracion_comunion", r"^ORACI[OÓ]N\s+DESPU[EÉ]S\s+DE\s+LA\s+COMUNI[OÓ]N\b"),
    ("stop", r"^ACTIVIDAD\s+DIOCESANA\b"),
]

FORBIDDEN_DIOCESE_RE = re.compile(
    r"(?i)(arquidi[oó]cesis\s+de\s+guadalajara|guadalajara|zapopan|cardenal|jalisco|"
    r"santuario\s+de\s+los\s+m[aá]rtires|decanato\s+de\s+|alfredo\s+r\.\s+plascencia|"
    r"arquidiocesisgdl\.org|todos\s+los\s+derechos\s+reservados)"
)


def expand_missal_conclusion(text: str, is_colecta: bool = False) -> str:
    """Expande las conclusiones abreviadas del Misal Romano Mexicano (3.ª ed. típica)."""
    t = (text or "").strip()
    if not t:
        return t
    # Quitar notas rubricales que a veces vienen al final de la oración
    t = re.sub(
        r"\s*(?:Si\s+se\s+utiliza\s+el\s+Canon\s+romano|En\s+el\s+Canon\s+Romano|"
        r"En\s+las\s+otras\s+Plegarias\s+eucar[ií]sticas|Cuando\s+se\s+usa\s+la\s+Plegaria|"
        r"Puede\s+utilizarse\s+la\s+f[oó]rmula\s+de\s+bendici[oó]n)[\s\S]*$",
        "",
        t,
        flags=re.I,
    ).strip()
    t = re.sub(
        r"Por\s+nuestro\s+Se[ñn]or\s+Jesucristo(?:\.{2,}|…)$",
        "Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.",
        t,
        flags=re.I,
    )
    t = re.sub(
        r"[EÉ]l,?\s+que\s+vive\s+y\s+reina(?:\.{2,}|…)$",
        "Él, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.",
        t,
        flags=re.I,
    )
    t = re.sub(
        r"T[uú],?\s+que\s+vives\s+y\s+reinas(?:\.{2,}|…)$",
        "Tú, que vives y reinas con Dios Padre en la unidad del Espíritu Santo y eres Dios por los siglos de los siglos.",
        t,
        flags=re.I,
    )
    t = re.sub(
        r"Por\s+Jesucristo(?:\.{2,}|…)$",
        "Por Jesucristo, nuestro Señor.",
        t,
        flags=re.I,
    )
    return t


def clean_celebration_title(raw: str) -> str:
    """Limpia referencias editoriales (MR pp., Lecc., LH, Moniciones) del título litúrgico."""
    t = (raw or "").strip()
    t = re.sub(r"\s*MR\s+pp?\.\s*[\s\S]*$", "", t, flags=re.I)
    t = re.sub(r"\s*/\s*Lecc[\s\S]*$", "", t, flags=re.I)
    t = re.sub(r"\s*LH\s+[\s\S]*$", "", t, flags=re.I)
    t = re.sub(r"\s*MISA\s+DE\s+NOCHE\s+BUENA\s+MONICIONES[\s\S]*$", "", t, flags=re.I)
    t = re.sub(r"\s*MONICIONES:[\s\S]*$", "", t, flags=re.I)
    t = re.sub(r"\s*\[Se\s+omite[^\]]*\]", "", t, flags=re.I)
    t = re.sub(r"\s*¡Oh\s+[\s\S]*$", "", t)
    t = re.sub(r"\s*Esta\s+venerable[\s\S]*$", "", t)
    t = re.sub(r"\s+", " ", t).strip(" ,.;:")
    return t


def clean_liturgical_body(text: str) -> str:
    """Elimina artefactos de raspado ([Forma] breve], Palabra de Dios, Se dice Credo, etc.)."""
    t = (text or "").strip()
    # Unir corchetes rotos de Forma breve / larga
    t = re.sub(r"^\s*\[?\s*Forma\s*\]?\s*\n*\s*(?:breve|larga)\s*\]\s*", "", t, flags=re.I)
    t = re.sub(r"^\s*\[\s*Forma\s+(?:breve|larga)\s*\]\s*", "", t, flags=re.I)
    # Quitar número de versículo suelto al principio (ej. "1, 1-8 Este es el principio...")
    t = re.sub(r"^\s*\d{1,3}\s*,\s*\d{1,3}(?:[\-\.\s;\d]*)?(?=[A-ZÁÉÍÓÚÑ¡¿“\"])", "", t)
    # Cortar cualquier bloque de Credo u Oración de los Fieles pegado al final del Evangelio
    t = re.split(r"\n+\s*(?:Se\s+dice\s*\n*\s*Credo|ORACI[OÓ]N\s+DE\s+LOS\s+FIELES)\b", t, maxsplit=1, flags=re.I)[0]
    # Quitar cierre redundante "Palabra de Dios." / "Palabra del Señor." (lo muestra la plantilla del Misal)
    t = re.sub(r"\s*(?:Palabra\s+de\s+Dios|Palabra\s+del\s+Se[ñn]or)\.?\s*$", "", t, flags=re.I)
    return t.strip()


def parse_oracion_fieles_lines(lines: list[str]) -> list[str]:
    peticiones: list[str] = []
    for l in sanitize_paragraphs(lines):
        if re.match(r"^(?:\d+[\.\)]\s*|[-•❖]\s*)", l):
            pet = re.sub(r"^(?:\d+[\.\)]\s*|[-•❖]\s*)", "", l).strip()
            if len(pet) > 15:
                peticiones.append(pet)
    return peticiones


def clean_line(text: str) -> str:
    t = html.unescape(text or "")
    t = t.replace("\xa0", " ").replace("\r", "")
    t = re.sub(r"\s+", " ", t).strip()
    return t


def sanitize_paragraphs(lines: list[str]) -> list[str]:
    out = []
    for line in lines:
        c = clean_line(line)
        if not c:
            continue
        if FORBIDDEN_DIOCESE_RE.search(c):
            continue
        out.append(c)
    return out


def detect_color(text: str) -> str:
    low = text.lower()
    if "rosa" in low:
        return "Rosa"
    if "rojo" in low:
        return "Rojo"
    if "morado" in low:
        return "Morado"
    if "blanco" in low or "azul" in low:
        return "Blanco"
    if "verde" in low:
        return "Verde"
    return "Verde"


def detect_rank(header_lines: list[str], is_sunday: bool) -> str:
    joined = " ".join(header_lines).lower()
    if "solemnidad" in joined:
        return "Solemnidad"
    if "fiesta" in joined:
        return "Fiesta"
    if is_sunday:
        return "Domingo"
    if "memoria libre" in joined or "m. libre" in joined:
        return "Memoria Libre"
    if "memoria" in joined:
        return "Memoria Obligatoria"
    return "Feria"


def detect_season(iso_date: str, title: str, color: str) -> str:
    dt = datetime.strptime(iso_date, "%Y-%m-%d")
    t_low = title.lower()
    if "adviento" in t_low:
        return "Adviento"
    if "cuaresma" in t_low or "ceniza" in t_low:
        return "Cuaresma"
    if "semana santa" in t_low or "ramos" in t_low or "viernes santo" in t_low or "jueves santo" in t_low:
        return "Semana Santa"
    if "pascua" in t_low or "resurrección" in t_low or "pentecostés" in t_low or "ascensión" in t_low:
        return "Pascua"
    if "navidad" in t_low or "natividad" in t_low or "sagrada familia" in t_low or "epifanía" in t_low or "santa maría, madre de dios" in t_low:
        if dt.month == 12 and 25 <= dt.day <= 31:
            return "Octava de Navidad"
        return "Navidad"
    if dt.month == 12 and 25 <= dt.day <= 31:
        return "Octava de Navidad"
    if dt.month == 1 and dt.day <= 10:
        return "Navidad"
    if dt.month == 12 and dt.day < 25 and color in ("Morado", "Rosa"):
        return "Adviento"
    return "Tiempo Ordinario"


def parse_reading_block(lines: list[str], default_title: str) -> dict | None:
    cleaned = sanitize_paragraphs(lines)
    if not cleaned:
        return None

    # Unir corchetes partidos: "[", "Texto", "]" -> "[Texto]"
    merged: list[str] = []
    i = 0
    while i < len(cleaned):
        if cleaned[i] == "[" and i + 2 < len(cleaned) and cleaned[i + 2] == "]":
            merged.append(f"[{cleaned[i + 1]}]")
            i += 3
        elif cleaned[i] == "[" and i + 1 < len(cleaned):
            merged.append(f"[{cleaned[i + 1].rstrip(']')}]")
            i += 2
        else:
            merged.append(cleaned[i])
            i += 1

    resumen_titulo = ""
    idx = 0
    if merged and merged[0].startswith("[") and merged[0].endswith("]"):
        resumen_titulo = merged[0].strip("[] ").strip()
        idx = 1

    # Fórmula del libro + cita bíblica
    formula = ""
    versiculos = ""
    if idx < len(merged):
        first = merged[idx]
        if re.match(r"(?i)^(del |de la |lectura )", first):
            formula = first
            idx += 1
            if idx < len(merged) and re.match(r"^[\d,\.;:\-\sa-zA-ZáéíóúñÁÉÍÓÚÑ]+$", merged[idx]) and len(merged[idx]) <= 45 and re.search(r"\d", merged[idx]):
                versiculos = merged[idx]
                idx += 1
        elif re.search(r"\d", first) and len(first) <= 60:
            versiculos = first
            idx += 1

    body_lines = [l for l in merged[idx:] if l not in ("R.",)]
    texto = clean_liturgical_body("\n\n".join(body_lines))
    if not texto:
        return None

    cita = f"{formula} {versiculos}".strip() if (formula or versiculos) else default_title
    titulo = resumen_titulo or default_title
    return {
        "titulo": titulo,
        "cita": cita,
        "texto": texto,
    }


def parse_salmo_block(lines: list[str]) -> dict | None:
    cleaned = sanitize_paragraphs(lines)
    if not cleaned:
        return None
    cita = "Salmo Responsorial"
    respuesta = ""
    estrofas: list[str] = []
    idx = 0
    if idx < len(cleaned) and re.search(r"(?i)salmo|c[aá]ntico|is\s*\d|lc\s*\d|ex\s*\d|dn\s*\d", cleaned[idx]) and len(cleaned[idx]) <= 60:
        cita_raw = cleaned[idx]
        cita_raw = re.sub(r"(?i)^del\s+salmo\s+", "Salmo ", cita_raw).strip()
        if re.match(r"^(Lc|Is|Ex|Dn|1\s*S)\b", cita_raw):
            cita_raw = f"Cántico ({cita_raw})"
        cita = cita_raw
        idx += 1
    if idx < len(cleaned) and re.match(r"(?i)^R[\./]?\s*", cleaned[idx]):
        respuesta = re.sub(r"(?i)^R[\./]?\s*", "", cleaned[idx]).strip()
        idx += 1
    for line in cleaned[idx:]:
        if line in ("R.", "R/.", "R"):
            continue
        estrofas.append(line)
    if not respuesta and estrofas:
        respuesta = estrofas.pop(0)
    return {
        "cita": cita,
        "respuesta": respuesta,
        "texto": "\n\n".join(estrofas).strip(),
    }


def parse_aclamacion_block(lines: list[str]) -> dict | None:
    cleaned = sanitize_paragraphs(lines)
    if not cleaned:
        return None
    cita = ""
    idx = 0
    if len(cleaned) >= 2 and re.search(r"\d", cleaned[0]) and len(cleaned[0]) <= 35 and not cleaned[0].lower().startswith("r."):
        cita = cleaned[0]
        idx = 1
    texto = "\n".join(cleaned[idx:]).strip()
    result = {"texto": texto}
    if cita:
        result["cita"] = cita
    return result


def parse_gdl_html(raw_html: str) -> dict | None:
    soup = BeautifulSoup(raw_html, "html.parser")
    entrada = soup.select_one("div.entrada")
    if not entrada:
        return None

    # Encontrar el título de la fecha (ej. "26 de diciembre del 2026")
    date_iso = None
    date_div = None
    for div in entrada.find_all("div", id="titu"):
        txt = clean_line(div.get_text(" ", strip=True))
        m = re.search(r"(\d{1,2})\s+de\s+([a-záéíóúñ]+)\s+de(?:l)?\s+(\d{4})", txt, re.I)
        if m:
            d = int(m.group(1))
            mes_name = m.group(2).lower()
            y = int(m.group(3))
            if mes_name in MESES_MAP:
                date_iso = f"{y:04d}-{MESES_MAP[mes_name]:02d}-{d:02d}"
                date_div = div
                break

    if not date_iso or not date_div:
        return None

    # Extraer todas las líneas de texto que siguen a date_div dentro de entrada
    siblings_html = []
    for sib in date_div.find_next_siblings():
        siblings_html.append(str(sib))
    block_soup = BeautifulSoup("".join(siblings_html), "html.parser")
    for tag in block_soup(["script", "style"]):
        tag.decompose()
    raw_lines = [clean_line(l) for l in block_soup.get_text("\n").splitlines()]
    lines = [l for l in raw_lines if l]

    # Dividir por secciones
    header_lines: list[str] = []
    sections: dict[str, list[str]] = {}
    current_sec: str | None = None

    for line in lines:
        matched_sec = None
        for sec_key, pattern in SECTION_MARKERS:
            if re.match(pattern, line, re.I):
                matched_sec = sec_key
                break
        if matched_sec == "stop":
            break
        if matched_sec:
            current_sec = matched_sec
            sections.setdefault(current_sec, [])
            # Si hay texto en la misma línea después de ":" (ej. "REFLEXIÓN: ..."), conservarlo
            rest = re.sub(r"^[^:]+:\s*", "", line) if ":" in line else ""
            if rest and rest.lower() != line.lower():
                sections[current_sec].append(rest)
            continue

        if current_sec is None:
            header_lines.append(line)
        else:
            sections[current_sec].append(line)

    if not sections.get("primera_lectura") or not sections.get("evangelio"):
        return None

    dt = datetime.strptime(date_iso, "%Y-%m-%d")
    is_sunday = dt.weekday() == 6

    # Encabezado: día, color, título de celebración
    color = "Verde"
    titulo_parts: list[str] = []
    resena_parts: list[str] = []
    for h in header_lines:
        low = h.lower()
        if re.match(r"^\d{1,2}[°º]?\s+(lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo)\b", low):
            continue
        if re.match(r"^(blanco|rojo|verde|morado|rosa|azul)(\s*(/|o)\s*(blanco|rojo|verde|morado|rosa|azul))*$", low):
            color = detect_color(h)
            continue
        if re.match(r"^MR\s+p\.", h, re.I) or "lecc." in low:
            continue
        if h.startswith("[") and h.endswith("]"):
            continue
        if len(h) > 130:
            resena_parts.append(h)
        else:
            titulo_parts.append(h)

    titulo_raw = " ".join(titulo_parts).strip()
    titulo_raw = re.sub(r",\s*", ", ", titulo_raw)
    titulo_raw = re.sub(r"\s+", " ", titulo_raw).strip(" ,")
    titulo_raw = re.sub(r"^(FIESTA|SOLEMNIDAD|MEMORIA|MEMORIA LIBRE|MEMORIA OBLIGATORIA),\s*", lambda m: f"{m.group(1).title()}: ", titulo_raw, flags=re.I)
    titulo_raw = clean_celebration_title(titulo_raw)
    if not titulo_raw:
        titulo_raw = f"Feria del {dt.day} de {list(MESES_MAP.keys())[dt.month - 1]}"

    grado = detect_rank(header_lines, is_sunday)
    tiempo = detect_season(date_iso, titulo_raw, color)

    # Antífona de entrada + Gloria
    ant_entrada_lines = sanitize_paragraphs(sections.get("antifona_entrada", []))
    gloria_explicit = None
    ant_entrada_clean = []
    i = 0
    while i < len(ant_entrada_lines):
        l = ant_entrada_lines[i]
        joined_pair = f"{l} {ant_entrada_lines[i + 1]}" if i + 1 < len(ant_entrada_lines) else l
        if re.match(r"(?i)^se\s+dice\s+gloria", joined_pair):
            gloria_explicit = True
            if re.match(r"(?i)^se\s+dice$", l):
                i += 2
                continue
            i += 1
            continue
        if re.match(r"(?i)^no\s+se\s+dice\s+gloria", joined_pair):
            gloria_explicit = False
            i += 1
            continue
        if re.match(r"(?i)^gloria\.?$", l):
            i += 1
            continue
        ant_entrada_clean.append(l)
        i += 1

    # Si la primera línea de la antífona es solo la cita bíblica (ej. "Lc 2, 16"), la ponemos al final entre paréntesis
    if len(ant_entrada_clean) >= 2 and len(ant_entrada_clean[0]) <= 28 and re.search(r"\d", ant_entrada_clean[0]):
        antifona_entrada = f"{' '.join(ant_entrada_clean[1:])} ({ant_entrada_clean[0]})"
    else:
        antifona_entrada = " ".join(ant_entrada_clean).strip()

    # Oración colecta
    oracion_colecta = expand_missal_conclusion(
        " ".join(sanitize_paragraphs(sections.get("oracion_colecta", []))).strip(),
        is_colecta=True,
    )

    # Lecturas
    primera = parse_reading_block(sections.get("primera_lectura", []), "Primera Lectura")
    salmo = parse_salmo_block(sections.get("salmo_responsorial", []))
    segunda = parse_reading_block(sections.get("segunda_lectura", []), "Segunda Lectura")
    aclamacion = parse_aclamacion_block(sections.get("aclamacion_evangelio", []))
    evangelio = parse_reading_block(sections.get("evangelio", []), "Santo Evangelio")
    oracion_fieles = parse_oracion_fieles_lines(sections.get("oracion_fieles", []))

    # Credo detection in evangelio/reflexion/header
    all_text_lower = " ".join(lines).lower()
    if "se dice credo" in all_text_lower:
        credo = True
    else:
        credo = is_sunday or grado == "Solemnidad"

    if gloria_explicit is not None:
        gloria = gloria_explicit
    else:
        in_penitential = tiempo in ("Adviento", "Cuaresma", "Semana Santa")
        gloria = grado in ("Solemnidad", "Fiesta") or (is_sunday and not in_penitential)

    # Oración sobre las ofrendas y Prefacio
    ofrendas_lines = sanitize_paragraphs(sections.get("oracion_ofrendas", []))
    prefacio_lines = sanitize_paragraphs(sections.get("prefacio", []))
    prefacio_obj = None
    ofrendas_clean = []
    in_prefacio = False
    for l in ofrendas_lines:
        if re.match(r"(?i)^prefacio\b", l):
            in_prefacio = True
            pref_title = re.sub(r",?\s*pp?\.\s*[\d\-\[\]\s\.]+$", "", l).strip(" .")
            prefacio_obj = {
                "titulo": pref_title,
                "texto": f"Se emplea el {pref_title} del Misal Romano.",
            }
        elif in_prefacio:
            prefacio_lines.append(l)
        else:
            ofrendas_clean.append(l)
    if prefacio_lines:
        if not prefacio_obj:
            prefacio_obj = {"titulo": "Prefacio propio", "texto": "\n\n".join(prefacio_lines)}
        else:
            prefacio_obj["texto"] = "\n\n".join(prefacio_lines)
    ofrendas_raw = " ".join(ofrendas_clean).strip()
    m_pref = re.search(r"\s*(En\s+verdad\s+es\s+justo\s+y\s+necesario[\s\S]+)$", ofrendas_raw, re.I)
    if m_pref:
        ofrendas_raw = ofrendas_raw[: m_pref.start()].strip()
        pref_inline = m_pref.group(1).strip()
        if not prefacio_obj:
            prefacio_obj = {"titulo": "Prefacio propio", "texto": pref_inline}
        else:
            prefacio_obj["texto"] = pref_inline
    oracion_ofrendas = expand_missal_conclusion(ofrendas_raw)

    # Antífona de comunión
    ant_com_lines = sanitize_paragraphs(sections.get("antifona_comunion", []))
    if len(ant_com_lines) >= 2 and len(ant_com_lines[0]) <= 28 and re.search(r"\d", ant_com_lines[0]):
        antifona_comunion = f"{' '.join(ant_com_lines[1:])} ({ant_com_lines[0]})"
    else:
        antifona_comunion = " ".join(ant_com_lines).strip()

    # Oración después de la comunión
    oracion_comunion = expand_missal_conclusion(
        " ".join(sanitize_paragraphs(sections.get("oracion_comunion", []))).strip()
    )

    # Reflexión limpia (sin referencias diocesanas ajenas)
    reflexion_lines = sanitize_paragraphs(sections.get("reflexion", []))

    liturgia_palabra = {
        "primera_lectura": primera,
        "salmo_responsorial": salmo,
        "aclamacion_evangelio": aclamacion or {"texto": "R. Aleluya, aleluya."},
        "evangelio": evangelio,
    }
    if segunda:
        liturgia_palabra["segunda_lectura"] = segunda

    day_entry = {
        "fecha": date_iso,
        "dia_semana": DIAS_SEMANA[dt.weekday()],
        "tiempo_liturgico": tiempo,
        "color": color,
        "grado": grado,
        "titulo_celebracion": titulo_raw,
        "celebracion": titulo_raw,
        "fuente_oficial": "Misal Romano y Leccionario Oficial de México (CEM)",
        "antifona_entrada": antifona_entrada,
        "gloria": gloria,
        "oracion_colecta": oracion_colecta,
        "liturgia_palabra": liturgia_palabra,
        "credo": credo,
        "oracion_ofrendas": oracion_ofrendas,
        "antifona_comunion": antifona_comunion,
        "oracion_comunion": oracion_comunion,
    }
    if prefacio_obj:
        day_entry["prefacio"] = prefacio_obj
    if oracion_fieles:
        day_entry["oracion_fieles"] = oracion_fieles
    if reflexion_lines:
        day_entry["reflexion_homiletica"] = reflexion_lines
    if resena_parts:
        day_entry["monicion_entrada"] = resena_parts[0]

    return day_entry


def sync_current_month(out_path="public/data/misal_oficial.json", days_range=range(1, 32)) -> dict:
    existing = {}
    if os.path.exists(out_path):
        try:
            with open(out_path, "r", encoding="utf-8") as f:
                existing = json.load(f)
        except Exception:
            existing = {}

    synced = 0
    for d in days_range:
        url = SOURCE_URL_TEMPLATE.format(day=d)
        try:
            resp = requests.get(url, headers=HEADERS, timeout=15)
            if resp.status_code != 200 or not resp.content:
                continue
            raw_html = resp.content.decode("utf-8", errors="replace")
            parsed = parse_gdl_html(raw_html)
            if parsed and parsed.get("fecha"):
                existing[parsed["fecha"]] = parsed
                synced += 1
                print(
                    f"  [OK] {parsed['fecha']} | {parsed['color']:6s} | "
                    f"{parsed['grado']:19s} | {parsed['titulo_celebracion'][:52]}"
                )
        except Exception as exc:
            print(f"  [Aviso] día {d}: {exc}")
        time.sleep(0.15)

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    ordered = {k: existing[k] for k in sorted(existing.keys())}
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(ordered, f, indent=2, ensure_ascii=False)
    print(f"Sincronizados {synced} días oficiales en {out_path} (total acumulado: {len(ordered)} días).")
    return ordered


def main():
    parser = argparse.ArgumentParser(description="Sincronizador del Misal Romano y Leccionario CEM")
    parser.add_argument("--out", default="public/data/misal_oficial.json", help="Archivo JSON destino")
    parser.add_argument("--day", type=int, default=0, help="Sincronizar un solo día del mes (1-31), 0 = todo el mes")
    args = parser.parse_args()

    days = [args.day] if 1 <= args.day <= 31 else range(1, 32)
    sync_current_month(out_path=args.out, days_range=days)


if __name__ == "__main__":
    main()
