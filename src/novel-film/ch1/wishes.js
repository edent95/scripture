// 从 door-80-app src/film/ch1/wishes.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { cl, ease, lerp, near, ramp } from '../math.js';
import { pulse, slide } from '../director.js';
import { draw, fresh } from './court.js';
import { room } from './kitchen.js';
import { HINT, SAY } from './lines.js';

export const LIGHTS = [[104, 268], [186, 236], [268, 268]];
const arrived = { x: 418, y: 742, k: 1.22, bow: 0 };
const seated = { wx: 148, sit: 1, lamps: 2, boy: {} };
const standing = { ...seated, lamps: 3, night: 0.9, zoom: 0.8, px: -34, lit: 10, warm: 1, spin: -0.9, look: 1, death: arrived };

/** 三个愿望：悬在台阶上面的三盏光。gone 是已经选掉几个 */
export function lights(k, now, show, gone = 0) {
  LIGHTS.forEach(([x, y], i) => { const a = cl(show * 3 - i) * (i < gone ? 0 : 1); if (!a) return; const yy = y + Math.sin(now * 1.6 + i) * 6 + (1 - ease(a)) * 180; k.glow(x, yy, 62, 0.75 * a, '255,226,160'); k.dot(x, yy, 13 * ease(a), '#fff3d0'); });
}
/** 第五场：三夜、死神低头、第一个愿望、爸爸的另一面 */
export const wishes = {
  wide: 1100, // 背景画得很宽，镜头可以拉远
  order: ['in', 'nights', 'arrive', 'three', 'wish', 'granted', 'memory', 'seen'],
  fresh: () => ({ ...fresh(), ...seated, nights: 0, show: 0, orbs: 0, hope: 0, mem: 0, turn: 0 }),
  phases: {
    in: { tick(w, dt, s, d) { w.iris = ramp(s, 0.1, 1.3); w.night = 0.2 * ramp(s, 0.4, 1.4); w.moon = [322, lerp(250, 172, ramp(s, 0.4, 1.4))]; if (s > 1.4) d.next(); } },
    nights: {
      hint: HINT.moon,
      tick(w, dt, s, d) {
        if (w.auto) w.nights += dt * 0.45; w.nights = Math.min(3, w.nights); const was = Math.floor(w.show); w.show += (w.nights - w.show) * Math.min(1, dt * 5); if (Math.floor(w.show) > was) d.hit(); const n = w.show, f = n % 1;
        w.night = n > 2.55 ? 0.9 : 0.2 + 0.7 * Math.sin(Math.PI * cl(f)); w.moon = [lerp(322, -60, f), 172 - Math.sin(Math.PI * f) * 62]; w.zoom = lerp(1, 0.84, ease(n / 2)); w.hug = ramp(n, 1, 1.4); w.look = n > 2.5 ? 1 : 1 - 1.4 * Math.abs(Math.sin(n * 2)); w.boy = { look: n > 1.2 && n < 1.9 ? -0.8 : 0 }; w.spin = -n * 0.3;
        w.hand = slide(d, w.moon, [w.moon[0] - 90, w.moon[1]]); if (w.nights >= 3 && n > 2.93) d.next();
      },
      move(w, p, v) { w.nights += Math.abs(v[0]) / 330; }, act(w) { w.auto = true; },
    },
    arrive: {
      in(w) { w.moon = null; },
      tick(w, dt, s, d) { const k = cl((s - 1.8) / 3); w.night = 0.9; w.zoom = lerp(0.84, 0.8, ramp(s, 0, 1)); w.lamps = 2 + ramp(s, 0, 0.8); w.lit = ramp(s, 0.2, 2.8) * 10; w.warm = ramp(s, 1.9, 3); w.hug = 1 - ramp(s, 2.4, 3); w.look = ramp(s, 2.4, 3); w.boy = { look: ramp(s, 2.4, 3), rise: ramp(s, 3, 4) }; w.px = -34 * ramp(s, 1.8, 4.8); w.death = { x: lerp(560, 418, k), y: lerp(690, 742, k), k: lerp(0.8, 1.22, k), walk: k < 1 ? s : 0, bow: ramp(s, 5, 6.2) }; if (s > 5 && !w.bowed) { w.bowed = true; d.hit('hard'); } if (s > 6.3) d.speak(SAY.guest5); if (s > 10.8) d.next(); },
    },
    three: { in(w) { Object.assign(w, standing); }, tick(w, dt, s, d) { w.death = { ...arrived, bow: 1 - ramp(s, 0, 1) }; w.boy = { look: 1 }; d.speak(s < 3.6 ? SAY.three5 : null); w.orbs = cl(s / 2.4); if (s > 3) d.next(); } },
    wish: {
      hint: HINT.wish,
      tick(w, dt, s, d) { w.orbs = 1; w.boy = { look: 0 }; if (s > 0.6) d.speak(null); w.hand = pulse(d, ...LIGHTS[0]); },
      tap(w, p, d) { if (LIGHTS.some(([x, y]) => near(p, x, y, 60))) d.next(); }, act(w, d) { d.next(); },
    },
    // 光里是他要的：父亲认得他，抱住他
    granted: { in(w, d) { d.hit(); }, tick(w, dt, s, d) { w.hope = ramp(s, 0, 1) * (1 - ramp(s, 5.6, 6.3)); if (s > 0.9) d.speak(s < 5.4 ? SAY.know5 : null); w.death = { ...arrived, nod: s > 4.6 ? Math.sin(Math.PI * cl((s - 4.6) / 0.9)) : 0 }; w.look = 1 - ramp(s, 4.4, 5.4); w.hug = ramp(s, 5, 6); if (s > 6.4) d.next(); } },
    memory: {
      hint: HINT.turn,
      tick(w, dt, s, d) { w.mem = ramp(s, 0, 1.2); if (w.auto) w.turn += dt * 0.7; else if (!d.finger && w.turn < 1) w.turn = Math.max(0, w.turn - dt * 0.5); w.turn = cl(w.turn); w.hand = w.mem === 1 && w.turn < 0.15 ? slide(d, [120, 420], [270, 420]) : null; if (w.turn >= 1) d.next(); },
      move(w, p, v) { if (w.mem > 0.8) w.turn += Math.abs(v[0]) / 260; }, act(w) { w.auto = true; },
    },
    seen: { in(w, d) { d.hit('hard'); }, tick(w, dt, s, d) { w.turn = 1; w.mem = 1; if (s > 1.2) d.speak(SAY.mum5); w.iris = 1 - ramp(s, 6, 6.9); if (s > 5.9) d.speak(null); if (s > 7) d.next(); } },
  },
  draw(k, c, w, now, d) {
    const { g, dot, glow, shape } = k;
    draw(k, c, w, now);
    if (w.orbs) lights(k, now, w.orbs, w.hope || d.name === 'memory' || d.name === 'seen' ? 1 : 0);
    if (w.hope > 0) { const r = 138 * ease(w.hope), x = lerp(LIGHTS[0][0], 195, w.hope), y = lerp(LIGHTS[0][1], 352, w.hope); glow(x, y, r * 1.7, 0.6, '255,206,120'); dot(x, y, r, '#f2a25c'); g.save(); shape(() => g.arc(x, y, r, 0, Math.PI * 2)); g.clip(); g.translate(x, y + 96); dot(0, 110, 150, '#a8553c'); c.boy(28, -26, { stand: 1, look: -1 }); c.brahmin(-14, 4, { turn: 1, hold: 1 }); g.restore(); }
    if (w.mem > 0) { const r = lerp(0, 620, ease(w.mem) * ease(w.mem)); g.save(); shape(() => g.arc(148, 560, r, 0, Math.PI * 2)); g.clip(); room(k, now, { stop: 1 }); c.dad(215, 704, { turn: w.turn, stop: 1, tear: d.name === 'seen' ? d.s : 0 }); g.restore(); }
  },
};
export { standing };
