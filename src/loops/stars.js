import { TAU, rng } from "../../pixelfx/src/core/index.js";
import { loop, phase, whole, gnd } from "./_loop.js";
import { rise, glint } from "./_discovery.js";

// A trail of starlight draws a whale from the flukes to the spout.
const whale = [[-44,0],[-60,-12],[-49,-12],[-41,-8],[-36,-17],[-27,-20],[-36,0],
  [-26,5],[-13,-7],[5,-15],[29,-15],[44,-8],[50,3],[46,12],[32,19],[13,21],
  [1,32],[1,21],[-19,17],[-37,9],[-44,0]];
export const fiche = loop({
  id: "stars", discovery: true, name: "La baleine des étoiles", desc: "il relie les étoiles et sa baleine prend vie",
  options: {
    starsWidth: [1, "Taille de la baleine", 0.6, 1.3, 0.05],
    starsDust: [56, "Poussière d’étoiles", 0, 120, 1],
  },
  play(o) {
    const s = o.size/24, k = o.starsWidth*s;
    function trace(t) {
      const u = phase(o,t), a = TAU*u, swim = rise(u,0.42,0.66)*(1-rise(u,0.86,1));
      const x = s*(80+19*Math.sin(a)), y = s*(-36+10*Math.cos(a));
      const at = ([i,j]) => [x+k*i, y+k*(j+swim*9*Math.sin(a*4+i/15)*(1-i/70))];
      const pts = whale.map(at), progress = rise(u,0.02,0.56)*(pts.length-1);
      const n = Math.min(pts.length-2, Math.floor(progress));
      const tip = pts[n].map((v,i)=>v+(pts[n+1][i]-v)*(progress-n));
      return { a, pts, at, n, tip, swim, fade: rise(u,0,0.06)*(1-rise(u,0.86,0.99)) };
    }
    return {
      mods(t) {
        const { tip, swim, fade } = trace(t);
        return { quiet: 1, dx: gnd(o) ? 0 : -40*s, dy: gnd(o) ? 0 : 17*s, lookX: 2.3, lookY: -2,
          reach: tip, reachK: fade*(1-swim), armOpen: swim, happy: swim, glow: swim*0.26 };
      },
      front(p,C,t,st) {
        const { a, pts, at, n, tip, fade, swim } = trace(t);
        const x = st.m.ax || 0, y = st.m.ay || 0, g = rng(o.seed,710);
        for (let i = 0; i < whole(o.starsDust,0); i++) {
          glint(p,C,x+g.range(-142,142)*s,y+g.range(-87,58)*s,(0.53+0.47*Math.sin(a*3+i))*g.range(1,2.4));
        }
        const path = [...pts.slice(0,n+1),tip].map(([i,j])=>[x+i,y+j]);
        p.polyline(path,C[4],fade);
        path.forEach(([i,j],z)=>glint(p,C,i,j,fade*(1.7+Math.sin(z+a*3))));
        const [tx,ty] = path.at(-1), [hx,hy] = st.hands ? st.hands[0] : [st.x+s*16,st.y-s*16];
        p.line(hx,hy,tx,ty,C[4],fade*(1-swim)*0.6);
        glint(p,C,tx,ty,fade*(1-swim)*5);
        const [ex,ey] = at([34,1]);
        glint(p,C,x+ex,y+ey,swim*3.6);
        const [bx,by] = at([21,-15]);
        for (let j = -3; j <= 3; j++) {
          const u = (a/TAU*4+Math.abs(j)*0.13)%1;
          glint(p,C,x+bx+k*j*6*u,y+by-k*(63*u-48*u*u),swim*2.8*Math.sin(Math.PI*u));
        }
      },
    };
  },
});
export const { meta, drawBack, draw } = fiche;
