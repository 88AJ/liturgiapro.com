import React, { useState, useEffect, useMemo } from 'react';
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
import {
  CANTICOS_ESTACIONALES,
  detectSeasonFromLiturgicalTime,
  matchCantoSeason,
} from '../../data/cantoralEstacionalData';
import { CANTICOS_ENGLISH } from '../../data/cantoralEnglishData';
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
  ArabesqueDivider,
  MissalDivider,
  MissalParagraph,
} from '../sacred/SacredOrnaments';
import { IlluminatedMissalFrame } from '../sacred/IlluminatedMissalFrame';
import { EucharisticPrayerRenderer } from '../sacred/EucharisticPrayerRenderer';
import { MisaEnglishBody } from './MisaEnglishBody';
import { SubsidioSolemneView } from './SubsidioSolemneView';
import { CanonKey, CANON_SELECTOR_LIST, PLEGARIA_EUCARISTICA_DATA } from '../../data/plegariasEucaristicas';
import { getProperEucharisticGuidance } from '../../data/prefaciosMisal';
import {
  getLiturgicalGreetingForDay,
  getPenitentialActForDay,
  PENITENTIAL_FORMS_ORDER,
  OUR_FATHER_INTROS_ES,
  getOurFatherIntroIndexForDay,
  PRIVATE_COMMUNION_PRAYERS,
  DISMISSAL_FORMULAS,
} from '../../data/saludosLiturgicos';
import { isSolemnityAllowedForDay } from '../../data/subsidioSolemneData';
import {
  translateColorEn,
  translateGradeEn,
  translateSeasonEn,
  translateWeekdayEn,
} from '../../data/englishMissalPropers';

const CREDO_NICENO = `Creo en un solo Dios,
Padre todopoderoso,
Creador del cielo y de la tierra,
de todo lo visible y lo invisible.

Creo en un solo Señor, Jesucristo,
Hijo único de Dios,
nacido del Padre antes de todos los siglos:
Dios de Dios, Luz de Luz,
Dios verdadero de Dios verdadero,
engendrado, no creado,
de la misma naturaleza del Padre,
por quien todo fue hecho;
que por nosotros, los hombres,
y por nuestra salvación bajó del cielo,
y por obra del Espíritu Santo
se encarnó de María, la Virgen, y se hizo hombre;
y por nuestra causa fue crucificado
en tiempos de Poncio Pilato;
padeció y fue sepultado,
y resucitó al tercer día, según las Escrituras,
y subió al cielo,
y está sentado a la derecha del Padre;
y de nuevo vendrá con gloria
para juzgar a vivos y muertos,
y su reino no tendrá fin.

Creo en el Espíritu Santo,
Señor y dador de vida,
que procede del Padre y del Hijo,
que con el Padre y el Hijo
recibe una misma adoración y gloria,
y que habló por los profetas.

Creo en la Iglesia,
que es una, santa, católica y apostólica.
Confieso que hay un solo bautismo
para el perdón de los pecados.
Espero la resurrección de los muertos
y la vida del mundo futuro. Amén.`;

const CREDO_APOSTOLES = `Creo en Dios, Padre todopoderoso,
Creador del cielo y de la tierra.

Creo en Jesucristo, su único Hijo, nuestro Señor,
que fue concebido por obra y gracia del Espíritu Santo,
nació de santa María Virgen,
padeció bajo el poder de Poncio Pilato,
fue crucificado, muerto y sepultado,
descendió a los infiernos,
al tercer día resucitó de entre los muertos,
subió a los cielos
y está sentado a la derecha de Dios, Padre todopoderoso.
Desde allí ha de venir a juzgar a vivos y muertos.

Creo en el Espíritu Santo,
la santa Iglesia católica,
la comunión de los santos,
el perdón de los pecados,
la resurrección de la carne
y la vida eterna. Amén.`;

interface MisaViewProps {
  day: LiturgicalDay;
  onUpdateDay: (updatedDay: LiturgicalDay) => void;
  onOpenAtril: () => void;
  onOpenImpresor: () => void;
  onOpenCeremoniero?: () => void;
  ceremonieroAudit?: CeremonieroAuditReport;
  region: string;
  lang?: 'es' | 'en';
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
  lang = 'es',
  isVigiliaMode = false,
}) => {
  const [loadingAi, setLoadingAi] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [activeTab, setActiveTab] = useState<'completa' | 'palabra' | 'altar' | 'cantos' | 'solemne'>('completa');
  const solemnInfo = isSolemnityAllowedForDay(day);
  const [showInlineChants, setShowInlineChants] = useState(false);
  const [credoFormula, setCredoFormula] = useState<'niceno' | 'apostoles'>('niceno');
  const greetingInfo = useMemo(() => getLiturgicalGreetingForDay(day), [day]);
  const penitentialInfo = useMemo(() => getPenitentialActForDay(day), [day]);
  const [greetingOffset, setGreetingOffset] = useState<number>(0);
  const [penitentialOffset, setPenitentialOffset] = useState<number>(0);
  const [prefaceOffset, setPrefaceOffset] = useState<number>(0);
  const defaultOurFatherIdx = useMemo(() => getOurFatherIntroIndexForDay(day), [day]);
  const [ourFatherIdx, setOurFatherIdx] = useState<number>(defaultOurFatherIdx);
  const [privateCommIdx, setPrivateCommIdx] = useState<number>(0);
  const [dismissalIdx, setDismissalIdx] = useState<number>(0);

  useEffect(() => {
    setGreetingOffset(0);
    setPenitentialOffset(0);
    setPrefaceOffset(0);
    setOurFatherIdx(getOurFatherIntroIndexForDay(day));
    setPrivateCommIdx(0);
    setDismissalIdx(0);
  }, [day.fecha]);

  const activeGreetingIndex =
    (greetingInfo.defaultIndex + greetingOffset) % greetingInfo.options.length;
  const activeGreeting = greetingInfo.options[activeGreetingIndex];

  const defaultPenIdx = PENITENTIAL_FORMS_ORDER.indexOf(penitentialInfo.defaultForm);
  const activePenitentialForm =
    PENITENTIAL_FORMS_ORDER[(defaultPenIdx + penitentialOffset) % PENITENTIAL_FORMS_ORDER.length];
  const activePenitentialLabelEs =
    activePenitentialForm === 'forma1'
      ? 'Forma I (Yo confieso)'
      : activePenitentialForm === 'forma2'
        ? 'Forma II (Diálogo)'
        : penitentialInfo.seasonTropeLabelEs;

  // Canonical rubrics determination
  const isGloriaCanonical = Boolean(
    day.gloria ?? (day.color === 'Blanco' || day.grado === 'Solemnidad' || day.grado === 'Fiesta' || (day.tiempo_liturgico === 'Tiempo Ordinario' && day.grado === 'Domingo'))
  );

  const isCredoCanonical = Boolean(
    day.credo ?? (day.grado === 'Solemnidad' || day.grado === 'Domingo')
  );

  // Display switches (Moniciones apagadas por defecto para mantener el Misal limpio; activables en Opciones para el Monitor)
  const [includeMoniciones, setIncludeMoniciones] = useState(false);
  const [includeGloria, setIncludeGloria] = useState(isGloriaCanonical);
  const [includeCredo, setIncludeCredo] = useState(isCredoCanonical);
  const [includeHomilia, setIncludeHomilia] = useState(true);
  const [includeOracionFieles, setIncludeOracionFieles] = useState(true);

  const properEucharist = useMemo(
    () => getProperEucharisticGuidance(day, lang === 'en' ? 'en' : 'es'),
    [day, lang]
  );
  const activePreface =
    properEucharist.prefaciosOpciones[
      (properEucharist.prefacioDefaultIndex + prefaceOffset) % properEucharist.prefaciosOpciones.length
    ];
  const [selectedCanon, setSelectedCanon] = useState<CanonKey>(properEucharist.recommendedCanon);

  // Sync switches whenever the selected date or liturgical day changes
  useEffect(() => {
    setIncludeGloria(isGloriaCanonical);
    setIncludeCredo(isCredoCanonical);
    setSelectedCanon(properEucharist.recommendedCanon);
    // En Cuaresma y Pascua se recomienda el Símbolo de los Apóstoles (IGMR 68 / Misal Romano)
    const t = (day.tiempo_liturgico || '').toLowerCase();
    setCredoFormula(t.includes('cuaresma') || t.includes('pascua') ? 'apostoles' : 'niceno');
    if (!solemnInfo.allowed && activeTab === 'solemne') {
      setActiveTab('completa');
    }
  }, [day.fecha, day.tiempo_liturgico, isGloriaCanonical, isCredoCanonical, properEucharist.recommendedCanon, solemnInfo.allowed]);

  // Music state & modals
  const [selectedCantoModal, setSelectedCantoModal] = useState<Cantico | null>(null);
  const [changingMomento, setChangingMomento] = useState<keyof SchemaCantosMisa | null>(null);
  const [musicSearchTerm, setMusicSearchTerm] = useState('');
  const [transposeSemi, setTransposeSemi] = useState<number>(0);
  const [customCantosEs, setCustomCantosEs] = useState<Partial<SchemaCantosMisa>>({});
  const [customCantosEn, setCustomCantosEn] = useState<Partial<SchemaCantosMisa>>({});

  useEffect(() => {
    setCustomCantosEs({});
    setCustomCantosEn({});
  }, [day.fecha]);

  const daySeasonId = useMemo(
    () => detectSeasonFromLiturgicalTime(day.tiempo_liturgico, day.titulo_celebracion || day.celebracion),
    [day.tiempo_liturgico, day.titulo_celebracion, day.celebracion]
  );

  const activeCatalog = useMemo<Cantico[]>(() => {
    if (lang === 'en') return CANTICOS_ENGLISH;
    const seen = new Set<string>();
    const merged: Cantico[] = [];
    for (const c of [...CANTICOS_ESTACIONALES, ...CANTICOS_LIST]) {
      const key = c.titulo.toLowerCase().trim();
      if (!seen.has(key)) {
        seen.add(key);
        merged.push(c);
      }
    }
    return merged;
  }, [lang]);

  const sortedPickerCatalog = useMemo<Cantico[]>(() => {
    const momentoHints: Record<string, string[]> = {
      entrada: ['entrada', 'entrance', 'introito', 'procesión', 'processional'],
      kyrie: ['kyrie', 'piedad', 'penitencial', 'mercy'],
      gloria: ['gloria', 'glory'],
      salmo: ['salmo', 'psalm', 'meditación', 'meditation'],
      aleluya: ['aleluya', 'alleluia', 'aclamación', 'acclamation'],
      ofertorio: ['ofertorio', 'offertory', 'dones', 'gifts', 'preparation'],
      santo: ['santo', 'sanctus', 'holy'],
      cordero: ['cordero', 'agnus', 'lamb', 'paz', 'peace'],
      comunion: ['comunión', 'comunion', 'communion', 'adoración', 'adoration'],
      salida: ['salida', 'final', 'recessional', 'mariano', 'marian', 'despedida'],
      mariano: ['mariano', 'marian', 'maría', 'mary', 'salida', 'recessional'],
    };

    const hints = changingMomento ? momentoHints[changingMomento] || [] : [];

    return [...activeCatalog].sort((a, b) => {
      const aSeason = matchCantoSeason(a, daySeasonId) ? 1 : 0;
      const bSeason = matchCantoSeason(b, daySeasonId) ? 1 : 0;
      if (aSeason !== bSeason) return bSeason - aSeason;

      if (hints.length > 0) {
        const aMom = (a.momento || '').toLowerCase();
        const bMom = (b.momento || '').toLowerCase();
        const aHit = hints.some((h) => aMom.includes(h)) ? 1 : 0;
        const bHit = hints.some((h) => bMom.includes(h)) ? 1 : 0;
        if (aHit !== bHit) return bHit - aHit;
      }

      return a.titulo.localeCompare(b.titulo);
    });
  }, [activeCatalog, daySeasonId, changingMomento]);

  const transposeModalText = (text: string, semitones: number): string => {
    if (!semitones) return text;
    const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const flatMap: Record<string, string> = { Db: 'C#', Eb: 'D#', Gb: 'F#', Ab: 'G#', Bb: 'A#' };
    return text.replace(/\[([A-G][#b]?)(m|maj7|m7|7|sus4|dim|aug|add9)?(\/[A-G][#b]?)?\]/g, (_match, root, suffix = '', bass = '') => {
      const normRoot = flatMap[root] || root;
      const idx = notes.indexOf(normRoot);
      if (idx === -1) return _match;
      const newRoot = notes[(idx + semitones + 120) % 12];
      let newBass = '';
      if (bass) {
        const bassNote = bass.slice(1);
        const normBass = flatMap[bassNote] || bassNote;
        const bIdx = notes.indexOf(normBass);
        newBass = bIdx !== -1 ? `/${notes[(bIdx + semitones + 120) % 12]}` : bass;
      }
      return `[${newRoot}${suffix}${newBass}]`;
    });
  };

  const suggestedCantos = useMemo<SchemaCantosMisa>(
    () =>
      getSuggestedChantsForDay(
        day.tiempo_liturgico,
        day.color,
        day.titulo_celebracion || day.celebracion || '',
        day.liturgia_palabra,
        day.fecha,
        lang === 'en' ? 'en' : 'es'
      ),
    [day.tiempo_liturgico, day.color, day.titulo_celebracion, day.celebracion, day.liturgia_palabra, day.fecha, lang]
  );

  const currentCantos: SchemaCantosMisa = useMemo(
    () => ({
      ...suggestedCantos,
      ...(lang === 'en' ? customCantosEn : customCantosEs),
    }),
    [suggestedCantos, lang, customCantosEn, customCantosEs]
  );

  const colorStyle = getColorHex(day.color);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleOpenCantoByName = (name: string) => {
    if (!name) return;
    setTransposeSemi(0);
    const cleanName = name.toLowerCase().split('(')[0].trim();
    const found = activeCatalog.find(
      (c) =>
        c.titulo.toLowerCase() === name.toLowerCase() ||
        c.titulo.toLowerCase().includes(cleanName) ||
        cleanName.includes(c.titulo.toLowerCase().split('(')[0].trim())
    );
    if (found) {
      setSelectedCantoModal(found);
    } else {
      setSelectedCantoModal({
        id: 'canto-custom',
        titulo: name,
        momento: lang === 'en' ? 'Liturgical Moment' : 'Momento Litúrgico',
        tiempo: lang === 'en' ? translateSeasonEn(day.tiempo_liturgico) : day.tiempo_liturgico,
        tonalidad: lang === 'en' ? 'Traditional key' : 'Tono tradicional',
        youtubeQuery: lang === 'en' ? `${name} catholic choir hymn` : `${name} canto catolico misa`,
        letra:
          lang === 'en'
            ? `Official liturgical chant suggested for today's celebration.\n\nConsult the Liturgical Hymnal or press "Listen on YouTube" for choir audio and organ/guitar chords.`
            : `Canto litúrgico oficial sugerido para la celebración.\n\nConsulte el Cantoral Litúrgico o presione "Escuchar en YouTube" para escuchar la melodía y acordes.`,
      });
    }
  };

  const handleUpdateCantoForMomento = (momento: keyof SchemaCantosMisa, nuevoTitulo: string) => {
    const trimmed = nuevoTitulo.trim();
    if (!trimmed) return;
    if (lang === 'en') {
      setCustomCantosEn((prev) => ({ ...prev, [momento]: trimmed }));
    } else {
      setCustomCantosEs((prev) => ({ ...prev, [momento]: trimmed }));
      const updatedCantos = { ...currentCantos, [momento]: trimmed };
      onUpdateDay({
        ...day,
        cantos_sugeridos: updatedCantos,
      });
    }
    setChangingMomento(null);
    setMusicSearchTerm('');
    showToast(
      lang === 'en'
        ? `✓ Chant updated to: ${trimmed}`
        : `✓ Canto de ${momento} actualizado a: ${trimmed}`
    );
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
  const monthNames =
    lang === 'en'
      ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
      : ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const monthName = monthNames[parseInt(dateParts[1] || '1', 10) - 1] || monthNames[0];

  const musicMomentsList: { key: keyof SchemaCantosMisa; label: string; badge: string }[] =
    lang === 'en'
      ? [
          { key: 'entrada', label: 'Entrance Hymn', badge: 'Introductory Rites' },
          { key: 'kyrie', label: 'Kyrie / Penitential Act', badge: 'Lord, Have Mercy' },
          ...(includeGloria
            ? [{ key: 'gloria' as keyof SchemaCantosMisa, label: 'Gloria in Excelsis', badge: 'Hymn of Praise' }]
            : []),
          { key: 'salmo', label: 'Responsorial Psalm', badge: 'Liturgy of the Word' },
          { key: 'aleluya', label: 'Gospel Acclamation', badge: 'Before the Gospel' },
          { key: 'ofertorio', label: 'Preparation of the Gifts', badge: 'Offertory' },
          { key: 'santo', label: 'Sanctus (Holy, Holy, Holy)', badge: 'Eucharistic Prayer' },
          { key: 'cordero', label: 'Agnus Dei (Lamb of God)', badge: 'Fraction Rite' },
          { key: 'comunion', label: 'Communion Hymn', badge: 'Communion Procession' },
          { key: 'salida', label: 'Recessional / Marian Hymn', badge: 'Concluding Rites' },
        ]
      : [
          { key: 'entrada', label: 'Canto de Entrada', badge: 'Ritos Iniciales' },
          { key: 'kyrie', label: 'Kyrie / Piedad', badge: 'Acto Penitencial' },
          ...(includeGloria
            ? [{ key: 'gloria' as keyof SchemaCantosMisa, label: 'Himno de Gloria', badge: 'Alabanza' }]
            : []),
          { key: 'salmo', label: 'Salmo Responsorial', badge: 'Palabra' },
          { key: 'aleluya', label: 'Aclamación (Aleluya)', badge: 'Evangelio' },
          { key: 'ofertorio', label: 'Presentación de Dones', badge: 'Ofertorio' },
          { key: 'santo', label: 'Aclamación del Santo', badge: 'Eucaristía' },
          { key: 'cordero', label: 'Cordero de Dios', badge: 'Fracción del Pan' },
          { key: 'comunion', label: 'Canto de Comunión', badge: 'Banquete Sagrado' },
          { key: 'salida', label: 'Canto Final / Mariano', badge: 'Despedida' },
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

      {/* Cabecera Editorial Única — Sobria, centrada y sin redundancias */}
      <header className="max-w-4xl mx-auto px-1 sm:px-2 space-y-2.5 no-print">
        {/* Línea 1: Fecha, tiempo, grado y color litúrgico en letras limpias */}
        <div
          className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-sm font-serif border-b pb-2.5 ${
            isVigiliaMode
              ? 'border-[#E8C36A]/25 text-[#D6C8AC]'
              : 'border-[#E0D8CC]/80 text-[#4A4138]'
          }`}
        >
          <span
            className="w-2.5 h-2.5 rounded-full inline-block ring-1 ring-[#B89758]/60 shrink-0"
            style={{ backgroundColor: colorStyle.accent }}
            aria-hidden="true"
          />
          <span className={`font-semibold capitalize ${isVigiliaMode ? 'text-[#FFF7E2]' : 'text-[#1A1A1A]'}`}>
            {lang === 'en'
              ? `${translateWeekdayEn(day.dia_semana, day.fecha)}, ${monthName} ${dayNum}`
              : `${day.dia_semana} ${dayNum} de ${monthName}`}
          </span>
          <span className="text-[#B89758]">·</span>
          <span className={`italic ${isVigiliaMode ? 'text-[#F0A4A8]' : 'text-[#9E1B1B]'}`}>
            {lang === 'en' ? translateSeasonEn(day.tiempo_liturgico) : day.tiempo_liturgico}
          </span>
          {day.grado && (
            <>
              <span className="text-[#B89758]">·</span>
              <span
                className={`missal-small-caps font-semibold ${
                  isVigiliaMode ? 'text-[#FFF7E2]' : 'text-[#1A1A1A]'
                }`}
              >
                {lang === 'en' ? translateGradeEn(day.grado) : day.grado}
              </span>
            </>
          )}
          <span className="text-[#B89758]">·</span>
          <span>
            Color{' '}
            <strong className={`font-semibold ${isVigiliaMode ? 'text-[#FFF7E2]' : 'text-[#1A1A1A]'}`}>
              {lang === 'en' ? translateColorEn(day.color) : day.color}
            </strong>
          </span>
        </div>

        {/* Línea 2: Una sola fila centrada (Misa · Lecturas · Cantos · Solemne) */}
        <nav
          aria-label={lang === 'en' ? 'Mass views' : 'Vistas de la Misa'}
          className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-4 gap-y-1"
        >
          {(
            [
              { id: 'completa', label: lang === 'en' ? 'Mass' : 'Misa' },
              { id: 'palabra', label: lang === 'en' ? 'Readings' : 'Lecturas' },
              { id: 'cantos', label: lang === 'en' ? 'Chants' : 'Cantos' },
            ] as const
          ).map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-[15px] sm:text-base font-serif missal-small-caps transition cursor-pointer border-b-2 ${
                  isSelected
                    ? isVigiliaMode
                      ? 'border-[#E8C36A] text-[#F5DFAA] font-bold'
                      : 'border-[#9E1B1B] text-[#9E1B1B] font-bold'
                    : isVigiliaMode
                      ? 'border-transparent text-[#C8B99B] hover:text-[#FFF7E2] hover:border-[#E8C36A]/50'
                      : 'border-transparent text-[#4A4138] hover:text-[#9E1B1B] hover:border-[#B89758]/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}

          {solemnInfo.allowed && (
            <button
              type="button"
              onClick={() => setActiveTab(activeTab === 'solemne' ? 'completa' : 'solemne')}
              title={lang === 'en' ? solemnInfo.reasonEn : solemnInfo.reasonEs}
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-[15px] sm:text-base font-serif missal-small-caps transition cursor-pointer border-b-2 ${
                activeTab === 'solemne'
                  ? isVigiliaMode
                    ? 'border-[#E8C36A] text-[#F5DFAA] font-bold'
                    : 'border-[#9E1B1B] text-[#9E1B1B] font-bold'
                  : isVigiliaMode
                    ? 'border-transparent text-[#E8C36A] hover:text-[#FFF7E2] hover:border-[#E8C36A]/50 font-semibold'
                    : 'border-transparent text-[#8A6D3B] hover:text-[#9E1B1B] hover:border-[#B89758]/60 font-semibold'
              }`}
            >
              <Sparkles size={13} />
              <span>{lang === 'en' ? 'Solemn' : 'Solemne'}</span>
            </button>
          )}
        </nav>
      </header>

      {/* PESTAÑA 4: CANTOS DEL DÍA (Códice Musical Editorial — Sin cajas grises) */}
      {activeTab === 'cantos' && (
        <IlluminatedMissalFrame
          color={day.color}
          showArch={true}
          archTitle={lang === 'en' ? 'Sacred Chants for the Mass' : 'Cantos de la Celebración'}
          archSubtitle={`${day.titulo_celebracion || day.celebracion} · ${lang === 'en' ? translateSeasonEn(day.tiempo_liturgico) : day.tiempo_liturgico}`}
          animKey={`cantos-${lang}-${day.fecha}`}
          className="animate-in fade-in duration-200"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E0D8CC]">
              <p className="rubric text-[15px]">
                {lang === 'en'
                  ? `Canonical liturgical selection (${translateSeasonEn(day.tiempo_liturgico)} · Color: ${translateColorEn(day.color)})`
                  : `Selección canónica para el coro parroquial (${day.tiempo_liturgico} · Color: ${day.color})`}
              </p>
              <button
                type="button"
                onClick={onOpenImpresor}
                className="btn-missal px-3.5 py-1.5 rounded text-xs no-print"
              >
                <Printer size={13} />
                <span>{lang === 'en' ? 'Print Choir Sheet' : 'Imprimir Coro'}</span>
              </button>
            </div>

            <div className="divide-y divide-[#E0D8CC]">
              {musicMomentsList.map((m) => {
                const cantoTitulo = currentCantos[m.key];
                if (!cantoTitulo && m.key === 'gloria') return null;

                return (
                  <div
                    key={m.key}
                    className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
                          {m.label}
                        </span>
                        <span className="rubric text-xs">· {m.badge}</span>
                      </div>
                      <p
                        className={`font-serif text-[19.5px] font-semibold leading-snug ${
                          isVigiliaMode ? 'text-[#F6EBD4]' : 'text-[#1A1A1A]'
                        }`}
                      >
                        {cantoTitulo || (
                          <span className="rubric text-base font-normal">
                            {lang === 'en' ? 'Omitted by rubric' : 'Omitido en la rúbrica'}
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 no-print">
                      {cantoTitulo && (
                        <button
                          type="button"
                          onClick={() => handleOpenCantoByName(cantoTitulo)}
                          className="btn-missal px-3 py-1.5 rounded text-xs"
                        >
                          <BookOpen size={12} />
                          <span>{lang === 'en' ? 'Chords & Lyrics' : 'Acordes y Letra'}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setChangingMomento(m.key)}
                        className="btn-missal px-3 py-1.5 rounded text-xs"
                        title={lang === 'en' ? 'Change chant' : 'Cambiar este canto por otro del cantoral'}
                      >
                        <RefreshCw size={12} />
                        <span>{lang === 'en' ? 'Change' : 'Cambiar'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </IlluminatedMissalFrame>
      )}

      {/* PESTAÑA 5: SUBSIDIO LITÚRGICO SOLEMNE (Bilingüe ES CEM / EN USCCB + Parroquia/Capilla) */}
      {activeTab === 'solemne' && solemnInfo.allowed && (
        <IlluminatedMissalFrame
          color={day.color}
          showArch={true}
          archTitle={lang === 'en' ? 'Solemn Liturgical Subsidy' : 'Subsidio Litúrgico Solemne'}
          archSubtitle={`${day.titulo_celebracion || day.celebracion} · ${lang === 'en' ? solemnInfo.badgeEn : solemnInfo.badgeEs}`}
          animKey={`solemne-${lang}-${day.fecha}`}
          className="animate-in fade-in duration-200"
        >
          <SubsidioSolemneView
            day={day}
            lang={lang === 'en' ? 'en' : 'es'}
            solemnInfo={solemnInfo}
            includeGloria={includeGloria}
            includeCredo={includeCredo}
            selectedCanon={selectedCanon}
            onSelectCanon={setSelectedCanon}
            isVigiliaMode={isVigiliaMode}
          />
        </IlluminatedMissalFrame>
      )}

      {/* PESTAÑA 3: ORACIONES DEL ALTAR (Vista limpia exclusiva para Sede / Altar) */}
      {activeTab === 'altar' && (
        <IlluminatedMissalFrame
          color={day.color}
          showArch={true}
          archTitle={lang === 'en' ? 'Altar Prayers' : 'Oraciones Propias del Altar'}
          archSubtitle={`${day.titulo_celebracion || day.celebracion} · ${lang === 'en' ? translateSeasonEn(day.tiempo_liturgico) : day.tiempo_liturgico}`}
          animKey={`altar-${lang}-${day.fecha}`}
          className="animate-in fade-in duration-200"
        >
          {lang === 'en' ? (
            <MisaEnglishBody
              day={day}
              activeTab="altar"
              includeGloria={includeGloria}
              includeCredo={includeCredo}
              selectedCanon={selectedCanon}
              onSelectCanon={setSelectedCanon}
              isVigiliaMode={isVigiliaMode}
            />
          ) : (
          <div className="space-y-8">
            {day.antifona_entrada && (
              <div className="space-y-1.5">
                <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
                  Antífona de Entrada
                </span>
                <p className="font-serif italic text-[18.5px] leading-relaxed">{day.antifona_entrada}</p>
              </div>
            )}

            {day.oracion_colecta && (
              <div className="space-y-3 pt-1">
                <MissalDivider symbol="❖" label="Oración Colecta" vigilia={isVigiliaMode} />
                <div className="text-right">
                  <span className="rubric text-sm">De pie · Con las manos extendidas</span>
                </div>
                <p className="priest-voice">Oremos.</p>
                <MissalParagraph
                  text={day.oracion_colecta}
                  className="priest-voice missal-prose"
                />
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
              </div>
            )}

            {day.oracion_fieles && day.oracion_fieles.length > 0 && (
              <div className="space-y-4 pt-2">
                <MissalDivider symbol="❖" label="Oración Universal de los Fieles" vigilia={isVigiliaMode} />
                <div className="text-right">
                  <span className="rubric text-sm">De pie</span>
                </div>
                <p className="priest-voice">
                  Oremos, hermanos, a Dios Padre todopoderoso, y presentémosle nuestras súplicas con un solo corazón:
                </p>
                <div className="space-y-3.5 pl-1">
                  {day.oracion_fieles.map((pet, idx) => (
                    <div key={idx} className="space-y-1">
                      <p className="text-[#1A1A1A]">
                        <span className="text-[#9E1B1B] mr-2">❖</span>
                        {pet}
                      </p>
                      <p className="pl-5 assembly-response text-[17.5px]">
                        <span className="rubric mr-1.5">℟.</span>Te rogamos, óyenos.
                      </p>
                    </div>
                  ))}
                </div>
                <p className="priest-voice pt-2">
                  Escucha, Padre, las oraciones de tu pueblo y concédenos lo que con fe te hemos pedido. Por Jesucristo, nuestro Señor.
                </p>
                <p className="assembly-response pl-4">
                  <span className="rubric mr-1.5">℟.</span>Amén.
                </p>
              </div>
            )}

            {day.oracion_ofrendas && (
              <div className="space-y-3 pt-2">
                <MissalDivider symbol="✠" label="Oración sobre las Ofrendas" vigilia={isVigiliaMode} />
                <MissalParagraph
                  text={day.oracion_ofrendas}
                  className="priest-voice missal-prose"
                />
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
              </div>
            )}

            {/* Prefacio Propio del Día abierto sobre la vitela (mismo formato que Misa Completa) */}
            <div className="space-y-3 pt-2">
              <MissalDivider symbol="✠" label={properEucharist.prefacioTitulo} vigilia={isVigiliaMode} />
              <p className="rubric text-center text-[14.5px]">{properEucharist.prefacioSubtitulo}</p>
              <div className="space-y-2">
                <div className="space-y-0.5">
                  <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>El Señor esté con ustedes.</p>
                  <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Y con tu espíritu.</p>
                </div>
                <div className="space-y-0.5">
                  <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Levantemos el corazón.</p>
                  <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Lo tenemos levantado hacia el Señor.</p>
                </div>
                <div className="space-y-0.5">
                  <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Demos gracias al Señor, nuestro Dios.</p>
                  <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Es justo y necesario.</p>
                </div>
              </div>
              <MissalParagraph
                text={properEucharist.prefacioTexto}
                className="priest-voice missal-prose whitespace-pre-line pt-1"
              />
            </div>

            {properEucharist.communicantes && (
              <div className="pl-3.5 border-l-2 border-[#9E1B1B]/70 space-y-1.5">
                <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
                  {properEucharist.communicantes.titulo}
                </span>
                <p className="priest-voice text-[18px] leading-[1.7]">
                  {properEucharist.communicantes.texto}
                </p>
              </div>
            )}

            {day.antifona_comunion && (
              <div className="space-y-1.5 pt-2">
                <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
                  Antífona de la Comunión
                </span>
                <p className="font-serif italic text-[18.5px] leading-relaxed">{day.antifona_comunion}</p>
              </div>
            )}

            {day.oracion_comunion && (
              <div className="space-y-3 pt-2">
                <MissalDivider symbol="❖" label="Oración después de la Comunión" vigilia={isVigiliaMode} />
                <div className="text-right">
                  <span className="rubric text-sm">De pie</span>
                </div>
                <p className="priest-voice">Oremos.</p>
                <MissalParagraph
                  text={day.oracion_comunion}
                  className="priest-voice missal-prose"
                />
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
              </div>
            )}

            {properEucharist.bendicionSolemne && (
              <div className="space-y-3 pt-2">
                <MissalDivider symbol="❖" label={properEucharist.bendicionSolemne.titulo} vigilia={isVigiliaMode} />
                <p className="rubric text-[15px]">Inclinen la cabeza para recibir la bendición.</p>
                <div className="space-y-3">
                  {properEucharist.bendicionSolemne.invocaciones.map((inv, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <p className="priest-voice">{inv}</p>
                      <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2 pt-2">
              <MissalDivider symbol="✠" label="Bendición Final y Despedida" vigilia={isVigiliaMode} />
              <p className="priest-voice">
                Y la bendición de Dios todopoderoso, Padre, Hijo <strong className="text-[#9E1B1B]">✠</strong> y Espíritu Santo, descienda sobre ustedes y permanezca para siempre.
              </p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
              <p className="priest-voice pt-1.5">Pueden ir en paz.</p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Demos gracias a Dios.</p>
            </div>
          </div>
          )}
        </IlluminatedMissalFrame>
      )}

      {/* PESTAÑAS 1 Y 2: MISA COMPLETA / SOLO PALABRA — Códice Iluminado con Cenefas Vivas */}
      {(activeTab === 'completa' || activeTab === 'palabra') && (
      <IlluminatedMissalFrame
        color={day.color}
        showArch={true}
        archTitle={
          lang === 'en'
            ? activeTab === 'palabra'
              ? 'Liturgy of the Word'
              : day.titulo_celebracion || day.celebracion || 'Holy Mass'
            : activeTab === 'palabra'
              ? 'Liturgia de la Palabra'
              : day.titulo_celebracion || day.celebracion || 'Santa Misa'
        }
        archSubtitle={
          lang === 'en'
            ? `${day.fecha} · Roman Missal & Lectionary (USCCB)`
            : `${day.dia_semana} ${dayNum} de ${monthName} · ${day.tiempo_liturgico}`
        }
        animKey={`${activeTab}-${lang}-${day.fecha}`}
      >
        {lang === 'en' ? (
          <MisaEnglishBody
            day={day}
            activeTab={activeTab}
            includeGloria={includeGloria}
            includeCredo={includeCredo}
            selectedCanon={selectedCanon}
            onSelectCanon={setSelectedCanon}
            isVigiliaMode={isVigiliaMode}
          />
        ) : (
        <>
        
        {/* I. RITOS INICIALES (oculto en pestaña Solo Palabra) */}
        <section id="ritos-iniciales" className={`space-y-6 ${activeTab === 'palabra' ? 'hidden' : ''}`}>
          <div className="space-y-1">
            <ArabesqueDivider label="I. Ritos Iniciales" color={day.color} vigilia={isVigiliaMode} />
            <div className="text-right">
              <span className="rubric text-xs font-sans uppercase tracking-widest font-semibold">De pie</span>
            </div>
          </div>

          {/* Monición Ambiental del Monitor — SOLO si se activa en Opciones, y SIEMPRE ANTES de la señal de la cruz (IGMR 105b) */}
          {includeMoniciones && (
            <div className="missal-surface p-4 rounded-sm border-l-2 border-l-[#B89758] space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
                  Guía para el Monitor · Monición de Entrada
                </span>
                <span className="rubric text-xs">Antes de la procesión de entrada</span>
              </div>
              <p className="text-[#1A1A1A] text-[17px] font-serif italic leading-relaxed">
                {`Hermanos: Con alegría nos reunimos hoy para celebrar ${day.titulo_celebracion || day.celebracion}. Dispuestos a escuchar la Palabra de Dios y participar en la mesa eucarística, recibamos de pie al sacerdote celebrante.`}
              </p>
            </div>
          )}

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
            <div className="pl-3.5 border-l-2 border-[#9E1B1B]/65 space-y-1">
              <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
                Antífona de Entrada
              </span>
              <p className="text-[#1A1A1A] italic font-serif text-[18.5px] leading-[1.68]">
                {day.antifona_entrada}
              </p>
            </div>
          )}

          {/* Saludo — Automático según el tiempo litúrgico y rotación semanal */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="rubric">
                El sacerdote, de pie en la sede, se santigua junto con toda la asamblea diciendo:
              </div>
              <button
                type="button"
                onClick={() => setGreetingOffset((o) => o + 1)}
                className="rubric text-xs underline decoration-[#9E1B1B]/40 hover:decoration-[#9E1B1B] cursor-pointer no-print shrink-0"
                title="Alternar entre las fórmulas oficiales del saludo"
              >
                {activeGreeting.labelEs} · otra fórmula
              </button>
            </div>
            <p className="priest-voice">
              <strong className="text-[#9E1B1B]">✠</strong> En el nombre del Padre, y del Hijo, y del Espíritu Santo.
            </p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5">℟.</span>Amén.
            </p>
            <p className="priest-voice pt-1.5">
              {activeGreeting.linesEs.map((line, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </React.Fragment>
              ))}
            </p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5">℟.</span>Y con tu espíritu.
            </p>
          </div>

          {/* Acto Penitencial — 3 Formas canónicas con rotación semanal y cambio manual discreto */}
          <div className="space-y-3.5 pt-2">
            <MissalDivider symbol="❖" label="Acto Penitencial" vigilia={isVigiliaMode} />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="rubric">El sacerdote invita a los fieles al arrepentimiento:</div>
              <button
                type="button"
                onClick={() => setPenitentialOffset((o) => o + 1)}
                className="rubric text-xs underline decoration-[#9E1B1B]/40 hover:decoration-[#9E1B1B] cursor-pointer no-print shrink-0"
                title="Alternar entre las 3 formas oficiales del Acto Penitencial"
              >
                {activePenitentialLabelEs} · otra forma
              </button>
            </div>
            <p className="priest-voice">
              Hermanos: Para celebrar dignamente estos sagrados misterios,
              <br />
              reconozcamos nuestros pecados.
            </p>
            <div className="rubric">
              {activePenitentialForm === 'forma1'
                ? 'Se hace una breve pausa en silencio. Después, todos dicen a una voz:'
                : 'Se hace una breve pausa en silencio. Después, el sacerdote dice:'}
            </div>

            {activePenitentialForm === 'forma1' && (
              <div className="assembly-response pl-3.5 border-l-2 border-[#B89758]/70 space-y-1.5 font-normal">
                <p>
                  Yo confieso ante Dios todopoderoso
                  <br />
                  y ante ustedes, hermanos,
                  <br />
                  que he pecado mucho de pensamiento, palabra, obra y omisión.
                </p>
                <p className="rubric text-[15px]">Golpeándose el pecho, dicen:</p>
                <p>Por mi culpa, por mi culpa, por mi gran culpa.</p>
                <p>
                  Por eso ruego a santa María, siempre Virgen,
                  <br />
                  a los ángeles, a los santos y a ustedes, hermanos,
                  <br />
                  que intercedan por mí ante Dios, nuestro Señor.
                </p>
              </div>
            )}

            {activePenitentialForm === 'forma2' && (
              <div className="space-y-2.5 pl-1">
                <div className="space-y-0.5">
                  <p className="priest-voice">
                    <span className="rubric mr-1.5">℣.</span>Señor, ten misericordia de nosotros.
                  </p>
                  <p className="assembly-response pl-4">
                    <span className="rubric mr-1.5">℟.</span>Porque hemos pecado contra ti.
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="priest-voice">
                    <span className="rubric mr-1.5">℣.</span>Muéstranos, Señor, tu misericordia.
                  </p>
                  <p className="assembly-response pl-4">
                    <span className="rubric mr-1.5">℟.</span>Y danos tu salvación.
                  </p>
                </div>
              </div>
            )}

            {activePenitentialForm === 'forma3' && (
              <div className="space-y-2.5 pl-1">
                {penitentialInfo.tropes.map((trope, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <p className="priest-voice">
                      <span className="rubric mr-1.5">℣.</span>
                      {trope.invocationEs}
                    </p>
                    <p className="assembly-response pl-4">
                      <span className="rubric mr-1.5">℟.</span>
                      {trope.responseEs}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="rubric">El sacerdote concluye con la absolución:</div>
            <p className="priest-voice">
              Dios todopoderoso tenga misericordia de nosotros,
              <br />
              perdone nuestros pecados y nos lleve a la vida eterna.
            </p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5">℟.</span>Amén.
            </p>

            {/* Canto de Kyrie / Piedad */}
            {showInlineChants && currentCantos.kyrie && activePenitentialForm !== 'forma3' && (
              <InlineCantoCard
                momentoLabel="Canto Penitencial / Kyrie"
                cantoTitle={currentCantos.kyrie}
                momentoKey="kyrie"
                onOpenModal={setSelectedCantoModal}
                onChangeCanto={setChangingMomento}
                defaultExpanded={true}
              />
            )}

            {/* IGMR 52: El Kyrie sigue a las Formas I y II; en Forma III ya está incluido */}
            {activePenitentialForm !== 'forma3' && (
              <div className="pt-2 space-y-2.5">
                <div className="space-y-0.5">
                  <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Señor, ten piedad.</p>
                  <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Señor, ten piedad.</p>
                </div>
                <div className="space-y-0.5">
                  <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Cristo, ten piedad.</p>
                  <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Cristo, ten piedad.</p>
                </div>
                <div className="space-y-0.5">
                  <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Señor, ten piedad.</p>
                  <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Señor, ten piedad.</p>
                </div>
              </div>
            )}
          </div>

          {/* Himno de Gloria — Colometría en estrofas litúrgicas (IGMR 53) */}
          {includeGloria && (
            <div className="space-y-3.5 pt-2">
              <MissalDivider symbol="❖" label="Gloria" vigilia={isVigiliaMode} />
              <div className="flex items-center justify-between">
                <span className="rubric text-sm">Se canta o se recita</span>
                <span className="rubric text-sm">De pie</span>
              </div>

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

              <div className="missal-prose space-y-3">
                <p>
                  Gloria a Dios en el cielo,
                  <br />
                  y en la tierra paz a los hombres que ama el Señor.
                </p>
                <p>
                  Por tu inmensa gloria te alabamos,
                  <br />
                  te bendecimos, te adoramos,
                  <br />
                  te glorificamos, te damos gracias,
                  <br />
                  Señor Dios, Rey celestial,
                  <br />
                  Dios Padre todopoderoso.
                </p>
                <p>
                  Señor, Hijo único, Jesucristo;
                  <br />
                  Señor Dios, Cordero de Dios, Hijo del Padre;
                  <br />
                  tú que quitas el pecado del mundo, ten piedad de nosotros;
                  <br />
                  tú que quitas el pecado del mundo, atiende nuestra súplica;
                  <br />
                  tú que estás sentado a la derecha del Padre, ten piedad de nosotros;
                </p>
                <p>
                  porque sólo tú eres Santo,
                  <br />
                  sólo tú Señor,
                  <br />
                  sólo tú Altísimo, Jesucristo,
                  <br />
                  con el Espíritu Santo en la gloria de Dios Padre. Amén.
                </p>
              </div>
            </div>
          )}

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

          {/* Salmo Responsorial — Abierto y respirado, sin caja pesada */}
          {p.salmo_responsorial && (
            <div className="space-y-4 pt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2.5">
                  <span className="missal-small-caps text-base sm:text-lg font-semibold text-[#9E1B1B]">
                    Salmo Responsorial
                  </span>
                  <span className="rubric text-[14px]">{p.salmo_responsorial.cita}</span>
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

              <p className="pl-3.5 border-l-2 border-[#9E1B1B] text-[#1A1A1A] font-serif font-semibold text-[18.5px] leading-snug py-0.5">
                <span className="rubric font-normal mr-1.5">℟.</span>
                {p.salmo_responsorial.respuesta}
              </p>

              <div className="text-[#1A1A1A] text-[18px] leading-[1.72] font-serif space-y-5">
                {(p.salmo_responsorial.texto || '')
                  .split(/\n{2,}/)
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((estrofa, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <p className="whitespace-pre-line">{estrofa}</p>
                      <p className="pl-4 text-[17.5px] assembly-response">
                        <span className="rubric font-normal mr-1.5">℟.</span>
                        {p.salmo_responsorial.respuesta}
                      </p>
                    </div>
                  ))}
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

          {/* Santo Evangelio — Limpio, aireado y con capitular roja de 3 líneas igual que las demás lecturas */}
          {p.evangelio && (
            <div className="space-y-4 pt-3">
              <MissalDivider symbol="✠" label="Santo Evangelio" vigilia={isVigiliaMode} />

              {includeMoniciones && p.evangelio.monicion && (
                <div className="missal-surface p-3 rounded-sm border-l-2 border-l-[#B89758] text-xs font-sans text-[#555]">
                  <span className="font-bold text-[#9E1B1B] uppercase tracking-wider block text-[10px] mb-0.5">Monición al Evangelio:</span>
                  {p.evangelio.monicion}
                </div>
              )}

              <div className="flex justify-end">
                <span className="rubric text-[15px]">
                  {extractCleanCitation(p.evangelio.cita)}
                </span>
              </div>

              {/* Oración privada del sacerdote antes de proclamar el Evangelio (Munda cor meum) */}
              <div className="pl-3.5 border-l border-[#E0D8CC] space-y-1">
                <p className="rubric text-[13.5px]">
                  El sacerdote, inclinado profundamente ante el altar, dice en secreto:
                </p>
                <p className="priest-voice text-[16px] leading-relaxed opacity-90">
                  Purifica mi corazón y mis labios, Dios todopoderoso, para que anuncie dignamente tu Evangelio.
                </p>
              </div>

              <div className="pl-3.5 border-l-2 border-[#B89758]/80 space-y-1.5 text-[18px]">
                <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>El Señor esté con ustedes.</p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Y con tu espíritu.</p>
                <p className="priest-voice pt-1.5">
                  <strong className="text-[#9E1B1B] mr-1">✠</strong>
                  Del santo Evangelio según {getGospelEvangelistName(p.evangelio.cita)}.
                </p>
                <div className="rubric text-[14.5px]">
                  Mientras dice estas palabras, hace la señal de la cruz sobre el libro, y después sobre su frente, boca y pecho; el pueblo hace lo mismo.
                </div>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Gloria a ti, Señor.</p>
              </div>

              <MissalParagraph
                text={cleanReadingText(p.evangelio.texto)}
                className="missal-prose whitespace-pre-line pt-1"
              />

              <div className="pt-2 space-y-2">
                <div>
                  <p className="priest-voice text-[17.5px]">Palabra del Señor.</p>
                  <p className="assembly-response pl-4 text-[17.5px]">
                    <span className="rubric mr-1.5">℟.</span>Gloria a ti, Señor Jesús.
                  </p>
                </div>
                <div className="pl-3.5 border-l border-[#E0D8CC] space-y-0.5">
                  <p className="rubric text-[13.5px]">El sacerdote besa el libro, diciendo en secreto:</p>
                  <p className="priest-voice text-[16px] opacity-90">
                    Las palabras del Evangelio borren nuestros pecados.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Homilía / Reflexión — Abierta sobre vitela sin caja comprimida */}
          {includeHomilia && day.reflexion_homiletica && (
            <div className="space-y-3 pt-2">
              <MissalDivider symbol="❖" label="Reflexión Homilética" vigilia={isVigiliaMode} />
              <div className="text-right">
                <span className="rubric text-sm">Sentados</span>
              </div>
              <div className="pl-3.5 border-l-2 border-[#B89758]/75 text-[#1A1A1A] text-[18px] leading-[1.72] whitespace-pre-line font-serif italic">
                {Array.isArray(day.reflexion_homiletica) 
                  ? day.reflexion_homiletica.join('\n\n') 
                  : day.reflexion_homiletica}
              </div>
            </div>
          )}

          {/* Profesión de Fe (Credo) — Solo aparece los días que la liturgia lo manda; fórmula automática según el tiempo */}
          {includeCredo && (() => {
            const isBaptismalSeason =
              day.tiempo_liturgico === 'Cuaresma' ||
              day.tiempo_liturgico === 'Semana Santa' ||
              day.tiempo_liturgico === 'Pascua';
            const isKneelSolemnity =
              (day.fecha || '').endsWith('-12-25') || (day.fecha || '').endsWith('-03-25');
            const showApostles = isBaptismalSeason && credoFormula === 'apostoles';

            return (
              <div className="space-y-4 pt-2">
                <MissalDivider
                  symbol="❖"
                  label={showApostles ? 'Símbolo de los Apóstoles' : 'Profesión de Fe (Credo)'}
                  vigilia={isVigiliaMode}
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="rubric text-sm">
                    {showApostles ? 'Símbolo bautismal · Cuaresma y Pascua' : 'Símbolo Niceno-Constantinopolitano'}
                    {isBaptismalSeason && (
                      <>
                        {' · '}
                        <button
                          type="button"
                          onClick={() => setCredoFormula(showApostles ? 'niceno' : 'apostoles')}
                          className="underline decoration-[#9E1B1B]/45 hover:decoration-[#9E1B1B] cursor-pointer"
                        >
                          {showApostles ? 'usar Niceno' : 'usar de los Apóstoles'}
                        </button>
                      </>
                    )}
                  </span>
                  <span className="rubric text-sm">De pie</span>
                </div>

                {showApostles ? (
                  <p className="missal-prose whitespace-pre-line">{CREDO_APOSTOLES}</p>
                ) : (
                  <div className="missal-prose space-y-4">
                    <p>
                      Creo en un solo Dios,
                      <br />
                      Padre todopoderoso,
                      <br />
                      Creador del cielo y de la tierra,
                      <br />
                      de todo lo visible y lo invisible.
                    </p>
                    <div className="space-y-2">
                      <p>
                        Creo en un solo Señor, Jesucristo,
                        <br />
                        Hijo único de Dios,
                        <br />
                        nacido del Padre antes de todos los siglos:
                        <br />
                        Dios de Dios, Luz de Luz,
                        <br />
                        Dios verdadero de Dios verdadero,
                        <br />
                        engendrado, no creado,
                        <br />
                        de la misma naturaleza del Padre,
                        <br />
                        por quien todo fue hecho;
                        <br />
                        que por nosotros, los hombres,
                        <br />
                        y por nuestra salvación bajó del cielo,
                      </p>
                      <p className="rubric text-[14.5px]">
                        {isKneelSolemnity
                          ? 'A las palabras que siguen, hasta «se hizo hombre», todos se arrodillan.'
                          : 'A las palabras que siguen, hasta «se hizo hombre», todos se inclinan.'}
                      </p>
                      <p>
                        y por obra del Espíritu Santo
                        <br />
                        se encarnó de María, la Virgen, y se hizo hombre;
                        <br />
                        y por nuestra causa fue crucificado
                        <br />
                        en tiempos de Poncio Pilato;
                        <br />
                        padeció y fue sepultado,
                        <br />
                        y resucitó al tercer día, según las Escrituras,
                        <br />
                        y subió al cielo,
                        <br />
                        y está sentado a la derecha del Padre;
                        <br />
                        y de nuevo vendrá con gloria
                        <br />
                        para juzgar a vivos y muertos,
                        <br />
                        y su reino no tendrá fin.
                      </p>
                    </div>
                    <p>
                      Creo en el Espíritu Santo,
                      <br />
                      Señor y dador de vida,
                      <br />
                      que procede del Padre y del Hijo,
                      <br />
                      que con el Padre y el Hijo
                      <br />
                      recibe una misma adoración y gloria,
                      <br />
                      y que habló por los profetas.
                    </p>
                    <p>
                      Creo en la Iglesia,
                      <br />
                      que es una, santa, católica y apostólica.
                      <br />
                      Confieso que hay un solo bautismo
                      <br />
                      para el perdón de los pecados.
                      <br />
                      Espero la resurrección de los muertos
                      <br />
                      y la vida del mundo futuro. Amén.
                    </p>
                  </div>
                )}
              </div>
            );
          })()}

          {/* Oración Universal de los Fieles — Abierta con colometría litúrgica */}
          {includeOracionFieles && day.oracion_fieles && day.oracion_fieles.length > 0 && (
            <div className="space-y-4 pt-2">
              <MissalDivider symbol="❖" label="Oración Universal de los Fieles" vigilia={isVigiliaMode} />
              <div className="text-right">
                <span className="rubric text-sm">De pie</span>
              </div>
              <p className="priest-voice">
                Oremos, hermanos, a Dios Padre todopoderoso, y presentémosle nuestras súplicas con un solo corazón:
              </p>
              <div className="space-y-3.5 pl-1">
                {day.oracion_fieles.map((pet, idx) => (
                  <div key={idx} className="space-y-1">
                    <p className="text-[#1A1A1A]">
                      <span className="text-[#9E1B1B] mr-2">❖</span>
                      {pet}
                    </p>
                    <p className="pl-5 assembly-response text-[17.5px]">
                      <span className="rubric mr-1.5">℟.</span>Te rogamos, óyenos.
                    </p>
                  </div>
                ))}
              </div>
              <p className="priest-voice pt-2">
                Escucha, Padre, las oraciones de tu pueblo y concédenos lo que con fe te hemos pedido. Por Jesucristo, nuestro Señor.
              </p>
              <p className="assembly-response pl-4">
                <span className="rubric mr-1.5">℟.</span>Amén.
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

          {/* Presentación de Dones — con todas las rúbricas y oraciones privadas del sacerdote */}
          <div className="space-y-3.5">
            <p className="rubric text-[14px]">
              El sacerdote, de pie ante el altar, toma la patena con el pan y, manteniéndola un poco elevada sobre el altar, dice en voz baja (o en voz alta si no hay canto):
            </p>
            <p className="priest-voice">
              Bendito seas, Señor, Dios del universo, por este pan, fruto de la tierra y del trabajo del hombre, que recibimos de tu generosidad y ahora te presentamos; él será para nosotros pan de vida.
            </p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5">℟.</span>Bendito seas por siempre, Señor.
            </p>

            {/* Mezcla del agua y el vino en secreto */}
            <div className="pl-3.5 border-l border-[#E0D8CC] space-y-1 pt-1">
              <p className="rubric text-[13.5px]">
                El diácono, o el sacerdote, echa vino y un poco de agua en el cáliz, diciendo en secreto:
              </p>
              <p className="priest-voice text-[16px] leading-relaxed opacity-90">
                El agua unida al vino sea signo de nuestra participación en la vida divina de quien ha querido compartir nuestra condición humana.
              </p>
            </div>

            <p className="rubric text-[14px] pt-1">
              Después el sacerdote toma el cáliz y, manteniéndolo un poco elevado sobre el altar, dice en voz baja:
            </p>
            <p className="priest-voice">
              Bendito seas, Señor, Dios del universo, por este vino, fruto de la vid y del trabajo del hombre, que recibimos de tu generosidad y ahora te presentamos; él será para nosotros bebida de salvación.
            </p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5">℟.</span>Bendito seas por siempre, Señor.
            </p>

            {/* Oración de humildad (In spiritu humilitatis) + Lavatorio (Lavabo) */}
            <div className="pl-3.5 border-l border-[#E0D8CC] space-y-2.5 pt-1">
              <div className="space-y-0.5">
                <p className="rubric text-[13.5px]">
                  A continuación, el sacerdote, inclinado profundamente, dice en secreto:
                </p>
                <p className="priest-voice text-[16px] leading-relaxed opacity-90">
                  Acepta, Señor, nuestro corazón contrito y nuestro espíritu humilde; que éste sea hoy nuestro sacrificio y que sea agradable en tu presencia, Señor, Dios nuestro.
                </p>
              </div>
              <div className="space-y-0.5">
                <p className="rubric text-[13.5px]">
                  Luego, de pie a un lado del altar, se lava las manos, diciendo en secreto:
                </p>
                <p className="priest-voice text-[16px] leading-relaxed opacity-90">
                  Lava del todo mi delito, Señor, y limpia mi pecado.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <p className="rubric text-[14px]">
              Después, de pie en el centro del altar, de cara al pueblo, extendiendo y juntando las manos, dice:
            </p>
            <p className="priest-voice font-semibold">
              Oren, hermanos, para que este sacrificio, mío y de ustedes, sea agradable a Dios, Padre todopoderoso.
            </p>
            <p className="rubric text-[13.5px]">El pueblo se pone de pie y responde:</p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5">℟.</span>El Señor reciba de tus manos este sacrificio, para alabanza y gloria de su nombre, para nuestro bien y el de toda su santa Iglesia.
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

          {/* Prefacio Propio y Plegaria Eucarística sugerida según la liturgia del día */}
          <div className="space-y-5 pt-2">
            <MissalDivider symbol="✠" label="Prefacio y Plegaria Eucarística" vigilia={isVigiliaMode} />

            {/* Indicación litúrgica propia del día — Sin caja gris, directo sobre vitela */}
            <div className="pl-3.5 border-l-2 border-[#B89758] space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
                  {properEucharist.plegariaSugerida}
                </span>
                <span className="rubric text-sm">De pie</span>
              </div>
              <p className="rubric text-[14.5px] leading-snug">{properEucharist.notaPlegaria}</p>
            </div>

            {/* Diálogo del Prefacio — Cada ℣. y ℟. en su propio renglón */}
            <div className="space-y-2.5 text-[18px]">
              <div className="space-y-0.5">
                <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>El Señor esté con ustedes.</p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Y con tu espíritu.</p>
              </div>
              <div className="space-y-0.5">
                <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Levantemos el corazón.</p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Lo tenemos levantado hacia el Señor.</p>
              </div>
              <div className="space-y-0.5">
                <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Demos gracias al Señor, nuestro Dios.</p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Es justo y necesario.</p>
              </div>
            </div>

            {/* Prefacio propio íntegro del Misal Romano Mexicano — con selector discreto de opciones */}
            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
                  {activePreface.titulo}
                </span>
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="rubric text-sm">{activePreface.subtitulo}</span>
                  {properEucharist.prefaciosOpciones.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setPrefaceOffset((o) => o + 1)}
                      className="rubric text-xs underline decoration-[#9E1B1B]/40 hover:decoration-[#9E1B1B] cursor-pointer no-print shrink-0"
                      title="Alternar entre los prefacios oficiales de este tiempo"
                    >
                      · otro prefacio
                    </button>
                  )}
                </div>
              </div>
              <MissalParagraph
                text={activePreface.texto}
                className="priest-voice missal-prose whitespace-pre-line"
              />
            </div>

            {/* Santo — Colometría poética sin caja comprimida */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center justify-between">
                <span className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">Santo</span>
                <span className="rubric text-sm">Se canta o se recita</span>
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

              <p className="pl-3.5 border-l-2 border-[#B89758]/70 font-serif text-[18.5px] leading-[1.7] text-[#1A1A1A]">
                Santo, Santo, Santo es el Señor, Dios del Universo.
                <br />
                Llenos están el cielo y la tierra de tu gloria.
                <br />
                Hosanna en el cielo.
                <br />
                Bendito el que viene en el nombre del Señor.
                <br />
                Hosanna en el cielo.
              </p>
            </div>

            {/* Plegaria Eucarística completa en su orden litúrgico exacto (con «Reunidos en comunión» propio en su sitio canónico y todas las rúbricas del Misal Romano) */}
            <div className="space-y-4 pt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E0D8CC] pb-2">
                <span className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
                  {PLEGARIA_EUCARISTICA_DATA[selectedCanon].title.es}
                </span>
                <span className="rubric text-xs flex flex-wrap items-center gap-x-2.5 gap-y-1 no-print">
                  {CANON_SELECTOR_LIST.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setSelectedCanon(item.key)}
                      title={item.tooltipEs}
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
                lang="es"
                communicantesOverride={selectedCanon === 'canon1' ? properEucharist.communicantes : undefined}
                vigilia={isVigiliaMode}
              />
            </div>
          </div>
        </section>

        {/* IV. RITO DE LA COMUNIÓN (oculto en pestaña Solo Palabra) */}
        <section id="rito-comunion" className={`space-y-7 pt-4 ${activeTab === 'palabra' ? 'hidden' : ''}`}>
          <div className="space-y-1">
            <ArabesqueDivider label="IV. Rito de la Comunión" color={day.color} vigilia={isVigiliaMode} />
            <div className="text-right">
              <span className="rubric text-sm">De pie</span>
            </div>
          </div>

          {/* Padre Nuestro + Embolismo + Doxología del Pueblo en colometría litúrgica */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="rubric text-sm">El sacerdote invita a la oración del Señor:</span>
              <span className="rubric text-xs flex items-center gap-2 no-print">
                {OUR_FATHER_INTROS_ES.map((opt, idx) => (
                  <button
                    key={opt.roman}
                    type="button"
                    onClick={() => setOurFatherIdx(idx)}
                    title={opt.labelEs}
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
            <p className="priest-voice">
              {OUR_FATHER_INTROS_ES[ourFatherIdx].linesEs.map((line, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </React.Fragment>
              ))}
            </p>
            <p className="pl-3.5 border-l-2 border-[#B89758]/70 font-serif text-[18.5px] leading-[1.72] text-[#1A1A1A]">
              Padre nuestro, que estás en el cielo,
              <br />
              santificado sea tu Nombre;
              <br />
              venga a nosotros tu Reino;
              <br />
              hágase tu voluntad en la tierra como en el cielo.
              <br />
              Danos hoy nuestro pan de cada día;
              <br />
              perdona nuestras ofensas,
              <br />
              como también nosotros perdonamos a los que nos ofenden;
              <br />
              no nos dejes caer en la tentación,
              <br />
              y líbranos del mal.
            </p>
            <div className="rubric pt-1">El sacerdote, con las manos extendidas, prosigue él solo:</div>
            <p className="priest-voice">
              Líbranos de todos los males, Señor,
              <br />
              y concédenos la paz en nuestros días,
              <br />
              para que, ayudados por tu misericordia,
              <br />
              vivamos siempre libres de pecado
              <br />
              y protegidos de toda perturbación,
              <br />
              mientras esperamos la gloriosa venida
              <br />
              de nuestro Salvador Jesucristo.
            </p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5">℟.</span>Tuyo es el reino,
              <br />
              tuyo el poder y la gloria, por siempre, Señor.
            </p>
          </div>

          {/* Rito de la Paz — completo con la oración por la paz y rúbricas */}
          <div className="space-y-2.5 pt-2">
            <MissalDivider symbol="❖" label="Rito de la Paz" vigilia={isVigiliaMode} />
            <div className="rubric">Después, el sacerdote, con las manos extendidas, dice en voz alta:</div>
            <p className="priest-voice">
              Señor Jesucristo, que dijiste a tus apóstoles:
              <br />
              «La paz les dejo, mi paz les doy»,
              <br />
              no tengas en cuenta nuestros pecados,
              <br />
              sino la fe de tu Iglesia,
              <br />
              y, conforme a tu palabra,
              <br />
              concédele la paz y la unidad.
            </p>
            <div className="rubric">Junta las manos:</div>
            <p className="priest-voice">Tú que vives y reinas por los siglos de los siglos.</p>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5">℟.</span>Amén.
            </p>
            <div className="rubric pt-1">El sacerdote, extendiendo y juntando las manos, añade:</div>
            <div className="space-y-0.5">
              <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>La paz del Señor esté siempre con ustedes.</p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Y con tu espíritu.</p>
            </div>
            <div className="rubric">Luego, si se juzga oportuno, el diácono, o el sacerdote, añade:</div>
            <p className="priest-voice">Dense fraternalmente la paz.</p>
          </div>

          {/* Fracción del Pan (Inmixtión) + Cordero de Dios */}
          <div className="space-y-3 pt-2">
            <MissalDivider symbol="❖" label="Fracción del Pan y Cordero de Dios" vigilia={isVigiliaMode} />

            {/* Oración secreta de la Inmixtión */}
            <div className="pl-3.5 border-l border-[#E0D8CC] space-y-1">
              <p className="rubric text-[13.5px]">
                El sacerdote toma el pan consagrado, lo parte sobre la patena y deja caer una parte del mismo en el cáliz, diciendo en secreto:
              </p>
              <p className="priest-voice text-[16px] leading-relaxed opacity-90">
                El Cuerpo y la Sangre de nuestro Señor Jesucristo, unidos en este cáliz, sean para nosotros alimento de vida eterna.
              </p>
            </div>

            {showInlineChants && currentCantos.cordero && (
              <InlineCantoCard
                momentoLabel="Canto del Cordero de Dios"
                cantoTitle={currentCantos.cordero}
                momentoKey="cordero"
                onOpenModal={setSelectedCantoModal}
                onChangeCanto={setChangingMomento}
                defaultExpanded={true}
              />
            )}

            <div className="rubric">Mientras tanto se canta o se dice:</div>
            <div className="space-y-3 pl-1">
              <div className="space-y-0.5">
                <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Cordero de Dios, que quitas el pecado del mundo,</p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>ten piedad de nosotros.</p>
              </div>
              <div className="space-y-0.5">
                <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Cordero de Dios, que quitas el pecado del mundo,</p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>ten piedad de nosotros.</p>
              </div>
              <div className="space-y-0.5">
                <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Cordero de Dios, que quitas el pecado del mundo,</p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>danos la paz.</p>
              </div>
            </div>

            {/* Oración privada de preparación para la Comunión (2 fórmulas oficiales) */}
            <div className="pl-3.5 border-l border-[#E0D8CC] space-y-1 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="rubric text-[13.5px]">
                  A continuación, el sacerdote, con las manos juntas, dice en secreto:
                </p>
                <span className="rubric text-xs flex items-center gap-2 no-print">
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
              <p className="priest-voice text-[16px] leading-relaxed opacity-90">
                {PRIVATE_COMMUNION_PRAYERS[privateCommIdx].es}
              </p>
            </div>
          </div>

          {/* Invitación a la Comunión + Comunión privada del sacerdote */}
          <div className="space-y-2.5 pt-2">
            <div className="rubric">
              El sacerdote hace genuflexión, toma el pan consagrado y, sosteniéndolo un poco elevado sobre la patena o sobre el cáliz, de cara al pueblo, dice en voz alta:
            </div>
            <p className="priest-voice">
              Éste es el Cordero de Dios,
              <br />
              que quita el pecado del mundo.
              <br />
              Dichosos los invitados a la cena del Señor.
            </p>
            <div className="rubric">Y, juntamente con el pueblo, añade:</div>
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5">℟.</span>Señor, no soy digno
              <br />
              de que entres en mi casa,
              <br />
              pero una palabra tuya
              <br />
              bastará para sanarme.
            </p>

            {/* Comunión privada del Sacerdote + Purificación */}
            <div className="pl-3.5 border-l border-[#E0D8CC] space-y-2 pt-2">
              <div className="space-y-0.5">
                <p className="rubric text-[13.5px]">
                  El sacerdote, vuelto hacia el altar, dice en secreto:
                </p>
                <p className="priest-voice text-[16px] opacity-90">
                  El Cuerpo de Cristo me guarde para la vida eterna.
                </p>
                <p className="rubric text-[13.5px]">
                  Y comulga reverentemente el Cuerpo de Cristo. Después toma el cáliz y dice en secreto:
                </p>
                <p className="priest-voice text-[16px] opacity-90">
                  La Sangre de Cristo me guarde para la vida eterna.
                </p>
                <p className="rubric text-[13.5px]">
                  Y bebe reverentemente la Sangre de Cristo. Luego distribuye la Comunión a los fieles diciendo a cada uno: «El Cuerpo de Cristo.» ℟. «Amén.»
                </p>
              </div>
              <div className="space-y-0.5 pt-1">
                <p className="rubric text-[13.5px]">
                  Mientras purifica la patena sobre el cáliz y el mismo cáliz, dice en secreto:
                </p>
                <p className="priest-voice text-[16px] leading-relaxed opacity-90">
                  Haz, Señor, que recibamos con un corazón limpio el alimento que acabamos de tomar, y que el don que nos haces en esta vida nos aproveche para la eterna.
                </p>
              </div>
            </div>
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
            <div className="pl-3.5 border-l-2 border-[#9E1B1B]/65 space-y-1">
              <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
                Antífona de la Comunión
              </span>
              <p className="text-[#1A1A1A] italic font-serif text-[18.5px] leading-[1.68]">{day.antifona_comunion}</p>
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
        <section id="ritos-conclusion" className={`space-y-5 pt-4 ${activeTab === 'palabra' ? 'hidden' : ''}`}>
          <div className="space-y-1">
            <ArabesqueDivider label="V. Ritos de Conclusión" color={day.color} vigilia={isVigiliaMode} />
            <div className="text-right">
              <span className="rubric text-sm">De pie</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-0.5">
              <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>El Señor esté con ustedes.</p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Y con tu espíritu.</p>
            </div>

            {/* Bendición Solemne propia del tiempo litúrgico (si aplica) */}
            {properEucharist.bendicionSolemne && (
              <div className="pl-3.5 border-l-2 border-[#B89758] space-y-3 py-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
                    {properEucharist.bendicionSolemne.titulo}
                  </span>
                  <span className="rubric text-xs">Opcional · Misal Romano</span>
                </div>
                <p className="rubric text-[15px]">Inclínense para recibir la bendición.</p>
                <div className="space-y-3 text-[17.5px]">
                  {properEucharist.bendicionSolemne.invocaciones.map((inv, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <p className="priest-voice">{inv}</p>
                      <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-1">
              <p className="rubric text-[14px]">El sacerdote bendice al pueblo, diciendo:</p>
              <p className="priest-voice">
                Y la bendición de Dios todopoderoso,
                <br />
                Padre, Hijo <strong className="text-[#9E1B1B]">✠</strong> y Espíritu Santo,
                <br />
                descienda sobre ustedes y permanezca para siempre.
              </p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
            </div>
            
            <div className="space-y-1 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="rubric text-[14px]">Después el diácono, o el mismo sacerdote, con las manos juntas, despide al pueblo:</span>
                <span className="rubric text-xs flex items-center gap-2 no-print">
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
              <p className="priest-voice">{DISMISSAL_FORMULAS[dismissalIdx].es}</p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Demos gracias a Dios.</p>
              <p className="rubric text-[13.5px] pt-1">
                Después el sacerdote besa con veneración el altar, como al principio; hecha la debida reverencia con los ministros, se retira a la sacristía.
              </p>
            </div>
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
        </>
        )}

      </IlluminatedMissalFrame>
      )}

      {/* MODAL: VER ACORDES Y LETRA DEL CANTO */}
      {selectedCantoModal && (
        <div className="fixed inset-0 z-50 bg-[#1A1512]/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF8F5] max-w-2xl w-full rounded-sm border border-[#B89758]/60 shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto font-sans animate-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between border-b border-[#E0D8CC] pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded-xs bg-[#9E1B1B]/10 text-[#9E1B1B] font-bold text-[10px] uppercase tracking-wider">
                    {selectedCantoModal.momento || (lang === 'en' ? 'Liturgical Hymn' : 'Canto Litúrgico')}
                  </span>
                  <span className="text-xs text-[#6B5D4D] italic font-serif">
                    {selectedCantoModal.tiempo}
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                  {selectedCantoModal.titulo}
                </h2>
                {selectedCantoModal.autor && (
                  <p className="text-xs text-[#6B5D4D] italic font-serif">
                    {lang === 'en' ? 'Composer' : 'Autor'}: {selectedCantoModal.autor}
                  </p>
                )}
              </div>

              <button
                onClick={() => setSelectedCantoModal(null)}
                className="p-1 rounded-sm text-[#777] hover:text-[#1A1A1A] hover:bg-[#EAE5DC] transition cursor-pointer"
                aria-label={lang === 'en' ? 'Close' : 'Cerrar'}
              >
                <X size={20} />
              </button>
            </div>

            {/* Chords & Transposition Bar */}
            <div className="bg-[#F2EFE9] p-3.5 rounded-sm border border-[#E0D8CC] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#9E1B1B]">
                  {lang === 'en' ? 'Key:' : 'Tonalidad:'}
                </span>
                <span className="font-mono font-semibold text-[#1A1A1A]">
                  {selectedCantoModal.tonalidad || (lang === 'en' ? 'D Major (D)' : 'Re Mayor (D)')}
                </span>
                {transposeSemi !== 0 && (
                  <span className="text-[#9E1B1B] font-bold">
                    ({transposeSemi > 0 ? `+${transposeSemi}` : transposeSemi}{' '}
                    {lang === 'en' ? 'semitones' : 'semitonos'})
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[#6B5D4D]">
                  {lang === 'en' ? 'Transpose:' : 'Transportar:'}
                </span>
                <button
                  type="button"
                  onClick={() => setTransposeSemi((prev) => prev - 1)}
                  className="w-6 h-6 rounded-xs bg-[#FAF8F5] border border-[#D9D1C3] hover:bg-[#EAE5DC] font-bold text-center text-[#1A1A1A] cursor-pointer"
                >
                  -
                </button>
                <button
                  type="button"
                  onClick={() => setTransposeSemi((prev) => prev + 1)}
                  className="w-6 h-6 rounded-xs bg-[#FAF8F5] border border-[#D9D1C3] hover:bg-[#EAE5DC] font-bold text-center text-[#1A1A1A] cursor-pointer"
                >
                  +
                </button>
                {transposeSemi !== 0 && (
                  <button
                    type="button"
                    onClick={() => setTransposeSemi(0)}
                    className="text-[10px] text-[#9E1B1B] underline ml-1 cursor-pointer"
                  >
                    {lang === 'en' ? 'Reset' : 'Restablecer'}
                  </button>
                )}
              </div>
            </div>

            {/* Lyrics with Chords */}
            <div className="bg-[#FAF8F5] p-6 rounded-sm border border-[#E0D8CC] font-mono text-sm leading-relaxed whitespace-pre-line text-[#1A1A1A]">
              {transposeModalText(selectedCantoModal.letra, transposeSemi)}
            </div>

            {/* Footer Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-[#E0D8CC]">
              <a
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                  selectedCantoModal.youtubeQuery ||
                    (lang === 'en'
                      ? `${selectedCantoModal.titulo} catholic choir hymn`
                      : `${selectedCantoModal.titulo} canto catolico misa`)
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-sm text-xs font-bold bg-[#9E1B1B] text-[#FAF8F5] hover:bg-[#7A1313] transition w-full sm:w-auto justify-center"
              >
                <Play size={13} fill="currentColor" />
                <span>{lang === 'en' ? 'Listen on YouTube' : 'Escuchar en YouTube'}</span>
                <ExternalLink size={12} />
              </a>

              <button
                type="button"
                onClick={() => setSelectedCantoModal(null)}
                className="px-5 py-2 rounded-sm text-xs font-bold bg-[#1A1A1A] text-[#FAF8F5] hover:bg-[#2D2926] transition w-full sm:w-auto text-center cursor-pointer"
              >
                {lang === 'en' ? 'Close' : 'Cerrar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: CAMBIAR CANTO (Bilingüe ES / EN con buscador estacional y YouTube) */}
      {changingMomento && (() => {
        const activeMomentObj = musicMomentsList.find((item) => item.key === changingMomento);
        const queryNorm = musicSearchTerm.trim().toLowerCase();
        const filteredPickerSongs = sortedPickerCatalog.filter((c) => {
          if (!queryNorm) return true;
          return (
            c.titulo.toLowerCase().includes(queryNorm) ||
            c.letra.toLowerCase().includes(queryNorm) ||
            (c.momento && c.momento.toLowerCase().includes(queryNorm)) ||
            (c.tiempo && c.tiempo.toLowerCase().includes(queryNorm)) ||
            (c.autor && c.autor.toLowerCase().includes(queryNorm))
          );
        });

        return (
          <div className="fixed inset-0 z-50 bg-[#1A1512]/75 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-[#FAF8F5] max-w-xl w-full rounded-sm border border-[#B89758]/60 shadow-2xl p-6 space-y-4 max-h-[85vh] flex flex-col font-sans animate-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between border-b border-[#E0D8CC] pb-3">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">
                    {lang === 'en' ? 'Select Hymn for:' : 'Seleccionar Canto para:'}{' '}
                    <span className="text-[#9E1B1B]">
                      {activeMomentObj ? activeMomentObj.label : changingMomento}
                    </span>
                  </h3>
                  <p className="text-xs text-[#6B5D4D] italic font-serif">
                    {lang === 'en'
                      ? `Showing ${activeCatalog.length} Catholic hymns in English · ${translateSeasonEn(day.tiempo_liturgico)} prioritized first`
                      : `Mostrando ${activeCatalog.length} cantos del repertorio · ${day.tiempo_liturgico} priorizado primero`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setChangingMomento(null);
                    setMusicSearchTerm('');
                  }}
                  className="p-1 text-[#777] hover:text-[#1A1A1A] cursor-pointer"
                  aria-label={lang === 'en' ? 'Close' : 'Cerrar'}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Search Input */}
              <div className="relative">
                <Search size={14} className="absolute left-3 top-2.5 text-[#777]" />
                <input
                  type="text"
                  placeholder={
                    lang === 'en'
                      ? 'Search hymn by title, lyrics, season, or composer...'
                      : 'Buscar canto por título, letra, tiempo o autor...'
                  }
                  value={musicSearchTerm}
                  onChange={(e) => setMusicSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-8 py-2 text-xs text-[#1A1A1A] bg-[#F2EFE9] border border-[#E0D8CC] rounded-sm focus:outline-none focus:border-[#9E1B1B]"
                />
                {musicSearchTerm && (
                  <button
                    type="button"
                    onClick={() => setMusicSearchTerm('')}
                    className="absolute right-2.5 top-2.5 text-[#777] hover:text-[#1A1A1A] cursor-pointer"
                    aria-label={lang === 'en' ? 'Clear search' : 'Limpiar búsqueda'}
                  >
                    <X size={13} />
                  </button>
                )}
              </div>

              {/* Direct custom title & YouTube search row when typing */}
              {musicSearchTerm.trim().length > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-[#F2EFE9] border border-[#B89758]/40 rounded-sm text-xs">
                  <button
                    type="button"
                    onClick={() => handleUpdateCantoForMomento(changingMomento, musicSearchTerm.trim())}
                    className="text-left font-serif font-semibold text-[#9E1B1B] hover:underline cursor-pointer"
                  >
                    {lang === 'en'
                      ? `+ Use custom title: "${musicSearchTerm.trim()}"`
                      : `+ Usar título personalizado: «${musicSearchTerm.trim()}»`}
                  </button>
                  <a
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                      lang === 'en'
                        ? `${musicSearchTerm.trim()} catholic hymn choir`
                        : `${musicSearchTerm.trim()} canto catolico misa`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9E1B1B] hover:underline"
                  >
                    <Play size={11} fill="currentColor" />
                    <span>{lang === 'en' ? 'YouTube' : 'Buscar en YouTube'}</span>
                    <ExternalLink size={10} />
                  </a>
                </div>
              )}

              {/* Songs List */}
              <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                {filteredPickerSongs.length === 0 ? (
                  <div className="py-8 text-center space-y-3">
                    <p className="font-serif italic text-sm text-[#6B5D4D]">
                      {lang === 'en'
                        ? `No hymns found in the catalog for "${musicSearchTerm}".`
                        : `No se encontraron cantos en el repertorio para «${musicSearchTerm}».`}
                    </p>
                    <a
                      href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                        lang === 'en'
                          ? `${musicSearchTerm} catholic hymn`
                          : `${musicSearchTerm} canto catolico`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-missal inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs"
                    >
                      <Play size={12} fill="currentColor" />
                      <span>
                        {lang === 'en'
                          ? `Search "${musicSearchTerm}" on YouTube`
                          : `Buscar «${musicSearchTerm}» en YouTube`}
                      </span>
                      <ExternalLink size={11} />
                    </a>
                  </div>
                ) : (
                  filteredPickerSongs.map((c) => {
                    const isSeasonProper = matchCantoSeason(c, daySeasonId);
                    return (
                      <div
                        key={c.id}
                        className="p-3 bg-[#F2EFE9] hover:bg-[#EAE4D9] border border-[#E0D8CC] rounded-sm transition flex items-center justify-between gap-3 cursor-pointer"
                        onClick={() => handleUpdateCantoForMomento(changingMomento, c.titulo)}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {isSeasonProper && (
                              <span
                                className="text-[10px] font-bold uppercase tracking-wider text-[#9E1B1B]"
                                title={lang === 'en' ? 'Proper for today’s season' : 'Propio del tiempo litúrgico'}
                              >
                                ✠ {lang === 'en' ? 'Season' : 'Propio'}
                              </span>
                            )}
                            <p className="font-serif font-bold text-sm text-[#1A1A1A] truncate">{c.titulo}</p>
                          </div>
                          <p className="text-[11px] text-[#6B5D4D]">
                            {c.momento} · {c.tiempo}
                            {c.tonalidad ? ` · ${c.tonalidad}` : ''}
                            {c.autor ? ` · ${c.autor}` : ''}
                          </p>
                        </div>

                        <button
                          type="button"
                          className="px-2.5 py-1 bg-[#9E1B1B] text-[#FAF8F5] text-xs font-bold rounded-xs shrink-0 cursor-pointer"
                        >
                          {lang === 'en' ? 'Select' : 'Elegir'}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="pt-2 border-t border-[#E0D8CC] flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setChangingMomento(null);
                    setMusicSearchTerm('');
                  }}
                  className="px-4 py-1.5 text-xs text-[#6B5D4D] hover:text-[#1A1A1A] cursor-pointer"
                >
                  {lang === 'en' ? 'Cancel' : 'Cancelar'}
                </button>
              </div>
            </div>
          </div>
        );
      })()}

    </div>
  );
};
