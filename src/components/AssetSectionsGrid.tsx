import { Download, Maximize2 } from 'lucide-react';
import { CHAPTER_TOC } from '../data/worldContentData';
import type { SectionChapterId, UnifiedAssetCard } from '../utils/conceptSpecs';
import { downloadSingleAssetImage } from '../utils/tripoSlicer';
import type { LightboxPayload } from './LightboxModal';

interface AssetSectionsGridProps {
  assets: UnifiedAssetCard[];
  activeSectionFilter: SectionChapterId | 'all';
  onOpenLightbox: (payload: LightboxPayload) => void;
}

const ASSET_SECTION_ORDER: Array<{
  sectionId: UnifiedAssetCard['sectionId'];
  anchorId: string;
  number: string;
  title: string;
  subtitle: string;
}> = [
  {
    sectionId: 'creatures',
    anchorId: 'creatures-section',
    number: '04',
    title: 'Существа и боссы',
    subtitle: 'Домашние (курица, свинья), 3 стадии маунтов, дикие звери биомов, комичные мутанты и 3 босса в масштабе от 1.75 м',
  },
  {
    sectionId: 'weapons',
    anchorId: 'weapons-section',
    number: '05',
    title: 'Оружие и инструменты',
    subtitle: 'Ближний бой T1–T2, самодельный огнестрел T3 из труб и баллонов, 6 рабочих инструментов с хватом в ладонях',
  },
  {
    sectionId: 'stations',
    anchorId: 'stations-section',
    number: '06',
    title: 'Технологии и станции',
    subtitle: 'Эволюция верстаков (4 тира), печи и плавильни, кустарные генераторы, лампочки и аукционный ноутбук',
  },
  {
    sectionId: 'buildings',
    anchorId: 'buildings-section',
    number: '07',
    title: 'Постройки и база',
    subtitle: 'Единая строительная сетка 2.00 × 2.00 м (дерево, камень, хлам), загоны и 3 диорамы развития лагеря',
  },
  {
    sectionId: 'vehicles',
    anchorId: 'vehicles-section',
    number: '08',
    title: 'Транспорт и сёдла',
    subtitle: 'Модульный плот в 3 апгрейдах, сёдла с корзинами и оригинальный мотоцикл с коляской из хлама',
  },
  {
    sectionId: 'biomes',
    anchorId: 'biomes-section',
    number: '09',
    title: 'Биомы и локации',
    subtitle: '6 оригинальных биомов мира (Тихие Отмели, Сосновый Взгорок, Ржавые Карьеры, Рясковые Топи, Пепельные Воронки, Железная Просека)',
  },
  {
    sectionId: 'events',
    anchorId: 'events-section',
    number: '10',
    title: 'Случайные события',
    subtitle: '3 ключевые раскадровки (Шторм, Метеоритный дождь, Спутник) + 3 авторских события с риском и пересечением игроков',
  },
];

export function AssetSectionsGrid({
  assets,
  activeSectionFilter,
  onOpenLightbox,
}: AssetSectionsGridProps) {
  const visibleSections = ASSET_SECTION_ORDER.filter(
    (sec) => activeSectionFilter === 'all' || activeSectionFilter === sec.sectionId
  );

  return (
    <div className="space-y-8">
      {visibleSections.map((sec) => {
        const items = assets.filter((item) => item.sectionId === sec.sectionId);
        const tocItem = CHAPTER_TOC.find((t) => t.id === sec.sectionId);
        return (
          <section
            key={sec.sectionId}
            id={sec.anchorId}
            aria-labelledby={`${sec.sectionId}-heading`}
            className="scroll-mt-20 rounded-lg border border-[#E2DED5] bg-white p-6 sm:p-8"
          >
            <div className="border-b border-[#EAE6DC] pb-4">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#9A3412] uppercase">
                Раздел {tocItem?.number ?? sec.number} · {sec.title} ({items.length})
              </p>
              <h2
                id={`${sec.sectionId}-heading`}
                className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1C1917]"
              >
                {sec.title}
              </h2>
              <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-[#57534E]">
                {sec.subtitle}
              </p>
            </div>

            {items.length === 0 ? (
              <div className="mt-5 rounded border border-[#E2DED5] bg-[#FAF9F6] p-6 text-center text-xs text-[#57534E]">
                В этом разделе нет ассетов, подходящих под текущие фильтры.
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
                {items.map((item) => (
                  <article
                    key={item.id}
                    id={`asset-${item.id}`}
                    className="flex flex-col justify-between rounded-md border border-[#D6D1C7] bg-[#FAF9F6] p-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#EAE6DC] pb-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold text-[#9A3412]">
                              {item.id}
                            </span>
                            <span className="rounded bg-[#EAE6DC] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1C1917]">
                              {item.tier}
                            </span>
                            <span className="text-[11px] font-medium text-[#57534E]">
                              {item.sectionLabel}
                            </span>
                          </div>
                          <h3 className="mt-1 text-base font-bold text-[#1C1917]">{item.name}</h3>
                        </div>

                        <span
                          className={`rounded px-2 py-0.5 font-mono text-[11px] font-semibold ${
                            item.turnaroundStatus === 'Готово'
                              ? 'bg-[#3F6212]/15 text-[#3F6212]'
                              : 'bg-[#EAE6DC] text-[#57534E]'
                          }`}
                        >
                          {item.turnaroundStatus}
                        </span>
                      </div>

                      {/* Визуальная область или статус следующего прохода */}
                      <div className="mt-3 overflow-hidden rounded border border-[#D6D1C7] bg-[#8E9196]">
                        {item.mainImageSrc ? (
                          <img
                            src={item.mainImageSrc}
                            alt={`${item.id} ${item.name}`}
                            referrerPolicy="no-referrer"
                            className="aspect-video w-full object-cover object-center"
                          />
                        ) : (
                          <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#C9CBCE] px-5 py-4 text-center">
                            <span className="font-mono text-xs font-bold text-[#1C1917]">
                              {item.id} · {item.turnaroundStatus}
                            </span>
                            <span className="mt-1 text-xs font-semibold text-[#44403C]">
                              Приоритет 3D: {item.priority} · {item.slotsLabel}
                            </span>
                            <span className="mt-2 max-w-sm text-[11px] leading-snug text-[#57534E]">
                              Лист отрисовывается в стиле STYLE-WORLD-01 на следующем проходе
                            </span>
                          </div>
                        )}
                      </div>

                      {item.mainImageSrc && (
                        <div className="mt-2 flex flex-wrap items-center gap-2 no-print">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenLightbox({
                                id: item.id,
                                title: item.name,
                                subtitle: item.sectionLabel,
                                imageSrc: item.mainImageSrc!,
                                dimensionsMeters: item.dimensionsMeters,
                                notes: [item.mechanicLink, ...item.modulesBreakdown],
                              })
                            }
                            className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#D6D1C7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
                          >
                            <Maximize2 className="h-3 w-3" aria-hidden="true" />
                            Увеличить
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              downloadSingleAssetImage(item.mainImageSrc!, `${item.id}.jpg`)
                            }
                            className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#D6D1C7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
                          >
                            <Download className="h-3 w-3" aria-hidden="true" />
                            Скачать
                          </button>
                        </div>
                      )}

                      <div className="mt-3 space-y-1.5 text-xs text-[#44403C]">
                        <p>
                          <span className="font-semibold text-[#1C1917]">Откуда берётся:</span>{' '}
                          {item.source}
                        </p>
                        <p>
                          <span className="font-semibold text-[#1C1917]">Механика:</span>{' '}
                          {item.mechanicLink}
                        </p>
                      </div>

                      <div className="mt-3 rounded border border-[#EAE6DC] bg-white p-3">
                        <p className="font-mono text-[11px] font-semibold text-[#78716C] uppercase">
                          Состав / модули и кадры
                        </p>
                        <ul className="mt-1.5 space-y-1 text-xs text-[#1C1917]">
                          {item.modulesBreakdown.map((mod) => (
                            <li key={mod}>• {mod}</li>
                          ))}
                        </ul>
                      </div>

                      {item.extraMeta && item.extraMeta.length > 0 && (
                        <dl className="mt-3 space-y-1.5 rounded border border-[#EAE6DC] bg-white p-3 text-xs">
                          {item.extraMeta.map((meta) => (
                            <div key={meta.label}>
                              <dt className="font-semibold text-[#9A3412]">{meta.label}:</dt>
                              <dd className="text-[#44403C]">{meta.value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>

                    <div className="mt-3 space-y-2 border-t border-[#EAE6DC] pt-3 text-[11px] text-[#57534E]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {item.materials.map((m) => (
                            <span
                              key={`${item.id}-${m.part}`}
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
                          {item.dimensionsMeters}
                        </span>
                      </div>
                      <p className="font-mono text-[10px] text-[#78716C]">
                        Флаги 3D: {item.notes3D.longCloth ? 'Длинная ткань · ' : ''}
                        {item.notes3D.asymmetry ? 'Асимметрия · ' : ''}
                        {item.notes3D.emission ? 'Тёплый жар/лампы · ' : ''}
                        {item.notes3D.transparency ? 'Стекло · ' : ''}
                        Приоритет: {item.priority}
                        {item.notes3D.detailsNote ? ` — ${item.notes3D.detailsNote}` : ''}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
