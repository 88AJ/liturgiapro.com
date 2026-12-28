export interface BiText {
  es: string;
  en: string;
}

export const PRAENOTANDA_EXEQUIAS: {
  nn: string;
  title: BiText;
  items: { n: string; text: BiText }[];
}[] = [
  {
    nn: 'nn. 1–3',
    title: { es: 'I. Sentido pascual de las exequias cristianas', en: 'I. Paschal Meaning of Christian Funerals' },
    items: [
      {
        n: '1–3',
        text: {
          es: 'En las exequias de sus hijos, la Iglesia celebra el misterio pascual de Cristo, ofrece el sacrificio eucarístico y eleva sufragios por el difunto, al mismo tiempo que lleva el consuelo de la esperanza a los familiares. Dejada toda vana ostentación, se honra el cuerpo del cristiano que fue templo del Espíritu Santo.',
          en: 'In the funerals of her children, the Church celebrates the paschal mystery of Christ, offers the Eucharistic sacrifice and prayers for the deceased, and brings the consolation of hope to the bereaved. Setting aside vain display, she honors the body that was a temple of the Holy Spirit.',
        },
      },
    ],
  },
  {
    nn: 'nn. 4–9',
    title: { es: 'II. Formas de celebración (y práctica pastoral en México)', en: 'II. Forms of Celebration (Mexican Pastoral Practice)' },
    items: [
      {
        n: '4–6',
        text: {
          es: 'El Ritual prevé tres formas: 1) Forma típica con 3 estaciones (casa/velorio, templo y panteón); 2) Dos estaciones en el cementerio; 3) Una estación en casa. En México, la práctica parroquial más habitual es el Rito Simplificado de Cuerpo Presente (recibimiento en el atrio, Misa exequial y último adiós en el templo, con despedida hacia el panteón o crematorio) o ante la Urna de Cenizas.',
          en: 'The Ritual provides three forms: 1) Three stations (home/vigil, church, cemetery); 2) Two stations at the cemetery; 3) One station at the home. In Mexico, the most common parish practice is the Simplified Rite with the Body Present in church (or with Cremated Remains) followed by final commendation.',
        },
      },
      {
        n: '6',
        text: {
          es: 'La Misa exequial se permite todos los días del año, EXCEPTO en el Triduo Pascual, las Solemnidades de precepto y los domingos de Adviento, Cuaresma y Pascua (en esos días se celebra Liturgia de la Palabra y Último Adiós, ofreciendo la Misa exequial otro día).',
          en: 'The Funeral Mass is permitted on all days EXCEPT the Paschal Triduum, Solemnities of obligation, and Sundays of Advent, Lent, and Easter (on those days, celebrate the Liturgy of the Word and Final Commendation, offering Mass on another day).',
        },
      },
    ],
  },
  {
    nn: 'nn. 10–15',
    title: { es: 'III. Último Adiós, Niños y Cremación', en: 'III. Final Commendation, Children & Cremation' },
    items: [
      {
        n: '10',
        text: {
          es: 'El Último Adiós (antes llamado «absolución») es la despedida fraterna de la comunidad antes de la sepultura o cremación; solo se realiza cuando está presente el cuerpo o la urna de cenizas. Incluye silencio, aspersión (recuerdo del Bautismo), incensación (templo del Espíritu Santo) y canto de despedida.',
          en: 'The Final Commendation is the community’s farewell before burial or cremation; it takes place only when the body or cremated remains are present, with silence, sprinkling (recalling Baptism), incensation (temple of the Spirit), and farewell song.',
        },
      },
      {
        n: '13–14 bis',
        text: {
          es: 'Por los niños bautizados la Iglesia da gracias sabiendo que ya gozan de Dios y ora por el consuelo de sus padres. Conforme al c. 1183, se celebran también exequias por catecúmenos, por niños que sus padres deseaban bautizar pero murieron antes del Bautismo, y —a juicio del Obispo— por cristianos no católicos si no consta voluntad contraria y falta su ministro propio.',
          en: 'For baptized children, the Church gives thanks knowing they are with God and prays for the consolation of parents. Under c. 1183, funerals are also granted to catechumens, children whose parents intended Baptism, and—by the Bishop’s judgment—other baptized Christians when their own minister is unavailable.',
        },
      },
      {
        n: '15',
        text: {
          es: 'Cremación (Instrucción Ad resurgendum cum Christo y n. 15): La Iglesia prefiere la inhumación del cuerpo, pero permite las exequias con cremación siempre que no se elija por razones contrarias a la fe cristiana. Las cenizas deben conservarse en un lugar sagrado (panteón, iglesia o columbario parroquial), nunca esparcirse ni conservarse en casa.',
          en: 'Cremation (Ad resurgendum cum Christo & n. 15): While preferring burial of the body, the Church permits Christian funerals with cremation unless chosen for anti-Christian reasons. Cremated remains must be laid to rest in a sacred place (cemetery, church, or parish columbarium), never scattered or kept at home.',
        },
      },
    ],
  },
  {
    nn: 'nn. 16–25',
    title: { es: 'IV–VI. Ministerios, Color Litúrgico y Pastoral en México', en: 'IV–VI. Ministries, Liturgical Color & Mexican Pastoral Care' },
    items: [
      {
        n: '16–20',
        text: {
          es: 'Las exequias sin Misa pueden ser presididas por un diácono; la vigilia de velorio, el rosario y las estaciones en casa o panteón pueden ser dirigidas por un laico en ausencia de ministro ordenado. No se hará acepción alguna de personas ni clases sociales en las ceremonias ni en el ornato (n. 20).',
          en: 'Funerals without Mass may be led by a deacon; vigils and prayers at the home or cemetery may be led by a lay minister when clergy are absent. No distinction of social class is permitted in ceremonies or adornment (n. 20).',
        },
      },
      {
        n: '22–25',
        text: {
          es: 'Color litúrgico (CEM México): Morado (o negro según costumbre local); Blanco en exequias de niños bautizados y recomendable en Tiempo Pascual para resaltar la esperanza de la Resurrección. En México es muy valioso acompañar pastoralmente el velorio (rosario y vigilia), el novenario y la levantada de la cruz con sentido pascual.',
          en: 'Liturgical color (CEM Mexico / USCCB): Violet (or black where customary); White for baptized children and fitting in Easter Time (or whenever highlighting Paschal hope). In Mexico, pastoral accompaniment during the wake, novena, and “levantada de la cruz” is deeply cherished.',
        },
      },
    ],
  },
];

export const LETANIA_PASCUAL_ENTRADA: BiText[] = [
  { es: 'Tú, que liberaste a tu pueblo de la esclavitud de Egipto.', en: 'You who freed your people from slavery in Egypt.' },
  { es: 'Tú, que abriste el mar Rojo ante los israelitas que caminaban hacia la libertad prometida.', en: 'You who parted the Red Sea before Israel on the way to promised freedom.' },
  { es: 'Tú, que diste a tu pueblo posesión de una tierra que manaba leche y miel.', en: 'You who led your people into a land flowing with milk and honey.' },
  { es: 'Tú, que quisiste que tu Hijo llevara a realidad la antigua Pascua de Israel.', en: 'You who willed that your Son fulfill the ancient Passover of Israel.' },
  { es: 'Tú, que por la muerte de Jesús iluminas las tinieblas de nuestra muerte.', en: 'You who through the death of Jesus enlighten the darkness of our death.' },
  { es: 'Tú, que en la resurrección de Jesucristo has inaugurado la vida nueva de los que han muerto.', en: 'You who in the Resurrection of Jesus Christ inaugurated new life for the dead.' },
  { es: 'Tú, que en la ascensión de Jesucristo has querido que tu pueblo vislumbrara su entrada en la tierra de promisión definitiva.', en: 'You who in the Ascension of Jesus showed your people the way into the eternal promised land.' },
];

export const COLECTAS_EXEQUIAS: {
  id: string;
  label: BiText;
  text: (name: string, fem: boolean) => BiText;
}[] = [
  {
    id: 'simp1a',
    label: { es: 'Cuerpo Presente I-A · Ante quien viven', en: 'Body Present I-A · To Whom All Live' },
    text: (name, fem) => ({
      es: `Señor Dios, ante quien viven los que están destinados a la muerte y para quien nuestros cuerpos, al morir, no perecen, sino que se transforman y adquieren una vida mejor, te pedimos humildemente que acojas el alma de tu ${fem ? 'sierva' : 'siervo'} ${name} y la coloques junto a nuestro padre Abrahán, tu amigo, para que pueda resucitar con gloria en el día grande del juicio; y, si en algo pecó contra ti durante esta vida, que tu amor misericordioso ${fem ? 'la purifique y la perdone' : 'lo purifique y lo perdone'}. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.`,
      en: `O God, to whom all who die still live, and for whom our bodies do not perish in death but are transformed for a better life, humbly we ask you to receive the soul of your servant ${name} and grant him (her) a place with Abraham, your friend, to rise in glory on the great day of judgment; and whatever sins he (she) committed in this life, may your merciful love forgive and cleanse. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.`,
    }),
  },
  {
    id: 'simp1b',
    label: { es: 'Cuerpo Presente I-B · Lugar de luz y paz', en: 'Body Present I-B · Place of Light & Peace' },
    text: (name, fem) => ({
      es: `Señor, Padre santo, Dios todopoderoso y eterno, humildemente te suplicamos por tu ${fem ? 'sierva' : 'siervo'} ${name}, a quien acabas de llamar de este mundo; dígnate ${fem ? 'llevarla' : 'llevarlo'} al lugar del descanso, de la luz y de la paz, para que, franqueadas victoriosamente las puertas de la muerte, habite con tus santos en el cielo, en la luz que prometiste a Abrahán y a su descendencia por siempre. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.`,
      en: `Lord, holy Father, almighty and eternal God, we humbly pray for your servant ${name}, whom you have called from this world: lead him (her) to the place of refreshment, light, and peace, that passing victoriously through the gates of death he (she) may dwell with your saints in the light you promised to Abraham and his descendants for ever. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.`,
    }),
  },
  {
    id: 'cenizas1',
    label: { es: 'Cenizas / Form. II-A · Siempre dispuesto al perdón', en: 'Ashes / Form II-A · Always Ready to Forgive' },
    text: (name, fem) => ({
      es: `Oh Dios, siempre dispuesto a la misericordia y al perdón, escucha nuestras súplicas por tu ${fem ? 'sierva' : 'siervo'} ${name}, a quien has llamado hoy a tu presencia, y, porque en ti creyó y esperó, ${fem ? 'condúcela' : 'condúcelo'} a la patria verdadera para que goce contigo de las alegrías eternas. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.`,
      en: `O God, almighty Father, our faith professes that your Son died and rose again; mercifully grant that through this mystery your servant ${name}, who has fallen asleep in Christ, may rejoice to rise again through him. Who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.`,
    }),
  },
  {
    id: 'cenizas2',
    label: { es: 'Cenizas / Form. II-B · Sello de la Trinidad', en: 'Ashes / Form II-B · Seal of the Trinity' },
    text: (name, fem) => ({
      es: `No seas severo en tu juicio, Señor, con ${fem ? 'esta sierva tuya' : 'este siervo tuyo'} ${name}, que acaba de salir de este mundo, pues ningún hombre es inocente frente a ti si tú mismo no perdonas sus culpas; te pedimos, pues, que escuches las súplicas de tu Iglesia y le concedas un lugar entre tus santos y elegidos, pues en esta vida ya estuvo ${fem ? 'marcada' : 'marcado'} con el sello de la Santa Trinidad. Él, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.`,
      en: `Do not enter into judgment, O Lord, with your servant ${name}, who has departed this world, for no one is found righteous before you unless you grant forgiveness of sins; listen to the prayers of your Church and grant a place among your saints to one who was marked in life with the seal of the Holy Trinity. Through Christ our Lord.`,
    }),
  },
  {
    id: 'tipica1',
    label: { es: 'Forma Típica I · Te encomendamos, Señor', en: 'Typical Form I · We Commend to You' },
    text: (name, fem) => ({
      es: `Te encomendamos, Señor, a ${fem ? 'nuestra hermana' : 'nuestro hermano'} ${name}, a quien en esta vida mortal rodeaste con tu amor infinito; concédele ahora que, libre de todos los males, participe en el descanso eterno. Y, ya que este primer mundo acabó para ${fem ? 'ella' : 'él'}, ${fem ? 'admítela' : 'admítelo'} en tu paraíso, donde no hay ni llanto ni luto ni dolor, sino paz y alegría eternas. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.`,
      en: `Listen kindly to our prayers, O Lord, and, as our faith in your Son, raised from the dead, is deepened, so may our hope of resurrection for your departed servant ${name} also find new strength. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.`,
    }),
  },
  {
    id: 'tipica2',
    label: { es: 'Forma Típica II · Misterio de tu Hijo muerto y resucitado', en: 'Typical Form II · Mystery of Death & Resurrection' },
    text: (name, fem) => ({
      es: `Señor Dios, Padre omnipotente, tú que nos has dado la certeza de que en los fieles difuntos se realizará el misterio de tu Hijo muerto y resucitado, por esta fe que profesamos, concede a ${fem ? 'nuestra hermana' : 'nuestro hermano'} ${name}, que acaba de participar de la muerte de Cristo, resucitar también con él en la luz de la vida eterna. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.`,
      en: `Almighty God and Father, by the mystery of the cross, you have made us strong; by the sacrament of the resurrection you have sealed us as your own. Look kindly upon your servant ${name}, now freed from the bonds of mortality, and count him (her) among your saints in heaven. Through Christ our Lord.`,
    }),
  },
];

export const LECCIONARIO_EXEQUIAL: {
  id: string;
  label: BiText;
  items: { role: BiText; ref: string; lema: BiText }[];
}[] = [
  {
    id: 'form1',
    label: { es: 'Formulario I · La vida de los justos está en manos de Dios', en: 'Form I · Souls of the Just Are in God’s Hand' },
    items: [
      { role: { es: 'Primera Lectura', en: 'First Reading' }, ref: 'Sab 3, 1–9 (Pascua: Ap 14, 13)', lema: { es: 'La vida de los justos está en manos de Dios y no los tocará el tormento.', en: 'The souls of the just are in the hand of God, and no torment shall touch them.' } },
      { role: { es: 'Salmo Responsorial', en: 'Responsorial Psalm' }, ref: 'Sal 26 (27)', lema: { es: '℟. El Señor es mi luz y mi salvación.', en: '℟. The Lord is my light and my salvation.' } },
      { role: { es: 'Segunda Lectura (opcional)', en: 'Second Reading (optional)' }, ref: '1 Jn 3, 1–2', lema: { es: 'Seremos semejantes a él, porque lo veremos tal cual es.', en: 'We shall be like him, for we shall see him as he is.' } },
      { role: { es: 'Aclamación', en: 'Gospel Acclamation' }, ref: 'Jn 6, 39', lema: { es: 'Esta es la voluntad de mi Padre: que no pierda nada de lo que me dio, sino que lo resucite en el último día.', en: 'This is the will of my Father, that everyone who sees the Son and believes in him may have eternal life.' } },
      { role: { es: 'Evangelio', en: 'Gospel' }, ref: 'Jn 6, 37–40', lema: { es: 'El que cree en el Hijo tiene vida eterna, y yo lo resucitaré en el último día.', en: 'Everyone who believes in the Son has eternal life, and I shall raise him on the last day.' } },
    ],
  },
  {
    id: 'form2',
    label: { es: 'Formulario II · Yo soy la resurrección y la vida', en: 'Form II · I Am the Resurrection and the Life' },
    items: [
      { role: { es: 'Primera Lectura', en: 'First Reading' }, ref: 'Is 25, 6–10a (Pascua: Ap 21, 1–7)', lema: { es: 'El Señor aniquilará la muerte para siempre y enjugará las lágrimas de todos los rostros.', en: 'The Lord God will destroy death forever and wipe away the tears from all faces.' } },
      { role: { es: 'Salmo Responsorial', en: 'Responsorial Psalm' }, ref: 'Sal 102 (103)', lema: { es: '℟. El Señor es compasivo y misericordioso.', en: '℟. The Lord is kind and merciful.' } },
      { role: { es: 'Segunda Lectura (opcional)', en: 'Second Reading (optional)' }, ref: '1 Ts 4, 13–18', lema: { es: 'Así estaremos siempre con el Señor. Consuélense mutuamente con estas palabras.', en: 'Thus we shall always be with the Lord. Therefore, console one another with these words.' } },
      { role: { es: 'Aclamación', en: 'Gospel Acclamation' }, ref: '2 Tm 2, 11–12a', lema: { es: 'Si morimos con Cristo, viviremos con él; si perseveramos, reinaremos con él.', en: 'If we have died with Christ we shall also live with him.' } },
      { role: { es: 'Evangelio', en: 'Gospel' }, ref: 'Jn 11, 17–27', lema: { es: 'Yo soy la resurrección y la vida: el que cree en mí, aunque haya muerto, vivirá.', en: 'I am the resurrection and the life; whoever believes in me, even if he dies, will live.' } },
    ],
  },
  {
    id: 'ninos',
    label: { es: 'Exequias de Niños · Dejen que los niños vengan a mí', en: 'Funeral of Children · Let the Children Come to Me' },
    items: [
      { role: { es: 'Primera Lectura', en: 'First Reading' }, ref: 'Is 25, 6–9 · Lam 3, 17–26 · Ap 7, 9–17', lema: { es: 'Dios enjugará toda lágrima de sus ojos.', en: 'God will wipe away every tear from their eyes.' } },
      { role: { es: 'Salmo Responsorial', en: 'Responsorial Psalm' }, ref: 'Sal 22 (23) · Sal 24 (25)', lema: { es: '℟. El Señor es mi pastor, nada me falta.', en: '℟. The Lord is my shepherd; there is nothing I shall want.' } },
      { role: { es: 'Evangelio', en: 'Gospel' }, ref: 'Mc 10, 13–16 · Mt 11, 25–30 · Jn 6, 37–40', lema: { es: 'Dejen que los niños se acerquen a mí, porque de los que son como ellos es el reino de Dios.', en: 'Let the children come to me, for the Kingdom of God belongs to such as these.' } },
    ],
  },
];

export const BENDICION_SOLEMNE_EXEQUIAL = {
  invocaciones: [
    {
      es: 'Dios, fuente de todo consuelo, que con amor inefable creó al hombre y en la resurrección de su Hijo ha dado a los creyentes la esperanza de resucitar, derrame sobre ustedes su bendición.',
      en: 'May the God of all consolation bless you in every way and grant you peace all the days of your life.',
    },
    {
      es: 'Él conceda el perdón de toda culpa a los que aún vivimos en el mundo, y otorgue a los que han muerto el lugar de la luz y de la paz.',
      en: 'May God free you from all anxiety and strengthen your hearts in his love, and grant the departed a place of light and peace.',
    },
    {
      es: 'Y a todos nos conceda vivir eternamente felices con Cristo, al que proclamamos resucitado de entre los muertos.',
      en: 'And may he grant us all to live for ever in happiness with Christ, whom we proclaim as risen from the dead.',
    },
  ],
  final: {
    es: 'Y la bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes y los acompañe siempre.',
    en: 'And may almighty God bless you, the Father, and the Son, ✠ and the Holy Spirit.',
  },
};
