import { TAU } from "../../pixelfx/src/core/index.js";
import { loop, whole, gnd } from "./_loop.js";
import { glint, turn, sprite, rise } from "./_discovery.js";

export const fiche = loop({
  id: "garden", discovery: true, name: "Jardin de givre", desc: "son regard fait éclore des fleurs de cristal",
  options: {
    gardenCount: [7, "Fleurs de chaque côté", 3, 10, 1],
    gardenHeight: [1, "Hauteur des tiges", 0.5, 1.5, 0.05],
    gardenPetals: [6, "Pétales", 4, 9, 1],
  },
  play(o) {
    const n = whole(o.gardenCount), petals = whole(o.gardenPetals), s = o.size/24;
    return {
      mods(t) {
        const a = turn(o,t), x = Math.sin(a);
        return { quiet: 1, dx: gnd(o) ? 0 : 11*s*x, dy: gnd(o) ? 0 : 5*s*Math.cos(a*2),
          lookX: 2.6*x, lookY: 1.4*Math.cos(a*2), rot: 0.16*x, happy: x**8,
          armOpen: 0.9, armUp: 0.38*x*x, glow: 0.2*x*x };
      },
      back(p,C,t,st) {
        const a = turn(o,t), y = st.floor ?? ((st.m.ay || 0) + s*44);
        for (const side of [-1,1]) for (let i = n - 1; i >= 0; i--) {
          const f = i/(n-1), q = a - 1.6*f + 0.65;
          const b = rise(side*Math.sin(q), -0.5, 0.65), k = s*(0.7 + 0.25*Math.cos(4*i + 1));
          const x = (st.m.ax || 0) + side*s*(55 + 77*f), base = y + s*(5*Math.cos(i*2) + 2*Math.sin(q));
          const h = (19+30*k/s+14*f)*s*o.gardenHeight*(0.52+0.65*b);
          const bend = s*(side*6 + 5*Math.sin(2*a+i)), tip = x + bend;
          const path = u => [x + bend*u*u, base - h*u];
          p.glow(x,base,14*s,C[3],0.27);
          p.polyline([path(0),path(0.35),path(0.7),path(1)],C[3]);
          for (const d of [-1,1]) {
            const leaf = sprite(p,C,...path(0.42+d*0.15),s*d,s);
            leaf.fill(2,[0,0],[5,-7],[12,-9],[8,-2]);
            leaf.line(4,[0,0],[5,-7],[12,-9]);
          }
          for (let j = 0; j < petals; j++) {
            const ang = TAU*j/petals + side*0.35*Math.sin(q);
            const petal = sprite(p,C,tip,base-h,k*(0.43+0.84*b),k*(0.43+0.84*b),ang);
            petal.fill(3, [0,0],[-3,-6],[0,-12],[3,-6]);
            petal.fill(5, [0,0],[-3,-6],[0,-12]);
            petal.dot(7,0,-10);
          }
          glint(p,C,tip,base-h,1+b*3);
          p.glow(tip,base-h,20*k,C[4],0.42*b);
        }
      },
    };
  },
});
export const { meta, drawBack, draw } = fiche;
