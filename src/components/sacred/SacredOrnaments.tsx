import React from 'react';
import { LiturgicalColor } from '../../types/liturgia';

export interface LuxLiturgicalPalette {
  name: string;
  heroBg: string;
  glowPrimary: string;
  glowSecondary: string;
  glassPrimary: string;
  glassSecondary: string;
  enamel: string;
  enamelBorder: string;
  gold: string;
  goldSoft: string;
  ribbonBg: string;
  badgeText: string;
}

export function getLiturgicalLuxTheme(color?: LiturgicalColor | string): LuxLiturgicalPalette {
  const c = (color || 'Blanco').toLowerCase();
  if (c.includes('rojo')) {
    return {
      name: 'Rubí de Vitral',
      heroBg: 'linear-gradient(155deg, #25080E 0%, #4A101B 48%, #1C0A10 100%)',
      glowPrimary: 'rgba(220, 68, 76, 0.34)',
      glowSecondary: 'rgba(218, 174, 86, 0.28)',
      glassPrimary: '#B82534',
      glassSecondary: '#E3B45C',
      enamel: '#7F1420',
      enamelBorder: '#E2BA64',
      gold: '#E4BF68',
      goldSoft: '#F5DFAA',
      ribbonBg: '#8F1624',
      badgeText: '#FDE8C4',
    };
  }
  if (c.includes('morado')) {
    return {
      name: 'Amatista Catedralicia',
      heroBg: 'linear-gradient(155deg, #160B29 0%, #301757 48%, #120B1F 100%)',
      glowPrimary: 'rgba(164, 108, 240, 0.34)',
      glowSecondary: 'rgba(218, 178, 92, 0.25)',
      glassPrimary: '#6F3DB5',
      glassSecondary: '#D8B460',
      enamel: '#442073',
      enamelBorder: '#DCBA6A',
      gold: '#E0BC6C',
      goldSoft: '#F4DFB0',
      ribbonBg: '#4C247D',
      badgeText: '#F1E2FF',
    };
  }
  if (c.includes('verde')) {
    return {
      name: 'Esmeralda de Vitral',
      heroBg: 'linear-gradient(155deg, #071F18 0%, #104233 48%, #091814 100%)',
      glowPrimary: 'rgba(48, 186, 134, 0.30)',
      glowSecondary: 'rgba(218, 178, 90, 0.26)',
      glassPrimary: '#1D7D5C',
      glassSecondary: '#DFB65D',
      enamel: '#12543E',
      enamelBorder: '#DFBA66',
      gold: '#E2BE6B',
      goldSoft: '#F4E1B2',
      ribbonBg: '#145D44',
      badgeText: '#DDFBE9',
    };
  }
  if (c.includes('rosa')) {
    return {
      name: 'Rosa Gaudete',
      heroBg: 'linear-gradient(155deg, #2A0F1F 0%, #59203E 48%, #1E0D18 100%)',
      glowPrimary: 'rgba(235, 132, 168, 0.34)',
      glowSecondary: 'rgba(232, 192, 108, 0.28)',
      glassPrimary: '#BD4B78',
      glassSecondary: '#E7C170',
      enamel: '#832F52',
      enamelBorder: '#E8C574',
      gold: '#E8C472',
      goldSoft: '#FBE7BE',
      ribbonBg: '#96375E',
      badgeText: '#FFE4EE',
    };
  }
  // Blanco (Navidad, Pascua, Solemnidades del Señor y María) — Lapislázuli + Oro Bruñido
  return {
    name: 'Lux Nova · Oro y Lapislázuli',
    heroBg: 'linear-gradient(155deg, #0B172E 0%, #172E56 46%, #1B1522 100%)',
    glowPrimary: 'rgba(238, 198, 110, 0.34)',
    glowSecondary: 'rgba(72, 132, 224, 0.28)',
    glassPrimary: '#235399',
    glassSecondary: '#E8C068',
    enamel: '#15366B',
    enamelBorder: '#E7C26B',
    gold: '#E8C36A',
    goldSoft: '#FBF0D1',
    ribbonBg: '#8B1A26',
    badgeText: '#FFF3D4',
  };
}

/**
 * Rosetón arquitectónico que funde vitral gótico de 12 lóbulos con lacería estrellada árabe (Rub el Hizb).
 */
export const GothicArabicRosette: React.FC<{
  color?: LiturgicalColor | string;
  className?: string;
}> = ({ color, className = '' }) => {
  const theme = getLiturgicalLuxTheme(color);
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  const octagram = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="luxRosetteCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={theme.goldSoft} stopOpacity="0.95" />
          <stop offset="32%" stopColor={theme.glassSecondary} stopOpacity="0.55" />
          <stop offset="68%" stopColor={theme.glassPrimary} stopOpacity="0.38" />
          <stop offset="100%" stopColor={theme.glassPrimary} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Halo de luz de vitral */}
      <circle cx="200" cy="200" r="192" fill="url(#luxRosetteCore)" />

      {/* Anillo exterior gótico */}
      <circle cx="200" cy="200" r="184" stroke={theme.gold} strokeOpacity="0.55" strokeWidth="1.5" />
      <circle cx="200" cy="200" r="174" stroke={theme.gold} strokeOpacity="0.32" strokeWidth="1" strokeDasharray="4 4" />

      {/* 12 pétalos ojivales góticos con relleno de vitral */}
      {petals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 26 C214 52, 222 86, 200 124 C178 86, 186 52, 200 26 Z"
            fill={deg % 60 === 0 ? theme.glassPrimary : theme.glassSecondary}
            fillOpacity="0.28"
            stroke={theme.gold}
            strokeOpacity="0.62"
            strokeWidth="1.15"
          />
          <circle
            cx="200"
            cy="52"
            r="6.5"
            fill={theme.goldSoft}
            fillOpacity="0.35"
            stroke={theme.gold}
            strokeOpacity="0.7"
            strokeWidth="1"
          />
        </g>
      ))}

      {/* Estrella árabe de 8 puntas (Rub el Hizb — doble cuadrado entrelazado) */}
      <rect
        x="114"
        y="114"
        width="172"
        height="172"
        fill={theme.glassPrimary}
        fillOpacity="0.16"
        stroke={theme.gold}
        strokeOpacity="0.75"
        strokeWidth="1.5"
      />
      <rect
        x="114"
        y="114"
        width="172"
        height="172"
        transform="rotate(45 200 200)"
        fill={theme.glassSecondary}
        fillOpacity="0.14"
        stroke={theme.gold}
        strokeOpacity="0.75"
        strokeWidth="1.5"
      />

      {/* Lacería estrellada interior */}
      {octagram.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 106 L213 152 L200 174 L187 152 Z"
            fill={theme.gold}
            fillOpacity="0.18"
            stroke={theme.gold}
            strokeOpacity="0.6"
            strokeWidth="1"
          />
        </g>
      ))}

      {/* Medallón central con cruz florenzada */}
      <circle cx="200" cy="200" r="46" fill={theme.enamel} fillOpacity="0.75" stroke={theme.gold} strokeWidth="1.8" />
      <circle cx="200" cy="200" r="38" stroke={theme.goldSoft} strokeOpacity="0.55" strokeWidth="1" />
      <path
        d="M200 170 V230 M170 200 H230"
        stroke={theme.goldSoft}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="200" cy="200" r="6" fill={theme.gold} />
    </svg>
  );
};

/**
 * Emblema monograma dorado (estrella árabe de 8 puntas + cruz sagrada) para Liturgia PRO.
 */
export const SacredStarSeal: React.FC<{
  color?: LiturgicalColor | string;
  size?: number;
}> = ({ color, size = 38 }) => {
  const theme = getLiturgicalLuxTheme(color);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 drop-shadow"
    >
      <rect
        x="10"
        y="10"
        width="28"
        height="28"
        rx="2"
        fill={theme.enamel}
        stroke={theme.gold}
        strokeWidth="1.6"
      />
      <rect
        x="10"
        y="10"
        width="28"
        height="28"
        rx="2"
        transform="rotate(45 24 24)"
        fill={theme.enamel}
        fillOpacity="0.88"
        stroke={theme.gold}
        strokeWidth="1.6"
      />
      <circle cx="24" cy="24" r="10.5" stroke={theme.goldSoft} strokeOpacity="0.65" strokeWidth="1" />
      <path d="M24 15.5 V32.5 M16.5 24 H31.5" stroke={theme.goldSoft} strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="24" cy="24" r="2.2" fill={theme.gold} />
    </svg>
  );
};

/**
 * Separador ornamental gótico-árabe para dividir las grandes partes de la Misa.
 */
export const ArabesqueDivider: React.FC<{
  label?: string;
  color?: LiturgicalColor | string;
  vigilia?: boolean;
}> = ({ label, color, vigilia = false }) => {
  const theme = getLiturgicalLuxTheme(color);
  const strokeColor = vigilia ? theme.gold : '#B89758';
  const crimsonColor = vigilia ? theme.goldSoft : '#9E1B1B';

  return (
    <div className="flex items-center gap-3 my-5 select-none" aria-hidden={!label}>
      <div className="flex-1 h-[1px]" style={{ background: `linear-gradient(90deg, transparent, ${strokeColor})` }} />
      <div className="flex items-center gap-2.5">
        <span style={{ color: crimsonColor }} className="text-sm leading-none">
          ✠
        </span>
        {label && (
          <span
            className="missal-small-caps text-base sm:text-lg font-semibold whitespace-nowrap"
            style={{ color: crimsonColor }}
          >
            {label}
          </span>
        )}
        <span style={{ color: crimsonColor }} className="text-sm leading-none">
          ✠
        </span>
      </div>
      <div className="flex-1 h-[1px]" style={{ background: `linear-gradient(90deg, ${strokeColor}, transparent)` }} />
    </div>
  );
};

/**
 * Separador editorial minimalista del Misal Romano Mexicano:
 * perfectamente centrado (sin huecos asimétricos cuando el título pasa a 2 líneas).
 */
export const MissalDivider: React.FC<{
  symbol?: '✠' | '❖';
  label?: string;
  vigilia?: boolean;
}> = ({ symbol = '❖', label, vigilia = false }) => {
  const lineColor = vigilia ? 'rgba(232, 195, 106, 0.42)' : 'rgba(158, 27, 27, 0.28)';
  const accentColor = vigilia ? '#E8C36A' : '#9E1B1B';

  if (!label) {
    return (
      <div className="flex items-center justify-center gap-3 my-6 select-none" aria-hidden="true">
        <span className="h-[1px] w-14 sm:w-20" style={{ backgroundColor: lineColor }} />
        <span className="text-xs leading-none shrink-0" style={{ color: accentColor }}>
          {symbol}
        </span>
        <span className="h-[1px] w-14 sm:w-20" style={{ backgroundColor: lineColor }} />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2.5 sm:gap-3 my-6 select-none">
      <span className="h-[1px] flex-1 min-w-[20px] max-w-[90px]" style={{ backgroundColor: lineColor }} />
      <span className="text-xs leading-none shrink-0" style={{ color: accentColor }}>
        {symbol}
      </span>
      <span
        className="missal-small-caps text-center text-[13.5px] sm:text-[15px] font-semibold leading-snug"
        style={{ color: accentColor }}
      >
        {label}
      </span>
      <span className="text-xs leading-none shrink-0" style={{ color: accentColor }}>
        {symbol}
      </span>
      <span className="h-[1px] flex-1 min-w-[20px] max-w-[90px]" style={{ backgroundColor: lineColor }} />
    </div>
  );
};

/**
 * Separa la primera letra y las primeras 2–3 palabras para aplicar versalitas
 * reales estilo Misal Romano / Libreria Editrice Vaticana.
 */
function splitMissalOpening(cleaned: string): {
  leadingPunct: string;
  initialChar: string;
  leadSmallCaps: string;
  restBody: string;
} | null {
  // Defensa litúrgica: retirar cualquier etiqueta editorial entre corchetes al inicio (ej. [Forma breve])
  const sanitized = cleaned
    .replace(/^\s*\[?\s*Forma\s*\]?\s*\n*\s*(?:breve|larga)\s*\]\s*/i, '')
    .replace(/^\s*\[[^\]]{1,40}\]\s*/, '')
    .trim();

  const match = /^([¡¿"«“'—–\s]*)([A-Za-zÁÉÍÓÚÜÑáéíóúüñ])([\s\S]*)$/.exec(sanitized);
  if (!match) return null;

  const [, leadingPunct, initialChar, remainder] = match;
  // Tomar la continuación de la primera palabra + 2 palabras siguientes para versalitas
  const wordsMatch = /^([^\s\n]+(?:\s+[^\s\n]+){0,2})([\s\S]*)$/.exec(remainder);
  if (!wordsMatch) {
    return { leadingPunct, initialChar, leadSmallCaps: remainder, restBody: '' };
  }
  return {
    leadingPunct,
    initialChar,
    leadSmallCaps: wordsMatch[1],
    restBody: wordsMatch[2],
  };
}

/**
 * Resalta automáticamente en rojo rúbrica del Misal Romano (#9E1B1B / #f0a4a8 en Vigilia)
 * cada cruz de bendición (✠, †) y cada comodín litúrgico de nombre propio (N.)
 * en español (CEM), inglés (USCCB) y latín, sin afectar siglas como "N.L." o "N.°".
 */
export const RubricatedText: React.FC<{ text: string }> = ({ text }) => {
  if (!text) return null;
  const regex = /(✠|†|\bN\.(?![A-Za-z°]))/g;
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, index) => {
        if (part === '✠' || part === '†') {
          return (
            <span
              key={index}
              className="rubric not-italic font-normal mx-[0.06em]"
              aria-label="signo de la cruz"
            >
              {part}
            </span>
          );
        }
        if (part === 'N.') {
          return (
            <span key={index} className="rubric not-italic font-semibold">
              N.
            </span>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </>
  );
};

/**
 * Párrafo clásico del Misal Romano Mexicano:
 * Letra capitular roja carmesí (#9E1B1B) de 3 líneas de altura en 'Cinzel Decorative'
 * seguida de versalitas reales al inicio del texto.
 */
export const MissalParagraph: React.FC<{
  text: string;
  className?: string;
  vigilia?: boolean;
}> = ({ text, className = '', vigilia = false }) => {
  const cleaned = (text || '').trim();
  if (!cleaned) return null;

  const vigiliaTextClass = vigilia ? 'text-[#F6EBD4]' : '';
  const parts = splitMissalOpening(cleaned);
  if (!parts) {
    return (
      <div className={`whitespace-pre-line ${vigiliaTextClass} ${className}`}>
        <RubricatedText text={cleaned} />
      </div>
    );
  }

  return (
    <div className={`relative clearfix whitespace-pre-line leading-[1.74] ${vigiliaTextClass} ${className}`}>
      <span
        aria-hidden="true"
        className="missal-dropcap-letter font-cinzel-decorative float-left mr-3 mt-1.5 mb-0.5 text-[3.5rem] sm:text-[4.15rem] leading-[0.76] font-bold text-[#9E1B1B] select-none"
      >
        {parts.initialChar.toUpperCase()}
      </span>
      <span className="sr-only">{parts.initialChar}</span>
      {parts.leadingPunct}
      <span className="missal-lead-smallcaps">{parts.leadSmallCaps}</span>
      <RubricatedText text={parts.restBody} />
    </div>
  );
};

/**
 * Letra Capitular Iluminada estilo códice / Lux Nova (reservada para el Evangelio y momentos solemnes)
 * con geometría sagrada dorada y versalitas al inicio.
 */
export const IlluminatedParagraph: React.FC<{
  text: string;
  color?: LiturgicalColor | string;
  accentOverride?: 'crimson' | 'lapis' | 'liturgical';
  className?: string;
}> = ({ text, color, accentOverride = 'liturgical', className = '' }) => {
  const cleaned = (text || '').trim();
  if (!cleaned) return null;

  const theme = getLiturgicalLuxTheme(color);
  const parts = splitMissalOpening(cleaned);
  if (!parts) {
    return <div className={className}>{cleaned}</div>;
  }

  const boxBg =
    accentOverride === 'crimson'
      ? 'linear-gradient(145deg, #9E1B1B 0%, #5B0D16 100%)'
      : accentOverride === 'lapis'
        ? 'linear-gradient(145deg, #1B417E 0%, #0E244B 100%)'
        : `linear-gradient(145deg, ${theme.enamel} 0%, #141219 100%)`;

  return (
    <div className={`relative clearfix ${className}`}>
      <span
        aria-hidden="true"
        className="lux-initial-box float-left mr-3.5 mb-1.5 mt-1 relative inline-flex items-center justify-center w-[58px] h-[58px] sm:w-[64px] sm:h-[64px] rounded-md select-none shrink-0"
        style={{
          background: boxBg,
          border: `2px solid ${theme.gold}`,
          boxShadow: `inset 0 0 0 3px rgba(245, 223, 170, 0.25), 0 6px 14px rgba(24, 15, 10, 0.18)`,
        }}
      >
        <svg
          viewBox="0 0 60 60"
          className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
          fill="none"
        >
          <rect x="11" y="11" width="38" height="38" stroke="#F8E2A8" strokeWidth="1" />
          <rect
            x="11"
            y="11"
            width="38"
            height="38"
            transform="rotate(45 30 30)"
            stroke="#F8E2A8"
            strokeWidth="1"
          />
        </svg>
        <span
          className="font-cinzel-decorative relative z-10 text-[34px] sm:text-[38px] leading-none font-bold"
          style={{
            color: theme.goldSoft,
            textShadow: '0 2px 6px rgba(0, 0, 0, 0.5)',
          }}
        >
          {parts.initialChar.toUpperCase()}
        </span>
      </span>
      <span className="sr-only">{parts.initialChar}</span>
      {parts.leadingPunct}
      <span className="missal-lead-smallcaps">{parts.leadSmallCaps}</span>
      <RubricatedText text={parts.restBody} />
    </div>
  );
};
