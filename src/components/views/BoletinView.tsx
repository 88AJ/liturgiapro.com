import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Bell,
  BookOpen,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Share2,
  Smile,
  Sparkles,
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

interface SembrandoData {
  nombre: string;
  subtitulo: string;
  compilado_en?: string;
  edicion: {
    anio: number;
    numero: number;
    mes_anio: string;
    periodo_texto: string;
    domingo_fecha: string;
    domingo_etiqueta: string;
    titulo_liturgico: string;
    color_liturgico: string;
    ciclo: string;
    citas_lecturas: string;
  };
  pagina1: {
    etiqueta: string;
    titulo_carta: string;
    subtitulo_liturgico: string;
    citas_lecturas: string;
    carta_parrafos: string[];
    firma: string;
    oracion_mes: {
      etiqueta: string;
      origen: string;
      titulo: string;
      intencion: string;
      parrafos: string[];
    };
  };
  pagina2: {
    reflexionemos: {
      etiqueta: string;
      fuente: string;
      titulo: string;
      parrafos: string[];
      enlace_articulo?: string;
      enlace_canal?: string;
      texto_canal?: string;
    };
    cuestiones: {
      etiqueta: string;
      fuente: string;
      pregunta: string;
      parrafos: string[];
      enlace_articulo?: string;
      enlace_canal?: string;
      texto_canal?: string;
    };
  };
  pagina3: {
    actualidad: {
      etiqueta: string;
      fuente: string;
      titulo: string;
      parrafos: string[];
      enlace_articulo?: string;
    };
    pastoral: {
      etiqueta: string;
      fuente: string;
      titulo: string;
      parrafos: string[];
      enlace_articulo?: string;
    };
  };
  pagina4: {
    sonrie: {
      etiqueta: string;
      chistes: string[];
    };
  };
}

interface AvisosPayload {
  actualizado?: string;
  avisoDestacado?: {
    titulo: string;
    detalle: string;
  };
  horariosEspeciales?: {
    titulo: string;
    subtitulo?: string;
    bloques: {
      fecha: string;
      items: string[];
    }[];
  };
  avisos: string[];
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
  capillas: [
    'Capilla Nuestra Señora de Fátima (El Cerrito)',
    'Capilla Sagrado Corazón',
    'Capilla El Señor de la Misericordia (Allende, N.L.)',
    'Capilla San Judas Tadeo (Allende, N.L.)',
  ],
  logos: {
    arquidiocesis: '/logos/logo_arquidiocesis_mty.png',
    parroquia: '/logos/logo_parroquia_san_pedro.png',
    jubileo250: '/logos/logo_jubileo_250.png',
  },
  resumenCartela: {
    misaDiaria: '8:00 am | 6:00 pm',
    misaDominical: '8:00 am | 10:00 am | 12:00 pm | 6:00 pm',
    confesiones: 'Todos los días',
    oficina: 'Lunes a Viernes: 9 am a 1 pm y 3 a 7 pm · Sábados: 9 am a 1 pm',
  },
};

const FALLBACK_AVISOS: AvisosPayload = {
  actualizado: '2026-12-26',
  avisoDestacado: {
    titulo: 'Oficina Parroquial Cerrada · Viernes 1 de enero de 2027',
    detalle:
      'Con motivo de la Solemnidad de Santa María, Madre de Dios y el inicio del Año Nuevo, la oficina parroquial permanecerá cerrada el viernes 1 de enero de 2027.',
  },
  horariosEspeciales: {
    titulo: 'Misas de Año Nuevo (Templo Parroquial y Capillas)',
    subtitulo: 'Mismo horario que Navidad · Acompáñanos en familia y llega con tiempo',
    bloques: [
      {
        fecha: 'Jueves 31 de diciembre · Víspera de Año Nuevo',
        items: [
          'Templo Parroquial San Pedro Apóstol: 8:00 a.m. y 6:00 p.m. (Misa de Acción de Gracias de Fin de Año)',
          '4:00 p.m. · Capilla Nuestra Señora de Fátima (El Cerrito)',
          '7:00 p.m. · Capilla San Judas Tadeo (Allende, N.L.)',
        ],
      },
      {
        fecha: 'Viernes 1 de enero de 2027 · Solemnidad de Santa María, Madre de Dios (Precepto)',
        items: [
          'Templo Parroquial San Pedro Apóstol: 8:00 a.m., 10:00 a.m., 12:00 p.m. y 6:00 p.m.',
          '4:30 p.m. · Capilla El Señor de la Misericordia (Allende, N.L.)',
        ],
      },
    ],
  },
  avisos: [
    'Oficina Parroquial Cerrada el viernes 1 de enero de 2027 por la Solemnidad de Santa María, Madre de Dios (Año Nuevo).',
    'Misas de Año Nuevo en el Templo Parroquial: Jueves 31 de diciembre (8:00 a.m. y 6:00 p.m.) y Viernes 1 de enero de 2027 (Precepto: 8:00 a.m., 10:00 a.m., 12:00 p.m. y 6:00 p.m.).',
    'Misas de Año Nuevo en Capillas: Jueves 31 de diciembre a las 4:00 p.m. en Ntra. Sra. de Fátima (El Cerrito) y 7:00 p.m. en San Judas Tadeo; Viernes 1 de enero a las 4:30 p.m. en El Señor de la Misericordia.',
    'Intenciones de Misa y Sacramentos en Oficina Parroquial (Zaragoza y Morelos S/N) o al teléfono 826 268 4887.',
  ],
};

const FALLBACK_SEMBRANDO: SembrandoData = {
  nombre: 'Sembrando',
  subtitulo: 'Boletín Parroquial · Parroquia San Pedro Apóstol, Allende, N.L.',
  edicion: {
    anio: 2026,
    numero: 52,
    mes_anio: 'DICIEMBRE DE 2026',
    periodo_texto: 'Semana del 27 de diciembre de 2026 al 2 de enero de 2027',
    domingo_fecha: '2026-12-27',
    domingo_etiqueta: 'Domingo 27 de diciembre de 2026',
    titulo_liturgico: 'Fiesta de la Sagrada Familia de Jesús, María y José',
    color_liturgico: 'Blanco',
    ciclo: 'Ciclo B',
    citas_lecturas: 'Sirácide 3, 2-6. 12-14 · Salmo 127 · Colosenses 3, 12-21 · San Lucas 2, 22-40',
  },
  pagina1: {
    etiqueta: 'Carta a la Comunidad',
    titulo_carta: 'Una mesa real donde Dios quiere habitar',
    subtitulo_liturgico: 'Fiesta de la Sagrada Familia de Jesús, María y José',
    citas_lecturas: 'Sirácide 3, 2-6. 12-14 · Salmo 127 · Colosenses 3, 12-21 · San Lucas 2, 22-40',
    carta_parrafos: [
      'Al acercarnos al cierre de este año y celebrar la Fiesta de la Sagrada Familia, queremos llegar hasta tu hogar con una palabra cercana y agradecida. Las lecturas de este domingo nos muestran una familia de carne y hueso: cuidar y sostener con paciencia a nuestros padres mayores es una ofrenda viva que Dios nunca olvida.',
      'En el Evangelio vemos a María y a José subir al Templo con la ofrenda de los pobres y encontrarse con Simeón y Ana. El Niño de Belén no viene a pedir hogares perfectos, sino a habitar nuestra mesa real y enseñarnos a perdonar y volver a empezar.',
    ],
    firma: 'Con afecto y bendición, tus sacerdotes · Parroquia San Pedro Apóstol',
    oracion_mes: {
      etiqueta: 'Nuestra Oración',
      origen: 'Intención del Papa · Diciembre 2026',
      titulo: 'Por las familias monoparentales',
      intencion:
        'Oremos por las familias que experimentan la ausencia de una madre o un padre, para que encuentren apoyo y acompañamiento en la Iglesia, y ayuda y fortaleza en la fe durante los tiempos difíciles.',
      parrafos: [
        'Señor Jesús, mira con ternura a las madres y padres que sacan adelante solos a sus hijos, y haz de nuestra parroquia una casa que acompaña con cercanía y esperanza. Amén.',
      ],
    },
  },
  pagina2: {
    reflexionemos: {
      etiqueta: 'Reflexionemos',
      fuente: 'Iglesia en México · CEM',
      titulo: '«Cuando un silencio apacible lo envolvía todo»',
      parrafos: [
        'En su Mensaje de Navidad 2026, los obispos de México nos invitan a recuperar el silencio que escucha frente al ruido y la prisa, recordando que la paz de Belén es una paz «desarmada y desarmante» que sana a las familias.',
      ],
      enlace_articulo: 'https://cem.org.mx/',
      enlace_canal: 'https://whatsapp.com/channel/0029Vb7Jt3MCBtxCuMqSKq3f',
      texto_canal: 'Seguir canal de WhatsApp de la CEM',
    },
    cuestiones: {
      etiqueta: 'Cuestiones',
      fuente: 'Pastoral Siglo XXI · Arquidiócesis de Monterrey',
      pregunta: '¿Cómo mantener a Cristo en el centro del hogar al cerrar el año?',
      parrafos: [
        '«La Navidad es Él»: reunir a la familia unos minutos frente al nacimiento para agradecer el año que termina, pedir perdón y poner el 2027 en manos de Dios transforma los gestos diarios en oración viva.',
      ],
      enlace_articulo: 'https://pastoralsiglo21.org/',
      enlace_canal: 'https://www.facebook.com/PastoralSiglo21/',
      texto_canal: 'Seguir Pastoral Siglo XXI en Facebook',
    },
  },
  pagina3: {
    actualidad: {
      etiqueta: 'Actualidad',
      fuente: 'Arquidiócesis de Monterrey',
      titulo: 'Inicia el Año Jubilar por los 250 Años de la Arquidiócesis (1777–2027)',
      parrafos: [
        'Del 15 de diciembre de 2026 al 15 de diciembre de 2027 nuestra Iglesia local vive el Año Jubilar por el 250 Aniversario bajo el lema «Agradecer, celebrar y renovar», con el don de la Indulgencia Plenaria.',
      ],
      enlace_articulo: 'https://www.arquidiocesismty.org/',
    },
    pastoral: {
      etiqueta: 'Pastoral',
      fuente: 'Arquidiócesis de Monterrey',
      titulo: 'Agradecer, celebrar y renovar con nuestra generosidad',
      parrafos: [
        'A través de la Campaña del Diezmo 2026–2027 sostenemos la formación de seminaristas, el cuidado de sacerdotes mayores y las obras pastorales de nuestra Arquidiócesis.',
      ],
      enlace_articulo: 'https://www.arquidiocesismty.org/',
    },
  },
  pagina4: {
    sonrie: {
      etiqueta: '¡Sonríe!',
      chistes: [
        '—Oye, ¿cuál es tu propósito para este Año Nuevo? —Aprender a escuchar con más paciencia. —¿Y cuál es el segundo? —¿Eh? Perdón, ¿qué me dijiste?',
      ],
    },
  },
};

const FALLBACK_SUBSIDIOS: SubsidioPdfItem[] = [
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

export const BoletinView: React.FC<BoletinViewProps> = ({
  isStandaloneParishioner = false,
  onExitStandalone,
}) => {
  const [parish, setParish] = useState<ParishConfig>(FALLBACK_PARISH);
  const [sembrando, setSembrando] = useState<SembrandoData>(FALLBACK_SEMBRANDO);
  const [avisosData, setAvisosData] = useState<AvisosPayload>(FALLBACK_AVISOS);
  const [subsidios, setSubsidios] = useState<SubsidioPdfItem[]>(FALLBACK_SUBSIDIOS);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    let active = true;
    const cacheBust = `?v=${Date.now().toString().slice(0, 8)}`;

    fetch(`/parroquias/san-pedro-allende.json${cacheBust}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.parroquia) setParish(data);
      })
      .catch(() => {});

    fetch(`/parroquias/sembrando.json${cacheBust}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.pagina1) setSembrando(data);
      })
      .catch(() => {});

    fetch(`/parroquias/avisos.json${cacheBust}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.avisos)) {
          setAvisosData(data);
        }
      })
      .catch(() => {});

    fetch(`/parroquias/subsidios.json${cacheBust}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.subsidios) && data.subsidios.length > 0) {
          setSubsidios(data.subsidios);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const text = [
      `Boletín parroquial Sembrando. ${parish.parroquia}, ${parish.ciudad}.`,
      sembrando.edicion.domingo_etiqueta,
      sembrando.pagina1.titulo_carta,
      ...sembrando.pagina1.carta_parrafos,
      sembrando.pagina1.firma,
      `Nuestra Oración: ${sembrando.pagina1.oracion_mes.titulo}.`,
      sembrando.pagina1.oracion_mes.intencion,
      ...sembrando.pagina1.oracion_mes.parrafos,
    ].join('. ');

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-MX';
    utterance.rate = 0.96;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const handleShareWhatsApp = () => {
    const shareUrl = 'https://liturgiapro.com/#allende';
    const message = [
      `*«Sembrando» · Boletín Parroquial*`,
      `${parish.parroquia} (Allende, N.L.)`,
      `${sembrando.edicion.domingo_etiqueta} · ${sembrando.edicion.titulo_liturgico}`,
      '',
      `Lee la carta de tus sacerdotes, la oración del mes, noticias de la Iglesia y los horarios de Misas y avisos de esta semana:`,
      shareUrl,
    ].join('\n');
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resumen = parish.resumenCartela || FALLBACK_PARISH.resumenCartela!;

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#26221F] pb-16 print:bg-white print:pb-0">
      {/* Barra superior práctica (solo pantalla) */}
      <div className="no-print sticky top-0 z-30 bg-[#FAF7F2]/95 backdrop-blur border-b border-[#DDD3C2]">
        <div className="max-w-5xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <img
              src={parish.logos.parroquia}
              alt="Parroquia San Pedro Apóstol"
              className="h-8 w-8 object-contain"
            />
            <div className="leading-tight">
              <p className="font-cinzel font-bold text-sm text-[#800020] tracking-wide">
                Sembrando
              </p>
              <p className="text-[11px] text-[#6B6158]">
                {parish.parroquia} · Allende, N.L.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleSpeech}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-[#D9CEBC] text-[#3B332C] hover:border-[#800020] hover:text-[#800020] transition"
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              {isSpeaking ? 'Detener' : 'Escuchar'}
            </button>
            <button
              type="button"
              onClick={handleShareWhatsApp}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#1F7A4C] text-white hover:bg-[#17613B] transition"
            >
              <Share2 className="w-3.5 h-3.5" />
              Compartir
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#800020] text-white hover:bg-[#66001A] transition"
            >
              <Printer className="w-3.5 h-3.5" />
              Imprimir (4 págs.)
            </button>
            {isStandaloneParishioner && onExitStandalone && (
              <button
                type="button"
                onClick={onExitStandalone}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#EFE9DC] text-[#4A4139] hover:bg-[#E4DAC7] transition"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Misal Diario
              </button>
            )}
          </div>
        </div>

        {/* Saltos rápidos entre las 4 páginas */}
        <div className="max-w-5xl mx-auto px-4 pb-2 flex items-center gap-1.5 overflow-x-auto">
          {[
            { id: 'pagina-1', label: 'Pág. 1 · Carta y Oración' },
            { id: 'pagina-2', label: 'Pág. 2 · Reflexionemos y Cuestiones' },
            { id: 'pagina-3', label: 'Pág. 3 · Arquidiócesis' },
            { id: 'pagina-4', label: 'Pág. 4 · Avisos y Servicios' },
            { id: 'subsidios-pdf', label: 'Subsidios PDF' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="shrink-0 px-2.5 py-1 rounded-md text-[11px] font-medium text-[#5A5047] bg-white/80 border border-[#E2D9C9] hover:border-[#800020] hover:text-[#800020] transition"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Contenedor de las 4 hojas editoriales */}
      <div className="max-w-4xl mx-auto px-3 sm:px-6 pt-5 space-y-6 print:max-w-none print:px-0 print:pt-0 print:space-y-0">
        {/* ================================================================
            PÁGINA 1 — PORTADA «SEMBRANDO», CARTA A LA COMUNIDAD Y ORACIÓN
           ================================================================ */}
        <section
          id="pagina-1"
          className="print-sheet page-break-after bg-[#FAF8F4] border border-[#DDD2BF] rounded-2xl shadow-sm p-5 sm:p-8 print:p-0 print:rounded-none"
        >
          {/* Cabecera histórica «Sembrando» con los 3 logotipos */}
          <header className="border-b-2 border-[#800020] pb-4 mb-5">
            <div className="flex items-center justify-between gap-3 mb-3">
              <img
                src={parish.logos.arquidiocesis}
                alt="Arquidiócesis de Monterrey"
                className="h-12 sm:h-14 w-auto object-contain"
              />
              <div className="text-center flex-1">
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#8B6933] font-semibold">
                  Boletín Parroquial Semanal
                </p>
                <h1 className="font-cinzel text-3xl sm:text-5xl font-bold text-[#800020] tracking-wide leading-none mt-1">
                  {sembrando.nombre}
                </h1>
                <p className="font-garamond text-sm sm:text-base font-semibold text-[#1D4E6B] mt-1">
                  {parish.parroquia} · Allende, Nuevo León
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src={parish.logos.parroquia}
                  alt="Escudo Parroquia San Pedro Apóstol"
                  className="h-12 sm:h-14 w-auto object-contain"
                />
                <img
                  src={parish.logos.jubileo250}
                  alt="250 Años Arquidiócesis de Monterrey"
                  className="h-12 sm:h-14 w-auto object-contain hidden sm:block print:block"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E4DAC7] text-[11px] sm:text-xs font-medium text-[#5C5248] uppercase tracking-wider">
              <span>{sembrando.edicion.mes_anio}</span>
              <span>
                Año {sembrando.edicion.anio} · N.° {sembrando.edicion.numero}
              </span>
              <span>{sembrando.edicion.domingo_etiqueta}</span>
            </div>
          </header>

          {/* Carta a la Comunidad (firmada por los tres sacerdotes) */}
          <article className="mb-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#800020]/10 border border-[#800020]/30 text-[#800020] text-xs font-bold uppercase tracking-wider">
                <Heart className="w-3.5 h-3.5" />
                {sembrando.pagina1.etiqueta}
              </span>
              <span className="text-xs font-medium text-[#1D4E6B]">
                {sembrando.edicion.titulo_liturgico} ({sembrando.edicion.ciclo})
              </span>
            </div>

            <h2 className="font-garamond text-2xl sm:text-3xl font-bold text-[#26221F] leading-snug mb-1.5">
              {sembrando.pagina1.titulo_carta}
            </h2>
            <p className="text-xs text-[#7A6A55] font-medium mb-4">
              Lecturas del domingo: {sembrando.pagina1.citas_lecturas}
            </p>

            <div className="space-y-3.5 font-garamond text-[17px] sm:text-[18px] leading-relaxed text-[#2A2521] text-justify">
              {sembrando.pagina1.carta_parrafos.map((p, idx) => (
                <p key={idx} className={idx === 0 ? 'capitular-letter' : ''}>
                  {p}
                </p>
              ))}
            </div>

            <p className="mt-4 text-right font-garamond italic font-semibold text-base text-[#1D4E6B]">
              {sembrando.pagina1.firma}
            </p>
          </article>

          {/* Nuestra Oración — Intención del mes de Roma / México */}
          <div className="page-break-inside-avoid rounded-xl bg-white border-2 border-[#D8C5A0] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#1D4E6B]/10 text-[#1D4E6B] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                {sembrando.pagina1.oracion_mes.etiqueta}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[#8B6933]">
                {sembrando.pagina1.oracion_mes.origen}
              </span>
            </div>

            <h3 className="font-garamond text-xl font-bold text-[#800020] mb-1.5">
              {sembrando.pagina1.oracion_mes.titulo}
            </h3>
            <p className="text-xs sm:text-sm italic text-[#5B5249] bg-[#FAF7F0] border-l-3 border-[#8B6933] pl-3 py-1.5 mb-3">
              {sembrando.pagina1.oracion_mes.intencion}
            </p>

            <div className="space-y-2 font-garamond text-[16px] leading-relaxed text-[#2A2521]">
              {sembrando.pagina1.oracion_mes.parrafos.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <footer className="mt-4 pt-2 border-t border-[#E6DEC9] flex items-center justify-between text-[11px] text-[#7D7267]">
            <span>Sembrando · {parish.parroquia}</span>
            <span className="font-semibold text-[#800020]">Página 1</span>
          </footer>
        </section>

        {/* ================================================================
            PÁGINA 2 — «REFLEXIONEMOS» (CEM) Y «CUESTIONES» (PASTORAL S. XXI)
           ================================================================ */}
        <section
          id="pagina-2"
          className="print-sheet page-break-after bg-[#FAF8F4] border border-[#DDD2BF] rounded-2xl shadow-sm p-5 sm:p-8 print:p-0 print:rounded-none"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-6">
            {/* Columna izquierda: Reflexionemos (CEM) */}
            <article className="flex flex-col justify-between bg-white border border-dashed border-[#BFA882] rounded-2xl p-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#800020]/10 border border-[#800020]/30 text-[#800020] text-xs font-bold uppercase tracking-wider">
                    {sembrando.pagina2.reflexionemos.etiqueta}
                  </span>
                  <span className="text-[11px] font-medium text-[#7A6A55]">
                    {sembrando.pagina2.reflexionemos.fuente}
                  </span>
                </div>

                <h2 className="font-garamond text-2xl font-bold text-[#1D4E6B] leading-snug mb-3">
                  {sembrando.pagina2.reflexionemos.titulo}
                </h2>

                <div className="space-y-3 font-garamond text-[16.5px] leading-relaxed text-[#2A2521] text-justify">
                  {sembrando.pagina2.reflexionemos.parrafos.map((p, idx) => (
                    <p key={idx} className={idx === 0 ? 'capitular-letter' : ''}>
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#ECE4D4] flex flex-wrap items-center gap-2">
                {sembrando.pagina2.reflexionemos.enlace_canal && (
                  <a
                    href={sembrando.pagina2.reflexionemos.enlace_canal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#1F7A4C]/10 text-[#17613B] border border-[#1F7A4C]/30 hover:bg-[#1F7A4C] hover:text-white transition"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    {sembrando.pagina2.reflexionemos.texto_canal || 'Canal de WhatsApp CEM'}
                  </a>
                )}
                {sembrando.pagina2.reflexionemos.enlace_articulo && (
                  <a
                    href={sembrando.pagina2.reflexionemos.enlace_articulo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex items-center gap-1 text-xs font-medium text-[#800020] hover:underline"
                  >
                    Fuente CEM <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <p className="hidden print:block text-[10px] text-[#6B6158]">
                  Fuente oficial: cem.org.mx · Canal de WhatsApp Iglesia en México CEM
                </p>
              </div>
            </article>

            {/* Columna derecha: Cuestiones (Pastoral Siglo XXI / Arquidiócesis) */}
            <article className="flex flex-col justify-between bg-white border border-[#1D4E6B]/30 rounded-2xl p-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#1D4E6B]/10 border border-[#1D4E6B]/30 text-[#1D4E6B] text-xs font-bold uppercase tracking-wider">
                    {sembrando.pagina2.cuestiones.etiqueta}
                  </span>
                  <span className="text-[11px] font-medium text-[#7A6A55]">
                    {sembrando.pagina2.cuestiones.fuente}
                  </span>
                </div>

                <h2 className="font-garamond text-2xl font-bold text-[#800020] leading-snug mb-3">
                  {sembrando.pagina2.cuestiones.pregunta}
                </h2>

                <div className="space-y-3 font-garamond text-[16.5px] leading-relaxed text-[#2A2521] text-justify">
                  {sembrando.pagina2.cuestiones.parrafos.map((p, idx) => (
                    <p key={idx} className={idx === 0 ? 'capitular-letter' : ''}>
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#ECE4D4] flex flex-wrap items-center gap-2">
                {sembrando.pagina2.cuestiones.enlace_canal && (
                  <a
                    href={sembrando.pagina2.cuestiones.enlace_canal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#1D4E6B]/10 text-[#1D4E6B] border border-[#1D4E6B]/30 hover:bg-[#1D4E6B] hover:text-white transition"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    {sembrando.pagina2.cuestiones.texto_canal || 'Pastoral Siglo XXI en Facebook'}
                  </a>
                )}
                {sembrando.pagina2.cuestiones.enlace_articulo && (
                  <a
                    href={sembrando.pagina2.cuestiones.enlace_articulo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex items-center gap-1 text-xs font-medium text-[#1D4E6B] hover:underline"
                  >
                    Leer portal <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <p className="hidden print:block text-[10px] text-[#6B6158]">
                  Fuente: pastoralsiglo21.org · facebook.com/PastoralSiglo21
                </p>
              </div>
            </article>
          </div>

          <footer className="mt-5 pt-2 border-t border-[#E6DEC9] flex items-center justify-between text-[11px] text-[#7D7267]">
            <span>Sembrando · Formación y Vida Espiritual</span>
            <span className="font-semibold text-[#800020]">Página 2</span>
          </footer>
        </section>

        {/* ================================================================
            PÁGINA 3 — «ACTUALIDAD» Y «PASTORAL» (ARQUIDIÓCESIS DE MONTERREY)
           ================================================================ */}
        <section
          id="pagina-3"
          className="print-sheet page-break-after bg-[#FAF8F4] border border-[#DDD2BF] rounded-2xl shadow-sm p-5 sm:p-8 print:p-0 print:rounded-none"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-6">
            {/* Actualidad */}
            <article className="flex flex-col justify-between bg-white border border-[#1D4E6B]/30 rounded-2xl p-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#1D4E6B]/10 border border-[#1D4E6B]/30 text-[#1D4E6B] text-xs font-bold uppercase tracking-wider">
                    {sembrando.pagina3.actualidad.etiqueta}
                  </span>
                  <span className="text-[11px] font-medium text-[#7A6A55]">
                    {sembrando.pagina3.actualidad.fuente}
                  </span>
                </div>

                <h2 className="font-garamond text-2xl font-bold text-[#800020] leading-snug mb-3">
                  {sembrando.pagina3.actualidad.titulo}
                </h2>

                <div className="space-y-3 font-garamond text-[16.5px] leading-relaxed text-[#2A2521] text-justify">
                  {sembrando.pagina3.actualidad.parrafos.map((p, idx) => (
                    <p key={idx} className={idx === 0 ? 'capitular-letter' : ''}>
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#ECE4D4]">
                <a
                  href={sembrando.pagina3.actualidad.enlace_articulo || 'https://www.arquidiocesismty.org/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-print inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4E6B] hover:underline"
                >
                  Ver en arquidiocesismty.org <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <p className="hidden print:block text-[10px] text-[#6B6158]">
                  Más información en www.arquidiocesismty.org
                </p>
              </div>
            </article>

            {/* Pastoral */}
            <article className="flex flex-col justify-between bg-white border border-dashed border-[#BFA882] rounded-2xl p-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#800020]/10 border border-[#800020]/30 text-[#800020] text-xs font-bold uppercase tracking-wider">
                    {sembrando.pagina3.pastoral.etiqueta}
                  </span>
                  <span className="text-[11px] font-medium text-[#7A6A55]">
                    {sembrando.pagina3.pastoral.fuente}
                  </span>
                </div>

                <h2 className="font-garamond text-2xl font-bold text-[#1D4E6B] leading-snug mb-3">
                  {sembrando.pagina3.pastoral.titulo}
                </h2>

                <div className="space-y-3 font-garamond text-[16.5px] leading-relaxed text-[#2A2521] text-justify">
                  {sembrando.pagina3.pastoral.parrafos.map((p, idx) => (
                    <p key={idx} className={idx === 0 ? 'capitular-letter' : ''}>
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#ECE4D4]">
                <a
                  href={sembrando.pagina3.pastoral.enlace_articulo || 'https://www.arquidiocesismty.org/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-print inline-flex items-center gap-1.5 text-xs font-semibold text-[#800020] hover:underline"
                >
                  Portal Arquidiócesis de Monterrey <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <p className="hidden print:block text-[10px] text-[#6B6158]">
                  Arquidiócesis de Monterrey · En Misión Permanente
                </p>
              </div>
            </article>
          </div>

          {/* Franja del Año Jubilar 250 Años */}
          <div className="mt-5 rounded-xl bg-gradient-to-r from-[#800020] to-[#5E0A1D] text-[#FAF7F2] px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={parish.logos.jubileo250}
                alt="Jubileo 250 Años"
                className="h-12 w-12 object-contain bg-white/95 rounded-lg p-1 shrink-0"
              />
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#E6C783] font-semibold">
                  {parish.jubileo.lema}
                </p>
                <p className="font-cinzel text-sm sm:text-base font-bold">
                  {parish.jubileo.titulo}
                </p>
              </div>
            </div>
            <a
              href="https://jubileo250.arquidiocesismty.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="no-print shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FAF7F2] text-[#800020] hover:bg-[#EFE7D8] transition"
            >
              jubileo250.arquidiocesismty.org
            </a>
          </div>

          <footer className="mt-5 pt-2 border-t border-[#E6DEC9] flex items-center justify-between text-[11px] text-[#7D7267]">
            <span>Sembrando · Iglesia y Vida Pastoral</span>
            <span className="font-semibold text-[#800020]">Página 3</span>
          </footer>
        </section>

        {/* ================================================================
            PÁGINA 4 — SERVICIOS, AVISOS PARROQUIALES, ¡SONRÍE! Y PATROCINIO
           ================================================================ */}
        <section
          id="pagina-4"
          className="print-sheet bg-[#FAF8F4] border border-[#DDD2BF] rounded-2xl shadow-sm p-5 sm:p-8 print:p-0 print:rounded-none"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 print:grid-cols-12 gap-5">
            {/* Columna izquierda: Servicios (fiel a Página 4 de Sembrando) */}
            <aside className="md:col-span-4 print:col-span-4 bg-white border-2 border-[#1D4E6B]/30 rounded-2xl p-4 space-y-3.5 text-xs">
              <div className="text-center pb-2 border-b border-[#E4DAC7]">
                <span className="inline-block px-4 py-1 rounded-full bg-[#800020]/10 border border-[#800020]/30 text-[#800020] font-cinzel font-bold text-sm tracking-wide">
                  Servicios
                </span>
              </div>

              <div>
                <h3 className="font-bold text-[#1D4E6B] uppercase tracking-wider text-[11px] mb-1">
                  Sacerdotes
                </h3>
                <ul className="space-y-1 text-[#2E2925]">
                  {parish.clero.map((c, idx) => (
                    <li key={idx}>
                      <span className="font-semibold text-[#800020]">{c.rol}:</span>{' '}
                      <span>{c.nombre}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-[#EEE6D8]">
                <h3 className="font-bold text-[#1D4E6B] uppercase tracking-wider text-[11px] mb-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Misas en Parroquia
                </h3>
                <p className="text-[#2E2925]">
                  <strong className="text-[#800020]">Lunes a Sábado:</strong> {resumen.misaDiaria}
                </p>
                <p className="text-[#2E2925] mt-1">
                  <strong className="text-[#800020]">Domingos:</strong> {resumen.misaDominical}
                </p>
                <p className="text-[11px] text-[#6B6158] mt-0.5">
                  (10:00 a.m. Misa con niños)
                </p>
              </div>

              <div className="pt-2 border-t border-[#EEE6D8]">
                <h3 className="font-bold text-[#1D4E6B] uppercase tracking-wider text-[11px] mb-1">
                  Capillas de la Parroquia
                </h3>
                <ul className="space-y-0.5 text-[#2E2925]">
                  {parish.capillas.map((cap, idx) => (
                    <li key={idx}>• {cap}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-[#EEE6D8] space-y-1 text-[#2E2925]">
                <p>
                  <strong className="text-[#1D4E6B]">Confesiones:</strong> {resumen.confesiones}
                </p>
                <p>
                  <strong className="text-[#1D4E6B]">Hora Santa:</strong> Jueves 6:30 – 7:30 p.m.
                </p>
                <p>
                  <strong className="text-[#1D4E6B]">Bautismos:</strong> Domingos (Pláticas 9:45 a.m.)
                </p>
                <p>
                  <strong className="text-[#1D4E6B]">Catecismo:</strong> Mar 4:30 p.m., Jue 4:00 p.m. y Sáb 10:00 a.m.
                </p>
              </div>

              <div className="pt-2 border-t border-[#EEE6D8] space-y-1.5 text-[#2E2925]">
                <p>
                  <strong className="text-[#1D4E6B]">Oficina Parroquial:</strong>
                  <br />
                  {resumen.oficina}
                </p>
                <p className="flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#800020] shrink-0 mt-0.5" />
                  <span>{parish.direccion}</span>
                </p>
                <p className="flex items-center gap-1.5 font-semibold text-[#800020]">
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <a href={`tel:${parish.telefonoHref}`} className="hover:underline">
                    Tel. {parish.telefono}
                  </a>
                </p>
              </div>
            </aside>

            {/* Columna derecha: Aviso destacado, Misas Año Nuevo, Avisos y ¡Sonríe! */}
            <div className="md:col-span-8 print:col-span-8 flex flex-col justify-between space-y-4">
              {/* Aviso destacado (Oficina cerrada 1 de enero) */}
              {avisosData.avisoDestacado && (
                <div className="rounded-xl bg-[#800020] text-white p-4 shadow-sm">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-[#F1D592] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-[#F1D592] font-semibold">
                        Aviso Importante
                      </p>
                      <h3 className="font-cinzel font-bold text-base sm:text-lg leading-snug">
                        {avisosData.avisoDestacado.titulo}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/90 mt-1 leading-relaxed">
                        {avisosData.avisoDestacado.detalle}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Horarios Especiales (Misas de Año Nuevo en Templo y Capillas) */}
              {avisosData.horariosEspeciales && (
                <div className="rounded-xl bg-white border-2 border-[#C8AE7D] p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-[#800020]" />
                    <h3 className="font-cinzel font-bold text-sm sm:text-base text-[#800020]">
                      {avisosData.horariosEspeciales.titulo}
                    </h3>
                  </div>
                  {avisosData.horariosEspeciales.subtitulo && (
                    <p className="text-xs italic text-[#6B6158] mb-3">
                      {avisosData.horariosEspeciales.subtitulo}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {avisosData.horariosEspeciales.bloques.map((bloque, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg bg-[#FAF7F0] border border-[#E5DAC5] p-3"
                      >
                        <p className="text-xs font-bold text-[#1D4E6B] uppercase tracking-wide mb-1.5">
                          {bloque.fecha}
                        </p>
                        <ul className="space-y-1 text-xs text-[#2B2520]">
                          {bloque.items.map((item, j) => (
                            <li key={j} className="leading-snug">
                              • {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Lista general de Avisos Parroquiales */}
              <div className="rounded-xl bg-white border border-[#DDD2BF] p-4">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#800020]/10 border border-[#800020]/25 text-[#800020] text-xs font-bold uppercase tracking-wider">
                    <Bell className="w-3.5 h-3.5" />
                    Avisos Parroquiales
                  </span>
                  {avisosData.actualizado && (
                    <span className="text-[11px] text-[#7D7267]">
                      Actualizado: {avisosData.actualizado}
                    </span>
                  )}
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-[#2B2520]">
                  {avisosData.avisos.map((aviso, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-snug">
                      <span className="text-[#800020] font-bold mt-0.5">✦</span>
                      <span>{aviso}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ¡Sonríe! */}
              {sembrando.pagina4?.sonrie?.chistes?.length > 0 && (
                <div className="rounded-xl bg-[#FFFDF8] border border-dashed border-[#C7A977] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Smile className="w-4 h-4 text-[#800020]" />
                    <h3 className="font-cinzel font-bold text-sm text-[#800020] uppercase tracking-wider">
                      {sembrando.pagina4.sonrie.etiqueta || '¡Sonríe!'}
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-[13px] font-garamond text-[#3A322C] leading-relaxed">
                    {sembrando.pagina4.sonrie.chistes.map((chiste, idx) => (
                      <p
                        key={idx}
                        className="bg-[#FAF5EA] rounded-lg p-2.5 border border-[#EFE4CE]"
                      >
                        {chiste}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Espacio de Patrocinadores (fiel a la contraportada impresa de Sembrando) */}
              <div className="rounded-xl border border-[#D8CCB7] bg-white p-3">
                <p className="text-[10px] uppercase tracking-widest text-center text-[#7D7267] font-semibold mb-2">
                  Patrocinadores de la Edición Impresa · Allende, N.L.
                </p>
                <div className="grid grid-cols-3 gap-2 text-center">
                  {[1, 2, 3].map((slot) => (
                    <div
                      key={slot}
                      className="rounded-lg border border-dashed border-[#C9B99B] bg-[#FAF7F1] px-2 py-3 flex flex-col items-center justify-center"
                    >
                      <p className="text-[11px] font-bold text-[#1D4E6B] leading-tight">
                        Lugar disponible para tu negocio
                      </p>
                      <p className="text-[10px] text-[#7A6A55] mt-0.5">
                        Informes: {parish.telefono}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <footer className="mt-4 pt-2 border-t border-[#E6DEC9] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#7D7267]">
            <span>
              {parish.parroquia} · {parish.ciudad} · {parish.zonaPastoral}
            </span>
            <span className="font-semibold text-[#800020]">Página 4</span>
          </footer>
        </section>

        {/* ================================================================
            SUBSIDIOS LITÚRGICOS EN PDF (SOLO WEB / CELULAR)
           ================================================================ */}
        {subsidios.length > 0 && (
          <section
            id="subsidios-pdf"
            className="no-print bg-[#FAF8F4] border border-[#DDD2BF] rounded-2xl shadow-sm p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-[#8B6933] font-semibold">
                  Documentos de la Parroquia
                </p>
                <h2 className="font-cinzel text-xl font-bold text-[#800020] flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Subsidios de Misa en PDF
                </h2>
              </div>
              <span className="text-xs text-[#6B6158]">
                Listos para leer en el celular o imprimir
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {subsidios.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#E2D8C7] rounded-xl p-4 flex flex-col justify-between hover:border-[#800020]/50 transition"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#800020]/10 text-[#800020]">
                        {item.categoria}
                      </span>
                      {item.paginas && (
                        <span className="text-[11px] text-[#7D7267]">{item.paginas} págs.</span>
                      )}
                    </div>
                    <h3 className="font-garamond text-lg font-bold text-[#26221F] leading-snug">
                      {item.titulo}
                    </h3>
                    <p className="text-xs font-medium text-[#1D4E6B] mt-0.5">{item.fecha}</p>
                    <p className="text-xs text-[#5E544A] mt-2 leading-relaxed">
                      {item.descripcion}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#EFE8DA] flex items-center gap-2">
                    <a
                      href={item.archivo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#800020] text-white hover:bg-[#66001A] transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Abrir PDF
                    </a>
                    <a
                      href={item.archivo}
                      download
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#F3ECE0] text-[#3B332C] hover:bg-[#E7DCC9] transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Descargar
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
