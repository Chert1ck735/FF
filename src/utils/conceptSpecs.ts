export type ConceptCategory =
  | 'all'
  | 'characters'
  | 'creatures'
  | 'weapons'
  | 'vehicles'
  | 'base'
  | 'biomes';

export interface MaterialSwatch {
  name: string;
  hex: string;
  roughness: string;
  metalness: string;
  notes: string;
}

export interface MaterialCallout {
  id: string;
  number: number;
  xPercent: number;
  yPercent: number;
  title: string;
  material: string;
  roughness: number;
  metalness: number;
  hex: string;
  modelingNote: string;
}

export interface ModularPart {
  name: string;
  socketOrAttachment: string;
  notes: string;
  variants?: string[];
}

export interface ConceptSheet {
  id: string;
  code: string;
  category: Exclude<ConceptCategory, 'all'>;
  categoryLabel: string;
  title: string;
  subtitle: string;
  sheetType: string;
  imageSrc: string;
  aspectClass: string;
  dimensionsMeters: {
    width: number;
    height: number;
    depth: number;
  };
  scaleInHeads?: number;
  polycountBudget: string;
  textureBudget: string;
  riggingNotes: string;
  description: string;
  isUserReference?: boolean;
  callouts: MaterialCallout[];
  modules: ModularPart[];
  palette: MaterialSwatch[];
}

export interface ScaleLineupEntity {
  id: string;
  name: string;
  category: Exclude<ConceptCategory, 'all'>;
  sheetId: string;
  heightMeters: number;
  widthMeters: number;
  polyBudget: string;
  silhouetteKind:
    | 'chicken'
    | 'pig'
    | 'hero'
    | 'mount'
    | 'motorcycle'
    | 'raft'
    | 'boss'
    | 'outpost';
  note: string;
}

export interface CategoryTab {
  id: ConceptCategory;
  label: string;
}

export const HERO_HEAD_UNIT_METERS = 0.3;

export function metersToHeads(
  meters: number,
  headUnitMeters: number = HERO_HEAD_UNIT_METERS
): number {
  if (!Number.isFinite(meters) || !Number.isFinite(headUnitMeters) || headUnitMeters <= 0) {
    return 0;
  }
  return Math.round((meters / headUnitMeters) * 10) / 10;
}

export function formatDimensions(dims: {
  width: number;
  height: number;
  depth: number;
}): string {
  return `${dims.width.toFixed(2)} × ${dims.height.toFixed(2)} × ${dims.depth.toFixed(2)} м`;
}

export function filterConceptSheets(
  sheets: ConceptSheet[],
  category: ConceptCategory,
  searchQuery: string
): ConceptSheet[] {
  const normalized = searchQuery.trim().toLowerCase();
  return sheets.filter((sheet) => {
    const matchesCategory = category === 'all' || sheet.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    const haystack = [
      sheet.code,
      sheet.title,
      sheet.subtitle,
      sheet.categoryLabel,
      sheet.description,
      ...sheet.callouts.map((c) => `${c.title} ${c.material}`),
      ...sheet.modules.map((m) => `${m.name} ${m.notes}`),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function getCategoryCounts(
  sheets: ConceptSheet[]
): Record<ConceptCategory, number> {
  const counts: Record<ConceptCategory, number> = {
    all: sheets.length,
    characters: 0,
    creatures: 0,
    weapons: 0,
    vehicles: 0,
    base: 0,
    biomes: 0,
  };
  for (const sheet of sheets) {
    counts[sheet.category] += 1;
  }
  return counts;
}

export function getAdjacentSheetId(
  sheets: ConceptSheet[],
  currentId: string,
  direction: 'prev' | 'next'
): string | null {
  if (sheets.length === 0) return null;
  const idx = sheets.findIndex((s) => s.id === currentId);
  if (idx === -1) return sheets[0].id;
  if (direction === 'next') {
    return sheets[(idx + 1) % sheets.length].id;
  }
  return sheets[(idx - 1 + sheets.length) % sheets.length].id;
}

export function computeScaleBarPercent(
  heightMeters: number,
  maxReferenceHeightMeters: number = 5.0
): number {
  if (maxReferenceHeightMeters <= 0 || heightMeters <= 0) return 0;
  return Math.min(100, Math.round((heightMeters / maxReferenceHeightMeters) * 1000) / 10);
}
