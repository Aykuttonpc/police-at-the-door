import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deletable, newTalk } from '../game/engine.ts';
import type { PhoneState } from '../game/types.ts';
import { office } from './office.ts';
import { outcomes, phone } from './play.ts';

const DELETABLE = deletable(office);
const free = (c: Record<string, number>) => ['got_away', 'shared', 'paige', 'diane', 'ghost'].reduce((n, e) => n + (c[e] ?? 0), 0);

/** Everything that speaks against the narrator, whichever story he tells. */
const base = ['e1', 'e2', 'k1', 'p_mug', 'p_ballots', 'n_math', 'n_speech', 'v_kyle', 'k2', 'f2', 'm6', 'h7'];
/** What opens the question about Diane's list. */
const quiet = ['h4', 'n_ghosts'];
const RUNS: [string, PhoneState][] = [
  ['acting manager, no help', phone([...base, ...quiet, 'r3', 'n_letter'], null, true)],
  ['acting manager, Earl', phone([...base, ...quiet, 'r3', 'fav_earl'], 'earl', true)],
  ['Paige, Diane', phone([...base, ...quiet, 'p_cubicle', 'e5', 'fav_diane'], 'diane', true)],
  ['Paige, no help', phone([...base, ...quiet, 'p_cubicle', 'e5', 'n_letter'], null, true)],
  ['shared, group', phone([...base, ...quiet, 'p_parking', 'n_letter', 'fav_group'], 'group', true)],
  ['shared, cake', phone([...base, ...quiet, 'p_parking'], null, true)],
  ['Diane, Kyle vouches', phone([...base, 'r3', 'fav_kyle'], 'kyle', true)],
  ['Diane, bank kept', phone([...base, 'p_parking', 'fav_group'], 'group')],
];

test('scale and ids', () => {
  assert.equal(new Set(DELETABLE).size, DELETABLE.length);
  assert.deepEqual([office.threads.length, office.photos.length, office.notes.length, office.voices.length, office.bank.length], [7, 6, 6, 4, 8]);
  assert.deepEqual([Object.keys(office.favors).length, office.questions.length, Object.keys(office.endings).length], [4, 12, 8]);
  for (const f of Object.keys(office.favors)) assert.ok(office.threads.some((x) => x.id === f) && office.evidence[`fav_${f}`], f);
  for (const e of Object.keys(office.evidence)) assert.ok(/^(bank|fav_)/.test(e) || DELETABLE.includes(e), e);
  for (const [name, p] of RUNS) for (const id of p.deleted) assert.ok(DELETABLE.includes(id) || id === `fav_${p.favor}`, `${name}: ${id}`);
  assert.equal(Object.keys(office.endings).at(-1), 'arrested');
  assert.ok(office.endings.arrested.bad);
});

test('nobody lies their way out with a full phone', () => {
  const { count, total } = outcomes(office, phone());
  console.log('keeper', count, total);
  assert.equal(free(count) - (count.diane ?? 0), 0);
  assert.ok(count.diane && count.diane / total < 0.06);
  assert.ok(count.confession);
});

test('wiping everything does not work', () => {
  for (const f of [null, ...Object.keys(office.favors)]) {
    const { count, total } = outcomes(office, phone([...DELETABLE, ...(f ? [`fav_${f}`] : [])], f, true));
    console.log('wiped everything', f, `${((free(count) / total) * 100).toFixed(1)}% walk`);
    assert.ok(free(count) / total < 0.05, `${f}: ${JSON.stringify(count)}`);
    assert.ok(count.confession);
  }
});

test('deleting the right evidence opens every ending', () => {
  const seen = new Set<string>();
  for (const [name, p] of RUNS) {
    const { count, total } = outcomes(office, p);
    Object.keys(count).forEach((k) => seen.add(k));
    const share = free(count) / total;
    console.log(name, count, `${Math.round(share * 100)}% walk`);
    assert.ok(share > 0.1 && share < 0.8, `${name} is off balance: ${share}`);
  }
  assert.deepEqual([...seen].sort(), Object.keys(office.endings).sort());
});

test('a favor text left on the phone counts against you', () => {
  const pen = office.questions.find((x) => x.id === 'pens')!;
  const clean = [...base, 'r3', 'p_cubicle', 'e5', 'p_parking'];
  for (const [favor, option] of [['earl', 'by_phone'], ['diane', 'paige'], ['group', 'shared']]) {
    const pick = (p: PhoneState) => pen.options(p, newTalk()).find((o) => o.id === option)!.judge(p, newTalk()).delta;
    assert.ok(pick(phone(clean, favor, true)) > 0, favor);
    assert.ok(pick(phone([...clean, `fav_${favor}`], favor, true)) < 0, favor);
  }
  const intern = office.questions.find((x) => x.id === 'kyle')!;
  const asked = (p: PhoneState) => intern.ask(p, newTalk()).delta ?? 0;
  assert.ok(asked(phone(base, 'kyle', true)) > asked(phone([...base, 'fav_kyle'], 'kyle', true)));
});

test('deleting what clears you lets Diane walk', () => {
  for (const gone of [['r1', 'v_diane'], ['h4', 'r1']]) {
    const { count } = outcomes(office, phone([...base, ...gone], null, true));
    assert.ok(!count.diane, gone.join());
  }
});

test('the ghost employees only surface when you stand by the list', () => {
  const { count } = outcomes(office, phone([...base, ...quiet, 'e6', 'g8', 'g9'], null, true));
  assert.ok(!count.ghost && count.got_away);
});

test('you cannot call it a bribe after answering the offer', () => {
  const q = office.questions.find((x) => x.id === 'job_offer')!;
  const bribe = (p: PhoneState) => q.options(p, newTalk()).find((o) => o.id === 'bribe')!.judge(p, newTalk());
  assert.ok(bribe(phone()).delta > 0);
  assert.equal(bribe(phone(['h7'])).flag, 'offer');
});
