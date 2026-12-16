// 从 door-80-app src/film/ch1/question.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { cl, ease, lerp, near, ramp } from '../math.js';
import { pulse } from '../director.js';
import { draw, fresh } from './court.js';
import { HINT, SAY } from './lines.js';
import { LIGHTS, lights, standing } from './wishes.js';

const BRICKS = Array.from({ length: 13 }, (_, i) => { const row = i < 5 ? 0 : i < 9 ? 1 : i < 12 ? 2 : 3, n = i - [0, 5, 9, 12][row]; return [150 + row * 11 + n * 23, 742 - row * 13]; });
/** 第六场：祭火、断掉的第三个问题、林未站起来替他问完 */
export const question = {
  wide: 1100, // 背景画得很宽，镜头可以拉远
  order: ['in', 'second', 'build', 'third', 'cut', 'stand', 'ask'],
  fresh: () => ({ ...fresh(), ...standing, show: 1, gone: 1, bricks: 0, fire: 0, held: 0 }),
  phases: {
    in: { tick(w, dt, s, d) { w.iris = ramp(s, 0.1, 1.2); if (s > 1.2) d.next(); } },
    second: { hint: HINT.second, tick(w, dt, s, d) { w.hand = pulse(d, ...LIGHTS[1]); }, tap(w, p, d) { if (near(p, ...LIGHTS[1], 75) || near(p, ...LIGHTS[2], 55)) d.next(); }, act(w, d) { d.next(); } },
    build: { in(w, d) { w.gone = 2; d.hit(); }, tick(w, dt, s, d) { const was = Math.floor(w.bricks); w.bricks = Math.min(13, s * 5.2); if (Math.floor(w.bricks) > was) d.hit(); w.fire = ramp(s, 2.8, 3.6); w.boy = { look: -0.4, down: 0.4 * (1 - w.fire) }; if (s > 3.4) d.speak(s < 6.8 ? SAY.fire6 : null); if (s > 7) d.next(); } },
    third: { hint: HINT.third, tick(w, dt, s, d) { w.boy = { look: -ramp(s, 0.2, 0.8) }; w.look = 1; w.hand = pulse(d, ...LIGHTS[2]); }, tap(w, p, d) { if (near(p, ...LIGHTS[2], 85)) d.next(); }, act(w, d) { d.next(); } },
    cut: { in(w, d) { w.gone = 3; d.hit(); }, tick(w, dt, s, d) { w.boy = { look: 0.6, rise: 1 }; if (s > 0.6 && s < 5) d.speak(SAY.doubt6, s > 4.2 ? 'fading' : undefined); if (s >= 5) d.speak(null); if (s > 4.6) { w.white = 0.62 * ramp(s, 4.6, 8.4); w.lit = 10 * (1 - ramp(s, 5, 8)); w.warm = 1 - ramp(s, 6, 8.2); w.lamps = 3 * (1 - ramp(s, 4.8, 6.6)); w.fire = 1 - ramp(s, 5.4, 6.8); } if (s > 5.4) w.look = -0.2; if (s > 8.4) d.next(); } },
    stand: {
      hint: HINT.finish,
      tick(w, dt, s, d) { const hold = d.finger || w.auto; w.held = cl(w.held + (hold ? dt / 2 : -dt * 0.7)); w.white = Math.min(1, 0.62 + s * 0.012); w.sit = 1 - ramp(w.held, 0.05, 0.45); w.wy = lerp(0, 92, 1 - w.sit); w.wx = lerp(148, 196, ramp(w.held, 0.4, 0.9)); w.up = ramp(w.held, 0.7, 1) * 0.4; w.look = 1; w.hand = w.held < 0.05 ? pulse(d, 160, 560) : null; w.boy = { look: -ramp(w.held, 0.2, 0.5), rise: 1 }; if (w.held >= 1) d.next(); },
      tap(w, p, d) { d.hit(); }, act(w) { w.auto = true; },
    },
    ask: { in(w, d) { w.stop = w.white; d.hit('hard'); }, tick(w, dt, s, d) { w.sit = 0; w.wy = 92; w.wx = 196; w.look = 1; w.white = w.stop * (1 - 0.35 * ramp(s, 1.2, 3)); d.speak(s < 5 ? SAY.now6 : null, 'loud'); w.death = { ...standing.death, bow: 0.28 * ramp(s, 2.6, 4) }; w.iris = 1 - ramp(s, 5.4, 6.4); if (s > 6.5) d.next(); } },
  },
  draw(k, c, w, now) {
    draw(k, c, w, now, () => {
      const n = Math.floor(w.bricks); for (let i = 0; i < n; i++) { const a = ease((w.bricks - i) / 1.2), [x, y] = BRICKS[i]; k.box(x, y - (1 - a) * 60, 21, 11, i % 2 ? '#c46a48' : '#a8553c', 2); }
      if (w.fire > 0) { k.glow(206, 676, 170, 0.6 * w.fire, '255,150,70'); k.flame(206, 704, 62 * w.fire, now, '#ff8a3c'); k.flame(206, 703, 36 * w.fire, now, '#ffe0a3'); }
    });
    lights(k, now, w.show, w.gone);
  },
};
