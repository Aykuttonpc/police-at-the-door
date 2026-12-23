import assert from 'node:assert/strict';
import { test } from 'node:test';
import { plan } from './nudge.ts';

test('three notes, never at night, never sooner than tomorrow', () => {
  for (const hour of [0, 9, 14, 23]) {
    const now = new Date(2026, 11, 30, hour, 50);
    const list = plan(now);
    assert.deepEqual(list.map((n) => new Date(n.at.getFullYear(), n.at.getMonth(), n.at.getDate()).getTime()), [1, 3, 8].map((d) => new Date(2026, 11, 30 + d).getTime()));
    for (const n of list) assert.ok(n.at.getHours() >= 10 && n.at.getHours() <= 20 && n.title && n.body);
  }
});
