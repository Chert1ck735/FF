import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Search,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ARMOR_CATALOG_ROWS } from '../data/armorCatalog';
import {
  ARMOR_FILTER_TABS,
  ROWS_PER_ARMOR_PAGE,
  filterArmorRows,
  getAdjacentArmorRowId,
  getArmorFilterSetCounts,
  paginateArmorRows,
  type ArmorFilterId,
  type ArmorRowSpec,
  type ArmorTierCode,
} from '../utils/armorCatalogSpecs';

interface ArmorSetsGalleryProps {
  isStandalonePage?: boolean;
  onOpenBibleView?: () => void;
}

const TIER_BADGE_CLASS: Record<ArmorTierCode, string> = {
  T0: 'bg-zinc-100 text-zinc-700 border-zinc-200',
  T1: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  T2: 'bg-amber-50 text-amber-800 border-amber-200',
  T3: 'bg-sky-50 text-sky-800 border-sky-200',
};

const SLOT_LABELS: Array<{
  key: keyof ArmorRowSpec['sets'][number]['slots'];
  label: string;
}> = [
  { key: 'helmet', label: 'Шлем' },
  { key: 'chest', label: 'Нагрудник' },
  { key: 'gloves', label: 'Перчатки' },
  { key: 'pants', label: 'Штаны' },
  { key: 'boots', label: 'Обувь' },
  { key: 'back', label: 'Спина' },
];

export function ArmorSetsGallery({
  isStandalonePage = false,
  onOpenBibleView,
}: ArmorSetsGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<ArmorFilterId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [inspectRowId, setInspectRowId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const counts = useMemo(() => getArmorFilterSetCounts(ARMOR_CATALOG_ROWS), []);
  const filteredRows = useMemo(
    () => filterArmorRows(ARMOR_CATALOG_ROWS, activeFilter, searchQuery),
    [activeFilter, searchQuery]
  );

  const pagination = useMemo(
    () => paginateArmorRows(filteredRows, page, ROWS_PER_ARMOR_PAGE),
    [filteredRows, page]
  );

  const inspectRow = useMemo(
    () => ARMOR_CATALOG_ROWS.find((row) => row.id === inspectRowId) ?? null,
    [inspectRowId]
  );

  const handleFilterChange = (nextFilter: ArmorFilterId) => {
    setActiveFilter(nextFilter);
    setPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    const el = document.getElementById('armor-gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigateInspect = (direction: 'prev' | 'next') => {
    if (!inspectRowId) return;
    const pool = filteredRows.length > 0 ? filteredRows : ARMOR_CATALOG_ROWS;
    const nextId = getAdjacentArmorRowId(pool, inspectRowId, direction);
    if (nextId) {
      setInspectRowId(nextId);
      setZoom(1);
    }
  };

  useEffect(() => {
    if (!inspectRowId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInspectRowId(null);
      } else if (e.key === 'ArrowLeft') {
        handleNavigateInspect('prev');
      } else if (e.key === 'ArrowRight') {
        handleNavigateInspect('next');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section
      id="armor-gallery"
      aria-labelledby="armor-gallery-heading"
      className="mx-auto max-w-[1360px] scroll-mt-20 px-6 py-8"
    >
      <div className="rounded-xl border border-zinc-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-5 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-medium text-zinc-500">
                Каталог экипировки · По 3 набора в одном ряду · Стиль Tree of Life 2
              </p>
              {isStandalonePage && onOpenBibleView && (
                <button
                  type="button"
                  onClick={onOpenBibleView}
                  className="cursor-pointer rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
                >
                  ← К полной библии
                </button>
              )}
            </div>
            <h2
              id="armor-gallery-heading"
              className="mt-1.5 text-3xl font-bold tracking-tight text-zinc-900"
            >
              Страницы наборов брони ({counts.all} комплект · {ARMOR_CATALOG_ROWS.length} рядов)
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm text-zinc-600">
              Листайте страницы и рассматривайте детали каждого ряда: сохранённые 3 базовых тира,
              трусы с живой курицей, сломанный рог викинга, одиночные наплечники, корсары, кузнец,
              бочка-генератор, байкер и звёздная руда.
            </p>
          </div>

          <div className="relative w-full max-w-xs no-print">
            <label htmlFor="armor-search" className="sr-only">
              Поиск по наборам брони
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
            <input
              id="armor-search"
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Поиск: курица, рог, пират, байкер..."
              className="w-full rounded-lg border border-zinc-300 bg-white py-2 pr-9 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Очистить поиск брони"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded p-0.5 text-zinc-400 hover:text-zinc-700"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center no-print">
          <div
            role="tablist"
            aria-label="Фильтр наборов брони"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-zinc-100 p-1.5"
          >
            {ARMOR_FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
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

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-xs text-zinc-500 tabular-nums">
              Страница {pagination.currentPage} из {pagination.totalPages}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => handlePageChange(Math.max(1, pagination.currentPage - 1))}
                disabled={pagination.currentPage <= 1}
                aria-label="Предыдущая страница брони"
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Назад
              </button>
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => handlePageChange(pageNum)}
                  aria-label={`Страница ${pageNum}`}
                  aria-current={pageNum === pagination.currentPage ? 'page' : undefined}
                  className={`h-8 min-w-8 cursor-pointer rounded-lg border px-2 font-mono text-xs font-semibold tabular-nums transition-colors ${
                    pageNum === pagination.currentPage
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
              <button
                type="button"
                onClick={() =>
                  handlePageChange(Math.min(pagination.totalPages, pagination.currentPage + 1))
                }
                disabled={pagination.currentPage >= pagination.totalPages}
                aria-label="Следующая страница брони"
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Вперёд
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {pagination.items.length === 0 ? (
          <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-10 text-center">
            <p className="text-base font-semibold text-zinc-900">
              По запросу «{searchQuery}» ничего не найдено
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('all');
                setSearchQuery('');
                setPage(1);
              }}
              className="mt-4 cursor-pointer rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
            >
              Показать все наборы ({counts.all})
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-8" data-testid="armor-rows-list">
            {pagination.items.map((row) => (
              <article
                key={row.id}
                aria-labelledby={`${row.id}-title`}
                className="overflow-hidden rounded-xl border border-zinc-200 bg-[#FAFAFA]"
              >
                <div className="flex flex-col justify-between gap-3 border-b border-zinc-200 bg-white px-5 py-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-zinc-500 tabular-nums">
                        {row.code}
                      </span>
                      {row.isSavedAnchor && (
                        <span className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                          Сохранённый эталон PA-CHR-02
                        </span>
                      )}
                    </div>
                    <h3
                      id={`${row.id}-title`}
                      className="mt-0.5 text-lg font-bold tracking-tight text-zinc-900"
                    >
                      {row.title}
                    </h3>
                    <p className="text-xs text-zinc-600">{row.subtitle}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setInspectRowId(row.id);
                      setZoom(1);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 whitespace-nowrap shrink-0 no-print"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Рассмотреть ряд крупно
                  </button>
                </div>

                <div className="relative bg-zinc-200">
                  <button
                    type="button"
                    onClick={() => {
                      setInspectRowId(row.id);
                      setZoom(1);
                    }}
                    aria-label={`Увеличить ${row.title}`}
                    className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    {!failedImages[row.id] ? (
                      <img
                        src={row.imageSrc}
                        alt={`${row.title}: ${row.sets.map((s) => s.name).join(', ')}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [row.id]: true }))
                        }
                        className="aspect-video w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex aspect-video w-full items-center justify-center bg-zinc-200 text-sm text-zinc-600">
                        {row.title}
                      </div>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 divide-y divide-zinc-200 border-t border-zinc-200 bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
                  {row.sets.map((set) => (
                    <div key={set.id} className="flex flex-col justify-between p-4">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="font-mono text-xs font-semibold text-zinc-400 tabular-nums">
                              #{String(set.index).padStart(2, '0')}
                            </span>
                            <h4 className="text-base font-bold text-zinc-900">{set.name}</h4>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {set.asymmetric && (
                              <span className="rounded border border-violet-200 bg-violet-50 px-1.5 py-0.5 text-[11px] font-semibold text-violet-700">
                                Асимметрия
                              </span>
                            )}
                            <span
                              className={`rounded border px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                                TIER_BADGE_CLASS[set.tier]
                              }`}
                            >
                              {set.tier}
                            </span>
                          </div>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                          {set.summary}
                        </p>
                      </div>

                      <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-zinc-100 pt-3 text-[11px]">
                        {SLOT_LABELS.map((slot) => (
                          <div key={slot.key} className="min-w-0">
                            <dt className="font-medium text-zinc-400">{slot.label}</dt>
                            <dd className="font-medium leading-snug text-zinc-800">
                              {set.slots[slot.key]}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}

        {pagination.totalPages > 1 && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5 no-print">
            <p className="font-mono text-xs text-zinc-500 tabular-nums">
              Показаны ряды {pagination.items[0]?.rowNumber}–
              {pagination.items[pagination.items.length - 1]?.rowNumber} из{' '}
              {pagination.totalRows} · На странице{' '}
              {pagination.items.reduce((sum, r) => sum + r.sets.length, 0)} компл.
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handlePageChange(Math.max(1, pagination.currentPage - 1))}
                disabled={pagination.currentPage <= 1}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Предыдущая страница
              </button>
              <button
                type="button"
                onClick={() =>
                  handlePageChange(Math.min(pagination.totalPages, pagination.currentPage + 1))
                }
                disabled={pagination.currentPage >= pagination.totalPages}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Следующая страница
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>

      {inspectRow && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="armor-inspect-title"
          className="fixed inset-0 z-50 flex flex-col bg-zinc-950/92 text-white backdrop-blur-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 px-6 py-4">
            <div className="min-w-0">
              <p className="font-mono text-xs text-zinc-400 tabular-nums">
                {inspectRow.code} · {inspectRow.sets.map((s) => `#${s.index} ${s.name}`).join(' | ')}
              </p>
              <h3 id="armor-inspect-title" className="truncate text-lg font-bold text-white">
                {inspectRow.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center rounded-lg border border-zinc-700 bg-zinc-900 p-0.5">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  aria-label="Уменьшить масштаб ряда"
                  className="cursor-pointer rounded p-1.5 text-zinc-200 hover:bg-zinc-800"
                >
                  <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="px-2 font-mono text-xs text-zinc-200 tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))}
                  aria-label="Увеличить масштаб ряда"
                  className="cursor-pointer rounded p-1.5 text-zinc-200 hover:bg-zinc-800"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleNavigateInspect('prev')}
                aria-label="Предыдущий ряд брони"
                className="cursor-pointer rounded-lg border border-zinc-700 bg-zinc-900 p-2 text-zinc-200 hover:bg-zinc-800"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleNavigateInspect('next')}
                aria-label="Следующий ряд брони"
                className="cursor-pointer rounded-lg border border-zinc-700 bg-zinc-900 p-2 text-zinc-200 hover:bg-zinc-800"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setInspectRowId(null)}
                aria-label="Закрыть просмотр ряда"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-zinc-900 hover:bg-zinc-200"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Закрыть
              </button>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center overflow-auto p-6">
            <div
              style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
              className="max-w-[1220px] overflow-hidden rounded-lg border border-zinc-700 bg-zinc-900 transition-transform duration-150"
            >
              <img
                src={inspectRow.imageSrc}
                alt={inspectRow.title}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>
          </div>

          <div className="border-t border-zinc-800 bg-zinc-900/95 px-6 py-4">
            <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-4 md:grid-cols-3">
              {inspectRow.sets.map((set) => (
                <div key={set.id} className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-white">
                      #{String(set.index).padStart(2, '0')} · {set.name}
                    </p>
                    <span className="font-mono text-[11px] font-semibold text-sky-300 tabular-nums">
                      {set.tier}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    {set.slots.helmet} · {set.slots.chest} · {set.slots.back}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
