import assert from 'node:assert/strict';
import test from 'node:test';
import { ARMOR_CATALOG_ROWS } from '../data/armorCatalog';
import {
  ROWS_PER_ARMOR_PAGE,
  filterArmorRows,
  getAdjacentArmorRowId,
  getArmorFilterSetCounts,
  paginateArmorRows,
} from './armorCatalogSpecs';

test('catalog contains 13 rows with 3 armor sets each (39 total sets)', () => {
  assert.equal(ARMOR_CATALOG_ROWS.length, 13);
  const allSets = ARMOR_CATALOG_ROWS.flatMap((row) => row.sets);
  assert.equal(allSets.length, 39);

  allSets.forEach((set, idx) => {
    assert.equal(set.index, idx + 1);
    assert.ok(set.name.length > 0);
    assert.ok(set.slots.helmet.length > 0);
    assert.ok(set.slots.chest.length > 0);
    assert.ok(set.slots.gloves.length > 0);
    assert.ok(set.slots.pants.length > 0);
    assert.ok(set.slots.boots.length > 0);
    assert.ok(set.slots.back.length > 0);
  });
});

test('saved anchor row PA-CHR-02 is preserved as Row 1', () => {
  const row1 = ARMOR_CATALOG_ROWS[0];
  assert.equal(row1.isSavedAnchor, true);
  assert.equal(row1.imageSrc, '/src/assets/images/v7_tol2_armor_3d_1796490957372.jpg');
});

test('paginateArmorRows splits 13 rows cleanly', () => {
  const page1 = paginateArmorRows(ARMOR_CATALOG_ROWS, 1, ROWS_PER_ARMOR_PAGE);
  assert.equal(page1.totalPages, 7);
  assert.equal(page1.items.length, 2);
  assert.equal(page1.totalSets, 39);

  const page7 = paginateArmorRows(ARMOR_CATALOG_ROWS, 7, ROWS_PER_ARMOR_PAGE);
  assert.equal(page7.currentPage, 7);
  assert.equal(page7.items.length, 1);
  assert.equal(page7.items[0].rowNumber, 13);

  const clamped = paginateArmorRows(ARMOR_CATALOG_ROWS, 99, ROWS_PER_ARMOR_PAGE);
  assert.equal(clamped.currentPage, 7);
});

test('filterArmorRows filters by group, asymmetry, and search query', () => {
  const asymmetric = filterArmorRows(ARMOR_CATALOG_ROWS, 'asymmetric');
  assert.ok(asymmetric.length >= 10);

  const chickenRows = filterArmorRows(ARMOR_CATALOG_ROWS, 'all', 'курица');
  assert.equal(chickenRows.length, 1);
  assert.equal(chickenRows[0].rowNumber, 2);

  const crabRows = filterArmorRows(ARMOR_CATALOG_ROWS, 'all', 'краб');
  assert.equal(crabRows.length, 1);
  assert.equal(crabRows[0].rowNumber, 8);
});

test('getArmorFilterSetCounts matches total 39 sets', () => {
  const counts = getArmorFilterSetCounts(ARMOR_CATALOG_ROWS);
  assert.equal(counts.all, 39);
  assert.equal(counts.starter + counts.mid + counts.endgame, 39);
  assert.ok(counts.asymmetric >= 28);
});

test('getAdjacentArmorRowId wraps cleanly for prev and next', () => {
  assert.equal(getAdjacentArmorRowId(ARMOR_CATALOG_ROWS, 'armor-row-1', 'prev'), 'armor-row-13');
  assert.equal(getAdjacentArmorRowId(ARMOR_CATALOG_ROWS, 'armor-row-13', 'next'), 'armor-row-1');
  assert.equal(getAdjacentArmorRowId([], 'armor-row-1', 'next'), null);
});
