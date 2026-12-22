import { deletable } from './engine.ts';
import { isLifeline, type Lifeline } from './lifelines.ts';
import type { CaseFile, PhoneState, Talk } from './types.ts';

/** Raise when an older save can no longer be read. */
const VERSION = 2;

export type Waiting = { id: string; left: number };
export type Saved = {
  caseId: string;
  timed: boolean;
  phone: PhoneState;
  elapsed: number;
  replied: boolean;
  /** The live message still waiting for an answer on screen. */
  waiting: Waiting | null;
  /** The lifeline this game has already used. */
  line: Lifeline | null;
  /** Question to ask next; null while still on the phone. */
  index: number | null;
  talk: Talk;
};

const questionAt = (c: CaseFile, index: number | null) => (index === null ? null : c.questions[index]?.id ?? 'last');

export const pack = (c: CaseFile, run: Saved) => JSON.stringify({ v: VERSION, at: questionAt(c, run.index), ...run });

const texts = (x: unknown): x is string[] => Array.isArray(x) && x.every((y) => typeof y === 'string');
const count = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const within = (x: unknown, max: number): x is number => count(x) && x <= max;

/** Returns null for anything this version of the case can't continue from. */
export function unpack(raw: string | null, cases: CaseFile[]): Saved | null {
  try {
    const d = JSON.parse(raw ?? 'null');
    const c = cases.find((x) => x.id === d?.caseId);
    if (!c || d.v !== VERSION || typeof d.timed !== 'boolean' || typeof d.replied !== 'boolean' || !count(d.elapsed)) return null;

    const p = d.phone;
    const known = new Set([...deletable(c), ...Object.keys(c.favors).map((f) => `fav_${f}`)]);
    if (!texts(p.deleted) || !p.deleted.every((id: string) => known.has(id)) || typeof p.bankRemoved !== 'boolean') return null;
    if (p.favor !== null && !Object.hasOwn(c.favors, p.favor)) return null;
    const live: PhoneState['live'] = p.live ?? {};
    for (const [id, given] of Object.entries(live!)) {
      const x = c.live.find((y) => y.id === id);
      if (!x || (given !== null && !x.answers.some((a) => a.id === given))) return null;
    }
    const w = d.waiting;
    if (w !== null && (live![w.id] !== null || !count(w.left))) return null;

    if (d.index !== null && !(Number.isInteger(d.index) && within(d.index, c.questions.length))) return null;
    if (d.at !== questionAt(c, d.index)) return null;
    const k = d.talk;
    if (!within(k.suspicion, 100) || typeof k.confessed !== 'boolean' || ![k.claims, k.flags, k.caughtBy, k.helpedBy].every(texts)) return null;
    if (![...k.caughtBy, ...k.helpedBy].every((id) => Object.hasOwn(c.evidence, id))) return null;

    if (d.line != null && !isLifeline(d.line)) return null;

    return {
      caseId: c.id, timed: d.timed, elapsed: d.elapsed, replied: d.replied, index: d.index,
      waiting: w && { id: w.id, left: w.left },
      line: d.line ? { kind: d.line.kind, at: d.line.at } : null,
      phone: { deleted: p.deleted, favor: p.favor, bankRemoved: p.bankRemoved, live },
      talk: { suspicion: k.suspicion, claims: k.claims, flags: k.flags, confessed: k.confessed, caughtBy: k.caughtBy, helpedBy: k.helpedBy },
    };
  } catch {
    return null;
  }
}
