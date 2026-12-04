// Chapter 8 (ayat 62–64): manners with the Messenger ﷺ, and the closing: all belongs to Allah.
// The Messenger is never drawn: his gathering is shown as a lit arch that the lanterns face.
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;

  // rows of lanterns facing a lit arch (the gathering); returns {rows, arch, all}
  function assembly(s, opt = {}) {
    // a warm floor runner leading to the arch
    D.el("path", { d: "M60 236 L440 236 L470 214 L90 214 Z", fill: "rgba(232,194,110,.08)" }, s);
    const arch = K.litArch(s, opt.archX || 510, 236, 76, 124, 0.95);
    const archTag = K.tag(s, opt.archX || 510, 254, opt.archLabel || L("مجلس الأمر الجامع", "the gathering"), 12, C.goldSoft);
    const rows = [];
    const spec = opt.rows || [[118, 0.4, [170, 220, 270, 320, 370]], [162, 0.46, [140, 195, 250, 305, 360]], [208, 0.52, [110, 168, 226, 284, 342]]];
    spec.forEach(([y, sc, xs]) => {
      const r = D.g(s);
      xs.forEach((x) => D.lantern(r, x, y, sc));
      rows.push(r);
    });
    const all = rows.flatMap((r) => D.kids(r));
    return { rows, arch, archTag, all };
  }
  function warnSign(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M0 -26 L26 20 H-26 Z", fill: "#f3c14a", stroke: "#8a5a10", "stroke-width": 3, "stroke-linejoin": "round" }, G);
    D.el("rect", { x: -2.5, y: -12, width: 5, height: 18, rx: 2, fill: "#3a2512" }, G);
    D.el("circle", { cx: 0, cy: 12, r: 3, fill: "#3a2512" }, G);
    return grp;
  }

  // 24:62 — they do not leave until they ask his permission
  A.gathering = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 40, 110, 62); K.ground(s, "#141b40", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 6, "The believers are those who believe in Allah and His Messenger"],
      [7, 12, "and when they are with him on a matter of common interest"],
      [13, 16, "they do not leave until they ask his permission"],
      [17, 24, "Those who ask your permission truly believe in Allah and His Messenger"],
      [25, 32, "So when they ask leave for some affair, permit whom you will"],
      [33, 35, "and ask Allah's forgiveness for them"],
      [36, 39, "Indeed, Allah is Forgiving, Merciful"],
    ]);
    const { arch, archTag, all } = assembly(s);
    all.forEach((l) => l.querySelector("circle").setAttribute("opacity", 0.15));
    const one = all[10]; // front row, first lantern
    const believe = K.pill(s, 270, 76, L("آمنوا بالله ورسوله", "they believe in Allah and His Messenger"), { size: 13, color: C.goldSoft });
    const common = K.pill(s, 270, 76, L("اجتمعوا لأمر جامع", "gathered for a common matter"), { size: 13, color: C.goldSoft });
    const ask = D.bubble(s, 110, 152, 104, L("أستأذنك", "May I leave?"), { h: 30, size: 14, fill: "#2b3566", stroke: C.goldSoft });
    const stay = K.tag(s, 270, 252, L("لا يذهب أحد حتى يستأذن", "no one leaves without asking"), 12.5, "#bff5ec");
    const truly = K.pill(s, 270, 76, L("هؤلاء هم المؤمنون حقًّا", "these are the true believers"), { size: 13.5, color: C.gold, stroke: C.gold });
    const okM = K.mark(s, 440, 78, true, 0.95);
    const okTag = K.tag(s, 440, 106, L("أذن له", "permitted"), 12.5, "#bff5ec");
    const bm = K.beam(s, 50, 56, 230, 16, 90, 0.3);
    const forgive = K.tag(s, 60, 252, L("استغفر لهم", "forgiveness asked"), 12.5, C.goldSoft);
    const merciful = K.pill(s, 270, 76, L("غفور رحيم", "Forgiving · Merciful"), { size: 15, color: C.gold, stroke: C.gold, fill: "rgba(40,28,10,.85)" });

    gsap.set(bm, { opacity: 0 });
    gsap.set(arch.glow, { opacity: 0.25 });
    B(0);
    tl.from(all, { opacity: 0, y: 8, stagger: 0.05, duration: 0.35 }, "<")
      .to(all.map((l) => l.querySelector("circle")), { opacity: 0.8, stagger: 0.05, duration: 0.3 }, ">")
      .from(believe, { opacity: 0, duration: 0.4 }, "<0.3");
    B(1);
    tl.to(believe, { opacity: 0, duration: 0.3 }, "<")
      .from([arch, archTag], { opacity: 0, duration: 0.6 }, "<")
      .to(arch.glow, { opacity: 0.85, duration: 0.8 }, ">")
      .from(common, { opacity: 0, duration: 0.4 }, "<0.2");
    B(2);
    tl.to(common, { opacity: 0, duration: 0.3 }, "<")
      .to(one, { y: -14, duration: 0.5 }, "<")
      .from(ask, { opacity: 0, scale: 0.4, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out(2)" }, ">")
      .from(stay, { opacity: 0, duration: 0.4 }, ">0.2");
    B(3);
    tl.to(one.querySelector("circle"), { attr: { r: 90 }, opacity: 1, duration: 0.8 }, "<")
      .from(truly, { opacity: 0, y: 6, duration: 0.5 }, "<0.2");
    B(4);
    tl.to(truly, { opacity: 0, duration: 0.3 }, "<");
    K.pop(tl, okM, "<");
    tl.from(okTag, { opacity: 0, duration: 0.3 }, "<0.2")
      .to([ask, stay], { opacity: 0, duration: 0.3 }, ">0.2")
      .to(one, { x: -60, y: 0, duration: 1.4, ease: "power1.inOut" }, "<");
    B(5);
    tl.to(bm, { opacity: 1, duration: 0.8 }, "<")
      .from(forgive, { opacity: 0, duration: 0.4 }, "<0.3");
    B(6);
    tl.to([okM, okTag], { opacity: 0, duration: 0.3 }, "<")
      .from(merciful, { opacity: 0, y: 6, duration: 0.5 }, "<")
      .to(all.map((l) => l.querySelector("circle")), { opacity: 1, duration: 0.6, stagger: 0.03 }, "<");
  };

  // 24:63 — how to call the Messenger; those who slip away
  A.sneak = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 40, 110, 63); K.ground(s, "#141b40", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 8, "Do not call the Messenger as you call one another"],
      [9, 15, "Allah knows those of you who slip away, hiding behind others"],
      [16, 20, "So let those who go against his order beware"],
      [21, 27, "lest a trial strike them, or a painful punishment"],
    ]);
    // part 1: two ways of calling
    const calls = D.g(s);
    const casual = K.darkBubble(calls, 160, 120, 130, L("يا فلان!", "Hey, you!"), { size: 16, h: 40 });
    const xM = K.mark(calls, 244, 104, false, 1);
    const casTag = K.tag(calls, 160, 168, L("كما ينادي بعضكم بعضًا", "the way you call one another"), 12.5, "#cdbf9c");
    const resp = D.bubble(calls, 440, 120, 150, L("يا رسول الله", "O Messenger of Allah"), { fill: "#3a2c10", stroke: C.gold, color: "#fff1c4", size: 16, h: 40 });
    const okM = K.mark(calls, 540, 104, true, 1);
    const resTag = K.tag(calls, 440, 168, L("بأدب وتوقير", "with honour and respect"), 12.5, C.goldSoft);
    const lessonP = K.pill(calls, 300, 214, L("لا ينادى الرسول ﷺ باسمه كما ينادي بعضنا بعضًا", "The Messenger is called with honour, not like anyone else"), { size: 12.5, color: C.goldSoft });
    // part 2: the gathering, a wall, and two who slip away
    const scene = D.g(s);
    const { all } = assembly(scene, { rows: [[150, 0.42, [300, 350, 400]], [200, 0.5, [270, 330, 390]]], archX: 510 });
    const wall = D.el("rect", { x: 128, y: 170, width: 26, height: 66, rx: 3, fill: "#5a4630", stroke: "#3a2a1a", "stroke-width": 2 }, scene);
    const sneaks = D.g(s);
    const s1 = D.lantern(sneaks, 260, 150, 0.42), s2 = D.lantern(sneaks, 240, 200, 0.5);
    [s1, s2].forEach((l) => { l.halo.setAttribute("opacity", 0.2); l.querySelector("rect").setAttribute("fill", "#9b8fc4"); });
    const bm = K.beam(s, 100, 56, 236, 18, 120, 0.3);
    const knows = K.pill(s, 160, 80, L("قد يعلم الله", "Allah knows"), { size: 14, color: C.gold, stroke: C.gold });
    const path = D.el("path", { d: "M230 200 Q160 230 90 210 L40 210", fill: "none", stroke: "#d65a5a", "stroke-width": 2.5, "stroke-dasharray": "6 5" }, s);
    const against = K.tag(s, 110, 254, L("مخالفة أمره", "against his order"), 12.5, "#ff9b8f");
    const warn = warnSign(s, 250, 96, 1);
    const beware = K.tag(s, 250, 136, L("فليحذر", "beware"), 13.5, "#f3c14a");
    const storm = D.cloud(s, 80, 100, 0.9, "#3b415e");
    const bolt = D.el("path", { d: "M84 116 L70 146 L86 146 L68 182", fill: "none", stroke: "#ffe9a8", "stroke-width": 4, "stroke-linejoin": "round", opacity: 0 }, s);
    const fitna = K.pill(s, 200, 76, L("فتنة", "a trial"), { size: 13.5, color: "#ffb3a6", stroke: C.red, fill: "rgba(60,10,14,.8)" });
    const pain = K.pill(s, 300, 76, L("عذاب أليم", "painful punishment"), { size: 13.5, color: "#ffb3a6", stroke: C.red, fill: "rgba(60,10,14,.8)" });

    gsap.set([scene, sneaks, bm], { opacity: 0 });
    B(0);
    tl.from(casual, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, "<")
      .from(casTag, { opacity: 0, duration: 0.3 }, "<0.2");
    K.pop(tl, xM, ">0.2");
    tl.from(resp, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, ">0.3")
      .from(resTag, { opacity: 0, duration: 0.3 }, "<0.2");
    K.pop(tl, okM, ">0.2");
    tl.from(lessonP, { opacity: 0, duration: 0.4 }, ">0.2");
    B(1);
    tl.to(calls, { opacity: 0, duration: 0.4 }, "<")
      .to([scene, sneaks], { opacity: 1, duration: 0.6 }, "<0.2")
      .to(s1, { x: -80, y: 50, duration: 1.2, ease: "power1.inOut" }, ">0.2")
      .to(s2, { x: -40, duration: 1.2, ease: "power1.inOut" }, "<")
      .to([s1, s2], { x: "-=70", duration: 1, ease: "power1.inOut" }, ">")
      .to(bm, { opacity: 1, duration: 0.6 }, "<0.4")
      .to([s1.halo, s2.halo], { opacity: 0.8, duration: 0.5 }, "<")
      .from(knows, { opacity: 0, y: 6, duration: 0.4 }, "<0.2");
    B(2);
    tl.to(knows, { opacity: 0, duration: 0.3 }, "<");
    D.drawIn(tl, path, 1, "<");
    tl.from(against, { opacity: 0, duration: 0.3 }, "<0.5");
    K.pop(tl, warn, ">");
    tl.from(beware, { opacity: 0, duration: 0.3 }, "<0.2");
    B(3);
    tl.to([warn, beware], { opacity: 0, duration: 0.3 }, "<")
      .from(storm, { opacity: 0, x: -30, duration: 0.7 }, "<")
      .to(bolt, { opacity: 1, duration: 0.06, repeat: 5, yoyo: true }, ">")
      .from(fitna, { opacity: 0, y: 6, duration: 0.4 }, "<")
      .from(pain, { opacity: 0, y: 6, duration: 0.4 }, ">0.2")
      .to(bolt, { opacity: 1, duration: 0.2 }, "<");
  };

  // 24:64 — everything belongs to Allah; He knows; deeds return to Him
  A.allBelongs = (s, tl, o, ctx) => {
    D.sky(s, "Night");
    const B = K.beats(s, tl, ctx, [
      [1, 7, "Indeed, to Allah belongs whatever is in the heavens and the earth"],
      [8, 12, "He knows what you are upon"],
      [13, 18, "and the Day they return to Him, He will tell them what they did"],
      [19, 22, "And Allah knows all things"],
    ]);
    const heaven = D.g(s);
    D.stars(heaven, 60, 150, 64);
    D.moon(heaven, 520, 92, 16);
    const birds = D.g(s);
    [[130, 100], [160, 88], [190, 104]].forEach(([x, y]) => D.bird(birds, x, y, 0.5));
    const skyTag = K.tag(s, 520, 130, L("السماوات", "the heavens"), 13, C.goldSoft);
    const earth = D.g(s);
    D.hills(earth, 214, "#1a2452", 18);
    D.el("rect", { x: -20, y: 226, width: 640, height: 80, fill: "#141b40" }, earth);
    D.el("path", { d: "M-20 230 Q40 222 120 230 V300 H-20 Z", fill: "#1d3f6b" }, earth);
    D.tree(earth, 160, 230, 0.5, "green");
    D.palm(earth, 470, 232, 0.6);
    const houses = D.g(s);
    const hs = [220, 290, 360, 420].map((x, i) => D.house(houses, x, 232 - (i % 2) * 4, 0.55));
    const earthTag = K.tag(s, 560, 252, L("الأرض", "the earth"), 13, C.goldSoft);
    const belongs = K.pill(s, 300, 160, L("كل ذلك لله: خلقًا وملكًا", "all of it is Allah's: He created it and owns it"), { size: 13.5, color: C.gold, stroke: C.gold });
    const knows = K.pill(s, 300, 160, L("يعلم ما أنتم عليه", "He knows your state"), { size: 13.5, color: C.goldSoft });
    const scrolls = D.g(s);
    hs.forEach((h, i) => D.scroll(scrolls, [220, 290, 360, 420][i], 200, 0.36));
    const tells = K.pill(s, 300, 160, L("ينبئهم بما عملوا", "He tells them what they did"), { size: 13.5, color: C.goldSoft });
    const bm = D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: C.goldSoft, opacity: 0.09 }, s); // a soft wash: all is in His knowledge

    gsap.set(bm, { opacity: 0 });
    B(0);
    tl.from(heaven, { opacity: 0, duration: 0.8 }, "<")
      .from(skyTag, { opacity: 0, duration: 0.3 }, "<0.4")
      .from(D.kids(birds), { opacity: 0, x: -30, stagger: 0.15, duration: 0.6 }, "<")
      .from(earth, { opacity: 0, y: 20, duration: 0.8 }, ">-0.2")
      .from(D.kids(houses), { opacity: 0, y: 10, stagger: 0.12, duration: 0.4 }, "<0.3")
      .from(earthTag, { opacity: 0, duration: 0.3 }, "<")
      .from(belongs, { opacity: 0, y: 6, duration: 0.5 }, ">0.1");
    B(1);
    tl.to(belongs, { opacity: 0, duration: 0.3 }, "<")
      .to(hs.map((h) => h.win), { opacity: 1, stagger: 0.3, duration: 0.3 }, "<0.2")
      .from(knows, { opacity: 0, y: 6, duration: 0.4 }, "<0.4");
    B(2);
    tl.to(knows, { opacity: 0, duration: 0.3 }, "<")
      .from(D.kids(scrolls), { opacity: 0, duration: 0.3, stagger: 0.15 }, "<")
      .to(D.kids(scrolls), { y: (i) => -100 - (i % 2) * 10, x: (i) => (i - 1.5) * 26, duration: 1.6, stagger: 0.15, ease: "power1.inOut" }, ">")
      .from(tells, { opacity: 0, y: 6, duration: 0.4 }, ">-0.2")
      .to(D.kids(scrolls), { scale: 1.5, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.08 }, ">");
    B(3);
    tl.to(bm, { opacity: 0.09, duration: 1 }, "<");
    K.lesson(s, tl, L("كل شيء لله، وإليه نرجع", "Everything is Allah's, and to Him we return"), "<0.4");
  };
})();
