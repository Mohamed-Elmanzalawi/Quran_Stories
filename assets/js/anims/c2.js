// Chapter 2 (ayat 11–26): the slander (al-Ifk), how believers should have met it,
// the warnings, the call to pardon, and the Day when every deed is witnessed.
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;
  const top = K.top;
  // like K.dustOut, but the dust stays hidden until its moment (no immediate render)
  const dustOut = (tl, grp, pos, spread = 40) =>
    tl.fromTo(grp.children, { opacity: 0.9, x: 0, y: 0 }, {
      opacity: 0, duration: 1, ease: "power2.out", immediateRender: false,
      x: (i) => Math.cos(i * 2.4) * spread * (0.6 + (i % 3) * 0.25),
      y: (i) => Math.sin(i * 2.4) * spread * 0.7 + 18,
    }, pos);

  // ---------- local helpers ----------
  const goodBubble = (p, x, y, w, label, size = 12) =>
    D.bubble(p, x, y, w, label, { fill: "#123d3a", stroke: C.teal, color: "#cff5ee", size, h: 28 });
  // a row of houses, returns the placed houses
  const town = (p, xs, y = 236, sc = 0.7) => xs.map((x) => D.house(p, x, y, sc));
  // a dark heavy block labelled "sin"
  function weight(p, x, y, label) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("path", { d: "M-22 0 L-16 -26 H16 L22 0 Z", fill: "#1b1428", stroke: "#d65a5a", "stroke-width": 1.5 }, G);
    D.text(G, 0, -8, K.pickL(label), 11, "#ffb3a6");
    return grp;
  }
  // a pit of punishment (red glow in the ground)
  function pit(p, x, y, rx = 60) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.glow(G, 0, 0, rx * 1.3, "Red", 0.8);
    D.el("ellipse", { cx: 0, cy: 0, rx, ry: rx * 0.22, fill: "#1a0608", stroke: "#d65a5a", "stroke-width": 2 }, G);
    return grp;
  }
  // falling light (or rain) streaks over an area, hidden until animated
  function rain(p, x0, x1, y0, n = 16, color = C.goldSoft) {
    const grp = D.g(p);
    for (let i = 0; i < n; i++) {
      const x = x0 + ((x1 - x0) * ((i * 7) % n)) / n, y = y0 + (i % 3) * 14;
      D.el("line", { x1: x, y1: y, x2: x - 3, y2: y + 11, stroke: color, "stroke-width": 2, "stroke-linecap": "round", opacity: 0 }, grp);
    }
    return grp;
  }
  const rainFall = (tl, grp, pos, dist = 60, dur = 0.9) =>
    tl.fromTo(grp.children, { opacity: 0, y: 0 }, { keyframes: { opacity: [0, 0.95, 0.95, 0] }, y: dist, duration: dur, stagger: { each: 0.05, repeat: 1 }, ease: "none" }, pos);
  // a thorny bush
  function thorns(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-26 0 Q-20 -30 -4 -44 Q4 -30 0 0 Z M0 0 Q6 -36 22 -40 Q22 -16 24 0 Z", fill: "#4a3a2e" }, G);
    D.el("path", { d: "M-22 -14 l-8 -4 M-12 -32 l-8 -6 M-2 -40 l2 -10 M10 -26 l8 -6 M20 -36 l8 -2 M18 -12 l9 -2 M-8 -22 l-6 4", stroke: "#8a6a4a", "stroke-width": 2.2, "stroke-linecap": "round" }, G);
    return grp;
  }
  // the necklace + glow (symbol of the innocent one in the Ifk story)
  function necklaceGlow(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    const halo = D.glow(G, 0, 10, 70, "Gold", 0.35);
    D.necklace(G, 0, 0, 1);
    grp.halo = halo;
    return grp;
  }
  // shell with pearl (the chaste, innocent one), as in 24:4
  function pearlShell(p, x, y) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("path", { d: "M-50 18 Q0 -32 50 18 Q0 34 -50 18 Z", fill: "#cdb9e6", opacity: 0.85 }, G);
    grp.pearl = D.pearl(G, 0, 0, 13);
    return grp;
  }

  // 24:11 — the slander turns out to be good for the believers
  A.ifk = (s, tl, o, ctx) => {
    D.sky(s, "Night");
    const dawn = D.sky(s, "Dawn"); dawn.setAttribute("opacity", 0);
    D.stars(s, 30, 130, 11); K.ground(s, "#141b40", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 6, "Those who brought the slander are a group among you"],
      [7, 10, "Do not think it bad for you"],
      [11, 14, "rather, it is good for you"],
      [15, 21, "Each of them gets what he earned of sin"],
      [22, 28, "and the one who led it: a great punishment"],
    ]);
    const big = K.darkBubble(s, 100, 118, 108, L("الإفك", "The slander"), { size: 15, h: 38 });
    const smalls = D.g(s);
    [[215, 92], [268, 150], [196, 188]].forEach(([x, y]) => K.darkBubble(smalls, x, y, 58, L("كذب", "lie"), { size: 12, h: 28 }));
    const grpTag = K.tag(s, 200, 228, L("عصبة منكم", "a group among you"), 12, "#cdbf9c");
    const neck = necklaceGlow(s, 470, 140, 1.1);
    const smoke = D.smoke(s, 470, 150, 1.6, "#2a2540");
    const badQ = K.tag(s, 470, 108, L("شرٌّ لكم؟", "bad for you?"), 15, "#c9bde6");
    const good = K.tag(s, 470, 212, L("بل هو خير لكم", "rather, good for you"), 14, C.goldSoft);
    const ok = K.mark(s, 545, 140, true, 0.9);
    const ws = D.g(s);
    [[215, 92], [268, 150], [196, 188]].forEach(([x, y]) => weight(ws, x, y - 16, L("إثم", "sin")));
    const pt = pit(s, 100, 242, 62);
    const ptTag = K.tag(s, 100, 270, L("عذاب عظيم", "a great punishment"), 13, "#ffb3a6");

    B(0);
    tl.from(big, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, "<")
      .from(D.kids(smalls), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", stagger: 0.2, duration: 0.4, ease: "back.out(2)" }, "<0.3")
      .from(grpTag, { opacity: 0, duration: 0.4 }, "<0.3")
      .from(neck, { opacity: 0, duration: 0.6 }, "<");
    B(1);
    tl.from(smoke, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.9 }, "<")
      .to(neck.halo, { opacity: 0.05, duration: 0.6 }, "<")
      .from(badQ, { opacity: 0, y: 6, duration: 0.4 }, "<0.4");
    B(2);
    tl.to(dawn, { opacity: 1, duration: 1.4 }, "<")
      .to(smoke, { opacity: 0, y: -40, scale: 1.4, duration: 1.2 }, "<0.2")
      .to(badQ, { opacity: 0, duration: 0.3 }, "<")
      .to(neck.halo, { opacity: 0.9, duration: 0.8 }, "<0.5")
      .to(neck, { scale: 1.12, transformOrigin: "50% 50%", duration: 0.5, yoyo: true, repeat: 1 }, "<")
      .from(good, { opacity: 0, duration: 0.4 }, "<");
    K.pop(tl, ok, "<0.2");
    B(3);
    tl.from(D.kids(ws), { opacity: 0, y: -70, stagger: 0.25, duration: 0.45, ease: "bounce.out" }, "<")
      .to(D.kids(smalls), { y: 10, stagger: 0.25, duration: 0.3 }, "<0.3")
      .to(D.kids(ws), { y: 10, stagger: 0.25, duration: 0.3 }, "<");
    B(4);
    tl.from(pt, { opacity: 0, scaleX: 0.2, transformOrigin: "50% 50%", duration: 0.5 }, "<")
      .to(big, { y: 120, scale: 0.4, opacity: 0, transformOrigin: "50% 50%", duration: 1.2, ease: "power2.in" }, ">0.1")
      .from(ptTag, { opacity: 0, duration: 0.4 }, "<0.6");
  };

  // 24:12 — believers should have thought well of one another and called it a lie
  A.goodThoughts = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 30, 130, 12); K.ground(s, "#141b40", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 3, "Why, when you heard it,"],
      [4, 8, "did the believers not think good of one another"],
      [9, 12, "and say: “This is an obvious lie”?"],
    ]);
    const hs = town(s, [370, 455, 540], 236, 0.8);
    const rum = K.darkBubble(s, 70, 96, 110, L("الإفك", "The slander"), { size: 15, h: 38 });
    const goods = D.g(s);
    hs.forEach((h, i) => goodBubble(goods, [370, 455, 540][i], 150, 54, L("خير", "good")));
    const goodTag = K.tag(s, 455, 110, L("ظنّوا خيرًا ببعضهم", "thought good of each other"), 13, "#cff5ee");
    const st = K.stamp(s, 230, 124, L("إفك مبين", "OBVIOUS LIE"), C.red, -10, 16);
    const dst = K.dust(s, 230, 124, "#8f86b0", 14);

    B(0);
    tl.from(hs, { opacity: 0, y: 14, stagger: 0.15, duration: 0.5 }, "<")
      .from(rum, { opacity: 0, duration: 0.3 }, "<")
      .to(rum, { x: 160, y: 28, duration: 1.4, ease: "power1.inOut" }, "<0.3");
    B(1);
    tl.to(hs.map((h) => h.win), { opacity: 1, stagger: 0.2, duration: 0.4 }, "<")
      .from(D.kids(goods), { opacity: 0, y: 30, stagger: 0.25, duration: 0.6 }, "<0.2")
      .from(goodTag, { opacity: 0, duration: 0.4 }, ">-0.2");
    B(2);
    K.stampIn(tl, st, "<0.1");
    tl.to(rum, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.4 }, ">0.5");
    dustOut(tl, dst, "<", 46);
    K.lesson(s, tl, L("أحسِنوا الظنّ بإخوانكم", "Think well of one another"), ">0.1");
  };

  // 24:13 — no four witnesses: in Allah's sight they are the liars
  A.noWitnesses = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 30, 130, 13); K.ground(s, "#121a3f", 240);
    const B = K.beats(s, tl, ctx, [
      [1, 5, "Why did they not bring four witnesses for it?"],
      [6, 9, "Since they did not bring the witnesses,"],
      [10, 14, "they, in the sight of Allah, are the liars"],
    ]);
    const lightB = K.beam(s, 100, 0, 240, 24, 170, 0.3);
    lightB.setAttribute("opacity", 0);
    const acc = K.darkBubble(s, 100, 112, 110, L("اتهام!", "Accusation!"));
    const slots = D.g(s);
    for (let i = 0; i < 4; i++) K.witnessSlot(slots, 225 + i * 58, 140, i + 1, 0.9);
    const xs = D.g(s);
    for (let i = 0; i < 4; i++) K.mark(xs, 225 + i * 58, 140, false, 0.85);
    const shell = pearlShell(s, 520, 160);
    const inno = K.tag(s, 520, 210, L("بريئة", "innocent"), 13, "#e9e1ff");
    const okm = K.mark(s, 565, 128, true, 0.8);
    const st = K.stamp(s, 100, 168, L("الكاذبون", "LIARS"), C.red, -8, 17);
    const inSight = K.tag(s, 100, 76, L("عند الله", "in Allah's sight"), 13, C.goldSoft);

    B(0);
    tl.from(acc, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, "<")
      .from(shell, { opacity: 0, duration: 0.5 }, "<")
      .from(D.kids(slots), { opacity: 0, y: 10, stagger: 0.3, duration: 0.4 }, "<0.3");
    B(1);
    tl.from(D.kids(xs), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", stagger: 0.35, duration: 0.35, ease: "back.out(2)" }, "<")
      .to(slots, { opacity: 0.45, duration: 0.4 });
    B(2);
    tl.to(lightB, { opacity: 1, duration: 0.6 }, "<")
      .from(inSight, { opacity: 0, duration: 0.4 }, "<0.2")
      .to(acc.inner.querySelector("rect"), { fill: "#120d1d", stroke: "#d65a5a", duration: 0.5 }, "<");
    K.stampIn(tl, st, ">0.1");
    tl.from(inno, { opacity: 0, duration: 0.4 }, "<0.3");
    K.pop(tl, okm, "<");
  };

  // 24:14 — Allah's favor held back the punishment
  A.heldBack = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 20, 120, 14); K.ground(s, "#141b40", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 8, "Were it not for Allah's favor and mercy on you, in this world and the next,"],
      [9, 13, "you would have been touched, for what you spread,"],
      [14, 15, "by a great punishment"],
    ]);
    const xs = [170, 255, 345, 430];
    const hs = town(s, xs, 236, 0.65);
    const rums = D.g(s);
    [[212, 176], [300, 168], [388, 176]].forEach(([x, y]) => K.darkBubble(rums, x, y, 44, "…", { size: 13, h: 24 }));
    const dome = D.el("path", { d: "M90 236 Q300 40 510 236", fill: "rgba(95,198,184,.07)", stroke: C.teal, "stroke-width": 3 }, s);
    const domeTag = K.tag(s, 300, 152, L("فضل الله ورحمته", "Allah's favor and mercy"), 13, "#bff5ec");
    const clouds = D.g(s);
    D.cloud(clouds, 190, 96, 0.85, "#3a3f5c");
    D.cloud(clouds, 410, 96, 0.85, "#3a3f5c");
    const pun = K.tag(s, 300, 92, L("عذاب عظيم", "a great punishment"), 14, "#ffb3a6");
    const bolts = D.g(s);
    [[190, 116, 160], [410, 116, 164]].forEach(([x, y0, y1]) =>
      D.el("path", { d: `M${x} ${y0} l-8 ${(y1 - y0) * 0.45} h12 l-8 ${(y1 - y0) * 0.55}`, fill: "none", stroke: "#ffe9a8", "stroke-width": 3, "stroke-linejoin": "round", opacity: 0 }, bolts));

    B(0);
    tl.from(hs, { opacity: 0, y: 12, stagger: 0.12, duration: 0.4 }, "<");
    D.drawIn(tl, dome, 1.4, "<0.4");
    tl.from(dome, { fillOpacity: 0, duration: 0.8 }, ">-0.4")
      .from(domeTag, { opacity: 0, duration: 0.4 }, "<");
    B(1);
    tl.from(D.kids(rums), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", stagger: 0.25, duration: 0.35 }, "<")
      .to(D.kids(rums), { x: 30, duration: 0.6, yoyo: true, repeat: 1, ease: "sine.inOut" })
      .from(D.kids(clouds), { opacity: 0, y: -30, stagger: 0.2, duration: 0.8 }, "<");
    B(2);
    tl.from(pun, { opacity: 0, duration: 0.3 }, "<")
      .to(bolts.children, { opacity: 1, duration: 0.08, stagger: 0.3, yoyo: true, repeat: 3 }, "<0.2")
      .to(dome, { attr: { "stroke-width": 7 }, stroke: "#bff5ec", duration: 0.15, yoyo: true, repeat: 3 }, "<")
      .to(D.kids(clouds), { opacity: 0, y: -40, duration: 1 }, ">0.2")
      .to(pun, { opacity: 0, duration: 0.6 }, "<");
    K.lesson(s, tl, L("رحمة الله حجبت عنهم العذاب", "Allah's mercy held the punishment back"), ">");
  };

  // 24:15 — passing the rumor tongue to tongue: small to you, tremendous with Allah
  A.rumor = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 25, 120, 15); K.ground(s, "#141b40", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 3, "When you passed it on with your tongues"],
      [4, 10, "and said with your mouths what you had no knowledge of"],
      [11, 12, "and thought it was a small matter"],
      [13, 16, "while with Allah it is tremendous"],
    ]);
    const hxs = [70, 175, 280];
    const hs = town(s, hxs, 236, 0.65);
    const arcs = D.g(s);
    D.el("path", { d: "M70 170 Q122 110 175 170", fill: "none", stroke: "#8f7bb8", "stroke-width": 2, "stroke-dasharray": "4 5" }, arcs);
    D.el("path", { d: "M175 170 Q228 110 280 170", fill: "none", stroke: "#8f7bb8", "stroke-width": 2, "stroke-dasharray": "4 5" }, arcs);
    const r1 = K.darkBubble(s, 70, 150, 72, L("قالوا…", "they say…"), { size: 12, h: 28 });
    const qs = D.g(s);
    hxs.forEach((x) => K.darkBubble(qs, x, 150, 50, "؟", { size: 18, h: 30 }));
    const noK = K.tag(s, 175, 104, L("بلا علم", "without knowledge"), 13, "#c9bde6");
    const pebble = D.place(s, 420, 228);
    D.el("ellipse", { rx: 7, ry: 5, fill: "#9a8f80" }, pebble);
    const pebTag = K.tag(s, 420, 196, L("هيّن في أعينكم", "small in your eyes"), 12, "#cdbf9c");
    const mt = D.place(s, 520, 236);
    D.el("path", { d: "M-72 0 L-14 -112 L0 -100 L12 -116 L72 0 Z", fill: "#5a4e6e" }, mt);
    D.el("path", { d: "M-14 -112 L0 -100 L12 -116 L4 -90 L-6 -96 Z", fill: "#e9e1ff", opacity: 0.8 }, mt);
    const mtTag = K.tag(s, 520, 256, L("عظيم عند الله", "tremendous with Allah"), 13, "#ffb3a6");

    B(0);
    tl.from(hs, { opacity: 0, y: 12, stagger: 0.12, duration: 0.4 }, "<")
      .from(r1, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.35 }, "<0.3");
    D.drawIn(tl, arcs.children[0], 0.6, ">");
    tl.to(r1, { x: 105, duration: 0.6, ease: "power1.inOut" }, "<");
    D.drawIn(tl, arcs.children[1], 0.6, ">");
    tl.to(r1, { x: 210, duration: 0.6, ease: "power1.inOut" }, "<");
    B(1);
    tl.to(r1, { opacity: 0, duration: 0.3 }, "<")
      .from(D.kids(qs), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", stagger: 0.2, duration: 0.4, ease: "back.out(2)" }, "<0.1")
      .from(noK, { opacity: 0, duration: 0.4 }, ">-0.1");
    B(2);
    tl.from(pebble, { opacity: 0, scale: 0.2, transformOrigin: "50% 50%", duration: 0.4 }, "<")
      .from(pebTag, { opacity: 0, duration: 0.4 }, "<0.2");
    B(3);
    tl.from(mt, { scale: 0.08, transformOrigin: "50% 100%", opacity: 0, duration: 1.4, ease: "power2.out" }, "<")
      .from(mtTag, { opacity: 0, duration: 0.4 }, ">-0.4");
  };

  // 24:16 — what they should have said, a wall against the slander
  A.stopRumor = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 25, 120, 16); K.ground(s, "#141b40", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 3, "Why, when you heard it,"],
      [4, 10, "did you not say: “It is not for us to speak of this”"],
      [11, 14, "“Glory be to You! This is a great slander”?"],
    ]);
    const h = D.house(s, 470, 236, 1);
    const rum = K.darkBubble(s, 70, 110, 110, L("الإفك", "The slander"), { size: 15, h: 38 });
    const wall = K.barrier(s, 340, 236, 140);
    const say1 = goodBubble(s, 470, 120, 200, L("لا يحق لنا أن نتكلم بهذا", "Not for us to speak of this"), 12);
    const say2 = goodBubble(s, 470, 120, 150, L("سبحانك!", "Glory be to You!"), 14);
    const st = K.stamp(s, 190, 160, L("بهتان عظيم", "GREAT SLANDER"), C.red, -8, 15);
    const dst = K.dust(s, 300, 140, "#8f86b0", 14);

    B(0);
    tl.from(h, { opacity: 0, y: 12, duration: 0.5 }, "<")
      .from(rum, { opacity: 0, duration: 0.3 }, "<")
      .to(rum, { x: 110, y: 20, duration: 1.3, ease: "power1.inOut" }, "<0.2");
    B(1);
    tl.from(wall, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.6, ease: "back.out(1.6)" }, "<")
      .to(h.win, { opacity: 1, duration: 0.4 }, "<")
      .from(say1, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.45, ease: "back.out(2)" }, "<0.3")
      .to(rum, { x: 200, duration: 0.6, ease: "power2.in" }, ">0.2")
      .to(rum, { x: 175, duration: 0.3, ease: "power2.out" });
    B(2);
    tl.to(say1, { opacity: 0, duration: 0.25 }, "<")
      .from(say2, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, "<0.2")
      .to(rum, { opacity: 0, scale: 0.5, transformOrigin: "50% 50%", duration: 0.4 }, ">0.2");
    dustOut(tl, dst, "<", 50);
    K.stampIn(tl, st, ">-0.2");
  };

  // 24:17 — Allah warns: never return to the like of it
  A.neverAgain = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 25, 120, 17); K.ground(s, "#141b40", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 2, "Allah admonishes you"],
      [3, 6, "never to return to the like of it, ever"],
      [7, 9, "if you are believers"],
    ]);
    const bm = K.beam(s, 300, 56, 200, 18, 150, 0.28);
    const bk = D.book(s, 300, 160, 0.8);
    const bkTag = K.tag(s, 300, 186, L("موعظة من الله", "an admonition from Allah"), 13, C.goldSoft);
    const old = K.darkBubble(s, 120, 190, 96, L("مثله", "the like of it"), { size: 13, h: 30 });
    const lan = D.lantern(s, 360, 200, 0.75);
    const back = D.el("path", { d: "M340 214 Q250 250 160 214", fill: "none", stroke: "#8f7bb8", "stroke-width": 2.5, "stroke-dasharray": "6 6" }, s);
    const wall = K.barrier(s, 250, 236, 100);
    const no = K.mark(s, 250, 120, false, 1);
    const ever = K.tag(s, 250, 98, L("أبدًا", "ever"), 15, "#ff9b8f");
    const hrt = D.heart(s, 360, 150, 0.7, C.rose);
    const faith = K.tag(s, 360, 128, L("الإيمان", "faith"), 12, "#f7cdd8");
    const arch = K.litArch(s, 530, 236, 56, 96, 0.95);

    B(0);
    tl.from(bm, { opacity: 0, duration: 0.6 }, "<")
      .from(bk, { opacity: 0, y: -20, duration: 0.6 }, "<0.2")
      .from(D.kids(bk.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.06, duration: 0.25 }, ">-0.2")
      .from(bkTag, { opacity: 0, duration: 0.4 }, "<");
    B(1);
    tl.to([bm, bkTag], { opacity: 0, duration: 0.4 }, "<")
      .to(bk, { x: -210, y: -70, scale: 0.45, transformOrigin: "50% 50%", duration: 0.8 }, "<")
      .from([old, lan], { opacity: 0, duration: 0.5 }, "<0.3");
    D.drawIn(tl, back, 0.8, ">");
    tl.from(wall, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out(1.6)" }, ">-0.2");
    K.pop(tl, no, ">");
    tl.from(ever, { opacity: 0, duration: 0.3 }, "<0.2");
    B(2);
    tl.to(back, { opacity: 0.2, duration: 0.4 }, "<")
      .from(arch, { opacity: 0, duration: 0.5 }, "<");
    K.pop(tl, hrt, "<0.2");
    tl.from(faith, { opacity: 0, duration: 0.3 }, "<0.2")
      .to([lan, hrt, faith], { x: 105, duration: 1.4, ease: "power1.inOut" }, ">0.2");
  };

  // 24:18 — Allah makes the rulings clear
  A.rulingsClear = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 25, 110, 18); K.ground(s, "#141b40", 210);
    const B = K.beats(s, tl, ctx, [
      [1, 4, "Allah makes the verses clear to you"],
      [5, 7, "and Allah is All-Knowing, All-Wise"],
    ]);
    const road = D.el("path", { d: "M282 210 H318 L410 300 H190 Z", fill: "#2a3260" }, s);
    const roadLit = D.el("path", { d: "M282 210 H318 L410 300 H190 Z", fill: "#f6dfa4", opacity: 0 }, s);
    const lamps = D.g(s);
    [[250, 226, 0.32], [350, 226, 0.32], [222, 262, 0.45], [378, 262, 0.45]].forEach(([x, y, sc]) => D.lantern(lamps, x, y, sc));
    const bm = K.beam(s, 300, 56, 170, 18, 150, 0.25);
    const bk = D.book(s, 300, 160, 0.75);
    const fog = D.g(s);
    [[150, 150], [300, 200], [450, 150], [230, 240], [380, 240], [90, 230], [520, 230]].forEach(([x, y], i) => D.cloud(fog, x, y, 1 + (i % 2) * 0.3, "#5b6080", 0.9));
    const clearTag = K.tag(s, 300, 198, L("طريق واضح", "a clear way"), 13, C.goldSoft);
    const p1 = K.pill(s, 130, 130, L("عليم", "All-Knowing"), { size: 16, color: C.goldSoft });
    const p2 = K.pill(s, 470, 130, L("حكيم", "All-Wise"), { size: 16, color: C.goldSoft });

    B(0);
    tl.from(fog, { opacity: 0, duration: 0.4 }, "<")
      .from([bm, bk], { opacity: 0, duration: 0.6 }, "<0.2")
      .from(D.kids(bk.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.12, duration: 0.3 }, ">")
      .to(D.kids(fog), { opacity: 0, x: (i) => (i % 2 ? 60 : -60), stagger: 0.12, duration: 1 }, "<0.2")
      .to(roadLit, { opacity: 0.25, duration: 0.8 }, ">-0.4")
      .from(D.kids(lamps), { opacity: 0, stagger: 0.15, duration: 0.4 }, "<")
      .from(clearTag, { opacity: 0, duration: 0.4 }, ">-0.2");
    B(1);
    K.pop(tl, p1, "<");
    K.pop(tl, p2, "<0.3");
  };

  // 24:19 — those who love to spread indecency among believers
  A.spread = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 25, 120, 19); K.ground(s, "#141b40", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 9, "Those who love that indecency spread among the believers"],
      [10, 12, "will have a painful punishment"],
      [13, 15, "in this world and the Hereafter"],
      [16, 20, "Allah knows, and you do not know"],
    ]);
    const hs = town(s, [400, 475, 550], 236, 0.72);
    const blTag = K.tag(s, 475, 256, L("المؤمنون", "the believers"), 12, C.goldSoft);
    const ink = D.place(s, 100, 180);
    D.el("path", { d: "M-34 -6 Q-30 -34 -4 -30 Q20 -44 32 -20 Q50 -4 30 16 Q10 34 -14 22 Q-44 24 -34 -6 Z", fill: "#16101f", stroke: "#5a4a7a", "stroke-width": 2 }, ink);
    const inkTag = K.tag(s, 100, 228, L("إشاعة الفاحشة", "spreading indecency"), 12, "#c9bde6");
    const tend = D.g(s);
    ["M135 175 Q220 150 330 190", "M130 192 Q230 215 335 214", "M120 160 Q200 110 320 160"].forEach((d) =>
      D.el("path", { d, fill: "none", stroke: "#5a4380", "stroke-width": 7, "stroke-linecap": "round", opacity: 0.9 }, tend));
    const red = D.glow(s, 100, 180, 80, "Red", 0);
    const pun = K.pill(s, 100, 110, L("عذاب أليم", "a painful punishment"), { size: 13, color: "#ffb3a6", stroke: "#d65a5a", fill: "rgba(60,10,14,.8)" });
    const w1 = K.pill(s, 225, 140, L("في الدنيا", "in this world"), { size: 12, color: "#ffb3a6", stroke: "#d65a5a", fill: "rgba(60,10,14,.8)" });
    const w2 = K.pill(s, 225, 176, L("وفي الآخرة", "and the Hereafter"), { size: 12, color: "#ffb3a6", stroke: "#d65a5a", fill: "rgba(60,10,14,.8)" });
    const veil = D.el("rect", { x: -20, y: 58, width: 640, height: 260, fill: "#05040c", opacity: 0 }, s);
    const youQ = K.tag(s, 300, 230, L("وأنتم لا تعلمون", "and you do not know"), 14, "#c9bde6");
    const bm = K.beam(s, 300, 56, 300, 80, 640, 0.3);
    const knows = K.pill(s, 300, 84, L("والله يعلم", "Allah knows"), { size: 15, color: C.goldSoft });

    B(0);
    tl.from(hs, { opacity: 0, y: 10, stagger: 0.12, duration: 0.4 }, "<")
      .to(hs.map((h) => h.win), { opacity: 1, duration: 0.3 }, "<")
      .from(blTag, { opacity: 0, duration: 0.3 }, "<")
      .from(ink, { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", duration: 0.6 }, "<0.3")
      .from(inkTag, { opacity: 0, duration: 0.3 }, "<0.2");
    tend.querySelectorAll("path").forEach((p, i) => D.drawIn(tl, p, 1.4, i ? "<0.15" : ">"));
    B(1);
    tl.to(tend.children, { opacity: 0, duration: 0.6 }, "<")
      .to(red, { opacity: 0.9, duration: 0.6 }, "<")
      .from(pun, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    B(2);
    tl.from(w1, { opacity: 0, x: -10, duration: 0.4 }, "<")
      .from(w2, { opacity: 0, x: -10, duration: 0.4 }, "<0.4");
    B(3);
    tl.to(veil, { opacity: 0.78, duration: 0.6 }, "<")
      .from(youQ, { opacity: 0, duration: 0.4 }, "<0.3")
      .from(bm, { opacity: 0, duration: 0.8 }, ">0.3")
      .to(veil, { opacity: 0.3, duration: 0.8 }, "<")
      .from(knows, { opacity: 0, y: -6, duration: 0.5 }, "<0.2");
  };

  // 24:20 — without Allah's favor and mercy… (the dark cloud turns to gentle light)
  A.mercyTransform = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 25, 100, 20); K.ground(s, "#141b40", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 5, "Were it not for Allah's favor upon you and His mercy…"],
      [6, 9, "and that Allah is Kind and Merciful"],
    ]);
    const xs = [110, 220, 380, 490];
    const hs = town(s, xs, 236, 0.7);
    const cl = [D.cloud(s, 200, 100, 1, "#2e2a45"), D.cloud(s, 400, 100, 1, "#2e2a45")];
    const clPaths = cl.map((c) => c.inner.querySelector("path"));
    const rn = rain(s, 140, 470, 130, 22);
    const fl = D.g(s);
    [165, 300, 435, 545, 55].forEach((x, i) => D.flower(fl, x, 214, 0.55, i % 2 ? "#f6dfa4" : "#f2a7c3"));
    const tg = K.pill(s, 300, 160, L("رؤوف رحيم", "Kind · Merciful"), { size: 15, color: C.goldSoft });
    const fav = K.tag(s, 300, 150, L("فضل الله ورحمته", "Allah's favor and mercy"), 13, C.goldSoft);

    B(0);
    tl.from(hs, { opacity: 0, y: 10, stagger: 0.12, duration: 0.4 }, "<")
      .from(cl, { opacity: 0, y: -20, duration: 0.7 }, "<0.2")
      .to(cl, { x: 6, duration: 0.1, yoyo: true, repeat: 5 }, ">")
      .to(clPaths, { fill: "#f6dfa4", duration: 1 }, ">0.2")
      .from(fav, { opacity: 0, duration: 0.4 }, "<0.4");
    rainFall(tl, rn, "<0.3", 70, 1);
    B(1);
    tl.to(fav, { opacity: 0, duration: 0.3 }, "<")
      .to(hs.map((h) => h.win), { opacity: 1, stagger: 0.15, duration: 0.4 }, "<")
      .from(D.kids(fl), { opacity: 0, scale: 0, transformOrigin: "50% 100%", stagger: 0.15, duration: 0.5, ease: "back.out(2)" }, "<0.2");
    K.pop(tl, tg, ">-0.2");
  };

  // 24:21 — do not follow Satan's footsteps; only Allah purifies
  A.footsteps = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 25, 110, 21);
    const B = K.beats(s, tl, ctx, [
      [1, 7, "O believers, do not follow Satan's footsteps"],
      [8, 15, "Whoever follows them: he commands indecency and wrong"],
      [16, 26, "Were it not for Allah's favor and mercy, none of you would ever be pure"],
      [27, 31, "but Allah purifies whom He wills"],
      [32, 34, "and Allah is All-Hearing, All-Knowing"],
    ]);
    D.el("rect", { x: -20, y: 150, width: 112, height: 160, fill: "#1d2550" }, s);
    const steps = D.g(s), prints = D.g(s);
    for (let i = 0; i < 6; i++) {
      const x = 92 + i * 55, y = 162 + i * 14;
      D.el("rect", { x, y, width: 55, height: 300 - y, fill: i % 2 ? "#1a2149" : "#1d2550" }, steps);
      D.footprint(prints, x + 18, y - 7, 0.7, 90, "#9aa3c4");
      D.footprint(prints, x + 40, y - 3, 0.7, 90, "#9aa3c4");
    }
    const stTag = K.tag(s, 250, 140, L("خطوات الشيطان", "Satan's footsteps"), 13, "#c9bde6");
    const no = K.mark(s, 118, 128, false, 0.9);
    const pt = pit(s, 500, 262, 70);
    const th = D.g(s);
    thorns(th, 455, 262, 0.8); thorns(th, 548, 262, 0.8);
    const thTags = D.g(s);
    K.tag(thTags, 455, 222, L("الفحشاء", "indecency"), 12, "#ffb3a6");
    K.tag(thTags, 548, 222, L("المنكر", "wrong"), 12, "#ffb3a6");
    const lan = D.lantern(s, 45, 124, 0.6);
    const pure = K.tag(s, 250, 140, L("ما زكى منكم أحد", "none would be pure"), 13, "#c9bde6");
    const wash = D.el("rect", { x: 80, y: 120, width: 40, height: 180, fill: "#fff1c4", opacity: 0 }, s);
    const arch = K.litArch(s, 540, 150, 46, 74, 0.95);
    D.el("rect", { x: -40, y: 0, width: 80, height: 6, rx: 3, fill: "#6b4f33" }, arch);
    const purTag = K.tag(s, 300, 140, L("الله يزكّي من يشاء", "Allah purifies whom He wills"), 13, C.goldSoft);
    const p1 = K.pill(s, 190, 96, L("سميع", "All-Hearing"), { size: 14, color: C.goldSoft });
    const p2 = K.pill(s, 410, 96, L("عليم", "All-Knowing"), { size: 14, color: C.goldSoft });

    B(0);
    tl.from(steps, { opacity: 0, duration: 0.4 }, "<")
      .from(lan, { opacity: 0, duration: 0.4 }, "<")
      .from(prints.children, { opacity: 0, stagger: 0.12, duration: 0.25 }, "<0.2")
      .from(stTag, { opacity: 0, duration: 0.3 }, "<0.4");
    K.pop(tl, no, ">");
    B(1);
    tl.from(pt, { opacity: 0, duration: 0.5 }, "<")
      .from(D.kids(th), { opacity: 0, scale: 0.3, transformOrigin: "50% 100%", stagger: 0.2, duration: 0.4 }, "<0.2")
      .from(thTags.children, { opacity: 0, stagger: 0.2, duration: 0.3 }, "<0.2")
      .to(prints.querySelectorAll("ellipse, circle"), { fill: "#2a1a30", stagger: 0.03, duration: 0.2 }, ">");
    B(2);
    tl.to([stTag, no], { opacity: 0, duration: 0.3 }, "<")
      .from(pure, { opacity: 0, duration: 0.4 }, "<0.2")
      .to(lan.halo, { opacity: 0.15, duration: 0.6 }, "<");
    B(3);
    tl.to(pure, { opacity: 0, duration: 0.3 }, "<")
      .fromTo(wash, { opacity: 0 }, { keyframes: { opacity: [0, 0.4, 0.4, 0] }, x: 330, duration: 1.4, ease: "none" }, "<")
      .to(prints.querySelectorAll("ellipse, circle"), { fill: "#fff6d6", stagger: 0.03, duration: 0.2 }, "<0.2")
      .to(lan.halo, { opacity: 0.9, duration: 0.5 }, "<")
      .from(arch, { opacity: 0, duration: 0.6 }, "<0.4")
      .from(purTag, { opacity: 0, duration: 0.4 }, "<")
      .to(lan, { x: 495, y: 20, duration: 1.4, ease: "power1.inOut" }, ">0.1");
    B(4);
    K.pop(tl, p1, "<");
    K.pop(tl, p2, "<0.3");
  };
  // 24:22 — the people of means should keep giving, pardon and overlook
  A.forgive = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 25, 110, 22); K.ground(s, "#141b40", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 6, "Let not those of virtue and means among you swear"],
      [7, 15, "not to give to relatives, the needy and emigrants for Allah's cause"],
      [16, 17, "Let them pardon and overlook"],
      [18, 23, "Would you not love that Allah forgive you?"],
      [24, 26, "And Allah is Forgiving, Merciful"],
    ]);
    // the giver: a full well
    const well = D.place(s, 80, 236);
    D.el("rect", { x: -30, y: -34, width: 60, height: 34, rx: 4, fill: "#6b5a48" }, well);
    D.el("path", { d: "M-30 -22 H30 M-30 -10 H30 M-10 -34 V-22 M12 -22 V-10", stroke: "#4e4033", "stroke-width": 2 }, well);
    D.el("ellipse", { cx: 0, cy: -34, rx: 30, ry: 7, fill: C.water }, well);
    const wTag = K.tag(s, 80, 256, L("أهل الفضل والسعة", "people of virtue & means"), 11, C.goldSoft);
    const chan = D.el("path", { d: "M110 226 H560", stroke: C.water, "stroke-width": 6, "stroke-linecap": "round", opacity: 0.8 }, s);
    const hxs = [360, 450, 540];
    const hs = town(s, hxs, 222, 0.6);
    const hTags = D.g(s);
    [L("القربى", "relatives"), L("المساكين", "the needy"), L("المهاجرين", "emigrants")].forEach((t, i) => K.tag(hTags, hxs[i], 252, t, 11, "#cdbf9c"));
    const gate = D.place(s, 230, 236);
    D.el("rect", { x: -9, y: -54, width: 18, height: 54, rx: 3, fill: "#5a3b22", stroke: C.gold, "stroke-width": 1.5 }, gate);
    const oath = D.scroll(s, 230, 130, 0.6);
    const oathTag = K.tag(s, 230, 108, L("يمين ألّا يعطي", "an oath not to give"), 12, "#ffb3a6");
    const noOath = K.mark(s, 262, 122, false, 0.8);
    const coins = D.g(s);
    for (let i = 0; i < 6; i++) D.coin(coins, 120, 226, 6);
    const wrong = D.place(s, 300, 160);
    D.el("path", { d: "M-18 8 Q-22 -10 -4 -14 Q18 -16 18 2 Q16 14 -2 14 Z", fill: "#1b1428", stroke: "#6b5a8a", "stroke-width": 1.5 }, wrong);
    const wrongTag = K.tag(s, 300, 186, L("إساءتهم", "their wrong"), 11, "#c9bde6");
    const dst = K.dust(s, 300, 160, "#6b5a8a", 12);
    const hrt = D.heart(s, 80, 168, 0.7, C.rose);
    const rn = rain(s, 50, 115, 120, 10);
    const forg = K.tag(s, 110, 112, L("مغفرة الله", "Allah's forgiveness"), 13, C.goldSoft);
    const fl = D.g(s);
    [150, 195, 280, 320, 405, 495].forEach((x, i) => D.flower(fl, x, 200, 0.45, i % 2 ? "#f6dfa4" : "#f2a7c3"));
    const names = K.pill(s, 420, 96, L("غفور رحيم", "Forgiving · Merciful"), { size: 14, color: C.goldSoft });

    B(0);
    tl.from(well, { opacity: 0, y: 10, duration: 0.4 }, "<")
      .from(wTag, { opacity: 0, duration: 0.3 }, "<0.2")
      .from(wrong, { opacity: 0, duration: 0.3 }, "<")
      .from(wrongTag, { opacity: 0, duration: 0.3 }, "<")
      .from(oath, { opacity: 0, y: -14, duration: 0.4 }, ">")
      .from(oathTag, { opacity: 0, duration: 0.3 }, "<0.2")
      .from(gate, { y: -70, opacity: 0, duration: 0.5, ease: "bounce.out" }, ">");
    K.pop(tl, noOath, ">0.1");
    B(1);
    tl.from(hs, { opacity: 0, y: 10, stagger: 0.15, duration: 0.4 }, "<")
      .from(hTags.children, { opacity: 0, stagger: 0.15, duration: 0.3 }, "<0.2")
      .to(gate, { y: -70, opacity: 0, duration: 0.5 }, ">0.1")
      .to([oath, oathTag, noOath], { opacity: 0, duration: 0.4 }, "<");
    D.drawIn(tl, chan, 1, "<");
    tl.fromTo(D.kids(coins), { opacity: 0, x: 0 }, { opacity: 1, x: (i) => hxs[i % 3] - 120, duration: 1.2, stagger: 0.2, ease: "power1.inOut" }, ">-0.4")
      .to(hs.map((h) => h.win), { opacity: 1, stagger: 0.2, duration: 0.3 }, ">-0.5");
    B(2);
    tl.to([wrong, wrongTag], { opacity: 0, duration: 0.3 }, "<");
    dustOut(tl, dst, "<", 36);
    K.pop(tl, hrt, "<0.2");
    B(3);
    tl.from(forg, { opacity: 0, duration: 0.4 }, "<");
    rainFall(tl, rn, "<0.1", 60, 0.9);
    B(4);
    tl.from(D.kids(fl), { opacity: 0, scale: 0, transformOrigin: "50% 100%", stagger: 0.12, duration: 0.45, ease: "back.out(2)" }, "<");
    K.pop(tl, names, "<0.3");
    K.lesson(s, tl, L("العفو والصفح ولو قوبل بالإساءة", "Pardon and overlook, even when wronged"), ">0.1");
  };

  // 24:23 — accusing chaste, unaware believing women: cursed here and hereafter
  A.cursedSlander = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 25, 120, 23); K.ground(s, "#121a3f", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 6, "Those who accuse chaste, unaware, believing women"],
      [7, 10, "are cursed in this world and the Hereafter"],
      [11, 13, "and theirs is a great punishment"],
    ]);
    const mercy = K.beam(s, 210, 56, 236, 40, 260, 0.3);
    const shell = pearlShell(s, 480, 170);
    const tags = D.g(s);
    K.tag(tags, 480, 120, L("محصنات", "chaste"), 12, "#e9e1ff");
    K.tag(tags, 418, 214, L("غافلات", "unaware"), 12, "#e9e1ff");
    K.tag(tags, 545, 214, L("مؤمنات", "believing"), 12, "#e9e1ff");
    const acc = K.darkBubble(s, 200, 110, 110, L("اتهام!", "Accusation!"));
    const arrow = D.arrow(s, 250, 140, 0, "#8f7bb8");
    const shd = D.shield(s, 410, 165, 0.8);
    const dark = D.glow(s, 90, 150, 110, "Dark", 0);
    const cursed = K.pill(s, 110, 200, L("مطرودون من رحمة الله", "driven from Allah's mercy"), { size: 12, color: "#ffb3a6", stroke: "#d65a5a", fill: "rgba(60,10,14,.8)" });
    const both = K.tag(s, 110, 226, L("في الدنيا والآخرة", "in this world & the next"), 11, "#ffb3a6");
    const pt = pit(s, 95, 250, 60);
    const ptTag = K.pill(s, 215, 252, L("عذاب عظيم", "a great punishment"), { size: 13, color: "#ffb3a6", stroke: "#d65a5a", fill: "rgba(60,10,14,.8)" });

    B(0);
    tl.from(mercy, { opacity: 0, duration: 0.5 }, "<")
      .from(shell, { opacity: 0, duration: 0.5 }, "<")
      .from(tags.children, { opacity: 0, stagger: 0.25, duration: 0.3 }, "<0.2")
      .from(acc, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, "<0.2")
      .fromTo(arrow, { opacity: 0, x: 0 }, { opacity: 1, x: 110, duration: 0.8, ease: "power1.in" }, ">")
      .from(shd, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, "-=0.25")
      .to(arrow, { y: 60, rotation: 70, opacity: 0, duration: 0.5, ease: "power1.in" });
    B(1);
    tl.to(acc, { x: -110, y: 30, duration: 1, ease: "power2.inOut" }, "<")
      .to(acc.inner.querySelector("rect"), { fill: "#120d1d", stroke: "#d65a5a", duration: 0.6 }, "<")
      .to(mercy, { opacity: 0.35, duration: 0.6 }, "<")
      .to(dark, { opacity: 0.9, duration: 0.8 }, "<0.3")
      .from(cursed, { opacity: 0, y: 6, duration: 0.4 }, ">-0.2")
      .from(both, { opacity: 0, duration: 0.3 }, "<0.2");
    B(2);
    tl.from(pt, { opacity: 0, scaleX: 0.2, transformOrigin: "50% 50%", duration: 0.5 }, "<")
      .from(ptTag, { opacity: 0, duration: 0.4 }, "<0.3")
      .to(acc, { y: 46, duration: 0.6, ease: "power2.in" }, "<");
  };

  // 24:24 — tongues, hands and feet bear witness
  A.limbsWitness = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 25, 110, 24); K.ground(s, "#121a3f", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 3, "On the Day when there will testify against them"],
      [4, 4, "their tongues"],
      [5, 5, "their hands"],
      [6, 6, "and their feet"],
      [7, 9, "to what they used to do"],
    ]);
    // the record of deeds
    const rec = D.place(s, 470, 150);
    D.el("rect", { x: -80, y: -62, width: 160, height: 124, rx: 4, fill: "#f4ecd8" }, rec);
    D.el("rect", { x: -88, y: -68, width: 10, height: 136, rx: 5, fill: C.sand2 }, rec);
    D.el("rect", { x: 78, y: -68, width: 10, height: 136, rx: 5, fill: C.sand2 }, rec);
    const lines = D.g(rec);
    for (let i = 0; i < 3; i++) D.el("line", { x1: -60, y1: -32 + i * 30, x2: 60, y2: -32 + i * 30, stroke: "#8a5a30", "stroke-width": 3, "stroke-linecap": "round" }, lines);
    const recTag = K.tag(s, 470, 232, L("صحيفة الأعمال", "the record of deeds"), 12, C.goldSoft);
    // the three witnesses
    const xs = [80, 175, 270];
    const icons = D.g(s);
    const tg = D.place(icons, xs[0], 150);
    D.el("path", { d: "M-26 -18 Q-26 -30 -14 -30 H14 Q26 -30 26 -18 V4 Q26 16 14 16 H-2 L-12 28 L-10 16 H-14 Q-26 16 -26 4 Z", fill: C.cream }, tg);
    D.el("path", { d: "M-14 -8 q4 -6 8 0 t8 0 t8 0", fill: "none", stroke: "#8a5a30", "stroke-width": 2.5 }, tg);
    const hd = D.handprint(icons, xs[1], 150, 1.1, C.cream);
    const ft = D.place(icons, xs[2], 150);
    D.footprint(ft, -9, 6, 1.1, -8, C.cream); D.footprint(ft, 11, -2, 1.1, 8, C.cream);
    const iTags = D.g(s);
    [L("ألسنتهم", "their tongues"), L("أيديهم", "their hands"), L("أرجلهم", "their feet")].forEach((t, i) => K.tag(iTags, xs[i], 206, t, 12, C.goldSoft));
    const halos = D.g(s);
    xs.forEach((x) => D.glow(halos, x, 150, 52, "Gold", 0));
    icons.parentNode.insertBefore(halos, icons);
    const links = D.g(s);
    xs.forEach((x, i) => D.el("path", { d: `M${x + 30} 150 Q${(x + 390) / 2} ${100 + i * 10} 390 ${118 + i * 30}`, fill: "none", stroke: C.gold, "stroke-width": 2, "stroke-dasharray": "5 5", opacity: 0.8 }, links));
    const all = K.tag(s, 470, 78, L("بما كانوا يعملون", "all they used to do"), 13, C.goldSoft);

    gsap.set(D.kids(icons), { opacity: 0.25 });
    B(0);
    tl.from(rec, { scaleX: 0, transformOrigin: "50% 50%", duration: 0.7 }, "<")
      .from(recTag, { opacity: 0, duration: 0.3 }, "<0.3")
      .from(D.kids(icons), { opacity: 0, stagger: 0.15, duration: 0.4 }, "<")
      .from(iTags.children, { opacity: 0, stagger: 0.15, duration: 0.3 }, "<");
    gsap.set(lines.children, { scaleX: 0, transformOrigin: "0% 50%" });
    [1, 2, 3].forEach((k) => {
      B(k);
      const i = k - 1;
      tl.to(D.kids(icons)[i], { opacity: 1, duration: 0.3 }, "<")
        .to(halos.children[i], { opacity: 0.8, duration: 0.3 }, "<")
        .to(D.kids(icons)[i], { scale: 1.2, transformOrigin: "50% 50%", duration: 0.25, yoyo: true, repeat: 1 }, "<");
      D.drawIn(tl, links.children[i], 0.6, "<0.2");
      tl.to(lines.children[i], { scaleX: 1, duration: 0.5 }, ">-0.1");
    });
    B(4);
    tl.to(rec, { scale: 1.06, transformOrigin: "50% 50%", duration: 0.4, yoyo: true, repeat: 1 }, "<")
      .from(all, { opacity: 0, duration: 0.4 }, "<0.2");
  };

  // 24:25 — the full and just recompense; Allah is the manifest Truth
  A.truthScale = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 25, 110, 25); K.ground(s, "#121a3f", 240);
    const B = K.beats(s, tl, ctx, [
      [1, 5, "That Day Allah will pay them their just due in full"],
      [6, 11, "and they will know that Allah is the manifest Truth"],
    ]);
    const bm = K.beam(s, 300, 56, 240, 30, 260, 0.3);
    const b = D.balance(s, 300, 240, 1);
    const blocks = [];
    [[b.left, -10, "#2a2140"], [b.left, 10, "#2a2140"], [b.right, -10, C.goldSoft], [b.right, 10, C.goldSoft]].forEach(([pan, x, fill]) => {
      const blk = D.place(pan, x, 42);
      D.el("rect", { x: -8, y: -8, width: 16, height: 14, rx: 2, fill, stroke: "#8a6326", "stroke-width": 1 }, blk);
      blocks.push(blk);
    });
    const due = K.tag(s, 300, 264, L("جزاؤهم كاملًا بالعدل", "their due in full, with justice"), 13, C.goldSoft);
    const truth = K.pill(s, 300, 88, L("الله هو الحق المبين", "Allah is the manifest Truth"), { size: 15, color: C.goldSoft });

    B(0);
    tl.from(b, { opacity: 0, y: 14, duration: 0.6 }, "<")
      .from(blocks, { y: -160, opacity: 0, stagger: 0.35, duration: 0.6, ease: "power2.in" }, ">")
      .fromTo(b.beam, { rotation: 0, svgOrigin: "0 0" }, { rotation: -10, duration: 0.4 }, "<0.3")
      .to(b.beam, { rotation: 8, duration: 0.5 }, ">0.2")
      .to(b.beam, { rotation: 0, duration: 0.9, ease: "elastic.out(1,0.5)" })
      .from(due, { opacity: 0, duration: 0.4 }, "<0.3");
    B(1);
    tl.from(bm, { opacity: 0, duration: 0.8 }, "<");
    K.pop(tl, truth, "<0.3");
  };

  // 24:26 — like with like; the good are declared innocent
  A.pairs = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 25, 110, 26); K.ground(s, "#141b40", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 4, "Evil women are for evil men, and evil men for evil women"],
      [5, 8, "Good women are for good men, and good men for good women"],
      [9, 12, "Those are declared innocent of what they say"],
      [13, 16, "For them is forgiveness and noble provision"],
    ]);
    const th = D.g(s);
    thorns(th, 50, 236, 1); thorns(th, 250, 236, 1);
    const thTag = K.tag(s, 150, 262, L("الخبيث للخبيث", "the evil for the evil"), 13, "#c9bde6");
    const fl = D.g(s);
    D.flower(fl, 350, 196, 0.9, "#f2a7c3"); D.flower(fl, 570, 196, 0.9, "#f6dfa4");
    const flTag = K.tag(s, 455, 262, L("الطيب للطيب", "the good for the good"), 13, C.goldSoft);
    const rums = D.g(s);
    [[150, 90], [110, 140], [190, 160]].forEach(([x, y]) => K.darkBubble(rums, x, y, 44, "…", { size: 13, h: 24 }));
    const shd = D.shield(s, 370, 172, 0.9);
    const dst = K.dust(s, 340, 150, "#8f86b0", 12);
    const inno = K.pill(s, 455, 104, L("مبرَّؤون مما يقولون", "declared innocent"), { size: 13, color: "#cff5ee", stroke: C.teal, fill: "rgba(10,40,38,.8)" });
    const gift = K.giftBox(s, 455, 236, 0.9);
    const gl = D.glow(s, 455, 190, 70, "Gold", 0);
    s.insertBefore(gl, top(gift, s));
    const rw = K.pill(s, 455, 104, L("مغفرة ورزق كريم", "forgiveness & noble provision"), { size: 13, color: C.goldSoft });

    B(0);
    tl.from(D.kids(th), { opacity: 0, scale: 0.4, transformOrigin: "50% 100%", stagger: 0.2, duration: 0.4 }, "<")
      .to(D.kids(th)[0], { x: 70, duration: 1, ease: "power2.inOut" }, ">0.1")
      .to(D.kids(th)[1], { x: -70, duration: 1, ease: "power2.inOut" }, "<")
      .from(thTag, { opacity: 0, duration: 0.3 }, ">-0.3");
    B(1);
    tl.from(D.kids(fl), { opacity: 0, scale: 0.4, transformOrigin: "50% 100%", stagger: 0.2, duration: 0.4 }, "<")
      .to(D.kids(fl)[0], { x: 75, duration: 1, ease: "power2.inOut" }, ">0.1")
      .to(D.kids(fl)[1], { x: -85, duration: 1, ease: "power2.inOut" }, "<")
      .from(flTag, { opacity: 0, duration: 0.3 }, ">-0.3");
    B(2);
    tl.from(D.kids(rums), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", stagger: 0.15, duration: 0.3 }, "<")
      .to(D.kids(rums), { x: (i) => [190, 220, 150][i], y: (i) => [60, 10, -10][i], duration: 0.8, stagger: 0.1, ease: "power1.in" }, ">")
      .from(shd, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)" }, "<0.4")
      .to(D.kids(rums), { opacity: 0, duration: 0.2 }, ">");
    dustOut(tl, dst, "<", 40);
    tl.from(inno, { opacity: 0, y: 6, duration: 0.4 }, "<0.2");
    B(3);
    tl.to([inno, shd], { opacity: 0, duration: 0.3 }, "<")
      .from(gift, { opacity: 0, y: -60, duration: 0.5, ease: "bounce.out" }, "<")
      .to(gift.lid, { y: -20, rotation: -20, svgOrigin: "-28 -34", opacity: 0, duration: 0.6 }, ">0.1")
      .to(gl, { opacity: 0.9, duration: 0.6 }, "<")
      .from(rw, { opacity: 0, y: 6, duration: 0.4 }, "<0.2");
  };
})();
