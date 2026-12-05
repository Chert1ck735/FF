export type ArmorFilterId = 'all' | 'starter' | 'asymmetric' | 'mid' | 'endgame';

export type ArmorTierCode = 'T0' | 'T1' | 'T2' | 'T3';

export interface ArmorSlotBreakdown {
  helmet: string;
  chest: string;
  gloves: string;
  pants: string;
  boots: string;
  back: string;
}

export interface ArmorSetSpec {
  index: number;
  position: 'left' | 'center' | 'right';
  id: string;
  name: string;
  tier: ArmorTierCode;
  asymmetric: boolean;
  summary: string;
  slots: ArmorSlotBreakdown;
}

export interface ArmorRowSpec {
  id: string;
  rowNumber: number;
  code: string;
  title: string;
  subtitle: string;
  filterGroup: Exclude<ArmorFilterId, 'all' | 'asymmetric'>;
  imageSrc: string;
  isSavedAnchor?: boolean;
  sets: [ArmorSetSpec, ArmorSetSpec, ArmorSetSpec];
}

export interface ArmorFilterTab {
  id: ArmorFilterId;
  label: string;
}

export const ARMOR_FILTER_TABS: ArmorFilterTab[] = [
  { id: 'all', label: 'Все наборы' },
  { id: 'starter', label: 'Старт T0–T1' },
  { id: 'asymmetric', label: 'Асимметрия' },
  { id: 'mid', label: 'Средний T2' },
  { id: 'endgame', label: 'Хай-тек T3' },
];

export const ROWS_PER_ARMOR_PAGE = 2;

export function filterArmorRows(
  rows: ArmorRowSpec[],
  filter: ArmorFilterId,
  searchQuery: string = ''
): ArmorRowSpec[] {
  const normalized = searchQuery.trim().toLowerCase();

  return rows.filter((row) => {
    const matchesFilter =
      filter === 'all'
        ? true
        : filter === 'asymmetric'
          ? row.sets.some((set) => set.asymmetric)
          : row.filterGroup === filter;

    if (!matchesFilter) {
      return false;
    }

    if (!normalized) {
      return true;
    }

    const haystack = [
      row.code,
      row.title,
      row.subtitle,
      ...row.sets.flatMap((set) => [
        `#${set.index}`,
        set.name,
        set.tier,
        set.summary,
        set.slots.helmet,
        set.slots.chest,
        set.slots.gloves,
        set.slots.pants,
        set.slots.boots,
        set.slots.back,
      ]),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export function getArmorFilterSetCounts(
  rows: ArmorRowSpec[]
): Record<ArmorFilterId, number> {
  const allSets = rows.flatMap((row) => row.sets);
  return {
    all: allSets.length,
    starter: rows
      .filter((r) => r.filterGroup === 'starter')
      .reduce((acc, r) => acc + r.sets.length, 0),
    asymmetric: allSets.filter((s) => s.asymmetric).length,
    mid: rows
      .filter((r) => r.filterGroup === 'mid')
      .reduce((acc, r) => acc + r.sets.length, 0),
    endgame: rows
      .filter((r) => r.filterGroup === 'endgame')
      .reduce((acc, r) => acc + r.sets.length, 0),
  };
}

export function paginateArmorRows(
  rows: ArmorRowSpec[],
  page: number,
  rowsPerPage: number = ROWS_PER_ARMOR_PAGE
): {
  items: ArmorRowSpec[];
  currentPage: number;
  totalPages: number;
  totalRows: number;
  totalSets: number;
} {
  const safePerPage = Math.max(1, Math.floor(rowsPerPage));
  const totalRows = rows.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / safePerPage));
  const currentPage = Math.min(totalPages, Math.max(1, Math.floor(page)));
  const startIndex = (currentPage - 1) * safePerPage;
  const items = rows.slice(startIndex, startIndex + safePerPage);
  const totalSets = rows.reduce((sum, r) => sum + r.sets.length, 0);

  return {
    items,
    currentPage,
    totalPages,
    totalRows,
    totalSets,
  };
}

export function getAdjacentArmorRowId(
  rows: ArmorRowSpec[],
  currentId: string,
  direction: 'prev' | 'next'
): string | null {
  if (rows.length === 0) return null;
  const idx = rows.findIndex((row) => row.id === currentId);
  if (idx === -1) return rows[0].id;
  if (direction === 'next') {
    return rows[(idx + 1) % rows.length].id;
  }
  return rows[(idx - 1 + rows.length) % rows.length].id;
}
