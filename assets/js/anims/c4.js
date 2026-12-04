// Chapter 4 (ayat 35–40): the Verse of Light, the houses of remembrance, and the two
// parables of the deeds of disbelief (a mirage, and darkness upon darkness).
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;

  // a plain glowing sun disk (no rays)
  function sunDisk(p, x, y, r = 18, color = "#ffe08a") {
    const grp = D.place(p, x, y), G = grp.inner;
    D.glow(G, 0, 0, r * 3, "Gold", 0.75);
    grp.disk = D.el("circle", { r, fill: color }, G);
    return grp;
  }
  // a simple open eye; grp.pupil moves
  function eyeOpen(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-34 0 Q0 -26 34 0 Q0 26 -34 0 Z", fill: "#f4ecd8", stroke: C.gold, "stroke-width": 2 }, G);
    const pupil = D.g(G);
    D.el("circle", { r: 9, fill: "#3a2a1a" }, pupil);
    D.el("circle", { cx: -3, cy: -3, r: 2.5, fill: "#fff" }, pupil);
    grp.pupil = pupil;
    return grp;
  }
  function stall(p, x, y) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("rect", { x: -40, y: -40, width: 80, height: 40, fill: "#8a6a44" }, G);
    D.el("path", { d: "M-46 -40 L-40 -70 H40 L46 -40 Z", fill: "#b84a4a" }, G);
    D.el("path", { d: "M-40 -70 H40 M-26 -70 L-30 -40 M0 -70 V-40 M26 -70 L30 -40", stroke: "#f4dcae", "stroke-width": 1.2, opacity: 0.6 }, G);
    const coins = D.g(G);
    for (let i = 0; i < 3; i++) D.coin(coins, -20 + i * 20, -48, 6);
    grp.coins = coins;
    return grp;
  }

  // the lamp of the Verse of Light, as a rig: a hanging oil dish with its flame, then the glass around it
  function mishkatLamp(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    const halo = D.glow(G, 0, 0, 80, "Gold", 0);
    const core = D.glow(G, 0, 0, 34, "White", 0);
    const body = D.g(G);
    D.el("line", { x1: 0, y1: -62, x2: 0, y2: -22, stroke: C.gold, "stroke-width": 1.6, "stroke-dasharray": "3 2" }, body);
    const flame = D.el("path", { d: "M0 4 Q-6 -5 0 -17 Q6 -5 0 4 Z", fill: "#fffbe8" }, body);
    D.el("path", { d: "M-18 4 Q0 22 18 4 Z", fill: "url(#brass)", stroke: D.OUT, "stroke-width": 1.4 }, body);
    D.el("path", { d: "M-15 5 Q0 13 15 5", fill: "#e0a530", opacity: 0.9 }, body);
    const oilGlow = D.glow(body, 0, 6, 30, "Gold", 0);
    const glass = D.g(body);
    D.el("path", { d: "M-9 -22 Q-28 -10 -24 8 Q-16 24 0 24 Q16 24 24 8 Q28 -10 9 -22 Z", fill: "#fff6dc", "fill-opacity": 0.38, stroke: C.goldSoft, "stroke-width": 1.5 }, glass);
    D.el("path", { d: "M-16 -8 Q-19 2 -14 12", stroke: "#fff", "stroke-width": 2.5, "stroke-linecap": "round", fill: "none", opacity: 0.6 }, glass);
    D.el("path", { d: "M-10 -22 H10 L13 -28 H-13 Z", fill: "url(#brass)", stroke: D.OUT, "stroke-width": 1.2 }, glass);
    Object.assign(grp, { halo, core, body, flame, glass, oilGlow });
    return grp;
  }

  // 24:35 — the Verse of Light, told with a camera moving through the parable
  A.lightVerse = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 35, stars: 55 });
    const B = K.beats(s, tl, ctx, [
      [1, 4, "Allah is the Light of the heavens and the earth."],
      [5, 9, "His light is like a niche in which is a lamp;"],
      [10, 12, "the lamp is in glass;"],
      [13, 16, "the glass is like a brilliant, pearly star,"],
      [17, 25, "lit from a blessed olive tree, neither of the east nor of the west,"],
      [26, 32, "whose oil would almost glow even if no fire touched it."],
      [33, 35, "Light upon light."],
      [36, 40, "Allah guides to His light whom He wills."],
      [41, 48, "Allah sets forth parables for people; Allah knows all things."],
    ]);
    // light over the heavens and the earth
    const heavens = D.el("rect", { x: -20, y: -20, width: 640, height: 200, fill: C.goldSoft, opacity: 0 }, s);
    const earth = D.el("rect", { x: -20, y: 222, width: 640, height: 100, fill: C.goldSoft, opacity: 0 }, s);
    // light pours down over everything (falling light only: no circle, no rays)
    const pour = K.beam(s, 300, 62, 236, 380, 640, 0.42);
    // the earth: homes and trees that the light reaches, their windows lighting up
    const land = D.g(s);
    const homes = [[128, 0.62], [472, 0.62]].map(([x, sc]) => D.house(land, x, 234, sc));
    [[222, 0.6], [378, 0.6]].forEach(([x, sc]) => D.tree(land, x, 234, sc));
    const hTag = K.pill(s, 300, 108, L("نورُ السماوات", "the light of the heavens"), { size: 14, color: C.goldSoft });
    const eTag = K.pill(s, 300, 262, L("ونورُ الأرض", "and of the earth"), { size: 14, color: C.goldSoft });
    // the wall with its niche
    const wall = D.el("rect", { x: 76, y: 34, width: 188, height: 212, rx: 6, fill: "#2b2140", stroke: D.OUT, "stroke-width": 2 }, s);
    const nicheD = "M122 236 V114 Q122 74 170 58 Q218 74 218 114 V236 Z";
    const niche = D.el("path", { d: nicheD, fill: "#0d0a18" }, s);
    const nicheLine = D.el("path", { d: nicheD, fill: "none", stroke: C.gold, "stroke-width": 2.5 }, s);
    const nTag = K.tag(s, 170, 212, L("مشكاة: كوّة في الجدار", "a niche in the wall"), 12, C.goldSoft);
    // the light layers that will pour down in the niche
    const beamOil = K.beam(s, 170, 140, 236, 30, 92, 0.28);
    const beamFire = K.beam(s, 170, 140, 236, 14, 52, 0.36, "#fff6dc");
    const lamp = mishkatLamp(s, 170, 128, 1);
    const lTag = K.tag(s, 170, 172, L("مصباح", "a lamp"), 12, C.cream);
    const gTag = K.tag(s, 170, 186, L("في زجاجة", "in glass"), 12, C.cream);
    const sTag = K.pill(s, 236, 112, L("كأنها كوكب دُرّي", "like a pearly star"), { size: 12, color: "#fffbe8" });
    // the olive tree, the sun that reaches it all day
    const tree = D.tree(s, 400, 234, 0.8, "olive");
    const tTag = K.tag(s, 400, 250, L("زيتونة مباركة", "a blessed olive tree"), 12, "#dfe8b0");
    const sun = D.place(s, 320, 150);
    D.glow(sun.inner, 0, 0, 40, "Gold", 0.8);
    D.el("circle", { r: 13, fill: "#ffd36b", stroke: D.OUT, "stroke-width": 1.2 }, sun.inner);
    const east = K.pill(s, 322, 210, L("لا شرقية", "not of the east"), { size: 12 });
    const west = K.pill(s, 478, 210, L("ولا غربية", "nor of the west"), { size: 12 });
    // oil glowing by itself; then the flame lights it
    const oTag = K.pill(s, 170, 186, L("زيتها يكاد يضيء بلا نار", "its oil almost glows by itself"), { size: 12 });
    const loTag = K.tag(s, 248, 150, L("نور الزيت", "light of the oil"), 12, C.goldSoft);
    const lfTag = K.tag(s, 248, 132, L("نور النار", "light of the flame"), 12, "#fff6dc");
    // guidance: a path of light to a home
    const home = D.house(s, 500, 234, 0.62);
    const path = "M206 232 C 290 214, 370 250, 478 232";
    const pathLine = D.el("path", { d: path, fill: "none", stroke: C.goldSoft, "stroke-width": 2.5, "stroke-dasharray": "2 7", "stroke-linecap": "round" }, s);
    const walker = D.lantern(s, 206, 220, 0.44);
    const guide = K.tag(s, 430, 108, L("يهدي الله لنوره من يشاء", "guided to His light"), 12, C.goldSoft);
    K.alive(s, tree, walker);

    gsap.set([wall, niche, nicheLine, tree, home, pathLine, sun], { opacity: 0 });
    B(0);
    tl.from(pour, { opacity: 0, duration: 1.2, ease: "sine.out" }, "<")
      .to(heavens, { opacity: 0.22, duration: 1.1, ease: "sine.out" }, "<")
      .from(hTag, { opacity: 0, y: 8, duration: 0.5 }, "<0.3");
    K.sparkle(s, tl, 300, 150, "<0.2", { n: 9, r: 90 });
    tl.from(land, { opacity: 0.35, duration: 0.8 }, "<0.3")
      .to(earth, { opacity: 0.16, duration: 1, ease: "sine.out" }, "<")
      .to(homes.map((h) => h.win), { opacity: 1, duration: 0.4, stagger: 0.25 }, "<0.3")
      .from(eTag, { opacity: 0, y: 8, duration: 0.5 }, "<");
    B(1);
    tl.to([heavens, earth], { opacity: 0.05, duration: 1 }, "<")
      .to([hTag, eTag, pour, land], { opacity: 0, duration: 0.4 }, "<");
    tl.to([wall, niche], { opacity: 1, duration: 0.6 }, "<")
      .to(nicheLine, { opacity: 1, duration: 0.1 }, "<");
    D.drawIn(tl, nicheLine, 1, "<");
    K.camera(tl, s, { x: 170, y: 140, zoom: 1.75 }, "<0.2", 1.2);
    tl.from(nTag, { opacity: 0, duration: 0.4 }, ">-0.4");
    gsap.set(lamp.glass, { opacity: 0 });
    K.act(tl, lamp, "dropIn", ">", { h: 70 });
    K.act(tl, lamp, "swing", ">", { deg: 9, dur: 1.8 });
    tl.from(lTag, { opacity: 0, duration: 0.4 }, "<");
    B(2);
    tl.to(lamp.glass, { opacity: 1, duration: 0.01 }, "<");
    K.act(tl, lamp.glass, "popIn", "<", { fy: 0.5 });
    tl.from(gTag, { opacity: 0, duration: 0.4 }, "<0.3");
    B(3);
    tl.to(lamp.core, { opacity: 1, duration: 0.4 }, "<")
      .to(lamp.halo, { opacity: 0.9, duration: 0.6 }, "<")
      .to(lamp.core, { scale: 1.8, transformOrigin: "50% 50%", duration: 0.35, yoyo: true, repeat: 3, ease: "sine.inOut" }, ">")
      .to([lTag, gTag], { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, sTag, "popIn", "<", { fy: 0.5 });
    K.sparkle(s, tl, 170, 128, "<0.2", { n: 10, r: 40, color: "#fffbe8" });
    B(4);
    tl.to([sTag, nTag], { opacity: 0, duration: 0.3 }, "<");
    K.camera(tl, s, { x: 400, y: 165, zoom: 1.45 }, "<", 1.2);
    tl.to(tree, { opacity: 1, duration: 0.01 }, "<");
    K.act(tl, tree, "popIn", "<0.3");
    tl.from(tTag, { opacity: 0, duration: 0.4 }, ">-0.2");
    tl.to(sun, { opacity: 1, duration: 0.3 }, ">");
    K.act(tl, east, "popIn", "<", { fy: 0.5 });
    K.act(tl, sun, "glide", "<", { path: "M0,0 Q80,-70 160,0", dur: 2.4, dx: 160 });
    K.act(tl, west, "popIn", ">-0.4", { fy: 0.5 });
    tl.to(tree.fruits, { fill: "#c9b13a", duration: 0.5 }, "<");
    K.sparkle(s, tl, 400, 140, "<", { color: "#dfe8b0" });
    B(5);
    tl.to([east, west, tTag, sun], { opacity: 0, duration: 0.3 }, "<");
    K.camera(tl, s, { x: 170, y: 140, zoom: 2.1 }, "<", 1.1);
    tl.to(lamp.flame, { opacity: 0, duration: 0.4 }, "<")
      .to([lamp.core, lamp.halo], { opacity: 0.1, duration: 0.4 }, "<")
      .to(lamp.oilGlow, { opacity: 1, duration: 0.8 }, ">")
      .to(lamp.oilGlow, { scale: 1.35, transformOrigin: "50% 50%", duration: 0.4, yoyo: true, repeat: 3, ease: "sine.inOut" }, ">");
    K.act(tl, oTag, "popIn", "<", { fy: 0.5 });
    B(6);
    tl.to(oTag, { opacity: 0, duration: 0.3 }, "<");
    K.camera(tl, s, { x: 190, y: 150, zoom: 1.5 }, "<", 1);
    tl.from(beamOil, { opacity: 0, scaleY: 0, transformOrigin: "50% 0%", duration: 0.8 }, "<0.2")
      .from(loTag, { opacity: 0, x: -8, duration: 0.4 }, "<0.4")
      .to(lamp.flame, { opacity: 1, duration: 0.3 }, ">0.2")
      .to([lamp.core, lamp.halo], { opacity: 1, duration: 0.5 }, "<")
      .from(beamFire, { opacity: 0, scaleY: 0, transformOrigin: "50% 0%", duration: 0.8 }, "<0.1")
      .from(lfTag, { opacity: 0, x: -8, duration: 0.4 }, "<0.4");
    B(7);
    tl.to([loTag, lfTag], { opacity: 0, duration: 0.3 }, "<");
    K.camera(tl, s, { zoom: 1 }, "<", 1.1);
    tl.to([home, pathLine], { opacity: 1, duration: 0.5 }, "<0.4");
    D.drawIn(tl, pathLine, 1, "<");
    K.act(tl, walker, "popIn", ">-0.3");
    K.act(tl, walker, "glide", ">", { path: "M0,0 C84,-18 164,18 272,0", dur: 2.2, dx: 272 });
    tl.from(guide, { opacity: 0, duration: 0.4 }, "<0.5")
      .to(home.win, { opacity: 1, duration: 0.4 }, ">-0.2");
    K.act(tl, walker, "cheer", ">", { h: 18 });
    K.sparkle(s, tl, 513, 200, "<");
    B(8);
    tl.to(heavens, { opacity: 0.1, duration: 1 }, "<");
    K.lesson(s, tl, L("مثلٌ لنور الإيمان والقرآن في قلب المؤمن", "A parable of the light of faith and the Quran in a believer's heart"), "<0.3");
  };

  A.lightVerse.tall = true;

  // ---- local helpers for ayat 36–40 ----
  const MEN = [["#d9ccae", "#f4ecd8"], ["#b8d0c8", "#eef4f1"], ["#e0c38c", "#fff6dc"], ["#cdb8d8", "#f1ebf5"], ["#9db0cf", "#e9eef8"], ["#c9a98a", "#f4ecd8"]];
  const man = (p, x, y, sc, i) => D.person(p, x, y, sc, { kind: "man", color: MEN[i % MEN.length][0], cap: MEN[i % MEN.length][1] });
  // hands raised calmly (takbir, du'a, gratitude) and lowered again
  const raise = (tl, ps, pos, deg = 150, dur = 0.9) =>
    tl.to(ps.map((p) => p.armL), { rotation: deg, transformOrigin: "50% 6%", duration: dur, ease: "sine.inOut" }, pos)
      .to(ps.map((p) => p.armR), { rotation: -deg, transformOrigin: "50% 6%", duration: dur, ease: "sine.inOut" }, "<");
  const lower = (tl, ps, pos, dur = 0.7) => tl.to(ps.flatMap((p) => [p.armL, p.armR]), { rotation: 0, duration: dur, ease: "sine.inOut" }, pos);

  // a mosque with three open arches, so the people inside are seen. Base at (x, y).
  // Rig: walls, dome, minaret, lits (the warm inside of each arch), lamps (one lantern per arch)
  function mosqueHall(p, x, y) {
    const grp = D.place(p, x, y), G = grp.inner;
    const minaret = D.g(G);
    D.el("rect", { x: 160, y: -142, width: 18, height: 142, fill: "#e6d6b4", stroke: D.OUT, "stroke-width": 1.5 }, minaret);
    D.el("rect", { x: 155, y: -112, width: 28, height: 7, rx: 2, fill: "#c9a06a", stroke: D.OUT, "stroke-width": 1.2 }, minaret);
    D.el("path", { d: "M157 -142 L169 -164 L181 -142 Z", fill: "#3f7a6a", stroke: D.OUT, "stroke-width": 1.3 }, minaret);
    D.el("path", { d: "M166 -130 V-122 Q169 -126 172 -122 V-130 Z", fill: "#3a2a1a" }, minaret);
    const dome = D.g(G);
    D.el("rect", { x: -40, y: -116, width: 80, height: 10, fill: "#e6d6b4", stroke: D.OUT, "stroke-width": 1.3 }, dome);
    D.el("path", { d: "M-50 -114 Q-54 -150 0 -158 Q54 -150 50 -114 Z", fill: "#3f7a6a", stroke: D.OUT, "stroke-width": 1.6 }, dome);
    D.el("path", { d: "M-34 -124 Q-34 -144 -10 -151", stroke: "#fff", "stroke-width": 3, "stroke-linecap": "round", fill: "none", opacity: 0.3 }, dome);
    D.el("path", { d: "M-3 -170 A 5 5 0 1 0 4 -162 A 4 4 0 1 1 -3 -170 Z", fill: C.gold }, dome);
    D.el("line", { x1: 0, y1: -158, x2: 0, y2: -163, stroke: C.gold, "stroke-width": 2 }, dome);
    const walls = D.g(G);
    D.el("rect", { x: -150, y: -100, width: 300, height: 100, fill: "#efe2c4", stroke: D.OUT, "stroke-width": 1.8 }, walls);
    D.el("rect", { x: 104, y: -99, width: 45, height: 98, fill: "#d9c49c", opacity: 0.6 }, walls);
    D.el("rect", { x: -156, y: -108, width: 312, height: 10, rx: 2, fill: "#c9a06a", stroke: D.OUT, "stroke-width": 1.4 }, walls);
    const lits = [], lamps = [];
    [-95, 0, 95].forEach((cx) => {
      const d = `M${cx - 33} 0 V-54 Q${cx - 33} -84 ${cx} -90 Q${cx + 33} -84 ${cx + 33} -54 V0 Z`;
      D.el("path", { d, fill: "#2e2338" }, walls);
      lits.push(D.el("path", { d, fill: "#ffe3a0", opacity: 0 }, walls));
      D.el("path", { d, fill: "none", stroke: "#a77d4a", "stroke-width": 4 }, walls);
      D.el("path", { d, fill: "none", stroke: D.OUT, "stroke-width": 1.4 }, walls);
    });
    [-95, 0, 95].forEach((cx) => {
      const l = D.lantern(walls, cx, -66, 0.26);
      l.halo.setAttribute("opacity", 0); l.flame.setAttribute("opacity", 0.25);
      lamps.push(l);
    });
    Object.assign(grp, { walls, dome, minaret, lits, lamps });
    return grp;
  }

  // ---------- 24:36 — the mosques, where His name is remembered morning and evening ----------
  A.mosques = (s, tl, o, ctx) => {
    const bd = K.backdrop(s, "dawn", { y: 232, seed: 36 });
    // the morning and evening skies wait under the land layers
    const day = D.sky(s, "Day"), dusk = D.sky(s, "Dusk");
    s.insertBefore(day, bd.far); s.insertBefore(dusk, bd.far);
    gsap.set([day, dusk], { opacity: 0 });
    const sunM = sunDisk(s, 104, 150, 15, "#fff1b0");
    const sunE = sunDisk(s, 500, 150, 15, "#ffb070");
    s.insertBefore(sunM.parentNode, bd.far); s.insertBefore(sunE.parentNode, bd.far);
    const B = K.beats(s, tl, ctx, [
      [1, 6, "In houses which Allah ordered to be raised"],
      [7, 9, "and His name to be remembered in them,"],
      [10, 12, "He is glorified in them"],
      [13, 14, "in the mornings and the evenings."],
    ]);
    const m = mosqueHall(s, 300, 232);
    const mTag = K.pill(s, 300, 256, L("بيوت الله: المساجد", "the houses of Allah: the mosques"), { size: 12.5, color: C.goldSoft });
    // men standing calmly inside, two in each arch
    const men = [-111, -79, -16, 16, 79, 111].map((dx, i) => man(s, 300 + dx, 230, 0.56, i));
    const name = K.pill(s, 158, 98, L("يُذكر فيها اسم الله", "Allah's name is remembered"), { size: 12, color: C.goldSoft, max: 176 });
    const tas = K.pill(s, 158, 98, L("سبحان الله", "Glory be to Allah"), { size: 12.5, color: C.goldSoft });
    const tM = K.tag(s, 104, 190, L("صباحًا", "morning"), 12, "#fff6d6");
    const tE = K.tag(s, 500, 190, L("مساءً", "evening"), 12, "#ffe0b8");
    K.alive(s, men, m.lamps);

    B(0);
    // the house of Allah is raised: walls go up, then the dome and the minaret
    tl.from(m.walls, { scaleY: 0, transformOrigin: "50% 100%", duration: 1.1, ease: "power2.out" }, "<");
    tl.from(m.minaret, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.8, ease: "power2.out" }, ">-0.3");
    K.act(tl, m.dome, "popIn", "<0.2");
    tl.from(mTag, { opacity: 0, y: 6, duration: 0.4 }, ">-0.2");
    B(1);
    // the lamps are lit inside and the men stand in remembrance
    tl.to(m.lits, { opacity: 0.75, duration: 0.6, stagger: 0.2 }, "<")
      .to(m.lamps.map((l) => l.halo), { opacity: 0.7, duration: 0.5, stagger: 0.2 }, "<")
      .to(m.lamps.map((l) => l.flame), { opacity: 1, duration: 0.3, stagger: 0.2 }, "<")
      .from(men, { opacity: 0, duration: 0.5, stagger: 0.12 }, "<0.3")
      .from(name, { opacity: 0, y: 6, duration: 0.4 }, ">-0.3");
    B(2);
    // glorification: hands raised calmly, soft light rises out of the arches
    tl.to(name, { opacity: 0, duration: 0.3 }, "<");
    raise(tl, men, "<0.1");
    tl.from(tas, { opacity: 0, y: 6, duration: 0.4 }, "<0.3");
    [205, 300, 395].forEach((x, i) => K.sparkle(s, tl, x, 150, i ? "<0.2" : ">-0.3", { n: 6, r: 30, color: C.goldSoft }));
    lower(tl, men, ">0.2");
    B(3);
    // the morning: the sky turns to day and the sun rises on the left…
    tl.to(tas, { opacity: 0, duration: 0.3 }, "<")
      .to(day, { opacity: 1, duration: 0.8 }, "<")
      .from(sunM, { opacity: 0, y: 40, duration: 0.9 }, "<")
      .from(tM, { opacity: 0, duration: 0.3 }, ">-0.2");
    // …and the evening: dusk comes and the sun sets on the right
    tl.to(dusk, { opacity: 1, duration: 1.1 }, ">0.5")
      .to([sunM, tM], { opacity: 0, duration: 0.6 }, "<")
      .from(sunE, { opacity: 0, y: -30, duration: 1 }, "<0.3")
      .from(tE, { opacity: 0, duration: 0.3 }, ">-0.2");
  };

  // ---------- 24:37 — men whom trade does not distract ----------
  A.tradeVsPrayer = (s, tl, o, ctx) => {
    K.backdrop(s, "day", { y: 232, seed: 37 });
    const B = K.beats(s, tl, ctx, [
      [1, 6, "Men whom neither trade nor sale distracts"],
      [7, 9, "from remembering Allah,"],
      [10, 11, "establishing prayer"],
      [12, 13, "and giving zakah."],
      [14, 19, "They fear a Day when hearts and eyes will turn about."],
    ]);
    // the market on the left, the mosque on the right, the men between them
    const st1 = stall(s, 120, 232), st2 = stall(s, 208, 232);
    const tTrade = K.tag(s, 120, 250, L("تجارة", "trade"), 13, "#3a2512");
    const tSale = K.tag(s, 208, 250, L("بيع", "sale"), 13, "#3a2512");
    const call = D.bubble(s, 166, 108, 100, L("تعالَ اشترِ!", "Come and buy!"), { size: 13, fill: "#6b4a2a", stroke: "#e0b070", color: "#fff1c4" });
    const msq = D.mosque(s, 446, 232, 0.8, "#2c4a5e");
    const beam = K.beam(s, 320, 66, 232, 30, 160, 0.3);
    const men = [280, 320, 360].map((x, i) => man(s, x, 230, 0.76, i));
    const calm = K.pill(s, 320, 142, L("لا تُلهيهم", "not distracted"), { size: 12, color: "#dff5d0", stroke: C.teal });
    const no = K.mark(s, 250, 118, false, 1);
    const dhikr = K.pill(s, 320, 98, L("ذكر الله", "remembering Allah"), { size: 13, color: C.goldSoft });
    const salah = K.pill(s, 446, 92, L("إقام الصلاة", "establishing prayer"), { size: 12.5, color: C.goldSoft });
    const bw = K.bowl(s, 212, 236, 0.62);
    const zk = K.pill(s, 212, 258, L("الزكاة لمستحقيها", "zakah to those in need"), { size: 12, color: "#fff1c4", fill: "rgba(58,37,18,.85)", stroke: "#e0b070" });
    const zc = D.g(s);
    for (let i = 0; i < 3; i++) D.coin(zc, 262, 206, 7);
    const shade = D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: "#0a0d22", opacity: 0 }, s);
    const hrt = D.heart(s, 236, 104, 1.1, C.rose);
    const eye = eyeOpen(s, 404, 104, 1);
    const day = K.pill(s, 320, 142, L("يومٌ تتقلّب فيه القلوب والأبصار", "the Day hearts and eyes turn about"), { size: 12, color: "#ffd0c8", stroke: C.red });
    K.alive(s, men);

    B(0);
    tl.from([st1, st2], { opacity: 0, y: 16, stagger: 0.2, duration: 0.5 }, "<")
      .from([tTrade, tSale], { opacity: 0, duration: 0.3 }, ">-0.2")
      .from(msq, { opacity: 0, duration: 0.5 }, "<");
    tl.from(men, { opacity: 0, duration: 0.5, stagger: 0.15 }, "<0.2");
    // the market calls… the men stay where they are
    K.act(tl, call, "popIn", ">", { fy: 1 });
    K.act(tl, call, "puffUp", ">", { to: 1.12 });
    K.act(tl, no, "popIn", ">", { fy: 0.5 });
    tl.from(calm, { opacity: 0, y: 6, duration: 0.4 }, "<0.1");
    B(1);
    // trade is set aside; light falls on the men who remember Allah
    tl.to([st1, st2, tTrade, tSale, call, no], { opacity: 0.3, duration: 0.6 }, "<")
      .to(calm, { opacity: 0, duration: 0.3 }, "<")
      .from(beam, { opacity: 0, scaleY: 0, transformOrigin: "50% 0%", duration: 0.8 }, "<0.2")
      .from(dhikr, { opacity: 0, y: 6, duration: 0.4 }, "<0.3");
    B(2);
    // prayer: the mosque lights up and the men raise their hands for the takbir
    tl.to(dhikr, { opacity: 0, duration: 0.3 }, "<")
      .to(D.kids(msq.windows), { opacity: 1, duration: 0.4, stagger: 0.12 }, "<");
    raise(tl, men, "<0.1", 150, 0.8);
    tl.from(salah, { opacity: 0, y: 6, duration: 0.4 }, "<0.3");
    lower(tl, men, ">1.2", 0.9);
    B(3);
    // zakah: the first man holds out his hand and the coins go to the bowl of those in need
    tl.from(bw, { opacity: 0, duration: 0.4 }, "<")
      .to([tTrade, tSale], { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, men[0], "point", "<", { side: -1, deg: 55, hold: 2.4 });
    tl.fromTo(D.kids(zc), { opacity: 0 }, { opacity: 1, duration: 0.15, stagger: 0.18 }, "<0.4")
      .to(D.kids(zc), { keyframes: [{ x: -26, y: -14, duration: 0.3 }, { x: -50, y: 18, duration: 0.35 }], ease: "sine.inOut", stagger: 0.18 }, "<")
      .from(zk, { opacity: 0, duration: 0.3 }, ">-0.2");
    B(4);
    // they fear the Day: the scene darkens, heart and eye turn about; heads bow
    tl.to(shade, { opacity: 0.55, duration: 0.6 }, "<")
      .to([salah, zk, call, no], { opacity: 0, duration: 0.3 }, "<")
      .to(beam, { opacity: 0.3, duration: 0.6 }, "<");
    K.act(tl, hrt, "popIn", "<0.3", { fy: 0.5 });
    K.act(tl, eye, "popIn", "<0.1", { fy: 0.5 });
    tl.from(day, { opacity: 0, y: 6, duration: 0.4 }, "<0.2");
    men.forEach((p, i) => K.act(tl, p, "droop", i ? "<0.1" : "<", { deg: i === 2 ? -12 : 12 }));
    tl.to(hrt, { scaleX: -1, transformOrigin: "50% 50%", duration: 0.35, yoyo: true, repeat: 3, ease: "sine.inOut" }, ">-0.4")
      .to(eye.pupil, { keyframes: [{ x: -12, duration: 0.3 }, { x: 12, duration: 0.5 }, { x: -12, duration: 0.5 }, { x: 0, duration: 0.3 }] }, "<");
    K.lesson(s, tl, L("لا يشغلهم البيع والشراء عن ذكر الله", "Buying and selling do not keep them from Allah"), ">0.1");
  };

  // ---------- 24:38 — reward, more, and provision without measure ----------
  A.reward = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 38 });
    const B = K.beats(s, tl, ctx, [
      [1, 5, "That Allah may reward them for the best of what they did"],
      [6, 8, "and give them more from His bounty."],
      [9, 14, "Allah provides for whom He wills without measure."],
    ]);
    const p = man(s, 104, 230, 0.86, 0);
    const deeds = D.g(s);
    [L("صلاة", "prayer"), L("زكاة", "charity"), L("ذكر", "remembrance")].forEach((w, i) =>
      K.pill(deeds, 192, 114 + i * 34, w, { size: 13, color: "#3a2512", fill: "#f4dcae", stroke: C.gold, min: 104 }));
    const dTag = K.tag(s, 192, 92, L("أحسن ما عملوا", "their best deeds"), 12, C.goldSoft);
    const arrow = D.arrow(s, 286, 148, 0, C.gold);
    const gGlow = D.glow(s, 362, 190, 54, "Gold", 0);
    const gb = K.giftBox(s, 362, 232, 1.4);
    const gTag = K.tag(s, 362, 252, L("الجزاء", "the reward"), 12, C.goldSoft);
    const more = D.g(s);
    for (let k = 0; k < 15; k++) D.coin(more, 430 + (k % 5) * 20 + (Math.floor(k / 5) % 2) * 11, 222 - Math.floor(k / 5) * 18, 9);
    const mTag = K.tag(s, 471, 152, L("يزيدهم من فضله", "more from His bounty"), 12, C.goldSoft);
    const rain = D.g(s);
    for (let i = 0; i < 22; i++) D.coin(rain, 84 + i * 20.5, -20 - (i % 4) * 18, 6.5);
    const num = D.text(s, 334, 102, "0", 30, C.goldSoft);
    const beyond = K.pill(s, 334, 92, L("بغير حساب", "without measure"), { size: 18, color: C.gold, stroke: C.gold });
    K.alive(s, p);

    B(0);
    tl.from(p, { opacity: 0, duration: 0.5 }, "<")
      .from(D.kids(deeds), { opacity: 0, x: -14, stagger: 0.25, duration: 0.4 }, "<0.2")
      .from(dTag, { opacity: 0, duration: 0.3 }, ">")
      .from(arrow, { opacity: 0, x: -24, duration: 0.5 }, ">");
    K.act(tl, gb, "dropIn", ">", { h: 60 });
    tl.from(gTag, { opacity: 0, duration: 0.3 }, ">-0.2")
      .to(gb.lid, { y: -22, rotation: -18, transformOrigin: "0% 100%", duration: 0.5, ease: "back.out(2)" }, ">0.1")
      .to(gGlow, { opacity: 1, duration: 0.5 }, "<");
    K.sparkle(s, tl, 362, 186, "<0.1", { n: 8, r: 36 });
    B(1);
    // more and more from His bounty: the pile grows row by row
    const rows = [[0, 1, 2, 3, 4], [5, 6, 7, 8, 9], [10, 11, 12, 13, 14]];
    rows.forEach((r, i) => tl.from(r.map((j) => D.kids(more)[j]), { opacity: 0, scale: 0, transformOrigin: "50% 50%", duration: 0.35, stagger: 0.06, ease: "back.out(2)" }, i ? ">0.05" : "<0.1"));
    tl.from(mTag, { opacity: 0, duration: 0.3 }, "<");
    B(2);
    // provision without measure: it keeps falling and the count cannot keep up
    tl.to(arrow, { opacity: 0, duration: 0.3 }, "<")
      .from(num, { opacity: 0, duration: 0.2 }, "<")
      .fromTo(D.kids(rain), { y: 0, opacity: 1 }, { y: 230, opacity: 0, duration: 2.2, stagger: { each: 0.06, from: "random" }, ease: "power1.in" }, "<");
    raise(tl, [p], "<", 140, 0.9);
    K.counter(tl, num, 9999, "<0.1", 1.5);
    tl.to(num, { opacity: 0, duration: 0.2 }, ">");
    K.act(tl, beyond, "popIn", "<", { fy: 0.5 });
  };

  // ---------- 24:39 — the deeds of the disbelievers are a mirage ----------
  A.mirage = (s, tl, o, ctx) => {
    K.backdrop(s, "desert", { y: 236, seed: 39 });
    const sun = sunDisk(s, 112, 96, 16, "#fff2b0");
    const B = K.beats(s, tl, ctx, [
      [1, 5, "The deeds of those who disbelieve are like a mirage in a plain,"],
      [6, 8, "which the thirsty one thinks is water,"],
      [9, 14, "until, when he comes to it, he finds it is nothing;"],
      [15, 19, "and he finds Allah there, who pays him his account in full."],
      [20, 22, "And Allah is swift in reckoning."],
    ]);
    // the shimmering "water" far away
    const water = D.g(s);
    for (let i = 0; i < 4; i++) D.el("ellipse", { cx: 455, cy: 219 + i * 7, rx: 70 - i * 11, ry: 4.6, fill: i % 2 ? "#bfe7ff" : "#6fbcf0", opacity: 0.9 }, water);
    const mTag = K.pill(s, 452, 186, L("أعمالهم كالسراب", "their deeds: a mirage"), { size: 12, color: "#3a2512", fill: "#f4dcae", stroke: "#8a6a44" });
    // the thirsty man, his footprints behind him
    const steps = D.g(s);
    for (let i = 0; i < 6; i++) D.footprint(steps, 150 + i * 36, 244 - (i % 2) * 5, 0.55, 90, "#8a6036");
    const p = D.person(s, 110, 232, 0.86, { kind: "man", color: "#c9a98a", cap: "#f4ecd8" });
    const thirsty = K.tag(s, 110, 252, L("الظمآن", "the thirsty one"), 12, "#3a2512");
    const think = D.bubble(s, 156, 126, 70, L("ماء!", "Water!"), { size: 14, fill: "#2b4a6b", stroke: "#8fd0ff" });
    const dust = K.dust(s, 455, 226, "#b98a52", 12);
    const nothing = K.mark(s, 455, 216, false, 1);
    const nTag = K.pill(s, 455, 186, L("لا شيء", "nothing"), { size: 13, color: "#ffd0c8", stroke: C.red, fill: "rgba(60,10,14,.8)" });
    const bal = D.balance(s, 452, 232, 0.66);
    const acc = K.pill(s, 438, 118, L("فوفّاه حسابه", "his account paid in full"), { size: 12.5, color: "#ffd0c8", stroke: C.red, fill: "rgba(60,10,14,.8)" });
    const hgBack = D.el("rect", { x: 182, y: 108, width: 64, height: 88, rx: 14, fill: "rgba(58,37,18,.82)", stroke: "#e0b070", "stroke-width": 1.5 }, s);
    const hg = D.hourglass(s, 214, 152, 0.8);
    const swift = K.pill(s, 214, 96, L("سريع الحساب", "swift in reckoning"), { size: 12.5, color: C.goldSoft });
    K.alive(s, p);

    B(0);
    tl.from(sun, { opacity: 0, duration: 0.4 }, "<")
      .from(water, { opacity: 0, duration: 0.6 }, "<0.2")
      .to(D.kids(water), { scaleX: 1.15, transformOrigin: "50% 50%", opacity: 0.4, duration: 0.5, repeat: 3, yoyo: true, stagger: 0.1 }, "<")
      .from(mTag, { opacity: 0, y: 6, duration: 0.4 }, "<0.3");
    B(1);
    tl.from(p, { opacity: 0, duration: 0.5 }, "<")
      .from(thirsty, { opacity: 0, duration: 0.3 }, "<0.2");
    K.act(tl, think, "popIn", ">", { fy: 1 });
    B(2);
    // he walks to it, slowly and straight… and it is gone
    tl.to([think, mTag, thirsty], { opacity: 0, duration: 0.3 }, "<")
      .to(p, { x: 230, duration: 2.6, ease: "power1.inOut" }, "<")
      .from(D.kids(steps), { opacity: 0, stagger: 0.38, duration: 0.25 }, "<0.3")
      .to(water, { opacity: 0, duration: 0.6 }, ">-0.7");
    K.dustOut(tl, dust, "<", 44);
    K.act(tl, nothing, "popIn", ">-0.3", { fy: 0.5 });
    K.act(tl, nTag, "popIn", "<0.15", { fy: 0.5 });
    B(3);
    // his account is paid in full; he bows his head
    tl.to([nothing, nTag], { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, bal, "popIn", "<0.2");
    tl.fromTo(bal.beam, { rotation: -12, svgOrigin: "0 0" }, { rotation: 0, duration: 1.2, ease: "elastic.out(1,0.5)" }, ">")
      .from(acc, { opacity: 0, y: 6, duration: 0.4 }, "<0.3");
    K.act(tl, p, "droop", "<", { deg: 12 });
    B(4);
    tl.from([hgBack, hg, swift], { opacity: 0, duration: 0.3 }, "<")
      .to(hg.top, { scaleY: 0.1, transformOrigin: "50% 100%", duration: 0.5 }, ">")
      .from(hg.bot, { scaleY: 0.2, transformOrigin: "50% 100%", duration: 0.5 }, "<")
      .to(hg, { rotation: 180, transformOrigin: "50% 50%", duration: 0.3 }, ">");
    K.lesson(s, tl, L("العمل بلا إيمان كالسراب: لا يجد صاحبه شيئًا", "Deeds without faith are a mirage: nothing is found there"), ">0.1");
  };

  // ---------- 24:40 — darkness upon darkness ----------
  A.darkSea = (s, tl, o, ctx) => {
    D.sky(s, "Storm");
    D.stars(s, 18, 110, 40, 0.8);
    const sea = D.el("rect", { x: -20, y: 112, width: 640, height: 220, fill: "url(#sea)" }, s);
    const B = K.beats(s, tl, ctx, [
      [1, 5, "Or like darkness in a deep sea,"],
      [6, 7, "covered by a wave,"],
      [8, 10, "above which is a wave,"],
      [11, 13, "above which are clouds:"],
      [14, 17, "darkness upon darkness."],
      [18, 23, "If one holds out his hand, he can hardly see it."],
      [24, 33, "Whoever Allah gives no light has no light."],
    ]);
    const depth = D.el("path", { d: "M502 132 V258 M492 246 L502 260 L512 246", stroke: "#bfe3f5", "stroke-width": 3.5, fill: "none", "stroke-linecap": "round" }, s);
    const deep = K.pill(s, 446, 196, L("بحر لُجّيّ عميق", "a deep sea"), { size: 12.5, color: "#bfe3f5", stroke: "#4a6c98", fill: "rgba(4,10,24,.7)" });
    const w2 = D.waveLine(s, 150, 16, 0, "#245892");
    const w1 = D.waveLine(s, 196, 18, 0, "#163a6e");
    [w1, w2].forEach((w) => { w.setAttribute("stroke", "#9cc6f0"); w.setAttribute("stroke-width", 2.5); });
    const tW1 = K.pill(s, 150, 226, L("موج", "a wave"), { size: 12.5, color: "#bfe3f5", stroke: "#4a6c98", fill: "rgba(4,10,24,.7)" });
    const tW2 = K.pill(s, 150, 176, L("من فوقه موج", "a wave above it"), { size: 12.5, color: "#bfe3f5", stroke: "#4a6c98", fill: "rgba(4,10,24,.7)" });
    const clouds = D.g(s);
    [130, 300, 470].forEach((x) => {
      const c = D.cloud(clouds, x, 112, 1.1, "#6a7396");
      c.inner.querySelector(":scope > ellipse").setAttribute("opacity", 0.1);
    });
    const tC = K.pill(s, 300, 158, L("من فوقه سحاب", "clouds above it"), { size: 12.5, color: "#c9d0ea", stroke: "#4a5170", fill: "rgba(4,10,24,.7)" });
    const shades = [0, 1, 2].map(() => D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: "#000", opacity: 0 }, s));
    const layers = D.g(s);
    [L("ظلمة البحر", "the dark sea"), L("ظلمة الموج", "the dark waves"), L("ظلمة السحاب", "the dark clouds")].forEach((w, i) =>
      K.pill(layers, 300, 214 - i * 40, w, { size: 12, color: "#9aa3c4", fill: "rgba(0,0,0,.6)", stroke: "#3a4366", min: 120 }));
    const hand = D.handprint(s, 300, 178, 1.4, "#e9d8c0");
    const hTag = K.pill(s, 300, 230, L("لم يكد يراها", "he can hardly see it"), { size: 14, color: "#dfe4f7" });
    const lt = D.lantern(s, 300, 172, 0.7);
    const noTag = K.pill(s, 300, 230, L("فما له من نور", "he has no light at all"), { size: 14, color: "#dfe4f7" });
    K.alive(s, D.kids(clouds));

    B(0);
    tl.from(sea, { opacity: 0, y: 40, duration: 0.8 }, "<");
    D.drawIn(tl, depth, 0.8, "<0.3");
    tl.from(deep, { opacity: 0, duration: 0.3 }, ">-0.3");
    B(1);
    tl.to([deep, depth], { opacity: 0, duration: 0.3 }, "<")
      .from(w1, { y: 150, duration: 0.9, ease: "power2.out" }, "<")
      .from(tW1, { opacity: 0, duration: 0.3 }, ">-0.3")
      .to(w1, { x: -60, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: 1 }, "<");
    B(2);
    tl.to(tW1, { opacity: 0, duration: 0.3 }, "<")
      .from(w2, { y: 160, duration: 0.9, ease: "power2.out" }, "<")
      .from(tW2, { opacity: 0, duration: 0.3 }, ">-0.3")
      .to(w2, { x: 60, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: 1 }, "<");
    B(3);
    tl.to(tW2, { opacity: 0, duration: 0.3 }, "<");
    D.kids(clouds).forEach((c, i) => K.act(tl, c, "dropIn", i ? "<0.15" : "<", { h: 90 }));
    tl.from(tC, { opacity: 0, duration: 0.3 }, ">-0.2");
    B(4);
    // three darknesses, one on top of the other
    tl.to(tC, { opacity: 0, duration: 0.3 }, "<");
    shades.forEach((sh, i) => {
      tl.to(sh, { opacity: 0.26, duration: 0.5 }, i ? ">0.2" : "<");
      tl.from(D.kids(layers)[i], { opacity: 0, y: 8, duration: 0.3 }, "<");
    });
    B(5);
    tl.to(layers, { opacity: 0, duration: 0.3 }, "<")
      .fromTo(hand, { opacity: 0, y: 20 }, { opacity: 0.85, y: 0, duration: 0.6 }, "<0.2")
      .to(hand, { opacity: 0.14, duration: 1.6 }, ">0.3")
      .from(hTag, { opacity: 0, duration: 0.3 }, "<0.4");
    B(6);
    // a little lamp tries to shine, flickers and goes out: no light but from Allah
    tl.to([hand, hTag], { opacity: 0, duration: 0.3 }, "<")
      .from(lt, { opacity: 0, duration: 0.3 }, "<0.2")
      .to(lt, { opacity: 0.3, duration: 0.1, yoyo: true, repeat: 5 }, ">")
      .to(lt, { opacity: 0, duration: 0.6 }, ">")
      .from(noTag, { opacity: 0, duration: 0.3 }, "<0.3");
    K.lesson(s, tl, L("الهداية نور من الله، ومن حُرمها بقي في الظلمات", "Guidance is light from Allah; without it, only darkness remains"), "<0.2");
  };

  A.mosques.tall = A.tradeVsPrayer.tall = A.reward.tall = A.mirage.tall = A.darkSea.tall = true;
})();
