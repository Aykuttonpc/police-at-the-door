export type AppId = 'messages' | 'photos' | 'notes' | 'voices' | 'bank';

export type Message = { id: string; from: 'me' | string; text: string; time: string };
/** In a group every message shows who sent it. */
export type Thread = { id: string; name: string; sub: string; color: string; group?: boolean; messages: Message[] };
export type Photo = { id: string; title: string; detail: string };
export type Note = { id: string; title: string; body: string };
export type Voice = { id: string; from: string; length: string; text: string };
export type BankRow = { id: string; date: string; title: string; note: string; amount: string };

export type PhoneState = {
  deleted: string[];
  /** Thread id of the one person the player texted. */
  favor: string | null;
  bankRemoved: boolean;
  /** Live messages that have arrived, with the answer given; null is seen but unanswered. */
  live?: Record<string, string | null>;
};

export type Talk = {
  suspicion: number;
  /** Stories the player has told. */
  claims: string[];
  /** Turning points that decide the ending. */
  flags: string[];
  confessed: boolean;
  caughtBy: string[];
  helpedBy: string[];
};

export type Verdict = {
  delta: number;
  reply: string;
  evidence?: string;
  /** The evidence helped the player. */
  good?: boolean;
  claim?: string;
  flag?: string;
  confess?: boolean;
};
export type Option = { id: string; text: string; judge: (p: PhoneState, t: Talk) => Verdict };
export type Question = {
  id: string;
  /** Asked only when this holds. */
  when?: (p: PhoneState, t: Talk) => boolean;
  ask: (p: PhoneState, t: Talk) => { text: string; n?: number; evidence?: string; delta?: number };
  options: (p: PhoneState, t: Talk) => Option[];
};

/** What the officer says about a live message or its answer when the player picks this option. */
export type Read = { question: string; option: string; delta: number; reply: string; good?: boolean };
/** Arrives while the player is on the phone. Ids start with "new_". */
export type Live = {
  id: string;
  thread: string;
  from: string;
  text: string;
  reads?: Read[];
  answers: { id: string; text: string; reads: Read[] }[];
};

export type CaseFile = {
  id: string;
  title: string;
  teaser: string;
  /** What the store is expected to ask; the free case has none. */
  price?: string;
  intro: string[];
  owner: string;
  clock: string;
  arrival: { steps: number; at: string; waiting: string; delay: string; late: string };
  threads: Thread[];
  photos: Photo[];
  notes: Note[];
  voices: Voice[];
  balance: string;
  bank: BankRow[];
  /** Keyed by thread id. */
  favors: Record<string, { sent: string; replyFrom: string; reply: string }>;
  /** In the order they arrive. */
  live: Live[];
  /** What the officer reads out. Bank evidence ids start with "bank", sent favours are "fav_<thread>", live messages "new_<name>". */
  evidence: Record<string, { where: string; text: string }>;
  questions: Question[];
  /** In the order the list of endings shows them. */
  endings: Record<string, { title: string; body: string; bad?: boolean }>;
  endingOf: (t: Talk) => string;
};
