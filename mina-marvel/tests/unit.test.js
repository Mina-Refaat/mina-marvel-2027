const test = require("node:test"), assert = require("node:assert");
const T = require("../js/core/time.js"), X = require("../js/core/text.js");
const at = (...a) => T.cairoToUtc(...a);
const zero = { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };

test("new year is midnight Cairo (UTC+2 in winter)", () => assert.strictEqual(new Date(T.NEW_YEAR).toISOString(), "2026-12-31T22:00:00.000Z"));
test("summer time is UTC+3", () => assert.strictEqual(new Date(at(2026, 7, 1)).toISOString(), "2026-06-30T21:00:00.000Z"));
test("first-love and relationship start dates are distinct", () => {
  assert.deepStrictEqual(T.FIRST_LOVE, [2025, 9, 2]);
  assert.deepStrictEqual(T.START, [2026, 3, 31]);
  assert.deepStrictEqual(T.since(T.FIRST_LOVE, at(2025, 9, 2)), zero);
});
test("counter is zero at the start and before it", () => {
  assert.deepStrictEqual(T.since(T.START, at(2026, 3, 31)), zero);
  assert.deepStrictEqual(T.since(T.START, at(2026, 1, 1)), zero);
});
test("calendar months, short month clamp", () => {
  assert.deepStrictEqual(T.since(T.START, at(2026, 4, 30)), { ...zero, months: 1 });
  assert.deepStrictEqual(T.since(T.START, at(2026, 5, 31, 1, 2, 3)), { ...zero, months: 2, hours: 1, minutes: 2, seconds: 3 });
});
test("one full year", () => assert.deepStrictEqual(T.since(T.START, at(2027, 3, 31)), { ...zero, years: 1 }));
test("new year moment", () => assert.deepStrictEqual(T.since(T.START, T.NEW_YEAR), { ...zero, months: 9, days: 1 }));
test("fields stay in range every 7 hours for two years", () => {
  for (let t = at(2026, 3, 31); t < at(2028, 4, 1); t += 7 * 3600e3 + 13000) {
    const d = T.since(T.START, t);
    assert.ok(d.months < 12 && d.days >= 0 && d.days < 31 && d.hours >= 0 && d.hours < 25 && d.minutes < 60 && d.seconds < 60, JSON.stringify(d));
  }
});
test("countdown", () => {
  assert.deepStrictEqual(T.until(T.NEW_YEAR, T.NEW_YEAR - 90061e3), { done: false, days: 1, hours: 1, minutes: 1, seconds: 1 });
  assert.strictEqual(T.until(T.NEW_YEAR, T.NEW_YEAR).done, true);
});
test("any answer containing marvel counts", () => {
  ["مارفل", "مارڤولتي حبيبتي مارڤل", "أكيد مَارفل ❤️", "Marvel"].forEach(s => assert.ok(X.lovesMarvel(s), s));
  ["ماما", ""].forEach(s => assert.ok(!X.lovesMarvel(s)));
});
