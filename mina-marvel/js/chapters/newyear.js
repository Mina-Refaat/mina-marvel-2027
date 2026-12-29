(function () {
  const { el, html } = App;
  Chapters.push({ id: "countdown", scene: "fireworks", order: 12, eyebrow: "بتوقيت مصر", title: "العد التنازلي لـ 2027", render(root) {
    const units = [["days", "يوم"], ["hours", "ساعة"], ["minutes", "دقيقة"], ["seconds", "ثانية"]];
    const nodes = {};
    const clock = el("div", { class: "counter", role: "timer" }, units.map(([k, l]) => el("div", { class: "orb", "data-unit": k }, nodes[k] = el("b", {}), el("span", {}, l))));
    const years = html("p", "years", `<span class="old">2026</span><span aria-hidden="true">✦</span><span class="new">2027</span>`);
    const stage = el("div", { class: "stage" });
    root.append(years, clock, stage);
    let timer = null, jump = null, waiting = false;
    function celebrate(live) {
      clock.hidden = true; root.classList.add("party"); Scene.fireworks(live ? 20000 : 6000);
      const stay = el("button", { class: "btn ghost", type: "button", onclick: () => { clearTimeout(jump); stay.remove(); auto.remove(); } }, "استني هنا شوية");
      const auto = el("p", { class: "note" }, "هننتقل للرسالة الجاية بعد 15 ثانية…");
      stage.replaceChildren(el("h2", { class: "greeting pop", role: "status" }, "🎆 كل سنة وإنتِ طيبة يا مارڤولتي 🎆"),
        el("p", {}, "2026 ودّعتنا بكل اللي فيها… ويا رب 2027 تكون سنة هادية ودافية عليكي. أنا مبسوط إني بفتحها وأنا بفكر فيكي ❤️"));
      if (live) { stage.append(auto, stay); jump = setTimeout(App.next, 15000); }
    }
    function tick() {
      const d = CairoTime.until(CairoTime.NEW_YEAR, Date.now());
      if (d.done) { clearInterval(timer); celebrate(waiting); return true; }
      waiting = true;
      units.forEach(([k]) => nodes[k].textContent = String(d[k]).padStart(2, "0"));
      return false;
    }
    if (!tick()) timer = setInterval(tick, 250);
    return () => { clearInterval(timer); clearTimeout(jump); };
  } });
})();
