/* الراوتر والتنقل وعناصر مشتركة */
window.Chapters = window.Chapters || [];
window.App = (function () {
  const $ = id => document.getElementById(id);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const tall = matchMedia("(orientation: portrait)");
  let memoryUnlocked = false, cleanup = null, index = 0, sceneName = "", io = null;
  const unlocked = () => { try { return memoryUnlocked || sessionStorage.getItem("mm_open") === "1"; } catch (e) { return memoryUnlocked; } };

  function el(tag, attrs = {}, ...kids) {
    const n = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v === true ? "" : v);
    });
    kids.flat(Infinity).forEach(k => k != null && n.append(k));
    return n;
  }
  function html(tag, cls, markup) { const n = el(tag, { class: cls }); n.innerHTML = markup; return n; } // لمحتوى ثابت بس
  const route = i => "#/" + Chapters[i].id;
  const go = i => { location.hash = route(i); };

  function unlock() { memoryUnlocked = true; try { sessionStorage.setItem("mm_open", "1"); } catch (e) {} paintNav(); }

  function paintNav() {
    $("back").disabled = index === 0;
    const last = index === Chapters.length - 1;
    $("next").textContent = last ? "من الأول ↺" : "التالي ←";
    $("next").disabled = !unlocked();
    $("count").textContent = `${index + 1} / ${Chapters.length}`;
    $("bar").style.width = `${(index + 1) / Chapters.length * 100}%`;
  }

  /* تبديل المشهد السينمائي بتلاشي ناعم بعد ما الصورة تتحمل */
  function backdrop(name) {
    const src = `assets/scenes/${name}-${tall.matches ? "p" : "l"}.webp`;
    if (src === sceneName) return;
    sceneName = src;
    const img = new Image();
    img.alt = ""; img.src = src;
    img.onload = () => {
      if (src !== sceneName) return;
      const box = $("backdrop");
      box.append(img); void img.offsetWidth; img.classList.add("show");
      setTimeout(() => { while (box.children.length > 1 && box.lastChild === img) box.firstChild.remove(); }, 1500);
    };
  }

  function reveal(root) {
    if (io) io.disconnect();
    if (calm.matches || !("IntersectionObserver" in window)) return;
    io = new IntersectionObserver(list => list.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    root.querySelectorAll(".card:not(.rise):not(.reason), .mosaic-scene, .night-sea, .promise-card, .lyric-part").forEach(n => { n.classList.add("reveal"); io.observe(n); });
  }

  function render() {
    let i = Chapters.findIndex((_, n) => location.hash === route(n));
    if (i < 0 || (i > 0 && !unlocked())) { history.replaceState(null, "", route(0)); i = 0; }
    index = i;
    if (cleanup) { cleanup(); cleanup = null; }
    Scene.stop();
    const ch = Chapters[i], main = $("view");
    Music.release("media");
    if (ch.quiet) Music.hold("page"); else Music.release("page");
    backdrop(ch.scene || "harbour");
    const root = el("section", { class: "page page-" + ch.id, "aria-labelledby": "title" });
    if (ch.eyebrow) root.append(el("p", { class: "eyebrow" }, ch.eyebrow));
    if (ch.title) root.append(el("h1", { id: "title", tabindex: "-1" }, ch.title));
    main.replaceChildren(root);
    cleanup = ch.render(root) || null;
    reveal(root);
    document.title = `${ch.title || "Mina & Marvel"} · Mina & Marvel`;
    paintNav(); scrollTo({ top: 0, behavior: "instant" });
    const h = root.querySelector("h1"); if (h) h.focus({ preventScroll: true });
  }

  function init() {
    Chapters.sort((a, b) => a.order - b.order);
    $("back").addEventListener("click", () => go(index - 1));
    $("next").addEventListener("click", () => go((index + 1) % Chapters.length));
    $("play").addEventListener("click", () => Music.toggle());
    $("vol").addEventListener("input", e => Music.setVolume(e.target.value / 100));
    $("vol").hidden = !Music.state().canSetVolume;
    document.addEventListener("music", e => {
      const s = e.detail;
      $("play").textContent = s.playing ? "❚❚" : "♫";
      $("play").setAttribute("aria-label", s.playing ? "إيقاف الموسيقى" : "تشغيل الموسيقى");
      $("song").textContent = s.error || (s.playing ? "أنا تاجك وسلطانك · تعمل الآن" : "أنا تاجك وسلطانك");
    });
    addEventListener("hashchange", render);
    tall.addEventListener("change", () => backdrop(Chapters[index].scene || "harbour"));
    if (!calm.matches) addEventListener("scroll", () => { $("backdrop").style.transform = `translate3d(0, ${-Math.min(scrollY * 0.04, 40)}px, 0)`; }, { passive: true });
    document.addEventListener("click", e => {
      const target = e.target.closest("button, a");
      if (!target || target.disabled || calm.matches) return;
      const r = target.getBoundingClientRect();
      const x = e.clientX || (r.left + r.width / 2), y = e.clientY || (r.top + r.height / 2);
      const heart = el("span", { class: "tap-heart", "aria-hidden": "true" }, "♥");
      heart.style.left = `${x}px`; heart.style.top = `${y}px`;
      document.body.append(heart); setTimeout(() => heart.remove(), 950);
    }, true);
    render();
  }
  return { el, html, unlock, unlocked, go, next: () => go(index + 1), init };
})();
