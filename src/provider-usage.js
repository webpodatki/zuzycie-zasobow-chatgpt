// 0.2.0: conservative extraction from provider-rendered UI only.
// This module accepts visible text supplied by the DOM. It performs no network requests.
export function extractUsageText(text, observedAt = new Date().toISOString()) {
  if (typeof text !== 'string' || !text.trim()) return { source: 'OpenAI Settings → Usage (DOM)', observedAt, status: 'unavailable', metrics: [] };
  const lines = text.split(/\\r?\\n/).map(s => s.trim()).filter(Boolean);
  const metrics = [];
  // Conservative pattern: capture only values next to labels explicitly mentioning usage or reset.
  for (const line of lines) {
    if (/usage|used|remaining|limit|reset|wykorzyst|limit|resetuje|pozosta/i.test(line)) {
      // Keep the original provider-rendered line; do not convert into fabricated percentages.
      metrics.push({ label: line.slice(0, 160), value: line, observedAt });
    }
  }
  return { source: 'OpenAI Settings → Usage (DOM)', observedAt, status: metrics.length ? 'observed' : 'unavailable', metrics };
}
