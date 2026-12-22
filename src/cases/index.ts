import type { CaseFile } from '../game/types.ts';
import { CAR_TR } from '../i18n/tr/car.ts';
import { WEDDING_TR } from '../i18n/tr/wedding.ts';
import { OFFICE_TR } from '../i18n/tr/office.ts';
import { car } from './car.ts';
import { elevator } from './elevator.ts';
import { wedding } from './wedding.ts';
import { office } from './office.ts';

export type CaseEntry = { id: string; title: string; teaser: string; price?: string; file?: CaseFile; tr?: Record<string, string> };

/** An entry without a file is announced but can't be played yet. */
export const CASES: CaseEntry[] = [
  { id: elevator.id, title: elevator.title, teaser: elevator.teaser, file: elevator },
  { id: 'wedding', title: 'The Wedding Envelopes', teaser: 'You’re the groom. The bag of cash gifts is missing, and you were the last one holding it.', price: '$2.99', file: wedding, tr: WEDDING_TR },
  { id: 'car', title: 'Mother-in-Law’s Car', teaser: 'You were only going around the block. Now the car is in the pool and she’s on her way.', price: '$2.99', file: car, tr: CAR_TR },
  { id: 'office', title: 'Employee of the Year', teaser: 'You won the award. You also counted the votes. The detective is in the elevator.', price: '$2.99', file: office, tr: OFFICE_TR },
];
