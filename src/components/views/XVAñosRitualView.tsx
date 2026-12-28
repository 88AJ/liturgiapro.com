import React, { useState } from 'react';
import { XVAñosParams } from '../../types/liturgia';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { DialogueLine, OurFatherBlock } from './SacramentosInlineRites';
import { RiteSummaryNav } from './BendicionalRites';

interface XVAñosRitualViewProps {
  data: XVAñosParams;
  lang?: 'es' | 'en';
  vigilia?: boolean;
}

/**
 * Celebración de Acción de Gracias al Cumplir Quince Años
 * (Bendicional CEM México · USCCB Order for the Blessing on the Occasion of a Fifteenth Birthday).
 * Estilo Misal Iluminado limpio, sin cajas blancas ni textos mezclados, dentro y fuera de la Misa.
 */
export const XVAñosRitualView: React.FC<XVAñosRitualViewProps> = ({
  data,
  lang = 'es',
  vigilia = false,
}) => {
  const isEn = lang === 'en';
  const [mode, setMode] = useState<'en_misa' | 'fuera_misa'>('en_misa');

  const quinceanera = data.nombreQuinceanera.trim() || 'N.';
  const padres = data.nombrePadres.trim();
  const padrinos = data.nombrePadrinosBibliaRosario.trim() || data.nombrePadrinos?.trim() || '';
  const celebrante = data.nombreCelebrante.trim() || (isEn ? 'the Priest' : 'el Sacerdote');
  const parroquia =
    data.nombreParroquia.trim() ||
    (isEn ? 'St. Peter the Apostle Parish' : 'Parroquia San Pedro Apóstol');
  const fecha = data.fecha.trim();

  return (
    <div className="space-y-9">
      <header className="text-center space-y-2 pb-4 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Book of Blessings · Quinceañera Celebration' : 'Bendicional CEM · Acción de Gracias por XV Años'}
        </p>
        <h2
          className={`font-cinzel-decorative text-2xl sm:text-3xl font-bold ${
            vigilia ? 'text-[#F6EBD4]' : 'text-[#1A1A1A]'
          }`}
        >
          <RubricatedText
            text={isEn ? `Thanksgiving of ${quinceanera}` : `Acción de Gracias de ${quinceanera}`}
          />
        </h2>
        <p className="rubric text-[13.5px]">
          {parroquia}
          {padres ? ` · ${isEn ? 'Parents' : 'Padres'}: ${padres}` : ''}
          {fecha ? ` · ${fecha}` : ''}
        </p>

        <div className="no-print flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-2 text-sm">
          {(
            [
              { id: 'en_misa', es: 'Dentro de la Misa', en: 'Within Mass' },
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
          { id: 'xv-acogida', label: isEn ? 'I. Welcome & Collect' : 'I. Acogida y Colecta' },
          { id: 'xv-compromiso', label: isEn ? 'II. Renewal & Thanksgiving' : 'II. Compromiso Bautismal' },
          { id: 'xv-signos', label: isEn ? 'III. Blessing of Signs' : 'III. Bendición de Signos' },
          { id: 'xv-maria', label: isEn ? 'IV. Act of Consecration' : 'IV. Consagración a María' },
          { id: 'xv-bendicion', label: isEn ? 'V. Solemn Blessing' : 'V. Bendición Solemne' },
        ]}
      />

      {/* ====================================================================
          I. RITO DE ACOGIDA Y ORACIÓN COLECTA
         ==================================================================== */}
      <section id="xv-acogida" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Reception & Opening Prayer' : 'I. Rito de Acogida y Oración Colecta'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? `Presider: ${celebrante}. At the entrance of the church, the Priest greets ${quinceanera}, her parents${padres ? ` (${padres})` : ''}, and her godparents. After the Sign of the Cross, Greeting, and Penitential Act, he says the Collect:`
            : `Preside: ${celebrante}. En la entrada del templo, el sacerdote acoge a ${quinceanera}, a sus padres${padres ? ` (${padres})` : ''} y a sus padrinos. Hechos la Señal de la Cruz, el Saludo y el Acto Penitencial, dice la Oración Colecta:`}
        </p>
        <MissalParagraph
          text={
            isEn
              ? `O God, from whom every good gift comes, look kindly upon your daughter ${quinceanera}, who today gives you thanks for the gift of fifteen years of life; grant that, always faithful to her Baptism, she may grow in wisdom, grace, and love before you and before her neighbor. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.`
              : `Dios todopoderoso, fuente de toda vida y de todo bien, mira con bondad a tu hija ${quinceanera}, que hoy acude a tu altar para darte gracias por sus quince años de vida; concédele permanecer siempre fiel a su Bautismo y crecer en sabiduría, gracia y caridad delante de ti y de sus hermanos. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.`
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>
        <p className="rubric">
          {isEn
            ? 'Liturgy of the Word (e.g. Prov 31 or 1 Sam 3 · Ps 139 «I praise you, for I am wonderfully made» · 1 Cor 13:1-13 · Lk 1:39-56 The Visitation & Magnificat), followed by the Homily.'
            : 'Liturgia de la Palabra (v. gr. Prov 31 o 1 Sam 3 · Sal 138 «Te doy gracias, Señor, porque me has formado maravillosamente» · 1 Cor 13, 1-13 · Lc 1, 39-56 La Visitación y el Magníficat), seguida de la Homilía.'}
        </p>
      </section>

      {/* ====================================================================
          II. RENOVACIÓN DE COMPROMISOS BAUTISMALES Y ORACIÓN DE LA JOVEN
         ==================================================================== */}
      <section id="xv-compromiso" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'II. Renewal of Baptismal Commitment' : 'II. Renovación de Compromisos Bautismales'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? `After the Homily, ${quinceanera} stands before the altar and renews her baptismal commitment:`
            : `Después de la Homilía, ${quinceanera} se pone de pie ante el altar y renueva sus promesas bautismales:`}
        </p>
        <div className="space-y-2 pl-2">
          <DialogueLine
            priest={
              isEn
                ? `${quinceanera}, do you renounce sin and all that leads away from the love of God, so as to live in the freedom of the children of God?`
                : `${quinceanera}, ¿renuncias al pecado y a todo lo que te aparte del amor de Dios, para vivir en la libertad de los hijos de Dios?`
            }
            response={isEn ? 'I do.' : 'Sí, renuncio.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Do you believe in God the Father almighty, in Jesus Christ his Son our Savior, and in the Holy Spirit, Lord and giver of life?'
                : '¿Crees en Dios Padre todopoderoso, en Jesucristo su Hijo nuestro Salvador, y en el Espíritu Santo, Señor y dador de vida?'
            }
            response={isEn ? 'I do.' : 'Sí, creo.'}
          />
        </div>

        <p className="rubric pt-1">
          {isEn ? `Prayer of Thanksgiving recited by ${quinceanera}:` : `Oración de Acción de Gracias rezada por ${quinceanera}:`}
        </p>
        <p className="assembly-response missal-prose pl-3 border-l-2 border-[#B89758]/60">
          {isEn
            ? 'Heavenly Father, I thank you for the gift of life, for creating me in your image and likeness, and for calling me to be your daughter in Baptism. Thank you for sending your Son Jesus to save me and your Holy Spirit to guide me. To all that is past, I say: Thank you! To all that is to come, I say: Yes! Strengthen me with your grace to love and serve my family and my community every day of my life. Amen.'
            : 'Padre celestial, te doy gracias por el don de la vida, por haberme creado a tu imagen y semejanza y por haberme hecho hija tuya en el Bautismo. Gracias por mi familia, mis padres, mis padrinos y todas las personas que me aman. A todo lo vivido hasta hoy te digo: ¡Gracias! A todo lo que vendrá te digo: ¡Sí! Fortaléceme con tu gracia para vivir mi juventud en la fe, la alegría y el servicio a los demás. Amén.'}
        </p>
      </section>

      {/* ====================================================================
          III. BENDICIÓN Y ENTREGA DE SIGNOS RELIGIOSOS
         ==================================================================== */}
      <section id="xv-signos" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'III. Blessing of Religious Articles' : 'III. Bendición y Entrega de Signos Religiosos'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? `If customary, ${padrinos || 'the parents or sponsors'} present the Bible, Rosary, and Medal or Cross. The Priest blesses them:`
            : `Según la costumbre, ${padrinos || 'los padres o padrinos'} presentan la Biblia, el Rosario y la Medalla o Cruz. El sacerdote los bendice:`}
        </p>
        <DialogueLine
          priest={
            isEn
              ? `Bless, ✠ O Lord, these signs of faith (this Bible, this Rosary, and this Medal/Cross) that ${quinceanera} receives today: may your Word be a lamp for her feet, may the Rosary unite her to the Virgin Mary, and may the Cross of Christ always protect her life. Through Christ our Lord.`
              : `Bendice, ✠ Señor, estos signos de fe (esta Biblia, este Rosario y esta Medalla/Cruz) que hoy recibe tu hija ${quinceanera}: que tu Palabra sea lámpara para sus pasos, que el Rosario la una siempre a la Virgen María y que la Cruz de Cristo proteja todos los días de su vida. Por Jesucristo, nuestro Señor.`
          }
          response={isEn ? 'Amen.' : 'Amén.'}
        />

        <p className="rubric pt-1">
          {isEn ? 'Universal Prayer (for the Church, for the young woman, for her parents and youth):' : 'Oración de los Fieles (por la Iglesia, por la joven, por sus padres, padrinos y jóvenes):'}
        </p>
        <ol className="list-decimal pl-6 space-y-2 priest-voice text-[17.5px] leading-[1.68]">
          {(isEn
            ? [
                `For ${quinceanera}, celebrating fifteen years of life: that she may walk always in the joy of the Gospel. Let us pray to the Lord.`,
                'For her parents, godparents, and family: that the Lord may bless their love and unity. Let us pray to the Lord.',
                'For all young people in our parish and throughout the world: that they may discover Christ as their true friend and hope. Let us pray to the Lord.',
              ]
            : [
                `Por ${quinceanera}, que hoy da gracias por sus quince años: para que camine siempre en la alegría del Evangelio. Roguemos al Señor.`,
                'Por sus padres, padrinos y toda su familia: para que el Señor bendiga su cariño, salud y unidad. Roguemos al Señor.',
                'Por todos los jóvenes de nuestra parroquia y del mundo: para que descubran en Cristo un amigo fiel y un camino de esperanza. Roguemos al Señor.',
              ]
          ).map((pet, i) => (
            <li key={i}>
              <RubricatedText text={pet} /> <span className="rubric not-italic font-semibold ml-1">℟.</span>
            </li>
          ))}
        </ol>

        {mode === 'fuera_misa' && (
          <div className="space-y-2 pt-2">
            <p className="rubric">{isEn ? 'All stand and pray the Lord’s Prayer:' : 'Todos de pie rezan el Padre Nuestro:'}</p>
            <OurFatherBlock lang={lang} />
          </div>
        )}
      </section>

      {/* ====================================================================
          IV. CONSAGRACIÓN Y OFRENDA A LA SANTÍSIMA VIRGEN MARÍA
         ==================================================================== */}
      <section id="xv-maria" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'IV. Consecration to the Blessed Virgin Mary' : 'IV. Consagración a la Santísima Virgen María'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? `After Communion (or before the final blessing if outside Mass), ${quinceanera} places a bouquet of flowers before the image of the Blessed Virgin Mary and prays:`
            : `Después de la Comunión (o antes de la bendición final si es fuera de Misa), ${quinceanera} ofrece un ramo de flores ante la imagen de la Santísima Virgen María y reza:`}
        </p>
        <p className="assembly-response missal-prose pl-3 border-l-2 border-[#B89758]/60">
          {isEn
            ? 'Oh Mary, my Mother, on this day when I give thanks to God for my fifteen years of life, I place my youth, my dreams, and my family into your maternal hands. Teach me to say «yes» to God with a generous and pure heart, just as you did, and guide me always to your Son, Jesus Christ. Amen.'
            : 'Oh María, Madre mía y Madre nuestra: en este día en que doy gracias a Dios por mis quince años, pongo en tus manos maternales mi juventud, mis sueños y a toda mi familia. Enséñame a decir «sí» a Dios con un corazón limpio y generoso como el tuyo, y llévame siempre de la mano hacia tu Hijo Jesucristo. Amén.'}
        </p>
      </section>

      {/* ====================================================================
          V. BENDICIÓN SOLEMNE
         ==================================================================== */}
      <section id="xv-bendicion" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'V. Solemn Blessing' : 'V. Bendición Solemne'}
          vigilia={vigilia}
        />
        <div className="space-y-3 pl-1">
          {(isEn
            ? [
                `May God our Father, who gave ${quinceanera} the gift of life, watch over her with tender love and fill her heart with wisdom and peace.`,
                'May Christ our Lord walk beside her and her family in every joy and every trial, making her a radiant witness of his Gospel.',
                'And may the blessing of almighty God, the Father, and the Son, ✠ and the Holy Spirit, come down on you and remain with you for ever.',
              ]
            : [
                `Dios, nuestro Padre, que concedió a ${quinceanera} el don de la vida, la proteja con su amor y llene su corazón de sabiduría y alegría.`,
                'Cristo, nuestro Señor, camine siempre junto a ella y a su familia en cada etapa de su vida y la haga testigo luminoso de su Evangelio.',
                'Y la bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes y permanezca para siempre.',
              ]
          ).map((inv, idx) => (
            <DialogueLine key={idx} priest={inv} response={isEn ? 'Amen.' : 'Amén.'} />
          ))}
        </div>
      </section>
    </div>
  );
};
