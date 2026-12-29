(function () {
  const { el } = App;
  Chapters.push({ id: "song", scene: "bokeh", quiet: true, order: 12.5, eyebrow: "أغنية ليكي إنتِ", title: "أغنيتنا", render(root) {
    const s = CONFIG.song;
    const player = AudioPlayer({ sources: [s.file], label: "الأغنية",
      missingText: "ملف الأغنية لسه مش موجود: assets/audio/Mina_Marvel_New_Year_2027.mp3" });
    const art = el("div", { class: "artwork" }, el("img", { src: s.artwork, alt: "غلاف الأغنية: أنوار مدينة شتوية", width: "1200", height: "1200" }),
      el("span", { class: "art-mark", dir: "ltr" }, "M & M"));
    const stage = el("div", { class: "music-scene" }, art, el("h2", { class: "song-title", dir: "ltr" }, s.title), player.root);
    const lyrics = el("article", { class: "lyrics", "aria-label": "كلمات الأغنية" },
      el("h2", {}, "كلمات الأغنية"),
      LYRICS.map(sec => el("section", { class: "lyric-part" }, el("h3", {}, sec.label),
        sec.stanzas.map(st => el("p", {}, st.map(line => el("span", {}, line)))))));
    root.append(stage, lyrics);
    return player.destroy;
  } });
})();
