import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isCafeOpenNow } from '../src/utils/coffeeShopHours.ts';

const at = (utc) => new Date(`2026-12-28T${utc}:00Z`);
test('uses Yangon time for a daily opening range', () => {
  assert.equal(isCafeOpenNow('9:00 AM - 5:00 PM', at('05:30')), true);
  assert.equal(isCafeOpenNow('9:00 AM - 5:00 PM', at('10:30')), false);
  assert.equal(isCafeOpenNow('09:00–17:00', at('02:30')), true);
});
test('handles a range spanning midnight and all-day hours', () => {
  assert.equal(isCafeOpenNow('8:00 PM - 2:00 AM', at('18:30')), true);
  assert.equal(isCafeOpenNow('8:00 PM - 2:00 AM', at('05:30')), false);
  assert.equal(isCafeOpenNow('Open 24 hours', at('00:00')), true);
});
test('does not misrepresent unknown or unsupported schedules as open', () => {
  for (const value of [undefined, 'Closed', 'Call for hours', 'Mon–Fri 9 AM - 5 PM', '9 AM - 9 AM', '9:99 AM - 5 PM', '9 - 5 PM']) {
    assert.equal(isCafeOpenNow(value, at('05:30')), false);
  }
});
