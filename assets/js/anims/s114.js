// Surah An-Nas (114): seeking refuge in the Lord, King and God of mankind from the hidden whisperer.
// Allah is never pictured: His protection is shown as a dome of light around the one who asks,
// and the whisperer is a small dark cloud that comes near, then shrinks and hides when Allah is remembered.
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;
  const mx = (x) => (K.isAr() ? 600 - x : x);
  const WISP = "#6a5a8e";

  // a dome of light (refuge) standing on the ground, centred on x
  function dome(p, x, y, r = 78) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("path", { d: `M${-r} 0 A ${r} ${r * 0.98} 0 0 1 ${r} 0 Z`, fill: "rgba(95,198,184,.2)", stroke: C.teal, "stroke-width": 3.2 }, G);
    D.el("path", { d: `M${-r * 0.72} ${-r * 0.3} Q${-r * 0.6} ${-r * 0.78} ${-r * 0.1} ${-r * 0.9}`, fill: "none", stroke: "#dffaf5", "stroke-width": 3, "stroke-linecap": "round", opacity: 0.55 }, G);
    return grp;
  }
  const growDome = (tl, d, pos) =>
    tl.fromTo(d, { opacity: 0, scale: 0.2, transformOrigin: "50% 100%" }, { opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.6)" }, pos);

  // the whisperer: a small dark cloud with a pale rim, so it is clear on a night sky
  function wisp(p, x, y, s = 0.5) {
    const c = D.cloud(p, x, y, s, WISP);
    c.setAttribute("style", "filter: drop-shadow(0 0 2px #cbb9ff)");
    return c;
  }
  // a wavy whisper line from (x1,y1) to (x2,y2)
  function whisperLine(p, x1, y1, x2, y2) {
    const n = 5, dx = (x2 - x1) / n, dy = (y2 - y1) / n;
    let d = `M${x1} ${y1}`;
    for (let i = 0; i < n; i++) d += ` q${dx / 2 + dy * 0.3} ${dy / 2 - dx * 0.3 * (i % 2 ? -1 : 1)} ${dx} ${dy}`;
    return D.el("path", { d, fill: "none", stroke: "#cbb9ff", "stroke-width": 2.4, "stroke-dasharray": "5 5", "stroke-linecap": "round" }, p);
  }
  const heartOn = (p, person, x, y, sc) => D.heart(p, x, y - 47 * sc / 0.9, 0.4 * sc / 0.9);
  const raiseHands = (tl, people, pos) =>
    tl.to(people.map((q) => q.armL), { rotation: 120, transformOrigin: "50% 6%", duration: 0.5, ease: "power2.out" }, pos)
      .to(people.map((q) => q.armR), { rotation: -120, transformOrigin: "50% 6%", duration: 0.5, ease: "power2.out" }, "<");

  function crown(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("ellipse", { cx: 0, cy: 6, rx: 34, ry: 9, fill: "#9a3b4a", stroke: D.OUT, "stroke-width": 1.6 }, G);
    D.el("path", { d: "M-24 0 L-28 -30 L-12 -16 L0 -36 L12 -16 L28 -30 L24 0 Z", fill: C.gold, stroke: D.OUT, "stroke-width": 1.8, "stroke-linejoin": "round" }, G);
    [[-28, -30], [0, -36], [28, -30]].forEach(([cx, cy]) => D.el("circle", { cx, cy, r: 3.6, fill: "#fff1c4", stroke: D.OUT, "stroke-width": 1 }, G));
    D.el("circle", { cx: 0, cy: -10, r: 4, fill: "#d94a5a", stroke: D.OUT, "stroke-width": 1 }, G);
    return grp;
  }

  function rock(p, x, y, w = 96, h = 52) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("path", { d: `M${-w / 2} 0 Q${-w / 2} ${-h * 0.7} ${-w * 0.2} ${-h} Q${w * 0.2} ${-h * 1.1} ${w * 0.38} ${-h * 0.6} Q${w / 2} ${-h * 0.3} ${w / 2} 0 Z`, fill: "#7d7a92", stroke: D.OUT, "stroke-width": 2, "stroke-linejoin": "round" }, G);
    D.el("path", { d: `M${-w * 0.3} ${-h * 0.75} Q${-w * 0.15} ${-h * 0.95} ${w * 0.05} ${-h * 0.95}`, fill: "none", stroke: "#fff", "stroke-width": 2.5, "stroke-linecap": "round", opacity: 0.3 }, G);
    return grp;
  }

  // 114:1 — Say: I seek refuge in the Lord of mankind
  A.nasLord = (s, tl, o, ctx) => {
    K.backdrop(s, "dusk", { y: 236, seed: 21 });
    const B = K.beats(s, tl, ctx, [
      [1, 1, "Say:"],
      [2, 2, "I seek refuge"],
      [3, 4, "in the Lord of mankind"],
    ]);
    const stand = K.rahl(s, mx(202), 238, 0.72);
    const standTag = K.tag(s, mx(202), 256, L("القرآن يعلّمنا", "the Quran teaches us"), 12.5, "#fff6dc");
    const d = dome(s, 300, 236, 74);
    const man = D.person(s, 300, 236, 0.92, { kind: "man", color: "#d9ccae" });
    const refuge = K.pill(s, 300, 116, L("أعوذ: ألتجئ وأحتمي", "I seek protection and shelter"), { size: 15, color: "#dffaf5", stroke: C.teal });
    const looks = [["woman", "#4f6f9a", 92], ["man", "#b8d0c8", 140], ["man", "#e0c38c", 462], ["woman", "#7a5a8e", 510]];
    const people = looks.map(([kind, color, x]) => D.person(s, mx(x), 236, 0.66, { kind, color }));
    const lord = K.pill(s, 300, 116, L("ربّ الناس: خلقهم ويرعاهم", "the Lord of all people: He made them and cares for them"), { size: 14, color: C.goldSoft });
    const light = K.beam(s, 300, 70, 240, 120, 520, 0.18);
    K.alive(s, man, people);

    B(0);
    tl.from(man, { opacity: 0, duration: 0.6 }, "<")
      .from(stand, { opacity: 0, y: 8, duration: 0.5 }, "<0.2")
      .from(standTag, { opacity: 0, duration: 0.4 }, ">-0.2");
    B(1);
    raiseHands(tl, [man], "<0.1");
    growDome(tl, d, "<0.2");
    tl.from(refuge, { opacity: 0, y: 8, duration: 0.4 }, ">-0.2");
    B(2);
    tl.to([refuge, stand, standTag], { opacity: 0, duration: 0.3 }, "<")
      .from(light, { opacity: 0, duration: 0.8 }, "<0.1")
      .from(people, { opacity: 0, duration: 0.5, stagger: 0.12 }, "<0.1")
      .from(lord, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    K.lesson(s, tl, L("نلجأ إلى الله ليحمينا", "We turn to Allah for protection"), ">0.4");
  };

  // 114:2 — the King of mankind
  A.nasKing = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 238, seed: 22 });
    const B = K.beats(s, tl, ctx, [[1, 2, "the King of mankind"]]);
    const houses = [D.house(s, mx(110), 238, 0.78), D.house(s, mx(490), 238, 0.78, { dome: true })];
    const looks = [["man", "#d9ccae", 196], ["woman", "#4e8a80", 240], ["woman", "#7a5a8e", 360], ["man", "#e0c38c", 404]];
    const people = looks.map(([kind, color, x]) => D.person(s, mx(x), 238, 0.62, { kind, color }));
    const cr = crown(s, 300, 206, 0.95);
    const kTag = K.pill(s, 300, 160, L("ملوك الأرض", "the kings of the earth"), { size: 13, color: "#fff6dc" });
    const kTag2 = K.pill(s, 300, 160, L("هم أيضًا عبيدٌ له", "they too belong to Him"), { size: 13, color: "#fff6dc" });
    const king = K.pill(s, 300, 100, L("مَلِك الناس: يملكهم ويدبّر أمورهم", "the true King: He owns them and runs their affairs"), { size: 14.5, color: "#ffe7a3", stroke: C.gold });
    const light = K.beam(s, 300, 80, 242, 140, 560, 0.2);
    K.alive(s, people);

    B(0);
    tl.from(houses, { opacity: 0, duration: 0.5, stagger: 0.15 }, "<")
      .from(people, { opacity: 0, duration: 0.5, stagger: 0.1 }, "<0.1");
    K.act(tl, cr, "popIn", ">-0.2", { fy: 1 });
    tl.from(kTag, { opacity: 0, duration: 0.3 }, "<0.1")
      .from(light, { opacity: 0, duration: 0.8 }, ">0.3")
      .from(king, { opacity: 0, y: 8, duration: 0.5 }, "<0.1")
      .to(cr, { opacity: 0.6, y: "+=4", duration: 0.6 }, "<0.2")
      .to(kTag, { opacity: 0, duration: 0.3 }, "<")
      .from(kTag2, { opacity: 0, duration: 0.4 }, ">-0.1");
    houses.forEach((h) => tl.to(h.win, { opacity: 1, duration: 0.4 }, "<"));
    K.lesson(s, tl, L("كل شيء ملك لله، وهو يدبّر أمره", "Everything belongs to Allah"), ">0.3");
  };

  // 114:3 — the God of mankind
  A.nasGod = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 23 });
    const B = K.beats(s, tl, ctx, [[1, 2, "the God of mankind"]]);
    const m = D.mosque(s, 290, 230, 0.85, "#cdb68a");
    const door = K.litArch(s, 290, 230, 22, 36, 0.95);
    const looks = [["man", "#d9ccae", 122], ["woman", "#4f6f9a", 176], ["man", "#b8d0c8", 230], ["man", "#e0c38c", 370], ["woman", "#7a5a8e", 424], ["man", "#cdb8d8", 478]];
    const people = looks.map(([kind, color, x]) => D.person(s, x, 244, 0.6, { kind, color }));
    const god = K.pill(s, 300, 84, L("إلهُ الناس: لا يستحق العبادة غيره", "the only One truly worthy of worship"), { size: 14.5, color: "#ffe7a3", stroke: C.gold });
    K.alive(s, people);

    B(0);
    tl.from(m, { opacity: 0, y: 10, duration: 0.6 }, "<")
      .from(door, { opacity: 0, duration: 0.5 }, ">-0.2")
      .to(D.kids(m.windows), { opacity: 0.95, duration: 0.6 }, "<")
      .from(people, { opacity: 0, duration: 0.5, stagger: 0.1 }, "<0.1")
      .from(god, { opacity: 0, y: 8, duration: 0.5 }, ">-0.2");
    K.lesson(s, tl, L("نعبد الله وحده، ولا نسأل إلا إياه", "We worship Allah alone"), ">0.6");
  };

  // 114:4 — from the evil of the whisperer, who withdraws
  A.nasWhisperer = (s, tl, o, ctx) => {
    K.backdrop(s, "dusk", { y: 238, seed: 24 });
    const B = K.beats(s, tl, ctx, [
      [1, 3, "from the evil of the whisperer"],
      [4, 4, "who withdraws when Allah is remembered"],
    ]);
    const man = D.person(s, mx(390), 238, 0.92, { kind: "man", color: "#b8d0c8" });
    const hrt = heartOn(s, man, mx(390), 238, 0.92);
    const w = wisp(s, mx(220), 142, 0.52);
    const wTag = K.tag(s, mx(220), 186, L("الوسواس", "the whisperer"), 14, "#e7defa");
    const line = whisperLine(s, mx(256), 146, mx(368), 160);
    const wb = K.darkBubble(s, mx(220), 92, 120, L("افعلها، لن يراك أحد…", "do it, no one will see…"));
    const rk = rock(s, mx(118), 240, 100, 54);
    const say = D.bubble(s, mx(400), 110, 130, L("أعوذ بالله", "I seek refuge in Allah"), { fill: "#123d3a", stroke: C.teal, color: "#dffaf5", size: 15 });
    const hides = K.pill(s, mx(150), 160, L("يختفي ويتأخر", "it shrinks back and hides"), { size: 13.5, color: "#dffaf5", stroke: C.teal });
    K.alive(s, man, w);

    B(0);
    tl.from([man, hrt], { opacity: 0, duration: 0.6 }, "<")
      .from(rk, { opacity: 0, duration: 0.4 }, "<")
      .from(w, { opacity: 0, x: mx(-140) - mx(0), duration: 1, ease: "power2.out" }, "<0.2")
      .from(wTag, { opacity: 0, duration: 0.3 }, ">-0.2");
    K.act(tl, wb, "popIn", ">", { fy: 1 });
    D.drawIn(tl, line, 0.6, "<0.1");
    tl.to(hrt, { opacity: 0.55, duration: 0.5 }, ">");
    B(1);
    K.act(tl, say, "popIn", "<0.1", { fy: 1 });
    tl.to(hrt, { opacity: 1, duration: 0.4 }, ">-0.1");
    K.act(tl, wb, "popOut", "<");
    tl.to([line, wTag], { opacity: 0, duration: 0.3 }, "<")
      .to(w, { x: mx(118) - mx(220), y: 92, scale: 0.55, transformOrigin: "50% 50%", duration: 1, ease: "power2.in" }, ">")
      .to(w, { opacity: 0, duration: 0.3 }, ">-0.2")
      .from(hides, { opacity: 0, y: 6, duration: 0.4 }, "<");
    K.sparkle(s, tl, mx(390), 186, "<", { color: C.rose });
    K.lesson(s, tl, L("ذكر الله يطرد الوسواس", "Remembering Allah drives the whisperer away"), ">0.3");
  };

  // 114:5 — who whispers into the hearts of people
  A.nasHearts = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 238, seed: 25 });
    const B = K.beats(s, tl, ctx, [
      [1, 2, "who whispers"],
      [3, 5, "into the hearts of people"],
    ]);
    const xs = [mx(150), 300, mx(450)];
    const looks = [["man", "#d9ccae"], ["woman", "#4e8a80"], ["man", "#e0c38c"]];
    const people = xs.map((x, i) => D.person(s, x, 238, 0.9, { kind: looks[i][0], color: looks[i][1] }));
    const hearts = xs.map((x) => heartOn(s, null, x, 238, 0.9));
    const words = [L("شك", "doubt"), L("غضب", "anger"), L("كسل", "laziness")];
    const ws = xs.map((x) => wisp(s, x + 44, 128, 0.34));
    const bubbles = xs.map((x, i) => K.darkBubble(s, x + 22, 90, 76, words[i]));
    const inTag = K.pill(s, 300, 90, L("الوسوسة تصل إلى القلوب", "the whispers sink into their hearts"), { size: 15, color: "#e7defa", stroke: "#7a6aa8" });
    K.alive(s, people);

    B(0);
    tl.from(people, { opacity: 0, duration: 0.5, stagger: 0.12 }, "<")
      .from(hearts, { opacity: 0, duration: 0.4 }, "<0.2")
      .from(ws, { opacity: 0, x: 40, y: -30, duration: 0.8, stagger: 0.15, ease: "power2.out" }, ">-0.1");
    bubbles.forEach((b, i) => K.act(tl, b, "popIn", i ? "<0.15" : ">-0.2", { fy: 1 }));
    B(1);
    tl.to(bubbles, { opacity: 0, duration: 0.3 }, "<")
      .from(inTag, { opacity: 0, y: 8, duration: 0.4 }, "<0.1")
      .to(ws, { x: -14, y: 50, scale: 0.8, transformOrigin: "50% 50%", duration: 1, ease: "power1.inOut" }, "<");
    tl.to(hearts.map((h) => h.shape), { fill: "#8c5a78", duration: 0.6 }, ">-0.2");
    K.lesson(s, tl, L("احمِ قلبك بذكر الله", "Guard your heart by remembering Allah"), ">0.4");
  };

  // 114:6 — from among the jinn and mankind
  A.nasJinnMen = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 238, seed: 26 });
    const B = K.beats(s, tl, ctx, [
      [1, 2, "from among the jinn"],
      [3, 3, "and from people"],
    ]);
    const me = D.person(s, 300, 238, 0.9, { kind: "woman", color: "#4f6f9a" });
    const d = dome(s, 300, 238, 72);
    const jw = wisp(s, mx(140), 140, 0.62);
    const jTag = K.pill(s, mx(150), 196, L("الجنّ الذين لا نراهم", "the unseen jinn"), { size: 13, color: "#e7defa", stroke: "#7a6aa8" });
    const jLine = whisperLine(s, mx(186), 150, mx(262), 172);
    const bad = D.person(s, mx(470), 238, 0.88, { kind: "man", color: "#5b4e66", cap: "#8a7f95" });
    const bTag = K.pill(s, mx(470), 84, L("ومن الناس", "and some people"), { size: 13, color: "#e7defa", stroke: "#7a6aa8" });
    const bb = K.darkBubble(s, mx(452), 126, 120, L("الكل يفعلها!", "everyone does it!"));
    const safe = K.pill(s, 300, 84, L("يحفظ الله من استعاذ به", "Allah protects whoever seeks refuge in Him"), { size: 14, color: "#dffaf5", stroke: C.teal });
    K.alive(s, me, jw);

    B(0);
    tl.from(me, { opacity: 0, duration: 0.5 }, "<")
      .from(jw, { opacity: 0, x: mx(-120) - mx(0), duration: 0.9, ease: "power2.out" }, "<0.1")
      .from(jTag, { opacity: 0, duration: 0.3 }, ">-0.2");
    D.drawIn(tl, jLine, 0.6, ">-0.1");
    B(1);
    tl.from(bad, { opacity: 0, duration: 0.5 }, "<")
      .from(bTag, { opacity: 0, duration: 0.3 }, "<0.2");
    K.act(tl, bad, "point", ">", { side: K.isAr() ? 1 : -1, deg: 80 });
    K.act(tl, bb, "popIn", "<0.1", { fy: 1 });
    // she seeks refuge: the dome of light, and both whispers are pushed back
    raiseHands(tl, [me], ">0.3");
    growDome(tl, d, "<0.2");
    tl.to(bTag, { opacity: 0, duration: 0.3 }, "<")
      .to([jw, jLine], { x: mx(-30) - mx(0), opacity: 0.35, duration: 0.6 }, ">-0.1")
      .to(bb, { opacity: 0.35, duration: 0.6 }, "<")
      .from(safe, { opacity: 0, y: 8, duration: 0.4 }, "<0.1");
    K.lesson(s, tl, L("نستعيذ بالله من كل وسوسة", "We seek refuge in Allah from every evil whisper"), ">0.4");
  };

  ["nasLord", "nasKing", "nasGod", "nasWhisperer", "nasHearts", "nasJinnMen"].forEach((n) => (A[n].tall = true));
})();
