import React, { useEffect, useState } from 'react';
import {
  Baby,
  Flame,
  Heart,
  ShieldCheck,
  Cross,
  Award,
  Sparkles,
  Users,
  Printer,
  Sliders,
  Wine,
  Church,
  Sun,
  HandHeart,
  BookMarked,
  Shirt,
} from 'lucide-react';
import {
  SacramentoType,
  BautismoParams,
  PrimeraComunionParams,
  MatrimonioParams,
  ExequiasParams,
  XVAñosParams,
  ConfirmacionParams,
  LiturgicalColor,
} from '../../types/liturgia';
import { MatrimonioRitualView } from './MatrimonioRitualView';
import { XVAñosRitualView } from './XVAñosRitualView';
import { ConfirmacionRitualView } from './ConfirmacionRitualView';
import { PrimeraComunionRitualView } from './PrimeraComunionRitualView';
import {
  BautismoRiteBody,
  ExequiasRiteBody,
  UncionRiteBody,
  ReconciliacionRiteBody,
  OrdenRiteBody,
  UncionParams,
  ReconciliacionParams,
  OrdenParams,
} from './SacramentosInlineRites';
import {
  SantisimoRiteBody,
  ComunionEnfermosRiteBody,
  BendicionalRiteBody,
  RevestirseRiteBody,
} from './BendicionalRites';
import { IlluminatedMissalFrame } from '../sacred/IlluminatedMissalFrame';
import { GothicArabicRosette, getLiturgicalLuxTheme } from '../sacred/SacredOrnaments';

interface SacramentosViewProps {
  initialType?: SacramentoType;
  onOpenImpresor: () => void;
  lang?: 'es' | 'en';
  isVigiliaMode?: boolean;
}

const CHAPEL_PRESETS_ES = [
  'Parroquia San Pedro Apóstol',
  'Capilla Nuestra Señora de Fátima',
  'Capilla El Señor de la Misericordia',
  'Capilla Sagrado Corazón',
  'Capilla San Judas Tadeo',
  'Capilla Nuestra Señora del Rosario',
];

const CHAPEL_PRESETS_EN = [
  'St. Peter the Apostle Parish',
  'Our Lady of Fatima Chapel',
  'Divine Mercy Chapel',
  'Sacred Heart Chapel',
  'St. Jude Thaddeus Chapel',
  'Our Lady of the Rosary Chapel',
];

interface RiteMeta {
  id: SacramentoType;
  labelEs: string;
  labelEn: string;
  titleEs: string;
  titleEn: string;
  subtitleEs: string;
  subtitleEn: string;
  color: LiturgicalColor;
  icon: React.FC<{ size?: number; className?: string }>;
}

const SACRAMENTOS_META: RiteMeta[] = [
  {
    id: 'bautismo',
    labelEs: 'Bautismo',
    labelEn: 'Baptism',
    titleEs: 'Ritual del Bautismo de Niños',
    titleEn: 'Order of Baptism of Children',
    subtitleEs: 'Rituale Romanum · Puerta de los Sacramentos',
    subtitleEn: 'Roman Ritual · Gateway to the Sacraments',
    color: 'Blanco',
    icon: Baby,
  },
  {
    id: 'primeracomunion',
    labelEs: '1ª Comunión',
    labelEn: '1st Communion',
    titleEs: 'Misa de Primera Comunión',
    titleEn: 'First Holy Communion Mass',
    subtitleEs: 'Esquema Canónico Bilingüe · Pan de Vida',
    subtitleEn: 'Bilingual Canonical Order · Bread of Life',
    color: 'Blanco',
    icon: Wine,
  },
  {
    id: 'confirmacion',
    labelEs: 'Confirmación',
    labelEn: 'Confirmation',
    titleEs: 'Ritual de la Confirmación',
    titleEn: 'Order of Confirmation',
    subtitleEs: 'Pontificale Romanum · Don del Espíritu Santo',
    subtitleEn: 'Roman Pontifical · Gift of the Holy Spirit',
    color: 'Rojo',
    icon: Flame,
  },
  {
    id: 'matrimonio',
    labelEs: 'Matrimonio',
    labelEn: 'Matrimony',
    titleEs: 'Ritual del Matrimonio',
    titleEn: 'Order of Celebrating Matrimony',
    subtitleEs: 'Ordo Celebrandi Matrimonium · Alianza Nupcial',
    subtitleEn: 'Order of Celebrating Matrimony · Nuptial Covenant',
    color: 'Blanco',
    icon: Heart,
  },
  {
    id: 'reconciliacion',
    labelEs: 'Reconciliación',
    labelEn: 'Reconciliation',
    titleEs: 'Sacramento de la Reconciliación',
    titleEn: 'Sacrament of Penance',
    subtitleEs: 'Ordo Paenitentiae · Confesión Individual',
    subtitleEn: 'Order of Penance · Individual Confession',
    color: 'Morado',
    icon: ShieldCheck,
  },
  {
    id: 'uncion',
    labelEs: 'Unción Enfermos',
    labelEn: 'Anointing of Sick',
    titleEs: 'Unción de los Enfermos y Viático',
    titleEn: 'Anointing of the Sick & Viaticum',
    subtitleEs: 'Ordo Unctionis Infirmorum · Consuelo de Cristo',
    subtitleEn: 'Pastoral Care of the Sick · Comfort of Christ',
    color: 'Morado',
    icon: Cross,
  },
  {
    id: 'xvanos',
    labelEs: 'XV Años',
    labelEn: 'Quinceañera',
    titleEs: 'Acción de Gracias · XV Años',
    titleEn: 'Quinceañera Thanksgiving Mass',
    subtitleEs: 'Bendicional · Acción de Gracias y Consagración',
    subtitleEn: 'Book of Blessings · Thanksgiving & Consecration',
    color: 'Blanco',
    icon: Sparkles,
  },
  {
    id: 'exequias',
    labelEs: 'Exequias',
    labelEn: 'Funerals',
    titleEs: 'Ritual de Exequias Cristianas',
    titleEn: 'Order of Christian Funerals',
    subtitleEs: 'Ordo Exsequiarum · Esperanza de la Resurrección',
    subtitleEn: 'Order of Christian Funerals · Hope of Resurrection',
    color: 'Morado',
    icon: Users,
  },
  {
    id: 'orden',
    labelEs: 'Orden / Ministros',
    labelEn: 'Orders / Ministers',
    titleEs: 'Orden Sagrado y Envío de Ministros',
    titleEn: 'Holy Orders & Commissioning',
    subtitleEs: 'Pontificale Romanum · Servicio del Altar',
    subtitleEn: 'Roman Pontifical · Ministry of the Altar',
    color: 'Blanco',
    icon: Award,
  },
  {
    id: 'santisimo',
    labelEs: 'Santísimo',
    labelEn: 'Benediction',
    titleEs: 'Exposición y Bendición con el Santísimo',
    titleEn: 'Exposition & Benediction',
    subtitleEs: 'Culto Eucarístico fuera de la Misa · Hora Santa',
    subtitleEn: 'Eucharistic Worship Outside Mass · Holy Hour',
    color: 'Blanco',
    icon: Sun,
  },
  {
    id: 'comunion_enfermos',
    labelEs: 'Comunión Enfermos',
    labelEn: 'Communion Sick',
    titleEs: 'Comunión a los Enfermos',
    titleEn: 'Communion of the Sick',
    subtitleEs: 'Pastoral de Enfermos · Visita a Casa u Hospital',
    subtitleEn: 'Pastoral Care of the Sick · Home or Hospital',
    color: 'Blanco',
    icon: HandHeart,
  },
  {
    id: 'bendicional',
    labelEs: 'Bendicional',
    labelEn: 'Blessings',
    titleEs: 'Bendicional Parroquial',
    titleEn: 'Book of Blessings',
    subtitleEs: 'De Benedictionibus · Casas, Familias y Objetos',
    subtitleEn: 'De Benedictionibus · Homes, Families & Articles',
    color: 'Verde',
    icon: BookMarked,
  },
  {
    id: 'revestirse',
    labelEs: 'Revestirse',
    labelEn: 'Vesting Prayers',
    titleEs: 'Oraciones para Revestirse',
    titleEn: 'Sacristy Vesting Prayers',
    subtitleEs: 'Sacristía · Preparación del Celebrante (ES / EN / LA)',
    subtitleEn: 'Sacristy · Celebrant Preparation (ES / EN / LA)',
    color: 'Blanco',
    icon: Shirt,
  },
];

export const SacramentosView: React.FC<SacramentosViewProps> = ({
  initialType = 'bautismo',
  lang = 'es',
  isVigiliaMode = false,
}) => {
  const [activeSacramento, setActiveSacramento] = useState<SacramentoType>(initialType);
  const [showForm, setShowForm] = useState<boolean>(false);
  const isEn = lang === 'en';

  useEffect(() => {
    setActiveSacramento(initialType);
  }, [initialType]);

  // Estados personalizables para todos los sacramentos y rituales
  const [bautismoData, setBautismoData] = useState<BautismoParams>({
    nombreBebe: '',
    nombrePadres: '',
    nombrePadrinos: '',
    nombreCelebrante: '',
    nombreParroquia: 'Parroquia San Pedro Apóstol',
    fecha: new Date().toISOString().split('T')[0],
    enMisa: false,
  });

  const [matrimonioData, setMatrimonioData] = useState<MatrimonioParams>({
    nombreEsposo: '',
    nombreEsposa: '',
    nombrePadresNovio: '',
    nombrePadresNovia: '',
    nombrePadrinosAnillos: '',
    nombrePadrinosArras: '',
    nombrePadrinosLazo: '',
    nombrePadrinosFlores: '',
    nombreAmigosNovio: '',
    nombreAmigasNovia: '',
    nombreCelebrante: '',
    nombreParroquia: 'Parroquia San Pedro Apóstol',
    ciudadLugar: 'Allende, N.L.',
    nombreMusicos: '',
    fecha: '',
  });

  const [exequiasData, setExequiasData] = useState<ExequiasParams>({
    nombreDifunto: '',
    esAdulto: true,
    nombreFamiliares: '',
    nombreCelebrante: '',
    nombreParroquia: 'Parroquia San Pedro Apóstol',
    fecha: new Date().toISOString().split('T')[0],
    incluyeSepulcro: true,
  });

  const [xvAnosData, setXvAnosData] = useState<XVAñosParams>({
    nombreQuinceanera: '',
    nombrePadres: '',
    nombrePadrinosBibliaRosario: '',
    nombrePadrinosFlores: '',
    nombreCelebrante: '',
    nombreParroquia: 'Parroquia San Pedro Apóstol',
    ciudadLugar: 'Allende, N.L.',
    nombreMusicos: '',
    fecha: '',
  });

  const [confirmacionData, setConfirmacionData] = useState<ConfirmacionParams>({
    nombreObispo: '',
    nombrePastor: '',
    nombreVicario: '',
    nombreDiaconos: '',
    nombreCRE: '',
    nombreCatequistas: '',
    nombreCoro: '',
    nombreLectores: '',
    nombreMonaguillos: '',
    cantidadConfirmandos: '',
    nombreParroquia: 'Parroquia San Pedro Apóstol',
    parroquiaDireccion: '',
    ciudadLugar: 'Allende, N.L.',
    parroquiaTelefono: '',
    fecha: '',
    idiomaModo: 'bilingue',
  });

  const [primeraComunionData, setPrimeraComunionData] = useState<PrimeraComunionParams>({
    nombreParroquia: 'Parroquia San Pedro Apóstol',
    parroquiaDireccion: '',
    ciudadLugar: 'Allende, N.L.',
    parroquiaTelefono: '',
    nombreCelebrante: '',
    nombreDiaconos: '',
    nombreCRE: '',
    nombreCatequistas: '',
    nombreCoro: '',
    nombreLectores: '',
    nombreMonaguillos: '',
    nombreHospitalidad: '',
    cantidadNinos: '',
    generacion: '',
    fecha: '',
    idiomaModo: 'bilingue',
  });

  const [uncionData, setUncionData] = useState<UncionParams>({
    nombreEnfermo: '',
    nombreCelebrante: '',
    nombreParroquia: 'Parroquia San Pedro Apóstol',
    incluyeViatico: true,
  });

  const [reconciliacionData, setReconciliacionData] = useState<ReconciliacionParams>({
    nombreConfesor: '',
    nombreParroquia: 'Parroquia San Pedro Apóstol',
  });

  const [ordenData, setOrdenData] = useState<OrdenParams>({
    nombreCandidato: '',
    tipoMinisterio: 'presbiterado',
    nombreObispo: '',
    nombreParroquia: 'Parroquia San Pedro Apóstol',
  });

  const currentMeta =
    SACRAMENTOS_META.find((m) => m.id === activeSacramento) || SACRAMENTOS_META[0];
  const luxTheme = getLiturgicalLuxTheme(currentMeta.color);
  const presets = isEn ? CHAPEL_PRESETS_EN : CHAPEL_PRESETS_ES;

  const applyParishPreset = (parish: string) => {
    switch (activeSacramento) {
      case 'bautismo':
        setBautismoData((prev) => ({ ...prev, nombreParroquia: parish }));
        break;
      case 'primeracomunion':
        setPrimeraComunionData((prev) => ({ ...prev, nombreParroquia: parish }));
        break;
      case 'confirmacion':
        setConfirmacionData((prev) => ({ ...prev, nombreParroquia: parish }));
        break;
      case 'matrimonio':
        setMatrimonioData((prev) => ({ ...prev, nombreParroquia: parish }));
        break;
      case 'xvanos':
        setXvAnosData((prev) => ({ ...prev, nombreParroquia: parish }));
        break;
      case 'exequias':
        setExequiasData((prev) => ({ ...prev, nombreParroquia: parish }));
        break;
      case 'uncion':
        setUncionData((prev) => ({ ...prev, nombreParroquia: parish }));
        break;
      case 'reconciliacion':
        setReconciliacionData((prev) => ({ ...prev, nombreParroquia: parish }));
        break;
      case 'orden':
        setOrdenData((prev) => ({ ...prev, nombreParroquia: parish }));
        break;
      default:
        setBautismoData((prev) => ({ ...prev, nombreParroquia: parish }));
        break;
    }
  };

  const currentParishValue = (() => {
    switch (activeSacramento) {
      case 'bautismo':
        return bautismoData.nombreParroquia;
      case 'primeracomunion':
        return primeraComunionData.nombreParroquia;
      case 'confirmacion':
        return confirmacionData.nombreParroquia;
      case 'matrimonio':
        return matrimonioData.nombreParroquia;
      case 'xvanos':
        return xvAnosData.nombreParroquia;
      case 'exequias':
        return exequiasData.nombreParroquia;
      case 'uncion':
        return uncionData.nombreParroquia;
      case 'reconciliacion':
        return reconciliacionData.nombreParroquia;
      case 'orden':
        return ordenData.nombreParroquia;
      default:
        return bautismoData.nombreParroquia;
    }
  })();

  const inputClass =
    'w-full bg-white border border-[#D9D1C3] rounded-lg px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#9E1B1B]';

  return (
    <div className="space-y-6 font-serif">
      {/* ===================================================================== */}
      {/* PORTADA MONUMENTAL LUX NOVA (COHERENTE CON MISA Y ORDINARIO)          */}
      {/* ===================================================================== */}
      <div
        className="lux-pointed-arch lux-cathedral-pattern rounded-2xl text-[#FFF9EA] relative no-print"
        style={{ background: luxTheme.heroBg }}
      >
        <div className="pointer-events-none absolute -right-24 -top-24 sm:-right-16 sm:-top-16 w-[280px] h-[280px] opacity-40">
          <GothicArabicRosette color={currentMeta.color} className="w-full h-full lux-rosette-spin" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-xl border border-[#E8C36A]/30"
        />

        <div className="relative z-10 p-5 sm:p-8 space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="uppercase font-cinzel text-[10px] tracking-[0.26em] text-[#E8C36A] font-bold block">
                {isEn ? currentMeta.subtitleEn : currentMeta.subtitleEs}
              </span>
              <h1 className="font-cinzel-decorative text-2xl sm:text-4xl font-bold leading-tight text-[#FFF9EA]">
                {isEn ? currentMeta.titleEn : currentMeta.titleEs}
              </h1>
              <p className="text-xs sm:text-sm font-sans text-[#E8D5AE]">
                {isEn
                  ? 'Complete Roman Ritual scripts with parish/chapel personalization and clean PDF printing.'
                  : 'Guiones completos del Ritual Romano con personalización de parroquia, capillas y nombres.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-sans">
              <button
                type="button"
                onClick={() => setShowForm((v) => !v)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-[#FFF6E0] border border-[#E8C36A]/40 transition cursor-pointer"
              >
                <Sliders size={13} className="text-[#E8C36A]" />
                <span>
                  {showForm
                    ? isEn
                      ? 'Hide Names'
                      : 'Ocultar Datos'
                    : isEn
                      ? 'Personalize'
                      : 'Personalizar'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider bg-[#9E1B1B] hover:bg-[#7E1414] text-[#FFF6E0] border border-[#E8C36A]/60 transition shadow-sm cursor-pointer"
              >
                <Printer size={13} className="text-[#F5DFAA]" />
                <span>{isEn ? 'Print / PDF' : 'Imprimir / PDF'}</span>
              </button>
            </div>
          </div>

          {/* Selector de Rituales (Listones integrados en el Hero) */}
          <div className="pt-4 border-t border-[#E8C36A]/25 flex flex-wrap items-center gap-1.5 font-sans">
            {SACRAMENTOS_META.map((s) => {
              const Icon = s.icon;
              const isSelected = activeSacramento === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSacramento(s.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer border"
                  style={{
                    backgroundColor: isSelected ? luxTheme.gold : 'rgba(9, 12, 20, 0.45)',
                    color: isSelected ? '#1A130D' : '#F6E3B6',
                    borderColor: isSelected ? luxTheme.goldSoft : 'rgba(232, 195, 106, 0.32)',
                  }}
                >
                  <Icon size={13} />
                  <span>{isEn ? s.labelEn : s.labelEs}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* PANEL DE PERSONALIZACIÓN (CON ACCESO RÁPIDO A TODAS LAS CAPILLAS)     */}
      {/* ===================================================================== */}
      {showForm && (
        <div className="no-print max-w-4xl mx-auto rounded-xl border border-[#D4AF37]/45 bg-[#F5F0E4]/95 p-4 sm:p-5 space-y-4 font-sans text-xs shadow-sm animate-in fade-in duration-150">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4AF37]/30 pb-2.5">
            <h3 className="font-cinzel font-bold text-[#9E1B1B] uppercase tracking-[0.18em] text-[10px]">
              {isEn ? 'Parish, Chapel & Names' : 'Parroquia, Capilla y Nombres para el Ritual'}
            </h3>
            <span className="text-[#6E6357] text-[11px]">
              {isEn
                ? 'Inserted automatically into all prayers and rubrics'
                : 'Se insertan automáticamente en las oraciones y rúbricas'}
            </span>
          </div>

          {/* Acceso rápido para todas las capillas */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="inline-flex items-center gap-1 text-[#6E563B] font-semibold mr-1">
              <Church size={12} className="text-[#9E1B1B]" />
              {isEn ? 'Quick fill:' : 'Acceso rápido:'}
            </span>
            {presets.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => applyParishPreset(preset)}
                className={`px-2.5 py-1 rounded-full border transition cursor-pointer ${
                  currentParishValue === preset
                    ? 'bg-[#9E1B1B] text-white border-[#9E1B1B] font-semibold'
                    : 'bg-white/85 text-[#5C544B] border-[#D9D1C3] hover:border-[#9E1B1B]/60'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          {activeSacramento === 'bautismo' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Child’s Name:' : 'Nombre del Bautizando:'}
                </label>
                <input
                  type="text"
                  value={bautismoData.nombreBebe}
                  onChange={(e) => setBautismoData({ ...bautismoData, nombreBebe: e.target.value })}
                  placeholder={isEn ? 'e.g. Mateo Alejandro' : 'Ej. Mateo Alejandro'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Parents:' : 'Padres:'}
                </label>
                <input
                  type="text"
                  value={bautismoData.nombrePadres}
                  onChange={(e) => setBautismoData({ ...bautismoData, nombrePadres: e.target.value })}
                  placeholder={isEn ? 'Parents’ names' : 'Nombre de los padres'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Godparents:' : 'Padrinos:'}
                </label>
                <input
                  type="text"
                  value={bautismoData.nombrePadrinos}
                  onChange={(e) => setBautismoData({ ...bautismoData, nombrePadrinos: e.target.value })}
                  placeholder={isEn ? 'Godparents’ names' : 'Nombre de los padrinos'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Celebrant:' : 'Celebrante:'}
                </label>
                <input
                  type="text"
                  value={bautismoData.nombreCelebrante}
                  onChange={(e) => setBautismoData({ ...bautismoData, nombreCelebrante: e.target.value })}
                  placeholder="Pbro. Alan Lorenzo Sánchez"
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Parish or Chapel:' : 'Parroquia o Capilla:'}
                </label>
                <input
                  type="text"
                  value={bautismoData.nombreParroquia}
                  onChange={(e) => setBautismoData({ ...bautismoData, nombreParroquia: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {activeSacramento === 'exequias' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Deceased Name:' : 'Nombre del Difunto(a):'}
                </label>
                <input
                  type="text"
                  value={exequiasData.nombreDifunto}
                  onChange={(e) => setExequiasData({ ...exequiasData, nombreDifunto: e.target.value })}
                  placeholder={isEn ? 'Full name of the deceased' : 'Nombre completo'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Bereaved Family:' : 'Familiares:'}
                </label>
                <input
                  type="text"
                  value={exequiasData.nombreFamiliares}
                  onChange={(e) => setExequiasData({ ...exequiasData, nombreFamiliares: e.target.value })}
                  placeholder={isEn ? 'e.g. The Martínez Family' : 'Ej. Familia Martínez López'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Parish or Chapel:' : 'Parroquia o Capilla:'}
                </label>
                <input
                  type="text"
                  value={exequiasData.nombreParroquia}
                  onChange={(e) => setExequiasData({ ...exequiasData, nombreParroquia: e.target.value })}
                  className={inputClass}
                />
              </div>
              <label className="inline-flex items-center gap-2 text-[#333] cursor-pointer sm:col-span-2">
                <input
                  type="checkbox"
                  checked={exequiasData.incluyeSepulcro}
                  onChange={(e) => setExequiasData({ ...exequiasData, incluyeSepulcro: e.target.checked })}
                  className="accent-[#9E1B1B]"
                />
                <span>{isEn ? 'Include Rite of Committal (Cemetery / Urn)' : 'Incluir Rito de Sepultura / Urna'}</span>
              </label>
            </div>
          )}

          {activeSacramento === 'uncion' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Sick Person’s Name:' : 'Nombre del Enfermo(a):'}
                </label>
                <input
                  type="text"
                  value={uncionData.nombreEnfermo}
                  onChange={(e) => setUncionData({ ...uncionData, nombreEnfermo: e.target.value })}
                  placeholder={isEn ? 'Name of the sick person' : 'Nombre del enfermo(a)'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Parish or Chapel:' : 'Parroquia o Capilla:'}
                </label>
                <input
                  type="text"
                  value={uncionData.nombreParroquia}
                  onChange={(e) => setUncionData({ ...uncionData, nombreParroquia: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div className="flex items-end pb-1">
                <label className="inline-flex items-center gap-2 text-[#333] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={uncionData.incluyeViatico}
                    onChange={(e) => setUncionData({ ...uncionData, incluyeViatico: e.target.checked })}
                    className="accent-[#9E1B1B]"
                  />
                  <span>{isEn ? 'Include Viaticum' : 'Incluir Viático'}</span>
                </label>
              </div>
            </div>
          )}

          {activeSacramento === 'reconciliacion' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Parish or Chapel:' : 'Parroquia o Capilla:'}
                </label>
                <input
                  type="text"
                  value={reconciliacionData.nombreParroquia}
                  onChange={(e) => setReconciliacionData({ ...reconciliacionData, nombreParroquia: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {activeSacramento === 'orden' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Candidate Name:' : 'Nombre del Candidato:'}
                </label>
                <input
                  type="text"
                  value={ordenData.nombreCandidato}
                  onChange={(e) => setOrdenData({ ...ordenData, nombreCandidato: e.target.value })}
                  placeholder="N."
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Ministry Type:' : 'Tipo de Rito:'}
                </label>
                <select
                  value={ordenData.tipoMinisterio}
                  onChange={(e) => setOrdenData({ ...ordenData, tipoMinisterio: e.target.value as any })}
                  className={inputClass}
                >
                  <option value="presbiterado">{isEn ? 'Presbyterate' : 'Presbiterado'}</option>
                  <option value="diaconado">{isEn ? 'Diaconate' : 'Diaconado'}</option>
                  <option value="ministros">{isEn ? 'Extraordinary Ministers' : 'Envío de Ministros'}</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Bishop / Celebrant:' : 'Obispo / Celebrante:'}
                </label>
                <input
                  type="text"
                  value={ordenData.nombreObispo}
                  onChange={(e) => setOrdenData({ ...ordenData, nombreObispo: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">
                  {isEn ? 'Parish or Chapel:' : 'Parroquia o Capilla:'}
                </label>
                <input
                  type="text"
                  value={ordenData.nombreParroquia}
                  onChange={(e) => setOrdenData({ ...ordenData, nombreParroquia: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {activeSacramento === 'primeracomunion' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">Celebrante:</label>
                <input
                  type="text"
                  value={primeraComunionData.nombreCelebrante}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, nombreCelebrante: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Parroquia / Capilla:</label>
                <input
                  type="text"
                  value={primeraComunionData.nombreParroquia}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, nombreParroquia: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Ciudad / Lugar:</label>
                <input
                  type="text"
                  value={primeraComunionData.ciudadLugar || ''}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, ciudadLugar: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Idioma del Guión:</label>
                <select
                  value={primeraComunionData.idiomaModo || 'bilingue'}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, idiomaModo: e.target.value as any })}
                  className={inputClass}
                >
                  <option value="bilingue">Bilingüe (ES / EN)</option>
                  <option value="espanol">Solo Español</option>
                  <option value="ingles">English Only</option>
                </select>
              </div>
            </div>
          )}

          {activeSacramento === 'confirmacion' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">Obispo Celebrante:</label>
                <input
                  type="text"
                  value={confirmacionData.nombreObispo}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, nombreObispo: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Párroco:</label>
                <input
                  type="text"
                  value={confirmacionData.nombrePastor}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, nombrePastor: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Parroquia / Capilla:</label>
                <input
                  type="text"
                  value={confirmacionData.nombreParroquia}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, nombreParroquia: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Idioma del Guión:</label>
                <select
                  value={confirmacionData.idiomaModo || 'bilingue'}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, idiomaModo: e.target.value as any })}
                  className={inputClass}
                >
                  <option value="bilingue">Bilingüe (ES / EN)</option>
                  <option value="espanol">Solo Español</option>
                  <option value="ingles">English Only</option>
                </select>
              </div>
            </div>
          )}

          {activeSacramento === 'matrimonio' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">Novio / Esposo:</label>
                <input
                  type="text"
                  value={matrimonioData.nombreEsposo}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreEsposo: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Novia / Esposa:</label>
                <input
                  type="text"
                  value={matrimonioData.nombreEsposa}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreEsposa: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Celebrante:</label>
                <input
                  type="text"
                  value={matrimonioData.nombreCelebrante}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreCelebrante: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Parroquia / Capilla:</label>
                <input
                  type="text"
                  value={matrimonioData.nombreParroquia}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreParroquia: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {activeSacramento === 'xvanos' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="font-semibold text-[#444] block mb-1">Quinceañera:</label>
                <input
                  type="text"
                  value={xvAnosData.nombreQuinceanera}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombreQuinceanera: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Padres:</label>
                <input
                  type="text"
                  value={xvAnosData.nombrePadres}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombrePadres: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Celebrante:</label>
                <input
                  type="text"
                  value={xvAnosData.nombreCelebrante}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombreCelebrante: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-semibold text-[#444] block mb-1">Parroquia / Capilla:</label>
                <input
                  type="text"
                  value={xvAnosData.nombreParroquia}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombreParroquia: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* CÓDICE ILUMINADO DEL RITUAL ROMANO (MISMA ESTÉTICA ORGÁNICA QUE MISA) */}
      {/* ===================================================================== */}
      <IlluminatedMissalFrame
        color={currentMeta.color}
        showArch={true}
        archTitle={isEn ? currentMeta.titleEn : currentMeta.titleEs}
        archSubtitle={isEn ? currentMeta.subtitleEn : currentMeta.subtitleEs}
        animKey={`ritual-${activeSacramento}-${lang}`}
        className="animate-in fade-in duration-200"
      >
        <div className="subsidio-solemne-root ritual-missal-canvas">
          {activeSacramento === 'bautismo' && (
            <BautismoRiteBody data={bautismoData} lang={lang} vigilia={isVigiliaMode} />
          )}

          {activeSacramento === 'primeracomunion' && (
            <PrimeraComunionRitualView data={primeraComunionData} />
          )}

          {activeSacramento === 'confirmacion' && (
            <ConfirmacionRitualView data={confirmacionData} />
          )}

          {activeSacramento === 'matrimonio' && <MatrimonioRitualView data={matrimonioData} />}

          {activeSacramento === 'xvanos' && <XVAñosRitualView data={xvAnosData} />}

          {activeSacramento === 'exequias' && (
            <ExequiasRiteBody data={exequiasData} lang={lang} vigilia={isVigiliaMode} />
          )}

          {activeSacramento === 'uncion' && (
            <UncionRiteBody data={uncionData} lang={lang} vigilia={isVigiliaMode} />
          )}

          {activeSacramento === 'reconciliacion' && (
            <ReconciliacionRiteBody data={reconciliacionData} lang={lang} vigilia={isVigiliaMode} />
          )}

          {activeSacramento === 'orden' && (
            <OrdenRiteBody data={ordenData} lang={lang} vigilia={isVigiliaMode} />
          )}

          {activeSacramento === 'santisimo' && (
            <SantisimoRiteBody lang={lang} vigilia={isVigiliaMode} parishName={currentParishValue} />
          )}

          {activeSacramento === 'comunion_enfermos' && (
            <ComunionEnfermosRiteBody lang={lang} vigilia={isVigiliaMode} parishName={currentParishValue} />
          )}

          {activeSacramento === 'bendicional' && (
            <BendicionalRiteBody lang={lang} vigilia={isVigiliaMode} parishName={currentParishValue} />
          )}

          {activeSacramento === 'revestirse' && (
            <RevestirseRiteBody lang={lang} vigilia={isVigiliaMode} parishName={currentParishValue} />
          )}
        </div>
      </IlluminatedMissalFrame>
    </div>
  );
};
