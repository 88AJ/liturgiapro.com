import React, { useState, useMemo, useEffect } from 'react';
import { BookOpen, Scroll, Cross, Music, Newspaper } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Sidebar, ActiveView } from './components/Sidebar';
import { MisaView } from './components/views/MisaView';
import { OrdinarioView } from './components/views/OrdinarioView';
import { SemanaSantaView } from './components/views/SemanaSantaView';
import { SacramentosView } from './components/views/SacramentosView';
import { CancioneroView } from './components/views/CancioneroView';
import { BoletinView } from './components/views/BoletinView';
import { ImpresorView } from './components/views/ImpresorView';
import { AtrilModal } from './components/views/AtrilModal';
import { CeremonieroDrawer } from './components/views/CeremonieroDrawer';
import { getLiturgicalDay } from './data/liturgyData';
import { getSuggestedChantsForDay } from './utils/musicSelector';
import { LiturgicalDay, LiturgicalColor, SacramentoType } from './types/liturgia';
import { getCachedLiturgicalDay, saveLiturgicalDayToCache, isDayGeneric } from './utils/liturgicalCache';
import { autoCorrectLiturgicalDay } from './utils/ceremonieroEngine';
import { getEnglishMissalPropers } from './data/englishMissalPropers';
import { getLiturgicalLuxTheme } from './components/sacred/SacredOrnaments';

function detectParishionerRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash.toLowerCase();
  return (
    path === '/allende' ||
    path === '/sembrando' ||
    path === '/boletin' ||
    params.get('boletin') === 'allende' ||
    params.get('boletin') === 'sembrando' ||
    params.get('modo') === 'feligres' ||
    hash === '#allende' ||
    hash === '#/allende' ||
    hash === '#sembrando' ||
    hash === '#/sembrando'
  );
}

function getLocalMonterreyIsoDate(): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Monterrey',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().split('T')[0];
  }
}

const SACRAMENT_VIEWS: SacramentoType[] = [
  'bautismo',
  'primeracomunion',
  'confirmacion',
  'matrimonio',
  'reconciliacion',
  'uncion',
  'orden',
  'xvanos',
  'exequias',
  'santisimo',
  'comunion_enfermos',
  'bendicional',
  'revestirse',
];

export function App() {
  const [selectedDate, setSelectedDate] = useState<string>(() => getLocalMonterreyIsoDate());
  const [isParishionerMode, setIsParishionerMode] = useState<boolean>(() => detectParishionerRoute());

  const [customDays, setCustomDays] = useState<Record<string, LiturgicalDay>>({});
  const [officialMissalDays, setOfficialMissalDays] = useState<Record<string, Partial<LiturgicalDay>>>({});
  const [usccbDays, setUsccbDays] = useState<Record<string, Partial<LiturgicalDay>>>({});
  const [compiledHomilies, setCompiledHomilies] = useState<Record<string, string[]>>({});
  const [activeView, setActiveView] = useState<ActiveView>('misa');
  const [lang, setLang] = useState<'es' | 'en'>(() => {
    try {
      return typeof window !== 'undefined' && window.localStorage.getItem('liturgia_pro_lang') === 'en'
        ? 'en'
        : 'es';
    } catch {
      return 'es';
    }
  });

  const handleChangeLang = (nextLang: 'es' | 'en') => {
    setLang(nextLang);
    try {
      window.localStorage.setItem('liturgia_pro_lang', nextLang);
    } catch (_) {}
  };

  const [isAtrilOpen, setIsAtrilOpen] = useState(false);
  const [isCeremonieroOpen, setIsCeremonieroOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVigiliaMode, setIsVigiliaMode] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && window.localStorage.getItem('liturgia_pro_vigilia') === '1';
    } catch {
      return false;
    }
  });

  const handleToggleVigilia = () => {
    setIsVigiliaMode((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('liturgia_pro_vigilia', next ? '1' : '0');
      } catch (_) {}
      return next;
    });
  };

  useEffect(() => {
    const onHashOrPop = () => setIsParishionerMode(detectParishionerRoute());
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  // Cargar textos oficiales del Misal Romano (CEM México) + Lecturas en Inglés (USCCB)
  useEffect(() => {
    let active = true;
    const cacheBust = `?v=${Date.now().toString().slice(0, 8)}`;
    fetch(`/data/misal_oficial.json${cacheBust}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data && typeof data === 'object') {
          setOfficialMissalDays(data);
        }
      })
      .catch(() => {});
    fetch(`/data/misal_usccb.json${cacheBust}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data && typeof data === 'object') {
          setUsccbDays(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Cargar homilía precompilada diaria si existe para la fecha seleccionada
  useEffect(() => {
    let active = true;
    if (compiledHomilies[selectedDate]) return;
    fetch(`/data/dias/${selectedDate}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const parrafos = data?.motor_homiletico?.homilia_adultos;
        if (active && Array.isArray(parrafos) && parrafos.length > 0) {
          setCompiledHomilies((prev) => ({
            ...prev,
            [selectedDate]: parrafos.map((p: string) => p.replace(/\*\*/g, '')),
          }));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [selectedDate, compiledHomilies]);

  useEffect(() => {
    let isMounted = true;
    getCachedLiturgicalDay(selectedDate).then((cached) => {
      if (isMounted && cached && !isDayGeneric(cached)) {
        setCustomDays((prev) => ({ ...prev, [selectedDate]: cached }));
      }
    });
    return () => {
      isMounted = false;
    };
  }, [selectedDate]);

  const { currentDay, ceremonieroAudit } = useMemo(() => {
    const baseDay = getLiturgicalDay(selectedDate);
    const officialDay = officialMissalDays[selectedDate];
    const usccbDay = usccbDays[selectedDate];
    let rawDay: LiturgicalDay;

    if (customDays[selectedDate]) {
      rawDay = customDays[selectedDate];
    } else if (officialDay && officialDay.liturgia_palabra?.primera_lectura?.texto) {
      const mergedColor = (officialDay.color as LiturgicalColor) || baseDay.color;
      const mergedTiempo = officialDay.tiempo_liturgico || baseDay.tiempo_liturgico;
      const mergedTitulo = officialDay.titulo_celebracion || baseDay.titulo_celebracion || '';
      const mergedPalabra = officialDay.liturgia_palabra || baseDay.liturgia_palabra;
      rawDay = {
        ...baseDay,
        ...officialDay,
        fecha: selectedDate,
        color: mergedColor,
        tiempo_liturgico: mergedTiempo,
        titulo_celebracion: mergedTitulo,
        celebracion: mergedTitulo,
        liturgia_palabra: mergedPalabra,
        reflexion_homiletica:
          compiledHomilies[selectedDate] || officialDay.reflexion_homiletica || baseDay.reflexion_homiletica,
        fuente_oficial: 'Misal Romano y Leccionario Oficial de México (CEM)',
        cantos_sugeridos: getSuggestedChantsForDay(
          mergedTiempo,
          mergedColor,
          mergedTitulo,
          mergedPalabra,
          selectedDate
        ),
      };
    } else {
      rawDay = {
        ...baseDay,
        reflexion_homiletica: compiledHomilies[selectedDate] || baseDay.reflexion_homiletica,
      };
    }

    const { day: perfectedDay, audit } = autoCorrectLiturgicalDay(rawDay, { region: 'mx' });

    if (lang === 'en') {
      const enPropers = getEnglishMissalPropers(perfectedDay);
      const mergedWord =
        usccbDay && usccbDay.liturgia_palabra?.evangelio?.texto
          ? {
              ...perfectedDay.liturgia_palabra,
              ...usccbDay.liturgia_palabra,
              evangelio: {
                ...perfectedDay.liturgia_palabra.evangelio,
                ...usccbDay.liturgia_palabra.evangelio,
                aclamacion:
                  usccbDay.liturgia_palabra.evangelio?.aclamacion ||
                  enPropers.aclamacion_evangelio,
              },
            }
          : {
              ...perfectedDay.liturgia_palabra,
              evangelio: {
                ...perfectedDay.liturgia_palabra.evangelio,
                aclamacion: enPropers.aclamacion_evangelio,
              },
            };

      return {
        currentDay: {
          ...perfectedDay,
          titulo_celebracion: usccbDay?.titulo_celebracion || perfectedDay.titulo_celebracion,
          celebracion: usccbDay?.titulo_celebracion || perfectedDay.celebracion,
          fuente_oficial: 'Roman Missal & Lectionary · USCCB (NABRE)',
          antifona_entrada: enPropers.antifona_entrada,
          oracion_colecta: enPropers.oracion_colecta,
          oracion_ofrendas: enPropers.oracion_ofrendas,
          antifona_comunion: enPropers.antifona_comunion,
          oracion_comunion: enPropers.oracion_comunion,
          liturgia_palabra: mergedWord,
          cantos_sugeridos: getSuggestedChantsForDay(
            perfectedDay.tiempo_liturgico,
            perfectedDay.color,
            usccbDay?.titulo_celebracion || perfectedDay.titulo_celebracion || '',
            mergedWord,
            selectedDate,
            'en'
          ),
        },
        ceremonieroAudit: audit,
      };
    }

    return { currentDay: perfectedDay, ceremonieroAudit: audit };
  }, [selectedDate, customDays, officialMissalDays, usccbDays, compiledHomilies, lang]);

  const handleUpdateDay = (updated: LiturgicalDay) => {
    setCustomDays((prev) => ({ ...prev, [updated.fecha]: updated }));
    saveLiturgicalDayToCache(updated);
  };

  // Vista independiente limpia para /sembrando y /allende
  if (isParishionerMode) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] text-[#231F20]">
        <BoletinView
          day={currentDay}
          onOpenImpresor={() => {
            setIsParishionerMode(false);
            setActiveView('impresor');
          }}
          isStandaloneParishioner
          onExitStandalone={() => {
            window.history.replaceState(null, '', '/');
            setIsParishionerMode(false);
          }}
        />
      </div>
    );
  }

  const luxTheme = getLiturgicalLuxTheme(currentDay.color);
  const isSacramentActive = SACRAMENT_VIEWS.includes(activeView as SacramentoType);

  return (
    <div
      className={`min-h-screen flex flex-col font-sans selection:bg-[#C89F4D]/30 selection:text-[#2A1E10] transition-colors duration-300 ${
        isVigiliaMode ? 'lux-vigilia' : 'lux-vellum-bg text-[#2D2926]'
      }`}
    >
      <Navbar
        currentDay={currentDay}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        onGoHome={() => setActiveView('misa')}
        onOpenAtril={() => setIsAtrilOpen(true)}
        onOpenImpresor={() => setActiveView('impresor')}
        isVigiliaMode={isVigiliaMode}
        onToggleVigiliaMode={handleToggleVigilia}
        lang={lang}
        onChangeLang={handleChangeLang}
      />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar
          activeView={activeView}
          onSelectView={setActiveView}
          isOpenMobile={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
          liturgicalColor={currentDay.color}
        />

        <main className="flex-1 px-1.5 py-3 sm:p-6 lg:p-8 pb-24 lg:pb-10 overflow-y-auto max-w-5xl w-full">
          {activeView === 'misa' && (
            <MisaView
              day={currentDay}
              onUpdateDay={handleUpdateDay}
              onOpenAtril={() => setIsAtrilOpen(true)}
              onOpenImpresor={() => setActiveView('impresor')}
              onOpenCeremoniero={() => setIsCeremonieroOpen(true)}
              ceremonieroAudit={ceremonieroAudit}
              region={lang === 'en' ? 'us' : 'mx'}
              lang={lang}
              isVigiliaMode={isVigiliaMode}
            />
          )}

          {activeView === 'ordinario' && (
            <OrdinarioView
              onOpenImpresor={() => setActiveView('impresor')}
              defaultLang={lang}
              isVigiliaMode={isVigiliaMode}
            />
          )}

          {activeView === 'semana-santa' && <SemanaSantaView />}

          {isSacramentActive && (
            <SacramentosView
              initialType={activeView as SacramentoType}
              onOpenImpresor={() => setActiveView('impresor')}
              lang={lang}
              isVigiliaMode={isVigiliaMode}
            />
          )}

          {activeView === 'cancionero' && (
            <CancioneroView
              currentDay={currentDay}
              onOpenImpresor={() => setActiveView('impresor')}
              lang={lang}
              isVigiliaMode={isVigiliaMode}
            />
          )}

          {activeView === 'boletin' && (
            <BoletinView
              day={currentDay}
              onOpenImpresor={() => setActiveView('impresor')}
            />
          )}

          {activeView === 'impresor' && <ImpresorView day={currentDay} region="mx" />}
        </main>
      </div>

      {/* Barra de Navegación Inferior Nativa para iPhone / Celular */}
      <nav
        aria-label="Navegación rápida móvil"
        className="lg:hidden no-print fixed bottom-0 inset-x-0 z-40 border-t border-[#C89F4D]/45 backdrop-blur-md"
        style={{
          background: 'rgba(16, 19, 30, 0.96)',
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        <div className="grid grid-cols-5 h-16 max-w-md mx-auto">
          {[
            { id: 'misa' as ActiveView, label: 'Misa', icon: BookOpen, active: activeView === 'misa' },
            { id: 'ordinario' as ActiveView, label: 'Ordinario', icon: Scroll, active: activeView === 'ordinario' },
            { id: 'bautismo' as ActiveView, label: 'Ritos', icon: Cross, active: isSacramentActive || activeView === 'semana-santa' },
            { id: 'cancionero' as ActiveView, label: 'Cantoral', icon: Music, active: activeView === 'cancionero' },
            { id: 'boletin' as ActiveView, label: 'Sembrando', icon: Newspaper, active: activeView === 'boletin' },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveView(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex flex-col items-center justify-center gap-1 transition cursor-pointer"
                style={{
                  color: tab.active ? luxTheme.goldSoft : '#A79B86',
                }}
              >
                <Icon size={18} strokeWidth={tab.active ? 2.4 : 1.8} />
                <span className="text-[10px] font-bold tracking-wide">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modales útiles y 100% funcionales */}
      <AtrilModal
        day={currentDay}
        isOpen={isAtrilOpen}
        onClose={() => setIsAtrilOpen(false)}
        lang={lang}
        initialVigilia={isVigiliaMode}
      />
      <CeremonieroDrawer
        isOpen={isCeremonieroOpen}
        onClose={() => setIsCeremonieroOpen(false)}
        audit={ceremonieroAudit}
        day={currentDay}
      />
    </div>
  );
}

export default App;
