/**
 * Hero "Evolution" scene — Canvas 2D, no dependencies.
 *
 * Five stages laid out along the flow axis (left→right on wide screens,
 * top→bottom on tall ones): a rules-based routing function, data streams, a
 * model graph, a small set of agents and the applications they power. Signals
 * travel the whole path, so the picture reads as one system evolving rather
 * than five separate icons.
 *
 * Intro timeline (seconds): code types in → data leaves the code → the model
 * graph wires itself up → agents come online → applications go live.
 */

type Pt = { x: number; y: number };
type Rect = { x: number; y: number; w: number; h: number };
type Tok = [text: string, kind: "k" | "f" | "s" | "p" | "c" | "n"];

export const STAGES = ["Code", "Data", "Models", "Agents", "Applications"] as const;
const WINDOWS: [number, number][] = [
  [0.2, 1.8], // code
  [1.5, 3.1], // data
  [2.7, 4.5], // models
  [4.1, 5.6], // agents
  [5.2, 6.9], // apps
];
export const INTRO_END = 7.2;

const CODE: Tok[][] = [
  [["// v1: hand-written routing rules", "c"]],
  [["function ", "k"], ["routeTicket", "f"], ["(t) {", "p"]],
  [["  if ", "k"], ["(t.priority === ", "p"], ['"high"', "s"], [")", "p"]],
  [["    return ", "k"], ["queue", "f"], ["(", "p"], ['"tier-2"', "s"], [");", "p"]],
  [["  if ", "k"], ["(t.text.", "p"], ["includes", "f"], ["(", "p"], ['"refund"', "s"], ["))", "p"]],
  [["    return ", "k"], ["queue", "f"], ["(", "p"], ['"billing"', "s"], [");", "p"]],
  [["  return ", "k"], ["queue", "f"], ["(", "p"], ['"general"', "s"], [");", "p"]],
  [["}", "p"]],
];
const CODE_CHARS = CODE.reduce((n, l) => n + l.reduce((m, [s]) => m + s.length, 0), 0);
const MAX_LINE = Math.max(...CODE.map((l) => l.reduce((m, [s]) => m + s.length, 0)));

const AGENTS = ["Planner", "Retriever", "Executor"];
const APPS = [
  { title: "Support copilot", kind: "chat" as const },
  { title: "Demand forecast", kind: "chart" as const },
  { title: "Document AI", kind: "doc" as const },
];
const GLYPHS = ["{ }", "0.82", "[768]", "txt", "id", "csv", "→"];

const C = {
  text: "rgba(238,240,250,0.92)",
  mist: "rgba(169,175,201,0.75)",
  faint: "rgba(169,175,201,0.22)",
  line: "rgba(255,255,255,0.08)",
  panel: "rgba(12,17,48,0.85)",
  k: "#b7adff",
  f: "#6fd3ff",
  s: "#ff9a52",
  p: "rgba(238,240,250,0.82)",
  c: "rgba(169,175,201,0.55)",
  n: "#8ea6ff",
  blue: "#8ea6ff",
  violet: "#8b7bff",
  cyan: "#6fd3ff",
  signal: "#f06f15",
};
const SEG_COLOR = [C.cyan, C.cyan, C.blue, C.blue, C.violet, C.signal];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (v: number) => 1 - Math.pow(1 - clamp(v), 3);
const prog = (t: number, i: number) => ease((t - WINDOWS[i][0]) / (WINDOWS[i][1] - WINDOWS[i][0]));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

type Pulse = { path: Pt[]; seg: number[]; born: number; speed: number; glyph?: string };

export type SceneOptions = { mono: string; sans: string; dense: boolean };

export function createScene(canvas: HTMLCanvasElement, opts: SceneOptions) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const g = ctx;

  let W = 0;
  let H = 0;
  let vertical = false;
  let stages: Rect[] = [];
  let codePanel: Rect = { x: 0, y: 0, w: 0, h: 0 };
  let codeFont = 12;
  let codeLineH = 18;
  let codeAnchors: Pt[] = [];
  let layers: Pt[][] = [];
  let agents: Pt[] = [];
  let apps: Rect[] = [];
  let pulses: Pulse[] = [];
  let lastSpawn = 0;
  let nodeR = 5;

  /** Point inside a stage rect by (along-flow, across-flow) fractions. */
  const at = (r: Rect, along: number, across: number): Pt =>
    vertical ? { x: r.x + across * r.w, y: r.y + along * r.h } : { x: r.x + along * r.w, y: r.y + across * r.h };

  function layout(w: number, h: number) {
    W = w;
    H = h;
    vertical = h > w * 1.05;
    const head = vertical ? 0 : 34;
    const weights = vertical ? [0, 0.45, 1.05, 0.95, 1.05] : [1.6, 0.7, 1.25, 0.8, 1.25];
    const span = vertical ? h : w;

    // On tall layouts the code row is sized by its content; the rest share what is left
    const codeW = vertical ? w : (weights[0] / weights.reduce((a, b) => a + b, 0)) * w - 18;
    codeFont = Math.min(13, Math.max(8.5, (codeW - 28) / (MAX_LINE * 0.62)));
    codeLineH = codeFont * 1.65;
    const codeH = 34 + CODE.length * codeLineH + 10;
    const fixed = vertical ? codeH + 30 : 0;
    const total = weights.reduce((a, b) => a + b, 0);
    let cur = 0;
    stages = weights.map((wt, i) => {
      const len = vertical && i === 0 ? fixed : (wt / total) * (span - fixed);
      const r: Rect = vertical
        ? { x: 0, y: cur + 22, w, h: len - 22 }
        : { x: cur, y: head, w: len, h: h - head };
      cur += len;
      return r;
    });

    const cr = stages[0];
    codePanel = { x: cr.x, y: cr.y + 4, w: codeW, h: Math.min(codeH, cr.h - 8) };
    if (!vertical) codePanel.y = cr.y + (cr.h - codePanel.h) / 2;
    codeAnchors = CODE.map((_, i) => {
      const y = codePanel.y + 34 + i * codeLineH + codeLineH * 0.35;
      return vertical
        ? { x: codePanel.x + codePanel.w * (0.15 + (0.7 * i) / (CODE.length - 1)), y: codePanel.y + codePanel.h }
        : { x: codePanel.x + codePanel.w, y };
    });

    // Model graph: three layers along the flow
    const sizes = opts.dense ? [5, 6, 5] : [4, 5, 4];
    nodeR = vertical ? 4 : 5;
    layers = sizes.map((n, li) =>
      Array.from({ length: n }, (_, k) => at(stages[2], 0.14 + li * 0.36, 0.16 + (0.68 * k) / (n - 1))),
    );

    // On tall layouts agents sit high in their row so their labels clear the next header
    agents = AGENTS.map((_, i) => at(stages[3], vertical ? 0.38 : 0.5, 0.2 + i * 0.3));

    const ar = stages[4];
    if (vertical) {
      const gap = 10;
      const cw = (ar.w - gap * 2) / 3;
      apps = APPS.map((_, i) => ({ x: ar.x + i * (cw + gap), y: ar.y + ar.h * 0.12, w: cw, h: ar.h * 0.76 }));
    } else {
      const gap = 12;
      const ch = Math.min(110, (ar.h * 0.86 - gap * 2) / 3);
      const top = ar.y + (ar.h - (ch * 3 + gap * 2)) / 2;
      apps = APPS.map((_, i) => ({ x: ar.x + ar.w * 0.08, y: top + i * (ch + gap), w: ar.w * 0.92, h: ch }));
    }
    pulses = [];
  }

  const appIn = (i: number): Pt =>
    vertical ? { x: apps[i].x + apps[i].w / 2, y: apps[i].y } : { x: apps[i].x, y: apps[i].y + apps[i].h / 2 };

  function spawn(now: number, t: number) {
    const line = Math.floor(Math.random() * CODE.length);
    const a = codeAnchors[line];
    const i0 = layers[0][Math.floor(Math.random() * layers[0].length)];
    const i1 = layers[1][Math.floor(Math.random() * layers[1].length)];
    const i2 = layers[2][Math.floor(Math.random() * layers[2].length)];
    const ai = Math.floor(Math.random() * agents.length);
    const appI = ai;
    // Midpoint in the data lane gives the stream its curve
    const mid = at(stages[1], 0.5, vertical ? rand(0.15, 0.85) : rand(0.2, 0.8));
    const path = [a, mid, i0, i1, i2, agents[ai], appIn(appI)];
    // Only travel as far as the scene has evolved
    let reach = 2;
    if (t > WINDOWS[2][0] + 0.6) reach = 4;
    if (t > WINDOWS[3][0] + 0.4) reach = 5;
    if (t > WINDOWS[4][0] + 0.4) reach = 6;
    const p = path.slice(0, reach + 1);
    const seg: number[] = [0];
    for (let k = 1; k < p.length; k++) seg.push(seg[k - 1] + Math.hypot(p[k].x - p[k - 1].x, p[k].y - p[k - 1].y));
    pulses.push({
      path: p,
      seg,
      born: now,
      speed: rand(170, 260) * (vertical ? 0.8 : 1),
      glyph: Math.random() < 0.18 ? GLYPHS[Math.floor(Math.random() * GLYPHS.length)] : undefined,
    });
  }

  function roundRect(r: Rect, rad: number) {
    g.beginPath();
    g.roundRect(r.x, r.y, r.w, r.h, rad);
  }

  function line(a: Pt, b: Pt, p = 1) {
    g.beginPath();
    g.moveTo(a.x, a.y);
    g.lineTo(lerp(a.x, b.x, p), lerp(a.y, b.y, p));
    g.stroke();
  }

  function drawHeaders(t: number) {
    g.font = `500 ${vertical ? 9.5 : 10.5}px ${opts.mono}`;
    g.textBaseline = "middle";
    STAGES.forEach((name, i) => {
      const r = stages[i];
      const on = t >= WINDOWS[i][0];
      const label = `${String(i + 1).padStart(2, "0")}  ${name.toUpperCase()}`;
      const x = r.x + (i === 0 || vertical ? 0 : 0);
      const y = vertical ? r.y - 12 : 12;
      g.fillStyle = on ? C.signal : C.faint;
      g.fillRect(x, y - 3, 6, 6);
      g.fillStyle = on ? C.text : C.faint;
      g.fillText(label, x + 12, y);
      if (!vertical && i > 0) {
        g.strokeStyle = C.line;
        g.lineWidth = 1;
        line({ x: r.x - 0.5, y: 0 }, { x: r.x - 0.5, y: H });
      }
    });
  }

  function drawCode(t: number, flash: number[]) {
    const p = prog(t, 0);
    g.save();
    roundRect(codePanel, 14);
    g.fillStyle = C.panel;
    g.fill();
    g.strokeStyle = "rgba(255,255,255,0.1)";
    g.lineWidth = 1;
    g.stroke();
    // window chrome
    ["#ff5f57", "#febc2e", "#28c840"].forEach((col, i) => {
      g.beginPath();
      g.arc(codePanel.x + 16 + i * 13, codePanel.y + 16, 3.5, 0, Math.PI * 2);
      g.fillStyle = col;
      g.globalAlpha = 0.55;
      g.fill();
    });
    g.globalAlpha = 1;
    g.font = `400 ${Math.max(9, codeFont - 1)}px ${opts.mono}`;
    g.fillStyle = C.c;
    g.textBaseline = "middle";
    g.fillText("router.js", codePanel.x + 60, codePanel.y + 16.5);

    g.font = `400 ${codeFont}px ${opts.mono}`;
    let budget = Math.floor(p * CODE_CHARS);
    const x0 = codePanel.x + 16;
    CODE.forEach((toks, li) => {
      const y = codePanel.y + 34 + li * codeLineH + codeLineH * 0.35;
      if (y > codePanel.y + codePanel.h - 6) return;
      if (flash[li] > 0) {
        g.fillStyle = `rgba(111,211,255,${0.09 * flash[li]})`;
        g.fillRect(codePanel.x + 6, y - codeLineH / 2, codePanel.w - 12, codeLineH);
      }
      let x = x0;
      for (const [s, k] of toks) {
        if (budget <= 0) break;
        const shown = s.slice(0, budget);
        budget -= shown.length;
        g.fillStyle = C[k];
        g.fillText(shown, x, y);
        x += g.measureText(shown).width;
      }
    });
    if (p < 1) {
      const typedLine = Math.min(CODE.length - 1, Math.floor(p * CODE.length));
      const y = codePanel.y + 34 + typedLine * codeLineH + codeLineH * 0.35;
      g.fillStyle = C.text;
      if (Math.floor(t * 3) % 2 === 0) g.fillRect(x0 - 8, y - codeFont / 2, 2, codeFont);
    }
    g.restore();
  }

  /** Faint guides from the code to the model inputs, so the data lane reads as streams between pulses. */
  function drawStreams(t: number) {
    const p = prog(t, 1);
    if (p <= 0) return;
    g.lineWidth = 1;
    layers[0].forEach((n, k) => {
      const a = codeAnchors[Math.round((k / (layers[0].length - 1)) * (codeAnchors.length - 1))];
      const m = at(stages[1], 0.5, 0.2 + (0.6 * k) / (layers[0].length - 1));
      g.strokeStyle = `rgba(111,211,255,${0.09 * p})`;
      g.setLineDash([2, 6]);
      g.beginPath();
      g.moveTo(a.x, a.y);
      g.quadraticCurveTo(m.x, m.y, lerp(a.x, n.x, p), lerp(a.y, n.y, p));
      g.stroke();
    });
    g.setLineDash([]);
  }

  function drawNetwork(t: number) {
    const p = prog(t, 2);
    if (p <= 0) return;
    g.lineWidth = 1;
    // edges layer 0→1→2, drawn progressively
    for (let li = 0; li < layers.length - 1; li++) {
      const ep = clamp(p * 1.6 - li * 0.35);
      if (ep <= 0) continue;
      for (const a of layers[li])
        for (const b of layers[li + 1]) {
          g.strokeStyle = `rgba(142,166,255,${0.16 * ep})`;
          line(a, b, ep);
        }
    }
    layers.forEach((nodes, li) =>
      nodes.forEach((n, k) => {
        const np = clamp(p * 1.8 - li * 0.3 - k * 0.04);
        if (np <= 0) return;
        g.beginPath();
        g.arc(n.x, n.y, nodeR * (0.6 + 0.4 * np) + 6, 0, Math.PI * 2);
        g.fillStyle = `rgba(44,82,190,${0.22 * np})`;
        g.fill();
        g.beginPath();
        g.arc(n.x, n.y, nodeR * (0.6 + 0.4 * np), 0, Math.PI * 2);
        g.fillStyle = li === 1 ? `rgba(183,173,255,${np})` : `rgba(142,166,255,${np})`;
        g.fill();
      }),
    );
  }

  function drawAgents(t: number) {
    const p = prog(t, 3);
    if (p <= 0) return;
    const last = layers[layers.length - 1];
    const s = vertical ? 15 : 19;
    agents.forEach((a, i) => {
      const ap = clamp(p * 1.5 - i * 0.2);
      if (ap <= 0) return;
      g.strokeStyle = `rgba(139,123,255,${0.28 * ap})`;
      g.lineWidth = 1;
      for (let k = i; k < last.length; k += 2) line(last[k], a, ap);
      // agent → its application
      const ip = prog(t, 4);
      if (ip > 0) {
        g.strokeStyle = `rgba(240,111,21,${0.32 * ip})`;
        line(a, appIn(i), ip);
      }
      // body
      g.save();
      g.globalAlpha = ap;
      roundRect({ x: a.x - s, y: a.y - s, w: s * 2, h: s * 2 }, 9);
      g.fillStyle = "rgba(20,18,60,0.95)";
      g.fill();
      g.strokeStyle = C.violet;
      g.lineWidth = 1.2;
      g.stroke();
      // tool orbit: three small dots, slow
      for (let k = 0; k < 3; k++) {
        const ang = t * 0.5 + (k * Math.PI * 2) / 3 + i;
        g.beginPath();
        g.arc(a.x + Math.cos(ang) * (s + 8), a.y + Math.sin(ang) * (s + 8), 1.8, 0, Math.PI * 2);
        g.fillStyle = C.violet;
        g.fill();
      }
      // glyph: a small "A" mark
      g.fillStyle = C.text;
      g.font = `600 ${vertical ? 10 : 11}px ${opts.mono}`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(`A${i + 1}`, a.x, a.y);
      g.font = `500 ${vertical ? 9 : 10.5}px ${opts.mono}`;
      g.fillStyle = C.mist;
      if (vertical) g.fillText(AGENTS[i], a.x, a.y + s + 18);
      else g.fillText(AGENTS[i], a.x, a.y + s + 16);
      g.restore();
    });
  }

  function drawApps(t: number) {
    const p = prog(t, 4);
    if (p <= 0) return;
    apps.forEach((r, i) => {
      const ap = clamp(p * 1.6 - i * 0.25);
      if (ap <= 0) return;
      const off = (1 - ap) * 14;
      const rr = vertical ? { ...r, y: r.y + off } : { ...r, x: r.x + off };
      g.save();
      g.globalAlpha = ap;
      roundRect(rr, 12);
      g.fillStyle = "rgba(244,242,237,0.97)";
      g.fill();
      const pad = vertical ? 8 : 12;
      const fs = vertical ? 9.5 : 12;
      g.font = `600 ${fs}px ${opts.sans}`;
      g.fillStyle = "#0b0f24";
      g.textAlign = "left";
      g.textBaseline = "top";
      let title = APPS[i].title;
      while (g.measureText(title).width > rr.w - pad * 2 - 14 && title.length > 4) title = title.slice(0, -2) + "…";
      g.fillText(title, rr.x + pad, rr.y + pad);
      // live dot
      g.beginPath();
      g.arc(rr.x + rr.w - pad - 3, rr.y + pad + fs / 2, 3, 0, Math.PI * 2);
      g.fillStyle = C.signal;
      g.globalAlpha = ap * (0.6 + 0.4 * Math.sin(t * 2.4 + i));
      g.fill();
      g.globalAlpha = ap;
      // mini content
      const bx = rr.x + pad;
      const by = rr.y + pad + fs + 8;
      const bw = rr.w - pad * 2;
      const bh = rr.h - (by - rr.y) - pad;
      if (bh > 8) drawAppBody(APPS[i].kind, bx, by, bw, bh, t);
      g.restore();
    });
  }

  function drawAppBody(kind: "chat" | "chart" | "doc", x: number, y: number, w: number, h: number, t: number) {
    if (kind === "chat") {
      g.fillStyle = "rgba(44,82,190,0.14)";
      g.beginPath();
      g.roundRect(x, y, w * 0.72, Math.min(12, h * 0.3), 6);
      g.fill();
      g.fillStyle = "#2c52be";
      g.beginPath();
      g.roundRect(x + w * 0.3, y + Math.min(16, h * 0.4), w * 0.7, Math.min(12, h * 0.3), 6);
      g.fill();
      if (h > 34) {
        g.fillStyle = "rgba(44,82,190,0.14)";
        g.beginPath();
        g.roundRect(x, y + 32, w * 0.5, Math.min(12, h - 32), 6);
        g.fill();
      }
    } else if (kind === "chart") {
      g.strokeStyle = "#2c52be";
      g.lineWidth = 1.6;
      g.beginPath();
      const n = 9;
      for (let k = 0; k < n; k++) {
        const px = x + (w * k) / (n - 1);
        const py = y + h * (0.75 - 0.45 * (k / (n - 1)) - 0.12 * Math.sin(k * 1.3 + t * 0.6));
        if (k === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.stroke();
      g.setLineDash([3, 3]);
      g.strokeStyle = "#f06f15";
      g.beginPath();
      g.moveTo(x + w * 0.62, y);
      g.lineTo(x + w * 0.62, y + h);
      g.stroke();
      g.setLineDash([]);
    } else {
      const rows = Math.max(1, Math.min(4, Math.floor(h / 9)));
      for (let k = 0; k < rows; k++) {
        g.fillStyle = k === 1 ? "rgba(240,111,21,0.35)" : "rgba(11,15,36,0.12)";
        g.fillRect(x, y + k * 9, w * (k === 1 ? 0.55 : 0.9 - k * 0.12), 4);
      }
    }
  }

  function drawPulses(now: number, flash: number[]) {
    pulses = pulses.filter((pl) => {
      const d = ((now - pl.born) / 1000) * pl.speed;
      const total = pl.seg[pl.seg.length - 1];
      if (d > total) return false;
      let k = 1;
      while (k < pl.seg.length - 1 && pl.seg[k] < d) k++;
      const a = pl.path[k - 1];
      const b = pl.path[k];
      const sp = (d - pl.seg[k - 1]) / (pl.seg[k] - pl.seg[k - 1] || 1);
      const x = lerp(a.x, b.x, sp);
      const y = lerp(a.y, b.y, sp);
      if (k === 1 && sp < 0.2) {
        const li = codeAnchors.indexOf(pl.path[0]);
        if (li >= 0) flash[li] = Math.max(flash[li], 1 - sp * 5);
      }
      const col = SEG_COLOR[Math.min(k - 1, SEG_COLOR.length - 1)];
      // short trail
      const tx = lerp(a.x, b.x, Math.max(0, sp - 18 / (pl.seg[k] - pl.seg[k - 1] || 1)));
      const ty = lerp(a.y, b.y, Math.max(0, sp - 18 / (pl.seg[k] - pl.seg[k - 1] || 1)));
      const grad = g.createLinearGradient(tx, ty, x, y);
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(1, col);
      g.strokeStyle = grad;
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(tx, ty);
      g.lineTo(x, y);
      g.stroke();
      g.beginPath();
      g.arc(x, y, 2.2, 0, Math.PI * 2);
      g.fillStyle = col;
      g.fill();
      if (pl.glyph && k <= 2) {
        g.font = `500 9.5px ${opts.mono}`;
        g.fillStyle = C.mist;
        g.textAlign = "center";
        g.textBaseline = "bottom";
        g.fillText(pl.glyph, x, y - 6);
        g.textAlign = "left";
      }
      return true;
    });
  }

  const flash: number[] = CODE.map(() => 0);

  return {
    resize(w: number, h: number, dpr: number) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      layout(w, h);
    },
    /**
     * @param t scene time in seconds (intro runs 0 → INTRO_END)
     * @param now wall clock in ms, for pulse motion
     * @param mouse -1..1 pointer offset for parallax
     * @param animate false renders a still frame without pulses
     */
    render(t: number, now: number, mouse: Pt, animate: boolean) {
      g.clearRect(0, 0, W, H);
      for (let i = 0; i < flash.length; i++) flash[i] = Math.max(0, flash[i] - 0.04);

      if (animate && t > WINDOWS[1][0]) {
        const steady = t > INTRO_END;
        const every = steady ? (opts.dense ? 180 : 300) : 70;
        if (now - lastSpawn > every && pulses.length < (opts.dense ? 70 : 40)) {
          spawn(now, t);
          lastSpawn = now;
        }
      }

      drawHeaders(t);
      drawStreams(t);
      // Parallax: each stage moves by its own depth
      const depth = [0.35, 0.55, 1, 0.7, 0.45];
      const shift = (i: number) => ({ x: mouse.x * 10 * depth[i], y: mouse.y * 8 * depth[i] });

      g.save();
      const s2 = shift(2);
      g.translate(s2.x, s2.y);
      drawNetwork(t);
      g.restore();

      g.save();
      const s0 = shift(0);
      g.translate(s0.x, s0.y);
      drawCode(t, flash);
      g.restore();

      if (animate) drawPulses(now, flash);

      g.save();
      const s3 = shift(3);
      g.translate(s3.x, s3.y);
      drawAgents(t);
      g.restore();

      g.save();
      const s4 = shift(4);
      g.translate(s4.x, s4.y);
      drawApps(t);
      g.restore();
    },
    isVertical: () => vertical,
  };
}

export type Scene = NonNullable<ReturnType<typeof createScene>>;
