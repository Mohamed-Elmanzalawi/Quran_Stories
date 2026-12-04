// Chapter opening scenes (bigger, story-setting animations) and the surah hero.
// Same rule as the ayah scenes: symbols, nature and light only — never people.
(function () {
  const { C } = D;
  const S = {};

  // Hero for the surah page: rays of light around the surah name
  S.hero = (s, tl) => {
    D.sky(s, "Night");
    D.stars(s, 120, 300, 40, 0.45);
    const rays = D.g(s);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      D.el("polygon", { points: `300,150 ${300 + Math.cos(a - 0.04) * 520},${150 + Math.sin(a - 0.04) * 520} ${300 + Math.cos(a + 0.04) * 520},${150 + Math.sin(a + 0.04) * 520}`, fill: C.gold, opacity: i % 2 ? 0.05 : 0.09 }, rays);
    }
    D.glow(s, 300, 150, 170, "Gold", 0.55);
    const rosette = D.g(s);
    for (let i = 0; i < 2; i++) D.star8(rosette, 300, 150, 70 + i * 40, "none", C.gold).setAttribute("opacity", 0.16 - i * 0.06);
    tl.from(D.kids(rays), { opacity: 0, stagger: 0.03, duration: 1 })
      .from(D.kids(rosette), { scale: 0, rotation: -45, transformOrigin: "50% 50%", stagger: 0.2, duration: 1.4, ease: "power2.out" }, 0);
    s._loops = [
      gsap.to(rays, { rotation: 360, svgOrigin: "300 150", duration: 240, repeat: -1, ease: "none" }),
      gsap.to(rosette, { rotation: -360, svgOrigin: "300 150", duration: 180, repeat: -1, ease: "none" }),
      D.twinkle(s),
    ].filter(Boolean);
  };

  // 1 — the surah descends: a rosette draws itself above an open book
  S.descent = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 60, 300, 41);
    const ros = D.g(s);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 360;
      D.el("path", { d: "M300 40 L330 110 L300 180 L270 110 Z", fill: "none", stroke: C.gold, "stroke-width": 2, transform: `rotate(${a} 300 110)` }, ros);
    }
    D.el("circle", { cx: 300, cy: 110, r: 70, fill: "none", stroke: C.goldSoft, "stroke-width": 1.5 }, ros);
    const bk = D.book(s, 300, 270, 1.2);
    const glowB = D.glow(s, 300, 110, 120, "Gold", 0);
    D.kids(ros).forEach((p, i) => D.drawIn(tl, p, 0.9, i * 0.12));
    tl.to(glowB, { opacity: 1, duration: 1 }, 0.8)
      .from(bk, { opacity: 0, y: 30, duration: 0.8 }, 1)
      .from(D.kids(bk.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.06, duration: 0.3 }, 1.5);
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
    const glint = D.star8(s, 140, 268, 6, "#fff");
    const sunG = D.sun(s, 300, 330, 30);
    tl.from(caravan, { x: -500, duration: 2, ease: "power1.out" })
      .to(caravan, { x: 700, duration: 4, ease: "power1.in" }, 2.4)
      .from(nk, { opacity: 0, duration: 0.6 }, 2.6)
      .fromTo(glint, { scale: 0, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1.4, opacity: 1, rotation: 45, duration: 0.5, repeat: 5, yoyo: true }, 3)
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

  // 4 — the niche of light
  S.niche = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 80, 300, 44);
    D.el("rect", { x: 200, y: 30, width: 200, height: 260, fill: "#241d38" }, s);
    const niche = D.el("path", { d: "M240 280 V140 Q300 50 360 140 V280 Z", fill: "#0d0a18", stroke: C.gold, "stroke-width": 3 }, s);
    const big = D.glow(s, 300, 200, 240, "Gold", 0);
    const small = D.glow(s, 300, 200, 70, "White", 0);
    const lp = D.lamp(s, 254, 250, 1);
    gsap.set(lp.halo, { opacity: 0 });
    const beams = D.g(s);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      D.el("line", { x1: 300, y1: 200, x2: 300 + Math.cos(a) * 340, y2: 200 + Math.sin(a) * 340, stroke: C.goldSoft, "stroke-width": 2, opacity: 0.3 }, beams);
    }
    D.drawIn(tl, niche, 1.2, 0);
    tl.from(lp, { opacity: 0, y: 20, duration: 0.6 }, 0.8)
      .from(lp.flame, { scale: 0, transformOrigin: "50% 100%", duration: 0.5 }, 1.5)
      .to([small, lp.halo], { opacity: 1, duration: 0.6 }, 1.5)
      .to(big, { opacity: 1, duration: 1.2 }, 1.9)
      .from(D.kids(beams), { scale: 0, transformOrigin: "0% 50%", opacity: 0, stagger: 0.04, duration: 1 }, 1.9)
      .to(lp.flame, { scaleY: 1.15, transformOrigin: "50% 100%", duration: 0.3, repeat: 7, yoyo: true }, 2.4);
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

  // 8 — lights gather into one seal
  S.seal = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 80, 300, 45);
    const lights = D.g(s);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const grp = D.g(lights, { transform: `translate(${300 + Math.cos(a) * 280},${150 + Math.sin(a) * 160})` });
      D.glow(grp, 0, 0, 14, "Gold", 0.9);
      D.el("circle", { r: 3.5, fill: C.goldSoft }, grp);
    }
    const seal = D.star8(s, 300, 150, 50, "none", C.gold);
    const inner = D.star8(s, 300, 150, 30, C.gold);
    const halo = D.glow(s, 300, 150, 160, "Gold", 0);
    tl.from(D.kids(lights), { opacity: 0, stagger: 0.03, duration: 0.4 })
      .to(D.kids(lights), { x: 300, y: 150, duration: 1.8, stagger: 0.02, ease: "power2.in" })
      .to(D.kids(lights), { opacity: 0, duration: 0.2 })
      .from([seal, inner], { scale: 0, rotation: -90, transformOrigin: "50% 50%", duration: 1, ease: "back.out" }, "-=0.2")
      .to(halo, { opacity: 1, duration: 1 }, "<");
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
