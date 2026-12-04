// Chapter 7 (ayat 58–61): asking permission at three times, the elderly, eating together.
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;

  // ---- small local shapes ----
  // a garment on a hanger (clothes only, never a body)
  function robe(p, x, y, s = 1, fill = "#7a8fc4") {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M0 -40 Q-5 -48 0 -52 Q6 -52 5 -46", fill: "none", stroke: "#cdbf9c", "stroke-width": 2 }, G);
    D.el("path", { d: "M-22 -34 L0 -40 L22 -34", fill: "none", stroke: "#8a5a30", "stroke-width": 3, "stroke-linecap": "round" }, G);
    D.el("path", { d: "M-20 -34 L-34 -10 L-24 -4 L-18 -18 L-21 34 H21 L18 -18 L24 -4 L34 -10 L20 -34 Q0 -27 -20 -34 Z", fill, stroke: "rgba(0,0,0,.3)", "stroke-width": 1.5 }, G);
    return grp;
  }
  // knock: three small sound arcs to the left of (x, y)
  function knock(p, x, y, color = C.goldSoft) {
    const grp = D.g(p);
    [8, 15, 22].forEach((r) => D.el("path", { d: `M${x - r * 0.5} ${y - r} Q${x - r * 1.1} ${y} ${x - r * 0.5} ${y + r}`, fill: "none", stroke: color, "stroke-width": 2.2, "stroke-linecap": "round" }, grp));
    return grp;
  }
  const knockTl = (tl, k, pos, times = 2) =>
    tl.fromTo(k.children, { opacity: 0 }, { opacity: 1, duration: 0.15, stagger: 0.08, yoyo: true, repeat: times * 2 - 1 }, pos);
  // a framed window onto a time of day
  function panel(p, cx, cy, w, h, sky) {
    const grp = D.place(p, cx, cy), G = grp.inner;
    D.el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: `url(#sky${sky})` }, G);
    grp.frame = D.el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: "none", stroke: "rgba(232,194,110,.7)", "stroke-width": 2 }, G);
    return grp;
  }
  function closedEye(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-26 0 Q0 18 26 0", fill: "none", stroke: C.cream, "stroke-width": 4, "stroke-linecap": "round" }, G);
    [-16, -6, 6, 16].forEach((lx) => D.el("line", { x1: lx, y1: 9 - Math.abs(lx) * 0.25, x2: lx * 1.15, y2: 18 - Math.abs(lx) * 0.25, stroke: C.cream, "stroke-width": 2.5, "stroke-linecap": "round" }, G));
    return grp;
  }
  function cane(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M6 30 V-18 Q6 -32 -6 -32 Q-16 -32 -16 -22", fill: "none", stroke: "#b07a44", "stroke-width": 6, "stroke-linecap": "round" }, G);
    return grp;
  }
  function cup(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-18 -14 H18 L14 22 H-14 Z", fill: "#e9f3f7", stroke: "#9fc4d4", "stroke-width": 2 }, G);
    D.el("path", { d: "M-4 0 H4 M0 -4 V4", stroke: C.red, "stroke-width": 3, "stroke-linecap": "round", transform: "translate(0,6)" }, G);
    D.el("path", { d: "M-6 -20 Q-10 -28 -6 -34 M6 -20 Q2 -28 6 -34", fill: "none", stroke: "#cfe6ee", "stroke-width": 2, "stroke-linecap": "round" }, G);
    return grp;
  }
  function key(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("circle", { cx: -14, cy: 0, r: 8, fill: "none", stroke: C.gold, "stroke-width": 4 }, G);
    D.el("path", { d: "M-6 0 H18 M12 0 V7 M17 0 V6", fill: "none", stroke: C.gold, "stroke-width": 4, "stroke-linecap": "round" }, G);
    return grp;
  }
  // a dish of food (a little bread on a plate)
  function dish(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("ellipse", { cx: 0, cy: 4, rx: 26, ry: 7, fill: "url(#goldBar)" }, G);
    D.el("ellipse", { cx: -7, cy: -1, rx: 10, ry: 6, fill: "#d9a35a" }, G);
    D.el("ellipse", { cx: 8, cy: -2, rx: 9, ry: 5.5, fill: "#e8b86c" }, G);
    D.el("path", { d: "M-4 -10 Q-8 -16 -4 -22 M6 -10 Q2 -16 6 -22", fill: "none", stroke: "#f4ecd8", "stroke-width": 1.6, "stroke-linecap": "round", opacity: 0.8 }, G);
    return grp;
  }

  // 24:58 — three times of privacy
  A.threeTimes = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 30, 110, 58); K.ground(s, "#141b40", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 7, "O believers, let those your right hands possess…"],
      [8, 14, "…and children not yet mature ask your permission three times"],
      [15, 18, "before the dawn prayer"],
      [19, 23, "when you put aside your clothes at noon"],
      [24, 30, "and after the night prayer: three times of privacy for you"],
      [31, 36, "Beyond them there is no blame on you or on them…"],
      [42, 49, "Thus Allah makes clear the verses; Allah is Knowing, Wise"],
    ]);
    // part 1: a closed door; those who must ask permission come and knock
    const intro = D.g(s);
    const door = D.archDoor(intro, 330, 236, 64, 116);
    const sv = D.lantern(intro, 90, 196, 0.6);
    const ch = D.lantern(intro, 40, 206, 0.45);
    const svTag = K.tag(intro, 90, 254, L("الخدم", "servants"), 12, "#cdbf9c");
    const chTag = K.tag(intro, 40, 254, L("الصغار", "children"), 12, "#cdbf9c");
    const kn = knock(intro, 286, 180);
    const ask = K.pill(intro, 470, 110, L("يستأذنون قبل الدخول", "they ask before entering"), { size: 13, color: C.goldSoft });
    const three = K.pill(intro, 470, 150, L("ثلاث مرات", "three times"), { size: 15, color: C.gold });
    // part 2: the three times
    const pw = 168, ph = 134, py = 128;
    const p1 = panel(s, 112, py, pw, ph, "Dawn");
    D.mosque(p1.inner, -18, 62, 0.38, "#241c3c");
    D.moon(p1.inner, 46, -30, 10);
    const p2 = panel(s, 300, py, pw, ph, "Day");
    D.glow(p2.inner, 0, -34, 34, "Gold", 0.8);
    D.el("circle", { cx: 0, cy: -34, r: 14, fill: "#ffd36b" }, p2.inner);
    D.el("rect", { x: 14, y: 36, width: 60, height: 14, rx: 6, fill: "#b9a4d6" }, p2.inner); // a resting mat
    const rb = robe(p2.inner, -34, 12, 0.62, "#6f86c0");
    const p3 = panel(s, 488, py, pw, ph, "Night");
    D.stars(p3.inner, 12, 60, 7).setAttribute("transform", "translate(-84,-66) scale(.28,1)");
    D.moon(p3.inner, -40, -30, 11);
    D.mosque(p3.inner, 14, 62, 0.38, "#0c1030");
    const tags = [
      K.tag(s, 112, 214, L("قبل صلاة الفجر", "before Fajr"), 13, C.goldSoft),
      K.tag(s, 300, 214, L("الظهيرة (القيلولة)", "noon rest"), 13, C.goldSoft),
      K.tag(s, 488, 214, L("بعد صلاة العشاء", "after Isha"), 13, C.goldSoft),
    ];
    // privacy: a curtain falls over each window
    const curtains = [p1, p2, p3].map((p) => {
      const c = D.g(p.inner);
      D.el("rect", { x: -pw / 2, y: -ph / 2, width: pw, height: ph, rx: 10, fill: "#4a2440", opacity: 0.88 }, c);
      for (let i = 1; i < 6; i++) D.el("line", { x1: -pw / 2 + i * (pw / 6), y1: -ph / 2 + 4, x2: -pw / 2 + i * (pw / 6), y2: ph / 2 - 4, stroke: "#6b3a5e", "stroke-width": 3 }, c);
      return c;
    });
    [p1, p2, p3].forEach((p) => p.inner.appendChild(p.frame));
    const priv = K.pill(s, 300, 246, L("ثلاث عورات: أوقات خصوصية", "three times of privacy"), { size: 13.5, color: "#f7cdd8", stroke: "#b06a8c" });
    // other times: coming and going freely
    const goers = D.g(s);
    [0, 1, 2].forEach((i) => D.lantern(goers, 120 + i * 40, 262, 0.36));
    const free = K.pill(s, 430, 268, L("في غيرها لا حرج", "other times: no blame"), { size: 13, color: "#bff5ec", stroke: C.teal });
    const ok = K.mark(s, 340, 268, true, 0.8);
    const bk = D.book(s, 300, 292, 0.42);
    const wise = K.pill(s, 430, 268, L("عليم · حكيم", "Knowing · Wise"), { size: 14, color: C.gold });

    B(0);
    tl.from(door, { opacity: 0, duration: 0.5 }, "<")
      .from(sv, { opacity: 0, x: -40, duration: 0.6 }, "<0.2")
      .from(svTag, { opacity: 0, duration: 0.3 }, "<0.3")
      .to([sv, svTag], { x: 150, duration: 1.4, ease: "power1.inOut" }, ">0.2");
    knockTl(tl, kn, ">", 2);
    tl.from(ask, { opacity: 0, y: 8, duration: 0.4 }, "<");
    B(1);
    tl.from([ch, chTag], { opacity: 0, duration: 0.4 }, "<")
      .to([ch, chTag], { x: 140, duration: 1.4, ease: "power1.inOut" }, "<0.2");
    knockTl(tl, kn, ">", 2);
    K.pop(tl, three, "<");
    B(2);
    tl.to(intro, { opacity: 0, duration: 0.5 }, "<")
      .from(p1, { opacity: 0, y: 14, duration: 0.6 }, "<0.3")
      .from(tags[0], { opacity: 0, duration: 0.4 }, "<0.3");
    B(3);
    tl.from(p2, { opacity: 0, y: 14, duration: 0.6 }, "<")
      .from(tags[1], { opacity: 0, duration: 0.4 }, "<0.3")
      .from(rb, { y: -40, opacity: 0, duration: 0.8, ease: "bounce.out" }, "<");
    B(4);
    tl.from(p3, { opacity: 0, y: 14, duration: 0.6 }, "<")
      .from(tags[2], { opacity: 0, duration: 0.4 }, "<0.3")
      .from(curtains, { scaleY: 0, transformOrigin: "50% 0%", duration: 0.9, stagger: 0.25, ease: "power2.out" }, ">0.3")
      .from(priv, { opacity: 0, y: 8, duration: 0.4 }, "<0.4");
    B(5);
    tl.to(priv, { opacity: 0, duration: 0.3 }, "<")
      .from(D.kids(goers), { opacity: 0, duration: 0.4 }, "<")
      .to(D.kids(goers), { x: 130, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: 1, stagger: 0.12 }, "<0.2")
      .from(free, { opacity: 0, duration: 0.4 }, "<0.3");
    K.pop(tl, ok, "<0.2");
    B(6);
    tl.to([goers, free, ok], { opacity: 0, duration: 0.4 }, "<")
      .from(bk, { opacity: 0, y: 12, duration: 0.6 }, "<0.2")
      .from(D.kids(bk.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.06, duration: 0.25 }, ">")
      .from(wise, { opacity: 0, duration: 0.4 }, "<")
      .to([p1.frame, p2.frame, p3.frame], { stroke: "#ffd36b", duration: 0.5 }, "<");
  };

  // 24:59 — once grown, ask permission at every time
  A.grownUp = (s, tl, o, ctx) => {
    D.sky(s, "Dusk"); K.ground(s, "#2a2240", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 5, "When the children among you reach maturity"],
      [6, 11, "let them ask permission as those before them did"],
      [12, 16, "Thus Allah makes clear to you His verses"],
      [17, 19, "and Allah is Knowing, Wise"],
    ]);
    // growth ruler
    const ruler = D.g(s);
    D.el("line", { x1: 60, y1: 236, x2: 60, y2: 92, stroke: "#cdbf9c", "stroke-width": 2 }, ruler);
    for (let i = 0; i <= 8; i++) D.el("line", { x1: 60, y1: 236 - i * 18, x2: i % 2 ? 66 : 70, y2: 236 - i * 18, stroke: "#cdbf9c", "stroke-width": 2 }, ruler);
    const mature = D.el("line", { x1: 52, y1: 128, x2: 150, y2: 128, stroke: C.gold, "stroke-width": 2, "stroke-dasharray": "5 4" }, s);
    const matTag = K.tag(s, 104, 120, L("البلوغ", "maturity"), 13, C.gold);
    const kid = D.lantern(s, 112, 210, 0.45);
    const kidTag = K.tag(s, 112, 254, L("طفل", "a child"), 12, "#cdbf9c");
    const grownTag = K.tag(s, 112, 254, L("بالغ", "grown up"), 12, C.goldSoft);
    // the door and the grown-ups who always ask
    const door = D.archDoor(s, 500, 236, 60, 110);
    const elders = D.g(s);
    D.lantern(elders, 380, 186, 0.75);
    const eldTag = K.tag(s, 380, 254, L("كما يستأذن الكبار", "as the elders ask"), 12, "#cdbf9c");
    const kn = knock(s, 460, 176);
    // every time of day
    const strip = D.g(s);
    const icons = [["#f3b46a", L("فجر", "dawn")], ["#ffd36b", L("ضحى", "morning")], ["#fff1a8", L("ظهر", "noon")], ["#f08a5d", L("عصر", "afternoon")], ["#b8647a", L("مغرب", "sunset")], ["#cfd6ee", L("ليل", "night")]];
    icons.forEach(([col, lb], i) => {
      const it = D.place(strip, 190 + i * 44, 80);
      D.el("circle", { r: 9, fill: col }, it.inner);
      K.tag(it.inner, 0, 24, lb, 10, "#e9dfc4");
    });
    const allTimes = K.pill(s, 300, 124, L("في كل الأوقات", "at all times"), { size: 13, color: "#bff5ec", stroke: C.teal });
    const bk = D.book(s, 300, 138, 0.7);
    const wise = K.pill(s, 300, 166, L("عليم · حكيم", "Knowing · Wise"), { size: 14, color: C.gold });

    B(0);
    tl.from(ruler, { opacity: 0, duration: 0.4 }, "<")
      .from(kid, { opacity: 0, duration: 0.4 }, "<")
      .from(kidTag, { opacity: 0, duration: 0.3 }, "<")
      .from([mature, matTag], { opacity: 0, duration: 0.4 }, "<0.2")
      .to(kid, { scale: 1.65, y: -30, transformOrigin: "50% 100%", duration: 2, ease: "power1.inOut" }, ">0.2")
      .to(kidTag, { opacity: 0, duration: 0.3 }, "<1.6")
      .from(grownTag, { opacity: 0, duration: 0.3 }, "<0.1")
      .to(mature, { stroke: "#ffd36b", "stroke-width": 3, duration: 0.3 }, "<");
    B(1);
    tl.from([door, elders, eldTag], { opacity: 0, duration: 0.5 }, "<")
      .to([kid, grownTag], { x: 196, duration: 1.6, ease: "power1.inOut" }, "<0.3")
      .to(eldTag, { opacity: 0, duration: 0.3 }, "<");
    knockTl(tl, kn, ">", 2);
    tl.from(D.kids(strip), { opacity: 0, y: 8, stagger: 0.12, duration: 0.3 }, "<")
      .from(allTimes, { opacity: 0, duration: 0.4 }, ">");
    B(2);
    tl.to([strip, allTimes], { opacity: 0, duration: 0.4 }, "<")
      .from(bk, { opacity: 0, y: 12, duration: 0.6 }, "<0.2")
      .from(D.kids(bk.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.07, duration: 0.25 }, ">");
    B(3);
    tl.from(wise, { opacity: 0, y: 8, duration: 0.5 }, "<")
      .to(door.back, { fill: "#ffe7a8", duration: 0.5 }, "<");
  };

  // 24:60 — elderly women and the outer garment
  A.elders = (s, tl, o, ctx) => {
    D.sky(s, "Dusk"); K.ground(s, "#2a1f30", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 7, "Elderly women who no longer hope for marriage"],
      [8, 13, "there is no blame on them to put aside their outer garments"],
      [14, 16, "without displaying adornment"],
      [17, 20, "but to remain modest is better for them"],
      [21, 23, "and Allah is Hearing, Knowing"],
    ]);
    // an old, gentle lamp with a cane leaning beside it
    const old = D.lantern(s, 92, 176, 0.85);
    old.halo.setAttribute("opacity", 0.45);
    const cn = cane(s, 128, 206, 0.9);
    const oldTag = K.tag(s, 100, 254, L("القواعد من النساء", "elderly women"), 12.5, "#e9dfc4");
    const rings = D.g(s);
    D.el("circle", { cx: 84, cy: 92, r: 11, fill: "none", stroke: C.gold, "stroke-width": 3 }, rings);
    D.el("circle", { cx: 98, cy: 92, r: 11, fill: "none", stroke: C.gold, "stroke-width": 3 }, rings);
    const noHope = K.tag(s, 92, 120, L("لا يرجون نكاحًا", "no hope of marriage"), 11.5, "#cdbf9c");
    // the clothes stand: an inner robe with an outer cloak over it
    const stand = D.g(s);
    D.el("rect", { x: 297, y: 74, width: 6, height: 162, rx: 3, fill: "#8a5a30" }, stand);
    D.el("rect", { x: 270, y: 230, width: 60, height: 8, rx: 4, fill: "#6b4528" }, stand);
    const inner = robe(s, 300, 128, 1.05, "#6f86c0");
    const cloak = D.place(s, 300, 128, 1.05);
    D.el("path", { d: "M-24 -36 Q0 -46 24 -36 L40 52 Q0 62 -40 52 Z", fill: "#3d2a52", stroke: "#a58bc9", "stroke-width": 2 }, cloak.inner);
    D.el("path", { d: "M0 -40 V54", stroke: "#a58bc9", "stroke-width": 1.5 }, cloak.inner);
    const cloakTag = K.tag(s, 300, 254, L("الثياب الظاهرة (الرداء)", "outer garment"), 12, "#d9c9f0");
    const peg = D.el("rect", { x: 420, y: 196, width: 90, height: 8, rx: 4, fill: "#6b4528" }, s);
    const noBlame = K.pill(s, 466, 92, L("لا حرج", "no blame"), { size: 14, color: "#bff5ec", stroke: C.teal });
    const okM = K.mark(s, 520, 92, true, 0.8);
    // adornment stays hidden: a closed jewel box
    const box = D.place(s, 466, 232);
    D.el("rect", { x: -26, y: -24, width: 52, height: 24, rx: 4, fill: "#7a4a2c", stroke: C.gold, "stroke-width": 1.5 }, box.inner);
    const lid = D.el("path", { d: "M-28 -24 Q0 -40 28 -24 Z", fill: "#8f5a36", stroke: C.gold, "stroke-width": 1.5 }, box.inner);
    D.el("rect", { x: -4, y: -18, width: 8, height: 8, rx: 2, fill: C.gold }, box.inner);
    const noShow = K.tag(s, 466, 254, L("بلا إظهار زينة", "no adornment shown"), 12, "#f2d38a");
    const better = K.pill(s, 300, 92, L("التعفف خير لهن", "modesty is better"), { size: 15, color: C.gold, stroke: C.gold, fill: "rgba(40,28,10,.8)" });
    const bm = K.beam(s, 300, 56, 236, 30, 170, 0.22);
    const hear = K.pill(s, 466, 140, L("سميع · عليم", "Hearing · Knowing"), { size: 14, color: C.goldSoft });

    gsap.set(bm, { opacity: 0 });
    B(0);
    tl.from([old, cn], { opacity: 0, y: 10, duration: 0.6 }, "<")
      .from(oldTag, { opacity: 0, duration: 0.4 }, "<0.3")
      .from(rings, { opacity: 0, duration: 0.4 }, ">")
      .to(rings, { opacity: 0.3, duration: 0.8 }, ">0.2")
      .from(noHope, { opacity: 0, duration: 0.4 }, "<");
    B(1);
    tl.from([stand, inner, cloak], { opacity: 0, duration: 0.5 }, "<")
      .from(cloakTag, { opacity: 0, duration: 0.3 }, "<0.2")
      .from(peg, { opacity: 0, duration: 0.3 }, "<")
      .to(cloak, { x: 166, y: 36, scale: 0.7, rotation: 10, duration: 1.4, ease: "power1.inOut" }, ">0.3")
      .to(cloakTag, { x: 166, duration: 1.4, ease: "power1.inOut" }, "<")
      .from(noBlame, { opacity: 0, duration: 0.4 }, ">");
    K.pop(tl, okM, "<0.1");
    B(2);
    tl.to(cloakTag, { opacity: 0, duration: 0.3 }, "<")
      .from(box, { opacity: 0, y: 10, duration: 0.5 }, "<")
      .from(noShow, { opacity: 0, duration: 0.4 }, "<0.3")
      .to(lid, { y: -3, duration: 0.15, yoyo: true, repeat: 1 }, ">0.2");
    B(3);
    tl.to([noBlame, okM], { opacity: 0, duration: 0.3 }, "<")
      .to(cloak, { x: 0, y: 0, scale: 1, rotation: 0, duration: 1.4, ease: "power1.inOut" }, "<")
      .from(better, { opacity: 0, y: 8, duration: 0.5 }, ">-0.3")
      .to(bm, { opacity: 1, duration: 0.8 }, "<");
    B(4);
    tl.from(hear, { opacity: 0, y: 8, duration: 0.5 }, "<")
      .to(old.halo, { opacity: 0.9, duration: 0.8 }, "<");
  };

  // 24:61 — no blame on those with excuses; eating in relatives' houses; greeting with salam
  A.sharedMeal = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 30, 100, 61); K.ground(s, "#141b40", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 4, "No blame on the blind"],
      [5, 8, "nor on the lame"],
      [9, 12, "nor on the sick"],
      [13, 19, "nor on you to eat from your own houses"],
      [20, 28, "or the houses of your fathers, mothers, brothers…"],
      [44, 49, "or houses whose keys you hold, or your friend's"],
      [50, 57, "no blame whether you eat together or apart"],
      [58, 64, "When you enter houses, greet one another…"],
    ]);
    // the three with excuses
    const exc = D.g(s);
    const icons = [closedEye(exc, 150, 132, 1.1), cane(exc, 300, 132, 1.1), cup(exc, 450, 132, 1.1)];
    const exTags = [L("الأعمى", "the blind"), L("الأعرج", "the lame"), L("المريض", "the sick")].map((t, i) => K.tag(exc, 150 + i * 150, 196, t, 14, C.cream));
    const exOk = [0, 1, 2].map((i) => K.mark(exc, 182 + i * 150, 104, true, 0.85));
    const noHaraj = K.pill(exc, 300, 228, L("لا حرج عليهم فيما لا يقدرون عليه", "no blame for what they cannot do"), { size: 12.5, color: "#bff5ec", stroke: C.teal });
    // houses
    const mine = D.house(s, 300, 214, 0.95);
    const mineTag = K.tag(s, 300, 232, L("بيوتكم", "your houses"), 12.5, C.goldSoft);
    const food = dish(s, 300, 108, 1.1);
    const rel = D.g(s);
    [70, 130, 190, 410, 470, 530].forEach((x, i) => D.house(rel, x, 214 - (i % 2) * 6, 0.52, { wall: "#b8935f" }));
    const relTag = K.pill(s, 300, 256, L("بيوت الآباء والأمهات والإخوة والأعمام والأخوال…", "parents', siblings', uncles' and aunts' houses…"), { size: 12, color: C.goldSoft });
    const k = key(s, 120, 110, 1);
    const keyTag = K.tag(s, 120, 136, L("ما ملكتم مفاتحه", "whose keys you hold"), 12, C.gold);
    const fr = D.heart(s, 480, 110, 0.6, C.rose);
    const frTag = K.tag(s, 480, 136, L("بيت الصديق", "a friend's house"), 12, "#f7cdd8");
    // together or apart
    const tog = D.g(s);
    const tray = D.place(tog, 170, 140);
    D.el("ellipse", { cx: 0, cy: 6, rx: 64, ry: 12, fill: "url(#goldBar)" }, tray.inner);
    [-34, 0, 34].forEach((x) => D.el("ellipse", { cx: x, cy: 0, rx: 13, ry: 6, fill: "#e8b86c" }, tray.inner));
    [-50, 0, 50].forEach((x) => D.lantern(tog, 170 + x, 104, 0.38));
    K.tag(tog, 170, 176, L("جميعًا", "together"), 13, C.goldSoft);
    K.mark(tog, 236, 112, true, 0.75);
    const apart = D.g(s);
    [370, 430, 490].forEach((x) => { dish(apart, x, 146, 0.65); D.lantern(apart, x, 108, 0.34); });
    K.tag(apart, 430, 176, L("أشتاتًا", "apart"), 13, C.goldSoft);
    K.mark(apart, 528, 112, true, 0.75);
    // the greeting of peace
    const salam = K.pill(s, 300, 92, L("السلام عليكم", "Peace be upon you"), { size: 18, color: "#fff1c4", stroke: C.gold, fill: "rgba(40,28,10,.85)", font: "amiri" });
    const blessed = K.tag(s, 300, 126, L("تحية من عند الله مباركة طيبة", "a blessed, good greeting from Allah"), 12.5, "#bff5ec");
    const sparks = D.g(s);
    for (let i = 0; i < 9; i++) D.el("circle", { cx: 220 + i * 20, cy: 150 + (i % 3) * 8, r: 2.2, fill: C.goldSoft, opacity: 0 }, sparks);

    B(0);
    K.pop(tl, icons[0], "<");
    tl.from(exTags[0], { opacity: 0, duration: 0.3 }, "<0.2");
    K.pop(tl, exOk[0], ">0.2");
    B(1);
    K.pop(tl, icons[1], "<");
    tl.from(exTags[1], { opacity: 0, duration: 0.3 }, "<0.2");
    K.pop(tl, exOk[1], ">0.2");
    B(2);
    K.pop(tl, icons[2], "<");
    tl.from(exTags[2], { opacity: 0, duration: 0.3 }, "<0.2");
    K.pop(tl, exOk[2], ">0.2");
    tl.from(noHaraj, { opacity: 0, duration: 0.4 }, ">0.1");
    B(3);
    tl.to(exc, { opacity: 0, duration: 0.4 }, "<")
      .from(mine, { opacity: 0, scale: 0.6, transformOrigin: "50% 100%", duration: 0.6 }, "<0.2")
      .from(mineTag, { opacity: 0, duration: 0.3 }, "<0.3")
      .to(mine.win, { opacity: 1, duration: 0.4 }, "<");
    K.pop(tl, food, ">0.1");
    B(4);
    tl.from(D.kids(rel), { opacity: 0, y: 12, stagger: 0.15, duration: 0.45 }, "<")
      .from(relTag, { opacity: 0, duration: 0.4 }, "<0.4")
      .to(D.kids(rel).map((h) => h.win), { opacity: 1, stagger: 0.1, duration: 0.3 }, ">");
    B(5);
    K.pop(tl, k, "<");
    tl.from(keyTag, { opacity: 0, duration: 0.3 }, "<0.2");
    K.pop(tl, fr, ">0.2");
    tl.from(frTag, { opacity: 0, duration: 0.3 }, "<0.2");
    B(6);
    tl.to([mine, mineTag, food, rel, relTag, k, keyTag, fr, frTag], { opacity: 0, duration: 0.4 }, "<")
      .from(tog, { opacity: 0, y: 10, duration: 0.6 }, "<0.3")
      .from(apart, { opacity: 0, y: 10, duration: 0.6 }, ">0.3");
    B(7);
    tl.to([tog, apart], { opacity: 0, duration: 0.4 }, "<")
      .to([mine, mineTag], { opacity: 1, duration: 0.5 }, "<0.2")
      .to(mine.door, { scaleX: 0.15, transformOrigin: "0% 50%", duration: 0.7 }, ">")
      .from(salam, { opacity: 0, scale: 0.5, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(2)" }, "<0.3")
      .from(blessed, { opacity: 0, duration: 0.4 }, ">0.1")
      .fromTo(sparks.children, { opacity: 0, y: 0 }, { opacity: 0.9, y: -14, duration: 0.8, stagger: 0.06, yoyo: true, repeat: 1 }, "<");
  };
})();
