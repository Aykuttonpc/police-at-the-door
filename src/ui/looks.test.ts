import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hasSet, KINDS, LOOKS, NEW_CLOSET, openCloset, SETS, wear, wearSet, wearsSet } from './looks.ts';

test('a saved closet comes back as it was', () => {
  const kept = wear(wear(NEW_CLOSET, 'cop', 'noir'), 'car', 'taxi');
  assert.deepEqual(openCloset(JSON.stringify(kept)), kept);
});

test('a missing, broken or foreign closet opens with the first clothes', () => {
  for (const raw of [null, '', 'x', 'null', '[]', '{"cop":"noir"}', '{"cop":"crown","owned":["crown"]}', '{"owned":"noir"}', '{"car":"noir"}']) assert.deepEqual(openCloset(raw), NEW_CLOSET);
});

test('no two looks share a name in the closet', () => {
  const ids = KINDS.flatMap((k) => LOOKS[k].map((l) => l.id as string));
  assert.equal(new Set(ids).size, ids.length);
});

test('a set holds five paid looks, puts them all on and buys nothing twice', () => {
  for (const { outfit } of SETS) {
    for (const k of KINDS) assert.ok(LOOKS[k].slice(1).some((l) => l.id === outfit[k]), outfit[k]);
    const on = wearSet(wear(NEW_CLOSET, 'cop', outfit.cop), outfit);
    assert.ok(hasSet(on, outfit) && wearsSet(on, outfit));
    assert.equal(on.owned.length, KINDS.length);
    assert.ok(!hasSet(NEW_CLOSET, outfit));
  }
});
