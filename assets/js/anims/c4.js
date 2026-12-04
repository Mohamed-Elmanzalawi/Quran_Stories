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

  // ---------- 24:35 — the Verse of Light ----------
  A.lightVerse = (s, tl, o, ctx) => {
    D.sky(s, "Night");
    const st = D.stars(s, 60, 240, 20);
    K.ground(s, "#0d1330", 250);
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
    // heavens and earth lit by His light
    const dark = D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: "#02030a", opacity: 0.8 }, s);
    const sheet = K.beam(s, 300, -10, 250, 600, 700, 0.12, "#fff6d6");
    const heav = K.tag(s, 520, 84, L("السماوات", "the heavens"), 14, C.goldSoft);
    const earth = K.tag(s, 520, 270, L("الأرض", "the earth"), 14, C.goldSoft);
    // the niche in a wall
    const wall = D.el("rect", { x: 180, y: 64, width: 160, height: 186, fill: "#2b2440", stroke: "#4a3f66", "stroke-width": 2 }, s);
    const niche = D.el("path", { d: "M215 240 V140 Q215 100 260 90 Q305 100 305 140 V240 Z", fill: "#120e22", stroke: C.gold, "stroke-width": 2.5 }, s);
    const fill2 = D.glow(s, 260, 196, 64, "Gold", 0); // light of the oil
    const fill1 = D.glow(s, 260, 160, 52, "White", 0); // light of the fire
    // the lamp: vessel, oil, wick, flame, glass
    const vessel = D.el("path", { d: "M232 226 Q260 244 288 226 L280 216 H240 Z", fill: "url(#goldBar)" }, s);
    const oil = D.el("ellipse", { cx: 260, cy: 218, rx: 18, ry: 4.5, fill: "#c99a3a" }, s);
    const oilGlow = D.glow(s, 260, 218, 30, "Gold", 0);
    const wick = D.el("line", { x1: 260, y1: 216, x2: 260, y2: 196, stroke: "#8a6326", "stroke-width": 3 }, s);
    const flame = D.el("path", { d: "M260 198 Q252 186 260 168 Q268 186 260 198 Z", fill: "#fff6d6" }, s);
    const glassGlow = D.glow(s, 260, 184, 60, "White", 0);
    const glass = D.el("ellipse", { cx: 260, cy: 184, rx: 26, ry: 32, fill: "url(#glass)", stroke: "#fff", "stroke-width": 1.5 }, s);
    const pearlWhite = D.el("ellipse", { cx: 260, cy: 184, rx: 26, ry: 32, fill: "#fffbe8", opacity: 0 }, s);
    // the parable's parts, named one by one
    const legend = [
      L("مشكاة: كوة في الحائط", "a niche in the wall"),
      L("مصباح", "a lamp"),
      L("زجاجة", "glass"),
      L("كأنها كوكب دري", "like a brilliant star"),
    ].map((w, i) => K.pill(s, 95, 92 + i * 30, w, { size: 12.5, color: C.goldSoft, max: 170 }));
    // the olive tree, the sun passing over it all day
    const treeGlow = D.glow(s, 505, 170, 70, "Gold", 0);
    const olive = D.tree(s, 505, 250, 0.85, "olive");
    const sun = sunDisk(s, 440, 132, 11);
    const east = K.tag(s, 440, 164, L("لا شرقية", "not east"), 12, "#ffd9a0");
    const west = K.tag(s, 570, 164, L("ولا غربية", "nor west"), 12, "#ffd9a0");
    const oTag = K.tag(s, 505, 272, L("زيتونة مباركة", "a blessed olive tree"), 13, C.goldSoft);
    const oilPath = D.el("path", { d: "M480 190 Q400 170 300 214", fill: "none", stroke: "rgba(232,194,110,.45)", "stroke-width": 2, "stroke-dasharray": "3 6" }, s);
    const drop = D.drop(s, 480, 190, 1.6, C.gold);
    const dropGlow = D.glow(s, 400, 182, 26, "Gold", 0);
    const noFire = K.pill(s, 400, 122, L("يكاد يضيء بلا نار", "almost glows without fire"), { size: 12, color: "#ffe9a8", max: 200 });
    const lOil = K.pill(s, 395, 100, L("نور الزيت", "light of the oil"), { size: 12, color: C.gold, max: 160 });
    const lFire = K.pill(s, 395, 72, L("نور النار", "light of the fire"), { size: 12, color: "#fff", max: 160 });
    // guidance: a path of light to a home whose window lights up
    const home = D.house(s, 80, 250, 0.8);
    const path = D.g(s);
    for (let i = 0; i < 8; i++) K.dot(path, 236 - i * 20, 252 + Math.sin(i) * 3, 3);
    const guide = K.tag(s, 160, 236, L("الهداية", "guidance"), 13, C.goldSoft);

    front(s);

    B(0);
    tl.from(sheet, { opacity: 0, duration: 1.4 }, "<")
      .to(dark, { opacity: 0.25, duration: 1.6 }, "<")
      .from(heav, { opacity: 0, duration: 0.4 }, "<0.4")
      .from(earth, { opacity: 0, duration: 0.4 }, "<0.3");
    B(1);
    tl.to([heav, earth, sheet], { opacity: 0, duration: 0.4 }, "<")
      .to(dark, { opacity: 0.55, duration: 0.6 }, "<")
      .from(wall, { opacity: 0, duration: 0.6 }, "<0.2")
      .from(niche, { opacity: 0, scale: 0.8, transformOrigin: "50% 100%", duration: 0.6 }, "<0.3")
      .from(legend[0], { opacity: 0, x: -10, duration: 0.4 }, "<0.2")
      .from([vessel, oil, wick], { opacity: 0, y: 8, duration: 0.5 }, ">0.2")
      .from(flame, { opacity: 0, scale: 0, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out(2)" }, ">")
      .from(legend[1], { opacity: 0, x: -10, duration: 0.4 }, "<");
    B(2);
    tl.from(glass, { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", duration: 0.7, ease: "back.out(1.6)" }, "<")
      .from(legend[2], { opacity: 0, x: -10, duration: 0.4 }, "<0.3");
    B(3);
    tl.to(pearlWhite, { opacity: 0.7, duration: 0.7 }, "<")
      .to(glassGlow, { opacity: 1, duration: 0.7 }, "<")
      .to(glassGlow, { attr: { r: 80 }, duration: 0.6, yoyo: true, repeat: 1 }, ">")
      .from(legend[3], { opacity: 0, x: -10, duration: 0.4 }, "<");
    B(4);
    tl.from(olive, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.9, ease: "back.out(1.4)" }, "<")
      .to(treeGlow, { opacity: 0.8, duration: 0.6 }, ">")
      .from(oTag, { opacity: 0, duration: 0.3 }, "<")
      .from(sun, { opacity: 0, duration: 0.3 }, ">")
      .from(east, { opacity: 0, duration: 0.3 }, "<")
      .to(sun, { keyframes: [{ x: 65, y: -50, duration: 1.1, ease: "sine.out" }, { x: 130, y: 0, duration: 1.1, ease: "sine.in" }] }, ">")
      .from(west, { opacity: 0, duration: 0.3 }, ">-0.3")
      .from(oilPath, { opacity: 0, duration: 0.3 }, ">")
      .from(drop, { opacity: 0, duration: 0.3 }, "<")
      .to(drop, { x: -80, y: -8, duration: 0.9, ease: "power1.inOut" }, ">");
    B(5);
    tl.to(dropGlow, { opacity: 1, duration: 0.6 }, "<")
      .from(noFire, { opacity: 0, y: 6, duration: 0.4 }, "<0.2")
      .to(dropGlow, { attr: { r: 36 }, duration: 0.5, yoyo: true, repeat: 1 }, ">")
      .to(drop, { x: -180, y: 24, duration: 0.8, ease: "power1.in" }, ">")
      .to(dropGlow, { opacity: 0, duration: 0.3 }, "<")
      .to(drop, { opacity: 0, duration: 0.2 }, ">")
      .to(oil, { fill: "#ffd36b", duration: 0.4 }, "<")
      .to(oilGlow, { opacity: 1, duration: 0.6 }, "<");
    B(6);
    tl.to([noFire, east, west, oilPath], { opacity: 0, duration: 0.4 }, "<")
      .to(fill2, { opacity: 0.9, duration: 0.8 }, "<0.2")
      .from(lOil, { opacity: 0, y: 6, duration: 0.4 }, "<0.3")
      .to(fill1, { opacity: 0.9, duration: 0.8 }, ">0.2")
      .to(flame, { scaleY: 1.3, transformOrigin: "50% 100%", duration: 0.4 }, "<")
      .from(lFire, { opacity: 0, y: 6, duration: 0.4 }, "<0.3")
      .to(dark, { opacity: 0.1, duration: 0.8 }, "<")
      .to(niche, { fill: "#4a3a2a", duration: 0.8 }, "<");
    B(7);
    tl.from(home, { opacity: 0, duration: 0.4 }, "<")
      .from(D.kids(path), { opacity: 0, scale: 0, transformOrigin: "50% 50%", stagger: 0.15, duration: 0.3 }, "<0.2")
      .to(home.win, { opacity: 1, duration: 0.5 }, ">")
      .from(guide, { opacity: 0, duration: 0.3 }, "<");
    B(8);
    tl.to([lOil, lFire], { opacity: 0.5, duration: 0.4 }, "<")
      .to(oTag, { opacity: 0, duration: 0.3 }, "<");
    K.lesson(s, tl, L("مثلٌ لنور الإيمان والقرآن في قلب المؤمن", "A parable of the light of faith and the Quran in the believer's heart"), "<0.2");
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
