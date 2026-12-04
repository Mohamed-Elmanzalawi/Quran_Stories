// Per-ayah animations. Each entry builds a symbolic SVG scene into `s` (viewBox 600x300)
// and adds its motion to the GSAP timeline `tl`. The engine (bottom of file) loops the
// timeline while the ayah is on screen and restarts it when the ayah's recitation plays.
// Rule: no people are ever drawn — only light, nature, buildings and objects.
(function () {
  const { C } = D;
  const A = {};
  const L = (ar, en) => ({ ar, en });
  const top = (n, s) => { while (n && n.parentNode !== s) n = n.parentNode; return n; };

  // caption pill at the bottom (or top) of a scene
  function cap(s, w, y = 278, color = C.goldSoft) {
    const grp = D.g(s);
    const t = D.word(grp, 300, y + 6, w, 17, color);
    let tw = D.fitWidth(t);
    if (tw > 548) { t.setAttribute("font-size", (17 * 548) / tw); tw = 548; }
    const bw = Math.max(120, tw + 36);
    const r = D.el("rect", { x: 300 - bw / 2, y: y - 14, width: bw, height: 28, rx: 14, fill: "rgba(7,11,31,.72)", stroke: "rgba(232,194,110,.4)", "data-fit": "cap" });
    grp.insertBefore(r, t);
    return grp;
  }
  const show = (tl, node, pos, d = 0.6) => tl.from(node, { opacity: 0, y: 10, duration: d }, pos);
  const rings = (s, x, y, color = C.gold, n = 3, r = 30) => {
    const grp = D.g(s);
    for (let i = 0; i < n; i++) D.el("circle", { cx: x, cy: y, r, fill: "none", stroke: color, "stroke-width": 2 }, grp);
    return grp;
  };
  const pulseRings = (tl, grp, pos, dur = 1.4) =>
    tl.fromTo(D.kids(grp), { scale: 0.2, opacity: 0.9, transformOrigin: "50% 50%" }, { scale: 1.6, opacity: 0, duration: dur, stagger: 0.25, ease: "sine.out" }, pos);
  const dot = (p, x, y, r = 7, fill = C.goldSoft) => {
    const grp = D.place(p, x, y);
    D.glow(grp, 0, 0, r * 2.6, "Gold", 0.7);
    D.el("circle", { r, fill }, grp);
    return grp;
  };
  const ground = (s, fill = "#121a3f", y = 250) => D.el("rect", { x: -20, y, width: 640, height: 80, fill }, s);

  // ---------------- Chapter 1: 1–10 ----------------
  A.revelation = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 50, 220, 2);
    const rays = D.g(s);
    for (let i = -4; i <= 4; i++) D.el("polygon", { points: `300,-10 ${300 + i * 60 - 14},250 ${300 + i * 60 + 14},250`, fill: C.gold, opacity: 0.1 }, rays);
    const pages = D.g(s);
    for (let i = 0; i < 5; i++) D.el("rect", { x: 290, y: 20, width: 20, height: 26, rx: 3, fill: C.goldSoft }, pages);
    const bk = D.book(s, 300, 250, 1.3);
    tl.from(D.kids(rays), { opacity: 0, scaleY: 0, transformOrigin: "50% 0%", stagger: 0.08, duration: 1.2 })
      .from(bk, { opacity: 0, y: 30, duration: 0.9 }, "-=0.6")
      .fromTo(D.kids(pages), { opacity: 0, y: 0 }, { opacity: 1, y: 170, duration: 1.3, stagger: 0.3, ease: "power1.in" })
      .to(D.kids(pages), { opacity: 0, duration: 0.2, stagger: 0.3 }, "-=1.3")
      .from(D.kids(bk.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.08, duration: 0.3 }, "-=1");
    show(tl, cap(s, L("سورة أنزلناها وفرضناها", "A surah We sent down and made binding"), 30), "-=0.4");
  };

  A.justice = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 30, 140, 3); ground(s);
    const b = D.balance(s, 300, 245, 1.2);
    const ring = D.g(s);
    for (let i = 0; i < 9; i++) {
      const a = Math.PI + (i / 8) * Math.PI;
      D.lantern(ring, 300 + Math.cos(a) * 250, 230 + Math.sin(a) * 30 + 10, 0.45);
    }
    tl.from(b, { opacity: 0, y: 30, duration: 0.8 })
      .fromTo(b.beam, { rotation: -14, svgOrigin: "0 0" }, { rotation: 10, duration: 0.7, ease: "sine.inOut" })
      .to(b.beam, { rotation: -5, duration: 0.6, ease: "sine.inOut" })
      .to(b.beam, { rotation: 0, duration: 0.8, ease: "elastic.out(1,0.5)" })
      .from(D.kids(ring), { opacity: 0, scale: 0, transformOrigin: "50% 50%", stagger: 0.12, duration: 0.5 }, "-=0.6");
    show(tl, cap(s, L("حدٌّ من حدود الله، ولا تأخذكم بهما رأفة", "A limit set by Allah — no leniency in His law"), 30));
  };

  A.purity = (s, tl) => {
    D.sky(s, "Dawn"); ground(s, "#2a3a2a", 240);
    const clean = D.el("path", { d: "M40 150 C 140 150, 160 230, 260 236", stroke: "#8fd0ff", "stroke-width": 10, fill: "none", "stroke-linecap": "round" }, s);
    const murky = D.el("path", { d: "M560 150 C 460 150, 440 230, 340 236", stroke: "#6b5a44", "stroke-width": 10, fill: "none", "stroke-linecap": "round" }, s);
    D.el("rect", { x: 296, y: 120, width: 8, height: 130, fill: C.gold, rx: 4 }, s);
    const f1 = D.flower(s, 240, 205, 1.1, "#fdfaf0");
    const thorn = D.g(s, { transform: "translate(370,232)" });
    D.el("path", { d: "M0 0 L-6 -40 M0 -20 L12 -32 M-3 -30 L-14 -38 M2 -12 L-10 -16", stroke: "#7a5a3a", "stroke-width": 3 }, thorn);
    D.drawIn(tl, clean, 1.2, 0); D.drawIn(tl, murky, 1.2, 0);
    tl.from(f1.head, { scale: 0, transformOrigin: "50% 50%", duration: 0.7, ease: "back.out" }, 1.1)
      .from(thorn, { opacity: 0, duration: 0.6 }, 1.1);
    show(tl, cap(s, L("وحُرِّم ذلك على المؤمنين", "That has been made unlawful for the believers"), 32));
  };

  A.witnesses = (s, tl, o) => {
    D.sky(s, "Night"); D.stars(s, 30, 120, 4); ground(s);
    const p = D.pearl(s, 470, 190, 22);
    const slots = D.g(s);
    for (let i = 0; i < 4; i++) {
      const sg = D.g(slots, { transform: `translate(${180 + i * 80},90)` });
      D.el("circle", { r: 24, fill: "none", stroke: C.goldSoft, "stroke-width": 2, "stroke-dasharray": "5 5" }, sg);
      D.text(sg, 0, 7, "?", 22, C.goldSoft);
    }
    const ar = D.arrow(s, 120, 190, 0, "#8f7bb8");
    const shield = D.shield(s, 470, 190, 1.4);
    tl.from(p, { opacity: 0, scale: 0.5, transformOrigin: "50% 50%", duration: 0.6 })
      .from(ar, { x: -200, opacity: 0, duration: 0.8 })
      .from(D.kids(slots), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", stagger: 0.25, duration: 0.4 })
      .to(D.kids(slots), { opacity: 0.25, duration: 0.6, delay: 0.6 })
      .to(ar, { x: 230, duration: 0.6, ease: "power2.in" })
      .from(shield, { opacity: 0, scale: 0.3, transformOrigin: "50% 50%", duration: 0.3 }, "-=0.15")
      .to(ar, { x: 130, y: 60, rotation: 140, opacity: 0, duration: 0.9, ease: "power1.out" });
    show(tl, cap(s, o.liars ? L("لم يأتوا بالشهداء، فأولئك هم الكاذبون", "No four witnesses — so they are the liars")
                            : L("أربعة شهداء… وإلا فالقاذف هو المُدان", "Four witnesses… or the accuser is the one punished"), 30));
  };

  A.repent = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 30, 140, 5); ground(s);
    const d = D.archDoor(s, 420, 250, 80, 140);
    const light = D.glow(s, 420, 190, 140, "Gold", 0);
    const f = dot(s, 90, 232, 7);
    const path = D.g(s);
    for (let i = 0; i < 6; i++) D.footprint(path, 120 + i * 45, 240 - (i % 2) * 8, 0.7, 90, "rgba(246,223,164,.35)");
    tl.from(D.kids(path), { opacity: 0, stagger: 0.2, duration: 0.3 })
      .to(f, { x: 250, duration: 2, ease: "sine.inOut" }, 0)
      .to(d.leafL, { scaleX: 0.1, transformOrigin: "0% 50%", duration: 0.9 }, 1.4)
      .to(d.leafR, { scaleX: 0.1, transformOrigin: "100% 50%", duration: 0.9 }, 1.4)
      .to(light, { opacity: 1, duration: 1 }, 1.5)
      .to(f, { x: 330, scale: 1.6, duration: 0.8 }, 2.2);
    show(tl, cap(s, L("إلا الذين تابوا وأصلحوا… فإن الله غفور رحيم", "Except those who repent and reform — Allah is Forgiving, Merciful"), 32));
  };

  // ayat 6–9: the oaths of li'an, shown as lamps that light one by one
  A.lian = (s, tl, o) => {
    const step = o.step || 1;
    D.sky(s, "Night"); D.stars(s, 30, 100, 6);
    const side = (x, label) => {
      const grp = D.g(s);
      const lamps = [];
      for (let i = 0; i < 5; i++) {
        const lx = x - 100 + i * 50;
        const l = D.g(grp, { transform: `translate(${lx},180)` });
        const halo = D.glow(l, 0, 0, 34, i === 4 ? "Red" : "Gold", 0);
        D.el("circle", { r: 13, fill: "#2a2f55", stroke: C.goldSoft, "stroke-width": 1.5 }, l);
        const core = D.el("circle", { r: 9, fill: i === 4 ? "#ffb3a6" : C.goldSoft, opacity: 0 }, l);
        D.text(l, 0, 40, i === 4 ? "٥" : String.fromCharCode(0x661 + i), 14, C.muted || "#a9b1d1");
        lamps.push({ halo, core });
      }
      D.word(grp, x, 130, label, 15, C.goldSoft);
      return { grp, lamps };
    };
    const him = side(150, L("شهادات الزوج", "His testimonies"));
    const her = side(450, L("شهادات الزوجة", "Her testimonies"));
    const lightUp = (sd, idx, at) => idx.forEach((i, k) => tl.to([sd.lamps[i].core, sd.lamps[i].halo], { opacity: 1, duration: 0.4 }, at + k * 0.45));
    const preLit = (sd, idx) => idx.forEach((i) => gsap.set([sd.lamps[i].core, sd.lamps[i].halo], { opacity: 1 }));
    tl.from([him.grp, her.grp], { opacity: 0, duration: 0.5 });
    let label;
    if (step === 1) { lightUp(him, [0, 1, 2, 3], 0.5); label = L("أربع شهادات بالله إنه لمن الصادقين", "Four oaths by Allah that he is truthful"); }
    if (step === 2) { preLit(him, [0, 1, 2, 3]); lightUp(him, [4], 0.6); label = L("والخامسة: أن لعنة الله عليه إن كان من الكاذبين", "The fifth: Allah's curse on him if he lies"); }
    if (step === 3) { preLit(him, [0, 1, 2, 3, 4]); lightUp(her, [0, 1, 2, 3], 0.5); label = L("ويدرأ عنها العذاب أن تشهد أربع شهاداتٍ بالله", "Her four oaths by Allah avert the punishment"); }
    if (step === 4) {
      preLit(him, [0, 1, 2, 3, 4]); preLit(her, [0, 1, 2, 3]); lightUp(her, [4], 0.6);
      const line = D.el("line", { x1: 300, y1: 100, x2: 300, y2: 240, stroke: C.gold, "stroke-width": 3, "stroke-dasharray": "6 6" }, s);
      tl.from(line, { scaleY: 0, transformOrigin: "50% 0%", duration: 0.6 }, 1.3)
        .to(him.grp, { x: -30, duration: 0.8 }, 1.6).to(her.grp, { x: 30, duration: 0.8 }, 1.6);
      label = L("والخامسة أنّ غضب الله عليها إن كان من الصادقين", "The fifth: Allah's wrath on her if he is truthful");
    }
    show(tl, cap(s, label, 40), "+=0.2");
  };

  A.mercyRain = (s, tl, o) => {
    D.sky(s, "Dawn"); ground(s, "#2c3a2a", 245);
    const cl = [D.cloud(s, 170, 60, 0.9, "#e9e4f5"), D.cloud(s, 420, 50, 1.1, "#e9e4f5")];
    const drops = D.g(s);
    for (let i = 0; i < 26; i++) D.drop(drops, 80 + ((i * 37) % 440), 80 + ((i * 53) % 40), 0.9, C.goldSoft);
    const flowers = D.g(s);
    [90, 170, 250, 330, 410, 490].forEach((x, i) => D.flower(flowers, x, 222, 0.9, ["#f2a7c3", "#fdfaf0", "#c7b3ff"][i % 3]));
    tl.from(cl, { x: (i) => (i ? 200 : -200), opacity: 0, duration: 1.2 })
      .fromTo(D.kids(drops), { y: 0, opacity: 1 }, { y: 120, opacity: 0, duration: 1.1, stagger: { each: 0.06, repeat: 1 }, ease: "power1.in" })
      .from(D.kids(flowers), { scaleY: 0, transformOrigin: "50% 100%", stagger: 0.15, duration: 0.6, ease: "back.out" }, "-=1.2");
    show(tl, cap(s, o.text || L("ولولا فضل الله عليكم ورحمته", "If not for Allah's favour upon you and His mercy"), 32));
  };

  // ---------------- Chapter 2: 11–26 (al-Ifk) ----------------
  A.ifkTruth = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 40, 200, 7);
    D.dunes(s, 240, "url(#sandNight)");
    const n = D.necklace(s, 300, 160, 1.3);
    const ng = D.glow(s, 300, 175, 90, "White", 0.35);
    const sm = D.g(s);
    [[200, 150], [400, 150], [300, 110], [250, 200], [360, 205]].forEach(([x, y]) => D.smoke(sm, x, y, 1.3));
    const dawn = D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: "url(#skyDawn)", opacity: 0 }, s);
    s.insertBefore(dawn, s.children[1]);
    tl.from(n, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.8 })
      .from(D.kids(sm), { opacity: 0, scale: 0.2, x: (i) => (i % 2 ? 160 : -160), transformOrigin: "50% 50%", stagger: 0.15, duration: 1 })
      .to(ng, { opacity: 0, duration: 0.6 }, "<")
      .to(D.kids(sm), { opacity: 0, y: -120, scale: 1.8, stagger: 0.1, duration: 1.4, ease: "power1.in" }, "+=0.8")
      .to(dawn, { opacity: 1, duration: 1.4 }, "<")
      .to(ng, { opacity: 1, attr: { r: 130 }, duration: 1 }, "-=0.6");
    show(tl, cap(s, L("لا تحسبوه شرًّا لكم، بل هو خيرٌ لكم", "Do not think it bad for you — it is good for you"), 32));
  };

  A.goodThoughts = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 30, 120, 8);
    const h = D.heart(s, 300, 160, 2.2, C.rose);
    const hg = D.glow(s, 300, 160, 90, "Gold", 0);
    s.insertBefore(hg, top(h, s));
    const sh = D.shield(s, 300, 160, 2.4);
    const bubs = [D.bubble(s, 80, 70, 110, L("سمعت؟!", "Heard?!")), D.bubble(s, 520, 80, 110, L("بيقولوا…", "They say…")), D.bubble(s, 90, 230, 110, L("يمكن!", "Maybe!"))];
    tl.from(h, { scale: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out" })
      .from(bubs, { opacity: 0, scale: 0.5, transformOrigin: "50% 50%", stagger: 0.2, duration: 0.4 })
      .from(sh, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.5 })
      .to(bubs, { x: (i) => [150, -150, 140][i], y: (i) => [70, 60, -60][i], duration: 0.7, ease: "power2.in" })
      .to(bubs, { x: (i) => [-60, 60, -60][i], y: (i) => [-20, -20, 60][i], opacity: 0, duration: 0.6 })
      .to(hg, { opacity: 1, duration: 0.6 }, "<");
    show(tl, cap(s, L("ظنّوا بأنفسهم خيرًا وقالوا: هذا إفكٌ مبين", "Thought good of each other and said: an obvious lie"), 32));
  };

  A.heldBack = (s, tl, o) => {
    D.sky(s, "Storm"); ground(s, "#14182c", 245);
    const town = D.g(s);
    [150, 260, 370, 470].forEach((x, i) => D.house(town, x, 248, 0.8 + (i % 2) * 0.15));
    const storm = D.g(s);
    [180, 300, 420].forEach((x) => D.cloud(storm, x, 60, 1.3, "#2b2d44"));
    const bolt = D.el("path", { d: "M300 80 L284 120 L300 120 L286 160", stroke: "#ffe9a8", "stroke-width": 4, fill: "none" }, storm);
    const dome = D.el("path", { d: "M80 250 Q300 40 520 250", fill: "rgba(232,194,110,.14)", stroke: C.gold, "stroke-width": 3 }, s);
    tl.from(storm, { y: -80, opacity: 0, duration: 1 })
      .fromTo(bolt, { opacity: 0 }, { opacity: 1, duration: 0.08, repeat: 3, yoyo: true })
      .from(dome, { scaleY: 0, transformOrigin: "50% 100%", opacity: 0, duration: 0.8, ease: "back.out" })
      .to(storm, { y: -120, opacity: 0.2, duration: 1.4, ease: "power1.inOut" })
      .to(town.querySelectorAll("rect[fill='#f6dfa4']"), { opacity: 1, duration: 0.6, stagger: 0.1 }, "-=0.6");
    show(tl, cap(s, o.text || L("لمسّكم فيما أفضتم فيه عذابٌ عظيم… لولا رحمته", "A great punishment would have touched you — but for His mercy"), 30));
  };

  A.rumor = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 20, 80, 9); ground(s);
    const town = D.g(s);
    const xs = [80, 190, 300, 410, 520];
    xs.forEach((x) => D.house(town, x, 165, 0.55));
    const b = D.bubble(s, 80, 112, 50, "…", { h: 26 });
    const pebble = D.el("ellipse", { cx: 300, cy: 246, rx: 12, ry: 8, fill: "#8a8fa8" }, s);
    const mount = D.el("path", { d: "M160 250 L300 190 L440 250 Z", fill: "#5d5272", opacity: 0 }, s);
    const w1 = D.word(s, 230, 240, L("تحسبونه هيّنًا", "You thought it minor"), 14, C.muted || "#a9b1d1");
    tl.from(D.kids(town), { opacity: 0, stagger: 0.1, duration: 0.4 })
      .from(b, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.3 });
    xs.slice(1).forEach((x, i) => tl.to(b, { x: x - 80, y: -14, scale: 1 + (i + 1) * 0.18, duration: 0.45, ease: "power1.inOut" }).to(b, { y: 0, duration: 0.2 }));
    tl.from([pebble, w1], { opacity: 0, duration: 0.4 })
      .to(pebble, { opacity: 0, duration: 0.6 }, "+=0.6")
      .to(mount, { opacity: 1, duration: 0.8 }, "<")
      .fromTo(mount, { scaleY: 0.1, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.8, ease: "back.out" }, "<")
      .to(w1, { opacity: 0, duration: 0.3 }, "<");
    show(tl, cap(s, L("وهو عند الله عظيم", "while with Allah it was tremendous"), 30));
  };

  A.stopRumor = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 40, 200, 10);
    const wall = D.g(s);
    D.el("rect", { x: 380, y: 50, width: 16, height: 200, rx: 8, fill: C.gold }, wall);
    D.glow(wall, 388, 150, 120, "Gold", 0.7);
    const b = D.bubble(s, 110, 150, 140, L("سمعت إن…", "I heard that…"));
    const sparks = D.g(s);
    for (let i = 0; i < 10; i++) D.star8(sparks, 370, 150, 4, C.goldSoft);
    tl.from(wall, { opacity: 0, scaleY: 0, transformOrigin: "50% 50%", duration: 0.7 })
      .from(b, { opacity: 0, x: -60, duration: 0.5 })
      .to(b, { x: 190, duration: 1, ease: "power1.in" })
      .to(b, { opacity: 0, scale: 0.2, transformOrigin: "50% 50%", duration: 0.25 })
      .fromTo(D.kids(sparks), { x: 0, y: 0, opacity: 1 }, { x: () => -60 - Math.random() * 90, y: () => -80 + Math.random() * 160, opacity: 0, duration: 1 }, "<");
    show(tl, cap(s, L("ما يكون لنا أن نتكلم بهذا، سبحانك هذا بهتانٌ عظيم", "It is not for us to speak of this — glory be to You, a great slander"), 32));
  };

  A.neverAgain = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 30, 120, 11); ground(s);
    const pit = D.el("ellipse", { cx: 470, cy: 256, rx: 70, ry: 16, fill: "#020208" }, s);
    const steps = D.g(s);
    for (let i = 0; i < 6; i++) D.footprint(steps, 80 + i * 50, 236 + (i % 2) * 10, 0.8, 90);
    const bar = D.g(s, { transform: "translate(380,250)" });
    D.el("rect", { x: -4, y: -70, width: 8, height: 70, fill: C.gold }, bar);
    D.el("rect", { x: -50, y: -92, width: 100, height: 30, rx: 6, fill: C.gold }, bar);
    D.word(bar, 0, -71, L("أبدًا", "Never"), 17, C.night);
    const back = D.g(s);
    for (let i = 0; i < 4; i++) D.footprint(back, 300 - i * 50, 214 + (i % 2) * 10, 0.8, -90, C.teal);
    tl.from(pit, { opacity: 0, duration: 0.4 }).from(D.kids(steps), { opacity: 0, stagger: 0.2, duration: 0.25 })
      .from(bar, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out" })
      .from(D.kids(back), { opacity: 0, stagger: 0.2, duration: 0.25 });
    show(tl, cap(s, L("يعظكم الله أن تعودوا لمثله أبدًا", "Allah warns you never to return to the like of it"), 32));
  };

  A.clearSigns = (s, tl, o) => {
    D.sky(s, "Night"); D.stars(s, 30, 120, 12); ground(s, "#0d1330", 230);
    const signs = D.g(s);
    [130, 260, 390, 520].forEach((x) => {
      const sg = D.g(signs, { transform: `translate(${x},230)` });
      D.el("rect", { x: -3, y: -60, width: 6, height: 60, fill: "#8a6a44" }, sg);
      D.el("rect", { x: -34, y: -78, width: 68, height: 26, rx: 5, fill: C.goldSoft }, sg);
      D.el("path", { d: "M-20 -65 H16 l-6 -6 M16 -65 l-6 6", stroke: C.night, "stroke-width": 2.5, fill: "none" }, sg);
    });
    const ln = D.lantern(s, 60, 200, 0.8);
    gsap.set(D.kids(signs), { opacity: 0.08 });
    tl.to(ln, { x: 480, duration: 3.2, ease: "none" });
    D.kids(signs).length && D.kids(signs).forEach((sg, i) => tl.to(sg, { opacity: 1, duration: 0.4 }, 0.4 + i * 0.75));
    show(tl, cap(s, o.text || L("ويبيّن الله لكم الآيات، والله عليمٌ حكيم", "Allah makes the verses clear — Knowing, Wise"), 32));
  };

  A.spread = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 30, 100, 13);
    const water = D.el("rect", { x: -20, y: 90, width: 640, height: 240, fill: "#16336a" }, s);
    const ink = D.el("circle", { cx: 300, cy: 200, r: 6, fill: "#05040c", opacity: 0.9 }, s);
    const drop = D.drop(s, 300, 20, 2, "#05040c");
    const ring = D.el("circle", { cx: 300, cy: 200, r: 60, fill: "none", stroke: C.rose, "stroke-width": 4, opacity: 0 }, s);
    tl.from(water, { opacity: 0, duration: 0.4 })
      .fromTo(drop, { y: 0 }, { y: 170, duration: 0.7, ease: "power2.in" })
      .to(drop, { opacity: 0, duration: 0.1 })
      .from(ink, { attr: { r: 0 }, duration: 0.1 })
      .to(ink, { attr: { r: 105 }, opacity: 0.7, duration: 2.2, ease: "power1.out" })
      .to(ring, { opacity: 1, attr: { r: 112 }, duration: 0.6 }, "-=0.4");
    show(tl, cap(s, L("يحبون أن تشيع الفاحشة… لهم عذابٌ أليم", "Those who love indecency to spread — a painful punishment"), 34));
  };

  A.footsteps = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 30, 120, 14);
    D.el("path", { d: "M-20 210 Q 300 190 620 250 V320 H-20 Z", fill: "#12183a" }, s);
    const thorns = D.g(s);
    for (let i = 0; i < 9; i++) D.el("path", { d: `M${430 + i * 20} 250 l6 -26 l6 26 Z`, fill: "#3a2a3e" }, thorns);
    const steps = D.g(s);
    for (let i = 0; i < 8; i++) D.footprint(steps, 70 + i * 50, 212 + i * 4 + (i % 2) * 10, 0.85, 100, "#6a4f7a");
    const wave = D.el("rect", { x: -200, y: 160, width: 160, height: 140, fill: "url(#glowWhite)", opacity: 0.9 }, s);
    tl.from(D.kids(thorns), { opacity: 0, duration: 0.4 })
      .from(D.kids(steps), { opacity: 0, stagger: 0.25, duration: 0.25 })
      .to(wave, { x: 860, duration: 2.2, ease: "power1.inOut" }, "+=0.4")
      .to(D.kids(steps), { opacity: 0, stagger: 0.13, duration: 0.2 }, "<0.4");
    show(tl, cap(s, L("لا تتبعوا خطوات الشيطان… والله يزكّي من يشاء", "Do not follow Satan's footsteps — Allah purifies whom He wills"), 32));
  };

  A.forgive = (s, tl) => {
    D.sky(s, "Day"); ground(s, "#7a6a3c", 240);
    D.el("rect", { x: 40, y: 170, width: 70, height: 70, rx: 6, fill: "#8a6a44" }, s);
    D.el("ellipse", { cx: 75, cy: 172, rx: 35, ry: 9, fill: "#3d7fb8" }, s);
    const chan = D.el("path", { d: "M110 230 H 380", stroke: "#3d7fb8", "stroke-width": 12, "stroke-linecap": "round" }, s);
    const gate = D.el("rect", { x: 230, y: 200, width: 14, height: 46, fill: "#5a3b22" }, s);
    const garden = D.g(s);
    [420, 470, 520].forEach((x, i) => D.tree(garden, x, 240, 0.55 + (i % 2) * 0.1, "green"));
    const h = D.heart(s, 237, 170, 0.9, C.rose);
    tl.from(chan, { opacity: 0, duration: 0.5 })
      .from(gate, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.5 })
      .to(garden.querySelectorAll(".crown"), { fill: "#8a7a5a", opacity: 0.5, scale: 0.8, transformOrigin: "50% 100%", duration: 1 })
      .from(h, { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out" })
      .to(gate, { y: -60, opacity: 0, duration: 0.6 })
      .to(garden.querySelectorAll(".crown"), { opacity: 1, scale: 1.08, duration: 1, ease: "back.out" });
    show(tl, cap(s, L("وليعفوا وليصفحوا، ألا تحبون أن يغفر الله لكم؟", "Let them pardon and overlook — would you not love Allah to forgive you?"), 32));
  };

  A.cursedSlander = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 30, 120, 15);
    const pit = D.el("ellipse", { cx: 300, cy: 290, rx: 260, ry: 30, fill: "#020208" }, s);
    const fl = D.g(s);
    [220, 300, 380].forEach((x) => D.flower(fl, x, 190, 1.2, "#fdfaf0"));
    const sh = D.shield(s, 300, 170, 3);
    const arrows = D.g(s);
    [[-40, 80, 20], [640, 90, 160], [-40, 150, 0]].forEach(([x, y, r]) => D.arrow(arrows, x, y, r, "#6a4f7a"));
    tl.from(D.kids(fl), { opacity: 0, stagger: 0.2, duration: 0.4 })
      .from(D.kids(arrows), { opacity: 0, duration: 0.2 })
      .to(D.kids(arrows), { x: (i) => [180, -180, 160][i], y: (i) => [30, 20, 0][i], duration: 0.7, ease: "power2.in" })
      .from(sh, { opacity: 0, duration: 0.2 }, "-=0.15")
      .to(D.kids(arrows), { y: 200, rotation: 90, opacity: 0, duration: 1, ease: "power2.in" })
      .from(pit, { opacity: 0, duration: 0.5 }, "<");
    show(tl, cap(s, L("الذين يرمون المحصنات الغافلات… لُعنوا في الدنيا والآخرة", "Those who slander chaste, unaware women are cursed"), 32));
  };

  A.limbsWitness = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 40, 200, 16);
    const items = [];
    const mk = (x, draw, label) => {
      const grp = D.g(s, { transform: `translate(${x},150)` });
      D.el("circle", { r: 54, fill: "rgba(255,255,255,.05)", stroke: C.goldSoft, "stroke-width": 1.5 }, grp);
      draw(grp);
      D.word(grp, 0, 84, label, 15, C.goldSoft);
      const r = rings(grp, 0, 0, C.gold, 3, 54);
      items.push({ grp, r });
    };
    mk(150, (gg) => D.bubble(gg, 0, -4, 60, "…", { h: 32 }), L("الألسنة", "Tongues"));
    mk(300, (gg) => D.handprint(gg, 0, 4, 1.3), L("الأيدي", "Hands"));
    mk(450, (gg) => { D.footprint(gg, -10, 6, 1.4, 0); D.footprint(gg, 12, -6, 1.4, 0); }, L("الأرجل", "Feet"));
    items.forEach(({ grp, r }, i) => {
      tl.from(grp, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.5 }, i * 0.9);
      pulseRings(tl, r, i * 0.9 + 0.4);
    });
    show(tl, cap(s, L("يوم تشهد عليهم ألسنتهم وأيديهم وأرجلهم", "The Day their tongues, hands and feet bear witness"), 32));
  };

  A.truthScale = (s, tl, o) => {
    D.sky(s, "Night"); D.stars(s, 40, 160, 17); ground(s);
    const b = D.balance(s, 300, 245, 1.25);
    const word = D.word(s, 300, 60, o.word || L("الحقّ المبين", "The Manifest Truth"), 30, C.goldSoft);
    const wg = D.glow(s, 300, 52, 110, "Gold", 0);
    tl.from(b, { opacity: 0, duration: 0.6 })
      .fromTo(b.beam, { rotation: 16, svgOrigin: "0 0" }, { rotation: -10, duration: 0.8, ease: "sine.inOut" })
      .to(b.beam, { rotation: 4, duration: 0.6 }).to(b.beam, { rotation: 0, duration: 0.9, ease: "elastic.out(1,.5)" })
      .from(word, { opacity: 0, y: 10, duration: 0.7 }, "-=0.3").to(wg, { opacity: 1, duration: 0.8 }, "<");
    show(tl, cap(s, o.text || L("يوفّيهم الله دينهم الحق، ويعلمون أن الله هو الحق المبين", "Allah pays them in full, and they know He is the Manifest Truth"), 278));
  };

  A.goodWithGood = (s, tl) => {
    D.sky(s, "Day"); ground(s, "#6a8a4a", 240);
    const t = D.tree(s, 190, 242, 1.1, "green");
    const fruits = D.g(t.crown);
    [[-20, -86], [10, -96], [26, -78], [-4, -112], [-30, -72]].forEach(([x, y]) => D.el("circle", { cx: x, cy: y, r: 6, fill: "#e8605a" }, fruits));
    const bees = D.g(s);
    for (let i = 0; i < 3; i++) D.bird(bees, 120 + i * 50, 70, 0.35, "#f6dfa4");
    const bush = D.g(s, { transform: "translate(430,242)" });
    for (let i = 0; i < 7; i++) D.el("path", { d: `M${-30 + i * 10} 0 L${-26 + i * 10} -${30 + (i % 3) * 12} L${-22 + i * 10} 0 Z`, fill: "#5a4636" }, bush);
    const gift = D.g(s, { transform: "translate(190,60)" });
    D.star8(gift, 0, 0, 14, C.goldSoft);
    tl.from(t, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.8, ease: "back.out" })
      .from(D.kids(fruits), { scale: 0, transformOrigin: "50% 50%", stagger: 0.1, duration: 0.3 })
      .from(D.kids(bees), { x: 300, opacity: 0, stagger: 0.15, duration: 1 })
      .from(bush, { opacity: 0, duration: 0.5 }, 0.4)
      .from(gift, { y: -60, opacity: 0, duration: 0.8, ease: "bounce.out" });
    show(tl, cap(s, L("الطيبات للطيبين… لهم مغفرة ورزقٌ كريم", "Good is for the good — forgiveness and noble provision"), 32));
  };

  // ---------------- Chapter 3: 27–34 ----------------
  A.knock = (s, tl, o) => {
    D.sky(s, "Dusk"); ground(s, "#2a1f30", 255);
    const h = D.house(s, 300, 256, 2.2);
    const kr = rings(s, 270, 200, C.goldSoft, 3, 16);
    const bub = D.bubble(s, 150, 110, 210, o.denied ? L("السلام عليكم، أأدخل؟", "Peace be upon you — may I enter?") : L("السلام عليكم، أأدخل؟", "Peace be upon you — may I enter?"));
    tl.from(h, { opacity: 0, y: 20, duration: 0.6 });
    for (let i = 0; i < 3; i++) pulseRings(tl, kr, 0.6 + i * 0.5, 0.6);
    tl.from(bub, { opacity: 0, scale: 0.5, transformOrigin: "50% 100%", duration: 0.4 }, 1.8);
    if (!o.denied) {
      tl.to(h.door, { scaleX: 0.15, transformOrigin: "0% 50%", duration: 0.8 }, 2.8)
        .to(h.win, { opacity: 1, duration: 0.6 }, 2.8);
      show(tl, cap(s, L("حتى تستأنسوا وتسلّموا على أهلها", "Until you ask permission and greet its people"), 32), 3.4);
    } else {
      const back = D.bubble(s, 460, 110, 120, L("ارجعوا", "Go back"), { fill: "#3a2a2a" });
      const steps = D.g(s);
      for (let i = 0; i < 4; i++) D.footprint(steps, 240 - i * 45, 278, 0.7, -90, C.teal);
      tl.from(back, { opacity: 0, scale: 0.5, transformOrigin: "50% 100%", duration: 0.4 }, 2.8)
        .from(D.kids(steps), { opacity: 0, stagger: 0.2, duration: 0.25 }, 3.4);
      show(tl, cap(s, L("وإن قيل لكم ارجعوا فارجعوا، هو أزكى لكم", "If told 'go back', go back — that is purer for you"), 32), 4.2);
    }
  };

  A.publicHouse = (s, tl) => {
    D.sky(s, "Desert"); D.dunes(s, 245);
    const inn = D.place(s, 380, 245);
    D.el("rect", { x: -110, y: -80, width: 220, height: 80, fill: "#c9a06a" }, inn);
    D.el("rect", { x: -116, y: -88, width: 232, height: 10, fill: "#a77d4a" }, inn);
    [-70, 0, 70].forEach((x) => D.el("path", { d: `M${x - 20} 0 V-40 Q${x} -62 ${x + 20} -40 V0 Z`, fill: "#fff1c4" }, inn));
    const cam = D.camel(s, 60, 245, 0.8, "#6b4a2b");
    const l = D.lantern(s, 30, 200, 0.5);
    tl.from(inn, { opacity: 0, y: 20, duration: 0.7 })
      .from([cam, l], { opacity: 0, duration: 0.4 })
      .to([cam, l], { x: 230, duration: 2.4, ease: "sine.inOut" });
    show(tl, cap(s, L("ليس عليكم جُناحٌ أن تدخلوا بيوتًا غير مسكونةٍ فيها متاعٌ لكم", "No blame in entering uninhabited houses that serve you"), 32));
  };

  A.lowerGaze = (s, tl, o) => {
    D.sky(s, "Night"); D.stars(s, 40, 300, 18);
    const e = D.eye(s, 300, 140, 2.2);
    const sp = D.g(s);
    for (let i = 0; i < 6; i++) D.star8(sp, 300 + Math.cos(i) * 130, 140 + Math.sin(i) * 70, 5, C.goldSoft);
    const halo = D.glow(s, 300, 140, 160, "Teal", 0);
    s.insertBefore(halo, top(e, s));
    gsap.set(e.lid, { scaleY: 0.05, transformOrigin: "50% 0%" });
    tl.from(e, { opacity: 0, duration: 0.6 })
      .to(e.lid, { scaleY: 1.9, duration: 1.4, ease: "sine.inOut" }, "+=0.6")
      .to(halo, { opacity: 1, duration: 0.8 }, "-=0.4")
      .from(D.kids(sp), { scale: 0, opacity: 0, transformOrigin: "50% 50%", stagger: 0.1, duration: 0.4 }, "<");
    show(tl, cap(s, o.text || L("يغضّوا من أبصارهم ويحفظوا فروجهم، ذلك أزكى لهم", "Lower their gaze and guard their chastity — purer for them"), 32));
  };

  A.pearlShell = (s, tl) => {
    D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: "url(#sea)" }, s);
    const bubbles = D.g(s);
    for (let i = 0; i < 12; i++) D.el("circle", { cx: 60 + i * 45, cy: 300, r: 3 + (i % 3), fill: "none", stroke: "#bfe3f5", opacity: 0.6 }, bubbles);
    const base = D.el("path", { d: "M220 200 Q300 250 380 200 Q300 215 220 200 Z", fill: "#c8a2d6" }, s);
    const pearl = D.pearl(s, 300, 196, 16);
    const lid = D.el("path", { d: "M220 200 Q230 120 300 110 Q370 120 380 200 Q300 180 220 200 Z", fill: "#dcc0e6", stroke: "#fff", "stroke-width": 1.5 }, s);
    for (let i = 1; i < 6; i++) D.el("path", { d: `M300 112 L${220 + i * 26} 196`, stroke: "#b48fc4", "stroke-width": 1.5, class: "rib" }, s);
    const ribs = s.querySelectorAll(".rib");
    tl.fromTo(D.kids(bubbles), { y: 0, opacity: 0.7 }, { y: -280, opacity: 0, duration: 3, stagger: 0.15, ease: "none" }, 0)
      .from([base, pearl], { opacity: 0, duration: 0.5 }, 0)
      .fromTo([lid, ...ribs], { rotation: -55, svgOrigin: "220 200" }, { rotation: -55, duration: 0.8 }, 0)
      .to([lid, ...ribs], { rotation: 0, duration: 1.3, ease: "power2.inOut" }, 1.2);
    show(tl, cap(s, L("ولا يُبدين زينتهن… جوهرة مصونة", "Not displaying their adornment — a guarded pearl"), 32), 1.6);
  };

  A.marriage = (s, tl) => {
    D.sky(s, "Dawn"); ground(s, "#3a2f22", 240);
    const seeds = [D.el("ellipse", { cx: 280, cy: 40, rx: 6, ry: 9, fill: "#8a6326" }, s), D.el("ellipse", { cx: 320, cy: 40, rx: 6, ry: 9, fill: "#8a6326" }, s)];
    const t = D.tree(s, 300, 242, 1.3, "green");
    const fruit = D.g(t.crown);
    [[-20, -86], [12, -98], [26, -76], [-6, -116], [-30, -70], [16, -64]].forEach(([x, y]) => D.coin(fruit, x, y, 7));
    tl.to(seeds, { y: 196, duration: 1, ease: "bounce.out", stagger: 0.15 })
      .to(seeds, { opacity: 0, duration: 0.2 })
      .from(t, { scale: 0, transformOrigin: "50% 100%", duration: 1.4, ease: "back.out(1.4)" })
      .from(D.kids(fruit), { scale: 0, transformOrigin: "50% 50%", stagger: 0.12, duration: 0.3 });
    show(tl, cap(s, L("إن يكونوا فقراء يُغنهم الله من فضله", "If they are poor, Allah will enrich them from His bounty"), 32));
  };

  A.patienceFreedom = (s, tl) => {
    D.sky(s, "Dawn"); D.stars(s, 20, 80, 19);
    const hg = D.hourglass(s, 150, 150, 1.4);
    const chain = D.g(s);
    for (let i = 0; i < 5; i++) D.chainLink(chain, 340 + i * 22, 170, i % 2 ? 90 : 0);
    const b = D.bird(s, 384, 140, 1.1, C.cream);
    tl.from(hg, { opacity: 0, duration: 0.4 })
      .to(hg.top, { scaleY: 0.1, transformOrigin: "50% 100%", duration: 1.4 })
      .from(hg.bot, { scaleY: 0.2, transformOrigin: "50% 100%", duration: 1.4 }, "<")
      .to(hg, { rotation: 180, transformOrigin: "50% 50%", duration: 0.6 })
      .from([chain, b], { opacity: 0, duration: 0.4 })
      .to(D.kids(chain), { x: (i) => (i - 2) * 30, y: (i) => 40 + (i % 2) * 20, opacity: 0, rotation: (i) => i * 40, duration: 0.8 }, "+=0.3")
      .to(b, { x: 160, y: -110, duration: 1.4, ease: "power1.in" }, "<")
      .to(b.wings, { scaleY: -1, transformOrigin: "50% 50%", duration: 0.15, repeat: 9, yoyo: true }, "<");
    show(tl, cap(s, L("وليستعفف الذين لا يجدون نكاحًا… فكاتبوهم", "Let those who cannot marry stay chaste — and grant freedom contracts"), 32));
  };

  A.examples = (s, tl) => {
    D.sky(s, "Dusk"); ground(s, "#2a2236", 250);
    const ruins = D.g(s);
    [[110, 60], [180, 90], [420, 70], [500, 100]].forEach(([x, h]) => {
      D.el("rect", { x: x - 12, y: 250 - h, width: 24, height: h, fill: "#4d3d55" }, ruins);
      D.el("rect", { x: x - 16, y: 250 - h - 8, width: 32, height: 8, fill: "#4d3d55" }, ruins);
    });
    const bk = D.book(s, 300, 250, 1.4);
    const lt = D.glow(s, 300, 160, 130, "Gold", 0.8);
    s.insertBefore(lt, top(bk, s));
    tl.from(D.kids(ruins), { opacity: 0, y: 20, stagger: 0.12, duration: 0.6 })
      .from(bk, { opacity: 0, scale: 0.7, transformOrigin: "50% 100%", duration: 0.7 })
      .from(D.kids(bk.lines), { scaleX: 0, transformOrigin: "50% 50%", stagger: 0.07, duration: 0.25 })
      .from(lt, { opacity: 0, duration: 0.8 }, "<");
    show(tl, cap(s, L("آياتٍ مبيّنات ومثلًا من الذين خلوا من قبلكم وموعظة للمتقين", "Clear verses, examples of those before you, and an admonition"), 32));
  };

  // ---------------- Chapter 4: 35–40 (the Verse of Light) ----------------
  A.lightVerse = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 60, 300, 20);
    const dark = D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: "#02030a", opacity: 0.6 }, s);
    // wall & niche (mishkat)
    D.el("rect", { x: 150, y: 40, width: 220, height: 230, fill: "#2b2440" }, s);
    const niche = D.el("path", { d: "M200 250 V120 Q260 50 320 120 V250 Z", fill: "#120e22", stroke: C.gold, "stroke-width": 2.5 }, s);
    const beams = D.g(s);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      D.el("line", { x1: 260, y1: 180, x2: 260 + Math.cos(a) * 280, y2: 180 + Math.sin(a) * 280, stroke: C.goldSoft, "stroke-width": 2, opacity: 0.35 }, beams);
    }
    const halo2 = D.glow(s, 260, 180, 200, "Gold", 0);
    const halo1 = D.glow(s, 260, 180, 80, "White", 0);
    // lamp, glass, flame
    const lampBase = D.el("path", { d: "M230 230 Q260 244 290 230 L282 222 H238 Z", fill: "url(#goldBar)" }, s);
    const glass = D.el("ellipse", { cx: 260, cy: 190, rx: 30, ry: 38, fill: "url(#glass)", stroke: "#fff", "stroke-width": 1.5 }, s);
    const wick = D.el("line", { x1: 260, y1: 222, x2: 260, y2: 200, stroke: "#8a6326", "stroke-width": 3 }, s);
    const oil = D.el("ellipse", { cx: 260, cy: 214, rx: 16, ry: 6, fill: "#e8c26e", opacity: 0.85 }, s);
    const flame = D.el("path", { d: "M260 200 Q250 186 260 164 Q270 186 260 200 Z", fill: "#fff6d6" }, s);
    const starTw = D.star8(s, 260, 190, 10, "#fff");
    // olive tree with sun overhead (neither east nor west)
    const olive = D.tree(s, 480, 260, 0.9, "olive");
    const sunG = D.sun(s, 480, 40, 14);
    const drop = D.drop(s, 470, 170, 1.4, C.gold);
    const labels = [
      ["كمشكاةٍ", "a niche", 200, 30],
      ["فيها مصباح", "a lamp", 110, 200],
      ["في زجاجة", "in glass", 110, 160],
      ["كأنها كوكبٌ دُرّي", "like a pearly star", 110, 120],
      ["زيتونةٍ لا شرقيةٍ ولا غربية", "an olive, neither east nor west", 480, 290],
      ["نورٌ على نور", "Light upon light", 260, 30],
    ].map(([ar, en, x, y]) => D.word(s, x, y, { ar, en }, 15, C.goldSoft));
    gsap.set(labels, { opacity: 0 });
    const lab = (i, at) => tl.to(labels[i], { opacity: 1, duration: 0.4 }, at).to(labels[i], { opacity: 0, duration: 0.4 }, at + 1.6);
    tl.from(niche, { opacity: 0, duration: 0.8 }, 0); lab(0, 0.2);
    tl.from([lampBase, wick], { opacity: 0, y: 10, duration: 0.6 }, 1.4); lab(1, 1.4);
    tl.from(glass, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.7 }, 2.4); lab(2, 2.4);
    tl.from(starTw, { opacity: 0, scale: 0, rotation: -90, transformOrigin: "50% 50%", duration: 0.7 }, 3.4)
      .to(starTw, { opacity: 0, scale: 2, duration: 0.6 }, 4.1); lab(3, 3.4);
    tl.from(olive, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.9, ease: "back.out" }, 4.8)
      .from(sunG, { opacity: 0, y: -20, duration: 0.6 }, 5.2)
      .to(sunG.rays, { rotation: 90, svgOrigin: "0 0", duration: 2 }, 5.2); lab(4, 5.0);
    tl.from(drop, { opacity: 0, duration: 0.2 }, 6.4)
      .to(drop, { x: -210, y: 44, duration: 1.1, ease: "power1.inOut" }, 6.5)
      .to(drop, { opacity: 0, duration: 0.2 }, 7.5)
      .from(oil, { opacity: 0, duration: 0.3 }, 7.5)
      .to(halo1, { opacity: 0.6, duration: 0.7 }, 7.6) // oil almost glows on its own
      .from(flame, { scale: 0, transformOrigin: "50% 100%", duration: 0.5, ease: "back.out" }, 8.4)
      .to(halo1, { opacity: 1, duration: 0.4 }, 8.4)
      .to(halo2, { opacity: 1, duration: 1 }, 8.7)
      .from(D.kids(beams), { scale: 0, transformOrigin: "0% 50%", opacity: 0, stagger: 0.05, duration: 0.8 }, 8.8)
      .to(dark, { opacity: 0, duration: 1 }, 8.8)
      .to(flame, { scaleY: 1.12, transformOrigin: "50% 100%", duration: 0.25, repeat: 5, yoyo: true }, 9.2)
      .to(labels[5], { opacity: 1, duration: 0.6 }, 9.4);
    tl.to({}, { duration: 1.5 });
  };

  A.mosques = (s, tl) => {
    const day = D.sky(s, "Day");
    const dusk = D.sky(s, "Dusk");
    gsap.set(dusk, { opacity: 0 });
    ground(s, "#141024", 250);
    const m = D.mosque(s, 290, 250, 1.3);
    const sr = rings(s, 404, 60, C.goldSoft, 3, 18);
    const beads = D.g(s);
    for (let i = 0; i < 11; i++) D.el("circle", { cx: 300 + Math.cos((i / 11) * Math.PI * 2) * 36, cy: 120 + Math.sin((i / 11) * Math.PI * 2) * 36, r: 4.5, fill: C.goldSoft }, beads);
    tl.from(m, { y: 120, duration: 1.2, ease: "power2.out" });
    pulseRings(tl, sr, 1.0);
    tl.to(dusk, { opacity: 1, duration: 2 }, 1.2)
      .to(D.kids(m.windows), { opacity: 1, duration: 0.5, stagger: 0.15 }, 2.4)
      .from(D.kids(beads), { opacity: 0, scale: 0, transformOrigin: "50% 50%", stagger: 0.08, duration: 0.3 }, 2)
      .to(beads, { rotation: 360, svgOrigin: "300 120", duration: 3, ease: "none" }, 2);
    pulseRings(tl, sr, 3.2);
    show(tl, cap(s, L("في بيوتٍ أذن الله أن تُرفع… يُسبَّح له فيها بالغدوّ والآصال", "In houses Allah allowed to be raised — glorifying Him morning and evening"), 32), 1.4);
  };

  A.tradeVsPrayer = (s, tl) => {
    D.sky(s, "Day"); ground(s, "#7a6a3c", 245);
    const stalls = D.g(s);
    [90, 190].forEach((x) => {
      const st = D.g(stalls, { transform: `translate(${x},245)` });
      D.el("rect", { x: -40, y: -40, width: 80, height: 40, fill: "#8a6a44" }, st);
      D.el("path", { d: "M-46 -40 L-40 -70 H40 L46 -40 Z", fill: "#d65a5a" }, st);
      for (let i = 0; i < 3; i++) D.coin(st, -20 + i * 20, -50, 7);
    });
    const m = D.mosque(s, 450, 245, 1);
    const sr = rings(s, 538, 100, C.gold, 3, 16);
    const path = D.el("path", { d: "M140 200 Q 300 120 440 190", stroke: C.gold, "stroke-width": 4, fill: "none", "stroke-dasharray": "2 10", "stroke-linecap": "round" }, s);
    const lights = D.g(s);
    for (let i = 0; i < 4; i++) dot(lights, 140, 200, 5);
    tl.from(D.kids(stalls), { opacity: 0, y: 20, stagger: 0.2, duration: 0.5 }).from(m, { opacity: 0, duration: 0.5 }, 0);
    pulseRings(tl, sr, 0.8);
    tl.from(path, { opacity: 0, duration: 0.4 }, 1.3)
      .to(stalls.querySelectorAll("g g"), { opacity: 0.3, duration: 0.6 }, 1.4);
    D.kids(lights).forEach((d, i) => {
      tl.fromTo(d, { x: 0, y: 0, opacity: 0 }, {
        keyframes: [{ x: 80, y: -50, opacity: 1, duration: 0.6 }, { x: 160, y: -60, duration: 0.6 }, { x: 300, y: -10, duration: 0.7 }, { opacity: 0, duration: 0.2 }],
      }, 1.6 + i * 0.35);
    });
    tl.to(D.kids(m.windows), { opacity: 1, duration: 0.4, stagger: 0.1 }, 3.2);
    show(tl, cap(s, L("رجالٌ لا تُلهيهم تجارةٌ ولا بيعٌ عن ذكر الله", "Men whom neither trade nor sale distracts from remembering Allah"), 32), 1);
  };

  A.noCount = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 50, 300, 21);
    const counter = { v: 1 };
    const num = D.text(s, 300, 150, "1", 64, C.goldSoft);
    const inf = D.text(s, 300, 158, "∞", 96, C.gold, { opacity: 0 });
    const rain = D.g(s);
    for (let i = 0; i < 24; i++) D.star8(rain, 30 + i * 23, -10, 5 + (i % 3) * 2, i % 2 ? C.goldSoft : C.gold);
    tl.to(counter, { v: 999, duration: 1.6, ease: "power2.in", onUpdate: () => (num.textContent = Math.round(counter.v).toLocaleString(I18N.lang === "ar" ? "ar-EG" : "en")) })
      .to(num, { opacity: 0, scale: 1.6, transformOrigin: "50% 50%", duration: 0.3 })
      .to(inf, { opacity: 1, duration: 0.6 }, "<")
      .fromTo(D.kids(rain), { y: 0, opacity: 0 }, { y: 320, opacity: 1, rotation: 180, duration: 2, stagger: { each: 0.05, from: "random" }, ease: "none" }, "<");
    tl.eventCallback("onRepeat", () => (num.textContent = "1"));
    show(tl, cap(s, L("ليجزيهم الله أحسن ما عملوا ويزيدهم… بغير حساب", "Allah rewards them for their best and gives more — without measure"), 32));
  };

  A.mirage = (s, tl) => {
    D.sky(s, "Desert");
    const sunG = D.sun(s, 470, 50, 22, "#fff2b0");
    D.dunes(s, 220);
    const water = D.g(s);
    for (let i = 0; i < 4; i++) D.el("ellipse", { cx: 420, cy: 230 + i * 6, rx: 90 - i * 12, ry: 3, fill: "#8fd0ff", opacity: 0.7 }, water);
    const steps = D.g(s);
    for (let i = 0; i < 7; i++) D.footprint(steps, 60 + i * 45, 270 - i * 5 + (i % 2) * 8, 0.75, 80, "#7a5530");
    const dust = D.g(s);
    for (let i = 0; i < 8; i++) D.el("circle", { cx: 420, cy: 232, r: 3, fill: "#c9a06a" }, dust);
    tl.from(sunG, { opacity: 0, duration: 0.4 })
      .to(D.kids(water), { scaleX: 1.15, transformOrigin: "50% 50%", opacity: 0.4, duration: 0.5, repeat: 3, yoyo: true, stagger: 0.1 }, 0)
      .from(D.kids(steps), { opacity: 0, stagger: 0.25, duration: 0.25 }, 0.4)
      .to(D.kids(water), { opacity: 0, duration: 0.5 }, 2.4)
      .fromTo(D.kids(dust), { opacity: 1 }, { x: (i) => Math.cos(i) * 60, y: (i) => -Math.abs(Math.sin(i)) * 40, opacity: 0, duration: 1 }, 2.5);
    show(tl, cap(s, L("كسرابٍ بقيعةٍ يحسبه الظمآن ماءً حتى إذا جاءه لم يجده شيئًا", "Their deeds are like a mirage — the thirsty think it water, but find nothing"), 32));
  };

  A.darkSea = (s, tl) => {
    D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: "#0c1020" }, s);
    const clouds = D.g(s);
    [130, 300, 470].forEach((x) => D.cloud(clouds, x, 50, 1.4, "#1c2034"));
    const w1 = D.waveLine(s, 150, 16, 0, "#1d3f6b");
    const w2 = D.waveLine(s, 185, 18, 0, "#132c50");
    const w3 = D.waveLine(s, 220, 20, 0, "#0a1a33");
    const lightDot = dot(s, 300, 260, 6);
    const shades = [0, 1, 2].map(() => D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: "#000", opacity: 0 }, s));
    tl.from(w1, { y: 160, duration: 0.8 }).from(w2, { y: 140, duration: 0.8 }, "-=0.5").from(w3, { y: 120, duration: 0.8 }, "-=0.5")
      .from(D.kids(clouds), { y: -80, stagger: 0.15, duration: 0.8 }, "-=0.3")
      .to([w1, w2, w3], { x: (i) => [-80, 80, -80][i], duration: 3, ease: "sine.inOut" }, 0.4)
      .to(shades, { opacity: 0.28, stagger: 0.5, duration: 0.6 }, 1.6)
      .to(lightDot, { opacity: 0.1, scale: 0.4, transformOrigin: "50% 50%", duration: 1.4 }, 1.8);
    show(tl, cap(s, L("ظلماتٌ بعضها فوق بعض… ومن لم يجعل الله له نورًا فما له من نور", "Darkness upon darkness — whoever Allah gives no light has no light"), 278));
  };

  // ---------------- Chapter 5: 41–46 ----------------
  A.birds = (s, tl) => {
    D.sky(s, "Dawn"); ground(s, "#1d2a3a", 250);
    const trees = D.g(s);
    [80, 520].forEach((x) => D.palm(trees, x, 252, 1.1));
    const flock = D.g(s);
    const pos = [[0, 0], [-34, 20], [34, 20], [-68, 40], [68, 40], [-102, 60], [102, 60]];
    pos.forEach(([x, y]) => D.bird(flock, 300 + x, 90 + y, 0.9));
    const rg = rings(s, 300, 110, C.goldSoft, 3, 60);
    tl.fromTo(flock, { x: -420 }, { x: 0, duration: 2.2, ease: "power1.out" })
      .to(flock.querySelectorAll("path"), { scaleY: 0.3, transformOrigin: "50% 50%", duration: 0.25, repeat: 7, yoyo: true, stagger: 0.04 }, 0)
      .to(trees.querySelectorAll("g"), { rotation: 6, duration: 0.8, repeat: 3, yoyo: true, ease: "sine.inOut" }, 0);
    pulseRings(tl, rg, 2.2, 1.6);
    show(tl, cap(s, L("يسبّح له من في السماوات والأرض والطيرُ صافّات", "All in the heavens and earth glorify Him — and the birds with wings spread"), 32));
  };

  A.dominion = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 70, 300, 22);
    const core = D.glow(s, 300, 150, 90, "Gold", 1);
    const orbit = D.g(s);
    const items = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const d = i % 2 ? D.star8(orbit, 300 + Math.cos(a) * 220, 150 + Math.sin(a) * 120, 6, C.goldSoft) : D.el("circle", { cx: 300 + Math.cos(a) * 220, cy: 150 + Math.sin(a) * 120, r: 8 + (i % 3) * 3, fill: ["#7fb6e6", "#e98a8a", "#f6dfa4"][i % 3] }, orbit);
      items.push(d);
    }
    tl.from(items, { opacity: 0, scale: 0, transformOrigin: "50% 50%", stagger: 0.08, duration: 0.4 })
      .to(orbit, { rotation: 120, svgOrigin: "300 150", duration: 2.4, ease: "sine.inOut" })
      .to(items, { x: (i) => -Math.cos((i / 8) * Math.PI * 2) * 200, y: (i) => -Math.sin((i / 8) * Math.PI * 2) * 108, scale: 0.3, opacity: 0.3, duration: 1.4, ease: "power2.in" }, "-=0.6")
      .fromTo(core, { attr: { r: 90 } }, { attr: { r: 160 }, duration: 0.8 }, "-=0.3");
    show(tl, cap(s, L("ولله ملك السماوات والأرض، وإلى الله المصير", "To Allah belongs the dominion, and to Him is the return"), 32));
  };

  A.cloudsRain = (s, tl) => {
    D.sky(s, "Storm"); D.hills(s, 255, "#1a2a1a", 24);
    const cls = [D.cloud(s, 60, 80, 0.8, "#6b7090"), D.cloud(s, 540, 90, 0.8, "#6b7090"), D.cloud(s, 300, 40, 0.7, "#6b7090")];
    const big = D.g(s);
    D.cloud(big, 300, 110, 2.2, "#4a4e6a"); D.cloud(big, 260, 70, 1.6, "#565b7a"); D.cloud(big, 350, 64, 1.5, "#5d6282");
    const rain = D.g(s);
    for (let i = 0; i < 30; i++) D.el("line", { x1: 160 + (i * 41) % 280, y1: 150, x2: 156 + (i * 41) % 280, y2: 164, stroke: "#9fd3ff", "stroke-width": 2 }, rain);
    const hail = D.g(s);
    for (let i = 0; i < 12; i++) D.el("circle", { cx: 180 + (i * 53) % 240, cy: 150, r: 4, fill: "#e8f6ff" }, hail);
    const flash = D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: "#fff", opacity: 0 }, s);
    const bolt = D.el("path", { d: "M330 120 L310 170 L330 170 L305 230", stroke: "#fff6d6", "stroke-width": 5, fill: "none", opacity: 0 }, s);
    tl.to(cls, { x: (i) => [200, -200, 0][i], y: (i) => [10, 0, 40][i], duration: 1.4, ease: "power1.inOut" })
      .to(cls, { opacity: 0, duration: 0.3 })
      .from(big, { opacity: 0, scale: 0.6, transformOrigin: "50% 100%", duration: 0.8 }, "-=0.4")
      .fromTo(D.kids(rain), { y: 0, opacity: 0 }, { y: 100, opacity: 1, duration: 0.6, stagger: { each: 0.03, repeat: 2 }, ease: "none" })
      .fromTo(D.kids(hail), { y: 0, opacity: 0 }, { y: 110, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power1.in" }, "-=0.8")
      .to([flash, bolt], { opacity: (i) => (i ? 1 : 0.85), duration: 0.06 })
      .to([flash, bolt], { opacity: 0, duration: 0.4 });
    show(tl, cap(s, L("يُزجي سحابًا ثم يؤلّف بينه… يكاد سنا برقه يذهب بالأبصار", "He drives the clouds, joins them… its lightning almost takes the sight"), 278));
  };

  A.dayNight = (s, tl) => {
    const night = D.sky(s, "Night");
    const day = D.sky(s, "Day");
    const dusk = D.sky(s, "Dusk");
    gsap.set([day, dusk], { opacity: 0 });
    D.stars(s, 40, 200, 23);
    const arc = D.g(s);
    const sunG = D.sun(arc, 300, 330, 26);
    const mn = D.moon(arc, 300, -30, 20);
    D.hills(s, 255, "#0f1633", 26);
    tl.to(day, { opacity: 1, duration: 1.2 })
      .to(sunG, { y: -240, duration: 1.6, ease: "sine.out" }, 0)
      .to(dusk, { opacity: 1, duration: 1.2 }, 2.2)
      .to(sunG, { y: 0, duration: 1.4, ease: "sine.in" }, 2.2)
      .to([day, dusk], { opacity: 0, duration: 1.2 }, 3.4)
      .to(mn, { y: 160, duration: 1.4, ease: "sine.out" }, 3.4)
      .to(mn, { y: 0, duration: 1.2, ease: "sine.in" }, 5.2);
    show(tl, cap(s, L("يقلّب الله الليل والنهار، إن في ذلك لعبرةً لأولي الأبصار", "Allah alternates night and day — a lesson for those with vision"), 32));
  };

  A.creatures = (s, tl) => {
    D.sky(s, "Day"); ground(s, "#7a8a4a", 250);
    const dropG = D.drop(s, 300, 120, 4, "#5fb0ff");
    const snake = D.el("path", { d: "M80 245 q 15 -14 30 0 t 30 0 t 30 0", stroke: "#6a8a3a", "stroke-width": 7, fill: "none", "stroke-linecap": "round" }, s);
    const twoLeg = D.place(s, 300, 245);
    D.el("ellipse", { cx: 0, cy: -34, rx: 18, ry: 13, fill: "#e8e0d0" }, twoLeg);
    D.el("circle", { cx: 16, cy: -50, r: 7, fill: "#e8e0d0" }, twoLeg);
    D.el("path", { d: "M22 -52 l8 3 l-8 2 Z", fill: C.gold }, twoLeg);
    D.el("path", { d: "M-4 -22 V0 M6 -22 V0", stroke: C.gold, "stroke-width": 3 }, twoLeg);
    const fourLeg = D.camel(s, 470, 250, 0.9, "#8a6a44");
    const lbls = [D.word(s, 125, 280, L("على بطنه", "on its belly"), 14), D.word(s, 300, 280, L("على رجلين", "on two legs"), 14), D.word(s, 470, 280, L("على أربع", "on four"), 14)];
    tl.from(dropG, { y: -100, opacity: 0, duration: 0.8, ease: "bounce.out" })
      .to(dropG, { scale: 0, transformOrigin: "50% 50%", duration: 0.3 }, "+=0.3")
      .from([snake, twoLeg, fourLeg], { opacity: 0, x: (i) => [220, 0, -170][i], y: -80, scale: 0.3, transformOrigin: "50% 100%", stagger: 0.25, duration: 0.7, ease: "back.out" })
      .from(lbls, { opacity: 0, stagger: 0.2, duration: 0.3 })
      .to(snake, { x: 40, duration: 1.2, ease: "sine.inOut" })
      .to(twoLeg, { x: 20, duration: 1.2 }, "<").to(fourLeg, { x: 30, duration: 1.2 }, "<");
    show(tl, cap(s, L("والله خلق كل دابةٍ من ماء", "Allah created every creature from water"), 32), 0.6);
  };

  A.straightPath = (s, tl, o) => {
    D.sky(s, "Night"); D.stars(s, 40, 200, 24);
    const goal = D.glow(s, 300, 50, 70, "Gold", 1);
    const wind = D.g(s);
    ["M60 300 C 0 200, 200 200, 120 100", "M540 300 C 620 220, 380 200, 480 90", "M200 300 C 120 240, 300 180, 200 140", "M420 300 C 520 240, 300 180, 420 140"].forEach((d) =>
      D.el("path", { d, stroke: "#4d4870", "stroke-width": 3, fill: "none", "stroke-dasharray": "4 8" }, wind));
    const straight = D.el("path", { d: "M300 300 L300 70", stroke: C.gold, "stroke-width": 8, "stroke-linecap": "round" }, s);
    const traveller = dot(s, 300, 290, 7);
    tl.from(D.kids(wind), { opacity: 0, stagger: 0.1, duration: 0.4 });
    D.drawIn(tl, straight, 1.2);
    tl.to(traveller, { y: -220, duration: 1.6, ease: "power1.inOut" }).fromTo(goal, { attr: { r: 70 } }, { attr: { r: 110 }, duration: 0.6 });
    show(tl, cap(s, o.text || L("والله يهدي من يشاء إلى صراطٍ مستقيم", "Allah guides whom He wills to a straight path"), 278));
  };

  // ---------------- Chapter 6: 47–57 ----------------
  A.turnAway = (s, tl, o) => {
    D.sky(s, "Night"); D.stars(s, 30, 120, 25); ground(s);
    const b = D.balance(s, 300, 245, 0.8);
    const crowd = D.g(s);
    const n = 8;
    for (let i = 0; i < n; i++) dot(crowd, 40 + i * 14, 225 - (i % 2) * 12, 6);
    const bub = D.bubble(s, 120, 120, 170, o.say || L("آمنّا وأطعنا!", "We believe and obey!"));
    tl.from(b, { opacity: 0, duration: 0.4 }).from(D.kids(crowd), { opacity: 0, stagger: 0.05, duration: 0.3 })
      .from(bub, { opacity: 0, scale: 0.5, transformOrigin: "50% 100%", duration: 0.4 })
      .to(D.kids(crowd), { x: 120, duration: 1, ease: "power1.inOut" }, "+=0.3")
      .to(D.kids(crowd).filter((_, i) => i % 2 === 0), { x: -60, opacity: 0.25, duration: 1.1, ease: "power1.inOut" })
      .to(D.kids(crowd).filter((_, i) => i % 2 === 1), { x: 200, duration: 1.1 }, "<");
    show(tl, cap(s, o.text || L("ثم يتولّى فريقٌ منهم… وما أولئك بالمؤمنين", "Then a party turns away — those are not believers"), 32));
  };

  A.comeIfTheirs = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 30, 120, 26); ground(s);
    const b = D.balance(s, 300, 245, 1);
    const c = D.coin(b.left, 0, 44, 10);
    const crowd = D.g(s);
    for (let i = 0; i < 5; i++) dot(crowd, 30 + i * 16, 236, 6, "#c7b3ff");
    tl.from(b, { opacity: 0, duration: 0.4 })
      .fromTo(b.beam, { rotation: 0, svgOrigin: "0 0" }, { rotation: 0, duration: 0.01 })
      .to(b.beam, { rotation: -12, duration: 0.6 })
      .to(D.kids(crowd), { x: 120, duration: 0.6, stagger: 0.05, ease: "power2.out" })
      .to(b.beam, { rotation: 12, duration: 0.6 }, "+=0.5")
      .to(D.kids(crowd), { x: -30, opacity: 0.3, duration: 0.8, stagger: 0.05 });
    show(tl, cap(s, L("وإن يكن لهم الحق يأتوا إليه مُذعنين", "If the right is theirs, they come eagerly"), 32));
  };

  A.sickHeart = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 30, 120, 27);
    const h = D.heart(s, 300, 160, 2.6, "#9a6a7a");
    const spots = D.g(h);
    [[-10, -4, 5], [8, 4, 4], [-2, 10, 3], [12, -10, 3]].forEach(([x, y, r]) => D.el("circle", { cx: x, cy: y, r, fill: "#3a2a3a" }, spots));
    const qs = D.g(s);
    for (let i = 0; i < 6; i++) D.text(qs, 300 + Math.cos(i) * 120, 160 + Math.sin(i) * 80, "?", 28, "#c7b3ff");
    tl.from(h, { scale: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out" })
      .from(D.kids(spots), { scale: 0, transformOrigin: "50% 50%", stagger: 0.2, duration: 0.4 })
      .from(D.kids(qs), { opacity: 0, scale: 0, transformOrigin: "50% 50%", stagger: 0.12, duration: 0.3 })
      .to(qs, { rotation: 120, svgOrigin: "300 160", duration: 2.4, ease: "sine.inOut" }, "<")
      .to(h, { scale: 0.95, transformOrigin: "50% 50%", duration: 0.3, repeat: 3, yoyo: true }, "<");
    show(tl, cap(s, L("أفي قلوبهم مرضٌ أم ارتابوا؟ بل أولئك هم الظالمون", "Is there disease in their hearts, or doubt? Rather, they are the wrongdoers"), 32));
  };

  A.hearObey = (s, tl, o) => {
    D.sky(s, "Dawn"); D.stars(s, 20, 80, 28); ground(s, "#1f2a2a", 250);
    const h = D.heart(s, 160, 160, 2, C.rose);
    const hg = D.glow(s, 160, 160, 80, "Gold", 0);
    s.insertBefore(hg, top(h, s));
    const sr = rings(s, 60, 160, C.goldSoft, 3, 20);
    const gate = D.archDoor(s, 440, 252, 80, 150);
    const garden = D.g(s);
    [410, 470].forEach((x) => D.tree(garden, x, 250, 0.5, "green"));
    s.insertBefore(garden, top(gate, s));
    gsap.set(garden, { opacity: 0 });
    pulseRings(tl, sr, 0);
    tl.from(h, { scale: 0.6, transformOrigin: "50% 50%", duration: 0.5 }, 0.6).to(hg, { opacity: 1, duration: 0.6 }, 0.8)
      .to(gate.leafL, { scaleX: 0.1, transformOrigin: "0% 50%", duration: 0.9 }, 1.4)
      .to(gate.leafR, { scaleX: 0.1, transformOrigin: "100% 50%", duration: 0.9 }, 1.4)
      .to(garden, { opacity: 1, duration: 0.6 }, 1.8);
    show(tl, cap(s, o.text || L("أن يقولوا: سمعنا وأطعنا، وأولئك هم المفلحون", "They say: we hear and we obey — those are the successful"), 32), 1);
  };

  A.emptyOaths = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 30, 200, 29);
    const bs = [D.bubble(s, 170, 140, 150, L("والله لنخرجنّ!", "By Allah, we'll go!")), D.bubble(s, 420, 120, 150, L("أقسم بالله!", "I swear by Allah!"))];
    const pops = D.g(s);
    bs.forEach((b, i) => { for (let k = 0; k < 8; k++) D.el("circle", { cx: i ? 420 : 170, cy: i ? 120 : 140, r: 3, fill: "#c7b3ff" }, pops); });
    tl.from(bs, { scale: 0.3, opacity: 0, transformOrigin: "50% 50%", stagger: 0.3, duration: 0.4 })
      .to(bs, { scale: 1.6, duration: 1, stagger: 0.2, ease: "power1.in" })
      .to(bs, { opacity: 0, scale: 1.9, duration: 0.12, stagger: 0.2 })
      .fromTo(D.kids(pops), { x: 0, y: 0, opacity: 1 }, { x: (i) => Math.cos(i) * 80, y: (i) => Math.sin(i * 1.7) * 60, opacity: 0, duration: 0.7 }, "<");
    show(tl, cap(s, L("قل لا تُقسموا، طاعةٌ معروفة، إن الله خبيرٌ بما تعملون", "Say: do not swear — obedience is known; Allah is Aware of what you do"), 32));
  };

  A.delivery = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 40, 120, 30); ground(s, "#141b40", 250);
    const src = D.glow(s, 70, 80, 70, "Gold", 1);
    const sc = D.scroll(s, 70, 80, 0.8);
    const town = D.g(s);
    [240, 340, 440, 540].forEach((x) => D.house(town, x, 252, 0.7));
    const wins = town.querySelectorAll("rect[fill='#f6dfa4']");
    tl.from(sc, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.5 });
    [240, 340, 440, 540].forEach((x, i) => {
      tl.to(sc, { x: x - 70, y: 120, duration: 0.6, ease: "power1.inOut" }).to(wins[i], { opacity: i % 3 === 2 ? 0 : 1, duration: 0.3 });
    });
    tl.to(sc, { x: 0, y: 0, duration: 0.8 });
    show(tl, cap(s, L("وإن تطيعوه تهتدوا، وما على الرسول إلا البلاغ المبين", "Obey him and you are guided — the Messenger's duty is only clear delivery"), 32));
  };

  A.promise = (s, tl) => {
    const storm = D.sky(s, "Storm");
    const dawn = D.sky(s, "Dawn");
    gsap.set(dawn, { opacity: 0 });
    const cl = D.g(s);
    [150, 300, 450].forEach((x) => D.cloud(cl, x, 60, 1.3, "#2b2d44"));
    const hl = D.hills(s, 250, "#1b2a1b", 20);
    const sunG = D.sun(s, 300, 260, 30);
    s.insertBefore(top(sunG, s), hl);
    const t = D.tree(s, 300, 252, 1.5, "green");
    const roots = D.g(s);
    ["M300 252 q -30 20 -60 30", "M300 252 q 30 20 60 30", "M300 252 q 0 20 0 40"].forEach((d) => D.el("path", { d, stroke: "#6b4a2b", "stroke-width": 4, fill: "none" }, roots));
    tl.from(t, { scale: 0.15, transformOrigin: "50% 100%", duration: 1.6, ease: "power2.out" }, 0.4)
      .from(D.kids(roots), { scale: 0, transformOrigin: "0% 0%", duration: 0.8, stagger: 0.1 }, 0.8)
      .to(D.kids(cl), { opacity: 0, y: -80, stagger: 0.2, duration: 1 }, 1.6)
      .to(dawn, { opacity: 1, duration: 1.4 }, 1.8)
      .to(sunG, { y: -150, duration: 1.6, ease: "sine.out" }, 1.8);
    show(tl, cap(s, L("وليبدّلنّهم من بعد خوفهم أمنًا، يعبدونني لا يشركون بي شيئًا", "He will replace their fear with security — they worship Me alone"), 32), 1.4);
  };

  A.prayerZakah = (s, tl) => {
    D.sky(s, "Dusk"); ground(s, "#1a1530", 250);
    const m = D.mosque(s, 160, 250, 1);
    const town = D.g(s);
    [380, 470, 550].forEach((x) => D.house(town, x, 252, 0.6));
    const coins = D.g(s);
    for (let i = 0; i < 6; i++) D.coin(coins, 220, 200, 7);
    const mercy = D.glow(s, 300, 140, 260, "Gold", 0);
    tl.from(m, { opacity: 0, y: 30, duration: 0.6 })
      .to(D.kids(m.windows), { opacity: 1, stagger: 0.1, duration: 0.3 });
    D.kids(coins).forEach((c, i) => tl.fromTo(c, { x: 0, y: 0, opacity: 0 }, { keyframes: [{ opacity: 1, x: 80, y: -60, duration: 0.4 }, { x: 160 + (i % 3) * 90, y: 20, duration: 0.5 }, { opacity: 0, duration: 0.2 }] }, 1 + i * 0.25));
    tl.to(town.querySelectorAll("rect[fill='#f6dfa4']"), { opacity: 1, stagger: 0.2, duration: 0.3 }, 2)
      .to(mercy, { opacity: 0.6, duration: 1 }, 2.6);
    show(tl, cap(s, L("وأقيموا الصلاة وآتوا الزكاة وأطيعوا الرسول لعلكم تُرحمون", "Establish prayer, give zakah, obey the Messenger — that you may receive mercy"), 32), 0.6);
  };

  A.noEscape = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 40, 300, 31);
    const ring = D.el("circle", { cx: 300, cy: 160, r: 120, fill: "none", stroke: C.gold, "stroke-width": 4 }, s);
    const dots = D.g(s);
    for (let i = 0; i < 9; i++) dot(dots, 300, 160, 5, "#c7b3ff");
    D.drawIn(tl, ring, 1, 0);
    tl.to(D.kids(dots), { x: (i) => Math.cos(i * 0.7) * 150, y: (i) => Math.sin(i * 0.7) * 150, duration: 1, ease: "power2.out" }, 0)
      .to(D.kids(dots), { x: (i) => Math.cos(i * 0.7) * 100, y: (i) => Math.sin(i * 0.7) * 100, duration: 0.6, ease: "bounce.out" });
    show(tl, cap(s, L("لا تحسبنّ الذين كفروا مُعجزين في الأرض", "Never think the disbelievers can escape Allah on earth"), 32));
  };

  // ---------------- Chapter 7: 58–61 ----------------
  A.threeTimes = (s, tl) => {
    const panels = [["Dawn", L("قبل الفجر", "Before dawn")], ["Day", L("الظهيرة", "At noon")], ["Night", L("بعد العشاء", "After Isha")]];
    panels.forEach(([sk, w], i) => {
      const pg = D.g(s, { transform: `translate(${i * 200},0)` });
      const clip = D.el("rect", { x: 4, y: 4, width: 192, height: 292, rx: 14, fill: `url(#sky${sk})` }, pg);
      D.el("rect", { x: 4, y: 230, width: 192, height: 66, fill: "rgba(0,0,0,.35)" }, pg);
      const d = D.archDoor(pg, 100, 232, 54, 100);
      const r = rings(pg, 100, 180, C.goldSoft, 3, 14);
      D.word(pg, 100, 40, w, 17, i === 1 ? C.night : C.goldSoft);
      tl.from(pg, { opacity: 0, y: 20, duration: 0.5 }, i * 0.9);
      pulseRings(tl, r, i * 0.9 + 0.4, 0.6);
    });
    show(tl, cap(s, L("ثلاث عوراتٍ لكم: استأذِنوا", "Three times of privacy — ask permission"), 278), 2.6);
  };

  A.grownUp = (s, tl) => {
    D.sky(s, "Dawn"); ground(s, "#2a2230", 250);
    const t = D.tree(s, 180, 252, 1.3, "green");
    const h = D.house(s, 430, 252, 1.6);
    const kr = rings(s, 410, 205, C.goldSoft, 3, 14);
    const sunG = D.sun(s, 300, 40, 14);
    tl.from(t, { scale: 0.2, transformOrigin: "50% 100%", duration: 1.6, ease: "power1.out" })
      .to(sunG, { x: 200, duration: 2.4, ease: "none" }, 0);
    pulseRings(tl, kr, 1.6, 0.6);
    pulseRings(tl, kr, 2.4, 0.6);
    tl.to(h.door, { scaleX: 0.15, transformOrigin: "0% 50%", duration: 0.7 }, 3);
    show(tl, cap(s, L("وإذا بلغ الأطفال منكم الحُلُم فليستأذنوا", "When children reach puberty, let them always ask permission"), 32));
  };

  A.elders = (s, tl) => {
    D.sky(s, "Dusk"); ground(s, "#2a1f30", 250);
    const t = D.tree(s, 300, 252, 1.4, "olive");
    gsap.set(t.crown.querySelectorAll("circle:not(.fruits circle)"), { fill: "#b88a4a" });
    const leaves = D.g(s);
    for (let i = 0; i < 10; i++) D.el("ellipse", { cx: 240 + i * 12, cy: 120, rx: 4, ry: 7, fill: "#d9a04a" }, leaves);
    const veil = D.el("path", { d: "M220 160 Q300 70 380 160 Q300 140 220 160 Z", fill: "rgba(246,223,164,.25)", stroke: C.goldSoft, "stroke-width": 1.5 }, s);
    tl.from(t, { opacity: 0, duration: 0.6 })
      .fromTo(D.kids(leaves), { y: 0, opacity: 1 }, { y: 130, x: (i) => (i % 2 ? 20 : -20), rotation: 180, opacity: 0, stagger: 0.12, duration: 1.6 })
      .from(veil, { opacity: 0, y: -40, duration: 1 }, "-=0.6");
    show(tl, cap(s, L("وأن يستعففن خيرٌ لهن، والله سميعٌ عليم", "Yet modesty is better for them — Allah is Hearing, Knowing"), 32));
  };

  A.sharedMeal = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 30, 90, 32);
    const houses = D.g(s);
    const pos = [[80, 130], [520, 130], [100, 280], [500, 280], [300, 90]];
    const lines = D.g(s);
    pos.forEach(([x, y]) => D.el("line", { x1: 300, y1: 210, x2: x, y2: y - 20, stroke: C.gold, "stroke-width": 1.5, "stroke-dasharray": "4 6", opacity: 0.6 }, lines));
    pos.forEach(([x, y]) => D.house(houses, x, y, 0.55));
    const tray = D.g(s, { transform: "translate(300,210)" });
    D.el("ellipse", { rx: 90, ry: 30, fill: "url(#goldBar)" }, tray);
    [[-45, -4], [0, -10], [45, -4], [-20, 8], [24, 8]].forEach(([x, y]) => D.el("ellipse", { cx: x, cy: y, rx: 16, ry: 7, fill: "#f4ecd8" }, tray));
    const bub = D.bubble(s, 300, 140, 160, L("السلام عليكم", "Peace be upon you"));
    tl.from(D.kids(houses), { opacity: 0, scale: 0.5, transformOrigin: "50% 100%", stagger: 0.12, duration: 0.4 })
      .from(D.kids(lines), { opacity: 0, stagger: 0.1, duration: 0.3 })
      .from(tray, { scale: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out" })
      .from(bub, { opacity: 0, y: 10, duration: 0.5 })
      .to(houses.querySelectorAll("rect[fill='#f6dfa4']"), { opacity: 1, stagger: 0.1, duration: 0.3 });
    show(tl, cap(s, L("فسلّموا على أنفسكم تحيةً من عند الله مباركةً طيبة", "Greet one another — a blessed, good greeting from Allah"), 34));
  };

  // ---------------- Chapter 8: 62–64 ----------------
  A.gathering = (s, tl, o) => {
    D.sky(s, "Night"); D.stars(s, 40, 300, 33);
    const center = D.glow(s, 300, 150, 60, "Gold", 1);
    const circle = D.g(s);
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      dot(circle, 300 + Math.cos(a) * 110, 150 + Math.sin(a) * 80, 7, o.sneak ? "#c7b3ff" : C.goldSoft);
    }
    const one = D.kids(circle)[o.sneak ? 3 : 2];
    tl.from(D.kids(circle), { opacity: 0, scale: 0, transformOrigin: "50% 50%", stagger: 0.06, duration: 0.3 });
    if (!o.sneak) {
      const bub = D.bubble(s, 420, 60, 120, L("أستأذنك", "May I leave?"), { h: 30, size: 14 });
      tl.to(one, { y: -14, duration: 0.4 }).from(bub, { opacity: 0, scale: 0.5, transformOrigin: "50% 100%", duration: 0.4 })
        .to(one, { scale: 1.5, transformOrigin: "50% 50%", duration: 0.4 }, "+=0.4")
        .to(bub, { opacity: 0, duration: 0.3 })
        .to(one, { x: 200, y: -40, opacity: 0, duration: 1 });
      show(tl, cap(s, L("لم يذهبوا حتى يستأذنوه… واستغفر لهم الله", "They do not leave until they ask his permission"), 278));
    } else {
      const sneaks = [D.kids(circle)[3], D.kids(circle)[4]];
      const bolt = D.el("path", { d: "M520 30 L500 80 L520 80 L495 140", stroke: "#ffe9a8", "stroke-width": 4, fill: "none", opacity: 0 }, s);
      tl.to(sneaks, { x: (i) => [-30, -50][i], y: 10, duration: 0.6 }, "+=0.3")
        .to(sneaks, { x: 280, y: 80, opacity: 0.2, duration: 1.3, ease: "power1.in" })
        .to(bolt, { opacity: 1, duration: 0.06, repeat: 3, yoyo: true });
      show(tl, cap(s, L("يتسلّلون منكم لِواذًا… فليحذر الذين يخالفون عن أمره", "Those who slip away covertly — let them beware"), 278));
    }
  };

  A.allBelongs = (s, tl) => {
    D.el("rect", { x: -20, y: -20, width: 640, height: 340, fill: "#03040c" }, s);
    const cosmos = D.g(s);
    D.stars(cosmos, 120, 300, 34);
    const earth = D.g(cosmos, { transform: "translate(300,150)" });
    D.el("circle", { r: 60, fill: "#2d6fa8" }, earth);
    D.el("path", { d: "M-40 -20 q 20 -20 40 -6 q 10 20 -16 26 q -20 6 -24 -20 Z M14 10 q 20 -10 34 8 q -10 20 -30 12 Z", fill: "#5f9a4f" }, earth);
    const halo = D.glow(s, 300, 150, 300, "Gold", 0);
    const word = D.word(s, 300, 160, L("واللهُ بكلّ شيءٍ عليم", "Allah knows all things"), 28, C.goldSoft);
    gsap.set(word, { opacity: 0 });
    tl.fromTo(cosmos, { scale: 2.4, svgOrigin: "300 150" }, { scale: 0.6, svgOrigin: "300 150", duration: 3, ease: "power2.inOut" })
      .to(earth, { opacity: 0.2, duration: 0.8 }, "-=0.6")
      .to(halo, { opacity: 0.8, duration: 1 }, "<")
      .to(word, { opacity: 1, duration: 1 }, "<0.3");
    show(tl, cap(s, L("ألا إنّ لله ما في السماوات والأرض", "Indeed, to Allah belongs whatever is in the heavens and earth"), 32));
  };

  A.fallback = (s, tl) => {
    D.sky(s, "Night"); D.stars(s, 50, 300, 35);
    const st = D.star8(s, 300, 150, 40, "none", C.gold);
    tl.from(st, { rotation: -90, scale: 0, transformOrigin: "50% 50%", duration: 1.2 });
  };

  // ---------------- engine ----------------
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function mount(container, spec) {
    container.innerHTML = "";
    const s = D.svg(container);
    if (!window.gsap) return { tl: null, svg: s };
    const name = spec && A[spec.name] ? spec.name : "fallback";
    const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 2.2 });
    try {
      A[name](s, tl, (spec && spec.opts) || {});
    } catch (e) {
      console.error("animation failed:", name, e);
    }
    if (document.fonts) document.fonts.ready.then(() => D.refit(s));
    if (reduce) { tl.repeat(0); tl.progress(1); }
    return { tl, svg: s };
  }

  window.ANIMS = { A, mount, reduce };
})();
