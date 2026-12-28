export interface BiText {
  es: string;
  en: string;
}

export interface LitanyLine {
  vEs: string;
  rEs: string;
  vEn: string;
  rEn: string;
}

export const INTRO_GENERAL_ORDENES: {
  id: string;
  title: BiText;
  items: { range: string; text: BiText }[];
}[] = [
  {
    id: 'I',
    title: { es: 'I. La Ordenación Sagrada (nn. 1–6)', en: 'I. Sacred Ordination (nn. 1–6)' },
    items: [
      {
        range: '1–2',
        text: {
          es: 'Por la ordenación sagrada, algunos fieles son instituidos en nombre de Cristo y reciben el don del Espíritu Santo para apacentar la Iglesia con la palabra y la gracia de Dios. El ministerio eclesiástico, instituido por Dios, se ejerce en tres órdenes: Obispos, Presbíteros y Diáconos.',
          en: 'By sacred Ordination, certain members of the Christian faithful are established in the name of Christ and receive the gift of the Holy Spirit to shepherd the Church through God’s word and grace, exercised in three orders: Bishops, Priests, and Deacons.',
        },
      },
      {
        range: '3–5',
        text: {
          es: 'Los Obispos poseen la plenitud del sacramento del Orden como sucesores de los Apóstoles, maestros de la fe, pontífices y pastores. Los Presbíteros, unidos al Obispo en el honor del sacerdocio, quedan consagrados a imagen de Cristo Sumo y Eterno Sacerdote para anunciar el Evangelio, dirigir al pueblo y celebrar el culto divino. A los Diáconos se les imponen las manos para el servicio —no para el sacerdocio— en el ministerio de la liturgia, de la palabra y de la caridad.',
          en: 'Bishops possess the fullness of Holy Orders as successors of the Apostles. Priests, united with the Bishop in the dignity of the priesthood, are consecrated in the image of Christ to preach, shepherd, and celebrate divine worship. Deacons receive the laying on of hands unto ministry, serving in liturgy, word, and charity.',
        },
      },
      {
        range: '6',
        text: {
          es: 'La Ordenación sagrada se confiere por la imposición de las manos del Obispo y la Plegaria de Ordenación con la que se bendice a Dios e invoca el don del Espíritu Santo, imprimiendo el carácter sagrado que configura con Cristo.',
          en: 'Sacred Ordination is conferred by the laying on of the Bishop’s hands and the Prayer of Ordination invoking the Holy Spirit, imprinting the sacred character that configures the ordained to Christ.',
        },
      },
    ],
  },
  {
    id: 'II',
    title: { es: 'II. Estructura de la Celebración (nn. 7–10)', en: 'II. Structure of the Celebration (nn. 7–10)' },
    items: [
      {
        range: '7–8',
        text: {
          es: 'La imposición de manos y la Plegaria de Ordenación son el elemento esencial. Mientras se imponen las manos, los fieles oran en silencio y participan en la Plegaria escuchándola y confirmándola con el Amén final. Los ritos preparatorios (elección, homilía, promesas, letanías) y explicativos manifiestan el ministerio conferido.',
          en: 'The laying on of hands and the Prayer of Ordination form the essential rite. During the laying on of hands the faithful pray in silence, joining in the Prayer by listening and ratifying it with Amen. Preparatory and explanatory rites illuminate the conferred ministry.',
        },
      },
      {
        range: '9–10',
        text: {
          es: 'La Ordenación se celebra siempre dentro de la Misa estacional (preferentemente en domingo o fiesta; se excluyen el Triduo Pascual, Miércoles de Ceniza, toda la Semana Santa y Fieles Difuntos), después del Evangelio y antes de la Liturgia Eucarística. Se omite la oración universal porque las letanías ocupan su lugar.',
          en: 'Ordination always takes place within Mass after the Gospel and before the Liturgy of the Eucharist (excluding the Paschal Triduum, Ash Wednesday, Holy Week, and All Souls’ Day). The Universal Prayer is omitted because the Litany of Supplication takes its place.',
        },
      },
    ],
  },
  {
    id: 'III',
    title: { es: 'III. Adaptaciones Regionales (n. 11)', en: 'III. Regional Adaptations (n. 11)' },
    items: [
      {
        range: '11',
        text: {
          es: 'Las Conferencias Episcopales pueden determinar el modo del asentimiento del pueblo, añadir preguntas pertinentes, precisar el gesto de obediencia y la manifestación externa del celibato y aprobar cantos. Sin embargo, jamás se puede omitir la imposición de manos ni reducir o sustituir la Plegaria de Ordenación.',
          en: 'Episcopal Conferences may adapt the form of popular assent, additional questions, the gesture of obedience, external expression of celibacy, and hymns; however, the laying on of hands may never be omitted, nor may the Prayer of Ordination be shortened or replaced.',
        },
      },
    ],
  },
];

export const LETANIA_ORDENACIONES: {
  saintsBishopExtra: LitanyLine[];
  saintsCommon: LitanyLine[];
  deliverance: LitanyLine[];
  petitions: (plural: boolean) => LitanyLine[];
} = {
  saintsBishopExtra: [
    { vEs: 'Santa María, Madre de Dios', rEs: 'ruega por nosotros', vEn: 'Holy Mary, Mother of God', rEn: 'pray for us' },
    { vEs: 'San Miguel, San Rafael y San Gabriel', rEs: 'rueguen por nosotros', vEn: 'St. Michael, St. Raphael, and St. Gabriel', rEn: 'pray for us' },
    { vEs: 'Santos Ángeles de Dios', rEs: 'rueguen por nosotros', vEn: 'Holy Angels of God', rEn: 'pray for us' },
    { vEs: 'San José', rEs: 'ruega por nosotros', vEn: 'St. Joseph', rEn: 'pray for us' },
    { vEs: 'San Pedro y San Pablo', rEs: 'rueguen por nosotros', vEn: 'St. Peter and St. Paul', rEn: 'pray for us' },
    { vEs: 'San Andrés, Santiago, San Juan y Santo Tomás', rEs: 'rueguen por nosotros', vEn: 'St. Andrew, St. James, St. John, and St. Thomas', rEn: 'pray for us' },
    { vEs: 'Santiago, San Felipe, San Bartolomé y San Mateo', rEs: 'rueguen por nosotros', vEn: 'St. James, St. Philip, St. Bartholomew, and St. Matthew', rEn: 'pray for us' },
    { vEs: 'San Simón, San Tadeo y San Matías', rEs: 'rueguen por nosotros', vEn: 'St. Simon, St. Jude, and St. Matthias', rEn: 'pray for us' },
    { vEs: 'Santa María Magdalena y todos los santos discípulos del Señor', rEs: 'rueguen por nosotros', vEn: 'St. Mary Magdalene and all holy disciples of the Lord', rEn: 'pray for us' },
    { vEs: 'San Esteban, San Ignacio de Antioquía y San Lorenzo', rEs: 'rueguen por nosotros', vEn: 'St. Stephen, St. Ignatius of Antioch, and St. Lawrence', rEn: 'pray for us' },
    { vEs: 'Santas Perpetua y Felicidad, Santa Inés y todos los santos mártires', rEs: 'rueguen por nosotros', vEn: 'Sts. Perpetua and Felicity, St. Agnes, and all holy martyrs', rEn: 'pray for us' },
    { vEs: 'San Gregorio, San Agustín, San Atanasio y San Basilio', rEs: 'rueguen por nosotros', vEn: 'St. Gregory, St. Augustine, St. Athanasius, and St. Basil', rEn: 'pray for us' },
    { vEs: 'San Martín, San Benito, Santos Francisco y Domingo', rEs: 'rueguen por nosotros', vEn: 'St. Martin, St. Benedict, Sts. Francis and Dominic', rEn: 'pray for us' },
    { vEs: 'San Francisco Javier y San Juan María Vianney', rEs: 'rueguen por nosotros', vEn: 'St. Francis Xavier and St. John Vianney', rEn: 'pray for us' },
    { vEs: 'Santa Catalina de Siena y Santa Teresa de Jesús', rEs: 'rueguen por nosotros', vEn: 'St. Catherine of Siena and St. Teresa of Jesus', rEn: 'pray for us' },
    { vEs: 'Todos los santos y santas de Dios', rEs: 'rueguen por nosotros', vEn: 'All holy men and women, Saints of God', rEn: 'pray for us' },
  ],
  saintsCommon: [
    { vEs: 'Santa María, Madre de Dios', rEs: 'ruega por nosotros', vEn: 'Holy Mary, Mother of God', rEn: 'pray for us' },
    { vEs: 'San Miguel y Santos Ángeles de Dios', rEs: 'rueguen por nosotros', vEn: 'St. Michael and Holy Angels of God', rEn: 'pray for us' },
    { vEs: 'San Juan Bautista y San José', rEs: 'rueguen por nosotros', vEn: 'St. John the Baptist and St. Joseph', rEn: 'pray for us' },
    { vEs: 'Todos los santos patriarcas y profetas', rEs: 'rueguen por nosotros', vEn: 'All holy Patriarchs and Prophets', rEn: 'pray for us' },
    { vEs: 'San Pedro y San Pablo, San Andrés y San Juan', rEs: 'rueguen por nosotros', vEn: 'Sts. Peter and Paul, St. Andrew, and St. John', rEn: 'pray for us' },
    { vEs: 'Todos los santos apóstoles y evangelistas, San Mateo', rEs: 'rueguen por nosotros', vEn: 'All holy Apostles and Evangelists, St. Matthew', rEn: 'pray for us' },
    { vEs: 'Santa María Magdalena y todos los santos discípulos del Señor', rEs: 'rueguen por nosotros', vEn: 'St. Mary Magdalene and all holy disciples of the Lord', rEn: 'pray for us' },
    { vEs: 'San Esteban, San Ignacio de Antioquía, San Lorenzo y San Vicente', rEs: 'rueguen por nosotros', vEn: 'St. Stephen, St. Ignatius of Antioch, St. Lawrence, and St. Vincent', rEn: 'pray for us' },
    { vEs: 'Santas Perpetua y Felicidad, Santa Inés y todos los santos mártires', rEs: 'rueguen por nosotros', vEn: 'Sts. Perpetua and Felicity, St. Agnes, and all holy martyrs', rEn: 'pray for us' },
    { vEs: 'San Gregorio, San Agustín, San Atanasio, San Basilio y San Efrén', rEs: 'rueguen por nosotros', vEn: 'St. Gregory, St. Augustine, St. Athanasius, St. Basil, and St. Ephrem', rEn: 'pray for us' },
    { vEs: 'San Martín, San Benito, Santos Francisco y Domingo', rEs: 'rueguen por nosotros', vEn: 'St. Martin, St. Benedict, Sts. Francis and Dominic', rEn: 'pray for us' },
    { vEs: 'San Francisco Javier y San Juan María Vianney', rEs: 'rueguen por nosotros', vEn: 'St. Francis Xavier and St. John Vianney', rEn: 'pray for us' },
    { vEs: 'Santa Catalina de Siena, Santa Teresa de Jesús y Santa Teresa del Niño Jesús', rEs: 'rueguen por nosotros', vEn: 'St. Catherine of Siena, St. Teresa of Jesus, and St. Thérèse of the Child Jesus', rEn: 'pray for us' },
    { vEs: 'Todos los santos y santas de Dios', rEs: 'rueguen por nosotros', vEn: 'All holy men and women, Saints of God', rEn: 'pray for us' },
  ],
  deliverance: [
    { vEs: 'Muéstrate propicio · De todo mal · De todo pecado · De la muerte eterna', rEs: 'líbranos, Señor', vEn: 'Lord, be merciful · From all evil · From every sin · From everlasting death', rEn: 'Lord, deliver us, we pray' },
    { vEs: 'Por tu encarnación · Por tu muerte y resurrección · Por el envío del Espíritu Santo', rEs: 'líbranos, Señor', vEn: 'By your Incarnation · By your Death and Resurrection · By the outpouring of the Holy Spirit', rEn: 'Lord, deliver us, we pray' },
  ],
  petitions: (plural: boolean) => {
    const targetEs = plural ? 'estos elegidos' : 'este elegido';
    const targetEn = plural ? 'these chosen men' : 'this chosen man';
    return [
      { vEs: 'Nosotros, que somos pecadores', rEs: 'te rogamos, óyenos', vEn: 'Be merciful to us sinners', rEn: 'Lord, we ask you, hear our prayer' },
      { vEs: 'Para que gobiernes y conserves a tu Santa Iglesia', rEs: 'te rogamos, óyenos', vEn: 'Guide and protect your holy Church', rEn: 'Lord, we ask you, hear our prayer' },
      { vEs: 'Para que asistas al Papa y a todos los miembros del clero en tu servicio santo', rEs: 'te rogamos, óyenos', vEn: 'Keep the Pope and all the ordained in faithful service to your Church', rEn: 'Lord, we ask you, hear our prayer' },
      { vEs: `Para que bendigas a ${targetEs}`, rEs: 'te rogamos, óyenos', vEn: `Bless ${targetEn}`, rEn: 'Lord, we ask you, hear our prayer' },
      { vEs: `Para que bendigas y santifiques a ${targetEs}`, rEs: 'te rogamos, óyenos', vEn: `Bless and sanctify ${targetEn}`, rEn: 'Lord, we ask you, hear our prayer' },
      { vEs: `Para que bendigas, santifiques y consagres a ${targetEs}`, rEs: 'te rogamos, óyenos', vEn: `Bless, sanctify, and consecrate ${targetEn}`, rEn: 'Lord, we ask you, hear our prayer' },
      { vEs: 'Para que concedas paz y concordia a todos los pueblos de la tierra', rEs: 'te rogamos, óyenos', vEn: 'Bring all peoples together in peace and true harmony', rEn: 'Lord, we ask you, hear our prayer' },
      { vEs: 'Para que tengas misericordia de todos los que sufren', rEs: 'te rogamos, óyenos', vEn: 'Comfort with your mercy the troubled and the afflicted', rEn: 'Lord, we ask you, hear our prayer' },
      { vEs: 'Para que nos fortalezcas y asistas en tu servicio santo', rEs: 'te rogamos, óyenos', vEn: 'Strengthen all of us and keep us in your holy service', rEn: 'Lord, we ask you, hear our prayer' },
      { vEs: 'Jesús, Hijo de Dios vivo', rEs: 'te rogamos, óyenos', vEn: 'Jesus, Son of the living God', rEn: 'Lord, we ask you, hear our prayer' },
      { vEs: 'Cristo, óyenos', rEs: 'Cristo, escúchanos', vEn: 'Christ, hear us', rEn: 'Christ, graciously hear us' },
    ];
  },
};

export const BISHOP_PROMISES: { es: string; en: string; final?: boolean }[] = [
  {
    es: '¿Quieres consagrarte hasta la muerte al ministerio episcopal que hemos heredado de los Apóstoles, y que por la imposición de nuestras manos te va a ser conferido con la gracia del Espíritu Santo?',
    en: 'Do you resolve by the grace of the Holy Spirit to discharge until death the office entrusted to us by the Apostles, which is about to be passed on to you by the laying on of our hands?',
  },
  {
    es: '¿Quieres anunciar con fidelidad y constancia el Evangelio de Jesucristo?',
    en: 'Do you resolve to preach the Gospel of Christ with constancy and fidelity?',
  },
  {
    es: '¿Quieres conservar íntegro y puro el depósito de la fe, tal como fue recibido de los Apóstoles y que la Iglesia ha conservado siempre y en todo lugar?',
    en: 'Do you resolve to guard the deposit of faith, entire and incorrupt, as handed down by the Apostles and preserved in the Church everywhere and at all times?',
  },
  {
    es: '¿Quieres edificar la Iglesia, Cuerpo de Cristo, y permanecer en su unidad con el Orden de los Obispos, bajo la autoridad del sucesor de Pedro?',
    en: 'Do you resolve to build up the Body of Christ, the Church, and to remain in the unity of that Body together with the Order of Bishops under the authority of the successor of Saint Peter the Apostle?',
  },
  {
    es: '¿Quieres obedecer fielmente al sucesor de Pedro?',
    en: 'Do you resolve to render obedience faithfully to the successor of the blessed Apostle Peter?',
  },
  {
    es: '¿Quieres cuidar del pueblo santo de Dios y dirigirlo por el camino de la salvación, con amor de padre, ayudado por tus presbíteros y diáconos?',
    en: 'Do you resolve as a devoted father to sustain the holy people of God and to guide them in the way of salvation in cooperation with the Priests and Deacons, your fellow ministers?',
  },
  {
    es: '¿Quieres ser siempre bondadoso y comprensivo con los pobres, con los inmigrantes y con todos los necesitados?',
    en: 'Do you resolve to show kindness and compassion in the name of the Lord to the poor, to strangers, and to all who are in need?',
  },
  {
    es: '¿Quieres, como buen pastor, buscar siempre a las ovejas dispersas y conducirlas al aprisco del Señor?',
    en: 'Do you resolve as a good shepherd to seek out the sheep who stray and gather them into the fold of the Lord?',
  },
  {
    es: '¿Quieres orar continuamente a Dios Padre todopoderoso en favor del pueblo santo, y ejercer de manera irreprochable las funciones del sumo sacerdocio?',
    en: 'Do you resolve to pray without ceasing to almighty God for his holy people and to carry out the office of High Priest without reproach?',
    final: true,
  },
];

export const PRIEST_PROMISES: { es: string; esPlural: string; en: string; final?: boolean }[] = [
  {
    es: '¿Quieres desempeñar siempre el ministerio sacerdotal en el grado de presbíteros, como fiel colaborador del Orden episcopal, apacentando el rebaño del Señor bajo la guía del Espíritu Santo?',
    esPlural: '¿Quieren desempeñar siempre el ministerio sacerdotal en el grado de presbíteros, como fieles colaboradores del Orden episcopal, apacentando el rebaño del Señor bajo la guía del Espíritu Santo?',
    en: 'Do you resolve with the help of the Holy Spirit to discharge without fail the office of priesthood in the presbyteral rank, as worthy fellow workers with the Order of Bishops in caring for the Lord’s flock?',
  },
  {
    es: '¿Quieres desempeñar con dedicación y sabiduría el ministerio de la palabra en la predicación del Evangelio y la exposición de la fe católica?',
    esPlural: '¿Quieren desempeñar con dedicación y sabiduría el ministerio de la palabra en la predicación del Evangelio y la exposición de la fe católica?',
    en: 'Do you resolve to exercise the ministry of the word worthily and wisely, preaching the Gospel and teaching the Catholic faith?',
  },
  {
    es: '¿Quieres celebrar con piedad y fidelidad los misterios de Cristo, especialmente el sacrificio de la Eucaristía y el sacramento de la Reconciliación, para alabanza de Dios y santificación del pueblo cristiano, según la tradición de la Iglesia?',
    esPlural: '¿Quieren celebrar con piedad y fidelidad los misterios de Cristo, especialmente el sacrificio de la Eucaristía y el sacramento de la Reconciliación, para alabanza de Dios y santificación del pueblo cristiano, según la tradición de la Iglesia?',
    en: 'Do you resolve to celebrate faithfully and reverently, in accord with the Church’s tradition, the mysteries of Christ, especially the sacrifice of the Eucharist and the Sacrament of Reconciliation, for the glory of God and the sanctification of the Christian people?',
  },
  {
    es: '¿Quieres implorar, junto con nosotros, la misericordia divina a favor del pueblo que te sea confiado, cumpliendo así el mandato de orar continuamente?',
    esPlural: '¿Quieren implorar, junto con nosotros, la misericordia divina a favor del pueblo que les sea confiado, cumpliendo así el mandato de orar continuamente?',
    en: 'Do you resolve to implore with us God’s mercy upon the people entrusted to your care by observing the command to pray without ceasing?',
  },
  {
    es: '¿Quieres unirte cada día más estrechamente a Cristo, sumo Sacerdote, que por nosotros se entregó al Padre como víctima santa, y consagrarte a Dios junto con él para la salvación de los hombres?',
    esPlural: '¿Quieren unirse cada día más estrechamente a Cristo, sumo Sacerdote, que por nosotros se entregó al Padre como víctima santa, y consagrarse a Dios junto con él para la salvación de los hombres?',
    en: 'Do you resolve to be united more closely every day to Christ the High Priest, who offered himself for us to the Father as a pure sacrifice, and with him to consecrate yourselves to God for the salvation of all?',
    final: true,
  },
];

export const DEACON_PROMISES: {
  es: string;
  esPlural: string;
  en: string;
  celibacyOnly?: boolean;
  final?: boolean;
}[] = [
  {
    es: '¿Quieres consagrarte al servicio de la Iglesia por la imposición de mis manos y la gracia del Espíritu Santo?',
    esPlural: '¿Quieren consagrarse al servicio de la Iglesia por la imposición de mis manos y la gracia del Espíritu Santo?',
    en: 'Do you resolve to be consecrated for the Church’s ministry by the laying on of my hands and the gift of the Holy Spirit?',
  },
  {
    es: '¿Quieres desempeñar, con humildad y amor, el ministerio de diácono como colaborador del Orden sacerdotal y en bien del pueblo cristiano?',
    esPlural: '¿Quieren desempeñar, con humildad y amor, el ministerio de diáconos como colaboradores del Orden sacerdotal y en bien del pueblo cristiano?',
    en: 'Do you resolve to discharge the office of Deacon with humble charity in order to assist the priestly Order and to benefit the Christian people?',
  },
  {
    es: '¿Quieres vivir el misterio de la fe con alma limpia, como dice el Apóstol, y proclamar esta fe de palabra y obra, según el Evangelio y la tradición de la Iglesia?',
    esPlural: '¿Quieren vivir el misterio de la fe con alma limpia, como dice el Apóstol, y proclamar esta fe de palabra y obra, según el Evangelio y la tradición de la Iglesia?',
    en: 'Do you resolve to hold fast to the mystery of the faith with a clear conscience, as the Apostle urges, and to proclaim this faith in word and deed according to the Gospel and the Church’s tradition?',
  },
  {
    es: 'Tú, que estás dispuesto a vivir el celibato: ¿Quieres ante Dios y ante la Iglesia, como signo de tu consagración a Cristo, observar durante toda la vida el celibato por causa del Reino de los cielos y para servicio de Dios y de los hombres?',
    esPlural: 'Ustedes, los que están dispuestos a vivir el celibato: ¿Quieren ante Dios y ante la Iglesia, como signo de su consagración a Cristo, observar durante toda la vida el celibato por causa del Reino de los cielos y para servicio de Dios y de los hombres?',
    en: 'In the presence of God and the Church, do you resolve, as a sign of your interior dedication to Christ, to remain celibate for the sake of the Kingdom of heaven and in lifelong service to God and mankind?',
    celibacyOnly: true,
  },
  {
    es: '¿Quieres conservar y acrecentar el espíritu de oración, tal como corresponde a tu género de vida, y fiel a este espíritu celebrar la Liturgia de las Horas, según tu condición, junto con el Pueblo de Dios y en beneficio suyo y de todo el mundo?',
    esPlural: '(Y todos ustedes), ¿quieren conservar y acrecentar el espíritu de oración, tal como corresponde a su género de vida, y fieles a este espíritu celebrar la Liturgia de las Horas, según su condición, junto con el Pueblo de Dios y en beneficio suyo y de todo el mundo?',
    en: 'Do you resolve to maintain and deepen the spirit of prayer that is proper to your way of life and, in keeping with this spirit and what is required of you, to celebrate faithfully the Liturgy of the Hours with and for the People of God and indeed for the whole world?',
  },
  {
    es: '¿Quieres imitar siempre en tu vida el ejemplo de Cristo, cuyo Cuerpo y Sangre servirás con tus propias manos?',
    esPlural: '¿Quieren imitar siempre en su vida el ejemplo de Cristo, cuyo Cuerpo y Sangre servirán con sus propias manos?',
    en: 'Do you resolve to conform your manner of life always to the example of Christ, of whose Body and Blood you are ministers?',
    final: true,
  },
];
