import React, { useState, useEffect } from 'react';
import { Printer } from 'lucide-react';
import { ArabesqueDivider, MissalDivider } from '../sacred/SacredOrnaments';
import { IlluminatedMissalFrame } from '../sacred/IlluminatedMissalFrame';
import { PLEGARIA_EUCARISTICA_DATA, CanonKey } from '../../data/plegariasEucaristicas';

interface OrdinarioViewProps {
  onOpenImpresor: () => void;
  defaultLang?: 'es' | 'en';
}

export const OrdinarioView: React.FC<OrdinarioViewProps> = ({ defaultLang = 'es' }) => {
  const [displayLanguage, setDisplayLanguage] = useState<'es' | 'en' | 'es-en' | 'la'>(
    defaultLang === 'en' ? 'en' : 'es'
  );
  const [selectedCanon, setSelectedCanon] = useState<CanonKey>('canon2');

  useEffect(() => {
    setDisplayLanguage(defaultLang === 'en' ? 'en' : 'es');
  }, [defaultLang]);

  const prayer = PLEGARIA_EUCARISTICA_DATA[selectedCanon];

  const renderPrayerText = (lang: 'es' | 'en' | 'la') => (
    <div className="space-y-7">
      <div className="space-y-1">
        <p className="missal-small-caps text-base sm:text-lg font-semibold text-[#9E1B1B]">
          {prayer.title[lang]}
        </p>
        <p className="rubric text-[14.5px]">{prayer.usage[lang]}</p>
      </div>

      {prayer.sections.map((sec, idx) => (
        <div key={idx} className="space-y-2.5">
          <MissalDivider symbol={sec.isConsecration ? '✠' : '❖'} label={sec.subtitle[lang]} />
          {sec.rubric && <p className="rubric text-[14.5px]">{sec.rubric[lang]}</p>}
          <div
            className={`whitespace-pre-line font-serif leading-[1.72] ${
              sec.isConsecration
                ? 'pl-3.5 border-l-2 border-[#9E1B1B] text-[18px] text-[#1A1A1A]'
                : 'text-[18px] text-[#1A1A1A]'
            } ${lang === 'la' ? 'italic' : ''}`}
          >
            {sec.text[lang]}
          </div>
        </div>
      ))}
    </div>
  );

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
            Ordinario de la Santa Misa
          </h1>
          <p className="text-xs sm:text-sm text-[#E7D7B7] font-sans mt-1.5">
            Las cuatro Plegarias Eucarísticas íntegras en Español, Inglés (USCCB) y Latín.
          </p>
        </div>

        {/* Selector de idioma + Impresión real */}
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
            <span>Imprimir</span>
          </button>
        </div>
      </div>

      {/* Selector de Plegaria Eucarística */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-print">
        <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] mr-1 hidden sm:inline">
          Plegaria Eucarística:
        </span>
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
              ? PLEGARIA_EUCARISTICA_DATA[c].title.en
              : PLEGARIA_EUCARISTICA_DATA[c].title.es}
          </button>
        ))}
      </div>

      {/* Hoja del Ordinario con Cenefas Iluminadas */}
      <IlluminatedMissalFrame
        showArch={true}
        archTitle={displayLanguage === 'en' ? 'Order of Mass' : 'Ordo Missæ · Ordinario'}
        archSubtitle={
          displayLanguage === 'en'
            ? prayer.title.en
            : displayLanguage === 'la'
              ? prayer.title.la
              : prayer.title.es
        }
        animKey={`ordinario-${selectedCanon}-${displayLanguage}`}
      >
        {/* I. RITOS INICIALES */}
        <section className="space-y-5">
          <ArabesqueDivider
            label={
              displayLanguage === 'en'
                ? 'I. Introductory Rites'
                : displayLanguage === 'la'
                  ? 'I. Ritus Initiales'
                  : 'I. Ritos Iniciales'
            }
          />

          {displayLanguage === 'es-en' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2.5">
                <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">Español (CEM)</span>
                <p className="priest-voice">
                  <strong className="text-[#9E1B1B]">✠</strong> En el nombre del Padre, y del Hijo, y del Espíritu Santo.
                </p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
                <p className="priest-voice pt-1">
                  La gracia de nuestro Señor Jesucristo, el amor del Padre y la comunión del Espíritu Santo estén con todos ustedes.
                </p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Y con tu espíritu.</p>
              </div>
              <div className="space-y-2.5 border-t md:border-t-0 md:border-l border-[#E0D8CC] pt-4 md:pt-0 md:pl-8">
                <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">English (USCCB)</span>
                <p className="priest-voice">
                  <strong className="text-[#9E1B1B]">✠</strong> In the name of the Father, and of the Son, and of the Holy Spirit.
                </p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
                <p className="priest-voice pt-1">
                  The grace of our Lord Jesus Christ, and the love of God, and the communion of the Holy Spirit be with you all.
                </p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>And with your spirit.</p>
              </div>
            </div>
          ) : displayLanguage === 'en' ? (
            <div className="space-y-2.5">
              <p className="priest-voice">
                <strong className="text-[#9E1B1B]">✠</strong> In the name of the Father, and of the Son, and of the Holy Spirit.
              </p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
              <p className="priest-voice pt-1">
                The grace of our Lord Jesus Christ, and the love of God, and the communion of the Holy Spirit be with you all.
              </p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>And with your spirit.</p>
            </div>
          ) : displayLanguage === 'la' ? (
            <div className="space-y-2.5 italic">
              <p className="priest-voice">
                <strong className="text-[#9E1B1B] not-italic">✠</strong> In nómine Patris, et Fílii, et Spíritus Sancti.
              </p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
              <p className="priest-voice pt-1">
                Grátia Dómini nostri Iesu Christi, et cáritas Dei, et communicátio Sancti Spíritus sit cum ómnibus vobis.
              </p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Et cum spíritu tuo.</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              <p className="priest-voice">
                <strong className="text-[#9E1B1B]">✠</strong> En el nombre del Padre, y del Hijo, y del Espíritu Santo.
              </p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amén.</p>
              <p className="priest-voice pt-1">
                La gracia de nuestro Señor Jesucristo, el amor del Padre y la comunión del Espíritu Santo estén con todos ustedes.
              </p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Y con tu espíritu.</p>
            </div>
          )}
        </section>

        {/* II. PLEGARIA EUCARÍSTICA COMPLETA (I, II, III o IV) */}
        <section className="space-y-6 pt-2">
          <ArabesqueDivider
            label={
              displayLanguage === 'en'
                ? 'II. Eucharistic Prayer'
                : displayLanguage === 'la'
                  ? 'II. Prex Eucharistica'
                  : 'II. Plegaria Eucarística'
            }
          />

          {displayLanguage === 'es-en' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>{renderPrayerText('es')}</div>
              <div className="border-t md:border-t-0 md:border-l border-[#E0D8CC] pt-6 md:pt-0 md:pl-8">
                {renderPrayerText('en')}
              </div>
            </div>
          ) : (
            renderPrayerText(displayLanguage)
          )}
        </section>
      </IlluminatedMissalFrame>
    </div>
  );
};
