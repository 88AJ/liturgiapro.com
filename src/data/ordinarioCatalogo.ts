export interface CatalogPrefaceEntry {
  id: string;
  group:
    | 'adviento'
    | 'navidad'
    | 'cuaresma'
    | 'pascua'
    | 'ordinario'
    | 'santos';
  shortEs: string;
  shortEn: string;
  titleEs: string;
  titleEn: string;
  subtitleEs: string;
  subtitleEn: string;
  textEs: string;
  textEn: string;
}

export const PREFACE_GROUPS: {
  id: CatalogPrefaceEntry['group'];
  es: string;
  en: string;
}[] = [
  { id: 'adviento', es: 'Adviento', en: 'Advent' },
  { id: 'navidad', es: 'Navidad y Epifanía', en: 'Nativity & Epiphany' },
  { id: 'cuaresma', es: 'Cuaresma y Pasión', en: 'Lent & Passion' },
  { id: 'pascua', es: 'Pascua y Espíritu', en: 'Easter & Pentecost' },
  { id: 'ordinario', es: 'Tiempo Ordinario', en: 'Ordinary Time' },
  { id: 'santos', es: 'María, Santos y Difuntos', en: 'Mary, Saints & Dead' },
];

export const FULL_PREFACES_CATALOG: CatalogPrefaceEntry[] = [
  // ADVIENTO
  {
    id: 'adviento1',
    group: 'adviento',
    shortEs: 'Adviento I',
    shortEn: 'Advent I',
    titleEs: 'Prefacio I de Adviento',
    titleEn: 'Preface I of Advent',
    subtitleEs: 'Las dos venidas de Cristo (del I Domingo al 16 de diciembre)',
    subtitleEn: 'The two comings of Christ (1st Sunday to Dec 16)',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nQuien, al venir por vez primera en la humildad de nuestra carne, realizó el plan de redención trazado desde antiguo y nos abrió el camino de la salvación eterna; para que cuando venga de nuevo, en la majestad de su gloria, revelando así la plenitud de su obra, podamos recibir los bienes prometidos que ahora, en vigilante espera, confiamos alcanzar.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor he assumed at his first coming the lowliness of human flesh, and so fulfilled the design you formed long ago, and opened for us the way to eternal salvation, that, when he comes again in glory and majesty and all is at last made manifest, we who watch for that day may inherit the great promise in which now we dare to hope.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
  },
  {
    id: 'adviento2',
    group: 'adviento',
    shortEs: 'Adviento II',
    shortEn: 'Advent II',
    titleEs: 'Prefacio II de Adviento',
    titleEn: 'Preface II of Advent',
    subtitleEs: 'La doble espera de Cristo (del 17 al 24 de diciembre)',
    subtitleEn: 'The twofold expectation of Christ (Dec 17 to 24)',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nA quien todos los profetas anunciaron, la Virgen esperó con inefable amor de madre, Juan el Bautista proclamó ya próximo y señaló después entre los hombres.\n\nÉl mismo nos concede ahora prepararnos con alegría al misterio de su nacimiento, para encontrarnos así, cuando llegue, velando en oración y cantando su alabanza.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor all the oracles of the prophets foretold him, the Virgin Mother longed for him with love beyond all telling, John the Baptist sang of his coming and proclaimed his presence when he came. It is by his gift that already we rejoice at the mystery of his Nativity, so that he may find us watchful in prayer and exultant in his praise.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
  },

  // NAVIDAD Y EPIFANÍA
  {
    id: 'navidad1',
    group: 'navidad',
    shortEs: 'Navidad I',
    shortEn: 'Nativity I',
    titleEs: 'Prefacio I de Navidad',
    titleEn: 'Preface I of the Nativity of the Lord',
    subtitleEs: 'Cristo, luz verdadera',
    subtitleEn: 'Christ the Light',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque gracias al misterio de la Palabra hecha carne, la luz de tu gloria brilló ante nuestros ojos con nuevo resplandor, para que, conociendo a Dios visiblemente, por él seamos llevados al amor de lo invisible.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor in the mystery of the Word made flesh a new light of your glory has shone upon the eyes of our mind, so that, as we recognize in him God made visible, we may be caught up through him in love of things invisible.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
  },
  {
    id: 'navidad2',
    group: 'navidad',
    shortEs: 'Navidad II',
    shortEn: 'Nativity II',
    titleEs: 'Prefacio II de Navidad',
    titleEn: 'Preface II of the Nativity of the Lord',
    subtitleEs: 'La restauración del universo por la Encarnación',
    subtitleEn: 'The restoration of the universe through the Incarnation',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nPorque en el misterio santo que hoy celebramos, Cristo, el Señor, sin dejar la gloria del Padre, se hace presente entre nosotros de un modo nuevo: el que era invisible en su naturaleza se hace visible al asumir la nuestra; el que fue engendrado antes de todos los siglos comienza a existir en el tiempo, para asumir en sí mismo todo lo creado, reconstruir lo que estaba caído y llamar de nuevo al hombre descarriado al Reino de los cielos.\n\nPor eso, nosotros, llenos de alegría, te aclamamos con los ángeles, diciendo:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor on the feast of this awe-filled mystery, though invisible in his own divine nature, he has appeared visibly in ours; and begotten before all ages, he has begun to exist in time; so that, raising up in himself all that was cast down, he might restore unity to all creation and call straying humanity back to the heavenly Kingdom.\n\nAnd so, with all the Angels, we praise you, as in joyful celebration we acclaim:',
  },
  {
    id: 'navidad3',
    group: 'navidad',
    shortEs: 'Navidad III',
    shortEn: 'Nativity III',
    titleEs: 'Prefacio III de Navidad',
    titleEn: 'Preface III of the Nativity of the Lord',
    subtitleEs: 'El maravilloso intercambio que nos salvó',
    subtitleEn: 'The exchange in the Incarnation of the Word',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nEn quien hoy resplandece el admirable intercambio que nos salva: pues al revestirse tu Palabra de nuestra humana fragilidad, nuestra condición mortal alcanza una dignidad sin fin, y, por esta unión admirable, nosotros llegamos a ser eternos.\n\nPor eso, unidos a los coros angélicos, te alabamos llenos de alegría, diciendo:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor through him the holy exchange that restores our life has shone forth today in splendor: when our frailty is assumed by your Word not only does human mortality receive unending honor but by this wondrous union we, too, are made eternal.\n\nAnd so, in company with the choirs of Angels, we praise you, and with joy we proclaim:',
  },
  {
    id: 'epifania',
    group: 'navidad',
    shortEs: 'Epifanía',
    shortEn: 'Epiphany',
    titleEs: 'Prefacio de la Epifanía del Señor',
    titleEn: 'Preface of the Epiphany of the Lord',
    subtitleEs: 'Cristo, luz de las naciones',
    subtitleEn: 'Christ the Light of the Nations',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque hoy has revelado en Cristo el misterio de nuestra salvación, para iluminar con su luz a todos los pueblos; pues al manifestarse él en nuestra carne mortal, nos has restaurado con la gloria nueva de su inmortalidad.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor today you have revealed the mystery of our salvation in Christ as a light for the nations, and, when he appeared in our mortal nature, you made us new by the glory of his immortal nature.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
  },

  // CUARESMA Y PASIÓN
  {
    id: 'cuaresma1',
    group: 'cuaresma',
    shortEs: 'Cuaresma I',
    shortEn: 'Lent I',
    titleEs: 'Prefacio I de Cuaresma',
    titleEn: 'Preface I of Lent',
    subtitleEs: 'Sentido espiritual de la Cuaresma',
    subtitleEn: 'The spiritual meaning of Lent',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nPorque cada año concedes a tus hijos anhelar, con el gozo de habernos purificado, la solemnidad de la Pascua, para que, por medio de una vida más entregada a la oración y a la caridad fraterna, por la celebración de los misterios que nos dieron nueva vida, lleguemos a ser plenamente hijos tuyos.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor by your gracious gift each year your faithful await the sacred paschal feasts with the joy of minds made pure, so that, more eagerly intent on prayer and on the works of charity, and participating in the mysteries by which they have been reborn, they may be led to the fullness of grace that you bestow on your sons and daughters.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
  },
  {
    id: 'cuaresma2',
    group: 'cuaresma',
    shortEs: 'Cuaresma II',
    shortEn: 'Lent II',
    titleEs: 'Prefacio II de Cuaresma',
    titleEn: 'Preface II of Lent',
    subtitleEs: 'La penitencia espiritual',
    subtitleEn: 'Spiritual penance',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque has establecido este tiempo favorable para que tus hijos renueven la pureza de su corazón, y así, libres de afectos desordenados, vivan los acontecimientos de este mundo que pasa con la mirada fija en los bienes que permanecen para siempre.\n\nPor eso, con todos los ángeles y los santos, te alabamos proclamando sin cesar:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor you have given your children a sacred time for the renewing and purifying of their hearts, that, freed from disordered affections, they may so deal with the things of this passing world as to hold rather to the things that eternally endure.\n\nAnd so, with all the Angels and Saints, we praise you, as without end we acclaim:',
  },
  {
    id: 'cuaresma3',
    group: 'cuaresma',
    shortEs: 'Cuaresma III',
    shortEn: 'Lent III',
    titleEs: 'Prefacio III de Cuaresma',
    titleEn: 'Preface III of Lent',
    subtitleEs: 'Los frutos de la abstinencia',
    subtitleEn: 'The fruits of abstinence',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque quieres que con nuestras privaciones voluntarias te demos gracias, dobleguemos nuestro orgullo, compartamos el pan con los necesitados e imitemos así tu generosidad.\n\nPor eso, con la multitud de los ángeles, te glorificamos a una sola voz, diciendo:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor you will that our self-denial should give you thanks, humble our sinful pride, contribute to the feeding of the poor, and so help us imitate you in your kindness.\n\nAnd so we glorify you with countless Angels, as with one voice of praise we acclaim:',
  },
  {
    id: 'cuaresma4',
    group: 'cuaresma',
    shortEs: 'Cuaresma IV',
    shortEn: 'Lent IV',
    titleEs: 'Prefacio IV de Cuaresma',
    titleEn: 'Preface IV of Lent',
    subtitleEs: 'Los frutos del ayuno',
    subtitleEn: 'The fruits of fasting',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque con el ayuno corporal refrenas nuestras pasiones, elevas nuestro espíritu, nos das fuerza y recompensa, por Cristo, Señor nuestro.\n\nPor él, los ángeles alaban tu gloria, te adoran las dominaciones y tiemblan las potestades. Permítenos asociarnos a sus voces cantando humildemente tu alabanza:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor through bodily fasting you restrain our faults, raise up our minds, and bestow both virtue and its rewards, through Christ our Lord.\n\nThrough him the Angels praise your majesty, Dominions adore and Powers tremble before you. May our voices, we pray, join with theirs in humble praise, as we acclaim:',
  },
  {
    id: 'pasion1',
    group: 'cuaresma',
    shortEs: 'Pasión I',
    shortEn: 'Passion I',
    titleEs: 'Prefacio I de la Pasión del Señor',
    titleEn: 'Preface I of the Passion of the Lord',
    subtitleEs: 'La fuerza salvadora de la Cruz',
    subtitleEn: 'The power of the Cross',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque mediante la pasión salvadora de tu Hijo, el universo entero ha comprendido cómo debe alabar tu grandeza, pues por la fuerza inefable de la cruz se manifiesta el juicio del mundo y el poder del Crucificado.\n\nPor eso, Señor, también nosotros, llenos de alegría, te aclamamos con los ángeles y los santos, diciendo:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor through the saving Passion of your Son the whole world has received a heart to confess the infinite power of your majesty, since by the wondrous power of the Cross your judgment on the world is now revealed and the authority of Christ crucified.\n\nAnd so, Lord, with all the Angels and Saints, we, too, give you thanks, as in exultation we acclaim:',
  },
  {
    id: 'pasion2',
    group: 'cuaresma',
    shortEs: 'Pasión II',
    shortEn: 'Passion II',
    titleEs: 'Prefacio II de la Pasión del Señor',
    titleEn: 'Preface II of the Passion of the Lord',
    subtitleEs: 'La victoria de la Pasión',
    subtitleEn: 'The victory of the Passion',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nPorque se acercan ya los días santos de su pasión salvadora y de su gloriosa resurrección; en ellos celebramos su triunfo sobre la soberbia del antiguo enemigo y el misterio de nuestra redención.\n\nPor él, los ángeles alaban tu gloria, te adoran las dominaciones y tiemblan las potestades; los cielos, sus virtudes y los santos serafines te celebran unidos en común alegría. Permítenos asociarnos a sus voces cantando humildemente tu alabanza:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor the days of his saving Passion and glorious Resurrection are approaching, by which the pride of the ancient foe is vanquished and the mystery of our redemption in Christ is celebrated.\n\nThrough him the host of Angels adores your majesty and rejoices in your presence for ever. May our voices, we pray, join with theirs in one chorus of exultant praise, as we acclaim:',
  },

  // PASCUA, ASCENSIÓN Y PENTECOSTÉS
  {
    id: 'pascua1',
    group: 'pascua',
    shortEs: 'Pascua I',
    shortEn: 'Easter I',
    titleEs: 'Prefacio I de Pascua',
    titleEn: 'Preface I of Easter',
    subtitleEs: 'El Misterio Pascual',
    subtitleEn: 'The Paschal Mystery',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación glorificarte siempre, Señor, pero más que nunca en este tiempo en que Cristo, nuestra Pascua, fue inmolado.\n\nPorque él es el verdadero Cordero que quitó el pecado del mundo; muriendo destruyó nuestra muerte, y resucitando restauró la vida.\n\nPor eso, con esta efusión del gozo pascual, el mundo entero desborda de alegría, y también los coros celestiales, los ángeles y los arcángeles, cantan sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, at all times to acclaim you, O Lord, but in this time above all to laud you yet more gloriously, when Christ our Passover has been sacrificed.\n\nFor he is the true Lamb who has taken away the sins of the world; by dying he has destroyed our death, and by rising, restored our life.\n\nTherefore, overcome with paschal joy, every land, every people exults in your praise and even the heavenly Powers, with the angelic hosts, sing together the unending hymn of your glory, as they acclaim:',
  },
  {
    id: 'pascua2',
    group: 'pascua',
    shortEs: 'Pascua II',
    shortEn: 'Easter II',
    titleEs: 'Prefacio II de Pascua',
    titleEn: 'Preface II of Easter',
    subtitleEs: 'La vida nueva en Cristo',
    subtitleEn: 'New life in Christ',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación glorificarte siempre, Señor, pero más que nunca en este tiempo en que Cristo, nuestra Pascua, fue inmolado.\n\nPor él, los hijos de la luz nacen a la vida eterna y se abren para los creyentes las puertas del Reino de los cielos; porque en su muerte fue redimida nuestra muerte y en su resurrección resucitó la vida de todos.\n\nPor eso, con esta efusión del gozo pascual, el mundo entero desborda de alegría, y también los coros celestiales cantan sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, at all times to acclaim you, O Lord, but in this time above all to laud you yet more gloriously, when Christ our Passover has been sacrificed.\n\nThrough him the children of light rise to eternal life and the halls of the heavenly Kingdom are thrown open to the faithful; for his Death is our ransom from death, and in his rising the life of all has risen.\n\nTherefore, overcome with paschal joy, every land, every people exults in your praise as they acclaim:',
  },
  {
    id: 'pascua3',
    group: 'pascua',
    shortEs: 'Pascua III',
    shortEn: 'Easter III',
    titleEs: 'Prefacio III de Pascua',
    titleEn: 'Preface III of Easter',
    subtitleEs: 'Cristo vivo intercede siempre por nosotros',
    subtitleEn: 'Christ living and always interceding for us',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación glorificarte siempre, Señor, pero más que nunca en este tiempo en que Cristo, nuestra Pascua, fue inmolado.\n\nEl cual no cesa de ofrecerse por nosotros y de interceder por nuestra causa ante ti; inmolado ya no vuelve a morir, y sacrificado vive para siempre.\n\nPor eso, con esta efusión del gozo pascual, el mundo entero desborda de alegría, y también los coros celestiales cantan sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, at all times to acclaim you, O Lord, but in this time above all to laud you yet more gloriously, when Christ our Passover has been sacrificed.\n\nHe never ceases to offer himself for us, but defends us and ever pleads our cause before you: he is the sacrificial Victim who dies no more, the Lamb, once slain, who lives for ever.\n\nTherefore, overcome with paschal joy, every land, every people exults in your praise as they acclaim:',
  },
  {
    id: 'pascua4',
    group: 'pascua',
    shortEs: 'Pascua IV',
    shortEn: 'Easter IV',
    titleEs: 'Prefacio IV de Pascua',
    titleEn: 'Preface IV of Easter',
    subtitleEs: 'La restauración del universo por el Misterio Pascual',
    subtitleEn: 'The restoration of the universe through the Paschal Mystery',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación glorificarte siempre, Señor, pero más que nunca en este tiempo en que Cristo, nuestra Pascua, fue inmolado.\n\nPorque destruida la antigua situación de pecado, se renueva todo lo que estaba caído y en Cristo se restablece la integridad de nuestra vida.\n\nPor eso, con esta efusión del gozo pascual, el mundo entero desborda de alegría, y también los coros celestiales cantan sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, at all times to acclaim you, O Lord, but in this time above all to laud you yet more gloriously, when Christ our Passover has been sacrificed.\n\nFor, with the old order destroyed, a universe cast down is renewed, and integrity of life is restored to us in Christ.\n\nTherefore, overcome with paschal joy, every land, every people exults in your praise as they acclaim:',
  },
  {
    id: 'pascua5',
    group: 'pascua',
    shortEs: 'Pascua V',
    shortEn: 'Easter V',
    titleEs: 'Prefacio V de Pascua',
    titleEn: 'Preface V of Easter',
    subtitleEs: 'Cristo, Sacerdote y Víctima',
    subtitleEn: 'Christ, Priest and Victim',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación glorificarte siempre, Señor, pero más que nunca en este tiempo en que Cristo, nuestra Pascua, fue inmolado.\n\nEl cual, con la entrega de su cuerpo en la cruz, llevó a plenitud los sacrificios antiguos y, al ofrecerse a ti por nuestra salvación, quiso ser al mismo tiempo sacerdote, altar y cordero.\n\nPor eso, con esta efusión del gozo pascual, el mundo entero desborda de alegría, y también los coros celestiales cantan sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, at all times to acclaim you, O Lord, but in this time above all to laud you yet more gloriously, when Christ our Passover has been sacrificed.\n\nBy the oblation of his Body, he brought the sacrifices of old to fulfillment in the reality of the Cross and, by commending himself to you for our salvation, showed himself the Priest, the Altar, and the Lamb of sacrifice.\n\nTherefore, overcome with paschal joy, every land, every people exults in your praise as they acclaim:',
  },
  {
    id: 'pentecostes',
    group: 'pascua',
    shortEs: 'Pentecostés',
    shortEn: 'Pentecost',
    titleEs: 'Prefacio de Pentecostés',
    titleEn: 'Preface of Pentecost',
    subtitleEs: 'El Misterio del Espíritu Santo en la Iglesia',
    subtitleEn: 'The Mystery of Pentecost',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque hoy has llevado a plenitud el misterio pascual derramando el Espíritu Santo sobre aquellos que, por su unión con tu Hijo único, has adoptado como hijos; este mismo Espíritu, en el nacimiento de la Iglesia, dio a conocer a todos los pueblos el misterio de Dios y unió en la confesión de una misma fe la diversidad de las lenguas.\n\nPor eso, con esta efusión del gozo pascual, el mundo entero desborda de alegría, y también los coros celestiales cantan sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor, bringing your Paschal Mystery to completion, you bestowed the Holy Spirit today on those you made your adopted children by uniting them to your Only Begotten Son. This same Spirit, as the Church came to birth, opened to all peoples the knowledge of God and brought together the many languages of the earth in profession of the one faith.\n\nTherefore, overcome with paschal joy, every land, every people exults in your praise as they acclaim:',
  },

  // TIEMPO ORDINARIO
  {
    id: 'domingo1',
    group: 'ordinario',
    shortEs: 'Domingos I',
    shortEn: 'Sundays I',
    titleEs: 'Prefacio I de los Domingos del Tiempo Ordinario',
    titleEn: 'Preface I of the Sundays in Ordinary Time',
    subtitleEs: 'El misterio pascual y el Pueblo de Dios',
    subtitleEn: 'The Paschal Mystery and the People of God',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nQuien, por su misterio pascual, realizó la obra maravillosa de llamarnos de las tinieblas a su luz admirable, y de la esclavitud del pecado y de la muerte a la gloria de ser llamados linaje escogido, sacerdocio real, nación consagrada, pueblo de tu propiedad, para que, en todo lugar, anunciemos tus maravillas.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor through his Paschal Mystery, he accomplished the marvelous deed, by which he has freed us from the yoke of sin and death, summoning us to the glory of being now called a chosen race, a royal priesthood, a holy nation, a people for your own possession, to proclaim everywhere your mighty works, for you have called us out of darkness into your own wonderful light.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
  },
  {
    id: 'domingo2',
    group: 'ordinario',
    shortEs: 'Domingos II',
    shortEn: 'Sundays II',
    titleEs: 'Prefacio II de los Domingos del Tiempo Ordinario',
    titleEn: 'Preface II of the Sundays in Ordinary Time',
    subtitleEs: 'El misterio de la salvación',
    subtitleEn: 'The mystery of salvation',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nQuien, compadecido del extravío de los hombres, quiso nacer de la Virgen; sufriendo la cruz nos libró de muerte eterna, y resucitando de entre los muertos nos dio vida eterna.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor out of compassion for the waywardness that is ours, he humbled himself and was born of the Virgin; by the passion of the Cross he freed us from unending death, and by rising from the dead he gave us life eternal.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
  },
  {
    id: 'domingo3',
    group: 'ordinario',
    shortEs: 'Domingos III',
    shortEn: 'Sundays III',
    titleEs: 'Prefacio III de los Domingos del Tiempo Ordinario',
    titleEn: 'Preface III of the Sundays in Ordinary Time',
    subtitleEs: 'La salvación del hombre por un hombre',
    subtitleEn: 'The salvation of humanity by a human being',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nReconocemos como obra de tu poder admirable no sólo haber socorrido nuestra debilidad con tu fuerza divina, sino también haber previsto el remedio en la misma naturaleza mortal, y así, con lo que fue la causa de nuestra ruina, con eso mismo nos diste la salvación, por Cristo, Señor nuestro.\n\nPor él, los ángeles cantan con júbilo eterno y nosotros nos unimos a sus voces cantando humildemente tu alabanza:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor we know it belongs to your boundless glory, that you came to the aid of mortal beings with your divinity and even fashioned for us a remedy out of mortality itself, that the cause of our downfall might become the means of our salvation, through Christ our Lord.\n\nThrough him the host of Angels adores your majesty and rejoices in your presence for ever. May our voices, we pray, join with theirs in one chorus of exultant praise, as we acclaim:',
  },
  {
    id: 'domingo4',
    group: 'ordinario',
    shortEs: 'Domingos IV',
    shortEn: 'Sundays IV',
    titleEs: 'Prefacio IV de los Domingos del Tiempo Ordinario',
    titleEn: 'Preface IV of the Sundays in Ordinary Time',
    subtitleEs: 'Historia de la salvación',
    subtitleEn: 'The history of salvation',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nQuien, con su nacimiento, renovó la vieja condición humana; con su pasión, destruyó nuestro pecado; con su resurrección de entre los muertos, nos aseguró el acceso a la vida eterna; y, con su ascensión a ti, Padre, nos abrió las puertas del cielo.\n\nPor eso, unidos a los ángeles y a los santos, cantamos el himno de tu alabanza, diciendo sin cesar:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor by his birth he brought renewal to humanity’s fallen state, and by his suffering, canceled out our sins; by his rising from the dead he has opened the way to eternal life, and by ascending to you, O Father, he has unlocked the gates of heaven.\n\nAnd so, with the company of Angels and Saints, we sing the hymn of your praise, as without end we acclaim:',
  },
  {
    id: 'comun1',
    group: 'ordinario',
    shortEs: 'Común I',
    shortEn: 'Common I',
    titleEs: 'Prefacio Común I',
    titleEn: 'Common Preface I',
    subtitleEs: 'Restauración de todas las cosas en Cristo',
    subtitleEn: 'Restoration of all things in Christ',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nEn quien quisiste recapitular todas las cosas y nos hiciste partícipes de su plenitud. Él, siendo de condición divina, se anonadó a sí mismo y, por la sangre de su cruz, puso en paz todas las cosas.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nIn him you have been pleased to renew all things, giving us all a share in his fullness. For though he was in the form of God, he emptied himself and by the blood of his Cross brought peace to all creation.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
  },
  {
    id: 'comun2',
    group: 'ordinario',
    shortEs: 'Común II',
    shortEn: 'Common II',
    titleEs: 'Prefacio Común II',
    titleEn: 'Common Preface II',
    subtitleEs: 'La salvación por Cristo',
    subtitleEn: 'Salvation through Christ',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Padre santo, por Jesucristo, tu Hijo amado. Por él, que es tu Palabra, hiciste todas las cosas; tú nos lo enviaste para que, hecho hombre por obra del Espíritu Santo y nacido de María, la Virgen, fuera nuestro Salvador y Redentor.\n\nÉl, en cumplimiento de tu voluntad, para destruir la muerte y manifestar la resurrección, extendió sus brazos en la cruz, y así adquirió para ti un pueblo santo.\n\nPor eso, con los ángeles y los santos, proclamamos tu gloria, diciendo a una sola voz:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Father most holy, through your beloved Son, Jesus Christ, your Word through whom you made all things, whom you sent as our Savior and Redeemer, incarnate by the Holy Spirit and born of the Virgin.\n\nFulfilling your will and gaining for you a holy people, he stretched out his hands as he endured his Passion, so as to break the bonds of death and manifest the resurrection.\n\nAnd so, with the Angels and all the Saints we declare your glory, as with one voice we acclaim:',
  },
  {
    id: 'comun3',
    group: 'ordinario',
    shortEs: 'Común III',
    shortEn: 'Common III',
    titleEs: 'Prefacio Común III',
    titleEn: 'Common Preface III',
    subtitleEs: 'Alabanza por la creación y regeneración del hombre',
    subtitleEn: 'Praise to God for creation and regeneration',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nEn ti vivimos, nos movemos y existimos; y todavía peregrinos en este mundo, no sólo experimentamos las pruebas cotidianas de tu amor, sino que poseemos ya en prenda la vida futura. Pues al tener las primicias del Espíritu, por el cual resucitaste a Jesús de entre los muertos, esperamos disfrutar eternamente del misterio pascual.\n\nPor eso, te alabamos con todos los ángeles y, llenos de alegría, te aclamamos diciendo:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nIn you we live and move and have our being, and while in this body we not only experience the daily effects of your care, but even now possess the pledge of life eternal. For, having received the first fruits of the Spirit, through whom you raised up Jesus from the dead, we hope for an everlasting share in the Paschal Mystery.\n\nAnd so, with all the Angels, we praise you, as in joyful celebration we acclaim:',
  },
  {
    id: 'comun4',
    group: 'ordinario',
    shortEs: 'Común IV',
    shortEn: 'Common IV',
    titleEs: 'Prefacio Común IV',
    titleEn: 'Common Preface IV',
    subtitleEs: 'La alabanza, don de Dios',
    subtitleEn: 'Praise, the gift of God',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPues aunque no necesitas de nuestra alabanza, es don tuyo que seamos agradecidos; y aunque nuestras bendiciones no aumentan tu gloria, nos aprovechan para nuestra salvación, por Cristo, Señor nuestro.\n\nPor eso, unidos a los ángeles, te aclamamos llenos de alegría:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor, although you have no need of our praise, yet our thanksgiving is itself your gift, since our praises add nothing to your greatness but profit us for salvation, through Christ our Lord.\n\nAnd so, in company with the choirs of Angels, we praise you, and with joy we proclaim:',
  },

  // MARÍA, SANTOS Y DIFUNTOS
  {
    id: 'maria1',
    group: 'santos',
    shortEs: 'Virgen María I',
    shortEn: 'B.V.M. I',
    titleEs: 'Prefacio I de Santa María Virgen',
    titleEn: 'Preface I of the Blessed Virgin Mary',
    subtitleEs: 'La Maternidad de la santísima Virgen María',
    subtitleEn: 'The Motherhood of the Blessed Virgin Mary',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, y alabar, bendecir y proclamar tu gloria en esta celebración de santa María, siempre Virgen.\n\nPorque ella concibió a tu Hijo único por obra del Espíritu Santo y, sin perder la gloria de su virginidad, derramó sobre el mundo la luz eterna, Jesucristo, Señor nuestro.\n\nPor él, los ángeles y los arcángeles celebran tu gloria; permítenos asociarnos a sus voces cantando humildemente tu alabanza:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, and to praise, bless, and glorify your name on this celebration of the Blessed ever-Virgin Mary.\n\nFor by the overshadowing of the Holy Spirit she conceived your Only Begotten Son, and without losing the glory of virginity, brought forth into the world the eternal Light, Jesus Christ our Lord.\n\nThrough him the Angels praise your majesty; may our voices, we pray, join with theirs in humble praise, as we acclaim:',
  },
  {
    id: 'maria2',
    group: 'santos',
    shortEs: 'Virgen María II',
    shortEn: 'B.V.M. II',
    titleEs: 'Prefacio II de Santa María Virgen',
    titleEn: 'Preface II of the Blessed Virgin Mary',
    subtitleEs: 'La Iglesia alaba a Dios con las palabras de María',
    subtitleEn: 'The Church praises God with the words of Mary',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, y proclamarte grande en tu alabanza al conmemorar a la bienaventurada Virgen María.\n\nElla, al acoger tu Palabra en su corazón inmaculado, mereció concebirla en su seno virginal y, al dar a luz a su Creador, preparó el nacimiento de la Iglesia. Ella, al pie de la cruz, aceptó el testamento del amor divino y recibió como hijos a todos los hombres, nacidos a la vida celestial por la muerte de Cristo.\n\nPor eso, con todos los ángeles y los santos, te alabamos proclamando sin cesar:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, and to proclaim your greatness with due praise as we honor the Blessed Virgin Mary.\n\nReceiving your Word in her immaculate heart, she was found worthy to conceive him in her virgin’s womb and, giving birth to the Creator, she nurtured the beginnings of the Church. Standing beside the Cross, she received the testament of divine love and took to herself as sons and daughters all those who by the Death of Christ are born to heavenly life.\n\nAnd so, with all the Angels and Saints, we praise you, as without end we acclaim:',
  },
  {
    id: 'martires1',
    group: 'santos',
    shortEs: 'Mártires I',
    shortEn: 'Martyrs I',
    titleEs: 'Prefacio I de los Santos Mártires',
    titleEn: 'Preface I of Holy Martyrs',
    subtitleEs: 'Signo y ejemplo del martirio',
    subtitleEn: 'The sign and example of martyrdom',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque la sangre de los santos mártires, derramada como la de Cristo para confesar tu nombre, manifiesta las maravillas de tu poder; pues en su martirio, Señor, sacas fuerza de lo débil, haciendo de la fragilidad tu propio testimonio, por Cristo, Señor nuestro.\n\nPor eso, como los ángeles te cantan en el cielo, así nosotros en la tierra te aclamamos, diciendo sin cesar:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor the blood of your blessed Martyrs, poured out like Christ’s to glorify your name, shows forth your marvelous works, by which in our weakness you perfect your power and on the feeble bestow strength to bear you witness, through Christ our Lord.\n\nAnd so, with the Powers of heaven, we worship you constantly on earth, and before your majesty without end we acclaim:',
  },
  {
    id: 'santos1',
    group: 'santos',
    shortEs: 'Santos I',
    shortEn: 'Saints I',
    titleEs: 'Prefacio I de los Santos',
    titleEn: 'Preface I of Holy Men and Women',
    subtitleEs: 'La gloria de los santos',
    subtitleEn: 'The glory of the Saints',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque eres glorificado en la asamblea de tus santos y, al coronar sus méritos, coronas tu propia obra. En su vida nos proporcionas ejemplo, ayuda en su intercesión y comunión en su amistad, para que, rodeados de tantos testigos, corramos con constancia hacia la meta y alcancemos con ellos la corona incorruptible de la gloria, por Cristo, Señor nuestro.\n\nPor eso, con los ángeles y los arcángeles y con la multitud de los santos, te cantamos un himno de alabanza diciendo sin cesar:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor you are praised in the company of your Saints and, in crowning their merits, you crown your own gifts. By their way of life you offer us an example, by communion with them you give us companionship, by their intercession, sure support, so that, encouraged by so great a cloud of witnesses, we may run as victors in the race before us and win with them the imperishable crown of glory, through Christ our Lord.\n\nAnd so, with the Angels and Archangels, and with the great multitude of the Saints, we sing the hymn of your praise, as without end we acclaim:',
  },
  {
    id: 'difuntos1',
    group: 'santos',
    shortEs: 'Difuntos I',
    shortEn: 'Dead I',
    titleEs: 'Prefacio I de Difuntos',
    titleEn: 'Preface I for the Dead',
    subtitleEs: 'La esperanza de la resurrección en Cristo',
    subtitleEn: 'The hope of resurrection in Christ',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nEn él brilla la esperanza de nuestra feliz resurrección; y así, aunque la certeza de morir nos entristece, nos consuela la promesa de la futura inmortalidad. Porque la vida de los que en ti creemos, Señor, no termina, se transforma; y al deshacerse nuestra morada terrenal, adquirimos una mansión eterna en el cielo.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nIn him the hope of blessed resurrection has dawned, that those saddened by the certainty of dying might be consoled by the promise of immortality to come. Indeed for your faithful, Lord, life is changed not ended, and, when this earthly dwelling turns to dust, an eternal dwelling is made ready for them in heaven.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
  },
  {
    id: 'difuntos2',
    group: 'santos',
    shortEs: 'Difuntos II',
    shortEn: 'Dead II',
    titleEs: 'Prefacio II de Difuntos',
    titleEn: 'Preface II for the Dead',
    subtitleEs: 'Cristo murió para que nosotros vivamos',
    subtitleEn: 'Christ died that we might live',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nPorque él mismo aceptó la muerte para librarnos a todos de morir; más aún, quiso entregar su vida para que todos viviéramos eternamente para ti.\n\nPor eso, unidos a los coros angélicos, te aclamamos llenos de alegría:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor he alone accepted death, so that we might all escape from dying; indeed, he chose to die, so that we might live for ever for you.\n\nAnd so, in company with the choirs of Angels, we praise you, and with joy we proclaim:',
  },
];

export interface SolemnBlessingEntry {
  id: string;
  shortEs: string;
  shortEn: string;
  titleEs: string;
  titleEn: string;
  invocationsEs: string[];
  invocationsEn: string[];
}

export const SOLEMN_BLESSINGS_CATALOG: SolemnBlessingEntry[] = [
  {
    id: 'adviento',
    shortEs: 'Adviento',
    shortEn: 'Advent',
    titleEs: 'Bendición Solemne · Tiempo de Adviento',
    titleEn: 'Solemn Blessing · Advent',
    invocationsEs: [
      'El Dios todopoderoso y rico en misericordia, por su Hijo Jesucristo, cuya venida en carne creen y cuyo retorno glorioso esperan, en la celebración de los misterios del Adviento, los ilumine y los llene de sus bendiciones.',
      'Dios les conceda permanecer firmes en la fe, alegres en la esperanza y eficaces en la caridad durante el camino de esta vida.',
      'Y así, quienes ahora se alegran por la venida de nuestro Redentor según la carne, cuando vuelva en la majestad de su gloria reciban el premio de la vida eterna.',
    ],
    invocationsEn: [
      'May the almighty and merciful God, by whose grace you have placed your faith in the First Coming of his Only Begotten Son and yearn for his coming again, sanctify you by the radiance of Christ’s Advent and enrich you with his blessing.',
      'As you run the race of this present life, may he make you firm in faith, joyful in hope, and active in charity.',
      'So that, rejoicing now with devotion at the Redeemer’s coming in the flesh, you may be endowed with the rich reward of eternal life when he comes again in majesty.',
    ],
  },
  {
    id: 'navidad',
    shortEs: 'Navidad',
    shortEn: 'Nativity',
    titleEs: 'Bendición Solemne · Natividad del Señor',
    titleEn: 'Solemn Blessing · Nativity of the Lord',
    invocationsEs: [
      'El Dios de infinita bondad, que por la encarnación de su Hijo ha disipado las tinieblas del mundo y con su glorioso nacimiento ha iluminado este día santísimo, aparte de ustedes las tinieblas del pecado e ilumine sus corazones con la luz de las virtudes.',
      'Quien dispuso que un ángel anunciara a los pastores el gran gozo del nacimiento del Salvador, llene sus corazones de alegría y los haga mensajeros de su Evangelio.',
      'Y quien por la encarnación de su Hijo unió lo terreno con lo celestial, les conceda el don de su paz y de su amor, y los haga partícipes de la Iglesia del cielo.',
    ],
    invocationsEn: [
      'May the God of infinite goodness, who by the Incarnation of his Son has driven darkness from the world and by that glorious Birth has illumined this most holy day, drive far from you the darkness of vice and illumine your hearts with the light of virtue.',
      'May God, who willed that the great joy of his Son’s saving Birth be announced to shepherds by the Angel, fill your minds with the gladness he gives and make you heralds of his Gospel.',
      'And may God, who by the Incarnation brought together the earthly and heavenly realm, fill you with the gift of his peace and favor and make you sharers with the Church in heaven.',
    ],
  },
  {
    id: 'ano_nuevo',
    shortEs: 'Inicio de Año',
    shortEn: 'New Year',
    titleEs: 'Bendición Solemne · Comienzo del Año (Nm 6, 24-26)',
    titleEn: 'Solemn Blessing · Beginning of the New Year (Num 6:24-26)',
    invocationsEs: [
      'Dios, fuente y origen de toda bendición, les conceda su gracia, derrame sobre ustedes su bendición abundante y los conserve sanos y salvos a lo largo de este año.',
      'Mantenga íntegra su fe, inconmovible su esperanza y perseverante hasta el fin su caridad, acompañada de una santa paciencia.',
      'Ordene en su paz sus días y sus obras, escuche sus plegarias ahora y en todo lugar, y los conduzca felizmente a la vida eterna.',
    ],
    invocationsEn: [
      'May God, the source and origin of all blessing, grant you grace, pour out his blessing in abundance, and keep you safe from harm throughout the year.',
      'May he give you integrity in the faith, endurance in hope, and perseverance in charity with holy patience to the end.',
      'May he order your days and your deeds in his peace, grant your prayers in this and in every place, and lead you happily to eternal life.',
    ],
  },
  {
    id: 'pasion',
    shortEs: 'Pasión / Cuaresma',
    shortEn: 'Passion / Lent',
    titleEs: 'Bendición Solemne · Pasión del Señor y Cuaresma',
    titleEn: 'Solemn Blessing · Passion of the Lord & Lent',
    invocationsEs: [
      'El Padre de misericordia, que les ha dado en la pasión de su Hijo un ejemplo de amor, les conceda, por el servicio a Dios y a los hermanos, la gracia inefable de su bendición.',
      'Quienes por su muerte temporal confían haber evitado la muerte eterna, reciban de él el don de una vida que no tendrá fin.',
      'Y siguiendo el ejemplo de su humildad, lleguen también a participar de su gloriosa resurrección.',
    ],
    invocationsEn: [
      'May the Father of mercies, who has given you an example of love in the Passion of his Only Begotten Son, grant that, by serving God and your neighbor, you may lay hold of the wondrous gift of his blessing.',
      'So that you may receive the reward of everlasting life from him, through whose earthly death you believe that you escape eternal death.',
      'And, by following the example of his self-abasement, may you possess a share in his Resurrection.',
    ],
  },
  {
    id: 'pascua',
    shortEs: 'Pascua',
    shortEn: 'Easter',
    titleEs: 'Bendición Solemne · Tiempo Pascual',
    titleEn: 'Solemn Blessing · Easter Time',
    invocationsEs: [
      'Dios, que por la resurrección de su Hijo único ha tenido a bien concederles la gracia de la redención y de la adopción filial, los llene de alegría con su bendición.',
      'Quien por su redención les ha concedido el don de la verdadera libertad, les otorgue también participar de la herencia eterna.',
      'Y quienes por la fe en Cristo han resucitado con él en el bautismo, merezcan unirse a él en la patria celestial por la rectitud de su vida.',
    ],
    invocationsEn: [
      'May God, who by the Resurrection of his Only Begotten Son was pleased to confer on you the gift of redemption and of adoption, give you gladness by his blessing.',
      'May he, by whose redeeming work you have received the gift of everlasting freedom, make you heirs to an eternal inheritance.',
      'And may you, who have already risen with Christ in Baptism through faith, by living in a right manner on this earth, be united with him in the homeland of heaven.',
    ],
  },
  {
    id: 'ordinario1',
    shortEs: 'Ordinario I',
    shortEn: 'Ordinary I',
    titleEs: 'Bendición Solemne · Tiempo Ordinario I',
    titleEn: 'Solemn Blessing · Ordinary Time I',
    invocationsEs: [
      'El Señor los bendiga y los guarde.',
      'Haga brillar su rostro sobre ustedes y les conceda su favor.',
      'Vuelva su mirada a ustedes y les conceda la paz.',
    ],
    invocationsEn: [
      'May the Lord bless you and keep you.',
      'May he let his face shine upon you and show you his mercy.',
      'May he turn his countenance towards you and give you his peace.',
    ],
  },
  {
    id: 'ordinario2',
    shortEs: 'Ordinario II',
    shortEn: 'Ordinary II',
    titleEs: 'Bendición Solemne · Tiempo Ordinario II',
    titleEn: 'Solemn Blessing · Ordinary Time II',
    invocationsEs: [
      'La paz de Dios, que supera todo entendimiento, guarde sus corazones y sus pensamientos en el conocimiento y el amor de Dios y de su Hijo, Jesucristo, nuestro Señor.',
      'El Dios todopoderoso los confirme en toda obra y palabra buena.',
      'Y les conceda caminar siempre en la alegría de su Evangelio.',
    ],
    invocationsEn: [
      'May the peace of God, which surpasses all understanding, keep your hearts and minds in the knowledge and love of God, and of his Son, our Lord Jesus Christ.',
      'May almighty God strengthen you in every good work and word.',
      'And grant that you may always walk in the joy of his Gospel.',
    ],
  },
  {
    id: 'maria',
    shortEs: 'Virgen María',
    shortEn: 'Blessed Mary',
    titleEs: 'Bendición Solemne · Fiestas de la Santísima Virgen María',
    titleEn: 'Solemn Blessing · Blessed Virgin Mary',
    invocationsEs: [
      'Dios, que en su providencia amorosa quiso salvar al género humano por el fruto bendito del seno de la Virgen María, los colme de sus bendiciones.',
      'Que los acompañe siempre la protección de la Virgen, por quien han recibido al Autor de la vida.',
      'Y a todos ustedes, reunidos hoy con devoción, les conceda el Señor la alegría del espíritu y los bienes de la vida eterna.',
    ],
    invocationsEn: [
      'May God, who through the childbearing of the Blessed Virgin Mary willed in his great kindness to redeem the human race, be pleased to enrich you with his blessing.',
      'May you know always and everywhere the protection of her, through whom you have been found worthy to receive the author of life.',
      'May you, who have devoutly gathered on this day, carry away with you the gifts of spiritual joys and heavenly rewards.',
    ],
  },
  {
    id: 'santos',
    shortEs: 'Santos',
    shortEn: 'Saints',
    titleEs: 'Bendición Solemne · Fiestas de los Santos',
    titleEn: 'Solemn Blessing · Celebrations of Saints',
    invocationsEs: [
      'Dios, gloria y alegría de los santos, que nos concede hoy celebrar su memoria, los colme de sus bendiciones perpetuas.',
      'Por la intercesión de los santos los libre de los males presentes y, con el ejemplo de su santa vida, los mueva a servir siempre a Dios y a los hermanos.',
      'Para que con todos ellos puedan poseer el gozo de aquella patria en la que la santa Iglesia se alegra de tener a sus hijos asociados para siempre a los ciudadanos del cielo.',
    ],
    invocationsEn: [
      'May God, the glory and joy of the Saints, who has caused you to be strengthened by means of their outstanding prayers, bless you with unending blessings.',
      'Freed through their intercession from present ills and formed by the example of their holy way of life, may you be ever devoted to serving God and your neighbor.',
      'So that, together with all, you may possess the joys of the homeland, where Holy Church rejoices that her children are admitted in perpetual peace to the company of the citizens of heaven.',
    ],
  },
  {
    id: 'difuntos',
    shortEs: 'Difuntos',
    shortEn: 'Dead',
    titleEs: 'Bendición Solemne · Misas de Difuntos',
    titleEn: 'Solemn Blessing · Masses for the Dead',
    invocationsEs: [
      'El Dios de todo consuelo, que en su amor inefable creó al hombre y en la resurrección de su Hijo dio a los creyentes la esperanza de resucitar, derrame sobre ustedes su bendición.',
      'Él conceda el perdón de las culpas a cuantos vivimos aún en este mundo, y a los difuntos el lugar de la luz y de la paz.',
      'Para que todos juntos vivamos eternamente felices con Cristo, de quien creemos que resucitó de entre los muertos.',
    ],
    invocationsEn: [
      'May the God of all consolation bless you, for in his unfathomable goodness he created the human race and in the Resurrection of his Only Begotten Son he has given believers the hope of rising again.',
      'To us who are alive may God grant pardon for our sins, and to all the dead a place of light and peace.',
      'So may we all live happily for ever with Christ, whom we believe truly rose from the dead.',
    ],
  },
];
