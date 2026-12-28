import React, { useEffect, useState } from 'react';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { DialogueLine, OurFatherBlock } from './SacramentosInlineRites';
import { RiteSummaryNav, OrElseSeparator } from './BendicionalRites';
import { UncionParams } from './SacramentosPastoralRites';
import {
  PRAENOTANDA_UNCION,
  SALUDOS_ENFERMOS,
  LECTURAS_BREVES_COMUNION_VIATICO,
  LETANIAS_UNCION,
  ORACIONES_POST_UNCION,
  ORACIONES_FINAL_COMUNION,
  ORACIONES_FINAL_VIATICO,
  BENDICIONES_ENFERMOS,
} from '../../data/uncionRitualData';
import {
  JACULATORIAS_MORIBUNDOS_239,
  LETANIA_LIBERACION_244,
  ORACIONES_RECOMENDACION_ALMA,
} from '../../data/uncionMoribundosData';

export type UncionTab = 'cap2' | 'cap3' | 'cap4' | 'cap6' | 'cap1' | 'normas';

interface UncionRitualViewProps {
  data: UncionParams;
  lang?: 'es' | 'en';
  vigilia?: boolean;
  initialTab?: UncionTab;
}

const Num: React.FC<{ n: number | string }> = ({ n }) => (
  <span className="font-cinzel font-bold not-italic text-[#9E1B1B] mr-1.5">{n}.</span>
);

/**
 * Ritual de la Unción y de la Pastoral de Enfermos (Ordo Unctionis Infirmorum · CEM México / USCCB · nn. 1–247).
 * Incluye íntegramente:
 *   - Praenotanda (nn. 1–41)
 *   - Cap. I: Visita y Comunión de los enfermos — Rito ordinario y Rito breve de hospitales (nn. 87–120)
 *   - Cap. II: Unción del enfermo — Rito ordinario, en Misa y Celebración comunitaria (nn. 121–166)
 *   - Cap. III: El Viático — Dentro y Fuera de la Misa + Indulgencia plenaria (nn. 167–200)
 *   - Cap. IV–V: Rito continuo en peligro de muerte, Unción sin Viático, Duda si vive y Confirmación (nn. 201–233)
 *   - Cap. VI: La entrega de los moribundos a Dios — Recomendación del alma y expiración (nn. 234–247)
 */
export const UncionRitualView: React.FC<UncionRitualViewProps> = ({
  data,
  lang = 'es',
  vigilia = false,
  initialTab = 'cap2',
}) => {
  const isEn = lang === 'en';
  const [tab, setTab] = useState<UncionTab>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  // Selectores litúrgicos
  const [saludoIdx, setSaludoIdx] = useState<number>(0);
  const [penitIdx, setPenitIdx] = useState<0 | 1 | 2>(0);
  const [lectIdx, setLectIdx] = useState<number>(0);
  const [letaniaIdx, setLetaniaIdx] = useState<number>(0);
  const [oleoModo, setOleoModo] = useState<'bendecido' | 'bendecir140' | 'bendecir141'>('bendecido');
  const [orPostIdx, setOrPostIdx] = useState<number>(0);
  const [orComIdx, setOrComIdx] = useState<number>(0);
  const [orViatIdx, setOrViatIdx] = useState<number>(0);
  const [bendIdx, setBendIdx] = useState<number>(0);
  const [indulgIdx, setIndulgIdx] = useState<0 | 1>(0);
  const [comunionModo, setComunionModo] = useState<'ordinario' | 'breve'>('ordinario');
  const [uncionContexto, setUncionContexto] = useState<'ordinario' | 'misa' | 'comunitaria'>('ordinario');

  const enfermo = data.nombreEnfermo.trim() || 'N.';
  const celebrante = data.nombreCelebrante.trim();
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

  const renderSaludoYAgua = (nSal: string, nAgua: number) => (
    <div className="space-y-3">
      <p className="rubric">
        <Num n={nSal} />
        {isEn
          ? 'Greeting (vested appropriately for the ministry):'
          : 'Saludo (el sacerdote, revestido cual conviene al sagrado ministerio):'}
      </p>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
        {SALUDOS_ENFERMOS.map((s, idx) => (
          <button key={s.n} type="button" onClick={() => setSaludoIdx(idx)} className={subClass(saludoIdx === idx)}>
            {`${isEn ? 'Greeting' : 'Saludo'} ${idx + 1}`}
          </button>
        ))}
      </div>
      <DialogueLine
        v={isEn ? SALUDOS_ENFERMOS[saludoIdx].v.en : SALUDOS_ENFERMOS[saludoIdx].v.es}
        r={
          SALUDOS_ENFERMOS[saludoIdx].r
            ? isEn
              ? SALUDOS_ENFERMOS[saludoIdx].r!.en
              : SALUDOS_ENFERMOS[saludoIdx].r!.es
            : undefined
        }
      />
      <p className="rubric">
        <Num n={nAgua} />
        {isEn
          ? 'Optional sprinkling with holy water (sick person and room):'
          : 'Si es oportuno, rocía con agua bendita al enfermo y la habitación diciendo:'}
      </p>
      <p className="priest-voice text-base italic pl-3 border-l border-[#B89758]/50">
        {isEn
          ? 'May this water call to mind our Baptism into Christ, who has redeemed us by his death and resurrection.'
          : 'Que esta agua nos recuerde nuestro bautismo en Cristo, que nos redimió con su muerte y resurrección.'}
      </p>
    </div>
  );

  const renderActoPenitencial = (nBase: string) => (
    <div className="space-y-3">
      <p className="rubric">
        <Num n={nBase} />
        {isEn
          ? 'Penitential Act (if there is no sacramental confession, or if others will receive Communion):'
          : 'Acto Penitencial (cuando no se celebra la confesión sacramental dentro del rito o hay otros que comulgarán):'}
      </p>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
        {[
          { id: 0 as const, es: '1ª Fórmula (Yo confieso)', en: 'Form A (Confiteor)' },
          { id: 1 as const, es: '2ª Fórmula (Breve)', en: 'Form B (Brief)' },
          { id: 2 as const, es: '3ª Fórmula (Señor, ten piedad)', en: 'Form C (Kyrie)' },
        ].map((f) => (
          <button key={f.id} type="button" onClick={() => setPenitIdx(f.id)} className={subClass(penitIdx === f.id)}>
            {isEn ? f.en : f.es}
          </button>
        ))}
      </div>
      <p className="priest-voice text-base">
        {isEn
          ? 'My brothers and sisters, to prepare ourselves for this celebration, let us call to mind our sins.'
          : 'Hermanos: para participar con fruto en esta celebración, comencemos por reconocer nuestros pecados.'}
      </p>
      {penitIdx === 0 && (
        <MissalParagraph
          vigilia={vigilia}
          text={
            isEn
              ? 'I confess to almighty God and to you, my brothers and sisters, that I have greatly sinned, in my thoughts and in my words, in what I have done and in what I have failed to do, through my fault, through my fault, through my most grievous fault; therefore I ask blessed Mary ever-Virgin, all the Angels and Saints, and you, my brothers and sisters, to pray for me to the Lord our God.'
              : 'Yo confieso ante Dios todopoderoso y ante ustedes, hermanos, que he pecado mucho de pensamiento, palabra, obra y omisión. Por mi culpa, por mi culpa, por mi gran culpa. Por eso ruego a Santa María, siempre Virgen, a los ángeles, a los santos y a ustedes, hermanos, que intercedan por mí ante Dios, nuestro Señor.'
          }
        />
      )}
      {penitIdx === 1 && (
        <div className="space-y-2">
          <DialogueLine
            v={isEn ? 'Have mercy on us, O Lord.' : 'Señor, ten misericordia de nosotros.'}
            r={isEn ? 'For we have sinned against you.' : 'Porque hemos pecado contra ti.'}
          />
          <DialogueLine
            v={isEn ? 'Show us, O Lord, your mercy.' : 'Muéstranos, Señor, tu misericordia.'}
            r={isEn ? 'And grant us your salvation.' : 'Y danos tu salvación.'}
          />
        </div>
      )}
      {penitIdx === 2 && (
        <div className="space-y-2">
          <DialogueLine
            v={isEn ? 'By your paschal mystery you won our salvation: Lord, have mercy.' : 'Tú que por el misterio pascual nos has obtenido la salvación: Señor, ten piedad.'}
            r={isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
          />
          <DialogueLine
            v={isEn ? 'You continually renew the wonders of your passion: Christ, have mercy.' : 'Tú que no cesas de actualizar entre nosotros las maravillas de tu pasión: Cristo, ten piedad.'}
            r={isEn ? 'Christ, have mercy.' : 'Cristo, ten piedad.'}
          />
          <DialogueLine
            v={isEn ? 'By giving us your Body you make us share in your paschal sacrifice: Lord, have mercy.' : 'Tú que por la comunión de tu cuerpo nos haces participar del sacrificio pascual: Señor, ten piedad.'}
            r={isEn ? 'Lord, have mercy.' : 'Señor, ten piedad.'}
          />
        </div>
      )}
      <DialogueLine
        v={
          isEn
            ? 'May almighty God have mercy on us, forgive us our sins, and bring us to everlasting life.'
            : 'Dios todopoderoso tenga misericordia de nosotros, perdone nuestros pecados y nos lleve a la vida eterna.'
        }
        r={isEn ? 'Amen.' : 'Amén.'}
      />
    </div>
  );

  const renderIndulgenciaPlenaria = (n1: number, n2: number) => (
    <div className="space-y-3 pl-4 border-l-2 border-[#B89758]">
      <p className="rubric">
        <Num n={`${n1}–${n2}`} />
        {isEn
          ? 'Apostolic Pardon (Plenary Indulgence in Danger of Death):'
          : 'Indulgencia Plenaria en Peligro de Muerte (tras la confesión o acto penitencial):'}
      </p>
      <div className="flex items-center gap-3 no-print">
        <button type="button" onClick={() => setIndulgIdx(0)} className={subClass(indulgIdx === 0)}>
          {`n. ${n1}`}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setIndulgIdx(1)} className={subClass(indulgIdx === 1)}>
          {`n. ${n2}`}
        </button>
      </div>
      {indulgIdx === 0 ? (
        <p className="priest-voice text-lg">
          <RubricatedText
            text={
              isEn
                ? 'Through the holy mysteries of our redemption, and by the authority which the Apostolic See (Pope N.) has given me, I grant you a full pardon and the remission of all your sins in the name of the Father, and of the Son, ✠ and of the Holy Spirit.'
                : 'En nombre de nuestro santo Padre el Papa N., te concedo indulgencia plenaria y el perdón de todos los pecados. En el nombre del Padre y del Hijo ✠ y del Espíritu Santo.'
            }
          />
        </p>
      ) : (
        <p className="priest-voice text-lg">
          {isEn
            ? 'May almighty God, through the death and resurrection of Christ, pardon all the penalties of this life and the next, open to you the gates of paradise, and lead you to eternal joy.'
            : 'Que Dios todopoderoso, por la muerte y resurrección de Cristo, te perdone todas las penas de esta vida y de la otra, te abra las puertas del paraíso y te lleve a los gozos eternos.'}
        </p>
      )}
      <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
    </div>
  );

  const renderBendicionesEnfermos = (nRange: string) => (
    <div className="space-y-3">
      <p className="rubric">
        <Num n={nRange} />
        {isEn ? 'Concluding Blessing (select formula):' : 'Bendición final (seleccione una fórmula):'}
      </p>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
        {BENDICIONES_ENFERMOS.map((b, idx) => (
          <button key={b.n} type="button" onClick={() => setBendIdx(idx)} className={subClass(bendIdx === idx)}>
            {isEn ? b.title.en : b.title.es}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {BENDICIONES_ENFERMOS[bendIdx].lines.map((l, i) => (
          <DialogueLine key={i} v={isEn ? l.en : l.es} r={isEn ? 'Amen.' : 'Amén.'} />
        ))}
        <p className="priest-voice text-lg">
          <RubricatedText
            text={isEn ? BENDICIONES_ENFERMOS[bendIdx].final.en : BENDICIONES_ENFERMOS[bendIdx].final.es}
          />
        </p>
        <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
      </div>
    </div>
  );

  const renderFormulaUncion = (nNum: number) => (
    <div className="pl-4 border-l-2 border-[#9E1B1B] space-y-3">
      <p className="rubric">
        <Num n={nNum} />
        {isEn
          ? 'Anointing on the forehead and on the hands (or a single anointing on the forehead in necessity), saying once:'
          : 'El sacerdote toma el santo óleo y unge al enfermo en la frente y en las manos (o una sola unción en necesidad), diciendo una sola vez:'}
      </p>
      <p className="rubric text-xs">{isEn ? 'On the forehead:' : 'Al ungir la frente:'}</p>
      <p className="priest-voice text-xl font-semibold leading-relaxed">
        {isEn
          ? 'Through this holy anointing may the Lord in his love and mercy help you with the grace of the Holy Spirit.'
          : 'Por esta santa Unción y por su bondadosa misericordia, te ayude el Señor con la gracia del Espíritu Santo.'}
      </p>
      <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
      <p className="rubric text-xs">{isEn ? 'On the hands:' : 'Al ungir las manos:'}</p>
      <p className="priest-voice text-xl font-semibold leading-relaxed">
        {isEn
          ? 'May the Lord who frees you from sin save you and raise you up.'
          : 'Para que, libre de tus pecados, te conceda la salvación y te conforte en tu enfermedad.'}
      </p>
      <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
    </div>
  );

  const renderOleoBendicionOAccionGracias = (compact = false) => (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
        <button
          type="button"
          onClick={() => setOleoModo('bendecido')}
          className={subClass(oleoModo === 'bendecido')}
        >
          {isEn ? 'Oil Already Blessed (n. 142)' : 'Óleo ya bendecido · Acción de gracias (n. 142)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button
          type="button"
          onClick={() => setOleoModo('bendecir140')}
          className={subClass(oleoModo === 'bendecir140')}
        >
          {isEn ? 'Bless Oil in Necessity I (n. 140)' : 'Bendecir óleo en necesidad I (n. 140)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button
          type="button"
          onClick={() => setOleoModo('bendecir141')}
          className={subClass(oleoModo === 'bendecir141')}
        >
          {isEn ? 'Bless Oil in Necessity II (n. 141)' : 'Bendecir óleo en necesidad II (n. 141)'}
        </button>
      </div>

      {oleoModo === 'bendecir140' && (
        <div className="space-y-2">
          {compact && (
            <p className="rubric text-sm">
              <Num n={219} />
              {isEn ? 'Brief emergency oil blessing (n. 219): ' : 'Fórmula breve de urgencia (n. 219): '}
              <span className="priest-voice not-italic font-semibold">
                <RubricatedText
                  text={
                    isEn
                      ? 'Bless, ✠ O Lord, this oil and the sick person who is to be anointed with it.'
                      : 'Bendice, ✠ Señor, este óleo y también al enfermo que con él será ungido.'
                  }
                />
              </span>
            </p>
          )}
          <MissalParagraph
            vigilia={vigilia}
            text={
              isEn
                ? 'O God, Father of all consolation, who willed to heal the infirmities of the weak through your Son, listen favorably to the prayer of faith: send forth from the heavens, we pray, your Holy Spirit, the Paraclete, upon this oil in all its richness, which you have graciously brought forth from the verdant tree to restore the body, so that by your holy blessing ✠ everyone anointed with this oil as a safeguard for body, soul, and spirit may be freed from all pain, all infirmity, and all sickness. May your holy oil, O Lord, be blessed by you for us in the name of Jesus Christ our Lord. Who lives and reigns for ever and ever.'
                : 'Señor Dios, Padre de todo consuelo, que has querido sanar las dolencias de los enfermos por medio de tu Hijo: escucha con amor la oración de nuestra fe y derrama desde el cielo tu Espíritu Santo Defensor sobre este óleo. Tú que has hecho que el leño verde del olivo produzca aceite abundante para vigor de nuestro cuerpo, enriquece con tu bendición ✠ este óleo, para que cuantos sean ungidos con él sientan en el cuerpo y en el alma tu divina protección y experimenten alivio en sus enfermedades y dolores. Que por tu acción, Señor, este aceite sea para nosotros óleo santo, en nombre de Jesucristo, nuestro Señor. Él, que vive y reina por los siglos de los siglos.'
            }
          />
          <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
        </div>
      )}

      {(oleoModo === 'bendecido' || oleoModo === 'bendecir141') && (
        <div className="space-y-2">
          <DialogueLine
            v={isEn ? 'Praise to you, God, the almighty Father. You sent your Son to live among us and bring us salvation.' : 'Bendito seas, Dios, Padre todopoderoso, que por nosotros y por nuestra salvación enviaste tu Hijo al mundo.'}
            r={isEn ? 'Blessed be God who heals us in Christ.' : 'Bendito seas por siempre, Señor.'}
          />
          <DialogueLine
            v={isEn ? 'Praise to you, God, the only-begotten Son. You humbled yourself to share in our humanity and you heal our infirmities.' : 'Bendito seas, Dios, Hijo unigénito, que te has rebajado haciéndote hombre como nosotros, para curar nuestras enfermedades.'}
            r={isEn ? 'Blessed be God who heals us in Christ.' : 'Bendito seas por siempre, Señor.'}
          />
          <DialogueLine
            v={isEn ? 'Praise to you, God, the Holy Spirit, the Consoler. Your unfailing power gives us strength in our bodily weakness.' : 'Bendito seas, Dios, Espíritu Santo Defensor, que con tu poder fortaleces la debilidad de nuestro cuerpo.'}
            r={isEn ? 'Blessed be God who heals us in Christ.' : 'Bendito seas por siempre, Señor.'}
          />
          <p className="priest-voice text-base">
            {oleoModo === 'bendecir141'
              ? isEn
                ? 'God of mercy, bless ✠ this oil for the relief of your servant, and through our prayer of faith free from every evil him (her) whom we anoint. Through Christ our Lord.'
                : 'Muéstrate propicio, Señor, y santifica con tu bendición ✠ este aceite, que va a servir de alivio en la enfermedad de tu hijo, y por la oración de nuestra fe libra de sus males a quien ungimos con el óleo. Por Jesucristo, nuestro Señor.'
              : isEn
                ? 'God of mercy, ease the sufferings and comfort the weakness of your servant, whom the Church anoints with this holy oil. We ask this through Christ our Lord.'
                : 'Mitiga, Señor, los dolores de este hijo tuyo, a quien ahora, llenos de fe, vamos a ungir con el óleo santo; haz que se sienta confortado en su enfermedad y aliviado en sus sufrimientos. Por Jesucristo, nuestro Señor.'}
          </p>
          <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-8 font-serif">
      {/* Cabecera de datos personalizados */}
      <div className="text-center space-y-1">
        <p className="rubric text-sm">
          {parroquia}
          {enfermo !== 'N.' ? ` · ${isEn ? 'Sick Person' : 'Enfermo'}: ${enfermo}` : ''}
          {celebrante ? ` · ${isEn ? 'Minister' : 'Ministro'}: ${celebrante}` : ''}
        </p>
      </div>

      {/* Selector de 6 pestañas en tipografía carmesí cursiva */}
      <nav
        aria-label={isEn ? 'Pastoral Care of the Sick chapters' : 'Capítulos del Ritual de Enfermos'}
        className={`flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 pb-3 border-b text-sm no-print ${
          vigilia ? 'border-[#E8C36A]/25' : 'border-[#E0D8CC]/80'
        }`}
      >
        <button type="button" onClick={() => setTab('cap2')} className={tabClass(tab === 'cap2')}>
          {isEn ? 'Anointing (Chap. II · 121–166)' : 'Unción (Cap. II · 121–166)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('cap3')} className={tabClass(tab === 'cap3')}>
          {isEn ? 'Viaticum (Chap. III · 167–200)' : 'Viático (Cap. III · 167–200)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('cap4')} className={tabClass(tab === 'cap4')}>
          {isEn ? 'Continuous & Danger (IV–V · 201–233)' : 'Rito Continuo (Caps. IV–V · 201–233)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('cap6')} className={tabClass(tab === 'cap6')}>
          {isEn ? 'Commendation of the Dying (VI · 234–247)' : 'Recomendación del Alma (Cap. VI · 234–247)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('cap1')} className={tabClass(tab === 'cap1')}>
          {isEn ? 'Communion of Sick (I · 87–120)' : 'Visita y Comunión (Cap. I · 87–120)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('normas')} className={tabClass(tab === 'normas')}>
          {isEn ? 'Praenotanda (1–41)' : 'Praenotanda (1–41)'}
        </button>
      </nav>

      {/* ===================================================================== */}
      {/* CAPÍTULO II · UNCIÓN DEL ENFERMO (nn. 121–166)                         */}
      {/* ===================================================================== */}
      {tab === 'cap2' && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 no-print">
            <button type="button" onClick={() => setUncionContexto('ordinario')} className={subClass(uncionContexto === 'ordinario')}>
              {isEn ? 'Ordinary Rite (nn. 121–153)' : 'Rito Ordinario (nn. 121–153)'}
            </button>
            <span className="text-[#B89758]">·</span>
            <button type="button" onClick={() => setUncionContexto('misa')} className={subClass(uncionContexto === 'misa')}>
              {isEn ? 'Within Mass (nn. 154–156)' : 'Dentro de la Misa (nn. 154–156)'}
            </button>
            <span className="text-[#B89758]">·</span>
            <button type="button" onClick={() => setUncionContexto('comunitaria')} className={subClass(uncionContexto === 'comunitaria')}>
              {isEn ? 'Communal Celebration (nn. 157–166)' : 'Celebración Comunitaria (nn. 157–166)'}
            </button>
          </div>

          {uncionContexto === 'ordinario' && (
            <>
              <RiteSummaryNav
                vigilia={vigilia}
                items={[
                  { id: 'unc-iniciales', label: isEn ? 'Introductory (125–134)' : 'Iniciales (125–134)' },
                  { id: 'unc-palabra', label: isEn ? 'Word & Litany (135–138)' : 'Palabra y Letanía (135–138)' },
                  { id: 'unc-sacramento', label: isEn ? 'Laying Hands & Anointing (139–149)' : 'Imposición y Unción (139–149)' },
                  { id: 'unc-conclusion', label: isEn ? 'Our Father & Blessing (150–153)' : 'Padrenuestro y Bendición (150–153)' },
                ]}
              />

              <section id="unc-iniciales" className="space-y-4 scroll-mt-24">
                <MissalDivider
                  symbol="✠"
                  label={isEn ? 'Introductory Rites & Penitential Act (nn. 121–134)' : 'Ritos Iniciales y Acto Penitencial (nn. 121–134)'}
                  vigilia={vigilia}
                />
                {renderSaludoYAgua('125–127', 128)}

                <p className="rubric">
                  <Num n="129–130" />
                  {isEn ? 'Instruction (or Opening Prayer, n. 130):' : 'Monición inicial (n. 129) o bien Oración (n. 130):'}
                </p>
                <MissalParagraph
                  vigilia={vigilia}
                  text={
                    isEn
                      ? `My dear friends, we are gathered here in the name of our Lord Jesus Christ who is present among us. As the Gospels relate, the sick came to him for healing; moreover, he loves us so much that he died for our sake. Through the apostle James, he has commanded us: “Are there any who are sick among you? Let them send for the priests of the Church, and let the priests pray over them, anointing them with oil in the name of the Lord; and the prayer of faith will save the sick persons, and the Lord will raise them up; and if they have committed any sins, their sins will be forgiven them.” Let us therefore commend our sick brother (sister) ${enfermo} to the grace and power of Christ, that he may save him (her) and raise him (her) up.`
                      : `Queridos hermanos: En el Evangelio leemos que nuestro Señor Jesucristo curaba a los enfermos que acudían a él en busca de salud. Él mismo, que durante su vida sufrió tanto por los hombres, está ahora presente en medio de nosotros y nos dice por medio del apóstol Santiago: «¿Está enfermo alguno de ustedes? Llame a los presbíteros de la Iglesia, y que recen sobre él, después de ungirlo con óleo en nombre del Señor. Y la oración de fe salvará al enfermo, y el Señor lo curará, y si ha cometido pecado, lo perdonará». Pongamos, pues, a nuestro hermano enfermo ${enfermo} en manos de Cristo, que lo ama y puede curarlo, para que le conceda alivio y salud.`
                  }
                />
                <OrElseSeparator lang={lang} />
                <p className="priest-voice text-base">
                  <RubricatedText
                    text={
                      isEn
                        ? `Lord our God, you have said to us through your apostle James: “Is anyone sick among you? Call the presbyters of the Church to pray over them and anoint them with oil.” Hear the prayer of those gathered in your name and graciously protect ${enfermo}, our sick brother (sister). Through Christ our Lord. ℟. Amen.`
                        : `Señor, Dios nuestro, que por medio de tu apóstol Santiago nos has dicho: «¿Está enfermo alguno de ustedes? Llame a los presbíteros de la Iglesia...». Escucha la oración de quienes nos hemos reunido en tu nombre y protege misericordiosamente a ${enfermo}, nuestro hermano enfermo (y a todos los otros enfermos de esta casa). Por Jesucristo, nuestro Señor. ℟. Amén.`
                    }
                  />
                </p>

                {renderActoPenitencial('131–134')}
              </section>

              <section id="unc-palabra" className="space-y-4 scroll-mt-24">
                <MissalDivider
                  symbol="❖"
                  label={isEn ? 'Liturgy of the Word & Litany (nn. 135–138)' : 'Liturgia de la Palabra y Letanía (nn. 135–138)'}
                  vigilia={vigilia}
                />
                <p className="rubric">
                  <Num n={135} />
                  {isEn
                    ? 'A passage of Sacred Scripture is read (e.g., Mt 8:5–10, 13 — The Faith of the Centurion: “Lord, I am not worthy to have you enter under my roof; only say the word and my servant will be healed”; or Jas 5:13–16; Mt 11:25–30; Lk 4:16–21; Rom 8:14–17; 2 Cor 4:16–18), followed by a brief reflection if appropriate.'
                    : 'Se proclama un texto de la Sagrada Escritura —v. gr., Mt 8, 5–10. 13 (La fe del centurión: «Basta que lo digas de palabra y mi criado quedará sano»), o St 5, 13–16; Mt 11, 25–30; Mc 2, 1–12; Rm 8, 14–17; 2 Co 4, 16–18—, seguido si conviene de una breve exhortación.'}
                </p>

                <p className="rubric">
                  <Num n="136–138" />
                  {isEn ? 'Litany (may be recited before or after the Anointing):' : 'Letanía (puede recitarse antes o después de la Unción):'}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
                  {LETANIAS_UNCION.map((l, idx) => (
                    <button key={l.n} type="button" onClick={() => setLetaniaIdx(idx)} className={subClass(letaniaIdx === idx)}>
                      {isEn ? l.title.en : l.title.es}
                    </button>
                  ))}
                </div>
                {LETANIAS_UNCION[letaniaIdx].intro && (
                  <p className="priest-voice text-base">
                    <RubricatedText
                      text={
                        isEn
                          ? LETANIAS_UNCION[letaniaIdx].intro!(enfermo).en
                          : LETANIAS_UNCION[letaniaIdx].intro!(enfermo).es
                      }
                    />
                  </p>
                )}
                <p className="rubric text-sm">
                  ℟. {isEn ? LETANIAS_UNCION[letaniaIdx].response.en : LETANIAS_UNCION[letaniaIdx].response.es}
                </p>
                <ul className="space-y-1.5 pl-4 list-disc marker:text-[#9E1B1B]">
                  {LETANIAS_UNCION[letaniaIdx].petitions(enfermo).map((p, i) => (
                    <li key={i} className="priest-voice text-base">
                      {isEn ? p.en : p.es}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="unc-sacramento" className="space-y-4 scroll-mt-24">
                <MissalDivider
                  symbol="✠"
                  label={isEn ? 'Liturgy of the Anointing (nn. 139–149)' : 'Liturgia del Sacramento · Santa Unción (nn. 139–149)'}
                  vigilia={vigilia}
                />
                <p className="rubric">
                  <Num n={139} />
                  {isEn
                    ? 'Laying On of Hands: In silence, the priest lays his hands on the head of the sick person.'
                    : 'Imposición de manos: Ahora el sacerdote, en silencio, impone las manos sobre la cabeza del enfermo.'}
                </p>

                <p className="rubric">
                  <Num n="140–142" />
                  {isEn ? 'Prayer over the Oil:' : 'Oración sobre el Óleo (bendición en necesidad o acción de gracias):'}
                </p>
                {renderOleoBendicionOAccionGracias(false)}

                {renderFormulaUncion(143)}

                <p className="rubric pt-2">
                  <Num n="144–149" />
                  {isEn
                    ? 'Prayer after Anointing (select according to the condition of the sick person):'
                    : 'Oración después de la Unción (seleccione según la situación del enfermo):'}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
                  {ORACIONES_POST_UNCION.map((o, idx) => (
                    <button key={o.n} type="button" onClick={() => setOrPostIdx(idx)} className={subClass(orPostIdx === idx)}>
                      {isEn ? o.title.en : o.title.es}
                    </button>
                  ))}
                </div>
                <MissalParagraph
                  vigilia={vigilia}
                  text={
                    isEn
                      ? ORACIONES_POST_UNCION[orPostIdx].text(enfermo).en
                      : ORACIONES_POST_UNCION[orPostIdx].text(enfermo).es
                  }
                />
                <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
              </section>

              <section id="unc-conclusion" className="space-y-4 scroll-mt-24">
                <MissalDivider
                  symbol="❖"
                  label={isEn ? 'Lord’s Prayer & Concluding Blessing (nn. 150–153)' : 'Conclusión · Padrenuestro y Bendición (nn. 150–153)'}
                  vigilia={vigilia}
                />
                <p className="rubric">
                  <Num n={150} />
                  {isEn
                    ? 'The priest introduces the Lord’s Prayer. (If the sick person is to receive Communion, proceed after the Our Father as in nn. 105–110.)'
                    : 'El sacerdote introduce el Padrenuestro. (Si el enfermo ha de comulgar, después del Padrenuestro se procede como en los nn. 105–110.)'}
                </p>
                <OurFatherBlock lang={lang} />
                {renderBendicionesEnfermos('151–153')}
              </section>
            </>
          )}

          {uncionContexto === 'misa' && (
            <section className="space-y-4">
              <MissalDivider
                symbol="✠"
                label={isEn ? 'Anointing Within Mass (nn. 154–156)' : 'La Unción dentro de la Misa (nn. 154–156)'}
                vigilia={vigilia}
              />
              <p className="rubric">
                <Num n="154–155" />
                {isEn
                  ? 'With white vestments, the Ritual Mass for the Anointing of the Sick is celebrated (except on Sundays of Advent, Lent, Easter, Solemnities, Ash Wednesday, and Holy Week, when the Mass of the day is used while keeping the final blessing nn. 151–153).'
                  : 'Con vestiduras blancas se celebra la Misa por los enfermos (salvo en domingos de Adviento, Cuaresma y Pascua, Solemnidades, Miércoles de Ceniza o Semana Santa, en que se dice la Misa del día conservando si conviene la bendición final nn. 151–153).'}
              </p>
              <p className="rubric">
                <Num n={156} />
                {isEn
                  ? 'Order after the Gospel and Homily: a) Homily on the meaning of sickness and the grace of Anointing; b) Litany (n. 136), Laying on of Hands in silence (n. 139), Prayer over the Oil (n. 142 / 140), and Anointing (n. 143); c) Prayer after Anointing (nn. 144–149), then Preparation of the Gifts continues as usual. The sick person and those present may receive Communion under both kinds.'
                  : 'Orden después del Evangelio y Homilía: a) Homilía sobre el sentido cristiano de la enfermedad; b) Letanía (n. 136), Imposición de manos en silencio (n. 139), Bendición o Acción de gracias sobre el óleo (nn. 140/142) y Unción (n. 143); c) Oración después de la Unción (nn. 144–149). Sigue la Liturgia Eucarística; el enfermo y los presentes pueden comulgar bajo las dos especies.'}
              </p>
              {renderFormulaUncion(143)}
            </section>
          )}

          {uncionContexto === 'comunitaria' && (
            <section className="space-y-4">
              <MissalDivider
                symbol="✠"
                label={isEn ? 'Communal Celebration of Anointing (nn. 157–166)' : 'Celebración Comunitaria de la Unción (nn. 157–166)'}
                vigilia={vigilia}
              />
              <p className="rubric">
                <Num n="157–159" />
                {isEn
                  ? 'For diocesan, parish, hospital, or pilgrimage gatherings of many sick faithful (regulated by the Diocesan Bishop). Ensure proper catechesis and communal singing.'
                  : 'Para asambleas parroquiales, diocesanas, hospitales o peregrinaciones con muchos enfermos (bajo la ordenación del Obispo diocesano). Asegúrese una previa preparación pastoral y cantos participados.'}
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#9E1B1B]">
                <li className="priest-voice text-base">
                  <Num n="160–163" />
                  {isEn
                    ? 'Outside Mass: Confessions beforehand (n. 160), reception of the sick (n. 161), optional Penitential Act (n. 162), Liturgy of the Word with homily and silence (n. 163).'
                    : 'Fuera de la Misa: Confesiones previas (n. 160), recepción de los enfermos (n. 161), acto penitencial (n. 162), celebración de la Palabra con lecturas, cantos y homilía (n. 163).'}
                </li>
                <li className="priest-voice text-base">
                  <Num n="164–165" />
                  {isEn
                    ? 'Sacrament: Litany, Laying on of Hands, and Anointing (if several priests assist, each lays hands on and anoints a group while the presider recites the prayers; the formula is heard aloud at least once). Conclude with Prayer after Anointing or sung Our Father, Blessing (nn. 151–153), and final hymn.'
                    : 'Sacramento: Letanía, Imposición de manos y Unción (si hay varios sacerdotes, cada uno impone las manos y unge diciendo la fórmula sobre cada enfermo; la fórmula debe oírse en voz alta al menos una vez). Concluye con oración final o Padrenuestro cantado, bendición (nn. 151–153) y canto.'}
                </li>
                <li className="priest-voice text-base">
                  <Num n={166} />
                  {isEn
                    ? 'Within Mass: Reception of the sick takes place at the entrance admonition; the sacrament follows the homily (nn. 163–165).'
                    : 'Dentro de la Misa: La recepción de los enfermos se hace en la monición inicial, y la Unción sigue a la homilía según los nn. 163–165.'}
                </li>
              </ul>
              {renderFormulaUncion(143)}
            </section>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* CAPÍTULO III · EL VIÁTICO (nn. 167–200)                                */}
      {/* ===================================================================== */}
      {tab === 'cap3' && (
        <div className="space-y-8">
          <RiteSummaryNav
            vigilia={vigilia}
            items={[
              { id: 'viat-misa', label: isEn ? 'Within Mass (167–173)' : 'En Misa (167–173)' },
              { id: 'viat-iniciales', label: isEn ? 'Intro & Pardon (174–186)' : 'Inicio e Indulgencia (174–186)' },
              { id: 'viat-fe', label: isEn ? 'Word, Creed & Litany (187–189)' : 'Palabra y Fe (187–189)' },
              { id: 'viat-comunion', label: isEn ? 'Viaticum & Blessing (190–200)' : 'Viático y Bendición (190–200)' },
            ]}
          />

          <section id="viat-misa" className="space-y-3 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={isEn ? 'Viaticum Within Mass & Under Wine Alone (nn. 167–173)' : 'El Viático dentro de la Misa (nn. 167–173)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n="167–173" />
              {isEn
                ? 'Whenever possible, Viaticum is celebrated within Mass (white vestments, Ritual Mass for Viaticum or Most Holy Eucharist) with Communion under both kinds — or under the species of wine alone if the sick person cannot swallow bread (n. 169). After the homily, the sick person renews the baptismal profession of faith (n. 188, replacing the Creed). At Communion use the Viaticum formula (n. 192), and at the end impart the special blessing and Apostolic Pardon (n. 186).'
                : 'A ser posible, el Viático se celebra dentro de la Misa (vestiduras blancas, Misa del Viático o de la Santísima Eucaristía) y bajo las dos especies —o bajo la sola especie de vino si el enfermo no puede recibir pan (n. 169). Tras la homilía se renueva la profesión de fe (n. 188, en lugar del Credo), se usa la fórmula propia del Viático (n. 192) y al final se imparte la bendición especial con la indulgencia plenaria (n. 186).'}
            </p>
          </section>

          <section id="viat-iniciales" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'Viaticum Outside Mass · Introductory Rites (nn. 174–186)' : 'El Viático Fuera de la Misa · Ritos Iniciales (nn. 174–186)'}
              vigilia={vigilia}
            />
            {renderSaludoYAgua('175–177', 178)}
            <p className="rubric">
              <Num n={179} />
              {isEn ? 'Admonition:' : 'Monición inicial:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? 'My dear friends, before passing from this world to the Father, our Lord Jesus Christ left us the sacrament of his Body and Blood, so that strengthened by Viaticum, the pledge of resurrection, we may be protected on our journey from this life to God. United in love with our brother (sister), let us pray for him (her).'
                  : 'Queridos hermanos: nuestro Señor Jesucristo, antes de pasar de este mundo al Padre, nos legó el sacramento de su Cuerpo y de su Sangre, para que, robustecidos con su Viático, prenda de resurrección, nos sintamos protegidos a la hora de pasar también nosotros de esta vida a Dios. Unidos por la caridad con nuestro hermano (nuestra hermana), oremos por él (ella).'
              }
            />
            {renderActoPenitencial('180–184')}
            {renderIndulgenciaPlenaria(185, 186)}
          </section>

          <section id="viat-fe" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={isEn ? 'Word of God, Baptismal Profession of Faith & Litany (nn. 187–189)' : 'Palabra, Profesión de Fe Bautismal y Letanía (nn. 187–189)'}
              vigilia={vigilia}
            />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
              {LECTURAS_BREVES_COMUNION_VIATICO.map((l, idx) => (
                <button key={l.ref} type="button" onClick={() => setLectIdx(idx)} className={subClass(lectIdx === idx)}>
                  {l.ref}
                </button>
              ))}
            </div>
            <p className="priest-voice text-lg pl-3 border-l border-[#B89758]/50">
              <span className="rubric text-xs mr-2">{LECTURAS_BREVES_COMUNION_VIATICO[lectIdx].ref}</span>
              «{isEn ? LECTURAS_BREVES_COMUNION_VIATICO[lectIdx].text.en : LECTURAS_BREVES_COMUNION_VIATICO[lectIdx].text.es}»
            </p>

            <p className="rubric">
              <Num n={188} />
              {isEn ? 'Renewal of Baptismal Profession of Faith:' : 'Profesión de fe bautismal (el sacerdote pregunta al enfermo):'}
            </p>
            <div className="space-y-2">
              <DialogueLine
                v={isEn ? 'Do you believe in God, the Father almighty, Creator of heaven and earth?' : '¿Crees en Dios, Padre todopoderoso, creador del cielo y de la tierra?'}
                r={isEn ? 'I do.' : 'Sí, creo.'}
              />
              <DialogueLine
                v={isEn ? 'Do you believe in Jesus Christ, his only Son, our Lord, who was born of the Virgin Mary, suffered death and was buried, rose again from the dead and is seated at the right hand of the Father?' : '¿Crees en Jesucristo, su único Hijo, nuestro Señor, que nació de santa María Virgen, murió, fue sepultado, resucitó de entre los muertos y está sentado a la derecha del Padre?'}
                r={isEn ? 'I do.' : 'Sí, creo.'}
              />
              <DialogueLine
                v={isEn ? 'Do you believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting?' : '¿Crees en el Espíritu Santo, en la santa Iglesia católica, en la comunión de los santos, en el perdón de los pecados, en la resurrección de la carne y en la vida eterna?'}
                r={isEn ? 'I do.' : 'Sí, creo.'}
              />
            </div>

            <p className="rubric">
              <Num n={189} />
              {isEn ? 'Litany for the Sick Person:' : 'Letanía por el enfermo:'}
            </p>
            <p className="priest-voice text-base">
              {isEn
                ? 'Let us pray with one heart to our Lord Jesus Christ, saying: Lord, we pray for our brother (sister).'
                : 'Invoquemos, queridos hermanos, con un solo corazón a nuestro Señor Jesucristo, y digámosle: Te rogamos por nuestro hermano.'}
            </p>
            <div className="space-y-2">
              <DialogueLine
                v={isEn ? 'You loved us to the very end and gave yourself to death to give us life.' : 'A ti, Señor, que nos amaste hasta el extremo y te entregaste a la muerte para darnos la vida.'}
                r={isEn ? 'Lord, we pray for our brother (sister).' : 'Te rogamos por nuestro hermano.'}
              />
              <DialogueLine
                v={isEn ? 'You said: “Whoever eats my flesh and drinks my blood has eternal life.”' : 'A ti, Señor, que dijiste: «El que come mi carne y bebe mi sangre tiene vida eterna».'}
                r={isEn ? 'Lord, we pray for our brother (sister).' : 'Te rogamos por nuestro hermano.'}
              />
              <DialogueLine
                v={isEn ? 'You invite us to the banquet where there will be no more pain, weeping, sorrow, or parting.' : 'A ti, Señor, que nos invitas al banquete en que ya no habrá ni dolor, ni llanto, ni tristeza, ni separación.'}
                r={isEn ? 'Lord, we pray for our brother (sister).' : 'Te rogamos por nuestro hermano.'}
              />
            </div>
          </section>

          <section id="viat-comunion" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'Viaticum, Concluding Prayer & Blessing (nn. 190–200)' : 'Viático, Oración Final y Bendición (nn. 190–200)'}
              vigilia={vigilia}
            />
            <OurFatherBlock lang={lang} />
            <p className="rubric">
              <Num n="191–192" />
              {isEn ? 'Showing the Blessed Sacrament:' : 'Mostrando el Santísimo Sacramento:'}
            </p>
            <DialogueLine
              v={isEn ? 'Behold the Lamb of God, behold him who takes away the sins of the world. Blessed are those called to the supper of the Lamb.' : 'Éste es el Cordero de Dios, que quita el pecado del mundo. Dichosos los invitados a la cena del Señor.'}
              r={isEn ? 'Lord, I am not worthy that you should enter under my roof, but only say the word and my soul shall be healed.' : 'Señor, no soy digno de que entres en mi casa, pero una palabra tuya bastará para sanarme.'}
            />
            <div className="pl-4 border-l-2 border-[#9E1B1B] space-y-2">
              <DialogueLine
                v={isEn ? 'The Body of Christ (or: The Blood of Christ).' : 'El Cuerpo de Cristo (o: la Sangre de Cristo).'}
                r={isEn ? 'Amen.' : 'Amén.'}
              />
              <DialogueLine
                v={isEn ? 'May the Lord Jesus Christ protect you and lead you to eternal life.' : 'Él mismo te guarde y te lleve a la vida eterna.'}
                r={isEn ? 'Amen.' : 'Amén.'}
              />
            </div>

            <p className="rubric">
              <Num n="194–196" />
              {isEn ? 'Concluding Prayer:' : 'Oración final (3 fórmulas):'}
            </p>
            <div className="flex items-center gap-3 no-print">
              {ORACIONES_FINAL_VIATICO.map((o, idx) => (
                <button key={o.n} type="button" onClick={() => setOrViatIdx(idx)} className={subClass(orViatIdx === idx)}>
                  {`n. ${o.n}`}
                </button>
              ))}
            </div>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? ORACIONES_FINAL_VIATICO[orViatIdx].text(enfermo).en
                  : ORACIONES_FINAL_VIATICO[orViatIdx].text(enfermo).es
              }
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />

            {renderBendicionesEnfermos('197–200')}
            <p className="rubric text-sm">
              <Num n={200} />
              {isEn
                ? 'If any hosts remain, the priest may bless the sick person with the Blessed Sacrament. Finally, the priest and those present may offer the sign of peace.'
                : 'Si ha sobrado Sacramento, puede bendecir con él haciendo la señal de la cruz sobre el enfermo. Finalmente, el sacerdote y los presentes pueden dar la paz al enfermo.'}
            </p>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* CAPÍTULOS IV–V · RITO CONTINUO, PELIGRO INMEDIATO Y CONFIRMACIÓN       */}
      {/* ===================================================================== */}
      {tab === 'cap4' && (
        <div className="space-y-8">
          <RiteSummaryNav
            vigilia={vigilia}
            items={[
              { id: 'cont-orden', label: isEn ? 'Continuous Rite (201–227)' : 'Rito Continuo (201–227)' },
              { id: 'cont-sinviat', label: isEn ? 'Without Viaticum & Doubt (228–230)' : 'Sin Viático y Duda (228–230)' },
              { id: 'cont-conf', label: isEn ? 'Confirmation (Chap. V · 231–233)' : 'Confirmación (Cap. V · 231–233)' },
            ]}
          />

          <section id="cont-orden" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'Chap. IV · Continuous Rite: Penance, Anointing & Viaticum (nn. 201–227)' : 'Cap. IV · Rito Continuo: Penitencia, Unción y Viático (nn. 201–227)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n="201–203" />
              {isEn
                ? 'Order in immediate danger of death: 1) Greeting & holy water (nn. 204–208); 2) Confession (at least generic) or Penitential Act + Apostolic Pardon (nn. 209–215); 3) Baptismal Profession of Faith & Brief Litany (n. 216); 4) Laying on of Hands, Oil Blessing/Thanksgiving & Anointing (nn. 218–221); 5) Our Father & Viaticum (nn. 222–227). If death is imminent, give Viaticum immediately first (n. 202).'
                : 'Orden en inmediato peligro de muerte: 1) Saludo, agua bendita y monición (nn. 204–208); 2) Confesión (al menos genérica) o Acto Penitencial + Indulgencia Plenaria (nn. 209–215); 3) Profesión de fe bautismal y letanía breve (n. 216); 4) Imposición de manos, óleo y Unción (nn. 218–221); 5) Padrenuestro y Viático (nn. 222–227). Si la muerte es inminente, dése de inmediato el Viático primero (n. 202).'}
            </p>

            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? 'My dear friends, our Lord Jesus Christ is always with us, helping us through the grace of his sacraments. Through the ministry of priests he forgives the sins of penitents, strengthens the sick with holy anointing, and sustains with the Viaticum of his Body all who hope for eternal life. Let us join in prayer for our brother (sister).'
                  : 'Queridos hermanos: nuestro Señor Jesucristo está siempre entre nosotros, ayudándonos con la gracia de sus sacramentos. Él es quien, por el ministerio de los sacerdotes, perdona los pecados a los penitentes, fortalece con la Unción santa a los enfermos y, por medio del Viático de su Cuerpo, sostiene en la esperanza de la vida eterna a cuantos esperan su retorno. Dispongámonos, pues, a ayudar con nuestra oración a este hermano nuestro.'
              }
            />

            {renderIndulgenciaPlenaria(214, 215)}

            <p className="rubric">
              <Num n={216} />
              {isEn ? 'Brief Litany after the Profession of Faith (n. 188):' : 'Letanía breve tras la Profesión de fe bautismal (n. 188):'}
            </p>
            <div className="space-y-1.5">
              <DialogueLine
                v={isEn ? `That God may recognize in ${enfermo} the suffering face of his Son, let us pray to the Lord.` : `Para que Dios reconozca en nuestro hermano ${enfermo} el rostro dolorido de su Hijo, roguemos al Señor.`}
                r={isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'}
              />
              <DialogueLine
                v={isEn ? 'That he may sustain and keep him (her) in his love, let us pray to the Lord.' : 'Para que lo sostenga y conserve en su amor, roguemos al Señor.'}
                r={isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'}
              />
              <DialogueLine
                v={isEn ? 'That he may grant him (her) his strength and peace, let us pray to the Lord.' : 'Para que le conceda su fuerza y su paz, roguemos al Señor.'}
                r={isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'}
              />
            </div>

            {renderOleoBendicionOAccionGracias(true)}
            {renderFormulaUncion(221)}

            <p className="rubric">
              <Num n="222–227" />
              {isEn
                ? 'Immediately follows the Our Father (n. 222), Viaticum (“The Body of Christ… May the Lord Jesus Christ protect you and lead you to eternal life”, n. 224), Concluding Prayer (n. 226 / 194), and Blessing (n. 227).'
                : 'Enseguida se reza el Padrenuestro (n. 222), se administra el Viático («El Cuerpo de Cristo… Él mismo te guarde y te lleve a la vida eterna», n. 224), se dice la oración final (n. 226 / 194) y se imparte la bendición (n. 227).'}
            </p>
          </section>

          <section id="cont-sinviat" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={isEn ? 'Anointing Without Viaticum (n. 228) & When Life Is Doubtful (nn. 229–230)' : 'Unción sin Viático (n. 228) y Cuando se Duda si Vive (nn. 229–230)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={228} />
              {isEn
                ? 'Anointing without Viaticum in danger of death: Follow nn. 208–222 adapting the admonition to James 5:14–15, and conclude after the Anointing with the most fitting prayer from nn. 146–149.'
                : 'Unción sin Viático en peligro inmediato: Sígase el orden de los nn. 208–222 con la monición de Santiago 5, 14–15, y al terminar la Unción dígase la oración adecuada de los nn. 146–149.'}
            </p>
            <p className="rubric">
              <Num n="229–230" />
              {isEn
                ? 'Anointing When Doubtful Whether the Sick Person Is Still Alive (without condition “if you are alive”):'
                : 'La Unción cuando se duda si el enfermo vive (sin añadir condición verbal):'}
            </p>
            <DialogueLine
              v={
                isEn
                  ? `With humility and trust, let us pray to the Lord for our brother (sister) ${enfermo}, that he may look upon him (her) with mercy and comfort him (her) with holy anointing.`
                  : `Con humildad y confianza invoquemos al Señor en favor de ${enfermo}, nuestro hermano, para que lo visite con su misericordia y lo conforte con la santa Unción.`
              }
              r={isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'}
            />
            {renderFormulaUncion(230)}
          </section>

          <section id="cont-conf" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'Chap. V · Confirmation in Danger of Death (nn. 231–233)' : 'Cap. V · La Confirmación en Peligro de Muerte (nn. 231–233)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={231} />
              {isEn
                ? 'In danger of death any presbyter has the faculty by law to confirm (using Sacred Chrism). If integrated in the Continuous Rite, confer Confirmation immediately before the blessing of the oil of the sick, omitting the laying on of hands of Anointing (n. 203, 217). Laying hands on the sick person, the priest says:'
                : 'En peligro de muerte cualquier presbítero tiene facultad por el derecho para confirmar (con el santo Crisma). Si se incluye en el Rito Continuo, se confiere antes de la bendición del óleo de los enfermos omitiendo la imposición de manos de la Unción (nn. 203, 217). Imponiendo las manos dice:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? 'Almighty God, Father of our Lord Jesus Christ, who brought this your servant to new birth by water and the Holy Spirit, freeing him (her) from sin: send upon him (her), O Lord, the Holy Spirit, the Paraclete; give him (her) the spirit of wisdom and understanding, the spirit of counsel and fortitude, the spirit of knowledge and piety; fill him (her) with the spirit of the fear of the Lord. Through Christ our Lord.'
                  : 'Dios todopoderoso, Padre de nuestro Señor Jesucristo, que regeneraste, por el agua y el Espíritu Santo, a este siervo tuyo (esta sierva tuya) y lo(la) libraste del pecado, escucha nuestra oración y envía sobre él (ella) el Espíritu Santo Defensor; llénalo(la) de espíritu de sabiduría y de inteligencia, de espíritu de consejo y de fortaleza, de espíritu de ciencia y de piedad; y cólmalo(la) del espíritu de tu santo temor. Por Jesucristo, nuestro Señor.'
              }
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
            <p className="rubric">
              <Num n="232–233" />
              {isEn
                ? 'Anointing the forehead with Sacred Chrism in the form of a cross (in extreme urgency, this anointing and formula alone suffice, n. 233):'
                : 'Haciendo la señal de la cruz en la frente con el pulgar empapado en Crisma (en extrema necesidad basta esto solo, n. 233):'}
            </p>
            <p className="priest-voice text-xl font-semibold">
              <RubricatedText
                text={
                  isEn
                    ? `${enfermo}, be sealed with the Gift of the Holy Spirit. ℟. Amen.`
                    : `${enfermo}, recibe por esta señal el Don del Espíritu Santo. ℟. Amén.`
                }
              />
            </p>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* CAPÍTULO VI · RECOMENDACIÓN DEL ALMA (nn. 234–247)                     */}
      {/* ===================================================================== */}
      {tab === 'cap6' && (
        <div className="space-y-8">
          <RiteSummaryNav
            vigilia={vigilia}
            items={[
              { id: 'mor-jac', label: isEn ? 'Short Texts (239)' : 'Jaculatorias (239)' },
              { id: 'mor-partida', label: isEn ? 'Departure Prayers (242–243)' : 'Oraciones de Partida (242–243)' },
              { id: 'mor-letania', label: isEn ? 'Deliverance Litany (244–246)' : 'Letanía y Salve (244–246)' },
              { id: 'mor-expiracion', label: isEn ? 'After Death (247)' : 'Al Expirar (247)' },
            ]}
          />

          <section id="mor-jac" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'Chap. VI · Commendation of the Dying (nn. 234–241)' : 'Cap. VI · Recomendación del Alma · Fórmulas Breves (nn. 234–241)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n="234–238" />
              {isEn
                ? 'Pray slowly and gently, interspersing moments of silence and tracing the Sign of the Cross on the dying person’s forehead. Lay people may also lead these prayers when a priest or deacon cannot be present.'
                : 'Hágase todo con voz lenta y suave, intercalando silencios y trazando con frecuencia la señal de la cruz sobre la frente del moribundo. También los laicos pueden dirigir estas preces cuando no pueda asistir un sacerdote o diácono.'}
            </p>
            <p className="rubric">
              <Num n={239} />
              {isEn ? '21 Short Biblical & Devotional Aspirations:' : '21 Fórmulas breves / Jaculatorias (para repetir suavemente con el enfermo):'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pl-3 border-l border-[#B89758]/50">
              {JACULATORIAS_MORIBUNDOS_239.map((j, idx) => (
                <p key={idx} className="priest-voice text-sm leading-relaxed">
                  — {isEn ? j.text.en : j.text.es}{' '}
                  {j.ref && <span className="rubric text-xs">({j.ref})</span>}
                </p>
              ))}
            </div>
          </section>

          <section id="mor-partida" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={isEn ? 'Prayers at the Moment of Departure (nn. 242–243)' : 'Oraciones para el Momento de la Partida (nn. 242–243)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={242} />
              {isEn ? 'Proficiscere, anima christiana:' : 'Alma cristiana (Proficiscere):'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={isEn ? ORACIONES_RECOMENDACION_ALMA.proficiscere242.en : ORACIONES_RECOMENDACION_ALMA.proficiscere242.es}
            />
            <p className="rubric">
              <Num n={243} />
              {isEn ? 'Commendation to the Creator and Christ the Good Shepherd:' : 'Entrega a Dios Creador y a Cristo Buen Pastor:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={isEn ? ORACIONES_RECOMENDACION_ALMA.encomienda243.en : ORACIONES_RECOMENDACION_ALMA.encomienda243.es}
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
          </section>

          <section id="mor-letania" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={isEn ? 'Litany of Deliverance, Prayer & Salve Regina (nn. 244–246)' : 'Letanía Bíblica de Liberación y Salve Regina (nn. 244–246)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={244} />
              {isEn ? 'Response to each invocation: ℟. Amen.' : 'A cada invocación se responde: ℟. Amén.'}
            </p>
            <ul className="space-y-1.5 pl-4 list-disc marker:text-[#9E1B1B]">
              {LETANIA_LIBERACION_244.map((item, idx) => (
                <li key={idx} className="priest-voice text-base">
                  {isEn ? item.en : item.es}
                </li>
              ))}
            </ul>
            <p className="rubric pt-2">
              <Num n={245} />
              {isEn ? 'Prayer to Christ Savior of the World:' : 'Oración a Cristo Salvador del mundo:'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? ORACIONES_RECOMENDACION_ALMA.salvador245(enfermo).en
                  : ORACIONES_RECOMENDACION_ALMA.salvador245(enfermo).es
              }
            />
            <p className="rubric pt-2">
              <Num n={246} />
              {isEn ? 'Marian Antiphon (Salve Regina):' : 'Antífona Mariana (Salve):'}
            </p>
            <MissalParagraph
              vigilia={vigilia}
              text={isEn ? ORACIONES_RECOMENDACION_ALMA.salve246.en : ORACIONES_RECOMENDACION_ALMA.salve246.es}
            />
          </section>

          <section id="mor-expiracion" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'Immediately After Death (n. 247 · Subvenite)' : 'Inmediatamente Después de Expirar (n. 247 · Subvenite)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={247} />
              {isEn
                ? 'Immediately after the person has died, all kneel while the priest, deacon, or one of those present says:'
                : 'Inmediatamente después de que el enfermo haya expirado, todos se arrodillan y el sacerdote, el diácono o uno de los presentes dice:'}
            </p>
            {(() => {
              const exp = ORACIONES_RECOMENDACION_ALMA.expiracion247(enfermo);
              return (
                <div className="pl-4 border-l-2 border-[#9E1B1B] space-y-2.5">
                  <p className="priest-voice text-lg font-medium">
                    <span className="rubric mr-1.5 not-italic">℟.</span>
                    {isEn ? exp.ant.en : exp.ant.es}
                  </p>
                  <DialogueLine v={isEn ? exp.v1.en : exp.v1.es} r={isEn ? exp.r1.en : exp.r1.es} />
                  <DialogueLine v={isEn ? exp.v2.en : exp.v2.es} r={isEn ? exp.r1.en : exp.r1.es} />
                  <p className="rubric">{isEn ? 'Let us pray.' : 'Oremos.'}</p>
                  <MissalParagraph vigilia={vigilia} text={isEn ? exp.oracion.en : exp.oracion.es} />
                  <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
                </div>
              );
            })()}
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* CAPÍTULO I · VISITA Y COMUNIÓN DE LOS ENFERMOS (nn. 87–120)            */}
      {/* ===================================================================== */}
      {tab === 'cap1' && (
        <div className="space-y-8">
          <div className="flex items-center justify-center gap-4 no-print">
            <button
              type="button"
              onClick={() => setComunionModo('ordinario')}
              className={subClass(comunionModo === 'ordinario')}
            >
              {isEn ? 'Ordinary Rite (nn. 91–114)' : 'Rito Ordinario (nn. 91–114)'}
            </button>
            <span className="text-[#B89758]">·</span>
            <button
              type="button"
              onClick={() => setComunionModo('breve')}
              className={subClass(comunionModo === 'breve')}
            >
              {isEn ? 'Brief Rite · Hospitals (nn. 115–120)' : 'Rito Breve · Hospitales (nn. 115–120)'}
            </button>
          </div>

          {comunionModo === 'ordinario' ? (
            <div className="space-y-6">
              <MissalDivider
                symbol="✠"
                label={isEn ? 'Chap. I · Ordinary Rite of Communion of the Sick (nn. 87–114)' : 'Cap. I · Rito Ordinario de la Comunión de Enfermos (nn. 87–114)'}
                vigilia={vigilia}
              />
              <p className="rubric">
                <Num n="87–93" />
                {isEn
                  ? 'Facilitate frequent Communion for the sick and elderly at any hour of the day (under wine alone if unable to swallow bread, n. 91). Prepare a table with a clean cloth, candles, and holy water if customary (n. 93).'
                  : 'Facilítese al máximo la comunión frecuente a enfermos y ancianos a cualquier hora del día (bajo la sola especie de vino si no pueden recibir pan, n. 91). Prepárese una mesa con mantel, cirios y agua bendita (n. 93).'}
              </p>

              {renderSaludoYAgua('94–96', 97)}
              {renderActoPenitencial('98–102')}

              <p className="rubric">
                <Num n={103} />
                {isEn ? 'Short Reading from Sacred Scripture:' : 'Lectura breve de la Sagrada Escritura:'}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
                {LECTURAS_BREVES_COMUNION_VIATICO.map((l, idx) => (
                  <button key={l.ref} type="button" onClick={() => setLectIdx(idx)} className={subClass(lectIdx === idx)}>
                    {l.ref}
                  </button>
                ))}
              </div>
              <p className="priest-voice text-lg pl-3 border-l border-[#B89758]/50">
                <span className="rubric text-xs mr-2">{LECTURAS_BREVES_COMUNION_VIATICO[lectIdx].ref}</span>
                «{isEn ? LECTURAS_BREVES_COMUNION_VIATICO[lectIdx].text.en : LECTURAS_BREVES_COMUNION_VIATICO[lectIdx].text.es}»
              </p>

              <p className="rubric">
                <Num n="104–106" />
                {isEn ? 'Lord’s Prayer and Holy Communion:' : 'Oración Dominical y Sagrada Comunión:'}
              </p>
              <OurFatherBlock lang={lang} />
              <DialogueLine
                v={isEn ? 'Behold the Lamb of God, behold him who takes away the sins of the world. Blessed are those called to the supper of the Lamb.' : 'Éste es el Cordero de Dios, que quita el pecado del mundo. Dichosos los invitados a la cena del Señor.'}
                r={isEn ? 'Lord, I am not worthy that you should enter under my roof, but only say the word and my soul shall be healed.' : 'Señor, no soy digno de que entres en mi casa, pero una palabra tuya bastará para sanarme.'}
              />
              <DialogueLine
                v={isEn ? 'The Body of Christ (or: The Blood of Christ).' : 'El Cuerpo de Cristo (o: la Sangre de Cristo).'}
                r={isEn ? 'Amen.' : 'Amén.'}
              />

              <p className="rubric">
                <Num n="107–110" />
                {isEn ? 'Concluding Prayer (4 formulas):' : 'Oración final (4 fórmulas):'}
              </p>
              <div className="flex items-center gap-3 no-print">
                {ORACIONES_FINAL_COMUNION.map((o, idx) => (
                  <button key={o.n} type="button" onClick={() => setOrComIdx(idx)} className={subClass(orComIdx === idx)}>
                    {`n. ${o.n}`}
                  </button>
                ))}
              </div>
              <MissalParagraph
                vigilia={vigilia}
                text={isEn ? ORACIONES_FINAL_COMUNION[orComIdx].text.en : ORACIONES_FINAL_COMUNION[orComIdx].text.es}
              />
              <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />

              {renderBendicionesEnfermos('111–114')}
            </div>
          ) : (
            <div className="space-y-4">
              <MissalDivider
                symbol="✠"
                label={isEn ? 'Brief Rite of Communion in Hospitals & Institutions (nn. 115–120)' : 'Rito Breve de la Comunión en Hospitales y Sanatorios (nn. 115–120)'}
                vigilia={vigilia}
              />
              <p className="rubric">
                <Num n="115–117" />
                {isEn
                  ? 'Used when bringing Communion to several rooms in a hospital or clinic. Beginning in the chapel or first room, the minister says the antiphon:'
                  : 'Para distribuir la comunión en varias habitaciones de hospitales, clínicas o asilos. Comenzando en la capilla o primera habitación, el ministro dice la antífona:'}
              </p>
              <MissalParagraph
                vigilia={vigilia}
                text={
                  isEn
                    ? 'O sacred banquet, in which Christ is received, the memory of his Passion is renewed, the mind is filled with grace, and a pledge of future glory is given to us!'
                    : '¡Oh sagrado banquete, en que Cristo es nuestra comida, se celebra el memorial de su pasión, el alma se llena de gracia y se nos da la prenda de la gloria futura!'
                }
              />
              <p className="rubric">
                <Num n="118–120" />
                {isEn
                  ? 'In each ward or to each sick person: “Behold the Lamb of God…” → “Lord, I am not worthy…” → Communion. The concluding prayer (nn. 107–110) is said in the chapel or last room, and no blessing is given (n. 120).'
                  : 'En cada sala o ante cada enfermo: «Éste es el Cordero de Dios…» → «Señor, no soy digno…» → Comunión. La oración final (nn. 107–110) se dice en la capilla o última habitación, y no se da la bendición (n. 120).'}
              </p>
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* PRAENOTANDA (nn. 1–41)                                                 */}
      {/* ===================================================================== */}
      {tab === 'normas' && (
        <div className="space-y-6">
          <MissalDivider
            symbol="❖"
            label={isEn ? 'Praenotanda · Pastoral Care of the Sick (nn. 1–41)' : 'Praenotanda · Normas de la Pastoral de Enfermos (nn. 1–41)'}
            vigilia={vigilia}
          />
          {PRAENOTANDA_UNCION.map((sec) => (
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
