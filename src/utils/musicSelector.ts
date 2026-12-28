import { SchemaCantosMisa, LiturgiaPalabra } from '../types/liturgia';

/**
 * Curated thematic catalog of hymns (ES - CEM México & EN - USCCB)
 * aligned with CANTICOS_ESTACIONALES, CANTICOS_LIST, and CANTICOS_ENGLISH.
 */
const POOLS_ES = {
  entrada: {
    navidad: [
      'Venid, Fieles Todos (Adeste Fideles)',
      'Ángeles Cantando Están (Gloria in Excelsis Deo)',
      'Vamos, Pastores, Vamos',
    ],
    adviento: [
      'Oh Ven, Oh Ven, Emmanuel',
      'Ven, Señor, No Tardes Más',
      'Hacia ti, morada santa',
    ],
    cuaresma: [
      'Perdona a tu Pueblo, Señor',
      'Hacia ti, morada santa',
      'Victoria, Tú Reinarás',
    ],
    pascua: [
      'El Señor Resucitó, ¡Aleluya!',
      'Ven, Espíritu Creador (Veni Creator)',
      'Vienen con alegría, Señor',
    ],
    mariano: [
      'La Guadalupana (Desde el cielo una hermosa mañana)',
      'Santa María del Camino',
      'Junto a Ti, María',
      'Buenos Días, Paloma Blanca',
    ],
    martires: [
      'Vienen con alegría, Señor',
      'Hacia ti, morada santa',
    ],
    ordinario: [
      'Vienen con alegría, Señor',
      'Hacia ti, morada santa',
    ],
  },
  kyrie: {
    general: 'Señor, Ten Piedad (Mejía)',
    cuaresma: 'Señor, Ten Piedad (Kyrie Cuaresmal)',
    pascua: 'Señor, Ten Piedad (Misa Pascual)',
  },
  gloria: {
    general: 'Gloria a Dios en el Cielo (Palazón)',
    navidad: 'Gloria a Dios en el Cielo (Palazón)',
  },
  ofertorio: {
    navidad: [
      'Los Pastores a Belén (Ofertorio Navideño)',
      'Te Ofrecemos, Padre Nuestro',
    ],
    adviento: [
      'Te Ofrecemos, Padre Nuestro',
      'Entre Tus Manos Está Mi Vida',
    ],
    cuaresma: [
      'Entre Tus Manos Está Mi Vida',
      'Te Ofrecemos, Padre Nuestro',
    ],
    pascua: [
      'Te Ofrecemos, Padre Nuestro',
      'Entre Tus Manos Está Mi Vida',
    ],
    mariano: [
      'Te Ofrecemos, Padre Nuestro',
      'Entre Tus Manos Está Mi Vida',
    ],
    ordinario: [
      'Te Ofrecemos, Padre Nuestro',
      'Entre Tus Manos Está Mi Vida',
    ],
  },
  santo: {
    general: 'Santo (Gen Rosso / Mejía)',
  },
  cordero: {
    general: 'Cordero de Dios (Rito de la Paz)',
  },
  comunion: {
    navidad: [
      'Noche de Paz (Stille Nacht)',
      'A la Nanita Nana',
      'Bendito, Bendito sea Dios',
    ],
    adviento: [
      'Cerca Está el Señor',
      'Una Espiga Dorada por el Sol',
      'Pescador de Hombres',
    ],
    cuaresma: [
      'El Señor es Mi Pastor (Salmo 22)',
      'Pescador de Hombres',
      'Bendito, Bendito sea Dios',
    ],
    pascua: [
      'Quédate con Nosotros, Señor (Emaús)',
      'Una Espiga Dorada por el Sol',
      'Bendito, Bendito sea Dios',
    ],
    mariano: [
      'Bendito, Bendito sea Dios',
      'Una Espiga Dorada por el Sol',
      'Tantum Ergo (Adoremos Reverentes)',
    ],
    ordinario: [
      'Pescador de Hombres',
      'Una Espiga Dorada por el Sol',
      'Bendito, Bendito sea Dios',
      'El Señor es Mi Pastor (Salmo 22)',
    ],
  },
  salida: {
    navidad: [
      'Campana sobre Campana',
      'Vamos, Pastores, Vamos',
      'Venid, Fieles Todos (Adeste Fideles)',
    ],
    adviento: 'Santa María del Camino',
    cuaresma: 'Victoria, Tú Reinarás',
    pascua: 'El Señor Resucitó, ¡Aleluya!',
    mariano_guadalupe: 'La Guadalupana (Desde el cielo una hermosa mañana)',
    mariano_general: 'Oh María, Madre Mía',
    ordinario: [
      'Santa María del Camino',
      'Junto a Ti, María',
      'Oh María, Madre Mía',
    ],
  },
};

const POOLS_EN = {
  entrada: {
    navidad: [
      'O Come, All Ye Faithful (Adeste Fideles)',
      'Angels We Have Heard on High',
      'Joy to the World',
    ],
    adviento: [
      'O Come, O Come, Emmanuel',
      'Come, Thou Long-Expected Jesus',
    ],
    cuaresma: [
      'Lord, Who Throughout These Forty Days',
      'All Glory, Laud, and Honor',
    ],
    pascua: [
      'Jesus Christ Is Risen Today',
      'Come, Holy Ghost (Veni Creator Spiritus)',
    ],
    mariano: [
      'Immaculate Mary (Lourdes Hymn)',
      'Hail, Holy Queen Enthroned Above (Salve Regina)',
    ],
    ordinario: [
      'Holy, Holy, Holy! Lord God Almighty',
      'Holy God, We Praise Thy Name (Te Deum)',
    ],
  },
  kyrie: 'Lord, Have Mercy (Kyrie Eleison)',
  gloria: {
    general: 'Glory to God in the Highest (USCCB)',
    navidad: 'Glory to God in the Highest (USCCB)',
  },
  ofertorio: {
    navidad: ['What Child Is This? (Greensleeves)', 'Angels We Have Heard on High'],
    adviento: ['Creator of the Stars of Night (Conditor Alme Siderum)'],
    cuaresma: ['O Sacred Head, Surrounded', 'Amazing Grace'],
    pascua: ['Alleluia! Sing to Jesus', 'Amazing Grace'],
    mariano: ['Amazing Grace', 'Immaculate Mary (Lourdes Hymn)'],
    ordinario: ['Amazing Grace', 'The King of Love My Shepherd Is (Psalm 23)'],
  },
  santo: 'Holy, Holy, Holy (Sanctus — USCCB)',
  cordero: 'Lamb of God (Agnus Dei — USCCB)',
  comunion: {
    navidad: ['Silent Night, Holy Night', 'Down in Adoration Falling (Tantum Ergo)'],
    adviento: ['Creator of the Stars of Night (Conditor Alme Siderum)', 'Soul of My Savior (Anima Christi)'],
    cuaresma: ['O Sacred Head, Surrounded', 'Soul of My Savior (Anima Christi)'],
    pascua: ['Alleluia! Sing to Jesus', 'Soul of My Savior (Anima Christi)'],
    mariano: ['Soul of My Savior (Anima Christi)', 'Down in Adoration Falling (Tantum Ergo)'],
    ordinario: ['Soul of My Savior (Anima Christi)', 'The King of Love My Shepherd Is (Psalm 23)', 'Down in Adoration Falling (Tantum Ergo)'],
  },
  salida: {
    navidad: ['Joy to the World', 'O Come, All Ye Faithful (Adeste Fideles)'],
    adviento: 'Come, Thou Long-Expected Jesus',
    cuaresma: 'All Glory, Laud, and Honor',
    pascua: 'Jesus Christ Is Risen Today',
    mariano: 'Hail, Holy Queen Enthroned Above (Salve Regina)',
    ordinario: 'Holy God, We Praise Thy Name (Te Deum)',
  },
};

function pickByDate<T>(list: T[], seedStr: string, offset: number = 0): T {
  if (!list || list.length === 0) return '' as unknown as T;
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = (hash * 31 + seedStr.charCodeAt(i) + offset) & 0xfffffff;
  }
  const idx = Math.abs(hash) % list.length;
  return list[idx];
}

type SeasonCategory = 'navidad' | 'adviento' | 'cuaresma' | 'pascua' | 'mariano' | 'martires' | 'ordinario';

function classifyDaySeason(tiempoLiturgico: string, color: string, tituloCelebracion: string): SeasonCategory {
  const t = (tiempoLiturgico || '').toLowerCase();
  const c = (color || '').toLowerCase();
  const cel = (tituloCelebracion || '').toLowerCase();

  // 1. Christmas / Octave of Christmas / Epiphany / Holy Family / Baptism of the Lord
  // IMPORTANT: Check Christmas BEFORE Easter ("octava") and BEFORE Marian ("Sagrada Familia de Jesús, María y José")!
  if (
    t.includes('navidad') ||
    t.includes('christmas') ||
    t.includes('epifan') ||
    t.includes('epiphany') ||
    cel.includes('navidad') ||
    cel.includes('christmas') ||
    cel.includes('natividad del señor') ||
    cel.includes('nativity of the lord') ||
    cel.includes('sagrada familia') ||
    cel.includes('holy family') ||
    cel.includes('epifan') ||
    cel.includes('epiphany') ||
    cel.includes('bautismo del señor') ||
    cel.includes('baptism of the lord') ||
    cel.includes('santos inocentes') ||
    cel.includes('holy innocents') ||
    cel.includes('santa maría, madre de dios') ||
    cel.includes('mary, the holy mother of god')
  ) {
    return 'navidad';
  }

  // 2. Advent
  if (t.includes('adviento') || t.includes('advent')) {
    return 'adviento';
  }

  // 3. Lent & Holy Week
  if (
    t.includes('cuaresma') ||
    t.includes('lent') ||
    t.includes('semana santa') ||
    t.includes('holy week') ||
    t.includes('triduo') ||
    t.includes('triduum') ||
    t.includes('ceniza') ||
    t.includes('ash wednesday')
  ) {
    return 'cuaresma';
  }

  // 4. Easter & Pentecost (never bare "octava", which collides with Octave of Christmas)
  if (
    t.includes('pascua') ||
    t.includes('easter') ||
    t.includes('pentecost') ||
    cel.includes('resurrección') ||
    cel.includes('resurrection') ||
    cel.includes('pentecost')
  ) {
    return 'pascua';
  }

  // 5. Marian Solemnities, Feasts & Memorials
  if (
    cel.includes('maría') ||
    cel.includes('mary') ||
    cel.includes('virgen') ||
    cel.includes('virgin') ||
    cel.includes('guadalupe') ||
    cel.includes('asunción') ||
    cel.includes('assumption') ||
    cel.includes('rosario') ||
    cel.includes('rosary') ||
    cel.includes('carmen') ||
    cel.includes('dolores') ||
    cel.includes('inmaculada') ||
    cel.includes('immaculate')
  ) {
    return 'mariano';
  }

  // 6. Martyrs & Apostles (Red vestments outside Christmas/Holy Week/Pentecost)
  if (c === 'rojo' || c === 'red' || cel.includes('mártir') || cel.includes('martyr') || cel.includes('apóstol') || cel.includes('apostle')) {
    return 'martires';
  }

  return 'ordinario';
}

/**
 * Intelligently suggests canonical liturgical chants for every moment of the Mass
 * in Spanish (CEM Mexico) or English (USCCB), strictly aligned with the season.
 */
export function getSuggestedChantsForDay(
  tiempoLiturgico: string,
  color: string,
  tituloCelebracion: string,
  lecturas?: LiturgiaPalabra,
  isoDate?: string,
  lang: 'es' | 'en' = 'es'
): SchemaCantosMisa {
  const cel = (tituloCelebracion || '').toLowerCase();
  const dateKey = isoDate || '2026-12-28';
  const cat = classifyDaySeason(tiempoLiturgico, color, tituloCelebracion);

  if (lang === 'en') {
    const rawPsalmCita = lecturas?.salmo_responsorial?.cita || '';
    const rawPsalmResp = lecturas?.salmo_responsorial?.respuesta || '';
    const isPsalmEnglish =
      rawPsalmCita.length > 0 &&
      !/^salmo\b/i.test(rawPsalmCita.trim()) &&
      !/^del\b/i.test(rawPsalmCita.trim());

    const salmoDefault = isPsalmEnglish
      ? `${rawPsalmCita}${rawPsalmResp ? ` · ${rawPsalmResp}` : ''}`
      : cat === 'navidad'
        ? 'Psalm 98 · All the ends of the earth have seen the saving power of God'
        : cat === 'adviento'
          ? 'Psalm 25 · To you, O Lord, I lift my soul'
          : cat === 'cuaresma'
            ? 'Psalm 51 · Be merciful, O Lord, for we have sinned'
            : cat === 'pascua'
              ? 'Psalm 118 · This is the day the Lord has made; let us rejoice and be glad'
              : 'Responsorial Psalm of the Day (Lectionary)';

    const aleluyaEn =
      cat === 'cuaresma'
        ? 'Praise to you, Lord Jesus Christ, King of endless glory'
        : cat === 'navidad'
          ? 'Alleluia · A holy day has dawned upon us'
          : cat === 'pascua'
            ? 'Paschal Alleluia · Christ, our paschal lamb, has been sacrificed'
            : 'Alleluia (Gospel Acclamation)';

    const enKey: keyof typeof POOLS_EN.entrada = cat === 'martires' ? 'ordinario' : cat;
    const isGloriaAllowed = cat !== 'adviento' && cat !== 'cuaresma';
    const entradaEn = pickByDate(POOLS_EN.entrada[enKey], dateKey, 1);
    const salidaPool = POOLS_EN.salida[enKey];
    let salida = Array.isArray(salidaPool) ? pickByDate(salidaPool, dateKey, 4) : salidaPool;
    if (Array.isArray(salidaPool) && salida === entradaEn) {
      salida = salidaPool.find((item) => item !== entradaEn) || salida;
    }

    return {
      entrada: entradaEn,
      kyrie: POOLS_EN.kyrie,
      gloria: isGloriaAllowed ? POOLS_EN.gloria.general : '',
      salmo: salmoDefault,
      aleluya: aleluyaEn,
      ofertorio: pickByDate(POOLS_EN.ofertorio[enKey], dateKey, 2),
      santo: POOLS_EN.santo,
      paz: cat === 'navidad' ? 'Silent Night, Holy Night' : 'Sign of Peace',
      cordero: POOLS_EN.cordero,
      comunion: pickByDate(POOLS_EN.comunion[enKey], dateKey, 3),
      salida,
      mariano:
        cat === 'pascua'
          ? 'Regina Caeli (Queen of Heaven)'
          : 'Hail, Holy Queen Enthroned Above (Salve Regina)',
    };
  }

  // Español (CEM México)
  const salmoEs = lecturas?.salmo_responsorial
    ? `${lecturas.salmo_responsorial.cita} · ${lecturas.salmo_responsorial.respuesta}`
    : cat === 'navidad'
      ? 'Salmo 97 · Los confines de la tierra han visto la salvación'
      : cat === 'adviento'
        ? 'Salmo 24 · A ti, Señor, levanto mi alma'
        : cat === 'cuaresma'
          ? 'Salmo 50 · Misericordia, Señor, hemos pecado'
          : cat === 'pascua'
            ? 'Salmo 117 · Éste es el día en que actuó el Señor'
            : 'Salmo Responsorial del Leccionario';

  const aleluyaEs =
    cat === 'cuaresma'
      ? 'Honor y gloria a ti, Señor Jesús'
      : cat === 'navidad'
        ? 'Aleluya · Hoy nos ha nacido el Salvador'
        : cat === 'pascua'
          ? 'Aleluya Pascual (El Señor resucitó)'
          : 'Aleluya Tradicional Gregoriano';

  const isGuadalupe = cel.includes('guadalupe');
  const esKey: keyof typeof POOLS_ES.ofertorio = cat === 'martires' ? 'ordinario' : cat;
  const isGloriaAllowed = cat !== 'adviento' && cat !== 'cuaresma';

  const entrada =
    cat === 'mariano' && isGuadalupe
      ? 'La Guadalupana (Desde el cielo una hermosa mañana)'
      : pickByDate(POOLS_ES.entrada[cat], dateKey, 1);

  let salida =
    cat === 'navidad'
      ? pickByDate(POOLS_ES.salida.navidad, dateKey, 4)
      : cat === 'mariano'
        ? isGuadalupe
          ? POOLS_ES.salida.mariano_guadalupe
          : POOLS_ES.salida.mariano_general
        : cat === 'adviento'
          ? POOLS_ES.salida.adviento
          : cat === 'cuaresma'
            ? POOLS_ES.salida.cuaresma
            : cat === 'pascua'
              ? POOLS_ES.salida.pascua
              : pickByDate(POOLS_ES.salida.ordinario, dateKey, 4);

  if (cat === 'navidad' && salida === entrada) {
    salida = POOLS_ES.salida.navidad.find((item) => item !== entrada) || salida;
  }

  return {
    entrada,
    kyrie:
      cat === 'cuaresma'
        ? POOLS_ES.kyrie.cuaresma
        : cat === 'pascua'
          ? POOLS_ES.kyrie.pascua
          : POOLS_ES.kyrie.general,
    gloria: isGloriaAllowed
      ? cat === 'navidad'
        ? POOLS_ES.gloria.navidad
        : POOLS_ES.gloria.general
      : '',
    salmo: salmoEs,
    aleluya: aleluyaEs,
    ofertorio: pickByDate(POOLS_ES.ofertorio[esKey], dateKey, 2),
    santo: POOLS_ES.santo.general,
    paz: cat === 'navidad' ? 'Noche de Paz (Stille Nacht)' : 'La paz esté con nosotros',
    cordero: POOLS_ES.cordero.general,
    comunion: pickByDate(POOLS_ES.comunion[esKey], dateKey, 3),
    salida,
    mariano:
      cat === 'navidad'
        ? 'Buenos Días, Paloma Blanca'
        : cat === 'pascua'
          ? 'Reina del Cielo, alégrate (Regina Coeli)'
          : 'Oh María, Madre Mía',
  };
}
