import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { PhoneState, Talk } from '../game/types.ts';
import { CASES } from './index.ts';
import { HINTS } from './hints.ts';
import { outcomes, phone } from './play.ts';

const less = (list: string[], ...out: string[]) => list.filter((x) => !out.includes(x));
const cleared = (list: string[], favor: string | null = null, bankRemoved = true) =>
  phone([...list, ...(favor ? [`fav_${favor}`] : [])], favor, bankRemoved);

const chair = ['r2', 'k1', 'n_excuses', 'c1', 'v_randy', 'p_selfie', 'p_invoice', 'x1', 'x2', 'x3', 'x4', 's4'];
const extorted = less(chair, 'x1', 'x2', 'x3', 'x4');
const swan = ['v2', 'k1', 'k2', 'd4', 'n_excuses', 'v4', 'v_vince', 'p_swan', 'p_invoice', 'v6', 'f7', 'o4'];
const chocolate = ['d1', 'd2', 'd3', 'd5', 'p_chocolate', 'n_numbers'];
const drive = ['c2', 's3', 'n_excuses', 'n_timing', 'n_lap', 'v_dale', 'p_wheel', 'p_doorbell', 'u4', 'u5', 'l4', 'l5'];
const tow = ['k1', 'k2', 'k3', 'k4', 'k5', 'm4'];
const votes = ['e1', 'e2', 'k1', 'p_mug', 'p_ballots', 'n_math', 'n_speech', 'v_kyle', 'k2', 'f2', 'm6', 'h7'];
const quiet = ['h4', 'n_list'];

/** A phone that follows the hint, and the same phone with the clue it names ignored. */
const RUNS: Record<string, Record<string, [PhoneState, PhoneState?]>> = {
  elevator: {
    got_away: [cleared(chair, 'sandra')],
    arrested: [cleared(less(chair, 'r2')), cleared(chair)],
    brother_in_law: [cleared(chair, 'randy'), cleared([...chair, 'r5'])],
    shared: [cleared(chair), cleared([...chair, 'p_box'])],
    returned: [cleared(less(chair, 'c1')), cleared([...chair, 'k3', 'c5'])],
    howard: [cleared(extorted), cleared([...extorted, 'p_ledger', 'c4'])],
    both: [cleared(extorted), cleared(chair)],
    confession: [cleared(chair)],
  },
  wedding: {
    got_away: [cleared([...swan, ...chocolate], 'dana'), cleared([...swan, ...chocolate])],
    best_man: [cleared([...swan, ...chocolate], 'vince'), cleared([...swan, ...chocolate, 'k3'])],
    shared: [cleared([...swan, ...chocolate]), cleared(less([...swan, ...chocolate], 'p_swan'))],
    freddy: [cleared(swan), cleared([...swan, ...chocolate])],
    both: [cleared(swan), cleared([...swan, ...chocolate])],
    honeymoon: [cleared([...swan, ...chocolate]), cleared([...swan, ...chocolate, 'e6'])],
    confession: [cleared([...swan, ...chocolate])],
    arrested: [cleared(less([...swan, ...chocolate], 'v2')), cleared([...swan, ...chocolate])],
  },
  car: {
    got_away: [cleared([...drive, ...tow]), cleared([...drive, ...tow, 'p_glovebox'])],
    travis: [cleared([...drive, ...tow]), cleared([...drive, ...tow, 'c1', 'v_travis'])],
    artwork: [cleared([...drive, ...tow], 'group'), cleared([...drive, ...tow, 'p_pool'])],
    insurance: [cleared(drive, 'gus'), cleared([...drive, ...tow, 's2'], 'gus')],
    president: [cleared([...drive, ...tow]), cleared([...drive, ...tow, 'l1', 'l3', 'v_craig'])],
    family: [cleared(drive), cleared([...drive, ...tow])],
    confession: [cleared([...drive, ...tow])],
    arrested: [cleared(less([...drive, ...tow], 'c2')), cleared([...drive, ...tow])],
  },
  office: {
    got_away: [cleared([...votes, ...quiet, 'r3'], 'earl'), cleared([...votes, ...quiet, 'r3'])],
    shared: [cleared([...votes, ...quiet, 'p_parking']), cleared([...votes, ...quiet, 'p_parking', 'p_cake'])],
    paige: [cleared([...votes, ...quiet, 'p_cubicle', 'e5']), cleared([...votes, ...quiet])],
    ghost: [cleared([...votes, ...quiet]), cleared([...votes, ...quiet, 'h6', 'n_offer'])],
    diane: [cleared([...votes, 'r3'], 'kyle'), cleared([...votes, 'r1', 'r3', 'v_diane'], 'kyle')],
    both: [cleared([...votes, 'r3']), cleared([...votes, ...quiet, 'r3'])],
    confession: [cleared([...votes, ...quiet])],
    arrested: [cleared(less([...votes, ...quiet], 'e2')), cleared([...votes, ...quiet])],
  },
};

// A clue only matters to the player who tells that story, so these are measured among them.
const told: Record<string, (t: Talk) => boolean> = {
  shared: (t) => t.claims.includes('shared'),
  brother_in_law: (t) => t.flags.includes('framed'),
  best_man: (t) => t.flags.includes('framed'),
};

for (const { id, file } of CASES) {
  if (!file) continue;
  test(`the hint leads to its ending: ${id}`, () => {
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
      assert.ok(follow > 0, `${end}: following the hint never gets there`);
      if (off) assert.ok(follow > share(end, off), `${end}: the hint does not help`);
    }
  });
}
