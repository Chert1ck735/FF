import type { ConceptCategory } from '../utils/conceptSpecs';

export type AppPageMode = 'bible' | 'armor';

interface TopBarProps {
  pageMode: AppPageMode;
  totalArmorSets: number;
  onChangePageMode: (mode: AppPageMode) => void;
  onSelectCategory: (category: ConceptCategory) => void;
  onJumpToScale: () => void;
}

const NAV_ITEMS: Array<{ label: string; category: ConceptCategory }> = [
  { label: 'Персонажи', category: 'characters' },
  { label: 'Существа', category: 'creatures' },
  { label: 'Оружие', category: 'weapons' },
  { label: 'Транспорт', category: 'vehicles' },
  { label: 'База и мир', category: 'base' },
];

export function TopBar({
  pageMode,
  totalArmorSets,
  onChangePageMode,
  onSelectCategory,
  onJumpToScale,
}: TopBarProps) {
  const handleNavClick = (category: ConceptCategory) => {
    onChangePageMode('bible');
    onSelectCategory(category);
    window.setTimeout(() => {
      const el = document.getElementById('concept-sheets');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => {
              onChangePageMode('bible');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer text-lg font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0"
          >
            PROJECT A
          </button>

          <div
            role="group"
            aria-label="Переключение разделов приложения"
            className="hidden sm:flex items-center gap-1 rounded-lg bg-zinc-100 p-1"
          >
            <button
              type="button"
              onClick={() => onChangePageMode('bible')}
              aria-pressed={pageMode === 'bible'}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                pageMode === 'bible'
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Библия концептов
            </button>
            <button
              type="button"
              onClick={() => {
                onChangePageMode('armor');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-pressed={pageMode === 'armor'}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                pageMode === 'armor'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Страницы брони ({totalArmorSets})
            </button>
          </div>
        </div>

        <nav
          aria-label="Основные разделы концепт-бука"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-zinc-600"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.category}
              type="button"
              onClick={() => handleNavClick(item.category)}
              className="cursor-pointer py-1 text-zinc-600 transition-colors hover:text-zinc-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              onChangePageMode('armor');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="sm:hidden cursor-pointer rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100 whitespace-nowrap shrink-0"
          >
            Броня ({totalArmorSets})
          </button>
          <button
            type="button"
            onClick={() => {
              onChangePageMode('bible');
              window.setTimeout(onJumpToScale, 40);
            }}
            className="cursor-pointer rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Масштаб 1:1
          </button>
        </div>
      </div>
    </header>
  );
}
