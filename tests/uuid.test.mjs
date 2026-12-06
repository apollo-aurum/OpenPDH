import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createUuid } from '../src/lib/uuid.ts';

describe('createUuid', () => {
  it('uses getRandomValues and sets RFC 4122 version and variant bits', () => {
    let called = false;
    const uuid = createUuid({
      getRandomValues(array) {
        called = true;
        new Uint8Array(array.buffer, array.byteOffset, array.byteLength).fill(0xff);
        return array;
      },
    });

    assert.equal(called, true);
    assert.equal(uuid, 'ffffffff-ffff-4fff-bfff-ffffffffffff');
  });

  it('creates a UUID when Web Crypto is unavailable', () => {
    const uuid = createUuid(null);

    assert.match(uuid, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });

  it('falls back when getRandomValues is unavailable', () => {
    const uuid = createUuid({});

    assert.match(uuid, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });

  it('falls back when getRandomValues throws', () => {
    const uuid = createUuid({
      getRandomValues() {
        throw new Error('unavailable');
      },
    });

    assert.match(uuid, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });
});
