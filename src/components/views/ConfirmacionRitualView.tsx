import React, { useState } from 'react';
import { ConfirmacionParams } from '../../types/liturgia';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { DialogueLine, OurFatherBlock } from './SacramentosInlineRites';
import { RiteSummaryNav, OrElseSeparator } from './BendicionalRites';

interface ConfirmacionRitualViewProps {
  data: ConfirmacionParams;
  lang?: 'es' | 'en';
  vigilia?: boolean;
}

/**
 * Ritual de la Confirmación (Ordo Confirmationis · Pontifical Romano · CEM México / USCCB).
 * Celebración íntegra dentro y fuera de la Misa con Presentación, Renovación de Promesas,
 * Imposición de Manos (7 dones), Crismación, Preces propias, Propios de la Misa y Bendición Solemne.
 */
export const ConfirmacionRitualView: React.FC<ConfirmacionRitualViewProps> = ({
  data,
  lang = 'es',
  vigilia = false,
}) => {
  const isEn = lang === 'en';
  const [mode, setMode] = useState<'en_misa' | 'fuera_misa'>('en_misa');

  const obispo = data.nombreObispo.trim() || (isEn ? 'the Bishop' : 'el Señor Obispo');
  const pastor = data.nombrePastor.trim() || (isEn ? 'the Pastor' : 'el Párroco');
  const parroquia =
    data.nombreParroquia.trim() ||
    (isEn ? 'St. Peter the Apostle Parish' : 'Parroquia San Pedro Apóstol');
  const cantidad = data.cantidadConfirmandos.trim();
  const fecha = data.fecha.trim();

  return (
    <div className="space-y-9">
      {/* Cabecera tipográfica limpia del Ritual */}
      <header className="text-center space-y-2 pb-4 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Pontificale Romanum · Order of Confirmation' : 'Pontifical Romano · Ritual de la Confirmación'}
        </p>
        <h2
          className={`font-cinzel-decorative text-2xl sm:text-3xl font-bold ${
            vigilia ? 'text-[#F6EBD4]' : 'text-[#1A1A1A]'
          }`}
        >
          {isEn ? 'Celebration of Confirmation' : 'Celebración de la Confirmación'}
        </h2>
        <p className="rubric text-[13.5px]">
          {parroquia}
          {cantidad ? ` · ${cantidad} ${isEn ? 'candidates' : 'confirmandos'}` : ''}
          {fecha ? ` · ${fecha}` : ''}
        </p>

        {/* Selector editorial limpio: Dentro / Fuera de la Misa */}
        <div className="no-print flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-2 text-sm">
          {(
            [
              { id: 'en_misa', es: 'Dentro de la Misa (Rito Ordinario)', en: 'Within Mass (Ordinary Form)' },
              { id: 'fuera_misa', es: 'Fuera de la Misa', en: 'Outside Mass' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`font-serif italic transition cursor-pointer ${
                mode === m.id
                  ? vigilia
                    ? 'text-[#F5DFAA] font-bold underline decoration-[#E8C36A] underline-offset-4'
                    : 'text-[#9E1B1B] font-bold underline decoration-[#9E1B1B] underline-offset-4'
                  : vigilia
                    ? 'text-[#C8B99B] hover:text-[#FFF7E2]'
                    : 'text-[#9E1B1B]/70 hover:text-[#9E1B1B]'
              }`}
            >
              {isEn ? m.en : m.es}
            </button>
          ))}
        </div>
      </header>

      <RiteSummaryNav
        items={[
          { id: 'conf-iniciales', label: isEn ? 'I. Opening & Collect' : 'I. Acogida y Colecta' },
          { id: 'conf-presentacion', label: isEn ? 'II. Presentation & Promises' : 'II. Presentación y Promesas' },
          { id: 'conf-crismacion', label: isEn ? 'III. Laying on of Hands & Anointing' : 'III. Imposición y Crismación' },
          { id: 'conf-preces', label: isEn ? 'IV. Prayers & Eucharist' : 'IV. Preces y Eucaristía' },
          { id: 'conf-bendicion', label: isEn ? 'V. Solemn Blessing' : 'V. Bendición Solemne' },
        ]}
      />

      {/* ====================================================================
          I. RITOS INICIALES Y ORACIÓN COLECTA
         ==================================================================== */}
      <section id="conf-iniciales" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Introductory Rites & Collect' : 'I. Ritos Iniciales y Oración Colecta'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? `Vestments: Red (or White / color of the day on Solemnities). Presider: ${obispo}. After the Sign of the Cross, Greeting («Peace be with you» if a Bishop presides), Penitential Act, and Gloria (in the Ritual Mass), the celebrant says the Collect:`
            : `Ornamentos: Rojo (o Blanco / color del día si es Solemnidad). Preside: ${obispo}. Hechos la Señal de la Cruz, el Saludo («La paz esté con ustedes» si preside el Obispo), el Acto Penitencial y el Gloria (en Misa Ritual), dice la Oración Colecta:`}
        </p>
        <DialogueLine
          priest={isEn ? 'Peace be with you.' : 'La paz esté con ustedes.'}
          response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
        />
        <p className="rubric">{isEn ? 'Collect (Ritual Mass for Confirmation):' : 'Oración Colecta (Misa Ritual de Confirmación):'}</p>
        <MissalParagraph
          text={
            isEn
              ? 'Grant, we pray, almighty and merciful God, that the Holy Spirit, coming near and dwelling graciously within us, may make of us a perfect temple of his glory. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.'
              : 'Te pedimos, Dios todopoderoso y misericordioso, que el Espíritu Santo venga a morar en nosotros y nos convierta en templos perfectos de su gloria. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.'
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>

        <OrElseSeparator lang={lang} />

        <p className="priest-voice leading-[1.72]">
          {isEn
            ? 'Fulfill for us your gracious promise, O Lord, we pray, so that by his coming the Holy Spirit may make us witnesses before the world to the Gospel of our Lord Jesus Christ. Who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.'
            : 'Cumple, Señor, en nosotros tu promesa, para que el Espíritu Santo, viniendo sobre estos hijos tuyos, los haga testigos valientes del Evangelio de nuestro Señor Jesucristo ante el mundo. Él, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.'}
        </p>
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>

        <p className="rubric pt-1">
          {isEn
            ? 'Liturgy of the Word (Lectionary for Confirmation): First Reading (e.g. Is 11:1-4a or Acts 8:14-17), Responsorial Psalm (Ps 104: «Lord, send out your Spirit, and renew the face of the earth»), Second Reading (e.g. Gal 5:16-25 or Eph 4:1-6), and Gospel (e.g. Jn 14:15-17 or Lk 4:16-22).'
            : 'Liturgia de la Palabra (Leccionario de Confirmación): Primera Lectura (v. gr. Is 11, 1-4a o Hch 8, 14-17), Salmo Responsorial (Sal 103: «Envía, Señor, tu Espíritu a renovar la tierra»), Segunda Lectura (Gál 5, 16-25 o Ef 4, 1-6) y Santo Evangelio (Jn 14, 15-17 o Lc 4, 16-22).'}
        </p>
      </section>

      {/* ====================================================================
          II. PRESENTACIÓN DE LOS CONFIRMANDOS Y RENOVACIÓN DE PROMESAS
         ==================================================================== */}
      <section id="conf-presentacion" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={
            isEn
              ? 'II. Presentation of the Candidates & Renewal of Baptismal Promises'
              : 'II. Presentación de los Confirmandos y Renovación Bautismal'
          }
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? `After the Gospel, the Bishop takes his seat. ${pastor} (or a deacon/catechist) presents the candidates for Confirmation:`
            : `Proclamado el Evangelio, el celebrante toma asiento. ${pastor} (o un diácono/catequista) presenta a los candidatos:`}
        </p>
        <p className="priest-voice leading-[1.72]">
          <span className="rubric mr-1.5 not-italic">℣.</span>
          {isEn
            ? `Reverend Father (${obispo}), our parish community of ${parroquia} presents ${cantidad ? `these ${cantidad} candidates` : 'these candidates'} who ask to receive the Sacrament of Confirmation. Having been baptized in Christ and instructed in the faith of the Church, they are ready to receive the gift of the Holy Spirit.`
            : `Reverendísimo Padre (${obispo}): la comunidad de ${parroquia} presenta ${cantidad ? `a estos ${cantidad} hermanos nuestros` : 'a estos hijos de la Iglesia'} que piden recibir el sacramento de la Confirmación. Habiendo sido bautizados y preparados convenientemente en la catequesis, damos testimonio de que están dispuestos a recibir la plenitud del Espíritu Santo.`}
        </p>
        <p className="rubric">
          {isEn
            ? 'The candidates stand when their names are called (or together as a group) and reply: «Present.» Then the Bishop delivers the Homily.'
            : 'Los confirmandos se ponen de pie al ser llamados (o juntos) y responden: «Presente.» A continuación el Obispo pronuncia la Homilía.'}
        </p>

        <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B] pt-2">
          {isEn ? 'Renewal of Baptismal Promises' : 'Renovación de las Promesas del Bautismo'}
        </h3>
        <p className="rubric">
          {isEn
            ? 'After the Homily, the candidates stand and the Bishop questions them:'
            : 'Terminada la Homilía, los confirmandos se ponen de pie y el celebrante los interroga:'}
        </p>
        <div className="space-y-2.5 pl-2">
          <DialogueLine
            priest={
              isEn
                ? 'Do you renounce Satan, and all his works, and all his empty promises?'
                : '¿Renuncian a Satanás, a todas sus obras y a todas sus seducciones?'
            }
            response={isEn ? 'I do.' : 'Sí, renuncio.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Do you believe in God, the Father almighty, Creator of heaven and earth?'
                : '¿Creen en Dios, Padre todopoderoso, Creador del cielo y de la tierra?'
            }
            response={isEn ? 'I do.' : 'Sí, creo.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Do you believe in Jesus Christ, his only Son, our Lord, who was born of the Virgin Mary, suffered death and was buried, rose again from the dead and is seated at the right hand of the Father?'
                : '¿Creen en Jesucristo, su único Hijo, nuestro Señor, que nació de santa María Virgen, padeció, fue sepultado, resucitó de entre los muertos y está sentado a la derecha del Padre?'
            }
            response={isEn ? 'I do.' : 'Sí, creo.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Do you believe in the Holy Spirit, the Lord, the giver of life, who today through the Sacrament of Confirmation is given to you in a special way just as he was given to the Apostles on the day of Pentecost?'
                : '¿Creen en el Espíritu Santo, Señor y dador de vida, que hoy les será comunicado de un modo singular por el sacramento de la Confirmación, como fue dado a los Apóstoles el día de Pentecostés?'
            }
            response={isEn ? 'I do.' : 'Sí, creo.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Do you believe in the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting?'
                : '¿Creen en la santa Iglesia católica, en la comunión de los santos, en el perdón de los pecados, en la resurrección de los muertos y en la vida eterna?'
            }
            response={isEn ? 'I do.' : 'Sí, creo.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'This is our faith. This is the faith of the Church. We are proud to profess it in Christ Jesus our Lord.'
                : 'Ésta es nuestra fe. Ésta es la fe de la Iglesia, que nos gloriamos de profesar en Cristo Jesús, Señor nuestro.'
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
        </div>
      </section>

      {/* ====================================================================
          III. IMPOSICIÓN DE LAS MANOS Y CRISMACIÓN
         ==================================================================== */}
      <section id="conf-crismacion" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'III. The Laying on of Hands & Anointing with Chrism' : 'III. Imposición de las Manos y Crismación'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'The Bishop (and any concelebrating priests associated with him) stands facing the people, with hands joined, and says:'
            : 'El Obispo (junto con los presbíteros asociados a él), de pie y de cara al pueblo, con las manos juntas, dice:'}
        </p>
        <p className="priest-voice leading-[1.72]">
          {isEn
            ? 'Dearly beloved, let us pray to God the almighty Father, for these, his adopted sons and daughters, already born again to eternal life in Baptism, that he will graciously pour out the Holy Spirit upon them to confirm them with his abundant gifts, and through his anointing conform them more fully to Christ, the Son of God.'
            : 'Oremos, hermanos, a Dios Padre todopoderoso, y pidámosle que derrame el Espíritu Santo sobre estos hijos de adopción que renacieron ya a la vida eterna en el Bautismo, para que los fortalezca con la abundancia de sus dones, los consagre con su unción espiritual y haga de ellos imagen perfecta de Jesucristo.'}
        </p>
        <p className="rubric">
          {isEn
            ? 'All pray in silence for a short time. Then the Bishop and the priests associated with him lay hands upon all the candidates (by extending their hands over them). The Bishop alone says:'
            : 'Todos oran en silencio unos momentos. Después el Obispo y los presbíteros asociados imponen las manos sobre todos los confirmandos (extendiéndolas hacia ellos). Sólo el Obispo dice:'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? 'Almighty God, Father of our Lord Jesus Christ, who brought these your servants to new birth by water and the Holy Spirit, freeing them from sin: send upon them, O Lord, the Holy Spirit, the Paraclete; give them the spirit of wisdom and understanding, the spirit of counsel and fortitude, the spirit of knowledge and piety; fill them with the spirit of the fear of the Lord. Through Christ our Lord.'
              : 'Dios todopoderoso, Padre de nuestro Señor Jesucristo, que regeneraste por el agua y el Espíritu Santo a estos siervos tuyos y los libraste del pecado: escucha nuestra oración y envía sobre ellos el Espíritu Santo Paráclito; llénalos de espíritu de sabiduría y de inteligencia, de espíritu de consejo y de fortaleza, de espíritu de ciencia y de piedad, y cólmalos del espíritu de tu santo temor. Por Jesucristo, nuestro Señor.'
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>

        <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B] pt-2">
          {isEn ? 'Anointing with Sacred Chrism' : 'Crismación con el Santo Crisma'}
        </h3>
        <p className="rubric">
          {isEn
            ? 'The Sacred Chrism is brought by the Deacon to the Bishop. Each candidate approaches with his or her sponsor, who places the right hand on the candidate’s shoulder and gives the candidate’s name. The Bishop dips his right thumb in the Chrism and makes the Sign of the Cross on the forehead of the one to be confirmed, saying:'
            : 'El diácono presenta el Santo Crisma al Obispo. Cada confirmando se acerca con su padrino o madrina, quien coloca la mano derecha sobre el hombro del confirmando y dice su nombre. El Obispo moja el pulgar derecho en el Crisma y hace con él la señal de la cruz sobre la frente del confirmando, diciendo:'}
        </p>
        <div className="space-y-2 pl-3 border-l-2 border-[#9E1B1B]">
          <DialogueLine
            priest={
              isEn
                ? 'N., be sealed with the Gift of the Holy Spirit.'
                : 'N., recibe por esta señal el Don del Espíritu Santo.'
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
          <DialogueLine
            priest={isEn ? 'Peace be with you.' : 'La paz sea contigo.'}
            response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
          />
        </div>
        <p className="rubric">
          {isEn
            ? 'During the anointing a suitable hymn is sung. Afterwards the Bishop washes his hands.'
            : 'Mientras se realiza la crismación se entona un canto apropiado al Espíritu Santo. Al terminar, el Obispo se lava las manos.'}
        </p>
      </section>

      {/* ====================================================================
          IV. ORACIÓN UNIVERSAL Y PROPIOS DE LA EUCARISTÍA
         ==================================================================== */}
      <section id="conf-preces" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={
            mode === 'en_misa'
              ? isEn
                ? 'IV. General Intercessions & Proper Mass Prayers'
                : 'IV. Oración Universal y Propios de la Misa'
              : isEn
                ? 'IV. General Intercessions & Lord’s Prayer'
                : 'IV. Oración Universal y Padre Nuestro'
          }
          vigilia={vigilia}
        />
        <p className="priest-voice leading-[1.72]">
          {isEn
            ? 'My dear brothers and sisters, let us humbly pray to God the almighty Father and be of one mind in our prayer, just as faith, hope, and charity, which proceed from his Holy Spirit, are one.'
            : 'Oremos, hermanos, a Dios Padre todopoderoso, y ya que es una misma la fe, la esperanza y el amor que el Espíritu Santo ha infundido en todos nosotros, que nuestra oración sea también unánime ante la presencia de nuestro Padre común:'}
        </p>
        <p className="assembly-response pl-4 font-semibold">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'}
        </p>
        <ol className="list-decimal pl-6 space-y-2 priest-voice text-[17.5px] leading-[1.68]">
          {(isEn
            ? [
                'For these his servants, whom the gift of the Holy Spirit has confirmed: that, planted in faith and grounded in love, they may bear witness to Christ the Lord by their way of life, let us pray to the Lord.',
                'For their parents and sponsors: that by word and example they may continue to encourage those whom they have sponsored in the faith to follow in the footsteps of Christ, let us pray to the Lord.',
                'For the holy Church of God, together with N. our Pope, N. our Bishop, and all the Bishops: that, gathered by the Holy Spirit, the Church may grow and increase in unity of faith and love until the coming of the Lord, let us pray to the Lord.',
                'For the whole world: that all people, who have one Maker and Father, may acknowledge one another as brothers and sisters, without discrimination of race or nation, and with sincere hearts seek the Kingdom of God, which is peace and joy in the Holy Spirit, let us pray to the Lord.',
              ]
            : [
                'Por estos hijos de Dios, confirmados hoy con el don del Espíritu Santo: para que, arraigados en la fe y fundamentados en la caridad, den testimonio de Cristo el Señor con su propia vida. Roguemos al Señor.',
                'Por sus padres, padrinos y catequistas: para que con su palabra y su ejemplo los animen siempre a seguir fielmente las huellas de Cristo. Roguemos al Señor.',
                'Por la santa Iglesia de Dios, con el Papa N., con nuestro Obispo N. y todos los obispos: para que, congregada por el Espíritu Santo, crezca en la unidad de la fe y del amor hasta la venida del Señor. Roguemos al Señor.',
                'Por todos los hombres del mundo entero: para que, reconociéndose hermanos e hijos de un mismo Padre, busquen con sincero corazón el Reino de Dios, que es paz y gozo en el Espíritu Santo. Roguemos al Señor.',
              ]
          ).map((pet, i) => (
            <li key={i}>
              <RubricatedText text={pet} /> <span className="rubric not-italic font-semibold ml-1">℟.</span>
            </li>
          ))}
        </ol>
        <MissalParagraph
          text={
            isEn
              ? 'O God, who gave the Holy Spirit to your Apostles and willed that through them and their successors the same Spirit be handed on to the rest of the faithful, listen favorably to our prayer, and grant that your divine grace, which was at work when the Gospel was first proclaimed, may now spread through the hearts of those who believe in you. Through Christ our Lord.'
              : 'Señor Dios nuestro, que diste el Espíritu Santo a tus Apóstoles y quisiste que por medio de ellos y de sus sucesores fuera transmitido a los demás fieles, atiende benignamente nuestras súplicas y haz que aquello que tu gracia obró en los comienzos de la predicación evangélica se realice también hoy en el corazón de los creyentes. Por Jesucristo, nuestro Señor.'
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>

        {mode === 'en_misa' ? (
          <div className="space-y-4 pt-2">
            <p className="rubric font-semibold">
              {isEn ? 'Prayer over the Offerings:' : 'Oración sobre las Ofrendas:'}
            </p>
            <p className="priest-voice leading-[1.72]">
              {isEn
                ? 'Receive in your mercy, O Lord, the prayers of your servants and grant that, being conformed more perfectly to your Son, they may grow steadily in bearing witness to him, as they share in the memorial of his redemption, by which he gained for us your Holy Spirit. Through Christ our Lord.'
                : 'Recibe, Señor, con bondad las ofrendas de tu familia y concede a quienes has fortalecido con el don del Espíritu Santo guardar fielmente lo que recibieron y dar constante testimonio de tu Hijo. Por Jesucristo, nuestro Señor.'}
            </p>
            <p className="rubric font-semibold">
              {isEn ? 'Proper Hanc Igitur (in Eucharistic Prayer I):' : '«Acepta, Señor» propio (en el Canon Romano):'}
            </p>
            <p className="priest-voice leading-[1.72]">
              {isEn
                ? 'Therefore, Lord, we pray: graciously accept this oblation of our service, that of your whole family, which we make to you also for these your servants, whom you have been pleased to confirm by the gift of the Holy Spirit; and graciously keep in them the grace you have given.'
                : 'Acepta, Señor, en tu bondad, esta ofrenda de tus siervos y de toda tu familia santa, que te presentamos especialmente por estos hijos tuyos, a quienes hoy te has dignado confirmar con el don del Espíritu Santo; y conserva en ellos tu gracia.'}
            </p>
            <p className="rubric font-semibold">
              {isEn ? 'Prayer after Communion:' : 'Oración después de la Comunión:'}
            </p>
            <p className="priest-voice leading-[1.72]">
              {isEn
                ? 'Accompany with your blessing from this day forward, O Lord, those who have been anointed with the Holy Spirit and nourished by the Sacrament of your Son, so that, with all trials overcome, they may gladden your Church by their holiness and, through their works and their charity, foster her growth in the world. Through Christ our Lord.'
                : 'Acompaña siempre con tu bendición, Señor, a quienes hoy has ungido con el Espíritu Santo y alimentado con el sacramento de tu Hijo, para que, superando todas las adversidades, alegren a tu Iglesia con la santidad de su vida y la hagan crecer en el mundo con su caridad y sus obras. Por Jesucristo, nuestro Señor.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3 pt-2">
            <p className="rubric">
              {isEn ? 'All stand and recite the Lord’s Prayer together:' : 'Todos de pie rezan juntos el Padre Nuestro:'}
            </p>
            <OurFatherBlock lang={lang} />
          </div>
        )}
      </section>

      {/* ====================================================================
          V. BENDICIÓN SOLEMNE PROPIA DE LA CONFIRMACIÓN
         ==================================================================== */}
      <section id="conf-bendicion" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'V. Solemn Blessing of Confirmation' : 'V. Bendición Solemne de la Confirmación'}
          vigilia={vigilia}
        />
        <div className="space-y-2 pl-2">
          <DialogueLine
            priest={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
            response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
          />
          <p className="priest-voice">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {isEn ? 'Bow down for the blessing.' : 'Inclinen la cabeza para recibir la bendición.'}
          </p>
        </div>
        <div className="space-y-3 pl-1">
          {(isEn
            ? [
                'May God the Father almighty bless you, whom he has made his adopted sons and daughters reborn from water and the Holy Spirit, and may he keep you worthy of his fatherly love.',
                'May his Only Begotten Son, who promised that the Spirit of truth would abide in his Church, bless you and confirm you by his power in the confession of the true faith.',
                'May the Holy Spirit, who kindles the fire of charity in the hearts of disciples, bless you and lead you blameless and gathered as one into the joy of the Kingdom of God.',
              ]
            : [
                'Dios Padre todopoderoso, que los adoptó como hijos, haciéndolos renacer del agua y del Espíritu Santo, los bendiga y los haga siempre dignos de su amor paternal.',
                'Su Hijo único, que prometió que el Espíritu de la verdad permanecería en su Iglesia, los bendiga y los fortalezca en la confesión de la fe verdadera.',
                'El Espíritu Santo, que encendió el fuego de la caridad en el corazón de los discípulos, los bendiga y, congregándolos en la unidad, los conduzca sin tropiezo al gozo del Reino de Dios.',
              ]
          ).map((inv, idx) => (
            <DialogueLine key={idx} priest={inv} response={isEn ? 'Amen.' : 'Amén.'} />
          ))}
          <DialogueLine
            priest={
              isEn
                ? 'And may almighty God bless all of you, who are gathered here, the Father, ✠ and the Son, ✠ and the Holy Spirit. ✠'
                : 'Y la bendición de Dios todopoderoso, ✠ Padre, ✠ Hijo ✠ y Espíritu Santo, descienda sobre ustedes y permanezca para siempre.'
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
        </div>
      </section>
    </div>
  );
};
