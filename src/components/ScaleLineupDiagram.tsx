import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { SCALE_LINEUP } from '../data/conceptSheets';
import {
  computeScaleBarPercent,
  metersToHeads,
  type ScaleLineupEntity,
} from '../utils/conceptSpecs';

interface ScaleLineupDiagramProps {
  onSelectSheet: (sheetId: string) => void;
}

function EntitySilhouetteSvg({
  kind,
  active,
}: {
  kind: ScaleLineupEntity['silhouetteKind'];
  active: boolean;
}) {
  const fill = active ? '#2563EB' : '#3F3F46';
  const accent = active ? '#1D4ED8' : '#71717A';

  switch (kind) {
    case 'chicken':
      return (
        <svg viewBox="0 0 40 40" preserveAspectRatio="xMidYMax meet" className="h-full w-full block" aria-hidden="true">
          <ellipse cx="20" cy="24" rx="11" ry="9" fill={fill} />
          <circle cx="14" cy="14" r="5" fill={fill} />
          <path d="M12 8 L15 5 L18 8" fill={accent} />
          <path d="M27 18 L34 12 L33 23 Z" fill={fill} />
          <line x1="17" y1="32" x2="17" y2="40" stroke={fill} strokeWidth="2.5" />
          <line x1="23" y1="32" x2="23" y2="40" stroke={fill} strokeWidth="2.5" />
        </svg>
      );
    case 'pig':
      return (
        <svg viewBox="0 0 60 44" preserveAspectRatio="xMidYMax meet" className="h-full w-full block" aria-hidden="true">
          <ellipse cx="30" cy="22" rx="20" ry="14" fill={fill} />
          <circle cx="48" cy="21" r="6" fill={fill} />
          <rect x="16" y="33" width="5" height="11" rx="2" fill={fill} />
          <rect x="26" y="34" width="5" height="10" rx="2" fill={fill} />
          <rect x="38" y="33" width="5" height="11" rx="2" fill={fill} />
          <path d="M11 16 Q6 12 9 9" fill="none" stroke={fill} strokeWidth="2.5" />
        </svg>
      );
    case 'hero':
      return (
        <svg viewBox="0 0 56 96" preserveAspectRatio="xMidYMax meet" className="h-full w-full block" aria-hidden="true">
          <circle cx="28" cy="12" r="9.5" fill={fill} />
          <path d="M13 26 Q28 22 43 26 L38 56 L18 56 Z" fill={fill} />
          <rect x="8" y="27" width="7" height="28" rx="3.5" fill={fill} />
          <rect x="41" y="27" width="7" height="28" rx="3.5" fill={fill} />
          <circle cx="11" cy="57" r="5" fill={accent} />
          <circle cx="45" cy="57" r="5" fill={accent} />
          <rect x="18" y="56" width="8" height="40" rx="3" fill={fill} />
          <rect x="30" y="56" width="8" height="40" rx="3" fill={fill} />
        </svg>
      );
    case 'mount':
      return (
        <svg viewBox="0 0 90 74" preserveAspectRatio="xMidYMax meet" className="h-full w-full block" aria-hidden="true">
          <ellipse cx="42" cy="40" rx="25" ry="18" fill={fill} />
          <circle cx="67" cy="36" r="11" fill={fill} />
          <path d="M62 24 Q74 12 79 25" fill="none" stroke={accent} strokeWidth="4" />
          <rect x="29" y="16" width="22" height="10" rx="3" fill={accent} />
          <rect x="24" y="54" width="7" height="20" rx="2" fill={fill} />
          <rect x="36" y="55" width="7" height="19" rx="2" fill={fill} />
          <rect x="52" y="54" width="7" height="20" rx="2" fill={fill} />
        </svg>
      );
    case 'motorcycle':
      return (
        <svg viewBox="0 0 110 62" preserveAspectRatio="xMidYMax meet" className="h-full w-full block" aria-hidden="true">
          <circle cx="24" cy="47" r="14" fill={fill} />
          <circle cx="24" cy="47" r="6" fill="#F4F5F6" />
          <circle cx="84" cy="47" r="14" fill={fill} />
          <circle cx="84" cy="47" r="6" fill="#F4F5F6" />
          <path d="M24 47 L44 22 L65 26 L84 47" fill="none" stroke={fill} strokeWidth="6" />
          <rect x="44" y="27" width="24" height="19" rx="4" fill={accent} />
          <path d="M38 15 L50 22" stroke={fill} strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'boss':
      return (
        <svg viewBox="0 0 96 140" preserveAspectRatio="xMidYMax meet" className="h-full w-full block" aria-hidden="true">
          <polygon points="36,10 60,10 64,34 32,34" fill={fill} />
          <polygon points="14,36 82,36 72,84 24,84" fill={fill} />
          <polygon points="70,22 86,16 80,38" fill={accent} />
          <rect x="6" y="40" width="16" height="52" rx="5" fill={fill} />
          <rect x="74" y="40" width="16" height="52" rx="5" fill={fill} />
          <rect x="26" y="84" width="17" height="56" rx="4" fill={fill} />
          <rect x="53" y="84" width="17" height="56" rx="4" fill={fill} />
        </svg>
      );
    case 'raft':
      return (
        <svg viewBox="0 0 130 120" preserveAspectRatio="xMidYMax meet" className="h-full w-full block" aria-hidden="true">
          <rect x="10" y="102" width="110" height="18" rx="6" fill={fill} />
          <rect x="62" y="10" width="6" height="94" fill={fill} />
          <path d="M68 18 L106 28 L102 68 L68 60 Z" fill={accent} />
          <rect x="22" y="86" width="20" height="16" rx="2" fill={accent} />
        </svg>
      );
    case 'outpost':
      return (
        <svg viewBox="0 0 130 140" preserveAspectRatio="xMidYMax meet" className="h-full w-full block" aria-hidden="true">
          <polygon points="10,64 65,6 120,64" fill={accent} />
          <rect x="20" y="64" width="90" height="76" fill={fill} />
          <rect x="53" y="94" width="24" height="46" fill="#F4F5F6" />
          <line x1="20" y1="64" x2="110" y2="140" stroke="#F4F5F6" strokeWidth="2.5" opacity="0.45" />
          <line x1="110" y1="64" x2="20" y2="140" stroke="#F4F5F6" strokeWidth="2.5" opacity="0.45" />
        </svg>
      );
  }
}

export function ScaleLineupDiagram({ onSelectSheet }: ScaleLineupDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>('scale-hero');
  const selected = SCALE_LINEUP.find((e) => e.id === selectedId) ?? SCALE_LINEUP[2];

  return (
    <section
      id="scale-lineup"
      aria-labelledby="scale-lineup-heading"
      className="mx-auto max-w-[1360px] px-6 py-6"
    >
      <div className="rounded-xl border border-zinc-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-3 border-b border-zinc-200 pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-zinc-500">
              Единая метрическая шкала · 0.00 – 5.00 м
            </p>
            <h2
              id="scale-lineup-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-zinc-900"
            >
              Мастер-линейка масштаба объектов мира
            </h2>
          </div>
          <p className="font-mono text-xs text-zinc-500 tabular-nums">
            1 голова героя = 0.30 м · Нажмите на силуэт для проверки допусков
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="relative overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-50 p-4 lg:col-span-8">
            <div className="relative flex h-[280px] min-w-[660px] items-end justify-between gap-2 border-b-2 border-zinc-800 px-10 pt-8">
              {[1, 2, 3, 4, 5].map((meter) => (
                <div
                  key={meter}
                  style={{ bottom: `${(meter / 5) * 240}px` }}
                  className="pointer-events-none absolute inset-x-0 border-t border-dashed border-zinc-300"
                >
                  <span className="ml-2 font-mono text-[11px] text-zinc-400 tabular-nums">
                    {meter}.0м
                  </span>
                </div>
              ))}

              {SCALE_LINEUP.map((entity) => {
                const heightPct = computeScaleBarPercent(entity.heightMeters, 5.0);
                const heightPx = Math.max(22, Math.round((heightPct / 100) * 240));
                const isSelected = entity.id === selected.id;
                return (
                  <button
                    key={entity.id}
                    type="button"
                    onClick={() => setSelectedId(entity.id)}
                    aria-pressed={isSelected}
                    className="group relative z-10 flex cursor-pointer flex-col items-center justify-end px-1 pb-0 transition-opacity focus-visible:outline-2 focus-visible:outline-blue-600"
                  >
                    <span
                      className={`mb-1 font-mono text-[11px] font-semibold tabular-nums ${
                        isSelected ? 'text-blue-600' : 'text-zinc-500 group-hover:text-zinc-800'
                      }`}
                    >
                      {entity.heightMeters.toFixed(2)}м
                    </span>
                    <div
                      style={{
                        height: `${heightPx}px`,
                        width:
                          entity.widthMeters > 3.5
                            ? '104px'
                            : entity.widthMeters > 2
                              ? '84px'
                              : '56px',
                      }}
                      className="flex items-end justify-center"
                    >
                      <EntitySilhouetteSvg
                        kind={entity.silhouetteKind}
                        active={isSelected}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-2 grid min-w-[660px] grid-cols-8 gap-2 px-8 text-center">
              {SCALE_LINEUP.map((entity) => {
                const isSelected = entity.id === selected.id;
                return (
                  <span
                    key={entity.id}
                    className={`text-[11px] leading-tight ${
                      isSelected ? 'font-semibold text-blue-600' : 'text-zinc-600'
                    }`}
                  >
                    {entity.name.split(' (')[0]}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-zinc-50 p-5 lg:col-span-4">
            <div>
              <p className="text-xs font-medium text-zinc-500">
                Выбранный эталон масштаба
              </p>
              <h3 className="mt-1 text-xl font-bold text-zinc-900">
                {selected.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {selected.note}
              </p>

              <dl className="mt-4 divide-y divide-zinc-200 border-t border-b border-zinc-200 text-sm">
                <div className="flex justify-between py-2">
                  <dt className="text-zinc-500">Высота / Ширина</dt>
                  <dd className="font-mono font-medium text-zinc-900 tabular-nums">
                    {selected.heightMeters.toFixed(2)} × {selected.widthMeters.toFixed(2)} м
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-zinc-500">В головах героя</dt>
                  <dd className="font-mono font-medium text-zinc-900 tabular-nums">
                    {metersToHeads(selected.heightMeters)} H
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-zinc-500">Бюджет LOD0</dt>
                  <dd className="font-mono font-medium text-zinc-900 tabular-nums">
                    {selected.polyBudget}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={() => onSelectSheet(selected.sheetId)}
              className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 whitespace-nowrap"
            >
              Перейти к концепт-листу
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
