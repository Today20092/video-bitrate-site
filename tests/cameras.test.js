import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cameras } from '../src/data/cameras.js';

test('camera ids are unique', () => {
  const ids = cameras.map((camera) => camera.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('every camera has a brand, a model and named codecs with positive rates', () => {
  for (const camera of cameras) {
    assert.ok(camera.brand && camera.model, `${camera.id}: brand and model`);
    assert.ok(camera.codecs.length > 0, `${camera.id}: at least one codec`);
    for (const codec of camera.codecs) {
      assert.ok(codec.name, `${camera.id}: codec name`);
      assert.ok(codec.bitrate > 0, `${camera.id} ${codec.name}: bitrate in Mbps`);
      assert.ok(codec.audio > 0, `${camera.id} ${codec.name}: audio in kbps`);
    }
  }
});

test('codec names are unique within a camera', () => {
  for (const camera of cameras) {
    const names = camera.codecs.map((codec) => codec.name);
    assert.equal(new Set(names).size, names.length, camera.id);
  }
});
