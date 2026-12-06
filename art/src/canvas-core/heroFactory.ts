// HERO FACTORY · MAVRO homepage hero, option set (2026-12-06). A whole works on one plot, cut away so every
// department shows at once: the gate and weighbridge, the raw-material yard with its silos, the production hall
// (CNC cells, a press, a conveyor carrying the blue crates through the wall into the warehouse), the warehouse
// (pallet racks, a forklift, loading docks with trucks backed in), the QC lab, the office, and the road in front
// with trucks coming and going. Thin cyan data lines run from every building to the office: one record for the
// whole plant, the idea MAVRO sells.
//
// MEDIUM: flat vector planes on a true 2:1 isometric grid (isometricKit): one flat colour per plane, three tones
// per material by the cube rule (top lightest, +y face middle, +x face darkest), no contour line, no gradient.
// Cast shadows are single flat shapes thrown lower right (daylight from upper left).
// MOTION (12 s loop): the conveyor runs and the crates ride it, the gantry dips over the belt, the press strikes,
// the forklift shuttles, the trucks drive the road (cut cleanly at the plot's edge), the barrier lifts for them,
// data pulses run to the office and its windows answer. Everything periodic over N.
// REALISM (from knowledge): sawtooth north-light roof over a production shed; selective pallet racking; a
// counterbalance forklift; dock levellers with bumpers; a pit weighbridge at the gate; storage silos with conical
// tops; a glazed office block with rooftop solar.
import type { Ctx, Env } from "./core";
import type { Film } from "./film";
import { Iso, Mat, P2, P3 } from "./isometricKit";

export const FPS = 30, N = 360;

const mat = (top: string, left: string, right: string): Mat => ({ top, left, right });
const C = {
  plot: mat("#f3f5fb", "#dfe3ee", "#cbd1e1"),
  pave: mat("#e7eaf3", "#d5dae7", "#c3c9da"),
  road: mat("#c7cddc", "#b3bacd", "#9fa7bd"),
  floor: mat("#eceff7", "#dde1ec", "#ccd2e1"),
  steel: mat("#c3c9d8", "#a3aac0", "#8890a8"),
  rail: mat("#dfe3ee", "#b8bfd1", "#9ea6bd"),
  rubber: mat("#41485f", "#353b4f", "#2b3042"),
  shell: mat("#fbfcff", "#e9ecf4", "#d4d9e7"),
  wall: mat("#d3d8e6", "#eef1f7", "#e1e5ef"),
  roof: mat("#dfe3ee", "#c5ccdc", "#aeb6ca"),
  navy: mat("#2b3561", "#20284c", "#18203e"),
  glass: mat("#a9ecff", "#7bd8f5", "#58c3e6"),
  glassDim: mat("#cfe9f5", "#b6dcef", "#9dcbe3"),
  tote: mat("#3d6cff", "#0a48fd", "#0838d6"),
  kraft: mat("#e3bf8a", "#c99f66", "#ad8550"),
  metal: mat("#cfd5e2", "#aab2c6", "#8e97ae"),
  wood: mat("#d9b98f", "#bf9b6e", "#a5835a"),
  silo: mat("#eef1f7", "#dde2ec", "#c4cadb"),
  tree: mat("#9fdcc4", "#7cc7ab", "#62b093"),
  trunk: mat("#b59b7c", "#9c8264", "#836b50"),
  solar: mat("#3a4a8c", "#2c3a73", "#222e5e"),
  amber: mat("#ffd27a", "#f4b94a", "#dc9f2f"),
};
const SHADOW = "#1b2350", PULSE = "#03c8fd";
const BEAM = mat("#f59f45", "#e2852a", "#c96f1a");

type Box = [number, number, number, number, number, number];
// the plot: everything is clamped to it, so trucks enter and leave through its edge like a cut model
const PLOT = { x0: -1, y0: -1, x1: 37, y1: 27 };
const clampBox = ([x0, y0, z0, x1, y1, z1]: Box): Box | null => {
  const a = Math.max(x0, PLOT.x0), b = Math.min(x1, PLOT.x1);
  return b - a > 0.001 ? [a, y0, z0, b, y1, z1] : null;
};
const box = (iso: Iso, bx: Box, m: Mat) => {
  const c = clampBox(bx);
  if (c) iso.boxFaces(...c, m).forEach((f) => iso.poly(f.pts, f.fill));
};
const hull = (pts: P2[]) => {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: P2[] = [], up: P2[] = [];
  for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of [...p].reverse()) { while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
};
const shadow = (iso: Iso, bx: Box, alpha = 0.09, zf = 0) => {
  const c = clampBox(bx);
  if (!c) return;
  const [x0, y0, , x1, y1, z1] = c, h = z1 - zf, dx = h * 0.62, dy = h * 0.12;
  const foot: P2[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const pts = hull([...foot, ...foot.map(([x, y]) => [Math.min(PLOT.x1, x + dx), y + dy] as P2)]);
  iso.face(pts.map(([x, y]) => [x, y, zf] as P3), SHADOW, alpha);
};
const flat = (iso: Iso, x0: number, y0: number, x1: number, y1: number, z: number, fill: string, alpha = 1) =>
  iso.face([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], fill, alpha);
const strip = (iso: Iso, a: P2, b: P2, w: number, z: number, fill: string, alpha = 1) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = (-dy / L) * w / 2, ny = (dx / L) * w / 2;
  iso.face([[a[0] + nx, a[1] + ny, z], [b[0] + nx, b[1] + ny, z], [b[0] - nx, b[1] - ny, z], [a[0] - nx, a[1] - ny, z]], fill, alpha);
};
// a face on the +y plane (front-left) and on the +x plane (front-right)
const faceY = (iso: Iso, y: number, x0: number, x1: number, z0: number, z1: number, fill: string, alpha = 1) =>
  iso.face([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], fill, alpha);
const faceX = (iso: Iso, x: number, y0: number, y1: number, z0: number, z1: number, fill: string, alpha = 1) =>
  iso.face([[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]], fill, alpha);
// a round thing (silo, tank, tree crown) as a many-sided prism, each visible side toned by where it faces
const mix = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("");
};
const prism = (iso: Iso, cx: number, cy: number, r: number, z0: number, z1: number, m: Mat, cone = 0, sides = 16) => {
  const pts = Array.from({ length: sides }, (_, i) => { const a = (i / sides) * Math.PI * 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as P2; });
  for (let i = 0; i < sides; i++) {
    const a = pts[i], b = pts[(i + 1) % sides], mx = (a[0] + b[0]) / 2 - cx, my = (a[1] + b[1]) / 2 - cy;
    if (mx + my <= 0) continue;
    const t = (Math.atan2(my, mx) / (Math.PI / 2)); // 0 facing +x (right), 1 facing +y (left)
    iso.face([[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], mix(m.right, m.left, Math.max(0, Math.min(1, t))));
  }
  if (cone > 0) {
    for (let i = 0; i < sides; i++) {
      const a = pts[i], b = pts[(i + 1) % sides], mx = (a[0] + b[0]) / 2 - cx, my = (a[1] + b[1]) / 2 - cy;
      const lit = (-(mx + my) / r + 1) / 2; // the back-left of a cone is in the light
      iso.face([[a[0], a[1], z1], [b[0], b[1], z1], [cx, cy, z1 + cone]], mix(m.right, m.top, Math.max(0, Math.min(1, lit))));
    }
  } else iso.face(pts.map(([x, y]) => [x, y, z1] as P3), m.top);
};

// ---------- timing helpers (all periodic over N)
const ph = (f: number, period: number, off = 0) => ((((f + off) % period) + period) % period) / period;
const smooth = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

// ---------- the site
const drawGround = (iso: Iso) => {
  // the plot's shadow on the page, then the plot itself
  flat(iso, PLOT.x0 + 1.2, PLOT.y0 + 0.6, PLOT.x1 + 1.2, PLOT.y1 + 0.6, -0.6, SHADOW, 0.07);
  box(iso, [PLOT.x0, PLOT.y0, -0.6, PLOT.x1, PLOT.y1, 0], C.plot);
  // aprons and the road
  flat(iso, 22.6, 10, 35.4, 17, 0.004, C.pave.top);                 // dock apron
  flat(iso, -1, 17, 37, 20.4, 0.006, C.road.top);                   // the road
  for (let x = -0.6; x < 37; x += 1.6) strip(iso, [x, 18.7], [x + 0.8, 18.7], 0.08, 0.008, "#f5f7fc");
  flat(iso, 9.6, 20.4, 11.6, 21.6, 0.006, C.pave.top);              // office path
  flat(iso, 23.4, 21, 35.2, 26, 0.004, C.pave.top);                 // car park
  for (let x = 24.6; x < 35; x += 1.4) strip(iso, [x, 21.3], [x, 23], 0.06, 0.006, "#ffffff");
};

// data lines: from each building, under the ground, to the office; pulses run toward it
const OFFICE_IN: P2 = [12, 21.6];
const CABLES: P2[][] = [
  [[4, 10], [4, 14.2], [11.4, 14.2], [11.4, 21.6]],        // yard
  [[14.5, 10.3], [14.5, 14.6], [12.2, 14.6], [12.2, 21.6]],  // hall
  [[34.6, 10.3], [34.6, 16.6], [17.4, 16.6], [17.4, 21.0], [16.4, 21.0], [16.4, 22.6]],      // warehouse and docks
  [[2.6, 22.4], [6.2, 22.4], [6.2, 23.0], [8.4, 23.0]],    // gate
  [[18.2, 23.0], [16.4, 23.0]],              // QC lab
];
const along = (pts: P2[], t: number): P2 => {
  const L = pts.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0);
  let left = t * L;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (left <= l) return [a[0] + ((b[0] - a[0]) * left) / l, a[1] + ((b[1] - a[1]) * left) / l];
    left -= l;
  }
  return pts[pts.length - 1];
};
const PULSE_PERIOD = 90, PULSE_RUN = 60;
const drawCables = (iso: Iso, f: number) => {
  CABLES.forEach((pts, j) => {
    for (let i = 1; i < pts.length; i++) strip(iso, pts[i - 1], pts[i], 0.12, 0.01, PULSE, 0.35);
    const t = ph(f, PULSE_PERIOD, -j * 18) * PULSE_PERIOD / PULSE_RUN;
    if (t <= 1) { const [x, y] = along(pts, t); flat(iso, x - 0.2, y - 0.2, x + 0.2, y + 0.2, 0.014, PULSE); }
  });
  void OFFICE_IN;
};
// the office lights a window when a pulse lands
const pulseLanded = (f: number) => CABLES.some((_, j) => { const t = ph(f, PULSE_PERIOD, -j * 18) * PULSE_PERIOD; return t > PULSE_RUN - 4 && t < PULSE_RUN + 14; });

// the raw-material yard: two silos, a canopy over stacked stock
const drawYard = (iso: Iso) => {
  shadow(iso, [0.2, 0.2, 0, 4.6, 2.2, 7.4], 0.07);
  prism(iso, 1.3, 1.3, 1.0, 0, 6.2, C.silo, 1.1);
  prism(iso, 3.6, 1.3, 1.0, 0, 6.2, C.silo, 1.1);
  for (const cx of [1.3, 3.6]) for (const z of [1.6, 3.2, 4.8]) {
    // hoop bands
    const r = 1.005;
    iso.line(iso.p(cx + r * Math.cos(0.1), 1.3 + r * Math.sin(0.1), z), iso.p(cx + r * Math.cos(1.47), 1.3 + r * Math.sin(1.47), z), "#c3c9d9", 1.5);
  }
  // canopy posts and roof over the stock
  // stock: pallets of sheet and coil cartons
  const stacks: [number, number, number][] = [[0.8, 4.2, 1.3], [2.6, 4.2, 1.0], [4.2, 4.2, 1.5], [0.8, 6.6, 0.9], [2.6, 6.6, 1.4], [4.2, 6.6, 0.8]];
  for (const [x, y, h] of stacks) {
    box(iso, [x, y, 0, x + 1.3, y + 1.6, 0.18], C.wood);
    box(iso, [x + 0.05, y + 0.05, 0.18, x + 1.25, y + 1.55, 0.18 + h], h > 1.2 ? C.metal : C.kraft);
  }
};

// the chimney behind the hall's corner
const drawChimney = (iso: Iso) => {
  box(iso, [6.0, -0.2, 0, 6.8, 0.6, 10.5], C.shell);
  box(iso, [6.0, -0.2, 9.4, 6.8, 0.6, 9.7], C.navy);
  box(iso, [6.0, -0.2, 8.6, 6.8, 0.6, 8.9], C.navy);
};

// the production hall: cut away, its back walls and sawtooth roof kept over the back third
const HALL = { x0: 7, x1: 22, y0: 0, y1: 10, h: 5.4 };
const drawHallShell = (iso: Iso) => {
  const { x0, x1, y0, y1, h } = HALL;
  flat(iso, x0, y0, x1, y1, 0.01, C.floor.top);
  // painted walkway lines on the floor
  strip(iso, [x0 + 0.4, 8.6], [x1 - 0.2, 8.6], 0.07, 0.015, "#f2c94c");
  strip(iso, [x0 + 0.4, 4.6], [x1 - 0.2, 4.6], 0.07, 0.015, "#f2c94c");
  box(iso, [x0, y0 - 0.4, 0, x1, y0, h], C.wall);                    // back wall
  box(iso, [x0 - 0.4, y0 - 0.4, 0, x0, y1, h], C.wall);              // left wall
  for (let x = x0 + 0.8; x + 2 <= x1; x += 2.6) faceY(iso, y0, x, x + 2, 2.7, 4.2, C.glass.left, 0.55);
  for (let y = y0 + 1; y + 2 <= y1; y += 2.8) faceX(iso, x0, y, y + 2, 2.7, 4.2, C.glass.right, 0.5);
  faceY(iso, y0, x0, x1, 0, 0.3, C.wall.right);
};
const drawHallRoof = (iso: Iso) => {
  const { x0, x1, y0, h } = HALL, depth = 3.2, rise = 1.5;
  for (let x = x0; x < x1 - 0.01; x += 3) {
    const xa = x, xb = Math.min(x1, x + 3);
    // north-light glazing (the vertical face toward +x), then the slope
    faceX(iso, xb, y0, y0 + depth, h, h + rise, C.glass.right, 0.85);
    iso.face([[xa, y0, h], [xb, y0, h + rise], [xb, y0 + depth, h + rise], [xa, y0 + depth, h]], C.roof.top);
    iso.face([[xa, y0 + depth, h], [xb, y0 + depth, h + rise], [xb, y0 + depth, h]], C.roof.left);
  }
  // the roof's cut edge: a steel beam along the front of the kept roof
  box(iso, [x0, y0 + depth, h - 0.3, x1, y0 + depth + 0.2, h], C.steel);
  for (let x = x0 + 3; x < x1; x += 3) box(iso, [x - 0.1, y0 + depth, 0, x + 0.1, y0 + depth + 0.2, h - 0.3], C.steel);
};
const BELT = { y0: 6.1, y1: 7.1, x0: 7.6, x1: 25.2, z: 0.9 };
const CRATE_GAP = 2.4;
const beltShift = (f: number) => ph(f, N) * CRATE_GAP * 6; // six gaps per loop: seamless
const drawBelt = (iso: Iso, f: number) => {
  const { y0, y1, x0, x1, z } = BELT;
  for (let x = x0 + 0.4; x < x1; x += 1.8) { box(iso, [x, y0 + 0.1, 0, x + 0.14, y0 + 0.24, z], C.navy); box(iso, [x, y1 - 0.24, 0, x + 0.14, y1 - 0.1, z], C.navy); }
  box(iso, [x0, y0, z - 0.3, x1, y1, z], C.rail);
  flat(iso, x0, y0 + 0.12, x1, y1 - 0.12, z + 0.001, C.rubber.top);
  const off = (beltShift(f) % 0.5);
  for (let x = x0 + off; x < x1; x += 0.5) iso.line(iso.p(x, y0 + 0.14, z + 0.002), iso.p(x, y1 - 0.14, z + 0.002), C.rubber.right, 1.1);
  box(iso, [x0, y0, z, x1, y0 + 0.1, z + 0.1], C.rail);
};
const crateXs = (f: number) => { const out: number[] = []; for (let x = BELT.x0 + 0.4 + (beltShift(f) % CRATE_GAP); x < BELT.x1 - 0.8; x += CRATE_GAP) out.push(x); return out; };
const drawCrate = (iso: Iso, x: number, y: number, z: number, carry: boolean) => {
  shadow(iso, [x, y, z, x + 0.8, y + 0.8, z + 0.42], 0.14, z);
  box(iso, [x, y, z, x + 0.8, y + 0.8, z + 0.42], C.tote);
  flat(iso, x + 0.08, y + 0.08, x + 0.72, y + 0.72, z + 0.421, "#0a2fa8");
  if (carry) box(iso, [x + 0.18, y + 0.18, z + 0.2, x + 0.62, y + 0.62, z + 0.56], C.metal);
};
const drawCrates = (iso: Iso, f: number, inWarehouse: boolean) => {
  for (const x of crateXs(f)) {
    if ((x > 22.3) !== inWarehouse) continue;
    // crates pick up their part under the gantry at x 15.5
    drawCrate(iso, x, BELT.y0 + 0.1, BELT.z + 0.02, x > 15.6);
  }
};
// CNC cells along the back, each with a door window and a status lamp
const drawCNC = (iso: Iso, f: number) => {
  [8.0, 10.8, 13.6].forEach((x, i) => {
    shadow(iso, [x, 1.0, 0, x + 2.2, 3.2, 2.3], 0.08);
    box(iso, [x, 1.0, 0, x + 2.2, 3.2, 2.3], C.shell);
    box(iso, [x + 0.1, 1.1, 2.3, x + 2.1, 3.1, 2.45], C.navy);
    faceY(iso, 3.2, x + 0.35, x + 1.45, 0.9, 1.9, C.glassDim.left);
    faceY(iso, 3.2, x + 1.6, x + 1.95, 1.4, 1.9, C.navy.left);
    const on = ph(f, 60, i * 20) < 0.5;
    box(iso, [x + 1.85, 2.9, 2.45, x + 2.05, 3.1, 2.85], on ? C.glass : C.navy);
  });
};
// the press: a C-frame at x 17.2, striking a blank on its own table
const drawPress = (iso: Iso, f: number) => {
  const x = 17.2;
  shadow(iso, [x, 0.9, 0, x + 2.0, 3.4, 3.8], 0.08);
  box(iso, [x, 0.9, 0, x + 2.0, 3.4, 1.2], C.shell);
  box(iso, [x + 0.2, 0.9, 1.2, x + 1.8, 1.7, 3.8], C.shell);
  box(iso, [x + 0.2, 1.7, 3.2, x + 1.8, 3.2, 3.8], C.shell);
  const k = ph(f, 90);
  const drop = k < 0.5 ? Math.sin(Math.PI * k * 2) ** 2 : 0;
  const zr = 2.2 + (1 - drop) * 0.7;
  box(iso, [x + 0.8, 2.2, zr + 0.3, x + 1.2, 2.6, 3.2], C.steel);
  box(iso, [x + 0.5, 1.9, zr, x + 1.5, 2.9, zr + 0.3], C.navy);
  box(iso, [x + 0.5, 1.9, 1.2, x + 1.5, 2.9, 1.32], C.metal);
  faceY(iso, 3.4, x + 0.3, x + 0.9, 0.5, 0.9, C.navy.left);
};
// the gantry over the belt: its head dips to drop a part into each crate as it passes
const drawGantry = (iso: Iso, f: number) => {
  box(iso, [15.3, 5.3, 0, 15.5, 5.5, 3.0], C.navy);
  box(iso, [15.3, 7.8, 0, 15.5, 8.0, 3.0], C.navy);
  box(iso, [15.2, 5.3, 3.0, 15.6, 8.0, 3.3], C.navy);
  const k = ((beltShift(f) % CRATE_GAP) + CRATE_GAP) % CRATE_GAP / CRATE_GAP;
  const dip = Math.sin(Math.PI * k) ** 4;
  const z = 2.2 - dip * 0.75;
  box(iso, [15.25, 6.4, z + 0.25, 15.55, 6.8, 3.0], C.steel);
  box(iso, [15.0, 6.25, z, 15.8, 6.95, z + 0.25], C.amber);
};
// assembly benches in the front bay, and a small robot cart (AGV) running the walkway
const drawBenches = (iso: Iso) => {
  for (const x of [9.0, 12.6]) {
    shadow(iso, [x, 7.9, 0, x + 2.6, 8.9, 1.0], 0.07);
    for (const [lx, ly] of [[x + 0.1, 7.95], [x + 2.35, 7.95], [x + 0.1, 8.7], [x + 2.35, 8.7]] as P2[]) box(iso, [lx, ly, 0, lx + 0.12, ly + 0.12, 0.85], C.navy);
    box(iso, [x, 7.9, 0.85, x + 2.6, 8.9, 0.98], C.wood);
    box(iso, [x + 0.3, 8.0, 0.98, x + 0.9, 8.6, 1.25], C.metal);
    box(iso, [x + 1.4, 8.1, 0.98, x + 2.2, 8.7, 1.3], C.tote);
  }
};
const drawAGV = (iso: Iso, f: number) => {
  const k = ph(f, N, 60), t = smooth(k < 0.5 ? k * 2 : 2 - k * 2);
  const x = 16.4 + t * 4.2, y = 8.0;
  shadow(iso, [x, y, 0, x + 1.2, y + 0.9, 0.9], 0.12);
  box(iso, [x, y, 0.05, x + 1.2, y + 0.9, 0.38], C.navy);
  box(iso, [x + 0.15, y + 0.1, 0.38, x + 1.05, y + 0.8, 0.8], C.kraft);
  box(iso, [x + 1.05, y + 0.35, 0.38, x + 1.18, y + 0.55, 0.48], (Math.floor(f / 8) % 2) ? C.glass : C.amber);
};
// low front and right kerb walls of the cutaway
const drawHallFront = (iso: Iso) => {
  const { x0, x1, y1 } = HALL;
  box(iso, [x0 - 0.4, y1, 0, BELT.x0 + 0.01, y1 + 0.3, 0.7], C.wall);
  box(iso, [BELT.x0, y1, 0, x1, y1 + 0.3, 0.7], C.wall);
  box(iso, [x1, 0, 0, x1 + 0.3, BELT.y0 - 0.05, 0.7], C.wall);
  box(iso, [x1, BELT.y1 + 0.05, 0, x1 + 0.3, y1 + 0.3, 0.7], C.wall);
};

// the warehouse: racks in three rows, a forklift in the aisle, docks on the front
const WH = { x0: 22.6, x1: 35.4, y0: 0, y1: 10, h: 6.2 };
const drawWarehouseShell = (iso: Iso) => {
  const { x0, x1, y0, y1, h } = WH;
  flat(iso, x0, y0, x1, y1, 0.01, C.floor.top);
  box(iso, [x0, y0 - 0.4, 0, x1, y0, h], C.wall);
  // corrugation: faint vertical ribs on the back wall
  for (let x = x0 + 0.4; x < x1; x += 0.5) iso.line(iso.p(x, y0, 0.3), iso.p(x, y0, h), C.wall.right, 1, 0.6);
  box(iso, [x0, y0 - 0.4, h - 0.6, x1, y0, h], C.navy);
  faceY(iso, y0, x0, x1, 0, 0.3, C.wall.right);
  strip(iso, [x0 + 0.4, 8.2], [x1 - 0.4, 8.2], 0.07, 0.015, "#f2c94c");
};
const RACK_ROWS = [0.6, 2.9];
const drawRacks = (iso: Iso) => {
  for (const y of RACK_ROWS) {
    const ys = [y, y + 1.3];
    shadow(iso, [WH.x0 + 1, y, 0, WH.x1 - 0.6, y + 1.3, 4.6], 0.06);
    for (const x of [24, 26.6, 29.2, 31.8, 34.4]) box(iso, [x - 0.1, ys[0], 0, x + 0.04, ys[0] + 0.12, 4.6], C.navy);
    [0.2, 1.7, 3.2].forEach((z, bi) => {
      box(iso, [23.9, ys[0], z, 34.5, ys[1], z + 0.12], BEAM);
      for (let i = 0; i < 8; i++) {
        const x = 24.1 + i * 1.3;
        if ((i * 3 + bi * 5 + Math.round(y)) % 7 === 2) continue;
        box(iso, [x, ys[0] + 0.1, z + 0.12, x + 1.1, ys[0] + 0.24, z + 0.24], C.wood);
        box(iso, [x + 0.05, ys[0] + 0.15, z + 0.24, x + 1.05, ys[1] - 0.05, z + 0.24 + 0.6 + ((i * 7 + bi * 3) % 3) * 0.12], (i + bi) % 5 === 0 ? C.metal : C.kraft);
      }
    });
    for (const x of [24, 26.6, 29.2, 31.8, 34.4]) box(iso, [x - 0.1, ys[1] - 0.12, 0, x + 0.04, ys[1], 4.6], C.navy);
  }
};
// the belt's end inside the warehouse: crates roll onto a pallet station
const drawPalletStation = (iso: Iso) => {
  box(iso, [25.2, 5.9, 0, 26.6, 7.3, 0.9], C.steel);
  box(iso, [27.2, 5.6, 0, 28.6, 7.0, 0.16], C.wood);
  for (const [x, y, z] of [[27.25, 5.65, 0.16], [27.95, 5.65, 0.16], [27.25, 6.3, 0.16], [27.95, 6.3, 0.16], [27.6, 5.95, 0.6]] as P3[]) box(iso, [x, y, z, x + 0.62, y + 0.62, z + 0.42], C.tote);
};
// the forklift shuttles along the aisle between the pallet station and the docks
const drawForklift = (iso: Iso, f: number) => {
  const k = ph(f, N);
  const t = smooth(k < 0.5 ? k * 2 : 2 - k * 2);
  const x = 29.4 + t * 4.2, y = 8.2;
  shadow(iso, [x, y, 0, x + 1.7, y + 1.1, 1.9], 0.12);
  box(iso, [x + 0.05, y + 0.1, 0, x + 0.4, y + 0.3, 0.35], C.rubber);
  box(iso, [x + 1.2, y + 0.1, 0, x + 1.55, y + 0.3, 0.35], C.rubber);
  box(iso, [x, y, 0.25, x + 1.7, y + 1.1, 0.95], C.amber);
  box(iso, [x + 1.1, y + 0.05, 0.95, x + 1.7, y + 1.05, 1.25], C.navy);
  for (const yy of [y + 0.1, y + 0.95]) box(iso, [x + 0.15, yy, 0.95, x + 0.24, yy + 0.08, 2.0], C.navy);
  box(iso, [x + 0.15, y + 0.1, 1.95, x + 1.2, y + 1.03, 2.03], C.navy);
  // mast and forks on the -x end, a pallet of crates on them
  box(iso, [x - 0.2, y + 0.15, 0, x - 0.05, y + 0.95, 2.2], C.steel);
  const lift = 0.25 + Math.sin(Math.PI * t) * 0.5;
  box(iso, [x - 1.3, y + 0.2, lift, x - 0.2, y + 0.9, lift + 0.12], C.wood);
  box(iso, [x - 1.25, y + 0.22, lift + 0.12, x - 0.25, y + 0.88, lift + 0.6], C.kraft);
};
const drawDocks = (iso: Iso) => {
  box(iso, [WH.x0, WH.y1, 0, WH.x1, WH.y1 + 0.9, 1.05], C.pave);
  box(iso, [WH.x0 - 0.01, WH.y1 - 0.3, 0, WH.x1, WH.y1, 1.4], C.wall);
  for (const x of [25, 28.6, 32.2]) {
    box(iso, [x, WH.y1 - 0.31, 1.05, x + 2.2, WH.y1 - 0.29, 1.4], C.navy);
    box(iso, [x - 0.25, WH.y1 + 0.9, 0.4, x - 0.05, WH.y1 + 1.0, 0.9], C.rubber);
    box(iso, [x + 2.25, WH.y1 + 0.9, 0.4, x + 2.45, WH.y1 + 1.0, 0.9], C.rubber);
  }
};
// a box truck; `along` "y" for one backed into a dock (cab toward +y), "x" for one on the road (cab toward +x)
const drawTruck = (iso: Iso, x: number, y: number, along: "x" | "y", band: Mat) => {
  if (along === "y") {
    shadow(iso, [x, y, 0, x + 2.2, y + 5.4, 2.6], 0.08);
    for (const yy of [y + 0.8, y + 2.0, y + 4.5]) { box(iso, [x, yy - 0.3, 0, x + 0.25, yy + 0.3, 0.6], C.rubber); box(iso, [x + 1.95, yy - 0.3, 0, x + 2.2, yy + 0.3, 0.6], C.rubber); }
    box(iso, [x, y, 0.45, x + 2.2, y + 3.8, 2.6], C.shell);
    box(iso, [x, y + 3.8, 0.45, x + 2.2, y + 5.4, 1.95], C.shell);
    box(iso, [x, y + 3.8, 0.45, x + 2.2, y + 5.4, 0.7], C.navy);
    faceY(iso, y + 5.4, x + 0.25, x + 1.95, 1.25, 1.8, C.navy.left);
    faceX(iso, x + 2.2, y + 4.0, y + 5.1, 1.25, 1.8, C.navy.right);
    faceX(iso, x + 2.2, y + 0.3, y + 3.5, 1.1, 1.22, band.right);
  } else {
    shadow(iso, [x, y, 0, x + 5.4, y + 2.2, 2.6], 0.08);
    for (const xx of [x + 0.9, x + 2.1, x + 4.6]) { box(iso, [xx - 0.3, y, 0, xx + 0.3, y + 0.25, 0.6], C.rubber); box(iso, [xx - 0.3, y + 1.95, 0, xx + 0.3, y + 2.2, 0.6], C.rubber); }
    box(iso, [x, y, 0.45, x + 3.8, y + 2.2, 2.6], C.shell);
    box(iso, [x + 3.8, y, 0.45, x + 5.4, y + 2.2, 1.95], C.shell);
    box(iso, [x + 3.8, y, 0.45, x + 5.4, y + 2.2, 0.7], C.navy);
    if (x + 5.4 < PLOT.x1) faceX(iso, x + 5.4, y + 0.25, y + 1.95, 1.25, 1.8, C.navy.right);
    if (x + 5.1 > PLOT.x0 && x + 4.0 < PLOT.x1) faceY(iso, y + 2.2, Math.max(PLOT.x0, x + 4.0), Math.min(PLOT.x1, x + 5.1), 1.25, 1.8, C.navy.left);
    if (x + 3.5 > PLOT.x0 && x + 0.3 < PLOT.x1) faceY(iso, y + 2.2, Math.max(PLOT.x0, x + 0.3), Math.min(PLOT.x1, x + 3.5), 1.1, 1.22, band.left);
  }
};
// the road's two trucks: one inbound (front lane, toward +x), one outbound (back lane), each once per loop
const ROAD_RUN = 52, ROAD_FROM = -7;
const truckOnRoad = (f: number, off: number) => ROAD_FROM + ph(f, N, off) * ROAD_RUN;

// the gate: guard cabin, boom barrier over the front lane, weighbridge plate in the road
const drawGateBack = (iso: Iso) => {
  flat(iso, 5.2, 18.75, 9.2, 20.3, 0.012, C.steel.top);
  for (let x = 5.4; x < 9.1; x += 0.5) strip(iso, [x, 18.85], [x, 20.2], 0.04, 0.014, C.steel.left);
};
const drawGateFront = (iso: Iso, f: number) => {
  shadow(iso, [0.4, 21.4, 0, 2.6, 23.4, 2.7], 0.08);
  box(iso, [0.4, 21.4, 0, 2.6, 23.4, 2.4], C.shell);
  box(iso, [0.3, 21.3, 2.4, 2.7, 23.5, 2.65], C.navy);
  faceY(iso, 23.4, 0.7, 2.3, 1.1, 2.0, C.glass.left);
  faceX(iso, 2.6, 21.7, 23.1, 1.1, 2.0, C.glass.right);
  // the barrier lifts while the inbound truck passes the gate
  const tx = truckOnRoad(f, 0);
  const near = smooth(1 - Math.abs(tx + 2.7 - 3.6) / 4);
  const up = Math.max(0, Math.min(1, near * 1.6));
  box(iso, [3.4, 20.6, 0, 3.8, 21.0, 1.1], C.navy);
  const L = 3.2, ang = up * 1.35;
  const a = iso.p(3.6, 20.8, 1.05), b = iso.p(3.6, 20.8 - Math.cos(ang) * L, 1.05 + Math.sin(ang) * L);
  iso.line(a, b, "#ffffff", 6);
  for (let i = 0; i < 4; i++) { const t0 = (i * 2 + 1) / 8, t1 = (i * 2 + 2) / 8; iso.line([a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0], [a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1], "#e5484d", 6); }
};

// the office: three floors of glass, solar on the roof; its windows light as data lands
const drawOffice = (iso: Iso, f: number) => {
  const x0 = 8.4, x1 = 16.4, y0 = 21.6, y1 = 26.2, h = 6.0;
  shadow(iso, [x0, y0, 0, x1, y1, h], 0.09);
  box(iso, [x0, y0, 0, x1, y1, h], C.shell);
  const lit = pulseLanded(f);
  for (let fl = 0; fl < 3; fl++) {
    const z0 = 0.55 + fl * 1.85, z1 = z0 + 1.15;
    for (let x = x0 + 0.35, i = 0; x + 0.9 <= x1; x += 1.1, i++) {
      const on = (fl * 7 + i * 3) % 5 === 0 || (lit && (fl * 3 + i) % 4 === 1);
      faceY(iso, y1, x, x + 0.9, z0, z1, on ? C.amber.top : C.glass.left);
    }
    for (let y = y0 + 0.35, i = 0; y + 0.9 <= y1; y += 1.1, i++) faceX(iso, x1, y, y + 0.9, z0, z1, (fl + i) % 4 === 2 ? C.amber.right : C.glass.right);
  }
  // entrance canopy
  box(iso, [10.0, y1, 1.6, 12.0, y1 + 0.8, 1.75], C.navy);
  faceY(iso, y1, 10.4, 11.6, 0, 1.55, C.navy.left);
  // roof: parapet, solar rows, a plant room
  box(iso, [x0, y0, h, x1, y0 + 0.15, h + 0.3], C.shell);
  box(iso, [x0, y0, h, x0 + 0.15, y1, h + 0.3], C.shell);
  for (let y = y0 + 0.6; y + 0.9 < y1 - 0.2; y += 1.3) for (let x = x0 + 0.6; x + 1.6 < x1 - 2.2; x += 1.9) {
    iso.face([[x, y, h + 0.25], [x + 1.6, y, h + 0.25], [x + 1.6, y + 0.9, h + 0.55], [x, y + 0.9, h + 0.55]], C.solar.top);
    iso.face([[x, y + 0.9, h + 0.55], [x + 1.6, y + 0.9, h + 0.55], [x + 1.6, y + 0.9, h + 0.25], [x, y + 0.9, h + 0.25]], C.solar.left);
  }
  box(iso, [x1 - 1.9, y0 + 0.8, h, x1 - 0.5, y0 + 2.6, h + 1.0], C.steel);
  box(iso, [x1 - 0.15, y0, h, x1, y1, h + 0.3], C.shell);
  box(iso, [x0, y1 - 0.15, h, x1, y1, h + 0.3], C.shell);
};
// the QC lab: one floor, a fume stack
const drawLab = (iso: Iso) => {
  const x0 = 18.2, x1 = 22.2, y0 = 21.6, y1 = 24.6, h = 2.6;
  shadow(iso, [x0, y0, 0, x1, y1, h + 1.4], 0.08);
  box(iso, [x0, y0, 0, x1, y1, h], C.shell);
  box(iso, [x0, y0, h, x1, y1, h + 0.2], C.navy);
  for (let x = x0 + 0.3; x + 0.8 <= x1; x += 1.0) faceY(iso, y1, x, x + 0.8, 0.9, 2.0, C.glass.left);
  faceX(iso, x1, y0 + 0.4, y1 - 0.4, 0.9, 2.0, C.glass.right);
  prism(iso, x0 + 0.9, y0 + 0.9, 0.3, h + 0.2, h + 1.6, C.steel, 0, 10);
};
// cars in the car park, one of them blue
const drawCars = (iso: Iso) => {
  ([[24.7, 23.2, C.shell], [26.1, 23.2, C.steel], [28.9, 23.2, C.tote], [31.7, 23.2, C.shell], [33.1, 23.2, C.navy]] as [number, number, Mat][]).forEach(([x, y, m]) => {
    shadow(iso, [x, y, 0, x + 1.0, y + 2.0, 0.95], 0.1);
    box(iso, [x, y, 0.15, x + 1.0, y + 2.0, 0.6], m);
    box(iso, [x + 0.08, y + 0.5, 0.6, x + 0.92, y + 1.5, 0.95], C.glassDim);
  });
};
const drawTree = (iso: Iso, x: number, y: number, s = 1) => {
  shadow(iso, [x - 0.7 * s, y - 0.7 * s, 0, x + 0.7 * s, y + 0.7 * s, 2.6 * s], 0.08);
  box(iso, [x - 0.12, y - 0.12, 0, x + 0.12, y + 0.12, 0.9 * s], C.trunk);
  prism(iso, x, y, 0.75 * s, 0.8 * s, 1.6 * s, C.tree, 1.3 * s, 10);
};

// ---------- the frame: back to front, by hand
const drawSite = (iso: Iso, f: number) => {
  drawGround(iso);
  drawCables(iso, f);
  drawYard(iso);
  drawChimney(iso);
  drawHallShell(iso);
  drawCNC(iso, f);
  drawPress(iso, f);
  drawHallRoof(iso);
  drawWarehouseShell(iso);
  drawRacks(iso);
  drawBelt(iso, f);
  drawCrates(iso, f, false);
  drawGantry(iso, f);
  drawPalletStation(iso);
  drawCrates(iso, f, true);
  drawForklift(iso, f);
  drawBenches(iso);
  drawAGV(iso, f);
  drawHallFront(iso);
  drawDocks(iso);
  for (const x of [25, 28.6]) drawTruck(iso, x, 11, "y", C.tote);
  drawGateBack(iso);
  // road: the outbound truck (back lane, driving toward -x) then the inbound (front lane)
  const outX = PLOT.x1 + 7 - (truckOnRoad(f, N / 2) - ROAD_FROM);
  drawTruck(iso, outX, 17.2, "x", C.tote);
  drawTruck(iso, truckOnRoad(f, 0), 18.8, "x", C.tote);
  for (const [x, y, s] of [[-0.2, 11.6, 0.9], [0.9, 13.6, 0.8], [6.6, 11.8, 0.8], [-0.2, 15.6, 0.8]] as [number, number, number][]) drawTree(iso, x, y, s);
  drawGateFront(iso, f);
  drawTree(iso, 5.2, 23.6, 1);
  drawTree(iso, 6.6, 25.4, 0.85);
  drawOffice(iso, f);
  drawLab(iso);
  drawCars(iso);
  for (const [x, y, s] of [[17.4, 25.6, 0.8], [23.0, 25.5, 0.9], [35.8, 22.2, 0.9], [35.8, 13.2, 0.8]] as [number, number, number][]) drawTree(iso, x, y, s);
};

// ---------- compositions: one site, three frames
type Comp = { W: number; H: number; U: number; OX: number; OY: number };
const make = (name: string, c: Comp): Film & { draw: (ctx: Ctx, f: number, env: Env) => void } => {
  const draw = (ctx: Ctx, frame: number, env: Env) => {
    ctx.setTransform(env.scale, 0, 0, env.scale, 0, 0);
    ctx.clearRect(0, 0, c.W, c.H);
    drawSite(new Iso(ctx, c.U, c.OX, c.OY), frame);
  };
  return {
    draw,
    meta: { title: `MAVRO hero · ${name}`, W: c.W, H: c.H, fps: FPS, bpm: 60, durationFrames: N, kind: "loop", poster: 0, holds: [[1, N, "site hero: calm by design, the plant working is the only motion"]] },
    assets: { images: {} },
    shots: [{ id: "site", start: 0, end: N, draw }],
  } as Film & { draw: (ctx: Ctx, f: number, env: Env) => void };
};
// screen x of a world point = OX + (x - y) U; the site spans x - y from -26 to 37, x + y from -2 to 61
// A: a wide panorama under the headline
export const heroFactoryA = make("A panorama", { W: 2400, H: 1100, U: 34, OX: 1030, OY: 340 });
// B: the side slot, big, running off the right and bottom edges
export const heroFactoryB = make("B side bleed", { W: 1600, H: 1300, U: 26, OX: 768, OY: 262 });
// C: full bleed behind the words, the site set to the right
export const heroFactoryC = make("C full bleed", { W: 2880, H: 1400, U: 36, OX: 1612, OY: 360 });
