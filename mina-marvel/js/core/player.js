/* مشغل صوت حقيقي مشترك بين الأغنية والفويس */
window.AudioPlayer = function ({ sources, label, missingText, onEnded }) {
  const { el } = App;
  const mmss = s => !isFinite(s) ? "--:--" : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const audio = el("audio", { preload: "metadata" });
  const nodes = sources.map(src => el("source", { src }));
  audio.append(...nodes);
  const btn = el("button", { class: "big-play", type: "button", "aria-label": "تشغيل " + label }, el("span", { class: "glyph", "aria-hidden": "true" }));
  const seek = el("input", { type: "range", class: "seek", min: "0", max: "1000", value: "0", step: "1", "aria-label": "مكان التشغيل في " + label });
  const now = el("span", { class: "t-now" }, "0:00"), total = el("span", { class: "t-total" }, "--:--");
  const note = el("p", { class: "note player-note", role: "status" });
  const waves = el("div", { class: "waves", "aria-hidden": "true" }, [...Array(28)].map((_, i) => { const b = el("i"); b.style.animationDelay = `${(i * 7 % 11) * 0.09}s`; return b; }));
  const box = el("div", { class: "listen" }, waves,
    el("div", { class: "timeline-row", dir: "ltr" }, now, seek, total), btn, note, audio);
  const missing = () => { btn.disabled = seek.disabled = true; box.classList.add("missing"); note.textContent = missingText; };
  const paint = () => {
    const p = audio.duration ? audio.currentTime / audio.duration : 0;
    seek.value = p * 1000; seek.style.setProperty("--p", `${p * 100}%`);
    now.textContent = mmss(audio.currentTime); total.textContent = mmss(audio.duration);
  };
  const state = on => { box.classList.toggle("on", on); btn.setAttribute("aria-label", (on ? "إيقاف " : "تشغيل ") + label); };
  nodes[nodes.length - 1].addEventListener("error", missing);
  audio.addEventListener("error", missing);
  ["timeupdate", "loadedmetadata", "durationchange", "seeked"].forEach(e => audio.addEventListener(e, paint));
  audio.addEventListener("play", () => { note.textContent = ""; Music.hold("media"); state(true); });
  audio.addEventListener("pause", () => state(false));
  audio.addEventListener("ended", () => { state(false); if (onEnded) onEnded(); });
  btn.addEventListener("click", () => {
    if (!audio.paused) return audio.pause();
    audio.play().catch(e => { if (e.name === "NotSupportedError") missing(); else note.textContent = "اضغطي تاني علشان يبدأ التشغيل."; });
  });
  seek.addEventListener("input", () => { if (isFinite(audio.duration)) { audio.currentTime = seek.value / 1000 * audio.duration; paint(); } });
  return { root: box, destroy() { audio.pause(); } };
};
