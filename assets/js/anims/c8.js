// Chapter 8 (ayat 62–64): manners with the Messenger ﷺ, and the closing: all belongs to Allah.
// The Messenger ﷺ is never drawn: his gathering is shown only as a lit arch that the believers face.
(function () {
  const { A } = ANIMS;
  const K = AK, { C, L } = K;

  const LOOKS = [["man", "#d9ccae"], ["woman", "#4f6f9a"], ["man", "#b8d0c8"], ["woman", "#7a5a8e"], ["man", "#e0c38c"], ["woman", "#4e8a80"], ["man", "#cdb8d8"], ["man", "#9d917e"], ["woman", "#8fb3d6"]];
  // a row of calm, generic believers: [x, y, scale] each
  const row = (s, spots, k0 = 0) => spots.map(([x, y, sc], i) => {
    const [kind, color] = LOOKS[(k0 + i) % LOOKS.length];
    return D.person(s, x, y, sc, { kind, color });
  });
  // the Messenger's ﷺ gathering: a lit arch only (never a figure), with its name
  function arch(s, x = 468) {
    const floor = D.el("path", { d: `M120 238 L${x - 40} 238 L${x - 20} 226 L140 226 Z`, fill: "rgba(232,194,110,.08)" }, s);
    const a = K.litArch(s, x, 232, 76, 124, 0.95);
    const t = K.tag(s, x, 250, L("الرسول ﷺ", "the Messenger ﷺ"), 12.5, C.goldSoft);
    return { floor, a, t };
  }
  function warnSign(p, x, y, s = 1) {
    const grp = D.place(p, x, y, s), G = grp.inner;
    D.el("path", { d: "M0 -26 L26 20 H-26 Z", fill: "#f3c14a", stroke: "#8a5a10", "stroke-width": 3, "stroke-linejoin": "round" }, G);
    D.el("rect", { x: -2.5, y: -12, width: 5, height: 18, rx: 2, fill: "#3a2512" }, G);
    D.el("circle", { cx: 0, cy: 12, r: 3, fill: "#3a2512" }, G);
    return grp;
  }

  // 24:62 — they do not leave until they ask his permission
  A.gathering = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 62 });
    const B = K.beats(s, tl, ctx, [
      [1, 6, "The believers are those who believe in Allah and His Messenger"],
      [7, 12, "and when they are with him on a matter of common interest"],
      [13, 16, "they do not leave until they ask his permission"],
      [17, 24, "Those who ask your permission truly believe in Allah and His Messenger"],
      [25, 32, "So when they ask leave for some affair, permit whom you will"],
      [33, 35, "and ask Allah's forgiveness for them"],
      [36, 39, "Indeed, Allah is Forgiving, Merciful"],
    ]);
    const { floor, a, t: aTag } = arch(s);
    const back = row(s, [[180, 196, 0.5], [240, 196, 0.5], [300, 196, 0.5], [360, 196, 0.5]], 4);
    const front = row(s, [[96, 232, 0.62], [164, 232, 0.62], [228, 232, 0.62], [292, 232, 0.62], [356, 232, 0.62]]);
    const asker = front[0];
    const crowd = back.concat(front);
    const crTag = K.tag(s, 230, 252, L("المؤمنون", "the believers"), 12.5, "#e9dfc4");
    const matter = D.scroll(s, 234, 104, 0.8);
    const matTag = K.tag(s, 234, 140, L("أمر جامع", "a common matter"), 12.5, C.goldSoft);
    const ask = D.bubble(s, 126, 128, 100, L("أأذهب؟", "May I leave?"), { h: 30, size: 13, fill: "#2b3566", stroke: C.goldSoft });
    const truly = K.pill(s, 290, 92, L("أولئك المؤمنون حقًّا", "these truly believe"), { size: 14, color: C.gold, stroke: C.gold });
    const answer = D.el("path", { d: "M432 112 Q290 52 150 112", fill: "none", stroke: C.teal, "stroke-width": 2.5, "stroke-dasharray": "6 5" }, s);
    const okM = K.mark(s, 126, 128, true, 0.95);
    const okTag = K.pill(s, 290, 92, L("أَذِن له", "permission given"), { size: 13.5, color: "#bff5ec", stroke: C.teal });
    const bm = K.beam(s, 236, 60, 236, 50, 330, 0.26);
    const forgive = K.pill(s, 290, 92, L("واستغفر لهم الله", "forgiveness asked for them"), { size: 13.5, color: C.goldSoft });
    const merciful = K.pill(s, 290, 92, L("غفور رحيم", "Forgiving · Merciful"), { size: 15, color: C.gold, stroke: C.gold, fill: "rgba(40,28,10,.88)" });
    K.alive(s, crowd);

    gsap.set(bm, { opacity: 0 });
    gsap.set(a.glow, { opacity: 0.2 });
    B(0);
    tl.from(crowd, { opacity: 0, duration: 0.5, stagger: 0.08 }, "<")
      .from(crTag, { opacity: 0, duration: 0.3 }, "<0.4")
      .from([a, aTag], { opacity: 0, duration: 0.6 }, "<0.2")
      .to(a.glow, { opacity: 0.85, duration: 0.8 }, ">");
    B(1);
    tl.from(floor, { opacity: 0, duration: 0.5 }, "<");
    K.act(tl, matter, "dropIn", "<0.1", { h: 40 });
    tl.from(matTag, { opacity: 0, duration: 0.3 }, ">-0.2");
    B(2);
    tl.to([matter, matTag], { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, asker, "point", "<0.1", { side: 1, deg: 55 });
    K.act(tl, ask, "popIn", "<0.2", { fy: 1 });
    B(3);
    K.act(tl, truly, "popIn", "<", { fy: 0.5 });
    K.sparkle(s, tl, 96, 170, "<0.2", { color: C.goldSoft });
    B(4);
    tl.to(truly, { opacity: 0, duration: 0.3 }, "<");
    D.drawIn(tl, answer, 0.9, "<0.1");
    tl.to(ask, { opacity: 0, duration: 0.3 }, ">-0.1");
    K.act(tl, okM, "popIn", "<0.1", { fy: 0.5 });
    K.act(tl, okTag, "popIn", "<0.1", { fy: 0.5 });
    tl.to(asker.armR, { rotation: 0, duration: 0.4 }, ">0.2")
      // with permission, he leaves: a slow, straight walk out of the scene
      .to([answer, okM], { opacity: 0, duration: 0.4 }, "<")
      .to(asker, { x: -70, opacity: 0, duration: 1.8, ease: "sine.inOut" }, ">");
    B(5);
    tl.to(okTag, { opacity: 0, duration: 0.3 }, "<")
      .to(bm, { opacity: 1, duration: 0.8 }, "<");
    K.act(tl, forgive, "popIn", "<0.2", { fy: 0.5 });
    B(6);
    tl.to(forgive, { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, merciful, "popIn", "<0.1", { fy: 0.5 });
    K.sparkle(s, tl, 236, 140, "<0.2");
    K.lesson(s, tl, L("لا ينصرف المؤمن من المجلس حتى يستأذن", "A believer does not leave the gathering without permission"), ">0.1");
  };

  // 24:63 — how to call the Messenger ﷺ; those who slip away
  A.sneak = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 232, seed: 63 });
    const B = K.beats(s, tl, ctx, [
      [1, 8, "Do not call the Messenger as you call one another"],
      [9, 15, "Allah knows those of you who slip away, hiding behind others"],
      [16, 20, "So let those who go against his order beware"],
      [21, 27, "lest a trial strike them, or a painful punishment"],
    ]);
    const { a, t: aTag } = arch(s);
    // the one who slips away stands in the back row, behind the others
    const back = row(s, [[176, 198, 0.52], [246, 198, 0.52], [316, 198, 0.52]], 6);
    const front = row(s, [[140, 232, 0.64], [210, 232, 0.64], [280, 232, 0.64], [350, 232, 0.64]], 1);
    const sneaker = back[1];
    const crTag = K.tag(s, 245, 252, L("المجلس", "the gathering"), 12.5, "#e9dfc4");
    // two ways of calling
    const casual = K.darkBubble(s, 140, 100, 100, L("يا فلان!", "Hey, you!"), { size: 14, h: 32 });
    const xM = K.mark(s, 212, 100, false, 0.9);
    const resp = D.bubble(s, 330, 100, 150, L("يا رسول الله ﷺ", "O Messenger of Allah ﷺ"), { fill: "#3a2c10", stroke: C.gold, color: "#fff1c4", size: 14, h: 32 });
    const okM = K.mark(s, 432, 100, true, 0.9);
    // Allah knows: light falls on the one who slipped away
    const SX = 92;
    const bm = K.beam(s, SX, 60, 232, 16, 96, 0.4);
    const knows = K.pill(s, 196, 96, L("قد يعلم الله", "Allah knows"), { size: 14, color: C.gold, stroke: C.gold });
    const warn = warnSign(s, 152, 128, 0.8);
    const beware = K.pill(s, 300, 96, L("فليحذر المخالفون لأمره", "let those who disobey him beware"), { size: 13.5, color: "#f3c14a", stroke: "#c99a2a", fill: "rgba(40,28,8,.85)" });
    const storm = D.cloud(s, SX + 16, 104, 0.5, "#8a8fae");
    const bolt = D.el("path", { d: `M${SX + 40} 116 L${SX + 30} 138 L${SX + 42} 138 L${SX + 30} 162`, fill: "none", stroke: "#ffe9a8", "stroke-width": 3.5, "stroke-linejoin": "round", opacity: 0 }, s);
    const fitna = K.pill(s, 262, 96, L("فتنة", "a trial"), { size: 13.5, color: "#ffb3a6", stroke: C.red, fill: "rgba(60,10,14,.85)" });
    const pain = K.pill(s, 262, 128, L("أو عذاب أليم", "or a painful punishment"), { size: 13.5, color: "#ffb3a6", stroke: C.red, fill: "rgba(60,10,14,.85)" });
    // everyone breathes gently except the one who is warned, who stays still
    K.alive(s, front, back[0], back[2]);

    gsap.set(bm, { opacity: 0 });
    B(0);
    tl.from([a, aTag], { opacity: 0, duration: 0.5 }, "<")
      .from(back.concat(front), { opacity: 0, duration: 0.5, stagger: 0.06 }, "<0.1")
      .from(crTag, { opacity: 0, duration: 0.3 }, "<0.3");
    K.act(tl, casual, "popIn", ">", { fy: 1 });
    K.act(tl, xM, "popIn", ">0.2", { fy: 0.5 });
    tl.to(casual, { opacity: 0.65, duration: 0.3 }, ">0.2");
    K.act(tl, resp, "popIn", "<", { fy: 1 });
    K.act(tl, okM, "popIn", ">0.2", { fy: 0.5 });
    B(1);
    tl.to([casual, xM, resp, okM], { opacity: 0, duration: 0.4 }, "<")
      // slipping away: a slow slide behind the others, half hidden
      .to(sneaker, { x: SX - 246, duration: 2.4, ease: "sine.inOut" }, "<0.3")
      .to(sneaker, { opacity: 0.6, duration: 1 }, "<0.6")
      .to(bm, { opacity: 1, duration: 0.7 }, ">")
      .to(sneaker, { opacity: 1, duration: 0.5 }, "<");
    K.act(tl, knows, "popIn", "<0.2", { fy: 0.5 });
    B(2);
    tl.to(knows, { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, warn, "popIn", "<0.1", { fy: 0.5 });
    K.act(tl, beware, "popIn", "<0.2", { fy: 0.5 });
    K.act(tl, warn, "wobble", ">", { deg: 6 });
    B(3);
    // only a warning is shown: the sky darkens over him; he himself does not move
    tl.to([warn, beware, bm], { opacity: 0, duration: 0.3 }, "<")
      .from(storm, { opacity: 0, y: -16, duration: 0.6 }, "<0.1")
      .to(bolt, { opacity: 1, duration: 0.06, repeat: 5, yoyo: true }, ">");
    K.act(tl, fitna, "popIn", "<", { fy: 0.5 });
    K.act(tl, pain, "popIn", ">0.2", { fy: 0.5 });
    K.lesson(s, tl, L("نوقّر الرسول ﷺ ولا نتسلّل عن أمره", "Honour the Messenger ﷺ and never slip away from his order"), ">0.2");
  };

  // 24:64 — everything belongs to Allah; He knows; deeds return to Him
  A.allBelongs = (s, tl, o, ctx) => {
    K.backdrop(s, "night", { y: 234, seed: 64 });
    const B = K.beats(s, tl, ctx, [
      [1, 7, "Indeed, to Allah belongs whatever is in the heavens and the earth"],
      [8, 12, "He knows what you are upon"],
      [13, 18, "and the Day they return to Him, He will tell them what they did"],
      [19, 22, "And Allah knows all things"],
    ]);
    // the heavens: the moon, a cloud and birds
    const moon = D.moon(s, 476, 104, 15);
    const cl = D.cloud(s, 140, 108, 0.48);
    const birds = D.g(s);
    [[196, 132], [222, 122], [246, 136]].forEach(([x, y]) => D.bird(birds, x, y, 0.45));
    const skyTag = K.tag(s, 476, 140, L("السماوات", "the heavens"), 13, C.goldSoft);
    // the earth: houses, trees and people
    const hs = [[96, 234], [186, 234], [424, 234], [502, 234]].map(([x, y]) => D.house(s, x, y, 0.6, { dome: x === 186 }));
    const tr = D.tree(s, 141, 234, 0.36, "green");
    const pm = D.palm(s, 463, 234, 0.5);
    const people = row(s, [[244, 236, 0.44], [281, 236, 0.44], [318, 236, 0.44], [355, 236, 0.44]], 2);
    const earthTag = K.tag(s, 300, 254, L("الأرض", "the earth"), 13, C.goldSoft);
    const belongs = K.pill(s, 300, 96, L("كل ذلك لله", "all of it belongs to Allah"), { size: 14, color: C.gold, stroke: C.gold });
    const knows = K.pill(s, 300, 96, L("يعلم ما أنتم عليه", "He knows your state"), { size: 14, color: C.goldSoft });
    const bm = K.beam(s, 300, 60, 236, 40, 260, 0.2);
    // the record of deeds: a scroll rises from each person to the open book
    const scrolls = D.g(s);
    people.forEach((p, i) => D.scroll(scrolls, 244 + i * 37, 176, 0.45));
    const bk = D.book(s, 300, 116, 0.5);
    const tells = K.pill(s, 300, 148, L("فينبّئهم بما عملوا", "He tells them what they did"), { size: 13.5, color: C.goldSoft });
    const wash = D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: C.goldSoft, opacity: 0 }, s);
    const all = K.pill(s, 300, 96, L("والله بكل شيء عليم", "Allah knows all things"), { size: 15, color: C.gold, stroke: C.gold, fill: "rgba(40,28,10,.88)" });
    K.alive(s, people, cl, tr, pm);

    gsap.set(bm, { opacity: 0 });
    B(0);
    tl.from(moon, { opacity: 0, duration: 0.6 }, "<")
      .from(cl, { opacity: 0, x: -20, duration: 0.8 }, "<0.1")
      .from(D.kids(birds), { opacity: 0, x: -24, stagger: 0.12, duration: 0.6 }, "<")
      .from(skyTag, { opacity: 0, duration: 0.3 }, "<0.3")
      .from(hs.concat([tr, pm]), { opacity: 0, y: 8, stagger: 0.08, duration: 0.4 }, "<0.2")
      .from(people, { opacity: 0, duration: 0.5, stagger: 0.1 }, "<0.3")
      .from(earthTag, { opacity: 0, duration: 0.3 }, "<");
    K.act(tl, belongs, "popIn", ">0.1", { fy: 0.5 });
    B(1);
    tl.to(belongs, { opacity: 0, duration: 0.3 }, "<")
      .to(hs.map((h) => h.win), { opacity: 1, stagger: 0.25, duration: 0.3 }, "<0.1")
      .to(bm, { opacity: 1, duration: 0.8 }, "<0.2");
    K.act(tl, knows, "popIn", "<0.3", { fy: 0.5 });
    B(2);
    tl.to([knows, skyTag, birds], { opacity: 0, duration: 0.3 }, "<")
      .from(bk, { opacity: 0, y: -10, duration: 0.5 }, "<0.1")
      .fromTo(D.kids(scrolls), { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.12 }, ">")
      .to(D.kids(scrolls), { x: (i) => 300 - (244 + i * 37), y: -64, scale: 0.6, duration: 1.3, stagger: 0.15, ease: "power1.inOut" }, ">")
      .to(D.kids(scrolls), { opacity: 0, duration: 0.3, stagger: 0.15 }, ">-0.5")
      .from(D.kids(bk.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.06, duration: 0.25 }, "<");
    K.act(tl, tells, "popIn", ">-0.2", { fy: 0.5 });
    B(3);
    tl.to(tells, { opacity: 0, duration: 0.3 }, "<")
      .to(wash, { opacity: 0.08, duration: 1 }, "<");
    K.act(tl, all, "popIn", "<0.2", { fy: 0.5 });
    K.lesson(s, tl, L("كل شيء لله، وإليه نرجع", "Everything is Allah's, and to Him we return"), ">0.3");
  };

  A.gathering.tall = A.sneak.tall = A.allBelongs.tall = true;
})();
