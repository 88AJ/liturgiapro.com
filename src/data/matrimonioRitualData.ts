export type MatrimonioFormId = 'A' | 'B' | 'C';

export interface BilingualText {
  es: string;
  en: string;
}

export interface MatrimonioFormularioData {
  id: MatrimonioFormId;
  label: BilingualText;
  numRange: string;
  nums: {
    acogida1: number;
    procesion: number;
    lugar: number;
    bendicionPadres: number;
    altar1: number;
    acogida2: number;
    saludoNovios2: number;
    altar2: number;
    signoCruz: number;
    monicion: number;
    normaMisa: number;
    colecta: number;
    palabra: number;
    leccionario: number;
    homilia: number;
    variosMatrimonios: number;
    monicionRito: number;
    escrutinio: number;
    consentimiento: number;
    consentimientoInt: number;
    confirmacion: number;
    aclamacion: number;
    velo: number;
    anillosModoA: number;
    anillosModoB: number;
    canto: number;
    oracionUniversal: number;
    ofrendasRubrica: number;
    ofrendas: number;
    prefacio: number;
    conmemoracion: number;
    bendicionIntroRub: number;
    arrodillan: number;
    bendicionInvitacion: number;
    bendicionOracion: number;
    seLevantan: number;
    paz: number;
    dosEspecies: number;
    poscomunion: number;
    bendicionFinal: number;
    acta: number;
  };
  monicion: BilingualText;
  colecta1: BilingualText;
  colecta2: BilingualText;
  lecturas: {
    primeraFuera: { ref: string; lema: BilingualText };
    salmoFuera: { ref: string; resp: BilingualText };
    primeraPascua: { ref: string; lema: BilingualText };
    salmoPascua: { ref: string; resp: BilingualText };
    segunda: { ref: string; lema: BilingualText };
    aleluya: { ref: string; verso: BilingualText };
    evangelio: { ref: string; lema: BilingualText };
  };
  oracionUniversal: {
    intro: BilingualText;
    peticiones: { es: string; en: string; optional?: boolean }[];
    conclusion: BilingualText;
  };
  ofrendas: BilingualText;
  prefacio: {
    titulo: BilingualText;
    texto: BilingualText;
  };
  bendicionInvitacion: BilingualText;
  bendicionNupcial: BilingualText;
  poscomunion: BilingualText;
  bendicionFinal: {
    triple: BilingualText[];
  };
}

export const MONICION_COMUN_OBIEN: BilingualText = {
  es: '{E} y {A}, la Iglesia participa de su alegría y los recibe cordialmente, junto con sus familiares y amigos, en el día en que van a unir para siempre sus vidas delante de Dios, nuestro Padre. Que el Señor los escuche en este día de gozo, les otorgue su bendición celestial y los proteja. Que les conceda los deseos de su corazón y atienda todas sus peticiones.',
  en: '{E} and {A}, the Church shares your joy and warmly welcomes you, together with your parents and friends, on the day when you unite your lives forever before God our Father. May the Lord hear you on this day of joy, send you help from heaven, and protect you. May he grant your hearts’ desire and fulfill every one of your prayers.',
};

export const MATRIMONIO_FORMULARIOS: Record<MatrimonioFormId, MatrimonioFormularioData> = {
  A: {
    id: 'A',
    label: { es: 'Formulario A (nn. 47–87)', en: 'Form A (nn. 47–87)' },
    numRange: 'nn. 47–87',
    nums: {
      acogida1: 47,
      procesion: 48,
      lugar: 49,
      bendicionPadres: 50,
      altar1: 51,
      acogida2: 52,
      saludoNovios2: 53,
      altar2: 54,
      signoCruz: 55,
      monicion: 56,
      normaMisa: 57,
      colecta: 58,
      palabra: 59,
      leccionario: 60,
      homilia: 61,
      variosMatrimonios: 62,
      monicionRito: 63,
      escrutinio: 64,
      consentimiento: 65,
      consentimientoInt: 66,
      confirmacion: 67,
      aclamacion: 68,
      velo: 69,
      anillosModoA: 70,
      anillosModoB: 71,
      canto: 72,
      oracionUniversal: 73,
      ofrendasRubrica: 74,
      ofrendas: 75,
      prefacio: 76,
      conmemoracion: 77,
      bendicionIntroRub: 78,
      arrodillan: 79,
      bendicionInvitacion: 80,
      bendicionOracion: 81,
      seLevantan: 82,
      paz: 83,
      dosEspecies: 84,
      poscomunion: 85,
      bendicionFinal: 86,
      acta: 87,
    },
    monicion: {
      es: 'Queridos hermanos: Llenos de alegría, nos hemos reunido en el nombre del Señor, para esta celebración, acompañando a {E} y {A} en el día en el que se disponen a celebrar el sacramento del Matrimonio. Para ellos este momento es de singular importancia. Por eso, acompañémoslos con nuestro cariño, amistad y oración fraterna. Escucharemos atentamente con ellos la palabra que Dios nos va a dirigir hoy. Después, como Iglesia, invocaremos a Dios Padre, unidos a su Hijo Jesucristo, Señor nuestro, para que acoja complacido a estos hijos suyos, los bendiga y les conceda vivir siempre unidos.',
      en: 'Dear brothers and sisters, we have come together joyfully in the name of the Lord to accompany {E} and {A} as they celebrate the Sacrament of Matrimony. For them this moment is of singular importance; let us support them with our affection, friendship, and brotherly prayer. Together we will listen attentively to the Word God speaks to us today, and then, as Church, invoke God our Father through his Son Jesus Christ our Lord, that he may graciously receive these his children, bless them, and keep them forever one.',
    },
    colecta1: {
      es: 'Escucha, Señor, nuestras súplicas y protege bondadosamente la institución del Matrimonio, a la que tú le asignaste la propagación del género humano, para que, lo que tú has unido, con tu ayuda se conserve. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.',
      en: 'Be attentive to our prayers, O Lord, and in your kindness uphold what you have established for the increase of the human race, so that the union you have created may be kept safe by your assistance. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
    },
    colecta2: {
      es: 'Dios nuestro, que al crear el género humano quisiste establecer la unión entre el hombre y la mujer, une en la fidelidad del amor a estos hijos tuyos [{E} y {A}], que van a contraer Matrimonio, para que siempre den testimonio con su vida del amor divino que hoy los trae a tu altar. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.',
      en: 'O God, who in creating the human race willed that man and wife should be one, join, we pray, in a bond of inseparable love these your servants [{E} and {A}] who are to be united in Matrimony, so that they may always bear witness in their lives to the divine love that brings them to your altar today. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
    },
    lecturas: {
      primeraFuera: {
        ref: 'Génesis 1, 26-28. 31',
        lema: { es: 'Hombre y mujer los creó.', en: 'Male and female he created them.' },
      },
      salmoFuera: {
        ref: 'Salmo 127 (128)',
        resp: {
          es: 'Dichoso el que pone su confianza en el Señor.',
          en: 'Blessed are those who fear the Lord.',
        },
      },
      primeraPascua: {
        ref: 'Hechos 2, 42-47',
        lema: {
          es: 'Vivían en comunión fraterna y celebraban la fracción del pan.',
          en: 'They devoted themselves to the communal life and the breaking of bread.',
        },
      },
      salmoPascua: {
        ref: 'Salmo 99 (100)',
        resp: {
          es: 'El Señor es nuestro Dios y nosotros su pueblo. Aleluya.',
          en: 'The Lord is our God and we are his people. Alleluia.',
        },
      },
      segunda: {
        ref: 'Efesios 5, 2. 25-32',
        lema: {
          es: 'Éste es un gran misterio, y yo lo refiero a Cristo y a la Iglesia.',
          en: 'This is a great mystery, and I speak in reference to Christ and the Church.',
        },
      },
      aleluya: {
        ref: 'Cfr. Sal 133 (134)',
        verso: {
          es: 'El Señor que hizo el cielo y la tierra los bendiga desde Sión.',
          en: 'May the Lord, maker of heaven and earth, bless you from Zion.',
        },
      },
      evangelio: {
        ref: 'San Mateo 19, 3-6',
        lema: {
          es: 'Lo que Dios ha unido, que no lo separe el hombre.',
          en: 'What God has joined together, let no one separate.',
        },
      },
    },
    oracionUniversal: {
      intro: {
        es: 'Hermanos: invoquemos ahora confiadamente a Dios Padre y pidámosle que escuche nuestra oración por los nuevos esposos {E} y {A}, por la Iglesia universal y por toda la familia humana.',
        en: 'Brothers and sisters, let us confidently call upon God our Father and ask him to hear our prayer for the newly married couple {E} and {A}, for the universal Church, and for the whole human family.',
      },
      peticiones: [
        {
          es: 'Para que Dios les conceda a {E} y {A} salud y paz, trabajo y alegría, roguemos al Señor.',
          en: 'That God may grant {E} and {A} health and peace, fruitful work and joy, let us pray to the Lord.',
        },
        {
          es: 'Para que, apoyados en la fuerza divina, hagan de su casa un hogar acogedor, verdadera Iglesia doméstica, roguemos al Señor.',
          en: 'That, sustained by divine strength, they may make their home a welcoming domestic Church, let us pray to the Lord.',
        },
        {
          es: 'Para que, viviendo en la intimidad de su hogar, no sean insensibles a las necesidades y sufrimientos de la gran familia humana, roguemos al Señor.',
          en: 'That in the intimacy of their home they may remain attentive to the needs and sufferings of the human family, let us pray to the Lord.',
        },
        {
          es: 'Para que sean padres responsables y sepan educar a sus hijos en la rectitud de carácter y en la integridad de la fe, roguemos al Señor.',
          en: 'That they may be responsible parents and raise their children in uprightness and integrity of faith, let us pray to the Lord.',
          optional: true,
        },
        {
          es: 'Para que las familias de {E} y {A} se alegren al contemplar el nuevo Matrimonio y vean en él el coronamiento de sus esfuerzos por educarlos, roguemos al Señor.',
          en: 'That the families of {E} and {A} may rejoice at this new Marriage as the crowning of their loving care, let us pray to the Lord.',
        },
        {
          es: 'Para que todos los familiares y amigos de los nuevos esposos, que los han precedido ya en la morada eterna, gocen de la felicidad sin fin en compañía de los santos, roguemos al Señor.',
          en: 'That all departed relatives and friends of the newlyweds may enjoy unending happiness with the saints, let us pray to the Lord.',
        },
        {
          es: 'Para que toda la familia humana sea cada día con mayor intensidad lugar de convivencia pacífica y cordial, y para que la Iglesia de Jesucristo sea cada vez más comunidad de fe, de oración y de caridad fraterna, roguemos al Señor.',
          en: 'That the whole human family may grow in peace and harmony, and the Church ever more be a community of faith, prayer, and fraternal charity, let us pray to the Lord.',
        },
      ],
      conclusion: {
        es: 'Señor Dios todopoderoso, que desde el principio del mundo santificaste la unión matrimonial, escucha nuestra oración y haz que los nuevos esposos {E} y {A} consigan con abundancia los bienes que para ellos te hemos pedido. Por Jesucristo, nuestro Señor.',
        en: 'Almighty Lord God, who from the beginning of the world sanctified the union of marriage, hear our prayer and grant that {E} and {A} may abundantly receive the blessings we have asked for them. Through Christ our Lord.',
      },
    },
    ofrendas: {
      es: 'Recibe, Señor, el sacrificio que te ofrecemos por esta unión sagrada; y ya que eres el autor de ella, sé también su protector y su guía. Por Jesucristo, nuestro Señor.',
      en: 'Receive, we pray, O Lord, the offering made on the occasion of this sealing of the sacred bond of Marriage, and, just as your goodness is its origin, may your providence guide its course. Through Christ our Lord.',
    },
    prefacio: {
      titulo: { es: 'Prefacio I del Matrimonio · La dignidad de la alianza nupcial', en: 'Preface I of Matrimony · The Dignity of the Marriage Covenant' },
      texto: {
        es: 'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nQue con el yugo suave del amor y el vínculo indisoluble de la paz, hiciste más fuerte la alianza nupcial, para que aumenten los hijos de tu adopción por la honesta fecundidad de los Matrimonios cristianos.\n\nTu providencia, Señor, y tu amor, lo dispusieron de manera tan admirable, que por medio del nacimiento de los niños adornas la tierra y, al hacerlos renacer por el Bautismo, haces crecer tu Iglesia. Por Cristo, Señor nuestro.\n\nPor él, con los ángeles y los santos, cantamos sin cesar el himno de tu gloria:',
        en: 'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor you have forged the covenant of marriage as a sweet yoke of harmony and an unbreakable bond of peace, so that the chaste and fruitful love of holy Matrimony may serve to increase the children you adopt as your own.\n\nBy your providence and grace, O Lord, you accomplish the wonder of this twofold design: that, while the birth of children brings beauty to the world, their rebirth in Baptism gives increase to the Church, through Christ our Lord.\n\nThrough him, with the Angels and all the Saints, we sing the hymn of your praise, as without end we acclaim:',
      },
    },
    bendicionInvitacion: {
      es: 'Queridos hermanos, roguemos humildemente al Señor que derrame la gracia de su bendición sobre estos hijos suyos ({E} y {A}), que acaban de contraer Matrimonio en Cristo, y a los que unió en santa alianza, [por el Sacramento del Cuerpo y de la Sangre de Cristo que van a recibir,] los haga perseverar en un mismo amor.',
      en: 'Dear brothers and sisters, let us humbly pray to the Lord that on these his servants ({E} and {A}), now married in Christ, he may mercifully pour out the blessing of his grace and make of one heart in love [by the Sacrament of Christ’s Body and Blood] those he has joined by a holy covenant.',
    },
    bendicionNupcial: {
      es: 'Dios nuestro, tú que con tu poder lo hiciste todo de la nada y, desde los principios de la creación, modelaste al hombre y a la mujer a tu imagen y semejanza, y constituiste a cada uno como ayuda y compañía inseparable del otro, de modo que no fueran dos seres sino uno solo, enseñándonos que nunca es lícito separar lo que tú quisiste unir;\n\nDios nuestro, tú que con un designio maravilloso consagraste la unión conyugal para prefigurar en ella la unión de Cristo y de la Iglesia;\n\nDios nuestro, tú que has querido la unión del hombre y la mujer y has bendecido esta comunidad, establecida desde el principio, con la única bendición que no fue abolida ni por la pena del pecado original, ni por el castigo del diluvio;\n\nmira con bondad a estos hijos tuyos que, unidos en Matrimonio, quieren que tu bendición los acompañe. Envía sobre ellos la gracia del Espíritu Santo para que tu amor, derramado en sus corazones, los haga permanecer fieles a su alianza conyugal.\n\nConcede a tu hija {A} el don del amor y de la paz y que siga siempre el ejemplo de las santas mujeres, cuya alabanza proclama la Escritura. Que confíe en ella el corazón de su esposo {E} y que, reconociéndola éste como compañera de igual dignidad y coheredera de la vida de la gracia, la respete debidamente y la ame siempre con el amor con que Cristo amó a su Iglesia.\n\nY ahora, Señor, te suplicamos que estos hijos tuyos permanezcan ligados a la fe y a tus mandamientos y que, fieles a un solo amor, sean ejemplares por la integridad de sus costumbres; que, fortalecidos con el Evangelio, sean testigos de Cristo delante de todos; [sean fecundos en hijos, padres intachables, vean ambos a los hijos de sus hijos] y, transcurrida una ancianidad feliz, alcancen la felicidad de los justos en el Reino de los cielos. Por Jesucristo, nuestro Señor.',
      en: 'O God, who by your mighty power created all things out of nothing, and, when you had set in place the beginnings of the universe, formed man and woman in your own image, making the woman an inseparable helpmate to the man, that they might no longer be two, but one flesh, and taught that what you were pleased to make one must never be divided;\n\nO God, who consecrated the bond of Marriage by so great a mystery that in the wedding covenant you foreshadowed the Sacrament of Christ and his Church;\n\nO God, by whom woman is joined to man and the companionship they had in the beginning is endowed with the one blessing not forfeited by original sin nor washed away by the flood;\n\nlook now with favor on these your servants, joined together in Marriage, who ask to be strengthened by your blessing. Send down on them the grace of the Holy Spirit and pour your love into their hearts, that they may remain faithful in the Marriage covenant.\n\nMay the grace of love and peace abide in your daughter {A}, and let her always follow the example of those holy women whose praises are sung in the Scriptures. May her husband {E} entrust his heart to her, so that, acknowledging her as his equal and his joint heir to the life of grace, he may show her due honor and cherish her always with the love that Christ has for his Church.\n\nAnd now, Lord, we implore you: may these your servants hold fast to the faith and keep your commandments; made one in the flesh, may they be blameless in all they do; and with the strength that comes from the Gospel, may they bear true witness to Christ before all; [may they be blessed with children, and prove themselves virtuous parents, who live to see their children’s children.] And grant that, reaching at last together the fullness of years, they may come to the life of the blessed in the Kingdom of heaven. Through Christ our Lord.',
    },
    poscomunion: {
      es: 'Dios y Padre nuestro, por medio de este sacrificio de salvación, protege con tu providencia a la nueva familia que has instituido y unifica en un mismo corazón a los que uniste en una santa alianza y has alimentado con un mismo pan y un mismo cáliz. Por Jesucristo, nuestro Señor.',
      en: 'By the power of this sacrifice, O Lord, accompany with your loving favor what in your providence you have instituted, so as to make of one heart in love those you have already joined in this holy union and replenished with the one Bread and the one Chalice. Through Christ our Lord.',
    },
    bendicionFinal: {
      triple: [
        {
          es: '{E} y {A}, que el eterno Padre los conserve unidos en el amor, para que la paz de Cristo habite en ustedes y permanezca en su hogar.',
          en: '{E} and {A}, may God the eternal Father keep you of one heart in love for one another, that the peace of Christ may dwell in you and abide always in your home.',
        },
        {
          es: 'Que tengan en los hijos una bendición, en los amigos un consuelo y en el trato con todos, una paz verdadera.',
          en: 'May you be blessed in your children, have solace in your friends, and enjoy true peace with everyone.',
        },
        {
          es: 'Que sean testigos del amor de Dios en el mundo, para que los pobres y afligidos, habiendo encontrado en ustedes ayuda y consuelo, los reciban con gratitud algún día en la casa eterna del Padre.',
          en: 'May you be witnesses in the world to God’s charity, so that the afflicted and needy who have known your kindness may one day receive you thankfully into the eternal dwelling of God.',
        },
      ],
    },
  },

  B: {
    id: 'B',
    label: { es: 'Formulario B (nn. 88–128)', en: 'Form B (nn. 88–128)' },
    numRange: 'nn. 88–128',
    nums: {
      acogida1: 88,
      procesion: 89,
      lugar: 90,
      bendicionPadres: 91,
      altar1: 92,
      acogida2: 93,
      saludoNovios2: 94,
      altar2: 95,
      signoCruz: 96,
      monicion: 97,
      normaMisa: 98,
      colecta: 99,
      palabra: 100,
      leccionario: 101,
      homilia: 102,
      variosMatrimonios: 103,
      monicionRito: 104,
      escrutinio: 105,
      consentimiento: 106,
      consentimientoInt: 107,
      confirmacion: 108,
      aclamacion: 109,
      velo: 110,
      anillosModoA: 111,
      anillosModoB: 112,
      canto: 113,
      oracionUniversal: 114,
      ofrendasRubrica: 115,
      ofrendas: 116,
      prefacio: 117,
      conmemoracion: 118,
      bendicionIntroRub: 119,
      arrodillan: 120,
      bendicionInvitacion: 121,
      bendicionOracion: 122,
      seLevantan: 123,
      paz: 124,
      dosEspecies: 125,
      poscomunion: 126,
      bendicionFinal: 127,
      acta: 128,
    },
    monicion: {
      es: 'Queridos novios y hermanos todos: El sacramento del Matrimonio que vamos a celebrar ante esta comunidad es un acontecimiento gozoso. Jesús, el Señor, y María, su madre, también compartieron con alegría la fiesta de unas bodas en Caná de Galilea. Con su presencia significaban cuánto bendice Dios el amor de un hombre y una mujer que se comprometen a construir un nuevo hogar en fidelidad. El agua convertida en vino, adelantando la hora del Maestro, es signo del amor que Jesús, el Esposo, profesa a la Iglesia, su Esposa, por la que derramó su sangre. Así también el amor de estos novios, santificado en el Matrimonio, se convierte en signo del amor de Cristo hacia la Iglesia. Acompañemos a {E} y {A} con nuestra oración ferviente, llena de fe.',
      en: 'Dear bride and groom, brothers and sisters: the Sacrament of Matrimony we are about to celebrate before this community is a joyful event. Jesus the Lord and Mary his Mother likewise shared joyfully in the wedding feast at Cana in Galilee, showing how richly God blesses the love of a man and a woman who pledge to build a faithful home. Let us accompany {E} and {A} with our fervent prayer of faith.',
    },
    colecta1: {
      es: 'Escucha, Señor, nuestras súplicas y derrama tu gracia sobre estos hijos tuyos {E} y {A}, que hoy se unen ante tu altar, para que se mantengan firmes en el amor que se profesan. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.',
      en: 'Hear our prayers, O Lord, and pour out your grace upon these your servants {E} and {A}, who unite today before your altar, that they may remain steadfast in the love they profess. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
    },
    colecta2: {
      es: 'Señor, tú que con un designio maravilloso consagraste la unión conyugal para prefigurar en ella la unión de Cristo con su Iglesia, concede a estos hijos tuyos que realicen en su vida de esposos este designio que conocen por la fe. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.',
      en: 'O God, who consecrated the bond of Marriage by so great a mystery that in the wedding covenant you foreshadowed the union of Christ and the Church, grant that these your servants may live out in their married life the mystery they acknowledge in faith. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
    },
    lecturas: {
      primeraFuera: {
        ref: 'Génesis 2, 18-24',
        lema: { es: 'Serán los dos una sola carne.', en: 'The two of them become one body.' },
      },
      salmoFuera: {
        ref: 'Salmo 148',
        resp: { es: 'Que todos alaben al Señor.', en: 'Let all praise the name of the Lord.' },
      },
      primeraPascua: {
        ref: 'Apocalipsis 21, 1-5',
        lema: {
          es: 'Engalanada como una novia que va a desposarse con su prometido.',
          en: 'Prepared as a bride adorned for her husband.',
        },
      },
      salmoPascua: {
        ref: 'Salmo 33 (34)',
        resp: {
          es: 'Bendigamos al Señor a todas horas. Aleluya.',
          en: 'I will bless the Lord at all times. Alleluia.',
        },
      },
      segunda: {
        ref: 'Efesios 4, 1-6',
        lema: { es: 'Un solo cuerpo y un solo Espíritu.', en: 'One Body and one Spirit.' },
      },
      aleluya: {
        ref: '1 Jn 4, 7',
        verso: {
          es: 'Todo el que ama ha nacido de Dios y conoce a Dios.',
          en: 'Everyone who loves is begotten by God and knows God.',
        },
      },
      evangelio: {
        ref: 'San Marcos 10, 6-9',
        lema: { es: 'Ya no son dos, sino una sola carne.', en: 'They are no longer two, but one flesh.' },
      },
    },
    oracionUniversal: {
      intro: {
        es: 'Hermanos: invoquemos ahora confiadamente a Dios Padre y pidámosle que llene con sus dones a estos nuevos esposos y mire con bondad a toda la familia humana.',
        en: 'Brothers and sisters, let us confidently call upon God our Father, asking him to fill these newlyweds with his gifts and look kindly upon the whole human family.',
      },
      peticiones: [
        {
          es: 'Para que la unión de {E} y {A} llegue a ser para todos signo vivo del amor de Jesús por su Iglesia, roguemos al Señor.',
          en: 'That the union of {E} and {A} may become for all a living sign of Christ’s love for his Church, let us pray to the Lord.',
        },
        {
          es: 'Para que vivan siempre en la fidelidad que hoy se han prometido y su amor no decaiga nunca, roguemos al Señor.',
          en: 'That they may always live in the fidelity they have promised today and never let their love grow cold, let us pray to the Lord.',
        },
        {
          es: 'Para que su Matrimonio se vea enriquecido con una descendencia feliz que sea alegría para el mundo y gozo para su hogar, roguemos al Señor.',
          en: 'That their Marriage may be blessed with children who bring joy to their home and to the world, let us pray to the Lord.',
          optional: true,
        },
        {
          es: 'Para que los familiares y amigos de los nuevos esposos participen de su alegría, aquí en la tierra, y los difuntos que ellos amaban gocen de la felicidad del Reino de Dios, roguemos al Señor.',
          en: 'That their relatives and friends may share their joy on earth, and their beloved dead rejoice in God’s Kingdom, let us pray to the Lord.',
        },
        {
          es: 'Para que el Señor, en su gran misericordia, bendiga a su Iglesia, santifique a sus ministros, sea ayuda de los que sufren y llene el mundo entero con sus dones, roguemos al Señor.',
          en: 'That the Lord may bless his Church, sanctify her ministers, aid those who suffer, and fill the world with his gifts, let us pray to the Lord.',
        },
      ],
      conclusion: {
        es: 'Escucha, Señor, nuestras oraciones y concede con abundancia a los nuevos esposos {E} y {A} los bienes que para ellos te hemos pedido. Por Jesucristo, nuestro Señor.',
        en: 'Hear our prayers, O Lord, and grant abundantly to the newly married couple {E} and {A} the blessings we have asked for them. Through Christ our Lord.',
      },
    },
    ofrendas: {
      es: 'Recibe en tu bondad, Señor, los dones que te presentamos con alegría, y protege con tu amor paterno a quienes uniste con el sacramento del Matrimonio. Por Jesucristo, nuestro Señor.',
      en: 'Receive in your kindness, O Lord, the gifts we joyfully bring before you, and watch with a father’s care over those you have joined in the Sacrament of Matrimony. Through Christ our Lord.',
    },
    prefacio: {
      titulo: { es: 'Prefacio II del Matrimonio · La gran dignidad del sacramento del Matrimonio', en: 'Preface II of Matrimony · The Great Sacrament of Matrimony' },
      texto: {
        es: 'En verdad es justo y necesario, es nuestro deber y salvación darte gracias, siempre y en todo lugar, Señor, Padre Santo, Dios todopoderoso y eterno.\n\nPorque estableciste con tu pueblo una nueva alianza, para hacer partícipes en Cristo de la naturaleza divina y coherederos de su gloria, a los que redimiste por el misterio de su muerte y resurrección.\n\nY quisiste darnos a entender esta gracia de tu liberalidad en la unión del hombre y la mujer, para que el sacramento que ahora celebramos nos recuerde el designio inefable de tu amor.\n\nPor eso, con los ángeles y los santos, cantamos sin cesar el himno de tu gloria:',
        en: 'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor you have made a new covenant with your people, so that, redeemed by the mystery of Christ’s Death and Resurrection, we might share in the divine nature and be joint heirs with him in heavenly glory.\n\nYou have chosen to reveal this rich outpouring of your grace in the union of husband and wife, so that the Sacrament we celebrate may call to mind the ineffable plan of your love.\n\nAnd so, with the Angels and all the Saints, we praise you, and without end we acclaim:',
      },
    },
    bendicionInvitacion: {
      es: 'Pidamos a Dios que estos esposos que han venido al altar para unirse en Matrimonio, [por la participación del Cuerpo y de la Sangre de Cristo,] vivan siempre unidos por el amor.',
      en: 'Let us pray to the Lord for {E} and {A}, who come to God’s altar at the beginning of their married life, that they may always be united in love [through sharing in the Body and Blood of Christ].',
    },
    bendicionNupcial: {
      es: 'Padre santo, que hiciste a los hombres a imagen tuya y los creaste varón y mujer para que, unidos en la carne y en el espíritu, fueran colaboradores de tu creación.\n\nSeñor, tú que para revelarnos el designio de tu amor, quisiste dejarnos en el amor de los esposos un bosquejo de la alianza que hiciste con tu pueblo, a fin de que, completado con el sacramento, en la unión conyugal de tus fieles quedara patente el misterio nupcial de Cristo y de la Iglesia.\n\nExtiende sobre estos hijos tuyos {E} y {A} tu mano amorosa e infunde en sus corazones la fuerza del Espíritu Santo. Concédeles, Señor, que en la comunidad sacramental que hoy inician, se comuniquen los dones de tu amor y, siendo el uno para el otro signo de tu presencia, sean un solo corazón y un solo espíritu.\n\nConcédeles también que sepan conservar y proteger su nuevo hogar [y formen a sus hijos según el Evangelio, para que, así, puedan éstos algún día incorporarse para siempre a tu familia celestial.]\n\nColma de bendiciones a tu hija {A}, para que pueda cumplir sus deberes de esposa [y madre.] Dé calor a su hogar con su amor puro y con su afabilidad lo adorne. Bendice también a tu hijo {E}, para que cumpla dignamente su misión de esposo fiel [y de padre providente.]\n\nConcede, Padre santo, a estos hijos tuyos que han unido sus vidas ante ti y quieren ahora, por primera vez como esposos, acercarse a tu mesa, participar algún día alegremente del banquete celestial. Por Jesucristo, nuestro Señor.',
      en: 'Holy Father, who formed man in your own image, male and female you created them, so that as husband and wife, united in body and heart, they might fulfill their calling in the world;\n\nO God, who, to reveal the great design you formed in your love, willed that the love of spouses for each other should foreshadow the covenant you graciously made with your people, so that, by fulfillment of the sacramental sign, the mystical marriage of Christ with his Church might become manifest in the union of husband and wife among your faithful;\n\ngraciously stretch out your right hand over these your servants {E} and {A}, we pray, and pour into their hearts the power of the Holy Spirit. Grant, O Lord, that, as they enter upon this sacramental union, they may share with one another the gifts of your love and, by being for each other a sign of your presence, become one heart and one mind.\n\nMay they also sustain, O Lord, by their deeds the home they are forming [and prepare their children to become members of your heavenly household by raising them in the way of the Gospel.]\n\nGraciously crown with your blessings your daughter {A}, so that, by being a good wife [and mother], she may bring warmth to her home with a love that is pure and adorn it with welcoming graciousness. Bestow a heavenly blessing also, O Lord, on {E}, your servant, that he may be a worthy, good, and faithful husband [and a provident father.]\n\nGrant, holy Father, that, desiring to approach your table as a couple joined in Marriage in your presence, they may one day have the joy of taking part in your great banquet in heaven. Through Christ our Lord.',
    },
    poscomunion: {
      es: 'Tú que nos has permitido participar de tu mesa, concede, Señor, a {E} y {A}, que acaban de unir sus vidas por el sacramento del Matrimonio, permanecer siempre fieles a ti y dar testimonio de tu amor ante los hombres. Por Jesucristo, nuestro Señor.',
      en: 'Having been made partakers at your table, we pray, O Lord, that {E} and {A}, who are united by the Sacrament of Matrimony, may always hold fast to you and proclaim your name to the world. Through Christ our Lord.',
    },
    bendicionFinal: {
      triple: [
        {
          es: '{E} y {A}, que Dios todopoderoso les conceda participar de su alegría y los bendiga en sus hijos.',
          en: '{E} and {A}, may God the almighty Father give you his joy and bless you in your children.',
        },
        {
          es: 'Que el Hijo unigénito de Dios esté junto a ustedes en sus penas y en sus alegrías.',
          en: 'May the only-begotten Son of God stand by you with compassion in good times and in bad.',
        },
        {
          es: 'Que el Espíritu Santo de Dios habite en ustedes y los llene de su amor.',
          en: 'May the Holy Spirit of God always pour forth his love into your hearts.',
        },
      ],
    },
  },

  C: {
    id: 'C',
    label: { es: 'Formulario C (nn. 129–169)', en: 'Form C (nn. 129–169)' },
    numRange: 'nn. 129–169',
    nums: {
      acogida1: 129,
      procesion: 130,
      lugar: 131,
      bendicionPadres: 132,
      altar1: 133,
      acogida2: 134,
      saludoNovios2: 135,
      altar2: 136,
      signoCruz: 137,
      monicion: 138,
      normaMisa: 139,
      colecta: 140,
      palabra: 141,
      leccionario: 142,
      homilia: 143,
      variosMatrimonios: 144,
      monicionRito: 145,
      escrutinio: 146,
      consentimiento: 147,
      consentimientoInt: 148,
      confirmacion: 149,
      aclamacion: 150,
      velo: 151,
      anillosModoA: 152,
      anillosModoB: 153,
      canto: 154,
      oracionUniversal: 155,
      ofrendasRubrica: 156,
      ofrendas: 157,
      prefacio: 158,
      conmemoracion: 159,
      bendicionIntroRub: 160,
      arrodillan: 161,
      bendicionInvitacion: 162,
      bendicionOracion: 163,
      seLevantan: 164,
      paz: 165,
      dosEspecies: 166,
      poscomunion: 167,
      bendicionFinal: 168,
      acta: 169,
    },
    monicion: {
      es: 'Queridos hermanos que hoy acompañan a {E} y {A} en la celebración de su Matrimonio: sean bienvenidos.\n\nLa Iglesia, que es la Esposa fiel de Jesucristo, acoge llena de alegría a estos novios, que quieren unir sus vidas por el sacramento del Matrimonio, y los acompaña con su oración llena de fe. El Espíritu Santo, fuente de vida, los ayudará a vivir desde hoy su entrega mutua con un amor siempre fiel. Con su gracia, les será posible vivir su vida matrimonial, día a día, manteniéndose unidos en las alegrías y en las penas. El mismo Espíritu los ayudará a cumplir todas las obligaciones propias del Matrimonio, como son la mutua ayuda, la procreación y educación cristiana de los hijos. Así, responderán plenamente al plan creador de Dios como esposos cristianos.\n\nDispongámonos, pues, a vivir este acontecimiento con fe y profundo gozo, alabando a Dios.',
      en: 'Dear brothers and sisters who accompany {E} and {A} today in the celebration of their Marriage: welcome. The Church, the faithful Bride of Christ, joyfully receives this couple and supports them in faith and prayer, that the Holy Spirit may sustain their faithful love day by day. Let us prepare our hearts to celebrate with deep joy, giving praise to God.',
    },
    colecta1: {
      es: 'Concede, Dios todopoderoso, a estos hijos tuyos que hoy van a unirse por el sacramento del Matrimonio, crecer siempre en la fe que profesan y enriquecer con sus hijos la familia fiel de tu Iglesia. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.',
      en: 'Grant, we pray, almighty God, that these your servants, now to be joined by the Sacrament of Matrimony, may grow in the faith they profess and enrich your Church with faithful offspring. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
    },
    colecta2: {
      es: 'Dios y Padre nuestro, que desde el principio del mundo has bendecido la procreación del género humano, escucha nuestras súplicas y derrama la abundancia de tu bendición sobre estos hijos tuyos [{E} y {A}] para que en su vida matrimonial se identifiquen en el amor, tiendan al mismo fin y se ayuden mutuamente a crecer en santidad. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.',
      en: 'O God, who from the beginning of the world have blessed the increase of the human race, hear our prayers and pour out the abundance of your blessing upon these your servants [{E} and {A}], that united in love they may be of one heart and help each other grow in holiness. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
    },
    lecturas: {
      primeraFuera: {
        ref: 'Tobías 8, 4-8',
        lema: {
          es: 'Haz que los dos juntos vivamos felices hasta la vejez.',
          en: 'Grant that together we may grow old in happiness.',
        },
      },
      salmoFuera: {
        ref: 'Salmo 144 (145)',
        resp: { es: 'El Señor es bueno con todos.', en: 'The Lord is compassionate toward all his works.' },
      },
      primeraPascua: {
        ref: 'Hechos 1, 12-14',
        lema: {
          es: 'Perseveraban unánimes en la oración junto con María, la madre de Jesús.',
          en: 'They devoted themselves with one accord to prayer together with Mary, the mother of Jesus.',
        },
      },
      salmoPascua: {
        ref: 'Salmo 22 (23)',
        resp: {
          es: 'El Señor es mi pastor, nada me faltará. Aleluya.',
          en: 'The Lord is my shepherd; there is nothing I shall want. Alleluia.',
        },
      },
      segunda: {
        ref: '1 Corintios 12, 31–13, 8',
        lema: {
          es: 'Entre estas virtudes: la fe, la esperanza y el amor, el amor es la mayor de las tres.',
          en: 'If I do not have love, I gain nothing.',
        },
      },
      aleluya: {
        ref: '1 Jn 4, 16',
        verso: {
          es: 'Quien permanece en el amor, permanece en Dios, y Dios en él, dice el Señor.',
          en: 'Whoever remains in love remains in God and God in him.',
        },
      },
      evangelio: {
        ref: 'San Juan 2, 1-11',
        lema: {
          es: 'Esto que hizo Jesús en Caná de Galilea fue el primero de sus signos.',
          en: 'Jesus did this as the beginning of his signs in Cana in Galilee.',
        },
      },
    },
    oracionUniversal: {
      intro: {
        es: 'Invoquemos, hermanos, confiadamente a Dios, nuestro Padre, autor de todos los bienes, y pidámosle por los nuevos esposos {E} y {A} y por las necesidades de todos los hombres.',
        en: 'Let us confidently invoke God our Father, author of every good gift, praying for the newlyweds {E} and {A} and for the needs of all people.',
      },
      peticiones: [
        {
          es: 'Para que {E} y {A}, que acaban de celebrar con gozo su Matrimonio, se mantengan siempre firmes en la fidelidad y constantes en el amor mutuo, roguemos al Señor.',
          en: 'That {E} and {A}, who have joyfully celebrated their Marriage, may remain ever steadfast in fidelity and mutual love, let us pray to the Lord.',
        },
        {
          es: 'Para que sepan amarse como Cristo ama a su Iglesia y estén siempre dispuestos a ayudarse y honrarse mutuamente, roguemos al Señor.',
          en: 'That they may love one another as Christ loves his Church, ever ready to serve and honor each other, let us pray to the Lord.',
        },
        {
          es: 'Para que el Señor les conceda acierto en la educación de sus hijos, y sabiduría para administrar su hogar, roguemos al Señor.',
          en: 'That the Lord may grant them wisdom in raising their children and caring for their home, let us pray to the Lord.',
          optional: true,
        },
        {
          es: 'Para que el Señor bendiga a la Iglesia, sea fuerza y consuelo de las familias que sufren a causa de las enfermedades o desavenencias y acoja en su reino a los que ya han abandonado este mundo, roguemos al Señor.',
          en: 'That the Lord may bless the Church, comfort suffering families, and welcome the departed into his Kingdom, let us pray to the Lord.',
        },
      ],
      conclusion: {
        es: 'Escucha, Señor, nuestras oraciones y derrama con abundancia tus dones sobre los esposos {E} y {A}; aparta de ellos todo mal y haz que vivan felices bajo tu protección. Por Jesucristo, nuestro Señor.',
        en: 'Hear our prayers, O Lord, and pour out your gifts abundantly upon {E} and {A}; keep all harm far from them and grant them happiness under your protection. Through Christ our Lord.',
      },
    },
    ofrendas: {
      es: 'Escucha, Señor, nuestras súplicas y recibe con agrado estas ofrendas que te presentamos por estos hijos tuyos, unidos en santo Matrimonio, para que la celebración de estos misterios los confirme en su amor y en el tuyo. Por Jesucristo, nuestro Señor.',
      en: 'Hear our prayers, O Lord, and look with favor upon the offerings we present for these your servants joined in holy Matrimony, that through these sacred mysteries they may grow in love for you and for one another. Through Christ our Lord.',
    },
    prefacio: {
      titulo: { es: 'Prefacio III del Matrimonio · El matrimonio, signo del amor divino', en: 'Preface III of Matrimony · Matrimony as a Sign of Divine Love' },
      texto: {
        es: 'En verdad es justo y necesario, es nuestro deber y salvación darte gracias, siempre y en todo lugar, Señor, Padre Santo, Dios todopoderoso y eterno.\n\nPorque dignificaste tanto al ser humano, creado por bondad tuya, que en la unión del hombre y la mujer has dejado la imagen verdadera de tu amor. Y al que por amor creaste, no cesas de llamarlo a la vida del amor, a fin de hacerlo partícipe de la eternidad del tuyo.\n\nAsí, el misterio del santo Matrimonio, al mismo tiempo que significa tu amor divino, consagra el amor humano, por Cristo, Señor nuestro.\n\nPor él, con los ángeles y los santos, cantamos sin cesar el himno de tu gloria:',
        en: 'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor in your goodness you created the human race and so exalted it that in the union of husband and wife you have left a true image of your love. And those whom you created out of love you call unceasingly to the law of love, that they may share in your eternal charity.\n\nThus the Sacrament of holy Matrimony, as the abiding sign of your own love, consecrates the love of man and woman, through Christ our Lord.\n\nThrough him, with the Angels and all the Saints, we sing the hymn of your praise, as without end we acclaim:',
      },
    },
    bendicionInvitacion: {
      es: 'Hermanos, pidámosle a Dios que bendiga y proteja a estos esposos a quienes ha enriquecido con el sacramento del Matrimonio.',
      en: 'Brothers and sisters, let us pray to God to bless and protect these spouses whom he has enriched with the Sacrament of Matrimony.',
    },
    bendicionNupcial: {
      es: 'Padre Santo, autor de todo el universo, que creaste a tu imagen al hombre y a la mujer y colmaste de bendición su unión conyugal; te pedimos por estos hijos tuyos que hoy se unen por el sacramento del Matrimonio.\n\nQue descienda, Señor, sobre esta esposa {A} y el compañero de su vida {E}, la abundancia de tu bendición, y que la fuerza de tu Espíritu Santo inflame sus corazones para que al gozo de su vida matrimonial añadan el encanto de los hijos y enriquezcan con ellos a tu Iglesia.\n\nQue te alaben, Señor, en sus alegrías; que te busquen en sus tristezas; que en sus trabajos encuentren el gozo de tu ayuda y, en la necesidad, sientan cercano tu consuelo; que te invoquen en las reuniones sagradas; que den testimonio de ti entre los hombres y, después de una ancianidad feliz, lleguen al Reino de los cielos, acompañados de quienes hoy comparten su alegría. Por Jesucristo, nuestro Señor.',
      en: 'Holy Father, maker of the whole world, who created man and woman in your own image and willed that their union be crowned with your blessing, we humbly beseech you for these your servants, who are joined today in the Sacrament of Matrimony.\n\nMay your abundant blessing, Lord, come down upon this bride, {A}, and upon {E}, her companion for life, and may the power of your Holy Spirit set their hearts aflame from on high, so that, living out together the gift of Matrimony, they may adorn their family with children and enrich the Church.\n\nIn happiness may they praise you, O Lord, in sorrow may they seek you out; may they have the joy of your presence to assist them in their toil, and know that you are near to comfort them in their need; let them pray to you in the holy assembly and bear witness to you in the world, and after a happy old age, together with the circle of friends that surrounds them, may they come to the Kingdom of heaven. Through Christ our Lord.',
    },
    poscomunion: {
      es: 'Concédenos, Dios todopoderoso, que la gracia del sacramento del Matrimonio actúe de día en día en la vida de estos esposos, y que la Eucaristía que hemos ofrecido y recibido, nos haga vivir a todos como hermanos. Por Jesucristo, nuestro Señor.',
      en: 'Grant, we pray, almighty God, that the power of the Sacrament we have received may find growth in these your servants, and that the effects of the sacrifice we have offered may be felt by us all. Through Christ our Lord.',
    },
    bendicionFinal: {
      triple: [
        {
          es: '{E} y {A}, que nuestro Señor Jesucristo, que quiso estar presente en las bodas de Caná, los bendiga a ustedes, a sus familiares y amigos.',
          en: '{E} and {A}, may the Lord Jesus, who graced the marriage at Cana by his presence, bless you and your loved ones.',
        },
        {
          es: 'Que nuestro Señor Jesucristo, que amó a su Iglesia hasta el extremo de morir por ella, les infunda constantemente su amor.',
          en: 'May he, who loved the Church to the end, unceasingly pour his love into your hearts.',
        },
        {
          es: 'Que nuestro Señor Jesucristo les conceda superar las dificultades de esta vida, con el gozo de saber ciertamente que algún día resucitarán con él.',
          en: 'May the Lord grant that, bearing witness to faith in his Resurrection, you may await with joy the blessed hope to come.',
        },
      ],
    },
  },
};

export const ORACION_UNIVERSAL_SIN_MISA: {
  intro: BilingualText;
  peticiones: { es: string; en: string }[];
} = {
  intro: {
    es: 'Oremos, hermanos, por las necesidades de la santa Iglesia y de todo el mundo, y encomendemos especialmente a nuestros hermanos {E} y {A} que acaban de celebrar con gozo su matrimonio.',
    en: 'Let us pray, brothers and sisters, for the needs of the holy Church and of the whole world, commending especially our brother and sister {E} and {A}, who have just joyfully celebrated their marriage.',
  },
  peticiones: [
    {
      es: 'Por la santa Iglesia, para que Dios le conceda ser siempre la esposa fiel de Jesucristo, roguemos al Señor.',
      en: 'For the holy Church, that God may grant her always to be the faithful Bride of Christ, let us pray to the Lord.',
    },
    {
      es: 'Por los nuevos esposos {E} y {A}, para que el Espíritu Santo los llene con su gracia y haga de su unión un signo vivo del amor de Jesucristo a su Iglesia, roguemos al Señor.',
      en: 'For the newly married {E} and {A}, that the Holy Spirit may fill them with grace and make their union a living sign of Christ’s love for his Church, let us pray to the Lord.',
    },
    {
      es: 'Por nuestro hermano {E}, para que sea siempre fiel al Señor como Abrahám y admirable por su piedad y honradez como Tobías, roguemos al Señor.',
      en: 'For our brother {E}, that he may be ever faithful to the Lord like Abraham and upright like Tobiah, let us pray to the Lord.',
    },
    {
      es: 'Por nuestra hermana {A}, para que sea siempre irreprensible en su conducta, brille en ella la dulzura y la pureza, la humildad y la prudencia, roguemos al Señor.',
      en: 'For our sister {A}, that she may shine with gentleness, purity, humility, and wisdom, let us pray to the Lord.',
    },
    {
      es: 'Por todos los Matrimonios, para que, en el amor mutuo y en la fidelidad constante, sean en nuestra Sociedad fermento de paz y de unidad, roguemos al Señor.',
      en: 'For all married couples, that in mutual love and steadfast fidelity they may be leaven of peace and unity in society, let us pray to the Lord.',
    },
    {
      es: 'Por los miembros de nuestras familias que han muerto en la esperanza de la resurrección, para que Cristo los acoja en su reino, y los revista de gloria y de inmortalidad, roguemos al Señor.',
      en: 'For the deceased members of our families, that Christ may welcome them into his Kingdom and clothe them in glory and immortality, let us pray to the Lord.',
    },
  ],
};

export const PRAENOTANDA_MATRIMONIO: {
  id: string;
  title: BilingualText;
  items: { range: string; text: BilingualText }[];
}[] = [
  {
    id: 'I',
    title: {
      es: 'I. Importancia y Dignidad del Sacramento del Matrimonio (nn. 1–11)',
      en: 'I. Importance and Dignity of the Sacrament of Matrimony (nn. 1–11)',
    },
    items: [
      {
        range: '1–4',
        text: {
          es: 'La alianza matrimonial, establecida por el consentimiento irrevocable entre un hombre y una mujer para toda la vida, se ordena por su propia naturaleza a la unidad indisoluble, la fidelidad plena y la procreación y educación de los hijos, enriquecida con la única bendición no abolida por el pecado original.',
          en: 'The matrimonial covenant, established by irrevocable consent between a man and a woman for life, is ordered by its very nature to indissoluble unity, fidelity, and the procreation and education of children, endowed with the one blessing not forfeited by original sin.',
        },
      },
      {
        range: '5–11',
        text: {
          es: 'Cristo restituyó el Matrimonio a su santidad original («lo que Dios ha unido no lo separe el hombre»), lo bendijo en las bodas de Caná y elevó el matrimonio válido entre bautizados a la dignidad de Sacramento de la nueva alianza, signo vivo y eficaz de la unión entre Cristo y la Iglesia (Ef 5, 25).',
          en: 'Christ restored Matrimony to its original holiness (“what God has joined together, let no one separate”), blessed it at Cana, and raised valid marriage between the baptized to the dignity of a Sacrament—a living sign of Christ and the Church (Eph 5:25).',
        },
      },
    ],
  },
  {
    id: 'II',
    title: { es: 'II. Oficios y Ministerios (nn. 12–27)', en: 'II. Duties and Ministries (nn. 12–27)' },
    items: [
      {
        range: '12–17',
        text: {
          es: 'La preparación pastoral compete en primer lugar a los novios y sus familias, y por cura pastoral al Obispo, al párroco y a sus vicarios. Se requiere tiempo suficiente para catequesis doctrinal y litúrgica sobre los ritos, preces y lecturas.',
          en: 'Pastoral preparation belongs first to the engaged couple and their families, and by pastoral office to the Bishop, pastor, and parochial vicars, with sufficient time for doctrinal and liturgical catechesis.',
        },
      },
      {
        range: '18–22',
        text: {
          es: 'Quienes no estén confirmados recibirán la Confirmación antes del Matrimonio si puede hacerse sin dificultad grave; se recomienda recibir la Penitencia y comulgar en la Misa nupcial. Debe constar que nada se opone a su validez y licitud (can. 1066) y observarse las normas en matrimonios mixtos o con parte no bautizada.',
          en: 'Catholics not yet confirmed should receive Confirmation before Marriage if possible without grave inconvenience; Penance and Eucharistic Communion are strongly recommended. Freedom to marry must be established (can. 1066), observing norms for mixed or disparity-of-cult marriages.',
        },
      },
      {
        range: '23–27',
        text: {
          es: 'Conviene que un mismo presbítero prepare a los novios, predique, reciba el consentimiento y celebre la Misa. El diácono con facultad puede presidir el rito fuera de Misa con Bendición nupcial. Donde no haya sacerdotes ni diáconos, el Obispo —previo voto de la Conferencia Episcopal y licencia de la Santa Sede— puede delegar a un asistente laico idóneo (can. 1112). Se celebra ordinariamente en la parroquia de uno de los novios.',
          en: 'It is fitting that the same priest prepare the couple, preach, receive consent, and celebrate Mass. A delegated deacon may preside outside Mass including the Nuptial Blessing. Where neither priests nor deacons are present, a qualified lay assistant may be delegated with Episcopal Conference and Apostolic See authorization (can. 1112).',
        },
      },
    ],
  },
  {
    id: 'III',
    title: { es: 'III. Celebración del Matrimonio (nn. 28–40)', en: 'III. Celebration of Matrimony (nn. 28–40)' },
    items: [
      {
        range: '28–31',
        text: {
          es: 'La celebración tiene carácter comunitario; normalmente es dentro de la Misa, aunque el párroco juzgará pastoralmente si conviene fuera de Misa. Los cantos y la música deben expresar la fe de la Iglesia, cuidando el Salmo responsorial y evitando toda acepción de personas.',
          en: 'The celebration has a communal character and normally takes place within Mass, unless pastoral reasons suggest outside Mass. Sacred music must express the Church’s faith, honoring the Responsorial Psalm and avoiding any favoritism.',
        },
      },
      {
        range: '32–34',
        text: {
          es: 'En días penitenciales (Cuaresma) se advertirá su índole propia; nunca se celebra el Viernes Santo ni el Sábado Santo. Dentro de Misa se usa la Misa ritual «Por los esposos» con ornamentos blancos o festivos, salvo en los días nn. 1–4 de la tabla litúrgica (y en domingos de Navidad o Tiempo Ordinario con asamblea parroquial), cuando se celebra la Misa del día conservando siempre la Bendición nupcial y pudiendo tomar una lectura del ritual.',
          en: 'On penitential days (especially Lent) respect the season’s character; Marriage is never celebrated on Good Friday or Holy Saturday. Within Mass, use the Ritual Mass in white/festive vestments, except on Days 1–4 of the Table of Liturgical Days (or parish Sunday Masses in Christmas/Ordinary Time), when the Mass of the day is used while retaining the Nuptial Blessing.',
        },
      },
      {
        range: '35–40',
        text: {
          es: 'Son elementos centrales: Liturgia de la Palabra, Consentimiento, Bendición nupcial y Comunión eucarística (bajo las dos especies para los esposos, padres, testigos y parientes). Se integran los signos propios de nuestra tradición: bendición y entrega de anillos y arras, entrega de la Sagrada Biblia, colocación del Lazo y entrega del Ramo. En el presbiterio se dispondrán el Ritual, los anillos, el agua bendita con hisopo y un cáliz amplio.',
          en: 'Core elements: Liturgy of the Word, Consent, Nuptial Blessing, and Eucharistic Communion (under both kinds). Proper Mexican/Hispanic traditions include rings, arras (coins), presentation of the Bible, the Lazo (lasso/veil), and presentation of the bouquet to the Blessed Sacrament or the Virgin Mary.',
        },
      },
    ],
  },
  {
    id: 'IV',
    title: {
      es: 'IV. Adaptaciones de las Conferencias Episcopales (nn. 41–46)',
      en: 'IV. Adaptations by Episcopal Conferences (nn. 41–46)',
    },
    items: [
      {
        range: '41–46',
        text: {
          es: 'Compete a las Conferencias Episcopales acomodar el Ritual a las costumbres legítimas de cada pueblo (como las arras, el lazo, el velo, la entrega de la Biblia y del ramo), salvaguardando siempre la estructura esencial: que el asistente legítimo pida y reciba el consentimiento y que se imparta la Bendición nupcial.',
          en: 'Episcopal Conferences adapt the Ritual to local legitimate customs (such as arras, lazo, veil, Bible, and floral offering), always preserving the essential structure: the legitimate assistant asks for and receives consent, and the Nuptial Blessing is imparted.',
        },
      },
    ],
  },
];
