import React, { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Download,
  ExternalLink,
  FileText,
  MapPin,
  Phone,
  Printer,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LiturgicalDay } from '../../types/liturgia';

export interface BoletinViewProps {
  day: LiturgicalDay;
  onOpenImpresor: () => void;
  isStandaloneParishioner?: boolean;
  onExitStandalone?: () => void;
}

interface MotorHomileticoPayload {
  homilia_adultos?: string[];
  homilia_ninos?: string[];
  medula_espiritual?: string;
  inscripcion_autonoma?: string;
}

interface DailyCompiledBulletin {
  fecha: string;
  compilado_en?: string;
  titulo_celebracion?: string;
  tiempo_liturgico?: string;
  ciclo?: string;
  color?: string;
  grado?: string;
  citas_lecturas?: string;
  grabado_url?: string;
  motor_homiletico?: MotorHomileticoPayload;
}

interface SubsidioPdfItem {
  id: string;
  titulo: string;
  fecha: string;
  categoria: string;
  descripcion: string;
  archivo: string;
  paginas?: number;
  destacado?: boolean;
}

interface ParishConfig {
  parroquia: string;
  ciudad: string;
  arquidiocesis: string;
  zonaPastoral: string;
  jubileo: {
    titulo: string;
    lema: string;
    patrona: string;
    oracion: string;
  };
  direccion: string;
  telefono: string;
  telefonoHref: string;
  ereccionCanonica: string;
  clero: { rol: string; nombre: string }[];
  capillas: string[];
  logos: {
    arquidiocesis: string;
    parroquia: string;
    jubileo250: string;
  };
  arte: {
    templo: string;
    beuronDefault: string;
  };
  resumenCartela?: {
    misaDiaria: string;
    misaDominical: string;
    confesiones: string;
    oficina: string;
  };
}

const FALLBACK_PARISH: ParishConfig = {
  parroquia: 'Parroquia San Pedro Apóstol',
  ciudad: 'Ciudad de Allende, Nuevo León, México',
  arquidiocesis: 'Arquidiócesis de Monterrey · En Misión Permanente',
  zonaPastoral: 'Zona Pastoral XI (Santiago - Allende) · Decanato Allende',
  jubileo: {
    titulo: 'Año Jubilar 1777–2027 · 250 Años Arquidiócesis de Monterrey',
    lema: 'Agradecer · Celebrar · Renovar',
    patrona: 'Nuestra Señora del Roble',
    oracion:
      'Dios Padre misericordioso, que a lo largo de doscientos cincuenta años has guiado el caminar de nuestra Arquidiócesis de Monterrey bajo el amparo maternal de Nuestra Señora del Roble: te damos gracias por la fe recibida de nuestros mayores, celebramos tu presencia viva en el altar y en la caridad con los que sufren, y te pedimos que renueves nuestras familias, parroquias y vocaciones para caminar juntos con la mirada puesta en Jesús. Por Jesucristo, nuestro Señor. Amén.',
  },
  direccion: 'Zaragoza y Morelos S/N, Col. Centro, C.P. 67350, Allende, N.L.',
  telefono: '826 268 4887',
  telefonoHref: '+528262684887',
  ereccionCanonica: '1 de diciembre de 1868 (158 años de vida parroquial)',
  clero: [
    { rol: 'Párroco', nombre: 'Pbro. Arturo Bernardo Flores Aguirre' },
    { rol: 'Vicario Parroquial', nombre: 'Pbro. Diego Andrés Reyes Martínez' },
    { rol: 'Vicario Parroquial', nombre: 'Pbro. Alan Lorenzo Sánchez Valencia' },
  ],
  capillas: ['Capilla Sagrado Corazón', 'Capilla San Judas Tadeo'],
  logos: {
    arquidiocesis: '/logos/logo_arquidiocesis_mty.png',
    parroquia: '/logos/logo_parroquia_san_pedro.png',
    jubileo250: '/logos/logo_jubileo_250.png',
  },
  arte: {
    templo: '/arte/templo_san_pedro_allende.jpg',
    beuronDefault: '/arte/default_beuron.jpg',
  },
  resumenCartela: {
    misaDiaria: '8:00 am | 6:00 pm',
    misaDominical: '8:00 am | 10:00 am | 12:00 pm | 6:00 pm',
    confesiones: 'Todos los días',
    oficina: 'Lun a Vie: 9 am a 1 pm y 3 a 7 pm · Sábados: 9 am a 1 pm',
  },
};

const DEFAULT_NOTICES = [
  'Solemnidad de Santa María, Madre de Dios (Precepto): Jueves 31 de diciembre Misa de Acción de Gracias de Fin de Año; Viernes 1 de enero de 2027 Misas de Precepto por la Jornada Mundial de la Paz.',
  'Año Jubilar 250 Años de la Arquidiócesis de Monterrey (1777–2027): Te invitamos a rezar en familia la Oración del Jubileo y sumarte a las obras de misericordia con nuestros adultos mayores y enfermos.',
  'Intenciones y Sacramentos en Notaría: Anota con anticipación tus intenciones comunitarias, bautismos y visitas a enfermos en Zaragoza y Morelos S/N o al teléfono 826 268 4887.',
];

const DEFAULT_SUBSIDIOS: SubsidioPdfItem[] = [
  {
    id: 'misa-24-diciembre-2026',
    titulo: 'La Natividad del Señor · Misa Vespertina de la Vigilia',
    fecha: '24 de diciembre de 2026 · 6:00 p.m.',
    categoria: 'Subsidio de Misa',
    descripcion:
      'Textos completos de la Misa de Nochebuena, Bendición del Belén Parroquial y oración para bendecir el nacimiento en familia antes de la cena.',
    archivo: '/subsidios/misa-24-diciembre-2026.pdf',
    paginas: 29,
    destacado: true,
  },
  {
    id: 'misa-imposicion-albas-2026',
    titulo: 'Misa de Imposición de Albas · Jóvenes Servidores al Altar',
    fecha: '23 de diciembre de 2026 · 6:00 p.m.',
    categoria: 'Subsidio Litúrgico',
    descripcion:
      'Guion completo de la Eucaristía y Rito de Bendición e Imposición de Albas, Fajines y Crucifijos para los nuevos monaguillos de San Pedro Apóstol.',
    archivo: '/subsidios/misa-imposicion-albas-2026.pdf',
    paginas: 11,
    destacado: false,
  },
];

function formatSpanishDate(isoDate?: string): string {
  if (!isoDate) return '';
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const dt = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  try {
    const formatted = new Intl.DateTimeFormat('es-MX', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(dt);
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  } catch {
    return isoDate;
  }
}

function renderBoldAnchors(paragraph: string): React.ReactNode {
  const parts = paragraph.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((segment, idx) => {
    if (segment.startsWith('**') && segment.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#6F4E24]">
          {segment.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{segment}</React.Fragment>;
  });
}

export const BoletinView: React.FC<BoletinViewProps> = ({
  day,
  onOpenImpresor,
  isStandaloneParishioner = false,
  onExitStandalone,
}) => {
  const [parish, setParish] = useState<ParishConfig>(FALLBACK_PARISH);
  const [compiled, setCompiled] = useState<DailyCompiledBulletin | null>(null);
  const [notices, setNotices] = useState<string[]>(DEFAULT_NOTICES);
  const [noticesUpdated, setNoticesUpdated] = useState<string>('');
  const [subsidios, setSubsidios] = useState<SubsidioPdfItem[]>(DEFAULT_SUBSIDIOS);
  const [fontScale, setFontScale] = useState<number>(100);
  const [audience, setAudience] = useState<'adultos' | 'ninos'>('adultos');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  useEffect(() => {
    fetch('/parroquias/san-pedro-allende.json')
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (data && data.parroquia) setParish(data);
      })
      .catch(() => {});

    fetch('/parroquias/avisos.json')
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (data && Array.isArray(data.avisos) && data.avisos.length > 0) {
          setNotices(data.avisos);
          if (data.actualizado) setNoticesUpdated(data.actualizado);
        }
      })
      .catch(() => {});

    fetch('/parroquias/subsidios.json')
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (data && Array.isArray(data.subsidios) && data.subsidios.length > 0) {
          setSubsidios(data.subsidios);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    const targetDate = day.fecha;
    fetch(`/data/dias/${targetDate}.json`)
      .then(r =>
        r.ok
          ? r.json()
          : fetch('/data/boletin_hoy.json').then(r2 => (r2.ok ? r2.json() : null))
      )
      .then(data => {
        if (active && data) setCompiled(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [day.fecha]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Usar fecha, celebración y tiempo de la misma fuente para evitar desfaces
  const effectiveDateIso = compiled?.fecha || day.fecha;
  const effectiveDateLabel = formatSpanishDate(effectiveDateIso);
  const effectiveTitle =
    compiled?.titulo_celebracion || day.titulo_celebracion || day.celebracion || 'Boletín Parroquial';
  const effectiveSeason = compiled?.tiempo_liturgico || day.tiempo_liturgico || '';
  const effectiveGrade = compiled?.grado || day.grado || '';
  const effectiveColor = compiled?.color || day.color || '';
  const effectiveWoodcut = compiled?.grabado_url || parish.arte.beuronDefault;
  const motor = compiled?.motor_homiletico;

  const homilyParagraphs = useMemo(() => {
    if (audience === 'ninos' && motor?.homilia_ninos && motor.homilia_ninos.length > 0) {
      return motor.homilia_ninos;
    }
    if (motor?.homilia_adultos && motor.homilia_adultos.length > 0) {
      return motor.homilia_adultos;
    }
    if (Array.isArray(day.reflexion_homiletica) && day.reflexion_homiletica.length > 0) {
      return day.reflexion_homiletica;
    }
    if (typeof day.reflexion_homiletica === 'string' && day.reflexion_homiletica.trim()) {
      return [day.reflexion_homiletica];
    }
    return [];
  }, [audience, motor, day.reflexion_homiletica]);

  const publicShareUrl = 'https://liturgiapro.com/#allende';

  const whatsappHref = useMemo(() => {
    const lines = [
      `*${parish.parroquia} · Allende, N.L.*`,
      effectiveDateLabel ? `_${effectiveTitle} (${effectiveDateLabel})_` : `_${effectiveTitle}_`,
      '',
      '*Avisos Parroquiales:*',
      ...notices.slice(0, 3).map((n, i) => `${i + 1}. ${n}`),
      '',
      `Consulta el boletín completo, subsidios en PDF y horarios:`,
      publicShareUrl,
    ].join('\n');
    return `https://wa.me/?text=${encodeURIComponent(lines)}`;
  }, [parish.parroquia, effectiveTitle, effectiveDateLabel, notices]);

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Parroquia San Pedro Apostol Zaragoza y Morelos Allende Nuevo Leon'
  )}`;

  const handleCopyLink = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(publicShareUrl).then(() => {
        setCopiedLink(true);
        window.setTimeout(() => setCopiedLink(false), 2400);
      });
    }
  };

  const toggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || homilyParagraphs.length === 0) {
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const text = homilyParagraphs.join(' ').replace(/\*\*/g, '');
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'es-MX';
    utter.rate = 0.96;
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
    setIsSpeaking(true);
  };

  const hasChildHomily = Boolean(motor?.homilia_ninos && motor.homilia_ninos.length > 0);
  const romanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI'];

  return (
    <article
      className="max-w-3xl mx-auto bg-[#FAF7F2] text-[#231F20] sm:my-4 sm:rounded-xl sm:border border-[#DFD4C3] shadow-sm overflow-hidden print:shadow-none print:border-none"
      style={{ fontSize: `${fontScale}%` }}
    >
      {/* Barra superior utilitaria */}
      <header className="bg-[#231F20] text-[#FAF7F2] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#8C6535] no-print">
        <div className="flex items-center gap-2">
          <span className="text-[#DEC07A] font-serif text-sm">✠</span>
          <span className="font-['Cinzel',serif] text-xs font-semibold tracking-wider uppercase text-[#F4EBD9]">
            Boletín Parroquial · Allende, N.L.
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFontScale(prev => (prev === 100 ? 114 : prev === 114 ? 128 : 100))}
            className="px-2.5 py-1 rounded-full border border-[#DEC07A]/40 text-xs font-semibold text-[#F4EBD9] hover:bg-[#8C6535]/40 transition"
            title="Cambiar tamaño de letra"
          >
            Aa {fontScale > 100 ? `${fontScale}%` : ''}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="px-2.5 py-1 rounded-full bg-[#8C6535] hover:bg-[#755329] text-white text-xs font-semibold inline-flex items-center gap-1 transition"
          >
            <Share2 size={12} />
            <span>WhatsApp</span>
          </a>

          {isStandaloneParishioner && onExitStandalone ? (
            <button
              type="button"
              onClick={onExitStandalone}
              className="px-2.5 py-1 rounded-full border border-[#DEC07A]/40 text-xs font-semibold text-[#DEC07A] hover:bg-[#8C6535]/40 transition"
            >
              Sacristía
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenImpresor}
              className="px-2.5 py-1 rounded-full border border-[#DEC07A]/40 text-xs font-semibold text-[#F4EBD9] hover:bg-[#8C6535]/40 inline-flex items-center gap-1 transition"
              title="Abrir Maestro Impresor"
            >
              <Printer size={12} />
              <span className="hidden sm:inline">Impresor</span>
            </button>
          )}
        </div>
      </header>

      {/* Cabecera institucional con los 3 logotipos oficiales */}
      <div className="bg-white px-5 pt-5 pb-4 border-b border-[#E4D9C8] text-center space-y-3">
        <div className="grid grid-cols-[1fr_auto_1.2fr_auto_1fr] items-center justify-items-center gap-3 max-w-lg mx-auto">
          <img
            src={parish.logos.arquidiocesis}
            alt="Arquidiócesis de Monterrey"
            className="h-12 sm:h-15 w-auto object-contain"
          />
          <div className="w-px h-10 bg-[#DFD4C3]" />
          <img
            src={parish.logos.parroquia}
            alt="Parroquia San Pedro Apóstol"
            className="h-14 sm:h-18 w-auto object-contain"
          />
          <div className="w-px h-10 bg-[#DFD4C3]" />
          <img
            src={parish.logos.jubileo250}
            alt="Jubileo 250 Años Arquidiócesis de Monterrey"
            className="h-12 sm:h-15 w-auto object-contain"
          />
        </div>

        <div className="pt-1 border-t border-[#EFE7DA]">
          <h1 className="font-['Cinzel',serif] text-lg sm:text-2xl font-bold tracking-wide text-[#231F20]">
            {parish.parroquia}
          </h1>
          <p className="text-xs sm:text-sm text-[#6B5E52] mt-0.5">
            {parish.ciudad} · {parish.arquidiocesis}
          </p>
        </div>
      </div>

      {/* Portada limpia del templo con la celebración vigente */}
      <div className="relative bg-[#1B1718] text-white border-b-2 border-[#8C6535]">
        <img
          src={parish.arte.templo}
          alt="Templo Parroquial San Pedro Apóstol en Allende, N.L."
          className="w-full h-44 sm:h-52 object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161213] via-[#161213]/55 to-transparent p-5 flex flex-col justify-end">
          <div className="flex flex-wrap items-center gap-2 mb-1.5 text-[11px] font-semibold">
            {effectiveDateLabel && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#2B6E8C] text-white inline-flex items-center gap-1">
                <Calendar size={11} />
                {effectiveDateLabel}
              </span>
            )}
            {(effectiveGrade || effectiveColor) && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#FAF7F2]/95 text-[#231F20] font-['Cinzel',serif] uppercase tracking-wider">
                {[effectiveGrade, effectiveColor].filter(Boolean).join(' · ')}
              </span>
            )}
          </div>
          {effectiveSeason && (
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#DEC07A]">
              {effectiveSeason}
            </p>
          )}
          <h2 className="font-['Cinzel',serif] text-xl sm:text-2xl font-bold leading-snug text-white">
            {effectiveTitle}
          </h2>
        </div>
      </div>

      {/* Cuerpo principal en una sola vista ordenada */}
      <div className="p-4 sm:p-6 space-y-6">
        {/* 1. AVISOS PARROQUIALES (Lo primero que busca el feligrés) */}
        <section className="bg-white rounded-xl border border-[#E4D9C8] p-5 space-y-3.5 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#EFE7DA]">
            <div className="flex items-center gap-2">
              <Bell size={17} className="text-[#922728]" />
              <h3 className="font-['Cinzel',serif] text-base sm:text-lg font-bold text-[#231F20] tracking-wide">
                Avisos Parroquiales
              </h3>
            </div>
            {noticesUpdated && (
              <span className="text-[11px] text-[#7A6D60]">
                Actualizado: {formatSpanishDate(noticesUpdated)}
              </span>
            )}
          </div>

          <ul className="space-y-3">
            {notices.map((aviso, idx) => (
              <li
                key={idx}
                className="flex gap-3 p-3 rounded-lg bg-[#FAF7F2] border-l-3 border-[#8C6535] text-sm leading-relaxed"
              >
                <span className="font-['Cinzel',serif] font-bold text-[#922728] shrink-0 text-xs pt-0.5">
                  {romanNumerals[idx] || `${idx + 1}`}.
                </span>
                <span>{aviso}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 2. SUBSIDIOS Y HOJAS DE MISA EN PDF (Documentos reales de la parroquia) */}
        {subsidios.length > 0 && (
          <section className="bg-white rounded-xl border border-[#E4D9C8] p-5 space-y-4 shadow-2xs">
            <div className="pb-2.5 border-b border-[#EFE7DA]">
              <div className="flex items-center gap-2">
                <FileText size={17} className="text-[#8C6535]" />
                <h3 className="font-['Cinzel',serif] text-base sm:text-lg font-bold text-[#231F20] tracking-wide">
                  Subsidios Litúrgicos y Hojas de Misa (PDF)
                </h3>
              </div>
              <p className="text-xs text-[#6B5E52] mt-1">
                Documentos oficiales preparados por nuestra parroquia para seguir la celebración en el templo o rezar en familia.
              </p>
            </div>

            <div className="space-y-3">
              {subsidios.map(item => (
                <div
                  key={item.id}
                  className={`p-4 rounded-lg border transition ${
                    item.destacado
                      ? 'bg-[#FAF7F2] border-[#8C6535]/60'
                      : 'bg-[#FCFBF8] border-[#E4D9C8]'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold mb-1">
                    <span className="px-2 py-0.5 rounded bg-[#922728]/10 text-[#922728] uppercase tracking-wider">
                      {item.categoria}
                    </span>
                    <span className="text-[#6B5E52]">{item.fecha}</span>
                    {item.paginas && (
                      <span className="text-[#8C6535]">· {item.paginas} págs.</span>
                    )}
                  </div>

                  <h4 className="font-['Cinzel',serif] font-bold text-sm sm:text-base text-[#231F20]">
                    {item.titulo}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#4D443B] mt-1 leading-relaxed">
                    {item.descripcion}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-3">
                    <a
                      href={item.archivo}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-1.5 rounded-lg bg-[#231F20] hover:bg-[#3A3435] text-[#FAF7F2] text-xs font-semibold inline-flex items-center gap-1.5 transition"
                    >
                      <ExternalLink size={13} />
                      <span>Abrir PDF</span>
                    </a>
                    <a
                      href={item.archivo}
                      download
                      className="px-3.5 py-1.5 rounded-lg border border-[#8C6535] text-[#6F4E24] hover:bg-[#8C6535]/10 text-xs font-semibold inline-flex items-center gap-1.5 transition"
                    >
                      <Download size={13} />
                      <span>Descargar</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 3. PALABRA Y REFLEXIÓN PARA LLEVAR A CASA */}
        {homilyParagraphs.length > 0 && (
          <section className="bg-white rounded-xl border border-[#E4D9C8] p-5 space-y-4 shadow-2xs">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-2.5 border-b border-[#EFE7DA]">
              <div>
                <div className="flex items-center gap-2">
                  <BookOpen size={17} className="text-[#1F5269]" />
                  <h3 className="font-['Cinzel',serif] text-base sm:text-lg font-bold text-[#231F20] tracking-wide">
                    Palabra y Reflexión
                  </h3>
                </div>
                {compiled?.citas_lecturas && (
                  <p className="text-xs font-semibold text-[#922728] mt-1">
                    {compiled.citas_lecturas}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={toggleSpeech}
                className="px-3 py-1.5 rounded-full bg-[#FAF7F2] border border-[#DFD4C3] hover:border-[#8C6535] text-[#231F20] text-xs font-semibold inline-flex items-center gap-1.5 transition no-print"
              >
                {isSpeaking ? <VolumeX size={13} /> : <Volume2 size={13} />}
                <span>{isSpeaking ? 'Detener' : 'Escuchar'}</span>
              </button>
            </div>

            {hasChildHomily && (
              <div className="inline-grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#F2ECE1] text-xs font-semibold no-print">
                <button
                  type="button"
                  onClick={() => setAudience('adultos')}
                  className={`px-3 py-1.5 rounded-md transition ${
                    audience === 'adultos'
                      ? 'bg-[#231F20] text-[#FAF7F2]'
                      : 'text-[#5C5349] hover:text-[#231F20]'
                  }`}
                >
                  Familias y Adultos
                </button>
                <button
                  type="button"
                  onClick={() => setAudience('ninos')}
                  className={`px-3 py-1.5 rounded-md transition ${
                    audience === 'ninos'
                      ? 'bg-[#1F5269] text-white'
                      : 'text-[#5C5349] hover:text-[#231F20]'
                  }`}
                >
                  Misa 10:00 am (Niños)
                </button>
              </div>
            )}

            {motor?.inscripcion_autonoma && (
              <blockquote className="py-2.5 px-4 border-y border-[#8C6535]/50 text-center bg-[#FAF7F2]">
                <p className="font-['EB_Garamond',Georgia,serif] italic font-semibold text-base sm:text-lg text-[#922728]">
                  “{motor.inscripcion_autonoma}”
                </p>
              </blockquote>
            )}

            <figure className="rounded-lg overflow-hidden border border-[#DFD4C3] bg-[#FAF7F2] max-w-md mx-auto">
              <img
                src={effectiveWoodcut}
                alt={`Grabado litúrgico de ${effectiveTitle}`}
                className="w-full h-auto block"
              />
            </figure>

            <div className="space-y-3 text-[15px] leading-relaxed text-[#2D2926]">
              {homilyParagraphs.map((p, idx) => (
                <p key={idx}>{renderBoldAnchors(p)}</p>
              ))}
            </div>

            {motor?.medula_espiritual && (
              <div className="p-4 rounded-lg bg-[#1F5269]/8 border-l-3 border-[#1F5269] text-sm leading-relaxed">
                <p className="font-['Cinzel',serif] text-xs font-bold uppercase tracking-wider text-[#1F5269] mb-1">
                  Para meditar y orar en casa
                </p>
                <p>{motor.medula_espiritual}</p>
              </div>
            )}
          </section>
        )}

        {/* 4. HORARIOS DE MISA, CONFESIONES Y VIDA PASTORAL (Un solo bloque, sin repeticiones) */}
        <section className="bg-white rounded-xl border border-[#E4D9C8] p-5 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2 pb-2.5 border-b border-[#EFE7DA]">
            <Clock size={17} className="text-[#8C6535]" />
            <h3 className="font-['Cinzel',serif] text-base sm:text-lg font-bold text-[#231F20] tracking-wide">
              Horarios de Misa y Vida Pastoral
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="p-3.5 rounded-lg bg-[#FAF7F2] border border-[#E4D9C8]">
              <p className="font-['Cinzel',serif] text-xs font-bold uppercase tracking-wider text-[#8C6535]">
                Misa Diaria (Lunes a Sábado)
              </p>
              <p className="font-semibold text-[#231F20] mt-1">8:00 am · 6:00 pm</p>
              <p className="text-xs text-[#6B5E52] mt-0.5">Sábado 6:00 pm: Misa de Vigilia Dominical</p>
            </div>

            <div className="p-3.5 rounded-lg bg-[#FAF7F2] border border-[#E4D9C8]">
              <p className="font-['Cinzel',serif] text-xs font-bold uppercase tracking-wider text-[#922728]">
                Misa Dominical (Precepto)
              </p>
              <p className="font-semibold text-[#231F20] mt-1">
                8:00 am · 10:00 am · 12:00 pm · 6:00 pm
              </p>
              <p className="text-xs text-[#6B5E52] mt-0.5">10:00 am: Misa con niños</p>
            </div>

            <div className="p-3.5 rounded-lg bg-[#FAF7F2] border border-[#E4D9C8]">
              <p className="font-['Cinzel',serif] text-xs font-bold uppercase tracking-wider text-[#8C6535]">
                Confesiones
              </p>
              <p className="font-semibold text-[#231F20] mt-1">
                {parish.resumenCartela?.confesiones || 'Todos los días'}
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-[#FAF7F2] border border-[#E4D9C8]">
              <p className="font-['Cinzel',serif] text-xs font-bold uppercase tracking-wider text-[#8C6535]">
                Oficina / Notaría Parroquial
              </p>
              <p className="font-semibold text-[#231F20] mt-1">
                Lun a Vie: 9:00 am – 1:00 pm y 3:00 – 7:00 pm
              </p>
              <p className="text-xs text-[#6B5E52] mt-0.5">Sábados: 9:00 am – 1:00 pm</p>
            </div>
          </div>

          <div className="pt-2 border-t border-[#EFE7DA] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm text-[#4D443B]">
            <p>
              <strong className="text-[#231F20]">Hora Santa (Jueves):</strong> 6:30 – 7:30 pm
            </p>
            <p>
              <strong className="text-[#231F20]">Bautismos (Dom):</strong> 10:00 am y 12:00 pm
              <span className="text-[#6B5E52]"> (Pláticas 9:45 – 11:00 am)</span>
            </p>
            <p>
              <strong className="text-[#231F20]">Catequesis Infantil:</strong> Mar 4:30 pm · Jue 4:00 pm · Sáb 10:00 am
            </p>
            <p>
              <strong className="text-[#231F20]">Enfermos (Viernes):</strong> Visita y Comunión en hogares
            </p>
          </div>
        </section>

        {/* 5. ORACIÓN DEL AÑO JUBILAR 250 AÑOS (Compacta y serena) */}
        <section className="bg-[#FAF7F2] rounded-xl border border-[#1F5269]/30 p-5 space-y-2">
          <p className="font-['Cinzel',serif] text-[11px] font-bold uppercase tracking-wider text-[#1F5269]">
            {parish.jubileo.titulo} · {parish.jubileo.lema}
          </p>
          <h3 className="font-['Cinzel',serif] text-base font-bold text-[#8C6535]">
            Oración Oficial del Jubileo
          </h3>
          <p className="font-['EB_Garamond',Georgia,serif] italic text-base leading-relaxed text-[#2D2926]">
            {parish.jubileo.oracion}
          </p>
        </section>

        {/* 6. DIRECTORIO Y CONTACTO PARROQUIAL */}
        <footer className="bg-white rounded-xl border border-[#E4D9C8] p-5 space-y-4 shadow-2xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="space-y-1.5">
              <p className="font-['Cinzel',serif] text-xs font-bold uppercase tracking-wider text-[#8C6535]">
                Equipo Sacerdotal
              </p>
              {parish.clero.map((c, i) => (
                <p key={i} className="text-[#231F20]">
                  <span className="font-semibold">{c.rol}:</span> {c.nombre}
                </p>
              ))}
            </div>

            <div className="space-y-1.5">
              <p className="font-['Cinzel',serif] text-xs font-bold uppercase tracking-wider text-[#8C6535]">
                Sede y Capillas
              </p>
              <p className="text-[#231F20]">{parish.direccion}</p>
              <p className="text-xs text-[#6B5E52]">
                <strong>Capillas:</strong> {parish.capillas.join(' · ')}
              </p>
              <p className="text-xs text-[#6B5E52]">{parish.ereccionCanonica}</p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#EFE7DA] flex flex-wrap gap-2.5 no-print">
            <a
              href={`tel:${parish.telefonoHref}`}
              className="px-4 py-2 rounded-lg bg-[#8C6535] hover:bg-[#755329] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition"
            >
              <Phone size={14} />
              <span>Llamar: {parish.telefono}</span>
            </a>

            <a
              href={mapsHref}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg border border-[#DFD4C3] hover:border-[#8C6535] text-[#231F20] text-xs font-semibold inline-flex items-center gap-1.5 transition"
            >
              <MapPin size={14} className="text-[#922728]" />
              <span>Cómo llegar</span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg bg-[#231F20] hover:bg-[#3A3435] text-[#FAF7F2] text-xs font-semibold inline-flex items-center gap-1.5 transition"
            >
              <Share2 size={14} />
              <span>Compartir por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              className="px-3.5 py-2 rounded-lg border border-[#DFD4C3] hover:border-[#8C6535] text-[#5C5349] text-xs font-semibold inline-flex items-center gap-1.5 transition"
            >
              {copiedLink ? <Check size={14} className="text-emerald-700" /> : <ExternalLink size={14} />}
              <span>{copiedLink ? 'Enlace copiado' : 'Copiar enlace'}</span>
            </button>
          </div>
        </footer>
      </div>
    </article>
  );
};
