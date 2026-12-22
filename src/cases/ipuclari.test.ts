import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { PhoneState, Talk } from '../game/types.ts';
import { CASES } from './index.ts';
import { HINTS } from './ipuclari.ts';
import { outcomes, phone } from './play.ts';

const less = (list: string[], ...out: string[]) => list.filter((x) => !out.includes(x));
const cleared = (list: string[], favor: string | null = null, bankRemoved = true) =>
  phone([...list, ...(favor ? [`fav_${favor}`] : [])], favor, bankRemoved);

const chair = ['r2', 'k1', 'n_bahane', 'c1', 'v_rifat', 'p_selfie', 'p_fatura', 'x1', 'x2', 'x3', 'x4', 's4'];
const extorted = less(chair, 'x1', 'x2', 'x3', 'x4');
const swan = ['v2', 'k1', 'k2', 'd4', 'n_bahane', 'v4', 's_volkan', 'p_kugu', 'p_fis', 'v6', 'f7', 'o4'];
const chocolate = ['d1', 'd2', 'd3', 'd5', 'p_cikolata', 'n_hesap'];
const drive = ['c2', 's3', 'n_bahane', 'n_soru', 'n_tur', 'v_guvenlik', 'p_direksiyon', 'p_kamera', 'u4', 'u5', 'l4', 'l5'];
const tow = ['k1', 'k2', 'k3', 'k4', 'k5', 'm4'];
const votes = ['e1', 'e2', 'k1', 'p_kupa', 'p_pusula', 'n_tablo', 'n_konusma', 'v_efe', 'k2', 'f2', 'm6', 'h7'];
const quiet = ['h4', 'n_liste'];

/** A phone that follows the hint, and the same phone with the clue it names ignored. */
const RUNS: Record<string, Record<string, [PhoneState, PhoneState?]>> = {
  asansor: {
    yirttin: [cleared(chair, 'sevgi')],
    karakol: [cleared(less(chair, 'r2')), cleared(chair)],
    bacanak: [cleared(chair, 'rifat'), cleared([...chair, 'r5'])],
    ortak: [cleared(chair), cleared([...chair, 'p_kutu'])],
    iade: [cleared(less(chair, 'c1')), cleared([...chair, 'k3', 'c5'])],
    hikmet: [cleared(extorted), cleared([...extorted, 'p_defter', 'c4'])],
    ikisi: [cleared(extorted), cleared(chair)],
    itiraf: [cleared(chair)],
  },
  dugun: {
    yirttin: [cleared([...swan, ...chocolate], 'derya'), cleared([...swan, ...chocolate])],
    sagdic: [cleared([...swan, ...chocolate], 'volkan'), cleared([...swan, ...chocolate, 'k3'])],
    ortak: [cleared([...swan, ...chocolate]), cleared(less([...swan, ...chocolate], 'p_kugu'))],
    ferdi: [cleared(swan), cleared([...swan, ...chocolate])],
    ikisi: [cleared(swan), cleared([...swan, ...chocolate])],
    balayi: [cleared([...swan, ...chocolate]), cleared([...swan, ...chocolate, 'e6'])],
    itiraf: [cleared([...swan, ...chocolate])],
    karakol: [cleared(less([...swan, ...chocolate], 'v2')), cleared([...swan, ...chocolate])],
  },
  araba: {
    yirttin: [cleared([...drive, ...tow]), cleared([...drive, ...tow, 'p_takoz'])],
    cenk: [cleared([...drive, ...tow]), cleared([...drive, ...tow, 'c1', 'v_cenk'])],
    eser: [cleared([...drive, ...tow], 'grup'), cleared([...drive, ...tow, 'p_havuz'])],
    sigorta: [cleared(drive, 'usta'), cleared([...drive, ...tow, 's2'], 'usta')],
    yonetici: [cleared([...drive, ...tow]), cleared([...drive, ...tow, 'l1', 'l3', 'v_orhan'])],
    aile: [cleared(drive), cleared([...drive, ...tow])],
    itiraf: [cleared([...drive, ...tow])],
    karakol: [cleared(less([...drive, ...tow], 'c2')), cleared([...drive, ...tow])],
  },
  ofis: {
    yirttin: [cleared([...votes, ...quiet, 'r3'], 'rahmi'), cleared([...votes, ...quiet, 'r3'])],
    ortak: [cleared([...votes, ...quiet, 'p_otopark']), cleared([...votes, ...quiet, 'p_otopark', 'p_pasta'])],
    yazici: [cleared([...votes, ...quiet, 'p_yazici', 'e5']), cleared([...votes, ...quiet])],
    hayalet: [cleared([...votes, ...quiet]), cleared([...votes, ...quiet, 'h6', 'n_hayalet'])],
    berrin: [cleared([...votes, 'r3'], 'efe'), cleared([...votes, 'r1', 'r3', 'v_berrin'], 'efe')],
    ikisi: [cleared([...votes, 'r3']), cleared([...votes, ...quiet, 'r3'])],
    itiraf: [cleared([...votes, ...quiet])],
    karakol: [cleared(less([...votes, ...quiet], 'e2')), cleared([...votes, ...quiet])],
  },
};

// A clue only matters to the player who tells that story, so these are measured among them.
const told: Record<string, (t: Talk) => boolean> = {
  ortak: (t) => t.claims.includes('ortak'),
  bacanak: (t) => t.flags.includes('framed'),
  sagdic: (t) => t.flags.includes('framed'),
};

for (const { id, file } of CASES) {
  if (!file) continue;
  test(`ipucu söylediği sona götürür: ${id}`, () => {
    const share = (end: string, p: PhoneState) => {
      let reached = 0;
      let tried = 0;
      const endingOf = (t: Talk) => {
        const e = file.endingOf(t);
        if (told[end]?.(t) ?? true) { tried++; if (e === end) reached++; }
        return e;
      };
      outcomes({ ...file, endingOf }, p);
      return reached / Math.max(1, tried);
    };
    for (const end of Object.keys(HINTS[id])) {
      const [on, off] = RUNS[id][end];
      const follow = share(end, on);
      assert.ok(follow > 0, `${end}: ipucuna uyan bu sona varamıyor`);
      if (off) assert.ok(follow > share(end, off), `${end}: ipucu bu sonu kolaylaştırmıyor`);
    }
  });
}
