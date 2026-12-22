import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CASES } from '../cases/index.ts';
import { newTalk } from '../game/engine.ts';
import { setCase, setLang, t } from '../i18n/index.ts';
import { cardLine, fit, textWidth } from './cardText.ts';

test('titles fit on two lines in both languages', () => {
  for (const lang of ['en', 'tr'] as const) {
    setLang(lang);
    for (const { file, tr } of CASES) {
      if (!file) continue;
      setCase(tr);
      for (const { title } of Object.values(file.endings)) {
        const { size, lines } = fit(t(title), 112, 936, 2);
        assert.ok(size >= 72 && lines.length <= 2, `${t(title)} ${size}`);
        for (const l of lines) assert.ok(textWidth(l, size) <= 936, l);
      }
    }
  }
  setCase();
  setLang('en');
});

test('the line is about this very run', () => {
  const talk = { ...newTalk(), caughtBy: ['a', 'b', 'b'], helpedBy: ['c', 'd', 'e'] };
  assert.match(cardLine(talk, true), /^2 things .* ratted me out/);
  assert.match(cardLine(talk, false), /had 2 things on me/);
  assert.match(cardLine({ ...talk, caughtBy: [] }, false), /^3 things .* took my side/);
  assert.match(cardLine({ ...talk, confessed: true }, false), /handled it myself/);
  assert.notEqual(cardLine(newTalk(), true), cardLine(newTalk(), false));
});
