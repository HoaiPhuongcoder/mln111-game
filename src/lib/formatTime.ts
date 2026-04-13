/** Format milliseconds → "1m 23s" or "45s" */
export function formatTime(ms: number): string {
  if (!ms || ms <= 0) return '--';
  const totalSec = Math.round(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return m > 0 ? `${m}m ${s.toString().padStart(2, '0')}s` : `${s}s`;
}
