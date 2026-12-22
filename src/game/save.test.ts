import assert from 'node:assert/strict';
import { test } from 'node:test';
import { car } from '../cases/car.ts';
import { elevator } from '../cases/elevator.ts';
import { newPhone, newTalk } from './engine.ts';
import { pack, unpack, type Saved } from './save.ts';

const cases = [elevator, car];
const [first, second] = elevator.live;
const run: Saved = {
  caseId: 'elevator', timed: true, elapsed: 97, replied: true, index: null, talk: newTalk(),
  phone: { deleted: ['r2', first.id, 'fav_randy'], favor: 'randy', bankRemoved: true, live: { [first.id]: first.answers[1].id, [second.id]: null } },
  waiting: { id: second.id, left: 7 }, line: { kind: 'lace', at: 30 },
};
const door: Saved = { ...run, waiting: null, index: 4, talk: { ...newTalk(), suspicion: 48, claims: ['x'], caughtBy: ['r2'] } };

test('an unfinished game comes back as it was', () => {
  for (const x of [run, door, { ...door, index: elevator.questions.length }]) assert.deepEqual(unpack(pack(elevator, x), cases), x);
  assert.ok(unpack(pack(elevator, { ...run, waiting: null, phone: newPhone() }), cases));
  const { line, ...older } = run;
  assert.deepEqual(unpack(pack(elevator, older as Saved), cases), { ...run, line: null });
});

test('a broken or old save is dropped quietly', () => {
  for (const raw of [null, '', '{', 'null', '[]', '7', '"x"', '{}', pack(elevator, run).slice(0, -9)]) assert.equal(unpack(raw, cases), null, String(raw));
  const change = (from: Saved, edit: (d: any) => void) => { const d = JSON.parse(pack(elevator, from)); edit(d); return unpack(JSON.stringify(d), cases); };
  assert.ok(change(run, () => {}) && change(door, () => {}));
  const broken: ((d: any) => void)[] = [
    (d) => { d.v = 0; }, (d) => { d.caseId = 'deleted_nothing'; }, (d) => { d.caseId = 'car'; }, (d) => { d.elapsed = '5'; }, (d) => { d.elapsed = -1; }, (d) => { d.line = { kind: 'joker', at: 3 }; },
    (d) => { delete d.phone; }, (d) => { d.phone.deleted = ['deleted_id']; }, (d) => { d.phone.favor = 'function toString() { [native code] }'; }, (d) => { d.phone.live = { new_none: null }; },
    (d) => { d.phone.live[first.id] = 'new_none_a'; }, (d) => { delete d.talk; }, (d) => { d.talk.suspicion = 400; }, (d) => { d.talk.caughtBy = ['deleted_nothing']; },
    (d) => { d.talk.flags = null; }, (d) => { d.index = 1.5; }, (d) => { d.index = 99; }, (d) => { d.at = 'other_question'; }, (d) => { d.waiting = { id: 'deleted_nothing', left: 3 }; },
  ];
  broken.forEach((edit, i) => assert.equal(change(i < 11 || i > 17 ? run : door, edit), null, String(edit)));
});
