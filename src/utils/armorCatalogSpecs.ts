import type { AssetTier, BiomeId, EquipmentSlotId, MaterialColorMapping } from './conceptSpecs';

export type OutfitTierFilter = 'all' | 'T0' | 'T1' | 'T2' | 'T3';

export type BodyZone =
  | 'Голова'
  | 'Лицо'
  | 'Торс'
  | 'Плечи'
  | 'Предплечья'
  | 'Кисти'
  | 'Бедра и ноги'
  | 'Голени и стопы'
  | 'Спина';

export interface OutfitSlotBreakdown {
  helmet: string;
  chest: string;
  gloves: string;
  pants: string;
  boots: string;
  back: string;
}

export interface OutfitSpec {
  index: number;
  id: string;
  legacyRef?: string;
  name: string;
  tier: Exclude<AssetTier, 'Мир'>;
  biome: Exclude<BiomeId, 'all'> | 'global';
  source: string;
  mechanicLink: string;
  summary: string;
  mainImageSrc?: string;
  turnaroundImageSrc?: string;
  turnaroundStatus: 'Готово' | 'Следующий проход';
  isHighPriorityTurnaround: boolean;
  slots: OutfitSlotBreakdown;
  coveredBodyZones: BodyZone[];
  helmetCanHide: boolean;
  hasClosedVisorVariant: boolean;
  closedVisorNote?: string;
  hasLongCloth: boolean;
  asymmetric: boolean;
  emission: boolean;
  transparency: boolean;
  bowClearanceNote: string;
  dimensionsMeters: string;
  modulesBreakdown: string[];
  materials: MaterialColorMapping[];
}

export function filterOutfits(
  outfits: OutfitSpec[],
  filters: {
    tier?: OutfitTierFilter;
    slot?: EquipmentSlotId;
    biome?: BiomeId;
    asymmetricOnly?: boolean;
    longClothOnly?: boolean;
    query?: string;
  }
): OutfitSpec[] {
  const q = (filters.query ?? '').trim().toLowerCase();
  return outfits.filter((outfit) => {
    if (filters.tier && filters.tier !== 'all' && outfit.tier !== filters.tier) {
      return false;
    }
    if (filters.biome && filters.biome !== 'all') {
      if (outfit.biome !== filters.biome && outfit.biome !== 'global') {
        return false;
      }
    }
    if (filters.asymmetricOnly && !outfit.asymmetric) {
      return false;
    }
    if (filters.longClothOnly && !outfit.hasLongCloth) {
      return false;
    }
    if (filters.slot && filters.slot !== 'all' && filters.slot !== 'none') {
      const slotVal = outfit.slots[filters.slot].toLowerCase();
      if (
        slotVal.startsWith('без ') ||
        slotVal.startsWith('пуст') ||
        slotVal.startsWith('голые') ||
        slotVal.startsWith('голый') ||
        slotVal === 'босиком'
      ) {
        return false;
      }
    }
    if (!q) return true;

    const haystack = [
      outfit.id,
      outfit.name,
      outfit.tier,
      outfit.source,
      outfit.mechanicLink,
      outfit.summary,
      outfit.slots.helmet,
      outfit.slots.chest,
      outfit.slots.gloves,
      outfit.slots.pants,
      outfit.slots.boots,
      outfit.slots.back,
      ...outfit.materials.map((m) => `${m.part} ${m.material}`),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

export function getOutfitTierCounts(
  outfits: OutfitSpec[]
): Record<OutfitTierFilter, number> {
  const counts: Record<OutfitTierFilter, number> = {
    all: outfits.length,
    T0: 0,
    T1: 0,
    T2: 0,
    T3: 0,
  };
  for (const item of outfits) {
    counts[item.tier] += 1;
  }
  return counts;
}

export function validateOutfitRules(outfits: OutfitSpec[]): {
  total: number;
  closedHelmetsCount: number;
  longClothCount: number;
  maxLongClothAllowed: number;
  allHideable: boolean;
  allWithOpenFaceOption: boolean;
} {
  const total = outfits.length;
  const closedHelmetsCount = outfits.filter((o) => o.hasClosedVisorVariant).length;
  const longClothCount = outfits.filter((o) => o.hasLongCloth).length;
  const maxLongClothAllowed = Math.floor(total / 3);
  const allHideable = outfits.every((o) => o.helmetCanHide);
  const allWithOpenFaceOption = outfits.every(
    (o) => !o.hasClosedVisorVariant || Boolean(o.closedVisorNote)
  );

  return {
    total,
    closedHelmetsCount,
    longClothCount,
    maxLongClothAllowed,
    allHideable,
    allWithOpenFaceOption,
  };
}
