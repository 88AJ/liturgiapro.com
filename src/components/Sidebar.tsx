import React from 'react';
import {
  BookOpen,
  Scroll,
  Flame,
  Cross,
  Music,
  Newspaper,
  Printer,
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

const SACRAMENT_VIEWS: ActiveView[] = [
  'bautismo',
  'primeracomunion',
  'confirmacion',
  'matrimonio',
  'reconciliacion',
  'uncion',
  'orden',
  'xvanos',
  'exequias',
];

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

  const isSacramentActive = SACRAMENT_VIEWS.includes(activeView);

  const navGroups = [
    {
      category: 'LITURGIA',
      items: [
        { id: 'misa' as ActiveView, label: 'Misa de Hoy', icon: BookOpen, badge: 'CEM', active: activeView === 'misa' },
        { id: 'ordinario' as ActiveView, label: 'Ordinario de la Misa', icon: Scroll, active: activeView === 'ordinario' },
        { id: 'bautismo' as ActiveView, label: 'Sacramentos y Ritos', icon: Cross, badge: '9', active: isSacramentActive },
        { id: 'semana-santa' as ActiveView, label: 'Semana Santa y Pascua', icon: Flame, active: activeView === 'semana-santa' },
      ],
    },
    {
      category: 'PARROQUIA Y CORO',
      items: [
        { id: 'cancionero' as ActiveView, label: 'Cantoral con Acordes', icon: Music, active: activeView === 'cancionero' },
        { id: 'boletin' as ActiveView, label: 'Boletín «Sembrando»', icon: Newspaper, badge: 'Allende', active: activeView === 'boletin' },
        { id: 'impresor' as ActiveView, label: 'Impresor de Misa / PDF', icon: Printer, active: activeView === 'impresor' },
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
        <div className="p-4 space-y-7">
          {navGroups.map((group, gIdx) => (
            <div key={gIdx}>
              <div className="flex items-center gap-2 mb-2.5 px-2">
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
                  className="text-[10px] font-cinzel font-bold tracking-[0.22em] uppercase"
                  style={{ color: luxTheme.gold }}
                >
                  {group.category}
                </span>
              </div>

              <ul className="space-y-1.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNav(item.id)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[13px] font-medium transition group cursor-pointer ${
                          item.active
                            ? 'text-[#FFF8E6] font-bold shadow-md'
                            : 'text-[#D8CBB3] hover:text-[#FFF8E6] hover:bg-white/[0.06]'
                        }`}
                        style={
                          item.active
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
                            size={16}
                            style={{ color: item.active ? luxTheme.goldSoft : '#B8A88D' }}
                            className="shrink-0"
                          />
                          <span className="truncate missal-small-caps text-[14.5px] leading-tight">{item.label}</span>
                        </div>
                        {item.badge && (
                          <span
                            className="text-[9px] font-sans font-extrabold px-1.5 py-0.5 uppercase tracking-wider rounded"
                            style={{
                              backgroundColor: item.active ? luxTheme.gold : 'rgba(228, 191, 104, 0.16)',
                              color: item.active ? '#1A130D' : luxTheme.goldSoft,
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

        {/* Sello inferior */}
        <div className="p-4 border-t border-[#C89F4D]/30 bg-black/35 text-[11px] space-y-2">
          <div className="flex items-center justify-between">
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
          <a
            href="/sembrando/"
            className="block text-center py-1.5 rounded-lg bg-[#E8C36A]/15 hover:bg-[#E8C36A]/25 border border-[#E8C36A]/40 text-[#F5DFAA] text-[10px] font-bold uppercase tracking-wider transition"
          >
            Abrir Boletín Independiente ↗
          </a>
        </div>
      </aside>
    </>
  );
};
