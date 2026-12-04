// Soft twinkling starfield painted on a fixed canvas behind the page.
// Kept cheap: resolution capped, ~24 fps, fewer stars on phones, nothing drawn while the tab is hidden.
(function () {
  const c = document.getElementById("stars");
  if (!c) return;
  const ctx = c.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let stars = [];
  let lastW = 0;
  function resize() {
    c.width = innerWidth * dpr;
    c.height = innerHeight * dpr;
    // phones fire resize when the address bar shows/hides: only re-seed when the width changes
    if (innerWidth !== lastW || !stars.length) {
      lastW = innerWidth;
      const n = Math.min(260, Math.round((innerWidth * innerHeight) / (innerWidth < 700 ? 9000 : 5000)));
      stars = Array.from({ length: n }, () => ({
        x: Math.random(), y: Math.random(),
        r: (Math.random() * 1.2 + 0.2) * dpr,
        p: Math.random() * Math.PI * 2,
        s: 0.4 + Math.random() * 1.2,
      }));
    }
    draw(performance.now(), true);
  }
  let last = 0;
  function draw(t, force) {
    if (force || t - last > 42) {
      last = t;
      ctx.clearRect(0, 0, c.width, c.height);
      for (const s of stars) {
        const a = reduce ? 0.6 : 0.35 + 0.45 * Math.sin(s.p + (t / 1000) * s.s);
        ctx.fillStyle = `rgba(246,223,164,${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x * c.width, s.y * c.height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (!reduce && !force) requestAnimationFrame(draw);
  }
  addEventListener("resize", resize);
  resize();
  if (!reduce) requestAnimationFrame(draw);
})();
