import assert from 'node:assert/strict';
import test from 'node:test';
import { car } from '../cases/car.ts';
import { elevator } from '../cases/elevator.ts';
import { wedding } from '../cases/wedding.ts';
import { office } from '../cases/office.ts';
import { BANK, DUEL, canWipe, duelOptions, itemOf, otherCase, pickQuestions, playable, proofs, resolve, suspicion, winner, type Round } from './duel.ts';
import { has, newPhone } from './engine.ts';
import type { CaseFile, PhoneState } from './types.ts';

const CASES = [elevator, wedding, car, office];
const seeded = (n: number) => () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
const pick = <T>(xs: T[], r: () => number) => xs[Math.floor(r() * xs.length)];

test('every case has enough questions for a round and readable options', () => {
  for (const c of CASES) {
    assert.ok(playable(c).length >= DUEL.questions, `${c.id}: ${playable(c).length}`);
    for (const q of playable(c)) {
      assert.ok(duelOptions(q).length >= 2, `${c.id} ${q.id}`);
      for (const o of duelOptions(q)) for (const e of proofs(q, o.id)) assert.ok(c.evidence[e], `${c.id} ${e}`);
    }
    assert.equal(pickQuestions(c, seeded(7)).length, DUEL.questions);
  }
});

test('deleted evidence proves nothing, kept evidence proves the lie', () => {
  const q = elevator.questions.find((x) => x.id === 'chair')!;
  const [proof] = proofs(q, 'randy');
  assert.equal(resolve(q, 'randy', { believed: false, evidence: proof }, newPhone()).outcome, 'caught');
  assert.equal(resolve(q, 'randy', { believed: false, evidence: proof }, { ...newPhone(), deleted: [proof] }).outcome, 'wrong');
  assert.equal(resolve(q, 'randy', { believed: true }, newPhone()).outcome, 'fooled');
});

test('wipes are limited and the bank costs more', () => {
  const p = { ...newPhone(), deleted: Array.from({ length: DUEL.wipes - 1 }, (_, i) => `x${i}`) };
  assert.ok(canWipe(p));
  assert.ok(!canWipe(p, DUEL.bankCost));
});

test('the lower suspicion wins', () => {
  const r = (outcome: Round['outcome']): Round => ({ questionId: 'q', optionId: 'o', outcome });
  assert.equal(winner([r('fooled')], [r('caught')]), 0);
  assert.equal(winner([r('truth')], [r('truth')]), null);
  const flat = [r('wrong'), r('wrong'), r('wrong'), r('wrong')];
  assert.equal(winner(flat, [r('fooled'), ...flat]), 1);
});

/** lie: how often the player lies. sharp: how often the detective files something that proves a lie. */
function play(c: CaseFile, lie: number, sharp: number, r: () => number) {
  const phone: PhoneState = { ...newPhone(), deleted: [] };
  const all = [...c.threads.flatMap((x) => x.messages), ...c.photos, ...c.notes, ...c.voices].map((x) => x.id);
  while (canWipe(phone)) { const id = pick(all, r); if (!phone.deleted.includes(id)) phone.deleted.push(id); }
  const useful = [...new Set(playable(c).flatMap((q) => duelOptions(q).flatMap((o) => proofs(q, o.id))))].filter((e) => has(phone, e));
  const file: string[] = [];
  while (file.length < DUEL.dossier) { const e = r() < sharp ? pick(useful, r) : pick(all, r); if (has(phone, e) && !file.includes(e)) file.push(e); }
  return suspicion(pickQuestions(c, r).map((q) => {
    const lies = duelOptions(q).filter((o) => proofs(q, o.id).length), rest = duelOptions(q).filter((o) => !proofs(q, o.id).length);
    const o = pick(r() < lie || !rest.length ? lies : rest, r);
    const hit = file.find((e) => resolve(q, o.id, { believed: false, evidence: e }, phone).outcome === 'caught');
    return resolve(q, o.id, hit ? { believed: false, evidence: hit } : { believed: true }, phone);
  }));
}
const mean = (c: CaseFile, lie: number, sharp: number) => { const r = seeded(42); let n = 0; for (let i = 0; i < 300; i++) n += play(c, lie, sharp, r); return n / 300; };

test('balance: lying pays against a careless detective and backfires against a careful one', () => {
  for (const c of CASES) {
    assert.ok(mean(c, 1, 0.1) < DUEL.start - 5, `${c.id} careless ${mean(c, 1, 0.1)}`);
    assert.ok(mean(c, 1, 1) > DUEL.start, `${c.id} careful ${mean(c, 1, 1)}`);
  }
});

test('everything in the case file has a name, everything that breaks a lie can go in it', () => {
  for (const c of CASES) {
    const ids = [...c.threads.flatMap((x) => x.messages), ...c.photos, ...c.notes, ...c.voices].map((x) => x.id);
    for (const id of [...ids, BANK]) assert.ok(itemOf(c, id).title && itemOf(c, id).text, id);
    for (const q of playable(c)) for (const o of duelOptions(q)) for (const e of proofs(q, o.id)) {
      const kept = e.startsWith(BANK) ? BANK : e;
      assert.ok(kept === BANK || ids.includes(kept), `${c.id} ${e}`);
      assert.equal(resolve(q, o.id, { believed: false, evidence: kept }, newPhone()).outcome, 'caught', `${c.id} ${e}`);
    }
  }
});

test('the second round uses another story', () => {
  const ids = CASES.map((c) => c.id);
  for (const id of ids) assert.notEqual(otherCase(ids, id), id);
});

test('with one open story both rounds use it', () => {
  assert.equal(otherCase(['elevator'], 'elevator'), 'elevator');
});
