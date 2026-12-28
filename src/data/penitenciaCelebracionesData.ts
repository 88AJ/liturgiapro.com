import { BiText } from './penitenciaRitualData';

export interface PrecesForm {
  id: 'I' | 'II';
  n: number;
  title: BiText;
  invitation: BiText;
  response: BiText;
  petitions: BiText[];
  conclusion: BiText;
}

export const PRECES_CAP_II: PrecesForm[] = [
  {
    id: 'I',
    n: 131,
    title: {
      es: 'Formulario I · Preces a Dios Padre (n. 131)',
      en: 'Form I · Litany to God the Father (n. 131)',
    },
    invitation: {
      es: 'Hermanos, oremos a Dios nuestro Padre, rico en misericordia, para que nos conceda la gracia de una verdadera conversión y nos perdone nuestros pecados:',
      en: 'Brothers and sisters, let us pray to God our Father, who is rich in mercy, that he may grant us the grace of true conversion and forgive our sins:',
    },
    response: {
      es: 'Escúchanos, Señor, y ten piedad.',
      en: 'Lord, have mercy.',
    },
    petitions: [
      {
        es: 'Porque hemos sido infieles a tu alianza y no hemos caminado según tu voluntad, te rogamos.',
        en: 'Because we have been unfaithful to your covenant and have not walked according to your will, we pray to you.',
      },
      {
        es: 'Porque hemos olvidado los mandamientos de tu amor y no hemos amado a nuestros hermanos como tú nos amas, te rogamos.',
        en: 'Because we have forgotten your commandment of love and failed to love our brothers and sisters as you love us, we pray to you.',
      },
      {
        es: 'Porque nos hemos dejado seducir por el egoísmo, la soberbia y los bienes pasajeros de este mundo, te rogamos.',
        en: 'Because we have given in to selfishness, pride, and the passing attractions of this world, we pray to you.',
      },
      {
        es: 'Porque no hemos sido testigos valientes del Evangelio con nuestra palabra y nuestro ejemplo, te rogamos.',
        en: 'Because we have failed to bear courageous witness to the Gospel in word and example, we pray to you.',
      },
      {
        es: 'Porque hemos herido la unidad de tu Iglesia y de nuestras familias con impaciencia, rencor o indiferencia, te rogamos.',
        en: 'Because we have wounded the unity of your Church and our families through impatience, resentment, or indifference, we pray to you.',
      },
      {
        es: 'Porque no hemos socorrido con generosidad a los pobres, los enfermos y los necesitados, te rogamos.',
        en: 'Because we have not generously aided the poor, the sick, and those in need, we pray to you.',
      },
      {
        es: 'Para que purifiques nuestros corazones y nos renueves con la fuerza de tu Espíritu Santo, te rogamos.',
        en: 'That you may purify our hearts and renew us by the power of your Holy Spirit, we pray to you.',
      },
      {
        es: 'Para que, reconciliados contigo y con nuestros hermanos, vivamos en paz y alegría cristiana, te rogamos.',
        en: 'That, reconciled with you and with one another, we may live in Christian peace and joy, we pray to you.',
      },
    ],
    conclusion: {
      es: 'Dios todopoderoso y eterno, que no quieres la muerte del pecador, sino que se convierta y viva, escucha nuestras súplicas, perdona nuestras culpas y condúcenos a la vida nueva. Por Jesucristo, nuestro Señor.',
      en: 'Almighty and eternal God, who desire not the death of the sinner, but that all turn from their ways and live, hear our prayers, pardon our offenses, and lead us to newness of life. Through Christ our Lord.',
    },
  },
  {
    id: 'II',
    n: 132,
    title: {
      es: 'Formulario II · Preces a Cristo Salvador (n. 132)',
      en: 'Form II · Litany to Christ the Savior (n. 132)',
    },
    invitation: {
      es: 'Dirijamos nuestra súplica a Jesucristo, nuestro Redentor, que vino al mundo para salvar a los pecadores, y digamos confiadamente:',
      en: 'Let us turn in prayer to Jesus Christ, our Redeemer, who came into the world to save sinners, and say with trust:',
    },
    response: {
      es: 'Señor, ten piedad de nosotros.',
      en: 'Lord, have mercy on us.',
    },
    petitions: [
      {
        es: 'Tú que no viniste a llamar a los justos, sino a los pecadores.',
        en: 'You who came to call not the righteous, but sinners.',
      },
      {
        es: 'Tú que te compadeciste de la oveja perdida y la llevaste sobre tus hombros.',
        en: 'You who had compassion on the lost sheep and carried it home on your shoulders.',
      },
      {
        es: 'Tú que perdonaste a la mujer pecadora porque amó mucho.',
        en: 'You who forgave the sinful woman because she loved much.',
      },
      {
        es: 'Tú que llevaste la salvación a la casa de Zaqueo arrepentido.',
        en: 'You who brought salvation to the house of repentant Zacchaeus.',
      },
      {
        es: 'Tú que miraste con misericordia a Pedro después de su negación.',
        en: 'You who looked with mercy upon Peter after his denial.',
      },
      {
        es: 'Tú que prometiste el paraíso al buen ladrón arrepentido en la cruz.',
        en: 'You who promised paradise to the repentant thief upon the cross.',
      },
      {
        es: 'Tú que diste a los Apóstoles el Espíritu Santo para el perdón de los pecados.',
        en: 'You who gave the Holy Spirit to the Apostles for the forgiveness of sins.',
      },
      {
        es: 'Tú que estás sentado a la derecha del Padre intercediendo siempre por nosotros.',
        en: 'You who sit at the right hand of the Father, ever interceding for us.',
      },
      {
        es: 'Tú que vendrás al final de los tiempos a juzgar a vivos y muertos con justicia y clemencia.',
        en: 'You who will come at the end of time to judge the living and the dead with justice and mercy.',
      },
    ],
    conclusion: {
      es: 'Señor Jesucristo, Cordero de Dios que quitas el pecado del mundo, recibe nuestra humilde confesión, sánanos con tu gracia y guíanos hacia la casa del Padre. Tú que vives y reinas por los siglos de los siglos.',
      en: 'Lord Jesus Christ, Lamb of God who take away the sin of the world, receive our humble confession, heal us by your grace, and guide us to the Father’s house. Who live and reign for ever and ever.',
    },
  },
];

export const INVOCACIONES_ADICIONALES: { n: string; title: BiText; response: BiText; lines: BiText[] }[] = [
  {
    n: '271–272',
    title: { es: 'Invocaciones sobre el pecado y la conversión (nn. 271–272)', en: 'Invocations on Sin and Conversion (nn. 271–272)' },
    response: { es: 'Perdónanos, Señor, y renuévanos.', en: 'Forgive us, Lord, and renew us.' },
    lines: [
      { es: 'Por nuestra tibieza en la oración y en la escucha de tu Palabra.', en: 'For our lukewarmness in prayer and in listening to your Word.' },
      { es: 'Por nuestras faltas contra la caridad, la verdad y la justicia.', en: 'For our failings against charity, truth, and justice.' },
      { es: 'Por las veces que cerramos el corazón al perdón y a la reconciliación.', en: 'For the times we closed our hearts to forgiveness and reconciliation.' },
    ],
  },
  {
    n: '273–274',
    title: { es: 'Letanía para Cuaresma y Adviento (nn. 273–274)', en: 'Litany for Lent and Advent (nn. 273–274)' },
    response: { es: 'Ten piedad, Señor, porque hemos pecado contra ti.', en: 'Have mercy, Lord, for we have sinned against you.' },
    lines: [
      { es: 'Señor, tú nos creaste para la vida y nosotros nos alejamos de tu camino.', en: 'Lord, you created us for life and we have wandered from your path.' },
      { es: 'Cristo, tú nos rescataste con tu sangre y nos llamas a la penitencia.', en: 'Christ, you redeemed us with your blood and call us to penance.' },
      { es: 'Espíritu Santo, enciende en nosotros el fuego de la conversión sincera.', en: 'Holy Spirit, kindle in us the fire of sincere conversion.' },
    ],
  },
];

export const BENDICIONES_CAP_II: { n: number; title: BiText; lines: BiText[]; final: BiText }[] = [
  {
    n: 143,
    title: { es: 'Bendición I · Trinitaria (n. 143)', en: 'Blessing I · Trinitarian (n. 143)' },
    lines: [
      {
        es: 'Dios, Padre de misericordia, los bendiga y los guarde en su amor.',
        en: 'May God, the Father of mercy, bless you and keep you in his love.',
      },
      {
        es: 'El Señor Jesucristo, que los ha reconciliado con el Padre, los confirme en su paz y en su gracia.',
        en: 'May the Lord Jesus Christ, who has reconciled you to the Father, strengthen you in his peace and grace.',
      },
      {
        es: 'El Espíritu Santo ilumine siempre sus corazones y los guíe por el camino de la santidad.',
        en: 'May the Holy Spirit ever enlighten your hearts and guide you along the path of holiness.',
      },
    ],
    final: {
      es: 'Y la bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes y permanezca para siempre.',
      en: 'And may almighty God bless you, the Father, and the Son, ✠ and the Holy Spirit.',
    },
  },
  {
    n: 144,
    title: { es: 'Bendición II · Aarónica (Nm 6, 24–26 · n. 144)', en: 'Blessing II · Aaronic (Num 6:24–26 · n. 144)' },
    lines: [
      {
        es: 'El Señor los bendiga y los guarde.',
        en: 'May the Lord bless you and keep you.',
      },
      {
        es: 'Haga brillar su rostro sobre ustedes y les conceda su favor.',
        en: 'May he let his face shine upon you and be gracious to you.',
      },
      {
        es: 'Vuelva su mirada hacia ustedes y les conceda la paz.',
        en: 'May he look upon you kindly and give you his peace.',
      },
    ],
    final: {
      es: 'Y la bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes.',
      en: 'And may almighty God bless you, the Father, and the Son, ✠ and the Holy Spirit.',
    },
  },
  {
    n: 145,
    title: { es: 'Bendición III · Fórmula breve (n. 145)', en: 'Blessing III · Brief Formula (n. 145)' },
    lines: [
      {
        es: 'El Señor dirija sus corazones hacia el amor de Dios y la perseverancia de Cristo.',
        en: 'May the Lord direct your hearts to the love of God and the steadfastness of Christ.',
      },
    ],
    final: {
      es: 'La bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes.',
      en: 'May almighty God bless you, the Father, and the Son, ✠ and the Holy Spirit.',
    },
  },
  {
    n: 146,
    title: { es: 'Bendición IV · Sencilla (n. 146)', en: 'Blessing IV · Simple (n. 146)' },
    lines: [],
    final: {
      es: 'La bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes y permanezca para siempre.',
      en: 'May almighty God bless you, the Father, and the Son, ✠ and the Holy Spirit.',
    },
  },
];

export const LECCIONARIO_PENITENCIA = {
  esquemas: [
    {
      id: 'I',
      title: { es: 'Esquema I · La llamada a la conversión (nn. 118–122)', en: 'Scheme I · The Call to Conversion (nn. 118–122)' },
      items: [
        { role: { es: 'Primera Lectura (n. 118)', en: 'First Reading (n. 118)' }, ref: 'Is 55, 6–9', lema: { es: 'Busquen al Señor mientras se deja encontrar; él es rico en perdón.', en: 'Seek the Lord while he may be found; he is generous in forgiving.' } },
        { role: { es: 'Salmo Responsorial (n. 119)', en: 'Responsorial Psalm (n. 119)' }, ref: 'Sal 50 (51)', lema: { es: '℟. Misericordia, Señor, hemos pecado.', en: '℟. Be merciful, O Lord, for we have sinned.' } },
        { role: { es: 'Segunda Lectura (n. 120)', en: 'Second Reading (n. 120)' }, ref: 'Ef 5, 1–14', lema: { es: 'En otro tiempo eran tinieblas, pero ahora son luz en el Señor.', en: 'Once you were darkness, but now you are light in the Lord.' } },
        { role: { es: 'Aclamación (n. 121)', en: 'Gospel Acclamation (n. 121)' }, ref: 'Mc 1, 15', lema: { es: 'Conviértanse y crean en el Evangelio.', en: 'Repent, and believe in the Gospel.' } },
        { role: { es: 'Evangelio (n. 122)', en: 'Gospel (n. 122)' }, ref: 'Lc 15, 1–3. 11–32', lema: { es: 'El Padre misericordioso y el hijo pródigo.', en: 'The Merciful Father and the Prodigal Son.' } },
      ],
    },
    {
      id: 'II',
      title: { es: 'Esquema II · Reconciliados en Cristo (nn. 123–127)', en: 'Scheme II · Reconciled in Christ (nn. 123–127)' },
      items: [
        { role: { es: 'Primera Lectura (n. 123)', en: 'First Reading (n. 123)' }, ref: 'Ez 36, 23–28', lema: { es: 'Les daré un corazón nuevo e infundiré en ustedes un espíritu nuevo.', en: 'I will give you a new heart and place a new spirit within you.' } },
        { role: { es: 'Salmo Responsorial (n. 124)', en: 'Responsorial Psalm (n. 124)' }, ref: 'Sal 102 (103)', lema: { es: '℟. El Señor es compasivo y misericordioso.', en: '℟. The Lord is kind and merciful.' } },
        { role: { es: 'Segunda Lectura (n. 125)', en: 'Second Reading (n. 125)' }, ref: '2 Co 5, 17–21', lema: { es: 'En nombre de Cristo les suplicamos: déjense reconciliar con Dios.', en: 'We implore you on behalf of Christ: be reconciled to God.' } },
        { role: { es: 'Aclamación (n. 126)', en: 'Gospel Acclamation (n. 126)' }, ref: 'Ez 33, 11', lema: { es: 'No quiero la muerte del pecador, sino que cambie de conducta y viva.', en: 'I take no pleasure in the death of the wicked, but that they turn and live.' } },
        { role: { es: 'Evangelio (n. 127)', en: 'Gospel (n. 127)' }, ref: 'Jn 20, 19–23', lema: { es: 'Reciban el Espíritu Santo; a quienes perdonen los pecados, les quedan perdonados.', en: 'Receive the Holy Spirit; whose sins you forgive are forgiven them.' } },
      ],
    },
  ],
  catalogo: [
    {
      cat: { es: 'Antiguo Testamento (nn. 169–185)', en: 'Old Testament (nn. 169–185)' },
      refs: 'Gn 3, 1–19 · Dt 5, 1–21 · Dt 6, 4–9 · Dt 30, 15–20 · Is 1, 10–18 · Is 53, 1–12 · Is 58, 1–11 · Jr 2, 1–13 · Jr 31, 31–34 · Ez 11, 14–21 · Ez 18, 21–32 · Os 11, 1–9 · Jl 2, 12–18 · Miq 6, 1–8',
    },
    {
      cat: { es: 'Salmos Responsoriales (nn. 186–201)', en: 'Responsorial Psalms (nn. 186–201)' },
      refs: 'Sal 24 (25) · Sal 31 (32) · Sal 37 (38) · Sal 50 (51) · Sal 84 (85) · Sal 94 (95) · Sal 102 (103) · Sal 118 (119) · Sal 129 (130) · Sal 138 (139) · Sal 142 (143)',
    },
    {
      cat: { es: 'Nuevo Testamento (nn. 202–233)', en: 'New Testament (nn. 202–233)' },
      refs: 'Rm 6, 1–14 · Rm 8, 1–17 · Rm 12, 1–21 · 1 Co 13, 1–13 · Ga 5, 16–26 · Ef 2, 1–10 · Ef 4, 17–32 · Col 3, 1–17 · 1 Jn 1, 5–2, 6 · 1 Jn 3, 1–24 · St 2, 14–26 · Ap 2, 1–7',
    },
    {
      cat: { es: 'Evangelios (nn. 234–270)', en: 'Gospels (nn. 234–270)' },
      refs: 'Mt 5, 1–12 (Bienaventuranzas) · Mt 18, 21–35 (Perdón setenta veces siete) · Mt 25, 31–46 · Mc 2, 1–12 · Lc 7, 36–50 (Pecadora perdonada) · Lc 15, 1–10 (Oveja y moneda perdidas) · Lc 18, 9–14 (Fariseo y publicano) · Lc 19, 1–10 (Zaqueo) · Lc 22, 54–62 (Pedro) · Jn 8, 1–11 (Mujer adúltera) · Jn 13, 1–15 · Jn 15, 1–17',
    },
    {
      cat: { es: 'Salmos y Cánticos de Alabanza (nn. 135–136, 275–287)', en: 'Psalms & Canticles of Praise (nn. 135–136, 275–287)' },
      refs: 'Magníficat (Lc 1, 46–55) · Sal 135 (136) · Sal 31 (32) · Sal 97 (98) · Sal 99 (100) · Sal 116 (117) · Sal 144 (145) · Cántico de Isaías (Is 12, 1–6) · Cántico de Efesios (Ef 1, 3–10)',
    },
  ],
};

export interface CelebracionEsquema {
  id: string;
  nn: string;
  label: BiText;
  title: BiText;
  intro: BiText;
  oracionInicial: BiText;
  lecturas: { ref: string; tema: BiText }[];
  particularidad?: { titulo: BiText; texto: BiText };
  examenBreve?: BiText[];
  oracionFinal: BiText;
  bendicionEspecial?: BiText;
}

export const CELEBRACIONES_APENDICE_II: CelebracionEsquema[] = [
  {
    id: 'cuaresma1',
    nn: 'nn. 298–305',
    label: { es: 'Cuaresma I (Aspersión)', en: 'Lent I (Sprinkling)' },
    title: {
      es: 'I. Celebración Penitencial de Cuaresma · Memoria del Bautismo (nn. 298–305)',
      en: 'I. Lenten Penitential Service · Remembrance of Baptism (nn. 298–305)',
    },
    intro: {
      es: 'Esquema penitencial sin absolución sacramental (o preparatorio a la confesión) centrado en el retorno a la gracia bautismal, con bendición y aspersión del agua bendita.',
      en: 'Penitential service without sacramental absolution (or preparing for confession), centered on returning to baptismal grace with blessing and sprinkling of water.',
    },
    oracionInicial: {
      es: 'Señor, Dios nuestro, tú que en la Cuaresma nos invitas a purificar el corazón y a volver a la fuente de nuestro Bautismo, concédenos reconocer humildemente nuestras faltas para caminar renovados hacia la Pascua de tu Hijo. Por Jesucristo, nuestro Señor.',
      en: 'Lord our God, in this season of Lent you call us to purify our hearts and return to the fountain of our Baptism; grant that we may humbly acknowledge our sins and walk renewed toward the Easter of your Son. Through Christ our Lord.',
    },
    lecturas: [
      { ref: 'Ez 36, 24–28', tema: { es: 'Derramaré sobre ustedes un agua pura que los purificará.', en: 'I will sprinkle clean water upon you to cleanse you.' } },
      { ref: 'Sal 50 (51)', tema: { es: '℟. Oh Dios, crea en mí un corazón puro.', en: '℟. Create a clean heart in me, O God.' } },
      { ref: 'Rm 6, 3–11', tema: { es: 'Bautizados en la muerte de Cristo para caminar en una vida nueva.', en: 'Baptized into Christ’s death so we might live in newness of life.' } },
      { ref: 'Mc 1, 12–15', tema: { es: 'Conviértanse y crean en el Evangelio.', en: 'Repent, and believe in the Gospel.' } },
    ],
    particularidad: {
      titulo: { es: 'Rito de Aspersión Penitencial (n. 303)', en: 'Penitential Sprinkling Rite (n. 303)' },
      texto: {
        es: 'Después del examen de conciencia y la confesión comunitaria («Yo confieso»), el ministro rocía a la asamblea con agua bendita diciendo: «Que esta agua nos recuerde nuestro Bautismo en Cristo, que con su muerte y resurrección nos redimió». Mientras tanto se canta «Asperges me» o un canto cuaresmal.',
        en: 'After the examination of conscience and communal confession (“I confess”), the minister sprinkles the assembly with holy water, saying: “May this water remind us of our Baptism into Christ, who redeemed us by his death and resurrection.” Meanwhile a Lenten hymn is sung.',
      },
    },
    oracionFinal: {
      es: 'Padre de bondad, que nos has regenerado por el agua y el Espíritu, escucha el Padrenuestro que rezamos juntos y fortalece en nosotros el propósito de vivir como verdaderos hijos de la luz. Por Jesucristo, nuestro Señor.',
      en: 'Father of goodness, who regenerated us by water and the Spirit, hear the Lord’s Prayer we pray together and strengthen our resolve to live as true children of the light. Through Christ our Lord.',
    },
  },
  {
    id: 'cuaresma2',
    nn: 'nn. 306–314',
    label: { es: 'Cuaresma II (Pascua)', en: 'Lent II (Paschal)' },
    title: {
      es: 'II. Celebración Penitencial de Cuaresma · El Misterio Pascual (nn. 306–314)',
      en: 'II. Lenten Penitential Service · The Paschal Mystery (nn. 306–314)',
    },
    intro: {
      es: 'Orientada a las últimas semanas de Cuaresma y Semana Santa: contemplar a Cristo crucificado, que con sus llagas nos ha curado.',
      en: 'Suited for the final weeks of Lent and Holy Week: contemplating Christ crucified, by whose wounds we have been healed.',
    },
    oracionInicial: {
      es: 'Dios misericordioso, que entregaste a tu único Hijo a la muerte de cruz para rescatarnos del pecado, abre nuestros corazones a su amor redentor y renuévanos en el espíritu de penitencia. Por Jesucristo, nuestro Señor.',
      en: 'Merciful God, who gave your only Son over to death on the cross to rescue us from sin, open our hearts to his redeeming love and renew us in the spirit of penance. Through Christ our Lord.',
    },
    lecturas: [
      { ref: 'Is 52, 13–53, 12', tema: { es: 'Él soportó nuestros sufrimientos y cargó con nuestras culpas.', en: 'He bore our infirmities and carried our transgressions.' } },
      { ref: 'Sal 129 (130)', tema: { es: '℟. Del Señor viene la misericordia y la redención copiosa.', en: '℟. With the Lord there is mercy and fullness of redemption.' } },
      { ref: '1 Pe 2, 21–25', tema: { es: 'Por sus llagas han sido curados.', en: 'By his wounds you have been healed.' } },
      { ref: 'Lc 23, 33–43', tema: { es: 'Padre, perdónalos… Hoy estarás conmigo en el paraíso.', en: 'Father, forgive them… Today you will be with me in Paradise.' } },
    ],
    oracionFinal: {
      es: 'Señor Jesús, que desde la cruz nos miras con infinita ternura, acepta nuestro arrepentimiento, danos paz y haznos testigos de tu reconciliación en el mundo. Tú que vives y reinas por los siglos de los siglos.',
      en: 'Lord Jesus, who look upon us from the cross with infinite tenderness, accept our repentance, grant us peace, and make us witnesses of your reconciliation. Who live and reign for ever and ever.',
    },
  },
  {
    id: 'adviento',
    nn: 'nn. 315–324',
    label: { es: 'Adviento', en: 'Advent' },
    title: {
      es: 'III. Celebración Penitencial de Adviento · Preparar el Camino al Señor (nn. 315–324)',
      en: 'III. Advent Penitential Service · Preparing the Way of the Lord (nn. 315–324)',
    },
    intro: {
      es: 'Centrada en la vigilancia evangélica, la voz de Juan el Bautista y la espera gozosa de Cristo que viene a salvarnos.',
      en: 'Centered on Gospel vigilance, the voice of John the Baptist, and the joyful expectation of Christ who comes to save us.',
    },
    oracionInicial: {
      es: 'Señor Dios todopoderoso, que nos llamas a allanar los caminos para la venida de tu Hijo, despierta nuestros corazones del sopor del pecado y haz que salgamos vigilantes al encuentro de Cristo Salvador. Él que vive y reina por los siglos de los siglos.',
      en: 'Almighty Lord God, who call us to make straight the paths for the coming of your Son, awaken our hearts from the slumber of sin and help us go forth vigilantly to meet Christ our Savior. Who lives and reigns for ever and ever.',
    },
    lecturas: [
      { ref: 'Is 40, 1–11', tema: { es: 'Preparen el camino al Señor, allanen sus senderos.', en: 'Prepare the way of the Lord, make straight his paths.' } },
      { ref: 'Sal 84 (85)', tema: { es: '℟. Muéstranos, Señor, tu misericordia y danos tu salvación.', en: '℟. Lord, let us see your kindness, and grant us your salvation.' } },
      { ref: 'Rm 13, 11–14', tema: { es: 'Despojémonos de las obras de las tinieblas y revistámonos de Cristo.', en: 'Throw off the works of darkness and put on the Lord Jesus Christ.' } },
      { ref: 'Lc 3, 1–18', tema: { es: 'Predicación de Juan el Bautista: den frutos dignos de conversión.', en: 'Preaching of John the Baptist: produce good fruits of repentance.' } },
    ],
    oracionFinal: {
      es: 'Ven, Señor Jesús, purifica a tu pueblo que te espera con esperanza y haz que, reconciliados contigo, celebremos con gozo tu nacimiento y aguardemos dichosos tu venida gloriosa. Tú que vives y reinas por los siglos de los siglos.',
      en: 'Come, Lord Jesus, purify your people who await you in hope, that reconciled with you we may celebrate your birth with joy and await your glorious coming. Who live and reign for ever and ever.',
    },
  },
  {
    id: 'comunes',
    nn: 'nn. 325–349',
    label: { es: 'Comunes I–III', en: 'Common I–III' },
    title: {
      es: 'IV. Celebraciones Penitenciales Comunes I–III (nn. 325–349)',
      en: 'IV. Common Penitential Services I–III (nn. 325–349)',
    },
    intro: {
      es: 'Tres esquemas clásicos para cualquier época del año: I. La conversión de Pedro (nn. 325–333); II. El Hijo Pródigo (nn. 334–341); III. Las Bienaventuranzas y el amor fraterno (nn. 342–349).',
      en: 'Three classic schemes for any time of year: I. Conversion of Peter (nn. 325–333); II. The Prodigal Son (nn. 334–341); III. The Beatitudes and Fraternal Love (nn. 342–349).',
    },
    oracionInicial: {
      es: 'Padre santo, que en Cristo nos muestras la grandeza de tu amor misericordioso, derrama tu Espíritu sobre esta comunidad para que reconozca sus infidelidades y vuelva a ti con un corazón contrito y confiado. Por Jesucristo, nuestro Señor.',
      en: 'Holy Father, in Christ you reveal the greatness of your merciful love; pour out your Spirit on this community so that we may acknowledge our infidelities and return to you with contrite and trusting hearts. Through Christ our Lord.',
    },
    lecturas: [
      { ref: 'Común I · Lc 22, 54–62; Jn 21, 15–19', tema: { es: 'La negación y reconciliación de San Pedro: «Señor, tú sabes que te amo».', en: 'Denial and reconciliation of St. Peter: “Lord, you know that I love you.”' } },
      { ref: 'Común II · Lc 15, 11–32', tema: { es: 'El Padre abraza al hijo que regresa: «Estaba muerto y ha vuelto a la vida».', en: 'The Father embraces the returning son: “He was dead and has come to life again.”' } },
      { ref: 'Común III · Mt 5, 1–12; 1 Jn 4, 7–21', tema: { es: 'Las Bienaventuranzas y el mandamiento nuevo del amor fraterno.', en: 'The Beatitudes and the new commandment of fraternal love.' } },
    ],
    oracionFinal: {
      es: 'Señor, tú conoces nuestra fragilidad y sabes cuánto te necesitamos; recíbenos en tu amistad y concédenos perseverar en la caridad y en el perdón mutuo. Por Jesucristo, nuestro Señor.',
      en: 'Lord, you know our frailty and how much we need you; receive us into your friendship and grant that we may persevere in charity and mutual forgiveness. Through Christ our Lord.',
    },
  },
  {
    id: 'ninos',
    nn: 'nn. 350–360',
    label: { es: 'Niños', en: 'Children' },
    title: {
      es: 'V. Celebración Penitencial con Niños · «Dios nos busca» (nn. 350–360)',
      en: 'V. Penitential Service for Children · “God Searches for Us” (nn. 350–360)',
    },
    intro: {
      es: 'Especialmente indicada para catequesis y preparación a la Primera Reconciliación, con lenguaje cercano, diálogo guiado y la parábola del Buen Pastor.',
      en: 'Especially suited for catechesis and First Reconciliation preparation, with accessible language, guided dialogue, and the parable of the Good Shepherd.',
    },
    oracionInicial: {
      es: 'Padre nuestro del cielo, tú nos quieres tanto que nos diste a Jesús como nuestro amigo y Buen Pastor. Ayúdanos hoy a escucharte, a pedir perdón cuando no hemos amado bien y a volver siempre contentos a tu lado. Por Jesucristo, nuestro Señor.',
      en: 'Our Father in heaven, you love us so much that you gave us Jesus as our friend and Good Shepherd. Help us today to listen to you, ask forgiveness when we have failed to love, and always return happily to you. Through Christ our Lord.',
    },
    lecturas: [
      { ref: 'Lc 15, 1–7', tema: { es: 'El Buen Pastor busca a la oveja perdida y se alegra al encontrarla.', en: 'The Good Shepherd searches for the lost sheep and rejoices on finding it.' } },
      { ref: 'Sal 22 (23)', tema: { es: '℟. El Señor es mi pastor, nada me falta.', en: '℟. The Lord is my shepherd; there is nothing I shall want.' } },
    ],
    examenBreve: [
      { es: '¿Me acuerdo de hablar con Dios y darle gracias en la mañana y en la noche?', en: 'Do I remember to talk to God and thank him morning and night?' },
      { es: '¿Obedezco y trato con cariño a mis papás, abuelos y maestros?', en: 'Do I obey and treat my parents, grandparents, and teachers kindly?' },
      { es: '¿Comparto con mis hermanos y amigos, o peleo, digo mentiras o me burlo de otros?', en: 'Do I share with my brothers, sisters, and friends, or do I fight, lie, or tease others?' },
    ],
    oracionFinal: {
      es: 'Gracias, Jesús, porque siempre nos perdonas y nos llevas en tu corazón. Ayúdanos a ser obedientes, sinceros y generosos cada día. Amén.',
      en: 'Thank you, Jesus, because you always forgive us and carry us in your heart. Help us to be obedient, truthful, and generous every day. Amen.',
    },
  },
  {
    id: 'jovenes_enfermos',
    nn: 'nn. 361–381',
    label: { es: 'Jóvenes y Enfermos', en: 'Youth & Sick' },
    title: {
      es: 'VI. Celebraciones para Jóvenes (nn. 361–368) y Enfermos (nn. 369–381)',
      en: 'VI. Services for Youth (nn. 361–368) & the Sick (nn. 369–381)',
    },
    intro: {
      es: 'Reúne los dos esquemas pastorales específicos del Apéndice II: Jóvenes (vocación, autenticidad y seguimiento de Cristo) y Enfermos (esperanza en el dolor, examen n. 377 y bendición especial n. 380).',
      en: 'Brings together the two specialized pastoral schemes of Appendix II: Youth (vocation, authenticity, following Christ) and the Sick (hope in suffering, examination n. 377, and special blessing n. 380).',
    },
    oracionInicial: {
      es: 'Señor Jesucristo, compañero de camino de los jóvenes que buscan la verdad y consuelo cercano de quienes sufren la enfermedad, acércate a nosotros con tu misericordia, fortalece nuestra fe y renuévanos con tu perdón. Tú que vives y reinas por los siglos de los siglos.',
      en: 'Lord Jesus Christ, companion of the young who seek truth and gentle comfort of those who endure illness, draw near to us with your mercy, strengthen our faith, and renew us with your forgiveness. Who live and reign for ever and ever.',
    },
    lecturas: [
      { ref: 'Jóvenes · Mc 10, 17–22; 1 Jn 2, 12–17', tema: { es: 'Jesús miró al joven con amor y lo llamó a seguirlo con libertad.', en: 'Jesus looked at the young man with love and called him to follow in freedom.' } },
      { ref: 'Enfermos · Mc 2, 1–12; Mt 11, 28–30', tema: { es: '«Vengan a mí los que están cansados y agobiados, y yo los aliviaré».', en: '“Come to me, all you who labor and are burdened, and I will give you rest.”' } },
    ],
    examenBreve: [
      { es: '(Enfermos · n. 377) ¿He ofrecido a Dios mis dolores y limitaciones en unión con Cristo crucificado, o me he dejado vencer por la desesperanza y la impaciencia?', en: '(The Sick · n. 377) Have I offered my sufferings to God in union with Christ crucified, or yielded to despair and impatience?' },
      { es: '(Enfermos · n. 377) ¿Trato con gratitud y mansedumbre a quienes me cuidan, y pido por los demás enfermos del mundo?', en: '(The Sick · n. 377) Do I treat those who care for me with gratitude and gentleness, and pray for others who are ill?' },
      { es: '(Jóvenes · n. 365) ¿Vivo mi libertad, afectividad y vocación con verdad ante Dios y servicio a los demás?', en: '(Youth · n. 365) Do I live my freedom, relationships, and vocation with honesty before God and service to others?' },
    ],
    oracionFinal: {
      es: 'Padre compasivo, mira con bondad a estos hijos tuyos; alivia sus cargas, ilumina sus decisiones y haz que experimenten en todo momento la alegría de sentirse amados y perdonados por ti. Por Jesucristo, nuestro Señor.',
      en: 'Compassionate Father, look kindly upon these your children; lighten their burdens, enlighten their choices, and grant that they may always know the joy of being loved and forgiven by you. Through Christ our Lord.',
    },
    bendicionEspecial: {
      es: '(Bendición para los Enfermos · n. 380) Dios, Padre de toda consolación, les conceda salud y fortaleza; Cristo, médico de cuerpos y almas, alivie sus dolores y los una a su Pascua; el Espíritu Santo llene de paz su corazón. Y la bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes.',
      en: '(Blessing for the Sick · n. 380) May God, the Father of all consolation, grant you health and strength; may Christ, physician of body and soul, ease your suffering and unite you to his Paschal Mystery; may the Holy Spirit fill your hearts with peace. And may almighty God bless you, the Father, and the Son, ✠ and the Holy Spirit.',
    },
  },
];

export const OBSERVACIONES_PREVIAS_PENITENCIA: { nn: string; title: BiText; body: BiText }[] = [
  {
    nn: 'nn. 1–5',
    title: { es: 'I. El misterio de la reconciliación en la historia de la salvación', en: 'I. The Mystery of Reconciliation in Salvation History' },
    body: {
      es: 'Cristo venció el pecado y reconcilió al mundo con el Padre mediante su Misterio Pascual. La Iglesia, santa pero siempre necesitada de purificación, anuncia la conversión y ejerce por el Espíritu Santo el ministerio del perdón (Jn 20, 22–23).',
      en: 'Christ conquered sin and reconciled the world to the Father through his Paschal Mystery. The Church, holy yet ever in need of purification, proclaims conversion and exercises the ministry of forgiveness in the Holy Spirit (Jn 20:22–23).',
    },
  },
  {
    nn: 'nn. 6–7',
    title: { es: 'II. Las cuatro partes del Sacramento de la Penitencia', en: 'II. The Four Parts of the Sacrament of Penance' },
    body: {
      es: '1) Contrición (dolor del alma y detestación del pecado con propósito de enmienda); 2) Confesión íntegra de los pecados graves según especie y número; 3) Satisfacción o penitencia saludable adecuada a la culpa y al estado del penitente; 4) Absolución dada por el sacerdote en nombre de la Santísima Trinidad.',
      en: '1) Contrition (sorrow of soul and detestation of sin with resolve not to sin again); 2) Integral confession of mortal sins in kind and number; 3) Satisfaction or penance suited to the sin and condition of the penitent; 4) Absolution imparted by the priest in the name of the Most Holy Trinity.',
    },
  },
  {
    nn: 'nn. 8–11',
    title: { es: 'III. El ministro del Sacramento y el sigilo sacramental', en: 'III. The Minister of the Sacrament and the Sacramental Seal' },
    body: {
      es: 'El sacerdote actúa in persona Christi como juez y médico misericordioso, imagen del Padre que acoge al hijo pródigo. Está estrictamente obligado al sigilo sacramental inviolable (n. 10, d) y debe poseer las facultades legítimas (salvo en peligro de muerte, donde todo sacerdote absuelve válidamente de cualquier pecado y censura).',
      en: 'The priest acts in persona Christi as merciful judge and physician, image of the Father welcoming the prodigal son. He is strictly bound by the inviolable sacramental seal (n. 10d) and requires legitimate faculties (except in danger of death, where any priest validly absolves from every sin and censure).',
    },
  },
  {
    nn: 'nn. 12–14',
    title: { es: 'IV. Lugar, tiempo y vestiduras litúrgicas', en: 'IV. Place, Time, and Liturgical Vestments' },
    body: {
      es: 'La sede propia es el confesionario o lugar digno en la iglesia que salvaguarde tanto la discreción con rejilla como la posibilidad de diálogo cara a cara si el penitente lo solicita. Color litúrgico propio: morado (o blanco en tiempo pascual/solemnidades según uso local), con estola morada sobre alba o sobrepelliz.',
      en: 'The proper place is the confessional or a worthy space in the church preserving both a fixed grille for anonymity and the option for face-to-face dialogue if the penitent wishes. Proper liturgical color: violet (stole over alb or surplice).',
    },
  },
  {
    nn: 'nn. 15–35',
    title: { es: 'V. Las tres formas de celebración y las celebraciones penitenciales', en: 'V. The Three Forms of Celebration and Penitential Services' },
    body: {
      es: 'Forma A (Cap. I): Reconciliación de un solo penitente (modo ordinario). Forma B (Cap. II): Varios penitentes con confesión y absolución individual. Forma C (Cap. III): Varios penitentes con confesión y absolución general (solo en grave necesidad conforme a las normas). Además, las celebraciones penitenciales (Apéndice II, nn. 36–37) fomentan la conversión sin sustituir la confesión sacramental.',
      en: 'Form A (Chap. I): Reconciliation of an individual penitent (ordinary form). Form B (Chap. II): Several penitents with individual confession and absolution. Form C (Chap. III): Several penitents with general confession and absolution (only in grave necessity according to norms). Penitential services (Appendix II, nn. 36–37) foster conversion without replacing sacramental confession.',
    },
  },
];

export const NORMAS_SCDF_ABSOLUCION_GENERAL: { roman: string; title: BiText; summary: BiText }[] = [
  {
    roman: 'I–II',
    title: { es: 'Vigencia de la confesión individual íntegra', en: 'Enduring Norm of Individual Integral Confession' },
    summary: {
      es: 'La confesión individual e íntegra seguida de absolución sigue siendo el único modo ordinario de reconciliación de los pecados graves (Concilio de Trento; CIC c. 960).',
      en: 'Individual and integral confession followed by absolution remains the sole ordinary means of reconciling grave sins (Council of Trent; CIC c. 960).',
    },
  },
  {
    roman: 'III–V',
    title: { es: 'Casos estrictos de grave necesidad y juicio del Obispo', en: 'Strict Cases of Grave Necessity and Judgment of the Bishop' },
    summary: {
      es: 'La absolución general solo es lícita en peligro inminente de muerte o cuando concurre una grave necesidad en la que, dado el número de penitentes y la escasez de confesores, los fieles quedarían privados por largo tiempo de la gracia sacramental sin culpa suya. No basta una gran afluencia en fiestas o peregrinaciones. Corresponde al Obispo diocesano juzgar la existencia de dicha necesidad.',
      en: 'General absolution is licit only in imminent danger of death or in grave necessity where, given the number of penitents and shortage of confessors, the faithful would be deprived for a long time of sacramental grace through no fault of their own. A large gathering at a feast or pilgrimage does not suffice. It belongs to the diocesan Bishop to judge whether such necessity exists.',
    },
  },
  {
    roman: 'VI–VIII',
    title: { es: 'Disposiciones requeridas y obligación posterior', en: 'Required Dispositions and Subsequent Obligation' },
    summary: {
      es: 'Para recibir válidamente la absolución general se requiere verdadero arrepentimiento y el firme propósito de confesar individualmente los pecados graves a su debido tiempo (antes de recibir otra absolución general, salvo justa causa, y cuanto antes sea posible, dentro del año).',
      en: 'Valid reception of general absolution requires true contrition and the firm resolve to confess mortal sins individually at the proper time (as soon as possible, and before receiving another general absolution unless a just reason intervenes).',
    },
  },
  {
    roman: 'IX–XIII',
    title: { es: 'Fidelidad pastoral y fomento de la confesión frecuente', en: 'Pastoral Fidelity and Promotion of Frequent Confession' },
    summary: {
      es: 'Los párrocos y confesores deben ofrecer horarios amplios y accesibles para la confesión individual, educar a los fieles sobre el valor insustituible de la confesión frecuente y evitar cualquier práctica que debilite la disciplina sacramental de la Iglesia.',
      en: 'Pastors and confessors must provide generous, accessible times for individual confession, catechize the faithful on the irreplaceable value of frequent confession, and avoid any practice that weakens the Church’s sacramental discipline.',
    },
  },
];
