import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { CASES } from '../cases/index.ts';
import { HINTS } from '../cases/hints.ts';
import type { CaseFile } from '../game/types.ts';
import { DATES } from './dates.ts';
import { LANGS, pickLang, setLang, span, t, TOLD, when } from './index.ts';
import { ALBUM_TR } from './tr/album.ts';
import { TR } from './tr/common.ts';
import { DUEL_TR } from './tr/duel.ts';

const root = new URL('../', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), 'utf8');

/** Everything a player can read in one case. */
function story(c: CaseFile) {
  const out = new Set<string>();
  const add = (...s: string[]) => s.forEach((x) => out.add(x));
  add(...c.intro, c.owner, c.balance, c.arrival.at, c.arrival.waiting, c.arrival.delay, c.arrival.late);
  c.threads.forEach((x) => { add(x.name, x.sub); x.messages.forEach((m) => { add(m.text); if (m.from !== 'me') add(m.from); }); });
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

const stories = CASES.flatMap((c) => (c.file && c.tr ? [{ file: c.file, tr: c.tr }] : []));
const dictionaries = [TR, ALBUM_TR, DUEL_TR, ...stories.map((x) => x.tr)];

test('every sentence has its Turkish, and no Turkish is left over', () => {
  const all = shared();
  for (const c of CASES) if (c.file && !c.tr) story(c.file).forEach((x) => all.add(x));
  Object.values(HINTS).forEach((x) => Object.values(x).forEach((s) => all.add(s)));
  assert.deepEqual([...all].filter((s) => !(s in TR) && !(s in ALBUM_TR) && !(s in DUEL_TR)), []);
  assert.deepEqual([...Object.keys(TR), ...Object.keys(ALBUM_TR), ...Object.keys(DUEL_TR)].filter((s) => !all.has(s)), []);
  assert.deepEqual(Object.keys(ALBUM_TR).filter((s) => s in TR), []);
  assert.deepEqual(Object.keys(DUEL_TR).filter((s) => s in TR || s in ALBUM_TR), []);
  for (const { file, tr } of stories) {
    const own = story(file);
    assert.deepEqual([...own].filter((s) => !(s in tr)), [], file.id);
    assert.deepEqual(Object.keys(tr).filter((s) => !own.has(s)), [], file.id);
  }
});

test('every ending has a hint, and every hint its Turkish', () => {
  for (const { id, file } of CASES) {
    if (!file) continue;
    assert.deepEqual(Object.keys(HINTS[id]).sort(), Object.keys(file.endings).sort(), id);
    for (const hint of Object.values(HINTS[id])) assert.ok(ALBUM_TR[hint], hint);
  }
});

test('placeholders match in both languages', () => {
  const holes = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
  for (const [en, tr] of dictionaries.flatMap((d) => Object.entries(d))) assert.equal(holes(tr), holes(en), en);
});

test('dates, times and money', () => {
  setLang('tr');
  assert.equal(when('Mon 09:12'), 'Pzt 09.12');
  assert.equal(when('Sep 14'), '14 Eyl');
  assert.equal(when('Yesterday 13:20'), 'Dün 13.20');
  assert.equal(when('18:40'), '18.40');
  assert.equal(span('4:05'), '4.05');
  assert.equal(t('+$8,400'), '+84.000');
  assert.equal(t('Police on floor {n}', { n: 3 }), 'Polis 3. katta');
  setLang('en');
  assert.equal(when('Mon 09:12'), 'Mon 9:12 AM');
  assert.equal(when('Sep 14'), 'Sep 14');
  assert.equal(when('18:40'), '6:40 PM');
  assert.equal(span('4:05'), '4:05');
  assert.equal(t('Police on floor {n}', { n: 3 }), 'Police on floor 3');
});

const TURKISH_NAMES = 'Kemal|Hikmet|Nurten|Cemil|Sevgi|Selma|Huzur|Gebze|Onur|Derya|Volkan|Nedim|Ferdi|Perihan|Tuncay|Serap|Tolga|Cenk|Elif|Orhan|Nermin|Dursun|Bayram|Tuna|Mavi|kilos?|km|Tarık|Tarik|Necati|Berrin|Efe|Rahmi|Zehra|Fikret|Suna|Bey|Usta';
test('no Turkish letter, name or currency in the English', () => {
  const trace = new RegExp(`[çğıöşüâîÇĞİÖŞÜ']|\\b(${TURKISH_NAMES}|lira|TL)\\b`);
  for (const [en, tr] of dictionaries.flatMap((d) => Object.entries(d))) {
    assert.doesNotMatch(en, trace);
    assert.doesNotMatch(tr, /'/);
  }
});

const holes = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
for (const [lang, told] of Object.entries(TOLD))
  test(`${lang} has every sentence, whole`, () => {
    const all = new Set(dictionaries.flatMap((d) => Object.keys(d)));
    assert.deepEqual([...all].filter((s) => !told[s]), []);
    assert.deepEqual(Object.keys(told).filter((s) => !all.has(s)), []);
    for (const [en, x] of Object.entries(told)) {
      assert.equal(holes(x), holes(en), en);
      assert.equal(x.split('\n').length, en.split('\n').length, en);
      assert.doesNotMatch(x, /'/);
      if (en.split(' ').length > 3 && en !== en.toUpperCase()) assert.notEqual(x, en);
    }
  });

test('every language can be picked and writes its dates', () => {
  assert.deepEqual(LANGS.map((l) => l.id).sort(), ['en', 'tr', ...Object.keys(TOLD)].sort());
  assert.equal(pickLang('fr'), 'fr');
  assert.equal(pickLang('xx'), 'en');
  for (const [lang, d] of Object.entries(DATES)) assert.equal(d.words.length, 21, lang);
  setLang('de');
  assert.equal(when('Mon 09:12'), 'Mo 09:12');
  assert.equal(when('Sep 14'), '14. Sep.');
  setLang('ja');
  assert.equal(when('Yesterday 13:20'), '昨日 13:20');
  assert.equal(when('Sep 14'), '9月14日');
  setLang('en');
});
