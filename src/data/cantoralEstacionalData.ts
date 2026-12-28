import { Cantico, LiturgicalColor } from '../types/liturgia';

export type SeasonFilterId =
  | 'todos'
  | 'navidad'
  | 'adviento'
  | 'cuaresma'
  | 'pascua'
  | 'ordinario'
  | 'mariano'
  | 'exequias';

export interface SeasonMeta {
  id: SeasonFilterId;
  es: string;
  en: string;
  color: LiturgicalColor;
}

export const SEASON_FILTERS: SeasonMeta[] = [
  { id: 'navidad', es: 'Navidad', en: 'Christmas', color: 'Blanco' },
  { id: 'adviento', es: 'Adviento', en: 'Advent', color: 'Morado' },
  { id: 'cuaresma', es: 'Cuaresma', en: 'Lent', color: 'Morado' },
  { id: 'pascua', es: 'Pascua y Pentecostés', en: 'Easter & Pentecost', color: 'Blanco' },
  { id: 'ordinario', es: 'Tiempo Ordinario', en: 'Ordinary Time', color: 'Verde' },
  { id: 'mariano', es: 'Mariano y Guadalupe', en: 'Marian & Guadalupe', color: 'Blanco' },
  { id: 'exequias', es: 'Exequias y Difuntos', en: 'Funerals', color: 'Morado' },
  { id: 'todos', es: 'Todo el Repertorio', en: 'Full Repertoire', color: 'Blanco' },
];

export function detectSeasonFromLiturgicalTime(tiempo?: string, celebracion?: string): SeasonFilterId {
  const t = `${tiempo || ''} ${celebracion || ''}`.toLowerCase();
  if (
    t.includes('navidad') ||
    t.includes('christmas') ||
    t.includes('epifan') ||
    t.includes('epiphany') ||
    t.includes('bautismo del señor') ||
    t.includes('baptism of the lord') ||
    t.includes('sagrada familia') ||
    t.includes('holy family')
  ) {
    return 'navidad';
  }
  if (t.includes('adviento') || t.includes('advent')) return 'adviento';
  if (
    t.includes('cuaresma') ||
    t.includes('lent') ||
    t.includes('semana santa') ||
    t.includes('holy week') ||
    t.includes('pasión') ||
    t.includes('passion') ||
    t.includes('triduo') ||
    t.includes('triduum')
  ) {
    return 'cuaresma';
  }
  if (
    t.includes('pascua') ||
    t.includes('easter') ||
    t.includes('pentecost') ||
    t.includes('ascensi')
  ) {
    return 'pascua';
  }
  return 'ordinario';
}

export function matchCantoSeason(c: Cantico, season: SeasonFilterId): boolean {
  if (season === 'todos') return true;
  const t = (c.tiempo || '').toLowerCase();
  const m = (c.momento || '').toLowerCase();
  const isOrdinarioMisa =
    m.includes('kyrie') ||
    m.includes('santo') ||
    m.includes('sanctus') ||
    m.includes('cordero') ||
    m.includes('agnus') ||
    ((m.includes('gloria') || m.includes('glory')) && season !== 'adviento' && season !== 'cuaresma');

  if ((t.includes('todos los tiempos') || t.includes('all seasons')) && isOrdinarioMisa) return true;

  switch (season) {
    case 'navidad':
      return (
        t.includes('navidad') ||
        t.includes('christmas') ||
        t.includes('epifan') ||
        t.includes('epiphany') ||
        ((m.includes('gloria') || m.includes('glory')) &&
          (t.includes('solemnidades') || t.includes('solemnities') || t.includes('sundays')))
      );
    case 'adviento':
      return t.includes('adviento') || t.includes('advent');
    case 'cuaresma':
      return (
        t.includes('cuaresma') ||
        t.includes('lent') ||
        t.includes('semana santa') ||
        t.includes('holy week') ||
        t.includes('peniten') ||
        t.includes('passion')
      );
    case 'pascua':
      return (
        t.includes('pascua') ||
        t.includes('easter') ||
        t.includes('pentecost') ||
        ((m.includes('gloria') || m.includes('glory')) &&
          (t.includes('solemnidades') || t.includes('solemnities') || t.includes('sundays')))
      );
    case 'ordinario':
      return (
        t.includes('ordinario') ||
        t.includes('ordinary') ||
        t.includes('todos los tiempos') ||
        t.includes('all seasons') ||
        t.includes('eucarist') ||
        t.includes('eucharist')
      );
    case 'mariano':
      return (
        t.includes('mariano') ||
        t.includes('marian') ||
        t.includes('guadalupe') ||
        m.includes('mariano') ||
        m.includes('marian')
      );
    case 'exequias':
      return (
        t.includes('exequias') ||
        t.includes('difunto') ||
        t.includes('funeral') ||
        t.includes('requiem') ||
        t.includes('all souls')
      );
    default:
      return true;
  }
}

/**
 * Repertorio Litúrgico Estacional (Tradición Litúrgica Mexicana / CEM).
 * Textos tradicionales y esquemas de coro con cifrado armónico transportable
 * y búsqueda directa en YouTube para ensayo coral.
 */
export const CANTICOS_ESTACIONALES: Cantico[] = [
  // ===================== NAVIDAD Y EPIFANÍA =====================
  {
    id: 'nav-adeste-fideles',
    titulo: 'Venid, Fieles Todos (Adeste Fideles)',
    momento: 'Entrada',
    tiempo: 'Tiempo de Navidad / Epifanía',
    tonalidad: 'Sol Mayor (G)',
    acordes: 'G - D - Em - C - D7 - G',
    autor: 'Tradicional (John Francis Wade)',
    youtubeQuery: 'Venid fieles todos Adeste Fideles coro catolico',
    letra: `ESTROFA 1
(G) Venid, fieles (D) todos, a (G) Belén mar(C)che(D)mos,
de (Em) gozo triun(D)fantes, (A7) llenos de a(D)mor.
(G) Y al Rey de los (C) cielos (G) contem(D)plar po(Em)dre(D)mos:

CORO
(G) Venid y adoremos, (G) venid y ado(D)remos,
(C) venid y ado(D)remos a (G) Cristo el (D7) Se(G)ñor.

ESTROFA 2
(G) En pobre pe(D)sebre (G) yace recli(C)na(D)do,
al (Em) hombre ofre(D)ciendo (A7) eternal sal(D)vación.
(G) El santo Me(C)sías, (G) Verbo en(D)car(Em)na(D)do.`,
  },
  {
    id: 'nav-gloria-angeles',
    titulo: 'Ángeles Cantando Están (Gloria in Excelsis Deo)',
    momento: 'Gloria',
    tiempo: 'Tiempo de Navidad',
    tonalidad: 'Fa Mayor (F)',
    acordes: 'F - C7 - Dm - Bb - C - F',
    autor: 'Tradicional Navideño',
    youtubeQuery: 'Angeles cantando estan Gloria in excelsis Deo coro',
    letra: `ESTROFA 1
(F) Ángeles can(C7)tando es(F)tán
tan dul(C7)císima can(F)ción;
las mon(C7)tañas su eco (F) dan
como (C7) fiel contesta(F)ción.

CORO
(F) Glo(Dm)o(Gm)o(C7)o(F)o(Bb)o(C)ria in ex(F)celsis (C) De(F)o.
(F) Glo(Dm)o(Gm)o(C7)o(F)o(Bb)o(C)ria in ex(F)celsis (C7) De(F)o.

ESTROFA 2
(F) Los pas(C7)tores sin ce(F)sar
sus can(C7)tares dan a (F) Dios;
cuán glo(C7)rioso es el can(F)tar
de su (C7) melodiosa (F) voz.`,
  },
  {
    id: 'nav-vamos-pastores',
    titulo: 'Vamos, Pastores, Vamos',
    momento: 'Entrada',
    tiempo: 'Tiempo de Navidad',
    tonalidad: 'Re menor (Dm)',
    acordes: 'Dm - A7 - Gm - C7 - F',
    autor: 'Tradicional Navideño',
    youtubeQuery: 'Vamos pastores vamos a Belen villancico coro',
    letra: `CORO
(Dm) Vamos, pastores, vamos, vamos a Be(A7)lén,
a ver en aquel Niño la gloria del E(Dm)dén,
a ver en aquel Niño la (A7) gloria del E(Dm)dén,
la gloria del E(A7)dén, del E(Dm)dén.

ESTROFA 1
(F) ¡Oh qué precioso (C7) Niño! Yo me muero por (F) Él;
sus ojitos me en(C7)cantan, su boquita tam(F)bién.
El (Gm) padre lo aca(Dm)ricia, la (A7) Madre mira en (Dm) Él,
y los dos exta(A7)siados contemplan aquel (Dm) Ser.`,
  },
  {
    id: 'nav-los-pastores-ofertorio',
    titulo: 'Los Pastores a Belén (Ofertorio Navideño)',
    momento: 'Ofertorio',
    tiempo: 'Tiempo de Navidad',
    tonalidad: 'Sol Mayor (G)',
    acordes: 'G - D7 - C - G',
    autor: 'Tradicional Navideño',
    youtubeQuery: 'Los pastores a Belen corren presurosos villancico',
    letra: `ESTROFA 1
(G) Los pastores a Belén corren presu(D7)rosos,
llevan de tanto correr los zapatos (G) rotos.

CORO
(G) ¡Ay, ay, ay, qué ale(C)gres van!
(D7) ¡Ay, ay, ay, si volve(G)rán!
Con la pan, pan, pan, con la (C) de, de, de,
con la (D7) pandereta y las casta(G)ñuelas.

ESTROFA 2
(G) Hoy traemos al altar nuestro pan y (D7) vino,
como ofrenda de humildad al Jesús Di(G)vino.`,
  },
  {
    id: 'nav-noche-de-paz',
    titulo: 'Noche de Paz (Stille Nacht)',
    momento: 'Comunión',
    tiempo: 'Tiempo de Navidad',
    tonalidad: 'Do Mayor (C)',
    acordes: 'C - G7 - F - C',
    autor: 'Franz Xaver Gruber / Joseph Mohr',
    youtubeQuery: 'Noche de paz noche de amor coro catolico',
    letra: `ESTROFA 1
(C) Noche de paz, noche de amor,
(G7) todo duerme en derre(C)dor;
(F) entre los astros que es(C)parcen su luz,
(F) bella anunciando al (C) Niñito Jesús,
(G7) brilla la estrella de (C) paz,
(C) brilla la es(G7)trella de (C) paz.

ESTROFA 2
(C) Noche de paz, noche de amor,
(G7) oye humilde el fiel pas(C)tor
(F) coros celestes que a(C)nuncian salud,
(F) gracias y glorias en (C) gran plenitud,
(G7) por nuestro buen Reden(C)tor,
(C) por nuestro (G7) buen Reden(C)tor.`,
  },
  {
    id: 'nav-campana-sobre-campana',
    titulo: 'Campana sobre Campana',
    momento: 'Salida',
    tiempo: 'Tiempo de Navidad',
    tonalidad: 'Re Mayor (D)',
    acordes: 'D - A7 - G - D',
    autor: 'Tradicional Navideño',
    youtubeQuery: 'Campana sobre campana villancico coro',
    letra: `ESTROFA 1
(D) Campana sobre cam(A7)pana,
y sobre campana (D) una,
asómate a la ven(A7)tana,
verás al Niño en la (D) cuna.

CORO
(D) Belén, cam(G)panas de Be(D)lén,
que los (G) ángeles (D) tocan:
¿qué (A7) nuevas me tra(D)éis?

ESTROFA 2
(D) Recogido tu re(A7)baño,
¿a dónde vas, pastor(D)cito?
Voy a llevar al por(A7)tal
requesón, manteca y (D) vino.`,
  },
  {
    id: 'nav-a-la-nanita-nana',
    titulo: 'A la Nanita Nana',
    momento: 'Comunión',
    tiempo: 'Tiempo de Navidad',
    tonalidad: 'Mi menor (Em)',
    acordes: 'Em - B7 - Am - D - G',
    autor: 'Tradicional Navideño',
    youtubeQuery: 'A la nanita nana villancico coro',
    letra: `CORO
(Em) A la nanita nana, nanita (B7) nana, nanita ea,
mi Jesús tiene sueño, bendito (Em) sea, bendito sea.

ESTROFA 1
(G) Fuentecilla que corres clara y so(D)nora,
(Am) ruiseñor que en la selva cantando (B7) llora,
(Em) callad mientras la cuna se bala(B7)ncea,
a la nanita nana, nanita (Em) ea.`,
  },

  // ===================== ADVIENTO =====================
  {
    id: 'adv-oh-ven-emmanuel',
    titulo: 'Oh Ven, Oh Ven, Emmanuel',
    momento: 'Entrada',
    tiempo: 'Adviento',
    tonalidad: 'Mi menor (Em)',
    acordes: 'Em - G - D - Am - B7',
    autor: 'Himno Litúrgico Tradicional (s. IX)',
    youtubeQuery: 'Oh ven oh ven Emmanuel canto de adviento',
    letra: `ESTROFA 1
(Em) Oh ven, oh ven, Em(G)ma(D)nuel,
(Am) libra al cautivo (Em) Is(B7)ra(Em)el,
que (Am) sufre dester(Em)rado a(D)quí
y es(Em)pera al Hijo (B7) de Da(Em)vid.

CORO
(D) ¡Alégrate, oh (Em) Is(Am)ra(D)el!
(G) Vendrá, ya viene (Am) Em(B7)ma(Em)nuel.

ESTROFA 2
(Em) Oh ven, Sabidu(G)ría de (D) Dios,
(Am) saliste de la (Em) voz (B7) de (Em) Dios,
y or(Am)denas todo (Em) con po(D)der:
en(Em)séñanos a (B7) proce(Em)der.`,
  },
  {
    id: 'adv-ven-senor-no-tardes',
    titulo: 'Ven, Señor, No Tardes Más',
    momento: 'Entrada',
    tiempo: 'Adviento',
    tonalidad: 'Re Mayor (D)',
    acordes: 'D - G - A7 - Bm - D',
    autor: 'Tradicional de Adviento',
    youtubeQuery: 'Ven ven Señor no tardes canto de adviento',
    letra: `CORO
(D) Ven, ven, Señor, no (A7) tardes;
ven, ven, que te espe(D)ramos.
Ven, ven, Señor, no (G) tardes;
(D) ven pronto, (A7) Se(D)ñor.

ESTROFA 1
(D) El mundo muere de (G) frío,
el (A7) alma perdió el ca(D)lor,
los hombres no son her(G)manos,
el (A7) mundo no tiene a(D)mor.`,
  },
  {
    id: 'adv-cerca-esta-senor',
    titulo: 'Cerca Está el Señor',
    momento: 'Comunión',
    tiempo: 'Adviento',
    tonalidad: 'Re Mayor (D)',
    acordes: 'D - Bm - G - A7 - D',
    autor: 'Carmelo Erdozáin (Referencia Litúrgica)',
    youtubeQuery: 'Cerca esta el Señor canto de adviento',
    letra: `CORO
(D) Cerca está el Se(Bm)ñor, (G) cerca está el Se(A7)ñor,
(D) cerca de mi (G) pueblo, (D) cerca del que (A7) lucha con a(D)mor.

ESTROFA 1
(D) Prepara los ca(Bm)minos, (G) allana los sen(A7)deros,
que (D) viene ya el Se(G)ñor, (A7) nuestro Salva(D)dor.`,
  },

  // ===================== CUARESMA Y SEMANA SANTA =====================
  {
    id: 'cua-perdona-tu-pueblo',
    titulo: 'Perdona a tu Pueblo, Señor',
    momento: 'Entrada',
    tiempo: 'Cuaresma / Semana Santa',
    tonalidad: 'Mi menor (Em)',
    acordes: 'Em - Am - B7 - Em',
    autor: 'Tradicional de Cuaresma',
    youtubeQuery: 'Perdona a tu pueblo Señor canto de cuaresma',
    letra: `CORO
(Em) Perdona a tu pueblo, Se(B7)ñor,
perdona a tu pueblo,
perdónale, Se(Em)ñor.

ESTROFA 1
(Em) No estés eternamente eno(B7)jado,
no estés eternamente eno(Em)jado,
perdónale, (B7) Se(Em)ñor.

ESTROFA 2
(Em) Por tus profundas llagas cru(B7)eles,
por tus salivas y por tus (Em) hieles,
perdónale, (B7) Se(Em)ñor.`,
  },
  {
    id: 'cua-victoria-tu-reinaras',
    titulo: 'Victoria, Tú Reinarás',
    momento: 'Salida',
    tiempo: 'Cuaresma / Semana Santa',
    tonalidad: 'Do Mayor (C)',
    acordes: 'C - F - G7 - Am - C',
    autor: 'Tradicional Litúrgico',
    youtubeQuery: 'Victoria tu reinaras oh cruz tu nos salvaras',
    letra: `CORO
(C) ¡Victoria! (F) Tú reina(G7)rás.
(C) ¡Oh Cruz! (F) Tú nos sal(G7)va(C)rás.

ESTROFA 1
(C) El Verbo en ti cla(F)vado,
mu(G7)riendo nos resca(C)tó;
de ti, madero (Am) santo,
nos (F) viene la (G7) reden(C)ción.`,
  },
  {
    id: 'cua-entre-tus-manos',
    titulo: 'Entre Tus Manos Está Mi Vida',
    momento: 'Ofertorio',
    tiempo: 'Cuaresma / Exequias / Tiempo Ordinario',
    tonalidad: 'Re Mayor (D)',
    acordes: 'D - Em - A7 - D',
    autor: 'Tradicional Litúrgico',
    youtubeQuery: 'Entre tus manos esta mi vida Señor ofertorio',
    letra: `CORO
(D) Entre tus (Em) manos está mi (A7) vida, Se(D)ñor;
entre tus (Em) manos pongo (A7) mi exis(D)tir.
Hay que mo(G)rir para vi(D)vir;
entre tus (Em) manos con(A7)fío mi (D) ser.

ESTROFA 1
(D) Si el grano de (Em) trigo no (A7) muere,
si no (D) muere, solo queda(Bm)rá;
pero si (Em) muere, en abun(A7)dancia dará
un fruto e(D)terno que no mori(D7)rá.`,
  },

  // ===================== PASCUA Y PENTECOSTÉS =====================
  {
    id: 'pas-el-senor-resucito',
    titulo: 'El Señor Resucitó, ¡Aleluya!',
    momento: 'Entrada',
    tiempo: 'Tiempo de Pascua',
    tonalidad: 'Re Mayor (D)',
    acordes: 'D - G - A7 - Bm - D',
    autor: 'Tradicional Pascual',
    youtubeQuery: 'El Señor resucito aleluya canto de pascua',
    letra: `CORO
(D) ¡Aleluya, (G) alelu(D)ya, (A7) alelu(D)ya!
El Señor resuci(G)tó, (A7) ¡alelu(D)ya!

ESTROFA 1
(D) Cristo, nuestra (G) Pascua, fue inmo(D)lado,
(Bm) venció a la (Em) muerte en la (A7) cruz;
(D) hoy canta la (G) Iglesia reno(D)vada
la (A7) gloria de su (D) luz.`,
  },
  {
    id: 'pas-veni-creator',
    titulo: 'Ven, Espíritu Creador (Veni Creator)',
    momento: 'Entrada',
    tiempo: 'Tiempo de Pascua / Pentecostés / Confirmación',
    tonalidad: 'Re menor (Dm)',
    acordes: 'Dm - C - F - Gm - A7',
    autor: 'Himno Litúrgico Tradicional (s. IX)',
    youtubeQuery: 'Ven Espiritu Creador Veni Creator Spiritus español',
    letra: `ESTROFA 1
(Dm) Ven, Espíritu (C) Crea(Dm)dor,
visita las (F) mentes de los (C) tuyos;
(Gm) llena de la (Dm) gracia de lo (C) alto
los (Gm) corazones (A7) que cre(Dm)aste.

ESTROFA 2
(Dm) Tú eres llamado (C) Pará(Dm)clito,
don de (F) Dios Altí(C)simo,
(Gm) fuente viva, (Dm) fuego, cari(C)dad
y (Gm) espiritual (A7) un(Dm)ción.`,
  },
  {
    id: 'pas-quedate-con-nosotros',
    titulo: 'Quédate con Nosotros, Señor (Emaús)',
    momento: 'Comunión',
    tiempo: 'Tiempo de Pascua / Tiempo Ordinario',
    tonalidad: 'Mi menor (Em)',
    acordes: 'Em - Am - D - G - B7',
    autor: 'Tradicional Pascual',
    youtubeQuery: 'Quedate con nosotros Señor que ya atardece canto',
    letra: `CORO
(Em) Quédate con no(Am)sotros, la (D) tarde está ca(G)yendo,
(Am) quédate, (B7) Se(Em)ñor.

ESTROFA 1
(Em) ¿Cómo te encontra(Am)remos al (D) declinar el (G) día,
si (Am) tu camino (Em) no es nuestro ca(B7)mino?
Al (Em) partir el (Am) pan nos re(D)conoce(G)rás,
(Am) quédate, (B7) Se(Em)ñor.`,
  },

  // ===================== EUCARISTÍA Y ORDINARIO (TRADICIÓN MEXICANA) =====================
  {
    id: 'ord-bendito-bendito',
    titulo: 'Bendito, Bendito sea Dios',
    momento: 'Comunión',
    tiempo: 'Tiempo Ordinario / Eucaristía / Hora Santa',
    tonalidad: 'Do Mayor (C)',
    acordes: 'C - F - G7 - C',
    autor: 'Tradicional Eucarístico Mexicano',
    youtubeQuery: 'Bendito bendito bendito sea Dios canto eucaristico mexico',
    letra: `CORO
(C) Bendito, bendito, ben(F)dito sea (C) Dios;
los ángeles (G7) cantan y alaban a (C) Dios. (Bis)

ESTROFA 1
(C) Yo creo, Jesús mío, que es(F)tás en el al(C)tar,
oculto en la (G7) Hostia te vengo a ado(C)rar. (Bis)

ESTROFA 2
(C) Espero, Jesús mío, en (F) tu suma bon(C)dad,
poder reci(G7)birte con fe y cari(C)dad. (Bis)`,
  },
  {
    id: 'ord-tantum-ergo',
    titulo: 'Tantum Ergo (Adoremos Reverentes)',
    momento: 'Comunión',
    tiempo: 'Todos los tiempos / Hora Santa / Eucaristía',
    tonalidad: 'Sol Mayor (G)',
    acordes: 'G - D - Em - C - D7 - G',
    autor: 'Santo Tomás de Aquino',
    youtubeQuery: 'Tantum Ergo Sacramentum canto gregoriano coro',
    letra: `ESTROFA 1 (LATÍN)
(G) Tantum ergo (D) Sacra(Em)mentum
(C) vene(G)remur (D7) cer(G)nui,
et antiquum (D) docu(Em)mentum
(C) novo (G) cedat (D7) ritu(G)i.

ESTROFA 2 (ESPAÑOL)
(G) Adoremos (D) reve(Em)rentes
al Se(C)ñor en (G) el al(D7)tar;
(G) que la fe su(D)pla a los (Em) sentidos
(C) ante (G) gloria (D7) sin i(G)gual. Amén.`,
  },

  // ===================== MARIANO Y GUADALUPANO (MÉXICO) =====================
  {
    id: 'mar-buenos-dias-paloma-blanca',
    titulo: 'Buenos Días, Paloma Blanca',
    momento: 'Mariano',
    tiempo: 'Mariano / Guadalupe',
    tonalidad: 'Re Mayor (D)',
    acordes: 'D - A7 - G - D',
    autor: 'Tradicional Guadalupano Mexicano',
    youtubeQuery: 'Buenos dias Paloma Blanca Virgen de Guadalupe canto',
    letra: `CORO
(D) Buenos días, Paloma (A7) Blanca,
hoy te vengo a salu(D)dar,
saludando tu be(G)lleza
en tu (A7) reino celes(D)tial.

ESTROFA 1
(D) Eres Madre del Crea(A7)dor,
que a mi corazón en(D)canta;
gracias te doy con a(G)mor,
buenos (A7) días, Paloma (D) Blanca.`,
  },
  {
    id: 'mar-oh-maria-madre-mia',
    titulo: 'Oh María, Madre Mía',
    momento: 'Mariano',
    tiempo: 'Mariano / Salida / Tiempo Ordinario',
    tonalidad: 'Sol Mayor (G)',
    acordes: 'G - C - D7 - G',
    autor: 'Tradicional Mariano',
    youtubeQuery: 'Oh Maria Madre mia oh consuelo del mortal',
    letra: `CORO
(G) ¡Oh María, Madre mía, oh con(D7)suelo del mor(G)tal!
Amparadme y gui(C)adme a la (D7) patria celes(G)tial.

ESTROFA 1
(G) Con el ángel de Ma(D7)ría las gran(G)dezas celebrad;
transportados de ale(C)gría sus fi(D7)nezas publi(G)cad.`,
  },

  // ===================== EXEQUIAS Y DIFUNTOS =====================
  {
    id: 'exeq-el-senor-es-mi-pastor',
    titulo: 'El Señor es Mi Pastor (Salmo 22)',
    momento: 'Comunión',
    tiempo: 'Exequias / Tiempo Ordinario',
    tonalidad: 'Sol Mayor (G)',
    acordes: 'G - Em - C - D7 - G',
    autor: 'Salmo 22 / Tradicional Litúrgico',
    youtubeQuery: 'El Señor es mi pastor nada me falta canto catolico',
    letra: `CORO
(G) El Señor es mi pas(Em)tor, (C) nada me (D7) falta;
(G) el Señor es mi pas(Em)tor, (C) en verdes praderas me hace (D7) descan(G)sar.

ESTROFA 1
(Em) Aunque camine por ca(Bm)ñadas os(C)curas,
(G) nada temo, porque (D7) tú vas con(G)migo;
tu vara y tu ca(Em)yado me so(C)siegan,
me (D7) llevan hacia la (G) paz.`,
  },
  {
    id: 'exeq-dale-descanso',
    titulo: 'Al Paraíso te Lleven los Ángeles (Exequias)',
    momento: 'Salida',
    tiempo: 'Exequias',
    tonalidad: 'Re menor (Dm)',
    acordes: 'Dm - Gm - A7 - Dm',
    autor: 'Antífona In Paradisum / Ritual de Exequias',
    youtubeQuery: 'Al paraiso te lleven los angeles canto exequias',
    letra: `CORO
(Dm) Al paraíso te lleven los (Gm) ángeles,
a tu lle(A7)gada te reciban los (Dm) mártires,
y te intro(Gm)duzcan en la ciudad (Dm) santa,
la nueva y e(A7)terna Jerusa(Dm)lén.

ESTROFA 1
(Dm) El coro de los ángeles te re(Gm)ciba,
y junto con (A7) Lázaro, pobre en esta (Dm) vida,
tengas des(Gm)canso, des(A7)canso e(Dm)terno.`,
  },
];
