import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { FILES } from '../js/boot.js';

test('boot.js refreshes every module of the app', () => {
  const modules = readdirSync(new URL('../js/', import.meta.url))
    .filter((name) => name.endsWith('.js') && name !== 'boot.js')
    .map((name) => name.slice(0, -3));
  assert.deepEqual([...FILES].sort(), modules.sort());
});
