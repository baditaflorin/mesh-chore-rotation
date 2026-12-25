import { describe, expect, it } from "vitest";
import { isoWeek, runningWeek, stepWeek, weekDate } from "../../src/week";

const day = (d: Date) => d.toISOString().slice(0, 10);

describe("the weeks of the calendar", () => {
  it("starts week 1 on the right Monday, also when 1 January is a Friday", () => {
    expect(day(weekDate({ year: 2026, week: 1 }))).toBe("2025-12-29");
    expect(day(weekDate({ year: 2027, week: 1 }))).toBe("2027-01-04");
    expect(day(weekDate({ year: 2027, week: 20 }))).toBe("2027-05-17");
    expect(day(weekDate({ year: 2028, week: 1 }))).toBe("2028-01-03");
  });

  it("puts a day into the week that starts on or before it", () => {
    expect(isoWeek(new Date(2027, 0, 1))).toEqual({ year: 2026, week: 53 });
    expect(isoWeek(new Date(2027, 4, 15))).toEqual({ year: 2027, week: 19 });
  });

  it("moves one week with every tap, forwards and back, for ten years", () => {
    let week = isoWeek(new Date(2025, 11, 25));
    let monday = weekDate(week).getTime();
    for (let i = 0; i < 530; i++) {
      const next = stepWeek(week, 1);
      expect(weekDate(next).getTime() - monday).toBe(7 * 86400000);
      expect(stepWeek(next, -1)).toEqual(week);
      week = next;
      monday = weekDate(week).getTime();
    }
  });

  it("counts the weeks in one row, so the turns go on after New Year", () => {
    expect(runningWeek({ year: 2026, week: 1 })).toBe(1);
    expect(runningWeek({ year: 2026, week: 53 })).toBe(53);
    expect(runningWeek({ year: 2027, week: 1 })).toBe(54);
    let week = isoWeek(new Date(2024, 0, 1));
    for (let i = 0; i < 530; i++) {
      const next = stepWeek(week, 1);
      expect(runningWeek(next)).toBe(runningWeek(week) + 1);
      week = next;
    }
  });
});
