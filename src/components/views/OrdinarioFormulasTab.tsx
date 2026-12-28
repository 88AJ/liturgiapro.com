import React, { useState } from 'react';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { DialogueLine } from './SacramentosInlineRites';
import { RiteSummaryNav, OrElseSeparator } from './BendicionalRites';

interface OrdinarioSubProps {
  lang: 'es' | 'en';
}

/* ============================================================================
   TAB 2: ORACIONES SECRETAS DEL SACERDOTE, ASPERSIÓN Y FÓRMULAS «O BIEN:»
   (Inspirado en la maquetación numerada del Misal Español de liturgiapapal.org)
   ============================================================================ */
export const OrdinarioFormulasSecretasTab: React.FC<OrdinarioSubProps> = ({ lang }) => {
  const isEn = lang === 'en';

  return (
    <div className="space-y-9">
      <RiteSummaryNav
        items={[
          { id: 'ord-saludo', label: isEn ? 'Greetings' : 'Saludos' },
          { id: 'ord-aspersion', label: isEn ? 'Sprinkling' : 'Aspersión' },
          { id: 'ord-penitencial', label: isEn ? 'Penitential (3 Forms)' : 'Penitencial (3 Formas)' },
          { id: 'ord-secretas', label: isEn ? 'Priest’s Quiet Prayers' : 'Oraciones Secretas' },
          { id: 'ord-padrenuestro', label: isEn ? 'Our Father Intros' : 'Intro Padre Nuestro' },
          { id: 'ord-despedida', label: isEn ? 'Dismissals' : 'Despedidas' },
        ]}
      />

      {/* 1. FÓRMULAS DE SALUDO INICIAL (N. 2 DEL MISAL) */}
      <section id="ord-saludo" className="space-y-3.5 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'No. 2 · Formulas of Greeting' : 'N. 2 · Fórmulas del Saludo Inicial'}
        />
        <p className="rubric">
          {isEn
            ? 'Extending his hands, the Priest greets the people with one of the following formulas:'
            : 'El sacerdote, extendiendo las manos, saluda al pueblo con una de las fórmulas siguientes:'}
        </p>
        <p className="priest-voice">
          {isEn
            ? 'The grace of our Lord Jesus Christ, and the love of God, and the communion of the Holy Spirit be with you all.'
            : 'La gracia de nuestro Señor Jesucristo, el amor del Padre y la comunión del Espíritu Santo estén con todos ustedes.'}
        </p>
        <OrElseSeparator lang={lang} />
        <p className="priest-voice">
          {isEn
            ? 'Grace to you and peace from God our Father and the Lord Jesus Christ.'
            : 'La gracia y la paz de Dios, nuestro Padre, y de Jesucristo, el Señor, estén con todos ustedes.'}
        </p>
        <OrElseSeparator lang={lang} />
        <p className="priest-voice">{isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}</p>
        <p className="rubric">
          {isEn ? 'A Bishop, instead of the above, says:' : 'El Obispo, en vez de las fórmulas anteriores, dice:'}
        </p>
        <p className="priest-voice">{isEn ? 'Peace be with you.' : 'La paz esté con ustedes.'}</p>
        <p className="assembly-response pl-4">
          <span className="rubric mr-1.5 not-italic">℟.</span>
          {isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
        </p>
      </section>

      {/* 2. RITO DE BENDICIÓN Y ASPERSIÓN DEL AGUA EN DOMINGO */}
      <section id="ord-aspersion" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'Rite for the Blessing and Sprinkling of Water (Sundays)' : 'Rito de Bendición y Aspersión del Agua en Domingo'}
        />
        <p className="rubric">
          {isEn
            ? 'On Sundays, especially in Easter Time, the Blessing and Sprinkling of Water may take the place of the Penitential Act:'
            : 'Los domingos, especialmente en el Tiempo Pascual, puede hacerse la bendición y aspersión del agua en memoria del Bautismo, en lugar del Acto Penitencial:'}
        </p>
        <MissalParagraph
          text={
            isEn
              ? 'Dear brothers and sisters, let us humbly beseech the Lord our God to bless ✠ this water he has created, which will be sprinkled on us as a memorial of our Baptism. May he help us by his grace to remain faithful to the Spirit we have received.'
              : 'Queridos hermanos: pidamos humildemente a Dios, nuestro Señor, que bendiga ✠ esta agua, creatura suya, con la que vamos a ser rociados en memoria de nuestro Bautismo; y que él mismo nos renueve interiormente para que permanezcamos fieles al Espíritu que hemos recibido.'
          }
          className="priest-voice missal-prose"
        />
        <p className="rubric">
          {isEn
            ? 'After a brief silence, the Priest blesses the water with hands joined, sprinkles himself, the ministers, and the people while an antiphon is sung (Outside Easter: Asperges me / In Easter: Vidi aquam), and concludes:'
            : 'Tras un breve silencio, bendice el agua, se rocía a sí mismo, a los ministros y al pueblo mientras se canta una antífona bautismal, y concluye:'}
        </p>
        <DialogueLine
          priest={
            isEn
              ? 'May almighty God cleanse us of our sins, and through the celebration of this Eucharist make us worthy to share at the table of his Kingdom.'
              : 'Que Dios todopoderoso nos purifique del pecado y, por la celebración de esta Eucaristía, nos haga dignos de participar del banquete de su Reino.'
          }
          response={isEn ? 'Amen.' : 'Amén.'}
        />
      </section>

      {/* 3. ACTO PENITENCIAL — LAS 3 FORMAS OFICIALES */}
      <section id="ord-penitencial" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'No. 4 · Penitential Act (All 3 Forms)' : 'N. 4 · Acto Penitencial (Las 3 Formas)'}
        />
        <p className="rubric">{isEn ? 'Form 1 · Confiteor (I confess to almighty God...)' : '1ª Forma · Yo confieso ante Dios todopoderoso...'}</p>
        <p className="priest-voice text-[17.5px]">
          {isEn
            ? 'Followed by Kyrie eleison / Lord, have mercy.'
            : 'Seguido del Señor, ten piedad (Kyrie).'}
        </p>
        <OrElseSeparator lang={lang} />
        <p className="rubric">{isEn ? 'Form 2 · Short Scriptural Dialogue:' : '2ª Forma · Diálogo Breve Bíblico:'}</p>
        <div className="space-y-2 pl-1">
          <DialogueLine
            priest={isEn ? 'Have mercy on us, O Lord.' : 'Señor, ten misericordia de nosotros.'}
            response={isEn ? 'For we have sinned against you.' : 'Porque hemos pecado contra ti.'}
          />
          <DialogueLine
            priest={isEn ? 'Show us, O Lord, your mercy.' : 'Muéstranos, Señor, tu misericordia.'}
            response={isEn ? 'And grant us your salvation.' : 'Y danos tu salvación.'}
          />
        </div>
        <OrElseSeparator lang={lang} />
        <p className="rubric">{isEn ? 'Form 3 · Three Tropes (Kyrie integrated):' : '3ª Forma · Tres Invocaciones con Tropos (integra el Kyrie):'}</p>
        <div className="space-y-2 pl-1">
          <DialogueLine
            priest={isEn ? 'You were sent to heal the contrite of heart: Lord, have mercy.' : 'Tú que has sido enviado a sanar los corazones afligidos: Señor, ten piedad.'}
            response={isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
          />
          <DialogueLine
            priest={isEn ? 'You came to call sinners: Christ, have mercy.' : 'Tú que has venido a llamar a los pecadores: Cristo, ten piedad.'}
            response={isEn ? 'Christ, have mercy.' : 'Cristo, ten piedad.'}
          />
          <DialogueLine
            priest={isEn ? 'You are seated at the right hand of the Father to intercede for us: Lord, have mercy.' : 'Tú que estás sentado a la derecha del Padre para interceder por nosotros: Señor, ten piedad.'}
            response={isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
          />
        </div>
      </section>

      {/* 4. ORACIONES SECRETAS DEL SACERDOTE (EN VOZ BAJA) */}
      <section id="ord-secretas" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'Priest’s Quiet Prayers at the Altar (Submissa Voce)' : 'Oraciones Secretas del Sacerdote (En Voz Baja)'}
        />

        <div className="space-y-4">
          <div className="space-y-1">
            <p className="rubric">
              {isEn ? 'At the mingling of water and wine (quietly):' : 'Al echar una gota de agua en el cáliz (en secreto):'}
            </p>
            <p className="priest-voice">
              {isEn
                ? 'By the mystery of this water and wine may we come to share in the divinity of Christ who humbled himself to share in our humanity.'
                : 'Por el misterio de esta agua y este vino, haz que compartamos la divinidad de quien se ha dignado participar de nuestra humanidad.'}
            </p>
          </div>

          <div className="space-y-1">
            <p className="rubric">
              {isEn ? 'Bowing profoundly after offering the chalice (quietly):' : 'Inclinado profundamente después de ofrecer el cáliz (en secreto):'}
            </p>
            <p className="priest-voice">
              {isEn
                ? 'With humble spirit and contrite heart may we be accepted by you, O Lord, and may our sacrifice in your sight this day be pleasing to you, Lord God.'
                : 'Acepta, Señor, nuestro corazón contrito y nuestro espíritu humilde; que éste sea hoy nuestro sacrificio y que sea agradable en tu presencia, Señor, Dios nuestro.'}
            </p>
          </div>

          <div className="space-y-1">
            <p className="rubric">
              {isEn ? 'At the washing of hands (Lavabo, quietly):' : 'Al lavarse las manos a un lado del altar (Lavabo, en secreto):'}
            </p>
            <p className="priest-voice">
              {isEn
                ? 'Wash me, O Lord, from my iniquity and cleanse me from my sin.'
                : 'Lava del todo mi delito, Señor, y limpia mi pecado.'}
            </p>
          </div>

          <div className="space-y-1">
            <p className="rubric">
              {isEn ? 'At the Fraction of the Bread (commingling, quietly):' : 'Al dejar caer una partícula de la Hostia en el cáliz (en secreto):'}
            </p>
            <p className="priest-voice">
              {isEn
                ? 'May this mingling of the Body and Blood of our Lord Jesus Christ bring eternal life to us who receive it.'
                : 'El Cuerpo y la Sangre de nuestro Señor Jesucristo, unidos en este cáliz, sean para nosotros alimento de vida eterna.'}
            </p>
          </div>

          <div className="space-y-2">
            <p className="rubric">
              {isEn ? 'Private preparation before Communion (one of two formulas, quietly):' : 'Preparación privada antes de comulgar (una de las dos fórmulas, en secreto):'}
            </p>
            <p className="priest-voice">
              {isEn
                ? 'Lord Jesus Christ, Son of the living God, who, by the will of the Father and the work of the Holy Spirit, through your Death gave life to the world, free me by this, your most holy Body and Blood, from all my sins and from every evil; keep me always faithful to your commandments, and never let me be parted from you.'
                : 'Señor Jesucristo, Hijo de Dios vivo, que por voluntad del Padre, cooperando el Espíritu Santo, diste con tu muerte la vida al mundo, líbrame, por la recepción de tu Cuerpo y de tu Sangre, de todas mis culpas y de todo mal. Concédeme cumplir siempre tus mandamientos y jamás permitas que me separe de ti.'}
            </p>
            <OrElseSeparator lang={lang} />
            <p className="priest-voice">
              {isEn
                ? 'May the receiving of your Body and Blood, Lord Jesus Christ, not bring me to judgment and condemnation, but through your loving mercy be for me protection in mind and body and a healing remedy.'
                : 'Señor Jesucristo, la comunión de tu Cuerpo y de tu Sangre no sea para mí un motivo de juicio y condenación, sino que, por tu piedad, me aproveche para defensa de alma y cuerpo y como remedio saludable.'}
            </p>
          </div>

          <div className="space-y-1">
            <p className="rubric">
              {isEn ? 'While purifying the sacred vessels (quietly):' : 'Al purificar la patena y el cáliz (en secreto):'}
            </p>
            <p className="priest-voice">
              {isEn
                ? 'What has passed our lips as food, O Lord, may we possess in purity of heart, that what has been given to us in time may be our healing for eternity.'
                : 'Haz, Señor, que recibamos con un corazón limpio el alimento que acabamos de tomar, y que el don que nos haces en esta vida nos aproveche para la eterna.'}
            </p>
          </div>
        </div>
      </section>

      {/* 5. LAS 4 INTRODUCCIONES AL PADRE NUESTRO (N. 124 DEL MISAL) */}
      <section id="ord-padrenuestro" className="space-y-3.5 scroll-mt-24">
        <MissalDivider
          symbol="❖"
          label={isEn ? 'No. 124 · Introductions to the Lord’s Prayer' : 'N. 124 · 4 Introducciones al Padre Nuestro'}
        />
        <p className="priest-voice">
          {isEn
            ? 'At the Savior’s command and formed by divine teaching, we dare to say:'
            : 'Fieles a la recomendación del Salvador y siguiendo su divina enseñanza, nos atrevemos a decir:'}
        </p>
        <OrElseSeparator lang={lang} />
        <p className="priest-voice">
          {isEn
            ? 'Filled with joy as children of God, let us pray with confidence in the words Christ taught us:'
            : 'Llenos de alegría por ser hijos de Dios, digamos confiadamente la oración que Cristo nos enseñó:'}
        </p>
        <OrElseSeparator lang={lang} />
        <p className="priest-voice">
          {isEn
            ? 'The love of God has been poured into our hearts through the Holy Spirit who has been given to us; let us pray in faith and hope:'
            : 'El amor de Dios ha sido derramado en nuestros corazones con el Espíritu Santo que se nos ha dado; digamos con fe y esperanza:'}
        </p>
        <OrElseSeparator lang={lang} />
        <p className="priest-voice">
          {isEn
            ? 'Before sharing in the banquet of the Eucharist, sign of reconciliation and bond of fraternal unity, let us pray together as the Lord taught us:'
            : 'Antes de participar en el banquete de la Eucaristía, signo de reconciliación y vínculo de unión fraterna, oremos juntos como el Señor nos ha enseñado:'}
        </p>
      </section>

      {/* 6. LAS 4 FÓRMULAS DE DESPEDIDA */}
      <section id="ord-despedida" className="space-y-3.5 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'Four Formulas of Dismissal' : 'Las 4 Fórmulas Oficiales de Despedida'}
        />
        <div className="space-y-2.5 pl-1">
          {(isEn
            ? [
                'Go forth, the Mass is ended.',
                'Go and announce the Gospel of the Lord.',
                'Go in peace, glorifying the Lord by your life.',
                'Go in peace.',
              ]
            : [
                'Pueden ir en paz.',
                'La alegría del Señor sea nuestra fuerza. Pueden ir en paz.',
                'Glorifiquen al Señor con su vida. Pueden ir en paz.',
                'Anuncien a todos la alegría del Señor resucitado. Pueden ir en paz.',
              ]
          ).map((formula, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <OrElseSeparator lang={lang} />}
              <DialogueLine priest={formula} response={isEn ? 'Thanks be to God.' : 'Demos gracias a Dios.'} />
            </React.Fragment>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   TAB 3: CATÁLOGO AMPLIADO DE PREFACIOS OFICIALES (ES / EN)
   ============================================================================ */
interface PrefaceEntry {
  id: string;
  labelEs: string;
  labelEn: string;
  titleEs: string;
  titleEn: string;
  textEs: string;
  textEn: string;
}

const PREFACES_CATALOG: PrefaceEntry[] = [
  {
    id: 'navidad1',
    labelEs: 'Navidad I',
    labelEn: 'Nativity I',
    titleEs: 'Prefacio I de Navidad · Cristo, luz verdadera',
    titleEn: 'Preface I of the Nativity of the Lord · Christ the Light',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque gracias al misterio de la Palabra hecha carne, la luz de tu gloria brilló ante nuestros ojos con nuevo resplandor, para que, conociendo a Dios visiblemente, por él seamos llevados al amor de lo invisible.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor in the mystery of the Word made flesh a new light of your glory has shone upon the eyes of our mind, so that, as we recognize in him God made visible, we may be caught up through him in love of things invisible.\n\nAnd so, with Angels and Archangels, with Thrones and Dominions, and with all the hosts and Powers of heaven, we sing the hymn of your glory, as without end we acclaim:',
  },
  {
    id: 'epifania',
    labelEs: 'Epifanía',
    labelEn: 'Epiphany',
    titleEs: 'Prefacio de la Epifanía · Cristo, luz de las naciones',
    titleEn: 'Preface of the Epiphany · Christ the Light of the Nations',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque hoy has revelado en Cristo el misterio de nuestra salvación, para iluminar con su luz a todos los pueblos; pues al manifestarse él en nuestra carne mortal, nos has restaurado con la gloria nueva de su inmortalidad.\n\nPor eso, con los ángeles y los arcángeles... cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor today you have revealed the mystery of our salvation in Christ as a light for the nations, and, when he appeared in our mortal nature, you made us new by the glory of his immortal nature.\n\nAnd so, with Angels and Archangels... we sing the hymn of your glory, as without end we acclaim:',
  },
  {
    id: 'adviento1',
    labelEs: 'Adviento I',
    labelEn: 'Advent I',
    titleEs: 'Prefacio I de Adviento · Las dos venidas de Cristo',
    titleEn: 'Preface I of Advent · The Two Comings of Christ',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nQuien, al venir por vez primera en la humildad de nuestra carne, realizó el plan de redención trazado desde antiguo y nos abrió el camino de la salvación eterna; para que cuando venga de nuevo, en la majestad de su gloria, podamos recibir los bienes prometidos que ahora, en vigilante espera, confiamos alcanzar.\n\nPor eso, con los ángeles y los arcángeles... cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor he assumed at his first coming the lowliness of human flesh, and so fulfilled the design you formed long ago, and opened for us the way to eternal salvation, that, when he comes again in glory and majesty, we who watch for that day may inherit the great promise in which now we dare to hope.\n\nAnd so, with Angels and Archangels... we sing the hymn of your glory, as without end we acclaim:',
  },
  {
    id: 'cuaresma1',
    labelEs: 'Cuaresma I',
    labelEn: 'Lent I',
    titleEs: 'Prefacio I de Cuaresma · Sentido espiritual de la Cuaresma',
    titleEn: 'Preface I of Lent · The Spiritual Meaning of Lent',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nPorque cada año concedes a tus hijos anhelar, con el gozo de habernos purificado, la solemnidad de la Pascua, para que, por medio de una vida más entregada a la oración y a la caridad fraterna, lleguemos a ser plenamente hijos tuyos.\n\nPor eso, con los ángeles y los arcángeles... cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor by your gracious gift each year your faithful await the sacred paschal feasts with the joy of minds made pure, so that, more eagerly intent on prayer and on the works of charity, they may be led to the fullness of grace that you bestow on your sons and daughters.\n\nAnd so, with Angels and Archangels... we sing the hymn of your glory, as without end we acclaim:',
  },
  {
    id: 'pasion1',
    labelEs: 'Pasión I',
    labelEn: 'Passion I',
    titleEs: 'Prefacio I de la Pasión · La fuerza salvadora de la Cruz',
    titleEn: 'Preface I of the Passion · The Power of the Cross',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque mediante la pasión salvadora de tu Hijo, el universo entero ha comprendido cómo debe alabar tu grandeza, pues por la fuerza inefable de la cruz se manifiesta el juicio del mundo y el poder del Crucificado.\n\nPor eso, Señor, también nosotros, llenos de alegría, te aclamamos con los ángeles y los santos, diciendo:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God.\n\nFor through the saving Passion of your Son the whole world has received a heart to confess the infinite power of your majesty, since by the wondrous power of the Cross your judgment on the world is now revealed and the authority of Christ crucified.\n\nAnd so, Lord, with all the Angels and Saints, we, too, give you thanks, as in exultation we acclaim:',
  },
  {
    id: 'pascua1',
    labelEs: 'Pascua I',
    labelEn: 'Easter I',
    titleEs: 'Prefacio I de Pascua · El Misterio Pascual',
    titleEn: 'Preface I of Easter · The Paschal Mystery',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación glorificarte siempre, Señor, pero más que nunca en este tiempo en que Cristo, nuestra Pascua, fue inmolado.\n\nPorque él es el verdadero Cordero que quitó el pecado del mundo; muriendo destruyó nuestra muerte, y resucitando restauró la vida.\n\nPor eso, con esta efusión del gozo pascual, el mundo entero desborda de alegría, y también los coros celestiales cantan sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, at all times to acclaim you, O Lord, but in this time above all to laud you yet more gloriously, when Christ our Passover has been sacrificed.\n\nFor he is the true Lamb who has taken away the sins of the world; by dying he has destroyed our death, and by rising, restored our life.\n\nTherefore, overcome with paschal joy, every land, every people exults in your praise as they acclaim:',
  },
  {
    id: 'domingo1',
    labelEs: 'Domingos I',
    labelEn: 'Sundays I',
    titleEs: 'Prefacio I de los Domingos · El Misterio Pascual y el Pueblo de Dios',
    titleEn: 'Preface I of Sundays · The Paschal Mystery and People of God',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nQuien, por su misterio pascual, realizó la obra maravillosa de llamarnos de las tinieblas a su luz admirable, y de la esclavitud del pecado y de la muerte a la gloria de ser llamados linaje escogido, sacerdocio real, nación consagrada, pueblo de tu propiedad.\n\nPor eso, con los ángeles y los arcángeles... cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nFor through his Paschal Mystery, he accomplished the marvelous deed, by which he has freed us from the yoke of sin and death, summoning us to the glory of being now called a chosen race, a royal priesthood, a holy nation, a people for your own possession.\n\nAnd so, with Angels and Archangels... we sing the hymn of your glory, as without end we acclaim:',
  },
  {
    id: 'maria1',
    labelEs: 'Virgen María I',
    labelEn: 'Blessed Mary I',
    titleEs: 'Prefacio I de Santa María Virgen · La Maternidad de María',
    titleEn: 'Preface I of the Blessed Virgin Mary · Her Motherhood',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, y alabar, bendecir y proclamar tu gloria en esta celebración de santa María, siempre Virgen.\n\nPorque ella concibió a tu Hijo único por obra del Espíritu Santo y, sin perder la gloria de su virginidad, derramó sobre el mundo la luz eterna, Jesucristo, Señor nuestro.\n\nPor él, los ángeles y los arcángeles celebran tu gloria; permítenos asociarnos a sus voces cantando humildemente tu alabanza:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, and to praise, bless, and glorify your name on this celebration of the Blessed ever-Virgin Mary.\n\nFor by the overshadowing of the Holy Spirit she conceived your Only Begotten Son, and without losing the glory of virginity, brought forth into the world the eternal Light, Jesus Christ our Lord.\n\nThrough him the Angels praise your majesty; may our voices join with theirs in humble praise, as we acclaim:',
  },
  {
    id: 'difuntos1',
    labelEs: 'Difuntos I',
    labelEn: 'Dead I',
    titleEs: 'Prefacio I de Difuntos · La esperanza de la resurrección en Cristo',
    titleEn: 'Preface I for the Dead · The Hope of Resurrection in Christ',
    textEs:
      'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nEn él brilla la esperanza de nuestra feliz resurrección; y así, aunque la certeza de morir nos entristece, nos consuela la promesa de la futura inmortalidad. Porque la vida de los que en ti creemos, Señor, no termina, se transforma; y al deshacerse nuestra morada terrenal, adquirimos una mansión eterna en el cielo.\n\nPor eso, con los ángeles y los arcángeles... cantamos sin cesar el himno de tu gloria:',
    textEn:
      'It is truly right and just, our duty and our salvation, always and everywhere to give you thanks, Lord, holy Father, almighty and eternal God, through Christ our Lord.\n\nIn him the hope of blessed resurrection has dawned, that those saddened by the certainty of dying might be consoled by the promise of immortality to come. Indeed for your faithful, Lord, life is changed not ended, and, when this earthly dwelling turns to dust, an eternal dwelling is made ready for them in heaven.\n\nAnd so, with Angels and Archangels... we sing the hymn of your glory, as without end we acclaim:',
  },
];

export const OrdinarioPrefaciosTab: React.FC<OrdinarioSubProps> = ({ lang }) => {
  const isEn = lang === 'en';
  const [selected, setSelected] = useState<string>('navidad1');
  const current = PREFACES_CATALOG.find((p) => p.id === selected) || PREFACES_CATALOG[0];

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-center gap-1.5 font-sans">
        {PREFACES_CATALOG.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelected(p.id)}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
              selected === p.id
                ? 'bg-[#9E1B1B] text-[#FAF8F5] border-[#9E1B1B]'
                : 'bg-transparent text-[#9E1B1B] border-[#9E1B1B]/35 hover:bg-[#9E1B1B]/10'
            }`}
          >
            {isEn ? p.labelEn : p.labelEs}
          </button>
        ))}
      </div>

      <MissalDivider symbol="✠" label={isEn ? current.titleEn : current.titleEs} />

      <div className="space-y-2">
        <DialogueLine priest={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'} response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'} />
        <DialogueLine priest={isEn ? 'Lift up your hearts.' : 'Levantemos el corazón.'} response={isEn ? 'We lift them up to the Lord.' : 'Lo tenemos levantado hacia el Señor.'} />
        <DialogueLine priest={isEn ? 'Let us give thanks to the Lord our God.' : 'Demos gracias al Señor, nuestro Dios.'} response={isEn ? 'It is right and just.' : 'Es justo y necesario.'} />
      </div>

      <MissalParagraph
        text={isEn ? current.textEn : current.textEs}
        className="priest-voice missal-prose whitespace-pre-line pt-1"
      />
    </div>
  );
};
