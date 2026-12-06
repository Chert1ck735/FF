export type SectionChapterId =
  | 'cover'
  | 'style'
  | 'character'
  | 'outfits'
  | 'creatures'
  | 'weapons'
  | 'stations'
  | 'buildings'
  | 'vehicles'
  | 'biomes'
  | 'events'
  | 'summary'
  | 'assumptions';

export type AssetPrefix =
  | 'CH'
  | 'OU'
  | 'CR'
  | 'WP'
  | 'TL'
  | 'ST'
  | 'BL'
  | 'VH'
  | 'BI'
  | 'EV';

export type AssetTier = 'T0' | 'T1' | 'T2' | 'T3' | 'Мир';

export type AssetPriority = 'Высокий' | 'Средний' | 'Базовый';

export type BiomeId =
  | 'all'
  | 'coast'
  | 'pine-hills'
  | 'quarry-peaks'
  | 'reed-swamp'
  | 'ash-craters'
  | 'scrap-glade';

export type EquipmentSlotId =
  | 'all'
  | 'helmet'
  | 'chest'
  | 'gloves'
  | 'pants'
  | 'boots'
  | 'back'
  | 'none';

export interface MaterialColorMapping {
  part: string;
  material: string;
  hex: string;
}

export interface AssetMaterialSample {
  name: string;
  hex: string;
  roughness: string;
  metalness: string;
  notes: string;
}

export interface UnifiedAssetCard {
  id: string;
  prefix: AssetPrefix;
  sectionId: Exclude<SectionChapterId, 'cover' | 'style' | 'summary' | 'assumptions'>;
  sectionLabel: string;
  name: string;
  tier: AssetTier;
  source: string;
  mechanicLink: string;
  mainImageSrc?: string;
  turnaroundImageSrc?: string;
  partsImageSrc?: string;
  turnaroundStatus: 'Готово' | 'Следующий проход';
  modulesBreakdown: string[];
  materials: MaterialColorMapping[];
  notes3D: {
    longCloth: boolean;
    asymmetry: boolean;
    emission: boolean;
    transparency: boolean;
    detailsNote?: string;
  };
  dimensionsMeters: string;
  priority: AssetPriority;
  biome: Exclude<BiomeId, 'all'> | 'global';
  slotsLabel: string;
  subGroup?: string;
  extraMeta?: Array<{ label: string; value: string }>;
}

export interface ScaleLineupEntity {
  id: string;
  name: string;
  assetId: string;
  sectionId: UnifiedAssetCard['sectionId'];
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

export const HERO_DEFAULT_HEIGHT_METERS = 1.75;
export const HERO_HEAD_COUNT = 5.5;
export const HERO_HEAD_UNIT_METERS = Math.round((HERO_DEFAULT_HEIGHT_METERS / HERO_HEAD_COUNT) * 1000) / 1000;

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

export function computeScaleBarPercent(
  heightMeters: number,
  maxReferenceHeightMeters: number = 5.0
): number {
  if (maxReferenceHeightMeters <= 0 || heightMeters <= 0) return 0;
  return Math.min(100, Math.round((heightMeters / maxReferenceHeightMeters) * 1000) / 10);
}

export function filterUnifiedAssets(
  assets: UnifiedAssetCard[],
  filters: {
    section?: SectionChapterId | 'all';
    tier?: AssetTier | 'all';
    biome?: BiomeId;
    query?: string;
  }
): UnifiedAssetCard[] {
  const q = (filters.query ?? '').trim().toLowerCase();
  return assets.filter((item) => {
    if (
      filters.section &&
      filters.section !== 'all' &&
      filters.section !== 'cover' &&
      filters.section !== 'style' &&
      filters.section !== 'summary' &&
      filters.section !== 'assumptions' &&
      item.sectionId !== filters.section
    ) {
      return false;
    }
    if (filters.tier && filters.tier !== 'all' && item.tier !== filters.tier) {
      return false;
    }
    if (filters.biome && filters.biome !== 'all') {
      if (item.biome !== filters.biome && item.biome !== 'global') {
        return false;
      }
    }
    if (!q) return true;
    const text = [
      item.id,
      item.name,
      item.sectionLabel,
      item.source,
      item.mechanicLink,
      item.subGroup ?? '',
      ...item.modulesBreakdown,
      ...item.materials.map((m) => `${m.part} ${m.material}`),
    ]
      .join(' ')
      .toLowerCase();
    return text.includes(q);
  });
}

export const BANNED_LEGACY_TERMS = [
  'tree of life',
  'oddria',
  'кобри',
  'горошек',
  'whispering woods',
  'tangled woods',
  'novice storage',
  'звёздная руда',
  'звёздной руды',
  'плазменн',
  'апогея',
  'астральн',
];

export function findForbiddenLegacyTerms(text: string): string[] {
  const lower = text.toLowerCase();
  return BANNED_LEGACY_TERMS.filter((term) => lower.includes(term));
}
