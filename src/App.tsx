import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ArmorSetsGallery } from './components/ArmorSetsGallery';
import { BaseHeroTurnaround } from './components/BaseHeroTurnaround';
import { ConceptSheetCard } from './components/ConceptSheetCard';
import { HeroOverview } from './components/HeroOverview';
import { LightboxModal } from './components/LightboxModal';
import { MaterialLibrary } from './components/MaterialLibrary';
import { ScaleLineupDiagram } from './components/ScaleLineupDiagram';
import { TopBar, type AppPageMode } from './components/TopBar';
import { ARMOR_CATALOG_ROWS } from './data/armorCatalog';
import { CATEGORY_TABS, CONCEPT_SHEETS } from './data/conceptSheets';
import {
  filterConceptSheets,
  getAdjacentSheetId,
  getCategoryCounts,
  type ConceptCategory,
} from './utils/conceptSpecs';

function getInitialPageMode(): AppPageMode {
  if (typeof window === 'undefined') return 'bible';
  if (window.location.hash === '#armor' || window.location.search.includes('view=armor')) {
    return 'armor';
  }
  return 'bible';
}

export default function App() {
  const [pageMode, setPageMode] = useState<AppPageMode>(getInitialPageMode);
  const [activeCategory, setActiveCategory] = useState<ConceptCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxSheetId, setLightboxSheetId] = useState<string | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#armor') {
        setPageMode('armor');
      } else if (window.location.hash === '#top' || window.location.hash === '') {
        setPageMode('bible');
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openArmorPage = () => {
    setPageMode('armor');
    window.history.replaceState(null, '', '#armor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBiblePage = () => {
    setPageMode('bible');
    window.history.replaceState(null, '', '#top');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const counts = useMemo(() => getCategoryCounts(CONCEPT_SHEETS), []);
  const filteredSheets = useMemo(
    () => filterConceptSheets(CONCEPT_SHEETS, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  const lightboxSheet = useMemo(
    () => CONCEPT_SHEETS.find((s) => s.id === lightboxSheetId) ?? null,
    [lightboxSheetId]
  );

  const handleScrollTo = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectSheetFromLineup = (sheetId: string) => {
    openBiblePage();
    setActiveCategory('all');
    setSearchQuery('');
    window.setTimeout(() => {
      handleScrollTo(sheetId);
    }, 50);
  };

  const handleNavigateLightbox = (direction: 'prev' | 'next') => {
    if (!lightboxSheetId) return;
    const pool = filteredSheets.length > 0 ? filteredSheets : CONCEPT_SHEETS;
    const nextId = getAdjacentSheetId(pool, lightboxSheetId, direction);
    if (nextId) {
      setLightboxSheetId(nextId);
    }
  };

  const totalArmorSets = useMemo(
    () => ARMOR_CATALOG_ROWS.reduce((sum, row) => sum + row.sets.length, 0),
    []
  );
  const totalProductionSheets = CONCEPT_SHEETS.length + ARMOR_CATALOG_ROWS.length;

  if (pageMode === 'armor') {
    return <ArmorSetsGallery isStandalonePage onOpenBibleView={openBiblePage} />;
  }

  return (
    <div className="min-h-screen bg-[#F4F5F6] text-[#18181B]">
      <TopBar
        pageMode={pageMode}
        totalArmorSets={totalArmorSets}
        onChangePageMode={(mode) => (mode === 'armor' ? openArmorPage() : openBiblePage())}
        onSelectCategory={setActiveCategory}
        onJumpToScale={() => handleScrollTo('scale-lineup')}
      />

      <main>
        <HeroOverview
          totalSheets={totalProductionSheets}
          totalArmorSets={totalArmorSets}
          onExploreSheets={() => handleScrollTo('concept-sheets')}
          onJumpToTurnaround={() => handleScrollTo('hero-turnaround')}
          onOpenArmorPages={openArmorPage}
          onOpenPanoramaLightbox={() => setLightboxSheetId('sheet-biomes-events')}
        />

        <BaseHeroTurnaround />

        <ArmorSetsGallery onOpenArmorPage={openArmorPage} />

        <ScaleLineupDiagram onSelectSheet={handleSelectSheetFromLineup} />

        <section
          id="concept-sheets"
          aria-labelledby="concept-sheets-heading"
          className="mx-auto max-w-[1360px] scroll-mt-20 px-6 py-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium text-zinc-500">
                Производственные листы · Ортогонали · Модули · Материалы
              </p>
              <h2
                id="concept-sheets-heading"
                className="mt-1 text-3xl font-bold tracking-tight text-zinc-900"
              >
                Каталог 2D-концептов для 3D-моделирования
              </h2>
            </div>

            <div className="relative w-full max-w-xs no-print">
              <label htmlFor="concept-search" className="sr-only">
                Поиск по листам концептов
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                id="concept-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск: плот, ноутбук, свинья..."
                className="w-full rounded-lg border border-zinc-300 bg-white py-2 pr-9 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Очистить поиск"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded p-0.5 text-zinc-400 hover:text-zinc-700"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Фильтр разделов концепт-бука"
            className="mt-5 flex flex-wrap items-center gap-1.5 rounded-lg bg-zinc-200/70 p-1.5 no-print"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    isActive
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {tab.label} ({counts[tab.id]})
                </button>
              );
            })}
          </div>

          {filteredSheets.length === 0 ? (
            <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-12 text-center">
              <p className="text-base font-semibold text-zinc-900">
                Ничего не найдено по запросу «{searchQuery}»
              </p>
              <p className="mt-1 text-sm text-zinc-600">
                Попробуйте сбросить фильтр или ввести другое слово (например: броня, голем, генератор).
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 cursor-pointer rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
              >
                Сбросить фильтр
              </button>
            </div>
          ) : (
            <div className="mt-6 space-y-6">
              {filteredSheets.map((sheet) => (
                <ConceptSheetCard
                  key={sheet.id}
                  sheet={sheet}
                  onOpenLightbox={(id) => setLightboxSheetId(id)}
                />
              ))}
            </div>
          )}
        </section>

        <MaterialLibrary />
      </main>

      <footer className="mt-8 border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-3 px-6 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>PROJECT A · 2D Concept Bible & 3D Production Specification</p>
          <p>Стиль-ориентир: Tree of Life 2 / Oddria · Hand-Painted PBR</p>
        </div>
      </footer>

      <LightboxModal
        sheet={lightboxSheet}
        onClose={() => setLightboxSheetId(null)}
        onNavigate={handleNavigateLightbox}
      />
    </div>
  );
}
