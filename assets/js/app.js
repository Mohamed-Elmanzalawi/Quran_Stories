// Surah story page: loads data/<NN>/quran.json + story.json and renders chapters,
// ayah cards (animation, text, translation, tafsir, simple meaning) and wires the player.
(async function () {
  const app = document.getElementById("app");
  const params = new URLSearchParams(location.search);
  const surahNum = parseInt(params.get("s") || "24", 10);
  const dir = `data/${String(surahNum).padStart(2, "0")}`;
  const v = window.QS_VERSION ? `?v=${window.QS_VERSION}` : "";

  const arDigits = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const paras = (arr) => (Array.isArray(arr) ? arr : [arr]).filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join("");

  let quran, story, timings = {};
  try {
    [quran, story] = await Promise.all([fetch(`${dir}/quran.json${v}`).then((r) => r.json()), fetch(`${dir}/story.json${v}`).then((r) => r.json())]);
    // word timings of the recitation (optional: without them the animations simply loop)
    timings = await fetch(`${dir}/timings.json${v}`).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  } catch (e) {
    I18N.apply();
    app.innerHTML = `<p class="loading">${esc(I18N.t("load_error"))}</p>`;
    return;
  }

  if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  // Animations are built only when they come on screen, paused when they leave, and at most
  // MAX_LIVE are kept alive at once (the oldest off-screen ones are torn down), so memory and
  // CPU stay flat however far the reader scrolls. A torn-down scene is rebuilt when seen again.
  const MAX_LIVE = 8;
  const mounted = new Map(); // element -> {tl, svg, seen}
  const visible = new Set();
  let animObserver, chapterObserver, heroObserver, hero;

  function unmount(el) {
    const m = mounted.get(el);
    if (!m) return;
    if (ANIMS.following(m)) ANIMS.unfollow(false);
    m.tl && m.tl.kill();
    (m.idle || []).forEach((t) => t.kill());
    m.svg && m.svg.remove();
    mounted.delete(el);
  }
  function trim() {
    if (mounted.size <= MAX_LIVE) return;
    const idle = [...mounted.entries()].filter(([el]) => !visible.has(el)).sort((a, b) => a[1].seen - b[1].seen);
    while (mounted.size > MAX_LIVE && idle.length) unmount(idle.shift()[0]);
  }

  // Scroll so el sits just under the sticky bars. Cards that have not slid in yet are finished
  // first, so their entrance offset does not leave the top of the scene under the bars.
  const barsH = () => (document.querySelector(".topbar")?.offsetHeight || 0) + (document.getElementById("chapter-nav")?.offsetHeight || 0);
  // the ayah the reader is at: the first card still showing below the sticky bars
  const currentCard = () => [...app.querySelectorAll(".ayah")].find((el) => el.getBoundingClientRect().bottom > barsH() + 16);
  // Chapters are folded: only the first is open at first, the reader opens the others.
  // Anything that leads to an ayah (go to, links, the player) opens its chapter.
  const openChapters = new Set();
  function setChapterOpen(ch, open) {
    if (!ch || ch.classList.contains("collapsed") === !open) return;
    open ? openChapters.add(ch.id) : openChapters.delete(ch.id);
    ch.classList.toggle("collapsed", !open);
    const btn = ch.querySelector(".chapter-toggle");
    btn.setAttribute("aria-expanded", open);
    btn.querySelector(".t").textContent = I18N.t(open ? "hide_ayat" : "show_ayat");
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  function jumpTo(el, smooth = !ANIMS.reduce) {
    if (!el) return;
    const ch = el.closest(".chapter");
    if (ch && ch !== el) setChapterOpen(ch, true);
    if (window.gsap) [el, el.querySelector(".chapter-head")].forEach((t) => t && gsap.getTweensOf(t).forEach((tw) => tw.progress(1)));
    scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - barsH() - 8), behavior: smooth ? "smooth" : "auto" });
  }

  const chapterOf = (n) => story.chapters.find((c) => n >= c.from && n <= c.to);
  // the ayah's words (pause marks such as ۖ are not words), numbered like the word timings
  const isWord = (t) => /[\u0621-\u064A\u0671]/.test(t);
  const wordsOf = (a) => a.text.split(/\s+/).filter(isWord);
  function ayahTextHtml(a) {
    let k = 0;
    return a.text.split(/\s+/).map((t) => (isWord(t) ? `<span class="w" data-w="${++k}">${esc(t)}</span>` : esc(t))).join(" ");
  }
  const ayahLabel = (n) =>
    I18N.lang === "ar" ? `${quran.name_ar} · الآية ${arDigits(n)}` : `${quran.name_en} · Ayah ${n}`;

  function ayahCard(a) {
    const st = story.ayat[a.n] || {};
    const en = I18N.lang === "en";
    const caption = I18N.pick(st, "caption");
    const simple = I18N.pick(st, "simple");
    return `
    <article class="ayah" id="a${a.n}" data-n="${a.n}">
      <div class="ayah-anim${ANIMS.A[st.anim]?.tall ? " tall" : ""}" data-anim="${esc(st.anim || "fallback")}" data-opts='${esc(JSON.stringify(st.opts || {}))}'>
        <button class="btn replay" data-act="replay">↻ ${esc(I18N.t("replay_anim"))}</button>
      </div>
      ${caption ? `<div class="ayah-caption">${esc(caption)}</div>` : ""}
      <div class="ayah-body">
        <p class="ayah-text" translate="no">${ayahTextHtml(a)} <span class="ayah-num">﴿${arDigits(a.n)}﴾</span></p>
        ${en ? `<p class="ayah-translation">${esc(a.translation_en)}</p>` : ""}
        ${simple ? `<div class="simple-block"><div class="label">${esc(I18N.t("simple"))}</div><p>${esc(simple)}</p></div>` : ""}
        <details class="block tafsir"><summary>${esc(I18N.t("tafsir"))}</summary><div class="content">${esc(a.tafsir_muyassar)}</div></details>
        ${en ? "" : `<details class="block"><summary>${esc(I18N.t("translation"))}</summary><div class="content"><p class="ayah-translation">${esc(a.translation_en)}</p></div></details>`}
        <div class="ayah-tools">
          <button class="btn gold" data-act="play">▶ <span>${esc(I18N.t("play_ayah"))}</span></button>
          <button class="btn" data-act="copy">🔗 <span>${esc(I18N.t("copy_link"))}</span></button>
        </div>
      </div>
    </article>`;
  }

  function chapterBlock(c, i) {
    const ayat = quran.ayat.filter((a) => a.n >= c.from && a.n <= c.to);
    const range = I18N.lang === "ar" ? `الآيات ${arDigits(c.from)}–${arDigits(c.to)}` : `Ayat ${c.from}–${c.to}`;
    const num = I18N.lang === "ar" ? `الفصل ${arDigits(i + 1)}` : `CHAPTER ${i + 1}`;
    const open = openChapters.has(c.id);
    const count = I18N.lang === "ar" ? arDigits(ayat.length) : ayat.length;
    return `
    <section class="chapter${open ? "" : " collapsed"}" id="${c.id}" data-from="${c.from}" data-to="${c.to}">
      <div class="chapter-head">
        <div class="chapter-scene" data-scene="${esc(c.scene)}"></div>
        <div class="chapter-text">
          <div class="chapter-num">${num}</div>
          <h2 class="chapter-title">${esc(I18N.pick(c, "title"))}</h2>
          <div class="chapter-range">${range}</div>
          <div class="chapter-intro">${paras(I18N.pick(c, "intro"))}</div>
          <div class="chapter-actions"><button class="btn gold" data-act="play-chapter" data-from="${c.from}" data-to="${c.to}">▶ ${esc(I18N.t("play_chapter"))}</button></div>
          <div class="chapter-ayat">
            <span class="label">${esc(I18N.t("goto_ayah"))}</span>
            ${ayat.map((a) => `<a class="jump" href="#a${a.n}">${I18N.lang === "ar" ? arDigits(a.n) : a.n}</a>`).join("")}
          </div>
        </div>
        <button class="chapter-toggle" data-act="toggle-chapter" aria-expanded="${open}" aria-controls="body-${c.id}">
          <span class="t">${esc(I18N.t(open ? "hide_ayat" : "show_ayat"))}</span> <span class="n">(${count})</span> <span class="arrow" aria-hidden="true">⌄</span>
        </button>
      </div>
      <div class="chapter-body" id="body-${c.id}">${ayat.map(ayahCard).join("")}</div>
    </section>`;
  }

  function render() {
    // tear down previous animations (also stops endless hero loops from piling up)
    [...mounted.keys()].forEach(unmount);
    visible.clear();
    if (hero) { hero.tl && hero.tl.kill(); hero.loops.forEach((l) => l.kill()); }
    animObserver && animObserver.disconnect();
    chapterObserver && chapterObserver.disconnect();
    heroObserver && heroObserver.disconnect();
    if (window.ScrollTrigger) ScrollTrigger.getAll().forEach((t) => t.kill());

    const name = I18N.lang === "ar" ? quran.name_ar : `${quran.name_en} · ${quran.name_en_meaning}`;
    const rev = quran.revelation === "madinah" ? I18N.t("medinan") : I18N.t("meccan");
    const count = I18N.lang === "ar" ? arDigits(quran.verses_count) : quran.verses_count;
    document.title = `${I18N.lang === "ar" ? "سورة " + quran.name_ar : "Surah " + quran.name_en} | ${I18N.t("site_title")}`;

    app.innerHTML = `
      <section class="surah-hero">
        <div class="hero-scene" style="position:absolute;inset:0"></div>
        <div class="hero-text">
          <div class="surah-name" translate="no">${esc(quran.name_ar)}</div>
          <div class="scroll-cue">⌄</div>
        </div>
      </section>
      <section class="surah-about">
        <div class="surah-sub">${esc(I18N.lang === "ar" ? "" : name)} ${I18N.lang === "ar" ? "" : "·"} ${rev} · ${count} ${esc(I18N.t("ayat"))}</div>
        <div class="surah-intro">${paras(I18N.pick(story, "intro"))}</div>
        ${story.memorize ? `<div class="memorize-cta"><a class="btn gold" href="memorize.html?s=${surahNum}">🌱 ${esc(I18N.t("memorize"))}</a></div>` : ""}</section>
      <nav class="chapter-nav" id="chapter-nav">
        ${story.chapters.map((c) => `<a href="#${c.id}" data-id="${c.id}">${esc(I18N.pick(c, "short") || I18N.pick(c, "title"))}</a>`).join("")}
      </nav>
      <main class="surah">
        <div class="goto-cta"><button class="btn" data-act="open-goto">☰ ${esc(I18N.t("goto_cta"))}</button></div>
        ${surahNum !== 9 && surahNum !== 1 ? `<div class="basmala" translate="no">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>` : ""}
        ${story.chapters.map(chapterBlock).join("")}
      </main>
      <footer class="site">
        <div class="note">${esc(I18N.t("review_note"))}</div>
        <div>${esc(I18N.t("credits"))}</div>
        <div class="designer">${esc(I18N.t("designed_by"))}</div>
      </footer>`;
    I18N.apply();

    // hero scene
    const heroEl = app.querySelector(".hero-scene");
    hero = SCENES.mount(heroEl, story.hero || "hero", false);
    hero.svg.classList.add("hero-svg");
    hero.tl && hero.tl.play();
    // the hero's slow endless rotation only runs while the hero is visible
    heroObserver = new IntersectionObserver(([e]) => hero.loops.forEach((l) => (e.isIntersecting && !ANIMS.reduce ? l.play() : l.pause())));
    heroObserver.observe(heroEl);
    if (window.gsap && !ANIMS.reduce) {
      gsap.from(".surah-name", { opacity: 0, scale: 0.85, duration: 1.6, ease: "power2.out" });
      gsap.from(".scroll-cue", { opacity: 0, y: 20, duration: 1, stagger: 0.2, delay: 0.6 });
    }

    // lazily mount + play animations only while on screen
    animObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target;
          if (e.isIntersecting) {
            visible.add(el);
            if (!mounted.has(el)) {
              const replay = el.querySelector(".replay");
              const n = +el.closest(".ayah")?.dataset.n;
              const m = el.dataset.scene
                ? SCENES.mount(el, el.dataset.scene)
                : ANIMS.mount(el, { name: el.dataset.anim, opts: JSON.parse(el.dataset.opts || "{}"), n, words: wordsOf(quran.ayat[n - 1]) });
              if (replay) el.appendChild(replay);
              m.svg.classList.add(el.dataset.scene ? "scene" : "anim");
              m.n = n;
              mounted.set(el, m);
              if (n && PLAYER.isPlaying(n)) followRecitation(n);
            }
            const m = mounted.get(el);
            m.seen = performance.now();
            m.tl && !ANIMS.reduce && !ANIMS.following(m) && m.tl.play();
            (m.idle || []).forEach((t) => t.play());
          } else {
            visible.delete(el);
            const m = mounted.get(el);
            if (m) { m.tl && m.tl.pause(); (m.idle || []).forEach((t) => t.pause()); m.seen = performance.now(); }
          }
        }
        trim();
      },
      { threshold: 0.3 }
    );
    app.querySelectorAll(".ayah-anim, .chapter-scene").forEach((el) => animObserver.observe(el));

    // gentle entrance for cards
    if (window.ScrollTrigger && !ANIMS.reduce) {
      app.querySelectorAll(".ayah, .chapter-head").forEach((el) =>
        gsap.from(el, { opacity: 0, y: 40, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
    }

    // active chapter in the nav
    const nav = document.getElementById("chapter-nav");
    nav.addEventListener("click", (e) => {
      const a = e.target.closest("a[href^='#']");
      if (!a) return;
      e.preventDefault();
      jumpTo(document.querySelector(a.getAttribute("href")));
      history.replaceState(null, "", a.getAttribute("href"));
    });
    chapterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          nav.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.dataset.id === e.target.id));
          const active = nav.querySelector("a.active");
          if (active) nav.scrollTo({ left: active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2, behavior: ANIMS.reduce ? "auto" : "smooth" });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    app.querySelectorAll(".chapter").forEach((c) => chapterObserver.observe(c));

    if (PLAYER.current) highlight(PLAYER.current);
    renderGoto();
  }

  // "Go to" panel: every chapter, and under it the numbers of its ayat
  const gotoDlg = document.getElementById("goto");
  function renderGoto() {
    const num = (n) => (I18N.lang === "ar" ? arDigits(n) : n);
    document.getElementById("goto-body").innerHTML = story.chapters
      .map((c, i) => `
      <section class="goto-ch">
        <a class="goto-ch-link" href="#${c.id}"><span class="goto-ch-num">${num(i + 1)}</span><span>${esc(I18N.pick(c, "title"))}</span></a>
        <div class="goto-ayat">${Array.from({ length: c.to - c.from + 1 }, (_, k) => c.from + k)
          .map((n) => `<a href="#a${n}" data-n="${n}">${num(n)}</a>`).join("")}</div>
      </section>`)
      .join("");
  }
  function openGoto() {
    // mark the ayah the reader is at
    const here = currentCard();
    gotoDlg.querySelectorAll(".goto-ayat a").forEach((a) => a.classList.toggle("here", !!here && a.dataset.n === here.dataset.n));
    gotoDlg.showModal ? gotoDlg.showModal() : gotoDlg.setAttribute("open", "");
    // bring the reader's ayah into view inside the panel (scrolling only the panel, not the page)
    const body = document.getElementById("goto-body"), mark = body.querySelector(".here");
    body.scrollTop = mark ? mark.offsetTop - body.offsetTop - body.clientHeight / 2 : 0;
  }
  const closeGoto = () => (gotoDlg.close ? gotoDlg.close() : gotoDlg.removeAttribute("open"));
  document.getElementById("goto-btn").onclick = openGoto;
  document.getElementById("goto-close").onclick = closeGoto;
  gotoDlg.addEventListener("click", (e) => {
    if (e.target === gotoDlg) return closeGoto(); // tap outside the panel
    const a = e.target.closest("a[href^='#']");
    if (!a) return;
    e.preventDefault();
    closeGoto();
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      jumpTo(target);
      history.replaceState(null, "", a.getAttribute("href"));
    }
  });

  // back to top, shown once the reader is past the opening
  const toTop = document.getElementById("to-top");
  toTop.onclick = () => scrollTo({ top: 0, behavior: ANIMS.reduce ? "auto" : "smooth" });
  addEventListener("scroll", () => toTop.classList.toggle("show", scrollY > innerHeight * 1.2), { passive: true });

  function highlight(n) {
    app.querySelectorAll(".ayah.playing").forEach((el) => el.classList.remove("playing"));
    if (!n) return;
    const card = document.getElementById(`a${n}`);
    if (!card) return;
    setChapterOpen(card.closest(".chapter"), true);
    card.classList.add("playing");
    const r = card.getBoundingClientRect();
    if (r.top < 60 || r.top > innerHeight * 0.5) jumpTo(card);
    followRecitation(n);
  }

  // While an ayah is recited, its animation follows the reciter clause by clause and the
  // word being recited is lit in the ayah text.
  let litWord = null;
  function followRecitation(n) {
    const card = n && document.getElementById(`a${n}`);
    const m = card && mounted.get(card.querySelector(".ayah-anim"));
    if (m && !ANIMS.following(m)) ANIMS.follow(m, PLAYER.audio, timings[n]);
    if (!n) { ANIMS.unfollow(true); lightWord(0); }
  }
  function lightWord(w) {
    const el = w && document.querySelector(`#a${PLAYER.current} .w[data-w="${w}"]`);
    if (el === litWord) return;
    litWord && litWord.classList.remove("now");
    litWord = el || null;
    litWord && litWord.classList.add("now");
  }
  if (window.gsap) gsap.ticker.add(() => {
    if (PLAYER.current && !PLAYER.audio.paused) lightWord(ANIMS.wordAt(PLAYER.audio, timings[PLAYER.current]));
  });

  function syncPlayButtons(playing, current) {
    // recitation finished: the scene goes back to looping on its own
    if (!playing && PLAYER.audio.ended) { ANIMS.unfollow(true); lightWord(0); }
    app.querySelectorAll('[data-act="play"]').forEach((b) => {
      const n = +b.closest(".ayah").dataset.n;
      const on = playing && n === current;
      b.firstChild.textContent = on ? "⏸ " : "▶ ";
      b.querySelector("span").textContent = I18N.t(on ? "pause" : "play_ayah");
    });
  }

  // clicks (delegated)
  app.addEventListener("click", (e) => {
    const jump = e.target.closest("a.jump");
    if (jump) {
      e.preventDefault();
      jumpTo(document.querySelector(jump.getAttribute("href")));
      history.replaceState(null, "", jump.getAttribute("href"));
      return;
    }
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const card = btn.closest(".ayah");
    const n = card ? +card.dataset.n : 0;
    switch (btn.dataset.act) {
      case "play":
        if (PLAYER.current === n) PLAYER.toggle();
        else PLAYER.play(n);
        break;
      case "play-chapter":
        setChapterOpen(btn.closest(".chapter"), true);
        PLAYER.play(+btn.dataset.from, +btn.dataset.to);
        break;
      case "toggle-chapter": {
        const ch = btn.closest(".chapter");
        const open = ch.classList.contains("collapsed");
        setChapterOpen(ch, open);
        // folding a chapter you were reading inside: come back to its header
        if (!open && ch.getBoundingClientRect().top < 0) jumpTo(ch, false);
        break;
      }
      case "open-goto":
        openGoto();
        break;
      case "replay": {
        const m = mounted.get(btn.closest(".ayah-anim"));
        if (m && ANIMS.following(m)) ANIMS.unfollow(false);
        m && m.tl && m.tl.restart();
        break;
      }
      case "copy": {
        const url = `${location.origin}${location.pathname}?s=${surahNum}#a${n}`;
        navigator.clipboard && navigator.clipboard.writeText(url);
        const span = btn.querySelector("span");
        span.textContent = I18N.t("copied");
        setTimeout(() => (span.textContent = I18N.t("copy_link")), 1600);
        break;
      }
    }
  });

  PLAYER.init({
    surah: surahNum,
    count: quran.verses_count,
    titleFor: ayahLabel,
    onAyah: highlight,
    onState: syncPlayButtons,
  });

  document.getElementById("lang-btn").onclick = () => I18N.toggle();
  document.getElementById("play-surah-btn").onclick = () => PLAYER.play(1, quran.verses_count);

  document.addEventListener("langchange", () => {
    // keep the reader at the same ayah after re-rendering
    const visible = currentCard();
    render();
    if (PLAYER.current) document.getElementById("pl-title").textContent = ayahLabel(PLAYER.current);
    syncPlayButtons(PLAYER.isPlaying(PLAYER.current), PLAYER.current);
    if (visible) jumpTo(document.getElementById(visible.id), false);
  });

  openChapters.add(story.chapters[0].id);
  I18N.apply();
  render();
  if (/^#[\w-]+$/.test(location.hash)) {
    // jump again once the fonts are in, as they change the height of everything above
    const go = () => jumpTo(document.querySelector(location.hash), false);
    setTimeout(go, 300);
    document.fonts && document.fonts.ready.then(() => setTimeout(go, 400));
  }
})();
