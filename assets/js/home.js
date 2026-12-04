// Home page: a calm, lamp-lit mihrab hero and the list of surah stories.
(async function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const grid = document.getElementById("surah-grid");
  document.getElementById("lang-btn").onclick = () => I18N.toggle();

  function texts() {
    I18N.apply();
    document.getElementById("explore-btn").textContent = I18N.t("explore");
    document.getElementById("stories-title").textContent = I18N.t("stories_title");
    document.getElementById("verse-tr").textContent = I18N.t("verse_tr");
    document.title = `${I18N.t("site_title")} | ${I18N.lang === "ar" ? "Quran Stories" : "قصص القرآن"}`;
  }

  // ---------- hero animation ----------
  function hero() {
    if (!window.gsap) return;
    const lines = document.querySelectorAll(".arch-lines path");
    if (reduce) return;
    lines.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    tl.from(".arch-fill", { opacity: 0, duration: 2 }, 0)
      .to(lines, { strokeDashoffset: 0, duration: 3.2, stagger: 0.35, ease: "power1.inOut" }, 0)
      .from(".arch-stars > g", { scale: 0, rotation: -90, transformOrigin: "50% 50%", stagger: 0.2, duration: 1 }, 1.8)
      .from(".lantern", { opacity: 0, y: -30, duration: 1.6 }, 1.2)
      .from(".lamp-glow", { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 2.4 }, 2)
      .from(".home-title", { opacity: 0, y: 20, duration: 1.4 }, 2.4)
      .from(".hero-copy .ornament", { opacity: 0, scaleX: 0, duration: 1 }, 2.9)
      .from(".hero-verse", { opacity: 0, y: 14, duration: 1.4 }, 3.2)
      .from(".hero-verse-tr", { opacity: 0, duration: 1.2 }, 3.7)
      .from(".home-tagline, #explore-btn", { opacity: 0, y: 16, stagger: 0.25, duration: 1.2 }, 3.9);

    // gentle, endless life: the lantern sways, the flame flickers, the light breathes
    gsap.to(".lantern", { rotation: 1.6, svgOrigin: "200 52", duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2.8 });
    gsap.to(".lamp-flame", { scaleY: 1.12, scaleX: 0.92, transformOrigin: "50% 100%", duration: 0.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to(".lamp-glow", { opacity: 0.75, scale: 1.05, transformOrigin: "50% 50%", duration: 3.5, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 4.4 });
    gsap.to(".arch-stars > g:first-child", { rotation: 360, transformOrigin: "50% 50%", duration: 60, repeat: -1, ease: "none", delay: 3 });
  }

  // ---------- rising motes of light ----------
  function motes() {
    if (reduce || !window.gsap) return;
    const box = document.getElementById("motes");
    for (let i = 0; i < 28; i++) {
      const m = document.createElement("span");
      box.appendChild(m);
      const size = 2 + Math.random() * 4;
      gsap.set(m, { width: size, height: size, left: `${Math.random() * 100}%`, opacity: 0 });
      const rise = () =>
        gsap.fromTo(m, { y: 0, x: 0, opacity: 0 }, {
          y: -(innerHeight + 40), x: (Math.random() - 0.5) * 120, duration: 14 + Math.random() * 16, ease: "none",
          keyframes: { opacity: [0, 0.9, 0.7, 0] },
          onComplete: () => { gsap.set(m, { left: `${Math.random() * 100}%` }); rise(); },
        });
      gsap.delayedCall(Math.random() * 14, rise);
    }
  }

  // ---------- stories ----------
  let list = [];
  try {
    list = await (await fetch("data/surahs.json")).json();
  } catch (e) {
    grid.innerHTML = `<p class="loading">${I18N.t("load_error")}</p>`;
  }

  function render() {
    texts();
    if (window.gsap) gsap.killTweensOf(grid.querySelectorAll(".rays"));
    grid.innerHTML = "";
    for (const s of list) {
      const a = document.createElement("a");
      a.className = "surah-card" + (s.ready ? "" : " soon");
      if (s.ready) a.href = `surah.html?s=${s.n}`;
      const blurb = s.ready ? (I18N.lang === "ar" ? s.blurb_ar : s.blurb_en) : I18N.t("coming_soon");
      const rev = s.revelation === "madinah" ? I18N.t("medinan") : s.revelation ? I18N.t("meccan") : "";
      const num = (n) => (I18N.lang === "ar" ? String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) : n);
      a.innerHTML = `
        <div class="name-ar">${s.name_ar}</div>
        <div><strong>${s.name_en}</strong> · ${s.meaning_en}</div>
        <div class="meta">${num(s.ayat)} ${I18N.t("ayat")}${s.chapters ? ` · ${num(s.chapters)} ${I18N.t("chapters")}` : ""}${rev ? ` · ${rev}` : ""}</div>
        <p>${blurb}</p>
        ${s.ready ? `<span class="btn gold">${I18N.t("start_reading")}</span>` : ""}
        <svg class="card-anim" viewBox="0 0 100 100"><g class="rays" stroke="#e8c26e" stroke-width="2" opacity=".7">
          ${Array.from({ length: 12 }, (_, i) => `<line x1="50" y1="50" x2="${50 + 45 * Math.cos((i * Math.PI) / 6)}" y2="${50 + 45 * Math.sin((i * Math.PI) / 6)}"/>`).join("")}
        </g><circle cx="50" cy="50" r="16" fill="#e8c26e"/></svg>`;
      grid.appendChild(a);
    }
    if (window.gsap && !reduce) {
      gsap.to(".surah-card:not(.soon) .rays", { rotation: 360, transformOrigin: "50% 50%", duration: 40, repeat: -1, ease: "none" });
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { gsap.to(e.target, { opacity: e.target.classList.contains("soon") ? 0.45 : 1, y: 0, duration: 1, ease: "power2.out" }); io.unobserve(e.target); }
      }), { threshold: 0.2 });
      grid.querySelectorAll(".surah-card").forEach((c) => { gsap.set(c, { opacity: 0, y: 30 }); io.observe(c); });
    }
  }

  render();
  hero();
  motes();
  // nothing needs to move while the tab is in the background
  document.addEventListener("visibilitychange", () => window.gsap && (document.hidden ? gsap.globalTimeline.pause() : gsap.globalTimeline.resume()));
  document.addEventListener("langchange", render);
})();
