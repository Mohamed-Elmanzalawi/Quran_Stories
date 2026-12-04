// Chapter 3 (ayat 27–34): manners of the home — asking permission, lowering the gaze,
// modesty, marriage, chastity and freedom.
// Storybook style (as ayat 2 and 4): layered backdrops, faceless people who keep one pose
// (they only fade in, point, bow the head or move slowly in a straight line), lively symbols.
// Everything important stays within x 70…530 and below y 65 (the taller phone frame).
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;

  // ---------- local shapes ----------
  // three small "knock" arcs beside a door
  function knocks(p, x, y) {
    const grp = D.g(p);
    for (let i = 0; i < 3; i++) D.el("path", { d: `M${x + i * 8} ${y - 10 - i * 5} Q${x + 8 + i * 8} ${y} ${x + i * 8} ${y + 10 + i * 5}`, fill: "none", stroke: "#fff1c4", "stroke-width": 3.2, "stroke-linecap": "round", opacity: 0 }, grp);
    return grp;
  }
  const knock = (tl, k, pos) => tl.fromTo(k.children, { opacity: 0 }, { opacity: 1, duration: 0.12, stagger: 0.08, yoyo: true, repeat: 5, immediateRender: false }, pos);

  // a water jar, a sack of goods — the "provisions" of a rest-house
  function jar(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-8 -34 H8 V-28 Q20 -22 18 -8 Q16 4 0 4 Q-16 4 -18 -8 Q-20 -22 -8 -28 Z", fill: "#b8743f", stroke: D.OUT, "stroke-width": 1.5 }, G);
    D.el("path", { d: "M-12 -16 Q0 -12 12 -16", stroke: C.gold, "stroke-width": 1.5, fill: "none" }, G);
    return grp;
  }
  function sack(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-16 4 Q-22 -16 -8 -26 L-10 -32 H10 L8 -26 Q22 -16 16 4 Z", fill: "#cfae7a", stroke: D.OUT, "stroke-width": 1.5 }, G);
    D.el("path", { d: "M-9 -27 H9", stroke: "#8a5a30", "stroke-width": 2 }, G);
    return grp;
  }
  function rug(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("rect", { x: -22, y: -10, width: 44, height: 12, rx: 3, fill: "#9a3d3d", stroke: D.OUT, "stroke-width": 1.3 }, G);
    D.el("path", { d: "M-16 -4 H16", stroke: C.goldSoft, "stroke-width": 1.5, "stroke-dasharray": "3 3" }, G);
    return grp;
  }
  // a chest: open (coins showing) or closed
  function chest(p, x, y, s = 1, open = false) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    if (open) for (let i = 0; i < 3; i++) D.coin(G, -12 + i * 12, -24, 6);
    D.el("rect", { x: -26, y: -22, width: 52, height: 26, rx: 3, fill: "#7a4f2c", stroke: D.OUT, "stroke-width": 1.5 }, G);
    D.el("path", { d: open ? "M-26 -22 L-30 -46 Q0 -54 22 -44 L26 -22" : "M-26 -22 Q0 -40 26 -22 Z", fill: open ? "none" : "#8a5a30", stroke: D.OUT, "stroke-width": 1.5 }, G);
    D.el("rect", { x: -4, y: -16, width: 8, height: 9, fill: C.gold, stroke: D.OUT, "stroke-width": 0.8 }, G);
    return grp;
  }
  // a small hand-bell with sound waves (grp.waves, grp.bell)
  function bellIcon(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    const bell = D.g(G);
    D.el("path", { d: "M-18 12 Q-16 -4 -12 -10 Q-8 -22 0 -22 Q8 -22 12 -10 Q16 -4 18 12 Z", fill: "url(#goldBar)", stroke: D.OUT, "stroke-width": 1.6, "stroke-linejoin": "round" }, bell);
    D.el("rect", { x: -21, y: 10, width: 42, height: 5, rx: 2.5, fill: C.gold, stroke: D.OUT, "stroke-width": 1.2 }, bell);
    D.el("circle", { cx: 0, cy: 18, r: 4, fill: "#8a6326", stroke: D.OUT, "stroke-width": 1 }, bell);
    D.el("circle", { cx: 0, cy: -25, r: 3.5, fill: "none", stroke: C.gold, "stroke-width": 2 }, bell);
    const waves = D.g(G, { opacity: 0 });
    [1, 2].forEach((i) => {
      D.el("path", { d: `M${22 + i * 8} ${-12 - i * 3} Q${30 + i * 10} 2 ${22 + i * 8} ${16 + i * 3}`, fill: "none", stroke: C.goldSoft, "stroke-width": 2.5, "stroke-linecap": "round" }, waves);
      D.el("path", { d: `M${-22 - i * 8} ${-12 - i * 3} Q${-30 - i * 10} 2 ${-22 - i * 8} ${16 + i * 3}`, fill: "none", stroke: C.goldSoft, "stroke-width": 2.5, "stroke-linecap": "round" }, waves);
    });
    grp.bell = bell; grp.waves = waves;
    return grp;
  }
  // a red "not allowed" sign (a ring with a slash) to put over a symbol
  function noSign(p, x, y, r = 34) {
    const grp = D.place(p, x, y), G = grp.inner;
    D.el("circle", { r, fill: "rgba(60,10,14,.18)", stroke: C.red, "stroke-width": 5 }, G);
    D.el("line", { x1: -r * 0.7, y1: -r * 0.7, x2: r * 0.7, y2: r * 0.7, stroke: C.red, "stroke-width": 5, "stroke-linecap": "round" }, G);
    return grp;
  }
  // a walking stick beside a figure whose feet are at (x, y)
  function cane(p, x, y, sc = 1) {
    return D.el("path", { d: `M${x + 30 * sc} ${y} L${x + 30 * sc} ${y - 52 * sc} Q${x + 30 * sc} ${y - 60 * sc} ${x + 22 * sc} ${y - 58 * sc}`, fill: "none", stroke: "#7a4f2c", "stroke-width": 3, "stroke-linecap": "round" }, p);
  }
  // a short chain ending in a peg in the ground (links: grp.links)
  function chain(p, x0, y, n = 4) {
    const grp = D.g(p);
    const links = [];
    for (let i = 0; i < n; i++) links.push(D.chainLink(grp, x0 + i * 19, y, i % 2 ? 90 : 0));
    const peg = D.el("rect", { x: x0 + n * 19 - 6, y: y - 6, width: 8, height: 30, rx: 2, fill: "#5d6480", stroke: D.OUT, "stroke-width": 1.2 }, grp);
    grp.links = links; grp.peg = peg;
    return grp;
  }
  // falling coins into a spot
  function coinRain(p, x, y, n = 8, spread = 60) {
    const grp = D.g(p);
    for (let i = 0; i < n; i++) D.coin(grp, x - spread / 2 + ((i * 37) % spread), y - (i % 3) * 5, 7);
    return grp;
  }
  const rainCoins = (tl, grp, pos, fall = 150) =>
    tl.from(D.kids(grp), { y: -fall, opacity: 0, duration: 0.7, stagger: 0.12, ease: "bounce.out" }, pos);
  // a person fades in and keeps one pose
  const appear = (tl, figs, pos, stagger = 0.15) => tl.from(figs, { opacity: 0, duration: 0.5, stagger }, pos);
  const fadeOut = (tl, nodes, pos, d = 0.35) => tl.to(nodes, { opacity: 0, duration: d }, pos);
  const show = (tl, nodes, pos, d = 0.35) => tl.from(nodes, { opacity: 0, duration: d }, pos);

  // ---------- 24:27–28 — the visitor at someone else's door ----------
  // his own small house on the left, the house he visits on the right (door at x ≈ 397…429)
  function visitScene(s, kind, seed) {
    K.backdrop(s, kind, { y: 232, seed });
    const own = D.house(s, 118, 232, 1.05, { wall: "#b39370" });
    const h = D.house(s, 432, 232, 1.6);
    const kn = knocks(s, 374, 186);
    return { own, h, kn };
  }
  const visitor = (s, x) => D.person(s, x, 230, 0.9, { kind: "man", color: "#5f7fa6", cap: "#eef0fb" });

  A.seekLeave = (s, tl, o, ctx) => {
    const { own, h, kn } = visitScene(s, "dusk", 27);
    const B = K.beats(s, tl, ctx, [
      [1, 3, "O you who believe,"],
      [4, 8, "do not enter houses other than your own"],
      [9, 10, "until you ask permission"],
      [11, 13, "and greet their people."],
      [14, 16, "That is better for you,"],
      [17, 18, "so that you may take heed."],
    ]);
    const man = visitor(s, 180);
    const ownTag = K.tag(s, 118, 250, L("بيتك", "your house"), 12, "#e9d2a8");
    const notYours = K.pill(s, 432, 108, L("بيت غيرك", "not your house"), { size: 13, color: "#ffd0c8", stroke: C.red });
    const stop = K.mark(s, 413, 190, false, 0.8);
    const ask = D.bubble(s, 296, 114, 120, L("أأدخل؟", "May I come in?"), { size: 14 });
    const salam = D.bubble(s, 322, 114, 150, L("السلام عليكم", "Peace be upon you"), { size: 14 });
    const reply = D.bubble(s, 466, 108, 110, L("تفضّل", "Come in!"), { size: 14, fill: "#3a3018", stroke: C.gold });
    const ok = K.mark(s, 413, 190, true, 0.8);
    const better = K.pill(s, 230, 112, L("خيرٌ لكم", "better for you"), { size: 14, color: C.teal, stroke: C.teal });
    const hrt = D.heart(s, 150, 112, 0.5, C.rose);
    K.alive(s, man);

    B(0);
    tl.from([own, h], { opacity: 0, duration: 0.6, stagger: 0.2 }, "<");
    appear(tl, man, "<0.3");
    show(tl, ownTag, "<0.2");
    B(1);
    // he walks over, slowly and straight, to a house that is not his
    tl.to(man, { x: 160, duration: 1.8, ease: "sine.inOut" }, "<");
    tl.from(notYours, { opacity: 0, y: 8, duration: 0.4 }, "<0.6");
    K.act(tl, stop, "popIn", ">", { fy: 0.5 });
    B(2);
    fadeOut(tl, stop, "<");
    // he knocks and asks
    K.act(tl, man, "point", "<0.1", { side: 1, deg: 70 });
    knock(tl, kn, "<0.2");
    K.act(tl, ask, "popIn", "<0.3", { fy: 1 });
    B(3);
    fadeOut(tl, [ask, notYours], "<");
    tl.to(man.armR, { rotation: 0, duration: 0.4 }, "<");
    K.act(tl, salam, "popIn", "<0.2", { fy: 1 });
    tl.to(h.win, { opacity: 1, duration: 0.5 }, ">0.3");
    K.act(tl, reply, "popIn", "<0.3", { fy: 1 });
    B(4);
    fadeOut(tl, [salam, reply], "<");
    // invited: the door opens and he goes in
    tl.to(h.door, { scaleX: 0.1, transformOrigin: "0% 50%", duration: 0.8 }, "<0.1");
    K.act(tl, ok, "popIn", "<0.2", { fy: 0.5 });
    tl.to(man, { x: 233, duration: 1.4, ease: "sine.inOut" }, ">")
      .to(man, { opacity: 0, duration: 0.5 }, ">-0.4")
      .from(better, { opacity: 0, y: 8, duration: 0.4 }, "<");
    K.act(tl, hrt, "popIn", "<0.2", { fy: 0.5 });
    K.sparkle(s, tl, 413, 170, "<", { color: C.goldSoft });
    B(5);
    K.lesson(s, tl, L("الاستئذان يحفظ حرمة البيوت", "Asking permission guards the privacy of homes"), "<");
  };

  // ---------- 24:28 — nobody home / "go back" ----------
  A.goBack = (s, tl, o, ctx) => {
    const { own, h, kn } = visitScene(s, "night", 28);
    const B = K.beats(s, tl, ctx, [
      [1, 5, "If you find no one in it,"],
      [6, 10, "do not enter until permission is given."],
      [11, 15, "If you are told 'Go back', then go back;"],
      [16, 18, "it is purer for you."],
      [19, 22, "And Allah knows what you do."],
    ]);
    const man = visitor(s, 340);
    const nobody = K.pill(s, 432, 108, L("لا أحد في البيت", "no one inside"), { size: 13, color: "#cdbf9c" });
    const q = D.text(s, 466, 172, "?", 20, C.goldSoft);
    const stop = K.mark(s, 413, 190, false, 0.8);
    const wait = K.pill(s, 230, 108, L("لا تدخل حتى يُؤذن لك", "wait for permission"), { size: 13, color: "#ffd0c8", stroke: C.red });
    const back = D.bubble(s, 462, 108, 120, L("ارجع", "Please go back"), { size: 14, fill: "#3a3018", stroke: C.gold });
    const steps = D.g(s);
    for (let i = 0; i < 5; i++) D.footprint(steps, 318 - i * 30, 243 + (i % 2) * 8, 0.85, -90, "#7fe0d2");
    const purer = K.pill(s, 190, 104, L("أزكى لكم", "purer for you"), { size: 14, color: C.teal, stroke: C.teal });
    const ok = K.mark(s, 258, 104, true, 0.8);
    const light = K.beam(s, 300, 64, 240, 60, 480, 0.16);
    const knows = K.tag(s, 432, 254, L("الله عليم بما تعملون", "Allah knows what you do"), 12, C.goldSoft);
    K.alive(s, man);

    B(0);
    tl.from([own, h], { opacity: 0, duration: 0.6, stagger: 0.2 }, "<");
    appear(tl, man, "<0.3");
    K.act(tl, man, "point", ">", { side: 1, deg: 70, hold: 1.2 });
    knock(tl, kn, "<0.2");
    show(tl, q, ">-0.6", 0.3);
    tl.from(nobody, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    B(1);
    K.act(tl, stop, "popIn", "<", { fy: 0.5 });
    tl.from(wait, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    B(2);
    fadeOut(tl, [nobody, q, wait], "<");
    tl.to(h.win, { opacity: 1, duration: 0.4 }, "<0.2");
    K.act(tl, back, "popIn", ">", { fy: 1 });
    // he goes back calmly: a slow, straight walk home
    tl.to(man, { x: -150, duration: 2.4, ease: "sine.inOut" }, ">0.3")
      .from(D.kids(steps), { opacity: 0, stagger: 0.4, duration: 0.25 }, "<0.3");
    B(3);
    fadeOut(tl, [back, stop], "<");
    tl.from(purer, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    K.act(tl, ok, "popIn", "<0.2", { fy: 0.5 });
    K.sparkle(s, tl, 190, 140, "<", { color: C.teal });
    B(4);
    tl.from(light, { opacity: 0, duration: 1 }, "<");
    steps.querySelectorAll("ellipse, circle").forEach((n, i) => tl.to(n, { fill: C.gold, duration: 0.3 }, i ? "<0.04" : "<0.2"));
    show(tl, knows, "<0.2", 0.4);
    K.lesson(s, tl, L("الرجوع بأدب أطهر من الإلحاح", "Leaving politely is purer than insisting"), ">");
  };

  // ---------- 24:29 — places where no one lives ----------
  A.inn = (s, tl, o, ctx) => {
    K.backdrop(s, "desert", { y: 232 });
    const B = K.beats(s, tl, ctx, [
      [1, 8, "No blame on you for entering houses not lived in"],
      [9, 11, "in which there is benefit for you."],
      [12, 17, "Allah knows what you reveal and what you conceal."],
    ]);
    // a travellers' rest-house with three open arches
    const inn = D.place(s, 410, 232);
    D.el("rect", { x: -104, y: -84, width: 208, height: 84, fill: "#c9a06a", stroke: D.OUT, "stroke-width": 1.6 }, inn.inner);
    D.el("rect", { x: 40, y: -83, width: 63, height: 82, fill: "#a5804f", opacity: 0.5 }, inn.inner);
    D.el("rect", { x: -110, y: -92, width: 220, height: 10, rx: 3, fill: "#a77d4a", stroke: D.OUT, "stroke-width": 1.4 }, inn.inner);
    [-68, 0, 68].forEach((x) => D.el("path", { d: `M${x - 22} 0 V-44 Q${x} -68 ${x + 22} -44 V0 Z`, fill: "#3a2a1a", stroke: D.OUT, "stroke-width": 1.4 }, inn.inner));
    const sign = K.pill(s, 410, 122, L("استراحة للمسافرين", "a rest-house for travellers"), { size: 12.5, color: "#3a2512", fill: "#f4dcae", stroke: "#8a6a44" });
    const empty = K.tag(s, 410, 250, L("لا يسكنها أحد", "no one lives here"), 12, "#4a2e14");
    const man = D.person(s, 120, 230, 0.9, { kind: "man", color: "#7a9a8e", cap: "#f4ecd8" });
    const ok = K.mark(s, 252, 128, true, 0.9);
    const noAsk = K.pill(s, 252, 98, L("بلا استئذان", "no need to ask"), { size: 13, color: C.teal, stroke: C.teal });
    const goods = D.g(s);
    jar(goods, 342, 230, 1.1); sack(goods, 410, 230, 1.15); rug(goods, 478, 230, 1.2);
    const goodsTag = K.tag(s, 410, 250, L("ماء · مأوى · متاع", "water · shelter · goods"), 12, "#4a2e14");
    // what is shown and what is hidden, under falling light
    const light = K.beam(s, 140, 66, 232, 30, 190, 0.32, "#fff6d6");
    const knows = K.pill(s, 140, 116, L("الله يعلم", "Allah knows"), { size: 13, color: C.goldSoft });
    const shown = chest(s, 100, 228, 0.95, true);
    const hidden = chest(s, 178, 228, 0.95, false);
    const tShown = K.tag(s, 100, 250, L("ما تُبدون", "revealed"), 12, "#4a2e14");
    const tHidden = K.tag(s, 178, 250, L("ما تكتمون", "concealed"), 12, "#4a2e14");
    K.alive(s, man);

    B(0);
    tl.from(inn, { opacity: 0, y: 14, duration: 0.6 }, "<")
      .from(sign, { opacity: 0, y: -8, duration: 0.4 }, "<0.3");
    show(tl, empty, "<0.2", 0.4);
    appear(tl, man, "<");
    tl.to(man, { x: 135, duration: 1.8, ease: "sine.inOut" }, ">");
    K.act(tl, ok, "popIn", ">-0.2", { fy: 0.5 });
    show(tl, noAsk, "<0.2", 0.3);
    B(1);
    fadeOut(tl, empty, "<");
    K.act(tl, man, "point", "<", { side: 1, deg: 75, hold: 1.6 });
    tl.from(D.kids(goods), { opacity: 0, scale: 0.3, transformOrigin: "50% 100%", stagger: 0.3, duration: 0.45, ease: "back.out(2)" }, "<0.2");
    show(tl, goodsTag, ">", 0.4);
    B(2);
    fadeOut(tl, [ok, noAsk], "<");
    tl.from(light, { opacity: 0, duration: 0.8 }, "<0.2");
    K.act(tl, shown, "popIn", "<0.2");
    show(tl, tShown, "<0.2", 0.3);
    K.act(tl, hidden, "popIn", ">0.1");
    show(tl, tHidden, "<0.2", 0.3);
    tl.from(knows, { opacity: 0, y: 8, duration: 0.4 }, ">");
    K.lesson(s, tl, L("المكان العام بلا ساكن يُدخل بلا استئذان", "A place where no one lives may be entered without asking"), ">0.2");
  };

  // ---------- 24:30 — lowering the gaze (men) ----------
  A.gaze = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 30 });
    const B = K.beats(s, tl, ctx, [
      [1, 2, "Tell the believing men"],
      [3, 5, "to lower their gaze"],
      [6, 7, "and guard their chastity."],
      [8, 10, "That is purer for them."],
      [11, 15, "Allah is Aware of what they do."],
    ]);
    const haze = D.smoke(s, 448, 122, 0.85, "#c77aa8");
    const hazeTag = K.tag(s, 452, 170, L("ما لا يحل", "what is not allowed"), 12, "#f7cdd8");
    // his line of sight: level at first, then lowered to the ground
    const sight = D.el("line", { x1: 244, y1: 160, x2: 410, y2: 138, stroke: "#fff1c4", "stroke-width": 3.5, "stroke-dasharray": "4 7", "stroke-linecap": "round" }, s);
    const man = D.person(s, 230, 230, 0.9, { kind: "man", color: "#4e7a8a", cap: "#eef0fb" });
    const manTag = K.tag(s, 230, 250, L("المؤمن", "a believing man"), 12, C.goldSoft);
    const lower = K.pill(s, 230, 106, L("يغضّ بصره", "he lowers his gaze"), { size: 13, color: C.teal, stroke: C.teal });
    const shd = D.shield(s, 340, 184, 0.8);
    const shTag = K.tag(s, 340, 236, L("حفظ العفة", "guards his chastity"), 12, C.teal);
    const hrtGlow = D.glow(s, 118, 140, 40, "Gold", 0);
    const hrt = D.heart(s, 118, 140, 0.7, "#7a7f99");
    const pure = K.tag(s, 118, 178, L("أزكى لهم", "purer for them"), 12, C.goldSoft);
    const light = K.beam(s, 230, 64, 236, 40, 170, 0.26);
    K.alive(s, man, haze);

    B(0);
    appear(tl, man, "<");
    show(tl, manTag, "<0.3", 0.4);
    B(1);
    tl.from([haze, hazeTag], { opacity: 0, duration: 0.6 }, "<");
    tl.from(sight, { opacity: 0, duration: 0.4 }, ">-0.1");
    // he bows his head and his sight drops to the ground
    K.act(tl, man, "droop", ">0.4", { deg: 13 });
    tl.to(sight, { rotation: 30, svgOrigin: "244 160", duration: 0.8, ease: "power2.inOut" }, "<")
      .to(haze, { opacity: 0.55, duration: 0.8 }, "<");
    tl.from(lower, { opacity: 0, y: 8, duration: 0.4 }, "<0.4");
    B(2);
    fadeOut(tl, sight, "<");
    K.act(tl, shd, "popIn", "<0.2", { fy: 0.5 });
    show(tl, shTag, "<0.3", 0.3);
    B(3);
    K.act(tl, hrt, "popIn", "<", { fy: 0.5 });
    tl.to(hrt.shape, { fill: C.teal, duration: 0.6 }, ">")
      .to(hrtGlow, { opacity: 0.9, duration: 0.6 }, "<");
    show(tl, pure, "<0.3", 0.3);
    K.sparkle(s, tl, 118, 130, "<", { color: C.teal });
    B(4);
    tl.from(light, { opacity: 0, duration: 1 }, "<");
    K.lesson(s, tl, L("غضّ البصر يحفظ القلب", "Lowering the gaze guards the heart"), "<0.3");
  };

  // ---------- 24:31 — modesty of the believing women ----------
  A.modesty = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 31 });
    const B = K.beats(s, tl, ctx, [
      [1, 7, "Tell the believing women to lower their gaze and guard their chastity"],
      [8, 14, "and not show their adornment, except what normally appears,"],
      [15, 18, "and to draw their head-covers over their chests,"],
      [19, 23, "and not show their adornment except to their husbands,"],
      [24, 35, "or fathers, sons, brothers, nephews… (close family)"],
      [48, 56, "or men with no desire, or children unaware…"],
      [63, 70, "nor stamp their feet to reveal hidden adornment."],
      [71, 76, "And turn to Allah in repentance, all of you, O believers,"],
      [77, 78, "so that you may succeed."],
    ]);
    // the home (drawn first, behind everyone): a warm room with a roof line and a hanging lamp
    const home = D.g(s);
    D.el("path", { d: "M78 232 V112 L300 74 L522 112 V232 Z", fill: "#3a2a22", opacity: 0.85, stroke: "#a77d4a", "stroke-width": 4, "stroke-linejoin": "round" }, home);
    D.el("path", { d: "M86 232 V117 L300 82 L514 117 V232 Z", fill: "#fff1c4", opacity: 0.24 }, home);
    const homeTag = K.pill(s, 300, 112, L("داخل البيت: المحارم", "inside the home: close family"), { size: 12.5, color: "#f4dcae", stroke: "#a77d4a" });
    // the believing woman: always in khimar and abaya
    const woman = D.person(s, 300, 230, 0.9, { kind: "woman", color: "#4f5f8f", scarf: "#d9d3ec" });
    const drape = D.el("path", { d: "M-21 -55 Q0 -47 21 -55 L19 -33 Q0 -27 -19 -33 Z", fill: "#d9d3ec", stroke: D.OUT, "stroke-width": 1.4, "stroke-linejoin": "round" }, woman.body);
    woman.body.insertBefore(drape, woman.armL);
    gsap.set(drape, { scaleY: 0, transformOrigin: "50% 0%" });
    const wTag = K.tag(s, 300, 250, L("المؤمنة", "a believing woman"), 12, C.goldSoft);
    const lower = K.pill(s, 300, 112, L("تغضّ بصرها", "she lowers her gaze"), { size: 13, color: C.teal, stroke: C.teal });
    const shd = D.shield(s, 404, 182, 0.8);
    const shTag = K.tag(s, 404, 234, L("العفة", "chastity"), 12, C.teal);
    // adornment, kept covered
    const neck = D.necklace(s, 160, 150, 0.85);
    const nTag = K.tag(s, 160, 118, L("الزينة", "adornment"), 13, C.goldSoft);
    const cover = D.g(s);
    D.el("rect", { x: 108, y: 128, width: 104, height: 62, rx: 10, fill: "#8a7fc4", stroke: "#e9e1ff", "stroke-width": 2 }, cover);
    D.el("path", { d: "M130 132 Q126 160 132 186 M160 132 Q156 160 162 186 M190 132 Q186 160 192 186", fill: "none", stroke: "#6a5fa4", "stroke-width": 2.2, "stroke-linecap": "round" }, cover);
    const covTag = K.tag(s, 160, 210, L("مستورة", "kept covered"), 12, "#d9d3ec");
    const except = K.pill(s, 432, 150, L("إلا ما ظهر منها", "except what normally shows"), { size: 12, color: "#cfd6ee" });
    const khTag = K.pill(s, 432, 150, L("الخمار على الصدر", "khimar over the chest"), { size: 12.5, color: C.goldSoft });
    const khPtr = D.el("path", { d: "M372 158 Q350 172 326 180", fill: "none", stroke: C.goldSoft, "stroke-width": 2, "stroke-linecap": "round", "stroke-dasharray": "2 5" }, s);
    // the close family: small, still, labelled figures
    const fam = (x, kind, color, en, ar, sc = 0.6, extra) => {
      const grp = D.g(s);
      D.person(grp, x, 230, sc, { kind, color });
      if (extra) extra(grp);
      K.tag(grp, x, 249, L(ar, en), 12, "#f4dcae");
      return grp;
    };
    const husband = fam(230, "man", "#8a7a5e", "husband", "الزوج");
    const family = [fam(170, "man", "#6f8a6e", "father", "الأب"), fam(370, "man", "#7a6e9a", "son", "الابن"), fam(430, "man", "#9a6e6e", "brother", "الأخ")];
    const others = [fam(108, "man", "#8c8c8c", "no desire", "لا رغبة له", 0.6, (g) => cane(g, 108, 230, 0.6)), fam(490, "man", "#5f9a90", "child", "الطفل", 0.48)];
    // the anklet's sound: a bell, crossed out
    const bl = bellIcon(s, 430, 160, 1.1);
    const no = noSign(s, 430, 162, 36);
    const blTag = K.pill(s, 300, 112, L("لا تلفت الأنظار إلى الزينة الخفية", "no drawing attention to hidden adornment"), { size: 12, color: "#ffd0c8", stroke: C.red });
    // repentance: believers turn to the lit arch
    const arch = K.litArch(s, 448, 230, 60, 104, 0.9);
    const row = [["man", "#d9ccae"], ["woman", "#4f6f9a"], ["man", "#b8d0c8"], ["woman", "#7a5a8e"]].map(([kind, color], i) => D.person(s, 100 + i * 42, 230, 0.48, { kind, color }));
    const repent = K.pill(s, 300, 112, L("توبوا إلى الله جميعًا", "turn to Allah, all of you"), { size: 13, color: C.goldSoft });
    const win = K.mark(s, 448, 92, true, 0.9);
    // the arch and row sit behind the woman
    const wTop = K.top(woman, s);
    [arch, ...row].forEach((r) => s.insertBefore(K.top(r, s), wTop));
    gsap.set(arch.glow, { opacity: 0.25 });
    K.alive(s, woman, row);

    B(0);
    appear(tl, woman, "<");
    show(tl, wTag, "<0.3", 0.4);
    K.act(tl, woman, "droop", ">0.2", { deg: 13 });
    tl.from(lower, { opacity: 0, y: 8, duration: 0.4 }, "<0.3");
    K.act(tl, shd, "popIn", ">", { fy: 0.5 });
    show(tl, shTag, "<0.3", 0.3);
    B(1);
    fadeOut(tl, [lower, shd, shTag], "<");
    tl.from([neck, nTag], { opacity: 0, duration: 0.5 }, "<0.2")
      .from(cover, { scaleY: 0, transformOrigin: "50% 0%", duration: 0.8, ease: "power2.out" }, ">0.4");
    show(tl, covTag, "<0.4", 0.3);
    tl.from(except, { opacity: 0, y: 8, duration: 0.4 }, ">0.1");
    B(2);
    fadeOut(tl, [neck, nTag, cover, covTag, except], "<");
    // the khimar is drawn down over the chest
    tl.to(drape, { scaleY: 1, duration: 1, ease: "power2.out" }, "<0.3")
      .from([khTag, khPtr], { opacity: 0, duration: 0.4 }, "<0.5");
    B(3);
    fadeOut(tl, [khTag, khPtr, wTag], "<");
    tl.from(home, { opacity: 0, duration: 0.6 }, "<0.2");
    appear(tl, husband, ">-0.2");
    B(4);
    tl.from(homeTag, { opacity: 0, y: 8, duration: 0.4 }, "<");
    appear(tl, family, "<0.2", 0.3);
    B(5);
    appear(tl, others, "<", 0.3);
    B(6);
    fadeOut(tl, [home, homeTag, husband, family, others], "<", 0.4);
    tl.from(bl, { opacity: 0, duration: 0.4 }, "<0.3")
      .to(bl.waves, { opacity: 1, duration: 0.15, yoyo: true, repeat: 5 }, ">")
      .to(bl.bell, { rotation: 10, transformOrigin: "50% 0%", duration: 0.15, yoyo: true, repeat: 5 }, "<");
    K.act(tl, no, "popIn", ">", { fy: 0.5 });
    tl.from(blTag, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    B(7);
    fadeOut(tl, [bl, no, blTag], "<", 0.4);
    tl.from(arch, { opacity: 0, duration: 0.6 }, "<0.3");
    appear(tl, row, "<0.2", 0.15);
    tl.from(repent, { opacity: 0, y: 8, duration: 0.4 }, "<0.3");
    // she raises her hands calmly in du'a
    tl.to(woman.armL, { rotation: -40, transformOrigin: "50% 6%", duration: 0.9, ease: "sine.inOut" }, "<")
      .to(woman.armR, { rotation: 40, transformOrigin: "50% 6%", duration: 0.9, ease: "sine.inOut" }, "<");
    B(8);
    tl.to(arch.glow, { opacity: 0.9, duration: 0.8 }, "<");
    K.act(tl, win, "popIn", "<0.2", { fy: 0.5 });
    K.sparkle(s, tl, 448, 170, "<", { color: C.goldSoft });
    K.lesson(s, tl, L("الفلاح في طاعة الله والتوبة إليه", "Success lies in obeying Allah and turning back to Him"), ">");
  };

  // ---------- 24:32 — marry the single; Allah enriches ----------
  A.marriage = (s, tl, o, ctx) => {
    K.backdrop(s, "dawn", { y: 232 });
    const B = K.beats(s, tl, ctx, [
      [1, 3, "Marry off the single among you"],
      [4, 7, "and the righteous among your servants."],
      [8, 10, "If they are poor,"],
      [11, 14, "Allah will enrich them from His bounty."],
      [15, 17, "Allah is All-Encompassing, All-Knowing."],
    ]);
    const home = D.house(s, 300, 232, 1.45);
    const man = D.person(s, 150, 230, 0.86, { kind: "man", color: "#6f8fb0", cap: "#eef0fb" });
    const woman = D.person(s, 452, 230, 0.86, { kind: "woman", color: "#8a5f7a", scarf: "#eadbe6" });
    const t1 = K.tag(s, 150, 250, L("أعزب", "single"), 12, "#fff1c4");
    const t2 = K.tag(s, 452, 250, L("عزباء", "single"), 12, "#fff1c4");
    const homeTag = K.tag(s, 300, 250, L("زواج وبيت جديد", "married: a new home"), 12, "#fff1c4");
    const hrt = D.heart(s, 300, 112, 0.5, C.rose);
    // the righteous servants: a second small couple and home
    const home2 = D.house(s, 118, 232, 0.95, { wall: "#b39370" });
    const pair2 = [D.person(s, 100, 230, 0.5, { kind: "man", color: "#9a8a6a" }), D.person(s, 136, 230, 0.5, { kind: "woman", color: "#5f7a8a" })];
    const t3 = K.tag(s, 118, 250, L("الصالحون", "the righteous"), 12, "#fff1c4");
    const ok2 = K.mark(s, 118, 140, true, 0.8);
    // poor → enriched
    const bw = K.bowl(s, 462, 226, 0.95);
    const poor = K.tag(s, 462, 250, L("فقراء", "poor"), 12, "#f4dcae");
    const coins = coinRain(s, 462, 210, 8, 40);
    const rich = K.tag(s, 462, 250, L("من فضل الله", "from His bounty"), 12, C.goldSoft);
    const wide = K.beam(s, 300, 64, 240, 120, 520, 0.18);
    const wideTag = K.pill(s, 300, 92, L("واسعٌ عليم", "All-Encompassing, All-Knowing"), { size: 13, color: C.goldSoft });
    K.alive(s, man, woman, pair2);

    B(0);
    appear(tl, [man, woman], "<", 0.2);
    show(tl, [t1, t2], "<0.3", 0.4);
    // they come together, slowly and straight, and a home is made
    fadeOut(tl, [t1, t2], ">0.3");
    tl.to(man, { x: 110, duration: 1.6, ease: "sine.inOut" }, "<")
      .to(woman, { x: -114, duration: 1.6, ease: "sine.inOut" }, "<")
      .from(home, { opacity: 0, duration: 0.8 }, "<0.6")
      .to(home.win, { opacity: 1, duration: 0.4 }, ">");
    K.act(tl, hrt, "popIn", "<", { fy: 0.5 });
    show(tl, homeTag, "<0.2", 0.4);
    B(1);
    tl.from(home2, { opacity: 0, duration: 0.6 }, "<");
    appear(tl, pair2, "<0.3", 0.2);
    show(tl, t3, "<0.2", 0.3);
    K.act(tl, ok2, "popIn", ">", { fy: 0.5 });
    tl.to(home2.win, { opacity: 1, duration: 0.4 }, "<");
    B(2);
    K.act(tl, bw, "popIn", "<");
    show(tl, poor, "<0.3", 0.3);
    B(3);
    fadeOut(tl, poor, "<");
    rainCoins(tl, coins, "<0.2");
    show(tl, rich, ">-0.3", 0.4);
    K.sparkle(s, tl, 462, 200, ">-0.2", { color: C.gold });
    B(4);
    tl.from(wide, { opacity: 0, duration: 1 }, "<")
      .from(wideTag, { opacity: 0, y: 8, duration: 0.4 }, "<0.3");
    K.lesson(s, tl, L("لا يمنع الفقرُ من الزواج", "Poverty should not stand in the way of marriage"), ">0.2");
  };

  // ---------- 24:33 — chastity, freedom contracts, no coercion ----------
  A.chastityFreedom = (s, tl, o, ctx) => {
    K.backdrop(s, "dawn", { y: 232 });
    const B = K.beats(s, tl, ctx, [
      [1, 5, "Let those who cannot find the means to marry keep chaste"],
      [6, 10, "until Allah enriches them from His bounty."],
      [11, 17, "Those of your servants who seek a freedom contract, grant it"],
      [18, 21, "if you know good in them,"],
      [22, 27, "and give them from Allah's wealth He gave you."],
      [28, 35, "Do not force your maidens into sin when they want chastity…"],
      [40, 48, "If one forces them, Allah is Forgiving, Merciful to them."],
    ]);
    // stage A: chaste and patient until Allah provides
    const man = D.person(s, 150, 230, 0.88, { kind: "man", color: "#6f8a9a", cap: "#eef0fb" });
    const shdA = D.shield(s, 222, 186, 0.75);
    const chTag = K.pill(s, 186, 108, L("يستعفف", "stays chaste"), { size: 13, color: C.teal, stroke: C.teal });
    const bw = K.bowl(s, 320, 226, 0.95);
    const bwTag = K.tag(s, 320, 250, L("لا يجد مالًا للزواج", "no means to marry"), 12, "#f4dcae");
    const hg = D.hourglass(s, 440, 172, 0.85);
    const hgTag = K.tag(s, 440, 232, L("صبر", "patience"), 12, "#f4dcae");
    const coins = coinRain(s, 320, 210, 6, 40);
    const rich = K.tag(s, 320, 250, L("يغنيه الله من فضله", "Allah enriches him"), 12, C.goldSoft);
    // stage B: the freedom contract
    const serv = D.person(s, 130, 230, 0.88, { kind: "man", color: "#8a7a62", cap: "#d8cfbc" });
    const ch = chain(s, 160, 212, 4);
    const sTag = K.tag(s, 130, 250, L("مملوك", "a servant"), 12, "#f4dcae");
    const freeTag = K.tag(s, 130, 250, L("حرّ!", "free!"), 13, C.teal);
    const sc = D.scroll(s, 330, 150, 1.3);
    const sign = D.el("path", { d: "M312 170 q6 -8 12 0 t12 0 t12 0", fill: "none", stroke: "#3a2512", "stroke-width": 2 }, s);
    const scTag = K.tag(s, 330, 196, L("عقد المكاتبة: عقد الحرية", "a contract to buy his freedom"), 12, C.goldSoft);
    const good = K.mark(s, 130, 128, true, 0.85);
    const goodTag = K.tag(s, 130, 104, L("فيه خير", "good in him"), 12, C.teal);
    const box = chest(s, 462, 226, 1.1, true);
    const boxTag = K.tag(s, 462, 250, L("من مال الله", "from Allah's wealth"), 12, C.goldSoft);
    const gift = coinRain(s, 462, 192, 4, 30);
    const brd = D.bird(s, 205, 196, 0.9, C.cream);
    // stage C: never force; the barrier protects her
    const woman = D.person(s, 448, 230, 0.88, { kind: "woman", color: "#4f6f8a", scarf: "#e6ecf5" });
    const wants = K.tag(s, 448, 250, L("تريد العفة", "she wants chastity"), 12, "#e9e1ff");
    const shdC = D.shield(s, 372, 182, 0.95);
    const wall = K.barrier(s, 330, 232, 112);
    const push = D.arrow(s, 150, 180, 0, "#c0446a");
    gsap.set(push, { scale: 1.3, transformOrigin: "50% 50%" });
    push.inner.firstChild.setAttribute("stroke", D.OUT); push.inner.firstChild.setAttribute("stroke-width", 1.4);
    const pTag = K.pill(s, 160, 136, L("إكراه لأجل المال", "forcing, for money"), { size: 12.5, color: "#f0b8d4", stroke: "#8a4a70" });
    const never = K.stamp(s, 200, 214, L("لا تُكرهوا", "NEVER FORCE"), C.red, -8, 15);
    const mercyLight = K.beam(s, 448, 64, 236, 30, 150, 0.3, "#fff6d6");
    const mercy = K.pill(s, 430, 104, L("غفورٌ رحيمٌ بها", "Forgiving, Merciful to her"), { size: 12.5, color: C.goldSoft });
    const sin = K.pill(s, 176, 104, L("الإثم على من أكره", "the sin is on the one who forced"), { size: 12, color: "#ffb3a6", stroke: C.red, fill: "rgba(60,10,14,.8)" });
    K.alive(s, man, serv, woman);

    B(0);
    appear(tl, man, "<");
    K.act(tl, bw, "popIn", "<0.2");
    show(tl, bwTag, "<0.3", 0.3);
    K.act(tl, shdA, "popIn", ">", { fy: 0.5 });
    tl.from(chTag, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    B(1);
    tl.from([hg, hgTag], { opacity: 0, duration: 0.4 }, "<")
      .to(hg.top, { scaleY: 0.1, transformOrigin: "50% 100%", duration: 1.6 }, ">")
      .from(hg.bot, { scaleY: 0.2, transformOrigin: "50% 100%", duration: 1.6 }, "<");
    fadeOut(tl, bwTag, ">-0.2");
    rainCoins(tl, coins, "<");
    show(tl, rich, ">-0.3", 0.4);
    B(2);
    fadeOut(tl, [man, shdA, chTag, bw, rich, hg, hgTag, coins], "<", 0.4);
    appear(tl, serv, "<0.3");
    tl.from([ch, sTag], { opacity: 0, duration: 0.4 }, "<0.2");
    K.act(tl, sc, "popIn", ">", { fy: 0.5 });
    show(tl, scTag, "<0.3", 0.3);
    D.drawIn(tl, sign, 0.8, ">");
    B(3);
    K.act(tl, good, "popIn", "<", { fy: 0.5 });
    show(tl, goodTag, "<0.2", 0.3);
    B(4);
    tl.from([box, boxTag], { opacity: 0, duration: 0.4 }, "<")
      .from(D.kids(gift), { opacity: 0, duration: 0.2 }, ">")
      .to(D.kids(gift), { x: (i) => -290 - i * 6, y: 20, duration: 1, stagger: 0.12, ease: "power1.inOut" }, ">")
      .to(D.kids(gift), { opacity: 0, duration: 0.2 }, ">");
    // the chain breaks and a bird flies free
    tl.to(ch.links, { x: (i) => (i - 1.5) * 16, y: (i) => 14 + (i % 2) * 6, rotation: (i) => (i - 1.5) * 50, opacity: 0, duration: 0.8 }, "<");
    K.puff(s, tl, 200, 222, "<");
    tl.to(ch.peg, { opacity: 0, duration: 0.4 }, "<");
    tl.fromTo(brd, { opacity: 0 }, { opacity: 1, duration: 0.2 }, "<0.2")
      .to(brd, { x: 150, y: -100, duration: 1.4, ease: "power1.in" }, "<")
      .to(brd.wings, { scaleY: -1, transformOrigin: "50% 50%", duration: 0.15, repeat: 9, yoyo: true }, "<")
      .to(brd, { opacity: 0, duration: 0.3 }, ">-0.3");
    fadeOut(tl, sTag, "<");
    tl.from(freeTag, { opacity: 0, scale: 0.5, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(3)" }, ">-0.6");
    B(5);
    fadeOut(tl, [serv, freeTag, sc, sign, scTag, good, goodTag, box, boxTag], "<", 0.4);
    appear(tl, woman, "<0.3");
    show(tl, wants, "<0.3", 0.3);
    K.act(tl, shdC, "popIn", ">", { fy: 0.5 });
    tl.from(pTag, { opacity: 0, y: 8, duration: 0.4 }, ">0.1")
      .from(push, { opacity: 0, duration: 0.3 }, "<")
      .to(push, { x: 140, duration: 0.8, ease: "power1.in" }, ">")
      .from(wall, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.35, ease: "back.out(2)" }, "-=0.35");
    K.act(tl, wall, "wobble", ">", { deg: 4 });
    tl.to(push, { x: 70, duration: 0.5, ease: "power2.out" }, "<");
    K.stampIn(tl, never, ">");
    B(6);
    tl.from(mercyLight, { opacity: 0, duration: 1 }, "<")
      .from(mercy, { opacity: 0, y: 8, duration: 0.4 }, "<0.3");
    K.sparkle(s, tl, 448, 150, "<", { color: "#e9e1ff" });
    fadeOut(tl, pTag, ">0.2");
    tl.to(push.inner.firstChild, { fill: C.red, duration: 0.5 }, "<")
      .from(sin, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    K.lesson(s, tl, L("الإسلام يحمي العفة ويفتح باب الحرية", "Islam guards chastity and opens the door to freedom"), ">0.2");
  };

  // ---------- 24:34 — clear verses, examples and admonition ----------
  A.examples = (s, tl, o, ctx) => {
    K.backdrop(s, "dusk", { y: 232 });
    const B = K.beats(s, tl, ctx, [
      [1, 5, "We have sent down to you clear verses"],
      [6, 11, "and examples of those who passed before you"],
      [12, 13, "and an admonition for the God-fearing."],
    ]);
    const bm = K.beam(s, 300, 64, 232, 24, 170, 0.28);
    const rl = K.rahl(s, 300, 232, 1.3);
    const clear = K.pill(s, 300, 247, L("آيات مبيّنات", "clear verses"), { size: 13, color: C.goldSoft });
    // ruins of past nations on both sides
    const ruin = (p, x, h) => {
      const r = D.place(p, x, 232);
      D.el("rect", { x: -11, y: -h, width: 22, height: h, fill: "#a08cae", stroke: D.OUT, "stroke-width": 1.5 }, r.inner);
      D.el("rect", { x: -15, y: -h - 8, width: 30, height: 8, fill: "#b7a3c4", stroke: D.OUT, "stroke-width": 1.5 }, r.inner);
      D.el("path", { d: `M-11 ${-h * 0.6} l8 6 l-4 8`, stroke: "#4a3a56", "stroke-width": 2.2, fill: "none" }, r.inner);
      return r;
    };
    const ruins = D.g(s);
    [[92, 66], [136, 92], [464, 84], [508, 60]].forEach(([x, h]) => ruin(ruins, x, h));
    const rTagL = K.tag(s, 114, 128, L("أمم سابقة", "past nations"), 12, "#d9c2e6");
    const rTagR = K.tag(s, 486, 128, L("عبرة لكم", "lessons for you"), 12, "#d9c2e6");
    const scrolls = D.g(s);
    [[114, 92], [486, 92]].forEach(([x, y]) => D.scroll(scrolls, x, y, 0.62));
    // the God-fearing take the admonition to heart
    const ppl = [D.person(s, 196, 230, 0.55, { kind: "man", color: "#d9ccae" }), D.person(s, 404, 230, 0.55, { kind: "woman", color: "#4f6f9a" })];
    const hrt = D.heart(s, 300, 90, 0.75, C.rose);
    K.alive(s, ppl);

    B(0);
    tl.from(bm, { opacity: 0, duration: 0.8 }, "<")
      .from(rl, { opacity: 0, y: 14, duration: 0.6 }, "<0.3")
      .from(D.kids(rl.book.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.08, duration: 0.25 }, ">");
    show(tl, clear, "<0.3", 0.3);
    B(1);
    tl.from(D.kids(ruins), { opacity: 0, y: 16, stagger: 0.15, duration: 0.5 }, "<");
    show(tl, [rTagL, rTagR], ">-0.2", 0.3);
    tl.from(D.kids(scrolls), { opacity: 0, duration: 0.3 }, ">")
      .to(D.kids(scrolls), { x: (i) => (i ? -186 : 186), y: 40, scale: 0.4, opacity: 0, duration: 1.2, stagger: 0.2, ease: "power1.inOut" }, ">0.3");
    B(2);
    appear(tl, ppl, "<", 0.2);
    ppl.forEach((p, i) => gsap.set(p.head, { rotation: i ? -14 : 14, y: 3, transformOrigin: "50% 100%" }));
    K.act(tl, hrt, "popIn", ">-0.2", { fy: 0.5 });
    tl.to(hrt, { scale: 1.15, transformOrigin: "50% 50%", duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, ">");
    K.lesson(s, tl, L("موعظة للمتقين", "An admonition for the God-fearing"), "<");
  };

  // designed for the taller frame: everything important stays within x 70…530
  ["seekLeave", "goBack", "inn", "gaze", "modesty", "marriage", "chastityFreedom", "examples"].forEach((n) => (A[n].tall = true));
})();
