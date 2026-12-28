import React, { useEffect, useState } from 'react';
import { X, Sun, Moon, ZoomIn, ZoomOut } from 'lucide-react';
import { LiturgicalDay } from '../../types/liturgia';
import {
  getLectionaryIntroduction,
  getGospelEvangelistName,
  cleanReadingText,
} from '../../utils/lectionaryFormatter';
import { getProperEucharisticGuidance } from '../../data/prefaciosMisal';
import { IlluminatedMissalFrame } from '../sacred/IlluminatedMissalFrame';
import {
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
  const [vigilia, setVigilia] = useState<boolean>(initialVigilia);
  const [fontSize, setFontSize] = useState<number>(24);
  const [activeSection, setActiveSection] = useState<string>('colecta');
  const [prefaceOffset, setPrefaceOffset] = useState<number>(0);

  useEffect(() => {
    setVigilia(initialVigilia);
  }, [initialVigilia, isOpen]);

  useEffect(() => {
    setPrefaceOffset(0);
  }, [day.fecha]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isEn = lang === 'en';
  const p = day.liturgia_palabra;
  const luxTheme = getLiturgicalLuxTheme(day.color);
  const proper = getProperEucharisticGuidance(day, isEn ? 'en' : 'es');
  const activePreface =
    proper.prefaciosOpciones[
      (proper.prefacioDefaultIndex + prefaceOffset) % proper.prefaciosOpciones.length
    ];
  const psalmStanzas = p.salmo_responsorial?.texto
    ? splitPsalmStanzas(p.salmo_responsorial.texto)
    : [];
  const prettyDate = formatLiturgicalDate(day, isEn ? 'en' : 'es');

  const sections = [
    ...(day.oracion_colecta ? [{ id: 'colecta', label: isEn ? 'Collect' : 'Colecta' }] : []),
    ...(p.primera_lectura ? [{ id: 'lectura1', label: isEn ? '1st Reading' : '1.ª Lectura' }] : []),
    ...(p.salmo_responsorial ? [{ id: 'salmo', label: isEn ? 'Psalm' : 'Salmo' }] : []),
    ...(p.segunda_lectura ? [{ id: 'lectura2', label: isEn ? '2nd Reading' : '2.ª Lectura' }] : []),
    ...(p.evangelio ? [{ id: 'evangelio', label: isEn ? 'Gospel' : 'Evangelio' }] : []),
    ...(day.oracion_fieles && day.oracion_fieles.length > 0
      ? [{ id: 'fieles', label: isEn ? 'Universal Prayer' : 'Oración Universal' }]
      : []),
    ...(day.oracion_ofrendas ? [{ id: 'ofrendas', label: isEn ? 'Offerings' : 'Ofrendas' }] : []),
    { id: 'prefacio', label: isEn ? 'Preface' : 'Prefacio' },
    { id: 'eucaristia', label: isEn ? 'Consecration' : 'Consagración' },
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
      {/* Barra Superior de Atril — Identidad oficial Liturgia PRO + color litúrgico */}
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

        {/* Controles discretos: Tema Marfil/Vigilia, Tamaño de letra, Cerrar */}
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

      {/* Lienzo principal — Códice Iluminado con Cenefas Vivas y tamaño escalable */}
      <div className="flex-1 overflow-y-auto px-2 sm:px-6 py-6 sm:py-10">
        <IlluminatedMissalFrame
          color={day.color}
          showArch={true}
          archTitle={day.titulo_celebracion || day.celebracion || (isEn ? 'Holy Mass' : 'Santa Misa')}
          archSubtitle={`${prettyDate} · ${day.tiempo_liturgico}`}
          animKey={`atril-${lang}-${day.fecha}`}
          className="max-w-4xl"
        >
          <div
            className="font-serif space-y-12 pb-20"
            style={{ fontSize: `${fontSize}px`, lineHeight: 1.7 }}
          >
            {/* Oración Colecta */}
            {day.oracion_colecta && (
              <section id="atril-colecta" className="space-y-4 scroll-mt-6">
                <MissalDivider
                  symbol="❖"
                  label={isEn ? 'Collect' : 'Oración Colecta'}
                  vigilia={vigilia}
                />
                <p className="rubric" style={{ fontSize: '0.78em' }}>
                  {isEn ? 'Stand. With hands extended, the Priest says:' : 'De pie. Con las manos extendidas, el sacerdote dice:'}
                </p>
                <p className="priest-voice">{isEn ? 'Let us pray.' : 'Oremos.'}</p>
                <MissalParagraph
                  text={day.oracion_colecta}
                  className="priest-voice"
                />
                <p className="assembly-response pl-4">
                  <span className="rubric mr-2">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>
              </section>
            )}

            {/* Primera Lectura */}
            {p.primera_lectura && (
              <section id="atril-lectura1" className="space-y-4 scroll-mt-6">
                <MissalDivider
                  symbol="✠"
                  label={isEn ? 'First Reading' : 'Primera Lectura'}
                  vigilia={vigilia}
                />
                <div className="space-y-1">
                  <p className="rubric" style={{ fontSize: '0.78em' }}>
                    {p.primera_lectura.cita}
                  </p>
                  {!isEn && (
                    <p className="missal-small-caps font-semibold text-[#9E1B1B]" style={{ fontSize: '0.92em' }}>
                      {getLectionaryIntroduction(p.primera_lectura.cita, 'primera')}
                    </p>
                  )}
                </div>
                <MissalParagraph
                  text={cleanReadingText(p.primera_lectura.texto)}
                  className="priest-voice whitespace-pre-line"
                />
                <div className="pt-2 space-y-1">
                  <p className="priest-voice font-semibold">
                    {isEn ? 'The word of the Lord.' : 'Palabra de Dios.'}
                  </p>
                  <p className="assembly-response pl-4">
                    <span className="rubric mr-2">℟.</span>
                    {isEn ? 'Thanks be to God.' : 'Te alabamos, Señor.'}
                  </p>
                </div>
              </section>
            )}

            {/* Salmo Responsorial */}
            {p.salmo_responsorial && (
              <section id="atril-salmo" className="space-y-4 scroll-mt-6">
                <MissalDivider
                  symbol="❖"
                  label={isEn ? 'Responsorial Psalm' : 'Salmo Responsorial'}
                  vigilia={vigilia}
                />
                <p className="rubric" style={{ fontSize: '0.78em' }}>
                  {p.salmo_responsorial.cita}
                </p>
                <p className="assembly-response font-semibold pl-4 border-l-2 border-[#9E1B1B]/70">
                  <span className="rubric mr-2">℟.</span>
                  {p.salmo_responsorial.respuesta}
                </p>
                <div className="space-y-5 pt-1">
                  {psalmStanzas.length > 0 ? (
                    psalmStanzas.map((stanza, idx) => (
                      <div key={idx} className="space-y-2">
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
              </section>
            )}

            {/* Segunda Lectura */}
            {p.segunda_lectura && (
              <section id="atril-lectura2" className="space-y-4 scroll-mt-6">
                <MissalDivider
                  symbol="✠"
                  label={isEn ? 'Second Reading' : 'Segunda Lectura'}
                  vigilia={vigilia}
                />
                <div className="space-y-1">
                  <p className="rubric" style={{ fontSize: '0.78em' }}>
                    {p.segunda_lectura.cita}
                  </p>
                  {!isEn && (
                    <p className="missal-small-caps font-semibold text-[#9E1B1B]" style={{ fontSize: '0.92em' }}>
                      {getLectionaryIntroduction(p.segunda_lectura.cita, 'segunda')}
                    </p>
                  )}
                </div>
                <MissalParagraph
                  text={cleanReadingText(p.segunda_lectura.texto)}
                  className="priest-voice whitespace-pre-line"
                />
                <div className="pt-2 space-y-1">
                  <p className="priest-voice font-semibold">
                    {isEn ? 'The word of the Lord.' : 'Palabra de Dios.'}
                  </p>
                  <p className="assembly-response pl-4">
                    <span className="rubric mr-2">℟.</span>
                    {isEn ? 'Thanks be to God.' : 'Te alabamos, Señor.'}
                  </p>
                </div>
              </section>
            )}

            {/* Santo Evangelio */}
            {p.evangelio && (
              <section id="atril-evangelio" className="space-y-4 scroll-mt-6">
                <MissalDivider
                  symbol="✠"
                  label={isEn ? 'Holy Gospel' : 'Santo Evangelio'}
                  vigilia={vigilia}
                />
                <div className="space-y-1">
                  <p className="rubric" style={{ fontSize: '0.78em' }}>
                    {isEn ? 'Stand' : 'De pie'} · {p.evangelio.cita}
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
                        ? `A reading from the holy Gospel according to ${p.evangelio.cita}.`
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

                <div className="pt-2 space-y-1">
                  <p className="priest-voice font-semibold">
                    {isEn ? 'The Gospel of the Lord.' : 'Palabra del Señor.'}
                  </p>
                  <p className="assembly-response pl-4">
                    <span className="rubric mr-2">℟.</span>
                    {isEn ? 'Praise to you, Lord Jesus Christ.' : 'Gloria a ti, Señor Jesús.'}
                  </p>
                </div>
              </section>
            )}

            {/* Oración Universal de los Fieles */}
            {day.oracion_fieles && day.oracion_fieles.length > 0 && (
              <section id="atril-fieles" className="space-y-4 scroll-mt-6">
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
                <p className="priest-voice pt-2">
                  {isEn
                    ? 'Hear, O Father, the prayers of your people, and grant what we have asked in faith. Through Christ our Lord.'
                    : 'Escucha, Padre, las oraciones de tu pueblo y concédenos lo que con fe te hemos pedido. Por Jesucristo, nuestro Señor.'}
                </p>
                <p className="assembly-response pl-4">
                  <span className="rubric mr-2">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>
              </section>
            )}

            {/* Oración sobre las Ofrendas */}
            {day.oracion_ofrendas && (
              <section id="atril-ofrendas" className="space-y-4 scroll-mt-6">
                <MissalDivider
                  symbol="✠"
                  label={isEn ? 'Prayer over the Offerings' : 'Oración sobre las Ofrendas'}
                  vigilia={vigilia}
                />
                <MissalParagraph text={day.oracion_ofrendas} className="priest-voice" />
                <p className="assembly-response pl-4">
                  <span className="rubric mr-2">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>
              </section>
            )}

            {/* Prefacio Propio del Día */}
            <section id="atril-prefacio" className="space-y-4 scroll-mt-6">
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
              {proper.communicantes && (
                <div className="pl-4 border-l-2 border-[#9E1B1B]/70 space-y-1.5 pt-2">
                  <span className="missal-small-caps font-semibold text-[#9E1B1B] block" style={{ fontSize: '0.78em' }}>
                    {proper.communicantes.titulo}
                  </span>
                  <p className="priest-voice">{proper.communicantes.texto}</p>
                </div>
              )}
            </section>

            {/* Relato de la Institución y Palabras de la Consagración (sin caja, con rúbricas canónicas) */}
            <section id="atril-eucaristia" className="space-y-5 scroll-mt-6">
              <MissalDivider
                symbol="✠"
                label={isEn ? 'Institution Narrative & Consecration' : 'Relato de la Institución · Consagración'}
                vigilia={vigilia}
              />

              <p className="rubric" style={{ fontSize: '0.78em' }}>
                {isEn
                  ? 'He takes the bread and, holding it slightly raised above the altar, continues:'
                  : 'Toma el pan y, sosteniéndolo un poco elevado sobre el altar, prosigue:'}
              </p>

              <p className="priest-voice">
                {isEn
                  ? 'He took bread and, giving thanks, broke it, and gave it to his disciples, saying:'
                  : 'tomó pan, dándote gracias, lo partió y lo dio a sus discípulos, diciendo:'}
              </p>

              <p
                className="pl-4 border-l-2 border-[#9E1B1B] font-cinzel font-bold tracking-wide text-[#9E1B1B] leading-snug"
                style={{ fontSize: '0.96em' }}
              >
                {isEn
                  ? 'TAKE THIS, ALL OF YOU, AND EAT OF IT, FOR THIS IS MY BODY, WHICH WILL BE GIVEN UP FOR YOU.'
                  : 'TOMEN Y COMAN TODOS DE ÉL, PORQUE ESTO ES MI CUERPO, QUE SERÁ ENTREGADO POR USTEDES.'}
              </p>

              <p className="rubric" style={{ fontSize: '0.78em' }}>
                {isEn
                  ? 'He shows the consecrated host to the people, places it again on the paten, and genuflects in adoration. Then he takes the chalice and, holding it slightly raised above the altar, continues:'
                  : 'Muestra el pan consagrado al pueblo, lo deposita luego sobre la patena y lo adora haciendo genuflexión. Después toma el cáliz y, sosteniéndolo un poco elevado sobre el altar, prosigue:'}
              </p>

              <p className="priest-voice">
                {isEn
                  ? 'In a similar way, when supper was ended, he took the chalice and, once more giving thanks, he gave it to his disciples, saying:'
                  : 'Del mismo modo, acabada la cena, tomó el cáliz, y, dándote gracias de nuevo, lo pasó a sus discípulos, diciendo:'}
              </p>

              <p
                className="pl-4 border-l-2 border-[#9E1B1B] font-cinzel font-bold tracking-wide text-[#9E1B1B] leading-snug"
                style={{ fontSize: '0.96em' }}
              >
                {isEn
                  ? 'TAKE THIS, ALL OF YOU, AND DRINK FROM IT, FOR THIS IS THE CHALICE OF MY BLOOD, THE BLOOD OF THE NEW AND ETERNAL COVENANT, WHICH WILL BE POURED OUT FOR YOU AND FOR MANY FOR THE FORGIVENESS OF SINS. DO THIS IN MEMORY OF ME.'
                  : 'TOMEN Y BEBAN TODOS DE ÉL, PORQUE ÉSTE ES EL CÁLIZ DE MI SANGRE, SANGRE DE LA ALIANZA NUEVA Y ETERNA, QUE SERÁ DERRAMADA POR USTEDES Y POR MUCHOS PARA EL PERDÓN DE LOS PECADOS. HAGAN ESTO EN CONMEMORACIÓN MÍA.'}
              </p>

              <p className="rubric" style={{ fontSize: '0.78em' }}>
                {isEn
                  ? 'He shows the chalice to the people, places it on the corporal, and genuflects in adoration. Then he says:'
                  : 'Muestra el cáliz al pueblo, lo deposita sobre el corporal y lo adora haciendo genuflexión. Luego dice:'}
              </p>

              <div className="space-y-1">
                <p className="priest-voice">
                  <span className="rubric mr-2">℣.</span>
                  {isEn ? 'The mystery of faith.' : 'Éste es el Sacramento de nuestra fe.'}
                </p>
                <p className="assembly-response pl-5">
                  <span className="rubric mr-2">℟.</span>
                  {isEn
                    ? 'We proclaim your Death, O Lord, and profess your Resurrection until you come again.'
                    : 'Anunciamos tu muerte, proclamamos tu resurrección. ¡Ven, Señor Jesús!'}
                </p>
              </div>
            </section>

            {/* Oración después de la Comunión */}
            {day.oracion_comunion && (
              <section id="atril-postcomunion" className="space-y-4 scroll-mt-6">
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
              </section>
            )}

            {/* Bendición Solemne y Despedida */}
            <section id="atril-bendicion" className="space-y-4 scroll-mt-6">
              <MissalDivider
                symbol="✠"
                label={
                  proper.bendicionSolemne
                    ? proper.bendicionSolemne.titulo
                    : isEn
                      ? 'Final Blessing & Dismissal'
                      : 'Bendición Final y Despedida'
                }
                vigilia={vigilia}
              />

              {proper.bendicionSolemne && (
                <div className="space-y-3">
                  <p className="rubric" style={{ fontSize: '0.78em' }}>
                    {isEn
                      ? 'Bow down for the blessing.'
                      : 'Inclinen la cabeza para recibir la bendición.'}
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

              <p className="priest-voice pt-2">
                {isEn ? 'Go in peace.' : 'Pueden ir en paz.'}
              </p>
              <p className="assembly-response pl-4">
                <span className="rubric mr-2">℟.</span>
                {isEn ? 'Thanks be to God.' : 'Demos gracias a Dios.'}
              </p>
            </section>
          </div>
        </IlluminatedMissalFrame>
      </div>
    </div>
  );
};
