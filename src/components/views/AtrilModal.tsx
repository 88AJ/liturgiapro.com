import React, { useEffect, useMemo, useState } from 'react';
import { X, Sun, Moon, ZoomIn, ZoomOut } from 'lucide-react';
import { LiturgicalDay } from '../../types/liturgia';
import {
  getLectionaryIntroduction,
  getGospelEvangelistName,
  cleanReadingText,
  extractCleanCitation,
  parseGospelAcclamation,
} from '../../utils/lectionaryFormatter';
import { getProperEucharisticGuidance } from '../../data/prefaciosMisal';
import {
  CANON_SELECTOR_LIST,
  CanonKey,
  PLEGARIA_EUCARISTICA_DATA,
} from '../../data/plegariasEucaristicas';
import {
  DISMISSAL_FORMULAS,
  OUR_FATHER_INTROS_ES,
  PENITENTIAL_FORMS_ORDER,
  PRIVATE_COMMUNION_PRAYERS,
  getLiturgicalGreetingForDay,
  getOurFatherIntroIndexForDay,
  getPenitentialActForDay,
} from '../../data/saludosLiturgicos';
import { translateSeasonEn } from '../../data/englishMissalPropers';
import { IlluminatedMissalFrame } from '../sacred/IlluminatedMissalFrame';
import { EucharisticPrayerRenderer } from '../sacred/EucharisticPrayerRenderer';
import {
  ArabesqueDivider,
  MissalDivider,
  MissalParagraph,
  RubricatedText,
  getLiturgicalLuxTheme,
} from '../sacred/SacredOrnaments';

interface AtrilModalProps {
  day: LiturgicalDay;
  isOpen: boolean;
  onClose: () => void;
  lang?: 'es' | 'en';
  initialVigilia?: boolean;
}

const MESES_ES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

const MONTHS_EN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function splitPsalmStanzas(raw: string): string[] {
  return (raw || '')
    .split(/\n\s*\n|\s*R\.\s*/g)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function getEnglishEvangelist(cita: string = ''): string {
  const low = cita.toLowerCase();
  if (low.includes('matt') || low.includes('mateo') || low.startsWith('mt')) return 'Matthew';
  if (low.includes('mark') || low.includes('marcos') || low.startsWith('mc') || low.startsWith('mk')) return 'Mark';
  if (low.includes('luke') || low.includes('lucas') || low.startsWith('lc') || low.startsWith('lk')) return 'Luke';
  if (low.includes('john') || low.includes('juan') || low.startsWith('jn')) return 'John';
  return 'Luke';
}

function formatLiturgicalDate(day: LiturgicalDay, lang: 'es' | 'en'): string {
  const parts = (day.fecha || '').split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return day.fecha;
  const [y, m, d] = parts;
  if (lang === 'en') {
    return `${MONTHS_EN[m - 1] || ''} ${d}, ${y}`;
  }
  const dow = day.dia_semana ? `${day.dia_semana} ` : '';
  return `${dow}${d} de ${MESES_ES[m - 1] || ''} de ${y}`;
}

export const AtrilModal: React.FC<AtrilModalProps> = ({
  day,
  isOpen,
  onClose,
  lang = 'es',
  initialVigilia = false,
}) => {
  const isEn = lang === 'en';
  const proper = useMemo(
    () => getProperEucharisticGuidance(day, isEn ? 'en' : 'es'),
    [day, isEn]
  );
  const greetingInfo = useMemo(() => getLiturgicalGreetingForDay(day), [day]);
  const penitentialInfo = useMemo(() => getPenitentialActForDay(day), [day]);

  const [vigilia, setVigilia] = useState<boolean>(initialVigilia);
  const [fontSize, setFontSize] = useState<number>(22);
  const [activeSection, setActiveSection] = useState<string>('iniciales');
  const [greetingOffset, setGreetingOffset] = useState<number>(0);
  const [penitentialOffset, setPenitentialOffset] = useState<number>(0);
  const [prefaceOffset, setPrefaceOffset] = useState<number>(0);
  const [selectedCanon, setSelectedCanon] = useState<CanonKey>(proper.recommendedCanon);
  const [ourFatherIdx, setOurFatherIdx] = useState<number>(() => getOurFatherIntroIndexForDay(day));
  const [privateCommIdx, setPrivateCommIdx] = useState<number>(0);
  const [dismissalIdx, setDismissalIdx] = useState<number>(0);

  useEffect(() => {
    setVigilia(initialVigilia);
  }, [initialVigilia, isOpen]);

  useEffect(() => {
    setGreetingOffset(0);
    setPenitentialOffset(0);
    setPrefaceOffset(0);
    setSelectedCanon(proper.recommendedCanon);
    setOurFatherIdx(getOurFatherIntroIndexForDay(day));
    setPrivateCommIdx(0);
    setDismissalIdx(0);
  }, [day.fecha, proper.recommendedCanon]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const p = day.liturgia_palabra;
  const luxTheme = getLiturgicalLuxTheme(day.color);
  const prettyDate = formatLiturgicalDate(day, isEn ? 'en' : 'es');

  const isLent = day.tiempo_liturgico === 'Cuaresma' || day.tiempo_liturgico === 'Semana Santa';
  const isAdvent = day.tiempo_liturgico === 'Adviento';
  const isKneelSolemnity = (day.fecha || '').endsWith('-12-25') || (day.fecha || '').endsWith('-03-25');
  const gradoLow = (day.grado || '').toLowerCase();
  const isSunday = (day.dia_semana || '').toLowerCase().includes('domingo');
  const isSolemnity = gradoLow.includes('solemnidad');
  const isFeast = gradoLow.includes('fiesta');

  const showGloria =
    day.gloria !== undefined
      ? Boolean(day.gloria)
      : isSolemnity || isFeast || (isSunday && !isAdvent && !isLent);
  const showCredo =
    day.credo !== undefined ? Boolean(day.credo) : isSunday || isSolemnity;

  const activeGreeting =
    greetingInfo.options[(greetingInfo.defaultIndex + greetingOffset) % greetingInfo.options.length];
  const defaultPenIdx = PENITENTIAL_FORMS_ORDER.indexOf(penitentialInfo.defaultForm);
  const activePenitentialForm =
    PENITENTIAL_FORMS_ORDER[(defaultPenIdx + penitentialOffset) % PENITENTIAL_FORMS_ORDER.length];
  const activePenitentialLabel = isEn
    ? activePenitentialForm === 'forma1'
      ? 'Form A (Confiteor)'
      : activePenitentialForm === 'forma2'
        ? 'Form B (Dialogue)'
        : 'Form C (Invocations)'
    : activePenitentialForm === 'forma1'
      ? 'Forma I (Yo confieso)'
      : activePenitentialForm === 'forma2'
        ? 'Forma II (Diálogo)'
        : penitentialInfo.seasonTropeLabelEs;

  const activePreface =
    proper.prefaciosOpciones[
      (proper.prefacioDefaultIndex + prefaceOffset) % proper.prefaciosOpciones.length
    ];

  const psalmStanzas = p.salmo_responsorial?.texto
    ? splitPsalmStanzas(p.salmo_responsorial.texto)
    : [];
  const parsedAcclamation = p.evangelio?.aclamacion
    ? parseGospelAcclamation(p.evangelio.aclamacion, isLent)
    : null;

  const sections = [
    { id: 'iniciales', label: isEn ? 'Introductory' : 'Ritos Iniciales' },
    ...(day.oracion_colecta ? [{ id: 'colecta', label: isEn ? 'Collect' : 'Colecta' }] : []),
    ...(p.primera_lectura ? [{ id: 'lectura1', label: isEn ? '1st Reading' : '1.ª Lectura' }] : []),
    ...(p.salmo_responsorial ? [{ id: 'salmo', label: isEn ? 'Psalm' : 'Salmo' }] : []),
    ...(p.segunda_lectura ? [{ id: 'lectura2', label: isEn ? '2nd Reading' : '2.ª Lectura' }] : []),
    ...(p.evangelio ? [{ id: 'evangelio', label: isEn ? 'Gospel' : 'Evangelio' }] : []),
    ...(showCredo ? [{ id: 'credo', label: isEn ? 'Creed' : 'Credo' }] : []),
    ...(day.oracion_fieles && day.oracion_fieles.length > 0
      ? [{ id: 'fieles', label: isEn ? 'Petitions' : 'Fieles' }]
      : []),
    { id: 'ofrendas', label: isEn ? 'Offerings' : 'Ofrendas' },
    { id: 'prefacio', label: isEn ? 'Preface' : 'Prefacio' },
    { id: 'plegaria', label: isEn ? 'Eucharistic Prayer' : 'Plegaria' },
    { id: 'comunion', label: isEn ? 'Communion' : 'Comunión' },
    ...(day.oracion_comunion ? [{ id: 'postcomunion', label: isEn ? 'Post-Communion' : 'Postcomunión' }] : []),
    { id: 'bendicion', label: isEn ? 'Blessing' : 'Bendición' },
  ];

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(`atril-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col ${
        vigilia ? 'lux-vigilia bg-[#0e111a]' : 'lux-vellum-bg bg-[#FAF8F5]'
      }`}
    >
      {/* Barra Superior de Atril */}
      <header
        className="lux-cathedral-pattern shrink-0 border-b-2 px-3 sm:px-6 h-14 flex items-center justify-between gap-2 text-[#FFF7E2]"
        style={{
          background: luxTheme.heroBg,
          borderBottomColor: luxTheme.gold,
        }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="w-8 h-8 rounded-full bg-[#FAF8F5] p-0.5 flex items-center justify-center shrink-0 overflow-hidden"
            style={{ border: `1.5px solid ${luxTheme.gold}` }}
          >
            <img
              src="/logos/liturgiapro-isotipo.webp"
              alt="Liturgia PRO"
              className="w-full h-full object-contain"
            />
          </span>
          <div className="min-w-0">
            <span className="missal-small-caps text-sm sm:text-base font-semibold tracking-[0.14em] text-[#FFF7E2] block leading-none">
              {isEn ? 'Lectern Mode · Altar & Ambo' : 'Modo Atril · Altar y Ambón'}
            </span>
            <p className="text-[11px] font-serif italic text-[#DECBA3] truncate hidden sm:block mt-0.5">
              {day.titulo_celebracion || day.celebracion} · {prettyDate}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 font-sans text-xs shrink-0">
          <button
            type="button"
            onClick={() => setVigilia((v) => !v)}
            title={vigilia ? (isEn ? 'Ivory Missal Mode' : 'Modo Papel Marfil') : isEn ? 'Night Vigil Mode' : 'Modo Vigilia Nocturna'}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition cursor-pointer"
            style={{
              backgroundColor: vigilia ? `${luxTheme.gold}28` : 'rgba(9, 12, 20, 0.45)',
              borderColor: `${luxTheme.gold}55`,
              color: '#FFF7E2',
            }}
          >
            {vigilia ? <Sun size={14} className="text-[#F5DFAA]" /> : <Moon size={14} className="text-[#EBD6A7]" />}
            <span className="hidden md:inline text-[11px] font-semibold">
              {vigilia ? (isEn ? 'Ivory' : 'Marfil') : isEn ? 'Vigil' : 'Vigilia'}
            </span>
          </button>

          <div
            className="flex items-center rounded-lg border px-1 py-0.5 gap-0.5"
            style={{
              backgroundColor: 'rgba(9, 12, 20, 0.5)',
              borderColor: `${luxTheme.gold}50`,
            }}
          >
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.max(18, s - 2))}
              className="p-1.5 text-[#EBD6A7] hover:text-white cursor-pointer"
              title={isEn ? 'Decrease text size' : 'Reducir letra'}
            >
              <ZoomOut size={14} />
            </button>
            <span className="font-mono text-[11px] px-1 text-[#F5DFAA] min-w-[38px] text-center">
              {fontSize}px
            </span>
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.min(40, s + 2))}
              className="p-1.5 text-[#EBD6A7] hover:text-white cursor-pointer"
              title={isEn ? 'Increase text size' : 'Aumentar letra'}
            >
              <ZoomIn size={14} />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            title={isEn ? 'Exit Lectern Mode' : 'Salir del Modo Atril'}
            className="p-2 rounded-lg border transition cursor-pointer hover:bg-white/10"
            style={{
              backgroundColor: 'rgba(9, 12, 20, 0.5)',
              borderColor: `${luxTheme.gold}50`,
              color: '#FFF7E2',
            }}
          >
            <X size={16} />
          </button>
        </div>
      </header>

      {/* Cinta de salto rápido en versalitas de Misal */}
      <nav
        aria-label={isEn ? 'Lectern sections' : 'Secciones del atril'}
        className={`shrink-0 border-b px-3 sm:px-6 py-2 flex items-center gap-1.5 overflow-x-auto whitespace-nowrap ${
          vigilia
            ? 'bg-[#121622] border-[#E8C36A]/25'
            : 'bg-[#F2EFE9] border-[#E0D8CC]'
        }`}
      >
        {sections.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollTo(sec.id)}
              className={`px-3 py-1 rounded text-xs font-serif transition cursor-pointer ${
                isActive
                  ? vigilia
                    ? 'bg-[#E8C36A] text-[#151210] font-bold'
                    : 'bg-[#9E1B1B] text-[#FAF8F5] font-semibold'
                  : vigilia
                    ? 'text-[#DECBA3] hover:bg-white/10'
                    : 'text-[#4A4138] hover:text-[#9E1B1B] hover:bg-[#E0D8CC]/45'
              }`}
            >
              {sec.label}
            </button>
          );
        })}
      </nav>

      {/* Lienzo principal — Misa Íntegra del Misal Romano en letra escalable para Altar y Ambón */}
      <div className="flex-1 overflow-y-auto px-2 sm:px-6 py-6 sm:py-10">
        <IlluminatedMissalFrame
          color={day.color}
          showArch={true}
          archTitle={day.titulo_celebracion || day.celebracion || (isEn ? 'Holy Mass' : 'Santa Misa')}
          archSubtitle={`${prettyDate} · ${isEn ? translateSeasonEn(day.tiempo_liturgico) : day.tiempo_liturgico}`}
          animKey={`atril-${lang}-${day.fecha}`}
          className="max-w-4xl"
        >
          <div
            className="font-serif space-y-10 pb-20"
            style={{ fontSize: `${fontSize}px`, lineHeight: 1.7 }}
          >
            {/* ============================================================
                I. RITOS INICIALES
               ============================================================ */}
            <section id="atril-iniciales" className="space-y-6 scroll-mt-6">
              <ArabesqueDivider
                label={isEn ? 'I. Introductory Rites' : 'I. Ritos Iniciales'}
                color={day.color}
                vigilia={vigilia}
              />

              {day.antifona_entrada && (
                <div className="pl-4 border-l-2 border-[#9E1B1B]/65 space-y-1">
                  <span className="missal-small-caps font-semibold text-[#9E1B1B] block" style={{ fontSize: '0.72em' }}>
                    {isEn ? 'Entrance Antiphon' : 'Antífona de Entrada'}
                  </span>
                  <p className="italic">{day.antifona_entrada}</p>
                </div>
              )}

              {/* Señal de la Cruz y Saludo propio del tiempo */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="rubric" style={{ fontSize: '0.76em' }}>
                    {isEn
                      ? 'Stand. The Priest and the faithful sign themselves with the Sign of the Cross:'
                      : 'De pie. El sacerdote y los fieles se santiguan diciendo:'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setGreetingOffset((o) => o + 1)}
                    className="rubric underline decoration-[#9E1B1B]/40 hover:decoration-[#9E1B1B] cursor-pointer"
                    style={{ fontSize: '0.7em' }}
                  >
                    {isEn ? `${activeGreeting.labelEn} · other formula` : `${activeGreeting.labelEs} · otra fórmula`}
                  </button>
                </div>
                <p className="priest-voice">
                  <strong className="text-[#9E1B1B]">✠</strong>{' '}
                  {isEn
                    ? 'In the name of the Father, and of the Son, and of the Holy Spirit.'
                    : 'En el nombre del Padre, y del Hijo, y del Espíritu Santo.'}
                </p>
                <p className="assembly-response pl-4">
                  <span className="rubric mr-2">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>
                <p className="priest-voice pt-1">
                  {(isEn ? activeGreeting.linesEn : activeGreeting.linesEs).map((line, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && <br />}
                      {line}
                    </React.Fragment>
                  ))}
                </p>
                <p className="assembly-response pl-4">
                  <span className="rubric mr-2">℟.</span>
                  {isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
                </p>
              </div>

              {/* Acto Penitencial (3 Formas oficiales + Kyrie si no es Forma III) */}
              <div className="space-y-3.5 pt-2">
                <MissalDivider
                  symbol="❖"
                  label={isEn ? 'Penitential Act' : 'Acto Penitencial'}
                  vigilia={vigilia}
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="rubric" style={{ fontSize: '0.76em' }}>
                    {isEn
                      ? 'The Priest invites the faithful to the Penitential Act:'
                      : 'El sacerdote invita a los fieles al arrepentimiento:'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setPenitentialOffset((o) => o + 1)}
                    className="rubric underline decoration-[#9E1B1B]/40 hover:decoration-[#9E1B1B] cursor-pointer"
                    style={{ fontSize: '0.7em' }}
                  >
                    {activePenitentialLabel} · {isEn ? 'other form' : 'otra forma'}
                  </button>
                </div>
                <p className="priest-voice">
                  {isEn
                    ? 'Brethren (brothers and sisters), let us acknowledge our sins, and so prepare ourselves to celebrate the sacred mysteries.'
                    : 'Hermanos: Para celebrar dignamente estos sagrados misterios, reconozcamos nuestros pecados.'}
                </p>

                {activePenitentialForm === 'forma1' && (
                  <div className="pl-4 border-l-2 border-[#B89758]/70 space-y-2">
                    <p>
                      {isEn
                        ? 'I confess to almighty God and to you, my brothers and sisters, that I have greatly sinned, in my thoughts and in my words, in what I have done and in what I have failed to do,'
                        : 'Yo confieso ante Dios todopoderoso y ante ustedes, hermanos, que he pecado mucho de pensamiento, palabra, obra y omisión.'}
                    </p>
                    <p className="rubric" style={{ fontSize: '0.76em' }}>
                      {isEn ? 'Striking their breast, they say:' : 'Golpeándose el pecho, dicen:'}
                    </p>
                    <p>
                      {isEn
                        ? 'through my fault, through my fault, through my most grievous fault;'
                        : 'Por mi culpa, por mi culpa, por mi gran culpa.'}
                    </p>
                    <p>
                      {isEn
                        ? 'therefore I ask blessed Mary ever-Virgin, all the Angels and Saints, and you, my brothers and sisters, to pray for me to the Lord our God.'
                        : 'Por eso ruego a santa María, siempre Virgen, a los ángeles, a los santos y a ustedes, hermanos, que intercedan por mí ante Dios, nuestro Señor.'}
                    </p>
                  </div>
                )}

                {activePenitentialForm === 'forma2' && (
                  <div className="space-y-2.5 pl-1">
                    <div>
                      <p className="priest-voice">
                        <span className="rubric mr-2">℣.</span>
                        {isEn ? 'Have mercy on us, O Lord.' : 'Señor, ten misericordia de nosotros.'}
                      </p>
                      <p className="assembly-response pl-5">
                        <span className="rubric mr-2">℟.</span>
                        {isEn ? 'For we have sinned against you.' : 'Porque hemos pecado contra ti.'}
                      </p>
                    </div>
                    <div>
                      <p className="priest-voice">
                        <span className="rubric mr-2">℣.</span>
                        {isEn ? 'Show us, O Lord, your mercy.' : 'Muéstranos, Señor, tu misericordia.'}
                      </p>
                      <p className="assembly-response pl-5">
                        <span className="rubric mr-2">℟.</span>
                        {isEn ? 'And grant us your salvation.' : 'Y danos tu salvación.'}
                      </p>
                    </div>
                  </div>
                )}

                {activePenitentialForm === 'forma3' && (
                  <div className="space-y-2.5 pl-1">
                    {penitentialInfo.tropes.map((trope, idx) => (
                      <div key={idx}>
                        <p className="priest-voice">
                          <span className="rubric mr-2">℣.</span>
                          {isEn ? trope.invocationEn : trope.invocationEs}
                        </p>
                        <p className="assembly-response pl-5">
                          <span className="rubric mr-2">℟.</span>
                          {isEn ? trope.responseEn : trope.responseEs}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <p className="priest-voice pt-1">
                  {isEn
                    ? 'May almighty God have mercy on us, forgive us our sins, and bring us to everlasting life.'
                    : 'Dios todopoderoso tenga misericordia de nosotros, perdone nuestros pecados y nos lleve a la vida eterna.'}
                </p>
                <p className="assembly-response pl-4">
                  <span className="rubric mr-2">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>

                {activePenitentialForm !== 'forma3' && (
                  <div className="pt-2 space-y-2">
                    <div>
                      <p className="priest-voice">
                        <span className="rubric mr-2">℣.</span>
                        {isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
                      </p>
                      <p className="assembly-response pl-5">
                        <span className="rubric mr-2">℟.</span>
                        {isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
                      </p>
                    </div>
                    <div>
                      <p className="priest-voice">
                        <span className="rubric mr-2">℣.</span>
                        {isEn ? 'Christ, have mercy.' : 'Cristo, ten piedad.'}
                      </p>
                      <p className="assembly-response pl-5">
                        <span className="rubric mr-2">℟.</span>
                        {isEn ? 'Christ, have mercy.' : 'Cristo, ten piedad.'}
                      </p>
                    </div>
                    <div>
                      <p className="priest-voice">
                        <span className="rubric mr-2">℣.</span>
                        {isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
                      </p>
                      <p className="assembly-response pl-5">
                        <span className="rubric mr-2">℟.</span>
                        {isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Gloria (solo cuando la liturgia lo prescribe) */}
              {showGloria && (
                <div className="space-y-3 pt-2">
                  <MissalDivider symbol="❖" label="Gloria" vigilia={vigilia} />
                  {isEn ? (
                    <div className="space-y-3">
                      <p>Glory to God in the highest, and on earth peace to people of good will.</p>
                      <p>We praise you, we bless you, we adore you, we glorify you, we give you thanks for your great glory, Lord God, heavenly King, O God, almighty Father.</p>
                      <p>Lord Jesus Christ, Only Begotten Son, Lord God, Lamb of God, Son of the Father, you take away the sins of the world, have mercy on us; you take away the sins of the world, receive our prayer; you are seated at the right hand of the Father, have mercy on us.</p>
                      <p>For you alone are the Holy One, you alone are the Lord, you alone are the Most High, Jesus Christ, with the Holy Spirit, in the glory of God the Father. Amen.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p>Gloria a Dios en el cielo, y en la tierra paz a los hombres que ama el Señor.</p>
                      <p>Por tu inmensa gloria te alabamos, te bendecimos, te adoramos, te glorificamos, te damos gracias, Señor Dios, Rey celestial, Dios Padre todopoderoso.</p>
                      <p>Señor, Hijo único, Jesucristo. Señor Dios, Cordero de Dios, Hijo del Padre; tú que quitas el pecado del mundo, ten piedad de nosotros; tú que quitas el pecado del mundo, atiende nuestra súplica; tú que estás sentado a la derecha del Padre, ten piedad de nosotros;</p>
                      <p>porque sólo tú eres Santo, sólo tú Señor, sólo tú Altísimo, Jesucristo, con el Espíritu Santo en la gloria de Dios Padre. Amén.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Oración Colecta */}
              {day.oracion_colecta && (
                <div id="atril-colecta" className="space-y-3.5 pt-2 scroll-mt-6">
                  <MissalDivider
                    symbol="❖"
                    label={isEn ? 'Collect' : 'Oración Colecta'}
                    vigilia={vigilia}
                  />
                  <p className="rubric" style={{ fontSize: '0.76em' }}>
                    {isEn
                      ? 'With hands extended, the Priest says:'
                      : 'Con las manos extendidas, el sacerdote dice:'}
                  </p>
                  <p className="priest-voice">{isEn ? 'Let us pray.' : 'Oremos.'}</p>
                  <MissalParagraph text={day.oracion_colecta} className="priest-voice" />
                  <p className="assembly-response pl-4">
                    <span className="rubric mr-2">℟.</span>
                    {isEn ? 'Amen.' : 'Amén.'}
                  </p>
                </div>
              )}
            </section>

            {/* ============================================================
                II. LITURGIA DE LA PALABRA
               ============================================================ */}
            <section className="space-y-8">
              <ArabesqueDivider
                label={isEn ? 'II. Liturgy of the Word' : 'II. Liturgia de la Palabra'}
                color={day.color}
                vigilia={vigilia}
              />

              {/* Primera Lectura */}
              {p.primera_lectura && (
                <div id="atril-lectura1" className="space-y-4 scroll-mt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="missal-small-caps font-semibold text-[#9E1B1B]" style={{ fontSize: '0.92em' }}>
                      {isEn ? 'First Reading' : 'Primera Lectura'}
                    </h3>
                    <span className="rubric" style={{ fontSize: '0.76em' }}>
                      {extractCleanCitation(p.primera_lectura.cita)}
                    </span>
                  </div>
                  <p className="font-serif italic font-semibold text-[#9E1B1B]" style={{ fontSize: '0.9em' }}>
                    {isEn
                      ? `A reading from ${p.primera_lectura.titulo || p.primera_lectura.cita}`
                      : getLectionaryIntroduction(p.primera_lectura.cita, 'primera')}
                  </p>
                  <MissalParagraph
                    text={cleanReadingText(p.primera_lectura.texto)}
                    className="priest-voice whitespace-pre-line"
                  />
                  <div className="pt-1 space-y-0.5">
                    <p className="priest-voice font-semibold">
                      {isEn ? 'The word of the Lord.' : 'Palabra de Dios.'}
                    </p>
                    <p className="assembly-response pl-4">
                      <span className="rubric mr-2">℟.</span>
                      {isEn ? 'Thanks be to God.' : 'Te alabamos, Señor.'}
                    </p>
                  </div>
                </div>
              )}

              {/* Salmo Responsorial */}
              {p.salmo_responsorial && (
                <div id="atril-salmo" className="space-y-4 pt-2 scroll-mt-6">
                  <MissalDivider
                    symbol="❖"
                    label={isEn ? 'Responsorial Psalm' : 'Salmo Responsorial'}
                    vigilia={vigilia}
                  />
                  <p className="rubric" style={{ fontSize: '0.76em' }}>
                    {p.salmo_responsorial.cita}
                  </p>
                  <p className="assembly-response font-semibold pl-4 border-l-2 border-[#9E1B1B]/70">
                    <span className="rubric mr-2">℟.</span>
                    {p.salmo_responsorial.respuesta}
                  </p>
                  <div className="space-y-5 pt-1">
                    {psalmStanzas.length > 0 ? (
                      psalmStanzas.map((stanza, idx) => (
                        <div key={idx} className="space-y-1.5">
                          <p className="priest-voice whitespace-pre-line">{stanza}</p>
                          <p className="assembly-response pl-4" style={{ fontSize: '0.9em' }}>
                            <span className="rubric mr-2">℟.</span>
                            {p.salmo_responsorial.respuesta}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="priest-voice whitespace-pre-line">{p.salmo_responsorial.texto}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Segunda Lectura */}
              {p.segunda_lectura && (
                <div id="atril-lectura2" className="space-y-4 pt-2 scroll-mt-6">
                  <MissalDivider
                    symbol="❖"
                    label={isEn ? 'Second Reading' : 'Segunda Lectura'}
                    vigilia={vigilia}
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-serif italic font-semibold text-[#9E1B1B]" style={{ fontSize: '0.9em' }}>
                      {isEn
                        ? `A reading from ${p.segunda_lectura.titulo || p.segunda_lectura.cita}`
                        : getLectionaryIntroduction(p.segunda_lectura.cita, 'segunda')}
                    </p>
                    <span className="rubric" style={{ fontSize: '0.76em' }}>
                      {extractCleanCitation(p.segunda_lectura.cita)}
                    </span>
                  </div>
                  <MissalParagraph
                    text={cleanReadingText(p.segunda_lectura.texto)}
                    className="priest-voice whitespace-pre-line"
                  />
                  <div className="pt-1 space-y-0.5">
                    <p className="priest-voice font-semibold">
                      {isEn ? 'The word of the Lord.' : 'Palabra de Dios.'}
                    </p>
                    <p className="assembly-response pl-4">
                      <span className="rubric mr-2">℟.</span>
                      {isEn ? 'Thanks be to God.' : 'Te alabamos, Señor.'}
                    </p>
                  </div>
                </div>
              )}

              {/* Aclamación antes del Evangelio */}
              {parsedAcclamation && (
                <div className="space-y-2 pt-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="missal-small-caps font-semibold text-[#9E1B1B]" style={{ fontSize: '0.82em' }}>
                      {isEn ? 'Gospel Acclamation' : 'Aclamación antes del Evangelio'}
                    </span>
                    <span className="rubric" style={{ fontSize: '0.76em' }}>
                      {isEn ? 'Stand' : 'De pie'}
                    </span>
                  </div>
                  <p className="assembly-response">
                    <span className="rubric mr-2">℟.</span>
                    {isEn
                      ? isLent
                        ? 'Praise to you, Lord Jesus Christ, King of endless glory!'
                        : 'Alleluia, alleluia.'
                      : parsedAcclamation.refrainOpen}
                  </p>
                  {!isEn && parsedAcclamation.verse && (
                    <p className="priest-voice italic pl-4">{parsedAcclamation.verse}</p>
                  )}
                </div>
              )}

              {/* Santo Evangelio (con oraciones privadas Munda cor meum + beso al libro) */}
              {p.evangelio && (
                <div id="atril-evangelio" className="space-y-4 pt-2 scroll-mt-6">
                  <MissalDivider
                    symbol="✠"
                    label={isEn ? 'Holy Gospel' : 'Santo Evangelio'}
                    vigilia={vigilia}
                  />

                  <div className="pl-3.5 border-l border-[#E0D8CC] space-y-0.5" style={{ fontSize: '0.84em' }}>
                    <p className="rubric">
                      {isEn
                        ? 'Bowing profoundly before the altar, the Priest says quietly:'
                        : 'El sacerdote, inclinado profundamente ante el altar, dice en secreto:'}
                    </p>
                    <p className="priest-voice opacity-90">
                      {isEn
                        ? 'Cleanse my heart and my lips, almighty God, that I may worthily proclaim your holy Gospel.'
                        : 'Purifica mi corazón y mis labios, Dios todopoderoso, para que anuncie dignamente tu Evangelio.'}
                    </p>
                  </div>

                  <div className="space-y-2 pl-4 border-l-2 border-[#B89758]/70">
                    <div className="space-y-0.5">
                      <p className="priest-voice">
                        <span className="rubric mr-2">℣.</span>
                        {isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
                      </p>
                      <p className="assembly-response pl-5">
                        <span className="rubric mr-2">℟.</span>
                        {isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
                      </p>
                    </div>
                    <div className="space-y-0.5">
                      <p className="priest-voice">
                        <strong className="text-[#9E1B1B] mr-1.5">✠</strong>
                        {isEn
                          ? `A reading from the holy Gospel according to ${getEnglishEvangelist(p.evangelio.cita)}.`
                          : `Del santo Evangelio según ${getGospelEvangelistName(p.evangelio.cita)}.`}
                      </p>
                      <p className="assembly-response pl-5">
                        <span className="rubric mr-2">℟.</span>
                        {isEn ? 'Glory to you, O Lord.' : 'Gloria a ti, Señor.'}
                      </p>
                    </div>
                  </div>

                  <MissalParagraph
                    text={cleanReadingText(p.evangelio.texto)}
                    className="priest-voice whitespace-pre-line pt-1"
                  />

                  <div className="pt-1 space-y-2">
                    <div>
                      <p className="priest-voice font-semibold">
                        {isEn ? 'The Gospel of the Lord.' : 'Palabra del Señor.'}
                      </p>
                      <p className="assembly-response pl-4">
                        <span className="rubric mr-2">℟.</span>
                        {isEn ? 'Praise to you, Lord Jesus Christ.' : 'Gloria a ti, Señor Jesús.'}
                      </p>
                    </div>
                    <div className="pl-3.5 border-l border-[#E0D8CC] space-y-0.5" style={{ fontSize: '0.84em' }}>
                      <p className="rubric">
                        {isEn ? 'Then he kisses the book, saying quietly:' : 'El sacerdote besa el libro, diciendo en secreto:'}
                      </p>
                      <p className="priest-voice opacity-90">
                        {isEn
                          ? 'Through the words of the Gospel may our sins be wiped away.'
                          : 'Las palabras del Evangelio borren nuestros pecados.'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Profesión de Fe (Credo — solo cuando corresponde) */}
              {showCredo && (
                <div id="atril-credo" className="space-y-3.5 pt-2 scroll-mt-6">
                  <MissalDivider
                    symbol="❖"
                    label={isEn ? 'Profession of Faith (Creed)' : 'Profesión de Fe (Credo)'}
                    vigilia={vigilia}
                  />
                  {isEn ? (
                    <div className="space-y-3">
                      <p>I believe in one God, the Father almighty, maker of heaven and earth, of all things visible and invisible.</p>
                      <p>I believe in one Lord Jesus Christ, the Only Begotten Son of God, born of the Father before all ages. God from God, Light from Light, true God from true God, begotten, not made, consubstantial with the Father; through him all things were made. For us men and for our salvation he came down from heaven,</p>
                      <p className="rubric" style={{ fontSize: '0.76em' }}>
                        {isKneelSolemnity
                          ? 'At the words that follow, up to and including “and became man”, all genuflect.'
                          : 'At the words that follow, up to and including “and became man”, all bow.'}
                      </p>
                      <p>and by the Holy Spirit was incarnate of the Virgin Mary, and became man. For our sake he was crucified under Pontius Pilate, he suffered death and was buried, and rose again on the third day in accordance with the Scriptures. He ascended into heaven and is seated at the right hand of the Father. He will come again in glory to judge the living and the dead and his kingdom will have no end.</p>
                      <p>I believe in the Holy Spirit, the Lord, the giver of life, who proceeds from the Father and the Son, who with the Father and the Son is adored and glorified, who has spoken through the prophets. I believe in one, holy, catholic and apostolic Church. I confess one Baptism for the forgiveness of sins and I look forward to the resurrection of the dead and the life of the world to come. Amen.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p>Creo en un solo Dios, Padre todopoderoso, Creador del cielo y de la tierra, de todo lo visible y lo invisible.</p>
                      <p>Creo en un solo Señor, Jesucristo, Hijo único de Dios, nacido del Padre antes de todos los siglos: Dios de Dios, Luz de Luz, Dios verdadero de Dios verdadero, engendrado, no creado, de la misma naturaleza del Padre, por quien todo fue hecho; que por nosotros, los hombres, y por nuestra salvación bajó del cielo,</p>
                      <p className="rubric" style={{ fontSize: '0.76em' }}>
                        {isKneelSolemnity
                          ? 'A las palabras que siguen, hasta «se hizo hombre», todos se arrodillan.'
                          : 'A las palabras que siguen, hasta «se hizo hombre», todos se inclinan.'}
                      </p>
                      <p>y por obra del Espíritu Santo se encarnó de María, la Virgen, y se hizo hombre; y por nuestra causa fue crucificado en tiempos de Poncio Pilato; padeció y fue sepultado, y resucitó al tercer día, según las Escrituras, y subió al cielo, y está sentado a la derecha del Padre; y de nuevo vendrá con gloria para juzgar a vivos y muertos, y su reino no tendrá fin.</p>
                      <p>Creo en el Espíritu Santo, Señor y dador de vida, que procede del Padre y del Hijo, que con el Padre y el Hijo recibe una misma adoración y gloria, y que habló por los profetas. Creo en la Iglesia, que es una, santa, católica y apostólica. Confieso que hay un solo bautismo para el perdón de los pecados. Espero la resurrección de los muertos y la vida del mundo futuro. Amén.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Oración Universal de los Fieles */}
              {day.oracion_fieles && day.oracion_fieles.length > 0 && (
                <div id="atril-fieles" className="space-y-4 pt-2 scroll-mt-6">
                  <MissalDivider
                    symbol="❖"
                    label={isEn ? 'Universal Prayer' : 'Oración Universal de los Fieles'}
                    vigilia={vigilia}
                  />
                  <p className="priest-voice">
                    {isEn
                      ? 'Let us pray to God our almighty Father, presenting our petitions with one heart:'
                      : 'Oremos, hermanos, a Dios Padre todopoderoso, y presentémosle nuestras súplicas con un solo corazón:'}
                  </p>
                  <div className="space-y-4 pl-1">
                    {day.oracion_fieles.map((pet, idx) => (
                      <div key={idx} className="space-y-1">
                        <p className="priest-voice">
                          <span className="text-[#9E1B1B] mr-2">❖</span>
                          {pet}
                        </p>
                        <p className="assembly-response pl-5" style={{ fontSize: '0.9em' }}>
                          <span className="rubric mr-2">℟.</span>
                          {isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="priest-voice pt-1">
                    {isEn
                      ? 'Hear, O Father, the prayers of your people, and grant what we have asked in faith. Through Christ our Lord.'
                      : 'Escucha, Padre, las oraciones de tu pueblo y concédenos lo que con fe te hemos pedido. Por Jesucristo, nuestro Señor.'}
                  </p>
                  <p className="assembly-response pl-4">
                    <span className="rubric mr-2">℟.</span>
                    {isEn ? 'Amen.' : 'Amén.'}
                  </p>
                </div>
              )}
            </section>

            {/* ============================================================
                III. LITURGIA EUCARÍSTICA
               ============================================================ */}
            <section className="space-y-8">
              <ArabesqueDivider
                label={isEn ? 'III. Liturgy of the Eucharist' : 'III. Liturgia Eucarística'}
                color={day.color}
                vigilia={vigilia}
              />

              {/* Presentación de los Dones + Oraciones Privadas + Oración sobre las Ofrendas */}
              <div id="atril-ofrendas" className="space-y-4 scroll-mt-6">
                <p className="rubric" style={{ fontSize: '0.76em' }}>
                  {isEn
                    ? 'The Priest takes the paten with the bread and says in a low voice:'
                    : 'El sacerdote toma la patena con el pan y dice en voz baja:'}
                </p>
                <p className="priest-voice">
                  {isEn
                    ? 'Blessed are you, Lord God of all creation, for through your goodness we have received the bread we offer you: fruit of the earth and work of human hands, it will become for us the bread of life.'
                    : 'Bendito seas, Señor, Dios del universo, por este pan, fruto de la tierra y del trabajo del hombre, que recibimos de tu generosidad y ahora te presentamos; él será para nosotros pan de vida.'}
                </p>
                <p className="assembly-response pl-4">
                  <span className="rubric mr-2">℟.</span>
                  {isEn ? 'Blessed be God for ever.' : 'Bendito seas por siempre, Señor.'}
                </p>

                <div className="pl-3.5 border-l border-[#E0D8CC] space-y-0.5" style={{ fontSize: '0.84em' }}>
                  <p className="rubric">
                    {isEn
                      ? 'Pouring wine and a little water into the chalice, he says quietly:'
                      : 'Echa vino y un poco de agua en el cáliz, diciendo en secreto:'}
                  </p>
                  <p className="priest-voice opacity-90">
                    {isEn
                      ? 'By the mystery of this water and wine may we come to share in the divinity of Christ who humbled himself to share in our humanity.'
                      : 'El agua unida al vino sea signo de nuestra participación en la vida divina de quien ha querido compartir nuestra condición humana.'}
                  </p>
                </div>

                <p className="priest-voice pt-1">
                  {isEn
                    ? 'Blessed are you, Lord God of all creation, for through your goodness we have received the wine we offer you: fruit of the vine and work of human hands, it will become our spiritual drink.'
                    : 'Bendito seas, Señor, Dios del universo, por este vino, fruto de la vid y del trabajo del hombre, que recibimos de tu generosidad y ahora te presentamos; él será para nosotros bebida de salvación.'}
                </p>
                <p className="assembly-response pl-4">
                  <span className="rubric mr-2">℟.</span>
                  {isEn ? 'Blessed be God for ever.' : 'Bendito seas por siempre, Señor.'}
                </p>

                <div className="pl-3.5 border-l border-[#E0D8CC] space-y-2" style={{ fontSize: '0.84em' }}>
                  <div>
                    <p className="rubric">
                      {isEn ? 'Bowing profoundly, he says quietly:' : 'Inclinado profundamente, dice en secreto:'}
                    </p>
                    <p className="priest-voice opacity-90">
                      {isEn
                        ? 'With humble spirit and contrite heart may we be accepted by you, O Lord, and may our sacrifice in your sight this day be pleasing to you, Lord God.'
                        : 'Acepta, Señor, nuestro corazón contrito y nuestro espíritu humilde; que éste sea hoy nuestro sacrificio y que sea agradable en tu presencia, Señor, Dios nuestro.'}
                    </p>
                  </div>
                  <div>
                    <p className="rubric">
                      {isEn ? 'Washing his hands, he says quietly:' : 'Al lavarse las manos, dice en secreto:'}
                    </p>
                    <p className="priest-voice opacity-90">
                      {isEn
                        ? 'Wash me, O Lord, from my iniquity and cleanse me from my sin.'
                        : 'Lava del todo mi delito, Señor, y limpia mi pecado.'}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  <p className="priest-voice font-semibold">
                    {isEn
                      ? 'Pray, brethren (brothers and sisters), that my sacrifice and yours may be acceptable to God, the almighty Father.'
                      : 'Oren, hermanos, para que este sacrificio, mío y de ustedes, sea agradable a Dios, Padre todopoderoso.'}
                  </p>
                  <p className="assembly-response pl-4">
                    <span className="rubric mr-2">℟.</span>
                    {isEn
                      ? 'May the Lord accept the sacrifice at your hands for the praise and glory of his name, for our good and the good of all his holy Church.'
                      : 'El Señor reciba de tus manos este sacrificio, para alabanza y gloria de su nombre, para nuestro bien y el de toda su santa Iglesia.'}
                  </p>
                </div>

                {day.oracion_ofrendas && (
                  <div className="space-y-3 pt-2">
                    <MissalDivider
                      symbol="❖"
                      label={isEn ? 'Prayer over the Offerings' : 'Oración sobre las Ofrendas'}
                      vigilia={vigilia}
                    />
                    <MissalParagraph text={day.oracion_ofrendas} className="priest-voice" />
                    <p className="assembly-response pl-4">
                      <span className="rubric mr-2">℟.</span>
                      {isEn ? 'Amen.' : 'Amén.'}
                    </p>
                  </div>
                )}
              </div>

              {/* Prefacio Propio + Santo */}
              <div id="atril-prefacio" className="space-y-4 scroll-mt-6">
                <MissalDivider symbol="✠" label={activePreface.titulo} vigilia={vigilia} />
                <div className="flex flex-wrap items-baseline justify-center gap-2">
                  <p className="rubric" style={{ fontSize: '0.78em' }}>
                    {activePreface.subtitulo}
                  </p>
                  {proper.prefaciosOpciones.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setPrefaceOffset((o) => o + 1)}
                      className="rubric underline decoration-[#9E1B1B]/40 hover:decoration-[#9E1B1B] cursor-pointer"
                      style={{ fontSize: '0.72em' }}
                    >
                      · {isEn ? 'other preface' : 'otro prefacio'}
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="priest-voice">
                      <span className="rubric mr-2">℣.</span>
                      {isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
                    </p>
                    <p className="assembly-response pl-5">
                      <span className="rubric mr-2">℟.</span>
                      {isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
                    </p>
                  </div>
                  <div>
                    <p className="priest-voice">
                      <span className="rubric mr-2">℣.</span>
                      {isEn ? 'Lift up your hearts.' : 'Levantemos el corazón.'}
                    </p>
                    <p className="assembly-response pl-5">
                      <span className="rubric mr-2">℟.</span>
                      {isEn ? 'We lift them up to the Lord.' : 'Lo tenemos levantado hacia el Señor.'}
                    </p>
                  </div>
                  <div>
                    <p className="priest-voice">
                      <span className="rubric mr-2">℣.</span>
                      {isEn ? 'Let us give thanks to the Lord our God.' : 'Demos gracias al Señor, nuestro Dios.'}
                    </p>
                    <p className="assembly-response pl-5">
                      <span className="rubric mr-2">℟.</span>
                      {isEn ? 'It is right and just.' : 'Es justo y necesario.'}
                    </p>
                  </div>
                </div>
                <MissalParagraph
                  text={activePreface.texto}
                  className="priest-voice whitespace-pre-line pt-1"
                />

                {/* Santo */}
                <div className="space-y-2 pt-2">
                  <span className="missal-small-caps font-semibold text-[#9E1B1B] block" style={{ fontSize: '0.82em' }}>
                    {isEn ? 'Sanctus' : 'Santo'}
                  </span>
                  <p className="pl-4 border-l-2 border-[#B89758]/70">
                    {isEn ? (
                      <>
                        Holy, Holy, Holy Lord God of hosts.
                        <br />
                        Heaven and earth are full of your glory.
                        <br />
                        Hosanna in the highest.
                        <br />
                        Blessed is he who comes in the name of the Lord.
                        <br />
                        Hosanna in the highest.
                      </>
                    ) : (
                      <>
                        Santo, Santo, Santo es el Señor, Dios del universo.
                        <br />
                        Llenos están el cielo y la tierra de tu gloria.
                        <br />
                        Hosanna en el cielo.
                        <br />
                        Bendito el que viene en nombre del Señor.
                        <br />
                        Hosanna en el cielo.
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Plegaria Eucarística Completa (selector de las 10 del Misal Romano) */}
              <div id="atril-plegaria" className="space-y-4 pt-2 scroll-mt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E0D8CC] pb-2">
                  <span className="missal-small-caps font-semibold text-[#9E1B1B]" style={{ fontSize: '0.84em' }}>
                    {PLEGARIA_EUCARISTICA_DATA[selectedCanon].title[isEn ? 'en' : 'es']}
                  </span>
                  <span className="rubric flex flex-wrap items-center gap-x-2.5 gap-y-1" style={{ fontSize: '0.72em' }}>
                    {CANON_SELECTOR_LIST.map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setSelectedCanon(item.key)}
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

                <EucharisticPrayerRenderer
                  canon={selectedCanon}
                  lang={isEn ? 'en' : 'es'}
                  communicantesOverride={selectedCanon === 'canon1' ? proper.communicantes : undefined}
                  vigilia={vigilia}
                />
              </div>
            </section>

            {/* ============================================================
                IV. RITO DE LA COMUNIÓN
               ============================================================ */}
            <section id="atril-comunion" className="space-y-6 scroll-mt-6">
              <ArabesqueDivider
                label={isEn ? 'IV. The Communion Rite' : 'IV. Rito de la Comunión'}
                color={day.color}
                vigilia={vigilia}
              />

              {/* Padre Nuestro */}
              <div className="space-y-3">
                {!isEn && (
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="rubric" style={{ fontSize: '0.76em' }}>
                      El sacerdote invita a la oración del Señor:
                    </span>
                    <span className="rubric flex items-center gap-2" style={{ fontSize: '0.72em' }}>
                      {OUR_FATHER_INTROS_ES.map((opt, idx) => (
                        <button
                          key={opt.roman}
                          type="button"
                          onClick={() => setOurFatherIdx(idx)}
                          className={`cursor-pointer ${
                            ourFatherIdx === idx
                              ? 'font-bold underline decoration-[#9E1B1B]'
                              : 'opacity-70 hover:opacity-100'
                          }`}
                        >
                          {opt.roman}
                        </button>
                      ))}
                    </span>
                  </div>
                )}

                <p className="priest-voice">
                  {isEn
                    ? 'At the Savior’s command and formed by divine teaching, we dare to say:'
                    : OUR_FATHER_INTROS_ES[ourFatherIdx].linesEs.map((line, i) => (
                        <React.Fragment key={i}>
                          {i > 0 && <br />}
                          {line}
                        </React.Fragment>
                      ))}
                </p>

                <p className="pl-4 border-l-2 border-[#B89758]/70">
                  {isEn
                    ? 'Our Father, who art in heaven, hallowed be thy name; thy kingdom come, thy will be done on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil.'
                    : 'Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu Reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal.'}
                </p>

                <p className="priest-voice pt-1">
                  {isEn
                    ? 'Deliver us, Lord, we pray, from every evil, graciously grant peace in our days, that, by the help of your mercy, we may be always free from sin and safe from all distress, as we await the blessed hope and the coming of our Savior, Jesus Christ.'
                    : 'Líbranos de todos los males, Señor, y concédenos la paz en nuestros días, para que, ayudados por tu misericordia, vivamos siempre libres de pecado y protegidos de toda perturbación, mientras esperamos la gloriosa venida de nuestro Salvador Jesucristo.'}
                </p>
                <p className="assembly-response pl-4">
                  <span className="rubric mr-2">℟.</span>
                  {isEn
                    ? 'For the kingdom, the power and the glory are yours now and for ever.'
                    : 'Tuyo es el reino, tuyo el poder y la gloria, por siempre, Señor.'}
                </p>
              </div>

              {/* Rito de la Paz */}
              <div className="space-y-2.5 pt-2">
                <MissalDivider symbol="❖" label={isEn ? 'Sign of Peace' : 'Rito de la Paz'} vigilia={vigilia} />
                <p className="priest-voice">
                  {isEn
                    ? 'Lord Jesus Christ, who said to your Apostles: Peace I leave you, my peace I give you, look not on our sins, but on the faith of your Church, and graciously grant her peace and unity in accordance with your will. Who live and reign for ever and ever.'
                    : 'Señor Jesucristo, que dijiste a tus apóstoles: «La paz les dejo, mi paz les doy», no tengas en cuenta nuestros pecados, sino la fe de tu Iglesia, y, conforme a tu palabra, concédele la paz y la unidad. Tú que vives y reinas por los siglos de los siglos.'}
                </p>
                <p className="assembly-response pl-4">
                  <span className="rubric mr-2">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>
                <p className="priest-voice pt-1">
                  <span className="rubric mr-2">℣.</span>
                  {isEn ? 'The peace of the Lord be with you always.' : 'La paz del Señor esté siempre con ustedes.'}
                </p>
                <p className="assembly-response pl-5">
                  <span className="rubric mr-2">℟.</span>
                  {isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
                </p>
                <p className="priest-voice">
                  {isEn ? 'Let us offer each other the sign of peace.' : 'Dense fraternalmente la paz.'}
                </p>
              </div>

              {/* Inmixtión, Cordero, Preparación Privada, Comunión y Purificación */}
              <div className="space-y-3 pt-2">
                <MissalDivider
                  symbol="❖"
                  label={isEn ? 'Fraction & Lamb of God' : 'Fracción del Pan y Cordero de Dios'}
                  vigilia={vigilia}
                />

                <div className="pl-3.5 border-l border-[#E0D8CC] space-y-0.5" style={{ fontSize: '0.84em' }}>
                  <p className="rubric">
                    {isEn ? 'Placing a small piece of the host in the chalice, quietly:' : 'Deja caer una partícula en el cáliz, diciendo en secreto:'}
                  </p>
                  <p className="priest-voice opacity-90">
                    {isEn
                      ? 'May this mingling of the Body and Blood of our Lord Jesus Christ bring eternal life to us who receive it.'
                      : 'El Cuerpo y la Sangre de nuestro Señor Jesucristo, unidos en este cáliz, sean para nosotros alimento de vida eterna.'}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="priest-voice">
                    <span className="rubric mr-2">℣.</span>
                    {isEn ? 'Lamb of God, you take away the sins of the world,' : 'Cordero de Dios, que quitas el pecado del mundo,'}{' '}
                    <span className="assembly-response">
                      <span className="rubric mr-1">℟.</span>
                      {isEn ? 'have mercy on us (×2) / grant us peace.' : 'ten piedad de nosotros (×2) / danos la paz.'}
                    </span>
                  </p>
                </div>

                <div className="pl-3.5 border-l border-[#E0D8CC] space-y-1" style={{ fontSize: '0.84em' }}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="rubric">
                      {isEn ? 'With hands joined, the Priest says quietly:' : 'Con las manos juntas, el sacerdote dice en secreto:'}
                    </p>
                    <span className="rubric flex items-center gap-2">
                      {PRIVATE_COMMUNION_PRAYERS.map((opt, idx) => (
                        <button
                          key={opt.roman}
                          type="button"
                          onClick={() => setPrivateCommIdx(idx)}
                          className={`cursor-pointer ${
                            privateCommIdx === idx
                              ? 'font-bold underline decoration-[#9E1B1B]'
                              : 'opacity-70 hover:opacity-100'
                          }`}
                        >
                          {opt.roman}
                        </button>
                      ))}
                    </span>
                  </div>
                  <p className="priest-voice opacity-90">
                    {PRIVATE_COMMUNION_PRAYERS[privateCommIdx][isEn ? 'en' : 'es']}
                  </p>
                </div>

                <p className="rubric pt-1" style={{ fontSize: '0.76em' }}>
                  {isEn
                    ? 'He genuflects, takes the host and, holding it raised, faces the people:'
                    : 'Hace genuflexión, toma el pan consagrado y, mostrándolo al pueblo, dice:'}
                </p>
                <p className="priest-voice">
                  {isEn
                    ? 'Behold the Lamb of God, behold him who takes away the sins of the world. Blessed are those called to the supper of the Lamb.'
                    : 'Éste es el Cordero de Dios, que quita el pecado del mundo. Dichosos los invitados a la cena del Señor.'}
                </p>
                <p className="assembly-response pl-4">
                  <span className="rubric mr-2">℟.</span>
                  {isEn
                    ? 'Lord, I am not worthy that you should enter under my roof, but only say the word and my soul shall be healed.'
                    : 'Señor, no soy digno de que entres en mi casa, pero una palabra tuya bastará para sanarme.'}
                </p>

                <div className="pl-3.5 border-l border-[#E0D8CC] space-y-1" style={{ fontSize: '0.84em' }}>
                  <p className="rubric">
                    {isEn ? 'Facing the altar, quietly:' : 'Vuelto hacia el altar, en secreto:'}
                  </p>
                  <p className="priest-voice opacity-90">
                    {isEn
                      ? 'May the Body of Christ keep me safe for eternal life. · May the Blood of Christ keep me safe for eternal life.'
                      : 'El Cuerpo de Cristo me guarde para la vida eterna. · La Sangre de Cristo me guarde para la vida eterna.'}
                  </p>
                  <p className="rubric pt-1">
                    {isEn ? 'While purifying the vessels, quietly:' : 'Al purificar los vasos sagrados, en secreto:'}
                  </p>
                  <p className="priest-voice opacity-90">
                    {isEn
                      ? 'What has passed our lips as food, O Lord, may we possess in purity of heart, that what has been given to us in time may be our healing for eternity.'
                      : 'Haz, Señor, que recibamos con un corazón limpio el alimento que acabamos de tomar, y que el don que nos haces en esta vida nos aproveche para la eterna.'}
                  </p>
                </div>

                {day.antifona_comunion && (
                  <div className="pl-4 border-l-2 border-[#9E1B1B]/65 space-y-1 pt-2">
                    <span className="missal-small-caps font-semibold text-[#9E1B1B] block" style={{ fontSize: '0.72em' }}>
                      {isEn ? 'Communion Antiphon' : 'Antífona de la Comunión'}
                    </span>
                    <p className="italic">{day.antifona_comunion}</p>
                  </div>
                )}
              </div>

              {/* Oración después de la Comunión */}
              {day.oracion_comunion && (
                <div id="atril-postcomunion" className="space-y-3.5 pt-2 scroll-mt-6">
                  <MissalDivider
                    symbol="❖"
                    label={isEn ? 'Prayer after Communion' : 'Oración después de la Comunión'}
                    vigilia={vigilia}
                  />
                  <p className="priest-voice">{isEn ? 'Let us pray.' : 'Oremos.'}</p>
                  <MissalParagraph text={day.oracion_comunion} className="priest-voice" />
                  <p className="assembly-response pl-4">
                    <span className="rubric mr-2">℟.</span>
                    {isEn ? 'Amen.' : 'Amén.'}
                  </p>
                </div>
              )}
            </section>

            {/* ============================================================
                V. RITOS DE CONCLUSIÓN
               ============================================================ */}
            <section id="atril-bendicion" className="space-y-4 scroll-mt-6">
              <ArabesqueDivider
                label={isEn ? 'V. The Concluding Rites' : 'V. Ritos de Conclusión'}
                color={day.color}
                vigilia={vigilia}
              />

              <div>
                <p className="priest-voice">
                  <span className="rubric mr-2">℣.</span>
                  {isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
                </p>
                <p className="assembly-response pl-5">
                  <span className="rubric mr-2">℟.</span>
                  {isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
                </p>
              </div>

              {proper.bendicionSolemne && (
                <div className="pl-4 border-l-2 border-[#B89758] space-y-3 py-1">
                  <span className="missal-small-caps font-semibold text-[#9E1B1B] block" style={{ fontSize: '0.78em' }}>
                    {proper.bendicionSolemne.titulo}
                  </span>
                  <p className="rubric" style={{ fontSize: '0.76em' }}>
                    {isEn ? 'Bow down for the blessing.' : 'Inclinen la cabeza para recibir la bendición.'}
                  </p>
                  {proper.bendicionSolemne.invocaciones.map((inv, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <p className="priest-voice">{inv}</p>
                      <p className="assembly-response pl-5">
                        <span className="rubric mr-2">℟.</span>
                        {isEn ? 'Amen.' : 'Amén.'}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <p className="priest-voice pt-1">
                <RubricatedText
                  text={
                    isEn
                      ? 'May almighty God bless you, the Father, and the Son, ✠ and the Holy Spirit.'
                      : 'Y la bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes y permanezca para siempre.'
                  }
                />
              </p>
              <p className="assembly-response pl-4">
                <span className="rubric mr-2">℟.</span>
                {isEn ? 'Amen.' : 'Amén.'}
              </p>

              <div className="space-y-1 pt-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="rubric" style={{ fontSize: '0.76em' }}>
                    {isEn ? 'Dismissal:' : 'Despedida:'}
                  </span>
                  <span className="rubric flex items-center gap-2" style={{ fontSize: '0.72em' }}>
                    {DISMISSAL_FORMULAS.map((opt, idx) => (
                      <button
                        key={opt.roman}
                        type="button"
                        onClick={() => setDismissalIdx(idx)}
                        className={`cursor-pointer ${
                          dismissalIdx === idx
                            ? 'font-bold underline decoration-[#9E1B1B]'
                            : 'opacity-70 hover:opacity-100'
                        }`}
                      >
                        {opt.roman}
                      </button>
                    ))}
                  </span>
                </div>
                <p className="priest-voice">{DISMISSAL_FORMULAS[dismissalIdx][isEn ? 'en' : 'es']}</p>
                <p className="assembly-response pl-4">
                  <span className="rubric mr-2">℟.</span>
                  {isEn ? 'Thanks be to God.' : 'Demos gracias a Dios.'}
                </p>
              </div>
            </section>
          </div>
        </IlluminatedMissalFrame>
      </div>
    </div>
  );
};
