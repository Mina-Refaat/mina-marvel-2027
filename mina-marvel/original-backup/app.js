const chapters = [...document.querySelectorAll(".chapter")];
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const dots = [...document.querySelectorAll(".side-dots a")];
const modal = document.getElementById("letterModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

const letters = {
  sad: { title: "لما تكوني زعلانة", text: "خدي نفس وافتكري إن مش لازم تبقي قوية طول الوقت. من حقك تتعبي وتاخدي وقتك. أتمنى الرسالة دي تفكرك إنك تستاهلي الهدوء والحنية وكل حاجة حلوة." },
  miss: { title: "لما تفتقديني", text: "يمكن المسافات أو الانشغال ياخدوا من وقتنا، بس الذكريات الحلوة بتفضل قريبة. افتكري إن فيه لحظات كتير بتخليني أبتسم لمجرد إني افتكرتها." },
  happy: { title: "لما تكوني مبسوطة", text: "يا رب ضحكتك تفضل منورة أيامك. احتفظي باللحظة دي، وعيشيها للآخر، لأن سعادتك تستاهل تتشاف وتتحكي." },
  doubt: { title: "لما تنسي قد إيه إنتِ مميزة", text: "إنتِ مش محتاجة تثبتي لأي حد إنك مميزة. تفاصيلك الصغيرة، طريقتك، وضحكتك… حاجات ليها طابع خاص ومش شبه حد." }
};

document.querySelectorAll(".letter").forEach(button => {
  button.addEventListener("click", () => {
    const item = letters[button.dataset.letter];
    modalTitle.textContent = item.title;
    modalText.textContent = item.text;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});
function closeModal(){ modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); }
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if(e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if(e.key === "Escape") closeModal(); });

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    const index = chapters.indexOf(entry.target);
    progressBar.style.width = `${((index + 1) / chapters.length) * 100}%`;
    progressText.textContent = `${String(index + 1).padStart(2,"0")} / ${String(chapters.length).padStart(2,"0")}`;
    dots.forEach((dot,i) => dot.classList.toggle("active", i === index));
  });
}, { threshold: 0.55 });
chapters.forEach(chapter => observer.observe(chapter));

document.getElementById("replayBtn").addEventListener("click", () => {
  document.getElementById("intro").scrollIntoView({behavior:"smooth"});
});

const voice = document.getElementById("voiceNote");
document.getElementById("soundToggle").addEventListener("click", () => {
  // Browser autoplay rules: audio starts only after a visitor action.
  if(voice.paused) voice.play().catch(()=>{});
  else voice.pause();
});

// Optional photo replacement: add these files under assets/photos.
const photoFiles = ["photo-01.jpg","photo-02.jpg","photo-03.jpg","photo-04.jpg"];
document.querySelectorAll(".photo-placeholder").forEach((card,i) => {
  const img = new Image();
  img.src = `assets/photos/${photoFiles[i]}`;
  img.onload = () => {
    card.textContent = "";
    card.style.background = `center / cover no-repeat url("${img.src}")`;
  };
});
