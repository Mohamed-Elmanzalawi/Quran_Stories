// Chapter 5 (ayat 41–46): signs of Allah in creation — praise, dominion, clouds, night and day, creatures.
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;

  // a sun without rays: a warm disc with a soft glow
  const sunDisk = (p, x, y, r = 22) => {
    const grp = D.place(p, x, y);
    D.glow(grp.inner, 0, 0, r * 3, "Gold", 0.8);
    D.el("circle", { r, fill: "#ffd36b" }, grp.inner);
    return grp;
  };
  // small gold motes that rise straight up from a point (praise going up)
  const motes = (p, xs, y, n = 3) => {
    const grp = D.g(p);
    xs.forEach((x) => { for (let i = 0; i < n; i++) D.el("circle", { cx: x + (i - 1) * 6, cy: y - i * 4, r: 2.2, fill: C.goldSoft, opacity: 0 }, grp); });
    return grp;
  };
  const rise = (tl, grp, pos, h = 46) =>
    tl.fromTo(grp.children, { opacity: 0, y: 0 }, { keyframes: [{ opacity: 1, y: -h * 0.4, duration: 0.5 }, { opacity: 0, y: -h, duration: 0.8 }], stagger: 0.05 }, pos);

  // 24:41 — everything in the heavens and earth glorifies Allah, and the birds with wings spread
  A.glorify = (s, tl, o, ctx) => {
    D.sky(s, "Dawn"); D.stars(s, 40, 110, 41);
    D.hills(s, 236, "#2a2b4a", 16);
    const B = K.beats(s, tl, ctx, [
      [1, 10, "Do you not see that all in the heavens and earth glorify Allah"],
      [11, 12, "and the birds with wings spread"],
      [13, 17, "each knows its own prayer and praise"],
      [18, 21, "and Allah knows well what they do"],
    ]);
    const mn = D.moon(s, 525, 86, 15);
    const heav = K.tag(s, 525, 120, L("السماوات", "the heavens"), 12, C.goldSoft);
    const earth = D.g(s);
    const pal = D.palm(earth, 70, 240, 0.85);
    const tr = D.tree(earth, 165, 242, 0.7, "green");
    const fl = [430, 465, 500].map((x, i) => D.flower(earth, x, 222, 0.55, i % 2 ? "#f6dfa4" : "#f2a7c3"));
    const earthTag = K.tag(s, 300, 252, L("الأرض", "the earth"), 12, "#dff5d0");
    const m1 = motes(s, [70, 165, 430, 465, 500, 525], 170);
    // the birds
    const flock = D.g(s);
    [[0, 0], [-32, 16], [32, 16], [-64, 32], [64, 32]].forEach(([x, y]) => D.bird(flock, 300 + x, 92 + y, 0.85));
    const wingsTag = K.tag(s, 300, 152, L("صافّات أجنحتها", "wings spread"), 12, C.cream);
    // each in its own way: a soft glow behind each creature in turn
    const glows = D.g(s);
    [[70, 160], [165, 175], [300, 105], [465, 210], [525, 86]].forEach(([x, y]) => D.glow(glows, x, y, 40, "Gold", 0));
    s.insertBefore(glows, earth);
    const eachTag = K.tag(s, 300, 196, L("كلٌّ يعرف كيف يسبّح", "each knows how to glorify Him"), 13, C.goldSoft);
    // Allah's knowledge covers all
    const light = K.beam(s, 300, 56, 250, 260, 660, 0.12);
    const knows = K.pill(s, 300, 196, L("الله عليم بما يفعلون", "Allah knows what they do"), { size: 13, color: C.goldSoft });

    B(0);
    tl.from(D.kids(earth), { opacity: 0, y: 12, stagger: 0.12, duration: 0.5 }, "<")
      .from([mn, heav, earthTag], { opacity: 0, duration: 0.5 }, "<0.3")
      .to([pal, tr], { rotation: -5, transformOrigin: "50% 100%", duration: 0.7, yoyo: true, repeat: 1, ease: "sine.inOut" }, ">")
      .to(fl, { rotation: 8, transformOrigin: "50% 100%", duration: 0.7, yoyo: true, repeat: 1, ease: "sine.inOut" }, "<");
    rise(tl, m1, "<0.2");
    B(1);
    tl.fromTo(flock, { x: -440 }, { x: 0, duration: 2.2, ease: "power1.out" }, "<")
      .to(flock.querySelectorAll("path"), { scaleY: 0.3, transformOrigin: "50% 50%", duration: 0.22, repeat: 7, yoyo: true, stagger: 0.03 }, "<")
      .from(wingsTag, { opacity: 0, duration: 0.4 }, ">-0.3");
    B(2);
    tl.to(wingsTag, { opacity: 0, duration: 0.3 }, "<")
      .to(glows.children, { opacity: 0.75, duration: 0.45, stagger: 0.35 }, "<")
      .from(eachTag, { opacity: 0, duration: 0.4 }, "<0.4")
      .to(glows.children, { opacity: 0.35, duration: 0.5 }, ">");
    B(3);
    tl.to(eachTag, { opacity: 0, duration: 0.3 }, "<")
      .from(light, { opacity: 0, duration: 0.9 }, "<")
      .from(knows, { opacity: 0, y: 8, duration: 0.5 }, "<0.4");
    K.lesson(s, tl, L("كل ما في الكون يسبّح الله", "All of creation glorifies Allah"), ">0.2");
  };

  // 24:42 — the dominion is Allah's, and to Him is the return
  A.dominion = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 60, 150, 42);
    const B = K.beats(s, tl, ctx, [
      [1, 4, "To Allah belongs the dominion of the heavens and the earth"],
      [5, 7, "and to Allah is the final return"],
    ]);
    const mn = D.moon(s, 110, 96, 16);
    D.hills(s, 176, "#16204a", 14);
    const earthFill = D.el("rect", { x: -20, y: 176, width: 640, height: 140, fill: "#16204a" }, s);
    const sea = D.el("path", { d: "M380 214 Q440 206 500 214 T620 214 V250 H380 Z", fill: "#21407a", opacity: 0.9 }, s);
    const land = D.g(s);
    D.house(land, 90, 246, 0.5); D.tree(land, 170, 246, 0.5, "green"); D.palm(land, 240, 246, 0.55);
    D.house(land, 540, 246, 0.5, { dome: true });
    const heavTag = K.tag(s, 300, 92, L("السماوات", "the heavens"), 13, C.goldSoft);
    const earthTag = K.tag(s, 300, 206, L("الأرض", "the earth"), 13, "#dff5d0");
    const frame = D.el("path", { d: "M38 62 H562 Q578 62 578 78 V242 Q578 258 562 258 H38 Q22 258 22 242 V78 Q22 62 38 62 Z", fill: "none", stroke: C.gold, "stroke-width": 3 }, s);
    const own = K.pill(s, 300, 150, L("الملك كله لله وحده", "all of it belongs to Allah alone"), { size: 14, color: C.goldSoft });
    // the return: every light travels along its path to one lit arch
    const arch = K.litArch(s, 300, 246, 54, 84, 0.95);
    const retTag = K.tag(s, 300, 126, L("إليه المصير", "to Him is the return"), 13, C.goldSoft);
    const paths = D.g(s);
    const starts = [[90, 220], [170, 214], [240, 206], [540, 220], [110, 96], [470, 90], [440, 230]];
    starts.forEach(([x, y]) => D.el("path", { d: `M${x} ${y} Q${(x + 300) / 2} ${Math.min(y, 190) - 30} 300 205`, fill: "none", stroke: C.goldSoft, "stroke-width": 1.5, "stroke-dasharray": "3 6", opacity: 0.7 }, paths));
    const travellers = D.g(s);
    starts.forEach(([x, y]) => K.dot(travellers, x, y, 4.5));

    B(0);
    tl.from([mn, heavTag], { opacity: 0, duration: 0.5 }, "<")
      .from([earthFill, sea, ...D.kids(land), earthTag], { opacity: 0, duration: 0.5, stagger: 0.1 }, "<0.3");
    D.drawIn(tl, frame, 1.4, ">");
    tl.from(own, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, ">-0.2");
    B(1);
    tl.to([own, heavTag], { opacity: 0, duration: 0.3 }, "<")
      .from(arch, { opacity: 0, y: 14, duration: 0.6 }, "<")
      .from(retTag, { opacity: 0, duration: 0.4 }, "<0.3")
      .from(paths.children, { opacity: 0, duration: 0.4, stagger: 0.08 }, ">")
      .from(D.kids(travellers), { opacity: 0, scale: 0.2, transformOrigin: "50% 50%", duration: 0.3, stagger: 0.06 }, "<");
    D.kids(travellers).forEach((d, i) => {
      const [x, y] = starts[i];
      const mx = (x + 300) / 2, my = Math.min(y, 190) - 30;
      tl.to(d, { keyframes: [{ x: (mx - x) * 0.9, y: (my - y) * 0.9, duration: 0.8, ease: "sine.out" }, { x: 300 - x, y: 205 - y, duration: 0.8, ease: "sine.in" }, { opacity: 0, duration: 0.25 }] }, `>-${i ? 1.7 : 0}`);
    });
    tl.to(arch.glow, { attr: { r: 110 }, duration: 0.6 }, ">-0.2");
  };

  // 24:43 — clouds driven, joined, piled up; rain; hail that strikes or is turned away; lightning
  A.cloudsRain = (s, tl, o, ctx) => {
    D.sky(s, "Day");
    const storm = D.sky(s, "Storm");
    gsap.set(storm, { opacity: 0 });
    D.hills(s, 226, "#5c8f5a", 16);
    D.hills(s, 244, "#3f6f45", 10);
    const B = K.beats(s, tl, ctx, [
      [1, 6, "Do you not see that Allah drives the clouds"],
      [7, 9, "then joins them together"],
      [10, 12, "then piles them up in layers"],
      [13, 17, "and you see the rain come out from within"],
      [18, 25, "He sends down hail from mountains of cloud"],
      [26, 33, "striking whom He wills, turning it from whom He wills"],
      [34, 38, "its lightning's flash nearly takes away the sight"],
    ]);
    const hit = D.house(s, 110, 244, 0.72);
    const safe = D.house(s, 500, 244, 0.72);
    // three small clouds that the wind drives in
    const small = [[200, 100], [300, 84], [400, 100]].map(([x, y]) => D.cloud(s, x, y, 0.55, "#eef0fa"));
    const driveTag = K.tag(s, 300, 138, L("يسوق السحاب", "driving the clouds"), 13, "#1d2b4a");
    // the joined cloud, then the pile
    const big = D.cloud(s, 300, 124, 1.25, "#e3e5f3");
    const pile = [D.cloud(s, 266, 96, 0.8, "#d9dcee"), D.cloud(s, 334, 90, 0.72, "#d9dcee")];
    const pileTag = K.pill(s, 450, 96, L("ركامًا", "piled up"), { size: 12 });
    // rain, flowers that drink it
    const rain = D.g(s, { stroke: "#bfe3f5", "stroke-width": 2, "stroke-linecap": "round" });
    for (let i = 0; i < 18; i++) D.el("line", { x1: 236 + ((i * 41) % 130), y1: 150, x2: 233 + ((i * 41) % 130), y2: 162, opacity: 0 }, rain);
    const blooms = [190, 240, 360, 410].map((x, i) => D.flower(s, x, 222, 0.5, i % 2 ? "#f6dfa4" : "#f2a7c3"));
    const rainTag = K.pill(s, 300, 184, L("المطر يخرج من خلاله", "rain from within it"), { size: 11.5 });
    // hail from the cloud mountains
    const hail = [0, 1, 2, 3, 4].map((i) => D.place(s, 250 + i * 25, 150));
    hail.forEach((h) => D.el("circle", { r: 4.5, fill: "#f4f8ff", stroke: "#8ea3c4", "stroke-width": 1.2 }, h.inner));
    const hailTag = K.pill(s, 300, 184, L("بَرَد من جبال السحاب", "hail from mountains of cloud"), { size: 11.5 });
    const toHit = [0, 1].map(() => { const h = D.place(s, 262, 150); D.el("circle", { r: 4.5, fill: "#f4f8ff", stroke: "#8ea3c4", "stroke-width": 1.2 }, h.inner); return h; });
    const toSafe = [0, 1].map(() => { const h = D.place(s, 338, 150); D.el("circle", { r: 4.5, fill: "#f4f8ff", stroke: "#8ea3c4", "stroke-width": 1.2 }, h.inner); return h; });
    const hitTag = K.pill(s, 110, 168, L("يصيب به من يشاء", "strikes whom He wills"), { size: 11, color: "#ffb3a6", stroke: C.red });
    const safeTag = K.pill(s, 500, 168, L("ويصرفه عمّن يشاء", "turns it from whom He wills"), { size: 11, color: C.teal, stroke: C.teal });
    // lightning
    const bolt = D.el("path", { d: "M300 152 L284 186 L304 186 L286 226", fill: "none", stroke: "#fff6a8", "stroke-width": 4, "stroke-linejoin": "round", "stroke-linecap": "round", opacity: 0 }, s);
    const boltTag = K.pill(s, 300, 238, L("يكاد سنا برقه يذهب بالأبصار", "its flash nearly takes away the sight"), { size: 11.5, color: "#fff6a8" });
    K.alive(s, small, blooms);

    gsap.set([big, ...pile, ...hail, ...toHit, ...toSafe], { opacity: 0 });
    B(0);
    K.wind(s, tl, 74, "<", { dir: 1, x: 20 });
    small.forEach((c, i) => tl.from(c, { x: -330 + i * 40, duration: 1.6, ease: "power2.out" }, i ? "<0.25" : "<0.2"));
    small.forEach((c, i) => K.act(tl, c, "hop", i ? "<0.1" : ">-0.2", { h: 8 }));
    tl.from(driveTag, { opacity: 0, duration: 0.4 }, "<");
    B(1);
    tl.to(driveTag, { opacity: 0, duration: 0.3 }, "<")
      .to(small[0], { x: 62, y: 24, duration: 0.7, ease: "power2.in" }, "<")
      .to(small[1], { y: 40, duration: 0.7, ease: "power2.in" }, "<")
      .to(small[2], { x: -62, y: 24, duration: 0.7, ease: "power2.in" }, "<")
      .to(small, { scaleX: 1.15, scaleY: 0.86, transformOrigin: "50% 50%", duration: 0.1 }, ">")
      .to(small, { opacity: 0, duration: 0.25 }, ">")
      .to(big, { opacity: 1, duration: 0.01 }, "<");
    K.act(tl, big, "popIn", "<", { fy: 0.6 });
    K.puff(s, tl, 300, 136, "<", { color: "#ffffff", spread: 50, n: 9 });
    B(2);
    pile.forEach((c, i) => { tl.to(c, { opacity: 1, duration: 0.01 }, i ? ">-0.2" : "<"); K.act(tl, c, "dropIn", "<", { h: 60 }); });
    tl.to(storm, { opacity: 1, duration: 1.2 }, "<")
      .to([big.puffs, ...pile.map((c) => c.puffs)], { fill: "#8d92b4", duration: 1.2 }, "<");
    K.act(tl, pileTag, "popIn", "<0.4", { fy: 0.5 });
    B(3);
    tl.to(pileTag, { opacity: 0, duration: 0.3 }, "<")
      .fromTo(rain.children, { opacity: 0, y: 0 }, { opacity: 0.9, y: 72, duration: 0.55, stagger: { each: 0.06, repeat: 2 }, ease: "power1.in", immediateRender: false }, "<");
    [236, 280, 322, 362].forEach((x, i) => K.splash(s, tl, x, 232, `<${0.5 + i * 0.12}`));
    blooms.forEach((f, i) => K.act(tl, f, "popIn", i ? "<0.15" : ">-0.6"));
    K.act(tl, rainTag, "popIn", "<", { fy: 0.5 });
    tl.to(rain.children, { opacity: 0, duration: 0.3 }, ">0.6");
    B(4);
    tl.to(rainTag, { opacity: 0, duration: 0.3 }, "<")
      .to(pile.map((c) => c.puffs), { fill: "#b9c3df", duration: 0.6 }, "<")
      .to(hail, { opacity: 1, duration: 0.1, stagger: 0.12 }, "<0.2")
      .to(hail, { y: 80, duration: 0.6, stagger: 0.12, ease: PL_LAND() }, "<");
    K.puff(s, tl, 300, 230, ">-0.3", { color: "#eef3ff" });
    K.act(tl, hailTag, "popIn", "<", { fy: 0.5 });
    B(5);
    tl.to([hailTag, ...hail], { opacity: 0, duration: 0.3 }, "<")
      .to([...toHit, ...toSafe], { opacity: 1, duration: 0.1 }, "<");
    toHit.forEach((h, i) => K.act(tl, h, "glide", `<${i * 0.2}`, { path: `M0,0 Q-80,-10 ${-146 + i * 14},${46 + i * 2}`, dur: 0.7, dx: -150, dy: 46 }));
    K.act(tl, hit, "tremble", ">-0.1", { dur: 0.5 });
    K.puff(s, tl, 112, 198, "<", { color: "#eef3ff" });
    K.act(tl, hitTag, "popIn", "<", { fy: 0.5 });
    toSafe.forEach((h, i) => K.act(tl, h, "glide", `>${i ? -0.5 : 0.2}`, { path: `M0,0 C90,-50 170,${-44 - i * 8} 205,${-6 - i * 6} S245,${70 + i * 4} ${252 + i * 14},${82}`, dur: 1.2, dx: 252, dy: 82 }));
    K.act(tl, safeTag, "popIn", "<0.3", { fy: 0.5 });
    tl.to(safe.win, { opacity: 1, duration: 0.4 }, "<");
    B(6);
    tl.to([hitTag, safeTag, ...toHit, ...toSafe], { opacity: 0, duration: 0.3 }, "<")
      .to(bolt, { opacity: 1, duration: 0.05 }, ">");
    D.drawIn(tl, bolt, 0.2, "<");
    K.flash(s, tl, "<0.1", { max: 0.9, dur: 0.7 });
    K.shake(tl, s, "<", { amp: 5 });
    tl.to(bolt, { opacity: 0, duration: 0.3 }, ">");
    K.act(tl, boltTag, "popIn", "<", { fy: 0.5 });
    tl.to(bolt, { opacity: 1, duration: 0.05 }, ">0.4");
    K.flash(s, tl, "<", { max: 0.75, dur: 0.5 });
    tl.to(bolt, { opacity: 0, duration: 0.3 }, ">");
  };
  const PL_LAND = () => (AK.PL.bounce ? "qs.land" : "bounce.out");

  // 24:44 — night and day alternate, growing longer and shorter
  A.dayNight = (s, tl, o, ctx) => {
    const night = D.sky(s, "Night");
    const day = D.sky(s, "Day");
    const dusk = D.sky(s, "Dusk");
    gsap.set([day, dusk], { opacity: 0 });
    const stars = D.stars(s, 40, 170, 44);
    const B = K.beats(s, tl, ctx, [
      [1, 4, "Allah alternates the night and the day"],
      [5, 10, "in that is a lesson for those who have insight"],
    ]);
    const sunG = sunDisk(s, 110, 250, 22);
    const mn = D.moon(s, 110, 250, 16);
    D.hills(s, 236, "#0f1633", 18);
    // how much of the day is daylight: the bar changes with the seasons
    const barBg = D.el("rect", { x: 170, y: 252, width: 260, height: 12, rx: 6, fill: "#1b2660", stroke: C.goldSoft, "stroke-width": 1 }, s);
    const dayBar = D.el("rect", { x: 170, y: 252, width: 130, height: 12, rx: 6, fill: C.goldSoft }, s);
    const dTag = K.tag(s, 150, 262, L("نهار", "day"), 11, C.goldSoft);
    const nTag = K.tag(s, 452, 262, L("ليل", "night"), 11, "#9fb0e6");
    const lenTag = K.tag(s, 300, 288, L("يطول ويقصر", "grows longer and shorter"), 11, "#cdbf9c");
    // reflection: a lit window and a lamp
    const home = D.house(s, 470, 236, 0.8);
    const lamp = D.lantern(s, 520, 160, 0.55);
    const ins = K.pill(s, 300, 150, L("عبرة لمن يتأمّل", "a lesson for those who reflect"), { size: 14, color: C.goldSoft });

    const t0 = B(0), t = t0 + 0.5, t2 = t + 5.4;
    tl.from([barBg, dayBar, dTag, nTag], { opacity: 0, duration: 0.4 }, t0)
      // day 1 (long)
      .to(day, { opacity: 1, duration: 1 }, t)
      .to(stars, { opacity: 0, duration: 1 }, t)
      .to(sunG, { keyframes: [{ x: 190, y: -170, duration: 1.4, ease: "sine.out" }, { x: 380, y: 0, duration: 1.4, ease: "sine.in" }] }, t)
      .to(dayBar, { attr: { width: 170 }, duration: 2.8, ease: "none" }, t)
      .from(lenTag, { opacity: 0, duration: 0.4 }, t + 1)
      .to(dusk, { opacity: 1, duration: 0.7 }, t + 2.1)
      .to([day, dusk], { opacity: 0, duration: 0.8 }, t + 2.8)
      .to(stars, { opacity: 1, duration: 0.8 }, t + 2.8)
      .to(mn, { keyframes: [{ x: 190, y: -150, duration: 1.2, ease: "sine.out" }, { x: 380, y: 0, duration: 1.2, ease: "sine.in" }] }, t + 2.9)
      // day 2 (short, a longer night)
      .set(sunG, { x: 0, y: 0 }, t2 - 0.05)
      .set(mn, { x: 0, y: 0 }, t2 - 0.05)
      .to(day, { opacity: 1, duration: 0.8 }, t2)
      .to(stars, { opacity: 0, duration: 0.8 }, t2)
      .to(sunG, { keyframes: [{ x: 190, y: -110, duration: 0.9, ease: "sine.out" }, { x: 380, y: 0, duration: 0.9, ease: "sine.in" }] }, t2)
      .to(dayBar, { attr: { width: 90 }, duration: 1.8, ease: "none" }, t2)
      .to(day, { opacity: 0, duration: 0.8 }, t2 + 1.5)
      .to(stars, { opacity: 1, duration: 0.8 }, t2 + 1.5);
    B(1);
    tl.from(home, { opacity: 0, y: 14, duration: 0.5 }, "<")
      .to(home.win, { opacity: 1, duration: 0.5 }, ">")
      .from(lamp, { opacity: 0, y: -14, duration: 0.5 }, "<")
      .from(ins, { opacity: 0, scale: 0.7, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, "<0.2");
  };

  // simple animal silhouettes (no people): a snake, a two-legged bird, a four-legged camel
  const walker = (p, x, y) => {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("ellipse", { cx: 0, cy: -34, rx: 18, ry: 13, fill: "#e8e0d0" }, G);
    D.el("circle", { cx: 16, cy: -50, r: 7, fill: "#e8e0d0" }, G);
    D.el("path", { d: "M22 -52 l8 3 l-8 2 Z", fill: C.gold }, G);
    D.el("path", { d: "M-16 -36 q -10 -2 -14 6", stroke: "#cfc6b2", "stroke-width": 4, fill: "none", "stroke-linecap": "round" }, G);
    const legs = D.g(G);
    D.el("path", { d: "M-4 -22 V0 l5 0", stroke: C.gold, "stroke-width": 3, fill: "none" }, legs);
    D.el("path", { d: "M6 -22 V0 l5 0", stroke: C.gold, "stroke-width": 3, fill: "none" }, legs);
    grp.legs = legs;
    return grp;
  };
  const snake = (p, x, y) => {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("path", { d: "M-40 0 q 10 -12 20 0 t 20 0 t 20 0 t 16 -2", stroke: "#7aa04a", "stroke-width": 8, fill: "none", "stroke-linecap": "round" }, G);
    D.el("circle", { cx: 37, cy: -2, r: 5.5, fill: "#7aa04a" }, G);
    D.el("circle", { cx: 39, cy: -4, r: 1.3, fill: "#1a1a1a" }, G);
    return grp;
  };
  const fish = (p, x, y, s = 1, fill = "#f6b26b") => {
    const grp = D.place(p, x, y, s);
    D.el("path", { d: "M-14 0 Q0 -10 14 0 Q0 10 -14 0 Z M-14 0 L-22 -7 L-22 7 Z", fill }, grp.inner);
    return grp;
  };

  // 24:45 — every creature from water: on bellies, on two legs, on four
  A.creatures = (s, tl, o, ctx) => {
    D.sky(s, "Day"); K.ground(s, "#7a8a4a", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 6, "Allah created every creature from water"],
      [7, 11, "some of them crawl on their bellies"],
      [12, 16, "some walk on two legs"],
      [17, 21, "and some walk on four"],
      [22, 25, "Allah creates whatever He wills"],
      [26, 31, "Allah has power over all things"],
    ]);
    const drop = D.drop(s, 300, 110, 4.2, "#5fb0ff");
    const waterTag = K.tag(s, 300, 82, L("ماء", "water"), 14, "#dff3ff");
    const pool = D.el("ellipse", { cx: 300, cy: 238, rx: 40, ry: 7, fill: "#5fb0ff", opacity: 0.85 }, s);
    const ripple = D.el("ellipse", { cx: 300, cy: 238, rx: 40, ry: 7, fill: "none", stroke: "#bfe3f5", "stroke-width": 2, opacity: 0 }, s);
    const streams = D.g(s);
    ["M290 236 Q200 200 115 230", "M300 230 Q300 200 300 206", "M310 236 Q400 200 485 230"].forEach((d) => D.el("path", { d, stroke: "#9fd3ff", "stroke-width": 3, fill: "none", "stroke-dasharray": "4 6" }, streams));
    const sn = snake(s, 110, 232);
    const wk = walker(s, 300, 234);
    const cm = D.camel(s, 485, 236, 0.85, "#8a6a44");
    const t1 = K.tag(s, 110, 258, L("على بطنه", "on its belly"), 12, C.cream);
    const t2 = K.tag(s, 300, 258, L("على رجلين", "on two legs"), 12, C.cream);
    const t3 = K.tag(s, 485, 258, L("على أربع", "on four"), 12, C.cream);
    // more of His creation
    const more = D.g(s);
    fish(more, 288, 238, 0.6); D.bird(more, 180, 110, 0.6); D.bird(more, 420, 96, 0.55, "#f6dfa4");
    D.flower(more, 200, 216, 0.45); D.flower(more, 400, 216, 0.45, "#f6dfa4");
    const wills = K.pill(s, 300, 150, L("يخلق الله ما يشاء", "Allah creates what He wills"), { size: 13, color: C.goldSoft });
    const light = K.beam(s, 300, 56, 236, 260, 640, 0.12);
    s.insertBefore(light, s.children[1]);
    const power = K.pill(s, 300, 150, L("على كل شيء قدير", "able to do all things"), { size: 14, color: C.goldSoft, stroke: C.gold });

    B(0);
    tl.from([drop, waterTag], { y: -60, opacity: 0, duration: 0.8, ease: "bounce.out" }, "<")
      .to(drop, { y: 110, scale: 0.3, transformOrigin: "50% 50%", duration: 0.6, ease: "power1.in" }, ">0.3")
      .to(drop, { opacity: 0, duration: 0.1 }, ">")
      .to(waterTag, { opacity: 0, duration: 0.3 }, "<")
      .from(pool, { scaleX: 0, transformOrigin: "50% 50%", duration: 0.4 }, "<")
      .fromTo(ripple, { opacity: 0.9, scale: 1 }, { opacity: 0, scale: 2, transformOrigin: "50% 50%", duration: 0.8 }, "<");
    D.kids(streams).forEach((p) => D.drawIn(tl, p, 0.8, "<0.1"));
    B(1);
    tl.from(sn, { opacity: 0, scale: 0.3, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out(2)" }, "<")
      .from(t1, { opacity: 0, duration: 0.3 }, "<0.3")
      .to(sn, { x: 30, duration: 1.2, ease: "sine.inOut" }, ">")
      .to(sn, { scaleY: 0.7, transformOrigin: "50% 100%", duration: 0.3, yoyo: true, repeat: 3 }, "<");
    B(2);
    tl.from(wk, { opacity: 0, scale: 0.3, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out(2)" }, "<")
      .from(t2, { opacity: 0, duration: 0.3 }, "<0.3")
      .to(wk, { y: -4, duration: 0.2, yoyo: true, repeat: 5 }, ">")
      .to(wk.legs, { skewX: 15, duration: 0.2, yoyo: true, repeat: 5 }, "<");
    B(3);
    tl.from(cm, { opacity: 0, scale: 0.3, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out(2)" }, "<")
      .from(t3, { opacity: 0, duration: 0.3 }, "<0.3")
      .to(cm, { x: -20, duration: 1.2, ease: "sine.inOut" }, ">");
    B(4);
    tl.to(streams, { opacity: 0, duration: 0.3 }, "<")
      .from(D.kids(more), { opacity: 0, scale: 0, transformOrigin: "50% 50%", stagger: 0.18, duration: 0.45, ease: "back.out(2)" }, "<")
      .from(wills, { opacity: 0, y: 8, duration: 0.4 }, "<0.3");
    B(5);
    tl.to(wills, { opacity: 0, duration: 0.3 }, "<")
      .from(light, { opacity: 0, duration: 0.8 }, "<")
      .from(power, { opacity: 0, scale: 0.7, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, "<0.3");
  };

  // 24:46 — clear signs sent down; guidance to the straight path
  A.clearSigns = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 50, 200, 46); K.ground(s, "#121a3f", 240);
    const B = K.beats(s, tl, ctx, [
      [1, 4, "We have sent down clear signs"],
      [5, 8, "and Allah guides whom He wills"],
      [9, 11, "to a straight path"],
    ]);
    const bm = K.beam(s, 100, 56, 236, 16, 120, 0.25);
    const stand = K.rahl(s, 100, 238, 1);
    const signsTag = K.tag(s, 100, 262, L("آيات مبيّنات", "clear signs"), 13, C.goldSoft);
    // confusing dim paths
    const wind = D.g(s);
    ["M250 250 C 180 200, 330 170, 230 120", "M260 250 C 360 220, 200 170, 330 110", "M270 250 C 420 210, 400 150, 380 90"].forEach((d) =>
      D.el("path", { d, stroke: "#4d4870", "stroke-width": 3, fill: "none", "stroke-dasharray": "4 8" }, wind));
    const seeker = K.dot(s, 260, 252, 6);
    const lit = D.glow(s, 260, 252, 46, "Gold", 0);
    s.insertBefore(lit, K.top(seeker, s));
    const guideTag = K.tag(s, 200, 228, L("يهديه الله", "guided by Allah"), 12, C.goldSoft);
    // the straight path to the lit arch
    const arch = K.litArch(s, 500, 236, 60, 100, 0.95);
    gsap.set(arch.glow, { opacity: 0 });
    const road = D.el("path", { d: "M260 252 L500 222", stroke: C.gold, "stroke-width": 7, "stroke-linecap": "round", fill: "none" }, s);
    s.insertBefore(road, K.top(seeker, s));
    const roadTag = K.tag(s, 390, 210, L("صراط مستقيم", "the straight path"), 13, C.goldSoft);

    B(0);
    tl.from(bm, { opacity: 0, scaleY: 0, transformOrigin: "50% 0%", duration: 0.8 }, "<")
      .from(stand, { opacity: 0, y: -40, duration: 0.8, ease: "power2.out" }, "<0.3")
      .from(D.kids(stand.book.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.06, duration: 0.25 }, ">")
      .from(signsTag, { opacity: 0, duration: 0.4 }, "<");
    B(1);
    tl.from(wind.children, { opacity: 0, stagger: 0.15, duration: 0.4 }, "<")
      .from(seeker, { opacity: 0, duration: 0.4 }, "<")
      .to(seeker, { keyframes: [{ x: -14, duration: 0.4 }, { x: 10, duration: 0.4 }, { x: 0, duration: 0.3 }] }, ">")
      .to(lit, { opacity: 0.9, duration: 0.6 }, ">")
      .from(guideTag, { opacity: 0, duration: 0.4 }, "<")
      .to(wind.children, { opacity: 0.25, duration: 0.5 }, "<");
    B(2);
    tl.from(arch, { opacity: 0, duration: 0.5 }, "<");
    D.drawIn(tl, road, 1, "<0.2");
    tl.from(roadTag, { opacity: 0, duration: 0.4 }, "<0.5")
      .to([seeker, lit], { x: 240, y: -30, duration: 2, ease: "power1.inOut" }, ">")
      .to(arch.glow, { opacity: 0.9, duration: 0.6 }, ">-0.3");
  };
})();
