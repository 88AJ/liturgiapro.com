import React, { useEffect, useState } from 'react';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { DialogueLine } from './SacramentosInlineRites';
import { RiteSummaryNav, OrElseSeparator } from './BendicionalRites';
import { OrdenParams, OrdenRiteBody } from './SacramentosPastoralRites';
import {
  INTRO_GENERAL_ORDENES,
  LETANIA_ORDENACIONES,
  BISHOP_PROMISES,
  PRIEST_PROMISES,
  DEACON_PROMISES,
} from '../../data/ordenRitualData';
import {
  PLEGARIAS_ORDENACION,
  BENDICIONES_ORDENACION,
} from '../../data/ordenPlegariasData';

interface OrdenRitualViewProps {
  data: OrdenParams;
  lang?: 'es' | 'en';
  vigilia?: boolean;
}

type OrdenTab = 'episcopado' | 'presbiterado' | 'diaconado' | 'intro' | 'ministros';

const Num: React.FC<{ n: number | string }> = ({ n }) => (
  <span className="font-cinzel font-bold not-italic text-[#9E1B1B] mr-1.5">{n}.</span>
);

/**
 * Ritual de Órdenes (Pontificale Romanum · CEM México / USCCB · nn. 1–247).
 * Incluye íntegramente:
 *   - Introducción General (nn. 1–11)
 *   - Cap. I: Ordenación del Obispo — Un Obispo (nn. 12–64) y Varios Obispos (nn. 66–100)
 *   - Cap. II: Ordenación de Presbíteros — Varios (nn. 101–144) y Un Solo Presbítero (nn. 145–172)
 *   - Cap. III: Ordenación de Diáconos — Varios (nn. 173–219) y Un Solo Diácono (nn. 220–247)
 *   - Envío de Ministros Extraordinarios (apéndice parroquial)
 */
export const OrdenRitualView: React.FC<OrdenRitualViewProps> = ({
  data,
  lang = 'es',
  vigilia = false,
}) => {
  const isEn = lang === 'en';
  const [tab, setTab] = useState<OrdenTab>(data.tipoMinisterio || 'presbiterado');
  const [plural, setPlural] = useState<boolean>(false);
  const [diaconoEstado, setDiaconoEstado] = useState<'celibe' | 'casado' | 'mixto'>('celibe');
  const [epIntercesion, setEpIntercesion] = useState<'I' | 'II' | 'III' | 'IV'>('III');
  const [obispoBendice, setObispoBendice] = useState<'ordenado' | 'principal'>('ordenado');

  useEffect(() => {
    if (data.tipoMinisterio) {
      setTab(data.tipoMinisterio);
    }
  }, [data.tipoMinisterio]);

  const cand = data.nombreCandidato.trim() || 'N.';
  const obispo = data.nombreObispo.trim() || 'N.';
  const parroquia =
    data.nombreParroquia.trim() ||
    (isEn ? 'St. Peter the Apostle Parish' : 'Parroquia San Pedro Apóstol');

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

  const renderLitany = (nInv: number, nLit: number, nOr: number, kind: 'obispo' | 'presbitero' | 'diacono') => {
    const saints =
      kind === 'obispo' ? LETANIA_ORDENACIONES.saintsBishopExtra : LETANIA_ORDENACIONES.saintsCommon;
    const petitions = LETANIA_ORDENACIONES.petitions(plural);

    const invText =
      kind === 'obispo'
        ? isEn
          ? `Let us pray, dearly beloved, that the all-powerful and gracious God may pour out the abundance of his grace upon ${plural ? 'these his chosen ones' : 'this his chosen one'} for the good of the Church.`
          : `Oremos, hermanos, para que, en bien de la santa Iglesia, el Dios de todo poder y bondad derrame sobre ${plural ? 'estos elegidos suyos' : 'este elegido suyo'} la abundancia de su gracia.`
        : kind === 'presbitero'
          ? isEn
            ? `Let us pray, dearly beloved, to God the almighty Father, that he may generously pour out his heavenly gifts upon ${plural ? 'these his servants whom he has chosen' : 'this his servant whom he has chosen'} for the office of the Priesthood.`
            : `Oremos, hermanos, a Dios Padre todopoderoso, para que derrame generosamente sus dones sobre ${plural ? 'estos elegidos' : 'este elegido'} para el ministerio de los presbíteros.`
          : isEn
            ? `Let us pray, dearly beloved, to God the almighty Father, that he may graciously pour out the grace of his blessing upon ${plural ? 'these his servants whom he calls' : 'this his servant whom he calls'} to the Order of Deacons.`
            : `Oremos, hermanos, a Dios Padre todopoderoso, para que derrame bondadosamente la gracia de su bendición sobre ${plural ? 'estos siervos suyos que ha llamado' : 'este siervo suyo que ha llamado'} al Orden de los diáconos.`;

    const conclusionText =
      kind === 'obispo'
        ? isEn
          ? `Graciously hear our prayers, O Lord, so that as we pour out the fullness of priestly grace upon ${plural ? 'these your servants' : 'this your servant'}, the power of your blessing may descend upon ${plural ? 'them' : 'him'}. Through Christ our Lord.`
          : `Escucha, Señor, nuestra oración, para que al derramar sobre ${plural ? 'estos siervos tuyos' : 'este siervo tuyo'} la plenitud de la gracia sacerdotal, descienda sobre ${plural ? 'ellos' : 'él'} la fuerza de tu bendición. Por Jesucristo, nuestro Señor.`
        : kind === 'presbitero'
          ? isEn
            ? `Hear us, we beseech you, Lord our God, and pour out upon ${plural ? 'these servants of yours' : 'this servant of yours'} the blessing of the Holy Spirit and the power of priestly grace, that those whom in the sight of your mercy we offer to be consecrated may be surrounded by your rich and unfailing gifts. Through Christ our Lord.`
            : `Señor, Dios nuestro, escúchanos y derrama sobre ${plural ? 'estos siervos tuyos' : 'este siervo tuyo'} tu Espíritu Santo y la gracia sacerdotal; concede la abundancia de tus bienes a quienes consagramos en tu presencia. Por Jesucristo, nuestro Señor.`
          : isEn
            ? `Lord God, mercifully hear our prayers and graciously uphold with your help what we are about to accomplish by our ministry; sanctify with your blessing ${plural ? 'these men' : 'this man'}, whom in our judgment we believe worthy to be offered for the service of the sacred mysteries. Through Christ our Lord.`
            : `Señor, Dios, escucha nuestras súplicas y confirma con tu gracia este ministerio que realizamos: santifica con tu bendición a ${plural ? 'estos siervos tuyos que juzgamos aptos' : 'este siervo tuyo que juzgamos apto'} para el servicio de los santos misterios. Por Jesucristo, nuestro Señor.`;

    return (
      <section id="ord-letania" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'Litany of Supplication' : 'Oración Litánica'}
          vigilia={vigilia}
        />
        <p className="rubric">
          <Num n={nInv} />
          {isEn
            ? 'All rise. The Bishop, without miter, standing with hands joined facing the people, makes the invitation:'
            : 'Todos se levantan. El Obispo, dejando la mitra, de pie, con las manos juntas y de cara al pueblo, hace la invitación:'}
        </p>
        <MissalParagraph vigilia={vigilia} text={invText} />

        <p className="rubric">
          <Num n={nLit} />
          {isEn
            ? 'The elect prostrate themselves while the Litany is sung. On Sundays and during Easter Time all stand; on other days all kneel (the Deacon says: “Let us kneel”). Other patron saints may be added in their proper place.'
            : 'Entonces los elegidos se postran en tierra y se cantan las letanías. En los domingos y durante el Tiempo pascual, todos están de pie; en los demás días, de rodillas (el diácono dice: «Nos ponemos de rodillas»). Pueden añadirse los santos patronos del lugar, del titular o del ordenando.'}
        </p>

        <div className="pl-4 border-l border-[#B89758]/50 space-y-2 text-[15.5px] font-serif">
          <p className="priest-voice">
            {isEn
              ? 'Lord, have mercy · Christ, have mercy · Lord, have mercy.'
              : 'Señor, ten piedad de nosotros · Cristo, ten piedad de nosotros · Señor, ten piedad de nosotros.'}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1">
            {saints.map((s, idx) => (
              <p key={idx} className="leading-snug">
                <span>{isEn ? s.vEn : s.vEs}, </span>
                <span className="italic text-[#9E1B1B]">{isEn ? s.rEn : s.rEs}.</span>
              </p>
            ))}
          </div>
          <div className="pt-2 space-y-1">
            {LETANIA_ORDENACIONES.deliverance.map((d, idx) => (
              <p key={idx} className="leading-snug">
                <span>{isEn ? d.vEn : d.vEs} — </span>
                <span className="italic text-[#9E1B1B]">{isEn ? d.rEn : d.rEs}.</span>
              </p>
            ))}
          </div>
          <div className="pt-2 space-y-1">
            {petitions.map((p, idx) => (
              <p key={idx} className="leading-snug">
                <span>{isEn ? p.vEn : p.vEs}, </span>
                <span className="italic text-[#9E1B1B]">{isEn ? p.rEn : p.rEs}.</span>
              </p>
            ))}
          </div>
        </div>

        <p className="rubric">
          <Num n={nOr} />
          {isEn
            ? 'At the end of the Litany, the Principal Ordaining Bishop alone stands, with hands extended, and says:'
            : 'Concluido el canto de las letanías, el Obispo ordenante principal, de pie y con las manos extendidas, dice:'}
        </p>
        <MissalParagraph vigilia={vigilia} text={conclusionText} />
        <p className="missal-text">
          <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
          {isEn ? 'Amen.' : 'Amén.'}
        </p>
        <p className="rubric">
          {isEn
            ? 'The Deacon (if all knelt) says: “Let us stand.” And all rise.'
            : 'El diácono, si el caso lo requiere, dice: «Nos ponemos de pie.» Y todos se ponen de pie.'}
        </p>
      </section>
    );
  };

  const renderObedience = (nOb: number) => (
    <div className="space-y-3 pt-2">
      <p className="rubric">
        <Num n={nOb} />
        {isEn
          ? 'Then each of the elect goes to the Bishop and, kneeling before him, places his joined hands between those of the Bishop:'
          : 'Enseguida, cada uno de los elegidos se acerca al Obispo y, de rodillas ante él, pone sus manos juntas entre las manos del Obispo:'}
      </p>
      <p className="rubric text-[13px]">
        {isEn ? 'If the Bishop is his own Ordinary:' : 'Si el Obispo es su Ordinario:'}
      </p>
      <DialogueLine
        v={
          isEn
            ? 'Do you promise respect and obedience to me and my successors?'
            : '¿Prometes obediencia y respeto a mí y a mis sucesores?'
        }
        r={isEn ? 'I do.' : 'Sí, prometo.'}
      />
      <p className="rubric text-[13px]">
        {isEn ? 'If the Bishop is not his Ordinary:' : 'Si el Obispo no es su Ordinario:'}
      </p>
      <DialogueLine
        v={
          isEn
            ? 'Do you promise respect and obedience to your Ordinary?'
            : '¿Prometes obediencia y respeto a tu Obispo?'
        }
        r={isEn ? 'I do.' : 'Sí, prometo.'}
      />
      <p className="rubric text-[13px]">
        {isEn ? 'If the elect is a religious:' : 'Si el elegido es un religioso:'}
      </p>
      <DialogueLine
        v={
          isEn
            ? 'Do you promise respect and obedience to the diocesan Bishop and to your legitimate Superior?'
            : '¿Prometes obediencia y respeto al Obispo diocesano y a tu Superior legítimo?'
        }
        r={isEn ? 'I do.' : 'Sí, prometo.'}
      />
      <p className="rubric text-[13px]">
        {isEn ? 'The Bishop always concludes:' : 'El Obispo concluye siempre:'}
      </p>
      <p className="missal-text">
        {isEn
          ? 'May God who has begun the good work in you bring it to fulfillment.'
          : 'Que Dios mismo lleve a término esta obra buena que en ti ha comenzado.'}
      </p>
    </div>
  );

  const renderEucharisticIntercessions = (
    num: number,
    degree: 'obispo' | 'presbitero' | 'diacono'
  ) => {
    const orderEs =
      degree === 'obispo'
        ? 'al Orden de los Obispos'
        : degree === 'presbitero'
          ? 'al Orden de los presbíteros'
          : 'al Orden de los diáconos';
    const orderRoleEs =
      degree === 'obispo'
        ? plural
          ? 'pastores de la Iglesia'
          : `pastor de la Iglesia de ${parroquia}`
        : degree === 'presbitero'
          ? plural
            ? 'presbíteros de la Iglesia'
            : 'presbítero de la Iglesia'
          : plural
            ? 'diáconos de la Iglesia'
            : 'diácono de la Iglesia';
    const orderRoleEn =
      degree === 'obispo'
        ? plural
          ? 'shepherds of the Church'
          : `shepherd of the Church of ${parroquia}`
        : degree === 'presbitero'
          ? plural
            ? 'Priests of the Church'
            : 'a Priest of the Church'
          : plural
            ? 'Deacons of the Church'
            : 'a Deacon of the Church';

    return (
      <section id="ord-eucaristia" className="space-y-4 scroll-mt-24">
        <MissalDivider
          symbol="✠"
          label={isEn ? 'Liturgy of the Eucharist · Proper Intercessions' : 'Liturgia Eucarística · Intercesiones Propias'}
          vigilia={vigilia}
        />
        <p className="rubric">
          <Num n={num} />
          {isEn
            ? 'In the Eucharistic Prayer, proper mention is made of the newly ordained:'
            : 'En la Plegaria Eucarística se hace mención propia de los recién ordenados (elige la Plegaria):'}
        </p>

        <div className="no-print flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {(['I', 'II', 'III', 'IV'] as const).map((ep) => (
            <button
              key={ep}
              type="button"
              onClick={() => setEpIntercesion(ep)}
              className={tabClass(epIntercesion === ep)}
            >
              {isEn ? `Eucharistic Prayer ${ep}` : `Plegaria Eucarística ${ep}`}
            </button>
          ))}
        </div>

        {epIntercesion === 'I' && (
          <div className="pl-4 border-l-2 border-[#B89758]/60 space-y-2">
            <p className="rubric text-[13px]">
              {isEn
                ? 'Proper Hanc igitur (Therefore, Lord, we pray):'
                : '«Acepta, Señor, en tu bondad» propio:'}
            </p>
            <p className="missal-text">
              <RubricatedText
                text={
                  isEn
                    ? `Therefore, Lord, we pray: graciously accept this oblation of our service, that of your whole family, and above all that which we offer to you for ${plural ? 'your servants' : `your servant ${cand}`} whom you have been pleased to call to the Order of ${degree === 'obispo' ? 'Bishops' : degree === 'presbitero' ? 'Priests' : 'Deacons'}; preserve your gifts within ${plural ? 'them' : 'him'}, that what ${plural ? 'they have' : 'he has'} received by divine grace ${plural ? 'they' : 'he'} may carry out with divine assistance. [Through Christ our Lord. Amen.]`
                    : `Acepta, Señor, en tu bondad, esta ofrenda de tus siervos y de toda tu familia santa; te la ofrecemos también por ${plural ? 'tus hijos' : `este hijo tuyo ${cand}`} que ${plural ? 'han sido llamados' : 'ha sido llamado'} ${orderEs}; conserva en ${plural ? 'ellos' : 'él'} tus dones, para que fructifique lo que ${plural ? 'han recibido' : 'ha recibido'} de tu bondad. [Por Cristo, nuestro Señor. Amén.]`
                }
              />
            </p>
          </div>
        )}

        {epIntercesion === 'II' && (
          <div className="pl-4 border-l-2 border-[#B89758]/60 space-y-2">
            <p className="rubric text-[13px]">
              {isEn
                ? 'After “gathered into one by the Holy Spirit”:'
                : 'Después de «a cuantos participamos del Cuerpo y Sangre de Cristo»:'}
            </p>
            <p className="missal-text">
              <RubricatedText
                text={
                  isEn
                    ? `Remember, Lord, your Church, spread throughout the world, and bring her to the fullness of charity, together with N. our Pope, ${obispo} our Bishop, ${plural ? 'these your servants' : `this your servant ${cand}`} whom today you have constituted ${orderRoleEn}, and all the clergy.`
                    : `Acuérdate, Señor, de tu Iglesia extendida por toda la tierra, y con el Papa N., con nuestro Obispo ${obispo}, llévala a su perfección por la caridad. Acuérdate también de ${plural ? 'estos hijos tuyos' : `este hijo tuyo ${cand}`}, a ${plural ? 'quienes has constituido' : 'quien has constituido'} hoy ${orderRoleEs}, y de todos los pastores que cuidan de tu pueblo.`
                }
              />
            </p>
          </div>
        )}

        {epIntercesion === 'III' && (
          <div className="pl-4 border-l-2 border-[#B89758]/60 space-y-2">
            <p className="rubric text-[13px]">
              {isEn
                ? 'After “advance the peace and salvation of all the world”:'
                : 'Después de «traiga la paz y la salvación al mundo entero»:'}
            </p>
            <p className="missal-text">
              <RubricatedText
                text={
                  isEn
                    ? `Be pleased to confirm in faith and charity your pilgrim Church on earth, with your servant N. our Pope and ${obispo} our Bishop, the Order of Bishops, ${plural ? 'these your servants' : `this your servant ${cand}`} who today ${plural ? 'have been ordained' : 'has been ordained'} ${orderRoleEn}, all the clergy, and the entire people you have gained for your own.`
                    : `Confirma en la fe y en la caridad a tu Iglesia, peregrina en la tierra: a tu servidor, el Papa N., a nuestro Obispo ${obispo}, al Orden episcopal, a ${plural ? 'estos hijos tuyos que han sido ordenados' : `este hijo tuyo ${cand} que ha sido ordenado`} hoy ${orderRoleEs}, a los demás presbíteros y diáconos, y a todo el pueblo redimido por ti.`
                }
              />
            </p>
          </div>
        )}

        {epIntercesion === 'IV' && (
          <div className="pl-4 border-l-2 border-[#B89758]/60 space-y-2">
            <p className="rubric text-[13px]">
              {isEn
                ? 'After “to the praise of your glory”:'
                : 'Después de «para alabanza de tu gloria»:'}
            </p>
            <p className="missal-text">
              <RubricatedText
                text={
                  isEn
                    ? `Therefore, Lord, remember now all for whom we offer this sacrifice: especially your servant N. our Pope, ${obispo} our Bishop, the whole Order of Bishops, ${plural ? 'these your servants' : `this your servant ${cand}`} whom today you have chosen as ${orderRoleEn} for the service of your people, all the clergy, those who take part in this offering, those gathered here before you, your entire people, and all who seek you with a sincere heart.`
                    : `Y ahora, Señor, acuérdate de todos aquellos por quienes te ofrecemos este sacrificio: de tu servidor, el Papa N., de nuestro Obispo ${obispo}, del Orden episcopal, de ${plural ? 'estos hijos tuyos que te has dignado elegir' : `este hijo tuyo ${cand} que te has dignado elegir`} hoy como ${orderRoleEs} en favor de tu pueblo, de los demás presbíteros y diáconos; acuérdate también de los oferentes y de los aquí reunidos, de todo tu pueblo santo y de aquellos que te buscan con sincero corazón.`
                }
              />
            </p>
          </div>
        )}
      </section>
    );
  };

  return (
    <div className="space-y-9">
      {/* ====================================================================
          ENCABEZADO EDITORIAL + SELECTOR DE GRADOS DEL ORDEN
         ==================================================================== */}
      <header className="text-center space-y-2.5 pb-4 border-b border-[#B89758]/40">
        <p className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E1B1B]">
          ✠{' '}
          {isEn
            ? 'Roman Pontifical · Ordination of a Bishop, Priests & Deacons (nn. 1–247)'
            : 'Pontifical Romano · Ritual de Órdenes (nn. 1–247)'}
        </p>
        <h2
          className={`font-cinzel-decorative text-2xl sm:text-3xl font-bold ${
            vigilia ? 'text-[#F6EBD4]' : 'text-[#1A1A1A]'
          }`}
        >
          <RubricatedText
            text={
              tab === 'episcopado'
                ? isEn
                  ? plural
                    ? 'Ordination of Several Bishops'
                    : `Ordination of Bishop-Elect ${cand}`
                  : plural
                    ? 'Ordenación de Varios Obispos'
                    : `Ordenación Episcopal de ${cand}`
                : tab === 'presbiterado'
                  ? isEn
                    ? plural
                      ? 'Ordination of Priests'
                      : `Ordination to the Priesthood · ${cand}`
                    : plural
                      ? 'Ordenación de Presbíteros'
                      : `Ordenación Presbiteral de ${cand}`
                  : tab === 'diaconado'
                    ? isEn
                      ? plural
                        ? 'Ordination of Deacons'
                        : `Ordination to the Diaconate · ${cand}`
                      : plural
                        ? 'Ordenación de Diáconos'
                        : `Ordenación Diaconal de ${cand}`
                    : tab === 'intro'
                      ? isEn
                        ? 'General Introduction (nn. 1–11)'
                        : 'Introducción General (nn. 1–11)'
                      : isEn
                        ? 'Commissioning of Ministers'
                        : 'Envío de Ministros Extraordinarios'
            }
          />
        </h2>
        <p className="rubric text-[13.5px]">
          {parroquia}
          {obispo !== 'N.' ? ` · ${isEn ? 'Ordaining Bishop' : 'Obispo Ordenante'}: ${obispo}` : ''}
        </p>

        {/* Selector principal */}
        <div className="no-print flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-2 text-[14.5px]">
          {(
            [
              { id: 'episcopado', es: 'Cap. I · Obispo (nn. 12–100)', en: 'Chap. I · Bishop (nn. 12–100)' },
              { id: 'presbiterado', es: 'Cap. II · Presbíteros (nn. 101–172)', en: 'Chap. II · Priests (nn. 101–172)' },
              { id: 'diaconado', es: 'Cap. III · Diáconos (nn. 173–247)', en: 'Chap. III · Deacons (nn. 173–247)' },
              { id: 'intro', es: 'Introducción (nn. 1–11)', en: 'Introduction (nn. 1–11)' },
              { id: 'ministros', es: 'Envío Ministros', en: 'Ministers' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={tabClass(tab === item.id)}
            >
              {isEn ? item.en : item.es}
            </button>
          ))}
        </div>

        {/* Sub-selector Singular / Plural + Estado para Diáconos */}
        {(tab === 'episcopado' || tab === 'presbiterado' || tab === 'diaconado') && (
          <div className="no-print flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-1 text-[13.5px]">
            <button type="button" onClick={() => setPlural(false)} className={tabClass(!plural)}>
              {tab === 'episcopado'
                ? isEn
                  ? 'One Bishop (nn. 31–64)'
                  : 'Un Obispo (nn. 31–64)'
                : tab === 'presbiterado'
                  ? isEn
                    ? 'One Priest (nn. 145–172)'
                    : 'Un Solo Presbítero (nn. 145–172)'
                  : isEn
                    ? 'One Deacon (nn. 220–247)'
                    : 'Un Solo Diácono (nn. 220–247)'}
            </button>
            <button type="button" onClick={() => setPlural(true)} className={tabClass(plural)}>
              {tab === 'episcopado'
                ? isEn
                  ? 'Several Bishops (nn. 66–100)'
                  : 'Varios Obispos (nn. 66–100)'
                : tab === 'presbiterado'
                  ? isEn
                    ? 'Several Priests (nn. 118–144)'
                    : 'Varios Presbíteros (nn. 118–144)'
                  : isEn
                    ? 'Several Deacons (nn. 193–219)'
                    : 'Varios Diáconos (nn. 193–219)'}
            </button>

            {tab === 'diaconado' && (
              <>
                <span className="text-[#B89758]">·</span>
                {(
                  [
                    { id: 'celibe', es: 'Célibe(s)', en: 'Celibate' },
                    { id: 'casado', es: 'Casado(s)', en: 'Married' },
                    { id: 'mixto', es: 'Casados y Célibes', en: 'Mixed' },
                  ] as const
                ).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setDiaconoEstado(st.id)}
                    className={tabClass(diaconoEstado === st.id)}
                  >
                    {isEn ? st.en : st.es}
                  </button>
                ))}
              </>
            )}
          </div>
        )}
      </header>

      {/* ====================================================================
          ENVÍO DE MINISTROS EXTRAORDINARIOS (APÉNDICE PARROQUIAL)
         ==================================================================== */}
      {tab === 'ministros' && (
        <OrdenRiteBody
          data={{ ...data, tipoMinisterio: 'ministros' }}
          lang={lang}
          vigilia={vigilia}
        />
      )}

      {/* ====================================================================
          INTRODUCCIÓN GENERAL (nn. 1–11)
         ==================================================================== */}
      {tab === 'intro' && (
        <div className="space-y-8">
          {INTRO_GENERAL_ORDENES.map((sec) => (
            <section key={sec.id} className="space-y-3">
              <MissalDivider
                symbol="✠"
                label={isEn ? sec.title.en : sec.title.es}
                vigilia={vigilia}
              />
              <div className="space-y-3">
                {sec.items.map((it) => (
                  <p key={it.range} className="missal-text">
                    <span className="font-cinzel font-bold text-[#9E1B1B] mr-1.5">
                      nn. {it.range}.
                    </span>
                    {isEn ? it.text.en : it.text.es}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* ====================================================================
          CAPÍTULO I · ORDENACIÓN DEL OBISPO (nn. 12–100)
         ==================================================================== */}
      {tab === 'episcopado' && (
        <>
          <RiteSummaryNav
            items={[
              { id: 'ord-inicio', label: isEn ? 'I. Presentation' : 'I. Presentación' },
              { id: 'ord-promesa', label: isEn ? 'II. Promise' : 'II. Promesa' },
              { id: 'ord-letania', label: isEn ? 'III. Litany' : 'III. Letanía' },
              { id: 'ord-plegaria', label: isEn ? 'IV. Prayer of Ordination' : 'IV. Plegaria' },
              { id: 'ord-insignias', label: isEn ? 'V. Anointing & Insignia' : 'V. Unción e Insignias' },
              { id: 'ord-eucaristia', label: isEn ? 'VI. Intercessions & Blessing' : 'VI. Intercesiones y Bendición' },
            ]}
          />

          <section id="ord-inicio" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'I. Preparation, Entrance & Presentation' : 'I. Preparación, Entrada y Presentación del Elegido'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? '66' : '28–30'} />
              {isEn
                ? 'Preparation: Principal Ordaining Bishop with at least two co-consecrating Bishops; Book of Ordination, separate copies of the Prayer of Ordination, gremial, Sacred Chrism, basin/towel, ring, crosier, miter (and pallium if applicable). The elect wears priestly vestments plus pectoral cross and dalmatic. Vestments: color of the Mass or white.'
                : 'Preparación: Obispo ordenante principal acompañado al menos de otros dos Obispos ordenantes; Libro de la Ordenación, separatas de la Plegaria, gremial, Santo Crisma, aguamanil, anillo, báculo pastoral, mitra (y palio, en su caso). El elegido viste ornamentos sacerdotales más cruz pectoral y dalmática. Color de la Misa o blanco.'}
            </p>
            <p className="rubric">
              <Num n={plural ? '67–70' : '31–34'} />
              {isEn
                ? 'Procession and Liturgy of the Word up to the Gospel inclusive. If ordained in his own cathedral, the Apostolic Letters are shown to the College of Consultors in presence of the Chancellor and read after the greeting. After the Gospel, the Book of the Gospels is placed on the altar.'
                : 'Procesión de entrada y Liturgia de la Palabra hasta el Evangelio inclusive. Si es ordenado en su catedral, tras el saludo se muestran las Letras apostólicas al Colegio de consultores (con el Canciller) y se leen desde el ambón. Tras el Evangelio, el diácono coloca el Evangeliario sobre el altar.'}
            </p>
            <p className="rubric">
              <Num n={plural ? '71–72' : '35–36'} />
              {isEn
                ? 'Invocation of the Holy Spirit: All stand and sing “Veni, Creator Spiritus” (or an equivalent hymn). Then the Ordaining Bishops take their seats.'
                : 'Invocación al Espíritu Santo: De pie, se canta el himno «Veni Creator Spiritus» u otro análogo. Luego los Obispos ordenantes van a las sedes.'}
            </p>
            <p className="rubric">
              <Num n={plural ? '73–74' : '37–38'} />
              {isEn
                ? 'Presentation of the Elect — Accompanied by two assisting priests, one addresses the Principal Ordaining Bishop:'
                : 'Presentación del elegido — Acompañado de dos presbíteros asistentes, uno se dirige al Obispo ordenante principal:'}
            </p>
            <p className="missal-text">
              <RubricatedText
                text={
                  isEn
                    ? `Most Reverend Father, the Church of ${parroquia} asks you to ordain this Priest, ${cand}, to the responsibility of the Episcopate.`
                    : `Reverendísimo Padre, la Iglesia de ${parroquia} pide que ordenes Obispo al presbítero ${cand}.`
                }
              />
            </p>
            <p className="rubric text-[13px]">
              {isEn
                ? '(For a non-residential/auxiliary Bishop: “Holy Mother Catholic Church asks you to ordain…”)'
                : '(Para un Obispo no residencial/auxiliar: «Reverendísimo Padre, la santa Madre Iglesia católica pide que ordenes Obispo al presbítero N.»)'}
            </p>
            <DialogueLine
              v={isEn ? 'Have you a mandate from the Apostolic See?' : '¿Tienen el mandato apostólico?'}
              r={isEn ? 'We have.' : 'Lo tenemos.'}
            />
            <DialogueLine
              v={isEn ? 'Let it be read.' : 'Ten la bondad de leerlo.'}
              r={
                isEn
                  ? '(All sit while the Apostolic Mandate is read. At the end all respond:) Thanks be to God.'
                  : '(Sentados todos, se lee el mandato apostólico. Al terminar todos dicen:) Te damos gracias, Señor.'
              }
            />
            <p className="rubric">
              <Num n={plural ? 75 : 39} />
              {isEn
                ? 'Homily — The Principal Ordaining Bishop instructs clergy, people, and the elect on the episcopal ministry as successor of the Apostles, herald of the Gospel, father to priests, deacons, and the poor, and member of the Episcopal College.'
                : 'Homilía — Estando todos sentados, el Obispo ordenante principal instruye al clero, al pueblo y al Obispo electo sobre el ministerio episcopal: sucesión apostólica, servicio (no honor), anuncio de la Palabra, amor paternal a presbíteros, diáconos, pobres e inmigrantes, y colegialidad episcopal.'}
            </p>
          </section>

          <section id="ord-promesa" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'II. Promise of the Elect' : 'II. Promesa del Elegido'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? 76 : 40} />
              {isEn
                ? 'After the homily, only the elect stands before the Principal Ordaining Bishop, who examines him:'
                : 'Después de la homilía, solamente el elegido (o los elegidos) se pone de pie ante el ordenante principal, quien lo interroga:'}
            </p>
            <p className="missal-text">
              {isEn
                ? 'The ancient rule of the holy Fathers ordains that a Bishop-elect is to be questioned in the presence of the people on his resolve to uphold the faith and to discharge his duty.'
                : 'La antigua regla de los Santos Padres establece que quien ha sido elegido para el Orden episcopal sea previamente examinado ante el pueblo sobre su fe y su futuro ministerio.'}
            </p>
            {BISHOP_PROMISES.map((q, idx) => (
              <DialogueLine
                key={idx}
                v={isEn ? q.en : q.es}
                r={
                  q.final
                    ? isEn
                      ? 'I do, with the help of God.'
                      : 'Sí, quiero, con la gracia de Dios.'
                    : isEn
                      ? 'I do.'
                      : 'Sí, quiero.'
                }
              />
            ))}
            <p className="missal-text">
              {isEn
                ? 'May God who has begun the good work in you bring it to fulfillment.'
                : plural
                  ? 'Que Dios mismo lleve a término esta obra buena que en ustedes ha comenzado.'
                  : 'Que Dios mismo lleve a término esta obra buena que en ti ha comenzado.'}
            </p>
          </section>

          {renderLitany(plural ? 77 : 41, plural ? 78 : 42, plural ? 79 : 43, 'obispo')}

          <section id="ord-plegaria" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'IV. Laying on of Hands & Prayer of Ordination' : 'IV. Imposición de las Manos y Plegaria de Ordenación'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? '80–81' : '44–45'} />
              {isEn
                ? 'The elect kneels before the Principal Ordaining Bishop, who lays hands on his head in silence; then all the other Bishops successively lay hands on him in silence and remain beside him.'
                : 'El elegido se arrodilla ante el Obispo ordenante principal (con mitra), quien le impone en silencio las manos sobre la cabeza; enseguida todos los demás Obispos hacen lo mismo en silencio y permanecen a su lado.'}{' '}
              <Num n={plural ? 82 : 46} />
              {isEn
                ? 'The Principal Ordaining Bishop places the open Book of the Gospels over the head of the elect; two Deacons hold it there throughout the Prayer of Ordination.'
                : 'El Obispo ordenante principal impone el libro de los Evangelios abierto sobre la cabeza del elegido; dos diáconos lo sostienen a derecha e izquierda hasta que finalice la Plegaria.'}
            </p>
            <p className="rubric">
              <Num n={plural ? 83 : 47} />
              {isEn
                ? 'Without miter, with hands extended, the Principal Ordaining Bishop says the Prayer of Ordination:'
                : 'Sin mitra y con las manos extendidas, el Obispo ordenante principal dice la Plegaria de Ordenación:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={isEn ? PLEGARIAS_ORDENACION.obispo.parte1.en : PLEGARIAS_ORDENACION.obispo.parte1.es}
            />

            <div className="pl-4 border-l-2 border-[#9E1B1B] space-y-2 py-1">
              <p className="rubric text-[13px]">
                {isEn
                  ? 'Essential sacramental words (n. 25) — Said by all the Ordaining Bishops with hands joined, in a low voice so the Principal Ordaining Bishop is heard clearly:'
                  : 'Palabras esenciales para la validez (n. 25) — Dichas por todos los Obispos ordenantes con las manos juntas y en voz baja para que se oiga claramente al ordenante principal:'}
              </p>
              <p className="missal-text font-semibold tracking-wide">
                {isEn
                  ? PLEGARIAS_ORDENACION.obispo.esencial(plural).en
                  : PLEGARIAS_ORDENACION.obispo.esencial(plural).es}
              </p>
              <p className="rubric text-[12.5px] opacity-85">{PLEGARIAS_ORDENACION.obispo.latinEssential}</p>
            </div>

            <p className="rubric">
              {isEn
                ? 'The Principal Ordaining Bishop alone continues:'
                : 'Prosigue solamente el Obispo ordenante principal:'}
            </p>
            <p className="missal-text whitespace-pre-line">
              {isEn
                ? PLEGARIAS_ORDENACION.obispo.parte2(plural).en
                : PLEGARIAS_ORDENACION.obispo.parte2(plural).es}
            </p>
            <p className="missal-text">
              <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
              {isEn ? 'Amen.' : 'Amén.'}
            </p>
          </section>

          <section id="ord-insignias" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'V. Anointing of the Head & Handing On of Insignia' : 'V. Unción de la Cabeza y Entrega de las Insignias'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? 84 : 48} />
              {isEn
                ? 'The Deacons remove the Book of the Gospels; all sit and the Ordaining Bishops put on their miters.'
                : 'Los diáconos retiran el Evangeliario; se sientan todos y los Obispos ordenantes se ponen la mitra.'}
            </p>

            <p className="rubric">
              <Num n={plural ? 85 : 49} />
              {isEn
                ? 'Anointing with Sacred Chrism — Wearing the gremial, the Principal Ordaining Bishop anoints the head of the kneeling newly ordained Bishop:'
                : 'Unción de la cabeza — Protegido con el gremial, unge con el Santo Crisma la cabeza del ordenado arrodillado ante él:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? 'God has brought you to share the High Priesthood of Christ. May he pour out on you the oil of mystical anointing and enrich you with spiritual blessing.'
                  : 'Dios todopoderoso, que te ha hecho partícipe del Sumo Sacerdocio de Cristo, derrame sobre ti el bálsamo de la unción santa y, con su bendición, haga fecundo tu ministerio.'
              }
            />
            <p className="rubric text-[13px]">
              {isEn
                ? 'Then the Principal Ordaining Bishop washes his hands.'
                : 'Después, el Obispo ordenante principal se lava las manos.'}
            </p>

            <p className="rubric">
              <Num n={plural ? 86 : 50} />
              {isEn ? 'Handing on of the Book of the Gospels:' : 'Entrega del Libro de los Evangelios:'}
            </p>
            <p className="missal-text">
              {isEn
                ? 'Receive the Gospel and preach the word of God with all patience and sound teaching.'
                : 'Recibe el Evangelio y anuncia la palabra de Dios con sabiduría y perseverancia.'}
            </p>

            <p className="rubric">
              <Num n={plural ? 87 : 51} />
              {isEn ? 'Investiture with the Ring (right ring finger):' : 'Entrega del Anillo (dedo anular de la mano derecha):'}
            </p>
            <p className="missal-text">
              {isEn
                ? 'Receive this ring, the seal of fidelity: adorned with undefiled faith, preserve unblemished the Bride of God, the holy Church.'
                : 'Recibe este anillo, signo de fidelidad, y protege fielmente a la Iglesia, esposa santa de Dios.'}
            </p>

            <p className="rubric">
              <Num n={plural ? 88 : 52} />
              {isEn ? 'Imposition of the Pallium (if applicable to a Metropolitan):' : 'Imposición del Palio (si el ordenado goza de palio):'}
            </p>
            <p className="missal-text">
              <RubricatedText
                text={
                  isEn
                    ? 'Receive the Pallium, taken from the tomb of Saint Peter, which we confer on you in the name of the Roman Pontiff, Pope N., as a sign of metropolitan authority within your ecclesiastical province; may it be for you a symbol of unity and communion with the Apostolic See, a bond of charity and a stimulus to fortitude.'
                    : 'Recibe el Palio traído del sepulcro de san Pedro, que te entregamos en nombre del Romano Pontífice el Papa N., como signo de autoridad metropolitana, para que lo uses dentro de los límites de tu provincia eclesiástica; que sea para ti símbolo de unidad y señal de comunión con la Sede Apostólica, vínculo de caridad y estímulo de fortaleza.'
                }
              />
            </p>

            <p className="rubric">
              <Num n={plural ? 89 : 53} />
              {isEn ? 'Investiture with the Miter:' : 'Imposición de la Mitra:'}
            </p>
            <p className="missal-text">
              {isEn
                ? 'Receive the miter, and may the splendor of holiness shine forth in you, so that when the chief shepherd appears you may deserve to receive from him an unfading crown of glory.'
                : 'Recibe la mitra, brille en ti el resplandor de la santidad, para que, cuando aparezca el Príncipe de los pastores, merezcas recibir la corona de gloria que no se marchita.'}
            </p>

            <p className="rubric">
              <Num n={plural ? 90 : 54} />
              {isEn ? 'Handing on of the Pastoral Staff (Crosier):' : 'Entrega del Báculo Pastoral:'}
            </p>
            <p className="missal-text">
              {isEn
                ? 'Receive the crosier, the sign of your pastoral office: keep watch over the whole flock in which the Holy Spirit has placed you as Bishop to govern the Church of God.'
                : 'Recibe el báculo, signo del ministerio pastoral, y cuida de toda tu grey, porque el Espíritu Santo te ha constituido Obispo, para que apacientes la Iglesia de Dios.'}
            </p>

            <p className="rubric">
              <Num n={plural ? '91–94' : '55–58'} />
              {isEn
                ? 'Seating at the Cathedra (if in his own church) or first place among concelebrating Bishops; Kiss of Peace from the Principal Ordaining Bishop and all Bishops. Meanwhile, Antiphon “Go into all the world, alleluia, and teach all nations, alleluia” with Psalm 95 (96) is sung. Creed if prescribed; Universal Prayer is omitted.'
                : 'Toma de posesión de la Cátedra (si es en su propia iglesia) o primer lugar entre los Obispos concelebrantes; Beso de paz del Obispo ordenante principal y de todos los Obispos. Mientras tanto se canta la Antífona «Vayan por todo el mundo, aleluya, y enseñen a todas las gentes, aleluya» con el Salmo 95 (96). Prosigue la Misa (Credo si corresponde; se omite la oración universal).'}
            </p>
          </section>

          {renderEucharisticIntercessions(plural ? 95 : 59, 'obispo')}

          <section className="space-y-4">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'Te Deum & Solemn Blessing' : 'Te Deum y Rito de Conclusión'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? '96–98' : '60–62'} />
              {isEn
                ? 'Parents and relatives may receive Communion under both kinds. After the Prayer after Communion, the “Te Deum” is sung while the newly ordained Bishop, wearing miter and holding crosier, walks through the church blessing all, and may then speak briefly.'
                : 'Los papás y familiares pueden comulgar bajo las dos especies. Terminada la oración poscomunión se canta el «Te Deum Laudamus» mientras el ordenado (con mitra y báculo, acompañado de dos Obispos) recorre la iglesia bendiciendo a todos; luego puede dirigir unas palabras.'}
            </p>
            <p className="rubric">
              <Num n={plural ? 99 : 63} />
              {isEn ? 'Solemn Blessing (Deacon: “Bow down for the blessing”):' : 'Bendición Solemne (Diácono: «Inclínense para recibir la bendición»):'}
            </p>
            <div className="no-print flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <button
                type="button"
                onClick={() => setObispoBendice('ordenado')}
                className={tabClass(obispoBendice === 'ordenado')}
              >
                {isEn ? 'If given by the Newly Ordained Bishop' : 'Si imparte la bendición el Obispo ordenado'}
              </button>
              <button
                type="button"
                onClick={() => setObispoBendice('principal')}
                className={tabClass(obispoBendice === 'principal')}
              >
                {isEn ? 'If given by the Principal Ordaining Bishop' : 'Si la imparte el Obispo ordenante principal'}
              </button>
            </div>
            {(obispoBendice === 'ordenado'
              ? BENDICIONES_ORDENACION.obispoPorOrdenado
              : BENDICIONES_ORDENACION.obispoPorPrincipal(plural)
            ).map((b, i) => (
              <DialogueLine key={i} v={isEn ? b.en : b.es} r={isEn ? 'Amen.' : 'Amén.'} />
            ))}
            <DialogueLine
              v={
                isEn
                  ? 'And may almighty God bless all of you, who are gathered here, the Father, ✠ and the Son, ✠ and the Holy ✠ Spirit.'
                  : 'Y a todos ustedes, que están aquí presentes, los bendiga Dios todopoderoso, Padre, ✠ Hijo ✠ y Espíritu ✠ Santo.'
              }
              r={isEn ? 'Amen.' : 'Amén.'}
            />
            <p className="rubric">
              <Num n={plural ? 100 : 64} />
              {isEn
                ? 'After the dismissal by the Deacon, the procession returns to the sacristy.'
                : 'Después de la bendición y despedida del diácono, se vuelve procesionalmente a la sacristía.'}
            </p>
          </section>
        </>
      )}

      {/* ====================================================================
          CAPÍTULO II · ORDENACIÓN DE PRESBÍTEROS (nn. 101–172)
         ==================================================================== */}
      {tab === 'presbiterado' && (
        <>
          <RiteSummaryNav
            items={[
              { id: 'ord-eleccion', label: isEn ? 'I. Election' : 'I. Elección' },
              { id: 'ord-promesa', label: isEn ? 'II. Promise & Obedience' : 'II. Promesa y Obediencia' },
              { id: 'ord-letania', label: isEn ? 'III. Litany' : 'III. Letanía' },
              { id: 'ord-plegaria', label: isEn ? 'IV. Prayer of Ordination' : 'IV. Plegaria' },
              { id: 'ord-signos', label: isEn ? 'V. Anointing & Paten' : 'V. Unción y Patena' },
              { id: 'ord-eucaristia', label: isEn ? 'VI. Intercessions & Blessing' : 'VI. Intercesiones y Bendición' },
            ]}
          />

          <section id="ord-eleccion" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'I. Preparation, Election & Homily' : 'I. Preparación, Elección del Candidato y Homilía'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? '115–119' : '145–147'} />
              {isEn
                ? 'Preparation: Book of Ordination, chasubles, gremial, Sacred Chrism, basin and towels for Bishop and newly ordained. Candidates wear amice, alb, cincture, and diaconal stole. Procession and Liturgy of the Word up to the Gospel inclusive.'
                : 'Preparación: Libro de la Ordenación, casullas, gremial, Santo Crisma y lo necesario para lavarse las manos el Obispo y los ordenados. Los ordenandos llevan amito, alba, cíngulo y estola diaconal. Ritos iniciales y Liturgia de la Palabra hasta el Evangelio inclusive.'}
            </p>
            <p className="rubric">
              <Num n={plural ? '120–121' : '148–149'} />
              {isEn
                ? 'Election of the Candidates — The Deacon calls the candidate(s):'
                : 'Elección — El ordenando es llamado por el diácono:'}
            </p>
            <DialogueLine
              v={
                isEn
                  ? plural
                    ? `Let those to be ordained Priests come forward. (${cand})`
                    : `Let him who is to be ordained Priest come forward. (${cand})`
                  : plural
                    ? `Acérquense los que van a ser ordenados presbíteros. (${cand})`
                    : `Acérquese el que va a ser ordenado presbítero. (${cand})`
              }
              r={isEn ? 'Present. (He comes forward and bows to the Bishop.)' : 'Presente. (Se acerca al Obispo y hace una reverencia.)'}
            />

            <p className="rubric">
              <Num n={plural ? 122 : 150} />
              {isEn
                ? 'A Priest designated by the Bishop presents the candidate(s):'
                : 'Un presbítero designado por el Obispo dice:'}
            </p>
            <p className="missal-text">
              {isEn
                ? plural
                  ? 'Most Reverend Father, holy Mother Church asks you to ordain these, our brothers, to the responsibility of the Priesthood.'
                  : 'Most Reverend Father, holy Mother Church asks you to ordain this, our brother, to the responsibility of the Priesthood.'
                : plural
                  ? 'Reverendísimo Padre, la santa Madre Iglesia pide que ordenes presbíteros a estos hermanos nuestros.'
                  : 'Reverendísimo Padre, la santa Madre Iglesia pide que ordenes presbítero a este hermano nuestro.'}
            </p>
            <DialogueLine
              v={
                isEn
                  ? plural
                    ? 'Do you know them to be worthy?'
                    : 'Do you know him to be worthy?'
                  : plural
                    ? '¿Sabes si son dignos?'
                    : '¿Sabes si es digno?'
              }
              r={
                isEn
                  ? plural
                    ? 'After inquiry among the Christian people and upon the recommendation of those responsible, I testify that they have been found worthy.'
                    : 'After inquiry among the Christian people and upon the recommendation of those responsible, I testify that he has been found worthy.'
                  : plural
                    ? 'Según el parecer de quienes los presentan, después de consultar al pueblo cristiano, doy testimonio de que han sido considerados dignos.'
                    : 'Según el parecer de quienes lo presentan, después de consultar al pueblo cristiano, doy testimonio de que ha sido considerado digno.'
              }
            />
            <DialogueLine
              v={
                isEn
                  ? plural
                    ? 'Relying on the help of the Lord God and our Savior Jesus Christ, we choose these, our brothers, for the Order of the Priesthood.'
                    : 'Relying on the help of the Lord God and our Savior Jesus Christ, we choose this, our brother, for the Order of the Priesthood.'
                  : plural
                    ? 'Con el auxilio de Dios y de Jesucristo, nuestro Salvador, elegimos a estos hermanos nuestros para el Orden de los presbíteros.'
                    : 'Con el auxilio de Dios y de Jesucristo, nuestro Salvador, elegimos a este hermano nuestro para el Orden de los presbíteros.'
              }
              r={isEn ? 'Thanks be to God.' : 'Te damos gracias, Señor.'}
            />

            <p className="rubric">
              <Num n={plural ? 123 : 151} />
              {isEn
                ? 'Homily — All sit. The Bishop instructs the people and the elect on the priestly ministry (configured to Christ Teacher, Priest, and Shepherd: “believe what you read, teach what you believe, and practice what you teach”).'
                : 'Homilía — Estando todos sentados, el Obispo instruye al pueblo y a los elegidos sobre el sacerdocio ministerial: configurar la vida con Cristo Maestro, Sacerdote y Pastor («creer lo que lees, enseñar lo que crees y practicar lo que enseñan»), celebrar la Eucaristía y la Reconciliación, y apacentar como el Buen Pastor.'}
            </p>
          </section>

          <section id="ord-promesa" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'II. Promise of the Elect' : 'II. Promesa de los Elegidos'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? 124 : 152} />
              {isEn
                ? 'After the homily, only the elect stand before the Bishop, who questions them:'
                : 'Después de la homilía, solamente el elegido (o los elegidos) se pone de pie ante el Obispo, quien interroga:'}
            </p>
            <p className="missal-text">
              {isEn
                ? 'Dear son(s), before you enter the Order of the Priesthood, you must declare before the people your intention to undertake this office.'
                : plural
                  ? 'Queridos hijos: Antes de entrar en el Orden de los presbíteros es necesario que manifiesten ante el pueblo su decisión de recibir este ministerio.'
                  : 'Querido hijo: Antes de entrar en el Orden de los presbíteros es necesario que manifiestes ante el pueblo tu decisión de recibir este ministerio.'}
            </p>
            {PRIEST_PROMISES.map((q, idx) => (
              <DialogueLine
                key={idx}
                v={isEn ? q.en : plural ? q.esPlural : q.es}
                r={
                  q.final
                    ? isEn
                      ? 'I do, with the help of God.'
                      : 'Sí, quiero, con la gracia de Dios.'
                    : isEn
                      ? 'I do.'
                      : 'Sí, quiero.'
                }
              />
            ))}

            {renderObedience(plural ? 125 : 153)}
          </section>

          {renderLitany(plural ? 126 : 154, plural ? 127 : 155, plural ? 128 : 156, 'presbitero')}

          <section id="ord-plegaria" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'IV. Laying on of Hands & Prayer of Ordination' : 'IV. Imposición de las Manos y Plegaria de Ordenación'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? '129–130' : '157–158'} />
              {isEn
                ? 'The elect kneel before the Bishop (wearing miter), who lays hands on the head of each in silence. Next, all the Priests present, wearing stoles, likewise lay hands on each candidate in silence and remain beside the Bishop until the Prayer of Ordination is concluded.'
                : 'El elegido se arrodilla ante el Obispo (de pie, con mitra), quien impone en silencio las manos sobre la cabeza de cada uno. Después todos los presbíteros presentes, revestidos de estola, imponen igualmente en silencio las manos y permanecen junto al Obispo hasta concluir la Plegaria.'}
            </p>
            <p className="rubric">
              <Num n={plural ? 131 : 159} />
              {isEn
                ? 'Without miter, with hands extended, the Bishop says the Prayer of Ordination:'
                : 'Sin mitra y con las manos extendidas, el Obispo dice la Plegaria de Ordenación:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? PLEGARIAS_ORDENACION.presbitero.parte1(plural).en
                  : PLEGARIAS_ORDENACION.presbitero.parte1(plural).es
              }
            />

            <div className="pl-4 border-l-2 border-[#9E1B1B] space-y-2 py-1">
              <p className="rubric text-[13px]">
                {isEn
                  ? 'Essential sacramental words (n. 112):'
                  : 'Palabras esenciales para la validez del sacramento (n. 112):'}
              </p>
              <p className="missal-text font-semibold tracking-wide">
                {isEn
                  ? PLEGARIAS_ORDENACION.presbitero.esencial(plural).en
                  : PLEGARIAS_ORDENACION.presbitero.esencial(plural).es}
              </p>
              <p className="rubric text-[12.5px] opacity-85">{PLEGARIAS_ORDENACION.presbitero.latinEssential}</p>
            </div>

            <p className="missal-text whitespace-pre-line">
              {isEn
                ? PLEGARIAS_ORDENACION.presbitero.parte2(plural).en
                : PLEGARIAS_ORDENACION.presbitero.parte2(plural).es}
            </p>
            <p className="missal-text">
              <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
              {isEn ? 'Amen.' : 'Amén.'}
            </p>
          </section>

          <section id="ord-signos" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'V. Vestments, Anointing of Hands & Bread and Wine' : 'V. Unción de las Manos y Entrega del Pan y del Vino'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? 132 : 160} />
              {isEn
                ? 'All sit. The Bishop receives the miter. Assisting Priests arrange each newly ordained Priest’s stole in the presbyteral manner and vest him with the chasuble.'
                : 'Se sientan todos. El Obispo recibe la mitra. Algunos presbíteros colocan a cada ordenado la estola al estilo presbiteral y le visten la casulla.'}
            </p>
            <p className="rubric">
              <Num n={plural ? 133 : 161} />
              {isEn
                ? 'Wearing the gremial, the Bishop anoints with Sacred Chrism the palms of the hands of each kneeling newly ordained Priest:'
                : 'El Obispo toma el gremial y unge con el Santo Crisma las palmas de las manos de cada ordenado, arrodillado ante él, diciendo:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? 'The Lord Jesus Christ, whom the Father anointed with the Holy Spirit and power, guard and preserve you that you may sanctify the Christian people and offer sacrifice to God.'
                  : 'Jesucristo, el Señor, a quien el Padre ungió con la fuerza del Espíritu Santo, te auxilie para santificar al pueblo cristiano y para ofrecer a Dios el sacrificio.'
              }
            />
            <p className="rubric text-[13px]">
              {isEn
                ? 'Then the Bishop and the newly ordained wash their hands.'
                : 'Después, el Obispo y los ordenados se lavan las manos.'}{' '}
              <Num n={plural ? 134 : 162} />
              {isEn
                ? 'Meanwhile, Antiphon “Christ the Lord, a priest forever according to the order of Melchizedek, offered bread and wine (E.T. Alleluia)” with Psalm 109 (110) is sung (no Glory Be).'
                : 'Mientras visten los ornamentos y se ungen las manos, se canta la Antífona «Cristo, el Señor, sacerdote eterno, según el rito de Melquisedec, ofreció pan y vino (T.P. Aleluya)» con el Salmo 109 (110), sin Gloria al Padre.'}
            </p>

            <p className="rubric">
              <Num n={plural ? 135 : 163} />
              {isEn
                ? 'Handing on of the Bread and Wine — Faithful bring the bread on the paten and the chalice with wine and water. The Bishop places them in the hands of each kneeling Priest:'
                : 'Entrega del pan y el vino — Los fieles llevan el pan sobre la patena y el cáliz con el vino y el agua. El Obispo los pone en las manos de cada ordenado arrodillado ante él, diciendo:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? 'Receive the oblation of the holy people, to be offered to God. Understand what you do, imitate what you celebrate, and conform your life to the mystery of the Lord’s Cross.'
                  : 'Recibe la ofrenda del pueblo santo para presentarla a Dios. Advierte bien lo que vas a realizar, imita lo que tendrás en tus manos y configura toda tu vida con el misterio de la cruz del Señor.'
              }
            />

            <p className="rubric">
              <Num n={plural ? 136 : 164} />
              {isEn
                ? 'Kiss of Peace — The Bishop gives each newly ordained the fraternal kiss of peace (and all or some Priests do likewise):'
                : 'Beso de paz — El Obispo da a cada ordenado el beso de paz (y lo mismo hacen todos o algunos presbíteros presentes):'}
            </p>
            <DialogueLine
              v={isEn ? 'Peace be with you.' : 'La paz sea contigo.'}
              r={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
            />
            <p className="rubric">
              <Num n={plural ? '137–139' : '165–167'} />
              {isEn
                ? 'Meanwhile, the Responsory “No longer do I call you servants, but my friends” (or Antiphon with Psalm 99/100) is sung. Creed if prescribed; Universal Prayer is omitted. The Liturgy of the Eucharist is concelebrated (omitting preparation of the chalice), with the newly ordained in the first place.'
                : 'Mientras tanto se canta el Responsorio «Ya no los llamo siervos, sino mis amigos» o la Antífona con el Salmo 99 (100). Credo si las rúbricas lo indican; se omite la oración universal. La Liturgia Eucarística se concelebra ocupando los recién ordenados el primer lugar (se omite la preparación del cáliz).'}
            </p>
          </section>

          {renderEucharisticIntercessions(140, 'presbitero')}

          <section className="space-y-4">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'Concluding Rite & Solemn Blessing' : 'Rito de Conclusión y Bendición Solemne'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? '141–142' : '169–170'} />
              {isEn
                ? 'Parents and relatives may receive Communion under both kinds. After Communion and thanksgiving hymn, the Prayer after Communion is said.'
                : 'Los papás y familiares pueden comulgar bajo ambas especies. Concluida la Comunión y el cántico de acción de gracias, se dice la oración poscomunión.'}
            </p>
            <p className="rubric">
              <Num n={plural ? 143 : 171} />
              {isEn
                ? 'Solemn Blessing — Deacon: “Bow down for the blessing.” With hands extended over the newly ordained and the people, the Bishop says:'
                : 'Bendición Solemne — El diácono dice: «Inclínense para recibir la bendición.» El Obispo, con las manos extendidas sobre los ordenados y el pueblo, dice:'}
            </p>
            {BENDICIONES_ORDENACION.presbitero(plural).map((b, i) => (
              <DialogueLine key={i} v={isEn ? b.en : b.es} r={isEn ? 'Amen.' : 'Amén.'} />
            ))}
            <DialogueLine
              v={
                isEn
                  ? 'And may almighty God bless all of you, who are gathered here, the Father, ✠ and the Son, ✠ and the Holy ✠ Spirit.'
                  : 'Y que a todos ustedes, que están aquí presentes, los bendiga Dios todopoderoso, Padre, ✠ Hijo ✠ y Espíritu ✠ Santo.'
              }
              r={isEn ? 'Amen.' : 'Amén.'}
            />
            <p className="rubric">
              <Num n={plural ? 144 : 172} />
              {isEn
                ? 'After the dismissal by the Deacon, the procession returns to the sacristy.'
                : 'Después de la bendición y despedida del diácono, se vuelve procesionalmente a la sacristía.'}
            </p>
          </section>
        </>
      )}

      {/* ====================================================================
          CAPÍTULO III · ORDENACIÓN DE DIÁCONOS (nn. 173–247)
         ==================================================================== */}
      {tab === 'diaconado' && (
        <>
          <RiteSummaryNav
            items={[
              { id: 'ord-eleccion', label: isEn ? 'I. Election' : 'I. Elección' },
              { id: 'ord-promesa', label: isEn ? 'II. Promise & Celibacy' : 'II. Promesa y Celibato' },
              { id: 'ord-letania', label: isEn ? 'III. Litany' : 'III. Letanía' },
              { id: 'ord-plegaria', label: isEn ? 'IV. Prayer of Ordination' : 'IV. Plegaria' },
              { id: 'ord-signos', label: isEn ? 'V. Dalmatic & Gospels' : 'V. Dalmática y Evangelios' },
              { id: 'ord-eucaristia', label: isEn ? 'VI. Intercessions & Blessing' : 'VI. Intercesiones y Bendición' },
            ]}
          />

          <section id="ord-eleccion" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'I. Preparation, Election & Homily' : 'I. Preparación, Elección del Candidato y Homilía'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? '190–195' : '220–223'} />
              {isEn
                ? 'Preparation: Book of Ordination, diaconal stoles and dalmatics. Candidates wear amice, alb, and cincture. After the Gospel, the Book of the Gospels is placed reverently on the altar until handed to the newly ordained.'
                : 'Preparación: Libro de la Ordenación, estolas y dalmáticas. Los ordenandos llevan amito, alba y cíngulo. Después del Evangelio, el diácono deposita el libro de los Evangelios sobre el altar hasta el momento de entregarlo.'}
            </p>
            <p className="rubric">
              <Num n={plural ? '196–197' : '224–225'} />
              {isEn
                ? 'Election — The Deacon calls the candidate(s):'
                : 'Elección — El ordenando es llamado por el diácono:'}
            </p>
            <DialogueLine
              v={
                isEn
                  ? plural
                    ? `Let those to be ordained Deacons come forward. (${cand})`
                    : `Let him who is to be ordained Deacon come forward. (${cand})`
                  : plural
                    ? `Acérquense los que van a ser ordenados diáconos. (${cand})`
                    : `Acérquese el que va a ser ordenado diácono. (${cand})`
              }
              r={isEn ? 'Present. (He comes forward and bows to the Bishop.)' : 'Presente. (Se acerca al Obispo y hace una reverencia.)'}
            />

            <p className="rubric">
              <Num n={plural ? 198 : 226} />
              {isEn
                ? 'A Priest designated by the Bishop says:'
                : 'Un presbítero designado por el Obispo dice:'}
            </p>
            <p className="missal-text">
              {isEn
                ? plural
                  ? 'Most Reverend Father, holy Mother Church asks you to ordain these, our brothers, to the responsibility of the Diaconate.'
                  : 'Most Reverend Father, holy Mother Church asks you to ordain this, our brother, to the responsibility of the Diaconate.'
                : plural
                  ? 'Reverendísimo Padre, la santa Madre Iglesia pide que ordenes diáconos a estos hermanos nuestros.'
                  : 'Reverendísimo Padre, la santa Madre Iglesia pide que ordenes diácono a este hermano nuestro.'}
            </p>
            <DialogueLine
              v={
                isEn
                  ? plural
                    ? 'Do you know them to be worthy?'
                    : 'Do you know him to be worthy?'
                  : plural
                    ? '¿Sabes si son dignos?'
                    : '¿Sabes si es digno?'
              }
              r={
                isEn
                  ? plural
                    ? 'After inquiry among the Christian people and upon the recommendation of those responsible, I testify that they have been found worthy.'
                    : 'After inquiry among the Christian people and upon the recommendation of those responsible, I testify that he has been found worthy.'
                  : plural
                    ? 'Según el parecer de quienes los presentan, después de consultar al pueblo cristiano, doy testimonio de que han sido considerados dignos.'
                    : 'Según el parecer de quienes lo presentan, después de consultar al pueblo cristiano, doy testimonio de que ha sido considerado digno.'
              }
            />
            <DialogueLine
              v={
                isEn
                  ? plural
                    ? 'Relying on the help of the Lord God and our Savior Jesus Christ, we choose these, our brothers, for the Order of the Diaconate.'
                    : 'Relying on the help of the Lord God and our Savior Jesus Christ, we choose this, our brother, for the Order of the Diaconate.'
                  : plural
                    ? 'Con el auxilio de Dios y de Jesucristo, nuestro Salvador, elegimos a estos hermanos nuestros para el Orden de los diáconos.'
                    : 'Con el auxilio de Dios y de Jesucristo, nuestro Salvador, elegimos a este hermano nuestro para el Orden de los diáconos.'
              }
              r={isEn ? 'Thanks be to God.' : 'Te damos gracias, Señor.'}
            />

            <p className="rubric">
              <Num n={plural ? 199 : 227} />
              {isEn
                ? `Homily — The Bishop instructs the assembly and the elect on the diaconal ministry (Word, Altar, and Charity, as disciples of Him who came to serve). Status selected: ${diaconoEstado === 'casado' ? 'Married candidate(s)' : diaconoEstado === 'mixto' ? 'Married & Celibate candidates' : 'Celibate candidate(s)'}.`
                : `Homilía — El Obispo instruye al pueblo y a los elegidos sobre el ministerio diaconal (anuncio de la Palabra, servicio del altar y ministerio de la caridad; Bautismo, Matrimonio, Viático y Exequias), adaptado a su condición (${diaconoEstado === 'casado' ? 'elegidos casados' : diaconoEstado === 'mixto' ? 'casados y célibes' : 'elegidos célibes'}).`}
            </p>
          </section>

          <section id="ord-promesa" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'II. Promise of the Elect' : 'II. Promesa de los Elegidos'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? 200 : 228} />
              {isEn
                ? 'After the homily, only the elect stand before the Bishop, who questions them:'
                : 'Después de la homilía, solamente los elegidos se levantan delante del Obispo, quien los interroga:'}
            </p>
            <p className="missal-text">
              {isEn
                ? 'Dear son(s), before you enter the Order of the Diaconate, you must declare before the people your intention to undertake this office.'
                : plural
                  ? 'Queridos hijos: Antes de entrar en el Orden de los diáconos deben manifestar ante el pueblo su voluntad de recibir este ministerio.'
                  : 'Querido hijo: Antes de entrar en el Orden de los diáconos debes manifestar ante el pueblo tu voluntad de recibir este ministerio.'}
            </p>

            {DEACON_PROMISES.filter((q) => !(q.celibacyOnly && diaconoEstado === 'casado')).map(
              (q, idx) => (
                <React.Fragment key={idx}>
                  {q.celibacyOnly && (
                    <p className="rubric text-[13px]">
                      {isEn
                        ? 'This question is also put to professed religious, and omitted if only married candidates are being ordained:'
                        : 'El siguiente interrogatorio ha de hacerse incluso a los religiosos profesos; se omite si van a ser ordenados solamente elegidos casados:'}
                    </p>
                  )}
                  <DialogueLine
                    v={isEn ? q.en : plural ? q.esPlural : q.es}
                    r={
                      q.final
                        ? isEn
                          ? 'I do, with the help of God.'
                          : 'Sí, quiero, con la gracia de Dios.'
                        : isEn
                          ? 'I do.'
                          : 'Sí, quiero.'
                    }
                  />
                </React.Fragment>
              )
            )}

            {renderObedience(plural ? 201 : 229)}
          </section>

          {renderLitany(plural ? 202 : 230, plural ? 203 : 231, plural ? 204 : 232, 'diacono')}

          <section id="ord-plegaria" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'IV. Laying on of Hands & Prayer of Ordination' : 'IV. Imposición de las Manos y Plegaria de Ordenación'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? '205–206' : '233–234'} />
              {isEn
                ? 'Each of the elect kneels before the Bishop (wearing miter), who lays hands on the head of each in silence (the Bishop alone lays on hands for the Diaconate).'
                : 'Cada elegido se arrodilla ante el Obispo (de pie, con mitra), quien impone en silencio las manos sobre la cabeza de cada uno (solo el Obispo impone las manos en el diaconado).'}
            </p>
            <p className="rubric">
              <Num n={plural ? 207 : 235} />
              {isEn
                ? 'Without miter, with hands extended, the Bishop says the Prayer of Ordination:'
                : 'Sin mitra y con las manos extendidas, el Obispo dice la Plegaria de Ordenación:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? PLEGARIAS_ORDENACION.diacono.parte1(plural).en
                  : PLEGARIAS_ORDENACION.diacono.parte1(plural).es
              }
            />

            <div className="pl-4 border-l-2 border-[#9E1B1B] space-y-2 py-1">
              <p className="rubric text-[13px]">
                {isEn
                  ? 'Essential sacramental words (n. 187):'
                  : 'Palabras esenciales para la validez del sacramento (n. 187):'}
              </p>
              <p className="missal-text font-semibold tracking-wide">
                {isEn
                  ? PLEGARIAS_ORDENACION.diacono.esencial(plural).en
                  : PLEGARIAS_ORDENACION.diacono.esencial(plural).es}
              </p>
              <p className="rubric text-[12.5px] opacity-85">{PLEGARIAS_ORDENACION.diacono.latinEssential}</p>
            </div>

            <p className="missal-text whitespace-pre-line">
              {isEn
                ? PLEGARIAS_ORDENACION.diacono.parte2(plural).en
                : PLEGARIAS_ORDENACION.diacono.parte2(plural).es}
            </p>
            <p className="missal-text">
              <span className="text-[#9E1B1B] font-bold mr-1.5">℟.</span>
              {isEn ? 'Amen.' : 'Amén.'}
            </p>
          </section>

          <section id="ord-signos" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'V. Stole, Dalmatic & Handing On of the Gospels' : 'V. Estola, Dalmática y Entrega del Libro de los Evangelios'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? '208–209' : '236–237'} />
              {isEn
                ? 'All sit. The Bishop receives the miter. Deacons or other ministers vest each newly ordained with the diaconal stole and dalmatic. Meanwhile, Antiphon “Blessed are they who dwell in your house, O Lord (E.T. Alleluia)” with Psalm 83 (84) is sung (no Glory Be).'
                : 'Se sientan todos. El Obispo recibe la mitra. Unos diáconos u otros ministros ponen a cada ordenado la estola al estilo diaconal y le visten la dalmática. Mientras tanto se canta la Antífona «Dichosos los que habitan en tu casa, Señor (T.P. Aleluya)» con el Salmo 83 (84), sin Gloria al Padre.'}
            </p>
            <p className="rubric">
              <Num n={plural ? 210 : 238} />
              {isEn
                ? 'Each newly ordained Deacon kneels before the Bishop, who places the Book of the Gospels in his hands, saying:'
                : 'Los ordenados, ya con sus vestiduras diaconales, se arrodillan uno por uno ante el Obispo, quien les entrega el libro de los Evangelios, diciendo:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? 'Receive the Gospel of Christ, whose herald you have become. Believe what you read, teach what you believe, and practice what you teach.'
                  : 'Recibe el Evangelio de Cristo, del cual has sido constituido mensajero; esmérate en creer lo que lees, enseñar lo que crees y vivir lo que enseñas.'
              }
            />

            <p className="rubric">
              <Num n={plural ? 211 : 239} />
              {isEn
                ? 'Kiss of Peace — The Bishop gives each newly ordained the kiss of peace (and all or some Deacons do likewise):'
                : 'Beso de paz — El Obispo da a cada ordenado el beso de paz (y lo mismo hacen los diáconos presentes):'}
            </p>
            <DialogueLine
              v={isEn ? 'Peace be with you.' : 'La paz sea contigo.'}
              r={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
            />
            <p className="rubric">
              <Num n={plural ? '212–213' : '240–241'} />
              {isEn
                ? 'Meanwhile, Antiphon “Whoever serves me will be honored by my Father in heaven (E.T. Alleluia)” with Psalm 145 (146) is sung. Creed if prescribed; Universal Prayer is omitted.'
                : 'Mientras tanto se canta la Antífona «El que me sirve será honrado por mi Padre, que está en el cielo (T.P. Aleluya)» con el Salmo 145. Credo si corresponde; se omite la oración universal.'}
            </p>
          </section>

          {renderEucharisticIntercessions(plural ? 214 : 242, 'diacono')}

          <section className="space-y-4">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'Concluding Rite & Solemn Blessing' : 'Rito de Conclusión y Bendición Solemne'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={plural ? '215–217' : '243–245'} />
              {isEn
                ? 'Parents and relatives may receive Communion under both kinds. Newly ordained Deacons assist the Bishop in distributing Communion, especially as ministers of the chalice.'
                : 'Los papás y familiares pueden comulgar bajo ambas especies. Los diáconos recién ordenados ayudan al Obispo en la distribución de la Comunión, sobre todo como ministros del cáliz.'}
            </p>
            <p className="rubric">
              <Num n={plural ? 218 : 246} />
              {isEn
                ? 'Solemn Blessing — Deacon: “Bow down for the blessing.” With hands extended over the newly ordained and the people, the Bishop says:'
                : 'Bendición Solemne — El diácono dice: «Inclínense para recibir la bendición.» El Obispo, con las manos extendidas sobre los ordenados y el pueblo, dice:'}
            </p>
            {BENDICIONES_ORDENACION.diacono(plural).map((b, i) => (
              <DialogueLine key={i} v={isEn ? b.en : b.es} r={isEn ? 'Amen.' : 'Amén.'} />
            ))}
            <DialogueLine
              v={
                isEn
                  ? 'And may almighty God bless all of you, who are gathered here, the Father, ✠ and the Son, ✠ and the Holy ✠ Spirit.'
                  : 'Y que a todos ustedes, que están aquí presentes, los bendiga Dios todopoderoso, Padre, ✠ Hijo ✠ y Espíritu ✠ Santo.'
              }
              r={isEn ? 'Amen.' : 'Amén.'}
            />
            <p className="rubric">
              <Num n={plural ? 219 : 247} />
              {isEn
                ? 'After the dismissal by the Deacon, the procession returns to the sacristy.'
                : 'Después de la bendición y despedida del diácono, se vuelve procesionalmente a la sacristía.'}
            </p>
          </section>
        </>
      )}
    </div>
  );
};
