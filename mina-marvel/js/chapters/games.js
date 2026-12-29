(function () {
  const { el } = App;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* أول اختيار هو الإجابة الصح، والترتيب بيتلخبط وقت العرض */
  const base = [
    ["مينا أول مرة أعجب بمارڤل كانت إمتى؟", ["2 سبتمبر 2025", "31 مارس 2026", "19 أبريل 2026", "2 سبتمبر 2024"]],
    ["مين أكتر شخص مينا بيحبه؟ (اكتبي الإجابة)", null],
    ["لون مينا المفضل؟", ["كحلي", "أسود", "أحمر", "أبيض"]],
    ["المطرب المفضل؟", ["عمرو دياب", "تامر حسني", "محمد حماقي", "محمد منير"]],
    ["فريق الكورة المفضل؟", ["برشلونة", "ريال مدريد", "ليفربول", "الأهلي"]],
    ["اللاعب المفضل؟", ["ميسي", "رونالدو", "محمد صلاح", "نيمار"]],
    ["الرياضة المفضلة؟", ["كرة الطائرة", "كرة القدم", "كرة السلة", "السباحة"]],
    ["الأكلة المفضلة؟", ["شاورما", "بيتزا", "كشري", "برجر"]],
    ["الفصل المفضل؟", ["الشتا", "الصيف", "الربيع", "الخريف"]],
    ["ليل ولا نهار؟", ["الليل", "النهار"]],
    ["نفسه يزور أنهي بلد؟", ["فنلندا", "إيطاليا", "اليابان", "فرنسا"]],
    ["عربيات ولا موتوسيكلات؟", ["العربيات", "الموتوسيكلات"]],
    ["نوع الأفلام المفضل؟", ["رومانسي", "أكشن", "رعب", "كوميدي"]]
  ];
  function questions() {
    const list = base.slice();
    if (/^\d{4}-\d{2}-\d{2}$/.test(CONFIG.birthday || "")) {
      const [y, m, d] = CONFIG.birthday.split("-").map(Number);
      const f = day => new Intl.DateTimeFormat("ar-EG-u-nu-latn", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(Date.UTC(y, m - 1, day));
      list.unshift(["عيد ميلاد مينا إمتى؟", [f(d), f(d + 2), f(d + 9), f(d - 5)]]);
    }
    return list;
  }

  Chapters.push({ id: "quiz", scene: "bokeh", order: 7, eyebrow: "لعبة صغيرة", title: "تعرفي مينا قد إيه؟", render(root) {
    const area = el("div", { class: "card quiz" });
    root.append(area);
    let qs, i, score;
    function start() { qs = questions(); i = 0; score = 0; ask(); }
    function ask() {
      const [q, options] = qs[i];
      const fb = el("p", { class: "feedback", role: "status" });
      const next = el("button", { class: "btn", type: "button", hidden: true, "data-act": "nextq", onclick: () => { i++; i < qs.length ? ask() : end(); } },
        i === qs.length - 1 ? "شوفي النتيجة" : "السؤال اللي بعده");
      const answer = (ok, right) => {
        if (ok) score++;
        fb.textContent = ok ? "صح! إنتِ مذاكراني كويس 😍" : `قربتي… الإجابة: ${right} 🤭`;
        fb.className = "feedback " + (ok ? "ok" : "no");
        area.querySelectorAll(".choice, input, .check").forEach(n => n.disabled = true);
        next.hidden = false;
      };
      let body;
      if (options) body = el("div", { class: "choices" }, shuffle(options).map(o =>
        el("button", { class: "choice", type: "button", "data-right": o === options[0], onclick: e => {
          e.target.classList.add(o === options[0] ? "ok" : "no"); answer(o === options[0], options[0]); } }, o)));
      else {
        const input = el("input", { type: "text", maxlength: "60", "aria-label": q });
        body = el("form", { class: "row", onsubmit: e => { e.preventDefault(); if (input.value.trim() && !input.disabled) answer(TextUtil.lovesMarvel(input.value), "مارفل"); } },
          input, el("button", { class: "btn check", type: "submit" }, "تأكيد"));
      }
      area.replaceChildren(el("small", {}, `سؤال ${i + 1} من ${qs.length}`), el("h2", {}, q), body, fb, next);
    }
    function end() {
      const r = score / qs.length;
      area.replaceChildren(el("h2", { class: "score" }, `${score} / ${qs.length}`),
        el("p", {}, r === 1 ? "قفلتيها! مفيش حاجة بتفوتك 🏆" : r >= 0.6 ? "جامدة جدًا… والباقي نكمله حكاوي 🤍" : "عندنا كلام كتير لسه نحكيه، ودي أحلى حاجة 😄"),
        el("p", { class: "note" }, "دي لعبة وبس… حبي ليكي مش بيتقاس بدرجة."),
        el("button", { class: "btn", type: "button", onclick: start }, "العبي تاني"));
    }
    start();
  } });

  const reasons = [
    "بحب احترامك وأخلاقك… دول من أول الحاجات اللي شدتني ليكي.",
    "بحب شكلك وجمالك، وكل تفصيلة فيكي بعيني ليها حلاوة خاصة.",
    "بحب طريقة تعاملك في كل حاجة… مختلفة ومميزة ومش شبه حد.",
    "بعشق نكشك معايا، والطريقة اللي بتعرفي بيها تطلّعي مني ضحكة.",
    "بحب خفة دمك وهزارك، وإن حتى أبسط كلام بينا ممكن يقلب ضحك.",
    "بحب قربك، وحتى لما تقعدي عليّا بحس إن اللحظة دي ليها طعمها الخاص.",
    "بحب لما تحتاجي مني حاجة وتنادي: «يا مينا» بطريقتك اللي بتثبتيني.",
    "بحب لما تضحكي وتكوني مبسوطة… ضحكتك لوحدها بتفرّحني.",
    "بحب لما تنبسطي بأي حاجة بعملها علشانك، مهما كانت بسيطة.",
    "وبحب أشوفك مرتاحة وفرحانة، وأفضل أدور على تفاصيل صغيرة ترسم ضحكة على وشك."
  ];
  Chapters.push({ id: "reasons", scene: "harbour", order: 8, eyebrow: "عشر حاجات من قلبي", title: "10 أسباب بحبك", render(root) {
    let i = 0;
    const num = el("b", {}), text = el("p", {});
    const card = el("div", { class: "card reason", "aria-live": "polite" }, el("span", { class: "icon" }, "♥"), num, text);
    const prev = el("button", { class: "btn ghost", type: "button", "data-act": "prevr", onclick: () => { i--; paint(); } }, "اللي قبله");
    const next = el("button", { class: "btn", type: "button", "data-act": "nextr", onclick: () => { i = (i + 1) % reasons.length; paint(); } });
    function paint() {
      num.textContent = `${i + 1} / ${reasons.length}`; text.textContent = reasons[i];
      prev.disabled = i === 0; next.textContent = i === reasons.length - 1 ? "من الأول ❤️" : "افتحي اللي بعده";
      card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop");
    }
    root.append(card, el("div", { class: "row" }, prev, next)); paint();
  } });

  Chapters.push({ id: "puzzle", scene: "bokeh", order: 9, eyebrow: "ركّبي الصورة", title: "بازل صغير", render(root) {
    const N = 3, url = CONFIG.puzzlePhoto || Art.url(Art.scene);
    let order, picked = null, moves = 0, dragFrom = null;
    const board = el("div", { class: "puzzle", dir: "ltr", role: "group", "aria-label": "قطع البازل" });
    const status = el("p", { class: "feedback", role: "status" });
    const solved = () => order.every((v, i) => v === i);
    function paint() {
      board.replaceChildren(...order.map((piece, pos) => {
        const b = el("button", { type: "button", class: "tile" + (pos === picked ? " picked" : ""), "data-pos": pos, "data-piece": piece, "aria-label": `القطعة في المكان ${pos + 1}` });
        b.style.backgroundImage = `url("${url}")`;
        b.style.backgroundPosition = `${piece % N * 50}% ${Math.floor(piece / N) * 50}%`;
        b.addEventListener("pointerdown", () => dragFrom = pos);
        b.addEventListener("click", e => { if (e.detail === 0) tap(pos); });
        return b;
      }));
      const done = solved();
      board.classList.toggle("done", done);
      status.textContent = done ? `برافو! ركّبتيها في ${moves} حركة… زي ما بتكمّلي صورتي ❤️` : "دوسي على قطعتين يتبدلوا، أو اسحبي قطعة على التانية";
      if (done) Scene.fireworks(3000);
    }
    function swap(a, b) { [order[a], order[b]] = [order[b], order[a]]; picked = null; moves++; paint(); }
    function tap(pos) { if (solved()) return; if (picked === null) { picked = pos; paint(); } else if (picked === pos) { picked = null; paint(); } else swap(picked, pos); }
    function up(e) {
      if (dragFrom === null) return;
      const from = dragFrom; dragFrom = null;
      const t = document.elementFromPoint(e.clientX, e.clientY);
      if (!t || !board.contains(t) || solved()) return;
      const to = +t.dataset.pos;
      to === from ? tap(from) : swap(from, to);
    }
    function reset() { moves = 0; picked = null; do order = shuffle([...Array(N * N).keys()]); while (solved()); paint(); }
    document.addEventListener("pointerup", up);
    const hint = el("img", { class: "hint", src: url, alt: "الصورة الكاملة" });
    root.append(board, status, el("button", { class: "btn ghost", type: "button", onclick: reset }, "لخبطيها تاني"), el("p", { class: "note" }, "الصورة المطلوبة:"), hint);
    reset();
    return () => document.removeEventListener("pointerup", up);
  } });
})();
