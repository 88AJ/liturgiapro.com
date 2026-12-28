import React, { useState } from 'react';
import { MissalDivider, MissalParagraph } from '../sacred/SacredOrnaments';
import { DialogueLine } from './SacramentosInlineRites';
import {
  PREFACE_GROUPS,
  FULL_PREFACES_CATALOG,
  SOLEMN_BLESSINGS_CATALOG,
  CatalogPrefaceEntry,
} from '../../data/ordinarioCatalogo';

interface OrdinarioSubProps {
  lang: 'es' | 'en';
  vigilia?: boolean;
}

/* ============================================================================
   PESTAÑA 3: CATÁLOGO COMPLETO DE PREFACIOS DEL MISAL ROMANO (ES / EN)
   Diseño abierto estilo Misal Iluminado — sin cajas ni botones pesados
   ============================================================================ */
export const OrdinarioPrefaciosTab: React.FC<OrdinarioSubProps> = ({
  lang,
  vigilia = false,
}) => {
  const isEn = lang === 'en';
  const [group, setGroup] = useState<CatalogPrefaceEntry['group']>('navidad');
  const [selectedId, setSelectedId] = useState<string>('navidad1');

  const groupPrefaces = FULL_PREFACES_CATALOG.filter((p) => p.group === group);
  const current =
    groupPrefaces.find((p) => p.id === selectedId) ||
    groupPrefaces[0] ||
    FULL_PREFACES_CATALOG[0];

  const handleSelectGroup = (nextGroup: CatalogPrefaceEntry['group']) => {
    setGroup(nextGroup);
    const first = FULL_PREFACES_CATALOG.find((p) => p.group === nextGroup);
    if (first) setSelectedId(first.id);
  };

  return (
    <div className="space-y-6">
      {/* Selector editorial de Tiempos */}
      <nav
        aria-label={isEn ? 'Liturgical seasons for Prefaces' : 'Tiempos litúrgicos de Prefacios'}
        className={`no-print flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 pb-2 border-b ${
          vigilia ? 'border-[#E8C36A]/25' : 'border-[#B89758]/35'
        }`}
      >
        {PREFACE_GROUPS.map((g, idx) => {
          const active = group === g.id;
          return (
            <React.Fragment key={g.id}>
              <button
                type="button"
                onClick={() => handleSelectGroup(g.id)}
                className={`text-[14px] font-serif missal-small-caps transition cursor-pointer ${
                  active
                    ? vigilia
                      ? 'text-[#F5DFAA] font-bold underline decoration-[#E8C36A] underline-offset-4'
                      : 'text-[#9E1B1B] font-bold underline decoration-[#9E1B1B] underline-offset-4'
                    : vigilia
                      ? 'text-[#C8B99B] hover:text-[#FFF7E2]'
                      : 'text-[#5A5045] hover:text-[#9E1B1B]'
                }`}
              >
                {isEn ? g.en : g.es}
              </button>
              {idx < PREFACE_GROUPS.length - 1 && (
                <span className="text-[#B89758]/70" aria-hidden="true">·</span>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      {/* Sub-selector en cursiva de los prefacios del tiempo elegido */}
      <div className="no-print flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm">
        {groupPrefaces.map((p) => {
          const active = current.id === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`px-1.5 py-0.5 font-serif italic transition cursor-pointer ${
                active
                  ? vigilia
                    ? 'text-[#F5DFAA] font-bold underline decoration-[#E8C36A] underline-offset-4'
                    : 'text-[#9E1B1B] font-bold underline decoration-[#9E1B1B] underline-offset-4'
                  : vigilia
                    ? 'text-[#C8B99B] hover:text-[#FFF7E2]'
                    : 'text-[#9E1B1B]/70 hover:text-[#9E1B1B]'
              }`}
            >
              {isEn ? p.shortEn : p.shortEs}
            </button>
          );
        })}
      </div>

      {/* Título y subtítulo rubrical del Prefacio */}
      <div className="space-y-1">
        <MissalDivider
          symbol="✠"
          label={isEn ? current.titleEn : current.titleEs}
          vigilia={vigilia}
        />
        <p className="rubric text-center text-[14.5px]">
          {isEn ? current.subtitleEn : current.subtitleEs}
        </p>
      </div>

      {/* Diálogo introductorio */}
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

      {/* Cuerpo del Prefacio con Capitular Iluminada */}
      <MissalParagraph
        text={isEn ? current.textEn : current.textEs}
        className="priest-voice missal-prose whitespace-pre-line pt-1"
      />

      {/* Aclamación del Santo */}
      <p className="rubric pt-1">
        {isEn ? 'All sing or say the Sanctus:' : 'Todos cantan o proclaman el Santo:'}
      </p>
      <p className="assembly-response missal-prose whitespace-pre-line pl-3 border-l-2 border-[#B89758]/60">
        {isEn
          ? 'Holy, Holy, Holy Lord God of hosts.\nHeaven and earth are full of your glory.\nHosanna in the highest.\nBlessed is he who comes in the name of the Lord.\nHosanna in the highest.'
          : 'Santo, Santo, Santo es el Señor, Dios del Universo.\nLlenos están el cielo y la tierra de tu gloria.\nHosanna en el cielo.\nBendito el que viene en nombre del Señor.\nHosanna en el cielo.'}
      </p>
    </div>
  );
};

/* ============================================================================
   PESTAÑA 4: BENDICIONES SOLEMNES DEL MISAL ROMANO (ES / EN)
   ============================================================================ */
export const OrdinarioBendicionesTab: React.FC<OrdinarioSubProps> = ({
  lang,
  vigilia = false,
}) => {
  const isEn = lang === 'en';
  const [selectedId, setSelectedId] = useState<string>('navidad');
  const current =
    SOLEMN_BLESSINGS_CATALOG.find((b) => b.id === selectedId) ||
    SOLEMN_BLESSINGS_CATALOG[0];

  const invocations = isEn ? current.invocationsEn : current.invocationsEs;

  return (
    <div className="space-y-6">
      {/* Selector tipográfico abierto */}
      <div
        className={`no-print flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 pb-2 border-b text-sm ${
          vigilia ? 'border-[#E8C36A]/25' : 'border-[#B89758]/35'
        }`}
      >
        {SOLEMN_BLESSINGS_CATALOG.map((b, idx) => {
          const active = current.id === b.id;
          return (
            <React.Fragment key={b.id}>
              <button
                type="button"
                onClick={() => setSelectedId(b.id)}
                className={`font-serif italic transition cursor-pointer ${
                  active
                    ? vigilia
                      ? 'text-[#F5DFAA] font-bold underline decoration-[#E8C36A] underline-offset-4'
                      : 'text-[#9E1B1B] font-bold underline decoration-[#9E1B1B] underline-offset-4'
                    : vigilia
                      ? 'text-[#C8B99B] hover:text-[#FFF7E2]'
                      : 'text-[#9E1B1B]/70 hover:text-[#9E1B1B]'
                }`}
              >
                {isEn ? b.shortEn : b.shortEs}
              </button>
              {idx < SOLEMN_BLESSINGS_CATALOG.length - 1 && (
                <span className="text-[#B89758]/70" aria-hidden="true">·</span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <MissalDivider
        symbol="✠"
        label={isEn ? current.titleEn : current.titleEs}
        vigilia={vigilia}
      />

      <p className="rubric">
        {isEn
          ? 'The Deacon, or the Priest himself, invites the people to bow their heads. Then the Priest, with hands extended over the people, pronounces the three invocations, to each of which all answer: Amen.'
          : 'El diácono, o el mismo sacerdote, invita al pueblo a inclinar la cabeza. Luego el sacerdote, extendiendo las manos sobre el pueblo, pronuncia las tres invocaciones, a cada una de las cuales todos responden: Amén.'}
      </p>

      <div className="space-y-2 pl-2">
        <DialogueLine
          priest={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
          response={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
        />
        <p className="priest-voice">
          <span className="rubric mr-1.5 not-italic">℣.</span>
          {isEn ? 'Bow down for the blessing.' : 'Inclinen la cabeza para recibir la bendición.'}
        </p>
      </div>

      <div className="space-y-4 pt-1">
        {invocations.map((inv, idx) => (
          <DialogueLine
            key={idx}
            priest={inv}
            response={isEn ? 'Amen.' : 'Amén.'}
          />
        ))}
      </div>

      <p className="rubric pt-1">
        {isEn
          ? 'Then, making the Sign of the Cross over the people, he concludes:'
          : 'Después, trazando el signo de la cruz sobre el pueblo, concluye:'}
      </p>

      <DialogueLine
        priest={
          isEn
            ? 'And may the blessing of almighty God, the Father, and the Son, ✠ and the Holy Spirit, come down on you and remain with you for ever.'
            : 'Y la bendición de Dios todopoderoso, Padre, Hijo ✠ y Espíritu Santo, descienda sobre ustedes y permanezca para siempre.'
        }
        response={isEn ? 'Amen.' : 'Amén.'}
      />
    </div>
  );
};
