import React from 'react';
import { PrimeraComunionParams } from '../../types/liturgia';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { DialogueLine } from './SacramentosInlineRites';
import { RiteSummaryNav } from './BendicionalRites';

interface PrimeraComunionRitualViewProps {
  data: PrimeraComunionParams;
  lang?: 'es' | 'en';
  vigilia?: boolean;
}

/**
 * Misa Ritual de Primera Comunión (Misal Romano · Misa Votiva de la Santísima Eucaristía · CEM / USCCB).
 * Esquema canónico limpio sin cajas ni directorios de ejemplo: Acogida, Renovación Bautismal,
 * Liturgia de la Palabra, Ofrendas y Prefacio I de la Eucaristía, Rito de la Primera Comunión,
 * Oración de Acción de Gracias de los niños y Bendición Solemne.
 */
export const PrimeraComunionRitualView: React.FC<PrimeraComunionRitualViewProps> = ({
  data,
  lang = 'es',
  vigilia = false,
}) => {
  const isEn = lang === 'en';
  const parroquia =
    data.nombreParroquia.trim() ||
    (isEn ? 'St. Peter the Apostle Parish' : 'Parroquia San Pedro Apóstol');
  const celebrante = data.nombreCelebrante.trim() || (isEn ? 'the Celebrant' : 'el Celebrante');
  const cantidad = data.cantidadNinos.trim();
  const generacion = data.generacion.trim();
  const fecha = data.fecha.trim();

  return (
    <div className="space-y-9">
      <header className="text-center space-y-2 pb-4 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Roman Missal · Most Holy Eucharist' : 'Misal Romano · Misa de Primera Comunión'}
        </p>
        <h2
          className={`font-cinzel-decorative text-2xl sm:text-3xl font-bold ${
            vigilia ? 'text-[#F6EBD4]' : 'text-[#1A1A1A]'
          }`}
        >
          {isEn ? 'First Holy Communion Mass' : 'Celebración de la Primera Comunión'}
        </h2>
        <p className="rubric text-[13.5px]">
          {parroquia}
          {cantidad ? ` · ${cantidad} ${isEn ? 'children' : 'niños'}` : ''}
          {generacion ? ` · ${generacion}` : ''}
          {fecha ? ` · ${fecha}` : ''}
        </p>
      </header>

      <RiteSummaryNav
        items={[
          { id: 'pc-acogida', label: isEn ? 'I. Welcome & Collect' : 'I. Acogida y Colecta' },
          { id: 'pc-renovacion', label: isEn ? 'II. Baptismal Promises' : 'II. Promesas Bautismales' },
          { id: 'pc-eucaristia', label: isEn ? 'III. Offerings & Preface' : 'III. Ofrendas y Prefacio' },
          { id: 'pc-comunion', label: isEn ? 'IV. First Communion' : 'IV. Primera Comunión' },
          { id: 'pc-bendicion', label: isEn ? 'V. Solemn Blessing' : 'V. Bendición Solemne' },
        ]}
      />

      {/* ====================================================================
          I. RITOS INICIALES Y ORACIÓN COLECTA
         ==================================================================== */}
      <section id="pc-acogida" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Introductory Rites & Collect' : 'I. Ritos Iniciales y Oración Colecta'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? `Vestments: White (or color of the Sunday). Presider: ${celebrante}. After the entrance procession with the children, Sign of the Cross, Greeting, Penitential Act, and Gloria (if prescribed), the Priest says the Collect of the Most Holy Eucharist:`
            : `Ornamentos: Blanco (o el color del domingo correspondiente). Preside: ${celebrante}. Concluida la procesión de entrada con los niños, la Señal de la Cruz, el Saludo, el Acto Penitencial y el Gloria (cuando corresponda), el sacerdote dice la Oración Colecta de la Santísima Eucaristía:`}
        </p>
        <MissalParagraph
          text={
            isEn
              ? 'O God, who in this wonderful Sacrament have left us a memorial of your Passion, grant us, we pray, so to revere the sacred mysteries of your Body and Blood that we may always experience in ourselves the fruits of your redemption. Who live and reign with God the Father in the unity of the Holy Spirit, God, for ever and ever.'
              : 'Señor nuestro Jesucristo, que en este sacramento admirable nos dejaste el memorial de tu pasión, te pedimos nos concedas venerar de tal modo los sagrados misterios de tu Cuerpo y de tu Sangre, que experimentemos constantemente en nosotros el fruto de tu redención. Tú que vives y reinas con el Padre en la unidad del Espíritu Santo y eres Dios por los siglos de los siglos.'
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>
        <p className="rubric">
          {isEn
            ? 'Liturgy of the Word (Readings of the day, or Votive Mass of the Most Holy Eucharist: Ex 16:2-4, 12-15 · Ps 23 «The Lord is my shepherd» · 1 Cor 11:23-26 · Jn 6:51-58 «I am the living bread that came down from heaven»), followed by the Homily.'
            : 'Liturgia de la Palabra (Lecturas del domingo/día o de la Misa de la Santísima Eucaristía: Ex 16, 2-4. 12-15 · Sal 22 «El Señor es mi pastor» · 1 Cor 11, 23-26 · Jn 6, 51-58 «Yo soy el pan vivo bajado del cielo»), seguida de la Homilía.'}
        </p>
      </section>

      {/* ====================================================================
          II. RENOVACIÓN DE LAS PROMESAS BAUTISMALES Y ORACIÓN DE LOS FIELES
         ==================================================================== */}
      <section id="pc-renovacion" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={
            isEn
              ? 'II. Renewal of Baptismal Promises & Universal Prayer'
              : 'II. Renovación de las Promesas Bautismales y Preces'
          }
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'After the Homily, the children stand holding their lighted candles (lit from the Paschal Candle by their parents or godparents). The Priest addresses them:'
            : 'Después de la Homilía, los niños se ponen de pie sosteniendo sus cirios encendidos en el Cirio Pascual con ayuda de sus padres o padrinos. El sacerdote les pregunta:'}
        </p>
        <div className="space-y-2.5 pl-2">
          <DialogueLine
            priest={
              isEn
                ? 'Dear children, before receiving Jesus for the first time in Holy Communion, do you renounce sin and all evil so as to live as children of God?'
                : 'Queridos niños: antes de recibir por primera vez a Jesús en la Sagrada Comunión, ¿renuncian al pecado y a todo mal para vivir como hijos de Dios?'
            }
            response={isEn ? 'Yes, I do.' : 'Sí, renuncio.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Do you believe in God, the Father almighty, Creator of heaven and earth?'
                : '¿Creen en Dios, Padre todopoderoso, Creador del cielo y de la tierra?'
            }
            response={isEn ? 'Yes, I believe.' : 'Sí, creo.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Do you believe in Jesus Christ, his only Son, our Lord, who is truly present in the Bread and Wine of the Eucharist?'
                : '¿Creen en Jesucristo, su único Hijo, nuestro Señor, que está verdaderamente presente en el Pan y el Vino consagrados de la Eucaristía?'
            }
            response={isEn ? 'Yes, I believe.' : 'Sí, creo.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Do you believe in the Holy Spirit, the holy catholic Church, the communion of saints, and eternal life?'
                : '¿Creen en el Espíritu Santo, en la santa Iglesia católica, en la comunión de los santos y en la vida eterna?'
            }
            response={isEn ? 'Yes, I believe.' : 'Sí, creo.'}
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

        <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B] pt-2">
          {isEn ? 'Universal Prayer' : 'Oración de los Fieles'}
        </h3>
        <p className="assembly-response pl-4 font-semibold">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Lord, hear our prayer.' : 'Escúchanos, Señor.'}
        </p>
        <ol className="list-decimal pl-6 space-y-2 priest-voice text-[17.5px] leading-[1.68]">
          {(isEn
            ? [
                'For the Church, our Pope N., and our Bishop N.: that they may always lead us to the table of the Lord. Let us pray to the Lord.',
                'For these children receiving Jesus for the first time today: that they may keep a lifelong love for Sunday Mass and the Eucharist. Let us pray to the Lord.',
                'For their parents, godparents, and catechists: that the Lord may bless their faith and make their homes schools of prayer and charity. Let us pray to the Lord.',
                'For all children in the world who suffer hunger, illness, or loneliness: that they may find protection and love. Let us pray to the Lord.',
              ]
            : [
                'Por la Iglesia, por el Papa N. y nuestro Obispo N.: para que nos conduzcan siempre con alegría a la mesa del Señor. Roguemos al Señor.',
                'Por estos niños que hoy reciben por primera vez a Jesús Eucaristía: para que conserven toda su vida el amor a la Misa dominical y a la amistad con Cristo. Roguemos al Señor.',
                'Por sus padres, padrinos y catequistas: para que el Señor bendiga su fe y haga de cada hogar una escuela de oración, perdón y caridad. Roguemos al Señor.',
                'Por todos los niños del mundo que sufren hambre, enfermedad o abandono: para que encuentren pan, cuidado y ternura. Roguemos al Señor.',
              ]
          ).map((pet, i) => (
            <li key={i}>
              <RubricatedText text={pet} /> <span className="rubric not-italic font-semibold ml-1">℟.</span>
            </li>
          ))}
        </ol>
      </section>

      {/* ====================================================================
          III. LITURGIA EUCARÍSTICA Y PREFACIO DE LA SANTÍSIMA EUCARISTÍA
         ==================================================================== */}
      <section id="pc-eucaristia" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'III. Prayer over the Offerings & Preface I of the Eucharist' : 'III. Ofrendas y Prefacio I de la Eucaristía'}
          vigilia={vigilia}
        />
        <p className="rubric">
          {isEn
            ? 'After the presentation of the bread and wine and Orate, fratres, the Priest says:'
            : 'Presentados el pan y el vino y dicho el Oren, hermanos, el sacerdote dice la Oración sobre las Ofrendas:'}
        </p>
        <p className="priest-voice leading-[1.72]">
          {isEn
            ? 'Grant your Church, O Lord, we pray, the gifts of unity and peace, whose signs are to be seen in mystery in the offerings we here present. Through Christ our Lord.'
            : 'Concede benigno a tu Iglesia, Señor, los dones de la unidad y de la paz, significados místicamente en las ofrendas que te presentamos. Por Jesucristo, nuestro Señor.'}
        </p>
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>

        <p className="rubric pt-1 font-semibold">
          {isEn
            ? 'Preface I of the Most Holy Eucharist (The Sacrifice and the Sacrament of Christ):'
            : 'Prefacio I de la Santísima Eucaristía (El sacrificio y el sacramento de Cristo):'}
        </p>
        <div className="space-y-1.5 pl-2">
          <DialogueLine
            priest={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
            response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
          />
          <DialogueLine
            priest={isEn ? 'Lift up your hearts.' : 'Levantemos el corazón.'}
            response={isEn ? 'We lift them up to the Lord.' : 'Lo tenemos levantado hacia el Señor.'}
          />
          <DialogueLine
            priest={isEn ? 'Let us give thanks to the Lord our God.' : 'Demos gracias al Señor, nuestro Dios.'}
            response={isEn ? 'It is right and just.' : 'Es justo y necesario.'}
          />
        </div>
        <MissalParagraph
          text={
            isEn
              ? 'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor he is the true and eternal Priest, who instituted the pattern of an everlasting sacrifice and was the first to offer himself as the saving Victim, commanding us to make this offering as his memorial. As we eat his flesh that was sacrificed for us, we are made strong, and, as we drink his Blood that was poured out for us, we are washed clean.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:'
              : 'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nEl cual, verdadero y eterno Sacerdote, al instituir el sacrificio de la eterna alianza, se ofreció primero a sí mismo como víctima de salvación, y nos mandó que lo ofreciéramos como memorial suyo. Cuando comemos su carne, inmolada por nosotros, quedamos fortalecidos; y cuando bebemos su sangre, derramada por nosotros, quedamos limpios de nuestros pecados.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:'
          }
          className="priest-voice missal-prose whitespace-pre-line"
        />
        <p className="rubric">
          {isEn
            ? 'Followed by the Sanctus, the Eucharistic Prayer (e.g. EP II or III), the Lord’s Prayer, Sign of Peace, and Lamb of God.'
            : 'Sigue el Santo, la Plegaria Eucarística (v. gr. II o III), el Padre Nuestro, el Rito de la Paz y el Cordero de Dios.'}
        </p>
      </section>

      {/* ====================================================================
          IV. RITO DE LA PRIMERA COMUNIÓN Y ACCIÓN DE GRACIAS
         ==================================================================== */}
      <section id="pc-comunion" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'IV. First Holy Communion & Thanksgiving' : 'IV. Primera Comunión y Acción de Gracias'}
          vigilia={vigilia}
        />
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
        <p className="rubric">
          {isEn
            ? 'The children approach first (accompanied by their parents if customary) to receive the Body of Christ with reverence:'
            : 'Los niños se acercan en primer lugar (acompañados de sus padres según la costumbre) para recibir con reverencia el Cuerpo de Cristo:'}
        </p>
        <DialogueLine
          priest={isEn ? 'The Body of Christ.' : 'El Cuerpo de Cristo.'}
          response={isEn ? 'Amen.' : 'Amén.'}
        />

        <p className="rubric pt-2">
          {isEn
            ? 'After a moment of quiet thanksgiving, the children recite together:'
            : 'Tras un momento de silencio agradecido, los niños rezan juntos:'}
        </p>
        <p className="assembly-response missal-prose pl-3 border-l-2 border-[#B89758]/60">
          {isEn
            ? 'Lord Jesus, thank you for coming into my heart today for the first time. Stay always with me, with my parents, my godparents, and my whole family. Help me to love you, to pray every day, and to be a good friend to everyone. Amen.'
            : 'Señor Jesús, gracias por venir hoy por primera vez a mi corazón. Quédate siempre conmigo, con mis papás, mis padrinos y toda mi familia. Ayúdame a quererte mucho, a no faltar a Misa y a llevar tu alegría a todos. Amén.'}
        </p>

        <p className="rubric pt-1 font-semibold">
          {isEn ? 'Prayer after Communion:' : 'Oración después de la Comunión:'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? 'Grant, O Lord, we pray, that we may delight for all eternity in that share in your divine life, which is foreshadowed in the present age by our reception of your precious Body and Blood. Who live and reign for ever and ever.'
              : 'Concédenos, Señor, gozar eternamente de tu divinidad, que ya ahora pregustamos en el tiempo por la comunión de tu Cuerpo y de tu Sangre preciosos. Tú que vives y reinas por los siglos de los siglos.'
          }
          className="priest-voice missal-prose"
        />
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>
      </section>

      {/* ====================================================================
          V. BENDICIÓN SOLEMNE PARA LOS NIÑOS Y FAMILIAS
         ==================================================================== */}
      <section id="pc-bendicion" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'V. Solemn Blessing' : 'V. Bendición Solemne'}
          vigilia={vigilia}
        />
        <div className="space-y-3 pl-1">
          {(isEn
            ? [
                'May the Lord Jesus, who invited the little children to come to him and fed you today with the Bread of Life, keep your hearts always pure and joyful.',
                'May God bless your parents, godparents, and catechists, so that they may guide you by their love and witness in the Christian life.',
                'And may the blessing of almighty God, the Father, and the Son, ✠ and the Holy Spirit, come down on you and remain with you for ever.',
              ]
            : [
                'El Señor Jesús, que hoy los ha sentado a su mesa y los ha alimentado con el Pan de la Vida, guarde siempre sus corazones en la gracia y la alegría.',
                'Dios bendiga a sus padres, padrinos y catequistas para que los acompañen con amor y ejemplo en el camino de la fe.',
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
