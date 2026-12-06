import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getAreaGeometryRange, updateAreaGeometry } from '../src/lib/areaGeometry.ts';

describe('area geometry editing', () => {
  const initial = { x: 20, y: 30, width: 40, height: 25 };

  it('keeps origins within the remaining page area', () => {
    assert.deepEqual(updateAreaGeometry(initial, 'x', 90), { ...initial, x: 60 });
    assert.deepEqual(updateAreaGeometry(initial, 'y', -5), { ...initial, y: 0 });
    assert.deepEqual(getAreaGeometryRange(initial, 'x'), { min: 0, max: 60 });
    assert.deepEqual(getAreaGeometryRange(initial, 'y'), { min: 0, max: 75 });
  });

  it('keeps edited sizes positive and inside the page', () => {
    assert.deepEqual(updateAreaGeometry(initial, 'width', 0), { ...initial, width: 0.01 });
    assert.deepEqual(updateAreaGeometry(initial, 'height', 100), { ...initial, height: 70 });
    assert.deepEqual(getAreaGeometryRange(initial, 'width'), { min: 0.01, max: 80 });
    assert.deepEqual(getAreaGeometryRange(initial, 'height'), { min: 0.01, max: 70 });
  });

  it('normalizes invalid existing geometry and ignores non-numeric edits', () => {
    assert.deepEqual(
      updateAreaGeometry({ x: 120, y: -3, width: 130, height: 0 }, 'width', Number.NaN),
      { x: 0, y: 0, width: 100, height: 0.01 },
    );
  });
});
