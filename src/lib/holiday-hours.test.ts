import assert from "node:assert/strict";
import { test } from "node:test";
import { holidayOn, liveStatus, memphisNow, statusPhrase } from "./hours.ts";

const HOURS = "Mon–Sat 9am–7pm, Sunday 10am–6pm";
const phrase = (iso: string) => statusPhrase(liveStatus(HOURS, false, memphisNow(new Date(iso))));

test("a holiday never says open", () => {
  assert.equal(phrase("2026-12-25T16:45:00Z"), "Christmas Day: many shops are closed. Call first");
  assert.equal(phrase("2027-01-01T18:00:00Z"), "New Year’s Day: many shops are closed. Call first");
  assert.equal(phrase("2026-12-31T18:00:00Z"), "New Year’s Eve: many shops close early. Call first");
});

test("the holiday follows the Memphis date, not UTC", () => {
  // 00:30 UTC on Dec 26 is still 6:30pm on Christmas Day in Memphis.
  assert.equal(memphisNow(new Date("2026-12-26T00:30:00Z")).holiday?.name, "Christmas Day");
  assert.equal(memphisNow(new Date("2026-12-26T06:30:00Z")).holiday, null);
});

test("normal days are unchanged", () => {
  assert.equal(phrase("2026-12-26T18:00:00Z"), "Open now, until 7pm");
  assert.equal(phrase("2026-12-28T14:00:00Z"), "Opens today at 9am");
});

test("moving holidays land on the right date", () => {
  const thanksgiving: [number, number][] = [[2025, 27], [2026, 26], [2027, 25], [2028, 23], [2029, 22], [2030, 28]];
  for (const [year, date] of thanksgiving) {
    const hits = Array.from({ length: 30 }, (_, i) => i + 1).filter((d) => holidayOn(year, 11, d));
    assert.deepEqual(hits, [date], String(year));
  }
  const easter: [number, number, number][] = [[2025, 4, 20], [2026, 4, 5], [2027, 3, 28], [2028, 4, 16], [2029, 4, 1]];
  for (const [year, month, date] of easter) assert.equal(holidayOn(year, month, date)?.name, "Easter Sunday");
});
