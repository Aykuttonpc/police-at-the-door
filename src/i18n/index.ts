import { ALBUM_EN } from './album.ts';
import { DUEL_EN } from './duel.ts';
import { EN } from './en.ts';

export type Lang = 'tr' | 'en';
export const LANGS: { id: Lang; name: string }[] = [{ id: 'tr', name: 'Türkçe' }, { id: 'en', name: 'English' }];
const DICT: Record<Exclude<Lang, 'tr'>, Record<string, string>> = { en: { ...EN, ...ALBUM_EN, ...DUEL_EN } };

let lang: Lang = 'tr';
let story: Record<string, string> = {};
/** The English of the case being played; shared sentences stay in EN. */
export const setCase = (en: Record<string, string> = {}) => { story = en; };
export const setLang = (l: Lang) => { lang = l; };
export const getLang = () => lang;
export const pickLang = (code: string | null | undefined): Lang => (code === 'tr' ? 'tr' : 'en');

/** The Turkish sentence is the key, so the case stays readable where it is written. */
export function t(text: string, vars: Record<string, string | number> = {}) {
  const found = lang === 'tr' ? text : story[text] ?? DICT[lang][text] ?? text;
  return found.replace(/\{(\w+)\}/g, (whole, k) => String(vars[k] ?? whole));
}

const WORDS: Record<string, string> = {
  Pzt: 'Mon', Sal: 'Tue', Çar: 'Wed', Per: 'Thu', Cum: 'Fri', Cmt: 'Sat', Paz: 'Sun', Dün: 'Yesterday', Şimdi: 'Now',
  Oca: 'Jan', Şub: 'Feb', Mar: 'Mar', Nis: 'Apr', May: 'May', Haz: 'Jun', Tem: 'Jul', Ağu: 'Aug', Eyl: 'Sep', Eki: 'Oct', Kas: 'Nov', Ara: 'Dec',
};
/** Dates and clock times. */
export const when = (text: string) =>
  lang === 'tr' ? text : text
    .replace(/[^\s\d.]+/g, (w) => WORDS[w] ?? w)
    .replace(/^(\d+) (\w+)$/, '$2 $1')
    .replace(/(\d\d)\.(\d\d)/, (_, h, m) => `${h % 12 || 12}:${m} ${h < 12 ? 'AM' : 'PM'}`);
/** Lengths and countdowns, written minutes.seconds. */
export const span = (text: string) => (lang === 'tr' ? text : text.replace('.', ':'));
