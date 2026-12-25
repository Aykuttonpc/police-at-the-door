import { t } from '../i18n/index.ts';

/** Every ending found and every daily round played is a point; nothing is ever taken back. */
export const RANKS: { at: number; name: () => string }[] = [
  { at: 0, name: () => t('Innocent bystander') },
  { at: 2, name: () => t('Person of interest') },
  { at: 5, name: () => t('Smooth talker') },
  { at: 10, name: () => t('Professional liar') },
  { at: 18, name: () => t('Criminal mastermind') },
  { at: 30, name: () => t('Untouchable') },
];
export type Rank = { step: number; name: string; next: string | null; have: number; need: number; part: number };
export const pointsOf = (seen: Record<string, string[]>, stamps: number) => Object.values(seen).reduce((n, e) => n + e.length, 0) + stamps;
export function rankOf(points: number): Rank {
  const step = RANKS.findLastIndex((r) => points >= r.at), here = RANKS[step], next = RANKS[step + 1];
  return { step, name: here.name(), next: next?.name() ?? null, have: points, need: next?.at ?? points, part: next ? (points - here.at) / (next.at - here.at) : 1 };
}
/** The rank already rewarded, so nobody is paid twice for the same one. */
export const openRank = (raw: string | null) => { const n = Number(raw); return Number.isInteger(n) && n >= 0 && n < RANKS.length ? n : 0; };
export const isNear = (r: Rank) => r.next !== null && r.have > 0 && r.need - r.have <= 2;
