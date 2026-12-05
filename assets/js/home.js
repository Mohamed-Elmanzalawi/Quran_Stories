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
      .from(".arch-finials > *", { opacity: 0, y: -8, stagger: 0.2, duration: 1 }, 1.8)
      .from(".lantern", { opacity: 0, y: -30, duration: 1.6 }, 1.2)
      .from(".lamp-glow", { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 2.4 }, 2)
      .from(".home-title", { opacity: 0, y: 20, duration: 1.4 }, 2.4)
      .from(".hero-copy .ornament", { opacity: 0, scaleX: 0, duration: 1 }, 2.9)
      .from(".hero-verse", { opacity: 0, y: 14, duration: 1.4 }, 3.2)
      .from(".hero-verse-tr", { opacity: 0, duration: 1.2 }, 3.7)
      .from(".home-tagline, #explore-btn, #latest", { opacity: 0, y: 16, stagger: 0.25, duration: 1.2 }, 3.9);

    // gentle, endless life: the lantern sways, the flame flickers, the light breathes
    gsap.to(".lantern", { rotation: 1.6, svgOrigin: "200 52", duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 2.8 });
    gsap.to(".lamp-flame", { scaleY: 1.12, scaleX: 0.92, transformOrigin: "50% 100%", duration: 0.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to(".lamp-glow", { opacity: 0.75, scale: 1.05, transformOrigin: "50% 50%", duration: 3.5, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 4.4 });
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
    list = await (await fetch(`data/surahs.json${window.QS_VERSION ? `?v=${window.QS_VERSION}` : ""}`)).json();
  } catch (e) {
    grid.innerHTML = `<p class="loading">${I18N.t("load_error")}</p>`;
  }

  function render() {
    texts();
    if (window.gsap) gsap.killTweensOf(grid.querySelectorAll(".card-flame"));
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
        <svg class="card-anim" viewBox="0 0 100 100" aria-hidden="true">
          <line x1="50" y1="0" x2="50" y2="22" stroke="#e8c26e" stroke-width="2"/>
          <path d="M40 22 H60 L65 30 H35 Z" fill="#e8c26e"/>
          <path d="M37 30 Q28 52 40 74 H60 Q72 52 63 30 Z" fill="#ffe9a8" fill-opacity=".85" stroke="#e8c26e" stroke-width="2"/>
          <path class="card-flame" d="M50 66 Q43 56 50 42 Q57 56 50 66 Z" fill="#fff"/>
          <path d="M38 74 H62 L56 84 H44 Z" fill="#e8c26e"/>
        </svg>`;
      grid.appendChild(a);
    }
    if (window.gsap && !reduce) {
      gsap.to(".surah-card:not(.soon) .card-flame", { scaleY: 1.15, scaleX: 0.9, transformOrigin: "50% 100%", duration: 0.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { gsap.to(e.target, { opacity: e.target.classList.contains("soon") ? 0.45 : 1, y: 0, duration: 1, ease: "power2.out" }); io.unobserve(e.target); }
      }), { threshold: 0.2 });
      grid.querySelectorAll(".surah-card").forEach((c) => { gsap.set(c, { opacity: 0, y: 30 }); io.observe(c); });
    }
  }

  // ---------- what's new ----------
  // data/news.json lists the site's updates, newest first. Items added since the reader's last
  // look are marked "New" (on a first visit: those from the last two weeks), and the bell in the
  // top bar shows a dot until the reader has seen the list.
  const SEEN_KEY = "qs-news-seen";
  const NEWS_SHOWN = 3;
  let news = [], unseen = new Set(), newsOpen = false;
  try {
    news = await (await fetch(`data/news.json${window.QS_VERSION ? `?v=${window.QS_VERSION}` : ""}`)).json();
  } catch (e) { news = []; }
  {
    let seen = null;
    try { seen = localStorage.getItem(SEEN_KEY); } catch (e) { /* no storage: treat as a first visit */ }
    const at = seen ? news.findIndex((n) => n.id === seen) : -1;
    const recent = (n) => Date.now() - new Date(n.date).getTime() < 14 * 864e5;
    news.forEach((n, i) => { if (at >= 0 ? i < at : recent(n)) unseen.add(n.id); });
  }
  function markSeen() {
    if (!news.length) return;
    try { localStorage.setItem(SEEN_KEY, news[0].id); } catch (e) { /* this visit only */ }
    document.querySelector("#news-btn .dot").hidden = true;
  }
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function dateText(d) {
    try {
      return new Intl.DateTimeFormat(I18N.lang === "ar" ? "ar-EG" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${d}T12:00:00`));
    } catch (e) { return d; }
  }
  function renderNews() {
    const box = document.getElementById("news-list");
    const section = document.getElementById("news");
    section.hidden = !news.length;
    document.getElementById("news-btn").hidden = !news.length;
    if (!news.length) return;
    const shown = newsOpen ? news : news.slice(0, NEWS_SHOWN);
    box.innerHTML = shown.map((n) => `
      <article class="news-item kind-${esc(n.kind)}">
        <div class="news-meta">
          <span class="kind">${esc(I18N.t(`kind_${n.kind}`))}</span>
          ${unseen.has(n.id) ? `<span class="badge">${esc(I18N.t("new_badge"))}</span>` : ""}
          <time datetime="${esc(n.date)}">${esc(dateText(n.date))}</time>
        </div>
        <h3>${esc(I18N.pick(n, "title"))}</h3>
        <p>${esc(I18N.pick(n, "text"))}</p>
        ${(n.links || []).length ? `<div class="news-links">${n.links.map((l) => `<a class="btn" href="${esc(l.href)}">${esc(I18N.pick(l, "label"))} ${I18N.lang === "ar" ? "←" : "→"}</a>`).join("")}</div>` : ""}
      </article>`).join("");
    const more = document.getElementById("news-more");
    more.hidden = news.length <= NEWS_SHOWN;
    more.textContent = I18N.t(newsOpen ? "news_less" : "news_more");
    document.querySelector("#news-btn .dot").hidden = !unseen.size || seenNow;
    // under the hero: the newest update in one line
    const latest = document.getElementById("latest");
    latest.hidden = false;
    latest.innerHTML = `<span class="tag">${esc(I18N.t("news_latest"))}</span> ${esc(I18N.pick(news[0], "title"))}`;
  }
  let seenNow = false;
  document.getElementById("news-more").onclick = () => { newsOpen = !newsOpen; renderNews(); };
  // the list counts as seen once it has been on screen for a moment
  const newsIO = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) setTimeout(() => { seenNow = true; markSeen(); newsIO.disconnect(); }, 1500);
  }, { threshold: 0.3 });
  newsIO.observe(document.getElementById("news-list"));

  render();
  renderNews();
  hero();
  motes();
  // nothing needs to move while the tab is in the background
  document.addEventListener("visibilitychange", () => window.gsap && (document.hidden ? gsap.globalTimeline.pause() : gsap.globalTimeline.resume()));
  document.addEventListener("langchange", () => { render(); renderNews(); });
})();
