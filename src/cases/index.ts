import type { CaseFile } from '../game/types.ts';
import { ARABA_EN } from '../i18n/araba.ts';
import { DUGUN_EN } from '../i18n/dugun.ts';
import { OFIS_EN } from '../i18n/ofis.ts';
import { araba } from './araba.ts';
import { asansor } from './asansor.ts';
import { dugun } from './dugun.ts';
import { ofis } from './ofis.ts';

export type CaseEntry = { id: string; title: string; teaser: string; price?: string; file?: CaseFile; en?: Record<string, string> };

/** An entry without a file is announced but can't be played yet. */
export const CASES: CaseEntry[] = [
  { id: asansor.id, title: asansor.title, teaser: asansor.teaser, file: asansor },
  { id: 'dugun', title: 'Takı Torbası', teaser: 'Damat sensin. Düğündeki altın torbası kayıp ve en son sende görüldü.', price: '2,99 $', file: dugun, en: DUGUN_EN },
  { id: 'araba', title: 'Kayınvalidenin Arabası', teaser: 'Yalnız bir tur atacaktın. Araba şimdi havuzda, kayınvaliden yolda.', price: '2,99 $', file: araba, en: ARABA_EN },
  { id: 'ofis', title: 'Yılın Çalışanı', teaser: 'Ödülü sen kazandın. Oyları da sen saydın. Müfettiş asansörde.', price: '2,99 $', file: ofis, en: OFIS_EN },
];
