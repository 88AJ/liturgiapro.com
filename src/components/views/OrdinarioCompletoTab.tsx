import React from 'react';
import { MissalDivider, MissalParagraph } from '../sacred/SacredOrnaments';
import { DialogueLine } from './SacramentosInlineRites';
import { RiteSummaryNav, OrElseSeparator } from './BendicionalRites';
import {
  OUR_FATHER_INTROS_ES,
  PRIVATE_COMMUNION_PRAYERS,
  DISMISSAL_FORMULAS,
} from '../../data/saludosLiturgicos';

interface OrdinarioCompletoTabProps {
  lang: 'es' | 'en';
  vigilia?: boolean;
  onJumpToTab?: (tab: 'plegarias' | 'prefacios' | 'bendiciones') => void;
}

/**
 * Ordinario Completo de la Misa (Ordo Missae — Misal Romano CEM México / USCCB English).
 * Incluye íntegras las 5 partes de la celebración eucarística con todas las rúbricas,
 * oraciones secretas del sacerdote, diálogos ℣./℟., fórmulas alternativas «O bien:»,
 * ambos Credos, 3 Aclamaciones Memoriales, Padre Nuestro completo y Despedidas.
 */
export const OrdinarioCompletoTab: React.FC<OrdinarioCompletoTabProps> = ({
  lang,
  vigilia = false,
  onJumpToTab,
}) => {
  const isEn = lang === 'en';

  return (
    <div className="space-y-10">
      <RiteSummaryNav
        items={[
          { id: 'ordo-iniciales', label: isEn ? 'I. Introductory' : 'I. Ritos Iniciales' },
          { id: 'ordo-palabra', label: isEn ? 'II. Word & Creed' : 'II. Palabra y Credo' },
          { id: 'ordo-eucaristica', label: isEn ? 'III. Offertory & Sanctus' : 'III. Ofrendas y Santo' },
          { id: 'ordo-comunion', label: isEn ? 'IV. Communion' : 'IV. Comunión' },
          { id: 'ordo-conclusion', label: isEn ? 'V. Concluding' : 'V. Conclusión' },
        ]}
      />

      {/* ====================================================================
          I. RITOS INICIALES
         ==================================================================== */}
      <section id="ordo-iniciales" className="space-y-6 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'I. The Introductory Rites' : 'I. Ritos Iniciales'}
          vigilia={vigilia}
        />

        {/* 1. Señal de la Cruz */}
        <div className="space-y-2.5">
          <p className="rubric">
            {isEn
              ? 'When the people are gathered, the Priest approaches the altar with the ministers while the Entrance Chant is sung. Having venerated the altar with a kiss (and incensed it if appropriate), he goes to the chair. All make the Sign of the Cross as the Priest says:'
              : 'Reunido el pueblo, el sacerdote, con los ministros, se acerca al altar mientras se entona el canto de entrada. Al llegar, hace la debida reverencia, besa el altar (y, si se juzga oportuno, lo inciensa) y se dirige a la sede. De pie, todos se santiguan mientras el sacerdote dice:'}
          </p>
          <DialogueLine
            priest={
              isEn
                ? 'In the name of the Father, and of the Son, ✠ and of the Holy Spirit.'
                : 'En el nombre del Padre, y del Hijo, ✠ y del Espíritu Santo.'
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
        </div>

        {/* 2. Saludo Inicial */}
        <div className="space-y-3 pt-1">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn ? 'Greeting (Formulas A, B, C & Seasonal)' : 'Saludo Inicial (Fórmulas I, II, III y propias del Tiempo)'}
          </h3>
          <p className="rubric">
            {isEn
              ? 'Then the Priest, extending his hands, greets the people, saying:'
              : 'Luego el sacerdote, extendiendo las manos, saluda al pueblo con una de las fórmulas siguientes:'}
          </p>

          <p className="priest-voice leading-[1.72]">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {isEn
              ? 'The grace of our Lord Jesus Christ, and the love of God, and the communion of the Holy Spirit be with you all.'
              : 'La gracia de nuestro Señor Jesucristo, el amor del Padre y la comunión del Espíritu Santo estén con todos ustedes.'}
          </p>
          <OrElseSeparator lang={lang} />
          <p className="priest-voice leading-[1.72]">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {isEn
              ? 'Grace to you and peace from God our Father and the Lord Jesus Christ.'
              : 'La gracia y la paz de parte de Dios, nuestro Padre, y de Jesucristo, el Señor, estén con todos ustedes.'}
          </p>
          <OrElseSeparator lang={lang} />
          <p className="priest-voice leading-[1.72]">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
          </p>
          <p className="rubric">
            {isEn ? 'A Bishop, instead of the above, says:' : 'El Obispo, en vez de las fórmulas anteriores, dice:'}
          </p>
          <p className="priest-voice leading-[1.72]">
            <span className="rubric mr-1.5 not-italic">℣.</span>
            {isEn ? 'Peace be with you.' : 'La paz esté con ustedes.'}
          </p>

          {!isEn && (
            <div className="space-y-2 pt-2 pl-3 border-l border-[#B89758]/50">
              <p className="rubric text-[13.5px]">Fórmulas propias según el Tiempo Litúrgico (CEM):</p>
              <p className="priest-voice text-[17.5px] leading-[1.68]">
                <span className="rubric mr-1.5 text-[13.5px]">Adviento:</span>
                El Dios de la esperanza, que por la acción del Espíritu Santo nos colma con su alegría y con su paz, permanezca siempre con todos ustedes.
              </p>
              <p className="priest-voice text-[17.5px] leading-[1.68]">
                <span className="rubric mr-1.5 text-[13.5px]">Navidad:</span>
                La paz de Dios, nuestro Padre, y la gracia de Jesucristo, el Señor, nacido de María, la Virgen, estén con todos ustedes.
              </p>
              <p className="priest-voice text-[17.5px] leading-[1.68]">
                <span className="rubric mr-1.5 text-[13.5px]">Cuaresma:</span>
                La gracia y la paz de parte de Dios, nuestro Padre, y de Jesucristo, el Señor, que nos llama a la conversión, estén con todos ustedes.
              </p>
              <p className="priest-voice text-[17.5px] leading-[1.68]">
                <span className="rubric mr-1.5 text-[13.5px]">Pascua:</span>
                El Dios de la vida, que ha resucitado a Jesucristo, rompiendo las ataduras de la muerte, esté con todos ustedes.
              </p>
            </div>
          )}

          <p className="assembly-response pl-4 pt-1">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
          </p>
        </div>

        {/* 3. Rito de Bendición y Aspersión del Agua (Domingos) */}
        <div className="space-y-3 pt-2">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn
              ? 'Rite for the Blessing and Sprinkling of Water (Sundays)'
              : 'Rito de Bendición y Aspersión del Agua (Domingos)'}
          </h3>
          <p className="rubric">
            {isEn
              ? 'On Sundays, especially in Easter Time, the blessing and sprinkling of water may take place in memory of Baptism, instead of the Penitential Act. The Priest invites the people:'
              : 'Los domingos, especialmente en el Tiempo Pascual, puede hacerse la bendición y aspersión del agua en memoria del Bautismo, en lugar del Acto Penitencial:'}
          </p>
          <p className="priest-voice leading-[1.72]">
            {isEn
              ? 'Dear brothers and sisters, let us humbly beseech the Lord our God to bless this water he has created, which will be sprinkled on us as a memorial of our Baptism. May he help us by his grace to remain faithful to the Spirit we have received.'
              : 'Queridos hermanos: pidamos humildemente a Dios, nuestro Señor, que bendiga esta agua, creatura suya, con la que vamos a ser rociados en memoria de nuestro Bautismo; y que él mismo nos renueve interiormente para que permanezcamos fieles al Espíritu que hemos recibido.'}
          </p>
          <p className="rubric">
            {isEn
              ? 'After a brief silence, with hands joined, he says (Outside Easter Time):'
              : 'Tras un breve silencio, con las manos juntas, dice (fuera del Tiempo Pascual):'}
          </p>
          <MissalParagraph
            text={
              isEn
                ? 'Lord our God, in your mercy be present to your people’s prayers, and, for us who recall the wondrous work of our creation and the still greater work of our redemption, graciously bless ✠ this water. For you created water to make the fields fruitful and to refresh and cleanse our bodies. You also made water the instrument of your mercy: for through water you freed your people from slavery and quenched their thirst in the desert; through water the Prophets proclaimed the new covenant you were to enter upon with the human race; and last of all, through water, which Christ made holy in the Jordan, you have renewed our corrupted nature in the bath of regeneration. Therefore, may this water be for us a memorial of the Baptism we have received, and grant that we may share in the gladness of our brothers and sisters who at Easter have received their Baptism. Through Christ our Lord.'
                : 'Dios todopoderoso, fuente y origen de la vida del alma y del cuerpo, bendice ✠ esta agua, que vamos a usar con fe para implorar el perdón de nuestros pecados y alcanzar la ayuda de tu gracia contra toda enfermedad y acechanza del enemigo. Concédenos, Señor, por tu misericordia, que las aguas vivas siempre broten salvadoras, para que podamos acercarnos a ti con el corazón limpio y evitar todo peligro de alma y cuerpo. Por Jesucristo, nuestro Señor.'
            }
            className="priest-voice missal-prose"
          />
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Amen.' : 'Amén.'}
          </p>
          <p className="rubric">
            {isEn
              ? 'He sprinkles himself, the ministers, and the people while an antiphon is sung (Outside Easter: Asperges me; in Easter: Vidi aquam). Returning to the chair, he concludes:'
              : 'Se rocía a sí mismo, a los ministros y al pueblo mientras se entona un canto bautismal (fuera de Pascua: Asperges me; en Pascua: Vidi aquam). De regreso en la sede, concluye:'}
          </p>
          <DialogueLine
            priest={
              isEn
                ? 'May almighty God cleanse us of our sins, and through the celebration of this Eucharist make us worthy to share at the table of his Kingdom.'
                : 'Que Dios todopoderoso nos purifique del pecado y, por la celebración de esta Eucaristía, nos haga dignos de participar del banquete de su Reino.'
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
        </div>

        {/* 4. Acto Penitencial (Las 3 Formas Íntegras) */}
        <div className="space-y-3.5 pt-2">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn ? 'Penitential Act (All 3 Official Forms)' : 'Acto Penitencial (Las 3 Formas Oficiales)'}
          </h3>
          <p className="rubric">
            {isEn ? 'The Priest invites the faithful to the Penitential Act:' : 'El sacerdote invita a los fieles al arrepentimiento:'}
          </p>
          <p className="priest-voice">
            {isEn
              ? 'Brethren (brothers and sisters), let us acknowledge our sins, and so prepare ourselves to celebrate the sacred mysteries.'
              : 'Hermanos: para celebrar dignamente estos sagrados misterios, reconozcamos nuestros pecados.'}
          </p>
          <p className="rubric">
            {isEn
              ? 'A brief pause for silence follows. Then one of the three forms is used:'
              : 'Se hace una breve pausa en silencio. Después se emplea una de las tres formas siguientes:'}
          </p>

          {/* Forma I */}
          <p className="rubric font-semibold">
            {isEn ? 'Form A · Confiteor (All recite together):' : '1.ª Forma · Yo confieso (Todos dicen a una voz):'}
          </p>
          <div className="space-y-2 pl-2">
            <p className="assembly-response leading-[1.72]">
              {isEn
                ? 'I confess to almighty God and to you, my brothers and sisters, that I have greatly sinned, in my thoughts and in my words, in what I have done and in what I have failed to do,'
                : 'Yo confieso ante Dios todopoderoso y ante ustedes, hermanos, que he pecado mucho de pensamiento, palabra, obra y omisión.'}
            </p>
            <p className="rubric">
              {isEn ? 'And, striking their breast, they say:' : 'Golpeándose el pecho, dicen:'}
            </p>
            <p className="assembly-response leading-[1.72]">
              {isEn
                ? 'through my fault, through my fault, through my most grievous fault;'
                : 'Por mi culpa, por mi culpa, por mi gran culpa.'}
            </p>
            <p className="rubric">{isEn ? 'Then they continue:' : 'Luego prosiguen:'}</p>
            <p className="assembly-response leading-[1.72]">
              {isEn
                ? 'therefore I ask blessed Mary ever-Virgin, all the Angels and Saints, and you, my brothers and sisters, to pray for me to the Lord our God.'
                : 'Por eso ruego a santa María, siempre Virgen, a los ángeles, a los santos y a ustedes, hermanos, que intercedan por mí ante Dios, nuestro Señor.'}
            </p>
          </div>

          <OrElseSeparator lang={lang} />

          {/* Forma II */}
          <p className="rubric font-semibold">
            {isEn ? 'Form B · Scriptural Dialogue:' : '2.ª Forma · Diálogo Breve:'}
          </p>
          <div className="space-y-2 pl-2">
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

          {/* Forma III */}
          <p className="rubric font-semibold">
            {isEn
              ? 'Form C · Invocations with Tropes (Kyrie is integrated and not repeated):'
              : '3.ª Forma · Tres Invocaciones con Tropos (integra el Señor, ten piedad):'}
          </p>
          <div className="space-y-2 pl-2">
            <DialogueLine
              priest={
                isEn
                  ? 'You were sent to heal the contrite of heart: Lord, have mercy.'
                  : 'Tú, que has sido enviado a sanar los corazones afligidos: Señor, ten piedad.'
              }
              response={isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
            />
            <DialogueLine
              priest={
                isEn
                  ? 'You came to call sinners: Christ, have mercy.'
                  : 'Tú, que has venido a llamar a los pecadores: Cristo, ten piedad.'
              }
              response={isEn ? 'Christ, have mercy.' : 'Cristo, ten piedad.'}
            />
            <DialogueLine
              priest={
                isEn
                  ? 'You are seated at the right hand of the Father to intercede for us: Lord, have mercy.'
                  : 'Tú, que estás sentado a la derecha del Padre para interceder por nosotros: Señor, ten piedad.'
              }
              response={isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
            />
          </div>

          <p className="rubric pt-1">
            {isEn ? 'The absolution by the Priest follows:' : 'El sacerdote concluye con la absolución:'}
          </p>
          <DialogueLine
            priest={
              isEn
                ? 'May almighty God have mercy on us, forgive us our sins, and bring us to everlasting life.'
                : 'Dios todopoderoso tenga misericordia de nosotros, perdone nuestros pecados y nos lleve a la vida eterna.'
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
        </div>

        {/* 5. Señor, ten piedad (Kyrie) */}
        <div className="space-y-2.5 pt-2">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn ? 'Kyrie, Eleison (Lord, Have Mercy)' : 'Señor, ten piedad (Kyrie)'}
          </h3>
          <p className="rubric">
            {isEn
              ? 'Follows unless already included in Form C of the Penitential Act:'
              : 'Se dice o se canta a continuación, a menos que ya haya sido incluido en la 3.ª forma del Acto Penitencial:'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-2">
            <div className="space-y-1.5">
              <DialogueLine
                priest={isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
                response={isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
              />
              <DialogueLine
                priest={isEn ? 'Christ, have mercy.' : 'Cristo, ten piedad.'}
                response={isEn ? 'Christ, have mercy.' : 'Cristo, ten piedad.'}
              />
              <DialogueLine
                priest={isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
                response={isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
              />
            </div>
            <div className="space-y-1.5 italic">
              <DialogueLine priest="Kýrie, eléison." response="Kýrie, eléison." />
              <DialogueLine priest="Christe, eléison." response="Christe, eléison." />
              <DialogueLine priest="Kýrie, eléison." response="Kýrie, eléison." />
            </div>
          </div>
        </div>

        {/* 6. Gloria */}
        <div className="space-y-3 pt-2">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn ? 'Gloria in Excelsis' : 'Himno del Gloria'}
          </h3>
          <p className="rubric">
            {isEn
              ? 'Sung or said on Sundays outside Advent and Lent, and on Solemnities and Feasts:'
              : 'Se canta o se recita los domingos fuera de Adviento y Cuaresma, así como en todas las Solemnidades y Fiestas:'}
          </p>
          <MissalParagraph
            text={
              isEn
                ? 'Glory to God in the highest,\nand on earth peace to people of good will.\nWe praise you, we bless you,\nwe adore you, we glorify you,\nwe give you thanks for your great glory,\nLord God, heavenly King,\nO God, almighty Father.\n\nLord Jesus Christ, Only Begotten Son,\nLord God, Lamb of God, Son of the Father,\nyou take away the sins of the world, have mercy on us;\nyou take away the sins of the world, receive our prayer;\nyou are seated at the right hand of the Father, have mercy on us.\n\nFor you alone are the Holy One,\nyou alone are the Lord,\nyou alone are the Most High, Jesus Christ,\nwith the Holy Spirit,\nin the glory of God the Father. Amen.'
                : 'Gloria a Dios en el cielo,\ny en la tierra paz a los hombres que ama el Señor.\nPor tu inmensa gloria te alabamos,\nte bendecimos, te adoramos,\nte glorificamos, te damos gracias,\nSeñor Dios, Rey celestial,\nDios Padre todopoderoso.\n\nSeñor, Hijo único, Jesucristo.\nSeñor Dios, Cordero de Dios, Hijo del Padre;\ntú que quitas el pecado del mundo, ten piedad de nosotros;\ntú que quitas el pecado del mundo, atiende nuestra súplica;\ntú que estás sentado a la derecha del Padre, ten piedad de nosotros;\n\nporque sólo tú eres Santo,\nsólo tú Señor,\nsólo tú Altísimo, Jesucristo,\ncon el Espíritu Santo\nen la gloria de Dios Padre. Amén.'
            }
            className="assembly-response missal-prose whitespace-pre-line"
          />
        </div>

        {/* 7. Oración Colecta y Conclusiones Oficiales */}
        <div className="space-y-2.5 pt-2">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn ? 'The Collect & Official Conclusions' : 'Oración Colecta y Conclusiones Oficiales'}
          </h3>
          <p className="rubric">
            {isEn
              ? 'With hands joined, the Priest says «Let us pray.» All pray in silence for a while. Then, with hands extended, the Priest says the Collect prayer, concluding with the long conclusion:'
              : 'Con las manos juntas, el sacerdote dice «Oremos.» Todos oran en silencio durante unos momentos. Luego, con las manos extendidas, proclama la Oración Colecta con su conclusión larga:'}
          </p>
          <div className="space-y-2 pl-3 border-l border-[#B89758]/50">
            <p className="priest-voice text-[17.5px] leading-[1.68]">
              <span className="rubric mr-1.5 text-[13.5px]">{isEn ? 'To the Father:' : 'Dirigida al Padre:'}</span>
              {isEn
                ? 'Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.'
                : 'Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.'}
            </p>
            <p className="priest-voice text-[17.5px] leading-[1.68]">
              <span className="rubric mr-1.5 text-[13.5px]">{isEn ? 'To the Father (mentioning the Son at the end):' : 'Si al final se menciona al Hijo:'}</span>
              {isEn
                ? 'Who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.'
                : 'Él, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.'}
            </p>
            <p className="priest-voice text-[17.5px] leading-[1.68]">
              <span className="rubric mr-1.5 text-[13.5px]">{isEn ? 'To the Son:' : 'Dirigida al Hijo:'}</span>
              {isEn
                ? 'Who live and reign with God the Father in the unity of the Holy Spirit, God, for ever and ever.'
                : 'Tú que vives y reinas con el Padre en la unidad del Espíritu Santo y eres Dios por los siglos de los siglos.'}
            </p>
          </div>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5 not-italic">℟.</span>
            {isEn ? 'Amen.' : 'Amén.'}
          </p>
        </div>
      </section>

      {/* ====================================================================
          II. LITURGIA DE LA PALABRA
         ==================================================================== */}
      <section id="ordo-palabra" className="space-y-6 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'II. The Liturgy of the Word' : 'II. Liturgia de la Palabra'}
          vigilia={vigilia}
        />

        {/* Lecturas */}
        <div className="space-y-2.5">
          <p className="rubric">
            {isEn
              ? 'All sit. The reader goes to the ambo and proclaims the First Reading (followed by the Responsorial Psalm, and on Sundays/Solemnities, the Second Reading). At the end of each reading:'
              : 'Todos se sientan. El lector va al ambón y proclama la Primera Lectura (seguida del Salmo Responsorial y, en domingos y solemnidades, de la Segunda Lectura). Al terminar cada lectura dice:'}
          </p>
          <DialogueLine
            priest={isEn ? 'The word of the Lord.' : 'Palabra de Dios.'}
            response={isEn ? 'Thanks be to God.' : 'Te alabamos, Señor.'}
          />
        </div>

        {/* Oraciones secretas antes del Evangelio */}
        <div className="space-y-3 pt-1">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn ? 'Preparation and Proclamation of the Gospel' : 'Preparación y Proclamación del Evangelio'}
          </h3>
          <p className="rubric">
            {isEn
              ? 'All stand for the Alleluia (or Lenten acclamation). If there is no Deacon, the Priest bows profoundly before the altar and says quietly:'
              : 'Todos se ponen de pie para el Aleluya (o aclamación cuaresmal). Si no hay diácono, el sacerdote, inclinado profundamente ante el altar, dice en secreto:'}
          </p>
          <p className="priest-voice italic pl-3 border-l border-[#9E1B1B]/40">
            {isEn
              ? 'Cleanse my heart and my lips, almighty God, that I may worthily proclaim your holy Gospel.'
              : 'Purifica mi corazón y mis labios, Dios todopoderoso, para que anuncie dignamente tu Evangelio.'}
          </p>
          <p className="rubric">
            {isEn
              ? 'If a Deacon is to proclaim the Gospel, he bows profoundly before the Priest and asks for a blessing in a low voice:'
              : 'Si proclama el Evangelio un diácono, pide la bendición al sacerdote diciendo en voz baja:'}
          </p>
          <div className="space-y-1.5 pl-2">
            <DialogueLine
              priest={isEn ? 'Your blessing, Father.' : 'Dame, Padre, tu bendición.'}
              response={
                isEn
                  ? 'May the Lord be in your heart and on your lips, that you may proclaim his Gospel worthily and well, in the name of the Father and of the Son ✠ and of the Holy Spirit. — Amen.'
                  : 'El Señor esté en tu corazón y en tus labios, para que anuncies dignamente su Evangelio; en el nombre del Padre, y del Hijo, ✠ y del Espíritu Santo. — Amén.'
              }
            />
          </div>

          <p className="rubric pt-1">
            {isEn
              ? 'At the ambo, the Priest (or Deacon) says, making the Sign of the Cross on the book and on his forehead, lips, and breast:'
              : 'En el ambón, el sacerdote (o diácono) saluda y traza el signo de la cruz sobre el libro y sobre su frente, labios y pecho:'}
          </p>
          <div className="space-y-2 pl-2">
            <DialogueLine
              priest={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
              response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
            />
            <DialogueLine
              priest={
                isEn
                  ? 'A reading from the holy Gospel according to N.'
                  : 'Lectura del santo Evangelio según san N.'
              }
              response={isEn ? 'Glory to you, O Lord.' : 'Gloria a ti, Señor.'}
            />
          </div>
          <p className="rubric">
            {isEn
              ? 'At the end of the Gospel, he acclaims:'
              : 'Acabado el Evangelio, aclama:'}
          </p>
          <DialogueLine
            priest={isEn ? 'The Gospel of the Lord.' : 'Palabra del Señor.'}
            response={isEn ? 'Praise to you, Lord Jesus Christ.' : 'Gloria a ti, Señor Jesús.'}
          />
          <p className="rubric">
            {isEn ? 'Then he kisses the book, saying quietly:' : 'Luego besa el libro diciendo en secreto:'}
          </p>
          <p className="priest-voice italic pl-3 border-l border-[#9E1B1B]/40">
            {isEn
              ? 'Through the words of the Gospel may our sins be wiped away.'
              : 'Las palabras del Evangelio borren nuestros pecados.'}
          </p>
          <p className="rubric">
            {isEn ? 'Then follows the Homily (all sit).' : 'A continuación tiene lugar la Homilía (todos se sientan).'}
          </p>
        </div>

        {/* Profesión de Fe (Ambos Credos) */}
        <div className="space-y-4 pt-2">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn ? 'Profession of Faith (Nicene & Apostles’ Creeds)' : 'Profesión de Fe (Símbolo Niceno y de los Apóstoles)'}
          </h3>
          <p className="rubric">
            {isEn
              ? 'Said standing on Sundays and Solemnities. At the words «and by the Holy Spirit was incarnate...» all make a profound bow (on the Annunciation and the Nativity of the Lord, all genuflect):'
              : 'Se dice de pie los domingos y solemnidades. A las palabras «y por obra del Espíritu Santo...» todos se inclinan profundamente (en la Anunciación y en Navidad se arrodillan):'}
          </p>
          <p className="rubric font-semibold">
            {isEn ? 'Niceno-Constantinopolitan Creed:' : 'Símbolo Niceno-Constantinopolitano:'}
          </p>
          <MissalParagraph
            text={
              isEn
                ? 'I believe in one God, the Father almighty, maker of heaven and earth, of all things visible and invisible.\n\nI believe in one Lord Jesus Christ, the Only Begotten Son of God, born of the Father before all ages. God from God, Light from Light, true God from true God, begotten, not made, consubstantial with the Father; through him all things were made. For us men and for our salvation he came down from heaven, and by the Holy Spirit was incarnate of the Virgin Mary, and became man. For our sake he was crucified under Pontius Pilate, he suffered death and was buried, and rose again on the third day in accordance with the Scriptures. He ascended into heaven and is seated at the right hand of the Father. He will come again in glory to judge the living and the dead and his kingdom will have no end.\n\nI believe in the Holy Spirit, the Lord, the giver of life, who proceeds from the Father and the Son, who with the Father and the Son is adored and glorified, who has spoken through the prophets.\n\nI believe in one, holy, catholic and apostolic Church. I confess one Baptism for the forgiveness of sins and I look forward to the resurrection of the dead and the life of the world to come. Amen.'
                : 'Creo en un solo Dios, Padre todopoderoso, Creador del cielo y de la tierra, de todo lo visible y lo invisible.\n\nCreo en un solo Señor, Jesucristo, Hijo único de Dios, nacido del Padre antes de todos los siglos: Dios de Dios, Luz de Luz, Dios verdadero de Dios verdadero, engendrado, no creado, de la misma naturaleza del Padre, por quien todo fue hecho; que por nosotros, los hombres, y por nuestra salvación bajó del cielo, y por obra del Espíritu Santo se encarnó de María, la Virgen, y se hizo hombre; y por nuestra causa fue crucificado en tiempos de Poncio Pilato; padeció y fue sepultado, y resucitó al tercer día, según las Escrituras, y subió al cielo, y está sentado a la derecha del Padre; y de nuevo vendrá con gloria para juzgar a vivos y muertos, y su reino no tendrá fin.\n\nCreo en el Espíritu Santo, Señor y dador de vida, que procede del Padre y del Hijo, que con el Padre y el Hijo recibe una misma adoración y gloria, y que habló por los profetas.\n\nCreo en la Iglesia, que es una, santa, católica y apostólica. Confieso que hay un solo Bautismo para el perdón de los pecados. Espero la resurrección de los muertos y la vida del mundo futuro. Amén.'
            }
            className="assembly-response missal-prose whitespace-pre-line"
          />

          <OrElseSeparator lang={lang} />

          <p className="rubric font-semibold">
            {isEn
              ? 'The Apostles’ Creed (especially during Lent and Easter Time):'
              : 'Símbolo de los Apóstoles (especialmente en Cuaresma y Tiempo Pascual):'}
          </p>
          <p className="assembly-response missal-prose whitespace-pre-line pl-2">
            {isEn
              ? 'I believe in God, the Father almighty, Creator of heaven and earth, and in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; he descended into hell; on the third day he rose again from the dead; he ascended into heaven, and is seated at the right hand of God the Father almighty; from there he will come to judge the living and the dead.\n\nI believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.'
              : 'Creo en Dios, Padre todopoderoso, Creador del cielo y de la tierra.\nCreo en Jesucristo, su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos.\n\nCreo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén.'}
          </p>

          <p className="rubric pt-1">
            {isEn
              ? 'Then follows the Universal Prayer (Prayer of the Faithful, GIRM 70): intentions for the needs of the Church, for public authorities and the salvation of the whole world, for those burdened by any kind of difficulty, and for the local community.'
              : 'Sigue la Oración Universal u Oración de los Fieles (IGMR 70): intenciones por las necesidades de la Iglesia, por los gobernantes y la salvación del mundo, por quienes sufren cualquier dificultad y por la comunidad local.'}
          </p>
        </div>
      </section>

      {/* ====================================================================
          III. LITURGIA EUCARÍSTICA (OFRENDAS, PREFACIO, SANTO Y ACLAMACIONES)
         ==================================================================== */}
      <section id="ordo-eucaristica" className="space-y-6 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'III. The Liturgy of the Eucharist' : 'III. Liturgia Eucarística'}
          vigilia={vigilia}
        />

        {/* Preparación de los dones */}
        <div className="space-y-3.5">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn ? 'Preparation of the Gifts' : 'Preparación de los Dones'}
          </h3>

          <p className="rubric">
            {isEn
              ? 'Standing at the altar, the Priest takes the paten with the bread and holds it slightly raised above the altar, saying in a low voice (or aloud if there is no chant):'
              : 'El sacerdote, de pie junto al altar, toma la patena con el pan y, manteniéndola un poco elevada sobre el altar, dice en voz baja (o en voz alta si no hay canto):'}
          </p>
          <DialogueLine
            priest={
              isEn
                ? 'Blessed are you, Lord God of all creation, for through your goodness we have received the bread we offer you: fruit of the earth and work of human hands, it will become for us the bread of life.'
                : 'Bendito seas, Señor, Dios del universo, por este pan, fruto de la tierra y del trabajo del hombre, que recibimos de tu generosidad y ahora te presentamos; él será para nosotros pan de vida.'
            }
            response={isEn ? 'Blessed be God for ever.' : 'Bendito seas por siempre, Señor.'}
          />

          <p className="rubric">
            {isEn
              ? 'The Deacon, or the Priest, pours wine and a little water into the chalice, saying quietly:'
              : 'El diácono, o el sacerdote, echa vino y un poco de agua en el cáliz, diciendo en secreto:'}
          </p>
          <p className="priest-voice italic pl-3 border-l border-[#9E1B1B]/40">
            {isEn
              ? 'By the mystery of this water and wine may we come to share in the divinity of Christ who humbled himself to share in our humanity.'
              : 'Por el misterio de esta agua y este vino, haz que compartamos la divinidad de quien se ha dignado participar de nuestra humanidad.'}
          </p>

          <p className="rubric">
            {isEn
              ? 'Taking the chalice and holding it slightly raised above the altar, he says:'
              : 'Toma el cáliz y, manteniéndolo un poco elevado sobre el altar, dice:'}
          </p>
          <DialogueLine
            priest={
              isEn
                ? 'Blessed are you, Lord God of all creation, for through your goodness we have received the wine we offer you: fruit of the vine and work of human hands, it will become our spiritual drink.'
                : 'Bendito seas, Señor, Dios del universo, por este vino, fruto de la vid y del trabajo del hombre, que recibimos de tu generosidad y ahora te presentamos; él será para nosotros bebida de salvación.'
            }
            response={isEn ? 'Blessed be God for ever.' : 'Bendito seas por siempre, Señor.'}
          />

          <p className="rubric">
            {isEn ? 'Then, bowing profoundly, the Priest says quietly:' : 'Luego, inclinado profundamente, dice en secreto:'}
          </p>
          <p className="priest-voice italic pl-3 border-l border-[#9E1B1B]/40">
            {isEn
              ? 'With humble spirit and contrite heart may we be accepted by you, O Lord, and may our sacrifice in your sight this day be pleasing to you, Lord God.'
              : 'Acepta, Señor, nuestro corazón contrito y nuestro espíritu humilde; que éste sea hoy nuestro sacrificio y que sea agradable en tu presencia, Señor, Dios nuestro.'}
          </p>

          <p className="rubric">
            {isEn
              ? 'If appropriate, he incenses the offerings, the cross, and the altar. Then, standing at the side of the altar, he washes his hands, saying quietly:'
              : 'Si se utiliza incienso, inciensa las ofrendas, la cruz y el altar. Después se lava las manos a un lado del altar, diciendo en secreto:'}
          </p>
          <p className="priest-voice italic pl-3 border-l border-[#9E1B1B]/40">
            {isEn
              ? 'Wash me, O Lord, from my iniquity and cleanse me from my sin.'
              : 'Lava del todo mi delito, Señor, y limpia mi pecado.'}
          </p>

          <p className="rubric">
            {isEn
              ? 'Standing at the middle of the altar, facing the people, extending and then joining his hands, he says:'
              : 'En el centro del altar, de cara al pueblo, extendiendo y juntando las manos, dice:'}
          </p>
          <DialogueLine
            priest={
              isEn
                ? 'Pray, brethren (brothers and sisters), that my sacrifice and yours may be acceptable to God, the almighty Father.'
                : 'Oren, hermanos, para que este sacrificio, mío y de ustedes, sea agradable a Dios, Padre todopoderoso.'
            }
            response={
              isEn
                ? 'May the Lord accept the sacrifice at your hands for the praise and glory of his name, for our good and the good of all his holy Church.'
                : 'El Señor reciba de tus manos este sacrificio, para alabanza y gloria de su nombre, para nuestro bien y el de toda su santa Iglesia.'
            }
          />
          <p className="rubric">
            {isEn
              ? 'Then, with hands extended, the Priest says the Prayer over the Offerings, at the end of which the people acclaim: Amen.'
              : 'A continuación, con las manos extendidas, dice la Oración sobre las Ofrendas, a la que el pueblo responde: Amén.'}
          </p>
        </div>

        {/* Diálogo del Prefacio y Santo */}
        <div className="space-y-3.5 pt-2">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn ? 'Preface Dialogue & Sanctus' : 'Diálogo del Prefacio y Santo'}
          </h3>
          <div className="space-y-2 pl-2">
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

          {onJumpToTab && (
            <p className="rubric pt-1">
              {isEn ? 'The Priest continues with the Preface proper to the day · ' : 'El sacerdote prosigue con el Prefacio propio del día · '}
              <button
                type="button"
                onClick={() => onJumpToTab('prefacios')}
                className="underline decoration-[#9E1B1B]/60 underline-offset-4 font-semibold hover:opacity-75 cursor-pointer"
              >
                {isEn ? 'Open Catalog of Prefaces →' : 'Abrir Catálogo de Prefacios →'}
              </button>
            </p>
          )}

          <p className="rubric">
            {isEn
              ? 'At the end of the Preface, all sing or say aloud:'
              : 'Al concluir el Prefacio, todos cantan o proclaman a una voz:'}
          </p>
          <p className="assembly-response missal-prose whitespace-pre-line pl-3 border-l-2 border-[#B89758]/60">
            {isEn
              ? 'Holy, Holy, Holy Lord God of hosts.\nHeaven and earth are full of your glory.\nHosanna in the highest.\nBlessed is he who comes in the name of the Lord.\nHosanna in the highest.'
              : 'Santo, Santo, Santo es el Señor, Dios del Universo.\nLlenos están el cielo y la tierra de tu gloria.\nHosanna en el cielo.\nBendito el que viene en nombre del Señor.\nHosanna en el cielo.'}
          </p>

          {onJumpToTab && (
            <p className="rubric pt-1">
              {isEn ? 'Then follows the Eucharistic Prayer chosen from the Roman Missal · ' : 'A continuación se proclama una de las 10 Plegarias Eucarísticas del Misal · '}
              <button
                type="button"
                onClick={() => onJumpToTab('plegarias')}
                className="underline decoration-[#9E1B1B]/60 underline-offset-4 font-semibold hover:opacity-75 cursor-pointer"
              >
                {isEn ? 'Open All 10 Eucharistic Prayers (I–V-D & Latin) →' : 'Abrir las 10 Plegarias Eucarísticas (I–V-D y Latín) →'}
              </button>
            </p>
          )}
        </div>

        {/* Las 3 Aclamaciones Memoriales + Doxología */}
        <div className="space-y-3 pt-2">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn ? 'Mystery of Faith (All 3 Acclamations) & Doxology' : 'Aclamaciones Memoriales (3 Fórmulas) y Doxología'}
          </h3>
          <p className="rubric">
            {isEn
              ? 'After the elevation of the chalice, the Priest says «The mystery of faith» and the people continue with one of the three acclamations:'
              : 'Después de la elevación del cáliz, el sacerdote dice «Éste es el Sacramento de nuestra fe» (o «Éste es el Misterio de la fe») y el pueblo responde con una de las tres aclamaciones:'}
          </p>
          <div className="space-y-2.5 pl-2">
            <p className="assembly-response leading-[1.68]">
              <span className="rubric mr-1.5 not-italic">I.</span>
              {isEn
                ? 'We proclaim your Death, O Lord, and profess your Resurrection until you come again.'
                : 'Anunciamos tu muerte, proclamamos tu resurrección. ¡Ven, Señor Jesús!'}
            </p>
            <OrElseSeparator lang={lang} />
            <p className="assembly-response leading-[1.68]">
              <span className="rubric mr-1.5 not-italic">II.</span>
              {isEn
                ? 'When we eat this Bread and drink this Cup, we proclaim your Death, O Lord, until you come again.'
                : 'Cada vez que comemos de este pan y bebemos de este cáliz, anunciamos tu muerte, Señor, hasta que vuelvas.'}
            </p>
            <OrElseSeparator lang={lang} />
            <p className="assembly-response leading-[1.68]">
              <span className="rubric mr-1.5 not-italic">III.</span>
              {isEn
                ? 'Save us, Savior of the world, for by your Cross and Resurrection you have set us free.'
                : 'Por tu cruz y resurrección nos has salvado, Señor.'}
            </p>
          </div>

          <p className="rubric pt-2">
            {isEn
              ? 'At the conclusion of the Eucharistic Prayer, raising the paten with the host and the chalice, the Priest says:'
              : 'Al concluir la Plegaria Eucarística, elevando la patena con el pan consagrado y el cáliz, dice:'}
          </p>
          <DialogueLine
            priest={
              isEn
                ? 'Through him, and with him, and in him, O God, almighty Father, in the unity of the Holy Spirit, all glory and honor is yours, for ever and ever.'
                : 'Por Cristo, con él y en él, a ti, Dios Padre omnipotente, en la unidad del Espíritu Santo, todo honor y toda gloria por los siglos de los siglos.'
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
        </div>
      </section>

      {/* ====================================================================
          IV. RITO DE LA COMUNIÓN
         ==================================================================== */}
      <section id="ordo-comunion" className="space-y-6 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'IV. The Communion Rite' : 'IV. Rito de la Comunión'}
          vigilia={vigilia}
        />

        {/* Padre Nuestro + 4 Introducciones + Embolismo */}
        <div className="space-y-3.5">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn ? 'The Lord’s Prayer & Embolism' : 'Padre Nuestro (4 Introducciones) y Embolismo'}
          </h3>
          <p className="rubric">
            {isEn
              ? 'After the chalice and paten have been set down, the Priest, with hands joined, says:'
              : 'Una vez que ha dejado el cáliz y la patena, el sacerdote, con las manos juntas, invita a los fieles con una de las cuatro fórmulas oficiales:'}
          </p>

          {isEn ? (
            <p className="priest-voice leading-[1.72]">
              At the Savior’s command and formed by divine teaching, we dare to say:
            </p>
          ) : (
            <div className="space-y-2 pl-2">
              {OUR_FATHER_INTROS_ES.map((intro, i) => (
                <React.Fragment key={intro.roman}>
                  {i > 0 && <OrElseSeparator lang={lang} />}
                  <p className="priest-voice leading-[1.72]">
                    <span className="rubric mr-1.5 not-italic">{intro.roman}.</span>
                    {intro.linesEs.join(' ')}
                  </p>
                </React.Fragment>
              ))}
            </div>
          )}

          <p className="rubric">
            {isEn ? 'He extends his hands and, together with the people, continues:' : 'Extiende las manos y, junto con el pueblo, prosigue:'}
          </p>
          <p className="assembly-response missal-prose whitespace-pre-line pl-3 border-l-2 border-[#B89758]/60">
            {isEn
              ? 'Our Father, who art in heaven,\nhallowed be thy name;\nthy kingdom come,\nthy will be done\non earth as it is in heaven.\nGive us this day our daily bread,\nand forgive us our trespasses,\nas we forgive those who trespass against us;\nand lead us not into temptation,\nbut deliver us from evil.'
              : 'Padre nuestro, que estás en el cielo,\nsantificado sea tu Nombre;\nvenga a nosotros tu reino;\nhágase tu voluntad en la tierra como en el cielo.\nDanos hoy nuestro pan de cada día;\nperdona nuestras ofensas,\ncomo también nosotros perdonamos a los que nos ofenden;\nno nos dejes caer en la tentación,\ny líbranos del mal.'}
          </p>

          <p className="rubric">
            {isEn ? 'With hands extended, the Priest alone continues (Embolism):' : 'Con las manos extendidas, el sacerdote solo prosigue (Embolismo):'}
          </p>
          <DialogueLine
            priest={
              isEn
                ? 'Deliver us, Lord, we pray, from every evil, graciously grant peace in our days, that, by the help of your mercy, we may be always free from sin and safe from all distress, as we await the blessed hope and the coming of our Savior, Jesus Christ.'
                : 'Líbranos de todos los males, Señor, y concédenos la paz en nuestros días, para que, ayudados por tu misericordia, vivamos siempre libres de pecado y protegidos de toda perturbación, mientras esperamos la gloriosa venida de nuestro Salvador Jesucristo.'
            }
            response={
              isEn
                ? 'For the kingdom, the power and the glory are yours now and for ever.'
                : 'Tuyo es el reino, tuyo el poder y la gloria, por siempre, Señor.'
            }
          />
        </div>

        {/* Rito de la Paz */}
        <div className="space-y-3 pt-2">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn ? 'Sign of Peace' : 'Rito de la Paz'}
          </h3>
          <p className="rubric">
            {isEn ? 'Then the Priest, with hands extended, says aloud:' : 'Después el sacerdote, con las manos extendidas, dice en voz alta:'}
          </p>
          <DialogueLine
            priest={
              isEn
                ? 'Lord Jesus Christ, who said to your Apostles: Peace I leave you, my peace I give you, look not on our sins, but on the faith of your Church, and graciously grant her peace and unity in accordance with your will. Who live and reign for ever and ever.'
                : 'Señor Jesucristo, que dijiste a tus apóstoles: «La paz les dejo, mi paz les doy», no tengas en cuenta nuestros pecados, sino la fe de tu Iglesia y, conforme a tu palabra, concédele la paz y la unidad. Tú que vives y reinas por los siglos de los siglos.'
            }
            response={isEn ? 'Amen.' : 'Amén.'}
          />
          <p className="rubric">
            {isEn ? 'Extending and joining his hands, he adds:' : 'Extendiendo y juntando las manos, añade:'}
          </p>
          <DialogueLine
            priest={isEn ? 'The peace of the Lord be with you always.' : 'La paz del Señor esté siempre con ustedes.'}
            response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
          />
          <p className="rubric">
            {isEn ? 'Then, if appropriate, the Deacon, or the Priest, adds:' : 'Luego, si se juzga oportuno, el diácono o el sacerdote añade:'}
          </p>
          <p className="priest-voice">
            {isEn ? 'Let us offer each other the sign of peace.' : 'Dense fraternalmente la paz.'}
          </p>
        </div>

        {/* Fracción del Pan y Cordero de Dios */}
        <div className="space-y-3 pt-2">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn ? 'Fraction of the Bread & Lamb of God' : 'Fracción del Pan y Cordero de Dios'}
          </h3>
          <p className="rubric">
            {isEn
              ? 'He breaks the host over the paten and drops a piece into the chalice, saying quietly:'
              : 'Toma el pan consagrado, lo parte sobre la patena y deja caer una partícula en el cáliz, diciendo en secreto:'}
          </p>
          <p className="priest-voice italic pl-3 border-l border-[#9E1B1B]/40">
            {isEn
              ? 'May this mingling of the Body and Blood of our Lord Jesus Christ bring eternal life to us who receive it.'
              : 'El Cuerpo y la Sangre de nuestro Señor Jesucristo, unidos en este cáliz, sean para nosotros alimento de vida eterna.'}
          </p>
          <p className="rubric">
            {isEn ? 'Meanwhile the following is sung or said:' : 'Mientras tanto se canta o se recita:'}
          </p>
          <div className="space-y-1.5 pl-2">
            <DialogueLine
              priest={isEn ? 'Lamb of God, you take away the sins of the world,' : 'Cordero de Dios, que quitas el pecado del mundo,'}
              response={isEn ? 'have mercy on us.' : 'ten piedad de nosotros.'}
            />
            <DialogueLine
              priest={isEn ? 'Lamb of God, you take away the sins of the world,' : 'Cordero de Dios, que quitas el pecado del mundo,'}
              response={isEn ? 'have mercy on us.' : 'ten piedad de nosotros.'}
            />
            <DialogueLine
              priest={isEn ? 'Lamb of God, you take away the sins of the world,' : 'Cordero de Dios, que quitas el pecado del mundo,'}
              response={isEn ? 'grant us peace.' : 'danos la paz.'}
            />
          </div>
        </div>

        {/* Oraciones privadas y Comunión */}
        <div className="space-y-3.5 pt-2">
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B]">
            {isEn ? 'Private Preparation, Communion & Purification' : 'Preparación Privada, Comunión y Purificación'}
          </h3>
          <p className="rubric">
            {isEn
              ? 'Then the Priest, with hands joined, says quietly one of the two prayers:'
              : 'Luego el sacerdote, con las manos juntas, dice en secreto una de las dos oraciones:'}
          </p>
          <div className="space-y-2.5 pl-3 border-l border-[#9E1B1B]/40">
            {PRIVATE_COMMUNION_PRAYERS.map((p, idx) => (
              <React.Fragment key={p.roman}>
                {idx > 0 && <OrElseSeparator lang={lang} />}
                <p className="priest-voice italic leading-[1.72]">
                  <span className="rubric mr-1.5 not-italic">{p.roman}.</span>
                  {isEn ? p.en : p.es}
                </p>
              </React.Fragment>
            ))}
          </div>

          <p className="rubric">
            {isEn
              ? 'The Priest genuflects, takes the host and, holding it slightly raised above the paten or chalice, says aloud:'
              : 'El sacerdote hace genuflexión, toma el pan consagrado y, sosteniéndolo un poco elevado sobre la patena o el cáliz, dice en voz alta:'}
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

          <p className="rubric">
            {isEn
              ? 'Facing the altar, the Priest says quietly before consuming the Body and Blood of Christ:'
              : 'Vuelto hacia el altar, el sacerdote dice en secreto al comulgar el Cuerpo y la Sangre de Cristo:'}
          </p>
          <div className="space-y-1.5 pl-3 border-l border-[#9E1B1B]/40">
            <p className="priest-voice italic">
              {isEn ? 'May the Body of Christ keep me safe for eternal life. Amen.' : 'El Cuerpo de Cristo me guarde para la vida eterna. Amén.'}
            </p>
            <p className="priest-voice italic">
              {isEn ? 'May the Blood of Christ keep me safe for eternal life. Amen.' : 'La Sangre de Cristo me guarde para la vida eterna. Amén.'}
            </p>
          </div>

          <p className="rubric">
            {isEn ? 'At the distribution of Holy Communion to the faithful:' : 'Al dar la Comunión a los fieles:'}
          </p>
          <DialogueLine
            priest={isEn ? 'The Body of Christ.' : 'El Cuerpo de Cristo.'}
            response={isEn ? 'Amen.' : 'Amén.'}
          />

          <p className="rubric">
            {isEn ? 'While purifying the paten and chalice, he says quietly:' : 'Al purificar la patena y el cáliz, dice en secreto:'}
          </p>
          <p className="priest-voice italic pl-3 border-l border-[#9E1B1B]/40">
            {isEn
              ? 'What has passed our lips as food, O Lord, may we possess in purity of heart, that what has been given to us in time may be our healing for eternity.'
              : 'Haz, Señor, que recibamos con un corazón limpio el alimento que acabamos de tomar, y que el don que nos haces en esta vida nos aproveche para la eterna.'}
          </p>
          <p className="rubric">
            {isEn
              ? 'After a moment of sacred silence, standing at the chair, the Priest says «Let us pray» and proclaims the Prayer after Communion, to which all respond: Amen.'
              : 'Tras un momento de sagrado silencio, de pie en la sede, el sacerdote dice «Oremos» y proclama la Oración después de la Comunión, a la que el pueblo responde: Amén.'}
          </p>
        </div>
      </section>

      {/* ====================================================================
          V. RITOS DE CONCLUSIÓN
         ==================================================================== */}
      <section id="ordo-conclusion" className="space-y-6 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'V. The Concluding Rites' : 'V. Ritos de Conclusión'}
          vigilia={vigilia}
        />

        <div className="space-y-3">
          <p className="rubric">
            {isEn
              ? 'If there are brief announcements, they are made at this time. Then the Priest greets the people and gives the blessing:'
              : 'Si hay avisos breves, se dan en este momento. Luego el sacerdote saluda y bendice al pueblo:'}
          </p>
          <div className="space-y-2 pl-2">
            <DialogueLine
              priest={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
              response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
            />
            <DialogueLine
              priest={
                isEn
                  ? 'May almighty God bless you, the Father, and the Son, ✠ and the Holy Spirit.'
                  : 'La bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes.'
              }
              response={isEn ? 'Amen.' : 'Amén.'}
            />
          </div>

          {onJumpToTab && (
            <p className="rubric pt-1">
              {isEn ? 'On certain days or occasions, this formula may be preceded by a Solemn Blessing · ' : 'En días y ocasiones especiales puede precederse de una Bendición Solemne · '}
              <button
                type="button"
                onClick={() => onJumpToTab('bendiciones')}
                className="underline decoration-[#9E1B1B]/60 underline-offset-4 font-semibold hover:opacity-75 cursor-pointer"
              >
                {isEn ? 'Open Solemn Blessings →' : 'Abrir Bendiciones Solemnes →'}
              </button>
            </p>
          )}

          {/* Bendición del Obispo */}
          <div className="space-y-2 pt-2 pl-3 border-l border-[#B89758]/50">
            <p className="rubric text-[13.5px]">
              {isEn ? 'Pontifical Blessing (when a Bishop celebrates):' : 'Bendición Pontifical (cuando preside un Obispo):'}
            </p>
            <DialogueLine
              priest={isEn ? 'Blessed be the name of the Lord.' : 'Bendito sea el nombre del Señor.'}
              response={isEn ? 'Now and for ever.' : 'Ahora y por todos los siglos.'}
            />
            <DialogueLine
              priest={isEn ? 'Our help is in the name of the Lord.' : 'Nuestro auxilio es el nombre del Señor.'}
              response={isEn ? 'Who made heaven and earth.' : 'Que hizo el cielo y la tierra.'}
            />
            <DialogueLine
              priest={
                isEn
                  ? 'May almighty God bless you, ✠ the Father, ✠ and the Son, ✠ and the Holy Spirit.'
                  : 'La bendición de Dios todopoderoso, ✠ Padre, ✠ Hijo ✠ y Espíritu Santo, descienda sobre ustedes.'
              }
              response={isEn ? 'Amen.' : 'Amén.'}
            />
          </div>

          {/* 4 Despedidas */}
          <h3 className="text-[14px] font-cinzel font-bold uppercase tracking-[0.14em] text-[#9E1B1B] pt-3">
            {isEn ? 'Dismissal (All 4 Official Formulas)' : 'Despedida (Las 4 Fórmulas Oficiales)'}
          </h3>
          <p className="rubric">
            {isEn
              ? 'Then the Deacon, or the Priest himself, with hands joined and facing the people, says one of the four formulas (during the Octave of Easter and Pentecost, «Alleluia, alleluia» is added):'
              : 'Luego el diácono, o el mismo sacerdote, con las manos juntas, despide al pueblo con una de las cuatro fórmulas (en la Octava de Pascua y Pentecostés se añade «Aleluya, aleluya»):'}
          </p>
          <div className="space-y-2.5 pl-2">
            {DISMISSAL_FORMULAS.map((d, idx) => (
              <React.Fragment key={d.roman}>
                {idx > 0 && <OrElseSeparator lang={lang} />}
                <DialogueLine
                  priest={isEn ? d.en : d.es}
                  response={isEn ? 'Thanks be to God.' : 'Demos gracias a Dios.'}
                />
              </React.Fragment>
            ))}
          </div>

          <p className="rubric pt-2">
            {isEn
              ? 'Then the Priest venerates the altar as usual with a kiss, makes a profound bow with the ministers, and withdraws.'
              : 'El sacerdote besa el altar como al comienzo y, hecha la debida reverencia con los ministros, se retira a la sacristía.'}
          </p>
        </div>
      </section>
    </div>
  );
};
