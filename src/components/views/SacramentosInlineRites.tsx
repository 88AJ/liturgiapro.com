import React, { useState } from 'react';
import { BautismoParams, ExequiasParams } from '../../types/liturgia';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { RiteSummaryNav } from './BendicionalRites';
export {
  UncionRiteBody,
  ReconciliacionRiteBody,
  OrdenRiteBody,
  type UncionParams,
  type ReconciliacionParams,
  type OrdenParams,
} from './SacramentosPastoralRites';

interface CommonProps {
  lang: 'es' | 'en';
  vigilia: boolean;
}

export const DialogueLine: React.FC<{
  priest?: string;
  response?: string;
  v?: string;
  r?: string;
}> = ({ priest, response, v, r }) => {
  const vText = priest ?? v ?? '';
  const rText = response ?? r ?? '';
  return (
    <div className="space-y-1">
      <p className="priest-voice leading-[1.72]">
        <span className="rubric mr-1.5 not-italic">℣.</span>
        <RubricatedText text={vText} />
      </p>
      <p className="assembly-response pl-4 leading-[1.68]">
        <span className="rubric mr-1.5 not-italic">℟.</span>
        <RubricatedText text={rText} />
      </p>
    </div>
  );
};

export const OurFatherBlock: React.FC<{ lang: 'es' | 'en' }> = ({ lang }) => (
  <p className="assembly-response whitespace-pre-line leading-[1.74] pl-3 border-l-2 border-[#B89758]/60">
    {lang === 'en'
      ? `Our Father, who art in heaven,\nhallowed be thy name;\nthy kingdom come,\nthy will be done on earth as it is in heaven.\nGive us this day our daily bread,\nand forgive us our trespasses,\nas we forgive those who trespass against us;\nand lead us not into temptation,\nbut deliver us from evil. Amen.`
      : `Padre nuestro, que estás en el cielo,\nsantificado sea tu Nombre;\nvenga a nosotros tu reino;\nhágase tu voluntad en la tierra como en el cielo.\nDanos hoy nuestro pan de cada día;\nperdona nuestras ofensas,\ncomo también nosotros perdonamos a los que nos ofenden;\nno nos dejes caer en la tentación,\ny líbranos del mal. Amén.`}
  </p>
);

/* ============================================================================
   1. RITUAL DEL BAUTISMO DE NIÑOS (COMPLETO · ES / EN)
   ============================================================================ */
export const BautismoRiteBody: React.FC<{ data: BautismoParams } & CommonProps> = ({
  data,
  lang,
  vigilia,
}) => {
  const [mode, setMode] = useState<'ordinario' | 'peligro' | 'ya_bautizado'>('ordinario');
  const child = data.nombreBebe.trim() || 'N.';
  const parents = data.nombrePadres.trim() || (lang === 'en' ? 'the parents' : 'los padres');
  const godparents = data.nombrePadrinos.trim() || (lang === 'en' ? 'the godparents' : 'los padrinos');
  const parish = data.nombreParroquia.trim() || (lang === 'en' ? 'the Parish' : 'la Parroquia');
  const celebrant = data.nombreCelebrante.trim() || (lang === 'en' ? 'Celebrant' : 'el Celebrante');
  const isEn = lang === 'en';

  return (
    <div className="space-y-9">
      <header className="text-center space-y-2 pb-4 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Order of Baptism of Children' : 'Ritual del Bautismo de Niños'}
        </p>
        <h2 className="font-cinzel-decorative text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
          <RubricatedText
            text={isEn ? `Reception & Baptism of ${child}` : `Recepción y Bautismo de ${child}`}
          />
        </h2>
        <p className="text-xs font-sans text-[#6E6357]">
          {parish} · {celebrant}
        </p>
      </header>

      {/* Selector de Capítulos Oficiales del Ritual de Bautismo */}
      <div className="no-print flex flex-wrap items-center justify-center gap-1.5 font-sans">
        {(
          [
            { id: 'ordinario', es: 'Rito Ordinario (Uno / Varios)', en: 'Ordinary Rite (One / Several)' },
            { id: 'peligro', es: 'En Peligro de Muerte (Urgencia)', en: 'In Danger of Death (Emergency)' },
            { id: 'ya_bautizado', es: 'Niño ya Bautizado (Cap. IV)', en: 'Bringing Already Baptized Child' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
              mode === tab.id
                ? 'bg-[#9E1B1B] text-[#FAF8F5] border-[#9E1B1B]'
                : 'bg-transparent text-[#9E1B1B] border-[#9E1B1B]/35 hover:bg-[#9E1B1B]/10'
            }`}
          >
            {isEn ? tab.en : tab.es}
          </button>
        ))}
      </div>

      {mode === 'peligro' && (
        <section className="space-y-5">
          <MissalDivider
            symbol="✠"
            label={isEn ? 'Emergency Baptism in Danger of Death' : 'Bautismo en Peligro de Muerte (Urgencia)'}
            vigilia={vigilia}
          />
          <p className="rubric">
            {isEn
              ? 'In imminent danger of death, any person with the right intention may baptize using natural water. When a priest or deacon is present and time permits, brief invocations precede the pouring of water:'
              : 'En peligro inminente de muerte, cualquier persona con la debida intención puede bautizar con agua natural. Si hay sacerdote o diácono y el tiempo lo permite, se dicen breves invocaciones antes de derramar el agua:'}
          </p>
          <DialogueLine
            priest={isEn ? `Lord Jesus Christ, look with mercy upon ${child} and grant him (her) new life through Baptism.` : `Señor Jesucristo, mira con bondad a ${child} y concédele la vida nueva por el Bautismo.`}
            response={isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
          />
          <div className="py-3 pl-4 border-l-2 border-[#9E1B1B] space-y-2">
            <p className="rubric">
              {isEn
                ? 'Pouring natural water over the child’s head three times (once if urgency is extreme):'
                : 'Derramando agua natural sobre la cabeza del niño(a) tres veces (o una si la urgencia es extrema):'}
            </p>
            <p className="text-[19px] sm:text-[21px] font-cinzel font-bold text-[#9E1B1B] leading-snug">
              <RubricatedText
                text={
                  isEn
                    ? `${child}, I BAPTIZE YOU IN THE NAME OF THE FATHER, ✠ AND OF THE SON, ✠ AND OF THE HOLY SPIRIT. ✠`
                    : `${child}, YO TE BAUTIZO EN EL NOMBRE DEL PADRE, ✠ Y DEL HIJO, ✠ Y DEL ESPÍRITU SANTO. ✠`
                }
              />
            </p>
          </div>
          <p className="rubric">
            {isEn
              ? 'If the child survives, he or she should later be brought to the church for the Rite of Reception (Chapter IV) so the explanatory rites may be completed and the Baptism recorded in the parish register.'
              : 'Si el niño(a) sobrevive, se llevará después al templo para el Rito de Recepción (Capítulo IV), completando los ritos explicativos y asentando el acta en el libro parroquial.'}
          </p>
        </section>
      )}

      {mode === 'ya_bautizado' && (
        <section className="space-y-5">
          <MissalDivider
            symbol="✠"
            label={isEn ? 'Rite of Bringing a Baptized Child to the Church (Ch. IV)' : 'Recepción de un Niño ya Bautizado (Cap. IV)'}
            vigilia={vigilia}
          />
          <p className="rubric">
            {isEn
              ? 'Used when a child was previously baptized in danger of death. The Baptism itself is NOT repeated; the Church formally welcomes the child, proclaims the Word, anoints with Sacred Chrism, presents the White Garment and Lighted Candle, and imparts the Final Blessing:'
              : 'Se emplea cuando el niño(a) ya fue válidamente bautizado(a) en peligro de muerte. El Bautismo NO se repite: la comunidad acoge al niño(a), proclama la Palabra, unge con el Santo Crisma, entrega la Vestidura Blanca y el Cirio, e imparte la Bendición Final:'}
          </p>
          <DialogueLine
            priest={
              isEn
                ? `In the name of the Church, I acknowledge that ${child} has already been validly baptized in water and the Holy Spirit. Now we welcome him (her) joyfully into the Christian community.`
                : `En nombre de la Iglesia, reconocemos que ${child} ya fue válidamente bautizado(a) en el agua y el Espíritu Santo. Ahora lo(a) recibimos con alegría en nuestra comunidad cristiana.`
            }
            response={isEn ? 'Thanks be to God.' : 'Demos gracias a Dios.'}
          />
          <MissalParagraph
            text={
              isEn
                ? 'Almighty God, the Father of our Lord Jesus Christ, who freed you from sin and gave you new birth by water and the Holy Spirit, now anoints you with the Chrism of salvation, that you may remain always a member of Christ, Priest, Prophet, and King, unto eternal life.'
                : 'Dios todopoderoso, Padre de nuestro Señor Jesucristo, que te libró del pecado y te dio nueva vida por el agua y el Espíritu Santo, te unge ahora con el Crisma de la salvación, para que permanezcas siempre como miembro de Cristo, sacerdote, profeta y rey, para la vida eterna.'
            }
            className="priest-voice missal-prose"
          />
          <DialogueLine
            priest={isEn ? 'Receive the white garment and the light of Christ, entrusted to your parents and godparents.' : 'Recibe la vestidura blanca y la luz de Cristo, confiadas al cuidado de tus padres y padrinos.'}
            response={isEn ? 'Amen.' : 'Amén.'}
          />
          <OurFatherBlock lang={lang} />
          <DialogueLine
            priest={isEn ? 'May almighty God bless all of you, the Father, and the Son, ✠ and the Holy Spirit.' : 'La bendición de Dios todopoderoso, ✠ Padre, Hijo y Espíritu Santo, descienda sobre ustedes.'}
            response={isEn ? 'Amen.' : 'Amén.'}
          />
        </section>
      )}

      {mode === 'ordinario' && (
        <>
          <RiteSummaryNav
            items={[
              { id: 'bau-acogida', label: isEn ? 'I. Reception' : 'I. Acogida' },
              { id: 'bau-palabra', label: isEn ? 'II. Word' : 'II. Palabra' },
              { id: 'bau-letania', label: isEn ? 'III. Litany' : 'III. Letanía' },
              { id: 'bau-agua', label: isEn ? 'V. Water & Faith' : 'V. Agua y Fe' },
              { id: 'bau-bautismo', label: isEn ? 'VI. Baptism' : 'VI. Bautismo' },
              { id: 'bau-explicativos', label: isEn ? 'VII. Chrism & Light' : 'VII. Crisma y Luz' },
              { id: 'bau-bendicion', label: isEn ? 'VIII. Blessing' : 'VIII. Bendición' },
            ]}
          />

      {/* I. Rito de Acogida */}
      <section id="bau-acogida" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Reception of the Child' : 'I. Rito de Acogida'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'At the entrance of the church, the celebrant greets the family and reminds them of the joy with which the Church welcomes this child. Then he questions the parents:'
            : 'En la puerta del templo, el celebrante saluda a la familia con afecto y les recuerda la alegría con que la Iglesia acoge a este niño(a). Enseguida interroga a los padres:'}
        </p>
        <DialogueLine
          priest={isEn ? 'What name do you give your child?' : '¿Qué nombre han elegido para su hijo(a)?'}
          response={child}
        />
        <DialogueLine
          priest={
            isEn
              ? `What do you ask of God’s Church for ${child}?`
              : `¿Qué piden a la Iglesia de Dios para ${child}?`
          }
          response={isEn ? 'Baptism.' : 'El Bautismo.'}
        />
        <p className="rubric pt-1">
          {isEn
            ? `Addressing the parents (${parents}), the celebrant speaks of their Christian responsibility:`
            : `Dirigiéndose a los padres (${parents}), el celebrante les recuerda su misión:`}
        </p>
        <DialogueLine
          priest={
            isEn
              ? 'You have asked to have your child baptized. In doing so you are accepting the responsibility of training him (her) in the practice of the faith, keeping God’s commandments by loving God and neighbor as Christ taught us. Do you clearly understand what you are undertaking?'
              : 'Al pedir el Bautismo para su hijo(a), ¿saben que se obligan a educarlo(a) en la fe, para que, guardando los mandamientos de Dios, ame al Señor y al prójimo como Cristo nos enseñó?'
          }
          response={isEn ? 'We do.' : 'Sí, lo sabemos.'}
        />
        <p className="rubric pt-1">
          {isEn
            ? `Turning to the godparents (${godparents}):`
            : `Volviéndose a los padrinos (${godparents}):`}
        </p>
        <DialogueLine
          priest={
            isEn
              ? 'Are you ready to help the parents of this child in their duty as Christian parents?'
              : '¿Están dispuestos a ayudar a los padres de este niño(a) en el cumplimiento de su deber cristiano?'
          }
          response={isEn ? 'We are.' : 'Sí, estamos dispuestos.'}
        />
        <p className="rubric pt-1">
          {isEn
            ? 'The celebrant traces the Sign of the Cross on the child’s forehead, inviting the parents and godparents to do the same:'
            : 'El celebrante traza la señal de la cruz en la frente del niño(a) e invita a los padres y padrinos a hacer lo mismo:'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? `${child}, the Christian community welcomes you with great joy. In her name I claim you for Christ our Savior by the sign of his Cross ✠. I now trace the Cross on your forehead, and invite your parents and godparents to do the same.`
              : `${child}, la comunidad cristiana te recibe con gran alegría. En su nombre yo te signo con la señal de la cruz ✠ de Cristo nuestro Salvador, y después de mí tus padres y padrinos harán también sobre tu frente la señal de la cruz.`
          }
          className="priest-voice missal-prose"
        />
      </section>

      {/* II. Liturgia de la Palabra */}
      <section id="bau-palabra" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'II. Celebration of God’s Word' : 'II. Liturgia de la Palabra'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'All proceed into the church. Standing for the proclamation of the Holy Gospel (Mk 10:13–16):'
            : 'Todos pasan al interior del templo. De pie para escuchar el santo Evangelio (Mc 10, 13-16):'}
        </p>
        <DialogueLine
          priest={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
          response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
        />
        <DialogueLine
          priest={
            isEn
              ? '✠ A reading from the holy Gospel according to Mark.'
              : '✠ Lectura del santo Evangelio según san Marcos.'
          }
          response={isEn ? 'Glory to you, O Lord.' : 'Gloria a ti, Señor.'}
        />
        <MissalParagraph
          text={
            isEn
              ? 'People were bringing children to Jesus that he might touch them, but the disciples rebuked them. When Jesus saw this he became indignant and said to them: “Let the children come to me; do not prevent them, for the kingdom of God belongs to such as these. Amen, I say to you, whoever does not accept the kingdom of God like a child will not enter it.” Then he embraced them and blessed them, placing his hands on them.'
              : 'En aquel tiempo, le presentaron unos niños a Jesús para que los tocara, pero los discípulos los regañaban. Al ver esto, Jesús se disgustó y les dijo: «Dejen que los niños se acerquen a mí y no se lo impidan, porque de los que son como ellos es el Reino de Dios. Les aseguro que el que no reciba el Reino de Dios como un niño, no entrará en él». Después los tomó en brazos y los bendijo imponiéndoles las manos.'
          }
          className="priest-voice missal-prose"
        />
        <DialogueLine
          priest={isEn ? 'The Gospel of the Lord.' : 'Palabra del Señor.'}
          response={isEn ? 'Praise to you, Lord Jesus Christ.' : 'Gloria a ti, Señor Jesús.'}
        />
        <p className="rubric">
          {isEn
            ? 'Brief homily by the celebrant, followed by the Intercessions and Litany of the Saints.'
            : 'Breve homilía del celebrante. Enseguida se elevan las preces y la Letanía de los Santos.'}
        </p>
      </section>

      {/* III. Preces y Letanía de los Santos */}
      <section id="bau-letania" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'III. Intercessions & Litany of the Saints' : 'III. Preces y Letanía de los Santos'}
          vigilia={vigilia}
        />
        <div className="space-y-2.5 pl-1">
          <DialogueLine
            priest={
              isEn
                ? `Give ${child} new birth into the Paschal Mystery of your Son and make him (her) a living member of your holy Church. Let us pray to the Lord.`
                : `Para que concedas a ${child} renacer a la vida nueva por el agua y el Espíritu Santo e incorporarse a tu santa Iglesia. Roguemos al Señor.`
            }
            response={isEn ? 'Lord, we ask you, hear our prayer.' : 'Te rogamos, óyenos.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Guide this child through a holy life to the joys of your heavenly kingdom. Let us pray to the Lord.'
                : 'Para que, conducido(a) por una vida santa, llegue a participar de la alegría de tu reino eterno. Roguemos al Señor.'
            }
            response={isEn ? 'Lord, we ask you, hear our prayer.' : 'Te rogamos, óyenos.'}
          />
          <DialogueLine
            priest={
              isEn
                ? `Make the lives of ${parents} and ${godparents} shining examples of faith and charity for this child. Let us pray to the Lord.`
                : `Para que la vida de sus padres (${parents}) y padrinos (${godparents}) sea siempre ejemplo luminoso de fe y caridad. Roguemos al Señor.`
            }
            response={isEn ? 'Lord, we ask you, hear our prayer.' : 'Te rogamos, óyenos.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Renew the grace of Baptism in all of us gathered here today. Let us pray to the Lord.'
                : 'Para que renueves en todos los aquí presentes la gracia de nuestro propio Bautismo. Roguemos al Señor.'
            }
            response={isEn ? 'Lord, we ask you, hear our prayer.' : 'Te rogamos, óyenos.'}
          />
        </div>

        <p className="rubric pt-2">
          {isEn ? 'Invocation of the Saints (standing):' : 'Invocación de los Santos (de pie):'}
        </p>
        <div className="space-y-1.5 pl-2">
          {(isEn
            ? [
                ['Holy Mary, Mother of God,', 'Pray for us.'],
                ['Saint John the Baptist,', 'Pray for us.'],
                ['Saint Joseph,', 'Pray for us.'],
                ['Saint Peter and Saint Paul,', 'Pray for us.'],
                ['All holy men and women, Saints of God,', 'Pray for us.'],
              ]
            : [
                ['Santa María, Madre de Dios,', 'Ruega por nosotros.'],
                ['San Juan Bautista,', 'Ruega por nosotros.'],
                ['San José,', 'Ruega por nosotros.'],
                ['San Pedro y San Pablo,', 'Rueguen por nosotros.'],
                ['Todos los santos y santas de Dios,', 'Rueguen por nosotros.'],
              ]
          ).map(([v, r], idx) => (
            <p key={idx} className="priest-voice leading-[1.65]">
              <span className="rubric mr-1.5 not-italic">℣.</span>
              {v}{' '}
              <span className="rubric mx-1 not-italic">℟.</span>
              <span className="font-semibold">{r}</span>
            </p>
          ))}
        </div>
      </section>

      {/* IV. Exorcismo y Unción Prebautismal */}
      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'IV. Prayer of Exorcism & Anointing' : 'IV. Exorcismo y Unción Prebautismal'}
          vigilia={vigilia}
        />
        <MissalParagraph
          text={
            isEn
              ? `Almighty ever-living God, who sent your Only Begotten Son into the world to cast out the power of darkness and rescue humanity into the splendor of your kingdom: we humbly pray for ${child}. Set him (her) free from original sin, make him (her) a temple of your glory, and send your Holy Spirit to dwell within. Through Christ our Lord.`
              : `Dios todopoderoso y eterno, que enviaste a tu Hijo único al mundo para librar al hombre del poder de las tinieblas y trasladarlo al reino admirable de tu luz: te pedimos humildemente por ${child}; líbralo(a) del pecado original, hazlo(a) templo de tu gloria y envía sobre él (ella) tu Espíritu Santo. Por Jesucristo, nuestro Señor.`
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>
        <p className="rubric">
          {isEn
            ? 'The celebrant anoints the child on the breast with the Oil of Catechumens:'
            : 'El celebrante unge el pecho del niño(a) con el Óleo de los Catecúmenos diciendo:'}
        </p>
        <DialogueLine
          priest={
            isEn
              ? 'We anoint you with the oil of salvation in the name of Christ our Savior; may he strengthen you with his power, who lives and reigns for ever and ever.'
              : 'Te ungimos con el óleo de salvación en el nombre de Cristo, nuestro Salvador; que él te fortalezca con su poder, él que vive y reina por los siglos de los siglos.'
          }
          response={isEn ? 'Amen.' : 'Amén.'}
        />
      </section>

      {/* V. Bendición del Agua, Renuncias y Profesión de Fe */}
      <section id="bau-agua" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'V. Blessing of the Water & Profession of Faith' : 'V. Bendición del Agua y Profesión de Fe'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'Standing beside the baptismal font, the celebrant prays over the water:'
            : 'Junto a la pila bautismal, el celebrante bendice el agua:'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? 'O God, who by invisible power accomplish a wondrous effect through sacramental signs, and who in many ways prepared water, your creation, to show forth the grace of Baptism: look now with love upon your Church and unseal for her the fountain of Baptism. By the power of the Holy Spirit give to this water ✠ the grace of your Son, so that created in your likeness, this child may be washed clean of sin and rise to new birth as a child of God. Through Christ our Lord.'
              : 'Oh Dios, que realizas en tus sacramentos obras admirables con tu poder invisible, y de diversos modos preparaste el agua, creatura tuya, para significar la gracia del Bautismo: mira ahora con amor a tu Iglesia y haz brotar para ella la fuente bautismal. Infunde en esta agua ✠, por obra del Espíritu Santo, la gracia de tu Hijo único, para que este niño(a), creado(a) a tu imagen, quede limpio(a) de toda mancha y renazca como hijo(a) tuyo(a). Por Jesucristo, nuestro Señor.'
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>

        <p className="rubric pt-2">
          {isEn
            ? 'Renunciation of Sin and Profession of Faith by parents and godparents:'
            : 'Renuncias y Profesión de Fe de los padres y padrinos:'}
        </p>
        <div className="space-y-2.5 pl-1">
          <DialogueLine
            priest={isEn ? 'Do you renounce sin, so as to live in the freedom of the children of God?' : '¿Renuncian al pecado, para vivir en la libertad de los hijos de Dios?'}
            response={isEn ? 'I do.' : 'Sí, renuncio.'}
          />
          <DialogueLine
            priest={isEn ? 'Do you renounce the lure of evil, so that sin may have no mastery over you?' : '¿Renuncian a todas las seducciones del mal, para que el pecado no los esclavice?'}
            response={isEn ? 'I do.' : 'Sí, renuncio.'}
          />
          <DialogueLine
            priest={isEn ? 'Do you renounce Satan, the author and prince of sin?' : '¿Renuncian a Satanás, padre y autor del pecado?'}
            response={isEn ? 'I do.' : 'Sí, renuncio.'}
          />
          <DialogueLine
            priest={isEn ? 'Do you believe in God, the Father almighty, Creator of heaven and earth?' : '¿Creen en Dios, Padre todopoderoso, Creador del cielo y de la tierra?'}
            response={isEn ? 'I do.' : 'Sí, creo.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Do you believe in Jesus Christ, his only Son, our Lord, who was born of the Virgin Mary, suffered death and was buried, rose again from the dead, and is seated at the right hand of the Father?'
                : '¿Creen en Jesucristo, su único Hijo, nuestro Señor, que nació de santa María Virgen, murió, fue sepultado, resucitó de entre los muertos y está sentado a la derecha del Padre?'
            }
            response={isEn ? 'I do.' : 'Sí, creo.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Do you believe in the Holy Spirit, the holy Catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting?'
                : '¿Creen en el Espíritu Santo, en la santa Iglesia católica, en la comunión de los santos, en el perdón de los pecados, en la resurrección de los muertos y en la vida eterna?'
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

      {/* VI. Bautismo */}
      <section id="bau-bautismo" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'VI. Baptism' : 'VI. Rito del Bautismo'}
          vigilia={vigilia}
        />
        <DialogueLine
          priest={
            isEn
              ? `Is it your will, therefore, that ${child} should receive Baptism in the faith of the Church, which we have all professed with you?`
              : `¿Quieren, pues, que ${child} reciba el Bautismo en la fe de la Iglesia que todos juntos acabamos de profesar?`
          }
          response={isEn ? 'It is.' : 'Sí, queremos.'}
        />
        <p className="rubric">
          {isEn
            ? 'The celebrant pours water over the child’s head three times, invoking the Most Holy Trinity:'
            : 'El celebrante derrama el agua tres veces sobre la cabeza del niño(a), invocando a la Santísima Trinidad:'}
        </p>
        <div className="py-3 pl-4 border-l-2 border-[#9E1B1B] space-y-2">
          <p className="text-[19px] sm:text-[21px] font-cinzel font-bold text-[#9E1B1B] leading-snug tracking-wide">
            <RubricatedText
              text={
                isEn
                  ? `${child}, I BAPTIZE YOU IN THE NAME OF THE FATHER, ✠ AND OF THE SON, ✠ AND OF THE HOLY SPIRIT. ✠`
                  : `${child}, YO TE BAUTIZO EN EL NOMBRE DEL PADRE, ✠ Y DEL HIJO, ✠ Y DEL ESPÍRITU SANTO. ✠`
              }
            />
          </p>
          <p className="assembly-response font-bold">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Amen.' : 'Amén.'}
          </p>
        </div>
      </section>

      {/* VII. Ritos Explicativos */}
      <section id="bau-explicativos" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'VII. Explanatory Rites' : 'VII. Ritos Explicativos'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn ? '1. Anointing with Sacred Chrism on the crown of the head:' : '1. Unción con el Santo Crisma en la coronilla:'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? 'Almighty God, the Father of our Lord Jesus Christ, has freed you from sin and given you new birth by water and the Holy Spirit. He now anoints you with the Chrism of salvation, so that, united with his people, you may remain for ever a member of Christ, Priest, Prophet, and King, unto eternal life.'
              : 'Dios todopoderoso, Padre de nuestro Señor Jesucristo, que te ha librado del pecado y te ha dado nueva vida por el agua y el Espíritu Santo, te unge ahora con el Crisma de la salvación, para que, incorporado(a) a su pueblo, seas para siempre miembro de Cristo, sacerdote, profeta y rey, para la vida eterna.'
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>

        <p className="rubric pt-1">
          {isEn ? '2. Clothing with the White Garment:' : '2. Imposición de la Vestidura Blanca:'}
        </p>
        <DialogueLine
          priest={
            isEn
              ? `${child}, you have become a new creation and have clothed yourself in Christ. See in this white garment the outward sign of your Christian dignity; bring it unstained into eternal life.`
              : `${child}, eres ya nueva creatura y te has revestido de Cristo. Esta vestidura blanca sea signo de tu dignidad cristiana; consérvala sin mancha hasta la vida eterna.`
          }
          response={isEn ? 'Amen.' : 'Amén.'}
        />

        <p className="rubric pt-1">
          {isEn ? '3. Presentation of the Lighted Candle (from the Paschal Candle):' : '3. Entrega del Cirio encendido del Cirio Pascual:'}
        </p>
        <p className="priest-voice leading-[1.72]">
          <RubricatedText
            text={
              isEn
                ? 'Receive the light of Christ. Parents and godparents, this light is entrusted to you to be kept burning brightly, so that your child, enlightened by Christ, may walk always as a child of the light.'
                : 'Reciban la luz de Cristo. A ustedes, padres y padrinos, se les confía acrecentar esta luz, para que este niño(a), iluminado(a) por Cristo, camine siempre como hijo(a) de la luz.'
            }
          />
        </p>

        <p className="rubric pt-1">
          {isEn ? '4. Ephphatha (touching the child’s ears and mouth):' : '4. Rito del Effetá (tocando los oídos y la boca):'}
        </p>
        <DialogueLine
          priest={
            isEn
              ? 'May the Lord Jesus, who made the deaf to hear and the mute to speak, grant that you may soon receive his word with your ears and profess the faith with your lips, to the glory and praise of God the Father.'
              : 'El Señor Jesús, que hizo oír a los sordos y hablar a los mudos, te conceda, a su tiempo, escuchar su Palabra y profesar la fe, para alabanza y gloria de Dios Padre.'
          }
          response={isEn ? 'Amen.' : 'Amén.'}
        />
      </section>

      {/* VIII. Padre Nuestro y Triple Bendición Final */}
      <section id="bau-bendicion" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'VIII. Lord’s Prayer & Solemn Final Blessing' : 'VIII. Padre Nuestro y Triple Bendición Final'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'Standing around the altar, the celebrant invites all to pray the Lord’s Prayer in the name of the newly baptized child:'
            : 'De pie en torno al altar, el celebrante invita a rezar juntos el Padre Nuestro en nombre del recién bautizado:'}
        </p>
        <OurFatherBlock lang={lang} />

        <p className="rubric pt-2">
          {isEn
            ? 'Solemn Blessing over the mother, the father, and the entire assembly:'
            : 'Bendición Solemne sobre la madre, sobre el padre y sobre toda la asamblea:'}
        </p>
        <div className="space-y-2.5 pl-1">
          <DialogueLine
            priest={
              isEn
                ? 'The Lord God almighty, through his Son born of the Virgin Mary, brings joy to Christian mothers as the hope of eternal life shines forth upon their children. May he graciously bless the mother of this child.'
                : 'El Señor Dios todopoderoso, que por su Hijo nacido de María llena de alegría a las madres cristianas al ver brillar sobre sus hijos la esperanza de la vida eterna, bendiga a la madre de este niño(a).'
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'May God, the giver of all life, human and divine, bless the father of this child, that together with his wife he may be by word and example the first witness of the faith.'
                : 'El Señor, dador de toda vida humana y divina, bendiga también al padre de este niño(a), para que, junto con su esposa, sea con su palabra y ejemplo el primer testigo de la fe.'
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'And may almighty God bless all of you gathered here, the Father, and the Son, ✠ and the Holy Spirit.'
                : 'Y a todos ustedes aquí presentes los bendiga Dios todopoderoso, ✠ Padre, Hijo y Espíritu Santo.'
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
        </div>
      </section>
        </>
      )}
    </div>
  );
};

/* ============================================================================
   2. RITUAL DE EXEQUIAS CRISTIANAS (COMPLETO CON LECTURAS Y SALMO · ES / EN)
   ============================================================================ */
export const ExequiasRiteBody: React.FC<{ data: ExequiasParams } & CommonProps> = ({
  data,
  lang,
  vigilia,
}) => {
  const [exMode, setExMode] = useState<'misa' | 'velatorio' | 'nino'>('misa');
  const deceased = data.nombreDifunto.trim() || 'N.';
  const family = data.nombreFamiliares.trim() || (lang === 'en' ? 'the bereaved family' : 'sus familiares');
  const parish = data.nombreParroquia.trim() || (lang === 'en' ? 'the Parish' : 'la Parroquia');
  const isEn = lang === 'en';

  const psalm23Stanzas = isEn
    ? [
        'The Lord is my shepherd; I shall not want.\nIn verdant pastures he gives me repose;\nbeside restful waters he leads me;\nhe refreshes my soul.',
        'He guides me in right paths for his name’s sake.\nEven though I walk in the dark valley I fear no evil;\nfor you are at my side with your rod and your staff\nthat give me courage.',
        'Only goodness and kindness follow me all the days of my life;\nand I shall dwell in the house of the Lord\nfor years to come.',
      ]
    : [
        'El Señor es mi pastor, nada me falta;\nen verdes praderas me hace recostar;\nme conduce hacia fuentes tranquilas\ny repara mis fuerzas.',
        'Me guía por el sendero justo, por el honor de su nombre.\nAunque camine por cañadas oscuras, nada temo,\nporque tú vas conmigo:\ntu vara y tu cayado me sosiegan.',
        'Tu bondad y tu misericordia me acompañan todos los días de mi vida,\ny habitaré en la casa del Señor\npor años sin término.',
      ];

  return (
    <div className="space-y-9">
      <header className="text-center space-y-2 pb-5 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Order of Christian Funerals' : 'Ordo Exsequiarum · Ritual de Exequias'}
        </p>
        <h2 className="font-cinzel-decorative text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
          <RubricatedText
            text={isEn ? `Funeral Liturgy for ${deceased}` : `Exequias por el eterno descanso de ${deceased}`}
          />
        </h2>
        <p className="text-xs font-sans text-[#6E6357]">
          {parish} · {isEn ? 'Family:' : 'Familia:'} {family}
        </p>
      </header>

      {/* Selector de Estaciones y Variantes del Ordo Exsequiarum */}
      <div className="no-print flex flex-wrap items-center justify-center gap-1.5 font-sans">
        {(
          [
            { id: 'misa', es: 'Misa Exequial y Sepultura', en: 'Funeral Mass & Committal' },
            { id: 'velatorio', es: 'Vigilia / Velatorio (Estación I)', en: 'Vigil / Wake Service' },
            { id: 'nino', es: 'Exequias de un Niño', en: 'Funeral of a Child' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setExMode(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
              exMode === tab.id
                ? 'bg-[#9E1B1B] text-[#FAF8F5] border-[#9E1B1B]'
                : 'bg-transparent text-[#9E1B1B] border-[#9E1B1B]/35 hover:bg-[#9E1B1B]/10'
            }`}
          >
            {isEn ? tab.en : tab.es}
          </button>
        ))}
      </div>

      {exMode === 'velatorio' && (
        <section className="space-y-5">
          <MissalDivider
            symbol="✠"
            label={isEn ? 'Vigil for the Deceased (Home or Funeral Parlor)' : 'Vigilia / Velatorio por el Difunto (Casa o Funeraria)'}
            vigilia={vigilia}
          />
          <DialogueLine
            priest={isEn ? '✠ In the name of the Father, and of the Son, and of the Holy Spirit.' : '✠ En el nombre del Padre, y del Hijo, y del Espíritu Santo.'}
            response={isEn ? 'Amen.' : 'Amén.'}
          />
          <DialogueLine
            priest={isEn ? 'The grace of our Lord Jesus Christ, and the love of God, and the communion of the Holy Spirit be with you all.' : 'La gracia de nuestro Señor Jesucristo, el amor del Padre y la comunión del Espíritu Santo estén con todos ustedes.'}
            response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
          />
          <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B] pt-1">
            {isEn ? 'Psalm 130 (De Profundis)' : 'Salmo 129 (De Profundis)'}
          </p>
          <p className="assembly-response font-semibold">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'With the Lord there is mercy, and fullness of redemption.' : 'Del Señor viene la misericordia y la redención copiosa.'}
          </p>
          <p className="priest-voice whitespace-pre-line pl-2 leading-[1.7]">
            {isEn
              ? 'Out of the depths I cry to you, O Lord; Lord, hear my voice!\nLet your ears be attentive to my voice in supplication.\nMy soul waits for the Lord more than sentinels wait for the dawn.'
              : 'Desde lo hondo a ti grito, Señor; Señor, escucha mi voz;\nestén tus oídos atentos a la voz de mi súplica.\nMi alma espera en el Señor más que el centinela la aurora.'}{' '}
            <span className="rubric not-italic font-semibold">℟.</span>
          </p>
          <MissalParagraph
            text={
              isEn
                ? `Lord, hear our prayers for your servant ${deceased}. Welcome him (her) into the peace of your kingdom, and comfort ${family} in this hour of grief. Through Christ our Lord.`
                : `Escucha, Señor, nuestras súplicas por tu siervo(a) ${deceased}. Recíbelo(a) en la paz de tu reino y consuela a ${family} en esta hora de dolor. Por Jesucristo, nuestro Señor.`
            }
            className="priest-voice missal-prose"
          />
          <OurFatherBlock lang={lang} />
          <DialogueLine
            priest={isEn ? 'Eternal rest grant unto him (her), O Lord.' : 'Dale, Señor, el descanso eterno.'}
            response={isEn ? 'And let perpetual light shine upon him (her).' : 'Y brille para él (ella) la luz perpetua.'}
          />
        </section>
      )}

      {exMode === 'nino' && (
        <section className="space-y-5">
          <MissalDivider
            symbol="✠"
            label={isEn ? 'Funeral of a Baptized Child (White Vestments)' : 'Exequias de un Niño (Ornamentos Blancos)'}
            vigilia={vigilia}
          />
          <p className="rubric">
            {isEn
              ? 'White vestments are worn as a sign of innocence and resurrection hope. Gospel: Mk 10:13–16 (“Let the children come to me”).'
              : 'Se usan ornamentos blancos como signo de inocencia bautismal y esperanza pascual. Evangelio propio: Mc 10, 13-16 («Dejen que los niños se acerquen a mí»).'}
          </p>
          <MissalParagraph
            text={
              isEn
                ? `O God, you know the deep grief of ${family} at the passing of their beloved child ${deceased}. Since we believe he (she) now dwells safely in your embrace, strengthen their hearts with your tenderness until we are all reunited in your eternal joy. Through Christ our Lord.`
                : `Oh Dios, que conoces el profundo dolor de ${family} por la partida de su pequeño(a) ${deceased}: ya que creemos firmemente que ahora descansa seguro(a) en tus brazos, fortalece con tu ternura a sus padres y seres queridos hasta el día del reencuentro eterno. Por Jesucristo, nuestro Señor.`
            }
            className="priest-voice missal-prose"
          />
          <p className="assembly-response pl-4"><span className="rubric mr-1.5 not-italic">℟.</span>{isEn ? 'Amen.' : 'Amén.'}</p>
          <OurFatherBlock lang={lang} />
          <DialogueLine
            priest={isEn ? 'May the angels lead you into paradise; may the martyrs receive you at your coming.' : 'Al paraíso te lleven los ángeles; a tu llegada te reciban los mártires y te introduzcan en la ciudad santa de Jerusalén.'}
            response={isEn ? 'Amen.' : 'Amén.'}
          />
        </section>
      )}

      {exMode === 'misa' && (
        <>
          <RiteSummaryNav
            items={[
              { id: 'ex-acogida', label: isEn ? 'I. Reception' : 'I. Acogida' },
              { id: 'ex-palabra', label: isEn ? 'II. Word & Ps 23' : 'II. Palabra y Sal 22' },
              { id: 'ex-adios', label: isEn ? 'III. Farewell' : 'III. Último Adiós' },
              { id: 'ex-sepulcro', label: isEn ? 'IV. Committal' : 'IV. Sepulcro' },
            ]}
          />

      {/* I. Acogida y Oración Colecta */}
      <section id="ex-acogida" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Reception of the Body & Opening Prayer' : 'I. Acogida del Cuerpo y Oración Colecta'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'At the entrance of the church, the celebrant greets the family, sprinkles the coffin or urn with holy water in remembrance of Baptism, and may place a Cross or Book of the Gospels upon it:'
            : 'En la puerta del templo, el sacerdote saluda a la familia, rocía el féretro o urna con agua bendita en memoria del Bautismo, y coloca sobre él la Cruz o el Evangeliario:'}
        </p>
        <DialogueLine
          priest={isEn ? '✠ In the name of the Father, and of the Son, and of the Holy Spirit.' : '✠ En el nombre del Padre, y del Hijo, y del Espíritu Santo.'}
          response={isEn ? 'Amen.' : 'Amén.'}
        />
        <DialogueLine
          priest={isEn ? 'The grace of our Lord Jesus Christ, and the love of God, and the communion of the Holy Spirit be with you all.' : 'La gracia de nuestro Señor Jesucristo, el amor del Padre y la comunión del Espíritu Santo estén con todos ustedes.'}
          response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
        />
        <MissalParagraph
          text={
            isEn
              ? `In the waters of Baptism, ${deceased} died with Christ and rose with him to new life. May he (she) now share with him eternal glory in the kingdom of heaven.`
              : `En las aguas del Bautismo, ${deceased} murió con Cristo y resucitó con él a una vida nueva. Que ahora comparta con él la gloria eterna en el reino de los cielos.`
          }
          className="priest-voice missal-prose"
        />

        <p className="rubric pt-2">
          {isEn ? 'Collect (standing, hands extended): Let us pray.' : 'Oración Colecta (de pie, manos extendidas): Oremos.'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? `O God, almighty Father, our faith professes that your Son died and rose again; mercifully grant that through this mystery your servant ${deceased}, who has fallen asleep in Christ, may rejoice to rise again through him. Who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.`
              : `Oh Dios, Padre todopoderoso, nuestra fe confiesa que tu Hijo murió y resucitó; concede misericordiosamente que, por este misterio, tu siervo(a) ${deceased}, que durmió en Cristo, alcance la alegría de resucitar con él. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.`
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>
      </section>

      {/* II. Liturgia de la Palabra */}
      <section id="ex-palabra" className="space-y-5 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'II. Liturgy of the Word' : 'II. Liturgia de la Palabra'}
          vigilia={vigilia}
        />
        <div className="space-y-2.5">
          <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
            {isEn ? 'First Reading · Wisdom 3:1–6, 9' : 'Primera Lectura · Sabiduría 3, 1-6. 9'}
          </p>
          <MissalParagraph
            text={
              isEn
                ? 'The souls of the just are in the hand of God, and no torment shall touch them. They seemed, in the view of the foolish, to be dead; and their passing away was thought an affliction and their going forth from us, utter destruction. But they are in peace. For if before men, indeed, they be punished, yet is their hope full of immortality. Chastised a little, they shall be greatly blessed, because God tried them and found them worthy of himself. Those who trust in him shall understand truth, and the faithful shall abide with him in love: because grace and mercy are with his holy ones, and his care is with his elect.'
                : 'Las almas de los justos están en las manos de Dios y no los alcanzará ningún tormento. Los insensatos pensaban que los justos habían muerto, que su salida de este mundo era una desgracia y su partida de entre nosotros, una destrucción; pero ellos están en paz. Aunque a los ojos de los hombres hayan sufrido un castigo, su esperanza estaba llena de inmortalidad; tras una breve corrección recibirán grandes beneficios, porque Dios los puso a prueba y los halló dignos de sí. Los que confían en él comprenderán la verdad y los que le son fieles permanecerán junto a él en el amor, porque la gracia y la misericordia son para sus elegidos.'
            }
            className="priest-voice missal-prose"
          />
          <DialogueLine
            priest={isEn ? 'The word of the Lord.' : 'Palabra de Dios.'}
            response={isEn ? 'Thanks be to God.' : 'Te alabamos, Señor.'}
          />
        </div>

        {/* Salmo 22 / 23 */}
        <div className="space-y-3 pt-2">
          <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
            {isEn ? 'Responsorial Psalm · Psalm 23' : 'Salmo Responsorial · Del Salmo 22'}
          </p>
          <p className="assembly-response font-semibold">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'The Lord is my shepherd; there is nothing I shall want.' : 'El Señor es mi pastor, nada me falta.'}
          </p>
          <div className="space-y-3 pl-2">
            {psalm23Stanzas.map((stanza, i) => (
              <p key={i} className="priest-voice whitespace-pre-line leading-[1.68]">
                {stanza} <span className="rubric not-italic font-semibold ml-1">℟.</span>
              </p>
            ))}
          </div>
        </div>

        {/* Evangelio Jn 14, 1-6 */}
        <div className="space-y-3 pt-2">
          <MissalDivider
            symbol="✠"
            label={isEn ? 'Holy Gospel · John 14:1–6' : 'Santo Evangelio · San Juan 14, 1-6'}
            vigilia={vigilia}
          />
          <DialogueLine
            priest={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
            response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
          />
          <DialogueLine
            priest={isEn ? '✠ A reading from the holy Gospel according to John.' : '✠ Lectura del santo Evangelio según san Juan.'}
            response={isEn ? 'Glory to you, O Lord.' : 'Gloria a ti, Señor.'}
          />
          <MissalParagraph
            text={
              isEn
                ? 'Jesus said to his disciples: “Do not let your hearts be troubled. You have faith in God; have faith also in me. In my Father’s house there are many dwelling places. If there were not, would I have told you that I am going to prepare a place for you? And if I go and prepare a place for you, I will come back again and take you to myself, so that where I am you also may be. Thomas said to him, ‘Master, we do not know where you are going; how can we know the way?’ Jesus said to him, ‘I am the way and the truth and the life. No one comes to the Father except through me.’”'
                : 'En aquel tiempo, dijo Jesús a sus discípulos: «No pierdan la paz. Si creen en Dios, crean también en mí. En la casa de mi Padre hay muchas habitaciones. Si no fuera así, ya se lo habría dicho a ustedes, porque ahora voy a prepararles un lugar. Cuando me haya ido y les haya preparado un lugar, volveré y los llevaré conmigo, para que donde yo esté, estén también ustedes. Tomás le dijo: “Señor, no sabemos adónde vas, ¿cómo podemos saber el camino?” Jesús le respondió: “Yo soy el camino, la verdad y la vida. Nadie va al Padre si no es por mí”».'
            }
            className="priest-voice missal-prose"
          />
          <DialogueLine
            priest={isEn ? 'The Gospel of the Lord.' : 'Palabra del Señor.'}
            response={isEn ? 'Praise to you, Lord Jesus Christ.' : 'Gloria a ti, Señor Jesús.'}
          />
        </div>

        {/* Oración Universal */}
        <div className="space-y-3 pt-2">
          <p className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
            {isEn ? 'Universal Prayer for the Deceased' : 'Oración de los Fieles'}
          </p>
          <div className="space-y-2.5 pl-1">
            <DialogueLine
              priest={
                isEn
                  ? `In Baptism ${deceased} received the light of Christ: scatter the darkness now and welcome him (her) into eternal life. Let us pray to the Lord.`
                  : `Para que nuestro hermano(a) ${deceased}, que recibió en el Bautismo la semilla de la vida eterna, sea admitido(a) en la compañía de los santos. Roguemos al Señor.`
              }
              response={isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'}
            />
            <DialogueLine
              priest={
                isEn
                  ? `He (she) was nourished at the table of Christ’s Body and Blood: raise him (her) up on the last day. Let us pray to the Lord.`
                  : `Para que, habiendo participado en el banquete del Cuerpo y la Sangre de Cristo, sea resucitado(a) en el último día. Roguemos al Señor.`
              }
              response={isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'}
            />
            <DialogueLine
              priest={
                isEn
                  ? `Comfort ${family} in their grief and fill their hearts with Christian hope. Let us pray to the Lord.`
                  : `Para que el Señor consuele a ${family} en su dolor y fortalezca su esperanza en el reencuentro eterno. Roguemos al Señor.`
              }
              response={isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'}
            />
          </div>
        </div>
      </section>

      {/* III. Último Adiós y Encomendación */}
      <section id="ex-adios" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'III. Final Commendation & Farewell' : 'III. Último Adiós y Encomendación'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'After the Prayer after Communion, the celebrant stands beside the coffin or urn and invites all to silent prayer:'
            : 'Concluida la Oración después de la Comunión, el sacerdote se acerca al féretro o urna e invita a la asamblea a orar:'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? `Before we go our separate ways, let us take leave of our brother (sister) ${deceased}. May our farewell express our affection, ease our sadness, and strengthen our hope that we shall meet again in the joy of God’s kingdom.`
              : `Antes de despedirnos de nuestro hermano(a) ${deceased}, cumplamos con el piadoso deber de orar por él (ella). Que este último adiós exprese nuestro afecto, alivie nuestra tristeza y avive nuestra esperanza de volvernos a encontrar en el reino de Dios.`
          }
          className="priest-voice missal-prose"
        />
        <p className="rubric">
          {isEn
            ? 'Brief silence. The celebrant sprinkles the coffin with holy water and incenses it while the Song of Farewell is sung or recited:'
            : 'Breve silencio. El sacerdote rocía el féretro con agua bendita y lo inciensa mientras se canta o recita el Responsorio:'}
        </p>
        <div className="space-y-2.5 pl-1">
          <DialogueLine
            priest={isEn ? 'Saints of God, come to his (her) aid! Hasten to meet him (her), angels of the Lord!' : 'Santos de Dios, salgan a su encuentro; vengan a su encuentro, ángeles del Señor.'}
            response={isEn ? 'Receive his (her) soul and present him (her) to God the Most High.' : 'Reciban su alma y preséntenla ante el Altísimo.'}
          />
          <DialogueLine
            priest={isEn ? 'May Christ, who called you, take you to himself; may angels lead you to the bosom of Abraham.' : 'Cristo que te llamó te reciba en su reino, y los ángeles te conduzcan al seno de Abraham.'}
            response={isEn ? 'Receive his (her) soul and present him (her) to God the Most High.' : 'Reciban su alma y preséntenla ante el Altísimo.'}
          />
          <DialogueLine
            priest={isEn ? 'Eternal rest grant unto him (her), O Lord.' : 'Dale, Señor, el descanso eterno.'}
            response={isEn ? 'And let perpetual light shine upon him (her).' : 'Y brille para él (ella) la luz perpetua.'}
          />
        </div>

        <p className="rubric pt-2">
          {isEn ? 'Prayer of Commendation (with hands extended):' : 'Oración de Encomendación (con las manos extendidas):'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? `Into your hands, Father of mercies, we commend our brother (sister) ${deceased} in the sure and certain hope that, together with all who have died in Christ, he (she) will rise with him on the last day. Open to him (her) the gates of paradise, and help us who remain to comfort one another with assurances of faith. Through Christ our Lord.`
              : `En tus manos, Padre de misericordia, encomendamos el alma de nuestro hermano(a) ${deceased}, con la firme esperanza de que resucitará con Cristo en el último día, como todos los que murieron en él. Ábrele las puertas del paraíso y ayúdanos a consolarnos mutuamente con palabras de fe. Por Jesucristo, nuestro Señor.`
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>
      </section>

      {/* IV. Rito en el Sepulcro / Urna */}
      {data.incluyeSepulcro && (
        <section id="ex-sepulcro" className="space-y-4 scroll-mt-24">
          <MissalDivider
            symbol="❖"
            label={isEn ? 'IV. Rite of Committal (Cemetery / Columbarium)' : 'IV. Rito de Sepultura / Depósito de Urna'}
            vigilia={vigilia}
          />
          <p className="rubric">
            {isEn
              ? 'At the grave or columbarium, the celebrant blesses the resting place, leads the Lord’s Prayer, and imparts the final dismissal:'
              : 'Ante el sepulcro o nicho, el celebrante bendice el lugar de descanso, guía el Padre Nuestro e imparte la bendición final:'}
          </p>
          <MissalParagraph
            text={
              isEn
                ? `Lord Jesus Christ, by your own three days in the tomb, you hallowed the graves of all who believe in you and so made the grave a sign of hope. Grant that our brother (sister) ${deceased} may sleep here in peace ✠ until you awaken him (her) to glory, for you are the resurrection and the life. Who live and reign for ever and ever.`
                : `Señor Jesucristo, que al permanecer tres días en el sepulcro santificaste la sepultura de todos los creyentes, convirtiéndola en signo de esperanza en la resurrección: concede a nuestro hermano(a) ${deceased} descansar en paz ✠ en este lugar hasta el día en que lo(a) despiertes para la gloria eterna, tú que eres la resurrección y la vida, y vives y reinas por los siglos de los siglos.`
            }
            className="priest-voice missal-prose"
          />
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Amen.' : 'Amén.'}
          </p>
          <OurFatherBlock lang={lang} />
          <div className="space-y-2 pt-2">
            <DialogueLine
              priest={isEn ? 'Eternal rest grant unto him (her), O Lord.' : 'Dale, Señor, el descanso eterno.'}
              response={isEn ? 'And let perpetual light shine upon him (her).' : 'Y brille para él (ella) la luz perpetua.'}
            />
            <DialogueLine
              priest={isEn ? 'May he (she) rest in peace.' : 'Descanse en paz.'}
              response={isEn ? 'Amen.' : 'Amén.'}
            />
          </div>
        </section>
      )}
        </>
      )}
    </div>
  );
};
