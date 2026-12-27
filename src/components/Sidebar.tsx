import React from 'react';
import {
  BookOpen,
  Scroll,
  Heart,
  Baby,
  Flame,
  ShieldCheck,
  Cross,
  Sparkles,
  Music,
  Newspaper,
  Printer,
  Award,
  Users,
  Wine,
} from 'lucide-react';
import { LiturgicalColor } from '../types/liturgia';
import { getLiturgicalLuxTheme } from './sacred/SacredOrnaments';

export type ActiveView =
  | 'misa'
  | 'ordinario'
  | 'semana-santa'
  | 'bautismo'
  | 'primeracomunion'
  | 'confirmacion'
  | 'matrimonio'
  | 'reconciliacion'
  | 'uncion'
  | 'orden'
  | 'xvanos'
  | 'exequias'
  | 'cancionero'
  | 'boletin'
  | 'impresor';

interface SidebarProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  liturgicalColor?: LiturgicalColor;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onSelectView,
  isOpenMobile,
  onCloseMobile,
  liturgicalColor = 'Blanco',
}) => {
  const luxTheme = getLiturgicalLuxTheme(liturgicalColor);

  const handleNav = (view: ActiveView) => {
    onSelectView(view);
    onCloseMobile();
  };

  const navItems = [
    {
      category: 'MISA Y LECCIONARIO',
      items: [
        { id: 'misa' as ActiveView, label: 'Misa Diaria', icon: BookOpen, badge: 'Hoy' },
        { id: 'ordinario' as ActiveView, label: 'Ordinario de la Misa', icon: Scroll },
      ],
    },
    {
      category: 'SEMANA SANTA Y PASCUA',
      items: [
        { id: 'semana-santa' as ActiveView, label: 'Semana Santa & Pascua', icon: Flame, badge: 'TRIDUO' },
      ],
    },
    {
      category: 'SACRAMENTOS Y RITOS',
      items: [
        { id: 'bautismo' as ActiveView, label: 'Bautismo de Niños', icon: Baby },
        { id: 'primeracomunion' as ActiveView, label: 'Primera Comunión (Bilingüe)', icon: Wine },
        { id: 'confirmacion' as ActiveView, label: 'Confirmación', icon: Flame },
        { id: 'matrimonio' as ActiveView, label: 'Matrimonio Católico', icon: Heart },
        { id: 'reconciliacion' as ActiveView, label: 'Reconciliación (Confesión)', icon: ShieldCheck },
        { id: 'uncion' as ActiveView, label: 'Unción de los Enfermos', icon: Cross },
        { id: 'orden' as ActiveView, label: 'Orden Sacerdotal', icon: Award },
        { id: 'xvanos' as ActiveView, label: 'XV Años (Acción de Gracias)', icon: Sparkles },
        { id: 'exequias' as ActiveView, label: 'Exequias / Difuntos', icon: Users },
      ],
    },
    {
      category: 'PASTORAL Y CORO',
      items: [
        { id: 'cancionero' as ActiveView, label: 'Cantoral PRO (Acordes)', icon: Music },
        { id: 'boletin' as ActiveView, label: 'Boletín «Sembrando»', icon: Newspaper, badge: 'Allende' },
      ],
    },
    {
      category: 'PRODUCCIÓN SACRA',
      items: [
        { id: 'impresor' as ActiveView, label: 'Maestro Impresor & PDF', icon: Printer, badge: 'PRO' },
      ],
    },
  ];

  return (
    <>
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      <aside
        className={`
          lux-cathedral-pattern fixed lg:sticky top-16 left-0 h-[calc(100vh-4rem)] w-64 text-[#F3E9D4]
          border-r border-[#C89F4D]/35 overflow-y-auto z-40 transition-transform duration-200 ease-in-out
          flex flex-col justify-between
          ${isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          no-print font-sans
        `}
        style={{
          backgroundColor: '#121520',
          boxShadow: '4px 0 24px rgba(0, 0, 0, 0.25)',
        }}
      >
        <div className="p-4 space-y-6">
          {navItems.map((section, sIdx) => (
            <div key={sIdx}>
              <div className="flex items-center gap-2 mb-2 px-2">
                <svg width="10" height="10" viewBox="0 0 16 16" fill="none" className="shrink-0">
                  <rect x="4" y="4" width="8" height="8" stroke={luxTheme.gold} strokeWidth="1.2" />
                  <rect
                    x="4"
                    y="4"
                    width="8"
                    height="8"
                    transform="rotate(45 8 8)"
                    stroke={luxTheme.gold}
                    strokeWidth="1.2"
                  />
                </svg>
                <span
                  className="text-[10px] font-cinzel font-bold tracking-[0.2em] uppercase"
                  style={{ color: luxTheme.gold }}
                >
                  {section.category}
                </span>
              </div>

              <ul className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeView === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => handleNav(item.id)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition group cursor-pointer ${
                          isActive
                            ? 'text-[#FFF8E6] font-bold shadow-md'
                            : 'text-[#D8CBB3] hover:text-[#FFF8E6] hover:bg-white/[0.06]'
                        }`}
                        style={
                          isActive
                            ? {
                                background: `linear-gradient(90deg, ${luxTheme.enamel} 0%, rgba(255,255,255,0.06) 100%)`,
                                borderLeft: `3px solid ${luxTheme.gold}`,
                                boxShadow: `inset 0 0 0 1px ${luxTheme.gold}44`,
                              }
                            : undefined
                        }
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            size={15}
                            style={{ color: isActive ? luxTheme.goldSoft : '#B8A88D' }}
                            className="shrink-0 group-hover:brightness-125 transition"
                          />
                          <span className="truncate">{item.label}</span>
                        </div>
                        {item.badge && (
                          <span
                            className="text-[9px] font-sans font-extrabold px-1.5 py-0.5 uppercase tracking-wider rounded"
                            style={{
                              backgroundColor: isActive ? luxTheme.gold : 'rgba(228, 191, 104, 0.16)',
                              color: isActive ? '#1A130D' : luxTheme.goldSoft,
                            }}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Sello inferior de Códice */}
        <div className="p-4 border-t border-[#C89F4D]/30 bg-black/35 text-[11px]">
          <div className="flex items-center justify-between mb-1">
            <span className="font-cinzel text-[#F5DFAA] font-bold tracking-wider">Rito Romano</span>
            <span
              className="text-[9px] font-sans font-extrabold uppercase tracking-widest px-1.5 py-0.5 rounded"
              style={{
                backgroundColor: `${luxTheme.gold}24`,
                color: luxTheme.goldSoft,
              }}
            >
              Lux Nova
            </span>
          </div>
          <p className="text-[11px] font-serif italic text-[#CBBCA2] leading-relaxed">
            Misal Romano y Leccionario Oficial de México (CEM).
          </p>
        </div>
      </aside>
    </>
  );
};
