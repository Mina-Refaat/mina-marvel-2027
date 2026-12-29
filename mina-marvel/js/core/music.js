/* موسيقى الخلفية: ملف محلي واحد، بيقف لما الأغنية أو الفويس يشتغلوا */
window.Music = (function () {
  const holds = new Set();
  let audio = null, started = false, userPaused = false, volume = 0.6, error = "";
  const canSetVolume = (() => { const a = new Audio(); a.volume = 0.5; return a.volume === 0.5; })();
  const state = () => ({ started, playing: !!audio && !audio.paused, error, canSetVolume });
  const emit = () => document.dispatchEvent(new CustomEvent("music", { detail: state() }));
  function ensure() {
    if (audio) return audio;
    audio = new Audio(CONFIG.music.one);
    audio.loop = true; audio.volume = volume;
    audio.addEventListener("play", emit); audio.addEventListener("pause", emit);
    audio.addEventListener("error", () => { error = "تعذّر تحميل الأغنية"; emit(); });
    return audio;
  }
  const play = () => ensure().play().catch(() => emit());
  function sync() {
    if (!started) return emit();
    if (userPaused || holds.size) ensure().pause(); else if (ensure().paused) play();
    emit();
  }
  return {
    state,
    start() { started = true; userPaused = false; sync(); },
    toggle() {
      if (audio && !audio.paused) { userPaused = true; audio.pause(); return; }
      started = true; userPaused = false; error = ""; holds.clear(); play();
    },
    setVolume(v) { volume = v; if (audio) audio.volume = v; },
    hold(r) { holds.add(r); sync(); },
    release(r) { if (holds.delete(r)) sync(); }
  };
})();
