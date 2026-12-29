/* الثلج والنجوم والألعاب النارية على Canvas واحدة */
window.Scene = (function () {
  const cv = document.getElementById("sky"), c = cv.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W, H, flakes = [], stars = [], sparks = [], until = 0, last = 0;
  function size() {
    const r = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; c.setTransform(r, 0, 0, r, 0, 0);
    flakes = Array.from({ length: Math.min(55, W / 14) }, () => ({ x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 2.4 + 0.6, v: Math.random() * 0.7 + 0.3, p: Math.random() * 6 }));
    stars = Array.from({ length: 30 }, () => ({ x: Math.random() * W, y: Math.random() * H * 0.6, p: Math.random() * 6 }));
    if (still) draw(0);
  }
  function burst() {
    const x = W * (0.15 + Math.random() * 0.7), y = H * (0.12 + Math.random() * 0.35);
    const col = ["#f4cf7a", "#e2485a", "#fff", "#8fb4ff"][Math.floor(Math.random() * 4)];
    for (let i = 0; i < 70; i++) { const a = i / 70 * 6.283, s = Math.random() * 3 + 1;
      sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, col }); }
  }
  function draw(t) {
    c.clearRect(0, 0, W, H);
    c.fillStyle = "#f7e2a8";
    stars.forEach(s => { c.globalAlpha = 0.35 + 0.35 * Math.sin(t / 700 + s.p); c.fillRect(s.x, s.y, 1.8, 1.8); });
    c.fillStyle = "#eef4ff";
    flakes.forEach(f => { f.y += f.v; f.x += Math.sin(t / 900 + f.p) * 0.35; if (f.y > H) { f.y = -5; f.x = Math.random() * W; }
      c.globalAlpha = 0.12 + f.r * 0.16; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 6.283); c.fill(); });
    if (until > t && t - last > 450) { burst(); last = t; }
    sparks = sparks.filter(p => p.life > 0);
    sparks.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.life -= 0.012;
      c.globalAlpha = Math.max(0, p.life); c.fillStyle = p.col; c.fillRect(p.x, p.y, 2.6, 2.6); });
    c.globalAlpha = 1;
  }
  function loop(t) { draw(t); requestAnimationFrame(loop); }
  addEventListener("resize", size); size();
  if (!still) requestAnimationFrame(loop);
  return {
    fireworks(ms) { if (still) return; until = performance.now() + ms; },
    stop() { until = 0; sparks = []; }
  };
})();
