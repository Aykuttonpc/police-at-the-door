import assert from 'node:assert/strict';
import { test } from 'node:test';
import { araba } from '../cases/araba.ts';
import { asansor } from '../cases/asansor.ts';
import { newPhone, newTalk } from './engine.ts';
import { pack, unpack, type Saved } from './save.ts';

const cases = [asansor, araba];
const [first, second] = asansor.live;
const run: Saved = {
  caseId: 'asansor', timed: true, elapsed: 97, replied: true, index: null, talk: newTalk(),
  phone: { deleted: ['r2', first.id, 'fav_rifat'], favor: 'rifat', bankRemoved: true, live: { [first.id]: first.answers[1].id, [second.id]: null } },
  waiting: { id: second.id, left: 7 },
};
const door: Saved = { ...run, waiting: null, index: 4, talk: { ...newTalk(), suspicion: 48, claims: ['x'], caughtBy: ['r2'] } };

test('yarım oyun olduğu gibi geri gelir', () => {
  for (const x of [run, door, { ...door, index: asansor.questions.length }]) assert.deepEqual(unpack(pack(asansor, x), cases), x);
  assert.ok(unpack(pack(asansor, { ...run, waiting: null, phone: newPhone() }), cases));
});

test('bozuk ya da eski kayıt sessizce atılır', () => {
  for (const raw of [null, '', '{', 'null', '[]', '7', '"x"', '{}', pack(asansor, run).slice(0, -9)]) assert.equal(unpack(raw, cases), null, String(raw));
  const change = (from: Saved, edit: (d: any) => void) => { const d = JSON.parse(pack(asansor, from)); edit(d); return unpack(JSON.stringify(d), cases); };
  assert.ok(change(run, () => {}) && change(door, () => {}));
  const broken: ((d: any) => void)[] = [
    (d) => { d.v = 0; }, (d) => { d.caseId = 'yok'; }, (d) => { d.caseId = 'araba'; }, (d) => { d.elapsed = '5'; }, (d) => { d.elapsed = -1; },
    (d) => { delete d.phone; }, (d) => { d.phone.deleted = ['silinmis_kimlik']; }, (d) => { d.phone.favor = 'toString'; }, (d) => { d.phone.live = { new_yok: null }; },
    (d) => { d.phone.live[first.id] = 'new_yok_a'; }, (d) => { delete d.talk; }, (d) => { d.talk.suspicion = 400; }, (d) => { d.talk.caughtBy = ['yok']; },
    (d) => { d.talk.flags = null; }, (d) => { d.index = 1.5; }, (d) => { d.index = 99; }, (d) => { d.at = 'baska_soru'; }, (d) => { d.waiting = { id: 'yok', left: 3 }; },
  ];
  broken.forEach((edit, i) => assert.equal(change(i < 10 || i > 16 ? run : door, edit), null, String(edit)));
});
