import {
  Check,
  Download,
  Grid3X3,
  Ruler,
  Scissors,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  downloadSingleAssetImage,
  downloadTripoSquareTiles,
} from '../utils/tripoSlicer';

export interface LightboxPayload {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  isTurnaround?: boolean;
  dimensionsMeters?: string;
  notes?: string[];
}

interface LightboxModalProps {
  item: LightboxPayload | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  const [zoom, setZoom] = useState<number>(1);
  const [showGrid, setShowGrid] = useState(false);
  const [showGuides, setShowGuides] = useState(true);
  const [tripoSaved, setTripoSaved] = useState(false);

  useEffect(() => {
    if (!item) return;
    setZoom(1);
    setTripoSaved(false);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const handleTripo = async () => {
    await downloadTripoSquareTiles(item.imageSrc, item.id);
    setTripoSaved(true);
    window.setTimeout(() => setTripoSaved(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex flex-col bg-[#1C1917]/95 text-[#F6F5F1] backdrop-blur-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 px-6 py-4">
        <div className="min-w-0">
          <p className="font-mono text-xs text-amber-300 tabular-nums">
            {item.id} {item.dimensionsMeters ? `· ${item.dimensionsMeters}` : ''}
          </p>
          <h2 id="lightbox-title" className="truncate text-base font-bold text-white">
            {item.title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {item.isTurnaround && (
            <button
              type="button"
              onClick={() => setShowGuides((v) => !v)}
              aria-pressed={showGuides}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-medium ${
                showGuides
                  ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                  : 'border-white/20 bg-black/30 text-zinc-200 hover:bg-black/50'
              }`}
            >
              <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
              4 вида
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            aria-pressed={showGrid}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-medium ${
              showGrid
                ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                : 'border-white/20 bg-black/30 text-zinc-200 hover:bg-black/50'
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
            Сетка
          </button>

          <div className="flex items-center rounded border border-white/20 bg-black/30 p-0.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
              aria-label="Уменьшить масштаб"
              className="cursor-pointer rounded p-1.5 text-zinc-200 hover:bg-white/10"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="px-2 font-mono text-xs text-zinc-100 tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))}
              aria-label="Увеличить масштаб"
              className="cursor-pointer rounded p-1.5 text-zinc-200 hover:bg-white/10"
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => downloadSingleAssetImage(item.imageSrc, `${item.id}.jpg`)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-white/25 bg-black/40 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/15"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Скачать
          </button>

          {item.isTurnaround && (
            <button
              type="button"
              onClick={handleTripo}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[#9A3412] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#7C2D12]"
            >
              {tripoSaved ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  4 PNG сохранены
                </>
              ) : (
                <>
                  <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
                  Скачать для Tripo
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть просмотр"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1917] hover:bg-zinc-200"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Закрыть
          </button>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center overflow-auto p-6">
        <div
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
          className="relative max-h-full max-w-[1160px] overflow-hidden rounded-lg border border-white/20 bg-[#8E9196] transition-transform duration-150"
        >
          <img
            src={item.imageSrc}
            alt={item.title}
            referrerPolicy="no-referrer"
            className="max-h-[75vh] w-auto object-contain"
          />

          {showGrid && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 studio-grid-overlay"
            />
          )}

          {item.isTurnaround && showGuides && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 grid grid-cols-4"
            >
              {['front', 'left', 'back', 'right'].map((col) => (
                <div
                  key={col}
                  className="border-r border-dashed border-amber-200/45 last:border-r-0"
                >
                  <span className="m-2 inline-block rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-amber-200 uppercase">
                    {col}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {item.notes && item.notes.length > 0 && (
        <div className="border-t border-white/15 bg-black/45 px-6 py-3">
          <div className="mx-auto flex max-w-[1160px] flex-wrap gap-x-6 gap-y-1 text-xs text-zinc-300">
            {item.notes.map((n) => (
              <span key={n}>• {n}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
