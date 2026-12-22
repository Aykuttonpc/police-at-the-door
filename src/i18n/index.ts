import { ALBUM_TR } from './tr/album.ts';
import { TR } from './tr/common.ts';
import { DUEL_TR } from './tr/duel.ts';
import { DATES, EN } from './dates.ts';
import { DE } from './de.ts';
import { ES } from './es.ts';
import { FR } from './fr.ts';
import { ID } from './id.ts';
import { IT } from './it.ts';
import { JA } from './ja.ts';
import { KO } from './ko.ts';
import { NL } from './nl.ts';
import { PL } from './pl.ts';
import { PT } from './pt.ts';
import { RU } from './ru.ts';
import { ZH } from './zh.ts';

export type Lang = 'en' | 'tr' | Told;
/** Languages translated straight from the English; the Turkish is an adaptation with its own names and photos. */
export type Told = 'de' | 'es' | 'fr' | 'id' | 'it' | 'ja' | 'ko' | 'nl' | 'pl' | 'pt' | 'ru' | 'zh';
export const TOLD: Record<Told, Record<string, string>> = { de: DE, es: ES, fr: FR, id: ID, it: IT, ja: JA, ko: KO, nl: NL, pl: PL, pt: PT, ru: RU, zh: ZH };
export const LANGS: { id: Lang; name: string }[] = [
  { id: 'en', name: 'English' }, { id: 'es', name: 'Español' }, { id: 'pt', name: 'Português' }, { id: 'fr', name: 'Français' },
  { id: 'de', name: 'Deutsch' }, { id: 'it', name: 'Italiano' }, { id: 'nl', name: 'Nederlands' }, { id: 'pl', name: 'Polski' },
  { id: 'tr', name: 'Türkçe' }, { id: 'ru', name: 'Русский' }, { id: 'id', name: 'Indonesia' }, { id: 'ja', name: '日本語' },
  { id: 'ko', name: '한국어' }, { id: 'zh', name: '繁體中文' },
];
const DICT: Record<Exclude<Lang, 'en'>, Record<string, string>> = { tr: { ...TR, ...ALBUM_TR, ...DUEL_TR }, ...TOLD };

let lang: Lang = 'en';
let story: Record<string, string> = {};
/** The Turkish of the case being played; shared sentences stay in TR. */
export const setCase = (tr: Record<string, string> = {}) => { story = tr; };
export const setLang = (l: Lang) => { lang = l; };
export const getLang = () => lang;
export const isLang = (code: string | null | undefined): code is Lang => LANGS.some((l) => l.id === code);
export const pickLang = (code: string | null | undefined): Lang => (isLang(code) ? code : 'en');

/** The English sentence is the key, so the case stays readable where it is written. */
export function t(text: string, vars: Record<string, string | number> = {}) {
  const found = lang === 'en' ? text : (lang === 'tr' && story[text]) || DICT[lang][text] || text;
  return found.replace(/\{(\w+)\}/g, (whole, k) => String(vars[k] ?? whole));
}

/** Dates and clock times. They come from the cases as "Mon 09:12", "Sep 14" and "18:40". */
export const when = (text: string) => {
  if (lang === 'en') return text.replace(/(\d\d):(\d\d)/, (_, h, m) => `${h % 12 || 12}:${m} ${h < 12 ? 'AM' : 'PM'}`);
  const { words, date, dot } = DATES[lang];
  const said = text.replace(/^([A-Z][a-z]{2}) (\d+)$/, (_, m, d) => date.replace('M', words[EN.indexOf(m)]).replace('D', d));
  return (said === text ? text.replace(/[A-Z]\w+/, (w) => words[EN.indexOf(w)] ?? w) : said).replace(':', dot ?? ':');
};
/** Lengths and countdowns, written minutes:seconds. */
export const span = (text: string) => text.replace(':', (lang !== 'en' && DATES[lang].dot) || ':');
