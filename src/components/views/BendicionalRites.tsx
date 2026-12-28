import React, { useState } from 'react';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { DialogueLine, OurFatherBlock } from './SacramentosInlineRites';

interface CommonProps {
  lang: 'es' | 'en';
  vigilia: boolean;
  parishName: string;
}

export const RiteSummaryNav: React.FC<{ items: { id: string; label: string }[] }> = ({ items }) => (
  <nav
    aria-label="Sumario del rito"
    className="no-print flex flex-wrap items-center justify-center gap-1.5 py-2.5 border-y border-[#B89758]/35 font-sans text-[11px]"
  >
    {items.map((item, idx) => (
      <React.Fragment key={item.id}>
        <a
          href={`#${item.id}`}
          className="px-2 py-0.5 rounded text-[#9E1B1B] hover:bg-[#9E1B1B]/10 font-semibold transition"
        >
          {item.label}
        </a>
        {idx < items.length - 1 && <span className="text-[#B89758]">·</span>}
      </React.Fragment>
    ))}
  </nav>
);

export const OrElseSeparator: React.FC<{ lang?: 'es' | 'en'; label?: string }> = ({
  lang = 'es',
  label,
}) => (
  <p className="rubric text-center text-[13.5px] py-0.5 tracking-wide">
    {label ?? (lang === 'en' ? 'Or:' : 'O bien:')}
  </p>
);

/* ============================================================================
   1. EXPOSICIÓN Y BENDICIÓN CON EL SANTÍSIMO SACRAMENTO (ES / EN / LA)
   ============================================================================ */
export const SantisimoRiteBody: React.FC<CommonProps> = ({ lang, vigilia, parishName }) => {
  const isEn = lang === 'en';
  const parish = parishName.trim() || (isEn ? 'Eucharistic Adoration' : 'Parroquia San Pedro Apóstol');

  return (
    <div className="space-y-9">
      <header className="text-center space-y-2 pb-4 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Holy Communion and Worship of the Eucharist Outside Mass' : 'Ritual de la Sagrada Comunión y del Culto a la Eucaristía fuera de la Misa'}
        </p>
        <h2 className="font-cinzel-decorative text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
          {isEn ? 'Exposition & Benediction of the Blessed Sacrament' : 'Exposición y Bendición con el Santísimo Sacramento'}
        </h2>
        <p className="text-xs font-sans text-[#6E6357]">{parish}</p>
      </header>

      <RiteSummaryNav
        items={[
          { id: 'st-exposicion', label: isEn ? 'I. Exposition' : 'I. Exposición' },
          { id: 'st-adoracion', label: isEn ? 'II. Adoration' : 'II. Adoración' },
          { id: 'st-tantum', label: 'III. Tantum Ergo' },
          { id: 'st-bendicion', label: isEn ? 'IV. Benediction' : 'IV. Bendición' },
          { id: 'st-alabanzas', label: isEn ? 'V. Divine Praises' : 'V. Alabanzas y Reserva' },
        ]}
      />

      <section id="st-exposicion" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Exposition & Incensation' : 'I. Exposición e Incensación'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'Revested in alb, stole, and cope (or surplice and white stole), the priest or deacon brings the Blessed Sacrament from the tabernacle, places the Host in the monstrance upon the altar corporal, kneels, and incenses the Blessed Sacrament while a Eucharistic hymn is sung:'
            : 'Revestido de alba, estola blanca y capa pluvial (o sobrepelliz y estola), el sacerdote o diácono traslada el Santísimo del sagrario al altar, lo coloca en la custodia sobre el corporal, se arrodilla y lo inciensa mientras se entona un canto eucarístico:'}
        </p>
        <div className="space-y-2 pl-2">
          <DialogueLine
            priest={isEn ? 'O Sacrament most Holy, O Sacrament Divine,' : 'En los cielos y en la tierra sea para siempre alabado:'}
            response={isEn ? 'All praise and all thanksgiving be every moment thine. (×3)' : 'El corazón amoroso de Jesús Sacramentado. (×3)'}
          />
        </div>
        <p className="rubric pt-1">
          {isEn ? 'Traditional Exposition Hymn (O Salutaris Hostia):' : 'Himno tradicional de Exposición (O Salutaris Hostia):'}
        </p>
        <p className="priest-voice whitespace-pre-line pl-3 border-l-2 border-[#B89758]/70 italic leading-[1.72]">
          {`O salutáris Hóstia,\nquae caeli pandis óstium:\nbella premunt hostília,\nda robur, fer auxílium.\n\nUni trinóque Dómino\nsit sempitérna glória,\nqui vitam sine término\nnobis donet in pátria. Amen.`}
        </p>
      </section>

      <section id="st-adoracion" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'II. Adoration, Word & Intercessions' : 'II. Adoración, Palabra y Súplicas'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'A period of silent adoration is observed, combined with Scripture reading (e.g., Jn 6:51–58), brief meditation, psalms, or the Liturgy of the Hours (Vespers). Before Benediction, the assembly may pray:'
            : 'Se guarda un tiempo prolongado de adoración silenciosa, alternado con lectura bíblica (por ej., Jn 6, 51-58), breve reflexión, salmos o Vísperas. Antes de la bendición, pueden elevarse breves invocaciones:'}
        </p>
        <div className="space-y-2 pl-1">
          <DialogueLine
            priest={isEn ? 'Lord Jesus, living Bread come down from heaven, strengthen the unity and fidelity of your Church.' : 'Señor Jesús, Pan vivo bajado del cielo, fortalece la unidad y fidelidad de tu Iglesia.'}
            response={isEn ? 'We adore you, O Christ, and we praise you.' : 'Te adoramos, Cristo, y te bendecimos.'}
          />
          <DialogueLine
            priest={isEn ? 'Lord Jesus, Good Shepherd, watch over the families, the sick, and the vocations of our community.' : 'Señor Jesús, Buen Pastor, bendice a las familias, a los enfermos y suscita santas vocaciones en nuestra comunidad.'}
            response={isEn ? 'We adore you, O Christ, and we praise you.' : 'Te adoramos, Cristo, y te bendecimos.'}
          />
        </div>
      </section>

      <section id="st-tantum" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label="III. Tantum Ergo & Oración"
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'Kneeling. The minister approaches the altar, kneels, and incenses the Blessed Sacrament while the Tantum Ergo is sung:'
            : 'De rodillas. El ministro se acerca al altar, se arrodilla e inciensa el Santísimo mientras se canta o recita el Tantum Ergo:'}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pl-3 border-l-2 border-[#B89758]/70">
          <p className="priest-voice whitespace-pre-line italic leading-[1.7]">
            {`Tantum ergo Sacraméntum\nvenerémur cérnui:\net antíquum documéntum\nnovo cedat rítui:\npraestet fides suppleméntum\nsénsuum deféctui.\n\nGenitóri, Genitóque\nlaus et iubilátio,\nsalus, honor, virtus quoque\nsit et benedíctio:\nprocedénti ab utróque\ncompar sit laudátio. Amen.`}
          </p>
          <p className="priest-voice whitespace-pre-line leading-[1.7]">
            {isEn
              ? `Down in adoration falling,\nLo! the sacred Host we hail;\nLo! o’er ancient forms departing,\nnewer rites of grace prevail;\nfaith for all defects supplying,\nwhere the feeble senses fail.\n\nTo the everlasting Father,\nand the Son who reigns on high,\nwith the Spirit blest proceeding\nforth from each eternally,\nbe salvation, honor, blessing,\nmight and endless majesty. Amen.`
              : `Adoremos reverentes\nal Señor Sacramentado;\ncante el rito del presente,\nsuperior al del pasado;\nnuestros ojos lo contemplen\ncon la fe iluminados.\n\nGloria al Padre omnipotente,\ngloria al Hijo redentor,\ny al que de ambos procedente\nes el vínculo de amor,\ntributemos igualmente\nalabanza, gloria y honor. Amén.`}
          </p>
        </div>

        <div className="pt-2 space-y-2">
          <DialogueLine
            priest={isEn ? 'You have given them Bread from heaven. (Easter/Corpus Christi: Alleluia.)' : 'Les diste pan del cielo. (En Pascua y Corpus: Aleluya.)'}
            response={isEn ? 'Having within it all sweetness. (Alleluia.)' : 'Que contiene en sí todo deleite. (Aleluya.)'}
          />
          <p className="rubric pt-1">
            {isEn ? 'The priest or deacon rises and prays with hands joined: Let us pray.' : 'El sacerdote o diácono se pone de pie y con las manos juntas dice: Oremos.'}
          </p>
          <MissalParagraph
            text={
              isEn
                ? 'O God, who in this wonderful Sacrament have left us a memorial of your Passion, grant us, we pray, so to revere the sacred mysteries of your Body and Blood that we may always experience in ourselves the fruits of your redemption. Who live and reign with God the Father in the unity of the Holy Spirit, God, for ever and ever.'
                : 'Oh Dios, que en este sacramento admirable nos dejaste el memorial de tu pasión, te pedimos nos concedas venerar de tal modo los sagrados misterios de tu Cuerpo y de tu Sangre, que experimentemos constantemente en nosotros el fruto de tu redención. Tú que vives y reinas por los siglos de los siglos.'
            }
            className="priest-voice missal-prose"
          />
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Amen.' : 'Amén.'}
          </p>
        </div>
      </section>

      <section id="st-bendicion" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'IV. Eucharistic Benediction' : 'IV. Bendición con el Santísimo'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'The priest or deacon puts on the humeral veil, genuflects, takes the monstrance with hands covered by the veil, and in silence traces the Sign of the Cross ✠ over the kneeling people while bells are rung and incense rises.'
            : 'El sacerdote o diácono recibe el paño de hombros (humeral), hace genuflexión, toma la custodia cubriendo sus manos con el paño y traza en silencio la señal de la cruz ✠ sobre el pueblo arrodillado mientras suenan las campanas y se inciensa.'}
        </p>
      </section>

      <section id="st-alabanzas" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'V. The Divine Praises & Reposition' : 'V. Alabanzas de Desagravio y Reserva'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'Kneeling before the altar, the minister leads the Divine Praises (repeated by the people):'
            : 'De rodillas ante el altar, el ministro guía las Alabanzas de Desagravio (el pueblo repite cada invocación):'}
        </p>
        <div className="space-y-1.5 pl-3 border-l-2 border-[#9E1B1B]/60 font-serif text-[18px] leading-[1.68]">
          {(isEn
            ? [
                'Blessed be God.',
                'Blessed be his Holy Name.',
                'Blessed be Jesus Christ, true God and true Man.',
                'Blessed be the Name of Jesus.',
                'Blessed be his Most Sacred Heart.',
                'Blessed be his Most Precious Blood.',
                'Blessed be Jesus in the Most Holy Sacrament of the Altar.',
                'Blessed be the Holy Spirit, the Paraclete.',
                'Blessed be the great Mother of God, Mary most Holy.',
                'Blessed be her Holy and Immaculate Conception.',
                'Blessed be her Glorious Assumption.',
                'Blessed be the name of Mary, Virgin and Mother.',
                'Blessed be Saint Joseph, her most chaste spouse.',
                'Blessed be God in his Angels and in his Saints.',
              ]
            : [
                'Bendito sea Dios.',
                'Bendito sea su santo Nombre.',
                'Bendito sea Jesucristo, Dios y Hombre verdadero.',
                'Bendito sea el Nombre de Jesús.',
                'Bendito sea su Sacratísimo Corazón.',
                'Bendita sea su Preciosísima Sangre.',
                'Bendito sea Jesús en el Santísimo Sacramento del Altar.',
                'Bendito sea el Espíritu Santo Consolador.',
                'Bendita sea la excelsa Madre de Dios, María Santísima.',
                'Bendita sea su Santa e Inmaculada Concepción.',
                'Bendita sea su gloriosa Asunción.',
                'Bendito sea el nombre de María, Virgen y Madre.',
                'Bendito sea San José, su castísimo esposo.',
                'Bendito sea Dios en sus Ángeles y en sus Santos.',
              ]
          ).map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
        <p className="rubric pt-1">
          {isEn
            ? 'The minister removes the Host from the monstrance, reposes the Blessed Sacrament in the tabernacle, genuflects, and withdraws while a final hymn of praise is sung.'
            : 'El ministro retira la Hostia de la custodia, reserva el Santísimo en el sagrario, hace genuflexión y se retira mientras se entona un canto de alabanza.'}
        </p>
      </section>
    </div>
  );
};

/* ============================================================================
   2. COMUNIÓN A LOS ENFERMOS (VISITA A CASA U HOSPITAL · ES / EN)
   ============================================================================ */
export const ComunionEnfermosRiteBody: React.FC<CommonProps> = ({ lang, vigilia, parishName }) => {
  const isEn = lang === 'en';
  const parish = parishName.trim() || (isEn ? 'Communion of the Sick' : 'Parroquia San Pedro Apóstol');

  return (
    <div className="space-y-9">
      <header className="text-center space-y-2 pb-4 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Pastoral Care of the Sick · Ordinary Rite' : 'Ritual de la Comunión a los Enfermos (En Casa u Hospital)'}
        </p>
        <h2 className="font-cinzel-decorative text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
          {isEn ? 'Communion of the Sick' : 'Sagrada Comunión a los Enfermos'}
        </h2>
        <p className="text-xs font-sans text-[#6E6357]">{parish}</p>
      </header>

      <RiteSummaryNav
        items={[
          { id: 'ce-saludo', label: isEn ? 'I. Greeting' : 'I. Saludo' },
          { id: 'ce-penitencial', label: isEn ? 'II. Penitential Act' : 'II. Acto Penitencial' },
          { id: 'ce-palabra', label: isEn ? 'III. Short Word' : 'III. Palabra' },
          { id: 'ce-comunion', label: isEn ? 'IV. Communion' : 'IV. Comunión' },
          { id: 'ce-bendicion', label: isEn ? 'V. Blessing' : 'V. Oración y Bendición' },
        ]}
      />

      <section id="ce-saludo" className="space-y-4 scroll-mt-24">
        <MissalDivider symbol="✠" label={isEn ? 'I. Greeting & Placing the Sacrament' : 'I. Saludo y Colocación del Santísimo'} vigilia={vigilia} />
        <p className="rubric">
          {isEn
            ? 'Entering the room, the minister (priest, deacon, or extraordinary minister) greets the sick person and family, places the pyx on a white cloth with a lighted candle, and all adore briefly:'
            : 'Al llegar junto al enfermo, el ministro (sacerdote, diácono o ministro extraordinario) saluda con afecto, deposita la teca sobre un mantel blanco con una vela encendida y todos adoran brevemente:'}
        </p>
        <DialogueLine
          priest={isEn ? 'Peace be to this house and to all who dwell in it.' : 'La paz del Señor esté en esta casa y en todos los que habitan en ella.'}
          response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
        />
      </section>

      <section id="ce-penitencial" className="space-y-4 scroll-mt-24">
        <MissalDivider symbol="❖" label={isEn ? 'II. Penitential Act' : 'II. Acto Penitencial'} vigilia={vigilia} />
        <p className="priest-voice">
          {isEn
            ? 'Brothers and sisters, let us acknowledge our sins, and so prepare ourselves to share in this sacred mystery.'
            : 'Hermanos: para participar dignamente de este sagrado misterio, reconozcamos humildemente nuestros pecados.'}
        </p>
        <p className="assembly-response pl-3 border-l-2 border-[#B89758]/60 leading-[1.72]">
          {isEn
            ? 'I confess to almighty God and to you, my brothers and sisters, that I have greatly sinned... therefore I ask blessed Mary ever-Virgin, all the Angels and Saints, and you, my brothers and sisters, to pray for me to the Lord our God.'
            : 'Yo confieso ante Dios todopoderoso y ante ustedes, hermanos, que he pecado mucho de pensamiento, palabra, obra y omisión. Por mi culpa, por mi culpa, por mi gran culpa. Por eso ruego a santa María, siempre Virgen, a los ángeles, a los santos y a ustedes, hermanos, que intercedan por mí ante Dios, nuestro Señor.'}
        </p>
        <DialogueLine
          priest={
            isEn
              ? 'May almighty God have mercy on us, forgive us our sins, and bring us to everlasting life.'
              : 'Dios todopoderoso tenga misericordia de nosotros, perdone nuestros pecados y nos lleve a la vida eterna.'
          }
          response={isEn ? 'Amen.' : 'Amén.'}
        />
      </section>

      <section id="ce-palabra" className="space-y-4 scroll-mt-24">
        <MissalDivider symbol="❖" label={isEn ? 'III. Short Reading of the Word (Jn 6:54–56)' : 'III. Lectura Breve de la Palabra (Jn 6, 54-56)'} vigilia={vigilia} />
        <MissalParagraph
          text={
            isEn
              ? 'Jesus said: “Whoever eats my flesh and drinks my blood has eternal life, and I will raise him on the last day. For my flesh is true food, and my blood is true drink. Whoever eats my flesh and drinks my blood remains in me and I in him.”'
              : 'Dijo Jesús: «El que come mi carne y bebe mi sangre tiene vida eterna, y yo lo resucitaré en el último día. Mi carne es verdadera comida y mi sangre es verdadera bebida. El que come mi carne y bebe mi sangre permanece en mí y yo en él».'
          }
          className="priest-voice missal-prose"
        />
      </section>

      <section id="ce-comunion" className="space-y-4 scroll-mt-24">
        <MissalDivider symbol="✠" label={isEn ? 'IV. Lord’s Prayer & Holy Communion' : 'IV. Padre Nuestro y Sagrada Comunión'} vigilia={vigilia} />
        <OurFatherBlock lang={lang} />
        <p className="rubric pt-1">
          {isEn ? 'The minister elevates the Host and says:' : 'El ministro presenta la Hostia consagrada diciendo:'}
        </p>
        <DialogueLine
          priest={
            isEn
              ? 'Behold the Lamb of God, behold him who takes away the sins of the world. Blessed are those called to the supper of the Lamb.'
              : 'Éste es el Cordero de Dios, que quita el pecado del mundo. Dichosos los invitados a la cena del Señor.'
          }
          response={
            isEn
              ? 'Lord, I am not worthy that you should enter under my roof, but only say the word and my soul shall be healed.'
              : 'Señor, no soy digno de que entres en mi casa, pero una palabra tuya bastará para sanarme.'
          }
        />
        <DialogueLine
          priest={isEn ? 'The Body of Christ.' : 'El Cuerpo de Cristo.'}
          response={isEn ? 'Amen.' : 'Amén.'}
        />
      </section>

      <section id="ce-bendicion" className="space-y-4 scroll-mt-24">
        <MissalDivider symbol="❖" label={isEn ? 'V. Concluding Prayer & Blessing' : 'V. Oración Conclusiva y Bendición'} vigilia={vigilia} />
        <p className="rubric">{isEn ? 'After a brief moment of silent thanksgiving:' : 'Tras un breve silencio de acción de gracias:'}</p>
        <MissalParagraph
          text={
            isEn
              ? 'Lord, holy Father, almighty and eternal God, we confidently ask that the Body of our Lord Jesus Christ, your Son, which our brother (sister) has just received, may be for him (her) a lasting remedy for body and soul. Through Christ our Lord.'
              : 'Señor, Padre santo, Dios todopoderoso y eterno, te pedimos confiadamente que el Cuerpo sagrado de tu Hijo, nuestro Señor Jesucristo, que acaba de recibir nuestro hermano(a), sea para él (ella) remedio eterno de cuerpo y alma. Por Jesucristo, nuestro Señor.'
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4"><span className="rubric mr-1.5 not-italic">℟.</span>{isEn ? 'Amen.' : 'Amén.'}</p>
        <p className="rubric pt-1">
          {isEn
            ? 'If a priest or deacon presides, he imparts the blessing; a lay minister signs himself/herself saying “May the Lord bless us...”:'
            : 'Si preside un sacerdote o diácono, imparte la bendición; si es ministro extraordinario, se santigua diciendo «El Señor nos bendiga...»:'}
        </p>
        <DialogueLine
          priest={
            isEn
              ? 'May almighty God bless you, the Father, and the Son, ✠ and the Holy Spirit.'
              : 'La bendición de Dios todopoderoso, ✠ Padre, Hijo y Espíritu Santo, descienda sobre ustedes y permanezca para siempre.'
          }
          response={isEn ? 'Amen.' : 'Amén.'}
        />
      </section>
    </div>
  );
};

/* ============================================================================
   3. BENDICIONAL PARROQUIAL PRÁCTICO (11 BENDICIONES OFICIALES · ES / EN)
   ============================================================================ */
type BlessingKey =
  | 'casa'
  | 'epifania'
  | 'familia'
  | 'aniversario'
  | 'madre'
  | 'viajeros'
  | 'objetos'
  | 'agua'
  | 'adviento_navidad'
  | 'sanblas'
  | 'mesa';

interface BlessingItem {
  id: BlessingKey;
  labelEs: string;
  labelEn: string;
  titleEs: string;
  titleEn: string;
  scriptureEs: string;
  scriptureEn: string;
  rubricEs: string;
  rubricEn: string;
  prayerEs: string;
  prayerEn: string;
}

const BLESSINGS_CATALOG: BlessingItem[] = [
  {
    id: 'casa',
    labelEs: 'Casas / Hogares',
    labelEn: 'Homes',
    titleEs: 'Bendición de una Casa o Hogar',
    titleEn: 'Blessing of a New Home',
    scriptureEs: 'Lc 19, 9: «Hoy ha llegado la salvación a esta casa».',
    scriptureEn: 'Lk 19:9: “Today salvation has come to this house.”',
    rubricEs: 'El ministro saluda («La paz de Cristo esté en esta casa»), proclama la Palabra, recita la oración con manos extendidas y rocía las habitaciones con agua bendita.',
    rubricEn: 'The minister greets the household (“Peace be to this house”), proclaims the Word, prays with hands extended, and sprinkles the rooms with holy water.',
    prayerEs:
      'Señor Dios todopoderoso, te pedimos que derrames tu bendición ✠ sobre este hogar y sobre todos los que habitan en él. Haz que reine aquí la salud, la pureza de corazón, la humildad, la bondad, el perdón y la acción de gracias al Padre, al Hijo y al Espíritu Santo; y que esta bendición permanezca siempre sobre esta casa y sus moradores. Por Jesucristo, nuestro Señor.',
    prayerEn:
      'Lord God almighty, pour forth your blessing ✠ upon this home and upon all who dwell within it. Grant them health, purity of heart, humility, kindness, forgiveness, and constant thanksgiving to Father, Son, and Holy Spirit; may your blessing remain always upon this house and its family. Through Christ our Lord.',
  },
  {
    id: 'epifania',
    labelEs: 'Casas (Epifanía)',
    labelEn: 'Epiphany Home',
    titleEs: 'Bendición de Casas en Epifanía (20 + C + M + B + 27)',
    titleEn: 'Epiphany House Blessing (20 + C + M + B + 27)',
    scriptureEs: 'Mt 2, 11: «Al entrar en la casa, vieron al Niño con María su madre y, postrándose, lo adoraron».',
    scriptureEn: 'Mt 2:11: “Entering the house, they saw the Child with Mary his mother; they prostrated themselves and did him homage.”',
    rubricEs: 'Se traza con gis bendito sobre el dintel de la puerta «20 + C + M + B + 27» (Christus Mansionem Benedicat — Cristo bendiga esta casa) y se rocía con agua bendita:',
    rubricEn: 'Using blessed chalk, write “20 + C + M + B + 27” (Christus Mansionem Benedicat — May Christ bless this house) over the main doorway and sprinkle with holy water:',
    prayerEs:
      'Señor Dios de cielo y tierra, que por el resplandor de una estrella guiaste a los Magos hasta tu Hijo: bendice ✠ este hogar y a quienes crucen su umbral durante este año; llena esta casa de tu luz, de fraternidad y de paz, para que Cristo reine siempre en ella. Por Jesucristo, nuestro Señor.',
    prayerEn:
      'Lord God of heaven and earth, who by the guiding light of a star revealed your Son to the Magi: bless ✠ this home and all who enter or depart from it throughout this year; fill this dwelling with light, kindness, and the peace of Christ. Through Christ our Lord.',
  },
  {
    id: 'familia',
    labelEs: 'Familias',
    labelEn: 'Families',
    titleEs: 'Bendición de las Familias',
    titleEn: 'Blessing of a Family',
    scriptureEs: 'Col 3, 14-15: «Por encima de todo, revístanse del amor, que es el vínculo de la perfección; y que la paz de Cristo reine en sus corazones».',
    scriptureEn: 'Col 3:14–15: “Over all these put on love, that is, the bond of perfection. And let the peace of Christ control your hearts.”',
    rubricEs: 'Con las manos extendidas sobre los miembros de la familia:',
    rubricEn: 'With hands outstretched over the family members:',
    prayerEs:
      'Señor Dios, de quien procede toda paternidad en el cielo y en la tierra, mira con bondad a esta familia. Derrama sobre ella tu bendición ✠, concédele salud, concordia y fidelidad mutua, y ayúdala a crecer en el amor a ejemplo de la Sagrada Familia de Nazaret. Por Jesucristo, nuestro Señor.',
    prayerEn:
      'Lord God, from whom every family in heaven and on earth takes its name, look kindly upon this family. Pour out your blessing ✠ upon them, grant them health, harmony, and steadfast love, following the example of the Holy Family of Nazareth. Through Christ our Lord.',
  },
  {
    id: 'aniversario',
    labelEs: 'Aniversario Bodas',
    labelEn: 'Marriage Anniv.',
    titleEs: 'Bendición en Aniversario de Matrimonio',
    titleEn: 'Blessing on a Wedding Anniversary',
    scriptureEs: '1 Cor 13, 4. 7: «El amor es paciente, es servicial... todo lo excusa, todo lo cree, todo lo espera, todo lo soporta».',
    scriptureEn: '1 Cor 13:4, 7: “Love is patient, love is kind... it bears all things, believes all things, hopes all things, endures all things.”',
    rubricEs: 'Los esposos se toman de la mano y renuevan su gratitud ante Dios; luego el sacerdote extiende las manos sobre ellos:',
    rubricEn: 'The spouses join hands and renew their gratitude before God; then the priest extends his hands over them:',
    prayerEs:
      'Te bendecimos y te damos gracias, Señor, porque has acompañado a estos esposos N. y N. en las alegrías y pruebas de su vida compartida. Renueva en ellos la gracia del sacramento, bendice ✠ su amor con fidelidad perseverante y concédeles gozar siempre de tu paz junto con sus hijos y seres queridos. Por Jesucristo, nuestro Señor.',
    prayerEn:
      'We praise and thank you, O Lord, for sustaining N. and N. through the joys and trials of their married life. Renew within them the grace of the sacrament, bless ✠ their covenant with enduring fidelity, and grant them peace alongside their family. Through Christ our Lord.',
  },
  {
    id: 'madre',
    labelEs: 'Madre (Embarazo)',
    labelEn: 'Expectant Mother',
    titleEs: 'Bendición de una Madre antes del Parto',
    titleEn: 'Blessing of a Mother before Childbirth',
    scriptureEs: 'Lc 1, 42: «¡Bendita tú entre las mujeres y bendito el fruto de tu vientre!».',
    scriptureEn: 'Lk 1:42: “Most blessed are you among women, and blessed is the fruit of your womb.”',
    rubricEs: 'El ministro extiende las manos sobre la madre encinta (y puede acompañar también el esposo):',
    rubricEn: 'The minister extends his hands over the expectant mother (her husband may stand beside her):',
    prayerEs:
      'Oh Dios, creador de toda vida humana, que elegiste el seno de la Virgen María como morada de tu Hijo: mira con ternura a esta hija tuya N. y bendice ✠ a ella y al hijo que lleva en su seno. Protégelos de todo peligro, concédele un parto feliz y haz que, al nacer, este niño sea recibido con gozo y renazca pronto en el Bautismo. Por Jesucristo, nuestro Señor.',
    prayerEn:
      'O God, author of all human life, who chose the womb of the Virgin Mary as the dwelling place of your Son: look tenderly upon your daughter N. and bless ✠ her and the child she carries. Protect them from all harm, grant her a safe delivery, and bring this child to the joy of Baptism. Through Christ our Lord.',
  },
  {
    id: 'viajeros',
    labelEs: 'Viajeros / Autos',
    labelEn: 'Travelers / Vehicles',
    titleEs: 'Bendición de Viajeros y Vehículos',
    titleEn: 'Blessing of Travelers & Vehicles',
    scriptureEs: 'Sal 120, 8: «El Señor guarda tus entradas y salidas, ahora y por siempre».',
    scriptureEn: 'Ps 121:8: “The Lord will guard your coming and going both now and for ever.”',
    rubricEs: 'El celebrante recita la oración y rocía el vehículo y a los presentes con agua bendita:',
    rubricEn: 'The celebrant prays with hands extended and sprinkles the vehicle and travelers with holy water:',
    prayerEs:
      'Oh Dios todopoderoso, creador del cielo y de la tierra, que en tu providencia nos concedes medios para recorrer los caminos del mundo: bendice ✠ este vehículo y a quienes viajen en él. Concede prudencia a quienes lo conduzcan, guarda sus salidas y regresos bajo el amparo de tus santos ángeles y condúcelos siempre con bien a su destino. Por Jesucristo, nuestro Señor.',
    prayerEn:
      'Almighty God, creator of heaven and earth, bless ✠ this vehicle and all who travel in it. Grant wisdom and prudence to its drivers, guard their journeys under the protection of your holy angels, and bring them safely to every destination. Through Christ our Lord.',
  },
  {
    id: 'objetos',
    labelEs: 'Objetos Religiosos',
    labelEn: 'Devotional Articles',
    titleEs: 'Bendición de Rosarios, Medallas, Cruces e Imágenes',
    titleEn: 'Blessing of Rosaries, Medals, Crosses & Sacred Images',
    scriptureEs: '1 Tim 4, 4-5: «Todo lo que Dios ha creado es bueno... pues queda santificado por la Palabra de Dios y la oración».',
    scriptureEn: '1 Tim 4:4–5: “Everything created by God is good... for it is made holy by the invocation of God in prayer.”',
    rubricEs: 'El sacerdote traza el signo de la cruz sobre los objetos presentados y los rocía con agua bendita:',
    rubricEn: 'The priest makes the Sign of the Cross over the devotional articles and sprinkles them with holy water:',
    prayerEs:
      'Bendito seas, Señor, fuente de toda santidad. Dígnate bendecir ✠ estos signos de devoción cristiana (rosarios, cruces, medallas e imágenes) para que cuantos los lleven o contemplen con fe recuerden tu amor salvador, imiten el ejemplo de la Virgen María y de los santos, y crezcan en la caridad. Por Jesucristo, nuestro Señor.',
    prayerEn:
      'Blessed are you, Lord, source of all holiness. Graciously bless ✠ these articles of Christian devotion, that all who use or look upon them with faith may be reminded of your saving love, imitate the Blessed Virgin Mary and the Saints, and grow in charity. Through Christ our Lord.',
  },
  {
    id: 'agua',
    labelEs: 'Agua Bendita',
    labelEn: 'Holy Water',
    titleEs: 'Bendición del Agua (fuera de la Misa)',
    titleEn: 'Blessing of Water (Outside Mass)',
    scriptureEs: 'Is 12, 3: «Sacarán agua con gozo de las fuentes de la salvación».',
    scriptureEn: 'Is 12:3: “With joy you will draw water at the fountain of salvation.”',
    rubricEs: 'El sacerdote o diácono bendice el agua diciendo con las manos juntas:',
    rubricEn: 'The priest or deacon blesses the water with hands joined:',
    prayerEs:
      'Bendito seas, Señor, Dios todopoderoso, que te dignaste bendecirnos en Cristo, agua viva de nuestra salvación. Concédenos que cuantos sean rociados con esta agua ✠ o la usen con fe queden renovados interiormente por la fuerza del Espíritu Santo y protegidos de todo mal, en memoria de nuestro Bautismo. Por Jesucristo, nuestro Señor.',
    prayerEn:
      'Blessed are you, Lord, almighty God, who in Christ, the living water of salvation, have blessed and transformed us. Grant that when we are sprinkled with this water ✠ or use it in faith, we may be refreshed inwardly by the Holy Spirit and protected from every evil, in remembrance of our Baptism. Through Christ our Lord.',
  },
  {
    id: 'adviento_navidad',
    labelEs: 'Corona / Belén / Árbol',
    labelEn: 'Advent / Crèche / Tree',
    titleEs: 'Bendición de la Corona de Adviento, el Belén o el Árbol de Navidad',
    titleEn: 'Blessing of an Advent Wreath, Nativity Scene, or Christmas Tree',
    scriptureEs: 'Jn 1, 9. 14: «La Palabra era la luz verdadera que ilumina a todo hombre... y habitó entre nosotros».',
    scriptureEn: 'Jn 1:9, 14: “The true light, which enlightens everyone, was coming into the world... and made his dwelling among us.”',
    rubricEs: 'Se recita la oración y se rocía el signo navideño o de Adviento con agua bendita:',
    rubricEn: 'The celebrant recites the prayer and sprinkles the wreath, manger, or tree with holy water:',
    prayerEs:
      'Señor Dios, Padre nuestro, que tanto amaste al mundo que nos entregaste a tu Hijo único nacido de María Virgen: dígnate bendecir ✠ este signo navideño (Corona / Belén / Árbol) y a esta comunidad que lo contempla, para que avive nuestra fe en Cristo, Luz del mundo, y nos impulse a compartir su paz con los pobres y afligidos. Por Jesucristo, nuestro Señor.',
    prayerEn:
      'Lord our God, you so loved the world that you gave us your Only Begotten Son, born of the Virgin Mary: bless ✠ this sacred sign (Wreath / Manger / Tree) and all who look upon it, that it may deepen our faith in Christ, Light of the world, and move us to share his peace with those in need. Through Christ our Lord.',
  },
  {
    id: 'sanblas',
    labelEs: 'San Blas (Gargantas)',
    labelEn: 'St. Blaise Throats',
    titleEs: 'Bendición de las Gargantas (Fiesta de San Blas · 3 de febrero)',
    titleEn: 'Blessing of Throats (Feast of St. Blaise · Feb 3)',
    scriptureEs: 'Mc 16, 17-18: «Impondrán las manos sobre los enfermos y quedarán sanos».',
    scriptureEn: 'Mk 16:17–18: “They will lay hands on the sick, and they will recover.”',
    rubricEs: 'Sosteniendo dos velas benditas cruzadas cerca de la garganta de cada fiel, el ministro dice:',
    rubricEn: 'Holding two crossed blessed candles near the throat of each person, the minister says:',
    prayerEs:
      'Por intercesión de san Blas, obispo y mártir, te libre Dios de los males de la garganta y de cualquier otro mal. En el nombre del Padre, y del Hijo, ✠ y del Espíritu Santo.',
    prayerEn:
      'Through the intercession of Saint Blaise, bishop and martyr, may God deliver you from every disease of the throat and from every other illness: in the name of the Father, and of the Son, ✠ and of the Holy Spirit.',
  },
  {
    id: 'mesa',
    labelEs: 'Mesa y Alimentos',
    labelEn: 'Meals & Table',
    titleEs: 'Bendición de la Mesa y los Alimentos',
    titleEn: 'Blessing before & after Meals',
    scriptureEs: 'Sal 144, 15: «Los ojos de todos te están aguardando, tú les das la comida a su tiempo».',
    scriptureEn: 'Ps 145:15: “The eyes of all look hopefully to you; you give them their food in due season.”',
    rubricEs: 'Antes de comer, todos se santiguan:',
    rubricEn: 'Before the meal, all make the Sign of the Cross:',
    prayerEs:
      'Bendícenos, Señor, y bendice ✠ estos alimentos que vamos a recibir de tu generosidad; concédenos compartir el pan con los que tienen hambre y caminar siempre en tu amor. Por Jesucristo, nuestro Señor.',
    prayerEn:
      'Bless us, O Lord, and these your gifts ✠ which we are about to receive from your bounty; move our hearts to share bread with the hungry and walk always in your love. Through Christ our Lord.',
  },
];

export const BendicionalRiteBody: React.FC<CommonProps> = ({ lang, vigilia, parishName }) => {
  const isEn = lang === 'en';
  const [selected, setSelected] = useState<BlessingKey>('casa');
  const current = BLESSINGS_CATALOG.find((b) => b.id === selected) || BLESSINGS_CATALOG[0];

  return (
    <div className="space-y-8">
      <header className="text-center space-y-2 pb-4 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Book of Blessings · De Benedictionibus' : 'Bendicional Parroquial · De Benedictionibus'}
        </p>
        <h2 className="font-cinzel-decorative text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
          {isEn ? current.titleEn : current.titleEs}
        </h2>
        <p className="text-xs font-sans text-[#6E6357]">
          {parishName.trim() || (isEn ? 'Pastoral Blessings' : 'Parroquia San Pedro Apóstol')}
        </p>
      </header>

      {/* Selector de las 11 bendiciones */}
      <div className="no-print flex flex-wrap items-center justify-center gap-1.5 font-sans">
        {BLESSINGS_CATALOG.map((item) => {
          const active = item.id === selected;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item.id)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                active
                  ? 'bg-[#9E1B1B] text-[#FAF8F5] border-[#9E1B1B]'
                  : 'bg-transparent text-[#9E1B1B] border-[#9E1B1B]/35 hover:bg-[#9E1B1B]/10'
              }`}
            >
              {isEn ? item.labelEn : item.labelEs}
            </button>
          );
        })}
      </div>

      {/* Esquema completo de la bendición seleccionada */}
      <section className="space-y-5">
        <MissalDivider symbol="✠" label={isEn ? 'I. Opening & Word of God' : 'I. Saludo y Palabra de Dios'} vigilia={vigilia} />
        <DialogueLine
          priest={isEn ? '✠ In the name of the Father, and of the Son, and of the Holy Spirit.' : '✠ En el nombre del Padre, y del Hijo, y del Espíritu Santo.'}
          response={isEn ? 'Amen.' : 'Amén.'}
        />
        <DialogueLine
          priest={isEn ? 'Our help is in the name of the Lord.' : 'Nuestro auxilio es el nombre del Señor.'}
          response={isEn ? 'Who made heaven and earth.' : 'Que hizo el cielo y la tierra.'}
        />
        <p className="font-serif italic text-[18px] pl-3.5 border-l-2 border-[#B89758] leading-[1.7]">
          {isEn ? current.scriptureEn : current.scriptureEs}
        </p>

        <MissalDivider symbol="❖" label={isEn ? 'II. Prayer of Blessing' : 'II. Oración de Bendición'} vigilia={vigilia} />
        <p className="rubric">{isEn ? current.rubricEn : current.rubricEs}</p>
        <p className="priest-voice">{isEn ? 'Let us pray.' : 'Oremos.'}</p>
        <MissalParagraph
          text={isEn ? current.prayerEn : current.prayerEs}
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>

        <MissalDivider symbol="✠" label={isEn ? 'III. Conclusion' : 'III. Conclusión'} vigilia={vigilia} />
        <DialogueLine
          priest={
            isEn
              ? 'May almighty God bless all of you gathered here, the Father, and the Son, ✠ and the Holy Spirit.'
              : 'La bendición de Dios todopoderoso, ✠ Padre, Hijo y Espíritu Santo, descienda sobre ustedes y permanezca para siempre.'
          }
          response={isEn ? 'Amen.' : 'Amén.'}
        />
      </section>
    </div>
  );
};

/* ============================================================================
   4. ORACIONES PARA REVESTIRSE EN LA SACRISTÍA (ES / EN / LATÍN)
   ============================================================================ */
export const RevestirseRiteBody: React.FC<CommonProps> = ({ lang, vigilia }) => {
  const isEn = lang === 'en';

  const prayers = [
    {
      id: 'lavabo',
      titleEs: 'Al lavarse las manos',
      titleEn: 'While Washing the Hands',
      la: 'Da, Dómine, virtútem mánibus meis ad abstergéndam omnem máculam; ut sine pollutióne mentis et córporis váleam tibi servíre.',
      es: 'Da, Señor, eficacia a mis manos para borrar toda mancha, a fin de que pueda servirte con pureza de mente y de cuerpo.',
      en: 'Give strength to my hands, Lord, to wipe away all stain, so that I may be able to serve you in purity of mind and body.',
    },
    {
      id: 'amito',
      titleEs: 'Al ponerse el Amito',
      titleEn: 'Putting on the Amice',
      la: 'Impóne, Dómine, cápiti meo gáleam salútis, ad expugnándos diabólicos incúrsus.',
      es: 'Pon, Señor, sobre mi cabeza el yelmo de la salvación, para rechazar los ataques del enemigo.',
      en: 'Place upon me, O Lord, the helmet of salvation, that I may overcome the assaults of the devil.',
    },
    {
      id: 'alba',
      titleEs: 'Al ponerse el Alba',
      titleEn: 'Putting on the Alb',
      la: 'Deálba me, Dómine, et munda cor meum; ut, in sánguine Agni dealbátus, gáudiis pérfruar sempitérnis.',
      es: 'Purifícame, Señor, y limpia mi corazón, para que, blanqueado en la sangre del Cordero, pueda gozar de la alegría eterna.',
      en: 'Make me white, O Lord, and cleanse my heart; that being made white in the Blood of the Lamb I may deserve an eternal reward.',
    },
    {
      id: 'cingulo',
      titleEs: 'Al ceñirse el Cíngulo',
      titleEn: 'Putting on the Cincture',
      la: 'Praecínge me, Dómine, cíngulo puritátis, et exstíngue in lumbis meis humórem libídinis; ut máneat in me virtus continéntiae et castitátis.',
      es: 'Cíñeme, Señor, con el cíngulo de la pureza y apaga en mí el fuego de la concupiscencia, para que permanezca en mí la virtud de la continencia y la castidad.',
      en: 'Gird me, O Lord, with the cincture of purity, and quench in my loins the fire of concupiscence, that the virtue of continence and chastity may abide in me.',
    },
    {
      id: 'estola',
      titleEs: 'Al imponerse la Estola',
      titleEn: 'Putting on the Stole',
      la: 'Redde mihi, Dómine, stolam immortalitátis, quam pérdidi in praevaricatióne primi paréntis: et, quamvis indígnus accédo ad tuum sacrum mystérium, mérear tamen gáudium sempitérnum.',
      es: 'Devuélveme, Señor, la vestidura de la inmortalidad que perdí por el pecado de los primeros padres; y aunque me acerco indigno a celebrar tu sagrado misterio, hazme digno de alcanzar el gozo eterno.',
      en: 'Restore unto me, O Lord, the stole of immortality which I lost through the transgression of our first parents; and although unworthy to approach your sacred mystery, may I nevertheless merit eternal joy.',
    },
    {
      id: 'casulla',
      titleEs: 'Al revestirse la Casulla',
      titleEn: 'Putting on the Chasuble',
      la: 'Dómine, qui dixísti: Iugum meum suáve est et onus meum leve: fac, ut istud portáre sic váleam, quod cónsequar tuam grátiam. Amen.',
      es: 'Señor, que dijiste: «Mi yugo es suave y mi carga ligera», haz que la lleve de tal modo que alcance tu gracia. Amén.',
      en: 'O Lord, who said: “My yoke is sweet and my burden light,” grant that I may so carry it as to merit your grace. Amen.',
    },
  ];

  return (
    <div className="space-y-8">
      <header className="text-center space-y-2 pb-4 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Sacristy Vesting Prayers · Roman Missal' : 'Sacristía · Oraciones Tradicionales para Revestirse'}
        </p>
        <h2 className="font-cinzel-decorative text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
          {isEn ? 'Vesting Prayers before Holy Mass' : 'Oraciones para Revestirse antes de la Misa'}
        </h2>
      </header>

      <div className="space-y-7">
        {prayers.map((item) => (
          <section key={item.id} className="space-y-2.5">
            <MissalDivider symbol="❖" label={isEn ? item.titleEn : item.titleEs} vigilia={vigilia} />
            <MissalParagraph text={isEn ? item.en : item.es} className="priest-voice missal-prose" />
            <p className="font-serif italic text-[15.5px] text-[#6E6357] pl-3.5 border-l border-[#B89758]/50">
              {item.la}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
};
