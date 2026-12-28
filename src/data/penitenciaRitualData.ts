export interface BiText {
  es: string;
  en: string;
}

export const INVITACIONES_CONFIANZA: { n: number; ref?: string; text: BiText }[] = [
  {
    n: 84,
    text: {
      es: 'Dios, que ha iluminado nuestros corazones, te conceda un verdadero conocimiento de tus pecados y de su misericordia.',
      en: 'May God, who has enlightened every heart, help you to know your sins and trust in his mercy.',
    },
  },
  {
    n: 85,
    ref: 'Ez 33, 11',
    text: {
      es: 'Acércate confiadamente al Señor, que no quiere la muerte del pecador, sino que cambie de conducta y viva.',
      en: 'Come with confidence to the Lord, who does not desire the death of the sinner, but rather that he turn from his ways and live.',
    },
  },
  {
    n: 86,
    ref: 'Lc 5, 32',
    text: {
      es: 'El Señor Jesús, que no ha venido a llamar a los justos, sino a los pecadores, te acoja con bondad. Confía en él.',
      en: 'May the Lord Jesus, who came to call not the righteous, but sinners, welcome you with kindness. Trust in him.',
    },
  },
  {
    n: 157,
    text: {
      es: 'La gracia del Espíritu Santo ilumine tu corazón, para que puedas confesar confiadamente tus pecados y conocer la misericordia de Dios.',
      en: 'May the grace of the Holy Spirit fill your heart with light, that you may confess your sins with loving trust and come to know that God is merciful.',
    },
  },
  {
    n: 158,
    text: {
      es: 'El Señor esté en tu corazón para que te puedas arrepentir y confesar humildemente tus pecados.',
      en: 'May the Lord be in your heart and help you to confess your sins with true sorrow.',
    },
  },
  {
    n: 159,
    ref: '1 Jn 2, 1–2',
    text: {
      es: 'Si has pecado, no pierdas la confianza: tenemos a uno que abogue ante el Padre, a Jesucristo, el Justo. Él es víctima de propiciación por nuestros pecados, no sólo por los nuestros, sino también por los del mundo entero.',
      en: 'If we have sinned, do not lose heart: we have an Advocate with the Father, Jesus Christ the righteous one. He is expiation for our sins, and not for our sins only, but for those of the whole world.',
    },
  },
];

export const LECTURAS_BREVES_INDIVIDUAL: { n: number; ref: string; lema: BiText }[] = [
  {
    n: 87,
    ref: 'Rm 4, 25',
    lema: {
      es: 'Pongamos los ojos en el Señor Jesús, que fue entregado por nuestros pecados y resucitado para nuestra justificación.',
      en: 'Let us look to the Lord Jesus, who was handed over for our transgressions and raised for our justification.',
    },
  },
  { n: 88, ref: 'Ez 11, 19–20', lema: { es: 'Les daré un corazón nuevo y les arrancaré el corazón de piedra.', en: 'I will give them a new heart and remove the stony heart.' } },
  { n: 89, ref: 'Mt 6, 14–15', lema: { es: 'Si perdonan a los demás sus culpas, también su Padre del cielo los perdonará.', en: 'If you forgive others their transgressions, your heavenly Father will forgive you.' } },
  { n: 90, ref: 'Mc 1, 14–15', lema: { es: 'Se ha cumplido el plazo, está cerca el reino de Dios: conviértanse y crean en el Evangelio.', en: 'The Kingdom of God is at hand. Repent, and believe in the Gospel.' } },
  { n: 91, ref: 'Rm 5, 8–9', lema: { es: 'Cristo, siendo nosotros todavía pecadores, murió por nosotros.', en: 'While we were still sinners, Christ died for us.' } },
  { n: 92, ref: 'Ef 5, 1–2', lema: { es: 'Sean imitadores de Dios y vivan en el amor, como Cristo nos amó.', en: 'Be imitators of God and live in love, as Christ loved us.' } },
  { n: 93, ref: '1 Jn 1, 6–7. 9', lema: { es: 'Si confesamos nuestros pecados, él es fiel y justo y nos limpiará de toda injusticia.', en: 'If we acknowledge our sins, he is faithful and just and will cleanse us from every wrongdoing.' } },
  { n: 160, ref: 'Is 53, 4–6', lema: { es: 'Él soportó nuestros sufrimientos; sus cicatrices nos curaron.', en: 'He bore our infirmities; by his stripes we were healed.' } },
  { n: 161, ref: 'Lc 6, 31–38', lema: { es: 'Sean compasivos como su Padre es compasivo; perdonen y serán perdonados.', en: 'Be merciful, just as your Father is merciful; forgive and you will be forgiven.' } },
  { n: 162, ref: 'Lc 15, 1–7', lema: { es: 'Habrá más alegría en el cielo por un solo pecador que se convierta.', en: 'There will be more joy in heaven over one sinner who repents.' } },
  { n: 163, ref: 'Jn 20, 19–23', lema: { es: 'Reciban el Espíritu Santo; a quienes les perdonen los pecados, les quedan perdonados.', en: 'Receive the Holy Spirit. Whose sins you forgive are forgiven them.' } },
  { n: 164, ref: 'Col 1, 12–14', lema: { es: 'Por la sangre de su Hijo hemos recibido la redención, el perdón de los pecados.', en: 'In his beloved Son we have redemption, the forgiveness of sins.' } },
];

export const ORACIONES_PENITENTE: { n: number; title: BiText; text: BiText }[] = [
  {
    n: 101,
    title: { es: 'Acto de Contrición (Tradicional)', en: 'Act of Contrition (Traditional)' },
    text: {
      es: 'Dios mío, con todo mi corazón me arrepiento de todo el mal que he hecho y de todo lo bueno que he dejado de hacer. Al pecar, te he ofendido a ti, que eres el Supremo Bien y digno de ser amado sobre todas las cosas. Propongo firmemente, con la ayuda de tu gracia, hacer penitencia, no volver a pecar y huir de las ocasiones de pecado. Señor, por los méritos de la pasión de nuestro Salvador Jesucristo, apiádate de mí.',
      en: 'My God, I am sorry for my sins with all my heart. In choosing to do wrong and failing to do good, I have sinned against you whom I should love above all things. I firmly intend, with your help, to do penance, to sin no more, and to avoid whatever leads me to sin. Our Savior Jesus Christ suffered and died for us. In his name, my God, have mercy.',
    },
  },
  {
    n: 95,
    title: { es: 'Oración Trinitaria del Penitente', en: 'Trinitarian Prayer of the Penitent' },
    text: {
      es: 'Dios, Padre lleno de clemencia, como el hijo pródigo que marchó hacia tu encuentro, te digo: «He pecado contra ti, ya no merezco llamarme hijo tuyo». Cristo Jesús, Salvador del mundo, como el ladrón al que abriste las puertas del paraíso, te ruego: «Acuérdate de mí, Señor, en tu reino». Espíritu Santo, fuente de amor, confiadamente te invoco: «Purifícame, y haz que camine como hijo de la luz».',
      en: 'Father of mercy, like the prodigal son I return to you and say: “I have sinned against you and am no longer worthy to be called your son.” Christ Jesus, Savior of the world, I pray with the repentant thief to whom you promised Paradise: “Lord, remember me in your kingdom.” Holy Spirit, fountain of love, I call on you with trust: “Purify my heart, and help me to walk as a child of light.”',
    },
  },
  {
    n: 96,
    title: { es: 'Salmo 24, 6–7', en: 'Psalm 25:6–7' },
    text: {
      es: 'Recuerda, Señor, que tu ternura y tu misericordia son eternas; no te acuerdes de los pecados ni de las maldades de mi juventud; acuérdate de mí con misericordia, por tu bondad, Señor.',
      en: 'Remember that your compassion, O Lord, and your kindness are from of old. In your kindness remember me, because of your goodness, O Lord.',
    },
  },
  {
    n: 97,
    title: { es: 'Salmo 50, 4–5', en: 'Psalm 51:4–5' },
    text: {
      es: 'Lava del todo mi delito, Dios mío, limpia mi pecado. Pues yo reconozco mi culpa, tengo siempre presente mi pecado.',
      en: 'Wash me thoroughly from my guilt and of my sin cleanse me. For I acknowledge my offense, and my sin is before me always.',
    },
  },
  {
    n: 98,
    title: { es: 'Lc 15, 18; 18, 13', en: 'Lk 15:18; 18:13' },
    text: {
      es: 'Padre, he pecado contra ti, ya no merezco llamarme hijo tuyo. Ten compasión de este pecador.',
      en: 'Father, I have sinned against you and am not worthy to be called your child. Be merciful to me, a sinner.',
    },
  },
  {
    n: 99,
    title: { es: 'Salmo 50, 3. 11–12', en: 'Psalm 51:3, 11–12' },
    text: {
      es: 'Misericordia, Dios mío, por tu bondad. Aparta de mi pecado tu vista, borra en mí toda culpa. Oh Dios, crea en mí un corazón puro, renuévame por dentro con espíritu firme.',
      en: 'Have mercy on me, O God, in your goodness; turn away your face from my sins and blot out all my guilt. A clean heart create for me, O God, and a steadfast spirit renew within me.',
    },
  },
  {
    n: 100,
    title: { es: 'Oración Breve', en: 'Short Prayer' },
    text: {
      es: 'Jesús, Hijo de Dios, apiádate de mí, que soy un pecador.',
      en: 'Lord Jesus, Son of God, have mercy on me, a sinner.',
    },
  },
  {
    n: 166,
    title: { es: 'Señor Jesús, amigo de pecadores (I)', en: 'Lord Jesus, Friend of Sinners (I)' },
    text: {
      es: 'Señor Jesús, tú que devolviste la vista a los ciegos, sanaste a los enfermos, perdonaste a la mujer pecadora y confirmaste a Pedro en tu amor después de su caída, recibe ahora mi súplica. Perdona todos mis pecados, renuévame en tu amor, concédeme vivir en fraterna unión con mis hermanos, para que pueda anunciar tu salvación a todos los hombres.',
      en: 'Lord Jesus, you opened the eyes of the blind, healed the sick, forgave the sinful woman, and confirmed Peter in your love after his fall: listen to my prayer. Forgive all my sins, renew your love in my heart, and help me to live in perfect unity with my fellow Christians that I may proclaim your saving power to all the world.',
    },
  },
  {
    n: 167,
    title: { es: 'Señor Jesús, amigo de pecadores (II)', en: 'Lord Jesus, Friend of Sinners (II)' },
    text: {
      es: 'Señor Jesús, tú que quisiste ser llamado amigo de los pecadores, líbrame ahora de mis culpas, por el misterio de tu muerte y resurrección. Que tu paz florezca en mí para que pueda dar frutos de amor, justicia y verdad.',
      en: 'Lord Jesus, you chose to be called the friend of sinners. By your saving death and resurrection free me from my sins. May your peace take root in my heart and bring forth a harvest of love, holiness, and truth.',
    },
  },
  {
    n: 168,
    title: { es: 'Cordero de Dios', en: 'Lamb of God' },
    text: {
      es: 'Señor Jesucristo, Cordero de Dios que quitas el pecado del mundo, por la gracia del Espíritu Santo reconcíliame con tu Padre; lava con tu sangre todas mis culpas, y haz de mí un hombre nuevo para alabanza de tu gloria.',
      en: 'Lord Jesus Christ, Lamb of God who take away the sins of the world, through the grace of the Holy Spirit restore me to friendship with your Father, cleanse me from every stain of sin in the blood you shed for me, and raise me to new life for the glory of your name.',
    },
  },
];

export const DESPEDIDAS_INDIVIDUAL: { n: number; text: BiText }[] = [
  {
    n: 103,
    text: {
      es: 'El Señor ha perdonado tus pecados. Vete en paz.',
      en: 'The Lord has freed you from your sins. Go in peace.',
    },
  },
  {
    n: 104,
    text: {
      es: 'La pasión de nuestro Señor Jesucristo, la intercesión de la Bienaventurada Virgen María y de todos los santos, el bien que hagas y el mal que puedas sufrir, te sirvan como remedio de tus pecados, aumento de gracia y premio de vida eterna. Vete en paz.',
      en: 'May the Passion of our Lord Jesus Christ, the intercession of the Blessed Virgin Mary and of all the saints, whatever good you do and suffering you endure, heal your sins, help you to grow in holiness, and reward you with eternal life. Go in peace.',
    },
  },
  {
    n: 104,
    text: {
      es: 'El Señor, que te ha liberado del pecado, te admita también en su reino. A él, la gloria por los siglos. · (O bien: Dichoso el que está absuelto de su culpa, a quien le han sepultado su pecado. Hermano, goza y alégrate en el Señor. Vete en paz.)',
      en: 'May the Lord who has freed you from sin bring you safely to his Kingdom in heaven. Glory to him for ever. (Or: Blessed are they whose sins have been forgiven. Rejoice in the Lord and go in peace.)',
    },
  },
  {
    n: 104,
    text: {
      es: 'Vete en paz, y anuncia a los hombres las maravillas de Dios que te ha salvado.',
      en: 'Go in peace, and proclaim to the world the wonderful works of God, who has brought you salvation.',
    },
  },
];

export const SALUDOS_COMUNITARIOS: { n: number; v: BiText; r: BiText }[] = [
  {
    n: 106,
    v: {
      es: 'La gracia, la misericordia y la paz de Dios Padre y de Jesucristo, nuestro Salvador, estén con todos ustedes.',
      en: 'Grace, mercy, and peace be with you from God the Father and Christ Jesus our Savior.',
    },
    r: { es: 'A él la gloria por los siglos de los siglos. Amén.', en: 'To him be glory for ever and ever. Amen.' },
  },
  {
    n: 107,
    v: {
      es: 'La gracia y la paz de Dios Padre, y de Jesucristo, que nos amó y nos limpió de nuestros pecados con su sangre, estén con todos ustedes.',
      en: 'Grace and peace to you from God our Father and from Jesus Christ, who loves us and has washed away our sins by his Blood.',
    },
    r: { es: 'A él la gloria por los siglos de los siglos. Amén.', en: 'To him be glory for ever and ever. Amen.' },
  },
  {
    n: 108,
    v: {
      es: 'La gracia, la misericordia y la paz de Dios Padre y de Jesucristo su Hijo, en la verdad y en la caridad, estén con ustedes.',
      en: 'Grace, mercy, and peace from God the Father and from Jesus Christ, the Father’s Son, be with you in truth and love.',
    },
    r: { es: 'Amén.', en: 'Amen.' },
  },
  {
    n: 109,
    v: {
      es: 'Hermanos: Que Dios abra su corazón a su ley y les conceda la paz; que escuche sus oraciones y queden reconciliados con él.',
      en: 'Brothers and sisters, may God open your hearts to his law and grant you peace; may he hear your prayers and reconcile you to himself.',
    },
    r: { es: 'Amén.', en: 'Amen.' },
  },
  {
    n: 110,
    v: {
      es: 'La gracia y la paz de Dios Padre, y de Jesucristo el Señor, que se entregó a sí mismo a la muerte por nuestros pecados, estén con ustedes.',
      en: 'Grace and peace to you from God our Father and the Lord Jesus Christ, who gave himself for our sins.',
    },
    r: { es: 'A él la gloria por los siglos de los siglos. Amén.', en: 'To him be glory for ever and ever. Amen.' },
  },
];

export const ORACIONES_INICIALES_COMUNITARIAS: { n: number; text: BiText }[] = [
  {
    n: 111,
    text: {
      es: 'Escucha, Señor, nuestras súplicas humildes y perdona los pecados de quienes nos confesamos culpables, para que así podamos recibir tu perdón y tu paz. Por Jesucristo, nuestro Señor.',
      en: 'Hear our humble prayers, O Lord, and forgive the sins of those who confess to you, that we may receive your pardon and your peace. Through Christ our Lord.',
    },
  },
  {
    n: 112,
    text: {
      es: 'Envía tu Espíritu, Señor, sobre nosotros, para que nos purifique con las lágrimas de la penitencia y nos disponga a ser ofrenda agradable para ti. Con la fuerza de su poder, mereceremos alabar tu gloria y tu misericordia en todo lugar. Por Jesucristo, nuestro Señor.',
      en: 'Send your Spirit upon us, O Lord, to cleanse us through penance and make us an acceptable offering to you, so that strengthened by his power we may proclaim your glory and mercy everywhere. Through Christ our Lord.',
    },
  },
  {
    n: 113,
    text: {
      es: 'Te rogamos, Señor, que nos absuelvas de todos nuestros pecados, para que, obtenido el perdón de nuestras culpas, te sirvamos con un espíritu libre. Por Jesucristo, nuestro Señor.',
      en: 'Almighty and merciful God, absolve us from all our sins, that having received forgiveness we may serve you with a free spirit. Through Christ our Lord.',
    },
  },
  {
    n: 114,
    text: {
      es: 'Señor, Dios nuestro, que no te dejas vencer por nuestras ofensas, sino que te aplacas con nuestro arrepentimiento: mira a tus siervos, que ante ti se confiesan pecadores y, al celebrar ahora el sacramento de tu misericordia, concédenos que, corregidas nuestras vidas, podamos gozar de las alegrías eternas. Por Jesucristo, nuestro Señor.',
      en: 'Lord our God, you are not conquered by our offenses but are appeased by our repentance: look upon your servants who confess their sins before you, and grant that as we celebrate the sacrament of your mercy our lives may be renewed for eternal joy. Through Christ our Lord.',
    },
  },
  {
    n: 115,
    text: {
      es: 'Dios omnipotente y misericordioso, que nos has reunido en nombre de tu Hijo para alcanzar misericordia y encontrar gracia que nos auxilie: abre nuestros ojos para que descubramos el mal que hemos hecho; mueve nuestro corazón para que, con sinceridad, nos convirtamos a ti; que tu amor reúna de nuevo a quienes dividió y dispersó el pecado; que tu fuerza sane y robustezca a quienes debilitó su fragilidad; que el Espíritu vuelva de nuevo a la vida a quienes venció la muerte; para que, restaurado tu amor en nosotros, resplandezca en nuestra vida la imagen de tu Hijo, y puedan todos los hombres reconocer que fuiste tú quien enviaste a Jesucristo, Hijo tuyo y Señor nuestro.',
      en: 'Almighty and merciful God, you have gathered us in the name of your Son to receive mercy and grace in time of need: open our eyes to see the evil we have done, touch our hearts and convert us to yourself; gather what sin has scattered, heal the weak, raise the dead to life by your Spirit, so that the likeness of your Son may shine forth in us. Through Christ our Lord.',
    },
  },
  {
    n: 116,
    text: {
      es: 'Padre de toda misericordia y Dios de todo consuelo, que no te complaces en la muerte del pecador sino en que se convierta: auxilia a tu pueblo para que vuelva a ti y viva. Ayúdanos a escuchar tu palabra, confesar nuestros pecados y darte gracias por el perdón que nos otorgas. Haz que, realizando la verdad en el amor, hagamos crecer todas las cosas en Cristo tu Hijo, que vive y reina por los siglos de los siglos.',
      en: 'Father of mercies and God of all consolation, you do not wish the sinner to die but to turn back to you and live: come to the aid of your people, help us listen to your word, confess our sins, and give thanks for your forgiveness, growing in all things in Christ your Son, who lives and reigns for ever and ever.',
    },
  },
];

export const ORACIONES_ACCION_GRACIAS: { n: number; text: BiText }[] = [
  {
    n: 137,
    text: {
      es: 'Dios omnipotente y misericordioso, que admirablemente creaste al hombre y más admirablemente aún lo redimiste; que no abandonas al pecador, sino que lo acompañas con amor paternal. Tú enviaste tu Hijo al mundo para destruir con su pasión el pecado y la muerte y para devolvernos, con su resurrección, la vida y la alegría. Tú has derramado el Espíritu Santo en nuestros corazones para hacernos herederos e hijos tuyos. Tú nos renuevas constantemente con los sacramentos de salvación para liberarnos de la servidumbre del pecado y transformarnos, de día en día, en una imagen cada vez más perfecta de tu Hijo amado. Te damos gracias por las maravillas de tu misericordia y te alabamos con toda la Iglesia cantando para ti un cántico nuevo con nuestros labios, nuestro corazón y nuestras obras. A ti la gloria por Cristo en el Espíritu Santo, ahora y por siempre.',
      en: 'Almighty and merciful God, who wonderfully created us and still more wonderfully redeemed us, you do not abandon the sinner but surround him with a Father’s love. You sent your Son to destroy sin and death by his Passion and restore life and joy by his Resurrection; you poured out the Holy Spirit into our hearts to make us your children and heirs. We thank you for the wonders of your mercy and praise you with the whole Church, through Christ in the Holy Spirit, now and for ever.',
    },
  },
  {
    n: 137,
    text: {
      es: 'Padre Santo, tú nos has renovado a imagen de tu Hijo; concédenos tu misericordia, para que seamos testigos de tu amor en el mundo. Por Jesucristo, nuestro Señor.',
      en: 'Holy Father, you have renewed us in the likeness of your Son; grant us your mercy so that we may be witnesses of your love in the world. Through Christ our Lord.',
    },
  },
  {
    n: 138,
    text: {
      es: 'En verdad es justo y necesario darte gracias siempre y en todo lugar, Dios todopoderoso y eterno, que corriges con justicia y perdonas con clemencia. Pero siempre te muestras misericordioso, porque, cuando castigas, lo haces para que no perezcamos eternamente y, cuando perdonas, nos das ocasión para corregirnos. Por Jesucristo, nuestro Señor.',
      en: 'It is truly right and just to give you thanks always and everywhere, almighty and eternal God, who correct in justice and forgive in mercy, granting us pardon so that we may amend our lives. Through Christ our Lord.',
    },
  },
  {
    n: 139,
    text: {
      es: 'Oh Dios, autor y dueño de toda luz, que has amado tanto a este mundo que entregaste a tu Hijo Unigénito para nuestra salvación. En su cruz hemos sido redimidos, por su pasión salvados, con su muerte vivificados, en su resurrección glorificados. Por él te suplicamos que te hagas presente en medio de esta familia tuya. Concédenos sentir el temor de tu piedad y haz que tengamos fe en el corazón, justicia en las obras, piedad en la conducta, verdad en los labios y disciplina en las costumbres, para que merezcamos conseguir el premio de la inmortalidad. Por Jesucristo, nuestro Señor.',
      en: 'O God, author and source of all light, who so loved the world that you gave your Only-Begotten Son for our salvation: be present in the midst of this your family, and grant us faith in our hearts, justice in our deeds, truth on our lips, and holiness of life, that we may attain the reward of immortality. Through Christ our Lord.',
    },
  },
  {
    n: 140,
    text: {
      es: 'Señor Jesucristo, generoso para el perdón, que quisiste aceptar la debilidad de la carne para que nosotros siguiéramos tu ejemplo de humildad y fuésemos fuertes en la prueba: haz que conservemos siempre los bienes que hemos recibido de ti, y que, por la penitencia, nos levantemos cada vez que caemos en el pecado. Por Jesucristo, nuestro Señor.',
      en: 'Lord Jesus Christ, generous in forgiveness, who accepted human weakness to teach us humility and strength in trial: help us preserve the gifts we have received and rise through penance whenever we fall into sin. Who live and reign for ever and ever.',
    },
  },
  {
    n: 141,
    text: {
      es: 'Oh Dios, que nos concedes tu gracia para que, de la impiedad y de la miseria, lleguemos a la justicia y a la felicidad: llénanos de tu fuerza y de tus dones; y ya que tenemos la justificación de la fe, que no nos falte la fortaleza de la perseverancia. Por Jesucristo, nuestro Señor.',
      en: 'O God, who by your grace lead us from sin and misery to righteousness and joy: fill us with your strength and gifts, that justified by faith we may never lack the courage to persevere. Through Christ our Lord.',
    },
  },
  {
    n: 142,
    text: {
      es: 'Señor y Padre nuestro, tú has perdonado nuestros pecados y nos has dado tu paz; haz que nos perdonemos siempre unos a otros, y que trabajemos todos juntos por la paz del mundo. Por Jesucristo, nuestro Señor.',
      en: 'Lord our Father, you have forgiven our sins and given us your peace; help us always to forgive one another and work together for the peace of the world. Through Christ our Lord.',
    },
  },
];

export const EXAMEN_CONCIENCIA_APENDICE_III: {
  preliminares: BiText[];
  secciones: {
    id: string;
    titulo: BiText;
    preguntas: BiText[];
  }[];
} = {
  preliminares: [
    {
      es: '¿Voy al sacramento de la Penitencia con sincero deseo de purificación, conversión, renovación de vida y amistad más profunda con Dios, o, por el contrario, lo considero como una carga que se ha de recibir las menos veces posibles?',
      en: 'Do I come to the Sacrament of Penance with a sincere desire for purification, conversion, and deeper friendship with God, or do I view it merely as a burden?',
    },
    {
      es: '¿Me olvidé o callé voluntariamente algún pecado grave en las confesiones anteriores?',
      en: 'Did I forget or deliberately conceal any grave sin in previous confessions?',
    },
    {
      es: '¿Cumplí la penitencia que me fue impuesta? ¿Reparé las injusticias que acaso cometí? ¿Me esforcé en llevar a la práctica los propósitos de enmendar la vida según el Evangelio?',
      en: 'Did I perform the penance given to me, repair any injustices I caused, and strive to amend my life according to the Gospel?',
    },
  ],
  secciones: [
    {
      id: 'I',
      titulo: {
        es: 'I. Dice el Señor: «Amarás a tu Dios con todo el corazón» (n. 384, I)',
        en: 'I. The Lord says: “You shall love the Lord your God with your whole heart”',
      },
      preguntas: [
        {
          es: '¿Tiende mi corazón a Dios de manera que en verdad lo ame sobre todas las cosas en el cumplimiento fiel de sus mandamientos, o vivo obsesionado por las cosas temporales? ¿Obro con recta intención?',
          en: 'Is my heart truly set on God so that I love him above all things and keep his commandments faithfully, or am I preoccupied with temporal things?',
        },
        {
          es: '¿Es firme mi fe en Dios? ¿Me adhiero a la doctrina de la Iglesia, escucho la Palabra de Dios y evito cuanto pudiera dañar mi fe? ¿He profesado con valor mi condición de cristiano en la vida pública y privada?',
          en: 'Is my faith in God firm? Do I adhere to the Church’s teaching, listen to God’s Word, and profess my Christian faith courageously in public and private life?',
        },
        {
          es: '¿He rezado mañana y noche? ¿Mi oración es una auténtica conversación de mente y corazón con Dios o un puro rito exterior? ¿He ofrecido a Dios mis trabajos, dolores y gozos, y recurrido a él en las tentaciones?',
          en: 'Have I prayed morning and evening with heart and mind, offered my work and sufferings to God, and turned to him in temptation?',
        },
        {
          es: '¿Tengo reverencia y amor hacia el nombre de Dios o le ofendo con blasfemia, falsos juramentos o usando su nombre en vano? ¿He sido irreverente con la Virgen María y los Santos?',
          en: 'Have I shown reverence for God’s name, avoiding blasphemy, false oaths, or taking his name in vain, and honored the Blessed Virgin Mary and the Saints?',
        },
        {
          es: '¿Guardo los domingos y días de fiesta participando activa y piadosamente en la Misa? ¿He cumplido el precepto anual de la confesión y de la comunión pascual?',
          en: 'Do I keep Sundays and holy days by participating devoutly in Mass, and observe the precept of annual confession and Easter Communion?',
        },
        {
          es: '¿Tengo otros «dioses» en los que confío más que en Dios, como las riquezas, las supersticiones, el espiritismo o cualquier forma de magia?',
          en: 'Have I placed my trust in false gods—wealth, superstition, spiritism, or any form of occult practice—more than in God?',
        },
      ],
    },
    {
      id: 'II',
      titulo: {
        es: 'II. Dice el Señor: «Ámense los unos a los otros como yo los he amado» (n. 384, II)',
        en: 'II. The Lord says: “Love one another as I have loved you”',
      },
      preguntas: [
        {
          es: '¿Tengo auténtico amor a mi prójimo o abuso de mis hermanos utilizándolos para mis fines? ¿Los he escandalizado gravemente con palabras o acciones?',
          en: 'Do I truly love my neighbor, or have I used others selfishly or given grave scandal by word or deed?',
        },
        {
          es: 'En mi familia: ¿he contribuido al bien y la alegría con paciencia y amor? (Hijos: obediencia, respeto y ayuda a sus padres. Padres: educación cristiana y buen ejemplo. Cónyuges: fidelidad en el corazón y en la vida.)',
          en: 'In family life: have I fostered love and patience? (Children: respect and care for parents. Parents: Christian upbringing and example. Spouses: fidelity in heart and conduct.)',
        },
        {
          es: '¿Comparto mis bienes con los más pobres, defiendo a los oprimidos y acompaño a los débiles, ancianos y extranjeros, o los he despreciado?',
          en: 'Do I share with the poor, defend the oppressed, and care for the weak, elderly, and strangers?',
        },
        {
          es: '¿Vivo la misión de mi Confirmación participando en el apostolado y la vida parroquial, orando por la unidad de la Iglesia, la evangelización, la paz y la justicia?',
          en: 'Do I live out my Confirmation mission in parish life, charity, and prayer for Church unity, evangelization, peace, and justice?',
        },
        {
          es: '¿Me preocupo por el bien común, la justicia y la honestidad en la comunidad humana? ¿He cumplido mis deberes cívicos y pagado mis tributos?',
          en: 'Do I care for the common good, promote justice and honesty, and fulfill my civic duties?',
        },
        {
          es: '¿Soy justo, laborioso y honesto en mi trabajo o empleo? ¿He pagado el salario justo y cumplido mis promesas y contratos?',
          en: 'Am I honest and diligent in my work, paying fair wages and honoring contracts and promises?',
        },
        {
          es: '¿He prestado a las legítimas autoridades la obediencia y respeto debidos? Si ejerzo autoridad, ¿la uso para el bien de los demás en espíritu de servicio?',
          en: 'Have I respected legitimate authority, and if I hold authority, used it in a spirit of service?',
        },
        {
          es: '¿He mantenido la verdad y la fidelidad, o he perjudicado a alguien con palabras falsas, calumnias, mentiras o violación de algún secreto?',
          en: 'Have I been truthful and faithful, or harmed anyone through lies, calumny, detraction, or betrayal of secrets?',
        },
        {
          es: '¿He causado daño a la vida, la integridad física, la fama o el honor de otros? ¿He procurado o inducido al aborto? ¿He odiado a alguien o mantenido riñas, ofensas o enemistades?',
          en: 'Have I harmed another’s life, bodily integrity, or reputation? Have I procured or encouraged abortion? Have I harbored hatred, quarrels, or enmity?',
        },
        {
          es: '¿He robado o deseado injustamente bienes ajenos o causado daño? ¿He restituido lo robado y reparado el daño?',
          en: 'Have I stolen, damaged others’ property, or failed to make restitution?',
        },
        {
          es: 'Si alguien me ha injuriado, ¿me he mostrado dispuesto a la paz y a perdonar por amor a Cristo, o guardo deseos de odio y venganza?',
          en: 'When wronged, have I been ready to forgive for love of Christ, or nursed resentment and vengeance?',
        },
      ],
    },
    {
      id: 'III',
      titulo: {
        es: 'III. Cristo el Señor dice: «Sean perfectos como su Padre es perfecto» (n. 384, III)',
        en: 'III. Christ our Lord says: “Be perfect, just as your heavenly Father is perfect”',
      },
      preguntas: [
        {
          es: '¿Cuál es la dirección fundamental de mi vida? ¿Me anima la esperanza de la vida eterna? ¿Lucho contra mis vicios, soberbia, envidia, gula o imposición egoísta sobre la libertad de los demás?',
          en: 'What is the fundamental direction of my life? Do I strive to grow in prayer and sacraments, overcoming pride, envy, intemperance, and selfishness?',
        },
        {
          es: '¿Qué uso he hecho de mi tiempo, mis fuerzas y los dones recibidos de Dios? ¿He vivido ocioso o perezoso?',
          en: 'How have I used my time, strength, and God-given talents? Have I yielded to idleness or sloth?',
        },
        {
          es: '¿He soportado con serenidad y paciencia los dolores y contrariedades? ¿He observado la ley del ayuno y la abstinencia?',
          en: 'Have I borne trials with patience and observed the Church’s laws of fasting and abstinence?',
        },
        {
          es: '¿He mantenido mis sentidos y mi cuerpo en la pureza y la castidad como templo del Espíritu Santo? ¿He pecado con fornicación, impureza, pensamientos, conversaciones, lecturas o espectáculos deshonestos, o faltado a la ley moral en el matrimonio?',
          en: 'Have I guarded my senses and body in purity and chastity as a temple of the Holy Spirit, avoiding impurity in thought, word, media, or deed, and honoring the moral law in marriage?',
        },
        {
          es: '¿He actuado contra mi conciencia por temor o hipocresía?',
          en: 'Have I ever acted against my conscience out of fear or hypocrisy?',
        },
        {
          es: '¿He procurado vivir en la verdadera libertad de los hijos de Dios, según la ley del Espíritu, o soy siervo de mis pasiones?',
          en: 'Have I striven to live in the true freedom of God’s children according to the Spirit, rather than as a slave to my passions?',
        },
      ],
    },
  ],
};
