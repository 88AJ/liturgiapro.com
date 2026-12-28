import React, { useEffect, useState } from 'react';
import { ExequiasParams } from '../../types/liturgia';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { DialogueLine, OurFatherBlock } from './SacramentosInlineRites';
import { RiteSummaryNav, OrElseSeparator } from './BendicionalRites';
import {
  PRAENOTANDA_EXEQUIAS,
  LETANIA_PASCUAL_ENTRADA,
  COLECTAS_EXEQUIAS,
  LECCIONARIO_EXEQUIAL,
  BENDICION_SOLEMNE_EXEQUIAL,
} from '../../data/exequiasRitualData';
import {
  VELORIO_FORMULARIOS,
  LETANIA_SANTOS_PROCESION,
} from '../../data/exequiasVelorioData';

interface ExequiasRitualViewProps {
  data: ExequiasParams;
  lang?: 'es' | 'en';
  vigilia?: boolean;
}

type ExequiasTab = 'simplificado' | 'cenizas' | 'tipica' | 'velorio' | 'ninos' | 'normas';

const Num: React.FC<{ n: number | string }> = ({ n }) => (
  <span className="font-cinzel font-bold not-italic text-[#9E1B1B] mr-1.5">{n}.</span>
);

/**
 * Ritual de Exequias Cristianas (Ordo Exsequiarum · Adaptación CEM México / USCCB).
 * Incluye íntegramente:
 *   - Rito Simplificado de Cuerpo Presente (Formularios I y II · el más habitual en México)
 *   - Celebración de las Exequias ante la Urna de las Cenizas
 *   - Forma Típica de 3 Estaciones (Casa / Velorio · Templo · Panteón + Bendición del Sepulcro, Forms. I–II)
 *   - Preces antes de las Exequias: Al expirar, Ataúd, 5 Formularios de Velorio y Vigilia Comunitaria
 *   - Exequias de Niños (Bautizados y No Bautizados · Praenotanda nn. 13, 14 bis)
 *   - Observaciones Generales Previas (Praenotanda nn. 1–25 + notas pastorales de México)
 */
export const ExequiasRitualView: React.FC<ExequiasRitualViewProps> = ({
  data,
  lang = 'es',
  vigilia = false,
}) => {
  const isEn = lang === 'en';
  const [tab, setTab] = useState<ExequiasTab>(data.esAdulto ? 'simplificado' : 'ninos');
  const [fem, setFem] = useState<boolean>(false);
  const [conMisa, setConMisa] = useState<boolean>(true);
  const [formSimp, setFormSimp] = useState<'I' | 'II'>('I');
  const [formTipica, setFormTipica] = useState<'I' | 'II'>('I');
  const [colectaIdx, setColectaIdx] = useState<number>(0);
  const [velorioIdx, setVelorioIdx] = useState<number>(0);
  const [velorioSub, setVelorioSub] = useState<'vigilia' | 'velorio' | 'expirar' | 'ataud'>('vigilia');
  const [ministroVigilia, setMinistroVigilia] = useState<'ordenado' | 'laico'>('ordenado');
  const [ninoBautizado, setNinoBautizado] = useState<boolean>(true);

  useEffect(() => {
    if (!data.esAdulto) {
      setTab('ninos');
    } else if (tab === 'ninos') {
      setTab('simplificado');
    }
  }, [data.esAdulto]);

  const difunto = data.nombreDifunto.trim() || 'N.';
  const parroquia =
    data.nombreParroquia.trim() ||
    (isEn ? 'St. Peter the Apostle Parish' : 'Parroquia San Pedro Apóstol');
  const celebrante = data.nombreCelebrante.trim();
  const hno = fem ? 'nuestra hermana' : 'nuestro hermano';
  const siervo = fem ? 'sierva' : 'siervo';
  const el = fem ? 'ella' : 'él';
  const lo = fem ? 'la' : 'lo';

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

  const subClass = (active: boolean) =>
    `font-serif italic text-xs transition cursor-pointer ${
      active
        ? vigilia
          ? 'text-[#F5DFAA] font-bold underline decoration-[#E8C36A] underline-offset-4'
          : 'text-[#9E1B1B] font-bold underline decoration-[#9E1B1B] underline-offset-4'
        : vigilia
          ? 'text-[#C8B99B]/80 hover:text-[#FFF7E2]'
          : 'text-[#6B6156] hover:text-[#9E1B1B]'
    }`;

  const renderCirioPascual = (esCenizas = false) => (
    <div className="space-y-2 pl-3 border-l border-[#B89758]/60">
      <p className="rubric text-sm">
        {isEn
          ? 'Lighting the Paschal Candle (optional beside the coffin/urn):'
          : 'Encendido del Cirio Pascual (junto al féretro o a la urna):'}
      </p>
      <MissalParagraph
        vigilia={vigilia}
        text={
          isEn
            ? `Beside the ${esCenizas ? 'cremated remains' : 'body'} of our ${fem ? 'sister' : 'brother'} ${difunto}, we light, O Christ Jesus, this flame, symbol of your glorious risen Body; may the radiance of this light dispel our darkness and illumine our path of hope, until we reach you, eternal Splendor, who live and reign, immortal and glorious, for ever and ever.`
            : `Junto ${esCenizas ? 'a las cenizas' : 'al cuerpo, ahora sin vida,'} de ${hno} ${difunto}, encendemos, oh Cristo Jesús, esta llama, símbolo de tu cuerpo glorioso y resucitado; que el resplandor de esta luz ilumine nuestras tinieblas y alumbre nuestro camino de esperanza, hasta que lleguemos a ti, oh Claridad eterna, que vives y reinas, inmortal y glorioso, por los siglos de los siglos.`
        }
      />
      <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
    </div>
  );

  const renderLetaniaPascual = () => (
    <div className="space-y-2">
      <p className="rubric">
        {isEn
          ? 'Paschal Litany for the Deceased (or Psalm 114 with refrain “Blessed are those who die in the Lord”):'
          : 'Letanía Pascual por el difunto (o bien Salmo 113 con la antífona «Dichosos los que mueren en el Señor»):'}
      </p>
      <p className="rubric text-xs">
        ℟. {isEn ? 'Receive your servant into paradise.' : `Recibe a tu ${siervo} en el paraíso.`}
      </p>
      <ul className="space-y-1 pl-4 list-disc marker:text-[#9E1B1B]">
        {LETANIA_PASCUAL_ENTRADA.map((l, idx) => (
          <li key={idx} className="priest-voice text-base">
            {isEn ? l.en : l.es}
          </li>
        ))}
      </ul>
    </div>
  );

  const renderDespedidaFinal = (conBendicionSolemne = false) => (
    <div className="space-y-4">
      {conBendicionSolemne && (
        <div className="space-y-2.5">
          <p className="rubric">{isEn ? 'Solemn Funeral Blessing:' : 'Bendición solemne exequial:'}</p>
          <DialogueLine
            v={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
            r={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
          />
          {BENDICION_SOLEMNE_EXEQUIAL.invocaciones.map((inv, idx) => (
            <DialogueLine key={idx} v={isEn ? inv.en : inv.es} r={isEn ? 'Amen.' : 'Amén.'} />
          ))}
          <p className="priest-voice text-lg">
            <RubricatedText
              text={isEn ? BENDICION_SOLEMNE_EXEQUIAL.final.en : BENDICION_SOLEMNE_EXEQUIAL.final.es}
            />
          </p>
          <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
          <OrElseSeparator lang={lang} />
        </div>
      )}
      <div className="pl-4 border-l-2 border-[#9E1B1B] space-y-2">
        <DialogueLine
          v={isEn ? 'Eternal rest grant unto him (her), ✠ O Lord.' : 'Señor, ✠ dale el descanso eterno.'}
          r={isEn ? 'And let perpetual light shine upon him (her).' : `Y brille para ${el} la luz perpetua.`}
        />
        <DialogueLine
          v={isEn ? 'May he (she) rest in peace.' : 'Descanse en paz.'}
          r={isEn ? 'Amen.' : 'Amén.'}
        />
        <DialogueLine
          v={
            isEn
              ? 'May his (her) soul and the souls of all the faithful departed, through the mercy of God, rest in peace.'
              : 'Su alma y las almas de todos los fieles difuntos, por la misericordia de Dios, descansen en paz.'
          }
          r={isEn ? 'Amen.' : 'Amén.'}
        />
        <DialogueLine
          v={isEn ? 'Go in peace.' : 'Pueden ir en paz.'}
          r={isEn ? 'Thanks be to God.' : 'Demos gracias a Dios.'}
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-8 font-serif">
      {/* Cabecera + controles rápidos CEM México (Difunto/Difunta y Con/Sin Misa) */}
      <div className="text-center space-y-2">
        <p className="rubric text-sm">
          {parroquia}
          {difunto !== 'N.' ? ` · ${isEn ? 'Deceased' : fem ? 'Difunta' : 'Difunto'}: ${difunto}` : ''}
          {celebrante ? ` · ${isEn ? 'Presider' : 'Preside'}: ${celebrante}` : ''}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs no-print">
          <button type="button" onClick={() => setFem(false)} className={subClass(!fem)}>
            {isEn ? 'Brother (he/him)' : 'Hermano (él)'}
          </button>
          <span className="text-[#B89758]">·</span>
          <button type="button" onClick={() => setFem(true)} className={subClass(fem)}>
            {isEn ? 'Sister (she/her)' : 'Hermana (ella)'}
          </button>
          <span className="text-[#B89758]">|</span>
          <button type="button" onClick={() => setConMisa(true)} className={subClass(conMisa)}>
            {isEn ? 'With Funeral Mass' : 'Con Misa Exequial'}
          </button>
          <span className="text-[#B89758]">·</span>
          <button type="button" onClick={() => setConMisa(false)} className={subClass(!conMisa)}>
            {isEn ? 'Liturgy of the Word (No Mass)' : 'Sin Misa (Liturgia de la Palabra)'}
          </button>
        </div>
      </div>

      {/* Selector de 6 pestañas en tipografía carmesí cursiva */}
      <nav
        aria-label={isEn ? 'Order of Christian Funerals sections' : 'Secciones del Ritual de Exequias'}
        className={`flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 pb-3 border-b text-sm no-print ${
          vigilia ? 'border-[#E8C36A]/25' : 'border-[#E0D8CC]/80'
        }`}
      >
        <button type="button" onClick={() => setTab('simplificado')} className={tabClass(tab === 'simplificado')}>
          {isEn ? 'Body Present (Simplified)' : 'Cuerpo Presente (Rito Simplificado)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('cenizas')} className={tabClass(tab === 'cenizas')}>
          {isEn ? 'Cremated Remains' : 'Urna de Cenizas'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('tipica')} className={tabClass(tab === 'tipica')}>
          {isEn ? '3 Stations (Home·Church·Grave)' : 'Forma Típica (Casa·Templo·Panteón)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('velorio')} className={tabClass(tab === 'velorio')}>
          {isEn ? 'Wake & Vigil' : 'Velorio y Vigilia'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('ninos')} className={tabClass(tab === 'ninos')}>
          {isEn ? 'Children' : 'Exequias de Niños'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('normas')} className={tabClass(tab === 'normas')}>
          {isEn ? 'Praenotanda (1–25)' : 'Praenotanda (1–25)'}
        </button>
      </nav>

      {/* ===================================================================== */}
      {/* 1. RITO SIMPLIFICADO DE CUERPO PRESENTE (EL MÁS USADO EN MÉXICO)       */}
      {/* ===================================================================== */}
      {tab === 'simplificado' && (
        <div className="space-y-8">
          <div className="flex items-center justify-center gap-4 no-print">
            <button type="button" onClick={() => setFormSimp('I')} className={subClass(formSimp === 'I')}>
              {isEn ? 'Form I (Wis 3 / Jn 6)' : 'Formulario I (Sab 3 / Jn 6)'}
            </button>
            <span className="text-[#B89758]">·</span>
            <button type="button" onClick={() => setFormSimp('II')} className={subClass(formSimp === 'II')}>
              {isEn ? 'Form II (Is 25 / Jn 11)' : 'Formulario II (Is 25 / Jn 11)'}
            </button>
          </div>

          <RiteSummaryNav
            vigilia={vigilia}
            items={[
              { id: 'ex-atrio', label: isEn ? '1. Reception at Door' : '1. Recibimiento en el Atrio' },
              { id: 'ex-misa', label: isEn ? '2. Mass / Word' : '2. Misa o Palabra' },
              { id: 'ex-adios', label: isEn ? '3. Final Commendation' : '3. Último Adiós' },
            ]}
          />

          <section id="ex-atrio" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={
                isEn
                  ? `1. Reception of the Body at the Church Door (Form ${formSimp})`
                  : `1. Recibimiento del Difunto en el Atrio del Templo (Formulario ${formSimp})`
              }
              vigilia={vigilia}
            />
            <p className="rubric">
              {isEn
                ? 'At the entrance of the church, the minister greets the family warmly:'
                : 'Junto a la puerta del templo, el ministro recibe y saluda a los familiares:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                formSimp === 'I'
                  ? isEn
                    ? `Dear family and friends: The death of ${difunto} reminds us once again of our poverty before God; yet our Christian hope must never fail. Lift up your eyes to heaven and hope against hope: the Lord will raise your loved one from death to rejoice in his Kingdom.`
                    : `Queridos familiares y amigos: La muerte de su ser querido ${difunto} les hace experimentar, una vez más, hasta qué punto el hombre es pobre ante Dios. Pero su esperanza cristiana no debe desfallecer ante esta muerte. Levanten al cielo sus ojos y esperen contra toda esperanza: el Señor arrancará de la muerte a su ser querido y ${lo} hará gozar en su reino.`
                  : isEn
                    ? `Dear family and friends: In this hour of sorrow over the death of ${difunto}, with whom you shared so many years of love, the Church welcomes you to strengthen your hope. Trust in God, for he will help you and make your path straight.`
                    : `Queridos familiares y amigos: En este momento de dolor en que los ha sumido la muerte de ${difunto}, con quien convivieron largos años y a quien tanto amaban, la Iglesia los recibe y quiere reanimar y fortalecer su esperanza. Confíen en Dios, que él los ayudará; esperen en él y les allanará el camino.`
              }
            />

            <p className="rubric">
              {isEn
                ? 'The coffin is brought before the altar (beside the Paschal Candle). Once the family is seated, the minister greets the assembly:'
                : 'Se introduce el féretro ante el altar, colocando junto a él el cirio pascual. Situados los familiares, el ministro saluda a la asamblea:'}
            </p>
            <DialogueLine
              v={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
              r={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
            />
            <MissalParagraph
              vigilia={vigilia}
              text={
                formSimp === 'I'
                  ? isEn
                    ? `Dear brothers and sisters: Our presence here beside the mortal remains of ${difunto} is not merely a gesture of human sympathy, but an act of faith in the Resurrection of Christ who conquered death. May God grant us to listen with firm faith to his Word${conMisa ? ' and celebrate with hope the Eucharist, memorial of the Resurrection' : ''}.`
                    : `Queridos hermanos: Nuestra presencia aquí, junto a los restos mortales de ${hno} ${difunto}, no es sólo un hermoso gesto de afecto y condolencia, sino ante todo un acto de fe en la resurrección y en la victoria de Cristo sobre la muerte. Que Dios nos conceda escuchar con fe firme su palabra${conMisa ? ' y celebrar con gran esperanza la Eucaristía, memorial de la resurrección de su Hijo' : ''}.`
                  : isEn
                    ? `Brothers and sisters: We gather today in sorrow to profess before the body of ${difunto} our faith that life does not end at the grave, to surround this grieving family with love and prayer, and to ask God to forgive all failings of our ${fem ? 'sister' : 'brother'}.`
                    : `Hermanos: Nos hemos reunido hoy, en un momento especialmente triste y doloroso, en primer lugar para confesar ante el cuerpo de ${hno} ${difunto} nuestra fe en que la vida no termina junto al sepulcro; también para rodear con nuestro afecto y plegaria a su familia; y para pedir a Dios que perdone las culpas que durante su vida cometió ${hno}.`
              }
            />

            {renderCirioPascual(false)}
            {renderLetaniaPascual()}
          </section>

          <section id="ex-misa" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={
                conMisa
                  ? isEn
                    ? '2. Funeral Mass · Collect, Readings & Universal Prayer'
                    : '2. Misa Exequial · Colecta, Lecturas y Oración Universal'
                  : isEn
                    ? '2. Liturgy of the Word (Without Mass)'
                    : '2. Liturgia de la Palabra (Sin Misa)'
              }
              vigilia={vigilia}
            />
            <p className="rubric">
              {isEn
                ? 'Omitting the Penitential Act and Kyrie, the celebrant says the Collect (select from the official Collects):'
                : 'Omitidos el acto penitencial y el «Señor, ten piedad», el sacerdote dice la Oración Colecta:'}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
              {COLECTAS_EXEQUIAS.map((c, idx) => (
                <button key={c.id} type="button" onClick={() => setColectaIdx(idx)} className={subClass(colectaIdx === idx)}>
                  {isEn ? c.label.en : c.label.es}
                </button>
              ))}
            </div>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? COLECTAS_EXEQUIAS[colectaIdx].text(difunto, fem).en
                  : COLECTAS_EXEQUIAS[colectaIdx].text(difunto, fem).es
              }
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />

            {/* Leccionario */}
            <p className="rubric pt-2">
              {isEn ? 'Liturgy of the Word (Readings for this Form):' : 'Liturgia de la Palabra (Lecturas del Formulario):'}
            </p>
            <div className="space-y-2 pl-3 border-l border-[#B89758]/50">
              {LECCIONARIO_EXEQUIAL[formSimp === 'I' ? 0 : 1].items.map((item, i) => (
                <div key={i}>
                  <p className="rubric text-xs font-semibold">
                    {isEn ? item.role.en : item.role.es} · <span className="not-italic">{item.ref}</span>
                  </p>
                  <p className="priest-voice text-base">{isEn ? item.lema.en : item.lema.es}</p>
                </div>
              ))}
            </div>

            {/* Oración Universal */}
            <p className="rubric pt-2">
              {isEn ? 'Universal Prayer after the Homily:' : 'Oración Universal después de la Homilía:'}
            </p>
            <p className="rubric text-xs">℟. {isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'}</p>
            <ul className="space-y-1.5 pl-4 list-disc marker:text-[#9E1B1B]">
              {(formSimp === 'I'
                ? [
                    {
                      es: `Para que perdone los pecados de su ${siervo} ${difunto} y acepte sus buenas obras, roguemos al Señor.`,
                      en: `That God may forgive all sins of his servant ${difunto} and accept all good works, let us pray to the Lord.`,
                    },
                    {
                      es: `Para que ${lo} libre de toda pena merecida por sus culpas y pueda participar ya en el descanso eterno, roguemos al Señor.`,
                      en: `That he may free ${fem ? 'her' : 'him'} from every stain and grant eternal rest, let us pray to the Lord.`,
                    },
                    {
                      es: 'Para que, dejado ya este primer mundo, goce eternamente en el paraíso, roguemos al Señor.',
                      en: 'That having left this passing world, he (she) may rejoice for ever in paradise, let us pray to the Lord.',
                    },
                    {
                      es: `Para que a nosotros el Espíritu Santo nos lleve por las sendas de la fe y nos dé la esperanza firme de alcanzar, junto a ${hno}, el reino eterno, roguemos al Señor.`,
                      en: `That the Holy Spirit may console us in faith with the sure hope of reuniting in God’s Kingdom, let us pray to the Lord.`,
                    },
                  ]
                : [
                    {
                      es: `Para que el Señor, que se compadece de toda criatura, purifique con su misericordia y conceda los gozos del paraíso a ${hno} ${difunto}, roguemos al Señor.`,
                      en: `That the Lord of all mercy may purify ${difunto} and grant the joys of paradise, let us pray to the Lord.`,
                    },
                    {
                      es: `Para que el Señor, que ${lo} creó a imagen de su Hijo, le devuelva en el reino eterno la primitiva hermosura, roguemos al Señor.`,
                      en: `That the Lord who formed ${fem ? 'her' : 'him'} in Christ’s image may restore eternal splendor, let us pray to the Lord.`,
                    },
                    {
                      es: `Para que le conceda el descanso eterno y ${lo} haga gozar en la asamblea de los santos, roguemos al Señor.`,
                      en: 'That he may grant eternal rest in the company of the saints, let us pray to the Lord.',
                    },
                    {
                      es: `Para que el Señor, consuelo de los que lloran, alivie la tristeza de quienes ${lo} lloran y les conceda volver a ${fem ? 'encontrarla' : 'encontrarlo'} en el reino de Dios, roguemos al Señor.`,
                      en: 'That the Lord may comfort all who mourn with the hope of reunion in his Kingdom, let us pray to the Lord.',
                    },
                  ]
              ).map((p, i) => (
                <li key={i} className="priest-voice text-base">
                  {isEn ? p.en : p.es}
                </li>
              ))}
            </ul>

            {conMisa ? (
              <div className="space-y-2">
                <p className="rubric">
                  {isEn
                    ? 'Concluding Prayer of the Universal Prayer (Mass then continues through the Prayer after Communion, omitting the final blessing):'
                    : 'Oración conclusiva (la Misa prosigue hasta la Oración después de la Comunión, omitiéndose la bendición final para pasar al Último Adiós):'}
                </p>
                <MissalParagraph
                  vigilia={vigilia}
                  text={
                    isEn
                      ? `Lord, may our humble prayer avail your servant ${difunto}, that freed from every sin he (she) may share in your redemption. Through Christ our Lord.`
                      : `Señor, que nuestra oración suplicante sirva de provecho a tu ${fem ? 'hija' : 'hijo'} ${difunto}, para que, libre de todo pecado, participe ya de tu redención. Por Jesucristo, nuestro Señor.`
                  }
                />
                <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
              </div>
            ) : (
              <div className="space-y-2">
                <p className="rubric">
                  {isEn ? 'Without Mass, conclude the Universal Prayer with the Our Father:' : 'Sin Misa, se concluye la Oración Universal con el Padrenuestro:'}
                </p>
                <OurFatherBlock lang={lang} />
              </div>
            )}
          </section>

          <section id="ex-adios" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? '3. Final Commendation & Farewell' : '3. Último Adiós al Cuerpo del Difunto'}
              vigilia={vigilia}
            />
            <p className="rubric">
              {isEn
                ? 'Standing beside the coffin, the priest addresses the assembly:'
                : 'Colocado junto al féretro, el sacerdote se dirige a los fieles:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? `Because God has chosen to call our ${fem ? 'sister' : 'brother'} ${difunto} from this life to himself, we commit ${fem ? 'her' : 'his'} body to the earth, for we are dust and unto dust we shall return. Yet Christ was the first to rise from the dead, and we know that he will raise up our mortal bodies to be like his in glory. Therefore, we commend our ${fem ? 'sister' : 'brother'} to the Lord: may he receive ${fem ? 'her' : 'him'} into his peace and raise up ${fem ? 'her' : 'his'} body on the last day.`
                  : `Ya que Dios ha querido llamar a sí de este mundo a ${hno} ${difunto}, pronto sus familiares llevarán su cuerpo al panteón para darle cristiana sepultura. Pero, porque creemos que Cristo resucitó como primogénito de entre los muertos, confiamos que él transformará también este cuerpo ahora humillado y lo hará semejante a su cuerpo glorioso. Con esta esperanza encomendamos a Dios a ${hno}, para que ${lo} admita en la paz de su reino y ${lo} resucite en el último día.`
              }
            />

            <p className="rubric">
              {isEn
                ? 'Brief silence. The priest explains the sprinkling with holy water (Baptism) and incensation (temple of the Holy Spirit), walks around the coffin sprinkling and incensing it while the farewell song or invocations are recited:'
                : 'Todos oran en silencio. Luego el sacerdote recuerda el sentido del agua bendita (Bautismo) y del incienso (templo del Espíritu Santo), y rodea el féretro aspergiéndolo e incensándolo mientras se canta o recitan las invocaciones:'}
            </p>
            <div className="space-y-2 pl-3 border-l border-[#B89758]/50">
              <DialogueLine
                v={isEn ? 'May the Father, who invited you to the banquet of his Son, welcome you at the table of his Kingdom.' : 'Que el Padre, que te invitó a comer la carne inmaculada de su Hijo, te admita ahora en la mesa de su reino.'}
                r={isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
              />
              <DialogueLine
                v={isEn ? 'May Christ, the true Vine into whom you were grafted in Baptism, give you a share in his glorious life.' : `Que Cristo, vid verdadera, en quien fuiste ${fem ? 'injertada' : 'injertado'} por el bautismo, te haga participar ahora de su vida gloriosa.`}
                r={isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
              />
              <DialogueLine
                v={isEn ? 'May the Spirit of God, whose fire matured your faith, clothe your body in immortality.' : `Que el Espíritu de Dios, con cuyo fuego ardiente fuiste ${fem ? 'madurada' : 'madurado'}, revista tu cuerpo de inmortalidad.`}
                r={isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
              />
            </div>

            <p className="rubric">{isEn ? 'Prayer of Commendation:' : 'Oración de despedida:'}</p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? `Lord Jesus Christ, Redeemer of all humanity, welcome into your paradise our ${fem ? 'sister' : 'brother'} ${difunto}, whose eyes have closed to the light of this world to open upon you, true Light; free ${fem ? 'her' : 'him'} from the darkness of death and bring ${fem ? 'her' : 'him'} to the eternal wedding feast, where there is neither sorrow nor death, to behold your glorious face for ever and ever.`
                  : `Señor Jesucristo, redentor del género humano, te pedimos que des entrada en tu paraíso a ${hno} ${difunto}, que acaba de cerrar sus ojos a la luz de este mundo y los ha abierto para contemplarte a ti, Luz verdadera; ${fem ? 'líbrala' : 'líbralo'}, Señor, de la oscuridad de la muerte y haz que contigo goce en el festín de las bodas eternas, donde no hay ni tristeza ni muerte, y contemple tu rostro glorioso por los siglos de los siglos.`
              }
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />

            <p className="rubric text-sm">
              {isEn
                ? 'Optional brief words of gratitude from a family member. As the coffin is carried out to the hearse, Psalm 118 (“I shall not die, but live” / “This is the gate of the Lord”) or “In Paradisum” is sung:'
                : 'Un familiar puede expresar breves palabras de agradecimiento. Mientras sale el féretro hacia la carroza, se canta el Salmo 117 («No he de morir, viviré») o «Al paraíso te lleven los ángeles»:'}
            </p>
            <DialogueLine
              v={
                isEn
                  ? `May the Lord open the gates of salvation to our ${fem ? 'sister' : 'brother'} ${difunto}, and grant us the certainty that ${fem ? 'she' : 'he'} has not lost life, but rests in the Lord.`
                  : `Que el Señor abra las puertas de la salvación a ${hno} ${difunto}, y a todos nosotros nos dé la certeza de que no ha perdido la vida, sino que reposa en paz para la vida eterna.`
              }
              r={isEn ? 'Amen.' : 'Amén.'}
            />

            {renderDespedidaFinal(false)}
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 2. CELEBRACIÓN DE LAS EXEQUIAS ANTE LA URNA DE LAS CENIZAS             */}
      {/* ===================================================================== */}
      {tab === 'cenizas' && (
        <div className="space-y-8">
          <RiteSummaryNav
            vigilia={vigilia}
            items={[
              { id: 'cen-atrio', label: isEn ? '1. Reception of Urn' : '1. Recibimiento de Cenizas' },
              { id: 'cen-misa', label: isEn ? '2. Mass / Word' : '2. Misa o Palabra' },
              { id: 'cen-adios', label: isEn ? '3. Farewell to Remains' : '3. Último Adiós ante la Urna' },
            ]}
          />

          <section id="cen-atrio" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? '1. Reception of the Urn of Cremated Remains' : '1. Recibimiento de las Cenizas en el Atrio'}
              vigilia={vigilia}
            />
            <p className="rubric">
              {isEn
                ? 'Norm (Praenotanda n. 15 & Ad resurgendum cum Christo): After the funeral, the urn must be laid to rest in a sacred place (cemetery or parish columbarium/niche), never scattered or kept permanently at home.'
                : 'Nota pastoral (Praenotanda n. 15 y CEM México): Terminadas las exequias, las cenizas deben depositarse en lugar sagrado (panteón, iglesia o nicho/columbario parroquial), evitando conservarlas en casa o esparcirlas.'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? `Dear family and friends: In this painful hour following the death of ${difunto}, the Church welcomes you and seeks to strengthen your hope. Trust in God, who will uphold you and guide your steps.`
                  : `Queridos familiares y amigos: En este momento de dolor en que los ha sumido la muerte de ${difunto}, con quien convivieron largos años y a quien tanto amaban, la Iglesia los recibe y quiere reanimar y fortalecer su esperanza. Confíen en Dios, que él los ayudará; esperen en él y les allanará el camino.`
              }
            />
            <p className="rubric">
              {isEn
                ? 'The urn is placed on a worthy stand before the altar next to the Paschal Candle. The priest greets the assembly:'
                : 'Se introduce la urna de las cenizas y se coloca dignamente ante el altar junto al Cirio Pascual:'}
            </p>
            <DialogueLine
              v={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
              r={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
            />
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? `Brothers and sisters: We gather before the cremated remains of our ${fem ? 'sister' : 'brother'} ${difunto} to confess our faith that life does not end with the death of the body, to surround this grieving family with love and prayer, and to ask God to forgive all failings of our ${fem ? 'sister' : 'brother'}.`
                  : `Hermanos: Nos hemos reunido hoy, en un momento especialmente triste y doloroso, en primer lugar para confesar, ante las cenizas de ${hno} ${difunto}, nuestra fe en que la vida no termina con la muerte del cuerpo; también para rodear con nuestro afecto y plegaria a su familia; y finalmente para pedir a Dios que perdone las culpas que durante su vida cometió ${hno}. Que el Señor escuche nuestras plegarias y se compadezca ante las lágrimas de los que lloran.`
              }
            />
            {renderCirioPascual(true)}
            {renderLetaniaPascual()}
          </section>

          <section id="cen-misa" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={isEn ? '2. Funeral Mass or Liturgy of the Word' : '2. Misa Exequial o Liturgia de la Palabra'}
              vigilia={vigilia}
            />
            <p className="rubric">
              {isEn ? 'Collect (Form A or Form B):' : 'Oración Colecta (omitido el acto penitencial y el Señor, ten piedad):'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? COLECTAS_EXEQUIAS[2].text(difunto, fem).en
                  : COLECTAS_EXEQUIAS[2].text(difunto, fem).es
              }
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
            <OrElseSeparator lang={lang} />
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? COLECTAS_EXEQUIAS[3].text(difunto, fem).en
                  : COLECTAS_EXEQUIAS[3].text(difunto, fem).es
              }
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
            <p className="rubric">
              {isEn
                ? 'The Liturgy of the Word, Homily, Universal Prayer, and (if Mass is celebrated) Liturgy of the Eucharist proceed as usual up to the Prayer after Communion, omitting the final blessing.'
                : 'Prosiguen la Liturgia de la Palabra, Homilía, Oración Universal y (si hay Misa) la Liturgia Eucarística hasta la Oración después de la Comunión, omitiéndose la bendición final para hacer el Último Adiós ante la urna.'}
            </p>
          </section>

          <section id="cen-adios" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? '3. Final Commendation Before the Urn' : '3. Último Adiós ante la Urna de las Cenizas'}
              vigilia={vigilia}
            />
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? `Having prayed for our ${fem ? 'sister' : 'brother'} ${difunto}, we now bid farewell to ${fem ? 'her' : 'his'} cremated remains, the last visible sign we hold. The water we sprinkle reminds us of Baptism into Christ’s death and resurrection; the incense reminds us that these remains once belonged to a temple of the Holy Spirit, called to rise as living stones of the heavenly Jerusalem.`
                  : `Después de haber orado por ${hno} ${difunto}, vamos ahora a despedirnos de sus cenizas, la última presencia sensible que de ${el} tenemos. El agua que vamos a derramar sobre sus cenizas nos recuerda que en el bautismo fue ${fem ? 'hecha' : 'hecho'} miembro del cuerpo de Jesucristo resucitado. El incienso con que las perfumaremos nos traerá a la memoria que lo que ahora son cenizas fue templo del Espíritu Santo y está llamado a ser, por la resurrección, piedra viva de la Jerusalén celestial.`
              }
            />
            <p className="rubric">
              {isEn
                ? 'The priest sprinkles and incenses the urn while the trinitarian invocations (“Lord, have mercy”) or farewell hymn are sung, then says the closing prayer “Lord Jesus Christ, Redeemer of all humanity…” and concludes:'
                : 'El sacerdote asperja e inciensa la urna mientras se cantan o recitan las 3 invocaciones («Señor, ten piedad»), dice la oración «Señor Jesucristo, redentor del género humano…» y concluye:'}
            </p>
            {renderDespedidaFinal(false)}
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 3. FORMA TÍPICA DE 3 ESTACIONES (CASA · TEMPLO · PANTEÓN)              */}
      {/* ===================================================================== */}
      {tab === 'tipica' && (
        <div className="space-y-8">
          <div className="flex items-center justify-center gap-4 no-print">
            <button type="button" onClick={() => setFormTipica('I')} className={subClass(formTipica === 'I')}>
              {isEn ? 'Common Form I' : 'Formulario Común I'}
            </button>
            <span className="text-[#B89758]">·</span>
            <button type="button" onClick={() => setFormTipica('II')} className={subClass(formTipica === 'II')}>
              {isEn ? 'Common Form II' : 'Formulario Común II'}
            </button>
          </div>

          <RiteSummaryNav
            vigilia={vigilia}
            items={[
              { id: 'tip-casa', label: isEn ? '1–2. Home & Procession' : '1–2. Casa y Procesión' },
              { id: 'tip-templo', label: isEn ? '3–4. Church & Mass' : '3–4. Templo y Misa' },
              { id: 'tip-panteon', label: isEn ? '5–6. Cemetery & Grave Blessing' : '5–6. Panteón y Sepulcro' },
            ]}
          />

          <section id="tip-casa" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'Stations 1–2 · Home of the Deceased & Procession to Church' : 'Estaciones 1–2 · En Casa del Difunto y Procesión al Templo'}
              vigilia={vigilia}
            />
            <DialogueLine
              v={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
              r={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
            />
            <MissalParagraph
              vigilia={vigilia}
              text={
                formTipica === 'I'
                  ? isEn
                    ? `Brothers and sisters: The death of our dear ${fem ? 'sister' : 'brother'} ${difunto} grieves us and reminds us how brief human life is; yet our faith assures us that Christ lives for ever and his love is stronger than death. May the Father of mercies comfort you in this sorrow.`
                    : `Hermanos: La muerte de ${hno} ${difunto} nos entristece y nos recuerda cuán frágil y breve es la vida humana. Pero nuestra fe nos asegura que Cristo vive eternamente y que su amor es más fuerte que la muerte. Que el Padre de la misericordia y Dios de todo consuelo los conforte en esta tribulación.`
                  : isEn
                    ? `Dearly beloved: In his loving providence, the Lord has called ${difunto} from this world. Jesus invites us: “Come to me, all you who labor and are burdened, and I will give you rest.” Let us ask the Lord to grant ${fem ? 'her' : 'him'} peace among the saints.`
                    : `Amados hermanos: El Señor, en su amorosa providencia, acaba de llamar de este mundo a ${hno} ${difunto}. Jesús nos invita a confiar cuando dice: «Vengan a mí todos los que están cansados y agobiados, y yo los aliviaré». Pidamos al Señor que le conceda una mansión de paz entre sus santos.`
              }
            />
            <p className="rubric">
              {isEn
                ? 'Psalm 114 is recited with refrain (“Blessed are those who die in the Lord” / “May Christ receive you in paradise”), followed by the prayer before leaving the home:'
                : 'Se reza el Salmo 113 con antífona («Dichosos los que mueren en el Señor» / «Que Cristo te reciba en su paraíso»), seguido de la oración:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                formTipica === 'I'
                  ? isEn
                    ? `O God, just and merciful, look with love upon your servant ${difunto}, who through the waters of Baptism already shared in Christ’s liberating Passover, and grant ${fem ? 'her' : 'him'} entry into the true promised land in eternal communion with our Redeemer. Through Christ our Lord.`
                    : `Oh Dios, justo y clemente, mira con amor a tu ${siervo} ${difunto}, que por medio del agua del bautismo participó ya de la Pascua liberadora de Cristo, y concédele entrar en la verdadera tierra de promisión en eterna comunión con su Redentor, nuestro Señor Jesucristo. Él, que vive y reina por los siglos de los siglos.`
                  : isEn
                    ? `Receive, O Lord, your servant ${difunto}, coming now to your presence from the Egypt of this world: may your holy angels lead ${fem ? 'her' : 'him'} into the true promised land, for although having sinned, ${fem ? 'she' : 'he'} never denied Father, Son, and Holy Spirit. Through Christ our Lord.`
                    : `Recibe, Señor, a tu ${siervo} ${difunto}, que, salido del Egipto de este mundo, llega ahora a tu presencia; que los santos ángeles salgan a su encuentro y ${lo} introduzcan en la verdadera tierra de promisión; reconóce${lo} como criatura tuya y no te acuerdes de sus culpas pasadas, pues jamás negó al Padre, al Hijo ni al Espíritu Santo. Por Jesucristo, nuestro Señor.`
              }
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
          </section>

          <section id="tip-templo" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={isEn ? 'Stations 3–4 · At the Church (Mass or Word)' : 'Estaciones 3–4 · Estación en el Templo y Misa Exequial'}
              vigilia={vigilia}
            />
            {renderCirioPascual(false)}
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? COLECTAS_EXEQUIAS[formTipica === 'I' ? 4 : 5].text(difunto, fem).en
                  : COLECTAS_EXEQUIAS[formTipica === 'I' ? 4 : 5].text(difunto, fem).es
              }
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
            <p className="rubric">
              {isEn
                ? 'After the Liturgy of the Word, Homily, Universal Prayer, and (if celebrated) Mass up to the Prayer after Communion, omit the dismissal and form the procession to the cemetery, singing “In Paradisum”:'
                : 'Después de la Misa (o Liturgia de la Palabra y Padrenuestro), omitida la bendición y despedida, se saca el féretro hacia el panteón entonando:'}
            </p>
            <p className="priest-voice text-lg italic pl-3 border-l border-[#B89758]/60">
              {formTipica === 'I'
                ? isEn
                  ? 'May the angels lead you into paradise; may the martyrs come to welcome you and take you to the holy city, the new and eternal Jerusalem.'
                  : 'Al paraíso te lleven los ángeles, a tu llegada te reciban los mártires y te introduzcan en la ciudad santa de Jerusalén.'
                : isEn
                  ? 'May choirs of angels welcome you, and where Lazarus is poor no longer may you find eternal rest.'
                  : 'El coro de los ángeles te reciba, y junto con Lázaro, pobre en esta vida, tengas descanso eterno.'}
            </p>

            <details className="pt-1">
              <summary className="rubric text-sm cursor-pointer hover:underline">
                {isEn
                  ? '▸ Litany of the Saints for the Procession to the Cemetery'
                  : '▸ Letanía de los Santos durante la Procesión al Panteón'}
              </summary>
              <div className="mt-2.5 space-y-1.5 pl-3 border-l border-[#E0D8CC]">
                {LETANIA_SANTOS_PROCESION.map((item, idx) => (
                  <p key={idx} className="priest-voice text-sm">
                    {isEn ? item.saint.en : item.saint.es},{' '}
                    <span className="italic">
                      {isEn
                        ? `pray for ${fem ? 'her' : 'him'}.`
                        : `${item.plural ? 'rueguen' : 'ruega'} por ${el}.`}
                    </span>
                  </p>
                ))}
              </div>
            </details>
          </section>

          <section id="tip-panteon" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'Station 6 · Blessing of the Grave & Committal' : 'Estación 6 · En el Panteón: Bendición del Sepulcro y Sepultura'}
              vigilia={vigilia}
            />
            <p className="rubric">
              {isEn
                ? 'Psalm 118 (“Open to me the gates of salvation” / “If we die with Christ we shall live with him”), followed by the Prayer and Blessing of the Grave (omit bracketed phrase if the grave is already blessed):'
                : 'Salmo 117 («Ábranme las puertas de la salvación» / «Si morimos con Cristo, viviremos con él»), seguido de la Oración sobre el sepulcro (si ya está bendecido, se omite lo entre corchetes):'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                formTipica === 'I'
                  ? isEn
                    ? `Lord Jesus Christ, by your own three days in the tomb, you hallowed the graves of all who believe in you and so made the grave a sign of hope that promises resurrection even as it claims our mortal bodies. [Deign to bless ✠ this grave and] grant that our ${fem ? 'sister' : 'brother'} ${difunto} may sleep here in peace until you awaken ${fem ? 'her' : 'him'} to glory, for you are the resurrection and the life. Who live and reign for ever and ever.`
                    : `Señor Jesucristo, que al descansar tres días en el sepulcro santificaste la tumba de los que creen en ti, de tal forma que la sepultura no solo sirviera para enterrar el cuerpo, sino también para acrecentar nuestra esperanza en la resurrección, [dígnate ben✠decir esta tumba y] concede a ${hno} ${difunto} descansar aquí de sus fatigas, durmiendo en la paz de este sepulcro, hasta el día en que tú, que eres la Resurrección y la Vida, ${lo} resucites y ${lo} ilumines con la contemplación de tu rostro glorioso. Tú, que vives y reinas por los siglos de los siglos.`
                  : isEn
                    ? `O God, by whose mercy the faithful departed find rest, [send your holy Angel to watch over and bless ✠ this grave.] Let your servant ${difunto}, whose body we bury here, obtain pardon of all sins and rise in glory with all the saints. Through Christ our Lord.`
                    : `Oh Dios, en cuya misericordia encuentran su descanso las almas de los fieles, [dígnate ben✠decir este sepulcro y] manda a tus santos ángeles que custodien esta tumba; que ${hno} ${difunto}, que va a ser ${fem ? 'enterrada' : 'enterrado'} en ella, obtenga el perdón de todos sus pecados y resucite ${fem ? 'gloriosa' : 'glorioso'} al final de los tiempos con todos los santos. Por Jesucristo, nuestro Señor.`
              }
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />

            <p className="rubric">
              {isEn
                ? 'After sprinkling and incensing the coffin and lowering it into the grave, the priest prays:'
                : 'Después de asperjar e incensar el féretro y depositar el cuerpo en el sepulcro, el sacerdote dice:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? `Into your hands, Father of mercies, we commend our ${fem ? 'sister' : 'brother'} ${difunto} in the sure and certain hope that, together with all who have died in Christ, ${fem ? 'she' : 'he'} will rise with him on the last day. We give you thanks for the blessings which you bestowed upon ${fem ? 'her' : 'him'} in this life. Merciful Lord, open to ${fem ? 'her' : 'him'} the gates of paradise and help us who remain to comfort one another with assurances of faith until we all meet in Christ. Through Christ our Lord.`
                  : `A tus manos, Padre de bondad, encomendamos el alma de ${hno} ${difunto}, con la firme esperanza de que resucitará en el último día con todos los que han muerto en Cristo. Te damos gracias por todos los dones con que ${lo} enriqueciste a lo largo de su vida. Dios de misericordia, ábrele las puertas de tu mansión, y a sus familiares y a todos nosotros concédenos saber consolarnos con palabras de fe hasta volver a reunirnos con ${el} en el gozo de tu reino eterno. Por Jesucristo, nuestro Señor.`
              }
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />

            {renderDespedidaFinal(true)}
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 4. VELORIO Y VIGILIA COMUNITARIA (PRECES ANTES DE LAS EXEQUIAS)        */}
      {/* ===================================================================== */}
      {tab === 'velorio' && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 no-print">
            <button type="button" onClick={() => setVelorioSub('vigilia')} className={subClass(velorioSub === 'vigilia')}>
              {isEn ? 'Communal Vigil Service' : 'Vigilia Comunitaria de Oración'}
            </button>
            <span className="text-[#B89758]">·</span>
            <button type="button" onClick={() => setVelorioSub('velorio')} className={subClass(velorioSub === 'velorio')}>
              {isEn ? '5 Wake Forms (I–V)' : '5 Formularios de Velorio (I–V)'}
            </button>
            <span className="text-[#B89758]">·</span>
            <button type="button" onClick={() => setVelorioSub('expirar')} className={subClass(velorioSub === 'expirar')}>
              {isEn ? 'At the Moment of Death' : 'En el Momento de Expirar'}
            </button>
            <span className="text-[#B89758]">·</span>
            <button type="button" onClick={() => setVelorioSub('ataud')} className={subClass(velorioSub === 'ataud')}>
              {isEn ? 'Placing & Closing Coffin' : 'Colocación y Cierre del Ataúd'}
            </button>
          </div>

          {velorioSub === 'vigilia' && (
            <section className="space-y-4">
              <MissalDivider
                symbol="✠"
                label={isEn ? 'Communal Vigil of Prayer for the Deceased' : 'Vigilia Comunitaria de Oración en el Velorio'}
                vigilia={vigilia}
              />
              <div className="flex items-center gap-3 no-print">
                <button
                  type="button"
                  onClick={() => setMinistroVigilia('ordenado')}
                  className={subClass(ministroVigilia === 'ordenado')}
                >
                  {isEn ? 'Presided by Priest / Deacon' : 'Preside Sacerdote o Diácono'}
                </button>
                <span className="text-[#B89758]">·</span>
                <button
                  type="button"
                  onClick={() => setMinistroVigilia('laico')}
                  className={subClass(ministroVigilia === 'laico')}
                >
                  {isEn ? 'Led by Lay Minister' : 'Dirige un Laico'}
                </button>
              </div>
              {ministroVigilia === 'ordenado' ? (
                <DialogueLine
                  v={
                    isEn
                      ? 'The Lord, who through the resurrection of his Son has given us new birth to a living hope, be with you all.'
                      : 'El Señor, que por la resurrección de su Hijo nos ha hecho nacer para una esperanza viva, esté con todos ustedes.'
                  }
                  r={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
                />
              ) : (
                <DialogueLine
                  v={
                    isEn
                      ? 'Let us bless the Lord, who through the resurrection of his Son has given us new birth to a living hope.'
                      : 'Bendigamos al Señor, que por la resurrección de su Hijo nos ha hecho nacer para una esperanza viva.'
                  }
                  r={isEn ? 'Amen.' : 'Amén.'}
                />
              )}
              <MissalParagraph
                vigilia={vigilia}
                text={
                  isEn
                    ? `Brothers and sisters: Though sorrow over the recent loss of our loved one ${difunto} fills our hearts, let us kindle the flame of faith so that Christian hope may guide our prayer as we commend our ${fem ? 'sister' : 'brother'} into the hands of the Father of mercies.`
                    : `Hermanos: Si bien el dolor por la pérdida aún tan reciente de un ser querido llena nuestros corazones y ensombrece nuestros ojos, avivemos en nosotros la llama de la fe, para que la esperanza que Cristo ha hecho habitar en nosotros conduzca ahora nuestra oración para encomendar a ${hno} ${difunto} en las manos del Señor, Padre misericordioso y Dios de todo consuelo.`
                }
              />
              <p className="rubric">
                {isEn
                  ? 'Psalm 130 (“My soul waits for the Lord”) → Opening Prayer → Scripture Reading (Wis 2:1–5, 21–23; 3:1–6 — “God formed man to be imperishable” — or Funeral Lectionary) → Apostles’ Creed → Final Intercessions (“You who are the resurrection and the life, hear us”) → Our Father or Concluding Prayer:'
                  : 'Salmo 129 (Ant. «Mi alma espera en el Señor») → Oración → Lectura bíblica (Sab 2, 1–5. 21–23; 3, 1–6: «Dios creó al hombre para la inmortalidad») → Credo de los Apóstoles → Preces finales (℟. «Tú que eres la resurrección y la vida, escúchanos») → Padrenuestro y Oración conclusiva:'}
              </p>
              <MissalParagraph
                vigilia={vigilia}
                text={
                  isEn
                    ? `Hear our prayers, O Lord, and have mercy on your servant ${difunto}, who strove to do your will; since true faith united ${fem ? 'her' : 'him'} to your faithful people on earth, may your mercy now join ${fem ? 'her' : 'him'} to the company of angels and saints. Through Christ our Lord.`
                    : `Escucha, Señor, nuestras súplicas y ten misericordia de tu ${siervo} ${difunto}, para que no sufra castigo por sus pecados, pues deseó cumplir tu voluntad; y, ya que la verdadera fe ${lo} unió aquí en la tierra al pueblo fiel, que tu bondad ahora ${lo} una al coro de los ángeles y elegidos. Tú que vives y reinas por los siglos de los siglos.`
                }
              />
              <DialogueLine
                v={isEn ? 'Eternal rest grant unto him (her), O Lord.' : 'Señor, dale el descanso eterno.'}
                r={isEn ? 'And let perpetual light shine upon him (her).' : `Y brille para ${el} la luz eterna.`}
              />
            </section>
          )}

          {velorioSub === 'velorio' && (
            <section className="space-y-4">
              <MissalDivider
                symbol="❖"
                label={isEn ? '5 Prayer Forms at the Wake (I–V)' : '5 Formularios para Orar en el Velorio / Capilla de Velación'}
                vigilia={vigilia}
              />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
                {VELORIO_FORMULARIOS.map((f, idx) => (
                  <button key={f.id} type="button" onClick={() => setVelorioIdx(idx)} className={subClass(velorioIdx === idx)}>
                    {isEn ? f.title.en : f.title.es}
                  </button>
                ))}
              </div>
              {(() => {
                const vf = VELORIO_FORMULARIOS[velorioIdx];
                return (
                  <div className="space-y-3">
                    <p className="priest-voice text-base italic pl-3 border-l border-[#B89758]/60">
                      <span className="rubric text-xs mr-2">Ant.</span>
                      {isEn ? vf.antifona(fem).en : vf.antifona(fem).es}
                    </p>
                    <p className="priest-voice text-base">{isEn ? vf.intro(difunto, fem).en : vf.intro(difunto, fem).es}</p>
                    <p className="rubric text-xs">℟. {isEn ? vf.response.en : vf.response.es}</p>
                    <ul className="space-y-1.5 pl-4 list-disc marker:text-[#9E1B1B]">
                      {vf.preces(difunto, fem).map((p, idx) => (
                        <li key={idx} className="priest-voice text-base">
                          {isEn ? p.en : p.es}
                        </li>
                      ))}
                    </ul>
                    <MissalParagraph vigilia={vigilia} text={isEn ? vf.oracion(difunto, fem).en : vf.oracion(difunto, fem).es} />
                    <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
                  </div>
                );
              })()}
            </section>
          )}

          {velorioSub === 'expirar' && (
            <section className="space-y-4">
              <MissalDivider
                symbol="✠"
                label={isEn ? 'Prayers at the Moment of Death' : 'Preces en el Momento de Expirar'}
                vigilia={vigilia}
              />
              <p className="rubric">
                {isEn
                  ? 'Tracing the Sign of the Cross on the forehead or offering the crucifix to kiss:'
                  : 'Al trazar la cruz en la frente u ofrecer el crucifijo:'}
              </p>
              <p className="priest-voice text-lg">
                {isEn
                  ? 'May the Lord guard your departure from this world and your entrance into his Kingdom, in his peace and love.'
                  : 'El Señor guarde tu salida de este mundo y tu entrada en su reino, en su paz y en su amor.'}
              </p>
              <p className="rubric">
                {isEn ? 'Upon closing the eyes of the deceased:' : 'Al cerrarle los ojos, uno de los familiares puede decir:'}
              </p>
              <MissalParagraph
                vigilia={vigilia}
                text={
                  isEn
                    ? `Grant, O Lord, to our ${fem ? 'sister' : 'brother'} ${difunto}, whose eyes will no longer see the light of this world, to behold your beauty for ever and rejoice in your presence for ever and ever.`
                    : `Concede, Señor, a ${hno} ${difunto}, cuyos ojos no verán más la luz de este mundo, contemplar eternamente tu belleza y gozar de tu presencia por los siglos de los siglos.`
                }
              />
              <DialogueLine
                v={isEn ? 'Saints of God, come to his (her) aid! Come to meet him (her), angels of the Lord!' : 'Vengan en su ayuda, santos de Dios; salgan a su encuentro, ángeles del Señor.'}
                r={isEn ? 'Receive his (her) soul and present him (her) to God the Most High.' : 'Reciban su alma y preséntenla ante el Altísimo.'}
              />
              <MissalParagraph
                vigilia={vigilia}
                text={
                  isEn
                    ? `We pray, O Lord, that your servant ${difunto}, now dead to this world, may live for you, and that your merciful love may blot out whatever sins were committed through human frailty. Through Christ our Lord.`
                    : `Te pedimos, Señor, que tu ${siervo} ${difunto}, que ha muerto ya para este mundo, viva ahora para ti y que tu amor misericordioso borre los pecados que cometió por fragilidad humana. Por Jesucristo, nuestro Señor.`
                }
              />
              <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
            </section>
          )}

          {velorioSub === 'ataud' && (
            <section className="space-y-4">
              <MissalDivider
                symbol="❖"
                label={isEn ? 'Placing the Body in the Coffin & Closing the Coffin' : 'Colocación del Cuerpo y Cierre del Ataúd'}
                vigilia={vigilia}
              />
              <p className="rubric">{isEn ? 'When placing the body in the coffin:' : 'Al colocar el cuerpo en el ataúd:'}</p>
              <MissalParagraph
                vigilia={vigilia}
                text={
                  isEn
                    ? 'Lord, you have said: “Unless a grain of wheat falls to the ground and dies, it remains just a grain of wheat; but if it dies, it produces much fruit.” Grant that this body, humbled by death, may rest from its labors and, like a seed of resurrection, await your coming while the soul rejoices among the saints for ever and ever.'
                    : 'Señor, tú que has dicho: «Si el grano de trigo muere, da mucho fruto», haz que este cuerpo, humillado ahora por la muerte, descanse de sus fatigas y, como semilla de resurrección, espere tu venida, mientras su alma goza entre los santos por los siglos de los siglos.'
                }
              />
              <p className="rubric">{isEn ? 'When closing the coffin:' : 'Al cerrar el ataúd:'}</p>
              <MissalParagraph
                vigilia={vigilia}
                text={
                  isEn
                    ? `Lord, at this moment when this beloved face disappears from our sight, we lift our eyes to you: grant that our ${fem ? 'sister' : 'brother'} ${difunto} may behold you face to face in your Kingdom, and strengthen our hope of seeing ${fem ? 'her' : 'him'} again in your presence for ever and ever.`
                    : `Señor, en este momento en que va a desaparecer para siempre de nuestros ojos este rostro que nos ha sido tan querido, levantamos hacia ti nuestra mirada; haz que ${hno} ${difunto} pueda contemplarte cara a cara en tu reino, y aviva en nosotros la esperanza de volver a ver este mismo rostro junto a ti por los siglos de los siglos.`
                }
              />
              <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
            </section>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* 5. EXEQUIAS DE NIÑOS (BAUTIZADOS Y NO BAUTIZADOS · CEM MÉXICO)         */}
      {/* ===================================================================== */}
      {tab === 'ninos' && (
        <section className="space-y-6">
          <MissalDivider
            symbol="✠"
            label={isEn ? 'Funeral of a Child (Baptized or Unbaptized · n. 13, 14 bis)' : 'Exequias de un Niño (Bautizado o No Bautizado · nn. 13, 14 bis)'}
            vigilia={vigilia}
          />
          <div className="flex items-center justify-center gap-4 no-print">
            <button
              type="button"
              onClick={() => setNinoBautizado(true)}
              className={subClass(ninoBautizado)}
            >
              {isEn ? 'Baptized Child (White Vestments)' : 'Niño Bautizado (Vestiduras Blancas)'}
            </button>
            <span className="text-[#B89758]">·</span>
            <button
              type="button"
              onClick={() => setNinoBautizado(false)}
              className={subClass(!ninoBautizado)}
            >
              {isEn ? 'Child Who Died Before Baptism (c. 1183)' : 'Niño Fallecido antes del Bautismo (c. 1183)'}
            </button>
          </div>
          <p className="rubric">
            {ninoBautizado
              ? isEn
                ? 'For a baptized child, white vestments are used. We do not pray for forgiveness of sins, but give thanks for the child’s entry into God’s Kingdom and pray for the consolation of the parents.'
                : 'En las exequias de un niño bautizado se usan vestiduras blancas (costumbre muy arraigada en México). La Iglesia no pide perdón por sus pecados, sino que da gracias porque ya goza de Dios y ora por el consuelo de sus padres.'
              : isEn
                ? 'When parents intended to baptize their child who died before receiving Baptism (CIC c. 1183 §2), the Church entrusts the child to God’s infinite mercy and consoles the grieving parents.'
                : 'Cuando los padres deseaban bautizar a su hijo y murió antes de recibir el Bautismo (CIC c. 1183 §2; Praenotanda n. 14 bis), la Iglesia encomienda al niño a la infinita misericordia de Dios y consuela a los padres.'}
          </p>
          <MissalParagraph
            vigilia={vigilia}
            text={
              ninoBautizado
                ? isEn
                  ? `O God, you have chosen to call this little child ${difunto} to yourself; listen to our prayers and grant that, as we believe ${fem ? 'she' : 'he'} now lives in your Kingdom, so we may one day share eternal joy together with ${fem ? 'her' : 'him'}. Comfort ${fem ? 'her' : 'his'} parents in their deep grief. Through Christ our Lord.`
                  : `Señor Dios, que sabes cuán hondo es el dolor de estos padres por la muerte de su ${fem ? 'pequeña hija' : 'pequeño hijo'} ${difunto}, escucha nuestras súplicas: pues creemos que por la gracia del Bautismo ya vive feliz en tu reino, consuela a su familia con la certeza de la resurrección y concédenos reunirnos un día con ${el} en el cielo. Por Jesucristo, nuestro Señor.`
                : isEn
                  ? `Lord of all mercy and consolation, look tenderly upon the grief of these parents whose child ${difunto} died before receiving Baptism. Entrusting this little one to your boundless love, we ask you to wipe away their tears and sustain them in hope. Through Christ our Lord.`
                  : `Padre de misericordia y Dios de todo consuelo, mira con ternura el dolor de estos padres por la partida de ${difunto} antes de recibir el Bautismo; confiando a este pequeño a tu amor infinito, que supera toda medida humana, fortalece su fe y enjuga sus lágrimas con tu consuelo. Por Jesucristo, nuestro Señor.`
            }
          />
          <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />

          <div className="space-y-2 pl-3 border-l border-[#B89758]/50">
            {LECCIONARIO_EXEQUIAL[2].items.map((item, i) => (
              <div key={i}>
                <p className="rubric text-xs font-semibold">
                  {isEn ? item.role.en : item.role.es} · <span className="not-italic">{item.ref}</span>
                </p>
                <p className="priest-voice text-base">{isEn ? item.lema.en : item.lema.es}</p>
              </div>
            ))}
          </div>

          {renderDespedidaFinal(false)}
        </section>
      )}

      {/* ===================================================================== */}
      {/* 6. PRAENOTANDA (nn. 1–25)                                              */}
      {/* ===================================================================== */}
      {tab === 'normas' && (
        <div className="space-y-6">
          <MissalDivider
            symbol="❖"
            label={isEn ? 'Praenotanda · Order of Christian Funerals (nn. 1–25)' : 'Observaciones Generales Previas · Praenotanda (nn. 1–25)'}
            vigilia={vigilia}
          />
          {PRAENOTANDA_EXEQUIAS.map((sec) => (
            <section key={sec.nn} className="space-y-3">
              <h4 className="rubric text-base font-semibold not-italic">
                {isEn ? sec.title.en : sec.title.es} ({sec.nn})
              </h4>
              <div className="space-y-3 pl-3 border-l border-[#B89758]/50">
                {sec.items.map((item) => (
                  <p key={item.n} className="priest-voice text-base leading-relaxed">
                    <Num n={item.n} />
                    {isEn ? item.text.en : item.text.es}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
