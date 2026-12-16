// 从 door-80-app src/film/ch1/kitchen.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { cl, ease, lerp, ramp } from '../math.js';
import { pulse } from '../director.js';
import { HINT, SAY } from './lines.js';

/** 厨房的墙、窗、灯；第五场的回忆也用这一间 */
export function room(k, now, { stop = 0, off = false, night = 0, noCal = false } = {}) {
  const { g, box, line, glow, shape, arch, at } = k;
  box(-60, -60, 520, 720, '#2f6670'); for (let y = 380; y < 640; y += 36) line([[-60, y], [460, y]], '#3b7680', 2); for (let x = -40; x < 460; x += 44) line([[x, 380], [x, 640]], '#3b7680', 2);
  box(-60, 640, 520, 300, '#7c4f38'); for (let x = -40; x < 460; x += 70) line([[x, 640], [x - 50, 800]], '#6b4230', 2);
  arch(26, 170, 122, 160, '#0d1830'); shape(() => { for (let i = 0; i < 14; i++) { const x = 34 + ((i * 37) % 106), y = 196 + ((i * 53 + now * 190) % 120); g.moveTo(x, y); g.lineTo(x - 3, y + 13); } }, null, 'rgba(170,196,235,.6)', 1.6);
  line([[87, 170], [87, 330]], '#e9dccb', 4); line([[26, 258], [148, 258]], '#e9dccb', 4); box(16, 328, 142, 10, '#e9dccb', 3);
  for (const [a, b] of [[-10, -46], [-3, -56], [4, -50], [11, -42], [0, -38]]) line([[58, 318], [58 + a, 318 + b]], '#8fbf5a', 3); box(46, 310, 24, 18, '#b8643f', 3);
  if (!noCal) at(196, 196, () => { box(0, 0, 84, 108, '#fbf5ea', 3); box(0, 0, 84, 20, '#c23b2e', 3); for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { box(7 + c * 15, 29 + r * 19, 11, 13, '#e4dccd', 1); if ((r * 5 + c) % 3) line([[9 + c * 15, 36 + r * 19], [15 + c * 15, 36 + r * 19]], '#4a63a0', 1.6); } });
  line([[195, -60], [195, 20]], '#20333a', 3); shape(() => { g.moveTo(165, 46); g.quadraticCurveTo(195, 4, 225, 46); g.closePath(); }, '#d7483c'); glow(195, 100, 300, 0.34, '255,214,140');
  box(168, 498, 300, 18, '#d9cbb6', 3); box(176, 516, 290, 124, '#a8785a'); line([[250, 520], [250, 640]], '#8f6348', 3);
  line([[338, 498], [338, 440], [318, 440], [318, 456]], '#c7d2d6', 7);
  if (night) box(-60, -60, 520, 1000, `rgba(20,14,40,${night})`);
  if (off) return;
  const wob = Math.sin(now * 30) * 1.2; line([[318, 460], [318 + wob, 500]], 'rgba(190,228,245,.9)', 4 + stop);
}
export const kitchen = {
  order: ['in', 'ask', 'more', 'last', 'stop', 'leave'],
  fresh: () => ({ n: 0, askAt: -9, dad: { turn: 0, stop: 0, look: 0 }, wx: 96, walk: 0, look: 1, marks: 0, fall: 0, arm: 0 }),
  phases: {
    in: { tick(w, dt, s, d) { w.iris = ramp(s, 0.2, 1.6); if (s > 1.7) d.next(); } },
    ask: {
      hint: HINT.ask,
      tick(w, dt, s, d) {
        const a = s - w.askAt; w.arm = a < 1 ? 0.6 * Math.sin(Math.PI * cl(a)) : 0;
        w.hand = a > 2 ? pulse(d, 262, 590) : null;
        if (w.n >= 3 && a > 1.7) d.to('more'); else if (a > 2.4) d.speak(null);
      },
      tap(w, p, d) { if (w.n < 3 && d.s - w.askAt > 1.1) { w.n++; w.marks = w.n; w.askAt = d.s; d.hit(); d.speak(SAY.where1); } },
      act(w, d) { this.tap(w, null, d); },
    },
    // 问多了，大人就只剩背影：四到八次自己跑过去，第九次再交回给你
    more: { in(w, d) { d.speak(null); }, tick(w, dt, s, d) { const n = Math.min(8, 3 + Math.floor(s / 0.34)); if (n > w.marks) d.hit(); w.marks = n; w.n = n; w.askAt = -9; w.arm = 0.4 * Math.abs(Math.sin(s * 9)) * (n < 8 ? 1 : 0); if (s > 2.4) d.next(); } },
    last: { hint: HINT.ask, tick(w, dt, s, d) { w.hand = pulse(d, 262, 590); }, tap(w, p, d) { w.marks = 9; w.n = 9; d.hit(); d.speak(SAY.where1); d.next(); }, act(w, d) { this.tap(w, null, d); } },
    stop: { tick(w, dt, s, d) { w.dad.stop = ramp(s, 0.5, 0.9); if (s > 1) d.speak(null); if (s > 1.9) { d.speak(SAY.away1); w.fall = cl((s - 2) / 0.9); if (!w.hitOnce) { w.hitOnce = true; d.hit('hard'); } } w.look = 1 - ramp(s, 3.6, 4.4) * 0.6; if (s > 5.4) d.next(); } },
    leave: { in(w, d) { d.speak(null); }, tick(w, dt, s, d) { w.look = -1; w.wx = 96 - Math.max(0, s - 0.3) * 95; w.walk = s > 0.3 ? s : 0; w.dad.look = -1.4 * ramp(s, 2.2, 3); w.dad.stop = 1; w.iris = 1 - ramp(s, 4.2, 5); if (s > 5.1) d.next(); } },
  },
  draw(k, c, w, now, d) {
    room(k, now, { stop: w.dad.stop });
    const { question, bubble, shape, g, line, box } = k;
    c.dad(268, 702, { ...w.dad, scrub: now });
    for (let i = 0; i < Math.min(w.marks, 9); i++) {
      const fresh = i === w.marks - 1 && d.s - w.askAt < 0.8 && w.n <= 3 ? ease((d.s - w.askAt) / 0.7) : 1, a = -2.75 + i * 0.3, tx = 268 + Math.cos(a) * 92, ty = 530 + Math.sin(a) * 78;
      question(lerp(120, tx, fresh), lerp(620, ty, fresh) + w.fall * w.fall * (700 - ty) + (w.fall ? 0 : Math.sin(now * 2 + i) * 3), 14);
    }
    c.wei(w.wx, 716, { look: w.look, walk: w.walk, arm: w.arm });
    const a = d.s - w.askAt;
    if (d.name === 'ask' && (w.n === 1 || w.n === 2)) bubble(312, 398, 50 * ramp(a, 0.7, 1.1), 1 - ramp(a, 2.6, 3), () => {
      if (w.n === 1) { shape(() => { g.arc(-14, 4, 13, 0, 7); }, '#9dc4e6'); shape(() => g.arc(4, -5, 17, 0, 7), '#9dc4e6'); shape(() => g.arc(19, 5, 11, 0, 7), '#9dc4e6'); box(-16, 4, 36, 13, '#9dc4e6', 6); }
      else { line([[-14, 26], [-14, -26]], '#8a5a3c', 4); for (let y = -22; y < 26; y += 11) line([[-14, y], [-6, y]], '#8a5a3c', 3); line([[12, 24], [12, -18]], '#d7483c', 5); line([[2, -8], [12, -20], [22, -8]], '#d7483c', 5); }
    });
  },
};
