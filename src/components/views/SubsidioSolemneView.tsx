import React, { useState, useEffect, useMemo } from 'react';
import { Printer, Copy, Check, Flame } from 'lucide-react';
import { LiturgicalDay } from '../../types/liturgia';
import { CanonKey, CANON_SELECTOR_LIST, PLEGARIA_EUCARISTICA_DATA } from '../../data/plegariasEucaristicas';
import { getProperEucharisticGuidance } from '../../data/prefaciosMisal';
import {
  getLiturgicalGreetingForDay,
  OUR_FATHER_INTROS_ES,
  PRIVATE_COMMUNION_PRAYERS,
  DISMISSAL_FORMULAS,
} from '../../data/saludosLiturgicos';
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
 * Vista editorial del «Subsidio Litúrgico Solemne» (estética Misal Iluminado abierta),
 * sincronizada con todas las rúbricas, oraciones secretas del sacerdote, saludos propios,
 * 3 formas penitenciales, catálogo de prefacios, 10 Plegarias Eucarísticas, Padre Nuestro I–IV,
 * Bendición Solemne y 4 Fórmulas de Despedida en Español (CEM México) e Inglés (USCCB).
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
  const isEn = lang === 'en';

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

  // Selectores litúrgicos discretos sincronizados con MisaView / MisaEnglishBody
  const [greetingIdx, setGreetingIdx] = useState(0);
  const [penitentialMode, setPenitentialMode] = useState<'forma3' | 'forma1' | 'forma2'>('forma3');
  const [prefaceOffset, setPrefaceOffset] = useState(0);
  const [ourFatherIdx, setOurFatherIdx] = useState(0); // 0 = Solemne propia, 1..4 = I..IV
  const [privateCommIdx, setPrivateCommIdx] = useState(0);
  const [dismissalIdx, setDismissalIdx] = useState(0); // 0 = Propia solemne, 1..4 = I..IV

  useEffect(() => {
    try {
      setParishName(localStorage.getItem(`liturgiapro_subsidio_parish_${lang}`) || '');
      setCityOrDiocese(localStorage.getItem(`liturgiapro_subsidio_place_${lang}`) || '');
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    setGreetingIdx(0);
    setPenitentialMode('forma3');
    setPrefaceOffset(0);
    setOurFatherIdx(0);
    setPrivateCommIdx(0);
    setDismissalIdx(0);
  }, [day.fecha]);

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
    (isEn ? 'St. Peter the Apostle Parish' : 'Parroquia San Pedro Apóstol');
  const effectivePlace =
    cityOrDiocese.trim() ||
    (isEn ? 'Archdiocese of Monterrey' : 'Allende, N.L. · Arquidiócesis de Monterrey');

  const subsidy = useMemo(
    () => getSolemnSubsidyContent(day, lang, effectiveParish, effectivePlace),
    [day, lang, effectiveParish, effectivePlace]
  );
  const proper = useMemo(() => getProperEucharisticGuidance(day, lang), [day, lang]);
  const greetingInfo = useMemo(() => getLiturgicalGreetingForDay(day), [day]);

  const greetingOptions = useMemo(() => {
    const solemnFirst = {
      label: isEn ? 'Solemn Proper' : 'Fórmula Solemne',
      text: subsidy.saludoSolemne,
    };
    const rest = greetingInfo.options
      .map((opt) => ({
        label: isEn ? opt.labelEn : opt.labelEs,
        text: (isEn ? opt.linesEn : opt.linesEs).join(' '),
      }))
      .filter((o) => o.text.trim() !== solemnFirst.text.trim());
    return [solemnFirst, ...rest];
  }, [subsidy.saludoSolemne, greetingInfo.options, isEn]);

  const activeGreeting = greetingOptions[greetingIdx % greetingOptions.length];
  const activePreface =
    proper.prefaciosOpciones[
      (proper.prefacioDefaultIndex + prefaceOffset) % proper.prefaciosOpciones.length
    ];

  const activeOurFatherIntro =
    isEn || ourFatherIdx === 0
      ? subsidy.introPadreNuestro
      : OUR_FATHER_INTROS_ES[(ourFatherIdx - 1) % OUR_FATHER_INTROS_ES.length].linesEs.join(' ');

  const activeDismissal =
    dismissalIdx === 0
      ? { priest: subsidy.despedida.priest, assembly: subsidy.despedida.assembly }
      : {
          priest: isEn
            ? DISMISSAL_FORMULAS[(dismissalIdx - 1) % DISMISSAL_FORMULAS.length].en
            : DISMISSAL_FORMULAS[(dismissalIdx - 1) % DISMISSAL_FORMULAS.length].es,
          assembly: isEn ? 'Thanks be to God.' : 'Demos gracias a Dios.',
        };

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
      `${solemnInfo[isEn ? 'badgeEn' : 'badgeEs']} · ${isEn ? translateColorEn(day.color) : day.color} · ${isEn ? 'Cycle' : 'Ciclo'} ${day.ciclo || 'B'}`,
      '',
      subsidy.notaLiturgica,
      '',
      `--- ${isEn ? 'INTRODUCTORY RITES' : 'RITOS INICIALES'} ---`,
      showMoniciones ? subsidy.monicionEntrada : '',
      day.antifona_entrada ? `${isEn ? 'Entrance Antiphon' : 'Antífona de Entrada'}: ${day.antifona_entrada}` : '',
      activeGreeting.text,
      subsidy.introduccionPenitencial,
      ...subsidy.troposPenitenciales.map((t) => `℣. ${t.invocacion}  ℟. ${t.respuesta}`),
      day.oracion_colecta ? `\n${isEn ? 'Collect' : 'Oración Colecta'}:\n${day.oracion_colecta}` : '',
      '',
      `--- ${isEn ? 'LITURGY OF THE WORD' : 'LITURGIA DE LA PALABRA'} ---`,
      p?.primera_lectura?.texto ? `${p.primera_lectura.cita}\n${cleanReadingText(p.primera_lectura.texto)}` : '',
      p?.salmo_responsorial?.texto ? `\n${p.salmo_responsorial.cita}\n℟. ${p.salmo_responsorial.respuesta}\n${cleanReadingText(p.salmo_responsorial.texto)}` : '',
      p?.segunda_lectura?.texto ? `\n${p.segunda_lectura.cita}\n${cleanReadingText(p.segunda_lectura.texto)}` : '',
      p?.evangelio?.texto ? `\n✠ ${p.evangelio.cita}\n${cleanReadingText(p.evangelio.texto)}` : '',
      '',
      `--- ${isEn ? 'UNIVERSAL PRAYER' : 'ORACIÓN DE LOS FIELES'} ---`,
      subsidy.oracionFieles.introduccion,
      ...subsidy.oracionFieles.peticiones.map((pet, i) => `${i + 1}. ${pet}`),
      subsidy.oracionFieles.conclusion,
      '',
      `--- ${isEn ? 'PREFACE' : 'PREFACIO'} ---`,
      `${activePreface.titulo} · ${activePreface.subtitulo}`,
      activePreface.texto,
      '',
      `--- ${isEn ? 'SOLEMN BLESSING' : 'BENDICIÓN SOLEMNE'} ---`,
      subsidy.bendicionSolemne.titulo,
      ...subsidy.bendicionSolemne.invocaciones.map((inv) => `• ${inv} ℟. ${isEn ? 'Amen.' : 'Amén.'}`),
      `℣. ${activeDismissal.priest}  ℟. ${activeDismissal.assembly}`,
    ]
      .filter(Boolean)
      .join('\n');

    navigator.clipboard.writeText(lines);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const presets = isEn ? PARISH_PRESETS_EN : PARISH_PRESETS_ES;
  const inputClass = `w-full px-1 py-1.5 bg-transparent border-b text-sm font-serif focus:outline-none transition ${
    isVigiliaMode
      ? 'border-[#E8C36A]/35 text-[#F6EBD4] placeholder:text-[#C8B99B]/60 focus:border-[#E8C36A]'
      : 'border-[#B89758]/50 text-[#1A1A1A] placeholder:text-[#786D62]/65 focus:border-[#9E1B1B]'
  }`;

  return (
    <div className="space-y-8 subsidio-solemne-root">
      {/* ===================================================================== */}
      {/* BARRA EDITORIAL ABIERTA DE PERSONALIZACIÓN (SIN CAJA PESADA)          */}
      {/* ===================================================================== */}
      <div
        className={`print:hidden pb-5 border-b space-y-4 ${
          isVigiliaMode ? 'border-[#E8C36A]/25' : 'border-[#B89758]/40'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="rubric text-[13.5px]">
            {isEn
              ? 'Personalize parish or chapel name, time, and ceremonial rubrics for print / PDF:'
              : 'Personaliza el nombre de tu parroquia o capilla, hora y rúbricas ceremoniales para imprimir o exportar en PDF:'}
          </p>
          <div className="flex items-center gap-2 font-serif">
            <button
              type="button"
              onClick={handleCopySubsidy}
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs missal-small-caps border transition cursor-pointer ${
                isVigiliaMode
                  ? 'border-[#E8C36A]/55 text-[#F5DFAA] hover:bg-[#E8C36A] hover:text-[#16131A]'
                  : 'border-[#9E1B1B] text-[#9E1B1B] hover:bg-[#9E1B1B] hover:text-[#FAF8F5]'
              }`}
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              <span>{copied ? (isEn ? 'Copied' : 'Copiado') : isEn ? 'Copy' : 'Copiar'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs missal-small-caps border transition cursor-pointer ${
                isVigiliaMode
                  ? 'border-[#E8C36A] bg-[#E8C36A]/15 text-[#F5DFAA] hover:bg-[#E8C36A] hover:text-[#16131A]'
                  : 'border-[#9E1B1B] bg-[#9E1B1B] text-[#FAF8F5] hover:bg-[#7E1414]'
              }`}
            >
              <Printer size={12} />
              <span>{isEn ? 'Print / PDF' : 'Imprimir / PDF'}</span>
            </button>
          </div>
        </div>

        {/* Inputs Parroquia / Capilla · Ciudad · Hora */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5 space-y-0.5">
            <label className="rubric text-[12px] block">
              {isEn ? 'Parish or Chapel' : 'Parroquia o Capilla'}
            </label>
            <input
              type="text"
              value={parishName}
              onChange={(e) => handleParishChange(e.target.value)}
              placeholder={isEn ? 'St. Peter the Apostle Parish' : 'Parroquia San Pedro Apóstol'}
              className={inputClass}
            />
          </div>

          <div className="md:col-span-5 space-y-0.5">
            <label className="rubric text-[12px] block">
              {isEn ? 'City / Archdiocese' : 'Ciudad / Arquidiócesis'}
            </label>
            <input
              type="text"
              value={cityOrDiocese}
              onChange={(e) => handlePlaceChange(e.target.value)}
              placeholder={isEn ? 'Archdiocese of Monterrey' : 'Allende, N.L. · Arquidiócesis de Monterrey'}
              className={inputClass}
            />
          </div>

          <div className="md:col-span-2 space-y-0.5">
            <label className="rubric text-[12px] block">{isEn ? 'Mass Time' : 'Hora'}</label>
            <input
              type="text"
              value={massTime}
              onChange={(e) => handleTimeChange(e.target.value)}
              placeholder="12:00 p.m."
              className={inputClass}
            />
          </div>
        </div>

        {/* Acceso rápido de capillas en tipografía editorial limpia */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-serif">
          <span className="rubric text-[12.5px]">
            {isEn ? 'Quick select:' : 'Acceso rápido:'}
          </span>
          {presets.map((preset, idx) => {
            const active = effectiveParish === preset;
            return (
              <React.Fragment key={preset}>
                <button
                  type="button"
                  onClick={() => handleParishChange(preset)}
                  className={`italic transition cursor-pointer ${
                    active
                      ? isVigiliaMode
                        ? 'text-[#F5DFAA] font-bold underline decoration-[#E8C36A] underline-offset-4'
                        : 'text-[#9E1B1B] font-bold underline decoration-[#9E1B1B] underline-offset-4'
                      : isVigiliaMode
                        ? 'text-[#C8B99B] hover:text-[#FFF7E2]'
                        : 'text-[#6E6357] hover:text-[#9E1B1B]'
                  }`}
                >
                  {preset}
                </button>
                {idx < presets.length - 1 && (
                  <span className="text-[#B89758]/60" aria-hidden="true">·</span>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Opciones ceremoniales discretas */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-[13.5px] font-serif">
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={useIncense}
              onChange={(e) => setUseIncense(e.target.checked)}
              className="accent-[#9E1B1B]"
            />
            <Flame size={13} className="text-[#B89758]" />
            <span className="priest-voice text-[13.5px]">
              {isEn ? 'Incense Rubrics (GIRM 276)' : 'Rúbricas de Incienso (IGMR 276)'}
            </span>
          </label>

          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={showMoniciones}
              onChange={(e) => setShowMoniciones(e.target.checked)}
              className="accent-[#9E1B1B]"
            />
            <span className="priest-voice text-[13.5px]">
              {isEn ? 'Commentator Introductions' : 'Moniciones del Monitor'}
            </span>
          </label>

          {day.reflexion_homiletica && day.reflexion_homiletica.length > 0 && !isEn && (
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={showHomilyDraft}
                onChange={(e) => setShowHomilyDraft(e.target.checked)}
                className="accent-[#9E1B1B]"
              />
              <span className="priest-voice text-[13.5px]">Incluir Reflexión Homilética</span>
            </label>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* PORTADA / CABECERA EDITORIAL DEL SUBSIDIO SOLEMNE                     */}
      {/* ===================================================================== */}
      <header
        className={`text-center space-y-2.5 pb-6 border-b ${
          isVigiliaMode ? 'border-[#E8C36A]/25' : 'border-[#B89758]/40'
        }`}
      >
        <img
          src="/logos/liturgiapro-isotipo.webp"
          alt="Liturgia PRO"
          className="hidden print:block w-12 h-12 mx-auto object-contain"
        />
        <p className="font-cinzel text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {effectiveParish}
        </p>
        <p className="text-xs font-serif italic text-[#786D62]">
          {effectivePlace}
        </p>
        <p className="text-xs font-cinzel uppercase tracking-[0.18em] text-[#8A6D3B] pt-0.5">
          {readableDate} {massTime ? `· ${massTime}` : ''}
        </p>
        <h2
          className={`font-cinzel-decorative text-2xl sm:text-3xl font-bold leading-tight pt-1 ${
            isVigiliaMode ? 'text-[#F6EBD4]' : 'text-[#1A1A1A]'
          }`}
        >
          {day.titulo_celebracion || day.celebracion}
        </h2>
        <p className="text-xs font-cinzel font-semibold uppercase tracking-[0.15em] text-[#9E1B1B]">
          {isEn ? solemnInfo.badgeEn : solemnInfo.badgeEs} ·{' '}
          {isEn ? `Vestments: ${translateColorEn(day.color)}` : `Ornamentos: ${day.color}`} ·{' '}
          {isEn ? `Cycle ${day.ciclo || 'B'}` : `Ciclo ${day.ciclo || 'B'}`}
        </p>
        <p className="rubric text-[14.5px] leading-relaxed max-w-xl mx-auto pt-1.5 text-left sm:text-center">
          {subsidy.notaLiturgica}
        </p>
      </header>

      {/* ===================================================================== */}
      {/* I. RITOS INICIALES / INTRODUCTORY RITES                               */}
      {/* ===================================================================== */}
      <section className="space-y-5">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Introductory Rites' : 'I. Ritos Iniciales'}
          vigilia={isVigiliaMode}
        />

        {showMoniciones && (
          <div className="space-y-1.5 pl-3.5 border-l-2 border-[#B89758]/70">
            <p className="rubric text-[13.5px]">
              {isEn
                ? 'Entrance Commentary (Commentator, before the entrance procession):'
                : 'Monición de entrada (El monitor, antes de iniciar la procesión):'}
            </p>
            <p className="priest-voice italic text-[17.5px] leading-relaxed">
              {subsidy.monicionEntrada}
            </p>
          </div>
        )}

        {useIncense && (
          <p className="rubric text-[14.5px]">
            {isEn
              ? 'Standing. Preceded by the thurifer with smoking thurible and the cross-bearer with acolytes carrying lighted candles, the celebrant proceeds to the altar, reverences it with a kiss, and incenses the cross and the altar (GIRM 123).'
              : 'De pie. Precedido por el turiferario con el incienso humeante, la cruz procesional y los ciriales, el sacerdote llega al altar, lo venera con un beso e inciensa la cruz y el altar (IGMR 123).'}
          </p>
        )}

        {day.antifona_entrada && (
          <div className="space-y-1.5">
            <p className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
              {isEn ? 'Entrance Antiphon' : 'Antífona de Entrada'}
            </p>
            <MissalParagraph text={day.antifona_entrada} className="priest-voice italic text-[18.5px] leading-relaxed" />
          </div>
        )}

        {/* Señal de la Cruz y Saludo Solemne con selector discreto */}
        <div className="space-y-2.5 pt-2">
          <p className="rubric text-[14.5px]">
            {isEn
              ? 'Standing. When the Entrance Chant is concluded, the Priest and the faithful sign themselves with the Sign of the Cross:'
              : 'De pie. Terminado el canto de entrada, el sacerdote y los fieles se santiguan:'}
          </p>
          <p className="priest-voice">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            <RubricatedText
              text={
                isEn
                  ? 'In the name of the Father, and of the Son, ✠ and of the Holy Spirit.'
                  : 'En el nombre del Padre, y del Hijo, ✠ y del Espíritu Santo.'
              }
            />
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Amen.' : 'Amén.'}
          </p>

          <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
            <p className="rubric text-[14.5px]">
              {isEn
                ? `Extending his hands, the Priest greets the people (${activeGreeting.label}):`
                : `Extendiendo las manos, el sacerdote saluda a la asamblea (${activeGreeting.label}):`}
            </p>
            {greetingOptions.length > 1 && (
              <button
                type="button"
                onClick={() => setGreetingIdx((v) => (v + 1) % greetingOptions.length)}
                className="print:hidden rubric text-xs underline decoration-[#9E1B1B]/45 underline-offset-4 hover:opacity-75 cursor-pointer"
              >
                {isEn ? '· other formula' : '· otra fórmula'}
              </button>
            )}
          </div>
          <p className="priest-voice">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {activeGreeting.text}
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
          </p>
        </div>

        {/* Acto Penitencial (3ª Forma Solemne por defecto, alternable I · II · III) */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
              {penitentialMode === 'forma3'
                ? isEn
                  ? 'Penitential Act · Form C (Solemn Tropes)'
                  : 'Acto Penitencial Solemne · 3.ª Forma (Tropos)'
                : penitentialMode === 'forma1'
                  ? isEn
                    ? 'Penitential Act · Form A (Confiteor)'
                    : 'Acto Penitencial · 1.ª Forma (Yo confieso)'
                  : isEn
                    ? 'Penitential Act · Form B (Dialogue)'
                    : 'Acto Penitencial · 2.ª Forma (Diálogo)'}
            </p>
            <button
              type="button"
              onClick={() =>
                setPenitentialMode((m) =>
                  m === 'forma3' ? 'forma1' : m === 'forma1' ? 'forma2' : 'forma3'
                )
              }
              className="print:hidden rubric text-xs underline decoration-[#9E1B1B]/45 underline-offset-4 hover:opacity-75 cursor-pointer"
            >
              {isEn ? '· other form' : '· otra forma'}
            </button>
          </div>

          <MissalParagraph text={subsidy.introduccionPenitencial} className="priest-voice missal-prose" />

          {penitentialMode === 'forma3' && (
            <>
              <p className="rubric text-[14px]">
                {isEn
                  ? 'A brief pause for silence follows. Then the Priest, or a Deacon or another minister, makes the invocations (integrates the Kyrie):'
                  : 'Se guarda un breve silencio. Luego el sacerdote, o un ministro, proclama las invocaciones propias (integra el Señor, ten piedad):'}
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
            </>
          )}

          {penitentialMode === 'forma1' && (
            <div className="space-y-2 pl-1">
              <p className="rubric text-[14px]">
                {isEn
                  ? 'A brief pause for silence follows. Then all recite together:'
                  : 'Se hace una breve pausa en silencio. Después, todos dicen a una voz:'}
              </p>
              <p className="assembly-response leading-[1.7]">
                {isEn
                  ? 'I confess to almighty God and to you, my brothers and sisters, that I have greatly sinned, in my thoughts and in my words, in what I have done and in what I have failed to do,'
                  : 'Yo confieso ante Dios todopoderoso y ante ustedes, hermanos, que he pecado mucho de pensamiento, palabra, obra y omisión.'}
              </p>
              <p className="rubric text-[14px]">
                {isEn ? 'And, striking their breast, they say:' : 'Golpeándose el pecho, dicen:'}
              </p>
              <p className="assembly-response leading-[1.7]">
                {isEn
                  ? 'through my fault, through my fault, through my most grievous fault;'
                  : 'Por mi culpa, por mi culpa, por mi gran culpa.'}
              </p>
              <p className="assembly-response leading-[1.7]">
                {isEn
                  ? 'therefore I ask blessed Mary ever-Virgin, all the Angels and Saints, and you, my brothers and sisters, to pray for me to the Lord our God.'
                  : 'Por eso ruego a santa María, siempre Virgen, a los ángeles, a los santos y a ustedes, hermanos, que intercedan por mí ante Dios, nuestro Señor.'}
              </p>
            </div>
          )}

          {penitentialMode === 'forma2' && (
            <div className="space-y-2 pl-1">
              <p className="rubric text-[14px]">
                {isEn ? 'A brief pause for silence follows. Then:' : 'Se hace una breve pausa en silencio. Después:'}
              </p>
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {isEn ? 'Have mercy on us, O Lord.' : 'Señor, ten misericordia de nosotros.'}
              </p>
              <p className="assembly-response pl-4">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {isEn ? 'For we have sinned against you.' : 'Porque hemos pecado contra ti.'}
              </p>
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {isEn ? 'Show us, O Lord, your mercy.' : 'Muéstranos, Señor, tu misericordia.'}
              </p>
              <p className="assembly-response pl-4">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {isEn ? 'And grant us your salvation.' : 'Y danos tu salvación.'}
              </p>
            </div>
          )}

          <p className="rubric text-[14px] pt-1">
            {isEn ? 'The absolution by the Priest follows:' : 'El sacerdote concluye con la absolución:'}
          </p>
          <p className="priest-voice">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {isEn
              ? 'May almighty God have mercy on us, forgive us our sins, and bring us to everlasting life.'
              : 'Dios todopoderoso tenga misericordia de nosotros, perdone nuestros pecados y nos lleve a la vida eterna.'}
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Amen.' : 'Amén.'}
          </p>

          {/* Kyrie (solo en Forma I y Forma II; en Forma III ya está integrado — IGMR 52) */}
          {penitentialMode !== 'forma3' && (
            <div className="space-y-1.5 pt-2 pl-1">
              <p className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
                {isEn ? 'Kyrie, Eleison' : 'Señor, ten piedad (Kyrie)'}
              </p>
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}{' '}
                <span className="rubric mx-1 not-italic">℟.</span>
                <span className="font-semibold">{isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}</span>
              </p>
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {isEn ? 'Christ, have mercy.' : 'Cristo, ten piedad.'}{' '}
                <span className="rubric mx-1 not-italic">℟.</span>
                <span className="font-semibold">{isEn ? 'Christ, have mercy.' : 'Cristo, ten piedad.'}</span>
              </p>
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}{' '}
                <span className="rubric mx-1 not-italic">℟.</span>
                <span className="font-semibold">{isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}</span>
              </p>
            </div>
          )}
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
            <div className="space-y-2.5 font-serif text-[18px] leading-[1.72]">
              {subsidy.calendaNavidad.parrafos.map((par, i) =>
                i === 0 ? (
                  <MissalParagraph key={i} text={par} className="priest-voice missal-prose" />
                ) : (
                  <p
                    key={i}
                    className={
                      i === subsidy.calendaNavidad!.parrafos.length - 1
                        ? 'font-semibold text-[#9E1B1B]'
                        : 'priest-voice'
                    }
                  >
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
              label={isEn ? 'Gloria in Excelsis' : 'Himno del Gloria'}
              vigilia={isVigiliaMode}
            />
            <p className="rubric text-[14px]">
              {isEn
                ? 'Standing. Intoned solemnly by the Priest or choir:'
                : 'De pie. Se canta o se recita solemnemente el himno del Gloria:'}
            </p>
            <p className="assembly-response whitespace-pre-line leading-[1.72]">
              {isEn
                ? `Glory to God in the highest,\nand on earth peace to people of good will.\nWe praise you, we bless you,\nwe adore you, we glorify you,\nwe give you thanks for your great glory,\nLord God, heavenly King, O God, almighty Father.\n\nLord Jesus Christ, Only Begotten Son,\nLord God, Lamb of God, Son of the Father,\nyou take away the sins of the world, have mercy on us;\nyou take away the sins of the world, receive our prayer;\nyou are seated at the right hand of the Father, have mercy on us.\n\nFor you alone are the Holy One,\nyou alone are the Lord,\nyou alone are the Most High, Jesus Christ,\nwith the Holy Spirit, in the glory of God the Father. Amen.`
                : `Gloria a Dios en el cielo,\ny en la tierra paz a los hombres que ama el Señor.\nPor tu inmensa gloria te alabamos, te bendecimos,\nte adoramos, te glorificamos, te damos gracias,\nSeñor Dios, Rey celestial, Dios Padre todopoderoso.\n\nSeñor, Hijo único, Jesucristo;\nSeñor Dios, Cordero de Dios, Hijo del Padre;\ntú que quitas el pecado del mundo, ten piedad de nosotros;\ntú que quitas el pecado del mundo, atiende nuestra súplica;\ntú que estás sentado a la derecha del Padre, ten piedad de nosotros;\n\nporque sólo tú eres Santo, sólo tú Señor,\nsólo tú Altísimo, Jesucristo,\ncon el Espíritu Santo en la gloria de Dios Padre. Amén.`}
            </p>
          </div>
        )}

        {/* Oración Colecta */}
        {day.oracion_colecta && (
          <div className="space-y-2.5 pt-2">
            <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
              {isEn ? 'Collect' : 'Oración Colecta'}
            </p>
            <p className="rubric text-[14px]">
              {isEn
                ? 'With hands joined, the Priest says: Let us pray. All pray in silence with the Priest for a while. Then the Priest, with hands extended, says the Collect:'
                : 'El sacerdote, con las manos juntas, dice: Oremos. Todos oran en silencio unos momentos. Después, con las manos extendidas, dice:'}
            </p>
            <MissalParagraph text={day.oracion_colecta} className="priest-voice missal-prose" />
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {isEn ? 'Amen.' : 'Amén.'}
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
          label={isEn ? 'II. Liturgy of the Word' : 'II. Liturgia de la Palabra'}
          vigilia={isVigiliaMode}
        />

        {/* Primera Lectura */}
        {p?.primera_lectura?.texto && (
          <div className="space-y-3">
            {showMoniciones && (
              <div className="space-y-1 pl-3.5 border-l-2 border-[#B89758]/70">
                <p className="rubric text-[13.5px]">
                  {isEn ? 'Introduction to the First Reading (Seated):' : 'Monición a la Primera Lectura (Sentados):'}
                </p>
                <p className="priest-voice italic text-[17px] leading-relaxed">
                  {subsidy.monicionPrimeraLectura}
                </p>
              </div>
            )}
            <div className="space-y-0.5">
              <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
                {isEn ? 'First Reading' : 'Primera Lectura'}
              </p>
              <p className="rubric text-[15px]">
                {isEn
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
                {isEn ? 'The word of the Lord.' : 'Palabra de Dios.'}
              </p>
              <p className="assembly-response">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {isEn ? 'Thanks be to God.' : 'Te alabamos, Señor.'}
              </p>
            </div>
          </div>
        )}

        {/* Salmo Responsorial */}
        {p?.salmo_responsorial && (
          <div className="space-y-3 pt-2">
            <div className="space-y-0.5">
              <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
                {isEn ? 'Responsorial Psalm' : 'Salmo Responsorial'}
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
                  {isEn ? 'Introduction to the Second Reading (Seated):' : 'Monición a la Segunda Lectura (Sentados):'}
                </p>
                <p className="priest-voice italic text-[17px] leading-relaxed">
                  {subsidy.monicionSegundaLectura}
                </p>
              </div>
            )}
            <div className="space-y-0.5">
              <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
                {isEn ? 'Second Reading' : 'Segunda Lectura'}
              </p>
              <p className="rubric text-[15px]">
                {isEn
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
                {isEn ? 'The word of the Lord.' : 'Palabra de Dios.'}
              </p>
              <p className="assembly-response">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {isEn ? 'Thanks be to God.' : 'Te alabamos, Señor.'}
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
                  {isEn ? 'Introduction to the Gospel:' : 'Monición al Santo Evangelio:'}
                </p>
                <p className="priest-voice italic text-[17px] leading-relaxed">
                  {subsidy.monicionEvangelio}
                </p>
              </div>
            )}

            {useIncense && (
              <p className="rubric text-[14px]">
                {isEn
                  ? 'Standing. While the Alleluia is sung, the Priest puts incense into the thurible and blesses it. The Book of the Gospels is carried in procession to the ambo accompanied by lighted candles and incense (GIRM 131–133).'
                  : 'De pie. Mientras se canta la aclamación, el sacerdote impone y bendice el incienso; el Evangeliario es llevado en procesión al ambón acompañado de ciriales e incienso (IGMR 131–133).'}
              </p>
            )}

            {gospelAcclamation && (
              <div className="space-y-1">
                <p className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
                  {isEn ? 'Gospel Acclamation' : 'Aclamación antes del Evangelio'}
                </p>
                <p className="rubric text-[16px]">
                  <span className="not-italic font-semibold mr-1">℟.</span>
                  {gospelAcclamation.refrainOpen}
                </p>
                {gospelAcclamation.verse && (
                  <p className="priest-voice italic text-[17px] pl-4">{gospelAcclamation.verse}</p>
                )}
                <p className="rubric text-[16px]">
                  <span className="not-italic font-semibold mr-1">℟.</span>
                  {gospelAcclamation.refrainClose}
                </p>
              </div>
            )}

            {/* Oración privada antes del Evangelio */}
            <div className="space-y-1 pl-3 border-l border-[#9E1B1B]/40">
              <p className="rubric text-[13.5px]">
                {isEn
                  ? 'Bowing profoundly before the altar, the Priest says quietly:'
                  : 'Inclinado profundamente ante el altar, el sacerdote dice en secreto:'}
              </p>
              <p className="priest-voice italic text-[16.5px]">
                {isEn
                  ? 'Cleanse my heart and my lips, almighty God, that I may worthily proclaim your holy Gospel.'
                  : 'Purifica mi corazón y mis labios, Dios todopoderoso, para que anuncie dignamente tu Evangelio.'}
              </p>
            </div>

            <MissalDivider
              symbol="✠"
              label={isEn ? 'Holy Gospel' : 'Santo Evangelio'}
              vigilia={isVigiliaMode}
            />

            <p className="rubric text-[15px] text-center">
              {isEn
                ? p.evangelio.cita
                : `${getLectionaryIntroduction(p.evangelio.cita, 'evangelio')} · ${extractCleanCitation(p.evangelio.cita)}`}
            </p>

            <div className="space-y-1.5">
              <div className="flex flex-wrap gap-x-4">
                <p className="priest-voice">
                  <span className="rubric mr-1.5 not-italic">℣.</span>
                  {isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
                </p>
                <p className="assembly-response">
                  <span className="rubric mr-1.5 not-italic">℟.</span>
                  {isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
                </p>
              </div>
              <p className="rubric text-[13.5px]">
                {isEn
                  ? 'He signs the book and himself on the forehead, lips, and breast:'
                  : 'Signa el libro y se signa a sí mismo en la frente, en los labios y en el pecho:'}
              </p>
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                <RubricatedText
                  text={
                    isEn
                      ? `✠ A reading from the holy Gospel according to ${getEnglishEvangelist(p.evangelio.cita)}.`
                      : `✠ Lectura del santo Evangelio según ${getGospelEvangelistName(p.evangelio.cita)}.`
                  }
                />
              </p>
              <p className="assembly-response pl-4">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {isEn ? 'Glory to you, O Lord.' : 'Gloria a ti, Señor.'}
              </p>
              {useIncense && (
                <p className="rubric text-[13.5px]">
                  {isEn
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
                {isEn ? 'The Gospel of the Lord.' : 'Palabra del Señor.'}
              </p>
              <p className="assembly-response">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {isEn ? 'Praise to you, Lord Jesus Christ.' : 'Gloria a ti, Señor Jesús.'}
              </p>
            </div>

            <div className="space-y-1 pl-3 border-l border-[#9E1B1B]/40">
              <p className="rubric text-[13.5px]">
                {isEn ? 'He kisses the book, saying quietly:' : 'Besa el libro diciendo en secreto:'}
              </p>
              <p className="priest-voice italic text-[16.5px]">
                {isEn
                  ? 'Through the words of the Gospel may our sins be wiped away.'
                  : 'Las palabras del Evangelio borren nuestros pecados.'}
              </p>
            </div>
          </div>
        )}

        {/* Homilía */}
        <div className="pt-2 space-y-2.5">
          <p className="rubric text-[14.5px]">
            {isEn
              ? 'Seated. Homily by the celebrant, followed by a brief sacred silence.'
              : 'Sentados. Homilía del sacerdote celebrante y breve silencio sagrado de meditación.'}
          </p>
          {showHomilyDraft && !isEn && day.reflexion_homiletica && day.reflexion_homiletica.length > 0 && (
            <div className="pl-3.5 border-l-2 border-[#B89758] space-y-2.5 priest-voice italic text-[17.5px] leading-relaxed">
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
              label={isEn ? 'Profession of Faith (Creed)' : 'Profesión de Fe (Credo)'}
              vigilia={isVigiliaMode}
            />
            <p className="rubric text-[14px]">
              {isKneelSolemnity
                ? isEn
                  ? 'Standing. On this Solemnity, all kneel reverently at the words of the Incarnation.'
                  : 'De pie. En esta solemnidad todos se arrodillan reverentemente al proclamar las palabras de la Encarnación.'
                : isEn
                  ? 'Standing. All bow profoundly at the words of the Incarnation.'
                  : 'De pie. Todos se inclinan profundamente al pronunciar las palabras de la Encarnación.'}
            </p>
            <p className="assembly-response whitespace-pre-line leading-[1.7]">
              {isEn
                ? isBaptismalSeason
                  ? `I believe in God, the Father almighty,\nCreator of heaven and earth,\nand in Jesus Christ, his only Son, our Lord,\nwho was conceived by the Holy Spirit, born of the Virgin Mary,\nsuffered under Pontius Pilate, was crucified, died and was buried;\nhe descended into hell; on the third day he rose again from the dead;\nhe ascended into heaven, and is seated at the right hand of God the Father almighty;\nfrom there he will come to judge the living and the dead.\nI believe in the Holy Spirit, the holy catholic Church,\nthe communion of saints, the forgiveness of sins,\nthe resurrection of the body, and life everlasting. Amen.`
                  : `I believe in one God, the Father almighty,\nmaker of heaven and earth, of all things visible and invisible.\nI believe in one Lord Jesus Christ, the Only Begotten Son of God,\nborn of the Father before all ages. God from God, Light from Light,\ntrue God from true God, begotten, not made, consubstantial with the Father;\nthrough him all things were made. For us men and for our salvation\nhe came down from heaven, and by the Holy Spirit was incarnate of the Virgin Mary,\nand became man. For our sake he was crucified under Pontius Pilate,\nhe suffered death and was buried, and rose again on the third day\nin accordance with the Scriptures. He ascended into heaven\nand is seated at the right hand of the Father.\nHe will come again in glory to judge the living and the dead\nand his kingdom will have no end.\nI believe in the Holy Spirit, the Lord, the giver of life,\nwho proceeds from the Father and the Son, who with the Father and the Son\nis adored and glorified, who has spoken through the prophets.\nI believe in one, holy, catholic and apostolic Church.\nI confess one Baptism for the forgiveness of sins\nand I look forward to the resurrection of the dead\nand the life of the world to come. Amen.`
                : isBaptismalSeason
                  ? `Creo en Dios, Padre todopoderoso, Creador del cielo y de la tierra.\nCreo en Jesucristo, su único Hijo, nuestro Señor,\nque fue concebido por obra y gracia del Espíritu Santo, nació de santa María Virgen,\npadeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado,\ndescendió a los infiernos, al tercer día resucitó de entre los muertos,\nsubió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso.\nDesde allí ha de venir a juzgar a vivos y muertos.\nCreo en el Espíritu Santo, la santa Iglesia católica,\nla comunión de los santos, el perdón de los pecados,\nla resurrección de la carne y la vida eterna. Amén.`
                  : `Creo en un solo Dios, Padre todopoderoso,\nCreador del cielo y de la tierra, de todo lo visible y lo invisible.\nCreo en un solo Señor, Jesucristo, Hijo único de Dios,\nnacido del Padre antes de todos los siglos: Dios de Dios, Luz de Luz,\nDios verdadero de Dios verdadero, engendrado, no creado,\nde la misma naturaleza del Padre, por quien todo fue hecho;\nque por nosotros, los hombres, y por nuestra salvación bajó del cielo,\ny por obra del Espíritu Santo se encarnó de María, la Virgen, y se hizo hombre;\ny por nuestra causa fue crucificado en tiempos de Poncio Pilato;\npadeció y fue sepultado, y resucitó al tercer día, según las Escrituras,\ny subió al cielo, y está sentado a la derecha del Padre;\ny de nuevo vendrá con gloria para juzgar a vivos y muertos,\ny su reino no tendrá fin.\nCreo en el Espíritu Santo, Señor y dador de vida,\nque procede del Padre y del Hijo, que con el Padre y el Hijo\nrecibe una misma adoración y gloria, y que habló por los profetas.\nCreo en la Iglesia, que es una, santa, católica y apostólica.\nConfieso que hay un solo bautismo para el perdón de los pecados.\nEspero la resurrección de los muertos y la vida del mundo futuro. Amén.`}
            </p>
          </div>
        )}

        {/* Oración de los Fieles */}
        <div className="space-y-3.5 pt-2">
          <MissalDivider
            symbol="❖"
            label={isEn ? 'Universal Prayer (Prayer of the Faithful)' : 'Oración de los Fieles'}
            vigilia={isVigiliaMode}
          />
          <p className="rubric text-[14px]">
            {isEn
              ? 'Standing. Introduction by the celebrant from the chair:'
              : 'De pie. Introducción del celebrante desde la sede:'}
          </p>
          <MissalParagraph text={subsidy.oracionFieles.introduccion} className="priest-voice missal-prose" />
          <p className="assembly-response pl-4 font-semibold">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {subsidy.oracionFieles.respuesta}
          </p>

          <ol className="list-decimal pl-6 space-y-2.5 text-[18px] leading-[1.68] priest-voice">
            {subsidy.oracionFieles.peticiones.map((pet, idx) => (
              <li key={idx}>
                <RubricatedText text={pet} />{' '}
                <span className="rubric not-italic font-semibold ml-1">℟.</span>
              </li>
            ))}
          </ol>

          <p className="rubric text-[14px] pt-1">
            {isEn
              ? 'Concluding prayer by the celebrant with hands extended:'
              : 'Oración conclusiva del celebrante con las manos extendidas:'}
          </p>
          <MissalParagraph text={subsidy.oracionFieles.conclusion} className="priest-voice missal-prose" />
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Amen.' : 'Amén.'}
          </p>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* III. LITURGIA EUCARÍSTICA / LITURGY OF THE EUCHARIST                  */}
      {/* ===================================================================== */}
      <section className="space-y-6">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'III. Liturgy of the Eucharist' : 'III. Liturgia Eucarística'}
          vigilia={isVigiliaMode}
        />

        {showMoniciones && (
          <div className="space-y-1 pl-3.5 border-l-2 border-[#B89758]/70">
            <p className="rubric text-[13.5px]">
              {isEn ? 'Offertory Commentary (Seated):' : 'Monición de Ofertorio (Sentados):'}
            </p>
            <p className="priest-voice italic text-[17px] leading-relaxed">
              {subsidy.monicionOfertorio}
            </p>
          </div>
        )}

        {/* Preparación de los dones y oraciones secretas completas */}
        <div className="space-y-3">
          <p className="rubric text-[14px]">
            {isEn
              ? 'Taking the paten with the bread, the Priest says in a low voice (or aloud if there is no chant):'
              : 'El sacerdote toma la patena con el pan y, manteniéndola un poco elevada sobre el altar, dice en voz baja (o en voz alta si no hay canto):'}
          </p>
          <p className="priest-voice">
            {isEn
              ? 'Blessed are you, Lord God of all creation, for through your goodness we have received the bread we offer you: fruit of the earth and work of human hands, it will become for us the bread of life.'
              : 'Bendito seas, Señor, Dios del universo, por este pan, fruto de la tierra y del trabajo del hombre, que recibimos de tu generosidad y ahora te presentamos; él será para nosotros pan de vida.'}
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Blessed be God for ever.' : 'Bendito seas por siempre, Señor.'}
          </p>

          <div className="space-y-1 pl-3 border-l border-[#9E1B1B]/40">
            <p className="rubric text-[13.5px]">
              {isEn
                ? 'Pouring wine and a little water into the chalice (quietly):'
                : 'Al echar vino y un poco de agua en el cáliz (en secreto):'}
            </p>
            <p className="priest-voice italic text-[16.5px]">
              {isEn
                ? 'By the mystery of this water and wine may we come to share in the divinity of Christ who humbled himself to share in our humanity.'
                : 'Por el misterio de esta agua y este vino, haz que compartamos la divinidad de quien se ha dignado participar de nuestra humanidad.'}
            </p>
          </div>

          <p className="rubric text-[14px]">
            {isEn ? 'Taking the chalice, he says:' : 'Toma el cáliz y dice:'}
          </p>
          <p className="priest-voice">
            {isEn
              ? 'Blessed are you, Lord God of all creation, for through your goodness we have received the wine we offer you: fruit of the vine and work of human hands, it will become our spiritual drink.'
              : 'Bendito seas, Señor, Dios del universo, por este vino, fruto de la vid y del trabajo del hombre, que recibimos de tu generosidad y ahora te presentamos; él será para nosotros bebida de salvación.'}
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Blessed be God for ever.' : 'Bendito seas por siempre, Señor.'}
          </p>

          <div className="space-y-1 pl-3 border-l border-[#9E1B1B]/40">
            <p className="rubric text-[13.5px]">
              {isEn ? 'Bowing profoundly, he says quietly:' : 'Inclinado profundamente, dice en secreto:'}
            </p>
            <p className="priest-voice italic text-[16.5px]">
              {isEn
                ? 'With humble spirit and contrite heart may we be accepted by you, O Lord, and may our sacrifice in your sight this day be pleasing to you, Lord God.'
                : 'Acepta, Señor, nuestro corazón contrito y nuestro espíritu humilde; que éste sea hoy nuestro sacrificio y que sea agradable en tu presencia, Señor, Dios nuestro.'}
            </p>
          </div>

          {useIncense && (
            <p className="rubric text-[14px]">
              {isEn
                ? 'The celebrant incenses the offerings, the cross, and the altar; afterwards the deacon or another minister incenses the celebrant and the people (GIRM 75, 144).'
                : 'El celebrante inciensa las ofrendas, la cruz y el altar; después el diácono o ministro inciensa al celebrante y al pueblo (IGMR 75, 144).'}
            </p>
          )}

          <div className="space-y-1 pl-3 border-l border-[#9E1B1B]/40">
            <p className="rubric text-[13.5px]">
              {isEn ? 'Washing his hands at the side of the altar (Lavabo, quietly):' : 'Al lavarse las manos a un lado del altar (Lavabo, en secreto):'}
            </p>
            <p className="priest-voice italic text-[16.5px]">
              {isEn
                ? 'Wash me, O Lord, from my iniquity and cleanse me from my sin.'
                : 'Lava del todo mi delito, Señor, y limpia mi pecado.'}
            </p>
          </div>
        </div>

        {/* Orate fratres */}
        <div className="space-y-2">
          <p className="rubric text-[14px]">
            {isEn
              ? 'Standing at the middle of the altar, facing the people, he invites them to pray:'
              : 'En el centro del altar, de cara al pueblo, todos se ponen de pie y el sacerdote dice:'}
          </p>
          <p className="priest-voice">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {isEn
              ? 'Pray, brethren (brothers and sisters), that my sacrifice and yours may be acceptable to God, the almighty Father.'
              : 'Oren, hermanos, para que este sacrificio, mío y de ustedes, sea agradable a Dios, Padre todopoderoso.'}
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn
              ? 'May the Lord accept the sacrifice at your hands for the praise and glory of his name, for our good and the good of all his holy Church.'
              : 'El Señor reciba de tus manos este sacrificio, para alabanza y gloria de su nombre, para nuestro bien y el de toda su santa Iglesia.'}
          </p>
        </div>

        {/* Oración sobre las Ofrendas */}
        {day.oracion_ofrendas && (
          <div className="space-y-2.5 pt-1">
            <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
              {isEn ? 'Prayer over the Offerings' : 'Oración sobre las Ofrendas'}
            </p>
            <MissalParagraph text={day.oracion_ofrendas} className="priest-voice missal-prose" />
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {isEn ? 'Amen.' : 'Amén.'}
            </p>
          </div>
        )}

        {/* Prefacio Propio con selector discreto */}
        <div className="space-y-3 pt-2">
          <MissalDivider symbol="✠" label={activePreface.titulo} vigilia={isVigiliaMode} />
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <p className="rubric text-center text-[14.5px]">{activePreface.subtitulo}</p>
            {proper.prefaciosOpciones.length > 1 && (
              <button
                type="button"
                onClick={() => setPrefaceOffset((v) => (v + 1) % proper.prefaciosOpciones.length)}
                className="print:hidden rubric text-xs underline decoration-[#9E1B1B]/45 underline-offset-4 hover:opacity-75 cursor-pointer"
              >
                {isEn ? '· other preface' : '· otro prefacio'}
              </button>
            )}
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap gap-x-4">
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
              </p>
              <p className="assembly-response">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-4">
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {isEn ? 'Lift up your hearts.' : 'Levantemos el corazón.'}
              </p>
              <p className="assembly-response">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {isEn ? 'We lift them up to the Lord.' : 'Lo tenemos levantado hacia el Señor.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-4">
              <p className="priest-voice">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {isEn ? 'Let us give thanks to the Lord our God.' : 'Demos gracias al Señor, nuestro Dios.'}
              </p>
              <p className="assembly-response">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                {isEn ? 'It is right and just.' : 'Es justo y necesario.'}
              </p>
            </div>
          </div>

          <MissalParagraph text={activePreface.texto} className="priest-voice missal-prose whitespace-pre-line pt-1" />

          {/* Sanctus */}
          <div className="space-y-1.5 pt-2">
            <p className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
              {isEn ? 'Sanctus (Holy, Holy, Holy)' : 'Canto del Santo · Sanctus'}
            </p>
            <p className="assembly-response whitespace-pre-line leading-[1.68]">
              {isEn
                ? 'Holy, Holy, Holy Lord God of hosts.\nHeaven and earth are full of your glory.\nHosanna in the highest.\nBlessed is he who comes in the name of the Lord.\nHosanna in the highest.'
                : 'Santo, Santo, Santo es el Señor, Dios del universo.\nLlenos están el cielo y la tierra de tu gloria.\n¡Hosanna en el cielo!\nBendito el que viene en nombre del Señor.\n¡Hosanna en el cielo!'}
            </p>
          </div>
        </div>

        {/* Selector discreto de las 10 Plegarias Eucarísticas + Plegaria completa */}
        <div className="space-y-4 pt-2">
          <div className="print:hidden flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E0D8CC]">
            <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
              {PLEGARIA_EUCARISTICA_DATA[selectedCanon].title[lang]}
            </span>
            <span className="rubric text-xs flex flex-wrap items-center gap-x-2.5 gap-y-1">
              {CANON_SELECTOR_LIST.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectCanon(item.key)}
                  title={isEn ? item.tooltipEn : item.tooltipEs}
                  className={`cursor-pointer ${
                    selectedCanon === item.key
                      ? 'font-bold underline decoration-[#9E1B1B]'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {item.roman}
                </button>
              ))}
            </span>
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
          label={isEn ? 'IV. Communion Rite' : 'IV. Rito de la Comunión'}
          vigilia={isVigiliaMode}
        />

        {/* Padre Nuestro con selector discreto Propia / I–IV */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="rubric text-[14px]">
              {isEn
                ? 'Standing. With hands joined, the Priest invites the faithful to the Lord’s Prayer:'
                : 'De pie. Con las manos juntas, el sacerdote invita a la Oración Dominical:'}
            </p>
            {!isEn && (
              <span className="print:hidden rubric text-xs flex items-center gap-2">
                {['Propia', 'I', 'II', 'III', 'IV'].map((lbl, idx) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setOurFatherIdx(idx)}
                    className={`cursor-pointer ${
                      ourFatherIdx === idx
                        ? 'font-bold underline decoration-[#9E1B1B]'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </span>
            )}
          </div>
          <p className="priest-voice">{activeOurFatherIntro}</p>
          <p className="assembly-response whitespace-pre-line leading-[1.7] pl-2">
            {isEn
              ? `Our Father, who art in heaven, hallowed be thy name;\nthy kingdom come, thy will be done on earth as it is in heaven.\nGive us this day our daily bread,\nand forgive us our trespasses,\nas we forgive those who trespass against us;\nand lead us not into temptation, but deliver us from evil.`
              : `Padre nuestro, que estás en el cielo,\nsantificado sea tu Nombre; venga a nosotros tu reino;\nhágase tu voluntad en la tierra como en el cielo.\nDanos hoy nuestro pan de cada día;\nperdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden;\nno nos dejes caer en la tentación, y líbranos del mal.`}
          </p>
          <p className="rubric text-[13.5px]">
            {isEn ? 'With hands extended, the Priest alone continues:' : 'Con las manos extendidas, el sacerdote solo prosigue:'}
          </p>
          <p className="priest-voice pt-0.5">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {isEn
              ? 'Deliver us, Lord, we pray, from every evil, graciously grant peace in our days, that, by the help of your mercy, we may be always free from sin and safe from all distress, as we await the blessed hope and the coming of our Savior, Jesus Christ.'
              : 'Líbranos de todos los males, Señor, y concédenos la paz en nuestros días, para que, ayudados por tu misericordia, vivamos siempre libres de pecado y protegidos de toda perturbación, mientras esperamos la gloriosa venida de nuestro Salvador Jesucristo.'}
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn
              ? 'For the kingdom, the power and the glory are yours now and for ever.'
              : 'Tuyo es el reino, tuyo el poder y la gloria, por siempre, Señor.'}
          </p>
        </div>

        {/* Rito de la Paz, Inmixtión, Cordero de Dios y Comunión */}
        <div className="space-y-3 pt-2">
          <p className="priest-voice">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {isEn
              ? 'Lord Jesus Christ, who said to your Apostles: Peace I leave you, my peace I give you; look not on our sins, but on the faith of your Church, and graciously grant her peace and unity in accordance with your will. Who live and reign for ever and ever.'
              : 'Señor Jesucristo, que dijiste a tus apóstoles: «La paz les dejo, mi paz les doy», no tengas en cuenta nuestros pecados, sino la fe de tu Iglesia y, conforme a tu palabra, concédele la paz y la unidad. Tú que vives y reinas por los siglos de los siglos.'}
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Amen.' : 'Amén.'}
          </p>
          <div className="flex flex-wrap gap-x-4 pt-1">
            <p className="priest-voice">
              <span className="rubric mr-1.5 not-italic">℣.</span>
              {isEn ? 'The peace of the Lord be with you always.' : 'La paz del Señor esté siempre con ustedes.'}
            </p>
            <p className="assembly-response">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
            </p>
          </div>
          <p className="priest-voice">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {isEn ? 'Let us offer each other the sign of peace.' : 'Dense fraternalmente la paz.'}
          </p>

          {/* Inmixtión (en secreto) */}
          <div className="space-y-1 pl-3 border-l border-[#9E1B1B]/40 pt-1">
            <p className="rubric text-[13.5px]">
              {isEn
                ? 'He breaks the host over the paten and places a piece in the chalice, saying quietly:'
                : 'Parte el pan consagrado y deja caer una partícula en el cáliz, diciendo en secreto:'}
            </p>
            <p className="priest-voice italic text-[16.5px]">
              {isEn
                ? 'May this mingling of the Body and Blood of our Lord Jesus Christ bring eternal life to us who receive it.'
                : 'El Cuerpo y la Sangre de nuestro Señor Jesucristo, unidos en este cáliz, sean para nosotros alimento de vida eterna.'}
            </p>
          </div>

          <p className="rubric text-[14px]">
            {isEn ? 'Meanwhile, the Lamb of God is sung or said:' : 'Mientras tanto se canta o se dice:'}
          </p>
          <div className="space-y-1 pl-2">
            <p className="priest-voice">
              <span className="rubric mr-1.5 not-italic">℣.</span>
              {isEn ? 'Lamb of God, you take away the sins of the world,' : 'Cordero de Dios, que quitas el pecado del mundo,'}{' '}
              <span className="rubric mx-1 not-italic">℟.</span>
              <span className="font-semibold">{isEn ? 'have mercy on us.' : 'ten piedad de nosotros.'}</span>
            </p>
            <p className="priest-voice">
              <span className="rubric mr-1.5 not-italic">℣.</span>
              {isEn ? 'Lamb of God, you take away the sins of the world,' : 'Cordero de Dios, que quitas el pecado del mundo,'}{' '}
              <span className="rubric mx-1 not-italic">℟.</span>
              <span className="font-semibold">{isEn ? 'have mercy on us.' : 'ten piedad de nosotros.'}</span>
            </p>
            <p className="priest-voice">
              <span className="rubric mr-1.5 not-italic">℣.</span>
              {isEn ? 'Lamb of God, you take away the sins of the world,' : 'Cordero de Dios, que quitas el pecado del mundo,'}{' '}
              <span className="rubric mx-1 not-italic">℟.</span>
              <span className="font-semibold">{isEn ? 'grant us peace.' : 'danos la paz.'}</span>
            </p>
          </div>

          {/* Oración privada del Sacerdote antes de comulgar (I / II) */}
          <div className="space-y-1 pl-3 border-l border-[#9E1B1B]/40 pt-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="rubric text-[13.5px]">
                {isEn
                  ? 'With hands joined, the Priest says quietly before Communion:'
                  : 'Con las manos juntas, el sacerdote dice en secreto antes de comulgar:'}
              </p>
              <span className="print:hidden rubric text-xs flex items-center gap-2">
                {PRIVATE_COMMUNION_PRAYERS.map((opt, idx) => (
                  <button
                    key={opt.roman}
                    type="button"
                    onClick={() => setPrivateCommIdx(idx)}
                    className={`cursor-pointer ${
                      privateCommIdx === idx
                        ? 'font-bold underline decoration-[#9E1B1B]'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    {opt.roman}
                  </button>
                ))}
              </span>
            </div>
            <p className="priest-voice italic text-[16.5px] leading-[1.68]">
              {isEn
                ? PRIVATE_COMMUNION_PRAYERS[privateCommIdx].en
                : PRIVATE_COMMUNION_PRAYERS[privateCommIdx].es}
            </p>
          </div>

          <p className="rubric text-[14px] pt-1">
            {isEn
              ? 'The Priest genuflects, takes the host and, holding it slightly raised above the paten or chalice, says aloud:'
              : 'Hace genuflexión, toma el pan consagrado y, sosteniéndolo un poco elevado sobre la patena o el cáliz, dice en voz alta:'}
          </p>
          <p className="priest-voice">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {isEn
              ? 'Behold the Lamb of God, behold him who takes away the sins of the world. Blessed are those called to the supper of the Lamb.'
              : 'Éste es el Cordero de Dios, que quita el pecado del mundo. Dichosos los invitados a la cena del Señor.'}
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn
              ? 'Lord, I am not worthy that you should enter under my roof, but only say the word and my soul shall be healed.'
              : 'Señor, no soy digno de que entres en mi casa, pero una palabra tuya bastará para sanarme.'}
          </p>

          {/* Comunión del Sacerdote en secreto */}
          <div className="space-y-1 pl-3 border-l border-[#9E1B1B]/40">
            <p className="rubric text-[13.5px]">
              {isEn ? 'Facing the altar, the Priest says quietly:' : 'Vuelto hacia el altar, el sacerdote dice en secreto:'}
            </p>
            <p className="priest-voice italic text-[16.5px]">
              {isEn
                ? 'May the Body of Christ keep me safe for eternal life. Amen. — May the Blood of Christ keep me safe for eternal life. Amen.'
                : 'El Cuerpo de Cristo me guarde para la vida eterna. Amén. — La Sangre de Cristo me guarde para la vida eterna. Amén.'}
            </p>
          </div>
        </div>

        {showMoniciones && (
          <div className="space-y-1 pl-3.5 border-l-2 border-[#B89758]/70">
            <p className="rubric text-[13.5px]">
              {isEn ? 'Communion Commentary:' : 'Monición de Comunión:'}
            </p>
            <p className="priest-voice italic text-[17px] leading-relaxed">
              {subsidy.monicionComunion}
            </p>
          </div>
        )}

        {day.antifona_comunion && (
          <div className="space-y-1.5">
            <p className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
              {isEn ? 'Communion Antiphon' : 'Antífona de la Comunión'}
            </p>
            <MissalParagraph text={day.antifona_comunion} className="priest-voice italic text-[18.5px] leading-relaxed" />
          </div>
        )}

        {/* Purificación de los vasos sagrados */}
        <div className="space-y-1 pl-3 border-l border-[#9E1B1B]/40">
          <p className="rubric text-[13.5px]">
            {isEn ? 'While purifying the paten and chalice, quietly:' : 'Al purificar la patena y el cáliz, en secreto:'}
          </p>
          <p className="priest-voice italic text-[16.5px]">
            {isEn
              ? 'What has passed our lips as food, O Lord, may we possess in purity of heart, that what has been given to us in time may be our healing for eternity.'
              : 'Haz, Señor, que recibamos con un corazón limpio el alimento que acabamos de tomar, y que el don que nos haces en esta vida nos aproveche para la eterna.'}
          </p>
        </div>

        {day.oracion_comunion && (
          <div className="space-y-2.5 pt-2">
            <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
              {isEn ? 'Prayer after Communion' : 'Oración después de la Comunión'}
            </p>
            <p className="rubric text-[14px]">
              {isEn ? 'Standing. The Priest says: Let us pray.' : 'De pie. El sacerdote dice: Oremos.'}
            </p>
            <MissalParagraph text={day.oracion_comunion} className="priest-voice missal-prose" />
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {isEn ? 'Amen.' : 'Amén.'}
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
              {isEn ? 'Amen.' : 'Amén.'}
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
          label={isEn ? 'V. Concluding Rites & Solemn Blessing' : 'V. Rito de Conclusión y Bendición Solemne'}
          vigilia={isVigiliaMode}
        />

        {showMoniciones && (
          <div className="space-y-1 pl-3.5 border-l-2 border-[#B89758]/70">
            <p className="rubric text-[13.5px]">
              {isEn
                ? 'Dismissal Commentary & Missionary Sending:'
                : 'Monición de despedida y envío misionero:'}
            </p>
            <p className="priest-voice italic text-[17px] leading-relaxed">
              {subsidy.monicionDespedida}
            </p>
          </div>
        )}

        <div className="space-y-3">
          <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B] text-center">
            {subsidy.bendicionSolemne.titulo}
          </p>
          <p className="rubric text-[14px]">
            {isEn
              ? 'Standing. The Priest greets the people and extends his hands over them:'
              : 'De pie. El sacerdote saluda a la asamblea y extiende las manos sobre el pueblo para impartir la bendición solemne:'}
          </p>
          <div className="flex flex-wrap gap-x-4">
            <p className="priest-voice">
              <span className="rubric mr-1.5 not-italic">℣.</span>
              {isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
            </p>
            <p className="assembly-response">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
            </p>
          </div>
          <p className="rubric text-[14.5px]">
            {isEn
              ? 'The Deacon or Priest says: Bow down for the blessing.'
              : 'El diácono o el mismo sacerdote dice: Inclinen la cabeza para recibir la bendición.'}
          </p>

          <div className="space-y-3 pl-1">
            {subsidy.bendicionSolemne.invocaciones.map((inv, idx) => (
              <p key={idx} className="priest-voice leading-[1.7]">
                <span className="rubric mr-1.5 not-italic">℣.</span>
                {inv}{' '}
                <span className="rubric mx-1 not-italic font-semibold">℟.</span>
                <strong>{isEn ? 'Amen.' : 'Amén.'}</strong>
              </p>
            ))}

            <p className="priest-voice leading-[1.7] pt-1">
              <span className="rubric mr-1.5 not-italic">℣.</span>
              <RubricatedText
                text={
                  isEn
                    ? 'And may the blessing of almighty God, the Father, and the Son, ✠ and the Holy Spirit, come down on you and remain with you for ever.'
                    : 'Y la bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes y permanezca para siempre.'
                }
              />{' '}
              <span className="rubric mx-1 not-italic font-semibold">℟.</span>
              <strong>{isEn ? 'Amen.' : 'Amén.'}</strong>
            </p>
          </div>

          {/* Despedida con selector discreto Propia / I–IV */}
          <div className="pt-3 space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="rubric text-[13.5px]">
                {isEn ? 'Dismissal:' : 'Despedida:'}
              </p>
              <span className="print:hidden rubric text-xs flex items-center gap-2">
                {[(isEn ? 'Proper' : 'Propia'), 'I', 'II', 'III', 'IV'].map((lbl, idx) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setDismissalIdx(idx)}
                    className={`cursor-pointer ${
                      dismissalIdx === idx
                        ? 'font-bold underline decoration-[#9E1B1B]'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </span>
            </div>
            <p className="priest-voice">
              <span className="rubric mr-1.5 not-italic">℣.</span>
              {activeDismissal.priest}
            </p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {activeDismissal.assembly}
            </p>
            <p className="rubric text-[13.5px] pt-1">
              {isEn
                ? 'Then the Priest venerates the altar with a kiss, makes a profound bow with the ministers, and withdraws.'
                : 'El sacerdote besa el altar como al comienzo y, hecha la debida reverencia con los ministros, se retira a la sacristía.'}
            </p>
          </div>
        </div>

        {/* Colofón del Subsidio */}
        <footer
          className={`pt-6 mt-6 border-t text-center space-y-1 ${
            isVigiliaMode ? 'border-[#E8C36A]/25' : 'border-[#B89758]/40'
          }`}
        >
          <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
            ✠ {effectiveParish} · {effectivePlace} ✠
          </p>
          <p className="text-[11px] font-serif italic text-[#786D62]">
            {isEn
              ? 'Liturgia PRO · Solemn Liturgical Subsidy (Roman Missal · USCCB)'
              : 'Liturgia PRO · Subsidio Litúrgico Solemne (Misal Romano · CEM)'}
          </p>
        </footer>
      </section>
    </div>
  );
};
