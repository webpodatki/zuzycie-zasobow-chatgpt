import test from 'node:test';
import assert from 'node:assert/strict';
import { extractUsageText } from '../src/provider-usage.js';

test('empty input produces unavailable, never fabricated metrics', () => {
 const r=extractUsageText('');
 assert.equal(r.status,'unavailable'); assert.equal(r.metrics.length,0);
});
test('retains provider UI lines as observed text, no inferred percentages', () => {
 const r=extractUsageText('Settings\\nUsage\\nWeekly limit: 42% used\\nReset: Monday');
 assert.equal(r.status,'observed'); assert.equal(r.metrics.length,2);
 assert.equal(r.metrics[0].value,'Weekly limit: 42% used');
 assert.equal(r.metrics[1].value,'Reset: Monday');
});
test('does not invent readings for arbitrary content', () => {
 const r=extractUsageText('Hello\\nordinary conversation text');
 assert.equal(r.status,'unavailable');
});
