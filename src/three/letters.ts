type Stroke = [number, number, number, number];

// Each glyph is a list of lines on a grid 2 wide and 4 high: "x1y1x2y2".
const GLYPHS: Record<string, string> = {
  A: '0004 0424 2420 0222', B: '0004 0414 1423 2312 0212 1221 2110 1000', D: '0004 0414 1423 2321 2110 1000',
  E: '0004 0424 0212 0020', I: '1014', J: '2421 2110 1001', K: '0004 0224 0220', L: '0400 0020', M: '0004 0412 1224 2420',
  N: '0004 0420 2024', O: '0004 0020 2024 0424', R: '0004 0424 2422 2202 0220', S: '2404 0402 0222 2220 2000',
  T: '1014 0424', U: '0400 0020 2024', V: '0410 1024', Y: '0412 2412 1210', Z: '0424 2400 0020',
  C: '2404 0400 0020', F: '0004 0424 0212', G: '2404 0400 0020 2022 2212', H: '0004 2024 0222', P: '0004 0424 2422 2202', W: '0400 0012 1220 2024', X: '0024 0420',
  8: '0004 0424 2420 0020 0222', ' ': '',
};
GLYPHS['İ'] = `${GLYPHS.I} 1515`;

export const canWrite = (text: string) => [...text].every((c) => c in GLYPHS);

/** A sign in the player's language, without accents; in English where these letters can't write it. */
export function signFor(told: string, english: string) {
  if (canWrite(told)) return told;
  const bare = told.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/Ł/g, 'L');
  return canWrite(bare) ? bare : english;
}

/** Lines for a word that is one unit high and centred on the origin. */
export function strokes(text: string): Stroke[] {
  const step = 0.82;
  const left = -((text.length - 1) * step) / 2 - 0.25;
  return [...text].flatMap((c, i) =>
    (GLYPHS[c] ?? '').split(' ').filter(Boolean).map((s) => {
      const [x1, y1, x2, y2] = [...s].map(Number);
      return [left + i * step + x1 / 4, y1 / 4 - 0.5, left + i * step + x2 / 4, y2 / 4 - 0.5] as Stroke;
    }));
}
