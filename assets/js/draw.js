// SVG drawing toolkit used by the per-ayah animations and the chapter scenes.
// Mostly symbolic: light, nature, buildings, objects. People in the general rulings appear only
// as simple faceless figures (person()); the Prophet ﷺ, his family and companions are never drawn.
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const C = {
    gold: "#e8c26e", goldSoft: "#f6dfa4", cream: "#f4ecd8", night: "#070b1f", night2: "#0e1535",
    night3: "#18224d", teal: "#5fc6b8", rose: "#e98a8a", sand: "#d9b27c", sand2: "#b98a52",
    green: "#6fbf73", leaf: "#4e9a5c", olive: "#8a9a4b", sky: "#7fb6e6", smoke: "#3a3550",
    dark: "#2a2140", white: "#ffffff", water: "#3d7fb8", red: "#d65a5a",
  };

  // storybook style: a soft warm outline and two-tone shading on every main shape
  const OUT = "#2b1a10";
  // darken (f < 1) or lighten (f > 1) a #rrggbb colour
  function shade(hex, f) {
    if (!/^#[0-9a-f]{6}$/i.test(hex)) return hex;
    const n = parseInt(hex.slice(1), 16);
    const ch = (v) => Math.max(0, Math.min(255, Math.round(f < 1 ? v * f : v + (255 - v) * (f - 1))));
    return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => ch(v).toString(16).padStart(2, "0")).join("");
  }

  function el(tag, attrs = {}, parent) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  const g = (parent, attrs) => el("g", attrs, parent);

  // Positions a primitive. GSAP reads an element's own transform as its x/y/scale,
  // so the returned group has NO transform: tweening x/y/scale/rotation on it is
  // relative to where it was placed. Shapes are drawn into `.inner`.
  function place(p, x = 0, y = 0, s = 1, rot = 0) {
    const outer = g(p, { transform: `translate(${x},${y})${rot ? ` rotate(${rot})` : ""}` });
    const mid = g(outer);
    mid.inner = s === 1 ? mid : g(mid, { transform: `scale(${s})` });
    mid.sc = s;
    return mid;
  }

  // One shared <defs> for every SVG on the page.
  function ensureDefs() {
    if (document.getElementById("qs-defs")) return;
    const s = el("svg", { id: "qs-defs", width: 0, height: 0, style: "position:absolute" });
    s.innerHTML = `
      <defs>
        <radialGradient id="glowGold"><stop offset="0" stop-color="#fff6d6" stop-opacity="1"/><stop offset=".35" stop-color="#e8c26e" stop-opacity=".55"/><stop offset="1" stop-color="#e8c26e" stop-opacity="0"/></radialGradient>
        <radialGradient id="glowWhite"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <radialGradient id="glowTeal"><stop offset="0" stop-color="#bff5ec" stop-opacity=".9"/><stop offset="1" stop-color="#5fc6b8" stop-opacity="0"/></radialGradient>
        <radialGradient id="glowRed"><stop offset="0" stop-color="#ffb3a6" stop-opacity=".9"/><stop offset="1" stop-color="#d65a5a" stop-opacity="0"/></radialGradient>
        <radialGradient id="glowDark"><stop offset="0" stop-color="#05040c" stop-opacity=".95"/><stop offset="1" stop-color="#05040c" stop-opacity="0"/></radialGradient>
        <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060a1c"/><stop offset="1" stop-color="#1b2660"/></linearGradient>
        <linearGradient id="skyDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2660"/><stop offset=".6" stop-color="#b8647a"/><stop offset="1" stop-color="#f3b46a"/></linearGradient>
        <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f86c9"/><stop offset="1" stop-color="#bfe3f5"/></linearGradient>
        <linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22265e"/><stop offset=".55" stop-color="#8d4f7a"/><stop offset="1" stop-color="#f08a5d"/></linearGradient>
        <linearGradient id="skyDesert" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c27b"/><stop offset="1" stop-color="#fbe6b8"/></linearGradient>
        <linearGradient id="skyStorm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1d2e"/><stop offset="1" stop-color="#3b415e"/></linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3f6b"/><stop offset="1" stop-color="#03060f"/></linearGradient>
        <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b27c"/><stop offset="1" stop-color="#9c6d3c"/></linearGradient>
        <linearGradient id="sandNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3358"/><stop offset="1" stop-color="#1a1633"/></linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#bfe3f5" stop-opacity=".15"/></linearGradient>
        <linearGradient id="goldBar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dfa4"/><stop offset="1" stop-color="#b98a3a"/></linearGradient>
        <radialGradient id="lanternGlass" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#fffbe6"/><stop offset=".55" stop-color="#ffe39a"/><stop offset="1" stop-color="#e3a64c"/></radialGradient>
        <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8e2a6"/><stop offset=".5" stop-color="#d3a24a"/><stop offset="1" stop-color="#8a6326"/></linearGradient>
        <linearGradient id="cloudSoft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6d3ec"/></linearGradient>
        <linearGradient id="trunk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f6035"/><stop offset="1" stop-color="#5a3b22"/></linearGradient>
        <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#eadfc4"/></linearGradient>
        <filter id="blur4"><feGaussianBlur stdDeviation="4"/></filter>
        <filter id="blur10"><feGaussianBlur stdDeviation="10"/></filter>
      </defs>`;
    document.body.prepend(s);
  }

  // children of a container, resolved to the animatable (transform-free) group of placed primitives
  const kids = (container) => [...container.children].map((c) => (c.firstChild && c.firstChild.inner ? c.firstChild : c));

  // rendered width of an SVG text node (falls back to an estimate when not laid out yet)
  function fitWidth(t) {
    try { const w = t.getComputedTextLength(); if (w > 0) return w; } catch (e) {}
    return t.textContent.length * (parseFloat(t.getAttribute("font-size")) || 16) * 0.55;
  }

  // Re-measure caption pills and speech bubbles once web fonts have loaded
  // (measuring before the Arabic font arrives gives widths that are too small).
  function refit(root) {
    root.querySelectorAll("rect[data-fit]").forEach((r) => {
      const t = r.parentNode.querySelector("text");
      if (!t) return;
      if (r.dataset.fit === "cap") {
        t.setAttribute("font-size", 17);
        let tw = fitWidth(t);
        if (tw > 548) { t.setAttribute("font-size", (17 * 548) / tw); tw = 548; }
        const bw = Math.max(120, tw + 36);
        r.setAttribute("x", 300 - bw / 2); r.setAttribute("width", bw);
      } else if (r.dataset.fit === "pill") {
        const base = +r.dataset.size, max = +r.dataset.max;
        t.setAttribute("font-size", base);
        let tw = fitWidth(t);
        if (tw > max - 28) { t.setAttribute("font-size", (base * (max - 28)) / tw); tw = max - 28; }
        const bw = Math.max(+r.dataset.min, tw + 28);
        r.setAttribute("x", -bw / 2); r.setAttribute("width", bw);
      } else {
        const need = Math.max(+r.dataset.min, fitWidth(t) + 28);
        r.setAttribute("x", -need / 2); r.setAttribute("width", need);
      }
    });
  }

  function svg(container, vb = "0 0 600 300") {
    ensureDefs();
    const s = el("svg", { viewBox: vb, preserveAspectRatio: "xMidYMid slice", role: "img" });
    container.appendChild(s);
    return s;
  }

  const sky = (p, kind = "Night") => el("rect", { x: -20, y: -20, width: 640, height: 340, fill: `url(#sky${kind})` }, p);
  const glow = (p, x, y, r, kind = "Gold", o = 1) => el("circle", { cx: x, cy: y, r, fill: `url(#glow${kind})`, opacity: o }, p);

  function stars(p, n = 30, h = 180, seed = 1, size = 1) {
    const grp = g(p), G = grp;
    let s = seed * 9301;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < n; i++) el("circle", { cx: rnd() * 600, cy: rnd() * h, r: (0.6 + rnd() * 1.4) * size, fill: C.goldSoft, opacity: 0.4 + rnd() * 0.6, class: "tw" }, G);
    return grp;
  }

  function moon(p, x, y, r = 22) {
    const grp = place(p, x, y), G = grp.inner;
    glow(G, 0, 0, r * 3, "White", 0.25);
    el("path", { d: `M0 ${-r} A ${r} ${r} 0 0 0 0 ${r} A ${r * 0.55} ${r} 0 0 1 0 ${-r} Z`, fill: C.goldSoft }, G);
    return grp;
  }

  function sun(p, x, y, r = 26, color = "#ffd36b") {
    const grp = place(p, x, y), G = grp.inner;
    glow(G, 0, 0, r * 3.2, "Gold", 0.8);
    const rays = g(G, { class: "rays" }); // kept empty: the sun is a soft disc, no ring of rays
    el("circle", { r: r * 1.25, fill: color, opacity: 0.25 }, G);
    el("circle", { r, fill: color }, G);
    grp.rays = rays;
    return grp;
  }

  // a puffy cloud: outline pass, fill pass, a soft shadow along the bottom and a highlight.
  // grp.puffs can wobble or swell; any fill colour gets its own shading.
  function cloud(p, x, y, s = 1, fill = "#cfd6ee", o = 1) {
    const grp = place(p, x, y, s), G = grp.inner;
    grp.setAttribute("opacity", o);
    const P = [[-40, 2, 20], [-16, -12, 26], [14, -18, 28], [42, -2, 21], [56, 10, 14], [-54, 12, 12]];
    const base = { x: -58, y: 2, width: 122, height: 20, rx: 10 };
    const outline = g(G, { fill: OUT, opacity: 0.55 });
    P.forEach(([cx, cy, r]) => el("circle", { cx, cy, r: r + 2 }, outline));
    el("rect", { ...base, x: base.x - 2, y: base.y - 2, width: base.width + 4, height: base.height + 4 }, outline);
    const top = fill === "#cfd6ee" ? "url(#cloudSoft)" : fill;
    const puffs = g(G, { fill: top });
    P.forEach(([cx, cy, r]) => el("circle", { cx, cy, r }, puffs));
    el("rect", base, puffs);
    el("path", { d: "M-58 14 Q0 26 64 14 V22 H-58 Z", fill: shade(fill === "#cfd6ee" ? "#d6d3ec" : fill, 0.82), opacity: 0.9 }, G);
    el("ellipse", { cx: 6, cy: -26, rx: 14, ry: 6, fill: "#fff", opacity: 0.35 }, G);
    grp.puffs = puffs;
    return grp;
  }

  function hills(p, y = 240, fill = "#141c44", amp = 20) {
    return el("path", { d: `M-20 ${y} Q 100 ${y - amp} 200 ${y} T 400 ${y} T 620 ${y} V 320 H -20 Z`, fill, stroke: "rgba(255,226,170,.16)", "stroke-width": 2 }, p);
  }
  function dunes(p, y = 230, fill = "url(#sand)") {
    return el("path", { d: `M-20 ${y} C 80 ${y - 40}, 160 ${y - 30}, 260 ${y} S 460 ${y - 50}, 620 ${y - 10} V 320 H -20 Z`, fill, stroke: "rgba(255,226,170,.18)", "stroke-width": 2 }, p);
  }

  function house(p, x, y, s = 1, opts = {}) {
    const grp = place(p, x, y, s), G = grp.inner;
    const wall = opts.wall || "#c9a06a";
    el("rect", { x: -40, y: -60, width: 80, height: 60, fill: wall, rx: 3, stroke: OUT, "stroke-width": 1.6 }, G);
    el("rect", { x: 12, y: -59, width: 27, height: 58, fill: shade(wall, 0.8), opacity: 0.55 }, G);
    el("rect", { x: -44, y: -66, width: 88, height: 8, fill: "#a77d4a", rx: 3, stroke: OUT, "stroke-width": 1.4 }, G);
    if (opts.dome) el("path", { d: "M-20 -66 Q0 -100 20 -66 Z", fill: "#a77d4a", stroke: OUT, "stroke-width": 1.4 }, G);
    const win = el("rect", { x: 14, y: -48, width: 14, height: 14, rx: 7, fill: "#3a2a1a", stroke: OUT, "stroke-width": 1.2 }, G);
    const winGlow = el("rect", { x: 14, y: -48, width: 14, height: 14, rx: 7, fill: C.goldSoft, opacity: 0 }, G);
    const doorBack = el("path", { d: "M-22 0 V-32 Q-12 -44 -2 -32 V0 Z", fill: "#fff1c4" }, G);
    const doorLeaf = el("path", { d: "M-22 0 V-32 Q-12 -44 -2 -32 V0 Z", fill: "#5a3b22", stroke: OUT, "stroke-width": 1.5 }, G);
    grp.win = winGlow; grp.door = doorLeaf; grp.doorBack = doorBack; grp.window = win;
    return grp;
  }

  function archDoor(p, x, y, w = 90, h = 150) {
    const grp = place(p, x, y), G = grp.inner;
    el("path", { d: `M${-w / 2 - 14} 0 V${-h + w / 2} A ${w / 2 + 14} ${w / 2 + 14} 0 0 1 ${w / 2 + 14} ${-h + w / 2} V0 Z`, fill: "#8a6a44" }, G);
    const back = el("path", { d: `M${-w / 2} 0 V${-h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${w / 2} ${-h + w / 2} V0 Z`, fill: "#fff1c4" }, G);
    const leafL = el("path", { d: `M${-w / 2} 0 V${-h + w / 2} A ${w / 2} ${w / 2} 0 0 1 0 ${-h} V0 Z`, fill: "#5a3b22", stroke: "#e8c26e", "stroke-width": 1.5 }, G);
    const leafR = el("path", { d: `M0 0 V${-h} A ${w / 2} ${w / 2} 0 0 1 ${w / 2} ${-h + w / 2} V0 Z`, fill: "#5a3b22", stroke: "#e8c26e", "stroke-width": 1.5 }, G);
    el("circle", { cx: -8, cy: -h / 2.4, r: 3, fill: C.gold }, G);
    el("circle", { cx: 8, cy: -h / 2.4, r: 3, fill: C.gold }, G);
    grp.leafL = leafL; grp.leafR = leafR; grp.back = back; grp.w = w; grp.h = h;
    return grp;
  }

  function lamp(p, x, y, s = 1) {
    const grp = place(p, x, y, s), G = grp.inner;
    const halo = glow(G, 0, -26, 60, "Gold", 0.9);
    el("path", { d: "M-34 0 Q-30 -16 0 -16 Q30 -16 38 -10 L52 -14 Q46 -2 30 2 Q0 10 -34 0 Z", fill: "url(#goldBar)" }, G);
    el("ellipse", { cx: 0, cy: 6, rx: 16, ry: 4, fill: "#8a6326" }, G);
    const flame = el("path", { d: "M46 -14 Q40 -26 48 -42 Q56 -26 50 -14 Z", fill: "#ffe9a8" }, G);
    grp.flame = flame; grp.halo = halo;
    return grp;
  }

  // A hanging lantern: the main "character" of the scenes. Rig: body (sways, hops), glass,
  // flame (flickers), halo (glow). It has no face: it acts only through body language.
  function lantern(p, x, y, s = 1) {
    const grp = place(p, x, y, s), G = grp.inner;
    const halo = glow(G, 0, 0, 50, "Gold", 0.8);
    const body = g(G);
    el("circle", { cx: 0, cy: -47, r: 3, fill: "none", stroke: C.gold, "stroke-width": 1.6 }, body);
    el("line", { x1: 0, y1: -44, x2: 0, y2: -30, stroke: C.gold, "stroke-width": 2 }, body);
    el("path", { d: "M-12 -30 H12 L17 -21 H-17 Z", fill: "url(#brass)", stroke: OUT, "stroke-width": 1.4, "stroke-linejoin": "round" }, body);
    const glass = el("rect", { x: -14, y: -22, width: 28, height: 36, rx: 7, fill: "url(#lanternGlass)", stroke: OUT, "stroke-width": 1.6 }, body);
    el("path", { d: "M-5 -21 V13 M5 -21 V13", stroke: "#c9973f", "stroke-width": 1.2, opacity: 0.55 }, body);
    const flame = el("path", { d: "M0 9 Q-6 1 0 -11 Q6 1 0 9 Z", fill: "#fffdf2" }, body);
    el("path", { d: "M-9 -14 Q-11 -4 -9 6", stroke: "#fff", "stroke-width": 2.4, "stroke-linecap": "round", fill: "none", opacity: 0.55 }, body);
    el("path", { d: "M-16 14 H16 L10 22 H-10 Z", fill: "url(#brass)", stroke: OUT, "stroke-width": 1.4, "stroke-linejoin": "round" }, body);
    grp.halo = halo; grp.body = body; grp.flame = flame; grp.glass = glass;
    return grp;
  }

  // A faceless figure of a man or a woman standing with feet at (x, y), about 90 units tall.
  // No eyes, mouth or any feature: it acts only through body language, like the lanterns.
  // Rig: body (everything but the shadow), head (bows), armL / armR (pivot at the shoulder), robe.
  function person(p, x, y, s = 1, o = {}) {
    const woman = o.kind === "woman";
    const robeC = o.color || (woman ? "#6f5a93" : "#d9ccae");
    const skin = o.skin || "#d6a37a";
    const grp = place(p, x, y, s), G = grp.inner;
    el("ellipse", { cx: 0, cy: 1, rx: woman ? 27 : 24, ry: 4, fill: "#000", opacity: 0.28 }, G);
    const body = g(G);
    [-8, 8].forEach((fx) => el("ellipse", { cx: fx, cy: -1.5, rx: 6.5, ry: 3.4, fill: "#3a2a1e", stroke: OUT, "stroke-width": 1 }, body));
    const robeD = woman
      ? "M-12 -60 Q-20 -58 -22 -42 L-29 -3 Q0 2 29 -3 L22 -42 Q20 -58 12 -60 Q0 -63 -12 -60 Z"
      : "M-12 -61 Q-21 -59 -23 -44 L-24 -3 Q0 1 24 -3 L23 -44 Q21 -59 12 -61 Q0 -64 -12 -61 Z";
    const robe = el("path", { d: robeD, fill: robeC }, body);
    el("path", { d: woman ? "M9 -60 Q20 -57 22 -42 L29 -3 Q20 -1 13 -1 Q16 -30 9 -60 Z" : "M9 -61 Q21 -59 23 -44 L24 -3 Q18 -2 12 -2 Q15 -30 9 -61 Z", fill: shade(robeC, 0.8) }, body);
    el("path", { d: woman ? "M-17 -50 Q-22 -26 -24 -6" : "M-16 -52 Q-19 -28 -19 -6", stroke: "#fff", "stroke-width": 2.2, "stroke-linecap": "round", fill: "none", opacity: 0.22 }, body);
    el("path", { d: robeD, fill: "none", stroke: OUT, "stroke-width": 1.6, "stroke-linejoin": "round" }, body);
    if (!woman) el("path", { d: "M0 -60 V-38", stroke: shade(robeC, 0.65), "stroke-width": 1.2 }, body);
    const arm = (side) => {
      const a = g(body);
      el("path", { d: `M${side * 10} -58 Q${side * 22} -59 ${side * 22} -47 L${side * 21} -28 Q${side * 20} -22 ${side * 14} -24 L${side * 12} -46 Z`, fill: shade(robeC, side > 0 ? 0.85 : 0.95), stroke: OUT, "stroke-width": 1.4, "stroke-linejoin": "round" }, a);
      el("circle", { cx: side * 17.5, cy: -23, r: 3.8, fill: skin, stroke: OUT, "stroke-width": 1 }, a);
      return a;
    };
    const armL = arm(-1), armR = arm(1);
    const head = g(body);
    if (woman) {
      // khimar over the head and shoulders, around a plain oval
      const scarf = o.scarf || shade(robeC, 1.35);
      el("path", { d: "M0 -91 Q-16 -91 -17 -73 Q-17 -61 -23 -53 Q0 -45 23 -53 Q17 -61 17 -73 Q16 -91 0 -91 Z", fill: scarf, stroke: OUT, "stroke-width": 1.5, "stroke-linejoin": "round" }, head);
      el("ellipse", { cx: 0, cy: -73, rx: 8.5, ry: 10.5, fill: skin, stroke: OUT, "stroke-width": 1 }, head);
      el("path", { d: "M-12 -84 Q-6 -90 2 -89", stroke: "#fff", "stroke-width": 2, "stroke-linecap": "round", fill: "none", opacity: 0.3 }, head);
    } else {
      el("rect", { x: -4.5, y: -66, width: 9, height: 7, fill: shade(skin, 0.85) }, head);
      el("circle", { cx: 0, cy: -75, r: 11.5, fill: skin, stroke: OUT, "stroke-width": 1.6 }, head);
      el("path", { d: "M-11 -78 Q0 -93 11 -78 Q0 -81 -11 -78 Z", fill: o.cap || "#f4ecd8", stroke: OUT, "stroke-width": 1.2, "stroke-linejoin": "round" }, head);
      el("path", { d: "M-7 -69 Q-9 -74 -7 -79", stroke: "#fff", "stroke-width": 2, "stroke-linecap": "round", fill: "none", opacity: 0.3 }, head);
    }
    grp.kind = "person"; grp.body = body; grp.head = head; grp.armL = armL; grp.armR = armR; grp.robe = robe;
    return grp;
  }

  function balance(p, x, y, s = 1) {
    const grp = place(p, x, y, s), G = grp.inner;
    el("rect", { x: -4, y: -100, width: 8, height: 100, fill: "url(#goldBar)", stroke: OUT, "stroke-width": 1.2 }, G);
    el("path", { d: "M-34 0 H34 L24 -10 H-24 Z", fill: C.gold, stroke: OUT, "stroke-width": 1.2 }, G);
    el("circle", { cx: 0, cy: -104, r: 6, fill: C.goldSoft }, G);
    const beam = g(G, { transform: "translate(0,-96)" });
    el("rect", { x: -90, y: -3, width: 180, height: 6, rx: 3, fill: C.gold }, beam);
    const mkPan = (px) => {
      const pan = g(beam, { transform: `translate(${px},0)` });
      el("path", { d: "M0 0 L-26 50 M0 0 L26 50", stroke: C.goldSoft, "stroke-width": 1.5 }, pan);
      el("path", { d: "M-32 50 Q0 72 32 50 Z", fill: "url(#brass)", stroke: OUT, "stroke-width": 1.3 }, pan);
      return pan;
    };
    grp.beam = beam; grp.left = mkPan(-86); grp.right = mkPan(86);
    return grp;
  }

  function heart(p, x, y, s = 1, fill = C.rose) {
    const grp = place(p, x, y, s), G = grp.inner;
    const shape = el("path", { d: "M0 18 C -30 -2, -24 -30, 0 -16 C 24 -30, 30 -2, 0 18 Z", fill, stroke: OUT, "stroke-width": 1.6, "stroke-linejoin": "round" }, G);
    el("path", { d: "M-14 -12 Q-18 -4 -12 4", stroke: "#fff", "stroke-width": 3, "stroke-linecap": "round", fill: "none", opacity: 0.5 }, G);
    grp.shape = shape;
    return grp;
  }

  function text(p, x, y, str, size = 18, fill = C.cream, attrs = {}) {
    const t = el("text", { x, y, "font-size": size, fill, "text-anchor": "middle", "font-family": "Cairo, Inter, sans-serif", "font-weight": 700, ...attrs }, p);
    t.textContent = str;
    return t;
  }
  // bilingual word: {ar, en} — redrawn on language change because animations rebuild.
  const word = (p, x, y, w, size = 18, fill = C.cream, attrs) =>
    text(p, x, y, typeof w === "string" ? w : window.I18N && I18N.lang === "en" ? w.en : w.ar, size, fill, attrs);
  const quran = (p, x, y, str, size = 24, fill = C.goldSoft) =>
    text(p, x, y, str, size, fill, { "font-family": "Amiri Quran, Amiri, serif", "font-weight": 400 });

  function bubble(p, x, y, w, label, opts = {}) {
    const grp = place(p, x, y), G = grp.inner;
    const h = opts.h || 36;
    const r = el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill: opts.fill || "#2c2a48", stroke: opts.stroke || "#6b648f", "stroke-width": 1.5, "data-fit": "bubble", "data-min": w }, G);
    el("path", { d: `M-6 ${h / 2 - 1} L-14 ${h / 2 + 12} L6 ${h / 2 - 1} Z`, fill: opts.fill || "#2c2a48" }, G);
    if (label) {
      const t = word(G, 0, 6, label, opts.size || 15, opts.color || C.cream);
      const need = fitWidth(t) + 28;
      if (need > w) { r.setAttribute("x", -need / 2); r.setAttribute("width", need); }
    }
    return grp;
  }

  function tree(p, x, y, s = 1, kind = "olive") {
    const grp = place(p, x, y, s), G = grp.inner;
    el("path", { d: "M-6 0 Q-4 -40 -10 -70 L4 -70 Q4 -40 8 0 Z", fill: "url(#trunk)", stroke: OUT, "stroke-width": 1.4 }, G);
    const crown = g(G, { class: "crown" });
    const col = kind === "olive" ? C.olive : kind === "dead" ? "#5b4a3a" : C.leaf;
    const P = [[-26, -80, 28], [24, -84, 26], [0, -104, 32], [-8, -72, 22], [14, -70, 22]];
    const outline = g(crown, { fill: OUT, opacity: 0.5 });
    P.forEach(([cx, cy, r]) => el("circle", { cx, cy, r: r + 2 }, outline));
    P.forEach(([cx, cy, r]) => el("circle", { cx, cy, r, fill: col }, crown));
    [[-10, -114, 14], [-32, -88, 11], [14, -96, 12]].forEach(([cx, cy, r]) => el("circle", { cx, cy, r, fill: shade(col, 1.25), opacity: 0.7 }, crown));
    if (kind === "olive") {
      const fruits = g(crown, { class: "fruits" });
      [[-20, -86], [10, -96], [26, -78], [-4, -112], [-30, -72], [16, -66]].forEach(([cx, cy]) =>
        el("ellipse", { cx, cy, rx: 4, ry: 5.5, fill: "#2f3b1a" }, fruits));
      grp.fruits = fruits;
    }
    grp.crown = crown;
    return grp;
  }

  function palm(p, x, y, s = 1) {
    const grp = place(p, x, y, s), G = grp.inner;
    el("path", { d: "M-4 0 Q-10 -50 4 -100 L10 -100 Q2 -50 6 0 Z", fill: "#5a4026" }, G);
    const fronds = g(G, { transform: "translate(7,-100)" });
    [-160, -120, -70, -30, 10].forEach((a) =>
      el("path", { d: "M0 0 Q30 -14 60 6 Q30 -4 0 0 Z", fill: "#3f7a4a", transform: `rotate(${a})` }, fronds));
    grp.fronds = fronds;
    return grp;
  }

  function bird(p, x, y, s = 1, fill = C.cream) {
    const grp = place(p, x, y, s), G = grp.inner;
    const inner = g(G);
    const wings = el("path", { d: "M-22 -4 Q-10 -16 0 0 Q10 -16 22 -4 Q10 -8 0 4 Q-10 -8 -22 -4 Z", fill }, inner);
    grp.inner = inner; grp.wings = wings;
    return grp;
  }

  function camel(p, x, y, s = 1, fill = "#2a2140") {
    const grp = place(p, x, y, s), G = grp.inner;
    el("path", {
      d: "M-40 -30 Q-36 -56 -16 -50 Q-6 -70 8 -50 Q20 -46 26 -40 L34 -64 Q38 -72 46 -70 L50 -66 L44 -62 L36 -34 Q30 -26 26 -26 L24 0 H19 L18 -24 H-24 L-26 0 H-31 L-32 -24 Q-42 -24 -40 -30 Z",
      fill,
    }, G);
    return grp;
  }

  function mosque(p, x, y, s = 1, fill = "#1b1636") {
    const grp = place(p, x, y, s), G = grp.inner;
    el("rect", { x: -70, y: -50, width: 140, height: 50, fill }, G);
    el("path", { d: "M-40 -50 Q-40 -100 0 -110 Q40 -100 40 -50 Z", fill }, G);
    el("line", { x1: 0, y1: -110, x2: 0, y2: -126, stroke: fill, "stroke-width": 3 }, G);
    el("path", { d: "M-4 -130 A 5 5 0 1 0 4 -126 A 4 4 0 1 1 -4 -130 Z", fill: C.gold }, G);
    el("rect", { x: 80, y: -130, width: 16, height: 130, fill }, G);
    el("path", { d: "M78 -130 L88 -150 L98 -130 Z", fill }, G);
    const windows = g(G);
    [-48, -24, 24, 48].forEach((wx) => el("path", { d: `M${wx - 6} -10 V-30 Q${wx} -38 ${wx + 6} -30 V-10 Z`, fill: C.goldSoft, opacity: 0.25 }, windows));
    grp.windows = windows;
    return grp;
  }

  function book(p, x, y, s = 1) {
    const grp = place(p, x, y, s), G = grp.inner;
    el("path", { d: "M0 4 Q-42 -10 -86 -2 V-62 Q-42 -70 0 -56 Q42 -70 86 -62 V-2 Q42 -10 0 4 Z", fill: "#7a4a26", stroke: OUT, "stroke-width": 1.6 }, G);
    el("path", { d: "M0 0 Q-40 -14 -80 -6 V-66 Q-40 -74 0 -60 Z", fill: "url(#paper)", stroke: OUT, "stroke-width": 1.4 }, G);
    el("path", { d: "M0 0 Q40 -14 80 -6 V-66 Q40 -74 0 -60 Z", fill: "url(#paper)", stroke: OUT, "stroke-width": 1.4 }, G);
    const lines = g(G);
    for (let i = 0; i < 4; i++) {
      el("line", { x1: -68, y1: -52 + i * 11, x2: -12, y2: -48 + i * 11, stroke: "#b98a3a", "stroke-width": 2, "stroke-linecap": "round" }, lines);
      el("line", { x1: 12, y1: -48 + i * 11, x2: 68, y2: -52 + i * 11, stroke: "#b98a3a", "stroke-width": 2, "stroke-linecap": "round" }, lines);
    }
    grp.lines = lines;
    return grp;
  }

  function pearl(p, x, y, r = 10) {
    const grp = place(p, x, y), G = grp.inner;
    glow(G, 0, 0, r * 3, "White", 0.5);
    el("circle", { r, fill: "#fdfaf0" }, G);
    el("circle", { cx: -r * 0.35, cy: -r * 0.35, r: r * 0.3, fill: "#fff", opacity: 0.9 }, G);
    return grp;
  }

  function necklace(p, x, y, s = 1) {
    const grp = place(p, x, y, s), G = grp.inner;
    el("path", { d: "M-50 -10 Q0 50 50 -10", fill: "none", stroke: C.gold, "stroke-width": 1.5 }, G);
    for (let i = 0; i <= 10; i++) {
      const t = i / 10, px = -50 + 100 * t, py = -10 + 4 * 30 * t * (1 - t) * 1.0;
      el("circle", { cx: px, cy: py, r: i === 5 ? 6 : 3.5, fill: i % 2 ? "#e9d8ff" : "#f6dfa4" }, G);
    }
    return grp;
  }

  function drop(p, x, y, s = 1, fill = "#9fd3ff") {
    const grp = place(p, x, y, s);
    el("path", { d: "M0 -10 Q7 0 0 6 Q-7 0 0 -10 Z", fill }, grp.inner);
    return grp;
  }

  function footprint(p, x, y, s = 1, rot = 0, fill = C.cream) {
    const grp = place(p, x, y, s, rot), G = grp.inner;
    el("ellipse", { cx: 0, cy: 0, rx: 5, ry: 9, fill }, G);
    el("circle", { cx: 0, cy: -13, r: 3.2, fill }, G);
    return grp;
  }

  function handprint(p, x, y, s = 1, fill = C.cream) {
    const grp = place(p, x, y, s), G = grp.inner;
    el("path", { d: "M-14 10 Q-16 -6 -12 -14 L-12 -30 Q-8 -34 -5 -30 L-5 -16 L-4 -38 Q0 -42 3 -38 L3 -16 L5 -34 Q9 -38 12 -34 L11 -12 L14 -24 Q18 -27 20 -22 L16 6 Q12 18 0 20 Q-12 18 -14 10 Z", fill }, G);
    return grp;
  }

  function eye(p, x, y, s = 1) {
    const grp = place(p, x, y, s), G = grp.inner;
    el("path", { d: "M-40 0 Q0 -30 40 0 Q0 30 -40 0 Z", fill: "#f4ecd8" }, G);
    el("circle", { r: 12, fill: "#3a2a1a" }, G);
    el("circle", { cx: -4, cy: -4, r: 3, fill: "#fff" }, G);
    const lid = el("path", { d: "M-42 0 Q0 -32 42 0 Q0 -32 -42 0 Z", fill: "#1b2660", stroke: C.gold, "stroke-width": 2 }, G);
    grp.lid = lid;
    return grp;
  }

  function flower(p, x, y, s = 1, fill = "#f2a7c3") {
    const grp = place(p, x, y, s), G = grp.inner;
    el("path", { d: "M0 0 Q2 20 0 40", stroke: C.leaf, "stroke-width": 3, fill: "none" }, G);
    const head = g(G);
    for (let i = 0; i < 6; i++) el("ellipse", { cx: 0, cy: -9, rx: 5, ry: 9, fill, transform: `rotate(${i * 60})` }, head);
    el("circle", { r: 5, fill: C.gold }, head);
    grp.head = head;
    return grp;
  }

  function coin(p, x, y, r = 9) {
    const grp = place(p, x, y), G = grp.inner;
    el("circle", { r, fill: "url(#goldBar)", stroke: "#8a6326", "stroke-width": 1.5 }, G);
    el("circle", { r: r * 0.55, fill: "none", stroke: "#8a6326", "stroke-width": 1 }, G);
    return grp;
  }

  function hourglass(p, x, y, s = 1) {
    const grp = place(p, x, y, s), G = grp.inner;
    el("rect", { x: -26, y: -46, width: 52, height: 6, rx: 3, fill: C.gold }, G);
    el("rect", { x: -26, y: 40, width: 52, height: 6, rx: 3, fill: C.gold }, G);
    el("path", { d: "M-20 -40 Q-20 -6 -3 0 Q-20 6 -20 40 H20 Q20 6 3 0 Q20 -6 20 -40 Z", fill: "url(#glass)", stroke: C.goldSoft, "stroke-width": 1.5 }, G);
    const top = el("path", { d: "M-16 -30 H16 Q14 -8 0 -2 Q-14 -8 -16 -30 Z", fill: C.sand }, G);
    const bot = el("path", { d: "M-16 38 H16 Q12 24 0 22 Q-12 24 -16 38 Z", fill: C.sand }, G);
    grp.top = top; grp.bot = bot;
    return grp;
  }

  function scroll(p, x, y, s = 1) {
    const grp = place(p, x, y, s), G = grp.inner;
    el("rect", { x: -30, y: -20, width: 60, height: 40, fill: "url(#paper)", rx: 2, stroke: OUT, "stroke-width": 1.3 }, G);
    el("rect", { x: -34, y: -24, width: 8, height: 48, rx: 4, fill: C.sand2, stroke: OUT, "stroke-width": 1.3 }, G);
    el("rect", { x: 26, y: -24, width: 8, height: 48, rx: 4, fill: C.sand2, stroke: OUT, "stroke-width": 1.3 }, G);
    for (let i = 0; i < 3; i++) el("line", { x1: -20, y1: -9 + i * 9, x2: 20, y2: -9 + i * 9, stroke: "#b98a3a", "stroke-width": 2, "stroke-linecap": "round" }, G);
    return grp;
  }

  function arrow(p, x, y, rot = 0, fill = "#8f7bb8") {
    const grp = place(p, x, y, 1, rot), G = grp.inner;
    el("path", { d: "M-40 -2 H18 V-8 L32 0 L18 8 V2 H-40 Z", fill }, G);
    return grp;
  }

  function waveLine(p, y, amp, len, fill) {
    // a wide wave band (1200 wide) that can be slid horizontally for motion
    let d = `M -600 ${y}`;
    for (let x = -600; x < 1200; x += 80) d += ` q 20 ${-amp} 40 0 t 40 0`;
    d += ` V 340 H -600 Z`;
    return el("path", { d, fill }, p);
  }

  function shield(p, x, y, s = 1) {
    const grp = place(p, x, y, s), G = grp.inner;
    el("path", { d: "M0 -40 L32 -28 Q32 18 0 40 Q-32 18 -32 -28 Z", fill: "rgba(95,198,184,.3)", stroke: C.teal, "stroke-width": 3, "stroke-linejoin": "round" }, G);
    el("path", { d: "M-20 -22 Q-20 6 -6 24", stroke: "#dffaf5", "stroke-width": 3, "stroke-linecap": "round", fill: "none", opacity: 0.5 }, G);
    return grp;
  }

  function chainLink(p, x, y, rot = 0) {
    const grp = place(p, x, y, 1, rot);
    el("rect", { x: -12, y: -7, width: 24, height: 14, rx: 7, fill: "none", stroke: "#9aa3c4", "stroke-width": 4 }, grp.inner);
    return grp;
  }

  function smoke(p, x, y, s = 1, fill = C.smoke) {
    const grp = place(p, x, y, s), G = grp.inner;
    [[-20, 0, 22], [8, -8, 26], [30, 4, 18], [0, 14, 20]].forEach(([cx, cy, r]) => el("circle", { cx, cy, r, fill, opacity: 0.85 }, G));
    return grp;
  }

  // stroke-draw helper: animates a path as if being drawn
  function drawIn(tl, path, dur = 1, pos) {
    let len = 300;
    try { if (path.getTotalLength) len = path.getTotalLength() || 300; } catch (e) { /* not rendered yet */ }
    gsap.set(path, { strokeDasharray: `${len} ${len}`, strokeDashoffset: len });
    tl.to(path, { strokeDashoffset: 0, duration: dur, ease: "power1.inOut" }, pos);
    return tl;
  }

  const twinkle = (scope) => {
    const nodes = scope.querySelectorAll(".tw");
    return nodes.length ? gsap.to(nodes, { opacity: 0.2, duration: 1.2, repeat: -1, yoyo: true, stagger: { each: 0.1, from: "random" }, ease: "sine.inOut" }) : null;
  };

  window.D = {
    C, OUT, shade, el, g, svg, sky, glow, stars, moon, sun, cloud, hills, dunes, house, archDoor, lamp, lantern, person,
    balance, heart, text, word, quran, bubble, tree, palm, bird, camel, mosque, book, pearl, necklace, drop,
    footprint, handprint, eye, flower, coin, hourglass, scroll, arrow, waveLine, shield, chainLink, smoke,
    drawIn, twinkle, place, fitWidth, kids, refit,
  };
})();
