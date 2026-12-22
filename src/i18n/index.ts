import { ALBUM_TR } from './tr/album.ts';
import { TR } from './tr/common.ts';
import { DUEL_TR } from './tr/duel.ts';

export type Lang = 'en' | 'tr';
export const LANGS: { id: Lang; name: string }[] = [{ id: 'en', name: 'English' }, { id: 'tr', name: 'Türkçe' }];
const DICT: Record<Exclude<Lang, 'en'>, Record<string, string>> = { tr: { ...TR, ...ALBUM_TR, ...DUEL_TR } };

let lang: Lang = 'en';
let story: Record<string, string> = {};
/** The Turkish of the case being played; shared sentences stay in TR. */
export const setCase = (tr: Record<string, string> = {}) => { story = tr; };
export const setLang = (l: Lang) => { lang = l; };
export const getLang = () => lang;
export const pickLang = (code: string | null | undefined): Lang => (code === 'tr' ? 'tr' : 'en');

/** The English sentence is the key, so the case stays readable where it is written. */
export function t(text: string, vars: Record<string, string | number> = {}) {
  const found = lang === 'en' ? text : story[text] ?? DICT[lang][text] ?? text;
  return found.replace(/\{(\w+)\}/g, (whole, k) => String(vars[k] ?? whole));
}

const WORDS: Record<string, string> = {
  Mon: 'Pzt', Tue: 'Sal', Wed: 'Çar', Thu: 'Per', Fri: 'Cum', Sat: 'Cmt', Sun: 'Paz', Yesterday: 'Dün', Now: 'Şimdi',
  Jan: 'Oca', Feb: 'Şub', Mar: 'Mar', Apr: 'Nis', May: 'May', Jun: 'Haz', Jul: 'Tem', Aug: 'Ağu', Sep: 'Eyl', Oct: 'Eki', Nov: 'Kas', Dec: 'Ara',
};
/** Dates and clock times. Cases write them as "Mon 09:12", "Sep 14" and "18:40". */
export const when = (text: string) =>
  lang === 'en'
    ? text.replace(/(\d\d):(\d\d)/, (_, h, m) => `${h % 12 || 12}:${m} ${h < 12 ? 'AM' : 'PM'}`)
    : text.replace(/[A-Z]\w+/g, (w) => WORDS[w] ?? w).replace(/^(\S+) (\d+)$/, '$2 $1').replace(':', '.');
/** Lengths and countdowns, written minutes:seconds. */
export const span = (text: string) => (lang === 'en' ? text : text.replace(':', '.'));
