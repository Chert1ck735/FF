import { CheckCircle2, RefreshCw, Trash2 } from 'lucide-react';
import { AUDIT_KEEP, AUDIT_REMOVE, AUDIT_REWORK } from '../data/styleGuideData';

interface CoverAuditSectionProps {
  totalOutfits: number;
  totalWorldAssets: number;
  readyImagesCount: number;
  onJumpToHero: () => void;
  onJumpToStyle: () => void;
}

export function CoverAuditSection({
  totalOutfits,
  totalWorldAssets,
  readyImagesCount,
  onJumpToHero,
  onJumpToStyle,
}: CoverAuditSectionProps) {
  return (
    <section id="cover" aria-labelledby="cover-heading" className="scroll-mt-20 space-y-6">
      <div className="rounded-lg border border-[#E2DED5] bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#EAE6DC] pb-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#9A3412] uppercase">
              Раздел 00 · Обложка и производственный аудит
            </p>
            <h1
              id="cover-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1C1917] sm:text-4xl"
            >
              PROJECT A — Концепт-бук и ТЗ для 3D-моделирования
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
              Тёплая survival MMO RPG с юмором: простая стилизованная инди-графика в движке,
              крупные сглаженные формы, плоские цвета, один канонический герой (CH-01 · 1.75 м) на
              всех листах и прямая привязка каждого 3D-ассета к игровой механике.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0 no-print">
            <button
              type="button"
              onClick={onJumpToStyle}
              className="cursor-pointer rounded-md border border-[#D6D1C7] bg-[#FAF8F4] px-4 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#EAE6DC] whitespace-nowrap"
            >
              01 · Эталоны и стиль-гайд
            </button>
            <button
              type="button"
              onClick={onJumpToHero}
              className="cursor-pointer rounded-md bg-[#9A3412] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7C2D12] whitespace-nowrap"
            >
              02 · Вариант Р и паспорт (Шаг 2)
            </button>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-md border border-[#EAE6DC] bg-[#FAF9F6] p-3.5">
            <dt className="text-xs text-[#57534E]">Комплектов брони (OU)</dt>
            <dd className="mt-1 font-mono text-2xl font-bold text-[#1C1917] tabular-nums">
              {totalOutfits}
            </dd>
          </div>
          <div className="rounded-md border border-[#EAE6DC] bg-[#FAF9F6] p-3.5">
            <dt className="text-xs text-[#57534E]">Ассетов мира (CR–EV)</dt>
            <dd className="mt-1 font-mono text-2xl font-bold text-[#1C1917] tabular-nums">
              {totalWorldAssets}
            </dd>
          </div>
          <div className="rounded-md border border-[#EAE6DC] bg-[#FAF9F6] p-3.5">
            <dt className="text-xs text-[#57534E]">Готовых картинок (4+4)</dt>
            <dd className="mt-1 font-mono text-2xl font-bold text-[#9A3412] tabular-nums">
              {readyImagesCount}
            </dd>
          </div>
          <div className="rounded-md border border-[#EAE6DC] bg-[#FAF9F6] p-3.5">
            <dt className="text-xs text-[#57534E]">Файлов в _archive</dt>
            <dd className="mt-1 font-mono text-2xl font-bold text-[#57534E] tabular-nums">
              62
            </dd>
          </div>
        </dl>

        <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-md border border-[#E2DED5] bg-[#FAF9F6] p-4">
            <div className="flex items-center gap-2 border-b border-[#EAE6DC] pb-2.5">
              <CheckCircle2 className="h-4 w-4 text-[#3F6212]" aria-hidden="true" />
              <h2 className="text-sm font-bold text-[#1C1917]">Что оставляем</h2>
            </div>
            <ul className="mt-3 space-y-3 text-xs leading-relaxed text-[#44403C]">
              {AUDIT_KEEP.map((entry) => (
                <li key={entry.area}>
                  <p className="font-semibold text-[#1C1917]">{entry.area}</p>
                  <p className="mt-0.5 text-[#57534E]">{entry.items}</p>
                  <p className="mt-0.5 text-[11px] text-[#78716C]">{entry.reason}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-md border border-[#E2DED5] bg-[#FAF9F6] p-4">
            <div className="flex items-center gap-2 border-b border-[#EAE6DC] pb-2.5">
              <Trash2 className="h-4 w-4 text-[#991B1B]" aria-hidden="true" />
              <h2 className="text-sm font-bold text-[#1C1917]">Что удаляем</h2>
            </div>
            <ul className="mt-3 space-y-3 text-xs leading-relaxed text-[#44403C]">
              {AUDIT_REMOVE.map((entry) => (
                <li key={entry.area}>
                  <p className="font-semibold text-[#1C1917]">{entry.area}</p>
                  <p className="mt-0.5 text-[#57534E]">{entry.items}</p>
                  <p className="mt-0.5 text-[11px] text-[#78716C]">{entry.reason}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-md border border-[#E2DED5] bg-[#FAF9F6] p-4">
            <div className="flex items-center gap-2 border-b border-[#EAE6DC] pb-2.5">
              <RefreshCw className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
              <h2 className="text-sm font-bold text-[#1C1917]">Что переделываем</h2>
            </div>
            <ul className="mt-3 space-y-3 text-xs leading-relaxed text-[#44403C]">
              {AUDIT_REWORK.map((entry) => (
                <li key={entry.area}>
                  <p className="font-semibold text-[#1C1917]">{entry.area}</p>
                  <p className="mt-0.5 text-[#57534E]">{entry.items}</p>
                  <p className="mt-0.5 text-[11px] text-[#78716C]">{entry.reason}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
