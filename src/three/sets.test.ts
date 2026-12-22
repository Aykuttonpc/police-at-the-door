import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CASES } from '../cases/index.ts';
import { LANGS, setCase, setLang, t } from '../i18n/index.ts';
import { canWrite, signFor } from './letters.ts';
import { buildSet, SETS } from './sets.ts';

const LIMIT = 12000;

test('every case has its own door, with a sign every language can write', () => {
  for (const c of CASES) {
    const set = SETS[c.id];
    assert.ok(set, c.id);
    assert.ok(canWrite(set.sign), set.sign);
    setLang('tr');
    setCase(c.tr);
    const tr = t(set.sign);
    if (/[A-Z]/.test(set.sign)) assert.notEqual(tr, set.sign);
    assert.ok(canWrite(tr), tr);
    for (const { id } of LANGS) {
      setLang(id);
      assert.ok(canWrite(signFor(t(set.sign), set.sign)), id);
    }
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
