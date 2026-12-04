// Per-ayah animation core: shared helpers (window.AK), the registry of animations
// (ANIMS.A, filled by assets/js/anims/c1.js … c8.js) and the engine.
//
// Every animation tells its ayah clause by clause. AK.beats() shows the clause being
// told at the top of the scene (the exact Quran words in Arabic, or their meaning in
// English) and marks its place on the timeline. While the recitation plays, the engine
// moves the timeline so each clause's visuals appear as Abdul Basit recites it
// (word timings from data/NN/timings.json). Otherwise the animation loops at its own pace.
//
// Rule: no people are ever drawn: only light, nature, buildings, objects and symbols.
(function () {
  const { C } = D;
  const A = {};
  const L = (ar, en) => ({ ar, en });
  const isAr = () => !!(window.I18N && I18N.lang === "ar");
  const pickL = (w) => (typeof w === "string" ? w : isAr() ? w.ar : w.en);
  const digits = (n) => (isAr() ? String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) : String(n));
  // the top-level child of the svg that contains n (placed groups sit two levels deep)
  const top = (n, s) => { while (n && n.parentNode !== s) n = n.parentNode; return n; };
  // the fixed layer above the scene: the svg itself (the scene is drawn into a "world" group the camera moves)
  const hud = (s) => s.ownerSVGElement || s;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- motion plugins (free since GSAP 3.13); every use has a fallback ----------
  const PL = { bounce: false, wiggle: false, path: false, morph: false };
  if (window.gsap) {
    const list = [window.CustomEase, window.CustomBounce, window.CustomWiggle, window.MotionPathPlugin, window.MorphSVGPlugin].filter(Boolean);
    if (list.length) gsap.registerPlugin(...list);
    try {
      if (window.CustomEase && window.CustomWiggle) {
        CustomWiggle.create("qs.wiggle", { wiggles: 6, type: "easeOut" });
        CustomWiggle.create("qs.shake", { wiggles: 9, type: "uniform" });
        PL.wiggle = true;
      }
      if (window.CustomEase && window.CustomBounce) { CustomBounce.create("qs.land", { strength: 0.5, squash: 1.4 }); PL.bounce = true; }
    } catch (e) { /* plain eases are used instead */ }
    PL.path = !!window.MotionPathPlugin;
    PL.morph = !!window.MorphSVGPlugin;
  }

  // ---------- labels ----------
  // A rounded label that fits its text (re-measured once web fonts load).
  // o: size, color, fill, stroke, max (max width), min (min width), font: "ui" | "quran" | "amiri"
  function pill(p, x, y, label, o = {}) {
    const grp = D.place(p, x, y), G = grp.inner;
    const size = o.size || 15, max = o.max || 560, min = o.min || 40, h = o.h || size + 14;
    const font = o.font === "quran" ? "Amiri Quran, Amiri, serif" : o.font === "amiri" ? "Amiri, serif" : undefined;
    const r = D.el("rect", {
      x: -min / 2, y: -h / 2, width: min, height: h, rx: h / 2,
      fill: o.fill || "rgba(7,11,31,.78)", stroke: o.stroke || "rgba(232,194,110,.45)", "stroke-width": 1.2,
      "data-fit": "pill", "data-size": size, "data-max": max, "data-min": min,
    }, G);
    const t = D.text(G, 0, size * 0.36 + (font && o.font === "quran" ? 2 : 0), pickL(label), size, o.color || C.cream,
      font ? { "font-family": font, "font-weight": o.font === "quran" ? 400 : 700 } : {});
    let tw = D.fitWidth(t);
    if (tw > max - 28) { t.setAttribute("font-size", (size * (max - 28)) / tw); tw = max - 28; }
    const bw = Math.max(min, tw + 28);
    r.setAttribute("x", -bw / 2); r.setAttribute("width", bw);
    grp.text = t; grp.box = r;
    return grp;
  }
  // a plain word on the scene (no box), e.g. a name under an object
  const tag = (p, x, y, label, size = 13, color = C.goldSoft) => D.text(p, x, y, pickL(label), size, color);

  // ---------- clause beats ----------
  // list: [[fromWord, toWord|0, english], …] — word numbers count the ayah's words from 1
  // (Quran.com word numbering). Arabic shows the exact words fromWord…toWord ("…" if the
  // clause is shortened); English shows the given meaning.
  // Returns B(i, pos?) which starts clause i at `pos` (default: end of the timeline) and
  // returns that time, so the clause's visuals can be placed right after it.
  function beats(s, tl, ctx, list, o = {}) {
    const words = (ctx && ctx.words) || [];
    const y = o.y ?? 26;
    const grp = D.g(hud(s), { class: "beats" });
    const items = list.map(([from, to, en], i) => {
      const next = list[i + 1] ? list[i + 1][0] : words.length + 1;
      const end = to || next - 1;
      let label = en;
      if (isAr() && words.length) label = words.slice(from - 1, end).join(" ") + (end < next - 1 ? " …" : "");
      const max = Math.min(580, (hud(s)._vw || 600) - 24);
      const node = pill(grp, 300, y, label, isAr() && words.length ? { size: 21, font: "quran", max, h: 38 } : { size: 15.5, max, h: 32 });
      node.setAttribute("opacity", 0);
      return { node, w: from, t: 0, read: Math.min(4.2, 1.5 + D.fitWidth(node.text) * 0.0075) };
    });
    // progress dots: which clause of how many
    const dots = D.g(grp);
    const n = items.length, gap = 11;
    items.forEach((_, i) => D.el("circle", { cx: 300 - ((n - 1) * gap) / 2 + i * gap, cy: y + (isAr() ? 26 : 23), r: 2.4, fill: "rgba(246,223,164,.28)" }, dots));
    if (n < 2) dots.setAttribute("opacity", 0);
    let last = -1;
    const B = (i, pos) => {
      let t = typeof pos === "number" ? pos : tl.duration();
      if (last >= 0) t = Math.max(t, items[last].t + items[last].read);
      tl.addLabel(`b${i}`, t);
      if (last >= 0) tl.to(items[last].node, { opacity: 0, y: -8, duration: 0.3 }, t);
      tl.fromTo(items[i].node, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45 }, t + (last >= 0 ? 0.2 : 0));
      tl.to(dots.children[i], { attr: { r: 3.4 }, fill: C.gold, duration: 0.3 }, t);
      items[i].t = t;
      last = i;
      return t;
    };
    B.items = items;
    if (ctx) ctx.beats = items;
    return B;
  }

  // the lesson / outcome line at the bottom of the scene
  function lesson(s, tl, label, pos, o = {}) {
    const p = pill(hud(s), 300, o.y ?? 276, label, { size: 14.5, color: o.color || C.goldSoft, max: Math.min(560, (hud(s)._vw || 600) - 30), stroke: o.stroke || "rgba(232,194,110,.6)", fill: o.fill || "rgba(30,20,10,.75)" });
    tl.from(p, { opacity: 0, y: 10, duration: 0.6 }, pos);
    return p;
  }

  // ---------- symbols ----------
  // ✓ (ok=true, teal) or ✕ (ok=false, red) in a small disc
  function mark(p, x, y, ok = false, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("circle", { r: 13, fill: ok ? "#123d3a" : "#3d1418", stroke: ok ? C.teal : C.red, "stroke-width": 2.5 }, G);
    D.el("path", { d: ok ? "M-6 0 L-1.5 5 L7 -5" : "M-5 -5 L5 5 M5 -5 L-5 5", fill: "none", stroke: ok ? C.teal : "#ff8a80", "stroke-width": 3.2, "stroke-linecap": "round", "stroke-linejoin": "round" }, G);
    return grp;
  }

  // a rubber stamp with a word, e.g. "Rejected" — animate with AK.stampIn
  function stamp(p, x, y, label, color = C.red, rot = -10, size = 18) {
    const grp = D.place(p, x, y, 1, rot), G = grp.inner;
    const t = D.text(G, 0, size * 0.36, pickL(label), size, color, { "letter-spacing": isAr() ? 0 : 1.5 });
    const w = Math.max(70, D.fitWidth(t) + 26), h = size + 18;
    D.el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 6, fill: "rgba(20,8,10,.55)", stroke: color, "stroke-width": 3 }, G);
    D.el("rect", { x: -w / 2 + 4, y: -h / 2 + 4, width: w - 8, height: h - 8, rx: 4, fill: "none", stroke: color, "stroke-width": 1 }, G);
    G.appendChild(t);
    return grp;
  }
  const stampIn = (tl, st, pos) =>
    tl.fromTo(st, { opacity: 0, scale: 2.2, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, pos);

  // count a number up inside a text node (Arabic digits in Arabic)
  function counter(tl, textNode, to, pos, dur = 1.6, from = 0, suffix = "") {
    const o = { v: from };
    textNode.textContent = digits(from) + suffix;
    tl.to(o, { v: to, duration: dur, ease: "none", onUpdate: () => (textNode.textContent = digits(Math.round(o.v)) + suffix) }, pos);
    return o;
  }

  function padlock(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    const shackle = D.el("path", { d: "M-10 -6 V-16 Q-10 -28 0 -28 Q10 -28 10 -16 V-6", fill: "none", stroke: "#9aa3c4", "stroke-width": 4.5 }, G);
    D.el("rect", { x: -16, y: -8, width: 32, height: 26, rx: 4, fill: "url(#goldBar)", stroke: "#8a6326", "stroke-width": 1.5 }, G);
    D.el("circle", { cx: 0, cy: 3, r: 3.5, fill: "#3a2512" }, G);
    D.el("rect", { x: -1.5, y: 4, width: 3, height: 8, fill: "#3a2512" }, G);
    grp.shackle = shackle;
    return grp;
  }

  // vertical light falling from above (a soft trapezoid), e.g. revelation, guidance
  function beam(p, x, yTop, yBot, wTop = 20, wBot = 120, o = 0.22, color = C.goldSoft) {
    const id = "bm" + Math.random().toString(36).slice(2, 8);
    const defs = D.el("defs", {}, p);
    defs.innerHTML = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity="${o * 1.6}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient>`;
    return D.el("path", { d: `M${x - wTop / 2} ${yTop} L${x + wTop / 2} ${yTop} L${x + wBot / 2} ${yBot} L${x - wBot / 2} ${yBot} Z`, fill: `url(#${id})` }, p);
  }

  // an arch (door / mihrab) glowing from within — used as "the end of the path", "safety", "the place of light"
  function litArch(p, x, y, w = 70, h = 110, glowO = 0.9) {
    const grp = D.place(p, x, y), G = grp.inner;
    const d = (pad) => `M${-w / 2 - pad} 0 V${-h + w / 2} Q${-w / 2 - pad} ${-h - pad} 0 ${-h - pad - 12} Q${w / 2 + pad} ${-h - pad} ${w / 2 + pad} ${-h + w / 2} V0 Z`;
    D.el("path", { d: d(10), fill: "#6b4f33" }, G);
    const inside = D.el("path", { d: d(0), fill: "#fff1c4", opacity: glowO }, G);
    const glow = D.glow(G, 0, -h * 0.45, h * 0.9, "Gold", 0.7);
    grp.inside = inside; grp.glow = glow;
    return grp;
  }

  // X-shaped Quran stand (rahl) with an open book on it
  function rahl(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-46 0 L30 -54 M46 0 L-30 -54", stroke: "#8a5a30", "stroke-width": 9, "stroke-linecap": "round" }, G);
    D.el("path", { d: "M-46 0 L30 -54 M46 0 L-30 -54", stroke: "#b07a44", "stroke-width": 3, "stroke-linecap": "round" }, G);
    const bk = D.book(G, 0, -44, 0.62);
    grp.book = bk;
    return grp;
  }

  function giftBox(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("rect", { x: -24, y: -30, width: 48, height: 30, rx: 3, fill: C.teal }, G);
    D.el("rect", { x: -4, y: -30, width: 8, height: 30, fill: C.goldSoft }, G);
    const lid = D.g(G);
    D.el("rect", { x: -28, y: -40, width: 56, height: 11, rx: 3, fill: "#4fb0a3" }, lid);
    D.el("rect", { x: -4, y: -40, width: 8, height: 11, fill: C.goldSoft }, lid);
    D.el("path", { d: "M0 -40 Q-16 -56 -14 -44 Z M0 -40 Q16 -56 14 -44 Z", fill: C.gold }, lid);
    grp.lid = lid;
    return grp;
  }

  function bowl(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-34 -16 H34 Q30 12 0 14 Q-30 12 -34 -16 Z", fill: "#8a5a30", stroke: "#5a3b22", "stroke-width": 2 }, G);
    D.el("ellipse", { cx: 0, cy: -16, rx: 34, ry: 6, fill: "#3a2512" }, G);
    return grp;
  }

  // a gold barrier/wall that blocks something (e.g. "pity must not stop Allah's law")
  function barrier(p, x, y, h = 90, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("rect", { x: -7, y: -h, width: 14, height: h, rx: 4, fill: "url(#goldBar)" }, G);
    for (let i = 0; i < 3; i++) D.el("rect", { x: -11, y: -h + 10 + i * (h / 3), width: 22, height: 4, rx: 2, fill: C.gold }, G);
    return grp;
  }

  // small burst of dust circles (something false crumbling away), returns its group
  function dust(p, x, y, color = "#8f86b0", n = 10) {
    const grp = D.g(p);
    for (let i = 0; i < n; i++) D.el("circle", { cx: x, cy: y, r: 2 + (i % 3), fill: color, opacity: 0 }, grp);
    return grp;
  }
  const dustOut = (tl, grp, pos, spread = 40) =>
    tl.fromTo(grp.children, { opacity: 0.9, x: 0, y: 0 }, {
      opacity: 0, duration: 1, ease: "power2.out", immediateRender: false,
      x: (i) => Math.cos(i * 2.4) * spread * (0.6 + (i % 3) * 0.25),
      y: (i) => Math.sin(i * 2.4) * spread * 0.7 + 18,
    }, pos);

  // a dark "words" bubble — an accusation, a rumor or an empty claim
  const darkBubble = (p, x, y, w, label, o = {}) =>
    D.bubble(p, x, y, w, label, { fill: o.fill || "#2c2440", stroke: o.stroke || "#7a6aa8", color: o.color || "#e7defa", size: o.size || 14, h: o.h || 34 });

  // empty witness slot: a dashed circle with "?" — fill it with mark(false) when nobody comes
  function witnessSlot(p, x, y, n, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("circle", { r: 22, fill: "rgba(255,255,255,.04)", stroke: C.goldSoft, "stroke-width": 2, "stroke-dasharray": "5 5" }, G);
    D.text(G, 0, 8, "?", 22, C.goldSoft);
    D.text(G, 0, 40, isAr() ? `شاهد ${digits(n)}` : `witness ${n}`, 11, "#cdbf9c");
    return grp;
  }

  // n short strokes in rows of `cols` (a countable amount, e.g. 100 or 80 lashes); animate D.kids-free: grp.children
  function tally(p, x, y, n, cols = 10, color = C.goldSoft, gap = 7) {
    const grp = D.g(p);
    const rows = Math.ceil(n / cols);
    for (let i = 0; i < n; i++) {
      const cx = x - ((cols - 1) * gap) / 2 + (i % cols) * gap, cy = y - ((rows - 1) * (gap + 4)) / 2 + Math.floor(i / cols) * (gap + 4);
      D.el("rect", { x: cx - 1.2, y: cy - 4.5, width: 2.4, height: 9, rx: 1.2, fill: color }, grp);
    }
    return grp;
  }

  const ground = (s, fill = "#121a3f", y = 250) => D.el("rect", { x: -20, y, width: 640, height: 80, fill }, s);
  const show = (tl, node, pos, d = 0.6) => tl.from(node, { opacity: 0, y: 10, duration: d }, pos);
  const pop = (tl, node, pos, d = 0.5) => tl.from(node, { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", duration: d, ease: "back.out(2)" }, pos);
  const dot = (p, x, y, r = 7, fill = C.goldSoft) => {
    const grp = D.place(p, x, y);
    D.glow(grp, 0, 0, r * 2.6, "Gold", 0.7);
    D.el("circle", { r, fill }, grp);
    return grp;
  };


  // ================= cartoon motion =================
  // Characters (lanterns, clouds, birds, the scale…) have no faces: they act only through
  // body language. Every action has anticipation, squash & stretch, overshoot and follow-through.

  // transform origin of a rig at a point of its body (fy: 0 = top, .5 = middle, 1 = bottom)
  function originOf(el, fy = 1, fx = 0.5) {
    try {
      const part = el.body || el;
      const b = part.getBBox();
      const sc = part === el ? 1 : el.sc || 1;
      const eb = el.getBBox();
      if (!eb.width && !eb.height) throw 0;
      return `${(b.x + b.width * fx) * sc - eb.x}px ${(b.y + b.height * fy) * sc - eb.y}px`;
    } catch (e) {
      return `${fx * 100}% ${fy * 100}%`;
    }
  }
  const sub = () => gsap.timeline();

  const ACT = {
    // appear with a springy squash
    popIn(el, o) {
      const org = originOf(el, o.fy ?? 1);
      return sub()
        .fromTo(el, { opacity: 0, scaleX: 0.3, scaleY: 0.3, transformOrigin: org }, { opacity: 1, scaleX: 1.18, scaleY: 0.84, duration: 0.2, ease: "power2.out" })
        .to(el, { scaleX: 0.93, scaleY: 1.1, duration: 0.12, ease: "sine.inOut" })
        .to(el, { scaleX: 1, scaleY: 1, duration: 0.35, ease: "elastic.out(1,.45)" });
    },
    popOut(el) {
      const org = originOf(el, 1);
      return sub()
        .to(el, { scaleX: 1.12, scaleY: 0.86, duration: 0.1, transformOrigin: org })
        .to(el, { scaleX: 0.2, scaleY: 1.3, opacity: 0, duration: 0.22, ease: "power2.in" });
    },
    // fall in from above and land with a squash
    dropIn(el, o) {
      const org = originOf(el, 1), h = o.h ?? 120;
      return sub()
        .fromTo(el, { opacity: 0, y: `-=${h}`, scaleY: 1.15, scaleX: 0.9, transformOrigin: org }, { opacity: 1, y: `+=${h}`, duration: 0.45, ease: "power2.in" })
        .to(el, { scaleY: 0.78, scaleX: 1.2, duration: 0.08 })
        .to(el, { scaleY: 1, scaleX: 1, duration: 0.45, ease: "elastic.out(1,.4)" });
    },
    // a jump on the spot (or forward with dx); n jumps
    hop(el, o) {
      const org = originOf(el, 1), h = o.h ?? 22, dx = o.dx ?? 0, n = o.n ?? 1;
      const t = sub();
      for (let i = 0; i < n; i++) {
        t.to(el, { scaleY: 0.8, scaleX: 1.15, duration: 0.1, transformOrigin: org, ease: "power1.out" })
          .to(el, { y: `-=${h}`, x: `+=${dx / n / 2}`, scaleY: 1.12, scaleX: 0.9, duration: 0.22, ease: "power2.out" })
          .to(el, { y: `+=${h}`, x: `+=${dx / n / 2}`, scaleY: 1.04, scaleX: 0.96, duration: 0.2, ease: "power2.in" })
          .to(el, { scaleY: 0.84, scaleX: 1.14, duration: 0.07 })
          .to(el, { scaleY: 1, scaleX: 1, duration: i === n - 1 ? 0.35 : 0.1, ease: i === n - 1 ? "elastic.out(1,.5)" : "power1.out" });
      }
      return t;
    },
    // small bouncy steps to travel dx (and dy)
    walk(el, o) { return ACT.hop(el, { h: o.h ?? 9, dx: o.dx ?? 80, n: o.steps ?? Math.max(2, Math.round(Math.abs(o.dx ?? 80) / 28)) }); },
    // fly or glide along an SVG path string (falls back to a straight move)
    glide(el, o) {
      const t = sub();
      if (PL.path && o.path) t.to(el, { motionPath: { path: o.path, autoRotate: !!o.rotate }, duration: o.dur ?? 1.6, ease: o.ease ?? "sine.inOut" });
      else t.to(el, { x: `+=${o.dx ?? 100}`, y: `+=${o.dy ?? 0}`, duration: o.dur ?? 1.6, ease: "sine.inOut" });
      return t;
    },
    // lean toward something (deg > 0 leans right), optionally come back after `hold` seconds
    lean(el, o) {
      const org = originOf(el, 1), deg = o.deg ?? 12;
      const t = sub().to(el, { rotation: deg, duration: 0.45, transformOrigin: org, ease: "back.out(2.5)" });
      if (o.hold != null) t.to(el, { rotation: 0, duration: 0.5, ease: "back.out(2)" }, `+=${o.hold}`);
      return t;
    },
    // "yes": bow forward twice
    nod(el, o) {
      const org = originOf(el, 1), n = o.n ?? 2;
      const t = sub();
      for (let i = 0; i < n; i++) t.to(el, { rotation: 9, scaleY: 0.94, duration: 0.14, transformOrigin: org }).to(el, { rotation: 0, scaleY: 1, duration: 0.18, ease: "back.out(3)" });
      return t;
    },
    // "no": quick side to side
    no(el) {
      const org = originOf(el, 1);
      return sub().to(el, { rotation: -11, duration: 0.1, transformOrigin: org }).to(el, { rotation: 11, duration: 0.16 }).to(el, { rotation: -7, duration: 0.14 }).to(el, { rotation: 0, duration: 0.25, ease: "back.out(3)" });
    },
    // sad / ashamed: bows, sinks a little, its light dims (a person hangs their head)
    droop(el, o) {
      const org = originOf(el, 1);
      if (el.kind === "person") {
        const dir = Math.sign(o.deg ?? 13) || 1;
        return sub().to(el, { rotation: 4 * dir, scaleY: 0.95, duration: 0.8, transformOrigin: org, ease: "power2.inOut" })
          .to(el.head, { rotation: 24 * dir, y: 6, transformOrigin: "50% 100%", duration: 0.8, ease: "power2.inOut" }, 0)
          .to([el.armL, el.armR], { rotation: 0, duration: 0.5 }, 0);
      }
      const t = sub().to(el, { rotation: o.deg ?? 13, scaleY: 0.9, y: "+=3", duration: 0.8, transformOrigin: org, ease: "power2.inOut" });
      if (el.flame) t.to(el.flame, { opacity: 0.45, duration: 0.8 }, 0);
      if (el.halo) t.to(el.halo, { opacity: 0.2, duration: 0.8 }, 0);
      return t;
    },
    // cheer up again after droop
    lift(el) {
      const org = originOf(el, 1);
      if (el.kind === "person")
        return sub().to(el, { rotation: 0, scaleY: 1, duration: 0.6, transformOrigin: org, ease: "back.out(2)" })
          .to(el.head, { rotation: 0, y: 0, duration: 0.6, ease: "back.out(2)" }, 0);
      const t = sub().to(el, { rotation: 0, scaleY: 1, y: "-=3", duration: 0.6, transformOrigin: org, ease: "back.out(2)" });
      if (el.flame) t.to(el.flame, { opacity: 1, duration: 0.6 }, 0);
      if (el.halo) t.to(el.halo, { opacity: 0.85, duration: 0.6 }, 0);
      return t;
    },
    // fear: shivers in place
    tremble(el, o) {
      const d = o.dur ?? 0.8;
      return PL.wiggle
        ? sub().to(el, { x: "+=3", duration: d, ease: "qs.shake" })
        : sub().to(el, { x: "+=2.5", duration: 0.05, repeat: Math.round(d / 0.05) | 1, yoyo: true });
    },
    // joy: a big jump and its light flares
    cheer(el, o) {
      const t = sub().add(ACT.hop(el, { h: o.h ?? 34, n: o.n ?? 1 }));
      if (el.halo) t.to(el.halo, { scale: 1.5, transformOrigin: "50% 50%", duration: 0.3, yoyo: true, repeat: 1 }, 0.1);
      if (el.armL) t.to(el.armL, { rotation: 150, transformOrigin: "50% 6%", duration: 0.25, yoyo: true, repeat: 1, ease: "back.out(2)" }, 0.05)
        .to(el.armR, { rotation: -150, transformOrigin: "50% 6%", duration: 0.25, yoyo: true, repeat: 1, ease: "back.out(2)" }, 0.05);
      return t;
    },
    // a person raises one arm (side 1 = right, -1 = left) to point: deg 90 is level; hold then drop if hold given
    point(el, o) {
      const side = o.side ?? 1, a = side > 0 ? el.armR : el.armL;
      const t = sub().to(a, { rotation: -side * (o.deg ?? 95), transformOrigin: "50% 6%", duration: 0.3, ease: "back.out(2.5)" });
      if (o.hold != null) t.to(a, { rotation: 0, duration: 0.4, ease: "power2.inOut" }, `+=${o.hold}`);
      return t;
    },
    // fear: a person draws both hands in to the chest and shrinks a little
    cover(el) {
      return sub().to(el.armL, { rotation: -50, transformOrigin: "50% 6%", duration: 0.2, ease: "back.out(2)" })
        .to(el.armR, { rotation: 50, transformOrigin: "50% 6%", duration: 0.2, ease: "back.out(2)" }, 0)
        .to(el.head, { y: 3, duration: 0.2 }, 0);
    },
    // recoil from a blow
    flinch(el, o) {
      const org = originOf(el, 1), dir = o.dir ?? -1;
      return sub().to(el, { rotation: 14 * dir, scaleX: 0.88, scaleY: 1.06, x: `+=${6 * dir}`, duration: 0.09, transformOrigin: org })
        .to(el, { rotation: 0, scaleX: 1, scaleY: 1, x: `-=${6 * dir}`, duration: 0.4, ease: "elastic.out(1,.45)" });
    },
    // breathe in before an action (anticipation), e.g. before throwing
    puffUp(el, o) {
      return sub().to(el, { scale: o.to ?? 1.18, transformOrigin: originOf(el, 0.5), duration: 0.35, ease: "power2.out" })
        .to(el, { scale: 0.92, duration: 0.08 }).to(el, { scale: 1, duration: 0.35, ease: "elastic.out(1,.5)" });
    },
    // a hanging lamp swinging and settling (pivot at its hook)
    swing(el, o) {
      const org = originOf(el, 0);
      return PL.wiggle
        ? sub().to(el, { rotation: o.deg ?? 10, duration: o.dur ?? 2.4, transformOrigin: org, ease: "qs.wiggle" })
        : sub().to(el, { rotation: o.deg ?? 8, duration: 0.5, transformOrigin: org, yoyo: true, repeat: 3, ease: "sine.inOut" });
    },
    // a stubborn object that wobbles but holds (e.g. a barrier hit by something)
    wobble(el, o) {
      const org = originOf(el, 1);
      return PL.wiggle
        ? sub().to(el, { rotation: o.deg ?? 6, duration: o.dur ?? 0.9, transformOrigin: org, ease: "qs.wiggle" })
        : sub().to(el, { rotation: o.deg ?? 5, duration: 0.08, transformOrigin: org, yoyo: true, repeat: 5 });
    },
  };
  // AK.act(tl, el, "hop", pos, {h: 30}) → adds the action at pos and returns its start time
  function act(tl, el, name, pos, o = {}) {
    const t = ACT[name](el, o);
    tl.add(t, pos);
    return t;
  }

  // ---------- idle life: gentle loops that run while the scene is on screen ----------
  function idle(s, tween) {
    const root = hud(s);
    if (!tween) return null;
    if (reduceMotion) { tween.kill(); return null; }
    (root._idle = root._idle || []).push(tween);
    return tween;
  }
  // give rigs their natural idle motion: flames flicker, lanterns and trees sway, wings flap, clouds breathe
  function alive(s, ...rigs) {
    rigs.flat().forEach((r, i) => {
      if (!r) return;
      const d = 0.3 + ((i * 0.37) % 1);
      // people breathe (a slow rise and fall), they do not sway like a hanging lamp
      if (r.kind === "person") return idle(s, gsap.to(r.body, { scaleY: 1.018, transformOrigin: "50% 100%", duration: 1.6 + d, repeat: -1, yoyo: true, ease: "sine.inOut", delay: d }));
      if (r.flame) idle(s, gsap.to(r.flame, { scaleY: 1.16, scaleX: 0.88, transformOrigin: "50% 100%", duration: 0.4 + d * 0.3, repeat: -1, yoyo: true, ease: "sine.inOut", delay: d }));
      if (r.body) idle(s, gsap.to(r.body, { rotation: 2.2, transformOrigin: "50% 0%", duration: 1.8 + d, repeat: -1, yoyo: true, ease: "sine.inOut", delay: d }));
      if (r.crown) idle(s, gsap.to(r.crown, { rotation: 1.8, transformOrigin: "50% 100%", duration: 2.2 + d, repeat: -1, yoyo: true, ease: "sine.inOut", delay: d }));
      if (r.wings) idle(s, gsap.to(r.wings, { scaleY: 0.35, transformOrigin: "50% 50%", duration: 0.22, repeat: -1, yoyo: true, ease: "sine.inOut", delay: d * 0.2 }));
      if (r.puffs) idle(s, gsap.to(r.puffs, { scale: 1.035, transformOrigin: "50% 60%", duration: 1.6 + d, repeat: -1, yoyo: true, ease: "sine.inOut", delay: d }));
      if (r.fronds) idle(s, gsap.to(r.fronds, { rotation: 2.5, transformOrigin: "0% 50%", duration: 2 + d, repeat: -1, yoyo: true, ease: "sine.inOut", delay: d }));
    });
  }

  // ---------- effects ----------
  // dust puff where something lands
  function puff(s, tl, x, y, pos, o = {}) {
    const grp = D.g(s);
    const n = o.n ?? 7, spread = o.spread ?? 26;
    for (let i = 0; i < n; i++) D.el("circle", { cx: x, cy: y, r: 3, fill: o.color || "#e6d6b8", opacity: 0 }, grp);
    tl.fromTo(grp.children, { opacity: 0.85, x: 0, y: 0, attr: { r: 3 } }, {
      opacity: 0, duration: 0.65, ease: "power2.out", immediateRender: false,
      x: (i) => Math.cos((i / (n - 1)) * Math.PI) * spread, y: (i) => -Math.sin((i / (n - 1)) * Math.PI) * spread * 0.4 - 3, attr: { r: 7 },
    }, pos);
    return grp;
  }
  // soft dots of light that rise and fade (never star shapes)
  function sparkle(s, tl, x, y, pos, o = {}) {
    const grp = D.g(s);
    const n = o.n ?? 7, r = o.r ?? 28;
    for (let i = 0; i < n; i++) D.el("circle", { cx: x + Math.cos(i * 2.4) * r * 0.5, cy: y + Math.sin(i * 2.4) * r * 0.3, r: 2 + (i % 3), fill: i % 2 ? "#fff6d6" : o.color || C.gold, opacity: 0 }, grp);
    tl.fromTo(grp.children, { opacity: 0, y: 0, scale: 0.3, transformOrigin: "50% 50%" }, {
      opacity: 1, y: (i) => -10 - (i % 4) * 6, scale: 1, duration: 0.35, stagger: 0.05, immediateRender: false, ease: "back.out(2)",
    }, pos).to(grp.children, { opacity: 0, y: "-=10", duration: 0.5, stagger: 0.05 }, ">");
    return grp;
  }
  // motion lines trailing behind something fast (dir: 1 = moving right, -1 = left)
  function speedLines(s, tl, x, y, pos, o = {}) {
    const grp = D.g(s, { stroke: o.color || "#fff6d6", "stroke-width": 2, "stroke-linecap": "round" });
    const dir = o.dir ?? 1, len = o.len ?? 26;
    [-8, 0, 8].forEach((dy, i) => D.el("line", { x1: x - dir * (10 + i * 4), y1: y + dy, x2: x - dir * (10 + len + i * 4), y2: y + dy, opacity: 0 }, grp));
    tl.fromTo(grp.children, { opacity: 0.8 }, { opacity: 0, x: -dir * 14, duration: 0.45, stagger: 0.04, immediateRender: false }, pos);
    return grp;
  }
  // a raindrop or hailstone landing: droplets fly out and a ripple spreads
  function splash(s, tl, x, y, pos, o = {}) {
    const grp = D.g(s);
    const col = o.color || "#bfe3f5";
    const rip = D.el("ellipse", { cx: x, cy: y, rx: 2, ry: 1, fill: "none", stroke: col, "stroke-width": 1.5, opacity: 0 }, grp);
    const drops = [-1, -0.4, 0.4, 1].map(() => D.el("circle", { cx: x, cy: y, r: 1.8, fill: col, opacity: 0 }, grp));
    tl.fromTo(rip, { opacity: 0.9, attr: { rx: 2, ry: 1 } }, { opacity: 0, attr: { rx: 14, ry: 4 }, duration: 0.5, immediateRender: false }, pos)
      .fromTo(drops, { opacity: 1, x: 0, y: 0 }, {
        keyframes: { y: [0, -9, 2] }, x: (i) => [-9, -4, 4, 9][i], opacity: 0, duration: 0.45, immediateRender: false, ease: "none",
      }, pos);
    return grp;
  }
  // wind: curvy streaks sweeping across (dir 1 = to the right)
  function wind(s, tl, y, pos, o = {}) {
    const grp = D.g(s, { fill: "none", stroke: o.color || "rgba(255,255,255,.7)", "stroke-width": 2, "stroke-linecap": "round" });
    const dir = o.dir ?? 1, x0 = o.x ?? (dir > 0 ? 40 : 560), n = o.n ?? 3;
    for (let i = 0; i < n; i++) {
      const yy = y + i * 18, xx = x0 + (i % 2) * 30 * dir;
      D.el("path", { d: `M${xx} ${yy} q ${30 * dir} -10 ${60 * dir} 0 t ${60 * dir} 0 q ${14 * dir} 4 ${8 * dir} 12`, opacity: 0 }, grp);
    }
    tl.fromTo(grp.children, { opacity: 0, x: 0 }, { opacity: 0.9, x: 50 * dir, duration: 0.5, stagger: 0.12, immediateRender: false, ease: "power1.in" }, pos)
      .to(grp.children, { opacity: 0, x: 120 * dir, duration: 0.5, stagger: 0.12, ease: "power1.out" }, ">-0.2");
    return grp;
  }
  // a white flash over the whole scene (lightning)
  function flash(s, tl, pos, o = {}) {
    const r = D.el("rect", { x: -40, y: -40, width: 680, height: 380, fill: o.color || "#fffbe6", opacity: 0 }, s);
    tl.to(r, { keyframes: { opacity: [0, o.max ?? 0.85, 0.1, o.max ?? 0.7, 0] }, duration: o.dur ?? 0.6, ease: "none" }, pos);
    return r;
  }

  // ---------- camera ----------
  // The scene lives in a "world" group; the camera pans and zooms it (the clause line stays fixed).
  const camT = (x, y, z) => `translate(300 150) scale(${z}) translate(${-x} ${-y})`;
  function camera(tl, s, o, pos, dur = 1.2) {
    const w = s.classList && s.classList.contains("world") ? s : null;
    if (!w) return;
    const z = o.zoom ?? 1;
    const x = Math.min(600 - 300 / z, Math.max(300 / z, o.x ?? 300));
    const y = Math.min(300 - 150 / z, Math.max(150 / z, o.y ?? 150));
    tl.to(w, { attr: { transform: camT(x, y, z) }, duration: dur, ease: o.ease || "power2.inOut" }, pos);
  }
  // shake the whole scene (an impact, a stamp, thunder)
  function shake(tl, s, pos, o = {}) {
    const w = s.parentNode && s.parentNode.classList && s.parentNode.classList.contains("cam-shake") ? s.parentNode : null;
    if (!w) return;
    const a = o.amp ?? 4;
    tl.to(w, { keyframes: { x: [0, -a, a, -a * 0.6, a * 0.4, 0], y: [0, a * 0.5, -a * 0.4, a * 0.3, 0, 0] }, duration: o.dur ?? 0.4, ease: "none" }, pos);
  }

  // ---------- storybook backdrops: sky + far and near land layers ----------
  function backdrop(s, kind = "night", o = {}) {
    const K = {
      night: { sky: "Night", far: "#1c2554", near: "#121a3f", stars: true },
      dawn: { sky: "Dawn", far: "#4a3560", near: "#2a2448" },
      dusk: { sky: "Dusk", far: "#3d2a4f", near: "#231a36" },
      day: { sky: "Day", far: "#6fa86d", near: "#4b8a52", clouds: true },
      desert: { sky: "Desert", far: "#d9a868", near: "#b98a52", dunes: true },
      storm: { sky: "Storm", far: "#2a3046", near: "#1a1f2e" },
    }[kind] || {};
    const sky = D.sky(s, K.sky || "Night");
    if (K.stars) D.stars(s, o.stars ?? 40, 170, o.seed ?? 7);
    const far = K.dunes ? D.dunes(s, (o.y ?? 236) - 12, K.far) : D.hills(s, (o.y ?? 236) - 8, K.far, 18);
    const near = K.dunes ? D.dunes(s, (o.y ?? 236) + 14, K.near) : D.hills(s, (o.y ?? 236) + 14, K.near, 10);
    if (K.clouds) {
      const c1 = D.cloud(s, 130, 70, 0.55), c2 = D.cloud(s, 470, 56, 0.45);
      idle(s, gsap.to(c1, { x: 26, duration: 9, repeat: -1, yoyo: true, ease: "sine.inOut" }));
      idle(s, gsap.to(c2, { x: -22, duration: 11, repeat: -1, yoyo: true, ease: "sine.inOut" }));
    }
    idle(s, gsap.to(far, { x: 6, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" }));
    return { sky, far, near };
  }

  window.AK = {
    C, L, isAr, pickL, digits, top, pill, tag, beats, lesson, mark, stamp, stampIn, counter, padlock, beam,
    litArch, rahl, giftBox, bowl, barrier, dust, dustOut, darkBubble, witnessSlot, tally, ground, show, pop, dot,
    hud, PL, originOf, act, idle, alive, puff, sparkle, speedLines, splash, wind, flash, camera, shake, backdrop,
  };

  A.fallback = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 50, 300, 35);
    const l = D.lantern(s, 300, 150, 1.3);
    tl.from(l, { opacity: 0, y: -20, duration: 1.2 });
  };

  // ---------------- engine ----------------
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const HOLD = 1.6; // seconds the finished scene stays before it loops

  // spec: { name, opts, words: [ayah words], n }
  function mount(container, spec) {
    container.innerHTML = "";
    const s = D.svg(container);
    if (!window.gsap) return { tl: null, svg: s, idle: [] };
    // svg > shake layer > world (camera). Clause line and lesson sit on the svg above them.
    const world = D.g(D.g(s, { class: "cam-shake" }), { class: "world", transform: camT(300, 150, 1) });
    // how much of the 600-wide scene is visible (a taller frame on phones shows about x 60…540)
    const box = container.getBoundingClientRect();
    s._vw = box.width && box.height ? Math.min(600, (300 * box.width) / box.height) : 600;
    const name = spec && A[spec.name] ? spec.name : "fallback";
    const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 2 });
    const ctx = { n: spec && spec.n, words: (spec && spec.words) || [], beats: null };
    try {
      A[name](world, tl, (spec && spec.opts) || {}, ctx);
    } catch (e) {
      console.error("animation failed:", name, e);
    }
    // the clause line always stays on top of anything drawn after it (clouds, darkness…)
    const bt = s.querySelector(":scope > .beats");
    if (bt) s.appendChild(bt);
    tl.to({}, { duration: HOLD });
    if (document.fonts) document.fonts.ready.then(() => D.refit(s));
    if (reduce) { tl.repeat(0); tl.progress(1); }
    return { tl, svg: s, beats: ctx.beats || [], idle: s._idle || [] };
  }

  // ---- following the recitation ----
  // m: a mounted animation; audio: the playing <audio>; fr: word-start fractions of the ayah.
  // Each tick, the clause being recited is found from the audio time; the timeline plays
  // that clause's part at normal speed (catching up faster if it is behind) and waits at
  // the next clause until the reciter reaches it.
  let followed = null;
  function follow(m, audio, fr) {
    unfollow(true); // the previous ayah's scene goes back to looping
    if (!m || !m.tl || !fr || !fr.length) return;
    followed = { m, audio, fr, beat: -2 };
    m.tl.pause();
    m.tl.time(0);
    gsap.ticker.add(tick);
  }
  function unfollow(resume = true) {
    if (!followed) return;
    gsap.ticker.remove(tick);
    const { m } = followed;
    followed = null;
    if (resume && m.tl && !reduce) m.tl.play();
  }
  const following = (m) => !!followed && followed.m === m;

  function tick(_, dtMs) {
    const f = followed;
    if (!f) return;
    const { m, audio, fr } = f, tl = m.tl;
    if (!audio.duration || isNaN(audio.duration)) return;
    const ct = audio.currentTime, dur = audio.duration, frac = ct / dur;
    const bs = m.beats;
    const end = tl.duration();
    let segStart = 0, segEnd = end, aStart = 0, i = -1;
    if (bs.length) {
      for (let k = 0; k < bs.length; k++) if ((fr[bs[k].w - 1] ?? 1) <= frac + 0.004) i = k;
      const lbl = (k) => tl.labels[`b${k}`] ?? 0;
      if (i < 0) { segEnd = lbl(0); }
      else {
        segStart = lbl(i);
        segEnd = i + 1 < bs.length ? lbl(i + 1) : end;
        aStart = (fr[bs[i].w - 1] || 0) * dur;
      }
    } else {
      // no clauses: stretch the whole scene over the recitation
      tl.time(Math.min(end, frac * end));
      return;
    }
    const goal = Math.min(segEnd, segStart + (ct - aStart));
    const cur = tl.time();
    if (reduce) { tl.time(segEnd - 0.001); return; } // still pictures, one per clause
    if (goal < cur - 0.25 || i < f.beat) tl.time(Math.max(segStart, goal)); // went back (repeat / seek)
    else if (cur < goal) {
      const behind = goal - cur;
      const speed = behind > 4 ? 6 : behind > 0.8 ? 2.5 : 1;
      tl.time(Math.min(goal, cur + (dtMs / 1000) * speed));
    }
    f.beat = i;
  }

  // which word of the ayah is being recited (1-based), for highlighting the text
  function wordAt(audio, fr) {
    if (!audio.duration || !fr) return 0;
    const frac = audio.currentTime / audio.duration;
    let w = 0;
    for (let k = 0; k < fr.length; k++) if (fr[k] <= frac + 0.004) w = k + 1;
    return w;
  }

  window.ANIMS = { A, mount, reduce, follow, unfollow, following, wordAt };
})();
