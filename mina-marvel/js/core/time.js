/* حسابات الوقت بتوقيت مصر (Africa/Cairo) بما فيها التوقيت الصيفي */
(function (root) {
  const TZ = "Africa/Cairo";
  const fmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, hourCycle: "h23",
    year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });

  function cairoParts(ms) {
    const p = {};
    fmt.formatToParts(new Date(ms)).forEach(x => { if (x.type !== "literal") p[x.type] = +x.value; });
    return p;
  }
  const offset = ms => { const p = cairoParts(ms);
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000; };

  /* ساعة حائط في مصر -> لحظة حقيقية */
  function cairoToUtc(y, mo, d, h = 0, mi = 0, s = 0) {
    const wall = Date.UTC(y, mo - 1, d, h, mi, s);
    let t = wall - offset(wall);
    return wall - offset(t);
  }

  function addMonths(y, mo, d, n) {
    const total = (mo - 1) + n, yy = y + Math.floor(total / 12), mm = ((total % 12) + 12) % 12;
    const last = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate();
    return { y: yy, mo: mm + 1, d: Math.min(d, last) };
  }

  /* الفرق التقويمي: سنين وشهور وأيام ثم الباقي ساعات ودقايق وثواني */
  function since(start, now) {
    const s = { y: start[0], mo: start[1], d: start[2] };
    const startMs = cairoToUtc(s.y, s.mo, s.d);
    if (now < startMs) return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
    const n = cairoParts(now);
    const anchor = a => cairoToUtc(a.y, a.mo, a.d);
    let months = (n.year - s.y) * 12 + (n.month - s.mo);
    while (anchor(addMonths(s.y, s.mo, s.d, months)) > now) months--;
    const m = addMonths(s.y, s.mo, s.d, months);
    const day = k => { const x = new Date(Date.UTC(m.y, m.mo - 1, m.d + k));
      return cairoToUtc(x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate()); };
    let days = Math.floor((now - day(0)) / 86400000);
    while (day(days + 1) <= now) days++;
    while (day(days) > now) days--;
    const rest = Math.floor((now - day(days)) / 1000);
    return { years: Math.floor(months / 12), months: months % 12, days,
      hours: Math.floor(rest / 3600), minutes: Math.floor(rest / 60) % 60, seconds: rest % 60 };
  }

  function until(target, now) {
    const t = Math.max(0, Math.ceil((target - now) / 1000));
    return { done: target - now <= 0, days: Math.floor(t / 86400), hours: Math.floor(t / 3600) % 24,
      minutes: Math.floor(t / 60) % 60, seconds: t % 60 };
  }

  const api = { cairoParts, cairoToUtc, since, until,
    FIRST_LOVE: [2025, 9, 2], START: [2026, 3, 31], NEW_YEAR: cairoToUtc(2027, 1, 1) };
  if (typeof module !== "undefined") module.exports = api; else root.CairoTime = api;
})(this);
