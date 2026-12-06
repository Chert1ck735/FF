import { useEffect, useMemo, useState } from 'react';
import { ArmorSetsGallery } from './components/ArmorSetsGallery';
import { AssetSectionsGrid } from './components/AssetSectionsGrid';
import { AssumptionsSection } from './components/AssumptionsSection';
import { BaseHeroTurnaround } from './components/BaseHeroTurnaround';
import { ChapterSidebar } from './components/ChapterSidebar';
import { CoverAuditSection } from './components/CoverAuditSection';
import { LightboxModal, type LightboxPayload } from './components/LightboxModal';
import { MasterAssetTable } from './components/MasterAssetTable';
import { ScaleLineupDiagram } from './components/ScaleLineupDiagram';
import { StyleGuideSection } from './components/StyleGuideSection';
import { TopBar, type AppPageMode } from './components/TopBar';
import { OUTFITS_CATALOG } from './data/armorCatalog';
import {
  BODY_TRIAL_PLANS,
  HERO_FACE_STEP1,
  HERO_REDHEAD_BODY_TRANSFER,
} from './data/characterPassportData';
import { STYLE_REFERENCE_ASSETS } from './data/styleGuideData';
import { ALL_WORLD_ASSETS } from './data/worldContentData';
import {
  filterUnifiedAssets,
  type AssetTier,
  type BiomeId,
  type EquipmentSlotId,
  type SectionChapterId,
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
  const [activeSectionFilter, setActiveSectionFilter] = useState<SectionChapterId | 'all'>('all');
  const [activeTier, setActiveTier] = useState<AssetTier | 'all'>('all');
  const [activeSlot, setActiveSlot] = useState<EquipmentSlotId>('all');
  const [activeBiome, setActiveBiome] = useState<BiomeId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [lightboxItem, setLightboxItem] = useState<LightboxPayload | null>(null);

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

  const handleJumpToAnchor = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResetFilters = () => {
    setActiveSectionFilter('all');
    setActiveTier('all');
    setActiveSlot('all');
    setActiveBiome('all');
    setSearchQuery('');
  };

  const filteredWorldAssets = useMemo(
    () =>
      filterUnifiedAssets(ALL_WORLD_ASSETS, {
        section: activeSectionFilter,
        tier: activeTier,
        biome: activeBiome,
        query: searchQuery,
      }),
    [activeSectionFilter, activeTier, activeBiome, searchQuery]
  );

  if (pageMode === 'armor') {
    return (
      <ArmorSetsGallery
        isStandalonePage
        onOpenBibleView={openBiblePage}
        onOpenLightbox={setLightboxItem}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#1C1917]">
      <TopBar
        pageMode={pageMode}
        totalArmorSets={OUTFITS_CATALOG.length}
        onChangePageMode={(mode) => (mode === 'armor' ? openArmorPage() : openBiblePage())}
        onJumpToSection={handleJumpToAnchor}
      />

      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-7 sm:px-8 xl:flex-row">
        <ChapterSidebar
          activeSectionFilter={activeSectionFilter}
          activeTier={activeTier}
          activeSlot={activeSlot}
          activeBiome={activeBiome}
          searchQuery={searchQuery}
          onChangeSectionFilter={setActiveSectionFilter}
          onChangeTier={setActiveTier}
          onChangeSlot={setActiveSlot}
          onChangeBiome={setActiveBiome}
          onChangeSearch={setSearchQuery}
          onResetFilters={handleResetFilters}
          onJumpToAnchor={handleJumpToAnchor}
        />

        <main className="min-w-0 flex-1 space-y-8">
          <CoverAuditSection
            totalOutfits={OUTFITS_CATALOG.length}
            totalWorldAssets={ALL_WORLD_ASSETS.length}
            readyImagesCount={
              STYLE_REFERENCE_ASSETS.length +
              (HERO_FACE_STEP1.imageSrc ? 1 : 0) +
              BODY_TRIAL_PLANS.filter((b) => Boolean(b.imageSrc)).length +
              (HERO_REDHEAD_BODY_TRANSFER.imageSrc ? 1 : 0)
            }
            onJumpToHero={() => handleJumpToAnchor('body-builds-step2')}
            onJumpToStyle={() => handleJumpToAnchor('style-guide')}
          />

          <StyleGuideSection onOpenLightbox={setLightboxItem} />

          <BaseHeroTurnaround onOpenLightbox={setLightboxItem} />

          <ArmorSetsGallery
            externalTierFilter={activeTier === 'Мир' ? 'all' : activeTier}
            externalSlotFilter={activeSlot}
            externalBiomeFilter={activeBiome}
            externalSearchQuery={searchQuery}
            onOpenArmorPage={openArmorPage}
            onOpenLightbox={setLightboxItem}
          />

          <ScaleLineupDiagram
            onSelectAsset={(assetId, sectionId) => {
              if (sectionId === 'character') {
                handleJumpToAnchor('hero-turnaround');
              } else {
                handleJumpToAnchor(`asset-${assetId}`);
              }
            }}
          />

          <AssetSectionsGrid
            assets={filteredWorldAssets}
            activeSectionFilter={activeSectionFilter}
            onOpenLightbox={setLightboxItem}
          />

          <MasterAssetTable />

          <AssumptionsSection />
        </main>
      </div>

      <footer className="mt-10 border-t border-[#E2DED5] bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-3 px-5 py-6 text-xs text-[#57534E] sm:flex-row sm:items-center sm:px-8">
          <p>PROJECT A · Концепт-бук и производственное ТЗ для 3D</p>
          <p>Простая стилизованная инди-графика · Паспорт героя CH-01 (1.75 м · 5.5H)</p>
        </div>
      </footer>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
