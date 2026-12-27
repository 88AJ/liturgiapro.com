import React, { useState, useMemo } from 'react';
import { Music, Search, Play, Printer, Minus, Plus, RotateCcw } from 'lucide-react';
import { CANTICOS_LIST } from '../../data/liturgyData';
import { Cantico, SchemaCantosMisa } from '../../types/liturgia';

interface CancioneroViewProps {
  onOpenImpresor: () => void;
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
  // Transpone acordes entre paréntesis como (D), (Em), (A7), (Bb), (F#m7)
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

export const CancioneroView: React.FC<CancioneroViewProps> = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMomento, setSelectedMomento] = useState<string>('todos');
  const [selectedCanto, setSelectedCanto] = useState<Cantico | null>(CANTICOS_LIST[0] || null);
  const [transposeSemi, setTransposeSemi] = useState<number>(0);

  const [esquemaMisa, setEsquemaMisa] = useState<SchemaCantosMisa>({
    entrada: 'Vienen con alegría, Señor',
    gloria: 'Gloria a Dios en el Cielo (Palazón)',
    ofertorio: 'Te Ofrecemos, Padre Nuestro',
    santo: 'Santo (Gen Rosso / Mejía)',
    cordero: 'Cordero de Dios (Rito de la Paz)',
    comunion: 'Pescador de Hombres (Tú has venido a la orilla)',
    salida: 'Demos Gracias al Señor, Demos Gracias',
  });

  const momentosList = [
    { id: 'todos', label: 'Todos' },
    { id: 'Entrada', label: 'Entrada' },
    { id: 'Kyrie', label: 'Kyrie' },
    { id: 'Gloria', label: 'Gloria' },
    { id: 'Ofertorio', label: 'Ofertorio' },
    { id: 'Santo', label: 'Santo' },
    { id: 'Cordero', label: 'Cordero' },
    { id: 'Comunión', label: 'Comunión' },
    { id: 'Salida', label: 'Salida' },
    { id: 'Mariano', label: 'Mariano' },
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

  const handleAssignCurrent = () => {
    if (!selectedCanto) return;
    const mapMomento: Record<string, keyof SchemaCantosMisa> = {
      Entrada: 'entrada',
      Kyrie: 'kyrie',
      Gloria: 'gloria',
      Ofertorio: 'ofertorio',
      Santo: 'santo',
      Cordero: 'cordero',
      Comunión: 'comunion',
      Salida: 'salida',
      Mariano: 'salida',
    };
    const key = mapMomento[selectedCanto.momento] || 'entrada';
    setEsquemaMisa((prev) => ({ ...prev, [key]: selectedCanto.titulo }));
  };

  return (
    <div className="space-y-6 font-serif">
      {/* Cabecera Lux Nova */}
      <div
        className="lux-pointed-arch lux-cathedral-pattern rounded-2xl p-6 sm:p-8 text-[#FFF8E6] flex flex-col md:flex-row md:items-end justify-between gap-4 no-print"
        style={{ background: 'linear-gradient(155deg, #0D1C2E 0%, #1B3654 50%, #121520 100%)' }}
      >
        <div>
          <span className="uppercase font-cinzel text-[10px] tracking-[0.28em] text-[#E8C36A] font-bold block mb-1.5">
            Cantorale Romanum · Coro Parroquial
          </span>
          <h1 className="font-cinzel-decorative text-2xl sm:text-4xl font-bold leading-tight text-[#FFF9EA]">
            Cantoral Litúrgico con Acordes
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#E4D4B4] mt-1">
            Letras completas, acordes con transporte tonal en vivo y enlaces de audio.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-sans font-extrabold bg-[#E8C36A] text-[#1A130D] hover:brightness-110 transition shadow-md cursor-pointer self-start md:self-auto"
        >
          <Printer size={14} />
          <span>Imprimir Canto</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Columna izquierda: Buscador y catálogo */}
        <div className="lg:col-span-5 space-y-4 font-sans text-xs no-print">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-2.5 text-[#887964]" />
            <input
              type="text"
              placeholder="Buscar canto por título, letra o autor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-[#D4C2A0] rounded-lg pl-9 pr-3 py-2 text-xs text-[#2D2926] focus:outline-none focus:border-[#800020]"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {momentosList.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedMomento(m.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] whitespace-nowrap transition border cursor-pointer ${
                  selectedMomento === m.id
                    ? 'bg-[#800020] text-[#FFF8E6] border-[#800020] font-bold'
                    : 'bg-white text-[#444] border-[#D4C2A0] hover:border-[#800020]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="lux-codex-card rounded-xl divide-y divide-[#E2D6BE] max-h-[420px] overflow-y-auto">
            {filteredCantos.length === 0 ? (
              <div className="p-8 text-center text-[#777] font-serif italic text-sm">
                No se encontraron cantos para este filtro.
              </div>
            ) : (
              filteredCantos.map((c) => {
                const isSelected = selectedCanto?.id === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => handleSelectCanto(c)}
                    className={`w-full text-left p-3.5 flex items-start justify-between gap-3 transition cursor-pointer ${
                      isSelected ? 'bg-[#800020]/10 border-l-4 border-[#800020]' : 'hover:bg-black/[0.03]'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif font-bold text-sm text-[#2D2926]">{c.titulo}</span>
                        {c.tonalidad && (
                          <span className="px-1.5 py-0.5 rounded bg-[#EFE7D6] text-[#5B4728] font-mono text-[10px] font-bold">
                            {c.tonalidad}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#666] mt-0.5">
                        {c.momento} {c.autor ? `· ${c.autor}` : ''}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Esquema del Coro */}
          <div className="lux-codex-card rounded-xl p-4 space-y-2.5">
            <h3 className="font-cinzel font-bold text-[#800020] uppercase tracking-[0.18em] text-[10px] border-b border-[#E2D6BE] pb-2">
              Esquema para el Coro
            </h3>
            <div className="space-y-1.5 text-xs">
              {Object.entries(esquemaMisa).map(([key, val]) => (
                <div key={key} className="flex items-center justify-between gap-2 py-0.5">
                  <span className="capitalize text-[#666] font-semibold">{key}:</span>
                  <span className="font-serif font-bold text-[#2D2926] text-right">{val || '—'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Columna derecha: Hoja completa del canto con letra y acordes transpuestos */}
        <div className="lg:col-span-7">
          {selectedCanto ? (
            <div className="lux-codex-card rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="border-b border-[#D8C6A2] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-[10px] font-cinzel font-bold uppercase tracking-[0.22em] text-[#800020]">
                    {selectedCanto.momento} · {selectedCanto.tiempo}
                  </span>
                  <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#2D2926] mt-1">
                    {selectedCanto.titulo}
                  </h2>
                  {selectedCanto.autor && (
                    <p className="text-xs font-sans text-[#666] mt-0.5">Autor: {selectedCanto.autor}</p>
                  )}
                </div>

                {/* Controles reales de transporte tonal y audio */}
                <div className="flex flex-wrap items-center gap-2 font-sans text-xs no-print">
                  <div className="inline-flex items-center gap-1 rounded-lg border border-[#D4C2A0] bg-[#FAF6EC] px-2 py-1">
                    <button
                      type="button"
                      onClick={() => setTransposeSemi((s) => s - 1)}
                      title="Bajar medio tono"
                      className="p-1 rounded hover:bg-[#E8DEC8] cursor-pointer"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="font-mono font-bold text-[#800020] px-1.5 min-w-[54px] text-center">
                      {transposeSemi === 0 ? 'Original' : `${transposeSemi > 0 ? '+' : ''}${transposeSemi} st`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setTransposeSemi((s) => s + 1)}
                      title="Subir medio tono"
                      className="p-1 rounded hover:bg-[#E8DEC8] cursor-pointer"
                    >
                      <Plus size={12} />
                    </button>
                    {transposeSemi !== 0 && (
                      <button
                        type="button"
                        onClick={() => setTransposeSemi(0)}
                        title="Restablecer tono original"
                        className="p-1 rounded hover:bg-[#E8DEC8] text-[#666] cursor-pointer"
                      >
                        <RotateCcw size={12} />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleAssignCurrent}
                    className="px-3 py-1.5 rounded-lg bg-[#800020] text-[#FFF8E6] font-bold hover:bg-[#66001A] transition cursor-pointer"
                  >
                    Usar en esquema
                  </button>

                  {selectedCanto.youtubeQuery && (
                    <a
                      href={`https://www.youtube.com/results?search_query=${encodeURIComponent(selectedCanto.youtubeQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF6EC] hover:bg-[#EFE7D6] text-[#2D2926] border border-[#D4C2A0] font-semibold transition"
                    >
                      <Play size={12} className="text-[#800020]" />
                      <span>YouTube</span>
                    </a>
                  )}
                </div>
              </div>

              {selectedCanto.acordes && (
                <div className="rounded-lg bg-[#FAF6EC] border border-[#E0D2B4] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 font-sans text-xs">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-[#800020] flex items-center gap-1.5">
                    <Music size={13} /> Acordes principales
                  </span>
                  <span className="font-mono font-bold text-[#2D2926]">
                    {transposeProgression(selectedCanto.acordes, transposeSemi)}
                  </span>
                </div>
              )}

              {/* Letra completa con acordes transpuestos */}
              <div className="rounded-xl bg-[#FAF6EC] p-5 sm:p-7 border border-[#DFCFAF] whitespace-pre-wrap font-serif text-[18px] leading-[1.9] text-[#2D2926]">
                {transposeChordText(selectedCanto.letra, transposeSemi)}
              </div>
            </div>
          ) : (
            <div className="lux-codex-card rounded-2xl p-12 text-center text-[#777] font-serif italic">
              Selecciona un canto para ver su letra completa y acordes.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
