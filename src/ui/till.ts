import { ErrorCode, fetchProducts, finishTransaction, getAvailablePurchases, initConnection, purchaseErrorListener, purchaseUpdatedListener, requestPurchase, restorePurchases, type Purchase } from 'expo-iap';
import { Platform } from 'react-native';
import { isOpen, monthFrom } from '../game/pass';
import { LIFELINES, MONTH, SKUS, type Paid } from './store';

export type Tag = { text: string; amount: number | null; currency: string };
export type Outcome = 'cancelled' | 'waiting' | 'failed';
type Hooks = { onPaid: (p: Paid) => Promise<void>; onTags: (tags: Record<string, Tag>) => void; onStop: (why: Outcome) => void };

let hooks: Hooks | null = null;
let link: Promise<unknown> | null = null;

const connect = () => (link ??= initConnection().then((ok) => { if (!ok) throw new Error('no store'); }).catch((e) => { link = null; throw e; }));

/** Goods first, receipt second: a payment that is not finished comes back at the next launch, a lost one does not. */
async function take(p: Purchase) {
  if (p.purchaseState !== 'purchased' || !SKUS.includes(p.productId)) return;
  await hooks?.onPaid({ sku: p.productId, id: p.id, at: p.transactionDate });
  // Google sells a pass again only after the old one is used up. Until then it stays, so another phone can restore it.
  const over = p.productId === MONTH && Platform.OS === 'android' && !isOpen(monthFrom(p.transactionDate), Date.now());
  await finishTransaction({ purchase: p, isConsumable: p.productId === LIFELINES || over });
}

async function sync() {
  await connect();
  const all = await getAvailablePurchases();
  for (const p of all) await take(p).catch(() => {});
  return all.filter((p) => p.purchaseState === 'purchased').length;
}

export function openTill(h: Hooks) {
  hooks = h;
  const paid = purchaseUpdatedListener((p) => {
    if (p.purchaseState === 'pending') h.onStop('waiting');
    else take(p).catch(() => {});
  });
  const failed = purchaseErrorListener((e) => {
    if (e.code === ErrorCode.AlreadyOwned) sync().then(() => h.onStop('cancelled'), () => h.onStop('failed'));
    else h.onStop(e.code === ErrorCode.UserCancelled ? 'cancelled' : e.code === ErrorCode.DeferredPayment || e.code === ErrorCode.Pending ? 'waiting' : 'failed');
  });
  refresh().catch(() => {});
  return () => { hooks = null; paid.remove(); failed.remove(); };
}

/** Runs again when the shop opens, for a phone that was offline at launch. */
export async function refresh() {
  await connect();
  const list = (await fetchProducts({ skus: SKUS, type: 'in-app' })) ?? [];
  hooks?.onTags(Object.fromEntries(list.map((p) => [p.id, { text: p.displayPrice, amount: p.price ?? null, currency: p.currency }])));
  await sync();
}

export async function buy(sku: string) {
  await connect();
  if (sku === MONTH && Platform.OS === 'android') await sync();
  await requestPurchase({ request: { apple: { sku }, google: { skus: [sku] } }, type: 'in-app' });
}

/** How many payments the store still knows about. */
export async function restore() {
  await connect();
  await restorePurchases();
  return sync();
}
