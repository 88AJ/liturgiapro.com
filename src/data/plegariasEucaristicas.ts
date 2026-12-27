export type CanonKey = 'canon1' | 'canon2' | 'canon3' | 'canon4';

export interface PrayerSection {
  subtitle: { es: string; en: string; la: string };
  rubric?: { es: string; en: string; la: string };
  text: { es: string; en: string; la: string };
  isConsecration?: boolean;
}

export interface EucharisticPrayerData {
  key: CanonKey;
  title: { es: string; en: string; la: string };
  usage: { es: string; en: string; la: string };
  sections: PrayerSection[];
}

export const PLEGARIA_EUCARISTICA_DATA: Record<CanonKey, EucharisticPrayerData> = {
  canon1: {
    key: 'canon1',
    title: {
      es: 'Plegaria Eucarística I (Canon Romano)',
      en: 'Eucharistic Prayer I (The Roman Canon)',
      la: 'Prex Eucharistica I (Canon Romanus)',
    },
    usage: {
      es: 'Recomendada especialmente en domingos, solemnidades y fiestas con «Reunidos en comunión» propio.',
      en: 'Especially recommended on Sundays, Solemnities, and feasts with a proper Communicantes.',
      la: 'Praesertim in Dominicis, sollemnitatibus et festis cum proprio Communicantes.',
    },
    sections: [
      {
        subtitle: { es: 'Te igitur · Intercesión por la Iglesia', en: 'Intercession for the Church', la: 'Te igitur' },
        rubric: {
          es: 'El sacerdote, con las manos extendidas, dice:',
          en: 'The Priest, with hands extended, says:',
          la: 'Sacerdos, manibus extensis, dicit:',
        },
        text: {
          es: 'Padre misericordioso, te pedimos humildemente por Jesucristo, tu Hijo, nuestro Señor, que aceptes y bendigas ✠ estos dones, este sacrificio santo y puro que te ofrecemos, ante todo, por tu Iglesia santa y católica, para que le concedas la paz, la protejas, la congregues en la unidad y la gobiernes en el mundo entero, con tu servidor el Papa N., con nuestro Obispo N., y todos los demás Obispos que, fieles a la verdad, promueven la fe católica y apostólica.',
          en: 'To you, therefore, most merciful Father, we make humble prayer and petition through Jesus Christ, your Son, our Lord: that you accept and bless ✠ these gifts, these offerings, these holy and unblemished sacrifices, which we offer you firstly for your holy catholic Church. Be pleased to grant her peace, to guard, unite and govern her throughout the whole world, together with your servant N. our Pope and N. our Bishop, and all those who, holding to the truth, hand on the catholic and apostolic faith.',
          la: 'Te ígitur, clementíssime Pater, per Iesum Christum, Fílium tuum, Dóminum nostrum, súpplices rogámus ac pétimus, uti accépta hábeas et benedícas ✠ haec dona, haec múnera, haec sancta sacrifícia illibáta, in primis, quae tibi offérimus pro Ecclésia tua sancta cathólica: quam pacificáre, custodíre, adunáre et régere dignéris toto orbe terrárum: una cum fámulo tuo Papa nostro N. et Antístite nostro N. et ómnibus orthodóxis atque cathólicae et apostólicae fídei cultóribus.',
        },
      },
      {
        subtitle: { es: 'Conmemoración de los vivos y de los santos', en: 'Commemoration of the Living & Saints', la: 'Memento et Communicantes' },
        text: {
          es: 'Acuérdate, Señor, de tus hijos N. y N. y de todos los aquí reunidos, cuya fe y entrega bien conoces; por ellos y todos los suyos, por el perdón de sus pecados y la salvación que esperan, te ofrecemos, y ellos mismos te ofrecen, este sacrificio de alabanza, a ti, eterno Dios, vivo y verdadero.\n\nReunidos en comunión con toda la Iglesia, veneramos la memoria, ante todo, de la gloriosa siempre Virgen María, Madre de Jesucristo, nuestro Dios y Señor; la de su esposo, san José; la de los santos apóstoles y mártires Pedro y Pablo, Andrés, Santiago y Juan... y la de todos los santos; por sus méritos y oraciones concédenos en todo tu protección.',
          en: 'Remember, Lord, your servants N. and N. and all gathered here, whose faith and devotion are known to you. For them, we offer you this sacrifice of praise or they offer it for themselves and all who are dear to them: for the redemption of their souls, in hope of health and well-being, and paying their homage to you, the eternal God, living and true.\n\nIn communion with those whose memory we venerate, especially the glorious ever-Virgin Mary, Mother of our God and Lord, Jesus Christ, and blessed Joseph, her Spouse, your blessed Apostles and Martyrs, Peter and Paul, Andrew... and all your Saints; we ask that through their merits and prayers, in all things we may be defended by your protecting help.',
          la: 'Meménto, Dómine, famulórum famularúmque tuárum N. et N. et ómnium circumstántium, quorum tibi fides cógnita est et nota devótio, pro quibus tibi offérimus: vel qui tibi ófferunt hoc sacrifícium laudis, pro se suísque ómnibus.\n\nCommunicántes, et memóriam venerántes, in primis gloriósae semper Vírginis Maríae, Genetrícis Dei et Dómini nostri Iesu Christi: sed et beáti Ioseph, eiúsdem Vírginis Sponsi, et beatórum Apostolórum ac Mártyrum tuórum, Petri et Pauli, Andréae... et ómnium Sanctórum tuórum.',
        },
      },
      {
        subtitle: { es: 'Epíclesis sobre las ofrendas', en: 'Epiclesis (Quam oblationem)', la: 'Quam oblationem' },
        rubric: {
          es: 'Extiende las manos sobre las ofrendas:',
          en: 'Holding his hands extended over the offerings:',
          la: 'Manus super oblata extendit:',
        },
        text: {
          es: 'Acepta, Señor, en tu bondad, esta ofrenda de tus siervos y de toda tu familia santa; ordena en tu paz nuestros días, líbranos de la condenación eterna y cuéntanos entre tus elegidos.\n\nBendice y santifica, oh Padre, esta ofrenda, haciéndola perfecta, espiritual y digna de ti, de manera que sea para nosotros Cuerpo y Sangre de tu Hijo amado, Jesucristo, nuestro Señor.',
          en: 'Therefore, Lord, we pray: graciously accept this oblation of our service, that of your whole family; order our days in your peace, and command that we be delivered from eternal damnation and counted among the flock of those you have chosen.\n\nBe pleased, O God, we pray, to bless, acknowledge, and approve this offering in every respect; make it spiritual and acceptable, so that it may become for us the Body and Blood of your most beloved Son, our Lord Jesus Christ.',
          la: 'Hanc ígitur oblatiónem servitútis nostrae, sed et cunctae famíliae tuae, quaésumus, Dómine, ut placátus accípias: diésque nostros in tua pace dispónas, atque ab aetérna damnatióne nos éripi et in electórum tuórum iúbeas grege numerári.\n\nQuam oblatiónem tu, Deus, in ómnibus, quaésumus, benedíctam, adscríptam, ratam, rationábilem, acceptabilémque fácere dignéris: ut nobis Corpus et Sanguis fiat dilectíssimi Fílii tui, Dómini nostri Iesu Christi.',
        },
      },
      {
        subtitle: { es: 'Relato de la Institución y Consagración', en: 'Institution Narrative & Consecration', la: 'Narratio Institutionis et Consecratio' },
        isConsecration: true,
        text: {
          es: 'El cual, la víspera de su Pasión, tomó pan en sus santas y venerables manos, y, elevando los ojos al cielo, hacia ti, Dios, Padre suyo todopoderoso, dando gracias te bendijo, lo partió, y lo dio a sus discípulos, diciendo:\n\nTOMEN Y COMAN TODOS DE ÉL,\nPORQUE ESTO ES MI CUERPO,\nQUE SERÁ ENTREGADO POR USTEDES.\n\nDel mismo modo, acabada la cena, tomó este cáliz glorioso en sus santas y venerables manos, dando gracias te bendijo, y lo dio a sus discípulos, diciendo:\n\nTOMEN Y BEBAN TODOS DE ÉL,\nPORQUE ÉSTE ES EL CÁLIZ DE MI SANGRE,\nSANGRE DE LA ALIANZA NUEVA Y ETERNA,\nQUE SERÁ DERRAMADA POR USTEDES\nY POR MUCHOS\nPARA EL PERDÓN DE LOS PECADOS.\nHAGAN ESTO EN CONMEMORACIÓN MÍA.',
          en: 'On the day before he was to suffer, he took bread in his holy and venerable hands, and with eyes raised to heaven to you, O God, his almighty Father, giving you thanks, he said the blessing, broke the bread and gave it to his disciples, saying:\n\nTAKE THIS, ALL OF YOU, AND EAT OF IT,\nFOR THIS IS MY BODY,\nWHICH WILL BE GIVEN UP FOR YOU.\n\nIn a similar way, when supper was ended, he took this precious chalice in his holy and venerable hands, and once more giving you thanks, he said the blessing and gave the chalice to his disciples, saying:\n\nTAKE THIS, ALL OF YOU, AND DRINK FROM IT,\nFOR THIS IS THE CHALICE OF MY BLOOD,\nTHE BLOOD OF THE NEW AND ETERNAL COVENANT,\nWHICH WILL BE POURED OUT FOR YOU AND FOR MANY\nFOR THE FORGIVENESS OF SINS.\nDO THIS IN MEMORY OF ME.',
          la: 'Qui, prídie quam paterétur, accépit panem in sanctas ac venerábiles manus suas, et elevátis óculis in caelum ad te Deum Patrem suum omnipoténtem, tibi grátias agens benedíxit, fregit, dedítque discípulis suis, dicens:\n\nACCÍPITE ET MANDUCÁTE EX HOC OMNES:\nHOC EST ENIM CORPUS MEUM,\nQUOD PRO VOBIS TRADÉTUR.\n\nSímili modo, postquam cenátum est, accípiens et hunc praeclárum cálicem in sanctas ac venerábiles manus suas, item tibi grátias agens benedíxit, dedítque discípulis suis, dicens:\n\nACCÍPITE ET BÍBITE EX EO OMNES:\nHIC EST ENIM CALIX SÁNGUINIS MEI\nNOVI ET AETÉRNI TESTAMÉNTI,\nQUI PRO VOBIS ET PRO MULTIS EFFUNDÉTUR\nIN REMISSIÓNEM PECCATÓRUM.\nHOC FÁCITE IN MEAM COMMEMORATIÓNEM.',
        },
      },
      {
        subtitle: { es: 'Anámnesis, Conmemoración de los difuntos y Doxología', en: 'Anamnesis, Memento of the Dead & Doxology', la: 'Unde et memores, Memento et Doxologia' },
        text: {
          es: 'Por eso, Padre, nosotros, tus siervos, y todo tu pueblo santo, al celebrar este memorial de la muerte gloriosa de Jesucristo, tu Hijo, nuestro Señor; de su santa resurrección del lugar de los muertos y de su admirable ascensión a los cielos, te ofrecemos, Dios de gloria y majestad, de los mismos bienes que nos has dado, el sacrificio puro, inmaculado y santo: pan de vida eterna y cáliz de eterna salvación.\n\nAcuérdate también, Señor, de tus hijos N. y N., que nos han precedido con el signo de la fe y duermen ya el sueño de la paz. A ellos, Señor, y a cuantos descansan en Cristo, concédeles el lugar del consuelo, de la luz y de la paz.\n\nPor Cristo, con él y en él, a ti, Dios Padre omnipotente, en la unidad del Espíritu Santo, todo honor y toda gloria por los siglos de los siglos.\n℟. Amén.',
          en: 'Therefore, O Lord, as we celebrate the memorial of the blessed Passion, the Resurrection from the dead, and the glorious Ascension into heaven of Christ, your Son, our Lord, we, your servants and your holy people, offer to your glorious majesty from the gifts that you have given us, this pure victim, this holy victim, this spotless victim, the holy Bread of eternal life and the Chalice of everlasting salvation.\n\nRemember also, Lord, your servants N. and N., who have gone before us with the sign of faith and rest in the sleep of peace. Grant them, O Lord, we pray, and all who sleep in Christ, a place of refreshment, light and peace.\n\nThrough him, and with him, and in him, O God, almighty Father, in the unity of the Holy Spirit, all glory and honor is yours, for ever and ever.\n℟. Amen.',
          la: 'Unde et mémores, Dómine, nos servi tui, sed et plebs tua sancta, eiúsdem Christi, Fílii tui, Dómini nostri, tam beátae passiónis, necnon et ab ínferis resurrectiónis, sed et in caelos gloriósae ascensiónis: offérimus praeclárae maiestáti tuae de tuis donis ac datis hóstiam puram, hóstiam sanctam, hóstiam immaculátam, Panem sanctum vitae aetérnae et Cálicem salútis perpétuae.\n\nMeménto étiam, Dómine, famulórum famularúmque tuárum N. et N., qui nos praecessérunt cum signo fídei, et dórmiunt in somno pacis.\n\nPer ipsum, et cum ipso, et in ipso, est tibi Deo Patri omnipoténti, in unitáte Spíritus Sancti, omnis honor et glória, per ómnia saécula saeculórum.\n℟. Amen.',
        },
      },
    ],
  },

  canon2: {
    key: 'canon2',
    title: {
      es: 'Plegaria Eucarística II',
      en: 'Eucharistic Prayer II',
      la: 'Prex Eucharistica II',
    },
    usage: {
      es: 'Propia para los días entre semana (ferias) y celebraciones con niños o asambleas breves.',
      en: 'Especially suited for weekdays and simpler celebrations.',
      la: 'Praesertim in feriis et in peculioribus adiunctis.',
    },
    sections: [
      {
        subtitle: { es: 'Post-Sanctus y Epíclesis', en: 'Post-Sanctus & Epiclesis', la: 'Post-Sanctus et Epiclesis' },
        rubric: {
          es: 'El sacerdote, con las manos extendidas, dice:',
          en: 'The Priest, with hands extended, says:',
          la: 'Sacerdos, manibus extensis, dicit:',
        },
        text: {
          es: 'Santo eres en verdad, Señor, fuente de toda santidad; por eso te pedimos que santifiques estos dones con la efusión de tu Espíritu, de manera que se conviertan para nosotros en el Cuerpo y ✠ la Sangre de Jesucristo, nuestro Señor.',
          en: 'You are indeed Holy, O Lord, the fount of all holiness. Make holy, therefore, these gifts, we pray, by sending down your Spirit upon them like the dewfall, so that they may become for us the Body and ✠ Blood of our Lord Jesus Christ.',
          la: 'Vere Sanctus es, Dómine, fons omnis sanctitátis. Haec ergo dona, quaésumus, Spíritus tui rore sanctífica, ut nobis Corpus et ✠ Sanguis fiant Dómini nostri Iesu Christi.',
        },
      },
      {
        subtitle: { es: 'Relato de la Institución y Consagración', en: 'Institution Narrative & Consecration', la: 'Narratio Institutionis et Consecratio' },
        isConsecration: true,
        text: {
          es: 'El cual, cuando iba a ser entregado a su Pasión, voluntariamente aceptada, tomó pan, dándote gracias, lo partió y lo dio a sus discípulos, diciendo:\n\nTOMEN Y COMAN TODOS DE ÉL,\nPORQUE ESTO ES MI CUERPO,\nQUE SERÁ ENTREGADO POR USTEDES.\n\nDel mismo modo, acabada la cena, tomó el cáliz, y, dándote gracias de nuevo, lo pasó a sus discípulos, diciendo:\n\nTOMEN Y BEBAN TODOS DE ÉL,\nPORQUE ÉSTE ES EL CÁLIZ DE MI SANGRE,\nSANGRE DE LA ALIANZA NUEVA Y ETERNA,\nQUE SERÁ DERRAMADA POR USTEDES\nY POR MUCHOS\nPARA EL PERDÓN DE LOS PECADOS.\nHAGAN ESTO EN CONMEMORACIÓN MÍA.',
          en: 'At the time he was betrayed and entered willingly into his Passion, he took bread and, giving thanks, broke it, and gave it to his disciples, saying:\n\nTAKE THIS, ALL OF YOU, AND EAT OF IT,\nFOR THIS IS MY BODY,\nWHICH WILL BE GIVEN UP FOR YOU.\n\nIn a similar way, when supper was ended, he took the chalice and, once more giving thanks, he gave it to his disciples, saying:\n\nTAKE THIS, ALL OF YOU, AND DRINK FROM IT,\nFOR THIS IS THE CHALICE OF MY BLOOD,\nTHE BLOOD OF THE NEW AND ETERNAL COVENANT,\nWHICH WILL BE POURED OUT FOR YOU AND FOR MANY\nFOR THE FORGIVENESS OF SINS.\nDO THIS IN MEMORY OF ME.',
          la: 'Qui cum Passióni voluntárie traderétur, accépit panem et grátias agens fregit, dedítque discípulis suis, dicens:\n\nACCÍPITE ET MANDUCÁTE EX HOC OMNES:\nHOC EST ENIM CORPUS MEUM,\nQUOD PRO VOBIS TRADÉTUR.\n\nSímili modo, postquam cenátum est, accípiens et cálicem, íterum grátias agens dedit discípulis suis, dicens:\n\nACCÍPITE ET BÍBITE EX EO OMNES:\nHIC EST ENIM CALIX SÁNGUINIS MEI\nNOVI ET AETÉRNI TESTAMÉNTI,\nQUI PRO VOBIS ET PRO MULTIS EFFUNDÉTUR\nIN REMISSIÓNEM PECCATÓRUM.\nHOC FÁCITE IN MEAM COMMEMORATIÓNEM.',
        },
      },
      {
        subtitle: { es: 'Anámnesis, Intercesiones y Doxología', en: 'Anamnesis, Intercessions & Doxology', la: 'Anamnesis, Intercessiones et Doxologia' },
        text: {
          es: 'Así, pues, Padre, al celebrar ahora el memorial de la muerte y resurrección de tu Hijo, te ofrecemos el pan de vida y el cáliz de salvación, y te damos gracias porque nos haces dignos de servirte en tu presencia.\n\nTe pedimos humildemente que el Espíritu Santo congregue en la unidad a cuantos participamos del Cuerpo y la Sangre de Cristo.\n\nAcuérdate, Señor, de tu Iglesia extendida por toda la tierra; y con el Papa N., con nuestro Obispo N. y todos los pastores que cuidan de tu pueblo, llévala a su perfección por la caridad.\n\nAcuérdate también de nuestros hermanos que se durmieron en la esperanza de la resurrección, y de todos los que han muerto en tu misericordia; admítelos a contemplar la luz de tu rostro.\n\nTen misericordia de todos nosotros, y así, con María, la Virgen Madre de Dios, su esposo san José, los apóstoles y cuantos vivieron en tu amistad a través de los tiempos, merezcamos, por tu Hijo Jesucristo, compartir la vida eterna y cantar tus alabanzas.\n\nPor Cristo, con él y en él, a ti, Dios Padre omnipotente, en la unidad del Espíritu Santo, todo honor y toda gloria por los siglos de los siglos.\n℟. Amén.',
          en: 'Therefore, as we celebrate the memorial of his Death and Resurrection, we offer you, Lord, the Bread of life and the Chalice of salvation, giving thanks that you have held us worthy to be in your presence and minister to you.\n\nHumbly we pray that, partaking of the Body and Blood of Christ, we may be gathered into one by the Holy Spirit.\n\nRemember, Lord, your Church, spread throughout the world, and bring her to the fullness of charity, together with N. our Pope and N. our Bishop and all the clergy.\n\nRemember also our brothers and sisters who have fallen asleep in the hope of the resurrection, and all who have died in your mercy: welcome them into the light of your face. Have mercy on us all, we pray, that with the Blessed Virgin Mary, Mother of God, with blessed Joseph, her Spouse, with the blessed Apostles, and all the Saints who have pleased you throughout the ages, we may merit to be coheirs to eternal life, and may praise and glorify you through your Son, Jesus Christ.\n\nThrough him, and with him, and in him, O God, almighty Father, in the unity of the Holy Spirit, all glory and honor is yours, for ever and ever.\n℟. Amen.',
          la: 'Mémores ígitur mortis et resurrectiónis eius, tibi, Dómine, panem vitae et cálicem salútis offérimus, grátias agéntes quia nos dignos habuísti astáre coram te et tibi ministráre. Et súpplices deprecámur ut Córporis et Sánguinis Christi partícipes a Spíritu Sancto congregémur in unum.\n\nRecordáre, Dómine, Ecclésiae tuae toto orbe diffúsae, ut eam in caritáte perfícias una cum Papa nostro N. et Epíscopo nostro N. et univérso clero. Meménto étiam fratrum nostrórum, qui in spe resurrectiónis dormiérunt, omniúmque in tua miseratióne defunctórum, et eos in lumen vultus tui admítte.\n\nPer ipsum, et cum ipso, et in ipso, est tibi Deo Patri omnipoténti, in unitáte Spíritus Sancti, omnis honor et glória, per ómnia saécula saeculórum.\n℟. Amen.',
        },
      },
    ],
  },

  canon3: {
    key: 'canon3',
    title: {
      es: 'Plegaria Eucarística III',
      en: 'Eucharistic Prayer III',
      la: 'Prex Eucharistica III',
    },
    usage: {
      es: 'Recomendada para domingos, fiestas y memorias de los santos; admite cualquier Prefacio.',
      en: 'Recommended for Sundays, feasts, and memorials of saints; may be used with any Preface.',
      la: 'Aptior in Dominicis, festis et memoriis sanctorum; cum qualibet Praefatione.',
    },
    sections: [
      {
        subtitle: { es: 'Post-Sanctus y Epíclesis', en: 'Post-Sanctus & Epiclesis', la: 'Post-Sanctus et Epiclesis' },
        text: {
          es: 'Santo eres en verdad, Padre, y con razón te alaban todas tus criaturas, ya que por Jesucristo, tu Hijo, Señor nuestro, con la fuerza del Espíritu Santo, das vida y santificas todo, y congregas a tu pueblo sin cesar, para que ofrezca en tu honor un sacrificio sin mancha desde donde sale el sol hasta el ocaso.\n\nPor eso, Padre, te suplicamos que santifiques por el mismo Espíritu estos dones que hemos separado para ti, de manera que se conviertan en el Cuerpo y ✠ la Sangre de Jesucristo, Hijo tuyo y Señor nuestro, que nos mandó celebrar estos misterios.',
          en: 'You are indeed Holy, O Lord, and all you have created rightly gives you praise, for through your Son our Lord Jesus Christ, by the power and working of the Holy Spirit, you give life to all things and make them holy, and you never cease to gather a people to yourself, so that from the rising of the sun to its setting a pure sacrifice may be offered to your name.\n\nTherefore, O Lord, we humbly implore you: by the same Spirit graciously make holy these gifts we have brought to you for consecration, that they may become the Body and ✠ Blood of your Son our Lord Jesus Christ, at whose command we celebrate these mysteries.',
          la: 'Vere Sanctus es, Dómine, et mérito te laudat omnis a te cóndita creatúra, quia per Fílium tuum, Dóminum nostrum Iesum Christum, Spíritus Sancti operánte virtúte, vivíficas et sanctíficas univérsa, et pópulum tibi congregáre non désinis, ut a solis ortu usque ad occásum oblátio munda offerátur nómini tuo.\n\nSúpplices ergo te, Dómine, deprecámur, ut haec múnera, quae tibi sacránda detúlimus, eódem Spíritu sanctificáre dignéris, ut Corpus et ✠ Sanguis fiant Fílii tui Dómini nostri Iesu Christi, cuius mandáto haec mystéria celebrámus.',
        },
      },
      {
        subtitle: { es: 'Relato de la Institución y Consagración', en: 'Institution Narrative & Consecration', la: 'Narratio Institutionis et Consecratio' },
        isConsecration: true,
        text: {
          es: 'Porque él mismo, la noche en que iba a ser entregado, tomó pan, y dando gracias te bendijo, lo partió y lo dio a sus discípulos, diciendo:\n\nTOMEN Y COMAN TODOS DE ÉL,\nPORQUE ESTO ES MI CUERPO,\nQUE SERÁ ENTREGADO POR USTEDES.\n\nDel mismo modo, acabada la cena, tomó el cáliz, dando gracias te bendijo, y lo pasó a sus discípulos, diciendo:\n\nTOMEN Y BEBAN TODOS DE ÉL,\nPORQUE ÉSTE ES EL CÁLIZ DE MI SANGRE,\nSANGRE DE LA ALIANZA NUEVA Y ETERNA,\nQUE SERÁ DERRAMADA POR USTEDES\nY POR MUCHOS\nPARA EL PERDÓN DE LOS PECADOS.\nHAGAN ESTO EN CONMEMORACIÓN MÍA.',
          en: 'For on the night he was betrayed he himself took bread, and, giving you thanks, he said the blessing, broke the bread and gave it to his disciples, saying:\n\nTAKE THIS, ALL OF YOU, AND EAT OF IT,\nFOR THIS IS MY BODY,\nWHICH WILL BE GIVEN UP FOR YOU.\n\nIn a similar way, when supper was ended, he took the chalice, and, giving you thanks, he said the blessing, and gave the chalice to his disciples, saying:\n\nTAKE THIS, ALL OF YOU, AND DRINK FROM IT,\nFOR THIS IS THE CHALICE OF MY BLOOD,\nTHE BLOOD OF THE NEW AND ETERNAL COVENANT,\nWHICH WILL BE POURED OUT FOR YOU AND FOR MANY\nFOR THE FORGIVENESS OF SINS.\nDO THIS IN MEMORY OF ME.',
          la: 'Ipse enim in qua nocte tradebátur accépit panem et tibi grátias agens benedíxit, fregit, dedítque discípulis suis, dicens:\n\nACCÍPITE ET MANDUCÁTE EX HOC OMNES:\nHOC EST ENIM CORPUS MEUM,\nQUOD PRO VOBIS TRADÉTUR.\n\nSímili modo, postquam cenátum est, accípiens cálicem, et tibi grátias agens benedíxit, dedítque discípulis suis, dicens:\n\nACCÍPITE ET BÍBITE EX EO OMNES:\nHIC EST ENIM CALIX SÁNGUINIS MEI\nNOVI ET AETÉRNI TESTAMÉNTI,\nQUI PRO VOBIS ET PRO MULTIS EFFUNDÉTUR\nIN REMISSIÓNEM PECCATÓRUM.\nHOC FÁCITE IN MEAM COMMEMORATIÓNEM.',
        },
      },
      {
        subtitle: { es: 'Anámnesis, Intercesiones y Doxología', en: 'Anamnesis, Intercessions & Doxology', la: 'Anamnesis, Intercessiones et Doxologia' },
        text: {
          es: 'Así, pues, Padre, al celebrar ahora el memorial de la pasión salvadora de tu Hijo, de su admirable resurrección y ascensión al cielo, mientras esperamos su venida gloriosa, te ofrecemos, en esta acción de gracias, el sacrificio vivo y santo.\n\nDirige tu mirada sobre la ofrenda de tu Iglesia, y reconoce en ella la Víctima por cuya inmolación quisiste devolvernos tu amistad, para que, fortalecidos con el Cuerpo y la Sangre de tu Hijo y llenos de su Espíritu Santo, formemos en Cristo un solo cuerpo y un solo espíritu.\n\nQue él nos transforme en ofrenda permanente, para que gocemos de tu heredad junto con tus elegidos: con María, la Virgen Madre de Dios, su esposo san José, los apóstoles y los mártires, y todos los santos, por cuya intercesión confiamos obtener siempre tu ayuda.\n\nTe pedimos, Padre, que esta Víctima de reconciliación traiga la paz y la salvación al mundo entero. Confirma en la fe y en la caridad a tu Iglesia, peregrina en la tierra: a tu servidor, el Papa N., a nuestro Obispo N., al orden episcopal, a los presbíteros y diáconos, y a todo el pueblo redimido por ti.\n\nA nuestros hermanos difuntos y a cuantos murieron en tu amistad recíbelos en tu reino, donde esperamos gozar todos juntos de la plenitud eterna de tu gloria, por Cristo, Señor nuestro, por quien concedes al mundo todos los bienes.\n\nPor Cristo, con él y en él, a ti, Dios Padre omnipotente, en la unidad del Espíritu Santo, todo honor y toda gloria por los siglos de los siglos.\n℟. Amén.',
          en: 'Therefore, O Lord, as we celebrate the memorial of the saving Passion of your Son, his wondrous Resurrection and Ascension into heaven, and as we look forward to his second coming, we offer you in thanksgiving this holy and living sacrifice.\n\nLook, we pray, upon the oblation of your Church and, recognizing the sacrificial Victim by whose death you willed to reconcile us to yourself, grant that we, who are nourished by the Body and Blood of your Son and filled with his Holy Spirit, may become one body, one spirit in Christ.\n\nMay he make of us an eternal offering to you, so that we may obtain an inheritance with your elect, especially with the most Blessed Virgin Mary, Mother of God, with blessed Joseph, her Spouse, with your blessed Apostles and glorious Martyrs and with all the Saints, on whose constant intercession in your presence we rely for unfailing help.\n\nMay this Sacrifice of our reconciliation, we pray, O Lord, advance the peace and salvation of all the world. Be pleased to confirm in faith and charity your pilgrim Church on earth, with your servant N. our Pope and N. our Bishop, the Order of Bishops, all the clergy, and the entire people you have gained for your own.\n\nThrough him, and with him, and in him, O God, almighty Father, in the unity of the Holy Spirit, all glory and honor is yours, for ever and ever.\n℟. Amen.',
          la: 'Mémores ígitur, Dómine, eiúsdem Fílii tui salutíferae passiónis necnon mirábilis resurrectiónis et ascensiónis in caelum, sed et praestolántes álterum eius advéntum, offérimus tibi, grátias referéntes, hoc sacrifícium vivum et sanctum.\n\nRéspice, quaésumus, in oblatiónem Ecclésiae tuae et, agnóscens Hóstiam, cuius voluísti immolatióne placári, concéde, ut qui Córpore et Sánguine Fílii tui refícimur, Spíritu eius Sancto repléti, unum corpus et unus spíritus inveniámur in Christo.\n\nPer ipsum, et cum ipso, et in ipso, est tibi Deo Patri omnipoténti, in unitáte Spíritus Sancti, omnis honor et glória, per ómnia saécula saeculórum.\n℟. Amen.',
        },
      },
    ],
  },

  canon4: {
    key: 'canon4',
    title: {
      es: 'Plegaria Eucarística IV',
      en: 'Eucharistic Prayer IV',
      la: 'Prex Eucharistica IV',
    },
    usage: {
      es: 'Tiene Prefacio invariable y síntesis completa de la Historia de la Salvación (Tiempo Ordinario sin Prefacio propio).',
      en: 'Has an invariable Preface summarizing Salvation History; used in Ordinary Time when no proper Preface is prescribed.',
      la: 'Habet Praefationem invariabilem; adhibetur in Tempore per annum.',
    },
    sections: [
      {
        subtitle: { es: 'Alabanza por la Historia de la Salvación y Epíclesis', en: 'Salvation History & Epiclesis', la: 'Historia Salutis et Epiclesis' },
        text: {
          es: 'Te alabamos, Padre santo, porque eres grande y porque hiciste todas las cosas con sabiduría y amor. A imagen tuya creaste al hombre y le encomendaste el universo entero, para que, sirviéndote sólo a ti, su Creador, dominara todo lo creado. Y cuando por desobediencia perdió tu amistad, no lo abandonaste al poder de la muerte, sino que, compadecido, tendiste la mano a todos, para que te encuentre el que te busca.\n\nY tanto amaste al mundo, Padre santo, que, al cumplirse la plenitud de los tiempos, nos enviaste como salvador a tu único Hijo. El cual se encarnó por obra del Espíritu Santo, nació de María, la Virgen, y así compartió en todo nuestra condición humana menos en el pecado.\n\nPor eso, Señor, te rogamos que este mismo Espíritu santifique estas ofrendas, para que se conviertan en el Cuerpo y ✠ la Sangre de Jesucristo, nuestro Señor, y así celebremos el gran misterio que nos dejó como alianza eterna.',
          en: 'We give you praise, Father most holy, for you are great and you have fashioned all your works in wisdom and in love. You formed man in your own image and entrusted the whole world to his care, so that in serving you alone, the Creator, he might have dominion over all creatures. And when through disobedience he had lost your friendship, you did not abandon him to the domain of death.\n\nAnd you so loved the world, Father most holy, that in the fullness of time you sent your Only Begotten Son to be our Savior. Made incarnate by the Holy Spirit and born of the Virgin Mary, he shared our human nature in all things but sin.\n\nTherefore, O Lord, we pray: may this same Holy Spirit graciously sanctify these offerings, that they may become the Body and ✠ Blood of our Lord Jesus Christ for the celebration of this great mystery, which he himself left us as an eternal covenant.',
          la: 'Confitémur tibi, Pater sancte, quia magnus es et ómnia ópera tua in sapiéntia et caritáte fecísti. Hóminem ad tuam imáginem condidísti, eíque commisísti mundi curam univérsi, ut, tibi soli Creatóri sérviens, creatúris ómnibus imperáret.\n\nEt sic mundum, Pater sancte, dilexísti, ut, compléta plenitúdine témporum, Unigénitum tuum nobis mítteres Salvatórem.\n\nQuaésumus ígitur, Dómine, ut idem Spíritus Sanctus haec múnera sanctificáre dignétur, ut Corpus et ✠ Sanguis fiant Dómini nostri Iesu Christi ad hoc magnum mystérium celebrándum, quod ipse nobis relíquit in foedus aetérnum.',
        },
      },
      {
        subtitle: { es: 'Relato de la Institución y Consagración', en: 'Institution Narrative & Consecration', la: 'Narratio Institutionis et Consecratio' },
        isConsecration: true,
        text: {
          es: 'Porque él mismo, llegada la hora en que había de ser glorificado por ti, Padre santo, habiendo amado a los suyos que estaban en el mundo, los amó hasta el extremo. Y, mientras cenaba con sus discípulos, tomó pan, te bendijo, lo partió y se lo dio, diciendo:\n\nTOMEN Y COMAN TODOS DE ÉL,\nPORQUE ESTO ES MI CUERPO,\nQUE SERÁ ENTREGADO POR USTEDES.\n\nDel mismo modo, tomó el cáliz lleno del fruto de la vid, te dio gracias y lo pasó a sus discípulos, diciendo:\n\nTOMEN Y BEBAN TODOS DE ÉL,\nPORQUE ÉSTE ES EL CÁLIZ DE MI SANGRE,\nSANGRE DE LA ALIANZA NUEVA Y ETERNA,\nQUE SERÁ DERRAMADA POR USTEDES\nY POR MUCHOS\nPARA EL PERDÓN DE LOS PECADOS.\nHAGAN ESTO EN CONMEMORACIÓN MÍA.',
          en: 'For when the hour had come for him to be glorified by you, Father most holy, having loved his own who were in the world, he loved them to the end: and while they were at supper, he took bread, blessed and broke it, and gave it to his disciples, saying:\n\nTAKE THIS, ALL OF YOU, AND EAT OF IT,\nFOR THIS IS MY BODY,\nWHICH WILL BE GIVEN UP FOR YOU.\n\nIn a similar way, taking the chalice filled with the fruit of the vine, he gave thanks, and gave the chalice to his disciples, saying:\n\nTAKE THIS, ALL OF YOU, AND DRINK FROM IT,\nFOR THIS IS THE CHALICE OF MY BLOOD,\nTHE BLOOD OF THE NEW AND ETERNAL COVENANT,\nWHICH WILL BE POURED OUT FOR YOU AND FOR MANY\nFOR THE FORGIVENESS OF SINS.\nDO THIS IN MEMORY OF ME.',
          la: 'Ipse enim, cum hora venísset ut glorificarétur a te, Pater sancte, ac dilexísset suos qui erant in mundo, in finem diléxit eos: et cenantíbus illis accépit panem, benedíxit ac fregit, dedítque discípulis suis, dicens:\n\nACCÍPITE ET MANDUCÁTE EX HOC OMNES:\nHOC EST ENIM CORPUS MEUM,\nQUOD PRO VOBIS TRADÉTUR.\n\nSímili modo, accípiens cálicem ex genímine vitis replétum, grátias egit, dedítque discípulis suis, dicens:\n\nACCÍPITE ET BÍBITE EX EO OMNES:\nHIC EST ENIM CALIX SÁNGUINIS MEI\nNOVI ET AETÉRNI TESTAMÉNTI,\nQUI PRO VOBIS ET PRO MULTIS EFFUNDÉTUR\nIN REMISSIÓNEM PECCATÓRUM.\nHOC FÁCITE IN MEAM COMMEMORATIÓNEM.',
        },
      },
      {
        subtitle: { es: 'Anámnesis, Intercesiones y Doxología', en: 'Anamnesis, Intercessions & Doxology', la: 'Anamnesis, Intercessiones et Doxologia' },
        text: {
          es: 'Por eso, Señor, nosotros, al celebrar ahora el memorial de nuestra redención, recordamos la muerte de Cristo y su descenso al lugar de los muertos, proclamamos su resurrección y ascensión a tu derecha; y, mientras esperamos su venida gloriosa, te ofrecemos su Cuerpo y su Sangre, sacrificio agradable a ti y salvación para todo el mundo.\n\nAhora, Señor, acuérdate de todos aquellos por quienes te ofrecemos este sacrificio: de tu servidor el Papa N., de nuestro Obispo N., del orden episcopal y de los presbíteros y diáconos, de los oferentes y de los aquí reunidos, de todo tu pueblo santo y de aquellos que te buscan con sincero corazón.\n\nAcuérdate también de los que murieron en la paz de Cristo y de todos los difuntos, cuya fe sólo tú conociste. Padre de bondad, que todos tus hijos nos reunamos en la heredad de tu reino, con María, la Virgen Madre de Dios, con su esposo san José, con los apóstoles y los santos; y allí, junto con toda la creación libre ya del pecado y de la muerte, te glorifiquemos por Cristo, Señor nuestro, por quien concedes al mundo todos los bienes.\n\nPor Cristo, con él y en él, a ti, Dios Padre omnipotente, en la unidad del Espíritu Santo, todo honor y toda gloria por los siglos de los siglos.\n℟. Amén.',
          en: 'Therefore, O Lord, as we now celebrate the memorial of our redemption, we remember Christ’s Death and his descent to the realm of the dead, we proclaim his Resurrection and his Ascension to your right hand, and, as we await his coming in glory, we offer you his Body and Blood, the sacrifice acceptable to you which brings salvation to the whole world.\n\nTherefore, Lord, remember now all for whom we offer this sacrifice: especially your servant N. our Pope, N. our Bishop, and the whole Order of Bishops, all the clergy, those who take part in this offering, those gathered here before you, your entire people, and all who seek you with a sincere heart.\n\nRemember also those who have died in the peace of your Christ and all the dead, whose faith you alone have known. To all of us, your children, grant, O merciful Father, that we may enter into a heavenly inheritance with the Blessed Virgin Mary, Mother of God, with blessed Joseph, her Spouse, and with your Apostles and Saints in your kingdom.\n\nThrough him, and with him, and in him, O God, almighty Father, in the unity of the Holy Spirit, all glory and honor is yours, for ever and ever.\n℟. Amen.',
          la: 'Unde et nos, Dómine, redemptiónis nostrae memoriále nunc celebrántes, mortem Christi eiúsque descénsum ad ínferos recólimus, eius resurrectiónem et ascensiónem ad tuam déxteram profitémur, et, exspectántes ipsíus advéntum in glória, offérimus tibi eius Corpus et Sánguinem, sacrifícium tibi acceptábile et toti mundo salutáre.\n\nNunc ergo, Dómine, ómnium recordáre, pro quibus tibi hanc oblatiónem offérimus: in primis fámuli tui, Papae nostri N., Epíscopi nostri N., et Episcopórum órdinis univérsi, sed et omnis cleri, et offeréntium, et circumstántium, et cuncti pópuli tui, et ómnium, qui te quaerunt corde sincéro.\n\nPer ipsum, et cum ipso, et in ipso, est tibi Deo Patri omnipoténti, in unitáte Spíritus Sancti, omnis honor et glória, per ómnia saécula saeculórum.\n℟. Amen.',
        },
      },
    ],
  },
};
