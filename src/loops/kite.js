import { loop, whole, gnd } from "./_loop.js";
import { glint, sprite, turn } from "./_discovery.js";

export const fiche = loop({
  id: "kite", discovery: true, name: "Cerf-volant", desc: "le vent l’emporte et il tire sur le fil",
  options: {
    kiteWind: [1, "Force du vent", 0.4, 1.3, 0.05],
    kiteBows: [5, "Nœuds du ruban", 1, 8, 1],
  },
  play(o) {
    const s = o.size/24;
    const wind = a => o.kiteWind * (0.6*Math.sin(a)+0.4*Math.cos(3*a));
    return {
      mods(t) {
        const a = turn(o,t), w = wind(a);
        return { quiet: 1, lookX: 2.6, lookY: -2, rot: -0.22*w,
          dx: gnd(o) ? 0 : 19*s*w, dy: gnd(o) ? 3*s*(1-w) : -13*s*w,
          reach: [100*s,-50*s], reachK: 0.96, armOpen: 0.5+0.36*w };
      },
      front(p,C,t,st) {
        const a = turn(o,t), w = wind(a), bank = 0.42 + 0.48*w;
        const x = (st.m.ax||0)+s*(96+27*w), y = (st.m.ay||0)-s*(42+18*Math.sin(a*2)+6*w);
        const [hx,hy] = st.hands ? st.hands[0] : [st.x+st.sx*21*s,st.y+4*s];
        const pts = [];
        for (let j = 0; j <= 32; j++) {
          const u = j/32;
          pts.push([hx+(x-hx)*u,hy+(y-hy)*u+s*u*(1-u)*(66-43*w+6*Math.sin(9*u-5*a))]);
        }
        p.polyline(pts,C[4]);
        glint(p,C,hx,hy,3);
        const b = sprite(p,C,x,y,s,s,bank);
        let last = b.at([0,24]);
        for (let j = 1; j <= whole(o.kiteBows)*4; j++) {
          const q = 6*a-j*0.32;
          const next = [last[0]+s*(1.6*Math.sin(q)-0.55),last[1]+s*(2+0.5*Math.cos(q))];
          p.line(...last,...next,C[4]);
          if (j%4 === 0) {
            const bow = sprite(p,C,...next,s,s,-0.5*Math.sin(q));
            bow.fill(5,[-4,-2],[4,2],[4,-2],[-4,2]);
            bow.dot(7,0,0);
          }
          last = next;
        }
        b.fill(2,[0,-17],[16,0],[0,24],[-16,0]);
        b.fill(5,[0,-17],[0,0],[-16,0]);
        b.fill(4,[0,0],[16,0],[0,24]);
        b.line(6,[-16,0],[0,-17],[16,0],[0,24],[-16,0],[16,0]);
        b.line(5,[0,-17],[0,24]);
        glint(p,C,x,y,4);
        p.glow(x,y,28*s,C[4],0.24);
      },
    };
  },
});
export const { meta, drawBack, draw } = fiche;
