import React, { useState, useEffect } from 'react';
import { ArabesqueDivider } from '../sacred/SacredOrnaments';
import { IlluminatedMissalFrame } from '../sacred/IlluminatedMissalFrame';
import { EucharisticPrayerRenderer } from '../sacred/EucharisticPrayerRenderer';
import {
  PLEGARIA_EUCARISTICA_DATA,
  CANON_SELECTOR_LIST,
  CanonKey,
} from '../../data/plegariasEucaristicas';
import { OrdinarioCompletoTab } from './OrdinarioCompletoTab';
import { OrdinarioPrefaciosTab, OrdinarioBendicionesTab } from './OrdinarioFormulasTab';

interface OrdinarioViewProps {
  onOpenImpresor: () => void;
  defaultLang?: 'es' | 'en';
  isVigiliaMode?: boolean;
}

type OrdinarioTabId = 'ordo' | 'plegarias' | 'prefacios' | 'bendiciones';

export const OrdinarioView: React.FC<OrdinarioViewProps> = ({
  defaultLang = 'es',
  isVigiliaMode = false,
}) => {
  const [useLatin, setUseLatin] = useState(false);
  const [selectedCanon, setSelectedCanon] = useState<CanonKey>('canon1');
  const [sectionTab, setSectionTab] = useState<OrdinarioTabId>('ordo');

  useEffect(() => {
    setUseLatin(false);
  }, [defaultLang]);

  const isEn = defaultLang === 'en';
  const displayLanguage: 'es' | 'en' | 'la' = useLatin ? 'la' : isEn ? 'en' : 'es';
  const prayer = PLEGARIA_EUCARISTICA_DATA[selectedCanon];

  const handleJumpToTab = (tab: 'plegarias' | 'prefacios' | 'bendiciones') => {
    setSectionTab(tab);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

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

  const archTitle =
    sectionTab === 'ordo'
      ? isEn
        ? 'The Order of Mass'
        : 'Ordinario de la Misa'
      : sectionTab === 'prefacios'
        ? isEn
          ? 'Catalog of Official Prefaces'
          : 'Catálogo de Prefacios del Misal Romano'
        : sectionTab === 'bendiciones'
          ? isEn
            ? 'Solemn Blessings'
            : 'Bendiciones Solemnes'
          : displayLanguage === 'en'
            ? prayer.title.en
            : displayLanguage === 'la'
              ? prayer.title.la
              : prayer.title.es;

  const archSubtitle =
    sectionTab === 'ordo'
      ? isEn
        ? 'Roman Missal · 3rd Typical Edition (USCCB)'
        : 'Misal Romano para México (3.ª Edición Típica · CEM)'
      : sectionTab === 'prefacios'
        ? isEn
          ? 'Proper & Common Prefaces throughout the Liturgical Year'
          : 'Prefacios propios y comunes del Año Litúrgico'
        : sectionTab === 'bendiciones'
          ? isEn
            ? 'Official Solemn Blessings at the End of Mass'
            : 'Bendiciones solemnes oficiales al concluir la Misa'
          : displayLanguage === 'en'
            ? prayer.usage.en
            : displayLanguage === 'la'
              ? prayer.usage.la
              : prayer.usage.es;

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
              { id: 'ordo', es: 'Ordinario Completo', en: 'Order of Mass' },
              { id: 'plegarias', es: 'Plegarias Eucarísticas', en: 'Eucharistic Prayers' },
              { id: 'prefacios', es: 'Prefacios', en: 'Prefaces' },
              { id: 'bendiciones', es: 'Bendiciones Solemnes', en: 'Solemn Blessings' },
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

        {/* Sub-selector elegante de las 10 Plegarias del Misal + toggle discreto Latín */}
        {sectionTab === 'plegarias' && (
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 pt-0.5 text-sm">
            {CANON_SELECTOR_LIST.map((item) => {
              const active = selectedCanon === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelectedCanon(item.key)}
                  title={isEn ? item.tooltipEn : item.tooltipEs}
                  className={`px-1.5 py-0.5 text-sm font-serif italic transition cursor-pointer ${
                    active
                      ? isVigiliaMode
                        ? 'text-[#F5DFAA] font-bold underline decoration-[#E8C36A] underline-offset-4'
                        : 'text-[#9E1B1B] font-bold underline decoration-[#9E1B1B] underline-offset-4'
                      : isVigiliaMode
                        ? 'text-[#C8B99B] hover:text-[#FFF7E2]'
                        : 'text-[#9E1B1B]/70 hover:text-[#9E1B1B]'
                  }`}
                >
                  {item.roman}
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
        archTitle={archTitle}
        archSubtitle={archSubtitle}
        animKey={`ordinario-${sectionTab}-${selectedCanon}-${displayLanguage}`}
      >
        {sectionTab === 'ordo' && (
          <OrdinarioCompletoTab
            lang={isEn ? 'en' : 'es'}
            vigilia={isVigiliaMode}
            onJumpToTab={handleJumpToTab}
          />
        )}

        {sectionTab === 'prefacios' && (
          <OrdinarioPrefaciosTab lang={isEn ? 'en' : 'es'} vigilia={isVigiliaMode} />
        )}

        {sectionTab === 'bendiciones' && (
          <OrdinarioBendicionesTab lang={isEn ? 'en' : 'es'} vigilia={isVigiliaMode} />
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
            <EucharisticPrayerRenderer
              canon={selectedCanon}
              lang={displayLanguage}
              vigilia={isVigiliaMode}
            />
          </div>
        )}
      </IlluminatedMissalFrame>
    </div>
  );
};
