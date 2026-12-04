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
    const smoke = D.cloud(s, 463, 94, 0.56, "#7d7499");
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

  // ---- local helpers ----
  // a wedding ring (the symbol of marriage), bright gold; two halves so it can split apart
  function ring(p, x, y, sc = 1) {
    const grp = D.place(p, x, y, sc), G = grp.inner;
    const half = (sweep) => {
      const h = D.g(G);
      const d = `M0 -6 A13 12 0 0 ${sweep} 0 18`;
      D.el("path", { d, fill: "none", stroke: D.OUT, "stroke-width": 8, "stroke-linecap": "round" }, h);
      D.el("path", { d, fill: "none", stroke: "#ffd36b", "stroke-width": 5.5, "stroke-linecap": "round" }, h);
      D.el("path", { d, fill: "none", stroke: "#fff3cf", "stroke-width": 1.6, "stroke-linecap": "round", opacity: 0.8 }, h);
      return h;
    };
    grp.halfL = half(0); grp.halfR = half(1);
    grp.gem = D.el("path", { d: "M-8 -8 L0 -19 L8 -8 L0 -1 Z", fill: "#e9f4ff", stroke: D.OUT, "stroke-width": 1.3, "stroke-linejoin": "round" }, grp.halfR);
    return grp;
  }
  // an oath card with a big number; red = the fifth oath (the invocation). "by Allah" is in the row's label.
  function oath(p, x, y, n, red = false) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("rect", { x: -18, y: -22, width: 36, height: 44, rx: 5, fill: red ? "#8a1f26" : "#fff8e2", stroke: red ? "#ffb3a6" : "#e8b54a", "stroke-width": 2.5 }, G);
    D.text(G, 0, 8, K.digits(n), 23, red ? "#fff0ea" : "#5a3a10");
    return grp;
  }
  // a speech bubble on paper, its tail toward the speaker (side -1 = speaker on the left, 1 = right)
  function speech(p, x, y, label, side, o = {}) {
    const grp = K.pill(p, x, y, label, { size: o.size || 13, color: o.color || "#3a2a1a", fill: o.fill || "#f4ecd8", stroke: o.stroke || C.gold, max: o.max || 250 });
    const tail = D.el("path", { d: `M${side * 18} 9 L${side * 40} 22 L${side * 34} 9 Z`, fill: o.fill || "#f4ecd8", stroke: o.stroke || C.gold, "stroke-width": 1.2, "stroke-linejoin": "round" });
    grp.inner.insertBefore(tail, grp.inner.firstChild);
    return grp;
  }
  // a big cloud with a light rim and its name on a backing pill. Dashed rim = it falls only on the one who lies.
  const RED = { fill: "#8a2c36", rim: "#ffb3a6", pill: "rgba(70,12,20,.92)" };
  const GREY = { fill: "#4a3f66", rim: "#d9cdf2", pill: "rgba(30,22,50,.92)" };
  function condCloud(p, x, y, label, look = RED, dashed = true, sc = 0.85) {
    const c = D.cloud(p, x, y, sc, look.fill);
    c.puffs.setAttribute("stroke", look.rim); c.puffs.setAttribute("stroke-width", 3);
    if (dashed) c.puffs.setAttribute("stroke-dasharray", "7 5");
    c.label = K.pill(c, 2, -2, label, { size: 13, color: "#fff4ee", fill: look.pill, stroke: look.rim });
    return c;
  }

  // 24:5 — except those who repent and mend their ways
  A.repent = (s, tl, o, ctx) => {
    K.backdrop(s, "dawn", { y: 232, seed: 5 });
    const B = K.beats(s, tl, ctx, [
      [1, 3, "Except those who repent"],
      [4, 7, "after that, and set things right"],
      [8, 11, "for Allah is Forgiving, Merciful"],
    ]);
    // the man who accused (as in ayah 4), his words still hanging over him
    const man = D.person(s, 170, 230, 0.9, { kind: "man", color: "#6c5f82", cap: "#b9b0c9" });
    const manTag = K.tag(s, 170, 250, L("القاذف", "the accuser"), 12, "#e7defa");
    const acc = K.darkBubble(s, 236, 104, 110, L("اتهام!", "Accusation!"));
    const tawba = K.pill(s, 250, 112, L("تاب ورجع عن قوله", "he repents and takes it back"), { size: 12.5, color: C.teal, stroke: C.teal, fill: "rgba(10,40,40,.8)" });
    // dark marks on the ground (the wrong he did), that become flowers as he mends his ways
    const stains = D.g(s);
    [[92, 238], [122, 244], [228, 242], [262, 236], [300, 244]].forEach(([x, y]) => D.el("ellipse", { cx: x, cy: y, rx: 13, ry: 5, fill: "#160f24", opacity: 0.85 }, stains));
    const flowers = D.g(s);
    [[92, 222], [122, 228], [228, 226], [262, 220], [300, 228]].forEach(([x, y], i) => D.flower(flowers, x, y, 0.5, i % 2 ? "#f6dfa4" : "#f2a7c3"));
    const reform = K.pill(s, 250, 112, L("أصلح عمله", "he mends his ways"), { size: 12.5, color: "#dff5d0", stroke: "#8fc88f", fill: "rgba(20,40,20,.8)" });
    // forgiveness and mercy: light falls on him from above, and the door of mercy opens
    const bm = K.beam(s, 170, 66, 232, 30, 120, 0.3);
    const door = K.litArch(s, 450, 232, 64, 108, 0.95);
    const leafL = D.el("path", { d: "M418 232 V150 Q418 112 450 112 V232 Z", fill: "#5a3b22", stroke: C.gold, "stroke-width": 1.5 }, s);
    const leafR = D.el("path", { d: "M450 232 V112 Q482 112 482 150 V232 Z", fill: "#5a3b22", stroke: C.gold, "stroke-width": 1.5 }, s);
    const doorTag = K.pill(s, 450, 82, L("غفور رحيم", "Forgiving · Merciful"), { size: 13, color: C.goldSoft });
    K.alive(s, man);

    gsap.set(door.glow, { opacity: 0 });
    B(0);
    tl.from([man, stains], { opacity: 0, duration: 0.5 }, "<")
      .from(manTag, { opacity: 0, duration: 0.3 }, "<0.2")
      .from([door, leafL, leafR], { opacity: 0, duration: 0.5 }, "<");
    K.act(tl, acc, "popIn", "<0.1", { fy: 1 });
    // he regrets: his head bows, and his words are pulled back and vanish
    K.act(tl, man, "droop", ">0.3", { deg: 12 });
    tl.to(acc, { x: -66, y: 40, scale: 0.2, opacity: 0, transformOrigin: "50% 50%", duration: 0.8, ease: "power2.in" }, "<0.4");
    K.puff(s, tl, 172, 146, ">-0.1", { color: "#cdbfe0", n: 6, spread: 16 });
    tl.from(tawba, { opacity: 0, y: 8, duration: 0.4 }, ">0.1");
    B(1);
    tl.to(tawba, { opacity: 0, duration: 0.3 }, "<");
    tl.to(stains.children, { opacity: 0, duration: 0.5, stagger: 0.15 }, "<")
      .from(D.kids(flowers), { opacity: 0, scale: 0, transformOrigin: "50% 100%", stagger: 0.15, duration: 0.5, ease: "back.out(2)" }, "<0.2")
      .to(man.robe, { fill: "#8fa8c8", duration: 0.8 }, "<")
      .from(reform, { opacity: 0, y: 8, duration: 0.4 }, "<0.3");
    K.sparkle(s, tl, 196, 228, ">-0.2", { color: "#dff5d0" });
    B(2);
    tl.to(reform, { opacity: 0, duration: 0.3 }, "<")
      .to(leafL, { scaleX: 0, transformOrigin: "0% 50%", duration: 0.8, ease: "power2.inOut" }, "<0.1")
      .to(leafR, { scaleX: 0, transformOrigin: "100% 50%", duration: 0.8, ease: "power2.inOut" }, "<")
      .to(door.glow, { opacity: 0.85, duration: 0.6 }, "<0.3")
      .from(doorTag, { opacity: 0, y: 8, duration: 0.4 }, "<")
      .fromTo(bm, { opacity: 0 }, { opacity: 1, duration: 0.8 }, "<0.2");
    K.act(tl, man, "lift", "<0.2");
    K.sparkle(s, tl, 170, 120, "<0.3", { color: C.goldSoft });
    K.lesson(s, tl, L("باب التوبة مفتوح لمن رجع وأصلح", "The door of repentance is open to whoever returns and mends"), ">0.1");
  };

  // 24:1 — a surah sent down from above, its rulings binding, its verses clear
  A.revelation = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 1 });
    const B = K.beats(s, tl, ctx, [
      [1, 2, "A surah which We have sent down"],
      [3, 3, "and made its rulings binding"],
      [4, 7, "and sent down in it clear verses"],
      [8, 9, "so that you may remember"],
    ]);
    // light falls from above onto an open book on its stand
    const bm = K.beam(s, 300, 66, 210, 26, 170, 0.3);
    const r = K.rahl(s, 300, 232, 1.3);
    const pages = D.g(s);
    for (let i = 0; i < 4; i++) D.el("rect", { x: 283 + (i % 2 ? 9 : -9), y: 66, width: 34, height: 42, rx: 4, fill: "url(#paper)", stroke: C.gold, "stroke-width": 1.6, opacity: 0 }, pages);
    const sentTag = K.pill(s, 300, 258, L("سورة من عند الله", "a surah from Allah"), { size: 15, color: C.goldSoft });
    // binding: a seal stamped onto the book
    const st = K.stamp(s, 300, 168, L("فرض", "BINDING"), "#ffd36b", -8, 24);
    const bindTag = K.pill(s, 300, 258, L("أحكامها واجبة العمل", "its rulings must be followed"), { size: 15, color: C.gold });
    // clear verses: three bright cards rise out of the book
    // big bright pages with a soft glow behind each, so they read at once on a phone
    const cards = D.g(s);
    // numbered in reading order: left to right in English, right to left in Arabic
    [[180, 122], [300, 100], [420, 122]].map(([x, y]) => [K.isAr() ? 600 - x : x, y]).forEach(([x, y], i) => {
      const c = D.place(cards, x, y);
      D.glow(c, 0, 0, 58, "Gold", 0.75);
      D.el("rect", { x: -44, y: -30, width: 88, height: 60, rx: 9, fill: "#fff8e2", stroke: "#e8b54a", "stroke-width": 3 }, c);
      [-12, 14].forEach((ly) => D.el("line", { x1: -30, y1: ly, x2: 30, y2: ly, stroke: "#d9c08a", "stroke-width": 2, "stroke-linecap": "round" }, c));
      D.text(c, 0, 7, K.isAr() ? `آية ${K.digits(i + 1)}` : `verse ${i + 1}`, 17, "#5a3a10", { "font-weight": 700 });
    });
    const clearTag = K.pill(s, 300, 258, L("آيات بيّنات واضحات", "clear, plain verses"), { size: 16, color: "#fff3cf", stroke: "#e8b54a" });
    // remembering: people come to the book, and the homes light up
    const town = D.g(s);
    [[104, 232], [496, 232]].forEach(([x, y], i) => D.house(town, x, y, 0.62, { dome: i === 0 }));
    const folk = [
      D.person(s, 176, 232, 0.66, { kind: "man", color: "#d9ccae" }),
      D.person(s, 424, 232, 0.66, { kind: "woman", color: "#4f6f9a", scarf: "#eef0fb" }),
    ];
    const remTag = K.pill(s, 300, 258, L("ليتذكّروا ويعملوا بها", "to remember and act on them"), { size: 15, color: C.teal, stroke: C.teal });
    K.alive(s, folk);

    B(0);
    tl.from(bm, { opacity: 0, duration: 0.9 }, "<")
      .from(D.kids(town), { opacity: 0, duration: 0.6 }, "<")
      .from(r, { opacity: 0, duration: 0.6 }, "<0.3")
      .to(pages.children, { opacity: 1, duration: 0.2, stagger: 0.35 }, "<0.3")
      .to(pages.children, { y: 92, duration: 1, stagger: 0.35, ease: "power1.in" }, "<")
      .to(pages.children, { opacity: 0, duration: 0.2, stagger: 0.35 }, "<0.85")
      .from(sentTag, { opacity: 0, y: 8, duration: 0.4 }, "<");
    K.sparkle(s, tl, 300, 176, ">-0.2", { color: C.goldSoft });
    B(1);
    tl.to(sentTag, { opacity: 0, duration: 0.3 }, "<");
    K.stampIn(tl, st, "<0.1");
    K.puff(s, tl, 300, 182, ">-0.05", { color: "#f6dfa4", spread: 34 });
    tl.from(bindTag, { opacity: 0, y: 8, duration: 0.4 }, "<0.1");
    B(2);
    tl.to([bindTag, st], { opacity: 0, duration: 0.3 }, "<")
      .from(D.kids(r.book.lines), { opacity: 0, stagger: 0.06, duration: 0.25 }, "<")
      .from(D.kids(cards), { opacity: 0, y: 70, scale: 0.4, transformOrigin: "50% 50%", stagger: 0.3, duration: 0.6, ease: "back.out(1.6)" }, "<0.2")
      .from(clearTag, { opacity: 0, duration: 0.4 }, "<0.6");
    B(3);
    tl.to([cards, clearTag], { opacity: 0, duration: 0.4 }, "<")
      .from(folk, { opacity: 0, duration: 0.5, stagger: 0.2 }, "<0.1")
      .to(D.kids(town).map((h) => h.win), { opacity: 1, duration: 0.4, stagger: 0.3 }, "<0.3")
      .from(remTag, { opacity: 0, y: 8, duration: 0.5 }, "<0.2");
    K.sparkle(s, tl, 300, 150, ">-0.2", { color: C.teal });
  };

  // 24:3 — like goes with like; such a marriage is forbidden to the believers
  A.pureMatch = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 2 });
    const B = K.beats(s, tl, ctx, [
      [1, 7, "The fornicator marries none but a fornicatress or a polytheist"],
      [8, 14, "and none marries her but a fornicator or a polytheist"],
      [15, 18, "and that is forbidden to the believers"],
    ]);
    const dimM = { kind: "man", color: "#6e6a7e", cap: "#9d98ad" }, dimW = { kind: "woman", color: "#5f5a70", scarf: "#8a849c" };
    const lab = (p, x, label, color = "#cdbfe0") => K.tag(p, x, 250, label, 12, color);
    // one person, the ring of marriage, and the only two kinds of match they accept
    const scene = (sx, one, oneTag, xa, xb, other, ta, tb) => {
      const g = D.g(s);
      const p = D.person(g, sx, 228, 0.86, one);
      const pt = lab(g, sx, oneTag, "#e7defa");
      const a = D.person(g, xa, 228, 0.78, other), b = D.person(g, xb, 228, 0.78, other);
      const at = lab(g, xa, ta), bt = lab(g, xb, tb);
      const or = K.tag(g, (xa + xb) / 2, 188, L("أو", "or"), 14, C.goldSoft);
      const lo = Math.min(xa, xb) - 30, hi = Math.max(xa, xb) + 30;
      const br = D.el("path", { d: `M${lo} 156 V146 H${hi} V156`, fill: "none", stroke: C.goldSoft, "stroke-width": 3, "stroke-linecap": "round" }, g);
      const only = K.tag(g, (xa + xb) / 2, 140, L("إلّا", "only"), 15, C.goldSoft);
      const to = (xa + xb) / 2;
      const trail = D.el("path", { d: `M${sx} 112 Q${(sx + to) / 2} 82 ${to} 96`, fill: "none", stroke: C.goldSoft, "stroke-width": 2.5, "stroke-dasharray": "5 5", "stroke-linecap": "round", opacity: 0.8 }, g);
      const rg = ring(g, sx, 112, 1.5);
      return { g, p, pt, ab: [a, b], abt: [at, bt, or], br, only, rg, to, trail };
    };
    // mirrored in Arabic so each clause reads in its own direction
    const m = (x) => (K.isAr() ? 600 - x : x);
    const s1 = scene(m(130), dimM, L("الزاني", "the fornicator"), m(330), m(440), dimW, L("زانية", "a fornicatress"), L("مشركة", "a polytheist"));
    const s2 = scene(m(470), dimW, L("الزانية", "the fornicatress"), m(270), m(160), dimM, L("زانٍ", "a fornicator"), L("مشرك", "a polytheist"));
    // the believers, the barrier of Allah's prohibition, and the one who persists in zina
    const g3 = D.g(s);
    const bel = [D.person(g3, 118, 228, 0.86, { kind: "man", color: "#d9ccae" }), D.person(g3, 184, 228, 0.86, { kind: "woman", color: "#4f6f9a", scarf: "#eef0fb" })];
    const belTag = lab(g3, 151, L("المؤمنون", "the believers"), C.goldSoft);
    const sin = [D.person(g3, 416, 228, 0.86, dimM), D.person(g3, 482, 228, 0.86, dimW)];
    const sinTag = lab(g3, 449, L("من أصرّ على الزنى", "who persist in zina"));
    const wall = K.barrier(s, 300, 232, 118);
    const rg3 = ring(s, 228, 128, 1.5);
    const no = K.mark(s, 300, 128, false, 1.1);
    const haram = K.pill(s, 300, 88, L("حُرِّم ذلك", "forbidden"), { size: 13, color: "#ffb3a6", stroke: C.red, fill: "rgba(60,10,14,.85)" });
    K.alive(s, bel);

    const play = (sc) => {
      tl.from([sc.p, sc.pt], { opacity: 0, duration: 0.5 }, "<")
        .from(sc.rg, { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, "<0.3")
        .from(sc.ab, { opacity: 0, duration: 0.5, stagger: 0.25 }, ">0.1")
        .from(sc.abt, { opacity: 0, duration: 0.3, stagger: 0.15 }, "<0.2")
        .fromTo(sc.br, { opacity: 0 }, { opacity: 1, duration: 0.4 }, ">")
        .from(sc.only, { opacity: 0, y: 6, duration: 0.3 }, "<");
      // the ring goes only to that pair
      K.act(tl, sc.rg, "glide", ">0.1", { path: `M0,0 Q${(sc.to - sc.p._x) / 2},-30 ${sc.to - sc.p._x},-16`, dur: 0.9, dx: sc.to - sc.p._x, dy: -16 });
      tl.fromTo(sc.trail, { opacity: 0 }, { opacity: 0.8, duration: 0.6 }, "<0.4");
      K.sparkle(s, tl, sc.to, 96, ">-0.1", { color: C.goldSoft, n: 5 });
    };
    s1.p._x = m(130); s2.p._x = m(470);
    gsap.set([s2.g, g3], { opacity: 0 });
    B(0);
    play(s1);
    B(1);
    tl.to(s1.g, { opacity: 0, duration: 0.4 }, "<")
      .set(s2.g, { opacity: 1 }, ">");
    play(s2);
    B(2);
    tl.to(s2.g, { opacity: 0, duration: 0.4 }, "<")
      .to(g3, { opacity: 1, duration: 0.6 }, ">")
      .from(rg3, { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, ">0.1");
    K.act(tl, wall, "popIn", "<0.1");
    // the ring tries to cross to the other side, hits Allah's barrier and comes back
    tl.to(rg3, { x: 44, duration: 0.6, ease: "power2.in" }, ">0.2");
    K.act(tl, wall, "wobble", ">", { deg: 5 });
    tl.to(rg3, { x: 4, duration: 0.5, ease: "power2.out" }, "<");
    K.act(tl, no, "popIn", "<0.1", { fy: 0.5 });
    tl.from(haram, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    K.lesson(s, tl, L("لا يتزوّج المؤمن من أصرّ على الزنى حتى يتوب", "No believer marries one who persists in zina, until they repent"), ">0.2");
  };

  // 24:6–9 — li'an: the husband's five testimonies, then the wife's five. o.step = 1..4 (ayah 6..9).
  // The husband and the wife stand completely still through all four ayat.
  A.lian = (s, tl, o, ctx) => {
    const step = o.step || 1;
    K.backdrop(s, "night", { y: 232, seed: 5 + step });
    const HX = 104, WX = 496;
    const hus = D.person(s, HX, 230, 0.88, { kind: "man", color: "#6c7fa8", cap: "#d5dbea" });
    const wife = D.person(s, WX, 230, 0.88, { kind: "woman", color: "#8a6f9e", scarf: "#e6dcef" });
    const people = [hus, wife];
    const pTags = [K.tag(s, HX, 250, L("الزوج", "the husband"), 12.5, C.goldSoft), K.tag(s, WX, 250, L("الزوجة", "the wife"), 12.5, C.goldSoft)];
    // the oath cards, big and numbered: his on the left half, hers on the right half (they overlap a little)
    const hO = D.g(s), wO = D.g(s);
    // numbered in reading order: left to right in English, right to left in Arabic
    const at = (i) => (K.isAr() ? 4 - i : i) * 31;
    for (let i = 0; i < 5; i++) oath(hO, 148 + at(i), 208, i + 1, i === 4);
    for (let i = 0; i < 5; i++) oath(wO, 328 + at(i), 208, i + 1, i === 4);
    const hC = D.kids(hO), wC = D.kids(wO);
    const hTag = K.tag(s, 210, 250, L("شهاداته بالله", "his oaths by Allah"), 12, "#f0dfb0");
    const wTag = K.tag(s, 390, 250, L("شهاداتها بالله", "her oaths by Allah"), 12, "#f0dfb0");
    // which cards are already there when this ayah starts
    const preH = [0, 0, 4, 5, 5][step], preW = [0, 0, 0, 0, 4][step];
    hC.forEach((c, i) => i >= preH && gsap.set(c, { opacity: 0 }));
    wC.forEach((c, i) => i >= preW && gsap.set(c, { opacity: 0 }));
    if (!preH) gsap.set(hTag, { opacity: 0 });
    if (!preW) gsap.set(wTag, { opacity: 0 });
    const dropCards = (cards, pos, each = 0.45) =>
      cards.forEach((c, i) => K.act(tl, c, "dropIn", i ? `>${each - 0.98}` : pos, { h: 50 }));

    if (step === 1) {
      const B = K.beats(s, tl, ctx, [
        [1, 3, "Those who accuse their wives"],
        [4, 9, "and have no witnesses but themselves"],
        [10, 14, "the testimony of each is four oaths by Allah"],
        [15, 17, "that he is truthful"],
      ]);
      const rg = ring(s, 300, 108, 1.3);
      const rgTag = K.tag(s, 300, 166, L("زوجان", "a married couple"), 13, C.goldSoft);
      const acc = K.darkBubble(s, 190, 104, 100, L("اتهام!", "Accusation!"));
      const arrow = D.arrow(s, 170, 192, 0, "#b6a3e0");
      const slots = [0, 1, 2, 3].map((i) => witnessFigure(s, 222 + i * 52, 198, i + 1));
      const xs = [0, 1, 2, 3].map((i) => K.mark(s, 222 + i * 52, 182, false, 0.6));
      const self = K.pill(s, 262, 112, L("لا شاهد له إلا نفسه", "his only witness is himself"), { size: 12.5, color: C.goldSoft });
      const selfLine = D.el("path", { d: "M172 120 Q140 126 124 144", fill: "none", stroke: C.goldSoft, "stroke-width": 2, "stroke-dasharray": "4 4", "stroke-linecap": "round" }, s);
      const four = K.tag(s, 210, 174, L("أربع شهادات بالله", "four oaths by Allah"), 13, C.goldSoft);
      const say = speech(s, 250, 146, L("أشهد بالله إني لمن الصادقين", "By Allah, I am telling the truth"), -1);
      B(0);
      tl.from(people, { opacity: 0, duration: 0.6, stagger: 0.2 }, "<")
        .from(pTags, { opacity: 0, duration: 0.3 }, "<0.3")
        .from(rg, { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, "<")
        .from(rgTag, { opacity: 0, duration: 0.3 }, "<0.2");
      K.act(tl, acc, "popIn", ">0.1", { fy: 1 });
      K.act(tl, acc, "puffUp", ">", { to: 1.15 });
      tl.fromTo(arrow, { opacity: 0 }, { opacity: 1, duration: 0.1 }, ">-0.1")
        .to(arrow, { x: 230, duration: 0.8, ease: "power1.in" }, "<");
      K.speedLines(s, tl, 380, 192, "<0.4", { dir: 1 });
      tl.to(arrow, { opacity: 0, duration: 0.3 }, ">");
      B(1);
      tl.to([acc, rg, rgTag], { opacity: 0, duration: 0.3 }, "<")
        .from(slots, { opacity: 0, duration: 0.4, stagger: 0.25 }, "<0.2");
      xs.forEach((x, i) => K.act(tl, x, "dropIn", i ? ">0.1" : ">0.2", { h: 36 }));
      tl.to(slots.concat(xs), { opacity: 0.4, duration: 0.4 }, ">0.3")
        .from(self, { opacity: 0, y: 8, duration: 0.4 }, "<")
        .fromTo(selfLine, { opacity: 0 }, { opacity: 1, duration: 0.4 }, "<0.2");
      B(2);
      tl.to([self, selfLine].concat(slots, xs), { opacity: 0, duration: 0.3 }, "<")
        .to(hTag, { opacity: 1, duration: 0.3 }, "<0.2")
        .from(four, { opacity: 0, duration: 0.3 }, "<");
      dropCards(hC.slice(0, 4), "<0.1");
      B(3);
      tl.to(four, { opacity: 0, duration: 0.3 }, "<");
      K.act(tl, say, "popIn", "<0.1", { fy: 1 });
      tl.to(hC.slice(0, 4), { filter: "drop-shadow(0 0 4px #ffd36b)", duration: 0.4, stagger: 0.1 }, ">0.1");
      K.lesson(s, tl, L("وهذا يُسمّى اللِّعان", "This is called li'an"), ">0.2");
    } else if (step === 2) {
      const B = K.beats(s, tl, ctx, [
        [1, 1, "And the fifth"],
        [2, 5, "that Allah's curse be upon him"],
        [6, 9, "if he is among the liars"],
      ]);
      const fifth = K.tag(s, K.isAr() ? 156 : 272, 176, L("الخامسة", "the fifth"), 14, "#ffb3a6");
      const cl = condCloud(s, 142, 104, L("لعنة الله", "Allah's curse"));
      const say = speech(s, 300, 146, L("لعنة الله عليّ…", "Allah's curse be upon me…"), -1);
      const cond = K.pill(s, 334, 104, L("إن كان من الكاذبين", "only if he is lying"), { size: 13, color: "#ffd0c6", stroke: "#ffb3a6", fill: "rgba(70,12,20,.92)" });
      K.alive(s, cl);
      B(0);
      tl.from(people.concat(pTags), { opacity: 0, duration: 0.4 }, "<");
      K.act(tl, hC[4], "dropIn", "<0.2", { h: 60 });
      K.puff(s, tl, K.isAr() ? 148 : 272, 230, ">-0.3", { color: "#ffb3a6", n: 5, spread: 16 });
      tl.from(fifth, { opacity: 0, y: 6, duration: 0.3 }, "<");
      B(1);
      tl.to(fifth, { opacity: 0, duration: 0.3 }, "<")
        .from(cl, { opacity: 0, y: -14, duration: 0.7 }, "<0.1");
      K.act(tl, say, "popIn", ">-0.2", { fy: 1 });
      B(2);
      tl.from(cond, { opacity: 0, y: 8, duration: 0.4 }, "<0.1")
        .to(cl, { scale: 1.06, transformOrigin: "50% 50%", duration: 0.4, yoyo: true, repeat: 1, ease: "sine.inOut" }, ">");
    } else if (step === 3) {
      const B = K.beats(s, tl, ctx, [
        [1, 3, "The punishment is averted from her"],
        [4, 8, "if she testifies four times by Allah"],
        [9, 11, "that he is among the liars"],
      ]);
      const pun = condCloud(s, 458, 104, L("العذاب", "the punishment"), GREY, false);
      const four = K.tag(s, 390, 174, L("أربع شهادات بالله", "four oaths by Allah"), 13, C.goldSoft);
      const say = speech(s, 300, 146, L("أشهد بالله إنه لمن الكاذبين", "By Allah, he is lying"), 1);
      const shd = D.shield(s, 458, 104, 0.75);
      const safe = K.tag(s, 458, 150, L("دُفع عنها", "averted"), 14, "#bff5ec");
      K.alive(s, pun);
      B(0);
      tl.from(people.concat(pTags, hC, hTag), { opacity: 0, duration: 0.4 }, "<")
        .from(pun, { opacity: 0, y: -20, duration: 0.8 }, "<0.2");
      B(1);
      tl.to(wTag, { opacity: 1, duration: 0.3 }, "<")
        .from(four, { opacity: 0, duration: 0.3 }, "<");
      // each oath she gives pushes the cloud of punishment a little further away
      wC.slice(0, 4).forEach((c, i) => {
        K.act(tl, c, "dropIn", i ? ">-0.53" : "<0.1", { h: 50 });
        tl.to(pun, { y: -3 * (i + 1), opacity: 1 - 0.13 * (i + 1), duration: 0.4 }, "<0.3");
      });
      B(2);
      tl.to(four, { opacity: 0, duration: 0.3 }, "<");
      K.act(tl, say, "popIn", "<0.1", { fy: 1 });
      tl.to(pun, { y: -20, opacity: 0, duration: 0.8, ease: "power1.in" }, ">0.2");
      K.act(tl, shd, "popIn", ">-0.2", { fy: 0.5 });
      tl.from(safe, { opacity: 0, duration: 0.4 }, "<0.2");
      K.lesson(s, tl, L("شهاداتها تدفع عنها العذاب", "Her oaths avert the punishment from her"), ">0.1");
    } else {
      const B = K.beats(s, tl, ctx, [
        [1, 5, "And the fifth: that Allah's wrath be upon her"],
        [6, 9, "if he is among the truthful"],
      ]);
      const fifth = K.tag(s, K.isAr() ? 336 : 436, 176, L("الخامسة", "the fifth"), 14, "#ffb3a6");
      const cl = condCloud(s, 458, 104, L("غضب الله", "Allah's wrath"));
      const say = speech(s, 300, 146, L("غضب الله عليّ…", "Allah's wrath be upon me…"), 1);
      const cond = K.pill(s, 266, 104, L("إن كان من الصادقين", "only if he is truthful"), { size: 13, color: "#ffd0c6", stroke: "#ffb3a6", fill: "rgba(70,12,20,.92)" });
      const rg = ring(s, 300, 112, 1.3);
      const sep = D.el("path", { d: "M300 150 V232", stroke: C.gold, "stroke-width": 2.5, "stroke-dasharray": "7 6" }, s);
      K.alive(s, cl);
      gsap.set(rg, { opacity: 0 });
      B(0);
      tl.from(people.concat(pTags, hC, hTag, wC.slice(0, 4), wTag), { opacity: 0, duration: 0.4 }, "<");
      K.act(tl, wC[4], "dropIn", "<0.2", { h: 60 });
      K.puff(s, tl, K.isAr() ? 328 : 452, 230, ">-0.3", { color: "#ffb3a6", n: 5, spread: 16 });
      tl.from(fifth, { opacity: 0, y: 6, duration: 0.3 }, "<")
        .from(cl, { opacity: 0, y: -14, duration: 0.7 }, ">0.2");
      K.act(tl, say, "popIn", ">-0.2", { fy: 1 });
      B(1);
      tl.to(fifth, { opacity: 0, duration: 0.3 }, "<")
        .from(cond, { opacity: 0, y: 8, duration: 0.4 }, "<0.1");
      // then the marriage ends: the ring splits and a line is drawn between them
      tl.to([say, cond, cl], { opacity: 0, duration: 0.4 }, ">1.2")
        .to(rg, { opacity: 1, duration: 0.4 }, ">")
        .to(rg.halfL, { x: -14, rotation: -20, transformOrigin: "50% 50%", duration: 0.6, ease: "power2.out" }, ">0.2")
        .to(rg.halfR, { x: 14, rotation: 20, transformOrigin: "50% 50%", duration: 0.6, ease: "power2.out" }, "<")
        .fromTo(sep, { opacity: 0, scaleY: 0, transformOrigin: "50% 0%" }, { opacity: 1, scaleY: 1, duration: 0.8 }, "<0.1");
      K.lesson(s, tl, L("ثم يُفرَّق بين الزوجين", "Then the husband and wife are separated"), ">0.1");
    }
  };

  // 24:10 — the favour and mercy in this law; Allah accepts repentance and is Wise
  A.mercyLaw = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 10 });
    const B = K.beats(s, tl, ctx, [
      [1, 5, "Were it not for Allah's favour upon you and His mercy…"],
      [6, 8, "and that Allah accepts repentance"],
      [9, 9, "and is Wise"],
    ]);
    // the homes, sheltered by Allah's favour and mercy from hardship
    const town = D.g(s);
    [[114, 232], [192, 232]].forEach(([x, y], i) => D.house(town, x, y, 0.68, { dome: i === 1 }));
    const storm = condCloud(s, 153, 104, L("الحرج والمشقة", "hardship"), GREY, false);
    const canopy = D.el("path", { d: "M74 232 Q74 138 153 132 Q232 138 232 232", fill: "rgba(246,223,164,.1)", stroke: C.gold, "stroke-width": 3.5 }, s);
    const mercyTag = K.pill(s, 153, 154, L("فضل الله ورحمته", "His favour and mercy"), { size: 12.5, color: C.goldSoft, stroke: C.gold });
    const rain = D.g(s);
    for (let i = 0; i < 10; i++) D.el("line", { x1: 86 + i * 15, y1: 160 + (i % 3) * 8, x2: 94 + i * 15, y2: 170 + (i % 3) * 8, stroke: C.goldSoft, "stroke-width": 2, "stroke-linecap": "round", opacity: 0 }, rain);
    // repentance: a man who did wrong turns to Allah; the door opens and light falls on him
    const man = D.person(s, 380, 230, 0.86, { kind: "man", color: "#7d7290", cap: "#c9c0d8" });
    const door = K.litArch(s, 486, 232, 56, 96, 0.95);
    const bm = K.beam(s, 380, 70, 232, 26, 110, 0.3);
    const tawTag = K.pill(s, 396, 96, L("التوّاب يقبل من رجع إليه", "He accepts whoever turns back"), { size: 13, color: C.teal, stroke: C.teal });
    // wisdom: a big balanced scale of His law, between the homes and the man
    const bal = D.balance(s, 300, 152, 0.64);
    const wiseTag = K.pill(s, 296, 176, L("حكيم في شرعه", "Wise in His law"), { size: 14, color: C.goldSoft, stroke: C.gold });
    K.alive(s, storm);

    gsap.set(door.glow, { opacity: 0 });
    gsap.set(man.head, { rotation: 22, y: 5, transformOrigin: "50% 100%" });
    B(0);
    tl.from(D.kids(town), { opacity: 0, duration: 0.5 }, "<")
      .from(storm, { opacity: 0, y: -8, duration: 0.7 }, "<0.2")
      .to(storm, { y: 12, duration: 0.7, ease: "power1.in" }, ">")
      .fromTo(canopy, { opacity: 0, scaleY: 0, transformOrigin: "50% 100%" }, { opacity: 1, scaleY: 1, duration: 0.5, ease: "back.out(1.6)" }, "-=0.45")
      .to(storm, { y: -4, duration: 0.6, ease: "power2.out" }, ">")
      .from(mercyTag, { opacity: 0, duration: 0.4 }, "<")
      .to(rain.children, { opacity: 0.9, duration: 0.2, stagger: 0.05 }, "<")
      .to(rain.children, { y: 40, duration: 0.9, stagger: 0.05, ease: "none" }, "<")
      .to(rain.children, { opacity: 0, duration: 0.2, stagger: 0.05 }, "<0.7")
      .to(D.kids(town).map((h) => h.win), { opacity: 1, duration: 0.4, stagger: 0.2 }, "<");
    B(1);
    tl.from([man, door], { opacity: 0, duration: 0.5 }, "<")
      .to(door.glow, { opacity: 0.85, duration: 0.6 }, ">0.2")
      .fromTo(bm, { opacity: 0 }, { opacity: 1, duration: 0.7 }, "<")
      .from(tawTag, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    K.act(tl, man, "lift", ">0.2");
    tl.to(man.robe, { fill: "#a9bfd8", duration: 0.7 }, "<");
    K.sparkle(s, tl, 380, 120, "<0.2", { color: C.teal });
    B(2);
    tl.to([tawTag, storm], { opacity: 0, duration: 0.3 }, "<")
      .to(bm, { opacity: 0.4, duration: 0.3 }, "<")
      .from(bal, { opacity: 0, y: -10, duration: 0.5 }, "<0.2")
      .fromTo(bal.beam, { rotation: -10, svgOrigin: "0 0" }, { rotation: 0, svgOrigin: "0 0", duration: 1.2, ease: "elastic.out(1,0.5)" }, "<0.2")
      .from(wiseTag, { opacity: 0, duration: 0.4 }, "<0.2");
    K.lesson(s, tl, L("في شرع الله رحمة وحكمة", "Allah's law is full of mercy and wisdom"), ">0.1");
  };

  // designed for the taller frame: everything important stays within x 60…540
  A.revelation.tall = A.pureMatch.tall = A.repent.tall = A.lian.tall = A.mercyLaw.tall = true;
})();
