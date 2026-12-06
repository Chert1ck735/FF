import { ArrowLeft, ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ARMOR_CATALOG_ROWS } from '../data/armorCatalog';
import { getAdjacentArmorRowId } from '../utils/armorCatalogSpecs';

interface ArmorSetsGalleryProps {
  isStandalonePage?: boolean;
  onOpenBibleView?: () => void;
  onOpenArmorPage?: () => void;
}

export function ArmorSetsGallery({
  isStandalonePage = false,
  onOpenBibleView,
  onOpenArmorPage,
}: ArmorSetsGalleryProps) {
  const [inspectRowId, setInspectRowId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalSets = useMemo(
    () => ARMOR_CATALOG_ROWS.reduce((sum, row) => sum + row.sets.length, 0),
    []
  );

  const inspectRow = useMemo(
    () => ARMOR_CATALOG_ROWS.find((row) => row.id === inspectRowId) ?? null,
    [inspectRowId]
  );

  const handleNavigateInspect = (direction: 'prev' | 'next') => {
    if (!inspectRowId) return;
    const nextId = getAdjacentArmorRowId(ARMOR_CATALOG_ROWS, inspectRowId, direction);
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

  if (isStandalonePage) {
    return (
      <div
        id="armor-gallery"
        data-testid="armor-standalone-gray-page"
        className="min-h-screen w-full bg-[#7E8083] text-white"
      >
        <div className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 sm:px-6 pointer-events-none">
          <button
            type="button"
            onClick={onOpenBibleView}
            className="pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-lg bg-black/35 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-black/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            К библии концептов
          </button>

          <div className="pointer-events-auto rounded-lg bg-black/30 px-3 py-1.5 font-mono text-xs font-medium text-white/90 backdrop-blur-sm tabular-nums">
            {totalSets} сетов · {ARMOR_CATALOG_ROWS.length} рядов
          </div>
        </div>

        <main aria-label="Галерея наборов брони" className="mx-auto max-w-[1440px] pb-16">
          <h1 className="sr-only">
            Все наборы брони PROJECT A ({totalSets} комплектов на сером фоне)
          </h1>

          <div className="flex flex-col items-center" data-testid="armor-rows-list">
            {ARMOR_CATALOG_ROWS.map((row) => (
              <div key={row.id} className="w-full">
                <button
                  type="button"
                  onClick={() => {
                    setInspectRowId(row.id);
                    setZoom(1);
                  }}
                  aria-label={`Наборы ${row.sets.map((s) => `#${s.index}`).join(', ')}`}
                  className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {!failedImages[row.id] ? (
                    <img
                      src={row.imageSrc}
                      alt={row.sets.map((s) => s.name).join(', ')}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [row.id]: true }))
                      }
                      className="block aspect-video w-full object-cover object-center [mask-image:linear-gradient(to_bottom,transparent_0%,black_5%,black_95%,transparent_100%)]"
                    />
                  ) : (
                    <div className="flex aspect-video w-full items-center justify-center bg-[#7E8083] text-sm text-white/75">
                      {row.code}
                    </div>
                  )}
                </button>
              </div>
            ))}
          </div>
        </main>

        {inspectRow && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={inspectRow.code}
            className="fixed inset-0 z-50 flex flex-col bg-[#6E7073]/96 text-white backdrop-blur-xs"
          >
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-2">
                <div className="flex items-center rounded-lg bg-black/30 p-0.5 backdrop-blur-sm">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                    aria-label="Уменьшить масштаб"
                    className="cursor-pointer rounded p-1.5 text-white hover:bg-white/10"
                  >
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="px-2 font-mono text-xs text-white tabular-nums">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))}
                    aria-label="Увеличить масштаб"
                    className="cursor-pointer rounded p-1.5 text-white hover:bg-white/10"
                  >
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleNavigateInspect('prev')}
                  aria-label="Предыдущий ряд"
                  className="cursor-pointer rounded-lg bg-black/30 p-2 text-white hover:bg-black/45"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigateInspect('next')}
                  aria-label="Следующий ряд"
                  className="cursor-pointer rounded-lg bg-black/30 p-2 text-white hover:bg-black/45"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setInspectRowId(null)}
                aria-label="Закрыть"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-900 hover:bg-zinc-200"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Закрыть
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto px-6 pb-6">
              <div
                style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
                className="max-w-[1320px] overflow-hidden rounded-lg transition-transform duration-150"
              >
                <img
                  src={inspectRow.imageSrc}
                  alt={inspectRow.sets.map((s) => s.name).join(', ')}
                  referrerPolicy="no-referrer"
                  className="max-h-[82vh] w-auto object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Inline preview strip inside the main Concept Bible page linking cleanly to the dedicated full-gray Armor Gallery
  return (
    <section
      id="armor-gallery"
      aria-labelledby="armor-gallery-heading"
      className="mx-auto max-w-[1360px] scroll-mt-20 px-6 py-8"
    >
      <div className="overflow-hidden rounded-xl border border-zinc-300 bg-[#7E8083]">
        <div className="flex flex-col justify-between gap-4 border-b border-white/15 px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium text-white/75">
              Единый герой PA-CHR-02 · По 3 комплекта в ряд · Чистый студийный фон
            </p>
            <h2
              id="armor-gallery-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-white"
            >
              Галерея наборов брони ({totalSets} сетов · {ARMOR_CATALOG_ROWS.length} рядов)
            </h2>
          </div>

          {onOpenArmorPage && (
            <button
              type="button"
              onClick={onOpenArmorPage}
              className="cursor-pointer rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-zinc-900 shadow-xs transition-colors hover:bg-zinc-100 whitespace-nowrap shrink-0"
            >
              Открыть все {totalSets} сетов на отдельной серой странице →
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-0 bg-[#7E8083]">
          {ARMOR_CATALOG_ROWS.slice(0, 2).map((row) => (
            <button
              key={row.id}
              type="button"
              onClick={onOpenArmorPage}
              aria-label={`Открыть галерею всех ${totalSets} наборов брони`}
              className="block w-full cursor-pointer"
            >
              <img
                src={row.imageSrc}
                alt={row.sets.map((s) => s.name).join(', ')}
                referrerPolicy="no-referrer"
                className="aspect-video w-full object-cover object-center [mask-image:linear-gradient(to_bottom,transparent_0%,black_5%,black_95%,transparent_100%)]"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
