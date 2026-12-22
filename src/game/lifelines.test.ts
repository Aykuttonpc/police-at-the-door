import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CASES } from '../cases/index.ts';
import { answer, deletable, isOver, newPhone, newTalk, nextIndex, openQuestion } from './engine.ts';
import { FREE_A_DAY, LACE_SECONDS, NEW_PURSE, PACK, leftOf, openPurse, restock, spend, today, withoutLace, worst } from './lifelines.ts';

test('free lifelines come back the next day and never pile up', () => {
  let p = NEW_PURSE;
  assert.equal(leftOf(p, 'a'), FREE_A_DAY);
  for (let i = 0; i < FREE_A_DAY; i++) p = spend(p, 'a');
  assert.deepEqual([leftOf(p, 'a'), leftOf(p, 'b'), leftOf(p, 'c')], [0, FREE_A_DAY, FREE_A_DAY]);
  assert.equal(today(new Date(2026, 11, 23, 23, 59)), '2026-12-23');
});

test('bought lifelines are used last and stay', () => {
  let p = restock(NEW_PURSE);
  for (let i = 0; i < FREE_A_DAY; i++) p = spend(p, 'a');
  assert.equal(p.extra, PACK);
  p = spend(p, 'a');
  assert.deepEqual([p.extra, leftOf(p, 'a'), leftOf(p, 'b')], [PACK - 1, PACK - 1, PACK - 1 + FREE_A_DAY]);
  assert.deepEqual(openPurse(JSON.stringify(p)), p);
  for (const raw of [null, '', '{', '{}', '{"day":"a","used":-1,"extra":0}', '{"day":1,"used":0,"extra":0}']) assert.deepEqual(openPurse(raw), NEW_PURSE);
});

test('the shoelace stops the climb once and only once', () => {
  const lace = { kind: 'lace', at: 40 } as const;
  assert.deepEqual([10, 40, 55, 40 + LACE_SECONDS, 100].map((s) => withoutLace(s, lace)), [10, 40, 40, 40, 100 - LACE_SECONDS]);
  assert.equal(withoutLace(100, null), 100);
  assert.equal(withoutLace(100, { kind: 'undo', at: 40 }), 100);
});

test('the crossed out answer is the worst one and at least two are left', () => {
  for (const { file } of CASES) {
    if (!file) continue;
    let crossed = 0;
    for (const p of [newPhone(), { deleted: deletable(file), favor: null, bankRemoved: true }])
      for (let pick = 0; pick < 4; pick++) {
        let talk = newTalk();
        for (let i = 0; !isOver(file, talk, i);) {
          const q = file.questions[i];
          const opened = openQuestion(q, p, talk);
          if (isOver(file, opened.talk, i)) break;
          const options = q.options(p, opened.talk);
          const bad = worst(q, p, opened.talk);
          if (bad) {
            crossed++;
            assert.ok(options.length > 2, q.id);
            const delta = answer(bad, p, opened.talk).verdict.delta;
            assert.ok(delta > 0 && options.every((o) => answer(o, p, opened.talk).verdict.delta <= delta), q.id);
          }
          talk = answer(options[pick % options.length], p, opened.talk).talk;
          i = nextIndex(file, i, p, talk);
        }
      }
    assert.ok(crossed > 5, file.id);
  }
});
