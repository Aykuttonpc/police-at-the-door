import assert from 'node:assert/strict';
import { test } from 'node:test';
import { asansor } from '../cases/asansor.ts';
import { CASES } from '../cases/index.ts';
import { answer, deletable, has, isOver, newPhone, nextIndex, newTalk, openQuestion } from './engine.ts';
import type { PhoneState, Talk } from './types.ts';

const { questions: QUESTIONS, evidence: EVIDENCE, endingOf } = asansor;
const DELETABLE = deletable(asansor);
type EndingId = string;
type FavorId = string;
const phone = (deleted: string[] = [], favor: FavorId | null = null, bankRemoved = false): PhoneState => ({ deleted, favor, bankRemoved });

/** Plays every possible answer path and counts how each one ends. */
function outcomes(p: PhoneState) {
  const count: Partial<Record<EndingId, number>> = {};
  let total = 0;
  const walk = (i: number, t: Talk) => {
    if (isOver(asansor, t, i)) {
      const e = endingOf(t);
      count[e] = (count[e] ?? 0) + 1;
      total++;
      return;
    }
    const opened = openQuestion(QUESTIONS[i], p, t);
    if (opened.evidence) assert.ok(EVIDENCE[opened.evidence], opened.evidence);
    if (isOver(asansor, opened.talk, i)) return walk(i, opened.talk);
    for (const o of QUESTIONS[i].options(p, opened.talk)) {
      const r = answer(o, p, opened.talk);
      if (r.verdict.evidence) {
        assert.ok(EVIDENCE[r.verdict.evidence], r.verdict.evidence);
        assert.ok(has(p, r.verdict.evidence), `${o.id} silinmiş delili gösteriyor: ${r.verdict.evidence}`);
      }
      walk(nextIndex(asansor, i, p, r.talk), r.talk);
    }
  };
  walk(0, newTalk());
  return { count, total };
}

const free = (c: Partial<Record<EndingId, number>>) => (c.yirttin ?? 0) + (c.bacanak ?? 0) + (c.ortak ?? 0) + (c.hikmet ?? 0) + (c.iade ?? 0);
const key = ['r2', 'k1', 'n_bahane', 'c1', 'v_rifat', 'p_selfie', 'p_fatura', 'x1', 'x2', 'x3', 'x4', 's4'];
const keep = (...ids: string[]) => key.filter((k) => !ids.includes(k));

test('kimlikler tekil', () => {
  for (const { file } of CASES) {
    if (!file) continue;
    const ids = deletable(file);
    assert.equal(new Set(ids).size, ids.length, file.id);
    assert.equal(new Set(file.threads.map((t) => t.id)).size, file.threads.length, file.id);
  }
});

test('hiçbir şey silmeyen yalan söyleyerek kurtulamaz', () => {
  const { count, total } = outcomes(newPhone());
  assert.equal(free(count) - (count.hikmet ?? 0), 0);
  assert.ok((count.hikmet ?? 0) / total < 0.06);
  assert.ok(count.itiraf);
});

test('her şeyi silen kurtulamaz', () => {
  for (const f of [null, 'rifat', 'grup', 'sevgi', 'cemil'] as const) {
    const all = [...DELETABLE, ...(f ? [`fav_${f}`] : [])];
    const { count, total } = outcomes(phone(all, f, true));
    assert.ok(free(count) / total < 0.05, `${f}: ${JSON.stringify(count)}`);
  }
});

test('doğru delilleri silen her sona ulaşabilir', () => {
  const seen = new Set<string>();
  const runs: [string, PhoneState][] = [
    ['ikramiye', phone(key, null, true)],
    ['sevgi', phone([...key, 'fav_sevgi'], 'sevgi', true)],
    ['rifat', phone([...key, 'fav_rifat'], 'rifat', true)],
    ['ortak', phone(key, 'grup', true)],
    ['hikmet, uygulama silindi', phone(keep('x1', 'x2', 'x3', 'x4'), 'cemil', true)],
    ['hikmet, banka duruyor', phone(keep('x1', 'x2', 'x3', 'x4'), 'grup')],
    ['bacanak', phone(key.filter((k) => k !== 'v_rifat'), null, true)],
  ];
  for (const [name, p] of runs) {
    const { count, total } = outcomes(p);
    Object.keys(count).forEach((k) => seen.add(k));
    const share = free(count) / total;
    console.log(name, count, `kurtulma %${Math.round(share * 100)}`);
    assert.ok(share > 0.1 && share < 0.8, `${name} dengesiz: ${share}`);
  }
  assert.equal(seen.size, Object.keys(asansor.endings).length);
});

test('gönderilen mesaj silinmezse aleyhe delil olur', () => {
  const q = QUESTIONS.find((x) => x.id === 'koltuk')!;
  const pick = (p: PhoneState) => answer(q.options(p, newTalk()).find((o) => o.id === 'rifat')!, p, newTalk()).verdict.delta;
  assert.ok(pick(phone(key, 'rifat', true)) > 0);
  assert.ok(pick(phone([...key, 'fav_rifat'], 'rifat', true)) < 0);
});

test('mesaj silinirse şantaj sorusu gelmez, Hikmet Bey yakalanamaz', () => {
  const { count } = outcomes(phone(key, null, true));
  assert.ok(!count.hikmet && !count.ikisi);
});
