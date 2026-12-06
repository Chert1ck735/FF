import { Layers } from 'lucide-react';

export type AppPageMode = 'bible' | 'armor';

interface TopBarProps {
  pageMode: AppPageMode;
  totalArmorSets: number;
  onChangePageMode: (mode: AppPageMode) => void;
  onJumpToSection: (anchorId: string) => void;
}

const NAV_LINKS = [
  { label: 'Оглавление', anchor: 'cover' },
  { label: 'Стиль-гайд', anchor: 'style-guide' },
  { label: 'Персонаж', anchor: 'hero-turnaround' },
  { label: 'Броня (35)', anchor: 'armor-gallery' },
  { label: 'Сводка 3D', anchor: 'master-table' },
];

export function TopBar({
  pageMode,
  totalArmorSets,
  onChangePageMode,
  onJumpToSection,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DED5] bg-[#F6F5F1]/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <button
          type="button"
          onClick={() => {
            onChangePageMode('bible');
            onJumpToSection('cover');
          }}
          className="flex cursor-pointer items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#1C1917] font-mono text-xs font-bold text-[#F6F5F1]">
            PA
          </span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-tight text-[#1C1917]">
              PROJECT A
            </span>
            <span className="block text-[11px] text-[#57534E]">
              Концепт-бук и ТЗ 3D
            </span>
          </span>
        </button>

        <nav
          aria-label="Основные разделы концепт-бука"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.anchor}
              type="button"
              onClick={() => {
                if (pageMode !== 'bible') {
                  onChangePageMode('bible');
                  window.setTimeout(() => onJumpToSection(link.anchor), 40);
                } else {
                  onJumpToSection(link.anchor);
                }
              }}
              className="cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold text-[#44403C] transition-colors hover:bg-[#EAE6DC] hover:text-[#1C1917] whitespace-nowrap"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => onChangePageMode(pageMode === 'armor' ? 'bible' : 'armor')}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md bg-[#1C1917] px-3.5 py-2 text-xs font-semibold text-[#F6F5F1] transition-colors hover:bg-[#9A3412] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          {pageMode === 'armor'
            ? 'Вернуться в книгу'
            : `Серая галерея (${totalArmorSets})`}
        </button>
      </div>
    </header>
  );
}
