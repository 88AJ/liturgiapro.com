import React, { useState } from 'react';
import { MatrimonioParams } from '../../types/liturgia';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { DialogueLine, OurFatherBlock } from './SacramentosInlineRites';
import { RiteSummaryNav, OrElseSeparator } from './BendicionalRites';
import {
  MATRIMONIO_FORMULARIOS,
  MONICION_COMUN_OBIEN,
  ORACION_UNIVERSAL_SIN_MISA,
  PRAENOTANDA_MATRIMONIO,
  MatrimonioFormId,
  BilingualText,
} from '../../data/matrimonioRitualData';

interface MatrimonioRitualViewProps {
  data: MatrimonioParams;
  lang?: 'es' | 'en';
  vigilia?: boolean;
}

type MatrimonioChapter = 'cap1' | 'cap2' | 'cap3' | 'praenotanda';

const Num: React.FC<{ n: number | string }> = ({ n }) => (
  <span className="font-cinzel font-bold not-italic text-[#9E1B1B] mr-1.5">{n}.</span>
);

/**
 * Ritual del Matrimonio (Ordo Celebrandi Matrimonium · CEM México / USCCB).
 * Incluye íntegramente:
 *   - Cap. I: Celebración del Matrimonio dentro de la Misa — Formularios A (nn. 47–87), B (nn. 88–128) y C (nn. 129–169)
 *   - Cap. II: Celebración del Matrimonio fuera de la Misa — Modos A y B (nn. 170–208)
 *   - Cap. III: Celebración del Matrimonio ante un Asistente Laico — Modos A y B (nn. 209–249)
 *   - Praenotanda: Introducción General (nn. 1–46)
 */
export const MatrimonioRitualView: React.FC<MatrimonioRitualViewProps> = ({
  data,
  lang = 'es',
  vigilia = false,
}) => {
  const isEn = lang === 'en';
  const [chapter, setChapter] = useState<MatrimonioChapter>('cap1');
  const [formId, setFormId] = useState<MatrimonioFormId>('A');
  const [modoSinMisa, setModoSinMisa] = useState<'A' | 'B'>('A');
  const [conAspersion, setConAspersion] = useState<boolean>(true);

  const esposo = data.nombreEsposo.trim() || 'N.';
  const esposa = data.nombreEsposa.trim() || 'N.';
  const celebrante = data.nombreCelebrante.trim();
  const parroquia =
    data.nombreParroquia.trim() ||
    (isEn ? 'St. Peter the Apostle Parish' : 'Parroquia San Pedro Apóstol');
  const padrinosAnillos = data.nombrePadrinosAnillos.trim();
  const padrinosArras = data.nombrePadrinosArras.trim();
  const padrinosLazo = data.nombrePadrinosLazo.trim();
  const padrinosFlores = data.nombrePadrinosFlores.trim();
  const fecha = data.fecha.trim();

  const fill = (raw: string) =>
    raw.replace(/\{E\}/g, esposo).replace(/\{A\}/g, esposa);

  const pick = (b: BilingualText) => fill(isEn ? b.en : b.es);

  const form = MATRIMONIO_FORMULARIOS[formId];
  const isLay = chapter === 'cap3';
  const isOutside = chapter === 'cap2';
  const ministerLabel = isLay
    ? isEn
      ? 'the Lay Assistant'
      : 'el asistente'
    : isOutside
      ? isEn
        ? 'the Priest (or Deacon)'
        : 'el sacerdote (o el diácono)'
      : isEn
        ? 'the Priest'
        : 'el sacerdote';

  const tabClass = (active: boolean) =>
    `font-serif italic transition cursor-pointer ${
      active
        ? vigilia
          ? 'text-[#F5DFAA] font-bold underline decoration-[#E8C36A] underline-offset-4'
          : 'text-[#9E1B1B] font-bold underline decoration-[#9E1B1B] underline-offset-4'
        : vigilia
          ? 'text-[#C8B99B] hover:text-[#FFF7E2]'
          : 'text-[#9E1B1B]/75 hover:text-[#9E1B1B]'
    }`;

  // Numbers mapped dynamically according to active Chapter / Form
  const n = (() => {
    if (chapter === 'cap1') return form.nums;
    if (chapter === 'cap2') {
      return {
        acogida1: 171,
        procesion: 172,
        lugar: 173,
        bendicionPadres: 174,
        altar1: 175,
        acogida2: 176,
        saludoNovios2: 176,
        altar2: 177,
        signoCruz: 178,
        monicion: 179,
        normaMisa: 180,
        colecta: 180,
        palabra: 181,
        leccionario: 181,
        homilia: 182,
        variosMatrimonios: 183,
        monicionRito: 184,
        escrutinio: 185,
        consentimiento: 186,
        consentimientoInt: 187,
        confirmacion: 188,
        aclamacion: 189,
        velo: 190,
        anillosModoA: 191,
        anillosModoB: 192,
        canto: 193,
        oracionUniversal: 194,
        ofrendasRubrica: 0,
        ofrendas: 0,
        prefacio: 0,
        conmemoracion: 0,
        bendicionIntroRub: 195,
        arrodillan: 195,
        bendicionInvitacion: 195,
        bendicionOracion: 196,
        seLevantan: 196,
        paz: 199,
        dosEspecies: 201,
        poscomunion: 204,
        bendicionFinal: 205,
        acta: 206,
      };
    }
    return {
      acogida1: 212,
      procesion: 212,
      lugar: 212,
      bendicionPadres: 212,
      altar1: 212,
      acogida2: 212,
      saludoNovios2: 212,
      altar2: 212,
      signoCruz: 213,
      monicion: 214,
      normaMisa: 214,
      colecta: 214,
      palabra: 215,
      leccionario: 215,
      homilia: 215,
      variosMatrimonios: 216,
      monicionRito: 217,
      escrutinio: 218,
      consentimiento: 219,
      consentimientoInt: 220,
      confirmacion: 221,
      aclamacion: 222,
      velo: 223,
      anillosModoA: 224,
      anillosModoB: 224,
      canto: 227,
      oracionUniversal: 228,
      ofrendasRubrica: 0,
      ofrendas: 0,
      prefacio: 0,
      conmemoracion: 0,
      bendicionIntroRub: 229,
      arrodillan: 230,
      bendicionInvitacion: 231,
      bendicionOracion: 232,
      seLevantan: 233,
      paz: 236,
      dosEspecies: 239,
      poscomunion: 242,
      bendicionFinal: 248,
      acta: 249,
    };
  })();

  const renderLazoBlock = () => (
    <div className="pl-4 border-l-2 border-[#B89758]/60 space-y-2 my-3">
      <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.18em] text-[#9E1B1B]">
        ❖ {isEn ? 'The Lazo (Wedding Lasso)' : 'El Lazo'}
        {padrinosLazo ? ` · ${padrinosLazo}` : ''}
      </p>
      <p className="rubric text-[13.5px]">
        {isEn
          ? 'If the lazo was not placed after the Universal Prayer (or Creed), it may be placed now. After the Nuptial Blessing, the lazo is removed. Before placing it, the minister may say:'
          : 'Si no se puso el lazo al terminar la Oración universal (o el Credo, cuando se dice), se puede poner en este momento. Terminada la Bendición nupcial, se retira el lazo. Antes de poner el lazo se puede explicar el sentido con estas palabras u otras semejantes:'}
      </p>
      <p className="missal-text">
        <RubricatedText
          text={
            isEn
              ? `${esposo} and ${esposa}, as Christian spouses you are now united forever. As Holy Mother Church is about to implore God’s solemn blessing upon you, the lazo is placed upon you as a symbol of the indissoluble unity that, through love and mutual self-giving, you are called to live every day of your lives.`
              : `${esposo} y ${esposa}, ustedes, como esposos cristianos, están ya unidos para siempre. En este momento en que la santa Madre Iglesia va a implorar solemnemente la bendición de Dios sobre ustedes, se les va a colocar el lazo, símbolo de la unidad indisoluble que, por el amor y la mutua entrega, deberán vivir todos los días de su vida.`
          }
        />
      </p>
      <p className="rubric text-[13px]">
        {isEn
          ? 'When the introduction ends, the lazo is placed upon the couple.'
          : 'Terminada la monición, se les pone el lazo.'}
      </p>
    </div>
  );

  const renderEntregaRamo = () => (
    <div className="pl-4 border-l-2 border-[#B89758]/60 space-y-1.5 my-3">
      <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.18em] text-[#9E1B1B]">
        ❖ {isEn ? 'Presentation of the Bouquet' : 'Entrega del Ramo'}
        {padrinosFlores ? ` · ${padrinosFlores}` : ''}
      </p>
      <p className="rubric text-[13.5px]">
        {isEn
          ? 'Where customary, after the Prayer after Communion (or Nuptial Blessing) and before the final blessing, the bride, accompanied by her husband, places the bouquet before the Blessed Sacrament or the image of the Virgin Mary. This is an appropriate moment for a Marian hymn.'
          : 'Donde se acostumbre, después de la Oración poscomunión y antes de la bendición final, la esposa, acompañada de su esposo, se acerca a depositar el ramo ante el Santísimo o ante la imagen de la Virgen María. Éste es el momento apropiado para un canto mariano.'}
      </p>
    </div>
  );

  const renderAspersionBautismal = () => (
    <div className="pl-4 border-l border-[#9E1B1B]/30 space-y-3 my-3">
      <div className="no-print flex items-center gap-3 text-xs">
        <button
          type="button"
          onClick={() => setConAspersion(true)}
          className={tabClass(conAspersion)}
        >
          {isEn ? 'With Sprinkling of Holy Water' : 'Cuando se hace la aspersión'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button
          type="button"
          onClick={() => setConAspersion(false)}
          className={tabClass(!conAspersion)}
        >
          {isEn ? 'Without Sprinkling' : 'Cuando no se hace la aspersión'}
        </button>
      </div>

      {conAspersion ? (
        <div className="space-y-3">
          <p className="rubric">
            {isEn
              ? `Monition — ${ministerLabel} introduces the sprinkling:`
              : `Monición — ${ministerLabel.charAt(0).toUpperCase() + ministerLabel.slice(1)} introduce la aspersión:`}
          </p>
          <p className="missal-text">
            {isEn
              ? 'Brothers and sisters, welcome to this celebration that fills us all with joy. Recalling our Baptism, let us give thanks to God for this gift of his love.'
              : 'Hermanos, bienvenidos a esta celebración que a todos nos llena de alegría. Recordando nuestro Bautismo, agradezcamos a Dios este don de su amor.'}
          </p>
          <p className="rubric">{isEn ? '(A brief moment of silence.)' : '(Un momento de silencio.)'}</p>
          <p className="rubric font-bold">
            {isEn ? 'Thanksgiving to God for the Gift of Baptism:' : 'Agradecimiento a Dios por el don del Bautismo:'}
          </p>
          <DialogueLine
            v={
              isEn
                ? 'Blessed are you, Lord God almighty, who in your ineffable love have made us your children through Baptism.'
                : 'Bendito seas Dios, Padre todopoderoso, que en tu amor inefable nos has hecho hijos tuyos por medio del Bautismo.'
            }
            r={isEn ? 'Blessed be God for ever.' : 'Bendito seas por siempre, Señor.'}
          />
          <DialogueLine
            v={
              isEn
                ? 'Blessed are you, God the only-begotten Son, Jesus Christ, who through Baptism have forgiven all our sins and made us sharers in your divine life.'
                : 'Bendito seas Dios, Hijo único, Jesucristo, que por el Bautismo nos has perdonado todos nuestros pecados y nos has hecho partícipes de tu vida divina.'
            }
            r={isEn ? 'Blessed be God for ever.' : 'Bendito seas por siempre, Señor.'}
          />
          <DialogueLine
            v={
              isEn
                ? 'Blessed are you, God the Holy Spirit, Consoler, who through Baptism have made us members of the Church and living temples of the Most Holy Trinity.'
                : 'Bendito seas Dios, Espíritu Santo Consolador, que por el Bautismo nos has hecho miembros de la Iglesia y templos vivos de la Santísima Trinidad.'
            }
            r={isEn ? 'Blessed be God for ever.' : 'Bendito seas por siempre, Señor.'}
          />
          <p className="rubric">
            {isEn
              ? `Sprinkling — ${ministerLabel} first signs himself with holy water and then sprinkles those present, saying:`
              : `Aspersión — A continuación ${ministerLabel} se signa primero con el agua bendita y después rocía con ella a los presentes, diciendo:`}
          </p>
          <p className="missal-text">
            {isEn
              ? 'Sprinkle us, Lord, with the water of your mercy and cleanse us from all our sins.'
              : 'Rocíanos, Señor, con el agua de tu misericordia y purifícanos de todos nuestros pecados.'}
          </p>
          <p className="rubric">
            {isEn ? 'Invitation to begin the procession:' : 'Invitación a iniciar la procesión:'}
          </p>
          <DialogueLine
            v={isEn ? 'Let us go with joy to meet the Lord.' : 'Vayamos con alegría al encuentro del Señor.'}
            r={isEn ? 'Amen.' : 'Amén.'}
          />
        </div>
      ) : (
        <div className="space-y-2">
          <p className="rubric">
            {isEn
              ? 'After welcoming the couple at the door of the church, the minister immediately invites those present to begin the procession:'
              : 'Terminada la recepción en la puerta de la iglesia, enseguida invita a los presentes a iniciar la procesión hacia el altar, diciendo:'}
          </p>
          <p className="missal-text">
            {isEn
              ? 'Brothers and sisters, let us go with joy to meet the Lord.'
              : 'Hermanos, vayamos con alegría al encuentro del Señor.'}
          </p>
        </div>
      )}
    </div>
  );

  const renderLayNuptialBlessing = (nInv: number, nOr: number) => (
    <div className="space-y-4">
      <p className="rubric">
        <Num n={nInv} />
        {isEn
          ? 'Then the Lay Assistant, with hands joined, says:'
          : 'Entonces el asistente continúa, con las manos juntas:'}
      </p>
      <p className="missal-text">
        {isEn
          ? 'Let us invoke, brothers and sisters, the blessing of God upon these spouses, that he may protect with his help those whom he has enriched with the Sacrament of Matrimony.'
          : 'Invoquemos, hermanos, la bendición de Dios sobre estos esposos, para que él mismo proteja con su auxilio a quienes ha enriquecido con el sacramento del Matrimonio.'}
      </p>
      <p className="rubric">
        {isEn ? 'All pray in silence for a brief time.' : 'Y todos oran en silencio durante un breve espacio de tiempo.'}
      </p>

      <p className="rubric">
        <Num n={nOr} />
        {isEn
          ? 'Then the Lay Assistant, with hands joined, says over the kneeling spouses the Nuptial Blessing with the participation of all. Words in brackets may be omitted if appropriate (e.g., older couples):'
          : 'Luego el asistente, con las manos juntas, dice sobre los esposos, arrodillados, la oración de Bendición nupcial, con la participación de todos. Las palabras entre corchetes pueden omitirse si las circunstancias lo aconsejan (p. ej., esposos de edad avanzada):'}
      </p>
      <DialogueLine
        v={
          isEn
            ? 'Blessed are you, God the almighty Father, who created the human race in your goodness and so exalted it as to leave a true image of your own love in the union of man and woman.'
            : 'Bendito seas Dios, Padre todopoderoso, que, al ser humano, creado por tu bondad, lo has enaltecido hasta dejar una auténtica imagen de tu propio amor en la unión del hombre y la mujer.'
        }
        r={isEn ? 'Blessed be God for ever.' : 'Bendito seas por siempre, Señor.'}
      />
      <DialogueLine
        v={
          isEn
            ? 'Blessed are you, God the only-begotten Son, Jesus Christ, who in the marital covenant of your faithful willed to manifest the mystery of your love for the Church, for which you gave yourself up to make her holy and spotless.'
            : 'Bendito seas Dios, Hijo Unigénito, Jesucristo, que en la alianza conyugal de tus fieles quisiste manifestar el misterio de tu amor por la Iglesia, por la que tú te entregaste para hacerla santa e inmaculada.'
        }
        r={isEn ? 'Blessed be God for ever.' : 'Bendito seas por siempre, Señor.'}
      />
      <DialogueLine
        v={
          isEn
            ? 'Blessed are you, God the Holy Spirit, Consoler, author of all holiness and builder of unity, who dwell in the children of your love that they may remain united in the bond of peace.'
            : 'Bendito seas Dios, Espíritu Santo Consolador, autor de toda santidad y constructor de la unidad, que habitas en los hijos de tu amor para que permanezcan unidos con el vínculo de la paz.'
        }
        r={isEn ? 'Blessed be God for ever.' : 'Bendito seas por siempre, Señor.'}
      />
      <MissalParagraph
        vigilia={vigilia}
        text={
          isEn
            ? `Guard, O Lord, in your providence and keep in one love these your servants ${esposo} and ${esposa}, whom you have joined in the Sacrament of Matrimony, that enjoying this gift of married life, [they may adorn the human family with their children,] increase the holiness of the Church, and prove to be your witnesses in the world. Through Christ our Lord.`
            : `Guarda, Señor, con tu providencia y haz vivir en un mismo amor a estos hijos tuyos ${esposo} y ${esposa}, a quienes has unido con el sacramento del Matrimonio, para que al gozar de este don de la vida conyugal, [embellezcan con sus hijos la familia humana,] hagan crecer la santidad de la Iglesia y se manifiesten testigos tuyos en medio del mundo. Por Jesucristo, nuestro Señor.`
        }
      />
      <p className="missal-text">
        <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
        {isEn ? 'Amen.' : 'Amén.'}
      </p>

      <OrElseSeparator
        label={
          isEn
            ? 'In place of the above Nuptial Blessing, the following may be used:'
            : 'En lugar de la bendición nupcial anterior, se puede usar la siguiente:'
        }
      />
      <p className="missal-text">
        <RubricatedText
          text={
            isEn
              ? `Look kindly, Father, upon these your children ${esposo} and ${esposa}, and grant that, placing all their trust in you alone, they may preserve their love in unity and, after this life, come [with their offspring] to the joys of heaven. Through Christ our Lord.`
              : `Mira, Padre, con bondad, a estos hijos tuyos ${esposo} y ${esposa}, y concédeles que, poniendo solo en ti toda su confianza, conserven el amor en la unidad y, después de esta vida, lleguen [con su descendencia] a las alegrías del cielo. Por Jesucristo, nuestro Señor.`
          }
        />
      </p>
      <p className="missal-text">
        <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
        {isEn ? 'Amen.' : 'Amén.'}
      </p>
    </div>
  );

  const renderCommunionOutsideMass = (nStart: number, isLayAssistant: boolean) => (
    <div className="space-y-4">
      <MissalDivider
        symbol="✠"
        label={isEn ? 'Holy Communion' : 'Sagrada Comunión'}
        vigilia={vigilia}
      />
      <p className="rubric">
        <Num n={nStart} />
        {isEn
          ? `After the Nuptial Blessing, ${ministerLabel} goes to the place where the Eucharist is reserved, brings the ciborium with the Body of the Lord, places it on the altar, and genuflects.`
          : `Acabada la Bendición nupcial, ${ministerLabel} se dirige al lugar donde se reserva la Eucaristía, toma el copón con el Cuerpo del Señor, lo deposita sobre el altar y hace genuflexión.`}
      </p>
      <p className="rubric">
        <Num n={nStart + 1} />
        {isEn
          ? 'Then introduces the Lord’s Prayer in these or similar words:'
          : 'Luego introduce la Oración del Señor con estas palabras u otras semejantes:'}
      </p>
      <OurFatherBlock lang={lang} />

      <p className="rubric">
        <Num n={nStart + 2} />
        {isEn
          ? 'Then, if appropriate, invites those present:'
          : 'Después, según la oportunidad, invita a los fieles con estas palabras u otras semejantes:'}
      </p>
      <p className="missal-text">
        {isEn ? 'Let us offer each other the sign of peace.' : 'Dense fraternalmente un signo de paz.'}
      </p>
      <p className="rubric">
        {isEn
          ? 'The spouses and all exchange a sign of peace and charity.'
          : 'Entonces los esposos y todos se intercambian una señal de paz y de caridad.'}
      </p>

      <p className="rubric">
        <Num n={nStart + 3} />
        {isEn
          ? `Then ${ministerLabel} genuflects, takes the host, holds it slightly raised above the ciborium facing those about to communicate, and says:`
          : `Después de esto, ${ministerLabel} hace genuflexión, toma la hostia y, manteniéndola un poco elevada sobre el copón, vuelto hacia los que van a comulgar, dice:`}
      </p>
      <DialogueLine
        v={
          isEn
            ? 'Behold the Lamb of God, behold him who takes away the sins of the world. Blessed are those called to the supper of the Lamb.'
            : 'Éste es el Cordero de Dios, que quita el pecado del mundo. Dichosos los invitados a la cena del Señor.'
        }
        r={
          isEn
            ? 'Lord, I am not worthy that you should enter under my roof, but only say the word and my soul shall be healed.'
            : 'Señor, no soy digno de que entres en mi casa, pero una palabra tuya bastará para sanarme.'
        }
      />

      {isLayAssistant && (
        <p className="rubric">
          <Num n={nStart + 4} />
          {isEn
            ? 'If the Lay Assistant communicates, he says quietly: “May the Body of Christ keep me safe for eternal life.”'
            : 'Si el mismo asistente comulga, dice en secreto: «El Cuerpo de Cristo me guarde para la vida eterna».'}
        </p>
      )}

      <p className="rubric">
        <Num n={isLayAssistant ? nStart + 5 : nStart + 4} />
        {isEn
          ? 'Showing the host slightly raised to each communicant:'
          : 'Muestra a cada uno de los que van a comulgar la hostia un poco elevada, diciendo:'}
      </p>
      <DialogueLine
        v={isEn ? 'The Body of Christ.' : 'El Cuerpo de Cristo.'}
        r={isEn ? 'Amen.' : 'Amén.'}
      />

      <p className="rubric">
        <Num n={isLayAssistant ? nStart + 6 : nStart + 5} />
        {isEn
          ? 'During the distribution of Holy Communion a suitable hymn may be sung.'
          : 'Mientras se hace la distribución de la sagrada Comunión, se puede entonar un canto adecuado.'}{' '}
        <Num n={isLayAssistant ? nStart + 7 : nStart + 6} />
        {isEn
          ? 'After Communion, a period of sacred silence or a psalm/song of praise may follow.'
          : 'Terminada la distribución, se puede guardar un tiempo de sagrado silencio o cantar un salmo o un canto de alabanza.'}
      </p>

      <p className="rubric">
        <Num n={isLayAssistant ? nStart + 8 : nStart + 7} />
        {isEn ? 'Then the minister says this prayer:' : 'Luego el ministro dice esta oración:'}
      </p>
      <p className="missal-text font-semibold">{isEn ? 'Let us pray.' : 'Oremos.'}</p>
      <MissalParagraph
        vigilia={vigilia}
        text={
          isLayAssistant
            ? isEn
              ? `Having shared at your table, O Lord, we pray for ${esposo} and ${esposa}, joined today in holy Matrimony, that they may always remain faithful to you and be witnesses of your love. Through Christ our Lord.`
              : `Después de participar en tu mesa, Señor, te pedimos por ${esposo} y ${esposa}, que hoy se han unido en santo Matrimonio, para que te sean siempre fieles y sean testigos de tu amor. Por Jesucristo, nuestro Señor.`
            : pick(MATRIMONIO_FORMULARIOS.B.poscomunion)
        }
      />
      <p className="missal-text">
        <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
        {isEn ? 'Amen.' : 'Amén.'}
      </p>
    </div>
  );

  return (
    <div className="space-y-9">
      {/* ====================================================================
          ENCABEZADO EDITORIAL + SELECTOR DE CAPÍTULOS Y FORMULARIOS
         ==================================================================== */}
      <header className="text-center space-y-2.5 pb-4 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠{' '}
          {isEn
            ? 'Order of Celebrating Matrimony · CEM / USCCB · nn. 1–249'
            : 'Ritual del Matrimonio · Ordo Celebrandi Matrimonium · nn. 1–249'}
        </p>
        <h2
          className={`font-cinzel-decorative text-2xl sm:text-3xl font-bold ${
            vigilia ? 'text-[#F6EBD4]' : 'text-[#1A1A1A]'
          }`}
        >
          <RubricatedText
            text={
              chapter === 'praenotanda'
                ? isEn
                  ? 'General Introduction (Praenotanda)'
                  : 'Introducción General (Praenotanda)'
                : isEn
                  ? `Matrimony of ${esposo} & ${esposa}`
                  : `Matrimonio de ${esposo} y ${esposa}`
            }
          />
        </h2>
        <p className="rubric text-[13.5px]">
          {parroquia}
          {celebrante ? ` · ${celebrante}` : ''}
          {fecha ? ` · ${fecha}` : ''}
        </p>

        {/* Selector principal de Capítulos */}
        <div className="no-print flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-2 text-[14.5px]">
          {(
            [
              { id: 'cap1', es: 'Cap. I · Dentro de la Misa (nn. 47–169)', en: 'Chap. I · Within Mass (nn. 47–169)' },
              { id: 'cap2', es: 'Cap. II · Fuera de la Misa (nn. 170–208)', en: 'Chap. II · Outside Mass (nn. 170–208)' },
              { id: 'cap3', es: 'Cap. III · Asistente Laico (nn. 209–249)', en: 'Chap. III · Lay Assistant (nn. 209–249)' },
              { id: 'praenotanda', es: 'Praenotanda (nn. 1–46)', en: 'Praenotanda (nn. 1–46)' },
            ] as const
          ).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setChapter(c.id)}
              className={tabClass(chapter === c.id)}
            >
              {isEn ? c.en : c.es}
            </button>
          ))}
        </div>

        {/* Sub-selector de Formulario A / B / C para Cap. I */}
        {chapter === 'cap1' && (
          <div className="no-print flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-1 text-[13.5px]">
            {(['A', 'B', 'C'] as const).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setFormId(id)}
                className={tabClass(formId === id)}
              >
                {isEn ? MATRIMONIO_FORMULARIOS[id].label.en : MATRIMONIO_FORMULARIOS[id].label.es}
              </button>
            ))}
          </div>
        )}

        {/* Sub-selector Modo A / Modo B para Cap. II y Cap. III */}
        {(chapter === 'cap2' || chapter === 'cap3') && (
          <div className="no-print flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-1 text-[13.5px]">
            <button
              type="button"
              onClick={() => setModoSinMisa('A')}
              className={tabClass(modoSinMisa === 'A')}
            >
              {isEn
                ? 'Mode A · With Holy Communion'
                : 'Modo A · Cuando se distribuye la Sagrada Comunión'}
            </button>
            <button
              type="button"
              onClick={() => setModoSinMisa('B')}
              className={tabClass(modoSinMisa === 'B')}
            >
              {isEn
                ? 'Mode B · Without Holy Communion'
                : 'Modo B · Cuando no se distribuye la Sagrada Comunión'}
            </button>
          </div>
        )}
      </header>

      {/* ====================================================================
          PRAENOTANDA · INTRODUCCIÓN GENERAL (nn. 1–46)
         ==================================================================== */}
      {chapter === 'praenotanda' && (
        <div className="space-y-8">
          {PRAENOTANDA_MATRIMONIO.map((sec) => (
            <section key={sec.id} className="space-y-3">
              <MissalDivider
                symbol="✠"
                label={isEn ? sec.title.en : sec.title.es}
                vigilia={vigilia}
              />
              <div className="space-y-3">
                {sec.items.map((item) => (
                  <p key={item.range} className="missal-text">
                    <span className="font-cinzel font-bold text-[#9E1B1B] mr-1.5">
                      nn. {item.range}.
                    </span>
                    {isEn ? item.text.en : item.text.es}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* ====================================================================
          CAPÍTULOS I, II Y III · DESARROLLO ÍNTEGRO DEL RITUAL
         ==================================================================== */}
      {chapter !== 'praenotanda' && (
        <>
          <RiteSummaryNav
            items={[
              { id: 'mat-iniciales', label: isEn ? 'I. Initial Rites' : 'I. Ritos Iniciales' },
              { id: 'mat-palabra', label: isEn ? 'II. Word' : 'II. Palabra' },
              { id: 'mat-consentimiento', label: isEn ? 'III. Consent' : 'III. Consentimiento' },
              { id: 'mat-signos', label: isEn ? 'IV. Rings, Arras & Bible' : 'IV. Anillos, Arras y Biblia' },
              { id: 'mat-preces', label: isEn ? 'V. Prayers & Lazo' : 'V. Preces y Lazo' },
              {
                id: 'mat-bendicion',
                label:
                  chapter === 'cap1'
                    ? isEn
                      ? 'VI. Eucharist & Nuptial Blessing'
                      : 'VI. Eucaristía y Bendición'
                    : isEn
                      ? 'VI. Nuptial Blessing & Conclusion'
                      : 'VI. Bendición y Conclusión',
              },
            ]}
          />

          {/* ----------------------------------------------------------------
              I. RITOS INICIALES
             ---------------------------------------------------------------- */}
          <section id="mat-iniciales" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={
                chapter === 'cap1'
                  ? isEn
                    ? `I. Initial Rites · Form ${formId}`
                    : `I. Ritos Iniciales · Formulario ${formId}`
                  : chapter === 'cap2'
                    ? isEn
                      ? 'I. Initial Rites (Outside Mass)'
                      : 'I. Ritos Iniciales (Fuera de la Misa)'
                    : isEn
                      ? 'I. Initial Rites (Lay Assistant)'
                      : 'I. Ritos Iniciales (Ante un Asistente Laico)'
              }
              vigilia={vigilia}
            />

            {chapter === 'cap2' && (
              <p className="rubric">
                <Num n={170} />
                {isEn
                  ? 'When for necessity or pastoral reasons Marriage is celebrated outside Mass, this rite is used by either a priest or a deacon.'
                  : 'Cuando por necesidad, o porque se juzga oportuno, se celebra el Matrimonio fuera de la Misa, se emplea este rito. Lo emplea tanto un presbítero como un diácono.'}
              </p>
            )}

            {chapter === 'cap3' && (
              <>
                <p className="rubric">
                  <Num n={209} />
                  {isEn
                    ? 'Used when Marriage is celebrated before a delegated Lay Assistant (cf. n. 25).'
                    : 'Cuando el Matrimonio, de acuerdo con la norma del n. 25, se celebra ante un asistente laico, se emplea este rito.'}{' '}
                  <Num n={210} />
                  {isEn
                    ? 'The Lay Assistant cares for the catechetical and spiritual preparation of the couple and coordinates the liturgy.'
                    : 'El laico con facultad del Obispo diocesano se preocupará de la instrucción catequética y preparación espiritual de los novios y de organizar debidamente la celebración.'}{' '}
                  <Num n={211} />
                  {isEn
                    ? 'The rite takes place ordinarily in church; the assistant wears attire fitting this ministry or approved by the Bishop.'
                    : 'El rito se hace ordinariamente en la iglesia. El asistente usará una vestidura que no desdiga de este ministerio o que esté aprobada por el Obispo.'}
                </p>
                <p className="rubric">
                  <Num n={212} />
                  {isEn
                    ? 'When the people have gathered and all is ready, the assistant, with helpers, welcomes and warmly greets the bride and groom.'
                    : 'Reunido el pueblo y con todo preparado, el asistente, acompañado de los ayudantes, recibe a los novios y los saluda amablemente.'}
                </p>
                <p className="rubric">
                  <Num n={213} />
                  {isEn ? 'Then, with hands joined, says:' : 'Luego, con las manos juntas, dice:'}
                </p>
                <DialogueLine
                  v={
                    isEn
                      ? 'Blessed be God, the Father of all consolation, who has shown us his mercy.'
                      : 'Bendito sea Dios, Padre de todo consuelo, que ha tenido misericordia de nosotros.'
                  }
                  r={isEn ? 'Amen. (Or: Blessed be God for ever.)' : 'Amén. (O bien: Bendito seas por siempre, Señor.)'}
                />
              </>
            )}

            {(chapter === 'cap1' || chapter === 'cap2') && (
              <>
                <p className="rubric font-bold">
                  {isEn ? 'First Form (Reception at the Door of the Church)' : 'Primer modo (Recepción en la puerta del templo)'}
                </p>
                <p className="rubric">
                  <Num n={n.acogida1} />
                  {chapter === 'cap1'
                    ? isEn
                      ? 'At the appointed time, the Priest, vested in alb, stole, and chasuble of the color of the Mass, goes with the servers to the door of the church, receives the bride and groom, and warmly greets them, showing that the Church shares their joy. Holy water may be used.'
                      : 'A la hora convenida, el sacerdote, revestido de alba, estola y casulla del color litúrgico que corresponde a la Misa que se celebra, se dirige, junto con los ayudantes, a la puerta de la iglesia, recibe a los novios y los saluda amablemente, haciéndoles saber que la Iglesia comparte su alegría. Puede usarse agua bendita:'
                    : isEn
                      ? 'At the appointed time, the Priest (or Deacon), vested in alb (or cassock and surplice) and white/festive stole—or also cope (or dalmatic for a deacon)—goes to the door of the church, welcomes the couple warmly, and may use holy water:'
                      : 'A la hora convenida, el sacerdote (o el diácono), revestido de alba, o de sotana y cota, y de estola blanca o festiva, o también de capa pluvial (o de dalmática el diácono) del mismo color, acompañado de los ayudantes, se dirige a la puerta de la iglesia, recibe a los novios y los saluda amablemente. Puede usarse agua bendita:'}
                </p>

                {renderAspersionBautismal()}

                <p className="rubric">
                  <Num n={n.procesion} />
                  {isEn
                    ? 'Then the procession moves to the altar: servers, the minister, then the bride and groom—accompanied according to local custom by at least their parents and witnesses—while the entrance song is sung or festive music is played.'
                    : 'Se hace la procesión hacia el altar. Preceden los ayudantes, el celebrante, después los novios, a los que, según las costumbres locales, pueden acompañar honoríficamente, por lo menos, los papás y los testigos, hasta el lugar que se les tiene preparado, mientras se entona el canto de entrada o se toca música adecuada al rito.'}{' '}
                  <Num n={n.lugar} />
                  {isEn
                    ? 'The couple’s seats should be arranged so they do not turn their backs to the assembly.'
                    : 'Conviene que los novios queden situados de tal modo que no den la espalda a la asamblea.'}{' '}
                  <Num n={n.bendicionPadres} />
                  {isEn
                    ? 'Upon reaching their place, the parents may bless them before taking their seats.'
                    : 'Al llegar los novios a su lugar, si es oportuno, los papás pueden darles la bendición antes de irse a sus lugares.'}{' '}
                  <Num n={n.altar1} />
                  {isEn
                    ? 'The minister approaches the altar, bows profoundly, venerates it with a kiss, and goes to the chair.'
                    : 'El celebrante se acerca al altar, lo saluda con una inclinación profunda, lo venera con un beso y va a la sede.'}
                </p>

                <p className="rubric font-bold">
                  {isEn ? 'Second Form (Reception at the Place Prepared for the Couple)' : 'Segundo modo (Recepción en el lugar preparado para los novios)'}
                </p>
                <p className="rubric">
                  <Num n={n.acogida2} />
                  {chapter === 'cap1'
                    ? isEn
                      ? `The Priest goes to the place prepared for the couple; (${n.saludoNovios2}) when they arrive, he greets them warmly; (${n.altar2}) while the entrance chant is sung, he venerates the altar and goes to the chair.`
                      : `El sacerdote se dirige con los ayudantes al lugar preparado para los novios. (${n.saludoNovios2}.) Cuando llegan, los recibe y saluda amablemente. (${n.altar2}.) Mientras se entona el canto de entrada, se acerca al altar, lo besa y va a la sede.`
                    : isEn
                      ? `The minister goes to the place prepared for the couple; (${n.altar2}) while the entrance song is sung, he venerates the altar and goes to the chair.`
                      : `El sacerdote (o el diácono) se dirige al lugar preparado para los novios. (${n.altar2}.) Mientras se entona el canto de entrada, se acerca al altar, lo saluda, lo besa y va a la sede.`}
                </p>

                <p className="rubric">
                  <Num n={n.signoCruz} />
                  {chapter === 'cap1'
                    ? isEn
                      ? 'Then he makes the Sign of the Cross and greets the assembly using one of the formulas of the Roman Missal.'
                      : 'Entonces hace la señal de la cruz y saluda a los presentes, utilizando una de las fórmulas que propone el Misal Romano.'
                    : isEn
                      ? 'Then he makes the Sign of the Cross and greets those present:'
                      : 'Entonces hace la señal de la cruz y saluda a los presentes, diciendo:'}
                </p>
                <DialogueLine
                  v={
                    isEn
                      ? 'In the name of the Father, and of the Son, ✠ and of the Holy Spirit.'
                      : 'En el nombre del Padre, y del Hijo, ✠ y del Espíritu Santo.'
                  }
                  r={isEn ? 'Amen.' : 'Amén.'}
                />
                <DialogueLine
                  v={
                    isEn
                      ? 'The grace and peace of God our Father and the Lord Jesus Christ be with you all.'
                      : 'La gracia y la paz de parte de Dios, nuestro Padre, y de Jesucristo, el Señor, estén con todos ustedes.'
                  }
                  r={
                    chapter === 'cap2'
                      ? isEn
                        ? 'And with your spirit. (Or: Blessed be God for ever.)'
                        : 'Y con tu espíritu. (O bien: Bendito seas por siempre, Señor.)'
                      : isEn
                        ? 'And with your spirit.'
                        : 'Y con tu espíritu.'
                  }
                />
              </>
            )}

            {/* Monición de entrada */}
            <p className="rubric">
              <Num n={n.monicion} />
              {isEn
                ? `Then ${ministerLabel} addresses the couple and the assembly to dispose them for the celebration of Matrimony:`
                : `Luego ${ministerLabel} se dirige brevemente a los novios y a los presentes, para disponerlos a la celebración del Matrimonio:`}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={chapter === 'cap1' ? pick(form.monicion) : pick(MATRIMONIO_FORMULARIOS.A.monicion)}
            />
            <OrElseSeparator label={isEn ? 'Or:' : 'O bien:'} />
            <p className="missal-text">
              <RubricatedText text={pick(MONICION_COMUN_OBIEN)} />
            </p>

            {chapter === 'cap1' && (
              <>
                <p className="rubric">
                  {isEn
                    ? 'The Penitential Act is omitted. The Gloria is said or sung, except in Advent and Lent.'
                    : 'Se omite el acto penitencial. Se dice el himno Gloria a Dios, excepto en Adviento y Cuaresma.'}{' '}
                  <Num n={n.normaMisa} />
                  {isEn
                    ? 'On days when Ritual Masses are permitted, the Mass “For the Celebration of Marriage” is celebrated. On Days 1–4 of the Table of Liturgical Days (and on parish Sunday Masses in Christmas or Ordinary Time), the Mass of the day is used, always keeping the Nuptial Blessing.'
                    : 'Los días en que se permiten las Misas rituales, se dice la Misa «Por los esposos». Si concurre algún día de los nn. 1–4 de la tabla litúrgica (o un domingo de Navidad/Tiempo Ordinario con comunidad parroquial), se dice la Misa del día, sin omitir la Bendición nupcial.'}
                </p>

                <p className="rubric">
                  <Num n={n.colecta} />
                  {isEn ? 'Collect (with hands extended):' : 'Oración colecta (con las manos extendidas):'}
                </p>
                <p className="missal-text font-semibold">{isEn ? 'Let us pray.' : 'Oremos.'}</p>
                <MissalParagraph vigilia={vigilia} text={pick(form.colecta1)} />
                <p className="missal-text">
                  <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>
                <OrElseSeparator label={isEn ? 'Or:' : 'O bien:'} />
                <p className="missal-text">
                  <RubricatedText text={pick(form.colecta2)} />
                </p>
                <p className="missal-text">
                  <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>
              </>
            )}

            {chapter === 'cap2' && (
              <>
                <p className="rubric">
                  <Num n={180} />
                  {isEn
                    ? 'Opening Prayer — With hands extended, the Priest (or Deacon) says:'
                    : 'Oración de entrada — Luego, con las manos extendidas, dice esta oración:'}
                </p>
                <MissalParagraph vigilia={vigilia} text={pick(MATRIMONIO_FORMULARIOS.B.colecta1)} />
                <p className="missal-text">
                  <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>
                <OrElseSeparator label={isEn ? 'Or:' : 'O bien:'} />
                <p className="missal-text">
                  <RubricatedText text={pick(MATRIMONIO_FORMULARIOS.B.colecta2)} />
                </p>
                <p className="missal-text">
                  <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>
              </>
            )}
          </section>

          {/* ----------------------------------------------------------------
              II. LITURGIA DE LA PALABRA
             ---------------------------------------------------------------- */}
          <section id="mat-palabra" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'II. Liturgy of the Word' : 'II. Liturgia de la Palabra'}
              vigilia={vigilia}
            />
            {chapter === 'cap3' ? (
              <>
                <p className="rubric">
                  <Num n={215} />
                  {isEn
                    ? 'A reader, one of those present, or the Lay Assistant reads one or two texts from the Lectionary for Marriage (at least one speaking explicitly of Matrimony). The Gospel reading is introduced by the Lay Assistant in this manner:'
                    : 'Luego un lector, o uno de los presentes, o el mismo asistente, lee uno o dos textos de los propuestos en los Formularios A, B o C (nn. 60, 101, 142) o del Leccionario del Matrimonio (al menos una lectura que hable explícitamente del Matrimonio). La lectura evangélica se introduce de este modo:'}
                </p>
                <p className="missal-text">
                  <RubricatedText
                    text={
                      isEn
                        ? 'Listen, brothers and sisters, to the words of the holy Gospel according to N.'
                        : 'Escuchen, hermanos, las palabras del santo Evangelio según san N.'
                    }
                  />
                </p>
              </>
            ) : (
              <>
                <p className="rubric">
                  <Num n={n.palabra} />
                  {isEn
                    ? 'The Liturgy of the Word proceeds in the usual manner. Up to three readings may be proclaimed (in Easter Time, the first from Acts or Revelation); at least one must speak explicitly of Marriage.'
                    : 'Sigue la Liturgia de la Palabra en la forma acostumbrada. Pueden hacerse tres lecturas (la primera del Antiguo Testamento, o de Hechos/Apocalipsis en Tiempo pascual). Se elegirá siempre por lo menos una lectura que hable explícitamente del Matrimonio.'}
                </p>

                {(() => {
                  const lec = chapter === 'cap1' ? form.lecturas : MATRIMONIO_FORMULARIOS.A.lecturas;
                  return (
                    <div className="pl-4 border-l border-[#B89758]/50 space-y-2.5 text-[16px] font-serif">
                      <p>
                        <span className="rubric font-bold mr-1.5">
                          {isEn ? 'First Reading (Outside Easter):' : 'Primera Lectura (Fuera de Pascua):'}
                        </span>
                        <strong>{lec.primeraFuera.ref}</strong> —{' '}
                        <em className="italic">{pick(lec.primeraFuera.lema)}</em>
                      </p>
                      <p>
                        <span className="rubric font-bold mr-1.5">
                          {isEn ? 'Responsorial Psalm:' : 'Salmo Responsorial:'}
                        </span>
                        <strong>{lec.salmoFuera.ref}</strong> ·{' '}
                        <span className="text-[#9E1B1B] font-bold">℟.</span> {pick(lec.salmoFuera.resp)}
                      </p>
                      <p>
                        <span className="rubric font-bold mr-1.5">
                          {isEn ? 'In Easter Time:' : 'En el Tiempo Pascual:'}
                        </span>
                        <strong>{lec.primeraPascua.ref}</strong> —{' '}
                        <em className="italic">{pick(lec.primeraPascua.lema)}</em> ·{' '}
                        <strong>{lec.salmoPascua.ref}</strong> ({' '}
                        <span className="text-[#9E1B1B] font-bold">℟.</span> {pick(lec.salmoPascua.resp)})
                      </p>
                      <p>
                        <span className="rubric font-bold mr-1.5">
                          {isEn ? 'Second Reading:' : 'Segunda Lectura:'}
                        </span>
                        <strong>{lec.segunda.ref}</strong> — <em className="italic">{pick(lec.segunda.lema)}</em>
                      </p>
                      <p>
                        <span className="rubric font-bold mr-1.5">
                          {isEn ? 'Gospel Acclamation:' : 'Aclamación antes del Evangelio:'}
                        </span>
                        <span className="text-[#9E1B1B] font-bold">℟.</span>{' '}
                        {isEn ? 'Alleluia, alleluia.' : 'Aleluya, aleluya.'} {pick(lec.aleluya.verso)}{' '}
                        <span className="rubric">({lec.aleluya.ref})</span>.{' '}
                        <span className="rubric">
                          {isEn
                            ? 'In Lent: “Praise to you, Lord Jesus Christ…” — God is love; let us love one another as God has loved us (1 Jn 4:16).'
                            : 'En Cuaresma: «Honor y gloria a ti, Señor Jesús. Dios es amor; amémonos unos a otros como Dios nos amó» (1 Jn 4, 16. 12. 11).'}
                        </span>
                      </p>
                      <p>
                        <span className="text-[#9E1B1B] font-bold mr-1">✠</span>
                        <span className="rubric font-bold mr-1.5">{isEn ? 'Gospel:' : 'Evangelio:'}</span>
                        <strong>{lec.evangelio.ref}</strong> —{' '}
                        <em className="italic">{pick(lec.evangelio.lema)}</em>
                      </p>
                    </div>
                  );
                })()}

                <p className="rubric">
                  <Num n={n.homilia} />
                  {isEn
                    ? `After the Gospel, ${ministerLabel}, in the homily, explains from the sacred text the mystery of Christian Marriage, the dignity of conjugal love, the grace of the Sacrament, and the responsibilities of spouses.`
                    : `Después de la lectura del Evangelio, ${ministerLabel}, en la homilía, explica, partiendo del texto sagrado, el misterio del Matrimonio cristiano, la dignidad del amor conyugal, la gracia del sacramento y las obligaciones de los cónyuges, atendiendo a las diversas circunstancias de las personas.`}
                </p>
              </>
            )}
          </section>

          {/* ----------------------------------------------------------------
              III. LITURGIA DEL MATRIMONIO · ESCRUTINIO Y CONSENTIMIENTO
             ---------------------------------------------------------------- */}
          <section id="mat-consentimiento" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'III. Celebration of Matrimony' : 'III. Liturgia del Matrimonio'}
              vigilia={vigilia}
            />

            <p className="rubric">
              <Num n={n.variosMatrimonios} />
              {isEn
                ? 'When two or more Marriages are celebrated together, the questions before consent, the consent itself, and its reception are always done individually for each couple; the rest, including the Nuptial Blessing, is said once in the plural.'
                : 'Cuando se celebran dos o más Matrimonios a la vez, el interrogatorio antes del consentimiento, el mismo consentimiento y la aceptación del consentimiento se harán siempre en singular para cada Matrimonio; lo demás, sin excluir la Bendición nupcial, se dirá una sola vez en plural para todos.'}
            </p>

            <p className="rubric">
              <Num n={n.monicionRito} />
              {isEn
                ? `After the homily/exhortation and a brief pause, the couple stand with the witnesses on either side, and ${ministerLabel} addresses them:`
                : `Terminada la homilía (o exhortación) y tras un breve silencio, puestos de pie los novios y situados los testigos a uno y otro lado, ${ministerLabel} se dirige a los contrayentes:`}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isLay
                  ? isEn
                    ? `Dear ${esposo} and ${esposa}, you have come here so that God may confirm with his seal your intention to contract Marriage before me, who have been delegated by our Bishop N. for this act, and before the community of the Church. Christ abundantly blesses the love that binds you. Through a special Sacrament, he enriches and strengthens those he has already consecrated by Holy Baptism, that they may be faithful to each other forever and assume all the responsibilities of married life. And so, in the presence of the Church, I ask you to state your intentions:`
                    : `Queridos ${esposo} y ${esposa}, han venido aquí para que Dios confirme con su sello la voluntad que ustedes tienen de contraer Matrimonio ante mí, que he sido delegado por nuestro Obispo N. para este acto, y ante la comunidad de la Iglesia. Cristo bendice con abundancia el amor conyugal que se tienen, y él, que los consagró un día en el santo Bautismo, los enriquece hoy y les da fuerza con un Sacramento peculiar para que se guarden mutua y perpetua fidelidad y puedan cumplir con las obligaciones del Matrimonio. Por lo tanto, ante esta asamblea, les pregunto sobre su intención:`
                  : isEn
                    ? `Dearly beloved, you have come together into the house of the Church so that in the presence of the Church’s minister and the community your intention to enter into Marriage may be strengthened by the Lord with a sacred seal. Christ abundantly blesses the love that binds you. Through a special Sacrament, he enriches and strengthens those he has already consecrated by Holy Baptism, that they may be faithful to each other for ever and assume all the responsibilities of married life. And so, in the presence of the Church, I ask you to state your intentions:`
                    : `Queridos hermanos: Estamos aquí, junto al altar de Dios, para que él confirme con su gracia la voluntad que ustedes tienen de contraer Matrimonio ante el ministro de la Iglesia y esta comunidad cristiana que la hace presente. Cristo bendice con abundancia el amor conyugal que ustedes se tienen, y él, que los consagró un día con el santo Bautismo, los enriquece hoy y les da fuerza con un Sacramento peculiar para que se guarden mutua y perpetua fidelidad y puedan cumplir todas las obligaciones del Matrimonio. Por lo tanto, ante esta asamblea, les pregunto sobre su intención:`
              }
            />

            {/* Interrogatorio antes del consentimiento */}
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-[0.16em] text-[#9E1B1B] pt-2">
              {isEn ? 'Questions before the Consent' : 'Interrogatorio antes del consentimiento'}
            </h3>
            <p className="rubric">
              <Num n={n.escrutinio} />
              {isEn
                ? `Then ${ministerLabel} questions them about their freedom of choice, fidelity, and the acceptance and upbringing of children, and each answers individually:`
                : `Entonces ${ministerLabel} los interroga acerca de la libertad, la fidelidad y la aceptación y educación de los hijos, y cada uno de ellos responde:`}
            </p>
            <DialogueLine
              v={
                isEn
                  ? `${esposo} and ${esposa}, have you come here to enter into Marriage without coercion, freely and wholeheartedly?`
                  : `${esposo} y ${esposa}, ¿han venido aquí a contraer Matrimonio por su libre y plena voluntad y sin que nada ni nadie los presione?`
              }
              r={isEn ? 'I have.' : 'Sí, vengo libremente.'}
            />
            <DialogueLine
              v={
                isEn
                  ? 'Are you prepared, as you follow the path of Marriage, to love and honor each other for as long as you both shall live?'
                  : '¿Están dispuestos a ser fieles el uno al otro en el Matrimonio, durante toda la vida?'
              }
              r={isEn ? 'I am.' : 'Sí, estoy dispuesto(a).'}
            />
            <p className="rubric text-[13px]">
              {isEn
                ? 'The following question may be omitted if circumstances suggest this, for example, if the couple is advanced in years:'
                : 'La siguiente pregunta se puede omitir si las circunstancias lo aconsejan, por ejemplo, si los novios son de edad avanzada:'}
            </p>
            <DialogueLine
              v={
                isEn
                  ? 'Are you prepared to accept children lovingly from God and to bring them up according to the law of Christ and his Church?'
                  : '¿Están dispuestos a recibir de Dios, responsable y amorosamente, los hijos, y a educarlos según la ley de Cristo y de su Iglesia?'
              }
              r={isEn ? 'I am.' : 'Sí, estoy dispuesto(a).'}
            />

            <OrElseSeparator label={isEn ? 'Or (Brief Form):' : 'O bien:'} />
            <DialogueLine
              v={
                isEn
                  ? `${esposo} and ${esposa}, do you come to contract Marriage with complete freedom?`
                  : `${esposo} y ${esposa}, ¿vienen a contraer Matrimonio con entera libertad?`
              }
              r={isEn ? 'Yes.' : 'Sí.'}
            />
            <DialogueLine
              v={
                isEn
                  ? 'Do you promise to love and be faithful to one another for all your lives?'
                  : '¿Se comprometen a amarse y guardarse mutua fidelidad durante toda la vida?'
              }
              r={isEn ? 'Yes.' : 'Sí.'}
            />

            {/* Consentimiento */}
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-[0.16em] text-[#9E1B1B] pt-3">
              {isEn ? 'The Consent' : 'Consentimiento'}
            </h3>
            <p className="rubric">
              <Num n={n.consentimiento} />
              {isEn
                ? `The assembly stands. ${ministerLabel} invites the couple to declare their consent:`
                : `La comunidad se pone de pie. ${ministerLabel.charAt(0).toUpperCase() + ministerLabel.slice(1)} invita a los novios a expresar su consentimiento:`}
            </p>
            <p className="missal-text">
              {isEn
                ? 'Since it is your intention to enter the covenant of Holy Matrimony, join your right hands, and declare your consent before God and his Church.'
                : 'Así, pues, ya que quieren establecer entre ustedes la alianza santa del Matrimonio, unan sus manos y expresen su consentimiento delante de Dios y de su Iglesia.'}
            </p>
            <p className="rubric">
              {isEn
                ? 'Facing each other, they join their right hands.'
                : 'Los novios, vueltos el uno hacia el otro, unen sus manos.'}
            </p>

            {/* Fórmula 1 */}
            <div className="space-y-2.5 pl-4 border-l-2 border-[#9E1B1B]/45">
              <p className="missal-text">
                <span className="rubric font-bold mr-1.5">{isEn ? 'The Groom:' : 'El novio:'}</span>
                <RubricatedText
                  text={
                    isEn
                      ? `I, ${esposo}, take you, ${esposa}, to be my wife. I promise to be faithful to you, in good times and in bad, in sickness and in health, to love you and to honor you all the days of my life.`
                      : `Yo, ${esposo}, te acepto a ti, ${esposa}, como mi esposa y prometo serte fiel en las alegrías y en las penas, en la salud y en la enfermedad, y amarte y respetarte todos los días de mi vida.`
                  }
                />
              </p>
              <p className="missal-text">
                <span className="rubric font-bold mr-1.5">{isEn ? 'The Bride:' : 'La novia:'}</span>
                <RubricatedText
                  text={
                    isEn
                      ? `I, ${esposa}, take you, ${esposo}, to be my husband. I promise to be faithful to you, in good times and in bad, in sickness and in health, to love you and to honor you all the days of my life.`
                      : `Yo, ${esposa}, te acepto a ti, ${esposo}, como mi esposo y prometo serte fiel en las alegrías y en las penas, en la salud y en la enfermedad, y amarte y respetarte todos los días de mi vida.`
                  }
                />
              </p>
            </div>

            {/* Fórmula 2 (O bien) */}
            <OrElseSeparator label={isEn ? 'Or (Dialogue Formula):' : 'O bien:'} />
            <div className="space-y-1.5 pl-4 border-l border-[#B89758]/50">
              <p className="missal-text">
                <span className="rubric font-bold mr-1.5">{isEn ? 'Groom:' : 'El novio:'}</span>
                <RubricatedText text={isEn ? `${esposa}, will you be my wife?` : `${esposa}, ¿quieres ser mi esposa?`} />
              </p>
              <p className="missal-text">
                <span className="rubric font-bold mr-1.5">{isEn ? 'Bride:' : 'La novia:'}</span>
                {isEn ? 'Yes, I will.' : 'Sí, quiero.'}
              </p>
              <p className="missal-text">
                <span className="rubric font-bold mr-1.5">{isEn ? 'Bride:' : 'La novia:'}</span>
                <RubricatedText text={isEn ? `${esposo}, will you be my husband?` : `${esposo}, ¿quieres ser mi esposo?`} />
              </p>
              <p className="missal-text">
                <span className="rubric font-bold mr-1.5">{isEn ? 'Groom:' : 'El novio:'}</span>
                {isEn ? 'Yes, I will.' : 'Sí, quiero.'}
              </p>
              <p className="missal-text">
                <span className="rubric font-bold mr-1.5">{isEn ? 'Groom:' : 'El novio:'}</span>
                <RubricatedText
                  text={
                    isEn
                      ? `${esposa}, I take you as my wife and promise to love you faithfully all my life.`
                      : `${esposa}, yo te acepto como esposa y prometo amarte fielmente durante toda mi vida.`
                  }
                />
              </p>
              <p className="missal-text">
                <span className="rubric font-bold mr-1.5">{isEn ? 'Bride:' : 'La novia:'}</span>
                <RubricatedText
                  text={
                    isEn
                      ? `${esposo}, I take you as my husband and promise to love you faithfully all my life.`
                      : `${esposo}, yo te acepto como esposo y prometo amarte fielmente durante toda mi vida.`
                  }
                />
              </p>
            </div>

            {/* Fórmula 3 (Tradicional CEM) */}
            <OrElseSeparator label={isEn ? 'Or (Traditional CEM Formula):' : 'O bien:'} />
            <div className="space-y-2 pl-4 border-l border-[#B89758]/50">
              <p className="missal-text">
                <span className="rubric font-bold mr-1.5">{isEn ? 'Groom:' : 'El novio:'}</span>
                <RubricatedText
                  text={
                    isEn
                      ? `I, ${esposo}, take you, ${esposa}, as my wife, and give myself to you as your lawful husband, as commanded by Holy Mother the Catholic Church.`
                      : `Yo, ${esposo}, te acepto a ti, ${esposa}, como esposa y me entrego a ti como tu legítimo esposo, según lo manda la santa Madre Iglesia católica.`
                  }
                />
              </p>
              <p className="missal-text">
                <span className="rubric font-bold mr-1.5">{isEn ? 'Bride:' : 'La novia:'}</span>
                <RubricatedText
                  text={
                    isEn
                      ? `I, ${esposa}, take you, ${esposo}, as my husband, and give myself to you as your lawful wife, as commanded by Holy Mother the Catholic Church.`
                      : `Yo, ${esposa}, te acepto a ti, ${esposo}, como esposo y me entrego a ti como tu legítima esposa, según lo manda la santa Madre Iglesia católica.`
                  }
                />
              </p>
            </div>

            {/* Interrogatorio del Consentimiento */}
            <p className="rubric pt-2">
              <Num n={n.consentimientoInt} />
              {isEn
                ? `If it seems more appropriate, ${ministerLabel} may obtain the consent of the contracting parties through questions:`
                : `Si parece más oportuno, ${ministerLabel} puede solicitar el consentimiento de los contrayentes por medio de un interrogatorio:`}
            </p>
            <DialogueLine
              v={
                isEn
                  ? `${esposo}, do you take ${esposa} to be your wife? Do you promise to be faithful to her in good times and in bad, in sickness and in health, to love her and to honor her all the days of your life?`
                  : `${esposo}, ¿aceptas a ${esposa} como esposa, y prometes serle fiel en las alegrías y en las penas, en la salud y en la enfermedad, y amarla y respetarla todos los días de tu vida?`
              }
              r={isEn ? 'I do.' : 'Sí, la acepto.'}
            />
            <DialogueLine
              v={
                isEn
                  ? `${esposa}, do you take ${esposo} to be your husband? Do you promise to be faithful to him in good times and in bad, in sickness and in health, to love him and to honor him all the days of your life?`
                  : `${esposa}, ¿aceptas a ${esposo} como esposo, y prometes serle fiel en las alegrías y en las penas, en la salud y en la enfermedad, y amarlo y respetarlo todos los días de tu vida?`
              }
              r={isEn ? 'I do.' : 'Sí, lo acepto.'}
            />

            {/* Confirmación del consentimiento */}
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-[0.16em] text-[#9E1B1B] pt-2">
              {isEn ? 'Reception of the Consent' : 'Confirmación del consentimiento'}
            </h3>
            <p className="rubric">
              <Num n={n.confirmacion} />
              {isLay
                ? isEn
                  ? 'Then the Lay Assistant receiving the consent says:'
                  : 'Luego el asistente que recibe el consentimiento de los esposos, dice:'
                : isEn
                  ? `Then ${ministerLabel}, extending his hand over the joined hands of the couple, says:`
                  : `Luego ${ministerLabel} que recibe el consentimiento, extendiendo la mano sobre las manos unidas de los esposos, dice:`}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? 'May the Lord in his kindness strengthen the consent you have declared before the Church, and graciously bring to fulfillment his blessing within you. What God joins together, let no one put asunder.'
                  : 'El Señor confirme con su bondad este consentimiento que han manifestado ante la Iglesia y cumpla en ustedes su bendición. Y lo que Dios acaba de unir, que nunca lo separe el hombre.'
              }
            />
            <OrElseSeparator label={isEn ? 'Or:' : 'O bien:'} />
            <p className="missal-text">
              {isEn
                ? 'May the God of Abraham, the God of Isaac, the God of Jacob, the God who joined together our first parents in paradise, strengthen and bless in Christ the consent you have declared before the Church, so that what God joins together, no one may put asunder.'
                : 'El Dios de Abraham, el Dios de Isaac, el Dios de Jacob, el Dios que unió a nuestros primeros padres en el paraíso, confirme este consentimiento mutuo que ustedes han manifestado ante la Iglesia y, en Cristo, les otorgue su bendición, de manera que lo que Dios ha unido, nunca lo separe el hombre.'}
            </p>

            <p className="rubric">
              <Num n={n.aclamacion} />
              {isEn ? `${ministerLabel} invites those present to praise God:` : `${ministerLabel.charAt(0).toUpperCase() + ministerLabel.slice(1)} invita a los presentes a alabar a Dios:`}
            </p>
            <DialogueLine
              v={isEn ? 'Let us bless the Lord.' : 'Bendigamos al Señor.'}
              r={
                isEn
                  ? 'Thanks be to God. (Or: Amen. Another acclamation may be used.)'
                  : 'Demos gracias a Dios. (O bien: Amén. Puede utilizarse otra aclamación.)'
              }
            />
            <p className="rubric">
              {isEn ? 'After the acclamation, the assembly sits.' : 'Terminada la aclamación, la comunidad se sienta.'}{' '}
              <Num n={n.velo} />
              {isEn
                ? 'At this moment, according to local custom, the husband lifts the veil covering his wife’s face.'
                : 'En este momento, según las costumbres del lugar, el esposo levanta el velo con el que la esposa cubre su rostro.'}
            </p>
          </section>

          {/* ----------------------------------------------------------------
              IV. BENDICIÓN Y ENTREGA DE ANILLOS, ARRAS Y BIBLIA
             ---------------------------------------------------------------- */}
          <section id="mat-signos" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={
                isEn
                  ? 'IV. Blessing & Giving of Rings, Arras & Bible'
                  : 'IV. Bendición y Entrega de Anillos, Arras y Biblia'
              }
              vigilia={vigilia}
            />

            {!isLay ? (
              <>
                <p className="rubric font-bold">
                  <Num n={n.anillosModoA} />
                  {isEn
                    ? 'Mode A: Blessing and giving of rings and arras together.'
                    : 'Modo A: Bendición y entrega de anillos y arras, unidos.'}
                  {padrinosAnillos || padrinosArras
                    ? ` (${[padrinosAnillos, padrinosArras].filter(Boolean).join(' · ')})`
                    : ''}
                </p>
                <p className="missal-text">
                  <RubricatedText
                    text={
                      isEn
                        ? `Bless, ✠ O Lord, these your servants ${esposo} and ${esposa}, and sanctify them in your love, and may these rings and arras, symbols of fidelity and mutual help, always remind them of their affection for one another. Through Christ our Lord.`
                        : `Bendice ✠, Señor, a estos hijos tuyos, ${esposo} y ${esposa}, y santifícalos en tu amor, y que estos anillos y estas arras, símbolos de fidelidad y de ayuda mutua, les recuerden siempre el cariño que se tienen. Por Jesucristo, nuestro Señor.`
                    }
                  />
                </p>
                <p className="missal-text">
                  <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>

                <OrElseSeparator
                  label={
                    isEn
                      ? `${n.anillosModoB}. Mode B: Blessing of rings and arras separately`
                      : `${n.anillosModoB}. Modo B: Bendición y entrega de anillos y arras, por separado`
                  }
                />
                <p className="rubric font-bold">{isEn ? '1. Rings' : '1. Anillos'}</p>
                <p className="missal-text">
                  <RubricatedText
                    text={
                      isEn
                        ? 'May the Lord bless ✠ these rings, which you give to each other as the sign of your love and fidelity. Through Christ our Lord.'
                        : 'El Señor bendiga ✠ estos anillos que van a entregarse el uno al otro en señal de amor y de fidelidad. Por Jesucristo, nuestro Señor.'
                    }
                  />
                </p>
                <p className="missal-text">
                  <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>
                <OrElseSeparator label={isEn ? 'Or:' : 'O bien:'} />
                <p className="missal-text">
                  <RubricatedText
                    text={
                      isEn
                        ? 'Bless, O Lord, these rings which we bless ✠ in your name, so that those who wear them may remain entirely faithful to each other, abide in peace and in your will, and live always in mutual charity. Through Christ our Lord.'
                        : 'Envía, Señor, tu bendición sobre estos anillos que bendecimos ✠ en tu nombre, para que quienes los van a llevar se guarden absoluta fidelidad, gocen de la paz que da el cumplir tu voluntad y vivan siempre amándose mutuamente. Por Jesucristo, nuestro Señor.'
                    }
                  />
                </p>
                <p className="missal-text">
                  <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>
              </>
            ) : (
              <>
                <p className="rubric">
                  <Num n={224} />
                  {isEn
                    ? '1. Rings — The Lay Assistant, with hands joined (without tracing the Sign of the Cross), says:'
                    : '1. Anillos — El asistente, con las manos juntas, dice esta oración:'}
                </p>
                <p className="missal-text">
                  {isEn
                    ? 'May the Lord bless these rings, which you are about to give each other as a sign of love and fidelity.'
                    : 'El Señor bendiga estos anillos que van a entregarse el uno al otro en señal de amor y de fidelidad.'}
                </p>
                <p className="missal-text">
                  <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>
              </>
            )}

            <p className="rubric">
              {isLay && <Num n={225} />}
              {isEn
                ? 'If appropriate, the rings are sprinkled with holy water and given to the spouses. The husband places the ring on his wife’s ring finger, saying:'
                : 'Si es oportuno, rocía los anillos con agua bendita y los entrega a los esposos. El esposo coloca en el dedo anular de la esposa el anillo a ella destinado, diciendo:'}
            </p>
            <p className="missal-text pl-4 border-l-2 border-[#9E1B1B]/40">
              <RubricatedText
                text={
                  isEn
                    ? `${esposa}, receive this ring as a sign of my love and fidelity. In the name of the Father, and of the Son, and of the Holy Spirit.`
                    : `${esposa}, recibe este anillo como signo de mi amor y de que siempre te seré fiel. En el nombre del Padre, y del Hijo, y del Espíritu Santo.`
                }
              />
            </p>
            <p className="rubric">
              {isEn
                ? 'Likewise, the wife places the ring on her husband’s ring finger, saying:'
                : 'De la misma manera, la esposa coloca en el dedo anular del esposo el anillo a él destinado, diciendo:'}
            </p>
            <p className="missal-text pl-4 border-l-2 border-[#9E1B1B]/40">
              <RubricatedText
                text={
                  isEn
                    ? `${esposo}, receive this ring as a sign of my love and fidelity. In the name of the Father, and of the Son, and of the Holy Spirit.`
                    : `${esposo}, recibe este anillo como signo de mi amor y de que siempre te seré fiel. En el nombre del Padre, y del Hijo, y del Espíritu Santo.`
                }
              />
            </p>

            {/* Arras */}
            <p className="rubric font-bold pt-2">
              {isLay && <Num n={226} />}
              {isEn ? '2. Arras (Wedding Coins)' : '2. Arras'}
              {padrinosArras ? ` · ${padrinosArras}` : ''}
            </p>
            <p className="missal-text">
              <RubricatedText
                text={
                  isLay
                    ? isEn
                      ? `May the Lord bless these arras that ${esposo} and ${esposa} give to one another, and pour out upon them the abundance of his blessings.`
                      : `El Señor bendiga estas arras, que ${esposo} y ${esposa} se entregan, y derrama sobre ellos la abundancia de tus bienes.`
                    : isEn
                      ? `Bless, ✠ O Lord, these arras that ${esposo} and ${esposa} give to one another, and pour out upon them the abundance of your good gifts.`
                      : `Bendice ✠, Señor, estas arras, que ${esposo} y ${esposa} se entregan, y derrama sobre ellos la abundancia de tus bienes.`
                }
              />
            </p>
            <p className="rubric">
              {isEn
                ? 'The husband takes the arras between his joined hands and gives them to his wife, who receives them with both hands cupped beneath his, and they say:'
                : 'El esposo toma las arras y, teniéndolas entre las manos juntas, las entrega a la esposa, que las recibe con las dos manos debajo de las de su esposo, y dicen:'}
            </p>
            <div className="space-y-1.5 pl-4 border-l-2 border-[#B89758]/60">
              <p className="missal-text">
                <span className="rubric font-bold mr-1.5">{isEn ? 'Husband:' : 'El esposo:'}</span>
                <RubricatedText
                  text={
                    isEn
                      ? `${esposa}, receive also these arras as a pledge of God’s blessing and of my care that nothing necessary be lacking in our home.`
                      : `${esposa}, recibe también estas arras como prenda de la bendición de Dios y del cuidado que tendré de que no falte lo necesario en nuestro hogar.`
                  }
                />
              </p>
              <p className="missal-text">
                <span className="rubric font-bold mr-1.5">{isEn ? 'Wife:' : 'La esposa:'}</span>
                <RubricatedText
                  text={
                    isEn
                      ? `${esposo}, I receive them as a pledge of God’s blessing and as a sign of the goods we are to share.`
                      : `${esposo}, yo las recibo como prenda de la bendición de Dios y en señal de los bienes que vamos a compartir.`
                  }
                />
              </p>
            </div>

            {/* Entrega de la Sagrada Biblia */}
            {!isLay && (
              <div className="pl-4 border-l-2 border-[#B89758]/60 space-y-1.5 my-3">
                <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.18em] text-[#9E1B1B]">
                  ❖ {isEn ? 'Presentation of the Holy Bible' : 'Entrega de la Sagrada Biblia'}
                </p>
                <p className="rubric text-[13px]">
                  {isEn
                    ? 'According to local custom, at this moment the presider may present the Bible to the spouses with these or similar words:'
                    : 'Según la costumbre de algunos lugares, en este momento el que preside puede hacer la entrega de la Biblia a los esposos con estas o semejantes palabras:'}
                </p>
                <p className="missal-text">
                  {isEn
                    ? 'Receive the book of Sacred Scripture, which contains the Word of God. May this Word be a source of light and life on the path you begin today as Christian spouses.'
                    : 'Reciban el libro de la Sagrada Escritura, que contiene la Palabra de Dios. Que esta Palabra sea fuente de luz y de vida en el camino que hoy emprenden como esposos cristianos.'}
                </p>
              </div>
            )}

            <p className="rubric">
              <Num n={n.canto} />
              {isEn
                ? 'Then the whole community may sing a hymn or canticle of praise.'
                : 'Entonces toda la comunidad puede entonar un himno o un canto de alabanza.'}
            </p>
          </section>

          {/* ----------------------------------------------------------------
              V. ORACIÓN UNIVERSAL (+ CREDO Y LAZO)
             ---------------------------------------------------------------- */}
          <section id="mat-preces" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'V. Universal Prayer' : 'V. Oración Universal'}
              vigilia={vigilia}
            />

            <p className="rubric">
              <Num n={n.oracionUniversal} />
              {chapter === 'cap1'
                ? isEn
                  ? 'The Universal Prayer follows in the usual manner.'
                  : 'Luego se hace, en la forma acostumbrada, la Oración universal.'
                : isEn
                  ? 'The Universal Prayer follows. When Holy Communion is distributed, the Nuptial Blessing follows immediately (omitting the concluding collect). When Holy Communion is not distributed, the Lord’s Prayer follows immediately and then the Nuptial Blessing.'
                  : 'Luego se hace la Oración universal. Cuando se distribuye la sagrada Comunión, sigue inmediatamente la Bendición nupcial (omitiendo la oración conclusiva habitual). Cuando no se distribuye la sagrada Comunión, sigue el Padrenuestro, luego la Bendición nupcial y la Bendición final.'}
            </p>

            {(() => {
              const ou = chapter === 'cap1' ? form.oracionUniversal : ORACION_UNIVERSAL_SIN_MISA;
              return (
                <div className="space-y-3">
                  <p className="missal-text">
                    <RubricatedText text={pick(ou.intro)} />
                  </p>
                  <p className="rubric">
                    <span className="text-[#9E1B1B] font-bold not-italic mr-1">℟.</span>
                    {isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'}
                  </p>
                  <ol className="space-y-2 list-decimal pl-6 missal-text">
                    {ou.peticiones.map((pet, idx) => (
                      <li key={idx}>
                        <RubricatedText
                          text={fill(isEn ? pet.en : pet.es)}
                        />{' '}
                        <span className="text-[#9E1B1B] font-bold">℟.</span>
                      </li>
                    ))}
                  </ol>
                  {chapter === 'cap1' && (
                    <>
                      <p className="missal-text pt-1">
                        <RubricatedText text={pick(form.oracionUniversal.conclusion)} />
                      </p>
                      <p className="missal-text">
                        <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
                        {isEn ? 'Amen.' : 'Amén.'}
                      </p>
                      <p className="rubric">
                        {isEn
                          ? 'Then, if the rubrics prescribe it, the Creed is said. After the Universal Prayer (or Creed), the lazo may be placed on the kneeling couple, or this may be reserved for the Nuptial Blessing.'
                          : 'Después, si las rúbricas lo prescriben, se dice el Credo. Al terminar la Oración universal o el Credo, cuando se dice, se pone el lazo a los esposos estando ellos de rodillas, pero esto puede reservarse para la Bendición nupcial.'}
                      </p>
                    </>
                  )}
                </div>
              );
            })()}
          </section>

          {/* ----------------------------------------------------------------
              VI. LITURGIA EUCARÍSTICA / BENDICIÓN NUPCIAL / CONCLUSIÓN
             ---------------------------------------------------------------- */}
          <section id="mat-bendicion" className="space-y-5 scroll-mt-24">
            {/* ========== CAPÍTULO I · DENTRO DE LA MISA ========== */}
            {chapter === 'cap1' && (
              <>
                <MissalDivider
                  symbol="✠"
                  label={isEn ? 'VI. Liturgy of the Eucharist' : 'VI. Liturgia Eucarística'}
                  vigilia={vigilia}
                />
                <p className="rubric">
                  <Num n={n.ofrendasRubrica} />
                  {isEn
                    ? 'At the Preparation of the Gifts, the husband and wife may bring the bread and wine to the altar, if appropriate.'
                    : 'En la preparación de los dones, el esposo y la esposa pueden llevar el pan y el vino al altar, si es oportuno.'}
                </p>

                <p className="rubric">
                  <Num n={n.ofrendas} />
                  {isEn ? 'Prayer over the Offerings:' : 'Oración sobre las ofrendas:'}
                </p>
                <MissalParagraph vigilia={vigilia} text={pick(form.ofrendas)} />
                <p className="missal-text">
                  <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>

                {/* Prefacio propio del Formulario */}
                <p className="rubric">
                  <Num n={n.prefacio} />
                  {pick(form.prefacio.titulo)}
                </p>
                <DialogueLine
                  v={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
                  r={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
                />
                <DialogueLine
                  v={isEn ? 'Lift up your hearts.' : 'Levantemos el corazón.'}
                  r={isEn ? 'We lift them up to the Lord.' : 'Lo tenemos levantado hacia el Señor.'}
                />
                <DialogueLine
                  v={isEn ? 'Let us give thanks to the Lord our God.' : 'Demos gracias al Señor, nuestro Dios.'}
                  r={isEn ? 'It is right and just.' : 'Es justo y necesario.'}
                />
                <MissalParagraph vigilia={vigilia} text={pick(form.prefacio.texto)} />
                <p className="missal-text italic">
                  {isEn ? 'Holy, Holy, Holy Lord God of hosts…' : 'Santo, Santo, Santo…'}
                </p>
                <p className="rubric">
                  <Num n={n.conmemoracion} />
                  {isEn
                    ? 'In the Eucharistic Prayer, commemoration is made of the newly married couple using the proper insertion (n. 284).'
                    : 'En la Plegaria eucarística se hace conmemoración de los nuevos esposos, empleando la fórmula prevista en el n. 284 para cada Plegaria.'}
                </p>

                {/* Bendición Nupcial dentro de la Misa */}
                <MissalDivider
                  symbol="✠"
                  label={isEn ? 'Nuptial Blessing' : 'Bendición Nupcial'}
                  vigilia={vigilia}
                />
                <p className="rubric">
                  <Num n={n.bendicionIntroRub} />
                  {isEn
                    ? 'After the Lord’s Prayer, omitting “Deliver us, Lord”, the Priest stands facing the bride and groom and invokes God’s blessing upon them, which is never omitted. Words in brackets may be omitted if the spouses do not communicate or if advanced in age.'
                    : 'Dicho el Padre nuestro y omitiendo «Líbranos de todos los males», el sacerdote, de pie y vuelto hacia el esposo y la esposa, invoca sobre ellos la bendición de Dios, lo cual nunca se omite. Las palabras entre corchetes pueden omitirse si los esposos no comulgan o si son de edad avanzada.'}{' '}
                  <Num n={n.arrodillan} />
                  {isEn
                    ? 'The bride and groom approach the altar or remain at their place and kneel.'
                    : 'Los esposos se acercan al altar o, según la oportunidad, permanecen en su lugar, y se arrodillan.'}
                </p>

                {renderLazoBlock()}

                <p className="rubric">
                  <Num n={n.bendicionInvitacion} />
                  {isEn
                    ? 'With hands joined, the Priest invites those present to pray:'
                    : 'El sacerdote, con las manos juntas, invita a los presentes a orar:'}
                </p>
                <p className="missal-text">
                  <RubricatedText text={pick(form.bendicionInvitacion)} />
                </p>
                <p className="rubric">
                  {isEn
                    ? 'All pray in silence for a brief time.'
                    : 'Y todos oran en silencio durante un breve espacio de tiempo.'}
                </p>

                <p className="rubric">
                  <Num n={n.bendicionOracion} />
                  {isEn
                    ? 'Then, with hands extended over the bride and groom, the Priest continues:'
                    : 'Luego el sacerdote, con las manos extendidas sobre los esposos, continúa:'}
                </p>
                <MissalParagraph vigilia={vigilia} text={pick(form.bendicionNupcial)} />
                <p className="missal-text">
                  <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>

                <p className="rubric">
                  <Num n={n.seLevantan} />
                  {isEn
                    ? 'After the Nuptial Blessing, the lazo is removed and the spouses stand.'
                    : 'Terminada la Bendición nupcial, retirado el lazo, los esposos se ponen de pie.'}{' '}
                  <Num n={n.paz} />
                  {isEn
                    ? 'Omitting the prayer “Lord Jesus Christ”, the Priest says: “The peace of the Lord be with you always”, and all exchange a sign of peace.'
                    : 'A continuación, omitiendo la oración «Señor Jesucristo», se dice «La paz del Señor esté con ustedes». Entonces los esposos y todos se intercambian un signo de paz y de caridad.'}{' '}
                  <Num n={n.dosEspecies} />
                  {isEn
                    ? 'The spouses, their parents, witnesses, and relatives may receive Communion under both kinds.'
                    : 'Los esposos y sus padres, los testigos y los parientes pueden recibir la comunión bajo las dos especies.'}
                </p>

                <p className="rubric">
                  <Num n={n.poscomunion} />
                  {isEn ? 'Prayer after Communion:' : 'Oración después de la Comunión:'}
                </p>
                <p className="missal-text font-semibold">{isEn ? 'Let us pray.' : 'Oremos.'}</p>
                <MissalParagraph vigilia={vigilia} text={pick(form.poscomunion)} />
                <p className="missal-text">
                  <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>

                <MissalDivider
                  symbol="✠"
                  label={isEn ? 'Concluding Rite' : 'Rito de Conclusión'}
                  vigilia={vigilia}
                />
                {renderEntregaRamo()}

                <p className="rubric">
                  <Num n={n.bendicionFinal} />
                  {isEn
                    ? 'At the end of Mass, the Priest blesses the bride and groom and the people:'
                    : 'Al final de la Misa el sacerdote bendice a los esposos y al pueblo, diciendo:'}
                </p>
                <DialogueLine
                  v={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
                  r={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
                />
                {form.bendicionFinal.triple.map((b, i) => (
                  <DialogueLine key={i} v={pick(b)} r={isEn ? 'Amen.' : 'Amén.'} />
                ))}
                <DialogueLine
                  v={
                    isEn
                      ? 'And may almighty God bless all of you, who are gathered here, the Father, and the Son, ✠ and the Holy Spirit.'
                      : 'Y que a todos ustedes, los aquí presentes, los bendiga Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo.'
                  }
                  r={isEn ? 'Amen.' : 'Amén.'}
                />
                <p className="rubric">
                  <Num n={n.acta} />
                  {isEn
                    ? 'After Mass, the witnesses and the Priest sign the marriage record. This may be done in the sacristy or in the presence of the people, but never on the altar.'
                    : 'Terminada la Misa, los testigos y el sacerdote firman el acta de Matrimonio. El acto de firmar puede hacerse en la sacristía o en presencia del pueblo; pero no debe hacerse sobre el altar.'}
                </p>
              </>
            )}

            {/* ========== CAPÍTULO II · FUERA DE LA MISA ========== */}
            {chapter === 'cap2' && (
              <>
                {modoSinMisa === 'B' && (
                  <>
                    <MissalDivider
                      symbol="✠"
                      label={isEn ? 'The Lord’s Prayer (Mode B · No Communion)' : 'Padre Nuestro (Modo B · Sin Comunión)'}
                      vigilia={vigilia}
                    />
                    <p className="rubric">
                      {isEn
                        ? 'When Holy Communion is not distributed, the Lord’s Prayer is said immediately after the Universal Prayer, followed by the Nuptial Blessing and Final Blessing.'
                        : 'Cuando no se distribuye la sagrada Comunión, terminada la Oración universal sigue el Padre nuestro, luego la Bendición nupcial y la Bendición final.'}
                    </p>
                    <OurFatherBlock lang={lang} />
                  </>
                )}

                <MissalDivider
                  symbol="✠"
                  label={isEn ? 'VI. Nuptial Blessing' : 'VI. Bendición Nupcial'}
                  vigilia={vigilia}
                />
                <p className="rubric">
                  <Num n={195} />
                  {isEn
                    ? 'The spouses remain at their place and kneel.'
                    : 'Los esposos permanecen en su lugar, y se arrodillan.'}
                </p>
                {renderLazoBlock()}

                <p className="rubric">
                  {isEn
                    ? 'Then the minister continues, with hands joined:'
                    : 'Entonces el ministro continúa, con las manos juntas:'}
                </p>
                <p className="missal-text">
                  {isEn
                    ? 'Now, dear brothers and sisters, let us humbly ask the Lord to pour out the grace of his blessing upon these spouses, and may he who consecrated them in the Sacrament of Matrimony accompany them always with his loving protection.'
                    : 'Ahora, queridos hermanos, pidamos humildemente al Señor que derrame la gracia de su bendición sobre estos esposos, y el que los ha consagrado con el sacramento del Matrimonio los acompañe siempre con su bondadosa protección.'}
                </p>
                <OrElseSeparator label={isEn ? 'Or:' : 'O bien:'} />
                <p className="missal-text">{pick(MATRIMONIO_FORMULARIOS.C.bendicionInvitacion)}</p>
                <p className="missal-text">{pick(MATRIMONIO_FORMULARIOS.B.bendicionInvitacion)}</p>
                <p className="rubric">
                  {isEn ? 'All pray in silence for a brief time.' : 'Y todos oran en silencio durante un breve espacio de tiempo.'}
                </p>

                <p className="rubric">
                  <Num n={196} />
                  {isEn
                    ? 'Then the Priest (or Deacon), with hands extended over the spouses, says one of the 3 official Nuptial Blessings:'
                    : 'Luego el sacerdote (o el diácono), con las manos extendidas sobre los esposos, dice una de las 3 fórmulas de Bendición nupcial:'}
                </p>
                <div className="no-print flex flex-wrap gap-x-4 gap-y-1 text-sm pb-1">
                  {(['A', 'B', 'C'] as const).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setFormId(id)}
                      className={tabClass(formId === id)}
                    >
                      {isEn ? `Formula ${id}` : `Fórmula ${id}`}
                    </button>
                  ))}
                </div>
                <MissalParagraph vigilia={vigilia} text={pick(MATRIMONIO_FORMULARIOS[formId].bendicionNupcial)} />
                <p className="missal-text">
                  <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
                  {isEn ? 'Amen.' : 'Amén.'}
                </p>
                <p className="rubric">
                  {isEn
                    ? 'After the Nuptial Blessing, the lazo is removed and the spouses stand.'
                    : 'Terminada la Bendición nupcial, retirado el lazo, los esposos se ponen de pie.'}
                </p>

                {modoSinMisa === 'A' ? (
                  <>
                    {renderCommunionOutsideMass(197, false)}
                    <MissalDivider
                      symbol="✠"
                      label={isEn ? 'Concluding Rite (Mode A)' : 'Rito de Conclusión (Modo A)'}
                      vigilia={vigilia}
                    />
                    {renderEntregaRamo()}
                    <p className="rubric">
                      <Num n={205} />
                      {isEn
                        ? 'The rite concludes with the simple blessing or with the solemn blessing of the spouses:'
                        : 'El rito concluye con la bendición sencilla o con la bendición solemne de los esposos y del pueblo:'}
                    </p>
                    <DialogueLine
                      v={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
                      r={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
                    />
                    {MATRIMONIO_FORMULARIOS.A.bendicionFinal.triple.map((b, i) => (
                      <DialogueLine key={i} v={pick(b)} r={isEn ? 'Amen.' : 'Amén.'} />
                    ))}
                    <DialogueLine
                      v={
                        isEn
                          ? 'And may almighty God bless all of you, who are gathered here, the Father, and the Son, ✠ and the Holy Spirit.'
                          : 'Y que a todos ustedes, los aquí presentes, los bendiga Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo.'
                      }
                      r={isEn ? 'Amen.' : 'Amén.'}
                    />
                    <p className="rubric">
                      <Num n={206} />
                      {isEn
                        ? 'After the celebration, the witnesses and the Priest (or Deacon) sign the marriage record (never on the altar).'
                        : 'Terminada la celebración, los testigos y el sacerdote (o el diácono) firman el acta de Matrimonio (en la sacristía o ante el pueblo, nunca sobre el altar).'}
                    </p>
                  </>
                ) : (
                  <>
                    <MissalDivider
                      symbol="✠"
                      label={isEn ? 'Concluding Rite (Mode B)' : 'Rito de Conclusión (Modo B)'}
                      vigilia={vigilia}
                    />
                    {renderEntregaRamo()}
                    <p className="rubric">
                      <Num n={207} />
                      {isEn
                        ? 'Then the Priest (or Deacon) blesses the people, saying:'
                        : 'Enseguida, el sacerdote (o el diácono) bendice al pueblo diciendo:'}
                    </p>
                    <DialogueLine
                      v={
                        isEn
                          ? 'May almighty God bless all of you, who are gathered here, the Father, and the Son, ✠ and the Holy Spirit.'
                          : 'Y que a todos ustedes, los aquí presentes, los bendiga Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo.'
                      }
                      r={isEn ? 'Amen.' : 'Amén.'}
                    />
                    <p className="rubric">
                      {isEn
                        ? 'It is advisable to end the celebration with a suitable hymn.'
                        : 'Es aconsejable terminar la celebración con un canto adecuado.'}{' '}
                      <Num n={208} />
                      {isEn
                        ? 'After the celebration, the witnesses and the minister sign the marriage record (never on the altar).'
                        : 'Terminada la celebración, los testigos y el sacerdote (o el diácono) firman el acta de Matrimonio (nunca sobre el altar).'}
                    </p>
                  </>
                )}
              </>
            )}

            {/* ========== CAPÍTULO III · ANTE UN ASISTENTE LAICO ========== */}
            {chapter === 'cap3' && (
              <>
                {modoSinMisa === 'A' ? (
                  <>
                    <MissalDivider
                      symbol="✠"
                      label={isEn ? 'VI. Nuptial Blessing (Mode A)' : 'VI. Bendición Nupcial (Modo A)'}
                      vigilia={vigilia}
                    />
                    <p className="rubric">
                      <Num n={229} />
                      {isEn
                        ? 'When Holy Communion is distributed, the Nuptial Blessing follows immediately.'
                        : 'Cuando se distribuye la sagrada Comunión, sigue inmediatamente la Bendición nupcial.'}{' '}
                      <Num n={230} />
                      {isEn
                        ? 'The spouses remain at their place and kneel.'
                        : 'Los esposos permanecen en su lugar, y se arrodillan.'}
                    </p>
                    {renderLazoBlock()}
                    {renderLayNuptialBlessing(231, 232)}
                    <p className="rubric">
                      <Num n={233} />
                      {isEn
                        ? 'After the Nuptial Blessing, the lazo is removed and the spouses stand.'
                        : 'Terminada la Bendición nupcial, ya sin lazo, los esposos se ponen de pie.'}
                    </p>
                    {renderCommunionOutsideMass(234, true)}
                  </>
                ) : (
                  <>
                    <MissalDivider
                      symbol="✠"
                      label={isEn ? 'VI. Lord’s Prayer & Nuptial Blessing (Mode B)' : 'VI. Padrenuestro y Bendición Nupcial (Modo B)'}
                      vigilia={vigilia}
                    />
                    <p className="rubric">
                      <Num n={243} />
                      {isEn
                        ? 'When Holy Communion is not distributed, after the Universal Prayer the Lord’s Prayer is said:'
                        : 'Cuando no se distribuye la sagrada Comunión, terminadas las peticiones de la Oración universal, se dice el Padrenuestro:'}
                    </p>
                    <OurFatherBlock lang={lang} />
                    <p className="rubric">
                      <Num n={244} />
                      {isEn
                        ? 'The Nuptial Blessing follows. The spouses remain at their place and kneel.'
                        : 'Sigue la Bendición nupcial. Los esposos permanecen en su lugar, y se arrodillan.'}
                    </p>
                    {renderLazoBlock()}
                    {renderLayNuptialBlessing(245, 246)}
                    <p className="rubric">
                      <Num n={247} />
                      {isEn
                        ? 'After the Nuptial Blessing, the lazo is removed and the spouses stand.'
                        : 'Terminada la Bendición nupcial, ya sin lazo, los esposos se ponen de pie.'}
                    </p>
                  </>
                )}

                <MissalDivider
                  symbol="✠"
                  label={isEn ? 'Concluding Rite' : 'Rito de Conclusión'}
                  vigilia={vigilia}
                />
                {renderEntregaRamo()}
                <p className="rubric">
                  <Num n={248} />
                  {isEn
                    ? 'The Lay Assistant concludes the rite, signing himself with the Sign of the Cross and saying:'
                    : 'El asistente concluye el rito santiguándose y diciendo:'}
                </p>
                <DialogueLine
                  v={
                    isEn
                      ? 'May God fill our faith with joy and peace. May the peace of Christ reign in our hearts. May the Holy Spirit pour his gifts upon us.'
                      : 'Que Dios colme nuestra fe de alegría y de paz. Que la paz de Cristo reine en nuestro corazón. Que el Espíritu Santo derrame en nosotros sus dones.'
                  }
                  r={isEn ? 'Amen.' : 'Amén.'}
                />
                <p className="rubric">
                  <Num n={249} />
                  {isEn
                    ? 'After the celebration, the witnesses and the Lay Assistant sign the marriage record (in the sacristy or before the people, never on the altar).'
                    : 'Terminada la celebración, los testigos y el asistente firman el acta de Matrimonio. El acto de firmar puede hacerse en la sacristía o en presencia del pueblo; pero no debe hacerse sobre el altar.'}
                </p>
              </>
            )}
          </section>
        </>
      )}
    </div>
  );
};
