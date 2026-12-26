import React, { useState, useMemo, useEffect } from 'react';
import { Menu } from 'lucide-react';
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
import { PadreProDrawer } from './components/views/PadreProDrawer';
import { BibliotecarioModal } from './components/views/BibliotecarioModal';
import { CeremonieroDrawer } from './components/views/CeremonieroDrawer';
import { getLiturgicalDay } from './data/liturgyData';
import { getSuggestedChantsForDay } from './utils/musicSelector';
import { LiturgicalDay, LiturgicalColor, SacramentoType } from './types/liturgia';
import { getCachedLiturgicalDay, saveLiturgicalDayToCache, isDayGeneric } from './utils/liturgicalCache';
import { autoCorrectLiturgicalDay } from './utils/ceremonieroEngine';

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

export function App() {
  const [selectedDate, setSelectedDate] = useState<string>(() => getLocalMonterreyIsoDate());
  const [isParishionerMode, setIsParishionerMode] = useState<boolean>(() => detectParishionerRoute());

  const [customDays, setCustomDays] = useState<Record<string, LiturgicalDay>>({});
  const [officialMissalDays, setOfficialMissalDays] = useState<Record<string, Partial<LiturgicalDay>>>({});
  const [region, setRegion] = useState<string>('mx');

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
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onHashOrPop = () => setIsParishionerMode(detectParishionerRoute());
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem('liturgia_pro_cached_days_v1');
        window.localStorage.removeItem('liturgia_pro_cached_days_v2');
      }
    } catch (_) {}
  }, []);

  useEffect(() => {
    let isMounted = true;
    getCachedLiturgicalDay(selectedDate).then(cached => {
      if (isMounted && cached && !isDayGeneric(cached)) {
        setCustomDays(prev => ({
          ...prev,
          [selectedDate]: cached
        }));
      }
    });
    return () => { isMounted = false; };
  }, [selectedDate]);

  const { currentDay, ceremonieroAudit } = useMemo(() => {
    const baseDay = getLiturgicalDay(selectedDate);
    const officialDay = officialMissalDays[selectedDate];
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
      rawDay = baseDay;
    }

    const { day: perfectedDay, audit } = autoCorrectLiturgicalDay(rawDay, { region });
    return { currentDay: perfectedDay, ceremonieroAudit: audit };
  }, [selectedDate, customDays, officialMissalDays, region]);

  const handleUpdateDay = (updated: LiturgicalDay) => {
    setCustomDays(prev => ({
      ...prev,
      [updated.fecha]: updated
    }));
    saveLiturgicalDayToCache(updated);
  };

  const [activeView, setActiveView] = useState<ActiveView>('misa');

  const [isAtrilOpen, setIsAtrilOpen] = useState(false);
  const [isPadreProOpen, setIsPadreProOpen] = useState(false);
  const [isBibliotecarioOpen, setIsBibliotecarioOpen] = useState(false);
  const [isCeremonieroOpen, setIsCeremonieroOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Vista limpia móvil directa para feligreses vía WhatsApp (/allende, #allende o ?boletin=allende)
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

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#2D2926] flex flex-col font-sans selection:bg-[#800020]/20 selection:text-[#800020]">
      <Navbar
        currentDay={currentDay}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        onOpenAtril={() => setIsAtrilOpen(true)}
        onOpenImpresor={() => setActiveView('impresor')}
        onOpenBibliotecario={() => setIsBibliotecarioOpen(true)}
        onTogglePadrePro={() => setIsPadreProOpen(!isPadreProOpen)}
        isPadreProOpen={isPadreProOpen}
        region={region}
        onRegionChange={setRegion}
      />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar
          activeView={activeView}
          onSelectView={setActiveView}
          isOpenMobile={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-5xl">
          <div className="lg:hidden flex items-center justify-between mb-4 bg-[#F0EDE6] p-3 rounded-md border border-[#D9D1C3] shadow-xs no-print">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-[#2D2926] hover:text-[#800020]"
            >
              <Menu size={16} />
              <span>Menú Litúrgico</span>
            </button>
            <span className="text-[11px] font-serif italic text-[#800020] bg-[#F9F7F2] px-2 py-0.5 rounded border border-[#D9D1C3]">
              {currentDay.tiempo_liturgico}
            </span>
          </div>

          {activeView === 'misa' && (
            <MisaView
              day={currentDay}
              onUpdateDay={handleUpdateDay}
              onOpenAtril={() => setIsAtrilOpen(true)}
              onOpenImpresor={() => setActiveView('impresor')}
              onOpenCeremoniero={() => setIsCeremonieroOpen(true)}
              ceremonieroAudit={ceremonieroAudit}
              region={region}
            />
          )}

          {activeView === 'ordinario' && (
            <OrdinarioView onOpenImpresor={() => setActiveView('impresor')} />
          )}

          {activeView === 'semana-santa' && (
            <SemanaSantaView />
          )}

          {(['bautismo', 'primeracomunion', 'confirmacion', 'matrimonio', 'reconciliacion', 'uncion', 'orden', 'xvanos', 'exequias'] as SacramentoType[]).includes(activeView as SacramentoType) && (
            <SacramentosView
              initialType={activeView as SacramentoType}
              onOpenImpresor={() => setActiveView('impresor')}
            />
          )}

          {activeView === 'cancionero' && (
            <CancioneroView onOpenImpresor={() => setActiveView('impresor')} />
          )}

          {activeView === 'boletin' && (
            <BoletinView
              day={currentDay}
              onOpenImpresor={() => setActiveView('impresor')}
            />
          )}

          {activeView === 'impresor' && (
            <ImpresorView
              day={currentDay}
              region={region}
            />
          )}
        </main>
      </div>

      <AtrilModal
        day={currentDay}
        isOpen={isAtrilOpen}
        onClose={() => setIsAtrilOpen(false)}
      />

      <PadreProDrawer
        isOpen={isPadreProOpen}
        onClose={() => setIsPadreProOpen(false)}
        currentDay={currentDay}
      />

      <BibliotecarioModal
        isOpen={isBibliotecarioOpen}
        onClose={() => setIsBibliotecarioOpen(false)}
        currentDay={currentDay}
        onApplyDay={handleUpdateDay}
        region={region}
      />

      <CeremonieroDrawer
        isOpen={isCeremonieroOpen}
        onClose={() => setIsCeremonieroOpen(false)}
        day={currentDay}
        auditReport={ceremonieroAudit}
      />
    </div>
  );
}

export default App;
