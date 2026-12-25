import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NEW_PURSE, openPurse, PACK, spend } from '../game/lifelines.ts';
import { monthFrom, NO_PASS } from '../game/pass.ts';
import { hasSet, NEW_CLOSET, SETS } from './looks.ts';
import { canOpen, caseSku, grant, LIFELINES, lookSku, MONTH, openCases, setSku, SKUS, type Stock } from './store.ts';

const EMPTY: Stock = { closet: NEW_CLOSET, cases: [], purse: NEW_PURSE, pass: NO_PASS };
const paid = (sku: string, id = 'a', at = Date.UTC(2026, 11, 23)) => ({ sku, id, at });

test('the shelf holds 56 products with names both stores accept', () => {
  assert.equal(SKUS.length, 56);
  assert.equal(new Set(SKUS).size, 56);
  for (const sku of SKUS) assert.match(sku, /^[a-z][a-z0-9_]{2,39}$/);
});

test('every product gives something, and giving it twice changes nothing more', () => {
  for (const sku of SKUS) {
    const once = grant(EMPTY, paid(sku));
    assert.notDeepEqual(once, EMPTY, sku);
    assert.deepEqual(grant(once, paid(sku)), once, sku);
  }
  assert.equal(grant(EMPTY, paid('look_crown')), EMPTY);
});

test('a second pack of lifelines counts, also after a restart', () => {
  const one = grant(EMPTY, paid(LIFELINES));
  const kept = { ...one, purse: openPurse(JSON.stringify(spend(one.purse, '2026-1-1'))) };
  assert.deepEqual(grant(kept, paid(LIFELINES)), kept);
  assert.equal(grant(kept, paid(LIFELINES, 'b')).purse.extra, 2 * PACK);
  assert.equal(grant(kept, paid('lifelines_20', 'c')).purse.extra, PACK + 20);
});

test('a set brings its five looks, a look only itself', () => {
  assert.ok(hasSet(grant(EMPTY, paid(setSku(SETS[0].id))).closet, SETS[0].outfit));
  assert.deepEqual(grant(EMPTY, paid(lookSku('noir'))).closet.owned, ['noir']);
});

test('a paid case opens when bought or with a pass, the first one always', () => {
  assert.ok(canOpen('elevator', [], false) && canOpen('car', [], true) && !canOpen('car', [], false));
  const { cases } = grant(EMPTY, paid(caseSku('car')));
  assert.ok(canOpen('car', cases, false) && !canOpen('office', cases, false));
  assert.deepEqual(openCases(cases.join(',')), ['car']);
  for (const raw of [null, '', 'x', 'elevator']) assert.deepEqual(openCases(raw), []);
});

test('an old pass never shortens a newer one', () => {
  const now = Date.UTC(2026, 11, 23);
  const pass = grant(EMPTY, paid(MONTH)).pass;
  assert.equal(pass, monthFrom(now));
  assert.equal(grant({ ...EMPTY, pass }, paid(MONTH, 'old', now - 9e8)).pass, pass);
});
