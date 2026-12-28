export interface BiText {
  es: string;
  en: string;
}

export const OBSERVACIONES_PREVIAS_CONFIRMACION: {
  nn: string;
  title: BiText;
  items: { n: string; text: BiText }[];
}[] = [
  {
    nn: 'nn. 1–2',
    title: { es: 'I. Importancia de la Confirmación', en: 'I. Dignity of Confirmation' },
    items: [
      {
        n: '1',
        text: {
          es: 'Los bautizados avanzan por el camino de la iniciación cristiana por medio del sacramento de la Confirmación, por el que reciben la efusión del Espíritu Santo, enviado por el Señor sobre los Apóstoles el día de Pentecostés.',
          en: 'The baptized continue on the path of Christian initiation through the Sacrament of Confirmation, by which they receive the outpouring of the Holy Spirit sent by the Lord upon the Apostles on Pentecost.',
        },
      },
      {
        n: '2',
        text: {
          es: 'Por esta donación del Espíritu Santo los fieles se configuran más perfectamente con Cristo y se fortalecen con su poder para dar testimonio de Cristo y edificar su Cuerpo en la fe y la caridad. El carácter o signo del Señor queda impreso de tal modo que el sacramento de la Confirmación no puede repetirse.',
          en: 'Through this gift of the Holy Spirit the faithful are more perfectly conformed to Christ and strengthened with his power to bear witness to him and build up his Body in faith and charity. Because an indelible character is imprinted, Confirmation cannot be repeated.',
        },
      },
    ],
  },
  {
    nn: 'nn. 3–8',
    title: { es: 'II. Funciones y ministerios en la celebración', en: 'II. Offices and Ministries in the Celebration' },
    items: [
      {
        n: '3–4',
        text: {
          es: 'Corresponde al pueblo de Dios, a los pastores y a los padres cristianos preparar cuidadosamente a los bautizados. Se procurará que la celebración sea festiva y comunitaria, reuniendo a todos los candidatos con sus familias y la comunidad local.',
          en: 'The People of God, pastors, and Christian parents share the responsibility of preparing the baptized. The celebration should be festive and communal, gathering candidates with their families and the local parish.',
        },
      },
      {
        n: '5–6',
        text: {
          es: 'A cada confirmando le asiste ordinariamente un padrino (conviene que sea el mismo del Bautismo, manifestando la unidad de ambos sacramentos). El padrino debe: a) tener madurez suficiente; b) ser católico y haber recibido Bautismo, Confirmación y Eucaristía; c) no estar impedido por el derecho. Los propios padres pueden también presentar a sus hijos según norma diocesana.',
          en: 'Each candidate is ordinarily assisted by a sponsor (fittingly the Baptismal godparent, showing the unity of both sacraments). The sponsor must: a) be sufficiently mature; b) be a Catholic who has received Baptism, Confirmation, and Eucharist; c) not be bound by any canonical impediment.',
        },
      },
      {
        n: '7',
        text: {
          es: 'El ministro originario de la Confirmación es el Obispo. Por el mismo derecho pueden confirmar: a) Administrador Apostólico, Prelado o Abad territorial, Vicario o Prefecto Apostólico en su territorio; b) el presbítero que bautiza a un adulto o niño en edad catequética, o recibe a un bautizado en la plena comunión; c) en peligro de muerte, el párroco y, en su defecto, cualquier presbítero.',
          en: 'The original minister of Confirmation is the Bishop. By law itself, the following also have the faculty to confirm: a) those equivalent in law to a diocesan Bishop within their territory; b) a priest who baptizes an adult or child of catechetical age, or receives a baptized person into full communion; c) in danger of death, the pastor or any priest.',
        },
      },
      {
        n: '8',
        text: {
          es: 'Por verdadera necesidad (gran número de confirmandos), el Obispo o ministro extraordinario puede asociar presbíteros para administrar conjuntamente el sacramento, elegidos entre vicarios episcopales/zonales, párrocos del lugar o de los confirmandos, o presbíteros dedicados a su catequesis.',
          en: 'In true necessity (a large number of candidates), the Bishop or extraordinary minister may associate priests with himself to confer the sacrament—choosing episcopal vicars, pastors of the place or candidates, or priests who assisted in their catechesis.',
        },
      },
    ],
  },
  {
    nn: 'nn. 9–15',
    title: { es: 'III. Celebración del sacramento y disciplina', en: 'III. Celebration of the Sacrament & Discipline' },
    items: [
      {
        n: '9–10',
        text: {
          es: 'La Confirmación se confiere por la unción del santo Crisma en la frente, hecha con la imposición de la mano, y las palabras: «N., recibe por esta señal el Don del Espíritu Santo». La imposición de manos previa con la oración «Dios todopoderoso...» pertenece a la integridad del rito (los presbíteros asociados imponen las manos en silencio junto al Obispo). El Crisma es consagrado por el Obispo en la Misa Crismal.',
          en: 'Confirmation is conferred through the anointing with Sacred Chrism on the forehead, done by the laying on of the hand, and the words: “N., be sealed with the Gift of the Holy Spirit.” The preceding laying on of hands with the prayer “Almighty God…” belongs to the integrity of the rite. Sacred Chrism is consecrated by the Bishop at the Chrism Mass.',
        },
      },
      {
        n: '11–12',
        text: {
          es: 'Para recibir la Confirmación se requiere estar bautizado y, teniendo uso de razón, hallarse en estado de gracia, convenientemente instruido y dispuesto a renovar las promesas bautismales. En peligro de muerte, los niños deben ser confirmados oportunamente, incluso antes del uso de razón.',
          en: 'To receive Confirmation one must be baptized and, if having the use of reason, be in the state of grace, suitably instructed, and able to renew baptismal promises. In danger of death, children are to be confirmed even before the age of reason.',
        },
      },
      {
        n: '13',
        text: {
          es: 'Se celebra normalmente dentro de la Misa para manifestar su conexión con la Eucaristía, culmen de la iniciación cristiana. Cuando los niños no van a hacer la Primera Comunión o por causa justa, se confiere fuera de la Misa precedida de la Palabra de Dios. Dése gran relieve a la Palabra de Dios y al Padrenuestro.',
          en: 'Confirmation is ordinarily celebrated within Mass to manifest its link to the Eucharist, summit of Christian initiation. When candidates will not receive Communion or for pastoral reasons, it is celebrated outside Mass with a Liturgy of the Word. Give prominence to the Word of God and the Lord’s Prayer.',
        },
      },
      {
        n: '14–15',
        text: {
          es: 'El párroco inscribirá en el libro especial de Confirmaciones los nombres de ministros, confirmados, padres y padrinos, día y lugar, y hará la anotación marginal en el libro de Bautismos. Si el párroco propio estuvo ausente, el ministro se lo notificará cuanto antes.',
          en: 'The pastor records in the Confirmation register the names of ministers, confirmed, parents, and sponsors, with date and place, and notifies the parish of Baptism for the marginal notation.',
        },
      },
    ],
  },
  {
    nn: 'nn. 16–19',
    title: { es: 'IV–V. Adaptaciones y cosas que hay que preparar', en: 'IV–V. Adaptations & Things to Be Prepared' },
    items: [
      {
        n: '16–18',
        text: {
          es: 'El ministro puede introducir o dialogar breves moniciones según la edad de los confirmandos. Cuando administra un ministro extraordinario, conviene recordar en la homilía que el Obispo es el ministro originario y explicar por qué el derecho o indulto concede esa facultad al presbítero.',
          en: 'The minister may adapt brief introductions according to the candidates’ age. When an extraordinary minister presides, he should recall in the homily that the Bishop is the original minister and explain the grant of faculty.',
        },
      },
      {
        n: '19',
        text: {
          es: 'Prepárese: a) vestiduras sagradas (rojas o blancas para la Misa; alba, estola y capa pluvial fuera de Misa o si otro celebra la Misa); b) sedes para el Obispo y presbíteros asociados; c) vasija(s) con el santo Crisma; d) Pontifical o Ritual; e) lo necesario para la Misa y Comunión bajo dos especies; f) aguamanil, jabón/limón y toalla para lavarse las manos tras la crismación.',
          en: 'Prepare: a) sacred vestments (red or white for Mass; alb, stole, and cope outside Mass); b) seats for the Bishop and assisting priests; c) vessel(s) of Sacred Chrism; d) Pontifical or Ritual; e) everything needed for Mass and Communion under both kinds; f) basin, lemon/bread/soap, and towel for washing hands after anointing.',
        },
      },
    ],
  },
];

export const ANTIFONAS_ENTRADA_CONFIRMACION: { id: string; ref: string; text: BiText }[] = [
  {
    id: 'ez',
    ref: 'Ez 36, 25–26',
    text: {
      es: 'Dice el Señor: Derramaré sobre ustedes un agua pura y les daré un corazón nuevo y les infundiré un espíritu nuevo.',
      en: 'The Lord says: I will sprinkle clean water upon you, and I will give you a new heart and place a new spirit within you.',
    },
  },
  {
    id: 'rm',
    ref: 'Cf. Rm 5, 5; 8, 11',
    text: {
      es: 'El amor de Dios ha sido derramado en nuestros corazones por el Espíritu Santo que habita en nosotros.',
      en: 'The love of God has been poured into our hearts through the Spirit of God dwelling within us.',
    },
  },
];

export const COLECTAS_CONFIRMACION: { id: number; title: BiText; text: BiText }[] = [
  {
    id: 1,
    title: { es: 'Colecta I · Templos de su gloria', en: 'Collect I · Temples of His Glory' },
    text: {
      es: 'Te pedimos, Dios de poder y misericordia, que envíes tu Espíritu Santo, para que, haciendo morada en nosotros, nos convierta en templos de su gloria. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.',
      en: 'Grant, we pray, almighty and merciful God, that the Holy Spirit, coming near and dwelling graciously within us, may make of us a perfect temple of his glory. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
    },
  },
  {
    id: 2,
    title: { es: 'Colecta II · Testigos valientes', en: 'Collect II · Courageous Witnesses' },
    text: {
      es: 'Cumple, Señor, en nosotros tu Promesa: derrama tu Espíritu Santo para que nos haga ante el mundo testigos valientes del Evangelio de Jesucristo. Él, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.',
      en: 'Fulfill for us your gracious promise, O Lord, we pray, so that by his coming the Holy Spirit may make us witnesses before the world to the Gospel of our Lord Jesus Christ. Who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
    },
  },
  {
    id: 3,
    title: { es: 'Colecta III · Iluminar nuestras mentes', en: 'Collect III · Enlighten Our Minds' },
    text: {
      es: 'El Espíritu Santo que procede de ti, Señor, ilumine nuestras mentes y nos dé a conocer toda la verdad como lo prometió Jesucristo, tu Hijo. Él, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.',
      en: 'May the Paraclete who proceeds from you, we pray, O Lord, enlighten our minds and lead us into all truth, just as your Son has promised. Who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
    },
  },
  {
    id: 4,
    title: { es: 'Colecta IV · Unidad de la fe', en: 'Collect IV · Unity of Faith' },
    text: {
      es: 'Envíanos, Señor, tu Espíritu Santo para que, caminando en la unidad de la fe y fortalecidos con su amor, contribuyamos a que la Iglesia, Cuerpo de Cristo, alcance su plenitud. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.',
      en: 'Send your Holy Spirit, O Lord, we pray, that, walking in the unity of faith and strengthened by the power of his love, we may help the Church, the Body of Christ, attain its full stature. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
    },
  },
];

export const LECCIONARIO_CONFIRMACION: { cat: BiText; refs: string }[] = [
  {
    cat: { es: 'Antiguo Testamento (Cap. V · nn. 67–74)', en: 'Old Testament (Chap. V · nn. 67–74)' },
    refs: 'Is 11, 1–4a (Siete dones del Espíritu) · Is 42, 1–3 · Is 61, 1–3a. 6a. 8b–9 (El Espíritu del Señor está sobre mí) · Ez 36, 24–28 (Corazón nuevo) · Jl 2, 23a. 26–30a (Derramaré mi Espíritu)',
  },
  {
    cat: { es: 'Salmos Responsoriales (nn. 75–81)', en: 'Responsorial Psalms (nn. 75–81)' },
    refs: 'Sal 21 (22) · Sal 22 (23) · Sal 95 (96) · Sal 103 (104) («Envía tu Espíritu, Señor, y renueva la faz de la tierra») · Sal 116 (117) · Sal 144 (145)',
  },
  {
    cat: { es: 'Hechos y Epístolas (nn. 82–95)', en: 'Acts & Epistles (nn. 82–95)' },
    refs: 'Hch 1, 3–8 · Hch 2, 1–6. 14. 22b–23. 32–33 (Pentecostés) · Hch 8, 1. 4. 14–17 (Imposición de manos en Samaria) · Hch 19, 1b–6a · Rm 8, 14–17 · 1 Co 12, 4–13 · Ga 5, 16–17. 22–25 · Ef 4, 1–6',
  },
  {
    cat: { es: 'Evangelios (nn. 96–107)', en: 'Gospels (nn. 96–107)' },
    refs: 'Mt 5, 1–12a · Mt 16, 24–27 · Mt 25, 14–30 · Mc 1, 9–11 · Lc 4, 16–22a · Lc 10, 21–24 · Jn 7, 37b–39 · Jn 14, 15–17. 23b–26 · Jn 15, 18–21. 26–27 · Jn 16, 5b–7. 12–13a',
  },
];

export const HOMILIA_OFICIAL_CONFIRMACION: { parrafos: BiText[]; conclusion: BiText } = {
  parrafos: [
    {
      es: 'Queridos hijos: El libro de los Hechos de los Apóstoles nos dice que los Apóstoles, según la promesa del Señor, recibieron en el día de Pentecostés el Espíritu Santo, y que tenían la misión de llevar a plenitud la consagración bautismal por medio del don del Espíritu. Así lo hizo san Pablo al imponer las manos sobre los que habían sido bautizados, y sobre ellos vino entonces el Espíritu Santo y empezaron a hablar lenguas y a profetizar.',
      en: 'Dearly beloved: The Acts of the Apostles tells us that on the day of Pentecost the Apostles received the Holy Spirit as the Lord had promised, and with him the power to complete the work of Baptism by giving the Spirit. Thus Saint Paul laid hands upon those who had been baptized, and the Holy Spirit came upon them.',
    },
    {
      es: 'Los Obispos, como sucesores de los Apóstoles, hemos recibido también esta misión y así, ahora (personalmente y con la ayuda de los presbíteros) vamos a comunicar el Espíritu Santo a los que en el Bautismo han renacido como hijos de Dios.',
      en: 'We Bishops, as successors of the Apostles, have received this same mission, and now (personally and with the assistance of our priests) we are about to impart the Holy Spirit to those who have been reborn in Baptism as children of God.',
    },
    {
      es: 'En nuestros días la venida del Espíritu Santo no se manifiesta por el don de lenguas, pero la fe nos dice que este mismo Espíritu de amor se derrama también sobre nosotros y en nosotros actúa invisiblemente. Él nos lleva, a través de carismas y vocaciones diversas, a la confesión de una misma fe y hace progresar a todo el cuerpo de la Iglesia en la unidad y santidad.',
      en: 'In our own day the coming of the Holy Spirit is no longer accompanied by the gift of tongues, yet faith teaches us that this same Spirit of love is poured out upon us and acts invisibly within us, guiding the Church in unity and holiness through diverse gifts and vocations.',
    },
    {
      es: 'El don del Espíritu Santo que ahora, queridos hijos, van a recibir, los marcará con un sello espiritual y los hará miembros más perfectos de la Iglesia, configurándolos más plenamente con Cristo, que fue ungido también en su Bautismo por el Espíritu Santo y enviado para que el mundo entero ardiera con el fuego del Espíritu.',
      en: 'The gift of the Holy Spirit which you are about to receive will mark you with a spiritual seal and make you more perfect members of the Church, conforming you more closely to Christ, who was anointed by the Spirit at his Baptism and sent to cast fire upon the earth.',
    },
    {
      es: 'Ustedes, que ya fueron bautizados en el Espíritu, van a recibir ahora toda la fuerza del Espíritu Santo y serán marcados en sus frentes con la gloriosa cruz de Cristo. Con ello se les quiere dar a entender que desde ahora tendrán la misión de ser ante el mundo, a través de su vida, testigos de la muerte y resurrección de Cristo, para que su vivir cotidiano sea ante los hombres como el buen olor de Cristo.',
      en: 'Already baptized in Christ, you will now receive the power of his Spirit and be signed with his cross upon your foreheads. From this day forward, you must bear witness before the world by your life to his Passion and Resurrection, becoming the sweet fragrance of Christ among all people.',
    },
    {
      es: 'Procuren, pues, hijos queridos, ser siempre miembros vivos de la Iglesia y, llevados por el impulso del Espíritu Santo, esfuércense en ser servidores de todos los hombres, a semejanza de Cristo, que no vino a ser servido sino a servir.',
      en: 'Strive always, dear children, to be living members of the Church and, guided by the Holy Spirit, devote yourselves to the service of all, following Christ who came not to be served but to serve.',
    },
  ],
  conclusion: {
    es: 'Y ahora, antes de recibir el don del Espíritu Santo, conviene que renueven ante mí, pastor de la Iglesia, y ante los fieles aquí reunidos, testigos de su compromiso, la fe que sus padres y padrinos, en unión de toda la Iglesia, profesaron el día de su Bautismo.',
    en: 'And now, before you receive the gift of the Holy Spirit, I ask you to renew before me, pastor of the Church, and before the faithful gathered here as witnesses, the profession of faith that your parents and godparents made in union with the whole Church on the day of your Baptism.',
  },
};

export const POSTCOMUNIONES_CONFIRMACION: { id: number; title: BiText; text: BiText }[] = [
  {
    id: 1,
    title: { es: 'Oración I · Alegrar con su santidad', en: 'Prayer I · Gladden the Church' },
    text: {
      es: 'Te pedimos, Señor, que continúes favoreciendo a estos hijos tuyos, a quienes has ungido con el don del Espíritu Santo y has alimentado con el sacramento de tu Hijo; haz que, superando las dificultades de la vida, alegren con su santidad a la Iglesia y, por medio de sus obras y de su amor, la hagan crecer en el mundo. Por Jesucristo nuestro Señor.',
      en: 'Accompany with your blessing from this day forward, O Lord, those who have been anointed with the Holy Spirit and nourished by the Sacrament of your Son, so that, with all trials overcome, they may gladden your Church by their holiness and, through their works and their charity, foster her growth in the world. Through Christ our Lord.',
    },
  },
  {
    id: 2,
    title: { es: 'Oración II · Misión profética', en: 'Prayer II · Prophetic Mission' },
    text: {
      es: 'Dios todopoderoso, mira con bondad a los que has enriquecido con los dones de tu Espíritu y alimentado con el Cuerpo y Sangre de tu Hijo; concédeles también vivir en el amor, plenitud de tu ley, manifestar la libertad gloriosa de los hijos de Dios y, por la santidad de su vida, cumplir su misión profética en el mundo. Por Jesucristo nuestro Señor.',
      en: 'Almighty God, look kindly upon those you have enriched with the gifts of your Spirit and nourished with the Body and Blood of your Son; grant that they may live in charity, the fullness of your law, display the glorious freedom of God’s children, and fulfill their prophetic mission by holiness of life. Through Christ our Lord.',
    },
  },
  {
    id: 3,
    title: { es: 'Oración III · Espíritu de caridad', en: 'Prayer III · Spirit of Charity' },
    text: {
      es: 'Derrama, Señor, sobre nosotros tu espíritu de caridad, para que vivamos siempre unidos en tu amor los que hemos participado de un mismo sacramento pascual. Por Jesucristo nuestro Señor.',
      en: 'Pour on us, O Lord, the Spirit of your love, and in your kindness make those you have nourished by this one paschal Sacrament one in mind and heart. Through Christ our Lord.',
    },
  },
];

export const BENDICION_SOLEMNE_CONFIRMACION = {
  invocaciones: [
    {
      v: {
        es: 'Dios, Padre todopoderoso, que los adoptó como hijos haciéndolos renacer del agua y del Espíritu Santo, los bendiga y los haga siempre dignos de su amor.',
        en: 'May God the Father almighty bless you, whom he has made his adopted sons and daughters reborn from water and the Holy Spirit, and may he keep you worthy of his fatherly love.',
      },
    },
    {
      v: {
        es: 'El Hijo unigénito de Dios, que prometió que el Espíritu de verdad estaría siempre en la Iglesia, los bendiga y los fortalezca en la confesión de la verdadera fe.',
        en: 'May his Only Begotten Son, who promised that the Spirit of truth would abide in his Church, bless you and confirm you by his power in the confession of the true faith.',
      },
    },
    {
      v: {
        es: 'El Espíritu Santo, que encendió en el corazón de los discípulos el fuego del amor, los bendiga y, congregándolos en la unidad, los conduzca a los gozos del reino eterno.',
        en: 'May the Holy Spirit, who kindles the fire of charity in the hearts of disciples, bless you and lead you blameless and gathered as one into the joy of the Kingdom of God.',
      },
    },
  ],
  finalEpiscopal: {
    es: 'Y la bendición de Dios todopoderoso, Padre ✠, Hijo ✠ y Espíritu ✠ Santo, descienda sobre ustedes y permanezca para siempre.',
    en: 'And may almighty God bless all of you, who are gathered here, the Father ✠, and the Son ✠, and the Holy ✠ Spirit.',
  },
  finalPresbiteral: {
    es: 'Y la bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes y permanezca para siempre.',
    en: 'And may almighty God bless you, the Father, and the Son, ✠ and the Holy Spirit.',
  },
  oracionSobrePueblo: {
    es: 'Confirma, oh Dios, lo que has realizado en nosotros y conserva los dones del Espíritu Santo en el corazón de tus fieles, para que nunca se avergüencen de dar testimonio de Cristo crucificado, y cumplan siempre con amor tu voluntad. Por Jesucristo nuestro Señor.',
    en: 'Confirm, O God, what you have brought about in us, and preserve in the hearts of your faithful the gifts of the Holy Spirit: may they never be ashamed to confess Christ crucified before the world and by devoted charity may they ever fulfill his commands. Who lives and reigns for ever and ever.',
  },
};
