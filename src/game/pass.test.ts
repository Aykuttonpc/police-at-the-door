import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isOpen, monthFrom, NO_PASS, openPass } from './pass.ts';

const at = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12).getTime();

test('a pass ends on the same date next month, or on its last day', () => {
  assert.equal(monthFrom(at(2026, 12, 23)), at(2027, 1, 23));
  assert.equal(monthFrom(at(2027, 1, 31)), at(2027, 2, 28));
  assert.equal(monthFrom(at(2027, 3, 31)), at(2027, 4, 30));
});

test('a pass opens everything for its month and no longer', () => {
  const now = at(2026, 12, 23);
  const pass = monthFrom(now);
  assert.ok(isOpen(pass, now) && isOpen(pass, pass - 1));
  assert.ok(!isOpen(pass, pass) && !isOpen(NO_PASS, now));
  assert.ok(!isOpen(pass, at(2026, 11, 1)));
});

test('a saved pass comes back, and anything else is no pass', () => {
  const pass = monthFrom(at(2026, 12, 23));
  assert.equal(openPass(String(pass)), pass);
  for (const raw of [null, '', 'x', '-5', '1.5', 'Infinity', '{}']) assert.equal(openPass(raw), NO_PASS);
});
