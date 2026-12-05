import { Check, Copy, Grid3X3, MapPin, Maximize2 } from 'lucide-react';
import { useState } from 'react';
import {
  formatDimensions,
  type ConceptSheet,
} from '../utils/conceptSpecs';

interface ConceptSheetCardProps {
  sheet: ConceptSheet;
  onOpenLightbox: (sheetId: string) => void;
}

export function ConceptSheetCard({
  sheet,
  onOpenLightbox,
}: ConceptSheetCardProps) {
  const [showGrid, setShowGrid] = useState(false);
  const [showCallouts, setShowCallouts] = useState(true);
  const [selectedCalloutId, setSelectedCalloutId] = useState<string>(
    sheet.callouts[0]?.id ?? ''
  );
  const [panelTab, setPanelTab] = useState<'materials' | 'modules'>('materials');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const activeCallout =
    sheet.callouts.find((c) => c.id === selectedCalloutId) ?? sheet.callouts[0];

  const handleCopyHex = (hex: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1800);
  };

  return (
    <article
      id={sheet.id}
      className="rounded-xl border border-zinc-200 bg-white p-6 transition-colors"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-4 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs text-zinc-500 tabular-nums">
            <span>{sheet.code}</span>
            <span aria-hidden="true"> · </span>
            <span>{sheet.categoryLabel}</span>
            <span aria-hidden="true"> · </span>
            <span>{formatDimensions(sheet.dimensionsMeters)}</span>
            {sheet.isUserReference ? (
              <>
                <span aria-hidden="true"> · </span>
                <span className="font-semibold text-blue-700">Референс автора</span>
              </>
            ) : null}
          </p>
          <h3 className="mt-1 text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl">
            {sheet.title}
          </h3>
          <p className="mt-1 text-sm text-zinc-600">{sheet.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            aria-pressed={showGrid}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              showGrid
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
            Сетка
          </button>

          <button
            type="button"
            onClick={() => setShowCallouts((v) => !v)}
            aria-pressed={showCallouts}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              showCallouts
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
            }`}
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Выноски ({sheet.callouts.length})
          </button>

          <button
            type="button"
            onClick={() => onOpenLightbox(sheet.id)}
            aria-label={`Открыть лист ${sheet.title} крупно`}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 whitespace-nowrap shrink-0"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            Крупно
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div
            className={`relative overflow-hidden rounded-lg border border-zinc-200 bg-[#D4D6D9] ${sheet.aspectClass}`}
          >
            {!imgError ? (
              <img
                src={sheet.imageSrc}
                alt={sheet.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-200 p-6 text-center">
                <p className="text-sm font-semibold text-zinc-800">{sheet.title}</p>
                <p className="mt-1 font-mono text-xs text-zinc-600">{sheet.code}</p>
              </div>
            )}

            {showGrid && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 studio-grid-overlay"
              >
                <span className="absolute right-2 bottom-2 bg-zinc-900/80 px-2 py-0.5 font-mono text-[11px] text-white tabular-nums">
                  1 клетка = 0.25 м
                </span>
              </div>
            )}

            {showCallouts &&
              sheet.callouts.map((pin) => {
                const isActive = activeCallout?.id === pin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => {
                      setSelectedCalloutId(pin.id);
                      setPanelTab('materials');
                    }}
                    aria-label={`Выноска ${pin.number}: ${pin.title}`}
                    aria-pressed={isActive}
                    style={{
                      left: `${pin.xPercent}%`,
                      top: `${pin.yPercent}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-2 font-mono text-xs font-bold shadow-sm transition-transform tabular-nums focus-visible:outline-2 focus-visible:outline-blue-600 ${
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
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
            {sheet.description}
          </p>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div>
            <div
              role="tablist"
              aria-label={`Спецификация листа ${sheet.code}`}
              className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 no-print"
            >
              <button
                type="button"
                role="tab"
                aria-selected={panelTab === 'materials'}
                onClick={() => setPanelTab('materials')}
                className={`flex-1 cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  panelTab === 'materials'
                    ? 'bg-white text-zinc-900 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                Материалы и выноски
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={panelTab === 'modules'}
                onClick={() => setPanelTab('modules')}
                className={`flex-1 cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  panelTab === 'modules'
                    ? 'bg-white text-zinc-900 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                Модули и 3D-бюджет
              </button>
            </div>

            {panelTab === 'materials' ? (
              <div className="mt-4 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {sheet.callouts.map((pin) => {
                    const isActive = activeCallout?.id === pin.id;
                    return (
                      <button
                        key={pin.id}
                        type="button"
                        onClick={() => setSelectedCalloutId(pin.id)}
                        className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition-colors tabular-nums ${
                          isActive
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100'
                        }`}
                      >
                        #{pin.number}
                      </button>
                    );
                  })}
                </div>

                {activeCallout && (
                  <div className="border-t border-b border-zinc-200 py-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                          Выноска #{activeCallout.number}
                        </p>
                        <h4 className="mt-0.5 text-base font-semibold text-zinc-900">
                          {activeCallout.title}
                        </h4>
                      </div>
                      <span
                        className="h-7 w-7 shrink-0 rounded-md border border-zinc-300"
                        style={{ backgroundColor: activeCallout.hex }}
                        title={activeCallout.hex}
                      />
                    </div>

                    <p className="mt-2 text-sm text-zinc-700">
                      <span className="font-medium text-zinc-900">Материал:</span>{' '}
                      {activeCallout.material}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                      {activeCallout.modelingNote}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs text-zinc-600 tabular-nums">
                      <span>Roughness: {activeCallout.roughness.toFixed(2)}</span>
                      <span>Metalness: {activeCallout.metalness.toFixed(2)}</span>
                      <span>HEX: {activeCallout.hex}</span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <dl className="divide-y divide-zinc-200 border-t border-b border-zinc-200 text-xs">
                  <div className="flex justify-between gap-3 py-2.5">
                    <dt className="text-zinc-500">Полигонаж</dt>
                    <dd className="font-mono font-medium text-zinc-900 text-right tabular-nums">
                      {sheet.polycountBudget}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 py-2.5">
                    <dt className="text-zinc-500">Текстуры</dt>
                    <dd className="font-mono font-medium text-zinc-900 text-right tabular-nums">
                      {sheet.textureBudget}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-zinc-500">Риггинг и сокеты</dt>
                    <dd className="mt-1 leading-relaxed text-zinc-700">
                      {sheet.riggingNotes}
                    </dd>
                  </div>
                </dl>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-semibold text-zinc-900">
                    Составные части и состояния
                  </h4>
                  <ul className="divide-y divide-zinc-200 border-t border-zinc-200">
                    {sheet.modules.map((mod) => (
                      <li key={mod.name} className="py-2.5">
                        <p className="text-xs font-semibold text-zinc-900">
                          {mod.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-blue-700">
                          {mod.socketOrAttachment}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                          {mod.notes}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="pt-2">
            <p className="mb-2 text-xs font-medium text-zinc-500">
              Палитра листа (нажмите для копирования HEX)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {sheet.palette.map((swatch) => {
                const isCopied = copiedHex === swatch.hex;
                return (
                  <button
                    key={`${swatch.name}-${swatch.hex}`}
                    type="button"
                    onClick={() => handleCopyHex(swatch.hex)}
                    className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-left transition-colors hover:bg-zinc-100"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-5 w-5 shrink-0 rounded border border-zinc-300"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-zinc-900">
                          {swatch.name}
                        </p>
                        <p className="font-mono text-[11px] text-zinc-500 tabular-nums">
                          {isCopied ? 'Скопировано' : swatch.hex}
                        </p>
                      </div>
                    </div>
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-blue-600" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
