import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CASES } from '../cases/index.ts';
import { plan } from './nudge.ts';
import { isNear, openRank, pointsOf, RANKS, rankOf } from './ranks.ts';

test('ranks climb, and the free case alone reaches the third', () => {
  for (let i = 1; i < RANKS.length; i++) assert.ok(RANKS[i].at > RANKS[i - 1].at);
  const free = CASES.find((c) => c.file && !c.price)!;
  assert.ok(rankOf(Object.keys(free.file!.endings).length).step >= 2);
});
test('endings and stamps both count', () => {
  assert.equal(pointsOf({ a: ['x', 'y'], b: ['z'] }, 4), 7);
  assert.deepEqual(rankOf(7), { step: 2, name: 'Smooth talker', next: 'Professional liar', have: 7, need: 10, part: 0.4 });
  assert.equal(rankOf(0).part, 0);
  assert.deepEqual([rankOf(99).step, rankOf(99).next, rankOf(99).part], [RANKS.length - 1, null, 1]);
});
test('a damaged save starts from the first rank', () => {
  assert.deepEqual([null, 'x', '-1', '99', '2.5', '3'].map(openRank), [0, 0, 0, 0, 0, 3]);
});
test('the second note mentions a rank only when it is close', () => {
  const now = new Date(2026, 11, 30, 14), title = (points: number) => plan(now, isNear(rankOf(points)))[1].title;
  assert.equal(title(9), 'So close to a new rank');
  assert.notEqual(title(6), 'So close to a new rank'); assert.notEqual(title(0), 'So close to a new rank'); assert.notEqual(title(99), 'So close to a new rank');
});
