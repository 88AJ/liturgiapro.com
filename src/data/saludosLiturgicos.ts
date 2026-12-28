import { LiturgicalDay } from '../types/liturgia';

export interface LiturgicalGreetingOption {
  labelEs: string;
  labelEn: string;
  linesEs: string[];
  linesEn: string[];
}

export interface GreetingSelectionResult {
  seasonLabelEs: string;
  seasonLabelEn: string;
  options: LiturgicalGreetingOption[];
  defaultIndex: number;
}

const USCCB_GREETINGS_EN: LiturgicalGreetingOption[] = [
  {
    labelEs: 'Fórmula I (2 Cor 13, 13)',
    labelEn: 'Formula A (2 Cor 13:13)',
    linesEs: [
      'La gracia de nuestro Señor Jesucristo,',
      'el amor del Padre y la comunión del Espíritu Santo',
      'estén con todos ustedes.',
    ],
    linesEn: [
      'The grace of our Lord Jesus Christ,',
      'and the love of God,',
      'and the communion of the Holy Spirit be with you all.',
    ],
  },
  {
    labelEs: 'Fórmula II (1 Cor 1, 3)',
    labelEn: 'Formula B (1 Cor 1:3)',
    linesEs: [
      'La gracia y la paz de parte de Dios, nuestro Padre,',
      'y de Jesucristo, el Señor,',
      'estén con todos ustedes.',
    ],
    linesEn: [
      'Grace to you and peace from God our Father',
      'and the Lord Jesus Christ.',
    ],
  },
  {
    labelEs: 'Fórmula III (Breve)',
    labelEn: 'Formula C (Short)',
    linesEs: ['El Señor esté con ustedes.'],
    linesEn: ['The Lord be with you.'],
  },
];

const SEASONAL_GREETINGS_ES: Record<string, { labelEs: string; options: LiturgicalGreetingOption[] }> = {
  adviento: {
    labelEs: 'Saludo propio de Adviento',
    options: [
      {
        labelEs: 'Adviento I (Rm 15, 13)',
        labelEn: 'Formula A',
        linesEs: [
          'El Dios de la esperanza,',
          'que por la acción del Espíritu Santo nos colma con su alegría y con su paz,',
          'permanezca siempre con todos ustedes.',
        ],
        linesEn: USCCB_GREETINGS_EN[0].linesEn,
      },
      {
        labelEs: 'Adviento II',
        labelEn: 'Formula B',
        linesEs: [
          'El Señor, que viene a salvarnos,',
          'esté con todos ustedes.',
        ],
        linesEn: USCCB_GREETINGS_EN[1].linesEn,
      },
      USCCB_GREETINGS_EN[2],
    ],
  },
  navidad: {
    labelEs: 'Saludo propio de Navidad',
    options: [
      {
        labelEs: 'Navidad I',
        labelEn: 'Formula A',
        linesEs: [
          'La paz de Dios, nuestro Padre,',
          'y la gracia de Jesucristo, el Señor,',
          'nacido de María, la Virgen,',
          'estén con todos ustedes.',
        ],
        linesEn: USCCB_GREETINGS_EN[0].linesEn,
      },
      {
        labelEs: 'Navidad II',
        labelEn: 'Formula B',
        linesEs: [
          'El Dios de la paz,',
          'que se ha manifestado en el nacimiento de su Hijo, nuestro Salvador,',
          'esté con todos ustedes.',
        ],
        linesEn: USCCB_GREETINGS_EN[1].linesEn,
      },
      USCCB_GREETINGS_EN[2],
    ],
  },
  cuaresma: {
    labelEs: 'Saludo propio de Cuaresma',
    options: [
      {
        labelEs: 'Cuaresma I',
        labelEn: 'Formula A',
        linesEs: [
          'La gracia y la paz de parte de Dios, nuestro Padre,',
          'y de Jesucristo, el Señor, que nos llama a la conversión,',
          'estén con todos ustedes.',
        ],
        linesEn: USCCB_GREETINGS_EN[0].linesEn,
      },
      {
        labelEs: 'Cuaresma II (2 Tes 3, 5)',
        labelEn: 'Formula B',
        linesEs: [
          'El Señor, que dirige nuestros corazones',
          'hacia el amor de Dios y la paciencia de Cristo,',
          'esté con todos ustedes.',
        ],
        linesEn: USCCB_GREETINGS_EN[1].linesEn,
      },
      USCCB_GREETINGS_EN[2],
    ],
  },
  semana_santa: {
    labelEs: 'Saludo propio de Semana Santa',
    options: [
      {
        labelEs: 'Pasión del Señor',
        labelEn: 'Formula A',
        linesEs: [
          'La gracia de nuestro Señor Jesucristo,',
          'que nos amó y se entregó por nosotros,',
          'el amor del Padre y la comunión del Espíritu Santo',
          'estén con todos ustedes.',
        ],
        linesEn: USCCB_GREETINGS_EN[0].linesEn,
      },
      USCCB_GREETINGS_EN[1],
      USCCB_GREETINGS_EN[2],
    ],
  },
  pascua: {
    labelEs: 'Saludo propio de Pascua',
    options: [
      {
        labelEs: 'Pascua I',
        labelEn: 'Formula A',
        linesEs: [
          'El Dios de la vida,',
          'que ha resucitado a Jesucristo, rompiendo las ataduras de la muerte,',
          'esté con todos ustedes.',
        ],
        linesEn: USCCB_GREETINGS_EN[0].linesEn,
      },
      {
        labelEs: 'Pascua II',
        labelEn: 'Formula B',
        linesEs: [
          'La paz de Cristo resucitado,',
          'el amor del Padre y la comunión del Espíritu Santo',
          'estén con todos ustedes.',
        ],
        linesEn: USCCB_GREETINGS_EN[1].linesEn,
      },
      USCCB_GREETINGS_EN[2],
    ],
  },
  ordinario: {
    labelEs: 'Saludo del Misal Romano',
    options: USCCB_GREETINGS_EN,
  },
};

function detectGreetingSeason(day: LiturgicalDay): keyof typeof SEASONAL_GREETINGS_ES {
  const tiempo = (day.tiempo_liturgico || '').toLowerCase();
  const titulo = (day.titulo_celebracion || day.celebracion || '').toLowerCase();
  const mmdd = (day.fecha || '').slice(5);

  if (tiempo.includes('navidad') || titulo.includes('natividad') || titulo.includes('sagrada familia') || titulo.includes('epifanía') || (mmdd >= '12-25' && mmdd <= '12-31') || (mmdd >= '01-01' && mmdd <= '01-12')) {
    return 'navidad';
  }
  if (tiempo.includes('adviento')) return 'adviento';
  if (tiempo.includes('semana santa') || tiempo.includes('triduo') || titulo.includes('ramos') || titulo.includes('jueves santo')) {
    return 'semana_santa';
  }
  if (tiempo.includes('cuaresma') || titulo.includes('ceniza')) return 'cuaresma';
  if (tiempo.includes('pascua') || titulo.includes('resurrección') || titulo.includes('pentecostés') || titulo.includes('ascensión')) {
    return 'pascua';
  }
  return 'ordinario';
}

/**
 * Devuelve las fórmulas oficiales del Saludo Inicial según el tiempo litúrgico
 * y elige automáticamente la fórmula del día:
 * - Domingo o Solemnidad/Fiesta: Fórmula 1 (solemne propia del tiempo).
 * - Lunes=1, Martes=2, Miércoles=3, Jueves=1, Viernes=2, Sábado=3 (rotación semanal).
 */
export function getLiturgicalGreetingForDay(day: LiturgicalDay): GreetingSelectionResult {
  const seasonKey = detectGreetingSeason(day);
  const bucket = SEASONAL_GREETINGS_ES[seasonKey] || SEASONAL_GREETINGS_ES.ordinario;
  const options = bucket.options;

  const grado = (day.grado || '').toLowerCase();
  const isSolemnOrSunday =
    grado.includes('solemnidad') ||
    grado.includes('fiesta') ||
    (day.dia_semana || '').toLowerCase().includes('domingo');

  let defaultIndex = 0;
  if (!isSolemnOrSunday && day.fecha) {
    const dt = new Date(`${day.fecha}T12:00:00Z`);
    if (!isNaN(dt.getTime())) {
      const dow = dt.getUTCDay(); // 0=Dom, 1=Lun, 2=Mar, 3=Mié, 4=Jue, 5=Vie, 6=Sáb
      if (dow === 0) {
        defaultIndex = 0;
      } else {
        // Lun(1)->0, Mar(2)->1, Mié(3)->2, Jue(4)->0, Vie(5)->1, Sáb(6)->2
        defaultIndex = (dow - 1) % options.length;
      }
    }
  }

  return {
    seasonLabelEs: bucket.labelEs,
    seasonLabelEn: 'Roman Missal Greeting (USCCB)',
    options,
    defaultIndex,
  };
}

export type PenitentialFormKey = 'forma1' | 'forma2' | 'forma3';

export interface PenitentialTrope {
  invocationEs: string;
  responseEs: string;
  invocationEn: string;
  responseEn: string;
}

export interface PenitentialSelectionResult {
  defaultForm: PenitentialFormKey;
  tropes: PenitentialTrope[];
  seasonTropeLabelEs: string;
}

const SEASONAL_TROPES_ES: Record<
  keyof typeof SEASONAL_GREETINGS_ES,
  { labelEs: string; tropes: PenitentialTrope[] }
> = {
  navidad: {
    labelEs: 'Forma III · Navidad',
    tropes: [
      {
        invocationEs: 'Tú, que eres el Hijo de Dios, nacido de María, la Virgen: Señor, ten piedad.',
        responseEs: 'Señor, ten piedad.',
        invocationEn: 'You were sent to heal the contrite of heart: Lord, have mercy.',
        responseEn: 'Lord, have mercy.',
      },
      {
        invocationEs: 'Tú, que eres el Hijo del hombre, hermano nuestro: Cristo, ten piedad.',
        responseEs: 'Cristo, ten piedad.',
        invocationEn: 'You came to call sinners: Christ, have mercy.',
        responseEn: 'Christ, have mercy.',
      },
      {
        invocationEs: 'Tú, que eres la Luz verdadera que ilumina a todo hombre: Señor, ten piedad.',
        responseEs: 'Señor, ten piedad.',
        invocationEn: 'You are seated at the right hand of the Father to intercede for us: Lord, have mercy.',
        responseEn: 'Lord, have mercy.',
      },
    ],
  },
  adviento: {
    labelEs: 'Forma III · Adviento',
    tropes: [
      {
        invocationEs: 'Tú, que has venido a visitar a tu pueblo con la paz: Señor, ten piedad.',
        responseEs: 'Señor, ten piedad.',
        invocationEn: 'You were sent to heal the contrite of heart: Lord, have mercy.',
        responseEn: 'Lord, have mercy.',
      },
      {
        invocationEs: 'Tú, que vienes hoy a salvar a los que buscan tu rostro: Cristo, ten piedad.',
        responseEs: 'Cristo, ten piedad.',
        invocationEn: 'You came to call sinners: Christ, have mercy.',
        responseEn: 'Christ, have mercy.',
      },
      {
        invocationEs: 'Tú, que vendrás en gloria a juzgar al mundo: Señor, ten piedad.',
        responseEs: 'Señor, ten piedad.',
        invocationEn: 'You are seated at the right hand of the Father to intercede for us: Lord, have mercy.',
        responseEn: 'Lord, have mercy.',
      },
    ],
  },
  cuaresma: {
    labelEs: 'Forma III · Cuaresma',
    tropes: [
      {
        invocationEs: 'Tú, que nos llamas a la conversión y a creer en el Evangelio: Señor, ten piedad.',
        responseEs: 'Señor, ten piedad.',
        invocationEn: 'You were sent to heal the contrite of heart: Lord, have mercy.',
        responseEn: 'Lord, have mercy.',
      },
      {
        invocationEs: 'Tú, que te entregaste por nosotros en la cruz: Cristo, ten piedad.',
        responseEs: 'Cristo, ten piedad.',
        invocationEn: 'You came to call sinners: Christ, have mercy.',
        responseEn: 'Christ, have mercy.',
      },
      {
        invocationEs: 'Tú, que perdonas los pecados y renuevas nuestro corazón: Señor, ten piedad.',
        responseEs: 'Señor, ten piedad.',
        invocationEn: 'You are seated at the right hand of the Father to intercede for us: Lord, have mercy.',
        responseEn: 'Lord, have mercy.',
      },
    ],
  },
  semana_santa: {
    labelEs: 'Forma III · Pasión',
    tropes: [
      {
        invocationEs: 'Tú, que te hiciste obediente hasta la muerte de cruz: Señor, ten piedad.',
        responseEs: 'Señor, ten piedad.',
        invocationEn: 'You were sent to heal the contrite of heart: Lord, have mercy.',
        responseEn: 'Lord, have mercy.',
      },
      {
        invocationEs: 'Tú, que cargaste con nuestros pecados en el madero: Cristo, ten piedad.',
        responseEs: 'Cristo, ten piedad.',
        invocationEn: 'You came to call sinners: Christ, have mercy.',
        responseEn: 'Christ, have mercy.',
      },
      {
        invocationEs: 'Tú, que nos abriste el camino de la vida eterna: Señor, ten piedad.',
        responseEs: 'Señor, ten piedad.',
        invocationEn: 'You are seated at the right hand of the Father to intercede for us: Lord, have mercy.',
        responseEn: 'Lord, have mercy.',
      },
    ],
  },
  pascua: {
    labelEs: 'Forma III · Pascua',
    tropes: [
      {
        invocationEs: 'Tú, que has destruido la muerte y nos has dado la vida: Señor, ten piedad.',
        responseEs: 'Señor, ten piedad.',
        invocationEn: 'You were sent to heal the contrite of heart: Lord, have mercy.',
        responseEn: 'Lord, have mercy.',
      },
      {
        invocationEs: 'Tú, que vives glorioso a la derecha del Padre: Cristo, ten piedad.',
        responseEs: 'Cristo, ten piedad.',
        invocationEn: 'You came to call sinners: Christ, have mercy.',
        responseEn: 'Christ, have mercy.',
      },
      {
        invocationEs: 'Tú, que nos envías tu Espíritu de paz: Señor, ten piedad.',
        responseEs: 'Señor, ten piedad.',
        invocationEn: 'You are seated at the right hand of the Father to intercede for us: Lord, have mercy.',
        responseEn: 'Lord, have mercy.',
      },
    ],
  },
  ordinario: {
    labelEs: 'Forma III (Invocaciones)',
    tropes: [
      {
        invocationEs: 'Tú, que has sido enviado a sanar los corazones afligidos: Señor, ten piedad.',
        responseEs: 'Señor, ten piedad.',
        invocationEn: 'You were sent to heal the contrite of heart: Lord, have mercy.',
        responseEn: 'Lord, have mercy.',
      },
      {
        invocationEs: 'Tú, que has venido a llamar a los pecadores: Cristo, ten piedad.',
        responseEs: 'Cristo, ten piedad.',
        invocationEn: 'You came to call sinners: Christ, have mercy.',
        responseEn: 'Christ, have mercy.',
      },
      {
        invocationEs: 'Tú, que estás sentado a la derecha del Padre para interceder por nosotros: Señor, ten piedad.',
        responseEs: 'Señor, ten piedad.',
        invocationEn: 'You are seated at the right hand of the Father to intercede for us: Lord, have mercy.',
        responseEn: 'Lord, have mercy.',
      },
    ],
  },
};

export const PENITENTIAL_FORMS_ORDER: PenitentialFormKey[] = ['forma1', 'forma2', 'forma3'];

/**
 * Selecciona la forma del Acto Penitencial:
 * - Domingo, Solemnidad o Fiesta: Forma I (Yo confieso), la más común y tradicional.
 * - Ferias: rotación automática Lunes=I, Martes=II, Miércoles=III, Jueves=I, Viernes=II, Sábado=III.
 */
export function getPenitentialActForDay(day: LiturgicalDay): PenitentialSelectionResult {
  const seasonKey = detectGreetingSeason(day);
  const seasonBucket = SEASONAL_TROPES_ES[seasonKey] || SEASONAL_TROPES_ES.ordinario;

  const grado = (day.grado || '').toLowerCase();
  const isSolemnOrSunday =
    grado.includes('solemnidad') ||
    grado.includes('fiesta') ||
    (day.dia_semana || '').toLowerCase().includes('domingo');

  let defaultForm: PenitentialFormKey = 'forma1';
  if (!isSolemnOrSunday && day.fecha) {
    const dt = new Date(`${day.fecha}T12:00:00Z`);
    if (!isNaN(dt.getTime())) {
      const dow = dt.getUTCDay();
      if (dow !== 0) {
        defaultForm = PENITENTIAL_FORMS_ORDER[(dow - 1) % 3];
      }
    }
  }

  return {
    defaultForm,
    tropes: seasonBucket.tropes,
    seasonTropeLabelEs: seasonBucket.labelEs,
  };
}

export interface OurFatherIntroOption {
  roman: string;
  labelEs: string;
  linesEs: string[];
}

export const OUR_FATHER_INTROS_ES: OurFatherIntroOption[] = [
  {
    roman: 'I',
    labelEs: 'Fórmula I (Clásica)',
    linesEs: [
      'Fieles a la recomendación del Salvador',
      'y siguiendo su divina enseñanza,',
      'nos atrevemos a decir:',
    ],
  },
  {
    roman: 'II',
    labelEs: 'Fórmula II (Hijos de Dios)',
    linesEs: [
      'Llenos de alegría por ser hijos de Dios,',
      'digamos confiadamente la oración que Cristo nos enseñó:',
    ],
  },
  {
    roman: 'III',
    labelEs: 'Fórmula III (Espíritu Santo)',
    linesEs: [
      'El amor de Dios ha sido derramado en nuestros corazones',
      'con el Espíritu Santo que se nos ha dado;',
      'digamos con fe y esperanza:',
    ],
  },
  {
    roman: 'IV',
    labelEs: 'Fórmula IV (Banquete eucarístico)',
    linesEs: [
      'Antes de participar en el banquete de la Eucaristía,',
      'signo de reconciliación y vínculo de unión fraterna,',
      'oremos juntos como el Señor nos ha enseñado:',
    ],
  },
];

export function getOurFatherIntroIndexForDay(day: LiturgicalDay): number {
  const grado = (day.grado || '').toLowerCase();
  const isSolemnOrSunday =
    grado.includes('solemnidad') ||
    grado.includes('fiesta') ||
    (day.dia_semana || '').toLowerCase().includes('domingo');

  if (isSolemnOrSunday || !day.fecha) return 0;
  const dt = new Date(`${day.fecha}T12:00:00Z`);
  if (isNaN(dt.getTime())) return 0;
  const dow = dt.getUTCDay(); // 0=Dom, 1=Lun .. 6=Sáb
  if (dow === 0) return 0;
  return (dow - 1) % OUR_FATHER_INTROS_ES.length;
}

export interface PrivateCommunionPrayerOption {
  roman: string;
  es: string;
  en: string;
}

export const PRIVATE_COMMUNION_PRAYERS: PrivateCommunionPrayerOption[] = [
  {
    roman: 'I',
    es: 'Señor Jesucristo, Hijo de Dios vivo, que por voluntad del Padre, cooperando el Espíritu Santo, diste con tu muerte la vida al mundo, líbrame, por la recepción de tu Cuerpo y de tu Sangre, de todas mis culpas y de todo mal. Concédeme cumplir siempre tus mandamientos y jamás permitas que me separe de ti.',
    en: 'Lord Jesus Christ, Son of the living God, who, by the will of the Father and the work of the Holy Spirit, through your Death gave life to the world, free me by this, your most holy Body and Blood, from all my sins and from every evil; keep me always faithful to your commandments, and never let me be parted from you.',
  },
  {
    roman: 'II',
    es: 'Señor Jesucristo, la comunión de tu Cuerpo y de tu Sangre no sea para mí un motivo de juicio y condenación, sino que, por tu piedad, me aproveche para defensa de alma y cuerpo y como remedio saludable.',
    en: 'May the receiving of your Body and Blood, Lord Jesus Christ, not bring me to judgment and condemnation, but through your loving mercy be for me protection in mind and body and a healing remedy.',
  },
];

export interface DismissalOption {
  roman: string;
  es: string;
  en: string;
}

export const DISMISSAL_FORMULAS: DismissalOption[] = [
  {
    roman: 'I',
    es: 'Pueden ir en paz.',
    en: 'Go forth, the Mass is ended.',
  },
  {
    roman: 'II',
    es: 'Anuncien el Evangelio del Señor. Pueden ir en paz.',
    en: 'Go and announce the Gospel of the Lord.',
  },
  {
    roman: 'III',
    es: 'Glorifiquen al Señor con su vida. Pueden ir en paz.',
    en: 'Go in peace, glorifying the Lord by your life.',
  },
  {
    roman: 'IV',
    es: 'En el nombre del Señor, pueden ir en paz.',
    en: 'Go in peace.',
  },
];
