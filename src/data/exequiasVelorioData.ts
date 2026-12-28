import { BiText } from './exequiasRitualData';

export interface VelorioFormulario {
  id: string;
  title: BiText;
  antifona: (fem: boolean) => BiText;
  intro: (name: string, fem: boolean) => BiText;
  response: BiText;
  preces: (name: string, fem: boolean) => BiText[];
  oracion: (name: string, fem: boolean) => BiText;
}

export const VELORIO_FORMULARIOS: VelorioFormulario[] = [
  {
    id: 'I',
    title: { es: 'Formulario I · Tu amor es más fuerte que la muerte', en: 'Form I · Your Love Is Stronger Than Death' },
    antifona: () => ({
      es: 'A ti levantamos nuestros ojos; Señor, tu amor es más fuerte que la muerte; por eso esperamos en ti.',
      en: 'To you we lift up our eyes; Lord, your love is stronger than death, and so we hope in you.',
    }),
    intro: (name, fem) => ({
      es: `Ya que este primer mundo ha pasado definitivamente para ${fem ? 'nuestra hermana' : 'nuestro hermano'} ${name}, pidamos ahora al Señor que le conceda gozar del cielo nuevo y de la tierra nueva que él ha dispuesto para sus elegidos.`,
      en: `Since this passing world has ended for our ${fem ? 'sister' : 'brother'} ${name}, let us ask the Lord to grant ${fem ? 'her' : 'him'} a share in the new heaven and new earth prepared for the chosen.`,
    }),
    response: { es: 'Te lo pedimos, Señor.', en: 'Lord, hear our prayer.' },
    preces: (_name, fem) => [
      { es: `Que Cristo, que por ${fem ? 'ella' : 'él'} sufrió muerte de cruz, le conceda la felicidad verdadera.`, en: `May Christ, who suffered death on the cross for ${fem ? 'her' : 'him'}, grant true happiness.` },
      { es: `Que Cristo, el Hijo de Dios vivo, ${fem ? 'la' : 'lo'} acoja en su paraíso.`, en: `May Christ, the Son of the living God, welcome ${fem ? 'her' : 'him'} into paradise.` },
      { es: `Que Cristo, el buen Pastor, ${fem ? 'la' : 'lo'} cuente entre sus ovejas.`, en: `May Christ, the Good Shepherd, count ${fem ? 'her' : 'him'} among his flock.` },
      { es: `Que Cristo perdone todos sus pecados y ${fem ? 'la' : 'lo'} agregue al número de sus elegidos.`, en: `May Christ forgive all sins and number ${fem ? 'her' : 'him'} among the elect.` },
      { es: 'Que pueda contemplar cara a cara a su Redentor y gozar de la visión de su Señor por los siglos de los siglos.', en: 'May he (she) gaze face to face upon the Redeemer and enjoy the vision of God for ever.' },
    ],
    oracion: (name, fem) => ({
      es: `Señor Dios, que has querido que ${fem ? 'nuestra hermana' : 'nuestro hermano'} ${name}, a través de la muerte, fuera ${fem ? 'configurada' : 'configurado'} a Cristo, que por nosotros murió en la cruz, por la gracia renovadora de la Pascua de tu Hijo aleja de tu ${fem ? 'sierva' : 'siervo'} todo vestigio de corrupción terrena, y, pues quisiste ${fem ? 'marcarla' : 'marcarlo'} ya en su vida mortal con el sello de tu Espíritu Santo, dígnate también ${fem ? 'resucitarla' : 'resucitarlo'} un día a la vida eterna de la gloria. Por Jesucristo, nuestro Señor.`,
      en: `Lord God, who willed that our ${fem ? 'sister' : 'brother'} ${name} be conformed through death to Christ who died on the cross for us, by the renewing grace of your Son’s Passover cleanse your servant from all earthly stain and raise ${fem ? 'her' : 'him'} one day to eternal glory. Through Christ our Lord.`,
    }),
  },
  {
    id: 'II',
    title: { es: 'Formulario II · Las puertas del paraíso', en: 'Form II · The Gates of Paradise' },
    antifona: (fem) => ({
      es: `El Señor abra a ${fem ? 'nuestra hermana' : 'nuestro hermano'} las puertas del paraíso, para que pueda gozar ya de aquella patria donde no existe ni el dolor ni la muerte, sino sólo la paz y la alegría sin fin.`,
      en: `May the Lord open to our ${fem ? 'sister' : 'brother'} the gates of paradise, where there is neither sorrow nor death, but only endless peace and joy.`,
    }),
    intro: (name, fem) => ({
      es: `Recordemos con afecto piadoso a ${fem ? 'nuestra hermana' : 'nuestro hermano'} ${name}, a quien Dios ha llamado de este mundo, y oremos confiados a aquel que venció la muerte y resucitó glorioso del sepulcro.`,
      en: `Let us remember with loving faith our ${fem ? 'sister' : 'brother'} ${name}, whom God has called from this world, and pray with trust to him who conquered death.`,
    }),
    response: { es: 'Te lo pedimos, Señor.', en: 'Lord, hear our prayer.' },
    preces: (_name, fem) => [
      { es: `Que Cristo, el Hijo de Dios, le dé posesión del paraíso y, como buen Pastor, ${fem ? 'la' : 'lo'} reconozca entre sus ovejas, roguemos al Señor.`, en: `May Christ the Good Shepherd welcome ${fem ? 'her' : 'him'} into paradise and know ${fem ? 'her' : 'him'} among his flock.` },
      { es: `Que, perdonados sus pecados, ${fem ? 'la' : 'lo'} coloque a su derecha en el reino de los elegidos, roguemos al Señor.`, en: `May he forgive all sins and set ${fem ? 'her' : 'him'} at his right hand in the Kingdom.` },
      { es: 'Que participe con él de la felicidad eterna de los santos, roguemos al Señor.', en: 'May he (she) share in the eternal joy of the saints.' },
      { es: `Que nosotros, los que ahora lloramos su muerte, podamos salir al encuentro de Cristo cuando él vuelva, acompañados de ${fem ? 'nuestra hermana' : 'nuestro hermano'}, roguemos al Señor.`, en: `May we who mourn today go out to meet Christ at his coming together with our ${fem ? 'sister' : 'brother'}.` },
    ],
    oracion: (name, fem) => ({
      es: `Te encomendamos, Señor, a ${fem ? 'nuestra hermana' : 'nuestro hermano'} ${name}, a quien en esta vida mortal rodeaste siempre con tu amor; concédele ahora que, libre de todos sus males, participe en tu descanso eterno, y, pues para ${fem ? 'ella' : 'él'} acabó ya este primer mundo, ${fem ? 'admítela' : 'admítelo'} ahora en tu paraíso, donde no hay llanto ni luto ni dolor, sino paz y alegría sin fin, con tu Hijo y el Espíritu Santo, por los siglos de los siglos.`,
      en: `We commend to you, O Lord, our ${fem ? 'sister' : 'brother'} ${name}, whom you surrounded with your love in this mortal life; freed from every evil, admit ${fem ? 'her' : 'him'} into paradise where there is no mourning or pain, but everlasting peace and joy. Through Christ our Lord.`,
    }),
  },
  {
    id: 'III',
    title: { es: 'Formulario III · Yo soy la resurrección y la vida', en: 'Form III · I Am the Resurrection and the Life' },
    antifona: () => ({
      es: '¡Dichoso el que ha muerto en el Señor! Que descanse ya de sus fatigas y que sus obras lo acompañen.',
      en: 'Blessed are the dead who die in the Lord! Let them rest from their labors, for their works accompany them.',
    }),
    intro: (_name, fem) => ({
      es: `Pidamos por ${fem ? 'nuestra hermana' : 'nuestro hermano'} a Jesucristo, que ha dicho: «Yo soy la resurrección y la vida; el que cree en mí, aunque haya muerto, vivirá».`,
      en: `Let us pray for our ${fem ? 'sister' : 'brother'} to Jesus Christ, who said: “I am the resurrection and the life; whoever believes in me, even if he dies, will live.”`,
    }),
    response: { es: 'Te lo pedimos, Señor.', en: 'Lord, hear our prayer.' },
    preces: (name, fem) => [
      { es: `Tú que resucitaste a los muertos, concede la vida eterna a ${fem ? 'nuestra hermana' : 'nuestro hermano'}.`, en: `You who raised the dead, grant eternal life to our ${fem ? 'sister' : 'brother'}.` },
      { es: `Tú que desde la cruz prometiste el paraíso al buen ladrón, acoge a ${fem ? 'nuestra hermana' : 'nuestro hermano'} ${name} en tu reino.`, en: `You who promised paradise to the repentant thief, welcome ${name} into your Kingdom.` },
      { es: `Tú que experimentaste el dolor de la muerte y resucitaste gloriosamente del sepulcro, concede a ${fem ? 'nuestra hermana' : 'nuestro hermano'} la vida feliz de la resurrección.`, en: `You who tasted death and rose in glory, grant ${fem ? 'her' : 'him'} the joyful life of the resurrection.` },
      { es: `Tú que lloraste ante la tumba de tu amigo Lázaro, dígnate enjugar las lágrimas de quienes lloramos la muerte de ${fem ? 'nuestra hermana' : 'nuestro hermano'}.`, en: `You who wept at the tomb of your friend Lazarus, wipe away the tears of all who mourn.` },
    ],
    oracion: (name, fem) => ({
      es: `Señor, nuestra vida es corta y frágil; la muerte que contemplamos hoy nos lo recuerda. Pero tú vives eternamente, y tu amor es más fuerte que la muerte. Llenos, pues, de confianza, ponemos en tus manos a ${fem ? 'nuestra hermana' : 'nuestro hermano'} ${name}, que acaba de dejarnos. Perdónale sus faltas y ${fem ? 'acógela' : 'acógelo'} en tu reino, para que viva feliz en tu presencia por los siglos de los siglos.`,
      en: `Lord, our life is brief and fragile, as death reminds us today; yet you live for ever and your love is stronger than death. With trust we place ${name} into your hands: forgive all failings and welcome ${fem ? 'her' : 'him'} into your Kingdom. Through Christ our Lord.`,
    }),
  },
  {
    id: 'IV',
    title: { es: 'Formulario IV · Contemplar eternamente tu rostro', en: 'Form IV · Behold Your Face For Ever' },
    antifona: () => ({
      es: 'El coro de los ángeles te reciba, y Cristo, tu Señor, te coloque en el seno de Abrahán, para que junto a Lázaro, pobre en esta vida, tengas descanso eterno.',
      en: 'May the choirs of angels welcome you, and may you have eternal rest with Lazarus, who once was poor.',
    }),
    intro: (_name, fem) => ({
      es: `Señor, a ti elevamos nuestros ojos en este momento en que va a desaparecer de nuestra mirada el rostro amigo de ${fem ? 'nuestra hermana' : 'nuestro hermano'} a quien tanto hemos amado en este mundo.`,
      en: `Lord, we lift our eyes to you as the beloved face of our ${fem ? 'sister' : 'brother'} passes from our sight.`,
    }),
    response: { es: 'Concédele, Señor, contemplar eternamente tu rostro.', en: 'Grant him (her), O Lord, to behold your face for ever.' },
    preces: (_name, fem) => [
      { es: 'Después de esta vida, donde sólo tuvo la visión de la fe.', en: 'After this life, where he (she) walked by faith alone.' },
      { es: 'Después del amor y de las alegrías que en este mundo iluminaron su vida.', en: 'After the love and joys that brightened this earthly life.' },
      { es: `Después de los trabajos y sufrimientos que, en su peregrinar terreno, ${fem ? 'la' : 'lo'} hicieron llorar.`, en: 'After the labors and sorrows that brought tears along the earthly journey.' },
      { es: 'Después de su sed de conocer la verdad y gozar del bien.', en: 'After thirsting for truth and goodness.' },
      { es: `Y porque ${fem ? 'ella' : 'él'} creyó en ti sin haberte visto.`, en: `And because ${fem ? 'she' : 'he'} believed in you without having seen you.` },
    ],
    oracion: (name, fem) => ({
      es: `Señor Dios, que has querido que ${fem ? 'nuestra hermana' : 'nuestro hermano'} ${name}, a través de la muerte, fuera ${fem ? 'configurada' : 'configurado'} a Cristo, que por nosotros murió en la cruz, por la gracia renovadora de la Pascua de tu Hijo aleja de tu ${fem ? 'sierva' : 'siervo'} todo vestigio de corrupción terrena, y dígnate ${fem ? 'resucitarla' : 'resucitarlo'} un día a la vida eterna de la gloria. Por Jesucristo, nuestro Señor.`,
      en: `Lord God, who conformed our ${fem ? 'sister' : 'brother'} ${name} through death to Christ crucified, by his Paschal victory cleanse your servant and raise ${fem ? 'her' : 'him'} to eternal glory. Through Christ our Lord.`,
    }),
  },
  {
    id: 'V',
    title: { es: 'Formulario V · Oración individual ante el difunto', en: 'Form V · Personal Prayer Beside the Deceased' },
    antifona: (fem) => ({
      es: `Tú, Señor, que eres el descanso después del trabajo y la vida después de la muerte, concede a ${fem ? 'nuestra hermana' : 'nuestro hermano'} el descanso eterno.`,
      en: `Lord, who are rest after labor and life after death, grant our ${fem ? 'sister' : 'brother'} eternal rest.`,
    }),
    intro: (name, fem) => ({
      es: `A ti, Señor, grito, respóndeme; atiende las súplicas que te dirijo en este momento de dolor por la muerte de tu ${fem ? 'sierva' : 'siervo'} ${name}.`,
      en: `To you I cry, O Lord; hear my prayer in this hour of grief for your servant ${name}.`,
    }),
    response: { es: 'Señor, ten piedad.', en: 'Lord, have mercy.' },
    preces: (_name, fem) => [
      { es: `Señor Jesucristo, ${fem ? 'acógela' : 'acógelo'} en compañía de todos los elegidos que nos han precedido.`, en: `Lord Jesus Christ, welcome ${fem ? 'her' : 'him'} into the company of all the elect.` },
      { es: 'Concédele gozar siempre de su paz y encontrar en ti el perdón de sus pecados.', en: 'Grant eternal peace and the forgiveness of all sins.' },
      { es: 'Que te contemple a ti, luz verdadera, y goce eternamente de tu presencia.', en: 'May he (she) behold you, true Light, and rejoice in your presence.' },
      { es: 'Conforta a sus familiares y a cuantos lloran su muerte.', en: 'Comfort all family members and friends who mourn.' },
    ],
    oracion: (name, fem) => ({
      es: `Concede, oh Padre, a tu ${fem ? 'sierva' : 'siervo'} ${name}, que se ha separado de nosotros, la herencia prometida; da cumplimiento a su esperanza de felicidad y de paz; infunde serenidad y fortaleza en quienes ahora lloran su ausencia y fortalécelos con la certeza de la vida eterna. Por Cristo, nuestro Señor.`,
      en: `Grant, O Father, to your servant ${name} the promised inheritance; fulfill ${fem ? 'her' : 'his'} hope of peace and joy, and strengthen all who mourn with the certainty of eternal life. Through Christ our Lord.`,
    }),
  },
];

export const LETANIA_SANTOS_PROCESION: { saint: BiText; plural?: boolean }[] = [
  { saint: { es: 'Santa María, Madre de Dios', en: 'Holy Mary, Mother of God' } },
  { saint: { es: 'Santos ángeles de Dios', en: 'Holy Angels of God' }, plural: true },
  { saint: { es: 'San José', en: 'Saint Joseph' } },
  { saint: { es: 'San Juan Bautista', en: 'Saint John the Baptist' } },
  { saint: { es: 'Santos Pedro y Pablo', en: 'Saints Peter and Paul' }, plural: true },
  { saint: { es: 'San Esteban', en: 'Saint Stephen' } },
  { saint: { es: 'San Agustín · San Gregorio · San Benito', en: 'Saint Augustine · Saint Gregory · Saint Benedict' }, plural: true },
  { saint: { es: 'San Francisco · Santo Domingo · San Francisco Javier', en: 'Saint Francis · Saint Dominic · Saint Francis Xavier' }, plural: true },
  { saint: { es: 'Santa Teresa de Jesús · Santa Mónica', en: 'Saint Teresa of Jesus · Saint Monica' }, plural: true },
  { saint: { es: 'San Juan Diego y todos los santos mártires de México', en: 'Saint Juan Diego and all holy martyrs' }, plural: true },
  { saint: { es: 'Todos los santos y santas de Dios', en: 'All holy men and women, saints of God' }, plural: true },
];
