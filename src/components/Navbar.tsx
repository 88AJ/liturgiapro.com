import React from 'react';
import {
  Printer,
  ChevronLeft,
  ChevronRight,
  Maximize2,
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
  onGoHome?: () => void;
  onOpenAtril: () => void;
  onOpenImpresor: () => void;
  isVigiliaMode?: boolean;
  onToggleVigiliaMode?: () => void;
  lang?: 'es' | 'en';
  onChangeLang?: (lang: 'es' | 'en') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentDay,
  selectedDate,
  onDateChange,
  onGoHome,
  onOpenAtril,
  onOpenImpresor,
  isVigiliaMode = false,
  onToggleVigiliaMode,
  lang = 'es',
  onChangeLang,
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
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Marca + Emblema Gótico-Árabe */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2 sm:gap-3 min-w-0 text-left cursor-pointer group"
          title="Ir a la Misa de Hoy"
        >
          <SacredStarSeal color={currentDay.color} size={36} />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-cinzel-decorative text-sm sm:text-xl font-bold tracking-wider text-[#FFF7E2] leading-none group-hover:text-white">
                LITURGIA
              </span>
              <span
                className="text-[9px] font-sans font-extrabold tracking-[0.2em] uppercase px-1.5 py-0.5 rounded-sm hidden xs:inline"
                style={{
                  backgroundColor: 'rgba(232, 195, 106, 0.18)',
                  color: luxTheme.goldSoft,
                  border: `1px solid ${luxTheme.gold}66`,
                }}
              >
                PRO
              </span>
            </div>
            <p className="text-[10px] text-[#DECBA3] font-serif italic tracking-wide mt-0.5 hidden md:block truncate">
              {lang === 'en'
                ? 'Roman Missal & Lectionary (USCCB)'
                : 'Misal Romano y Leccionario Oficial de México (CEM)'}
            </p>
          </div>
        </button>

        {/* Selector de Fecha tipo Relicario */}
        <div
          className="flex items-center rounded-lg px-1 sm:px-2.5 py-1 gap-0.5 sm:gap-1.5 backdrop-blur-sm"
          style={{
            backgroundColor: 'rgba(9, 12, 20, 0.56)',
            border: `1px solid ${luxTheme.gold}55`,
          }}
        >
          <button
            type="button"
            onClick={handlePrevDay}
            title="Día anterior"
            className="p-1 rounded text-[#EBD6A7] hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <ChevronLeft size={15} />
          </button>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => e.target.value && onDateChange(e.target.value)}
            aria-label="Seleccionar fecha litúrgica"
            className="bg-transparent text-[11px] sm:text-sm font-sans font-semibold text-[#FFF7E2] focus:outline-none cursor-pointer [color-scheme:dark] max-w-[115px] sm:max-w-none"
          />

          <button
            type="button"
            onClick={handleToday}
            className="text-[10px] font-sans uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded hidden md:inline cursor-pointer transition hover:brightness-110"
            style={{
              backgroundColor: `${luxTheme.gold}28`,
              color: luxTheme.goldSoft,
            }}
          >
            Hoy
          </button>

          <button
            type="button"
            onClick={handleNextDay}
            title="Día siguiente"
            className="p-1 rounded text-[#EBD6A7] hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <ChevronRight size={15} />
          </button>

          {/* Joya del Color Litúrgico */}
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

        {/* Acciones: ES/EN (USCCB) + Vigilia + Atril + Imprimir */}
        <div className="flex items-center gap-1.5">
          {onChangeLang && (
            <button
              type="button"
              onClick={() => onChangeLang(lang === 'es' ? 'en' : 'es')}
              title={lang === 'es' ? 'Switch to English (USCCB)' : 'Cambiar a Español (CEM México)'}
              className="px-2 py-1.5 rounded-lg text-[11px] font-sans font-extrabold tracking-wider uppercase transition cursor-pointer border"
              style={{
                backgroundColor: lang === 'en' ? 'rgba(232, 195, 106, 0.26)' : 'rgba(255, 255, 255, 0.08)',
                borderColor: `${luxTheme.gold}66`,
                color: luxTheme.goldSoft,
              }}
            >
              {lang === 'es' ? 'EN' : 'ES'}
            </button>
          )}

          {onToggleVigiliaMode && (
            <button
              type="button"
              onClick={onToggleVigiliaMode}
              title={isVigiliaMode ? 'Cambiar a Vitela de Día' : 'Cambiar a Modo Vigilia (Noche)'}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-sans font-bold transition cursor-pointer border"
              style={{
                backgroundColor: isVigiliaMode ? 'rgba(232, 195, 106, 0.22)' : 'rgba(255, 255, 255, 0.08)',
                borderColor: `${luxTheme.gold}66`,
                color: luxTheme.goldSoft,
              }}
            >
              {isVigiliaMode ? <Sun size={14} /> : <Moon size={14} />}
              <span className="hidden md:inline">{isVigiliaMode ? 'Vitela' : 'Vigilia'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenAtril}
            title="Modo Atril de Altar / Ambón"
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-sans font-extrabold transition shadow-md cursor-pointer"
            style={{
              background: `linear-gradient(135deg, ${luxTheme.gold} 0%, #B88B38 100%)`,
              color: '#1A130D',
            }}
          >
            <Maximize2 size={13} />
            <span className="hidden sm:inline">Atril</span>
          </button>

          <button
            type="button"
            onClick={onOpenImpresor}
            title="Impresor de Misa / PDF"
            className="hidden sm:flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#8F1624] hover:bg-[#73101C] text-[#FFF8E6] border border-[#E8C36A]/50 text-xs font-sans font-bold transition cursor-pointer"
          >
            <Printer size={13} />
            <span className="hidden md:inline">Imprimir</span>
          </button>
        </div>
      </div>
    </header>
  );
};
