import { Grid3X3, Ruler } from 'lucide-react';
import { useState } from 'react';
import { BASE_HERO_ANGLES, type TurnaroundAngle } from '../data/conceptSheets';

const HEAD_GUIDE_LINES = [
  { topPercent: 18, label: '5.5H · Макушка (1.65 м)' },
  { topPercent: 27, label: '5.0H · Линия глаз' },
  { topPercent: 39, label: '4.0H · Плечевой пояс' },
  { topPercent: 52, label: '3.0H · Узкая талия' },
  { topPercent: 66, label: '2.0H · Массивные кисти' },
  { topPercent: 89, label: '0.0H · Стопы (0.00 м)' },
];

export function BaseHeroTurnaround() {
  const [viewMode, setViewMode] = useState<'strip' | TurnaroundAngle['id']>('strip');
  const [showHeadGuides, setShowHeadGuides] = useState(true);
  const [showGrid, setShowGrid] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleAngles =
    viewMode === 'strip'
      ? BASE_HERO_ANGLES
      : BASE_HERO_ANGLES.filter((angle) => angle.id === viewMode);

  const handleImgError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="hero-turnaround"
      aria-labelledby="hero-turnaround-heading"
      className="mx-auto max-w-[1360px] px-6 py-8"
    >
      <div className="rounded-xl border border-zinc-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-5 xl:flex-row xl:items-center">
          <div>
            <p className="text-xs font-medium text-zinc-500">
              PA-CHR-01 · Базовый меш и анатомия · Референс автора
            </p>
            <h2
              id="hero-turnaround-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-zinc-900"
            >
              Эталон базового персонажа: Turnaround 360° и сетка пропорций
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
            <div
              role="group"
              aria-label="Выбор ракурса базового персонажа"
              className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('strip')}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'strip'
                    ? 'bg-white text-zinc-900 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                Все 4 вида
              </button>
              {BASE_HERO_ANGLES.map((angle) => (
                <button
                  key={angle.id}
                  type="button"
                  onClick={() => setViewMode(angle.id)}
                  className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === angle.id
                      ? 'bg-white text-zinc-900 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {angle.label.split(' ')[0]}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowHeadGuides((v) => !v)}
              aria-pressed={showHeadGuides}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                showHeadGuides
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
              }`}
            >
              <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
              Разметка 5.5H
            </button>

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
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div
              className={`grid gap-4 ${
                viewMode === 'strip'
                  ? 'grid-cols-2 sm:grid-cols-4'
                  : 'grid-cols-1 max-w-md mx-auto'
              }`}
            >
              {visibleAngles.map((angle) => (
                <figure
                  key={angle.id}
                  className="relative overflow-hidden rounded-lg border border-zinc-200 bg-zinc-900"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    {!failedImages[angle.id] ? (
                      <img
                        src={angle.src}
                        alt={`Базовый персонаж PROJECT A — ${angle.label}`}
                        referrerPolicy="no-referrer"
                        onError={() => handleImgError(angle.id)}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-zinc-800 p-4 text-center text-xs text-zinc-300">
                        {angle.label}
                      </div>
                    )}

                    {showGrid && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 studio-grid-overlay"
                      />
                    )}

                    {showHeadGuides && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                      >
                        <div className="absolute inset-y-0 left-1/2 w-px bg-blue-400/45" />
                        {HEAD_GUIDE_LINES.map((guide) => (
                          <div
                            key={guide.label}
                            style={{ top: `${guide.topPercent}%` }}
                            className="absolute inset-x-0 border-t border-dashed border-sky-300/75"
                          >
                            {viewMode !== 'strip' || angle.id === 'front' ? (
                              <span className="ml-1 inline-block bg-zinc-950/80 px-1 py-0.5 font-mono text-[9px] font-medium text-sky-200 tabular-nums">
                                {guide.label.split(' · ')[0]}
                              </span>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <figcaption className="border-t border-zinc-800 bg-zinc-950 px-3 py-2">
                    <p className="font-mono text-xs font-medium text-zinc-100 tabular-nums">
                      {angle.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-zinc-400">
                      {angle.note}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:col-span-4">
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-semibold text-zinc-900">
                  Правила скульптинга и риггинга
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                  Силуэт строится по коренастому канону{' '}
                  <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                    5.5 голов
                  </span>
                  : крупная голова с выразительными глазами, широкие плечи, короткие
                  ноги и гипертрофированные кисти с крупными ступнями. Это сохраняет
                  читаемость деревянного меча, кирки и факела с камеры от 3-го лица.
                </p>
              </div>

              <dl className="divide-y divide-zinc-200 border-t border-b border-zinc-200 text-sm">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500">Целевой рост в движке</dt>
                  <dd className="font-mono font-medium text-zinc-900 tabular-nums">
                    1.65 м (165 см)
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500">Бюджет полигонов (Base)</dt>
                  <dd className="font-mono font-medium text-zinc-900 tabular-nums">
                    8,500 – 10,000 tris
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500">Масштаб головы / кистей</dt>
                  <dd className="font-mono font-medium text-zinc-900 tabular-nums">
                    ×1.35 / ×1.45 к реализму
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500">Женский силуэт (вариант)</dt>
                  <dd className="font-medium text-zinc-900 text-right">
                    Те же 5.5H, крупный глаз и кисти
                  </dd>
                </div>
              </dl>

              <div>
                <h4 className="text-sm font-semibold text-zinc-900">
                  Контрольные заметки из игровых кадров
                </h4>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed text-zinc-600">
                  <li>
                    <span className="font-semibold text-zinc-800">Шейдер без обводки:</span>{' '}
                    гладкий матово-глиняный hand-painted PBR без чёрных контуров;
                    ночью (20:00+) факел даёт тёплый оранжевый контурный свет.
                  </li>
                  <li>
                    <span className="font-semibold text-zinc-800">Стартовый Tier 0–1:</span>{' '}
                    трусы в красный горошек, плетёный жилет из зелёных листьев и
                    деревянная рама-ранец для переноски курицы или брёвен.
                  </li>
                  <li>
                    <span className="font-semibold text-zinc-800">Слоты спины:</span>{' '}
                    рама-ранец, ветка-меч с листьями и колчан крепятся с зазором от
                    больших ушей и затылка.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
