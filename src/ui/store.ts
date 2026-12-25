import { CASES } from '../cases/index.ts';
import { restock, type Purse } from '../game/lifelines.ts';
import { monthFrom, type Pass } from '../game/pass.ts';
import { KINDS, LOOKS, SETS, own, type Closet } from './looks.ts';

/** Everything money can change. The four parts are saved apart, as they were before there was a till. */
export type Stock = { closet: Closet; cases: string[]; purse: Purse; pass: Pass };
/** One payment as the store reports it. `at` is when it was made, in milliseconds. */
export type Paid = { sku: string; id: string; at: number };

export const LIFELINES = 'lifelines_5';
export const LIFELINES_BIG = 'lifelines_20';
/** The only goods that can be bought again, with how many each one holds. */
export const PACKS: Record<string, number> = { [LIFELINES]: 5, [LIFELINES_BIG]: 20 };
export const MONTH = 'pass_month';
/** Apple lets a developer use a product code once across all of its games, and another one has look_chef. */
export const lookSku = (id: string) => (id === 'chef' ? 'look_lasagna' : `look_${id}`);
export const setSku = (id: string) => `set_${id}`;
export const caseSku = (id: string) => `case_${id}`;

const LOOK_IDS = KINDS.flatMap((k) => LOOKS[k].slice(1).map((l) => l.id as string));
export const PAID_CASES = CASES.filter((c) => c.price && c.file).map((c) => c.id);
const GOODS: Record<string, { looks?: string[]; case?: string }> = {
  ...Object.fromEntries(LOOK_IDS.map((id) => [lookSku(id), { looks: [id] }])),
  ...Object.fromEntries(SETS.map((x) => [setSku(x.id), { looks: KINDS.map((k) => x.outfit[k] as string) }])),
  ...Object.fromEntries(PAID_CASES.map((id) => [caseSku(id), { case: id }])),
};
export const SKUS = [...Object.keys(GOODS), ...Object.keys(PACKS), MONTH];

export const canOpen = (id: string, cases: string[], covered: boolean) => covered || !PAID_CASES.includes(id) || cases.includes(id);

const REMEMBERED = 60;
/** The store can report one payment many times, so giving the same thing twice must change nothing. */
export function grant(stock: Stock, { sku, id, at }: Paid): Stock {
  if (PACKS[sku]) {
    const paid = stock.purse.paid ?? [];
    return paid.includes(id) ? stock : { ...stock, purse: { ...restock(stock.purse, PACKS[sku]), paid: [...paid, id].slice(-REMEMBERED) } };
  }
  if (sku === MONTH) return { ...stock, pass: Math.max(stock.pass, monthFrom(at)) };
  const goods = GOODS[sku];
  if (goods?.looks) return { ...stock, closet: own(stock.closet, goods.looks) };
  if (goods?.case && !stock.cases.includes(goods.case)) return { ...stock, cases: [...stock.cases, goods.case] };
  return stock;
}

export function openCases(raw: string | null): string[] {
  const kept = (raw ?? '').split(',');
  return PAID_CASES.filter((id) => kept.includes(id));
}
