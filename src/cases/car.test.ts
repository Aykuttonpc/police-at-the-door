import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answer, deletable, newPhone, newTalk } from '../game/engine.ts';
import type { PhoneState } from '../game/types.ts';
import { car } from './car.ts';
import { outcomes, phone } from './play.ts';

const free = (c: Record<string, number>) => ['got_away', 'travis', 'artwork', 'insurance', 'president'].reduce((n, k) => n + (c[k] ?? 0), 0);
const tow = ['k1', 'k2', 'k3', 'k4', 'k5', 'm4'];
const drive = ['c2', 's3', 'n_excuses', 'n_timing', 'n_lap', 'v_dale', 'p_wheel', 'p_doorbell', 'u4', 'u5', 'l4', 'l5'];
const key = [...drive, ...tow];

test('ids are unique and everything deletable exists', () => {
  const ids = deletable(car);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(key.filter((k) => !ids.includes(k)), []);
  for (const id of Object.keys(car.favors)) assert.ok(car.threads.some((x) => x.id === id) && car.evidence[`fav_${id}`], id);
});

test('nobody lies their way out with a full phone', () => {
  const { count, total } = outcomes(car, newPhone());
  console.log('wiped nothing', JSON.stringify(count), total);
  assert.equal(free(count) - (count.insurance ?? 0), 0);
  assert.ok((count.insurance ?? 0) / total < 0.06);
  assert.ok(count.confession);
});

test('wiping everything does not work', () => {
  for (const f of [null, ...Object.keys(car.favors)]) {
    const { count, total } = outcomes(car, phone([...deletable(car), ...(f ? [`fav_${f}`] : [])], f, true));
    console.log('wiped everything', f, JSON.stringify(count));
    assert.ok(free(count) / total < 0.05, `${f}: ${JSON.stringify(count)}`);
  }
});

test('deleting the right evidence opens every ending', () => {
  const seen = new Set<string>();
  const runs: [string, PhoneState][] = [
    ['hand brake', phone(key, null, true)],
    ['mother-in-law', phone([...key, 'fav_mother_in_law'], 'mother_in_law', true)],
    ['travis', phone([...key, 'fav_travis'], 'travis', true)],
    ['travis, voice note deleted', phone([...key, 'v_travis'], null, true)],
    ['artwork', phone([...key, 'fav_group'], 'group', true)],
    ['insurance, app deleted', phone([...drive, 'fav_gus'], 'gus', true)],
    ['insurance, bank kept', phone([...drive, 'fav_gus'], 'gus')],
    ['odometer, reply to Gus deleted', phone([...drive, 'u3'], null, true)],
  ];
  for (const [name, p] of runs) {
    const { count, total } = outcomes(car, p);
    Object.keys(count).forEach((k) => seen.add(k));
    const share = free(count) / total;
    console.log(name, JSON.stringify(count), `${Math.round(share * 100)}% walk`);
    assert.ok(share > 0.1 && share < 0.8, `${name} is off balance: ${share}`);
  }
  assert.deepEqual([...seen].sort(), Object.keys(car.endings).sort());
});

test('a favor text left on the phone counts against you', () => {
  const delta = (question: string, id: string, p: PhoneState) => {
    const q = car.questions.find((x) => x.id === question)!;
    return answer(q.options(p, newTalk()).find((o) => o.id === id)!, p, newTalk()).verdict.delta;
  };
  for (const [question, option, f] of [['pool', 'travis', 'travis'], ['pool', 'rolled_off', 'mother_in_law'], ['pool', 'artwork', 'group'], ['last', 'reported_early', 'gus']]) {
    assert.ok(delta(question, option, phone(drive, f, true)) > 0);
    assert.ok(delta(question, option, phone([...drive, 'k2', `fav_${f}`], f, true)) < (f === 'gus' ? 20 : 0));
  }
});

test('without the tow truck trail the mother-in-law walks', () => {
  const { count } = outcomes(car, phone(key, null, true));
  assert.ok(!count.insurance && !count.family);
});

test('with every trace of the president’s swim gone that ending stays shut', () => {
  const { count } = outcomes(car, phone([...key, 'l1', 'l3', 'v_craig'], null, true));
  assert.ok(!count.president && count.got_away);
  assert.ok(!outcomes(car, phone([...key, 'g1'], null, true)).count.president);
});

test('the reply to the neighbor gives you away when it is left alone', () => {
  const q = car.questions.find((x) => x.id === 'phone')!;
  const verdict = (p: PhoneState) => q.options(p, newTalk()).find((o) => o.id === 'deleted_nothing')!.judge(p, newTalk());
  assert.equal(verdict(phone(['l4'])).evidence, 'l5');
  assert.equal(verdict(phone(['l4', 'l5'])).evidence, undefined);
});

test('getting caught is the last ending', () => {
  assert.equal(Object.keys(car.endings).at(-1), 'arrested');
  assert.equal(Object.values(car.endings).filter((e) => e.bad).length, 1);
});

