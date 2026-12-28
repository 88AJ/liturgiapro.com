import React, { useEffect, useMemo, useState } from 'react';
import { Music, Search, Play, Minus, Plus, RotateCcw, Sparkles } from 'lucide-react';
import { CANTICOS_LIST } from '../../data/liturgyData';
import { CANTICOS_ENGLISH } from '../../data/cantoralEnglishData';
import {
  CANTICOS_ESTACIONALES,
  SEASON_FILTERS,
  SeasonFilterId,
  detectSeasonFromLiturgicalTime,
  matchCantoSeason,
} from '../../data/cantoralEstacionalData';
import { Cantico, LiturgicalColor, LiturgicalDay } from '../../types/liturgia';
import { IlluminatedMissalFrame } from '../sacred/IlluminatedMissalFrame';
import { MissalDivider } from '../sacred/SacredOrnaments';

interface CancioneroViewProps {
  currentDay?: LiturgicalDay;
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

/**
 * Renderiza la letra con tipografía de Misal Iluminado:
 * - Encabezados CORO / ESTROFA en versalitas carmesí (dorado en Vigilia)
 * - Acordes (D), (A7), (Em) destacados en color litúrgico sin cajas pesadas
 */
const LiturgicalLyrics: React.FC<{ text: string; vigilia: boolean }> = ({ text, vigilia }) => {
  const lines = text.split('\n');
  const chordColor = vigilia ? 'text-[#F2CF7E]' : 'text-[#9E1B1B]';
  const bodyColor = vigilia ? 'text-[#F6EBD4]' : 'text-[#1A1A1A]';

  return (
    <div className={`font-serif text-[18.5px] sm:text-[19.5px] leading-[1.9] space-y-1 pl-1 ${bodyColor}`}>
      {lines.map((line, lineIdx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={lineIdx} className="h-3" />;
        }
        const isSectionHeader = /^(CORO|ESTRIBILLO|ESTROFA|VERSO|FINAL|PUENTE|ANT[ÍI]FONA|CHORUS|VERSE|ANTIPHON|REFRAIN|BRIDGE)/i.test(trimmed);
        if (isSectionHeader) {
          return (
            <p
              key={lineIdx}
              className={`font-cinzel text-[12px] tracking-[0.16em] uppercase font-bold pt-2 ${
                vigilia ? 'text-[#F2CF7E]' : 'text-[#9E1B1B]'
              }`}
            >
              ✠ {trimmed}
            </p>
          );
        }

        const parts = line.split(/(\([A-G][#b]?[^)]*\))/g);
        return (
          <p key={lineIdx} className="whitespace-pre-wrap">
            {parts.map((part, pIdx) => {
              if (/^\([A-G][#b]?[^)]*\)$/.test(part)) {
                return (
                  <span
                    key={pIdx}
                    className={`font-mono text-[13.5px] font-bold mx-0.5 align-baseline ${chordColor}`}
                  >
                    {part}
                  </span>
                );
              }
              return <React.Fragment key={pIdx}>{part}</React.Fragment>;
            })}
          </p>
        );
      })}
    </div>
  );
};

export const CancioneroView: React.FC<CancioneroViewProps> = ({
  currentDay,
  lang = 'es',
  isVigiliaMode = false,
}) => {
  const isEn = lang === 'en';

  // Catálogo unificado según idioma (ES: repertorio mexicano CEM; EN: himnario católico USCCB)
  const fullCatalog = useMemo<Cantico[]>(() => {
    if (isEn) {
      return CANTICOS_ENGLISH;
    }
    const seen = new Set<string>();
    const combined: Cantico[] = [];
    for (const c of [...CANTICOS_ESTACIONALES, ...CANTICOS_LIST]) {
      if (!seen.has(c.id)) {
        seen.add(c.id);
        combined.push(c);
      }
    }
    return combined;
  }, [isEn]);

  const formatMomento = (momento: string) => {
    if (!isEn) return momento;
    const map: Record<string, string> = {
      Entrada: 'Entrance',
      Kyrie: 'Kyrie',
      Gloria: 'Gloria',
      Ofertorio: 'Offertory',
      Santo: 'Holy (Sanctus)',
      Cordero: 'Lamb of God',
      Comunión: 'Communion',
      Salida: 'Recessional',
      Mariano: 'Marian',
    };
    return map[momento] || momento;
  };

  const formatTiempo = (tiempo: string) => {
    if (!isEn) return tiempo;
    return tiempo.split('·')[0].trim();
  };

  const formatLiturgicalSeasonHeader = (raw?: string) => {
    if (!raw) return isEn ? activeSeasonMeta.en : activeSeasonMeta.es;
    if (!isEn) return raw;
    const low = raw.toLowerCase();
    if (low.includes('octava de navidad')) return 'Octave of Christmas';
    if (low.includes('navidad')) return 'Christmas Season';
    if (low.includes('adviento')) return 'Advent Season';
    if (low.includes('semana santa')) return 'Holy Week';
    if (low.includes('cuaresma')) return 'Lent Season';
    if (low.includes('octava de pascua')) return 'Octave of Easter';
    if (low.includes('pascua')) return 'Easter Season';
    if (low.includes('ordinario')) return 'Ordinary Time';
    return activeSeasonMeta.en;
  };

  const currentSeasonId = useMemo<SeasonFilterId>(
    () => detectSeasonFromLiturgicalTime(currentDay?.tiempo_liturgico),
    [currentDay?.tiempo_liturgico]
  );

  const [selectedSeason, setSelectedSeason] = useState<SeasonFilterId>(currentSeasonId);
  const [selectedMomento, setSelectedMomento] = useState<string>('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCanto, setSelectedCanto] = useState<Cantico | null>(null);
  const [transposeSemi, setTransposeSemi] = useState<number>(0);

  // Al cambiar la fecha/tiempo litúrgico del día, sincronizar automáticamente el tiempo inicial
  useEffect(() => {
    setSelectedSeason(currentSeasonId);
  }, [currentSeasonId]);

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
    return fullCatalog.filter((c) => {
      const matchSeason = q ? true : matchCantoSeason(c, selectedSeason);
      const matchMomento = selectedMomento === 'todos' || c.momento === selectedMomento;
      const matchSearch =
        !q ||
        c.titulo.toLowerCase().includes(q) ||
        c.letra.toLowerCase().includes(q) ||
        c.tiempo.toLowerCase().includes(q) ||
        (c.autor && c.autor.toLowerCase().includes(q));
      return matchSeason && matchMomento && matchSearch;
    });
  }, [fullCatalog, searchTerm, selectedSeason, selectedMomento]);

  // Asegurar que el canto mostrado pertenezca al filtro actual cuando el usuario cambia de tiempo
  useEffect(() => {
    if (filteredCantos.length === 0) {
      setSelectedCanto(null);
      return;
    }
    if (!selectedCanto || !filteredCantos.some((c) => c.id === selectedCanto.id)) {
      setSelectedCanto(filteredCantos[0]);
      setTransposeSemi(0);
    }
  }, [filteredCantos, selectedCanto]);

  const activeSeasonMeta =
    SEASON_FILTERS.find((s) => s.id === selectedSeason) || SEASON_FILTERS[0];

  const frameColor: LiturgicalColor =
    selectedSeason === currentSeasonId && currentDay?.color
      ? currentDay.color
      : activeSeasonMeta.color;

  const handleSelectCanto = (c: Cantico) => {
    setSelectedCanto(c);
    setTransposeSemi(0);
  };

  const seasonTabClass = (active: boolean) =>
    `font-serif italic text-[14.5px] transition cursor-pointer ${
      active
        ? isVigiliaMode
          ? 'text-[#F5DFAA] font-bold underline decoration-[#E8C36A] underline-offset-4'
          : 'text-[#9E1B1B] font-bold underline decoration-[#9E1B1B] underline-offset-4'
        : isVigiliaMode
          ? 'text-[#C8B99B] hover:text-[#FFF7E2]'
          : 'text-[#6B5F52] hover:text-[#9E1B1B]'
    }`;

  return (
    <div className="space-y-6 font-serif">
      {/* Cabecera Editorial Abierta — Estándar Misal Iluminado (igual a Misa, Ordinario y Rituales) */}
      <header className="max-w-4xl mx-auto px-1 sm:px-2 space-y-3 no-print">
        {/* Indicador del tiempo litúrgico activo hoy */}
        <div
          className={`flex flex-wrap items-center justify-between gap-2 text-sm border-b pb-2 ${
            isVigiliaMode ? 'border-[#E8C36A]/25 text-[#D6C8AC]' : 'border-[#E0D8CC]/80 text-[#4A4138]'
          }`}
        >
          <span className={`italic inline-flex items-center gap-1.5 ${isVigiliaMode ? 'text-[#F2CF7E]' : 'text-[#9E1B1B]'}`}>
            <Sparkles size={13} />
            {isEn ? 'Current Liturgical Season:' : 'Tiempo Litúrgico Actual:'}{' '}
            <strong className="not-italic font-semibold">
              {formatLiturgicalSeasonHeader(currentDay?.tiempo_liturgico)}
            </strong>
          </span>
          <span className="rubric text-xs">
            {isEn
              ? `${filteredCantos.length} chants in this view · ${fullCatalog.length} total`
              : `${filteredCantos.length} cantos en este tiempo · ${fullCatalog.length} en el repertorio`}
          </span>
        </div>

        {/* 1. Selector de Tiempo Litúrgico (cursiva carmesí como los Rituales) */}
        <nav
          aria-label={isEn ? 'Liturgical seasons' : 'Tiempos litúrgicos del cantoral'}
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 pt-0.5"
        >
          {SEASON_FILTERS.map((s, idx) => (
            <React.Fragment key={s.id}>
              {idx > 0 && <span className="text-[#B89758] text-xs">·</span>}
              <button
                type="button"
                onClick={() => {
                  setSelectedSeason(s.id);
                  setSearchTerm('');
                }}
                className={seasonTabClass(selectedSeason === s.id)}
              >
                {isEn ? s.en : s.es}
              </button>
            </React.Fragment>
          ))}
        </nav>

        {/* 2. Selector de Momento de la Misa (versalitas clásicas) */}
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
                className={`px-2 py-1 text-[13.5px] sm:text-[14.5px] font-serif missal-small-caps transition cursor-pointer border-b-2 ${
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

        {/* Buscador discreto + búsqueda directa en YouTube */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl mx-auto">
          <div className="relative flex-1 w-full">
            <Search
              size={14}
              className={`absolute left-2.5 top-2.5 ${isVigiliaMode ? 'text-[#C8B99B]' : 'text-[#887964]'}`}
            />
            <input
              type="text"
              placeholder={
                isEn
                  ? 'Search any hymn by title, lyrics, author or season...'
                  : 'Buscar canto por título, letra, autor o tiempo...'
              }
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full bg-transparent border-b pl-8 pr-3 py-1.5 text-sm font-serif focus:outline-none transition ${
                isVigiliaMode
                  ? 'border-[#E8C36A]/35 text-[#F6EBD4] placeholder:text-[#C8B99B]/55 focus:border-[#E8C36A]'
                  : 'border-[#B89758]/55 text-[#1A1A1A] placeholder:text-[#786D62]/65 focus:border-[#9E1B1B]'
              }`}
            />
          </div>
          {searchTerm.trim() && (
            <a
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                isEn
                  ? `${searchTerm.trim()} catholic hymn choir`
                  : `${searchTerm.trim()} canto catolico misa`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 text-xs font-serif italic shrink-0 hover:underline ${
                isVigiliaMode ? 'text-[#F2CF7E]' : 'text-[#9E1B1B]'
              }`}
            >
              <Play size={12} />
              <span>
                {isEn
                  ? `Search “${searchTerm.trim()}” on YouTube`
                  : `Buscar «${searchTerm.trim()}» en YouTube`}
              </span>
            </a>
          )}
        </div>
      </header>

      {/* Códice Musical del Cantoral con color litúrgico dinámico */}
      <IlluminatedMissalFrame
        color={frameColor}
        showArch={true}
        archTitle={
          selectedCanto
            ? selectedCanto.titulo
            : isEn
              ? `Liturgical Hymnal · ${activeSeasonMeta.en}`
              : `Cantoral Litúrgico · ${activeSeasonMeta.es}`
        }
        archSubtitle={
          selectedCanto
            ? `${formatMomento(selectedCanto.momento)} · ${formatTiempo(selectedCanto.tiempo)}${selectedCanto.autor ? ` · ${selectedCanto.autor}` : ''}`
            : isEn
              ? 'Choir Repertoire, Chords & YouTube Reference'
              : 'Repertorio Coral CEM, Acordes y Referencia en YouTube'
        }
        animKey={`canto-${selectedSeason}-${selectedCanto?.id || 'none'}`}
        className="max-w-4xl"
      >
        <div className="space-y-8">
          {/* Hoja del Canto Seleccionado */}
          {selectedCanto ? (
            <section className="space-y-5">
              {/* Barra sobria de tonalidad, transposición y YouTube */}
              <div
                className={`no-print flex flex-wrap items-center justify-between gap-3 pb-3 border-b text-xs ${
                  isVigiliaMode ? 'border-[#E8C36A]/25' : 'border-[#E0D8CC]'
                }`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  {selectedCanto.tonalidad && (
                    <span className="rubric text-sm">
                      {isEn ? 'Key:' : 'Tono:'}{' '}
                      <strong className={`not-italic ${isVigiliaMode ? 'text-[#F6EBD4]' : 'text-[#1A1A1A]'}`}>
                        {selectedCanto.tonalidad}
                      </strong>
                    </span>
                  )}
                  {selectedCanto.acordes && (
                    <span
                      className={`inline-flex items-center gap-1.5 font-serif text-sm ${
                        isVigiliaMode ? 'text-[#D6C8AC]' : 'text-[#4A4138]'
                      }`}
                    >
                      <Music size={13} className={isVigiliaMode ? 'text-[#F2CF7E]' : 'text-[#9E1B1B]'} />
                      <span className={`font-mono font-semibold ${isVigiliaMode ? 'text-[#F5DFAA]' : 'text-[#1A1A1A]'}`}>
                        {transposeProgression(selectedCanto.acordes, transposeSemi)}
                      </span>
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className={`inline-flex items-center gap-1 border-b pb-0.5 ${
                      isVigiliaMode ? 'border-[#E8C36A]/45 text-[#F6EBD4]' : 'border-[#B89758]/60 text-[#1A1A1A]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setTransposeSemi((s) => s - 1)}
                      title={isEn ? 'Lower half step' : 'Bajar medio tono'}
                      className="p-1 hover:text-[#9E1B1B] cursor-pointer"
                    >
                      <Minus size={12} />
                    </button>
                    <span
                      className={`font-mono font-bold px-1.5 min-w-[54px] text-center ${
                        isVigiliaMode ? 'text-[#F2CF7E]' : 'text-[#9E1B1B]'
                      }`}
                    >
                      {transposeSemi === 0
                        ? isEn
                          ? 'Orig.'
                          : 'Original'
                        : `${transposeSemi > 0 ? '+' : ''}${transposeSemi} st`}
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
                        className="p-1 opacity-70 hover:opacity-100 cursor-pointer"
                      >
                        <RotateCcw size={12} />
                      </button>
                    )}
                  </div>

                  <a
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                      selectedCanto.youtubeQuery || `${selectedCanto.titulo} canto catolico`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-missal px-3 py-1 rounded text-xs"
                  >
                    <Play size={11} />
                    <span>{isEn ? 'Listen on YouTube' : 'Escuchar en YouTube'}</span>
                  </a>
                </div>
              </div>

              {/* Letra con acordes iluminados sobre el pergamino */}
              <LiturgicalLyrics
                text={transposeChordText(selectedCanto.letra, transposeSemi)}
                vigilia={isVigiliaMode}
              />
            </section>
          ) : (
            <div className="text-center py-6 space-y-2">
              <p className="rubric">
                {isEn
                  ? 'No chants match this exact filter. Try “Full Repertoire” or search directly on YouTube.'
                  : 'No hay cantos para este filtro exacto. Pruebe con «Todo el Repertorio» o búsquelo directo en YouTube.'}
              </p>
            </div>
          )}

          {/* Índice de Cantos (lista abierta editorial) */}
          <section className="no-print space-y-3">
            <MissalDivider
              symbol="❖"
              label={
                isEn
                  ? `${activeSeasonMeta.en} Repertoire (${filteredCantos.length})`
                  : `Repertorio · ${activeSeasonMeta.es} (${filteredCantos.length})`
              }
              vigilia={isVigiliaMode}
            />

            {filteredCantos.length > 0 && (
              <div
                className={`divide-y max-h-[420px] overflow-y-auto pr-1 ${
                  isVigiliaMode ? 'divide-[#E8C36A]/20' : 'divide-[#E0D8CC]'
                }`}
              >
                {filteredCantos.map((c) => {
                  const isSelected = selectedCanto?.id === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleSelectCanto(c)}
                      className={`w-full text-left py-2.5 px-2 flex items-baseline justify-between gap-3 transition cursor-pointer ${
                        isSelected
                          ? isVigiliaMode
                            ? 'border-l-2 border-[#E8C36A] pl-3'
                            : 'border-l-2 border-[#9E1B1B] pl-3'
                          : 'hover:pl-3'
                      }`}
                    >
                      <div className="min-w-0">
                        <span
                          className={`font-serif text-[17.5px] ${
                            isSelected
                              ? isVigiliaMode
                                ? 'font-bold text-[#F5DFAA]'
                                : 'font-bold text-[#9E1B1B]'
                              : isVigiliaMode
                                ? 'font-semibold text-[#F6EBD4]'
                                : 'font-semibold text-[#1A1A1A]'
                          }`}
                        >
                          {c.titulo}
                        </span>
                        <span className="rubric text-xs ml-2">
                          {formatMomento(c.momento)} · {formatTiempo(c.tiempo)}
                        </span>
                      </div>
                      {c.tonalidad && (
                        <span
                          className={`font-mono text-xs shrink-0 ${
                            isVigiliaMode ? 'text-[#E8C36A]' : 'text-[#8A6D3B]'
                          }`}
                        >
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
