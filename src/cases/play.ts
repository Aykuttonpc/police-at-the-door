import assert from 'node:assert/strict';
import { answer, has, isOver, newTalk, nextIndex, openQuestion } from '../game/engine.ts';
import type { CaseFile, PhoneState, Talk } from '../game/types.ts';

export const phone = (deleted: string[] = [], favor: string | null = null, bankRemoved = false): PhoneState => ({ deleted, favor, bankRemoved });

const ASKED = new Map<string, Set<string>>();

/** Test helper: plays every possible answer path and counts how each one ends. */
export function outcomes(c: CaseFile, p: PhoneState) {
  // Paths that differ only in evidence nobody asks about again end alike, so they are walked once.
  const asked = ASKED.get(c.id) ?? new Set<string>();
  ASKED.set(c.id, asked);
  const spy = (list: string[]) => {
    const copy = list.slice();
    copy.includes = (id) => { asked.add(id); return list.indexOf(id) >= 0; };
    return copy;
  };
  const watch = (t: Talk): Talk => ({ ...t, flags: spy(t.flags), caughtBy: spy(t.caughtBy), helpedBy: spy(t.helpedBy) });
  const memo = new Map<string, Record<string, number>>();

  const walk = (i: number, plain: Talk): Record<string, number> => {
    const seen = (list: string[]) => { let out = ''; for (const x of asked) if (list.indexOf(x) >= 0) out += `${x},`; return out; };
    const key = `${i}|${plain.suspicion}|${plain.confessed}|${plain.claims}|${seen(plain.flags)}|${seen(plain.caughtBy)}|${seen(plain.helpedBy)}`;
    const known = memo.get(key);
    if (known) return known;
    const t = watch(plain);
    const count: Record<string, number> = {};
    if (isOver(c, t, i)) {
      const e = c.endingOf(t);
      assert.ok(c.endings[e], e);
      count[e] = 1;
    } else {
      const opened = openQuestion(c.questions[i], p, t);
      if (opened.evidence) assert.ok(c.evidence[opened.evidence], opened.evidence);
      const add = (more: Record<string, number>) => { for (const e in more) count[e] = (count[e] ?? 0) + more[e]; };
      const talk = watch(opened.talk);
      if (isOver(c, talk, i)) add(walk(i, talk));
      else for (const o of c.questions[i].options(p, talk)) {
        const r = answer(o, p, talk);
        if (r.verdict.evidence) {
          assert.ok(c.evidence[r.verdict.evidence], r.verdict.evidence);
          assert.ok(has(p, r.verdict.evidence), `${o.id} silinmiş delili gösteriyor: ${r.verdict.evidence}`);
        }
        add(walk(nextIndex(c, i, p, r.talk), r.talk));
      }
    }
    memo.set(key, count);
    return count;
  };

  // An id first asked about midway may have merged earlier paths, so start over until none is new.
  for (;;) {
    const before = asked.size;
    memo.clear();
    const count = walk(0, newTalk());
    if (asked.size === before) return { count, total: Object.values(count).reduce((a, b) => a + b, 0) };
  }
}
