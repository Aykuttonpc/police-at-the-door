import { has, newPhone, newTalk } from './engine.ts';
import type { CaseFile, Option, PhoneState, Question } from './types.ts';

/** Two players on one phone: one wipes and answers, the other searches and challenges. */
export const DUEL = { questions: 6, wipes: 8, bankCost: 3, dossier: 4, start: 30, believedLie: -8, caught: 20, wrongCall: -10 } as const;

export type Call = { believed: true } | { believed: false; evidence: string };
export type Outcome = 'truth' | 'fooled' | 'caught' | 'wrong';
export type Round = { questionId: string; optionId: string; outcome: Outcome; proof?: string };

export const wipesUsed = (p: PhoneState) => p.deleted.length + (p.bankRemoved ? DUEL.bankCost : 0);
export const canWipe = (p: PhoneState, cost = 1) => wipesUsed(p) + cost <= DUEL.wipes;

/** Everything on an untouched phone that contradicts this answer. */
export function proofs(q: Question, optionId: string): string[] {
  const found: string[] = [];
  let p = newPhone();
  for (;;) {
    const v = q.options(p, newTalk()).find((o) => o.id === optionId)?.judge(p, newTalk());
    if (!v?.evidence || v.good || v.delta <= 0 || !has(p, v.evidence)) return found;
    found.push(v.evidence);
    p = v.evidence.startsWith('bank') ? { ...p, bankRemoved: true } : { ...p, deleted: [...p.deleted, v.evidence] };
  }
}

// Any line of the account shows the same money, so the detective isn't asked to guess which one.
const matches = (proof: string, shown: string) => proof === shown || (proof.startsWith('bank') && shown.startsWith('bank'));

/** A confession would end the round, so it is not offered here. */
export const duelOptions = (q: Question): Option[] => {
  const p = newPhone(), t = newTalk();
  return q.options(p, t).filter((o) => !o.judge(p, t).confess);
};

/** Worth asking only when something said here can be proven false; some leave no way out but a lie. */
export const playable = (c: CaseFile): Question[] =>
  c.questions.filter((q, i) => i > 0 && (!q.when || q.when(newPhone(), newTalk())) && duelOptions(q).some((o) => proofs(q, o.id).length > 0));

/** Keeps the order of the story. */
export function pickQuestions(c: CaseFile, random: () => number = Math.random): Question[] {
  const all = playable(c);
  const drawn = all.map((q) => ({ q, r: random() })).sort((a, b) => a.r - b.r).slice(0, DUEL.questions).map((x) => x.q);
  return all.filter((q) => drawn.includes(q));
}

export function resolve(q: Question, optionId: string, call: Call, phone: PhoneState): Round {
  const all = proofs(q, optionId);
  const base = { questionId: q.id, optionId };
  if (call.believed) return { ...base, outcome: all.length ? 'fooled' : 'truth', proof: all[0] };
  const hit = has(phone, call.evidence) && all.some((e) => matches(e, call.evidence));
  return { ...base, outcome: hit ? 'caught' : 'wrong', proof: hit ? call.evidence : all[0] };
}

const DELTA: Record<Outcome, number> = { truth: 0, fooled: DUEL.believedLie, caught: DUEL.caught, wrong: DUEL.wrongCall };
export const suspicion = (rounds: Round[]) => rounds.reduce<number>((n, r) => Math.max(0, Math.min(100, n + DELTA[r.outcome])), DUEL.start);

/** The one who ends up less suspicious wins; suspicion stops at 0 and 100, so lies that worked break a tie. */
export const winner = (first: Round[], second: Round[]): 0 | 1 | null => {
  const a = suspicion(first), b = suspicion(second);
  if (a !== b) return a < b ? 0 : 1;
  const [x, y] = [first, second].map((all) => all.filter((r) => r.outcome === 'fooled').length);
  return x === y ? null : x > y ? 0 : 1;
};

/** The account goes into the folder as a whole. */
export const BANK = 'bank';

/** What a thing on the phone is called in the folder and in the report. */
export function itemOf(c: CaseFile, id: string): { title: string; text: string } {
  if (id === BANK) return { title: 'Banka', text: c.balance };
  for (const x of c.threads) {
    const m = x.messages.find((y) => y.id === id);
    if (m) return { title: x.name, text: m.text };
  }
  const photo = c.photos.find((x) => x.id === id);
  if (photo) return { title: photo.title, text: photo.detail };
  const note = c.notes.find((x) => x.id === id);
  if (note) return { title: note.title, text: note.body };
  const voice = c.voices.find((x) => x.id === id);
  if (voice) return { title: voice.from, text: voice.text };
  return { title: c.evidence[id].where, text: c.evidence[id].text };
}

/** The second round uses another story, so nobody has seen that phone yet. */
export const otherCase = (ids: string[], first: string) => ids[(ids.indexOf(first) + 1) % ids.length];
