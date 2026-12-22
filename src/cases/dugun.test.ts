import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { deletable, newPhone, newTalk } from '../game/engine.ts';
import type { PhoneState } from '../game/types.ts';
import { DUGUN_EN } from '../i18n/dugun.ts';
import { dugun } from './dugun.ts';
import { outcomes, phone } from './play.ts';

const all = deletable(dugun);
const favors = Object.keys(dugun.favors);
const free = (c: Record<string, number>) => (c.yirttin ?? 0) + (c.sagdic ?? 0) + (c.ortak ?? 0) + (c.ferdi ?? 0) + (c.balayi ?? 0);
const lies = ['v2', 'k1', 'k2', 'd4', 'n_bahane', 'v4', 's_volkan', 'p_kugu', 'p_fis', 'v6', 'f7', 'o4'];
const key = [...lies, 'd1', 'd2', 'd3', 'd5', 'p_cikolata', 'n_hesap'];

test('kimlikler tekil, her sohbetin ve iyiliğin karşılığı var', () => {
  assert.equal(new Set(all).size, all.length);
  assert.equal(new Set(dugun.threads.map((x) => x.id)).size, dugun.threads.length);
  for (const id of key) assert.ok(all.includes(id), id);
  for (const f of favors) {
    assert.ok(dugun.threads.some((x) => x.id === f), f);
    assert.ok(dugun.evidence[`fav_${f}`], f);
  }
  assert.equal(Object.keys(dugun.endings).at(-1), 'karakol');
});

test('hiçbir şey silmeyen yalan söyleyerek kurtulamaz', () => {
  for (const f of [null, ...favors]) {
    const { count, total } = outcomes(dugun, phone([], f));
    console.log('silmeyen', f, JSON.stringify(count), `ferdi %${(((count.ferdi ?? 0) / total) * 100).toFixed(1)}`);
    assert.equal(free(count) - (count.ferdi ?? 0), 0);
    assert.ok((count.ferdi ?? 0) / total < 0.06);
    assert.ok(count.itiraf);
  }
  assert.ok(outcomes(dugun, newPhone()).count.ferdi);
});

test('her şeyi silen kurtulamaz', () => {
  for (const f of [null, ...favors])
    for (const sent of f ? [true, false] : [false]) {
      const { count, total } = outcomes(dugun, phone([...all, ...(sent ? [`fav_${f}`] : [])], f, true));
      console.log('her şeyi silen', f, sent, `kurtulma %${((free(count) / total) * 100).toFixed(1)}`);
      assert.ok(free(count) / total < 0.05, `${f}: ${JSON.stringify(count)}`);
      assert.ok(count.itiraf);
    }
});

test('doğru delilleri silen her sona ulaşabilir', () => {
  const seen = new Set<string>();
  const runs: [string, PhoneState][] = [
    ['birikim', phone(key, null, true)],
    ['derya', phone([...key, 'fav_derya'], 'derya', true)],
    ['volkan', phone([...key, 'fav_volkan'], 'volkan', true)],
    ['ortak', phone(key, 'grup', true)],
    ['sağdıç', phone(key.filter((k) => k !== 's_volkan'), null, true)],
    ['ferdi, banka silindi', phone([...lies, 'fav_nedim'], 'nedim', true)],
    ['ferdi, banka duruyor', phone(lies, 'grup')],
  ];
  for (const [name, p] of runs) {
    const { count, total } = outcomes(dugun, p);
    Object.keys(count).forEach((k) => seen.add(k));
    const share = free(count) / total;
    console.log(name, JSON.stringify(count), `kurtulma %${Math.round(share * 100)}`);
    assert.ok(share > 0.1 && share < 0.8, `${name} dengesiz: ${share}`);
  }
  assert.deepEqual([...seen].sort(), Object.keys(dugun.endings).sort());
});

test('gönderilen mesaj silinmezse aleyhe delil olur', () => {
  const cut = key.filter((k) => k !== 'p_cikolata');
  const delta = (question: string, option: string, p: PhoneState) =>
    dugun.questions.find((x) => x.id === question)!.options(p, newTalk()).find((o) => o.id === option)!.judge(p, newTalk()).delta;
  for (const [q, o, f] of [['kugu', 'volkan', 'volkan'], ['kugu', 'birikim', 'derya'], ['torba', 'eksik', 'nedim']]) {
    assert.ok(delta(q, o, phone(cut, f, true)) > 0, f);
    assert.ok(delta(q, o, phone([...cut, `fav_${f}`], f, true)) < 0, f);
  }
});

test('çikolata izi silinirse Ferdi yakalanamaz', () => {
  const { count } = outcomes(dugun, phone(key, null, true));
  assert.ok(!count.ferdi && !count.ikisi);
});

test('balayı sonu Derya’nın kuğu mesajı durmadan ve “Benim kuğum” fotoğrafı silinmeden gelmez', () => {
  assert.ok(outcomes(dugun, phone(key, null, true)).count.balayi);
  assert.ok(!outcomes(dugun, phone([...key, 'e6'], null, true)).count.balayi);
  assert.ok(!outcomes(dugun, phone(key.filter((k) => k !== 'p_kugu'), null, true)).count.balayi);
});

/** Everything the player can read in this case. */
function story() {
  const c = dugun;
  const out = new Set<string>();
  const add = (...s: string[]) => s.forEach((x) => out.add(x));
  const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
  add(...c.intro, c.owner, c.balance, c.arrival.at, c.arrival.waiting, c.arrival.delay, c.arrival.late);
  c.threads.forEach((x) => { add(x.name, x.sub); x.messages.forEach((m) => { add(m.text); if (m.from !== 'ben') add(m.from); }); });
  c.photos.forEach((x) => add(x.title, x.detail));
  c.notes.forEach((x) => add(x.title, x.body));
  c.voices.forEach((x) => add(x.from, x.text));
  c.bank.forEach((x) => add(x.title, x.note, x.amount));
  Object.values(c.favors).forEach((x) => add(x.sent, x.reply, x.replyFrom));
  Object.values(c.evidence).forEach((x) => add(x.where, x.text));
  Object.values(c.endings).forEach((x) => add(x.title, x.body));
  for (const m of read('dugun.ts').matchAll(/(?:text|reply): '([^']+)'/g)) add(m[1]);
  for (const m of read('../art/dugun.tsx').matchAll(/\bt\('([^']+)'/g)) add(m[1]);
  return out;
}

test('her cümlenin İngilizcesi var, fazlası yok', () => {
  const own = story();
  assert.deepEqual([...own].filter((s) => !(s in DUGUN_EN)), []);
  assert.deepEqual(Object.keys(DUGUN_EN).filter((s) => !own.has(s)), []);
});

test('yer tutucular aynı, İngilizcede Türkçe iz yok', () => {
  const holes = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
  for (const [tr, en] of Object.entries(DUGUN_EN)) {
    assert.equal(holes(en), holes(tr), tr);
    assert.doesNotMatch(en, /[çğıöşüâîÇĞİÖŞÜ']|\b(Onur|Derya|Volkan|Nedim|Ferdi|Perihan|Tuncay|Serap|Selma|lira|TL)\b/, tr);
    assert.doesNotMatch(tr, /'/, tr);
  }
});
