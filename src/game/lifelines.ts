import { answer } from './engine.ts';
import type { Option, PhoneState, Question, Talk } from './types.ts';

export type LifelineKind = 'lace' | 'undo' | 'tongue';
/** The one lifeline of a game. `at` is the second it was used on the stairs, or the question at the door. */
export type Lifeline = { kind: LifelineKind; at: number };
/** `day` is the last day a free one was used, `extra` the ones that were bought, `paid` the payments already counted. */
export type Purse = { day: string; used: number; extra: number; paid?: string[] };

export const FREE_A_DAY = 2;
export const PACK = 5;
export const LACE_SECONDS = 30;
export const NEW_PURSE: Purse = { day: '', used: 0, extra: 0 };

/** The player's own calendar day, so the free ones come back at midnight where they live. */
export const today = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const usedOn = (p: Purse, day: string) => (p.day === day ? p.used : 0);
export const leftOf = (p: Purse, day: string) => Math.max(0, FREE_A_DAY - usedOn(p, day)) + p.extra;
/** Free ones go first, because they are gone tomorrow and the bought ones are not. */
export const spend = (p: Purse, day: string): Purse => {
  const used = usedOn(p, day);
  return used < FREE_A_DAY ? { ...p, day, used: used + 1 } : { ...p, extra: Math.max(0, p.extra - 1) };
};
export const restock = (p: Purse, n = PACK): Purse => ({ ...p, extra: p.extra + n });

const whole = (x: unknown): x is number => Number.isInteger(x) && (x as number) >= 0;
export function openPurse(raw: string | null): Purse {
  try {
    const d = JSON.parse(raw ?? 'null');
    return typeof d?.day === 'string' && whole(d.used) && whole(d.extra) ? { day: d.day, used: d.used, extra: d.extra, ...(Array.isArray(d.paid) && { paid: d.paid.filter((x: unknown) => typeof x === 'string') }) } : NEW_PURSE;
  } catch {
    return NEW_PURSE;
  }
}

export const isLifeline = (x: any): x is Lifeline => !!x && ['lace', 'undo', 'tongue'].includes(x.kind) && whole(x.at);

/** Seconds of the climb that count once the officers have stopped for a loose shoelace. */
export const withoutLace = (elapsed: number, line: Lifeline | null) =>
  line?.kind === 'lace' ? Math.min(elapsed, Math.max(line.at, elapsed - LACE_SECONDS)) : elapsed;

/** The answer that would go down worst. Two must remain, or the choice would be made for the player. */
export function worst(q: Question, p: PhoneState, t: Talk): Option | undefined {
  const options = q.options(p, t);
  if (options.length < 3) return undefined;
  const rise = options.map((o) => answer(o, p, t).verdict.delta);
  const top = Math.max(...rise);
  return top > 0 ? options[rise.indexOf(top)] : undefined;
}
