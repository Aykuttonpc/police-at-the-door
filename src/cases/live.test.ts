import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answer, deletable, has, liveDue, newPhone, newTalk } from '../game/engine.ts';
import type { CaseFile, PhoneState } from '../game/types.ts';
import { car } from './car.ts';
import { elevator } from './elevator.ts';
import { wedding } from './wedding.ts';
import { office } from './office.ts';
import { outcomes, phone } from './play.ts';

type Plan = { file: CaseFile; hard: string; free: string[]; runs: PhoneState[] };
const without = (list: string[], ...ids: string[]) => list.filter((x) => !ids.includes(x));

const A = ['r2', 'k1', 'n_excuses', 'c1', 'v_randy', 'p_selfie', 'p_invoice', 'x1', 'x2', 'x3', 'x4', 's4'];
const D = ['v2', 'k1', 'k2', 'd4', 'n_excuses', 'v4', 'v_vince', 'p_swan', 'p_invoice', 'v6', 'f7', 'o4'];
const DK = [...D, 'd1', 'd2', 'd3', 'd5', 'p_chocolate', 'n_numbers'];
const R = ['c2', 's3', 'n_excuses', 'n_timing', 'n_lap', 'v_dale', 'p_wheel', 'p_doorbell', 'u4', 'u5', 'l4', 'l5'];
const RK = [...R, 'k1', 'k2', 'k3', 'k4', 'k5', 'm4'];
const O = ['e1', 'e2', 'k1', 'p_mug', 'p_ballots', 'n_math', 'n_speech', 'v_kyle', 'k2', 'f2', 'm6', 'h7'];
const OQ = [...O, 'h4', 'n_ghosts'];

const PLANS: Plan[] = [
  { file: elevator, hard: 'howard', free: ['got_away', 'brother_in_law', 'shared', 'howard', 'returned'], runs: [
    phone(A, null, true), phone([...A, 'fav_sandra'], 'sandra', true), phone([...A, 'fav_randy'], 'randy', true), phone(A, 'group', true),
    phone(without(A, 'x1', 'x2', 'x3', 'x4'), 'carl', true), phone(without(A, 'x1', 'x2', 'x3', 'x4'), 'group'), phone(without(A, 'v_randy'), null, true),
  ] },
  { file: wedding, hard: 'freddy', free: ['got_away', 'best_man', 'shared', 'freddy', 'honeymoon'], runs: [
    phone(DK, null, true), phone([...DK, 'fav_dana'], 'dana', true), phone([...DK, 'fav_vince'], 'vince', true), phone(DK, 'group', true),
    phone(without(DK, 'v_vince'), null, true), phone([...D, 'fav_ned'], 'ned', true), phone(D, 'group'),
  ] },
  { file: car, hard: 'insurance', free: ['got_away', 'travis', 'artwork', 'insurance', 'president'], runs: [
    phone(RK, null, true), phone([...RK, 'fav_mother_in_law'], 'mother_in_law', true), phone([...RK, 'fav_travis'], 'travis', true), phone([...RK, 'v_travis'], null, true),
    phone([...RK, 'fav_group'], 'group', true), phone([...R, 'fav_gus'], 'gus', true), phone([...R, 'fav_gus'], 'gus'), phone([...R, 'u3'], null, true),
  ] },
  { file: office, hard: 'diane', free: ['got_away', 'shared', 'paige', 'diane', 'ghost'], runs: [
    phone([...OQ, 'r3', 'n_letter'], null, true), phone([...OQ, 'r3', 'fav_earl'], 'earl', true), phone([...OQ, 'p_cubicle', 'e5', 'fav_diane'], 'diane', true),
    phone([...OQ, 'p_cubicle', 'e5', 'n_letter'], null, true), phone([...OQ, 'p_parking', 'n_letter', 'fav_group'], 'group', true), phone([...OQ, 'p_parking'], null, true),
    phone([...O, 'r3', 'fav_kyle'], 'kyle', true), phone([...O, 'p_parking', 'fav_group'], 'group'),
  ] },
];

type Arrived = NonNullable<PhoneState['live']>;
const all = (c: CaseFile, pick: 0 | 1 | null): Arrived => Object.fromEntries(c.live.map((x) => [x.id, pick === null ? null : x.answers[pick].id]));
/** Every message alone with each answer, then all three together: 27 full combinations would only repeat these. */
const states = (c: CaseFile): Arrived[] => [
  ...c.live.flatMap((x) => [null, ...x.answers.map((a) => a.id)].map((a) => ({ [x.id]: a }))),
  all(c, 0), all(c, 1), all(c, null),
];
const share = (plan: Plan, p: PhoneState) => {
  const { count, total } = outcomes(plan.file, p);
  return { count, free: plan.free.reduce((n, e) => n + (count[e] ?? 0), 0) / total, hard: (count[plan.hard] ?? 0) / total };
};

for (const plan of PLANS) {
  const c = plan.file;

  test(`${c.id}: live texts are complete`, () => {
    assert.equal(c.live.length, 3);
    for (const x of c.live) {
      assert.ok(c.threads.some((th) => th.id === x.thread), x.id);
      assert.equal(x.answers.length, 2);
      for (const id of [x.id, ...x.answers.map((a) => a.id)]) {
        assert.ok(id.startsWith('new_') && c.evidence[id], id);
        assert.ok(deletable(c).includes(id), id);
        assert.ok(!has(newPhone(), id), `${id} shows before it arrives`);
      }
      for (const r of [...(x.reads ?? []), ...x.answers.flatMap((a) => a.reads)]) {
        const q = c.questions.find((y) => y.id === r.question);
        assert.ok(q?.options(newPhone(), newTalk()).some((o) => o.id === r.option), `${x.id}: ${r.question}/${r.option}`);
        assert.equal(r.delta < 0, !!r.good, `${x.id}: ${r.reply}`);
      }
    }
  });

  test(`${c.id}: a reply changes the questioning, deleting it undoes that`, () => {
    for (const x of c.live)
      for (const a of x.answers) {
        let changed = 0;
        for (const run of plan.runs)
          for (const r of a.reads) {
            const o = (p: PhoneState) => {
              const option = c.questions.find((y) => y.id === r.question)!.options(p, newTalk()).find((y) => y.id === r.option)!;
              return answer(option, p, newTalk()).verdict;
            };
            const read = o({ ...run, live: { [x.id]: a.id } });
            if (read.evidence === a.id) changed++;
            assert.deepEqual(o({ ...run, live: { [x.id]: a.id }, deleted: [...run.deleted, x.id, a.id] }), o(run));
          }
        assert.ok(changed > 0, a.id);
      }
  });

  test(`${c.id}: balance holds with live texts too`, () => {
    const ids = without(deletable(c), ...c.live.flatMap((x) => [x.id, ...x.answers.map((a) => a.id)]));
    for (const live of states(c)) {
      const name = JSON.stringify(live);
      const lazy = share(plan, { ...newPhone(), live });
      assert.equal(lazy.free - lazy.hard, 0, name);
      assert.ok(lazy.hard < 0.06 && lazy.count.confession, name);
      for (const f of [null, ...Object.keys(c.favors)]) {
        const wiped = share(plan, { ...phone([...ids, `fav_${f}`], f, true), live });
        assert.ok(wiped.free < 0.05 && wiped.count.confession, `wiped everything ${f} ${name}: ${wiped.free}`);
      }
      plan.runs.forEach((run, i) => {
        const right = share(plan, { ...run, live });
        assert.ok(right.free > 0.1 && right.free < 0.8, `right phone ${i} ${name}: ${right.free}`);
      });
    }
  });
}

test('texts arrive in order, fast deleters get them early', () => {
  assert.equal(liveDue(elevator, newPhone(), 0), undefined);
  assert.equal(liveDue(elevator, newPhone(), 45), elevator.live[0]);
  assert.equal(liveDue(elevator, phone(['g1', 'g2', 'g3', 'g4']), 0), elevator.live[0]);
  assert.equal(liveDue(elevator, { ...newPhone(), live: { [elevator.live[0].id]: null } }, 60), undefined);
  assert.equal(liveDue(elevator, { ...newPhone(), live: all(elevator, null) }, 999), undefined);
});
