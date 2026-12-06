import assert from 'node:assert/strict';
import test from 'node:test';
import { OUTFITS_CATALOG } from '../data/armorCatalog';
import {
  filterOutfits,
  getOutfitTierCounts,
  validateOutfitRules,
} from './armorCatalogSpecs';

test('catalog contains 35 sequential outfits OU-01..OU-35 with complete 6-slot definitions', () => {
  assert.equal(OUTFITS_CATALOG.length, 35);

  OUTFITS_CATALOG.forEach((outfit, idx) => {
    const expectedIndex = idx + 1;
    const expectedId = `OU-${String(expectedIndex).padStart(2, '0')}`;
    assert.equal(outfit.index, expectedIndex);
    assert.equal(outfit.id, expectedId);
    assert.ok(outfit.name.length > 0);
    assert.ok(outfit.source.length > 0);
    assert.ok(outfit.mechanicLink.length > 0);
    assert.ok(outfit.coveredBodyZones.length > 0);
    assert.ok(outfit.slots.helmet.length > 0);
    assert.ok(outfit.slots.chest.length > 0);
    assert.ok(outfit.slots.gloves.length > 0);
    assert.ok(outfit.slots.pants.length > 0);
    assert.ok(outfit.slots.boots.length > 0);
    assert.ok(outfit.slots.back.length > 0);
  });
});

test('OU-01 waits for Step 2/4 hero passport and does not reference archived images', () => {
  const starter = OUTFITS_CATALOG[0];
  assert.equal(starter.id, 'OU-01');
  assert.equal(starter.turnaroundStatus, 'Следующий проход');
  assert.equal(starter.mainImageSrc, undefined);
});

test('outfit design constraints (<=3 closed helmets with open option, <=1/3 long cloth, 100% hideable helmets) hold strictly', () => {
  const rules = validateOutfitRules(OUTFITS_CATALOG);
  assert.equal(rules.total, 35);
  assert.ok(rules.closedHelmetsCount <= 3, `Too many closed helmets: ${rules.closedHelmetsCount}`);
  assert.ok(
    rules.longClothCount <= rules.maxLongClothAllowed,
    `Too many longCloth outfits: ${rules.longClothCount} > ${rules.maxLongClothAllowed}`
  );
  assert.equal(rules.allHideable, true);
  assert.equal(rules.allWithOpenFaceOption, true);
});

test('filterOutfits filters cleanly by tier, slot, asymmetry, and search query', () => {
  const counts = getOutfitTierCounts(OUTFITS_CATALOG);
  assert.equal(counts.all, 35);
  assert.equal(counts.T0 + counts.T1 + counts.T2 + counts.T3, 35);

  const pigCowboy = filterOutfits(OUTFITS_CATALOG, { query: 'Свиной ковбой' });
  assert.equal(pigCowboy.length, 1);
  assert.equal(pigCowboy[0].id, 'OU-26');

  const crabFisher = filterOutfits(OUTFITS_CATALOG, { query: 'краб' });
  assert.ok(crabFisher.some((o) => o.id === 'OU-06'));

  const asymmetric = filterOutfits(OUTFITS_CATALOG, { asymmetricOnly: true });
  assert.ok(asymmetric.length >= 15);
});
