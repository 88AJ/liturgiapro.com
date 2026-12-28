import React, { useState } from 'react';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { DialogueLine } from './SacramentosInlineRites';
import { RiteSummaryNav, OrElseSeparator } from './BendicionalRites';
import { ReconciliacionParams } from './SacramentosPastoralRites';
import {
  INVITACIONES_CONFIANZA,
  LECTURAS_BREVES_INDIVIDUAL,
  ORACIONES_PENITENTE,
  DESPEDIDAS_INDIVIDUAL,
  SALUDOS_COMUNITARIOS,
  ORACIONES_INICIALES_COMUNITARIAS,
  ORACIONES_ACCION_GRACIAS,
  EXAMEN_CONCIENCIA_APENDICE_III,
} from '../../data/penitenciaRitualData';
import {
  PRECES_CAP_II,
  INVOCACIONES_ADICIONALES,
  BENDICIONES_CAP_II,
  LECCIONARIO_PENITENCIA,
  CELEBRACIONES_APENDICE_II,
  OBSERVACIONES_PREVIAS_PENITENCIA,
  NORMAS_SCDF_ABSOLUCION_GENERAL,
} from '../../data/penitenciaCelebracionesData';

interface ReconciliacionRitualViewProps {
  data: ReconciliacionParams;
  lang?: 'es' | 'en';
  vigilia?: boolean;
}

type PenitenciaTab = 'cap1' | 'cap2' | 'cap3' | 'celebraciones' | 'examen';

const Num: React.FC<{ n: number | string }> = ({ n }) => (
  <span className="font-cinzel font-bold not-italic text-[#9E1B1B] mr-1.5">{n}.</span>
);

/**
 * Ritual de la Penitencia (Ordo Paenitentiae · CEM México / USCCB · nn. 1–384).
 * Incluye íntegramente:
 *   - Cap. I: Reconciliación de un solo penitente (nn. 83–104) + Textos varios (nn. 157–168) + Apéndice I (nn. 288–290)
 *   - Cap. II: Reconciliación de varios penitentes con confesión y absolución individual (nn. 105–147) + Leccionario (nn. 169–287)
 *   - Cap. III: Reconciliación de varios penitentes con confesión y absolución general (nn. 148–156) + Normas SCDF I–XIII
 *   - Apéndice II: Celebraciones Penitenciales (nn. 291–381) — Cuaresma I–II, Adviento, Comunes I–III, Niños, Jóvenes y Enfermos
 *   - Apéndice III: Examen de Conciencia (nn. 382–384) + Observaciones Previas (nn. 1–40)
 */
export const ReconciliacionRitualView: React.FC<ReconciliacionRitualViewProps> = ({
  data,
  lang = 'es',
  vigilia = false,
}) => {
  const isEn = lang === 'en';
  const [tab, setTab] = useState<PenitenciaTab>('cap1');

  // Selectores Cap. I
  const [invIdx, setInvIdx] = useState<number>(0);
  const [lectIdx, setLectIdx] = useState<number>(0);
  const [orPenIdx, setOrPenIdx] = useState<number>(0);
  const [despIdx, setDespIdx] = useState<number>(0);

  // Selectores Cap. II
  const [saludoIdx, setSaludoIdx] = useState<number>(0);
  const [orIniIdx, setOrIniIdx] = useState<number>(0);
  const [esquemaLect, setEsquemaLect] = useState<number>(0);
  const [precesIdx, setPrecesIdx] = useState<number>(0);
  const [orGraciasIdx, setOrGraciasIdx] = useState<number>(0);
  const [bendIdx, setBendIdx] = useState<number>(0);

  // Selector Apéndice II
  const [celebId, setCelebId] = useState<string>('cuaresma1');

  const parroquia =
    data.nombreParroquia.trim() ||
    (isEn ? 'St. Peter the Apostle Parish' : 'Parroquia San Pedro Apóstol');
  const confesor = data.nombreConfesor.trim();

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

  const subSelectorClass = (active: boolean) =>
    `font-serif italic text-xs transition cursor-pointer ${
      active
        ? vigilia
          ? 'text-[#F5DFAA] font-bold underline decoration-[#E8C36A] underline-offset-4'
          : 'text-[#9E1B1B] font-bold underline decoration-[#9E1B1B] underline-offset-4'
        : vigilia
          ? 'text-[#C8B99B]/80 hover:text-[#FFF7E2]'
          : 'text-[#6B6156] hover:text-[#9E1B1B]'
    }`;

  const activeCeleb =
    CELEBRACIONES_APENDICE_II.find((c) => c.id === celebId) || CELEBRACIONES_APENDICE_II[0];

  return (
    <div className="space-y-8 font-serif">
      {/* Encabezado editorial de la Sede / Confesor */}
      <div className="text-center space-y-1">
        <p className="rubric text-sm">
          {parroquia}
          {confesor ? ` · ${isEn ? 'Confessor' : 'Confesor'}: ${confesor}` : ''}
        </p>
      </div>

      {/* Selector de 5 pestañas en tipografía carmesí cursiva */}
      <nav
        aria-label={isEn ? 'Order of Penance sections' : 'Secciones del Ritual de la Penitencia'}
        className={`flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pb-3 border-b text-sm no-print ${
          vigilia ? 'border-[#E8C36A]/25' : 'border-[#E0D8CC]/80'
        }`}
      >
        <button type="button" onClick={() => setTab('cap1')} className={tabClass(tab === 'cap1')}>
          {isEn ? 'Chap. I · Individual (nn. 83–104)' : 'Cap. I · Un Penitente (nn. 83–104)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('cap2')} className={tabClass(tab === 'cap2')}>
          {isEn ? 'Chap. II · Communal (nn. 105–147)' : 'Cap. II · Varios Penitentes (nn. 105–147)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('cap3')} className={tabClass(tab === 'cap3')}>
          {isEn ? 'Chap. III · General Absolution (nn. 148–156)' : 'Cap. III · Absolución General (nn. 148–156)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('celebraciones')} className={tabClass(tab === 'celebraciones')}>
          {isEn ? 'Penitential Services (nn. 291–381)' : 'Celebraciones (nn. 291–381)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('examen')} className={tabClass(tab === 'examen')}>
          {isEn ? 'Examination & Norms (nn. 1–40, 382–384)' : 'Examen y Normas (nn. 1–40, 382–384)'}
        </button>
      </nav>

      {/* ===================================================================== */}
      {/* CAPÍTULO I · RECONCILIACIÓN DE UN SOLO PENITENTE (nn. 83–104)          */}
      {/* ===================================================================== */}
      {tab === 'cap1' && (
        <div className="space-y-8">
          <RiteSummaryNav
            vigilia={vigilia}
            items={[
              { id: 'pen1-acogida', label: isEn ? 'Reception (83–86)' : 'Acogida (83–86)' },
              { id: 'pen1-palabra', label: isEn ? 'Word of God (87–93)' : 'Palabra (87–93)' },
              { id: 'pen1-confesion', label: isEn ? 'Confession (94–101)' : 'Confesión (94–101)' },
              { id: 'pen1-absolucion', label: isEn ? 'Absolution (102)' : 'Absolución (102)' },
              { id: 'pen1-despedida', label: isEn ? 'Dismissal (103–104)' : 'Despedida (103–104)' },
              { id: 'pen1-censuras', label: isEn ? 'Appendix I (288–290)' : 'Apéndice I (288–290)' },
            ]}
          />

          {/* I. Acogida del Penitente */}
          <section id="pen1-acogida" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={
                isEn
                  ? 'I. Reception of the Penitent (nn. 83–86, 157–159)'
                  : 'I. Acogida del Penitente (nn. 83–86, 157–159)'
              }
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={83} />
              {isEn
                ? 'When the penitent comes to confess, the priest welcomes him warmly and greets him with kindness. Then the penitent makes the Sign of the Cross, and the priest may do so with him:'
                : 'Al acercarse el penitente a confesar sus pecados, el sacerdote lo acoge con caridad y lo saluda con afabilidad. Luego el penitente hace la señal de la cruz, que el sacerdote puede hacer juntamente con él:'}
            </p>
            <p className="priest-voice text-lg">
              <RubricatedText
                text={
                  isEn
                    ? 'In the name of the Father, and of the Son, ✠ and of the Holy Spirit. Amen.'
                    : 'En el nombre del Padre, y del Hijo, ✠ y del Espíritu Santo. Amén.'
                }
              />
            </p>

            <p className="rubric">
              <Num n="84–86" />
              {isEn
                ? 'The priest invites the penitent to have trust in God, using one of the following formulas (including Chapter IV options nn. 157–159):'
                : 'El sacerdote invita al penitente a confiar en Dios con alguna de las siguientes fórmulas (incluyendo las variantes del Cap. IV nn. 157–159):'}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
              {INVITACIONES_CONFIANZA.map((item, idx) => (
                <button
                  key={item.n}
                  type="button"
                  onClick={() => setInvIdx(idx)}
                  className={subSelectorClass(invIdx === idx)}
                >
                  {`n. ${item.n}${item.ref ? ` (${item.ref})` : ''}`}
                </button>
              ))}
            </div>
            <MissalParagraph
              vigilia={vigilia}
              text={isEn ? INVITACIONES_CONFIANZA[invIdx].text.en : INVITACIONES_CONFIANZA[invIdx].text.es}
            />
            <p className="rubric">
              {isEn
                ? 'If the penitent is unknown to the confessor, it is proper to inform the priest of his state of life, the time of his last confession, and any difficulties in living the Christian life.'
                : 'Si el penitente no es conocido por el confesor, conviene que le indique su estado de vida, el tiempo transcurrido desde la última confesión y las dificultades que encuentra en su vida cristiana.'}
            </p>
          </section>

          {/* II. Lectura de la Palabra de Dios */}
          <section id="pen1-palabra" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={
                isEn
                  ? 'II. Reading of the Word of God (nn. 87–93, 160–164)'
                  : 'II. Lectura de la Palabra de Dios (nn. 87–93, 160–164)'
              }
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={87} />
              {isEn
                ? 'Then the priest, or the penitent himself, may read or recite from memory a brief text of Sacred Scripture calling to conversion and trust in God’s mercy:'
                : 'A continuación, el sacerdote —o el mismo penitente— puede leer o recitar de memoria un breve texto de la Sagrada Escritura que mueva a la conversión y a la confianza en la misericordia:'}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
              {LECTURAS_BREVES_INDIVIDUAL.map((item, idx) => (
                <button
                  key={item.n}
                  type="button"
                  onClick={() => setLectIdx(idx)}
                  className={subSelectorClass(lectIdx === idx)}
                >
                  {`${item.ref} (n. ${item.n})`}
                </button>
              ))}
            </div>
            <div className="pl-3 border-l border-[#B89758]/50 space-y-1">
              <p className="rubric text-sm">
                <Num n={LECTURAS_BREVES_INDIVIDUAL[lectIdx].n} />
                {LECTURAS_BREVES_INDIVIDUAL[lectIdx].ref}
              </p>
              <p className="priest-voice text-lg">
                «{isEn ? LECTURAS_BREVES_INDIVIDUAL[lectIdx].lema.en : LECTURAS_BREVES_INDIVIDUAL[lectIdx].lema.es}»
              </p>
            </div>
          </section>

          {/* III. Confesión de los pecados y aceptación de la satisfacción */}
          <section id="pen1-confesion" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={
                isEn
                  ? 'III. Confession of Sins & Act of Contrition (nn. 94–101, 166–168)'
                  : 'III. Confesión, Satisfacción y Oración del Penitente (nn. 94–101, 166–168)'
              }
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={94} />
              {isEn
                ? 'The penitent confesses his sins. Where customary, he begins with the general formula (“I confess to almighty God…”). If necessary, the priest helps him make an integral confession, exhorts him to sincere sorrow, offers opportune counsel, and imposes a fitting penance (act of satisfaction) suited to the sins and condition of the penitent.'
                : 'El penitente confiesa sus pecados. Donde sea costumbre, puede comenzar diciendo «Yo confieso ante Dios todopoderoso…». Si es necesario, el sacerdote le ayuda a hacer una confesión íntegra, lo exhorta al sincero arrepentimiento, le da los consejos oportunos y le impone una obra de penitencia (satisfacción) proporcionada a la culpa y a su condición.'}
            </p>

            <p className="rubric">
              <Num n="95–101" />
              {isEn
                ? 'The priest then invites the penitent to express his sorrow (contrition) using one of the official formulas (nn. 95–101, 166–168):'
                : 'El sacerdote invita entonces al penitente a manifestar su arrepentimiento y propósito de enmienda con alguna de las oraciones del Ritual (nn. 95–101, 166–168):'}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
              {ORACIONES_PENITENTE.map((item, idx) => (
                <button
                  key={`${item.n}-${idx}`}
                  type="button"
                  onClick={() => setOrPenIdx(idx)}
                  className={subSelectorClass(orPenIdx === idx)}
                >
                  {`${isEn ? item.title.en : item.title.es} (n. ${item.n})`}
                </button>
              ))}
            </div>
            <MissalParagraph
              vigilia={vigilia}
              text={isEn ? ORACIONES_PENITENTE[orPenIdx].text.en : ORACIONES_PENITENTE[orPenIdx].text.es}
            />
          </section>

          {/* IV. Absolución Sacramental (n. 102) */}
          <section id="pen1-absolucion" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'IV. Sacramental Absolution (n. 102)' : 'IV. Absolución Sacramental (n. 102)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={102} />
              {isEn
                ? 'The priest extends his hands, or at least his right hand, over the head of the penitent and says:'
                : 'El sacerdote, extendiendo las manos —o al menos la mano derecha— sobre la cabeza del penitente, dice:'}
            </p>
            <div className="pl-4 border-l-2 border-[#9E1B1B] space-y-3">
              <MissalParagraph
                vigilia={vigilia}
                text={
                  isEn
                    ? 'God, the Father of mercies,\nthrough the death and resurrection of his Son\nhas reconciled the world to himself\nand poured out the Holy Spirit for the forgiveness of sins;\nthrough the ministry of the Church\nmay God grant you pardon and peace.'
                    : 'Dios, Padre misericordioso,\nque reconcilió consigo al mundo\npor la muerte y la resurrección de su Hijo\ny derramó el Espíritu Santo para la remisión de los pecados,\nte conceda, por el ministerio de la Iglesia,\nel perdón y la paz.'
                }
              />
              <p className="rubric">
                {isEn
                  ? 'Making the Sign of the Cross over the penitent, the priest pronounces the essential words of absolution:'
                  : 'Trazando la señal de la cruz sobre el penitente, pronuncia las palabras esenciales de la absolución:'}
              </p>
              <p className="priest-voice text-xl font-semibold leading-relaxed">
                <RubricatedText
                  text={
                    isEn
                      ? 'AND I ABSOLVE YOU FROM YOUR SINS\nIN THE NAME OF THE FATHER, AND OF THE SON, ✠ AND OF THE HOLY SPIRIT.'
                      : 'Y YO TE ABSUELVO DE TUS PECADOS\nEN EL NOMBRE DEL PADRE, Y DEL HIJO, ✠ Y DEL ESPÍRITU SANTO.'
                  }
                />
              </p>
              <DialogueLine
                v={isEn ? 'The penitent answers:' : 'El penitente responde:'}
                r={isEn ? 'Amen.' : 'Amén.'}
              />
            </div>

            <p className="rubric text-sm">
              <Num n={21} />
              {isEn
                ? 'In imminent danger of death, it suffices for the priest to say the essential words of the formula: “I absolve you from your sins in the name of the Father, and of the Son, ✠ and of the Holy Spirit.”'
                : 'En peligro inminente de muerte, basta que el sacerdote diga las palabras esenciales de la fórmula: «Yo te absuelvo de tus pecados en el nombre del Padre, y del Hijo, ✠ y del Espíritu Santo».'}
            </p>
          </section>

          {/* V. Alabanza a Dios y Despedida */}
          <section id="pen1-despedida" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={isEn ? 'V. Proclamation of Praise & Dismissal (nn. 103–104)' : 'V. Alabanza a Dios y Despedida (nn. 103–104)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={103} />
              {isEn
                ? 'After absolution, the priest continues:'
                : 'Dada la absolución, el sacerdote prosigue:'}
            </p>
            <DialogueLine
              v={isEn ? 'Give thanks to the Lord, for he is good.' : 'Den gracias al Señor, porque es bueno.'}
              r={isEn ? 'For his mercy endures for ever.' : 'Porque es eterna su misericordia.'}
            />
            <p className="rubric">
              <Num n={104} />
              {isEn
                ? 'Then the priest dismisses the reconciled penitent using one of the four formulas:'
                : 'Luego despide al penitente reconciliado con una de las cuatro fórmulas:'}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
              {DESPEDIDAS_INDIVIDUAL.map((item, idx) => (
                <button
                  key={`${item.n}-${idx}`}
                  type="button"
                  onClick={() => setDespIdx(idx)}
                  className={subSelectorClass(despIdx === idx)}
                >
                  {`${isEn ? 'Formula' : 'Fórmula'} ${idx + 1} (n. ${item.n})`}
                </button>
              ))}
            </div>
            <MissalParagraph
              vigilia={vigilia}
              text={isEn ? DESPEDIDAS_INDIVIDUAL[despIdx].text.en : DESPEDIDAS_INDIVIDUAL[despIdx].text.es}
            />
          </section>

          {/* Apéndice I · Absolución de Censuras y Dispensa de Irregularidad */}
          <section id="pen1-censuras" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={
                isEn
                  ? 'Appendix I · Absolution from Censures & Irregularities (nn. 288–290)'
                  : 'Apéndice I · Absolución de Censuras y Dispensa de Irregularidad (nn. 288–290)'
              }
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={288} />
              {isEn
                ? 'I. Absolution from Excommunication or Suspension in the Sacramental Forum: Before pronouncing the absolution of sins, the priest who has legitimate faculty (or any priest in danger of death) says:'
                : 'I. Absolución de la excomunión o suspensión en el fuero sacramental: Antes de dar la absolución de los pecados, el sacerdote con facultad legítima (o cualquier sacerdote en peligro de muerte) dice:'}
            </p>
            <p className="priest-voice text-lg">
              <RubricatedText
                text={
                  isEn
                    ? 'By the authority committed to me, I absolve you from the bond of excommunication (or: suspension / interdict) which you have incurred. In the name of the Father, and of the Son, ✠ and of the Holy Spirit. ℟. Amen.'
                    : 'Con la potestad que me ha sido concedida, yo te absuelvo del vínculo de la excomunión (o: suspensión / entredicho) en que has incurrido. En el nombre del Padre, y del Hijo, ✠ y del Espíritu Santo. ℟. Amén.'
                }
              />
            </p>
            <p className="rubric">
              <Num n={289} />
              {isEn
                ? 'II. Absolution from Excommunication Outside the Sacramental Forum: In the external forum (before witnesses or privately according to canon law), after a brief penitential invocation, the minister uses the same formula omitting the sacramental absolution of sins.'
                : 'II. Absolución de la excomunión fuera de la confesión sacramental: En el fuero externo, tras exhortar al arrepentimiento y rezar el Salmo 50 (51) o una súplica penitencial, se emplea la misma fórmula de levantamiento de la censura.'}
            </p>
            <p className="rubric">
              <Num n={290} />
              {isEn
                ? 'III. Dispensation from an Irregularity (in the sacramental forum, when the confessor has faculties):'
                : 'III. Dispensa de una irregularidad (en el fuero sacramental, cuando el confesor goza de la facultad correspondiente):'}
            </p>
            <p className="priest-voice text-lg">
              <RubricatedText
                text={
                  isEn
                    ? 'By the authority granted to me, I dispense you from the irregularity (or: impediment) you have incurred. In the name of the Father, and of the Son, ✠ and of the Holy Spirit. ℟. Amen.'
                    : 'Con la potestad que me ha sido concedida, te dispenso de la irregularidad (o: impedimento) en que has incurrido. En el nombre del Padre, y del Hijo, ✠ y del Espíritu Santo. ℟. Amén.'
                }
              />
            </p>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* CAPÍTULO II · VARIOS PENITENTES CON CONFESIÓN INDIVIDUAL (nn. 105–147) */}
      {/* ===================================================================== */}
      {tab === 'cap2' && (
        <div className="space-y-8">
          <RiteSummaryNav
            vigilia={vigilia}
            items={[
              { id: 'pen2-iniciales', label: isEn ? 'Introductory (105–116)' : 'Ritos Iniciales (105–116)' },
              { id: 'pen2-palabra', label: isEn ? 'Word of God (117–129)' : 'Palabra y Homilía (117–129)' },
              { id: 'pen2-reconcil', label: isEn ? 'Reconciliation (130–133)' : 'Reconciliación (130–133)' },
              { id: 'pen2-gracias', label: isEn ? 'Thanksgiving (134–142)' : 'Acción de Gracias (134–142)' },
              { id: 'pen2-despedida', label: isEn ? 'Blessing (143–147)' : 'Bendición (143–147)' },
            ]}
          />

          {/* I. Ritos Iniciales */}
          <section id="pen2-iniciales" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'I. Introductory Rites (nn. 105–116)' : 'I. Ritos Iniciales (nn. 105–116)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={105} />
              {isEn
                ? 'When the faithful are assembled, an appropriate hymn (e.g., Psalm 130 or a penitential song) is sung. Meanwhile the priests enter vested in alb or surplice and violet stole. After reverencing the altar, the presiding priest greets the assembly:'
                : 'Reunidos los fieles, se entona un canto penitencial apropiado mientras entran los sacerdotes revestidos de alba o sobrepelliz y estola morada. Tras hacer reverencia al altar, el celebrante que preside saluda al pueblo:'}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
              {SALUDOS_COMUNITARIOS.map((s, idx) => (
                <button
                  key={s.n}
                  type="button"
                  onClick={() => setSaludoIdx(idx)}
                  className={subSelectorClass(saludoIdx === idx)}
                >
                  {`${isEn ? 'Greeting' : 'Saludo'} ${idx + 1} (n. ${s.n})`}
                </button>
              ))}
            </div>
            <DialogueLine
              v={isEn ? SALUDOS_COMUNITARIOS[saludoIdx].v.en : SALUDOS_COMUNITARIOS[saludoIdx].v.es}
              r={isEn ? SALUDOS_COMUNITARIOS[saludoIdx].r.en : SALUDOS_COMUNITARIOS[saludoIdx].r.es}
            />

            <p className="rubric">
              <Num n={110} />
              {isEn
                ? 'Then the priest or another minister briefly introduces the meaning and order of the celebration. Next, the priest invites all to pray (“Let us pray”), pauses in silence, and says one of the six opening prayers (nn. 111–116):'
                : 'El sacerdote u otro ministro dirige una breve monición explicando el sentido y desarrollo de la celebración. Luego el sacerdote invita a orar («Oremos»), se guarda un breve silencio y dice una de las seis oraciones iniciales (nn. 111–116):'}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
              {ORACIONES_INICIALES_COMUNITARIAS.map((o, idx) => (
                <button
                  key={o.n}
                  type="button"
                  onClick={() => setOrIniIdx(idx)}
                  className={subSelectorClass(orIniIdx === idx)}
                >
                  {`n. ${o.n}`}
                </button>
              ))}
            </div>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? ORACIONES_INICIALES_COMUNITARIAS[orIniIdx].text.en
                  : ORACIONES_INICIALES_COMUNITARIAS[orIniIdx].text.es
              }
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
          </section>

          {/* II. Celebración de la Palabra de Dios */}
          <section id="pen2-palabra" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={
                isEn
                  ? 'II. Celebration of the Word of God (nn. 117–129, 169–270)'
                  : 'II. Celebración de la Palabra de Dios (nn. 117–129, 169–270)'
              }
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={117} />
              {isEn
                ? 'One or more readings from Sacred Scripture are proclaimed (if only one, preferably a Gospel), interspersed with a psalm or silent reflection. Two complete schemes are provided in the Ritual:'
                : 'Se proclaman una o varias lecturas de la Sagrada Escritura (si es solo una, preferentemente del Evangelio), intercalando un salmo o silencio meditativo. El Ritual ofrece dos esquemas completos:'}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 no-print">
              {LECCIONARIO_PENITENCIA.esquemas.map((esq, idx) => (
                <button
                  key={esq.id}
                  type="button"
                  onClick={() => setEsquemaLect(idx)}
                  className={subSelectorClass(esquemaLect === idx)}
                >
                  {isEn ? esq.title.en : esq.title.es}
                </button>
              ))}
            </div>
            <div className="space-y-2.5 pl-3 border-l border-[#B89758]/50">
              {LECCIONARIO_PENITENCIA.esquemas[esquemaLect].items.map((item, idx) => (
                <div key={idx} className="space-y-0.5">
                  <p className="rubric text-sm">
                    {isEn ? item.role.en : item.role.es} · <strong className="not-italic">{item.ref}</strong>
                  </p>
                  <p className="priest-voice text-base">{isEn ? item.lema.en : item.lema.es}</p>
                </div>
              ))}
            </div>

            <details className="pt-2">
              <summary className="rubric text-sm cursor-pointer hover:underline">
                {isEn
                  ? '▸ Open Complete Lectionary Index of Chapter IV (nn. 169–270, 275–287)'
                  : '▸ Consultar Elenco Completo del Leccionario del Cap. IV (nn. 169–270, 275–287)'}
              </summary>
              <div className="mt-3 space-y-2.5 pl-3 border-l border-[#E0D8CC]">
                {LECCIONARIO_PENITENCIA.catalogo.map((entry, i) => (
                  <div key={i}>
                    <p className="rubric text-xs font-semibold">{isEn ? entry.cat.en : entry.cat.es}</p>
                    <p className="priest-voice text-sm">{entry.refs}</p>
                  </div>
                ))}
              </div>
            </details>

            <p className="rubric">
              <Num n="128–129" />
              {isEn
                ? 'Homily and Examination of Conscience: Taking the scriptural readings as a starting point, the priest preaches a homily leading the faithful to conversion and renewal of life. A suitable period of silence follows for examining conscience (Appendix III may be used aloud or silently).'
                : 'Homilía y Examen de Conciencia: Partiendo de las lecturas proclamadas, el sacerdote pronuncia una homilía que mueva al arrepentimiento y a la renovación de vida. Sigue un tiempo conveniente de silencio para el examen de conciencia (puede guiarse con el Apéndice III).'}
            </p>
          </section>

          {/* III. Rito de la Reconciliación */}
          <section id="pen2-reconcil" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={
                isEn
                  ? 'III. Rite of Reconciliation (nn. 130–133, 271–274)'
                  : 'III. Rito de la Reconciliación (nn. 130–133, 271–274)'
              }
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={130} />
              {isEn
                ? 'Confession of Sins (General): At the deacon’s or priest’s invitation, all kneel or bow and recite together the Confiteor (“I confess to almighty God…”):'
                : 'Confesión general de los pecados: A la invitación del diácono o sacerdote, todos se arrodillan o se inclinan profundamente y recitan juntos el «Yo confieso»:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? 'I confess to almighty God\nand to you, my brothers and sisters,\nthat I have greatly sinned,\nin my thoughts and in my words,\nin what I have done and in what I have failed to do,\nthrough my fault, through my fault,\nthrough my most grievous fault;\ntherefore I ask blessed Mary ever-Virgin,\nall the Angels and Saints,\nand you, my brothers and sisters,\nto pray for me to the Lord our God.'
                  : 'Yo confieso ante Dios todopoderoso\ny ante ustedes, hermanos,\nque he pecado mucho de pensamiento, palabra, obra y omisión.\nPor mi culpa, por mi culpa, por mi gran culpa.\nPor eso ruego a santa María, siempre Virgen,\na los ángeles, a los santos y a ustedes, hermanos,\nque intercedan por mí ante Dios, nuestro Señor.'
              }
            />

            <p className="rubric">
              <Num n="131–132" />
              {isEn
                ? 'Standing, all join in a litany of supplication (Form I to the Father, or Form II to Christ), followed by the Lord’s Prayer:'
                : 'Puestos de pie, se elevan preces litánicas (Formulario I al Padre o Formulario II a Cristo), concluyendo con el Padrenuestro:'}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 no-print">
              {PRECES_CAP_II.map((form, idx) => (
                <button
                  key={form.id}
                  type="button"
                  onClick={() => setPrecesIdx(idx)}
                  className={subSelectorClass(precesIdx === idx)}
                >
                  {isEn ? form.title.en : form.title.es}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              <p className="priest-voice text-base">
                {isEn ? PRECES_CAP_II[precesIdx].invitation.en : PRECES_CAP_II[precesIdx].invitation.es}
              </p>
              <p className="rubric text-sm">
                ℟. {isEn ? PRECES_CAP_II[precesIdx].response.en : PRECES_CAP_II[precesIdx].response.es}
              </p>
              <ul className="space-y-1.5 pl-4 list-disc marker:text-[#9E1B1B]">
                {PRECES_CAP_II[precesIdx].petitions.map((pet, idx) => (
                  <li key={idx} className="priest-voice text-base">
                    {isEn ? pet.en : pet.es}
                  </li>
                ))}
              </ul>
              <p className="rubric text-sm">
                {isEn
                  ? 'Then all pray the Our Father together, and the priest concludes:'
                  : 'Luego todos rezan juntos el Padrenuestro, y el sacerdote concluye:'}
              </p>
              <MissalParagraph
                vigilia={vigilia}
                text={isEn ? PRECES_CAP_II[precesIdx].conclusion.en : PRECES_CAP_II[precesIdx].conclusion.es}
              />
            </div>

            <details className="pt-1">
              <summary className="rubric text-sm cursor-pointer hover:underline">
                {isEn
                  ? '▸ Additional Penitential Invocations (Cap. IV nn. 271–274)'
                  : '▸ Invocaciones Penitenciales Adicionales (Cap. IV nn. 271–274)'}
              </summary>
              <div className="mt-3 space-y-4 pl-3 border-l border-[#E0D8CC]">
                {INVOCACIONES_ADICIONALES.map((inv) => (
                  <div key={inv.n} className="space-y-1">
                    <p className="rubric text-xs font-semibold">
                      {isEn ? inv.title.en : inv.title.es} · ℟. {isEn ? inv.response.en : inv.response.es}
                    </p>
                    {inv.lines.map((l, idx) => (
                      <p key={idx} className="priest-voice text-sm">
                        — {isEn ? l.en : l.es}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </details>

            <p className="rubric">
              <Num n={133} />
              {isEn
                ? 'Individual Confession and Absolution: The penitents now go to the priests designated for individual confession. Each confessor receives the penitent, gives appropriate counsel and penance, and imparts individual absolution using the formula of n. 102 (“God, the Father of mercies… AND I ABSOLVE YOU FROM YOUR SINS IN THE NAME OF THE FATHER, AND OF THE SON, ✠ AND OF THE HOLY SPIRIT.”).'
                : 'Confesión y Absolución Individual: Los penitentes se acercan a los sacerdotes distribuidos en el templo para confesar individualmente sus pecados. Cada confesor acoge al penitente, le da un consejo breve, le impone la penitencia y le imparte la absolución individual con la fórmula del n. 102 («Dios, Padre misericordioso… Y YO TE ABSUELVO DE TUS PECADOS EN EL NOMBRE DEL PADRE, Y DEL HIJO, ✠ Y DEL ESPÍRITU SANTO»).'}
            </p>
          </section>

          {/* IV. Proclamación de Alabanza y Acción de Gracias */}
          <section id="pen2-gracias" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={
                isEn
                  ? 'IV. Proclamation of Praise for God’s Mercy (nn. 134–142)'
                  : 'IV. Acción de Gracias por la Misericordia de Dios (nn. 134–142)'
              }
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n="134–136" />
              {isEn
                ? 'When individual confessions have concluded, the priests return to the sanctuary. The presiding priest invites everyone to thank God for his mercy, singing or reciting the Magnificat (Lk 1:46–55), Psalm 136 (“His mercy endures for ever”), or Psalm 32. Then the priest says one of the seven concluding prayers of thanksgiving (nn. 137–142):'
                : 'Terminadas las confesiones individuales, los sacerdotes regresan al presbiterio. Quien preside invita a dar gracias entonando o recitando el Magníficat (Lc 1, 46–55), el Salmo 135 («Porque es eterna su misericordia») o el Salmo 31. Luego el sacerdote concluye con una de las siete oraciones de acción de gracias (nn. 137–142):'}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
              {ORACIONES_ACCION_GRACIAS.map((o, idx) => (
                <button
                  key={`${o.n}-${idx}`}
                  type="button"
                  onClick={() => setOrGraciasIdx(idx)}
                  className={subSelectorClass(orGraciasIdx === idx)}
                >
                  {`${isEn ? 'Prayer' : 'Oración'} ${idx + 1} (n. ${o.n})`}
                </button>
              ))}
            </div>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? ORACIONES_ACCION_GRACIAS[orGraciasIdx].text.en
                  : ORACIONES_ACCION_GRACIAS[orGraciasIdx].text.es
              }
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
          </section>

          {/* V. Bendición y Despedida */}
          <section id="pen2-despedida" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'V. Concluding Blessing & Dismissal (nn. 143–147)' : 'V. Bendición Final y Despedida (nn. 143–147)'}
              vigilia={vigilia}
            />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
              {BENDICIONES_CAP_II.map((b, idx) => (
                <button
                  key={b.n}
                  type="button"
                  onClick={() => setBendIdx(idx)}
                  className={subSelectorClass(bendIdx === idx)}
                >
                  {isEn ? b.title.en : b.title.es}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {BENDICIONES_CAP_II[bendIdx].lines.map((line, i) => (
                <DialogueLine
                  key={i}
                  v={isEn ? line.en : line.es}
                  r={isEn ? 'Amen.' : 'Amén.'}
                />
              ))}
              <p className="priest-voice text-lg">
                <RubricatedText
                  text={
                    isEn ? BENDICIONES_CAP_II[bendIdx].final.en : BENDICIONES_CAP_II[bendIdx].final.es
                  }
                />
              </p>
              <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
            </div>

            <p className="rubric">
              <Num n={147} />
              {isEn ? 'Then the deacon or priest dismisses the assembly:' : 'Finalmente el diácono o el sacerdote despide a la asamblea:'}
            </p>
            <DialogueLine
              v={
                isEn
                  ? 'The Lord has freed you from your sins. Go in peace.'
                  : 'El Señor ha perdonado sus pecados. Pueden ir en paz.'
              }
              r={isEn ? 'Thanks be to God.' : 'Demos gracias a Dios.'}
            />
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* CAPÍTULO III · CONFESIÓN Y ABSOLUCIÓN GENERAL (nn. 148–156)            */}
      {/* ===================================================================== */}
      {tab === 'cap3' && (
        <div className="space-y-8">
          <RiteSummaryNav
            vigilia={vigilia}
            items={[
              { id: 'pen3-normas', label: isEn ? 'Canonical Norms' : 'Disciplina Canónica' },
              { id: 'pen3-rito', label: isEn ? 'General Rite (148–153)' : 'Rito General (148–153)' },
              { id: 'pen3-urgencia', label: isEn ? 'Urgent / Danger (154–156)' : 'Urgencia / Peligro (154–156)' },
            ]}
          />

          {/* Normas Pastorales SCDF */}
          <section id="pen3-normas" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={
                isEn
                  ? 'Canonical Discipline · SCDF Pastoral Norms (I–XIII) & nn. 31–34'
                  : 'Disciplina Canónica · Normas Pastorales SCDF (I–XIII) y nn. 31–34'
              }
              vigilia={vigilia}
            />
            <p className="rubric">
              {isEn
                ? 'Individual and integral confession with individual absolution remains the only ordinary means of reconciliation. General absolution (Chapter III) may be imparted solely in imminent danger of death or grave necessity judged according to the norms of the Diocesan Bishop (CIC cc. 961–963).'
                : 'La confesión individual e íntegra seguida de absolución sigue siendo el único modo ordinario de reconciliación. La absolución general (Cap. III) solo es lícita en peligro inminente de muerte o grave necesidad conforme al juicio del Obispo diocesano (CIC cc. 961–963).'}
            </p>
            <div className="space-y-3 pl-3 border-l border-[#9E1B1B]/60">
              {NORMAS_SCDF_ABSOLUCION_GENERAL.map((norma) => (
                <div key={norma.roman} className="space-y-0.5">
                  <p className="rubric text-sm font-semibold">
                    <Num n={norma.roman} />
                    {isEn ? norma.title.en : norma.title.es}
                  </p>
                  <p className="priest-voice text-base">{isEn ? norma.summary.en : norma.summary.es}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Rito Ordinario de Absolución General */}
          <section id="pen3-rito" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={
                isEn
                  ? 'Order of General Confession & Absolution (nn. 148–153)'
                  : 'Rito de Confesión y Absolución General (nn. 148–153)'
              }
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={148} />
              {isEn
                ? 'The introductory rites, Liturgy of the Word, homily, and examination of conscience take place as in Chapter II (nn. 105–129).'
                : 'Los ritos iniciales, la celebración de la Palabra, la homilía y el examen de conciencia se realizan como en el Capítulo II (nn. 105–129).'}
            </p>

            <p className="rubric">
              <Num n={149} />
              {isEn
                ? 'Mandatory Admonition before General Absolution: The priest informs the penitents of the dispositions required for validity and fruitfulness:'
                : 'Monición obligatoria antes de la Absolución General: El sacerdote recuerda a los fieles las disposiciones indispensables para que la absolución sea válida y fructuosa:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? 'Brothers and sisters: For this general absolution to be valid and fruitful, each of you must be truly sorry for your sins, firmly resolve not to sin again, intend to repair any scandal or harm caused, and resolve to confess individually at the proper time all grave sins that cannot now be confessed individually.'
                  : 'Hermanos: Para recibir válida y fructuosamente esta absolución general, cada uno debe arrepentirse sinceramente de sus pecados, hacer el firme propósito de no volver a pecar, proponerse reparar los escándalos o daños causados y comprometerse a confesar individualmente, a su debido tiempo, los pecados graves que ahora no puede confesar en particular.'
              }
            />

            <p className="rubric">
              <Num n={150} />
              {isEn
                ? 'General Confession and External Sign: The priest proposes a concrete act of satisfaction for all (to which each may add another), and invites those wishing to receive absolution to manifest their repentance by an external sign (kneeling or bowing their heads), saying together “I confess to almighty God…” (Confiteor), followed by a litany and the Our Father.'
                : 'Confesión general y signo externo: El sacerdote señala una obra de satisfacción común para todos (a la que cada uno puede añadir otra) e invita a quienes desean recibir la absolución a manifestar su arrepentimiento con un signo externo (poniéndose de rodillas o inclinando la cabeza). Todos dicen juntos el «Yo confieso», seguido de preces breves y el Padrenuestro.'}
            </p>

            <p className="rubric">
              <Num n={151} />
              {isEn
                ? 'General Absolution: Extending his hands over the penitents, the priest pronounces the formula of absolution:'
                : 'Absolución General: El sacerdote, extendiendo las manos sobre los penitentes, pronuncia la fórmula de absolución:'}
            </p>
            <div className="pl-4 border-l-2 border-[#9E1B1B] space-y-3">
              <MissalParagraph
                vigilia={vigilia}
                text={
                  isEn
                    ? 'God, the Father of mercies,\nthrough the death and resurrection of his Son\nhas reconciled the world to himself\nand poured out the Holy Spirit for the forgiveness of sins;\nthrough the ministry of the Church\nmay God grant you pardon and peace.'
                    : 'Dios, Padre misericordioso,\nque reconcilió consigo al mundo\npor la muerte y la resurrección de su Hijo\ny derramó el Espíritu Santo para la remisión de los pecados,\nles conceda, por el ministerio de la Iglesia,\nel perdón y la paz.'
                }
              />
              <p className="priest-voice text-xl font-semibold leading-relaxed">
                <RubricatedText
                  text={
                    isEn
                      ? 'AND I ABSOLVE YOU FROM YOUR SINS\nIN THE NAME OF THE FATHER, AND OF THE SON, ✠ AND OF THE HOLY SPIRIT.'
                      : 'Y YO LOS ABSUELVO DE SUS PECADOS\nEN EL NOMBRE DEL PADRE, Y DEL HIJO, ✠ Y DEL ESPÍRITU SANTO.'
                  }
                />
              </p>
              <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />

              <OrElseSeparator lang={lang} />

              <p className="rubric text-sm">
                <Num n={152} />
                {isEn
                  ? 'Alternative Trinitarian Formula (n. 152):'
                  : 'Fórmula Trinitaria Alternativa (n. 152):'}
              </p>
              <MissalParagraph
                vigilia={vigilia}
                text={
                  isEn
                    ? 'May the Father, who has shown us his mercy, grant you forgiveness; may Christ, who died for sinners, heal you; may the Holy Spirit, who dwells in our hearts, fill you with peace. AND I ABSOLVE YOU FROM YOUR SINS IN THE NAME OF THE FATHER, AND OF THE SON, ✠ AND OF THE HOLY SPIRIT. ℟. Amen.'
                    : 'El Padre, que nos manifestó su misericordia, les conceda el perdón; Cristo, que murió por los pecadores, los sane; el Espíritu Santo, que habita en nuestros corazones, los llene de paz. Y YO LOS ABSUELVO DE SUS PECADOS EN EL NOMBRE DEL PADRE, Y DEL HIJO, ✠ Y DEL ESPÍRITU SANTO. ℟. Amén.'
                }
              />
            </div>

            <p className="rubric">
              <Num n={153} />
              {isEn
                ? 'Thanksgiving and Dismissal: The priest invites all to thank God with a brief psalm or hymn (omitting the concluding prayer of n. 137) and immediately imparts the blessing and dismissal as in nn. 143–147.'
                : 'Acción de gracias y despedida: El sacerdote invita a dar gracias con un canto o salmo breve —omitiendo la oración conclusiva del n. 137— e imparte enseguida la bendición y despedida como en los nn. 143–147.'}
            </p>
          </section>

          {/* Rito Breve y Peligro Inminente de Muerte */}
          <section id="pen3-urgencia" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={
                isEn
                  ? 'Brief Rite in Urgent Need & Danger of Death (nn. 154–156)'
                  : 'Rito Breve en Grave Urgencia y Peligro de Muerte (nn. 154–156)'
              }
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n="154–155" />
              {isEn
                ? 'When time is short, the priest briefly reminds the faithful of the need for contrition and future individual confession of grave sins, invites them to make an act of contrition, and immediately imparts general absolution (n. 151).'
                : 'Cuando apremia el tiempo, el sacerdote recuerda brevemente las condiciones de arrepentimiento y confesión individual posterior, invita a hacer un acto de contrición y da enseguida la absolución general (n. 151).'}
            </p>
            <p className="rubric">
              <Num n={156} />
              {isEn
                ? 'In imminent danger of death, after exhorting everyone briefly to an act of contrition (if time permits), it suffices to say:'
                : 'En peligro inminente de muerte, tras exhortar brevemente (si el tiempo lo permite) a hacer un acto de contrición, basta decir:'}
            </p>
            <p className="priest-voice text-xl font-semibold">
              <RubricatedText
                text={
                  isEn
                    ? 'I absolve you from your sins in the name of the Father, and of the Son, ✠ and of the Holy Spirit.'
                    : 'Yo los absuelvo de sus pecados en el nombre del Padre, y del Hijo, ✠ y del Espíritu Santo.'
                }
              />
            </p>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* APÉNDICE II · CELEBRACIONES PENITENCIALES (nn. 291–381)                */}
      {/* ===================================================================== */}
      {tab === 'celebraciones' && (
        <div className="space-y-8">
          <p className="rubric">
            <Num n="291–297" />
            {isEn
              ? 'Penitential services are celebrations of the Word of God that foster the spirit of penance and prepare for the Sacrament of Penance (they do not include sacramental absolution and must never be confused with it, n. 37). Select a scheme:'
              : 'Las celebraciones penitenciales son reuniones en torno a la Palabra de Dios que avivan el espíritu de conversión y preparan para el sacramento de la Penitencia (no incluyen absolución sacramental ni deben confundirse con ella, n. 37). Seleccione un esquema:'}
          </p>

          {/* Subselector de los 6 esquemas */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pb-2 border-b border-[#E0D8CC]/70 no-print">
            {CELEBRACIONES_APENDICE_II.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCelebId(c.id)}
                className={subSelectorClass(celebId === c.id)}
              >
                {`${isEn ? c.label.en : c.label.es} (${c.nn})`}
              </button>
            ))}
          </div>

          <section className="space-y-5">
            <MissalDivider
              symbol="❖"
              label={isEn ? activeCeleb.title.en : activeCeleb.title.es}
              vigilia={vigilia}
            />
            <p className="rubric">{isEn ? activeCeleb.intro.en : activeCeleb.intro.es}</p>

            {/* Oración inicial */}
            <div className="space-y-2">
              <p className="rubric font-semibold">
                {isEn ? 'Opening Prayer (after entrance hymn & greeting):' : 'Oración Inicial (tras el canto de entrada y el saludo):'}
              </p>
              <MissalParagraph
                vigilia={vigilia}
                text={isEn ? activeCeleb.oracionInicial.en : activeCeleb.oracionInicial.es}
              />
              <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
            </div>

            {/* Lecturas propias del esquema */}
            <div className="space-y-2">
              <p className="rubric font-semibold">
                {isEn ? 'Scripture Readings & Responsorial Psalm:' : 'Lecturas Bíblicas y Salmo Responsorial:'}
              </p>
              <div className="space-y-2 pl-3 border-l border-[#B89758]/50">
                {activeCeleb.lecturas.map((lect, i) => (
                  <div key={i}>
                    <p className="rubric text-sm font-semibold not-italic">{lect.ref}</p>
                    <p className="priest-voice text-base">{isEn ? lect.tema.en : lect.tema.es}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Particularidad (ej. Aspersión de Cuaresma I) */}
            {activeCeleb.particularidad && (
              <div className="space-y-2 pl-3 border-l-2 border-[#9E1B1B]">
                <p className="rubric font-semibold">
                  {isEn ? activeCeleb.particularidad.titulo.en : activeCeleb.particularidad.titulo.es}
                </p>
                <p className="priest-voice text-base">
                  {isEn ? activeCeleb.particularidad.texto.en : activeCeleb.particularidad.texto.es}
                </p>
              </div>
            )}

            {/* Examen breve propio (Niños / Jóvenes / Enfermos) */}
            {activeCeleb.examenBreve && (
              <div className="space-y-2">
                <p className="rubric font-semibold">
                  {isEn ? 'Guided Examination of Conscience:' : 'Examen de Conciencia Guiado:'}
                </p>
                <ul className="space-y-1.5 pl-4 list-disc marker:text-[#9E1B1B]">
                  {activeCeleb.examenBreve.map((q, idx) => (
                    <li key={idx} className="priest-voice text-base">
                      {isEn ? q.en : q.es}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Oración conclusiva */}
            <div className="space-y-2">
              <p className="rubric font-semibold">
                {isEn
                  ? 'Concluding Prayer (after Confiteor, Litany & Our Father):'
                  : 'Oración Conclusiva (después del Yo confieso, las preces y el Padrenuestro):'}
              </p>
              <MissalParagraph
                vigilia={vigilia}
                text={isEn ? activeCeleb.oracionFinal.en : activeCeleb.oracionFinal.es}
              />
              <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
            </div>

            {/* Bendición especial (Enfermos n. 380) */}
            {activeCeleb.bendicionEspecial && (
              <div className="space-y-2 pl-3 border-l-2 border-[#B89758]">
                <p className="priest-voice text-lg">
                  <RubricatedText
                    text={isEn ? activeCeleb.bendicionEspecial.en : activeCeleb.bendicionEspecial.es}
                  />
                </p>
                <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
              </div>
            )}
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* APÉNDICE III · EXAMEN DE CONCIENCIA Y OBSERVACIONES PREVIAS            */}
      {/* ===================================================================== */}
      {tab === 'examen' && (
        <div className="space-y-8">
          <RiteSummaryNav
            vigilia={vigilia}
            items={[
              { id: 'pen-examen-pre', label: isEn ? 'Preliminaries (382–383)' : 'Preliminares (382–383)' },
              { id: 'pen-examen-I', label: isEn ? 'I. Love of God' : 'I. Amor a Dios' },
              { id: 'pen-examen-II', label: isEn ? 'II. Love of Neighbor' : 'II. Amor al Prójimo' },
              { id: 'pen-examen-III', label: isEn ? 'III. Christian Perfection' : 'III. Perfección Cristiana' },
              { id: 'pen-obs', label: isEn ? 'Praenotanda (1–40)' : 'Observaciones Previas (1–40)' },
            ]}
          />

          {/* Examen de Conciencia */}
          <section id="pen-examen-pre" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={
                isEn
                  ? 'Appendix III · Examination of Conscience (nn. 382–384)'
                  : 'Apéndice III · Esquema para el Examen de Conciencia (nn. 382–384)'
              }
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n="382–383" />
              {isEn
                ? 'Preliminary questions before approaching the Sacrament of Reconciliation:'
                : 'Preguntas preliminares antes de acercarse al sacramento de la Reconciliación:'}
            </p>
            <ul className="space-y-2 pl-4 list-disc marker:text-[#9E1B1B]">
              {EXAMEN_CONCIENCIA_APENDICE_III.preliminares.map((q, idx) => (
                <li key={idx} className="priest-voice text-base">
                  {isEn ? q.en : q.es}
                </li>
              ))}
            </ul>
          </section>

          {EXAMEN_CONCIENCIA_APENDICE_III.secciones.map((sec) => (
            <section key={sec.id} id={`pen-examen-${sec.id}`} className="space-y-3 scroll-mt-24">
              <h4 className="rubric text-base font-semibold not-italic tracking-wide">
                {isEn ? sec.titulo.en : sec.titulo.es}
              </h4>
              <ol className="space-y-2 pl-5 list-decimal marker:text-[#9E1B1B] marker:font-cinzel">
                {sec.preguntas.map((q, idx) => (
                  <li key={idx} className="priest-voice text-base leading-relaxed">
                    {isEn ? q.en : q.es}
                  </li>
                ))}
              </ol>
            </section>
          ))}

          {/* Observaciones Previas (Praenotanda nn. 1–40) */}
          <section id="pen-obs" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={
                isEn
                  ? 'Introduction · General Norms of the Order of Penance (nn. 1–40)'
                  : 'Observaciones Previas · Normas Generales del Ritual (nn. 1–40)'
              }
              vigilia={vigilia}
            />
            <div className="space-y-4 pl-3 border-l border-[#B89758]/50">
              {OBSERVACIONES_PREVIAS_PENITENCIA.map((obs) => (
                <div key={obs.nn} className="space-y-1">
                  <p className="rubric text-sm font-semibold">
                    <Num n={obs.nn} />
                    {isEn ? obs.title.en : obs.title.es}
                  </p>
                  <p className="priest-voice text-base leading-relaxed">
                    {isEn ? obs.body.en : obs.body.es}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
