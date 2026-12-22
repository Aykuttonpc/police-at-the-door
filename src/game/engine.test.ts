import assert from 'node:assert/strict';
import { test } from 'node:test';
import { elevator } from '../cases/elevator.ts';
import { CASES } from '../cases/index.ts';
import { answer, deletable, has, isOver, newPhone, nextIndex, newTalk, openQuestion } from './engine.ts';
import type { PhoneState, Talk } from './types.ts';

const { questions: QUESTIONS, evidence: EVIDENCE, endingOf } = elevator;
const DELETABLE = deletable(elevator);
type EndingId = string;
type FavorId = string;
const phone = (deleted: string[] = [], favor: FavorId | null = null, bankRemoved = false): PhoneState => ({ deleted, favor, bankRemoved });

/** Plays every possible answer path and counts how each one ends. */
function outcomes(p: PhoneState) {
  const count: Partial<Record<EndingId, number>> = {};
  let total = 0;
  const walk = (i: number, t: Talk) => {
    if (isOver(elevator, t, i)) {
      const e = endingOf(t);
      count[e] = (count[e] ?? 0) + 1;
      total++;
      return;
    }
    const opened = openQuestion(QUESTIONS[i], p, t);
    if (opened.evidence) assert.ok(EVIDENCE[opened.evidence], opened.evidence);
    if (isOver(elevator, opened.talk, i)) return walk(i, opened.talk);
    for (const o of QUESTIONS[i].options(p, opened.talk)) {
      const r = answer(o, p, opened.talk);
      if (r.verdict.evidence) {
        assert.ok(EVIDENCE[r.verdict.evidence], r.verdict.evidence);
        assert.ok(has(p, r.verdict.evidence), `${o.id} points at deleted evidence: ${r.verdict.evidence}`);
      }
      walk(nextIndex(elevator, i, p, r.talk), r.talk);
    }
  };
  walk(0, newTalk());
  return { count, total };
}

const free = (c: Partial<Record<EndingId, number>>) => (c.got_away ?? 0) + (c.brother_in_law ?? 0) + (c.shared ?? 0) + (c.howard ?? 0) + (c.returned ?? 0);
const key = ['r2', 'k1', 'n_excuses', 'c1', 'v_randy', 'p_selfie', 'p_invoice', 'x1', 'x2', 'x3', 'x4', 's4'];
const keep = (...ids: string[]) => key.filter((k) => !ids.includes(k));

test('ids are unique', () => {
  for (const { file } of CASES) {
    if (!file) continue;
    const ids = deletable(file);
    assert.equal(new Set(ids).size, ids.length, file.id);
    assert.equal(new Set(file.threads.map((t) => t.id)).size, file.threads.length, file.id);
  }
});

test('nobody lies their way out with a full phone', () => {
  const { count, total } = outcomes(newPhone());
  assert.equal(free(count) - (count.howard ?? 0), 0);
  assert.ok((count.howard ?? 0) / total < 0.06);
  assert.ok(count.confession);
});

test('wiping everything does not work', () => {
  for (const f of [null, 'randy', 'group', 'sandra', 'carl'] as const) {
    const all = [...DELETABLE, ...(f ? [`fav_${f}`] : [])];
    const { count, total } = outcomes(phone(all, f, true));
    assert.ok(free(count) / total < 0.05, `${f}: ${JSON.stringify(count)}`);
  }
});

test('deleting the right evidence opens every ending', () => {
  const seen = new Set<string>();
  const runs: [string, PhoneState][] = [
    ['bonus', phone(key, null, true)],
    ['sandra', phone([...key, 'fav_sandra'], 'sandra', true)],
    ['randy', phone([...key, 'fav_randy'], 'randy', true)],
    ['shared', phone(key, 'group', true)],
    ['howard, app deleted', phone(keep('x1', 'x2', 'x3', 'x4'), 'carl', true)],
    ['howard, bank kept', phone(keep('x1', 'x2', 'x3', 'x4'), 'group')],
    ['brother_in_law', phone(key.filter((k) => k !== 'v_randy'), null, true)],
  ];
  for (const [name, p] of runs) {
    const { count, total } = outcomes(p);
    Object.keys(count).forEach((k) => seen.add(k));
    const share = free(count) / total;
    console.log(name, count, `${Math.round(share * 100)}% walk`);
    assert.ok(share > 0.1 && share < 0.8, `${name} is off balance: ${share}`);
  }
  assert.equal(seen.size, Object.keys(elevator.endings).length);
});

test('a favor text left on the phone counts against you', () => {
  const q = QUESTIONS.find((x) => x.id === 'chair')!;
  const pick = (p: PhoneState) => answer(q.options(p, newTalk()).find((o) => o.id === 'randy')!, p, newTalk()).verdict.delta;
  assert.ok(pick(phone(key, 'randy', true)) > 0);
  assert.ok(pick(phone([...key, 'fav_randy'], 'randy', true)) < 0);
});

test('without the texts the blackmail question never comes and Howard walks', () => {
  const { count } = outcomes(phone(key, null, true));
  assert.ok(!count.howard && !count.both);
});
