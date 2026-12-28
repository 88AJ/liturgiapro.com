import React, { useState } from 'react';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { DialogueLine, OurFatherBlock } from './SacramentosInlineRites';
import { RiteSummaryNav } from './BendicionalRites';

export interface UncionParams {
  nombreEnfermo: string;
  nombreCelebrante: string;
  nombreParroquia: string;
  incluyeViatico: boolean;
}

export interface ReconciliacionParams {
  nombreConfesor: string;
  nombreParroquia: string;
}

export interface OrdenParams {
  nombreCandidato: string;
  tipoMinisterio: 'episcopado' | 'presbiterado' | 'diaconado' | 'ministros';
  nombreObispo: string;
  nombreParroquia: string;
}

interface CommonProps {
  lang: 'es' | 'en';
  vigilia: boolean;
}

/* ============================================================================
   3. UNCIÓN DE LOS ENFERMOS Y VIÁTICO (COMPLETO · ES / EN)
   ============================================================================ */
export const UncionRiteBody: React.FC<{ data: UncionParams } & CommonProps> = ({
  data,
  lang,
  vigilia,
}) => {
  const [unMode, setUnMode] = useState<'uncion' | 'moribundo'>('uncion');
  const sick = data.nombreEnfermo.trim() || 'N.';
  const parish = data.nombreParroquia.trim() || (lang === 'en' ? 'Pastoral Care of the Sick' : 'Pastoral de los Enfermos');
  const isEn = lang === 'en';

  return (
    <div className="space-y-9">
      <header className="text-center space-y-2 pb-4 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Anointing of the Sick & Commendation of the Dying' : 'Ritual de la Unción de los Enfermos y Moribundos'}
        </p>
        <h2 className="font-cinzel-decorative text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
          <RubricatedText
            text={isEn ? `Anointing & Comfort for ${sick}` : `Santa Unción por la salud de ${sick}`}
          />
        </h2>
        <p className="text-xs font-sans text-[#6E6357]">{parish}</p>
      </header>

      <div className="no-print flex flex-wrap items-center justify-center gap-1.5 font-sans">
        {(
          [
            { id: 'uncion', es: 'Unción y Viático', en: 'Anointing & Viaticum' },
            { id: 'moribundo', es: 'Encomendación del Moribundo (Indulgencia)', en: 'Commendation of the Dying (Apostolic Pardon)' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setUnMode(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
              unMode === tab.id
                ? 'bg-[#9E1B1B] text-[#FAF8F5] border-[#9E1B1B]'
                : 'bg-transparent text-[#9E1B1B] border-[#9E1B1B]/35 hover:bg-[#9E1B1B]/10'
            }`}
          >
            {isEn ? tab.en : tab.es}
          </button>
        ))}
      </div>

      {unMode === 'moribundo' && (
        <section className="space-y-5">
          <MissalDivider
            symbol="✠"
            label={isEn ? 'Apostolic Pardon & Commendation of the Dying' : 'Indulgencia Plenaria y Encomendación del Moribundo'}
            vigilia={vigilia}
          />
          <p className="rubric">
            {isEn
              ? '1. Apostolic Pardon (Plenary Indulgence at the hour of death — imparted by a priest):'
              : '1. Indulgencia Plenaria in articulo mortis (impartida por el sacerdote):'}
          </p>
          <div className="py-2.5 pl-4 border-l-2 border-[#9E1B1B]">
            <p className="priest-voice font-semibold leading-[1.72]">
              <RubricatedText
                text={
                  isEn
                    ? 'Through the holy mysteries of our redemption, may almighty God release you from all punishments in this life and in the life to come. May he open to you the gates of paradise and welcome you to everlasting joy. ✠'
                    : 'Por los santos misterios de nuestra redención, Dios todopoderoso te libre de toda pena en esta vida y en la futura, te abra las puertas del paraíso y te conduzca al gozo eterno. ✠'
                }
              />
            </p>
          </div>
          <p className="rubric pt-1">
            {isEn ? '2. Proficiscere (Prayer of Commendation at the moment of passing):' : '2. Proficiscere (Encomendación del alma al salir de este mundo):'}
          </p>
          <MissalParagraph
            text={
              isEn
                ? `Go forth, Christian soul (${sick}), from this world in the name of God the almighty Father, who created you, in the name of Jesus Christ, Son of the living God, who suffered for you, in the name of the Holy Spirit, who was poured out upon you. May you live in peace this day, may your home be with God in Zion, with Mary, the Virgin Mother of God, with Joseph, and all the Angels and Saints.`
                : `Alma cristiana (${sick}), al salir de este mundo, marcha en el nombre de Dios Padre todopoderoso, que te creó; en el nombre de Jesucristo, Hijo de Dios vivo, que padeció por ti; en el nombre del Espíritu Santo, que sobre ti fue derramado. Hoy sea tu lugar en la paz y tu morada junto a Dios en Sión, con santa María, Virgen Madre de Dios, con san José y todos los ángeles y santos.`
            }
            className="priest-voice missal-prose"
          />
          <p className="rubric pt-1">
            {isEn ? '3. Prayer immediately after death:' : '3. Oración inmediatamente después de expirar:'}
          </p>
          <DialogueLine
            priest={isEn ? 'Saints of God, come to his (her) aid! Come to meet him (her), angels of the Lord!' : 'Santos de Dios, salgan a su encuentro; vengan a su encuentro, ángeles del Señor.'}
            response={isEn ? 'Receive his (her) soul and present him (her) to God the Most High.' : 'Reciban su alma y preséntenla ante el Altísimo.'}
          />
          <DialogueLine
            priest={isEn ? 'Eternal rest grant unto him (her), O Lord.' : 'Dale, Señor, el descanso eterno.'}
            response={isEn ? 'And let perpetual light shine upon him (her).' : 'Y brille para él (ella) la luz perpetua.'}
          />
        </section>
      )}

      {unMode === 'uncion' && (
        <>
          <RiteSummaryNav
            items={[
              { id: 'un-inicio', label: isEn ? 'I. Greeting' : 'I. Saludo' },
              { id: 'un-palabra', label: isEn ? 'II. Word & Litany' : 'II. Palabra y Letanía' },
              { id: 'un-oleo', label: isEn ? 'III. Oil' : 'III. Óleo' },
              { id: 'un-uncion', label: isEn ? 'IV. Anointing' : 'IV. Unción' },
              { id: 'un-viatico', label: isEn ? 'V. Viaticum' : 'V. Viático y Bendición' },
            ]}
          />

      {/* I. Ritos Iniciales, Aspersión y Acto Penitencial */}
      <section id="un-inicio" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Introductory Rites & Penitential Act' : 'I. Ritos Iniciales y Acto Penitencial'}
          vigilia={vigilia}
        />
        <DialogueLine
          priest={isEn ? 'Peace be to this house and to all who dwell in it.' : 'La paz del Señor esté en esta casa y en todos los que habitan en ella.'}
          response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
        />
        <p className="rubric">
          {isEn
            ? 'The priest sprinkles the sick person and the room with holy water:'
            : 'El sacerdote rocía con agua bendita al enfermo y la habitación diciendo:'}
        </p>
        <p className="priest-voice">
          {isEn
            ? 'Let this water call to mind our Baptism into Christ, who has redeemed us by his Death and Resurrection.'
            : 'Que esta agua nos recuerde nuestro Bautismo en Cristo, que nos redimió con su muerte y resurrección.'}
        </p>
        <p className="rubric pt-1">
          {isEn
            ? 'If the sick person wishes to celebrate Penance, the priest hears his or her confession privately; otherwise all join in the Penitential Act:'
            : 'Si el enfermo desea confesarse, el sacerdote escucha su confesión en privado; de lo contrario, todos hacen juntos el Acto Penitencial:'}
        </p>
        <p className="assembly-response whitespace-pre-line pl-3 border-l-2 border-[#B89758]/60 leading-[1.72]">
          {isEn
            ? 'I confess to almighty God and to you, my brothers and sisters, that I have greatly sinned, in my thoughts and in my words, in what I have done and in what I have failed to do, through my fault, through my fault, through my most grievous fault; therefore I ask blessed Mary ever-Virgin, all the Angels and Saints, and you, my brothers and sisters, to pray for me to the Lord our God.'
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

      {/* II. Liturgia de la Palabra y Letanía */}
      <section id="un-palabra" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'II. Liturgy of the Word & Litany' : 'II. Palabra de Dios y Letanía'}
          vigilia={vigilia}
        />
        <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
          {isEn ? 'Reading · Letter of Saint James 5:13–16' : 'Lectura · Carta del apóstol Santiago 5, 13-16'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? 'Is anyone among you suffering? He should pray. Is anyone in good spirits? He should sing praise. Is anyone among you sick? He should summon the presbyters of the church, and they should pray over him and anoint him with oil in the name of the Lord, and the prayer of faith will save the sick person, and the Lord will raise him up. If he has committed any sins, he will be forgiven.'
              : '¿Está sufriendo alguno de ustedes? Que ore. ¿Está alegre? Que cante himnos. ¿Está enfermo alguno de ustedes? Llame a los presbíteros de la Iglesia, para que oren por él y lo unjan con aceite en el nombre del Señor. La oración hecha con fe salvará al enfermo, el Señor lo aliviará y, si ha cometido pecados, le serán perdonados.'
          }
          className="priest-voice missal-prose"
        />
        <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B] pt-2">
          {isEn ? 'Gospel · Matthew 11:28–30' : 'Evangelio · San Mateo 11, 28-30'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? 'Jesus said: “Come to me, all you who labor and are burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am meek and humble of heart; and you will find rest for yourselves. For my yoke is easy, and my burden light.”'
              : 'En aquel tiempo, dijo Jesús: «Vengan a mí todos los que están fatigados y agobiados por la carga, y yo los aliviaré. Tomen mi yugo sobre ustedes y aprendan de mí, que soy manso y humilde de corazón, y encontrarán descanso, porque mi yugo es suave y mi carga ligera».'
          }
          className="priest-voice missal-prose"
        />

        <p className="rubric pt-2">
          {isEn ? 'Litany for the Sick Person:' : 'Letanía por el Enfermo:'}
        </p>
        <div className="space-y-2 pl-1">
          <DialogueLine
            priest={isEn ? `Look with love upon our brother (sister) ${sick} and fill him (her) with new hope and strength.` : `Mira con bondad a nuestro hermano(a) ${sick} y llénalo(a) de nueva esperanza y fortaleza.`}
            response={isEn ? 'Lord, have mercy.' : 'Te rogamos, óyenos.'}
          />
          <DialogueLine
            priest={isEn ? 'Relieve his (her) pain, free him (her) from sin, and deliver him (her) from every temptation.' : 'Alivia sus dolores, perdónale sus pecados y líbralo(a) de toda angustia.'}
            response={isEn ? 'Lord, have mercy.' : 'Te rogamos, óyenos.'}
          />
          <DialogueLine
            priest={isEn ? 'Sustain all doctors, nurses, and family members who care for the sick.' : 'Sostén con tu gracia a los médicos, enfermeras y familiares que cuidan de los enfermos.'}
            response={isEn ? 'Lord, have mercy.' : 'Te rogamos, óyenos.'}
          />
        </div>
      </section>

      {/* III. Imposición de Manos y Acción de Gracias sobre el Óleo */}
      <section id="un-oleo" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'III. Laying on of Hands & Prayer over the Oil' : 'III. Imposición de Manos y Oración sobre el Óleo'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'In silence, the priest lays his hands on the head of the sick person. Then he says the Prayer of Thanksgiving over the Oil of the Sick:'
            : 'En silencio, el sacerdote impone las manos sobre la cabeza del enfermo. Enseguida dice la acción de gracias sobre el Óleo de los Enfermos:'}
        </p>
        <DialogueLine
          priest={
            isEn
              ? 'Praise to you, God, the almighty Father: you sent your Son to live among us and bring us salvation. Ease the sufferings and comfort the weakness of your servant whom the Church anoints with this holy oil.'
              : 'Bendito seas, Dios, Padre todopoderoso, que enviaste a tu Hijo para nuestra salvación: alivia los dolores y conforta la debilidad de tu hijo(a) a quien la Iglesia unge en tu nombre con este óleo santo.'
          }
          response={isEn ? 'Blessed be God who heals us in Christ.' : 'Bendito seas por siempre, Señor.'}
        />
      </section>

      {/* IV. Sagrada Unción */}
      <section id="un-uncion" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'IV. Sacred Anointing' : 'IV. Sagrada Unción'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn ? 'The priest anoints the forehead with the Oil of the Sick:' : 'El sacerdote unge con el Óleo de los Enfermos la frente diciendo:'}
        </p>
        <div className="py-2.5 pl-4 border-l-2 border-[#9E1B1B] space-y-1.5">
          <p className="text-[19px] font-cinzel font-bold text-[#9E1B1B] leading-snug">
            <RubricatedText
              text={
                isEn
                  ? 'THROUGH THIS HOLY ANOINTING ✠ MAY THE LORD IN HIS LOVE AND MERCY HELP YOU WITH THE GRACE OF THE HOLY SPIRIT.'
                  : 'POR ESTA SANTA UNCIÓN ✠ Y POR SU BONDADOSA MISERICORDIA, TE AYUDE EL SEÑOR CON LA GRACIA DEL ESPÍRITU SANTO.'
              }
            />
          </p>
          <p className="assembly-response font-bold">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Amen.' : 'Amén.'}
          </p>
        </div>

        <p className="rubric pt-1">
          {isEn ? 'Then he anoints the palms of the hands saying:' : 'Luego unge las palmas de las manos diciendo:'}
        </p>
        <div className="py-2.5 pl-4 border-l-2 border-[#9E1B1B] space-y-1.5">
          <p className="text-[19px] font-cinzel font-bold text-[#9E1B1B] leading-snug">
            <RubricatedText
              text={
                isEn
                  ? 'MAY THE LORD WHO FREES YOU FROM SIN ✠ SAVE YOU AND RAISE YOU UP.'
                  : 'PARA QUE, LIBRE DE TUS PECADOS, ✠ TE CONCEDA LA SALVACIÓN Y TE RECONFORTE EN TU ENFERMEDAD.'
              }
            />
          </p>
          <p className="assembly-response font-bold">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Amen.' : 'Amén.'}
          </p>
        </div>
      </section>

      {/* V. Oración Conclusiva, Padre Nuestro, Viático y Bendición */}
      <section id="un-viatico" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'V. Concluding Prayer, Viaticum & Blessing' : 'V. Oración Conclusiva, Viático y Bendición'}
          vigilia={vigilia}
        />
        <MissalParagraph
          text={
            isEn
              ? `Father in heaven, through this holy anointing grant ${sick} comfort in suffering. When he (she) is afraid, give courage; when afflicted, give patience; when dejected, afford hope; and when alone, assure him (her) of the support of your holy people. Through Christ our Lord.`
              : `Señor y Redentor nuestro, alivia con la gracia del Espíritu Santo los padecimientos de ${sick}, sana sus heridas, perdona sus pecados, ahuyenta sus temores y devuélvele la salud espiritual y corporal según tu santa voluntad. Por Jesucristo, nuestro Señor.`
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>

        <p className="rubric pt-2">
          {isEn ? 'All pray the Lord’s Prayer together:' : 'Todos rezan juntos la oración del Señor:'}
        </p>
        <OurFatherBlock lang={lang} />

        {data.incluyeViatico && (
          <div className="pl-4 border-l-2 border-[#B89758] space-y-2.5 py-1">
            <p className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
              {isEn ? 'Holy Communion as Viaticum' : 'Sagrada Comunión como Viático'}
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
              priest={
                isEn
                  ? 'The Body of Christ. May the Lord Jesus Christ protect you and lead you to eternal life.'
                  : 'El Cuerpo de Cristo. Que el Señor te proteja y te lleve a la vida eterna.'
              }
              response={isEn ? 'Amen.' : 'Amén.'}
            />
          </div>
        )}

        <DialogueLine
          priest={
            isEn
              ? 'May almighty God bless you, the Father, and the Son, ✠ and the Holy Spirit.'
              : 'La bendición de Dios todopoderoso, ✠ Padre, Hijo y Espíritu Santo, descienda sobre ti y permanezca para siempre.'
          }
          response={isEn ? 'Amen.' : 'Amén.'}
        />
      </section>
        </>
      )}
    </div>
  );
};

/* ============================================================================
   4. RECONCILIACIÓN INDIVIDUAL (COMPLETO CON 3 LECTURAS BÍBLICAS · ES / EN)
   ============================================================================ */
export const ReconciliacionRiteBody: React.FC<{ data: ReconciliacionParams } & CommonProps> = ({
  data,
  lang,
  vigilia,
}) => {
  const isEn = lang === 'en';
  const parish = data.nombreParroquia.trim() || (lang === 'en' ? 'Order of Penance' : 'Ordo Paenitentiae');
  const [scriptureKey, setScriptureKey] = useState<'lc15' | '1jn1' | 'ez33'>('lc15');
  const [recMode, setRecMode] = useState<'individual' | 'comunitaria'>('individual');

  const scriptures = {
    lc15: {
      labelEs: 'Lc 15, 4-7 · El Buen Pastor',
      labelEn: 'Lk 15:4–7 · Good Shepherd',
      textEs:
        '«¿Quién de ustedes que tenga cien ovejas y pierda una de ellas, no deja las noventa y nueve en el campo y va en busca de la que se perdió hasta encontrarla? Y al encontrarla, se la pone sobre los hombros lleno de alegría. Les aseguro que así habrá más alegría en el cielo por un solo pecador que se convierte, que por noventa y nueve justos que no necesitan conversión».',
      textEn:
        '“What man among you having a hundred sheep and losing one of them would not leave the ninety-nine in the desert and go after the lost one until he finds it? And when he does find it, he sets it on his shoulders with great joy. I tell you, in just the same way there will be more joy in heaven over one sinner who repents than over ninety-nine righteous people who have no need of repentance.”',
    },
    '1jn1': {
      labelEs: '1 Jn 1, 8-9 · Fidelidad de Dios',
      labelEn: '1 Jn 1:8–9 · God’s Fidelity',
      textEs:
        '«Si decimos que no tenemos pecado, nos engañamos a nosotros mismos y la verdad no está en nosotros. Si confesamos nuestros pecados, él es fiel y justo para perdonarnos los pecados y purificarnos de toda maldad».',
      textEn:
        '“If we say, ‘We are without sin,’ we deceive ourselves, and the truth is not in us. If we acknowledge our sins, he is faithful and just and will forgive our sins and cleanse us from every wrongdoing.”',
    },
    ez33: {
      labelEs: 'Ez 33, 11 · Misericordia del Padre',
      labelEn: 'Ez 33:11 · Father’s Mercy',
      textEs:
        '«Te lo juro por mi vida, dice el Señor Dios: Yo no quiero la muerte del pecador, sino que cambie de conducta y viva. Conviértanse, apártense de su mal camino».',
      textEn:
        '“As I live, says the Lord God, I swear I take no pleasure in the death of the wicked man, but rather in the wicked man’s conversion, that he may live. Turn, turn from your evil ways!”',
    },
  };

  return (
    <div className="space-y-9">
      <header className="text-center space-y-2 pb-5 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Order of Penance · Individual Confession' : 'Ordo Paenitentiae · Reconciliación Individual'}
        </p>
        <h2 className="font-cinzel-decorative text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
          {isEn ? 'Rite for Reconciliation of Individual Penitents' : 'Ritual para la Reconciliación de un Solo Penitente'}
        </h2>
        <p className="text-xs font-sans text-[#6E6357]">{parish}</p>
      </header>

      <div className="no-print flex flex-wrap items-center justify-center gap-1.5 font-sans">
        {(
          [
            { id: 'individual', es: 'Forma A · Confesión Individual', en: 'Form A · Individual Confession' },
            { id: 'comunitaria', es: 'Forma B · Celebración Comunitaria', en: 'Form B · Communal Penance Service' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setRecMode(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
              recMode === tab.id
                ? 'bg-[#9E1B1B] text-[#FAF8F5] border-[#9E1B1B]'
                : 'bg-transparent text-[#9E1B1B] border-[#9E1B1B]/35 hover:bg-[#9E1B1B]/10'
            }`}
          >
            {isEn ? tab.en : tab.es}
          </button>
        ))}
      </div>

      {recMode === 'comunitaria' && (
        <section className="space-y-5">
          <MissalDivider
            symbol="✠"
            label={isEn ? 'Communal Celebration with Individual Confession (Form B)' : 'Celebración Penitencial Comunitaria (Forma B)'}
            vigilia={vigilia}
          />
          <p className="rubric">
            {isEn
              ? 'Ideal for Advent and Lent parish penance services. Structure: 1. Entrance Hymn & Opening Collect · 2. Liturgy of the Word & Homily · 3. Guided Examination of Conscience · 4. General Confession (I Confess) & Our Father · 5. Individual Confession & Absolution with available priests · 6. Thanksgiving Hymn & Final Blessing.'
              : 'Ideal para celebraciones penitenciales parroquiales en Adviento y Cuaresma. Esquema: 1. Canto y Oración Colecta · 2. Liturgia de la Palabra y Homilía · 3. Examen de conciencia guiado · 4. Yo confieso comunitario y Padre Nuestro · 5. Confesión y absolución individual con los sacerdotes disponibles · 6. Acción de gracias y Bendición final.'}
          </p>
          <MissalParagraph
            text={
              isEn
                ? 'Hear our prayers, O Lord, and look kindly upon your community gathered in repentance. Grant us sincere sorrow for our sins, courage to confess them with humility, and the joy of walking renewed in your mercy. Through Christ our Lord.'
                : 'Escucha, Señor, las súplicas de tu pueblo reunido con corazón humilde y penitente; concédenos un verdadero arrepentimiento, la valentía de confesar con sinceridad nuestras faltas y la alegría de caminar renovados en tu misericordia. Por Jesucristo, nuestro Señor.'
            }
            className="priest-voice missal-prose"
          />
          <p className="assembly-response pl-4"><span className="rubric mr-1.5 not-italic">℟.</span>{isEn ? 'Amen.' : 'Amén.'}</p>
          <OurFatherBlock lang={lang} />
          <p className="rubric">
            {isEn
              ? 'Penitents now approach the priests individually for Confession and Absolution (using the canonical Formula of Absolution in Form A).'
              : 'Los fieles se acercan ahora a los sacerdotes disponibles para la confesión y absolución individual (empleando la Fórmula Canónica de la Forma A).'}
          </p>
        </section>
      )}

      {recMode === 'individual' && (
        <>

      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Reception & Invitation to Trust' : 'I. Acogida e Invitación a la Confianza'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'The priest welcomes the penitent with paternal kindness. Together they make the Sign of the Cross:'
            : 'El confesor recibe al penitente con bondad paterna. Ambos se santiguan:'}
        </p>
        <DialogueLine
          priest={isEn ? '✠ In the name of the Father, and of the Son, and of the Holy Spirit.' : '✠ En el nombre del Padre, y del Hijo, y del Espíritu Santo.'}
          response={isEn ? 'Amen.' : 'Amén.'}
        />
        <MissalParagraph
          text={
            isEn
              ? 'May God, who has enlightened every heart, help you to know your sins and trust in his mercy.'
              : 'Dios, que ilumina todos los corazones, te conceda reconocer con verdad tus pecados y confiar plenamente en su misericordia.'
          }
          className="priest-voice missal-prose"
        />
      </section>

      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'II. Reading of the Word of God (Optional)' : 'II. Lectura Breve de la Palabra (Opcional)'}
          vigilia={vigilia}
        />
        <div className="no-print flex flex-wrap gap-1.5 font-sans">
          {(['lc15', '1jn1', 'ez33'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setScriptureKey(k)}
              className={`px-2.5 py-1 rounded text-[11px] font-bold border transition cursor-pointer ${
                scriptureKey === k
                  ? 'bg-[#9E1B1B] text-[#FAF8F5] border-[#9E1B1B]'
                  : 'bg-transparent text-[#9E1B1B] border-[#9E1B1B]/35 hover:bg-[#9E1B1B]/10'
              }`}
            >
              {isEn ? scriptures[k].labelEn : scriptures[k].labelEs}
            </button>
          ))}
        </div>
        <MissalParagraph
          text={isEn ? scriptures[scriptureKey].textEn : scriptures[scriptureKey].textEs}
          className="priest-voice missal-prose italic"
        />
      </section>

      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'III. Confession, Penance & Act of Contrition' : 'III. Confesión, Penitencia y Acto de Contrición'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'The penitent confesses his or her sins. The confessor offers brief pastoral guidance, assigns a fitting act of penance, and invites the penitent to pray an Act of Contrition:'
            : 'El penitente confiesa sus pecados. El sacerdote ofrece un breve consejo pastoral, impone una penitencia conveniente e invita al penitente a manifestar su contrición:'}
        </p>
        <div className="space-y-3 pl-3.5 border-l-2 border-[#B89758]">
          <p className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
            {isEn ? 'Classic Act of Contrition' : 'Acto de Contrición (Fórmula Clásica)'}
          </p>
          <p className="font-serif italic text-[18px] leading-[1.7]">
            {isEn
              ? '“My God, I am sorry for my sins with all my heart. In choosing to do wrong and failing to do good, I have sinned against you whom I should love above all things. I firmly intend, with your help, to do penance, to sin no more, and to avoid whatever leads me to sin. Amen.”'
              : '«Señor mío Jesucristo, Dios y Hombre verdadero, me pesa de todo corazón haber pecado contra ti; propongo firmemente, con la ayuda de tu gracia, enmendarme y evitar las ocasiones de pecar. Amén.»'}
          </p>
          <p className="missal-small-caps text-xs font-semibold text-[#9E1B1B] pt-1">
            {isEn ? 'Short Biblical Contrition' : 'Fórmula Breve Bíblica'}
          </p>
          <p className="font-serif italic text-[18px]">
            {isEn
              ? '“Lord Jesus, Son of God, have mercy on me, a sinner.”'
              : '«Señor Jesús, Hijo de Dios, ten misericordia de mí, que soy pecador.»'}
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'IV. Formula of Absolution' : 'IV. Fórmula Canónica de Absolución'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'The priest extends his hands (or at least his right hand) over the penitent’s head and says:'
            : 'El confesor extiende las manos (o al menos la mano derecha) sobre la cabeza del penitente y dice:'}
        </p>
        <div className="py-3 pl-4 border-l-2 border-[#9E1B1B] space-y-2.5">
          <p className="priest-voice leading-[1.72]">
            {isEn
              ? 'God, the Father of mercies, through the death and resurrection of his Son has reconciled the world to himself and poured out the Holy Spirit for the forgiveness of sins; through the ministry of the Church may God grant you pardon and peace.'
              : 'Dios, Padre misericordioso, que reconcilió consigo al mundo por la muerte y la resurrección de su Hijo y derramó el Espíritu Santo para la remisión de los pecados, te conceda, por el ministerio de la Iglesia, el perdón y la paz.'}
          </p>
          <p className="text-[19px] sm:text-[21px] font-cinzel font-bold text-[#9E1B1B] leading-snug">
            <RubricatedText
              text={
                isEn
                  ? 'AND I ABSOLVE YOU FROM YOUR SINS IN THE NAME OF THE FATHER, AND OF THE SON, ✠ AND OF THE HOLY SPIRIT.'
                  : 'Y YO TE ABSUELVO DE TUS PECADOS EN EL NOMBRE DEL PADRE, Y DEL HIJO, ✠ Y DEL ESPÍRITU SANTO.'
              }
            />
          </p>
          <p className="assembly-response font-bold">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Amen.' : 'Amén.'}
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'V. Proclamation of Praise & Dismissal' : 'V. Alabanza y Despedida'}
          vigilia={vigilia}
        />
        <DialogueLine
          priest={isEn ? 'Give thanks to the Lord, for he is good.' : 'Den gracias al Señor, porque es bueno.'}
          response={isEn ? 'For his mercy endures for ever.' : 'Porque es eterna su misericordia.'}
        />
        <p className="priest-voice pt-1">
          {isEn ? 'The Lord has freed you from your sins. Go in peace.' : 'El Señor ha perdonado tus pecados. Vete en paz.'}
        </p>
      </section>
        </>
      )}
    </div>
  );
};

/* ============================================================================
   5. ORDEN SAGRADO Y ENVÍO DE MINISTROS (COMPLETO POR TIPO · ES / EN)
   ============================================================================ */
export const OrdenRiteBody: React.FC<{ data: OrdenParams } & CommonProps> = ({
  data,
  lang,
  vigilia,
}) => {
  const isEn = lang === 'en';
  const candidate = data.nombreCandidato.trim() || 'N.';
  const bishop = data.nombreObispo.trim() || (isEn ? 'the Bishop / Celebrant' : 'el Obispo / Celebrante');
  const parish = data.nombreParroquia.trim() || (isEn ? 'Pontificale Romanum' : 'Pontifical Romano');
  const isLaity = data.tipoMinisterio === 'ministros';
  const isDeacon = data.tipoMinisterio === 'diaconado';

  return (
    <div className="space-y-9">
      <header className="text-center space-y-2 pb-5 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isLaity
            ? isEn
              ? 'Book of Blessings · Commissioning of Ministers'
              : 'Bendicional · Envío de Ministros Extraordinarios'
            : isEn
              ? 'Roman Pontifical · Rite of Ordination'
              : 'Pontifical Romano · Liturgia de Ordenación'}
        </p>
        <h2 className="font-cinzel-decorative text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
          <RubricatedText
            text={
              isLaity
                ? isEn
                  ? `Commissioning of Extraordinary Ministers · ${candidate}`
                  : `Envío de Ministros Extraordinarios · ${candidate}`
                : isDeacon
                  ? isEn
                    ? `Ordination of a Deacon · ${candidate}`
                    : `Ordenación de Diácono · ${candidate}`
                  : isEn
                    ? `Ordination of a Priest · ${candidate}`
                    : `Ordenación de Presbítero · ${candidate}`
            }
          />
        </h2>
        <p className="text-xs font-sans text-[#6E6357]">
          {parish} · {bishop}
        </p>
      </header>

      {/* I. Presentación y Elección */}
      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Calling & Presentation' : 'I. Llamado y Presentación'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'After the proclamation of the Gospel, the candidate is called by name and steps forward:'
            : 'Después de la proclamación del Evangelio, el candidato es llamado por su nombre y se adelanta diciendo:'}
        </p>
        <DialogueLine
          priest={isEn ? `Let ${candidate} come forward.` : `Acérquese ${candidate}.`}
          response={isEn ? 'Present.' : 'Presente.'}
        />
        <DialogueLine
          priest={
            isEn
              ? 'Relying on the help of the Lord God and our Savior Jesus Christ, we choose this our brother (sister) for the service of the Church.'
              : 'Con el auxilio de Dios y de Jesucristo, nuestro Salvador, elegimos a este hermano(a) nuestro(a) para el servicio de la Iglesia.'
          }
          response={isEn ? 'Thanks be to God.' : 'Demos gracias a Dios.'}
        />
      </section>

      {/* II. Interrogatorio y Promesas */}
      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'II. Examination & Promise of Fidelity' : 'II. Interrogatorio y Promesas'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'After the homily, the elect stands before the celebrant and responds to the questions:'
            : 'Terminada la homilía, el elegido se coloca de pie ante el celebrante y responde a las preguntas:'}
        </p>
        <div className="space-y-2.5 pl-1">
          {isLaity ? (
            <>
              <DialogueLine
                priest={
                  isEn
                    ? 'Are you resolved to undertake the office of giving the Body and Blood of the Lord to your brothers and sisters, and so serve to build up the Church?'
                    : '¿Quieres desempeñar el ministerio de distribuir el Cuerpo y la Sangre del Señor a tus hermanos, sirviendo así a la edificación de la Iglesia?'
                }
                response={isEn ? 'I am.' : 'Sí, quiero.'}
              />
              <DialogueLine
                priest={
                  isEn
                    ? 'Are you resolved to administer the Holy Eucharist with the utmost care and reverence, especially to the sick and homebound?'
                    : '¿Quieres ejercer este ministerio con gran reverencia y cuidado, llevando con amor la Comunión a los enfermos y ancianos de nuestra comunidad?'
                }
                response={isEn ? 'I am.' : 'Sí, quiero.'}
              />
            </>
          ) : (
            <>
              <DialogueLine
                priest={
                  isEn
                    ? 'Do you resolve to discharge unfailingly the office of ministry in communion with the Order of Bishops, caring for the flock of the Lord?'
                    : '¿Quieres desempeñar fielmente el ministerio que se te confía en comunión con el orden episcopal, apacentando al pueblo de Dios bajo la guía del Espíritu Santo?'
                }
                response={isEn ? 'I do.' : 'Sí, quiero.'}
              />
              <DialogueLine
                priest={
                  isEn
                    ? 'Do you resolve to celebrate faithfully the mysteries of Christ and proclaim the Gospel with clarity and love?'
                    : '¿Quieres celebrar con piedad y fidelidad los misterios de Cristo y anunciar el Evangelio con claridad y entrega generosa?'
                }
                response={isEn ? 'I do.' : 'Sí, quiero.'}
              />
              <DialogueLine
                priest={
                  isEn
                    ? 'Do you promise respect and obedience to me and my successors?'
                    : '¿Prometes respeto y obediencia a mí y a mis sucesores?'
                }
                response={isEn ? 'I do.' : 'Prometo.'}
              />
            </>
          )}
        </div>
        <p className="priest-voice pt-1">
          {isEn
            ? 'May God who has begun the good work in you bring it to fulfillment.'
            : 'Dios, que comenzó en ti la obra buena, él mismo la lleve a término.'}
        </p>
      </section>

      {/* III. Oración de Bendición / Consagración */}
      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={
            isLaity
              ? isEn
                ? 'III. Prayer of Blessing & Commissioning'
                : 'III. Oración de Bendición y Envío'
              : isEn
                ? 'III. Litany, Laying on of Hands & Prayer of Ordination'
                : 'III. Letanía, Imposición de Manos y Plegaria'
          }
          vigilia={vigilia}
        />
        {!isLaity && (
          <p className="rubric">
            {isEn
              ? 'The elect lies prostrate while the assembly kneels for the Litany of the Saints. Then the Bishop lays hands on the head of the elect in silence and proclaims the Prayer of Ordination.'
              : 'El elegido se postra mientras la asamblea se arrodilla para la Letanía de los Santos. Después el Obispo impone en silencio las manos sobre la cabeza del elegido y proclama la Plegaria de Ordenación.'}
          </p>
        )}
        <MissalParagraph
          text={
            isLaity
              ? isEn
                ? `Merciful Father, creator and guide of your family, bless ✠ our brother (sister) ${candidate}. May he (she) faithfully give the Bread of Life to your people, especially the sick; strengthened by this Sacrament, may we come at last to the banquet of heaven. Through Christ our Lord.`
                : `Padre misericordioso, creador y guía de tu familia, bendice ✠ a nuestro hermano(a) ${candidate}, para que distribuya fielmente el Pan de Vida a sus hermanos, especialmente a los enfermos, y, fortalecidos todos por este sacramento, lleguemos un día al banquete del cielo. Por Jesucristo, nuestro Señor.`
              : isEn
                ? `Draw near, O Lord, holy Father, almighty and eternal God, and pour out upon this your servant ${candidate} the grace of the Holy Spirit, that he may be steadfast in faith, pure in heart, and faithful in serving your altar and your holy people. Through Christ our Lord.`
                : `Acércate, Señor, Padre santo, Dios todopoderoso y eterno, y derrama sobre este siervo tuyo ${candidate} la gracia del Espíritu Santo, para que sea firme en la fe, limpio de corazón y fiel en el servicio de tu altar y de tu pueblo santo. Por Jesucristo, nuestro Señor.`
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>
      </section>

      {/* IV. Ritos Explicativos */}
      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'IV. Explanatory Rites & Sending' : 'IV. Ritos Explicativos y Envío'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isLaity
            ? isEn
              ? 'The celebrant hands the minister a blessed cross or pyx (for bringing Communion to the sick) and imparts the final blessing:'
              : 'El celebrante entrega al ministro la cruz distintiva o la teca para llevar la Comunión a los enfermos e imparte la bendición:'
            : isDeacon
              ? isEn
                ? 'Investiture with stole and dalmatic, and presentation of the Book of the Gospels:'
                : 'Imposición de la estola diagonal y la dalmática, y entrega del Libro de los Evangelios:'
              : isEn
                ? 'Investiture with stole and chasuble, anointing of hands with Chrism, and presentation of the Paten and Chalice:'
                : 'Imposición de la estola y casulla, unción de las manos con el Santo Crisma y entrega de la Patena y el Cáliz:'}
        </p>
        <MissalParagraph
          text={
            isLaity
              ? isEn
                ? 'Receive this sign of service to the Eucharistic table. Carry Christ with love to your brothers and sisters, especially those who suffer in sickness or solitude.'
                : 'Recibe este signo de servicio a la mesa eucarística. Lleva a Cristo con amor y reverencia a tus hermanos, especialmente a los enfermos y a quienes viven en soledad.'
              : isDeacon
                ? isEn
                  ? 'Receive the Gospel of Christ, whose herald you have become. Believe what you read, teach what you believe, and practice what you teach.'
                  : 'Recibe el Evangelio de Cristo, del cual te has constituido mensajero; convierte en fe viva lo que lees, y lo que has hecho fe viva enséñalo, y cumple aquello que has enseñado.'
                : isEn
                  ? 'Receive the oblation of the holy people, to be offered to God. Understand what you do, imitate what you celebrate, and conform your life to the mystery of the Lord’s Cross.'
                  : 'Recibe la ofrenda del pueblo santo para presentarla a Dios. Considera lo que realizas, imita lo que conmemoras y conforma tu vida con el misterio de la cruz del Señor.'
          }
          className="priest-voice missal-prose"
        />
      </section>
    </div>
  );
};
