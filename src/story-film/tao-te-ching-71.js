// 《道德经》第 71 章的画面：提着灯、照到哪里才看清到哪里的人；以为水很浅就走下去的人；下水以前先补船底裂缝的人；补好的船到了对岸，不肯看的船沉在河中间；上岸以后再把船翻过来看一遍。没有情节，只画经文说的关系。
// 和第 1 到 29、66 到 70 章同一套说法：圣人、照着道做事的人 = 金光点；自以为是的人 = 橙色光点；虚线 = 他以为的样子（第 29 章），死了、沉了的 = 一圈虚线。
// 这一章自己的说法：毛病 = 船底漏水的裂缝，把毛病当作毛病 = 去看它、补它。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, HOT, RED, STRAW, WARM } from './tao-te-ching-30.js';
import { props } from './tao-te-ching-66.js';

export const BEATS = [
  { at: '知道自己有不知道的', set: 'night', dur: 8, p: {} },
  { at: '不知道却自以为知道', set: 'deep', dur: 7.5, p: {} },
  { at: '正因为把这毛病当作毛病', set: 'crack', dur: 7.5, p: {} },
  { at: '圣人没有这毛病', set: 'cross', dur: 8, p: {} },
  { at: '是因为他把这毛病当作毛病', set: 'again', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, moon, path, ring, seg, sky } = K, P = props(K);
  const { bush, calm, dashed, fade, foot, gone, ground, haze, house, lamp, rival, sage, shade, shape, sides, step, tufts } = P;
  /** 补丁：一块木片，四边用麻绳缝在船板上 */
  const mend = (x, y, w, h) => { shape([[x - w / 2, y - h / 2 + 1], [x + w / 2 - 1, y - h / 2 - 1], [x + w / 2 + 1, y + h / 2], [x - w / 2 + 1, y + h / 2 + 1]], '#8d7048', WARM, 1, 1.2); for (let d = -w / 2 + 3; d < w / 2; d += 5) for (const e of [-1, 1]) seg(x + d, y + e * (h / 2 - 2.4), x + d + 1.6, y + e * (h / 2 + 2.6), '240,224,184', 1, 1.2); };
  const hull = () => { g.beginPath(); g.moveTo(-94, -21); g.lineTo(-86, -9); g.quadraticCurveTo(-72, 14, -48, 18); g.lineTo(48, 18); g.quadraticCurveTo(72, 14, 86, -9); g.lineTo(94, -21); g.lineTo(74, -17); g.quadraticCurveTo(0, -11, -74, -17); g.closePath(); };
  /** 木船，船底在 y=18。patch 补了几块 */
  const boat = (x, y, z, rot = 0, patch = [], c = CLAY) => at(x, y, rot, () => { g.scale(z, z); hull(); fill('#5b4534'); g.save(); hull(); g.clip(); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(-90, -12 + n * 8); g.quadraticCurveTo(0, -3 + n * 8, 92, -14 + n * 8); ink(c, 0.5, 1); } for (const [px, py, a] of patch) if (a > 0.01) fade(a, () => mend(px, py, 18, 12)); g.restore(); hull(); ink(c, 1, 1.9); });
  /** 灯照得到的地方以外都是黑的 */
  const dark = (x, y, r) => { const q = g.createRadialGradient(x, y, r * 0.55, x, y, r); q.addColorStop(0, 'rgba(4,7,18,0)'); q.addColorStop(1, 'rgba(4,7,18,0.93)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); };
  return {
    // 灯照到哪里，看清到哪里
    night: ({ s, now, half }) => {
      sky(0.6); hills(196, L, R, 0.9); ground(196, 0.9, '#1c2a4c'); tufts(212, 294, half, 0.6); const X = lerp(74, 206, ramp(s, 0.6, 7)), y = 232; for (const [x, yy, z, n] of [[40, 214, 1, 1], [118, 212, 0.9, 0], [330, 214, 1.2, 1], [-120, 214, 1.2, 1], [540, 216, 1.3, 0]]) (n ? house : bush)(x, yy, z);
      P.well(288, 240, 0.7); for (let n = 0; n < 9; n++) if (78 + n * 16 < X - 12) foot(78 + n * 16, 256 + (n % 2 ? 3 : -3), 0.8, 0, 1); lamp(X + 20, y + 22, 0.9, now, 1); dark(X + 14, y - 10, 122 + 5 * Math.sin(now * 2)); haze(X + 14, y - 10, 70, 0.4, WARM); sage(X, y, 8.5, now); P.gaze(X + 34, y - 8, -0.05, 120, 0.22, GOLD, 0.3);
    },
    // 以为水很浅，其实很深
    deep: ({ s, now }) => {
      sky(); moon(330, 30, 1); hills(148, L, R, 0.8); const B = [[L, 150], [112, 150], [130, 170], [146, 226], [176, 262], [230, 270], [292, 260], [326, 214], [346, 164], [360, 150], [R, 150]]; g.fillStyle = '#28508c'; g.fillRect(110, 162, 254, 130); { const q = g.createLinearGradient(0, 162, 0, 280); q.addColorStop(0, 'rgba(10,18,40,0)'); q.addColorStop(1, 'rgba(8,14,32,0.72)'); g.fillStyle = q; g.fillRect(110, 162, 254, 130); }
      path([...B, [R, 500], [L, 500]]); g.closePath(); fill('#2b2734'); path(B); ink(CLAY, 1, 1.8); for (let n = 0; n < 60; n++) { const x = L + ((n * 89) % (R - L)), y = 164 + ((n * 41) % 124); if (x < 104 || x > 366) { ell(x, y, 4, 2.2); ink(CLAY, 0.32, 0.8); } } house(52, 150, 0.9); for (const x of [-120, 500, 650]) house(x, 150, 1.1);
      seg(124, 162, 347, 162, LAMP, 1, 1.6); for (let n = 0; n < 9; n++) { const x = 136 + ((n * 41 + now * 9) % 180); seg(x, 170 + (n % 3) * 8, x + 20, 170 + (n % 3) * 8, LAMP, 0.5, 1); } dashed(() => { path([[126, 166], [146, 184], [236, 190], [326, 182], [344, 166]]); ink(HOT, 0.95 * ramp(s, 0.1, 1), 2.2); }, [6, 5]);
      const w = ramp(s, 0.4, 2.8), f = ramp(s, 2.8, 6.4), x = lerp(76, 172, w) + 34 * f, y = lerp(lerp(142, 172, ramp(w, 0.45, 1)), 254, f); if (f > 0) for (let n = 0; n < 8; n++) { const u = (now * 0.35 + n / 8) % 1, by = lerp(y - 8, 165, u); if (by > 164) ring(x + Math.sin(u * 9 + n) * 6, by, 1.8 + u * 2.6, LAMP, 0.9 * (1 - u * 0.4) * ramp(f, 0, 0.2), 1.2); } rival(x, y + step(now, 0, w < 1 ? 1 : 0), 7.5, 1 - 0.45 * f); if (f > 0 && f < 0.5) for (const e of [-1, 1]) { g.beginPath(); g.arc(176 + e * 12, 160, 10, e > 0 ? 3.6 : 4.4, e > 0 ? 5 : 5.8); ink(LAMP, 1 - f * 2, 1.6); }
    },
    // 下水以前先看船底，把裂缝补好
    crack: ({ s, now, half }) => {
      sky(); hills(196, L, R, 0.8); calm(196, now, half); path([[L, 222], [120, 220], [260, 228], [350, 250], [420, 300], [L, 300]]); g.closePath(); fill('#1f294e'); path([[L, 222], [120, 220], [260, 228], [350, 250], [420, 300]]); ink(PALE, 1, 1.6); for (const [x, z] of [[-90, 1.2], [-240, 1.2]]) house(x, 226, z); shade(186, 262, 116, 8);
      for (const x of [118, 252]) for (const [y, w, h] of [[262, 25, 24], [239, 21, 20], [220, 17, 17]]) shape([[-w, 0], [-w * 0.94, -h * 0.7], [-w * 0.5, -h], [w * 0.6, -h], [w, -h * 0.5], [w * 0.92, 0]].map(([a, b]) => [x + a, y + b]), '#33406c', LAMP, 1, 1.3); const z = 1.42, bx = 184, by = 178, fix = ramp(s, 3.8, 5.6), see = ramp(s, 0.6, 2.4); boat(bx, by, z, 0, [[-58, -4, 1]]);
      const cx = bx + 8 * z, cy = by + 6 * z; haze(cx, cy, 30, 0.7 * see * (1 - fix), RED); path([[cx - 15, cy - 10], [cx - 7, cy - 3], [cx - 9, cy + 3], [cx + 3, cy + 7], [cx + 1, cy + 14]]); ink('10,10,20', 1, 4.6); path([[cx - 15, cy - 10], [cx - 7, cy - 3], [cx - 9, cy + 3], [cx + 3, cy + 7], [cx + 1, cy + 14]]); ink(RED, see, 1.6);
      for (let n = 0; n < 3; n++) { const u = (now * 0.8 + n / 3) % 1; if (fix < 0.5) { ell(cx + 1, lerp(cy + 18, 260, u * u), 2.6, 4); fill(`rgba(${LAMP},${u < 0.9 ? 1 : 0})`); } } ell(cx + 2, 263, 24 * ramp(s, 0, 3), 4); fill('rgba(80,130,200,0.8)'); if (fix > 0) { const u = 1 - fix; at(lerp(cx - 3, 316, u), lerp(cy + 1, 228, u) - Math.sin(Math.PI * fix) * 14, 0, () => mend(0, 0, 40, 28)); }
      const m = ramp(s, 0.2, 2), b = ramp(s, 2.4, 3.4) - ramp(s, 4, 5.2); sage(lerp(lerp(348, 252, m), 322, b), lerp(232, 226, b), 8.5, now); lamp(286, 254, 0.8, now, 1); if (b < 0.3) P.gaze(252, 226, Math.PI + 0.62, 46, 0.7 * m * (1 - fix), GOLD, 0.3);
    },
    // 补好的到了对岸，不肯看的沉在河中间
    cross: ({ s, now, half }) => {
      sky(); moon(66, 34, 1); hills(150, L, R, 0.8); calm(150, now, half, 2); path([[318, 176], [350, 166], [R, 160], [R, 400], [396, 400], [372, 250], [336, 204]]); g.closePath(); fill('#1f294e'); ink(PALE, 1, 1.6); house(374, 184, 1.1); for (const x of [520, 660]) house(x, 186, 1.2); const go = ramp(s, 0, 7.4), X = lerp(40, 268, go), y = 196 + Math.sin(now * 1.5) * 1.4; for (let n = 0; n < 4; n++) seg(X - 92 - n * 14, y + 16 + n * 1.5, X - 74 - n * 11, y + 16 + n * 1.5, LAMP, 0.75 * (go < 1 ? 1 : 0.3), 1.3); boat(X, y, 0.72, Math.sin(now * 1.3) * 0.015, [[-58, -4, 1], [6, 7, 1]]); g.fillStyle = 'rgba(26,47,89,0.75)'; g.fillRect(X - 66, y + 9, 134, 7); seg(X - 66, y + 9, X + 66, y + 9, LAMP, 0.9, 1.2); sage(X - 4, y - 20, 8, now);
      const sink = ramp(s, 2.4, 6.4), hx = lerp(56, 176, ramp(s, 0, 4.4)), hy = 252 + 30 * sink; g.save(); g.beginPath(); g.rect(L, -400, R - L, 662); g.clip(); boat(hx, hy, 0.76, 0.42 * sink, [], HOT); path([[hx - 6, hy + 2], [hx, hy + 7], [hx - 2, hy + 12]]); ink('10,10,20', 1, 3); g.restore(); seg(hx - 78 - 6 * sink, 262, hx + 78, 262, LAMP, 0.9, 1.3); for (let n = 0; n < 3; n++) { ell(hx, 264 + n * 2, 40 + n * 22 + ((now * 9) % 20), 3 + n * 2.4, 0, 0, Math.PI); ink(LAMP, 0.6 * sink * (1 - n * 0.25), 1.2); } if (sink < 0.97) rival(hx - 6 - 10 * sink, lerp(230, 256, sink), 7); else gone(hx - 16, 252, 8);
    },
    // 上了岸，把船翻过来再看一遍
    again: ({ s, now, half }) => {
      sky(); moon(330, 30, 1); hills(192, L, R, 0.8); calm(192, now, half); path([[L, 216], [40, 214], [200, 220], [R, 216], [R, 400], [L, 400]]); g.closePath(); fill('#1f294e'); ink(PALE, 1, 1.6); tufts(236, 296, half); for (const [x, z] of [[-100, 1.2], [510, 1.2], [650, 1.2]]) house(x, 224, z); const t = ramp(s, 0.2, 2.2), look = ramp(s, 2.4, 5), fix = ramp(s, 5, 6.6); shade(190, 238, 124, 8);
      const old = [[-58, -4, 1], [6, 7, 1], [48, 0, 1]]; at(190, lerp(202, 206, t) - Math.sin(Math.PI * t) * 34, Math.PI * t, () => { boat(0, 0, 1.36, 0, old); const C = [[-34, -4], [-28, 3], [-32, 8], [-24, 14]].map(([x, y]) => [x * 1.36, y * 1.36]); if (fix < 1) { path(C); ink('10,10,20', 1, 4); path(C); ink(RED, ramp(look, 0.6, 1), 1.5); } if (fix > 0) fade(fix, () => mend(-40, 7, 28, 24)); });
      const X = lerp(lerp(40, 60, t), 244, look), Y = 262 - 4 * Math.sin(Math.PI * look); haze(X, Y, 60, 0.5, WARM); sage(X, Y - 4, 8.5, now); lamp(X + 26, Y + 12, 0.8, now, 1); if (t > 0.98) P.gaze(X, Y - 6, -1.35, 40, 0.8, GOLD, 0.45);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
