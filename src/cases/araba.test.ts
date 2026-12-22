import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { answer, deletable, newPhone, newTalk } from '../game/engine.ts';
import type { PhoneState } from '../game/types.ts';
import { ARABA_EN } from '../i18n/araba.ts';
import { araba } from './araba.ts';
import { outcomes, phone } from './play.ts';

const free = (c: Record<string, number>) => ['yirttin', 'cenk', 'eser', 'sigorta', 'yonetici'].reduce((n, k) => n + (c[k] ?? 0), 0);
const tow = ['k1', 'k2', 'k3', 'k4', 'k5', 'm4'];
const drive = ['c2', 's3', 'n_bahane', 'n_soru', 'n_tur', 'v_guvenlik', 'p_direksiyon', 'p_kamera', 'u4', 'u5', 'l4', 'l5'];
const key = [...drive, ...tow];

test('kimlikler tekil, silme listesindekiler gerçek', () => {
  const ids = deletable(araba);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(key.filter((k) => !ids.includes(k)), []);
  for (const id of Object.keys(araba.favors)) assert.ok(araba.threads.some((x) => x.id === id) && araba.evidence[`fav_${id}`], id);
});

test('hiçbir şey silmeyen yalan söyleyerek kurtulamaz', () => {
  const { count, total } = outcomes(araba, newPhone());
  console.log('hiç silmeyen', JSON.stringify(count), total);
  assert.equal(free(count) - (count.sigorta ?? 0), 0);
  assert.ok((count.sigorta ?? 0) / total < 0.06);
  assert.ok(count.itiraf);
});

test('her şeyi silen kurtulamaz', () => {
  for (const f of [null, ...Object.keys(araba.favors)]) {
    const { count, total } = outcomes(araba, phone([...deletable(araba), ...(f ? [`fav_${f}`] : [])], f, true));
    console.log('hepsini silen', f, JSON.stringify(count));
    assert.ok(free(count) / total < 0.05, `${f}: ${JSON.stringify(count)}`);
  }
});

test('doğru delilleri silen her sona ulaşabilir', () => {
  const seen = new Set<string>();
  const runs: [string, PhoneState][] = [
    ['el freni', phone(key, null, true)],
    ['kayınvalide', phone([...key, 'fav_kayinvalide'], 'kayinvalide', true)],
    ['cenk', phone([...key, 'fav_cenk'], 'cenk', true)],
    ['cenk, ses kaydı silindi', phone([...key, 'v_cenk'], null, true)],
    ['eser', phone([...key, 'fav_grup'], 'grup', true)],
    ['sigorta, uygulama silindi', phone([...drive, 'fav_usta'], 'usta', true)],
    ['sigorta, banka duruyor', phone([...drive, 'fav_usta'], 'usta')],
    ['kilometre, ustaya cevap silindi', phone([...drive, 'u3'], null, true)],
  ];
  for (const [name, p] of runs) {
    const { count, total } = outcomes(araba, p);
    Object.keys(count).forEach((k) => seen.add(k));
    const share = free(count) / total;
    console.log(name, JSON.stringify(count), `kurtulma %${Math.round(share * 100)}`);
    assert.ok(share > 0.1 && share < 0.8, `${name} dengesiz: ${share}`);
  }
  assert.deepEqual([...seen].sort(), Object.keys(araba.endings).sort());
});

test('gönderilen mesaj silinmezse aleyhe delil olur', () => {
  const delta = (question: string, id: string, p: PhoneState) => {
    const q = araba.questions.find((x) => x.id === question)!;
    return answer(q.options(p, newTalk()).find((o) => o.id === id)!, p, newTalk()).verdict.delta;
  };
  for (const [question, option, f] of [['havuz', 'cenk', 'cenk'], ['havuz', 'kendi', 'kayinvalide'], ['havuz', 'eser', 'grup'], ['son', 'erken', 'usta']]) {
    assert.ok(delta(question, option, phone(drive, f, true)) > 0);
    assert.ok(delta(question, option, phone([...drive, 'k2', `fav_${f}`], f, true)) < (f === 'usta' ? 20 : 0));
  }
});

test('çekicinin izi silinirse kayınvalide yakalanamaz', () => {
  const { count } = outcomes(araba, phone(key, null, true));
  assert.ok(!count.sigorta && !count.aile);
});

test('yöneticinin yüzdüğünü gösteren her şey silinirse o son açılmaz', () => {
  const { count } = outcomes(araba, phone([...key, 'l1', 'l3', 'v_orhan'], null, true));
  assert.ok(!count.yonetici && count.yirttin);
  assert.ok(!outcomes(araba, phone([...key, 'g1'], null, true)).count.yonetici);
});

test('komşuya cevap tek başına kalırsa ele verir', () => {
  const q = araba.questions.find((x) => x.id === 'telefon')!;
  const verdict = (p: PhoneState) => q.options(p, newTalk()).find((o) => o.id === 'yok')!.judge(p, newTalk());
  assert.equal(verdict(phone(['l4'])).evidence, 'l5');
  assert.equal(verdict(phone(['l4', 'l5'])).evidence, undefined);
});

test('yakalanma sonu listede sonda', () => {
  assert.equal(Object.keys(araba.endings).at(-1), 'karakol');
  assert.equal(Object.values(araba.endings).filter((e) => e.bad).length, 1);
});

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

function story() {
  const c = araba;
  const out = new Set<string>();
  const add = (...s: string[]) => s.forEach((x) => out.add(x));
  add(...c.intro, c.owner, c.balance, c.arrival.at, c.arrival.waiting, c.arrival.delay, c.arrival.late);
  for (const x of c.threads) {
    add(x.name, x.sub);
    for (const m of x.messages) add(m.text, ...(m.from === 'ben' ? [] : [m.from]));
  }
  c.photos.forEach((x) => add(x.title, x.detail));
  c.notes.forEach((x) => add(x.title, x.body));
  c.voices.forEach((x) => add(x.from, x.text));
  c.bank.forEach((x) => add(x.title, x.note, x.amount));
  Object.values(c.favors).forEach((x) => add(x.sent, x.reply, x.replyFrom));
  Object.values(c.evidence).forEach((x) => add(x.where, x.text));
  Object.values(c.endings).forEach((x) => add(x.title, x.body));
  for (const m of read('araba.ts').matchAll(/(?:text|reply): '([^']+)'/g)) add(m[1]);
  for (const m of read('../art/araba.tsx').matchAll(/\bt\('([^']+)'/g)) add(m[1]);
  return out;
}

test('sözlük tam, fazlası yok, yer tutucular aynı', () => {
  const own = story();
  assert.deepEqual([...own].filter((s) => !(s in ARABA_EN)), []);
  assert.deepEqual(Object.keys(ARABA_EN).filter((s) => !own.has(s)), []);
  const holes = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
  for (const [tr, en] of Object.entries(ARABA_EN)) assert.equal(holes(en), holes(tr), tr);
});

test('İngilizcede Türkçe harf, ad ve para birimi kalmaz', () => {
  for (const [tr, en] of Object.entries(ARABA_EN))
    assert.doesNotMatch(en, /[çğıöşüÇĞİÖŞÜ]|\b(Tolga|Cenk|Elif|Orhan|Nermin|Dursun|Bayram|Tuna|Mavi|Selma|lira|TL|kilos?|km)\b/i, tr);
});
