// Chapter 6 (ayat 47–57): those who claim faith and turn away, the believers who hear and obey,
// the duty of the Messenger, and Allah's promise.
// People are generic faceless figures. The Messenger ﷺ is never drawn: "Allah and His Messenger"
// and their judgment are shown only by a lit arch with a scale of justice, the message by a scroll.
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;
  const GROUND = 232;
  // muted robes for the hypocrites, warm ones for the believers
  const HYP = ["#7d7396", "#8b8272", "#6d7590", "#86708a"];
  const DIM = "#4a4560";

  const man = (p, x, sc = 0.86, color = "#d9ccae", o = {}) => D.person(p, x, GROUND, sc, { kind: "man", color, ...o });
  const woman = (p, x, sc = 0.86, color = "#6f5a93", o = {}) => D.person(p, x, GROUND, sc, { kind: "woman", color, ...o });
  const fadeIn = (tl, figs, pos, st = 0.15) => tl.from(figs, { opacity: 0, duration: 0.5, stagger: st }, pos);
  // the back of the head (hair and cap, or the khimar), shown when a person has turned their back
  function backView(p) {
    if (p.back) return p.back;
    const g = D.g(p.head, { opacity: 0 });
    const paths = p.head.querySelectorAll("path");
    if (p.head.querySelector("ellipse")) {
      D.el("ellipse", { cx: 0, cy: -73, rx: 9.5, ry: 11.5, fill: paths[0].getAttribute("fill"), stroke: D.OUT, "stroke-width": 1 }, g);
    } else {
      D.el("circle", { cx: 0, cy: -75, r: 11.5, fill: "#3b2a20", stroke: D.OUT, "stroke-width": 1.6 }, g);
      D.el("path", { d: "M-11.5 -75 Q0 -94 11.5 -75 Q0 -79 -11.5 -75 Z", fill: paths[0].getAttribute("fill"), stroke: D.OUT, "stroke-width": 1.2, "stroke-linejoin": "round" }, g);
    }
    p.back = g;
    return g;
  }
  // a person turns away: a calm flip in place to show their back, the robe dims,
  // then (optionally) a slow straight move away
  function turnAway(tl, p, pos, dx = 0, dur = 1.6) {
    const back = backView(p);
    const t = gsap.timeline();
    t.to(p, { scaleX: -1, transformOrigin: "50% 100%", duration: 0.6, ease: "power1.inOut" }, 0)
      .to(back, { opacity: 1, duration: 0.06 }, 0.27)
      .to(p.robe, { fill: DIM, duration: 0.8 }, 0)
      .to(p, { opacity: 0.85, duration: 0.8 }, 0);
    if (dx) t.to(p, { x: dx, duration: dur, ease: "power1.inOut" }, 0.5);
    tl.add(t, pos);
  }

  // a balance whose beam tilts around its centre (the pans stay level and move up / down with it)
  function scales(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("rect", { x: -5, y: -96, width: 10, height: 96, fill: "#b07a2e", stroke: D.OUT, "stroke-width": 2.6 }, G);
    D.el("path", { d: "M-32 0 H32 L23 -11 H-23 Z", fill: "#b07a2e", stroke: D.OUT, "stroke-width": 2.6, "stroke-linejoin": "round" }, G);
    D.el("circle", { cx: 0, cy: -101, r: 7, fill: C.gold, stroke: D.OUT, "stroke-width": 2.4 }, G);
    const bar = D.place(G, 0, -92);
    D.el("rect", { x: -86, y: -5, width: 172, height: 10, rx: 5, fill: "#c08a36", stroke: D.OUT, "stroke-width": 2.6 }, bar.inner);
    const pan = (px) => {
      const pg = D.place(G, px, -92);
      D.el("path", { d: "M0 0 L-22 44 M0 0 L22 44", stroke: "#6b4a2b", "stroke-width": 2.6 }, pg.inner);
      D.el("path", { d: "M-30 44 Q0 68 30 44 Z", fill: "#c08a36", stroke: D.OUT, "stroke-width": 2.6, "stroke-linejoin": "round" }, pg.inner);
      return pg;
    };
    grp.bar = bar; grp.L = pan(-80); grp.R = pan(80);
    // deg > 0: the right pan goes down
    grp.tilt = (tl, deg, pos, dur = 0.6, ease = "sine.inOut") => {
      const dy = 80 * Math.sin((deg * Math.PI) / 180);
      tl.to(bar, { rotation: deg, transformOrigin: "50% 50%", duration: dur, ease }, pos)
        .to(grp.L, { y: -dy, duration: dur, ease }, "<")
        .to(grp.R, { y: dy, duration: dur, ease }, "<");
    };
    return grp;
  }
  // a lit arch (the symbol of the Messenger ﷺ, never a figure) with a softer glow so what stands before it reads
  function arch(p, x, w = 70, h = 112) {
    const a = K.litArch(p, x, GROUND, w, h, 0.85);
    gsap.set(a.glow, { opacity: 0.4 });
    return a;
  }
  // "the judgment of Allah and His Messenger": a lit arch with a scale of justice before it (no person)
  function court(p, x, o = {}) {
    const grp = D.place(p, 0, 0);
    grp.arch = arch(grp, x, o.w || 70, o.h || 112);
    grp.bal = scales(grp, x, GROUND, o.sc || 0.58);
    return grp;
  }
  const sack = (p, x, y, s = 1, fill = "#b98a52") => {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-20 0 Q-28 -24 -10 -32 L-14 -40 H14 L10 -32 Q28 -24 20 0 Z", fill, stroke: D.OUT, "stroke-width": 1.5 }, G);
    D.el("path", { d: "M-11 -33 H11", stroke: D.shade(fill, 0.6), "stroke-width": 3 }, G);
    D.el("path", { d: "M-12 -22 Q-16 -10 -12 -4", stroke: "#fff", "stroke-width": 2, "stroke-linecap": "round", fill: "none", opacity: 0.35 }, G);
    return grp;
  };
  const flame = (p, x, y, s = 1) => {
    const grp = D.place(p, x, y, s);
    D.el("path", { d: "M0 0 Q-16 -22 0 -50 Q16 -22 0 0 Z", fill: "#e8613a", stroke: D.OUT, "stroke-width": 1.2 }, grp.inner);
    D.el("path", { d: "M0 0 Q-8 -14 0 -30 Q8 -14 0 0 Z", fill: "#ffc36b" }, grp.inner);
    return grp;
  };
  // a soft dashed golden line: the call to the judgment / the road of the message
  const callLine = (p, d) => D.el("path", { d, stroke: C.gold, "stroke-width": 2.5, "stroke-dasharray": "6 6", "stroke-linecap": "round", fill: "none" }, p);

  // 24:47 — "we believe and obey", then a party turns away
  A.claimTurn = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: GROUND, seed: 47 });
    const B = K.beats(s, tl, ctx, [
      [1, 5, "They say, \"We believe in Allah and the Messenger, and we obey\""],
      [6, 12, "then a party of them turns away after that"],
      [13, 15, "those are not believers"],
    ]);
    const ct = court(s, 462);
    const ctTag = K.tag(s, 462, 98, L("الله ورسوله", "Allah & His Messenger"), 12, C.goldSoft);
    const men = [175, 232, 289, 346].map((x, i) => man(s, x, 0.82, HYP[i], { cap: "#cfc8dc" }));
    const bub = D.bubble(s, 262, 112, 170, L("آمنّا وأطعنا!", "We believe & obey!"));
    const turners = [men[0], men[1]];
    const away = K.tag(s, 136, 252, L("تولّوا", "turned away"), 12, "#cbbfe6");
    const st = K.stamp(s, 150, 124, L("ليسوا بالمؤمنين", "NOT BELIEVERS"), C.red, -8, 14);
    K.alive(s, men, ct.arch);

    B(0);
    tl.from([ct, ctTag], { opacity: 0, duration: 0.6 }, "<");
    fadeIn(tl, men, "<0.2", 0.18);
    K.act(tl, bub, "popIn", ">", { fy: 1 });
    tl.to(ct.arch.glow, { scale: 1.15, transformOrigin: "50% 50%", duration: 0.5, yoyo: true, repeat: 1, ease: "sine.inOut" }, ">");
    B(1);
    // two of them turn their backs on the command and slowly walk off
    tl.to(bub, { opacity: 0.35, duration: 0.6 }, "<");
    turners.forEach((m, i) => turnAway(tl, m, i ? "<0.15" : "<", -70, 1.8));
    tl.from(away, { opacity: 0, duration: 0.4 }, ">-0.4");
    B(2);
    tl.to(bub, { opacity: 0, duration: 0.3 }, "<");
    K.stampIn(tl, st, "<0.2");
    K.shake(tl, s, ">-0.1", { amp: 3 });
    K.lesson(s, tl, L("القول وحده لا يكفي بلا طاعة", "Words alone are not enough without obedience"), ">0.3");
  };

  // 24:48 — called to the judgment of Allah and His Messenger, a party turns aside
  A.turnAside = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: GROUND, seed: 48 });
    const B = K.beats(s, tl, ctx, [
      [1, 7, "When they are called to Allah and His Messenger to judge between them"],
      [8, 11, "at once a party of them turns aside"],
    ]);
    const ct = court(s, 462);
    const ctTag = K.tag(s, 462, 98, L("الله ورسوله", "Allah & His Messenger"), 12, C.goldSoft);
    const a = man(s, 160, 0.86, HYP[0], { cap: "#cfc8dc" });
    const b = man(s, 290, 0.86, "#b9a98a");
    const sk = sack(s, 225, GROUND, 0.85);
    const bA = K.darkBubble(s, 140, 104, 80, L("حقّي!", "Mine!"));
    const bB = K.darkBubble(s, 300, 104, 100, L("بل حقّي!", "No, mine!"));
    const call = callLine(s, "M420 150 Q330 104 236 150");
    const callTag = K.tag(s, 330, 100, L("دُعوا ليحكم بينهم", "called to judge"), 12, C.goldSoft);
    const no = K.mark(s, 100, 126, false, 1.05);
    const away = K.tag(s, 100, 252, L("معرضون", "turning aside"), 12, "#ff9b8f");
    K.alive(s, a, b, ct.arch);

    B(0);
    fadeIn(tl, [a, sk, b], "<", 0.15);
    K.act(tl, bA, "popIn", ">", { fy: 1 });
    K.act(tl, bB, "popIn", ">0.1", { fy: 1 });
    tl.to([bA, bB], { opacity: 0, duration: 0.4 }, ">0.6")
      .from([ct, ctTag], { opacity: 0, duration: 0.6 }, "<0.2");
    D.drawIn(tl, call, 1, ">");
    tl.from(callTag, { opacity: 0, duration: 0.4 }, "<0.4");
    K.act(tl, b, "point", ">", { side: 1, deg: 70 });
    B(1);
    // one of them turns his back on the judgment and walks off
    turnAway(tl, a, "<", -60, 1.4);
    K.act(tl, no, "popIn", ">-0.2", { fy: 0.5 });
    tl.from(away, { opacity: 0, duration: 0.3 }, "<0.2");
    K.lesson(s, tl, L("وحكم الله هو الحق", "And Allah's judgment is the truth"), ">0.3");
  };

  // 24:49 — but when the right is on their side, they come readily
  A.ifTheirs = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: GROUND, seed: 49 });
    const B = K.beats(s, tl, ctx, [
      [1, 4, "But if the right is on their side"],
      [5, 7, "they come to him readily obeying"],
    ]);
    const ar = arch(s, 462, 84, 124);
    const sc = scales(s, 462, GROUND, 0.62);
    const scTag = K.tag(s, 462, 86, L("حكم الله ورسوله", "the judgment"), 12, C.goldSoft);
    // the man starts with his back turned (he had refused before)
    const m = man(s, 120, 0.86, HYP[1], { cap: "#cfc8dc" });
    gsap.set(m, { scaleX: -1, transformOrigin: "50% 100%" });
    gsap.set(m.robe, { fill: DIM });
    gsap.set(backView(m), { opacity: 1 });
    const share = sack(sc.L.inner, 0, 52, 1.1, "#d3a24a");
    const theirs = K.tag(s, 356, 112, L("الحق لهم", "the right is theirs"), 13, C.teal);
    const ok = K.mark(s, 356, 138, true, 1.05);
    const rush = K.tag(s, 250, 252, L("يأتون مُذعنين", "they come readily"), 13, "#cbbfe6");
    K.alive(s, m, ar);

    B(0);
    tl.from([ar, sc, scTag], { opacity: 0, duration: 0.5 }, "<");
    fadeIn(tl, m, "<0.2");
    K.act(tl, share, "dropIn", ">0.1", { h: 60 });
    sc.tilt(tl, -14, ">", 0.8, "back.out(1.6)");
    K.act(tl, ok, "popIn", ">-0.2", { fy: 0.5 });
    tl.from(theirs, { opacity: 0, duration: 0.3 }, "<");
    B(1);
    // now he turns round and hurries straight to the judgment
    tl.to(m, { scaleX: 1, duration: 0.5, ease: "power1.inOut" }, "<")
      .to(m.back, { opacity: 0, duration: 0.06 }, "<0.22")
      .to(m.robe, { fill: HYP[1], duration: 0.5 }, "<")
      .to(m, { x: 180, duration: 1.1, ease: "power2.inOut" }, ">");
    K.speedLines(s, tl, 180, 196, "<0.3", { dir: 1 });
    tl.from(rush, { opacity: 0, duration: 0.3 }, "<0.2");
    K.lesson(s, tl, L("يقبلون الحكم إذا كان لصالحهم فقط", "They accept the ruling only when it favours them"), ">0.3");
  };

  // 24:50 — disease in the heart? doubt? fear of injustice? No: they are the wrongdoers
  A.sickHeart = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: GROUND, seed: 50 });
    const B = K.beats(s, tl, ctx, [
      [1, 3, "Is there a disease in their hearts?"],
      [4, 5, "Or do they doubt?"],
      [6, 12, "Or fear that Allah and His Messenger would wrong them?"],
      [13, 16, "No — they themselves are the wrongdoers"],
    ]);
    const m = man(s, 110, 0.86, HYP[2], { cap: "#cfc8dc" });
    const h = D.heart(s, 250, 152, 1.6, "#a7707f");
    const spots = D.g(h.inner);
    [[-10, -6, 5], [8, 2, 4], [-2, 8, 3], [12, -12, 3]].forEach(([x, y, r]) => D.el("circle", { cx: x, cy: y, r, fill: "#3a2a3a" }, spots));
    const sick = K.tag(s, 250, 206, L("مرض", "disease"), 13, "#e6b8c6");
    const qs = D.g(s);
    [[186, 112], [316, 112], [326, 182]].forEach(([x, y]) => D.text(qs, x, y, "?", 28, "#cbbfe6"));
    const doubt = K.tag(s, 186, 186, L("شكّ", "doubt"), 13, "#cbbfe6");
    const ar = arch(s, 450);
    const sc = scales(s, 450, GROUND, 0.58);
    const fear = K.tag(s, 450, 96, L("يخافون الظلم؟", "fear of injustice?"), 12, "#cdbf9c");
    const just = K.tag(s, 450, 252, L("الله لا يظلم أحدًا", "Allah wrongs no one"), 12, C.teal);
    const ok = K.mark(s, 450, 96, true, 1.05);
    const st = K.stamp(s, 250, 150, L("هم الظالمون", "THE WRONGDOERS"), C.red, -10, 16);
    K.alive(s, m, ar);

    B(0);
    fadeIn(tl, m, "<");
    K.act(tl, h, "popIn", "<0.2", { fy: 0.5 });
    tl.from(spots.children, { scale: 0, transformOrigin: "50% 50%", stagger: 0.2, duration: 0.4 }, ">")
      .from(sick, { opacity: 0, duration: 0.4 }, "<")
      .to(h, { scale: 0.93, transformOrigin: "50% 50%", duration: 0.22, repeat: 3, yoyo: true }, ">");
    B(1);
    tl.from(qs.children, { opacity: 0, y: 14, stagger: 0.18, duration: 0.4, ease: "back.out(2)" }, "<")
      .from(doubt, { opacity: 0, duration: 0.3 }, "<0.3")
      .to(qs.children, { y: -6, duration: 0.5, yoyo: true, repeat: 1, stagger: 0.1, ease: "sine.inOut" }, ">");
    B(2);
    tl.from([ar, sc], { opacity: 0, duration: 0.5 }, "<")
      .from(fear, { opacity: 0, duration: 0.4 }, "<0.2");
    sc.tilt(tl, 10, ">", 0.5);
    sc.tilt(tl, -10, ">", 0.6);
    sc.tilt(tl, 0, ">", 0.6, "back.out(2)");
    tl.to(fear, { opacity: 0, duration: 0.3 }, ">");
    K.act(tl, ok, "popIn", "<", { fy: 0.5 });
    tl.from(just, { opacity: 0, duration: 0.4 }, "<0.1");
    B(3);
    tl.to([qs, doubt, sick], { opacity: 0, duration: 0.4 }, "<");
    K.stampIn(tl, st, "<0.2");
    K.act(tl, m, "droop", ">", { deg: 13 });
    tl.to(m.robe, { fill: DIM, duration: 0.6 }, "<");
  };

  // 24:51 — the believers' answer: "we hear and we obey"
  A.hearObey = (s, tl, o, ctx) => {
    K.backdrop(s, "dawn", { y: GROUND, seed: 51 });
    const B = K.beats(s, tl, ctx, [
      [1, 4, "The only words of the believers"],
      [5, 11, "when called to Allah and His Messenger to judge between them"],
      [12, 15, "are to say, \"We hear and we obey\""],
      [16, 18, "those are the successful"],
    ]);
    const ct = court(s, 462);
    const ctTag = K.tag(s, 462, 98, L("الله ورسوله", "Allah & His Messenger"), 12, C.goldSoft);
    const looks = [["man", "#d9ccae"], ["woman", "#4f6f9a"], ["man", "#b8d0c8"], ["woman", "#7a5a8e"], ["man", "#e0c38c"]];
    const row = looks.map(([kind, color], i) => D.person(s, 100 + i * 52, GROUND, 0.64, { kind, color }));
    const rowTag = K.tag(s, 204, 252, L("المؤمنون", "the believers"), 12, C.goldSoft);
    const call = callLine(s, "M420 150 Q330 110 250 150");
    const callTag = K.tag(s, 336, 112, L("دُعوا ليحكم بينهم", "called to judge"), 12, C.goldSoft);
    const bub = D.bubble(s, 200, 118, 190, L("سمعنا وأطعنا", "We hear and we obey"), { fill: "#1f3b3a", stroke: C.teal, color: "#dff5ef" });
    const ok = K.mark(s, 320, 104, true, 1.05);
    const blooms = D.g(s);
    [126, 178, 230, 282].forEach((x, i) => D.flower(blooms, x, 224, 0.44, i % 2 ? "#f6dfa4" : "#f2a7c3"));
    const win = K.pill(s, 230, 116, L("أولئك هم المفلحون", "those are the successful"), { size: 14, color: C.goldSoft, stroke: C.gold });
    K.alive(s, row, ct.arch);

    B(0);
    fadeIn(tl, row, "<", 0.15);
    tl.from(rowTag, { opacity: 0, duration: 0.4 }, ">-0.2");
    B(1);
    tl.from([ct, ctTag], { opacity: 0, duration: 0.6 }, "<")
      .to(ct.arch.glow, { scale: 1.2, transformOrigin: "50% 50%", duration: 0.5, yoyo: true, repeat: 1, ease: "sine.inOut" }, ">");
    D.drawIn(tl, call, 1, "<");
    tl.from(callTag, { opacity: 0, duration: 0.4 }, "<0.5");
    B(2);
    tl.to([call, callTag], { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, bub, "popIn", "<0.1", { fy: 1 });
    K.act(tl, ok, "popIn", ">", { fy: 0.5 });
    // they answer by going to the judgment: a slow, straight step together
    tl.to(row, { x: 30, duration: 1.4, ease: "power1.inOut" }, ">0.1")
      .to(rowTag, { x: 30, duration: 1.4, ease: "power1.inOut" }, "<");
    B(3);
    tl.to([bub, ok], { opacity: 0, duration: 0.3 }, "<");
    tl.from(D.kids(blooms), { opacity: 0, scale: 0, transformOrigin: "50% 100%", stagger: 0.12, duration: 0.45, ease: "back.out(2)" }, "<0.1");
    K.act(tl, win, "popIn", "<0.2", { fy: 0.5 });
    K.sparkle(s, tl, 230, 150, ">-0.2", { n: 9 });
  };

  // 24:52 — obedience, fear of Allah and mindfulness lead to the winners' garden
  A.winners = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: GROUND, seed: 52 });
    const B = K.beats(s, tl, ctx, [
      [1, 4, "Whoever obeys Allah and His Messenger"],
      [5, 6, "and fears Allah"],
      [7, 7, "and is mindful of Him"],
      [8, 10, "those are the winners"],
    ]);
    const garden = D.g(s);
    [430, 494].forEach((x) => D.tree(garden, x, GROUND, 0.52, "green"));
    D.glow(garden, 462, 180, 70, "Gold", 0.5);
    gsap.set(garden, { opacity: 0 });
    const gate = D.archDoor(s, 462, GROUND, 64, 116);
    const road = D.el("path", { d: "M80 236 H420", stroke: C.gold, "stroke-width": 4, "stroke-linecap": "round", fill: "none", opacity: 0.8 }, s);
    const m = man(s, 120, 0.86, "#d9ccae");
    const obey = K.tag(s, 170, 252, L("يطيع الله ورسوله", "obeys Allah & His Messenger"), 12, C.goldSoft);
    const hrt = D.heart(s, 190, 128, 0.75, C.rose);
    const fearTag = K.tag(s, 190, 98, L("يخشى الله", "fears Allah"), 12, "#f7cdd8");
    const shd = D.shield(s, 246, 186, 0.8);
    const mindTag = K.tag(s, 246, 132, L("يتّقيه", "mindful of Him"), 12, C.teal);
    const smokes = [D.smoke(s, 360, 150, 0.6, "#7a7296"), D.smoke(s, 384, 196, 0.55, "#7a7296")];
    const win = K.pill(s, 300, 110, L("أولئك هم الفائزون", "those are the winners"), { size: 14, color: C.goldSoft, stroke: C.gold });
    K.alive(s, m, garden.children[0], garden.children[1]);

    B(0);
    D.drawIn(tl, road, 1.1, "<");
    fadeIn(tl, m, "<");
    tl.from(gate, { opacity: 0, duration: 0.5 }, "<0.3")
      .to(m, { x: 70, duration: 1.4, ease: "power1.inOut" }, ">")
      .from(obey, { opacity: 0, duration: 0.3 }, "<0.3");
    B(1);
    // fear of Allah: he bows his head, and a heart glows above him
    K.act(tl, m, "droop", "<");
    K.act(tl, hrt, "popIn", "<0.2", { fy: 0.5 });
    tl.from(fearTag, { opacity: 0, duration: 0.3 }, "<0.2")
      .to(hrt, { scale: 1.15, transformOrigin: "50% 50%", duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, ">");
    B(2);
    tl.to([hrt, fearTag], { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, m, "lift", "<");
    K.act(tl, shd, "popIn", "<0.1", { fy: 0.5 });
    tl.from(mindTag, { opacity: 0, duration: 0.3 }, "<0.2")
      .from(smokes, { opacity: 0, duration: 0.4 }, "<")
      // the dark smoke drifts at him and breaks on the shield of mindfulness
      .to(smokes, { x: (i) => [-90, -110][i], y: (i) => [34, -6][i], duration: 0.8, ease: "power1.in", stagger: 0.15 }, ">");
    K.act(tl, shd, "wobble", ">-0.1", { deg: 6 });
    tl.to(smokes, { opacity: 0, scale: 1.6, transformOrigin: "50% 50%", duration: 0.5 }, "<");
    B(3);
    tl.to([shd, mindTag, obey], { opacity: 0, duration: 0.3 }, "<")
      .to(m, { x: 264, duration: 1.6, ease: "power1.inOut" }, "<0.1")
      .to(gate.leafL, { scaleX: 0.1, transformOrigin: "0% 50%", duration: 0.8 }, ">-0.6")
      .to(gate.leafR, { scaleX: 0.1, transformOrigin: "100% 50%", duration: 0.8 }, "<")
      .to(garden, { opacity: 1, duration: 0.6 }, "<0.3");
    K.act(tl, win, "popIn", "<", { fy: 0.5 });
    K.sparkle(s, tl, 462, 150, ">-0.2", { n: 9 });
  };

  // 24:53 — strong oaths, but they would not go out; obedience is known
  A.emptyOaths = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: GROUND, seed: 53 });
    const B = K.beats(s, tl, ctx, [
      [1, 4, "They swear by Allah their strongest oaths"],
      [5, 7, "that if you ordered them, they would go out"],
      [8, 10, "Say, \"Do not swear\""],
      [11, 12, "your obedience is known — in words only"],
      [13, 17, "Allah is fully aware of what you do"],
    ]);
    const bm = K.beam(s, 186, 60, GROUND, 90, 230, 0.2);
    const men = [130, 186, 242].map((x, i) => man(s, x, 0.8, HYP[i], { cap: "#cfc8dc" }));
    const pos = [[158, 96], [294, 96], [208, 138]];
    const b1 = K.darkBubble(s, ...pos[0], 120, L("نُقسم بالله!", "We swear by Allah!"));
    const b2 = K.darkBubble(s, ...pos[1], 90, L("والله!", "By Allah!"));
    const b3 = K.darkBubble(s, ...pos[2], 120, L("سنخرج!", "We'll go out!"));
    const bubs = [b1, b2, b3];
    const gate = D.archDoor(s, 452, GROUND, 66, 120);
    const gTag = K.tag(s, 452, 96, L("لو أُمروا بالخروج", "if ordered to go out"), 12, C.goldSoft);
    const xs = pos.map(([x, y]) => K.mark(s, x, y - 2, false, 0.95));
    const dusts = pos.map(([x, y]) => K.dust(s, x, y, "#8f86b0", 10));
    const dont = K.pill(s, 300, 112, L("لا تُقسموا!", "Do not swear!"), { size: 14, color: "#ffb3a6", stroke: C.red, fill: "rgba(60,10,14,.8)" });
    const words = K.pill(s, 190, 118, L("طاعتهم كلام فقط", "their obedience: words only"), { size: 13, color: "#d9cbff", stroke: "#7a6aa8" });
    const stay = K.tag(s, 186, 252, L("لم يخرجوا", "they did not go"), 12, "#cbbfe6");
    const aware = K.pill(s, 300, 118, L("الله خبير بما تعملون", "Allah is aware of what you do"), { size: 13.5, color: C.goldSoft });
    gsap.set(bm, { opacity: 0 });
    K.alive(s, men);

    B(0);
    fadeIn(tl, men, "<", 0.15);
    K.act(tl, b1, "popIn", ">-0.1", { fy: 1 });
    K.act(tl, b2, "popIn", ">", { fy: 1 });
    // the oaths swell up, big and loud
    tl.to([b1, b2], { scale: 1.12, transformOrigin: "50% 100%", duration: 0.8, ease: "sine.inOut" }, ">");
    B(1);
    tl.from([gate, gTag], { opacity: 0, duration: 0.4 }, "<")
      .to(gate.leafL, { scaleX: 0.1, transformOrigin: "0% 50%", duration: 0.8 }, ">")
      .to(gate.leafR, { scaleX: 0.1, transformOrigin: "100% 50%", duration: 0.8 }, "<");
    K.act(tl, b3, "popIn", "<0.2", { fy: 1 });
    B(2);
    K.act(tl, dont, "popIn", "<", { fy: 0.5 });
    xs.forEach((x, i) => K.act(tl, x, "popIn", i ? ">-0.2" : "<0.3", { fy: 0.5 }));
    tl.to(bubs.concat(xs), { opacity: 0, duration: 0.15, stagger: 0.1 }, ">0.2");
    dusts.forEach((d, i) => K.dustOut(tl, d, `<${i ? 0.1 : 0}`, 34));
    B(3);
    // the gate stays open, but nobody goes out
    tl.to(dont, { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, words, "popIn", "<0.2", { fy: 0.5 });
    tl.from(stay, { opacity: 0, duration: 0.4 }, "<0.3")
      .to(gate.back, { opacity: 0.6, duration: 0.5, yoyo: true, repeat: 1 }, "<");
    B(4);
    tl.to(words, { opacity: 0, duration: 0.3 }, "<")
      .to(bm, { opacity: 1, duration: 0.9 }, "<");
    K.act(tl, aware, "popIn", "<0.3", { fy: 0.5 });
  };

  // 24:54 — obey; each carries his own duty; the Messenger's duty is clear delivery
  A.delivery = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: GROUND, seed: 54 });
    const B = K.beats(s, tl, ctx, [
      [1, 5, "Say, \"Obey Allah and obey the Messenger\""],
      [6, 7, "but if you turn away"],
      [8, 11, "he is only responsible for his duty"],
      [12, 14, "and you for yours"],
      [15, 17, "if you obey him, you will be guided"],
      [18, 23, "the Messenger's duty is only to convey clearly"],
    ]);
    // the message: a lit arch and a scroll that travels out to the people
    const bm = K.beam(s, 120, 60, GROUND, 24, 120, 0.22);
    const ar = arch(s, 120, 66, 106);
    const sc = D.scroll(s, 120, 182, 0.7);
    const scTag = K.tag(s, 120, 252, L("الرسالة", "the message"), 12, C.goldSoft);
    const road = callLine(s, "M160 160 Q270 104 392 140");
    const w = woman(s, 360, 0.86, "#4f6f9a", { scarf: "#c9d6ea" });
    const m = man(s, 440, 0.86, HYP[0], { cap: "#cfc8dc" });
    const obey = K.tag(s, 280, 100, L("أطيعوا الله والرسول", "obey Allah & the Messenger"), 12, C.goldSoft);
    const away = K.tag(s, 470, 252, L("تولّى", "turned away"), 12, "#cbbfe6");
    const s1 = sack(s, 180, GROUND, 0.85, "#d3a24a");
    const s1Tag = K.tag(s, 134, 92, L("عليه: البلاغ", "his duty: to convey"), 12, C.goldSoft);
    const s2 = sack(s, 402, GROUND, 0.85, "#a08ccc");
    const s2Tag = K.tag(s, 410, 100, L("عليكم: الطاعة", "your duty: to obey"), 12, "#d9cbff");
    const lightW = K.beam(s, 360, 60, GROUND, 20, 90, 0.26);
    gsap.set(lightW, { opacity: 0 });
    const guided = K.tag(s, 350, 252, L("اهتدت", "guided"), 12, C.goldSoft);
    const done = K.pill(s, 300, 112, L("على الرسول البلاغ المبين", "his duty: to convey clearly"), { size: 13, color: C.teal, stroke: C.teal });
    const ok = K.mark(s, 392, 150, true, 1);
    K.alive(s, w, m, ar);

    B(0);
    tl.from([bm, ar], { opacity: 0, duration: 0.6 }, "<");
    K.act(tl, sc, "popIn", "<0.2", { fy: 0.5 });
    tl.from(scTag, { opacity: 0, duration: 0.3 }, "<0.3");
    fadeIn(tl, [w, m], "<", 0.2);
    D.drawIn(tl, road, 1, ">");
    // the message travels out to the people
    tl.to(sc, { x: 272, y: -42, duration: 1.2, ease: "sine.inOut" }, "<0.2")
      .from(obey, { opacity: 0, duration: 0.3 }, "<0.4");
    B(1);
    tl.to(obey, { opacity: 0, duration: 0.3 }, "<");
    turnAway(tl, m, "<", 30, 1.2);
    tl.from(away, { opacity: 0, duration: 0.3 }, ">-0.3");
    B(2);
    K.act(tl, s1, "dropIn", "<", { h: 50 });
    tl.from(s1Tag, { opacity: 0, duration: 0.3 }, "<0.3");
    B(3);
    K.act(tl, s2, "dropIn", "<", { h: 50 });
    tl.from(s2Tag, { opacity: 0, duration: 0.3 }, "<0.3");
    B(4);
    // she obeys: light falls on her and her path
    tl.to(lightW, { opacity: 1, duration: 0.8 }, "<")
      .to(w.robe, { fill: "#5f86b5", duration: 0.6 }, "<");
    K.sparkle(s, tl, 360, 140, "<0.3", { n: 7 });
    tl.from(guided, { opacity: 0, duration: 0.3 }, "<0.2");
    B(5);
    tl.to([s1Tag, s2Tag], { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, done, "popIn", "<0.2", { fy: 0.5 });
    K.act(tl, ok, "popIn", ">", { fy: 0.5 });
    tl.to(road, { stroke: C.teal, duration: 0.5 }, "<");
  };

  // 24:55 — the promise: succession, an established religion, security after fear
  A.promise = (s, tl, o, ctx) => {
    const bd = K.backdrop(s, "storm", { y: GROUND, seed: 55 });
    const dawn = D.sky(s, "Dawn");
    bd.sky.after(dawn);
    gsap.set(dawn, { opacity: 0 });
    const B = K.beats(s, tl, ctx, [
      [1, 7, "Allah has promised those who believe and do good"],
      [8, 15, "to make them successors in the land, as He did those before them"],
      [16, 21, "to establish for them their religion He chose for them"],
      [22, 26, "and to replace their fear with security"],
      [27, 31, "they worship Me, associating nothing with Me"],
      [32, 38, "whoever disbelieves after that — they are the defiantly disobedient"],
    ]);
    const cl = D.g(s);
    [150, 300, 450].forEach((x, i) => D.cloud(cl, x, 94 + (i % 2) * 8, 0.85, "#5b5f80"));
    const looks = [["man", "#9d917e"], ["woman", "#4f6f9a"], ["man", "#b8d0c8"], ["woman", "#7a5a8e"], ["man", "#e0c38c"]];
    const ppl = looks.map(([kind, color], i) => D.person(s, 96 + i * 44, GROUND, 0.64, { kind, color }));
    // at first they are afraid: hands drawn in to the chest
    ppl.forEach((p) => { gsap.set(p.armL, { rotation: -50, transformOrigin: "50% 6%" }); gsap.set(p.armR, { rotation: 50, transformOrigin: "50% 6%" }); });
    const deeds = D.g(s);
    [118, 162, 206, 250].forEach((x, i) => D.flower(deeds, x, 240, 0.3, i % 2 ? "#f6dfa4" : "#f2a7c3"));
    const vow = K.pill(s, 186, 124, L("وعد الله", "Allah's promise"), { size: 15, color: C.goldSoft, stroke: C.gold });
    const ghosts = D.g(s);
    [326, 386].forEach((x) => D.house(ghosts, x, GROUND, 0.5, { wall: "#8a7a9a" }));
    gsap.set(ghosts, { opacity: 0 });
    const ghostTag = K.tag(s, 356, 150, L("الذين من قبلهم", "those before them"), 12, "#a9a3c4");
    const town = D.g(s);
    const hs = [326, 386].map((x) => D.house(town, x, GROUND, 0.5));
    const succTag = K.tag(s, 356, 252, L("خلفاء في الأرض", "successors in the land"), 12, C.goldSoft);
    const mq = D.mosque(s, 456, GROUND, 0.5, "#6a5590");
    const mqTag = K.tag(s, 466, 146, L("دين ممكَّن", "religion established"), 12, C.goldSoft);
    const safe = K.pill(s, 300, 108, L("من الخوف إلى الأمن", "from fear to security"), { size: 14, color: C.teal, stroke: C.teal });
    const shd = D.shield(s, 186, 146, 0.8);
    const one = K.pill(s, 300, 108, L("يعبدون الله وحده", "they worship Allah alone"), { size: 14, color: C.goldSoft, stroke: C.gold });
    const light = K.beam(s, 186, 60, GROUND, 60, 240, 0.18);
    gsap.set(light, { opacity: 0 });
    const fasiq = K.pill(s, 170, 140, L("الفاسقون", "the defiantly disobedient"), { size: 12.5, color: "#ffb3a6", stroke: C.red, fill: "rgba(60,10,14,.8)" });
    K.alive(s, ppl, cl.children);

    B(0);
    tl.from(cl, { opacity: 0, duration: 0.5 }, "<");
    fadeIn(tl, ppl, "<", 0.12);
    tl.from(D.kids(deeds), { opacity: 0, scale: 0, transformOrigin: "50% 100%", stagger: 0.15, duration: 0.4, ease: "back.out(2)" }, ">-0.1");
    K.act(tl, vow, "popIn", "<", { fy: 0.5 });
    B(1);
    tl.to(vow, { opacity: 0, duration: 0.3 }, "<")
      .to(ghosts, { opacity: 0.6, duration: 0.5 }, "<")
      .from(ghostTag, { opacity: 0, duration: 0.3 }, "<0.2")
      .to([ghosts, ghostTag], { opacity: 0, duration: 0.4 }, ">0.8")
      .from(hs, { opacity: 0, scaleY: 0, transformOrigin: "50% 100%", stagger: 0.2, duration: 0.5, ease: "back.out(1.6)" }, "<")
      .to(hs.map((h) => h.win), { opacity: 1, duration: 0.4, stagger: 0.15 }, ">")
      .from(succTag, { opacity: 0, duration: 0.3 }, "<");
    B(2);
    tl.from(mq, { opacity: 0, scaleY: 0, transformOrigin: "50% 100%", duration: 0.9, ease: "power2.out" }, "<")
      .to(D.kids(mq.windows), { opacity: 1, stagger: 0.1, duration: 0.3 }, ">")
      .from(mqTag, { opacity: 0, duration: 0.3 }, "<");
    B(3);
    // the storm clears to a calm dawn and they lower their hands, safe
    tl.to(D.kids(cl), { opacity: 0, y: -40, stagger: 0.15, duration: 0.9 }, "<")
      .to(dawn, { opacity: 1, duration: 1.2 }, "<")
      .to(ppl.flatMap((p) => [p.armL, p.armR]), { rotation: 0, duration: 0.8, ease: "power2.inOut" }, "<0.3");
    K.act(tl, shd, "popIn", "<0.2", { fy: 0.5 });
    K.act(tl, safe, "popIn", "<0.2", { fy: 0.5 });
    B(4);
    tl.to([safe, shd], { opacity: 0, duration: 0.3 }, "<")
      .to(light, { opacity: 1, duration: 0.8 }, "<");
    K.act(tl, one, "popIn", "<0.2", { fy: 0.5 });
    // worship: heads bowed together, calmly
    tl.to(ppl.map((p) => p.head), { rotation: (i) => (i % 2 ? -14 : 14), y: 3, transformOrigin: "50% 100%", duration: 0.8, ease: "power2.inOut" }, "<");
    B(5);
    tl.to([one, light], { opacity: 0, duration: 0.3 }, "<")
      .to(ppl.slice(1).map((p) => p.head), { rotation: 0, y: 0, duration: 0.5 }, "<")
      .to(ppl[0].head, { rotation: 0, y: 0, duration: 0.3 }, "<");
    turnAway(tl, ppl[0], "<0.2");
    K.act(tl, fasiq, "popIn", ">-0.2", { fy: 0.5 });
  };

  // 24:56 — prayer, zakah, obedience: that you may receive mercy
  A.prayerZakah = (s, tl, o, ctx) => {
    K.backdrop(s, "dusk", { y: GROUND, seed: 56 });
    const B = K.beats(s, tl, ctx, [
      [1, 2, "Establish the prayer"],
      [3, 4, "and give the zakah"],
      [5, 6, "and obey the Messenger"],
      [7, 8, "so that you may receive mercy"],
    ]);
    const mq = D.mosque(s, 128, GROUND, 0.55, "#5d4c80");
    const pray = [man(s, 206, 0.74, "#d9ccae"), man(s, 256, 0.74, "#b8d0c8")];
    const prTag = K.tag(s, 190, 252, L("الصلاة", "prayer"), 12, C.goldSoft);
    const giver = man(s, 346, 0.82, "#e0c38c");
    const taker = woman(s, 452, 0.82, "#7a5a8e");
    const bag = sack(s, 368, 218, 0.72, "#d3a24a");
    const zTag = K.tag(s, 400, 252, L("الزكاة", "zakah"), 12, C.goldSoft);
    const bm = K.beam(s, 300, 60, GROUND, 40, 300, 0.2);
    const scr = D.scroll(s, 300, 104, 0.7);
    const obey = K.tag(s, 300, 140, L("وأطيعوا الرسول", "obey the Messenger"), 12, C.goldSoft);
    const rain = D.g(s);
    for (let i = 0; i < 26; i++) D.el("line", { x1: 80 + ((i * 47) % 440), y1: 70 + (i % 4) * 12, x2: 80 + ((i * 47) % 440), y2: 80 + (i % 4) * 12, stroke: C.goldSoft, "stroke-width": 2, "stroke-linecap": "round", opacity: 0 }, rain);
    const warm = D.glow(s, 300, 200, 300, "Gold", 0);
    const mercy = K.pill(s, 300, 112, L("رحمة الله", "Allah's mercy"), { size: 15, color: C.goldSoft, stroke: C.gold });
    gsap.set(bm, { opacity: 0 });
    K.alive(s, pray, giver, taker);
    const armsUp = (p) => [p.armL, p.armR];

    B(0);
    tl.from(mq, { opacity: 0, duration: 0.5 }, "<");
    fadeIn(tl, pray, "<0.2", 0.2);
    tl.to(D.kids(mq.windows), { opacity: 1, stagger: 0.12, duration: 0.3 }, ">")
      .from(prTag, { opacity: 0, duration: 0.3 }, "<")
      // takbir: both hands calmly raised, then folded at the chest
      .to(pray.flatMap(armsUp), { rotation: (i) => (i % 2 ? -150 : 150), transformOrigin: "50% 6%", duration: 0.9, ease: "power2.inOut" }, ">")
      .to(pray.flatMap(armsUp), { rotation: (i) => (i % 2 ? 50 : -50), duration: 0.9, ease: "power2.inOut" }, ">0.5");
    B(1);
    fadeIn(tl, [giver, taker], "<", 0.2);
    tl.from(bag, { opacity: 0, duration: 0.4 }, ">");
    // a calm giving gesture: the bag passes from his hand to hers
    K.act(tl, giver, "point", "<", { side: 1, deg: 60 });
    tl.to(bag, { x: 50, y: -4, duration: 1.1, ease: "sine.inOut" }, ">0.1");
    K.act(tl, taker, "point", "<0.5", { side: -1, deg: 50 });
    K.sparkle(s, tl, 420, 196, ">-0.1", { n: 6 });
    tl.from(zTag, { opacity: 0, duration: 0.3 }, "<");
    B(2);
    tl.to(bm, { opacity: 1, duration: 0.8 }, "<");
    K.act(tl, scr, "popIn", "<0.2", { fy: 0.5 });
    tl.from(obey, { opacity: 0, duration: 0.4 }, "<0.3");
    B(3);
    tl.to([scr, obey], { opacity: 0, duration: 0.3 }, "<")
      .to(rain.children, { opacity: 0.9, duration: 0.2, stagger: 0.03 }, "<")
      .to(rain.children, { y: 140, duration: 1.3, stagger: 0.03, ease: "none" }, "<")
      .to(rain.children, { opacity: 0, duration: 0.3, stagger: 0.03 }, "<1")
      .to(warm, { opacity: 0.4, duration: 1 }, "<");
    K.act(tl, mercy, "popIn", "<0.2", { fy: 0.5 });
  };

  // 24:57 — the disbelievers cannot escape Allah; their refuge is the Fire
  A.noEscape = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: GROUND, seed: 57 });
    const B = K.beats(s, tl, ctx, [
      [1, 7, "Never think the disbelievers can escape Allah on earth"],
      [8, 9, "their refuge is the Fire"],
      [10, 11, "and what a wretched destination"],
    ]);
    const wl = K.barrier(s, 92, GROUND, 140), wr = K.barrier(s, 508, GROUND, 140);
    const men = [250, 300, 350].map((x, i) => man(s, x, 0.8, ["#5c5470", "#4f4a5e", "#615a6e"][i], { cap: "#a9a3bd" }));
    const xl = K.mark(s, 92, 78, false, 1), xr = K.mark(s, 508, 78, false, 1);
    const noEsc = K.pill(s, 300, 112, L("لا يُعجزون الله في الأرض", "they cannot escape Allah"), { size: 13.5, color: C.goldSoft });
    const pit = D.g(s);
    D.glow(pit, 300, 300, 110, "Red", 0.9);
    [200, 245, 300, 355, 400].forEach((x, i) => flame(pit, x, 306, 0.95 + (i % 2) * 0.35));
    const fireTag = K.pill(s, 300, 250, L("النار", "the Fire"), { size: 14, color: "#ffb38a", stroke: C.red, fill: "rgba(60,10,14,.85)" });
    const st = K.stamp(s, 300, 138, L("بئس المصير", "WRETCHED END"), C.red, -8, 17);

    B(0);
    fadeIn(tl, men, "<", 0.12);
    // they set off to the ends of the earth, slowly and straight… and walls are already there
    tl.from([wl, wr], { opacity: 0, duration: 0.5 }, ">")
      .to(men[0], { x: -100, duration: 1.6, ease: "power1.inOut" }, "<")
      .to(men[2], { x: 100, duration: 1.6, ease: "power1.inOut" }, "<");
    K.act(tl, xl, "popIn", ">-0.1", { fy: 0.5 });
    K.act(tl, xr, "popIn", "<0.1", { fy: 0.5 });
    K.act(tl, noEsc, "popIn", "<0.2", { fy: 0.5 });
    B(1);
    // the Fire is only shown: the people do not move
    tl.to([xl, xr], { opacity: 0, duration: 0.3 }, "<")
      .from(pit, { opacity: 0, y: 30, duration: 0.8 }, "<")
      .to(D.kids(pit), { scaleY: 1.15, transformOrigin: "50% 100%", duration: 0.35, yoyo: true, repeat: 3, stagger: 0.07 }, ">")
      .from(fireTag, { opacity: 0, duration: 0.3 }, "<");
    B(2);
    tl.to(noEsc, { opacity: 0, duration: 0.3 }, "<");
    K.stampIn(tl, st, "<0.2");
  };

  // designed for the taller frame: everything important stays within x 60…540
  ["claimTurn", "turnAside", "ifTheirs", "sickHeart", "hearObey", "winners", "emptyOaths", "delivery", "promise", "prayerZakah", "noEscape"].forEach((n) => (A[n].tall = true));
})();
