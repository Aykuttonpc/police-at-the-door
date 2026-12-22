import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { deletable, newTalk } from '../game/engine.ts';
import type { PhoneState } from '../game/types.ts';
import { OFIS_EN } from '../i18n/ofis.ts';
import { ofis } from './ofis.ts';
import { outcomes, phone } from './play.ts';

const DELETABLE = deletable(ofis);
const free = (c: Record<string, number>) => ['yirttin', 'ortak', 'yazici', 'berrin', 'hayalet'].reduce((n, e) => n + (c[e] ?? 0), 0);

/** Everything that speaks against Tarık, whichever story he tells. */
const base = ['e1', 'e2', 'k1', 'p_kupa', 'p_pusula', 'n_tablo', 'n_konusma', 'v_efe', 'k2', 'f2', 'm6', 'h7'];
/** What opens the question about Berrin Hanım's list. */
const quiet = ['h4', 'n_liste'];
const RUNS: [string, PhoneState][] = [
  ['vekâlet, yardımsız', phone([...base, ...quiet, 'r3', 'n_mektup'], null, true)],
  ['vekâlet, Rahmi', phone([...base, ...quiet, 'r3', 'fav_rahmi'], 'rahmi', true)],
  ['Can Yazıcı, Berrin', phone([...base, ...quiet, 'p_yazici', 'e5', 'fav_berrin'], 'berrin', true)],
  ['Can Yazıcı, yardımsız', phone([...base, ...quiet, 'p_yazici', 'e5', 'n_mektup'], null, true)],
  ['ortak, grup', phone([...base, ...quiet, 'p_otopark', 'n_mektup', 'fav_grup'], 'grup', true)],
  ['ortak, pasta', phone([...base, ...quiet, 'p_otopark'], null, true)],
  ['Berrin, Efe tanık', phone([...base, 'r3', 'fav_efe'], 'efe', true)],
  ['Berrin, banka duruyor', phone([...base, 'p_otopark', 'fav_grup'], 'grup')],
];

test('ölçek ve kimlikler', () => {
  assert.equal(new Set(DELETABLE).size, DELETABLE.length);
  assert.deepEqual([ofis.threads.length, ofis.photos.length, ofis.notes.length, ofis.voices.length, ofis.bank.length], [7, 6, 6, 4, 8]);
  assert.deepEqual([Object.keys(ofis.favors).length, ofis.questions.length, Object.keys(ofis.endings).length], [4, 12, 8]);
  for (const f of Object.keys(ofis.favors)) assert.ok(ofis.threads.some((x) => x.id === f) && ofis.evidence[`fav_${f}`], f);
  for (const e of Object.keys(ofis.evidence)) assert.ok(/^(bank|fav_)/.test(e) || DELETABLE.includes(e), e);
  for (const [name, p] of RUNS) for (const id of p.deleted) assert.ok(DELETABLE.includes(id) || id === `fav_${p.favor}`, `${name}: ${id}`);
  assert.equal(Object.keys(ofis.endings).at(-1), 'karakol');
  assert.ok(ofis.endings.karakol.bad);
});

test('hiçbir şey silmeyen yalan söyleyerek kurtulamaz', () => {
  const { count, total } = outcomes(ofis, phone());
  console.log('silmeyen', count, total);
  assert.equal(free(count) - (count.berrin ?? 0), 0);
  assert.ok(count.berrin && count.berrin / total < 0.06);
  assert.ok(count.itiraf);
});

test('her şeyi silen kurtulamaz', () => {
  for (const f of [null, ...Object.keys(ofis.favors)]) {
    const { count, total } = outcomes(ofis, phone([...DELETABLE, ...(f ? [`fav_${f}`] : [])], f, true));
    console.log('hepsini silen', f, `kurtulma %${((free(count) / total) * 100).toFixed(1)}`);
    assert.ok(free(count) / total < 0.05, `${f}: ${JSON.stringify(count)}`);
    assert.ok(count.itiraf);
  }
});

test('doğru delilleri silen her sona ulaşabilir', () => {
  const seen = new Set<string>();
  for (const [name, p] of RUNS) {
    const { count, total } = outcomes(ofis, p);
    Object.keys(count).forEach((k) => seen.add(k));
    const share = free(count) / total;
    console.log(name, count, `kurtulma %${Math.round(share * 100)}`);
    assert.ok(share > 0.1 && share < 0.8, `${name} dengesiz: ${share}`);
  }
  assert.deepEqual([...seen].sort(), Object.keys(ofis.endings).sort());
});

test('gönderilen mesaj silinmezse aleyhe delil olur', () => {
  const pen = ofis.questions.find((x) => x.id === 'kalem')!;
  const clean = [...base, 'r3', 'p_yazici', 'e5', 'p_otopark'];
  for (const [favor, option] of [['rahmi', 'posta'], ['berrin', 'yazici'], ['grup', 'ortak']]) {
    const pick = (p: PhoneState) => pen.options(p, newTalk()).find((o) => o.id === option)!.judge(p, newTalk()).delta;
    assert.ok(pick(phone(clean, favor, true)) > 0, favor);
    assert.ok(pick(phone([...clean, `fav_${favor}`], favor, true)) < 0, favor);
  }
  const intern = ofis.questions.find((x) => x.id === 'efe')!;
  const asked = (p: PhoneState) => intern.ask(p, newTalk()).delta ?? 0;
  assert.ok(asked(phone(base, 'efe', true)) > asked(phone([...base, 'fav_efe'], 'efe', true)));
});

test('lehine olanı silen Berrin Hanım’ı yakalatamaz', () => {
  for (const gone of [['r1', 'v_berrin'], ['h4', 'r1']]) {
    const { count } = outcomes(ofis, phone([...base, ...gone], null, true));
    assert.ok(!count.berrin, gone.join());
  }
});

test('hayalet kadro yalnız listeyi savunana açılır', () => {
  const { count } = outcomes(ofis, phone([...base, ...quiet, 'e6', 'g8', 'g9'], null, true));
  assert.ok(!count.hayalet && count.yirttin);
});

test('teklife cevap verdiysen rüşvet diyemezsin', () => {
  const q = ofis.questions.find((x) => x.id === 'teklif')!;
  const bribe = (p: PhoneState) => q.options(p, newTalk()).find((o) => o.id === 'rusvet')!.judge(p, newTalk());
  assert.ok(bribe(phone()).delta > 0);
  assert.equal(bribe(phone(['h7'])).flag, 'offer');
});

const root = new URL('../', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), 'utf8');

/** Everything a player can read; title, teaser and price live in the shared dictionary. */
function story() {
  const c = ofis;
  const out = new Set<string>();
  const add = (...s: string[]) => s.forEach((x) => out.add(x));
  add(...c.intro, c.owner, c.balance, c.arrival.at, c.arrival.waiting, c.arrival.delay, c.arrival.late);
  c.threads.forEach((x) => {
    add(x.name, x.sub);
    x.messages.forEach((m) => add(m.text, ...(m.from === 'ben' ? [] : [m.from])));
  });
  c.photos.forEach((x) => add(x.title, x.detail));
  c.notes.forEach((x) => add(x.title, x.body));
  c.voices.forEach((x) => add(x.from, x.text));
  c.bank.forEach((x) => add(x.title, x.note, x.amount));
  Object.values(c.favors).forEach((x) => add(x.sent, x.reply, x.replyFrom));
  Object.values(c.evidence).forEach((x) => add(x.where, x.text));
  Object.values(c.endings).forEach((x) => add(x.title, x.body));
  for (const m of read('cases/ofis.ts').matchAll(/(?:text|reply): '([^']+)'/g)) add(m[1]);
  for (const m of read('art/ofis.tsx').matchAll(/\bt\('([^']+)'/g)) add(m[1]);
  return out;
}

test('her cümlenin İngilizcesi var, fazlası yok', () => {
  const own = story();
  assert.deepEqual([...own].filter((s) => !(s in OFIS_EN)), []);
  assert.deepEqual(Object.keys(OFIS_EN).filter((s) => !own.has(s)), []);
});

test('yer tutucular iki dilde aynı', () => {
  const holes = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
  for (const [tr, en] of Object.entries(OFIS_EN)) assert.equal(holes(en), holes(tr), tr);
});

test('İngilizcede Türkçe harf, ad ve para birimi kalmaz', () => {
  const left = /[çğıöşüÇĞİÖŞÜ']|\b(Tarık|Tarik|Necati|Berrin|Efe|Rahmi|Zehra|Fikret|Suna|Selma|Bey|Usta|lira|TL)\b/;
  for (const [tr, en] of Object.entries(OFIS_EN)) assert.doesNotMatch(en, left, tr);
});
