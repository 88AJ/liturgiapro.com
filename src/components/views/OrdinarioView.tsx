import React, { useState, useEffect } from 'react';
import { ArabesqueDivider } from '../sacred/SacredOrnaments';
import { IlluminatedMissalFrame } from '../sacred/IlluminatedMissalFrame';
import { EucharisticPrayerRenderer } from '../sacred/EucharisticPrayerRenderer';
import { PLEGARIA_EUCARISTICA_DATA, CanonKey } from '../../data/plegariasEucaristicas';
import { OrdinarioFormulasSecretasTab, OrdinarioPrefaciosTab } from './OrdinarioFormulasTab';

interface OrdinarioViewProps {
  onOpenImpresor: () => void;
  defaultLang?: 'es' | 'en';
  isVigiliaMode?: boolean;
}

export const OrdinarioView: React.FC<OrdinarioViewProps> = ({
  defaultLang = 'es',
  isVigiliaMode = false,
}) => {
  const [useLatin, setUseLatin] = useState(false);
  const [selectedCanon, setSelectedCanon] = useState<CanonKey>('canon1');
  const [sectionTab, setSectionTab] = useState<'plegarias' | 'formulas' | 'prefacios'>('plegarias');

  useEffect(() => {
    setUseLatin(false);
  }, [defaultLang]);

  const isEn = defaultLang === 'en';
  const displayLanguage: 'es' | 'en' | 'la' = useLatin ? 'la' : isEn ? 'en' : 'es';
  const prayer = PLEGARIA_EUCARISTICA_DATA[selectedCanon];

  const tabClass = (active: boolean) =>
    `px-3 py-1.5 text-[15px] sm:text-base font-serif missal-small-caps transition cursor-pointer border-b-2 ${
      active
        ? isVigiliaMode
          ? 'border-[#E8C36A] text-[#F5DFAA] font-bold'
          : 'border-[#9E1B1B] text-[#9E1B1B] font-bold'
        : isVigiliaMode
          ? 'border-transparent text-[#C8B99B] hover:text-[#FFF7E2] hover:border-[#E8C36A]/50'
          : 'border-transparent text-[#4A4138] hover:text-[#9E1B1B] hover:border-[#B89758]/60'
    }`;

  return (
    <div className="space-y-6 font-serif">
      {/* Cabecera Editorial Abierta — Mismo estándar limpio que Misa */}
      <header className="max-w-4xl mx-auto px-1 sm:px-2 space-y-2.5 no-print">
        <nav
          aria-label={isEn ? 'Order of Mass sections' : 'Secciones del Ordinario'}
          className={`flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-5 gap-y-1 border-b pb-1 ${
            isVigiliaMode ? 'border-[#E8C36A]/25' : 'border-[#E0D8CC]/80'
          }`}
        >
          {(
            [
              { id: 'plegarias', es: 'Plegarias (I–IV)', en: 'Eucharistic Prayers (I–IV)' },
              { id: 'formulas', es: 'Fórmulas y Aspersión', en: 'Formulas & Sprinkling' },
              { id: 'prefacios', es: 'Prefacios', en: 'Prefaces' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSectionTab(tab.id)}
              className={tabClass(sectionTab === tab.id)}
            >
              {isEn ? tab.en : tab.es}
            </button>
          ))}
        </nav>

        {/* Sub-selector discreto de Plegaria (I–IV) + toggle discreto Latín */}
        {sectionTab === 'plegarias' && (
          <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 pt-0.5 text-sm">
            {(['canon1', 'canon2', 'canon3', 'canon4'] as const).map((c) => {
              const active = selectedCanon === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setSelectedCanon(c)}
                  className={`px-2.5 py-1 rounded text-xs sm:text-sm font-serif transition cursor-pointer ${
                    active
                      ? isVigiliaMode
                        ? 'text-[#F5DFAA] font-bold underline decoration-[#E8C36A] underline-offset-4'
                        : 'text-[#9E1B1B] font-bold underline decoration-[#9E1B1B] underline-offset-4'
                      : isVigiliaMode
                        ? 'text-[#C8B99B] hover:text-[#FFF7E2]'
                        : 'text-[#5C5248] hover:text-[#9E1B1B]'
                  }`}
                >
                  {useLatin
                    ? PLEGARIA_EUCARISTICA_DATA[c].shortLabel.la
                    : isEn
                      ? PLEGARIA_EUCARISTICA_DATA[c].shortLabel.en
                      : PLEGARIA_EUCARISTICA_DATA[c].shortLabel.es}
                </button>
              );
            })}

            <span className="text-[#B89758] mx-1" aria-hidden="true">·</span>

            <button
              type="button"
              onClick={() => setUseLatin((v) => !v)}
              title={isEn ? 'Toggle Latin text' : 'Alternar texto en latín'}
              className={`px-2.5 py-0.5 rounded text-xs font-serif italic transition cursor-pointer border ${
                useLatin
                  ? isVigiliaMode
                    ? 'border-[#E8C36A] bg-[#E8C36A]/20 text-[#F5DFAA] font-semibold'
                    : 'border-[#9E1B1B] bg-[#9E1B1B] text-[#FAF8F5]'
                  : isVigiliaMode
                    ? 'border-[#E8C36A]/35 text-[#C8B99B] hover:text-[#FFF7E2]'
                    : 'border-[#D4C7B2] text-[#6E6357] hover:border-[#9E1B1B] hover:text-[#9E1B1B]'
              }`}
            >
              Latín
            </button>
          </div>
        )}
      </header>

      {/* Hoja del Ordinario */}
      <IlluminatedMissalFrame
        showArch={true}
        archTitle={
          sectionTab === 'formulas'
            ? isEn
              ? 'Quiet Prayers, Alternatives & Sprinkling'
              : 'Oraciones Secretas, Fórmulas «O bien» y Aspersión'
            : sectionTab === 'prefacios'
              ? isEn
                ? 'Catalog of Official Prefaces'
                : 'Catálogo de Prefacios del Misal Romano'
              : displayLanguage === 'en'
                ? prayer.title.en
                : displayLanguage === 'la'
                  ? prayer.title.la
                  : prayer.title.es
        }
        archSubtitle={
          sectionTab === 'formulas'
            ? isEn
              ? 'Roman Missal · 3rd Typical Edition (USCCB)'
              : 'Misal Romano para México (3.ª Edición Típica · CEM)'
            : sectionTab === 'prefacios'
              ? isEn
                ? 'Proper & Common Prefaces throughout the Liturgical Year'
                : 'Prefacios propios y comunes del Año Litúrgico'
              : displayLanguage === 'en'
                ? prayer.subtitle.en
                : displayLanguage === 'la'
                  ? prayer.subtitle.la
                  : prayer.subtitle.es
        }
        animKey={`ordinario-${sectionTab}-${selectedCanon}-${displayLanguage}`}
      >
        {sectionTab === 'formulas' && (
          <OrdinarioFormulasSecretasTab lang={isEn ? 'en' : 'es'} />
        )}

        {sectionTab === 'prefacios' && (
          <OrdinarioPrefaciosTab lang={isEn ? 'en' : 'es'} />
        )}

        {sectionTab === 'plegarias' && (
          <div className="space-y-6">
            <ArabesqueDivider
              label={
                displayLanguage === 'la'
                  ? prayer.shortLabel.la
                  : displayLanguage === 'en'
                    ? prayer.shortLabel.en
                    : prayer.shortLabel.es
              }
              color="Rojo"
              vigilia={isVigiliaMode}
            />
            <EucharisticPrayerRenderer canon={selectedCanon} lang={displayLanguage} />
          </div>
        )}
      </IlluminatedMissalFrame>
    </div>
  );
};
