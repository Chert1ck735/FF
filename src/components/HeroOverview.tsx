import { Maximize2, Printer } from 'lucide-react';
import { useState } from 'react';

interface HeroOverviewProps {
  totalSheets: number;
  totalArmorSets: number;
  onExploreSheets: () => void;
  onJumpToTurnaround: () => void;
  onOpenArmorPages: () => void;
  onOpenPanoramaLightbox: () => void;
}

export function HeroOverview({
  totalSheets,
  totalArmorSets,
  onExploreSheets,
  onJumpToTurnaround,
  onOpenArmorPages,
  onOpenPanoramaLightbox,
}: HeroOverviewProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="mx-auto max-w-[1360px] px-6 pt-10 pb-12">
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-6 lg:col-span-6">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-500">
              2D Concept Bible · ТЗ для 3D-моделирования · Стиль Tree of Life 2
            </p>
            <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-zinc-900 text-balance sm:text-5xl">
              Визуальная библия мира PROJECT A
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600">
              Единый производственный справочник по пропорциям, {totalArmorSets} наборам
              экипировки на едином герое, материалам, модульному крафту и мировым
              событиям survival MMORPG. Сочетает ламповую стилизацию{' '}
              <span className="font-medium text-zinc-800">Oddria</span> с кустарным
              хай-теком: от деревянных плотов под ударами молний до генераторов,
              аукционного ноутбука и мотоцикла с коляской.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 no-print">
            <button
              type="button"
              onClick={onOpenArmorPages}
              className="cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Наборы брони ({totalArmorSets} · серый фон)
            </button>
            <button
              type="button"
              onClick={onExploreSheets}
              className="cursor-pointer rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Листы концептов
            </button>
            <button
              type="button"
              onClick={onJumpToTurnaround}
              className="cursor-pointer rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Эталон 5.5H
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-200 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Печать ТЗ
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="group relative h-full min-h-[280px] overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200">
            {!imgError ? (
              <img
                src="/src/assets/images/v3_tol2_biomes_sheet_1796489516226.jpg"
                alt="Панорама биомов и мировых событий PROJECT A: прибрежная деревня, морской шторм с молниями и кратер упавшего спутника"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-zinc-200 to-zinc-300 p-6 text-center">
                <p className="text-sm font-semibold text-zinc-800">
                  Панорама биомов и событий мира
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  Побережье · Морской шторм · Кратер спутника
                </p>
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 sm:p-5">
              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
                <div>
                  <p className="text-xs font-medium text-zinc-200">
                    Ключевые состояния мира
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    Мирный берег · Шторм и молнии на плоту · Падение спутника и метеориты
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenPanoramaLightbox}
                  aria-label="Открыть панораму биомов крупно"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white/95 px-3 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:bg-white whitespace-nowrap shrink-0 no-print"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Крупно
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 border-t border-b border-zinc-200 bg-white px-6 py-5 rounded-xl sm:grid-cols-4">
        <div>
          <p className="text-xs text-zinc-500">Производственных листов</p>
          <p className="mt-1 font-mono text-2xl font-bold text-zinc-900 tabular-nums">
            {totalSheets}
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-500">Эталонный рост героя</p>
          <p className="mt-1 font-mono text-2xl font-bold text-zinc-900 tabular-nums">
            1.65 м · 5.5H
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-500">Стиль поверхностей</p>
          <p className="mt-1 text-lg font-semibold text-zinc-900">
            Hand-Painted PBR
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-500">Сетка застройки мира</p>
          <p className="mt-1 font-mono text-2xl font-bold text-zinc-900 tabular-nums">
            2.00 × 2.00 м
          </p>
        </div>
      </div>
    </section>
  );
}
