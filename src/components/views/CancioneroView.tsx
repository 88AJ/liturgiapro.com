import React, { useState, useMemo } from 'react';
import { Music, Search, Play, Minus, Plus, RotateCcw } from 'lucide-react';
import { CANTICOS_LIST } from '../../data/liturgyData';
import { Cantico } from '../../types/liturgia';
import { IlluminatedMissalFrame } from '../sacred/IlluminatedMissalFrame';
import { MissalDivider } from '../sacred/SacredOrnaments';

interface CancioneroViewProps {
  onOpenImpresor: () => void;
  lang?: 'es' | 'en';
  isVigiliaMode?: boolean;
}

const CHROMATIC_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT_TO_SHARP: Record<string, string> = {
  Db: 'C#',
  Eb: 'D#',
  Gb: 'F#',
  Ab: 'G#',
  Bb: 'A#',
};

function transposeNote(root: string, semitones: number): string {
  const normalized = FLAT_TO_SHARP[root] || root;
  const idx = CHROMATIC_SHARP.indexOf(normalized);
  if (idx === -1) return root;
  const target = (idx + semitones + 120) % 12;
  return CHROMATIC_SHARP[target];
}

function transposeChordText(text: string, semitones: number): string {
  if (!text || semitones === 0) return text;
  return text.replace(/\(([A-G][#b]?)([^)]*)\)/g, (_, root, suffix) => {
    return `(${transposeNote(root, semitones)}${suffix})`;
  });
}

function transposeProgression(prog: string, semitones: number): string {
  if (!prog || semitones === 0) return prog;
  return prog.replace(/\b([A-G][#b]?)(m|maj7|dim|aug|sus\d?|add\d?|\d)?\b/g, (_, root, suffix = '') => {
    return `${transposeNote(root, semitones)}${suffix}`;
  });
}

export const CancioneroView: React.FC<CancioneroViewProps> = ({
  lang = 'es',
  isVigiliaMode = false,
}) => {
  const isEn = lang === 'en';
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMomento, setSelectedMomento] = useState<string>('todos');
  const [selectedCanto, setSelectedCanto] = useState<Cantico | null>(CANTICOS_LIST[0] || null);
  const [transposeSemi, setTransposeSemi] = useState<number>(0);

  const momentosList = [
    { id: 'todos', label: isEn ? 'All' : 'Todos' },
    { id: 'Entrada', label: isEn ? 'Entrance' : 'Entrada' },
    { id: 'Kyrie', label: 'Kyrie' },
    { id: 'Gloria', label: 'Gloria' },
    { id: 'Ofertorio', label: isEn ? 'Offertory' : 'Ofertorio' },
    { id: 'Santo', label: isEn ? 'Holy' : 'Santo' },
    { id: 'Cordero', label: isEn ? 'Lamb of God' : 'Cordero' },
    { id: 'Comunión', label: isEn ? 'Communion' : 'Comunión' },
    { id: 'Salida', label: isEn ? 'Recessional' : 'Salida' },
    { id: 'Mariano', label: isEn ? 'Marian' : 'Mariano' },
  ];

  const filteredCantos = useMemo(() => {
    const q = searchTerm.toLowerCase().trim();
    return CANTICOS_LIST.filter((c) => {
      const matchSearch =
        !q ||
        c.titulo.toLowerCase().includes(q) ||
        c.letra.toLowerCase().includes(q) ||
        (c.autor && c.autor.toLowerCase().includes(q));
      const matchMomento = selectedMomento === 'todos' || c.momento === selectedMomento;
      return matchSearch && matchMomento;
    });
  }, [searchTerm, selectedMomento]);

  const handleSelectCanto = (c: Cantico) => {
    setSelectedCanto(c);
    setTransposeSemi(0);
  };

  return (
    <div className="space-y-6 font-serif">
      {/* Cabecera Editorial Abierta — Mismo estándar limpio que Misa, Ordinario y Ritos */}
      <header className="max-w-4xl mx-auto px-1 sm:px-2 space-y-3 no-print">
        <nav
          aria-label={isEn ? 'Chant moments' : 'Momentos litúrgicos del cantoral'}
          className={`flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 gap-y-1 border-b pb-1 ${
            isVigiliaMode ? 'border-[#E8C36A]/25' : 'border-[#E0D8CC]/80'
          }`}
        >
          {momentosList.map((m) => {
            const active = selectedMomento === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMomento(m.id)}
                className={`px-2.5 py-1 text-[14px] sm:text-[15px] font-serif missal-small-caps transition cursor-pointer border-b-2 ${
                  active
                    ? isVigiliaMode
                      ? 'border-[#E8C36A] text-[#F5DFAA] font-bold'
                      : 'border-[#9E1B1B] text-[#9E1B1B] font-bold'
                    : isVigiliaMode
                      ? 'border-transparent text-[#C8B99B] hover:text-[#FFF7E2] hover:border-[#E8C36A]/50'
                      : 'border-transparent text-[#4A4138] hover:text-[#9E1B1B] hover:border-[#B89758]/60'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </nav>

        {/* Buscador discreto */}
        <div className="relative max-w-md mx-auto font-sans">
          <Search size={14} className="absolute left-3 top-2.5 text-[#887964]" />
          <input
            type="text"
            placeholder={isEn ? 'Search chant by title, lyrics or author...' : 'Buscar canto por título, letra o autor...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent border-b border-[#D4C2A0] pl-9 pr-3 py-1.5 text-sm font-serif text-[#1A1A1A] focus:outline-none focus:border-[#9E1B1B]"
          />
        </div>
      </header>

      {/* Códice Musical del Cantoral (sin cajas oscuras ni cajitas anidadas) */}
      <IlluminatedMissalFrame
        color="Blanco"
        showArch={true}
        archTitle={selectedCanto ? selectedCanto.titulo : isEn ? 'Liturgical Hymnal' : 'Cantoral Litúrgico'}
        archSubtitle={
          selectedCanto
            ? `${selectedCanto.momento} · ${selectedCanto.tiempo}${selectedCanto.autor ? ` · ${selectedCanto.autor}` : ''}`
            : isEn
              ? 'Choir Repertoire & Chords'
              : 'Repertorio Coral y Acordes'
        }
        animKey={`canto-${selectedCanto?.id || 'none'}`}
        className="max-w-4xl"
      >
        <div className="space-y-8">
          {/* Hoja del Canto Seleccionado */}
          {selectedCanto ? (
            <section className="space-y-5">
              {/* Barra discreta de transporte tonal y audio */}
              <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E0D8CC] font-sans text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  {selectedCanto.acordes && (
                    <span className="inline-flex items-center gap-1.5 font-serif text-sm text-[#4A4138]">
                      <Music size={13} className="text-[#9E1B1B]" />
                      <span className="font-mono font-semibold text-[#1A1A1A]">
                        {transposeProgression(selectedCanto.acordes, transposeSemi)}
                      </span>
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-1 border border-[#D4C2A0] rounded px-1.5 py-0.5">
                    <button
                      type="button"
                      onClick={() => setTransposeSemi((s) => s - 1)}
                      title={isEn ? 'Lower half step' : 'Bajar medio tono'}
                      className="p-1 hover:text-[#9E1B1B] cursor-pointer"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="font-mono font-bold text-[#9E1B1B] px-1 min-w-[50px] text-center">
                      {transposeSemi === 0 ? (isEn ? 'Orig.' : 'Original') : `${transposeSemi > 0 ? '+' : ''}${transposeSemi} st`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setTransposeSemi((s) => s + 1)}
                      title={isEn ? 'Raise half step' : 'Subir medio tono'}
                      className="p-1 hover:text-[#9E1B1B] cursor-pointer"
                    >
                      <Plus size={12} />
                    </button>
                    {transposeSemi !== 0 && (
                      <button
                        type="button"
                        onClick={() => setTransposeSemi(0)}
                        title={isEn ? 'Reset key' : 'Restablecer tono'}
                        className="p-1 text-[#666] hover:text-[#9E1B1B] cursor-pointer"
                      >
                        <RotateCcw size={12} />
                      </button>
                    )}
                  </div>

                  {selectedCanto.youtubeQuery && (
                    <a
                      href={`https://www.youtube.com/results?search_query=${encodeURIComponent(selectedCanto.youtubeQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-missal px-3 py-1 rounded text-xs"
                    >
                      <Play size={11} />
                      <span>YouTube</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Letra abierta sobre el pergamino */}
              <div className="whitespace-pre-wrap font-serif text-[19px] leading-[1.9] text-[#1A1A1A] pl-1">
                {transposeChordText(selectedCanto.letra, transposeSemi)}
              </div>
            </section>
          ) : (
            <p className="rubric text-center py-6">
              {isEn ? 'Select a chant from the index below.' : 'Selecciona un canto del índice inferior.'}
            </p>
          )}

          {/* Índice de Cantos (lista abierta sin cajas grises) */}
          <section className="no-print space-y-3">
            <MissalDivider
              symbol="❖"
              label={isEn ? `Repertoire Index (${filteredCantos.length})` : `Índice del Cantoral (${filteredCantos.length})`}
              vigilia={isVigiliaMode}
            />

            {filteredCantos.length === 0 ? (
              <p className="rubric text-center py-4">
                {isEn ? 'No chants found for this filter.' : 'No se encontraron cantos para este filtro.'}
              </p>
            ) : (
              <div className="divide-y divide-[#E0D8CC] max-h-[380px] overflow-y-auto pr-1">
                {filteredCantos.map((c) => {
                  const isSelected = selectedCanto?.id === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleSelectCanto(c)}
                      className={`w-full text-left py-2.5 px-2 flex items-baseline justify-between gap-3 transition cursor-pointer ${
                        isSelected
                          ? 'border-l-2 border-[#9E1B1B] pl-3'
                          : 'hover:pl-3'
                      }`}
                    >
                      <div className="min-w-0">
                        <span
                          className={`font-serif text-[17.5px] ${
                            isSelected ? 'font-bold text-[#9E1B1B]' : 'font-semibold text-[#1A1A1A]'
                          }`}
                        >
                          {c.titulo}
                        </span>
                        <span className="rubric text-xs ml-2">
                          {c.momento}
                          {c.autor ? ` · ${c.autor}` : ''}
                        </span>
                      </div>
                      {c.tonalidad && (
                        <span className="font-mono text-xs text-[#8A6D3B] shrink-0">
                          {c.tonalidad}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </IlluminatedMissalFrame>
    </div>
  );
};
