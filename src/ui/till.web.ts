import type { Paid } from './store';
import type { Outcome, Tag } from './till';

type Hooks = { onPaid: (p: Paid) => Promise<void>; onTags: (tags: Record<string, Tag>) => void; onStop: (why: Outcome) => void };
let hooks: Hooks | null = null;

/** The browser is only for trying the game out, so its till says yes and takes nothing. */
export function openTill(h: Hooks) {
  hooks = h;
  return () => { hooks = null; };
}
export const refresh = async () => {};
export const buy = async (sku: string) => { setTimeout(() => hooks?.onPaid({ sku, id: String(Date.now()), at: Date.now() }), 500); };
export const restore = async () => 0;
