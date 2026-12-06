import { ArrowLeft, Check, Download, Maximize2, Scissors, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { OUTFITS_CATALOG } from '../data/armorCatalog';
import {
  filterOutfits,
  getOutfitTierCounts,
  validateOutfitRules,
  type OutfitSpec,
  type OutfitTierFilter,
} from '../utils/armorCatalogSpecs';
import type { BiomeId, EquipmentSlotId } from '../utils/conceptSpecs';
import {
  downloadSingleAssetImage,
  downloadTripoSquareTiles,
} from '../utils/tripoSlicer';
import type { LightboxPayload } from './LightboxModal';

interface ArmorSetsGalleryProps {
  isStandalonePage?: boolean;
  externalTierFilter?: OutfitTierFilter;
  externalSlotFilter?: EquipmentSlotId;
  externalBiomeFilter?: BiomeId;
  externalSearchQuery?: string;
  onOpenBibleView?: () => void;
  onOpenArmorPage?: () => void;
  onOpenLightbox?: (payload: LightboxPayload) => void;
}

export function ArmorSetsGallery({
  isStandalonePage = false,
  externalTierFilter = 'all',
  externalSlotFilter = 'all',
  externalBiomeFilter = 'all',
  externalSearchQuery = '',
  onOpenBibleView,
  onOpenArmorPage,
  onOpenLightbox,
}: ArmorSetsGalleryProps) {
  const [localTier, setLocalTier] = useState<OutfitTierFilter>('all');
  const [asymmetricOnly, setAsymmetricOnly] = useState(false);
  const [longClothOnly, setLongClothOnly] = useState(false);
  const [tripoSavedId, setTripoSavedId] = useState<string | null>(null);

  const effectiveTier = isStandalonePage
    ? localTier
    : externalTierFilter !== 'all'
      ? externalTierFilter
      : localTier;

  const filteredOutfits = useMemo(
    () =>
      filterOutfits(OUTFITS_CATALOG, {
        tier: effectiveTier,
        slot: externalSlotFilter,
        biome: externalBiomeFilter,
        asymmetricOnly,
        longClothOnly,
        query: externalSearchQuery,
      }),
    [effectiveTier, externalSlotFilter, externalBiomeFilter, asymmetricOnly, longClothOnly, externalSearchQuery]
  );

  const tierCounts = useMemo(() => getOutfitTierCounts(OUTFITS_CATALOG), []);
  const rulesSummary = useMemo(() => validateOutfitRules(OUTFITS_CATALOG), []);

  const handleTripo = async (outfit: OutfitSpec) => {
    const src = outfit.turnaroundImageSrc ?? outfit.mainImageSrc;
    if (!src) return;
    await downloadTripoSquareTiles(src, outfit.id);
    setTripoSavedId(outfit.id);
    window.setTimeout(() => setTripoSavedId((prev) => (prev === outfit.id ? null : prev)), 2000);
  };

  if (isStandalonePage) {
    return (
      <div
        id="armor-gallery"
        data-testid="armor-standalone-gray-page"
        className="min-h-screen w-full bg-[#7E8083] text-white"
      >
        <div className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#7E8083]/95 px-5 py-3 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenBibleView}
              className="inline-flex cursor-pointer items-center gap-2 rounded bg-black/35 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-black/55"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              К концепт-буку
            </button>
            <span className="font-mono text-xs text-white/90 tabular-nums">
              {filteredOutfits.length} / {OUTFITS_CATALOG.length} комплектов · серый студийный фон
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'T0', 'T1', 'T2', 'T3'] as OutfitTierFilter[]).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setLocalTier(tier)}
                className={`cursor-pointer rounded px-2.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  localTier === tier
                    ? 'bg-white text-[#1C1917]'
                    : 'bg-black/25 text-white/90 hover:bg-black/40'
                }`}
              >
                {tier === 'all' ? `Все (${tierCounts.all})` : `${tier} (${tierCounts[tier]})`}
              </button>
            ))}
          </div>
        </div>

        <main className="mx-auto max-w-[1440px] px-5 py-8">
          <h1 className="sr-only">
            Каталог из {OUTFITS_CATALOG.length} комплектов одежды PROJECT A на сером фоне
          </h1>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredOutfits.map((outfit) => (
              <article
                key={outfit.id}
                className="overflow-hidden rounded-md border border-white/15 bg-[#737578]"
              >
                <div className="aspect-video w-full bg-[#8B8D90]">
                  {outfit.mainImageSrc ? (
                    <img
                      src={outfit.mainImageSrc}
                      alt={`${outfit.id} ${outfit.name}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center p-5 text-center">
                      <span className="font-mono text-xs font-bold tracking-wider text-white/85 uppercase">
                        {outfit.id} · {outfit.tier}
                      </span>
                      <span className="mt-1.5 text-sm font-semibold text-white">
                        {outfit.name}
                      </span>
                      <span className="mt-2 rounded bg-black/25 px-2.5 py-1 font-mono text-[11px] text-white/85">
                        Следующий проход (на базе CH-01)
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-2 p-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-amber-200">{outfit.id}</span>
                    <span className="font-mono text-[11px] text-white/80">{outfit.tier}</span>
                  </div>
                  <h2 className="text-sm font-bold text-white">{outfit.name}</h2>
                  <p className="leading-relaxed text-white/85">{outfit.summary}</p>
                  <div className="border-t border-white/15 pt-2 font-mono text-[11px] text-white/80">
                    Шлем: {outfit.slots.helmet} · Спина: {outfit.slots.back}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <section
      id="armor-gallery"
      aria-labelledby="armor-gallery-heading"
      className="scroll-mt-20 rounded-lg border border-[#E2DED5] bg-white p-6 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAE6DC] pb-4 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[#9A3412] uppercase">
            Раздел 03 · Одежда и броня ({OUTFITS_CATALOG.length} комплектов: T0–T3)
          </p>
          <h2
            id="armor-gallery-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1C1917]"
          >
            Каталог комплектов на одном герое CH-01 (6 слотов + зоны скрытия)
          </h2>
        </div>

        {onOpenArmorPage && (
          <button
            type="button"
            onClick={onOpenArmorPage}
            className="shrink-0 cursor-pointer rounded bg-[#1C1917] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap no-print"
          >
            Открыть на серой студийной странице (#armor) →
          </button>
        )}
      </div>

      {/* Панель соблюдения строгих правил по одежде */}
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-md border border-[#E2DED5] bg-[#FAF9F6] px-4 py-3 text-xs text-[#44403C]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#1C1917]">
          <ShieldCheck className="h-4 w-4 text-[#3F6212]" aria-hidden="true" />
          Проверка лимитов книги:
        </span>
        <span className="font-mono tabular-nums">
          Комплектов: <strong>{rulesSummary.total}</strong>
        </span>
        <span className="font-mono tabular-nums">
          Закрытое лицо: <strong>{rulesSummary.closedHelmetsCount} / 3 макс</strong> (есть
          открытый вариант)
        </span>
        <span className="font-mono tabular-nums">
          Длинная ткань:{' '}
          <strong>
            {rulesSummary.longClothCount} / {rulesSummary.maxLongClothAllowed} макс (≤1/3)
          </strong>
        </span>
        <span>Скрытие шлема в инвентаре: {rulesSummary.allHideable ? '100% Да' : 'Нет'}</span>
      </div>

      {/* Фильтры тира и признаков */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', 'T0', 'T1', 'T2', 'T3'] as OutfitTierFilter[]).map((tier) => {
            const isSelected = effectiveTier === tier;
            return (
              <button
                key={tier}
                type="button"
                onClick={() => setLocalTier(tier)}
                className={`cursor-pointer rounded border px-3 py-1.5 text-xs font-semibold transition-colors tabular-nums ${
                  isSelected
                    ? 'border-[#1C1917] bg-[#1C1917] text-white'
                    : 'border-[#D6D1C7] bg-[#FAF9F6] text-[#44403C] hover:bg-[#EAE6DC]'
                }`}
              >
                {tier === 'all' ? `Все (${tierCounts.all})` : `${tier} (${tierCounts[tier]})`}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAsymmetricOnly((v) => !v)}
            aria-pressed={asymmetricOnly}
            className={`cursor-pointer rounded border px-2.5 py-1.5 text-xs font-semibold ${
              asymmetricOnly
                ? 'border-[#9A3412] bg-[#9A3412]/10 text-[#9A3412]'
                : 'border-[#D6D1C7] bg-white text-[#57534E]'
            }`}
          >
            Асимметрия
          </button>
          <button
            type="button"
            onClick={() => setLongClothOnly((v) => !v)}
            aria-pressed={longClothOnly}
            className={`cursor-pointer rounded border px-2.5 py-1.5 text-xs font-semibold ${
              longClothOnly
                ? 'border-[#9A3412] bg-[#9A3412]/10 text-[#9A3412]'
                : 'border-[#D6D1C7] bg-white text-[#57534E]'
            }`}
          >
            Длинная ткань (≤1/3)
          </button>
        </div>
      </div>

      {/* Сетка карточек комплектов */}
      {filteredOutfits.length === 0 ? (
        <div className="mt-6 rounded-md border border-[#E2DED5] bg-[#FAF9F6] p-8 text-center text-xs text-[#57534E]">
          Нет комплектов одежды по выбранному фильтру.
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredOutfits.map((outfit) => (
            <article
              key={outfit.id}
              id={`asset-${outfit.id}`}
              className="flex flex-col justify-between rounded-md border border-[#D6D1C7] bg-[#FAF9F6] p-4"
            >
              <div>
                {/* Шапка карточки */}
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#EAE6DC] pb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#9A3412]">
                        {outfit.id}
                      </span>
                      <span className="rounded bg-[#EAE6DC] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1C1917]">
                        {outfit.tier}
                      </span>
                      {outfit.isHighPriorityTurnaround && (
                        <span className="font-mono text-[11px] font-semibold text-[#9A3412]">
                          • Ключевой turnaround
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 text-base font-bold text-[#1C1917]">{outfit.name}</h3>
                  </div>

                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      outfit.turnaroundStatus === 'Готово'
                        ? 'bg-[#3F6212]/15 text-[#3F6212]'
                        : 'bg-[#EAE6DC] text-[#57534E]'
                    }`}
                  >
                    {outfit.turnaroundStatus}
                  </span>
                </div>

                {/* Иллюстрация или честный слот следующего прохода */}
                <div className="mt-3 overflow-hidden rounded border border-[#D6D1C7] bg-[#8E9196]">
                  {outfit.mainImageSrc ? (
                    <img
                      src={outfit.mainImageSrc}
                      alt={`${outfit.id} ${outfit.name}`}
                      referrerPolicy="no-referrer"
                      className="aspect-video w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#C9CBCE] px-5 py-4 text-center">
                      <span className="font-mono text-xs font-bold text-[#1C1917]">
                        {outfit.id} · Следующий проход
                      </span>
                      <span className="mt-1 text-xs font-semibold text-[#44403C]">
                        {outfit.name} (на герое CH-01)
                      </span>
                      <span className="mt-2 max-w-sm text-[11px] leading-snug text-[#57534E]">
                        Модули для отрисовки: {outfit.modulesBreakdown.join(' · ')}
                      </span>
                    </div>
                  )}
                </div>

                {outfit.mainImageSrc && (
                  <div className="mt-2 flex flex-wrap items-center gap-2 no-print">
                    {onOpenLightbox && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox({
                            id: outfit.id,
                            title: outfit.name,
                            subtitle: outfit.summary,
                            imageSrc: outfit.mainImageSrc!,
                            isTurnaround: Boolean(outfit.turnaroundImageSrc),
                            dimensionsMeters: outfit.dimensionsMeters,
                            notes: [outfit.mechanicLink, outfit.bowClearanceNote],
                          })
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#D6D1C7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
                      >
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        Увеличить
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => downloadSingleAssetImage(outfit.mainImageSrc!, `${outfit.id}.jpg`)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#D6D1C7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
                    >
                      <Download className="h-3 w-3" aria-hidden="true" />
                      Скачать
                    </button>
                    {outfit.turnaroundImageSrc && (
                      <button
                        type="button"
                        onClick={() => handleTripo(outfit)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded bg-[#9A3412] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#7C2D12]"
                      >
                        {tripoSavedId === outfit.id ? (
                          <>
                            <Check className="h-3 w-3" aria-hidden="true" />
                            4 PNG сохранены
                          </>
                        ) : (
                          <>
                            <Scissors className="h-3 w-3" aria-hidden="true" />
                            Скачать для Tripo
                          </>
                        )}
                      </button>
                    )}
                  </div>
                )}

                {/* Где берётся и привязка к механике */}
                <div className="mt-3 space-y-1.5 text-xs">
                  <p className="text-[#44403C]">
                    <span className="font-semibold text-[#1C1917]">Источник:</span> {outfit.source}
                  </p>
                  <p className="text-[#44403C]">
                    <span className="font-semibold text-[#1C1917]">Механика:</span>{' '}
                    {outfit.mechanicLink}
                  </p>
                </div>

                {/* 6 слотов */}
                <dl className="mt-3 grid grid-cols-1 gap-1.5 rounded border border-[#EAE6DC] bg-white p-3 text-[11px] sm:grid-cols-2">
                  <div>
                    <dt className="font-mono font-semibold text-[#78716C]">Голова:</dt>
                    <dd className="text-[#1C1917]">{outfit.slots.helmet}</dd>
                  </div>
                  <div>
                    <dt className="font-mono font-semibold text-[#78716C]">Торс/плечи:</dt>
                    <dd className="text-[#1C1917]">{outfit.slots.chest}</dd>
                  </div>
                  <div>
                    <dt className="font-mono font-semibold text-[#78716C]">Руки:</dt>
                    <dd className="text-[#1C1917]">{outfit.slots.gloves}</dd>
                  </div>
                  <div>
                    <dt className="font-mono font-semibold text-[#78716C]">Ноги:</dt>
                    <dd className="text-[#1C1917]">{outfit.slots.pants}</dd>
                  </div>
                  <div>
                    <dt className="font-mono font-semibold text-[#78716C]">Обувь:</dt>
                    <dd className="text-[#1C1917]">{outfit.slots.boots}</dd>
                  </div>
                  <div>
                    <dt className="font-mono font-semibold text-[#78716C]">Спина:</dt>
                    <dd className="text-[#1C1917]">{outfit.slots.back}</dd>
                  </div>
                </dl>
              </div>

              {/* Технический подвал 3D */}
              <div className="mt-3 space-y-2 border-t border-[#EAE6DC] pt-3 text-[11px] text-[#57534E]">
                <p>
                  <span className="font-semibold text-[#1C1917]">Закрытые зоны:</span>{' '}
                  {outfit.coveredBodyZones.join(', ')} ·{' '}
                  <span className="font-semibold text-[#1C1917]">Зазор лука:</span>{' '}
                  {outfit.bowClearanceNote}
                </p>
                {outfit.closedVisorNote && (
                  <p className="font-medium text-[#9A3412]">
                    Закрытое лицо: {outfit.closedVisorNote}
                  </p>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {outfit.materials.map((m) => (
                      <span
                        key={`${outfit.id}-${m.part}`}
                        className="inline-flex items-center gap-1 rounded border border-[#E2DED5] bg-white px-1.5 py-0.5 text-[10px] text-[#1C1917]"
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-xs border border-[#C7C1B5]"
                          style={{ backgroundColor: m.hex }}
                        />
                        {m.part}: {m.material}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-[10px] text-[#44403C] tabular-nums">
                    {outfit.dimensionsMeters}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
