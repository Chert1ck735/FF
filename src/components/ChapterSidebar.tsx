import { Filter, RotateCcw, Search, X } from 'lucide-react';
import { CHAPTER_TOC } from '../data/worldContentData';
import type {
  AssetTier,
  BiomeId,
  EquipmentSlotId,
  SectionChapterId,
} from '../utils/conceptSpecs';

interface ChapterSidebarProps {
  activeSectionFilter: SectionChapterId | 'all';
  activeTier: AssetTier | 'all';
  activeSlot: EquipmentSlotId;
  activeBiome: BiomeId;
  searchQuery: string;
  onChangeSectionFilter: (section: SectionChapterId | 'all') => void;
  onChangeTier: (tier: AssetTier | 'all') => void;
  onChangeSlot: (slot: EquipmentSlotId) => void;
  onChangeBiome: (biome: BiomeId) => void;
  onChangeSearch: (query: string) => void;
  onResetFilters: () => void;
  onJumpToAnchor: (anchor: string) => void;
}

const TIER_OPTIONS: Array<{ id: AssetTier | 'all'; label: string }> = [
  { id: 'all', label: 'Все тиры' },
  { id: 'T0', label: 'T0 (Старт)' },
  { id: 'T1', label: 'T1 (Кора/трава)' },
  { id: 'T2', label: 'T2 (Кожа/железо)' },
  { id: 'T3', label: 'T3 (Техника)' },
  { id: 'Мир', label: 'Мир / Биом' },
];

const SLOT_OPTIONS: Array<{ id: EquipmentSlotId; label: string }> = [
  { id: 'all', label: 'Любой слот' },
  { id: 'helmet', label: 'Голова (helmet)' },
  { id: 'chest', label: 'Торс/плечи (chest)' },
  { id: 'gloves', label: 'Руки (gloves)' },
  { id: 'pants', label: 'Ноги (pants)' },
  { id: 'boots', label: 'Обувь (boots)' },
  { id: 'back', label: 'Спина (back)' },
];

const BIOME_OPTIONS: Array<{ id: BiomeId; label: string }> = [
  { id: 'all', label: 'Все биомы' },
  { id: 'pine-hills', label: 'Сосновый Взгорок' },
  { id: 'coast', label: 'Тихие Отмели' },
  { id: 'quarry-peaks', label: 'Ржавые Карьеры' },
  { id: 'reed-swamp', label: 'Рясковые Топи' },
  { id: 'ash-craters', label: 'Пепельные Воронки' },
  { id: 'scrap-glade', label: 'Железная Просека' },
];

export function ChapterSidebar({
  activeSectionFilter,
  activeTier,
  activeSlot,
  activeBiome,
  searchQuery,
  onChangeSectionFilter,
  onChangeTier,
  onChangeSlot,
  onChangeBiome,
  onChangeSearch,
  onResetFilters,
  onJumpToAnchor,
}: ChapterSidebarProps) {
  const hasFilters =
    activeSectionFilter !== 'all' ||
    activeTier !== 'all' ||
    activeSlot !== 'all' ||
    activeBiome !== 'all' ||
    searchQuery.trim().length > 0;

  return (
    <aside
      aria-label="Оглавление и фильтры ассетов"
      className="w-full shrink-0 space-y-5 xl:sticky xl:top-16 xl:w-[290px] xl:self-start no-print"
    >
      <div className="rounded-lg border border-[#E2DED5] bg-white p-4">
        <div className="flex items-center justify-between border-b border-[#EAE6DC] pb-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#1C1917] uppercase">
            <Filter className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
            Фильтры книги
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#9A3412] hover:underline"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Сбросить
            </button>
          )}
        </div>

        <div className="mt-3 space-y-3">
          <div>
            <label htmlFor="global-search" className="block text-[11px] font-semibold text-[#57534E]">
              Поиск (ID, предмет, материал)
            </label>
            <div className="relative mt-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#78716C]"
                aria-hidden="true"
              />
              <input
                id="global-search"
                type="text"
                value={searchQuery}
                onChange={(e) => onChangeSearch(e.target.value)}
                placeholder="OU-03, свинья, медь..."
                className="w-full rounded border border-[#D6D1C7] bg-[#FAF9F6] py-1.5 pr-7 pl-8 text-xs text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#9A3412] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onChangeSearch('')}
                  aria-label="Очистить поиск"
                  className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-[#78716C] hover:text-[#1C1917]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 xl:grid-cols-1">
            <div>
              <label htmlFor="filter-tier" className="block text-[11px] font-semibold text-[#57534E]">
                Тир прогрессии
              </label>
              <select
                id="filter-tier"
                value={activeTier}
                onChange={(e) => onChangeTier(e.target.value as AssetTier | 'all')}
                className="mt-1 w-full rounded border border-[#D6D1C7] bg-[#FAF9F6] px-2.5 py-1.5 text-xs text-[#1C1917] focus:border-[#9A3412] focus:outline-none"
              >
                {TIER_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-slot" className="block text-[11px] font-semibold text-[#57534E]">
                Слот экипировки
              </label>
              <select
                id="filter-slot"
                value={activeSlot}
                onChange={(e) => onChangeSlot(e.target.value as EquipmentSlotId)}
                className="mt-1 w-full rounded border border-[#D6D1C7] bg-[#FAF9F6] px-2.5 py-1.5 text-xs text-[#1C1917] focus:border-[#9A3412] focus:outline-none"
              >
                {SLOT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-biome" className="block text-[11px] font-semibold text-[#57534E]">
                Биом мира
              </label>
              <select
                id="filter-biome"
                value={activeBiome}
                onChange={(e) => onChangeBiome(e.target.value as BiomeId)}
                className="mt-1 w-full rounded border border-[#D6D1C7] bg-[#FAF9F6] px-2.5 py-1.5 text-xs text-[#1C1917] focus:border-[#9A3412] focus:outline-none"
              >
                {BIOME_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <nav
        aria-label="Оглавление 00–12"
        className="rounded-lg border border-[#E2DED5] bg-white p-4"
      >
        <div className="flex items-center justify-between border-b border-[#EAE6DC] pb-2">
          <span className="text-xs font-bold tracking-wide text-[#1C1917] uppercase">
            Оглавление (00–12)
          </span>
          {activeSectionFilter !== 'all' && (
            <button
              type="button"
              onClick={() => onChangeSectionFilter('all')}
              className="cursor-pointer text-[11px] font-semibold text-[#9A3412] hover:underline"
            >
              Показать все
            </button>
          )}
        </div>

        <ol className="mt-2.5 grid grid-cols-2 gap-1 sm:grid-cols-3 xl:grid-cols-1">
          {CHAPTER_TOC.map((item) => {
            const isSelected = activeSectionFilter === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    onJumpToAnchor(item.anchor.replace('#', ''));
                  }}
                  className={`flex w-full cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-left text-xs transition-colors ${
                    isSelected
                      ? 'bg-[#9A3412]/10 font-semibold text-[#9A3412]'
                      : 'text-[#44403C] hover:bg-[#FAF8F4] hover:text-[#1C1917]'
                  }`}
                >
                  <span className="font-mono text-[11px] font-semibold text-[#78716C] tabular-nums">
                    {item.number}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </aside>
  );
}
