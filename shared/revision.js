export const DEFAULT_INTERVALS = {
  greenIntervals: [7, 14, 30, 60],
  yellowIntervals: [3, 7, 14, 30],
  redIntervals: [1, 3, 7, 14],
};

export function addDaysToDateStr(dateStr, days) {
  const date = new Date(dateStr + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function calculateNextRevision(confidence, revisionCount, baseDateStr, settings) {
  const key = confidence.toLowerCase() + 'Intervals';
  const configured = settings[key];
  const intervals = configured?.length && configured.every(day => Number.isInteger(day) && day > 0)
    ? configured
    : DEFAULT_INTERVALS[key];
  let days = intervals[revisionCount];
  if (days === undefined) {
    const extra = revisionCount - intervals.length + 1;
    days = Math.round(intervals.at(-1) * (settings.growthFactor || 1.6) ** extra);
  }
  return addDaysToDateStr(baseDateStr, days);
}
