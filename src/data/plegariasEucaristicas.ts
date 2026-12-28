export type CanonKey =
  | 'canon1'
  | 'canon2'
  | 'canon3'
  | 'canon4'
  | 'reconciliacion1'
  | 'reconciliacion2'
  | 'diversas1'
  | 'diversas2'
  | 'diversas3'
  | 'diversas4';

export interface CanonSelectorItem {
  key: CanonKey;
  roman: string;
  tooltipEs: string;
  tooltipEn: string;
}

export const CANON_SELECTOR_LIST: CanonSelectorItem[] = [
  { key: 'canon1', roman: 'I', tooltipEs: 'Plegaria Eucarística I · Canon Romano', tooltipEn: 'Eucharistic Prayer I · Roman Canon' },
  { key: 'canon2', roman: 'II', tooltipEs: 'Plegaria Eucarística II', tooltipEn: 'Eucharistic Prayer II' },
  { key: 'canon3', roman: 'III', tooltipEs: 'Plegaria Eucarística III', tooltipEn: 'Eucharistic Prayer III' },
  { key: 'canon4', roman: 'IV', tooltipEs: 'Plegaria Eucarística IV', tooltipEn: 'Eucharistic Prayer IV' },
  { key: 'reconciliacion1', roman: 'R-I', tooltipEs: 'Plegaria de la Reconciliación I', tooltipEn: 'Reconciliation I' },
  { key: 'reconciliacion2', roman: 'R-II', tooltipEs: 'Plegaria de la Reconciliación II', tooltipEn: 'Reconciliation II' },
  { key: 'diversas1', roman: 'V-A', tooltipEs: 'Diversas Necesidades I · La Iglesia en camino hacia la unidad', tooltipEn: 'Various Needs I · The Church on the Path to Unity' },
  { key: 'diversas2', roman: 'V-B', tooltipEs: 'Diversas Necesidades II · Dios guía a su Iglesia', tooltipEn: 'Various Needs II · God Guides His Church' },
  { key: 'diversas3', roman: 'V-C', tooltipEs: 'Diversas Necesidades III · Jesús, camino hacia el Padre', tooltipEn: 'Various Needs III · Jesus, the Way to the Father' },
  { key: 'diversas4', roman: 'V-D', tooltipEs: 'Diversas Necesidades IV · Jesús, que pasó haciendo el bien', tooltipEn: 'Various Needs IV · Jesus, Who Went About Doing Good' },
];

export type PrayerBlockKind =
  | 'rubric'
  | 'priest'
  | 'consecration'
  | 'acclamation'
  | 'doxology'
  | 'communicantes';

export interface PrayerBlock {
  kind: PrayerBlockKind;
  es: string;
  en: string;
  la: string;
}

export interface EucharisticPrayerData {
  key: CanonKey;
  shortLabel: { es: string; en: string; la: string };
  title: { es: string; en: string; la: string };
  usage: { es: string; en: string; la: string };
  blocks: PrayerBlock[];
}

const CONSECRATION_BREAD_RUBRIC: PrayerBlock = {
  kind: 'rubric',
  es: 'Toma el pan y, sosteniéndolo un poco elevado sobre el altar, prosigue:',
  en: 'He takes the bread and, holding it slightly raised above the altar, continues:',
  la: 'Accipit panem eumque aliquantulum elevatum super altare tenens, prosequitur:',
};

const CONSECRATION_BREAD_WORDS: PrayerBlock = {
  kind: 'consecration',
  es: 'TOMEN Y COMAN TODOS DE ÉL,\nPORQUE ESTO ES MI CUERPO,\nQUE SERÁ ENTREGADO POR USTEDES.',
  en: 'TAKE THIS, ALL OF YOU, AND EAT OF IT,\nFOR THIS IS MY BODY,\nWHICH WILL BE GIVEN UP FOR YOU.',
  la: 'ACCÍPITE ET MANDUCÁTE EX HOC OMNES:\nHOC EST ENIM CORPUS MEUM,\nQUOD PRO VOBIS TRADÉTUR.',
};

const CONSECRATION_BREAD_GENUFLECT: PrayerBlock = {
  kind: 'rubric',
  es: 'Muestra el pan consagrado al pueblo, lo deposita luego sobre la patena y lo adora haciendo genuflexión.',
  en: 'He shows the consecrated host to the people, places it again on the paten, and genuflects in adoration.',
  la: 'Hostiam consecratam ostendit populo, reponit super patenam, et genuflexus adorat.',
};

const CONSECRATION_CHALICE_RUBRIC: PrayerBlock = {
  kind: 'rubric',
  es: 'Toma el cáliz y, sosteniéndolo un poco elevado sobre el altar, prosigue:',
  en: 'He takes the chalice and, holding it slightly raised above the altar, continues:',
  la: 'Accipit calicem eumque aliquantulum elevatum super altare tenens, prosequitur:',
};

const CONSECRATION_CHALICE_WORDS: PrayerBlock = {
  kind: 'consecration',
  es: 'TOMEN Y BEBAN TODOS DE ÉL,\nPORQUE ÉSTE ES EL CÁLIZ DE MI SANGRE,\nSANGRE DE LA ALIANZA NUEVA Y ETERNA,\nQUE SERÁ DERRAMADA POR USTEDES\nY POR MUCHOS\nPARA EL PERDÓN DE LOS PECADOS.\nHAGAN ESTO EN CONMEMORACIÓN MÍA.',
  en: 'TAKE THIS, ALL OF YOU, AND DRINK FROM IT,\nFOR THIS IS THE CHALICE OF MY BLOOD,\nTHE BLOOD OF THE NEW AND ETERNAL COVENANT,\nWHICH WILL BE POURED OUT FOR YOU AND FOR MANY\nFOR THE FORGIVENESS OF SINS.\nDO THIS IN MEMORY OF ME.',
  la: 'ACCÍPITE ET BÍBITE EX EO OMNES:\nHIC EST ENIM CALIX SÁNGUINIS MEI\nNOVI ET AETÉRNI TESTAMÉNTI,\nQUI PRO VOBIS ET PRO MULTIS EFFUNDÉTUR\nIN REMISSIÓNEM PECCATÓRUM.\nHOC FÁCITE IN MEAM COMMEMORATIÓNEM.',
};

const CONSECRATION_CHALICE_GENUFLECT: PrayerBlock = {
  kind: 'rubric',
  es: 'Muestra el cáliz al pueblo, lo deposita luego sobre el corporal y lo adora haciendo genuflexión. Después dice:',
  en: 'He shows the chalice to the people, places it on the corporal, and genuflects in adoration. Then he says:',
  la: 'Calicem ostendit populo, deponit super corporale, et genuflexus adorat. Deinde dicit:',
};

const MEMORIAL_ACCLAMATION: PrayerBlock = {
  kind: 'acclamation',
  es: 'Éste es el Sacramento de nuestra fe.||Anunciamos tu muerte,\nproclamamos tu resurrección.\n¡Ven, Señor Jesús!',
  en: 'The mystery of faith.||We proclaim your Death, O Lord,\nand profess your Resurrection\nuntil you come again.',
  la: 'Mystérium fídei.||Mortem tuam annuntiámus, Dómine,\net tuam resurrectiónem confitémur,\ndonec vénias.',
};

const DOXOLOGY_RUBRIC: PrayerBlock = {
  kind: 'rubric',
  es: 'Toma la patena con el pan consagrado y el cáliz y, sosteniéndolos elevados, dice:',
  en: 'He takes the chalice and the paten with the host and, raising both, he says:',
  la: 'Accipit patenam cum hostia et calicem, et utrumque elevans, dicit:',
};

const DOXOLOGY_WORDS: PrayerBlock = {
  kind: 'doxology',
  es: 'Por Cristo, con él y en él,\na ti, Dios Padre omnipotente,\nen la unidad del Espíritu Santo,\ntodo honor y toda gloria\npor los siglos de los siglos.||Amén.',
  en: 'Through him, and with him, and in him,\nO God, almighty Father,\nin the unity of the Holy Spirit,\nall glory and honor is yours,\nfor ever and ever.||Amen.',
  la: 'Per ipsum, et cum ipso, et in ipso,\nest tibi Deo Patri omnipoténti,\nin unitáte Spíritus Sancti,\nomnis honor et glória,\nper ómnia saécula saeculórum.||Amen.',
};

export const PLEGARIA_EUCARISTICA_DATA: Record<CanonKey, EucharisticPrayerData> = {
  canon1: {
    key: 'canon1',
    shortLabel: { es: 'Plegaria I (Canon)', en: 'Eucharistic Prayer I', la: 'Canon Romanus' },
    title: {
      es: 'Plegaria Eucarística I · Canon Romano',
      en: 'Eucharistic Prayer I · The Roman Canon',
      la: 'Prex Eucharistica I · Canon Romanus',
    },
    usage: {
      es: 'Propia de domingos, solemnidades y octavas con «Reunidos en comunión» propio.',
      en: 'Especially suited for Sundays, Solemnities, and octaves with a proper Communicantes.',
      la: 'Praesertim in Dominicis, sollemnitatibus et octavis cum proprio Communicantes.',
    },
    blocks: [
      {
        kind: 'rubric',
        es: 'El sacerdote, con las manos extendidas, dice:',
        en: 'The Priest, with hands extended, says:',
        la: 'Sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Padre misericordioso, te pedimos humildemente por Jesucristo, tu Hijo, nuestro Señor,',
        en: 'To you, therefore, most merciful Father, we make humble prayer and petition through Jesus Christ, your Son, our Lord:',
        la: 'Te ígitur, clementíssime Pater, per Iesum Christum, Fílium tuum, Dóminum nostrum, súpplices rogámus ac pétimus,',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y traza una sola vez el signo de la cruz sobre el pan y el cáliz juntamente, diciendo:',
        en: 'He joins his hands and makes the Sign of the Cross once over the bread and chalice together, saying:',
        la: 'Iungit manus et signat semel super panem et calicem simul, dicens:',
      },
      {
        kind: 'priest',
        es: 'que aceptes y bendigas ✠ estos dones, este sacrificio santo y puro que te ofrecemos, ante todo, por tu Iglesia santa y católica, para que le concedas la paz, la protejas, la congregues en la unidad y la gobiernes en el mundo entero, con tu servidor el Papa N., con nuestro Obispo N., y todos los demás Obispos que, fieles a la verdad, promueven la fe católica y apostólica.',
        en: 'that you accept and bless ✠ these gifts, these offerings, these holy and unblemished sacrifices, which we offer you firstly for your holy catholic Church. Be pleased to grant her peace, to guard, unite and govern her throughout the whole world, together with your servant N. our Pope and N. our Bishop, and all those who, holding to the truth, hand on the catholic and apostolic faith.',
        la: 'uti accépta hábeas et benedícas ✠ haec dona, haec múnera, haec sancta sacrifícia illibáta, in primis, quae tibi offérimus pro Ecclésia tua sancta cathólica: quam pacificáre, custodíre, adunáre et régere dignéris toto orbe terrárum: una cum fámulo tuo Papa nostro N. et Antístite nostro N. et ómnibus orthodóxis atque cathólicae et apostólicae fídei cultóribus.',
      },
      {
        kind: 'rubric',
        es: 'Conmemoración de los vivos. Junta las manos y ora unos momentos por quienes desea encomendar; luego, con las manos extendidas, prosigue:',
        en: 'Commemoration of the Living. He joins his hands and prays briefly for those for whom he intends to pray; then, with hands extended, he continues:',
        la: 'Commemoratio pro vivis. Iungit manus, orat aliquantulum pro quibus orare intendit; deinde, manibus extensis, prosequitur:',
      },
      {
        kind: 'priest',
        es: 'Acuérdate, Señor, de tus hijos N. y N. y de todos los aquí reunidos, cuya fe y entrega bien conoces; por ellos y todos los suyos, por el perdón de sus pecados y la salvación que esperan, te ofrecemos, y ellos mismos te ofrecen, este sacrificio de alabanza, a ti, eterno Dios, vivo y verdadero.',
        en: 'Remember, Lord, your servants N. and N. and all gathered here, whose faith and devotion are known to you. For them, we offer you this sacrifice of praise or they offer it for themselves and all who are dear to them: for the redemption of their souls, in hope of health and well-being, and paying their homage to you, the eternal God, living and true.',
        la: 'Meménto, Dómine, famulórum famularúmque tuárum N. et N. et ómnium circumstántium, quorum tibi fides cógnita est et nota devótio, pro quibus tibi offérimus: vel qui tibi ófferunt hoc sacrifícium laudis, pro se suísque ómnibus.',
      },
      {
        kind: 'communicantes',
        es: 'Reunidos en comunión con toda la Iglesia, veneramos la memoria, ante todo, de la gloriosa siempre Virgen María, Madre de Jesucristo, nuestro Dios y Señor; la de su esposo, san José; la de los santos apóstoles y mártires Pedro y Pablo, Andrés, Santiago y Juan, Tomás, Santiago, Felipe, Bartolomé, Mateo, Simón y Tadeo; Lino, Cleto, Clemente, Sixto, Cornelio, Cipriano, Lorenzo, Crisógono, Juan y Pablo, Cosme y Damián, y la de todos los santos; por sus méritos y oraciones concédenos en todo tu protección.',
        en: 'In communion with those whose memory we venerate, especially the glorious ever-Virgin Mary, Mother of our God and Lord, Jesus Christ, and blessed Joseph, her Spouse, your blessed Apostles and Martyrs, Peter and Paul, Andrew, James, John, Thomas, James, Philip, Bartholomew, Matthew, Simon and Jude; Linus, Cletus, Clement, Sixtus, Cornelius, Cyprian, Lawrence, Chrysogonus, John and Paul, Cosmas and Damian, and all your Saints; we ask that through their merits and prayers, in all things we may be defended by your protecting help.',
        la: 'Communicántes, et memóriam venerántes, in primis gloriósae semper Vírginis Maríae, Genetrícis Dei et Dómini nostri Iesu Christi: sed et beáti Ioseph, eiúsdem Vírginis Sponsi, et beatórum Apostolórum ac Mártyrum tuórum, Petri et Pauli, Andréae... et ómnium Sanctórum tuórum.',
      },
      {
        kind: 'rubric',
        es: 'Con las manos extendidas sobre las ofrendas, dice:',
        en: 'Holding his hands extended over the offerings, he says:',
        la: 'Manibus super oblata extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Acepta, Señor, en tu bondad, esta ofrenda de tus siervos y de toda tu familia santa; ordena en tu paz nuestros días, líbranos de la condenación eterna y cuéntanos entre tus elegidos.\n\nBendice y santifica, oh Padre, esta ofrenda, haciéndola perfecta, espiritual y digna de ti, de manera que sea para nosotros Cuerpo y Sangre de tu Hijo amado, Jesucristo, nuestro Señor.',
        en: 'Therefore, Lord, we pray: graciously accept this oblation of our service, that of your whole family; order our days in your peace, and command that we be delivered from eternal damnation and counted among the flock of those you have chosen.\n\nBe pleased, O God, we pray, to bless, acknowledge, and approve this offering in every respect; make it spiritual and acceptable, so that it may become for us the Body and Blood of your most beloved Son, our Lord Jesus Christ.',
        la: 'Hanc ígitur oblatiónem servitútis nostrae, sed et cunctae famíliae tuae, quaésumus, Dómine, ut placátus accípias: diésque nostros in tua pace dispónas, atque ab aetérna damnatióne nos éripi et in electórum tuórum iúbeas grege numerári.\n\nQuam oblatiónem tu, Deus, in ómnibus, quaésumus, benedíctam, adscríptam, ratam, rationábilem, acceptabilémque fácere dignéris: ut nobis Corpus et Sanguis fiat dilectíssimi Fílii tui, Dómini nostri Iesu Christi.',
      },
      {
        kind: 'priest',
        es: 'El cual, la víspera de su Pasión,',
        en: 'On the day before he was to suffer,',
        la: 'Qui, prídie quam paterétur,',
      },
      CONSECRATION_BREAD_RUBRIC,
      {
        kind: 'priest',
        es: 'tomó pan en sus santas y venerables manos, y, elevando los ojos al cielo, hacia ti, Dios, Padre suyo todopoderoso, dando gracias te bendijo, lo partió, y lo dio a sus discípulos, diciendo:',
        en: 'he took bread in his holy and venerable hands, and with eyes raised to heaven to you, O God, his almighty Father, giving you thanks, he said the blessing, broke the bread and gave it to his disciples, saying:',
        la: 'accépit panem in sanctas ac venerábiles manus suas, et elevátis óculis in caelum ad te Deum Patrem suum omnipoténtem, tibi grátias agens benedíxit, fregit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_BREAD_WORDS,
      CONSECRATION_BREAD_GENUFLECT,
      {
        kind: 'priest',
        es: 'Del mismo modo, acabada la cena,',
        en: 'In a similar way, when supper was ended,',
        la: 'Símili modo, postquam cenátum est,',
      },
      CONSECRATION_CHALICE_RUBRIC,
      {
        kind: 'priest',
        es: 'tomó este cáliz glorioso en sus santas y venerables manos, dando gracias te bendijo, y lo dio a sus discípulos, diciendo:',
        en: 'he took this precious chalice in his holy and venerable hands, and once more giving you thanks, he said the blessing and gave the chalice to his disciples, saying:',
        la: 'accípiens et hunc praeclárum cálicem in sanctas ac venerábiles manus suas, item tibi grátias agens benedíxit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_CHALICE_WORDS,
      CONSECRATION_CHALICE_GENUFLECT,
      MEMORIAL_ACCLAMATION,
      {
        kind: 'rubric',
        es: 'Después, el sacerdote, con las manos extendidas, dice:',
        en: 'Then the Priest, with hands extended, says:',
        la: 'Deinde sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Por eso, Padre, nosotros, tus siervos, y todo tu pueblo santo, al celebrar este memorial de la muerte gloriosa de Jesucristo, tu Hijo, nuestro Señor; de su santa resurrección del lugar de los muertos y de su admirable ascensión a los cielos, te ofrecemos, Dios de gloria y majestad, de los mismos bienes que nos has dado, el sacrificio puro, inmaculado y santo: pan de vida eterna y cáliz de eterna salvación.\n\nMira con ojos de bondad esta ofrenda y acéptala, como aceptaste los dones del justo Abel, el sacrificio de Abraham, nuestro padre en la fe, y la oblación pura de tu sumo sacerdote Melquisedec.',
        en: 'Therefore, O Lord, as we celebrate the memorial of the blessed Passion, the Resurrection from the dead, and the glorious Ascension into heaven of Christ, your Son, our Lord, we, your servants and your holy people, offer to your glorious majesty from the gifts that you have given us, this pure victim, this holy victim, this spotless victim, the holy Bread of eternal life and the Chalice of everlasting salvation.\n\nBe pleased to look upon these offerings with a serene and kindly countenance, and to accept them, as once you were pleased to accept the gifts of your servant Abel the just, the sacrifice of Abraham, our father in faith, and the offering of your high priest Melchizedek, a holy sacrifice, a spotless victim.',
        la: 'Unde et mémores, Dómine, nos servi tui, sed et plebs tua sancta, eiúsdem Christi, Fílii tui, Dómini nostri, tam beátae passiónis, necnon et ab ínferis resurrectiónis, sed et in caelos gloriósae ascensiónis: offérimus praeclárae maiestáti tuae de tuis donis ac datis hóstiam puram, hóstiam sanctam, hóstiam immaculátam, Panem sanctum vitae aetérnae et Cálicem salútis perpétuae.',
      },
      {
        kind: 'rubric',
        es: 'Inclinado, con las manos juntas, dice:',
        en: 'Bowing, with hands joined, he says:',
        la: 'Inclinatus, iunctis manibus, dicit:',
      },
      {
        kind: 'priest',
        es: 'Te pedimos humildemente, Dios todopoderoso, que esta ofrenda sea llevada a tu presencia, hasta el altar del cielo, por manos de tu Ángel, para que cuantos recibimos el Cuerpo y la Sangre de tu Hijo, al participar aquí de este altar, seamos colmados de gracia y bendición.',
        en: 'In humble prayer we ask you, almighty God: command that these gifts be borne by the hands of your holy Angel to your altar on high in the sight of your divine majesty, so that all of us, who through this participation at the altar receive the most holy Body and Blood of your Son, may be filled with every grace and heavenly blessing.',
        la: 'Súpplices te rogámus, omnípotens Deus: iube haec perférri per manus sancti Ángeli tui in sublíme altáre tuum, in conspéctu divínae maiestátis tuae; ut, quotquot ex hac altáris participatióne sacrosánctum Fílii tui Corpus et Sánguinem sumpsérimus, omni benedictióne caelésti et grátia repleámur.',
      },
      {
        kind: 'rubric',
        es: 'Conmemoración de los difuntos. Con las manos extendidas, dice:',
        en: 'Commemoration of the Dead. With hands extended, he says:',
        la: 'Commemoratio pro defunctis. Manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Acuérdate también, Señor, de tus hijos N. y N., que nos han precedido con el signo de la fe y duermen ya el sueño de la paz. A ellos, Señor, y a cuantos descansan en Cristo, concédeles el lugar del consuelo, de la luz y de la paz.\n\nY a nosotros, pecadores, siervos tuyos, que confiamos en tu infinita misericordia, admítenos en la asamblea de los santos apóstoles y mártires Juan el Bautista, Esteban, Matías y Bernabé... y de todos los santos; y acéptanos en su compañía, no por nuestros méritos, sino conforme a tu bondad. Por Cristo, Señor nuestro, por quien sigues creando todos los bienes, los santificas, los llenas de vida, los bendices y los repartes entre nosotros.',
        en: 'Remember also, Lord, your servants N. and N., who have gone before us with the sign of faith and rest in the sleep of peace. Grant them, O Lord, we pray, and all who sleep in Christ, a place of refreshment, light and peace.\n\nTo us, also, your servants, who, though sinners, hope in your abundant mercies, graciously grant some share and fellowship with your holy Apostles and Martyrs: with John the Baptist, Stephen, Matthias, Barnabas... and all your Saints; admit us, we beseech you, into their company, not weighing our merits, but granting us your pardon, through Christ our Lord. Through whom you continue to make all these good things, O Lord; you sanctify them, fill them with life, bless them, and bestow them upon us.',
        la: 'Meménto étiam, Dómine, famulórum famularúmque tuárum N. et N., qui nos praecessérunt cum signo fídei, et dórmiunt in somno pacis. Ipsis, Dómine, et ómnibus in Christo quiescéntibus, locum refrigérii, lucis et pacis, ut indúlgeas, deprecámur.',
      },
      DOXOLOGY_RUBRIC,
      DOXOLOGY_WORDS,
    ],
  },

  canon2: {
    key: 'canon2',
    shortLabel: { es: 'Plegaria II', en: 'Eucharistic Prayer II', la: 'Prex II' },
    title: {
      es: 'Plegaria Eucarística II',
      en: 'Eucharistic Prayer II',
      la: 'Prex Eucharistica II',
    },
    usage: {
      es: 'Recomendada para los días entre semana (ferias) y celebraciones sencillas.',
      en: 'Especially suited for weekdays and simpler celebrations.',
      la: 'Praesertim in feriis et in peculioribus adiunctis.',
    },
    blocks: [
      {
        kind: 'rubric',
        es: 'El sacerdote, con las manos extendidas, dice:',
        en: 'The Priest, with hands extended, says:',
        la: 'Sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Santo eres en verdad, Señor, fuente de toda santidad;',
        en: 'You are indeed Holy, O Lord, the fount of all holiness.',
        la: 'Vere Sanctus es, Dómine, fons omnis sanctitátis.',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y, manteniéndolas extendidas sobre las ofrendas, dice:',
        en: 'He joins his hands and, holding them extended over the offerings, says:',
        la: 'Iungit manus, easque super oblata extendens, dicit:',
      },
      {
        kind: 'priest',
        es: 'por eso te pedimos que santifiques estos dones con la efusión de tu Espíritu,',
        en: 'Make holy, therefore, these gifts, we pray, by sending down your Spirit upon them like the dewfall,',
        la: 'Haec ergo dona, quaésumus, Spíritus tui rore sanctífica,',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y traza el signo de la cruz sobre el pan y el cáliz juntamente, diciendo:',
        en: 'He joins his hands and makes the Sign of the Cross once over the bread and the chalice together, saying:',
        la: 'Iungit manus et signat semel super panem et calicem simul, dicens:',
      },
      {
        kind: 'priest',
        es: 'de manera que se conviertan para nosotros en el Cuerpo y ✠ la Sangre de Jesucristo, nuestro Señor.',
        en: 'so that they may become for us the Body and ✠ Blood of our Lord Jesus Christ.',
        la: 'ut nobis Corpus et ✠ Sanguis fiant Dómini nostri Iesu Christi.',
      },
      {
        kind: 'priest',
        es: 'El cual, cuando iba a ser entregado a su Pasión, voluntariamente aceptada,',
        en: 'At the time he was betrayed and entered willingly into his Passion,',
        la: 'Qui cum Passióni voluntárie traderétur,',
      },
      CONSECRATION_BREAD_RUBRIC,
      {
        kind: 'priest',
        es: 'tomó pan, dándote gracias, lo partió y lo dio a sus discípulos, diciendo:',
        en: 'he took bread and, giving thanks, broke it, and gave it to his disciples, saying:',
        la: 'accépit panem et grátias agens fregit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_BREAD_WORDS,
      CONSECRATION_BREAD_GENUFLECT,
      {
        kind: 'priest',
        es: 'Del mismo modo, acabada la cena,',
        en: 'In a similar way, when supper was ended,',
        la: 'Símili modo, postquam cenátum est,',
      },
      CONSECRATION_CHALICE_RUBRIC,
      {
        kind: 'priest',
        es: 'tomó el cáliz, y, dándote gracias de nuevo, lo pasó a sus discípulos, diciendo:',
        en: 'he took the chalice and, once more giving thanks, he gave it to his disciples, saying:',
        la: 'accípiens et cálicem, íterum grátias agens dedit discípulis suis, dicens:',
      },
      CONSECRATION_CHALICE_WORDS,
      CONSECRATION_CHALICE_GENUFLECT,
      MEMORIAL_ACCLAMATION,
      {
        kind: 'rubric',
        es: 'Después, el sacerdote, con las manos extendidas, dice:',
        en: 'Then the Priest, with hands extended, says:',
        la: 'Deinde sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Así, pues, Padre, al celebrar ahora el memorial de la muerte y resurrección de tu Hijo, te ofrecemos el pan de vida y el cáliz de salvación, y te damos gracias porque nos haces dignos de servirte en tu presencia.\n\nTe pedimos humildemente que el Espíritu Santo congregue en la unidad a cuantos participamos del Cuerpo y la Sangre de Cristo.\n\nAcuérdate, Señor, de tu Iglesia extendida por toda la tierra; y con el Papa N., con nuestro Obispo N. y todos los pastores que cuidan de tu pueblo, llévala a su perfección por la caridad.\n\nAcuérdate también de nuestros hermanos que se durmieron en la esperanza de la resurrección, y de todos los que han muerto en tu misericordia; admítelos a contemplar la luz de tu rostro.\n\nTen misericordia de todos nosotros, y así, con María, la Virgen Madre de Dios, su esposo san José, los apóstoles y cuantos vivieron en tu amistad a través de los tiempos, merezcamos, por tu Hijo Jesucristo, compartir la vida eterna y cantar tus alabanzas.',
        en: 'Therefore, as we celebrate the memorial of his Death and Resurrection, we offer you, Lord, the Bread of life and the Chalice of salvation, giving thanks that you have held us worthy to be in your presence and minister to you.\n\nHumbly we pray that, partaking of the Body and Blood of Christ, we may be gathered into one by the Holy Spirit.\n\nRemember, Lord, your Church, spread throughout the world, and bring her to the fullness of charity, together with N. our Pope and N. our Bishop and all the clergy.\n\nRemember also our brothers and sisters who have fallen asleep in the hope of the resurrection, and all who have died in your mercy: welcome them into the light of your face. Have mercy on us all, we pray, that with the Blessed Virgin Mary, Mother of God, with blessed Joseph, her Spouse, with the blessed Apostles, and all the Saints who have pleased you throughout the ages, we may merit to be coheirs to eternal life, and may praise and glorify you through your Son, Jesus Christ.',
        la: 'Mémores ígitur mortis et resurrectiónis eius, tibi, Dómine, panem vitae et cálicem salútis offérimus, grátias agéntes quia nos dignos habuísti astáre coram te et tibi ministráre. Et súpplices deprecámur ut Córporis et Sánguinis Christi partícipes a Spíritu Sancto congregémur in unum.\n\nRecordáre, Dómine, Ecclésiae tuae toto orbe diffúsae, ut eam in caritáte perfícias una cum Papa nostro N. et Epíscopo nostro N. et univérso clero. Meménto étiam fratrum nostrórum, qui in spe resurrectiónis dormiérunt, omniúmque in tua miseratióne defunctórum, et eos in lumen vultus tui admítte.',
      },
      DOXOLOGY_RUBRIC,
      DOXOLOGY_WORDS,
    ],
  },

  canon3: {
    key: 'canon3',
    shortLabel: { es: 'Plegaria III', en: 'Eucharistic Prayer III', la: 'Prex III' },
    title: {
      es: 'Plegaria Eucarística III',
      en: 'Eucharistic Prayer III',
      la: 'Prex Eucharistica III',
    },
    usage: {
      es: 'Recomendada en domingos, fiestas y memorias de los santos; admite cualquier Prefacio.',
      en: 'Recommended on Sundays, feasts, and memorials of saints; may be used with any Preface.',
      la: 'Aptior in Dominicis, festis et memoriis sanctorum; cum qualibet Praefatione.',
    },
    blocks: [
      {
        kind: 'rubric',
        es: 'El sacerdote, con las manos extendidas, dice:',
        en: 'The Priest, with hands extended, says:',
        la: 'Sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Santo eres en verdad, Padre, y con razón te alaban todas tus criaturas, ya que por Jesucristo, tu Hijo, Señor nuestro, con la fuerza del Espíritu Santo, das vida y santificas todo, y congregas a tu pueblo sin cesar, para que ofrezca en tu honor un sacrificio sin mancha desde donde sale el sol hasta el ocaso.',
        en: 'You are indeed Holy, O Lord, and all you have created rightly gives you praise, for through your Son our Lord Jesus Christ, by the power and working of the Holy Spirit, you give life to all things and make them holy, and you never cease to gather a people to yourself, so that from the rising of the sun to its setting a pure sacrifice may be offered to your name.',
        la: 'Vere Sanctus es, Dómine, et mérito te laudat omnis a te cóndita creatúra, quia per Fílium tuum, Dóminum nostrum Iesum Christum, Spíritus Sancti operánte virtúte, vivíficas et sanctíficas univérsa, et pópulum tibi congregáre non désinis, ut a solis ortu usque ad occásum oblátio munda offerátur nómini tuo.',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y, manteniéndolas extendidas sobre las ofrendas, dice:',
        en: 'He joins his hands and, holding them extended over the offerings, says:',
        la: 'Iungit manus, easque super oblata extendens, dicit:',
      },
      {
        kind: 'priest',
        es: 'Por eso, Padre, te suplicamos que santifiques por el mismo Espíritu estos dones que hemos separado para ti,',
        en: 'Therefore, O Lord, we humbly implore you: by the same Spirit graciously make holy these gifts we have brought to you for consecration,',
        la: 'Súpplices ergo te, Dómine, deprecámur, ut haec múnera, quae tibi sacránda detúlimus, eódem Spíritu sanctificáre dignéris,',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y traza una sola vez el signo de la cruz sobre el pan y el cáliz juntamente, diciendo:',
        en: 'He joins his hands and makes the Sign of the Cross once over the bread and chalice together, saying:',
        la: 'Iungit manus et signat semel super panem et calicem simul, dicens:',
      },
      {
        kind: 'priest',
        es: 'de manera que se conviertan en el Cuerpo y ✠ la Sangre de Jesucristo, Hijo tuyo y Señor nuestro, que nos mandó celebrar estos misterios.\n\nPorque él mismo, la noche en que iba a ser entregado,',
        en: 'that they may become the Body and ✠ Blood of your Son our Lord Jesus Christ, at whose command we celebrate these mysteries.\n\nFor on the night he was betrayed',
        la: 'ut Corpus et ✠ Sanguis fiant Fílii tui Dómini nostri Iesu Christi, cuius mandáto haec mystéria celebrámus.\n\nIpse enim in qua nocte tradebátur',
      },
      CONSECRATION_BREAD_RUBRIC,
      {
        kind: 'priest',
        es: 'tomó pan, y dando gracias te bendijo, lo partió y lo dio a sus discípulos, diciendo:',
        en: 'he himself took bread, and, giving you thanks, he said the blessing, broke the bread and gave it to his disciples, saying:',
        la: 'accépit panem et tibi grátias agens benedíxit, fregit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_BREAD_WORDS,
      CONSECRATION_BREAD_GENUFLECT,
      {
        kind: 'priest',
        es: 'Del mismo modo, acabada la cena,',
        en: 'In a similar way, when supper was ended,',
        la: 'Símili modo, postquam cenátum est,',
      },
      CONSECRATION_CHALICE_RUBRIC,
      {
        kind: 'priest',
        es: 'tomó el cáliz, dando gracias te bendijo, y lo pasó a sus discípulos, diciendo:',
        en: 'he took the chalice, and, giving you thanks, he said the blessing, and gave the chalice to his disciples, saying:',
        la: 'accípiens cálicem, et tibi grátias agens benedíxit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_CHALICE_WORDS,
      CONSECRATION_CHALICE_GENUFLECT,
      MEMORIAL_ACCLAMATION,
      {
        kind: 'rubric',
        es: 'Después, el sacerdote, con las manos extendidas, dice:',
        en: 'Then the Priest, with hands extended, says:',
        la: 'Deinde sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Así, pues, Padre, al celebrar ahora el memorial de la pasión salvadora de tu Hijo, de su admirable resurrección y ascensión al cielo, mientras esperamos su venida gloriosa, te ofrecemos, en esta acción de gracias, el sacrificio vivo y santo.\n\nDirige tu mirada sobre la ofrenda de tu Iglesia, y reconoce en ella la Víctima por cuya inmolación quisiste devolvernos tu amistad, para que, fortalecidos con el Cuerpo y la Sangre de tu Hijo y llenos de su Espíritu Santo, formemos en Cristo un solo cuerpo y un solo espíritu.\n\nQue él nos transforme en ofrenda permanente, para que gocemos de tu heredad junto con tus elegidos: con María, la Virgen Madre de Dios, su esposo san José, los apóstoles y los mártires, y todos los santos, por cuya intercesión confiamos obtener siempre tu ayuda.\n\nTe pedimos, Padre, que esta Víctima de reconciliación traiga la paz y la salvación al mundo entero. Confirma en la fe y en la caridad a tu Iglesia, peregrina en la tierra: a tu servidor, el Papa N., a nuestro Obispo N., al orden episcopal, a los presbíteros y diáconos, y a todo el pueblo redimido por ti.\n\nA nuestros hermanos difuntos y a cuantos murieron en tu amistad recíbelos en tu reino, donde esperamos gozar todos juntos de la plenitud eterna de tu gloria, por Cristo, Señor nuestro, por quien concedes al mundo todos los bienes.',
        en: 'Therefore, O Lord, as we celebrate the memorial of the saving Passion of your Son, his wondrous Resurrection and Ascension into heaven, and as we look forward to his second coming, we offer you in thanksgiving this holy and living sacrifice.\n\nLook, we pray, upon the oblation of your Church and, recognizing the sacrificial Victim by whose death you willed to reconcile us to yourself, grant that we, who are nourished by the Body and Blood of your Son and filled with his Holy Spirit, may become one body, one spirit in Christ.\n\nMay he make of us an eternal offering to you, so that we may obtain an inheritance with your elect, especially with the most Blessed Virgin Mary, Mother of God, with blessed Joseph, her Spouse, with your blessed Apostles and glorious Martyrs and with all the Saints, on whose constant intercession in your presence we rely for unfailing help.\n\nMay this Sacrifice of our reconciliation, we pray, O Lord, advance the peace and salvation of all the world. Be pleased to confirm in faith and charity your pilgrim Church on earth, with your servant N. our Pope and N. our Bishop, the Order of Bishops, all the clergy, and the entire people you have gained for your own.',
        la: 'Mémores ígitur, Dómine, eiúsdem Fílii tui salutíferae passiónis necnon mirábilis resurrectiónis et ascensiónis in caelum, sed et praestolántes álterum eius advéntum, offérimus tibi, grátias referéntes, hoc sacrifícium vivum et sanctum.\n\nRéspice, quaésumus, in oblatiónem Ecclésiae tuae et, agnóscens Hóstiam, cuius voluísti immolatióne placári, concéde, ut qui Córpore et Sánguine Fílii tui refícimur, Spíritu eius Sancto repléti, unum corpus et unus spíritus inveniámur in Christo.',
      },
      DOXOLOGY_RUBRIC,
      DOXOLOGY_WORDS,
    ],
  },

  canon4: {
    key: 'canon4',
    shortLabel: { es: 'Plegaria IV', en: 'Eucharistic Prayer IV', la: 'Prex IV' },
    title: {
      es: 'Plegaria Eucarística IV',
      en: 'Eucharistic Prayer IV',
      la: 'Prex Eucharistica IV',
    },
    usage: {
      es: 'Con Prefacio invariable y síntesis completa de la Historia de la Salvación (Tiempo Ordinario sin Prefacio propio).',
      en: 'Has an invariable Preface summarizing Salvation History; used in Ordinary Time when no proper Preface is prescribed.',
      la: 'Habet Praefationem invariabilem; adhibetur in Tempore per annum.',
    },
    blocks: [
      {
        kind: 'rubric',
        es: 'El sacerdote, con las manos extendidas, dice:',
        en: 'The Priest, with hands extended, says:',
        la: 'Sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Te alabamos, Padre santo, porque eres grande y porque hiciste todas las cosas con sabiduría y amor. A imagen tuya creaste al hombre y le encomendaste el universo entero, para que, sirviéndote sólo a ti, su Creador, dominara todo lo creado. Y cuando por desobediencia perdió tu amistad, no lo abandonaste al poder de la muerte, sino que, compadecido, tendiste la mano a todos, para que te encuentre el que te busca.\n\nY tanto amaste al mundo, Padre santo, que, al cumplirse la plenitud de los tiempos, nos enviaste como salvador a tu único Hijo. El cual se encarnó por obra del Espíritu Santo, nació de María, la Virgen, y así compartió en todo nuestra condición humana menos en el pecado.',
        en: 'We give you praise, Father most holy, for you are great and you have fashioned all your works in wisdom and in love. You formed man in your own image and entrusted the whole world to his care, so that in serving you alone, the Creator, he might have dominion over all creatures. And when through disobedience he had lost your friendship, you did not abandon him to the domain of death.\n\nAnd you so loved the world, Father most holy, that in the fullness of time you sent your Only Begotten Son to be our Savior. Made incarnate by the Holy Spirit and born of the Virgin Mary, he shared our human nature in all things but sin.',
        la: 'Confitémur tibi, Pater sancte, quia magnus es et ómnia ópera tua in sapiéntia et caritáte fecísti. Hóminem ad tuam imáginem condidísti, eíque commisísti mundi curam univérsi, ut, tibi soli Creatóri sérviens, creatúris ómnibus imperáret.\n\nEt sic mundum, Pater sancte, dilexísti, ut, compléta plenitúdine témporum, Unigénitum tuum nobis mítteres Salvatórem.',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y, manteniéndolas extendidas sobre las ofrendas, dice:',
        en: 'He joins his hands and, holding them extended over the offerings, says:',
        la: 'Iungit manus, easque super oblata extendens, dicit:',
      },
      {
        kind: 'priest',
        es: 'Por eso, Señor, te rogamos que este mismo Espíritu santifique estas ofrendas,',
        en: 'Therefore, O Lord, we pray: may this same Holy Spirit graciously sanctify these offerings,',
        la: 'Quaésumus ígitur, Dómine, ut idem Spíritus Sanctus haec múnera sanctificáre dignétur,',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y traza una sola vez el signo de la cruz sobre el pan y el cáliz juntamente, diciendo:',
        en: 'He joins his hands and makes the Sign of the Cross once over the bread and chalice together, saying:',
        la: 'Iungit manus et signat semel super panem et calicem simul, dicens:',
      },
      {
        kind: 'priest',
        es: 'para que se conviertan en el Cuerpo y ✠ la Sangre de Jesucristo, nuestro Señor, y así celebremos el gran misterio que nos dejó como alianza eterna.\n\nPorque él mismo, llegada la hora en que había de ser glorificado por ti, Padre santo, habiendo amado a los suyos que estaban en el mundo, los amó hasta el extremo. Y, mientras cenaba con sus discípulos,',
        en: 'that they may become the Body and ✠ Blood of our Lord Jesus Christ for the celebration of this great mystery, which he himself left us as an eternal covenant.\n\nFor when the hour had come for him to be glorified by you, Father most holy, having loved his own who were in the world, he loved them to the end: and while they were at supper,',
        la: 'ut Corpus et ✠ Sanguis fiant Dómini nostri Iesu Christi ad hoc magnum mystérium celebrándum, quod ipse nobis relíquit in foedus aetérnum.\n\nIpse enim, cum hora venísset ut glorificarétur a te, Pater sancte, ac dilexísset suos qui erant in mundo, in finem diléxit eos: et cenantíbus illis',
      },
      CONSECRATION_BREAD_RUBRIC,
      {
        kind: 'priest',
        es: 'tomó pan, te bendijo, lo partió y se lo dio, diciendo:',
        en: 'he took bread, blessed and broke it, and gave it to his disciples, saying:',
        la: 'accépit panem, benedíxit ac fregit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_BREAD_WORDS,
      CONSECRATION_BREAD_GENUFLECT,
      {
        kind: 'priest',
        es: 'Del mismo modo,',
        en: 'In a similar way,',
        la: 'Símili modo,',
      },
      CONSECRATION_CHALICE_RUBRIC,
      {
        kind: 'priest',
        es: 'tomó el cáliz lleno del fruto de la vid, te dio gracias y lo pasó a sus discípulos, diciendo:',
        en: 'taking the chalice filled with the fruit of the vine, he gave thanks, and gave the chalice to his disciples, saying:',
        la: 'accípiens cálicem ex genímine vitis replétum, grátias egit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_CHALICE_WORDS,
      CONSECRATION_CHALICE_GENUFLECT,
      MEMORIAL_ACCLAMATION,
      {
        kind: 'rubric',
        es: 'Después, el sacerdote, con las manos extendidas, dice:',
        en: 'Then the Priest, with hands extended, says:',
        la: 'Deinde sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Por eso, Señor, nosotros, al celebrar ahora el memorial de nuestra redención, recordamos la muerte de Cristo y su descenso al lugar de los muertos, proclamamos su resurrección y ascensión a tu derecha; y, mientras esperamos su venida gloriosa, te ofrecemos su Cuerpo y su Sangre, sacrificio agradable a ti y salvación para todo el mundo.\n\nAhora, Señor, acuérdate de todos aquellos por quienes te ofrecemos este sacrificio: de tu servidor el Papa N., de nuestro Obispo N., del orden episcopal y de los presbíteros y diáconos, de los oferentes y de los aquí reunidos, de todo tu pueblo santo y de aquellos que te buscan con sincero corazón.\n\nAcuérdate también de los que murieron en la paz de Cristo y de todos los difuntos, cuya fe sólo tú conociste. Padre de bondad, que todos tus hijos nos reunamos en la heredad de tu reino, con María, la Virgen Madre de Dios, con su esposo san José, con los apóstoles y los santos; y allí, junto con toda la creación libre ya del pecado y de la muerte, te glorifiquemos por Cristo, Señor nuestro, por quien concedes al mundo todos los bienes.',
        en: 'Therefore, O Lord, as we now celebrate the memorial of our redemption, we remember Christ’s Death and his descent to the realm of the dead, we proclaim his Resurrection and his Ascension to your right hand, and, as we await his coming in glory, we offer you his Body and Blood, the sacrifice acceptable to you which brings salvation to the whole world.\n\nTherefore, Lord, remember now all for whom we offer this sacrifice: especially your servant N. our Pope, N. our Bishop, and the whole Order of Bishops, all the clergy, those who take part in this offering, those gathered here before you, your entire people, and all who seek you with a sincere heart.\n\nRemember also those who have died in the peace of your Christ and all the dead, whose faith you alone have known. To all of us, your children, grant, O merciful Father, that we may enter into a heavenly inheritance with the Blessed Virgin Mary, Mother of God, with blessed Joseph, her Spouse, and with your Apostles and Saints in your kingdom.',
        la: 'Unde et nos, Dómine, redemptiónis nostrae memoriále nunc celebrántes, mortem Christi eiúsque descénsum ad ínferos recólimus, eius resurrectiónem et ascensiónem ad tuam déxteram profitémur, et, exspectántes ipsíus advéntum in glória, offérimus tibi eius Corpus et Sánguinem, sacrifícium tibi acceptábile et toti mundo salutáre.\n\nNunc ergo, Dómine, ómnium recordáre, pro quibus tibi hanc oblatiónem offérimus: in primis fámuli tui, Papae nostri N., Epíscopi nostri N., et Episcopórum órdinis univérsi, sed et omnis cleri, et offeréntium, et circumstántium, et cuncti pópuli tui, et ómnium, qui te quaerunt corde sincéro.',
      },
      DOXOLOGY_RUBRIC,
      DOXOLOGY_WORDS,
    ],
  },

  reconciliacion1: {
    key: 'reconciliacion1',
    shortLabel: { es: 'Reconciliación I', en: 'Reconciliation I', la: 'De Reconciliatione I' },
    title: {
      es: 'Plegaria Eucarística de la Reconciliación I',
      en: 'Eucharistic Prayer for Reconciliation I',
      la: 'Prex Eucharistica de Reconciliatione I',
    },
    usage: {
      es: 'Propia de Cuaresma, celebraciones penitenciales y Misas por la reconciliación.',
      en: 'Especially suited for Lent and Masses focused on reconciliation and penance.',
      la: 'Praesertim tempore Quadragesimae et in Missis de reconciliatione.',
    },
    blocks: [
      {
        kind: 'rubric',
        es: 'El sacerdote, con las manos extendidas, dice:',
        en: 'The Priest, with hands extended, says:',
        la: 'Sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Te bendecimos, Padre santo, porque siempre caminas con nosotros por el mundo y nos acompañas con amor, especialmente cuando tu Hijo nos congrega en la cena pascual. Como antes a los discípulos de Emaús, él nos explica las Escrituras y parte para nosotros el pan.',
        en: 'You are indeed Holy, O Lord, from the world’s beginning, and are ceaselessly at work so that the human race may become holy, just as you yourself are holy.',
        la: 'Vere Sanctus es, a saéculi exórdio, semper óperans ut homo sit sanctus, sicut tu ipse es sanctus.',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y, manteniéndolas extendidas sobre las ofrendas, dice:',
        en: 'He joins his hands and, holding them extended over the offerings, says:',
        la: 'Iungit manus, easque super oblata extendens, dicit:',
      },
      {
        kind: 'priest',
        es: 'Te pedimos, pues, Padre todopoderoso, que envíes tu Espíritu sobre este pan y este vino,',
        en: 'Look, we pray, upon your people’s offerings and pour out on them the power of your Spirit,',
        la: 'Réspice, quaésumus, super oblatiónem pópuli tui, et infúnde in eam virtútem Spíritus tui,',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y traza el signo de la cruz sobre el pan y el cáliz juntamente, diciendo:',
        en: 'He joins his hands and makes the Sign of the Cross once over the bread and chalice together, saying:',
        la: 'Iungit manus et signat semel super panem et calicem simul, dicens:',
      },
      {
        kind: 'priest',
        es: 'para que se conviertan para nosotros en el Cuerpo y ✠ la Sangre de tu Hijo amado, Jesucristo, en quien también nosotros somos hijos tuyos.',
        en: 'that they may become the Body and ✠ Blood of your beloved Son, Jesus Christ, in whom we, too, are your sons and daughters.',
        la: 'ut fiat Corpus et ✠ Sanguis dilécti Fílii tui Iesu Christi, in quo et nos fílii tui sumus.',
      },
      {
        kind: 'priest',
        es: 'Cuando estábamos perdidos y éramos incapaces de volver a ti, nos amaste hasta el extremo: tu Hijo, el único justo, se entregó a sí mismo a la muerte por nosotros, dejando que lo clavaran en el madero de la cruz. Pero antes de extender sus brazos entre el cielo y la tierra, en señal de alianza eterna, quiso celebrar la Pascua con sus discípulos.',
        en: 'Indeed, though we once were lost and could not approach you, you loved us with the greatest love: for your Son, who alone is just, handed himself over to death, and did not disdain to be nailed for our sake to the wood of the Cross. But before his arms were outstretched between heaven and earth, to become the lasting sign of your covenant, he desired to celebrate the Passover with his disciples.',
        la: 'Cum enim aliquándo perdíti essémus, nec tibi appropinquáre valerémus, dilexísti nos dilectióne máxima: Fílius enim tuus, qui solus est iustus, seípsum pro nobis trádidit ad mortem.',
      },
      CONSECRATION_BREAD_RUBRIC,
      {
        kind: 'priest',
        es: 'Mientras cenaba con ellos, tomó pan, te dio gracias, lo partió y se lo dio, diciendo:',
        en: 'As he ate with them, he took bread and, giving you thanks, he said the blessing, broke the bread and gave it to them, saying:',
        la: 'Manducans cum eis, accépit panem, grátias agens benedíxit, fregit, dedítque eis, dicens:',
      },
      CONSECRATION_BREAD_WORDS,
      CONSECRATION_BREAD_GENUFLECT,
      CONSECRATION_CHALICE_RUBRIC,
      {
        kind: 'priest',
        es: 'De igual modo, acabada la cena, sabiendo que iba a reconciliar todas las cosas en sí mismo por su sangre derramada en la cruz, tomó el cáliz lleno del fruto de la vid, te dio gracias de nuevo y lo pasó a sus discípulos, diciendo:',
        en: 'In a similar way, when supper was ended, knowing that he was about to reconcile all things in himself through his Blood to be shed on the Cross, he took the chalice, filled with the fruit of the vine. And once more giving you thanks, handed the chalice to his disciples, saying:',
        la: 'Símili modo, postquam cenátum est, sciens se ómnia in se reconciliatúrum per Sánguinem Crucis suae, accépit cálicem, fructu vitis replétum, et íterum grátias agens, trádidit discípulis suis, dicens:',
      },
      CONSECRATION_CHALICE_WORDS,
      CONSECRATION_CHALICE_GENUFLECT,
      MEMORIAL_ACCLAMATION,
      {
        kind: 'rubric',
        es: 'Después, el sacerdote, con las manos extendidas, dice:',
        en: 'Then the Priest, with hands extended, says:',
        la: 'Deinde sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Así pues, al hacer el memorial de tu Hijo Jesucristo, nuestra Pascua y nuestra paz definitiva, celebramos su muerte y resurrección de entre los muertos y, esperando el día feliz de su venida, te ofrecemos, Dios fiel y misericordioso, la Víctima que reconcilia a los hombres contigo.\n\nMira con amor, Padre compasivo, a quienes unes a ti por el sacrificio de tu Hijo, y concédenos que, por la fuerza del Espíritu Santo, participando de un mismo pan y de un mismo cáliz, seamos congregados en un solo cuerpo en Cristo, que cure toda división.\n\nGuárdanos siempre en comunión de fe y de amor con nuestro Papa N. y nuestro Obispo N. Ayúdanos a esperar juntos la venida de tu Reino hasta la hora en que nos presentemos ante ti, santos entre los santos del cielo, con santa María, la Virgen Madre de Dios, con su esposo san José, los apóstoles y todos los santos, y con nuestros hermanos difuntos, que confiamos humildemente a tu misericordia. Entonces, en la creación nueva, liberada por fin de toda corrupción, te cantaremos la acción de gracias de Cristo, que vive eternamente.',
        en: 'Therefore, as we celebrate the memorial of your Son Jesus Christ, who is our Passover and our surest peace, we celebrate his Death and Resurrection from the dead, and looking forward to his blessed coming, we offer you, who are our faithful and merciful God, this sacrificial Victim who reconciles to you the human race.\n\nLook kindly, most compassionate Father, on those you unite to yourself by the Sacrifice of your Son, and grant that, by the power of the Holy Spirit, as they partake of this one Bread and one Chalice, they may be gathered into one Body in Christ, who heals every division.\n\nBe pleased to keep us always in communion of mind and heart, together with N. our Pope and N. our Bishop. Help us to work together for the coming of your Kingdom, until the hour when we stand before you, Saints among the Saints in the halls of heaven, with the Blessed Virgin Mary, Mother of God, with blessed Joseph, her Spouse, the blessed Apostles and all the Saints, and with our deceased brothers and sisters, whom we humbly commend to your mercy. Then, freed at last from the wound of corruption and made fully into a new creation, we shall sing to you with gladness the thanksgiving of Christ, who lives for all eternity.',
        la: 'Mémores ígitur Fílii tui Iesu Christi, qui est Pascha nostrum et pax nostra certíssima, eius mortem et resurrectiónem a mórtuis celebrámus, atque, diem beátum advéntus eius exspectántes, tibi offérimus, Deus fidélis et miséricors, hóstiam quae hómines tibi reconcíliat.\n\nBenígne réspice, Pater piíssime, eos quos per sacrifícium Fílii tui tibi coniúngis, et da ut, virtúte Spíritus Sancti, unum panem et unum cálicem participántes, in unum corpus congregéntur in Christo, qui omnem sanit divisiónem. Consérva nos semper in communióne mentis et cordis una cum Papa nostro N. et Epíscopo nostro N.',
      },
      DOXOLOGY_RUBRIC,
      DOXOLOGY_WORDS,
    ],
  },

  reconciliacion2: {
    key: 'reconciliacion2',
    shortLabel: { es: 'Reconciliación II', en: 'Reconciliation II', la: 'De Reconciliatione II' },
    title: {
      es: 'Plegaria Eucarística de la Reconciliación II',
      en: 'Eucharistic Prayer for Reconciliation II',
      la: 'Prex Eucharistica de Reconciliatione II',
    },
    usage: {
      es: 'Propia de Cuaresma, Misas por la paz, la justicia y la reconciliación de los pueblos.',
      en: 'Especially suited for Lent and Masses for peace, justice, and reconciliation.',
      la: 'Praesertim tempore Quadragesimae et in Missis pro pace et reconciliatione.',
    },
    blocks: [
      {
        kind: 'rubric',
        es: 'El sacerdote, con las manos extendidas, dice:',
        en: 'The Priest, with hands extended, says:',
        la: 'Sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'A ti, pues, Padre todopoderoso, te bendecimos por Jesucristo, tu Hijo, que ha venido en tu nombre. Él es la Palabra de salvación para los hombres, la mano que tiendes a los pecadores, el camino que nos conduce a tu paz. Cuando nos habíamos apartado de ti por nuestros pecados, nos reconciliaste contigo para que, convertidos a ti, nos amáramos unos a otros por tu Hijo, a quien entregaste a la muerte por nosotros.',
        en: 'You, therefore, almighty Father, we bless through Jesus Christ your Son, who comes in your name. He himself is the Word that brings salvation, the hand you extend to sinners, the way by which your peace is offered to us. When we ourselves had turned away from you on account of our sins, you brought us back to be reconciled, O Lord, so that, converted at last to you, we might love one another through your Son, whom for our sake you handed over to death.',
        la: 'Te ígitur, Pater omnípotens, benedícimus per Iesum Christum Fílium tuum, qui venit in nómine tuo. Ipse est verbum salútis homínibus, manus quam peccatóribus pórrigis, via per quam pax tua nobis offértur.',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y, manteniéndolas extendidas sobre las ofrendas, dice:',
        en: 'He joins his hands and, holding them extended over the offerings, says:',
        la: 'Iungit manus, easque super oblata extendens, dicit:',
      },
      {
        kind: 'priest',
        es: 'Y ahora, celebrando la reconciliación que Cristo nos trajo, te suplicamos por la efusión de tu Espíritu que santifiques estos dones,',
        en: 'And now, celebrating the reconciliation Christ has brought us, we entreat you: sanctify these gifts by the outpouring of your Spirit,',
        la: 'Et nunc, reconciliatiónem quam Christus nobis áttulit celebrántes, te deprecámur: has oblatiónes effusióne Spíritus tui sanctífica,',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y traza el signo de la cruz sobre el pan y el cáliz juntamente, diciendo:',
        en: 'He joins his hands and makes the Sign of the Cross once over the bread and chalice together, saying:',
        la: 'Iungit manus et signat semel super panem et calicem simul, dicens:',
      },
      {
        kind: 'priest',
        es: 'para que se conviertan en el Cuerpo y ✠ la Sangre de tu Hijo, que nos mandó celebrar estos misterios.',
        en: 'that they may become the Body and ✠ Blood of your Son, whose command we fulfill when we celebrate these mysteries.',
        la: 'ut Corpus et ✠ Sanguis fiant Fílii tui, cuius mandátum adimpléntes haec mystéria celebrámus.',
      },
      CONSECRATION_BREAD_RUBRIC,
      {
        kind: 'priest',
        es: 'Porque él mismo, cuando iba a dar su vida por nuestra liberación, sentado a la mesa, tomó pan en sus manos y, dando gracias te bendijo, lo partió y lo dio a sus discípulos, diciendo:',
        en: 'For when about to give his life to set us free, as he reclined at supper, he himself took bread into his hands, and, giving you thanks, he said the blessing, broke the bread and gave it to his disciples, saying:',
        la: 'Ipse enim, cum vitam suam pro nostra liberatióne esset datúrus, accúmbens ad mensam, accépit panem in manus suas, et tibi grátias agens benedíxit, fregit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_BREAD_WORDS,
      CONSECRATION_BREAD_GENUFLECT,
      CONSECRATION_CHALICE_RUBRIC,
      {
        kind: 'priest',
        es: 'Del mismo modo, aquella noche, tomó en sus manos el cáliz de la bendición y, proclamando tu misericordia, se lo dio a sus discípulos, diciendo:',
        en: 'In a similar way, on that same evening, he took the chalice of blessing in his hands, confessing your mercy, and gave the chalice to his disciples, saying:',
        la: 'Símili modo, eádem nocte, accépit cálicem benedictiónis in manus suas, tuam misericórdiam confiténs, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_CHALICE_WORDS,
      CONSECRATION_CHALICE_GENUFLECT,
      MEMORIAL_ACCLAMATION,
      {
        kind: 'rubric',
        es: 'Después, el sacerdote, con las manos extendidas, dice:',
        en: 'Then the Priest, with hands extended, says:',
        la: 'Deinde sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Al celebrar, pues, el memorial de la muerte y resurrección de tu Hijo, que nos dejó esta prenda de su amor, te ofrecemos lo que tú nos entregaste: el sacrificio de la reconciliación perfecta.\n\nTe pedimos humildemente, Padre santo, que nos aceptes también a nosotros, juntamente con tu Hijo; y en este banquete salvífico concédenos el mismo Espíritu, que haga desaparecer todo lo que nos divide. Que este Espíritu nos conserve en comunión con nuestro Papa N., nuestro Obispo N., con todos los obispos y con todo tu pueblo.\n\nHaz de tu Iglesia signo de unidad entre los hombres e instrumento de tu paz. Y así como nos has congregado ahora en torno a la mesa de tu Hijo, reúnenos también con la gloriosa Virgen María, Madre de Dios, con su esposo san José, con tus apóstoles y todos los santos, y con nuestros hermanos y con los hombres de toda raza y lengua que murieron en tu amistad, en el banquete de la unidad eterna, en un mundo nuevo donde brille la plenitud de tu paz.',
        en: 'Celebrating, therefore, the memorial of the Death and Resurrection of your Son, who left us this pledge of his love, we offer you what you have bestowed on us, the Sacrifice of perfect reconciliation.\n\nHoly Father, we humbly beseech you to accept us also, together with your Son, and in this saving banquet graciously to endow us with his very Spirit, who takes away everything that estranges us from one another. May he make your Church a sign of unity and an instrument of your peace among all people and may he keep us in communion with N. our Pope and N. our Bishop and all the Bishops and your entire people.\n\nJust as you have gathered us now at the table of your Son, so also bring us together, with the glorious Virgin Mary, Mother of God, with blessed Joseph, her Spouse, with your blessed Apostles and all the Saints, with our brothers and sisters and those of every race and tongue who have died in your friendship. Bring us to share with them the unending banquet of unity in a new heaven and a new earth, where the fullness of your peace will shine forth in Christ Jesus our Lord.',
        la: 'Celebrántes ígitur mortis et resurrectiónis Fílii tui memoriále, qui hoc nobis amoris sui pignus relíquit, offérimus tibi quod tu nobis dedísti, sacrifícium perféctae reconciliatiónis.\n\nTe súpplices rogámus, Pater sancte, ut nos quoque cum Fílio tuo suscípias, et in hoc convívio salutári eúndem Spíritum nobis donáre dignéris, qui ómnia áuferat quae nos ab ínvicem séparent. Fáciat Ecclésiam tuam signum unitátis et instruméntum pacis tuae inter hómines, nosque consérvet in communióne cum Papa nostro N., Epíscopo nostro N., ómnibus Epíscopis et univérsi pópulo tuo.',
      },
      DOXOLOGY_RUBRIC,
      DOXOLOGY_WORDS,
    ],
  },

  diversas1: {
    key: 'diversas1',
    shortLabel: { es: 'Diversas I (Unidad)', en: 'Various Needs I', la: 'Pro Variis I' },
    title: {
      es: 'Plegaria para Diversas Necesidades I · La Iglesia en camino hacia la unidad',
      en: 'Eucharistic Prayer for Various Needs I · The Church on the Path to Unity',
      la: 'Prex Eucharistica pro Variis Necessitatibus I',
    },
    usage: {
      es: 'Propia para Misas por la Iglesia, por la unidad de los cristianos o por la comunidad parroquial.',
      en: 'For Masses for the Church, Christian unity, or the local parish community.',
      la: 'Pro Ecclesia, pro unitate christianorum et pro communitate.',
    },
    blocks: [
      {
        kind: 'rubric',
        es: 'El sacerdote, con las manos extendidas, dice:',
        en: 'The Priest, with hands extended, says:',
        la: 'Sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Santo eres en verdad y digno de gloria, Dios que amas a los hombres, que siempre los acompañas en el camino de la vida. Bendito es en verdad tu Hijo, que está presente en medio de nosotros, cuando somos congregados por su amor y como hizo en otro tiempo con sus discípulos, nos explica las Escrituras y parte para nosotros el pan.',
        en: 'You are indeed Holy and to be glorified, O God, who love the human race and who always walk with us on the journey of life. Blessed indeed is your Son, present in our midst when we are gathered by his love, and when, as once for the disciples, so now for us, he opens the Scriptures and breaks the bread.',
        la: 'Vere Sanctus es et glória dignus, Deus qui hómines díligis, iísque in via vitae semper adstas. Benedíctus vere Fílius tuus, qui in médio nostrum praesens adest, cum eius caritáte congregámur.',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y, manteniéndolas extendidas sobre las ofrendas, dice:',
        en: 'He joins his hands and, holding them extended over the offerings, says:',
        la: 'Iungit manus, easque super oblata extendens, dicit:',
      },
      {
        kind: 'priest',
        es: 'Por eso te rogamos, Padre misericordioso, que envíes tu Espíritu Santo para que santifique estos dones del pan y del vino,',
        en: 'Therefore, Father most merciful, we ask that you send forth your Holy Spirit to sanctify these gifts of bread and wine,',
        la: 'Te ígitur, Pater misericors, rogámus ut Spíritum Sanctum emíttas, qui haec dona panis et vini sanctíficet,',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y traza el signo de la cruz sobre el pan y el cáliz juntamente, diciendo:',
        en: 'He joins his hands and makes the Sign of the Cross once over the bread and chalice together, saying:',
        la: 'Iungit manus et signat semel super panem et calicem simul, dicens:',
      },
      {
        kind: 'priest',
        es: 'de manera que se conviertan para nosotros en el Cuerpo y ✠ la Sangre de Jesucristo, nuestro Señor.',
        en: 'that they may become for us the Body and ✠ Blood of our Lord Jesus Christ.',
        la: 'ut nobis Corpus et ✠ Sanguis fiant Dómini nostri Iesu Christi.',
      },
      CONSECRATION_BREAD_RUBRIC,
      {
        kind: 'priest',
        es: 'El cual, la víspera de su Pasión, en la noche de la última Cena, tomó pan, te bendijo, lo partió y lo dio a sus discípulos, diciendo:',
        en: 'On the day before he was to suffer, on the night of the Last Supper, he took bread and said the blessing, broke the bread and gave it to his disciples, saying:',
        la: 'Qui prídie quam paterétur, in nocte novíssimae Cenae, accépit panem, tibi grátias agens benedíxit, fregit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_BREAD_WORDS,
      CONSECRATION_BREAD_GENUFLECT,
      CONSECRATION_CHALICE_RUBRIC,
      {
        kind: 'priest',
        es: 'Del mismo modo, acabada la cena, tomó el cáliz, te dio gracias y lo pasó a sus discípulos, diciendo:',
        en: 'In a similar way, when supper was ended, he took the chalice, gave you thanks and gave the chalice to his disciples, saying:',
        la: 'Símili modo, postquam cenátum est, accépit cálicem, tibi grátias egit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_CHALICE_WORDS,
      CONSECRATION_CHALICE_GENUFLECT,
      MEMORIAL_ACCLAMATION,
      {
        kind: 'rubric',
        es: 'Después, el sacerdote, con las manos extendidas, dice:',
        en: 'Then the Priest, with hands extended, says:',
        la: 'Deinde sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Por eso, Padre santo, al celebrar el memorial de Cristo, tu Hijo, nuestro Salvador, al que condujiste por su pasión y muerte en cruz a la gloria de la resurrección y lo sentaste a tu derecha, anunciamos la obra de tu amor hasta que él venga, y te ofrecemos el pan de vida y el cáliz de bendición.\n\nMira con bondad la ofrenda de tu Iglesia, en la que se hace presente el sacrificio pascual de Cristo, que se nos ha confiado, y concédenos, por la fuerza del Espíritu de tu amor, ser contados ahora y por siempre entre el número de los miembros de tu Hijo, cuyo Cuerpo y Sangre comulgamos.\n\nLlévanos, Señor, a la unidad perfecta, con nuestro Papa N. y nuestro Obispo N., con todos los obispos, presbíteros y diáconos y con todo tu pueblo, para que, caminando por tus sendas en la fe y la esperanza, manifestemos al mundo la alegría y la confianza. Acuérdate de nuestros hermanos que se durmieron en la paz de Cristo, y de todos los difuntos cuya fe sólo tú conociste; admítelos a contemplar la luz de tu rostro y dales la plenitud de la vida en la resurrección. Y terminada nuestra peregrinación por este mundo, concédenos también llegar a la morada eterna, donde viviremos siempre contigo y, con santa María, la Virgen Madre de Dios, con su esposo san José, los apóstoles, los mártires y todos los santos, te alabaremos y te glorificaremos por Jesucristo, Señor nuestro.',
        en: 'Therefore, Holy Father, as we celebrate the memorial of Christ your Son, our Savior, whom you led through his Passion and Death on the Cross to the glory of the Resurrection, and whom you have seated at your right hand, we proclaim the work of your love until he comes again and we offer you the Bread of life and the Chalice of blessing.\n\nLook with favor on the oblation of your Church, in which we show forth the paschal Sacrifice of Christ that has been handed on to us, and grant that, by the power of the Spirit of your love, we may be counted now and until the day of eternity among the members of your Son, in whose Body and Blood we have communion.\n\nBring your Church, O Lord, to perfect faith and charity, together with N. our Pope and N. our Bishop, with all Bishops, Priests, and Deacons, and the entire people you have made your own. Open our eyes to the needs of our brothers and sisters; inspire in us words and actions to comfort those who labor and are burdened. Remember our brothers and sisters, who have fallen asleep in the peace of your Christ, and all the dead, whose faith you alone have known. Admit them to rejoice in the light of your face, and in the resurrection give them the fullness of life. Grant also to us, when our earthly pilgrimage is done, that we may come to an eternal dwelling place and live with you for ever; there, in communion with the Blessed Virgin Mary, Mother of God, with blessed Joseph, her Spouse, with the Apostles and Martyrs, and with all the Saints, we shall praise and exalt you through Jesus Christ, your Son.',
        la: 'Mémores ígitur, Pater sancte, Christi Fílii tui, Salvatóris nostri, quem per passiónem et mortem crucis ad resurrectiónis glóriam perduxísti et ad déxteram tuam collocásti, opus amóris tui annuntiámus donec véniat, et panem vitae ac cálicem benedictiónis tibi offérimus.\n\nBenígne réspice oblatiónem Ecclésiae tuae, in qua paschále sacrifícium Christi nobis tráditum osténditur, et praesta ut, virtúte Spíritus amóris tui, inter membra Fílii tui nunc et usque in diem aeternitátis computémur. Perduc Ecclésiam tuam, Dómine, ad perféctam fidem et caritátem cum Papa nostro N. et Epíscopo nostro N.',
      },
      DOXOLOGY_RUBRIC,
      DOXOLOGY_WORDS,
    ],
  },

  diversas2: {
    key: 'diversas2',
    shortLabel: { es: 'Diversas II (Salvación)', en: 'Various Needs II', la: 'Pro Variis II' },
    title: {
      es: 'Plegaria para Diversas Necesidades II · Dios guía a su Iglesia',
      en: 'Eucharistic Prayer for Various Needs II · God Guides His Church',
      la: 'Prex Eucharistica pro Variis Necessitatibus II',
    },
    usage: {
      es: 'Propia para Misas de evangelización, vocaciones, misiones o asambleas pastorales.',
      en: 'For Masses for evangelization, vocations, missions, or pastoral gatherings.',
      la: 'Pro evangelizatione populorum, vocationibus et missionibus.',
    },
    blocks: [
      {
        kind: 'rubric',
        es: 'El sacerdote, con las manos extendidas, dice:',
        en: 'The Priest, with hands extended, says:',
        la: 'Sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Santo eres en verdad y digno de gloria, Dios que amas a los hombres, que siempre los acompañas en el camino de la vida. Bendito es en verdad tu Hijo, que está presente en medio de nosotros, cuando somos congregados por su amor y nos explica las Escrituras y parte para nosotros el pan.',
        en: 'You are indeed Holy and to be glorified, O God, who love the human race and who always walk with us on the journey of life. Blessed indeed is your Son, present in our midst when we are gathered by his love, and when he opens the Scriptures and breaks the bread for us.',
        la: 'Vere Sanctus es et glória dignus, Deus qui hómines díligis, iísque in via vitae semper adstas.',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y, manteniéndolas extendidas sobre las ofrendas, dice:',
        en: 'He joins his hands and, holding them extended over the offerings, says:',
        la: 'Iungit manus, easque super oblata extendens, dicit:',
      },
      {
        kind: 'priest',
        es: 'Por eso te rogamos, Padre misericordioso, que envíes tu Espíritu Santo para que santifique estos dones del pan y del vino,',
        en: 'Therefore, Father most merciful, we ask that you send forth your Holy Spirit to sanctify these gifts of bread and wine,',
        la: 'Te ígitur, Pater misericors, rogámus ut Spíritum Sanctum emíttas, qui haec dona panis et vini sanctíficet,',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y traza el signo de la cruz sobre el pan y el cáliz juntamente, diciendo:',
        en: 'He joins his hands and makes the Sign of the Cross once over the bread and chalice together, saying:',
        la: 'Iungit manus et signat semel super panem et calicem simul, dicens:',
      },
      {
        kind: 'priest',
        es: 'de manera que se conviertan para nosotros en el Cuerpo y ✠ la Sangre de Jesucristo, nuestro Señor.',
        en: 'that they may become for us the Body and ✠ Blood of our Lord Jesus Christ.',
        la: 'ut nobis Corpus et ✠ Sanguis fiant Dómini nostri Iesu Christi.',
      },
      CONSECRATION_BREAD_RUBRIC,
      {
        kind: 'priest',
        es: 'El cual, la víspera de su Pasión, en la noche de la última Cena, tomó pan, te bendijo, lo partió y lo dio a sus discípulos, diciendo:',
        en: 'On the day before he was to suffer, on the night of the Last Supper, he took bread and said the blessing, broke the bread and gave it to his disciples, saying:',
        la: 'Qui prídie quam paterétur, in nocte novíssimae Cenae, accépit panem, tibi grátias agens benedíxit, fregit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_BREAD_WORDS,
      CONSECRATION_BREAD_GENUFLECT,
      CONSECRATION_CHALICE_RUBRIC,
      {
        kind: 'priest',
        es: 'Del mismo modo, acabada la cena, tomó el cáliz, te dio gracias y lo pasó a sus discípulos, diciendo:',
        en: 'In a similar way, when supper was ended, he took the chalice, gave you thanks and gave the chalice to his disciples, saying:',
        la: 'Símili modo, postquam cenátum est, accépit cálicem, tibi grátias egit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_CHALICE_WORDS,
      CONSECRATION_CHALICE_GENUFLECT,
      MEMORIAL_ACCLAMATION,
      {
        kind: 'rubric',
        es: 'Después, el sacerdote, con las manos extendidas, dice:',
        en: 'Then the Priest, with hands extended, says:',
        la: 'Deinde sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Por eso, Padre santo, al celebrar el memorial de Cristo, tu Hijo, nuestro Salvador, anunciamos la obra de tu amor hasta que él venga, y te ofrecemos el pan de vida y el cáliz de bendición.\n\nRenueva, Señor, a tu Iglesia que peregrina en este mundo con la luz del Evangelio; consolida el vínculo de unidad entre los fieles y los pastores de tu pueblo, con nuestro Papa N., nuestro Obispo N. y todo el orden episcopal, para que tu pueblo brille en medio de un mundo dividido por las discordias como signo profético de unidad y de concordia.\n\nAcuérdate de nuestros hermanos que murieron en la paz de Cristo y de todos los difuntos cuya fe sólo tú conociste; admítelos a contemplar la luz de tu rostro y dales la plenitud de la vida en la resurrección. Y terminada nuestra peregrinación por este mundo, concédenos llegar a la morada eterna con santa María, la Virgen Madre de Dios, con su esposo san José, los apóstoles y todos los santos.',
        en: 'Therefore, Holy Father, as we celebrate the memorial of Christ your Son, our Savior, we proclaim the work of your love until he comes again and we offer you the Bread of life and the Chalice of blessing.\n\nBy our partaking of this mystery, almighty Father, give us life through your Spirit, grant that we may be conformed to the image of your Son, and confirm us in the bond of communion together with N. our Pope and N. our Bishop, with all other Bishops, with Priests and Deacons, and with your entire people. Grant that all the faithful of the Church, looking into the signs of the times by the light of faith, may constantly devote themselves to the service of the Gospel.\n\nRemember our brothers and sisters, who have fallen asleep in the peace of your Christ, and all the dead, whose faith you alone have known. Admit them to rejoice in the light of your face, and in the resurrection give them the fullness of life. Grant also to us, when our earthly pilgrimage is done, that we may come to an eternal dwelling place with the Blessed Virgin Mary, Mother of God, with blessed Joseph, her Spouse, with the Apostles and all the Saints.',
        la: 'Mémores ígitur, Pater sancte, Christi Fílii tui, Salvatóris nostri, opus amóris tui annuntiámus donec véniat. Rénova Ecclésiam tuam luce Evangélii; consólida vínculum unitátis inter fidéles et pastóres pópuli tui, cum Papa nostro N. et Epíscopo nostro N.',
      },
      DOXOLOGY_RUBRIC,
      DOXOLOGY_WORDS,
    ],
  },

  diversas3: {
    key: 'diversas3',
    shortLabel: { es: 'Diversas III (Camino)', en: 'Various Needs III', la: 'Pro Variis III' },
    title: {
      es: 'Plegaria para Diversas Necesidades III · Jesús, camino hacia el Padre',
      en: 'Eucharistic Prayer for Various Needs III · Jesus, the Way to the Father',
      la: 'Prex Eucharistica pro Variis Necessitatibus III',
    },
    usage: {
      es: 'Propia para Misas por las familias, acción de gracias o comunidades en peregrinación.',
      en: 'For Masses for families, thanksgiving, or pilgrimages.',
      la: 'Pro familiis, pro gratiarum actione et in peregrinationibus.',
    },
    blocks: [
      {
        kind: 'rubric',
        es: 'El sacerdote, con las manos extendidas, dice:',
        en: 'The Priest, with hands extended, says:',
        la: 'Sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Santo eres en verdad y digno de gloria, Dios que amas a los hombres, que siempre los acompañas en el camino de la vida. Bendito es en verdad tu Hijo, que está presente en medio de nosotros, cuando somos congregados por su amor y nos explica las Escrituras y parte para nosotros el pan.',
        en: 'You are indeed Holy and to be glorified, O God, who love the human race and who always walk with us on the journey of life. Blessed indeed is your Son, present in our midst when we are gathered by his love.',
        la: 'Vere Sanctus es et glória dignus, Deus qui hómines díligis, iísque in via vitae semper adstas.',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y, manteniéndolas extendidas sobre las ofrendas, dice:',
        en: 'He joins his hands and, holding them extended over the offerings, says:',
        la: 'Iungit manus, easque super oblata extendens, dicit:',
      },
      {
        kind: 'priest',
        es: 'Por eso te rogamos, Padre misericordioso, que envíes tu Espíritu Santo para que santifique estos dones del pan y del vino,',
        en: 'Therefore, Father most merciful, we ask that you send forth your Holy Spirit to sanctify these gifts of bread and wine,',
        la: 'Te ígitur, Pater misericors, rogámus ut Spíritum Sanctum emíttas, qui haec dona panis et vini sanctíficet,',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y traza el signo de la cruz sobre el pan y el cáliz juntamente, diciendo:',
        en: 'He joins his hands and makes the Sign of the Cross once over the bread and chalice together, saying:',
        la: 'Iungit manus et signat semel super panem et calicem simul, dicens:',
      },
      {
        kind: 'priest',
        es: 'de manera que se conviertan para nosotros en el Cuerpo y ✠ la Sangre de Jesucristo, nuestro Señor.',
        en: 'that they may become for us the Body and ✠ Blood of our Lord Jesus Christ.',
        la: 'ut nobis Corpus et ✠ Sanguis fiant Dómini nostri Iesu Christi.',
      },
      CONSECRATION_BREAD_RUBRIC,
      {
        kind: 'priest',
        es: 'El cual, la víspera de su Pasión, en la noche de la última Cena, tomó pan, te bendijo, lo partió y lo dio a sus discípulos, diciendo:',
        en: 'On the day before he was to suffer, on the night of the Last Supper, he took bread and said the blessing, broke the bread and gave it to his disciples, saying:',
        la: 'Qui prídie quam paterétur, in nocte novíssimae Cenae, accépit panem, tibi grátias agens benedíxit, fregit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_BREAD_WORDS,
      CONSECRATION_BREAD_GENUFLECT,
      CONSECRATION_CHALICE_RUBRIC,
      {
        kind: 'priest',
        es: 'Del mismo modo, acabada la cena, tomó el cáliz, te dio gracias y lo pasó a sus discípulos, diciendo:',
        en: 'In a similar way, when supper was ended, he took the chalice, gave you thanks and gave the chalice to his disciples, saying:',
        la: 'Símili modo, postquam cenátum est, accépit cálicem, tibi grátias egit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_CHALICE_WORDS,
      CONSECRATION_CHALICE_GENUFLECT,
      MEMORIAL_ACCLAMATION,
      {
        kind: 'rubric',
        es: 'Después, el sacerdote, con las manos extendidas, dice:',
        en: 'Then the Priest, with hands extended, says:',
        la: 'Deinde sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Por eso, Padre santo, al celebrar el memorial de Cristo, tu Hijo, nuestro Salvador, anunciamos la obra de tu amor hasta que él venga, y te ofrecemos el pan de vida y el cáliz de bendición.\n\nHaz, Padre omnipotente, que vivificados por tu Espíritu mediante la comunión en este misterio, nos configuremos a la imagen de tu Hijo y nos fortalezcamos en el vínculo de la comunión con nuestro Papa N., nuestro Obispo N., con todos los obispos, presbíteros y diáconos y con todo tu pueblo. Que todos los fieles de la Iglesia, sabiendo discernir los signos de los tiempos a la luz de la fe, se consagren plenamente al servicio del Evangelio; que estén atentos a las necesidades de todos los hombres para que, participando en sus tristezas y angustias, en sus alegrías y esperanzas, les anuncien fielmente el camino de la salvación.\n\nAcuérdate de nuestros hermanos que se durmieron en la paz de Cristo y de todos los difuntos cuya fe sólo tú conociste; admítelos a contemplar la luz de tu rostro, y concédenos también a nosotros llegar a la morada eterna con santa María, la Virgen Madre de Dios, con su esposo san José, los apóstoles y todos los santos.',
        en: 'Therefore, Holy Father, as we celebrate the memorial of Christ your Son, our Savior, we proclaim the work of your love until he comes again and we offer you the Bread of life and the Chalice of blessing.\n\nGrant, O Lord, that we who are nourished by the Body and Blood of your Son may be filled with his Holy Spirit and become one body, one spirit in Christ. Keep us in communion with N. our Pope and N. our Bishop, with all Bishops, Priests, and Deacons, and with your entire people. Make us attentive to the needs of all, so that sharing their grief and pain, their joy and hope, we may faithfully bring them the good news of salvation and go forward with them along the way of your Kingdom.\n\nRemember our brothers and sisters, who have fallen asleep in the peace of your Christ, and all the dead, whose faith you alone have known. Admit them to rejoice in the light of your face, and grant that we may come to an eternal dwelling place with the Blessed Virgin Mary, Mother of God, with blessed Joseph, her Spouse, with the Apostles and all the Saints.',
        la: 'Mémores ígitur, Pater sancte, Christi Fílii tui, Salvatóris nostri, opus amóris tui annuntiámus donec véniat. Fac ut omnes Ecclésiae fidéles, signa témporum in fidei lúmine perspiciéntes, in servítio Evangélii constánter insístant, una cum Papa nostro N. et Epíscopo nostro N.',
      },
      DOXOLOGY_RUBRIC,
      DOXOLOGY_WORDS,
    ],
  },

  diversas4: {
    key: 'diversas4',
    shortLabel: { es: 'Diversas IV (Caridad)', en: 'Various Needs IV', la: 'Pro Variis IV' },
    title: {
      es: 'Plegaria para Diversas Necesidades IV · Jesús, que pasó haciendo el bien',
      en: 'Eucharistic Prayer for Various Needs IV · Jesus, Who Went About Doing Good',
      la: 'Prex Eucharistica pro Variis Necessitatibus IV',
    },
    usage: {
      es: 'Propia para Misas por los enfermos, los pobres, obras de caridad o en tiempos de necesidad.',
      en: 'For Masses for the sick, the poor, works of charity, or times of need.',
      la: 'Pro infirmis, pauperibus et in qualibet necessitate.',
    },
    blocks: [
      {
        kind: 'rubric',
        es: 'El sacerdote, con las manos extendidas, dice:',
        en: 'The Priest, with hands extended, says:',
        la: 'Sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Santo eres en verdad y digno de gloria, Dios que amas a los hombres, que siempre los acompañas en el camino de la vida. Bendito es en verdad tu Hijo, que está presente en medio de nosotros, cuando somos congregados por su amor y nos explica las Escrituras y parte para nosotros el pan.',
        en: 'You are indeed Holy and to be glorified, O God, who love the human race and who always walk with us on the journey of life. Blessed indeed is your Son, present in our midst when we are gathered by his love.',
        la: 'Vere Sanctus es et glória dignus, Deus qui hómines díligis, iísque in via vitae semper adstas.',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y, manteniéndolas extendidas sobre las ofrendas, dice:',
        en: 'He joins his hands and, holding them extended over the offerings, says:',
        la: 'Iungit manus, easque super oblata extendens, dicit:',
      },
      {
        kind: 'priest',
        es: 'Por eso te rogamos, Padre misericordioso, que envíes tu Espíritu Santo para que santifique estos dones del pan y del vino,',
        en: 'Therefore, Father most merciful, we ask that you send forth your Holy Spirit to sanctify these gifts of bread and wine,',
        la: 'Te ígitur, Pater misericors, rogámus ut Spíritum Sanctum emíttas, qui haec dona panis et vini sanctíficet,',
      },
      {
        kind: 'rubric',
        es: 'Junta las manos y traza el signo de la cruz sobre el pan y el cáliz juntamente, diciendo:',
        en: 'He joins his hands and makes the Sign of the Cross once over the bread and chalice together, saying:',
        la: 'Iungit manus et signat semel super panem et calicem simul, dicens:',
      },
      {
        kind: 'priest',
        es: 'de manera que se conviertan para nosotros en el Cuerpo y ✠ la Sangre de Jesucristo, nuestro Señor.',
        en: 'that they may become for us the Body and ✠ Blood of our Lord Jesus Christ.',
        la: 'ut nobis Corpus et ✠ Sanguis fiant Dómini nostri Iesu Christi.',
      },
      CONSECRATION_BREAD_RUBRIC,
      {
        kind: 'priest',
        es: 'El cual, la víspera de su Pasión, en la noche de la última Cena, tomó pan, te bendijo, lo partió y lo dio a sus discípulos, diciendo:',
        en: 'On the day before he was to suffer, on the night of the Last Supper, he took bread and said the blessing, broke the bread and gave it to his disciples, saying:',
        la: 'Qui prídie quam paterétur, in nocte novíssimae Cenae, accépit panem, tibi grátias agens benedíxit, fregit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_BREAD_WORDS,
      CONSECRATION_BREAD_GENUFLECT,
      CONSECRATION_CHALICE_RUBRIC,
      {
        kind: 'priest',
        es: 'Del mismo modo, acabada la cena, tomó el cáliz, te dio gracias y lo pasó a sus discípulos, diciendo:',
        en: 'In a similar way, when supper was ended, he took the chalice, gave you thanks and gave the chalice to his disciples, saying:',
        la: 'Símili modo, postquam cenátum est, accépit cálicem, tibi grátias egit, dedítque discípulis suis, dicens:',
      },
      CONSECRATION_CHALICE_WORDS,
      CONSECRATION_CHALICE_GENUFLECT,
      MEMORIAL_ACCLAMATION,
      {
        kind: 'rubric',
        es: 'Después, el sacerdote, con las manos extendidas, dice:',
        en: 'Then the Priest, with hands extended, says:',
        la: 'Deinde sacerdos, manibus extensis, dicit:',
      },
      {
        kind: 'priest',
        es: 'Por eso, Padre santo, al celebrar el memorial de Cristo, tu Hijo, nuestro Salvador, anunciamos la obra de tu amor hasta que él venga, y te ofrecemos el pan de vida y el cáliz de bendición.\n\nPerfecciona a tu Iglesia, Señor, en la fe y en la caridad, con nuestro Papa N., nuestro Obispo N., con todos los obispos, presbíteros y diáconos y con todo el pueblo que tú has adquirido. Abre nuestros ojos para que conozcamos las necesidades de los hermanos; inspíranos las palabras y las obras para confortar a los que están cansados y agobiados; haz que les sirvamos con sinceridad, siguiendo el ejemplo y el mandato de Cristo. Que tu Iglesia sea un vivo testimonio de verdad y libertad, de paz y justicia, para que todos los hombres se animen con una nueva esperanza.\n\nAcuérdate de nuestros hermanos que murieron en la paz de Cristo y de todos los difuntos cuya fe sólo tú conociste; admítelos a contemplar la luz de tu rostro, y concédenos también a nosotros llegar a la morada eterna con santa María, la Virgen Madre de Dios, con su esposo san José, los apóstoles y todos los santos.',
        en: 'Therefore, Holy Father, as we celebrate the memorial of Christ your Son, our Savior, we proclaim the work of your love until he comes again and we offer you the Bread of life and the Chalice of blessing.\n\nBring your Church, O Lord, to perfect faith and charity, together with N. our Pope and N. our Bishop, with all Bishops, Priests, and Deacons, and the entire people you have made your own. Open our eyes to the needs of our brothers and sisters; inspire in us words and actions to comfort those who labor and are burdened. Make us serve them truly, after the example of Christ and at his command. And may your Church stand as a living witness to truth and freedom, to peace and justice, that all people may be raised up to a new hope.\n\nRemember our brothers and sisters, who have fallen asleep in the peace of your Christ, and all the dead, whose faith you alone have known. Admit them to rejoice in the light of your face, and grant that we may come to an eternal dwelling place with the Blessed Virgin Mary, Mother of God, with blessed Joseph, her Spouse, with the Apostles and all the Saints.',
        la: 'Mémores ígitur, Pater sancte, Christi Fílii tui, Salvatóris nostri, opus amóris tui annuntiámus donec véniat. Aperi óculos nostros ad fratrum necessitátes cognoscéndas; verba et ópera nobis inspíra ad eos confortándos qui labórant et oneráti sunt, una cum Papa nostro N. et Epíscopo nostro N.',
      },
      DOXOLOGY_RUBRIC,
      DOXOLOGY_WORDS,
    ],
  },
};
