// Chapter opening scenes (bigger, story-setting animations) and the surah hero.
// Same rule as the ayah scenes: symbols, nature and light only — never people.
// Light is shown as lamps, lit windows and arches, and light falling downward; no circles of rays or stars.
(function () {
  const { C } = D;
  const S = {};

  // The lamp of the Verse of Light: a glass lamp hanging in a niche (mishkat), glowing like a pearl.
  function glassLamp(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    const halo = D.glow(G, 0, 10, 70, "Gold", 0.75);
    const core = D.glow(G, 0, 12, 30, "White", 0.85);
    D.el("line", { x1: 0, y1: -70, x2: 0, y2: -26, stroke: C.gold, "stroke-width": 1.6, "stroke-dasharray": "3 2" }, G);
    D.el("path", { d: "M-10 -26 H10 L14 -16 H-14 Z", fill: "url(#goldBar)" }, G);
    D.el("path", { d: "M-9 -16 Q-30 -2 -24 18 Q-16 36 0 36 Q16 36 24 18 Q30 -2 9 -16 Z", fill: "#fff6dc", "fill-opacity": 0.42, stroke: C.goldSoft, "stroke-width": 1.4 }, G);
    const flame = D.el("path", { d: "M0 22 Q-7 12 0 -2 Q7 12 0 22 Z", fill: "#fffbe8" }, G);
    D.el("path", { d: "M-12 36 H12 L7 44 H-7 Z", fill: "url(#goldBar)" }, G);
    grp.flame = flame; grp.halo = halo; grp.core = core;
    return grp;
  }

  // a small olive branch (leaves + olives), drawn along a curve
  function oliveBranch(p, x, y, s = 1, flip = false) {
    const grp = D.place(p, x, y, s), G = D.g(grp.inner, flip ? { transform: "scale(-1,1)" } : {});
    const stem = D.el("path", { d: "M0 0 Q30 -26 70 -34", fill: "none", stroke: "#6b4a2b", "stroke-width": 2.5, "stroke-linecap": "round" }, G);
    const leaves = D.g(G);
    [[14, -10, -40], [26, -18, 30], [38, -22, -30], [50, -28, 25], [62, -31, -20], [72, -34, 10]].forEach(([lx, ly, r]) =>
      D.el("ellipse", { cx: lx, cy: ly, rx: 9, ry: 3.2, fill: C.olive, transform: `rotate(${r} ${lx} ${ly})` }, leaves));
    [[30, -12], [55, -22]].forEach(([ox, oy]) => D.el("ellipse", { cx: ox, cy: oy, rx: 3.2, ry: 4.2, fill: "#3b4a1e" }, leaves));
    grp.stem = stem; grp.leaves = leaves;
    return grp;
  }
  S.glassLamp = glassLamp;

  // Hero for the surah page: the niche with its lamp, light falling softly downward (light upon light)
  S.hero = (s, tl) => {
    s.setAttribute("preserveAspectRatio", "xMidYMin slice");
    D.sky(s, "Night");
    D.stars(s, 70, 300, 40, 0.4);
    // the wall and the niche
    const nicheD = (pad) => `M${232 - pad} 300 V${118 - pad * 0.3} Q${232 - pad} ${30 - pad} 300 ${8 - pad} Q${368 + pad} ${30 - pad} ${368 + pad} ${118 - pad * 0.3} V300`;
    D.el("path", { d: nicheD(0) + " Z", fill: "#0b0817", opacity: 0.85 }, s);
    const light = D.g(s);
    AK.beam(light, 300, 90, 300, 40, 136, 0.26);
    AK.beam(light, 300, 90, 300, 18, 70, 0.3, "#fff6dc");
    const lines = D.g(s, { fill: "none", stroke: C.gold, "stroke-linecap": "round" });
    D.el("path", { d: nicheD(0), "stroke-width": 1.4 }, lines);
    D.el("path", { d: nicheD(10), "stroke-width": 0.9, opacity: 0.7 }, lines);
    D.el("path", { d: nicheD(18), "stroke-width": 0.6, "stroke-dasharray": "2 5", opacity: 0.7 }, lines);
    const lampG = glassLamp(s, 300, 64, 0.8);
    const branches = D.g(s);
    oliveBranch(branches, 236, 296, 0.9);
    oliveBranch(branches, 364, 296, 0.9, true);
    D.kids(lines).forEach((pth, i) => D.drawIn(tl, pth, 1.6, i * 0.2));
    tl.from(lampG, { opacity: 0, y: -16, duration: 1.2, ease: "power2.out" }, 0.6)
      .from(D.kids(light), { opacity: 0, scaleY: 0.2, transformOrigin: "50% 0%", stagger: 0.4, duration: 1.4 }, 1.2)
      .from(D.kids(branches), { opacity: 0, duration: 1.2 }, 1.6);
    s._loops = [
      gsap.to(lampG.flame, { scaleY: 1.12, scaleX: 0.92, transformOrigin: "50% 100%", duration: 0.45, repeat: -1, yoyo: true, ease: "sine.inOut" }),
      gsap.to(lampG.halo, { opacity: 0.5, duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut" }),
      gsap.to(lampG, { rotation: 1.5, svgOrigin: "300 8", duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut" }),
      gsap.to(D.kids(light), { opacity: 0.7, duration: 3.4, stagger: 1.2, repeat: -1, yoyo: true, ease: "sine.inOut" }),
      D.twinkle(s),
    ].filter(Boolean);
  };

  // 1 — the surah is sent down: light falls onto an open book resting on its stand
  S.descent = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 60, 300, 41);
    const bm = AK.beam(s, 300, -10, 250, 40, 220, 0.24);
    const bm2 = AK.beam(s, 300, -10, 250, 14, 90, 0.3, "#fff6dc");
    D.hills(s, 262, "#121a3f", 10);
    const pages = D.g(s);
    for (let i = 0; i < 4; i++) D.el("rect", { x: 290, y: -30, width: 20, height: 26, rx: 3, fill: C.goldSoft }, pages);
    const stand = AK.rahl(s, 300, 268, 1.5);
    const glowB = D.glow(s, 300, 200, 90, "Gold", 0);
    tl.from([bm, bm2], { opacity: 0, scaleY: 0, transformOrigin: "50% 0%", duration: 1.4, stagger: 0.3 })
      .from(stand, { opacity: 0, y: 20, duration: 0.8 }, 0.6)
      .fromTo(pages.children, { opacity: 0, y: 0 }, { opacity: 1, y: 200, duration: 1.4, stagger: 0.35, ease: "power1.in" }, 1)
      .to(pages.children, { opacity: 0, duration: 0.25, stagger: 0.35 }, 2.2)
      .to(glowB, { opacity: 1, duration: 0.8 }, 2.4)
      .from(D.kids(stand.book.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.06, duration: 0.3 }, 2.6);
  };

  // 2 — al-Ifk: a night caravan departs, a necklace left behind under the moon, then dawn
  S.caravan = (s, tl) => {
    const night = D.sky(s, "Night");
    const dawn = D.sky(s, "Dawn");
    gsap.set(dawn, { opacity: 0 });
    const st = D.stars(s, 70, 200, 42);
    const mn = D.moon(s, 500, 60, 22);
    D.dunes(s, 225, "url(#sandNight)");
    const caravan = D.g(s);
    for (let i = 0; i < 5; i++) D.camel(caravan, 120 + i * 70, 232, 0.8, "#1a1430");
    const lan = D.lantern(caravan, 470, 190, 0.35);
    const nk = D.necklace(s, 140, 262, 0.55);
    const glint = D.glow(s, 140, 266, 16, "White", 0);
    const sunG = D.sun(s, 300, 330, 30);
    tl.from(caravan, { x: -500, duration: 2, ease: "power1.out" })
      .to(caravan, { x: 700, duration: 4, ease: "power1.in" }, 2.4)
      .from(nk, { opacity: 0, duration: 0.6 }, 2.6)
      .fromTo(glint, { opacity: 0 }, { opacity: 1, duration: 0.5, repeat: 5, yoyo: true }, 3)
      .to(dawn, { opacity: 1, duration: 2 }, 6.2)
      .to([st, mn], { opacity: 0, duration: 1.6 }, 6.2)
      .to(sunG, { y: -170, duration: 2.2, ease: "sine.out" }, 6.4);
  };

  // 3 — homes: lamps light up in the windows one after another
  S.homes = (s, tl) => {
    D.sky(s, "Dusk"); D.stars(s, 30, 100, 43);
    D.hills(s, 255, "#1d1530", 14);
    const town = D.g(s);
    [[70, 0.9], [170, 1.1], [290, 1.3], [410, 1.05], [520, 0.9]].forEach(([x, sc]) => D.house(town, x, 262, sc, { dome: sc > 1.2 }));
    const wins = town.querySelectorAll("rect[fill='#f6dfa4']");
    const glows = D.g(s);
    [[70, 0.9], [170, 1.1], [290, 1.3], [410, 1.05], [520, 0.9]].forEach(([x, sc]) => D.glow(glows, x + 21 * sc, 262 - 41 * sc, 26 * sc, "Gold", 0));
    tl.from(D.kids(town), { y: 40, opacity: 0, stagger: 0.15, duration: 0.7 });
    [...wins].forEach((w, i) => tl.to([w, D.kids(glows)[i]], { opacity: 1, duration: 0.5 }, 1 + i * 0.4));
  };

  // 4 — the niche of light: a lamp in a glass inside a niche, its light falling in layers
  S.niche = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 80, 300, 44);
    D.el("rect", { x: 190, y: 10, width: 220, height: 290, fill: "#241d38" }, s);
    const niche = D.el("path", { d: "M236 300 V120 Q236 40 300 22 Q364 40 364 120 V300 Z", fill: "#0d0a18", stroke: C.gold, "stroke-width": 3 }, s);
    const layers = D.g(s);
    AK.beam(layers, 300, 110, 300, 60, 126, 0.24);
    AK.beam(layers, 300, 110, 300, 30, 80, 0.3, "#fff6dc");
    AK.beam(layers, 300, 110, 300, 10, 36, 0.4, "#ffffff");
    const lampG = glassLamp(s, 300, 96, 1.1);
    gsap.set([lampG.halo, lampG.core], { opacity: 0 });
    const branch = oliveBranch(s, 240, 296, 1);
    D.drawIn(tl, niche, 1.2, 0);
    tl.from(lampG, { opacity: 0, y: -20, duration: 0.8 }, 0.8)
      .from(lampG.flame, { scale: 0, transformOrigin: "50% 100%", duration: 0.5 }, 1.5)
      .to(lampG.core, { opacity: 0.85, duration: 0.6 }, 1.6)
      .to(lampG.halo, { opacity: 0.75, duration: 0.8 }, 1.9)
      .from(D.kids(layers), { opacity: 0, scaleY: 0, transformOrigin: "50% 0%", stagger: 0.5, duration: 1.1 }, 2.1)
      .from(branch, { opacity: 0, duration: 1 }, 2.6)
      .to(lampG.flame, { scaleY: 1.15, transformOrigin: "50% 100%", duration: 0.3, repeat: 7, yoyo: true }, 2.6);
  };

  // 5 — the signs in the sky: clouds, birds, rain
  S.skies = (s, tl) => {
    D.sky(s, "Dawn"); D.hills(s, 255, "#1a2733", 22);
    const flock = D.g(s);
    [[0, 0], [-30, 16], [30, 16], [-60, 32], [60, 32]].forEach(([x, y]) => D.bird(flock, 160 + x, 110 + y, 0.7));
    const cls = D.g(s);
    [[380, 70], [470, 90], [430, 50]].forEach(([x, y]) => D.cloud(cls, x, y, 1, "#d6d2ea"));
    const rain = D.g(s);
    for (let i = 0; i < 20; i++) D.el("line", { x1: 370 + (i * 23) % 140, y1: 100, x2: 366 + (i * 23) % 140, y2: 112, stroke: "#9fd3ff", "stroke-width": 2 }, rain);
    tl.fromTo(flock, { x: -300 }, { x: 260, duration: 4, ease: "none" }, 0)
      .to(flock.querySelectorAll("path"), { scaleY: 0.3, transformOrigin: "50% 50%", duration: 0.25, repeat: 15, yoyo: true }, 0)
      .from(D.kids(cls), { x: 200, opacity: 0, stagger: 0.3, duration: 1.2 }, 0.3)
      .fromTo(D.kids(rain), { y: 0, opacity: 0 }, { y: 120, opacity: 1, duration: 0.7, stagger: { each: 0.05, repeat: 3 }, ease: "none" }, 1.6);
  };

  // 6 — the balance, and a sunrise of security
  S.balance = (s, tl) => {
    const st = D.sky(s, "Storm");
    const dw = D.sky(s, "Dawn");
    gsap.set(dw, { opacity: 0 });
    const sunG = D.sun(s, 300, 330, 34);
    D.hills(s, 255, "#1a1f2e", 18);
    const b = D.balance(s, 300, 255, 1.1);
    tl.fromTo(b.beam, { rotation: -16, svgOrigin: "0 0" }, { rotation: 12, duration: 1, ease: "sine.inOut" })
      .to(b.beam, { rotation: 0, duration: 1.2, ease: "elastic.out(1,.5)" })
      .to(dw, { opacity: 1, duration: 1.6 }, 1.2)
      .to(sunG, { y: -200, duration: 2, ease: "sine.out" }, 1.2);
  };

  // 7 — the three times of the day pass over a house
  S.times = (s, tl) => {
    const skies = ["Dawn", "Day", "Night"].map((k) => D.sky(s, k));
    gsap.set(skies.slice(1), { opacity: 0 });
    D.hills(s, 260, "#1d1a2e", 12);
    const h = D.house(s, 300, 262, 1.8, { dome: true });
    const sunG = D.sun(s, 120, 70, 18);
    const mn = D.moon(s, 480, 60, 18);
    gsap.set(mn, { opacity: 0 });
    tl.to(skies[1], { opacity: 1, duration: 1.4 }, 0.6)
      .to(sunG, { x: 180, y: -20, duration: 1.6 }, 0.6)
      .to(skies[2], { opacity: 1, duration: 1.4 }, 2.6)
      .to(sunG, { opacity: 0, y: 100, duration: 1.2 }, 2.6)
      .to(mn, { opacity: 1, duration: 1 }, 3.2)
      .to(h.win, { opacity: 1, duration: 0.6 }, 3.4);
  };

  // 8 — rows of lights settle before a lit arch
  S.seal = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 60, 200, 45);
    D.hills(s, 262, "#121a3f", 8);
    const arch = AK.litArch(s, 300, 250, 90, 150, 0.95);
    gsap.set(arch.glow, { opacity: 0 });
    const rows = D.g(s);
    [[228, 0.42, 7, 60], [254, 0.5, 6, 74], [282, 0.58, 5, 90]].forEach(([y, sc, n, gap]) => {
      for (let i = 0; i < n; i++) D.lantern(rows, 300 + (i - (n - 1) / 2) * gap, y, sc);
    });
    tl.from(arch, { opacity: 0, y: 20, duration: 1 })
      .to(arch.glow, { opacity: 0.9, duration: 1 }, 0.6)
      .from(D.kids(rows), { opacity: 0, y: 40, duration: 0.8, stagger: 0.08, ease: "power2.out" }, 0.8);
  };

  function mount(container, name, loop = true) {
    container.innerHTML = "";
    const s = D.svg(container);
    if (!window.gsap) return { tl: null, svg: s };
    const tl = gsap.timeline({ paused: true, repeat: loop ? -1 : 0, repeatDelay: 3 });
    try {
      (S[name] || S.descent)(s, tl);
    } catch (e) {
      console.error("scene failed:", name, e);
    }
    const loops = s._loops || [];
    if (ANIMS.reduce) { tl.repeat(0); tl.progress(1); loops.forEach((l) => l.pause()); }
    return { tl, svg: s, loops };
  }

  window.SCENES = { S, mount };
})();
