import { TAU } from "../../pixelfx/src/core/index.js";
import { loop, phase, whole, gnd } from "./_loop.js";
import { crown, glint, sphere } from "./_discovery.js";

export const fiche = loop({
  id: "juggle", discovery: true, name: "Jongler", desc: "il renvoie les perles de glace d’un côté à l’autre",
  options: {
    juggleCount: [3, "Perles", 1, 5, 1],
    juggleHeight: [1, "Hauteur des lancers", 0.5, 1.4, 0.05],
    juggleTurns: [2, "Allers-retours", 1, 4, 1],
  },
  play(o) {
    const s = o.size / 24, n = whole(o.juggleCount);
    const clock = t => phase(o, t) * whole(o.juggleTurns);
    return {
      mods(t) {
        const a = TAU * clock(t), beat = Math.cos(n * a) ** 12;
        return { quiet: 1, dx: gnd(o) ? 0 : s * 6 * Math.cos(a), dy: s * 4 * beat,
          lookX: 2.4 * Math.cos(a), lookY: -3 * Math.sin(a) ** 2, rot: 0.13 * Math.cos(a),
          sx: 1 + beat * 0.12, sy: 1 - beat * 0.14, glow: beat * 0.25, armOpen: 0.85, armUp: 0.32 * (1 - beat) };
      },
      front(p, C, t, st) {
        const top = crown(o, st)[1], h = top - (10 + 20 * o.juggleHeight) * s;
        const hands = st.hands ? [st.hands[1], st.hands[0]] : [[st.x - 34*s, st.y], [st.x + 34*s, st.y]];
        function ball(a) {
          const k = (1 + Math.cos(a)) / 2, lift = Math.abs(Math.sin(a));
          const [l, r] = hands, y = l[1] + (r[1] - l[1]) * k - 7*s;
          return [l[0] + (r[0] - l[0]) * k, y + (h - y + 9*s*Math.sin(a)) * lift];
        }
        for (let i = 0; i < n; i++) {
          const a = TAU * (clock(t) + i / n), [x, y] = ball(a);
          for (let j = 1; j <= 10; j++) p.dot(...ball(a - j * 0.04), C[5], 1 - j / 11);
          sphere(p, C, x, y, s * (5.5 - i * 0.45));
          glint(p, C, x - 4*s, y - 3*s, 4 * Math.cos(a) ** 20);
        }
      },
    };
  },
});
export const { meta, drawBack, draw } = fiche;
