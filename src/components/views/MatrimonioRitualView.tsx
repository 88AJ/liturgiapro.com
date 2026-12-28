import React, { useState } from 'react';
import { MatrimonioParams } from '../../types/liturgia';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { DialogueLine, OurFatherBlock } from './SacramentosInlineRites';
import { RiteSummaryNav, OrElseSeparator } from './BendicionalRites';

interface MatrimonioRitualViewProps {
  data: MatrimonioParams;
  lang?: 'es' | 'en';
  vigilia?: boolean;
}

/**
 * Ritual del Matrimonio (Ordo Celebrandi Matrimonium · 2.ª Edición Típica · CEM México / USCCB).
 * Celebración íntegra dentro y fuera de la Misa: Acogida, Colecta, Escrutinio, Consentimiento
 * (ambas formas), Anillos (3 bendiciones), Arras y Lazo (propio CEM México), Prefacio I,
 * Bendición Nupcial (3 fórmulas oficiales) y Bendición Solemne de los Esposos.
 */
export const MatrimonioRitualView: React.FC<MatrimonioRitualViewProps> = ({
  data,
  lang = 'es',
  vigilia = false,
}) => {
  const isEn = lang === 'en';
  const [mode, setMode] = useState<'en_misa' | 'fuera_misa'>('en_misa');
  const [nuptialIdx, setNuptialIdx] = useState<number>(0);

  const esposo = data.nombreEsposo.trim() || 'N.';
  const esposa = data.nombreEsposa.trim() || 'N.';
  const celebrante = data.nombreCelebrante.trim() || (isEn ? 'the Priest' : 'el Sacerdote');
  const parroquia =
    data.nombreParroquia.trim() ||
    (isEn ? 'St. Peter the Apostle Parish' : 'Parroquia San Pedro Apóstol');
  const padrinosAnillos = data.nombrePadrinosAnillos.trim();
  const padrinosArras = data.nombrePadrinosArras.trim();
  const padrinosLazo = data.nombrePadrinosLazo.trim();
  const fecha = data.fecha.trim();

  const nuptialBlessingsEs = [
    `Oh Dios, que con tu poder creaste todo de la nada y, desde el comienzo del universo, hecho el hombre a tu imagen, le diste la ayuda inseparable de la mujer, de modo que ya no fuesen dos, sino una sola carne, enseñándonos que nunca es lícito separar lo que quisiste unir en un solo principio.\n\nOh Dios, que consagraste la alianza matrimonial con tan gran misterio que simboliza en el vínculo nupcial el sacramento de Cristo y de la Iglesia. Mira con bondad a estos hijos tuyos, ${esposo} y ${esposa}, que, unidos en matrimonio, piden ser fortalecidos con tu bendición: envía sobre ellos la gracia del Espíritu Santo para que, por tu amor derramado en sus corazones, permanezcan fieles en la alianza conyugal.\n\nAbunde en tu hija ${esposa} la gracia del amor y de la paz, y sea imitadora de las santas mujeres cuya alabanza proclama la Escritura. Confíe en ella el corazón de su esposo ${esposo} y, teniéndola por compañera de igual dignidad y coheredera de la gracia de la vida, la respete y la ame siempre como Cristo amó a su Iglesia.\n\nY ahora te rogamos, Señor, que estos siervos tuyos permanezcan unidos en la fe y en los mandamientos; que, fieles el uno al otro, sean ejemplo de vida cristiana; fortalecidos por el Evangelio, den a todos buen testimonio de Cristo; y, llegando a una feliz ancianidad, alcancen el Reino de los cielos. Por Jesucristo, nuestro Señor.`,
    `Padre santo, creador del universo, que hiciste al hombre y a la mujer a tu imagen y bendijiste con abundancia la unión conyugal, te suplicamos humildemente por estos hijos tuyos, ${esposo} y ${esposa}, que hoy se unen por el sacramento del matrimonio.\n\nDescienda, Señor, sobre esta esposa y sobre este esposo tu abundante bendición, y la fuerza de tu Espíritu Santo encienda desde lo alto sus corazones, para que en la entrega mutua de su amor alegren a su familia y enriquezcan a la Iglesia.\n\nEn la alegría te alaben, Señor, y en la tristeza te busquen; en el trabajo encuentren el gozo de tu ayuda y en la necesidad sientan cercano tu consuelo; oren en la asamblea santa y sean testigos tuyos en el mundo; y después de una feliz ancianidad, rodeados de sus seres queridos, lleguen al Reino de los cielos. Por Jesucristo, nuestro Señor.`,
    `Padre santo, autor del universo, que a tu imagen creaste al hombre y a la mujer y quisiste que su unión fuera fuente de vida y escuela de amor: escucha con bondad nuestras súplicas por ${esposo} y ${esposa}, que hoy han contraído matrimonio en Cristo.\n\nHaz que el vínculo de su amor sea duradero y fiel, que su hogar esté abierto a la vida y a la hospitalidad, y que, guiados siempre por tu Espíritu, caminen juntos en la paz hasta la plenitud eterna de tu Reino. Por Jesucristo, nuestro Señor.`,
  ];

  const nuptialBlessingsEn = [
    `O God, who by your mighty power created all things out of nothing, and, when you had set in place the beginnings of the universe, formed man and woman in your own image, making the woman an inseparable helpmate to the man, that they might no longer be two, but one flesh, and taught that what you were pleased to make one must never be divided.\n\nO God, who consecrated the bond of Marriage by so great a mystery that in the wedding covenant you foreshadowed the Sacrament of Christ and his Church: look favorably on these your servants, ${esposo} and ${esposa}, who, joined in Marriage, ask to be strengthened by your blessing. Send down on them the grace of the Holy Spirit and pour your love into their hearts, that they may remain faithful in the Marriage covenant.\n\nMay the grace of love and peace abide in your daughter ${esposa}, and let her always follow the example of those holy women whose praises are sung in the Scriptures. May her husband ${esposo} entrust his heart to her, so that, acknowledging her as his equal and his joint heir to the life of grace, he may show her due honor and cherish her always with the love that Christ has for his Church.\n\nAnd now, Lord, we implore you: may these your servants hold fast to the faith and keep your commandments; made one in the flesh, may they be blameless in all they do; and with the strength that comes from the Gospel, may they bear true witness to Christ before all; and, reaching at last, together with the gracing of old age, the Kingdom of heaven. Through Christ our Lord.`,
    `Holy Father, maker of the whole world, who created man and woman in your own image and willed that their union be crowned with your blessing, we humbly beseech you for these your servants, ${esposo} and ${esposa}, who are joined today in the Sacrament of Matrimony.\n\nMay your abundant blessing, Lord, come down upon this bride and upon her companion for life, and may the power of your Holy Spirit set their hearts aflame from on high, so that, living out together the gift of Matrimony, they may adorn their family and enrich the Church.\n\nIn happiness may they praise you, O Lord, in sorrow may they seek you out; may they have the joy of your presence to assist them in their toil, and know that you are near to comfort them in their need; let them pray to you in the holy assembly and bear witness to you in the world, and after a happy old age, together with the circle of friends that surrounds them, may they come to the Kingdom of heaven. Through Christ our Lord.`,
    `Holy Father, author of the universe, who made man and woman in your own image and willed that their covenant be a wellspring of life and love: graciously hear our prayers for ${esposo} and ${esposa}, united today in Christ.\n\nGrant that their bond may be steadfast and faithful, their home open to life and hospitality, and that, guided always by your Spirit, they may walk together in peace to the fullness of your eternal Kingdom. Through Christ our Lord.`,
  ];

  return (
    <div className="space-y-9">
      <header className="text-center space-y-2 pb-4 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Order of Celebrating Matrimony · 2nd Typical Ed.' : 'Ritual del Matrimonio · 2.ª Edición Típica'}
        </p>
        <h2
          className={`font-cinzel-decorative text-2xl sm:text-3xl font-bold ${
            vigilia ? 'text-[#F6EBD4]' : 'text-[#1A1A1A]'
          }`}
        >
          <RubricatedText
            text={isEn ? `Matrimony of ${esposo} & ${esposa}` : `Matrimonio de ${esposo} y ${esposa}`}
          />
        </h2>
        <p className="rubric text-[13.5px]">
          {parroquia}
          {fecha ? ` · ${fecha}` : ''}
        </p>

        <div className="no-print flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-2 text-sm">
          {(
            [
              { id: 'en_misa', es: 'Dentro de la Misa', en: 'Within Mass' },
              { id: 'fuera_misa', es: 'Fuera de la Misa', en: 'Without Mass' },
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
          { id: 'mat-acogida', label: isEn ? 'I. Reception & Collect' : 'I. Acogida y Colecta' },
          { id: 'mat-consentimiento', label: isEn ? 'II. Questions & Consent' : 'II. Escrutinio y Consentimiento' },
          { id: 'mat-signos', label: isEn ? 'III. Rings, Arras & Lazo' : 'III. Anillos, Arras y Lazo' },
          { id: 'mat-eucaristia', label: isEn ? 'IV. Prayers & Preface' : 'IV. Preces y Prefacio' },
          { id: 'mat-bendicion', label: isEn ? 'V. Nuptial Blessing' : 'V. Bendición Nupcial' },
        ]}
      />

      {/* ====================================================================
          I. RITOS INICIALES Y COLECTA
         ==================================================================== */}
      <section id="mat-acogida" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Reception & Collect' : 'I. Rito de Acogida y Oración Colecta'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? `Vestments: White. Presider: ${celebrante}. At the door of the church (or at the altar), the Priest welcomes ${esposo} and ${esposa}, makes the Sign of the Cross, greets the assembly, and (in the Ritual Mass, omitting the Penitential Act) intones the Gloria and says the Collect:`
            : `Ornamentos: Blanco. Preside: ${celebrante}. En la puerta del templo (o junto al altar), el sacerdote acoge a ${esposo} y ${esposa}, hace la Señal de la Cruz, saluda a los presentes y (en la Misa Ritual, omitido el acto penitencial) dice el Gloria y la Oración Colecta:`}
        </p>
        <MissalParagraph
          text={
            isEn
              ? `Be attentive to our prayers, O Lord, and in your kindness uphold what you have established for the increase of the human race, so that the union you have created between ${esposo} and ${esposa} may be kept safe by your assistance. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.`
              : `Escucha, Señor, nuestras súplicas y derrama tu gracia sobre estos hijos tuyos, ${esposo} y ${esposa}, para que, al unirse ante tu altar, queden fortalecidos en el amor mutuo. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.`
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>
        <p className="rubric">
          {isEn
            ? 'Liturgy of the Word (e.g. Gen 2:18-24 · Ps 128 · 1 Cor 12:31–13:8a · Mt 19:3-6 or Jn 2:1-11), followed by the Homily.'
            : 'Liturgia de la Palabra (v. gr. Gn 2, 18-24 · Sal 127 · 1 Cor 12, 31–13, 8a · Mt 19, 3-6 o Jn 2, 1-11), seguida de la Homilía.'}
        </p>
      </section>

      {/* ====================================================================
          II. CELEBRACIÓN DEL MATRIMONIO: ESCRUTINIO Y CONSENTIMIENTO
         ==================================================================== */}
      <section id="mat-consentimiento" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'II. Celebration of Matrimony · Questions & Consent' : 'II. Celebración del Matrimonio · Escrutinio y Consentimiento'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'All stand, including the bride and groom and the witnesses. The Priest addresses the couple:'
            : 'Todos se ponen de pie, incluidos los novios y los testigos. El sacerdote les dirige estas palabras:'}
        </p>
        <p className="priest-voice leading-[1.72]">
          <RubricatedText
            text={
              isEn
                ? `Dearly beloved ${esposo} and ${esposa}, you have come together into the house of the Church so that in the presence of the Church’s minister and the community your intention to enter into Marriage may be strengthened by the Lord with a sacred seal. Therefore, I ask you to state your intentions:`
                : `Queridos ${esposo} y ${esposa}: han venido a la casa de la Iglesia para que, ante el ministro de la Iglesia y ante la comunidad, el Señor consagre con su sello su amor. Por eso, les pregunto sobre sus intenciones:`
            }
          />
        </p>

        <div className="space-y-2.5 pl-2">
          <DialogueLine
            priest={
              isEn
                ? `${esposo} and ${esposa}, have you come here to enter into Marriage without coercion, freely and wholeheartedly?`
                : `${esposo} y ${esposa}, ¿vienen a contraer Matrimonio sin ser coaccionados, libre y voluntariamente?`
            }
            response={isEn ? 'I have.' : 'Sí, venimos libremente.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Are you prepared, as you follow the path of Marriage, to love and honor each other for as long as you both shall live?'
                : '¿Están decididos a amarse y respetarse mutuamente, siguiendo el modo de vida propio del Matrimonio, durante toda la vida?'
            }
            response={isEn ? 'I am.' : 'Sí, estamos decididos.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Are you prepared to accept children lovingly from God and to bring them up according to the law of Christ and his Church?'
                : '¿Están dispuestos a recibir de Dios responsable y amorosamente los hijos, y a educarlos según la ley de Cristo y de su Iglesia?'
            }
            response={isEn ? 'I am.' : 'Sí, estamos dispuestos.'}
          />
        </div>

        <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B] pt-2">
          {isEn ? 'The Consent (Both Official Forms)' : 'El Consentimiento Matrimonial (Las 2 Formas Oficiales)'}
        </h3>
        <p className="rubric">
          {isEn
            ? 'The Priest invites them to declare their consent: «Since it is your intention to enter the covenant of Holy Matrimony, join your right hands, and declare your consent before God and his Church.»'
            : 'El sacerdote los invita a manifestar su consentimiento: «Así pues, ya que quieren contraer santo Matrimonio, unan sus manos derechas y manifiesten su consentimiento ante Dios y ante su Iglesia.»'}
        </p>

        <div className="space-y-3 pl-3 border-l-2 border-[#9E1B1B]">
          <p className="rubric font-semibold">
            {isEn ? 'Form A (Direct vows):' : '1.ª Forma (Fórmula directa):'}
          </p>
          <p className="priest-voice leading-[1.72]">
            <span className="rubric mr-1.5 not-italic">{isEn ? 'Groom:' : 'Esposo:'}</span>
            <RubricatedText
              text={
                isEn
                  ? `I, ${esposo}, take you, ${esposa}, to be my wife. I promise to be faithful to you, in good times and in bad, in sickness and in health, to love you and to honor you all the days of my life.`
                  : `Yo, ${esposo}, te recibo a ti, ${esposa}, como esposa, y me entrego a ti, y prometo serte fiel en la prosperidad y en la adversidad, en la salud y en la enfermedad, y así amarte y respetarte todos los días de mi vida.`
              }
            />
          </p>
          <p className="priest-voice leading-[1.72]">
            <span className="rubric mr-1.5 not-italic">{isEn ? 'Bride:' : 'Esposa:'}</span>
            <RubricatedText
              text={
                isEn
                  ? `I, ${esposa}, take you, ${esposo}, to be my husband. I promise to be faithful to you, in good times and in bad, in sickness and in health, to love you and to honor you all the days of my life.`
                  : `Yo, ${esposa}, te recibo a ti, ${esposo}, como esposo, y me entrego a ti, y prometo serte fiel en la prosperidad y en la adversidad, en la salud y en la enfermedad, y así amarte y respetarte todos los días de mi vida.`
              }
            />
          </p>
        </div>

        <OrElseSeparator lang={lang} />

        <div className="space-y-2 pl-2">
          <p className="rubric font-semibold">
            {isEn ? 'Form B (By questions from the Priest):' : '2.ª Forma (Por preguntas del sacerdote):'}
          </p>
          <DialogueLine
            priest={
              isEn
                ? `${esposo}, do you take ${esposa} to be your wife? Do you promise to be faithful to her in good times and in bad, in sickness and in health, to love her and to honor her all the days of your life?`
                : `${esposo}, ¿quieres recibir a ${esposa} como esposa, y prometes serle fiel en la prosperidad y en la adversidad, en la salud y en la enfermedad, y así amarla y respetarla todos los días de tu vida?`
            }
            response={isEn ? 'I do.' : 'Sí, quiero.'}
          />
          <DialogueLine
            priest={
              isEn
                ? `${esposa}, do you take ${esposo} to be your husband? Do you promise to be faithful to him in good times and in bad, in sickness and in health, to love him and to honor him all the days of your life?`
                : `${esposa}, ¿quieres recibir a ${esposo} como esposo, y prometes serle fiel en la prosperidad y en la adversidad, en la salud y en la enfermedad, y así amarlo y respetarlo todos los días de tu vida?`
            }
            response={isEn ? 'I do.' : 'Sí, quiero.'}
          />
        </div>

        <p className="rubric pt-1">
          {isEn ? 'Reception of the Consent by the Priest:' : 'Recepción del Consentimiento por el sacerdote:'}
        </p>
        <DialogueLine
          priest={
            isEn
              ? 'May the Lord in his kindness strengthen the consent you have declared before the Church, and graciously bring to fulfillment his blessing within you. What God joins together, let no one put asunder.'
              : 'El Señor confirme con su bondad este consentimiento que han manifestado ante la Iglesia, y se digne colmarlos con su bendición. Lo que Dios ha unido, que no lo separe el hombre.'
          }
          response={isEn ? 'Amen.' : 'Amén.'}
        />
      </section>

      {/* ====================================================================
          III. BENDICIÓN Y ENTREGA DE ANILLOS, ARRAS Y LAZO (CEM MÉXICO)
         ==================================================================== */}
      <section id="mat-signos" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'III. Blessing of Rings, Arras & Lazo' : 'III. Bendición de Anillos, Arras y Lazo'}
          vigilia={vigilia}
        />

        {/* Anillos */}
        <p className="rubric">
          {isEn
            ? `Blessing of the Rings${padrinosAnillos ? ` (presented by ${padrinosAnillos})` : ''}:`
            : `Bendición de los Anillos${padrinosAnillos ? ` (presentados por ${padrinosAnillos})` : ''}:`}
        </p>
        <DialogueLine
          priest={
            isEn
              ? 'Bless, ✠ O Lord, these rings which we bless in your name, so that those who wear them may remain entirely faithful to each other, abide in peace and in your will, and live always in mutual charity. Through Christ our Lord.'
              : 'Bendice, ✠ Señor, estos anillos que bendecimos en tu nombre, para que quienes los lleven guarden íntegra fidelidad el uno al otro, permanezcan en paz y en tu voluntad, y vivan siempre en el amor mutuo. Por Jesucristo, nuestro Señor.'
          }
          response={isEn ? 'Amen.' : 'Amén.'}
        />
        <OrElseSeparator lang={lang} />
        <p className="priest-voice leading-[1.72]">
          <RubricatedText
            text={
              isEn
                ? 'May the Lord bless ✠ these rings, which you give to each other as the sign of love and fidelity. — Amen.'
                : 'El Señor bendiga ✠ estos anillos que se entregan uno al otro en señal de amor y de fidelidad. — Amén.'
            }
          />
        </p>
        <div className="space-y-1.5 pl-2">
          <p className="priest-voice leading-[1.7]">
            <span className="rubric mr-1.5 not-italic">{isEn ? 'Groom:' : 'Esposo:'}</span>
            <RubricatedText
              text={
                isEn
                  ? `${esposa}, receive this ring as a sign of my love and fidelity. In the name of the Father, and of the Son, and of the Holy Spirit.`
                  : `${esposa}, recibe este anillo en señal de mi amor y fidelidad a ti. En el nombre del Padre, y del Hijo, y del Espíritu Santo.`
              }
            />
          </p>
          <p className="priest-voice leading-[1.7]">
            <span className="rubric mr-1.5 not-italic">{isEn ? 'Bride:' : 'Esposa:'}</span>
            <RubricatedText
              text={
                isEn
                  ? `${esposo}, receive this ring as a sign of my love and fidelity. In the name of the Father, and of the Son, and of the Holy Spirit.`
                  : `${esposo}, recibe este anillo en señal de mi amor y fidelidad a ti. En el nombre del Padre, y del Hijo, y del Espíritu Santo.`
              }
            />
          </p>
        </div>

        {/* Arras (Propio del Ritual de México CEM) */}
        <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B] pt-2">
          {isEn ? 'Blessing and Giving of the Arras (Coins)' : 'Bendición y Entrega de las Arras (Ritual para México)'}
        </h3>
        <p className="rubric">
          {isEn
            ? `Presented by ${padrinosArras || 'the sponsors of the arras'}. The Priest blesses the arras:`
            : `Presentadas por ${padrinosArras || 'los padrinos de arras'}. El sacerdote las bendice:`}
        </p>
        <DialogueLine
          priest={
            isEn
              ? `Bless, ✠ O Lord, these arras that ${esposo} and ${esposa} give to each other, and pour over them the abundance of your good gifts. Through Christ our Lord.`
              : `Bendice, ✠ Señor, estas arras que ${esposo} y ${esposa} se entregan, y derrama sobre ellos la abundancia de tus bienes. Por Jesucristo, nuestro Señor.`
          }
          response={isEn ? 'Amen.' : 'Amén.'}
        />
        <div className="space-y-1.5 pl-2">
          <p className="priest-voice leading-[1.7]">
            <span className="rubric mr-1.5 not-italic">{isEn ? 'Groom:' : 'Esposo:'}</span>
            <RubricatedText
              text={
                isEn
                  ? `${esposa}, receive these arras as a pledge of God’s blessing and a sign of the good gifts we will share.`
                  : `${esposa}, recibe estas arras como prenda de la bendición de Dios y signo de los bienes que vamos a compartir.`
              }
            />
          </p>
          <p className="priest-voice leading-[1.7]">
            <span className="rubric mr-1.5 not-italic">{isEn ? 'Bride:' : 'Esposa:'}</span>
            <RubricatedText
              text={
                isEn
                  ? `${esposo}, I receive them as a sign of the care we will have so that nothing may be lacking in our home.`
                  : `${esposo}, yo las recibo en señal del cuidado que ambos tendremos para que nada falte en nuestro hogar.`
              }
            />
          </p>
        </div>

        {/* Lazo (Propio CEM) */}
        <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B] pt-2">
          {isEn ? 'Placing of the Lazo (Wedding Lasso)' : 'Imposición del Lazo'}
        </h3>
        <p className="rubric">
          {isEn
            ? `${padrinosLazo ? `${padrinosLazo} place` : 'The sponsors place'} the lazo over the shoulders of ${esposo} and ${esposa} (at the conclusion of the Marriage Rite or before the Nuptial Blessing) as a sign of perpetual union in Christ.`
            : `${padrinosLazo ? `${padrinosLazo} colocan` : 'Los padrinos de lazo colocan'} el lazo sobre los hombros de ${esposo} y ${esposa} (al concluir los signos o antes de la Bendición Nupcial) en señal de su unión indisoluble en Cristo.`}
        </p>
      </section>

      {/* ====================================================================
          IV. ORACIÓN DE LOS FIELES Y PROPIOS DE LA EUCARISTÍA
         ==================================================================== */}
      <section id="mat-eucaristia" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={
            mode === 'en_misa'
              ? isEn
                ? 'IV. Universal Prayer & Proper Preface I of Matrimony'
                : 'IV. Oración de los Fieles y Prefacio I del Matrimonio'
              : isEn
                ? 'IV. Universal Prayer & Lord’s Prayer'
                : 'IV. Oración de los Fieles y Padre Nuestro'
          }
          vigilia={vigilia}
        />
        <ol className="list-decimal pl-6 space-y-2 priest-voice text-[17.5px] leading-[1.68]">
          {(isEn
            ? [
                `For ${esposo} and ${esposa}, who have united their lives in Holy Matrimony: that the Lord may guard their love in fidelity and peace. Let us pray to the Lord.`,
                'For their parents, families, and witnesses: that God may reward them for their care and guidance. Let us pray to the Lord.',
                'For all Christian families throughout the world: that every home may be a domestic church open to life and charity. Let us pray to the Lord.',
                'For the departed relatives and friends of these families: that they may rest in the eternal light of Christ. Let us pray to the Lord.',
              ]
            : [
                `Por ${esposo} y ${esposa}, que hoy han unido sus vidas en santo Matrimonio: para que el Señor custodie su amor en la fidelidad y la paz. Roguemos al Señor.`,
                'Por sus padres, familiares y padrinos: para que Dios recompense su entrega y acompañamiento. Roguemos al Señor.',
                'Por todas las familias cristianas del mundo: para que cada hogar sea una verdadera Iglesia doméstica abierta a la vida y a la caridad. Roguemos al Señor.',
                'Por los familiares difuntos de ambos esposos: para que descansen en la luz eterna de Cristo. Roguemos al Señor.',
              ]
          ).map((pet, i) => (
            <li key={i}>
              <RubricatedText text={pet} /> <span className="rubric not-italic font-semibold ml-1">℟.</span>
            </li>
          ))}
        </ol>

        {mode === 'en_misa' ? (
          <div className="space-y-3 pt-2">
            <p className="rubric font-semibold">
              {isEn ? 'Prayer over the Offerings:' : 'Oración sobre las Ofrendas:'}
            </p>
            <p className="priest-voice leading-[1.72]">
              <RubricatedText
                text={
                  isEn
                    ? `Receive, we pray, O Lord, the offering made on the occasion of this sealing of the sacred bond of Marriage between ${esposo} and ${esposa}, and, just as your goodness is its origin, may your providence guide its course. Through Christ our Lord.`
                    : `Recibe, Señor, los dones que te ofrecemos por esta alianza matrimonial de ${esposo} y ${esposa}; y ya que eres el autor de obra tan grande, dirígela siempre con tu providencia. Por Jesucristo, nuestro Señor.`
                }
              />
            </p>
            <p className="rubric font-semibold pt-1">
              {isEn
                ? 'Preface I of Matrimony (The dignity of the marriage covenant):'
                : 'Prefacio I del Matrimonio (La dignidad de la alianza nupcial):'}
            </p>
            <MissalParagraph
              text={
                isEn
                  ? 'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor you have forged the covenant of marriage as a sweet yoke of harmony and an unbreakable bond of peace, so that the chaste and fruitful love of holy Matrimony may serve to increase the children you adopt as your own. By your providence and grace, O Lord, you accomplish the wonder of this twofold design: that, while the birth of children brings beauty to the world, their rebirth in Baptism gives increase to the Church, through Christ our Lord.\n\nThrough him, with the Angels and all the Saints, we sing the hymn of your praise, as without end we acclaim:'
                  : 'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque has hecho de la alianza matrimonial un yugo suave de concordia y un vínculo indisoluble de paz, para que el amor casto y fecundo de los esposos acreciente el número de tus hijos adoptivos. Así, tu providencia y tu gracia disponen de modo admirable que la generación embellezca al mundo y la regeneración haga crecer a la Iglesia, por Cristo, Señor nuestro.\n\nPor él, con los ángeles y todos los santos, cantamos el himno de tu alabanza diciendo sin cesar:'
              }
              className="priest-voice missal-prose whitespace-pre-line"
            />
          </div>
        ) : (
          <div className="space-y-2 pt-2">
            <p className="rubric">{isEn ? 'All recite the Lord’s Prayer:' : 'Todos rezan el Padre Nuestro:'}</p>
            <OurFatherBlock lang={lang} />
          </div>
        )}
      </section>

      {/* ====================================================================
          V. BENDICIÓN NUPCIAL (3 FÓRMULAS) Y BENDICIÓN SOLEMNE FINAL
         ==================================================================== */}
      <section id="mat-bendicion" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'V. The Nuptial Blessing & Solemn Blessing' : 'V. Bendición Nupcial y Bendición Solemne'}
          vigilia={vigilia}
        />
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="rubric">
            {isEn
              ? 'After the Lord’s Prayer (omitting «Deliver us, Lord»), the Priest faces the bride and groom and, with hands extended over them, says the Nuptial Blessing:'
              : 'Después del Padre Nuestro (omitiendo «Líbranos de todos los males»), el sacerdote se vuelve hacia los esposos y, con las manos extendidas sobre ellos, pronuncia la Bendición Nupcial:'}
          </p>
          <span className="no-print rubric text-xs flex items-center gap-2">
            {['I', 'II', 'III'].map((roman, idx) => (
              <button
                key={roman}
                type="button"
                onClick={() => setNuptialIdx(idx)}
                className={`cursor-pointer ${
                  nuptialIdx === idx
                    ? 'font-bold underline decoration-[#9E1B1B]'
                    : 'opacity-65 hover:opacity-100'
                }`}
              >
                {roman}
              </button>
            ))}
          </span>
        </div>

        <MissalParagraph
          text={(isEn ? nuptialBlessingsEn : nuptialBlessingsEs)[nuptialIdx]}
          className="priest-voice missal-prose whitespace-pre-line"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>

        <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B] pt-2">
          {isEn ? 'Solemn Final Blessing of the Newlyweds' : 'Bendición Solemne Final de los Esposos'}
        </h3>
        <div className="space-y-3 pl-1">
          {(isEn
            ? [
                'May God the eternal Father keep you of one heart in love for one another, that the peace of Christ may dwell in you and abide always in your home.',
                'May you be blessed in your children, have solace in your friends and enjoy true peace with everyone.',
                'May you be witnesses in the world to God’s charity, so that the afflicted and needy who have known your kindness may one day receive you thankfully into the eternal dwelling of God.',
                'And may almighty God bless all of you, who are gathered here, the Father, and the Son, ✠ and the Holy Spirit.',
              ]
            : [
                'Dios, Padre eterno, los conserve unidos en un mismo amor, para que la paz de Cristo habite en ustedes y permanezca siempre en su hogar.',
                'Sean bendecidos en sus hijos, encuentren consuelo en sus amigos y vivan en verdadera paz con todos.',
                'Sean en el mundo testigos del amor de Dios, para que los pobres y necesitados a quienes ayuden los reciban un día con gratitud en la morada eterna de Dios.',
                'Y a todos ustedes, aquí presentes, los bendiga Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo.',
              ]
          ).map((inv, idx) => (
            <DialogueLine key={idx} priest={inv} response={isEn ? 'Amen.' : 'Amén.'} />
          ))}
        </div>
      </section>
    </div>
  );
};
