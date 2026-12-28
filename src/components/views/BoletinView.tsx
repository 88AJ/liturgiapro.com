import React, { useEffect, useRef, useState } from 'react';
import {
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
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Share2,
  Smile,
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
    numero?: number;
    frecuencia?: string;
    mes_anio: string;
    fecha?: string;
    fecha_etiqueta?: string;
    periodo_texto: string;
    domingo_fecha: string;
    domingo_etiqueta: string;
    titulo_liturgico: string;
    color_liturgico: string;
    ciclo?: string;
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
  return `https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fprofile.php%3Fid%3D100080397279166&tabs=timeline&width=${safeWidth}&height=580&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false`;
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
    misaDiaria: '8:00 a.m. y 6:00 p.m.',
    misaDominical: '8:00 a.m., 10:00 a.m., 12:00 p.m. y 6:00 p.m.',
    confesiones: 'Todos los días',
    oficina: 'Lunes a Viernes: 9:00 a.m. a 1:00 p.m. y 3:00 a 7:00 p.m. · Sábados: 9:00 a.m. a 1:00 p.m.',
  },
};

const FALLBACK_AVISOS: AvisosPayload = {
  actualizado: '2026-12-26',
  avisoDestacado: {
    titulo: 'Oficina Parroquial Cerrada · 31 de diciembre y 1 de enero del 2027',
    detalle:
      'La Parroquia San Pedro Apóstol les desea Feliz Año Nuevo. Que Dios bendiga sus hogares, les conceda salud, alegría y paz en este nuevo año. La oficina parroquial permanecerá cerrada los días 31 de diciembre y 1 de enero del 2027.',
    imagen: '/avisos/oficina-cerrada-ano-nuevo-2027.jpg',
    expira: '2027-01-01',
  },
  horariosEspeciales: {
    titulo: 'Misas de Año Nuevo (Templo Parroquial y Capillas)',
    subtitulo: 'Horarios oficiales · Acompáñanos en familia y llega con tiempo',
    expira: '2027-01-01',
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
    'Viernes 8 de enero del 2027 · 6:00 p.m.: Misa Solemne de Acción de Gracias por el 16.° Aniversario Sacerdotal de nuestro Vicario Parroquial, Pbro. Diego Andrés Reyes Martínez, en el Templo Parroquial.',
    'Únete a nuestra Comunidad oficial de WhatsApp de la Parroquia San Pedro Apóstol para recibir avisos y horarios al instante.',
    'Año Jubilar 250 Años de la Arquidiócesis de Monterrey (1777–2027): Te invitamos a vivir este año de gracia bajo el lema «Agradecer, celebrar y renovar» y apoyar la Campaña del Diezmo 2026–2027.',
  ],
};

const FALLBACK_SEMBRANDO: SembrandoData = {
  nombre: 'Sembrando',
  subtitulo: 'Boletín Parroquial · Parroquia San Pedro Apóstol, Allende, N.L.',
  edicion: {
    anio: 2026,
    mes_anio: 'DICIEMBRE DE 2026',
    periodo_texto: 'Semana del 27 de diciembre de 2026 al 2 de enero de 2027',
    domingo_fecha: '2026-12-27',
    domingo_etiqueta: 'Domingo 27 de diciembre de 2026',
    titulo_liturgico: 'Fiesta de la Sagrada Familia de Jesús, María y José',
    color_liturgico: 'Blanco',
    citas_lecturas: 'Génesis 15, 1-6; 21, 1-3 · Salmo 104 · Hebreos 11, 8. 11-12. 17-19 · San Lucas 2, 22-40',
  },
  pagina1: {
    etiqueta: 'Carta a la Comunidad',
    titulo_carta: 'El Señor nunca olvida sus promesas sobre tu hogar',
    subtitulo_liturgico: 'Fiesta de la Sagrada Familia de Jesús, María y José',
    citas_lecturas: 'Génesis 15, 1-6; 21, 1-3 · Salmo 104 · Hebreos 11, 8. 11-12. 17-19 · San Lucas 2, 22-40',
    carta_parrafos: [
      'Al acercarnos al cierre de este año y celebrar la Fiesta de la Sagrada Familia, queremos llegar hasta tu hogar con una palabra cercana y agradecida. La primera lectura del libro del Génesis nos muestra a un matrimonio real, Abraham y Sara, cargando una espera larga que parecía imposible; sin embargo, Dios saca a Abraham bajo las estrellas para renovarle su promesa, y el Salmo 104 nos recuerda la certeza que sostiene a todo hogar creyente: «El Señor nunca olvida sus promesas».',
      'En el Evangelio de san Lucas contemplamos a María y a José subir al Templo de Jerusalén con la ofrenda de los pobres y encontrarse con Simeón y Ana. El Niño de Belén no viene a pedir hogares perfectos, sino a habitar nuestra mesa real y renovar la esperanza de cada familia.',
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
      texto_canal: 'Canal de WhatsApp CEM',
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
      texto_canal: 'Pastoral Siglo XXI en Facebook',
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
  const [fbWidth, setFbWidth] = useState<number>(320);

  useEffect(() => {
    const updateWidth = () => {
      const measured = fbContainerRef.current?.clientWidth || window.innerWidth - 64;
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
      'Lee la carta de tus sacerdotes, las lecturas de hoy, la oración del mes, noticias de la Iglesia y los horarios oficiales de Misas y avisos:',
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
      className={`sembrando-shell min-h-screen pb-14 print:pb-0 ${
        !isStandaloneParishioner ? 'rounded-2xl overflow-hidden' : ''
      }`}
    >
      {/* ==================================================================
          FRISO INSTITUCIONAL LIMPIO — 3 LOGOS EN SU PROPORCIÓN REAL
         ================================================================== */}
      <div className="no-print sembrando-logo-bar border-b border-[#B89758]/45 px-4 py-3 sm:py-3.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3 sm:gap-6">
          <img
            src={parish.logos.arquidiocesis}
            alt="Arquidiócesis de Monterrey"
            className="h-9 sm:h-12 w-auto max-w-[30%] object-contain"
          />
          <span className="h-7 w-px bg-[#B89758]/35 shrink-0" aria-hidden="true" />
          <img
            src={parish.logos.parroquia}
            alt="Parroquia San Pedro Apóstol, Allende, N.L."
            className="h-10 sm:h-13 w-auto max-w-[34%] object-contain"
          />
          <span className="h-7 w-px bg-[#B89758]/35 shrink-0" aria-hidden="true" />
          <img
            src={parish.logos.jubileo250}
            alt="Año Jubilar 250 Años"
            className="h-9 sm:h-12 w-auto max-w-[30%] object-contain"
          />
        </div>
      </div>

      {/* ==================================================================
          HERO CINEMATOGRÁFICO CON VIDEO DEL TEMPLO PARROQUIAL
         ================================================================== */}
      <header className="no-print sembrando-hero text-white flex flex-col justify-end">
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

        {/* Rosetón Gótico-Árabe sutil y filete interior dorado */}
        <div className="pointer-events-none absolute -right-24 -top-24 sm:-right-14 sm:-top-14 w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] opacity-30 z-[2]">
          <GothicArabicRosette color={sembrando.edicion.color_liturgico} className="w-full h-full lux-rosette-spin" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 sm:inset-4 rounded-xl border border-[#E8C36A]/28 z-[2]"
        />

        {/* Navegación editorial discreta en escritorio */}
        <nav
          aria-label="Secciones del boletín"
          className="relative z-10 hidden md:flex items-center justify-center gap-6 px-6 pt-5 text-[11px] font-serif uppercase tracking-[0.18em] text-[#f6e8cb]/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.85)]"
        >
          {[
            { id: 'carta-comunidad', label: 'Carta' },
            { id: 'formacion-fe', label: 'Formación' },
            { id: 'vida-diocesana', label: 'Arquidiócesis' },
            { id: 'horarios-avisos', label: 'Horarios y Avisos' },
            { id: 'comunidad-vivo', label: 'Comunidad' },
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

        {/* Contenido principal del Hero */}
        <div className="relative z-10 max-w-5xl w-full mx-auto px-5 sm:px-8 pb-8 sm:pb-11 pt-8 sm:pt-10">
          <p className="text-[11px] sm:text-xs font-serif uppercase tracking-[0.22em] text-[#f3d69a] font-semibold [text-shadow:0_1px_8px_rgba(0,0,0,0.85)]">
            Boletín Parroquial Diario · {sembrando.edicion.mes_anio}
          </p>

          <h1 className="sembrando-fancy text-[clamp(2.2rem,10vw,5.2rem)] font-bold leading-[0.95] mt-2.5 uppercase tracking-wide text-white [text-shadow:0_6px_26px_rgba(0,0,0,0.65)]">
            {sembrando.nombre}
          </h1>

          <p className="font-serif text-lg sm:text-2xl font-semibold text-[#f3d69a] mt-2.5 leading-snug [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]">
            {sembrando.edicion.fecha_etiqueta || sembrando.edicion.domingo_etiqueta} · {sembrando.edicion.titulo_liturgico}
          </p>

          <p className="font-serif text-sm sm:text-lg max-w-2xl mt-2 text-[#f1e7d4]/95 leading-relaxed [text-shadow:0_1px_8px_rgba(0,0,0,0.85)]">
            Parroquia San Pedro Apóstol · Allende, Nuevo León. Carta de tus sacerdotes, oración del mes, formación cristiana y vida de nuestra comunidad.
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => scrollToSection('horarios-avisos')}
              className="inline-flex items-center gap-2 bg-[#b7893d] text-[#1c1610] px-4 py-2.5 rounded-lg text-xs font-sans font-bold uppercase tracking-wider shadow-md hover:bg-[#cca052] transition cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              Horarios y Avisos
            </button>

            <a
              href={parishWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1c6f45]/95 border border-[#7ad3a1]/45 text-white px-4 py-2.5 rounded-lg text-xs font-sans font-bold uppercase tracking-wider shadow-md hover:bg-[#155a37] transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp Parroquial
            </a>

            <button
              type="button"
              onClick={handleShareWhatsApp}
              className="inline-flex items-center gap-2 bg-black/45 border border-[#d5b47d]/50 text-[#f6efdf] px-3.5 py-2.5 rounded-lg text-xs font-sans font-semibold uppercase tracking-wider backdrop-blur-sm hover:bg-black/65 transition cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              Compartir
            </button>

            <button
              type="button"
              onClick={handleCopyDirectLink}
              className="inline-flex items-center gap-2 bg-black/45 border border-white/25 text-[#f6efdf] px-3.5 py-2.5 rounded-lg text-xs font-sans font-semibold uppercase tracking-wider backdrop-blur-sm hover:bg-black/65 transition cursor-pointer"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-[#7ad3a1]" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedLink ? 'Copiado' : 'Enlace'}
            </button>

            <button
              type="button"
              onClick={handleToggleSpeech}
              className="inline-flex items-center gap-2 bg-black/45 border border-white/25 text-[#f6efdf] px-3.5 py-2.5 rounded-lg text-xs font-sans font-semibold uppercase tracking-wider backdrop-blur-sm hover:bg-black/65 transition cursor-pointer"
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              {isSpeaking ? 'Detener' : 'Escuchar'}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 bg-black/45 border border-white/25 text-[#f6efdf] px-3.5 py-2.5 rounded-lg text-xs font-sans font-semibold uppercase tracking-wider backdrop-blur-sm hover:bg-black/65 transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Imprimir
            </button>

            {isStandaloneParishioner && onExitStandalone && (
              <button
                type="button"
                onClick={onExitStandalone}
                className="inline-flex items-center gap-2 bg-white/15 border border-white/35 text-white px-3.5 py-2.5 rounded-lg text-xs font-sans font-semibold uppercase tracking-wider backdrop-blur-sm hover:bg-white/25 transition cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Misal Diario
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ==================================================================
          CUERPO EDITORIAL CONTINUO — CÓDICE ILUMINADO SIN CAJAS PESADAS
         ================================================================== */}
      <main className="max-w-5xl mx-auto px-2 sm:px-5 pt-6 sm:pt-8 print:max-w-none print:px-0 print:pt-0">
        <IlluminatedMissalFrame
          color={sembrando.edicion.color_liturgico}
          showArch={true}
          archTitle={sembrando.pagina1.etiqueta}
          archSubtitle={`${sembrando.edicion.fecha_etiqueta || sembrando.edicion.domingo_etiqueta} · ${sembrando.edicion.titulo_liturgico}`}
          animKey={`sembrando-${sembrando.edicion.fecha || sembrando.edicion.domingo_fecha}`}
          className="max-w-4xl"
        >
          {/* Cabecera impresa (visible únicamente al imprimir) */}
          <div className="hidden print:block border-b-2 border-[#9E1B1B] pb-3 mb-6">
            <div className="flex items-center justify-between gap-4 mb-2">
              <img
                src={parish.logos.arquidiocesis}
                alt="Arquidiócesis de Monterrey"
                className="h-10 w-auto object-contain"
              />
              <img
                src={parish.logos.parroquia}
                alt="Parroquia San Pedro Apóstol"
                className="h-12 w-auto object-contain"
              />
              <img
                src={parish.logos.jubileo250}
                alt="Jubileo 250 Años"
                className="h-10 w-auto object-contain"
              />
            </div>
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#5C5248] border-t border-[#E4DAC7] pt-1.5">
              <span>{sembrando.nombre} · Boletín Parroquial</span>
              <span>{sembrando.edicion.fecha_etiqueta || sembrando.edicion.domingo_etiqueta}</span>
              <span>{sembrando.edicion.titulo_liturgico}</span>
            </div>
          </div>

          <div className="missal-reading-column space-y-8">
            {/* ============================================================
                1. CARTA A LA COMUNIDAD
               ============================================================ */}
            <section id="carta-comunidad" className="min-w-0">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A] leading-tight tracking-tight break-words">
                {sembrando.pagina1.titulo_carta}
              </h2>
              <p className="rubric text-[15px] mt-1.5">
                Lecturas del día: {sembrando.pagina1.citas_lecturas}
              </p>

              <div className="mt-5 space-y-4 missal-prose">
                {sembrando.pagina1.carta_parrafos.map((p, idx) =>
                  idx === 0 ? (
                    <MissalParagraph key={idx} text={p} className="missal-prose" />
                  ) : (
                    <p key={idx}>{p}</p>
                  )
                )}
              </div>

              <p className="mt-5 pt-4 border-t border-[#E0D8CC] font-serif italic font-semibold text-base sm:text-lg text-[#9E1B1B]">
                {sembrando.pagina1.firma}
              </p>
            </section>

            {/* ============================================================
                2. NUESTRA ORACIÓN (INTENCIÓN DEL PAPA · SIN CAJA OSCURA)
               ============================================================ */}
            <section id="nuestra-oracion" className="min-w-0 page-break-inside-avoid">
              <MissalDivider symbol="❖" label={sembrando.pagina1.oracion_mes.etiqueta} />

              <p className="rubric text-[14px] text-center mb-1">
                {sembrando.pagina1.oracion_mes.origen}
              </p>
              <h3 className="font-serif missal-small-caps text-xl sm:text-2xl font-bold text-center text-[#1A1A1A] leading-snug break-words">
                {sembrando.pagina1.oracion_mes.titulo}
              </h3>

              <blockquote className="mt-4 pl-4 border-l-2 border-[#B89758] font-serif italic text-[17.5px] sm:text-[19px] leading-relaxed text-[#4A4138]">
                «{sembrando.pagina1.oracion_mes.intencion}»
              </blockquote>

              <div className="mt-4 space-y-3 missal-prose">
                {sembrando.pagina1.oracion_mes.parrafos.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>

            {/* ============================================================
                3. FORMACIÓN Y VIDA ESPIRITUAL (CEM + PASTORAL SIGLO XXI)
               ============================================================ */}
            <section id="formacion-fe" className="min-w-0 space-y-8 page-break-after">
              <MissalDivider symbol="✠" label="Formación y Vida Espiritual" />

              {/* Reflexionemos (CEM) */}
              <article className="min-w-0">
                <p className="rubric text-[14px]">
                  {sembrando.pagina2.reflexionemos.etiqueta} · {sembrando.pagina2.reflexionemos.fuente}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A] leading-snug mt-1 mb-3 break-words">
                  {sembrando.pagina2.reflexionemos.titulo}
                </h3>

                <div className="space-y-3.5 missal-prose">
                  {sembrando.pagina2.reflexionemos.parrafos.map((p, idx) =>
                    idx === 0 ? (
                      <MissalParagraph key={idx} text={p} className="missal-prose" />
                    ) : (
                      <p key={idx}>{p}</p>
                    )
                  )}
                </div>

                <div className="no-print mt-4 flex flex-wrap items-center gap-3">
                  {sembrando.pagina2.reflexionemos.enlace_canal && (
                    <a
                      href={sembrando.pagina2.reflexionemos.enlace_canal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-missal px-3.5 py-1.5 rounded text-xs"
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
                      className="inline-flex items-center gap-1 font-serif text-sm text-[#9E1B1B] hover:underline"
                    >
                      cem.org.mx <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </article>

              <hr className="border-t border-[#E0D8CC]" />

              {/* Cuestiones (Pastoral Siglo XXI) */}
              <article className="min-w-0">
                <p className="rubric text-[14px]">
                  {sembrando.pagina2.cuestiones.etiqueta} · {sembrando.pagina2.cuestiones.fuente}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A] leading-snug mt-1 mb-3 break-words">
                  {sembrando.pagina2.cuestiones.pregunta}
                </h3>

                <div className="space-y-3.5 missal-prose">
                  {sembrando.pagina2.cuestiones.parrafos.map((p, idx) =>
                    idx === 0 ? (
                      <MissalParagraph key={idx} text={p} className="missal-prose" />
                    ) : (
                      <p key={idx}>{p}</p>
                    )
                  )}
                </div>

                <div className="no-print mt-4 flex flex-wrap items-center gap-3">
                  {sembrando.pagina2.cuestiones.enlace_canal && (
                    <a
                      href={sembrando.pagina2.cuestiones.enlace_canal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-missal px-3.5 py-1.5 rounded text-xs"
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
                      className="inline-flex items-center gap-1 font-serif text-sm text-[#9E1B1B] hover:underline"
                    >
                      pastoralsiglo21.org <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </article>
            </section>

            {/* ============================================================
                4. ARQUIDIÓCESIS DE MONTERREY & AÑO JUBILAR 250 AÑOS
               ============================================================ */}
            <section id="vida-diocesana" className="min-w-0 space-y-8 page-break-after">
              <MissalDivider symbol="❖" label="Arquidiócesis de Monterrey" />

              {/* Actualidad */}
              <article className="min-w-0">
                <p className="rubric text-[14px]">
                  {sembrando.pagina3.actualidad.etiqueta} · {sembrando.pagina3.actualidad.fuente}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A] leading-snug mt-1 mb-3 break-words">
                  {sembrando.pagina3.actualidad.titulo}
                </h3>
                <div className="space-y-3.5 missal-prose">
                  {sembrando.pagina3.actualidad.parrafos.map((p, idx) =>
                    idx === 0 ? (
                      <MissalParagraph key={idx} text={p} className="missal-prose" />
                    ) : (
                      <p key={idx}>{p}</p>
                    )
                  )}
                </div>
                <div className="no-print mt-3">
                  <a
                    href={sembrando.pagina3.actualidad.enlace_articulo || 'https://www.arquidiocesismty.org/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-serif text-sm font-semibold text-[#9E1B1B] hover:underline"
                  >
                    Leer más en arquidiocesismty.org <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>

              <hr className="border-t border-[#E0D8CC]" />

              {/* Pastoral */}
              <article className="min-w-0">
                <p className="rubric text-[14px]">
                  {sembrando.pagina3.pastoral.etiqueta} · {sembrando.pagina3.pastoral.fuente}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A] leading-snug mt-1 mb-3 break-words">
                  {sembrando.pagina3.pastoral.titulo}
                </h3>
                <div className="space-y-3.5 missal-prose">
                  {sembrando.pagina3.pastoral.parrafos.map((p, idx) =>
                    idx === 0 ? (
                      <MissalParagraph key={idx} text={p} className="missal-prose" />
                    ) : (
                      <p key={idx}>{p}</p>
                    )
                  )}
                </div>
              </article>

              {/* Mención Sobria del Año Jubilar 250 Años (sin caja negra ni cortes) */}
              <div className="pt-5 border-t border-b border-[#B89758]/45 py-5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                <img
                  src={parish.logos.jubileo250}
                  alt="Jubileo 250 Años Arquidiócesis de Monterrey"
                  className="h-14 w-auto object-contain shrink-0 sembrando-logo-clean"
                />
                <div className="min-w-0 flex-1">
                  <p className="rubric text-[13px] tracking-wide">
                    {parish.jubileo.lema}
                  </p>
                  <p className="font-serif text-lg sm:text-xl font-bold text-[#1A1A1A] leading-snug break-words">
                    {parish.jubileo.titulo}
                  </p>
                </div>
                <a
                  href="https://jubileo250.arquidiocesismty.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-print btn-missal shrink-0 px-3.5 py-2 rounded text-xs"
                >
                  Portal Jubileo 250
                </a>
              </div>
            </section>

            {/* ============================================================
                5. HORARIOS ESPECIALES, AVISOS Y SERVICIOS PARROQUIALES (UNIFICADOS, CERO REDUNDANCIA)
               ============================================================ */}
            <section id="horarios-avisos" className="min-w-0 space-y-7">
              <MissalDivider symbol="✠" label="Horarios, Servicios y Avisos" />

              <p className="rubric text-[14px] text-center -mt-3">
                {sembrando.edicion.periodo_texto}
                {avisosData.actualizado ? ` · Actualizado ${avisosData.actualizado}` : ''}
              </p>

              {/* Aviso especial vigente + Horarios de Año Nuevo (UNA sola vez, limpio, sin repetición) */}
              {(avisoDestacadoActivo || horariosEspecialesActivos) && (
                <div className="space-y-5 pb-6 border-b border-[#E0D8CC]">
                  {avisoDestacadoActivo && (
                    <div className="flex flex-col sm:flex-row gap-5 items-start">
                      {avisoDestacadoActivo.imagen && (
                        <div className="w-full sm:w-44 shrink-0">
                          <a
                            href={avisoDestacadoActivo.imagen}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block rounded-lg overflow-hidden border border-[#B89758]/60 hover:opacity-95 transition"
                            title="Ver imagen oficial"
                          >
                            <img
                              src={avisoDestacadoActivo.imagen}
                              alt={avisoDestacadoActivo.titulo}
                              className="w-full h-auto object-cover"
                            />
                          </a>
                          <a
                            href={avisoDestacadoActivo.imagen}
                            download="Aviso-Parroquial.jpg"
                            className="no-print mt-2 inline-flex items-center gap-1.5 font-serif text-xs text-[#9E1B1B] hover:underline"
                          >
                            <Download className="w-3.5 h-3.5" /> Guardar imagen
                          </a>
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="rubric text-[13.5px]">Aviso Especial</p>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#9E1B1B] leading-snug mt-0.5 break-words">
                          {avisoDestacadoActivo.titulo}
                        </h3>
                        <p className="missal-prose mt-2 text-[17.5px]">
                          {avisoDestacadoActivo.detalle}
                        </p>
                      </div>
                    </div>
                  )}

                  {horariosEspecialesActivos && (
                    <div id="horarios-especiales" className="pt-2">
                      <h3 className="font-serif missal-small-caps text-lg sm:text-xl font-bold text-[#1A1A1A] flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#9E1B1B] shrink-0" />
                        <span>{horariosEspecialesActivos.titulo}</span>
                      </h3>
                      {horariosEspecialesActivos.subtitulo && (
                        <p className="rubric text-[14px] mt-0.5">
                          {horariosEspecialesActivos.subtitulo}
                        </p>
                      )}

                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {horariosEspecialesActivos.bloques.map((bloque, idx) => (
                          <div
                            key={idx}
                            className="pl-3.5 border-l-2 border-[#9E1B1B]/55 min-w-0"
                          >
                            <p className="font-serif font-bold text-sm uppercase tracking-wider text-[#9E1B1B] mb-2">
                              {bloque.fecha}
                            </p>
                            <ul className="space-y-1.5 font-serif text-[17px] leading-snug text-[#1A1A1A]">
                              {bloque.items.map((item, j) => (
                                <li key={j} className="flex items-start gap-2">
                                  <span className="text-[#B89758] font-bold shrink-0">✦</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Avisos Parroquiales (sin duplicar los horarios ya mostrados arriba) */}
              {avisosData.avisos.length > 0 && (
                <div className="min-w-0 pb-6 border-b border-[#E0D8CC]">
                  <h3 className="font-serif missal-small-caps text-lg sm:text-xl font-bold text-[#9E1B1B] flex items-center gap-2 mb-3">
                    <Bell className="w-4 h-4 shrink-0" />
                    <span>Avisos de la Comunidad</span>
                  </h3>
                  <ul className="space-y-2.5 font-serif text-[18px] leading-relaxed text-[#1A1A1A]">
                    {avisosData.avisos.map((aviso, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-[#9E1B1B] font-bold shrink-0">✠</span>
                        <span>{aviso}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Servicios Ordinarios y Directorio Parroquial (abierto sobre vitela, 2 columnas limpias) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-serif text-[17px] leading-relaxed text-[#1A1A1A]">
                <div className="space-y-4 min-w-0">
                  <div>
                    <h3 className="missal-small-caps text-base font-bold text-[#9E1B1B] flex items-center gap-1.5 mb-1.5">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>Misas en el Templo Parroquial</span>
                    </h3>
                    <p>
                      <strong>Lunes a Sábado:</strong> {resumen.misaDiaria}
                    </p>
                    <p className="mt-1">
                      <strong>Domingos:</strong> {resumen.misaDominical}
                    </p>
                    <p className="rubric text-[14px]">(10:00 a.m. Misa con niños)</p>
                  </div>

                  <div>
                    <h3 className="missal-small-caps text-base font-bold text-[#9E1B1B] mb-1.5">
                      Misas en Capillas
                    </h3>
                    {parish.serviciosLiturgicos?.misasCapillas ? (
                      <ul className="space-y-1">
                        {parish.serviciosLiturgicos.misasCapillas.map((item, idx) => (
                          <li key={idx}>
                            <strong>{item.horario}:</strong> {item.capilla}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <ul className="space-y-1">
                        {parish.capillas.map((cap, idx) => (
                          <li key={idx}>{cap}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="space-y-4 min-w-0">
                  <div>
                    <h3 className="missal-small-caps text-base font-bold text-[#9E1B1B] mb-1.5">
                      Sacramentos y Adoración
                    </h3>
                    <p>
                      <strong>Adoración Eucarística:</strong>{' '}
                      {parish.serviciosLiturgicos?.adoracion}
                    </p>
                    <p className="mt-1">
                      <strong>Confesiones:</strong>{' '}
                      {parish.serviciosLiturgicos?.confesiones || resumen.confesiones}
                    </p>
                    <p className="mt-1">
                      <strong>Bautismos Comunitarios:</strong>{' '}
                      {parish.serviciosLiturgicos?.bautismos}
                    </p>
                    <p className="mt-1">
                      <strong>Catecismo:</strong> {parish.serviciosLiturgicos?.catecismo}
                    </p>
                  </div>

                  <div>
                    <h3 className="missal-small-caps text-base font-bold text-[#9E1B1B] mb-1.5">
                      Sacerdotes y Oficina
                    </h3>
                    <ul className="space-y-0.5">
                      {parish.clero.map((c, idx) => (
                        <li key={idx}>
                          <strong>{c.rol}:</strong> {c.nombre}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2">
                      <strong>Oficina Parroquial:</strong> {resumen.oficina}
                    </p>
                    <p className="mt-1.5 flex items-start gap-1.5 text-[16px]">
                      <MapPin className="w-4 h-4 text-[#9E1B1B] shrink-0 mt-1" />
                      <span>{parish.direccion}</span>
                    </p>
                    <div className="no-print flex flex-wrap gap-2.5 mt-3">
                      <a
                        href={`tel:${parish.telefonoHref}`}
                        className="btn-missal px-3 py-1.5 rounded text-xs"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        Tel. {parish.telefono}
                      </a>
                      <a
                        href={parishWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-missal px-3 py-1.5 rounded text-xs"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Canal WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* ¡Sonríe! (sin caja, filete fino) */}
              {sembrando.pagina4?.sonrie?.chistes?.length > 0 && (
                <div className="pt-5 border-t border-[#E0D8CC] min-w-0">
                  <h3 className="font-serif missal-small-caps text-lg font-bold text-[#9E1B1B] flex items-center gap-2 mb-3">
                    <Smile className="w-4 h-4 shrink-0" />
                    <span>{sembrando.pagina4.sonrie.etiqueta || '¡Sonríe!'}</span>
                  </h3>
                  <div className="space-y-3 font-serif italic text-[17.5px] leading-relaxed text-[#2D2620]">
                    {sembrando.pagina4.sonrie.chistes.map((chiste, idx) => (
                      <p key={idx} className="pl-4 border-l-2 border-[#B89758]/60">
                        {chiste}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* ============================================================
                6. COMUNIDAD EN VIVO (FACEBOOK + WHATSAPP · LIMPIO SIN RELLENO)
               ============================================================ */}
            <section id="comunidad-vivo" className="no-print min-w-0">
              <MissalDivider symbol="❖" label="Comunidad en Vivo" />
              <p className="rubric text-[14.5px] text-center -mt-2 mb-4">
                Publicaciones oficiales de la Parroquia San Pedro Apóstol en Facebook y WhatsApp.
              </p>

              <div className="flex flex-wrap justify-center gap-2.5 mb-5">
                <a
                  href={parishWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-missal px-4 py-2 rounded text-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Comunidad WhatsApp
                </a>
                <a
                  href={parishFbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-missal px-4 py-2 rounded text-xs"
                >
                  Abrir Facebook Oficial <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div
                ref={fbContainerRef}
                className="w-full overflow-hidden rounded-lg border border-[#E0D8CC] flex justify-center min-h-[580px]"
              >
                <iframe
                  key={fbWidth}
                  title="Facebook oficial Parroquia San Pedro Apóstol, Allende, N.L."
                  src={buildFacebookPluginUrl(fbWidth)}
                  width={fbWidth}
                  height={580}
                  style={{ width: `${fbWidth}px`, maxWidth: '100%', height: '580px' }}
                  className="border-0 block"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  loading="lazy"
                />
              </div>
            </section>

            {/* ============================================================
                7. SUBSIDIOS LITÚRGICOS EN PDF (LISTA EDITORIAL SIN CAJAS PESADAS)
               ============================================================ */}
            {subsidios.length > 0 && (
              <section id="subsidios-pdf" className="no-print min-w-0">
                <MissalDivider symbol="✠" label="Subsidios de Misa en PDF" />
                <p className="rubric text-[14.5px] text-center -mt-2 mb-5">
                  Guiones preparados para seguir las celebraciones en el celular o imprimir.
                </p>

                <div className="divide-y divide-[#E0D8CC]">
                  {subsidios.map((item) => (
                    <article
                      key={item.id}
                      className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="rubric text-[13.5px]">
                          {item.categoria} · {item.fecha}
                          {item.paginas ? ` · ${item.paginas} págs.` : ''}
                        </p>
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1A1A1A] leading-snug mt-0.5 break-words flex items-start gap-2">
                          <FileText className="w-4 h-4 text-[#9E1B1B] shrink-0 mt-1" />
                          <span>{item.titulo}</span>
                        </h3>
                        <p className="font-serif text-[16.5px] text-[#4A4138] mt-1 leading-relaxed">
                          {item.descripcion}
                        </p>
                      </div>

                      <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
                        <a
                          href={item.archivo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-missal btn-missal-active px-3.5 py-1.5 rounded text-xs justify-center"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Abrir PDF
                        </a>
                        <a
                          href={item.archivo}
                          download
                          className="btn-missal px-3.5 py-1.5 rounded text-xs justify-center"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Descargar
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Colofón sobrio al pie del códice */}
            <footer className="pt-6 border-t border-[#B89758]/40 text-center font-serif">
              <p className="missal-small-caps text-base font-bold text-[#9E1B1B]">
                Sembrando · {parish.parroquia}
              </p>
              <p className="text-sm text-[#5C5248] mt-1">
                {parish.direccion} · Tel. {parish.telefono}
              </p>
              <p className="text-xs italic text-[#7B6E60] mt-0.5">
                {parish.arquidiocesis} · {parish.zonaPastoral}
              </p>
            </footer>
          </div>
        </IlluminatedMissalFrame>
      </main>
    </div>
  );
};
