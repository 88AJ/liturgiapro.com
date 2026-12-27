import { LiturgicalDay } from '../types/liturgia';
import { getProperEucharisticGuidance } from './prefaciosMisal';

export interface SolemnEligibility {
  allowed: boolean;
  tier: 'solemnidad' | 'fiesta' | 'domingo' | 'octava' | 'vigilia' | 'feria';
  badgeEs: string;
  badgeEn: string;
  reasonEs: string;
  reasonEn: string;
}

export interface SolemnTrope {
  invocacion: string;
  respuesta: string;
}

export interface SolemnSubsidyContent {
  notaLiturgica: string;
  monicionEntrada: string;
  saludoSolemne: string;
  introduccionPenitencial: string;
  troposPenitenciales: SolemnTrope[];
  calendaNavidad?: {
    titulo: string;
    subtitulo: string;
    rubrica: string;
    parrafos: string[];
    rubricaFinal: string;
  };
  monicionPrimeraLectura: string;
  monicionSegundaLectura: string;
  monicionEvangelio: string;
  monicionCredo: string;
  oracionFieles: {
    introduccion: string;
    respuesta: string;
    peticiones: string[];
    conclusion: string;
  };
  monicionOfertorio: string;
  introPadreNuestro: string;
  monicionComunion: string;
  ritoPropioPostComunion?: {
    titulo: string;
    rubricaIntro: string;
    monicion: string;
    rubricaOracion: string;
    oracion: string;
    rubricaFinal: string;
  };
  monicionDespedida: string;
  bendicionSolemne: {
    titulo: string;
    invocaciones: string[];
  };
  despedida: {
    priest: string;
    assembly: string;
  };
}

const SOLEMN_FIXED_MMDD = new Set([
  '01-01', // Santa María, Madre de Dios
  '01-06', // Epifanía del Señor
  '02-02', // Presentación del Señor
  '03-19', // San José
  '03-25', // Anunciación del Señor
  '06-24', // Natividad de San Juan Bautista
  '06-29', // San Pedro y San Pablo
  '08-06', // Transfiguración del Señor
  '08-15', // Asunción de la Virgen María
  '09-14', // Exaltación de la Santa Cruz
  '11-01', // Todos los Santos
  '12-08', // Inmaculada Concepción
  '12-12', // Santa María de Guadalupe
  '12-24', // Vigilia de la Natividad del Señor
  '12-25', // Natividad del Señor
  '12-26', // San Esteban (Fiesta · Octava)
  '12-27', // San Juan / Sagrada Familia (Fiesta · Octava)
  '12-28', // Santos Inocentes (Fiesta · Octava)
  '12-29', // V Día de la Octava de Navidad
  '12-30', // VI Día de la Octava de Navidad
  '12-31', // VII Día de la Octava de Navidad / Víspera de Año Nuevo
]);

/**
 * Determina según la IGMR y las Normas Universales del Año Litúrgico si la celebración
 * admite Subsidio Litúrgico Solemne (Solemnidades, Fiestas, Domingos, Octavas y Vigilias).
 */
export function isSolemnityAllowedForDay(day: LiturgicalDay): SolemnEligibility {
  const grado = (day.grado || '').toLowerCase();
  const tiempo = (day.tiempo_liturgico || '').toLowerCase();
  const titulo = (day.titulo_celebracion || day.celebracion || '').toLowerCase();
  const fecha = day.fecha || '';
  const mmdd = fecha.length >= 10 ? fecha.slice(5, 10) : '';

  let isSundayDate = (day.dia_semana || '').toLowerCase().includes('domingo');
  if (!isSundayDate && fecha.length >= 10) {
    const [y, m, d] = fecha.split('-').map(Number);
    if (y && m && d) {
      isSundayDate = new Date(y, m - 1, d).getDay() === 0;
    }
  }

  if (grado.includes('solemnidad') || titulo.includes('natividad del señor') || mmdd === '12-25' || mmdd === '01-01') {
    return {
      allowed: true,
      tier: 'solemnidad',
      badgeEs: 'Solemnidad · Misa Solemne',
      badgeEn: 'Solemnity · Solemn Mass',
      reasonEs: 'La liturgia prescribe celebración solemne con Gloria, Credo y Bendición Solemne.',
      reasonEn: 'The liturgy prescribes a solemn celebration with Gloria, Creed, and Solemn Blessing.',
    };
  }

  if (mmdd === '12-24' || grado.includes('vigilia') || titulo.includes('vigilia')) {
    return {
      allowed: true,
      tier: 'vigilia',
      badgeEs: 'Misa Vespertina de la Vigilia',
      badgeEn: 'Solemn Vigil Mass',
      reasonEs: 'Vigilia solemne habilitada con ritos propios, incensación y Bendición Solemne.',
      reasonEn: 'Solemn Vigil Mass enabled with proper rites, incensation, and Solemn Blessing.',
    };
  }

  if (grado.includes('fiesta')) {
    return {
      allowed: true,
      tier: 'fiesta',
      badgeEs: 'Fiesta · Subsidio Solemne',
      badgeEn: 'Feast · Solemn Subsidy',
      reasonEs: 'Fiesta del Señor o de los Santos: admite subsidio solemne con Gloria y rito festivo.',
      reasonEn: 'Feast of the Lord or the Saints: solemn liturgical subsidy enabled.',
    };
  }

  if (isSundayDate || grado.includes('domingo')) {
    return {
      allowed: true,
      tier: 'domingo',
      badgeEs: 'Domingo · Día del Señor',
      badgeEn: 'Sunday · Day of the Lord',
      reasonEs: 'Celebración dominical: admite subsidio solemne completo con Credo y Bendición Solemne.',
      reasonEn: 'Sunday celebration: full solemn subsidy enabled with Creed and Solemn Blessing.',
    };
  }

  if (
    tiempo.includes('octava') ||
    tiempo.includes('semana santa') ||
    tiempo.includes('triduo') ||
    titulo.includes('octava') ||
    SOLEMN_FIXED_MMDD.has(mmdd)
  ) {
    return {
      allowed: true,
      tier: 'octava',
      badgeEs: 'Octava / Día Solemne',
      badgeEn: 'Octave / Solemn Day',
      reasonEs: 'Día dentro de Octava o celebración mayor habilitada para subsidio solemne.',
      reasonEn: 'Day within an Octave or major liturgical celebration enabled for solemn subsidy.',
    };
  }

  return {
    allowed: false,
    tier: 'feria',
    badgeEs: 'Celebración Ferial',
    badgeEn: 'Weekday Celebration',
    reasonEs: 'Solo disponible cuando la liturgia lo permite: Domingos, Fiestas, Solemnidades, Octavas y Vigilias (IGMR).',
    reasonEn: 'Available only when the liturgy permits: Sundays, Feasts, Solemnities, Octaves, and Vigils (GIRM).',
  };
}

function getFallbackSolemnBlessing(
  day: LiturgicalDay,
  lang: 'es' | 'en'
): { titulo: string; invocaciones: string[] } {
  const proper = getProperEucharisticGuidance(day, lang);
  if (proper.bendicionSolemne) return proper.bendicionSolemne;

  const tiempo = (day.tiempo_liturgico || '').toLowerCase();

  if (tiempo.includes('adviento')) {
    return lang === 'en'
      ? {
          titulo: 'Solemn Blessing · Advent',
          invocaciones: [
            'May the almighty and merciful God, by whose grace you have placed your faith in the First Coming of his Only Begotten Son and yearn for his coming again, sanctify you by the radiance of Christ’s Advent and enrich you with his blessing.',
            'As you run the race of this present life, may he make you firm in faith, joyful in hope, and active in charity.',
            'So that, rejoicing now with devotion at the Redeemer’s coming in the flesh, you may be endowed with the rich reward of eternal life when he comes again in majesty.',
          ],
        }
      : {
          titulo: 'Bendición Solemne para el Tiempo de Adviento',
          invocaciones: [
            'Que el Dios todopoderoso y misericordioso, por cuya gracia creen en la primera venida de su Hijo unigénito y aguardan su regreso glorioso, los santifique con el resplandor de su llegada y los colme de su bendición.',
            'Que mientras recorren el camino de esta vida, los haga firmes en la fe, alegres en la esperanza y eficaces en la caridad.',
            'Para que, quienes ahora se alegran con devoción por la venida del Redentor en nuestra carne, alcancen el premio de la vida eterna cuando vuelva en su majestad.',
          ],
        };
  }

  if (tiempo.includes('cuaresma') || tiempo.includes('semana santa')) {
    return lang === 'en'
      ? {
          titulo: 'Solemn Blessing · Lent (Prayer over the People)',
          invocaciones: [
            'May the God of mercy grant you a spirit of true conversion, that your hearts may turn ever more faithfully toward the mystery of Christ’s Passion.',
            'May he sustain you in prayer, fasting, and generous charity toward the poor and the suffering.',
            'And may he lead you with purified hearts to celebrate with great joy the Paschal Mystery of his Son.',
          ],
        }
      : {
          titulo: 'Bendición Solemne para el Tiempo de Cuaresma',
          invocaciones: [
            'El Dios de toda misericordia les conceda un espíritu de verdadera conversión y renueve sus corazones en la fidelidad a su Alianza.',
            'Que sostenga su oración, su penitencia y su caridad generosa hacia los pobres, los enfermos y los afligidos.',
            'Y los conduzca, purificados por la gracia, a celebrar con gozo el Misterio Pascual de su Hijo.',
          ],
        };
  }

  if (tiempo.includes('pascua')) {
    return lang === 'en'
      ? {
          titulo: 'Solemn Blessing · Easter Time',
          invocaciones: [
            'May God, who by the Resurrection of his Only Begotten Son was pleased to confer on you the gift of redemption and of adoption, give you gladness by his blessing.',
            'May he, by whose redeeming work you have received the gift of everlasting freedom, make you heirs to an eternal inheritance.',
            'And may you, who have already risen with Christ in Baptism through faith, by living in a right manner on this earth, be united with him in the homeland of heaven.',
          ],
        }
      : {
          titulo: 'Bendición Solemne para el Tiempo Pascual',
          invocaciones: [
            'Que Dios, que por la resurrección de su Hijo unigénito se dignó concederles la redención y la adopción filial, los llene de alegría con su bendición.',
            'Que aquel por cuya obra redentora recibieron el don de la libertad perpetua, los haga herederos de la vida eterna.',
            'Y que ustedes, que ya resucitaron con Cristo en el bautismo por la fe, lleguen a unirse con él en la patria celestial por una vida santa.',
          ],
        };
  }

  return lang === 'en'
    ? {
        titulo: 'Solemn Blessing · Ordinary Time',
        invocaciones: [
          'May the Lord bless you and keep you.',
          'May he let his face shine upon you and show you his mercy.',
          'May he turn his countenance towards you and give you his peace.',
        ],
      }
    : {
        titulo: 'Bendición Solemne · Tiempo Ordinario (I)',
        invocaciones: [
          'El Señor los bendiga y los guarde.',
          'Haga brillar su rostro sobre ustedes y les conceda su favor.',
          'Vuelva su mirada hacia ustedes y les conceda la paz.',
        ],
      };
}

/**
 * Genera el contenido completo del Subsidio Litúrgico Solemne (estilo Misal / Misa del 24)
 * adaptado al día, tiempo litúrgico, idioma (ES CEM / EN USCCB) y nombre de la Parroquia o Capilla.
 */
export function getSolemnSubsidyContent(
  day: LiturgicalDay,
  lang: 'es' | 'en',
  parishNameInput: string,
  cityOrDioceseInput: string
): SolemnSubsidyContent {
  const parish =
    parishNameInput.trim() ||
    (lang === 'en' ? 'St. Peter the Apostle Parish' : 'Parroquia San Pedro Apóstol');
  const place =
    cityOrDioceseInput.trim() ||
    (lang === 'en' ? 'Archdiocese of Monterrey' : 'Allende, N.L. · Arquidiócesis de Monterrey');

  const titulo = day.titulo_celebracion || day.celebracion || (lang === 'en' ? 'Solemn Holy Mass' : 'Santa Misa Solemne');
  const tituloLow = titulo.toLowerCase();
  const tiempo = (day.tiempo_liturgico || '').toLowerCase();
  const mmdd = (day.fecha || '').slice(5, 10);

  const isChristmasVigil = mmdd === '12-24';
  const isChristmasSeason =
    tiempo.includes('navidad') ||
    tituloLow.includes('natividad') ||
    tituloLow.includes('nativity') ||
    tituloLow.includes('sagrada familia') ||
    tituloLow.includes('holy family') ||
    mmdd === '12-24' ||
    mmdd === '12-25' ||
    mmdd === '01-01';
  const isHolyFamily = tituloLow.includes('sagrada familia') || tituloLow.includes('holy family');
  const isNewYearMary = mmdd === '01-01' || tituloLow.includes('madre de dios') || tituloLow.includes('mother of god');
  const isAdvent = tiempo.includes('adviento') && !isChristmasVigil;
  const isLent = tiempo.includes('cuaresma') || tiempo.includes('semana santa');
  const isEaster = tiempo.includes('pascua');
  const isEasterOctave = isEaster && (tiempo.includes('octava') || tituloLow.includes('pascua'));

  const bendicionSolemne = getFallbackSolemnBlessing(day, lang);

  // =========================================================================
  // ENGLISH (ROMAN MISSAL 3RD TYPICAL EDITION · USCCB)
  // =========================================================================
  if (lang === 'en') {
    const notaLiturgica = isChristmasVigil
      ? `N.B. This Solemn Vigil Mass of the Nativity of the Lord is celebrated on the evening of December 24. With this first Mass of Christmas, the Church closes Advent and solemnly opens Christmastide, including the Roman Martyrology Proclamation (Kalenda) and the Blessing of the Parish Nativity Scene.`
      : isHolyFamily
        ? `N.B. Celebrated within the Octave of the Nativity of the Lord. In this Solemn Mass of the Holy Family of Jesus, Mary, and Joseph, the Gloria, the Nicene Creed, the proper Octave Communicantes in the Roman Canon, the Solemn Blessing of Families, and the Solemn Christmas Blessing are used.`
        : isNewYearMary
          ? `N.B. Octave Day of the Nativity of the Lord · Solemnity of Mary, the Holy Mother of God, and World Day of Peace. Includes Gloria, Nicene Creed, proper Communicantes, New Year Consecration, and Solemn Blessing.`
          : isChristmasSeason
            ? `N.B. Celebrated during the Season of the Nativity of the Lord. White vestments, Gloria, proper Preface of Christmas, and Solemn Blessing.`
            : isEaster
              ? `N.B. Solemn celebration of Easter Time. The Paschal Candle burns beside the ambo; Gloria and Solemn Easter Blessing are used.`
              : isLent
                ? `N.B. Solemn Sunday celebration of Lent. Violet vestments (or Rose on Laetare Sunday), no Gloria and no Alleluia; Prayer over the People / Solemn Lenten Blessing at the end.`
                : isAdvent
                  ? `N.B. Solemn Sunday celebration of Advent. Violet vestments (or Rose on Gaudete Sunday); the Gloria is omitted in joyful expectation of the Lord’s coming.`
                  : `N.B. Solemn celebration of ${titulo} at ${parish} (${place}). Includes Entrance Procession, solemn Penitential Tropes, full Liturgy of the Word and Eucharist, and Solemn Blessing.`;

    const tropasEn: SolemnTrope[] = isChristmasSeason
      ? [
          {
            invocacion: 'Son of God, who, born of the Virgin Mary, became our brother: Lord, have mercy.',
            respuesta: 'Lord, have mercy.',
          },
          {
            invocacion: 'Son of Man, who know and understand our human weakness: Christ, have mercy.',
            respuesta: 'Christ, have mercy.',
          },
          {
            invocacion: 'Firstborn of the Father, who make of us one holy family: Lord, have mercy.',
            respuesta: 'Lord, have mercy.',
          },
        ]
      : isEaster
        ? [
            {
              invocacion: 'Lord Jesus, you raised us to new life by your glorious Resurrection: Lord, have mercy.',
              respuesta: 'Lord, have mercy.',
            },
            {
              invocacion: 'Lord Jesus, you forgive us our sins and grant us your peace: Christ, have mercy.',
              respuesta: 'Christ, have mercy.',
            },
            {
              invocacion: 'Lord Jesus, you feed us with your Body and Blood: Lord, have mercy.',
              respuesta: 'Lord, have mercy.',
            },
          ]
        : isAdvent
          ? [
              {
                invocacion: 'Lord Jesus, you came to gather the nations into the peace of God’s kingdom: Lord, have mercy.',
                respuesta: 'Lord, have mercy.',
              },
              {
                invocacion: 'Lord Jesus, you come in word and sacrament to strengthen us in holiness: Christ, have mercy.',
                respuesta: 'Christ, have mercy.',
              },
              {
                invocacion: 'Lord Jesus, you will come in glory with salvation for your people: Lord, have mercy.',
                respuesta: 'Lord, have mercy.',
              },
            ]
          : [
              {
                invocacion: 'You were sent to heal the contrite of heart: Lord, have mercy.',
                respuesta: 'Lord, have mercy.',
              },
              {
                invocacion: 'You came to call sinners: Christ, have mercy.',
                respuesta: 'Christ, have mercy.',
              },
              {
                invocacion: 'You are seated at the right hand of the Father to intercede for us: Lord, have mercy.',
                respuesta: 'Lord, have mercy.',
              },
            ];

    const ritoPropioEn = isChristmasVigil || mmdd === '12-25'
      ? {
          titulo: 'Blessing of the Parish Nativity Scene',
          rubricaIntro:
            'Book of Blessings, nn. 1541–1569: After the Prayer after Communion, a Christmas carol is sung while the celebrant places the figure of the Christ Child in the manger. All remain standing as the celebrant addresses the community:',
          monicion:
            'Dear brothers and sisters: with this solemn celebration we enter into the mystery of Christmas. As we gaze upon this manger, may our faith in the Eternal Word made flesh be deepened and renewed.',
          rubricaOracion: 'After a brief silence, the celebrant extends his hands and prays: Let us pray.',
          oracion:
            'God of every nation and people, from the very beginning of creation you have made manifest your love: when our need for a Savior was great you sent your Son to be born of the Virgin Mary. We ask you to bless ✠ this crèche and all who gather here, that those who look upon it may be reminded of the humble birth of Jesus, and raise up their thoughts to him, who is God-with-us and Savior of all, and who lives and reigns for ever and ever.',
          rubricaFinal: 'The celebrant sprinkles the Nativity scene with holy water and incenses it.',
        }
      : isHolyFamily
        ? {
            titulo: 'Solemn Blessing of Families',
            rubricaIntro:
              'After the Prayer after Communion, before the Solemn Blessing, families stand together and join hands as the celebrant invites them to entrust their homes to Jesus, Mary, and Joseph:',
            monicion: `Dear families of ${parish}: looking upon the home of Nazareth, where Jesus grew in wisdom and grace under the care of Mary and Joseph, let us ask the Father to bless every household gathered here today.`,
            rubricaOracion: 'With hands outstretched over the assembly, the celebrant prays: Let us pray.',
            oracion:
              'Lord God, from whom every family in heaven and on earth takes its name, look with kindness upon the homes of this community. Pour forth your blessing ✠ upon husbands and wives, parents and children, grandparents and the elderly; grant them patience in trials, readiness to forgive, fidelity in love, and peace around their table, following the example of the Holy Family of Nazareth. Through Christ our Lord.',
            rubricaFinal: 'The assembly responds: Amen.',
          }
        : isNewYearMary
          ? {
              titulo: 'Prayer of Entrustment of the New Year',
              rubricaIntro:
                'After the Prayer after Communion, the assembly stands to entrust the newly begun year to the protection of Mary, Mother of God:',
              monicion: `As we begin this new year together at ${parish}, let us place our families, our work, our hopes, and our trials into the hands of the Lord through the intercession of Mary, the Holy Mother of God.`,
              rubricaOracion: 'The celebrant prays with hands extended: Let us pray.',
              oracion:
                'O God, Lord of time and history, bless ✠ this new year which we receive from your providence. Protect the families of our community, comfort the sick and the grieving, grant peace to our nation and the world, and guide our steps in the light of your Son, born of the Virgin Mary, who lives and reigns for ever and ever.',
              rubricaFinal: 'The assembly responds: Amen.',
            }
          : undefined;

    return {
      notaLiturgica,
      monicionEntrada: `Dear families of ${parish}: with joy and reverence we gather today to celebrate ${titulo}. Let us open our hearts to the Word of God and the grace of the Eucharist. Please stand as we welcome the celebrant and the ministers of the altar, joining in the entrance hymn.`,
      saludoSolemne: isChristmasSeason
        ? 'May the grace and peace of Christ the Lord, Son of God and Son of Mary, be with you all.'
        : 'The grace of our Lord Jesus Christ, and the love of God, and the communion of the Holy Spirit be with you all.',
      introduccionPenitencial: isChristmasSeason
        ? 'As we celebrate the sacred mystery of the Nativity of the Lord, let us acknowledge our sins and humbly implore the mercy that purifies our hearts, so as to celebrate these sacred mysteries worthily.'
        : 'Brethren (brothers and sisters), let us acknowledge our sins, and so prepare ourselves to celebrate these sacred mysteries with humble and grateful hearts.',
      troposPenitenciales: tropasEn,
      calendaNavidad:
        isChristmasVigil || mmdd === '12-25'
          ? {
              titulo: 'Proclamation of the Birth of Christ (Roman Martyrology)',
              subtitulo: 'The Twenty-Fifth Day of December',
              rubrica:
                'Standing. Before the Gloria, the deacon, cantor, or reader solemnly chants or proclaims the ancient announcement of the Nativity:',
              parrafos: [
                'When ages beyond number had run their course from the creation of the world, when God in the beginning created heaven and earth, and formed man in his own likeness;',
                'When century upon century had passed since the Almighty set his bow in the clouds after the Great Flood, as a sign of covenant and peace;',
                'In the twenty-first century since Abraham, our father in faith, came out of Ur of the Chaldees; in the thirteenth century since the People of Israel were led by Moses in the Exodus from Egypt;',
                'Around the thousandth year since David was anointed King; in the sixty-fifth week of the prophecy of Daniel; in the one hundred and ninety-fourth Olympiad; in the year seven hundred and fifty-two since the foundation of the City of Rome;',
                'In the forty-second year of the reign of Caesar Octavian Augustus, the whole world being at peace:',
                'Jesus Christ, eternal God and Son of the eternal Father, desiring to consecrate the world by his most loving presence, was conceived by the Holy Spirit, and when nine months had passed since his conception, was born of the Virgin Mary in Bethlehem of Judah, and was made man: The Nativity of our Lord Jesus Christ according to the flesh.',
              ],
              rubricaFinal:
                'At the conclusion of the Proclamation, all bow profoundly or kneel briefly in silent adoration; the bells are rung and the Gloria is solemnly intoned.',
            }
          : undefined,
      monicionPrimeraLectura:
        'Let us listen attentively to the First Reading, in which God reveals his faithful covenant and prepares the hearts of his people to recognize his saving work.',
      monicionSegundaLectura:
        'In the Second Reading, the Word of the Apostles illuminates our faith and shows how God’s promises reach their fullness in Christ Jesus.',
      monicionEvangelio:
        'Let us rise with reverence to welcome Christ himself speaking to us in the Holy Gospel, acclaiming him with joy.',
      monicionCredo:
        'United with the whole Catholic Church throughout the world, let us stand and profess our faith in God the Father, the Son, and the Holy Spirit.',
      oracionFieles: {
        introduccion: `United in faith on this solemn celebration of ${titulo}, let us lift our prayers to God our Father for the Church, the world, and our community, saying together: Lord, hear our prayer.`,
        respuesta: 'Lord, hear our prayer.',
        peticiones: [
          'For the Holy Catholic Church, for Pope N., for our Bishop N., and for all who shepherd the People of God: that they may proclaim the Gospel with courage, mercy, and fidelity. Let us pray to the Lord.',
          'For the leaders of all nations and for peace throughout the world: that justice, respect for human dignity, and concern for the poor may guide every decision. Let us pray to the Lord.',
          'For the sick, the elderly, migrants, those who mourn the loss of a loved one, and all who feel alone: that the closeness of Christ may console and strengthen them. Let us pray to the Lord.',
          `For all the families of ${parish} (${place}) gathered at this altar: that the grace of this celebration may renew our homes in faith, forgiveness, and generous charity. Let us pray to the Lord.`,
        ],
        conclusion:
          'Almighty and merciful Father, hear the prayers of your family gathered in the name of your Son; grant us what we ask in faith and strengthen us to live as faithful witnesses of your love. Through Christ our Lord.',
      },
      monicionOfertorio: `Together with the bread and wine, let us bring to the altar the life, work, and intentions of every family of ${parish}, asking the Lord to transform our offering by his grace.`,
      introPadreNuestro: isChristmasSeason
        ? 'The same Christ Jesus who was born in Bethlehem now offers himself to us as the Bread of Life. Let us prepare to receive him with the prayer he taught us:'
        : isEaster
          ? 'Rejoicing in the victory of the Risen Lord, who has made us children of God, let us dare to pray in the words our Savior gave us:'
          : 'At the Savior’s command and formed by divine teaching, we dare to say:',
      monicionComunion:
        'Christ the Lord invites us to his table and gives himself to us as living Bread from heaven. Those who are properly disposed may now come forward in reverence and order to receive Holy Communion.',
      ritoPropioPostComunion: ritoPropioEn,
      monicionDespedida: `As we go forth from ${parish} today, let us carry the grace of ${titulo} into our homes, visiting the sick, comforting the lonely, and witnessing to Christ’s peace. Let us now bow our heads to receive the Solemn Blessing.`,
      bendicionSolemne,
      despedida: isEasterOctave
        ? { priest: 'Go in peace, alleluia, alleluia.', assembly: 'Thanks be to God, alleluia, alleluia.' }
        : { priest: 'Go in peace, glorifying the Lord by your life.', assembly: 'Thanks be to God.' },
    };
  }

  // =========================================================================
  // ESPAÑOL (MISAL ROMANO MEXICANO · III EDICIÓN TÍPICA · CEM)
  // =========================================================================
  const notaLiturgica = isChristmasVigil
    ? `N.B. Esta Santa Misa se celebra por la tarde del 24 de diciembre después de la hora Nona. Con esta primera Misa de Navidad la Iglesia clausura el Adviento e inaugura solemnemente el Tiempo de Navidad, incluyendo la Calenda del Martirologio Romano y la Bendición oficial del Belén parroquial.`
    : isHolyFamily
      ? `N.B. Celebración solemne dentro de la Octava de la Natividad del Señor. En esta Fiesta de la Sagrada Familia de Jesús, María y José se canta el Gloria, se profesa el Símbolo Niceno-constantinopolitano, se dice el «Reunidos en comunión» propio de la Octava en el Canon Romano, y se incluye la Bendición Solemne de las Familias y del Tiempo de Navidad.`
      : isNewYearMary
        ? `N.B. Octava de la Natividad del Señor · Solemnidad de Santa María, Madre de Dios, y Jornada Mundial de la Paz. Se canta el Gloria, se proclama el Credo Niceno y se imparte la Bendición Solemne de inicio de año.`
        : isChristmasSeason
          ? `N.B. Celebración solemne del Tiempo de Navidad en ${parish}. Ornamentos blancos, himno del Gloria, Prefacio propio de Navidad y Bendición Solemne.`
          : isEaster
            ? `N.B. Celebración solemne del Tiempo Pascual en ${parish}. Permanece encendido el Cirio Pascual junto al ambón; se proclama el Gloria y la Bendición Solemne de Pascua.`
            : isLent
              ? `N.B. Celebración dominical solemne de Cuaresma en ${parish}. Ornamentos morados (o rosa en el IV Domingo Laetare); se omite el Gloria y el Aleluya, y se concluye con la Bendición Solemne sobre el pueblo.`
              : isAdvent
                ? `N.B. Celebración dominical solemne de Adviento en ${parish}. Ornamentos morados (o rosa en el III Domingo Gaudete); se omite el Gloria en alegre espera de la venida del Señor.`
                : `N.B. Subsidio Litúrgico Solemne para ${titulo} en ${parish} (${place}). Incluye moniciones del monitor, Acto Penitencial con tropos propios, Liturgia de la Palabra y Eucarística completas y Bendición Solemne.`;

  const troposEs: SolemnTrope[] = isChristmasSeason
    ? [
        {
          invocacion: 'Hijo de Dios, que, nacido de María, te hiciste nuestro hermano: Señor, ten piedad.',
          respuesta: 'Señor, ten piedad.',
        },
        {
          invocacion: 'Hijo del hombre, que conoces y comprendes nuestra debilidad: Cristo, ten piedad.',
          respuesta: 'Cristo, ten piedad.',
        },
        {
          invocacion: 'Hijo primogénito del Padre, que haces de nosotros una sola familia: Señor, ten piedad.',
          respuesta: 'Señor, ten piedad.',
        },
      ]
    : isEaster
      ? [
          {
            invocacion: 'Tú que has destruido el pecado y la muerte con tu resurrección: Señor, ten piedad.',
            respuesta: 'Señor, ten piedad.',
          },
          {
            invocacion: 'Tú que has renovado la creación entera con tu vida gloriosa: Cristo, ten piedad.',
            respuesta: 'Cristo, ten piedad.',
          },
          {
            invocacion: 'Tú que das la alegría a los vivos y la vida eterna a los difuntos: Señor, ten piedad.',
            respuesta: 'Señor, ten piedad.',
          },
        ]
      : isAdvent
        ? [
            {
              invocacion: 'Tú que viniste al mundo para salvarnos: Señor, ten piedad.',
              respuesta: 'Señor, ten piedad.',
            },
            {
              invocacion: 'Tú que vienes continuamente a visitarnos con tu gracia: Cristo, ten piedad.',
              respuesta: 'Cristo, ten piedad.',
            },
            {
              invocacion: 'Tú que vendrás glorioso a juzgar a vivos y muertos: Señor, ten piedad.',
              respuesta: 'Señor, ten piedad.',
            },
          ]
        : [
            {
              invocacion: 'Tú que has sido enviado a sanar los corazones afligidos: Señor, ten piedad.',
              respuesta: 'Señor, ten piedad.',
            },
            {
              invocacion: 'Tú que has venido a llamar a los pecadores: Cristo, ten piedad.',
              respuesta: 'Cristo, ten piedad.',
            },
            {
              invocacion: 'Tú que estás sentado a la derecha del Padre para interceder por nosotros: Señor, ten piedad.',
              respuesta: 'Señor, ten piedad.',
            },
          ];

  const defaultPeticionesEs = [
    'Por la santa Iglesia católica, por el Papa N., por nuestro Obispo N. y por todos los pastores: para que anuncien el Evangelio con fidelidad, valentía y misericordia. Roguemos al Señor.',
    'Por los gobernantes de México y de todas las naciones: para que reconozcan la dignidad inviolable de toda persona y construyan una paz fundada en la justicia y el bien común. Roguemos al Señor.',
    'Por los enfermos, los adultos mayores, los migrantes, los presos y las familias que atraviesan momentos de dolor o duelo: para que la cercanía de Cristo sostenga su esperanza y mueva nuestra caridad. Roguemos al Señor.',
    `Por todas las familias de nuestra comunidad de ${parish} (${place}), congregadas hoy en torno al altar: para que esta celebración renueve nuestros hogares en la fe, el perdón y el servicio a los más necesitados. Roguemos al Señor.`,
  ];

  const dayPeticiones =
    day.oracion_fieles && day.oracion_fieles.length >= 3
      ? [
          ...day.oracion_fieles.slice(0, 3),
          `Por nuestra comunidad de ${parish} (${place}) y todas las familias aquí reunidas: para que la gracia de ${titulo} fortalezca nuestra fe y nos haga testigos alegres del amor de Dios. Roguemos al Señor.`,
        ]
      : defaultPeticionesEs;

  const ritoPropioEs = isChristmasVigil || mmdd === '12-25'
    ? {
        titulo: 'Bendición del Belén Parroquial',
        rubricaIntro:
          'Rito oficial en la primera Misa de Navidad (Bendicional, nn. 1264, 1267–1271): Terminada la Oración después de la Comunión, se entona un canto navideño mientras el celebrante coloca la imagen del Niño Jesús en el pesebre parroquial. Concluido el canto, todos permanecen de pie y el celebrante dirige a la comunidad la monición oficial:',
        monicion:
          'Hermanos: Con esta celebración vamos a dar comienzo a las solemnes fiestas de Navidad de este año. La imagen de Jesús en el pesebre nos ayudará a recordar los misterios que celebramos estos días en la liturgia. Pidamos, pues, a Dios Padre, que la contemplación de este Belén o nacimiento avive nuestra fe en su Hijo, que se ha hecho hombre para hacernos partícipes de su Pascua.',
        rubricaOracion:
          'Se guarda un breve silencio. Luego el celebrante, con las manos extendidas, bendice el pesebre (y las imágenes del Niño Jesús presentes) diciendo: Oremos.',
        oracion:
          'Señor Dios, Padre nuestro, que tanto amaste al mundo que nos entregaste a tu Hijo único nacido de María, la Virgen, dígnate bendecir ✠ este nacimiento y a la comunidad cristiana que está aquí presente, para que las imágenes de este Belén ayuden a profundizar en la fe a los adultos y a los niños. Te lo pedimos por Jesús, tu Hijo amado, que vive y reina por los siglos de los siglos.',
        rubricaFinal: 'El celebrante rocía con agua bendita e inciensa el Belén parroquial.',
      }
    : isHolyFamily
      ? {
          titulo: 'Bendición Solemne de las Familias',
          rubricaIntro:
            'Concluida la Oración después de la Comunión, antes de la Bendición Solemne final, las familias permanecen de pie y pueden tomarse de las manos mientras el celebrante encomienda cada hogar a Jesús, María y José:',
          monicion: `Queridas familias de ${parish}: mirando el hogar humilde de Nazaret, donde Jesús creció en sabiduría y gracia bajo el cuidado de María y José, pidamos a Dios Padre que derrame su bendición sobre cada familia reunida hoy en este templo.`,
          rubricaOracion: 'Con las manos extendidas sobre la asamblea, el celebrante dice: Oremos.',
          oracion:
            'Señor Dios, de quien toma nombre toda familia en el cielo y en la tierra, mira con bondad a los hogares de nuestra comunidad. Derrama tu bendición ✠ sobre los esposos, los padres, los hijos y nuestros adultos mayores; concédeles paciencia en las pruebas, prontitud para el perdón, fidelidad en el amor y paz en su mesa, a ejemplo de la Sagrada Familia de Nazaret. Por Jesucristo, nuestro Señor.',
          rubricaFinal: 'La asamblea responde: Amén.',
        }
      : isNewYearMary
        ? {
            titulo: 'Consagración del Año Nuevo a Santa María, Madre de Dios',
            rubricaIntro:
              'Terminada la Oración después de la Comunión, toda la asamblea permanece de pie para encomendar el año que inicia bajo la protección maternal de María:',
            monicion: `Al comenzar este nuevo año en nuestra comunidad de ${parish}, pongamos en las manos del Señor nuestras familias, trabajos, esperanzas y proyectos, confiándolos a la intercesión de Santa María, Madre de Dios.`,
            rubricaOracion: 'Con las manos extendidas, el celebrante ora: Oremos.',
            oracion:
              'Oh Dios, Señor del tiempo y de la historia, bendice ✠ este año nuevo que recibimos de tu providencia. Protege a las familias de nuestra comunidad, consuela a los enfermos y afligidos, concede la paz a nuestra patria y al mundo entero, y guía nuestros pasos a la luz de tu Hijo, nacido de María Virgen, que vive y reina por los siglos de los siglos.',
            rubricaFinal: 'La asamblea responde: Amén.',
          }
        : undefined;

  return {
    notaLiturgica,
    monicionEntrada: `Queridas familias de ${parish}: con gozo y espíritu de fe nos congregamos hoy para celebrar solemnemente ${titulo}. Abramos el corazón a la Palabra de Dios y a la gracia del altar. De pie, recibamos al sacerdote y a los ministros entonando el canto de entrada.`,
    saludoSolemne: isChristmasSeason
      ? 'Que la gracia y la paz de Cristo, el Señor, Hijo de Dios e hijo de María, estén con ustedes.'
      : 'La gracia de nuestro Señor Jesucristo, el amor del Padre y la comunión del Espíritu Santo estén con todos ustedes.',
    introduccionPenitencial: isChristmasSeason
      ? `Comienza esta santa celebración de ${titulo}, y la Iglesia, revestida de alegría reverente, adora al Verbo eterno que ha asumido nuestra carne para devolvernos la comunión con el Padre. Reconociendo cuanto nos aparta de su amor, imploremos humildemente la misericordia que purifica nuestros corazones.`
      : 'Hermanos: para celebrar dignamente estos sagrados misterios, reconozcamos con humildad nuestros pecados e imploremos la misericordia del Señor.',
    troposPenitenciales: troposEs,
    calendaNavidad:
      isChristmasVigil || mmdd === '12-25'
        ? {
            titulo: 'Calenda de Navidad',
            subtitulo: 'Octavo de las Calendas de Enero · Martirologio Romano',
            rubrica:
              'De pie. Concluida la absolución, el diácono o un cantor proclama o entona solemnemente el anuncio del Nacimiento del Señor:',
            parrafos: [
              'Transcurridos innumerables siglos desde la creación del mundo, cuando en el principio Dios creó el cielo y la tierra, y formó al hombre a imagen suya.',
              'Después de muchos siglos desde entonces, después del Diluvio, en que el Altísimo pusiera su arco en las nubes como signo de alianza y de paz.',
              'Veintiún siglos después de la emigración de Abrahán, nuestro padre en la fe, de Ur de Caldea. Trece siglos después de la salida del pueblo de Israel de Egipto, bajo la guía de Moisés. Cerca de mil años después de la unción de David como rey.',
              'En la semana sexagésima quinta según la profecía de Daniel. En la Olimpíada ciento noventa y cuatro. El año setecientos cincuenta y dos de la fundación de la Urbe. El año cuarenta y dos del imperio de César Octavio Augusto, estando todo el orbe en paz:',
              'Jesucristo, eterno Dios e Hijo del eterno Padre, queriendo consagrar el mundo con su piadosísima venida, del Espíritu Santo concebido, nueve meses después de su concepción: en Belén de Judea nace, de María Virgen, hecho hombre: La Natividad de nuestro Señor Jesucristo según la carne.',
            ],
            rubricaFinal:
              'Acabada de proclamarse o cantarse la Calenda, se hace una breve pausa de adoración en silencio, suenan las campanas y el sacerdote entona solemnemente el Gloria.',
          }
        : undefined,
    monicionPrimeraLectura:
      day.liturgia_palabra?.primera_lectura?.monicion ||
      'En la Primera Lectura escuchamos la palabra fiel con que Dios acompaña y prepara a su pueblo para reconocer su salvación. Escuchemos con atención.',
    monicionSegundaLectura:
      day.liturgia_palabra?.segunda_lectura?.monicion ||
      'La Segunda Lectura ilumina nuestra fe y nos muestra cómo las promesas de Dios alcanzan su plenitud en Cristo Jesús. Escuchemos.',
    monicionEvangelio:
      day.liturgia_palabra?.evangelio?.monicion ||
      'Cristo mismo nos habla hoy en su santo Evangelio. Pongámonos de pie para recibir su Palabra entonando la aclamación.',
    monicionCredo:
      'Unidos a la Iglesia entera extendida por todo el mundo, profesemos con fe viva nuestra creencia en Dios Padre, Hijo y Espíritu Santo.',
    oracionFieles: {
      introduccion: `En esta celebración solemne de ${titulo}, unidos a la acción de gracias de toda la Iglesia, elevemos nuestras súplicas al Padre por la humanidad entera diciendo: Oh Señor, escucha y ten piedad.`,
      respuesta: 'Oh Señor, escucha y ten piedad.',
      peticiones: dayPeticiones,
      conclusion:
        'Oh Dios, Padre de bondad y origen de nuestra esperanza, escucha las preces de tu pueblo congregado en el nombre de tu Hijo, y concédenos vivir con fidelidad la gracia de esta celebración. Por Jesucristo, nuestro Señor.',
    },
    monicionOfertorio: `Junto con el pan y el vino, llevemos al altar la vida, el trabajo y las intenciones de todas las familias de ${parish}, pidiendo al Señor que transforme nuestra ofrenda con la fuerza de su Espíritu.`,
    introPadreNuestro: isChristmasSeason
      ? 'El mismo Cristo Jesús que nació en Belén es el que ahora se nos ofrece como Pan y Vino de salvación. Preparémonos a recibirle diciendo la oración que él mismo nos enseñó:'
      : isEaster
        ? 'Llenos del gozo de la Resurrección, que nos ha hecho hijos adoptivos del Padre, dirijámonos a Dios con las palabras que Jesús nos enseñó:'
        : 'Fieles a la recomendación del Salvador y siguiendo su divina enseñanza, nos atrevemos a decir:',
    monicionComunion:
      'Cristo mismo se nos entrega como Pan de vida eterna. Quienes estén debidamente dispuestos, acérquense en orden y con fe profunda a recibir la sagrada Comunión.',
    ritoPropioPostComunion: ritoPropioEs,
    monicionDespedida: `Al concluir esta celebración en ${parish}, llevemos a nuestros hogares la gracia de ${titulo}: visitemos al enfermo, abracemos a quien sufre y seamos constructores de paz en nuestra comunidad. Dispongámonos ahora para recibir la Bendición Solemne.`,
    bendicionSolemne,
    despedida: isEasterOctave
      ? { priest: 'Pueden ir en paz, aleluya, aleluya.', assembly: 'Demos gracias a Dios, aleluya, aleluya.' }
      : { priest: 'Pueden ir en paz.', assembly: 'Demos gracias a Dios.' },
  };
}
