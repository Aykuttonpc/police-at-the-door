import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CASES } from '../cases/index.ts';
import { setCase, setLang, t } from '../i18n/index.ts';
import { canWrite } from './letters.ts';
import { buildSet, SETS } from './sets.ts';

const LIMIT = 12000;

test('every case has its own door, with a sign both languages can write', () => {
  for (const c of CASES) {
    const set = SETS[c.id];
    assert.ok(set, c.id);
    assert.ok(canWrite(set.sign), set.sign);
    setLang('tr');
    setCase(c.tr);
    const tr = t(set.sign);
    if (/[A-Z]/.test(set.sign)) assert.notEqual(tr, set.sign);
    assert.ok(canWrite(tr), tr);
    setLang('en');
    setCase();
  }
});

test('scenes stay light', () => {
  for (const id of Object.keys(SETS)) {
    const { solid, glow } = buildSet(id, SETS[id].sign);
    const triangles = (solid.index!.count + glow.index!.count) / 3;
    assert.ok(triangles < LIMIT, `${id}: ${triangles}`);
  }
});
