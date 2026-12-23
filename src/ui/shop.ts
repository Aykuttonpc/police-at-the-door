import { createContext, useContext } from 'react';
import { Alert } from 'react-native';
import { t } from '../i18n';
import type { Tag } from './till';

/** `busy` is what is being paid for now. A second tap must not open a second payment. */
export type Shop = { busy: string | null; tags: Record<string, Tag>; buy: (sku: string) => void; restore: () => void };
export const ShopContext = createContext<Shop>({ busy: null, tags: {}, buy: () => {}, restore: () => {} });
export const useShop = () => useContext(ShopContext);

/** The store knows the player's own currency; ours is shown only until it answers. */
export const tagOf = (tags: Shop['tags'], sku: string, ours: string) => tags[sku]?.text ?? ours;
export function sumOf(tags: Shop['tags'], skus: string[], ours: string) {
  const found = skus.map((x) => tags[x]);
  if (found.some((x) => !x || x.amount === null)) return ours;
  try {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency: found[0].currency }).format(found.reduce((n, x) => n + x.amount!, 0));
  } catch {
    return ours;
  }
}

export const say = {
  quiet: () => Alert.alert(t('Reminders are off'), t('You can turn them on in your phone’s settings.')),
  failed: () => Alert.alert(t('The store didn’t answer'), t('Please try again in a moment. If you already paid, it arrives by itself.')),
  waiting: () => Alert.alert(t('Waiting for approval'), t('It will be yours as soon as the payment goes through.')),
  restored: (n: number) => (n > 0 ? Alert.alert(t('Your purchases are back')) : Alert.alert(t('No purchases found'), t('Check that you are signed in with the account you bought them with.'))),
};
