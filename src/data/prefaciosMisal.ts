import { LiturgicalDay } from '../types/liturgia';
import { CanonKey } from './plegariasEucaristicas';

export interface PrefaceOption {
  titulo: string;
  subtitulo: string;
  texto: string;
}

export interface ProperEucharisticGuidance {
  recommendedCanon: CanonKey;
  plegariaSugerida: string;
  notaPlegaria: string;
  prefacioTitulo: string;
  prefacioSubtitulo: string;
  prefacioTexto: string;
  prefaciosOpciones: PrefaceOption[];
  prefacioDefaultIndex: number;
  communicantes?: {
    titulo: string;
    texto: string;
  };
  bendicionSolemne?: {
    titulo: string;
    invocaciones: string[];
  };
}

function getWeekdayRotationIndex(day: LiturgicalDay, count: number, isSundayOrSolemnity: boolean): number {
  if (count <= 1 || isSundayOrSolemnity || !day.fecha) return 0;
  const dt = new Date(`${day.fecha}T12:00:00Z`);
  if (isNaN(dt.getTime())) return 0;
  const dow = dt.getUTCDay(); // 0=Dom, 1=Lun .. 6=Sáb
  if (dow === 0) return 0;
  return (dow - 1) % count;
}

function withPrefaces(
  base: Omit<
    ProperEucharisticGuidance,
    'prefacioTitulo' | 'prefacioSubtitulo' | 'prefacioTexto' | 'prefaciosOpciones' | 'prefacioDefaultIndex'
  >,
  options: PrefaceOption[],
  defaultIndex: number
): ProperEucharisticGuidance {
  const safeIdx = Math.max(0, Math.min(options.length - 1, defaultIndex));
  const active = options[safeIdx];
  return {
    ...base,
    prefacioTitulo: active.titulo,
    prefacioSubtitulo: active.subtitulo,
    prefacioTexto: active.texto,
    prefaciosOpciones: options,
    prefacioDefaultIndex: safeIdx,
  };
}

/**
 * Devuelve las opciones oficiales de Prefacios del tiempo litúrgico (CEM México / USCCB),
 * el «Reunidos en comunión» propio (si aplica), la Plegaria Eucarística recomendada
 * y la Bendición Solemne, con rotación semanal automática en ferias.
 */
export function getProperEucharisticGuidance(
  day: LiturgicalDay,
  lang: 'es' | 'en' = 'es'
): ProperEucharisticGuidance {
  const tiempo = (day.tiempo_liturgico || '').toLowerCase();
  const titulo = (day.titulo_celebracion || day.celebracion || '').toLowerCase();
  const prefHint = (day.prefacio?.titulo || '').toLowerCase();
  const grado = (day.grado || '').toLowerCase();
  const color = (day.color || '').toLowerCase();
  const isSundayOrSolemnity =
    grado.includes('solemnidad') || grado.includes('domingo') || day.dia_semana === 'Domingo';
  const isFeast = grado.includes('fiesta');

  // 1. OCTAVA DE NAVIDAD Y TIEMPO DE NAVIDAD (Prefacios I, II y III de Navidad)
  if (
    tiempo.includes('navidad') ||
    titulo.includes('sagrada familia') ||
    titulo.includes('holy family') ||
    titulo.includes('natividad') ||
    titulo.includes('nativity') ||
    prefHint.includes('navidad')
  ) {
    const isOctave =
      tiempo.includes('octava') ||
      titulo.includes('octava') ||
      titulo.includes('sagrada familia') ||
      titulo.includes('holy family') ||
      titulo.includes('natividad') ||
      titulo.includes('nativity');

    if (lang === 'en') {
      const optsEn: PrefaceOption[] = [
        {
          titulo: 'Preface I of the Nativity of the Lord',
          subtitulo: 'Christ the Light',
          texto:
            'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor in the mystery of the Word made flesh a new light of your glory has shone upon the eyes of our mind, so that, as we recognize in him God made visible, we may be caught up through him in love of things invisible.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
        },
        {
          titulo: 'Preface II of the Nativity of the Lord',
          subtitulo: 'The restoration of the universe through the Incarnation',
          texto:
            'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor on the feast of this awe-filled mystery, though invisible in his own divine nature, he has appeared visibly in ours; and begotten before all ages, he has begun to exist in time; so that, raising up in himself all that was cast down, he might restore unity to all creation and call straying humanity back to the heavenly Kingdom.\n\nAnd so, with all the Angels, we praise you, as in joyful celebration we acclaim:',
        },
        {
          titulo: 'Preface III of the Nativity of the Lord',
          subtitulo: 'The exchange in the Incarnation of the Word',
          texto:
            'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor through him the holy exchange that restores our life has shone forth today in splendor: when our frailty is assumed by your Word not only does human mortality receive unending honor but by this wondrous union we, too, are made eternal.\n\nAnd so, in company with the choirs of Angels, we praise you, and with joy we proclaim:',
        },
      ];
      return withPrefaces(
        {
          recommendedCanon: isOctave ? 'canon1' : 'canon3',
          plegariaSugerida: isOctave
            ? 'Eucharistic Prayer I (Roman Canon) or Eucharistic Prayer III'
            : 'Eucharistic Prayer III or II',
          notaPlegaria: isOctave
            ? 'Throughout the Octave of the Nativity, the proper Communicantes is said in the Roman Canon.'
            : 'One of the three Prefaces of the Nativity of the Lord is proclaimed.',
          communicantes: isOctave
            ? {
                titulo: 'Proper Communicantes (Octave of the Nativity)',
                texto:
                  'Celebrating the most sacred day on which blessed Mary the immaculate Virgin brought forth the Savior for this world, and in communion with those whose memory we venerate, especially the glorious ever-Virgin Mary, Mother of our God and Lord, Jesus Christ, and blessed Joseph, her Spouse, your blessed Apostles and Martyrs, Peter and Paul, Andrew... and all your Saints; we ask that through their merits and prayers, in all things we may be defended by your protecting help.',
              }
            : undefined,
          bendicionSolemne: {
            titulo: 'Solemn Blessing · Nativity of the Lord',
            invocaciones: [
              'May the God of infinite goodness, who by the Incarnation of his Son has driven darkness from the world and by that glorious Birth has illumined this most holy day, drive far from you the darkness of vice and illumine your hearts with the light of virtue.',
              'May God, who willed that the great joy of his Son’s saving Birth be announced to shepherds by the Angel, fill your minds with the gladness he gives and make you heralds of his Gospel.',
              'And may God, who by the Incarnation brought together the earthly and heavenly realm, fill you with the gift of his peace and favor and make you sharers with the Church in heaven.',
            ],
          },
        },
        optsEn,
        getWeekdayRotationIndex(day, optsEn.length, isSundayOrSolemnity)
      );
    }

    const optsEs: PrefaceOption[] = [
      {
        titulo: 'Prefacio I de Navidad',
        subtitulo: 'Cristo, luz verdadera',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque gracias al misterio de la Palabra hecha carne, la luz de tu gloria brilló ante nuestros ojos con nuevo resplandor, para que, conociendo a Dios visiblemente, por él seamos llevados al amor de lo invisible.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
      },
      {
        titulo: 'Prefacio II de Navidad',
        subtitulo: 'La restauración del universo por la Encarnación',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nPorque en el misterio santo que hoy celebramos, Cristo, el Señor, sin dejar la gloria del Padre, se hace presente entre nosotros de un modo nuevo: el que era invisible en su naturaleza se hace visible al asumir la nuestra; el que fue engendrado antes de todos los siglos comienza a existir en el tiempo, para asumir en sí mismo todo lo creado, reconstruir lo que estaba caído y llamar de nuevo al hombre descarriado al Reino de los cielos.\n\nPor eso, nosotros, llenos de alegría, te aclamamos con los ángeles, diciendo:',
      },
      {
        titulo: 'Prefacio III de Navidad',
        subtitulo: 'El maravilloso intercambio que nos salvó',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nEn quien hoy resplandece el admirable intercambio que nos salva: pues al revestirse tu Palabra de nuestra humana fragilidad, nuestra condición mortal alcanza una dignidad sin fin, y, por esta unión admirable, nosotros llegamos a ser eternos.\n\nPor eso, unidos a los coros angélicos, te alabamos llenos de alegría, diciendo:',
      },
    ];

    return withPrefaces(
      {
        recommendedCanon: isOctave ? 'canon1' : 'canon3',
        plegariaSugerida: isSundayOrSolemnity || isFeast
          ? 'Plegaria Eucarística I (Canon Romano) o Plegaria III'
          : 'Plegaria Eucarística II o III',
        notaPlegaria: isOctave
          ? 'Durante toda la Octava de Navidad se dice el «Reunidos en comunión» propio en el Canon Romano.'
          : 'Se emplea uno de los tres Prefacios propios de la Natividad del Señor.',
        communicantes: isOctave
          ? {
              titulo: 'Reunidos en comunión (propio de la Octava de Navidad)',
              texto:
                'Reunidos en comunión y celebrando el día santísimo en que María, la Virgen sin mancilla, dio a luz al Salvador del mundo, veneramos la memoria, ante todo, de la gloriosa siempre Virgen María, Madre de Jesucristo, nuestro Dios y Señor; la de su esposo, san José; la de los santos apóstoles y mártires Pedro y Pablo, Andrés, Santiago y Juan... y la de todos los santos; por sus méritos y oraciones concédenos en todo tu protección.',
            }
          : undefined,
        bendicionSolemne: {
          titulo: 'Bendición Solemne en el Tiempo de Navidad',
          invocaciones: [
            'El Dios de infinita bondad, que por la encarnación de su Hijo ha disipado las tinieblas del mundo y con su glorioso nacimiento ha iluminado este día santísimo, aparte de ustedes las tinieblas del pecado e ilumine sus corazones con la luz de las virtudes.',
            'Quien dispuso que un ángel anunciara a los pastores el gran gozo del nacimiento del Salvador, llene sus corazones de alegría y los haga mensajeros de su Evangelio.',
            'Y quien por la encarnación de su Hijo unió lo terreno con lo celestial, les conceda el don de su paz y de su amor, y los haga partícipes de la Iglesia del cielo.',
          ],
        },
      },
      optsEs,
      getWeekdayRotationIndex(day, optsEs.length, isSundayOrSolemnity)
    );
  }

  // 2. VIRGEN MARÍA (Prefacios I y II)
  if (
    titulo.includes('virgen') ||
    titulo.includes('maría') ||
    titulo.includes('mary') ||
    titulo.includes('guadalupe') ||
    prefHint.includes('virgen') ||
    prefHint.includes('maría')
  ) {
    if (lang === 'en') {
      const optsEn: PrefaceOption[] = [
        {
          titulo: 'Preface I of the Blessed Virgin Mary',
          subtitulo: 'The Motherhood of the Blessed Virgin Mary',
          texto:
            'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, and to praise, bless, and glorify your name on this celebration of the Blessed ever-Virgin Mary.\n\nFor by the overshadowing of the Holy Spirit she conceived your Only Begotten Son, and without losing the glory of virginity, brought forth into the world the eternal Light, Jesus Christ our Lord.\n\nThrough him the Angels praise your majesty, Dominions adore and Powers tremble before you. May our voices, we pray, join with theirs in humble praise, as we acclaim:',
        },
        {
          titulo: 'Preface II of the Blessed Virgin Mary',
          subtitulo: 'The Church praises God with the words of Mary',
          texto:
            'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, and to proclaim your greatness with due praise as we honor the Blessed Virgin Mary.\n\nReceiving your Word in her immaculate heart, she was found worthy to conceive him in her virgin’s womb and, giving birth to the Creator, she nurtured the beginnings of the Church. Standing beside the Cross, she received the testament of divine love and took to herself as sons and daughters all those who by the Death of Christ are born to heavenly life.\n\nAnd so, with all the Angels and Saints, we praise you, as without end we acclaim:',
        },
      ];
      return withPrefaces(
        {
          recommendedCanon: isSundayOrSolemnity ? 'canon1' : 'canon3',
          plegariaSugerida: isSundayOrSolemnity
            ? 'Eucharistic Prayer I (Roman Canon) or Eucharistic Prayer III'
            : 'Eucharistic Prayer III or II',
          notaPlegaria: 'On Marian Solemnities and Memorials, a Preface of the Blessed Virgin Mary is used.',
          bendicionSolemne: {
            titulo: 'Solemn Blessing · Blessed Virgin Mary',
            invocaciones: [
              'May God, who through the childbearing of the Blessed Virgin Mary willed in his great kindness to redeem the human race, be pleased to enrich you with his blessing.',
              'May you know always and everywhere the protection of her, through whom you have been found worthy to receive the author of life.',
              'May you, who have devoutly gathered on this day, carry away with you the gifts of spiritual joys and heavenly rewards.',
            ],
          },
        },
        optsEn,
        getWeekdayRotationIndex(day, optsEn.length, isSundayOrSolemnity)
      );
    }

    const optsEs: PrefaceOption[] = [
      {
        titulo: 'Prefacio I de la Santísima Virgen María',
        subtitulo: 'La maternidad de la santísima Virgen María',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, y alabar, bendecir y proclamar tu gloria en esta celebración de santa María, siempre Virgen.\n\nPorque ella concibió a tu Hijo único por obra del Espíritu Santo y, sin perder la gloria de su virginidad, derramó sobre el mundo la luz eterna, Jesucristo, Señor nuestro.\n\nPor él, los ángeles y los arcángeles, y todos los coros celestiales celebran tu gloria, unidos en común alegría. Permítenos asociarnos a sus voces cantando humildemente tu alabanza:',
      },
      {
        titulo: 'Prefacio II de la Santísima Virgen María',
        subtitulo: 'La Iglesia alaba a Dios con las palabras de María',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, y proclamarte grande en tu alabanza al conmemorar a la bienaventurada Virgen María.\n\nElla, al acoger tu Palabra en su corazón inmaculado, mereció concebirla en su seno virginal y, al dar a luz a su Creador, preparó el nacimiento de la Iglesia. Ella, al pie de la cruz, aceptó el testamento del amor divino y recibió como hijos a todos los hombres, nacidos a la vida celestial por la muerte de Cristo.\n\nPor eso, con todos los ángeles y los santos, te alabamos proclamando sin cesar:',
      },
    ];
    return withPrefaces(
      {
        recommendedCanon: isSundayOrSolemnity ? 'canon1' : 'canon3',
        plegariaSugerida: isSundayOrSolemnity
          ? 'Plegaria Eucarística I (Canon Romano) o Plegaria III'
          : 'Plegaria Eucarística III o II',
        notaPlegaria: 'En las celebraciones marianas se proclama un Prefacio de la Santísima Virgen María.',
        bendicionSolemne: {
          titulo: 'Bendición Solemne en fiestas de la Santísima Virgen María',
          invocaciones: [
            'Dios, que en su providencia amorosa quiso salvar al género humano por el fruto bendito del seno de la Virgen María, los colme de sus bendiciones.',
            'Que los acompañe siempre la protección de la Virgen, por quien han recibido al Autor de la vida.',
            'Y a todos ustedes, reunidos hoy con devoción, les conceda el Señor la alegría del espíritu y los bienes de la vida eterna.',
          ],
        },
      },
      optsEs,
      getWeekdayRotationIndex(day, optsEs.length, isSundayOrSolemnity)
    );
  }

  // 3. MÁRTIRES (Prefacios I y II)
  if (color.includes('rojo') && !tiempo.includes('pascua') && !tiempo.includes('semana santa')) {
    if (lang === 'en') {
      const optsEn: PrefaceOption[] = [
        {
          titulo: 'Preface I of Holy Martyrs',
          subtitulo: 'The sign and example of martyrdom',
          texto:
            'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor the blood of your blessed Martyrs, poured out like Christ’s to glorify your name, shows forth your marvelous works, by which in our weakness you perfect your power and on the feeble bestow strength to bear you witness, through Christ our Lord.\n\nAnd so, with the Powers of heaven, we worship you constantly on earth, and before your majesty without end we acclaim:',
        },
        {
          titulo: 'Preface II of Holy Martyrs',
          subtitulo: 'The wonders of martyrdom',
          texto:
            'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor you are glorified when your Saints are praised; their very sufferings are but wonders of your might; in your mercy you give ardor to their faith; to their endurance you grant firm resolve; and in their struggle the victory is yours, through Christ our Lord.\n\nTherefore, all creatures of heaven and earth sing a new song in adoration, and we, with all the host of Angels, cry out, and without end we acclaim:',
        },
      ];
      return withPrefaces(
        {
          recommendedCanon: isFeast ? 'canon3' : 'canon2',
          plegariaSugerida: isFeast ? 'Eucharistic Prayer III or I' : 'Eucharistic Prayer II or III',
          notaPlegaria: 'On feasts and memorials of Martyrs, a Preface of Holy Martyrs is proclaimed.',
        },
        optsEn,
        getWeekdayRotationIndex(day, optsEn.length, isSundayOrSolemnity)
      );
    }

    const optsEs: PrefaceOption[] = [
      {
        titulo: 'Prefacio I de los Santos Mártires',
        subtitulo: 'Signo y ejemplo del martirio',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque la sangre de los santos mártires, derramada como la de Cristo para confesar tu nombre, manifiesta las maravillas de tu poder; pues en su martirio, Señor, sacas fuerza de lo débil, haciendo de la fragilidad tu propio testimonio, por Cristo, Señor nuestro.\n\nPor eso, como los ángeles te cantan en el cielo, así nosotros en la tierra te aclamamos, diciendo sin cesar:',
      },
      {
        titulo: 'Prefacio II de los Santos Mártires',
        subtitulo: 'Maravillas del poder de Dios en el martirio',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque al alabar a tus santos mártires, te glorificamos a ti, ya que todo lo que concierne a su pasión es obra admirable de tu poder; tú, en tu bondad, les concedes el ardor de la fe, les otorgas la firmeza de la perseverancia y les das la victoria en el combate, por Cristo, Señor nuestro.\n\nPor eso, el cielo y la tierra te cantan un cántico nuevo, y nosotros, con todo el ejército de los ángeles, te aclamamos sin cesar:',
      },
    ];
    return withPrefaces(
      {
        recommendedCanon: isFeast ? 'canon3' : 'canon2',
        plegariaSugerida: isFeast ? 'Plegaria Eucarística III o I' : 'Plegaria Eucarística II o III',
        notaPlegaria: 'En las fiestas y memorias de mártires se emplea uno de los Prefacios de los Santos Mártires.',
      },
      optsEs,
      getWeekdayRotationIndex(day, optsEs.length, isSundayOrSolemnity)
    );
  }

  // 4. ADVIENTO (Prefacios I y II)
  if (tiempo.includes('adviento') || prefHint.includes('adviento')) {
    const dayNum = parseInt((day.fecha || '2026-12-01').split('-')[2] || '1', 10);
    const isSecondPart = dayNum >= 17 || prefHint.includes('ii');
    if (lang === 'en') {
      const optsEn: PrefaceOption[] = [
        {
          titulo: 'Preface I of Advent',
          subtitulo: 'The two comings of Christ',
          texto:
            'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor he assumed at his first coming the lowliness of human flesh, and so fulfilled the design you formed long ago, and opened for us the way to eternal salvation, that, when he comes again in glory and majesty and all is at last made manifest, we who watch for that day may inherit the great promise in which now we dare to hope.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
        },
        {
          titulo: 'Preface II of Advent',
          subtitulo: 'The twofold expectation of Christ',
          texto:
            'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor all the oracles of the prophets foretold him, the Virgin Mother longed for him with love beyond all telling, John the Baptist sang of his coming and proclaimed his presence when he came. It is by his gift that already we rejoice at the mystery of his Nativity, so that he may find us watchful in prayer and exultant in his praise.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
        },
      ];
      return withPrefaces(
        {
          recommendedCanon: isSundayOrSolemnity ? 'canon3' : 'canon2',
          plegariaSugerida: isSundayOrSolemnity ? 'Eucharistic Prayer III' : 'Eucharistic Prayer II',
          notaPlegaria: isSecondPart
            ? 'From December 17 to 24, Preface II of Advent is used.'
            : 'From the First Sunday of Advent to December 16, Preface I of Advent is used.',
        },
        optsEn,
        isSecondPart ? 1 : 0
      );
    }

    const optsEs: PrefaceOption[] = [
      {
        titulo: 'Prefacio I de Adviento',
        subtitulo: 'Las dos venidas de Cristo',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nQuien, al venir por vez primera en la humildad de nuestra carne, realizó el plan de redención trazado desde antiguo y nos abrió el camino de la salvación eterna; para que cuando venga de nuevo, en la majestad de su gloria, revelando así la plenitud de su obra, podamos recibir los bienes prometidos que ahora, en vigilante espera, confiamos alcanzar.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
      },
      {
        titulo: 'Prefacio II de Adviento',
        subtitulo: 'La doble espera de Cristo',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nA quien todos los profetas anunciaron, la Virgen esperó con inefable amor de madre, Juan el Bautista proclamó ya próximo y señaló después entre los hombres.\n\nÉl mismo nos concede ahora prepararnos con alegría al misterio de su nacimiento, para encontrarnos así, cuando llegue, velando en oración y cantando su alabanza.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
      },
    ];
    return withPrefaces(
      {
        recommendedCanon: isSundayOrSolemnity ? 'canon3' : 'canon2',
        plegariaSugerida: isSundayOrSolemnity ? 'Plegaria Eucarística III' : 'Plegaria Eucarística II',
        notaPlegaria: isSecondPart
          ? 'Del 17 al 24 de diciembre (Ferias Mayores de Adviento) se emplea el Prefacio II de Adviento.'
          : 'Desde el I Domingo de Adviento hasta el 16 de diciembre se emplea el Prefacio I de Adviento.',
      },
      optsEs,
      isSecondPart ? 1 : 0
    );
  }

  // 5. CUARESMA (Prefacios I–IV)
  if (tiempo.includes('cuaresma') || tiempo.includes('semana santa')) {
    if (lang === 'en') {
      const optsEn: PrefaceOption[] = [
        {
          titulo: 'Preface I of Lent',
          subtitulo: 'The spiritual meaning of Lent',
          texto:
            'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor by your gracious gift each year your faithful await the sacred paschal feasts with the joy of minds made pure, so that, more eagerly intent on prayer and on the works of charity, and participating in the mysteries by which they have been reborn, they may be led to the fullness of grace that you bestow on your sons and daughters.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
        },
        {
          titulo: 'Preface II of Lent',
          subtitulo: 'Spiritual penance',
          texto:
            'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor you have given your children a sacred time for the renewing and purifying of their hearts, that, freed from disordered affections, they may so deal with the things of this passing world as to hold rather to the things that eternally endure.\n\nAnd so, with all the Angels and Saints, we praise you, as without end we acclaim:',
        },
        {
          titulo: 'Preface III of Lent',
          subtitulo: 'The fruits of abstinence',
          texto:
            'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor you will that our self-denial should give you thanks, humble our sinful pride, contribute to the feeding of the poor, and so help us imitate you in your kindness.\n\nAnd so we glorify you with countless Angels, as with one voice of praise we acclaim:',
        },
        {
          titulo: 'Preface IV of Lent',
          subtitulo: 'The fruits of fasting',
          texto:
            'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor through bodily fasting you restrain our faults, raise up our minds, and bestow both virtue and its rewards, through Christ our Lord.\n\nThrough him the Angels praise your majesty, Dominions adore and Powers tremble before you. May our voices, we pray, join with theirs in humble praise, as we acclaim:',
        },
      ];
      return withPrefaces(
        {
          recommendedCanon: isSundayOrSolemnity ? 'canon3' : 'canon2',
          plegariaSugerida: isSundayOrSolemnity ? 'Eucharistic Prayer III or Reconciliation I' : 'Eucharistic Prayer II',
          notaPlegaria: 'During Lent, the Prefaces of Lent (I–IV) are proclaimed.',
        },
        optsEn,
        getWeekdayRotationIndex(day, optsEn.length, isSundayOrSolemnity)
      );
    }

    const optsEs: PrefaceOption[] = [
      {
        titulo: 'Prefacio I de Cuaresma',
        subtitulo: 'Sentido espiritual de la Cuaresma',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nPorque cada año concedes a tus hijos anhelar, con el gozo de habernos purificado, la solemnidad de la Pascua, para que, por medio de una vida más entregada a la oración y a la caridad fraterna, por la celebración de los misterios que nos dieron nueva vida, lleguemos a ser plenamente hijos tuyos.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
      },
      {
        titulo: 'Prefacio II de Cuaresma',
        subtitulo: 'La penitencia espiritual',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque has establecido este tiempo favorable para que tus hijos renueven la pureza de su corazón, y así, libres de afectos desordenados, vivan los acontecimientos de este mundo que pasa con la mirada fija en los bienes que permanecen para siempre.\n\nPor eso, con todos los ángeles y los santos, te alabamos proclamando sin cesar:',
      },
      {
        titulo: 'Prefacio III de Cuaresma',
        subtitulo: 'Los frutos de la abstinencia',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque quieres que con nuestras privaciones voluntarias te demos gracias, dobleguemos nuestro orgullo, compartamos el pan con los necesitados e imitemos así tu generosidad.\n\nPor eso, con la multitud de los ángeles, te glorificamos a una sola voz, diciendo:',
      },
      {
        titulo: 'Prefacio IV de Cuaresma',
        subtitulo: 'Los frutos del ayuno',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque con el ayuno corporal refrenas nuestras pasiones, elevas nuestro espíritu, nos das fuerza y recompensa, por Cristo, Señor nuestro.\n\nPor él, los ángeles alaban tu gloria, te adoran las dominaciones y tiemblan las potestades. Permítenos asociarnos a sus voces cantando humildemente tu alabanza:',
      },
    ];
    return withPrefaces(
      {
        recommendedCanon: isSundayOrSolemnity ? 'canon3' : 'canon2',
        plegariaSugerida: isSundayOrSolemnity ? 'Plegaria Eucarística III o de la Reconciliación I' : 'Plegaria Eucarística II',
        notaPlegaria: 'Durante la Cuaresma se emplean los Prefacios propios de Cuaresma (I–IV).',
      },
      optsEs,
      getWeekdayRotationIndex(day, optsEs.length, isSundayOrSolemnity)
    );
  }

  // 6. PASCUA (Prefacios I–V)
  if (tiempo.includes('pascua')) {
    if (lang === 'en') {
      const optsEn: PrefaceOption[] = [
        {
          titulo: 'Preface I of Easter',
          subtitulo: 'The Paschal Mystery',
          texto:
            'It is truly right and just, our duty and our salvation, at all times to acclaim you, O Lord, but in this time above all to laud you yet more gloriously, when Christ our Passover has been sacrificed.\n\nFor he is the true Lamb who has taken away the sins of the world; by dying he has destroyed our death, and by rising, restored our life.\n\nTherefore, overcome with paschal joy, every land, every people exults in your praise and even the heavenly Powers, with the angelic hosts, sing together the unending hymn of your glory, as they acclaim:',
        },
        {
          titulo: 'Preface II of Easter',
          subtitulo: 'New life in Christ',
          texto:
            'It is truly right and just, our duty and our salvation, at all times to acclaim you, O Lord, but in this time above all to laud you yet more gloriously, when Christ our Passover has been sacrificed.\n\nThrough him the children of light rise to eternal life and the halls of the heavenly Kingdom are thrown open to the faithful; for his Death is our ransom from death, and in his rising the life of all has risen.\n\nTherefore, overcome with paschal joy, every land, every people exults in your praise and even the heavenly Powers, with the angelic hosts, sing together the unending hymn of your glory, as they acclaim:',
        },
        {
          titulo: 'Preface III of Easter',
          subtitulo: 'Christ living and always interceding for us',
          texto:
            'It is truly right and just, our duty and our salvation, at all times to acclaim you, O Lord, but in this time above all to laud you yet more gloriously, when Christ our Passover has been sacrificed.\n\nHe never ceases to offer himself for us, but defends us and ever pleads our cause before you: he is the sacrificial Victim who dies no more, the Lamb, once slain, who lives forever.\n\nTherefore, overcome with paschal joy, every land, every people exults in your praise and even the heavenly Powers, with the angelic hosts, sing together the unending hymn of your glory, as they acclaim:',
        },
        {
          titulo: 'Preface IV of Easter',
          subtitulo: 'The restoration of the universe through the Paschal Mystery',
          texto:
            'It is truly right and just, our duty and our salvation, at all times to acclaim you, O Lord, but in this time above all to laud you yet more gloriously, when Christ our Passover has been sacrificed.\n\nFor, with the old order destroyed, a universe cast down is renewed, and integrity of life is restored to us in Christ.\n\nTherefore, overcome with paschal joy, every land, every people exults in your praise and even the heavenly Powers, with the angelic hosts, sing together the unending hymn of your glory, as they acclaim:',
        },
        {
          titulo: 'Preface V of Easter',
          subtitulo: 'Christ, Priest and Victim',
          texto:
            'It is truly right and just, our duty and our salvation, at all times to acclaim you, O Lord, but in this time above all to laud you yet more gloriously, when Christ our Passover has been sacrificed.\n\nBy the oblation of his Body, he brought the sacrifices of old to fulfillment in the reality of the Cross and, by commending himself to you for our salvation, showed himself the Priest, the Altar, and the Lamb of sacrifice.\n\nTherefore, overcome with paschal joy, every land, every people exults in your praise and even the heavenly Powers, with the angelic hosts, sing together the unending hymn of your glory, as they acclaim:',
        },
      ];
      return withPrefaces(
        {
          recommendedCanon: isSundayOrSolemnity ? 'canon1' : 'canon3',
          plegariaSugerida: isSundayOrSolemnity ? 'Eucharistic Prayer I (Roman Canon) or III' : 'Eucharistic Prayer III or II',
          notaPlegaria: 'During Easter Time, the five Prefaces of Easter (I–V) are proclaimed.',
        },
        optsEn,
        getWeekdayRotationIndex(day, optsEn.length, isSundayOrSolemnity)
      );
    }

    const optsEs: PrefaceOption[] = [
      {
        titulo: 'Prefacio I de Pascua',
        subtitulo: 'El misterio pascual',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación glorificarte siempre, Señor, pero más que nunca en este tiempo en que Cristo, nuestra Pascua, fue inmolado.\n\nPorque él es el verdadero Cordero que quitó el pecado del mundo; muriendo destruyó nuestra muerte, y resucitando restauró la vida.\n\nPor eso, con esta efusión del gozo pascual, el mundo entero desborda de alegría, y también los coros celestiales, los ángeles y los arcángeles, cantan sin cesar el himno de tu gloria:',
      },
      {
        titulo: 'Prefacio II de Pascua',
        subtitulo: 'La vida nueva en Cristo',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación glorificarte siempre, Señor, pero más que nunca en este tiempo en que Cristo, nuestra Pascua, fue inmolado.\n\nPor él, los hijos de la luz nacen a la vida eterna y se abren para los creyentes las puertas del Reino de los cielos; porque en su muerte fue redimida nuestra muerte y en su resurrección resucitó la vida de todos.\n\nPor eso, con esta efusión del gozo pascual, el mundo entero desborda de alegría, y también los coros celestiales, los ángeles y los arcángeles, cantan sin cesar el himno de tu gloria:',
      },
      {
        titulo: 'Prefacio III de Pascua',
        subtitulo: 'Cristo vivo intercede siempre por nosotros',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación glorificarte siempre, Señor, pero más que nunca en este tiempo en que Cristo, nuestra Pascua, fue inmolado.\n\nEl cual no cesa de ofrecerse por nosotros y de interceder por nuestra causa ante ti; inmolado ya no vuelve a morir, y sacrificado vive para siempre.\n\nPor eso, con esta efusión del gozo pascual, el mundo entero desborda de alegría, y también los coros celestiales, los ángeles y los arcángeles, cantan sin cesar el himno de tu gloria:',
      },
      {
        titulo: 'Prefacio IV de Pascua',
        subtitulo: 'La restauración del universo por el misterio pascual',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación glorificarte siempre, Señor, pero más que nunca en este tiempo en que Cristo, nuestra Pascua, fue inmolado.\n\nPorque destruida la antigua situación de pecado, se renueva todo lo que estaba caído y en Cristo se restablece la integridad de nuestra vida.\n\nPor eso, con esta efusión del gozo pascual, el mundo entero desborda de alegría, y también los coros celestiales, los ángeles y los arcángeles, cantan sin cesar el himno de tu gloria:',
      },
      {
        titulo: 'Prefacio V de Pascua',
        subtitulo: 'Cristo, sacerdote y víctima',
        texto:
          'En verdad es justo y necesario, es nuestro deber y salvación glorificarte siempre, Señor, pero más que nunca en este tiempo en que Cristo, nuestra Pascua, fue inmolado.\n\nEl cual, con la entrega de su cuerpo en la cruz, llevó a plenitud los sacrificios antiguos y, al ofrecerse a ti por nuestra salvación, quiso ser al mismo tiempo sacerdote, altar y cordero.\n\nPor eso, con esta efusión del gozo pascual, el mundo entero desborda de alegría, y también los coros celestiales, los ángeles y los arcángeles, cantan sin cesar el himno de tu gloria:',
      },
    ];
    return withPrefaces(
      {
        recommendedCanon: isSundayOrSolemnity ? 'canon1' : 'canon3',
        plegariaSugerida: isSundayOrSolemnity ? 'Plegaria Eucarística I (Canon Romano) o Plegaria III' : 'Plegaria Eucarística III o II',
        notaPlegaria: 'En el Tiempo Pascual se emplean los cinco Prefacios de Pascua (I–V).',
      },
      optsEs,
      getWeekdayRotationIndex(day, optsEs.length, isSundayOrSolemnity)
    );
  }

  // 7. TIEMPO ORDINARIO (Domingos I–IV / Comunes I–IV en ferias)
  if (lang === 'en') {
    const sundayOptsEn: PrefaceOption[] = [
      {
        titulo: 'Preface I of the Sundays in Ordinary Time',
        subtitulo: 'The Paschal Mystery and the People of God',
        texto:
          'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor through his Paschal Mystery, he accomplished the marvelous deed, by which he has freed us from the yoke of sin and death, summoning us to the glory of being now called a chosen race, a royal priesthood, a holy nation, a people for your own possession, to proclaim everywhere your mighty works, for you have called us out of darkness into your own wonderful light.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
      },
      {
        titulo: 'Preface II of the Sundays in Ordinary Time',
        subtitulo: 'The mystery of salvation',
        texto:
          'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor out of compassion for the waywardness that is ours, he humbled himself and was born of the Virgin; by the passion of the Cross he freed us from unending death, and by rising from the dead he gave us life eternal.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
      },
      {
        titulo: 'Preface III of the Sundays in Ordinary Time',
        subtitulo: 'The salvation of humanity by a human being',
        texto:
          'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor we know it belongs to your boundless glory, that you came to the aid of mortal beings with your divinity and even fashioned for us a remedy out of mortality itself, that the cause of our downfall might become the means of our salvation, through Christ our Lord.\n\nThrough him the host of Angels adores your majesty and rejoices in your presence forever. May our voices, we pray, join with theirs in one chorus of exultant praise, as we acclaim:',
      },
      {
        titulo: 'Preface IV of the Sundays in Ordinary Time',
        subtitulo: 'The history of salvation',
        texto:
          'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor by his birth he brought renewal to humanity’s fallen state, and by his suffering, canceled out our sins; by his rising from the dead he has opened the way to eternal life, and by ascending to you, O Father, he has unlocked the gates of heaven.\n\nAnd so, with the company of Angels and Saints, we sing the hymn of your praise, as without end we acclaim:',
      },
    ];
    const commonOptsEn: PrefaceOption[] = [
      {
        titulo: 'Common Preface I',
        subtitulo: 'Restoration of all things in Christ',
        texto:
          'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nIn him you have been pleased to renew all things, giving us all a share in his fullness. For though he was in the form of God, he emptied himself and by the blood of his Cross brought peace to all creation.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
      },
      {
        titulo: 'Common Preface II',
        subtitulo: 'Salvation through Christ',
        texto:
          'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Father most holy, through your beloved Son, Jesus Christ, your Word through whom you made all things, whom you sent as our Savior and Redeemer, incarnate by the Holy Spirit and born of the Virgin.\n\nFulfilling your will and gaining for you a holy people, he stretched out his hands as he endured his Passion, so as to break the bonds of death and manifest the resurrection.\n\nAnd so, with the Angels and all the Saints we declare your glory, as with one voice we acclaim:',
      },
      {
        titulo: 'Common Preface III',
        subtitulo: 'Praise to God for the creation and regeneration of humanity',
        texto:
          'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nIn you we live and move and have our being, and while in this body we not only experience the daily effects of your care, but even now possess the pledge of life eternal. For, having received the first fruits of the Spirit, through whom you raised up Jesus from the dead, we hope for an everlasting share in the Paschal Mystery.\n\nAnd so, with all the Angels, we praise you, as in joyful celebration we acclaim:',
      },
      {
        titulo: 'Common Preface IV',
        subtitulo: 'Praise, the gift of God',
        texto:
          'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor, although you have no need of our praise, yet our thanksgiving is itself your gift, since our praises add nothing to your greatness but profit us for salvation, through Christ our Lord.\n\nAnd so, in company with the choirs of Angels, we praise you, and with joy we proclaim:',
      },
    ];
    const optsEn = isSundayOrSolemnity ? sundayOptsEn : commonOptsEn;
    return withPrefaces(
      {
        recommendedCanon: isSundayOrSolemnity ? 'canon3' : 'canon2',
        plegariaSugerida: isSundayOrSolemnity ? 'Eucharistic Prayer III' : 'Eucharistic Prayer II',
        notaPlegaria: isSundayOrSolemnity
          ? 'On Sundays in Ordinary Time, one of the Prefaces of Sundays in Ordinary Time is proclaimed.'
          : 'On weekdays in Ordinary Time, a Common Preface is used.',
      },
      optsEn,
      getWeekdayRotationIndex(day, optsEn.length, isSundayOrSolemnity)
    );
  }

  const sundayOptsEs: PrefaceOption[] = [
    {
      titulo: 'Prefacio I de los Domingos del Tiempo Ordinario',
      subtitulo: 'El misterio pascual y el Pueblo de Dios',
      texto:
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nQuien, por su misterio pascual, realizó la obra maravillosa de llamarnos de las tinieblas a su luz admirable, y de la esclavitud del pecado y de la muerte a la gloria de ser llamados linaje escogido, sacerdocio real, nación consagrada, pueblo de tu propiedad, para que, en todo lugar, anunciemos tus maravillas.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    },
    {
      titulo: 'Prefacio II de los Domingos del Tiempo Ordinario',
      subtitulo: 'El misterio de la salvación',
      texto:
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nQuien, compadecido del extravío de los hombres, quiso nacer de la Virgen; sufriendo la cruz nos libró de muerte eterna, y resucitando de entre los muertos nos dio vida eterna.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    },
    {
      titulo: 'Prefacio III de los Domingos del Tiempo Ordinario',
      subtitulo: 'La salvación del hombre por un hombre',
      texto:
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nReconocemos como obra de tu poder admirable no sólo haber socorrido nuestra debilidad con tu fuerza divina, sino también haber previsto el remedio en la misma naturaleza mortal, y así, con lo que fue la causa de nuestra ruina, con eso mismo nos diste la salvación, por Cristo, Señor nuestro.\n\nPor él, los ángeles cantan con júbilo eterno y nosotros nos unimos a sus voces cantando humildemente tu alabanza:',
    },
    {
      titulo: 'Prefacio IV de los Domingos del Tiempo Ordinario',
      subtitulo: 'Historia de la salvación',
      texto:
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nQuien, con su nacimiento, renovó la vieja condición humana; con su pasión, destruyó nuestro pecado; con su resurrección de entre los muertos, nos aseguró el acceso a la vida eterna; y, con su ascensión a ti, Padre, nos abrió las puertas del cielo.\n\nPor eso, unidos a los ángeles y a los santos, cantamos el himno de tu alabanza, diciendo sin cesar:',
    },
  ];
  const commonOptsEs: PrefaceOption[] = [
    {
      titulo: 'Prefacio Común I',
      subtitulo: 'Restauración de todas las cosas en Cristo',
      texto:
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nEn quien quisiste recapitular todas las cosas y nos hiciste partícipes de su plenitud. Él, siendo de condición divina, se anonadó a sí mismo y, por la sangre de su cruz, puso en paz todas las cosas.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    },
    {
      titulo: 'Prefacio Común II',
      subtitulo: 'La salvación por Cristo',
      texto:
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Padre santo, por Jesucristo, tu Hijo amado. Por él, que es tu Palabra, hiciste todas las cosas; tú nos lo enviaste para que, hecho hombre por obra del Espíritu Santo y nacido de María, la Virgen, fuera nuestro Salvador y Redentor.\n\nÉl, en cumplimiento de tu voluntad, para destruir la muerte y manifestar la resurrección, extendió sus brazos en la cruz, y así adquirió para ti un pueblo santo.\n\nPor eso, con los ángeles y los santos, proclamamos tu gloria, diciendo a una sola voz:',
    },
    {
      titulo: 'Prefacio Común III',
      subtitulo: 'Alabanza a Dios por la creación y regeneración del hombre',
      texto:
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nEn ti vivimos, nos movemos y existimos; y todavía peregrinos en este mundo, no sólo experimentamos las pruebas cotidianas de tu amor, sino que poseemos ya en prenda la vida futura. Pues al tener las primicias del Espíritu, por el cual resucitaste a Jesús de entre los muertos, esperamos disfrutar eternamente del misterio pascual.\n\nPor eso, te alabamos con todos los ángeles y, llenos de alegría, te aclamamos diciendo:',
    },
    {
      titulo: 'Prefacio Común IV',
      subtitulo: 'La alabanza, don de Dios',
      texto:
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPues aunque no necesitas de nuestra alabanza, es don tuyo que seamos agradecidos; y aunque nuestras bendiciones no aumentan tu gloria, nos aprovechan para nuestra salvación, por Cristo, Señor nuestro.\n\nPor eso, unidos a los ángeles, te aclamamos llenos de alegría:',
    },
  ];
  const optsEs = isSundayOrSolemnity ? sundayOptsEs : commonOptsEs;

  return withPrefaces(
    {
      recommendedCanon: isSundayOrSolemnity ? 'canon3' : 'canon2',
      plegariaSugerida: isSundayOrSolemnity ? 'Plegaria Eucarística III' : 'Plegaria Eucarística II',
      notaPlegaria: isSundayOrSolemnity
        ? 'En los domingos del Tiempo Ordinario se proclama uno de los Prefacios dominicales.'
        : 'En las ferias del Tiempo Ordinario se emplea uno de los Prefacios comunes.',
    },
    optsEs,
    getWeekdayRotationIndex(day, optsEs.length, isSundayOrSolemnity)
  );
}
