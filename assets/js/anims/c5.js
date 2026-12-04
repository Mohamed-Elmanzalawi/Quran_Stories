// Chapter 5 (ayat 41–46): signs of Allah in creation — praise, dominion, clouds, night and day, creatures.
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;
  const OUT = D.OUT;
  const line = (extra = {}) => ({ stroke: OUT, "stroke-width": 1.2, "stroke-linejoin": "round", ...extra });

  // small gold motes that rise straight up from points (praise going up)
  const motes = (p, pts, n = 3) => {
    const grp = D.g(p);
    pts.forEach(([x, y]) => { for (let i = 0; i < n; i++) D.el("circle", { cx: x + (i - 1) * 6, cy: y - i * 4, r: 2.2, fill: C.goldSoft, opacity: 0 }, grp); });
    return grp;
  };
  const rise = (tl, grp, pos, h = 40) =>
    tl.fromTo(grp.children, { opacity: 0, y: 0 }, { keyframes: [{ opacity: 1, y: -h * 0.4, duration: 0.5 }, { opacity: 0, y: -h, duration: 0.8 }], stagger: 0.04, immediateRender: false }, pos);

  // ---------- cartoon animals (they may move freely; they are not people) ----------
  // a bird in flight, side view, facing right. Rig: near / far wing (pivot at the shoulder)
  function flyer(p, x, y, s = 1, col = "#f4ecd8") {
    const grp = D.place(p, x, y, s), G = grp.inner;
    const far = D.el("path", { d: "M2 -4 C 2 -18, -8 -28, -24 -34 C -16 -22, -10 -12, -4 -2 Z", fill: D.shade(col, 0.75), ...line() }, G);
    D.el("path", { d: "M-11 -1 L-25 -8 L-22 1 L-25 8 L-11 3 Z", fill: D.shade(col, 0.85), ...line() }, G);
    D.el("ellipse", { cx: 0, cy: 0, rx: 14, ry: 7.5, fill: col, ...line() }, G);
    D.el("circle", { cx: 13, cy: -5, r: 6, fill: col, ...line() }, G);
    D.el("path", { d: "M18.5 -7 L26 -4.5 L18.5 -2.5 Z", fill: C.gold, ...line({ "stroke-width": 0.8 }) }, G);
    D.el("circle", { cx: 15, cy: -6.5, r: 1.1, fill: OUT }, G);
    const near = D.el("path", { d: "M0 -3 C -4 -16, -16 -24, -32 -24 C -22 -16, -14 -8, -9 0 Z", fill: col, ...line() }, G);
    grp.far = far; grp.near = near;
    return grp;
  }
  const flap = (tl, birds, pos, n = 6, d = 0.16) => {
    tl.to(birds.map((b) => b.near), { rotation: -95, svgOrigin: "0 -3", duration: d, repeat: n * 2 - 1, yoyo: true, ease: "sine.inOut" }, pos);
    tl.to(birds.map((b) => b.far), { rotation: -70, svgOrigin: "2 -4", duration: d, repeat: n * 2 - 1, yoyo: true, ease: "sine.inOut" }, "<");
  };

  // a hen that walks on two legs, facing right. Rig: legL, legR (pivot at the hip), top (body and head), head
  function hen(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    const leg = (lx) => {
      const g = D.g(G);
      D.el("path", { d: `M${lx} -16 V-1 M${lx} -1 l6 0 M${lx} -1 l-3 1`, stroke: "#e0a43c", "stroke-width": 3, "stroke-linecap": "round", fill: "none" }, g);
      g.hip = `${lx} -16`;
      return g;
    };
    const legL = leg(-4), legR = leg(5);
    const top = D.g(G);
    D.el("path", { d: "M-12 -30 Q-28 -50 -24 -24 Q-18 -22 -12 -24 Z", fill: "#b5653a", ...line() }, top);
    D.el("ellipse", { cx: 0, cy: -27, rx: 17, ry: 13, fill: "#f4ecd8", ...line() }, top);
    D.el("path", { d: "M-10 -28 Q-2 -36 8 -28 Q0 -20 -10 -28 Z", fill: "#e2d4b8", ...line({ "stroke-width": 1 }) }, top);
    const head = D.g(top);
    D.el("path", { d: "M7 -36 Q8 -46 13 -48 L16 -34 Z", fill: "#f4ecd8" }, head);
    D.el("circle", { cx: 14, cy: -45, r: 7.5, fill: "#f4ecd8", ...line() }, head);
    D.el("path", { d: "M9 -51 q1 -6 4 -2 q2 -6 4 -1 q4 -3 3 2 Z", fill: "#d65a5a", ...line({ "stroke-width": 0.9 }) }, head);
    D.el("path", { d: "M21 -47 L28 -44.5 L21 -42 Z", fill: C.gold, ...line({ "stroke-width": 0.8 }) }, head);
    D.el("ellipse", { cx: 21, cy: -39.5, rx: 2, ry: 3, fill: "#d65a5a" }, head);
    D.el("circle", { cx: 16, cy: -46.5, r: 1.2, fill: OUT }, head);
    grp.legL = legL; grp.legR = legR; grp.top = top; grp.head = head;
    return grp;
  }
  // a camel that walks on four legs, facing right. Rig: legs [backFar, backNear, frontFar, frontNear], top, head
  function camel4(p, x, y, s = 1, col = "#c99a5e") {
    const grp = D.place(p, x, y, s), G = grp.inner;
    const leg = (lx, far) => {
      const g = D.g(G);
      D.el("path", { d: `M${lx - 3.5} -34 H${lx + 3.5} L${lx + 3} -3 H${lx - 3} Z`, fill: far ? D.shade(col, 0.78) : col, ...line() }, g);
      D.el("ellipse", { cx: lx + 1, cy: -1.5, rx: 5, ry: 2.6, fill: "#5a3b22", ...line({ "stroke-width": 0.9 }) }, g);
      g.hip = `${lx} -34`;
      return g;
    };
    const legs = [leg(-20, true), leg(-28, false), leg(22, true), leg(14, false)];
    const top = D.g(G);
    D.el("path", { d: "M-34 -40 q-8 6 -5 16", stroke: D.shade(col, 0.7), "stroke-width": 3, "stroke-linecap": "round", fill: "none" }, top);
    D.el("path", { d: "M-36 -36 Q-38 -56 -18 -56 Q-6 -80 10 -56 Q24 -56 30 -44 Q32 -32 22 -30 H-28 Q-38 -30 -36 -36 Z", fill: col, ...line() }, top);
    const head = D.g(top);
    D.el("path", { d: "M22 -46 Q34 -52 36 -74 L45 -74 Q46 -50 30 -34 Z", fill: col, ...line() }, head);
    D.el("ellipse", { cx: 46, cy: -76, rx: 11, ry: 6.5, fill: col, ...line() }, head);
    D.el("path", { d: "M37 -81 l-3 -5 l5 2 Z", fill: D.shade(col, 0.75), ...line({ "stroke-width": 0.8 }) }, head);
    D.el("circle", { cx: 47, cy: -78.5, r: 1.3, fill: OUT }, head);
    grp.legs = legs; grp.top = top; grp.head = head;
    return grp;
  }
  // a snake whose body is a travelling wave (redrawn from `phase`). Rig: setPhase(v), tongue
  function snake(p, x, y, s = 1, col = "#7aa04a") {
    const grp = D.place(p, x, y, s), G = grp.inner;
    const outline = D.el("path", { fill: "none", stroke: OUT, "stroke-width": 11.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, G);
    const body = D.el("path", { fill: "none", stroke: col, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" }, G);
    const belly = D.el("path", { fill: "none", stroke: "#cfe39a", "stroke-width": 2, "stroke-linecap": "round", opacity: 0.8 }, G);
    const head = D.g(G);
    const tongue = D.el("path", { d: "M8 0 h7 l3 -2 M15 0 l3 2", stroke: "#d65a5a", "stroke-width": 1.4, fill: "none", "stroke-linecap": "round" }, head);
    D.el("ellipse", { cx: 2, cy: 0, rx: 8, ry: 6, fill: col, ...line() }, head);
    D.el("circle", { cx: 4, cy: -2.2, r: 1.3, fill: OUT }, head);
    const wy = (px, ph) => Math.sin(px * 0.16 - ph) * 6 * Math.min(1, (px + 46) / 30);
    grp.setPhase = (ph) => {
      let d = "";
      for (let px = -46; px <= 30; px += 4) d += `${px === -46 ? "M" : "L"}${px} ${(wy(px, ph) - 4).toFixed(2)} `;
      outline.setAttribute("d", d); body.setAttribute("d", d);
      let b = "";
      for (let px = -40; px <= 24; px += 4) b += `${px === -40 ? "M" : "L"}${px} ${(wy(px, ph) - 2).toFixed(2)} `;
      belly.setAttribute("d", b);
      head.setAttribute("transform", `translate(34 ${(wy(30, ph) - 5).toFixed(2)})`);
    };
    grp.setPhase(0);
    grp.tongue = tongue;
    return grp;
  }
  // slithering: the body wave runs while the snake moves dx
  const slither = (tl, sn, pos, dx, dur) => {
    const st = { ph: 0 };
    tl.to(st, { ph: dur * 9, duration: dur, ease: "none", onUpdate: () => sn.setPhase(st.ph) }, pos)
      .to(sn, { x: `+=${dx}`, duration: dur, ease: "none" }, "<")
      .fromTo(sn.tongue, { scaleX: 0.2 }, { scaleX: 1, svgOrigin: "8 0", duration: 0.12, repeat: Math.round(dur / 0.3), yoyo: true }, "<");
  };
  // stepping legs (animals only): legs swing in alternating pairs while the animal moves dx and bobs
  const steps = (tl, an, pairs, pos, dx, dur, deg = 18) => {
    const n = Math.max(2, Math.round(dur / 0.22));
    let first = true;
    pairs.forEach((grpLegs, k) => grpLegs.forEach((lg) => {
      tl.fromTo(lg, { rotation: k ? -deg : deg, svgOrigin: lg.hip }, { rotation: k ? deg : -deg, svgOrigin: lg.hip, duration: dur / n, repeat: n - 1, yoyo: true, ease: "sine.inOut", immediateRender: false }, first ? pos : "<");
      first = false;
    }));
    tl.to(an, { x: `+=${dx}`, duration: dur, ease: "none" }, "<")
      .to(an.top, { y: -2.5, duration: dur / n, repeat: n - 1, yoyo: true, ease: "sine.inOut" }, "<")
      .to([...pairs.flat(), an.top], { rotation: 0, y: 0, duration: 0.15 }, ">");
  };

  // ---------- 24:41 — everything in the heavens and earth glorifies Allah, and the birds with wings spread ----------
  A.glorify = (s, tl, o, ctx) => {
    K.backdrop(s, "dawn", { y: 230, seed: 41 });
    D.stars(s, 26, 105, 41);
    const B = K.beats(s, tl, ctx, [
      [1, 10, "Do you not see that all in the heavens and earth glorify Allah"],
      [11, 12, "and the birds with wings spread"],
      [13, 17, "each knows its own prayer and praise"],
      [18, 21, "and Allah knows well what they do"],
    ]);
    // the heavens: the moon; the earth: a palm, a tree, two calm figures, flowers
    const mn = D.moon(s, 476, 94, 19);
    const heavTag = K.tag(s, 476, 134, L("السماوات", "the heavens"), 12, C.goldSoft);
    const pal = D.palm(s, 110, 232, 0.72);
    const tr = D.tree(s, 196, 234, 0.58, "green");
    const man = D.person(s, 280, 230, 0.6, { kind: "man", color: "#c9b48e", cap: "#f4ecd8" });
    const woman = D.person(s, 346, 230, 0.6, { kind: "woman", color: "#5f7fa8", scarf: "#dfe6f2" });
    const fl = [414, 450, 486].map((x, i) => D.flower(s, x, 210, 0.75, i % 2 ? "#f6dfa4" : "#f2a7c3"));
    const earthTag = K.tag(s, 300, 254, L("الأرض", "the earth"), 12, "#f3e2c0");
    const m1 = motes(s, [[110, 140], [196, 146], [280, 168], [346, 168], [414, 192], [450, 192], [486, 192]]);
    const allPill = K.pill(s, 300, 152, L("كلٌّ يسبّح الله", "all glorify Allah"), { size: 13, color: C.goldSoft });
    // the birds, with wings spread
    const birdPos = [[300, 96], [258, 112], [342, 110], [216, 128], [384, 126]];
    const birds = birdPos.map(([x, y], i) => flyer(s, x, y, 0.8, ["#f4ecd8", "#bfe3f5", "#f6dfa4", "#f7cdd8", "#dff5d0"][i]));
    const wingsPill = K.pill(s, 300, 154, L("الطير صافّات أجنحتها", "birds with wings spread"), { size: 13 });
    const eachPill = K.pill(s, 300, 154, L("كلٌّ قد علم صلاته وتسبيحه", "each knows its prayer and praise"), { size: 13, color: C.goldSoft });
    // Allah's knowledge covers all: light falling down over everything
    const light = K.beam(s, 300, 60, 250, 300, 620, 0.2);
    s.insertBefore(light, K.top(pal, s));
    const knows = K.pill(s, 300, 154, L("والله عليم بما يفعلون", "Allah knows what they do"), { size: 13.5, color: C.goldSoft, stroke: C.gold });
    K.alive(s, pal, tr);

    B(0);
    tl.from([mn, heavTag], { opacity: 0, duration: 0.5 }, "<")
      .from([pal, tr, ...fl], { opacity: 0, y: 10, stagger: 0.1, duration: 0.45 }, "<0.2")
      .from([man, woman], { opacity: 0, duration: 0.5, stagger: 0.2 }, "<0.2")
      .from(earthTag, { opacity: 0, duration: 0.4 }, "<0.2")
      .to([pal, tr], { rotation: -4, transformOrigin: "50% 100%", duration: 0.6, yoyo: true, repeat: 1, ease: "sine.inOut" }, ">")
      .to(fl, { rotation: 10, transformOrigin: "50% 100%", duration: 0.6, yoyo: true, repeat: 1, ease: "sine.inOut", stagger: 0.1 }, "<");
    rise(tl, m1, "<0.1");
    K.act(tl, allPill, "popIn", "<0.3", { fy: 0.5 });
    tl.to(mn, { scale: 1.15, transformOrigin: "50% 50%", duration: 0.4, yoyo: true, repeat: 1 }, "<");
    B(1);
    tl.to(allPill, { opacity: 0, duration: 0.3 }, "<");
    birds.forEach((b, i) => tl.fromTo(b, { x: -330 - i * 18, y: 26 }, { x: 0, y: 0, duration: 1.7, ease: "power2.out" }, i ? "<0.08" : "<"));
    flap(tl, birds, "<-0.3", 5);
    // then they hold their wings out wide and glide
    tl.to(birds.map((b) => b.near), { rotation: -18, svgOrigin: "0 -3", duration: 0.25 }, ">")
      .to(birds.map((b) => b.far), { rotation: -10, svgOrigin: "2 -4", duration: 0.25 }, "<")
      .to(birds, { y: (i) => (i % 2 ? -5 : 5), duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: 1 }, "<");
    K.speedLines(s, tl, 196, 128, "<", { dir: 1, color: "#fff6d6" });
    K.act(tl, wingsPill, "popIn", "<0.1", { fy: 0.5 });
    B(2);
    tl.to(wingsPill, { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, eachPill, "popIn", "<0.1", { fy: 0.5 });
    // each in its own way, one after another
    tl.to(pal, { rotation: -6, transformOrigin: "50% 100%", duration: 0.35, yoyo: true, repeat: 1, ease: "sine.inOut" }, ">");
    K.sparkle(s, tl, 112, 128, "<", { r: 22 });
    tl.to(tr, { rotation: 5, transformOrigin: "50% 100%", duration: 0.35, yoyo: true, repeat: 1, ease: "sine.inOut" }, ">-0.2");
    K.sparkle(s, tl, 196, 150, "<", { r: 22 });
    flap(tl, birds, ">-0.2", 2, 0.14);
    tl.to(birds, { y: "-=10", duration: 0.28, yoyo: true, repeat: 1, stagger: 0.06, ease: "sine.inOut" }, "<");
    K.sparkle(s, tl, 300, 96, "<", { r: 30 });
    // the people raise their hands calmly in du'a and keep them there
    tl.to([man.armL, woman.armL], { rotation: -46, transformOrigin: "50% 6%", duration: 0.8, ease: "sine.inOut" }, ">")
      .to([man.armR, woman.armR], { rotation: 46, transformOrigin: "50% 6%", duration: 0.8, ease: "sine.inOut" }, "<");
    K.sparkle(s, tl, 313, 168, "<0.3", { r: 30 });
    fl.forEach((f, i) => tl.to(f.head, { rotation: 25, scale: 0.85, svgOrigin: "0 0", duration: 0.3, yoyo: true, repeat: 1 }, i ? "<0.1" : ">-0.1"));
    K.sparkle(s, tl, 450, 192, "<", { r: 30 });
    tl.to(mn, { scale: 1.18, transformOrigin: "50% 50%", duration: 0.35, yoyo: true, repeat: 1 }, ">-0.2");
    rise(tl, m1, "<");
    B(3);
    tl.to(eachPill, { opacity: 0, duration: 0.3 }, "<")
      .from(light, { opacity: 0, duration: 0.9 }, "<");
    K.act(tl, knows, "popIn", "<0.3", { fy: 0.5 });
    tl.to(earthTag, { opacity: 0, duration: 0.3 }, ">");
    K.lesson(s, tl, L("كل ما في الكون يسبّح الله", "All of creation glorifies Allah"), "<");
  };

  // ---------- 24:42 — the dominion is Allah's, and to Him is the return ----------
  A.dominion = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 228, seed: 42 });
    const B = K.beats(s, tl, ctx, [
      [1, 4, "To Allah belongs the dominion of the heavens and the earth"],
      [5, 7, "and to Allah is the final return"],
    ]);
    // the heavens
    const mn = D.moon(s, 130, 100, 19);
    const cl = D.cloud(s, 452, 98, 0.5, "#8d97c6");
    const heavTag = K.tag(s, 300, 98, L("السماوات", "the heavens"), 13, C.goldSoft);
    // the earth
    const land = [
      D.house(s, 112, 240, 0.52), D.tree(s, 176, 242, 0.5, "green"), D.palm(s, 236, 240, 0.5),
      D.palm(s, 366, 240, 0.48), D.tree(s, 424, 242, 0.5, "olive"), D.house(s, 488, 240, 0.52, { dome: true }),
    ];
    const earthTag = K.tag(s, 300, 214, L("الأرض", "the earth"), 13, "#dff5d0");
    // a golden frame drawn around all of it
    const frame = D.el("path", { d: "M86 68 H514 Q528 68 528 82 V238 Q528 252 514 252 H86 Q72 252 72 238 V82 Q72 68 86 68 Z", fill: "none", stroke: C.gold, "stroke-width": 3 }, s);
    const own = K.pill(s, 300, 152, L("الملك كله لله وحده", "all of it belongs to Allah alone"), { size: 14, color: C.goldSoft, stroke: C.gold });
    // the return: small lanterns from every place travel to one lit arch
    const arch = K.litArch(s, 300, 244, 50, 78, 0.95);
    const retPill = K.pill(s, 300, 100, L("وإلى الله المصير", "to Allah is the return"), { size: 14, color: C.goldSoft, stroke: C.gold });
    const starts = [[112, 196], [176, 168], [134, 140], [424, 168], [488, 196], [452, 140]];
    const travellers = starts.map(([x, y]) => D.lantern(s, x, y, 0.52));
    K.alive(s, travellers, cl, land);

    B(0);
    tl.from([mn, cl, heavTag], { opacity: 0, duration: 0.5, stagger: 0.1 }, "<")
      .from(land, { opacity: 0, y: 10, duration: 0.45, stagger: 0.1 }, "<0.2")
      .from(earthTag, { opacity: 0, duration: 0.4 }, "<0.3");
    D.drawIn(tl, frame, 1.3, ">");
    K.act(tl, own, "popIn", ">-0.2", { fy: 0.5 });
    K.sparkle(s, tl, 300, 130, "<0.2", { r: 50 });
    tl.to(frame, { filter: "drop-shadow(0 0 6px #ffd36b)", duration: 0.4, yoyo: true, repeat: 1 }, "<");
    B(1);
    tl.to([own, heavTag, earthTag], { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, arch, "popIn", "<0.1");
    K.act(tl, retPill, "popIn", "<0.3", { fy: 0.5 });
    travellers.forEach((l, i) => K.act(tl, l, "popIn", i ? "<0.08" : ">", { fy: 0.5 }));
    // each one hops, then glides along its own curve into the arch
    travellers.forEach((l, i) => {
      const [x, y] = starts[i];
      const dx = 300 - x, dy = 206 - y, mx = dx * 0.5, my = Math.min(0, dy) - 40;
      K.act(tl, l, "glide", i ? "<0.18" : ">0.1", { path: `M0,0 Q${mx},${my} ${dx},${dy}`, dur: 1.4, dx, dy });
    });
    tl.to(travellers, { opacity: 0, scale: 0.5, transformOrigin: "50% 50%", duration: 0.3, stagger: 0.18 }, "<1.2")
      .to(arch.glow, { attr: { r: 100 }, duration: 0.7 }, ">-0.3");
    K.sparkle(s, tl, 300, 186, "<", { r: 36 });
    K.lesson(s, tl, L("كل شيء لله، وإليه يرجع كل شيء", "All belongs to Allah, and all returns to Him"), ">");
  };

  // ---------- 24:43 — clouds driven, joined, piled up; rain; hail that strikes or is turned away; lightning ----------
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
    const hit = D.house(s, 135, 244, 0.72);
    const safe = D.house(s, 465, 244, 0.72);
    // three small clouds that the wind drives in
    const small = [[206, 104], [300, 92], [394, 104]].map(([x, y]) => D.cloud(s, x, y, 0.55, "#eef0fa"));
    const driveTag = K.pill(s, 300, 146, L("يسوق السحاب", "driving the clouds"), { size: 14, color: "#fff6dc" });
    // the joined cloud, then the pile
    const big = D.cloud(s, 300, 134, 1.25, "#e3e5f3");
    const pile = [D.cloud(s, 262, 106, 0.72, "#d9dcee"), D.cloud(s, 340, 100, 0.66, "#d9dcee")];
    const pileTag = K.pill(s, 452, 104, L("ركامًا", "piled up"), { size: 12 });
    // rain, flowers that drink it
    const rain = D.g(s, { stroke: "#cdeeff", "stroke-width": 3, "stroke-linecap": "round" });
    for (let i = 0; i < 18; i++) D.el("line", { x1: 236 + ((i * 41) % 130), y1: 160, x2: 233 + ((i * 41) % 130), y2: 172, opacity: 0 }, rain);
    const blooms = [200, 245, 355, 400].map((x, i) => D.flower(s, x, 220, 0.62, i % 2 ? "#f6dfa4" : "#f2a7c3"));
    const rainTag = K.pill(s, 300, 262, L("المطر يخرج من خلاله", "rain from within it"), { size: 12 });
    // hail from the cloud mountains
    const stone = (x, y) => { const h = D.place(s, x, y); D.el("circle", { r: 6.5, fill: "#ffffff", stroke: "#5f7aa6", "stroke-width": 1.6 }, h.inner); return h; };
    const hail = [0, 1, 2, 3, 4].map((i) => stone(250 + i * 25, 160));
    const hailTag = K.pill(s, 300, 262, L("بَرَد من جبال السحاب", "hail from mountains of cloud"), { size: 12 });
    const toHit = [0, 1].map(() => stone(262, 160));
    const toSafe = [0, 1].map(() => stone(338, 160));
    const hitTag = K.pill(s, 160, 262, L("يصيب به من يشاء", "strikes whom He wills"), { size: 12, color: "#ffb3a6", stroke: C.red });
    const safeTag = K.pill(s, 438, 262, L("ويصرفه عمّن يشاء", "turned from whom He wills"), { size: 12, color: C.teal, stroke: C.teal });
    // lightning
    const bolt = D.el("path", { d: "M300 162 L284 196 L304 196 L286 236", fill: "none", stroke: "#fff6a8", "stroke-width": 4, "stroke-linejoin": "round", "stroke-linecap": "round", opacity: 0 }, s);
    const boltTag = K.pill(s, 300, 262, L("يكاد سنا برقه يذهب بالأبصار", "its flash nearly takes away the sight"), { size: 12, color: "#fff6a8" });
    K.alive(s, small, blooms);

    gsap.set([big, ...pile, ...hail, ...toHit, ...toSafe], { opacity: 0 });
    B(0);
    K.wind(s, tl, 82, "<", { dir: 1, x: 70 });
    small.forEach((c, i) => tl.from(c, { x: -330 + i * 40, duration: 1.6, ease: "power2.out" }, i ? "<0.25" : "<0.2"));
    small.forEach((c, i) => K.act(tl, c, "hop", i ? "<0.1" : ">-0.2", { h: 8 }));
    tl.from(driveTag, { opacity: 0, duration: 0.4 }, "<");
    B(1);
    tl.to(driveTag, { opacity: 0, duration: 0.3 }, "<")
      .to(small[0], { x: 56, y: 30, duration: 0.7, ease: "power2.in" }, "<")
      .to(small[1], { y: 42, duration: 0.7, ease: "power2.in" }, "<")
      .to(small[2], { x: -56, y: 30, duration: 0.7, ease: "power2.in" }, "<")
      .to(small, { scaleX: 1.15, scaleY: 0.86, transformOrigin: "50% 50%", duration: 0.1 }, ">")
      .to(small, { opacity: 0, duration: 0.25 }, ">")
      .to(big, { opacity: 1, duration: 0.01 }, "<");
    K.act(tl, big, "popIn", "<", { fy: 0.6 });
    K.puff(s, tl, 300, 146, "<", { color: "#ffffff", spread: 50, n: 9 });
    B(2);
    pile.forEach((c, i) => { tl.to(c, { opacity: 1, duration: 0.01 }, i ? ">-0.2" : "<"); K.act(tl, c, "dropIn", "<", { h: 40 }); });
    tl.to(storm, { opacity: 1, duration: 1.2 }, "<")
      .to([big.puffs, ...pile.map((c) => c.puffs)], { fill: "#8d92b4", duration: 1.2 }, "<");
    K.act(tl, pileTag, "popIn", "<0.4", { fy: 0.5 });
    B(3);
    tl.to(pileTag, { opacity: 0, duration: 0.3 }, "<")
      .fromTo(rain.children, { opacity: 0, y: 0 }, { opacity: 0.9, y: 62, duration: 0.5, stagger: { each: 0.06, repeat: 2 }, ease: "power1.in", immediateRender: false }, "<");
    [236, 280, 322, 362].forEach((x, i) => K.splash(s, tl, x, 232, `<${0.5 + i * 0.12}`));
    blooms.forEach((f, i) => K.act(tl, f, "popIn", i ? "<0.15" : ">-0.6"));
    K.act(tl, rainTag, "popIn", "<", { fy: 0.5 });
    tl.to(rain.children, { opacity: 0, duration: 0.3 }, ">0.6");
    B(4);
    tl.to(rainTag, { opacity: 0, duration: 0.3 }, "<")
      .to(pile.map((c) => c.puffs), { fill: "#b9c3df", duration: 0.6 }, "<")
      .to(hail, { opacity: 1, duration: 0.1, stagger: 0.12 }, "<0.2")
      .to(hail, { y: 70, duration: 0.6, stagger: 0.12, ease: PL_LAND() }, "<");
    K.puff(s, tl, 300, 230, ">-0.3", { color: "#eef3ff" });
    K.act(tl, hailTag, "popIn", "<", { fy: 0.5 });
    B(5);
    tl.to([hailTag, ...hail], { opacity: 0, duration: 0.3 }, "<")
      .to([...toHit, ...toSafe], { opacity: 1, duration: 0.1 }, "<");
    toHit.forEach((h, i) => K.act(tl, h, "glide", `<${i * 0.2}`, { path: `M0,0 Q-70,-10 ${-134 + i * 14},${38 + i * 2}`, dur: 0.7, dx: -134 + i * 14, dy: 38 }));
    K.act(tl, hit, "tremble", ">-0.1", { dur: 0.5 });
    K.puff(s, tl, 137, 198, "<", { color: "#eef3ff" });
    K.act(tl, hitTag, "popIn", "<", { fy: 0.5 });
    // the other hail is turned aside: it arcs right over the second house and lands in the empty field
    toSafe.forEach((h, i) => K.act(tl, h, "glide", `>${i ? -0.5 : 0.2}`, { path: `M0,0 C50,-44 104,${-34 - i * 6} 127,${2 - i * 4} S166,${64 + i * 4} ${178 + i * 10},76`, dur: 1.2, dx: 178 + i * 10, dy: 76 }));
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

  // ---------- 24:44 — Allah turns the night and the day ----------
  A.dayNight = (s, tl, o, ctx) => {
    D.sky(s, "Night");
    const day = D.sky(s, "Day");
    const dusk = D.sky(s, "Dusk");
    gsap.set([day, dusk], { opacity: 0 });
    const stars = D.stars(s, 40, 170, 44);
    const B = K.beats(s, tl, ctx, [
      [1, 4, "Allah alternates the night and the day"],
      [5, 10, "in that is a lesson for those who have insight"],
    ]);
    // the sun and the moon travel the same arc, from the left hill to the right hill
    const arc = "M0,0 Q210,-270 420,0";
    const sun = D.sun(s, 90, 226, 20);
    const mn = D.moon(s, 90, 226, 19);
    gsap.set([sun, mn], { opacity: 0 });
    const far = D.hills(s, 222, "#1c2554", 18);
    const near = D.hills(s, 244, "#121a3f", 10);
    const home = D.house(s, 150, 240, 0.78);
    const tr = D.tree(s, 470, 242, 0.62, "green");
    const dayPill = K.pill(s, 262, 206, L("نهار", "day"), { size: 13, color: "#5a3b10", fill: "rgba(255,236,180,.92)", stroke: C.gold, min: 70 });
    const nightPill = K.pill(s, 262, 206, L("ليل", "night"), { size: 13, color: "#dfe6ff", fill: "rgba(20,26,70,.9)", stroke: "#8ea3e0", min: 70 });
    gsap.set([dayPill, nightPill], { opacity: 0 });
    // the one who reflects: a calm figure who points up at the sky
    const man = D.person(s, 372, 236, 0.82, { kind: "man", color: "#7d93b8", cap: "#eef0fb" });
    const ins = K.pill(s, 300, 150, L("عبرة لأولي الأبصار", "a lesson for those who see"), { size: 14, color: C.goldSoft, stroke: C.gold });
    K.alive(s, tr);

    const toDay = (pos, d = 1) => {
      tl.to(day, { opacity: 1, duration: d }, pos)
        .to(dusk, { opacity: 0, duration: d }, "<")
        .to(stars, { opacity: 0, duration: d }, "<")
        .to(far, { attr: { fill: "#6fa86d" }, duration: d }, "<")
        .to(near, { attr: { fill: "#4b8a52" }, duration: d }, "<")
        .to(home.win, { opacity: 0, duration: d }, "<")
        .to(nightPill, { opacity: 0, duration: 0.3 }, "<")
        .to(dayPill, { opacity: 1, duration: 0.4 }, "<0.2");
    };
    const toNight = (pos, d = 1) => {
      tl.to(dusk, { opacity: 1, duration: d * 0.6 }, pos)
        .to(day, { opacity: 0, duration: d * 0.6 }, "<")
        .to(dusk, { opacity: 0, duration: d * 0.7 }, ">")
        .to(stars, { opacity: 1, duration: d }, "<")
        .to(far, { attr: { fill: "#1c2554" }, duration: d }, "<-0.4")
        .to(near, { attr: { fill: "#121a3f" }, duration: d }, "<")
        .to(home.win, { opacity: 1, duration: 0.5 }, "<")
        .to(dayPill, { opacity: 0, duration: 0.3 }, "<")
        .to(nightPill, { opacity: 1, duration: 0.4 }, "<0.2");
    };
    const cross = (body, pos, dur) => {
      tl.set(body, { x: 0, y: 0, opacity: 1 }, pos);
      K.act(tl, body, "glide", pos, { path: arc, dur, dx: 420, dy: 0, ease: "none" });
      tl.to(body, { opacity: 0, duration: 0.2 }, ">-0.1");
    };

    const t0 = B(0);
    // night → the sun rises and crosses → night falls and the moon crosses → day again
    tl.to(nightPill, { opacity: 1, duration: 0.4 }, t0 + 0.2)
      .to(home.win, { opacity: 1, duration: 0.4 }, t0 + 0.2);
    toDay(t0 + 0.8);
    cross(sun, t0 + 0.6, 3);
    toNight(t0 + 3);
    cross(mn, t0 + 3.6, 2.6);
    toDay(t0 + 5.8, 0.9);
    cross(sun, t0 + 5.7, 3);
    B(1);
    tl.from(man, { opacity: 0, duration: 0.5 }, "<");
    K.act(tl, man, "point", ">", { side: -1, deg: 140 });
    K.act(tl, ins, "popIn", "<0.2", { fy: 0.5 });
    toNight(">0.4", 1);
    cross(mn, "<0.5", 2.6);
    K.lesson(s, tl, L("تعاقب الليل والنهار آية نتأمّلها", "Night following day is a sign to reflect on"), "<0.4");
  };

  // ---------- 24:45 — every creature from water: on bellies, on two legs, on four ----------
  A.creatures = (s, tl, o, ctx) => {
    K.backdrop(s, "day", { y: 230, seed: 45 });
    const B = K.beats(s, tl, ctx, [
      [1, 6, "Allah created every creature from water"],
      [7, 11, "some of them crawl on their bellies"],
      [12, 16, "some walk on two legs"],
      [17, 21, "and some walk on four"],
      [22, 25, "Allah creates whatever He wills"],
      [26, 31, "Allah has power over all things"],
    ]);
    const X = [130, 300, 460];
    // the water: one big drop that splits into three, one for each kind of creature
    const big = D.drop(s, 300, 100, 3.6, "#5fb0ff");
    const waterPill = K.pill(s, 300, 152, L("كل دابة من ماء", "every creature from water"), { size: 13, color: "#dff3ff", stroke: "#5fb0ff" });
    const drops = X.map((x) => D.drop(s, 300, 112, 1.6, "#5fb0ff"));
    const pools = X.map((x) => D.el("ellipse", { cx: x, cy: 240, rx: 30, ry: 6, fill: "#5fb0ff", stroke: "#2f6fa8", "stroke-width": 1.2, opacity: 0.9 }, s));
    // the three kinds
    const sn = snake(s, 118, 238, 1.0);
    const hn = hen(s, 282, 238, 1.05);
    const mn = D.person(s, 338, 238, 0.6, { kind: "man", color: "#d9ccae", cap: "#f4ecd8" });
    const cm = camel4(s, 440, 238, 0.95);
    const t1 = K.pill(s, X[0], 262, L("على بطنه", "on its belly"), { size: 12, color: C.cream, fill: "rgba(20,40,30,.82)", stroke: "rgba(246,223,164,.6)" });
    const t2 = K.pill(s, X[1], 262, L("على رجلين", "on two legs"), { size: 12, color: C.cream, fill: "rgba(20,40,30,.82)", stroke: "rgba(246,223,164,.6)" });
    const t3 = K.pill(s, X[2], 262, L("على أربع", "on four"), { size: 12, color: C.cream, fill: "rgba(20,40,30,.82)", stroke: "rgba(246,223,164,.6)" });
    // more of what He creates
    const fish = D.place(s, 296, 240, 0.95);
    D.el("path", { d: "M-14 0 Q0 -10 14 0 Q0 10 -14 0 Z M-14 0 L-22 -7 L-22 7 Z", fill: "#f6b26b", ...line() }, fish.inner);
    gsap.set(fish, { opacity: 0 });
    const flock = [[206, 100], [396, 94]].map(([x, y], i) => flyer(s, x, y, 0.72, i ? "#f6dfa4" : "#f4ecd8"));
    const blooms = [206, 390].map((x, i) => D.flower(s, x, 210, 0.7, i ? "#f6dfa4" : "#f2a7c3"));
    const wills = K.pill(s, 300, 152, L("يخلق الله ما يشاء", "Allah creates what He wills"), { size: 13.5, color: C.goldSoft });
    const light = K.beam(s, 300, 60, 240, 300, 620, 0.14);
    s.insertBefore(light, pools[0]);
    const power = K.pill(s, 300, 152, L("الله قدير على كل شيء", "nothing is beyond Him"), { size: 14, color: C.goldSoft, stroke: C.gold });

    gsap.set(drops, { opacity: 0 });
    B(0);
    K.act(tl, big, "dropIn", "<", { h: 40 });
    K.act(tl, waterPill, "popIn", "<0.3", { fy: 0.5 });
    tl.to(big, { scale: 0.5, opacity: 0, transformOrigin: "50% 50%", duration: 0.3 }, ">0.3")
      .set(drops, { opacity: 1 }, "<0.1");
    drops.forEach((d, i) => {
      const dx = X[i] - 300;
      K.act(tl, d, "glide", i ? "<0.1" : "<", { path: `M0,0 Q${dx * 0.6},-50 ${dx},124`, dur: 0.8, dx, dy: 124, ease: "power1.in" });
    });
    tl.to(drops, { opacity: 0, duration: 0.1 }, ">");
    pools.forEach((p, i) => { tl.from(p, { scale: 0, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(2)" }, i ? "<0.05" : "<"); K.splash(s, tl, X[i], 238, "<"); });
    B(1);
    tl.to(waterPill, { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, sn, "popIn", "<0.1", { fy: 1 });
    K.splash(s, tl, X[0], 238, "<");
    tl.from(t1, { opacity: 0, duration: 0.3 }, "<0.2");
    slither(tl, sn, ">", 30, 2.2);
    B(2);
    K.act(tl, hn, "popIn", "<0.1", { fy: 1 });
    K.splash(s, tl, 282, 238, "<");
    tl.from(mn, { opacity: 0, duration: 0.5 }, "<0.2")
      .from(t2, { opacity: 0, duration: 0.3 }, "<");
    steps(tl, hn, [[hn.legL], [hn.legR]], ">", -26, 1.2, 22);
    tl.to(hn.head, { rotation: 35, svgOrigin: "10 -36", duration: 0.18, yoyo: true, repeat: 3 }, ">");
    B(3);
    K.act(tl, cm, "popIn", "<0.1", { fy: 1 });
    K.splash(s, tl, X[2], 238, "<");
    tl.from(t3, { opacity: 0, duration: 0.3 }, "<0.2");
    steps(tl, cm, [[cm.legs[0], cm.legs[3]], [cm.legs[1], cm.legs[2]]], ">", 20, 1.6, 16);
    tl.to(cm.head, { rotation: -8, svgOrigin: "30 -40", duration: 0.3, yoyo: true, repeat: 1 }, ">");
    B(4);
    tl.to(fish, { opacity: 1, duration: 0.01 }, "<");
    K.act(tl, fish, "glide", "<", { path: "M-14,0 Q4,-46 22,0", dur: 0.8, dx: 22, dy: 0, rotate: true });
    K.splash(s, tl, 318, 240, ">-0.05");
    tl.to(fish, { opacity: 0, duration: 0.15 }, "<");
    flock.forEach((b, i) => tl.fromTo(b, { x: i ? 200 : -200, opacity: 0 }, { x: 0, opacity: 1, duration: 1.1, ease: "power2.out" }, i ? "<" : "<-0.6"));
    flap(tl, flock, "<", 4);
    blooms.forEach((f, i) => K.act(tl, f, "popIn", i ? "<0.15" : "<0.3"));
    K.act(tl, wills, "popIn", "<", { fy: 0.5 });
    B(5);
    tl.to(wills, { opacity: 0, duration: 0.3 }, "<")
      .from(light, { opacity: 0, duration: 0.8 }, "<");
    K.act(tl, power, "popIn", "<0.2", { fy: 0.5 });
    K.sparkle(s, tl, 300, 130, "<0.2", { r: 60, n: 9 });
    tl.to([t1, t2, t3], { opacity: 0, duration: 0.3 }, ">0.2");
    K.lesson(s, tl, L("كل حيّ خلقه الله من ماء", "Allah made every living thing from water"), "<");
  };

  // ---------- 24:46 — clear signs sent down; Allah guides whom He wills to a straight path ----------
  A.clearSigns = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 46 });
    const B = K.beats(s, tl, ctx, [
      [1, 4, "We have sent down clear signs"],
      [5, 8, "and Allah guides whom He wills"],
      [9, 11, "to a straight path"],
    ]);
    // the clear signs: an open book on its stand, under light falling from above
    // it first fills the middle of the scene, then moves aside for the one who is guided
    const bm = K.beam(s, 300, 62, 236, 30, 190, 0.3);
    const stand = K.rahl(s, 300, 240, 1.35);
    const signsTag = K.pill(s, 300, 262, L("آيات مبيّنات", "clear signs"), { size: 13, color: C.goldSoft, stroke: C.gold });
    // winding dim paths, and the one who is guided
    const ways = D.g(s, { fill: "none", stroke: "#9a93c8", "stroke-width": 3.5, "stroke-dasharray": "4 7", "stroke-linecap": "round" });
    ["M240 246 C 220 210, 300 196, 250 160", "M250 246 C 300 226, 250 190, 330 168", "M262 246 C 330 250, 360 200, 300 184"].forEach((d) => D.el("path", { d }, ways));
    const glowP = D.glow(s, 250, 200, 56, "Gold", 0);
    const shine = K.beam(s, 250, 62, 240, 18, 90, 0.3);
    gsap.set(shine, { opacity: 0 });
    const man = D.person(s, 250, 238, 0.82, { kind: "man", color: "#9d917e", cap: "#e9e1cf" });
    const guidePill = K.pill(s, 300, 92, L("والله يهدي من يشاء", "Allah guides whom He wills"), { size: 13.5, color: C.goldSoft });
    // the straight path to a lit arch
    const arch = K.litArch(s, 470, 240, 52, 86, 0.95);
    gsap.set(arch.glow, { opacity: 0 });
    const road = D.el("path", { d: "M262 244 L444 244", stroke: C.gold, "stroke-width": 6, "stroke-linecap": "round", fill: "none" }, s);
    s.insertBefore(road, K.top(man, s));
    const roadPill = K.pill(s, 360, 262, L("صراط مستقيم", "a straight path"), { size: 12.5, color: C.goldSoft, stroke: C.gold });
    K.alive(s, stand);

    B(0);
    tl.from(bm, { opacity: 0, scaleY: 0, transformOrigin: "50% 0%", duration: 0.7 }, "<");
    K.act(tl, stand, "dropIn", "<0.3", { h: 60 });
    tl.from(D.kids(stand.book.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.06, duration: 0.25 }, ">")
      .to(stand.book.lines, { filter: "drop-shadow(0 0 3px #ffd36b)", duration: 0.4 }, ">");
    K.sparkle(s, tl, 300, 150, "<", { r: 60, n: 9 });
    tl.from(signsTag, { opacity: 0, duration: 0.4 }, "<");
    B(1);
    tl.to(stand, { x: -172, scale: 0.67, transformOrigin: "50% 100%", duration: 0.8, ease: "power2.inOut" }, "<")
      .to(bm, { x: -172, scaleX: 0.67, transformOrigin: "50% 0%", duration: 0.8, ease: "power2.inOut" }, "<")
      .to(signsTag, { x: -172, duration: 0.8, ease: "power2.inOut" }, "<")
      .from(ways.children, { opacity: 0, stagger: 0.15, duration: 0.4 }, ">-0.2")
      .from(man, { opacity: 0, duration: 0.5 }, "<0.2")
      // light falls on him from above
      .to(shine, { opacity: 1, duration: 0.7 }, ">0.3")
      .to(glowP, { opacity: 0.8, duration: 0.7 }, "<")
      .to(ways.children, { opacity: 0.25, duration: 0.6 }, "<");
    K.act(tl, guidePill, "popIn", "<0.3", { fy: 0.5 });
    K.sparkle(s, tl, 250, 150, "<0.2", { r: 26 });
    B(2);
    tl.to(guidePill, { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, arch, "popIn", "<0.1");
    D.drawIn(tl, road, 0.9, "<0.2");
    tl.from(roadPill, { opacity: 0, duration: 0.4 }, "<0.4")
      .to(ways.children, { opacity: 0, duration: 0.4 }, "<")
      .to(arch.glow, { opacity: 0.9, duration: 0.6 }, "<")
      // he walks calmly, without bobbing, straight along the path toward the light
      .to([man, glowP, shine], { x: 150, duration: 2.6, ease: "power1.inOut" }, ">")
      .to(shine, { opacity: 0, duration: 0.6 }, ">-0.6");
    K.sparkle(s, tl, 470, 180, "<", { r: 30 });
    tl.to([roadPill, signsTag], { opacity: 0, duration: 0.3 }, ">");
    K.lesson(s, tl, L("آيات الله تهدي إلى الطريق المستقيم", "Allah's signs guide to the straight path"), ">");
  };

  // designed for the taller frame: everything important stays within x 70…530
  A.glorify.tall = A.dominion.tall = A.cloudsRain.tall = A.dayNight.tall = A.creatures.tall = A.clearSigns.tall = true;
})();
