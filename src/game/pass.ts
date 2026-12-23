/** When the monthly pass runs out, in milliseconds. 0 means there is none. */
export type Pass = number;
export const NO_PASS: Pass = 0;

/** The same date next month, or that month's last day when it is shorter. */
export function monthFrom(now: number): Pass {
  const from = new Date(now);
  const end = new Date(now);
  end.setMonth(from.getMonth() + 1);
  if (end.getDate() !== from.getDate()) end.setDate(0);
  return end.getTime();
}

// The store dates a payment by its own clock, which can be a little ahead of the phone's.
const SLACK = 86_400_000;
/** A pass that ends later than a month from now means the phone's clock was turned back. */
export const isOpen = (pass: Pass, now: number) => pass > now && pass <= monthFrom(now) + SLACK;

export function openPass(raw: string | null): Pass {
  const end = Number(raw);
  return Number.isSafeInteger(end) && end > 0 ? end : NO_PASS;
}
