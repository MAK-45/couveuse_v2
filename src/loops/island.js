import { TAU, rng } from "../../pixelfx/src/core/index.js";
import { loop, whole, gnd } from "./_loop.js";
import { glint, sprite, turn, rise } from "./_discovery.js";

function fir(p,C,x,y,k) {
  const b = sprite(p,C,x,y,k,k);
  b.line(4,[0,0],[0,-23]);
  for (let j = 0; j < 3; j++) {
    const w = 9-j*2, v = -3-j*6;
    b.fill(2,[-w,v],[0,v-12],[w,v],[1,v+2]);
    b.fill(4,[-w,v],[0,v-12],[1,v-4]);
    b.line(6,[-w,v],[0,v-12],[w-2,v-3]);
    b.line(5,[-w,v],[-2,v-3],[2,v-1]);
  }
}
function island(p,C,x,y,k,a) {
  const b = sprite(p,C,x,y,k,k);
  b.fill(1,[-38,0],[-13,-7],[30,-5],[39,1],[22,14],[11,14],[0,28],[-22,16]);
  for (const [u,w,h] of [[-36,14,13],[-24,22,22],[-10,19,29],[9,16,19],[22,16,11]]) {
    b.fill(2,[u,0],[u+w,0],[u+w*0.42,h]);
    b.fill(3,[u,0],[u+w*0.45,0],[u+w*0.42,h]);
    b.line(4,[u,0],[u+w*0.42,h]);
  }
  b.fill(4,[-38,0],[-18,-7],[28,-5],[39,1],[10,5],[-19,4]);
  b.line(6,[-38,0],[-19,4],[10,5],[39,1]);
  fir(p,C,...b.at([-20,0]),k*0.78);
  fir(p,C,...b.at([-9,-2]),k*1.35);
  fir(p,C,...b.at([23,0]),k*0.94);
  for (let j = 0; j < 9; j++) {
    const h = 22+6*Math.cos(j*2.7+a*2);
    b.line(j%3 ? 3 : 5,[j+5,-3],[j+2,5],[j+2,h]);
    const v = (a/TAU*7+j*0.29)%1;
    b.line(6,[j+2,6+(h-9)*v],[j+2,8+(h-9)*v]);
    p.dot(...b.at([j+2,h+10*v]),C[5],1-v);
  }
  p.glow(x,y,46*k,C[3],0.27);
}
export const fiche = loop({
  id: "island", discovery: true, name: "Un monde de poche", desc: "il fait grandir des îles sous un croissant de lune",
  options: {
    islandScale: [1, "Taille des îles", 0.6, 1.35, 0.05],
    islandStars: [44, "Étoiles", 0, 100, 1],
    islandMoon: [13, "Rayon de la lune", 6, 22, 1],
  },
  play(o) {
    const s = o.size/24;
    return {
      mods(t) {
        const a = turn(o,t);
        return { quiet: 1, lookX: 2.8*Math.sin(a), lookY: -1.5*Math.cos(a),
          dx: gnd(o) ? 0 : s*13*Math.sin(a), dy: gnd(o) ? 0 : s*9*Math.cos(2*a),
          armOpen: 0.94, armUp: 0.45+0.38*Math.cos(2*a), glow: 0.19+0.16*Math.cos(2*a) };
      },
      back(p,C,t,st) {
        const a = turn(o,t), x = st.m.ax || 0, y = st.m.ay || 0, g = rng(o.seed,321);
        for (let i = 0; i < whole(o.islandStars,0); i++) {
          glint(p,C,x+s*g.range(-144,144),y+s*g.range(-84,50),g.range(0.5,2.4)*(0.55+0.45*Math.sin(i+3*a)));
        }
        const mx = x+s*(38+24*Math.sin(a)), my = y-s*(63+5*Math.cos(a)), r = s*o.islandMoon;
        for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) {
          if (Math.hypot(i,j) <= r && Math.hypot(i-0.44*r,j+0.24*r) > r*0.86) p.px(mx+i,my+j,C[i+j < 0 ? 6 : 5]);
        }
        p.glow(mx,my,2.8*r,C[4],0.39);
        for (const side of [-1,1]) {
          const b = rise(side*Math.sin(a),-0.86,0.82), k = s*o.islandScale;
          island(p,C,x+side*91*s,y+s*(5-17*b+4*Math.sin(3*a)),k*(0.56+0.57*b),a);
          island(p,C,x+side*57*s,y+s*(40+6*Math.cos(2*a+side)),k*(0.47-0.16*b),a+side+1);
        }
      },
    };
  },
});
export const { meta, drawBack, draw } = fiche;
