import React from 'react';
import {
  BookOpen,
  Printer,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Globe,
  Sun,
  Moon,
} from 'lucide-react';
import { LiturgicalDay } from '../types/liturgia';
import { getColorHex } from '../utils/calendar';
import { SacredStarSeal, getLiturgicalLuxTheme } from './sacred/SacredOrnaments';

interface NavbarProps {
  currentDay: LiturgicalDay;
  selectedDate: string;
  onDateChange: (date: string) => void;
  onOpenAtril: () => void;
  onOpenImpresor: () => void;
  onTogglePadrePro: () => void;
  isPadreProOpen: boolean;
  onOpenBibliotecario: () => void;
  region: string;
  onRegionChange: (reg: string) => void;
  isVigiliaMode?: boolean;
  onToggleVigiliaMode?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentDay,
  selectedDate,
  onDateChange,
  onOpenAtril,
  onOpenImpresor,
  onTogglePadrePro,
  isPadreProOpen,
  onOpenBibliotecario,
  region,
  onRegionChange,
  isVigiliaMode = false,
  onToggleVigiliaMode,
}) => {
  const colorStyle = getColorHex(currentDay.color);
  const luxTheme = getLiturgicalLuxTheme(currentDay.color);

  const handlePrevDay = () => {
    const d = new Date(selectedDate + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() - 1);
    onDateChange(d.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const d = new Date(selectedDate + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + 1);
    onDateChange(d.toISOString().split('T')[0]);
  };

  const handleToday = () => {
    try {
      const today = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Monterrey',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(new Date());
      onDateChange(today);
    } catch {
      onDateChange(new Date().toISOString().split('T')[0]);
    }
  };

  return (
    <header
      className="lux-cathedral-pattern sticky top-0 z-30 no-print border-b-2"
      style={{
        background: luxTheme.heroBg,
        borderBottomColor: luxTheme.gold,
        boxShadow: '0 8px 26px rgba(8, 10, 18, 0.35)',
      }}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-5">
        {/* Emblema Gótico-Árabe y Marca */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <SacredStarSeal color={currentDay.color} size={38} />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-cinzel-decorative text-base sm:text-xl font-bold tracking-wider text-[#FFF7E2] leading-none">
                LITURGIA
              </span>
              <span
                className="text-[9px] sm:text-[10px] font-sans font-extrabold tracking-[0.22em] uppercase px-1.5 py-0.5 rounded-sm"
                style={{
                  backgroundColor: 'rgba(232, 195, 106, 0.18)',
                  color: luxTheme.goldSoft,
                  border: `1px solid ${luxTheme.gold}66`,
                }}
              >
                PRO
              </span>
            </div>
            <p className="text-[10px] text-[#DECBA3] font-serif italic tracking-wide mt-0.5 hidden sm:block truncate">
              Lux Nova · Misal Romano y Leccionario CEM
            </p>
          </div>
        </div>

        {/* Selector de Fecha tipo Relicario */}
        <div
          className="flex items-center rounded-lg px-1.5 sm:px-2.5 py-1 gap-1 sm:gap-2 backdrop-blur-sm"
          style={{
            backgroundColor: 'rgba(9, 12, 20, 0.56)',
            border: `1px solid ${luxTheme.gold}55`,
          }}
        >
          <button
            onClick={handlePrevDay}
            title="Día anterior"
            className="p-1 rounded text-[#EBD6A7] hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 px-0.5">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => e.target.value && onDateChange(e.target.value)}
              className="bg-transparent text-xs sm:text-sm font-sans font-semibold text-[#FFF7E2] focus:outline-none cursor-pointer [color-scheme:dark]"
            />
            <button
              onClick={handleToday}
              className="text-[10px] font-sans uppercase tracking-widest font-extrabold px-1.5 py-0.5 rounded hidden md:inline cursor-pointer transition hover:brightness-110"
              style={{
                backgroundColor: `${luxTheme.gold}28`,
                color: luxTheme.goldSoft,
              }}
            >
              Hoy
            </button>
          </div>

          <button
            onClick={handleNextDay}
            title="Día siguiente"
            className="p-1 rounded text-[#EBD6A7] hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>

          {/* Joya del Tiempo Litúrgico */}
          <div className="hidden lg:flex items-center gap-2 pl-2.5 border-l border-white/15">
            <span
              className="w-2.5 h-2.5 rounded-full ring-2 ring-white/40"
              style={{
                backgroundColor: colorStyle.accent,
                boxShadow: `0 0 10px ${luxTheme.gold}`,
              }}
              title={`Color Litúrgico: ${currentDay.color}`}
            />
            <span className="text-xs font-serif italic text-[#F4E4BE] whitespace-nowrap">
              {currentDay.tiempo_liturgico}
            </span>
          </div>
        </div>

        {/* Herramientas y Modo Vigilia */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden xl:flex items-center rounded-lg px-2 py-1 text-xs bg-black/35 border border-[#E4BF68]/30">
            <Globe size={13} className="text-[#E4BF68] mr-1.5" />
            <select
              value={region}
              onChange={(e) => onRegionChange(e.target.value)}
              className="bg-transparent text-[#FFF7E2] text-xs font-sans focus:outline-none cursor-pointer"
            >
              <option value="mx" className="text-black">🇲🇽 México (CEM)</option>
              <option value="us_es" className="text-black">🇺🇸 USA (Español)</option>
              <option value="es" className="text-black">🇪🇸 España (CEE)</option>
              <option value="latam" className="text-black">🌎 Latinoamérica</option>
            </select>
          </div>

          {onToggleVigiliaMode && (
            <button
              onClick={onToggleVigiliaMode}
              title={isVigiliaMode ? 'Cambiar a Vitela de Día' : 'Cambiar a Modo Vigilia (Catedral Nocturna)'}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-sans font-bold transition cursor-pointer border"
              style={{
                backgroundColor: isVigiliaMode ? 'rgba(232, 195, 106, 0.22)' : 'rgba(255, 255, 255, 0.08)',
                borderColor: `${luxTheme.gold}66`,
                color: luxTheme.goldSoft,
              }}
            >
              {isVigiliaMode ? <Sun size={14} /> : <Moon size={14} />}
              <span className="hidden lg:inline">{isVigiliaMode ? 'Vitela' : 'Vigilia'}</span>
            </button>
          )}

          <button
            onClick={onOpenBibliotecario}
            title="El Bibliotecario Litúrgico: Textos Oficiales CEM"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#FFF5DD] border border-[#E4BF68]/35 text-xs font-sans font-semibold transition cursor-pointer"
          >
            <BookOpen size={13} className="text-[#E8C36A]" />
            <span className="hidden md:inline">CEM</span>
          </button>

          <button
            onClick={onOpenAtril}
            title="Modo Atril de Altar / Tablet"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#FFF5DD] border border-[#E4BF68]/35 text-xs font-sans font-semibold transition cursor-pointer"
          >
            <Maximize2 size={13} className="text-[#E8C36A]" />
            <span className="hidden md:inline">Atril</span>
          </button>

          <button
            onClick={onOpenImpresor}
            title="Panel de Impresión y Folletos"
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#FFF5DD] border border-[#E4BF68]/35 text-xs font-sans font-semibold transition cursor-pointer"
          >
            <Printer size={13} className="text-[#E8C36A]" />
            <span>Imprimir</span>
          </button>

          <button
            onClick={onTogglePadrePro}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans font-extrabold tracking-wide transition shadow-md cursor-pointer"
            style={{
              background: isPadreProOpen
                ? 'linear-gradient(135deg, #9C1B28 0%, #6B0E18 100%)'
                : `linear-gradient(135deg, ${luxTheme.gold} 0%, #B88B38 100%)`,
              color: isPadreProOpen ? '#FFF7E2' : '#1A130D',
            }}
          >
            <Sparkles size={13} />
            <span className="hidden sm:inline">Padre PRO</span>
            <span className="sm:hidden">IA</span>
          </button>
        </div>
      </div>
    </header>
  );
};
