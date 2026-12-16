// 从 door-80-app src/film/ch1/price.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { cl, lerp, mix, ramp } from '../math.js';
import { slide } from '../director.js';
import { HINT, SAY } from './lines.js';

const START = [112, 410], END = [282, 410];
export const price = {
  order: ['offer', 'write', 'sink', 'door', 'push'],
  fresh: () => ({ slide: 0, n: 0, sink: 0, pen: [318, 560], open: 0, shut: false, ring: 0 }),
  phases: {
    offer: { tick(w, dt, s, d) { w.iris = ramp(s, 0.1, 1.2); w.slide = ramp(s, 0.6, 1.5); if (s > 1.4) d.speak(SAY.write3); if (s > 3.4) d.next(); }, tap(w, p, d) { if (w.slide === 1) { w.pen = p; d.next(); } } },
    // 不管手怎么动，写出来的都是那一句
    write: {
      hint: HINT.write,
      tick(w, dt, s, d) { if (s > 1.6) d.speak(null); if (w.auto) { w.n += dt * 0.42; w.pen = [lerp(START[0], END[0], cl(w.n)), START[1] + Math.sin(d.now * 22) * 7]; } w.hand = w.n < 0.05 ? slide(d, [318, 560], START) : null; if (w.n >= 1) d.next(); },
      tap(w, p, d) { w.pen = p; d.hit(); }, move(w, p, v, d) { const was = Math.floor(w.n * 12); w.pen = p; w.n = Math.min(1, w.n + Math.hypot(v[0], v[1]) / 620); if (Math.floor(w.n * 12) > was) d.hit(); }, act(w) { w.auto = true; },
    },
    sink: { in(w, d) { d.speak(null); }, tick(w, dt, s, d) { w.n = 1; w.pen[0] += (334 - w.pen[0]) * dt * 2; w.pen[1] += (600 - w.pen[1]) * dt * 2; w.sink = ramp(s, 1.5, 4.3); w.ring = cl((s - 1.5) / 3.4); if (s > 2 && !w.felt) { w.felt = true; d.hit('hard'); } w.iris = 1 - ramp(s, 5, 5.7); if (s > 5.8) d.next(); } },
    door: { in(w) { w.shut = true; w.sink = 1; w.n = 0; }, tick(w, dt, s, d) { w.iris = ramp(s, 0.1, 1); if (s > 0.8) d.speak(SAY.some3); if (s > 3.2) d.next(); }, tap(w, p, d) { if (w.iris === 1) d.next(); } },
    push: {
      hint: HINT.push,
      tick(w, dt, s, d) { if (s > 1.2) d.speak(null); if (w.auto) w.open += dt * 0.6; else if (!d.finger && w.open < 1) w.open = w.open > 0.45 ? w.open + dt * 0.9 : Math.max(0, w.open - dt * 0.35); /* 推过一半自己会开完 */ w.open = Math.min(1, w.open); if (w.open >= 1) { w.t = (w.t || 0) + dt; w.iris = 1 - ramp(w.t, 0.5, 1.3); if (w.t > 1.4) d.next(); } w.hand = w.open < 0.1 ? slide(d, [250, 470], [130, 470]) : null; },
      tap(w, p, d) { d.hit(); w.open = Math.min(1, w.open + 0.08); }, move(w, p, v) { w.open = Math.min(1, w.open + Math.abs(v[0]) / 190 + Math.abs(v[1]) / 380); }, act(w) { w.auto = true; },
    },
  },
  ink: (w) => (w.shut ? null : { t: SAY.paper3, n: Math.min(1, w.n), sink: w.sink, y: 383 }),
  draw(k, c, w, now) {
    const { g, box, line, shape, at, glow, dot } = k;
    if (!w.shut) {
      box(-60, -60, 520, 920, '#6b4632'); for (let y = -40; y < 840; y += 78) { line([[-60, y], [460, y + 12]], '#5d3b2a', 3); line([[-60, y + 34], [460, y + 40]], '#74503a', 2); } glow(195, 330, 360, 0.3);
      at(195, lerp(-260, 400, w.slide), () => {
        g.rotate(-0.035); box(-142, -158, 292, 330, 'rgba(0,0,0,.22)', 4); box(-146, -166, 292, 330, '#fbf7ee', 4);
        if (w.ring > 0 && w.ring < 1) for (const a of [0, 0.22, 0.44]) { const q = cl((w.ring - a) / 0.5); if (q > 0 && q < 1) k.fade(1 - q, () => shape(() => g.ellipse(0, 10, 20 + q * 118, 6 + q * 44, 0, 0, 7), null, '#b9c6d8', 3)); }
      });
      at(w.pen[0], w.pen[1], () => { g.rotate(0.55); line([[0, 0], [0, -14]], '#e7c9a0', 8); dot(0, 0, 2.5, '#2a2a30'); line([[0, -16], [0, -126]], '#e0a32e', 13); line([[3, -18], [3, -124]], '#c4871c', 3); line([[0, -130], [0, -140]], '#d98080', 13); });
      return;
    }
    const o = w.open; box(-60, -60, 520, 920, '#2a1c18'); for (let x = -40; x < 460; x += 74) line([[x, -60], [x, 620]], '#33231d', 4); box(-60, 640, 520, 260, '#4a3226');
    box(95, 250, 200, 392, '#120d0b', 4); box(107, 262, 176, 380, mix('#100c1c', '#c9755f', o)); if (o > 0) { k.shape(() => { g.moveTo(107, 520); g.quadraticCurveTo(195, 480, 283, 520); g.lineTo(283, 642); g.lineTo(107, 642); g.closePath(); }, mix('#100c1c', '#5b3a66', o)); glow(195, 470, 300, 0.5 * o, '255,180,120'); shape(() => { g.moveTo(107, 642); g.lineTo(283, 642); g.lineTo(350, 840); g.lineTo(40, 840); g.closePath(); }, `rgba(255,190,130,${(0.3 * o).toFixed(3)})`); }
    const ww = lerp(176, 26, o), sk = 20 * o; shape(() => { g.moveTo(107, 262); g.lineTo(107 + ww, 262 + sk); g.lineTo(107 + ww, 642 + sk); g.lineTo(107, 642); g.closePath(); }, '#0b0912'); line([[107 + ww, 262 + sk], [107 + ww, 642 + sk]], '#241d33', 4); dot(107 + ww - 14 * (1 - o * 0.6), 466 + sk, 5, '#e8b04a');
    for (let j = 0; j < 6; j++) { const q = (now * 0.45 + j / 6) % 1; k.fade(Math.sin(q * Math.PI) * 0.6, () => shape(() => { g.moveTo(120 + j * 28, 642); g.quadraticCurveTo(110 + j * 30 + q * 20, 680 + q * 30, 90 + j * 36 + (j - 3) * q * 40, 690 + q * 80); }, null, '#c9c2e6', 3)); }
    c.wei(195, 750, { look: 0, arm: 0 });
  },
};
