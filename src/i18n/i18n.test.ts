import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { CASES } from '../cases/index.ts';
import { HINTS } from '../cases/ipuclari.ts';
import type { CaseFile } from '../game/types.ts';
import { ALBUM_EN } from './album.ts';
import { DUEL_EN } from './duel.ts';
import { EN } from './en.ts';
import { setLang, span, t, when } from './index.ts';

const root = new URL('../', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), 'utf8');

/** Everything a player can read in one case. */
function story(c: CaseFile) {
  const out = new Set<string>();
  const add = (...s: string[]) => s.forEach((x) => out.add(x));
  add(...c.intro, c.owner, c.balance, c.arrival.at, c.arrival.waiting, c.arrival.delay, c.arrival.late);
  c.threads.forEach((x) => { add(x.name, x.sub); x.messages.forEach((m) => { add(m.text); if (m.from !== 'ben') add(m.from); }); });
  c.photos.forEach((x) => add(x.title, x.detail));
  c.notes.forEach((x) => add(x.title, x.body));
  c.voices.forEach((x) => add(x.from, x.text));
  c.bank.forEach((x) => add(x.title, x.note, x.amount));
  Object.values(c.favors).forEach((x) => add(x.sent, x.reply, x.replyFrom));
  Object.values(c.evidence).forEach((x) => add(x.where, x.text));
  Object.values(c.endings).forEach((x) => add(x.title, x.body));
  for (const m of read(`cases/${c.id}.ts`).matchAll(/(?:text|reply): '([^']+)'/g)) add(m[1]);
  const art = `art/${c.id}.tsx`;
  if (existsSync(new URL(art, root))) for (const m of read(art).matchAll(/\bt\('([^']+)'/g)) add(m[1]);
  return out;
}

function shared() {
  const out = new Set<string>();
  const add = (...s: string[]) => s.forEach((x) => out.add(x));
  CASES.forEach((x) => { add(x.title, x.teaser); if (x.price) add(x.price); });
  for (const m of read('ui/Cases.tsx').match(/const ANSWERS[^\n]+/)![0].matchAll(/'([^']+)'/g)) add(m[1]);
  for (const m of read('screens/Phone.tsx').match(/const NAMES[^\n]+/)![0].matchAll(/'([^']+)'/g)) add(m[1]);
  for (const dir of ['screens/', 'three/', 'ui/'])
    for (const f of readdirSync(new URL(dir, root)))
      for (const m of read(dir + f).matchAll(/\bt\('([^']+)'/g)) add(m[1]);
  return out;
}

const stories = CASES.flatMap((c) => (c.file && c.en ? [{ file: c.file, en: c.en }] : []));
const dictionaries = [EN, ALBUM_EN, DUEL_EN, ...stories.map((x) => x.en)];

test('her cümlenin İngilizcesi var, fazlası yok', () => {
  const all = shared();
  for (const c of CASES) if (c.file && !c.en) story(c.file).forEach((x) => all.add(x));
  Object.values(HINTS).forEach((x) => Object.values(x).forEach((s) => all.add(s)));
  assert.deepEqual([...all].filter((s) => !(s in EN) && !(s in ALBUM_EN) && !(s in DUEL_EN)), []);
  assert.deepEqual([...Object.keys(EN), ...Object.keys(ALBUM_EN), ...Object.keys(DUEL_EN)].filter((s) => !all.has(s)), []);
  assert.deepEqual(Object.keys(ALBUM_EN).filter((s) => s in EN), []);
  assert.deepEqual(Object.keys(DUEL_EN).filter((s) => s in EN || s in ALBUM_EN), []);
  for (const { file, en } of stories) {
    const own = story(file);
    assert.deepEqual([...own].filter((s) => !(s in en) && !(s in EN)), [], file.id);
    assert.deepEqual(Object.keys(en).filter((s) => !own.has(s)), [], file.id);
  }
});

test('her sonun ipucu ve ipucunun İngilizcesi var', () => {
  for (const { id, file } of CASES) {
    if (!file) continue;
    assert.deepEqual(Object.keys(HINTS[id]).sort(), Object.keys(file.endings).sort(), id);
    for (const hint of Object.values(HINTS[id])) assert.ok(ALBUM_EN[hint], hint);
  }
});

test('yer tutucular iki dilde aynı', () => {
  const holes = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
  for (const [tr, en] of dictionaries.flatMap((d) => Object.entries(d))) assert.equal(holes(en), holes(tr), tr);
});

test('tarih, saat ve para biçimi', () => {
  setLang('en');
  assert.equal(when('Pzt 09.12'), 'Mon 9:12 AM');
  assert.equal(when('14 Eyl'), 'Sep 14');
  assert.equal(when('18.40'), '6:40 PM');
  assert.equal(span('4.05'), '4:05');
  assert.equal(t('+84.000'), '+$8,400');
  assert.equal(t('Polis {n}. katta', { n: 3 }), 'Police on floor 3');
  setLang('tr');
  assert.equal(t('Polis {n}. katta', { n: 3 }), 'Polis 3. katta');
});

test('İngilizcede Türkçe harf, ad ve para birimi kalmaz', () => {
  for (const [tr, en] of dictionaries.flatMap((d) => Object.entries(d)))
    assert.doesNotMatch(en, /[çğıöşüÇĞİÖŞÜ]|\b(Kemal|Hikmet|Nurten|Cemil|Sevgi|Selma|Huzur|Gebze|lira|TL)\b/, tr);
});
