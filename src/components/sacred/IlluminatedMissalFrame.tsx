import React, { useEffect, useRef } from 'react';
import { LiturgicalColor } from '../../types/liturgia';
import { getLiturgicalLuxTheme } from './SacredOrnaments';

interface IlluminatedMissalFrameProps {
  children: React.ReactNode;
  color?: LiturgicalColor | string;
  showArch?: boolean;
  archSubtitle?: string;
  archTitle?: string;
  className?: string;
  animKey?: string;
}

const LEFT_MOTES = [
  { top: '6%', left: '30%', delay: '0s', duration: '5.4s', size: 4 },
  { top: '18%', left: '62%', delay: '1.2s', duration: '6.2s', size: 3 },
  { top: '31%', left: '42%', delay: '2.4s', duration: '5.8s', size: 5 },
  { top: '46%', left: '55%', delay: '0.7s', duration: '6.6s', size: 3.5 },
  { top: '61%', left: '35%', delay: '1.9s', duration: '5.2s', size: 4.5 },
  { top: '76%', left: '60%', delay: '3.1s', duration: '6.0s', size: 3 },
  { top: '89%', left: '44%', delay: '0.4s', duration: '5.6s', size: 4 },
];

const RIGHT_MOTES = [
  { top: '10%', left: '52%', delay: '0.6s', duration: '5.8s', size: 3.5 },
  { top: '24%', left: '38%', delay: '1.8s', duration: '6.4s', size: 4.5 },
  { top: '39%', left: '64%', delay: '0.3s', duration: '5.3s', size: 3 },
  { top: '54%', left: '44%', delay: '2.6s', duration: '6.1s', size: 5 },
  { top: '69%', left: '58%', delay: '1.1s', duration: '5.5s', size: 3.5 },
  { top: '83%', left: '36%', delay: '2.9s', duration: '6.3s', size: 4 },
  { top: '94%', left: '54%', delay: '0.9s', duration: '5.7s', size: 3 },
];

/**
 * Marco vivo de Códice Iluminado («Cántico de la Luz»):
 * - Margen izquierdo: cenefa gótico-árabe en lapislázuli, rubí y pan de oro.
 * - Margen derecho: filigrana botánica medieval en pan de oro.
 * - Arco ojival de vitral coronando la primera hoja.
 * - Luz dorada que recorre los contornos al abrir la página y al desplazarse (scroll).
 */
export const IlluminatedMissalFrame: React.FC<IlluminatedMissalFrameProps> = ({
  children,
  color,
  showArch = true,
  archSubtitle,
  archTitle,
  className = '',
  animKey,
}) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const theme = getLiturgicalLuxTheme(color);

  // Destello de luz dorada reactivo al desplazamiento (scroll) sobre las cenefas
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    let rafId = 0;

    const updateLightPosition = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.42;
      const relativeY = Math.max(0, Math.min(rect.height, viewportMid - rect.top));
      const pct = rect.height > 0 ? (relativeY / rect.height) * 100 : 12;
      el.style.setProperty('--lux-scroll-px', `${relativeY.toFixed(1)}px`);
      el.style.setProperty('--lux-scroll-pct', `${pct.toFixed(2)}%`);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateLightPosition);
      }
    };

    updateLightPosition();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [animKey]);

  return (
    <div
      ref={frameRef}
      key={animKey}
      className={`lux-illuminated-sheet lux-codex-card relative overflow-hidden rounded-xl sm:rounded-2xl mx-auto ${
        className.includes('max-w-') ? '' : 'max-w-4xl'
      } ${className}`}
      style={
        {
          '--lux-glow-primary': theme.glowPrimary,
          '--lux-gold-tint': theme.gold,
        } as React.CSSProperties
      }
    >
      {/* CENEFAS ILUMINADAS LATERALES (Contornos izquierdo y derecho marcados) */}
      {/* Margen Izquierdo: Lacería Gótico-Árabe en vitral y pan de oro */}
      <div
        aria-hidden="true"
        className="lux-margin-strip lux-margin-left pointer-events-none absolute inset-y-0 left-0 w-[16px] sm:w-[34px] md:w-[44px] z-10 overflow-hidden"
      >
        <div className="lux-margin-art-left absolute inset-0" />
        {/* Haz de luz de apertura + brillo que sigue el scroll */}
        <div className="lux-margin-open-sweep absolute inset-0" />
        <div className="lux-margin-scroll-beam absolute inset-0" />
        {/* Motas de luz dorada flotando suavemente dentro del margen */}
        <div className="lux-motes-layer absolute inset-0 no-print">
          {LEFT_MOTES.map((m, i) => (
            <span
              key={i}
              className="lux-sparkle-mote"
              style={{
                top: m.top,
                left: m.left,
                width: `${m.size}px`,
                height: `${m.size}px`,
                animationDelay: m.delay,
                animationDuration: m.duration,
              }}
            />
          ))}
        </div>
      </div>

      {/* Margen Derecho: Filigrana botánica medieval en pan de oro */}
      <div
        aria-hidden="true"
        className="lux-margin-strip lux-margin-right pointer-events-none absolute inset-y-0 right-0 w-[14px] sm:w-[32px] md:w-[42px] z-10 overflow-hidden"
      >
        <div className="lux-margin-art-right absolute inset-0" />
        <div className="lux-margin-open-sweep lux-sweep-delayed absolute inset-0" />
        <div className="lux-margin-scroll-beam absolute inset-0" />
        <div className="lux-motes-layer absolute inset-0 no-print">
          {RIGHT_MOTES.map((m, i) => (
            <span
              key={i}
              className="lux-sparkle-mote"
              style={{
                top: m.top,
                left: m.left,
                width: `${m.size}px`,
                height: `${m.size}px`,
                animationDelay: m.delay,
                animationDuration: m.duration,
              }}
            />
          ))}
        </div>
      </div>

      {/* Contenido Interior — Columna de lectura amplia y serena entre ambos márgenes */}
      <div className="relative z-20 pl-[24px] pr-[22px] sm:pl-[50px] sm:pr-[48px] md:pl-[64px] md:pr-[62px] py-6 sm:py-10 md:py-12">
        {/* Arco Ojival de Vitral coronando la página del Misal */}
        {showArch && (
          <div className="relative mx-auto max-w-[680px] mb-5 sm:mb-7 select-none">
            <div className="relative overflow-hidden">
              <img
                src="/arte/arco-vitral-misal.webp"
                alt=""
                aria-hidden="true"
                className="lux-arch-artwork w-full h-auto block mx-auto"
                loading="eager"
              />
              {/* Destello de luz cruzando el rosetón al abrir */}
              <div aria-hidden="true" className="lux-arch-shimmer pointer-events-none absolute inset-0" />
            </div>

            {(archTitle || archSubtitle) && (
              <div className="-mt-[21%] sm:-mt-[23%] relative z-10 text-center px-6 sm:px-14 pb-1">
                <img
                  src="/logos/liturgiapro-isotipo.webp"
                  alt="Liturgia PRO"
                  className="lux-arch-emblem w-11 h-11 sm:w-14 sm:h-14 mx-auto mb-1.5 object-contain"
                  loading="eager"
                />
                {archTitle && (
                  <h2 className="missal-small-caps text-lg sm:text-2xl font-semibold text-[#9E1B1B] leading-snug">
                    {archTitle}
                  </h2>
                )}
                {archSubtitle && (
                  <p className="rubric text-xs sm:text-sm mt-0.5">{archSubtitle}</p>
                )}
              </div>
            )}
          </div>
        )}

        <div className="missal-reading-column missal-prose space-y-12">
          {children}
        </div>
      </div>
    </div>
  );
};
