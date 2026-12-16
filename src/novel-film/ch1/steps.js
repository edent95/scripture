// 从 door-80-app src/film/ch1/steps.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { cl, ease, lerp, near, ramp } from '../math.js';
import { slide } from '../director.js';
import { draw, fresh, HANDS, HIS } from './court.js';
import { HINT, SAY } from './lines.js';

/** 第四场：递饼干 → 跟着脚印走回他家 → 替他拉爸爸的衣服 */
export const steps = {
  wide: 1100, // 背景画得很宽，镜头可以拉远
  order: ['in', 'give', 'refuse', 'follow', 'watch', 'rage', 'back'],
  fresh: () => ({ ...fresh(), wx: -40, vx: 0, tug: 0, tugAt: -9 }),
  phases: {
    in: { tick(w, dt, s, d) { w.iris = ramp(s, 0.4, 2.6); const k = cl((s - 1.2) / 2.8); w.wx = lerp(-40, 112, k); w.walk = k > 0 && k < 1 ? s : 0; if (s > 4.3) d.next(); } },
    give: {
      hint: HINT.give,
      in(w) { w.wx = 112; w.walk = 0; w.crack = [...HANDS]; w.grab = false; },
      tick(w, dt, s, d) { w.arm = ramp(s, 0, 0.5); if (!w.grab) for (const i of [0, 1]) w.crack[i] += (HANDS[i] - w.crack[i]) * Math.min(1, dt * 9); w.boy = { look: -0.5 * ramp(s, 0.2, 0.8) }; if (!w.grab) w.hand = slide(d, HANDS, [HIS[0], HIS[1] + 10]); },
      tap(w, p, d) { if (near(p, ...w.crack, 80)) { w.grab = true; d.hit(); } },
      move(w, p, v, d) { if (w.grab) { w.crack = [p[0], p[1] - 6]; if (near(p, 258, 560, 55)) d.next(); } },
      up(w) { w.grab = false; }, act(w, d) { d.next(); },
    },
    refuse: {
      in(w, d) { w.from = [...(w.crack || HIS)]; d.hit(); },
      tick(w, dt, s, d) {
        const a = ramp(s, 0, 0.5), b = ramp(s, 2.4, 3.2); w.crack = s > 3.3 ? null : [0, 1].map((i) => lerp(lerp(w.from[i], HIS[i], a), HANDS[i], b)); w.arm = 1 - ramp(s, 3.1, 3.6);
        const shake = s > 1.2 && s < 2.4 ? Math.sin((s - 1.2) * 10.5) * 0.9 : 0; w.boy = { down: ramp(s, 0.5, 0.9) * (1 - ramp(s, 1.1, 1.5)), look: shake - ramp(s, 3, 3.5) * (1 - ramp(s, 4.7, 5.1)), rise: ramp(s, 3, 3.5) * (1 - ramp(s, 4.7, 5.1)) };
        if (s > 4.7) { w.boy.down = ramp(s, 4.9, 5.4); w.trail = ramp(s, 5, 7); } w.lamps = ramp(s, 3.2, 4); w.look = s > 5.2 ? lerp(1, -1, ramp(s, 5.6, 6.2)) : 1; if (s > 6.3) d.next();
      },
    },
    follow: {
      hint: HINT.trail,
      tick(w, dt, s, d) {
        w.trail = 1; w.boy = { down: 0.6 }; const t = d.finger ? (d.finger[0] < 195 ? -1 : 1) : w.auto ? -1 : 0; w.vx = lerp(w.vx || 0, t * 235, Math.min(1, dt * 8)); w.wx = Math.min(112, w.wx + w.vx * dt); w.walk = Math.abs(w.vx) > 25 ? d.now : 0; if (Math.abs(w.vx) > 25) w.look = Math.sign(w.vx);
        w.cam += (Math.min(0, w.wx - 255) - w.cam) * Math.min(1, dt * 3.5); if (w.wx > 60) w.hand = slide(d, [150, 730], [40, 730]); if (w.wx < -690) d.next();
      },
      act(w) { w.auto = true; },
    },
    watch: {
      hint: HINT.tug,
      in(w) { w.walk = 0; w.look = -1; w.tug = 0; w.tugAt = -9; },
      tick(w, dt, s, d) {
        w.cam += (-992 - w.cam) * Math.min(1, dt * 3.5); const a = s - w.tugAt; w.lad = { look: -1, tug: a < 1.5 ? ramp(a, 0, 0.18) * (1 - ramp(a, 1, 1.5)) : 0 }; w.brahmin = { twitch: a < 1.4 ? Math.sin(a * 14) * (1 - a / 1.4) * w.tug * 0.7 : 0 };
        if (a > 2.2) d.speak(null); if (w.tug >= 3 && a > 1.25) d.next(); if (a > 1.6 && w.cam < -960) w.hand = slide(d, [162, 640], [176, 640], 0.8);
      },
      tap(w, p, d) { if (w.tug < 3 && d.s - w.tugAt > 0.75 && d.s > 0.5) { w.tug++; w.tugAt = d.s; d.hit(); d.speak(SAY.who4); } }, act(w, d) { this.tap(w, null, d); },
    },
    rage: { in(w, d) { w.cam = -992; d.hit('hard'); }, tick(w, dt, s, d) { w.brahmin = { turn: ramp(s, 0, 0.35) }; w.shadow = ramp(s, 0.15, 0.8); w.lad = { look: -1 }; w.shake = s > 0.3 && s < 1; w.night = 0.5 * w.shadow; if (s > 0.3) d.speak(SAY.death4, 'loud'); w.iris = 1 - ramp(s, 2.9, 3.5); if (s > 3.6) d.next(); } },
    back: {
      in(w, d) { Object.assign(w, { cam: 0, wx: 148, sit: 1, walk: 0, look: 1, shadow: 0, night: 0, trail: 0, shake: false, brahmin: {}, boy: {} }); d.speak(null); },
      tick(w, dt, s, d) { w.iris = s < 6 ? ramp(s, 0.1, 1.3) : 1 - ramp(s, 6.2, 7); w.lamps = 1 + ramp(s, 1, 1.8); w.boy = { look: -ramp(s, 3.4, 4) }; w.marks = Array.from({ length: 9 }, (_, i) => { const a = cl((s - 1.4 - i * 0.2) / 0.5), row = Math.floor(i / 3); return [92 + (i % 3) * 56 + (row % 2) * 14, 470 - row * 48, (17 - row * 1.5) * ease(a)]; }); if (s > 3.5) d.speak(s < 6.2 ? SAY.nine4 : null); if (s > 7.1) d.next(); },
    },
  },
  draw: (k, c, w, now) => draw(k, c, w, now),
};
