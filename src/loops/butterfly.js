import { TAU } from "../../pixelfx/src/core/index.js";
import { loop, phase, whole, gnd } from "./_loop.js";
import { sprite, pulse, glint, crown } from "./_discovery.js";

export const fiche = loop({
  id: "butterfly", discovery: true, name: "Un papillon sur la tête", desc: "il retient son souffle… puis frissonne de plaisir",
  options: {
    wingSize: [1, "Taille du papillon", 0.6, 1.6, 0.05],
    wingBeats: [26, "Battements d’ailes", 8, 40, 1],
    wingRange: [1, "Amplitude du vol", 0.5, 1.5, 0.05],
  },
  play(o) {
    const s = o.size / 24;
    function flight(u) {
      const a = TAU * u, perch = pulse(u, 0.29, 0.46, 0.65, 0.79);
      const x = 70 * Math.cos(a) * Math.cos(2 * a + 0.4) * o.wingRange;
      const y = -14 - 21 * Math.sin(2 * a - 0.3) + 6 * Math.sin(5 * a);
      return { x: x * (1 - perch), y: y * (1 - perch), perch };
    }
    return {
      mods(t) {
        const u = phase(o, t), { x, y, perch } = flight(u), tickle = pulse(u, 0.51, 0.55, 0.63, 0.71);
        return { quiet: 1, lookX: x / 25, lookY: -2 + y / 22, eyeScale: 1 + 0.21 * perch,
          dx: gnd(o) ? 0 : s * x * 0.19, dy: s * (5 * tickle - (gnd(o) ? 0 : 6 * perch)),
          rot: x * 0.002 + tickle * 0.09 * Math.sin(24 * TAU * u), happy: tickle,
          sy: 1 - tickle * 0.12, sx: 1 + tickle * 0.11, armOpen: 0.4, armUp: 0.74 * perch };
      },
      front(p, C, t, st) {
        const u = phase(o, t), a = u * TAU, f = flight(u), [hx, hy] = crown(o, st);
        const k = s * o.wingSize, x = hx + s * f.x, y = hy + s * f.y - 4 * k;
        for (let i = 1; i < 17; i++) {
          const b = flight((u + 1 - i * 0.005) % 1);
          glint(p, C, hx + s * (b.x + 3 * Math.sin(i * 5)), hy + s * (b.y + i * 0.5), (1 - b.perch) * (1 - i / 17) * (i % 5 ? 1 : 2.5));
        }
        const w = 0.63 + (0.42 - 0.27 * f.perch) * Math.sin(a * whole(o.wingBeats));
        const bank = 0.42 * Math.sin(a * 3) * (1 - f.perch);
        for (const side of [-1, 1]) {
          const b = sprite(p, C, x, y, side * k * w, k, bank);
          b.fill(2, [0,0],[5,-8],[13,-11],[13,-4],[8,1],[9,5],[5,8],[1,5]);
          b.fill(4, [1,0],[6,-7],[12,-10],[9,-3]);
          b.fill(5, [1,1],[7,1],[7,5],[4,6]);
          b.line(6, [1,0],[5,-8],[12,-11]);
          b.line(3, [1,1],[9,-5]);
          b.dot(7, 9,-7); b.dot(2, 5,3);
          b.line(5, [0,-2],[3,-7]);
        }
        p.line(x, y - 3*k, x, y + 5*k, C[1]);
        p.glow(x, y, 17*k, C[4], 0.32);
      },
    };
  },
});
export const { meta, drawBack, draw } = fiche;
