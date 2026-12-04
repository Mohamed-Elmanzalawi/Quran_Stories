// Surah Al-Ikhlas (112): Allah is One, the Eternal Refuge; He has no child and no parent, and none is like Him.
// Allah is never pictured by any shape or symbol: His names appear only as Quranic text in a frame,
// and the scenes show His creation, which needs Him and is not like Him.
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;
  // right-to-left reading in Arabic: what comes first sits on the right
  const mx = (x) => (K.isAr() ? 600 - x : x);

  // a framed line of Quranic text (a name of Allah), gold on deep blue
  function namePanel(p, x, y, str, w, size = 38) {
    const grp = D.place(p, x, y), G = grp.inner;
    const h = size + 34;
    D.glow(G, 0, 0, w * 0.62, "Gold", 0.35);
    D.el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 18, fill: "#1d1638", stroke: C.gold, "stroke-width": 2.6 }, G);
    D.el("rect", { x: -w / 2 + 6, y: -h / 2 + 6, width: w - 12, height: h - 12, rx: 13, fill: "none", stroke: C.goldSoft, "stroke-width": 1, opacity: 0.6 }, G);
    D.quran(G, 0, size * 0.32, str, size, "#ffe7a3");
    return grp;
  }

  // a card with small figures in it, and a ✕ for what Allah does not have
  function noCard(p, x, y, kinds) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("rect", { x: -54, y: -48, width: 108, height: 96, rx: 14, fill: "#2a2150", stroke: C.goldSoft, "stroke-width": 2.2 }, G);
    const n = kinds.length;
    kinds.forEach(([kind, color, sc], i) => D.person(G, (i - (n - 1) / 2) * 34, 38, sc, { kind, color }));
    grp.cross = K.mark(G, 42, -38, false, 1.05);
    return grp;
  }

  function mountain(p, x, y, w = 170, h = 120) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("path", { d: `M${-w / 2} 0 L${-w * 0.08} ${-h} L${w * 0.1} ${-h * 0.82} L${w / 2} 0 Z`, fill: "#8c7aa8", stroke: D.OUT, "stroke-width": 2, "stroke-linejoin": "round" }, G);
    D.el("path", { d: `M${w * 0.02} ${-h * 0.9} L${w * 0.1} ${-h * 0.82} L${w / 2} 0 L${w * 0.2} 0 Z`, fill: "#6c5c8a", opacity: 0.8 }, G);
    D.el("path", { d: `M${-w * 0.08} ${-h} L${-w * 0.2} ${-h * 0.72} L${-w * 0.1} ${-h * 0.78} L${-w * 0.02} ${-h * 0.68} L${w * 0.04} ${-h * 0.86} Z`, fill: "#f4f0ff", stroke: D.OUT, "stroke-width": 1.4, "stroke-linejoin": "round" }, G);
    return grp;
  }

  function sea(p, x, y, w = 150) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("rect", { x: -w / 2, y: -18, width: w, height: 22, rx: 8, fill: "#2f7fb8", stroke: D.OUT, "stroke-width": 1.6 }, G);
    const waves = D.g(G);
    for (let i = 0; i < 3; i++) {
      let d = `M${-w / 2 + 8} ${-10 + i * 6}`;
      for (let k = 0; k < 6; k++) d += ` q${w / 24} -5 ${w / 12} 0 t${w / 12} 0`;
      D.el("path", { d, fill: "none", stroke: "#bfe6ff", "stroke-width": 1.8, "stroke-linecap": "round", opacity: 0.9 - i * 0.2 }, waves);
    }
    grp.waves = waves;
    return grp;
  }

  // 112:1 — Say: He is Allah, the One
  A.ikhlasOne = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 236, seed: 11 });
    const B = K.beats(s, tl, ctx, [
      [1, 1, "Say:"],
      [2, 4, "He is Allah, the One"],
    ]);
    const light = K.beam(s, 300, 62, 236, 60, 240, 0.3);
    const stand = K.rahl(s, 300, 238, 0.8);
    const sayP = K.pill(s, 300, 118, L("قُل: أعلِنها للناس واضحة", "Say it clearly, for everyone to hear"), { size: 15, color: C.goldSoft });
    const panel = namePanel(s, 300, 112, "ٱللَّهُ أَحَدٌ", 240, 40);
    const one = K.pill(s, 300, 170, L("واحدٌ لا شريك له", "One, with no partner"), { size: 15, color: "#fff6dc" });
    const man = D.person(s, mx(150), 236, 0.9, { kind: "man", color: "#d9ccae" });
    const woman = D.person(s, mx(450), 236, 0.9, { kind: "woman", color: "#4f6f9a" });
    K.alive(s, man, woman);

    B(0);
    tl.from(light, { opacity: 0, duration: 0.8 }, "<")
      .from(stand, { opacity: 0, y: 10, duration: 0.6 }, "<0.2")
      .from([man, woman], { opacity: 0, duration: 0.6, stagger: 0.2 }, "<0.2")
      .from(sayP, { opacity: 0, y: 8, duration: 0.5 }, ">-0.1");
    B(1);
    tl.to(sayP, { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, panel, "popIn", "<0.2", { fy: 0.5 });
    // both raise a finger toward the sky: He is One
    K.act(tl, man, "point", ">-0.1", { side: K.isAr() ? 1 : -1, deg: 155 });
    K.act(tl, woman, "point", "<", { side: K.isAr() ? -1 : 1, deg: 155 });
    tl.from(one, { opacity: 0, y: 8, duration: 0.5 }, ">0.1");
    K.sparkle(s, tl, 300, 96, "<", { n: 8, r: 120 });
    K.lesson(s, tl, L("الله واحد: نعبده وحده", "Allah is One: we worship Him alone"), ">0.4");
  };

  // 112:2 — Allah, the Eternal Refuge, whom all creation turns to in need
  A.ikhlasSamad = (s, tl, o, ctx) => {
    K.backdrop(s, "dawn", { y: 238, seed: 12 });
    const B = K.beats(s, tl, ctx, [
      [1, 1, "Allah"],
      [2, 2, "the Eternal Refuge, whom all turn to in need"],
    ]);
    const p1 = namePanel(s, 300, 96, "ٱللَّهُ", 150, 38);
    const p2 = namePanel(s, 300, 96, "ٱللَّهُ ٱلصَّمَدُ", 230, 38);
    gsap.set(p2, { opacity: 0 });
    const samad = K.pill(s, 300, 146, L("الصمد: يقصده الخلق كلهم في حاجاتهم", "as-Samad: all creation turns to Him in need"), { size: 13.5, color: "#fff6dc" });
    // creation, each in need
    const man = D.person(s, mx(118), 238, 0.78, { kind: "man", color: "#e0c38c" });
    const woman = D.person(s, mx(182), 238, 0.78, { kind: "woman", color: "#7a5a8e" });
    const pTag = K.tag(s, mx(150), 258, L("يدعون", "they pray"), 13, "#fff6dc");
    const tree = D.tree(s, mx(300), 238, 0.62, "olive");
    const tTag = K.tag(s, mx(300), 258, L("تحتاج المطر", "needs rain"), 13, "#fff6dc");
    const bird = D.bird(s, mx(432), 214, 1.6, "#f3e6c4");
    const bTag = K.tag(s, mx(432), 258, L("يحتاج الرزق", "needs food"), 13, "#fff6dc");
    const flw = D.flower(s, mx(500), 238, 1.1);
    // what He gives
    const lightOn = K.beam(s, mx(150), 162, 240, 30, 120, 0.3);
    const rain = D.g(s);
    for (let i = 0; i < 9; i++) D.drop(rain, mx(266 + (i % 5) * 17), 176 + (i % 3) * 14 + (i > 4 ? 8 : 0), 0.45);
    const seeds = D.g(s);
    [[-16, 4], [-6, 8], [6, 5], [16, 9]].forEach(([dx, dy]) => D.el("ellipse", { cx: mx(432) + dx, cy: 232 + dy, rx: 3.2, ry: 2.2, fill: "#ffd36b", stroke: D.OUT, "stroke-width": 0.8 }, seeds));
    K.alive(s, man, woman, tree, bird);

    B(0);
    K.act(tl, p1, "popIn", "<", { fy: 0.5 });
    K.sparkle(s, tl, 300, 84, ">-0.1", { n: 6, r: 70 });
    B(1);
    tl.to(p1, { opacity: 0, duration: 0.3 }, "<")
      .to(p2, { opacity: 1, duration: 0.4 }, "<")
      .from(samad, { opacity: 0, y: 8, duration: 0.5 }, "<0.2")
      .from([man, woman, tree, bird, flw], { opacity: 0, duration: 0.5, stagger: 0.12 }, "<0.2")
      .from([pTag, tTag, bTag], { opacity: 0, duration: 0.4 }, ">-0.2");
    // the people raise their hands in prayer (calmly)
    tl.to([man.armL, woman.armL], { rotation: 120, transformOrigin: "50% 6%", duration: 0.5, ease: "power2.out" }, ">")
      .to([man.armR, woman.armR], { rotation: -120, transformOrigin: "50% 6%", duration: 0.5, ease: "power2.out" }, "<");
    // and He provides: light, rain, food
    tl.from(lightOn, { opacity: 0, duration: 0.6 }, ">0.1")
      .from(D.kids(rain), { opacity: 0, y: -24, duration: 0.5, stagger: 0.05, ease: "power1.in" }, "<0.1")
      .from(D.kids(seeds), { opacity: 0, y: -14, duration: 0.4, stagger: 0.08, ease: "bounce.out" }, "<0.2");
    K.act(tl, flw, "popIn", "<", { fy: 1 });
    K.lesson(s, tl, L("كلنا نحتاج إلى الله، وهو غني عنا", "We all need Allah, and He needs no one"), ">0.3");
  };

  // 112:3 — He has no child, and He was not born
  A.ikhlasBegets = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 236, seed: 13 });
    const B = K.beats(s, tl, ctx, [
      [1, 2, "He has no child"],
      [3, 4, "and He was not born"],
    ]);
    // people: born of parents, and they have children
    const fam = [
      D.person(s, mx(108), 236, 0.88, { kind: "man", color: "#d9ccae" }),
      D.person(s, mx(204), 236, 0.88, { kind: "woman", color: "#4e8a80" }),
      D.person(s, mx(156), 236, 0.55, { kind: "man", color: "#e0c38c" }),
    ];
    const famTag = D.g(s);
    K.tag(famTag, mx(156), 122, L("الناس يولدون", "people are born"), 14, "#fff6dc");
    K.tag(famTag, mx(156), 141, L("ويُنجبون", "and have children"), 14, "#fff6dc");
    const c1 = noCard(s, mx(338), 150, [["man", "#b8d0c8", 0.6]]);
    const l1 = K.pill(s, mx(338), 218, L("ليس له ولد", "He has no child"), { size: 14.5, color: C.goldSoft });
    const c2 = noCard(s, mx(466), 150, [["man", "#cdb8d8", 0.56], ["woman", "#7a5a8e", 0.56]]);
    const l2 = K.pill(s, mx(466), 218, L("ولا والد له", "and no parents"), { size: 14.5, color: C.goldSoft });
    K.alive(s, fam);

    B(0);
    tl.from(fam, { opacity: 0, duration: 0.5, stagger: 0.15 }, "<")
      .from(famTag, { opacity: 0, y: 6, duration: 0.4 }, ">-0.1");
    K.act(tl, c1, "popIn", ">0.1", { fy: 0.5 });
    K.act(tl, c1.cross, "popIn", ">-0.05", { fy: 0.5 });
    tl.from(l1, { opacity: 0, y: 6, duration: 0.4 }, "<");
    B(1);
    K.act(tl, c2, "popIn", "<0.1", { fy: 0.5 });
    K.act(tl, c2.cross, "popIn", ">-0.05", { fy: 0.5 });
    tl.from(l2, { opacity: 0, y: 6, duration: 0.4 }, "<");
    K.lesson(s, tl, L("الله ليس كخلقه: لا ولد له ولا والد", "Allah is not like His creation"), ">0.5");
  };

  // 112:4 — and there is none equal or comparable to Him
  A.ikhlasNone = (s, tl, o, ctx) => {
    K.backdrop(s, "dusk", { y: 238, seed: 14 });
    const B = K.beats(s, tl, ctx, [
      [1, 3, "And there is none"],
      [4, 5, "equal or comparable to Him"],
    ]);
    const sun = D.sun(s, mx(468), 112, 26);
    const sunTag = K.tag(s, mx(468), 160, L("الشمس", "the sun"), 14, "#fff6dc");
    const mt = mountain(s, mx(150), 238, 170, 128);
    const mtTag = K.pill(s, mx(150), 214, L("الجبال", "the mountains"), { size: 13, color: "#fff6dc" });
    const wtr = sea(s, mx(372), 240, 190);
    const seaTag = K.pill(s, mx(372), 206, L("البحار", "the seas"), { size: 13, color: "#fff6dc" });
    const great = K.pill(s, 300, 92, L("أعظم ما خلق الله", "the greatest things Allah created"), { size: 14, color: C.goldSoft });
    const none = K.pill(s, 300, 128, L("ليس كمثله شيء", "Nothing is like Him"), { size: 21, color: "#ffe7a3", stroke: C.gold, h: 42 });
    idleWaves(s, wtr);

    B(0);
    tl.from(great, { opacity: 0, y: 8, duration: 0.4 }, "<")
      .from(mt, { opacity: 0, y: 16, duration: 0.6 }, "<0.1")
      .from(mtTag, { opacity: 0, duration: 0.3 }, ">-0.2")
      .from(wtr, { opacity: 0, duration: 0.6 }, ">-0.1")
      .from(seaTag, { opacity: 0, duration: 0.3 }, ">-0.2")
      .from(sun, { opacity: 0, y: 20, duration: 0.7 }, ">-0.1")
      .from(sunTag, { opacity: 0, duration: 0.3 }, ">-0.2");
    B(1);
    tl.to(great, { opacity: 0, duration: 0.3 }, "<")
      .to([mt, mtTag, wtr, seaTag, sun, sunTag], { opacity: 0.6, duration: 0.6 }, "<");
    K.act(tl, none, "popIn", "<0.2", { fy: 0.5 });
    K.sparkle(s, tl, 300, 118, ">-0.1", { n: 8, r: 160 });
    K.lesson(s, tl, L("هو الله الأحد، لا مثيل له ولا شبيه", "He is Allah, the One: none is like Him"), ">0.4");
  };
  function idleWaves(s, wtr) {
    K.idle(s, gsap.to(wtr.waves, { x: 6, duration: 1.8, repeat: -1, yoyo: true, ease: "sine.inOut" }));
  }

  ["ikhlasOne", "ikhlasSamad", "ikhlasBegets", "ikhlasNone"].forEach((n) => (A[n].tall = true));
})();
