import { TAU, mix } from "../../pixelfx/src/core/index.js";
import { loop, phase, gnd, ring } from "./_loop.js";
import { pulse, glint, sprite } from "./_discovery.js";

export const fiche = loop({
  id: "mirror", discovery: true, name: "Qui est là ?", desc: "il se penche, se fait tout petit et reconnaît son reflet",
  options: {
    mirrorSize: [1, "Taille du miroir", 0.75, 1.25, 0.05],
    mirrorLean: [1, "Curiosité", 0.1, 1.3, 0.05],
  },
  play(o) {
    const s = o.size / 24;
    return {
      mods(t) {
        const u = phase(o, t), lean = pulse(u, 0.05, 0.22, 0.38, 0.51) * o.mirrorLean;
        const shrink = pulse(u, 0.48, 0.63, 0.7, 0.78), spring = pulse(u, 0.7, 0.79, 0.81, 0.94);
        return { quiet: 1, lookX: 2.8, lookY: -lean, rot: 0.28 * lean - 0.18 * spring,
          dx: gnd(o) ? 0 : s * (14 * lean - 8 * shrink), dy: s * (9 * shrink - (gnd(o) ? 0 : 11 * spring)),
          grow: 1 - 0.36 * shrink, sy: 1 + 0.18 * spring, eyeScale: 1 + 0.28 * lean, happy: spring,
          reach: [74*s, 0], reachK: lean * 0.7, armOpen: spring };
      },
      front(p, C, t, st) {
        const a = TAU * phase(o, t), k = s * o.mirrorSize;
        const x = (st.m.ax || 0) + 82*s, y = (st.m.ay || 0) + 3*s*Math.cos(a);
        const w = Math.round(33*k), h = Math.round(46*k);
        // Read a reflected crop of the actual pose, including its eyes and chosen colours.
        const scale = (st.head ? 0.6 : 0.76) * o.mirrorSize;
        const cx = 0.65 * st.x + 0.35 * (st.m.ax || 0), cy = 0.65 * st.y + 0.35 * (st.m.ay || 0);
        p.glow(x, y, 65*k, C[3], 0.25);
        for (let j = -h; j <= h; j++) for (let i = -w; i <= w; i++) {
          const d = (i/w)**2 + (j/h)**2;
          if (d > 1) continue;
          const u = cx - i/scale, v = cy + j/scale;
          const col = p.cellX(u,v) - p.ox, row = p.cellY(u,v) - p.oy;
          const c = u < x - w && col >= 0 && col < p.w && row >= 0 && row < p.h ? p.C[row*p.w+col] : 0;
          const band = (i + 0.58*j)/w + 1.8 * Math.cos(a);
          const base = c ? mix(c, C[3], 0.22) : C[d > 0.78 ? 2 : d > 0.55 ? 1 : 0];
          p.px(x+i, y+j, band > 0 && (band < 0.13 || (band > 0.2 && band < 0.24)) ? mix(base,C[6],0.32) : base);
        }
        ring(p,x,y,w,h,C[5],1);
        ring(p,x,y,w+3*k,h+3*k,C[3],1);
        for (const sign of [-1,1]) {
          const b = sprite(p,C,x,y+sign*(h+2*k),k,k*sign);
          b.fill(3,[0,-6],[6,0],[0,9],[-6,0]);
          b.fill(5,[0,-6],[0,9],[-6,0]);
          b.line(7,[-6,0],[0,-6],[6,0]);
          glint(p,C,x+sign*w*Math.cos(a),y+sign*h*Math.sin(a),3);
        }
      },
    };
  },
});
export const { meta, drawBack, draw } = fiche;
