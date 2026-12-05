import {
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  MapPin,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatDimensions, type ConceptSheet } from '../utils/conceptSpecs';

interface LightboxModalProps {
  sheet: ConceptSheet | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function LightboxModal({
  sheet,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const [zoom, setZoom] = useState<number>(1);
  const [showGrid, setShowGrid] = useState(true);
  const [showCallouts, setShowCallouts] = useState(true);
  const [selectedCalloutId, setSelectedCalloutId] = useState<string>('');

  useEffect(() => {
    if (!sheet) return;
    setZoom(1);
    setSelectedCalloutId(sheet.callouts[0]?.id ?? '');
  }, [sheet]);

  useEffect(() => {
    if (!sheet) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onNavigate('prev');
      } else if (e.key === 'ArrowRight') {
        onNavigate('next');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sheet, onClose, onNavigate]);

  if (!sheet) return null;

  const activeCallout =
    sheet.callouts.find((c) => c.id === selectedCalloutId) ?? sheet.callouts[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex flex-col bg-zinc-950/92 text-white backdrop-blur-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 px-6 py-4">
        <div className="min-w-0">
          <p className="font-mono text-xs text-zinc-400 tabular-nums">
            {sheet.code} · {sheet.categoryLabel} ·{' '}
            {formatDimensions(sheet.dimensionsMeters)}
          </p>
          <h2 id="lightbox-title" className="truncate text-lg font-bold text-white">
            {sheet.title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            aria-pressed={showGrid}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              showGrid
                ? 'border-blue-500 bg-blue-600/25 text-blue-200'
                : 'border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
            Сетка
          </button>

          <button
            type="button"
            onClick={() => setShowCallouts((v) => !v)}
            aria-pressed={showCallouts}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              showCallouts
                ? 'border-blue-500 bg-blue-600/25 text-blue-200'
                : 'border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
            }`}
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Выноски
          </button>

          <div className="flex items-center rounded-lg border border-zinc-700 bg-zinc-900 p-0.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
              aria-label="Уменьшить масштаб"
              className="cursor-pointer rounded p-1.5 text-zinc-200 hover:bg-zinc-800"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="px-2 font-mono text-xs text-zinc-200 tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
              aria-label="Увеличить масштаб"
              className="cursor-pointer rounded p-1.5 text-zinc-200 hover:bg-zinc-800"
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('prev')}
            aria-label="Предыдущий лист"
            className="cursor-pointer rounded-lg border border-zinc-700 bg-zinc-900 p-2 text-zinc-200 hover:bg-zinc-800"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('next')}
            aria-label="Следующий лист"
            className="cursor-pointer rounded-lg border border-zinc-700 bg-zinc-900 p-2 text-zinc-200 hover:bg-zinc-800"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть просмотр"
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
          className="relative max-h-full max-w-[1100px] overflow-hidden rounded-lg border border-zinc-700 bg-zinc-900 transition-transform duration-150"
        >
          <img
            src={sheet.imageSrc}
            alt={sheet.title}
            referrerPolicy="no-referrer"
            className="max-h-[72vh] w-auto object-contain"
          />

          {showGrid && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 studio-grid-overlay"
            />
          )}

          {showCallouts &&
            sheet.callouts.map((pin) => {
              const isActive = activeCallout?.id === pin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setSelectedCalloutId(pin.id)}
                  aria-label={`Выноска ${pin.number}: ${pin.title}`}
                  style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-2 font-mono text-xs font-bold shadow-md tabular-nums ${
                    isActive
                      ? 'scale-110 border-white bg-blue-600 text-white'
                      : 'border-white bg-zinc-900/90 text-white hover:scale-105'
                  }`}
                >
                  {pin.number}
                </button>
              );
            })}
        </div>
      </div>

      {activeCallout && (
        <div className="border-t border-zinc-800 bg-zinc-900/95 px-6 py-3.5">
          <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 font-mono text-xs font-bold text-white tabular-nums">
                {activeCallout.number}
              </span>
              <div>
                <p className="font-semibold text-white">
                  {activeCallout.title} ·{' '}
                  <span className="font-normal text-zinc-300">
                    {activeCallout.material}
                  </span>
                </p>
                <p className="text-xs text-zinc-400">{activeCallout.modelingNote}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 font-mono text-xs text-zinc-300 tabular-nums">
              <span>R: {activeCallout.roughness.toFixed(2)}</span>
              <span>M: {activeCallout.metalness.toFixed(2)}</span>
              <span>{activeCallout.hex}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
