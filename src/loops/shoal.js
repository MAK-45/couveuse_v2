import { TAU } from "../../pixelfx/src/core/index.js";
import { loop, whole, gnd, ring } from "./_loop.js";
import { turn, sprite } from "./_discovery.js";

export const fiche = loop({
  id: "shoal", discovery: true, name: "Nager avec les poissons", desc: "il se glisse dans un banc de poissons de lumière",
  options: {
    shoalCount: [7, "Poissons", 2, 14, 1],
    shoalWidth: [1, "Largeur du banc", 0.65, 1.6, 0.05],
    shoalTurns: [1, "Tours du banc", 1, 3, 1],
  },
  play(o) {
    const n = whole(o.shoalCount), s = o.size/24, angle = t => turn(o,t)*whole(o.shoalTurns);
    function swim(front) {
      return (p,C,t,st) => {
        const a = angle(t);
        for (let i = 0; i < n; i++) {
          const q = a - i*TAU/n + 0.11*Math.sin(2*a+i), z = Math.sin(q);
          if ((z >= 0) !== front) continue;
          const x = (st.m.ax || 0) + s*o.shoalWidth*(98+12*Math.sin(i))*Math.cos(q);
          const y = (st.m.ay || 0) + s*(z*31 + 9*Math.sin(i*4+3*q));
          const k = s*(0.86 + z*0.24 + 0.17*Math.cos(i*4)), wag = Math.sin(13*a+i);
          const b = sprite(p,C,x,y,-z*k,k,0.12*Math.cos(3*q+i));
          b.fill(3,[-7,0],[-16,-6+wag],[-13,0],[-16,6+wag]);
          b.fill(3,[-5,-2],[-4,-8],[4,-3]);
          b.fill(4,[-10,0],[-3,-4],[4,-5],[10,-1],[9,2],[4,5],[-3,4]);
          b.fill(5,[-8,1],[9,1],[4,5],[-3,4]);
          b.line(6,[-6,-2],[3,-5],[8,-3]);
          b.line(2,[1,-3],[0,0],[1,3]);
          b.dot(0,5,-1); b.dot(0,6,-1); b.dot(7,5,-2);
          p.glow(x,y,17*k,C[4],0.23);
          if (front) {
            const u = (3*a/TAU+i*0.37)%1;
            ring(p,x-13*k*z,y-24*s*u,2*k,2*k,C[5],Math.sin(Math.PI*u));
          }
        }
      };
    }
    return {
      mods(t) {
        const a = angle(t);
        return { quiet: 1, dx: gnd(o) ? 0 : 32*s*Math.cos(a), dy: gnd(o) ? 0 : -14*s*Math.sin(2*a),
          lookX: -2.7*Math.sin(a), lookY: -1.7*Math.cos(2*a), rot: 0.26*Math.sin(a),
          sx: 1+0.09*Math.sin(4*a), sy: 1-0.09*Math.sin(4*a), armOpen: 0.6+0.4*Math.sin(4*a) };
      },
      back: swim(false), front: swim(true),
    };
  },
});
export const { meta, drawBack, draw } = fiche;
