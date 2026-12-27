import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Printer, 
  Copy, 
  Check, 
  Sliders, 
  Maximize2, 
  ChevronDown, 
  ChevronUp,
  Music,
  ExternalLink,
  Volume2,
  Play,
  X,
  RefreshCw,
  BookOpen,
  Search,
  ShieldCheck,
  AlertCircle,
  Eye,
  FileText
} from 'lucide-react';
import { LiturgicalDay, Cantico, SchemaCantosMisa } from '../../types/liturgia';
import { getColorHex } from '../../utils/calendar';
import { requestMoniciones, requestHomilia, fetchOfficialLiturgicalDay } from '../../utils/liturgicalAiClient';
import { isDayGeneric } from '../../utils/liturgicalCache';
import { CANTICOS_LIST } from '../../data/liturgyData';
import { getSuggestedChantsForDay } from '../../utils/musicSelector';
import {
  getLectionaryIntroduction,
  getGospelEvangelistName,
  cleanReadingText,
  extractCleanCitation,
  parseGospelAcclamation,
} from '../../utils/lectionaryFormatter';
import { CeremonieroAuditReport } from '../../utils/ceremonieroEngine';
import { InlineCantoCard } from './InlineCantoCard';
import {
  GothicArabicRosette,
  ArabesqueDivider,
  MissalDivider,
  MissalParagraph,
  IlluminatedParagraph,
  getLiturgicalLuxTheme,
} from '../sacred/SacredOrnaments';

const CREDO_NICENO = `Creo en un solo Dios, Padre todopoderoso, Creador del cielo y de la tierra, de todo lo visible y lo invisible.

Creo en un solo Señor, Jesucristo, Hijo único de Dios, nacido del Padre antes de todos los siglos: Dios de Dios, Luz de Luz, Dios verdadero de Dios verdadero, engendrado, no creado, de la misma naturaleza del Padre, por quien todo fue hecho; que por nosotros, los hombres, y por nuestra salvación bajó del cielo, y por obra del Espíritu Santo se encarnó de María, la Virgen, y se hizo hombre; y por nuestra causa fue crucificado en tiempos de Poncio Pilato; padeció y fue sepultado, y resucitó al tercer día, según las Escrituras, y subió al cielo, y está sentado a la derecha del Padre; y de nuevo vendrá con gloria para juzgar a vivos y muertos, y su reino no tendrá fin.

Creo en el Espíritu Santo, Señor y dador de vida, que procede del Padre y del Hijo, que con el Padre y el Hijo recibe una misma adoración y gloria, y que habló por los profetas.

Creo en la Iglesia, que es una, santa, católica y apostólica. Confieso que hay un solo bautismo para el perdón de los pecados. Espero la resurrección de los muertos y la vida del mundo futuro. Amén.`;

const CREDO_APOSTOLES = `Creo en Dios, Padre todopoderoso, Creador del cielo y de la tierra.

Creo en Jesucristo, su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos.

Creo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén.`;

interface MisaViewProps {
  day: LiturgicalDay;
  onUpdateDay: (updatedDay: LiturgicalDay) => void;
  onOpenAtril: () => void;
  onOpenImpresor: () => void;
  onOpenCeremoniero?: () => void;
  ceremonieroAudit?: CeremonieroAuditReport;
  region: string;
  isVigiliaMode?: boolean;
}

export const MisaView: React.FC<MisaViewProps> = ({
  day,
  onUpdateDay,
  onOpenAtril,
  onOpenImpresor,
  onOpenCeremoniero,
  ceremonieroAudit,
  region,
  isVigiliaMode = false,
}) => {
  const [loadingAi, setLoadingAi] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [activeTab, setActiveTab] = useState<'completa' | 'palabra' | 'altar' | 'cantos'>('completa');
  const [showInlineChants, setShowInlineChants] = useState(false);
  const [credoFormula, setCredoFormula] = useState<'niceno' | 'apostoles'>('niceno');

  // Canonical rubrics determination
  const isGloriaCanonical = Boolean(
    day.gloria ?? (day.color === 'Blanco' || day.grado === 'Solemnidad' || day.grado === 'Fiesta' || (day.tiempo_liturgico === 'Tiempo Ordinario' && day.grado === 'Domingo'))
  );

  const isCredoCanonical = Boolean(
    day.credo ?? (day.grado === 'Solemnidad' || day.grado === 'Domingo')
  );

  // Display switches
  const [includeMoniciones, setIncludeMoniciones] = useState(true);
  const [includeGloria, setIncludeGloria] = useState(isGloriaCanonical);
  const [includeCredo, setIncludeCredo] = useState(isCredoCanonical);
  const [includeHomilia, setIncludeHomilia] = useState(true);
  const [includeOracionFieles, setIncludeOracionFieles] = useState(true);

  // Sync switches whenever the selected date or liturgical day changes
  useEffect(() => {
    setIncludeGloria(isGloriaCanonical);
    setIncludeCredo(isCredoCanonical);
  }, [day.fecha, isGloriaCanonical, isCredoCanonical]);

  // Music state & modals
  const [selectedCantoModal, setSelectedCantoModal] = useState<Cantico | null>(null);
  const [changingMomento, setChangingMomento] = useState<keyof SchemaCantosMisa | null>(null);
  const [musicSearchTerm, setMusicSearchTerm] = useState('');
  const [transposeSemi, setTransposeSemi] = useState<number>(0);

  const currentCantos: SchemaCantosMisa = day.cantos_sugeridos || getSuggestedChantsForDay(
    day.tiempo_liturgico,
    day.color,
    day.titulo_celebracion || day.celebracion || ''
  );

  const colorStyle = getColorHex(day.color);
  const luxTheme = getLiturgicalLuxTheme(day.color);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleOpenCantoByName = (name: string) => {
    if (!name) return;
    setTransposeSemi(0);
    const cleanName = name.toLowerCase().split('(')[0].trim();
    const found = CANTICOS_LIST.find(c => 
      c.titulo.toLowerCase().includes(cleanName) || 
      cleanName.includes(c.titulo.toLowerCase())
    );
    if (found) {
      setSelectedCantoModal(found);
    } else {
      setSelectedCantoModal({
        id: 'canto-custom',
        titulo: name,
        momento: 'Momento Litúrgico',
        tiempo: day.tiempo_liturgico,
        tonalidad: 'Tono tradicional',
        letra: `Canto litúrgico oficial sugerido para la celebración.\n\nConsulte el Cantoral Litúrgico o presione "Escuchar en YouTube" para escuchar la melodía y acordes.`
      });
    }
  };

  const handleUpdateCantoForMomento = (momento: keyof SchemaCantosMisa, nuevoTitulo: string) => {
    const updatedCantos = { ...currentCantos, [momento]: nuevoTitulo };
    const updatedDay: LiturgicalDay = {
      ...day,
      cantos_sugeridos: updatedCantos
    };
    onUpdateDay(updatedDay);
    setChangingMomento(null);
    showToast(`✓ Canto de ${momento} actualizado a: ${nuevoTitulo}`);
  };

  // Call Gemini for Moniciones & Peticiones
  const handleGenerateMonicionesAi = async () => {
    setLoadingAi('moniciones');
    try {
      const d = await requestMoniciones({
        fecha: day.fecha,
        tiempo: day.tiempo_liturgico,
        celebracion: day.titulo_celebracion || day.celebracion,
        lecturas: day.liturgia_palabra,
        region
      });

      const updated = { ...day };
      if (d.monicion_entrada) updated.monicion_entrada = d.monicion_entrada;
      if (updated.liturgia_palabra.primera_lectura && d.monicion_primera_lectura) {
        updated.liturgia_palabra.primera_lectura.monicion = d.monicion_primera_lectura;
      }
      if (updated.liturgia_palabra.segunda_lectura && d.monicion_segunda_lectura) {
        updated.liturgia_palabra.segunda_lectura.monicion = d.monicion_segunda_lectura;
      }
      if (updated.liturgia_palabra.evangelio && d.monicion_evangelio) {
        updated.liturgia_palabra.evangelio.monicion = d.monicion_evangelio;
      }
      if (d.oracion_fieles && Array.isArray(d.oracion_fieles)) {
        updated.oracion_fieles = d.oracion_fieles;
      }
      onUpdateDay(updated);
      showToast('✓ Moniciones y Oración Universal generadas con éxito');
    } catch (err) {
      console.error('Error in AI Moniciones:', err);
      showToast('⚠ Error al conectar con el servidor litúrgico');
    } finally {
      setLoadingAi(null);
    }
  };

  // Call Gemini for Homilía Patrística
  const handleGenerateHomiliaAi = async () => {
    setLoadingAi('homilia');
    try {
      const data = await requestHomilia({
        fecha: day.fecha,
        celebracion: day.titulo_celebracion || day.celebracion,
        lecturas: day.liturgia_palabra
      });

      const updated = { ...day };
      updated.reflexion_homiletica = data.texto_homilia;
      onUpdateDay(updated);
      showToast('✓ Subsidio homilético patrístico generado');
    } catch (err) {
      console.error('Error in AI Homilía:', err);
      showToast('⚠ Error al conectar con el servidor litúrgico');
    } finally {
      setLoadingAi(null);
    }
  };

  // Copy plain text for projector / word
  const handleCopyText = () => {
    const textToCopy = `LITURGIA DE LA PALABRA Y SANTA MISA
${day.titulo_celebracion || day.celebracion} (${day.fecha})
Color: ${day.color} | ${day.tiempo_liturgico}

GUIÓN DE CANTOS SUGERIDOS:
- Entrada: ${currentCantos.entrada || 'N/A'}
- Kyrie: ${currentCantos.kyrie || 'N/A'}
${currentCantos.gloria ? `- Gloria: ${currentCantos.gloria}\n` : ''}- Salmo: ${currentCantos.salmo || 'N/A'}
- Aleluya: ${currentCantos.aleluya || 'N/A'}
- Ofertorio: ${currentCantos.ofertorio || 'N/A'}
- Santo: ${currentCantos.santo || 'N/A'}
- Comunión: ${currentCantos.comunion || 'N/A'}
- Salida/Mariano: ${currentCantos.salida || currentCantos.mariano || 'N/A'}

ANTÍFONA DE ENTRADA:
${day.antifona_entrada || ''}

ORACIÓN COLECTA:
${day.oracion_colecta || ''}

PRIMERA LECTURA (${day.liturgia_palabra.primera_lectura?.cita || ''}):
${day.liturgia_palabra.primera_lectura?.texto || ''}

SALMO RESPONSORIAL (${day.liturgia_palabra.salmo_responsorial?.cita || ''}):
R. ${day.liturgia_palabra.salmo_responsorial?.respuesta || ''}
${day.liturgia_palabra.salmo_responsorial?.texto || ''}

${day.liturgia_palabra.segunda_lectura ? `SEGUNDA LECTURA (${day.liturgia_palabra.segunda_lectura.cita}):\n${day.liturgia_palabra.segunda_lectura.texto}\n\n` : ''}
SANTO EVANGELIO (${day.liturgia_palabra.evangelio?.cita || ''}):
${day.liturgia_palabra.evangelio?.texto || ''}

ORACIÓN SOBRE LAS OFRENDAS:
${day.oracion_ofrendas || ''}

ORACIÓN DESPUÉS DE LA COMUNIÓN:
${day.oracion_comunion || ''}`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const p = day.liturgia_palabra;

  // Format date day and month
  const dateParts = day.fecha.split('-');
  const dayNum = dateParts[2] || '01';
  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const monthName = monthNames[parseInt(dateParts[1] || '1', 10) - 1] || 'Enero';

  const musicMomentsList: { key: keyof SchemaCantosMisa; label: string; badge: string }[] = [
    { key: 'entrada', label: 'Canto de Entrada', badge: 'Ritos Iniciales' },
    { key: 'kyrie', label: 'Kyrie / Piedad', badge: 'Acto Penitencial' },
    ...(day.gloria ? [{ key: 'gloria' as keyof SchemaCantosMisa, label: 'Himno de Gloria', badge: 'Alabanza' }] : []),
    { key: 'salmo', label: 'Salmo Responsorial', badge: 'Palabra' },
    { key: 'aleluya', label: 'Aclamación (Aleluya)', badge: 'Evangelio' },
    { key: 'ofertorio', label: 'Presentación de Dones', badge: 'Ofertorio' },
    { key: 'santo', label: 'Aclamación del Santo', badge: 'Eucaristía' },
    { key: 'cordero', label: 'Cordero de Dios', badge: 'Fracción del Pan' },
    { key: 'comunion', label: 'Canto de Comunión', badge: 'Banquete Sagrado' },
    { key: 'salida', label: 'Canto Final / Mariano', badge: 'Despedida' }
  ];

  // Call Gemini / Librarian for official CEM lectionary texts
  const handleSyncWithLibrarian = async () => {
    setLoadingAi('librarian');
    try {
      const res = await fetchOfficialLiturgicalDay({
        fecha: day.fecha,
        celebracion: day.titulo_celebracion || day.celebracion,
        tiempo: day.tiempo_liturgico,
        ciclo: day.ciclo,
        ano_ferial: day.ano_ferial,
        region,
        tipo: 'ordinaria'
      });

      if (res.success && res.data) {
        onUpdateDay(res.data);
        showToast('✓ Textos oficiales del Leccionario de la CEM descargados y guardados.');
      } else {
        showToast(res.message || 'No se pudo sincronizar con la fuente oficial en este momento.');
      }
    } catch (err) {
      console.error('Error syncing with Librarian:', err);
      showToast('⚠ Error al conectar con el Bibliotecario Litúrgico');
    } finally {
      setLoadingAi(null);
    }
  };

  const isGeneric = isDayGeneric(day);

  return (
    <div className="space-y-8 font-serif relative">
      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#2D2926] text-[#F9F7F2] px-4 py-3 rounded-md shadow-xl border border-[#800020] text-xs font-sans font-medium flex items-center gap-2 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Sparkles size={14} className="text-[#E07A8B]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Portada Monumental «Lux Nova» — Arco Ojival, Rosetón Gótico-Árabe y Vitral Dinámico */}
      <div
        className="lux-pointed-arch lux-cathedral-pattern rounded-2xl text-[#FFF9EA] relative no-print"
        style={{ background: luxTheme.heroBg }}
      >
        {/* Haces radiales de luz de vitral */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 82% 24%, ${luxTheme.glowPrimary}, transparent 48%), radial-gradient(circle at 12% 85%, ${luxTheme.glowSecondary}, transparent 45%)`,
          }}
        />

        {/* Rosetón Gótico-Árabe vivo */}
        <div className="pointer-events-none absolute -right-24 -top-24 sm:-right-16 sm:-top-16 w-[310px] h-[310px] sm:w-[390px] sm:h-[390px] opacity-40 sm:opacity-65">
          <GothicArabicRosette color={day.color} className="w-full h-full lux-rosette-spin" />
        </div>

        {/* Filete interior dorado tipo códice iluminado */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-xl border border-[#E8C36A]/30"
        />

        <div className="relative z-10 p-5 sm:p-8 md:p-10">
          {/* Cinta superior: Fecha + Fuente CEM + Ceremoniero */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E8C36A]/25">
            <div className="flex flex-wrap items-center gap-2 font-sans text-[11px]">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-extrabold uppercase tracking-[0.16em]"
                style={{
                  backgroundColor: 'rgba(232, 195, 106, 0.16)',
                  border: `1px solid ${luxTheme.gold}66`,
                  color: luxTheme.goldSoft,
                }}
              >
                <span
                  className="w-2 h-2 rounded-full ring-1 ring-white/50"
                  style={{ backgroundColor: colorStyle.accent }}
                />
                {day.tiempo_liturgico}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-black/35 border border-white/15 text-[#EAD8B1] font-semibold">
                Ciclo {day.ciclo || 'B'} · Año {day.ano_ferial || 'I'}
              </span>
              {!isGeneric && (
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-950/70 border border-emerald-400/35 text-emerald-200 font-semibold">
                  <ShieldCheck size={12} />
                  Oficial CEM
                </span>
              )}
            </div>

            {onOpenCeremoniero && (
              <button
                onClick={onOpenCeremoniero}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 hover:bg-black/60 border border-[#E8C36A]/40 text-[#F5DFAA] font-sans font-bold uppercase tracking-wider text-[10px] transition cursor-pointer"
              >
                <ShieldCheck size={12} />
                <span>Ceremoniero IGMR</span>
              </button>
            )}
          </div>

          {/* Cuerpo central del Hero: Título solemne + Medallón de Fecha */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-5">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                {day.grado && (
                  <span
                    className="inline-block px-3 py-0.5 rounded-full font-cinzel text-[10px] font-bold uppercase tracking-[0.22em]"
                    style={{
                      backgroundColor: luxTheme.ribbonBg,
                      color: '#FFF6E0',
                      border: `1px solid ${luxTheme.gold}70`,
                    }}
                  >
                    {day.grado}
                  </span>
                )}
                <span className="text-xs font-sans font-semibold text-[#E8D5AE]">
                  Color Litúrgico: <strong className="text-white">{day.color}</strong>
                </span>
              </div>

              <h1 className="font-cinzel-decorative text-2xl sm:text-4xl md:text-[42px] font-bold leading-[1.12] tracking-wide text-[#FFF9EA] [text-shadow:0_4px_18px_rgba(0,0,0,0.55)]">
                {day.titulo_celebracion || day.celebracion || 'Santa Misa'}
              </h1>

              {day.liturgia_palabra?.primera_lectura?.cita && (
                <p className="text-xs sm:text-sm font-serif italic text-[#F1DFBA]/90">
                  {day.liturgia_palabra.primera_lectura.cita}
                  {day.liturgia_palabra.evangelio?.cita ? ` · ${day.liturgia_palabra.evangelio.cita}` : ''}
                </p>
              )}
            </div>

            {/* Medallón de Fecha */}
            <div
              className="self-start md:self-end shrink-0 rounded-2xl px-5 py-3.5 text-center backdrop-blur-sm"
              style={{
                background: 'rgba(10, 12, 20, 0.52)',
                border: `1.5px solid ${luxTheme.gold}80`,
                boxShadow: `inset 0 0 0 3px rgba(232, 195, 106, 0.14)`,
              }}
            >
              <p className="font-cinzel-decorative text-3xl sm:text-4xl font-bold leading-none text-[#FFF6DC]">
                {dayNum}
              </p>
              <p
                className="font-cinzel uppercase text-[10px] tracking-[0.24em] font-bold mt-1"
                style={{ color: luxTheme.goldSoft }}
              >
                {monthName}
              </p>
              <p className="text-[10px] font-sans text-[#D7C49E] mt-0.5 capitalize">
                {day.dia_semana}
              </p>
            </div>
          </div>

          {/* Listones Marcadores de Misal (4 Vistas Prácticas) + Acciones sin redundancia */}
          <div className="mt-6 pt-5 border-t border-[#E8C36A]/25 flex flex-wrap items-center justify-between gap-3 font-sans">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'completa', label: 'Misa Completa' },
                  { id: 'palabra', label: 'Solo Palabra' },
                  { id: 'altar', label: 'Oraciones del Altar' },
                  { id: 'cantos', label: `Cantos (${Object.values(currentCantos).filter(Boolean).length})` },
                ] as const
              ).map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className="px-3.5 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition cursor-pointer border"
                    style={{
                      backgroundColor: isSelected ? luxTheme.gold : 'rgba(9, 12, 20, 0.45)',
                      color: isSelected ? '#1A130D' : '#F6E3B6',
                      borderColor: isSelected ? luxTheme.goldSoft : 'rgba(232, 195, 106, 0.35)',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowConfig(!showConfig)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-[#FFF6E0] border border-[#E8C36A]/35 transition cursor-pointer"
              >
                <Sliders size={13} className="text-[#E8C36A]" />
                <span>Opciones</span>
                {showConfig ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              </button>

              <button
                type="button"
                onClick={handleCopyText}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-[#FFF6E0] border border-[#E8C36A]/35 transition cursor-pointer"
                title="Copiar texto litúrgico del día"
              >
                {copied ? <Check size={13} className="text-emerald-300" /> : <Copy size={13} className="text-[#E8C36A]" />}
                <span>{copied ? 'Copiado' : 'Copiar'}</span>
              </button>
            </div>
          </div>

          {/* Opciones limpias y 100% locales (sin llamadas rotas a backend) */}
          {showConfig && (
            <div className="mt-5 pt-4 border-t border-[#E8C36A]/30 rounded-xl bg-[#FAF6EC] text-[#2D2926] p-4 sm:p-5 animate-in fade-in duration-200 font-sans">
              <h4 className="text-[10px] font-cinzel font-bold uppercase tracking-[0.2em] text-[#800020] mb-3">
                Personalizar Celebración
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 text-xs">
                <label className="flex items-center gap-2 text-[#333] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeMoniciones}
                    onChange={(e) => setIncludeMoniciones(e.target.checked)}
                    className="accent-[#800020]"
                  />
                  <span>Moniciones</span>
                </label>
                <label className="flex items-center gap-2 text-[#333] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeGloria}
                    onChange={(e) => setIncludeGloria(e.target.checked)}
                    className="accent-[#800020]"
                  />
                  <span>Gloria</span>
                </label>
                <label className="flex items-center gap-2 text-[#333] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeCredo}
                    onChange={(e) => setIncludeCredo(e.target.checked)}
                    className="accent-[#800020]"
                  />
                  <span>Credo</span>
                </label>
                <label className="flex items-center gap-2 text-[#333] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeOracionFieles}
                    onChange={(e) => setIncludeOracionFieles(e.target.checked)}
                    className="accent-[#800020]"
                  />
                  <span>Oración Fieles</span>
                </label>
                <label className="flex items-center gap-2 text-[#333] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeHomilia}
                    onChange={(e) => setIncludeHomilia(e.target.checked)}
                    className="accent-[#800020]"
                  />
                  <span>Reflexión</span>
                </label>
                <label className="flex items-center gap-2 text-[#333] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showInlineChants}
                    onChange={(e) => setShowInlineChants(e.target.checked)}
                    className="accent-[#800020]"
                  />
                  <span>Cantos en Misa</span>
                </label>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* PESTAÑA 4: CANTOS DEL DÍA (Programa Musical Completo y Limpio para el Coro) */}
      {activeTab === 'cantos' && (
        <div className="lux-codex-card rounded-2xl p-5 sm:p-8 space-y-5 max-w-4xl mx-auto font-sans animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D9D1C3] pb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#800020] text-[#F9F7F2] flex items-center justify-center shadow-xs">
                <Music size={16} />
              </div>
              <div>
                <h3 className="font-serif font-bold text-[#2D2926] text-lg">
                  Guión de Música y Cantos Litúrgicos
                </h3>
                <p className="text-xs text-[#666]">
                  Selección canónica propia para este día ({day.tiempo_liturgico} — {day.color})
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onOpenImpresor}
                className="flex items-center gap-1.5 px-3 py-1 bg-[#F9F7F2] hover:bg-[#EAE5DC] text-[#2D2926] text-xs font-semibold rounded-sm border border-[#D9D1C3] transition"
              >
                <Printer size={12} />
                <span>Imprimir Coro</span>
              </button>
            </div>
          </div>

          {/* Song Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
            {musicMomentsList.map((m) => {
              const cantoTitulo = currentCantos[m.key];
              if (!cantoTitulo && m.key === 'gloria') return null;

              return (
                <div 
                  key={m.key}
                  className="bg-[#FDFBF7] p-3.5 rounded-sm border border-[#D9D1C3] hover:border-[#800020]/40 transition space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[#800020] uppercase tracking-wider">
                        {m.label}
                      </span>
                      <span className="text-[9px] text-[#777] bg-[#EAE5DC] px-1.5 py-0.2 rounded-xs">
                        {m.badge}
                      </span>
                    </div>

                    <p className="font-serif font-bold text-sm text-[#2D2926] line-clamp-1">
                      {cantoTitulo || 'No asignado'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-[#EAE5DC] text-xs">
                    {cantoTitulo ? (
                      <button
                        onClick={() => handleOpenCantoByName(cantoTitulo)}
                        className="text-[#800020] hover:underline font-bold text-[11px] flex items-center gap-1"
                      >
                        <BookOpen size={12} />
                        <span>Acordes & Letra</span>
                      </button>
                    ) : (
                      <span className="text-[11px] text-[#999] italic">Omitido en la rúbrica</span>
                    )}

                    <button
                      onClick={() => setChangingMomento(m.key)}
                      className="text-[#666] hover:text-[#2D2926] text-[11px] flex items-center gap-1 hover:underline"
                      title="Cambiar este canto por otro del cantoral"
                    >
                      <RefreshCw size={11} />
                      <span>Cambiar</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PESTAÑA 3: ORACIONES DEL ALTAR (Vista limpia exclusiva para Sede / Altar) */}
      {activeTab === 'altar' && (
        <div className="lux-codex-card rounded-2xl p-6 sm:p-12 md:p-14 max-w-4xl mx-auto animate-in fade-in duration-200">
          <div className="missal-reading-column missal-prose space-y-8">
            <ArabesqueDivider label="Oraciones Propias del Altar" color={day.color} vigilia={isVigiliaMode} />

            {day.antifona_entrada && (
              <div className="missal-surface p-5 rounded-sm border-l-2 border-l-[#9E1B1B] space-y-1.5">
                <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
                  Antífona de Entrada
                </span>
                <p className="font-serif italic text-[19px] text-[#1A1A1A] leading-relaxed">{day.antifona_entrada}</p>
              </div>
            )}

            {day.oracion_colecta && (
              <div className="space-y-3 pt-2">
                <span className="missal-small-caps text-sm font-semibold text-[#9E1B1B] block">
                  Oración Colecta
                </span>
                <p className="priest-voice">Oremos.</p>
                <MissalParagraph
                  text={day.oracion_colecta}
                  className="priest-voice missal-prose"
                />
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
              </div>
            )}

            {day.oracion_fieles && day.oracion_fieles.length > 0 && (
              <>
                <MissalDivider symbol="❖" vigilia={isVigiliaMode} />
                <div className="space-y-3">
                  <span className="missal-small-caps text-sm font-semibold text-[#9E1B1B] block">
                    Oración Universal (Peticiones)
                  </span>
                  <ol className="list-decimal pl-5 space-y-2.5 text-[18px] leading-relaxed">
                    {day.oracion_fieles.map((pet, idx) => (
                      <li key={idx}>{pet}</li>
                    ))}
                  </ol>
                </div>
              </>
            )}

            {day.oracion_ofrendas && (
              <>
                <MissalDivider symbol="✠" vigilia={isVigiliaMode} />
                <div className="space-y-3">
                  <span className="missal-small-caps text-sm font-semibold text-[#9E1B1B] block">
                    Oración sobre las Ofrendas
                  </span>
                  <MissalParagraph
                    text={day.oracion_ofrendas}
                    className="priest-voice missal-prose"
                  />
                  <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
                </div>
              </>
            )}

            {day.prefacio?.titulo && (
              <div className="missal-surface rounded-sm p-5 border-l-2 border-l-[#B89758] space-y-2">
                <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
                  Prefacio Indicado
                </span>
                <p className="font-serif font-semibold text-[18px]">{day.prefacio.titulo}</p>
                {day.prefacio.texto && day.prefacio.texto.length > 90 && (
                  <p className="font-serif text-[17px] leading-relaxed text-[#1A1A1A] whitespace-pre-line pt-1">
                    {day.prefacio.texto}
                  </p>
                )}
              </div>
            )}

            {day.antifona_comunion && (
              <div className="missal-surface p-5 rounded-sm border-l-2 border-l-[#9E1B1B] space-y-1.5">
                <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
                  Antífona de la Comunión
                </span>
                <p className="font-serif italic text-[19px] text-[#1A1A1A] leading-relaxed">{day.antifona_comunion}</p>
              </div>
            )}

            {day.oracion_comunion && (
              <>
                <MissalDivider symbol="❖" vigilia={isVigiliaMode} />
                <div className="space-y-3">
                  <span className="missal-small-caps text-sm font-semibold text-[#9E1B1B] block">
                    Oración después de la Comunión
                  </span>
                  <p className="priest-voice">Oremos.</p>
                  <MissalParagraph
                    text={day.oracion_comunion}
                    className="priest-voice missal-prose"
                  />
                  <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* PESTAÑAS 1 Y 2: MISA COMPLETA / SOLO PALABRA — Proporciones de Misal Impreso (max-width: 720px) */}
      {(activeTab === 'completa' || activeTab === 'palabra') && (
      <div className="lux-codex-card rounded-2xl p-6 sm:p-12 md:p-14 max-w-4xl mx-auto">
        <div className="missal-reading-column missal-prose space-y-12">
        
        {/* I. RITOS INICIALES (oculto en pestaña Solo Palabra) */}
        <section id="ritos-iniciales" className={`space-y-6 ${activeTab === 'palabra' ? 'hidden' : ''}`}>
          <div className="space-y-1">
            <ArabesqueDivider label="I. Ritos Iniciales" color={day.color} vigilia={isVigiliaMode} />
            <div className="text-right">
              <span className="rubric text-xs font-sans uppercase tracking-widest font-semibold">De pie</span>
            </div>
          </div>

          {/* Canto de Entrada (solo si el usuario activa "Cantos en Misa") */}
          {showInlineChants && currentCantos.entrada && (
            <InlineCantoCard
              momentoLabel="Canto de Entrada"
              cantoTitle={currentCantos.entrada}
              momentoKey="entrada"
              onOpenModal={setSelectedCantoModal}
              onChangeCanto={setChangingMomento}
              defaultExpanded={true}
            />
          )}

          {/* Antífona de Entrada */}
          {day.antifona_entrada && (
            <div className="missal-surface p-5 rounded-sm border-l-2 border-l-[#9E1B1B] space-y-1.5">
              <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
                Antífona de Entrada
              </span>
              <p className="text-[#1A1A1A] italic font-serif text-[18.5px] leading-relaxed">
                {day.antifona_entrada}
              </p>
            </div>
          )}

          {/* Saludo */}
          <div className="space-y-2">
            <div className="rubric">El sacerdote, de pie en la sede, se santigua junto con toda la asamblea diciendo:</div>
            <p className="priest-voice">
              <strong className="text-[#9E1B1B]">✠</strong> En el nombre del Padre, y del Hijo, y del Espíritu Santo.
            </p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5">℟.</span>Amén.
            </p>
            <p className="priest-voice pt-1">
              La gracia de nuestro Señor Jesucristo, el amor del Padre y la comunión del Espíritu Santo estén con todos ustedes.
            </p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5">℟.</span>Y con tu espíritu.
            </p>
          </div>

          {/* Monición de Entrada */}
          {includeMoniciones && day.monicion_entrada && (
            <div className="bg-[#F0EDE6] p-4 rounded-sm border-l-2 border-[#2D2926] space-y-1">
              <span className="font-sans text-[10px] font-bold text-[#555] uppercase tracking-[0.2em] block">
                Monición de Entrada (Guía)
              </span>
              <p className="text-[#333] text-base font-serif italic leading-relaxed">
                {day.monicion_entrada}
              </p>
            </div>
          )}

          {/* Acto Penitencial */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="h-[1px] w-4 bg-[#D9D1C3]"></span>
              <span className="font-sans text-[11px] font-bold text-[#2D2926] uppercase tracking-[0.2em]">
                Acto Penitencial
              </span>
            </div>
            <div className="rubric">El sacerdote invita a los fieles al arrepentimiento:</div>
            <p className="priest-voice">
              Hermanos: Para celebrar dignamente estos sagrados misterios, reconozcamos nuestros pecados.
            </p>
            <div className="rubric pl-4">Se hace una breve pausa en silencio.</div>
            <p className="assembly-response pl-4 text-base leading-relaxed bg-[#F5F2EB] p-4 rounded-sm border border-[#D9D1C3]">
              Yo confieso ante Dios todopoderoso y ante ustedes, hermanos, que he pecado mucho de pensamiento, palabra, obra y omisión. Por mi culpa, por mi culpa, por mi gran culpa. Por eso ruego a santa María, siempre Virgen, a los ángeles, a los santos y a ustedes, hermanos, que intercedan por mí ante Dios, nuestro Señor.
            </p>
            <p className="priest-voice">
              Dios todopoderoso tenga misericordia de nosotros, perdone nuestros pecados y nos lleve a la vida eterna.
            </p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5">℟.</span>Amén.
            </p>

            {/* Canto de Kyrie / Piedad */}
            {showInlineChants && currentCantos.kyrie && (
              <InlineCantoCard
                momentoLabel="Canto Penitencial / Kyrie"
                cantoTitle={currentCantos.kyrie}
                momentoKey="kyrie"
                onOpenModal={setSelectedCantoModal}
                onChangeCanto={setChangingMomento}
                defaultExpanded={true}
              />
            )}

            <div className="pt-2 text-[17.5px] space-y-1">
              <p className="priest-voice">Señor, ten piedad. <span className="assembly-response"><span className="rubric mx-1.5">℟.</span>Señor, ten piedad.</span></p>
              <p className="priest-voice">Cristo, ten piedad. <span className="assembly-response"><span className="rubric mx-1.5">℟.</span>Cristo, ten piedad.</span></p>
              <p className="priest-voice">Señor, ten piedad. <span className="assembly-response"><span className="rubric mx-1.5">℟.</span>Señor, ten piedad.</span></p>
            </div>
          </div>

          {/* Rúbrica Pedagógica y Conmutador del Himno de Gloria (IGMR 53) */}
          <div className="bg-[#FAF8F5] p-5 sm:p-6 rounded-md border-2 border-[#D9D1C3] space-y-4 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D9D1C3] pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-sans text-[11px] font-bold text-[#800020] uppercase tracking-[0.2em]">
                    Himno de Gloria
                  </span>
                  {isGloriaCanonical ? (
                    <span className="text-[10px] font-sans font-bold bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                      <span>✨ Rúbrica Oficial (IGMR 53):</span> <strong>Hoy SÍ se canta</strong> (Domingo / Solemnidad / Fiesta)
                    </span>
                  ) : (
                    <span className="text-[10px] font-sans font-medium bg-stone-200 text-stone-700 border border-stone-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <span>ℹ️ Rúbrica Oficial (IGMR 53):</span> <strong>Hoy se omite</strong> (Feria / Tiempo penitencial)
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#666] font-sans">
                  {isGloriaCanonical 
                    ? 'El Gloria es un antiquísimo himno con el que la Iglesia glorifica a Dios Padre y al Cordero.' 
                    : 'Se omite en las ferias del Tiempo Ordinario y en los tiempos penitenciales de Adviento y Cuaresma.'}
                </p>
              </div>

              {/* Botón sobrio estilo Misal Romano */}
              <button
                type="button"
                onClick={() => setIncludeGloria(!includeGloria)}
                className={`btn-missal px-3.5 py-1.5 rounded-sm text-xs self-start sm:self-auto shrink-0 ${
                  includeGloria ? 'btn-missal-active' : ''
                }`}
              >
                {includeGloria ? '✓ Gloria Incluido' : '+ Incluir Gloria'}
              </button>
            </div>

            {includeGloria ? (
              <div className="space-y-4 animate-in fade-in duration-200">
                {/* Versión Musical con Acordes */}
                {showInlineChants && currentCantos.gloria && (
                  <InlineCantoCard
                    momentoLabel="Gloria Musical"
                    cantoTitle={currentCantos.gloria}
                    momentoKey="gloria"
                    onOpenModal={setSelectedCantoModal}
                    onChangeCanto={setChangingMomento}
                    defaultExpanded={true}
                  />
                )}

                {/* Texto Litúrgico Oficial */}
                <div className="bg-white p-5 rounded-md border border-[#D9D1C3] shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs font-sans border-b border-[#EAE5DC] pb-2">
                    <span className="font-bold text-[#800020] uppercase tracking-wider text-[10px]">
                      Texto Oficial del Misal Romano
                    </span>
                    <span className="rubric font-medium">De pie • Se canta o se recita</span>
                  </div>
                  <p className="text-[#2D2926] text-base sm:text-[17px] leading-relaxed whitespace-pre-line font-serif">
                    {`Gloria a Dios en el cielo, y en la tierra paz a los hombres que ama el Señor. Por tu inmensa gloria te alabamos, te bendecimos, te adoramos, te glorificamos, te damos gracias, Señor Dios, Rey celestial, Dios Padre todopoderoso. Señor, Hijo único, Jesucristo; Señor Dios, Cordero de Dios, Hijo del Padre; tú que quitas el pecado del mundo, ten piedad de nosotros; tú que quitas el pecado del mundo, atiende nuestra súplica; tú que estás sentado a la derecha del Padre, ten piedad de nosotros; porque sólo tú eres Santo, sólo tú Señor, sólo tú Altísimo, Jesucristo, con el Espíritu Santo en la gloria de Dios Padre. Amén.`}
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-3 bg-[#EAE5DC]/60 rounded text-xs font-sans text-[#555] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span>
                  {isGloriaCanonical 
                    ? '⚠ El Gloria ha sido omitido manualmente por decisión pastoral para esta celebración.' 
                    : 'El Gloria no forma parte del formulario de hoy. Si celebra una misa festiva o votiva especial, puede agregarlo.'}
                </span>
                <button 
                  onClick={() => setIncludeGloria(true)}
                  className="text-[#800020] font-bold hover:underline self-start sm:self-auto shrink-0"
                >
                  Activar Gloria →
                </button>
              </div>
            )}
          </div>

          {/* Oración Colecta — Capitular roja de 3 líneas estilo Misal Romano Mexicano */}
          {day.oracion_colecta && (
            <div className="space-y-3 pt-2">
              <MissalDivider symbol="❖" label="Oración Colecta" vigilia={isVigiliaMode} />
              <p className="priest-voice">Oremos.</p>
              <div className="rubric">Y todos oran en silencio durante unos momentos.</div>
              <MissalParagraph
                text={day.oracion_colecta}
                className="priest-voice missal-prose"
              />
              <p className="assembly-response pl-4">
                <span className="rubric mr-1.5">℟.</span>Amén.
              </p>
            </div>
          )}
        </section>

        {/* II. LITURGIA DE LA PALABRA */}
        <section id="liturgia-palabra" className="space-y-8 pt-4">
          <div className="space-y-1">
            <ArabesqueDivider label="II. Liturgia de la Palabra" color={day.color} vigilia={isVigiliaMode} />
            <div className="text-right">
              <span className="rubric text-xs font-sans uppercase tracking-widest font-semibold">Sentados</span>
            </div>
          </div>

          {/* 1ra Lectura */}
          {p.primera_lectura && (
            <div className="space-y-3">
              {includeMoniciones && p.primera_lectura.monicion && (
                <div className="bg-[#F0EDE6] p-3 rounded-sm border-l-2 border-[#800020] text-xs font-sans text-[#555]">
                  <span className="font-bold text-[#800020] uppercase tracking-wider block text-[10px] mb-0.5">Monición:</span>
                  {p.primera_lectura.monicion}
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h3 className="missal-small-caps text-base sm:text-lg font-semibold text-[#9E1B1B]">
                    Primera Lectura
                  </h3>
                  <span className="rubric text-[14px]">
                    {extractCleanCitation(p.primera_lectura.cita)}
                  </span>
                </div>
                <p className="font-serif italic font-semibold text-[#9E1B1B] text-[17.5px] mb-3">
                  {getLectionaryIntroduction(p.primera_lectura.cita, 'primera')}
                </p>
              </div>

              <MissalParagraph
                text={cleanReadingText(p.primera_lectura.texto)}
                className="missal-prose whitespace-pre-line"
              />

              <div className="pt-2">
                <p className="priest-voice text-[17px]">Palabra de Dios.</p>
                <p className="assembly-response pl-4 text-[17px]">
                  <span className="rubric mr-1.5">℟.</span>Te alabamos, Señor.
                </p>
              </div>
            </div>
          )}

          {/* Salmo Responsorial */}
          {p.salmo_responsorial && (
            <div className="missal-surface p-6 rounded-sm space-y-3.5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="missal-small-caps text-sm font-semibold text-[#9E1B1B] block">
                    Salmo Responsorial
                  </span>
                  <p className="rubric text-[13px]">{p.salmo_responsorial.cita}</p>
                </div>
                {currentCantos.salmo && (
                  <button
                    type="button"
                    onClick={() => handleOpenCantoByName(currentCantos.salmo!)}
                    className="btn-missal px-3 py-1 rounded-sm text-xs"
                  >
                    <Music size={12} />
                    <span>Salmodia</span>
                  </button>
                )}
              </div>

              <div className="p-3.5 bg-[#FAF8F5] border-l-2 border-l-[#9E1B1B] border border-[#E0D8CC] rounded-sm text-[#1A1A1A] font-serif font-semibold text-[18.5px] leading-snug">
                <span className="rubric font-normal mr-2">℟.</span>
                {p.salmo_responsorial.respuesta}
              </div>

              <div className="text-[#1A1A1A] text-[18px] whitespace-pre-line leading-[1.72] pl-2 font-serif">
                {p.salmo_responsorial.texto}
              </div>
            </div>
          )}

          {/* 2da Lectura */}
          {p.segunda_lectura && (
            <div className="space-y-3 pt-2">
              {includeMoniciones && p.segunda_lectura.monicion && (
                <div className="bg-[#F0EDE6] p-3 rounded-sm border-l-2 border-[#800020] text-xs font-sans text-[#555]">
                  <span className="font-bold text-[#800020] uppercase tracking-wider block text-[10px] mb-0.5">Monición:</span>
                  {p.segunda_lectura.monicion}
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h3 className="missal-small-caps text-base sm:text-lg font-semibold text-[#9E1B1B]">
                    Segunda Lectura
                  </h3>
                  <span className="rubric text-[14px]">
                    {extractCleanCitation(p.segunda_lectura.cita)}
                  </span>
                </div>
                <p className="font-serif italic font-semibold text-[#9E1B1B] text-[17.5px] mb-3">
                  {getLectionaryIntroduction(p.segunda_lectura.cita, 'segunda')}
                </p>
              </div>

              <MissalParagraph
                text={cleanReadingText(p.segunda_lectura.texto)}
                className="missal-prose whitespace-pre-line"
              />

              <div className="pt-2">
                <p className="priest-voice text-[17px]">Palabra de Dios.</p>
                <p className="assembly-response pl-4 text-[17px]">
                  <span className="rubric mr-1.5">℟.</span>Te alabamos, Señor.
                </p>
              </div>
            </div>
          )}

          {/* Aclamación antes del Evangelio — Tinta negra para la Escritura, rojo solo en rúbricas y ℟. */}
          {(() => {
            const isLent = day.tiempo_liturgico === 'Cuaresma' || day.tiempo_liturgico === 'Semana Santa';
            const acl = parseGospelAcclamation(p.aclamacion_evangelio?.texto, isLent);
            return (
              <div className="space-y-2.5 pt-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
                      Aclamación antes del Evangelio
                    </span>
                    {p.aclamacion_evangelio?.cita && (
                      <span className="rubric text-[13px]">{p.aclamacion_evangelio.cita}</span>
                    )}
                  </div>
                  <span className="rubric text-sm">De pie</span>
                </div>

                {showInlineChants && currentCantos.aleluya && (
                  <InlineCantoCard
                    momentoLabel={isLent ? 'Aclamación Cuaresmal' : 'Aclamación / Aleluya'}
                    cantoTitle={currentCantos.aleluya}
                    momentoKey="aleluya"
                    onOpenModal={setSelectedCantoModal}
                    onChangeCanto={setChangingMomento}
                    defaultExpanded={true}
                  />
                )}

                <div className="space-y-1.5 pl-1 font-serif text-[18px] leading-relaxed text-[#1A1A1A]">
                  <p className="assembly-response">
                    <span className="rubric font-normal mr-1.5">℟.</span>
                    {acl.refrainOpen}
                  </p>
                  {acl.verse && (
                    <p className="priest-voice pl-4">{acl.verse}</p>
                  )}
                  {acl.verse && (
                    <p className="assembly-response">
                      <span className="rubric font-normal mr-1.5">℟.</span>
                      {acl.refrainClose}
                    </p>
                  )}
                </div>
              </div>
            );
          })()}

          {/* Santo Evangelio — Fórmula única del Misal Romano Mexicano (sin triple repetición) */}
          {p.evangelio && (
            <div className="lux-gospel-frame space-y-4 p-5 sm:p-8 rounded-xl">
              {includeMoniciones && p.evangelio.monicion && (
                <div className="bg-[#FAF8F5] p-3 rounded-sm border border-[#E0D8CC] text-xs font-sans text-[#555]">
                  <span className="font-bold text-[#9E1B1B] uppercase tracking-wider block text-[10px] mb-0.5">Monición al Evangelio:</span>
                  {p.evangelio.monicion}
                </div>
              )}

              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
                <div className="flex items-center gap-2.5">
                  <span className="text-[#9E1B1B] text-base leading-none">✠</span>
                  <h3 className="missal-small-caps text-lg sm:text-xl font-semibold text-[#9E1B1B]">
                    Santo Evangelio
                  </h3>
                </div>
                <span className="rubric text-[15px]">
                  {extractCleanCitation(p.evangelio.cita)}
                </span>
              </div>

              <div className="missal-surface space-y-1.5 text-[17.5px] p-4 rounded-sm">
                <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>El Señor esté con ustedes.</p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Y con tu espíritu.</p>
                <p className="priest-voice font-semibold pt-1">
                  <strong className="text-[#9E1B1B] mr-1">✠</strong>
                  Del santo Evangelio según {getGospelEvangelistName(p.evangelio.cita)}.
                </p>
                <div className="rubric pl-4 text-[14px]">
                  Mientras dice estas palabras, hace la señal de la cruz sobre el libro, y después sobre su frente, boca y pecho; el pueblo hace lo mismo.
                </div>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Gloria a ti, Señor.</p>
              </div>

              <IlluminatedParagraph
                text={cleanReadingText(p.evangelio.texto)}
                color={day.color}
                accentOverride="crimson"
                className="missal-prose whitespace-pre-line font-normal pt-2"
              />

              <div className="pt-2">
                <p className="priest-voice text-[17.5px]">Palabra del Señor.</p>
                <p className="assembly-response pl-4 text-[17.5px]">
                  <span className="rubric mr-1.5">℟.</span>Gloria a ti, Señor Jesús.
                </p>
              </div>
              <MissalDivider symbol="❦" vigilia={isVigiliaMode} />
            </div>
          )}

          {/* Homilía / Subsidio Patrístico */}
          {includeHomilia && day.reflexion_homiletica && (
            <div className="bg-[#F0EDE6] p-6 rounded-sm border border-[#D9D1C3] space-y-2 relative">
              <span className="absolute -top-3 left-6 bg-[#F0EDE6] px-2 text-[20px] font-serif italic text-[#800020] border border-[#D9D1C3]">
                &ldquo;
              </span>
              <div className="flex items-center justify-between border-b border-[#D9D1C3] pb-2">
                <span className="font-sans text-[10px] font-bold text-[#2D2926] uppercase tracking-[0.2em]">
                  Homilía & Subsidio Patrístico
                </span>
                <span className="rubric text-xs font-sans">Sentados</span>
              </div>
              <div className="text-[#333] text-[16px] leading-relaxed whitespace-pre-line font-serif italic pt-1">
                {Array.isArray(day.reflexion_homiletica) 
                  ? day.reflexion_homiletica.join('\n\n') 
                  : day.reflexion_homiletica}
              </div>
            </div>
          )}

          {/* Rúbrica Pedagógica y Conmutador de la Profesión de Fe / Credo (IGMR 68) */}
          <div className="bg-[#FAF8F5] p-5 sm:p-6 rounded-md border-2 border-[#D9D1C3] space-y-4 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D9D1C3] pb-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-sans text-[11px] font-bold text-[#800020] uppercase tracking-[0.2em]">
                    Profesión de Fe (Credo)
                  </span>
                  {isCredoCanonical ? (
                    <span className="text-[10px] font-sans font-bold bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                      <span>✨ Rúbrica Oficial (IGMR 68):</span> <strong>Hoy SÍ se proclama</strong> (Precepto dominical / Solemnidad)
                    </span>
                  ) : (
                    <span className="text-[10px] font-sans font-medium bg-stone-200 text-stone-700 border border-stone-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <span>ℹ️ Rúbrica Oficial (IGMR 68):</span> <strong>Hoy se omite</strong> (Feria / Memoria ordinaria)
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#666] font-sans">
                  {isCredoCanonical
                    ? 'El Símbolo de la fe responde a la Palabra de Dios proclamada y es obligatorio en domingos y solemnidades.'
                    : 'En las ferias, memorias y fiestas de entre semana, la liturgia omite la recitación del Credo.'}
                </p>
              </div>

              {/* Botón sobrio estilo Misal Romano */}
              <button
                type="button"
                onClick={() => setIncludeCredo(!includeCredo)}
                className={`btn-missal px-3.5 py-1.5 rounded-sm text-xs self-start sm:self-auto shrink-0 ${
                  includeCredo ? 'btn-missal-active' : ''
                }`}
              >
                {includeCredo ? '✓ Credo Incluido' : '+ Incluir Credo'}
              </button>
            </div>

            {includeCredo ? (
              <div className="space-y-4 animate-in fade-in duration-200">
                {/* Selector de Fórmula de Credo */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-sans bg-[#F0EDE6] p-2.5 rounded-md border border-[#D9D1C3]">
                  <span className="font-bold text-[#800020] text-[11px] uppercase tracking-wider">Fórmula Oficial:</span>
                  <button
                    onClick={() => setCredoFormula('niceno')}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                      credoFormula === 'niceno'
                        ? 'bg-[#800020] text-white font-bold shadow-2xs'
                        : 'bg-white text-[#444] hover:text-[#800020] border border-[#D9D1C3]'
                    }`}
                  >
                    Símbolo Niceno-Constantinopolitano (Largo)
                  </button>
                  <button
                    onClick={() => setCredoFormula('apostoles')}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                      credoFormula === 'apostoles'
                        ? 'bg-[#800020] text-white font-bold shadow-2xs'
                        : 'bg-white text-[#444] hover:text-[#800020] border border-[#D9D1C3]'
                    }`}
                  >
                    Símbolo de los Apóstoles (Breve)
                  </button>
                </div>

                {/* Texto del Credo */}
                <div className="bg-white p-5 sm:p-6 rounded-md border border-[#D9D1C3] shadow-xs space-y-2">
                  <div className="flex items-center justify-between text-xs font-sans border-b border-[#EAE5DC] pb-2">
                    <span className="font-bold text-[#800020] uppercase tracking-wider text-[10px]">
                      {credoFormula === 'niceno' ? 'Símbolo Niceno-Constantinopolitano' : 'Símbolo de los Apóstoles'}
                    </span>
                    <span className="rubric font-medium">De pie</span>
                  </div>
                  <p className="text-[#2D2926] text-base sm:text-[17px] leading-relaxed whitespace-pre-line font-serif">
                    {credoFormula === 'niceno' ? CREDO_NICENO : CREDO_APOSTOLES}
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-3 bg-[#EAE5DC]/60 rounded text-xs font-sans text-[#555] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span>
                  {isCredoCanonical 
                    ? '⚠ El Credo ha sido omitido manualmente por decisión pastoral para esta celebración.' 
                    : 'El Credo no forma parte del formulario de hoy. Puede agregarlo si la asamblea lo requiere.'}
                </span>
                <button 
                  onClick={() => setIncludeCredo(true)}
                  className="text-[#800020] font-bold hover:underline self-start sm:self-auto shrink-0"
                >
                  Activar Credo →
                </button>
              </div>
            )}
          </div>

          {/* Oración Universal de los Fieles */}
          {includeOracionFieles && day.oracion_fieles && day.oracion_fieles.length > 0 && (
            <div className="space-y-3 bg-[#F0EDE6] p-6 rounded-sm border border-[#D9D1C3]">
              <div className="flex items-center justify-between border-b border-[#D9D1C3] pb-2">
                <span className="font-sans text-[11px] font-bold text-[#800020] uppercase tracking-[0.2em]">
                  Oración Universal de los Fieles
                </span>
                <span className="rubric text-xs font-sans">De pie</span>
              </div>
              <p className="priest-voice text-base">
                Oremos, hermanos, a Dios Padre todopoderoso, y presentémosle nuestras súplicas con un solo corazón:
              </p>
              <div className="space-y-2.5 text-[16px] pl-2">
                {day.oracion_fieles.map((pet, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#800020] font-bold text-xs mt-1">❖</span>
                    <div>
                      <p className="text-[#1A1A1A]">{pet}</p>
                      <p className="text-[15.5px] assembly-response mt-0.5">
                        <span className="rubric mr-1.5">℟.</span>Te rogamos, óyenos.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="priest-voice text-base pt-2">
                Escucha, Padre, las oraciones de tu pueblo y concédenos lo que con fe te hemos pedido. Por Jesucristo, nuestro Señor.
              </p>
              <p className="assembly-response pl-4">
                <span className="rubric font-sans">R.</span> Amén.
              </p>
            </div>
          )}
        </section>

        {/* III. LITURGIA EUCARÍSTICA (oculto en pestaña Solo Palabra) */}
        <section id="liturgia-eucaristica" className={`space-y-8 pt-4 ${activeTab === 'palabra' ? 'hidden' : ''}`}>
          <div className="space-y-1">
            <ArabesqueDivider label="III. Liturgia Eucarística" color={day.color} vigilia={isVigiliaMode} />
            <div className="text-right">
              <span className="rubric text-xs font-sans uppercase tracking-widest font-semibold">Sentados</span>
            </div>
          </div>

          {/* Canto de Ofertorio (solo si el usuario activa "Cantos en Misa") */}
          {showInlineChants && currentCantos.ofertorio && (
            <InlineCantoCard
              momentoLabel="Canto de Ofertorio / Dones"
              cantoTitle={currentCantos.ofertorio}
              momentoKey="ofertorio"
              onOpenModal={setSelectedCantoModal}
              onChangeCanto={setChangingMomento}
              defaultExpanded={true}
            />
          )}

          {/* Presentación de Dones */}
          <div className="space-y-3">
            <p className="priest-voice">
              Bendito seas, Señor, Dios del universo, por este pan, fruto de la tierra y del trabajo del hombre, que recibimos de tu generosidad y ahora te presentamos; él será para nosotros pan de vida.
            </p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5">℟.</span>Bendito seas por siempre, Señor.
            </p>
            <p className="priest-voice pt-2">
              Bendito seas, Señor, Dios del universo, por este vino, fruto de la vid y del trabajo del hombre, que recibimos de tu generosidad y ahora te presentamos; él será para nosotros bebida de salvación.
            </p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5">℟.</span>Bendito seas por siempre, Señor.
            </p>
          </div>

          <div className="space-y-2 pt-2">
            <p className="priest-voice font-semibold">
              Oren, hermanos, para que este sacrificio, mío y de ustedes, sea agradable a Dios, Padre todopoderoso.
            </p>
            <p className="assembly-response pl-4">
              El Señor reciba de tus manos este sacrificio, para alabanza y gloria de su nombre, para nuestro bien y el de toda su santa Iglesia.
            </p>
          </div>

          {/* Oración sobre las Ofrendas */}
          {day.oracion_ofrendas && (
            <div className="space-y-3 pt-2">
              <MissalDivider symbol="❖" label="Oración sobre las Ofrendas" vigilia={isVigiliaMode} />
              <MissalParagraph text={day.oracion_ofrendas} className="priest-voice missal-prose" />
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
            </div>
          )}

          {/* Plegaria Eucarística */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between border-b border-[#D9D1C3] pb-2">
              <span className="font-sans text-[11px] font-bold text-[#800020] uppercase tracking-[0.2em]">
                Prefacio y Plegaria Eucarística
              </span>
              <span className="rubric text-xs font-sans">De pie</span>
            </div>

            <div className="space-y-1.5 text-[17.5px]">
              <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>El Señor esté con ustedes. <span className="assembly-response"><span className="rubric mx-1.5">℟.</span>Y con tu espíritu.</span></p>
              <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Levantemos el corazón. <span className="assembly-response"><span className="rubric mx-1.5">℟.</span>Lo tenemos levantado hacia el Señor.</span></p>
              <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Demos gracias al Señor, nuestro Dios. <span className="assembly-response"><span className="rubric mx-1.5">℟.</span>Es justo y necesario.</span></p>
            </div>

            {/* Santo */}
            <div className="bg-[#F0EDE6] p-4 sm:p-5 rounded-md border border-[#D9D1C3] text-[#2D2926] text-base leading-relaxed space-y-3">
              <div className="flex items-center justify-between border-b border-[#D9D1C3] pb-2">
                <span className="font-sans text-[10px] font-bold text-[#800020] uppercase tracking-[0.2em] block">Santo</span>
                <span className="rubric text-xs font-sans">De pie • Se canta o se recita</span>
              </div>

              {showInlineChants && currentCantos.santo && (
                <InlineCantoCard
                  momentoLabel="Santo Musical"
                  cantoTitle={currentCantos.santo}
                  momentoKey="santo"
                  onOpenModal={setSelectedCantoModal}
                  onChangeCanto={setChangingMomento}
                  defaultExpanded={true}
                />
              )}

              <p className="font-serif">
                Santo, Santo, Santo es el Señor, Dios del Universo. Llenos están el cielo y la tierra de tu gloria. Hosanna en el cielo. Bendito el que viene en el nombre del Señor. Hosanna en el cielo.
              </p>
            </div>

            {/* Palabras de la Consagración */}
            <div className="bg-[#F5F2EB] p-8 rounded-sm border-2 border-[#800020] space-y-4 text-center">
              <div className="rubric text-xs font-sans">El sacerdote pronuncia las palabras solemnes del Señor:</div>
              
              <div className="space-y-2">
                <p className="text-xl sm:text-2xl font-cinzel font-bold text-[#800020] tracking-wide">
                  TOMEN Y COMAN TODOS DE ÉL, PORQUE ESTO ES MI CUERPO, QUE SERÁ ENTREGADO POR USTEDES.
                </p>
              </div>

              <div className="h-[1px] w-16 bg-[#800020]/30 mx-auto my-3" />

              <div className="space-y-2">
                <p className="text-xl sm:text-2xl font-cinzel font-bold text-[#800020] tracking-wide">
                  TOMEN Y BEBAN TODOS DE ÉL, PORQUE ÉSTE ES EL CÁLIZ DE MI SANGRE, SANGRE DE LA ALIANZA NUEVA Y ETERNA, QUE SERÁ DERRAMADA POR USTEDES Y POR MUCHOS PARA EL PERDÓN DE LOS PECADOS. HAGAN ESTO EN CONMEMORACIÓN MÍA.
                </p>
              </div>
            </div>

            <div className="space-y-2 text-base">
              <p className="priest-voice">Éste es el Sacramento de nuestra fe.</p>
              <p className="assembly-response pl-4">
                Anunciamos tu muerte, proclamamos tu resurrección. ¡Ven, Señor Jesús!
              </p>
            </div>

            {/* Doxología */}
            <div className="space-y-2 pt-2">
              <p className="priest-voice font-bold text-lg">
                Por Cristo, con él y en él, a ti, Dios Padre omnipotente, en la unidad del Espíritu Santo, todo honor y toda gloria por los siglos de los siglos.
              </p>
              <p className="assembly-response pl-4 text-xl font-cinzel font-bold text-[#1A1A1A]">
                <span className="rubric font-normal text-base mr-1.5">℟.</span>¡AMÉN!
              </p>
            </div>
          </div>
        </section>

        {/* IV. RITO DE LA COMUNIÓN (oculto en pestaña Solo Palabra) */}
        <section id="rito-comunion" className={`space-y-6 pt-4 ${activeTab === 'palabra' ? 'hidden' : ''}`}>
          <div className="space-y-1">
            <ArabesqueDivider label="IV. Rito de la Comunión" color={day.color} vigilia={isVigiliaMode} />
            <div className="text-right">
              <span className="rubric text-xs font-sans uppercase tracking-widest font-semibold">De pie</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="priest-voice">
              Llenos de alegría por ser hijos de Dios, digamos confiadamente la oración que Cristo nos enseñó:
            </p>
            <p className="assembly-response pl-4 text-base leading-relaxed bg-[#F5F2EB] p-4 rounded-sm border border-[#D9D1C3]">
              Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu Reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal.
            </p>
          </div>

          {/* Rito de la Paz */}
          <div className="space-y-2">
            <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>La paz del Señor esté siempre con ustedes. <span className="assembly-response"><span className="rubric mx-1.5">℟.</span>Y con tu espíritu.</span></p>
            <p className="priest-voice">Dense fraternalmente la paz.</p>
          </div>

          {/* Cordero de Dios */}
          <div className="bg-[#F0EDE6] p-4 sm:p-5 rounded-md border border-[#D9D1C3] text-[#2D2926] text-base leading-relaxed space-y-2">
            <div className="flex items-center justify-between border-b border-[#D9D1C3] pb-2">
              <span className="font-sans text-[10px] font-bold text-[#800020] uppercase tracking-[0.2em]">Cordero de Dios (Agnus Dei)</span>
              <span className="rubric text-xs font-sans">De pie</span>
            </div>

            {showInlineChants && currentCantos.cordero && (
              <InlineCantoCard
                momentoLabel="Cordero de Dios Musical"
                cantoTitle={currentCantos.cordero}
                momentoKey="cordero"
                onOpenModal={setSelectedCantoModal}
                onChangeCanto={setChangingMomento}
                defaultExpanded={true}
              />
            )}

            <p>Cordero de Dios, que quitas el pecado del mundo, ten piedad de nosotros.</p>
            <p>Cordero de Dios, que quitas el pecado del mundo, ten piedad de nosotros.</p>
            <p>Cordero de Dios, que quitas el pecado del mundo, danos la paz.</p>
          </div>

          {/* Invitación */}
          <div className="space-y-2">
            <p className="priest-voice font-semibold">
              Éste es el Cordero de Dios, que quita el pecado del mundo. Dichosos los invitados a la cena del Señor.
            </p>
            <p className="assembly-response pl-4">
              Señor, no soy digno de que entres en mi casa, pero una palabra tuya bastará para sanarme.
            </p>
          </div>

          {/* Canto de Comunión Sugerido con Letra y Acordes */}
          {showInlineChants && currentCantos.comunion && (
            <InlineCantoCard
              momentoLabel="Canto de Comunión"
              cantoTitle={currentCantos.comunion}
              momentoKey="comunion"
              onOpenModal={setSelectedCantoModal}
              onChangeCanto={setChangingMomento}
              defaultExpanded={true}
            />
          )}

          {/* Antífona de Comunión */}
          {day.antifona_comunion && (
            <div className="bg-[#F0EDE6] p-4 rounded-sm border-l-2 border-[#800020] space-y-1">
              <span className="font-sans text-[10px] font-bold text-[#800020] uppercase tracking-[0.2em] block">
                Antífona de Comunión
              </span>
              <p className="text-[#2D2926] italic font-serif">{day.antifona_comunion}</p>
            </div>
          )}

          {/* Postcomunión */}
          {day.oracion_comunion && (
            <div className="space-y-3 pt-2">
              <MissalDivider symbol="❖" label="Oración después de la Comunión" vigilia={isVigiliaMode} />
              <p className="priest-voice">Oremos.</p>
              <MissalParagraph text={day.oracion_comunion} className="priest-voice missal-prose" />
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
            </div>
          )}
        </section>

        {/* V. RITOS DE CONCLUSIÓN (oculto en pestaña Solo Palabra) */}
        <section id="ritos-conclusion" className={`space-y-4 pt-4 ${activeTab === 'palabra' ? 'hidden' : ''}`}>
          <div className="space-y-1">
            <ArabesqueDivider label="V. Ritos de Conclusión" color={day.color} vigilia={isVigiliaMode} />
            <div className="text-right">
              <span className="rubric text-sm">De pie</span>
            </div>
          </div>

          <div className="space-y-2 text-[18px]">
            <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>El Señor esté con ustedes. <span className="assembly-response"><span className="rubric mx-1.5">℟.</span>Y con tu espíritu.</span></p>
            <p className="priest-voice">
              La bendición de Dios todopoderoso, <strong className="text-[#9E1B1B]">✠</strong> Padre, Hijo y Espíritu Santo, descienda sobre ustedes y permanezca para siempre.
            </p>
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
            
            <p className="priest-voice pt-2">Pueden ir en paz.</p>
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Demos gracias a Dios.</p>
          </div>

          {/* Canto de Salida / Mariano Integrado con Letra y Acordes */}
          {showInlineChants && (currentCantos.salida || currentCantos.mariano) && (
            <InlineCantoCard
              momentoLabel="Canto de Salida / Mariano"
              cantoTitle={currentCantos.salida || currentCantos.mariano}
              momentoKey="salida"
              onOpenModal={setSelectedCantoModal}
              onChangeCanto={setChangingMomento}
              defaultExpanded={true}
            />
          )}
        </section>

        </div>
      </div>
      )}

      {/* MODAL: VER ACORDES Y LETRA DEL CANTO */}
      {selectedCantoModal && (
        <div className="fixed inset-0 z-50 bg-[#2D2926]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] max-w-2xl w-full rounded-md border border-[#D9D1C3] shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto font-sans animate-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between border-b border-[#D9D1C3] pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-xs bg-[#800020]/10 text-[#800020] font-bold text-[10px] uppercase tracking-wider">
                    {selectedCantoModal.momento || 'Canto Litúrgico'}
                  </span>
                  <span className="text-xs text-[#666]">
                    {selectedCantoModal.tiempo}
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#2D2926]">
                  {selectedCantoModal.titulo}
                </h2>
                {selectedCantoModal.autor && (
                  <p className="text-xs text-[#555] italic">
                    Autor: {selectedCantoModal.autor}
                  </p>
                )}
              </div>

              <button
                onClick={() => setSelectedCantoModal(null)}
                className="p-1 rounded-sm text-[#777] hover:text-[#2D2926] hover:bg-[#EAE5DC] transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chords & Transposition Bar */}
            <div className="bg-[#F0EDE6] p-3.5 rounded-sm border border-[#D9D1C3] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#800020]">Tonalidad:</span>
                <span className="font-mono font-semibold text-[#2D2926]">
                  {selectedCantoModal.tonalidad || 'Re Mayor (D)'}
                </span>
                {transposeSemi !== 0 && (
                  <span className="text-[#800020] font-bold">
                    ({transposeSemi > 0 ? `+${transposeSemi}` : transposeSemi} semitonos)
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[#666]">Transportar:</span>
                <button
                  onClick={() => setTransposeSemi(prev => prev - 1)}
                  className="w-6 h-6 rounded-xs bg-[#FDFBF7] border border-[#D9D1C3] hover:bg-[#EAE5DC] font-bold text-center"
                >
                  -
                </button>
                <button
                  onClick={() => setTransposeSemi(prev => prev + 1)}
                  className="w-6 h-6 rounded-xs bg-[#FDFBF7] border border-[#D9D1C3] hover:bg-[#EAE5DC] font-bold text-center"
                >
                  +
                </button>
                {transposeSemi !== 0 && (
                  <button
                    onClick={() => setTransposeSemi(0)}
                    className="text-[10px] text-[#800020] underline ml-1"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Lyrics with Chords */}
            <div className="bg-[#FAF8F5] p-6 rounded-sm border border-[#D9D1C3] font-mono text-sm leading-relaxed whitespace-pre-line text-[#2D2926]">
              {selectedCantoModal.letra}
            </div>

            {/* Footer Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-[#D9D1C3]">
              <a
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                  selectedCantoModal.youtubeQuery || `${selectedCantoModal.titulo} canto catolico`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-sm text-xs font-bold bg-[#CC0000] text-white hover:bg-[#990000] transition w-full sm:w-auto justify-center"
              >
                <Play size={13} fill="currentColor" />
                <span>Escuchar en YouTube</span>
                <ExternalLink size={12} />
              </a>

              <button
                onClick={() => setSelectedCantoModal(null)}
                className="px-5 py-2 rounded-sm text-xs font-bold bg-[#2D2926] text-[#F9F7F2] hover:bg-[#1A1715] transition w-full sm:w-auto text-center"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: CAMBIAR CANTO */}
      {changingMomento && (
        <div className="fixed inset-0 z-50 bg-[#2D2926]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] max-w-xl w-full rounded-md border border-[#D9D1C3] shadow-2xl p-6 space-y-4 max-h-[85vh] flex flex-col font-sans animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-[#D9D1C3] pb-3">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#2D2926]">
                  Seleccionar Canto para: <span className="text-[#800020] capitalize">{changingMomento}</span>
                </h3>
                <p className="text-xs text-[#666]">
                  Elija un himno del cantoral litúrgico o busque por título
                </p>
              </div>
              <button
                onClick={() => setChangingMomento(null)}
                className="p-1 text-[#777] hover:text-[#2D2926]"
              >
                <X size={18} />
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-3 text-[#777]" />
              <input
                type="text"
                placeholder="Buscar canto por título, letra o autor..."
                value={musicSearchTerm}
                onChange={(e) => setMusicSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#F0EDE6] border border-[#D9D1C3] rounded-sm focus:outline-none focus:border-[#800020]"
              />
            </div>

            {/* Songs List */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {CANTICOS_LIST
                .filter(c => 
                  c.titulo.toLowerCase().includes(musicSearchTerm.toLowerCase()) ||
                  c.letra.toLowerCase().includes(musicSearchTerm.toLowerCase()) ||
                  (c.autor && c.autor.toLowerCase().includes(musicSearchTerm.toLowerCase()))
                )
                .map((c) => (
                  <div
                    key={c.id}
                    className="p-3 bg-[#F5F2EB] hover:bg-[#EAE5DC] border border-[#D9D1C3] rounded-sm transition flex items-center justify-between gap-3 cursor-pointer"
                    onClick={() => handleUpdateCantoForMomento(changingMomento, c.titulo)}
                  >
                    <div>
                      <p className="font-serif font-bold text-sm text-[#2D2926]">{c.titulo}</p>
                      <p className="text-[11px] text-[#666]">
                        {c.momento} • {c.tonalidad} {c.autor ? `• ${c.autor}` : ''}
                      </p>
                    </div>

                    <button className="px-2.5 py-1 bg-[#800020] text-[#F9F7F2] text-xs font-bold rounded-xs shrink-0">
                      Elegir
                    </button>
                  </div>
                ))}
            </div>

            <div className="pt-2 border-t border-[#D9D1C3] flex justify-end">
              <button
                onClick={() => setChangingMomento(null)}
                className="px-4 py-1.5 text-xs text-[#555] hover:text-[#2D2926]"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
