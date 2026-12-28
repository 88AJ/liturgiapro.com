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
import { getLiturgicalLuxTheme } from './sacred/SacredOrnaments';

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
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-1.5 sm:gap-4">
        {/* Marca sobria de Misal — Monograma compacto en móvil (sin empalmarse con la fecha) */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2 shrink-0 text-left cursor-pointer group"
          title={lang === 'en' ? 'Go to Today’s Mass' : 'Ir a la Misa de Hoy'}
        >
          <span
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[#FAF8F5] p-0.5 shadow-sm shrink-0 overflow-hidden"
            style={{
              border: `1.5px solid ${luxTheme.gold}`,
            }}
          >
            <img
              src="/logos/liturgiapro-isotipo.webp"
              alt="Liturgia PRO"
              className="w-full h-full object-contain"
            />
          </span>
          <div className="hidden sm:block min-w-0">
            <div className="flex items-baseline gap-1.5">
              <span className="missal-small-caps text-lg font-semibold tracking-[0.12em] text-[#FFF7E2] leading-none group-hover:text-white">
                Liturgia PRO
              </span>
            </div>
            <p className="text-[10.5px] text-[#DECBA3] font-serif italic tracking-wide mt-0.5 hidden md:block truncate">
              {lang === 'en'
                ? 'Roman Missal & Lectionary (USCCB)'
                : 'Misal Romano y Leccionario Oficial de México (CEM)'}
            </p>
          </div>
        </button>

        {/* Selector de Fecha */}
        <div
          className="flex items-center rounded-lg px-1 sm:px-2.5 py-1 gap-0.5 sm:gap-1.5 backdrop-blur-sm min-w-0"
          style={{
            backgroundColor: 'rgba(9, 12, 20, 0.56)',
            border: `1px solid ${luxTheme.gold}55`,
          }}
        >
          <button
            type="button"
            onClick={handlePrevDay}
            title={lang === 'en' ? 'Previous day' : 'Día anterior'}
            className="p-1 rounded text-[#EBD6A7] hover:text-white hover:bg-white/10 transition cursor-pointer shrink-0"
          >
            <ChevronLeft size={14} />
          </button>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => e.target.value && onDateChange(e.target.value)}
            aria-label={lang === 'en' ? 'Select liturgical date' : 'Seleccionar fecha litúrgica'}
            className="bg-transparent text-[11px] sm:text-sm font-sans font-semibold text-[#FFF7E2] focus:outline-none cursor-pointer [color-scheme:dark] w-[108px] sm:w-auto"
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
            {lang === 'en' ? 'Today' : 'Hoy'}
          </button>

          <button
            type="button"
            onClick={handleNextDay}
            title={lang === 'en' ? 'Next day' : 'Día siguiente'}
            className="p-1 rounded text-[#EBD6A7] hover:text-white hover:bg-white/10 transition cursor-pointer shrink-0"
          >
            <ChevronRight size={14} />
          </button>

          {/* Joya del Color Litúrgico */}
          <div className="hidden lg:flex items-center gap-2 pl-2.5 border-l border-white/15">
            <span
              className="w-2.5 h-2.5 rounded-full ring-2 ring-white/40"
              style={{
                backgroundColor: colorStyle.accent,
                boxShadow: `0 0 10px ${luxTheme.gold}`,
              }}
              title={`${currentDay.color}`}
            />
            <span className="text-xs font-serif italic text-[#F4E4BE] whitespace-nowrap">
              {currentDay.tiempo_liturgico}
            </span>
          </div>
        </div>

        {/* Acciones compactas: ES/EN + Vigilia + Atril + Imprimir */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {onChangeLang && (
            <button
              type="button"
              onClick={() => onChangeLang(lang === 'es' ? 'en' : 'es')}
              title={lang === 'es' ? 'Switch to English (USCCB)' : 'Cambiar a Español (CEM México)'}
              className="px-2 py-1.5 rounded-lg text-[11px] font-sans font-extrabold tracking-wider uppercase transition cursor-pointer border"
              style={{
                backgroundColor: lang === 'en' ? 'rgba(232, 195, 106, 0.28)' : 'rgba(255, 255, 255, 0.08)',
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
              className="flex items-center gap-1.5 p-2 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-sans font-bold transition cursor-pointer border"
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
            title={lang === 'en' ? 'Ambo / Altar Fullscreen Mode' : 'Modo Atril de Altar / Ambón'}
            className="flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-lg text-xs font-sans font-extrabold transition shadow-md cursor-pointer"
            style={{
              background: `linear-gradient(135deg, ${luxTheme.gold} 0%, #B88B38 100%)`,
              color: '#1A130D',
            }}
          >
            <Maximize2 size={13} />
            <span className="hidden sm:inline">{lang === 'en' ? 'Ambo' : 'Atril'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenImpresor}
            title={lang === 'en' ? 'Print Mass / PDF' : 'Impresor de Misa / PDF'}
            className="hidden sm:flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#8F1624] hover:bg-[#73101C] text-[#FFF8E6] border border-[#E8C36A]/50 text-xs font-sans font-bold transition cursor-pointer"
          >
            <Printer size={13} />
            <span className="hidden md:inline">{lang === 'en' ? 'Print' : 'Imprimir'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
