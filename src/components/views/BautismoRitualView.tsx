import React, { useState } from 'react';
import { BautismoParams } from '../../types/liturgia';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { DialogueLine, OurFatherBlock } from './SacramentosInlineRites';
import { RiteSummaryNav, OrElseSeparator } from './BendicionalRites';

interface BautismoRitualViewProps {
  data: BautismoParams;
  lang?: 'es' | 'en';
  vigilia?: boolean;
}

type BautismoChapter = 'varios' | 'uno' | 'peligro' | 'ya_bautizado' | 'normas';

const Num: React.FC<{ n: number }> = ({ n }) => (
  <span className="font-cinzel font-bold not-italic text-[#9E1B1B] mr-1.5">{n}.</span>
);

/**
 * Ritual del Bautismo de Niños (Ordo Baptismi Parvulorum · CEM México / USCCB).
 * Incluye íntegramente los 4 Capítulos oficiales (nn. 109–183) + Orientaciones Pastorales (nn. 1–108):
 *   - Cap. I: Bautismo de Varios Niños (nn. 109–135)
 *   - Cap. II: Bautismo de un Solo Niño (nn. 136–160)
 *   - Cap. III: Bautismo en Peligro de Muerte — Ritual Abreviado (nn. 161–168)
 *   - Cap. IV: Recibir en la Iglesia a un Niño ya Bautizado (nn. 169–183)
 *   - Normas: Orientaciones Pastorales, Vigilia Pascual (n. 78) y Bautismo en Misa (nn. 79–81)
 */
export const BautismoRitualView: React.FC<BautismoRitualViewProps> = ({
  data,
  lang = 'es',
  vigilia = false,
}) => {
  const isEn = lang === 'en';
  const [chapter, setChapter] = useState<BautismoChapter>('uno');

  const child = data.nombreBebe.trim() || 'N.';
  const childrenLabel = data.nombreBebe.trim() || 'N., N.';
  const parents = data.nombrePadres.trim();
  const godparents = data.nombrePadrinos.trim();
  const celebrant = data.nombreCelebrante.trim();
  const parish =
    data.nombreParroquia.trim() ||
    (isEn ? 'St. Peter the Apostle Parish' : 'Parroquia San Pedro Apóstol');

  const isPlural = chapter === 'varios';
  const nOffset = isPlural ? 0 : 27; // Cap I: 109..135 | Cap II: 136..160

  const tabBtn = (id: BautismoChapter, es: string, en: string) => {
    const active = chapter === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => setChapter(id)}
        className={`font-serif italic transition cursor-pointer ${
          active
            ? vigilia
              ? 'text-[#F5DFAA] font-bold underline decoration-[#E8C36A] underline-offset-4'
              : 'text-[#9E1B1B] font-bold underline decoration-[#9E1B1B] underline-offset-4'
            : vigilia
              ? 'text-[#C8B99B] hover:text-[#FFF7E2]'
              : 'text-[#9E1B1B]/70 hover:text-[#9E1B1B]'
        }`}
      >
        {isEn ? en : es}
      </button>
    );
  };

  return (
    <div className="space-y-9">
      {/* Cabecera tipográfica limpia del Ritual */}
      <header className="text-center space-y-2 pb-4 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Roman Ritual · Order of Baptism of Children' : 'Ritual Romano · Ritual del Bautismo de Niños'}
        </p>
        <h2
          className={`font-cinzel-decorative text-2xl sm:text-3xl font-bold ${
            vigilia ? 'text-[#F6EBD4]' : 'text-[#1A1A1A]'
          }`}
        >
          <RubricatedText
            text={
              chapter === 'varios'
                ? isEn
                  ? `Chapter I · Baptism of Several Children`
                  : `Capítulo I · Bautismo de Varios Niños`
                : chapter === 'uno'
                  ? isEn
                    ? `Chapter II · Baptism of ${child}`
                    : `Capítulo II · Bautismo de ${child}`
                  : chapter === 'peligro'
                    ? isEn
                      ? `Chapter III · Baptism in Danger of Death (${child})`
                      : `Capítulo III · Bautismo en Peligro de Muerte (${child})`
                    : chapter === 'ya_bautizado'
                      ? isEn
                        ? `Chapter IV · Reception of a Baptized Child (${child})`
                        : `Capítulo IV · Recibir a un Niño ya Bautizado (${child})`
                      : isEn
                        ? 'Pastoral Guidelines & Norms (nn. 1–108)'
                        : 'Orientaciones Doctrinales y Pastorales (nn. 1–108)'
            }
          />
        </h2>
        <p className="rubric text-[13.5px]">
          {parish}
          {parents ? ` · ${isEn ? 'Parents' : 'Padres'}: ${parents}` : ''}
          {godparents ? ` · ${isEn ? 'Godparents' : 'Padrinos'}: ${godparents}` : ''}
          {celebrant ? ` · ${celebrant}` : ''}
        </p>

        {/* Selector editorial de los 4 Capítulos + Normas */}
        <div className="no-print flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 pt-2 text-sm">
          {tabBtn('varios', 'Cap. I · Varios Niños', 'Ch. I · Several Children')}
          <span className="text-[#B89758]/60" aria-hidden="true">·</span>
          {tabBtn('uno', 'Cap. II · Un Solo Niño', 'Ch. II · One Child')}
          <span className="text-[#B89758]/60" aria-hidden="true">·</span>
          {tabBtn('peligro', 'Cap. III · Peligro de Muerte', 'Ch. III · Danger of Death')}
          <span className="text-[#B89758]/60" aria-hidden="true">·</span>
          {tabBtn('ya_bautizado', 'Cap. IV · Ya Bautizado', 'Ch. IV · Already Baptized')}
          <span className="text-[#B89758]/60" aria-hidden="true">·</span>
          {tabBtn('normas', 'Normas y Misa (nn. 1–108)', 'Norms & Mass (nn. 1–108)')}
        </div>
      </header>

      {/* ====================================================================
          CAPÍTULO I (VARIOS NIÑOS, nn. 109–135) Y CAPÍTULO II (UN NIÑO, nn. 136–160)
         ==================================================================== */}
      {(chapter === 'varios' || chapter === 'uno') && (
        <div className="space-y-9">
          <RiteSummaryNav
            items={[
              { id: 'bau-acogida', label: isEn ? 'I. Reception' : 'I. Rito de Acogida' },
              { id: 'bau-palabra', label: isEn ? 'II. Word & Intercessions' : 'II. Palabra y Preces' },
              { id: 'bau-exorcismo', label: isEn ? 'III. Exorcism & Oil' : 'III. Exorcismo y Óleo' },
              { id: 'bau-agua', label: isEn ? 'IV. Water & Faith' : 'IV. Agua y Profesión' },
              { id: 'bau-sacramento', label: isEn ? 'V. Baptism & Rites' : 'V. Bautismo y Ritos' },
              { id: 'bau-conclusion', label: isEn ? 'VI. Conclusion & Blessing' : 'VI. Conclusión y Bendición' },
            ]}
          />

          {/* I. RITO DE ACOGIDA */}
          <section id="bau-acogida" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'I. Rite of Receiving the Children' : 'I. Rito de Acogida'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={109 + nOffset} />
              {isEn
                ? 'While the people sing a suitable psalm or hymn, the celebrant, vested in alb and stole (or cope of festive color), goes with the ministers to the door of the church or the place where the parents and godparents wait with the child(ren). He greets them warmly:'
                : 'Mientras los fieles cantan un salmo o himno apropiado, el sacerdote o diácono celebrante, vestido con alba y estola (o capa pluvial de color festivo), se dirige con los ministros a la puerta del templo o al lugar donde están los padres y padrinos con el niño (los niños). Los saluda con estas palabras u otras semejantes:'}
            </p>
            <MissalParagraph
              text={
                isEn
                  ? isPlural
                    ? 'Dear parents and godparents: You have joyfully experienced in your families the birth of your children. With joy you now come to the Church to give thanks to God and to celebrate their new and definitive birth in Baptism. All of us gathered here rejoice today as the number of those baptized in Christ grows. Let us prepare to take an active part in this celebration.'
                    : 'Dear parents and godparents: You have joyfully experienced in your family the birth of a child. With joy you now come to the Church to give thanks to God and to celebrate this new and definitive birth in Baptism. All of us gathered here rejoice today as the number of those baptized in Christ grows. Let us prepare to take an active part in this celebration.'
                  : isPlural
                    ? 'Hermanos: Con gozo han vivido en el seno de sus familias el nacimiento de estos niños. Con gozo vienen ahora a la Iglesia a dar gracias a Dios y celebrar el nuevo y definitivo nacimiento por el Bautismo. Todos los aquí presentes nos alegramos en este momento, porque se va a acrecentar el número de los bautizados en Cristo. Dispongámonos a participar activamente.'
                    : 'Hermanos: Con gozo han vivido en el seno de su familia el nacimiento de este niño. Con gozo vienen ahora a la Iglesia a dar gracias a Dios y celebrar el nuevo y definitivo nacimiento por el Bautismo. Todos los aquí presentes nos alegramos en este momento, porque se va a acrecentar el número de los bautizados en Cristo. Dispongámonos a participar activamente.'
              }
              className="priest-voice missal-prose"
            />

            <p className="rubric">
              <Num n={110 + nOffset} />
              {isEn
                ? 'First, the celebrant questions the parents:'
                : 'El celebrante, en primer lugar, interroga a los padres:'}
            </p>
            <div className="space-y-2.5 pl-2">
              <DialogueLine
                priest={
                  isEn
                    ? isPlural
                      ? 'What names do you give your children?'
                      : 'What name do you give your child?'
                    : isPlural
                      ? '¿Qué nombres han elegido para estos niños?'
                      : '¿Qué nombre han elegido para este niño?'
                }
                response={isPlural ? childrenLabel : child}
              />
              <DialogueLine
                priest={
                  isEn
                    ? isPlural
                      ? `What do you ask of God’s Church for ${childrenLabel}?`
                      : `What do you ask of God’s Church for ${child}?`
                    : isPlural
                      ? `¿Qué piden a la Iglesia de Dios para ${childrenLabel}?`
                      : `¿Qué piden a la Iglesia de Dios para ${child}?`
                }
                response={isEn ? 'Baptism.' : 'El Bautismo.'}
              />
            </div>
            <p className="rubric text-[13.5px]">
              {isEn
                ? 'In the second response, the parents may also say: «Faith», or «The grace of Christ», or «Entrance into the Church», or «Eternal life».'
                : 'En la segunda respuesta los padres pueden decir también: «La gracia de Cristo», o bien: «La entrada en la Iglesia», o bien: «La vida eterna».'}
            </p>

            <p className="rubric">
              <Num n={isPlural ? 112 : 138} />
              {isEn ? 'Then the celebrant speaks to the parents:' : 'Entonces el celebrante se dirige a los padres:'}
            </p>
            <DialogueLine
              priest={
                isEn
                  ? isPlural
                    ? 'You have asked to have your children baptized. In doing so you are accepting the responsibility of training them in the practice of the faith. It will be your duty to bring them up to keep God’s commandments as Christ taught us, by loving God and our neighbor. Do you clearly understand what you are undertaking?'
                    : 'You have asked to have your child baptized. In doing so you are accepting the responsibility of training him/her in the practice of the faith. It will be your duty to bring him/her up to keep God’s commandments as Christ taught us, by loving God and our neighbor. Do you clearly understand what you are undertaking?'
                  : isPlural
                    ? 'Al pedir el Bautismo para sus hijos, ¿saben que se obligan a educarlos en la fe, para que estos niños, guardando los mandamientos de Dios, amen al Señor y al prójimo, como Cristo nos enseña en el Evangelio?'
                    : 'Al pedir el Bautismo para su hijo, ¿saben que se obligan a educarlo en la fe, para que este niño, guardando los mandamientos de Dios, ame al Señor y al prójimo, como Cristo nos enseña en el Evangelio?'
              }
              response={isEn ? 'We do.' : 'Sí, lo sabemos.'}
            />

            <p className="rubric">
              <Num n={isPlural ? 113 : 139} />
              {isEn ? 'Then he turns to the godparents:' : 'Dirigiéndose después a los padrinos, les pregunta:'}
            </p>
            <DialogueLine
              priest={
                isEn
                  ? 'Are you ready to help the parents of these children in their duty as Christian parents?'
                  : 'Y ustedes, padrinos, ¿están dispuestos a ayudar a sus padres en esa tarea?'
              }
              response={isEn ? 'We are.' : 'Sí, estamos dispuestos.'}
            />

            <p className="rubric">
              <Num n={isPlural ? 114 : 140} />
              {isEn ? 'The celebrant continues:' : 'Prosigue el celebrante diciendo:'}
            </p>
            <p className="priest-voice leading-[1.72]">
              <RubricatedText
                text={
                  isEn
                    ? isPlural
                      ? `${childrenLabel}, the Christian community welcomes you with great joy. In its name I claim you for Christ our Savior by the sign of his cross.`
                      : `${child}, the Christian community welcomes you with great joy. In its name I claim you for Christ our Savior by the sign of his cross.`
                    : isPlural
                      ? `${childrenLabel}, la Iglesia cristiana los recibe con gran alegría. Yo, en su nombre, los signo con la señal de Cristo Salvador.`
                      : `${child}, la Iglesia cristiana te recibe con gran alegría. Yo, en su nombre, te signo con la señal de Cristo Salvador.`
                }
              />
            </p>
            <p className="rubric">
              {isEn
                ? 'In silence, he traces the Sign of the Cross on the forehead of each child. Then he invites the parents (and godparents) to do the same:'
                : 'Y, en silencio, signa a cada niño en la frente. Después invita a los padres (y si parece oportuno a los padrinos) a hacer lo mismo:'}
            </p>
            <p className="priest-voice">
              {isEn
                ? 'And now I invite your parents and godparents to trace the sign of the cross on your forehead.'
                : isPlural
                  ? 'Y ustedes, padres (y padrinos), hagan también sobre ellos la señal de la cruz.'
                  : 'Y ustedes, padres (y padrinos), hagan también sobre él la señal de la cruz.'}
            </p>
          </section>

          {/* II. LITURGIA DE LA PALABRA Y ORACIÓN DE LOS FIELES */}
          <section id="bau-palabra" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={isEn ? 'II. Liturgy of the Word & Intercessions' : 'II. Liturgia de la Palabra y Oración de los Fieles'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={isPlural ? 115 : 141} />
              {isEn
                ? 'The celebrant invites the parents, godparents, and all present to take part in the Liturgy of the Word (with a procession and chant, e.g. Ps 85:7-9). Seated, one or more of the following Gospels are proclaimed, followed by a brief Homily:'
                : 'El celebrante invita a los padres, padrinos y demás asistentes a participar en la celebración de la Palabra de Dios (si conviene, en procesión cantando Sal 84, 7-9). Sentados, se lee una o varias de las siguientes perícopas (n. 116 / 142), seguida de una breve homilía:'}
            </p>
            <ul className="list-disc pl-6 space-y-1.5 priest-voice text-[17px]">
              <li>
                <span className="rubric font-semibold">Jn 3, 1-6:</span>{' '}
                {isEn ? 'No one can enter the Kingdom of God without being born of water and Spirit.' : 'El que no nazca de nuevo, no puede entrar en el Reino de Dios.'}
              </li>
              <li>
                <span className="rubric font-semibold">Mt 28, 18-20:</span>{' '}
                {isEn ? 'Go, make disciples of all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Spirit.' : 'Vayan y hagan discípulos de todos los pueblos, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo.'}
              </li>
              <li>
                <span className="rubric font-semibold">Mc 1, 9-11:</span>{' '}
                {isEn ? 'Jesus was baptized by John in the Jordan.' : 'Jesús fue bautizado por Juan en el Jordán.'}
              </li>
              <li>
                <span className="rubric font-semibold">Mc 10, 13-16:</span>{' '}
                {isEn ? 'Let the children come to me.' : 'Dejen que los niños se acerquen a mí.'}
              </li>
            </ul>

            <p className="rubric pt-2">
              <Num n={isPlural ? 117 : 143} />
              {isEn ? 'Prayer of the Faithful (General Intercessions):' : 'Oración de los Fieles:'}
            </p>
            <p className="priest-voice">
              {isEn
                ? isPlural
                  ? 'My dear brothers and sisters, let us ask our Lord Jesus Christ to look lovingly on these children who are to be baptized, on their parents and godparents, and on all the baptized.'
                  : `My dear brothers and sisters, let us ask our Lord Jesus Christ to look lovingly on ${child} who is to be baptized, on his/her parents and godparents, and on all the baptized.`
                : isPlural
                  ? 'Hermanos: oremos ahora por estos niños que van a ser bautizados, por sus padres y padrinos, y por todo el pueblo santo de Dios.'
                  : `Hermanos: oremos ahora por ${child}, que va a ser bautizado, por sus padres y padrinos, y por todo el pueblo santo de Dios.`}
            </p>
            <p className="assembly-response pl-4 font-semibold">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'}
            </p>
            <ol className="list-decimal pl-6 space-y-2 priest-voice text-[17.5px] leading-[1.68]">
              {(isEn
                ? [
                    'By the mystery of your death and resurrection, bathe these children in light, give them the new life of Baptism and welcome them into your holy Church. Let us pray to the Lord.',
                    'Through Baptism and Confirmation, make them your faithful followers and witnesses to your Gospel. Let us pray to the Lord.',
                    'Lead them by a holy life to the joys of God’s Kingdom. Let us pray to the Lord.',
                    'Make the lives of their parents and godparents examples of faith to inspire these children. Let us pray to the Lord.',
                    'Keep their families always in your love. Let us pray to the Lord.',
                    'Renew the grace of our Baptism in each one of us. Let us pray to the Lord.',
                  ]
                : isPlural
                  ? [
                      'Para que estos niños, al participar en el misterio de la muerte y resurrección de Cristo, alcancen nueva vida y por el Bautismo se incorporen a su santa Iglesia. Roguemos al Señor.',
                      'Para que el Bautismo y la Confirmación los hagan fieles discípulos suyos, que den testimonio del Evangelio en el mundo. Roguemos al Señor.',
                      'Para que a través de una vida santa lleguen al Reino de los cielos. Roguemos al Señor.',
                      'Para que los padres y padrinos sean ejemplo de fe viva para estos niños. Roguemos al Señor.',
                      'Para que Dios guarde siempre en su amor a estas familias. Roguemos al Señor.',
                      'Para que renueve en todos nosotros la gracia del Bautismo. Roguemos al Señor.',
                    ]
                  : [
                      `Para que ${child}, al participar en el misterio de la muerte y resurrección de Cristo, alcance nueva vida y por el Bautismo se incorpore a su santa Iglesia. Roguemos al Señor.`,
                      'Para que el Bautismo y la Confirmación lo hagan fiel discípulo suyo, que dé testimonio del Evangelio en el mundo. Roguemos al Señor.',
                      'Para que a través de una vida santa llegue al Reino de los cielos. Roguemos al Señor.',
                      `Para que los padres y padrinos sean ejemplo de fe viva para ${child}. Roguemos al Señor.`,
                      'Para que Dios guarde siempre en su amor a esta familia. Roguemos al Señor.',
                      'Para que renueve en todos nosotros la gracia del Bautismo. Roguemos al Señor.',
                    ]
              ).map((pet, idx) => (
                <li key={idx}>
                  <RubricatedText text={pet} /> <span className="rubric not-italic font-semibold ml-1">℟.</span>
                </li>
              ))}
            </ol>

            <p className="rubric pt-2">
              <Num n={isPlural ? 118 : 144} />
              {isEn
                ? 'Then the celebrant invites all present to invoke the Saints (patrons of the child and parish may be added):'
                : 'Después el celebrante invita a los presentes a invocar a los santos (pueden añadirse los patronos del niño y de la parroquia):'}
            </p>
            <div className="space-y-1 pl-2">
              {(isEn
                ? [
                    ['Holy Mary, Mother of God,', 'pray for us.'],
                    ['Saint Joseph, spouse of the Virgin,', 'pray for us.'],
                    ['Saint John the Baptist,', 'pray for us.'],
                    ['Saints Peter and Paul,', 'pray for us.'],
                    ['Saint N.,', 'pray for us.'],
                    ['All holy men and women, Saints of God,', 'pray for us.'],
                  ]
                : [
                    ['Santa María, Madre de Dios,', 'ruega por nosotros.'],
                    ['San José, esposo de la Virgen,', 'ruega por nosotros.'],
                    ['San Juan Bautista,', 'ruega por nosotros.'],
                    ['Santos apóstoles Pedro y Pablo,', 'rueguen por nosotros.'],
                    ['San N.,', 'ruega por nosotros.'],
                    ['Todos los santos y santas de Dios,', 'rueguen por nosotros.'],
                  ]
              ).map(([s, r], i) => (
                <p key={i} className="priest-voice leading-[1.65]">
                  <span className="rubric mr-1.5 not-italic">℣.</span>
                  <RubricatedText text={s} />{' '}
                  <span className="rubric mx-1 not-italic">℟.</span>
                  <span className="font-semibold">{r}</span>
                </p>
              ))}
            </div>
          </section>

          {/* III. EXORCISMO Y UNCIÓN PREBAUTISMAL */}
          <section id="bau-exorcismo" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'III. Prayer of Exorcism & Anointing Before Baptism' : 'III. Oración de Exorcismo y Unción Prebautismal'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={isPlural ? 119 : 145} />
              {isEn ? 'After the invocations, the celebrant says:' : 'Acabadas las invocaciones, el celebrante dice:'}
            </p>
            <MissalParagraph
              text={
                isEn
                  ? isPlural
                    ? 'Almighty and ever-living God, you sent your only Son into the world to cast out the power of Satan, spirit of evil, to rescue man from the kingdom of darkness, and bring him into the splendor of your kingdom of light. We pray for these children: set them free from original sin, make them temples of your glory, and send your Holy Spirit to dwell with them. Through Christ our Lord.'
                    : `Almighty and ever-living God, you sent your only Son into the world to cast out the power of Satan, spirit of evil, to rescue man from the kingdom of darkness, and bring him into the splendor of your kingdom of light. We pray for ${child}: set him/her free from original sin, make him/her a temple of your glory, and send your Holy Spirit to dwell within him/her. Through Christ our Lord.`
                  : isPlural
                    ? 'Dios todopoderoso y eterno, que has enviado a tu Hijo al mundo para librarnos del dominio de Satanás, espíritu del mal, y llevarnos así, arrancados de las tinieblas, al Reino de tu luz admirable; te pedimos que estos niños, lavados del pecado original, sean templo tuyo y que el Espíritu Santo habite en ellos. Por Cristo, nuestro Señor.'
                    : `Dios todopoderoso y eterno, que has enviado a tu Hijo al mundo para librarnos del dominio de Satanás, espíritu del mal, y llevarnos así, arrancados de las tinieblas, al Reino de tu luz admirable; te pedimos que ${child}, lavado del pecado original, sea templo tuyo y que el Espíritu Santo habite en él. Por Cristo, nuestro Señor.`
              }
              className="priest-voice missal-prose"
            />
            <p className="assembly-response pl-4">
              <span className="rubric mr-1.5 not-italic">℟.</span>
              {isEn ? 'Amen.' : 'Amén.'}
            </p>

            <p className="rubric">
              <Num n={isPlural ? 120 : 146} />
              {isEn ? 'The celebrant continues:' : 'Prosigue el celebrante:'}
            </p>
            <DialogueLine
              priest={
                isEn
                  ? 'We anoint you with the oil of salvation in the name of Christ our Savior; may he strengthen you with his power, who lives and reigns for ever and ever.'
                  : isPlural
                    ? 'Para que el poder de Cristo Salvador los fortalezca, los ungimos con este óleo de salvación en el nombre del mismo Jesucristo, Señor nuestro, que vive y reina por los siglos de los siglos.'
                    : 'Para que el poder de Cristo Salvador te fortalezca, te ungimos con este óleo de salvación en el nombre del mismo Jesucristo, Señor nuestro, que vive y reina por los siglos de los siglos.'
              }
              response={isEn ? 'Amen.' : 'Amén.'}
            />
            <p className="rubric">
              {isEn
                ? 'He anoints each child on the breast with the Oil of Catechumens. (If the anointing is omitted for pastoral reasons such as a large number of children, he says: «May the strength of Christ the Savior protect you, who lives and reigns for ever and ever. — Amen», and lays his hand on each child in silence.)'
                : 'Se hace la unción con el óleo de los catecúmenos en el pecho. (Por razones pastorales —v. gr. gran número de bautizandos— puede omitirse esta unción diciendo solamente: «Los fortalezca el poder de Cristo Salvador, que vive y reina por los siglos de los siglos. — Amén», e imponiendo la mano en silencio sobre cada niño.)'}
            </p>
          </section>

          {/* IV. BENDICIÓN DEL AGUA, RENUNCIAS Y PROFESIÓN DE FE */}
          <section id="bau-agua" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'IV. Blessing of the Water, Renunciation & Profession of Faith' : 'IV. Bendición del Agua, Renuncias y Profesión de Fe'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={isPlural ? 122 : 147} />
              {isEn
                ? 'At the baptismal font, the celebrant invites the assembly with one of the three formulas:'
                : 'En la fuente bautismal, el celebrante invita a los presentes con una de las tres fórmulas:'}
            </p>
            <p className="priest-voice leading-[1.72]">
              {isEn
                ? isPlural
                  ? 'My dear brothers and sisters, God uses the sacrament of water to give his divine life to those who believe in him. Let us turn to him, and ask him to pour his gift of life from this font on these children he has chosen.'
                  : `My dear brothers and sisters, God uses the sacrament of water to give his divine life to those who believe in him. Let us turn to him, and ask him to pour his gift of life from this font on ${child} whom he has chosen.`
                : isPlural
                  ? 'Oremos, hermanos, al Señor Dios todopoderoso para que conceda a estos niños la vida nueva por el agua y el Espíritu Santo.'
                  : `Oremos, hermanos, al Señor Dios todopoderoso para que conceda a ${child} la vida nueva por el agua y el Espíritu Santo.`}
            </p>
            <OrElseSeparator lang={lang} />
            <p className="priest-voice leading-[1.72]">
              {isEn
                ? 'Let us pray to almighty God to bestow new life through water and the Holy Spirit.'
                : 'Saben, hermanos, que Dios concede a los creyentes la abundancia de su vida por el sacramento del agua. Levantemos hacia él nuestro corazón, para que por el agua de esta fuente derrame su gracia sobre estos elegidos.'}
            </p>

            <p className="rubric pt-1">
              <Num n={isPlural ? 123 : 148} />
              {isEn
                ? 'Outside Easter Time, facing the font, the celebrant says the solemn blessing of the water (during Easter Time, if the water was blessed at the Easter Vigil, the Thanksgiving and Invocation over the already blessed water is used):'
                : 'Fuera del Tiempo Pascual, vuelto hacia la fuente, dice la bendición solemne del agua (en Tiempo Pascual, si el agua ya fue consagrada en la Vigilia Pascual, se usa la invocación y acción de gracias sobre el agua):'}
            </p>
            <MissalParagraph
              text={
                isEn
                  ? 'Father, you give us grace through sacramental signs, which tell us of the wonders of your unseen power. In Baptism we use your gift of water, which you have made a rich symbol of the grace you give us in this sacrament.\n\nAt the very dawn of creation your Spirit breathed on the waters, making them the wellspring of all holiness.\n\nThe waters of the great flood you made a sign of the waters of Baptism, that make an end of sin and a new beginning of goodness.\n\nThrough the waters of the Red Sea you led Israel out of slavery, to be an image of God’s holy people, set free from sin by Baptism.\n\nIn the waters of the Jordan your Son was baptized by John and anointed with the Spirit. Your Son willed that water and blood should flow from his side as he hung upon the cross. After his resurrection he told his disciples: «Go out and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Spirit.»\n\nFather, look now with love upon your Church, and unseal for her the fountain of Baptism. By the power of the Spirit give to the water of this font the grace of your Son. You created man in your own likeness: cleanse him from sin in a new birth to innocence by water and the Spirit.'
                  : 'Oh Dios, que realizas en tus sacramentos obras admirables con tu poder invisible, y de diversos modos te has servido de tu criatura, el agua, para significar la gracia del Bautismo.\n\nOh Dios, cuyo Espíritu, en los orígenes del mundo, se cernía sobre las aguas, para que ya desde entonces concibieran el poder de santificar.\n\nOh Dios, que incluso en las aguas torrenciales del diluvio prefiguraste el nacimiento de la nueva humanidad, de modo que una misma agua pusiera fin al pecado y diera origen a la santidad.\n\nOh Dios, que hiciste pasar a pie enjuto por el Mar Rojo a los hijos de Abraham, para que el pueblo liberado de la esclavitud del Faraón fuera imagen de la familia de los bautizados.\n\nOh Dios, cuyo Hijo, al ser bautizado en el agua del Jordán, fue ungido por el Espíritu Santo; colgado en la cruz vertió de su costado agua, junto con la sangre; y después de su resurrección mandó a sus apóstoles: «Vayan y hagan discípulos de todos los pueblos, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo».\n\nMira ahora a tu Iglesia en oración y abre para ella la fuente del Bautismo: que esta agua reciba, por el Espíritu Santo, la gracia de tu Unigénito, para que el hombre, creado a tu imagen y limpio en el Bautismo, muera al hombre viejo y renazca, como niño, a nueva vida por el agua y el Espíritu.'
              }
              className="priest-voice missal-prose whitespace-pre-line"
            />
            <p className="rubric">
              {isEn ? 'He touches the water with his right hand and continues:' : 'El celebrante toca el agua con la mano derecha y prosigue:'}
            </p>
            <DialogueLine
              priest={
                isEn
                  ? 'We ask you, Father, with your Son to send the Holy Spirit upon the water of this font. May all who are buried with Christ in the death of Baptism rise also with him to newness of life. We ask this through Christ our Lord.'
                  : 'Te pedimos, Señor, que el poder del Espíritu Santo, por tu Hijo, descienda sobre el agua de esta fuente, para que los sepultados con Cristo en su muerte, por el Bautismo, resuciten con él a la vida. Por Jesucristo, nuestro Señor.'
              }
              response={isEn ? 'Amen.' : 'Amén.'}
            />

            {/* Renuncias y Profesión de Fe */}
            <p className="rubric pt-2">
              <Num n={isPlural ? 124 : 149} />
              {isEn ? 'Renunciation of Sin and Profession of Faith:' : 'Renuncias y Profesión de Fe (amonestación a los padres y padrinos):'}
            </p>
            <p className="priest-voice leading-[1.72]">
              {isEn
                ? 'Dear parents and godparents: You have come here to present these children for Baptism. By water and the Holy Spirit they are to receive the gift of new life from God, who is love. On your part, you must make it your constant care to bring them up in the practice of the faith. If you are ready to accept this responsibility, then renew now the vows of your own Baptism: reject sin and profess your faith in Christ Jesus, the faith of the Church, in which your children are about to be baptized.'
                : isPlural
                  ? 'Queridos padres y padrinos: en el sacramento del Bautismo, estos niños que han presentado a la Iglesia van a recibir, por el agua y el Espíritu Santo, una nueva vida que brota del amor de Dios. Ustedes, por su parte, deben esforzarse en educarlos en la fe, de tal manera que esta vida divina quede preservada del pecado y crezca en ellos de día en día. Así pues, si están dispuestos a aceptar esta obligación, recordando su propio Bautismo, renuncien al pecado y confiesen su fe en Cristo Jesús, que es la fe de la Iglesia, en la que van a ser bautizados sus hijos.'
                  : `Queridos padres y padrinos: en el sacramento del Bautismo, ${child}, a quien han presentado a la Iglesia, va a recibir, por el agua y el Espíritu Santo, una nueva vida que brota del amor de Dios. Ustedes, por su parte, deben esforzarse en educarlo en la fe, de tal manera que esta vida divina quede preservada del pecado y crezca en él de día en día. Así pues, si están dispuestos a aceptar esta obligación, recordando su propio Bautismo, renuncien al pecado y confiesen su fe en Cristo Jesús, que es la fe de la Iglesia, en la que va a ser bautizado su hijo.`}
            </p>

            <p className="rubric">
              <Num n={isPlural ? 125 : 150} />
              {isEn ? 'Formula I of Renunciation:' : '1.ª Fórmula de Renuncia:'}
            </p>
            <div className="space-y-2 pl-2">
              <DialogueLine
                priest={isEn ? 'Do you reject Satan?' : '¿Renuncian a Satanás?'}
                response={isEn ? 'I do.' : 'Sí, renuncio.'}
              />
              <DialogueLine
                priest={isEn ? 'And all his works?' : '¿Y a todas sus obras?'}
                response={isEn ? 'I do.' : 'Sí, renuncio.'}
              />
              <DialogueLine
                priest={isEn ? 'And all his empty promises?' : '¿Y a todas sus seducciones?'}
                response={isEn ? 'I do.' : 'Sí, renuncio.'}
              />
            </div>

            <OrElseSeparator lang={lang} />

            <div className="space-y-2 pl-2">
              <DialogueLine
                priest={
                  isEn
                    ? 'Do you reject sin, so as to live in the freedom of God’s children?'
                    : '¿Renuncian al pecado para vivir en la libertad de los hijos de Dios?'
                }
                response={isEn ? 'I do.' : 'Sí, renuncio.'}
              />
              <DialogueLine
                priest={
                  isEn
                    ? 'Do you reject the glamour of evil, and refuse to be mastered by sin?'
                    : '¿Renuncian a todas las seducciones del mal, para que no domine en ustedes el pecado?'
                }
                response={isEn ? 'I do.' : 'Sí, renuncio.'}
              />
              <DialogueLine
                priest={
                  isEn
                    ? 'Do you reject Satan, father of sin and prince of darkness?'
                    : '¿Renuncian a Satanás, padre y príncipe del pecado?'
                }
                response={isEn ? 'I do.' : 'Sí, renuncio.'}
              />
            </div>

            <p className="rubric pt-2">
              <Num n={isPlural ? 126 : 151} />
              {isEn ? 'Triple Profession of Faith:' : 'Triple Profesión de Fe:'}
            </p>
            <div className="space-y-2 pl-2">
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
                    ? 'Do you believe in Jesus Christ, his only Son, our Lord, who was born of the Virgin Mary, was crucified, died, and was buried, rose from the dead, and is now seated at the right hand of the Father?'
                    : '¿Creen en Jesucristo, su único Hijo, nuestro Señor, que nació de santa María Virgen, murió, fue sepultado, resucitó de entre los muertos y está sentado a la derecha del Padre?'
                }
                response={isEn ? 'I do.' : 'Sí, creo.'}
              />
              <DialogueLine
                priest={
                  isEn
                    ? 'Do you believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting?'
                    : '¿Creen en el Espíritu Santo, en la santa Iglesia católica, en la comunión de los santos, en el perdón de los pecados, en la resurrección de los muertos y en la vida eterna?'
                }
                response={isEn ? 'I do.' : 'Sí, creo.'}
              />
            </div>

            <p className="rubric">
              <Num n={isPlural ? 127 : 152} />
              {isEn ? 'The celebrant and community give their assent:' : 'Asentimiento del celebrante y de la comunidad:'}
            </p>
            <DialogueLine
              priest={
                isEn
                  ? 'This is our faith. This is the faith of the Church. We are proud to profess it, in Christ Jesus our Lord.'
                  : 'Ésta es nuestra fe. Ésta es la fe de la Iglesia, que nos gloriamos de profesar en Cristo Jesús, Señor nuestro.'
              }
              response={isEn ? 'Amen.' : 'Amén.'}
            />
          </section>

          {/* V. BAUTISMO Y RITOS EXPLICATIVOS */}
          <section id="bau-sacramento" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'V. Baptism & Explanatory Rites' : 'V. Bautismo y Ritos Explicativos'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={isPlural ? 128 : 153} />
              {isEn
                ? 'The celebrant invites each family to the font and asks the parents and godparents:'
                : 'El celebrante invita a la familia a acercarse a la fuente y pregunta a los padres y padrinos:'}
            </p>
            <DialogueLine
              priest={
                isEn
                  ? `Is it your will that ${child} should be baptized in the faith of the Church, which we have all professed with you?`
                  : `¿Quieren, por tanto, que su hijo ${child} sea bautizado en la fe de la Iglesia, que todos juntos acabamos de profesar?`
              }
              response={isEn ? 'It is.' : 'Sí, queremos.'}
            />
            <p className="rubric">
              {isEn
                ? 'Immediately the celebrant baptizes the child, immersing or pouring water three times:'
                : 'E inmediatamente el celebrante bautiza al niño diciendo:'}
            </p>
            <div className="py-3 pl-4 border-l-2 border-[#9E1B1B] space-y-1.5">
              <p className="priest-voice text-[19.5px] font-semibold">
                <RubricatedText
                  text={isEn ? `${child}, I baptize you in the name of the Father,` : `${child}, yo te bautizo en el nombre del Padre,`}
                />
              </p>
              <p className="rubric text-[13px]">{isEn ? 'first immersion or pouring of water' : 'primera inmersión o infusión de agua'}</p>
              <p className="priest-voice text-[19.5px] font-semibold">{isEn ? 'and of the Son,' : 'y del Hijo,'}</p>
              <p className="rubric text-[13px]">{isEn ? 'second immersion or pouring of water' : 'segunda inmersión o infusión de agua'}</p>
              <p className="priest-voice text-[19.5px] font-semibold">{isEn ? 'and of the Holy Spirit.' : 'y del Espíritu Santo.'}</p>
              <p className="rubric text-[13px]">{isEn ? 'third immersion or pouring of water' : 'tercera inmersión o infusión de agua'}</p>
            </div>

            {/* Unción con el Santo Crisma */}
            <p className="rubric pt-2">
              <Num n={isPlural ? 129 : 154} />
              {isEn ? 'Anointing with Sacred Chrism (in silence on the crown of the head):' : 'Unción con el Santo Crisma (en silencio en la coronilla):'}
            </p>
            <DialogueLine
              priest={
                isEn
                  ? 'God the Father of our Lord Jesus Christ has freed you from sin, given you a new birth by water and the Holy Spirit, and welcomed you into his holy people. He now anoints you with the chrism of salvation. As Christ was anointed Priest, Prophet, and King, so may you live always as members of his body, sharing everlasting life.'
                  : isPlural
                    ? 'Dios todopoderoso, Padre de nuestro Señor Jesucristo, que los ha liberado del pecado y dado nueva vida por el agua y el Espíritu Santo, los consagre con el Crisma de la salvación para que entren a formar parte de su pueblo y sean para siempre miembros de Cristo, sacerdote, profeta y rey.'
                    : 'Dios todopoderoso, Padre de nuestro Señor Jesucristo, que te ha liberado del pecado y dado nueva vida por el agua y el Espíritu Santo, te consagre con el Crisma de la salvación para que entres a formar parte de su pueblo y seas para siempre miembro de Cristo, sacerdote, profeta y rey.'
              }
              response={isEn ? 'Amen.' : 'Amén.'}
            />

            {/* Vestidura Blanca */}
            <p className="rubric pt-1">
              <Num n={isPlural ? 130 : 155} />
              {isEn ? 'Clothing with the White Garment:' : 'Imposición de la Vestidura Blanca:'}
            </p>
            <DialogueLine
              priest={
                isEn
                  ? isPlural
                    ? `${childrenLabel}, you have become a new creation, and have clothed yourselves in Christ. See in this white garment the outward sign of your Christian dignity. With your family and friends to help you by word and example, bring that dignity unstained into the everlasting life of heaven.`
                    : `${child}, you have become a new creation, and have clothed yourself in Christ. See in this white garment the outward sign of your Christian dignity. With your family and friends to help you by word and example, bring that dignity unstained into the everlasting life of heaven.`
                  : isPlural
                    ? `${childrenLabel}, son ya nueva criatura y han sido revestidos de Cristo. Esta vestidura blanca sea signo de su dignidad de cristianos. Ayudados por la palabra y el ejemplo de los suyos, consérvenla sin mancha hasta la vida eterna.`
                    : `${child}, eres ya nueva criatura y has sido revestido de Cristo. Esta vestidura blanca sea signo de tu dignidad de cristiano. Ayudado por la palabra y el ejemplo de los tuyos, consérvala sin mancha hasta la vida eterna.`
              }
              response={isEn ? 'Amen.' : 'Amén.'}
            />

            {/* Entrega del Cirio */}
            <p className="rubric pt-1">
              <Num n={isPlural ? 131 : 156} />
              {isEn ? 'Presentation of the Lighted Candle (from the Paschal Candle):' : 'Entrega del Cirio (mostrando el Cirio Pascual):'}
            </p>
            <p className="priest-voice font-semibold">
              {isEn ? 'Receive the light of Christ.' : 'Reciban la luz de Cristo.'}
            </p>
            <p className="rubric">
              {isEn
                ? 'One from each family (e.g. the father or godfather) lights the child’s candle from the Paschal Candle. Then the celebrant says:'
                : 'Uno de la familia (v. gr. el padre o el padrino) enciende la vela del niño en el Cirio Pascual. Seguidamente el celebrante dice:'}
            </p>
            <p className="priest-voice leading-[1.72]">
              {isEn
                ? 'Parents and godparents, this light is entrusted to you to be kept burning brightly. These children of yours have been enlightened by Christ. They are to walk always as children of the light. May they keep the flame of faith alive in their hearts. When the Lord comes, may they go out to meet him with all the saints in the heavenly kingdom.'
                : isPlural
                  ? 'A ustedes, padres y padrinos, se les confía acrecentar esta luz. Que sus hijos, iluminados por Cristo, caminen siempre como hijos de la luz. Y, perseverando en la fe, puedan salir con todos los santos al encuentro del Señor.'
                  : 'A ustedes, padres y padrinos, se les confía acrecentar esta luz. Que su hijo, iluminado por Cristo, camine siempre como hijo de la luz. Y, perseverando en la fe, pueda salir con todos los santos al encuentro del Señor.'}
            </p>

            {/* Effetá */}
            <p className="rubric pt-1">
              <Num n={isPlural ? 132 : 157} />
              {isEn
                ? 'Ephphetha (optional; touching the ears and mouth with the thumb, or in plural if many children):'
                : 'Rito del «Effetá» (opcional; tocando con el pulgar los oídos y la boca, o en plural si son numerosos):'}
            </p>
            <DialogueLine
              priest={
                isEn
                  ? 'The Lord Jesus made the deaf hear and the dumb speak. May he soon touch your ears to receive his word, and your mouth to proclaim his faith, to the praise and glory of God the Father.'
                  : 'El Señor Jesús, que hizo oír a los sordos y hablar a los mudos, te conceda, a su tiempo, escuchar su Palabra y proclamar la fe, para alabanza y gloria de Dios Padre.'
              }
              response={isEn ? 'Amen.' : 'Amén.'}
            />
          </section>

          {/* VI. CONCLUSIÓN DEL RITO Y BENDICIÓN */}
          <section id="bau-conclusion" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'VI. Conclusion of the Rite & Final Blessing' : 'VI. Conclusión del Rito y Bendición Final'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={isPlural ? 133 : 158} />
              {isEn
                ? 'Unless Baptism took place in the sanctuary, all process to the altar with the lighted candles singing a baptismal chant (e.g. «You have put on Christ, in him you have been baptized. Alleluia, alleluia.»).'
                : 'A no ser que el Bautismo haya tenido lugar en el mismo presbiterio, se va procesionalmente al altar con los cirios encendidos cantando un cántico bautismal («Los que en Cristo han sido bautizados, de Cristo se han revestido. Aleluya, aleluya.»).'}
            </p>
            <p className="rubric">
              <Num n={isPlural ? 134 : 159} />
              {isEn ? 'Standing before the altar, the celebrant introduces the Lord’s Prayer:' : 'De pie ante el altar, introduce el Padre Nuestro:'}
            </p>
            <p className="priest-voice leading-[1.72]">
              {isEn
                ? 'Dearly beloved, these children have been reborn in Baptism. They are now called the children of God, for so indeed they are. In Confirmation they will receive the fullness of God’s Spirit. In Holy Communion they will share the banquet of Christ’s sacrifice, calling God their Father in the midst of the Church. In their name, in the Spirit of our common sonship, let us pray together in the words our Lord has given us:'
                : isPlural
                  ? 'Hermanos: estos niños, nacidos de nuevo por el Bautismo, se llaman y son hijos de Dios. Un día recibirán por la Confirmación la plenitud del Espíritu Santo. Se acercarán al altar del Señor, participarán en la mesa de su sacrificio y lo invocarán como Padre en medio de su Iglesia. Ahora nosotros, en nombre de estos niños, que son ya hijos por el espíritu de adopción que todos hemos recibido, oremos juntos como Cristo nos enseñó:'
                  : `Hermanos: ${child}, nacido de nuevo por el Bautismo, se llama y es hijo de Dios. Un día recibirá por la Confirmación la plenitud del Espíritu Santo. Se acercará al altar del Señor, participará en la mesa de su sacrificio y lo invocará como Padre en medio de su Iglesia. Ahora nosotros, en nombre de este niño, que es ya hijo por el espíritu de adopción que todos hemos recibido, oremos juntos como Cristo nos enseñó:`}
            </p>
            <OurFatherBlock lang={lang} />

            <p className="rubric pt-2">
              <Num n={isPlural ? 135 : 160} />
              {isEn
                ? 'Blessing of the Mothers, Fathers, and all present:'
                : 'Bendición a la Madre (con el niño en brazos), al Padre y a todos los presentes:'}
            </p>
            <div className="space-y-3 pl-1">
              <DialogueLine
                priest={
                  isEn
                    ? 'God the Father, through his Son, the Virgin Mary’s child, has brought joy to all Christian mothers, as they see the hope of eternal life shine on their children. May he bless the mother(s) of these children. She/They now thank God for the gift of their child(ren). May they be one with them in thanking him for ever in heaven, in Christ Jesus our Lord.'
                    : isPlural
                      ? 'El Señor todopoderoso, por su Hijo, nacido de María la Virgen, bendiga a estas madres y alegre su corazón con la esperanza de la vida eterna, alumbrada hoy en sus hijos, para que del mismo modo que le agradecen el fruto de sus entrañas, perseveren con ellos en constante acción de gracias. Por Jesucristo, nuestro Señor.'
                      : 'El Señor todopoderoso, por su Hijo, nacido de María la Virgen, bendiga a esta madre y alegre su corazón con la esperanza de la vida eterna, alumbrada hoy en su hijo, para que del mismo modo que le agradece el fruto de sus entrañas, persevere con él en constante acción de gracias. Por Jesucristo, nuestro Señor.'
                }
                response={isEn ? 'Amen.' : 'Amén.'}
              />
              <DialogueLine
                priest={
                  isEn
                    ? 'God is the giver of all life, human and divine. May he bless the father(s) of these children. With their wives they will be the first teachers of their children in the ways of faith. May they be also the best of teachers, bearing witness to the faith by what they say and do, in Christ Jesus our Lord.'
                    : isPlural
                      ? 'El Señor todopoderoso, dispensador de la vida temporal y la eterna, bendiga a estos padres, para que junto con sus esposas sean los primeros que, de palabra y obra, den testimonio de la fe ante sus hijos, en Jesucristo, nuestro Señor.'
                      : 'El Señor todopoderoso, dispensador de la vida temporal y la eterna, bendiga a este padre, para que junto con su esposa sean los primeros que, de palabra y obra, den testimonio de la fe ante su hijo, en Jesucristo, nuestro Señor.'
                }
                response={isEn ? 'Amen.' : 'Amén.'}
              />
              <DialogueLine
                priest={
                  isEn
                    ? 'By God’s gift, through water and the Holy Spirit, we are reborn to everlasting life. In his goodness, may he continue to pour out his blessings upon these sons and daughters of his. May he make them always, wherever they may be, faithful members of his holy people. May he send his peace upon all who are gathered here, in Christ Jesus our Lord.'
                    : 'El Señor todopoderoso, que nos ha hecho renacer a la vida eterna por el agua y el Espíritu Santo, bendiga a estos fieles, para que, siempre y en todo lugar, sean miembros vivos de su pueblo; y conceda la abundancia de su paz a todos los aquí presentes, en Jesucristo, nuestro Señor.'
                }
                response={isEn ? 'Amen.' : 'Amén.'}
              />
              <DialogueLine
                priest={
                  isEn
                    ? 'May almighty God, the Father, and the Son, ✠ and the Holy Spirit, bless you.'
                    : 'La bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes.'
                }
                response={isEn ? 'Amen.' : 'Amén.'}
              />
            </div>
            <p className="rubric">
              {isEn
                ? 'After the blessing, all may sing a paschal hymn or the Magnificat. The custom of carrying the baptized child to an altar of the Blessed Virgin Mary may fittingly be observed.'
                : 'Después de la bendición, oportunamente todos cantan un cántico pascual o el Magníficat. Puede conservarse la costumbre de llevar al niño bautizado ante el altar de la Virgen María.'}
            </p>
          </section>
        </div>
      )}

      {/* ====================================================================
          CAPÍTULO III · BAUTISMO EN PELIGRO DE MUERTE (nn. 161–168)
         ==================================================================== */}
      {chapter === 'peligro' && (
        <div className="space-y-6">
          <MissalDivider
            symbol="✠"
            label={isEn ? 'Short Rite in Danger of Death (nn. 161–168)' : 'Ritual Abreviado en Peligro de Muerte (nn. 161–168)'}
            vigilia={vigilia}
          />
          <p className="rubric">
            <Num n={161} />
            {isEn
              ? 'With water prepared (even if not blessed), and gathered around the sick child with parents, godparents, and family if possible, the minister (priest, deacon, or layperson) begins this brief Prayer of the Faithful:'
              : 'Preparada el agua, aunque no esté bendecida, y reunidos en torno al niño enfermo los padres, padrinos y si es posible algunos familiares, el ministro (sacerdote, diácono o laico) comienza esta breve oración de los fieles:'}
          </p>
          <p className="priest-voice">
            {isEn
              ? `Brothers and sisters, let us call upon the mercy of almighty God for ${child}, who is to receive the grace of Baptism, for his/her parents and godparents, and for all the holy people of God.`
              : `Hermanos: invoquemos la misericordia de Dios todopoderoso para ${child}, que va a recibir la gracia del Bautismo, por sus padres y padrinos, y por todo el pueblo santo de Dios.`}
          </p>
          <div className="space-y-2 pl-2">
            {(isEn
              ? [
                  'That God may graciously welcome this child into his Church through Baptism. Let us pray to the Lord.',
                  'That he may adopt this child as his own through Baptism. Let us pray to the Lord.',
                  'That, buried with Christ in Baptism, this child may share in his resurrection. Let us pray to the Lord.',
                  'That he may renew the grace of Baptism in all of us. Let us pray to the Lord.',
                  'That he may keep all disciples of Christ in one faith and love. Let us pray to the Lord.',
                ]
              : [
                  'Para que Dios se digne agregar a este niño a su Iglesia por el Bautismo. Roguemos al Señor.',
                  'Para que se digne adoptarlo como hijo suyo por el Bautismo. Roguemos al Señor.',
                  'Para que, sepultado por el Bautismo en la muerte de Cristo, lo haga partícipe de su resurrección. Roguemos al Señor.',
                  'Para que se digne renovar en todos nosotros la gracia del Bautismo. Roguemos al Señor.',
                  'Para que se digne conservar siempre en una misma fe y caridad a todos los discípulos de Cristo, bautizados para formar un solo cuerpo. Roguemos al Señor.',
                ]
            ).map((p, i) => (
              <DialogueLine key={i} priest={p} response={isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'} />
            ))}
          </div>

          <p className="rubric pt-2">
            <Num n={162} />
            {isEn ? 'Concluding prayer:' : 'La oración de los fieles se concluye así:'}
          </p>
          <MissalParagraph
            text={
              isEn
                ? `God, source of life and love, Father of our Lord Jesus Christ, you reveal your loving design to these parents who fear for the life of their child, letting them know that this life reborn in Baptism will never be lost for ever. Hear our prayers: do not allow this child to remain under the power of evil, but welcome him/her into the Kingdom of your Son. Grant that ${child}, through this water made life-giving by the Spirit, may share in the mystery of Christ’s death and resurrection, become your adopted child, inherit your Kingdom, and rejoice as a member of your Church, with the Son and the Holy Spirit, for ever and ever.`
                : `Dios, fuente de vida y amor, Padre de nuestro Señor Jesucristo: tú quieres revelar tu designio de amor a estos padres que temen por la vida de su hijo, dándoles a conocer que no ha de perderse para siempre esta vida que renacerá en el Bautismo. Escucha nuestras súplicas: no permitas que este niño permanezca bajo el poder del mal, sino admítelo en el Reino de tu Hijo. Concede que este niño, a quien damos el nombre de ${child}, por esta agua vivificada por el Espíritu, participe en el misterio de la muerte y resurrección de Cristo, sea hijo de adopción, alcance tu heredad y se alegre como miembro de tu Iglesia con el Hijo y el Espíritu Santo, por los siglos de los siglos.`
            }
            className="priest-voice missal-prose"
          />
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Amen.' : 'Amén.'}
          </p>

          <p className="rubric pt-2">
            <Num n={163} />
            {isEn
              ? 'Profession of Faith (or recitation of the Apostles’ Creed, n. 164):'
              : 'Profesión de Fe (o recitación del Símbolo de los Apóstoles, n. 164):'}
          </p>
          <div className="space-y-2 pl-2">
            <DialogueLine
              priest={isEn ? 'Do you believe in God, the Father almighty, Creator of heaven and earth?' : '¿Creen en Dios, Padre todopoderoso, Creador del cielo y de la tierra?'}
              response={isEn ? 'I do.' : 'Sí, creo.'}
            />
            <DialogueLine
              priest={isEn ? 'Do you believe in Jesus Christ, his only Son, our Lord, who was born of the Virgin Mary, suffered, died, was buried, rose from the dead, and is seated at the right hand of the Father?' : '¿Creen en Jesucristo, su único Hijo, nuestro Señor, que nació de santa María Virgen, murió, fue sepultado, resucitó de entre los muertos y está sentado a la derecha del Padre?'}
              response={isEn ? 'I do.' : 'Sí, creo.'}
            />
            <DialogueLine
              priest={isEn ? 'Do you believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting?' : '¿Creen en el Espíritu Santo, en la santa Iglesia católica, en la comunión de los santos, en el perdón de los pecados, en la resurrección de los muertos y en la vida eterna?'}
              response={isEn ? 'I do.' : 'Sí, creo.'}
            />
          </div>

          <p className="rubric pt-2">
            <Num n={165} />
            {isEn ? 'Baptism:' : 'Después el ministro bautiza al niño diciendo:'}
          </p>
          <div className="py-3 pl-4 border-l-2 border-[#9E1B1B] space-y-1">
            <p className="priest-voice text-[19.5px] font-semibold">
              <RubricatedText text={isEn ? `${child}, I baptize you in the name of the Father,` : `${child}, yo te bautizo en el nombre del Padre,`} />
            </p>
            <p className="rubric text-[13px]">{isEn ? 'first pouring of water' : 'primera inmersión o infusión de agua'}</p>
            <p className="priest-voice text-[19.5px] font-semibold">{isEn ? 'and of the Son,' : 'y del Hijo,'}</p>
            <p className="rubric text-[13px]">{isEn ? 'second pouring of water' : 'segunda inmersión o infusión de agua'}</p>
            <p className="priest-voice text-[19.5px] font-semibold">{isEn ? 'and of the Holy Spirit.' : 'y del Espíritu Santo.'}</p>
            <p className="rubric text-[13px]">{isEn ? 'third pouring of water' : 'tercera inmersión o infusión de agua'}</p>
          </div>

          <p className="rubric">
            <Num n={166} />
            {isEn
              ? 'The white garment may be placed on the child («N., you have become a new creation…»), and the celebration concludes with the Lord’s Prayer (n. 167):'
              : 'Omitidos los restantes ritos, puede imponerse la vestidura blanca («N., eres ya nueva criatura y has sido revestido de Cristo…») y se concluye con el Padre Nuestro (n. 167):'}
          </p>
          <OurFatherBlock lang={lang} />

          <p className="rubric pt-2">
            <Num n={168} />
            {isEn
              ? 'In imminent danger of death (in articulo mortis), omitting all other rites, it is sufficient for any person with the right intention to pour natural water over the child’s head while saying the formula (n. 165), with one or two witnesses if possible. If a priest with faculty is present and has Chrism, he may also administer Confirmation (n. 83).'
              : 'En peligro de muerte inminente (in articulo mortis), omitidos los restantes ritos, basta que cualquier fiel derrame agua natural sobre el niño diciendo la fórmula bautismal (n. 165), con uno o dos testigos si es posible. Si el párroco o presbítero tiene facultad y Santo Crisma a mano, puede administrar también la Confirmación (n. 83).'}
          </p>
        </div>
      )}

      {/* ====================================================================
          CAPÍTULO IV · RECIBIR EN LA IGLESIA A UN NIÑO YA BAUTIZADO (nn. 169–183)
         ==================================================================== */}
      {chapter === 'ya_bautizado' && (
        <div className="space-y-6">
          <MissalDivider
            symbol="✠"
            label={isEn ? 'Rite of Bringing a Baptized Child to the Church (nn. 169–183)' : 'Recibir en la Iglesia a un Niño ya Bautizado (nn. 169–183)'}
            vigilia={vigilia}
          />
          <p className="rubric">
            <Num n={169} />
            {isEn
              ? 'At the door of the church, the celebrant greets the parents and godparents, praises their promptness in having the child baptized, and gives thanks to God that the child has recovered health. Then he asks:'
              : 'En la puerta del templo, el celebrante saluda a los padres y padrinos, alaba la prontitud con que bautizaron al niño, y da gracias a Dios porque el niño ha recobrado la salud. Luego pregunta:'}
          </p>
          <div className="space-y-2.5 pl-2">
            <DialogueLine
              priest={isEn ? 'What name have you given this child?' : '¿Qué nombre han elegido para este niño?'}
              response={child}
            />
            <DialogueLine
              priest={
                isEn
                  ? `What do you ask of God’s Church for ${child}, who has already been baptized?`
                  : `¿Qué piden a la Iglesia de Dios para ${child}, que ya ha sido bautizado?`
              }
              response={
                isEn
                  ? 'We ask that the community recognize that our child is already a member of the Church.'
                  : 'Queremos que conste ante la comunidad que nuestro hijo ya es miembro de la Iglesia.'
              }
            />
            <DialogueLine
              priest={
                isEn
                  ? 'In bringing this already baptized child to the Church, do you clearly understand your obligation to raise him/her in the faith?'
                  : 'Al traer a la Iglesia a este niño que ya ha sido bautizado, ¿saben que se obligan a educarlo en la fe, para que guardando los mandamientos de Dios ame al Señor y al prójimo? (n. 170)'
              }
              response={isEn ? 'We do.' : 'Sí, lo sabemos.'}
            />
            <DialogueLine
              priest={
                isEn
                  ? 'And you, godparents, are you ready to help the parents in this duty?'
                  : 'Y ustedes, padrinos, ¿están dispuestos a ayudar a sus padres en esa tarea? (n. 171)'
              }
              response={isEn ? 'We are.' : 'Sí, estamos dispuestos.'}
            />
          </div>

          <p className="rubric">
            <Num n={172} />
            {isEn ? 'Signation on the forehead:' : 'Signación en la frente:'}
          </p>
          <p className="priest-voice leading-[1.72]">
            <RubricatedText
              text={
                isEn
                  ? `${child}, the Church welcomes you with great joy and with your parents gives thanks and bears public witness that you have already been incorporated into the Church. In its name I trace on your forehead the sign of Christ, who gave you his life in Baptism.`
                  : `${child}, la Iglesia te recibe con gran alegría, y con tus padres da gracias y testimonia públicamente que has sido ya incorporado a la Iglesia. Yo, en su nombre, te signo con la señal de Cristo, que te ha comunicado su vida en el Bautismo y te ha hecho miembro de su Iglesia.`
              }
            />
          </p>

          <p className="rubric pt-2">
            <Num n={175} />
            {isEn
              ? 'After the Liturgy of the Word (Jn 3:1-6; Mt 28:18-20; 1 Kgs 17:17-24; 2 Kgs 4:8-37) and Homily, the proper Intercessions and Litany of Saints (n. 176) are prayed, followed by this proper prayer (n. 177):'
              : 'Tras la Liturgia de la Palabra (Jn 3, 1-6; Mt 28, 18-20; 1 Re 17, 17-24; 2 Re 4, 8-37), Homilía, Preces de acción de gracias por la salud recobrada (n. 175) y Letanía de los Santos (n. 176), el celebrante dice la oración propia (n. 177):'}
          </p>
          <MissalParagraph
            text={
              isEn
                ? `God, source of life and love, Father of our Lord Jesus Christ, you show yourself a Father in the care of parents, provident when their children are in danger, and Savior in their Baptism. The Church gives you thanks and prays for ${child}: you brought him/her out of the kingdom of darkness into your marvelous light, making him/her through Baptism your adopted child and temple of the Holy Spirit; help him/her always in the dangers of life and protect him/her by the power of Christ the Savior in the struggle to attain your Kingdom. Through Christ our Lord.`
                : `Dios, fuente de vida y amor, Padre de nuestro Señor Jesucristo: te muestras Padre en la solicitud de los padres, te manifiestas providente cuando sus hijos están en peligro y te revelas Salvador en su Bautismo. La Iglesia te da gracias y te pide por ${child}: tú que lo has llevado del reino de las tinieblas a tu luz admirable, haciéndolo por el sacramento del Bautismo hijo de adopción y templo del Espíritu Santo; ayúdalo siempre en los peligros de la vida y protégelo con la fuerza de Cristo Salvador en el combate por la conquista de tu Reino. Por Cristo, nuestro Señor.`
            }
            className="priest-voice missal-prose"
          />
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Amen.' : 'Amén.'}
          </p>

          <p className="rubric pt-2">
            <Num n={178} />
            {isEn
              ? 'Explanatory Rites (Chrismation n. 178, White Garment n. 179, Lighted Candle n. 180 — WITHOUT repeating Baptism!), followed by the Lord’s Prayer (n. 181) and the Blessing of the Mother giving thanks for restored health (n. 182):'
              : 'Ritos Explicativos: Unción con el Santo Crisma (n. 178), Vestidura Blanca (n. 179) y Entrega del Cirio (n. 180) —SIN repetir el Bautismo—; concluye con el Padre Nuestro (n. 181) y la Bendición especial (n. 182):'}
          </p>
          <DialogueLine
            priest={
              isEn
                ? 'May almighty God, through his Son born of the Virgin Mary, bless this mother and fill her heart with the hope of eternal life brought to birth in Baptism in her child, so that as she gives thanks for the fruit of her womb and the health her child has recovered, she may persevere with him/her in constant thanksgiving. Through Christ our Lord.'
                : 'El Señor todopoderoso, por su Hijo nacido de María la Virgen, bendiga a esta madre y alegre su corazón con la esperanza de la vida eterna, alumbrada por el Bautismo en su hijo, para que del mismo modo que le agradece el fruto de sus entrañas y la salud que el niño ha recobrado, persevere con él en constante acción de gracias. Por Jesucristo, nuestro Señor.'
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'And may the blessing of almighty God, the Father, and the Son, ✠ and the Holy Spirit, come down on you.'
                : 'Y la bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes.'
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
        </div>
      )}

      {/* ====================================================================
          ORIENTACIONES PASTORALES Y NORMAS LITÚRGICAS (nn. 1–108)
         ==================================================================== */}
      {chapter === 'normas' && (
        <div className="space-y-6">
          <MissalDivider
            symbol="❖"
            label={isEn ? 'Pastoral & Liturgical Norms (nn. 1–108)' : 'Orientaciones Pastorales y Normas (nn. 1–108)'}
            vigilia={vigilia}
          />
          <div className="space-y-4 priest-voice text-[17px] leading-[1.7]">
            <p>
              <strong className="text-[#9E1B1B]">{isEn ? 'Godparents (nn. 16–20):' : 'Los Padrinos (nn. 16–20):'}</strong>{' '}
              {isEn
                ? 'May be one godfather, one godmother, or both. Must have the required maturity, have received Baptism, Confirmation, and Eucharist, and be practicing Catholics free from canonical impediment.'
                : 'Cada niño puede tener padrino y madrina, o solamente padrino o madrina. Deben tener la madurez necesaria, haber recibido los tres sacramentos de iniciación cristiana (Bautismo, Confirmación y Eucaristía) y pertenecer a la Iglesia católica sin impedimento canónico.'}
            </p>
            <p>
              <strong className="text-[#9E1B1B]">{isEn ? 'Water & Font (nn. 33–40):' : 'Agua y Fuente Bautismal (nn. 33–40):'}</strong>{' '}
              {isEn
                ? 'Natural, clean water (warmed if appropriate). Outside Easter Time, water is blessed at each celebration; during Easter Time, the water blessed at the Easter Vigil is used.'
                : 'El agua debe ser natural y limpia (puede entibiarse si conviene). En Tiempo Pascual se usa el agua consagrada en la Vigilia Pascual; fuera del Tiempo Pascual se bendice en cada celebración.'}
            </p>
            <p>
              <strong className="text-[#9E1B1B]">{isEn ? 'Within Sunday Mass (nn. 79–81):' : 'Celebración dentro de la Misa Dominical (nn. 79–81):'}</strong>{' '}
              {isEn
                ? '1) Reception (nn. 109–114) takes place at the start of Mass (omitting Greeting & Penitential Act). 2) Readings of the Sunday (or Baptismal readings on weekdays); Creed is omitted (replaced by the Baptismal Profession of Faith). 3) Baptismal intercessions add intentions for the universal Church and the world. 4) After the Explanatory Rites (nn. 119–132), Mass continues with the Offertory; at the end, the Baptismal Blessing (n. 135) may be used.'
                : '1) El Rito de Acogida (nn. 109–114) se hace al inicio de la Misa, omitiendo el saludo y el acto penitencial. 2) Lecturas del domingo (en ferias pueden tomarse del Ritual); se omite el Credo, sustituido por la profesión de fe bautismal. 3) En las preces se añaden peticiones por la Iglesia universal y el mundo. 4) Terminado el rito (nn. 119–132), continúa la Misa con el Ofertorio; al final puede darse la bendición del Bautismo (n. 135).'}
            </p>
            <p>
              <strong className="text-[#9E1B1B]">{isEn ? 'During the Easter Vigil (n. 78):' : 'Celebración en la Vigilia Pascual (n. 78):'}</strong>{' '}
              {isEn
                ? 'Reception, exorcism, and anointing with Oil of Catechumens take place beforehand; Baptism follows the blessing of water in the Vigil; the assent (n. 127), candle presentation (n. 131), Ephphetha (n. 132), and concluding rites (nn. 133–135) are omitted.'
                : 'Antes de la Vigilia se hace la acogida, exorcismo y unción con el óleo de los catecúmenos; el Bautismo tiene lugar tras la bendición del agua en la Vigilia; se omiten el asentimiento (n. 127), la entrega del cirio (n. 131), el Effetá (n. 132) y los ritos conclusivos (nn. 133–135).'}
            </p>
            <p>
              <strong className="text-[#9E1B1B]">{isEn ? 'Pastoral Adaptations (n. 86):' : 'Acomodaciones Pastorales (n. 86):'}</strong>{' '}
              {isEn
                ? 'If the mother died in childbirth, adapt the welcome, intercessions, and final blessing; Chapter IV (nn. 169–183) also adapts when a child was baptized earlier due to danger, persecution, or parental disagreement.'
                : 'Si la madre falleció de parto, se adapta la monición inicial, la oración universal y la bendición final; el Capítulo IV (nn. 169–183) también se emplea cuando un niño ya fue bautizado en circunstancias especiales.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
