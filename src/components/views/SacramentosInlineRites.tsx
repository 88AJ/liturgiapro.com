import React from 'react';
import { BautismoParams, ExequiasParams } from '../../types/liturgia';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';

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
  tipoMinisterio: 'diaconado' | 'presbiterado' | 'ministros';
  nombreObispo: string;
  nombreParroquia: string;
}

interface CommonProps {
  lang: 'es' | 'en';
  vigilia: boolean;
}

const DialogueLine: React.FC<{ priest: string; response: string }> = ({ priest, response }) => (
  <div className="space-y-1">
    <p className="priest-voice">
      <span className="rubric mr-1.5 not-italic">℣.</span>
      <RubricatedText text={priest} />
    </p>
    <p className="assembly-response pl-4">
      <span className="rubric mr-1.5 not-italic">℟.</span>
      <RubricatedText text={response} />
    </p>
  </div>
);

/* ============================================================================
   1. RITUAL DE BAUTISMO DE NIÑOS (7 etapas canónicas completas · ES / EN)
   ============================================================================ */
export const BautismoRiteBody: React.FC<{ data: BautismoParams } & CommonProps> = ({
  data,
  lang,
  vigilia,
}) => {
  const child = data.nombreBebe.trim() || 'N.';
  const parents = data.nombrePadres.trim() || (lang === 'en' ? 'the parents' : 'los padres');
  const godparents = data.nombrePadrinos.trim() || (lang === 'en' ? 'the godparents' : 'los padrinos');
  const parish = data.nombreParroquia.trim() || (lang === 'en' ? 'the Parish' : 'la Parroquia');
  const celebrant = data.nombreCelebrante.trim() || (lang === 'en' ? 'Celebrant' : 'el Celebrante');
  const isEn = lang === 'en';

  return (
    <div className="space-y-8">
      <header className="text-center space-y-2 pb-5 border-b border-[#B89758]/40">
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

      {/* I. Rito de Acogida */}
      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Reception of the Child' : 'I. Rito de Acogida'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'At the entrance of the church, the celebrant greets the parents, godparents, and family, and asks:'
            : 'En la puerta del templo, el celebrante saluda a los padres, padrinos y familiares, y les pregunta:'}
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
        <p className="rubric text-[14.5px] pt-1">
          {isEn
            ? `Addressing the parents (${parents}) and godparents (${godparents}), the celebrant reminds them of their mission to raise the child in the faith. Then he traces the Sign of the Cross on the child’s forehead:`
            : `Dirigiéndose a los padres (${parents}) y padrinos (${godparents}), el celebrante les recuerda el compromiso de educar al niño(a) en la fe. Después traza la señal de la cruz en la frente:`}
        </p>
        <MissalParagraph
          text={
            isEn
              ? `${child}, the Church of God receives you with great joy. In her name I sign you with the Sign of the Cross ✠ of Christ our Savior; then, after me, your parents and godparents will do the same.`
              : `${child}, la Iglesia de Dios te recibe con gran alegría. En su nombre yo te signo con la señal de la cruz ✠ de Cristo nuestro Salvador, y después de mí tus padres y padrinos harán lo mismo.`
          }
          className="priest-voice missal-prose"
        />
      </section>

      {/* II. Liturgia de la Palabra y Letanía */}
      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'II. Liturgy of the Word & Intercessions' : 'II. Liturgia de la Palabra y Preces'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'Suggested Gospel passages: Mt 28:18–20 (Baptize all nations), Mk 10:13–16 (Let the children come to me), or Jn 3:1–6 (Born of water and Spirit). After a brief homily, the assembly prays:'
            : 'Lecturas evangélicas sugeridas: Mt 28, 18-20 (Bautícenlos en el nombre del Padre), Mc 10, 13-16 (Dejen que los niños vengan a mí) o Jn 3, 1-6 (Nacer del agua y del Espíritu). Tras una breve homilía, se elevan las preces y la Letanía de los Santos:'}
        </p>
        <div className="space-y-2 pl-1">
          <DialogueLine
            priest={
              isEn
                ? `Give ${child} new life in abundance through Baptism. Let us pray to the Lord.`
                : `Para que concedas a ${child} la vida nueva por el agua y el Espíritu Santo. Roguemos al Señor.`
            }
            response={isEn ? 'Lord, we ask you, hear our prayer.' : 'Te rogamos, óyenos.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Strengthen these parents and godparents as living examples of faith. Let us pray to the Lord.'
                : 'Para que fortalezcas a estos padres y padrinos como testigos vivos de la fe. Roguemos al Señor.'
            }
            response={isEn ? 'Lord, we ask you, hear our prayer.' : 'Te rogamos, óyenos.'}
          />
          <DialogueLine
            priest={isEn ? 'Holy Mary, Mother of God — Saint Joseph — Saint John the Baptist — Saints Peter and Paul — All holy men and women:' : 'Santa María, Madre de Dios — San José — San Juan Bautista — Santos Pedro y Pablo — Todos los santos y santas de Dios:'}
            response={isEn ? 'Pray for us.' : 'Rueguen por nosotros.'}
          />
        </div>
      </section>

      {/* III. Exorcismo y Unción Prebautismal */}
      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'III. Prayer of Exorcism & Anointing' : 'III. Exorcismo y Unción Prebautismal'}
          vigilia={vigilia}
        />
        <MissalParagraph
          text={
            isEn
              ? `Almighty ever-living God, who sent your Son into the world to drive out the power of evil and bring us into the kingdom of light: we humbly pray for ${child}; free this child from original sin, make him (her) a temple of your glory, and send your Holy Spirit to dwell within.`
              : `Dios todopoderoso y eterno, que enviaste a tu Hijo al mundo para librarnos del poder del mal y trasladarnos al reino de tu luz: te pedimos humildemente por ${child}; líbralo(a) del pecado original, hazlo(a) templo de tu gloria y envía sobre él (ella) tu Espíritu Santo.`
          }
          className="priest-voice missal-prose"
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'The celebrant anoints the child on the breast with the Oil of Catechumens:'
            : 'El celebrante unge el pecho del niño(a) con el Óleo de los Catecúmenos:'}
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

      {/* IV. Bendición del Agua, Renuncias y Profesión de Fe */}
      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'IV. Blessing of Water & Profession of Faith' : 'IV. Bendición del Agua y Profesión de Fe'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'At the baptismal font, the celebrant invokes God over the water (touching the water with his right hand) so that by the power of the Holy Spirit it may become a fountain of rebirth.'
            : 'Junto a la pila bautismal, el celebrante bendice el agua tocándola con la mano derecha, pidiendo que el Espíritu Santo la fecunde como fuente de renacimiento.'}
        </p>
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'Then the celebrant invites the parents and godparents to renew their baptismal promises:'
            : 'Luego interroga a los padres y padrinos sobre las renuncias y la fe de la Iglesia:'}
        </p>
        <div className="space-y-2.5 pl-1">
          <DialogueLine
            priest={isEn ? 'Do you renounce sin, so as to live in the freedom of the children of God?' : '¿Renuncian al pecado, para vivir en la libertad de los hijos de Dios?'}
            response={isEn ? 'I do.' : 'Sí, renuncio.'}
          />
          <DialogueLine
            priest={isEn ? 'Do you renounce the lure of evil, and Satan, the author and prince of sin?' : '¿Renuncian a todas las seducciones del mal y a Satanás, padre y autor del pecado?'}
            response={isEn ? 'I do.' : 'Sí, renuncio.'}
          />
          <DialogueLine
            priest={isEn ? 'Do you believe in God, the Father almighty, Creator of heaven and earth?' : '¿Creen en Dios, Padre todopoderoso, Creador del cielo y de la tierra?'}
            response={isEn ? 'I do.' : 'Sí, creo.'}
          />
          <DialogueLine
            priest={isEn ? 'Do you believe in Jesus Christ, his only Son, our Lord, who was born of the Virgin Mary, suffered death and was buried, rose again from the dead, and is seated at the right hand of the Father?' : '¿Creen en Jesucristo, su único Hijo, nuestro Señor, que nació de santa María Virgen, murió, fue sepultado, resucitó de entre los muertos y está sentado a la derecha del Padre?'}
            response={isEn ? 'I do.' : 'Sí, creo.'}
          />
          <DialogueLine
            priest={isEn ? 'Do you believe in the Holy Spirit, the holy Catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting?' : '¿Creen en el Espíritu Santo, en la santa Iglesia católica, en la comunión de los santos, en el perdón de los pecados, en la resurrección de los muertos y en la vida eterna?'}
            response={isEn ? 'I do.' : 'Sí, creo.'}
          />
        </div>
      </section>

      {/* V. Rito del Bautismo */}
      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'V. Baptism' : 'V. Bautismo'}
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
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'The celebrant pours water over the child’s head three times, pronouncing the sacramental form:'
            : 'El celebrante derrama el agua tres veces sobre la cabeza del niño(a) pronunciando la fórmula sacramental:'}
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

      {/* VI. Ritos Explicativos */}
      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'VI. Explanatory Rites (Chrism, Garment, Candle, Ephphatha)' : 'VI. Ritos Explicativos (Crisma, Vestidura, Cirio y Effetá)'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? '1. Anointing with Sacred Chrism on the crown of the head:'
            : '1. Unción con el Santo Crisma en la coronilla:'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? 'Almighty God, the Father of our Lord Jesus Christ, has freed you from sin and given you new birth by water and the Holy Spirit. He now anoints you with the Chrism of salvation, so that you may remain always a member of Christ, Priest, Prophet, and King, unto eternal life.'
              : 'Dios todopoderoso, Padre de nuestro Señor Jesucristo, que te ha librado del pecado y te ha dado nueva vida por el agua y el Espíritu Santo, te unge ahora con el Crisma de la salvación, para que permanezcas siempre como miembro de Cristo, sacerdote, profeta y rey, para la vida eterna.'
          }
          className="priest-voice missal-prose"
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? '2. Clothing with the White Garment & 3. Lighting of the Baptismal Candle from the Paschal Candle:'
            : '2. Imposición de la Vestidura Blanca y 3. Entrega del Cirio encendido del Cirio Pascual:'}
        </p>
        <p className="priest-voice">
          <RubricatedText
            text={
              isEn
                ? `${child}, you have become a new creation and have clothed yourself in Christ. Receive the light of Christ. Parents and godparents, this light is entrusted to you to be kept burning brightly.`
                : `${child}, eres ya nueva creatura y te has revestido de Cristo. Reciban la luz de Cristo: a ustedes, padres y padrinos, se les confía el cuidado de mantener siempre encendida esta luz de la fe.`
            }
          />
        </p>
        <p className="rubric text-[14.5px]">
          {isEn
            ? '4. Optional Ephphatha Rite (touching the ears and mouth):'
            : '4. Rito del Effetá (tocando los oídos y la boca, opcional):'}
        </p>
        <DialogueLine
          priest={
            isEn
              ? 'May the Lord Jesus, who made the deaf to hear and the mute to speak, grant that you may soon receive his word with your ears and profess the faith with your lips.'
              : 'El Señor Jesús, que hizo oír a los sordos y hablar a los mudos, te conceda, a su tiempo, escuchar su Palabra y profesar la fe para alabanza y gloria de Dios Padre.'
          }
          response={isEn ? 'Amen.' : 'Amén.'}
        />
      </section>

      {/* VII. Padre Nuestro y Triple Bendición Final */}
      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'VII. Lord’s Prayer & Solemn Final Blessing' : 'VII. Padre Nuestro y Triple Bendición Final'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'Standing around the altar, all recite the Our Father together. Then the celebrant imparts the three-fold blessing over the mother, the father, and the whole assembly:'
            : 'De pie en torno al altar, todos rezan juntos el Padre Nuestro. Enseguida el celebrante imparte la bendición especial a la madre, al padre y a todos los presentes:'}
        </p>
        <div className="space-y-2.5 pl-1">
          <DialogueLine
            priest={
              isEn
                ? 'May God, who through his Son born of the Virgin Mary brings joy to Christian mothers, bless this mother in gratitude for the gift of her child.'
                : 'El Señor todopoderoso, que por su Hijo nacido de María llena de alegría a las madres cristianas, bendiga a la madre de este niño(a) y la acompañe siempre con su gracia.'
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'May the Lord bless the father of this child, that together with his wife he may be the first witness of the faith by word and example.'
                : 'El Señor bendiga también al padre de este niño(a), para que, junto con su esposa, sea el primer testigo de la fe con su palabra y su ejemplo.'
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
    </div>
  );
};

/* ============================================================================
   2. RITUAL DE EXEQUIAS CRISTIANAS (5 etapas completas · ES / EN)
   ============================================================================ */
export const ExequiasRiteBody: React.FC<{ data: ExequiasParams } & CommonProps> = ({
  data,
  lang,
  vigilia,
}) => {
  const deceased = data.nombreDifunto.trim() || 'N.';
  const family = data.nombreFamiliares.trim() || (lang === 'en' ? 'the bereaved family' : 'sus familiares');
  const parish = data.nombreParroquia.trim() || (lang === 'en' ? 'the Parish' : 'la Parroquia');
  const isEn = lang === 'en';

  return (
    <div className="space-y-8">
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

      {/* I. Acogida del Cuerpo y Aspersión */}
      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Reception of the Body & Sprinkling' : 'I. Acogida del Cuerpo y Aspersión'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'At the entrance of the church, the celebrant greets the mourners, sprinkles the coffin or urn with holy water in remembrance of Baptism, and may place a white pall or Christian symbol (Cross / Gospel) upon it:'
            : 'En la entrada del templo, el sacerdote saluda a los deudos, rocía el féretro o urna con agua bendita recordando el Bautismo, y coloca sobre él los signos cristianos (Cruz o Evangelio):'}
        </p>
        <DialogueLine
          priest={
            isEn
              ? '✠ In the name of the Father, and of the Son, and of the Holy Spirit.'
              : '✠ En el nombre del Padre, y del Hijo, y del Espíritu Santo.'
          }
          response={isEn ? 'Amen.' : 'Amén.'}
        />
        <MissalParagraph
          text={
            isEn
              ? `In the waters of Baptism, ${deceased} died with Christ and rose with him to new life. May he (she) now share with him eternal glory in the kingdom of heaven.`
              : `En las aguas del Bautismo, ${deceased} murió con Cristo y resucitó con él a una vida nueva. Que ahora comparta con él la gloria eterna en el reino de los cielos.`
          }
          className="priest-voice missal-prose"
        />
      </section>

      {/* II. Liturgia de la Palabra y Preces */}
      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'II. Liturgy of the Word & Intercessions' : 'II. Liturgia de la Palabra y Preces'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'Suggested readings: Wis 3:1–9 · Ps 23 (The Lord is my shepherd) · Rom 6:3–9 · Jn 11:17–27 or Jn 14:1–6. After the Homily, the community lifts up intercessions:'
            : 'Lecturas sugeridas: Sab 3, 1-9 · Salmo 22 (El Señor es mi pastor) · Rom 6, 3-9 · Jn 11, 17-27 ó Jn 14, 1-6. Tras la homilía, se elevan las súplicas por el difunto y su familia:'}
        </p>
        <div className="space-y-2.5 pl-1">
          <DialogueLine
            priest={
              isEn
                ? `In Baptism ${deceased} received the light of Christ: scatter the darkness now and lead him (her) over the waters of death. Let us pray to the Lord.`
                : `Para que nuestro hermano(a) ${deceased}, que recibió en el Bautismo la semilla de la vida eterna, sea admitido(a) en la compañía de los santos. Roguemos al Señor.`
            }
            response={isEn ? 'Lord, hear our prayer.' : 'Te rogamos, Señor.'}
          />
          <DialogueLine
            priest={
              isEn
                ? `Console ${family} in their sorrow, and strengthen their hope in the Resurrection. Let us pray to the Lord.`
                : `Para que el Señor consuele a ${family} en su dolor y fortalezca su esperanza en la resurrección. Roguemos al Señor.`
            }
            response={isEn ? 'Lord, hear our prayer.' : 'Te rogamos, Señor.'}
          />
        </div>
      </section>

      {/* III. Último Adiós y Encomendación */}
      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'III. Final Commendation & Farewell' : 'III. Último Adiós y Encomendación'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'After the Prayer after Communion, the celebrant stands beside the coffin facing the assembly and invites all to silent prayer:'
            : 'Terminada la Oración después de la Comunión, el sacerdote se acerca al féretro y dirige la invitación al silencio y la oración:'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? `Before we go our separate ways, let us take leave of our brother (sister) ${deceased}. May our farewell express our affection, ease our sadness, and strengthen our hope that we shall meet again in the joy of God’s kingdom.`
              : `Antes de despedirnos de nuestro hermano(a) ${deceased}, cumplamos con el piadoso deber de orar por él (ella). Que este último adiós exprese nuestro afecto, alivie nuestra tristeza y avive nuestra esperanza en la vida eterna.`
          }
          className="priest-voice missal-prose"
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'Silence is observed. Then the celebrant sprinkles the coffin with holy water and incenses it while the Song of Farewell is sung or recited:'
            : 'Se guarda un momento de silencio. El sacerdote rocía el féretro con agua bendita y lo inciensa mientras se canta o recita el Responsorio:'}
        </p>
        <div className="space-y-2.5 pl-1">
          <DialogueLine
            priest={
              isEn
                ? 'Saints of God, come to his (her) aid! Hasten to meet him (her), angels of the Lord!'
                : 'Santos de Dios, salgan a su encuentro; vengan a su encuentro, ángeles del Señor.'
            }
            response={
              isEn
                ? 'Receive his (her) soul and present him (her) to God the Most High.'
                : 'Reciban su alma y preséntenla ante el Altísimo.'
            }
          />
          <DialogueLine
            priest={
              isEn
                ? 'May Christ, who called you, take you to himself; may angels lead you to the bosom of Abraham.'
                : 'Cristo que te llamó te reciba en su reino, y los ángeles te conduzcan al seno de Abraham.'
            }
            response={
              isEn
                ? 'Receive his (her) soul and present him (her) to God the Most High.'
                : 'Reciban su alma y preséntenla ante el Altísimo.'
            }
          />
          <DialogueLine
            priest={isEn ? 'Eternal rest grant unto him (her), O Lord.' : 'Dale, Señor, el descanso eterno.'}
            response={isEn ? 'And let perpetual light shine upon him (her).' : 'Y brille para él (ella) la luz perpetua.'}
          />
        </div>
        <p className="rubric text-[14.5px] pt-1">
          {isEn ? 'Prayer of Commendation (with hands extended):' : 'Oración de Encomendación (con las manos extendidas):'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? `Into your hands, Father of mercies, we commend our brother (sister) ${deceased} in the sure and certain hope that, together with all who have died in Christ, he (she) will rise with him on the last day. Through Christ our Lord.`
              : `En tus manos, Padre de misericordia, encomendamos el alma de nuestro hermano(a) ${deceased}, con la firme esperanza de que resucitará con Cristo en el último día, como todos los que murieron en él. Por Jesucristo, nuestro Señor.`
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
        <section className="space-y-4">
          <MissalDivider
            symbol="❖"
            label={isEn ? 'IV. Rite of Committal (Cemetery / Columbarium)' : 'IV. Rito de Sepultura / Depósito de Urna'}
            vigilia={vigilia}
          />
          <p className="rubric text-[14.5px]">
            {isEn
              ? 'At the grave or columbarium, the celebrant blesses the resting place and commits the body to the earth in the hope of the Resurrection:'
              : 'Ante el sepulcro o nicho, el celebrante bendice el lugar de descanso y encomienda el cuerpo a la tierra en la esperanza de la resurrección:'}
          </p>
          <DialogueLine
            priest={
              isEn
                ? `Lord Jesus Christ, by your three days in the tomb you hallowed the graves of all who believe in you. Bless ✠ this resting place and grant that ${deceased} may sleep here in peace until you awaken him (her) to glory.`
                : `Señor Jesucristo, que al permanecer tres días en el sepulcro santificaste la sepultura de todos los creyentes: bendice ✠ este lugar de descanso y concede a ${deceased} dormir en paz hasta el día de la resurrección.`
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
          <DialogueLine
            priest={isEn ? 'May he (she) rest in peace.' : 'Descanse en paz.'}
            response={isEn ? 'Amen.' : 'Amén.'}
          />
        </section>
      )}
    </div>
  );
};

/* ============================================================================
   3. UNCIÓN DE LOS ENFERMOS Y VIÁTICO (6 etapas completas · ES / EN)
   ============================================================================ */
export const UncionRiteBody: React.FC<{ data: UncionParams } & CommonProps> = ({
  data,
  lang,
  vigilia,
}) => {
  const sick = data.nombreEnfermo.trim() || 'N.';
  const parish = data.nombreParroquia.trim() || (lang === 'en' ? 'Pastoral Care of the Sick' : 'Pastoral de los Enfermos');
  const isEn = lang === 'en';

  return (
    <div className="space-y-8">
      <header className="text-center space-y-2 pb-5 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Anointing of the Sick & Viaticum' : 'Ritual de la Unción de los Enfermos y Viático'}
        </p>
        <h2 className="font-cinzel-decorative text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
          <RubricatedText
            text={isEn ? `Anointing & Comfort for ${sick}` : `Santa Unción por la salud de ${sick}`}
          />
        </h2>
        <p className="text-xs font-sans text-[#6E6357]">{parish}</p>
      </header>

      {/* I. Saludo y Aspersión */}
      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Greeting & Sprinkling with Holy Water' : 'I. Saludo Inicial y Aspersión'}
          vigilia={vigilia}
        />
        <DialogueLine
          priest={isEn ? 'Peace be to this house and to all who dwell in it.' : 'La paz del Señor esté en esta casa y en todos los que habitan en ella.'}
          response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'The priest may sprinkle the sick person and the room with holy water, recalling Baptism, and then invites all to the Penitential Act (or hears the sick person’s confession privately).'
            : 'El sacerdote puede rociar con agua bendita al enfermo y la habitación recordando el Bautismo; luego invita al Acto Penitencial (o escucha en privado la confesión del enfermo).'}
        </p>
      </section>

      {/* II. Palabra de Dios y Letanía */}
      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'II. Word of God & Litany' : 'II. Palabra de Dios y Letanía'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'Short reading (Jas 5:14–15): “Is anyone among you sick? He should summon the presbyters of the church, and they should pray over him and anoint him with oil in the name of the Lord, and the prayer of faith will save the sick person.”'
            : 'Lectura breve (Sant 5, 14-15): «¿Está enfermo alguno de ustedes? Llame a los presbíteros de la Iglesia, para que oren por él y lo unjan con aceite en el nombre del Señor; la oración hecha con fe salvará al enfermo y el Señor lo aliviará».'}
        </p>
        <div className="space-y-2 pl-1">
          <DialogueLine
            priest={
              isEn
                ? `Look with kindness on our brother (sister) ${sick} and restore his (her) strength of body and soul.`
                : `Mira con bondad a nuestro hermano(a) ${sick} y devuélvele la fortaleza del alma y del cuerpo.`
            }
            response={isEn ? 'Lord, have mercy.' : 'Te rogamos, Señor.'}
          />
          <DialogueLine
            priest={
              isEn
                ? 'Sustain those who care for the sick with patience, tenderness, and faith.'
                : 'Sostén con paciencia, ternura y fe a quienes cuidan de nuestros enfermos.'
            }
            response={isEn ? 'Lord, have mercy.' : 'Te rogamos, Señor.'}
          />
        </div>
      </section>

      {/* III. Imposición de Manos y Acción de Gracias sobre el Óleo */}
      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'III. Laying on of Hands & Prayer over the Oil' : 'III. Imposición de Manos y Oración sobre el Óleo'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'In silence, the priest lays his hands on the head of the sick person. Then he says the Prayer of Thanksgiving over the blessed Oil of the Sick:'
            : 'En silencio, el sacerdote impone las manos sobre la cabeza del enfermo. Enseguida recita la acción de gracias sobre el Óleo bendecido:'}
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
      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'IV. Sacred Anointing' : 'IV. Sagrada Unción'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'The priest anoints the forehead with the Oil of the Sick:'
            : 'El sacerdote unge con el Óleo de los Enfermos la frente diciendo:'}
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

        <p className="rubric text-[14.5px] pt-1">
          {isEn
            ? 'Then he anoints the palms of the hands saying:'
            : 'Después unge las palmas de las manos diciendo:'}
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
      <section className="space-y-4">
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

        {data.incluyeViatico && (
          <div className="pl-3.5 border-l-2 border-[#B89758] space-y-2 py-1">
            <p className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
              {isEn ? 'Communion as Viaticum' : 'Sagrada Comunión como Viático'}
            </p>
            <p className="rubric text-[14px]">
              {isEn
                ? 'After the Our Father, the priest shows the consecrated Host and gives Holy Communion:'
                : 'Después del Padre Nuestro, el sacerdote presenta la Hostia consagrada y da la Comunión:'}
            </p>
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
    </div>
  );
};

/* ============================================================================
   4. RECONCILIACIÓN INDIVIDUAL (5 etapas completas · ES / EN)
   ============================================================================ */
export const ReconciliacionRiteBody: React.FC<{ data: ReconciliacionParams } & CommonProps> = ({
  data,
  lang,
  vigilia,
}) => {
  const isEn = lang === 'en';
  const parish = data.nombreParroquia.trim() || (lang === 'en' ? 'Order of Penance' : 'Ordo Paenitentiae');

  return (
    <div className="space-y-8">
      <header className="text-center space-y-2 pb-5 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Order of Penance · Individual Confession' : 'Ordo Paenitentiae · Reconciliación Individual'}
        </p>
        <h2 className="font-cinzel-decorative text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
          {isEn ? 'Rite for Reconciliation of Individual Penitents' : 'Ritual para la Reconciliación de un Solo Penitente'}
        </h2>
        <p className="text-xs font-sans text-[#6E6357]">{parish}</p>
      </header>

      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Reception & Sign of the Cross' : 'I. Acogida y Señal de la Cruz'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'The priest welcomes the penitent with fraternal charity. Together they make the Sign of the Cross:'
            : 'El confesor acoge al penitente con caridad fraterna y ambos se santiguan:'}
        </p>
        <DialogueLine
          priest={isEn ? '✠ In the name of the Father, and of the Son, and of the Holy Spirit.' : '✠ En el nombre del Padre, y del Hijo, y del Espíritu Santo.'}
          response={isEn ? 'Amen.' : 'Amén.'}
        />
        <p className="priest-voice">
          {isEn
            ? 'May the Lord be in your heart and help you to confess your sins with true sorrow and trust in his mercy.'
            : 'Que el Señor esté en tu corazón, para que confieses con humildad y confianza tus pecados.'}
        </p>
      </section>

      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'II. Confession, Counsel & Act of Contrition' : 'II. Confesión, Consejo y Acto de Contrición'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'The penitent confesses his or her sins. The confessor offers brief pastoral counsel, assigns an appropriate penance, and invites the penitent to express sorrow (Act of Contrition):'
            : 'El penitente confiesa sus pecados. El sacerdote ofrece un breve consejo pastoral, impone una penitencia saludable e invita al penitente a manifestar su arrepentimiento:'}
        </p>
        <p className="font-serif italic text-[18px] text-[#2D2926] pl-3.5 border-l-2 border-[#B89758]">
          {isEn
            ? '“My God, I am sorry for my sins with all my heart. In choosing to do wrong and failing to do good, I have sinned against you whom I should love above all things. I firmly intend, with your help, to do penance, to sin no more, and to avoid whatever leads me to sin. Amen.”'
            : '«Señor mío Jesucristo, Dios y Hombre verdadero, me pesa de todo corazón haber pecado contra ti; propongo firmemente, con la ayuda de tu gracia, enmendarme y evitar las ocasiones de pecar. Amén.»'}
        </p>
      </section>

      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'III. Formula of Absolution' : 'III. Fórmula de Absolución'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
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
          label={isEn ? 'IV. Praise & Dismissal' : 'IV. Alabanza y Despedida'}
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
    </div>
  );
};

/* ============================================================================
   5. ORDEN SAGRADO Y ENVÍO DE MINISTROS (5 etapas completas · ES / EN)
   ============================================================================ */
export const OrdenRiteBody: React.FC<{ data: OrdenParams } & CommonProps> = ({
  data,
  lang,
  vigilia,
}) => {
  const isEn = lang === 'en';
  const candidate = data.nombreCandidato.trim() || 'N.';
  const bishop = data.nombreObispo.trim() || (isEn ? 'the Bishop' : 'el Obispo');
  const parish = data.nombreParroquia.trim() || (isEn ? 'Pontificale Romanum' : 'Pontifical Romano');

  return (
    <div className="space-y-8">
      <header className="text-center space-y-2 pb-5 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠ {isEn ? 'Roman Pontifical · Ordination & Ministries' : 'Pontifical Romano · Orden Sagrado y Ministerios'}
        </p>
        <h2 className="font-cinzel-decorative text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
          <RubricatedText
            text={
              data.tipoMinisterio === 'ministros'
                ? isEn
                  ? `Commissioning of Ministers · ${candidate}`
                  : `Envío de Ministros Extraordinarios · ${candidate}`
                : isEn
                  ? `Rite of Ordination · ${candidate}`
                  : `Liturgia de Ordenación · ${candidate}`
            }
          />
        </h2>
        <p className="text-xs font-sans text-[#6E6357]">
          {parish} · {bishop}
        </p>
      </header>

      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. Calling & Election of the Candidate' : 'I. Llamado y Elección del Candidato'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'After the Gospel, the candidate is called by name and steps forward:'
            : 'Después del Evangelio, el candidato es llamado por su nombre y responde:'}
        </p>
        <DialogueLine
          priest={isEn ? `Let ${candidate} come forward.` : `Acérquese ${candidate}.`}
          response={isEn ? 'Present.' : 'Presente.'}
        />
        <DialogueLine
          priest={
            isEn
              ? 'Relying on the help of the Lord God and our Savior Jesus Christ, we choose this our brother for the Order / Ministry of service.'
              : 'Con el auxilio de Dios y de Jesucristo, nuestro Salvador, elegimos a este hermano nuestro para el servicio del Altar y del Pueblo de Dios.'
          }
          response={isEn ? 'Thanks be to God.' : 'Demos gracias a Dios.'}
        />
      </section>

      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'II. Promise of Fidelity & Obedience' : 'II. Promesa de Fidelidad y Obediencia'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'After the homily, the elect stands before the celebrant and declares his willingness to serve faithfully:'
            : 'Después de la homilía, el elegido se presenta ante el celebrante y manifiesta su disposición de servicio. Poniendo sus manos entre las del Obispo:'}
        </p>
        <DialogueLine
          priest={
            isEn
              ? 'Do you promise respect and obedience to me and my successors?'
              : '¿Prometes respeto y obediencia a mí y a mis sucesores?'
          }
          response={isEn ? 'I do.' : 'Prometo.'}
        />
        <p className="priest-voice">
          {isEn
            ? 'May God who has begun the good work in you bring it to fulfillment.'
            : 'Dios, que comenzó en ti la obra buena, él mismo la lleve a término.'}
        </p>
      </section>

      <section className="space-y-4">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'III. Litany, Laying on of Hands & Prayer' : 'III. Letanía, Imposición de Manos y Oración'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'The assembly kneels for the Litany of the Saints. Then the Bishop lays hands on the elect in silence and proclaims the Prayer of Ordination (or Blessing of Ministers), invoking the outpouring of the Holy Spirit.'
            : 'La asamblea se arrodilla para la Letanía de los Santos. Enseguida el Obispo impone las manos en silencio sobre la cabeza del elegido y proclama la Plegaria de Ordenación (o Bendición del Ministerio), invocando la efusión del Espíritu Santo.'}
        </p>
      </section>

      <section className="space-y-4">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'IV. Explanatory Rites & Kiss of Peace' : 'IV. Ritos Explicativos y Abrazo de Paz'}
          vigilia={vigilia}
        />
        <p className="rubric text-[14.5px]">
          {isEn
            ? 'Investiture with stole and chasuble (or dalmatic), anointing of hands (for priests), presentation of the Paten and Chalice, and Fraternal Kiss of Peace:'
            : 'Imposición de las vestiduras litúrgicas, unción de las manos (en el presbiterado), entrega de la Patena y el Cáliz, y abrazo de paz:'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? 'Receive the oblation of the holy people, to be offered to God. Understand what you do, imitate what you celebrate, and conform your life to the mystery of the Lord’s Cross.'
              : 'Recibe la ofrenda del pueblo santo para presentarla a Dios. Considera lo que realizas, imita lo que conmemoras y conforma tu vida con el misterio de la cruz del Señor.'
          }
          className="priest-voice missal-prose"
        />
      </section>
    </div>
  );
};
