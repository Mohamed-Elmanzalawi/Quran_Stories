// Chapter 6 (ayat 47–57): those who claim faith and turn away, the believers who hear and obey,
// the duty of the Messenger, and Allah's promise.
// People are only symbols: small lights (hypocrites lavender, believers as lanterns).
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;
  const LAV = "#d9cbff";

  // a group of small lights standing for people
  const crowd = (p, pts, fill = LAV, r = 5) => pts.map(([x, y]) => K.dot(p, x, y, r, fill));
  // turn lights grey (they lost their light)
  const greyOut = (tl, ds, pos, col = "#5a5470") =>
    tl.to(ds.map((d) => d.lastChild), { fill: col, duration: 0.6 }, pos).to(ds.map((d) => d.firstChild), { opacity: 0, duration: 0.6 }, "<");
  // the symbol of "the judgment of Allah and His Messenger": a lit book on its stand
  const judge = (p, x, y, s = 1) => {
    const grp = D.place(p, x, y, s);
    grp.glow = D.glow(grp.inner, 0, -50, 70, "Gold", 0.55);
    grp.stand = K.rahl(grp.inner, 0, 0, 1);
    return grp;
  };
  // a balance whose beam tilts around its centre (pans move up/down with it)
  const scales = (p, x, y, s = 1) => {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("rect", { x: -4, y: -96, width: 8, height: 96, fill: "url(#goldBar)" }, G);
    D.el("path", { d: "M-30 0 H30 L22 -9 H-22 Z", fill: C.gold }, G);
    D.el("circle", { cx: 0, cy: -101, r: 6, fill: C.goldSoft }, G);
    const bar = D.place(G, 0, -92);
    D.el("rect", { x: -84, y: -3, width: 168, height: 6, rx: 3, fill: C.gold }, bar.inner);
    const pan = (px) => {
      const pg = D.place(G, px, -92);
      D.el("path", { d: "M0 0 L-22 44 M0 0 L22 44", stroke: C.goldSoft, "stroke-width": 1.5 }, pg.inner);
      D.el("path", { d: "M-28 44 Q0 62 28 44 Z", fill: C.gold }, pg.inner);
      return pg;
    };
    grp.bar = bar; grp.L = pan(-80); grp.R = pan(80);
    // deg > 0: right pan goes down
    grp.tilt = (tl, deg, pos, dur = 0.6, ease = "sine.inOut") => {
      const dy = 80 * Math.sin((deg * Math.PI) / 180);
      tl.to(bar, { rotation: deg, transformOrigin: "50% 50%", duration: dur, ease }, pos)
        .to(grp.L, { y: -dy, duration: dur, ease }, "<")
        .to(grp.R, { y: dy, duration: dur, ease }, "<");
    };
    return grp;
  };
  const sack = (p, x, y, s = 1, fill = "#b98a52") => {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-20 0 Q-28 -24 -10 -32 L-14 -40 H14 L10 -32 Q28 -24 20 0 Z", fill, stroke: "#6b4a2b", "stroke-width": 1.5 }, G);
    D.el("path", { d: "M-11 -33 H11", stroke: "#6b4a2b", "stroke-width": 3 }, G);
    return grp;
  };
  const thorns = (p, x, y = 232) =>
    D.el("path", { d: `M${x - 16} ${y} l4 -14 l4 10 l4 -18 l4 14 l4 -12 l4 16 l4 -10 l4 14 Z`, fill: "#7a2a3a", stroke: "#a8455a", "stroke-width": 1 }, p);
  const flame = (p, x, y, s = 1) => {
    const grp = D.place(p, x, y, s);
    D.el("path", { d: "M0 0 Q-16 -22 0 -50 Q16 -22 0 0 Z", fill: "#e8613a" }, grp.inner);
    D.el("path", { d: "M0 0 Q-8 -14 0 -30 Q8 -14 0 0 Z", fill: "#ffc36b" }, grp.inner);
    return grp;
  };

  // 24:47 — "we believe and obey", then a party turns away
  A.claimTurn = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 30, 130, 47); K.ground(s, "#121a3f", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 5, "They say, \"We believe in Allah and the Messenger, and we obey\""],
      [6, 12, "then a party of them turns away after that"],
      [13, 15, "those are not believers"],
    ]);
    const jd = judge(s, 485, 238, 0.9);
    const jTag = K.tag(s, 485, 132, L("أمر الله ورسوله", "Allah & His Messenger's command"), 11, C.goldSoft);
    const pts = [[170, 222], [200, 208], [230, 222], [260, 208], [290, 222], [320, 208], [185, 236], [275, 236]];
    const ds = crowd(s, pts);
    const bub = D.bubble(s, 245, 160, 150, L("آمنّا وأطعنا!", "We believe & obey!"));
    const crack = D.el("path", { d: "M215 150 l9 8 l-7 6 l11 8", stroke: "#0d0a18", "stroke-width": 2.5, fill: "none" }, s);
    const turners = [ds[0], ds[2], ds[4], ds[6]];
    const trail = D.el("path", { d: "M160 228 H40", stroke: LAV, "stroke-width": 2, "stroke-dasharray": "3 7", fill: "none", opacity: 0.6 }, s);
    const awayTag = K.tag(s, 80, 205, L("تولّوا", "turned away"), 12, LAV);
    const st = K.stamp(s, 92, 128, L("ليسوا مؤمنين", "NOT BELIEVERS"), C.red, -8, 13);

    B(0);
    tl.from(jd, { opacity: 0, duration: 0.5 }, "<")
      .from(jTag, { opacity: 0, duration: 0.4 }, "<0.2")
      .from(ds, { opacity: 0, scale: 0.2, transformOrigin: "50% 50%", stagger: 0.07, duration: 0.35 }, "<")
      .from(bub, { opacity: 0, scale: 0.4, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out(2)" }, ">0.1")
      .to(ds, { x: 14, duration: 0.6, ease: "sine.inOut" }, ">");
    B(1);
    tl.from(crack, { opacity: 0, duration: 0.2 }, "<")
      .to(bub, { opacity: 0.35, duration: 0.6 }, "<0.2")
      .to(crack, { opacity: 0.35, duration: 0.6 }, "<");
    D.drawIn(tl, trail, 1.4, "<0.2");
    tl.to(turners, { x: (i) => -110 - i * 22, y: (i) => [6, 6, 6, -8][i], duration: 1.6, stagger: 0.12, ease: "power1.inOut" }, "<")
      .from(awayTag, { opacity: 0, duration: 0.4 }, ">-0.4");
    B(2);
    greyOut(tl, turners, "<");
    K.stampIn(tl, st, ">-0.2");
    K.lesson(s, tl, L("القول وحده لا يكفي بلا طاعة", "Words alone are not enough without obedience"), ">0.3");
  };

  // 24:48 — called to the judgment of Allah and His Messenger, a party turns aside
  A.turnAside = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 30, 130, 48); K.ground(s, "#121a3f", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 7, "When they are called to Allah and His Messenger to judge between them"],
      [8, 11, "at once a party of them turns aside"],
    ]);
    const a = crowd(s, [[190, 214], [215, 226], [215, 202]]);
    const b = crowd(s, [[330, 214], [305, 226], [305, 202]], "#bfe3f5");
    const bA = K.darkBubble(s, 190, 160, 70, L("حقّي!", "Mine!"), { size: 13 });
    const bB = K.darkBubble(s, 330, 160, 70, L("بل حقّي!", "No, mine!"), { size: 13 });
    const zig = D.el("path", { d: "M232 214 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8", stroke: C.red, "stroke-width": 2.5, fill: "none" }, s);
    const jd = judge(s, 490, 238, 0.85);
    const jTag = K.tag(s, 490, 138, L("حكم الله ورسوله", "Allah & His Messenger's judgment"), 11, C.goldSoft);
    const call = D.el("path", { d: "M460 220 Q390 190 250 196", stroke: C.gold, "stroke-width": 2.5, "stroke-dasharray": "6 6", fill: "none" }, s);
    const callTag = K.tag(s, 395, 182, L("دُعوا إليه", "called to it"), 12, C.goldSoft);
    const no = K.mark(s, 95, 170, false, 0.9);
    const awayTag = K.tag(s, 95, 205, L("معرضون", "turning aside"), 12, "#ff9b8f");

    B(0);
    tl.from([...a, ...b], { opacity: 0, scale: 0.2, transformOrigin: "50% 50%", stagger: 0.06, duration: 0.3 }, "<")
      .from([bA, bB], { opacity: 0, scale: 0.4, transformOrigin: "50% 100%", stagger: 0.3, duration: 0.4, ease: "back.out(2)" }, ">")
      .from(zig, { opacity: 0, duration: 0.2, repeat: 3, yoyo: true }, ">")
      .from(jd, { opacity: 0, duration: 0.5 }, ">")
      .from(jTag, { opacity: 0, duration: 0.4 }, "<0.2")
      .to(jd.glow, { attr: { r: 95 }, duration: 0.6 }, "<");
    D.drawIn(tl, call, 1, ">-0.2");
    tl.from(callTag, { opacity: 0, duration: 0.3 }, ">-0.3");
    B(1);
    tl.to([bA, bB, zig], { opacity: 0, duration: 0.3 }, "<")
      .to(a, { x: -110, duration: 1.4, stagger: 0.1, ease: "power1.inOut" }, "<0.2")
      .to(b, { x: 40, duration: 1.2, stagger: 0.1, ease: "power1.inOut" }, "<");
    greyOut(tl, a, ">-0.3");
    K.pop(tl, no, "<");
    tl.from(awayTag, { opacity: 0, duration: 0.3 }, "<0.2");
    K.lesson(s, tl, L("مع أن حكم الله هو الحق", "even though Allah's judgment is the truth"), ">0.3");
  };

  // 24:49 — but when the right is on their side, they come eagerly
  A.ifTheirs = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 30, 130, 49); K.ground(s, "#121a3f", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 4, "But if the right is on their side"],
      [5, 7, "they come to him readily obeying"],
    ]);
    const sc = scales(s, 340, 236, 0.9);
    const scTag = K.tag(s, 340, 132, L("الحكم بالحق", "a true judgment"), 12, C.goldSoft);
    const theirs = K.dot(sc.L.inner, 0, 38, 7, LAV);
    const okTag = K.tag(s, 200, 150, L("الحق لهم", "the right is theirs"), 12, C.teal);
    const ok = K.mark(s, 268, 160, true, 0.85);
    const ds = crowd(s, [[60, 222], [80, 210], [100, 224], [70, 236]]);
    gsap.set(ds.map((d) => d.lastChild), { fill: "#5a5470" });
    gsap.set(ds.map((d) => d.firstChild), { opacity: 0 });
    const rush = K.tag(s, 120, 192, L("مُذعنين مسرعين", "rushing to obey"), 13, LAV);

    B(0);
    tl.from(ds, { opacity: 0, duration: 0.4 }, "<")
      .from(sc, { opacity: 0, y: 10, duration: 0.5 }, "<")
      .from(scTag, { opacity: 0, duration: 0.4 }, "<0.2")
      .from(theirs, { opacity: 0, scale: 0, transformOrigin: "50% 50%", duration: 0.4 }, ">");
    sc.tilt(tl, -14, ">0.1", 0.8, "back.out(1.6)");
    K.pop(tl, ok, ">-0.2");
    tl.from(okTag, { opacity: 0, duration: 0.3 }, "<");
    B(1);
    tl.to(ds.map((d) => d.lastChild), { fill: LAV, duration: 0.3 }, "<")
      .to(ds.map((d) => d.firstChild), { opacity: 0.7, duration: 0.3 }, "<")
      .to(ds, { x: 140, duration: 0.8, stagger: 0.08, ease: "back.out(1.5)" }, "<0.2")
      .to(ds, { y: -10, duration: 0.18, yoyo: true, repeat: 3, stagger: 0.05 }, ">")
      .from(rush, { opacity: 0, duration: 0.3 }, "<");
    K.lesson(s, tl, L("يقبلون الحكم إذا كان لصالحهم فقط", "They accept the ruling only when it favours them"), ">0.3");
  };

  // 24:50 — disease in the heart? doubt? fear of injustice? No — they are the wrongdoers
  A.sickHeart = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 30, 140, 50); K.ground(s, "#121a3f", 240);
    const B = K.beats(s, tl, ctx, [
      [1, 3, "Is there a disease in their hearts?"],
      [4, 5, "Or do they doubt?"],
      [6, 12, "Or fear that Allah and His Messenger would wrong them?"],
      [13, 16, "No — they themselves are the wrongdoers"],
    ]);
    const h = D.heart(s, 190, 160, 2.1, "#9a6a7a");
    const spots = D.g(h.inner);
    [[-10, -6, 5], [8, 2, 4], [-2, 8, 3], [12, -12, 3]].forEach(([x, y, r]) => D.el("circle", { cx: x, cy: y, r, fill: "#3a2a3a" }, spots));
    const sick = K.tag(s, 190, 222, L("مرض النفاق", "the disease of hypocrisy"), 12, "#e6b8c6");
    const qs = D.g(s);
    [[100, 110], [86, 165], [282, 110], [296, 165]].forEach(([x, y]) => D.text(qs, x, y, "?", 28, LAV));
    const doubt = K.tag(s, 190, 82, L("شكّ", "doubt"), 14, LAV);
    const sc = scales(s, 455, 236, 0.75);
    const fear = K.tag(s, 455, 140, L("يخافون الظلم؟", "fear of injustice?"), 12, "#cdbf9c");
    const just = K.pill(s, 455, 262, L("حكم الله عدل", "Allah's judgment is just"), { size: 12.5, color: C.teal, stroke: C.teal });
    const ok = K.mark(s, 520, 140, true, 0.8);
    const st = K.stamp(s, 190, 160, L("هم الظالمون", "THE WRONGDOERS"), C.red, -10, 16);

    B(0);
    K.pop(tl, h, "<");
    tl.from(spots.children, { scale: 0, transformOrigin: "50% 50%", stagger: 0.2, duration: 0.4 }, ">")
      .from(sick, { opacity: 0, duration: 0.4 }, "<")
      .to(h, { scale: 0.93, transformOrigin: "50% 50%", duration: 0.22, repeat: 3, yoyo: true }, ">");
    B(1);
    tl.from(qs.children, { opacity: 0, y: 14, stagger: 0.18, duration: 0.4 }, "<")
      .from(doubt, { opacity: 0, duration: 0.3 }, "<0.3")
      .to(qs.children, { y: -6, duration: 0.5, yoyo: true, repeat: 1, stagger: 0.1, ease: "sine.inOut" }, ">");
    B(2);
    tl.from(sc, { opacity: 0, duration: 0.5 }, "<")
      .from(fear, { opacity: 0, duration: 0.4 }, "<0.2");
    sc.tilt(tl, 10, ">", 0.5);
    sc.tilt(tl, -10, ">", 0.6);
    sc.tilt(tl, 0, ">", 0.6, "back.out(2)");
    tl.to(fear, { opacity: 0, duration: 0.3 }, ">");
    K.pop(tl, ok, "<");
    tl.from(just, { opacity: 0, y: 8, duration: 0.4 }, "<0.1");
    B(3);
    tl.to([qs, doubt], { opacity: 0, duration: 0.4 }, "<");
    K.stampIn(tl, st, "<0.2");
  };

  // 24:51 — the believers' answer: "we hear and we obey"
  A.hearObey = (s, tl, o, ctx) => {
    D.sky(s, "Dawn"); D.stars(s, 15, 70, 51); K.ground(s, "#1f2a3a", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 4, "The only words of the believers"],
      [5, 11, "when called to Allah and His Messenger to judge between them"],
      [12, 15, "are to say, \"We hear and we obey\""],
      [16, 18, "those are the successful"],
    ]);
    const jd = judge(s, 490, 238, 0.85);
    const jTag = K.tag(s, 490, 138, L("حكم الله ورسوله", "Allah & His Messenger's judgment"), 11, C.goldSoft);
    const row = D.g(s);
    [60, 95, 130, 165, 200].forEach((x, i) => D.lantern(row, x, 212 - (i % 2) * 8, 0.42));
    const bTag = K.tag(s, 130, 262, L("المؤمنون", "the believers"), 12, C.goldSoft);
    const call = D.el("path", { d: "M460 220 Q350 190 225 200", stroke: C.gold, "stroke-width": 2.5, "stroke-dasharray": "6 6", fill: "none" }, s);
    const bub = D.bubble(s, 150, 150, 150, L("سمعنا وأطعنا", "We hear and we obey"), { fill: "#1f3b3a", stroke: C.teal, color: "#dff5ef" });
    const ok = K.mark(s, 240, 142, true, 0.8);
    const blooms = D.g(s);
    [200, 240, 280, 320, 360].forEach((x, i) => D.flower(blooms, x, 222, 0.42, i % 2 ? "#f6dfa4" : "#f2a7c3"));
    const win = K.pill(s, 280, 112, L("المفلحون", "the successful"), { size: 15, color: C.goldSoft, stroke: C.gold });

    B(0);
    tl.from(D.kids(row), { opacity: 0, y: 10, stagger: 0.12, duration: 0.4 }, "<")
      .from(bTag, { opacity: 0, duration: 0.4 }, "<0.3");
    B(1);
    tl.from(jd, { opacity: 0, duration: 0.5 }, "<")
      .from(jTag, { opacity: 0, duration: 0.4 }, "<0.2")
      .to(jd.glow, { attr: { r: 95 }, duration: 0.6 }, "<");
    D.drawIn(tl, call, 1.1, ">-0.2");
    B(2);
    tl.from(bub, { opacity: 0, scale: 0.4, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out(2)" }, "<");
    K.pop(tl, ok, ">");
    tl.to(D.kids(row), { x: 150, duration: 1.6, stagger: 0.08, ease: "power1.inOut" }, ">0.1")
      .to([bub, ok], { x: 150, duration: 1.6, ease: "power1.inOut" }, "<")
      .to(bTag, { x: 150, duration: 1.6, ease: "power1.inOut" }, "<")
      .to(call, { opacity: 0.25, duration: 0.6 }, "<");
    B(3);
    tl.to([bub, ok], { opacity: 0, duration: 0.3 }, "<")
      .from(D.kids(blooms), { opacity: 0, scale: 0, transformOrigin: "50% 100%", stagger: 0.12, duration: 0.45, ease: "back.out(2)" }, "<")
      .to(row.querySelectorAll("circle"), { attr: { r: 70 }, duration: 0.6 }, "<")
      .from(win, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, "<0.3");
  };

  // 24:52 — obedience, fear of Allah and mindfulness lead to the winners' garden
  A.winners = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 40, 140, 52); K.ground(s, "#121a3f", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 4, "Whoever obeys Allah and His Messenger"],
      [5, 6, "and fears Allah"],
      [7, 7, "and is mindful of Him"],
      [8, 10, "those are the winners"],
    ]);
    const garden = D.g(s);
    [500, 548].forEach((x) => D.tree(garden, x, 236, 0.5, "green"));
    gsap.set(garden, { opacity: 0 });
    const gate = D.archDoor(s, 520, 236, 64, 116);
    const road = D.el("path", { d: "M30 238 H486", stroke: C.gold, "stroke-width": 4, "stroke-linecap": "round", fill: "none" }, s);
    const th1 = thorns(s, 200), th2 = thorns(s, 330);
    const fearTag = K.tag(s, 200, 262, L("يخشى الله", "fears Allah"), 12, "#ffb3a6");
    const smokes = [D.smoke(s, 300, 140, 0.5, "#3a3550"), D.smoke(s, 380, 150, 0.45, "#3a3550")];
    const trav = D.g(s);
    const lamp = D.lantern(trav, 50, 212, 0.5);
    const shd = D.shield(trav, 50, 206, 0.8);
    const obeyTag = K.tag(s, 95, 262, L("يطيع", "obeys"), 12, C.goldSoft);
    const mindTag = K.tag(s, 340, 262, L("يتّقيه", "mindful of Him"), 12, C.teal);
    const win = K.pill(s, 300, 112, L("الفائزون", "the winners"), { size: 15, color: C.goldSoft, stroke: C.gold });

    B(0);
    D.drawIn(tl, road, 1.1, "<");
    tl.from(lamp, { opacity: 0, y: -10, duration: 0.5 }, "<")
      .from(gate, { opacity: 0, duration: 0.5 }, "<0.3")
      .to(trav, { x: 90, duration: 1.2, ease: "power1.inOut" }, ">")
      .from(obeyTag, { opacity: 0, duration: 0.3 }, "<0.3");
    B(1);
    tl.from([th1, th2], { opacity: 0, scaleY: 0, transformOrigin: "50% 100%", stagger: 0.2, duration: 0.4 }, "<")
      .from(fearTag, { opacity: 0, duration: 0.3 }, "<0.3")
      .to(trav, { keyframes: [{ x: 150, y: -38, duration: 0.6, ease: "sine.out" }, { x: 210, y: 0, duration: 0.6, ease: "sine.in" }] }, ">");
    B(2);
    tl.from(shd, { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", duration: 0.45, ease: "back.out(2)" }, "<")
      .from(mindTag, { opacity: 0, duration: 0.3 }, "<0.2")
      .from(smokes, { opacity: 0, duration: 0.4 }, "<")
      .to(trav, { x: 300, duration: 1.4, ease: "power1.inOut" }, ">")
      .to(smokes, { x: (i) => [-34, -70][i], y: (i) => [36, 26][i], duration: 0.7, ease: "power1.in" }, "<")
      .to(smokes, { x: (i) => [10, 0][i], y: -30, opacity: 0, duration: 0.6, ease: "power2.out" }, ">");
    B(3);
    tl.to(trav, { x: 420, duration: 1.2, ease: "power1.inOut" }, "<")
      .to(gate.leafL, { scaleX: 0.1, transformOrigin: "0% 50%", duration: 0.8 }, ">-0.4")
      .to(gate.leafR, { scaleX: 0.1, transformOrigin: "100% 50%", duration: 0.8 }, "<")
      .to(garden, { opacity: 1, duration: 0.6 }, "<0.3")
      .from(win, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, "<");
  };

  // 24:53 — strong oaths, but they would not go out; obedience is known
  A.emptyOaths = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 30, 140, 53); K.ground(s, "#121a3f", 240);
    const B = K.beats(s, tl, ctx, [
      [1, 4, "They swear by Allah their strongest oaths"],
      [5, 7, "that if you ordered them, they would go out"],
      [8, 10, "Say, \"Do not swear\""],
      [11, 12, "your obedience is known — in words only"],
      [13, 17, "Allah is fully aware of what you do"],
    ]);
    const ds = crowd(s, [[130, 222], [160, 214], [190, 224], [220, 214], [150, 236], [205, 236]]);
    const b1 = K.darkBubble(s, 110, 120, 120, L("نقسم بالله!", "We swear by Allah!"));
    const b2 = K.darkBubble(s, 255, 106, 110, L("والله!", "By Allah!"));
    const b3 = K.darkBubble(s, 190, 172, 120, L("لنخرجنّ!", "We'll go out!"));
    const bubs = [b1, b2, b3];
    const gate = D.archDoor(s, 470, 240, 66, 120);
    const gTag = K.tag(s, 470, 96, L("لو أُمروا بالخروج", "if ordered to go out"), 12, C.goldSoft);
    const xs = D.g(s);
    [[110, 120], [255, 106], [190, 172]].forEach(([x, y]) => K.mark(xs, x + 52, y - 14, false, 0.75));
    const dusts = [[110, 120], [255, 106], [190, 172]].map(([x, y]) => K.dust(s, x, y, "#8f86b0", 10));
    const words = K.pill(s, 175, 150, L("طاعتهم بالكلام فقط", "their obedience: words only"), { size: 13, color: LAV, stroke: "#7a6aa8" });
    const bm = K.beam(s, 175, 56, 246, 90, 250, 0.16);
    s.insertBefore(bm, s.children[2]);
    const aware = K.pill(s, 360, 196, L("الله خبير بما تعملون", "Allah is aware of what you do"), { size: 13, color: C.goldSoft });

    B(0);
    tl.from(ds, { opacity: 0, stagger: 0.06, duration: 0.3 }, "<")
      .from([b1, b2], { opacity: 0, scale: 0.3, transformOrigin: "50% 100%", stagger: 0.3, duration: 0.4, ease: "back.out(2)" }, "<0.2")
      .to([b1, b2], { scale: 1.18, transformOrigin: "50% 100%", duration: 0.9, ease: "sine.inOut" }, ">");
    B(1);
    tl.from(gate, { opacity: 0, duration: 0.4 }, "<")
      .to(gate.leafL, { scaleX: 0.1, transformOrigin: "0% 50%", duration: 0.8 }, ">")
      .to(gate.leafR, { scaleX: 0.1, transformOrigin: "100% 50%", duration: 0.8 }, "<")
      .from(gTag, { opacity: 0, duration: 0.3 }, "<0.3")
      .from(b3, { opacity: 0, scale: 0.3, transformOrigin: "50% 100%", duration: 0.4, ease: "back.out(2)" }, "<0.2");
    B(2);
    tl.from(D.kids(xs), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", stagger: 0.15, duration: 0.35, ease: "back.out(2)" }, "<")
      .to(bubs, { opacity: 0, scale: 1.3, transformOrigin: "50% 50%", duration: 0.15, stagger: 0.15 }, ">0.2")
      .to(xs, { opacity: 0, duration: 0.3 }, "<");
    dusts.forEach((d, i) => K.dustOut(tl, d, `<${i ? 0.15 : 0}`, 34));
    B(3);
    tl.from(words, { opacity: 0, y: 8, duration: 0.5 }, "<")
      .to(ds, { x: 4, duration: 0.15, yoyo: true, repeat: 3 }, ">");
    B(4);
    tl.from(bm, { opacity: 0, duration: 0.8 }, "<")
      .to(words, { opacity: 0, duration: 0.3 }, "<")
      .from(aware, { opacity: 0, y: 8, duration: 0.5 }, "<0.3");
  };

  // 24:54 — obey; each carries his own duty; the Messenger's duty is clear delivery
  A.delivery = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 40, 120, 54); K.ground(s, "#141b40", 240);
    const B = K.beats(s, tl, ctx, [
      [1, 5, "Say, \"Obey Allah and obey the Messenger\""],
      [6, 7, "but if you turn away"],
      [8, 11, "he is only responsible for his duty"],
      [12, 14, "and you for yours"],
      [15, 17, "if you obey him, you will be guided"],
      [18, 23, "the Messenger's duty is only to convey clearly"],
    ]);
    const bm = K.beam(s, 80, 56, 200, 16, 100, 0.25);
    const sc = D.scroll(s, 80, 150, 0.9);
    const scTag = K.tag(s, 80, 190, L("الرسالة", "the message"), 12, C.goldSoft);
    const xs = [270, 350, 430, 510];
    const town = D.g(s);
    const hs = xs.map((x) => D.house(town, x, 240, 0.6));
    const road = D.el("path", { d: "M110 208 H530", stroke: C.gold, "stroke-width": 2, "stroke-dasharray": "5 7", fill: "none" }, s);
    const away = K.tag(s, 430, 152, L("تولّوا", "turned away"), 12, LAV);
    const s1 = sack(s, 80, 250, 0.8);
    const s1Tag = K.tag(s, 80, 270, L("عليه: البلاغ", "his duty: to convey"), 11, C.goldSoft);
    const s2 = sack(s, 390, 142, 0.8, "#8f7bb8");
    const s2Tag = K.tag(s, 390, 98, L("عليكم: الطاعة", "your duty: to obey"), 11, LAV);
    const guided = K.tag(s, 310, 270, L("تهتدوا", "guided"), 12, C.goldSoft);
    const runner = K.dot(s, 110, 208, 5);
    const done = K.pill(s, 300, 160, L("البلاغ المبين ✓", "clearly conveyed ✓"), { size: 13, color: C.teal, stroke: C.teal });

    B(0);
    tl.from(bm, { opacity: 0, duration: 0.6 }, "<")
      .from(sc, { opacity: 0, y: -20, duration: 0.6 }, "<0.2")
      .from(scTag, { opacity: 0, duration: 0.3 }, "<0.3")
      .from(hs, { opacity: 0, y: 10, stagger: 0.12, duration: 0.4 }, "<");
    D.drawIn(tl, road, 1, ">");
    B(1);
    tl.to([hs[1], hs[3]], { opacity: 0.5, duration: 0.6 }, "<")
      .from(away, { opacity: 0, duration: 0.3 }, "<0.3")
      .to([hs[1].doorBack, hs[3].doorBack], { opacity: 0, duration: 0.3 }, "<");
    B(2);
    tl.from(s1, { opacity: 0, y: -20, duration: 0.5, ease: "bounce.out" }, "<")
      .from(s1Tag, { opacity: 0, duration: 0.3 }, "<0.3");
    B(3);
    tl.from(s2, { opacity: 0, y: -20, duration: 0.5, ease: "bounce.out" }, "<")
      .from(s2Tag, { opacity: 0, duration: 0.3 }, "<0.3");
    B(4);
    tl.to([hs[0].win, hs[2].win], { opacity: 1, duration: 0.5, stagger: 0.2 }, "<")
      .to([hs[0], hs[2]], { y: -4, duration: 0.3, yoyo: true, repeat: 1 }, "<")
      .from(guided, { opacity: 0, duration: 0.3 }, "<0.3");
    B(5);
    tl.to([away, s2, s2Tag], { opacity: 0, duration: 0.3 }, "<")
      .from(runner, { opacity: 0, duration: 0.2 }, "<");
    xs.forEach((x, i) => tl.to(runner, { x: x - 110, duration: 0.55, ease: "sine.inOut" }, ">").to(runner, { y: -8, duration: 0.12, yoyo: true, repeat: 1 }, ">"));
    tl.from(done, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, ">");
  };

  // 24:55 — the promise: succession, an established religion, security after fear
  A.promise = (s, tl, o, ctx) => {
    D.sky(s, "Storm");
    const dawn = D.sky(s, "Dawn");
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
    [120, 300, 480].forEach((x) => D.cloud(cl, x, 92, 1.1, "#2b2d44"));
    D.hills(s, 242, "#1b2a1b", 12);
    const row = D.g(s);
    const lx = [40, 70, 100, 130, 160];
    const lts = lx.map((x, i) => D.lantern(row, x, 216 - (i % 2) * 6, 0.4));
    const deeds = D.g(s);
    [55, 115, 175].forEach((x, i) => D.flower(deeds, x, 230, 0.35, i % 2 ? "#f6dfa4" : "#f2a7c3"));
    const vow = K.pill(s, 300, 150, L("وعد الله", "Allah's promise"), { size: 15, color: C.goldSoft, stroke: C.gold });
    const ghosts = D.g(s);
    [285, 345, 405].forEach((x) => D.house(ghosts, x, 206, 0.32, { wall: "#8a7a9a" }));
    gsap.set(ghosts, { opacity: 0 });
    const ghostTag = K.tag(s, 345, 166, L("الذين من قبلهم", "those before them"), 11, "#a9a3c4");
    const town = D.g(s);
    [250, 320, 390].forEach((x) => D.house(town, x, 242, 0.5));
    const tr = D.tree(s, 445, 242, 0.5, "green");
    const succTag = K.tag(s, 320, 262, L("خلفاء في الأرض", "successors in the land"), 12, C.goldSoft);
    const mq = D.mosque(s, 520, 242, 0.5, "#2a2240");
    const mqTag = K.tag(s, 520, 160, L("دين ممكَّن", "religion established"), 12, C.goldSoft);
    const safe = K.pill(s, 300, 106, L("من الخوف إلى الأمن", "from fear to security"), { size: 14, color: C.teal, stroke: C.teal });
    const one = K.pill(s, 300, 106, L("يعبدون الله وحده", "worshipping Allah alone"), { size: 14, color: C.goldSoft, stroke: C.gold });
    const astray = D.lantern(s, 210, 212, 0.4);
    const fasiq = K.pill(s, 110, 128, L("الفاسقون", "the defiantly disobedient"), { size: 12.5, color: "#ffb3a6", stroke: C.red, fill: "rgba(60,10,14,.8)" });

    B(0);
    tl.from(cl, { opacity: 0, duration: 0.5 }, "<")
      .from([...D.kids(row), astray], { opacity: 0, y: 10, stagger: 0.1, duration: 0.4 }, "<")
      .from(D.kids(deeds), { opacity: 0, scale: 0, transformOrigin: "50% 100%", stagger: 0.15, duration: 0.4 }, ">-0.2")
      .from(vow, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, "<");
    B(1);
    tl.to(vow, { opacity: 0, duration: 0.3 }, "<")
      .to(ghosts, { opacity: 0.35, duration: 0.5 }, "<")
      .from(ghostTag, { opacity: 0, duration: 0.3 }, "<0.2")
      .to(ghostTag, { opacity: 0, duration: 0.3 }, ">0.8")
      .from(D.kids(town), { opacity: 0, scaleY: 0, transformOrigin: "50% 100%", stagger: 0.2, duration: 0.5 }, "<")
      .from(tr, { opacity: 0, scale: 0.2, transformOrigin: "50% 100%", duration: 0.8 }, "<0.3")
      .from(succTag, { opacity: 0, duration: 0.3 }, "<0.3");
    B(2);
    tl.from(mq, { opacity: 0, scaleY: 0, transformOrigin: "50% 100%", duration: 0.9, ease: "power2.out" }, "<")
      .to(D.kids(mq.windows), { opacity: 1, stagger: 0.1, duration: 0.3 }, ">")
      .from(mqTag, { opacity: 0, duration: 0.3 }, "<");
    B(3);
    tl.to(D.kids(cl), { opacity: 0, y: -50, stagger: 0.15, duration: 0.9 }, "<")
      .to(dawn, { opacity: 1, duration: 1.2 }, "<")
      .from(safe, { opacity: 0, y: 8, duration: 0.5 }, "<0.4");
    B(4);
    tl.to(safe, { opacity: 0, duration: 0.3 }, "<")
      .from(one, { opacity: 0, y: 8, duration: 0.5 }, "<0.2")
      .to(D.kids(row), { x: 24, duration: 1, stagger: 0.06, ease: "sine.inOut" }, "<")
      .to(lts.map((l) => l.halo), { attr: { r: 70 }, duration: 0.6 }, "<0.3");
    B(5);
    tl.to(one, { opacity: 0, duration: 0.3 }, "<")
      .to(astray, { x: -30, y: -42, duration: 1.2, ease: "power1.inOut" }, "<")
      .to(astray.halo, { opacity: 0, duration: 0.6 }, "<0.4")
      .to(astray.inner.querySelector("rect"), { fill: "#3a3550", duration: 0.6 }, "<")
      .from(fasiq, { opacity: 0, y: -8, duration: 0.5 }, ">-0.2");
  };

  // 24:56 — prayer, zakah, obedience: that you may receive mercy
  A.prayerZakah = (s, tl, o, ctx) => {
    D.sky(s, "Dusk"); K.ground(s, "#1a1530", 240);
    const B = K.beats(s, tl, ctx, [
      [1, 2, "Establish the prayer"],
      [3, 4, "and give the zakah"],
      [5, 6, "and obey the Messenger"],
      [7, 8, "so that you may receive mercy"],
    ]);
    const m = D.mosque(s, 120, 240, 0.7);
    const goers = D.g(s);
    [230, 260, 290].forEach((x) => K.dot(goers, x, 230, 4.5));
    const prTag = K.tag(s, 120, 262, L("الصلاة", "prayer"), 12, C.goldSoft);
    const rich = D.house(s, 360, 240, 0.6, { dome: true });
    const poor = D.house(s, 500, 240, 0.5, { wall: "#9a8160" });
    const bw = K.bowl(s, 548, 234, 0.45);
    const coins = D.g(s);
    for (let i = 0; i < 5; i++) D.coin(coins, 370, 196, 6);
    const zTag = K.tag(s, 450, 262, L("الزكاة", "zakah"), 12, C.goldSoft);
    const road = D.el("path", { d: "M30 250 H570", stroke: C.gold, "stroke-width": 3, "stroke-linecap": "round", fill: "none" }, s);
    const walkers = D.g(s);
    [40, 70, 100].forEach((x) => K.dot(walkers, x, 250, 4, C.cream));
    const obey = K.pill(s, 300, 112, L("على هدي الرسول", "following the Messenger"), { size: 13, color: C.goldSoft });
    const rain = D.g(s);
    for (let i = 0; i < 30; i++) D.el("line", { x1: 20 + ((i * 47) % 560), y1: 64 + (i % 4) * 12, x2: 18 + ((i * 47) % 560), y2: 74 + (i % 4) * 12, stroke: C.goldSoft, "stroke-width": 2, "stroke-linecap": "round", opacity: 0 }, rain);
    const mercy = K.pill(s, 300, 112, L("رحمة الله", "Allah's mercy"), { size: 15, color: C.goldSoft, stroke: C.gold });
    const warm = D.glow(s, 300, 200, 300, "Gold", 0);

    B(0);
    tl.from(m, { opacity: 0, y: 20, duration: 0.5 }, "<")
      .from(D.kids(goers), { opacity: 0, duration: 0.3, stagger: 0.1 }, "<0.2")
      .to(D.kids(goers), { x: -110, opacity: 0, duration: 1.2, stagger: 0.15, ease: "power1.in" }, ">")
      .to(D.kids(m.windows), { opacity: 1, stagger: 0.12, duration: 0.3 }, ">-0.3")
      .from(prTag, { opacity: 0, duration: 0.3 }, "<");
    B(1);
    tl.from([rich, poor, bw], { opacity: 0, y: 10, stagger: 0.15, duration: 0.4 }, "<");
    D.kids(coins).forEach((c, i) => tl.fromTo(c, { x: 0, y: 0, opacity: 0 }, { keyframes: [{ opacity: 1, x: 90, y: -50, duration: 0.4 }, { x: 178, y: 32, duration: 0.45, ease: "power1.in" }] }, `>-${i ? 0.6 : 0}`));
    tl.to(poor.win, { opacity: 1, duration: 0.4 }, ">")
      .from(zTag, { opacity: 0, duration: 0.3 }, "<");
    B(2);
    D.drawIn(tl, road, 1, "<");
    tl.from(D.kids(walkers), { opacity: 0, duration: 0.3, stagger: 0.1 }, "<")
      .to(D.kids(walkers), { x: 420, duration: 2.2, stagger: 0.15, ease: "power1.inOut" }, ">")
      .from(obey, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    B(3);
    tl.to(obey, { opacity: 0, duration: 0.3 }, "<")
      .to(rain.children, { opacity: 0.9, duration: 0.2, stagger: 0.03 }, "<")
      .to(rain.children, { y: 150, duration: 1.3, stagger: 0.03, ease: "none" }, "<")
      .to(rain.children, { opacity: 0, duration: 0.3, stagger: 0.03 }, "<1")
      .to(warm, { opacity: 0.45, duration: 1 }, "<")
      .from(mercy, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, "<0.2");
  };

  // 24:57 — the disbelievers cannot escape Allah; their refuge is the Fire
  A.noEscape = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 40, 160, 57); K.ground(s, "#141b40", 230);
    const B = K.beats(s, tl, ctx, [
      [1, 7, "Never think the disbelievers can escape Allah on earth"],
      [8, 9, "their refuge is the Fire"],
      [10, 11, "and what a wretched destination"],
    ]);
    const wl = K.barrier(s, 40, 230, 140), wr = K.barrier(s, 560, 230, 140);
    const ds = crowd(s, [[270, 220], [290, 208], [310, 220], [330, 208], [300, 226]], "#9a8fc0");
    const noEsc = K.pill(s, 300, 112, L("لا يُعجزون الله", "they cannot escape Him"), { size: 13.5, color: C.goldSoft });
    const pit = D.g(s);
    D.glow(pit, 300, 300, 120, "Red", 0.9);
    [250, 280, 300, 320, 350].forEach((x, i) => flame(pit, x, 300, 0.8 + (i % 2) * 0.35));
    const fireTag = K.tag(s, 300, 214, L("النار", "the Fire"), 15, "#ffb38a");
    const st = K.stamp(s, 300, 150, L("بئس المصير", "WRETCHED END"), C.red, -8, 17);

    B(0);
    tl.from(ds, { opacity: 0, stagger: 0.07, duration: 0.3 }, "<")
      .to(ds, { x: (i) => (i % 2 ? 210 : -210), duration: 1.1, ease: "power1.in", stagger: 0.05 }, ">")
      .from([wl, wr], { opacity: 0, scaleY: 0, transformOrigin: "50% 100%", duration: 0.35, ease: "back.out(2)" }, ">-0.45")
      .to(ds, { x: (i) => (i % 2 ? 60 : -60), duration: 0.7, ease: "bounce.out" }, ">")
      .from(noEsc, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    B(1);
    tl.from(pit, { opacity: 0, y: 30, duration: 0.8 }, "<")
      .to(D.kids(pit), { scaleY: 1.15, transformOrigin: "50% 100%", duration: 0.35, yoyo: true, repeat: 3, stagger: 0.07 }, ">")
      .from(fireTag, { opacity: 0, duration: 0.3 }, "<")
      .to(ds, { x: 0, y: 40, opacity: 0.2, duration: 1.2, stagger: 0.08, ease: "power1.in" }, "<");
    B(2);
    tl.to(noEsc, { opacity: 0, duration: 0.3 }, "<");
    K.stampIn(tl, st, "<0.2");
  };
})();
