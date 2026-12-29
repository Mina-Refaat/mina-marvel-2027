(function () {
  const { el } = App;

  Chapters.push({ id: "voice", scene: "sea", quiet: true, order: 13, eyebrow: "المرة دي هتسمعي صوتي", title: "الكلام اللي كان نفسي أقولهولِك", render(root) {
    const reply = el("a", { class: "btn glow-btn whatsapp-reply", href: CONFIG.whatsapp, target: "_blank", rel: "noopener noreferrer", hidden: true }, "ردي ب فويس على واتساب 💌");
    const replyNote = el("p", { class: "note", hidden: true }, "هتفتح محادثة مينا على واتساب. سجّلي الفويس من هناك واضغطي إرسال علشان يوصله.");
    const player = AudioPlayer({ sources: CONFIG.minaVoice, label: "رسالة مينا",
      missingText: "ملف فويس مينا لسه مش موجود في assets/audio باسم marvolti-message.mp3.",
      onEnded: () => { reply.hidden = false; replyNote.hidden = false; reply.classList.add("pop"); } });
    const text = (CONFIG.voiceTranscript || "").trim();
    const transcript = el("article", { class: "paper transcript" + (text ? "" : " placeholder") },
      el("h2", {}, "نص الرسالة"),
      text ? text.split("\n").map(l => el("p", {}, l)) : el("p", {}, "[ مكان نص الفويس — مينا هيكتبه هنا بالظبط ]"));
    root.append(el("p", {}, "رسالة مينا ليكي… اسمعيها بقلبك ❤️"),
      el("div", { class: "card voice-card" }, player.root), transcript, reply, replyNote,
      el("p", { class: "signature" }, "خدي وقتك… وبعد ما تسمعي، نفسي أسمع صوتك إنتِ كمان ❤️"));
    return player.destroy;
  } });

  Chapters.push({ id: "closing", scene: "harbour", order: 14, eyebrow: "آخر صفحة… وبداية سنة جديدة", title: "Mina & Marvel", render(root) {
    const end = el("div", { class: "closing-scene" },
      el("p", { class: "closing-letters", dir: "ltr" }, "M ♥ M"),
      el("h2", { class: "closing-final" }, "كل سنة وإنتِ حبيبتي... ولسه باختارِك."),
      el("p", { class: "closing-line" }, "سنة جديدة، وأنا لسه بختارك.. وهفضل أختارك"),
      el("p", {}, "كل سنة وإنتِ أجمل تفصيلة في الحكاية يا مارڤولتي."),
      el("p", { class: "closing-sign" }, "من مينا… ليكي إنتِ ❤️"));
    const chat = el("a", { class: "btn glow-btn", href: CONFIG.whatsapp, target: "_blank", rel: "noopener noreferrer" }, "ابعتيلي على واتساب 💌");
    root.append(end, chat);
  } });
})();
