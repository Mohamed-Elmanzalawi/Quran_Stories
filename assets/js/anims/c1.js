// Chapter 1 (ayat 1–10): the surah is sent down; the rulings on zina, false accusation and li'an.
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;

  // rows of tally strokes (one row = one group) that can slam down row by row
  function tallyRows(p, x, y, n, cols = 10, color = C.goldSoft, gap = 7) {
    const rows = [];
    const nr = Math.ceil(n / cols);
    for (let r = 0; r < nr; r++) {
      const row = D.g(p);
      for (let c = 0; c < cols && r * cols + c < n; c++) {
        const cx = x - ((cols - 1) * gap) / 2 + c * gap, cy = y - ((nr - 1) * (gap + 4)) / 2 + r * (gap + 4);
        D.el("rect", { x: cx - 1.3, y: cy - 4.5, width: 2.6, height: 9, rx: 1.3, fill: color, stroke: D.OUT, "stroke-width": 0.6 }, row);
      }
      rows.push(row);
    }
    return rows;
  }
  // a witness who is needed but never comes: a faint, see-through figure of a man with a "?"
  function witnessFigure(p, x, y, n) {
    const grp = D.place(p, x, y);
    const fig = D.person(grp, 0, 0, 0.62, { kind: "man", color: "#9aa3c7", cap: "#d5d9ec", skin: "#b9a48f" });
    fig.setAttribute("opacity", 0.45);
    D.text(grp, 0, -64, "?", 20, C.goldSoft);
    D.text(grp, 0, 16, K.isAr() ? `شاهد ${K.digits(n)}` : `witness ${n}`, 11, "#cdbf9c");
    grp.body = fig.body; grp.sc = 0.62; // so actions pivot at the figure's feet
    return grp;
  }
  const slamRows = (tl, rows, pos, each = 0.2) =>
    tl.from(rows, { y: -26, opacity: 0, duration: 0.22, stagger: each, ease: "bounce.out" }, pos);

  // 24:2 — the hundred lashes, and pity must not stop Allah's law
  A.hadd = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 228, seed: 3 });
    const B = K.beats(s, tl, ctx, [
      [1, 2, "The woman and the man guilty of zina"],
      [3, 8, "lash each of them a hundred lashes"],
      [9, 15, "and let no pity for them stop Allah's law"],
      [16, 21, "if you believe in Allah and the Last Day"],
      [22, 26, "and let a group of believers witness it"],
    ]);
    // the two who sinned: a woman and a man, faceless, who hang their heads
    const pair = [
      D.person(s, 432, 226, 0.86, { kind: "woman", color: "#5f5274", scarf: "#857a99" }),
      D.person(s, 494, 226, 0.86, { kind: "man", color: "#9d917e", cap: "#c9c0ae" }),
    ];
    const smoke = D.cloud(s, 463, 94, 0.5, "#3a3550");
    const sinTag = K.tag(s, 463, 134, L("الزانية والزاني", "the two who sinned"), 13, "#cdbf9c");
    // the hundred, row by row
    const rows = tallyRows(s, 322, 130, 100);
    const num = D.text(s, 322, 206, "0", 26, C.gold);
    const numTag = K.tag(s, 322, 224, L("جلدة", "lashes"), 13, "#cdbf9c");
    // pity: a soft pink cloud that pleads, and the barrier of Allah's law
    const pity = D.cloud(s, 118, 128, 0.72, "#f2b8c6");
    const pityTag = K.tag(s, 118, 176, L("رأفة", "pity"), 15, "#f7cdd8");
    const wall = K.barrier(s, 232, 212, 124);
    const wallTag = K.tag(s, 232, 232, L("دين الله", "Allah's law"), 12, C.gold);
    const noPity = K.mark(s, 140, 128, false, 1.05);
    // faith
    const hrt = D.heart(s, 232, 78, 0.7, C.rose);
    const faith = K.tag(s, 148, 82, L("الإيمان بالله واليوم الآخر", "faith in Allah and the Last Day"), 11, "#f7cdd8");
    // the believers who witness: a row of small figures, men and women
    const looks = [["man", "#d9ccae"], ["woman", "#4f6f9a"], ["man", "#b8d0c8"], ["woman", "#7a5a8e"], ["man", "#e0c38c"], ["woman", "#4e8a80"], ["man", "#cdb8d8"]];
    const row = looks.map(([kind, color], i) => D.person(s, 102 + i * 66, 280, 0.42, { kind, color }));
    const rowTag = K.tag(s, 300, 295, L("طائفة من المؤمنين يشهدون", "a group of believers present"), 12, C.goldSoft);
    K.alive(s, row, pity, smoke); // the two in the ruling stay completely still

    // people never bounce or tilt: the two simply appear, heads already bowed, and stay still
    pair.forEach((l, i) => gsap.set(l.head, { rotation: i ? -22 : 22, y: 5, transformOrigin: "50% 100%" }));
    B(0);
    tl.from(pair, { opacity: 0, duration: 0.7, stagger: 0.25 }, "<")
      .from(smoke, { opacity: 0, y: -20, duration: 0.8 }, ">-0.2")
      .from(sinTag, { opacity: 0, duration: 0.4 }, "<");
    B(1);
    slamRows(tl, rows, "<0.3");
    tl.from([num, numTag], { opacity: 0, duration: 0.3 }, "<");
    // the lashes are only counted: the people themselves do not move
    K.counter(tl, num, 100, "<", 2);
    B(2);
    K.act(tl, pity, "popIn", "<", { fy: 0.6 });
    tl.from(pityTag, { opacity: 0, duration: 0.3 }, "<");
    // the cloud pleads (bows twice), then pushes toward the ruling…
    K.act(tl, pity, "nod", ">", { n: 2 });
    tl.to([pity, pityTag], { x: 70, duration: 0.9, ease: "power2.in" }, ">");
    K.act(tl, wall, "popIn", "<0.35");
    tl.from(wallTag, { opacity: 0, duration: 0.3 }, "<0.2");
    // …hits the barrier, squashes, and bounces back
    tl.to(pity, { scaleX: 0.75, scaleY: 1.12, transformOrigin: "100% 50%", duration: 0.1 }, ">")
      .to(pity, { scaleX: 1, scaleY: 1, duration: 0.4, ease: "elastic.out(1,.4)" }, ">");
    K.act(tl, wall, "wobble", "<", { deg: 5 });
    tl.to([pity, pityTag], { x: 22, duration: 0.6, ease: "power2.out" }, "<");
    K.act(tl, noPity, "popIn", ">-0.1", { fy: 0.5 });
    tl.to(pity, { scale: 0.88, transformOrigin: "50% 50%", duration: 0.5 }, "<")
      .to(rows, { fill: C.gold, duration: 0.4, stagger: 0.03 }, "<");
    B(3);
    K.act(tl, hrt, "popIn", "<0.1", { fy: 0.5 });
    tl.from(faith, { opacity: 0, duration: 0.4 }, "<0.2")
      .to(hrt, { scale: 1.18, transformOrigin: "50% 50%", duration: 0.22, yoyo: true, repeat: 5, ease: "sine.inOut" }, ">")
      .to(wall, { filter: "drop-shadow(0 0 6px #ffd36b)", duration: 0.4 }, "<");
    K.sparkle(s, tl, 232, 90, "<0.3", { color: C.rose });
    B(4);
    tl.from(row, { opacity: 0, duration: 0.5, stagger: 0.12 }, "<0.1");
    tl.from(rowTag, { opacity: 0, duration: 0.4 }, ">-0.2");
  };

  // 24:4 — accusing a chaste person without four witnesses
  A.accuse = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 4 });
    const B = K.beats(s, tl, ctx, [
      [1, 3, "Those who accuse chaste women"],
      [4, 8, "and then do not bring four witnesses"],
      [9, 11, "lash them eighty lashes"],
      [12, 16, "and never accept their testimony"],
      [17, 19, "they are the defiantly disobedient"],
    ]);
    // the accuser (left), his words in a dark bubble, and the innocent woman (right) in a soft light
    const man = D.person(s, 118, 230, 0.92, { kind: "man", color: "#6c5f82", cap: "#b9b0c9" });
    const acc = K.darkBubble(s, 150, 98, 110, L("اتهام!", "Accusation!"));
    const light = D.glow(s, 468, 186, 62, "White", 0.45);
    const woman = D.person(s, 468, 230, 0.92, { kind: "woman", color: "#8fb3d6", scarf: "#eef0fb" });
    const prlTag = K.tag(s, 468, 250, L("محصنة بريئة", "chaste & innocent"), 12, "#e9e1ff");
    const arrow = D.arrow(s, 166, 176, 0, "#8f7bb8");
    const shd = D.shield(s, 404, 184, 0.9);
    // the four witnesses that never come
    const slots = [0, 1, 2, 3].map((i) => witnessFigure(s, 196 + i * 52, 186, i + 1));
    const xs = [0, 1, 2, 3].map((i) => K.mark(s, 196 + i * 52, 172, false, 0.6));
    // eighty lashes
    const rows = tallyRows(s, 290, 134, 80);
    const num = D.text(s, 290, 200, "0", 24, C.gold);
    const numTag = K.tag(s, 290, 218, L("جلدة", "lashes"), 12, "#cdbf9c");
    // the testimony, rejected and locked forever
    const scr = D.scroll(s, 280, 150, 1.1);
    const scrTag = K.tag(s, 280, 202, L("شهادته", "his testimony"), 13, C.cream);
    const st = K.stamp(s, 280, 150, L("مردودة", "REJECTED"), C.red, -12, 17);
    const lock = K.padlock(s, 352, 162, 0.9);
    const ever = K.tag(s, 352, 124, L("أبدًا", "forever"), 13, "#ff9b8f");
    const bad = K.pill(s, 166, 98, L("الفاسقون", "the defiantly disobedient"), { size: 13, color: "#ffb3a6", stroke: "#d65a5a", fill: "rgba(60,10,14,.8)" });
    K.alive(s, woman); // the accuser, who receives the lashes, stays completely still

    B(0);
    tl.from([woman, light], { opacity: 0, duration: 0.5 }, "<")
      .from(prlTag, { opacity: 0, duration: 0.4 }, "<0.3");
    tl.from(man, { opacity: 0, duration: 0.5 }, "<");
    K.act(tl, acc, "popIn", ">-0.1", { fy: 1 });
    // winds up… and throws the accusation at her
    K.act(tl, acc, "puffUp", ">", { to: 1.2 });
    K.act(tl, man, "point", "<0.15", { side: 1, deg: 100, hold: 1.2 });
    tl.fromTo(arrow, { opacity: 0 }, { opacity: 1, duration: 0.1 }, "<0.2");
    K.act(tl, arrow, "glide", "<", { path: "M0,0 Q115,-50 222,4", rotate: true, dur: 0.75, ease: "power1.in", dx: 222, dy: 4 });
    K.speedLines(s, tl, 272, 150, "<0.3", { dir: 1 });
    K.act(tl, woman, "cover", "<");
    K.act(tl, shd, "popIn", "<0.05", { fy: 0.5 });
    K.act(tl, shd, "wobble", ">", { deg: 8 });
    // the arrow bounces off and drops; she lowers her hands, safe
    tl.to(arrow, { x: "-=40", y: "+=46", rotation: "+=150", duration: 0.6, ease: "power1.in" }, "<");
    K.puff(s, tl, 336, 232, ">-0.05");
    tl.to(arrow, { opacity: 0, duration: 0.3 }, ">")
      .to([woman.armL, woman.armR, woman.head], { rotation: 0, y: 0, duration: 0.5, ease: "back.out(2)" }, "<");
    K.sparkle(s, tl, 468, 160, "<", { color: "#e9e1ff" });
    B(1);
    K.camera(tl, s, { x: 274, y: 158, zoom: 1.55 }, "<", 0.9);
    tl.from(slots, { opacity: 0, duration: 0.5, stagger: 0.3 }, "<0.4");
    // each witness is awaited… nobody comes: ✕
    xs.forEach((x, i) => K.act(tl, x, "dropIn", i ? ">0.15" : ">0.3", { h: 40 }));
    K.shake(tl, s, ">", { amp: 3 });
    K.camera(tl, s, { zoom: 1 }, ">0.3", 0.8);
    B(2);
    tl.to(slots.concat(xs), { opacity: 0, duration: 0.35 }, "<");
    slamRows(tl, rows, "<0.3", 0.22);
    tl.from([num, numTag], { opacity: 0, duration: 0.3 }, "<");
    // the lashes are only counted: the accuser does not move
    K.counter(tl, num, 80, "<", 1.76);
    B(3);
    tl.to(rows.concat([num, numTag]), { opacity: 0, duration: 0.35 }, "<");
    K.act(tl, scr, "dropIn", "<0.3", { h: 60 });
    tl.from(scrTag, { opacity: 0, duration: 0.3 }, ">-0.2");
    K.stampIn(tl, st, ">0.2");
    K.shake(tl, s, ">-0.1", { amp: 5 });
    K.act(tl, lock, "dropIn", ">0.1", { h: 70 });
    tl.to(lock.shackle, { y: 5, duration: 0.12, ease: "power2.in" }, ">")
      .from(ever, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(3)" }, "<");
    B(4);
    // his words turn into his name: the defiantly disobedient; he hangs his head
    K.act(tl, acc, "popOut", "<");
    K.act(tl, bad, "popIn", "<0.2", { fy: 0.5 });
    K.act(tl, man, "droop", "<", { deg: -12 });
    tl.to(man.robe, { fill: "#3e3550", duration: 0.6 }, "<")
      .to(light, { scale: 1.2, transformOrigin: "50% 50%", duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut" }, "<");
    K.sparkle(s, tl, 468, 160, "<0.2", { color: "#e9e1ff", n: 9 });
    K.lesson(s, tl, L("لا يُتَّهم أحد في عِرضه بلا بيّنة", "No one's honour may be accused without proof"), ">0.1");
  };

  // designed for the taller frame: everything important stays within x 60…540
  A.hadd.tall = A.accuse.tall = true;

  // 24:5 — the door of repentance
  A.repent = (s, tl, o, ctx) => {
    D.sky(s, "Dawn"); K.ground(s, "#2a2448", 236);
    const B = K.beats(s, tl, ctx, [
      [1, 3, "Except those who repent"],
      [4, 7, "after that, and set things right"],
      [8, 11, "for Allah is Forgiving, Merciful"],
    ]);
    const acc = K.darkBubble(s, 140, 104, 110, L("اتهام!", "Accusation!"));
    const tear = D.drop(s, 140, 128, 1.4, "#bfe3f5");
    const back = D.el("path", { d: "M200 104 H260 Q290 104 290 134 Q290 164 260 164 H200", fill: "none", stroke: C.teal, "stroke-width": 3, "stroke-dasharray": "6 6" }, s);
    const backTag = K.tag(s, 300, 92, L("رجع عن قوله", "takes it back"), 13, C.teal);
    // the stain of the sin, and the good deeds that replace it
    const stains = D.g(s);
    [[110, 200], [150, 214], [190, 204], [130, 226]].forEach(([x, y]) => D.el("circle", { cx: x, cy: y, r: 11, fill: "#120d1d", opacity: 0.85 }, stains));
    const sprouts = D.g(s);
    [100, 170, 240, 310, 380].forEach((x, i) => D.flower(sprouts, x, 216 - (i % 2) * 6, 0.55, i % 2 ? "#f6dfa4" : "#f2a7c3"));
    const reform = K.tag(s, 240, 252, L("أصلح عمله", "mends his ways"), 13, "#dff5d0");
    const lamp = D.lantern(s, 140, 112, 0.9);
    // forgiveness: gentle light rain over the stains, a door of mercy opening
    const rain = D.g(s);
    for (let i = 0; i < 16; i++) D.el("line", { x1: 90 + (i % 8) * 18, y1: 140 + Math.floor(i / 8) * 18, x2: 86 + (i % 8) * 18, y2: 152 + Math.floor(i / 8) * 18, stroke: C.goldSoft, "stroke-width": 2, "stroke-linecap": "round", opacity: 0 }, rain);
    const door = K.litArch(s, 480, 236, 70, 120, 0.95);
    const leaf = D.el("path", { d: "M445 236 V151 Q445 104 480 104 V236 Z M480 236 V104 Q515 104 515 151 V236 Z", fill: "#5a3b22", stroke: C.gold, "stroke-width": 1.5 }, s);
    const doorTag = K.tag(s, 480, 94, L("غفور رحيم", "Forgiving · Merciful"), 14, C.goldSoft);

    gsap.set(door.glow, { opacity: 0 });
    B(0);
    tl.from(acc, { opacity: 0, duration: 0.4 }, "<")
      .from(stains, { opacity: 0, duration: 0.4 }, "<")
      .from(leaf, { opacity: 0, duration: 0.3 }, "<")
      .fromTo(tear, { opacity: 0, y: 0 }, { opacity: 1, y: 60, duration: 1, ease: "power1.in" }, ">0.2")
      .to(tear, { opacity: 0, duration: 0.2 });
    D.drawIn(tl, back, 0.9, "<");
    tl.from(backTag, { opacity: 0, duration: 0.4 }, "<0.4")
      .to(acc, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.6 })
      .from(lamp, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(2)" }, "<0.2");
    B(1);
    tl.from(D.kids(sprouts), { opacity: 0, scale: 0, transformOrigin: "50% 100%", stagger: 0.2, duration: 0.5, ease: "back.out(2)" }, "<")
      .from(reform, { opacity: 0, duration: 0.4 }, "<0.4");
    B(2);
    tl.to(rain.children, { opacity: 0.9, duration: 0.2, stagger: 0.04 }, "<")
      .to(rain.children, { y: 50, duration: 0.8, stagger: 0.04, ease: "none" }, "<")
      .to(rain.children, { opacity: 0, duration: 0.2, stagger: 0.04 }, "<0.6")
      .to(stains.children, { opacity: 0, scale: 0.2, transformOrigin: "50% 50%", stagger: 0.15, duration: 0.5 }, "<")
      .to(leaf, { scaleX: 0, transformOrigin: "50% 50%", duration: 0.8, ease: "power2.inOut" })
      .to(door.glow, { opacity: 0.85, duration: 0.6 }, "<0.3")
      .from(doorTag, { opacity: 0, duration: 0.4 }, "<")
      .to(lamp, { x: 300, y: 70, scale: 0.8, duration: 1.4, ease: "power1.inOut" });
    K.lesson(s, tl, L("باب التوبة مفتوح لمن رجع وأصلح", "The door of repentance is open to whoever returns and mends"), ">0.1");
  };
  // ---- local helpers ----
  // a dimmed, cracked lamp: the symbol used in this chapter for one who committed zina
  function dimLamp(p, x, y, sc = 0.8) {
    const l = D.lantern(p, x, y, sc);
    l.halo.setAttribute("opacity", 0.2);
    l.inner.querySelector("rect").setAttribute("fill", "#8f8466");
    D.el("path", { d: "M-6 -16 L2 -4 L-4 4 L4 12", stroke: "#2a1d12", "stroke-width": 2, fill: "none" }, l.inner);
    return l;
  }
  // a small oath card "by Allah" with its number; red = the fifth oath (the invocation)
  function oath(p, x, y, n, red = false) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("rect", { x: -14, y: -15, width: 28, height: 30, rx: 4, fill: red ? "#4a1518" : "#f4ecd8", stroke: red ? C.red : C.gold, "stroke-width": 2 }, G);
    D.text(G, 0, 1, K.digits(n), 13, red ? "#ffb3a6" : "#6b4a2b");
    D.text(G, 0, 11, K.isAr() ? "بالله" : "by Allah", K.isAr() ? 7.5 : 6, red ? "#ffb3a6" : "#8a6326");
    return grp;
  }

  // 24:1 — a surah sent down from above, its rulings binding, its verses clear
  A.revelation = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 45, 200, 2); K.ground(s, "#121a3f", 238);
    const B = K.beats(s, tl, ctx, [
      [1, 2, "A surah which We have sent down"],
      [3, 3, "and made its rulings binding"],
      [4, 7, "and sent down in it clear verses"],
      [8, 9, "so that you may remember"],
    ]);
    const bm = K.beam(s, 300, 56, 200, 24, 170, 0.28);
    const r = K.rahl(s, 300, 238, 1.35);
    const pages = D.g(s);
    for (let i = 0; i < 4; i++) D.el("rect", { x: 288 + (i % 2 ? 6 : -6), y: 58, width: 24, height: 30, rx: 3, fill: C.goldSoft, stroke: C.gold, opacity: 0 }, pages);
    const sentTag = K.tag(s, 300, 258, L("من عند الله", "from Allah"), 13, C.goldSoft);
    // binding: a gold band across the book with a seal
    const band = D.g(s);
    D.el("rect", { x: 250, y: 162, width: 100, height: 7, rx: 3, fill: C.gold }, band);
    D.el("circle", { cx: 300, cy: 165, r: 10, fill: "#b3412f", stroke: C.gold, "stroke-width": 2 }, band);
    const bindTag = K.pill(s, 300, 112, L("أحكامها واجبة العمل", "its rulings are binding"), { size: 13, color: C.gold });
    // clear verses: three bright cards rise out of the book
    const cards = D.g(s);
    [[220, 120], [300, 96], [380, 120]].forEach(([x, y], i) => K.pill(cards, x, y, K.isAr() ? `آية ${K.digits(i + 1)}` : `verse ${i + 1}`, { size: 12, color: "#3a2a1a", fill: C.goldSoft, stroke: C.gold, min: 64 }));
    const clearTag = K.tag(s, 300, 140, L("آيات واضحات", "clear verses"), 13, C.goldSoft);
    // remembering: the town's windows light up as the verses reach it
    const town = D.g(s);
    [[70, 238], [140, 238], [460, 238], [530, 238]].forEach(([x, y]) => D.house(town, x, y, 0.62, { dome: x === 140 || x === 460 }));
    const remTag = K.pill(s, 300, 104, L("ليتذكّروا ويعملوا بها", "to remember and act on them"), { size: 13, color: C.teal, stroke: C.teal });

    B(0);
    tl.from(bm, { opacity: 0, duration: 1 }, "<")
      .from(D.kids(town), { opacity: 0, duration: 0.6 }, "<")
      .from(r, { opacity: 0, y: 20, duration: 0.7 }, "<0.3")
      .to(pages.children, { opacity: 1, duration: 0.2, stagger: 0.35 }, "<0.3")
      .to(pages.children, { y: 100, duration: 1.1, stagger: 0.35, ease: "power1.in" }, "<")
      .to(pages.children, { opacity: 0, duration: 0.25, stagger: 0.35 }, "<0.9")
      .from(sentTag, { opacity: 0, duration: 0.4 }, "<");
    B(1);
    tl.from(band, { opacity: 0, scaleX: 0, transformOrigin: "50% 50%", duration: 0.6 }, "<")
      .from(bindTag, { opacity: 0, y: 8, duration: 0.5 }, "<0.3");
    B(2);
    tl.to(bindTag, { opacity: 0, duration: 0.3 }, "<")
      .from(D.kids(r.book.lines), { opacity: 0, stagger: 0.08, duration: 0.3 }, "<")
      .from(D.kids(cards), { opacity: 0, y: 50, scale: 0.4, transformOrigin: "50% 50%", stagger: 0.3, duration: 0.6, ease: "back.out(1.6)" }, "<0.2")
      .from(clearTag, { opacity: 0, duration: 0.4 }, "<0.6");
    B(3);
    tl.to([cards, clearTag], { opacity: 0, duration: 0.4 }, "<")
      .to(D.kids(town).map((h) => h.win), { opacity: 1, duration: 0.4, stagger: 0.3 }, "<0.2")
      .from(remTag, { opacity: 0, y: 8, duration: 0.5 }, "<0.3");
  };

  // 24:3 — like goes with like; such a marriage is forbidden to the believers
  A.pureMatch = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 30, 120, 5); K.ground(s, "#121a3f", 244);
    const B = K.beats(s, tl, ctx, [
      [1, 7, "The fornicator marries none but a fornicatress or a polytheist"],
      [8, 14, "and none marries her but a fornicator or a polytheist"],
      [15, 18, "and that is forbidden to the believers"],
    ]);
    const pair = (cx, l1, l2) => {
      const g = D.g(s);
      const a = dimLamp(g, cx - 34, 135, 0.75), b = dimLamp(g, cx + 34, 135, 0.75);
      const link = D.chainLink(g, cx, 135);
      const t1 = K.tag(g, cx, 186, l1, 12.5, "#e7defa");
      const t2 = K.tag(g, cx, 203, l2, 10.5, "#b8adcf");
      return { g, a, b, link, t1, t2 };
    };
    const p1 = pair(110, L("الزاني", "the fornicator"), L("لا يرضى إلا بزانية أو مشركة", "only a fornicatress or polytheist"));
    const p2 = pair(300, L("الزانية", "the fornicatress"), L("لا يرضى بها إلا زانٍ أو مشرك", "only a fornicator or polytheist"));
    // the believers: bright lamps, kept apart by Allah's prohibition
    const bel = D.g(s);
    D.lantern(bel, 465, 135, 0.8); D.lantern(bel, 530, 135, 0.8);
    const belTag = K.tag(s, 497, 186, L("المؤمنون العفيفون", "the chaste believers"), 12.5, C.goldSoft);
    const link3 = D.el("path", { d: "M334 150 Q392 112 440 140", fill: "none", stroke: "#8f86b0", "stroke-width": 3, "stroke-dasharray": "6 5" }, s);
    const wall = K.barrier(s, 398, 236, 150);
    const no = K.mark(s, 398, 128, false, 1.1);
    const haram = K.pill(s, 410, 228, L("حُرّم ذلك", "forbidden"), { size: 13, color: "#ffb3a6", stroke: C.red, fill: "rgba(60,10,14,.85)" });

    B(0);
    tl.from(D.kids(p1.g).slice(0, 2), { opacity: 0, y: -14, duration: 0.5, stagger: 0.2 }, "<")
      .from(p1.t1, { opacity: 0, duration: 0.3 }, "<")
      .from(p1.a, { x: -30, duration: 0.9, ease: "power2.out" }, "<")
      .from(p1.b, { x: 30, duration: 0.9, ease: "power2.out" }, "<")
      .from(p1.link, { opacity: 0, scale: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, ">-0.1")
      .from(p1.t2, { opacity: 0, duration: 0.4 }, "<");
    B(1);
    tl.from([p2.a, p2.b], { opacity: 0, y: -14, duration: 0.5, stagger: 0.2 }, "<")
      .from(p2.t1, { opacity: 0, duration: 0.3 }, "<")
      .from(p2.a, { x: -30, duration: 0.9, ease: "power2.out" }, "<")
      .from(p2.b, { x: 30, duration: 0.9, ease: "power2.out" }, "<")
      .from(p2.link, { opacity: 0, scale: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, ">-0.1")
      .from(p2.t2, { opacity: 0, duration: 0.4 }, "<");
    B(2);
    tl.from(D.kids(bel), { opacity: 0, y: -14, duration: 0.5, stagger: 0.2 }, "<")
      .from(belTag, { opacity: 0, duration: 0.4 }, "<0.3");
    tl.fromTo(link3, { opacity: 0 }, { opacity: 1, duration: 0.7 }, ">0.1");
    tl.from(wall, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out(2)" }, "-=0.4");
    K.pop(tl, no, "<0.3");
    tl.to(link3, { opacity: 0.25, duration: 0.4 }, "<0.2")
      .from(haram, { opacity: 0, y: 8, duration: 0.4 }, "<");
    K.lesson(s, tl, L("لا يُنكَح من أصرّ على الزنى حتى يتوب", "No believer marries one who persists in zina, until they repent"), ">0.2");
  };

  // 24:6–9 — li'an: the husband's five testimonies, then the wife's five. o.step = 1..4 (ayah 6..9)
  A.lian = (s, tl, o, ctx) => {
    const step = o.step || 1;
    D.sky(s, "Night"); D.stars(s, 30, 110, 6 + step); K.ground(s, "#121a3f", 236);
    const HX = 95, WX = 505;
    const hus = D.lantern(s, HX, 140, 0.9), wife = D.lantern(s, WX, 140, 0.9);
    K.tag(s, HX, 182, L("الزوج", "the husband"), 13, C.goldSoft);
    K.tag(s, WX, 182, L("الزوجة", "the wife"), 13, C.goldSoft);
    const hO = D.g(s), wO = D.g(s);
    for (let i = 0; i < 5; i++) oath(hO, HX - 64 + i * 32, 214, i + 1, i === 4);
    for (let i = 0; i < 5; i++) oath(wO, WX - 64 + i * 32, 214, i + 1, i === 4);
    const hOaths = D.kids(hO), wOaths = D.kids(wO);
    // which oath cards are already there when this ayah starts
    const preH = step === 1 ? 0 : step === 2 ? 4 : 5, preW = step <= 2 ? 0 : step === 3 ? 0 : 4;
    hOaths.forEach((c, i) => i >= preH && c.setAttribute("opacity", 0));
    wOaths.forEach((c, i) => i >= preW && c.setAttribute("opacity", 0));
    // a conditional cloud: dashed, it only falls on the one who is lying
    const condCloud = (x, label, red) => {
      const c = D.cloud(s, x, 84, 0.55, red ? "#5a1d24" : "#3b2a4a");
      c.puffs.setAttribute("stroke", red ? "#ff8a80" : "#b09ad6"); c.puffs.setAttribute("stroke-width", 2.5); c.puffs.setAttribute("stroke-dasharray", "6 5");
      const t = K.pill(s, x + (x < 300 ? 118 : -118), 84, label, { size: 12, color: red ? "#ffb3a6" : "#e7defa", stroke: red ? C.red : "#8f7bb8", fill: "rgba(40,10,20,.85)" });
      return { c, t };
    };
    const say = (x, label, color) => K.pill(s, x, 252, label, { size: 11.5, color: color || C.cream, max: 250 });
    if (step === 3 || step === 4) {
      // the punishment that threatened her (lifted by her testimony in ayah 8)
      var pun = D.cloud(s, WX, 84, 0.55, "#2a1d2e");
      var punTag = K.pill(s, WX - 118, 84, L("العذاب", "the punishment"), { size: 12, color: "#e7defa", stroke: "#6b648f" });
      if (step === 4) { pun.setAttribute("opacity", 0); punTag.setAttribute("opacity", 0); }
    }

    if (step === 1) {
      const B = K.beats(s, tl, ctx, [
        [1, 3, "Those who accuse their wives"],
        [4, 9, "and have no witnesses but themselves"],
        [10, 14, "the testimony of each is four oaths by Allah"],
        [15, 17, "that he is truthful"],
      ]);
      const acc = K.darkBubble(s, 200, 104, 90, L("اتهام", "accusation"));
      const arr = D.arrow(s, 230, 140, 0, "#8f7bb8");
      const slots = D.g(s);
      for (let i = 0; i < 4; i++) K.witnessSlot(slots, 228 + i * 48, 140, i + 1, 0.75);
      const xs = D.g(s);
      for (let i = 0; i < 4; i++) K.mark(xs, 228 + i * 48, 140, false, 0.7);
      const self = D.el("path", { d: `M${HX + 26} 120 Q${HX + 70} 90 ${HX + 40} 158 Q${HX + 30} 170 ${HX + 20} 160`, fill: "none", stroke: C.gold, "stroke-width": 2.5, "stroke-dasharray": "5 4" }, s);
      const selfTag = K.pill(s, 300, 112, L("لا شاهد إلا نفسه", "his only witness is himself"), { size: 12.5, color: C.goldSoft });
      const truth = say(HX + 20, L("أشهد بالله إني لصادق", "I swear by Allah I am truthful"));
      B(0);
      tl.from([hus, wife], { opacity: 0, duration: 0.5 }, "<")
        .from(acc, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, "<0.2")
        .fromTo(arr, { opacity: 0, x: 0 }, { opacity: 1, x: 200, duration: 1, ease: "power1.in" })
        .to(arr, { opacity: 0, duration: 0.3 });
      B(1);
      tl.to(acc, { opacity: 0, duration: 0.3 }, "<")
        .from(D.kids(slots), { opacity: 0, y: 10, stagger: 0.2, duration: 0.35 }, "<")
        .from(D.kids(xs), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", stagger: 0.2, duration: 0.3, ease: "back.out(2)" }, ">0.1")
        .to([slots, xs], { opacity: 0.18, duration: 0.4 }, ">0.3");
      tl.fromTo(self, { opacity: 0 }, { opacity: 1, duration: 0.6 }, "<");
      tl.from(selfTag, { opacity: 0, y: 8, duration: 0.4 }, "<0.3");
      B(2);
      tl.to(selfTag, { opacity: 0, duration: 0.3 }, "<")
        .to(hOaths.slice(0, 4), { opacity: 1, duration: 0.01 }, "<")
        .from(hOaths.slice(0, 4), { y: -60, scale: 0.4, transformOrigin: "50% 50%", stagger: 0.45, duration: 0.45, ease: "back.out(1.6)" }, "<");
      B(3);
      tl.from(truth, { opacity: 0, y: 8, duration: 0.5 }, "<")
        .to(hus, { scale: 1.12, transformOrigin: "50% 50%", duration: 0.4, yoyo: true, repeat: 1 }, "<");
    } else if (step === 2) {
      const B = K.beats(s, tl, ctx, [
        [1, 1, "And the fifth"],
        [2, 5, "that Allah's curse be upon him"],
        [6, 9, "if he is among the liars"],
      ]);
      const cl = condCloud(HX, L("لعنة الله", "Allah's curse"), true);
      const ifLie = say(HX + 30, L("إن كان من الكاذبين", "only if he is lying"), "#ffb3a6");
      B(0);
      tl.to(hOaths[4], { opacity: 1, duration: 0.01 }, "<")
        .from(hOaths[4], { y: -60, scale: 1.8, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(1.6)" }, "<");
      B(1);
      tl.from(cl.c, { opacity: 0, y: -20, duration: 0.8 }, "<")
        .from(cl.t, { opacity: 0, duration: 0.4 }, "<0.3");
      B(2);
      tl.from(ifLie, { opacity: 0, y: 8, duration: 0.5 }, "<")
        .to(cl.c, { y: 10, duration: 0.6, yoyo: true, repeat: 1, ease: "sine.inOut" }, "<0.2");
    } else if (step === 3) {
      const B = K.beats(s, tl, ctx, [
        [1, 3, "The punishment is averted from her"],
        [4, 8, "if she testifies four times by Allah"],
        [9, 11, "that he is among the liars"],
      ]);
      const liar = say(WX - 20, L("أشهد بالله إنه لكاذب", "I swear by Allah he is lying"));
      B(0);
      tl.from([pun, punTag], { opacity: 0, y: -20, duration: 0.7 }, "<")
        .to(pun, { y: 18, duration: 0.8, ease: "power1.in" })
        .to(wife, { opacity: 0.6, duration: 0.5 }, "<");
      B(1);
      tl.to(wOaths.slice(0, 4), { opacity: 1, duration: 0.01 }, "<")
        .from(wOaths.slice(0, 4), { y: -60, scale: 0.4, transformOrigin: "50% 50%", stagger: 0.45, duration: 0.45, ease: "back.out(1.6)" }, "<")
        .to(pun, { y: -10, duration: 1.8, ease: "power1.out" }, "<")
        .to(wife, { opacity: 1, duration: 0.6 }, "<0.8");
      B(2);
      tl.from(liar, { opacity: 0, y: 8, duration: 0.5 }, "<")
        .to([pun, punTag], { y: -40, opacity: 0, duration: 1 }, "<0.3");
    } else {
      const B = K.beats(s, tl, ctx, [
        [1, 5, "And the fifth: that Allah's wrath be upon her"],
        [6, 9, "if he is among the truthful"],
      ]);
      const cl = condCloud(WX, L("غضب الله", "Allah's wrath"), true);
      const ifTrue = say(WX - 30, L("إن كان من الصادقين", "only if he is truthful"), "#ffb3a6");
      const sep = D.el("path", { d: "M300 70 V236", stroke: C.gold, "stroke-width": 2.5, "stroke-dasharray": "7 6" }, s);
      B(0);
      tl.to(wOaths[4], { opacity: 1, duration: 0.01 }, "<")
        .from(wOaths[4], { y: -60, scale: 1.8, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(1.6)" }, "<")
        .from(cl.c, { opacity: 0, y: -20, duration: 0.8 }, ">0.1")
        .from(cl.t, { opacity: 0, duration: 0.4 }, "<0.3");
      B(1);
      tl.from(ifTrue, { opacity: 0, y: 8, duration: 0.5 }, "<")
        .to(cl.c, { y: 10, duration: 0.6, yoyo: true, repeat: 1, ease: "sine.inOut" }, "<0.2");
      tl.fromTo(sep, { opacity: 0, scaleY: 0, transformOrigin: "50% 0%" }, { opacity: 1, scaleY: 1, duration: 0.9 }, ">0.2");
      tl.to([hus], { x: -20, duration: 1 }, "<")
        .to([wife], { x: 20, duration: 1 }, "<");
      K.lesson(s, tl, L("ثم يُفرَّق بين الزوجين", "Then the husband and wife are separated"), ">0.1");
    }
  };

  // 24:10 — the favour and mercy in this law; Allah accepts repentance and is Wise
  A.mercyLaw = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 40, 130, 11); K.ground(s, "#141b40", 240);
    const B = K.beats(s, tl, ctx, [
      [1, 5, "Were it not for Allah's favour upon you and His mercy…"],
      [6, 8, "and that Allah accepts repentance"],
      [9, 9, "and is Wise"],
    ]);
    const town = D.g(s);
    [[95, 240], [185, 240]].forEach(([x, y]) => D.house(town, x, y, 0.8, { dome: x === 185 }));
    const storm = D.cloud(s, 140, 82, 0.85, "#2a1d2e");
    const stormTag = K.tag(s, 300, 86, L("ما دعا به الكاذب على نفسه", "what the liar called upon himself"), 10.5, "#cdbfe0");
    const canopy = D.el("path", { d: "M40 236 Q40 128 140 122 Q240 128 240 236", fill: "rgba(246,223,164,.08)", stroke: C.gold, "stroke-width": 3 }, s);
    const mercyTag = K.pill(s, 140, 146, L("فضل الله ورحمته", "Allah's favour and mercy"), { size: 12, color: C.goldSoft });
    const rain = D.g(s);
    for (let i = 0; i < 12; i++) D.el("line", { x1: 60 + i * 15, y1: 160 + (i % 3) * 10, x2: 57 + i * 15, y2: 170 + (i % 3) * 10, stroke: C.goldSoft, "stroke-width": 2, "stroke-linecap": "round", opacity: 0 }, rain);
    // repentance: a small light walks away, turns, and comes back home
    const path = D.el("path", { d: "M200 230 H330 Q372 230 372 200 Q372 170 330 170 H215", fill: "none", stroke: C.teal, "stroke-width": 2.5, "stroke-dasharray": "5 5", opacity: 0.8 }, s);
    const walker = K.dot(s, 200, 230, 6, C.teal);
    const tawTag = K.pill(s, 400, 140, L("التوّاب يقبل من رجع", "He accepts whoever returns"), { size: 12, color: C.teal, stroke: C.teal });
    // wisdom: the scale of His law
    const bal = D.balance(s, 500, 236, 0.75);
    const wiseTag = K.tag(s, 500, 258, L("حكيم في شرعه", "Wise in His law"), 13, C.goldSoft);

    B(0);
    tl.from(D.kids(town), { opacity: 0, duration: 0.5 }, "<")
      .from([storm, stormTag], { opacity: 0, y: -20, duration: 0.8 }, "<0.2")
      .to(storm, { y: 22, duration: 0.8, ease: "power1.in" })
      .fromTo(canopy, { opacity: 0, scaleY: 0, transformOrigin: "50% 100%" }, { opacity: 1, scaleY: 1, duration: 0.6, ease: "back.out(1.6)" }, "-=0.3")
      .to(storm, { y: -6, duration: 0.6, ease: "power2.out" })
      .from(mercyTag, { opacity: 0, duration: 0.4 }, "<")
      .to(rain.children, { opacity: 0.9, duration: 0.2, stagger: 0.05 }, "<")
      .to(rain.children, { y: 50, duration: 0.9, stagger: 0.05, ease: "none" }, "<")
      .to(rain.children, { opacity: 0, duration: 0.2, stagger: 0.05 }, "<0.7")
      .to(D.kids(town).map((h) => h.win), { opacity: 1, duration: 0.4, stagger: 0.2 }, "<");
    B(1);
    tl.fromTo(path, { opacity: 0 }, { opacity: 0.8, duration: 0.6 }, "<")
      .to(walker, { keyframes: [{ x: 130, y: 0, duration: 0.8 }, { x: 172, y: -30, duration: 0.6 }, { x: 130, y: -60, duration: 0.6 }, { x: 15, y: -60, duration: 0.7 }, { x: 2, y: -23, duration: 0.5 }], ease: "none" }, "<")
      .from(tawTag, { opacity: 0, y: 8, duration: 0.4 }, "<0.8")
      .to(walker, { scale: 1.6, transformOrigin: "50% 50%", duration: 0.3, yoyo: true, repeat: 1 })
      .to(D.kids(town)[1].win, { opacity: 1, fill: "#bff5ec", duration: 0.4 }, "<");
    B(2);
    tl.from(bal, { opacity: 0, y: 20, duration: 0.6 }, "<")
      .fromTo(bal.beam, { rotation: -8, svgOrigin: "0 0" }, { rotation: 0, svgOrigin: "0 0", duration: 1.2, ease: "elastic.out(1,0.5)" }, "<0.3")
      .from(wiseTag, { opacity: 0, duration: 0.4 }, "<");
  };
})();
