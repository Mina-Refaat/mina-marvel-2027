(function () {
  const { el, html } = App;
  const add = c => Chapters.push(c);
  const stagger = (n, i, step = 0.35) => { n.classList.add("rise"); n.style.animationDelay = `${i * step}s`; return n; };

  add({ id: "entrance", scene: "harbour", order: 1, title: "", render(root) {
    const input = el("input", { id: "pass", type: "password", inputmode: "numeric", maxlength: "12", autocomplete: "off", dir: "ltr", "aria-label": "كلمة سر المفاجأة", placeholder: "اكتبي كلمة سر المفاجأة" });
    const msg = el("p", { class: "note", role: "alert" });
    const form = el("form", { class: "gate", onsubmit: e => {
      e.preventDefault();
      if (!App.unlocked() && TextUtil.normalize(input.value) !== TextUtil.normalize(CONFIG.password)) {
        msg.textContent = "مش دي… جربي تاني يا قمر 🤍"; input.focus(); return;
      }
      Music.start(); App.unlock(); App.next();
    } }, App.unlocked() ? null : input, el("button", { class: "btn glow-btn", type: "submit" }, "افتحي عالمك ✨"));
    root.append(
      el("h1", { id: "title", class: "hero", tabindex: "-1", dir: "ltr" }, "Mina & Marvel"),
      el("p", { class: "sub", dir: "ltr" }, "A New Year Love Story · 2026 → 2027"),
      el("div", { class: "horizon", role: "img", "aria-label": "مدينة بعيدة مضيئة تحت القمر في ليلة شتوية" }),
      html("p", "years", `<span class="old">2026</span><span aria-hidden="true">✦</span><span class="new">2027</span>`),
      el("p", {}, "السنة القديمة بتودّعنا… وسنة جديدة بتبدأ بحكاية لسه بنكتبها"),
      el("p", { class: "lead" }, "أهلًا بيكي في عالمك يا مارڤولتي ❤️"),
      form, msg,
      App.unlocked() ? null : el("p", { class: "note gate-hint" }, "مش فاكرة؟ التلميح: " + CONFIG.passwordHint));
  } });

  add({ id: "welcome", scene: "street", order: 2, eyebrow: "رسالة من مينا", title: "يا مارڤولتي…", render(root) {
    const lines = [
      "السنة دي هتخلص خلاص، وأنا مش عايزها تعدّي من غير ما أقولك اللي جوايا.",
      "2026 مكانتش سنة عادية بالنسبالي… دي السنة اللي بقيتي فيها جزء من أيامي.",
      "كان فيها ضحك وحنية، وكان فيها أيام تقيلة كمان. بس لما بفتكرها، بلاقي إن لسه جوايا كلام كتير حلو عايز أقولهولك.",
      "عشان كده عملتلك العالم الصغير ده. كل صفحة فيه حتة مني وتفصيلة فكرتني بيكي.",
      "وإحنا داخلين على 2027، نفسي تبتسمي وإنتِ بتقلّبي فيه.",
      "كل سنة وإنتِ طيبة يا حبيبة قلبي ❤️"
    ];
    const paper = el("article", { class: "paper" }, lines.map((t, i) => stagger(el("p", {}, t), i, 0.35)));
    const mosaic = html("div", "memory-mosaic", `
      <div class="mosaic-scene snow-tree"><span>ليلة شتوية حقيقية</span></div>
      <div class="mosaic-scene golden-street"><span>نور الشوارع الدافي</span></div>
      <div class="mosaic-scene close-silhouette"><span>ليلة على البحر</span></div>
      <div class="mosaic-scene fireworks-city"><span>أمنيات 2027</span></div>`);
    const sea = html("div", "night-sea", `<span class="sea-caption">ليلة هادية… ونجوم كتير بتشهد على الحكاية</span>`);
    const promise = html("div", "promise-card", `
      <div class="promise-top">M <span>♥</span> M</div>
      <p>قلبي حيث أنت</p><small>مهما اختلفت الأيام… مكانك له حكاية خاصة</small>`);
    root.append(paper, mosaic, sea, promise);
  } });

  add({ id: "counter", scene: "sea", order: 3, eyebrow: "بدايتين… وكل واحدة ليها حكايتها", title: "عدّاد حكايتنا", render(root) {
    const units = [["years", "سنة"], ["months", "شهر"], ["days", "يوم"], ["hours", "ساعة"], ["minutes", "دقيقة"], ["seconds", "ثانية"]];
    const makeCounter = (heading, start) => {
      const nodes = {};
      const panel = el("section", { class: "counter-panel card" },
        el("h2", {}, heading),
        el("p", { class: "counter-date" }, `${start[2]}/${start[1]}/${start[0]}`),
        el("div", { class: "counter" , role: "timer" }, units.map(([k, label]) =>
          el("div", { class: "orb", "data-unit": k }, nodes[k] = el("b", {}, "0"), el("span", {}, label)))));
      return { panel, nodes, start };
    };
    const first = makeCounter("بداية حبي ليكي", CairoTime.FIRST_LOVE);
    const second = makeCounter("بداية علاقتنا", CairoTime.START);
    const tick = () => [first, second].forEach(c => {
      const d = CairoTime.since(c.start, Date.now());
      units.forEach(([k]) => c.nodes[k].textContent = d[k]);
    });
    tick(); const t = setInterval(tick, 250);
    root.append(first.panel, second.panel,
      el("div", { class: "heart", "aria-hidden": "true" }, "❤"),
      el("p", { class: "quote" }, "بداية حبي ليكي كانت قبل ما نبدأ حكايتنا… ومن يومها وإنتِ ليكي مكان مختلف."),
      el("p", { class: "note" }, "كل العدادات بتوقيت مصر"));
    return () => clearInterval(t);
  } });

  add({ id: "timeline", scene: "street", order: 4, eyebrow: "بالترتيب", title: "حكايتنا على الطريق", render(root) {
    const ev = [
      ["2 سبتمبر 2025", "أول مرة شوفتك", "وعجبتيني."],
      ["31 مارس 2026", "البداية", "بدأ كلامنا وبدأت علاقتنا."],
      ["أول مقابلة", "في الدير", "أول مرة نتقابل، وأخدت منك التوكة والأسورة."],
      ["5 أبريل 2026", "بلوك وبحبك", "يوم اتقالت فيه كلمتين فضلوا في الذاكرة."],
      ["11 أبريل 2026", "قلتي إنك بتحبيني", "كلمة فضلت علامة في الحكاية."],
      ["19 أبريل 2026", "قلت لأهلي", "حكيت لأهلي عنك."],
      ["27 أكتوبر 2026", "يوم صعب", "يوم كان تقيل علينا.", 1],
      ["23 نوفمبر 2026", "يوم صعب تاني", "يوم فضل في ذاكرتي.", 1],
      ["6 ديسمبر 2026", "نهاية موجعة", "وقت وجع.", 1],
      ["20 ديسمبر 2026", "رجعنا", "علاقتنا رجعت من تاني.", 0]
    ];
    root.append(el("ol", { class: "timeline" }, ev.map(([d, h, p, hard], i) =>
      stagger(el("li", { class: "card" + (hard ? " hard" : "") }, el("time", {}, d), el("h2", {}, h), el("p", {}, p)), i, 0.18))));
  } });

  const poem = [
    ["بحبك حب مفيش زيه، ومكتوب جوّه قلبي مصيرك", "وبُعدك عني كاسر فيّا، ونفسي اشوف في حياتي تأثيرك"],
    ["نفسي أعيش العمر كله، جنبك وأفضل دايمًا أسيرك", "نسيتي قلبي إزاي وأنا، عايش على حبك وتفكيرك"],
    ["وياكي لقيت معنى العمر، وبقيت في الدنيا أشوف نورك", "وكل حلم جوا قلبي، نفسه يوم اعيشه في حضورك"],
    ["تعالي نعيش العمر سوا، وأكون في حبك أسيرك", "توهان قلبي قبلك انتهى، ولقيت راحتي كلها في قربك وخيرك"],
    ["يا أجمل نصيب في حياتي، يا حبيبه قلبي وايامي", "يبقى العمر كله ليكي، ونتجمع وتكوني معايا وانا بحقق أحلامي"]
  ];
  add({ id: "poem", scene: "sea", order: 5, eyebrow: "بخط القلب", title: "أول قصيدة", render(root) {
    let i = 0;
    const paper = el("article", { class: "paper poem" }, poem.map(v =>
      el("div", { class: "verse" }, v.map(l => stagger(el("p", {}, l), i++, 0.9)))));
    root.append(paper, el("button", { class: "btn ghost", type: "button", onclick: e => {
      paper.classList.add("all"); e.target.remove(); } }, "اعرضي القصيدة كلها"));
  } });

  add({ id: "gallery", scene: "bokeh", order: 6, eyebrow: "لحظات صغيرة", title: "ذكريات مارڤل", render(root) {
    const loaded = [];
    const box = el("dialog", { class: "modal lightbox", "aria-label": "عرض الصورة" });
    let at = 0, x0 = null;
    const show = n => { at = (n + loaded.length) % loaded.length; const p = loaded[at];
      const fullImage = el("img", { src: p.file, alt: p.caption, class: "rise" + (p.trimBottom ? " trim-bottom" : "") });
      box.replaceChildren(fullImage, el("p", {}, p.caption),
        el("div", { class: "row" },
          el("button", { class: "btn ghost", type: "button", "data-act": "prev", onclick: () => show(at - 1) }, "السابقة"),
          el("button", { class: "btn", type: "button", "data-act": "close", onclick: () => box.close() }, "اقفلي"),
          el("button", { class: "btn ghost", type: "button", "data-act": "next", onclick: () => show(at + 1) }, "اللي بعدها")));
      if (!box.open) box.showModal(); };
    box.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(at + 1); if (e.key === "ArrowRight") show(at - 1); });
    box.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
    box.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(at + (dx > 0 ? 1 : -1)); });
    const grid = el("div", { class: "grid photos" }, CONFIG.photos.map(p => {
      const card = el("figure", { class: "card photo" }, el("div", { class: "empty" }, el("span", {}, "🎁"),
        el("small", {}, "مكان فاضي لصورة"), el("code", { dir: "ltr" }, p.file.split("/").pop())), el("figcaption", {}, p.caption));
      const img = new Image();
      img.onload = () => { loaded.push(p); loaded.sort((a, b) => CONFIG.photos.indexOf(a) - CONFIG.photos.indexOf(b));
        const thumb = el("img", { src: p.file, alt: p.caption });
        if (p.trimBottom) thumb.style.objectPosition = "center top";
        card.firstChild.replaceWith(el("button", { type: "button", class: "thumb", onclick: () => show(loaded.indexOf(p)) }, thumb)); };
      img.src = p.file;
      return card;
    }));
    root.append(el("p", {}, "كل صورة حكاية… وكل حكاية ليها مكان."), grid, box);
  } });

  add({ id: "ourstory", scene: "street", order: 10, eyebrow: "الحلو والصعب", title: "حكايتنا زي ما هي", render(root) {
    const parts = [
      ["✨ الحلو", "نظرة أولى في سبتمبر، وبداية في آخر مارس، ومقابلة في الدير، وتوكة وأسورة معايا."],
      ["🌧 الصعب", "كل علاقة فيها أيام حلوة وأيام صعبة، وإحنا كمان عدّينا بأيام وجعت."],
      ["🕯 اللي اتعلمناه", "بنفتكر الحلو، وبنتعلم من الصعب، ومش بنستخدم اللي فات عشان نوجع بعض."],
      ["🎄 دلوقتي", "رجعنا في 20 ديسمبر، والحكاية مش لازم تكون خلصت."]
    ];
    root.append(el("div", { class: "scenes" }, parts.map(([h, p], i) => stagger(el("div", { class: "card" }, el("h2", {}, h), el("p", {}, p)), i, 0.9))),
      stagger(el("p", { class: "quote" }, "لسه مخلصتش... لسه مكملين ❤️"), 4, 0.9));
  } });

  add({ id: "dream", scene: "sea", order: 11, eyebrow: "حلم، مش وعد", title: "حلمنا لقدّام", render(root) {
    const fig = (svg, cap) => { const f = el("figure", { class: "card" }); f.innerHTML = svg; f.append(el("figcaption", {}, cap + " — رسمة خيالية")); return f; };
    const slots = el("div", { class: "grid two" }, CONFIG.dreamPhotos.map(src => {
      const f = el("figure", { class: "card photo" }, el("div", { class: "empty" }, el("small", {}, "مكان لصورة حقيقية"), el("code", { dir: "ltr" }, src.split("/").pop())));
      const img = new Image(); img.onload = () => f.replaceChildren(el("img", { src, alt: "صورة من مينا" })); img.src = src; return f;
    }));
    const dreamImage = slots.querySelector("figure");
    if (dreamImage) dreamImage.classList.add("future-photo");
    root.append(el("p", { class: "quote" }, "صورة واحدة… وحلم كبير لعيلة نتمنى نشوفها يومًا."), slots,
      el("p", { class: "note" }, "دي أمنية للمستقبل، مش صورة لواقع حصل بالفعل."),
      el("div", { class: "grid three" }, [["✦", "أماكن جديدة", "أماكن نفسنا نشوفها ونفتكر تفاصيلها سوا."], ["☾", "ليالي هادية", "وقت بسيط من غير دوشة الدنيا."], ["♡", "ذكريات أكتر", "صور وحكايات نضيفها لعالمنا مع الوقت."]]
        .map(([i, h, p]) => el("div", { class: "card" }, el("span", { class: "icon" }, i), el("h2", {}, h), el("p", {}, p)))));
  } });
})();
