/** ISO weeks: they start on Monday, and week 1 is the one that holds 4 January. */
export type Week = { year: number; week: number };

export function isoWeek(date: Date): Week {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  return weekOf(d);
}

function weekOf(utcDay: Date): Week {
  const d = new Date(utcDay);
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = Date.UTC(d.getUTCFullYear(), 0, 1);
  return {
    year: d.getUTCFullYear(),
    week: Math.ceil(((d.getTime() - yearStart) / 86400000 + 1) / 7),
  };
}

/** The Monday of a week, at 00:00 UTC. */
export function weekDate({ year, week }: Week): Date {
  const d = new Date(Date.UTC(year, 0, 4 + (week - 1) * 7));
  d.setUTCDate(d.getUTCDate() + 1 - (d.getUTCDay() || 7));
  return d;
}

/** The week before (-1) or after (1). */
export function stepWeek(from: Week, dir: -1 | 1): Week {
  const d = weekDate(from);
  d.setUTCDate(d.getUTCDate() + dir * 7);
  return weekOf(d);
}

/**
 * Weeks in one row, over the end of a year: the weeks of 2026 keep their number (1 to 53) and week 1
 * of 2027 is 54. Whose turn it is comes from this number. With the week of the year, the order would
 * start again every January and somebody would get one chore too many.
 */
export function runningWeek(w: Week): number {
  const first = weekDate({ year: 2026, week: 1 });
  return Math.round((weekDate(w).getTime() - first.getTime()) / (7 * 86400000)) + 1;
}
