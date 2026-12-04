// Chapter 3 (ayat 27–34): manners of the home — asking permission, lowering the gaze,
// modesty, marriage, chastity and freedom.
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;
  // keep the clause pill above everything drawn after it (darkness overlays, clouds…)
  const front = (s) => { const b = s.querySelector(":scope > .beats"); if (b) s.appendChild(b); };
  const uid = () => Math.random().toString(36).slice(2, 8);

  // ---------- local shapes ----------
  // an eye whose upper lid can be lowered: tween grp.lid scaleY 0 → ~0.6
  function eyeLid(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    const shape = "M-40 0 Q0 -30 40 0 Q0 30 -40 0 Z", id = "ec" + uid();
    D.el("defs", {}, G).innerHTML = `<clipPath id="${id}"><path d="${shape}"/></clipPath>`;
    D.el("path", { d: shape, fill: "#f4ecd8" }, G);
    const pupil = D.g(G);
    D.el("circle", { r: 11, fill: "#3a2a1a" }, pupil);
    D.el("circle", { cx: -3, cy: -4, r: 3, fill: "#fff" }, pupil);
    const clip = D.g(G, { "clip-path": `url(#${id})` });
    const lid = D.el("rect", { x: -42, y: -16, width: 84, height: 34, fill: "#2d3870" }, clip);
    D.el("path", { d: shape, fill: "none", stroke: C.gold, "stroke-width": 2 }, G);
    gsap.set(lid, { scaleY: 0, transformOrigin: "50% 0%" });
    grp.lid = lid; grp.pupil = pupil;
    return grp;
  }

  // three small "knock" arcs beside a door
  function knocks(p, x, y) {
    const grp = D.g(p);
    for (let i = 0; i < 3; i++) D.el("path", { d: `M${x + i * 7} ${y - 8 - i * 4} Q${x + 6 + i * 7} ${y} ${x + i * 7} ${y + 8 + i * 4}`, fill: "none", stroke: C.goldSoft, "stroke-width": 2, "stroke-linecap": "round" }, grp);
    return grp;
  }
  const knock = (tl, k, pos) => tl.fromTo(k.children, { opacity: 0 }, { opacity: 1, duration: 0.12, stagger: 0.08, yoyo: true, repeat: 5 }, pos);

  // a water jar, a sack of goods, a rug — the "provisions" of a rest-house
  function jar(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-8 -34 H8 V-28 Q20 -22 18 -8 Q16 4 0 4 Q-16 4 -18 -8 Q-20 -22 -8 -28 Z", fill: "#b8743f", stroke: "#7a4a24", "stroke-width": 1.5 }, G);
    D.el("path", { d: "M-12 -16 Q0 -12 12 -16", stroke: "#e8c26e", "stroke-width": 1.5, fill: "none" }, G);
    return grp;
  }
  function sack(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-16 4 Q-22 -16 -8 -26 L-10 -32 H10 L8 -26 Q22 -16 16 4 Z", fill: "#cfae7a", stroke: "#8a6a44", "stroke-width": 1.5 }, G);
    D.el("path", { d: "M-9 -27 H9", stroke: "#8a5a30", "stroke-width": 2 }, G);
    return grp;
  }
  function chest(p, x, y, s = 1, open = false) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    if (open) for (let i = 0; i < 3; i++) D.coin(G, -12 + i * 12, -24, 6);
    D.el("rect", { x: -26, y: -22, width: 52, height: 26, rx: 3, fill: "#7a4f2c", stroke: C.gold, "stroke-width": 1.5 }, G);
    const lid = D.el("path", { d: open ? "M-26 -22 L-30 -46 Q0 -54 22 -44 L26 -22" : "M-26 -22 Q0 -40 26 -22 Z", fill: open ? "none" : "#8a5a30", stroke: C.gold, "stroke-width": 1.5 }, G);
    D.el("rect", { x: -4, y: -16, width: 8, height: 9, fill: C.gold }, G);
    grp.lid = lid;
    return grp;
  }
  // an anklet bell with its sound waves (grp.waves)
  function bell(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M-40 -18 Q0 6 40 -18", fill: "none", stroke: C.gold, "stroke-width": 3 }, G);
    [-24, 0, 24].forEach((bx) => {
      const by = bx === 0 ? -6 : -12;
      D.el("circle", { cx: bx, cy: by + 8, r: 7, fill: "url(#goldBar)", stroke: "#8a6326", "stroke-width": 1 }, G);
      D.el("line", { x1: bx - 4, y1: by + 10, x2: bx + 4, y2: by + 10, stroke: "#5a3b22", "stroke-width": 1.5 }, G);
    });
    const waves = D.g(G);
    [1, 2, 3].forEach((i) => {
      D.el("path", { d: `M${44 + i * 9} ${-24 - i * 5} Q${54 + i * 11} -6 ${44 + i * 9} ${12 + i * 5}`, fill: "none", stroke: C.goldSoft, "stroke-width": 2.5, "stroke-linecap": "round" }, waves);
      D.el("path", { d: `M${-44 - i * 9} ${-24 - i * 5} Q${-54 - i * 11} -6 ${-44 - i * 9} ${12 + i * 5}`, fill: "none", stroke: C.goldSoft, "stroke-width": 2.5, "stroke-linecap": "round" }, waves);
    });
    grp.waves = waves;
    return grp;
  }
  // falling coins into a spot: returns the coin group (animate D.kids)
  function coinRain(p, x, y, n = 8, spread = 60) {
    const grp = D.g(p);
    for (let i = 0; i < n; i++) D.coin(grp, x - spread / 2 + ((i * 37) % spread), y - (i % 3) * 5, 7);
    return grp;
  }
  const rainCoins = (tl, grp, pos, fall = 150) =>
    tl.from(D.kids(grp), { y: -fall, opacity: 0, duration: 0.7, stagger: 0.12, ease: "bounce.out" }, pos);

  // ---------- 24:27 — ask permission and greet ----------
  function visitStage(s, sky = "Dusk") {
    D.sky(s, sky); D.stars(s, 18, 90, 27);
    K.ground(s, "#2a1f30", 240);
    const h = D.house(s, 430, 240, 2);
    const path = D.el("path", { d: "M140 232 H372", stroke: "rgba(246,223,164,.35)", "stroke-width": 3, "stroke-dasharray": "4 8", fill: "none" }, s);
    const lt = D.lantern(s, 110, 196, 0.8);
    const kn = knocks(s, 432, 200);
    return { h, path, lt, kn };
  }

  A.seekLeave = (s, tl, o, ctx) => {
    const { h, path, lt, kn } = visitStage(s);
    const B = K.beats(s, tl, ctx, [
      [1, 3, "O you who believe,"],
      [4, 8, "do not enter houses other than your own"],
      [9, 10, "until you ask permission"],
      [11, 13, "and greet their people."],
      [14, 16, "That is better for you,"],
      [17, 18, "so that you may take heed."],
    ]);
    const notYours = K.pill(s, 430, 264, L("بيت غيرك", "not your house"), { size: 13, color: "#ffd0c8", stroke: C.red });
    const stop = K.mark(s, 406, 196, false, 0.9);
    const ask = D.bubble(s, 330, 118, 130, L("أأدخل؟", "May I come in?"), { size: 14 });
    const salam = D.bubble(s, 330, 118, 170, L("السلام عليكم", "Peace be upon you"), { size: 14 });
    const reply = D.bubble(s, 520, 96, 120, L("تفضّل", "Come in"), { size: 14, fill: "#3a3018", stroke: C.gold });
    const ok = K.mark(s, 406, 130, true, 1);
    const better = K.pill(s, 230, 110, L("خير لكم", "better for you"), { size: 14, color: C.teal, stroke: C.teal });

    front(s);

    B(0);
    tl.from(h, { opacity: 0, y: 20, duration: 0.6 }, "<")
      .from(lt, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(2)" }, "<0.3")
      .from(path, { opacity: 0, duration: 0.5 }, "<0.2");
    B(1);
    tl.to(lt, { x: 230, duration: 1.6, ease: "power1.inOut" }, "<")
      .from(notYours, { opacity: 0, y: 8, duration: 0.4 }, "<0.6");
    K.pop(tl, stop, ">");
    B(2);
    tl.to(stop, { opacity: 0, duration: 0.3 }, "<");
    knock(tl, kn, "<0.2");
    K.pop(tl, ask, "<0.3");
    B(3);
    tl.to(ask, { opacity: 0, duration: 0.3 }, "<");
    K.pop(tl, salam, "<0.2");
    tl.to(h.win, { opacity: 1, duration: 0.5 }, ">0.3");
    K.pop(tl, reply, "<0.3");
    B(4);
    tl.to([salam, reply, notYours], { opacity: 0, duration: 0.4 }, "<")
      .to(h.door, { scaleX: 0.08, transformOrigin: "0% 50%", duration: 0.8 }, "<0.2")
      .to(lt, { x: 300, scale: 0.8, opacity: 0.85, duration: 1, ease: "power1.inOut" }, ">-0.2");
    K.pop(tl, ok, "<0.3");
    tl.from(better, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    B(5);
    K.lesson(s, tl, L("الاستئذان يحفظ حرمة البيوت", "Asking permission guards the privacy of homes"), "<");
  };

  // ---------- 24:28 — nobody home / "go back" ----------
  A.goBack = (s, tl, o, ctx) => {
    const { h, path, lt, kn } = visitStage(s, "Night");
    const B = K.beats(s, tl, ctx, [
      [1, 5, "If you find no one in it,"],
      [6, 10, "do not enter until permission is given."],
      [11, 15, "If you are told 'Go back', then go back;"],
      [16, 18, "it is purer for you."],
      [19, 22, "And Allah knows what you do."],
    ]);
    const nobody = K.pill(s, 472, 90, L("لا أحد في البيت", "no one inside"), { size: 13, color: "#cdbf9c" });
    const q = D.text(s, 472, 168, "?", 22, C.goldSoft);
    const stop = K.mark(s, 406, 196, false, 0.9);
    const wait = K.pill(s, 230, 110, L("انتظر الإذن", "wait for permission"), { size: 13, color: "#ffd0c8", stroke: C.red });
    const back = D.bubble(s, 520, 96, 130, L("ارجعوا", "Please go back"), { size: 14, fill: "#3a3018", stroke: C.gold });
    const steps = D.g(s);
    for (let i = 0; i < 5; i++) D.footprint(steps, 300 - i * 42, 252 + (i % 2) * 10, 0.7, -90, C.teal);
    const purer = K.pill(s, 110, 108, L("أزكى لكم", "purer for you"), { size: 14, color: C.teal, stroke: C.teal });
    const ok = K.mark(s, 170, 150, true, 0.9);

    front(s);

    B(0);
    tl.from(h, { opacity: 0, y: 20, duration: 0.6 }, "<")
      .from([lt, path], { opacity: 0, duration: 0.5 }, "<0.3")
      .to(lt, { x: 230, duration: 1.4, ease: "power1.inOut" }, ">");
    knock(tl, kn, ">");
    tl.from(q, { opacity: 0, duration: 0.3 }, "<0.4")
      .from(nobody, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    B(1);
    K.pop(tl, stop, "<");
    tl.from(wait, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    B(2);
    tl.to([nobody, q, wait], { opacity: 0, duration: 0.3 }, "<")
      .to(h.win, { opacity: 1, duration: 0.4 }, "<0.2");
    K.pop(tl, back, ">");
    tl.to(stop, { opacity: 0, duration: 0.3 }, ">0.2")
      .to(lt, { x: 0, duration: 2, ease: "power1.inOut" }, "<")
      .from(D.kids(steps), { opacity: 0, stagger: 0.3, duration: 0.25 }, "<0.2");
    B(3);
    tl.to(back, { opacity: 0, duration: 0.3 }, "<")
      .to(lt.halo, { attr: { r: 80 }, duration: 0.8 }, "<")
      .from(purer, { opacity: 0, y: 8, duration: 0.4 }, "<0.2");
    K.pop(tl, ok, "<0.2");
    B(4);
    tl.to(D.kids(steps), { opacity: 1, duration: 0.3 }, "<");
    steps.querySelectorAll("ellipse, circle").forEach((n) => tl.to(n, { fill: C.gold, duration: 0.3 }, "<0.05"));
    K.lesson(s, tl, L("الرجوع بأدب أطهر من الإلحاح", "Leaving politely is purer than insisting"), ">");
  };

  // ---------- 24:29 — rest-houses with no residents ----------
  A.inn = (s, tl, o, ctx) => {
    D.sky(s, "Desert"); D.dunes(s, 242);
    const B = K.beats(s, tl, ctx, [
      [1, 8, "No blame on you for entering houses not lived in"],
      [9, 11, "in which there is benefit for you."],
      [12, 17, "Allah knows what you reveal and what you conceal."],
    ]);
    const inn = D.place(s, 420, 244);
    D.el("rect", { x: -110, y: -84, width: 220, height: 84, fill: "#c9a06a" }, inn);
    D.el("rect", { x: -116, y: -92, width: 232, height: 10, fill: "#a77d4a" }, inn);
    const arches = [-70, 0, 70];
    arches.forEach((x) => D.el("path", { d: `M${x - 22} 0 V-44 Q${x} -68 ${x + 22} -44 V0 Z`, fill: "#3a2a1a" }, inn));
    const sign = K.pill(s, 420, 128, L("استراحة للمسافرين", "rest-house for travellers"), { size: 12.5, color: "#3a2512", fill: "#f4dcae", stroke: "#8a6a44" });
    const empty = K.tag(s, 420, 268, L("غير مسكونة", "no one lives here"), 13, "#5a3b22");
    const lt = D.lantern(s, 70, 196, 0.75);
    const ok = K.mark(s, 250, 130, true, 1);
    const noAsk = K.tag(s, 250, 108, L("بلا استئذان", "no need to ask"), 14, "#1d6f66");
    // provisions inside the arches
    const goods = D.g(s);
    jar(goods, 350, 240, 0.9); sack(goods, 420, 240, 0.95); D.el("rect", { x: 470, y: 228, width: 40, height: 10, rx: 3, fill: "#9a3d3d" }, goods);
    const goodsTag = K.pill(s, 420, 280, L("ماء · مأوى · متاع", "water · shelter · goods"), { size: 13, color: C.goldSoft });
    // what is shown and what is hidden
    const shown = chest(s, 110, 238, 1.1, true);
    const hidden = chest(s, 200, 238, 1.1, false);
    const tShown = K.tag(s, 110, 268, L("ما تبدون", "what you show"), 12, "#3a2512");
    const tHidden = K.tag(s, 200, 268, L("ما تكتمون", "what you hide"), 12, "#3a2512");
    const light = K.beam(s, 155, 60, 250, 30, 210, 0.3, "#fff6d6");

    front(s);

    B(0);
    tl.from(inn, { opacity: 0, y: 20, duration: 0.7 }, "<")
      .from(sign, { opacity: 0, y: -8, duration: 0.4 }, "<0.4")
      .from(empty, { opacity: 0, duration: 0.4 }, "<0.2")
      .from(lt, { opacity: 0, duration: 0.4 }, "<")
      .to(lt, { x: 280, duration: 1.8, ease: "power1.inOut" }, ">");
    K.pop(tl, ok, "<0.8");
    tl.from(noAsk, { opacity: 0, duration: 0.3 }, "<0.2")
      .to(lt, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.5 }, ">0.1");
    B(1);
    tl.to([ok, noAsk, empty], { opacity: 0, duration: 0.3 }, "<");
    tl.from(D.kids(goods), { opacity: 0, scale: 0.3, transformOrigin: "50% 100%", stagger: 0.3, duration: 0.45, ease: "back.out(2)" }, "<0.2")
      .from(goodsTag, { opacity: 0, y: 8, duration: 0.4 }, ">");
    B(2);
    tl.to(goodsTag, { opacity: 0, duration: 0.3 }, "<")
      .from(light, { opacity: 0, duration: 0.8 }, "<0.2")
      .from(shown, { opacity: 0, y: 10, duration: 0.5 }, "<0.2")
      .from(tShown, { opacity: 0, duration: 0.3 }, "<0.2")
      .from(hidden, { opacity: 0, y: 10, duration: 0.5 }, ">0.2")
      .from(tHidden, { opacity: 0, duration: 0.3 }, "<0.2")
      .to(light, { opacity: 0.6, duration: 0.5, yoyo: true, repeat: 1 }, ">");
  };

  // ---------- 24:30 — lowering the gaze (men) ----------
  A.gaze = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 40, 300, 18);
    const B = K.beats(s, tl, ctx, [
      [1, 2, "Tell the believing men"],
      [3, 5, "to lower their gaze"],
      [6, 7, "and guard their chastity."],
      [8, 10, "That is purer for them."],
      [11, 15, "Allah is Aware of what they do."],
    ]);
    const e = eyeLid(s, 300, 150, 1.5);
    const eTag = K.tag(s, 300, 210, L("نظر المؤمنين", "the believers' gaze"), 13, C.goldSoft);
    const haze = D.smoke(s, 500, 140, 1.1, "#c77aa0");
    const hazeTag = K.tag(s, 500, 196, L("ما لا يحل", "the forbidden"), 13, "#f7cdd8");
    const lower = K.tag(s, 300, 92, L("يغضّ بصره", "lowers the gaze"), 14, C.teal);
    const shd = D.shield(s, 110, 148, 1.2);
    const shTag = K.tag(s, 110, 214, L("العفة", "chastity"), 13, C.teal);
    const hrtGlow = D.glow(s, 300, 238, 40, "Teal", 0);
    const hrt = D.heart(s, 300, 236, 0.7, "#7a7f99");
    const pure = K.tag(s, 360, 242, L("أزكى", "purer"), 13, C.teal);

    front(s);

    B(0);
    tl.from(e, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.6 }, "<")
      .from(eTag, { opacity: 0, duration: 0.4 }, "<0.3");
    B(1);
    tl.from(haze, { opacity: 0, scale: 0.5, transformOrigin: "50% 50%", duration: 0.6 }, "<")
      .from(hazeTag, { opacity: 0, duration: 0.3 }, "<0.3")
      .to(e.pupil, { x: 18, duration: 0.5 }, ">")
      .to(e.pupil, { x: 0, y: 6, duration: 0.5 }, ">0.3")
      .to(e.lid, { scaleY: 0.62, duration: 1, ease: "sine.inOut" }, "<")
      .from(lower, { opacity: 0, duration: 0.4 }, "<0.4")
      .to([haze, hazeTag], { opacity: 0.35, duration: 0.8 }, "<");
    B(2);
    K.pop(tl, shd, "<");
    tl.from(shTag, { opacity: 0, duration: 0.3 }, "<0.3");
    B(3);
    tl.from(hrt, { opacity: 0, duration: 0.4 }, "<")
      .to(hrt.shape, { fill: C.teal, duration: 0.6 }, ">")
      .to(hrtGlow, { opacity: 1, duration: 0.6 }, "<")
      .from(pure, { opacity: 0, duration: 0.3 }, "<0.3");
    B(4);
    K.lesson(s, tl, L("غضّ البصر يحفظ القلب", "Lowering the gaze guards the heart"), "<");
  };

  // ---------- 24:31 — modesty of the believing women ----------
  A.modesty = (s, tl, o, ctx) => {
    D.sky(s, "Night"); D.stars(s, 36, 300, 31);
    K.ground(s, "#141b40", 244);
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
    // stage A: gaze + chastity
    const e = eyeLid(s, 230, 150, 1.3);
    const shd = D.shield(s, 390, 150, 1.1);
    const shTag = K.tag(s, 390, 214, L("العفة", "chastity"), 13, C.teal);
    // stage B/C: adornment kept, then covered
    const neck = D.necklace(s, 300, 140, 1.2);
    const nTag = K.tag(s, 300, 92, L("الزينة", "adornment"), 14, C.goldSoft);
    const outer = D.el("path", { d: "M230 118 Q300 104 370 118 V214 Q300 226 230 214 Z", fill: "#3b4a7a", stroke: "#6b7bb0", "stroke-width": 2 }, s);
    const oTag = K.tag(s, 300, 236, L("إلا ما ظهر منها", "only what normally shows"), 13, "#cfd6ee");
    const cloth = D.el("path", { d: "M222 92 Q300 74 378 92 L392 196 Q350 186 300 204 Q250 186 208 196 Z", fill: "#5a4f8a", stroke: C.goldSoft, "stroke-width": 1.5, opacity: 0.96 }, s);
    const cTag = K.pill(s, 300, 150, L("الخمار", "the head-cover"), { size: 14, color: C.goldSoft });
    // stage D: inside the home, the close family
    const home = D.g(s);
    D.el("rect", { x: 140, y: 80, width: 320, height: 164, rx: 6, fill: "#3a2a22", stroke: "#a77d4a", "stroke-width": 4 }, home);
    D.el("rect", { x: 146, y: 86, width: 308, height: 152, rx: 4, fill: "#fff1c4", opacity: 0.16 }, home);
    const homeTag = K.tag(s, 300, 262, L("داخل البيت", "inside the home"), 13, "#e9d2a8");
    const inNeck = D.necklace(s, 300, 122, 0.8);
    const husband = D.lantern(s, 200, 186, 0.6);
    const hTag = K.tag(s, 200, 222, L("الزوج", "husband"), 12, C.goldSoft);
    const fam = D.g(s);
    [258, 300, 342, 384].forEach((x) => D.lantern(fam, x, 190, 0.5));
    const fTag = K.tag(s, 320, 226, L("المحارم من الأهل", "close family"), 12, C.goldSoft);
    const kid = D.lantern(s, 428, 200, 0.35);
    const kTag = K.tag(s, 428, 226, L("الأطفال", "children"), 11, C.goldSoft);
    // stage E: the anklet
    const bl = bell(s, 300, 160, 1.3);
    const bTag = K.tag(s, 300, 216, L("صوت الزينة الخفية", "the sound of hidden adornment"), 13, C.goldSoft);
    const mute = K.mark(s, 300, 110, false, 1);
    // stage F/G: turning to Allah
    const arch = K.litArch(s, 300, 244, 70, 120, 0.9);
    const lights = D.g(s);
    [70, 130, 190, 410, 470, 530].forEach((x, i) => D.lantern(lights, x, 200 + (i % 2) * 8, 0.42));
    const win = K.mark(s, 300, 86, true, 1);

    gsap.set(arch.glow, { opacity: 0.25 });
    front(s);
    B(0);
    tl.from(e, { opacity: 0, duration: 0.5 }, "<")
      .to(e.lid, { scaleY: 0.62, duration: 1, ease: "sine.inOut" }, ">0.2")
      .to(e.pupil, { y: 6, duration: 1 }, "<");
    K.pop(tl, shd, ">-0.3");
    tl.from(shTag, { opacity: 0, duration: 0.3 }, "<0.3");
    B(1);
    tl.to([e, shd, shTag], { opacity: 0, duration: 0.4 }, "<")
      .from([neck, nTag], { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.5 }, "<0.3")
      .from(outer, { opacity: 0, scaleY: 0, transformOrigin: "50% 0%", duration: 0.8, ease: "power2.out" }, ">0.3")
      .from(oTag, { opacity: 0, duration: 0.4 }, "<0.4");
    B(2);
    tl.from(cloth, { scaleY: 0, transformOrigin: "50% 0%", duration: 1.2, ease: "power2.out" }, "<")
      .from(cTag, { opacity: 0, duration: 0.4 }, ">-0.2");
    B(3);
    tl.to([neck, nTag, outer, oTag, cloth, cTag], { opacity: 0, duration: 0.4 }, "<")
      .from([home, homeTag], { opacity: 0, duration: 0.5 }, "<0.3")
      .from(inNeck, { opacity: 0, duration: 0.4 }, "<0.2")
      .from([husband, hTag], { opacity: 0, y: 10, duration: 0.5 }, ">0.2");
    B(4);
    tl.from(D.kids(fam), { opacity: 0, y: 10, stagger: 0.2, duration: 0.4 }, "<")
      .from(fTag, { opacity: 0, duration: 0.3 }, ">-0.2");
    B(5);
    tl.from([kid, kTag], { opacity: 0, y: 8, duration: 0.5 }, "<");
    B(6);
    tl.to([home, homeTag, inNeck, husband, hTag, fam, fTag, kid, kTag], { opacity: 0, duration: 0.4 }, "<")
      .from([bl, bTag], { opacity: 0, duration: 0.4 }, "<0.3")
      .fromTo(bl.waves, { opacity: 0 }, { opacity: 1, duration: 0.15, yoyo: true, repeat: 5 }, ">")
      .to(bl, { rotation: 4, transformOrigin: "50% 0%", duration: 0.1, yoyo: true, repeat: 5 }, "<");
    K.pop(tl, mute, ">");
    tl.to(bl.waves, { opacity: 0, duration: 0.3 }, "<");
    B(7);
    tl.to([bl, bTag, mute], { opacity: 0, duration: 0.4 }, "<")
      .from(arch, { opacity: 0, y: 10, duration: 0.6 }, "<0.3")
      .from(D.kids(lights), { opacity: 0, duration: 0.4, stagger: 0.08 }, "<0.2")
      .to(D.kids(lights), { x: (i) => [150, 110, 70, -70, -110, -150][i], scale: 0.85, duration: 1.8, ease: "power1.inOut" }, ">");
    B(8);
    tl.to(arch.glow, { opacity: 0.9, duration: 0.8 }, "<");
    K.pop(tl, win, "<0.2");
    K.lesson(s, tl, L("الفلاح في طاعة الله والرجوع إليه", "Success lies in obeying Allah and turning back to Him"), ">");
  };

  // ---------- 24:32 — marry the single; Allah enriches ----------
  A.marriage = (s, tl, o, ctx) => {
    D.sky(s, "Dawn"); K.ground(s, "#3a2f22", 240);
    const B = K.beats(s, tl, ctx, [
      [1, 3, "Marry off the single among you"],
      [4, 7, "and the righteous among your servants."],
      [8, 10, "If they are poor,"],
      [11, 14, "Allah will enrich them from His bounty."],
      [15, 17, "Allah is All-Encompassing, All-Knowing."],
    ]);
    const h1 = D.house(s, 150, 240, 1.3), h2 = D.house(s, 450, 240, 1.3);
    const a1 = D.lantern(s, 70, 140, 0.55), a2 = D.lantern(s, 230, 140, 0.55);
    const t1 = K.tag(s, 150, 100, L("من لا زوج له", "the unmarried"), 13, "#fff1c4");
    const b1 = D.lantern(s, 380, 140, 0.55), b2 = D.lantern(s, 520, 140, 0.55);
    const t2 = K.tag(s, 450, 100, L("الصالحون", "the righteous"), 13, "#fff1c4");
    const ok2 = K.mark(s, 450, 72, true, 0.8);
    const bw = K.bowl(s, 300, 232, 1.1);
    const poor = K.tag(s, 300, 268, L("فقراء", "poor"), 13, "#f4dcae");
    const coins = coinRain(s, 300, 216, 8, 46);
    const rich = K.tag(s, 300, 268, L("يغنيهم الله من فضله", "Allah enriches them"), 13, C.goldSoft);
    const wide = K.beam(s, 300, 40, 250, 120, 640, 0.18);

    front(s);

    B(0);
    tl.from(h1, { opacity: 0, y: 14, duration: 0.5 }, "<")
      .from([a1, a2], { opacity: 0, duration: 0.4 }, "<0.2")
      .from(t1, { opacity: 0, duration: 0.3 }, "<0.2")
      .to(a1, { x: 64, y: 50, scale: 0.8, duration: 1.2, ease: "power1.inOut" }, ">0.2")
      .to(a2, { x: -64, y: 50, scale: 0.8, duration: 1.2, ease: "power1.inOut" }, "<")
      .to(h1.win, { opacity: 1, duration: 0.4 }, ">");
    B(1);
    tl.from(h2, { opacity: 0, y: 14, duration: 0.5 }, "<")
      .from([b1, b2], { opacity: 0, duration: 0.4 }, "<0.2")
      .from(t2, { opacity: 0, duration: 0.3 }, "<0.2");
    K.pop(tl, ok2, "<0.2");
    tl.to(b1, { x: 56, y: 50, scale: 0.8, duration: 1.2, ease: "power1.inOut" }, ">0.2")
      .to(b2, { x: -56, y: 50, scale: 0.8, duration: 1.2, ease: "power1.inOut" }, "<")
      .to(h2.win, { opacity: 1, duration: 0.4 }, ">");
    B(2);
    tl.from(bw, { opacity: 0, y: 10, duration: 0.5 }, "<")
      .from(poor, { opacity: 0, duration: 0.3 }, "<0.3");
    B(3);
    tl.to(poor, { opacity: 0, duration: 0.3 }, "<");
    rainCoins(tl, coins, "<0.2");
    tl.from(rich, { opacity: 0, duration: 0.4 }, ">-0.3");
    B(4);
    tl.to(rich, { opacity: 0, duration: 0.3 }, "<")
      .from(wide, { opacity: 0, duration: 1 }, "<");
    K.lesson(s, tl, L("لا يمنع الفقر من الزواج", "Poverty should not stand in the way of marriage"), "<0.4");
  };

  // ---------- 24:33 — chastity, freedom contracts, no coercion ----------
  A.chastityFreedom = (s, tl, o, ctx) => {
    D.sky(s, "Dawn"); D.stars(s, 16, 80, 19); K.ground(s, "#3a2f3a", 244);
    const B = K.beats(s, tl, ctx, [
      [1, 5, "Let those who cannot find the means to marry keep chaste"],
      [6, 10, "until Allah enriches them from His bounty."],
      [11, 17, "Those of your servants who seek a freedom contract, grant it"],
      [18, 21, "if you know good in them,"],
      [22, 27, "and give them from Allah's wealth He gave you."],
      [28, 35, "Do not force your maidens into sin when they want chastity…"],
      [40, 48, "If one forces them, Allah is Forgiving, Merciful to them."],
    ]);
    // stage A
    const shdA = D.shield(s, 150, 160, 1.4);
    const ltA = D.lantern(s, 150, 168, 0.6);
    const chTag = K.pill(s, 150, 232, L("يستعفف", "stays chaste"), { size: 13, color: C.teal, stroke: C.teal });
    const bw = K.bowl(s, 300, 236, 0.9);
    const bwTag = K.tag(s, 300, 268, L("لا يجد مالًا للزواج", "lacks the means"), 12, "#e9d2a8");
    const hg = D.hourglass(s, 440, 160, 1.1);
    const coins = coinRain(s, 300, 222, 6, 40);
    // stage B
    const chain = D.g(s);
    for (let i = 0; i < 5; i++) D.chainLink(chain, 110 + i * 20, 210, i % 2 ? 90 : 0);
    const brd = D.bird(s, 150, 176, 1.2, C.cream);
    const sc = D.scroll(s, 320, 150, 1.4);
    const sign = D.el("path", { d: "M298 176 q6 -8 12 0 t12 0 t12 0", fill: "none", stroke: "#3a2512", "stroke-width": 2 }, s);
    const scTag = K.tag(s, 320, 210, L("عقد الحرية", "freedom contract"), 13, C.goldSoft);
    const good = K.mark(s, 196, 140, true, 0.9);
    const goodTag = K.tag(s, 196, 116, L("فيه خير", "good in him"), 12, C.teal);
    const box = chest(s, 490, 232, 1.2, true);
    const boxTag = K.tag(s, 490, 266, L("من مال الله", "from Allah's wealth"), 12, C.goldSoft);
    const gift = coinRain(s, 490, 200, 4, 30);
    // stage C
    const shdC = D.shield(s, 420, 160, 1.5);
    const prl = D.pearl(s, 420, 160, 12);
    const wants = K.tag(s, 420, 232, L("تريد العفة", "she wants chastity"), 13, "#e9e1ff");
    const push = D.arrow(s, 140, 160, 0, "#3a1f3a");
    const pTag = K.pill(s, 130, 122, L("إكراه لعرض الدنيا", "coercion for worldly gain"), { size: 12.5, color: "#f0b8d4", stroke: "#8a4a70" });
    const wall = K.barrier(s, 330, 216, 110);
    const no = K.mark(s, 250, 160, false, 1.1);
    const rain = D.g(s);
    for (let i = 0; i < 12; i++) D.el("line", { x1: 384 + (i % 6) * 14, y1: 84 + Math.floor(i / 6) * 16, x2: 380 + (i % 6) * 14, y2: 96 + Math.floor(i / 6) * 16, stroke: C.goldSoft, "stroke-width": 2, "stroke-linecap": "round", opacity: 0 }, rain);
    const mercy = K.tag(s, 420, 262, L("غفور رحيم بهنّ", "Forgiving, Merciful to them"), 13, C.goldSoft);
    const sin = K.pill(s, 160, 214, L("الإثم على من أكره", "the sin is on the one who forced"), { size: 12.5, color: "#ffb3a6", stroke: C.red, fill: "rgba(60,10,14,.8)" });

    front(s);

    B(0);
    tl.from(shdA, { opacity: 0, scale: 0.5, transformOrigin: "50% 50%", duration: 0.5 }, "<")
      .from(ltA, { opacity: 0, duration: 0.4 }, "<0.2")
      .from(chTag, { opacity: 0, duration: 0.3 }, "<0.3")
      .from(bw, { opacity: 0, duration: 0.4 }, ">")
      .from(bwTag, { opacity: 0, duration: 0.3 }, "<0.2");
    B(1);
    tl.from(hg, { opacity: 0, duration: 0.4 }, "<")
      .to(hg.top, { scaleY: 0.1, transformOrigin: "50% 100%", duration: 1.6 }, ">")
      .from(hg.bot, { scaleY: 0.2, transformOrigin: "50% 100%", duration: 1.6 }, "<")
      .to(bwTag, { opacity: 0, duration: 0.3 }, ">");
    rainCoins(tl, coins, "<");
    B(2);
    tl.to([shdA, ltA, chTag, bw, hg, coins], { opacity: 0, duration: 0.4 }, "<")
      .from([chain, brd], { opacity: 0, duration: 0.5 }, "<0.3")
      .from(sc, { opacity: 0, y: 10, duration: 0.5 }, ">")
      .from(scTag, { opacity: 0, duration: 0.3 }, "<0.2");
    D.drawIn(tl, sign, 0.8, ">");
    B(3);
    K.pop(tl, good, "<");
    tl.from(goodTag, { opacity: 0, duration: 0.3 }, "<0.2");
    B(4);
    tl.from([box, boxTag], { opacity: 0, duration: 0.4 }, "<")
      .from(D.kids(gift), { opacity: 0, duration: 0.2 }, ">")
      .to(D.kids(gift), { x: (i) => -330 - i * 6, y: -30, duration: 1, stagger: 0.12, ease: "power1.inOut" }, ">")
      .to(D.kids(gift), { opacity: 0, duration: 0.2 }, ">")
      .to(D.kids(chain), { x: (i) => (i - 2) * 26, y: (i) => 30 + (i % 2) * 14, rotation: (i) => i * 40, opacity: 0, duration: 0.8 }, "<")
      .to(brd, { x: 150, y: -78, duration: 1.4, ease: "power1.in" }, "<0.1")
      .to(brd.wings, { scaleY: -1, transformOrigin: "50% 50%", duration: 0.15, repeat: 9, yoyo: true }, "<");
    B(5);
    tl.to([sc, sign, scTag, good, goodTag, box, boxTag, brd], { opacity: 0, duration: 0.4 }, "<")
      .from([shdC, prl], { opacity: 0, duration: 0.5 }, "<0.3")
      .from(wants, { opacity: 0, duration: 0.3 }, "<0.3")
      .fromTo(push, { opacity: 0, scale: 1.5, transformOrigin: "0% 50%" }, { opacity: 1, scale: 1.5, duration: 0.3 }, ">")
      .from(pTag, { opacity: 0, duration: 0.3 }, "<")
      .to(push, { x: 140, duration: 0.9, ease: "power1.in" }, ">")
      .from(wall, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.35, ease: "back.out(2)" }, "-=0.35")
      .to(push, { x: 100, duration: 0.4, ease: "power2.out" }, ">");
    K.pop(tl, no, "<");
    B(6);
    tl.to(rain.children, { opacity: 0.9, duration: 0.2, stagger: 0.05 }, "<")
      .to(rain.children, { y: 40, duration: 0.8, stagger: 0.05, ease: "none" }, "<")
      .to(rain.children, { opacity: 0, duration: 0.2, stagger: 0.05 }, "<0.6")
      .to(prl, { scale: 1.3, transformOrigin: "50% 50%", duration: 0.5, yoyo: true, repeat: 1 }, "<")
      .from(mercy, { opacity: 0, duration: 0.4 }, "<")
      .to(push.inner.firstChild, { fill: C.red, duration: 0.5 }, ">")
      .from(sin, { opacity: 0, duration: 0.4 }, "<0.2");
  };

  // ---------- 24:34 — clear verses, examples and admonition ----------
  A.examples = (s, tl, o, ctx) => {
    D.sky(s, "Dusk"); K.ground(s, "#2a2236", 250);
    const B = K.beats(s, tl, ctx, [
      [1, 5, "We have sent down to you clear verses"],
      [6, 11, "and examples of those who passed before you"],
      [12, 13, "and an admonition for the God-fearing."],
    ]);
    const bm = K.beam(s, 300, 54, 250, 24, 170, 0.28);
    const rl = K.rahl(s, 300, 250, 1.4);
    const clear = K.tag(s, 300, 272, L("آيات واضحات", "clear verses"), 13, C.goldSoft);
    const ruins = D.g(s);
    [[80, 70], [140, 100], [460, 80], [530, 110]].forEach(([x, h]) => {
      const r = D.place(ruins, x, 250);
      D.el("rect", { x: -12, y: -h, width: 24, height: h, fill: "#4d3d55" }, r.inner);
      D.el("rect", { x: -16, y: -h - 8, width: 32, height: 8, fill: "#4d3d55" }, r.inner);
      D.el("path", { d: `M-12 ${-h * 0.6} l8 6 l-4 8`, stroke: "#2a2236", "stroke-width": 2, fill: "none" }, r.inner);
    });
    const rTagL = K.tag(s, 110, 128, L("أمم سابقة", "past nations"), 13, "#d9c2e6");
    const rTagR = K.tag(s, 495, 118, L("عبرة لكم", "lessons for you"), 13, "#d9c2e6");
    const scrolls = D.g(s);
    [[110, 170], [495, 160]].forEach(([x, y]) => D.scroll(scrolls, x, y, 0.45));
    const lt = D.glow(s, 300, 108, 40, "Gold", 0.9);
    const hrt = D.heart(s, 300, 110, 0.6, C.rose);
    const adm = K.pill(s, 300, 78, L("موعظة للمتقين", "admonition for the God-fearing"), { size: 13, color: "#f7cdd8", stroke: C.rose });

    front(s);

    B(0);
    tl.from(bm, { opacity: 0, duration: 0.8 }, "<")
      .from(rl, { opacity: 0, y: 20, duration: 0.6 }, "<0.3")
      .from(D.kids(rl.book.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.08, duration: 0.25 }, ">")
      .from(clear, { opacity: 0, duration: 0.3 }, "<0.3");
    B(1);
    tl.from(D.kids(ruins), { opacity: 0, y: 20, stagger: 0.15, duration: 0.5 }, "<")
      .from([rTagL, rTagR], { opacity: 0, duration: 0.3 }, ">-0.2")
      .from(D.kids(scrolls), { opacity: 0, duration: 0.3 }, ">")
      .to(D.kids(scrolls), { x: (i) => (i ? -195 : 190), y: (i) => (i ? 40 : 30), scale: 0.4, opacity: 0, duration: 1.2, stagger: 0.2, ease: "power1.inOut" }, ">0.2");
    B(2);
    tl.from(lt, { opacity: 0, duration: 0.5 }, "<")
      .from(hrt, { opacity: 0, duration: 0.3 }, ">")
      .to(hrt, { scale: 1.2, transformOrigin: "50% 50%", duration: 0.35, yoyo: true, repeat: 3 }, ">")
      .from(adm, { opacity: 0, duration: 0.3 }, "<");
  };
})();
