import React, { useState, useEffect } from 'react';
import { Printer } from 'lucide-react';
import { ArabesqueDivider } from '../sacred/SacredOrnaments';
import { IlluminatedMissalFrame } from '../sacred/IlluminatedMissalFrame';
import { EucharisticPrayerRenderer } from '../sacred/EucharisticPrayerRenderer';
import { PLEGARIA_EUCARISTICA_DATA, CanonKey } from '../../data/plegariasEucaristicas';
import { OrdinarioFormulasSecretasTab, OrdinarioPrefaciosTab } from './OrdinarioFormulasTab';

interface OrdinarioViewProps {
  onOpenImpresor: () => void;
  defaultLang?: 'es' | 'en';
}

export const OrdinarioView: React.FC<OrdinarioViewProps> = ({ defaultLang = 'es' }) => {
  const [displayLanguage, setDisplayLanguage] = useState<'es' | 'en' | 'es-en' | 'la'>(
    defaultLang === 'en' ? 'en' : 'es'
  );
  const [selectedCanon, setSelectedCanon] = useState<CanonKey>('canon1');
  const [sectionTab, setSectionTab] = useState<'plegarias' | 'formulas' | 'prefacios'>('plegarias');

  useEffect(() => {
    setDisplayLanguage(defaultLang === 'en' ? 'en' : 'es');
  }, [defaultLang]);

  const prayer = PLEGARIA_EUCARISTICA_DATA[selectedCanon];

  return (
    <div className="space-y-6 font-serif">
      {/* Portada Lux Nova */}
      <div
        className="lux-pointed-arch lux-cathedral-pattern rounded-2xl p-6 sm:p-8 text-[#FFF8E6] flex flex-col md:flex-row md:items-end justify-between gap-5 no-print"
        style={{ background: 'linear-gradient(155deg, #160E1F 0%, #31172D 50%, #14121C 100%)' }}
      >
        <div>
          <span className="uppercase font-cinzel text-[10px] tracking-[0.28em] text-[#E8C36A] font-bold block mb-1.5">
            Missale Romanum · CEM México · USCCB · Editio Typica Tertia
          </span>
          <h1 className="font-cinzel-decorative text-2xl sm:text-4xl font-bold leading-tight text-[#FFF9EA]">
            {displayLanguage === 'en' ? 'Order of Mass & Canons' : 'Ordinario y Plegarias'}
          </h1>
          <p className="text-xs sm:text-sm text-[#E7D7B7] font-sans mt-1.5">
            {displayLanguage === 'en'
              ? 'All 4 Eucharistic Prayers, Priest’s Quiet Prayers, Alternative Formulas (“Or:”), Sprinkling Rite, and Prefaces.'
              : 'Las 4 Plegarias Eucarísticas, Oraciones Secretas, Fórmulas «O bien:», Aspersión Dominical y Catálogo de Prefacios.'}
          </p>
        </div>

        {/* Selector de idioma + Impresión */}
        <div className="flex flex-wrap items-center gap-2 font-sans">
          <div className="flex items-center bg-black/45 p-1 rounded-lg border border-[#E8C36A]/40 text-xs">
            {(
              [
                { id: 'es', label: 'Español' },
                { id: 'en', label: 'English' },
                { id: 'es-en', label: 'ES / EN' },
                { id: 'la', label: 'Latín' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDisplayLanguage(opt.id)}
                className={`px-2.5 py-1 rounded-md font-semibold transition cursor-pointer ${
                  displayLanguage === opt.id
                    ? 'bg-[#E8C36A] text-[#1A130D] font-extrabold'
                    : 'text-[#EBD8B0] hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-extrabold bg-[#8F1624] hover:bg-[#73101C] text-[#FFF8E6] border border-[#E8C36A]/50 transition shadow-md cursor-pointer"
          >
            <Printer size={13} />
            <span>{displayLanguage === 'en' ? 'Print' : 'Imprimir'}</span>
          </button>
        </div>
      </div>

      {/* Selector de Sección del Ordinario */}
      <div className="flex flex-wrap items-center gap-2 no-print font-sans">
        {(
          [
            { id: 'plegarias', es: 'Plegarias Eucarísticas (I–IV)', en: 'Eucharistic Prayers (I–IV)' },
            { id: 'formulas', es: 'Oraciones Secretas · O bien · Aspersión', en: 'Quiet Prayers · Alternatives · Sprinkling' },
            { id: 'prefacios', es: 'Catálogo de Prefacios', en: 'Prefaces Catalog' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSectionTab(tab.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider border transition cursor-pointer ${
              sectionTab === tab.id
                ? 'bg-[#9E1B1B] text-[#FAF8F5] border-[#9E1B1B] shadow-xs'
                : 'bg-[#FAF8F5] text-[#9E1B1B] border-[#9E1B1B]/35 hover:bg-[#9E1B1B]/10'
            }`}
          >
            {displayLanguage === 'en' ? tab.en : tab.es}
          </button>
        ))}
      </div>

      {/* Selector de Plegaria Eucarística */}
      {sectionTab === 'plegarias' && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-print">
          {(['canon1', 'canon2', 'canon3', 'canon4'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setSelectedCanon(c)}
              className={`btn-missal px-3.5 py-1.5 rounded-sm text-xs whitespace-nowrap ${
                selectedCanon === c ? 'btn-missal-active' : ''
              }`}
            >
              {displayLanguage === 'en'
                ? PLEGARIA_EUCARISTICA_DATA[c].shortLabel.en
                : displayLanguage === 'la'
                  ? PLEGARIA_EUCARISTICA_DATA[c].shortLabel.la
                  : PLEGARIA_EUCARISTICA_DATA[c].shortLabel.es}
            </button>
          ))}
        </div>
      )}

      {/* Hoja del Ordinario */}
      <IlluminatedMissalFrame
        showArch={true}
        archTitle={
          sectionTab === 'formulas'
            ? displayLanguage === 'en'
              ? 'Quiet Prayers & Alternative Formulas'
              : 'Oraciones Secretas y Fórmulas «O bien:»'
            : sectionTab === 'prefacios'
              ? displayLanguage === 'en'
                ? 'Roman Missal Prefaces'
                : 'Catálogo de Prefacios'
              : displayLanguage === 'en'
                ? prayer.title.en
                : displayLanguage === 'la'
                  ? prayer.title.la
                  : prayer.title.es
        }
        archSubtitle={
          sectionTab === 'formulas'
            ? displayLanguage === 'en'
              ? 'Roman Missal · Greetings, Sprinkling, Penitential Forms, Altar Prayers & Dismissals'
              : 'Misal Romano · Saludos, Aspersión, 3 Formas Penitenciales, Oraciones Secretas y Despedidas'
            : sectionTab === 'prefacios'
              ? 'Missale Romanum · CEM México · USCCB'
              : displayLanguage === 'en'
                ? prayer.usage.en
                : displayLanguage === 'la'
                  ? prayer.usage.la
                  : prayer.usage.es
        }
        animKey={`ordinario-${sectionTab}-${selectedCanon}-${displayLanguage}`}
      >
        {sectionTab === 'formulas' ? (
          <OrdinarioFormulasSecretasTab lang={displayLanguage === 'en' ? 'en' : 'es'} />
        ) : sectionTab === 'prefacios' ? (
          <OrdinarioPrefaciosTab lang={displayLanguage === 'en' ? 'en' : 'es'} />
        ) : (
        <section className="space-y-6">
          <ArabesqueDivider
            label={
              displayLanguage === 'en'
                ? prayer.shortLabel.en
                : displayLanguage === 'la'
                  ? prayer.shortLabel.la
                  : prayer.shortLabel.es
            }
          />

          {displayLanguage === 'es-en' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
                  Español · Misal Romano (CEM)
                </span>
                <EucharisticPrayerRenderer canon={selectedCanon} lang="es" />
              </div>
              <div className="space-y-3 border-t md:border-t-0 md:border-l border-[#E0D8CC] pt-6 md:pt-0 md:pl-8">
                <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
                  English · Roman Missal (USCCB)
                </span>
                <EucharisticPrayerRenderer canon={selectedCanon} lang="en" />
              </div>
            </div>
          ) : (
            <EucharisticPrayerRenderer canon={selectedCanon} lang={displayLanguage} />
          )}
        </section>
        )}
      </IlluminatedMissalFrame>
    </div>
  );
};
