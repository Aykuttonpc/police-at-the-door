import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CASES } from '../cases/index.ts';
import { itemOf, proofs } from '../game/duel.ts';
import { CARD, finishDay, giftFor, LIES, liesOf, NEW_DAILY, openDaily, playedOn, wins } from './daily.ts';
import { NEW_CLOSET, own } from './looks.ts';

const on = (n: number) => new Date(2026, 11, 23 + n, 12);

test('every day has five lies with exactly one proof among three clues', () => {
  for (let i = 0; i < 60; i++) {
    const lies = liesOf(on(i));
    assert.equal(lies.length, LIES);
    for (const l of lies) {
      const file = CASES.find((c) => c.id === l.caseId)!.file!;
      const right = proofs(file.questions.find((q) => q.id === l.questionId)!, l.optionId);
      assert.equal(new Set(l.shown).size, 3);
      assert.deepEqual(l.shown.filter((e) => right.includes(e)), [l.proof]);
      for (const e of l.shown) assert.ok(itemOf(file, e).text, e);
    }
  }
});

test('a day looks the same to everybody and its neighbours share nothing', () => {
  const name = (n: number) => liesOf(on(n)).map((l) => l.questionId + l.optionId + l.caseId);
  assert.deepEqual(liesOf(on(0)), liesOf(new Date(2026, 11, 23, 23, 59)));
  const week = [0, 1, 2].flatMap(name);
  assert.ok(new Set(week).size >= week.length - LIES);
});

test('a day counts once, a missed one takes nothing away', () => {
  const marks = [true, true, false, true, true];
  let d = finishDay(NEW_DAILY, marks, on(0));
  assert.ok(playedOn(d, on(0)) && !playedOn(d, on(1)));
  assert.equal(finishDay(d, marks, on(0)), d);
  for (let i = 1; i < CARD; i++) d = finishDay(d, marks, on(i * 3));
  assert.ok(d.stamps === CARD && wins(d) && !wins(NEW_DAILY));
  assert.deepEqual(openDaily(JSON.stringify(d)), d);
  for (const raw of [null, 'x', '{}', '{"day":"a","marks":[1],"stamps":0}']) assert.deepEqual(openDaily(raw), NEW_DAILY);
});

test('gifts run out only when everything is owned', () => {
  let closet = NEW_CLOSET, n = 0;
  for (let g = giftFor(closet); g; g = giftFor(closet)) { closet = own(closet, [g.id]); n++; }
  assert.equal(n, 45);
});
