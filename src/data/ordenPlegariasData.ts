import { BiText } from './ordenRitualData';

export const PLEGARIAS_ORDENACION = {
  obispo: {
    latinEssential:
      '«Et nunc effúnde super hunc eléctum eam virtútem, quae a te est, Spíritum principálem, quem dedísti dilécto Fílio tuo Iesu Christo, quem ipse donávit sanctis Apóstolis, qui constituérunt Ecclésiam per síngula loca, ut sanctuarium tuum, in glóriam et laudem indeficiéntem nóminis tui».',
    parte1: {
      es: 'Dios y Padre de nuestro Señor Jesucristo, Padre de misericordia y Dios de todo consuelo, que habitas en el cielo y te fijas en los humildes; que lo conoces todo antes de que exista.\n\nTú estableciste normas en tu Iglesia con tu palabra bienhechora. Desde el principio tú predestinaste un linaje justo de Abraham; nombraste príncipes y sacerdotes y no dejaste sin ministros tu santuario. Desde el principio del mundo te agrada ser glorificado por tus elegidos.',
      en: 'God and Father of our Lord Jesus Christ, Father of mercies and God of all consolation, who dwell on high and look upon the lowly, who know all things before they come to be,\n\nby your word of grace you have established the order of your Church. From the beginning you predestined the righteous people of Abraham; you appointed rulers and priests, and did not leave your sanctuary without ministers. From the foundation of the world it has pleased you to be glorified in those whom you have chosen.',
    },
    esencial: (plural: boolean): BiText => ({
      es: plural
        ? 'INFUNDE AHORA SOBRE ESTOS TUS ELEGIDOS LA FUERZA QUE DE TI PROCEDE: EL ESPÍRITU DE GOBIERNO QUE DISTE A TU AMADO HIJO JESUCRISTO, Y ÉL, A SU VEZ, COMUNICÓ A LOS SANTOS APÓSTOLES, QUIENES ESTABLECIERON LA IGLESIA COMO SANTUARIO TUYO EN CADA LUGAR, PARA GLORIA Y ALABANZA INCESANTE DE TU NOMBRE.'
        : 'INFUNDE AHORA SOBRE ESTE TU ELEGIDO LA FUERZA QUE DE TI PROCEDE: EL ESPÍRITU DE GOBIERNO QUE DISTE A TU AMADO HIJO JESUCRISTO, Y ÉL, A SU VEZ, COMUNICÓ A LOS SANTOS APÓSTOLES, QUIENES ESTABLECIERON LA IGLESIA COMO SANTUARIO TUYO EN CADA LUGAR, PARA GLORIA Y ALABANZA INCESANTE DE TU NOMBRE.',
      en: plural
        ? 'SO NOW POUR OUT UPON THESE CHOSEN ONES THAT POWER WHICH IS FROM YOU, THE GOVERNING SPIRIT WHOM YOU GAVE TO YOUR BELOVED SON, JESUS CHRIST, THE SPIRIT GIVEN BY HIM TO THE HOLY APOSTLES, WHO FOUNDED THE CHURCH IN EVERY PLACE TO BE YOUR TEMPLE FOR THE UNCEASING GLORY AND PRAISE OF YOUR NAME.'
        : 'SO NOW POUR OUT UPON THIS CHOSEN ONE THAT POWER WHICH IS FROM YOU, THE GOVERNING SPIRIT WHOM YOU GAVE TO YOUR BELOVED SON, JESUS CHRIST, THE SPIRIT GIVEN BY HIM TO THE HOLY APOSTLES, WHO FOUNDED THE CHURCH IN EVERY PLACE TO BE YOUR TEMPLE FOR THE UNCEASING GLORY AND PRAISE OF YOUR NAME.',
    }),
    parte2: (plural: boolean): BiText => ({
      es: plural
        ? 'Padre santo, tú que conoces los corazones, concede a estos servidores tuyos, a quienes elegiste para el episcopado, que sean buenos pastores de tu santa grey y ejerciten ante ti el sumo sacerdocio sirviéndote sin tacha día y noche; que atraigan tu favor sobre tu pueblo y ofrezcan los dones de tu santa Iglesia; que por la fuerza del Espíritu, que reciben como sumos sacerdotes y según tu mandato, tengan el poder de perdonar pecados; que distribuyan los ministerios y los oficios según tu voluntad, y desaten todo vínculo conforme al poder que diste a los Apóstoles; que por la mansedumbre y la pureza de corazón te sea grata su vida como sacrificio de suave olor, por medio de tu Hijo Jesucristo, por quien recibes la gloria, el poder y el honor, con el Espíritu, en la santa Iglesia, ahora y por los siglos de los siglos.'
        : 'Padre santo, tú que conoces los corazones, concede a este servidor tuyo, a quien elegiste para el episcopado, que sea un buen pastor de tu santa grey y ejercite ante ti el sumo sacerdocio sirviéndote sin tacha día y noche; que atraiga tu favor sobre tu pueblo y ofrezca los dones de tu santa Iglesia; que por la fuerza del Espíritu, que recibe como sumo sacerdote y según tu mandato, tenga el poder de perdonar pecados; que distribuya los ministerios y los oficios según tu voluntad, y desate todo vínculo conforme al poder que diste a los Apóstoles; que por la mansedumbre y la pureza de corazón te sea grata su vida como sacrificio de suave olor, por medio de tu Hijo Jesucristo, por quien recibes la gloria, el poder y el honor, con el Espíritu, en la santa Iglesia, ahora y por los siglos de los siglos.',
      en: plural
        ? 'Father, you know all hearts. You have chosen your servants for the office of Bishop. May they be shepherds to your holy flock, and high priests blameless in your sight, ministering to you night and day; may they always gain the blessing of your favor and offer the gifts of your holy Church. Through the Spirit who gives the grace of high priesthood, grant them the power to forgive sins as you have commanded, to assign ministries as you have decreed, and to loose from every bond by the authority which you gave to your Apostles. May they be pleasing to you by their gentleness and purity of heart, presenting a fragrant offering to you, through Jesus Christ, your Son, through whom glory and power and honor are yours with the Holy Spirit in your holy Church, now and for ever.'
        : 'Father, you know all hearts. You have chosen your servant for the office of Bishop. May he be a shepherd to your holy flock, and a high priest blameless in your sight, ministering to you night and day; may he always gain the blessing of your favor and offer the gifts of your holy Church. Through the Spirit who gives the grace of high priesthood, grant him the power to forgive sins as you have commanded, to assign ministries as you have decreed, and to loose from every bond by the authority which you gave to your Apostles. May he be pleasing to you by his gentleness and purity of heart, presenting a fragrant offering to you, through Jesus Christ, your Son, through whom glory and power and honor are yours with the Holy Spirit in your holy Church, now and for ever.',
    }),
  },

  presbitero: {
    latinEssential:
      '«Da, quaésumus, omnípotens Pater, in hos fámulos tuos presbytérii dignitátem; ínnova in viscéribus eorum Spíritum sanctitátis; accéptum a te, Deus, secúndi mériti munus obtíneant, censurámque morum exémplo suae conversatiónis insínuent».',
    parte1: (plural: boolean): BiText => ({
      es: `Asístenos, Señor, Padre Santo, Dios todopoderoso y eterno, autor de la dignidad humana y dispensador de todo don y gracia; por ti progresan tus criaturas y por ti se consolidan todas las cosas. Para formar el pueblo sacerdotal, tú dispones con la fuerza del Espíritu Santo en órdenes diversos a los ministros de tu Hijo Jesucristo.\n\nYa en la primera Alianza aumentaron los oficios, instituidos con signos sagrados. Cuando pusiste a Moisés y Aarón al frente de tu pueblo, para gobernarlo y santificarlo, les elegiste colaboradores, subordinados en orden y dignidad, que les acompañaran y secundaran. Así, en el desierto, diste parte del espíritu de Moisés, comunicándolo a los setenta varones prudentes, con los cuales gobernó más fácilmente a tu pueblo. Así también hiciste partícipes a los hijos de Aarón de la abundante plenitud otorgada a su padre para que un número suficiente de sacerdotes ofreciera, según la ley, los sacrificios, sombra de los bienes futuros.\n\nFinalmente, cuando llegó la plenitud de los tiempos, enviaste al mundo, Padre santo, a tu Hijo, Jesús, Apóstol y Pontífice de la fe que profesamos. Él, movido por el Espíritu Santo, se ofreció a ti como sacrificio sin mancha, y habiendo consagrado a los apóstoles con la verdad, los hizo partícipes de su misión; a ellos, a su vez, les diste colaboradores para anunciar y realizar por el mundo entero la obra de la salvación.\n\nTambién ahora, Señor, te pedimos nos concedas, como ayuda a nuestra limitación, ${plural ? 'estos colaboradores que necesitamos' : 'este colaborador que necesitamos'} para ejercer el sacerdocio apostólico.`,
      en: `Draw near, O Lord, holy Father, almighty and eternal God, author of human dignity: it is you who apportion all graces, through you everything makes progress, through you all things are made to stand firm. To form a priestly people you appoint ministers of Christ your Son by the power of the Holy Spirit, arranging them in different orders.\n\nAlready in the earlier covenant offices arose, established through mystical rites: when you set Moses and Aaron over your people to govern and sanctify them, you chose men next in rank and dignity to accompany them and assist them in their task. So in the desert you implanted the spirit of Moses in the hearts of seventy wise men, and with their help he ruled your people with greater ease. So also you shared among the sons of Aaron the fullness of their father’s power, that the service of the priests might be sufficient for the sacrifices of the tabernacle, which were a shadow of the good things to come.\n\nAt last, in the fullness of time, you sent your Son, Jesus, Apostle and High Priest of our confession, into the world. Through the Holy Spirit he offered himself to you as a spotless sacrifice, and made his Apostles, consecrated in the truth, sharers in his mission. You provided them also with companions to proclaim and carry out the work of salvation throughout the whole world.\n\nAnd now we beseech you, Lord, in our weakness, to grant us ${plural ? 'these helpers that we need' : 'this helper that we need'} to exercise the Priesthood that comes from the Apostles.`,
    }),
    esencial: (plural: boolean): BiText => ({
      es: plural
        ? 'TE PEDIMOS, PADRE TODOPODEROSO, QUE CONFIERAS A ESTOS SIERVOS TUYOS LA DIGNIDAD DEL PRESBITERADO; RENUEVA EN SUS CORAZONES EL ESPÍRITU DE SANTIDAD; RECIBAN DE TI EL SEGUNDO GRADO DEL MINISTERIO SACERDOTAL Y SEAN, CON SU CONDUCTA, EJEMPLO DE VIDA.'
        : 'TE PEDIMOS, PADRE TODOPODEROSO, QUE CONFIERAS A ESTE SIERVO TUYO LA DIGNIDAD DEL PRESBITERADO; RENUEVA EN SU CORAZÓN EL ESPÍRITU DE SANTIDAD; RECIBA DE TI EL SEGUNDO GRADO DEL MINISTERIO SACERDOTAL Y SEA, CON SU CONDUCTA, EJEMPLO DE VIDA.',
      en: plural
        ? 'GRANT, WE PRAY, ALMIGHTY FATHER, TO THESE YOUR SERVANTS THE DIGNITY OF THE PRIESTHOOD; RENEW DEEP WITHIN THEM THE SPIRIT OF HOLINESS; MAY THEY HITHERTO POSSESS THIS OFFICE WHICH THEY ACCEPT FROM YOU, O GOD, AND WHICH IS NEXT IN RANK TO THE OFFICE OF BISHOP; AND BY THE EXAMPLE OF THEIR MANNER OF LIFE, MAY THEY INSTILL RIGHT CONDUCT.'
        : 'GRANT, WE PRAY, ALMIGHTY FATHER, TO THIS YOUR SERVANT THE DIGNITY OF THE PRIESTHOOD; RENEW DEEP WITHIN HIM THE SPIRIT OF HOLINESS; MAY HE HITHERTO POSSESS THIS OFFICE WHICH HE ACCEPTS FROM YOU, O GOD, AND WHICH IS NEXT IN RANK TO THE OFFICE OF BISHOP; AND BY THE EXAMPLE OF HIS MANNER OF LIFE, MAY HE INSTILL RIGHT CONDUCT.',
    }),
    parte2: (plural: boolean): BiText => ({
      es: plural
        ? 'Sean honrados colaboradores del Orden de los Obispos, para que por su predicación, y con la gracia del Espíritu Santo, la palabra del Evangelio dé fruto en el corazón de los hombres, y llegue hasta los confines del orbe. Sean con nosotros fieles dispensadores de tus misterios, para que tu pueblo se renueve con el baño del nuevo nacimiento, y se alimente de tu altar; para que los pecados sean reconciliados y sean confortados los enfermos.\n\nQue en comunión con nosotros, Señor, imploren tu misericordia por el pueblo que se les confía y en favor del mundo entero. Así todas las naciones, congregadas en Cristo, formarán un único pueblo tuyo que alcanzará su plenitud en tu Reino. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.'
        : 'Sea honrado colaborador del Orden de los Obispos, para que por su predicación, y con la gracia del Espíritu Santo, la palabra del Evangelio dé fruto en el corazón de los hombres, y llegue hasta los confines del orbe. Sea con nosotros fiel dispensador de tus misterios, para que tu pueblo se renueve con el baño del nuevo nacimiento, y se alimente de tu altar; para que los pecados sean reconciliados y sean confortados los enfermos.\n\nQue en comunión con nosotros, Señor, implore tu misericordia por el pueblo que se le confía y en favor del mundo entero. Así todas las naciones, congregadas en Cristo, formarán un único pueblo tuyo que alcanzará su plenitud en tu Reino. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.',
      en: plural
        ? 'May they be worthy co-workers with our Order, so that by their preaching and through the grace of the Holy Spirit the words of the Gospel may bear fruit in human hearts and reach even to the ends of the earth. Together with us, may they be faithful stewards of your mysteries, so that your people may be renewed in the waters of rebirth and nourished from your altar; so that sinners may be reconciled and the sick raised up.\n\nMay they be joined with us, Lord, in imploring your mercy for the people entrusted to their care and for all the world. And so may the full number of the nations, gathered together in Christ, be transformed into your one people and made perfect in your Kingdom. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.'
        : 'May he be a worthy co-worker with our Order, so that by his preaching and through the grace of the Holy Spirit the words of the Gospel may bear fruit in human hearts and reach even to the ends of the earth. Together with us, may he be a faithful steward of your mysteries, so that your people may be renewed in the waters of rebirth and nourished from your altar; so that sinners may be reconciled and the sick raised up.\n\nMay he be joined with us, Lord, in imploring your mercy for the people entrusted to his care and for all the world. And so may the full number of the nations, gathered together in Christ, be transformed into your one people and made perfect in your Kingdom. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
    }),
  },

  diacono: {
    latinEssential:
      '«Emítte in eos, Dómine, quaésumus, Spíritum Sanctum, quo in opus ministérii fidéliter exsequéndi múnere septifórmis tuae grátiae roboréntur».',
    parte1: (plural: boolean): BiText => ({
      es: `Asístenos, Dios todopoderoso, de quien procede toda gracia, que estableces los ministerios regulando sus órdenes; inmutable en ti mismo, todo lo renuevas; por Jesucristo, Hijo tuyo y Señor nuestro —palabra, sabiduría y fuerza tuya—, con providencia eterna todo lo proyectas y concedes en cada momento cuanto conviene.\n\nA tu Iglesia, cuerpo de Cristo, enriquecida con dones celestes variados, articulada con miembros distintos y unificada con admirable estructura por la acción del Espíritu Santo, la haces crecer y dilatarse como templo nuevo y grandioso. Como un día elegiste a los levitas para servir en el primitivo tabernáculo, así ahora has establecido tres órdenes de ministros encargados de tu servicio.\n\nAsí también, en los comienzos de la Iglesia, los apóstoles de tu Hijo, movidos por el Espíritu Santo, eligieron, como auxiliares suyos en el ministerio cotidiano, a siete varones acreditados ante el pueblo, a quienes, orando e imponiéndoles las manos, les confiaron el cuidado de los pobres, a fin de poder ellos entregarse con mayor empeño a la oración y a la predicación de la palabra.\n\nTe suplicamos, Señor, que atiendas propicio ${plural ? 'a estos tus siervos, a quienes consagramos' : 'a este tu siervo, a quien consagramos'} humildemente para el orden del diaconado y el servicio de tu altar.`,
      en: `Draw near, we pray, almighty God, giver of every grace, who apportion every order and assign every office: while remaining unchanged, you make all things new, and in your eternal providence make provision for every age, through your Word, your Power, and your Wisdom, Jesus Christ, your Son, our Lord.\n\nYou grant that the Church, his Body, adorned with manifold heavenly graces, drawn together in the diversity of its members, and united by a wondrous bond through the Holy Spirit, should grow and spread forth to build up a new temple. And as once you chose the sons of Levi to minister in the former tabernacle, so now you establish three ranks of ministers in their sacred offices to serve in your name.\n\nThus, in the first days of your Church, under the inspiration of the Holy Spirit, the Apostles of your Son appointed seven men of good repute to assist them in the daily ministry, so that they themselves might be more free for prayer and preaching of the word. By prayer and the laying on of hands, they entrusted to those chosen men the ministry of serving at tables.\n\nWe beseech you, Lord: look with favor on ${plural ? 'these servants of yours' : 'this servant of yours'}, whom we humbly dedicate to the office of Deacon, to minister at your holy altar.`,
    }),
    esencial: (plural: boolean): BiText => ({
      es: plural
        ? 'ENVÍA SOBRE ELLOS, SEÑOR, EL ESPÍRITU SANTO, PARA QUE, FORTALECIDOS CON TU GRACIA DE LOS SIETE DONES, DESEMPEÑEN CON FIDELIDAD EL MINISTERIO.'
        : 'ENVÍA SOBRE ÉL, SEÑOR, EL ESPÍRITU SANTO, PARA QUE, FORTALECIDO CON TU GRACIA DE LOS SIETE DONES, DESEMPEÑE CON FIDELIDAD EL MINISTERIO.',
      en: plural
        ? 'SEND FORTH UPON THEM, LORD, WE PRAY, THE HOLY SPIRIT, THAT THEY MAY BE STRENGTHENED BY THE GIFT OF YOUR SEVENFOLD GRACE FOR THE FAITHFUL CARRYING OUT OF THE WORK OF THE MINISTRY.'
        : 'SEND FORTH UPON HIM, LORD, WE PRAY, THE HOLY SPIRIT, THAT HE MAY BE STRENGTHENED BY THE GIFT OF YOUR SEVENFOLD GRACE FOR THE FAITHFUL CARRYING OUT OF THE WORK OF THE MINISTRY.',
    }),
    parte2: (plural: boolean): BiText => ({
      es: plural
        ? 'Que resplandezca en ellos un estilo de vida evangélica, un amor sincero, solicitud por pobres y enfermos, una autoridad discreta, una pureza sin tacha y una observancia de sus obligaciones espirituales.\n\nQue tus mandamientos, Señor, se vean reflejados en sus costumbres, y que el ejemplo de su vida suscite la imitación del pueblo santo; que, manifestando el testimonio de su buena conciencia, perseveren firmes y constantes con Cristo, de forma que, imitando en la tierra a tu Hijo, que no vino a ser servido sino a servir, merezcan reinar con él en el cielo. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.'
        : 'Que resplandezca en él un estilo de vida evangélica, un amor sincero, solicitud por pobres y enfermos, una autoridad discreta, una pureza sin tacha y una observancia de sus obligaciones espirituales.\n\nQue tus mandamientos, Señor, se vean reflejados en sus costumbres, y que el ejemplo de su vida suscite la imitación del pueblo santo; que, manifestando el testimonio de su buena conciencia, persevere firme y constante con Cristo, de forma que, imitando en la tierra a tu Hijo, que no vino a ser servido sino a servir, merezca reinar con él en el cielo. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.',
      en: plural
        ? 'May every evangelical virtue abound in them: unfeigned love, concern for the sick and poor, unassuming authority, the purity of innocence, and the observance of spiritual discipline.\n\nMay your commandments shine forth in their conduct, that by the example of their way of life they may inspire the imitation of your holy people. In offering the witness of a clear conscience, may they remain strong and steadfast in Christ, so that by imitating on earth your Son, who came not to be served but to serve, they may be found worthy to reign in heaven with him, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.'
        : 'May every evangelical virtue abound in him: unfeigned love, concern for the sick and poor, unassuming authority, the purity of innocence, and the observance of spiritual discipline.\n\nMay your commandments shine forth in his conduct, that by the example of his way of life he may inspire the imitation of your holy people. In offering the witness of a clear conscience, may he remain strong and steadfast in Christ, so that by imitating on earth your Son, who came not to be served but to serve, he may be found worthy to reign in heaven with him, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
    }),
  },
};

export const BENDICIONES_ORDENACION = {
  obispoPorOrdenado: [
    {
      es: 'Dios nuestro, que con tu perdón renuevas a tu pueblo y con tu amor lo gobiernas, concede que el Espíritu de sabiduría abunde en quienes han recibido la misión de gobernar tu Iglesia, para que el bien de las ovejas sirva de gozo eterno a los pastores.',
      en: 'O God, who renew your people by your forgiveness and govern them with love, grant that the Spirit of wisdom may abound in those given the mission to shepherd your Church, so that the well-being of the flock may be the eternal joy of its pastors.',
    },
    {
      es: 'Tú que con tu poder dispones el número de nuestros días y el curso de los tiempos, mira benévolo mi humilde servicio y concede tu paz a nuestros días.',
      en: 'You who by your power order the number of our days and the course of the ages, look favorably upon my humble service and grant peace to our days.',
    },
    {
      es: 'Bendice el ministerio que he recibido por tu gracia, y pues me has elevado al Orden episcopal, hazme grato a ti por mis buenas obras; y que el corazón del pueblo y del Obispo tengan un mismo querer, para que no falte al pastor la obediencia de su rebaño, ni al rebaño el cuidado de su pastor.',
      en: 'Bless the ministry I have received by your grace; make me pleasing to you in good works, and unite the hearts of people and Bishop in one will, so that neither obedience to the shepherd nor the shepherd’s care for the flock may ever fail.',
    },
  ],
  obispoPorPrincipal: (plural: boolean): BiText[] => [
    {
      es: plural
        ? 'Que el Señor los bendiga y los guarde, y pues los hizo Pontífices de su pueblo, les conceda felicidad en este mundo y el gozo en el reino eterno.'
        : 'Que el Señor te bendiga y te guarde, y pues te hizo Pontífice de su pueblo, te conceda felicidad en este mundo y el gozo en el reino eterno.',
      en: 'May the Lord bless and keep you, and since he has made you High Priests of his people, grant you happiness in this life and joy in the eternal Kingdom.',
    },
    {
      es: plural
        ? 'Que el Señor les conceda por muchos años gobernar felizmente, con su providencia y bajo su cuidado, al clero y al pueblo que ha querido reunir en torno de ustedes.'
        : 'Que el Señor te conceda por muchos años gobernar felizmente, con su providencia y bajo tu cuidado, al clero y al pueblo que ha querido reunir en torno tuyo.',
      en: 'May the Lord grant you many fruitful years to govern with his providence the clergy and people gathered around you.',
    },
    {
      es: plural
        ? 'Y que su pueblo, obedeciendo los preceptos divinos, superando toda adversidad, abundando en el bien obrar y respetando fielmente su ministerio, goce de paz en este mundo y merezca reunirse con ustedes en la asamblea de los santos en el cielo.'
        : 'Y que tu pueblo, obedeciendo los preceptos divinos, superando toda adversidad, abundando en el bien obrar y respetando fielmente tu ministerio, goce de paz en este mundo y merezca reunirse contigo en la asamblea de los santos en el cielo.',
      en: 'And may your people, obeying God’s precepts and honoring your ministry, enjoy peace in this world and be united with you in the assembly of the saints in heaven.',
    },
  ],
  presbitero: (plural: boolean): BiText[] => [
    {
      es: plural
        ? 'Que Dios, que dirige y gobierna la Iglesia, los proteja continuamente con su gracia a fin de que cumplan fielmente el ministerio presbiteral.'
        : 'Que Dios, que dirige y gobierna la Iglesia, te proteja continuamente con su gracia a fin de que cumplas fielmente el ministerio presbiteral.',
      en: 'May God, who rules and guides the Church, protect you continually with his grace so that you may faithfully fulfill the priestly ministry.',
    },
    {
      es: plural
        ? 'Que él los haga en el mundo servidores y testigos de la verdad y del amor divino y ministros fieles de la reconciliación.'
        : 'Que él te haga en el mundo servidor y testigo de la verdad y del amor divino y ministro fiel de la reconciliación.',
      en: 'May he make you servants and witnesses of divine truth and love in the world, and faithful ministers of reconciliation.',
    },
    {
      es: plural
        ? 'Que los haga verdaderos pastores que distribuyan a los fieles la Palabra de la vida y el Pan vivo, para que crezcan en la unidad del cuerpo de Cristo.'
        : 'Que te haga verdadero pastor que distribuya a los fieles la Palabra de la vida y el Pan vivo, para que crezcan en la unidad del cuerpo de Cristo.',
      en: 'May he make you true shepherds who distribute to the faithful the Bread of life and the Word of life, that they may grow in the unity of the Body of Christ.',
    },
  ],
  diacono: (plural: boolean): BiText[] => [
    {
      es: plural
        ? 'Que Dios, que los ha llamado al servicio de los hombres en su Iglesia, les conceda un gran celo apostólico hacia todos, especialmente hacia los pobres y afligidos.'
        : 'Que Dios, que te ha llamado al servicio de los hombres en su Iglesia, te conceda un gran celo apostólico hacia todos, especialmente hacia los pobres y afligidos.',
      en: 'May God, who has called you to the service of others in his Church, give you great zeal for all, especially the afflicted and the poor.',
    },
    {
      es: plural
        ? 'Que él, que les ha confiado la misión de predicar el Evangelio y de servir al altar y a los hombres, los haga en el mundo ardientes testigos suyos y ministros de la caridad.'
        : 'Que él, que te ha confiado la misión de predicar el Evangelio y de servir al altar y a los hombres, te haga en el mundo ardiente testigo suyo y ministro de la caridad.',
      en: 'May he, who has entrusted you with preaching the Gospel of Christ and serving the altar, help you to live according to his word and be fervent witnesses of charity.',
    },
    {
      es: plural
        ? 'Que él, que los hizo dispensadores de sus sacramentos, les conceda ser imitadores de su Hijo Jesucristo para ser en el mundo ministros de la unidad y de la paz.'
        : 'Que él, que te hizo dispensador de sus sacramentos, te conceda ser imitador de su Hijo Jesucristo para ser en el mundo ministro de la unidad y de la paz.',
      en: 'May he, who has appointed you stewards of his mysteries, make you imitators of his Son Jesus Christ and ministers of unity and peace in the world.',
    },
  ],
};
