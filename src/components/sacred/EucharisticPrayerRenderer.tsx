import React from 'react';
import { CanonKey, PLEGARIA_EUCARISTICA_DATA } from '../../data/plegariasEucaristicas';
import { MissalDivider, RubricatedText } from './SacredOrnaments';

interface EucharisticPrayerRendererProps {
  canon: CanonKey;
  lang: 'es' | 'en' | 'la';
  communicantesOverride?: {
    titulo: string;
    texto: string;
  };
  vigilia?: boolean;
}

/**
 * Renderizador fiel al Misal Romano (CEM México · USCCB English · Editio Typica Tertia):
 * imprime cada Plegaria Eucarística íntegra con todas sus rúbricas en rojo cursiva,
 * gestos de manos, señal de la cruz, elevación, genuflexión, aclamación memorial y doxología.
 */
export const EucharisticPrayerRenderer: React.FC<EucharisticPrayerRendererProps> = ({
  canon,
  lang,
  communicantesOverride,
  vigilia = false,
}) => {
  const prayer = PLEGARIA_EUCARISTICA_DATA[canon];

  return (
    <div className={`space-y-4 ${lang === 'la' ? 'italic' : ''}`}>
      {prayer.blocks.map((block, idx) => {
        if (block.kind === 'rubric') {
          return (
            <p key={idx} className="rubric text-[14.5px] leading-snug pt-1">
              {block[lang]}
            </p>
          );
        }

        if (block.kind === 'communicantes') {
          const useOverride = Boolean(communicantesOverride && lang !== 'la');
          return (
            <div key={idx} className="space-y-1.5">
              {useOverride && (
                <p className="rubric text-[13.5px] font-semibold">
                  {communicantesOverride!.titulo}
                </p>
              )}
              <p className="priest-voice whitespace-pre-line leading-[1.72]">
                <RubricatedText text={useOverride ? communicantesOverride!.texto : block[lang]} />
              </p>
            </div>
          );
        }

        if (block.kind === 'consecration') {
          return (
            <div key={idx} className="py-3 pl-3.5 border-l-2 border-[#9E1B1B]">
              <p className="text-[19px] sm:text-[21px] font-cinzel font-bold text-[#9E1B1B] leading-[1.55] tracking-wide whitespace-pre-line not-italic">
                {block[lang]}
              </p>
            </div>
          );
        }

        if (block.kind === 'acclamation') {
          const [priestPart, assemblyPart] = block[lang].split('||');
          return (
            <div key={idx} className="space-y-1.5 pt-2">
              <p className="priest-voice"><RubricatedText text={priestPart} /></p>
              <p className="assembly-response pl-4 whitespace-pre-line">
                <span className="rubric mr-1.5 not-italic">℟.</span>
                <RubricatedText text={assemblyPart} />
              </p>
            </div>
          );
        }

        if (block.kind === 'doxology') {
          const [priestPart, amenPart] = block[lang].split('||');
          return (
            <div key={idx} className="space-y-2 pt-2">
              <MissalDivider symbol="✠" vigilia={vigilia} />
              <p className="priest-voice whitespace-pre-line"><RubricatedText text={priestPart} /></p>
              <p className="assembly-response pl-4 text-lg font-cinzel font-bold not-italic">
                <span className="rubric font-normal text-base mr-1.5">℟.</span>
                {amenPart}
              </p>
            </div>
          );
        }

        return (
          <p key={idx} className="priest-voice whitespace-pre-line leading-[1.72]">
            <RubricatedText text={block[lang]} />
          </p>
        );
      })}
    </div>
  );
};
