import { t } from '../i18n/index.ts';

export type Nudge = { at: Date; title: string; body: string };
/** Three notes in eight days, near the hour the game was last open. After that the player is left alone. */
export function plan(now: Date, near = false): Nudge[] {
  const hour = Math.max(10, Math.min(20, now.getHours()));
  const on = (days: number) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + days, hour, 30);
  return [
    { at: on(1), title: t('Five new lies are waiting'), body: t('Somebody’s phone is talking. Come and catch them.') },
    { at: on(3), title: near ? t('So close to a new rank') : t('The police are still downstairs'), body: t('They brought snacks. They can wait longer than you.') },
    { at: on(8), title: t('Your phone is very clean'), body: t('Suspiciously clean. The officers would like a word.') },
  ];
}
