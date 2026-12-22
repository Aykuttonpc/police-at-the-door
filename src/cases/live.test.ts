import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answer, deletable, has, liveDue, newPhone, newTalk } from '../game/engine.ts';
import type { CaseFile, PhoneState } from '../game/types.ts';
import { araba } from './araba.ts';
import { asansor } from './asansor.ts';
import { dugun } from './dugun.ts';
import { ofis } from './ofis.ts';
import { outcomes, phone } from './play.ts';

type Plan = { file: CaseFile; hard: string; free: string[]; runs: PhoneState[] };
const without = (list: string[], ...ids: string[]) => list.filter((x) => !ids.includes(x));

const A = ['r2', 'k1', 'n_bahane', 'c1', 'v_rifat', 'p_selfie', 'p_fatura', 'x1', 'x2', 'x3', 'x4', 's4'];
const D = ['v2', 'k1', 'k2', 'd4', 'n_bahane', 'v4', 's_volkan', 'p_kugu', 'p_fis', 'v6', 'f7', 'o4'];
const DK = [...D, 'd1', 'd2', 'd3', 'd5', 'p_cikolata', 'n_hesap'];
const R = ['c2', 's3', 'n_bahane', 'n_soru', 'n_tur', 'v_guvenlik', 'p_direksiyon', 'p_kamera', 'u4', 'u5', 'l4', 'l5'];
const RK = [...R, 'k1', 'k2', 'k3', 'k4', 'k5', 'm4'];
const O = ['e1', 'e2', 'k1', 'p_kupa', 'p_pusula', 'n_tablo', 'n_konusma', 'v_efe', 'k2', 'f2', 'm6', 'h7'];
const OQ = [...O, 'h4', 'n_liste'];

const PLANS: Plan[] = [
  { file: asansor, hard: 'hikmet', free: ['yirttin', 'bacanak', 'ortak', 'hikmet', 'iade'], runs: [
    phone(A, null, true), phone([...A, 'fav_sevgi'], 'sevgi', true), phone([...A, 'fav_rifat'], 'rifat', true), phone(A, 'grup', true),
    phone(without(A, 'x1', 'x2', 'x3', 'x4'), 'cemil', true), phone(without(A, 'x1', 'x2', 'x3', 'x4'), 'grup'), phone(without(A, 'v_rifat'), null, true),
  ] },
  { file: dugun, hard: 'ferdi', free: ['yirttin', 'sagdic', 'ortak', 'ferdi', 'balayi'], runs: [
    phone(DK, null, true), phone([...DK, 'fav_derya'], 'derya', true), phone([...DK, 'fav_volkan'], 'volkan', true), phone(DK, 'grup', true),
    phone(without(DK, 's_volkan'), null, true), phone([...D, 'fav_nedim'], 'nedim', true), phone(D, 'grup'),
  ] },
  { file: araba, hard: 'sigorta', free: ['yirttin', 'cenk', 'eser', 'sigorta', 'yonetici'], runs: [
    phone(RK, null, true), phone([...RK, 'fav_kayinvalide'], 'kayinvalide', true), phone([...RK, 'fav_cenk'], 'cenk', true), phone([...RK, 'v_cenk'], null, true),
    phone([...RK, 'fav_grup'], 'grup', true), phone([...R, 'fav_usta'], 'usta', true), phone([...R, 'fav_usta'], 'usta'), phone([...R, 'u3'], null, true),
  ] },
  { file: ofis, hard: 'berrin', free: ['yirttin', 'ortak', 'yazici', 'berrin', 'hayalet'], runs: [
    phone([...OQ, 'r3', 'n_mektup'], null, true), phone([...OQ, 'r3', 'fav_rahmi'], 'rahmi', true), phone([...OQ, 'p_yazici', 'e5', 'fav_berrin'], 'berrin', true),
    phone([...OQ, 'p_yazici', 'e5', 'n_mektup'], null, true), phone([...OQ, 'p_otopark', 'n_mektup', 'fav_grup'], 'grup', true), phone([...OQ, 'p_otopark'], null, true),
    phone([...O, 'r3', 'fav_efe'], 'efe', true), phone([...O, 'p_otopark', 'fav_grup'], 'grup'),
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

  test(`${c.id}: canlı mesajlar eksiksiz`, () => {
    assert.equal(c.live.length, 3);
    for (const x of c.live) {
      assert.ok(c.threads.some((th) => th.id === x.thread), x.id);
      assert.equal(x.answers.length, 2);
      for (const id of [x.id, ...x.answers.map((a) => a.id)]) {
        assert.ok(id.startsWith('new_') && c.evidence[id], id);
        assert.ok(deletable(c).includes(id), id);
        assert.ok(!has(newPhone(), id), `${id} gelmeden görünüyor`);
      }
      for (const r of [...(x.reads ?? []), ...x.answers.flatMap((a) => a.reads)]) {
        const q = c.questions.find((y) => y.id === r.question);
        assert.ok(q?.options(newPhone(), newTalk()).some((o) => o.id === r.option), `${x.id}: ${r.question}/${r.option}`);
        assert.equal(r.delta < 0, !!r.good, `${x.id}: ${r.reply}`);
      }
    }
  });

  test(`${c.id}: verilen cevap sorguyu değiştirir, silinince etkisi kalmaz`, () => {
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

  test(`${c.id}: denge canlı mesajlarla da korunur`, () => {
    const ids = without(deletable(c), ...c.live.flatMap((x) => [x.id, ...x.answers.map((a) => a.id)]));
    for (const live of states(c)) {
      const name = JSON.stringify(live);
      const lazy = share(plan, { ...newPhone(), live });
      assert.equal(lazy.free - lazy.hard, 0, name);
      assert.ok(lazy.hard < 0.06 && lazy.count.itiraf, name);
      for (const f of [null, ...Object.keys(c.favors)]) {
        const wiped = share(plan, { ...phone([...ids, `fav_${f}`], f, true), live });
        assert.ok(wiped.free < 0.05 && wiped.count.itiraf, `hepsini silen ${f} ${name}: ${wiped.free}`);
      }
      plan.runs.forEach((run, i) => {
        const right = share(plan, { ...run, live });
        assert.ok(right.free > 0.1 && right.free < 0.8, `doğru telefon ${i} ${name}: ${right.free}`);
      });
    }
  });
}

test('mesajlar sırayla gelir, hızlı silen erken alır', () => {
  assert.equal(liveDue(asansor, newPhone(), 0), undefined);
  assert.equal(liveDue(asansor, newPhone(), 45), asansor.live[0]);
  assert.equal(liveDue(asansor, phone(['g1', 'g2', 'g3', 'g4']), 0), asansor.live[0]);
  assert.equal(liveDue(asansor, { ...newPhone(), live: { [asansor.live[0].id]: null } }, 60), undefined);
  assert.equal(liveDue(asansor, { ...newPhone(), live: all(asansor, null) }, 999), undefined);
});
