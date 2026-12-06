import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { OUTFITS_CATALOG } from '../data/armorCatalog';
import { HERO_PASSPORT_SHEETS } from '../data/characterPassportData';
import { ALL_WORLD_ASSETS } from '../data/worldContentData';

interface MasterRow {
  id: string;
  name: string;
  section: string;
  tier: string;
  group: string;
  priority: string;
  artStatus: string;
  dimensions: string;
  targetElementId: string;
}

export function MasterAssetTable() {
  const [prefixFilter, setPrefixFilter] = useState<string>('ALL');

  const rows: MasterRow[] = useMemo(() => {
    const charRows: MasterRow[] = HERO_PASSPORT_SHEETS.map((c) => ({
      id: c.id,
      name: c.title,
      section: '02 Персонаж',
      tier: 'T0',
      group: c.isTurnaround ? 'Turnaround 4 вида' : 'Крупный план / проба',
      priority: 'Высокий',
      artStatus: c.status,
      dimensions: c.dimensionsMeters,
      targetElementId: 'hero-turnaround',
    }));

    const outfitRows: MasterRow[] = OUTFITS_CATALOG.map((o) => ({
      id: o.id,
      name: o.name,
      section: '03 Одежда',
      tier: o.tier,
      group: o.isHighPriorityTurnaround ? '6 слотов (ключевой)' : '6 слотов',
      priority: o.isHighPriorityTurnaround ? 'Высокий' : 'Базовый',
      artStatus: o.turnaroundStatus,
      dimensions: o.dimensionsMeters,
      targetElementId: `asset-${o.id}`,
    }));

    const worldRows: MasterRow[] = ALL_WORLD_ASSETS.map((w) => ({
      id: w.id,
      name: w.name,
      section: w.sectionLabel.split(' · ')[0],
      tier: w.tier,
      group: w.slotsLabel,
      priority: w.priority,
      artStatus: w.turnaroundStatus,
      dimensions: w.dimensionsMeters,
      targetElementId: `asset-${w.id}`,
    }));

    return [...charRows, ...outfitRows, ...worldRows];
  }, []);

  const visibleRows = useMemo(
    () =>
      prefixFilter === 'ALL'
        ? rows
        : rows.filter((r) => r.id.startsWith(prefixFilter)),
    [rows, prefixFilter]
  );

  const prefixes = ['ALL', 'CH', 'OU', 'CR', 'WP', 'TL', 'ST', 'BL', 'VH', 'BI', 'EV'];

  const handleJump = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="master-table"
      aria-labelledby="master-table-heading"
      className="scroll-mt-20 rounded-lg border border-[#E2DED5] bg-white p-6 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#EAE6DC] pb-4 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[#9A3412] uppercase">
            Раздел 11 · Сводная таблица 3D-производства ({rows.length} позиций)
          </p>
          <h2
            id="master-table-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1C1917]"
          >
            Единый реестр ассетов по префиксам (CH, OU, CR, WP, TL, ST, BL, VH, BI, EV)
          </h2>
        </div>

        <div className="flex flex-wrap gap-1 no-print">
          {prefixes.map((pref) => (
            <button
              key={pref}
              type="button"
              onClick={() => setPrefixFilter(pref)}
              className={`cursor-pointer rounded border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                prefixFilter === pref
                  ? 'border-[#1C1917] bg-[#1C1917] text-white'
                  : 'border-[#D6D1C7] bg-[#FAF9F6] text-[#44403C] hover:bg-[#EAE6DC]'
              }`}
            >
              {pref === 'ALL' ? 'Все' : pref}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 max-h-[520px] overflow-auto rounded border border-[#E2DED5]">
        <table className="w-full min-w-[760px] text-left text-xs">
          <thead className="sticky top-0 z-10 border-b border-[#E2DED5] bg-[#FAF9F6] text-[11px] font-bold text-[#57534E] uppercase">
            <tr>
              <th className="px-3 py-2.5">ID</th>
              <th className="px-3 py-2.5">Название</th>
              <th className="px-3 py-2.5">Раздел</th>
              <th className="px-3 py-2.5">Тир</th>
              <th className="px-3 py-2.5">Группа / Слоты</th>
              <th className="px-3 py-2.5">Приоритет</th>
              <th className="px-3 py-2.5">Арт</th>
              <th className="px-3 py-2.5 text-right no-print">Перейти</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE6DC]">
            {visibleRows.map((row) => (
              <tr key={row.id} className="hover:bg-[#FAF9F6]">
                <td className="px-3 py-2 font-mono font-bold text-[#9A3412]">{row.id}</td>
                <td className="px-3 py-2 font-semibold text-[#1C1917]">{row.name}</td>
                <td className="px-3 py-2 text-[#44403C]">{row.section}</td>
                <td className="px-3 py-2 font-mono text-[#1C1917]">{row.tier}</td>
                <td className="px-3 py-2 text-[#57534E]">{row.group}</td>
                <td className="px-3 py-2 text-[#44403C]">{row.priority}</td>
                <td className="px-3 py-2">
                  <span
                    className={`inline-block rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                      row.artStatus === 'Готово'
                        ? 'bg-[#3F6212]/15 text-[#3F6212]'
                        : 'bg-[#EAE6DC] text-[#57534E]'
                    }`}
                  >
                    {row.artStatus}
                  </span>
                </td>
                <td className="px-3 py-2 text-right no-print">
                  <button
                    type="button"
                    onClick={() => handleJump(row.targetElementId)}
                    aria-label={`Перейти к ${row.id}`}
                    className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#D6D1C7] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#1C1917] hover:bg-[#EAE6DC]"
                  >
                    К карточке
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
