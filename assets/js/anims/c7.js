// Chapter 7 (ayat 58–61): asking permission at three times, the elderly, eating together.
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;
  const OUT = D.OUT;

  // ---- small local shapes ----
  // knock: three small sound arcs to the left of (x, y)
  function knock(p, x, y, color = C.goldSoft) {
    const grp = D.g(p);
    [8, 15, 22].forEach((r) => D.el("path", { d: `M${x - r * 0.5} ${y - r} Q${x - r * 1.1} ${y} ${x - r * 0.5} ${y + r}`, fill: "none", stroke: color, "stroke-width": 3.2, "stroke-linecap": "round", opacity: 0 }, grp));
    return grp;
  }
  const knockTl = (tl, k, pos, times = 2) =>
    tl.fromTo(k.children, { opacity: 0 }, { opacity: 1, duration: 0.15, stagger: 0.08, yoyo: true, repeat: times * 2 - 1, immediateRender: false }, pos);

  // the front of a home: a wall with an arched door and a curtained window (x0 = left edge of the wall)
  function homeFront(p, x0, y = 232) {
    const grp = D.g(p);
    D.el("rect", { x: x0, y: y - 104, width: 640 - x0, height: 104, fill: "#c9a06a", stroke: OUT, "stroke-width": 1.6 }, grp);
    D.el("rect", { x: x0 - 4, y: y - 110, width: 650 - x0, height: 9, rx: 3, fill: "#a77d4a", stroke: OUT, "stroke-width": 1.4 }, grp);
    const door = D.archDoor(grp, x0 + 48, y, 50, 84);
    const wx = x0 + 124, wy = y - 70;
    D.el("rect", { x: wx - 15, y: wy - 18, width: 30, height: 36, rx: 6, fill: "#fff1c4", stroke: OUT, "stroke-width": 1.4 }, grp);
    const curtain = D.g(grp);
    D.el("rect", { x: wx - 15, y: wy - 18, width: 30, height: 36, rx: 6, fill: "#8a4a6a", stroke: OUT, "stroke-width": 1.4 }, curtain);
    [-7, 0, 7].forEach((dx) => D.el("line", { x1: wx + dx, y1: wy - 15, x2: wx + dx, y2: wy + 15, stroke: "#6b3a5e", "stroke-width": 2 }, curtain));
    grp.door = door; grp.curtain = curtain; grp.doorX = x0 + 48;
    return grp;
  }
  // a time-of-day card: a little sky with the sun or the moon, and its name
  function chip(p, x, y, sky, icon, label, w = 128, h = 40) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: `url(#sky${sky})` }, G);
    const ix = -w / 2 + 20;
    if (icon === "sun") {
      D.el("circle", { cx: ix, cy: 0, r: 12, fill: "#ffd36b", opacity: 0.3 }, G);
      D.el("circle", { cx: ix, cy: 0, r: 8, fill: "#ffd36b", stroke: OUT, "stroke-width": 1 }, G);
    } else {
      D.el("path", { d: `M${ix} -9 A 9 9 0 0 0 ${ix} 9 A 5 9 0 0 1 ${ix} -9 Z`, fill: C.goldSoft }, G);
    }
    D.el("rect", { x: -w / 2 + 36, y: -12, width: w - 42, height: 24, rx: 12, fill: "rgba(7,11,31,.6)" }, G);
    D.text(G, 18, 4.5, K.pickL(label), 12, "#fff6e0");
    D.el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: "none", stroke: "rgba(232,194,110,.8)", "stroke-width": 2 }, G);
    return grp;
  }
  // an empty dashed slot with a number (a time still to come)
  function slot(p, x, y, n, w = 128, h = 40) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: "rgba(255,255,255,.05)", stroke: C.goldSoft, "stroke-width": 2, "stroke-dasharray": "6 5" }, G);
    D.text(G, 0, 6, K.digits(n), 17, C.goldSoft);
    return grp;
  }
  // a walking stick (cane) standing at x on the ground, its crook at the top
  function cane(p, x, y, h, color = "#8a5a30") {
    return D.el("path", { d: `M${x} ${y} V${y - h} q0 -9 -8 -9 q-7 0 -7 6`, fill: "none", stroke: color, "stroke-width": 3.4, "stroke-linecap": "round" }, p);
  }
  // a dish of food (a little bread on a plate)
  function dish(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("ellipse", { cx: 0, cy: 4, rx: 26, ry: 7, fill: "url(#goldBar)", stroke: OUT, "stroke-width": 1.2 }, G);
    D.el("ellipse", { cx: -7, cy: -1, rx: 10, ry: 6, fill: "#d9a35a", stroke: OUT, "stroke-width": 1 }, G);
    D.el("ellipse", { cx: 8, cy: -2, rx: 9, ry: 5.5, fill: "#e8b86c", stroke: OUT, "stroke-width": 1 }, G);
    D.el("path", { d: "M-4 -10 Q-8 -16 -4 -22 M6 -10 Q2 -16 6 -22", fill: "none", stroke: "#f4ecd8", "stroke-width": 1.6, "stroke-linecap": "round", opacity: 0.8 }, G);
    return grp;
  }
  function key(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("circle", { cx: -12, cy: 0, r: 7, fill: "none", stroke: C.gold, "stroke-width": 3.5 }, G);
    D.el("path", { d: "M-5 0 H16 M11 0 V6 M15 0 V5", fill: "none", stroke: C.gold, "stroke-width": 3.5, "stroke-linecap": "round" }, G);
    return grp;
  }
  // a child figure (small) — calm, no bobbing
  const child = (p, x, y, o = {}) => D.person(p, x, y, 0.58, { kind: "man", color: "#7fb0a0", cap: "#eef0e0", ...o });

  // 24:58 — three times of privacy
  A.threeTimes = (s, tl, o, ctx) => {
    const bd = K.backdrop(s, "night", { y: 232, seed: 58 });
    // the sky changes with the time of day: night (base), dawn, day
    const skyL = (kind) => { const r = D.sky(s, kind); s.insertBefore(r, bd.far); r.setAttribute("opacity", 0); return r; };
    const dawnSky = skyL("Dawn"), daySky = skyL("Day");
    const B = K.beats(s, tl, ctx, [
      [1, 7, "O believers, let those your right hands possess…"],
      [8, 14, "…and children not yet mature ask your permission three times"],
      [15, 18, "before the dawn prayer"],
      [19, 23, "when you put aside your clothes at noon"],
      [24, 30, "and after the night prayer: three times of privacy for you"],
      [31, 36, "Beyond them there is no blame on you or on them…"],
      [42, 49, "Thus Allah makes clear the verses; Allah is Knowing, Wise"],
    ]);
    // the mosque (for the prayer times) and the sun / moon in the left sky
    const mq = D.mosque(s, 136, 232, 0.5, "#4a3f78");
    const moonLow = D.moon(s, 92, 176, 11), sunHi = D.sun(s, 96, 128, 13), moonNight = D.moon(s, 96, 132, 12);
    gsap.set([moonLow, sunHi, moonNight], { opacity: 0 });
    // the home with its closed door
    const home = homeFront(s, 372);
    const DX = home.doorX;
    gsap.set(home.curtain, { opacity: 0 });
    // those who must ask: a servant and a young child
    const serv = D.person(s, 236, 230, 0.86, { kind: "man", color: "#9d917e", cap: "#e0d6c2" });
    const kid = child(s, 342, 230);
    const servTag = K.tag(s, 236, 250, L("الخادم", "a servant"), 12, "#e9dfc4");
    const kidTag = K.tag(s, 346, 250, L("طفل صغير", "a young child"), 12, "#e9dfc4");
    const kn = knock(s, DX - 40, 194);
    const askS = D.bubble(s, 236, 126, 96, L("أأدخل؟", "May I come in?"), { h: 30, size: 13, fill: "#2b3566", stroke: C.goldSoft });
    const askK = D.bubble(s, 332, 146, 96, L("أأدخل؟", "May I come in?"), { h: 30, size: 13, fill: "#2b3566", stroke: C.goldSoft });
    // the three times: dashed slots that fill with dawn, noon and night
    const CX = [145, 300, 455], CY = 88;
    const slots = CX.map((x, i) => slot(s, x, CY, i + 1));
    const chips = [
      chip(s, CX[0], CY, "Dawn", "moon", L("قبل الفجر", "before Fajr")),
      chip(s, CX[1], CY, "Day", "sun", L("وقت الظهيرة", "the noon rest")),
      chip(s, CX[2], CY, "Night", "moon", L("بعد العشاء", "after Isha")),
    ];
    const priv = K.pill(s, 270, 128, L("ثلاث عورات: أوقات خاصة", "three private times"), { size: 13, color: "#f7cdd8", stroke: "#b06a8c", fill: "rgba(40,12,30,.85)" });
    const free = K.pill(s, 270, 128, L("في غيرها: لا حرج", "other times: no blame"), { size: 13, color: "#bff5ec", stroke: C.teal });
    const ok = K.mark(s, 160, 128, true, 0.8);
    const bk = D.book(s, 236, 132, 0.5);
    const wise = K.pill(s, 455, 96, L("عليم · حكيم", "Knowing · Wise"), { size: 14, color: C.gold, stroke: C.gold });
    K.alive(s, serv, kid);

    const knockAt = (who, pos) => {
      K.act(tl, who, "point", pos, { side: 1, deg: 70, hold: 1 });
      knockTl(tl, kn, "<0.25", 2);
    };
    // start in an ordinary day
    gsap.set(daySky, { opacity: 1 });
    gsap.set(bd.far, { attr: { fill: "#6f8a6d" } });
    gsap.set(bd.near, { attr: { fill: "#4b6a52" } });
    B(0);
    tl.from(home, { opacity: 0, duration: 0.5 }, "<")
      .from(mq, { opacity: 0, duration: 0.5 }, "<")
      .from(serv, { opacity: 0, duration: 0.5 }, "<0.3")
      .from(servTag, { opacity: 0, duration: 0.3 }, "<0.2");
    K.act(tl, askS, "popIn", ">0.1", { fy: 1 });
    knockAt(serv, "<0.2");
    B(1);
    tl.to(askS, { opacity: 0, duration: 0.3 }, "<")
      .from(kid, { opacity: 0, duration: 0.5 }, "<")
      .from(kidTag, { opacity: 0, duration: 0.3 }, "<0.2");
    K.act(tl, askK, "popIn", ">0.1", { fy: 1 });
    knockAt(kid, "<0.2");
    tl.from(slots, { opacity: 0, y: -8, duration: 0.35, stagger: 0.25 }, "<0.3");
    B(2);
    tl.to(askK, { opacity: 0, duration: 0.3 }, "<")
      .to(daySky, { opacity: 0, duration: 0.8 }, "<")
      .to(dawnSky, { opacity: 1, duration: 0.8 }, "<")
      .to(bd.far, { attr: { fill: "#4a3560" }, duration: 0.8 }, "<")
      .to(bd.near, { attr: { fill: "#2a2448" }, duration: 0.8 }, "<")
      .to(moonLow, { opacity: 1, duration: 0.6 }, "<0.3")
      .to(mq.windows.children, { opacity: 0.95, duration: 0.5 }, "<")
      .to(home.curtain, { opacity: 1, duration: 0.5 }, "<")
      .to(slots[0], { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, chips[0], "popIn", "<", { fy: 0.5 });
    knockAt(kid, ">0.1");
    B(3);
    tl.to(dawnSky, { opacity: 0, duration: 0.8 }, "<")
      .to(daySky, { opacity: 1, duration: 0.8 }, "<")
      .to(bd.far, { attr: { fill: "#6f8a6d" }, duration: 0.8 }, "<")
      .to(bd.near, { attr: { fill: "#4b6a52" }, duration: 0.8 }, "<")
      .to(moonLow, { opacity: 0, duration: 0.4 }, "<")
      .to(mq.windows.children, { opacity: 0.25, duration: 0.4 }, "<")
      .to(sunHi, { opacity: 1, duration: 0.6 }, "<0.3")
      .to(slots[1], { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, chips[1], "popIn", "<", { fy: 0.5 });
    knockAt(kid, ">0.1");
    B(4);
    tl.to(daySky, { opacity: 0, duration: 0.8 }, "<")
      .to(bd.far, { attr: { fill: "#1c2554" }, duration: 0.8 }, "<")
      .to(bd.near, { attr: { fill: "#121a3f" }, duration: 0.8 }, "<")
      .to(sunHi, { opacity: 0, duration: 0.4 }, "<")
      .to(moonNight, { opacity: 1, duration: 0.6 }, "<0.3")
      .to(mq.windows.children, { opacity: 0.95, duration: 0.5 }, "<")
      .to(slots[2], { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, chips[2], "popIn", "<", { fy: 0.5 });
    knockAt(kid, ">0.1");
    K.act(tl, priv, "popIn", ">-0.4", { fy: 0.5 });
    tl.to(chips.map((c) => c.inner.lastChild), { stroke: "#f7a8c8", duration: 0.4 }, "<");
    B(5);
    // at other times: the door opens and they come and go freely
    tl.to(priv, { opacity: 0, duration: 0.3 }, "<")
      .to(chips, { opacity: 0.35, duration: 0.5 }, "<")
      .to(daySky, { opacity: 1, duration: 0.8 }, "<")
      .to(bd.far, { attr: { fill: "#6f8a6d" }, duration: 0.8 }, "<")
      .to(bd.near, { attr: { fill: "#4b6a52" }, duration: 0.8 }, "<")
      .to(moonNight, { opacity: 0, duration: 0.4 }, "<")
      .to(mq.windows.children, { opacity: 0.25, duration: 0.4 }, "<")
      .to(home.curtain, { opacity: 0, duration: 0.5 }, "<")
      .to(home.door.leafL, { scaleX: 0, transformOrigin: "0% 50%", duration: 0.7, ease: "power2.inOut" }, "<0.3")
      .to(home.door.leafR, { scaleX: 0, transformOrigin: "100% 50%", duration: 0.7, ease: "power2.inOut" }, "<");
    K.act(tl, free, "popIn", ">-0.2", { fy: 0.5 });
    K.act(tl, ok, "popIn", "<0.1", { fy: 0.5 });
    tl.to(kidTag, { opacity: 0, duration: 0.3 }, "<")
      .to(kid, { x: DX - 342, duration: 1.6, ease: "sine.inOut" }, "<0.2")
      .to(kid, { opacity: 0.25, duration: 0.5 }, ">-0.4");
    B(6);
    tl.to([free, ok, chips], { opacity: 0, duration: 0.4 }, "<")
      .from(bk, { opacity: 0, y: 12, duration: 0.6 }, "<0.2")
      .from(D.kids(bk.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.06, duration: 0.25 }, ">");
    K.act(tl, wise, "popIn", "<", { fy: 0.5 });
    K.lesson(s, tl, L("يستأذن الصغار والخدم في أوقات الخصوصية الثلاثة", "Children and helpers ask permission at the three private times"), ">0.1");
  };

  // 24:59 — once grown, ask permission at every time
  A.grownUp = (s, tl, o, ctx) => {
    K.backdrop(s, "dusk", { y: 232, seed: 59 });
    const B = K.beats(s, tl, ctx, [
      [1, 5, "When the children among you reach maturity"],
      [6, 11, "let them ask permission as those before them did"],
      [12, 16, "Thus Allah makes clear to you His verses"],
      [17, 19, "and Allah is Knowing, Wise"],
    ]);
    const home = homeFront(s, 372);
    const DX = home.doorX;
    // the child, and the same person grown up (a gentle cross-fade, no squash)
    const PX = 326;
    const kid = child(s, PX, 230);
    const man = D.person(s, PX, 230, 0.86, { kind: "man", color: "#7fb0a0", cap: "#eef0e0" });
    gsap.set(man, { opacity: 0 });
    // a growth ruler beside them
    const ruler = D.g(s);
    D.el("line", { x1: 282, y1: 230, x2: 282, y2: 138, stroke: "#e9dfc4", "stroke-width": 2 }, ruler);
    for (let i = 0; i <= 9; i++) D.el("line", { x1: 282, y1: 230 - i * 10, x2: i % 2 ? 287 : 291, y2: 230 - i * 10, stroke: "#e9dfc4", "stroke-width": 2 }, ruler);
    const mature = D.el("line", { x1: 274, y1: 152, x2: 360, y2: 152, stroke: C.gold, "stroke-width": 2.5, "stroke-dasharray": "5 4" }, s);
    const matTag = K.tag(s, 232, 157, L("البلوغ", "maturity"), 13, C.gold);
    const kidTag = K.tag(s, PX, 250, L("طفل", "a child"), 12, "#e9dfc4");
    const manTag = K.tag(s, PX, 250, L("بلغ الحُلُم", "now grown up"), 12, C.goldSoft);
    // the grown-ups before them, who always ask
    const elders = [D.person(s, 118, 230, 0.86, { kind: "man", color: "#9d917e", cap: "#e0d6c2" }), D.person(s, 186, 230, 0.86, { kind: "man", color: "#6c7fa8", cap: "#dfe4f0" })];
    const eldTag = K.tag(s, 152, 250, L("الكبار من قبلهم", "the grown-ups before them"), 12, "#e9dfc4");
    const kn = knock(s, DX - 40, 194);
    const ask = D.bubble(s, 300, 122, 96, L("أأدخل؟", "May I come in?"), { h: 30, size: 13, fill: "#2b3566", stroke: C.goldSoft });
    // every time of the day, not only three
    const CX = [128, 236, 344, 452];
    const times = [["Dawn", "moon", L("الفجر", "dawn")], ["Day", "sun", L("النهار", "day")], ["Dusk", "sun", L("المساء", "evening")], ["Night", "moon", L("الليل", "night")]];
    const chips = times.map(([sk, ic, lb], i) => chip(s, CX[i], 86, sk, ic, lb, 100, 36));
    const allT = K.pill(s, 290, 124, L("في كل الأوقات", "at every time"), { size: 13, color: "#bff5ec", stroke: C.teal });
    const bk = D.book(s, 290, 128, 0.5);
    const wise = K.pill(s, 455, 96, L("عليم · حكيم", "Knowing · Wise"), { size: 14, color: C.gold, stroke: C.gold });
    K.alive(s, elders, man);

    B(0);
    tl.from(home, { opacity: 0, duration: 0.5 }, "<")
      .from([ruler, kid], { opacity: 0, duration: 0.5 }, "<0.2")
      .from(kidTag, { opacity: 0, duration: 0.3 }, "<0.2")
      .from([mature, matTag], { opacity: 0, duration: 0.4 }, ">0.1")
      // the child grows: small figure fades out as the grown figure fades in
      .to(kid, { opacity: 0, duration: 1.4, ease: "sine.inOut" }, ">0.3")
      .to(man, { opacity: 1, duration: 1.4, ease: "sine.inOut" }, "<")
      .to(kidTag, { opacity: 0, duration: 0.4 }, "<0.6")
      .from(manTag, { opacity: 0, duration: 0.4 }, ">")
      .to(mature, { stroke: "#ffd36b", "stroke-width": 3.5, duration: 0.3 }, "<");
    B(1);
    tl.to([ruler, mature, matTag], { opacity: 0, duration: 0.4 }, "<")
      .from(elders, { opacity: 0, duration: 0.5, stagger: 0.2 }, "<0.1")
      .from(eldTag, { opacity: 0, duration: 0.3 }, "<0.3");
    K.act(tl, ask, "popIn", ">0.1", { fy: 1 });
    K.act(tl, man, "point", "<0.2", { side: 1, deg: 70, hold: 1 });
    knockTl(tl, kn, "<0.25", 2);
    tl.from(chips, { opacity: 0, y: -8, duration: 0.35, stagger: 0.15 }, "<0.2");
    tl.to(ask, { opacity: 0, duration: 0.3 }, ">-0.2");
    K.act(tl, allT, "popIn", ">", { fy: 0.5 });
    B(2);
    tl.to([chips, allT, ask], { opacity: 0, duration: 0.4 }, "<")
      .from(bk, { opacity: 0, y: 12, duration: 0.6 }, "<0.2")
      .from(D.kids(bk.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.07, duration: 0.25 }, ">");
    B(3);
    K.act(tl, wise, "popIn", "<", { fy: 0.5 });
    tl.to(home.door.back, { fill: "#ffe7a8", duration: 0.5 }, "<");
    K.lesson(s, tl, L("من بلغ يستأذن في كل وقت كالكبار", "Once grown, ask permission at every time, like the adults"), ">0.1");
  };

  // 24:60 — elderly women and the outer garment
  A.elders = (s, tl, o, ctx) => {
    K.backdrop(s, "dusk", { y: 232, seed: 60 });
    const B = K.beats(s, tl, ctx, [
      [1, 7, "Elderly women who no longer hope for marriage"],
      [8, 13, "there is no blame on them to put aside their outer garments"],
      [14, 16, "without displaying adornment"],
      [17, 20, "but to remain modest is better for them"],
      [21, 23, "and Allah is Hearing, Knowing"],
    ]);
    // a room: a low wooden bench to the right
    const WX = 196, S = 0.9;
    const bench = D.g(s);
    D.el("rect", { x: 346, y: 204, width: 92, height: 10, rx: 3, fill: "#8a5a30", stroke: OUT, "stroke-width": 1.4 }, bench);
    D.el("rect", { x: 354, y: 214, width: 8, height: 18, fill: "#6b4528", stroke: OUT, "stroke-width": 1.2 }, bench);
    D.el("rect", { x: 422, y: 214, width: 8, height: 18, fill: "#6b4528", stroke: OUT, "stroke-width": 1.2 }, bench);
    // the elderly woman: khimar and abaya always on; a cane in her hand
    const wom = D.person(s, WX, 230, S, { kind: "woman", color: "#6d5a7a", scarf: "#e4dfe8", skin: "#c99c78" });
    // her outer cloak (jilbab), worn over everything, an opening for the face
    const CLK = "#5a4a86";
    const cloak = D.place(s, WX, 230, S), CG = cloak.inner;
    D.el("path", {
      d: "M0 -98 Q-20 -98 -21 -76 Q-22 -62 -28 -54 Q-35 -38 -35 -4 Q0 2 35 -4 Q35 -38 28 -54 Q22 -62 21 -76 Q20 -98 0 -98 Z M-9.5 -73 A 9.5 11.5 0 1 0 9.5 -73 A 9.5 11.5 0 1 0 -9.5 -73 Z",
      fill: CLK, "fill-rule": "evenodd", stroke: OUT, "stroke-width": 1.6, "stroke-linejoin": "round",
    }, CG);
    D.el("path", { d: "M0 -58 V-6", stroke: D.shade(CLK, 0.7), "stroke-width": 1.4 }, CG);
    D.el("path", { d: "M-24 -50 Q-29 -28 -30 -8", stroke: "#fff", "stroke-width": 2, fill: "none", opacity: 0.18, "stroke-linecap": "round" }, CG);
    D.el("circle", { cx: 17.5, cy: -23, r: 3.8, fill: "#c99c78", stroke: OUT, "stroke-width": 1 }, CG);
    const cn = cane(s, WX + 18, 230, 26);
    const womTag = K.tag(s, WX, 250, L("امرأة كبيرة في السن", "an elderly woman"), 12, "#e9dfc4");
    // past the years of marriage: an hourglass whose sand has run down
    const hg = D.hourglass(s, 112, 170, 0.8);
    const hgTag = K.tag(s, 112, 224, L("لا ترجو نكاحًا", "past marriage"), 12, "#cdbf9c");
    // the folded cloak on the bench
    const folded = D.g(s);
    D.el("rect", { x: 362, y: 190, width: 60, height: 14, rx: 5, fill: CLK, stroke: OUT, "stroke-width": 1.3 }, folded);
    D.el("rect", { x: 368, y: 180, width: 48, height: 11, rx: 5, fill: D.shade(CLK, 1.25), stroke: OUT, "stroke-width": 1.3 }, folded);
    D.el("path", { d: "M372 186 H412 M368 198 H416", stroke: "#8b7aa8", "stroke-width": 1, opacity: 0.6 }, folded);
    const fTag = K.tag(s, 392, 250, L("الجلباب", "the outer cloak"), 12, "#d9c9f0");
    const noBlame = K.pill(s, 392, 136, L("لا حرج", "no blame"), { size: 14, color: "#bff5ec", stroke: C.teal });
    const okM = K.mark(s, 450, 136, true, 0.8);
    // adornment stays hidden: a closed jewel box beside the bench
    const box = D.place(s, 480, 232);
    D.el("rect", { x: -22, y: -20, width: 44, height: 20, rx: 4, fill: "#7a4a2c", stroke: OUT, "stroke-width": 1.4 }, box.inner);
    D.el("path", { d: "M-24 -20 Q0 -34 24 -20 Z", fill: "#8f5a36", stroke: OUT, "stroke-width": 1.4 }, box.inner);
    D.el("rect", { x: -4, y: -15, width: 8, height: 8, rx: 2, fill: C.gold }, box.inner);
    const shut = K.mark(s, 480, 178, true, 0.7);
    const noShow = K.tag(s, 452, 250, L("بلا إظهار زينة", "no adornment shown"), 12, "#f2d38a");
    // modesty is better
    const bm = K.beam(s, WX, 58, 232, 30, 130, 0.3);
    const better = K.pill(s, 300, 96, L("والتعفّف خيرٌ لهن", "modesty is better for them"), { size: 15, color: "#fff1c4", stroke: C.gold, fill: "rgba(40,28,10,.88)" });
    const hear = K.pill(s, 392, 136, L("سميع · عليم", "Hearing · Knowing"), { size: 14, color: C.goldSoft });

    gsap.set(bm, { opacity: 0 });
    B(0);
    tl.from([wom, cloak, cn], { opacity: 0, duration: 0.6 }, "<")
      .from(womTag, { opacity: 0, duration: 0.3 }, "<0.3")
      .from(hg, { opacity: 0, duration: 0.4 }, "<")
      .fromTo(hg.top, { scaleY: 1 }, { scaleY: 0.15, transformOrigin: "50% 100%", duration: 1.4, ease: "none" }, ">")
      .fromTo(hg.bot, { scaleY: 0.3 }, { scaleY: 1, transformOrigin: "50% 100%", duration: 1.4, ease: "none" }, "<")
      .from(hgTag, { opacity: 0, duration: 0.3 }, "<0.4");
    B(1);
    // the cloak is set aside, folded on the bench; her khimar and abaya stay on
    tl.from(bench, { opacity: 0, duration: 0.4 }, "<")
      .to(cloak, { opacity: 0, duration: 0.9, ease: "sine.inOut" }, "<0.2")
      .from(folded, { opacity: 0, x: -40, duration: 1, ease: "sine.inOut" }, "<0.3")
      .from(fTag, { opacity: 0, duration: 0.3 }, ">-0.2");
    K.act(tl, noBlame, "popIn", ">0.1", { fy: 0.5 });
    K.act(tl, okM, "popIn", "<0.15", { fy: 0.5 });
    B(2);
    tl.to(fTag, { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, box, "dropIn", "<0.1", { h: 40 });
    K.act(tl, shut, "popIn", ">", { fy: 0.5 });
    tl.from(noShow, { opacity: 0, duration: 0.3 }, "<");
    B(3);
    // yet modesty is better: the cloak goes back on, and light falls on her
    tl.to([noBlame, okM, shut, noShow, hgTag], { opacity: 0, duration: 0.3 }, "<")
      .to(folded, { opacity: 0, x: -40, duration: 0.8, ease: "sine.inOut" }, "<0.1")
      .to(cloak, { opacity: 1, duration: 0.9, ease: "sine.inOut" }, "<0.3")
      .to(bm, { opacity: 1, duration: 0.8 }, "<0.2");
    K.act(tl, better, "popIn", ">-0.3", { fy: 0.5 });
    K.sparkle(s, tl, WX, 120, "<0.2", { color: C.goldSoft });
    B(4);
    K.act(tl, hear, "popIn", "<", { fy: 0.5 });
    K.lesson(s, tl, L("الحياء والستر خير في كل عمر", "Modesty and covering are better at every age"), ">0.1");
  };

  // 24:61 — no blame on those with excuses; eating in relatives' houses; greeting with salam
  A.sharedMeal = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 61 });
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
    const S = 0.84;
    // the three with an excuse: shown with dignity, each with what helps them
    const blind = D.person(s, 150, 230, S, { kind: "man", color: "#8a9ac0", cap: "#eef0fb" });
    D.el("path", { d: "M18 -24 L44 0", stroke: "#f4f4f4", "stroke-width": 3.2, "stroke-linecap": "round" }, blind.inner);
    D.el("path", { d: "M39 -4.5 L44 0", stroke: C.red, "stroke-width": 3.4, "stroke-linecap": "round" }, blind.inner);
    const lame = D.person(s, 300, 230, S, { kind: "man", color: "#a08b6a", cap: "#efe6d2" });
    D.el("path", { d: "M24 -50 L30 0 M18 -51 H30 M24 -24 H31", stroke: "#b07a44", "stroke-width": 3.4, "stroke-linecap": "round", fill: "none" }, lame.inner);
    const sick = D.person(s, 450, 230, S, { kind: "woman", color: "#5f7a8e", scarf: "#e3ecf2" });
    D.el("path", { d: "M-24 -56 Q0 -66 24 -56 L28 -18 Q0 -12 -28 -18 Z", fill: "#b9685e", stroke: OUT, "stroke-width": 1.4, "stroke-linejoin": "round" }, sick.inner);
    D.el("path", { d: "M-25 -34 Q0 -28 25 -34 M-26 -26 Q0 -20 26 -26", stroke: "#f2d0a6", "stroke-width": 2, fill: "none", opacity: 0.8 }, sick.inner);
    gsap.set(sick.head, { rotation: 10, y: 2, transformOrigin: "50% 100%" });
    const trio = [blind, lame, sick];
    const exTags = [L("الأعمى", "the blind"), L("الأعرج", "the lame"), L("المريض", "the sick")].map((t, i) => K.tag(s, 150 + i * 150, 250, t, 13, C.cream));
    const exOk = [0, 1, 2].map((i) => K.mark(s, 150 + i * 150, 116, true, 0.85));
    const noHaraj = K.pill(s, 300, 82, L("لا حرج عليهم", "no blame on them"), { size: 13, color: "#bff5ec", stroke: C.teal });
    // houses: your own, then six more in two rows
    const mine = D.house(s, 124, 232, 1.05);
    const mineTag = K.tag(s, 124, 250, L("بيوتكم", "your houses"), 12.5, C.goldSoft);
    const food = dish(s, 124, 142, 1);
    const GX = [250, 362, 474], GY = [140, 218];
    const relSpec = [
      [L("الآباء والأمهات", "parents")], [L("الإخوة والأخوات", "brothers, sisters")], [L("الأعمام والعمات", "father's siblings")],
      [L("الأخوال والخالات", "mother's siblings")], [L("ما ملكتم مفاتحه", "keys you hold")], [L("بيت الصديق", "a friend's house")],
    ];
    const rel = relSpec.map(([lb], i) => {
      const g = D.g(s);
      const x = GX[i % 3], y = GY[Math.floor(i / 3)];
      D.el("ellipse", { cx: x, cy: y + 1, rx: 36, ry: 5, fill: "#2a3670", stroke: "rgba(255,226,170,.16)", "stroke-width": 1.5 }, g);
      const h = D.house(g, x, y, 0.55, { wall: i < 4 ? "#b8935f" : "#c2a070" });
      const t = K.tag(g, x, y + 14, lb, 12, "#e9dfc4");
      g.h = h; g.t = t;
      return g;
    });
    const kk = key(rel[4], GX[1] + 34, GY[1] - 50, 1);
    const fh = D.heart(rel[5], GX[2] + 34, GY[1] - 48, 0.55, C.rose);
    // a meal: together, then apart
    const guest = D.person(s, 0, 230, S, { kind: "woman", color: "#7a5a8e", scarf: "#e8dcef" });
    const eaters = [blind, lame, sick, guest];
    const TX = [195, 265, 335, 405], AX = [104, 232, 368, 496];
    const cloth = D.el("rect", { x: 168, y: 234, width: 264, height: 16, rx: 6, fill: "#9a3d3d", stroke: OUT, "stroke-width": 1.4 }, s);
    const bigDish = dish(s, 300, 238, 1.3);
    const small = D.g(s);
    AX.forEach((x) => dish(small, x, 248, 0.62));
    const togT = K.pill(s, 300, 96, L("جميعًا", "together"), { size: 14, color: C.goldSoft });
    const togOk = K.mark(s, 356, 96, true, 0.75);
    const apT = K.pill(s, 300, 96, L("أو أشتاتًا", "or apart"), { size: 14, color: C.goldSoft });
    const apOk = K.mark(s, 360, 96, true, 0.75);
    // greeting on entering
    const gh = D.house(s, 410, 232, 1.4);
    const salam = D.bubble(s, 262, 118, 150, L("السلام عليكم", "Peace be upon you"), { h: 36, size: 15, fill: "#3a2c10", stroke: C.gold, color: "#fff1c4" });
    const blessed = K.pill(s, 300, 78, L("تحية من عند الله مباركة طيبة", "a greeting from Allah, blessed and good"), { size: 13, color: "#bff5ec", stroke: C.teal });
    gsap.set(guest, { opacity: 0 });
    K.alive(s, guest);

    B(0);
    tl.from(blind, { opacity: 0, duration: 0.5 }, "<")
      .from(exTags[0], { opacity: 0, duration: 0.3 }, "<0.2");
    K.act(tl, exOk[0], "popIn", ">0.2", { fy: 0.5 });
    B(1);
    tl.from(lame, { opacity: 0, duration: 0.5 }, "<")
      .from(exTags[1], { opacity: 0, duration: 0.3 }, "<0.2");
    K.act(tl, exOk[1], "popIn", ">0.2", { fy: 0.5 });
    B(2);
    tl.from(sick, { opacity: 0, duration: 0.5 }, "<")
      .from(exTags[2], { opacity: 0, duration: 0.3 }, "<0.2");
    K.act(tl, exOk[2], "popIn", ">0.2", { fy: 0.5 });
    K.act(tl, noHaraj, "popIn", ">0.1", { fy: 0.5 });
    B(3);
    tl.to([trio, exTags, exOk, noHaraj], { opacity: 0, duration: 0.4 }, "<")
      .from(mine, { opacity: 0, duration: 0.5 }, "<0.3")
      .from(mineTag, { opacity: 0, duration: 0.3 }, "<0.2")
      .to(mine.win, { opacity: 1, duration: 0.4 }, "<");
    K.act(tl, food, "popIn", ">0.1", { fy: 0.5 });
    B(4);
    tl.from(rel.slice(0, 4), { opacity: 0, y: 10, stagger: 0.3, duration: 0.45 }, "<")
      .to(rel.slice(0, 4).map((g) => g.h.win), { opacity: 1, stagger: 0.3, duration: 0.3 }, "<0.3");
    B(5);
    tl.from(rel.slice(4), { opacity: 0, y: 10, stagger: 0.4, duration: 0.45 }, "<")
      .to(rel.slice(4).map((g) => g.h.win), { opacity: 1, stagger: 0.4, duration: 0.3 }, "<0.3");
    K.sparkle(s, tl, GX[2] + 30, GY[1] - 44, ">", { color: C.rose, n: 5, r: 16 });
    const t6 = B(6);
    tl.to([mine, mineTag, food, rel], { opacity: 0, duration: 0.4 }, t6);
    const home0 = [150, 300, 450, 0];
    eaters.forEach((p, i) => tl.set(p, { x: TX[i] - home0[i] }, t6 + 0.4));
    tl.from([cloth, bigDish], { opacity: 0, duration: 0.4 }, t6 + 0.4)
      .to(eaters, { opacity: 1, duration: 0.5, stagger: 0.1 }, "<0.1");
    K.act(tl, togT, "popIn", ">", { fy: 0.5 });
    K.act(tl, togOk, "popIn", "<0.15", { fy: 0.5 });
    // …then each one eats on their own: a slow move apart, a dish each
    tl.to([togT, togOk, cloth, bigDish], { opacity: 0, duration: 0.4 }, ">0.6");
    const tA = tl.duration();
    eaters.forEach((p, i) => tl.to(p, { x: AX[i] - home0[i], duration: 1.4, ease: "sine.inOut" }, tA));
    tl.from(D.kids(small), { opacity: 0, duration: 0.4, stagger: 0.1 }, ">-0.2");
    K.act(tl, apT, "popIn", "<", { fy: 0.5 });
    K.act(tl, apOk, "popIn", "<0.15", { fy: 0.5 });
    const t7 = B(7);
    tl.to([apT, apOk, small, eaters], { opacity: 0, duration: 0.4 }, t7)
      .set(guest, { x: 300 }, t7 + 0.45)
      .from(gh, { opacity: 0, duration: 0.5 }, t7 + 0.3)
      .to(guest, { opacity: 1, duration: 0.5 }, t7 + 0.5)
      .to(gh.win, { opacity: 1, duration: 0.4 }, "<0.2")
      .to(gh.door, { scaleX: 0.12, transformOrigin: "0% 50%", duration: 0.7 }, ">");
    K.act(tl, salam, "popIn", "<0.3", { fy: 1 });
    K.act(tl, guest, "point", "<", { side: 1, deg: 40 });
    K.act(tl, blessed, "popIn", ">0.2", { fy: 0.5 });
    K.sparkle(s, tl, 262, 100, "<0.2", { color: C.goldSoft });
    K.lesson(s, tl, L("لا حرج على أهل الأعذار، ونسلّم إذا دخلنا البيوت", "No blame on those with excuses; greet with salam when you enter"), ">0.2");
  };

  A.threeTimes.tall = A.grownUp.tall = A.elders.tall = A.sharedMeal.tall = true;
})();
