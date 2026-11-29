import test from 'node:test';
import assert from 'node:assert/strict';
import { extractUsageText } from '../src/provider-usage.js';

test('empty input produces unavailable, never fabricated metrics', () => {
  const r = extractUsageText('');
  assert.equal(r.status, 'unavailable');
  assert.equal(r.metrics.length, 0);
});
test('retains detail lines, skips generic headings, and infers nothing', () => {
  const r = extractUsageText('Settings\nUsage\nWeekly limit: 42% used\nReset: Monday');
  assert.equal(r.status, 'observed');
  assert.equal(r.metrics.length, 2);
  assert.equal(r.metrics[0].value, 'Weekly limit: 42% used');
  assert.equal(r.metrics[1].value, 'Reset: Monday');
});
test('does not invent readings for arbitrary content or headings', () => {
  const r = extractUsageText('Hello\nordinary conversation text\nSettings\nUsage');
  assert.equal(r.status, 'unavailable');
});
test('handles Windows line endings and whitespace', () => {
  const r = extractUsageText('Usage\r\nWeekly limit: 10 messages\r\n\r\nReset tomorrow');
  assert.equal(r.metrics.length, 2);
});
test('timestamps all extracted lines consistently', () => {
  const timestamp = '2026-11-29T12:00:00.000Z';
  const r = extractUsageText('Usage\nWeekly limit: 42%', timestamp);
  assert.equal(r.metrics[0].observedAt, timestamp);
  assert.equal(r.observedAt, timestamp);
});
test('case-insensitive localized keyword matching', () => {
  const r = extractUsageText('Pozostało 3 wiadomości');
  assert.equal(r.metrics.length, 1);
  assert.equal(r.metrics[0].value, 'Pozostało 3 wiadomości');
});
