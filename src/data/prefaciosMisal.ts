import { LiturgicalDay } from '../types/liturgia';
import { CanonKey } from './plegariasEucaristicas';

export interface ProperEucharisticGuidance {
  recommendedCanon: CanonKey;
  plegariaSugerida: string;
  notaPlegaria: string;
  prefacioTitulo: string;
  prefacioSubtitulo: string;
  prefacioTexto: string;
  communicantes?: {
    titulo: string;
    texto: string;
  };
  bendicionSolemne?: {
    titulo: string;
    invocaciones: string[];
  };
}

/**
 * Devuelve el Prefacio propio completo, el «Reunidos en comunión» propio (si aplica),
 * la Plegaria Eucarística recomendada y la Bendición Solemne del tiempo litúrgico,
 * en Español (Misal Romano México · CEM) o Inglés (Roman Missal · USCCB).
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

  const customPrefTextEs =
    lang === 'es' && day.prefacio?.texto && day.prefacio.texto.length > 140
      ? day.prefacio.texto
      : null;

  // 1. OCTAVA DE NAVIDAD Y TIEMPO DE NAVIDAD (incl. Sagrada Familia, Natividad, Epifanía)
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
      return {
        recommendedCanon: isOctave ? 'canon1' : 'canon3',
        plegariaSugerida: isOctave
          ? 'Eucharistic Prayer I (Roman Canon) or Eucharistic Prayer III'
          : 'Eucharistic Prayer III or II',
        notaPlegaria: isOctave
          ? 'Throughout the Octave of the Nativity, the proper Communicantes is said in the Roman Canon.'
          : 'One of the Prefaces of the Nativity of the Lord is proclaimed.',
        prefacioTitulo: 'Preface I of the Nativity of the Lord',
        prefacioSubtitulo: 'Christ the Light',
        prefacioTexto:
          'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor in the mystery of the Word made flesh a new light of your glory has shone upon the eyes of our mind, so that, as we recognize in him God made visible, we may be caught up through him in love of things invisible.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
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
      };
    }

    return {
      recommendedCanon: isOctave ? 'canon1' : 'canon3',
      plegariaSugerida: isSundayOrSolemnity || isFeast
        ? 'Plegaria Eucarística I (Canon Romano) o Plegaria III'
        : 'Plegaria Eucarística II o III',
      notaPlegaria: isOctave
        ? 'Durante toda la Octava de Navidad se dice el «Reunidos en comunión» propio en el Canon Romano.'
        : 'Se emplea uno de los Prefacios propios de la Natividad del Señor.',
      prefacioTitulo: day.prefacio?.titulo || 'Prefacio I de Navidad',
      prefacioSubtitulo: 'Cristo, luz verdadera',
      prefacioTexto:
        customPrefTextEs ||
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque gracias al misterio de la Palabra hecha carne, la luz de tu gloria brilló ante nuestros ojos con nuevo resplandor, para que, conociendo a Dios visiblemente, por él seamos llevados al amor de lo invisible.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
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
    };
  }

  // 2. VIRGEN MARÍA
  if (
    titulo.includes('virgen') ||
    titulo.includes('maría') ||
    titulo.includes('mary') ||
    titulo.includes('guadalupe') ||
    prefHint.includes('virgen') ||
    prefHint.includes('maría')
  ) {
    if (lang === 'en') {
      return {
        recommendedCanon: isSundayOrSolemnity ? 'canon1' : 'canon3',
        plegariaSugerida: isSundayOrSolemnity
          ? 'Eucharistic Prayer I (Roman Canon) or Eucharistic Prayer III'
          : 'Eucharistic Prayer III or II',
        notaPlegaria: 'On Marian Solemnities and Memorials, a Preface of the Blessed Virgin Mary is used.',
        prefacioTitulo: 'Preface I of the Blessed Virgin Mary',
        prefacioSubtitulo: 'The Motherhood of the Blessed Virgin Mary',
        prefacioTexto:
          'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, and to praise, bless, and glorify your name on this celebration of the Blessed ever-Virgin Mary.\n\nFor by the overshadowing of the Holy Spirit she conceived your Only Begotten Son, and without losing the glory of virginity, brought forth into the world the eternal Light, Jesus Christ our Lord.\n\nThrough him the Angels praise your majesty, Dominions adore and Powers tremble before you. May our voices, we pray, join with theirs in humble praise, as we acclaim:',
        bendicionSolemne: {
          titulo: 'Solemn Blessing · Blessed Virgin Mary',
          invocaciones: [
            'May God, who through the childbearing of the Blessed Virgin Mary willed in his great kindness to redeem the human race, be pleased to enrich you with his blessing.',
            'May you know always and everywhere the protection of her, through whom you have been found worthy to receive the author of life.',
            'May you, who have devoutly gathered on this day, carry away with you the gifts of spiritual joys and heavenly rewards.',
          ],
        },
      };
    }

    return {
      recommendedCanon: isSundayOrSolemnity ? 'canon1' : 'canon3',
      plegariaSugerida: isSundayOrSolemnity
        ? 'Plegaria Eucarística I (Canon Romano) o Plegaria III'
        : 'Plegaria Eucarística III o II',
      notaPlegaria: 'En las celebraciones marianas se proclama el Prefacio propio de la Santísima Virgen María.',
      prefacioTitulo: day.prefacio?.titulo || 'Prefacio I de la Santísima Virgen María',
      prefacioSubtitulo: 'La maternidad de la santísima Virgen María',
      prefacioTexto:
        customPrefTextEs ||
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, y alabar, bendecir y proclamar tu gloria en esta celebración de santa María, siempre Virgen.\n\nPorque ella concibió a tu Hijo único por obra del Espíritu Santo y, sin perder la gloria de su virginidad, derramó sobre el mundo la luz eterna, Jesucristo, Señor nuestro.\n\nPor él, los ángeles y los arcángeles, y todos los coros celestiales celebran tu gloria, unidos en común alegría. Permítenos asociarnos a sus voces cantando humildemente tu alabanza:',
      bendicionSolemne: {
        titulo: 'Bendición Solemne en fiestas de la Santísima Virgen María',
        invocaciones: [
          'Dios, que en su providencia amorosa quiso salvar al género humano por el fruto bendito del seno de la Virgen María, los colme de sus bendiciones.',
          'Que los acompañe siempre la protección de la Virgen, por quien han recibido al Autor de la vida.',
          'Y a todos ustedes, reunidos hoy con devoción, les conceda el Señor la alegría del espíritu y los bienes de la vida eterna.',
        ],
      },
    };
  }

  // 3. MÁRTIRES
  if (color.includes('rojo') && !tiempo.includes('pascua') && !tiempo.includes('semana santa')) {
    if (lang === 'en') {
      return {
        recommendedCanon: isFeast ? 'canon3' : 'canon2',
        plegariaSugerida: isFeast ? 'Eucharistic Prayer III or I' : 'Eucharistic Prayer II or III',
        notaPlegaria: 'On feasts and memorials of Martyrs, the Preface of Holy Martyrs is proclaimed.',
        prefacioTitulo: 'Preface I of Holy Martyrs',
        prefacioSubtitulo: 'The sign and example of martyrdom',
        prefacioTexto:
          'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor the blood of your blessed Martyrs, poured out like Christ’s to glorify your name, shows forth your marvelous works, by which in our weakness you perfect your power and on the feeble bestow strength to bear you witness, through Christ our Lord.\n\nAnd so, with the Powers of heaven, we worship you constantly on earth, and before your majesty without end we acclaim:',
      };
    }

    return {
      recommendedCanon: isFeast ? 'canon3' : 'canon2',
      plegariaSugerida: isFeast ? 'Plegaria Eucarística III o I' : 'Plegaria Eucarística II o III',
      notaPlegaria: 'En las fiestas y memorias de mártires se emplea el Prefacio de los Santos Mártires.',
      prefacioTitulo: day.prefacio?.titulo || 'Prefacio I de los Santos Mártires',
      prefacioSubtitulo: 'Signo y ejemplo del martirio',
      prefacioTexto:
        customPrefTextEs ||
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque la sangre de los santos mártires, derramada como la de Cristo para confesar tu nombre, manifiesta las maravillas de tu poder; pues en su martirio, Señor, sacas fuerza de lo débil, haciendo de la fragilidad tu propio testimonio, por Cristo, Señor nuestro.\n\nPor eso, como los ángeles te cantan en el cielo, así nosotros en la tierra te aclamamos, diciendo sin cesar:',
    };
  }

  // 4. ADVIENTO
  if (tiempo.includes('adviento') || prefHint.includes('adviento')) {
    const dayNum = parseInt((day.fecha || '2026-12-01').split('-')[2] || '1', 10);
    const isSecondPart = dayNum >= 17 || prefHint.includes('ii');
    if (lang === 'en') {
      return {
        recommendedCanon: isSundayOrSolemnity ? 'canon3' : 'canon2',
        plegariaSugerida: isSundayOrSolemnity ? 'Eucharistic Prayer III' : 'Eucharistic Prayer II',
        notaPlegaria: isSecondPart
          ? 'From December 17 to 24, Preface II of Advent is used.'
          : 'From the First Sunday of Advent to December 16, Preface I of Advent is used.',
        prefacioTitulo: isSecondPart ? 'Preface II of Advent' : 'Preface I of Advent',
        prefacioSubtitulo: isSecondPart ? 'The twofold expectation of Christ' : 'The two comings of Christ',
        prefacioTexto: isSecondPart
          ? 'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor all the oracles of the prophets foretold him, the Virgin Mother longed for him with love beyond all telling, John the Baptist sang of his coming and proclaimed his presence when he came. It is by his gift that already we rejoice at the mystery of his Nativity, so that he may find us watchful in prayer and exultant in his praise.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:'
          : 'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor he assumed at his first coming the lowliness of human flesh, and so fulfilled the design you formed long ago, and opened for us the way to eternal salvation, that, when he comes again in glory and majesty and all is at last made manifest, we who watch for that day may inherit the great promise in which now we dare to hope.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
      };
    }

    return {
      recommendedCanon: isSundayOrSolemnity ? 'canon3' : 'canon2',
      plegariaSugerida: isSundayOrSolemnity ? 'Plegaria Eucarística III' : 'Plegaria Eucarística II',
      notaPlegaria: isSecondPart
        ? 'Del 17 al 24 de diciembre (Ferias Mayores de Adviento) se emplea el Prefacio II de Adviento.'
        : 'Desde el I Domingo de Adviento hasta el 16 de diciembre se emplea el Prefacio I de Adviento.',
      prefacioTitulo: day.prefacio?.titulo || (isSecondPart ? 'Prefacio II de Adviento' : 'Prefacio I de Adviento'),
      prefacioSubtitulo: isSecondPart ? 'La doble espera de Cristo' : 'Las dos venidas de Cristo',
      prefacioTexto:
        customPrefTextEs ||
        (isSecondPart
          ? 'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nA quien todos los profetas anunciaron, la Virgen esperó con inefable amor de madre, Juan el Bautista proclamó ya próximo y señaló después entre los hombres.\n\nÉl mismo nos concede ahora prepararnos con alegría al misterio de su nacimiento, para encontrarnos así, cuando llegue, velando en oración y cantando su alabanza.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:'
          : 'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nQuien, al venir por vez primera en la humildad de nuestra carne, realizó el plan de redención trazado desde antiguo y nos abrió el camino de la salvación eterna; para que cuando venga de nuevo, en la majestad de su gloria, revelando así la plenitud de su obra, podamos recibir los bienes prometidos que ahora, en vigilante espera, confiamos alcanzar.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:'),
    };
  }

  // 5. CUARESMA
  if (tiempo.includes('cuaresma') || tiempo.includes('semana santa')) {
    if (lang === 'en') {
      return {
        recommendedCanon: isSundayOrSolemnity ? 'canon3' : 'canon2',
        plegariaSugerida: isSundayOrSolemnity ? 'Eucharistic Prayer III or Reconciliation I' : 'Eucharistic Prayer II',
        notaPlegaria: 'During Lent, the Prefaces of Lent are proclaimed.',
        prefacioTitulo: 'Preface I of Lent',
        prefacioSubtitulo: 'The spiritual meaning of Lent',
        prefacioTexto:
          'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor by your gracious gift each year your faithful await the sacred paschal feasts with the joy of minds made pure, so that, more eagerly intent on prayer and on the works of charity, and participating in the mysteries by which they have been reborn, they may be led to the fullness of grace that you bestow on your sons and daughters.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
      };
    }
    return {
      recommendedCanon: isSundayOrSolemnity ? 'canon3' : 'canon2',
      plegariaSugerida: isSundayOrSolemnity ? 'Plegaria Eucarística III o de la Reconciliación I' : 'Plegaria Eucarística II',
      notaPlegaria: 'Durante la Cuaresma se emplean los Prefacios propios de Cuaresma.',
      prefacioTitulo: day.prefacio?.titulo || 'Prefacio I de Cuaresma',
      prefacioSubtitulo: 'Sentido espiritual de la Cuaresma',
      prefacioTexto:
        customPrefTextEs ||
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nPorque cada año concedes a tus hijos anhelar, con el gozo de habernos purificado, la solemnidad de la Pascua, para que, por medio de una vida más entregada a la oración y a la caridad fraterna, por la celebración de los misterios que nos dieron nueva vida, lleguemos a ser plenamente hijos tuyos.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    };
  }

  // 6. PASCUA
  if (tiempo.includes('pascua')) {
    if (lang === 'en') {
      return {
        recommendedCanon: isSundayOrSolemnity ? 'canon1' : 'canon3',
        plegariaSugerida: isSundayOrSolemnity ? 'Eucharistic Prayer I (Roman Canon) or III' : 'Eucharistic Prayer III or II',
        notaPlegaria: 'During Easter Time, the Prefaces of Easter are proclaimed.',
        prefacioTitulo: 'Preface I of Easter',
        prefacioSubtitulo: 'The Paschal Mystery',
        prefacioTexto:
          'It is truly right and just, our duty and our salvation, at all times to acclaim you, O Lord, but in this time above all to laud you yet more gloriously, when Christ our Passover has been sacrificed.\n\nFor he is the true Lamb who has taken away the sins of the world; by dying he has destroyed our death, and by rising, restored our life.\n\nTherefore, overcome with paschal joy, every land, every people exults in your praise and even the heavenly Powers, with the angelic hosts, sing together the unending hymn of your glory, as they acclaim:',
      };
    }
    return {
      recommendedCanon: isSundayOrSolemnity ? 'canon1' : 'canon3',
      plegariaSugerida: isSundayOrSolemnity ? 'Plegaria Eucarística I (Canon Romano) o Plegaria III' : 'Plegaria Eucarística III o II',
      notaPlegaria: 'En el Tiempo Pascual se emplean los Prefacios de Pascua.',
      prefacioTitulo: day.prefacio?.titulo || 'Prefacio I de Pascua',
      prefacioSubtitulo: 'El misterio pascual',
      prefacioTexto:
        customPrefTextEs ||
        'En verdad es justo y necesario, es nuestro deber y salvación glorificarte siempre, Señor, pero más que nunca en este tiempo en que Cristo, nuestra Pascua, fue inmolado.\n\nPorque él es el verdadero Cordero que quitó el pecado del mundo; muriendo destruyó nuestra muerte, y resucitando restauró la vida.\n\nPor eso, con esta efusión del gozo pascual, el mundo entero desborda de alegría, y también los coros celestiales, los ángeles y los arcángeles, cantan sin cesar el himno de tu gloria:',
    };
  }

  // 7. TIEMPO ORDINARIO
  if (lang === 'en') {
    return {
      recommendedCanon: isSundayOrSolemnity ? 'canon3' : 'canon2',
      plegariaSugerida: isSundayOrSolemnity ? 'Eucharistic Prayer III' : 'Eucharistic Prayer II',
      notaPlegaria: isSundayOrSolemnity
        ? 'On Sundays in Ordinary Time, one of the Prefaces of Sundays in Ordinary Time is proclaimed.'
        : 'On weekdays in Ordinary Time, a Common Preface is used.',
      prefacioTitulo: isSundayOrSolemnity ? 'Preface I of the Sundays in Ordinary Time' : 'Common Preface IV',
      prefacioSubtitulo: isSundayOrSolemnity ? 'The Paschal Mystery and the People of God' : 'Praise, the gift of God',
      prefacioTexto: isSundayOrSolemnity
        ? 'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor through his Paschal Mystery, he accomplished the marvelous deed, by which he has freed us from the yoke of sin and death, summoning us to the glory of being now called a chosen race, a royal priesthood, a holy nation, a people for your own possession, to proclaim everywhere your mighty works, for you have called us out of darkness into your own wonderful light.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:'
        : 'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor, although you have no need of our praise, yet our thanksgiving is itself your gift, since our praises add nothing to your greatness but profit us for salvation, through Christ our Lord.\n\nAnd so, in company with the choirs of Angels, we praise you, and with joy we proclaim:',
    };
  }

  return {
    recommendedCanon: isSundayOrSolemnity ? 'canon3' : 'canon2',
    plegariaSugerida: isSundayOrSolemnity ? 'Plegaria Eucarística III' : 'Plegaria Eucarística II',
    notaPlegaria: isSundayOrSolemnity
      ? 'En los domingos del Tiempo Ordinario se proclama uno de los ocho Prefacios dominicales.'
      : 'En las ferias del Tiempo Ordinario se emplea uno de los Prefacios comunes.',
    prefacioTitulo:
      day.prefacio?.titulo ||
      (isSundayOrSolemnity ? 'Prefacio I de los Domingos del Tiempo Ordinario' : 'Prefacio Común IV'),
    prefacioSubtitulo: isSundayOrSolemnity
      ? 'El misterio pascual y el Pueblo de Dios'
      : 'La alabanza, don de Dios',
    prefacioTexto:
      customPrefTextEs ||
      (isSundayOrSolemnity
        ? 'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nQuien, por su misterio pascual, realizó la obra maravillosa de llamarnos de las tinieblas a su luz admirable, y de la esclavitud del pecado y de la muerte a la gloria de ser llamados linaje escogido, sacerdocio real, nación consagrada, pueblo de tu propiedad, para que, en todo lugar, anunciemos tus maravillas.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:'
        : 'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPues aunque no necesitas de nuestra alabanza, es don tuyo que seamos agradecidos; y aunque nuestras bendiciones no aumentan tu gloria, nos aprovechan para nuestra salvación, por Cristo, Señor nuestro.\n\nPor eso, unidos a los ángeles, te aclamamos llenos de alegría:'),
  };
}
