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
  Sliders,
  Wine,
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
import { BautismoRitualView } from './BautismoRitualView';
import { OrdenRitualView } from './OrdenRitualView';
import { ReconciliacionRitualView } from './ReconciliacionRitualView';
import { UncionRitualView } from './UncionRitualView';
import { ExequiasRitualView } from './ExequiasRitualView';
import {
  UncionParams,
  ReconciliacionParams,
  OrdenParams,
} from './SacramentosInlineRites';
import {
  SantisimoRiteBody,
  BendicionalRiteBody,
  RevestirseRiteBody,
} from './BendicionalRites';
import { IlluminatedMissalFrame } from '../sacred/IlluminatedMissalFrame';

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
    subtitleEs: 'Ordo Baptismi Parvulorum · Caps. I–IV (nn. 1–183)',
    subtitleEn: 'Roman Ritual · Chaps. I–IV & Pastoral Norms',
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
    subtitleEs: 'Pontificale Romanum · Caps. I–IV (nn. 1–66)',
    subtitleEn: 'Order of Confirmation · Chaps. I–IV (nn. 1–66)',
    color: 'Rojo',
    icon: Flame,
  },
  {
    id: 'matrimonio',
    labelEs: 'Matrimonio',
    labelEn: 'Matrimony',
    titleEs: 'Ritual del Matrimonio',
    titleEn: 'Order of Celebrating Matrimony',
    subtitleEs: 'Ordo Celebrandi Matrimonium · Caps. I–III (nn. 1–249)',
    subtitleEn: 'Order of Celebrating Matrimony · Chaps. I–III (nn. 1–249)',
    color: 'Blanco',
    icon: Heart,
  },
  {
    id: 'reconciliacion',
    labelEs: 'Reconciliación',
    labelEn: 'Reconciliation',
    titleEs: 'Ritual de la Penitencia',
    titleEn: 'Order of Penance',
    subtitleEs: 'Ordo Paenitentiae · Caps. I–IV y Apéndices (nn. 1–384)',
    subtitleEn: 'Order of Penance · Chaps. I–IV & Appendices (nn. 1–384)',
    color: 'Morado',
    icon: ShieldCheck,
  },
  {
    id: 'uncion',
    labelEs: 'Unción Enfermos',
    labelEn: 'Anointing of Sick',
    titleEs: 'Ritual de la Unción y Pastoral de Enfermos',
    titleEn: 'Anointing & Pastoral Care of the Sick',
    subtitleEs: 'Ordo Unctionis Infirmorum · Caps. I–VI (nn. 1–247)',
    subtitleEn: 'Pastoral Care of the Sick · Chaps. I–VI (nn. 1–247)',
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
    subtitleEs: 'Ordo Exsequiarum · CEM México · Cuerpo Presente, Cenizas, Velorio y Panteón',
    subtitleEn: 'Order of Christian Funerals · Body Present, Ashes, Vigil & Committal',
    color: 'Morado',
    icon: Users,
  },
  {
    id: 'orden',
    labelEs: 'Orden / Ministros',
    labelEn: 'Orders / Ministers',
    titleEs: 'Ritual de Órdenes Sagradas',
    titleEn: 'Ordination of Bishops, Priests & Deacons',
    subtitleEs: 'Pontificale Romanum · Caps. I–III (nn. 1–247)',
    subtitleEn: 'Roman Pontifical · Chaps. I–III (nn. 1–247)',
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
    titleEs: 'Visita y Comunión de los Enfermos',
    titleEn: 'Communion of the Sick',
    subtitleEs: 'Ritual de Enfermos · Cap. I (nn. 87–120) · Ordinario y Breve',
    subtitleEn: 'Pastoral Care of the Sick · Chap. I (nn. 87–120)',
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
  const [showForm, setShowForm] = useState<boolean>(true);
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

  const inputClass = `w-full bg-transparent border-b px-1 py-1.5 text-sm font-serif focus:outline-none transition ${
    isVigiliaMode
      ? 'border-[#E8C36A]/35 text-[#F6EBD4] placeholder:text-[#C8B99B]/55 focus:border-[#E8C36A]'
      : 'border-[#B89758]/50 text-[#1A1A1A] placeholder:text-[#786D62]/65 focus:border-[#9E1B1B]'
  }`;
  const labelClass = 'rubric text-[12px] block mb-0.5';

  return (
    <div className="space-y-6 font-serif">
      {/* Cabecera Editorial Abierta — Mismo estándar limpio que Misa y Ordinario */}
      <header className="max-w-4xl mx-auto px-1 sm:px-2 space-y-2.5 no-print">
        <div
          className={`flex flex-wrap items-center justify-between gap-2 text-sm font-serif border-b pb-2 ${
            isVigiliaMode ? 'border-[#E8C36A]/25 text-[#D6C8AC]' : 'border-[#E0D8CC]/80 text-[#4A4138]'
          }`}
        >
          <span className={`italic ${isVigiliaMode ? 'text-[#F0A4A8]' : 'text-[#9E1B1B]'}`}>
            {isEn ? currentMeta.subtitleEn : currentMeta.subtitleEs}
          </span>
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className={`inline-flex items-center gap-1.5 text-xs font-serif missal-small-caps font-semibold hover:underline cursor-pointer ${
              isVigiliaMode ? 'text-[#F2CF7E]' : 'text-[#9E1B1B]'
            }`}
          >
            <Sliders size={13} />
            <span>
              {showForm
                ? isEn
                  ? 'Hide Details'
                  : 'Ocultar Datos'
                : isEn
                  ? 'Personalize Names & Chapel'
                  : 'Personalizar Nombres y Capilla'}
            </span>
          </button>
        </div>

        {/* Selector limpio de Rituales en versalitas con subrayado carmesí */}
        <nav
          aria-label={isEn ? 'Sacraments and Blessings' : 'Sacramentos y Bendicional'}
          className="flex flex-wrap items-center justify-center gap-x-1.5 sm:gap-x-3 gap-y-1"
        >
          {SACRAMENTOS_META.map((s) => {
            const isSelected = activeSacramento === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSacramento(s.id)}
                className={`px-2.5 py-1 text-[14px] sm:text-[15px] font-serif missal-small-caps transition cursor-pointer border-b-2 ${
                  isSelected
                    ? isVigiliaMode
                      ? 'border-[#E8C36A] text-[#F5DFAA] font-bold'
                      : 'border-[#9E1B1B] text-[#9E1B1B] font-bold'
                    : isVigiliaMode
                      ? 'border-transparent text-[#C8B99B] hover:text-[#FFF7E2] hover:border-[#E8C36A]/50'
                      : 'border-transparent text-[#4A4138] hover:text-[#9E1B1B] hover:border-[#B89758]/60'
                }`}
              >
                {isEn ? s.labelEn : s.labelEs}
              </button>
            );
          })}
        </nav>
      </header>

      {/* ===================================================================== */}
      {/* BARRA EDITORIAL ABIERTA DE NOMBRES Y CAPILLAS (SIN CAJAS PESADAS)     */}
      {/* ===================================================================== */}
      {showForm && (
        <div
          className={`no-print max-w-4xl mx-auto px-1 sm:px-2 pb-5 border-b space-y-4 font-serif animate-in fade-in duration-150 ${
            isVigiliaMode ? 'border-[#E8C36A]/25' : 'border-[#B89758]/40'
          }`}
        >
          {/* Acceso rápido tipográfico para todas las capillas */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px]">
            <span className="rubric text-[12.5px]">
              {isEn ? 'Parish / Chapel:' : 'Parroquia / Capilla:'}
            </span>
            {presets.map((preset, idx) => {
              const active = currentParishValue === preset;
              return (
                <React.Fragment key={preset}>
                  <button
                    type="button"
                    onClick={() => applyParishPreset(preset)}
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

          {activeSacramento === 'bautismo' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>{isEn ? 'Child’s Name' : 'Nombre del Bautizando'}</label>
                <input
                  type="text"
                  value={bautismoData.nombreBebe}
                  onChange={(e) => setBautismoData({ ...bautismoData, nombreBebe: e.target.value })}
                  placeholder={isEn ? 'e.g. Mateo Alejandro' : 'Ej. Mateo Alejandro'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Parents' : 'Padres'}</label>
                <input
                  type="text"
                  value={bautismoData.nombrePadres}
                  onChange={(e) => setBautismoData({ ...bautismoData, nombrePadres: e.target.value })}
                  placeholder={isEn ? 'Parents’ names' : 'Nombre de los padres'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Godparents' : 'Padrinos'}</label>
                <input
                  type="text"
                  value={bautismoData.nombrePadrinos}
                  onChange={(e) => setBautismoData({ ...bautismoData, nombrePadrinos: e.target.value })}
                  placeholder={isEn ? 'Godparents’ names' : 'Nombre de los padrinos'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Celebrant' : 'Celebrante'}</label>
                <input
                  type="text"
                  value={bautismoData.nombreCelebrante}
                  onChange={(e) => setBautismoData({ ...bautismoData, nombreCelebrante: e.target.value })}
                  placeholder="Pbro. Alan Lorenzo Sánchez"
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>{isEn ? 'Parish or Chapel' : 'Parroquia o Capilla'}</label>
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
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>{isEn ? 'Deceased Name' : 'Nombre del Difunto(a)'}</label>
                <input
                  type="text"
                  value={exequiasData.nombreDifunto}
                  onChange={(e) => setExequiasData({ ...exequiasData, nombreDifunto: e.target.value })}
                  placeholder={isEn ? 'Full name of the deceased' : 'Nombre completo'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Bereaved Family' : 'Familiares'}</label>
                <input
                  type="text"
                  value={exequiasData.nombreFamiliares}
                  onChange={(e) => setExequiasData({ ...exequiasData, nombreFamiliares: e.target.value })}
                  placeholder={isEn ? 'e.g. The Martínez Family' : 'Ej. Familia Martínez López'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Parish or Chapel' : 'Parroquia o Capilla'}</label>
                <input
                  type="text"
                  value={exequiasData.nombreParroquia}
                  onChange={(e) => setExequiasData({ ...exequiasData, nombreParroquia: e.target.value })}
                  className={inputClass}
                />
              </div>
              <label className="inline-flex items-center gap-2 cursor-pointer sm:col-span-2 text-sm priest-voice">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>{isEn ? 'Sick Person’s Name' : 'Nombre del Enfermo(a)'}</label>
                <input
                  type="text"
                  value={uncionData.nombreEnfermo}
                  onChange={(e) => setUncionData({ ...uncionData, nombreEnfermo: e.target.value })}
                  placeholder={isEn ? 'Name of the sick person' : 'Nombre del enfermo(a)'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Parish or Chapel' : 'Parroquia o Capilla'}</label>
                <input
                  type="text"
                  value={uncionData.nombreParroquia}
                  onChange={(e) => setUncionData({ ...uncionData, nombreParroquia: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div className="flex items-end pb-1">
                <label className="inline-flex items-center gap-2 cursor-pointer text-sm priest-voice">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>{isEn ? 'Confessor / Presider' : 'Confesor / Celebrante'}</label>
                <input
                  type="text"
                  value={reconciliacionData.nombreConfesor}
                  onChange={(e) => setReconciliacionData({ ...reconciliacionData, nombreConfesor: e.target.value })}
                  placeholder={isEn ? 'Optional (e.g. Fr. Alan Lorenzo Sánchez)' : 'Opcional (ej. Pbro. Alan Lorenzo Sánchez)'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Parish or Chapel' : 'Parroquia o Capilla'}</label>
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
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>{isEn ? 'Candidate Name' : 'Nombre del Candidato'}</label>
                <input
                  type="text"
                  value={ordenData.nombreCandidato}
                  onChange={(e) => setOrdenData({ ...ordenData, nombreCandidato: e.target.value })}
                  placeholder="N."
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Ministry Type' : 'Tipo de Rito'}</label>
                <select
                  value={ordenData.tipoMinisterio}
                  onChange={(e) => setOrdenData({ ...ordenData, tipoMinisterio: e.target.value as any })}
                  className={inputClass}
                >
                  <option value="episcopado">{isEn ? 'Episcopate (Bishop)' : 'Episcopado (Obispo)'}</option>
                  <option value="presbiterado">{isEn ? 'Presbyterate (Priests)' : 'Presbiterado (Presbíteros)'}</option>
                  <option value="diaconado">{isEn ? 'Diaconate (Deacons)' : 'Diaconado (Diáconos)'}</option>
                  <option value="ministros">{isEn ? 'Extraordinary Ministers' : 'Envío de Ministros'}</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Bishop / Celebrant' : 'Obispo / Celebrante'}</label>
                <input
                  type="text"
                  value={ordenData.nombreObispo}
                  onChange={(e) => setOrdenData({ ...ordenData, nombreObispo: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Parish or Chapel' : 'Parroquia o Capilla'}</label>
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
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>{isEn ? 'Celebrant' : 'Celebrante'}</label>
                <input
                  type="text"
                  value={primeraComunionData.nombreCelebrante}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, nombreCelebrante: e.target.value })}
                  placeholder="Pbro. Alan Lorenzo Sánchez"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Number of Children' : 'Cantidad de Niños'}</label>
                <input
                  type="text"
                  value={primeraComunionData.cantidadNinos}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, cantidadNinos: e.target.value })}
                  placeholder={isEn ? 'e.g. 24' : 'Ej. 24'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Parish or Chapel' : 'Parroquia o Capilla'}</label>
                <input
                  type="text"
                  value={primeraComunionData.nombreParroquia}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, nombreParroquia: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Date' : 'Fecha'}</label>
                <input
                  type="text"
                  value={primeraComunionData.fecha}
                  onChange={(e) => setPrimeraComunionData({ ...primeraComunionData, fecha: e.target.value })}
                  placeholder={isEn ? 'e.g. May 2027' : 'Ej. 16 de mayo de 2027'}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {activeSacramento === 'confirmacion' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>{isEn ? 'Bishop / Celebrant' : 'Obispo / Celebrante'}</label>
                <input
                  type="text"
                  value={confirmacionData.nombreObispo}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, nombreObispo: e.target.value })}
                  placeholder="Mons. Rogelio Cabrera"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Pastor' : 'Párroco que Presenta'}</label>
                <input
                  type="text"
                  value={confirmacionData.nombrePastor}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, nombrePastor: e.target.value })}
                  placeholder="Pbro. Arturo Bernardo Flores"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Candidates Count' : 'Número de Confirmandos'}</label>
                <input
                  type="text"
                  value={confirmacionData.cantidadConfirmandos}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, cantidadConfirmandos: e.target.value })}
                  placeholder={isEn ? 'e.g. 35' : 'Ej. 35'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Parish or Chapel' : 'Parroquia o Capilla'}</label>
                <input
                  type="text"
                  value={confirmacionData.nombreParroquia}
                  onChange={(e) => setConfirmacionData({ ...confirmacionData, nombreParroquia: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {activeSacramento === 'matrimonio' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>{isEn ? 'Groom’s Name' : 'Nombre del Esposo'}</label>
                <input
                  type="text"
                  value={matrimonioData.nombreEsposo}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreEsposo: e.target.value })}
                  placeholder="N."
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Bride’s Name' : 'Nombre de la Esposa'}</label>
                <input
                  type="text"
                  value={matrimonioData.nombreEsposa}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreEsposa: e.target.value })}
                  placeholder="N."
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Celebrant' : 'Celebrante'}</label>
                <input
                  type="text"
                  value={matrimonioData.nombreCelebrante}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreCelebrante: e.target.value })}
                  placeholder="Pbro. Alan Lorenzo Sánchez"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Parish or Chapel' : 'Parroquia o Capilla'}</label>
                <input
                  type="text"
                  value={matrimonioData.nombreParroquia}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombreParroquia: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Ring Sponsors' : 'Padrinos de Anillos'}</label>
                <input
                  type="text"
                  value={matrimonioData.nombrePadrinosAnillos}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombrePadrinosAnillos: e.target.value })}
                  placeholder={isEn ? 'Optional' : 'Opcional'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Arras Sponsors' : 'Padrinos de Arras'}</label>
                <input
                  type="text"
                  value={matrimonioData.nombrePadrinosArras}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombrePadrinosArras: e.target.value })}
                  placeholder={isEn ? 'Optional' : 'Opcional'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Lazo Sponsors' : 'Padrinos de Lazo'}</label>
                <input
                  type="text"
                  value={matrimonioData.nombrePadrinosLazo}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, nombrePadrinosLazo: e.target.value })}
                  placeholder={isEn ? 'Optional' : 'Opcional'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Date' : 'Fecha'}</label>
                <input
                  type="text"
                  value={matrimonioData.fecha}
                  onChange={(e) => setMatrimonioData({ ...matrimonioData, fecha: e.target.value })}
                  placeholder={isEn ? 'Optional' : 'Opcional'}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {activeSacramento === 'xvanos' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className={labelClass}>{isEn ? 'Quinceañera’s Name' : 'Nombre de la Quinceañera'}</label>
                <input
                  type="text"
                  value={xvAnosData.nombreQuinceanera}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombreQuinceanera: e.target.value })}
                  placeholder="N."
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Parents' : 'Padres'}</label>
                <input
                  type="text"
                  value={xvAnosData.nombrePadres}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombrePadres: e.target.value })}
                  placeholder={isEn ? 'Parents’ names' : 'Nombre de los padres'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Godparents' : 'Padrinos'}</label>
                <input
                  type="text"
                  value={xvAnosData.nombrePadrinosBibliaRosario}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombrePadrinosBibliaRosario: e.target.value })}
                  placeholder={isEn ? 'Optional' : 'Opcional'}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{isEn ? 'Celebrant' : 'Celebrante'}</label>
                <input
                  type="text"
                  value={xvAnosData.nombreCelebrante}
                  onChange={(e) => setXvAnosData({ ...xvAnosData, nombreCelebrante: e.target.value })}
                  placeholder="Pbro. Alan Lorenzo Sánchez"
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
            <BautismoRitualView data={bautismoData} lang={lang} vigilia={isVigiliaMode} />
          )}

          {activeSacramento === 'primeracomunion' && (
            <PrimeraComunionRitualView data={primeraComunionData} lang={lang} vigilia={isVigiliaMode} />
          )}

          {activeSacramento === 'confirmacion' && (
            <ConfirmacionRitualView data={confirmacionData} lang={lang} vigilia={isVigiliaMode} />
          )}

          {activeSacramento === 'matrimonio' && (
            <MatrimonioRitualView data={matrimonioData} lang={lang} vigilia={isVigiliaMode} />
          )}

          {activeSacramento === 'xvanos' && (
            <XVAñosRitualView data={xvAnosData} lang={lang} vigilia={isVigiliaMode} />
          )}

          {activeSacramento === 'exequias' && (
            <ExequiasRitualView data={exequiasData} lang={lang} vigilia={isVigiliaMode} />
          )}

          {activeSacramento === 'uncion' && (
            <UncionRitualView data={uncionData} lang={lang} vigilia={isVigiliaMode} initialTab="cap2" />
          )}

          {activeSacramento === 'reconciliacion' && (
            <ReconciliacionRitualView data={reconciliacionData} lang={lang} vigilia={isVigiliaMode} />
          )}

          {activeSacramento === 'orden' && (
            <OrdenRitualView data={ordenData} lang={lang} vigilia={isVigiliaMode} />
          )}

          {activeSacramento === 'santisimo' && (
            <SantisimoRiteBody lang={lang} vigilia={isVigiliaMode} parishName={currentParishValue} />
          )}

          {activeSacramento === 'comunion_enfermos' && (
            <UncionRitualView data={uncionData} lang={lang} vigilia={isVigiliaMode} initialTab="cap1" />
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
