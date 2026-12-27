import React, { useState } from 'react';
import { 
  Scroll, 
  Printer, 
  Columns, 
  FileText, 
  Globe2, 
  Check 
} from 'lucide-react';
import { ORDINARIO_DB } from '../../data/liturgyData';
import { ArabesqueDivider } from '../sacred/SacredOrnaments';

interface OrdinarioViewProps {
  onOpenImpresor: () => void;
}

export const OrdinarioView: React.FC<OrdinarioViewProps> = ({ onOpenImpresor }) => {
  const [displayLanguage, setDisplayLanguage] = useState<'es' | 'la' | 'both'>('both');
  const [selectedCanon, setSelectedCanon] = useState<'canon1' | 'canon2' | 'canon3' | 'canon4'>('canon2');

  const canonNames = {
    canon1: 'Canon Romano (Plegaria I)',
    canon2: 'Plegaria Eucarística II',
    canon3: 'Plegaria Eucarística III',
    canon4: 'Plegaria Eucarística IV',
  };

  return (
    <div className="space-y-8 font-serif">
      {/* Top Banner — Lux Nova */}
      <div className="lux-pointed-arch lux-cathedral-pattern rounded-2xl p-6 sm:p-8 text-[#FFF8E6] flex flex-col md:flex-row md:items-end justify-between gap-5 no-print" style={{ background: 'linear-gradient(155deg, #160E1F 0%, #31172D 50%, #14121C 100%)' }}>
        <div>
          <span className="uppercase font-cinzel text-[10px] tracking-[0.28em] text-[#E8C36A] font-bold block mb-1.5">
            Missale Romanum · Editio Typica Tertia
          </span>
          <h1 className="font-cinzel-decorative text-2xl sm:text-4xl font-bold leading-tight text-[#FFF9EA]">
            Ordinario de la Santa Misa
          </h1>
          <p className="text-xs sm:text-sm text-[#E7D7B7] font-sans mt-1.5">
            Texto canónico oficial en Español y Latín con las cuatro Plegarias Eucarísticas.
          </p>
        </div>

        {/* Controls: Language and Real Print */}
        <div className="flex flex-wrap items-center gap-2 font-sans">
          <div className="flex items-center bg-black/45 p-1 rounded-lg border border-[#E8C36A]/40 text-xs">
            <button
              onClick={() => setDisplayLanguage('es')}
              className={`px-2.5 py-1 rounded-md font-semibold transition cursor-pointer ${
                displayLanguage === 'es' ? 'bg-[#E8C36A] text-[#1A130D] font-extrabold' : 'text-[#EBD8B0] hover:text-white'
              }`}
            >
              Español
            </button>
            <button
              onClick={() => setDisplayLanguage('both')}
              className={`px-2.5 py-1 rounded-md font-semibold transition cursor-pointer ${
                displayLanguage === 'both' ? 'bg-[#E8C36A] text-[#1A130D] font-extrabold' : 'text-[#EBD8B0] hover:text-white'
              }`}
            >
              Bilingüe
            </button>
            <button
              onClick={() => setDisplayLanguage('la')}
              className={`px-2.5 py-1 rounded-md font-semibold transition cursor-pointer ${
                displayLanguage === 'la' ? 'bg-[#E8C36A] text-[#1A130D] font-extrabold' : 'text-[#EBD8B0] hover:text-white'
              }`}
            >
              Latín
            </button>
          </div>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-extrabold bg-[#8F1624] hover:bg-[#73101C] text-[#FFF8E6] border border-[#E8C36A]/50 transition shadow-md cursor-pointer"
          >
            <Printer size={13} />
            <span>Imprimir Ordinario</span>
          </button>
        </div>
      </div>

      {/* Canon Eucharistic Quick Switcher */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 font-sans">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#800020] mr-1 hidden sm:inline">
          Plegaria Eucarística:
        </span>
        {(['canon1', 'canon2', 'canon3', 'canon4'] as const).map((c) => (
          <button
            key={c}
            onClick={() => setSelectedCanon(c)}
            className={`px-3 py-1.5 rounded-sm text-xs font-medium border whitespace-nowrap transition ${
              selectedCanon === c
                ? 'bg-[#2D2926] text-[#F9F7F2] border-[#2D2926] font-bold'
                : 'bg-[#F0EDE6] text-[#444] border-[#D9D1C3] hover:bg-[#EAE5DC]'
            }`}
          >
            {canonNames[c]}
          </button>
        ))}
      </div>

      {/* Missal Canvas Sheet */}
      <div className="lux-codex-card rounded-2xl p-5 sm:p-10 md:p-12 space-y-12 max-w-4xl mx-auto text-[#2D2926] text-lg leading-relaxed">
        
        {/* I. RITUS INITIALES */}
        <section className="space-y-6">
          <div className="space-y-1">
            <ArabesqueDivider label="I. Ritus Initiales · Ritos Iniciales" />
            <div className="text-right">
              <span className="rubric text-xs font-sans uppercase tracking-widest font-semibold">Stantes / De pie</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {(displayLanguage === 'es' || displayLanguage === 'both') && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="h-[1px] w-4 bg-[#D9D1C3]"></span>
                  <span className="font-sans text-[10px] font-bold text-[#2D2926] uppercase tracking-[0.2em]">
                    Texto en Español
                  </span>
                </div>
                <div className="rubric text-sm">El sacerdote dice:</div>
                <p className="priest-voice">
                  <strong className="text-[#800020]">✠</strong> En el nombre del Padre, y del Hijo, y del Espíritu Santo.
                </p>
                <p className="assembly-response pl-4"><span className="rubric font-sans">R.</span> Amén.</p>
                
                <p className="priest-voice pt-2">
                  La gracia de nuestro Señor Jesucristo, el amor del Padre y la comunión del Espíritu Santo estén con todos ustedes.
                </p>
                <p className="assembly-response pl-4"><span className="rubric font-sans">R.</span> Y con tu espíritu.</p>
              </div>
            )}

            {(displayLanguage === 'la' || displayLanguage === 'both') && (
              <div className={`space-y-4 ${displayLanguage === 'both' ? 'border-t md:border-t-0 md:border-l border-[#D9D1C3] md:pl-8' : ''}`}>
                <div className="flex items-center gap-2">
                  <span className="h-[1px] w-4 bg-[#800020]"></span>
                  <span className="font-sans text-[10px] font-bold text-[#800020] uppercase tracking-[0.2em]">
                    Textus Latinus
                  </span>
                </div>
                <div className="rubric text-sm">Sacerdos dicit:</div>
                <p className="priest-voice italic">
                  <strong className="text-[#800020]">✠</strong> In nómine Patris, et Fílii, et Spíritus Sancti.
                </p>
                <p className="assembly-response pl-4"><span className="rubric font-sans">R.</span> Amen.</p>
                
                <p className="priest-voice italic pt-2">
                  Grátia Dómini nostri Iesu Christi, et cáritas Dei, et communicátio Sancti Spíritus sit cum ómnibus vobis.
                </p>
                <p className="assembly-response pl-4"><span className="rubric font-sans">R.</span> Et cum spíritu tuo.</p>
              </div>
            )}
          </div>
        </section>

        {/* II. PREX EUCHARISTICA */}
        <section className="space-y-6 pt-6 border-t border-[#D9D1C3]">
          <div className="border-b border-[#D9D1C3] pb-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#800020]"></span>
              <h2 className="uppercase font-sans text-[11px] tracking-[0.2em] font-bold text-[#800020]">
                II. {canonNames[selectedCanon]}
              </h2>
            </div>
            <span className="rubric text-xs font-sans uppercase tracking-widest font-semibold">Consagración</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {(displayLanguage === 'es' || displayLanguage === 'both') && (
              <div className="space-y-4">
                <div className="bg-[#F5F2EB] p-6 rounded-sm border border-[#D9D1C3] space-y-3">
                  <span className="font-sans text-[10px] font-bold text-[#800020] uppercase tracking-[0.2em] block">
                    Consagración del Pan
                  </span>
                  <p className="text-lg font-cinzel font-bold text-[#800020] leading-snug">
                    TOMEN Y COMAN TODOS DE ÉL, PORQUE ESTO ES MI CUERPO, QUE SERÁ ENTREGADO POR USTEDES.
                  </p>
                </div>

                <div className="bg-[#F5F2EB] p-6 rounded-sm border border-[#D9D1C3] space-y-3">
                  <span className="font-sans text-[10px] font-bold text-[#800020] uppercase tracking-[0.2em] block">
                    Consagración del Cáliz
                  </span>
                  <p className="text-lg font-cinzel font-bold text-[#800020] leading-snug">
                    TOMEN Y BEBAN TODOS DE ÉL, PORQUE ÉSTE ES EL CÁLIZ DE MI SANGRE, SANGRE DE LA ALIANZA NUEVA Y ETERNA, QUE SERÁ DERRAMADA POR USTEDES Y POR MUCHOS PARA EL PERDÓN DE LOS PECADOS. HAGAN ESTO EN CONMEMORACIÓN MÍA.
                  </p>
                </div>
              </div>
            )}

            {(displayLanguage === 'la' || displayLanguage === 'both') && (
              <div className={`space-y-4 ${displayLanguage === 'both' ? 'border-t md:border-t-0 md:border-l border-[#D9D1C3] md:pl-8' : ''}`}>
                <div className="bg-[#F5F2EB] p-6 rounded-sm border border-[#800020]/40 space-y-3">
                  <span className="font-sans text-[10px] font-bold text-[#800020] uppercase tracking-[0.2em] block">
                    Consecratio Panis
                  </span>
                  <p className="text-lg font-cinzel font-bold text-[#800020] leading-snug italic">
                    ACCÍPITE ET MANDUCÁTE EX HOC OMNES: HOC EST ENIM CORPUS MEUM, QUOD PRO VOBIS TRADÉTUR.
                  </p>
                </div>

                <div className="bg-[#F5F2EB] p-6 rounded-sm border border-[#800020]/40 space-y-3">
                  <span className="font-sans text-[10px] font-bold text-[#800020] uppercase tracking-[0.2em] block">
                    Consecratio Calicis
                  </span>
                  <p className="text-lg font-cinzel font-bold text-[#800020] leading-snug italic">
                    ACCÍPITE ET BÍBITE EX EO OMNES: HIC EST ENIM CALIX SÁNGUINIS MEI NOVI ET AETÉRNI TESTAMÉNTI, QUI PRO VOBIS ET PRO MULTIS EFFUNDÉTUR IN REMISSIÓNEM PECCATÓRUM. HOC FÁCITE IN MEAM COMMEMORATIÓNEM.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
};
