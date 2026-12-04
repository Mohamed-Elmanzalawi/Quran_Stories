// Chapter 4 (ayat 35–40): the Verse of Light, the houses of remembrance, and the two
// parables of the deeds of disbelief (a mirage, and darkness upon darkness).
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;
  // keep the clause pill above everything drawn after it (darkness overlays, clouds…)
  const front = (s) => { const b = s.querySelector(":scope > .beats"); if (b) s.appendChild(b); };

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
  function cup(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-14 -22 H14 L10 6 Q0 10 -10 6 Z", fill: "#a77d4a", stroke: "#5a3b22", "stroke-width": 1.5 }, G);
    D.el("ellipse", { cx: 0, cy: -22, rx: 14, ry: 3.5, fill: "#3a2512" }, G);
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
    const hTag = K.tag(s, 470, 92, L("السماوات", "the heavens"), 14, C.goldSoft);
    const eTag = K.tag(s, 330, 262, L("الأرض", "the earth"), 14, C.goldSoft);
    // the wall with its niche
    const wall = D.el("rect", { x: 76, y: 34, width: 188, height: 212, rx: 6, fill: "#2b2140", stroke: D.OUT, "stroke-width": 2 }, s);
    const nicheD = "M122 236 V114 Q122 74 170 58 Q218 74 218 114 V236 Z";
    const niche = D.el("path", { d: nicheD, fill: "#0d0a18" }, s);
    const nicheLine = D.el("path", { d: nicheD, fill: "none", stroke: C.gold, "stroke-width": 2.5 }, s);
    const nTag = K.tag(s, 170, 212, L("مشكاة: كوّة في الجدار", "a niche in the wall"), 11, C.goldSoft);
    // the light layers that will pour down in the niche
    const beamOil = K.beam(s, 170, 140, 236, 30, 92, 0.28);
    const beamFire = K.beam(s, 170, 140, 236, 14, 52, 0.36, "#fff6dc");
    const lamp = mishkatLamp(s, 170, 128, 1);
    const lTag = K.tag(s, 170, 172, L("مصباح", "a lamp"), 12, C.cream);
    const gTag = K.tag(s, 170, 186, L("في زجاجة", "in glass"), 12, C.cream);
    const sTag = K.pill(s, 246, 112, L("كأنها كوكب دُرّي", "like a pearly star"), { size: 11, color: "#fffbe8" });
    // the olive tree, the sun that reaches it all day
    const tree = D.tree(s, 440, 234, 0.8, "olive");
    const tTag = K.tag(s, 440, 252, L("زيتونة مباركة", "a blessed olive tree"), 12, "#dfe8b0");
    const sun = D.place(s, 360, 150);
    D.glow(sun.inner, 0, 0, 40, "Gold", 0.8);
    D.el("circle", { r: 13, fill: "#ffd36b", stroke: D.OUT, "stroke-width": 1.2 }, sun.inner);
    const east = K.pill(s, 362, 176, L("لا شرقية", "not of the east"), { size: 11 });
    const west = K.pill(s, 520, 176, L("ولا غربية", "nor of the west"), { size: 11 });
    // oil glowing by itself; then the flame lights it
    const oTag = K.pill(s, 170, 186, L("زيتها يكاد يضيء بلا نار", "its oil almost glows by itself"), { size: 10.5 });
    const loTag = K.tag(s, 248, 150, L("نور الزيت", "light of the oil"), 11, C.goldSoft);
    const lfTag = K.tag(s, 248, 132, L("نور النار", "light of the flame"), 11, "#fff6dc");
    // guidance: a path of light to a home
    const home = D.house(s, 548, 234, 0.62);
    const path = "M206 232 C 300 214, 380 250, 528 232";
    const pathLine = D.el("path", { d: path, fill: "none", stroke: C.goldSoft, "stroke-width": 2.5, "stroke-dasharray": "2 7", "stroke-linecap": "round" }, s);
    const walker = D.lantern(s, 206, 222, 0.32);
    const guide = K.tag(s, 380, 210, L("يهدي الله لنوره من يشاء", "guided to His light"), 12, C.goldSoft);
    K.alive(s, tree, walker);

    gsap.set([wall, niche, nicheLine, tree, home, pathLine, sun], { opacity: 0 });
    B(0);
    tl.to(heavens, { opacity: 0.16, duration: 1.1, ease: "sine.out" }, "<")
      .from(hTag, { opacity: 0, y: 8, duration: 0.5 }, "<0.3");
    K.sparkle(s, tl, 470, 70, "<0.2", { n: 9, r: 80 });
    tl.to(earth, { opacity: 0.12, duration: 1, ease: "sine.out" }, "<0.4")
      .from(eTag, { opacity: 0, y: 8, duration: 0.5 }, "<0.3")
      .to([heavens, earth], { opacity: 0.05, duration: 1 }, ">0.5")
      .to([hTag, eTag], { opacity: 0, duration: 0.5 }, "<");
    B(1);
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
    K.camera(tl, s, { x: 450, y: 150, zoom: 1.45 }, "<", 1.2);
    tl.to(tree, { opacity: 1, duration: 0.01 }, "<");
    K.act(tl, tree, "popIn", "<0.3");
    tl.from(tTag, { opacity: 0, duration: 0.4 }, ">-0.2");
    tl.to(sun, { opacity: 1, duration: 0.3 }, ">");
    K.act(tl, east, "popIn", "<", { fy: 0.5 });
    K.act(tl, sun, "glide", "<", { path: "M0,0 Q80,-150 160,0", dur: 2.4, dx: 160 });
    K.act(tl, west, "popIn", ">-0.4", { fy: 0.5 });
    tl.to(tree.fruits, { fill: "#c9b13a", duration: 0.5 }, "<");
    K.sparkle(s, tl, 440, 140, "<", { color: "#dfe8b0" });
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
    K.act(tl, walker, "glide", ">", { path: "M0,0 C94,-18 174,18 322,0", dur: 2.2, dx: 322 });
    tl.from(guide, { opacity: 0, duration: 0.4 }, "<0.5")
      .to(home.win, { opacity: 1, duration: 0.4 }, ">-0.2");
    K.act(tl, walker, "cheer", ">", { h: 18 });
    K.sparkle(s, tl, 557, 200, "<");
    B(8);
    tl.to(heavens, { opacity: 0.1, duration: 1 }, "<");
    K.lesson(s, tl, L("مثلٌ لنور الإيمان والقرآن في قلب المؤمن", "A parable of the light of faith and the Quran in a believer's heart"), "<0.3");
  };

  // ---------- 24:36 — the mosques, morning and evening ----------
  A.mosques = (s, tl, o, ctx) => {
    D.sky(s, "Dawn");
    const day = D.sky(s, "Day");
    const dusk = D.sky(s, "Dusk");
    gsap.set([day, dusk], { opacity: 0 });
    const sunM = sunDisk(s, 70, 150, 16);
    const sunE = sunDisk(s, 530, 110, 16, "#ffb070");
    K.ground(s, "#141024", 250);
    const B = K.beats(s, tl, ctx, [
      [1, 6, "In houses which Allah ordered to be raised"],
      [7, 9, "and His name to be remembered in them,"],
      [10, 12, "He is glorified in them"],
      [13, 14, "in the mornings and the evenings."],
    ]);
    const bm = K.beam(s, 300, 54, 160, 20, 140, 0.25);
    const m = D.mosque(s, 290, 250, 1.25);
    const mTag = K.pill(s, 300, 272, L("المساجد", "the mosques"), { size: 13, color: C.goldSoft });
    const name = K.pill(s, 120, 100, L("يُذكر فيها اسم الله", "Allah's name is remembered"), { size: 12.5, color: C.goldSoft, max: 210 });
    const motes = D.g(s);
    for (let i = 0; i < 10; i++) K.dot(motes, 230 + (i % 5) * 30, 214, 2.6);
    const tas = K.pill(s, 480, 100, L("التسبيح", "glorification"), { size: 12.5, color: C.goldSoft });
    const mTagM = K.tag(s, 70, 186, L("الغدو", "morning"), 13, "#fff1c4");
    const mTagE = K.tag(s, 530, 146, L("الآصال", "evening"), 13, "#ffd9a0");

    front(s);

    B(0);
    tl.from(m, { y: 130, duration: 1.3, ease: "power2.out" }, "<")
      .from(mTag, { opacity: 0, duration: 0.4 }, ">-0.3");
    B(1);
    tl.from(bm, { opacity: 0, duration: 0.8 }, "<")
      .to(D.kids(m.windows), { opacity: 1, duration: 0.4, stagger: 0.25 }, "<0.2")
      .from(name, { opacity: 0, y: 6, duration: 0.4 }, "<0.4");
    B(2);
    tl.from(tas, { opacity: 0, y: 6, duration: 0.4 }, "<")
      .fromTo(D.kids(motes), { opacity: 0, y: 0 }, { opacity: 1, y: -60, duration: 1.2, stagger: { each: 0.12, repeat: 1 }, ease: "sine.out" }, "<")
      .to(D.kids(motes), { opacity: 0, duration: 0.4 }, ">-0.3");
    B(3);
    tl.to([name, tas], { opacity: 0, duration: 0.3 }, "<")
      .to(day, { opacity: 1, duration: 0.8 }, "<")
      .from(sunM, { opacity: 0, y: 40, duration: 0.9 }, "<")
      .from(mTagM, { opacity: 0, duration: 0.3 }, ">-0.2")
      .to(dusk, { opacity: 1, duration: 1.2 }, ">0.6")
      .to([sunM, mTagM], { opacity: 0, duration: 0.6 }, "<")
      .from(sunE, { opacity: 0, y: -30, duration: 1 }, "<0.3")
      .from(mTagE, { opacity: 0, duration: 0.3 }, ">-0.2");
  };

  // ---------- 24:37 — not distracted by trade ----------
  A.tradeVsPrayer = (s, tl, o, ctx) => {
    D.sky(s, "Day"); K.ground(s, "#7a6a3c", 245);
    const B = K.beats(s, tl, ctx, [
      [1, 6, "Men whom neither trade nor sale distracts"],
      [7, 9, "from remembering Allah,"],
      [10, 11, "establishing prayer"],
      [12, 13, "and giving zakah."],
      [14, 19, "They fear a Day when hearts and eyes will turn about."],
    ]);
    const st1 = stall(s, 80, 245), st2 = stall(s, 180, 245);
    const tTrade = K.tag(s, 80, 266, L("تجارة", "trade"), 13, "#fff1c4");
    const tSale = K.tag(s, 180, 266, L("بيع", "sale"), 13, "#fff1c4");
    const m = D.mosque(s, 470, 245, 1);
    const lights = D.g(s);
    [70, 100, 170, 200].forEach((x) => D.lantern(lights, x, 158, 0.38));
    const path = D.el("path", { d: "M200 150 Q320 80 440 170", stroke: C.gold, "stroke-width": 3, fill: "none", "stroke-dasharray": "2 9", "stroke-linecap": "round" }, s);
    const dhikr = K.pill(s, 320, 92, L("ذكر الله", "remembering Allah"), { size: 13, color: "#3a2512", fill: "#f4dcae", stroke: "#8a6a44" });
    const salah = K.pill(s, 470, 268, L("الصلاة", "prayer"), { size: 13, color: C.goldSoft });
    const bw = K.bowl(s, 300, 236, 0.8);
    const zk = K.tag(s, 300, 268, L("الزكاة لمستحقيها", "zakah to those in need"), 12, "#fff1c4");
    const zc = D.g(s);
    for (let i = 0; i < 3; i++) D.coin(zc, 160 + i * 20, 197, 6);
    const shade = D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: "#0a0d22", opacity: 0 }, s);
    const hrt = D.heart(s, 240, 150, 1.3, C.rose);
    const eye = eyeOpen(s, 360, 150, 1.3);
    const day = K.pill(s, 300, 222, L("يوم القيامة", "the Day of Judgment"), { size: 14, color: "#ffd0c8", stroke: C.red });

    front(s);

    B(0);
    tl.from([st1, st2], { opacity: 0, y: 20, stagger: 0.2, duration: 0.5 }, "<")
      .from([tTrade, tSale], { opacity: 0, duration: 0.3 }, ">-0.2")
      .from(m, { opacity: 0, duration: 0.5 }, "<")
      .from(D.kids(lights), { opacity: 0, duration: 0.4, stagger: 0.1 }, ">");
    B(1);
    tl.from(path, { opacity: 0, duration: 0.4 }, "<")
      .from(dhikr, { opacity: 0, y: 6, duration: 0.4 }, "<0.2")
      .to([st1, st2], { opacity: 0.45, duration: 0.6 }, "<")
      .to(D.kids(lights), { keyframes: [{ x: (i) => 220 - [70, 100, 170, 200][i] + 60, y: -50, duration: 0.9 }, { x: (i) => 410 - [70, 100, 170, 200][i] + i * 14, y: 40, duration: 0.9 }], stagger: 0.25, ease: "sine.inOut" }, "<0.2");
    B(2);
    tl.to(D.kids(m.windows), { opacity: 1, duration: 0.4, stagger: 0.12 }, "<")
      .from(salah, { opacity: 0, y: 6, duration: 0.4 }, "<0.3");
    B(3);
    tl.from(bw, { opacity: 0, duration: 0.4 }, "<")
      .from(D.kids(zc), { opacity: 0, duration: 0.2 }, "<")
      .to(D.kids(zc), { x: (i) => 300 - (160 + i * 20), y: 26, duration: 0.9, stagger: 0.15, ease: "power1.inOut" }, ">")
      .from(zk, { opacity: 0, duration: 0.3 }, ">-0.2");
    B(4);
    tl.to(shade, { opacity: 0.8, duration: 0.6 }, "<")
      .to([dhikr, zk, salah], { opacity: 0, duration: 0.3 }, "<")
      .from([hrt, eye, day], { opacity: 0, duration: 0.5 }, "<0.3")
      .to(hrt, { scaleX: -1, transformOrigin: "50% 50%", duration: 0.35, yoyo: true, repeat: 3, ease: "sine.inOut" }, ">")
      .to(eye.pupil, { keyframes: [{ x: -12, duration: 0.3 }, { x: 12, duration: 0.5 }, { x: -12, duration: 0.5 }, { x: 0, duration: 0.3 }] }, "<");
  };

  // ---------- 24:38 — reward and bounty without measure ----------
  A.reward = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 40, 260, 21); K.ground(s, "#141b40", 250);
    const B = K.beats(s, tl, ctx, [
      [1, 5, "That Allah may reward them for the best of what they did"],
      [6, 8, "and give them more from His bounty."],
      [9, 14, "Allah provides for whom He wills without measure."],
    ]);
    const deeds = D.g(s);
    [L("صلاة", "prayer"), L("زكاة", "charity"), L("ذكر", "remembrance")].forEach((w, i) =>
      K.pill(deeds, 120, 110 + i * 40, w, { size: 13, color: "#3a2512", fill: "#f4dcae", stroke: C.gold, min: 110 }));
    const dTag = K.tag(s, 120, 226, L("أحسن ما عملوا", "their best deeds"), 13, C.goldSoft);
    const arrow = D.arrow(s, 230, 160, 0, C.gold);
    const gb = K.giftBox(s, 330, 240, 1.4);
    const gGlow = D.glow(s, 330, 180, 50, "Gold", 0);
    const more = D.g(s);
    let k = 0;
    [1, 2, 4, 8].forEach((n, row) => { for (let i = 0; i < n; i++) D.coin(more, 420 + ((k++ % 5) * 24), 220 - Math.floor((k - 1) / 5) * 22, 9); });
    const mTag = K.tag(s, 470, 104, L("يزيدهم من فضله", "more from His bounty"), 13, C.goldSoft);
    const rain = D.g(s);
    for (let i = 0; i < 26; i++) D.coin(rain, 20 + i * 22.5, -20 - (i % 4) * 18, 7);
    const num = D.text(s, 300, 112, "0", 30, C.goldSoft);
    const beyond = K.pill(s, 300, 104, L("بغير حساب", "beyond any count"), { size: 18, color: C.gold, stroke: C.gold });

    front(s);

    B(0);
    tl.from(D.kids(deeds), { opacity: 0, x: -20, stagger: 0.25, duration: 0.4 }, "<")
      .from(dTag, { opacity: 0, duration: 0.3 }, ">")
      .from(arrow, { opacity: 0, x: -30, duration: 0.6 }, ">")
      .from(gb, { opacity: 0, y: 10, duration: 0.5 }, ">")
      .to(gb.lid, { y: -24, rotation: -18, transformOrigin: "0% 100%", duration: 0.5, ease: "back.out(2)" }, ">0.2")
      .to(gGlow, { opacity: 1, duration: 0.5 }, "<");
    B(1);
    const rows = [[0], [1, 2], [3, 4, 5, 6], [7, 8, 9, 10, 11, 12, 13, 14]];
    rows.forEach((r, i) => tl.from(r.map((j) => D.kids(more)[j]), { opacity: 0, scale: 0, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(2)" }, i ? ">0.15" : "<"));
    tl.from(mTag, { opacity: 0, duration: 0.3 }, "<");
    B(2);
    tl.from(num, { opacity: 0, duration: 0.2 }, "<")
      .fromTo(D.kids(rain), { y: 0, opacity: 1 }, { y: 420, duration: 2.4, stagger: { each: 0.06, from: "random" }, ease: "none" }, "<");
    K.counter(tl, num, 9999, "<", 1.6);
    tl.to(num, { opacity: 0, duration: 0.2 }, ">")
      .from(beyond, { opacity: 0, scale: 0.5, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, "<");
  };

  // ---------- 24:39 — deeds like a mirage ----------
  A.mirage = (s, tl, o, ctx) => {
    D.sky(s, "Desert");
    const sun = sunDisk(s, 300, 84, 20, "#fff2b0");
    D.dunes(s, 222);
    const B = K.beats(s, tl, ctx, [
      [1, 5, "The deeds of those who disbelieve are like a mirage in a plain,"],
      [6, 8, "which the thirsty one thinks is water,"],
      [9, 14, "until, when he comes to it, he finds it is nothing;"],
      [15, 19, "and he finds Allah there, who pays him his account in full."],
      [20, 22, "And Allah is swift in reckoning."],
    ]);
    const water = D.g(s);
    for (let i = 0; i < 4; i++) D.el("ellipse", { cx: 460, cy: 236 + i * 6, rx: 80 - i * 12, ry: 3.2, fill: "#8fd0ff", opacity: 0.75 }, water);
    const mTag = K.pill(s, 460, 196, L("أعمالهم: سراب", "their deeds: a mirage"), { size: 12.5, color: "#3a2512", fill: "#f4dcae", stroke: "#8a6a44" });
    const c = cup(s, 80, 246, 1.1);
    const thirsty = K.tag(s, 80, 274, L("الظمآن", "the thirsty one"), 12, "#3a2512");
    const think = D.bubble(s, 120, 168, 90, L("ماء!", "Water!"), { size: 14, fill: "#2b4a6b", stroke: "#8fd0ff" });
    const steps = D.g(s);
    for (let i = 0; i < 6; i++) D.footprint(steps, 130 + i * 50, 262 - (i % 2) * 8, 0.7, 90, "#7a5530");
    const dust = K.dust(s, 460, 238, "#b98a52", 12);
    const nothing = K.mark(s, 460, 236, false, 1.1);
    const nTag = K.tag(s, 460, 270, L("لا شيء", "nothing"), 14, "#7a2a20");
    const bal = D.balance(s, 460, 250, 0.75);
    const acc = K.pill(s, 460, 92, L("وفّاه حسابه كاملًا", "his account paid in full"), { size: 12.5, color: "#ffd0c8", stroke: C.red });
    const hg = D.hourglass(s, 170, 160, 0.9);
    const swift = K.pill(s, 170, 100, L("سريع الحساب", "swift in reckoning"), { size: 12.5, color: C.goldSoft });

    front(s);

    B(0);
    tl.from(sun, { opacity: 0, duration: 0.4 }, "<")
      .from(water, { opacity: 0, duration: 0.6 }, "<0.2")
      .to(D.kids(water), { scaleX: 1.15, transformOrigin: "50% 50%", opacity: 0.4, duration: 0.5, repeat: 3, yoyo: true, stagger: 0.1 }, "<")
      .from(mTag, { opacity: 0, y: 6, duration: 0.4 }, "<0.3");
    B(1);
    tl.from([c, thirsty], { opacity: 0, duration: 0.4 }, "<");
    K.pop(tl, think, "<0.3");
    B(2);
    tl.to(think, { opacity: 0, duration: 0.3 }, "<")
      .from(D.kids(steps), { opacity: 0, stagger: 0.25, duration: 0.25 }, "<")
      .to(water, { opacity: 0, duration: 0.5 }, ">");
    K.dustOut(tl, dust, "<", 50);
    K.pop(tl, nothing, ">-0.3");
    tl.from(nTag, { opacity: 0, duration: 0.3 }, "<0.2");
    B(3);
    tl.to([nothing, nTag, mTag], { opacity: 0, duration: 0.3 }, "<")
      .from(bal, { opacity: 0, y: 20, duration: 0.6 }, "<0.2")
      .fromTo(bal.beam, { rotation: -12, svgOrigin: "0 0" }, { rotation: 0, duration: 1.2, ease: "elastic.out(1,0.5)" }, ">")
      .from(acc, { opacity: 0, y: 6, duration: 0.4 }, "<0.3");
    B(4);
    tl.from([hg, swift], { opacity: 0, duration: 0.3 }, "<")
      .to(hg.top, { scaleY: 0.1, transformOrigin: "50% 100%", duration: 0.5 }, ">")
      .from(hg.bot, { scaleY: 0.2, transformOrigin: "50% 100%", duration: 0.5 }, "<")
      .to(hg, { rotation: 180, transformOrigin: "50% 50%", duration: 0.3 }, ">");
  };

  // ---------- 24:40 — darkness upon darkness ----------
  A.darkSea = (s, tl, o, ctx) => {
    D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: "#16203e" }, s);
    const sea = D.el("rect", { x: -20, y: 110, width: 640, height: 220, fill: "url(#sea)" }, s);
    const B = K.beats(s, tl, ctx, [
      [1, 5, "Or like darkness in a deep sea,"],
      [6, 7, "covered by a wave,"],
      [8, 10, "above which is a wave,"],
      [11, 13, "above which are clouds:"],
      [14, 17, "darkness upon darkness."],
      [18, 23, "If one holds out his hand, he can hardly see it."],
      [24, 33, "Whoever Allah gives no light has no light."],
    ]);
    const depth = D.el("path", { d: "M560 120 V280 M552 270 L560 282 L568 270", stroke: "#8fb6e6", "stroke-width": 2, fill: "none" }, s);
    const deep = K.tag(s, 520, 200, L("بحر عميق", "a deep sea"), 13, "#bfe3f5");
    const w2 = D.waveLine(s, 150, 16, 0, "#132c50");
    const w1 = D.waveLine(s, 200, 18, 0, "#0a1a33");
    const tW1 = K.tag(s, 120, 232, L("موج", "a wave"), 13, "#8fb6e6");
    const tW2 = K.tag(s, 120, 180, L("موج فوقه موج", "wave upon wave"), 13, "#8fb6e6");
    const clouds = D.g(s);
    [110, 300, 490].forEach((x) => D.cloud(clouds, x, 86, 1.5, "#1c2034"));
    const tC = K.tag(s, 300, 128, L("سحاب", "clouds"), 13, "#8f9bc0");
    const shades = [0, 1, 2].map(() => D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: "#000", opacity: 0 }, s));
    const layers = D.g(s);
    [1, 2, 3].forEach((n, i) => K.pill(layers, 480, 110 + i * 34, L(`ظلمة ${K.digits(n)}`, `darkness ${n}`), { size: 12, color: "#9aa3c4", fill: "rgba(0,0,0,.6)", stroke: "#3a4366", min: 100 }));
    const hand = D.handprint(s, 300, 186, 1.4, "#e9d8c0");
    const hTag = K.tag(s, 300, 238, L("لا يكاد يراها", "he can hardly see it"), 13, "#9aa3c4");
    const lt = D.lantern(s, 300, 186, 0.7);
    const noLight = K.pill(s, 300, 276, L("الهداية نور من الله، ومن حُرمها بقي في الظلمات", "Guidance is light from Allah; without it, only darkness remains"), { size: 14.5, color: C.goldSoft, max: 560, stroke: "rgba(232,194,110,.6)", fill: "rgba(30,20,10,.75)" });

    front(s);

    B(0);
    tl.from(sea, { opacity: 0, y: 40, duration: 0.8 }, "<");
    D.drawIn(tl, depth, 0.8, "<0.3");
    tl.from(deep, { opacity: 0, duration: 0.3 }, ">-0.3");
    B(1);
    tl.from(w1, { y: 150, duration: 0.9, ease: "power2.out" }, "<")
      .from(tW1, { opacity: 0, duration: 0.3 }, ">-0.3")
      .to(w1, { x: -60, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: 1 }, "<");
    B(2);
    tl.to(tW1, { opacity: 0, duration: 0.3 }, "<")
      .from(w2, { y: 160, duration: 0.9, ease: "power2.out" }, "<")
      .from(tW2, { opacity: 0, duration: 0.3 }, ">-0.3")
      .to(w2, { x: 60, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: 1 }, "<");
    B(3);
    tl.from(D.kids(clouds), { y: -110, stagger: 0.15, duration: 0.9, ease: "power2.out" }, "<")
      .from(tC, { opacity: 0, duration: 0.3 }, ">-0.2");
    B(4);
    tl.to([deep, tW2, tC, depth], { opacity: 0, duration: 0.3 }, "<");
    shades.forEach((sh, i) => {
      tl.to(sh, { opacity: 0.26, duration: 0.5 }, i ? ">0.2" : "<");
      tl.from(D.kids(layers)[i], { opacity: 0, x: 10, duration: 0.3 }, "<");
    });
    B(5);
    tl.to(layers, { opacity: 0, duration: 0.3 }, "<")
      .fromTo(hand, { opacity: 0, y: 20 }, { opacity: 0.85, y: 0, duration: 0.6 }, "<0.2")
      .to(hand, { opacity: 0.07, duration: 1.6 }, ">0.3")
      .from(hTag, { opacity: 0, duration: 0.3 }, "<0.4");
    B(6);
    tl.to([hand, hTag], { opacity: 0, duration: 0.3 }, "<")
      .from(lt, { opacity: 0, duration: 0.3 }, "<0.2")
      .to(lt, { opacity: 0.3, duration: 0.1, yoyo: true, repeat: 5 }, ">")
      .to(lt, { opacity: 0, duration: 0.6 }, ">");
    tl.from(noLight, { opacity: 0, y: 10, duration: 0.6 }, "<0.2");
  };
})();
