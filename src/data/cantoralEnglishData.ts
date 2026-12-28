import { Cantico } from '../types/liturgia';

/**
 * Traditional Catholic English Hymnal (USCCB / Public-Domain Liturgical Repertoire)
 * Organized by Liturgical Season & Moment of Mass, with transposable guitar chords
 * and direct YouTube choir search links.
 */
export const CANTICOS_ENGLISH: Cantico[] = [
  // ===================== CHRISTMAS =====================
  {
    id: 'en-nav-adeste',
    titulo: 'O Come, All Ye Faithful (Adeste Fideles)',
    momento: 'Entrada',
    tiempo: 'Christmas / Epiphany · Navidad',
    tonalidad: 'G Major (G)',
    acordes: 'G - D - Em - C - D7 - G',
    autor: 'John Francis Wade (tr. Frederick Oakeley)',
    youtubeQuery: 'O Come All Ye Faithful catholic choir hymn',
    letra: `VERSE 1
(G) O come, all ye (D) faithful, (G) joyful and tri(C)um(D)phant,
O (Em) come ye, O (D) come ye to (A7) Bethle(D)hem.
(G) Come and be(C)hold him, (G) born the King of (D) an(Em)gels:

CHORUS
(G) O come, let us adore him, (G) O come, let us a(D)dore him,
(C) O come, let us a(D)dore him, (G) Christ the (D7) Lord!

VERSE 2
(G) Sing, choirs of (D) angels, (G) sing in exul(C)ta(D)tion,
O (Em) sing, all ye (D) citizens of (A7) heav’n a(D)bove!
(G) Glory to (C) God, all (G) glory in the (D) high(Em)est:`,
  },
  {
    id: 'en-nav-angels-gloria',
    titulo: 'Angels We Have Heard on High',
    momento: 'Gloria',
    tiempo: 'Christmas · Navidad',
    tonalidad: 'F Major (F)',
    acordes: 'F - C7 - Dm - Bb - C - F',
    autor: 'Traditional French Carol',
    youtubeQuery: 'Angels We Have Heard on High catholic choir',
    letra: `VERSE 1
(F) Angels we have (C7) heard on (F) high,
sweetly (C7) singing o’er the (F) plains,
and the mountains (C7) in re(F)ply
echo(C7)ing their joyous (F) strains.

CHORUS
(F) Glo(Dm)o(Gm)o(C7)o(F)o(Bb)o(C)ria in ex(F)celsis (C) De(F)o!
(F) Glo(Dm)o(Gm)o(C7)o(F)o(Bb)o(C)ria in ex(F)celsis (C7) De(F)o!

VERSE 2
(F) Come to Bethle(C7)hem and (F) see
him whose (C7) birth the angels (F) sing;
come, adore on (C7) bended (F) knee
Christ the (C7) Lord, the newborn (F) King.`,
  },
  {
    id: 'en-nav-what-child',
    titulo: 'What Child Is This? (Greensleeves)',
    momento: 'Ofertorio',
    tiempo: 'Christmas / Epiphany · Navidad',
    tonalidad: 'E minor (Em)',
    acordes: 'Em - G - D - Bm - B7 - Em',
    autor: 'William Chatterton Dix',
    youtubeQuery: 'What Child Is This Greensleeves catholic choir',
    letra: `VERSE 1
(Em) What Child is (G) this, who, (D) laid to rest,
on (Em) Mary’s lap is (B7) sleeping?
Whom (Em) angels (G) greet with (D) anthems sweet,
while (Em) shepherds (B7) watch are (Em) keeping?

CHORUS
(G) This, this is (D) Christ the King,
whom (Em) shepherds guard and (B7) angels sing;
(G) haste, haste to (D) bring him laud,
the (Em) Babe, the (B7) Son of (Em) Mary.

VERSE 2
(Em) So bring him (G) incense, (D) gold, and myrrh,
come, (Em) peasant, king, to (B7) own him;
the (Em) King of (G) kings sal(D)vation brings,
let (Em) loving (B7) hearts en(Em)throne him.`,
  },
  {
    id: 'en-nav-silent-night',
    titulo: 'Silent Night, Holy Night',
    momento: 'Comunión',
    tiempo: 'Christmas · Navidad',
    tonalidad: 'C Major (C)',
    acordes: 'C - G7 - F - C',
    autor: 'Franz Xaver Gruber / Joseph Mohr',
    youtubeQuery: 'Silent Night Holy Night catholic choir',
    letra: `VERSE 1
(C) Silent night, holy night,
(G7) all is calm, all is (C) bright
(F) round yon Virgin (C) Mother and Child,
(F) holy Infant so (C) tender and mild,
(G7) sleep in heavenly (C) peace,
(C) sleep in (G7) heavenly (C) peace.

VERSE 2
(C) Silent night, holy night,
(G7) Son of God, love’s pure (C) light,
(F) radiant beams from (C) thy holy face,
(F) with the dawn of re(C)deeming grace,
(G7) Jesus, Lord, at thy (C) birth,
(C) Jesus, (G7) Lord, at thy (C) birth.`,
  },
  {
    id: 'en-nav-joy-to-the-world',
    titulo: 'Joy to the World',
    momento: 'Salida',
    tiempo: 'Christmas · Navidad',
    tonalidad: 'D Major (D)',
    acordes: 'D - G - A7 - D',
    autor: 'Isaac Watts / Lowell Mason',
    youtubeQuery: 'Joy to the World catholic choir hymn',
    letra: `VERSE 1
(D) Joy to the world, the (G) Lord is (A7) come!
Let (G) earth re(A7)ceive her (D) King;
let every heart pre(D)pare him room,
and heaven and nature sing,
and (A7) heaven and nature sing,
and (D) heaven, and (G) heaven and (A7) nature (D) sing.

VERSE 2
(D) He rules the world with (G) truth and (A7) grace,
and (G) makes the (A7) nations (D) prove
the glories of his righteousness,
and wonders of his love.`,
  },

  // ===================== ADVENT =====================
  {
    id: 'en-adv-emmanuel',
    titulo: 'O Come, O Come, Emmanuel',
    momento: 'Entrada',
    tiempo: 'Advent · Adviento',
    tonalidad: 'E minor (Em)',
    acordes: 'Em - G - D - Am - B7 - Em',
    autor: 'Veni, Veni Emmanuel (tr. J. M. Neale)',
    youtubeQuery: 'O Come O Come Emmanuel catholic choir',
    letra: `VERSE 1
(Em) O come, O come, Em(G)man(D)uel,
(Am) and ransom cap(Em)tive (B7) Is(Em)rael,
that (Am) mourns in lone(Em)ly ex(D)ile here
un(Em)til the Son of (B7) God ap(Em)pear.

CHORUS
(D) Rejoice! Re(Em)joice! (Am) Emman(D)uel
(G) shall come to thee, (Am) O (B7) Isra(Em)el!

VERSE 2
(Em) O come, thou Wis(G)dom from (D) on high,
(Am) who ord’rest all (Em) things (B7) might(Em)ily;
to (Am) us the path (Em) of know(D)ledge show,
and (Em) teach us in (B7) her ways to (Em) go.`,
  },
  {
    id: 'en-adv-creator-stars',
    titulo: 'Creator of the Stars of Night (Conditor Alme Siderum)',
    momento: 'Ofertorio',
    tiempo: 'Advent · Adviento',
    tonalidad: 'D minor (Dm)',
    acordes: 'Dm - C - F - Gm - A7 - Dm',
    autor: '7th-Century Latin Office Hymn',
    youtubeQuery: 'Creator of the Stars of Night catholic hymn choir',
    letra: `VERSE 1
(Dm) Creator of the (C) stars of (Dm) night,
your people’s ever(F)lasting (C) light,
O (Gm) Christ, Redeemer (Dm) of us (C) all,
we (Gm) pray you hear (A7) us when we (Dm) call.

VERSE 2
(Dm) When this old world drew (C) on toward (Dm) night,
you came, but not in (F) splendor (C) bright,
not (Gm) as a monarch, (Dm) but the (C) child
of (Gm) Mary, blameless (A7) mother (Dm) mild.`,
  },
  {
    id: 'en-adv-come-long-expected',
    titulo: 'Come, Thou Long-Expected Jesus',
    momento: 'Salida',
    tiempo: 'Advent · Adviento',
    tonalidad: 'F Major (F)',
    acordes: 'F - C - Dm - Bb - C7 - F',
    autor: 'Charles Wesley',
    youtubeQuery: 'Come Thou Long Expected Jesus catholic choir',
    letra: `VERSE 1
(F) Come, thou long-ex(C)pected (Dm) Jesus,
(Bb) born to set thy (C) people (F) free;
from our fears and (C) sins re(Dm)lease us,
(Bb) let us find our (C7) rest in (F) thee.

VERSE 2
(F) Born thy people (C) to de(Dm)liver,
(Bb) born a child and (C) yet a (F) King,
born to reign in (C) us for(Dm)ever,
(Bb) now thy gracious (C7) kingdom (F) bring.`,
  },

  // ===================== LENT & HOLY WEEK =====================
  {
    id: 'en-cua-forty-days',
    titulo: 'Lord, Who Throughout These Forty Days',
    momento: 'Entrada',
    tiempo: 'Lent · Cuaresma',
    tonalidad: 'D minor (Dm)',
    acordes: 'Dm - F - C - Gm - A7 - Dm',
    autor: 'Claudia F. Hernaman',
    youtubeQuery: 'Lord Who Throughout These Forty Days catholic choir',
    letra: `VERSE 1
(Dm) Lord, who throughout these (F) forty (C) days
for (Gm) us did fast and (A7) pray,
(Dm) teach us with you to (F) mourn our (C) sins
and (Gm) close by (A7) you to (Dm) stay.

VERSE 2
(Dm) Abide with us, that (F) so, this (C) life
of (Gm) suffering over(A7)past,
an (Dm) Easter of un(F)ending (C) joy
we (Gm) may at(A7)tain at (Dm) last.`,
  },
  {
    id: 'en-cua-sacred-head',
    titulo: 'O Sacred Head, Surrounded',
    momento: 'Comunión',
    tiempo: 'Lent / Holy Week · Cuaresma',
    tonalidad: 'C Major (C)',
    acordes: 'C - Am - Dm - G7 - E7 - Am',
    autor: 'Salve Caput Cruentatum / J. S. Bach',
    youtubeQuery: 'O Sacred Head Surrounded catholic choir',
    letra: `VERSE 1
(Am) O Sacred Head, sur(Dm)rounded
by (G) crown of piercing (C) thorn!
O (Am) bleeding Head, so (E7) wounded,
re(Am)viled and put to (E7) scorn!
Our (C) sins have marred the (G) glory
of (F) thy most holy (C) face,
yet (Dm) angel hosts a(Am)dore thee
and (E7) tremble as they (Am) gaze.`,
  },
  {
    id: 'en-cua-all-glory-laud',
    titulo: 'All Glory, Laud, and Honor',
    momento: 'Salida',
    tiempo: 'Lent / Palm Sunday · Cuaresma',
    tonalidad: 'C Major (C)',
    acordes: 'C - G - F - Am - G7 - C',
    autor: 'St. Theodulph of Orleans',
    youtubeQuery: 'All Glory Laud and Honor catholic choir',
    letra: `CHORUS
(C) All glory, laud, and (G) honor
to (F) thee, Re(G)deemer, (C) King!
To whom the lips of (G) children
made (F) sweet ho(G7)sannas (C) ring.

VERSE 1
(C) Thou art the King of (Am) Israel,
thou (F) David’s royal (G) Son,
who (C) in the Lord’s Name (Am) comest,
the (F) King and (G7) Blessed (C) One.`,
  },

  // ===================== EASTER & PENTECOST =====================
  {
    id: 'en-pas-jesus-risen',
    titulo: 'Jesus Christ Is Risen Today',
    momento: 'Entrada',
    tiempo: 'Easter · Pascua',
    tonalidad: 'C Major (C)',
    acordes: 'C - F - G - Am - G7 - C',
    autor: 'Surrexit Christus Hodie (14th c.)',
    youtubeQuery: 'Jesus Christ Is Risen Today catholic choir organ',
    letra: `VERSE 1
(C) Jesus Christ is (F) ris’n to(C)day, (F) Al(G)le(C)luia!
(F) Our triumphant (C) holy (G) day, (F) Al(G)le(C)luia!
(G) Who did once up(C)on the (G) cross, (Am) Al(D7)le(G)luia!
(C) Suffer to re(F)deem our (G) loss. (F) Al(G)le(C)luia!

VERSE 2
(C) Hymns of praise then (F) let us (C) sing, (F) Al(G)le(C)luia!
(F) Unto Christ, our (C) heav’nly (G) King, (F) Al(G)le(C)luia!
(G) Who endured the (C) cross and (G) grave, (Am) Al(D7)le(G)luia!
(C) Sinners to re(F)deem and (G) save. (F) Al(G)le(C)luia!`,
  },
  {
    id: 'en-pas-alleluia-sing-jesus',
    titulo: 'Alleluia! Sing to Jesus',
    momento: 'Comunión',
    tiempo: 'Easter / Ordinary Time · Pascua',
    tonalidad: 'F Major (F)',
    acordes: 'F - C - Dm - Bb - C7 - F',
    autor: 'William Chatterton Dix (Hyfrydol)',
    youtubeQuery: 'Alleluia Sing to Jesus Hyfrydol catholic choir',
    letra: `VERSE 1
(F) Alleluia! (C) Sing to (Dm) Jesus!
(Bb) His the scepter, (C) his the (F) throne;
Alleluia! (C) His the (Dm) triumph,
(Bb) his the victo(C7)ry a(F)lone.
(Dm) Hark! The songs of (Am) peaceful (Bb) Zion
(F) thunder like a (C) mighty (Dm) flood:
(F) “Jesus out of (C) every (Dm) nation
(Bb) has redeemed us (C7) by his (F) blood.”`,
  },
  {
    id: 'en-pas-come-holy-ghost',
    titulo: 'Come, Holy Ghost (Veni Creator Spiritus)',
    momento: 'Entrada',
    tiempo: 'Easter / Pentecost · Pascua / Confirmación',
    tonalidad: 'D Major (D)',
    acordes: 'D - A - Bm - G - A7 - D',
    autor: 'Rabanus Maurus (tr. Edward Caswall)',
    youtubeQuery: 'Come Holy Ghost Creator Blest catholic choir',
    letra: `VERSE 1
(D) Come, Holy (A) Ghost, Cre(Bm)ator (G) blest,
and (D) in our (G) hearts take (A7) up thy (D) rest;
come with thy (A) grace and (Bm) heav’nly (G) aid
to (D) fill the (A7) hearts which thou hast (D) made.

VERSE 2
(D) O Comfort(A)er, to (Bm) thee we (G) cry,
thou (D) heav’nly (G) gift of (A7) God most (D) high;
thou font of (A) life and (Bm) fire of (G) love,
and (D) sweet a(A7)nointing from a(D)bove.`,
  },

  // ===================== ORDINARY OF THE MASS (USCCB) =====================
  {
    id: 'en-ord-kyrie',
    titulo: 'Lord, Have Mercy (Kyrie Eleison)',
    momento: 'Kyrie',
    tiempo: 'All Seasons · Todos los tiempos',
    tonalidad: 'D minor (Dm)',
    acordes: 'Dm - C - Bb - A7 - Dm',
    autor: 'Roman Missal (USCCB)',
    youtubeQuery: 'Kyrie Eleison Lord have mercy catholic Mass setting',
    letra: `(Dm) Lord, have (C) mercy. (Bb) Lord, have (A7) mercy.
(Dm) Christ, have (C) mercy. (Bb) Christ, have (A7) mercy.
(Dm) Lord, have (C) mercy. (Bb) Lord, have (A7) mer(Dm)cy.`,
  },
  {
    id: 'en-ord-gloria',
    titulo: 'Glory to God in the Highest (USCCB)',
    momento: 'Gloria',
    tiempo: 'Sundays & Solemnities · Solemnidades y Fiestas',
    tonalidad: 'G Major (G)',
    acordes: 'G - C - D - Em - C - D7 - G',
    autor: 'Roman Missal (USCCB)',
    youtubeQuery: 'Glory to God in the highest Mass of Renewal catholic',
    letra: `CHORUS
(G) Glory to God in the (C) highest,
and on (D) earth peace to people of (G) good will.

VERSE 1
(Em) We praise you, we (C) bless you,
we a(G)dore you, we (D) glorify you,
we give you (Em) thanks for your great (C) glory,
Lord God, (D7) heavenly King, O God, almighty (G) Father.`,
  },
  {
    id: 'en-ord-sanctus',
    titulo: 'Holy, Holy, Holy (Sanctus — USCCB)',
    momento: 'Santo',
    tiempo: 'All Seasons · Todos los tiempos',
    tonalidad: 'E minor (Em)',
    acordes: 'Em - D - C - B7 - Em',
    autor: 'Roman Missal (USCCB)',
    youtubeQuery: 'Holy Holy Holy Lord God of Hosts catholic Mass',
    letra: `(Em) Holy, Holy, (D) Holy Lord God of (C) hosts.
Heaven and (D) earth are full of your (B7) glory.
(Em) Hosanna in the (D) highest.
(C) Blessed is he who comes in the name of the (B7) Lord.
(Em) Hosanna (D) in the (C) high(B7)est.`,
  },
  {
    id: 'en-ord-agnus',
    titulo: 'Lamb of God (Agnus Dei — USCCB)',
    momento: 'Cordero',
    tiempo: 'All Seasons · Todos los tiempos',
    tonalidad: 'A minor (Am)',
    acordes: 'Am - Dm - G - C - E7 - Am',
    autor: 'Roman Missal (USCCB)',
    youtubeQuery: 'Lamb of God you take away the sins of the world Mass',
    letra: `(Am) Lamb of God, you take a(Dm)way the sins of the world,
(G) have mercy on (C) us. (E7) (Twice)

(Am) Lamb of God, you take a(Dm)way the sins of the world,
(G) grant us (E7) peace, grant us (Am) peace.`,
  },

  // ===================== ORDINARY TIME & EUCHARIST =====================
  {
    id: 'en-ord-holy-holy',
    titulo: 'Holy, Holy, Holy! Lord God Almighty',
    momento: 'Entrada',
    tiempo: 'Ordinary Time · Tiempo Ordinario',
    tonalidad: 'D Major (D)',
    acordes: 'D - Bm - A - G - D',
    autor: 'Reginald Heber / John B. Dykes (Nicaea)',
    youtubeQuery: 'Holy Holy Holy Lord God Almighty catholic choir',
    letra: `VERSE 1
(D) Holy, (Bm) holy, (A) holy! (D) Lord (G) God Al(D)mighty!
(A) Early in the (Bm) morning our (A) song shall rise to (A7) thee.
(D) Holy, (Bm) holy, (A) holy! (D) Merciful and (G) mighty!
(Bm) God in three (A) Persons, (G) blessed (A7) Trini(D)ty!`,
  },
  {
    id: 'en-ord-amazing-grace',
    titulo: 'Amazing Grace',
    momento: 'Ofertorio',
    tiempo: 'Ordinary Time / Funerals · Tiempo Ordinario / Exequias',
    tonalidad: 'G Major (G)',
    acordes: 'G - C - D7 - Em - G',
    autor: 'John Newton (New Britain)',
    youtubeQuery: 'Amazing Grace catholic choir hymn',
    letra: `VERSE 1
(G) Amazing grace! How (C) sweet the (G) sound
that saved a wretch like (D7) me!
I (G) once was lost, but (C) now am (G) found;
was (Em) blind, but (D7) now I (G) see.

VERSE 2
(G) Through many dangers, (C) toils, and (G) snares,
I have already (D7) come;
’tis (G) grace hath brought me (C) safe thus (G) far,
and (Em) grace will (D7) lead me (G) home.`,
  },
  {
    id: 'en-ord-soul-of-my-savior',
    titulo: 'Soul of My Savior (Anima Christi)',
    momento: 'Comunión',
    tiempo: 'Ordinary Time / Eucharist · Tiempo Ordinario / Eucaristía',
    tonalidad: 'F Major (F)',
    acordes: 'F - Bb - C - Dm - C7 - F',
    autor: '14th-Century Eucharistic Hymn',
    youtubeQuery: 'Soul of My Savior sanctify my breast catholic choir',
    letra: `VERSE 1
(F) Soul of my (Bb) Savior, (C) sanctify my (F) breast;
(Dm) Body of (Bb) Christ, be (C) thou my saving (F) guest;
(Bb) Blood of my (C) Savior, (F) bathe me in thy (Dm) tide,
(Gm) wash me with (C7) water flowing from thy (F) side.`,
  },
  {
    id: 'en-ord-tantum-ergo',
    titulo: 'Down in Adoration Falling (Tantum Ergo)',
    momento: 'Comunión',
    tiempo: 'All Seasons / Eucharist · Todos los tiempos / Eucaristía',
    tonalidad: 'G Major (G)',
    acordes: 'G - D - Em - C - D7 - G',
    autor: 'St. Thomas Aquinas (tr. Edward Caswall)',
    youtubeQuery: 'Down in Adoration Falling Tantum Ergo catholic choir',
    letra: `VERSE 1
(G) Down in ado(D)ration (Em) falling,
(C) lo! the (G) sacred (D7) Host we (G) hail;
lo! o’er ancient (D) forms de(Em)parting,
(C) newer (G) rites of (D7) grace pre(G)vail;
faith for all de(D)fects sup(Em)plying,
(C) where the (G) feeble (D7) senses (G) fail.`,
  },
  {
    id: 'en-ord-holy-god',
    titulo: 'Holy God, We Praise Thy Name (Te Deum)',
    momento: 'Salida',
    tiempo: 'Ordinary Time / Solemnities · Tiempo Ordinario',
    tonalidad: 'F Major (F)',
    acordes: 'F - C - Dm - Bb - C7 - F',
    autor: 'Ignaz Franz (tr. Clarence Walworth)',
    youtubeQuery: 'Holy God We Praise Thy Name catholic choir organ',
    letra: `VERSE 1
(F) Holy God, we (C) praise thy (F) name;
(Bb) Lord of (C) all, we (F) bow be(C)fore thee!
(F) All on earth thy (C) scepter (F) claim,
(Bb) all in (C) heav’n a(F)bove a(C)dore thee;
(Dm) infinite thy (C) vast do(F)main,
(Bb) ever(F)lasting (C7) is thy (F) reign.`,
  },

  // ===================== MARIAN =====================
  {
    id: 'en-mar-immaculate-mary',
    titulo: 'Immaculate Mary (Lourdes Hymn)',
    momento: 'Mariano',
    tiempo: 'Marian / Our Lady of Guadalupe · Mariano',
    tonalidad: 'G Major (G)',
    acordes: 'G - C - D7 - G',
    autor: 'Traditional Lourdes Hymn',
    youtubeQuery: 'Immaculate Mary Lourdes hymn catholic choir',
    letra: `VERSE 1
(G) Immaculate Mary, thy (D7) praises we (G) sing;
who reignest in splendor with (D7) Jesus our (G) King.

CHORUS
(C) Ave, (G) Ave, (D7) Ave, Ma(G)ria!
(C) Ave, (G) Ave, (D7) Ave, Ma(G)ria!

VERSE 2
(G) In heaven the blessed thy (D7) glory pro(G)claim;
on earth we, thy children, in(D7)voke thy fair (G) name.`,
  },
  {
    id: 'en-mar-hail-holy-queen',
    titulo: 'Hail, Holy Queen Enthroned Above (Salve Regina)',
    momento: 'Mariano',
    tiempo: 'Marian · Mariano',
    tonalidad: 'C Major (C)',
    acordes: 'C - F - G7 - Am - C',
    autor: 'Salve Regina Coelitum',
    youtubeQuery: 'Hail Holy Queen Enthroned Above catholic choir',
    letra: `VERSE 1
(C) Hail, holy (F) Queen en(G7)throned a(C)bove, (F) O (G) Ma(C)ria!
Hail, Mother (F) of mer(G7)cy and of (C) love, (F) O (G) Ma(C)ria!

CHORUS
(G) Triumph, all ye (C) cherubim,
(G) sing with us, ye (C) seraphim;
(F) heav’n and (C) earth re(F)sound the (G) hymn:
(C) Salve, (F) Salve, (G7) Salve, Re(C)gina!`,
  },

  // ===================== FUNERALS =====================
  {
    id: 'en-exeq-king-of-love',
    titulo: 'The King of Love My Shepherd Is (Psalm 23)',
    momento: 'Comunión',
    tiempo: 'Funerals / Ordinary Time · Exequias',
    tonalidad: 'G Major (G)',
    acordes: 'G - Em - C - D7 - G',
    autor: 'Henry W. Baker (St. Columba)',
    youtubeQuery: 'The King of Love My Shepherd Is catholic choir',
    letra: `VERSE 1
(G) The King of (Em) love my (C) Shepherd (G) is,
whose (Em) goodness (C) faileth (D7) never;
I (G) nothing (Em) lack if (C) I am (G) his
and (C) he is (D7) mine for(G)ever.

VERSE 2
(G) In death’s dark (Em) vale I (C) fear no (G) ill
with (Em) thee, dear (C) Lord, be(D7)side me;
thy (G) rod and (Em) staff my (C) comfort (G) still,
thy (C) cross be(D7)fore to (G) guide me.`,
  },
  {
    id: 'en-exeq-in-paradisum',
    titulo: 'May the Angels Lead You into Paradise (In Paradisum)',
    momento: 'Salida',
    tiempo: 'Funerals · Exequias',
    tonalidad: 'D minor (Dm)',
    acordes: 'Dm - Gm - A7 - Dm',
    autor: 'Order of Christian Funerals (USCCB)',
    youtubeQuery: 'In Paradisum May the angels lead you into paradise catholic',
    letra: `ANTIPHON
(Dm) May the angels lead you into (Gm) paradise;
may the (A7) martyrs come to welcome (Dm) you
and take you to the (Gm) holy city,
the new and e(A7)ternal Jerusa(Dm)lem.

VERSE
(Dm) May choirs of angels (Gm) welcome you,
and where (A7) Lazarus is poor no (Dm) longer
may you find e(Gm)ternal (A7) rest, eternal (Dm) rest.`,
  },
];
