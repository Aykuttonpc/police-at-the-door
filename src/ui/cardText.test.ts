import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CASES } from '../cases/index.ts';
import { newTalk } from '../game/engine.ts';
import { setCase, setLang, t } from '../i18n/index.ts';
import { cardLine, fit, textWidth } from './cardText.ts';

test('kart yazıları iki dilde iki satıra sığar', () => {
  for (const lang of ['tr', 'en'] as const) {
    setLang(lang);
    for (const { file, en } of CASES) {
      if (!file) continue;
      setCase(en);
      for (const { title } of Object.values(file.endings)) {
        const { size, lines } = fit(t(title), 112, 936, 2);
        assert.ok(size >= 72 && lines.length <= 2, `${t(title)} ${size}`);
        for (const l of lines) assert.ok(textWidth(l, size) <= 936, l);
      }
    }
  }
  setCase();
  setLang('tr');
});

test('kart satırı o denemeyi anlatır', () => {
  const talk = { ...newTalk(), caughtBy: ['a', 'b', 'b'], helpedBy: ['c', 'd', 'e'] };
  assert.match(cardLine(talk, true), /2 şey ele verdi/);
  assert.match(cardLine(talk, false), /aleyhime 2 şey/);
  assert.match(cardLine({ ...talk, caughtBy: [] }, false), /3 şey beni savundu/);
  assert.match(cardLine({ ...talk, confessed: true }, false), /Kendim anlattım/);
  assert.notEqual(cardLine(newTalk(), true), cardLine(newTalk(), false));
});
