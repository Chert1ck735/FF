import assert from 'node:assert/strict';
import test from 'node:test';
import { computeTripoSquareTilePlans } from './tripoSlicer';

test('computeTripoSquareTilePlans splits 16:9 turnaround into 4 square tiles in exact order', () => {
  const plans = computeTripoSquareTilePlans(1408, 768, 'CH-01');
  assert.equal(plans.length, 4);
  assert.deepEqual(
    plans.map((p) => p.filename),
    ['CH-01_front.png', 'CH-01_left.png', 'CH-01_back.png', 'CH-01_right.png']
  );

  for (const plan of plans) {
    assert.equal(plan.sw, 352);
    assert.equal(plan.sh, 768);
    assert.equal(plan.squareSize, 768);
    assert.ok(plan.dx > 0);
    assert.equal(plan.dy, 0);
  }
});

test('computeTripoSquareTilePlans handles invalid dimensions gracefully', () => {
  assert.deepEqual(computeTripoSquareTilePlans(0, 500, 'CH-01'), []);
  assert.deepEqual(computeTripoSquareTilePlans(1000, -10, 'CH-01'), []);
});
