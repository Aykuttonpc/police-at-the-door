import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dressed, hasSet, KINDS, LOOKS, NEW_CLOSET, openCloset, own, SETS, wear, wearSet, wearsSet } from './looks.ts';

test('a saved closet comes back as it was', () => {
  const kept = wear(wear(own(NEW_CLOSET, ['noir', 'taxi']), 'cop', 'noir'), 'car', 'taxi');
  assert.deepEqual(openCloset(JSON.stringify(kept)), kept);
});

test('a missing, broken or foreign closet opens with the first clothes', () => {
  for (const raw of [null, '', 'x', 'null', '[]', '{"cop":"crown","owned":["crown"]}', '{"owned":"noir"}', '{"car":"noir"}']) assert.deepEqual(openCloset(raw), NEW_CLOSET);
  assert.deepEqual(dressed(openCloset('{"cop":"noir"}'), false), { ...NEW_CLOSET, all: false });
});

test('a pass lends every look and takes back only what was not bought', () => {
  const mine = wear(own(NEW_CLOSET, ['taxi']), 'car', 'taxi');
  const lent = wear(dressed(mine, true), 'cop', 'noir');
  assert.deepEqual([lent.cop, lent.owned], ['noir', ['taxi']]);
  const kept = openCloset(JSON.stringify(lent));
  const after = dressed(kept, false);
  assert.deepEqual([after.cop, after.car], ['uniform', 'taxi']);
  assert.ok(!hasSet(after, SETS[0].outfit) && hasSet(dressed(kept, true), SETS[0].outfit));
});

test('no two looks share a name in the closet', () => {
  const ids = KINDS.flatMap((k) => LOOKS[k].map((l) => l.id as string));
  assert.equal(new Set(ids).size, ids.length);
});

test('a set holds five paid looks, puts them all on and only when they are owned', () => {
  for (const { outfit } of SETS) {
    for (const k of KINDS) assert.ok(LOOKS[k].slice(1).some((l) => l.id === outfit[k]), outfit[k]);
    const on = wearSet(own(NEW_CLOSET, KINDS.map((k) => outfit[k])), outfit);
    assert.ok(hasSet(on, outfit) && wearsSet(on, outfit));
    assert.equal(on.owned.length, KINDS.length);
    assert.ok(!hasSet(NEW_CLOSET, outfit));
    assert.deepEqual(wearSet(NEW_CLOSET, outfit), NEW_CLOSET);
  }
});
