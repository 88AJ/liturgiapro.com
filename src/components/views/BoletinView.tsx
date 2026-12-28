import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bell,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Copy,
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
import { IlluminatedMissalFrame } from '../sacred/IlluminatedMissalFrame';
import {
  GothicArabicRosette,
  MissalDivider,
  MissalParagraph,
} from '../sacred/SacredOrnaments';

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
    imagen?: string;
    expira?: string;
  };
  horariosEspeciales?: {
    titulo: string;
    subtitulo?: string;
    expira?: string;
    bloques: {
      fecha: string;
      items: string[];
    }[];
  };
  avisos: string[];
}

function isNotExpired(expira?: string): boolean {
  if (!expira) return true;
  try {
    const todayMty = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Monterrey',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
    return todayMty <= expira;
  } catch {
    return true;
  }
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
  whatsappComunidad?: string;
  facebookOficial?: string;
  ereccionCanonica: string;
  clero: { rol: string; nombre: string }[];
  capillas: string[];
  serviciosLiturgicos?: {
    misasParroquia: {
      lunesASabado: string;
      domingos: string;
    };
    misasCapillas: { capilla: string; horario: string }[];
    adoracion: string;
    confesiones: string;
    bautismos: string;
    catecismo: string;
  };
  logos: {
    arquidiocesis: string;
    parroquia: string;
    jubileo250: string;
  };
  arte?: {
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

const PARISH_FB_URL = 'https://www.facebook.com/profile.php?id=100080397279166';
const PARISH_WHATSAPP_URL = 'https://whatsapp.com/channel/0029VbCMWuVJpe8lLNXem30v';
const PARISH_HERO_VIDEO_URL =
  'https://www.youtube.com/embed/FoAV4Y_PHCA?autoplay=1&mute=1&loop=1&playlist=FoAV4Y_PHCA&controls=0&modestbranding=1&rel=0&playsinline=1&disablekb=1&fs=0&iv_load_policy=3';

function buildFacebookPluginUrl(widthPx: number): string {
  const safeWidth = Math.max(260, Math.min(500, Math.round(widthPx)));
  return `https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fprofile.php%3Fid%3D100080397279166&tabs=timeline&width=${safeWidth}&height=640&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false`;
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
    'Capilla Ntra. Sra. de Fátima (El Cerrito) · Jueves 4:00 p.m.',
    'Capilla El Señor de la Misericordia · Sábados 4:30 p.m.',
    'Capilla Sagrado Corazón · Domingos 9:00 a.m.',
    'Capilla San Judas Tadeo · Domingos 11:00 a.m.',
    'Capilla Ntra. Sra. del Rosario · Domingos 1:00 p.m.',
  ],
  serviciosLiturgicos: {
    misasParroquia: {
      lunesASabado: '8:00 a.m. y 6:00 p.m.',
      domingos: '8:00 a.m., 10:00 a.m. (Misa con niños), 12:00 p.m. y 6:00 p.m.',
    },
    misasCapillas: [
      { capilla: 'Ntra. Sra. de Fátima (El Cerrito)', horario: 'Jueves · 4:00 p.m.' },
      { capilla: 'El Señor de la Misericordia', horario: 'Sábados · 4:30 p.m.' },
      { capilla: 'Sagrado Corazón', horario: 'Domingos · 9:00 a.m.' },
      { capilla: 'San Judas Tadeo', horario: 'Domingos · 11:00 a.m.' },
      { capilla: 'Ntra. Sra. del Rosario', horario: 'Domingos · 1:00 p.m.' },
    ],
    adoracion: 'Jueves: Exposición del Santísimo (9:00 a.m. a 5:00 p.m.) y Hora Santa (6:30 a 7:30 p.m.)',
    confesiones: 'Jueves, Viernes y Sábados 6:00 p.m. · Domingos 10:00 a.m. y 12:00 p.m.',
    bautismos: 'Domingos 1:00 p.m. (Comunitarios · Pláticas 9:45 a.m.)',
    catecismo: 'Martes 4:30 p.m. · Jueves 4:00 p.m. · Sábados 10:00 a.m.',
  },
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
    oficina: 'Lunes a Viernes: 9 am a 1 pm y 3 a 7 pm · Sábados: 9 am a 1 pm',
  },
};

const FALLBACK_AVISOS: AvisosPayload = {
  actualizado: '2026-12-26',
  avisoDestacado: {
    titulo: 'Oficina Parroquial Cerrada · 31 de diciembre y 1 de enero del 2027',
    detalle:
      'La Parroquia San Pedro Apóstol les desea Feliz Año Nuevo. Que Dios bendiga sus hogares, les conceda salud, alegría y paz en este nuevo año. La oficina parroquial permanecerá cerrada los días 31 de diciembre y 1 de enero del 2027.',
    imagen: '/avisos/oficina-cerrada-ano-nuevo-2027.jpg',
  },
  horariosEspeciales: {
    titulo: 'Misas de Año Nuevo (Templo Parroquial y Capillas)',
    subtitulo: 'Mismo horario que Navidad · Acompáñanos en familia y llega con tiempo',
    bloques: [
      {
        fecha: 'Jueves 31 de diciembre · Víspera de Año Nuevo',
        items: [
          '8:00 a.m. · Templo Parroquial San Pedro Apóstol',
          '4:00 p.m. · Capilla Nuestra Señora de Fátima (El Cerrito)',
          '6:00 p.m. · Templo Parroquial San Pedro Apóstol (Acción de Gracias)',
          '7:00 p.m. · Capilla San Judas Tadeo (Allende, N.L.)',
        ],
      },
      {
        fecha: 'Viernes 1 de enero del 2027 · Santa María, Madre de Dios (Precepto)',
        items: [
          '10:00 a.m. · Templo Parroquial San Pedro Apóstol',
          '12:00 p.m. · Templo Parroquial San Pedro Apóstol',
          '6:00 p.m. · Templo Parroquial San Pedro Apóstol',
        ],
      },
    ],
  },
  avisos: [
    'Oficina Parroquial Cerrada los días jueves 31 de diciembre y viernes 1 de enero del 2027. ¡Feliz Año Nuevo lleno de bendiciones!',
    'Misas del jueves 31 de diciembre: 8:00 a.m. (Parroquia), 4:00 p.m. (Capilla Ntra. Sra. de Fátima), 6:00 p.m. (Parroquia) y 7:00 p.m. (Capilla San Judas Tadeo).',
    'Misas del viernes 1 de enero del 2027 (igual que el 25 de diciembre): 10:00 a.m., 12:00 p.m. y 6:00 p.m. en el Templo Parroquial San Pedro Apóstol.',
    'Viernes 8 de enero del 2027 · 6:00 p.m.: Misa Solemne de Acción de Gracias por el 16.° Aniversario Sacerdotal de nuestro Vicario Parroquial, Pbro. Diego Andrés Reyes Martínez, en el Templo Parroquial. ¡Acompáñanos a dar gracias a Dios por su ministerio!',
    'Únete a nuestra Comunidad oficial de WhatsApp de la Parroquia San Pedro Apóstol para recibir avisos y horarios al instante.',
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
      'Al acercarnos al cierre de este año y celebrar la Fiesta de la Sagrada Familia, queremos llegar hasta tu hogar con una palabra cercana y agradecida. Las lecturas de este domingo nos muestran una casa de carne y hueso: cuidar y sostener con paciencia a nuestros padres mayores es una ofrenda viva que Dios nunca olvida.',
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
  const [copiedLink, setCopiedLink] = useState(false);
  const fbContainerRef = useRef<HTMLDivElement | null>(null);
  const [fbWidth, setFbWidth] = useState<number>(340);

  useEffect(() => {
    const updateWidth = () => {
      const measured = fbContainerRef.current?.clientWidth || window.innerWidth - 48;
      const clamped = Math.max(260, Math.min(500, Math.floor(measured)));
      setFbWidth((prev) => (Math.abs(prev - clamped) >= 8 ? clamped : prev));
    };
    updateWidth();
    const ro =
      typeof ResizeObserver !== 'undefined' && fbContainerRef.current
        ? new ResizeObserver(updateWidth)
        : null;
    if (ro && fbContainerRef.current) ro.observe(fbContainerRef.current);
    window.addEventListener('resize', updateWidth);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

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

  const STANDALONE_SHARE_URL = 'https://liturgiapro.com/sembrando/';

  const handleShareWhatsApp = () => {
    const message = [
      `*«Sembrando» · Boletín Parroquial*`,
      `${parish.parroquia} (Allende, N.L.)`,
      `${sembrando.edicion.domingo_etiqueta} · ${sembrando.edicion.titulo_liturgico}`,
      '',
      'Lee la carta de tus sacerdotes, la oración del mes, noticias de la Iglesia y los horarios oficiales de Misas y avisos de esta semana:',
      STANDALONE_SHARE_URL,
    ].join('\n');
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const handleCopyDirectLink = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(STANDALONE_SHARE_URL);
      }
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2600);
    } catch {
      window.prompt('Copia este enlace directo del boletín:', STANDALONE_SHARE_URL);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resumen = parish.resumenCartela || FALLBACK_PARISH.resumenCartela!;
  const temploImg = parish.arte?.templo || '/arte/templo_san_pedro_allende.jpg';
  const beuronImg = parish.arte?.beuronDefault || '/arte/default_beuron.jpg';
  const estatuaImg = '/arte/san_pedro_estatua.jpg';
  const parishWhatsAppUrl = parish.whatsappComunidad || PARISH_WHATSAPP_URL;
  const parishFbUrl = parish.facebookOficial || PARISH_FB_URL;
  const avisoDestacadoActivo =
    avisosData.avisoDestacado && isNotExpired(avisosData.avisoDestacado.expira)
      ? avisosData.avisoDestacado
      : undefined;
  const horariosEspecialesActivos =
    avisosData.horariosEspeciales && isNotExpired(avisosData.horariosEspeciales.expira)
      ? avisosData.horariosEspeciales
      : undefined;

  return (
    <div
      className={`sembrando-shell min-h-screen pb-16 print:pb-0 ${
        !isStandaloneParishioner ? 'rounded-2xl overflow-hidden' : ''
      }`}
    >
      {/* ==================================================================
          HERO CINEMATOGRÁFICO (SOLO PANTALLA · ESTILO PASCUA-2026)
         ================================================================== */}
      <header className="no-print sembrando-hero text-white flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="sembrando-hero-media"
          style={{ backgroundImage: `url('${temploImg}')` }}
        >
          <iframe
            src={PARISH_HERO_VIDEO_URL}
            title="Parroquia San Pedro Apóstol, Allende Nuevo León"
            className="sembrando-hero-video"
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>

        {/* Rosetón Gótico-Árabe y filete interior dorado (identidad Lux Nova) */}
        <div className="pointer-events-none absolute -right-24 -top-24 sm:-right-16 sm:-top-16 w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] opacity-35 z-[2]">
          <GothicArabicRosette color={sembrando.edicion.color_liturgico} className="w-full h-full lux-rosette-spin" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 sm:inset-4 rounded-xl border border-[#E8C36A]/28 z-[2]"
        />

        {/* Barra superior flotante con los 3 escudos + navegación */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 pb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={parish.logos.parroquia}
              alt="Logo Parroquia San Pedro Apóstol"
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-white p-1.5 object-contain shadow-lg ring-2 ring-[#d5b47d]/60 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#f0d8a8] font-bold">
                Parroquia
              </p>
              <p className="text-base sm:text-xl font-black uppercase leading-tight tracking-wide [text-shadow:0_2px_10px_rgba(0,0,0,0.75)]">
                San Pedro Apóstol
              </p>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#efe2c7]">
                Allende, N.L. · Arquidiócesis de Monterrey
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <nav
              aria-label="Navegación del boletín"
              className="hidden lg:flex items-center gap-5 text-xs uppercase tracking-[0.13em] font-bold text-[#fff4dc] [text-shadow:0_1px_8px_rgba(0,0,0,0.85)]"
            >
              {[
                { id: 'pagina-1', label: 'Carta' },
                { id: 'pagina-2', label: 'Formación' },
                { id: 'pagina-3', label: 'Arquidiócesis' },
                { id: 'pagina-4', label: 'Horarios y Avisos' },
                { id: 'facebook-live', label: 'Facebook' },
                { id: 'subsidios-pdf', label: 'Subsidios' },
              ].map((nav) => (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => scrollToSection(nav.id)}
                  className="hover:text-[#f3d69a] transition cursor-pointer"
                >
                  {nav.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <img
                src={parish.logos.arquidiocesis}
                alt="Arquidiócesis de Monterrey"
                className="h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-white/95 p-1 object-contain shadow-md"
              />
              <img
                src={parish.logos.jubileo250}
                alt="Año Jubilar 250 Años"
                className="h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-white/95 p-1 object-contain shadow-md"
              />
            </div>
          </div>
        </div>

        {/* Contenido monumental del Hero (fluido en iPhone y escritorio) */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 pb-9 sm:pb-12 pt-3 sm:pt-6">
          <div className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-[#151822]/78 border border-[#d5b47d]/55 text-[#f7e2b6] text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-[#d5b47d] shrink-0" />
            <span>Boletín Parroquial Semanal</span>
            <span className="opacity-60">·</span>
            <span>
              {sembrando.edicion.mes_anio} · N.° {sembrando.edicion.numero}
            </span>
          </div>

          <h1 className="sembrando-fancy text-[clamp(2.35rem,11vw,5.6rem)] font-bold leading-[0.94] mt-3.5 uppercase tracking-wide text-white [text-shadow:0_6px_26px_rgba(0,0,0,0.65)] max-w-full">
            {sembrando.nombre}
          </h1>

          <p className="text-base sm:text-2xl font-bold text-[#f3d69a] mt-2.5 leading-snug [text-shadow:0_2px_10px_rgba(0,0,0,0.8)]">
            {sembrando.edicion.domingo_etiqueta} · {sembrando.edicion.titulo_liturgico}
          </p>

          <p className="text-sm sm:text-base md:text-lg font-medium max-w-3xl mt-2 text-[#f1e7d4]/95 leading-relaxed [text-shadow:0_1px_8px_rgba(0,0,0,0.85)]">
            Carta de tus sacerdotes, intención de oración del Papa, formación de la Iglesia en México y la Arquidiócesis de Monterrey, horarios oficiales de Misas y avisos de nuestra comunidad.
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('pagina-4')}
              className="inline-flex items-center gap-2 bg-[#b7893d] text-[#1f1b22] px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wide shadow-lg hover:bg-[#cca052] transition cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              Horarios y Avisos
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 bg-[#0f223f]/95 border border-[#f3d69a] text-[#fff5df] px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wide shadow-lg hover:bg-[#17335f] transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Imprimir (4 págs.)
            </button>

            <a
              href={parishWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1c6f45]/95 border border-[#7ad3a1]/55 text-white px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wide shadow-lg hover:bg-[#155a37] transition"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Parroquial
            </a>

            <button
              type="button"
              onClick={handleShareWhatsApp}
              className="inline-flex items-center gap-2 bg-black/50 border border-[#d5b47d]/50 text-[#f6efdf] px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wide backdrop-blur-sm hover:bg-black/70 transition cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              Compartir
            </button>

            <button
              type="button"
              onClick={handleCopyDirectLink}
              className="inline-flex items-center gap-2 bg-black/50 border border-white/30 text-[#f6efdf] px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wide backdrop-blur-sm hover:bg-black/70 transition cursor-pointer"
            >
              {copiedLink ? <Check className="w-4 h-4 text-[#7ad3a1]" /> : <Copy className="w-4 h-4" />}
              {copiedLink ? '¡Enlace copiado!' : 'Copiar enlace'}
            </button>

            <button
              type="button"
              onClick={handleToggleSpeech}
              className="inline-flex items-center gap-2 bg-black/50 border border-white/30 text-[#f6efdf] px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wide backdrop-blur-sm hover:bg-black/70 transition cursor-pointer"
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              {isSpeaking ? 'Detener' : 'Escuchar'}
            </button>

            {isStandaloneParishioner && onExitStandalone && (
              <button
                type="button"
                onClick={onExitStandalone}
                className="inline-flex items-center gap-2 bg-white/15 border border-white/35 text-white px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wide backdrop-blur-sm hover:bg-white/25 transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Misal Diario
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ==================================================================
          CONTENIDO PRINCIPAL (CON PROFUNDIDAD VISUAL DE PASCUA-2026)
         ================================================================== */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 pt-6 sm:pt-7 space-y-7 sm:space-y-8 print:max-w-none print:px-0 print:pt-0 print:space-y-0">
        {/* Aviso oficial de Año Nuevo con flyer de la parroquia (solo pantalla, con expiración automática) */}
        {avisoDestacadoActivo && (
          <section className="no-print max-w-6xl mx-auto sembrando-surface rounded-2xl p-4 sm:p-6 border-l-4 border-l-[#9E1B1B]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              {avisoDestacadoActivo.imagen && (
                <div className="md:col-span-4 lg:col-span-3">
                  <a
                    href={avisoDestacadoActivo.imagen}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-xl overflow-hidden border-2 border-[#b7893d] shadow-md hover:opacity-95 transition"
                    title="Abrir imagen oficial en pantalla completa"
                  >
                    <img
                      src={avisoDestacadoActivo.imagen}
                      alt={avisoDestacadoActivo.titulo}
                      className="w-full h-auto object-cover"
                    />
                  </a>
                </div>
              )}

              <div
                className={
                  avisoDestacadoActivo.imagen
                    ? 'md:col-span-8 lg:col-span-9 space-y-3'
                    : 'md:col-span-12 space-y-3'
                }
              >
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#9e1b24]/12 text-[#9e1b24] flex items-center justify-center shrink-0 mt-0.5">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="inline-block text-[11px] font-black uppercase tracking-[0.16em] text-[#9e1b24]">
                      Aviso Oficial · Año Nuevo 2027
                    </span>
                    <h2 className="sembrando-fancy text-2xl sm:text-3xl font-bold text-[#221b15] leading-tight mt-0.5">
                      {avisoDestacadoActivo.titulo}
                    </h2>
                    <p className="text-sm sm:text-base text-[#4f4338] mt-1 leading-relaxed">
                      {avisoDestacadoActivo.detalle}
                    </p>
                  </div>
                </div>

                {horariosEspecialesActivos && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {horariosEspecialesActivos.bloques.map((bloque, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-white/85 border border-[#d6c29e] p-3.5"
                      >
                        <p className="text-[11px] font-black uppercase tracking-wider text-[#1D4E6B] mb-1.5">
                          {bloque.fecha}
                        </p>
                        <ul className="space-y-1 text-xs sm:text-sm text-[#2a2118]">
                          {bloque.items.map((item, j) => (
                            <li key={j} className="leading-snug flex items-start gap-1.5">
                              <span className="text-[#9e1b24] font-bold">✦</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('pagina-4')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#9e1b24] text-white text-xs font-black uppercase tracking-wider hover:bg-[#7d141b] transition cursor-pointer"
                  >
                    Ver todos los horarios y servicios <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {avisoDestacadoActivo.imagen && (
                    <a
                      href={avisoDestacadoActivo.imagen}
                      download="Aviso-Oficina-Cerrada-Ano-Nuevo-2027.jpg"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#efe4ce] text-[#2a2118] text-xs font-black uppercase tracking-wider hover:bg-[#e3d2b2] transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Guardar imagen
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Destacados Visuales en 3 Tarjetas Fotográficas (solo pantalla) */}
        <section className="no-print space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#7c5c28]">
                Edición N.° {sembrando.edicion.numero} · {sembrando.edicion.periodo_texto}
              </p>
              <h2 className="sembrando-fancy text-3xl sm:text-4xl font-bold uppercase text-[#241c15]">
                Destacados de esta Semana
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Highlight 1 */}
            <button
              type="button"
              onClick={() => scrollToSection('pagina-1')}
              className="sembrando-highlight text-left p-5 flex flex-col justify-end cursor-pointer"
              style={{ backgroundImage: `url('${beuronImg}')` }}
            >
              <div className="relative z-10">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#b7893d] text-[#1f1b22] text-[10px] font-black uppercase tracking-widest mb-2">
                  Página 1 · Carta Dominical
                </span>
                <h3 className="sembrando-fancy text-2xl font-bold text-white leading-tight">
                  {sembrando.pagina1.titulo_carta}
                </h3>
                <p className="text-xs text-[#efe3cd] mt-1.5">
                  {sembrando.edicion.titulo_liturgico} · Intención del Papa del mes
                </p>
              </div>
            </button>

            {/* Highlight 2 */}
            <button
              type="button"
              onClick={() => scrollToSection('pagina-4')}
              className="sembrando-highlight text-left p-5 flex flex-col justify-end cursor-pointer"
              style={{ backgroundImage: `url('${temploImg}')` }}
            >
              <div className="relative z-10">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#9e1b24] text-white text-[10px] font-black uppercase tracking-widest mb-2">
                  Página 4 · Horarios Especiales
                </span>
                <h3 className="sembrando-fancy text-2xl font-bold text-white leading-tight">
                  Misas de Año Nuevo en Templo y Capillas
                </h3>
                <p className="text-xs text-[#efe3cd] mt-1.5">
                  31 de diciembre y 1 de enero · Mismo horario que Navidad
                </p>
              </div>
            </button>

            {/* Highlight 3 — Estatua real de San Pedro + insignia 250 Años */}
            <button
              type="button"
              onClick={() => scrollToSection('pagina-3')}
              className="sembrando-highlight text-left p-5 flex flex-col justify-between cursor-pointer"
              style={{
                backgroundImage: `url('${estatuaImg}')`,
                backgroundPosition: 'center 25%',
              }}
            >
              <div className="relative z-10 flex justify-start">
                <img
                  src={parish.logos.jubileo250}
                  alt="Jubileo 250 Años"
                  className="h-11 w-11 rounded-full bg-white/95 p-1 object-contain shadow-md ring-2 ring-[#d5b47d]/70"
                />
              </div>
              <div className="relative z-10 mt-6">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#f3d69a] text-[#1f1b22] text-[10px] font-black uppercase tracking-widest mb-2">
                  Páginas 2 y 3 · Iglesia Viva
                </span>
                <h3 className="sembrando-fancy text-2xl font-bold text-white leading-tight [text-shadow:0_2px_10px_rgba(0,0,0,0.8)]">
                  Año Jubilar 250 Años y Mensaje CEM
                </h3>
                <p className="text-xs text-[#efe3cd] mt-1.5 [text-shadow:0_1px_6px_rgba(0,0,0,0.85)]">
                  Arquidiócesis de Monterrey · Pastoral Siglo XXI · CEM México
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* ================================================================
            PÁGINA 1 — CARTA A LA COMUNIDAD + NUESTRA ORACIÓN (CÓDICE ILUMINADO)
           ================================================================ */}
        <section id="pagina-1" className="print-sheet page-break-after">
          <IlluminatedMissalFrame
            color={sembrando.edicion.color_liturgico}
            showArch={true}
            archTitle={sembrando.pagina1.titulo_carta}
            archSubtitle={`Página 1 · ${sembrando.edicion.domingo_etiqueta} · ${sembrando.edicion.ciclo}`}
            animKey={`sembrando-p1-${sembrando.edicion.domingo_fecha}`}
            className="max-w-6xl"
          >
          {/* Cabecera impresa (visible al imprimir en hoja 1) */}
          <div className="hidden print:block border-b-2 border-[#800020] pb-3 mb-4">
            <div className="flex items-center justify-between gap-3 mb-2">
              <img
                src={parish.logos.arquidiocesis}
                alt="Arquidiócesis de Monterrey"
                className="h-12 w-auto object-contain"
              />
              <div className="text-center flex-1">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#8B6933] font-bold">
                  Boletín Parroquial Semanal
                </p>
                <p className="font-cinzel text-3xl font-bold text-[#800020] leading-none mt-1">
                  {sembrando.nombre}
                </p>
                <p className="font-garamond text-sm font-semibold text-[#1D4E6B] mt-0.5">
                  {parish.parroquia} · Allende, Nuevo León
                </p>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src={parish.logos.parroquia}
                  alt="Parroquia San Pedro Apóstol"
                  className="h-12 w-auto object-contain"
                />
                <img
                  src={parish.logos.jubileo250}
                  alt="Jubileo 250 Años"
                  className="h-12 w-auto object-contain"
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#5C5248] border-t border-[#E4DAC7] pt-1.5">
              <span>{sembrando.edicion.mes_anio}</span>
              <span>
                Año {sembrando.edicion.anio} · N.° {sembrando.edicion.numero}
              </span>
              <span>{sembrando.edicion.domingo_etiqueta}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-7 items-start">
            {/* Columna principal: Carta a la Comunidad */}
            <article className="lg:col-span-7 print:col-span-12">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#800020] text-[#fdfaf2] text-[11px] font-extrabold uppercase tracking-[0.14em]">
                  <Heart className="w-3.5 h-3.5" />
                  {sembrando.pagina1.etiqueta}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#b7893d]/18 border border-[#b7893d]/40 text-[#6e4f1d] text-[11px] font-bold uppercase tracking-wider">
                  Página 1 · {sembrando.edicion.ciclo}
                </span>
              </div>

              <h2 className="sembrando-fancy text-3xl sm:text-5xl font-bold text-[#241c15] leading-[1.06]">
                {sembrando.pagina1.titulo_carta}
              </h2>
              <p className="text-xs sm:text-sm font-bold text-[#1D4E6B] mt-2">
                {sembrando.edicion.titulo_liturgico}
              </p>
              <p className="text-xs text-[#73614d] font-semibold mt-0.5 mb-5">
                Lecturas del domingo: {sembrando.pagina1.citas_lecturas}
              </p>

              <div className="space-y-4 font-serif text-[19px] leading-[1.72] text-[#1A1A1A]">
                {sembrando.pagina1.carta_parrafos.map((p, idx) =>
                  idx === 0 ? (
                    <MissalParagraph key={idx} text={p} className="missal-prose" />
                  ) : (
                    <p key={idx}>{p}</p>
                  )
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-[#d8c9ae] flex flex-wrap items-center justify-between gap-2">
                <p className="font-garamond italic font-bold text-base sm:text-lg text-[#800020]">
                  {sembrando.pagina1.firma}
                </p>
              </div>
            </article>

            {/* Columna lateral oscura carbón + oro: Nuestra Oración (Intención del Papa) */}
            <aside className="lg:col-span-5 print:col-span-12 page-break-inside-avoid sembrando-dark-card p-6">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#d6b26e]/50 bg-[#d6b26e]/15 text-[#f6dfb0] text-[11px] font-black uppercase tracking-[0.14em]">
                  <Sparkles className="w-3.5 h-3.5" />
                  {sembrando.pagina1.oracion_mes.etiqueta}
                </div>

                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#d5b47d] mt-3">
                  {sembrando.pagina1.oracion_mes.origen}
                </p>

                <h3 className="sembrando-fancy text-3xl font-bold text-white leading-tight mt-1">
                  {sembrando.pagina1.oracion_mes.titulo}
                </h3>

                <blockquote className="mt-3 p-3.5 rounded-xl bg-white/5 border-l-4 border-[#d5b47d] text-xs sm:text-sm italic text-[#efe3cd] leading-relaxed">
                  {sembrando.pagina1.oracion_mes.intencion}
                </blockquote>

                <div className="mt-4 space-y-3 font-garamond text-[17px] leading-relaxed text-[#f6efdf]">
                  {sembrando.pagina1.oracion_mes.parrafos.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <footer className="hidden print:flex mt-4 pt-2 border-t border-[#d8c9ae] items-center justify-between text-[10px] text-[#6b5d4d]">
            <span>Sembrando · {parish.parroquia}</span>
            <span className="font-bold text-[#9E1B1B]">Página 1</span>
          </footer>
          </IlluminatedMissalFrame>
        </section>

        {/* ================================================================
            PÁGINA 2 — «REFLEXIONEMOS» (CEM) Y «CUESTIONES» (PASTORAL S. XXI)
           ================================================================ */}
        <section id="pagina-2" className="print-sheet page-break-after">
          <IlluminatedMissalFrame
            color="Rojo"
            showArch={false}
            animKey={`sembrando-p2-${sembrando.edicion.domingo_fecha}`}
            className="max-w-6xl"
          >
          <MissalDivider symbol="✠" label="Página 2 · Reflexionemos y Cuestiones de Fe" />
          <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
            <div>
              <p className="rubric text-[14px]">
                Formación y Vida Espiritual
              </p>
              <h2 className="sembrando-fancy text-2xl sm:text-3xl font-bold uppercase text-[#1A1A1A]">
                Reflexionemos y Cuestiones de Fe
              </h2>
            </div>
            <span className="text-xs font-sans font-semibold text-[#6E6357]">
              Fuentes oficiales: CEM México · Pastoral Siglo XXI
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-6">
            {/* Reflexionemos (CEM) */}
            <article className="sembrando-day-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#800020]/10 border border-[#800020]/30 text-[#800020] text-[11px] font-black uppercase tracking-widest">
                    {sembrando.pagina2.reflexionemos.etiqueta}
                  </span>
                  <span className="text-[11px] font-bold text-[#7c5c28]">
                    {sembrando.pagina2.reflexionemos.fuente}
                  </span>
                </div>

                <h3 className="sembrando-fancy text-2xl sm:text-3xl font-bold text-[#1D4E6B] leading-snug mb-3">
                  {sembrando.pagina2.reflexionemos.titulo}
                </h3>

                <div className="space-y-3 font-serif text-[18.5px] leading-[1.7] text-[#1A1A1A]">
                  {sembrando.pagina2.reflexionemos.parrafos.map((p, idx) =>
                    idx === 0 ? (
                      <MissalParagraph key={idx} text={p} className="missal-prose" />
                    ) : (
                      <p key={idx}>{p}</p>
                    )
                  )}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#e8decb] flex flex-wrap items-center gap-2.5">
                {sembrando.pagina2.reflexionemos.enlace_canal && (
                  <a
                    href={sembrando.pagina2.reflexionemos.enlace_canal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wide bg-[#1c6f45] text-white hover:bg-[#155a37] transition"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    {sembrando.pagina2.reflexionemos.texto_canal || 'WhatsApp CEM'}
                  </a>
                )}
                {sembrando.pagina2.reflexionemos.enlace_articulo && (
                  <a
                    href={sembrando.pagina2.reflexionemos.enlace_articulo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex items-center gap-1 text-xs font-bold text-[#800020] hover:underline"
                  >
                    cem.org.mx <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <p className="hidden print:block text-[10px] text-[#6b5d4d]">
                  Fuente oficial: cem.org.mx · Canal WhatsApp Iglesia en México CEM
                </p>
              </div>
            </article>

            {/* Cuestiones (Pastoral Siglo XXI) */}
            <article className="sembrando-day-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#1D4E6B]/12 border border-[#1D4E6B]/30 text-[#1D4E6B] text-[11px] font-black uppercase tracking-widest">
                    {sembrando.pagina2.cuestiones.etiqueta}
                  </span>
                  <span className="text-[11px] font-bold text-[#7c5c28]">
                    {sembrando.pagina2.cuestiones.fuente}
                  </span>
                </div>

                <h3 className="sembrando-fancy text-2xl sm:text-3xl font-bold text-[#800020] leading-snug mb-3">
                  {sembrando.pagina2.cuestiones.pregunta}
                </h3>

                <div className="space-y-3 font-serif text-[18.5px] leading-[1.7] text-[#1A1A1A]">
                  {sembrando.pagina2.cuestiones.parrafos.map((p, idx) =>
                    idx === 0 ? (
                      <MissalParagraph key={idx} text={p} className="missal-prose" />
                    ) : (
                      <p key={idx}>{p}</p>
                    )
                  )}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#e8decb] flex flex-wrap items-center gap-2.5">
                {sembrando.pagina2.cuestiones.enlace_canal && (
                  <a
                    href={sembrando.pagina2.cuestiones.enlace_canal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wide bg-[#14375a] text-white hover:bg-[#0e2944] transition"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    {sembrando.pagina2.cuestiones.texto_canal || 'Pastoral Siglo XXI'}
                  </a>
                )}
                {sembrando.pagina2.cuestiones.enlace_articulo && (
                  <a
                    href={sembrando.pagina2.cuestiones.enlace_articulo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex items-center gap-1 text-xs font-bold text-[#1D4E6B] hover:underline"
                  >
                    pastoralsiglo21.org <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <p className="hidden print:block text-[10px] text-[#6b5d4d]">
                  Fuente: pastoralsiglo21.org · facebook.com/PastoralSiglo21
                </p>
              </div>
            </article>
          </div>

          <footer className="hidden print:flex mt-4 pt-2 border-t border-[#d8c9ae] items-center justify-between text-[10px] text-[#6b5d4d]">
            <span>Sembrando · Formación y Vida Espiritual</span>
            <span className="font-bold text-[#9E1B1B]">Página 2</span>
          </footer>
          </IlluminatedMissalFrame>
        </section>

        {/* ================================================================
            PÁGINA 3 — «ACTUALIDAD» Y «PASTORAL» (ARQUIDIÓCESIS DE MONTERREY)
           ================================================================ */}
        <section id="pagina-3" className="print-sheet page-break-after">
          <IlluminatedMissalFrame
            color="Blanco"
            showArch={false}
            animKey={`sembrando-p3-${sembrando.edicion.domingo_fecha}`}
            className="max-w-6xl"
          >
          <MissalDivider symbol="❖" label="Página 3 · Arquidiócesis de Monterrey" />
          <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
            <div>
              <p className="rubric text-[14px]">
                Iglesia Diocesana · Año Jubilar 250 Años
              </p>
              <h2 className="sembrando-fancy text-2xl sm:text-3xl font-bold uppercase text-[#1A1A1A]">
                Arquidiócesis de Monterrey
              </h2>
            </div>
            <a
              href="https://www.arquidiocesismty.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="no-print inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1D4E6B] hover:underline"
            >
              arquidiocesismty.org <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-6">
            {/* Actualidad */}
            <article className="sembrando-day-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#1D4E6B] text-white text-[11px] font-black uppercase tracking-widest">
                    {sembrando.pagina3.actualidad.etiqueta}
                  </span>
                  <span className="text-[11px] font-bold text-[#7c5c28]">
                    {sembrando.pagina3.actualidad.fuente}
                  </span>
                </div>
                <h3 className="sembrando-fancy text-2xl sm:text-3xl font-bold text-[#800020] leading-snug mb-3">
                  {sembrando.pagina3.actualidad.titulo}
                </h3>
                <div className="space-y-3 font-serif text-[18.5px] leading-[1.7] text-[#1A1A1A]">
                  {sembrando.pagina3.actualidad.parrafos.map((p, idx) =>
                    idx === 0 ? (
                      <MissalParagraph key={idx} text={p} className="missal-prose" />
                    ) : (
                      <p key={idx}>{p}</p>
                    )
                  )}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[#e8decb]">
                <a
                  href={sembrando.pagina3.actualidad.enlace_articulo || 'https://www.arquidiocesismty.org/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-print inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#1D4E6B] hover:underline"
                >
                  Leer más en Arquidiócesis <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <p className="hidden print:block text-[10px] text-[#6b5d4d]">
                  Fuente: www.arquidiocesismty.org
                </p>
              </div>
            </article>

            {/* Pastoral */}
            <article className="sembrando-day-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#b7893d] text-[#1f1b22] text-[11px] font-black uppercase tracking-widest">
                    {sembrando.pagina3.pastoral.etiqueta}
                  </span>
                  <span className="text-[11px] font-bold text-[#7c5c28]">
                    {sembrando.pagina3.pastoral.fuente}
                  </span>
                </div>
                <h3 className="sembrando-fancy text-2xl sm:text-3xl font-bold text-[#1D4E6B] leading-snug mb-3">
                  {sembrando.pagina3.pastoral.titulo}
                </h3>
                <div className="space-y-3 font-serif text-[18.5px] leading-[1.7] text-[#1A1A1A]">
                  {sembrando.pagina3.pastoral.parrafos.map((p, idx) =>
                    idx === 0 ? (
                      <MissalParagraph key={idx} text={p} className="missal-prose" />
                    ) : (
                      <p key={idx}>{p}</p>
                    )
                  )}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[#e8decb]">
                <a
                  href={sembrando.pagina3.pastoral.enlace_articulo || 'https://www.arquidiocesismty.org/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-print inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#800020] hover:underline"
                >
                  Portal Pastoral Monterrey <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <p className="hidden print:block text-[10px] text-[#6b5d4d]">
                  Arquidiócesis de Monterrey · En Misión Permanente
                </p>
              </div>
            </article>
          </div>

          {/* Franja Monumental del Año Jubilar 250 Años */}
          <div className="mt-6 sembrando-dark-card p-5 sm:p-6">
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={parish.logos.jubileo250}
                  alt="Jubileo 250 Años"
                  className="h-14 w-14 rounded-xl bg-white p-1.5 object-contain shadow-md shrink-0"
                />
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#f3d69a]">
                    {parish.jubileo.lema}
                  </p>
                  <p className="sembrando-fancy text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {parish.jubileo.titulo}
                  </p>
                </div>
              </div>
              <a
                href="https://jubileo250.arquidiocesismty.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="no-print shrink-0 px-4 py-2.5 rounded-xl bg-[#b7893d] text-[#1f1b22] text-xs font-black uppercase tracking-wider hover:bg-[#cfa255] transition"
              >
                Portal Jubileo 250
              </a>
            </div>
          </div>

          <footer className="hidden print:flex mt-4 pt-2 border-t border-[#d8c9ae] items-center justify-between text-[10px] text-[#6b5d4d]">
            <span>Sembrando · Iglesia y Vida Pastoral</span>
            <span className="font-bold text-[#9E1B1B]">Página 3</span>
          </footer>
          </IlluminatedMissalFrame>
        </section>

        {/* ================================================================
            PÁGINA 4 — SERVICIOS, HORARIOS DE AÑO NUEVO, AVISOS Y ¡SONRÍE!
           ================================================================ */}
        <section id="pagina-4" className="print-sheet">
          <IlluminatedMissalFrame
            color="Verde"
            showArch={false}
            animKey={`sembrando-p4-${sembrando.edicion.domingo_fecha}`}
            className="max-w-6xl"
          >
          <MissalDivider symbol="✠" label="Página 4 · Servicios, Horarios y Avisos Parroquiales" />
          <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
            <div>
              <p className="rubric text-[14px]">
                Vida Parroquial · San Pedro Apóstol, Allende, N.L.
              </p>
              <h2 className="sembrando-fancy text-2xl sm:text-3xl font-bold uppercase text-[#1A1A1A]">
                Servicios, Horarios y Avisos Parroquiales
              </h2>
            </div>
            {avisosData.actualizado && (
              <span className="text-xs font-bold text-[#6e5e4e]">
                Actualizado: {avisosData.actualizado}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-6 items-start">
            {/* Columna izquierda: Servicios en tarjeta oscura carbón + oro */}
            <aside className="lg:col-span-4 print:col-span-4 sembrando-dark-card p-5 space-y-4 text-xs sm:text-[13px]">
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#d6b26e]/30">
                  <span className="px-3 py-1 rounded-full bg-[#b7893d] text-[#1f1b22] font-black text-[11px] uppercase tracking-widest">
                    Servicios
                  </span>
                  <img
                    src={parish.logos.parroquia}
                    alt="San Pedro Apóstol"
                    className="h-9 w-9 rounded-full bg-white p-1 object-contain"
                  />
                </div>

                <div>
                  <h3 className="text-[11px] font-black uppercase tracking-[0.16em] text-[#f3d69a] mb-1.5">
                    Sacerdotes
                  </h3>
                  <ul className="space-y-1.5 text-[#f3ece0]">
                    {parish.clero.map((c, idx) => (
                      <li key={idx} className="leading-snug">
                        <span className="text-[#d5b47d] font-bold">{c.rol}:</span> {c.nombre}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#d6b26e]/25">
                  <h3 className="text-[11px] font-black uppercase tracking-[0.16em] text-[#f3d69a] mb-1.5 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Misas en Parroquia
                  </h3>
                  <p className="text-[#f6efdf]">
                    <strong className="text-[#d5b47d]">Lunes a Sábado:</strong> {resumen.misaDiaria}
                  </p>
                  <p className="text-[#f6efdf] mt-1">
                    <strong className="text-[#d5b47d]">Domingos:</strong> {resumen.misaDominical}
                  </p>
                  <p className="text-[11px] text-[#cbbca3] mt-0.5">(10:00 a.m. Misa con niños)</p>
                </div>

                <div className="pt-3 border-t border-[#d6b26e]/25">
                  <h3 className="text-[11px] font-black uppercase tracking-[0.16em] text-[#f3d69a] mb-1.5">
                    Misas en Capillas
                  </h3>
                  {parish.serviciosLiturgicos?.misasCapillas ? (
                    <ul className="space-y-1.5 text-[#f3ece0]">
                      {parish.serviciosLiturgicos.misasCapillas.map((item, idx) => (
                        <li key={idx} className="leading-snug">
                          <span className="font-bold text-[#d5b47d]">{item.horario}</span>
                          <br />
                          <span>{item.capilla}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="space-y-1 text-[#f3ece0]">
                      {parish.capillas.map((cap, idx) => (
                        <li key={idx}>• {cap}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-3 border-t border-[#d6b26e]/25 space-y-1.5 text-[#f3ece0]">
                  <p>
                    <strong className="text-[#d5b47d]">Adoración Eucarística:</strong>{' '}
                    {parish.serviciosLiturgicos?.adoracion ||
                      'Jueves: Exposición del Santísimo (9:00 a.m. a 5:00 p.m.) y Hora Santa (6:30 a 7:30 p.m.)'}
                  </p>
                  <p>
                    <strong className="text-[#d5b47d]">Confesiones:</strong>{' '}
                    {parish.serviciosLiturgicos?.confesiones || resumen.confesiones}
                  </p>
                  <p>
                    <strong className="text-[#d5b47d]">Bautismos Comunitarios:</strong>{' '}
                    {parish.serviciosLiturgicos?.bautismos || 'Domingos 1:00 p.m. (Pláticas 9:45 a.m.)'}
                  </p>
                  <p>
                    <strong className="text-[#d5b47d]">Catecismo:</strong>{' '}
                    {parish.serviciosLiturgicos?.catecismo ||
                      'Martes 4:30 p.m. · Jueves 4:00 p.m. · Sábados 10:00 a.m.'}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#d6b26e]/25 space-y-2 text-[#f3ece0]">
                  <p>
                    <strong className="text-[#d5b47d]">Oficina Parroquial:</strong>
                    <br />
                    {resumen.oficina}
                  </p>
                  <p className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#f3d69a] shrink-0 mt-0.5" />
                    <span>{parish.direccion}</span>
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={`tel:${parish.telefonoHref}`}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#b7893d] text-[#1f1b22] font-black text-xs uppercase tracking-wide hover:bg-[#cfa255] transition"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Tel. {parish.telefono}
                    </a>
                    <a
                      href={parishWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-print inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1c6f45] text-white font-black text-xs uppercase tracking-wide hover:bg-[#155a37] transition"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Canal WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </aside>

            {/* Columna derecha: Misas de Año Nuevo, Avisos, ¡Sonríe! y Patrocinadores */}
            <div className="lg:col-span-8 print:col-span-8 space-y-5">
              {/* Misas de Año Nuevo (Templo + Capillas, con expiración automática) */}
              {horariosEspecialesActivos && (
                <div
                  id="horarios-especiales"
                  className="sembrando-day-card p-5 border-2 border-[#b7893d]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="sembrando-fancy text-2xl sm:text-3xl font-bold text-[#800020] flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      {horariosEspecialesActivos.titulo}
                    </h3>
                  </div>
                  {horariosEspecialesActivos.subtitulo && (
                    <p className="text-xs sm:text-sm italic text-[#6b5d4d] mb-4">
                      {horariosEspecialesActivos.subtitulo}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {horariosEspecialesActivos.bloques.map((bloque, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#f9f4e9] border border-[#dcc9a8] p-4"
                      >
                        <p className="text-xs font-black text-[#1D4E6B] uppercase tracking-wider mb-2">
                          {bloque.fecha}
                        </p>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-[#2a2118]">
                          {bloque.items.map((item, j) => (
                            <li key={j} className="leading-snug flex items-start gap-1.5">
                              <span className="text-[#b7893d] font-bold">✦</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Avisos Parroquiales */}
              <div className="sembrando-day-card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#800020]/10 border border-[#800020]/25 text-[#800020] text-[11px] font-black uppercase tracking-widest">
                    <Bell className="w-3.5 h-3.5" />
                    Avisos Parroquiales
                  </span>
                </div>
                <ul className="space-y-2.5 text-sm text-[#2a2118]">
                  {avisosData.avisos.map((aviso, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-snug">
                      <span className="text-[#800020] font-black mt-0.5">✦</span>
                      <span>{aviso}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ¡Sonríe! */}
              {sembrando.pagina4?.sonrie?.chistes?.length > 0 && (
                <div className="rounded-2xl bg-[#fffdf7] border border-dashed border-[#b7893d] p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Smile className="w-5 h-5 text-[#800020]" />
                    <h3 className="sembrando-fancy text-2xl font-bold text-[#800020]">
                      {sembrando.pagina4.sonrie.etiqueta || '¡Sonríe!'}
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-garamond text-[16px] text-[#3a3026] leading-relaxed">
                    {sembrando.pagina4.sonrie.chistes.map((chiste, idx) => (
                      <p
                        key={idx}
                        className="rounded-xl bg-[#f9f3e4] border border-[#e6d6b8] p-3.5"
                      >
                        {chiste}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Cuadrícula de Patrocinadores (fiel a Sembrando impreso) */}
              <div className="rounded-xl border border-[#d6c5a7] bg-[#fffdf8] p-3.5">
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-center text-[#7c5c28] mb-2.5">
                  Patrocinadores de la Edición Impresa · Allende, N.L.
                </p>
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  {[1, 2, 3].map((slot) => (
                    <div
                      key={slot}
                      className="rounded-lg border border-dashed border-[#c7b28e] bg-[#faf5ea] px-2 py-3.5"
                    >
                      <p className="text-[11px] font-extrabold text-[#1D4E6B] leading-tight">
                        Lugar disponible para tu negocio
                      </p>
                      <p className="text-[10px] text-[#73614d] mt-1">
                        Informes: {parish.telefono}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <footer className="hidden print:flex mt-4 pt-2 border-t border-[#d8c9ae] items-center justify-between text-[10px] text-[#6b5d4d]">
            <span>
              {parish.parroquia} · {parish.ciudad} · {parish.zonaPastoral}
            </span>
            <span className="font-bold text-[#9E1B1B]">Página 4</span>
          </footer>
          </IlluminatedMissalFrame>
        </section>

        {/* ================================================================
            FACEBOOK PARROQUIAL EN TIEMPO REAL (SOLO WEB)
           ================================================================ */}
        <section
          id="facebook-live"
          className="no-print max-w-6xl mx-auto sembrando-surface rounded-2xl p-6 sm:p-8 border-t-2 border-t-[#B89758]"
        >
          <div className="mb-5">
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#7c5c28]">
              Conexión Directa con la Comunidad
            </p>
            <h2 className="sembrando-fancy text-3xl sm:text-5xl font-bold uppercase text-[#241c15]">
              Facebook en Tiempo Real
            </h2>
            <p className="text-sm sm:text-base text-[#574a3e] font-semibold mt-1">
              Publicaciones oficiales de la Parroquia San Pedro Apóstol, actualizadas al instante.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <article className="lg:col-span-5 sembrando-dark-card p-6">
              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#d6b26e]/45 bg-[#d6b26e]/12 text-[#f6dfb0] text-[11px] font-black uppercase tracking-[0.14em]">
                  <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_0_4px_rgba(239,68,68,0.22)]" />
                  Fuente oficial parroquial
                </span>

                <h3 className="sembrando-fancy text-3xl sm:text-4xl font-bold uppercase leading-tight text-white mt-4">
                  Avisos, transmisiones y vida parroquial en un solo lugar
                </h3>

                <p className="mt-3 text-sm text-[#efe7d8] leading-relaxed">
                  Este panel conecta directamente con la página oficial de Facebook de la parroquia para que siempre veas avisos extraordinarios, fotos y transmisiones en vivo.
                </p>

                <div className="mt-5 space-y-3">
                  {[
                    {
                      title: 'Horarios y avisos al minuto',
                      desc: 'Cambios extraordinarios, invitaciones y comunicados aparecen aquí de inmediato.',
                    },
                    {
                      title: 'Actualización automática',
                      desc: 'Cada publicación oficial en Facebook se refleja aquí sin pasos intermedios.',
                    },
                    {
                      title: 'Respaldo directo',
                      desc: 'Si tu navegador bloquea el complemento, abre la página oficial con un toque.',
                    },
                  ].map((pt, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#d6b26e]/25 bg-white/[0.04] p-3.5"
                    >
                      <p className="text-xs font-black uppercase tracking-wider text-[#f3d69a]">
                        {pt.title}
                      </p>
                      <p className="text-xs sm:text-sm text-[#e7dfd0] mt-1 leading-snug">
                        {pt.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href={parishWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1c6f45] text-white text-xs font-black uppercase tracking-wider hover:bg-[#155a37] transition"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp Parroquia
                  </a>
                  <a
                    href={parishFbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#b7893d] text-[#1f1b22] text-xs font-black uppercase tracking-wider hover:bg-[#cfa255] transition"
                  >
                    Abrir Facebook <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>

            <div className="lg:col-span-7 sembrando-dark-card p-2 sm:p-4">
              <div
                ref={fbContainerRef}
                className="relative z-10 w-full overflow-hidden rounded-xl bg-[#0d1420] border border-[#d6b26e]/20 flex justify-center min-h-[640px]"
              >
                <iframe
                  key={fbWidth}
                  title="Facebook oficial Parroquia San Pedro Apóstol, Allende, N.L."
                  src={buildFacebookPluginUrl(fbWidth)}
                  width={fbWidth}
                  height={640}
                  style={{ width: `${fbWidth}px`, maxWidth: '100%', height: '640px' }}
                  className="border-0 block"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SUBSIDIOS DE MISA EN PDF (TARJETAS EDITORIALES CON PORTADA · WEB)
           ================================================================ */}
        {subsidios.length > 0 && (
          <section
            id="subsidios-pdf"
            className="no-print sembrando-surface rounded-2xl p-6 sm:p-8 border-l-8 border-[#800020]"
          >
            <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#800020]">
                  Documentos para los Fieles
                </p>
                <h2 className="sembrando-fancy text-3xl sm:text-5xl font-bold uppercase text-[#241c15] flex items-center gap-2.5">
                  <FileText className="w-7 h-7 text-[#800020]" />
                  Subsidios de Misa en PDF
                </h2>
              </div>
              <span className="text-xs font-bold text-[#6e5e4e]">
                Listos para seguir la Misa en el celular o imprimir
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {subsidios.map((item, idx) => (
                <article
                  key={item.id}
                  className="sembrando-day-card overflow-hidden flex flex-col justify-between"
                >
                  <div
                    className="h-44 bg-cover bg-center relative flex items-end p-4"
                    style={{
                      backgroundImage: `url('${idx === 0 ? temploImg : beuronImg}')`,
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141118]/90 via-[#141118]/40 to-transparent" />
                    <div className="relative z-10 w-full flex items-end justify-between gap-2">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#b7893d] text-[#1f1b22] text-[10px] font-black uppercase tracking-widest mb-1.5">
                          {item.categoria}
                        </span>
                        <h3 className="sembrando-fancy text-2xl font-bold text-white leading-tight">
                          {item.titulo}
                        </h3>
                      </div>
                      {item.paginas && (
                        <span className="shrink-0 px-2.5 py-1 rounded-lg bg-black/60 text-[#f3d69a] text-[11px] font-bold">
                          {item.paginas} págs.
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#1D4E6B]">
                        {item.fecha}
                      </p>
                      <p className="text-sm text-[#4f4338] mt-2 leading-relaxed">
                        {item.descripcion}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#e8decb] flex items-center gap-2.5">
                      <a
                        href={item.archivo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-[#800020] text-white hover:bg-[#66001A] transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Abrir PDF
                      </a>
                      <a
                        href={item.archivo}
                        download
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-[#efe4ce] text-[#2a2118] hover:bg-[#e3d2b2] transition"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Descargar
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Footer Institucional Oscuro (solo pantalla) */}
        <footer className="no-print sembrando-dark-card p-6 sm:p-8">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img
                src={parish.logos.arquidiocesis}
                alt="Arquidiócesis de Monterrey"
                className="h-12 w-12 rounded-full bg-white p-1 object-contain"
              />
              <img
                src={parish.logos.parroquia}
                alt="Parroquia San Pedro Apóstol"
                className="h-12 w-12 rounded-full bg-white p-1 object-contain"
              />
              <img
                src={parish.logos.jubileo250}
                alt="Jubileo 250 Años"
                className="h-12 w-12 rounded-full bg-white p-1 object-contain"
              />
            </div>

            <div className="text-center md:text-right">
              <p className="sembrando-fancy text-2xl font-bold text-[#f3d69a]">
                Sembrando · {parish.parroquia}
              </p>
              <p className="text-xs text-[#dfd5c3] mt-1">
                {parish.direccion} · Tel. {parish.telefono}
              </p>
              <p className="text-[11px] text-[#b9ab94] mt-0.5">
                {parish.arquidiocesis} · {parish.zonaPastoral}
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};
