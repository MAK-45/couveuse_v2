// Small, palette-relative details shared by the discoveries. One design pixel at size 24.
import { TAU, clamp, ease, seg } from "../../pixelfx/src/core/index.js";
import { phase } from "./_loop.js";

export const turn = (o, t) => TAU * phase(o, t);
export const rise = (x, a, b) => ease.inOutSine(seg(x, a, b));
export const pulse = (x, a, b, c, d) => rise(x, a, b) * (1 - rise(x, c, d));
export const crown = (o, st) => st.top || [st.x, st.y - o.size * st.sy];

export function glint(p, C, x, y, r) {
  if (r < 0.35) return;
  x = Math.floor(x); y = Math.floor(y);
  for (let j = 1; j <= r; j++) {
    const c = C[j < r * 0.6 ? 6 : 4];
    p.px(x, y - j, c); p.px(x, y + j, c);
    if (j <= r * 0.8) { p.px(x - j, y, c); p.px(x + j, y, c); }
  }
  p.px(x, y, C[7]);
  p.glow(x, y, 3 * r, C[5], 0.48);
}

// A sprite in local design pixels, reflected, scaled and banked about its pivot.
export function sprite(p, C, x, y, sx, sy, angle = 0) {
  const c = Math.cos(angle), s = Math.sin(angle);
  const at = ([u, v]) => [x + u * sx * c - v * sy * s, y + v * sy * c + u * sx * s];
  return {
    at,
    fill: (i, ...pts) => p.poly(pts.map(at), C[i]),
    line: (i, ...pts) => p.polyline(pts.map(at), C[i]),
    dot: (i, u, v) => p.px(...at([u, v]), C[i]),
  };
}

export function sphere(p, C, x, y, r) {
  const n = Math.ceil(r);
  for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
    const d = Math.hypot(i, j);
    if (d > r) continue;
    const k = (i + j) / r;
    const shade = d > r - 1 ? (k < 0 ? 6 : 3) : Math.floor(clamp(3.6 - k * 2, 1, 5));
    p.px(x + i, y + j, C[shade]);
  }
  p.px(x - r * 0.35, y - r * 0.45, C[7]);
  p.glow(x, y, r * 2.8, C[4], 0.34);
}
