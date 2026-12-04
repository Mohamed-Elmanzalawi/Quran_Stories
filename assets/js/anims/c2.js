// Chapter 2 (ayat 11–26): the slander (al-Ifk), how believers should have met it,
// the warnings, the call to pardon, and the Day when every deed is witnessed.
// The people the story is about are never drawn: the innocent one is a necklace or a pearl
// in a soft light, and the slander is dark bubbles of words.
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
  const fade = (tl, els, pos, d = 0.5) => tl.from(els, { opacity: 0, duration: d }, pos);
  const out = (tl, els, pos, d = 0.35) => tl.to(els, { opacity: 0, duration: d }, pos);
  const redPill = (p, x, y, label, size = 13) =>
    K.pill(p, x, y, label, { size, color: "#ffb3a6", stroke: "#d65a5a", fill: "rgba(60,10,14,.8)" });

  // ---------- local helpers ----------
  const goodBubble = (p, x, y, w, label, size = 12) =>
    D.bubble(p, x, y, w, label, { fill: "#123d3a", stroke: C.teal, color: "#cff5ee", size, h: 30 });
  // a row of houses, returns the placed houses
  const town = (p, xs, y = 232, sc = 0.7) => xs.map((x) => D.house(p, x, y, sc));
  // a dark heavy weight labelled "sin"
  function weight(p, x, y, label) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("path", { d: "M-22 0 L-15 -26 H15 L22 0 Z", fill: "#3a2238", stroke: "#d65a5a", "stroke-width": 1.6, "stroke-linejoin": "round" }, G);
    D.el("path", { d: "M-6 -24 Q0 -32 6 -24", fill: "none", stroke: "#d65a5a", "stroke-width": 2 }, G);
    D.text(G, 0, -7, K.pickL(label), 12, "#ffb3a6");
    return grp;
  }
  // a pit of punishment (red glow in the ground)
  function pit(p, x, y, rx = 60) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.glow(G, 0, 0, rx * 1.2, "Red", 0.8);
    D.el("ellipse", { cx: 0, cy: 0, rx, ry: rx * 0.22, fill: "#1a0608", stroke: "#d65a5a", "stroke-width": 2 }, G);
    return grp;
  }
  // falling light (or rain) streaks over an area, hidden until animated
  function rain(p, x0, x1, y0, n = 16, color = C.goldSoft) {
    const grp = D.g(p);
    for (let i = 0; i < n; i++) {
      const x = x0 + ((x1 - x0) * ((i * 7) % n)) / n, y = y0 + (i % 3) * 14;
      D.el("line", { x1: x, y1: y, x2: x - 2, y2: y + 11, stroke: color, "stroke-width": 2, "stroke-linecap": "round", opacity: 0 }, grp);
    }
    return grp;
  }
  const rainFall = (tl, grp, pos, dist = 60, dur = 0.9, rep = 1) =>
    tl.fromTo(grp.children, { opacity: 0, y: 0 }, { keyframes: { opacity: [0, 0.95, 0.95, 0] }, y: dist, duration: dur, stagger: { each: 0.05, repeat: rep }, ease: "none", immediateRender: false }, pos);
  // a thorny bush
  function thorns(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-26 0 Q-20 -30 -4 -44 Q4 -30 0 0 Z M0 0 Q6 -36 22 -40 Q22 -16 24 0 Z", fill: "#7a5a3e", stroke: "#2b1a10", "stroke-width": 1.4 }, G);
    D.el("path", { d: "M-22 -14 l-8 -4 M-12 -32 l-8 -6 M-2 -40 l2 -10 M10 -26 l8 -6 M20 -36 l8 -2 M18 -12 l9 -2 M-8 -22 l-6 4", stroke: "#c9a27a", "stroke-width": 2.4, "stroke-linecap": "round" }, G);
    return grp;
  }
  // the necklace in a soft light (the symbol of the innocent one in the Ifk story)
  function necklaceGlow(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    const halo = D.glow(G, 0, 10, 66, "Gold", 0.35);
    D.necklace(G, 0, 0, 1);
    grp.halo = halo;
    return grp;
  }
  // an open shell with a pearl (the chaste, innocent one)
  function pearlShell(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-44 16 Q0 -30 44 16 Q0 30 -44 16 Z", fill: "#cdb9e6", stroke: D.OUT, "stroke-width": 1.4, opacity: 0.95 }, G);
    D.el("path", { d: "M-30 18 Q0 -8 30 18", fill: "none", stroke: "#a993c9", "stroke-width": 1.5 }, G);
    grp.pearl = D.pearl(G, 0, 0, 12);
    return grp;
  }
  // a witness who is needed but never comes: a faint, see-through figure with a "?" (as in 24:4)
  function witnessFigure(p, x, y, n) {
    const grp = D.place(p, x, y);
    const fig = D.person(grp, 0, 0, 0.62, { kind: "man", color: "#9aa3c7", cap: "#d5d9ec", skin: "#b9a48f" });
    fig.setAttribute("opacity", 0.6);
    D.text(grp, 0, -64, "?", 20, C.goldSoft);
    D.text(grp, 0, 16, K.isAr() ? `شاهد ${K.digits(n)}` : `witness ${n}`, 12, "#e0d3b0");
    grp.body = fig.body; grp.sc = 0.62;
    return grp;
  }
  // a small card for one of the witnesses of the Day (an icon, never a body)
  function card(p, x, y) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("rect", { x: -34, y: -38, width: 68, height: 76, rx: 10, fill: "#1d2552", stroke: C.goldSoft, "stroke-width": 1.6 }, G);
    return grp;
  }
  // a mountain (something tremendous)
  function mountain(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-74 0 L-16 -112 L-2 -98 L12 -118 L74 0 Z", fill: "#7d6f9a", stroke: D.OUT, "stroke-width": 1.6, "stroke-linejoin": "round" }, G);
    D.el("path", { d: "M12 -118 L74 0 H30 Z", fill: "#64587e" }, G);
    D.el("path", { d: "M-16 -112 L-2 -98 L12 -118 L22 -92 L8 -96 L-4 -86 L-24 -96 Z", fill: "#e9e1ff", opacity: 0.85 }, G);
    return grp;
  }

  // 24:11 — the slander turns out to be good for the believers
  A.ifk = (s, tl, o, ctx) => {
    const bd = K.backdrop(s, "night", { y: 232, seed: 11 });
    const stars = bd.sky.nextSibling;
    const dawn = D.sky(s, "Dawn"); dawn.setAttribute("opacity", 0);
    s.insertBefore(dawn, stars);
    const B = K.beats(s, tl, ctx, [
      [1, 6, "Those who brought the slander are a group among you"],
      [7, 10, "Do not think it bad for you"],
      [11, 14, "rather, it is good for you"],
      [15, 21, "Each of them gets what he earned of sin"],
      [22, 28, "and the one who led it: a great punishment"],
    ]);
    // the slander: one big bubble, and a group of small "lie" bubbles under it
    const big = K.darkBubble(s, 170, 94, 112, L("الإفك", "The slander"), { size: 15, h: 36 });
    const sx = [108, 170, 232];
    const smalls = sx.map((x) => K.darkBubble(s, x, 172, 56, L("كذب", "lie"), { size: 12, h: 26 }));
    const grpTag = K.tag(s, 170, 214, L("عصبة منكم", "a group among you"), 12, "#cdbf9c");
    const ws = sx.map((x) => weight(s, x, 158, L("إثم", "sin")));
    // the innocent one: a necklace in a soft light
    const neck = necklaceGlow(s, 430, 148, 1.05);
    const nTag = K.tag(s, 430, 196, L("البراءة", "innocence"), 12, "#e9e1ff");
    const smoke = D.smoke(s, 426, 150, 1.35, "#4d4768");
    const badQ = K.tag(s, 420, 100, L("شرٌّ لكم؟", "bad for you?"), 15, "#c9bde6");
    const no = K.mark(s, 500, 96, false, 0.8);
    const good = K.tag(s, 430, 222, L("بل هو خيرٌ لكم", "rather, it is good for you"), 14, C.goldSoft);
    const ok = K.mark(s, 506, 148, true, 0.8);
    const pt = pit(s, 310, 246, 46);
    const ptTag = K.tag(s, 310, 274, L("عذاب عظيم", "a great punishment"), 13, "#ffb3a6");
    K.alive(s, smoke);

    B(0);
    K.act(tl, big, "popIn", "<", { fy: 1 });
    smalls.forEach((b, i) => K.act(tl, b, "popIn", i ? "<0.2" : ">-0.1", { fy: 1 }));
    fade(tl, grpTag, ">-0.1", 0.4);
    fade(tl, [neck, nTag], "<", 0.6);
    B(1);
    tl.from(smoke, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.9 }, "<")
      .to(neck.halo, { opacity: 0.05, duration: 0.6 }, "<")
      .from(badQ, { opacity: 0, y: 6, duration: 0.4 }, "<0.4");
    K.act(tl, no, "popIn", ">", { fy: 0.5 });
    B(2);
    tl.to(dawn, { opacity: 1, duration: 1.4 }, "<")
      .to(stars, { opacity: 0.25, duration: 1.4 }, "<")
      .to(smoke, { opacity: 0, y: -50, scale: 1.4, duration: 1.2 }, "<0.2")
      .to([badQ, no], { opacity: 0, duration: 0.3 }, "<")
      .to(neck.halo, { opacity: 0.95, duration: 0.8 }, "<0.5")
      .to(neck, { scale: 1.1, transformOrigin: "50% 50%", duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut" }, "<")
      .from(good, { opacity: 0, duration: 0.4 }, "<");
    K.sparkle(s, tl, 430, 150, "<0.2", { color: "#fff6d6" });
    K.act(tl, ok, "popIn", "<0.2", { fy: 0.5 });
    B(3);
    out(tl, grpTag, "<");
    // each liar carries his own sin: a weight drops on every small bubble, which sinks under it
    ws.forEach((w, i) => {
      K.act(tl, w, "dropIn", i ? ">-0.25" : "<0.1", { h: 70 });
      tl.to([w, smalls[i]], { y: "+=14", duration: 0.25, ease: "power2.out" }, ">-0.35");
    });
    B(4);
    tl.from(pt, { opacity: 0, scaleX: 0.2, transformOrigin: "50% 50%", duration: 0.5 }, "<")
      .from(ptTag, { opacity: 0, duration: 0.4 }, "<0.3");
    // the one who led it: the big bubble swells, then falls into the pit
    K.act(tl, big, "puffUp", ">-0.1", { to: 1.15 });
    tl.to(big.inner.querySelector("rect"), { fill: "#120d1d", stroke: "#d65a5a", duration: 0.4 }, "<");
    K.act(tl, big, "glide", ">", { path: "M0,0 Q110,-20 140,150", dur: 1, ease: "power2.in", dx: 140, dy: 150 });
    tl.to(big, { scale: 0.3, opacity: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "power2.in" }, ">-0.35");
    K.puff(s, tl, 310, 244, ">-0.1", { color: "#d65a5a" });
  };

  // 24:12 — the believing men and women should have thought well of one another
  A.goodThoughts = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 12 });
    const B = K.beats(s, tl, ctx, [
      [1, 3, "Why, when you heard it,"],
      [4, 8, "did the believers not think good of one another"],
      [9, 12, "and say: “This is an obvious lie”?"],
    ]);
    // a calm row of believing men and women (people in general, no one in particular)
    const looks = [["man", "#d9ccae", "#f4ecd8"], ["woman", "#4f6f9a"], ["man", "#b8d0c8", "#e7efe9"], ["woman", "#7a5a8e"], ["man", "#e0c38c", "#fff3d6"], ["woman", "#4e8a80"]];
    const xs = looks.map((_, i) => 278 + i * 46);
    const row = looks.map(([kind, color, cap], i) => D.person(s, xs[i], 230, 0.62, { kind, color, cap }));
    const rowTag = K.tag(s, 393, 250, L("المؤمنون والمؤمنات", "the believing men and women"), 12, C.goldSoft);
    const hearts = xs.map((x) => D.heart(s, x, 158, 0.5, C.rose));
    const goodP = K.pill(s, 393, 116, L("ظنّوا بأنفسهم خيرًا", "they thought good of one another"), { size: 13, color: "#cff5ee", stroke: C.teal, fill: "rgba(10,40,38,.85)" });
    const say = goodBubble(s, 393, 116, 150, L("هذا إفكٌ مبين", "“This is an obvious lie!”"), 13);
    // the slander that reaches them
    const rum = K.darkBubble(s, 110, 96, 112, L("الإفك", "The slander"), { size: 15, h: 36 });
    const st = K.stamp(s, 170, 138, L("إفك مبين", "OBVIOUS LIE"), C.red, -10, 15);
    const dst = K.dust(s, 170, 138, "#8f86b0", 14);
    K.alive(s, row);

    B(0);
    tl.from(row, { opacity: 0, duration: 0.5, stagger: 0.1 }, "<")
      .from(rowTag, { opacity: 0, duration: 0.4 }, ">-0.2");
    K.act(tl, rum, "popIn", "<", { fy: 1 });
    // the talk arrives and reaches their ears
    K.act(tl, rum, "glide", ">", { path: "M0,0 Q40,-20 60,42", dur: 1, dx: 60, dy: 42 });
    K.speedLines(s, tl, 150, 138, ">-0.4", { dir: 1 });
    B(1);
    // instead of suspicion, good thoughts light up over every one of them
    hearts.forEach((h, i) => K.act(tl, h, "popIn", i ? "<0.15" : "<0.1", { fy: 0.5 }));
    tl.from(goodP, { opacity: 0, y: 8, duration: 0.45 }, ">-0.1");
    tl.to(hearts, { scale: 1.15, transformOrigin: "50% 50%", duration: 0.25, yoyo: true, repeat: 1, stagger: 0.08 }, ">");
    B(2);
    out(tl, goodP, "<", 0.25);
    K.act(tl, say, "popIn", "<0.15", { fy: 1 });
    K.act(tl, row[0], "point", "<0.2", { side: -1, deg: 70 });
    K.act(tl, row[1], "point", "<0.1", { side: -1, deg: 60 });
    K.stampIn(tl, st, ">0.3");
    K.shake(tl, s, ">-0.1", { amp: 3 });
    tl.to([rum, st], { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.4 }, ">0.5");
    dustOut(tl, dst, "<", 46);
    K.lesson(s, tl, L("أحسِنوا الظنّ بإخوانكم", "Think well of one another"), ">0.1");
  };

  // 24:13 — no four witnesses: in Allah's sight they are the liars
  A.noWitnesses = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 13 });
    const B = K.beats(s, tl, ctx, [
      [1, 5, "Why did they not bring four witnesses for it?"],
      [6, 9, "Since they did not bring the witnesses,"],
      [10, 14, "they, in the sight of Allah, are the liars"],
    ]);
    const lightB = K.beam(s, 136, 60, 232, 24, 170, 0.32);
    const acc = K.darkBubble(s, 136, 104, 110, L("اتهام!", "Accusation!"));
    const wx = [210, 266, 322, 378];
    const slots = wx.map((x, i) => witnessFigure(s, x, 222, i + 1));
    const xs = wx.map((x) => K.mark(s, x, 186, false, 0.6));
    const shell = pearlShell(s, 466, 196, 0.9);
    const inno = K.tag(s, 466, 236, L("بريئة", "innocent"), 13, "#e9e1ff");
    const okm = K.mark(s, 512, 160, true, 0.8);
    const st = K.stamp(s, 136, 160, L("الكاذبون", "LIARS"), C.red, -8, 17);
    const inSight = K.tag(s, 136, 80, L("عند الله", "in Allah's sight"), 13, C.goldSoft);

    B(0);
    K.act(tl, acc, "popIn", "<", { fy: 1 });
    fade(tl, shell, "<");
    tl.from(slots, { opacity: 0, duration: 0.5, stagger: 0.25 }, "<0.4");
    B(1);
    K.camera(tl, s, { x: 294, y: 180, zoom: 1.5 }, "<", 0.8);
    xs.forEach((x, i) => K.act(tl, x, "dropIn", i ? ">0.1" : ">0.1", { h: 40 }));
    K.camera(tl, s, { zoom: 1 }, ">0.2", 0.7);
    B(2);
    tl.from(lightB, { opacity: 0, duration: 0.6 }, "<")
      .from(inSight, { opacity: 0, duration: 0.4 }, "<0.2")
      .to(acc.inner.querySelector("rect"), { fill: "#120d1d", stroke: "#d65a5a", duration: 0.5 }, "<");
    K.stampIn(tl, st, ">0.1");
    K.shake(tl, s, ">-0.1", { amp: 4 });
    tl.to(shell.pearl, { scale: 1.2, transformOrigin: "50% 50%", duration: 0.35, yoyo: true, repeat: 1 }, ">0.1")
      .from(inno, { opacity: 0, duration: 0.4 }, "<");
    K.act(tl, okm, "popIn", "<0.1", { fy: 0.5 });
    K.sparkle(s, tl, 466, 190, "<", { color: "#e9e1ff" });
    K.lesson(s, tl, L("الاتهام بلا شهود كذبٌ عند الله", "An accusation without witnesses is a lie with Allah"), ">0.1");
  };

  // 24:14 — Allah's favor and mercy held the punishment back
  A.heldBack = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 14 });
    const B = K.beats(s, tl, ctx, [
      [1, 8, "Were it not for Allah's favor and mercy on you, in this world and the next,"],
      [9, 13, "you would have been touched, for what you spread,"],
      [14, 15, "by a great punishment"],
    ]);
    const hx = [205, 300, 395];
    const hs = town(s, hx, 232, 0.7);
    const dome = D.el("path", { d: "M100 232 Q300 40 500 232", fill: "rgba(95,198,184,.08)", stroke: C.teal, "stroke-width": 3 }, s);
    const domeTag = [K.tag(s, 300, 160, L("فضل الله ورحمته", "Allah's favor and mercy"), 13, "#bff5ec"),
      K.tag(s, 300, 177, L("في الدنيا والآخرة", "in this world and the next"), 12, "#bff5ec")];
    const rums = [[250, 180], [350, 180]].map(([x, y]) => K.darkBubble(s, x, y, 58, L("إفك", "lies"), { size: 12, h: 26 }));
    const clouds = [D.cloud(s, 190, 92, 0.72, "#6a6f92"), D.cloud(s, 410, 92, 0.72, "#6a6f92")];
    const pun = redPill(s, 300, 92, L("عذاب عظيم", "a great punishment"), 13);
    const bolts = D.g(s);
    [[186, 108, 150], [414, 108, 150]].forEach(([x, y0, y1]) =>
      D.el("path", { d: `M${x} ${y0} l-8 ${(y1 - y0) * 0.45} h12 l-8 ${(y1 - y0) * 0.55}`, fill: "none", stroke: "#ffe9a8", "stroke-width": 3.5, "stroke-linejoin": "round", opacity: 0 }, bolts));
    K.alive(s, clouds);

    B(0);
    tl.from(hs, { opacity: 0, duration: 0.4, stagger: 0.12 }, "<")
      .to(hs.map((h) => h.win), { opacity: 1, duration: 0.3, stagger: 0.12 }, ">-0.2");
    D.drawIn(tl, dome, 1.2, "<0.2");
    tl.from(dome, { fillOpacity: 0, duration: 0.8 }, ">-0.4")
      .from(domeTag, { opacity: 0, duration: 0.4 }, "<");
    B(1);
    // the talk they spread rises from the homes, and dark clouds gather above
    out(tl, domeTag, "<", 0.3);
    rums.forEach((r, i) => K.act(tl, r, "popIn", i ? "<0.2" : "<", { fy: 1 }));
    tl.to(rums, { y: -12, duration: 0.8, ease: "sine.inOut" }, ">")
      .from(clouds, { opacity: 0, y: -30, stagger: 0.2, duration: 0.8 }, "<");
    B(2);
    tl.from(pun, { opacity: 0, duration: 0.3 }, "<");
    tl.to(bolts.children, { opacity: 1, duration: 0.08, stagger: 0.3, yoyo: true, repeat: 3 }, "<0.2");
    K.flash(s, tl, "<", { max: 0.35, dur: 0.5 });
    // the dome of mercy takes the blows and holds
    tl.to(dome, { attr: { "stroke-width": 7 }, stroke: "#bff5ec", duration: 0.15, yoyo: true, repeat: 3 }, "<");
    tl.to(clouds, { opacity: 0, y: -30, duration: 1 }, ">0.2")
      .to([pun].concat(rums), { opacity: 0, duration: 0.6 }, "<");
    K.lesson(s, tl, L("رحمة الله حجبت عنهم العذاب", "Allah's mercy held the punishment back"), ">");
  };

  // 24:15 — passing the rumor tongue to tongue: small to you, tremendous with Allah
  A.rumor = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 15 });
    const B = K.beats(s, tl, ctx, [
      [1, 3, "When you passed it on with your tongues"],
      [4, 10, "and said with your mouths what you had no knowledge of"],
      [11, 12, "and thought it was a small matter"],
      [13, 16, "while with Allah it is tremendous"],
    ]);
    const hxs = [105, 195, 285];
    const hs = town(s, hxs, 232, 0.62);
    const arcs = D.g(s);
    D.el("path", { d: "M105 168 Q150 112 195 168", fill: "none", stroke: "#8f7bb8", "stroke-width": 2, "stroke-dasharray": "4 5" }, arcs);
    D.el("path", { d: "M195 168 Q240 112 285 168", fill: "none", stroke: "#8f7bb8", "stroke-width": 2, "stroke-dasharray": "4 5" }, arcs);
    const r1 = K.darkBubble(s, 105, 160, 72, L("قالوا…", "they say…"), { size: 12, h: 26 });
    const qs = hxs.map((x) => K.darkBubble(s, x, 160, 42, L("؟", "?"), { size: 17, h: 28 }));
    const noK = K.tag(s, 195, 116, L("ما ليس لكم به علم", "what you have no knowledge of"), 13, "#c9bde6");
    const pebble = D.place(s, 432, 226);
    D.el("ellipse", { rx: 13, ry: 8, fill: "#d8cfbf", stroke: D.OUT, "stroke-width": 1.4 }, pebble);
    const pebTag = K.tag(s, 432, 202, L("هيّنًا في أعينكم", "small in your eyes"), 12, "#cdbf9c");
    const mt = mountain(s, 432, 232, 1);
    const mtTag = K.tag(s, 432, 252, L("عظيمٌ عند الله", "tremendous with Allah"), 13, "#ffb3a6");

    B(0);
    tl.from(hs, { opacity: 0, duration: 0.4, stagger: 0.12 }, "<");
    K.act(tl, r1, "popIn", ">-0.1", { fy: 1 });
    // the talk hops from tongue to tongue, house to house
    D.drawIn(tl, arcs.children[0], 0.5, ">");
    K.act(tl, r1, "glide", "<", { path: "M0,0 Q45,-56 90,0", dur: 0.6, dx: 90 });
    D.drawIn(tl, arcs.children[1], 0.5, ">");
    K.act(tl, r1, "glide", "<", { path: "M90,0 Q135,-56 180,0", dur: 0.6, dx: 90 });
    B(1);
    out(tl, r1, "<", 0.3);
    qs.forEach((q, i) => K.act(tl, q, "popIn", i ? "<0.18" : "<0.1", { fy: 1 }));
    fade(tl, noK, ">-0.1", 0.4);
    B(2);
    tl.from(pebble, { opacity: 0, scale: 0.2, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(3)" }, "<")
      .from(pebTag, { opacity: 0, duration: 0.4 }, "<0.2");
    B(3);
    out(tl, pebTag, "<", 0.3);
    // the "small" pebble is a mountain with Allah
    tl.from(mt, { scale: 0.06, transformOrigin: "50% 100%", opacity: 0, duration: 1.3, ease: "back.out(1.4)" }, "<")
      .to(pebble, { opacity: 0, duration: 0.2 }, "<");
    K.shake(tl, s, "<1", { amp: 4 });
    tl.from(mtTag, { opacity: 0, duration: 0.4 }, "<");
    K.lesson(s, tl, L("الكلام في أعراض الناس ليس هيّنًا", "Talk about people's honour is never small"), ">0.1");
  };

  // 24:16 — what they should have said: a wall against the slander
  A.stopRumor = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 16 });
    const B = K.beats(s, tl, ctx, [
      [1, 3, "Why, when you heard it,"],
      [4, 10, "did you not say: “It is not for us to speak of this”"],
      [11, 14, "“Glory be to You! This is a great slander”?"],
    ]);
    const h = D.house(s, 440, 232, 1);
    const rum = K.darkBubble(s, 110, 100, 112, L("الإفك", "The slander"), { size: 15, h: 36 });
    const wall = K.barrier(s, 302, 232, 132);
    const say1 = goodBubble(s, 430, 122, 150, L("ما يكون لنا أن نتكلم بهذا", "“Not for us to speak of this”"), 12);
    const say2 = goodBubble(s, 440, 122, 130, L("سبحانك!", "“Glory be to You!”"), 14);
    const st = K.stamp(s, 200, 168, L("بهتان عظيم", "GREAT SLANDER"), C.red, -8, 15);
    const dst = K.dust(s, 250, 136, "#8f86b0", 14);

    B(0);
    tl.from(h, { opacity: 0, duration: 0.5 }, "<");
    K.act(tl, rum, "popIn", "<0.2", { fy: 1 });
    // the talk comes towards the house
    K.act(tl, rum, "glide", ">", { path: "M0,0 Q50,-24 100,36", dur: 1.1, dx: 100, dy: 36 });
    B(1);
    tl.to(h.win, { opacity: 1, duration: 0.4 }, "<");
    K.act(tl, say1, "popIn", "<0.2", { fy: 1 });
    // their words become a wall that the slander cannot pass
    tl.from(wall, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.6, ease: "back.out(1.6)" }, ">0.1");
    B(2);
    out(tl, say1, "<", 0.25);
    K.act(tl, say2, "popIn", "<0.2", { fy: 1 });
    tl.to(rum, { x: "+=20", duration: 0.35, ease: "power2.in" }, ">0.1");
    K.act(tl, wall, "wobble", ">", { deg: 5 });
    tl.to(rum, { opacity: 0, scale: 0.5, transformOrigin: "50% 50%", duration: 0.35 }, "<");
    dustOut(tl, dst, "<", 46);
    K.stampIn(tl, st, ">-0.4");
    K.lesson(s, tl, L("إذا سمعت سوءًا فلا تنقله", "When you hear something bad, do not pass it on"), ">0.2");
  };

  // 24:17 — Allah warns: never return to the like of it
  A.neverAgain = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 17 });
    const B = K.beats(s, tl, ctx, [
      [1, 2, "Allah admonishes you"],
      [3, 6, "never to return to the like of it, ever"],
      [7, 9, "if you are believers"],
    ]);
    const bm = K.beam(s, 300, 60, 210, 18, 150, 0.3);
    const bk = D.book(s, 300, 176, 0.8);
    const bkTag = K.tag(s, 300, 196, L("موعظة من الله", "an admonition from Allah"), 13, C.goldSoft);
    // the way back to the sin, and the believer's lantern
    const arch = K.litArch(s, 472, 232, 56, 96, 0.95);
    const old = K.darkBubble(s, 132, 178, 96, L("مثله", "the like of it"), { size: 13, h: 30 });
    const lan = D.lantern(s, 330, 196, 0.72);
    const back = D.el("path", { d: "M312 222 Q232 254 146 218", fill: "none", stroke: "#8f7bb8", "stroke-width": 2.5, "stroke-dasharray": "6 6" }, s);
    const wall = K.barrier(s, 222, 232, 100);
    const no = K.mark(s, 222, 116, false, 1);
    const ever = K.tag(s, 222, 94, L("أبدًا", "ever"), 15, "#ff9b8f");
    const hrt = D.heart(s, 330, 134, 0.6, C.rose);
    const faith = K.tag(s, 330, 110, L("الإيمان", "faith"), 14, "#f7cdd8");
    K.alive(s, lan);

    B(0);
    tl.from(bm, { opacity: 0, duration: 0.6 }, "<")
      .from(bk, { opacity: 0, y: -20, duration: 0.6 }, "<0.2")
      .from(D.kids(bk.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.06, duration: 0.25 }, ">-0.2")
      .from(bkTag, { opacity: 0, duration: 0.4 }, "<");
    B(1);
    tl.to([bm, bkTag], { opacity: 0, duration: 0.4 }, "<")
      .to(bk, { x: 160, y: -84, scale: 0.42, transformOrigin: "50% 50%", duration: 0.8 }, "<");
    fade(tl, [old, lan], "<0.3");
    D.drawIn(tl, back, 0.8, ">");
    // the way back is shut by a wall, forever
    tl.from(wall, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out(1.6)" }, ">-0.2");
    K.act(tl, no, "popIn", ">", { fy: 0.5 });
    K.shake(tl, s, "<", { amp: 3 });
    tl.from(ever, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(3)" }, "<0.2");
    B(2);
    tl.to([back, old], { opacity: 0.35, duration: 0.4 }, "<");
    fade(tl, arch, "<");
    K.act(tl, hrt, "popIn", "<0.2", { fy: 0.5 });
    fade(tl, faith, "<0.2", 0.3);
    // faith carries the lantern on, towards the lit door
    tl.to(lan, { x: 142, duration: 1.4, ease: "power1.inOut" }, ">0.2");
    K.sparkle(s, tl, 472, 170, ">-0.2");
  };

  // 24:18 — Allah makes the rulings clear
  A.rulingsClear = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 214, seed: 18 });
    const B = K.beats(s, tl, ctx, [
      [1, 4, "Allah makes the verses clear to you"],
      [5, 7, "and Allah is All-Knowing, All-Wise"],
    ]);
    const road = D.el("path", { d: "M282 214 H318 L410 300 H190 Z", fill: "#2a3260", stroke: "rgba(255,226,170,.2)", "stroke-width": 1.5 }, s);
    const roadLit = D.el("path", { d: "M282 214 H318 L410 300 H190 Z", fill: "#f6dfa4", opacity: 0 }, s);
    const lamps = [[248, 230, 0.32], [352, 230, 0.32], [218, 266, 0.45], [382, 266, 0.45]].map(([x, y, sc]) => D.lantern(s, x, y, sc));
    const bm = K.beam(s, 300, 60, 176, 18, 150, 0.28);
    const bk = D.book(s, 300, 164, 0.75);
    const fog = [[150, 150], [300, 196], [450, 150], [220, 236], [380, 236], [110, 214], [490, 214]].map(([x, y], i) => D.cloud(s, x, y, 0.9 + (i % 2) * 0.25, "#5b6080", 0.92));
    const clearTag = K.tag(s, 300, 202, L("طريق واضح", "a clear way"), 13, C.goldSoft);
    const p1 = K.pill(s, 150, 132, L("عليم", "All-Knowing"), { size: 16, color: C.goldSoft });
    const p2 = K.pill(s, 450, 132, L("حكيم", "All-Wise"), { size: 16, color: C.goldSoft });
    K.alive(s, lamps);

    B(0);
    tl.from(fog, { opacity: 0, duration: 0.4 }, "<")
      .from([bm, bk], { opacity: 0, duration: 0.6 }, "<0.2")
      .from(D.kids(bk.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.12, duration: 0.3 }, ">")
      // as the lines of the Book light up, the fog clears and the way is lit
      .to(fog, { opacity: 0, x: (i) => (i % 2 ? 60 : -60), stagger: 0.1, duration: 1 }, "<0.2")
      .to(roadLit, { opacity: 0.25, duration: 0.8 }, ">-0.4")
      .from(lamps, { opacity: 0, stagger: 0.15, duration: 0.4 }, "<")
      .from(clearTag, { opacity: 0, duration: 0.4 }, ">-0.2");
    B(1);
    K.act(tl, p1, "popIn", "<", { fy: 0.5 });
    K.act(tl, p2, "popIn", "<0.3", { fy: 0.5 });
  };

  // 24:19 — those who love to spread indecency among believers
  A.spread = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 19 });
    const B = K.beats(s, tl, ctx, [
      [1, 9, "Those who love that indecency spread among the believers"],
      [10, 12, "will have a painful punishment"],
      [13, 15, "in this world and the Hereafter"],
      [16, 20, "Allah knows, and you do not know"],
    ]);
    const hx = [372, 440, 506];
    const hs = town(s, hx, 232, 0.62);
    const blTag = K.tag(s, 440, 252, L("المؤمنون", "the believers"), 12, C.goldSoft);
    const ink = D.place(s, 152, 170);
    D.el("path", { d: "M-34 -6 Q-30 -34 -4 -30 Q20 -44 32 -20 Q50 -4 30 16 Q10 34 -14 22 Q-44 24 -34 -6 Z", fill: "#1f1630", stroke: "#b49ae6", "stroke-width": 3 }, ink);
    const inkTag = K.tag(s, 152, 222, L("إشاعة الفاحشة", "spreading indecency"), 12, "#c9bde6");
    const tend = D.g(s);
    ["M188 168 Q260 146 342 192", "M182 186 Q260 214 342 212", "M174 152 Q250 110 334 168"].forEach((d) =>
      D.el("path", { d, fill: "none", stroke: "#8a6fc0", "stroke-width": 7, "stroke-linecap": "round", opacity: 0.9 }, tend));
    const red = D.glow(s, 152, 170, 76, "Red", 0);
    s.insertBefore(red, top(ink, s));
    const pun = redPill(s, 152, 102, L("عذاب أليم", "a painful punishment"), 13);
    const w1 = redPill(s, 280, 138, L("في الدنيا", "in this world"), 12);
    const w2 = redPill(s, 280, 174, L("وفي الآخرة", "and the Hereafter"), 12);
    const veil = D.el("rect", { x: -20, y: 66, width: 640, height: 260, fill: "#05040c", opacity: 0 }, s);
    const youQ = K.tag(s, 250, 240, L("وأنتم لا تعلمون", "and you do not know"), 14, "#c9bde6");
    const bm = K.beam(s, 300, 60, 300, 80, 560, 0.3);
    const knows = K.pill(s, 300, 92, L("والله يعلم", "Allah knows"), { size: 15, color: C.goldSoft });

    B(0);
    tl.from(hs, { opacity: 0, duration: 0.4, stagger: 0.12 }, "<")
      .to(hs.map((h) => h.win), { opacity: 1, duration: 0.3 }, "<")
      .from(blTag, { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, ink, "popIn", "<0.3", { fy: 0.5 });
    tl.from(inkTag, { opacity: 0, duration: 0.3 }, "<0.2");
    // the stain stretches out towards the homes of the believers
    tend.querySelectorAll("path").forEach((p, i) => D.drawIn(tl, p, 1.3, i ? "<0.15" : ">"));
    B(1);
    tl.to(tend.children, { opacity: 0, duration: 0.6 }, "<")
      .to(red, { opacity: 0.9, duration: 0.6 }, "<");
    K.act(tl, pun, "popIn", "<0.2", { fy: 0.5 });
    B(2);
    tl.from(w1, { opacity: 0, x: -12, duration: 0.4 }, "<")
      .from(w2, { opacity: 0, x: -12, duration: 0.4 }, "<0.4");
    B(3);
    tl.to(veil, { opacity: 0.78, duration: 0.6 }, "<")
      .from(youQ, { opacity: 0, duration: 0.4 }, "<0.3")
      .from(bm, { opacity: 0, duration: 0.8 }, ">0.3")
      .to(veil, { opacity: 0.3, duration: 0.8 }, "<")
      .from(knows, { opacity: 0, y: -6, duration: 0.5 }, "<0.2");
  };

  // 24:20 — without Allah's favor and mercy… (the dark clouds turn to gentle light)
  A.mercyTransform = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 20 });
    const B = K.beats(s, tl, ctx, [
      [1, 5, "Were it not for Allah's favor upon you and His mercy…"],
      [6, 9, "and that Allah is Kind and Merciful"],
    ]);
    const hs = town(s, [110, 235, 365, 490], 232, 0.68);
    const cl = [D.cloud(s, 200, 104, 0.95, "#5a5580"), D.cloud(s, 400, 104, 0.95, "#5a5580")];
    const rn = rain(s, 150, 450, 136, 22);
    const fl = [172, 300, 428].map((x, i) => D.flower(s, x, 204, 0.7, i % 2 ? "#f6dfa4" : "#f2a7c3"));
    const fav = K.tag(s, 300, 158, L("فضل الله ورحمته", "Allah's favor and mercy"), 13, C.goldSoft);
    const tg = K.pill(s, 300, 158, L("رؤوفٌ رحيم", "Kind · Merciful"), { size: 15, color: C.goldSoft });
    K.alive(s, cl);

    B(0);
    tl.from(hs, { opacity: 0, duration: 0.4, stagger: 0.12 }, "<");
    tl.from(cl, { opacity: 0, y: -20, duration: 0.7 }, "<0.2");
    cl.forEach((c, i) => K.act(tl, c, "wobble", i ? "<0.1" : ">", { deg: 3, dur: 0.6 }));
    // by His favor, the dark clouds turn golden and rain down light
    tl.to(cl.map((c) => c.puffs), { fill: "#f6dfa4", duration: 1 }, ">0.2")
      .from(fav, { opacity: 0, duration: 0.4 }, "<0.4");
    rainFall(tl, rn, "<0.3", 70, 1);
    B(1);
    tl.to(fav, { opacity: 0, duration: 0.3 }, "<")
      .to(hs.map((h) => h.win), { opacity: 1, stagger: 0.15, duration: 0.4 }, "<")
      .from(fl, { opacity: 0, scale: 0, transformOrigin: "50% 0%", stagger: 0.15, duration: 0.5, ease: "back.out(2)" }, "<0.2");
    K.act(tl, tg, "popIn", ">-0.2", { fy: 0.5 });
    K.lesson(s, tl, L("لولا رحمة الله لهلكنا", "Without Allah's mercy we would be lost"), ">0.2");
  };

  // 24:21 — do not follow Satan's footsteps; only Allah purifies
  A.footsteps = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 240, seed: 21 });
    const B = K.beats(s, tl, ctx, [
      [1, 7, "O believers, do not follow Satan's footsteps"],
      [8, 15, "Whoever follows them: he commands indecency and wrong"],
      [16, 26, "Were it not for Allah's favor and mercy, none of you would ever be pure"],
      [27, 31, "but Allah purifies whom He wills"],
      [32, 34, "and Allah is All-Hearing, All-Knowing"],
    ]);
    // steps going down, one by one, towards a pit of thorns
    const steps = D.g(s), prints = D.g(s);
    for (let i = 0; i < 6; i++) {
      const x = 70 + i * 48, y = 150 + i * 14;
      D.el("rect", { x, y, width: 48, height: 300 - y, fill: i % 2 ? "#3a4377" : "#434d86", stroke: "#8f97c6", "stroke-width": 1.5 }, steps);
      D.footprint(prints, x + 15, y - 8, 0.85, 90, "#c3c9e6");
      D.footprint(prints, x + 36, y - 4, 0.85, 90, "#c3c9e6");
    }
    const stTag = K.tag(s, 232, 128, L("خطوات الشيطان", "Satan's footsteps"), 13, "#c9bde6");
    const no = K.mark(s, 232, 100, false, 0.85);
    const pt = pit(s, 448, 252, 52);
    const th = [thorns(s, 412, 252, 0.75), thorns(s, 486, 252, 0.75)];
    const thTags = [K.tag(s, 404, 208, L("الفحشاء", "indecency"), 12, "#ffb3a6"), K.tag(s, 494, 208, L("المنكر", "wrong"), 12, "#ffb3a6")];
    const pure = K.tag(s, 232, 128, L("ما زكى منكم من أحد", "none of you would be pure"), 13, "#c9bde6");
    const wash = D.el("rect", { x: 60, y: 120, width: 40, height: 180, rx: 20, fill: "#fff1c4", opacity: 0 }, s);
    const arch = K.litArch(s, 470, 150, 42, 66, 0.95);
    D.el("rect", { x: -34, y: 0, width: 68, height: 6, rx: 3, fill: "#6b4f33" }, arch);
    const lan = D.lantern(s, 96, 118, 0.6);
    const purTag = K.tag(s, 250, 128, L("الله يزكّي من يشاء", "Allah purifies whom He wills"), 13, C.goldSoft);
    const p1 = K.pill(s, 160, 92, L("سميع", "All-Hearing"), { size: 14, color: C.goldSoft });
    const p2 = K.pill(s, 320, 92, L("عليم", "All-Knowing"), { size: 14, color: C.goldSoft });
    K.alive(s, lan);

    B(0);
    tl.from(steps, { opacity: 0, duration: 0.4 }, "<")
      .from(lan, { opacity: 0, duration: 0.4 }, "<")
      .from(prints.children, { opacity: 0, stagger: 0.12, duration: 0.25 }, "<0.2")
      .from(stTag, { opacity: 0, duration: 0.3 }, "<0.4");
    K.act(tl, no, "popIn", ">", { fy: 0.5 });
    B(1);
    tl.from(pt, { opacity: 0, duration: 0.5 }, "<");
    th.forEach((t, i) => K.act(tl, t, "popIn", i ? "<0.2" : "<0.2"));
    tl.from(thTags, { opacity: 0, stagger: 0.2, duration: 0.3 }, ">-0.2")
      .to(prints.querySelectorAll("ellipse, circle"), { fill: "#6a2f4a", stagger: 0.03, duration: 0.2 }, ">");
    B(2);
    tl.to([stTag, no], { opacity: 0, duration: 0.3 }, "<")
      .from(pure, { opacity: 0, duration: 0.4 }, "<0.2");
    K.act(tl, lan, "droop", "<");
    B(3);
    tl.to(pure, { opacity: 0, duration: 0.3 }, "<")
      // a wave of light washes the footprints clean
      .fromTo(wash, { opacity: 0, x: 0 }, { keyframes: { opacity: [0, 0.45, 0.45, 0] }, x: 290, duration: 1.4, ease: "none", immediateRender: false }, "<")
      .to(prints.querySelectorAll("ellipse, circle"), { fill: "#fff6d6", stagger: 0.03, duration: 0.2 }, "<0.2");
    K.act(tl, lan, "lift", "<0.3");
    tl.from(arch, { opacity: 0, duration: 0.6 }, "<0.2")
      .from(purTag, { opacity: 0, duration: 0.4 }, "<");
    K.act(tl, lan, "glide", ">0.1", { path: "M0,0 Q190,-50 374,-4", dur: 1.4, dx: 374, dy: -4 });
    B(4);
    K.act(tl, p1, "popIn", "<", { fy: 0.5 });
    K.act(tl, p2, "popIn", "<0.3", { fy: 0.5 });
  };

  // 24:22 — the people of means should keep giving, pardon and overlook
  A.forgive = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 22 });
    const B = K.beats(s, tl, ctx, [
      [1, 6, "Let not those of virtue and means among you swear"],
      [7, 15, "not to give to relatives, the needy and emigrants for Allah's cause"],
      [16, 17, "Let them pardon and overlook"],
      [18, 23, "Would you not love that Allah forgive you?"],
      [24, 26, "And Allah is Forgiving, Merciful"],
    ]);
    // the giving of the people of virtue: a gift box whose gifts keep flowing
    const gl = D.glow(s, 150, 196, 60, "Gold", 0.4);
    const gift = K.giftBox(s, 150, 230, 1.15);
    const gTag = K.tag(s, 150, 250, L("أولو الفضل والسعة", "people of virtue & means"), 12, C.goldSoft);
    const hxs = [340, 415, 490];
    const hs = town(s, hxs, 232, 0.6);
    const hTags = [L("أولو القربى", "relatives"), L("المساكين", "the needy"), L("المهاجرون", "emigrants")].map((t, i) => K.tag(s, hxs[i], 250, t, 12, "#e0d3b0"));
    // the oath not to give, which must not be sworn
    const oath = D.scroll(s, 150, 132, 0.8);
    const oathTag = K.tag(s, 150, 98, L("يمينٌ ألّا يعطي", "an oath not to give"), 12, "#ffb3a6");
    const noOath = K.mark(s, 205, 132, false, 0.8);
    // the wrong that was done to them, which they pardon
    const wrong = K.darkBubble(s, 300, 118, 76, L("إساءة", "a wrong"), { size: 12, h: 28 });
    const wTagP = K.tag(s, 300, 154, L("فليعفوا وليصفحوا", "pardon and overlook"), 12, "#cff5ee");
    const dst = K.dust(s, 300, 118, "#6b5a8a", 12);
    const hrt = D.heart(s, 300, 118, 0.6, C.rose);
    // the gifts flowing to the homes
    const coins = [0, 1, 2, 3, 4, 5].map(() => D.coin(s, 178, 210, 10));
    gsap.set(coins, { opacity: 0 });
    const flow = (pos, n = 1) => tl.fromTo(coins, { opacity: 0, x: 0, y: 0 }, {
      keyframes: { opacity: [0, 1, 1, 0] }, x: (i) => hxs[i % 3] - 178, y: (i) => [0, -8, 4][i % 3],
      duration: 1.1, stagger: { each: 0.18, repeat: n - 1 }, ease: "power1.inOut", immediateRender: false,
    }, pos);
    const bm = K.beam(s, 150, 60, 236, 20, 130, 0.35);
    const forg = K.tag(s, 150, 100, L("أن يغفر الله لكم", "that Allah forgive you"), 13, C.goldSoft);
    const fl = [205, 260, 300, 455].map((x, i) => D.flower(s, x, 208, 0.55, i % 2 ? "#f6dfa4" : "#f2a7c3"));
    const names = K.pill(s, 400, 112, L("غفورٌ رحيم", "Forgiving · Merciful"), { size: 14, color: C.goldSoft });

    B(0);
    tl.from(gift, { opacity: 0, duration: 0.5 }, "<")
      .from([gl, gTag], { opacity: 0, duration: 0.4 }, "<0.2");
    K.act(tl, wrong, "popIn", ">", { fy: 1 });
    K.act(tl, oath, "dropIn", ">0.1", { h: 30 });
    tl.from(oathTag, { opacity: 0, duration: 0.3 }, "<0.2");
    K.act(tl, noOath, "popIn", ">0.1", { fy: 0.5 });
    B(1);
    tl.to([oath, oathTag, noOath], { opacity: 0, duration: 0.4 }, "<")
      .from(hs, { opacity: 0, stagger: 0.15, duration: 0.4 }, "<")
      .from(hTags, { opacity: 0, stagger: 0.15, duration: 0.3 }, "<0.2")
      .to(gift.lid, { y: -10, rotation: -14, svgOrigin: "-28 -34", duration: 0.4, ease: "back.out(2)" }, ">-0.2");
    flow(">");
    tl.to(hs.map((h) => h.win), { opacity: 1, stagger: 0.2, duration: 0.3 }, ">-0.8");
    B(2);
    // the wrong melts away in pardon, and a heart is in its place
    tl.to(wrong, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.35 }, "<");
    dustOut(tl, dst, "<", 36);
    K.act(tl, hrt, "popIn", "<0.25", { fy: 0.5 });
    fade(tl, wTagP, "<0.2", 0.4);
    flow("<", 1);
    B(3);
    tl.from(bm, { opacity: 0, duration: 0.6 }, "<")
      .from(forg, { opacity: 0, duration: 0.4 }, "<0.2")
      .to(gl, { opacity: 0.9, duration: 0.6 }, "<");
    K.sparkle(s, tl, 150, 160, "<0.3");
    flow("<", 1);
    B(4);
    tl.from(fl, { opacity: 0, scale: 0, transformOrigin: "50% 0%", stagger: 0.12, duration: 0.45, ease: "back.out(2)" }, "<");
    K.act(tl, names, "popIn", "<0.3", { fy: 0.5 });
    K.lesson(s, tl, L("اعفُ واصفح، ولا تقطع عطاءك", "Pardon, overlook, and keep on giving"), ">0.1");
  };

  // 24:23 — accusing chaste, unaware believing women: cursed here and hereafter
  A.cursedSlander = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 23 });
    const B = K.beats(s, tl, ctx, [
      [1, 6, "Those who accuse chaste, unaware, believing women"],
      [7, 10, "are cursed in this world and the Hereafter"],
      [11, 13, "and theirs is a great punishment"],
    ]);
    const mercy = K.beam(s, 230, 60, 232, 40, 240, 0.3);
    const shell = pearlShell(s, 450, 176, 0.95);
    const tags = [
      K.tag(s, 450, 132, L("محصنات", "chaste"), 12, "#e9e1ff"),
      K.tag(s, 408, 216, L("غافلات", "unaware"), 12, "#e9e1ff"),
      K.tag(s, 494, 216, L("مؤمنات", "believing"), 12, "#e9e1ff"),
    ];
    const acc = K.darkBubble(s, 230, 112, 110, L("اتهام!", "Accusation!"));
    const arrow = D.arrow(s, 262, 166, 0, "#8f7bb8");
    const shd = D.shield(s, 382, 172, 0.75);
    const dark = D.glow(s, 140, 150, 100, "Dark", 0);
    const cursed = redPill(s, 150, 176, L("مطرودون من رحمة الله", "driven from Allah's mercy"), 12);
    const both = K.tag(s, 150, 204, L("في الدنيا والآخرة", "in this world & the next"), 12, "#ffb3a6");
    const pt = pit(s, 150, 250, 54);
    const ptTag = redPill(s, 300, 250, L("عذاب عظيم", "a great punishment"), 13);

    B(0);
    tl.from(mercy, { opacity: 0, duration: 0.5 }, "<")
      .from(shell, { opacity: 0, duration: 0.5 }, "<")
      .from(tags, { opacity: 0, stagger: 0.25, duration: 0.3 }, "<0.2");
    K.act(tl, acc, "popIn", ">-0.2", { fy: 1 });
    // the accusation is thrown at the pearl… and bounces off the shield
    tl.fromTo(arrow, { opacity: 0 }, { opacity: 1, duration: 0.1 }, ">0.1");
    K.act(tl, arrow, "glide", "<", { path: "M0,0 Q40,-26 84,0", dur: 0.6, ease: "power1.in", dx: 84 });
    K.act(tl, shd, "popIn", "<0.3", { fy: 0.5 });
    K.act(tl, shd, "wobble", ">", { deg: 8 });
    tl.to(arrow, { x: "-=30", y: "+=50", rotation: "+=140", opacity: 0, duration: 0.6, ease: "power1.in" }, "<");
    K.sparkle(s, tl, 450, 170, "<", { color: "#e9e1ff" });
    B(1);
    // the slanderers' words are pushed out of the light of mercy into darkness
    tl.to(acc, { x: -86, y: 10, duration: 1, ease: "power2.inOut" }, "<")
      .to(acc.inner.querySelector("rect"), { fill: "#120d1d", stroke: "#d65a5a", duration: 0.6 }, "<")
      .to(dark, { opacity: 0.9, duration: 0.8 }, "<0.3");
    K.act(tl, cursed, "popIn", ">-0.2", { fy: 0.5 });
    tl.from(both, { opacity: 0, duration: 0.3 }, "<0.2");
    B(2);
    tl.from(pt, { opacity: 0, scaleX: 0.2, transformOrigin: "50% 50%", duration: 0.5 }, "<");
    K.act(tl, ptTag, "popIn", "<0.3", { fy: 0.5 });
    tl.to(acc, { y: "+=120", scale: 0.4, opacity: 0, transformOrigin: "50% 50%", duration: 0.8, ease: "power2.in" }, "<");
    K.puff(s, tl, 150, 248, ">-0.1", { color: "#d65a5a" });
  };

  // 24:24 — tongues, hands and feet bear witness
  A.limbsWitness = (s, tl, o, ctx) => {
    K.backdrop(s, "dusk", { y: 236, seed: 24 });
    const B = K.beats(s, tl, ctx, [
      [1, 3, "On the Day when there will testify against them"],
      [4, 4, "their tongues"],
      [5, 5, "their hands"],
      [6, 6, "and their feet"],
      [7, 9, "to what they used to do"],
    ]);
    // the record of deeds
    const rec = D.place(s, 432, 150);
    D.el("rect", { x: -64, y: -58, width: 128, height: 116, rx: 4, fill: "url(#paper)", stroke: D.OUT, "stroke-width": 1.4 }, rec);
    D.el("rect", { x: -72, y: -64, width: 10, height: 128, rx: 5, fill: C.sand2, stroke: D.OUT, "stroke-width": 1.2 }, rec);
    D.el("rect", { x: 62, y: -64, width: 10, height: 128, rx: 5, fill: C.sand2, stroke: D.OUT, "stroke-width": 1.2 }, rec);
    const lines = D.g(rec);
    for (let i = 0; i < 3; i++) D.el("line", { x1: -46, y1: -30 + i * 30, x2: 46, y2: -30 + i * 30, stroke: "#8a5a30", "stroke-width": 3, "stroke-linecap": "round" }, lines);
    const recTag = K.tag(s, 432, 228, L("صحيفة الأعمال", "the record of deeds"), 12, C.goldSoft);
    // the three witnesses, each a simple icon on a card (never a body)
    const xs = [112, 200, 288];
    const halos = xs.map((x) => D.glow(s, x, 146, 50, "Gold", 0));
    const cards = xs.map((x) => card(s, x, 146));
    const tg = D.place(cards[0], 0, 0);
    D.el("path", { d: "M-22 -16 Q-22 -26 -12 -26 H12 Q22 -26 22 -16 V2 Q22 12 12 12 H-2 L-10 22 L-9 12 H-12 Q-22 12 -22 2 Z", fill: C.cream, stroke: D.OUT, "stroke-width": 1.2 }, tg);
    D.el("path", { d: "M-12 -7 q4 -6 8 0 t8 0 t8 0", fill: "none", stroke: "#8a5a30", "stroke-width": 2.5 }, tg);
    D.handprint(cards[1], 0, 4, 0.9, C.cream);
    D.footprint(cards[2], -9, 8, 1, -8, C.cream); D.footprint(cards[2], 10, -2, 1, 8, C.cream);
    const iTags = [L("ألسنتهم", "their tongues"), L("أيديهم", "their hands"), L("أرجلهم", "their feet")].map((t, i) => K.tag(s, xs[i], 202, t, 12, C.goldSoft));
    const links = D.g(s);
    xs.forEach((x, i) => D.el("path", { d: `M${x} 108 Q${(x + 370) / 2} ${70 + i * 8} 372 ${120 + i * 30}`, fill: "none", stroke: C.gold, "stroke-width": 2, "stroke-dasharray": "5 5", opacity: 0.85 }, links));
    const all = K.tag(s, 200, 236, L("بما كانوا يعملون", "to all they used to do"), 13, C.goldSoft);

    B(0);
    tl.from(rec, { scaleX: 0, transformOrigin: "50% 50%", duration: 0.7 }, "<")
      .from(recTag, { opacity: 0, duration: 0.3 }, "<0.3")
      .fromTo(cards, { opacity: 0 }, { opacity: 0.45, stagger: 0.15, duration: 0.4 }, "<")
      .fromTo(iTags, { opacity: 0 }, { opacity: 0.55, stagger: 0.15, duration: 0.3 }, "<");
    gsap.set(lines.children, { scaleX: 0, transformOrigin: "0% 50%" });
    [1, 2, 3].forEach((k) => {
      B(k);
      const i = k - 1;
      tl.to([cards[i], iTags[i]], { opacity: 1, duration: 0.3 }, "<")
        .to(halos[i], { opacity: 0.8, duration: 0.3 }, "<");
      K.act(tl, cards[i], "puffUp", "<", { to: 1.15 });
      D.drawIn(tl, links.children[i], 0.6, "<0.2");
      tl.to(lines.children[i], { scaleX: 1, duration: 0.5 }, ">-0.1");
    });
    B(4);
    tl.to(rec, { scale: 1.06, transformOrigin: "50% 50%", duration: 0.4, yoyo: true, repeat: 1 }, "<")
      .from(all, { opacity: 0, duration: 0.4 }, "<0.2");
    K.lesson(s, tl, L("كل عمل مكتوب وله شاهد", "Every deed is written, and has a witness"), ">0.2");
  };

  // 24:25 — the full and just recompense; Allah is the manifest Truth
  A.truthScale = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 236, seed: 25 });
    const B = K.beats(s, tl, ctx, [
      [1, 5, "That Day Allah will pay them their just due in full"],
      [6, 11, "and they will know that Allah is the manifest Truth"],
    ]);
    const bm = K.beam(s, 300, 60, 236, 30, 260, 0.3);
    const b = D.balance(s, 300, 236, 1);
    const blocks = [];
    [[b.left, -11, "#7a6aa8"], [b.left, 11, "#7a6aa8"], [b.right, -11, C.goldSoft], [b.right, 11, C.goldSoft]].forEach(([pan, x, fill]) => {
      const blk = D.place(pan, x, 42);
      D.el("rect", { x: -10, y: -12, width: 20, height: 18, rx: 3, fill, stroke: D.OUT, "stroke-width": 1.3 }, blk);
      blocks.push(blk);
    });
    const due = K.tag(s, 300, 258, L("جزاؤهم كاملًا بالحق", "their due in full, with justice"), 13, C.goldSoft);
    const truth = K.pill(s, 300, 98, L("الله هو الحق المبين", "Allah is the manifest Truth"), { size: 15, color: C.goldSoft });

    B(0);
    tl.from(b, { opacity: 0, y: 14, duration: 0.6 }, "<")
      .from(blocks, { y: -150, opacity: 0, stagger: 0.35, duration: 0.6, ease: "power2.in" }, ">")
      .fromTo(b.beam, { rotation: 0, svgOrigin: "0 0" }, { rotation: -10, duration: 0.4 }, "<0.3")
      .to(b.beam, { rotation: 8, duration: 0.5 }, ">0.2")
      .to(b.beam, { rotation: 0, duration: 0.9, ease: "elastic.out(1,0.5)" })
      .from(due, { opacity: 0, duration: 0.4 }, "<0.3");
    B(1);
    tl.from(bm, { opacity: 0, duration: 0.8 }, "<");
    K.act(tl, truth, "popIn", "<0.3", { fy: 0.5 });
    K.sparkle(s, tl, 300, 130, ">-0.1");
  };

  // 24:26 — like with like; the good are declared innocent
  A.pairs = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 26 });
    const B = K.beats(s, tl, ctx, [
      [1, 4, "Evil women are for evil men, and evil men for evil women"],
      [5, 8, "Good women are for good men, and good men for good women"],
      [9, 12, "Those are declared innocent of what they say"],
      [13, 16, "For them is forgiveness and noble provision"],
    ]);
    const th = [thorns(s, 100, 232, 1.2), thorns(s, 236, 232, 1.2)];
    const thTag = K.tag(s, 166, 254, L("الخبيثات للخبيثين", "the evil for the evil"), 13, "#c9bde6");
    const fl = [D.flower(s, 364, 186, 1.15, "#f2a7c3"), D.flower(s, 496, 186, 1.15, "#f6dfa4")];
    const flTag = K.tag(s, 430, 254, L("الطيبات للطيبين", "the good for the good"), 13, C.goldSoft);
    const rums = [[120, 108], [190, 142], [260, 108]].map(([x, y]) => K.darkBubble(s, x, y, 56, L("سوء", "evil"), { size: 12, h: 26 }));
    const shd = D.shield(s, 430, 132, 0.8);
    const dst = K.dust(s, 396, 126, "#8f86b0", 12);
    const inno = K.pill(s, 400, 86, L("مبرَّؤون مما يقولون", "declared innocent of what they say"), { size: 13, color: "#cff5ee", stroke: C.teal, fill: "rgba(10,40,38,.85)" });
    const gl = D.glow(s, 300, 190, 62, "Gold", 0);
    const gift = K.giftBox(s, 300, 232, 1.1);
    const rw = K.pill(s, 300, 128, L("مغفرة ورزقٌ كريم", "forgiveness & noble provision"), { size: 13, color: C.goldSoft });

    B(0);
    th.forEach((t, i) => K.act(tl, t, "popIn", i ? "<0.2" : "<"));
    tl.to(th[0], { x: 40, duration: 0.9, ease: "power2.inOut" }, ">0.1")
      .to(th[1], { x: -40, duration: 0.9, ease: "power2.inOut" }, "<")
      .from(thTag, { opacity: 0, duration: 0.3 }, ">-0.3");
    B(1);
    fl.forEach((f, i) => K.act(tl, f, "popIn", i ? "<0.2" : "<", { fy: 0 }));
    tl.to(fl[0], { x: 40, duration: 0.9, ease: "power2.inOut" }, ">0.1")
      .to(fl[1], { x: -40, duration: 0.9, ease: "power2.inOut" }, "<")
      .from(flTag, { opacity: 0, duration: 0.3 }, ">-0.3");
    B(2);
    // what the slanderers say is thrown at the good… and bounces off
    rums.forEach((r, i) => K.act(tl, r, "popIn", i ? "<0.12" : "<", { fy: 1 }));
    K.act(tl, shd, "popIn", ">", { fy: 0.5 });
    tl.to(rums, { x: (i) => [250, 190, 130][i], y: (i) => [22, -12, 22][i], duration: 0.7, stagger: 0.1, ease: "power1.in" }, "<");
    K.act(tl, shd, "wobble", ">-0.1", { deg: 7 });
    tl.to(rums, { opacity: 0, duration: 0.2 }, "<");
    dustOut(tl, dst, "<", 40);
    tl.from(inno, { opacity: 0, y: 6, duration: 0.4 }, "<0.2");
    B(3);
    tl.to([inno, shd], { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, gift, "dropIn", "<", { h: 60 });
    tl.to(gift.lid, { y: -20, rotation: -20, svgOrigin: "-28 -34", opacity: 0, duration: 0.6 }, ">0.1")
      .to(gl, { opacity: 0.9, duration: 0.6 }, "<");
    K.act(tl, rw, "popIn", "<0.2", { fy: 0.5 });
    K.sparkle(s, tl, 300, 190, "<0.2");
  };

  // designed for the taller frame: everything important stays within x 70…530
  ["ifk", "goodThoughts", "noWitnesses", "heldBack", "rumor", "stopRumor", "neverAgain", "rulingsClear", "spread",
    "mercyTransform", "footsteps", "forgive", "cursedSlander", "limbsWitness", "truthScale", "pairs"].forEach((n) => (A[n].tall = true));
})();
