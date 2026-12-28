export interface BiText {
  es: string;
  en: string;
}

export const PRAENOTANDA_UNCION: {
  nn: string;
  title: BiText;
  items: { n: string; text: BiText }[];
}[] = [
  {
    nn: 'nn. 1–4',
    title: { es: 'I. La enfermedad humana en el misterio de salvación', en: 'I. Human Sickness in the Mystery of Salvation' },
    items: [
      {
        n: '1–4',
        text: {
          es: 'A la luz de la fe, los enfermos unen sus dolores a la Pasión redentora de Cristo (Col 1, 24) mientras luchan con esperanza por la salud. Médicos, familiares y toda la comunidad participan del misterio reconfortador de Cristo al atender al enfermo en cuerpo y espíritu.',
          en: 'In the light of faith, the sick unite their sufferings to Christ’s redemptive Passion (Col 1:24) while striving with hope for health. Doctors, families, and the entire community share in Christ’s healing ministry by caring for both body and soul.',
        },
      },
    ],
  },
  {
    nn: 'nn. 5–15',
    title: { es: 'II.A. La Unción de los Enfermos y quién la recibe', en: 'II.A. Anointing of the Sick & Proper Recipients' },
    items: [
      {
        n: '5–7',
        text: {
          es: 'Instituido por Cristo y proclamado en Santiago 5, 14–16, otorga la gracia del Espíritu Santo para aliviar y salvar al enfermo, fortalecerlo contra la angustia y, si es necesario, perdonar sus pecados. Consta de imposición de manos, oración de la fe y unción con el óleo bendecido.',
          en: 'Instituted by Christ and proclaimed in James 5:14–16, it bestows the grace of the Holy Spirit to comfort and save the sick person, strengthen against anxiety, and forgive sins if needed. It consists of laying on of hands, the prayer of faith, and anointing with blessed oil.',
        },
      },
      {
        n: '8–12',
        text: {
          es: 'Se confiere a los fieles cuya vida corre peligro grave por enfermedad o vejez (basta juicio prudente). Puede repetirse si convalece y recae o si se agrava la misma enfermedad (n. 9). Puede darse antes de una cirugía por enfermedad grave (n. 10), a ancianos seriamente debilitados aunque no tengan enfermedad grave (n. 11) y a niños con suficiente uso de razón; en duda, se les administra (n. 12).',
          en: 'Conferred on faithful whose health is seriously impaired by sickness or old age (prudent judgment suffices). Repeatable upon recovery and relapse or worsening illness (n. 9); prior to serious surgery (n. 10); to weakened elderly even without grave illness (n. 11); and to children with sufficient reason (in doubt, administer it, n. 12).',
        },
      },
      {
        n: '13–15',
        text: {
          es: 'No se retrase indebidamente el sacramento. Se da también a quienes perdieron el conocimiento si lo pidieron al menos implícitamente (n. 14). Si el enfermo ya murió con certeza, el sacerdote reza por él pero no lo unge; si hay duda sobre la muerte, administra la unción (nn. 15, 229–230). No se da a quienes persisten obstinadamente en pecado grave manifiesto.',
          en: 'Do not unduly delay the sacrament. Administer to the unconscious who would have asked for it at least implicitly (n. 14). If certainly dead, pray for the deceased without anointing; if death is doubtful, confer the anointing (nn. 15, 229–230). Do not confer on those obstinately persevering in manifest grave sin.',
        },
      },
    ],
  },
  {
    nn: 'nn. 16–25',
    title: { es: 'II.A (cont.). Ministro, Óleo y Forma Sacramental', en: 'II.A (cont.). Minister, Oil & Sacramental Form' },
    items: [
      {
        n: '16–19',
        text: {
          es: 'Solo el sacerdote (Obispo o presbítero) es ministro propio de la Unción (CIC c. 1003). Si asisten varios sacerdotes, todos pueden imponer las manos simultáneamente, mientras uno recita las oraciones y unge.',
          en: 'Only a priest (Bishop or presbyter) is the proper minister of Anointing (CIC c. 1003). If several priests are present, all may lay on hands while one recites the prayers and anoints.',
        },
      },
      {
        n: '20–25',
        text: {
          es: 'Materia: aceite de oliva o, en necesidad, otro aceite vegetal bendecido por el Obispo el Jueves Santo (o por cualquier presbítero dentro del mismo rito en caso de necesidad, quemando luego el sobrante en algodón, nn. 21–22). Se unge en la frente y en las manos (o una sola unción en necesidad, n. 23) con la fórmula esencial del n. 25.',
          en: 'Matter: olive oil or, if needed, another plant oil blessed by the Bishop at the Chrism Mass (or by any priest within the rite itself in necessity, burning any remainder on cotton, nn. 21–22). Anoint forehead and hands (or a single anointing in necessity, n. 23) using the essential form of n. 25.',
        },
      },
    ],
  },
  {
    nn: 'nn. 26–41',
    title: { es: 'II.B–V. Viático, Rito Continuo y Adaptaciones', en: 'II.B–V. Viaticum, Continuous Rite & Adaptations' },
    items: [
      {
        n: '26–29',
        text: {
          es: 'Todo bautizado en peligro de muerte está obligado a recibir el Viático (preferentemente dentro de la Misa y bajo las dos especies, o solo bajo la especie de vino si no puede comulgar pan, n. 169), renovando su fe bautismal. Ministros ordinarios: párroco, vicarios, capellanes; en necesidad cualquier sacerdote, diácono o ministro extraordinario designado.',
          en: 'Every baptized person in danger of death is bound to receive Viaticum (ideally within Mass under both kinds, or wine alone if unable to take bread, n. 169), renewing baptismal faith. Ordinary ministers: pastor, vicars, chaplains; in necessity any priest, deacon, or designated extraordinary minister.',
        },
      },
      {
        n: '30–31',
        text: {
          es: 'Rito continuo: Penitencia → Unción → Viático. Si el peligro de muerte es inminente y falta tiempo: 1) Confesión (al menos genérica); 2) Viático (obligatorio); 3) Unción si alcanza el tiempo. En peligro de muerte cualquier presbítero puede confirmar.',
          en: 'Continuous Rite: Penance → Anointing → Viaticum. If death is imminent and time is short: 1) Confession (at least generic); 2) Viaticum (obligatory); 3) Anointing if time allows. In danger of death any priest has the faculty to confirm.',
        },
      },
      {
        n: '32–41',
        text: {
          es: 'El ministro adaptará siempre la extensión del rito a la fatiga del enfermo y a las circunstancias del hospital o domicilio, cuidando la caridad pastoral y el carácter comunitario de la oración.',
          en: 'The minister should always adapt the length of the rite to the sick person’s fatigue and hospital or home circumstances, maintaining pastoral warmth and communal prayer.',
        },
      },
    ],
  },
];

export const SALUDOS_ENFERMOS: { n: string; v: BiText; r?: BiText }[] = [
  {
    n: '94 / 125',
    v: {
      es: 'La paz del Señor a esta casa y a todos los aquí presentes. (O bien: La paz del Señor esté con ustedes / contigo.)',
      en: 'Peace to this house and to all who live here. (Or: The peace of the Lord be with you.)',
    },
    r: { es: 'Y con tu espíritu.', en: 'And with your spirit.' },
  },
  {
    n: '95 / 126',
    v: {
      es: 'La gracia de nuestro Señor Jesucristo, el amor del Padre y la comunión del Espíritu Santo estén con todos ustedes.',
      en: 'The grace of our Lord Jesus Christ, and the love of God, and the communion of the Holy Spirit be with you all.',
    },
    r: { es: 'Y con tu espíritu.', en: 'And with your spirit.' },
  },
  {
    n: '96 / 127',
    v: {
      es: 'La gracia y la paz de parte de Dios, nuestro Padre, y de Jesucristo, el Señor, estén con todos ustedes.',
      en: 'Grace to you and peace from God our Father and the Lord Jesus Christ.',
    },
    r: { es: 'Bendito sea Dios, Padre de nuestro Señor Jesucristo. (O bien: Y con tu espíritu.)', en: 'Blessed be God, the Father of our Lord Jesus Christ. (Or: And with your spirit.)' },
  },
];

export const LECTURAS_BREVES_COMUNION_VIATICO: { ref: string; text: BiText }[] = [
  {
    ref: 'Jn 6, 54–55',
    text: {
      es: 'El que come mi carne y bebe mi sangre tiene vida eterna, y yo lo resucitaré en el último día. Mi carne es verdadera comida, y mi sangre es verdadera bebida.',
      en: 'Whoever eats my flesh and drinks my blood has eternal life, and I will raise him on the last day. For my flesh is true food, and my blood is true drink.',
    },
  },
  {
    ref: 'Jn 14, 6',
    text: {
      es: 'Yo soy el camino, y la verdad, y la vida. Nadie va al Padre, sino por mí.',
      en: 'I am the way and the truth and the life. No one comes to the Father except through me.',
    },
  },
  {
    ref: 'Jn 14, 23',
    text: {
      es: 'El que me ama guardará mi palabra, y mi Padre lo amará, y vendremos a él y haremos morada en él.',
      en: 'Whoever loves me will keep my word, and my Father will love him, and we will come to him and make our dwelling with him.',
    },
  },
  {
    ref: 'Jn 15, 4',
    text: {
      es: 'Permanezcan en mí, y yo en ustedes. Como el sarmiento no puede dar fruto por sí, si no permanece en la vid, así tampoco ustedes, si no permanecen en mí.',
      en: 'Remain in me, as I remain in you. Just as a branch cannot bear fruit on its own unless it remains on the vine, so neither can you unless you remain in me.',
    },
  },
  {
    ref: '1 Co 11, 26',
    text: {
      es: 'Cada vez que comen de este pan y beben del cáliz, proclaman la muerte del Señor, hasta que vuelva.',
      en: 'As often as you eat this bread and drink the cup, you proclaim the death of the Lord until he comes.',
    },
  },
];

export const LETANIAS_UNCION: {
  n: number;
  title: BiText;
  intro?: (n: string) => BiText;
  response: BiText;
  petitions: (n: string) => BiText[];
}[] = [
  {
    n: 136,
    title: { es: 'Letanía I · Ordinaria (n. 136)', en: 'Litany I · Ordinary (n. 136)' },
    intro: (name) => ({
      es: `Con humildad y confianza invoquemos al Señor en favor de ${name}, nuestro hermano (nuestra hermana):`,
      en: `With humility and trust, let us pray to the Lord for our brother (sister) ${name}:`,
    }),
    response: { es: 'Te rogamos, óyenos.', en: 'Lord, have mercy.' },
    petitions: () => [
      { es: 'Dígnate visitarlo(la) con tu misericordia y confortarlo(la) con la santa Unción.', en: 'Look with mercy upon him (her) and strengthen him (her) through this holy anointing.' },
      { es: 'Líbralo(la), Señor, de todo mal.', en: 'Free him (her) from all harm.' },
      { es: 'Alivia el dolor de todos los enfermos (de esta casa).', en: 'Relieve the sufferings of all the sick.' },
      { es: 'Asiste a los que se dedican al cuidado de los enfermos.', en: 'Assist all who care for the sick.' },
      { es: 'Libra a este enfermo del pecado y de toda tentación.', en: 'Free this sick person from sin and all temptation.' },
      { es: 'Da vida y salud a quien en tu nombre vamos a imponer las manos.', en: 'Give life and health to our brother (sister) on whom we lay our hands in your name.' },
    ],
  },
  {
    n: 137,
    title: { es: 'Letanía II · A Cristo Médico (n. 137)', en: 'Litany II · To Christ the Healer (n. 137)' },
    response: { es: 'Señor / Cristo, ten piedad.', en: 'Lord / Christ, have mercy.' },
    petitions: () => [
      { es: 'Tú, que soportaste nuestros sufrimientos y aguantaste nuestros dolores: Señor, ten piedad.', en: 'You who bore our infirmities and carried our sorrows: Lord, have mercy.' },
      { es: 'Tú, que te compadeciste de la gente y pasaste haciendo el bien y curando a los enfermos: Cristo, ten piedad.', en: 'You who had compassion on the crowds and went about healing the sick: Christ, have mercy.' },
      { es: 'Tú, que mandaste a los apóstoles imponer las manos sobre los enfermos: Señor, ten piedad.', en: 'You who sent your Apostles to lay hands on the sick: Lord, have mercy.' },
    ],
  },
  {
    n: 138,
    title: { es: 'Letanía III · Breve (n. 138)', en: 'Litany III · Brief (n. 138)' },
    intro: () => ({
      es: 'Oremos al Señor por nuestro hermano enfermo y por todos los que lo cuidan y están a su servicio:',
      en: 'Let us pray to the Lord for our sick brother (sister) and for all who care for him (her):',
    }),
    response: { es: 'Te rogamos, óyenos.', en: 'Lord, hear our prayer.' },
    petitions: () => [
      { es: 'Mira con amor a este enfermo.', en: 'Look with love upon this sick person.' },
      { es: 'Da nueva fuerza a su cuerpo.', en: 'Give new strength to his (her) body.' },
      { es: 'Alivia sus angustias.', en: 'Ease his (her) anxieties.' },
      { es: 'Líbralo del pecado y de toda tentación.', en: 'Free him (her) from sin and temptation.' },
      { es: 'Ayuda con tu gracia a todos los enfermos y asiste a quienes los cuidan.', en: 'Sustain all the sick and strengthen those who tend them.' },
      { es: 'Da vida y salud a este enfermo, a quien en tu nombre vamos a imponer las manos.', en: 'Grant life and health to him (her) on whom we lay hands in your name.' },
    ],
  },
];

export const ORACIONES_POST_UNCION: {
  n: number;
  title: BiText;
  text: (name: string) => BiText;
}[] = [
  {
    n: 144,
    title: { es: 'General I · Redentor nuestro (n. 144)', en: 'General I · Our Redeemer (n. 144)' },
    text: () => ({
      es: 'Te rogamos, Redentor nuestro, que por la gracia del Espíritu Santo cures el dolor de este enfermo, sanes sus heridas, perdones sus pecados, ahuyentes todo sufrimiento de su cuerpo y de su alma y le devuelvas la salud espiritual y corporal, para que, restablecido por tu misericordia, se incorpore de nuevo a los quehaceres de su vida. Tú que vives y reinas por los siglos de los siglos.',
      en: 'Father in heaven, through this holy anointing grant our brother (sister) comfort in his (her) suffering. When he (she) is afraid, give him (her) courage, when afflicted, give him (her) patience, when dejected, afford him (her) hope, and when alone, assure him (her) of the support of your holy people. We ask this through Christ our Lord.',
    }),
  },
  {
    n: 145,
    title: { es: 'General II · Señor Jesucristo (n. 145)', en: 'General II · Lord Jesus Christ (n. 145)' },
    text: (name) => ({
      es: `Señor Jesucristo, que para redimir a los hombres y sanar a los enfermos quisiste asumir nuestra condición humana, mira con piedad a ${name}, que está enfermo(a) y necesita ser curado(a) en el cuerpo y en el espíritu. Reconforta y consuela con tu poder a quien hemos ungido en tu nombre con el óleo santo, para que levante su ánimo y pueda superar todos sus males (y ya que has querido asociarlo a tu Pasión redentora, haz que confíe en la eficacia de su dolor para la salvación del mundo). Tú que vives y reinas por los siglos de los siglos.`,
      en: `Lord Jesus Christ, our Redeemer, by the grace of your Holy Spirit cure the weakness of your servant ${name}. Heal his (her) sickness and forgive his (her) sins; expel all afflictions of mind and body; mercifully restore him (her) to full health, inwardly and outwardly, that he (she) may once more be able to take up his (her) duties. Who live and reign for ever and ever.`,
    }),
  },
  {
    n: 146,
    title: { es: 'Para un anciano (n. 146)', en: 'For an Elderly Person (n. 146)' },
    text: () => ({
      es: 'Señor, mira con bondad a nuestro hermano (nuestra hermana) que, sintiéndose débil por el peso de sus años, pide recibir la gracia de la santa Unción para bien de su cuerpo y de su alma; concédele que, confortado(a) con el don del Espíritu Santo, permanezca en la fe y en la esperanza, dé a todos ejemplo de paciencia y así manifieste el consuelo de tu amor. Por Jesucristo, nuestro Señor.',
      en: 'God of mercy, look kindly on your servant who has grown weak under the burden of years. In this holy anointing he (she) asks for healing in body and soul. Fill him (her) with the strength of your Holy Spirit; keep him (her) firm in faith and serene in hope, so that he (she) may give us all an example of patience and joyfully witness to the power of your love. Through Christ our Lord.',
    }),
  },
  {
    n: 147,
    title: { es: 'En peligro grave (n. 147)', en: 'In Extreme Illness (n. 147)' },
    text: (name) => ({
      es: `Señor Jesucristo, Redentor de los hombres, que en tu Pasión quisiste soportar nuestros sufrimientos y aguantar nuestros dolores, te pedimos por nuestro hermano (nuestra hermana) ${name}, que está enfermo(a); tú, que lo(la) has redimido, aviva en él (ella) la esperanza de su salvación y conforta su cuerpo y su alma. Tú que vives y reinas por los siglos de los siglos.`,
      en: `Lord Jesus Christ, you chose to share our human nature, to redeem all people, and to heal the sick. Look with compassion upon your servant ${name}, whom we have anointed in your name with this holy oil for the healing of his (her) body and spirit. Support him (her) with your power, comfort him (her) with your protection, and give him (her) the strength to fight against evil. Since you have given him (her) a share in your own passion, help him (her) to find hope in suffering, for you are Lord for ever and ever.`,
    }),
  },
  {
    n: 148,
    title: { es: 'Unción junto con el Viático (n. 148)', en: 'Before Viaticum (n. 148)' },
    text: (name) => ({
      es: `Padre de misericordia y Dios de todo consuelo, mira con amor a tu hijo(a) ${name}, que en su angustia pone en ti toda su esperanza; alivíalo(la) con la gracia de la santa Unción y reanímalo(la) con el Cuerpo y la Sangre de tu Hijo, Viático para la vida eterna. Por Jesucristo, nuestro Señor.`,
      en: `All-powerful and merciful God, look kindly upon your servant ${name}, who places all his (her) trust in you. Comfort him (her) with the grace of this holy anointing and strengthen him (her) with the Body and Blood of your Son as Viaticum for eternal life. Through Christ our Lord.`,
    }),
  },
  {
    n: 149,
    title: { es: 'Para uno que está en agonía (n. 149)', en: 'For One Near Death (n. 149)' },
    text: (name) => ({
      es: `Padre misericordioso, tú que conoces hasta dónde llega la buena voluntad del hombre, tú que siempre estás dispuesto a olvidar nuestras culpas, tú que nunca niegas el perdón a los que acuden a ti, compadécete de tu hijo(a) ${name}, que se debate en la agonía. Te pedimos que, ungido(a) con el óleo santo y ayudado(a) por la oración de nuestra fe, se vea aliviado(a) en su cuerpo y en su alma, obtenga el perdón de sus pecados y sienta la fortaleza de tu amor. Por Jesucristo, tu Hijo, que venció a la muerte y nos abrió las puertas de la vida y contigo vive y reina por los siglos de los siglos.`,
      en: `Father of mercy, you know our human frailty and are always ready to pardon those who turn to you. Have compassion on your servant ${name} in this time of agony. Anointed with holy oil and sustained by our prayer of faith, may he (she) be comforted in body and soul, receive the forgiveness of all sins, and feel the strength of your love. Through Christ our Lord.`,
    }),
  },
];

export const ORACIONES_FINAL_COMUNION: { n: number; text: BiText }[] = [
  {
    n: 107,
    text: {
      es: 'Señor, Padre santo, Dios todopoderoso y eterno, te suplicamos con fe viva que el Cuerpo (la Sangre) de nuestro Señor Jesucristo, tu Hijo, que nuestro hermano (nuestra hermana) acaba de recibir, le conceda la salud corporal y la salvación eterna. Por Jesucristo, nuestro Señor.',
      en: 'Lord, holy Father, almighty and eternal God, we confidently ask you that the Body (and Blood) of Christ our Lord, which our brother (sister) has just received, may bring him (her) lasting healing in body and soul. Through Christ our Lord.',
    },
  },
  {
    n: 108,
    text: {
      es: 'Señor, que por el misterio pascual de tu Hijo realizaste la redención de los hombres, concédenos avanzar por el camino de la salvación a quienes, celebrando los sacramentos, proclamamos con fe la muerte y resurrección de Cristo. Él, que vive y reina por los siglos de los siglos.',
      en: 'Lord, by the paschal mystery of your Son you accomplished our redemption; grant that we who proclaim in faith the death and resurrection of Christ may ever advance along the way of salvation. Through Christ our Lord.',
    },
  },
  {
    n: 109,
    text: {
      es: 'Oh Dios, que has querido hacernos partícipes de un mismo pan y de un mismo cáliz, concédenos vivir tan unidos en Cristo que fructifiquemos con gozo para la salvación del mundo. Por Jesucristo, nuestro Señor.',
      en: 'O God, who have made us sharers in the one bread and the one cup, grant that living united in Christ we may joyfully bear fruit for the salvation of the world. Through Christ our Lord.',
    },
  },
  {
    n: 110,
    text: {
      es: 'Alimentados con esta Eucaristía, te hacemos presente, Señor, nuestra acción de gracias, implorando de tu misericordia que el Espíritu Santo mantenga siempre vivo el amor a la verdad en quienes han recibido la fuerza de lo alto. Por Jesucristo, nuestro Señor.',
      en: 'Nourished by this Eucharist, we offer you our thanks, O Lord, imploring your mercy that the Holy Spirit may keep alive the love of truth in those strengthened from on high. Through Christ our Lord.',
    },
  },
];

export const ORACIONES_FINAL_VIATICO: { n: number; text: (name: string) => BiText }[] = [
  {
    n: 194,
    text: (name) => ({
      es: `Dios todopoderoso, cuyo Hijo es para nosotros el camino, la verdad y la vida, mira con piedad a tu siervo(a) ${name}, y concédele que, confiando en tus promesas y fortalecido(a) con el Cuerpo y la Sangre de tu Hijo, llegue en paz a tu reino. Por Jesucristo, nuestro Señor.`,
      en: `God of all mercy, whose Son is for us the way, the truth, and the life, look kindly upon your servant ${name}; trusting in your promises and strengthened by the Body and Blood of your Son, may he (she) come in peace to your Kingdom. Through Christ our Lord.`,
    }),
  },
  {
    n: 195,
    text: (name) => ({
      es: `Señor, tú que eres la salvación eterna de los que creen en ti, concede a tu hijo(a) ${name} que, fortalecido(a) con el pan y el vino del Viático, llegue seguro(a) a tu reino de luz y de vida. Por Jesucristo, nuestro Señor.`,
      en: `Lord, eternal salvation of all who believe in you, grant that your servant ${name}, strengthened by the food of Viaticum, may arrive safely in your Kingdom of light and life. Through Christ our Lord.`,
    }),
  },
  {
    n: 196,
    text: () => ({
      es: 'Señor, Padre santo, Dios todopoderoso y eterno, te suplicamos con fe viva que el Cuerpo (la Sangre) de nuestro Señor Jesucristo, tu Hijo, que nuestro hermano (nuestra hermana) acaba de recibir, le conceda la salud corporal y la salvación eterna. Por Jesucristo, nuestro Señor.',
      en: 'Lord, holy Father, almighty and eternal God, we confidently ask that the Body (and Blood) of Christ your Son, which our brother (sister) has received, may grant him (her) healing and eternal salvation. Through Christ our Lord.',
    }),
  },
];

export const BENDICIONES_ENFERMOS: {
  n: string;
  title: BiText;
  lines: BiText[];
  final: BiText;
}[] = [
  {
    n: '112 / 151 / 197',
    title: { es: 'Bendición I · Trinitaria (nn. 112, 151, 197)', en: 'Blessing I · Trinitarian (nn. 112, 151, 197)' },
    lines: [
      { es: 'Que Dios Padre te bendiga.', en: 'May God the Father bless you.' },
      { es: 'Que el Hijo de Dios te devuelva la salud.', en: 'May God the Son heal you.' },
      { es: 'Que el Espíritu Santo te ilumine.', en: 'May God the Holy Spirit enlighten you.' },
      { es: 'Que el Señor proteja tu cuerpo y salve tu alma.', en: 'May the Lord guard your body and save your soul.' },
      { es: 'Que haga brillar su rostro sobre ti y te lleve a la vida eterna.', en: 'May he shine his face upon you and bring you to eternal life.' },
    ],
    final: {
      es: 'Y a todos ustedes, que están aquí presentes, los bendiga Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo.',
      en: 'And may almighty God bless all of you who are present here, the Father, and the Son, ✠ and the Holy Spirit.',
    },
  },
  {
    n: '113 / 152 / 198',
    title: { es: 'Bendición II · Jesucristo te guarde (nn. 113, 152, 198)', en: 'Blessing II · May Christ Protect You (nn. 113, 152, 198)' },
    lines: [
      { es: 'Jesucristo, el Señor, esté siempre a tu lado para defenderte.', en: 'May the Lord Jesus Christ be with you to protect you.' },
      { es: 'Que él vaya delante de ti para guiarte y vaya tras de ti para guardarte.', en: 'May he go before you to guide you and stand behind you to guard you.' },
      { es: 'Que él vele por ti, te sostenga y te bendiga.', en: 'May he look upon you, keep you, and bless you.' },
    ],
    final: {
      es: 'Y a todos ustedes, que están aquí presentes, los bendiga Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo.',
      en: 'And may almighty God bless all of you present here, the Father, and the Son, ✠ and the Holy Spirit.',
    },
  },
  {
    n: '114 / 153 / 199',
    title: { es: 'Bendición III · Sencilla (nn. 114, 153, 199)', en: 'Blessing III · Simple (nn. 114, 153, 199)' },
    lines: [],
    final: {
      es: 'La bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes y los acompañe siempre.',
      en: 'May the blessing of almighty God, the Father, and the Son, ✠ and the Holy Spirit, come down upon you and remain with you for ever.',
    },
  },
];
