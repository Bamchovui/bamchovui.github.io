export const FIRST_DAY_COUNT = 3;

export function localDay(date = new Date()) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
}

export function releaseState(saved, today, total) {
  const start = Number.isInteger(saved?.start) ? saved.start : today;
  const previousCount = Number.isInteger(saved?.available) ? saved.available : FIRST_DAY_COUNT;
  const available = Math.min(total, Math.max(FIRST_DAY_COUNT, previousCount, today - start + FIRST_DAY_COUNT));
  const seen = Array.isArray(saved?.seen)
    ? [...new Set(saved.seen.filter((index) => Number.isInteger(index) && index >= 0 && index < available))].sort((a, b) => a - b)
    : [];
  return { start, available, seen };
}

export function firstUnread(release) {
  for (let index = 0; index < release.available; index += 1) {
    if (!release.seen.includes(index)) return index;
  }
  return release.available - 1;
}
