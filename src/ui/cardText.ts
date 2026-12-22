import type { Talk } from '../game/types.ts';
import { t } from '../i18n/index.ts';

/** One line about this very run. It must not give the ending away. */
export function cardLine(talk: Talk, arrested: boolean) {
  const caught = new Set(talk.caughtBy).size;
  const helped = new Set(talk.helpedBy).size;
  if (talk.confessed) return t('Nobody ratted me out. I handled it myself.');
  if (arrested) {
    if (caught > 1) return t('{n} things on my phone ratted me out. And I pay for that phone.', { n: caught });
    return caught ? t('I missed one thing on my phone. One was plenty.') : t('My phone was clean. My mouth was the problem.');
  }
  if (caught > 1) return t('My phone had {n} things on me. Somehow I’m still here.', { n: caught });
  if (helped > 1) return t('{n} things on my phone took my side. Cheaper than a lawyer.', { n: helped });
  return t('The police looked at my phone. I looked at the ceiling.');
}

// Widths of the title font in ems; SVG text neither wraps nor reports its size before it is drawn.
const WIDTHS: [number, string][] = [
  [0.25, ' .,;’\'ıijlIİ'],
  [0.31, '1!:ft'],
  [0.4, 'rz-“”'],
  [0.45, 'sşcçJLEFSŞ7Z0689?'],
  [0.53, 'KNVXYA'],
  [0.58, 'M'],
  [0.7, 'mw'],
  [0.78, 'W%'],
];
// Scripts the title font doesn't have are drawn in the phone's own wider one.
const FULL = /[\u1100-\u11ff\u2e80-\ud7ff\uf900-\uffef]/;
const wide = (c: string) => WIDTHS.find(([, set]) => set.includes(c))?.[0] ?? (FULL.test(c) ? 1 : /[\u0400-\u04ff]/.test(c) ? 0.68 : 0.49);
export const textWidth = (text: string, size: number) => [...text].reduce((n, c) => n + wide(c), 0) * size;

/** Breaks text into lines, shrinking it until it fits in `max` lines. */
export function fit(text: string, size: number, width: number, max: number): { size: number; lines: string[] } {
  const lines: string[] = [];
  let gap = '';
  // Japanese and Chinese have no spaces: a line may end after any sign that no punctuation follows.
  for (const piece of text.match(/[\u3040-\u30ff\u3400-\u9fff][。、，！？」』）…ー]*|[^\s\u3040-\u30ff\u3400-\u9fff]+|\s+/g) ?? []) {
    if (!piece.trim()) { gap = ' '; continue; }
    const word = piece;
    const last = lines.length - 1;
    const longer = last < 0 ? word : `${lines[last]}${gap}${word}`;
    gap = '';
    if (last >= 0 && textWidth(longer, size) <= width) lines[last] = longer;
    else lines.push(word);
  }
  const over = lines.length > max || lines.some((l) => textWidth(l, size) > width);
  return over && size > 24 ? fit(text, size - 2, width, max) : { size, lines };
}
