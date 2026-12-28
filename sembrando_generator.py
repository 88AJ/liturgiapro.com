"""
Generador diario inteligente del Boletín Parroquial «Sembrando»
Parroquia San Pedro Apóstol · Allende, Nuevo León · Arquidiócesis de Monterrey

Actualización diaria automática (5:00 a.m. hora de Allende):
  - Carta a la Comunidad + Nuestra Oración: se actualizan TODOS LOS DÍAS con las
    lecturas exactas del día (public/data/misal_oficial.json · CEM México) y la
    intención mensual del Papa / Iglesia en México. Firmada colectivamente por
    los tres sacerdotes de la parroquia.
  - «Reflexionemos» (CEM), «Cuestiones» (Pastoral Siglo XXI), «Actualidad» y
    «Pastoral» (Arquidiócesis de Monterrey): revisa los portales todos los días;
    si existe un artículo nuevo respecto a lo ya publicado, actualiza esa sección
    con la nota nueva; si NO hay nada nuevo, conserva intacto el artículo más
    reciente ya publicado.
  - «¡Sonríe!»: renueva 2 chistes blancos familiares cada día.
  - Incluye respaldo editorial determinístico (sin depender únicamente de la API
    de Gemini) para que el boletín nunca deje de actualizarse a las 5:00 a.m.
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

try:
    import cloudscraper
except Exception:
    cloudscraper = None

from gemini_liturgo import init_gemini, load_db

CEM_WHATSAPP_URL = "https://whatsapp.com/channel/0029Vb7Jt3MCBtxCuMqSKq3f"
PASTORAL_SIGLO21_FB_URL = "https://www.facebook.com/PastoralSiglo21/"
ARQUI_MTY_URL = "https://www.arquidiocesismty.org/"

ROOT_FALLBACK_URLS = {
    "",
    "https://cem.org.mx",
    "https://cem.org.mx/",
    "https://pastoralsiglo21.org",
    "https://pastoralsiglo21.org/",
    "https://www.pastoralsiglo21.org",
    "https://www.pastoralsiglo21.org/",
    "https://arquidiocesismty.org",
    "https://arquidiocesismty.org/",
    "https://www.arquidiocesismty.org",
    "https://www.arquidiocesismty.org/",
}

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    ),
    "Accept": "application/rss+xml, application/xml, text/xml, text/html;q=0.9, */*;q=0.8",
}

POPE_INTENTIONS = {
    "2026-12": {
        "origen": "Intención del Papa · Diciembre 2026 (Red Mundial de Oración)",
        "titulo": "Por las familias monoparentales",
        "intencion": (
            "Oremos por las familias que experimentan la ausencia de una madre o un padre, "
            "para que encuentren apoyo y acompañamiento en la Iglesia, y ayuda y fortaleza "
            "en la fe durante los tiempos difíciles."
        ),
    },
    "2027-01": {
        "origen": "Intención del Papa · Enero 2027 (Red Mundial de Oración)",
        "titulo": "Por el descubrimiento de la fuerza de la oración",
        "intencion": (
            "Oremos para que todos en la Iglesia descubramos el poder de la oración como "
            "encuentro personal con el Señor, que transforma nuestro corazón y el mundo."
        ),
    },
    "2027-02": {
        "origen": "Intención del Papa · Febrero 2027 (Red Mundial de Oración)",
        "titulo": "Por las familias en dificultad",
        "intencion": (
            "Oremos por las familias que atraviesan pruebas económicas, enfermedad o división, "
            "para que encuentren consuelo, solidaridad y esperanza en la comunidad cristiana."
        ),
    },
    "2027-03": {
        "origen": "Intención del Papa · Marzo 2027 (Red Mundial de Oración)",
        "titulo": "Por la reconciliación y la paz en México y el mundo",
        "intencion": (
            "Oremos para que el Espíritu Santo impulse caminos de conversión, justicia y paz "
            "en nuestros pueblos y fortalezca a quienes trabajan por la reconciliación."
        ),
    },
}

FALLBACK_JOKES = [
    (
        "—Abuelito, ¿por qué en la Misa siempre rezan por las vocaciones? —Porque sin padres, ¿quién nos va a recordar los domingos que no nos peleemos en el estacionamiento al salir de Misa?",
        "En catecismo pregunta la catequista: —A ver, niños, ¿quién sabe qué hizo Moisés al cruzar el Mar Rojo? Y responde Carlitos muy seguro: —¡Secarse los tenis, maestra!",
    ),
    (
        "Un feligrés le dice al sacristán: —Qué bonito canta el coro hoy, parece que estamos en el cielo. —Sí, señor, y si siguen afinando dos minutos más, ¡vamos a llegar antes de tiempo!",
        "—Oye, ¿cuál es tu propósito para este Año Nuevo? —Aprender a escuchar con más paciencia. —¿Y cuál es el segundo? —¿Eh? Perdón, ¿qué me dijiste?",
    ),
    (
        "Llega un niño con su abuelito después de la Misa de 10 y le pregunta: —Abuelito, ¿por qué en la Iglesia siempre dicen «en el nombre del Padre»? —Porque si empezáramos en el nombre del abuelo, ¡no terminaríamos de contar historias hasta el lunes!",
        "—Padre, ¿se puede rezar mientras uno maneja? —Claro que sí, hijo, siempre y cuando no cierres los ojos en el semáforo.",
    ),
    (
        "La maestra de catecismo pregunta: —¿Qué significa «Amén»? Y levanta la mano Sofía: —¡Que ya se acabó la oración y ya podemos comer pastel!",
        "—Vecino, ¿fue a la Misa de 8 hoy? —Sí, y llegué tan temprano que hasta el café del atrio estaba todavía haciendo oración para calentarse.",
    ),
]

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

DIAS_SEMANA_ES = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
    "Domingo",
]


def get_liturgical_cycle(dt: datetime) -> str:
    """Calcula el ciclo dominical romano (A, B o C) a partir del 1.er Domingo de Adviento."""
    christmas = datetime(dt.year, 12, 25)
    days_since_sunday = (christmas.weekday() + 1) % 7
    fourth_advent = christmas - timedelta(days=days_since_sunday if days_since_sunday != 0 else 7)
    first_advent = fourth_advent - timedelta(days=21)
    lit_year = dt.year + 1 if dt.date() >= first_advent.date() else dt.year
    return {1: "Ciclo A", 2: "Ciclo B", 0: "Ciclo C"}[lit_year % 3]


def format_spanish_date(dt: datetime) -> str:
    return f"{dt.day} de {MESES_ES[dt.month]} de {dt.year}"


def format_spanish_day_label(dt: datetime) -> str:
    return f"{DIAS_SEMANA_ES[dt.weekday()]} {format_spanish_date(dt)}"


def normalize_url(url: str) -> str:
    return (url or "").strip().rstrip("/")


def clean_html_text(raw: str, max_chars: int = 1200) -> str:
    if not raw:
        return ""
    soup = BeautifulSoup(raw, "html.parser")
    text = soup.get_text(" ", strip=True)
    text = html.unescape(text)
    text = re.sub(r"\s+", " ", text).strip()
    return text[:max_chars]


def http_get(url: str, timeout: int = 14):
    """Realiza GET con requests y reintenta con cloudscraper si el sitio bloquea bots."""
    try:
        resp = requests.get(url, headers=HEADERS, timeout=timeout)
        if resp.status_code == 200 and resp.content:
            return resp
    except Exception:
        pass

    if cloudscraper is not None:
        try:
            scraper = cloudscraper.create_scraper()
            resp = scraper.get(url, headers=HEADERS, timeout=timeout)
            if resp.status_code == 200 and resp.content:
                return resp
        except Exception:
            pass
    return None


def fetch_rss_items(feed_urls: list[str], limit: int = 5) -> list[dict]:
    """Lee artículos recientes de feeds WordPress/RSS con tolerancia a fallos."""
    for url in feed_urls:
        try:
            resp = http_get(url, timeout=14)
            if not resp:
                continue
            root = ET.fromstring(resp.content)
            items = []
            for item in root.findall(".//item")[:limit]:
                title = (item.findtext("title") or "").strip()
                link = (item.findtext("link") or "").strip()
                pub = (item.findtext("pubDate") or "").strip()
                desc = item.findtext("description") or ""
                content_encoded = item.findtext("{http://purl.org/rss/1.0/modules/content/}encoded") or ""
                body = clean_html_text(content_encoded or desc, max_chars=1400)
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


def fetch_html_headlines(page_url: str, domain_hint: str, limit: int = 5) -> list[dict]:
    """Respaldo HTML ligero si el RSS del sitio estuviera deshabilitado."""
    try:
        resp = http_get(page_url, timeout=14)
        if not resp:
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
            extracto = clean_html_text(str(p_tag), 600) if p_tag else title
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
        limit=5,
    ) or fetch_html_headlines("https://cem.org.mx/", "cem.org.mx", limit=5)

    ps21_items = fetch_rss_items(
        ["https://pastoralsiglo21.org/feed/", "https://www.pastoralsiglo21.org/feed/"],
        limit=5,
    ) or fetch_html_headlines("https://pastoralsiglo21.org/", "pastoralsiglo21.org", limit=5)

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


def pick_new_article(items: list[dict], prev_url: str, exclude_urls: set[str] | None = None) -> dict | None:
    """Devuelve el artículo más reciente si tiene una URL real distinta a la ya publicada."""
    prev_norm = normalize_url(prev_url)
    excluded = {normalize_url(u) for u in (exclude_urls or set())}
    for item in items:
        cand_url = normalize_url(item.get("url", ""))
        if not cand_url or cand_url in ROOT_FALLBACK_URLS or cand_url in excluded:
            continue
        if cand_url == prev_norm:
            return None
        return item
    return None


def load_day_liturgy(day_key: str, db: dict | None = None) -> dict:
    """Obtiene los datos litúrgicos exactos del día priorizando public/data/misal_oficial.json (CEM)."""
    merged: dict = {"fecha": day_key}

    dia_path = os.path.join("public", "data", "dias", f"{day_key}.json")
    if os.path.exists(dia_path):
        try:
            with open(dia_path, "r", encoding="utf-8") as f:
                merged.update(json.load(f))
        except Exception:
            pass

    if db and day_key in db:
        merged.update(db[day_key])

    oficial_path = os.path.join("public", "data", "misal_oficial.json")
    if os.path.exists(oficial_path):
        try:
            with open(oficial_path, "r", encoding="utf-8") as f:
                oficial_all = json.load(f)
            if day_key in oficial_all:
                of_day = oficial_all[day_key]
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


def call_gemini_json(client, prompt: str) -> dict | None:
    if client is None:
        return None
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
            parsed = parse_json_response(response.text)
            print(f"Sección de «Sembrando» generada con {model_name}.")
            return parsed
        except Exception as exc:
            print(f"Aviso generando «Sembrando» con {model_name}: {exc}")
    return None


def split_into_readable_paragraphs(text: str, max_paragraphs: int = 3) -> list[str]:
    cleaned = re.sub(r"\s+", " ", (text or "").strip())
    if not cleaned:
        return []
    sentences = re.split(r"(?<=[.!?])\s+", cleaned)
    if len(sentences) <= 2:
        return [cleaned]
    chunk_size = max(1, (len(sentences) + max_paragraphs - 1) // max_paragraphs)
    paragraphs = []
    for i in range(0, len(sentences), chunk_size):
        chunk = " ".join(sentences[i : i + chunk_size]).strip()
        if chunk:
            paragraphs.append(chunk)
        if len(paragraphs) >= max_paragraphs:
            break
    return paragraphs


def extract_first_sentences(text: str, max_chars: int = 260) -> str:
    cleaned = re.sub(r"\s+", " ", (text or "").strip())
    if not cleaned:
        return ""
    if len(cleaned) <= max_chars:
        return cleaned
    cut = cleaned[:max_chars]
    last_dot = max(cut.rfind("."), cut.rfind(";"), cut.rfind(","))
    if last_dot > 100:
        return cut[: last_dot + 1].strip()
    return cut.strip() + "…"


def build_fallback_generation(
    ref_date: datetime,
    titulo_liturgico: str,
    citas_lecturas: str,
    lp: dict,
    pope_intention: dict,
    new_cem: dict | None,
    new_ps21: dict | None,
    new_act: dict | None,
    new_past: dict | None,
) -> dict:
    """Respaldo editorial limpio y fiel a las lecturas del día si la API de Gemini no responde."""
    day_label = format_spanish_day_label(ref_date)
    p1_cita = (lp.get("primera_lectura") or {}).get("cita") or ""
    p1_txt = extract_first_sentences((lp.get("primera_lectura") or {}).get("texto") or "", 240)
    ev_cita = (lp.get("evangelio") or {}).get("cita") or ""
    ev_txt = extract_first_sentences((lp.get("evangelio") or {}).get("texto") or "", 280)

    parrafos = [
        f"Querida comunidad de la Parroquia San Pedro Apóstol: en este {day_label}, al celebrar {titulo_liturgico}, la Palabra de Dios vuelve a iluminar nuestra jornada desde el altar y hasta cada hogar de Allende.",
    ]
    if p1_cita and p1_txt:
        parrafos.append(
            f"La Primera Lectura ({p1_cita}) nos recuerda con claridad: «{p1_txt}» Es una invitación concreta a caminar hoy en la fe, con el corazón atento a la gracia que el Señor derrama en lo cotidiano."
        )
    if ev_cita and ev_txt:
        parrafos.append(
            f"En el Evangelio ({ev_cita}), contemplamos cómo el Señor acompaña y guía a los suyos: «{ev_txt}» Que esta Palabra sostenga a nuestras familias, renueve nuestra esperanza en este Año Jubilar de los 250 Años de la Arquidiócesis de Monterrey y nos anime a vivir el día con caridad y paz."
        )

    joke_pair = FALLBACK_JOKES[ref_date.timetuple().tm_yday % len(FALLBACK_JOKES)]

    result: dict = {
        "pagina1": {
            "etiqueta": "Carta a la Comunidad",
            "titulo_carta": f"Palabra y bendición para hoy · {titulo_liturgico}",
            "subtitulo_liturgico": titulo_liturgico,
            "citas_lecturas": citas_lecturas,
            "carta_parrafos": parrafos,
            "firma": "Con afecto y bendición, tus sacerdotes · Parroquia San Pedro Apóstol",
            "oracion_mes": {
                "etiqueta": "Nuestra Oración",
                "origen": pope_intention["origen"],
                "titulo": pope_intention["titulo"],
                "intencion": pope_intention["intencion"],
                "parrafos": [
                    f"Señor Jesús, unimos hoy nuestra oración a la intención de toda la Iglesia: {pope_intention['titulo'].lower()}.",
                    "Bendice a las familias de nuestra parroquia y nuestras capillas en Allende, y danos un corazón fiel para servirte con alegría. Amén.",
                ],
            },
        },
        "sonrie": {
            "etiqueta": "¡Sonríe!",
            "chistes": list(joke_pair),
        },
    }

    if new_cem:
        result["reflexionemos"] = {
            "etiqueta": "Reflexionemos",
            "fuente": "Iglesia en México · CEM",
            "titulo": new_cem["titulo"],
            "parrafos": split_into_readable_paragraphs(new_cem.get("extracto") or new_cem["titulo"], 3),
            "enlace_articulo": new_cem["url"],
            "enlace_canal": CEM_WHATSAPP_URL,
            "texto_canal": "Seguir canal de WhatsApp de la CEM",
        }
    if new_ps21:
        result["cuestiones"] = {
            "etiqueta": "Cuestiones",
            "fuente": "Pastoral Siglo XXI · Arquidiócesis de Monterrey",
            "pregunta": new_ps21["titulo"],
            "parrafos": split_into_readable_paragraphs(new_ps21.get("extracto") or new_ps21["titulo"], 3),
            "enlace_articulo": new_ps21["url"],
            "enlace_canal": PASTORAL_SIGLO21_FB_URL,
            "texto_canal": "Seguir Pastoral Siglo XXI en Facebook",
        }
    if new_act:
        result["actualidad"] = {
            "etiqueta": "Actualidad",
            "fuente": "Arquidiócesis de Monterrey",
            "titulo": new_act["titulo"],
            "parrafos": split_into_readable_paragraphs(new_act.get("extracto") or new_act["titulo"], 3),
            "enlace_articulo": new_act["url"],
        }
    if new_past:
        result["pastoral"] = {
            "etiqueta": "Pastoral",
            "fuente": "Arquidiócesis de Monterrey",
            "titulo": new_past["titulo"],
            "parrafos": split_into_readable_paragraphs(new_past.get("extracto") or new_past["titulo"], 3),
            "enlace_articulo": new_past["url"],
        }

    return result


def compile_sembrando(client, ref_date: datetime, db: dict | None = None, force: bool = False) -> dict | None:
    """
    Compila la edición diaria inteligente de «Sembrando»:
    - Renueva Carta a la Comunidad + Nuestra Oración + ¡Sonríe! cada día según las lecturas de HOY.
    - Revisa CEM, Pastoral Siglo XXI y Arquidiócesis de Monterrey todos los días:
      * Si hay artículo nuevo, actualiza únicamente esa sección.
      * Si NO hay artículo nuevo, conserva intacto lo más reciente publicado.
    """
    day_key = ref_date.strftime("%Y-%m-%d")
    out_path = os.path.join("public", "parroquias", "sembrando.json")

    existing: dict = {}
    if os.path.exists(out_path):
        try:
            with open(out_path, "r", encoding="utf-8") as ef:
                existing = json.load(ef)
        except Exception:
            existing = {}

    prev_edicion = existing.get("edicion", {})
    prev_fecha = prev_edicion.get("fecha") or prev_edicion.get("domingo_fecha") or ""
    same_day = prev_fecha == day_key

    print(f"\n=============================================")
    print(f"BOLETÍN DIARIO «SEMBRANDO» · {day_key} ({format_spanish_day_label(ref_date)})")
    print(f"=============================================")

    sources = gather_official_sources()

    prev_p2 = existing.get("pagina2", {})
    prev_p3 = existing.get("pagina3", {})
    prev_cem_url = (prev_p2.get("reflexionemos") or {}).get("enlace_articulo", "")
    prev_ps21_url = (prev_p2.get("cuestiones") or {}).get("enlace_articulo", "")
    prev_act_url = (prev_p3.get("actualidad") or {}).get("enlace_articulo", "")
    prev_past_url = (prev_p3.get("pastoral") or {}).get("enlace_articulo", "")

    has_existing_p2_ref = bool((prev_p2.get("reflexionemos") or {}).get("parrafos"))
    has_existing_p2_cues = bool((prev_p2.get("cuestiones") or {}).get("parrafos"))
    has_existing_p3_act = bool((prev_p3.get("actualidad") or {}).get("parrafos"))
    has_existing_p3_past = bool((prev_p3.get("pastoral") or {}).get("parrafos"))

    new_cem = pick_new_article(sources["cem"], "" if (force or not has_existing_p2_ref) else prev_cem_url)
    new_ps21 = pick_new_article(sources["pastoral_siglo21"], "" if (force or not has_existing_p2_cues) else prev_ps21_url)
    new_act = pick_new_article(sources["arquidiocesis_mty"], "" if (force or not has_existing_p3_act) else prev_act_url)
    exclude_for_past = {new_act["url"]} if new_act else {prev_act_url}
    new_past = pick_new_article(
        sources["arquidiocesis_mty"],
        "" if (force or not has_existing_p3_past) else prev_past_url,
        exclude_urls=exclude_for_past,
    )

    need_daily_refresh = force or (not same_day) or (not existing.get("pagina1", {}).get("carta_parrafos"))
    any_new_article = any([new_cem, new_ps21, new_act, new_past])

    if not need_daily_refresh and not any_new_article:
        print(
            f"Boletín «Sembrando» ya está al día para {day_key} y no hay artículos nuevos; "
            "se conserva la edición vigente."
        )
        return existing

    print(
        f"Estado de actualización -> Carta diaria: {need_daily_refresh} | "
        f"CEM nuevo: {bool(new_cem)} | PS21 nuevo: {bool(new_ps21)} | "
        f"Arqui Actualidad nueva: {bool(new_act)} | Arqui Pastoral nueva: {bool(new_past)}"
    )

    liturgia = load_day_liturgy(day_key, db)
    pope_intention = get_pope_intention_for_date(ref_date)

    day_label = format_spanish_day_label(ref_date)
    titulo_liturgico = liturgia.get("titulo_celebracion") or day_label
    citas_lecturas = liturgia.get("citas_lecturas") or "Según el Leccionario Romano de México (CEM)"
    color_liturgico = liturgia.get("color") or "Verde"
    ciclo = liturgia.get("ciclo") or get_liturgical_cycle(ref_date)
    es_domingo = ref_date.weekday() == 6

    lp = liturgia.get("liturgia_palabra") or {}
    p1_txt = ((lp.get("primera_lectura") or {}).get("texto") or "")[:900]
    p1_cita = (lp.get("primera_lectura") or {}).get("cita") or ""
    sal_resp = (lp.get("salmo_responsorial") or {}).get("respuesta") or ""
    sal_cita = (lp.get("salmo_responsorial") or {}).get("cita") or ""
    p2_txt = ((lp.get("segunda_lectura") or {}).get("texto") or "")[:900]
    p2_cita = (lp.get("segunda_lectura") or {}).get("cita") or ""
    ev_txt = ((lp.get("evangelio") or {}).get("texto") or "")[:1200]
    ev_cita = (lp.get("evangelio") or {}).get("cita") or ""

    requested_sections = []
    if need_daily_refresh:
        requested_sections.append("pagina1 (Carta a la Comunidad de HOY + Nuestra Oración del mes)")
        requested_sections.append("sonrie (2 chistes blancos familiares para hoy)")
    if new_cem or not has_existing_p2_ref:
        requested_sections.append("reflexionemos (basado en el artículo nuevo de CEM)")
    if new_ps21 or not has_existing_p2_cues:
        requested_sections.append("cuestiones (basado en el artículo nuevo de Pastoral Siglo XXI)")
    if new_act or not has_existing_p3_act:
        requested_sections.append("actualidad (basado en el artículo nuevo de Arquidiócesis de Monterrey)")
    if new_past or not has_existing_p3_past:
        requested_sections.append("pastoral (basado en el segundo artículo nuevo de Arquidiócesis de Monterrey)")

    prompt = f"""
Eres el editor del boletín parroquial diario «Sembrando» de la Parroquia San Pedro Apóstol en Allende, Nuevo León (Arquidiócesis de Monterrey, Año Jubilar 250 Años 1777–2027).

FECHA DE HOY: {day_key} ({day_label}) · {'DOMINGO' if es_domingo else 'DÍA FERIAL / FIESTA'}
CELEBRACIÓN LITÚRGICA: {titulo_liturgico} ({ciclo} · Color {color_liturgico})
LECTURAS EXACTAS PROCLAMADAS HOY: {citas_lecturas}
  * Primera Lectura ({p1_cita}): {p1_txt}
  * Salmo ({sal_cita}): R. {sal_resp}
  * Segunda Lectura ({p2_cita}): {p2_txt}
  * Evangelio ({ev_cita}): {ev_txt}
INTENCIÓN DEL MES: {json.dumps(pope_intention, ensure_ascii=False)}

SECCIONES A REDACTAR HOY:
{json.dumps(requested_sections, ensure_ascii=False)}

ARTÍCULOS NUEVOS DETECTADOS HOY (usa EXCLUSIVAMENTE estos datos reales; si una fuente viene como null, NO incluyas esa clave en tu JSON):
- nuevo_cem: {json.dumps(new_cem, ensure_ascii=False)}
- nuevo_pastoral_siglo21: {json.dumps(new_ps21, ensure_ascii=False)}
- nuevo_arqui_actualidad: {json.dumps(new_act, ensure_ascii=False)}
- nuevo_arqui_pastoral: {json.dumps(new_past, ensure_ascii=False)}

REGLAS EDITORIALES INQUEBRANTABLES:
1. Español de México cálido, claro, pastoral y cercano para familias de Allende, N.L. Cero tono robótico, cero emojis.
2. En «Carta a la Comunidad»: comenta EXCLUSIVAMENTE las lecturas exactas de HOY entregadas arriba. NUNCA menciones lecturas de otro día o ciclo. NUNCA pongas "Nuestro Párroco" ni hables en primera persona singular ("yo"), porque en la parroquia sirven tres sacerdotes (Párroco y dos Vicarios); habla en primera persona plural ("nosotros", "tus sacerdotes").
   - {'Por ser Domingo, redacta 3 a 4 párrafos (260 a 340 palabras).' if es_domingo else 'Por ser día entre semana, redacta 2 a 3 párrafos breves y sustanciosos (180 a 240 palabras) para acompañar la jornada de hoy.'}
   - Firma exacta: "Con afecto y bendición, tus sacerdotes · Parroquia San Pedro Apóstol".
   - Incluye «oracion_mes» con 2 párrafos cortos cerrando con "Amén.".
3. Para cualquier artículo nuevo presente (reflexionemos, cuestiones, actualidad, pastoral), redacta 3 párrafos claros (170 a 220 palabras) y conserva EXACTAMENTE el `url` real entregado en `enlace_articulo`.
4. En «sonrie» entrega exactamente 2 chistes blancos cortos y familiares.

Devuelve ÚNICAMENTE un JSON válido con las claves que correspondan (omite cualquier sección de artículos que no se haya pedido):
{{
  "pagina1": {{
    "etiqueta": "Carta a la Comunidad",
    "titulo_carta": "...",
    "subtitulo_liturgico": "{titulo_liturgico}",
    "citas_lecturas": "{citas_lecturas}",
    "carta_parrafos": ["...", "..."],
    "firma": "Con afecto y bendición, tus sacerdotes · Parroquia San Pedro Apóstol",
    "oracion_mes": {{
      "etiqueta": "Nuestra Oración",
      "origen": "{pope_intention['origen']}",
      "titulo": "{pope_intention['titulo']}",
      "intencion": "{pope_intention['intencion']}",
      "parrafos": ["...", "..."]
    }}
  }},
  "reflexionemos": {{
    "etiqueta": "Reflexionemos",
    "fuente": "Iglesia en México · CEM",
    "titulo": "...",
    "parrafos": ["...", "...", "..."],
    "enlace_articulo": "{(new_cem or {}).get('url', 'https://cem.org.mx/')}",
    "enlace_canal": "{CEM_WHATSAPP_URL}",
    "texto_canal": "Seguir canal de WhatsApp de la CEM"
  }},
  "cuestiones": {{
    "etiqueta": "Cuestiones",
    "fuente": "Pastoral Siglo XXI · Arquidiócesis de Monterrey",
    "pregunta": "...",
    "parrafos": ["...", "...", "..."],
    "enlace_articulo": "{(new_ps21 or {}).get('url', 'https://pastoralsiglo21.org/')}",
    "enlace_canal": "{PASTORAL_SIGLO21_FB_URL}",
    "texto_canal": "Seguir Pastoral Siglo XXI en Facebook"
  }},
  "actualidad": {{
    "etiqueta": "Actualidad",
    "fuente": "Arquidiócesis de Monterrey",
    "titulo": "...",
    "parrafos": ["...", "...", "..."],
    "enlace_articulo": "{(new_act or {}).get('url', ARQUI_MTY_URL)}"
  }},
  "pastoral": {{
    "etiqueta": "Pastoral",
    "fuente": "Arquidiócesis de Monterrey",
    "titulo": "...",
    "parrafos": ["...", "...", "..."],
    "enlace_articulo": "{(new_past or {}).get('url', ARQUI_MTY_URL)}"
  }},
  "sonrie": {{
    "etiqueta": "¡Sonríe!",
    "chistes": ["...", "..."]
  }}
}}
"""

    generated = call_gemini_json(client, prompt)
    if not generated:
        print("Usando respaldo editorial determinístico (sin depender de Gemini API) para mantener el boletín diario al día.")
        generated = build_fallback_generation(
            ref_date=ref_date,
            titulo_liturgico=titulo_liturgico,
            citas_lecturas=citas_lecturas,
            lp=lp,
            pope_intention=pope_intention,
            new_cem=new_cem,
            new_ps21=new_ps21,
            new_act=new_act,
            new_past=new_past,
        )

    merged_p1 = (
        generated.get("pagina1")
        if (need_daily_refresh and generated.get("pagina1"))
        else existing.get("pagina1", {})
    )
    merged_ref = (
        generated.get("reflexionemos")
        if ((new_cem or not has_existing_p2_ref) and generated.get("reflexionemos"))
        else prev_p2.get("reflexionemos", {})
    )
    merged_cues = (
        generated.get("cuestiones")
        if ((new_ps21 or not has_existing_p2_cues) and generated.get("cuestiones"))
        else prev_p2.get("cuestiones", {})
    )
    merged_act = (
        generated.get("actualidad")
        if ((new_act or not has_existing_p3_act) and generated.get("actualidad"))
        else prev_p3.get("actualidad", {})
    )
    merged_past = (
        generated.get("pastoral")
        if ((new_past or not has_existing_p3_past) and generated.get("pastoral"))
        else prev_p3.get("pastoral", {})
    )
    merged_sonrie = (
        generated.get("sonrie")
        if (need_daily_refresh and generated.get("sonrie"))
        else existing.get("pagina4", {}).get("sonrie", {})
    )

    payload = {
        "nombre": "Sembrando",
        "subtitulo": "Boletín Parroquial Diario · Parroquia San Pedro Apóstol, Allende, N.L.",
        "compilado_en": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "edicion": {
            "frecuencia": "diaria",
            "anio": ref_date.year,
            "mes_anio": f"{MESES_ES[ref_date.month].upper()} DE {ref_date.year}",
            "fecha": day_key,
            "fecha_etiqueta": day_label,
            "periodo_texto": day_label,
            "domingo_fecha": day_key,
            "domingo_etiqueta": day_label,
            "titulo_liturgico": titulo_liturgico,
            "color_liturgico": color_liturgico,
            "ciclo": ciclo,
            "citas_lecturas": citas_lecturas,
        },
        "pagina1": merged_p1,
        "pagina2": {
            "reflexionemos": merged_ref,
            "cuestiones": merged_cues,
        },
        "pagina3": {
            "actualidad": merged_act,
            "pastoral": merged_past,
        },
        "pagina4": {
            "sonrie": merged_sonrie,
        },
    }

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)

    if es_domingo or ref_date.day == 1:
        archive_dir = os.path.join("public", "parroquias", "ediciones")
        os.makedirs(archive_dir, exist_ok=True)
        archive_path = os.path.join(archive_dir, f"sembrando-{day_key}.json")
        with open(archive_path, "w", encoding="utf-8") as af:
            json.dump(payload, af, indent=2, ensure_ascii=False)
        print(f"Boletín «Sembrando» guardado en {out_path} y archivado en {archive_path}")
    else:
        print(f"Boletín diario «Sembrando» actualizado en {out_path}")

    return payload


def main():
    parser = argparse.ArgumentParser(description="Compilador diario inteligente del Boletín Sembrando")
    parser.add_argument(
        "--date",
        type=str,
        default=datetime.now().strftime("%Y-%m-%d"),
        help="Fecha YYYY-MM-DD a compilar (por defecto hoy)",
    )
    parser.add_argument("--force", action="store_true", help="Fuerza la regeneración completa aunque ya exista hoy")
    args = parser.parse_args()

    ref_date = datetime.strptime(args.date, "%Y-%m-%d")
    try:
        client = init_gemini()
    except Exception as exc:
        print(f"Aviso inicializando Gemini (se usará respaldo editorial): {exc}")
        client = None
    db = load_db()
    compile_sembrando(client, ref_date, db=db, force=args.force)


if __name__ == "__main__":
    main()
