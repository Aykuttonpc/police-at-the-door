import type { CaseFile, Live, Option, PhoneState, Question, Talk, Verdict } from './types.ts';

export const CLIMB_SECONDS = 345;
export const BUST_AT = 100;
export const ARREST_AT = 60;

export const newPhone = (): PhoneState => ({ deleted: [], favor: null, bankRemoved: false });
export const newTalk = (): Talk => ({ suspicion: 27, claims: [], flags: [], confessed: false, caughtBy: [], helpedBy: [] });

export const deletable = (c: CaseFile): string[] => [
  ...c.threads.flatMap((x) => x.messages.map((m) => m.id)),
  ...[...c.photos, ...c.notes, ...c.voices].map((x) => x.id),
  ...c.live.flatMap((x) => [x.id, ...x.answers.map((a) => a.id)]),
];

export const has = (p: PhoneState, id: string): boolean => {
  if (id.startsWith('bank')) return !p.bankRemoved;
  if (id.startsWith('fav_')) return p.favor === id.slice(4) && !p.deleted.includes(id);
  if (id.startsWith('new_') && !(id in (p.live ?? {})) && !Object.values(p.live ?? {}).includes(id)) return false;
  return !p.deleted.includes(id);
};

export const ANSWER_SECONDS = 12;
const LIVE_AT = [45, 150, 240];
const LIVE_AFTER = [4, 10, 16];
/** The live message whose turn has come. Deleting quickly brings it forward, so fast players meet them too. */
export const liveDue = (c: CaseFile, p: PhoneState, elapsed: number): Live | undefined => {
  const i = c.live.findIndex((x) => !(x.id in (p.live ?? {})));
  return i >= 0 && (elapsed >= LIVE_AT[i] || p.deleted.length >= LIVE_AFTER[i]) ? c.live[i] : undefined;
};

/** Lets the officer bring up live messages without touching each question. */
export const withLive = (questions: Question[], live: Live[]): Question[] => {
  const sources = live.flatMap((x) => [...x.answers.map((a) => ({ id: a.id, reads: a.reads })), { id: x.id, reads: x.reads ?? [] }]);
  return questions.map((q) => ({
    ...q,
    options: (p, t) => q.options(p, t).map((o) => ({
      ...o,
      judge: (p2, t2) => {
        const v = o.judge(p2, t2);
        const proven = v.delta > 0 && !!v.evidence;
        for (const x of sources) {
          const r = has(p2, x.id) && x.reads.find((y) => y.question === q.id && y.option === o.id);
          // A friendly text can't outweigh hard proof, and the officer always prefers the worse find.
          if (r && (r.good ? !proven && r.delta < v.delta : r.delta > v.delta)) return { ...v, delta: r.delta, reply: r.reply, evidence: x.id, good: r.good };
        }
        return v;
      },
    })),
  }));
};
export const claimed = (t: Talk, claim: string) => t.claims.includes(claim);
export const flagged = (t: Talk, flag: string) => t.flags.includes(flag);

const clamp = (n: number) => Math.max(0, Math.min(BUST_AT, n));

export const openQuestion = (q: Question, p: PhoneState, t: Talk) => {
  const asked = q.ask(p, t);
  const delta = asked.delta ?? 0;
  // Evidence that merely illustrates the question must not be listed as a mistake afterwards.
  const caught = delta > 0 && asked.evidence && has(p, asked.evidence) ? [asked.evidence] : [];
  return {
    ...asked,
    evidence: asked.evidence && has(p, asked.evidence) ? asked.evidence : undefined,
    talk: { ...t, suspicion: clamp(t.suspicion + delta), caughtBy: [...t.caughtBy, ...caught] },
  };
};

export const answer = (o: Option, p: PhoneState, t: Talk): { verdict: Verdict; talk: Talk } => {
  const v = o.judge(p, t);
  const talk: Talk = {
    suspicion: clamp(t.suspicion + v.delta),
    claims: v.claim ? [...t.claims, v.claim] : t.claims,
    flags: v.flag ? [...t.flags, v.flag] : t.flags,
    confessed: t.confessed || !!v.confess,
    caughtBy: v.evidence && v.delta > 0 ? [...t.caughtBy, v.evidence] : t.caughtBy,
    helpedBy: v.evidence && v.good ? [...t.helpedBy, v.evidence] : t.helpedBy,
  };
  return { verdict: v, talk };
};

export const isOver = (c: CaseFile, t: Talk, index: number) =>
  t.confessed || t.suspicion >= BUST_AT || index >= c.questions.length;

/** The next question that applies, or the number of questions when none is left. */
export const nextIndex = (c: CaseFile, from: number, p: PhoneState, t: Talk) => {
  const i = c.questions.findIndex((q, n) => n > from && (!q.when || q.when(p, t)));
  return i < 0 ? c.questions.length : i;
};
