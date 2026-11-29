// Conservative extraction from provider-rendered text only. No network access.
const headingOnly = /^(settings|usage|limits?|reset|usage limits|account usage)$/i;
const usageLine = /usage|used|remaining|limit|reset|wykorzyst|pozosta/i;
export function extractUsageText(text, observedAt = new Date().toISOString()) {
  if (typeof text !== 'string' || !text.trim()) {
    return { source: 'OpenAI Settings → Usage (DOM text)', observedAt, status: 'unavailable', metrics: [] };
  }
  const lines = text.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const metrics = [];
  for (const line of lines) {
    // Ignore generic headings; require an actual provider-rendered detail line.
    if (!headingOnly.test(line) && usageLine.test(line)) {
      metrics.push({ label: line.slice(0, 160), value: line, observedAt });
    }
  }
  return { source: 'OpenAI Settings → Usage (DOM text)', observedAt, status: metrics.length ? 'observed' : 'unavailable', metrics };
}
