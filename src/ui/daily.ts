import { CASES } from '../cases/index.ts';
import { duelOptions, playable, proofs } from '../game/duel.ts';
import { today } from '../game/lifelines.ts';
import { KINDS, LOOKS, type Closet, type Kind } from './looks.ts';

export type Lie = { caseId: string; questionId: string; optionId: string; proof: string; shown: string[] };
/** `marks` are the answers of `day`; `stamps` count days played and never go back, so a missed day costs nothing. */
export type Daily = { day: string; marks: boolean[]; stamps: number };
export const LIES = 5;
export const CARD = 7;
export const NEW_DAILY: Daily = { day: '', marks: [], stamps: 0 };

function dice(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let x = Math.imul(a ^ (a >>> 15), 1 | a);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
const mix = <T,>(list: T[], roll: () => number) => list.map((x) => ({ x, r: roll() })).sort((a, b) => a.r - b.r).map(({ x }) => x);
const isBank = (id: string) => id.startsWith('bank');

let pool: Omit<Lie, 'shown'>[] | null = null;
let clues: Record<string, string[]> = {};
function all() {
  if (pool) return pool;
  pool = [];
  for (const { id, file } of CASES) {
    if (!file) continue;
    const seen = new Set<string>();
    for (const q of playable(file)) for (const o of duelOptions(q)) {
      const found = proofs(q, o.id);
      found.forEach((e) => seen.add(e));
      if (found.length) pool.push({ caseId: id, questionId: q.id, optionId: o.id, proof: found[0] });
    }
    clues[id] = [...seen];
  }
  return pool;
}

const dayNumber = (d: Date) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
/** The same five for everybody, and nothing comes back before the whole pool has been shown. */
export function liesOf(d: Date): Lie[] {
  const lies = all();
  const n = dayNumber(d), days = Math.floor(lies.length / LIES);
  const from = (n % days) * LIES;
  const roll = dice(n);
  return mix(lies, dice(Math.floor(n / days))).slice(from, from + LIES).map((lie) => {
    const q = CASES.find((c) => c.id === lie.caseId)!.file!.questions.find((x) => x.id === lie.questionId)!;
    const right = proofs(q, lie.optionId);
    const wrong = clues[lie.caseId].filter((e) => !right.includes(e) && !(isBank(e) && right.some(isBank)));
    return { ...lie, shown: mix([lie.proof, ...mix(wrong, roll).slice(0, 2)], roll) };
  });
}

export const playedOn = (d: Daily, now = new Date()) => d.day === today(now) && d.marks.length === LIES;
export const isPerfect = (marks: boolean[]) => marks.every(Boolean);
/** The day counts when its last lie is answered. */
export const finishDay = (d: Daily, marks: boolean[], now = new Date()): Daily => (playedOn(d, now) ? d : { day: today(now), marks, stamps: d.stamps + 1 });
export const wins = (d: Daily) => d.stamps > 0 && d.stamps % CARD === 0;

/** One of every kind before a second of any, so seven days bring something that looks new. */
export function giftFor(closet: Closet): { kind: Kind; id: string } | null {
  const most = Math.max(...KINDS.map((k) => LOOKS[k].length));
  for (let i = 1; i < most; i++) for (const kind of KINDS) {
    const id = LOOKS[kind][i]?.id;
    if (id && !closet.owned.includes(id)) return { kind, id };
  }
  return null;
}

export function openDaily(raw: string | null): Daily {
  try {
    const d = JSON.parse(raw ?? 'null');
    const ok = typeof d?.day === 'string' && Array.isArray(d.marks) && d.marks.every((x: unknown) => typeof x === 'boolean') && Number.isInteger(d.stamps) && d.stamps >= 0;
    return ok ? { day: d.day, marks: d.marks, stamps: d.stamps } : NEW_DAILY;
  } catch {
    return NEW_DAILY;
  }
}
