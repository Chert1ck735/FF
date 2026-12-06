import { Check, Copy, Download, Maximize2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import {
  HERO_BLOCK,
  LIGHTING_MOODS,
  PALETTE_SWATCHES,
  STYLE_BLOCK,
  STYLE_DO_DONT,
  STYLE_REFERENCE_ASSETS,
  WORLD_BLOCK,
  WORLD_REFERENCE_FRAME,
} from '../data/styleGuideData';
import { downloadSingleAssetImage } from '../utils/tripoSlicer';
import { MaterialLibrary } from './MaterialLibrary';

interface StyleGuideSectionProps {
  onOpenLightbox: (payload: {
    id: string;
    title: string;
    subtitle: string;
    imageSrc: string;
    dimensionsMeters?: string;
    notes?: string[];
  }) => void;
}

export function StyleGuideSection({ onOpenLightbox }: StyleGuideSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, value: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  return (
    <section
      id="style-guide"
      aria-labelledby="style-guide-heading"
      className="scroll-mt-20 rounded-lg border border-[#E2DED5] bg-white p-6 sm:p-8"
    >
      <div className="border-b border-[#EAE6DC] pb-4">
        <p className="font-mono text-xs font-semibold tracking-wider text-[#9A3412] uppercase">
          Раздел 01 · Стиль-гайд и эталоны стиля
        </p>
        <h2
          id="style-guide-heading"
          className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1C1917]"
        >
          Гладкая инди-лепка, 4 вложенных эталона и 3 канонических блока
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#44403C]">
          Вся графика книги строится в стиле прикреплённых 3D-моделей: гладкие мягкие скруглённые
          формы без гранёного low-poly, матовые материалы, рисованные текстуры крупными мазками,
          пышная живая листва и тёплый свет.
        </p>
      </div>

      {/* 4 сохранённых эталона стиля */}
      <div className="mt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-bold text-[#1C1917]">
            Эталоны стиля из проекта (<code className="font-mono text-xs text-[#9A3412]">src/assets/style_refs/</code>)
          </h3>
          <span className="font-mono text-[11px] text-[#57534E]">
            4 опорных файла для всех будущих генераций
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STYLE_REFERENCE_ASSETS.map((ref) => (
            <article
              key={ref.id}
              className="flex flex-col justify-between rounded-md border border-[#D6D1C7] bg-[#FAF9F6] p-3.5"
            >
              <div>
                <div className="overflow-hidden rounded border border-[#D6D1C7] bg-[#8E9196]">
                  <img
                    src={ref.imageSrc}
                    alt={`${ref.id} — ${ref.title}`}
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-contain bg-[#8E9196]"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#9A3412]">{ref.id}</span>
                  <span className="font-mono text-[10px] text-[#57534E]">{ref.filename}</span>
                </div>
                <h4 className="mt-1 text-xs font-bold text-[#1C1917]">{ref.title}</h4>
                <p className="mt-0.5 text-[11px] font-medium text-[#78716C]">{ref.role}</p>
                <p className="mt-2 text-[11px] leading-relaxed text-[#44403C]">
                  <span className="font-semibold text-[#3F6212]">Берём:</span> {ref.takeRules}
                </p>
                {ref.skipRules && (
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#991B1B]">
                    <span className="font-semibold">Ограничение:</span> {ref.skipRules}
                  </p>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-2 border-t border-[#EAE6DC] pt-2.5 no-print">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      id: ref.id,
                      title: ref.title,
                      subtitle: ref.role,
                      imageSrc: ref.imageSrc,
                      dimensionsMeters: ref.filename,
                      notes: [ref.takeRules, ...(ref.skipRules ? [ref.skipRules] : [])],
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#D6D1C7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
                >
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  Увеличить
                </button>
                <button
                  type="button"
                  onClick={() => downloadSingleAssetImage(ref.imageSrc, ref.filename)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#D6D1C7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
                >
                  <Download className="h-3 w-3" aria-hidden="true" />
                  Скачать
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Кадр-эталон мира (план на Шаг 6) + 3 канонических текстовых блока */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-lg border border-[#D6D1C7] bg-[#FAF9F6]">
            {WORLD_REFERENCE_FRAME.imageSrc ? (
              <img
                src={WORLD_REFERENCE_FRAME.imageSrc}
                alt={WORLD_REFERENCE_FRAME.title}
                referrerPolicy="no-referrer"
                className="aspect-video w-full object-cover object-center"
              />
            ) : (
              <div className="flex aspect-video w-full flex-col justify-between bg-[#ECE8DF] p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded bg-[#9A3412] px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {WORLD_REFERENCE_FRAME.id} · {WORLD_REFERENCE_FRAME.status}
                  </span>
                  <span className="font-mono text-[11px] text-[#57534E]">Сцена 16:9</span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#1C1917]">
                    {WORLD_REFERENCE_FRAME.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#44403C]">
                    {WORLD_REFERENCE_FRAME.description}
                  </p>
                </div>

                <div className="rounded border border-[#D6D1C7] bg-white/80 px-3 py-2 text-[11px] text-[#57534E]">
                  <span className="font-semibold text-[#1C1917]">Почему после Шагов 2–5:</span>{' '}
                  кадр мира должен включать уже утверждённого героя (CH-01), одежду и точные
                  3D-модели курицы и свиньи в пышном окружении без гранёного low-poly.
                </div>
              </div>
            )}
          </div>

          {WORLD_REFERENCE_FRAME.imageSrc && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-semibold text-[#9A3412]">
                  {WORLD_REFERENCE_FRAME.id}
                </p>
                <h3 className="text-sm font-bold text-[#1C1917]">
                  {WORLD_REFERENCE_FRAME.title}
                </h3>
                <p className="text-xs text-[#57534E]">{WORLD_REFERENCE_FRAME.description}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0 no-print">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      id: WORLD_REFERENCE_FRAME.id,
                      title: WORLD_REFERENCE_FRAME.title,
                      subtitle: WORLD_REFERENCE_FRAME.subtitle,
                      imageSrc: WORLD_REFERENCE_FRAME.imageSrc!,
                      dimensionsMeters: 'Опорная сцена 16:9',
                      notes: [WORLD_REFERENCE_FRAME.description],
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#D6D1C7] bg-[#FAF9F6] px-3 py-1.5 text-xs font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Открыть
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadSingleAssetImage(
                      WORLD_REFERENCE_FRAME.imageSrc!,
                      `${WORLD_REFERENCE_FRAME.id}.jpg`
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[#1C1917] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#9A3412]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Скачать
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-3 lg:col-span-6">
          <div className="rounded-md border border-[#E2DED5] bg-[#FAF9F6] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold tracking-wide text-[#1C1917] uppercase">
                1. Стиль-блок (STYLE_BLOCK — в каждый промпт)
              </h3>
              <button
                type="button"
                onClick={() => handleCopy('style-block', STYLE_BLOCK)}
                className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#D6D1C7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
              >
                {copiedId === 'style-block' ? (
                  <>
                    <Check className="h-3 w-3 text-[#3F6212]" aria-hidden="true" />
                    Скопировано
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3 text-[#78716C]" aria-hidden="true" />
                    Копировать
                  </>
                )}
              </button>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#44403C]">{STYLE_BLOCK}</p>
          </div>

          <div className="rounded-md border border-[#E2DED5] bg-[#FAF9F6] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold tracking-wide text-[#1C1917] uppercase">
                2. Мир-блок (WORLD_BLOCK — для сцен с окружением)
              </h3>
              <button
                type="button"
                onClick={() => handleCopy('world-block', WORLD_BLOCK)}
                className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#D6D1C7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
              >
                {copiedId === 'world-block' ? (
                  <>
                    <Check className="h-3 w-3 text-[#3F6212]" aria-hidden="true" />
                    Скопировано
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3 text-[#78716C]" aria-hidden="true" />
                    Копировать
                  </>
                )}
              </button>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#44403C]">{WORLD_BLOCK}</p>
          </div>

          <div className="rounded-md border border-[#E2DED5] bg-[#FAF9F6] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold tracking-wide text-[#1C1917] uppercase">
                3. Герой-блок (HERO_BLOCK — глаза зафиксированы на Шаге 1)
              </h3>
              <button
                type="button"
                onClick={() => handleCopy('hero-block', HERO_BLOCK)}
                className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#D6D1C7] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
              >
                {copiedId === 'hero-block' ? (
                  <>
                    <Check className="h-3 w-3 text-[#3F6212]" aria-hidden="true" />
                    Скопировано
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3 text-[#78716C]" aria-hidden="true" />
                    Копировать
                  </>
                )}
              </button>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#44403C]">{HERO_BLOCK}</p>
          </div>
        </div>
      </div>

      {/* Делаем / Не делаем */}
      <div className="mt-6 overflow-x-auto rounded-md border border-[#E2DED5]">
        <table className="w-full min-w-[600px] text-left text-xs">
          <thead>
            <tr className="border-b border-[#E2DED5] bg-[#FAF9F6] text-[11px] font-bold uppercase">
              <th className="w-1/2 px-4 py-2.5 text-[#3F6212]">Делаем в стиле книги</th>
              <th className="w-1/2 px-4 py-2.5 text-[#991B1B]">Не делаем (запрещено)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE6DC]">
            {STYLE_DO_DONT.map((row) => (
              <tr key={row.doRule} className="align-top">
                <td className="px-4 py-3 text-[#1C1917]">{row.doRule}</td>
                <td className="px-4 py-3 text-[#57534E]">{row.dontRule}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Освещение и Палитра */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-6">
          <h3 className="text-sm font-bold text-[#1C1917]">3 состояния света в движке</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {LIGHTING_MOODS.map((mood) => (
              <div
                key={mood.name}
                className="rounded-md border border-[#E2DED5] bg-[#FAF9F6] p-3.5"
              >
                <div className="flex h-4 w-full overflow-hidden rounded-sm border border-[#D6D1C7]">
                  <span className="flex-1" style={{ backgroundColor: mood.sunHex }} />
                  <span className="flex-1" style={{ backgroundColor: mood.skyHex }} />
                  <span className="flex-1" style={{ backgroundColor: mood.shadowHex }} />
                </div>
                <p className="mt-2 text-xs font-bold text-[#1C1917]">{mood.name}</p>
                <p className="mt-1 text-[11px] leading-snug text-[#57534E]">{mood.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 lg:col-span-6">
          <h3 className="text-sm font-bold text-[#1C1917]">Основная и акцентная палитра</h3>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {PALETTE_SWATCHES.map((swatch) => (
              <button
                key={swatch.name}
                type="button"
                onClick={() => handleCopy(swatch.hex, swatch.hex)}
                className="cursor-pointer rounded-md border border-[#E2DED5] bg-[#FAF9F6] p-2.5 text-left transition-colors hover:bg-[#EAE6DC]"
              >
                <div
                  className="h-6 w-full rounded-sm border border-[#C7C1B5]"
                  style={{ backgroundColor: swatch.hex }}
                />
                <p className="mt-1.5 text-[11px] font-semibold text-[#1C1917]">{swatch.name}</p>
                <p className="font-mono text-[10px] text-[#57534E] tabular-nums">
                  {copiedId === swatch.hex ? 'Скопировано' : swatch.hex}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <MaterialLibrary />
    </section>
  );
}
