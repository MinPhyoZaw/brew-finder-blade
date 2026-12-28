/** Interpret a single daily opening-hours range in Yangon local time.
 * Unknown or day-specific schedules are deliberately not treated as open. */
export function isCafeOpenNow(hours?: string, now = new Date()): boolean {
  if (!hours) return false;
  const value = hours.trim();
  if (/^(?:open\s+)?24\s*(?:hours?|\/\s*7)$/i.test(value)) return true;
  const match = value.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?\s*[-–—]\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?$/i);
  if (!match) return false;
  const [, h1, m1, a1, h2, m2, a2] = match;
  const minutes = (hour: string, minute?: string, meridian?: string) => {
    const h = Number(hour), m = Number(minute ?? 0);
    if (m > 59 || (meridian ? h < 1 || h > 12 : h > 23)) return NaN;
    return (meridian ? h % 12 + (meridian.toUpperCase() === 'PM' ? 12 : 0) : h) * 60 + m;
  };
  // Avoid guessing the meridian when only one endpoint includes AM/PM.
  if (Boolean(a1) !== Boolean(a2)) return false;
  const start = minutes(h1, m1, a1), end = minutes(h2, m2, a2);
  if (!Number.isFinite(start) || !Number.isFinite(end) || start === end) return false;
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const current = Number(parts.find((part) => part.type === 'hour')?.value) * 60 + Number(parts.find((part) => part.type === 'minute')?.value);
  return start < end ? current >= start && current < end : current >= start || current < end;
}
