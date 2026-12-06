import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { OUTFITS_CATALOG } from '../data/armorCatalog';
import {
  BODY_TRIAL_PLANS,
  HERO_FACE_STEP1,
  HERO_PASSPORT_SHEETS,
  HERO_REDHEAD_BODY_TRANSFER,
} from '../data/characterPassportData';
import {
  HERO_BLOCK,
  STYLE_BLOCK,
  STYLE_REFERENCE_ASSETS,
  WORLD_BLOCK,
} from '../data/styleGuideData';
import { ALL_WORLD_ASSETS, ASSUMPTIONS_LIST, SCALE_LINEUP } from '../data/worldContentData';
import {
  computeScaleBarPercent,
  filterUnifiedAssets,
  findForbiddenLegacyTerms,
  formatDimensions,
  HERO_DEFAULT_HEIGHT_METERS,
  metersToHeads,
} from './conceptSpecs';

test('metersToHeads accurately converts default 1.75m hero height to 5.5 heads', () => {
  assert.equal(HERO_DEFAULT_HEIGHT_METERS, 1.75);
  assert.equal(metersToHeads(1.75), 5.5);
  assert.equal(metersToHeads(0), 0);
  assert.equal(metersToHeads(1.75, 0), 0);
});

test('formatDimensions formats width x height x depth cleanly', () => {
  assert.equal(
    formatDimensions({ width: 0.78, height: 1.75, depth: 0.42 }),
    '0.78 × 1.75 × 0.42 м'
  );
});

test('computeScaleBarPercent clamps within 0..100%', () => {
  assert.equal(computeScaleBarPercent(2.5, 5.0), 50);
  assert.equal(computeScaleBarPercent(10, 5.0), 100);
  assert.equal(computeScaleBarPercent(0, 5.0), 0);
});

test('every scale lineup item maps to a valid character or world asset ID', () => {
  const validIds = new Set([
    ...HERO_PASSPORT_SHEETS.map((s) => s.id),
    ...ALL_WORLD_ASSETS.map((a) => a.id),
  ]);
  for (const entity of SCALE_LINEUP) {
    assert.ok(validIds.has(entity.assetId), `Missing assetId ${entity.assetId}`);
  }
});

test('Step 1 face and Step 2 body variants A & B plus 4 style refs exist on disk cleanly', () => {
  assert.equal(STYLE_REFERENCE_ASSETS.length, 4);
  assert.ok(STYLE_REFERENCE_ASSETS.some((asset) => asset.filename === 'eyes_ref.png'));
  assert.equal(BODY_TRIAL_PLANS.length, 2);

  const activePaths = [
    ...STYLE_REFERENCE_ASSETS.map((a) => a.imageSrc),
    HERO_FACE_STEP1.imageSrc,
    HERO_FACE_STEP1.eyesRefSrc,
    HERO_REDHEAD_BODY_TRANSFER.imageSrc,
    ...BODY_TRIAL_PLANS.map((b) => b.imageSrc),
  ];
  for (const relPath of activePaths) {
    const absPath = path.resolve(process.cwd(), relPath.replace(/^\//, ''));
    assert.ok(fs.existsSync(absPath), `Missing active Step 1/2 asset file: ${relPath}`);
  }
  assert.ok(
    HERO_REDHEAD_BODY_TRANSFER.imageSrc.endsWith('ch_hero_r_flat_briefs_1796564287121.jpg'),
    'Variant R must point to the flat skin-tight briefs asset'
  );
  assert.ok(
    HERO_BLOCK.includes('нейтральное и спокойное') &&
      HERO_BLOCK.includes('рот закрыт') &&
      HERO_BLOCK.includes('взгляд прямо перед собой') &&
      HERO_BLOCK.includes('короткие ноги') &&
      HERO_BLOCK.includes('четверть роста') &&
      HERO_BLOCK.includes('плоские обтягивающие')
  );
});

test('STYLE_BLOCK and WORLD_BLOCK contain positive style phrasing without negative bans', () => {
  const negativePromptWords = ['не ', 'без ', 'запрещ', 'никаких', 'нельзя'];
  for (const block of [STYLE_BLOCK, WORLD_BLOCK]) {
    const lower = block.toLowerCase();
    for (const banned of negativePromptWords) {
      assert.equal(lower.includes(banned), false, `Found negative token "${banned}" in block: ${block}`);
    }
  }
});

test('filterUnifiedAssets filters by section, tier, biome, and search query', () => {
  const all = filterUnifiedAssets(ALL_WORLD_ASSETS, {});
  assert.equal(all.length, ALL_WORLD_ASSETS.length);

  const vehicles = filterUnifiedAssets(ALL_WORLD_ASSETS, { section: 'vehicles' });
  assert.equal(vehicles.length, 3);

  const laptopMatches = filterUnifiedAssets(ALL_WORLD_ASSETS, { query: 'ноутбук' });
  assert.ok(laptopMatches.some((item) => item.id === 'ST-12'));

  const stormMatches = filterUnifiedAssets(ALL_WORLD_ASSETS, {
    section: 'events',
    biome: 'coast',
  });
  assert.ok(stormMatches.some((item) => item.id === 'EV-01'));
});

test('no forbidden legacy IP, plasma, or star-ore terms appear in active assets or canonical blocks', () => {
  const blobTexts: string[] = [
    STYLE_BLOCK,
    WORLD_BLOCK,
    HERO_BLOCK,
    HERO_FACE_STEP1.title,
    HERO_FACE_STEP1.subtitle,
    ...HERO_FACE_STEP1.notes,
    ...BODY_TRIAL_PLANS.map((b) => `${b.title} ${b.subtitle} ${b.bodyRef} ${b.hairSpec}`),
    ...OUTFITS_CATALOG.map((o) =>
      [
        o.id,
        o.name,
        o.source,
        o.mechanicLink,
        o.summary,
        o.bowClearanceNote,
        o.closedVisorNote ?? '',
        ...Object.values(o.slots),
        ...o.modulesBreakdown,
        ...o.materials.map((m) => `${m.part} ${m.material}`),
      ].join(' ')
    ),
    ...ALL_WORLD_ASSETS.map((a) =>
      [
        a.id,
        a.name,
        a.source,
        a.mechanicLink,
        ...a.modulesBreakdown,
        ...a.materials.map((m) => `${m.part} ${m.material}`),
      ].join(' ')
    ),
    ...ASSUMPTIONS_LIST.map((x) => `${x.title} ${x.decision} ${x.rationale}`),
  ];

  for (const text of blobTexts) {
    const found = findForbiddenLegacyTerms(text);
    assert.deepEqual(found, [], `Found forbidden legacy terms ${found.join(', ')} in: ${text.slice(0, 120)}`);
  }
});
