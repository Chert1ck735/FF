import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeScaleBarPercent,
  filterConceptSheets,
  formatDimensions,
  getAdjacentSheetId,
  getCategoryCounts,
  metersToHeads,
} from './conceptSpecs';
import { CONCEPT_SHEETS, SCALE_LINEUP } from '../data/conceptSheets';

test('metersToHeads accurately converts hero height to 5.5 heads', () => {
  assert.equal(metersToHeads(1.65), 5.5);
  assert.equal(metersToHeads(0.45), 1.5);
  assert.equal(metersToHeads(0), 0);
  assert.equal(metersToHeads(1.65, 0), 0);
});

test('formatDimensions formats width x height x depth with two decimals', () => {
  assert.equal(
    formatDimensions({ width: 0.92, height: 1.65, depth: 0.58 }),
    '0.92 × 1.65 × 0.58 м'
  );
});

test('filterConceptSheets filters by category and search query across titles and callouts', () => {
  const all = filterConceptSheets(CONCEPT_SHEETS, 'all', '');
  assert.equal(all.length, CONCEPT_SHEETS.length);

  const creatures = filterConceptSheets(CONCEPT_SHEETS, 'creatures', '');
  assert.equal(creatures.length, 3);

  const laptopMatches = filterConceptSheets(CONCEPT_SHEETS, 'all', 'аукционный ноутбук');
  assert.equal(laptopMatches.length, 1);
  assert.equal(laptopMatches[0].id, 'sheet-workstations');

  const motorcycleMatches = filterConceptSheets(CONCEPT_SHEETS, 'vehicles', 'коляска');
  assert.equal(motorcycleMatches.length, 1);
  assert.equal(motorcycleMatches[0].id, 'sheet-vehicles');
});

test('getCategoryCounts totals match all concept sheets', () => {
  const counts = getCategoryCounts(CONCEPT_SHEETS);
  const sum =
    counts.characters +
    counts.creatures +
    counts.weapons +
    counts.vehicles +
    counts.base +
    counts.biomes;
  assert.equal(sum, counts.all);
  assert.equal(counts.all, CONCEPT_SHEETS.length);
});

test('getAdjacentSheetId wraps cleanly in both directions', () => {
  const firstId = CONCEPT_SHEETS[0].id;
  const lastId = CONCEPT_SHEETS[CONCEPT_SHEETS.length - 1].id;
  assert.equal(getAdjacentSheetId(CONCEPT_SHEETS, firstId, 'prev'), lastId);
  assert.equal(getAdjacentSheetId(CONCEPT_SHEETS, lastId, 'next'), firstId);
  assert.equal(getAdjacentSheetId([], firstId, 'next'), null);
});

test('computeScaleBarPercent clamps within 0..100%', () => {
  assert.equal(computeScaleBarPercent(2.5, 5.0), 50);
  assert.equal(computeScaleBarPercent(10, 5.0), 100);
  assert.equal(computeScaleBarPercent(0, 5.0), 0);
});

test('every scale lineup item maps to a valid concept sheet', () => {
  const sheetIds = new Set(CONCEPT_SHEETS.map((s) => s.id));
  for (const entity of SCALE_LINEUP) {
    assert.ok(sheetIds.has(entity.sheetId), `Missing sheetId ${entity.sheetId}`);
  }
});
