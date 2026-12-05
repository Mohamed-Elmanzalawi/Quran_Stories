// "Memorize with me": a listen-and-repeat page for young children, ayah by ayah, then the ayat
// linked together (the kuttab chain): listen to ayah 1 a few times, say it; ayah 2, say it;
// then 1 and 2 together, say them; then ayah 3… until the whole surah. The child does not need
// to read: each ayah's scene plays with the recitation as a picture to remember it by.
// Progress and settings stay on the device (localStorage).
(async function () {
  const app = document.getElementById("app");
  const params = new URLSearchParams(location.search);
  const surahNum = parseInt(params.get("s") || "112", 10);
  const dir = `data/${String(surahNum).padStart(2, "0")}`;
  const v = window.QS_VERSION ? `?v=${window.QS_VERSION}` : "";
  const TEST = params.has("test"); // faster audio and pauses, for automated checks
  const pad = (n) => String(n).padStart(3, "0");
  const arDigits = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  const num = (n) => (I18N.lang === "ar" ? arDigits(n) : String(n));
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // turn: "app" = the page pauses for the child after each listening;
  // "file" = the recording already leaves a silence for the learner after each ayah;
  // "children" = children repeat after the sheikh inside the recording.
  const RECITERS = {
    basit: { folder: "Abdul_Basit_Murattal_64kbps", timings: "timings.json", turn: "app" },
    husary: { folder: "Husary_Muallim_128kbps", timings: "timings-12.json", turn: "file" },
    minshawi: { folder: "Minshawy_Teacher_128kbps", timings: null, turn: "children" },
  };

  let quran, story;
  try {
    [quran, story] = await Promise.all([fetch(`${dir}/quran.json${v}`).then((r) => r.json()), fetch(`${dir}/story.json${v}`).then((r) => r.json())]);
  } catch (e) {
    I18N.apply();
    app.innerHTML = `<p class="loading">${esc(I18N.t("load_error"))}</p>`;
    return;
  }
  const N = quran.verses_count;
  document.getElementById("story-link").href = `surah.html?s=${surahNum}`;

  // ---------- saved settings and progress ----------
  const load = (k, d) => { try { return { ...d, ...JSON.parse(localStorage.getItem(k) || "{}") }; } catch (e) { return d; } };
  const save = (k, o) => { try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) { /* works for this visit */ } };
  const SET_KEY = "qs-hifz-settings", PROG_KEY = `qs-hifz-${surahNum}`;
  const settings = load(SET_KEY, { repeats: 3, pause: "short", reciter: "basit" });
  if (!RECITERS[settings.reciter]) settings.reciter = "basit";
  const progress = load(PROG_KEY, { stage: 1, learned: 0 });
  progress.stage = Math.min(Math.max(1, progress.stage | 0), N);
  progress.learned = Math.min(Math.max(0, progress.learned | 0), N);

  // word timings of each reciter, loaded when first needed
  const timingCache = {};
  async function timingsFor(key) {
    const file = RECITERS[key].timings;
    if (!file) return {};
    if (!timingCache[file]) timingCache[file] = fetch(`${dir}/${file}${v}`).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
    return timingCache[file];
  }

  // ---------- the plan: a list of steps, grouped in stages (one stage per new ayah) ----------
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  function buildPlan() {
    const R = settings.repeats, chainR = Math.ceil(R / 2), withTurn = RECITERS[settings.reciter].turn === "app";
    const steps = [];
    for (let k = 1; k <= N; k++) {
      for (let r = 0; r < R; r++) {
        steps.push({ stage: k, type: "play", ayat: [k], rep: r + 1, of: R });
        if (withTurn) steps.push({ stage: k, type: "turn", ayat: [k] });
      }
      if (k > 1) for (let r = 0; r < chainR; r++) {
        steps.push({ stage: k, type: "play", ayat: range(1, k), rep: r + 1, of: chainR, chain: true });
        if (withTurn) steps.push({ stage: k, type: "turn", ayat: range(1, k), chain: true });
      }
    }
    return steps;
  }
  let plan = buildPlan();
  const firstStepOf = (stage) => Math.max(0, plan.findIndex((s) => s.stage === stage));

  // ---------- page ----------
  const isWord = (t) => /[ء-يٱ]/.test(t);
  const wordsOf = (a) => a.text.split(/\s+/).filter(isWord);
  function ayahLine(n) {
    let k = 0;
    const html = quran.ayat[n - 1].text.split(/\s+/).map((t) => (isWord(t) ? `<span class="w" data-w="${++k}">${esc(t)}</span>` : esc(t))).join(" ");
    return `<p class="hifz-line" data-n="${n}" translate="no">${html} <span class="ayah-num">﴿${arDigits(n)}﴾</span></p>`;
  }
  // a small tree that grows one leaf for each ayah learned (no stars, no rays)
  function treeSvg(big) {
    const spots = [[50, 25], [29, 40], [70, 40], [24, 56], [76, 56], [40, 30], [60, 30], [50, 44], [36, 66], [64, 66]];
    const leaves = range(1, N).map((i) => {
      const [x, y] = spots[(i - 1) % spots.length];
      const r = ((i * 47) % 70) - 35;
      return `<ellipse class="leaf" data-i="${i}" cx="${x}" cy="${y}" rx="9.5" ry="5.6" transform="rotate(${r} ${x} ${y})"/>`;
    }).join("");
    return `<svg class="tree${big ? " big" : ""}" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M47 96 Q49 72 46 58 Q40 46 30 42 M48 66 Q56 50 68 42 M47 58 Q50 40 50 28 M46 72 Q36 64 26 56 M49 72 Q60 64 74 56" fill="none" stroke="#a87a4a" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M40 96 Q48 90 56 96 Z" fill="#a87a4a"/>
      <ellipse cx="50" cy="96" rx="26" ry="3.5" fill="#3b5a3a"/>
      ${leaves}
    </svg>`;
  }

  function render() {
    const name = I18N.lang === "ar" ? `سورة ${quran.name_ar}` : `Surah ${quran.name_en}`;
    document.title = `${I18N.t("memorize")} · ${name} | ${I18N.t("site_title")}`;
    const opt = (group, val, label) =>
      `<button class="btn" data-set="${group}" data-val="${val}" aria-pressed="${String(settings[group]) === String(val)}">${esc(label)}</button>`;
    app.innerHTML = `
      <main class="hifz">
        <header class="hifz-head">
          <div class="hifz-name" translate="no">${esc(quran.name_ar)}</div>
          <div class="hifz-title">🌱 ${esc(I18N.t("memorize"))}${I18N.lang === "ar" ? "" : ` · ${esc(name)}`}</div>
        </header>
        <div class="hifz-progress">
          ${treeSvg(false)}
          <ol class="stones">${range(1, N).map((n) => `<li><button data-stage="${n}" aria-label="${esc(I18N.t("ayah"))} ${n}">${num(n)}</button></li>`).join("")}</ol>
        </div>
        <section class="stage">
          <div class="hifz-scene ayah-anim tall"></div>
          <div class="cue" id="cue" aria-live="polite"><span class="cue-icon"></span><span class="cue-text"></span><span class="cue-bar"><i></i></span></div>
        </section>
        <div class="hifz-text" id="hifz-text"></div>
        <div class="hifz-controls">
          <button class="btn icon round" data-act="prev" data-i18n-label="prev_ayah">${I18N.lang === "ar" ? "⏭" : "⏮"}</button>
          <button class="btn gold round big" data-act="toggle" id="big-btn">▶</button>
          <button class="btn icon round" data-act="next" data-i18n-label="next_ayah">${I18N.lang === "ar" ? "⏮" : "⏭"}</button>
        </div>
        <div class="hifz-start" id="start-label"></div>
        <div class="finish" id="finish" hidden>
          ${treeSvg(true)}
          <h2>${esc(I18N.t("well_done"))} ${esc(name)}</h2>
          <p>${esc(I18N.t("well_done_sub"))}</p>
          <button class="btn gold" data-act="restart">↻ ${esc(I18N.t("restart"))}</button>
        </div>
        <details class="block hifz-settings">
          <summary>${esc(I18N.t("settings"))}</summary>
          <div class="content">
            <p class="tip">${esc(I18N.t("parent_tip"))}</p>
            <div class="row"><span>${esc(I18N.t("repeats"))}</span>${[1, 3, 5].map((r) => opt("repeats", r, num(r))).join("")}</div>
            <div class="row"><span>${esc(I18N.t("pause_len"))}</span>${opt("pause", "short", I18N.t("short"))}${opt("pause", "long", I18N.t("long"))}</div>
            <div class="row"><span>${esc(I18N.t("reciter_label"))}</span>${opt("reciter", "basit", I18N.t("r_basit"))}${opt("reciter", "husary", I18N.t("r_husary"))}${opt("reciter", "minshawi", I18N.t("r_minshawi"))}</div>
            <p class="tip" id="reciter-tip">${esc(I18N.t(`tip_${settings.reciter}`))}</p>
            <button class="btn" data-act="restart">↻ ${esc(I18N.t("restart"))}</button>
          </div>
        </details>
      </main>`;
    I18N.apply();
    sceneN = 0;
    lines = 0;
    showStep(plan[cur] || plan[0], true);
    paintProgress();
    paintButton();
    if (finished) showFinish();
  }

  // ---------- scene and text ----------
  let sceneN = 0, scene = null, lines = 0;
  function showScene(n) {
    if (n === sceneN) return scene;
    const el = app.querySelector(".hifz-scene");
    if (scene) { ANIMS.unfollow(false); scene.tl && scene.tl.kill(); (scene.idle || []).forEach((t) => t.kill()); }
    const st = story.ayat[n] || {};
    el.classList.toggle("tall", !!ANIMS.A[st.anim]?.tall);
    scene = ANIMS.mount(el, { name: st.anim || "fallback", opts: st.opts || {}, n, words: wordsOf(quran.ayat[n - 1]) });
    sceneN = n;
    // before the child presses play, the scene simply plays on its own
    if (!running && scene.tl && !ANIMS.reduce) scene.tl.play();
    return scene;
  }
  function showText(ayat) {
    const key = ayat.join(",");
    if (lines === key) return;
    lines = key;
    document.getElementById("hifz-text").innerHTML = ayat.map(ayahLine).join("");
  }
  let litWord = null;
  function lightWord(n, w) {
    const el = n && w ? document.querySelector(`.hifz-line[data-n="${n}"] .w[data-w="${w}"]`) : null;
    if (el === litWord) return;
    litWord && litWord.classList.remove("now");
    litWord = el;
    litWord && litWord.classList.add("now");
  }
  function markLine(n) {
    document.querySelectorAll(".hifz-line").forEach((l) => l.classList.toggle("on", +l.dataset.n === n));
  }
  function cue(kind, text, frac) {
    const c = document.getElementById("cue");
    if (!c) return;
    c.className = `cue ${kind || ""}`;
    c.querySelector(".cue-icon").textContent = kind === "turn" ? "💬" : kind === "children" ? "👂" : kind === "listen" || kind === "idle" ? "🎧" : "";
    c.querySelector(".cue-text").textContent = text || "";
    c.querySelector(".cue-bar i").style.width = `${Math.round((frac || 0) * 100)}%`;
  }
  const ayatLabel = (ayat) =>
    ayat.length > 1
      ? I18N.t("ayat_together").replace("{a}", num(ayat[0])).replace("{b}", num(ayat[ayat.length - 1]))
      : `${I18N.t("ayah")} ${num(ayat[0])}`;
  function listenText(step) {
    const t = RECITERS[settings.reciter].turn === "children" ? I18N.t("with_children") : I18N.t("listen");
    return `${t} · ${ayatLabel(step.ayat)}${step.of > 1 ? ` (${num(step.rep)}/${num(step.of)})` : ""}`;
  }
  function showStep(step, still) {
    if (!step) return;
    showText(step.ayat);
    showScene(step.ayat[0]);
    markLine(step.ayat[0]);
    if (still) cue("idle", I18N.t("press_play"));
    app.querySelectorAll(".stones button").forEach((b) => {
      const n = +b.dataset.stage;
      b.classList.toggle("current", n === step.stage);
      b.classList.toggle("learned", n <= progress.learned);
    });
    const label = document.getElementById("start-label");
    if (label) label.textContent = running ? "" : cur > 0 || progress.learned ? I18N.t("resume") : I18N.t("start");
  }
  function paintProgress() {
    app.querySelectorAll(".leaf").forEach((l) => l.classList.toggle("on", +l.dataset.i <= progress.learned));
    app.querySelectorAll(".stones button").forEach((b) => b.classList.toggle("learned", +b.dataset.stage <= progress.learned));
  }
  function paintButton() {
    const b = document.getElementById("big-btn");
    if (!b) return;
    b.textContent = running && !paused ? "⏸" : "▶";
    b.setAttribute("aria-label", I18N.t(running && !paused ? "pause" : "start"));
  }

  // ---------- audio ----------
  const audio = new Audio();
  audio.preload = "auto";
  const preload = new Audio();
  preload.preload = "auto";
  const durs = {}; // measured length of each ayah file (seconds), for the child's turn
  const url = (n) => `https://everyayah.com/data/${RECITERS[settings.reciter].folder}/${pad(surahNum)}${pad(n)}.mp3`;

  // ---------- the engine ----------
  let cur = firstStepOf(progress.stage), running = false, paused = false, finished = false, run = 0, timings = {};
  let wake = null;
  async function keepAwake(on) {
    try {
      if (on && !wake && "wakeLock" in navigator && document.visibilityState === "visible") wake = await navigator.wakeLock.request("screen");
      if (!on && wake) { wake.release(); wake = null; }
    } catch (e) { wake = null; }
  }
  document.addEventListener("visibilitychange", () => { if (running && !paused) keepAwake(true); });

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  async function untilResumed(id) { while (paused && id === run) await sleep(120); }

  // word-start fractions of ayah n in the file now loaded (ms timings need the file's length)
  function fractions(n) {
    const t = timings[n];
    if (!t) return null;
    if (!timings.ms) return t;
    return audio.duration ? t.map((ms) => ms / 1000 / audio.duration) : null;
  }

  function playAyah(n, id, step) {
    return new Promise((resolve) => {
      const rec = RECITERS[settings.reciter];
      let done = false;
      const finish = () => { if (!done) { done = true; cancelAnimationFrame(raf); audio.onended = audio.onloadedmetadata = audio.onerror = null; resolve(); } };
      const sc = showScene(n);
      if (sc && sc.tl) sc.tl.timeScale(1);
      markLine(n);
      cue(rec.turn === "children" ? "children" : "listen", listenText(step));
      audio.src = url(n);
      audio.playbackRate = TEST ? 4 : 1;
      audio.onloadedmetadata = () => {
        durs[n] = audio.duration;
        const fr = fractions(n);
        if (scene && fr) ANIMS.follow(scene, audio, fr);
        // no word timings (the recording with children): the scene plays along at its own pace
        else if (scene && scene.tl && !ANIMS.reduce) scene.tl.restart();
      };
      audio.onended = () => finish();
      audio.onerror = () => { cue("error", I18N.t("audio_error")); paused = true; paintButton(); finish(); };
      audio.play().catch(() => { paused = true; paintButton(); });
      let raf = 0;
      const tick = () => {
        if (id !== run) { audio.pause(); return finish(); }
        const fr = fractions(n);
        lightWord(n, fr ? ANIMS.wordAt(audio, fr) : 0);
        // al-Husary's teaching files leave a silence for the learner after the ayah
        const end = timings.ms && timings[`${n}_end`];
        if (rec.turn === "file" && end && audio.duration && audio.currentTime * 1000 > end + 120) {
          const f = (audio.currentTime * 1000 - end) / (audio.duration * 1000 - end);
          cue("turn", I18N.t("your_turn"), f);
          lightWord(0);
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
  }

  // the child's turn: the scenes of the ayat to say are shown one after another as reminders
  async function turn(step, id) {
    const mult = settings.pause === "long" ? 1.7 : 1.25;
    const parts = step.ayat.map((n) => Math.max(2.5, (durs[n] || 4) * mult) * 1000 / (TEST ? 4 : 1));
    const total = parts.reduce((a, b) => a + b, 0);
    let spent = 0;
    lightWord(0);
    for (let i = 0; i < step.ayat.length; i++) {
      const n = step.ayat[i];
      ANIMS.unfollow(false);
      const sc = showScene(n);
      if (sc && sc.tl) {
        sc.tl.timeScale(Math.max(1, (sc.tl.duration() - 1.6) / (parts[i] / 1000)));
        sc.tl.restart();
      }
      markLine(n);
      let t = 0, last = performance.now();
      while (t < parts[i]) {
        await sleep(50);
        if (id !== run) return;
        const now = performance.now();
        if (!paused) t += now - last;
        last = now;
        cue("turn", I18N.t("your_turn"), (spent + Math.min(t, parts[i])) / total);
        await untilResumed(id);
        last = performance.now();
      }
      spent += parts[i];
    }
  }

  async function go() {
    const id = ++run;
    running = true; paused = false; finished = false;
    document.getElementById("finish").hidden = true;
    paintButton();
    keepAwake(true);
    timings = await timingsFor(settings.reciter);
    while (cur < plan.length && id === run) {
      const step = plan[cur];
      progress.stage = step.stage;
      save(PROG_KEY, progress);
      showStep(step);
      if (step.type === "play") {
        for (let i = 0; i < step.ayat.length && id === run; i++) {
          const n = step.ayat[i];
          // fetch the next file of a chain while this one plays
          if (i + 1 < step.ayat.length) preload.src = url(step.ayat[i + 1]);
          await playAyah(n, id, step);
          await untilResumed(id);
          // al-Husary with a long pause: wait a little more after the built-in silence
          if (id === run && RECITERS[settings.reciter].turn === "file" && settings.pause === "long") await turn({ ayat: [n] }, id);
        }
      } else await turn(step, id);
      if (id !== run) return;
      await untilResumed(id);
      if (id !== run) return;
      // a stage ends when its last step is done: that ayah is learned
      const next = plan[cur + 1];
      if (!next || next.stage !== step.stage) {
        progress.learned = Math.max(progress.learned, step.stage);
        paintProgress();
      }
      cur++;
    }
    if (id !== run) return;
    running = false;
    finished = true;
    progress.stage = 1;
    save(PROG_KEY, progress);
    cur = 0;
    keepAwake(false);
    showFinish();
  }

  function showFinish() {
    ANIMS.unfollow(true);
    if (scene && scene.tl) scene.tl.timeScale(1);
    cue("idle", I18N.t("press_play"));
    lightWord(0);
    paintButton();
    const f = document.getElementById("finish");
    f.hidden = false;
    paintProgress();
    f.scrollIntoView({ behavior: ANIMS.reduce ? "auto" : "smooth", block: "center" });
  }

  function stop() {
    run++;
    audio.pause();
    preload.removeAttribute("src");
    ANIMS.unfollow(true);
    running = false; paused = false;
    keepAwake(false);
    lightWord(0);
    paintButton();
  }
  function jumpStage(stage) {
    const wasRunning = running && !paused;
    stop();
    finished = false;
    document.getElementById("finish").hidden = true;
    stage = Math.min(Math.max(1, stage), N);
    cur = firstStepOf(stage);
    progress.stage = stage;
    save(PROG_KEY, progress);
    showStep(plan[cur], true);
    if (wasRunning) go();
  }

  app.addEventListener("click", (e) => {
    const stone = e.target.closest("[data-stage]");
    if (stone) return jumpStage(+stone.dataset.stage);
    const set = e.target.closest("[data-set]");
    if (set) {
      const g = set.dataset.set;
      settings[g] = g === "repeats" ? +set.dataset.val : set.dataset.val;
      save(SET_KEY, settings);
      app.querySelectorAll(`[data-set="${g}"]`).forEach((b) => b.setAttribute("aria-pressed", b === set));
      if (g === "reciter") document.getElementById("reciter-tip").textContent = I18N.t(`tip_${settings.reciter}`);
      // a new plan, starting again at the same ayah
      const stage = plan[cur] ? plan[cur].stage : 1;
      plan = buildPlan();
      jumpStage(stage);
      return;
    }
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const stage = plan[cur] ? plan[cur].stage : 1;
    switch (btn.dataset.act) {
      case "toggle":
        if (!running) { if (finished) jumpStage(1); go(); }
        else {
          paused = !paused;
          if (paused) { audio.pause(); keepAwake(false); }
          else { if (audio.src && !audio.ended && audio.currentTime) audio.play().catch(() => {}); keepAwake(true); }
          paintButton();
        }
        break;
      case "prev": jumpStage(stage - 1); break;
      case "next": jumpStage(stage + 1); break;
      case "restart":
        progress.learned = 0;
        jumpStage(1);
        paintProgress();
        window.scrollTo({ top: 0, behavior: ANIMS.reduce ? "auto" : "smooth" });
        break;
    }
  });

  document.getElementById("lang-btn").onclick = () => I18N.toggle();
  document.addEventListener("langchange", () => {
    const wasPlaying = running && !paused;
    stop();
    render();
    if (wasPlaying) go();
  });

  // for automated checks
  window.HIFZ = { get plan() { return plan; }, get cur() { return cur; }, get progress() { return progress; }, get running() { return running; }, get finished() { return finished; }, audio, settings };

  I18N.apply();
  render();
})();
