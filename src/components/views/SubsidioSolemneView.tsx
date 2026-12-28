import React, { useState, useEffect } from 'react';
import { Printer, Copy, Check, Church, Clock, MapPin, Sparkles, Flame } from 'lucide-react';
import { LiturgicalDay } from '../../types/liturgia';
import { CanonKey, PLEGARIA_EUCARISTICA_DATA } from '../../data/plegariasEucaristicas';
import { getProperEucharisticGuidance } from '../../data/prefaciosMisal';
import { getSolemnSubsidyContent, SolemnEligibility } from '../../data/subsidioSolemneData';
import { translateColorEn } from '../../data/englishMissalPropers';
import { EucharisticPrayerRenderer } from '../sacred/EucharisticPrayerRenderer';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import {
  cleanReadingText,
  extractCleanCitation,
  getGospelEvangelistName,
  getLectionaryIntroduction,
  parseGospelAcclamation,
} from '../../utils/lectionaryFormatter';

interface SubsidioSolemneViewProps {
  day: LiturgicalDay;
  lang: 'es' | 'en';
  solemnInfo: SolemnEligibility;
  includeGloria: boolean;
  includeCredo: boolean;
  selectedCanon: CanonKey;
  onSelectCanon: (canon: CanonKey) => void;
  isVigiliaMode: boolean;
}

const PARISH_PRESETS_ES = [
  'Parroquia San Pedro Apóstol',
  'Capilla Nuestra Señora de Fátima',
  'Capilla El Señor de la Misericordia',
  'Capilla Sagrado Corazón',
  'Capilla San Judas Tadeo',
  'Capilla Nuestra Señora del Rosario',
];

const PARISH_PRESETS_EN = [
  'St. Peter the Apostle Parish',
  'Our Lady of Fatima Chapel',
  'Divine Mercy Chapel',
  'Sacred Heart Chapel',
  'St. Jude Thaddeus Chapel',
  'Our Lady of the Rosary Chapel',
];

function getEnglishEvangelist(cita: string = ''): string {
  const low = cita.toLowerCase();
  if (low.includes('matt') || low.includes('mateo') || low.startsWith('mt')) return 'Matthew';
  if (low.includes('mark') || low.includes('marcos') || low.startsWith('mc') || low.startsWith('mk')) return 'Mark';
  if (low.includes('luke') || low.includes('lucas') || low.startsWith('lc') || low.startsWith('lk')) return 'Luke';
  if (low.includes('john') || low.includes('juan') || low.startsWith('jn')) return 'John';
  return 'Luke';
}

function formatReadableDate(fecha: string, lang: 'es' | 'en'): string {
  const [y, m, d] = (fecha || '').split('-').map(Number);
  if (!y || !m || !d) return fecha || '';
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString(lang === 'en' ? 'en-US' : 'es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function splitPsalmStanzas(rawText: string): string[] {
  const cleaned = cleanReadingText(rawText)
    .replace(/^R\.\s*\([^\)]*\)\s*[^\n]*\n?/i, '')
    .replace(/^R\/\.\s*[^\n]*\n?/i, '')
    .trim();
  if (!cleaned) return [];
  return cleaned
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Vista editorial del «Subsidio Litúrgico Solemne» (inspirado en el subsidio de Navidad),
 * disponible en Español (CEM México) e Inglés (USCCB) con personalización de Parroquia o Capilla,
 * ritos solemnes, incensación opcional (IGMR 276) e impresión directa en PDF.
 */
export const SubsidioSolemneView: React.FC<SubsidioSolemneViewProps> = ({
  day,
  lang,
  solemnInfo,
  includeGloria,
  includeCredo,
  selectedCanon,
  onSelectCanon,
  isVigiliaMode,
}) => {
  const [parishName, setParishName] = useState<string>(() => {
    try {
      return localStorage.getItem(`liturgiapro_subsidio_parish_${lang}`) || '';
    } catch {
      return '';
    }
  });
  const [cityOrDiocese, setCityOrDiocese] = useState<string>(() => {
    try {
      return localStorage.getItem(`liturgiapro_subsidio_place_${lang}`) || '';
    } catch {
      return '';
    }
  });
  const [massTime, setMassTime] = useState<string>(() => {
    try {
      return localStorage.getItem('liturgiapro_subsidio_time') || '12:00 p.m.';
    } catch {
      return '12:00 p.m.';
    }
  });

  const [useIncense, setUseIncense] = useState(true);
  const [showMoniciones, setShowMoniciones] = useState(true);
  const [showHomilyDraft, setShowHomilyDraft] = useState(false);
  const [copied, setCopied] = useState(false);

  // Sync saved parish/place defaults when switching ES <-> EN
  useEffect(() => {
    try {
      setParishName(localStorage.getItem(`liturgiapro_subsidio_parish_${lang}`) || '');
      setCityOrDiocese(localStorage.getItem(`liturgiapro_subsidio_place_${lang}`) || '');
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const handleParishChange = (val: string) => {
    setParishName(val);
    try {
      localStorage.setItem(`liturgiapro_subsidio_parish_${lang}`, val);
    } catch {
      // ignore
    }
  };

  const handlePlaceChange = (val: string) => {
    setCityOrDiocese(val);
    try {
      localStorage.setItem(`liturgiapro_subsidio_place_${lang}`, val);
    } catch {
      // ignore
    }
  };

  const handleTimeChange = (val: string) => {
    setMassTime(val);
    try {
      localStorage.setItem('liturgiapro_subsidio_time', val);
    } catch {
      // ignore
    }
  };

  const effectiveParish =
    parishName.trim() ||
    (lang === 'en' ? 'St. Peter the Apostle Parish' : 'Parroquia San Pedro Apóstol');
  const effectivePlace =
    cityOrDiocese.trim() ||
    (lang === 'en' ? 'Archdiocese of Monterrey' : 'Allende, N.L. · Arquidiócesis de Monterrey');

  const subsidy = getSolemnSubsidyContent(day, lang, effectiveParish, effectivePlace);
  const proper = getProperEucharisticGuidance(day, lang);
  const p = day.liturgia_palabra;
  const readableDate = formatReadableDate(day.fecha, lang);

  const isLent = day.tiempo_liturgico === 'Cuaresma' || day.tiempo_liturgico === 'Semana Santa';
  const isBaptismalSeason = isLent || day.tiempo_liturgico === 'Pascua';
  const isKneelSolemnity = (day.fecha || '').endsWith('-12-25') || (day.fecha || '').endsWith('-03-25');

  const psalmStanzas = p?.salmo_responsorial?.texto ? splitPsalmStanzas(p.salmo_responsorial.texto) : [];
  const gospelAcclamation = p?.evangelio?.aclamacion
    ? parseGospelAcclamation(p.evangelio.aclamacion, isLent)
    : null;

  const handleCopySubsidy = () => {
    const lines = [
      `✠ ${effectiveParish} · ${effectivePlace}`,
      `${readableDate.toUpperCase()} · ${massTime}`,
      `${day.titulo_celebracion || day.celebracion}`,
      `${solemnInfo[lang === 'en' ? 'badgeEn' : 'badgeEs']} · ${day.color} · ${lang === 'en' ? 'Cycle' : 'Ciclo'} ${day.ciclo || 'B'}`,
      '',
      subsidy.notaLiturgica,
      '',
      `--- ${lang === 'en' ? 'INTRODUCTORY RITES' : 'RITOS INICIALES'} ---`,
      showMoniciones ? subsidy.monicionEntrada : '',
      day.antifona_entrada ? `${lang === 'en' ? 'Entrance Antiphon' : 'Antífona de Entrada'}: ${day.antifona_entrada}` : '',
      subsidy.saludoSolemne,
      subsidy.introduccionPenitencial,
      ...subsidy.troposPenitenciales.map((t) => `℣. ${t.invocacion}  ℟. ${t.respuesta}`),
      day.oracion_colecta ? `\n${lang === 'en' ? 'Collect' : 'Oración Colecta'}:\n${day.oracion_colecta}` : '',
      '',
      `--- ${lang === 'en' ? 'LITURGY OF THE WORD' : 'LITURGIA DE LA PALABRA'} ---`,
      p?.primera_lectura?.texto ? `${p.primera_lectura.cita}\n${cleanReadingText(p.primera_lectura.texto)}` : '',
      p?.salmo_responsorial?.texto ? `\n${p.salmo_responsorial.cita}\n℟. ${p.salmo_responsorial.respuesta}\n${cleanReadingText(p.salmo_responsorial.texto)}` : '',
      p?.segunda_lectura?.texto ? `\n${p.segunda_lectura.cita}\n${cleanReadingText(p.segunda_lectura.texto)}` : '',
      p?.evangelio?.texto ? `\n✠ ${p.evangelio.cita}\n${cleanReadingText(p.evangelio.texto)}` : '',
      '',
      `--- ${lang === 'en' ? 'UNIVERSAL PRAYER' : 'ORACIÓN DE LOS FIELES'} ---`,
      subsidy.oracionFieles.introduccion,
      ...subsidy.oracionFieles.peticiones.map((pet, i) => `${i + 1}. ${pet}`),
      subsidy.oracionFieles.conclusion,
      '',
      `--- ${lang === 'en' ? 'SOLEMN BLESSING' : 'BENDICIÓN SOLEMNE'} ---`,
      subsidy.bendicionSolemne.titulo,
      ...subsidy.bendicionSolemne.invocaciones.map((inv) => `• ${inv} ℟. ${lang === 'en' ? 'Amen.' : 'Amén.'}`),
    ]
      .filter(Boolean)
      .join('\n');

    navigator.clipboard.writeText(lines);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const presets = lang === 'en' ? PARISH_PRESETS_EN : PARISH_PRESETS_ES;

  return (
    <div className="space-y-8 subsidio-solemne-root">
      {/* ===================================================================== */}
      {/* PANEL DE PERSONALIZACIÓN DEL SUBSIDIO (OCULTO AL IMPRIMIR PDF)        */}
      {/* ===================================================================== */}
      <div className="print:hidden rounded-xl border border-[#D4AF37]/45 bg-[#F5F0E4]/95 dark:bg-[#1A171C] p-4 sm:p-5 space-y-4 font-sans shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4AF37]/30 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-[#9E1B1B]" />
            <div>
              <h3 className="text-[11px] font-cinzel font-bold uppercase tracking-[0.18em] text-[#9E1B1B]">
                {lang === 'en' ? 'Solemn Liturgical Subsidy Studio' : 'Personalizar Subsidio Litúrgico Solemne'}
              </h3>
              <p className="text-[11px] text-[#5C544B]">
                {lang === 'en'
                  ? 'Customize your parish or chapel name, time, incense rubrics, and print/export to PDF.'
                  : 'Escribe el nombre de tu parroquia o capilla, ajusta hora e incienso e imprime o guarda en PDF.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopySubsidy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#9E1B1B]/35 text-[#9E1B1B] bg-white hover:bg-[#9E1B1B] hover:text-[#FAF8F5] transition cursor-pointer"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? (lang === 'en' ? 'Copied' : 'Copiado') : lang === 'en' ? 'Copy' : 'Copiar'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#9E1B1B] hover:bg-[#7E1414] text-[#FAF8F5] shadow-sm transition cursor-pointer"
            >
              <Printer size={13} />
              <span>{lang === 'en' ? 'Print / PDF' : 'Imprimir / PDF'}</span>
            </button>
          </div>
        </div>

        {/* Inputs Parroquia / Capilla · Ciudad · Hora */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 space-y-1">
            <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#6E563B]">
              <Church size={12} className="text-[#9E1B1B]" />
              {lang === 'en' ? 'Parish or Chapel Name' : 'Nombre de la Parroquia o Capilla'}
            </label>
            <input
              type="text"
              value={parishName}
              onChange={(e) => handleParishChange(e.target.value)}
              placeholder={lang === 'en' ? 'e.g. St. Peter the Apostle Parish' : 'Ej. Parroquia San Pedro Apóstol'}
              className="w-full px-3 py-2 rounded-lg text-sm bg-white border border-[#D9D1C3] text-[#1A1A1A] focus:outline-none focus:border-[#9E1B1B]"
            />
          </div>

          <div className="md:col-span-5 space-y-1">
            <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#6E563B]">
              <MapPin size={12} className="text-[#9E1B1B]" />
              {lang === 'en' ? 'City / Archdiocese' : 'Ciudad / Arquidiócesis'}
            </label>
            <input
              type="text"
              value={cityOrDiocese}
              onChange={(e) => handlePlaceChange(e.target.value)}
              placeholder={lang === 'en' ? 'e.g. Archdiocese of Monterrey' : 'Ej. Allende, N.L. · Arquidiócesis de Monterrey'}
              className="w-full px-3 py-2 rounded-lg text-sm bg-white border border-[#D9D1C3] text-[#1A1A1A] focus:outline-none focus:border-[#9E1B1B]"
            />
          </div>

          <div className="md:col-span-2 space-y-1">
            <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#6E563B]">
              <Clock size={12} className="text-[#9E1B1B]" />
              {lang === 'en' ? 'Mass Time' : 'Hora'}
            </label>
            <input
              type="text"
              value={massTime}
              onChange={(e) => handleTimeChange(e.target.value)}
              placeholder="12:00 p.m."
              className="w-full px-3 py-2 rounded-lg text-sm bg-white border border-[#D9D1C3] text-[#1A1A1A] focus:outline-none focus:border-[#9E1B1B]"
            />
          </div>
        </div>

        {/* Presets rápidos de capillas / parroquias */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-[#786D62] font-semibold mr-1">
            {lang === 'en' ? 'Quick fill:' : 'Acceso rápido:'}
          </span>
          {presets.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handleParishChange(preset)}
              className={`px-2.5 py-1 rounded-full border transition cursor-pointer ${
                effectiveParish === preset
                  ? 'bg-[#9E1B1B] text-white border-[#9E1B1B] font-semibold'
                  : 'bg-white/80 text-[#5C544B] border-[#D9D1C3] hover:border-[#9E1B1B]/60'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>

        {/* Switches ceremoniales */}
        <div className="flex flex-wrap items-center gap-4 pt-1 border-t border-[#D4AF37]/25 text-xs text-[#3A332C]">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={useIncense}
              onChange={(e) => setUseIncense(e.target.checked)}
              className="accent-[#9E1B1B]"
            />
            <Flame size={13} className="text-[#B89758]" />
            <span>{lang === 'en' ? 'Incense Rubrics (GIRM 276)' : 'Rúbricas de Incienso (IGMR 276)'}</span>
          </label>

          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showMoniciones}
              onChange={(e) => setShowMoniciones(e.target.checked)}
              className="accent-[#9E1B1B]"
            />
            <span>{lang === 'en' ? 'Commentator Introductions' : 'Moniciones del Monitor'}</span>
          </label>

          {day.reflexion_homiletica && day.reflexion_homiletica.length > 0 && lang === 'es' && (
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showHomilyDraft}
                onChange={(e) => setShowHomilyDraft(e.target.checked)}
                className="accent-[#9E1B1B]"
              />
              <span>Incluir Reflexión Homilética</span>
            </label>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* PORTADA / CABECERA EDITORIAL DEL SUBSIDIO SOLEMNE                     */}
      {/* ===================================================================== */}
      <header className="text-center space-y-3 pb-6 border-b border-[#B89758]/40">
        <img
          src="/logos/liturgiapro-isotipo.webp"
          alt="Liturgia PRO"
          className="hidden print:block w-12 h-12 mx-auto object-contain"
        />
        <p className="font-cinzel text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {effectiveParish}
        </p>
        <p className="text-xs font-sans uppercase tracking-[0.18em] text-[#6E6357]">
          {effectivePlace}
        </p>
        <p className="text-xs font-cinzel uppercase tracking-[0.2em] text-[#8A6D3B] pt-1">
          {readableDate} {massTime ? `· ${massTime}` : ''}
        </p>
        <h2 className="font-cinzel-decorative text-2xl sm:text-3xl font-bold text-[#1A1A1A] leading-tight pt-1">
          {day.titulo_celebracion || day.celebracion}
        </h2>
        <p className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-[#9E1B1B]">
          {lang === 'en' ? solemnInfo.badgeEn : solemnInfo.badgeEs} ·{' '}
          {lang === 'en' ? `Vestments: ${translateColorEn(day.color)}` : `Ornamentos: ${day.color}`} ·{' '}
          {lang === 'en' ? `Cycle ${day.ciclo || 'B'}` : `Ciclo ${day.ciclo || 'B'}`}
        </p>
        <p className="rubric text-[14.5px] leading-relaxed max-w-xl mx-auto pt-2 text-left sm:text-center">
          {subsidy.notaLiturgica}
        </p>
      </header>

      {/* ===================================================================== */}
      {/* I. RITOS INICIALES / INTRODUCTORY RITES                               */}
      {/* ===================================================================== */}
      <section className="space-y-5">
        <MissalDivider
          symbol="✠"
          label={lang === 'en' ? 'I. Introductory Rites' : 'I. Ritos Iniciales'}
          vigilia={isVigiliaMode}
        />

        {showMoniciones && (
          <div className="space-y-1.5 pl-3.5 border-l-2 border-[#B89758]/70">
            <p className="rubric text-[13.5px]">
              {lang === 'en'
                ? 'Entrance Commentary (Commentator, before the entrance procession):'
                : 'Monición de entrada (El monitor, antes de iniciar la procesión):'}
            </p>
            <p className="font-serif italic text-[17.5px] leading-relaxed text-[#2D2926]">
              {subsidy.monicionEntrada}
            </p>
          </div>
        )}

        {useIncense && (
          <p className="rubric text-[14.5px]">
            {lang === 'en'
              ? 'Standing. Preceded by the thurifer with smoking thurible and the cross-bearer with acolytes carrying lighted candles, the celebrant proceeds to the altar, reverences it with a kiss, and incenses the cross and the altar.'
              : 'De pie. Precedido por el turiferario con el incienso humeante, la cruz procesional y los ciriales, el sacerdote llega al altar, lo venera con un beso e inciensa la cruz y el altar (IGMR 123).'}
          </p>
        )}

        {day.antifona_entrada && (
          <div className="space-y-1.5">
            <p className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
              {lang === 'en' ? 'Entrance Antiphon' : 'Antífona de Entrada'}
            </p>
            <MissalParagraph text={day.antifona_entrada} className="font-serif italic text-[18.5px] leading-relaxed" />
          </div>
        )}

        {/* Señal de la Cruz y Saludo Solemne */}
        <div className="space-y-2.5 pt-2">
          <p className="rubric text-[14.5px]">
            {lang === 'en'
              ? 'Standing. When the Entrance Chant is concluded, the Priest and the faithful sign themselves with the Sign of the Cross:'
              : 'De pie. Terminado el canto de entrada, el sacerdote y los fieles se santiguan:'}
          </p>
          <p className="priest-voice">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            <RubricatedText
              text={
                lang === 'en'
                  ? '✠ In the name of the Father, and of the Son, and of the Holy Spirit.'
                  : '✠ En el nombre del Padre, y del Hijo, y del Espíritu Santo.'
              }
            />
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {lang === 'en' ? 'Amen.' : 'Amén.'}
          </p>
          <p className="rubric text-[14.5px] pt-1">
            {lang === 'en'
              ? 'Then the Priest, extending his hands, greets the people:'
              : 'Enseguida el celebrante extiende las manos y saluda solemnemente a la asamblea:'}
          </p>
          <p className="priest-voice">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {subsidy.saludoSolemne}
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {lang === 'en' ? 'And with your spirit.' : 'Y con tu espíritu.'}
          </p>
        </div>

        {/* Acto Penitencial Solemne con Tropos Propios (3ª Forma) */}
        <div className="space-y-3 pt-2">
          <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
            {lang === 'en' ? 'Penitential Act (Solemn Tropes · Form C)' : 'Acto Penitencial Solemne (3ª Forma con Tropos)'}
          </p>
          <MissalParagraph text={subsidy.introduccionPenitencial} className="priest-voice missal-prose" />
          <p className="rubric text-[14px]">
            {lang === 'en'
              ? 'A brief pause for silence follows. Then the Priest, or a Deacon or another minister, makes the following invocations:'
              : 'Se guarda un breve silencio. Luego el sacerdote, o un ministro, proclama las invocaciones propias:'}
          </p>
          <div className="space-y-2.5 pl-1">
            {subsidy.troposPenitenciales.map((trope, idx) => (
              <div key={idx} className="space-y-0.5">
                <p className="priest-voice">
                  <span className="rubric mr-1.5 not-italic">℣.</span>
                  {trope.invocacion}
                </p>
                <p className="assembly-response pl-4">
                  <span className="rubric mr-1.5 not-italic">℟.</span>
                  {trope.respuesta}
                </p>
              </div>
            ))}
          </div>
          <p className="rubric text-[14px] pt-1">
            {lang === 'en' ? 'The absolution by the Priest follows:' : 'El sacerdote concluye con la absolución:'}
          </p>
          <p className="priest-voice">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {lang === 'en'
              ? 'May almighty God have mercy on us, forgive us our sins, and bring us to everlasting life.'
              : 'Dios todopoderoso tenga misericordia de nosotros, perdone nuestros pecados y nos lleve a la vida eterna.'}
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {lang === 'en' ? 'Amen.' : 'Amén.'}
          </p>
        </div>

        {/* Calenda de Navidad (solo 24 y 25 de diciembre) */}
        {subsidy.calendaNavidad && (
          <div className="space-y-3 pt-3 pl-3.5 border-l-2 border-[#B89758]">
            <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
              {subsidy.calendaNavidad.titulo}
            </p>
            <p className="text-xs font-cinzel uppercase tracking-[0.18em] text-[#8A6D3B]">
              {subsidy.calendaNavidad.subtitulo}
            </p>
            <p className="rubric text-[14px]">{subsidy.calendaNavidad.rubrica}</p>
            <div className="space-y-2.5 font-serif text-[18px] leading-[1.72] text-[#1A1A1A]">
              {subsidy.calendaNavidad.parrafos.map((par, i) =>
                i === 0 ? (
                  <MissalParagraph key={i} text={par} className="priest-voice missal-prose" />
                ) : (
                  <p key={i} className={i === subsidy.calendaNavidad!.parrafos.length - 1 ? 'font-semibold text-[#9E1B1B]' : ''}>
                    {par}
                  </p>
                )
              )}
            </div>
            <p className="rubric text-[14px]">{subsidy.calendaNavidad.rubricaFinal}</p>
          </div>
        )}

        {/* Himno del Gloria */}
        {includeGloria && (
          <div className="space-y-2.5 pt-2">
            <MissalDivider
              symbol="❖"
              label={lang === 'en' ? 'Gloria in Excelsis' : 'Himno del Gloria'}
              vigilia={isVigiliaMode}
            />
            <p className="rubric text-[14px]">
              {lang === 'en'
                ? 'Standing. Intoned solemnly by the Priest or choir:'
                : 'De pie. Se canta o se recita solemnemente el himno del Gloria:'}
            </p>
            <p className="priest-voice whitespace-pre-line leading-[1.72]">
              {lang === 'en'
                ? `Glory to God in the highest,\nand on earth peace to people of good will.\nWe praise you, we bless you,\nwe adore you, we glorify you,\nwe give you thanks for your great glory,\nLord God, heavenly King, O God, almighty Father.\n\nLord Jesus Christ, Only Begotten Son,\nLord God, Lamb of God, Son of the Father,\nyou take away the sins of the world, have mercy on us;\nyou take away the sins of the world, receive our prayer;\nyou are seated at the right hand of the Father, have mercy on us.\n\nFor you alone are the Holy One,\nyou alone are the Lord,\nyou alone are the Most High, Jesus Christ,\nwith the Holy Spirit, in the glory of God the Father. Amen.`
                : `Gloria a Dios en el cielo,\ny en la tierra paz a los hombres que ama el Señor.\nPor tu inmensa gloria te alabamos, te bendecimos,\nte adoramos, te glorificamos, te damos gracias,\nSeñor Dios, Rey celestial, Dios Padre todopoderoso.\n\nSeñor, Hijo único, Jesucristo;\nSeñor Dios, Cordero de Dios, Hijo del Padre;\ntú que quitas el pecado del mundo, ten piedad de nosotros;\ntú que quitas el pecado del mundo, atiende nuestra súplica;\ntú que estás sentado a la derecha del Padre, ten piedad de nosotros;\n\nporque sólo tú eres Santo, sólo tú Señor,\nsólo tú Altísimo, Jesucristo,\ncon el Espíritu Santo en la gloria de Dios Padre. Amén.`}
            </p>
          </div>
        )}

        {/* Oración Colecta */}
        {day.oracion_colecta && (
          <div className="space-y-2.5 pt-2">
            <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
              {lang === 'en' ? 'Collect' : 'Oración Colecta'}
            </p>
            <p className="rubric text-[14px]">
              {lang === 'en'
                ? 'With hands joined, the Priest says: Let us pray. All pray in silence with the Priest for a while. Then the Priest, with hands extended, says the Collect:'
                : 'El sacerdote, con las manos juntas, dice: Oremos. Todos oran en silencio unos momentos. Después, con las manos extendidas, dice:'}
            </p>
            <MissalParagraph text={day.oracion_colecta} className="priest-voice missal-prose" />
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {lang === 'en' ? 'Amen.' : 'Amén.'}
            </p>
          </div>
        )}
      </section>

      {/* ===================================================================== */}
      {/* II. LITURGIA DE LA PALABRA / LITURGY OF THE WORD                      */}
      {/* ===================================================================== */}
      <section className="space-y-6">
        <MissalDivider
          symbol="❖"
          label={lang === 'en' ? 'II. Liturgy of the Word' : 'II. Liturgia de la Palabra'}
          vigilia={isVigiliaMode}
        />

        {/* Primera Lectura */}
        {p?.primera_lectura?.texto && (
          <div className="space-y-3">
            {showMoniciones && (
              <div className="space-y-1 pl-3.5 border-l-2 border-[#B89758]/70">
                <p className="rubric text-[13.5px]">
                  {lang === 'en' ? 'Introduction to the First Reading (Seated):' : 'Monición a la Primera Lectura (Sentados):'}
                </p>
                <p className="font-serif italic text-[17px] leading-relaxed text-[#2D2926]">
                  {subsidy.monicionPrimeraLectura}
                </p>
              </div>
            )}
            <div className="space-y-0.5">
              <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
                {lang === 'en' ? 'First Reading' : 'Primera Lectura'}
              </p>
              <p className="rubric text-[15px]">
                {lang === 'en'
                  ? `A reading from ${p.primera_lectura.cita}`
                  : `${getLectionaryIntroduction(p.primera_lectura.cita, 'primera')} · ${extractCleanCitation(p.primera_lectura.cita)}`}
              </p>
            </div>
            <MissalParagraph
              text={cleanReadingText(p.primera_lectura.texto)}
              className="priest-voice missal-prose whitespace-pre-line"
            />
            <div className="flex flex-wrap gap-x-4 text-[17.5px]">
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {lang === 'en' ? 'The word of the Lord.' : 'Palabra de Dios.'}
              </p>
              <p className="assembly-response">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {lang === 'en' ? 'Thanks be to God.' : 'Te alabamos, Señor.'}
              </p>
            </div>
          </div>
        )}

        {/* Salmo Responsorial */}
        {p?.salmo_responsorial && (
          <div className="space-y-3 pt-2">
            <div className="space-y-0.5">
              <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
                {lang === 'en' ? 'Responsorial Psalm' : 'Salmo Responsorial'}
              </p>
              <p className="rubric text-[14.5px]">{p.salmo_responsorial.cita}</p>
            </div>
            {p.salmo_responsorial.respuesta && (
              <p className="assembly-response font-semibold text-[18.5px]">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {p.salmo_responsorial.respuesta.replace(/^R\/?\.?\s*/i, '')}
              </p>
            )}
            <div className="space-y-3 pl-2">
              {psalmStanzas.map((stanza, idx) => (
                <p key={idx} className="priest-voice whitespace-pre-line leading-[1.68]">
                  {stanza}{' '}
                  <span className="rubric not-italic font-semibold ml-1">℟.</span>
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Segunda Lectura */}
        {p?.segunda_lectura?.texto && (
          <div className="space-y-3 pt-2">
            {showMoniciones && (
              <div className="space-y-1 pl-3.5 border-l-2 border-[#B89758]/70">
                <p className="rubric text-[13.5px]">
                  {lang === 'en' ? 'Introduction to the Second Reading (Seated):' : 'Monición a la Segunda Lectura (Sentados):'}
                </p>
                <p className="font-serif italic text-[17px] leading-relaxed text-[#2D2926]">
                  {subsidy.monicionSegundaLectura}
                </p>
              </div>
            )}
            <div className="space-y-0.5">
              <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
                {lang === 'en' ? 'Second Reading' : 'Segunda Lectura'}
              </p>
              <p className="rubric text-[15px]">
                {lang === 'en'
                  ? `A reading from ${p.segunda_lectura.cita}`
                  : `${getLectionaryIntroduction(p.segunda_lectura.cita, 'segunda')} · ${extractCleanCitation(p.segunda_lectura.cita)}`}
              </p>
            </div>
            <MissalParagraph
              text={cleanReadingText(p.segunda_lectura.texto)}
              className="priest-voice missal-prose whitespace-pre-line"
            />
            <div className="flex flex-wrap gap-x-4 text-[17.5px]">
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {lang === 'en' ? 'The word of the Lord.' : 'Palabra de Dios.'}
              </p>
              <p className="assembly-response">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {lang === 'en' ? 'Thanks be to God.' : 'Te alabamos, Señor.'}
              </p>
            </div>
          </div>
        )}

        {/* Aclamación y Santo Evangelio */}
        {p?.evangelio?.texto && (
          <div className="space-y-3.5 pt-2">
            {showMoniciones && (
              <div className="space-y-1 pl-3.5 border-l-2 border-[#B89758]/70">
                <p className="rubric text-[13.5px]">
                  {lang === 'en' ? 'Introduction to the Gospel:' : 'Monición al Santo Evangelio:'}
                </p>
                <p className="font-serif italic text-[17px] leading-relaxed text-[#2D2926]">
                  {subsidy.monicionEvangelio}
                </p>
              </div>
            )}

            {useIncense && (
              <p className="rubric text-[14px]">
                {lang === 'en'
                  ? 'Standing. While the Alleluia is sung, the Priest puts incense into the thurible and blesses it. The Book of the Gospels is carried in procession to the ambo accompanied by lighted candles and incense (GIRM 131–133).'
                  : 'De pie. Mientras se canta la aclamación, el sacerdote impone y bendice el incienso; el Evangeliario es llevado en procesión al ambón acompañado de ciriales e incienso (IGMR 131–133).'}
              </p>
            )}

            {gospelAcclamation && (
              <div className="space-y-1">
                <p className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
                  {lang === 'en' ? 'Gospel Acclamation' : 'Aclamación antes del Evangelio'}
                </p>
                <p className="rubric text-[16px]">
                  <span className="not-italic font-semibold mr-1">℟.</span>
                  {gospelAcclamation.refrainOpen}
                </p>
                {gospelAcclamation.verse && (
                  <p className="font-serif italic text-[17px] text-[#2D2926] pl-4">{gospelAcclamation.verse}</p>
                )}
                <p className="rubric text-[16px]">
                  <span className="not-italic font-semibold mr-1">℟.</span>
                  {gospelAcclamation.refrainClose}
                </p>
              </div>
            )}

            <MissalDivider
              symbol="✠"
              label={lang === 'en' ? 'Holy Gospel' : 'Santo Evangelio'}
              vigilia={isVigiliaMode}
            />

            <p className="rubric text-[15px] text-center">
              {lang === 'en'
                ? p.evangelio.cita
                : `${getLectionaryIntroduction(p.evangelio.cita, 'evangelio')} · ${extractCleanCitation(p.evangelio.cita)}`}
            </p>

            <div className="space-y-1.5">
              <div className="flex flex-wrap gap-x-4">
                <p className="priest-voice">
                  <span className="rubric mr-1.5 not-italic">℣.</span>
                  {lang === 'en' ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
                </p>
                <p className="assembly-response">
                  <span className="rubric mr-1.5 not-italic">℟.</span>
                  {lang === 'en' ? 'And with your spirit.' : 'Y con tu espíritu.'}
                </p>
              </div>
              <p className="rubric text-[13.5px]">
                {lang === 'en'
                  ? 'He signs the book and himself on the forehead, lips, and breast:'
                  : 'Signa el libro y se signa a sí mismo en la frente, en los labios y en el pecho:'}
              </p>
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                <RubricatedText
                  text={
                    lang === 'en'
                      ? `✠ A reading from the holy Gospel according to ${getEnglishEvangelist(p.evangelio.cita)}.`
                      : `✠ Lectura del santo Evangelio según ${getGospelEvangelistName(p.evangelio.cita)}.`
                  }
                />
              </p>
              <p className="assembly-response pl-4">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {lang === 'en' ? 'Glory to you, O Lord.' : 'Gloria a ti, Señor.'}
              </p>
              {useIncense && (
                <p className="rubric text-[13.5px]">
                  {lang === 'en'
                    ? 'The Priest or Deacon incenses the Book of the Gospels and proclaims the Gospel:'
                    : 'El sacerdote o diácono inciensa el Evangeliario y enseguida proclama el Evangelio:'}
                </p>
              )}
            </div>

            <MissalParagraph
              text={cleanReadingText(p.evangelio.texto)}
              className="priest-voice missal-prose whitespace-pre-line"
            />

            <div className="flex flex-wrap gap-x-4 text-[17.5px]">
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {lang === 'en' ? 'The Gospel of the Lord.' : 'Palabra del Señor.'}
              </p>
              <p className="assembly-response">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {lang === 'en' ? 'Praise to you, Lord Jesus Christ.' : 'Gloria a ti, Señor Jesús.'}
              </p>
            </div>
          </div>
        )}

        {/* Homilía */}
        <div className="pt-2 space-y-2.5">
          <p className="rubric text-[14.5px]">
            {lang === 'en'
              ? 'Seated. Homily by the celebrant, followed by a brief sacred silence.'
              : 'Sentados. Homilía del sacerdote celebrante y breve silencio sagrado de meditación.'}
          </p>
          {showHomilyDraft && lang === 'es' && day.reflexion_homiletica && day.reflexion_homiletica.length > 0 && (
            <div className="pl-3.5 border-l-2 border-[#B89758] space-y-2.5 font-serif italic text-[17.5px] leading-relaxed text-[#2D2926]">
              {day.reflexion_homiletica.map((par, i) => (
                <p key={i}>{par}</p>
              ))}
            </div>
          )}
        </div>

        {/* Profesión de Fe (Credo) — el celebrante inicia directamente sin monición */}
        {includeCredo && (
          <div className="space-y-3 pt-2">
            <MissalDivider
              symbol="❖"
              label={lang === 'en' ? 'Profession of Faith (Creed)' : 'Profesión de Fe (Credo)'}
              vigilia={isVigiliaMode}
            />
            <p className="rubric text-[14px]">
              {isKneelSolemnity
                ? lang === 'en'
                  ? 'Standing. On this Solemnity, all kneel reverently at the words of the Incarnation.'
                  : 'De pie. En esta solemnidad todos se arrodillan reverentemente al proclamar las palabras de la Encarnación.'
                : lang === 'en'
                  ? 'Standing. All bow profoundly at the words of the Incarnation.'
                  : 'De pie. Todos se inclinan profundamente al pronunciar las palabras de la Encarnación.'}
            </p>
            <p className="priest-voice whitespace-pre-line leading-[1.7]">
              {lang === 'en'
                ? isBaptismalSeason
                  ? `I believe in God, the Father almighty,\nCreator of heaven and earth,\nand in Jesus Christ, his only Son, our Lord,\nwho was conceived by the Holy Spirit, born of the Virgin Mary,\nsuffered under Pontius Pilate, was crucified, died and was buried;\nhe descended into hell; on the third day he rose again from the dead;\nhe ascended into heaven, and is seated at the right hand of God the Father almighty;\nfrom there he will come to judge the living and the dead.\nI believe in the Holy Spirit, the holy catholic Church,\nthe communion of saints, the forgiveness of sins,\nthe resurrection of the body, and life everlasting. Amen.`
                  : `I believe in one God, the Father almighty,\nmaker of heaven and earth, of all things visible and invisible.\nI believe in one Lord Jesus Christ, the Only Begotten Son of God,\nborn of the Father before all ages. God from God, Light from Light,\ntrue God from true God, begotten, not made, consubstantial with the Father;\nthrough him all things were made. For us men and for our salvation\nhe came down from heaven, and by the Holy Spirit was incarnate of the Virgin Mary,\nand became man. For our sake he was crucified under Pontius Pilate,\nhe suffered death and was buried, and rose again on the third day\nin accordance with the Scriptures. He ascended into heaven\nand is seated at the right hand of the Father.\nHe will come again in glory to judge the living and the dead\nand his kingdom will have no end.\nI believe in the Holy Spirit, the Lord, the giver of life,\nwho proceeds from the Father and the Son, who with the Father and the Son\nis adored and glorified, who has spoken through the prophets.\nI believe in one, holy, catholic and apostolic Church.\nI confess one Baptism for the forgiveness of sins\nand I look forward to the resurrection of the dead\nand the life of the world to come. Amen.`
                : isBaptismalSeason
                  ? `Creo en Dios, Padre todopoderoso, Creador del cielo y de la tierra.\nCreo en Jesucristo, su único Hijo, nuestro Señor,\nque fue concebido por obra y gracia del Espíritu Santo, nació de santa María Virgen,\npadeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado,\ndescendió a los infiernos, al tercer día resucitó de entre los muertos,\nsubió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso.\nDesde allí ha de venir a juzgar a vivos y muertos.\nCreo en el Espíritu Santo, la santa Iglesia católica,\nla comunión de los santos, el perdón de los pecados,\nla resurrección de la carne y la vida eterna. Amén.`
                  : `Creo en un solo Dios, Padre todopoderoso,\nCreador del cielo y de la tierra, de todo lo visible y lo invisible.\nCreo en un solo Señor, Jesucristo, Hijo único de Dios,\nnacido del Padre antes de todos los siglos: Dios de Dios, Luz de Luz,\nDios verdadero de Dios verdadero, engendrado, no creado,\nde la misma naturaleza del Padre, por quien todo fue hecho;\nque por nosotros, los hombres, y por nuestra salvación bajó del cielo,\ny por obra del Espíritu Santo se encarnó de María, la Virgen, y se hizo hombre;\ny por nuestra causa fue crucificado en tiempos de Poncio Pilato;\npadeció y fue sepultado, y resucitó al tercer día, según las Escrituras,\ny subió al cielo, y está sentado a la derecha del Padre;\ny de nuevo vendrá con gloria para juzgar a vivos y muertos,\ny su reino no tendrá fin.\nCreo en el Espíritu Santo, Señor y dador de vida,\nque procede del Padre y del Hijo, que con el Padre y el Hijo\nrecibe una misma adoración y gloria, y que habló por los profetas.\nCreo en la Iglesia, que es una, santa, católica y apostólica.\nConfieso que hay un solo bautismo para el perdón de los pecados.\nEspero la resurrección de los muertos y la vida del mundo futuro. Amén.`}
            </p>
          </div>
        )}

        {/* Oración de los Fieles (Completa con Introducción, Peticiones con Parroquia/Capilla y Conclusión) */}
        <div className="space-y-3.5 pt-2">
          <MissalDivider
            symbol="❖"
            label={lang === 'en' ? 'Universal Prayer (Prayer of the Faithful)' : 'Oración de los Fieles'}
            vigilia={isVigiliaMode}
          />
          <p className="rubric text-[14px]">
            {lang === 'en'
              ? 'Standing. Introduction by the celebrant from the chair:'
              : 'De pie. Introducción del celebrante desde la sede:'}
          </p>
          <MissalParagraph text={subsidy.oracionFieles.introduccion} className="priest-voice missal-prose" />
          <p className="assembly-response pl-4 font-semibold">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {subsidy.oracionFieles.respuesta}
          </p>

          <ol className="list-decimal pl-6 space-y-2.5 text-[18px] leading-[1.68] font-serif text-[#1A1A1A]">
            {subsidy.oracionFieles.peticiones.map((pet, idx) => (
              <li key={idx}>
                <RubricatedText text={pet} />{' '}
                <span className="rubric not-italic font-semibold ml-1">℟.</span>
              </li>
            ))}
          </ol>

          <p className="rubric text-[14px] pt-1">
            {lang === 'en'
              ? 'Concluding prayer by the celebrant with hands extended:'
              : 'Oración conclusiva del celebrante con las manos extendidas:'}
          </p>
          <MissalParagraph text={subsidy.oracionFieles.conclusion} className="priest-voice missal-prose" />
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {lang === 'en' ? 'Amen.' : 'Amén.'}
          </p>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* III. LITURGIA EUCARÍSTICA / LITURGY OF THE EUCHARIST                  */}
      {/* ===================================================================== */}
      <section className="space-y-6">
        <MissalDivider
          symbol="✠"
          label={lang === 'en' ? 'III. Liturgy of the Eucharist' : 'III. Liturgia Eucarística'}
          vigilia={isVigiliaMode}
        />

        {showMoniciones && (
          <div className="space-y-1 pl-3.5 border-l-2 border-[#B89758]/70">
            <p className="rubric text-[13.5px]">
              {lang === 'en' ? 'Offertory Commentary (Seated):' : 'Monición de Ofertorio (Sentados):'}
            </p>
            <p className="font-serif italic text-[17px] leading-relaxed text-[#2D2926]">
              {subsidy.monicionOfertorio}
            </p>
          </div>
        )}

        <p className="rubric text-[14px]">
          {useIncense
            ? lang === 'en'
              ? 'While the gifts of bread and wine are brought to the altar, the Offertory chant is sung. The celebrant incenses the offerings, the cross, and the altar; afterwards the deacon or another minister incenses the celebrant and the people (GIRM 75, 144). All stand:'
              : 'Mientras se presentan el pan y el vino en el altar, se entona el canto de ofertorio. Dispuestas las ofrendas, el celebrante inciensa los dones, la cruz y el altar; después el diácono o ministro inciensa al celebrante y al pueblo (IGMR 75, 144). Todos se ponen de pie:'
            : lang === 'en'
              ? 'The gifts of bread and wine are placed upon the altar. Standing, the Priest invites the faithful to pray:'
              : 'Dispuestas las ofrendas sobre el altar, todos se ponen de pie y el sacerdote invita a orar:'}
        </p>

        {/* Orate fratres */}
        <div className="space-y-2">
          <p className="priest-voice">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {lang === 'en'
              ? 'Pray, brethren (brothers and sisters), that my sacrifice and yours may be acceptable to God, the almighty Father.'
              : 'Oren, hermanos, para que este sacrificio, mío y de ustedes, sea agradable a Dios, Padre todopoderoso.'}
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {lang === 'en'
              ? 'May the Lord accept the sacrifice at your hands for the praise and glory of his name, for our good and the good of all his holy Church.'
              : 'El Señor reciba de tus manos este sacrificio, para alabanza y gloria de su nombre, para nuestro bien y el de toda su santa Iglesia.'}
          </p>
        </div>

        {/* Oración sobre las Ofrendas */}
        {day.oracion_ofrendas && (
          <div className="space-y-2.5 pt-1">
            <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
              {lang === 'en' ? 'Prayer over the Offerings' : 'Oración sobre las Ofrendas'}
            </p>
            <MissalParagraph text={day.oracion_ofrendas} className="priest-voice missal-prose" />
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {lang === 'en' ? 'Amen.' : 'Amén.'}
            </p>
          </div>
        )}

        {/* Prefacio Propio */}
        <div className="space-y-3 pt-2">
          <MissalDivider symbol="✠" label={proper.prefacioTitulo} vigilia={isVigiliaMode} />
          <p className="rubric text-center text-[14.5px]">{proper.prefacioSubtitulo}</p>
          <div className="space-y-2">
            <div className="flex flex-wrap gap-x-4">
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {lang === 'en' ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
              </p>
              <p className="assembly-response">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {lang === 'en' ? 'And with your spirit.' : 'Y con tu espíritu.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-4">
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {lang === 'en' ? 'Lift up your hearts.' : 'Levantemos el corazón.'}
              </p>
              <p className="assembly-response">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {lang === 'en' ? 'We lift them up to the Lord.' : 'Lo tenemos levantado hacia el Señor.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-4">
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {lang === 'en' ? 'Let us give thanks to the Lord our God.' : 'Demos gracias al Señor, nuestro Dios.'}
              </p>
              <p className="assembly-response">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {lang === 'en' ? 'It is right and just.' : 'Es justo y necesario.'}
              </p>
            </div>
          </div>

          <MissalParagraph text={proper.prefacioTexto} className="priest-voice missal-prose whitespace-pre-line pt-1" />

          {/* Sanctus */}
          <div className="space-y-1.5 pt-2">
            <p className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
              {lang === 'en' ? 'Sanctus (Holy, Holy, Holy)' : 'Canto del Santo · Sanctus'}
            </p>
            <p className="assembly-response whitespace-pre-line leading-[1.68]">
              {lang === 'en'
                ? 'Holy, Holy, Holy Lord God of hosts.\nHeaven and earth are full of your glory.\nHosanna in the highest.\nBlessed is he who comes in the name of the Lord.\nHosanna in the highest.'
                : 'Santo, Santo, Santo es el Señor, Dios del universo.\nLlenos están el cielo y la tierra de tu gloria.\n¡Hosanna en el cielo!\nBendito el que viene en nombre del Señor.\n¡Hosanna en el cielo!'}
            </p>
          </div>
        </div>

        {/* Selector discreto de Plegaria Eucarística (oculto al imprimir) + Plegaria completa */}
        <div className="space-y-4 pt-2">
          <div className="print:hidden flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E0D8CC]">
            <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
              {lang === 'en' ? 'Eucharistic Prayer' : 'Plegaria Eucarística'}
            </span>
            <div className="flex flex-wrap gap-1.5 font-sans">
              {(['canon1', 'canon2', 'canon3', 'canon4'] as CanonKey[]).map((key) => {
                const isActive = selectedCanon === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onSelectCanon(key)}
                    className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded border transition cursor-pointer ${
                      isActive
                        ? 'bg-[#9E1B1B] text-[#FAF8F5] border-[#9E1B1B]'
                        : 'bg-transparent text-[#9E1B1B] border-[#9E1B1B]/35 hover:bg-[#9E1B1B]/10'
                    }`}
                  >
                    {PLEGARIA_EUCARISTICA_DATA[key].shortLabel[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="hidden print:block missal-small-caps text-sm font-semibold text-[#9E1B1B] text-center">
            {PLEGARIA_EUCARISTICA_DATA[selectedCanon].title[lang]}
          </p>

          <EucharisticPrayerRenderer
            canon={selectedCanon}
            lang={lang}
            communicantesOverride={proper.communicantes}
            vigilia={isVigiliaMode}
          />
        </div>
      </section>

      {/* ===================================================================== */}
      {/* IV. RITO DE LA COMUNIÓN / COMMUNION RITE                              */}
      {/* ===================================================================== */}
      <section className="space-y-5">
        <MissalDivider
          symbol="❖"
          label={lang === 'en' ? 'IV. Communion Rite' : 'IV. Rito de la Comunión'}
          vigilia={isVigiliaMode}
        />

        <div className="space-y-2.5">
          <p className="rubric text-[14px]">
            {lang === 'en'
              ? 'Standing. Seasonal introduction to the Lord’s Prayer:'
              : 'De pie. Introducción propia del tiempo litúrgico a la Oración Dominical:'}
          </p>
          <p className="priest-voice">{subsidy.introPadreNuestro}</p>
          <p className="assembly-response whitespace-pre-line leading-[1.7] pl-2">
            {lang === 'en'
              ? `Our Father, who art in heaven, hallowed be thy name;\nthy kingdom come, thy will be done on earth as it is in heaven.\nGive us this day our daily bread,\nand forgive us our trespasses,\nas we forgive those who trespass against us;\nand lead us not into temptation, but deliver us from evil.`
              : `Padre nuestro, que estás en el cielo,\nsantificado sea tu Nombre; venga a nosotros tu reino;\nhágase tu voluntad en la tierra como en el cielo.\nDanos hoy nuestro pan de cada día;\nperdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden;\nno nos dejes caer en la tentación, y líbranos del mal.`}
          </p>
          <p className="priest-voice pt-1">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {lang === 'en'
              ? 'Deliver us, Lord, we pray, from every evil, graciously grant peace in our days, that, by the help of your mercy, we may be always free from sin and safe from all distress, as we await the blessed hope and the coming of our Savior, Jesus Christ.'
              : 'Líbranos de todos los males, Señor, y concédenos la paz en nuestros días, para que, ayudados por tu misericordia, vivamos siempre libres de pecado y protegidos de toda perturbación, mientras esperamos la gloriosa venida de nuestro Salvador Jesucristo.'}
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {lang === 'en'
              ? 'For the kingdom, the power and the glory are yours now and for ever.'
              : 'Tuyo es el reino, tuyo el poder y la gloria, por siempre, Señor.'}
          </p>
        </div>

        {/* Rito de la Paz y Cordero de Dios */}
        <div className="space-y-2 pt-2">
          <p className="priest-voice">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {lang === 'en'
              ? 'Lord Jesus Christ, who said to your Apostles: Peace I leave you, my peace I give you; look not on our sins, but on the faith of your Church, and graciously grant her peace and unity in accordance with your will. Who live and reign for ever and ever.'
              : 'Señor Jesucristo, que dijiste a tus apóstoles: «La paz les dejo, mi paz les doy», no tengas en cuenta nuestros pecados, sino la fe de tu Iglesia y, conforme a tu palabra, concédele la paz y la unidad. Tú que vives y reinas por los siglos de los siglos.'}
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {lang === 'en' ? 'Amen.' : 'Amén.'}
          </p>
          <div className="flex flex-wrap gap-x-4 pt-1">
            <p className="priest-voice">
              <span className="rubric mr-1.5 not-italic">℣.</span>
              {lang === 'en' ? 'The peace of the Lord be with you always.' : 'La paz del Señor esté siempre con ustedes.'}
            </p>
            <p className="assembly-response">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {lang === 'en' ? 'And with your spirit.' : 'Y con tu espíritu.'}
            </p>
          </div>
          <p className="priest-voice">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {lang === 'en' ? 'Let us offer each other the sign of peace.' : 'Dense fraternalmente la paz.'}
          </p>

          <p className="rubric text-[14px] pt-2">
            {lang === 'en'
              ? 'Fraction of the Bread. Meanwhile, the Lamb of God is sung or said:'
              : 'Fracción del Pan. Mientras tanto se canta o se dice:'}
          </p>
          <div className="space-y-1 pl-2">
            <p className="priest-voice">
              <span className="rubric mr-1.5 not-italic">℣.</span>
              {lang === 'en' ? 'Lamb of God, you take away the sins of the world,' : 'Cordero de Dios, que quitas el pecado del mundo,'}{' '}
              <span className="rubric mx-1 not-italic">℟.</span>
              <span className="font-semibold">{lang === 'en' ? 'have mercy on us. (×2)' : 'ten piedad de nosotros. (×2)'}</span>
            </p>
            <p className="priest-voice">
              <span className="rubric mr-1.5 not-italic">℣.</span>
              {lang === 'en' ? 'Lamb of God, you take away the sins of the world,' : 'Cordero de Dios, que quitas el pecado del mundo,'}{' '}
              <span className="rubric mx-1 not-italic">℟.</span>
              <span className="font-semibold">{lang === 'en' ? 'grant us peace.' : 'danos la paz.'}</span>
            </p>
          </div>

          <p className="priest-voice pt-2">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {lang === 'en'
              ? 'Behold the Lamb of God, behold him who takes away the sins of the world. Blessed are those called to the supper of the Lamb.'
              : 'Éste es el Cordero de Dios, que quita el pecado del mundo. Dichosos los invitados a la cena del Señor.'}
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {lang === 'en'
              ? 'Lord, I am not worthy that you should enter under my roof, but only say the word and my soul shall be healed.'
              : 'Señor, no soy digno de que entres en mi casa, pero una palabra tuya bastará para sanarme.'}
          </p>
        </div>

        {showMoniciones && (
          <div className="space-y-1 pl-3.5 border-l-2 border-[#B89758]/70">
            <p className="rubric text-[13.5px]">
              {lang === 'en' ? 'Communion Commentary:' : 'Monición de Comunión:'}
            </p>
            <p className="font-serif italic text-[17px] leading-relaxed text-[#2D2926]">
              {subsidy.monicionComunion}
            </p>
          </div>
        )}

        {day.antifona_comunion && (
          <div className="space-y-1.5">
            <p className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
              {lang === 'en' ? 'Communion Antiphon' : 'Antífona de la Comunión'}
            </p>
            <MissalParagraph text={day.antifona_comunion} className="font-serif italic text-[18.5px] leading-relaxed" />
          </div>
        )}

        {day.oracion_comunion && (
          <div className="space-y-2.5 pt-2">
            <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
              {lang === 'en' ? 'Prayer after Communion' : 'Oración después de la Comunión'}
            </p>
            <p className="rubric text-[14px]">
              {lang === 'en' ? 'Standing. The Priest says: Let us pray.' : 'De pie. El sacerdote dice: Oremos.'}
            </p>
            <MissalParagraph text={day.oracion_comunion} className="priest-voice missal-prose" />
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {lang === 'en' ? 'Amen.' : 'Amén.'}
            </p>
          </div>
        )}

        {/* Rito Propio Post-Comunión (Belén en Navidad / Bendición de Familias / Año Nuevo) */}
        {subsidy.ritoPropioPostComunion && (
          <div className="space-y-3 pt-4 pl-4 border-l-2 border-[#9E1B1B]">
            <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
              {subsidy.ritoPropioPostComunion.titulo}
            </p>
            <p className="rubric text-[14px]">{subsidy.ritoPropioPostComunion.rubricaIntro}</p>
            <MissalParagraph
              text={subsidy.ritoPropioPostComunion.monicion}
              className="priest-voice missal-prose"
            />
            <p className="rubric text-[14px]">{subsidy.ritoPropioPostComunion.rubricaOracion}</p>
            <MissalParagraph
              text={subsidy.ritoPropioPostComunion.oracion}
              className="priest-voice missal-prose"
            />
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {lang === 'en' ? 'Amen.' : 'Amén.'}
            </p>
            <p className="rubric text-[14px]">{subsidy.ritoPropioPostComunion.rubricaFinal}</p>
          </div>
        )}
      </section>

      {/* ===================================================================== */}
      {/* V. RITO DE CONCLUSIÓN Y BENDICIÓN SOLEMNE                             */}
      {/* ===================================================================== */}
      <section className="space-y-5">
        <MissalDivider
          symbol="✠"
          label={lang === 'en' ? 'V. Concluding Rites & Solemn Blessing' : 'V. Rito de Conclusión y Bendición Solemne'}
          vigilia={isVigiliaMode}
        />

        {showMoniciones && (
          <div className="space-y-1 pl-3.5 border-l-2 border-[#B89758]/70">
            <p className="rubric text-[13.5px]">
              {lang === 'en'
                ? 'Dismissal Commentary & Missionary Sending:'
                : 'Monición de despedida y envío misionero:'}
            </p>
            <p className="font-serif italic text-[17px] leading-relaxed text-[#2D2926]">
              {subsidy.monicionDespedida}
            </p>
          </div>
        )}

        <div className="space-y-3">
          <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B] text-center">
            {subsidy.bendicionSolemne.titulo}
          </p>
          <p className="rubric text-[14px]">
            {lang === 'en'
              ? 'Standing. The Priest greets the people and extends his hands over them:'
              : 'De pie. El sacerdote saluda a la asamblea y extiende las manos sobre el pueblo para impartir la bendición solemne:'}
          </p>
          <div className="flex flex-wrap gap-x-4">
            <p className="priest-voice">
              <span className="rubric mr-1.5 not-italic">℣.</span>
              {lang === 'en' ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
            </p>
            <p className="assembly-response">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {lang === 'en' ? 'And with your spirit.' : 'Y con tu espíritu.'}
            </p>
          </div>
          <p className="rubric text-[14.5px]">
            {lang === 'en'
              ? 'The Deacon or Priest says: Bow down for the blessing.'
              : 'El diácono o el mismo sacerdote dice: Inclinen la cabeza para recibir la bendición.'}
          </p>

          <div className="space-y-3 pl-1">
            {subsidy.bendicionSolemne.invocaciones.map((inv, idx) => (
              <p key={idx} className="priest-voice leading-[1.7]">
                <span className="rubric mr-1.5 not-italic">❖</span>
                {inv}{' '}
                <span className="rubric mx-1 not-italic font-semibold">℟.</span>
                <strong>{lang === 'en' ? 'Amen.' : 'Amén.'}</strong>
              </p>
            ))}

            <p className="priest-voice leading-[1.7] pt-1">
              <span className="rubric mr-1.5 not-italic">❖</span>
              <RubricatedText
                text={
                  lang === 'en'
                    ? 'And may the blessing of almighty God, the Father, and the Son, ✠ and the Holy Spirit, come down on you and remain with you for ever.'
                    : 'Y la bendición de Dios todopoderoso, ✠ Padre, Hijo y Espíritu Santo, descienda sobre ustedes y permanezca para siempre.'
                }
              />{' '}
              <span className="rubric mx-1 not-italic font-semibold">℟.</span>
              <strong>{lang === 'en' ? 'Amen.' : 'Amén.'}</strong>
            </p>
          </div>

          <div className="pt-3 space-y-1">
            <p className="priest-voice">
              <span className="rubric mr-1.5 not-italic">℣.</span>
              {subsidy.despedida.priest}
            </p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {subsidy.despedida.assembly}
            </p>
          </div>
        </div>

        {/* Colofón del Subsidio (como el pie de página del PDF de Navidad) */}
        <footer className="pt-6 mt-6 border-t border-[#B89758]/40 text-center space-y-1">
          <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
            ✠ {effectiveParish} · {effectivePlace} ✠
          </p>
          <p className="text-[11px] font-serif italic text-[#786D62]">
            {lang === 'en'
              ? 'Liturgia PRO · Solemn Liturgical Subsidy (Roman Missal · USCCB)'
              : 'Liturgia PRO · Subsidio Litúrgico Solemne (Misal Romano · CEM)'}
          </p>
        </footer>
      </section>
    </div>
  );
};
