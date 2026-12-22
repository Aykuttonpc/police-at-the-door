import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CASES } from '../cases/index.ts';
import { setCase, setLang, t } from '../i18n/index.ts';
import { canWrite } from './letters.ts';
import { buildSet, SETS } from './sets.ts';

const LIMIT = 12000;

test('her vakanın kendi kapısı var, yazısı iki dilde yazılabiliyor', () => {
  for (const c of CASES) {
    const set = SETS[c.id];
    assert.ok(set, c.id);
    assert.ok(canWrite(set.sign), set.sign);
    setLang('en');
    setCase(c.en);
    const en = t(set.sign);
    if (/[A-Z]/.test(set.sign)) assert.notEqual(en, set.sign);
    assert.ok(canWrite(en), en);
    setLang('tr');
    setCase();
  }
});

test('sahneler hafif kalıyor', () => {
  for (const id of Object.keys(SETS)) {
    const { solid, glow } = buildSet(id, SETS[id].sign);
    const triangles = (solid.index!.count + glow.index!.count) / 3;
    assert.ok(triangles < LIMIT, `${id}: ${triangles}`);
  }
});
