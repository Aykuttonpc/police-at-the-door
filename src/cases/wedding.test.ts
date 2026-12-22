import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deletable, newPhone, newTalk } from '../game/engine.ts';
import type { PhoneState } from '../game/types.ts';
import { wedding } from './wedding.ts';
import { outcomes, phone } from './play.ts';

const all = deletable(wedding);
const favors = Object.keys(wedding.favors);
const free = (c: Record<string, number>) => (c.got_away ?? 0) + (c.best_man ?? 0) + (c.shared ?? 0) + (c.freddy ?? 0) + (c.honeymoon ?? 0);
const lies = ['v2', 'k1', 'k2', 'd4', 'n_excuses', 'v4', 'v_vince', 'p_swan', 'p_invoice', 'v6', 'f7', 'o4'];
const key = [...lies, 'd1', 'd2', 'd3', 'd5', 'p_chocolate', 'n_numbers'];

test('ids are unique, every thread and favor is backed up', () => {
  assert.equal(new Set(all).size, all.length);
  assert.equal(new Set(wedding.threads.map((x) => x.id)).size, wedding.threads.length);
  for (const id of key) assert.ok(all.includes(id), id);
  for (const f of favors) {
    assert.ok(wedding.threads.some((x) => x.id === f), f);
    assert.ok(wedding.evidence[`fav_${f}`], f);
  }
  assert.equal(Object.keys(wedding.endings).at(-1), 'arrested');
});

test('nobody lies their way out with a full phone', () => {
  for (const f of [null, ...favors]) {
    const { count, total } = outcomes(wedding, phone([], f));
    console.log('keeper', f, JSON.stringify(count), `freddy ${(((count.freddy ?? 0) / total) * 100).toFixed(1)}%`);
    assert.equal(free(count) - (count.freddy ?? 0), 0);
    assert.ok((count.freddy ?? 0) / total < 0.06);
    assert.ok(count.confession);
  }
  assert.ok(outcomes(wedding, newPhone()).count.freddy);
});

test('wiping everything does not work', () => {
  for (const f of [null, ...favors])
    for (const sent of f ? [true, false] : [false]) {
      const { count, total } = outcomes(wedding, phone([...all, ...(sent ? [`fav_${f}`] : [])], f, true));
      console.log('wiped everything', f, sent, `${((free(count) / total) * 100).toFixed(1)}% walk`);
      assert.ok(free(count) / total < 0.05, `${f}: ${JSON.stringify(count)}`);
      assert.ok(count.confession);
    }
});

test('deleting the right evidence opens every ending', () => {
  const seen = new Set<string>();
  const runs: [string, PhoneState][] = [
    ['savings', phone(key, null, true)],
    ['dana', phone([...key, 'fav_dana'], 'dana', true)],
    ['vince', phone([...key, 'fav_vince'], 'vince', true)],
    ['shared', phone(key, 'group', true)],
    ['best man', phone(key.filter((k) => k !== 'v_vince'), null, true)],
    ['freddy, bank deleted', phone([...lies, 'fav_ned'], 'ned', true)],
    ['freddy, bank kept', phone(lies, 'group')],
  ];
  for (const [name, p] of runs) {
    const { count, total } = outcomes(wedding, p);
    Object.keys(count).forEach((k) => seen.add(k));
    const share = free(count) / total;
    console.log(name, JSON.stringify(count), `${Math.round(share * 100)}% walk`);
    assert.ok(share > 0.1 && share < 0.8, `${name} is off balance: ${share}`);
  }
  assert.deepEqual([...seen].sort(), Object.keys(wedding.endings).sort());
});

test('a favor text left on the phone counts against you', () => {
  const cut = key.filter((k) => k !== 'p_chocolate');
  const delta = (question: string, option: string, p: PhoneState) =>
    wedding.questions.find((x) => x.id === question)!.options(p, newTalk()).find((o) => o.id === option)!.judge(p, newTalk()).delta;
  for (const [q, o, f] of [['swan', 'vince', 'vince'], ['swan', 'savings', 'dana'], ['bag', 'short', 'ned']]) {
    assert.ok(delta(q, o, phone(cut, f, true)) > 0, f);
    assert.ok(delta(q, o, phone([...cut, `fav_${f}`], f, true)) < 0, f);
  }
});

test('without the chocolate trail Freddy walks', () => {
  const { count } = outcomes(wedding, phone(key, null, true));
  assert.ok(!count.freddy && !count.both);
});

test('the honeymoon ending needs Dana’s swan text kept and the “my swan” photo deleted', () => {
  assert.ok(outcomes(wedding, phone(key, null, true)).count.honeymoon);
  assert.ok(!outcomes(wedding, phone([...key, 'e6'], null, true)).count.honeymoon);
  assert.ok(!outcomes(wedding, phone(key.filter((k) => k !== 'p_swan'), null, true)).count.honeymoon);
});
