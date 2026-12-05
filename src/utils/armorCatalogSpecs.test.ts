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

test('catalog contains 7 rows with 3 armor sets each (21 total sets)', () => {
  assert.equal(ARMOR_CATALOG_ROWS.length, 7);
  const allSets = ARMOR_CATALOG_ROWS.flatMap((row) => row.sets);
  assert.equal(allSets.length, 21);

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

test('paginateArmorRows splits 7 rows into 4 pages of 2 rows max', () => {
  const page1 = paginateArmorRows(ARMOR_CATALOG_ROWS, 1, ROWS_PER_ARMOR_PAGE);
  assert.equal(page1.totalPages, 4);
  assert.equal(page1.items.length, 2);
  assert.equal(page1.totalSets, 21);

  const page4 = paginateArmorRows(ARMOR_CATALOG_ROWS, 4, ROWS_PER_ARMOR_PAGE);
  assert.equal(page4.currentPage, 4);
  assert.equal(page4.items.length, 1);
  assert.equal(page4.items[0].rowNumber, 7);

  const clamped = paginateArmorRows(ARMOR_CATALOG_ROWS, 99, ROWS_PER_ARMOR_PAGE);
  assert.equal(clamped.currentPage, 4);
});

test('filterArmorRows filters by group, asymmetry, and search query', () => {
  const asymmetric = filterArmorRows(ARMOR_CATALOG_ROWS, 'asymmetric');
  assert.ok(asymmetric.length >= 5);

  const chickenRows = filterArmorRows(ARMOR_CATALOG_ROWS, 'all', 'курица');
  assert.equal(chickenRows.length, 1);
  assert.equal(chickenRows[0].rowNumber, 2);

  const hornRows = filterArmorRows(ARMOR_CATALOG_ROWS, 'all', 'сломанным');
  assert.equal(hornRows.length, 1);
  assert.equal(hornRows[0].rowNumber, 3);
});

test('getArmorFilterSetCounts matches total 21 sets', () => {
  const counts = getArmorFilterSetCounts(ARMOR_CATALOG_ROWS);
  assert.equal(counts.all, 21);
  assert.equal(counts.starter + counts.mid + counts.endgame, 21);
  assert.ok(counts.asymmetric >= 10);
});

test('getAdjacentArmorRowId wraps cleanly for prev and next', () => {
  assert.equal(getAdjacentArmorRowId(ARMOR_CATALOG_ROWS, 'armor-row-1', 'prev'), 'armor-row-7');
  assert.equal(getAdjacentArmorRowId(ARMOR_CATALOG_ROWS, 'armor-row-7', 'next'), 'armor-row-1');
  assert.equal(getAdjacentArmorRowId([], 'armor-row-1', 'next'), null);
});
