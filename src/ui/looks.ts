import { createContext, useContext } from 'react';
import { t } from '../i18n/index.ts';

export type CopLook = 'uniform' | 'santa' | 'space' | 'witch' | 'vacation' | 'noir' | 'chef' | 'sheriff' | 'queen' | 'hero';
export type YouLook = 'own' | 'elf' | 'alien' | 'ghost' | 'snorkel' | 'groucho' | 'foil' | 'robe' | 'angel' | 'bag';
export type CarLook = 'patrol' | 'sleigh' | 'ufo' | 'hearse' | 'icecream' | 'sedan' | 'taxi' | 'hotdog' | 'cart' | 'limo';
export type PhoneLook = 'plain' | 'candy' | 'starship' | 'pumpkin' | 'beach' | 'film' | 'gold' | 'cracked' | 'cat' | 'terminal';
export type SkyLook = 'clear' | 'snow' | 'planets' | 'bats' | 'sunset' | 'rain' | 'fireworks' | 'aurora' | 'cash' | 'cats';
export type Outfit = { cop: CopLook; you: YouLook; car: CarLook; phone: PhoneLook; sky: SkyLook };
export type Kind = keyof Outfit;
/** `all` is set while a pass is running: everything can be worn, but nothing becomes the player's own. */
export type Closet = Outfit & { owned: string[]; all?: boolean };
type Look<T> = { id: T; name: () => string };

export const KINDS: Kind[] = ['cop', 'you', 'car', 'phone', 'sky'];

/** The first of each list comes with the game; the others are sold one by one. An id is used only once in the whole shop. */
export const LOOKS: { [K in Kind]: Look<Outfit[K]>[] } = {
  cop: [
    { id: 'uniform', name: () => t('In uniform') },
    { id: 'santa', name: () => t('Santa on duty') },
    { id: 'space', name: () => t('Space patrol') },
    { id: 'witch', name: () => t('Witch hunter') },
    { id: 'vacation', name: () => t('On vacation') },
    { id: 'noir', name: () => t('Trench coat') },
    { id: 'chef', name: () => t('Here for the lasagna') },
    { id: 'sheriff', name: () => t('New sheriff in town') },
    { id: 'queen', name: () => t('Her Majesty') },
    { id: 'hero', name: () => t('Masked hero') },
  ],
  you: [
    { id: 'own', name: () => t('Own clothes') },
    { id: 'elf', name: () => t('Guilty elf') },
    { id: 'alien', name: () => t('Not from here') },
    { id: 'ghost', name: () => t('Nobody’s home') },
    { id: 'snorkel', name: () => t('In too deep') },
    { id: 'groucho', name: () => t('Fake mustache') },
    { id: 'foil', name: () => t('Tinfoil hat') },
    { id: 'robe', name: () => t('Fresh from the shower') },
    { id: 'angel', name: () => t('Little angel') },
    { id: 'bag', name: () => t('Paper bag') },
  ],
  car: [
    { id: 'patrol', name: () => t('Patrol car') },
    { id: 'sleigh', name: () => t('Sleigh with sirens') },
    { id: 'ufo', name: () => t('Flying saucer') },
    { id: 'hearse', name: () => t('Slow hearse') },
    { id: 'icecream', name: () => t('Ice cream truck') },
    { id: 'sedan', name: () => t('Unmarked sedan') },
    { id: 'taxi', name: () => t('She took a cab') },
    { id: 'hotdog', name: () => t('Hot dog car') },
    { id: 'cart', name: () => t('Shopping cart') },
    { id: 'limo', name: () => t('Pink limo') },
  ],
  phone: [
    { id: 'plain', name: () => t('Factory settings') },
    { id: 'candy', name: () => t('Candy cane') },
    { id: 'starship', name: () => t('Starship') },
    { id: 'pumpkin', name: () => t('Pumpkin patch') },
    { id: 'beach', name: () => t('Beach day') },
    { id: 'film', name: () => t('Case board') },
    { id: 'gold', name: () => t('Solid gold') },
    { id: 'cracked', name: () => t('Cracked screen') },
    { id: 'cat', name: () => t('Cat person') },
    { id: 'terminal', name: () => t('Hacker green') },
  ],
  sky: [
    { id: 'clear', name: () => t('Clear night') },
    { id: 'snow', name: () => t('First snow') },
    { id: 'planets', name: () => t('Wrong planet') },
    { id: 'bats', name: () => t('Full moon') },
    { id: 'sunset', name: () => t('Palm sunset') },
    { id: 'rain', name: () => t('Heavy rain') },
    { id: 'fireworks', name: () => t('Fireworks') },
    { id: 'aurora', name: () => t('Northern lights') },
    { id: 'cash', name: () => t('Raining cash') },
    { id: 'cats', name: () => t('Rooftop cats') },
  ],
};

export const SETS: { id: string; name: () => string; outfit: Outfit }[] = [
  { id: 'holiday', name: () => t('Silent night'), outfit: { cop: 'santa', you: 'elf', car: 'sleigh', phone: 'candy', sky: 'snow' } },
  { id: 'orbit', name: () => t('Out of this world'), outfit: { cop: 'space', you: 'alien', car: 'ufo', phone: 'starship', sky: 'planets' } },
  { id: 'spooky', name: () => t('Trick or treat'), outfit: { cop: 'witch', you: 'ghost', car: 'hearse', phone: 'pumpkin', sky: 'bats' } },
  { id: 'away', name: () => t('Out of office'), outfit: { cop: 'vacation', you: 'snorkel', car: 'icecream', phone: 'beach', sky: 'sunset' } },
  { id: 'mystery', name: () => t('A dark and stormy night'), outfit: { cop: 'noir', you: 'groucho', car: 'sedan', phone: 'film', sky: 'rain' } },
];

export const lookPrice = () => t('$0.99');
export const setPrice = () => t('$2.99');
export const passPrice = () => t('$6.99');
/** Five looks bought one by one. */
export const apartPrice = () => t('$4.95');

const PLAIN: Outfit = { cop: 'uniform', you: 'own', car: 'patrol', phone: 'plain', sky: 'clear' };
export const NEW_CLOSET: Closet = { ...PLAIN, owned: [] };
const PAID = new Set<string>(KINDS.flatMap((k) => LOOKS[k].slice(1).map((l) => l.id)));
export const bought = (closet: Closet, id: string) => !PAID.has(id) || closet.owned.includes(id);
export const has = (closet: Closet, id: string) => !!closet.all || bought(closet, id);

export const own = (closet: Closet, ids: string[]): Closet => ({ ...closet, owned: [...new Set([...closet.owned, ...ids])] });
/** Putting on what isn't owned changes nothing: only the till gives things away. */
export const wear = (closet: Closet, kind: Kind, id: string): Closet => (has(closet, id) ? { ...closet, [kind]: id } : closet);
export const wearSet = (closet: Closet, outfit: Outfit) => KINDS.reduce((c, k) => wear(c, k, outfit[k]), closet);
export const hasSet = (closet: Closet, outfit: Outfit) => KINDS.every((k) => has(closet, outfit[k]));
export const wearsSet = (closet: Closet, outfit: Outfit) => KINDS.every((k) => closet[k] === outfit[k]);

/** What is really on: once a pass is over, whatever it lent goes back to the shop. */
export const dressed = (closet: Closet, all: boolean): Closet =>
  all ? { ...closet, all } : KINDS.reduce<Closet>((c, k) => (bought(closet, closet[k]) ? c : { ...c, [k]: PLAIN[k] }), { ...closet, all });

/** A saved closet may come from another version, so anything unknown is dropped. */
export function openCloset(raw: string | null): Closet {
  try {
    const kept = JSON.parse(raw ?? '{}') as Record<string, unknown>;
    const closet: Closet = { ...PLAIN, owned: (Array.isArray(kept.owned) ? kept.owned : []).filter((id) => PAID.has(id)) };
    return KINDS.reduce((c, k) => (LOOKS[k].some((l) => l.id === kept[k]) ? { ...c, [k]: kept[k] } : c), closet);
  } catch {
    return NEW_CLOSET;
  }
}

export const Worn = createContext<Closet>(NEW_CLOSET);
export const useWorn = () => useContext(Worn);

type Paint = { body: string; trim: string; cap: string };
export const COP_PAINT: Record<CopLook, Paint> = {
  uniform: { body: '#26395C', trim: '#35507E', cap: '#162440' },
  santa: { body: '#D0202E', trim: '#FFFFFF', cap: '#D0202E' },
  space: { body: '#F1F4FF', trim: '#FF8A1F', cap: '#F1F4FF' },
  witch: { body: '#4B2A78', trim: '#FF8A1F', cap: '#2A1546' },
  vacation: { body: '#FF5D8F', trim: '#FFE14D', cap: '#F2CF74' },
  noir: { body: '#C09A62', trim: '#8A6636', cap: '#4E3524' },
  chef: { body: '#F4F6FF', trim: '#D9203A', cap: '#FFFFFF' },
  sheriff: { body: '#9A5B2E', trim: '#D9203A', cap: '#D9A866' },
  queen: { body: '#8E1F3C', trim: '#FFFFFF', cap: '#FFC72E' },
  hero: { body: '#2450D8', trim: '#FFD23F', cap: '#D9203A' },
};
