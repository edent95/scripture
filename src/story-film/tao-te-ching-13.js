// 《道德经》第 13 章的画面：得宠和受辱一样让人心惊，祸患都落在身体上，像爱惜身体那样爱惜天下的人接过天下。没有情节，只画经文说的关系。
// 和第 1 到 12 章同一套说法：照着道做事的人（和说话的「我」）是金光，别人是蓝白光；被抬高、被看中 = 从上面照下来的一束暖白光（第 3 章）；心被搅动 = 橙色（第 3 章）；祸患 = 红色的尖刺（第 9 章）；身体 = 蓝白线（第 10 章）。
// 这一章自己的说法：心惊 = 围着那点光的一圈橙色锯齿，得宠受辱都是同一圈；身体 = 光外面的一层蓝白圆壳；天下 = 海中间的一块地（古人说四海之内），爱惜天下 = 那层壳张开，把整块地都护在里面。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '受辱，是丢了脸面', set: 'both', dur: 7, p: { on: 1 } },
  { at: '重视大祸患就像', set: 'scale', dur: 6.5, p: { even: 1 } },
  { at: '得宠本是卑下的事', set: 'grace', dur: 6, p: { rope: 1, tug: 1 } },
  { at: '得到它让人心惊', set: 'grace', dur: 6.5, p: { rope: 1, up: 1, beam: 1, jolt: 1 } },
  { at: '失去它也让人心惊', set: 'grace', dur: 6.5, p: { rope: 0.35, up: 0, beam: 0, jolt: 1, dull: 1 } },
  { at: '这就叫得宠和受辱', set: 'wave', dur: 8, p: { on: 1 } },
  { at: '是因为我有这个身体', set: 'body', dur: 7, p: { hit: 1 } },
  { at: '等到我没有身体了', set: 'body', dur: 8, p: { hit: 1, gone: 1 } },
  { at: '那样去看重天下的人', set: 'land', dur: 7.5, p: { wide: 1 } },
  { at: '把天下寄放给他', set: 'keep', dur: 7.5, p: { pass: 1 } },
  { at: '那样去爱惜天下的人', set: 'warm', dur: 8, p: { lit: 1 } },
  { at: '把天下托付给他', set: 'trust', dur: 8, p: { big: 1 } },
];
const START = { both: { on: 0 }, scale: { even: 0 }, grace: { tug: 0, rope: 0, up: 0, beam: 0, jolt: 0, dull: 0 }, wave: { on: 0 }, body: { hit: 0, gone: 0 }, land: { wide: 0 }, keep: { pass: 0 }, warm: { lit: 0 }, trust: { big: 0 } };

const BODY = '#18233f', LAND = '#111a33', WOOD = '#26345a', LEAF = '150,206,186', WARM = '240,168,112', FAIR = '255,240,212', RED = '236,104,88';

const TUFTS = (() => { const q = seeded(1301); return Array.from({ length: 150 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
const CROWD = (() => { const q = seeded(1319), out = []; for (let n = 0; n < 74; n++) { const x = L + q() * (R - L), v = q(); out.push([x, v, q() * TAU]); } return out.filter(([x]) => Math.abs(x - 200) > 52).sort((a, b) => a[1] - b[1]); })();
const HOMES = (() => { const q = seeded(1327), out = []; for (let x = L + 20; x < R; x += 46 + q() * 34) out.push([x, 0.75 + q() * 0.4, q()]); return out; })();
// 尖刺：[从哪个方向来, 偏多少, 先后, 长短]
const THORNS = (() => { const q = seeded(1361); return Array.from({ length: 13 }, (_, n) => [(n / 13) * TAU + (q() - 0.5) * 0.3, (q() - 0.5) * 34, q(), 34 + q() * 16]); })();
const MOTES = (() => { const q = seeded(1367); return Array.from({ length: 90 }, (_, n) => [(n / 90) * TAU, q(), q() * TAU]); })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, path, ring, seg, sky, water } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.3 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35, skip = () => false) => { for (const [x, v, h] of TUFTS) { const y = lerp(y0, y1, v); if (Math.abs(x - 200) > half + 10 || skip(x, y)) continue; for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  /** 一个人：hot 0 是蓝白，1 是橙；dull 越大越暗 */
  const folk = (x, y, hot = 0, r = 5.5, dull = 0) => { const a = 1 - dull * 0.45; light(x, y, r, LAMP, (1 - cl(hot)) * a); light(x, y, r, WARM, cl(hot) * a); };
  const beam = (x, y, w, a) => { if (a <= 0.01) return; path([[x - 8, -190], [x + 8, -190], [x + w, y], [x - w, y]]); g.closePath(); const q = g.createLinearGradient(0, -150, 0, y); q.addColorStop(0, `rgba(${FAIR},0.04)`); q.addColorStop(1, `rgba(${FAIR},${0.42 * a})`); g.fillStyle = q; g.fill(); };
  /** 心惊：一圈抖着的锯齿，外面再迸出短线 */
  const startle = (x, y, r, a, now) => {
    if (a <= 0.01) return;
    const N = 26, j = 1 + 0.07 * Math.sin(now * 13), pts = [];
    for (let n = 0; n <= N; n++) { const t = ((n % N) / N) * TAU, q = r * (n % 2 ? 1.34 : 0.94) * j * (1 + 0.07 * Math.sin((n % N) * 2.4 + now * 9)); pts.push([x + Math.cos(t) * q, y + Math.sin(t) * q]); }
    haze(x, y, r * 2.6, 0.42 * a, WARM); path(pts); ink(WARM, a, 1.7);
    for (let n = 0; n < 13; n++) { const t = ((n + 0.5) / 13) * TAU, q = r * (1.62 + 0.1 * Math.sin(now * 11 + n * 2)); seg(x + Math.cos(t) * q, y + Math.sin(t) * q, x + Math.cos(t) * (q + r * 0.42), y + Math.sin(t) * (q + r * 0.42), WARM, 0.85 * a, 1.2); }
  };
  /** 身体：光外面的一层壳 */
  const shell = (x, y, r, a = 1, w = 1.8) => { if (a <= 0.01) return; g.beginPath(); g.arc(x, y, r, 0, TAU); g.globalAlpha = 0.16 * a; fill(`rgb(${LAMP})`); g.globalAlpha = 1; ring(x, y, r, LAMP, a, w); ring(x, y, r * 0.9, PALE, 0.5 * a, 0.8); for (let n = 0; n < 40; n++) { const t = (n / 40) * TAU; seg(x + Math.cos(t) * r * 0.9, y + Math.sin(t) * r * 0.9, x + Math.cos(t + 0.06) * r, y + Math.sin(t + 0.06) * r, PALE, 0.45 * a, 0.7); } };
  /** 一根尖刺，尖头在 (x, y)，朝 dir 扎 */
  const thorn = (x, y, dir, len, a) => { if (a <= 0.01) return; at(x, y, dir, () => { path([[0, 0], [-len, -4.4], [-len * 0.86, 0], [-len, 4.4]]); g.closePath(); g.globalAlpha = a; fill('#6a2a30'); g.globalAlpha = 1; ink(RED, a, 1.3); seg(-2, 0, -len * 0.86, 0, RED, 0.6 * a, 0.7); }); };
  const tree = (x, y, z, lean = 0, leaf = 0.9) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(0, -12, lean * 6, -24); ink(PALE, 0.9, 2); for (const [a, b, r] of [[-8, -26, 8], [8, -27, 8], [0, -36, 11]]) { ell(a + lean * (6 + (-b - 20) * 0.4), b, r, r * 0.92); fill('#1f4250'); ink(LEAF, leaf, 1); g.beginPath(); g.arc(a + lean * (6 + (-b - 20) * 0.4), b, r * 0.6, 0.2, 1.9); ink(LEAF, leaf * 0.5, 0.7); } });
  const house = (x, y, z, lit) => at(x, y, 0, () => {
    g.scale(z, z); if (lit > 0.01) haze(0, -9, 32, 0.6 * lit);
    g.beginPath(); g.rect(-13, -17, 26, 17); fill('#222d4a'); ink(PALE, 0.9, 1.1); for (const y of [-12.5, -4]) seg(-11, y, 11, y, PALE, 0.2, 0.5);
    path([[-18, -16], [-10, -28], [10, -28], [18, -16]]); g.closePath(); fill('#17223f'); ink(PALE, 0.95, 1.2); for (let n = -3; n <= 3; n++) seg(n * 3, -27, n * 5, -17, PALE, 0.35, 0.6);
    for (const [wx, w, h] of [[-7, 5.5, 6], [6, 7, 11]]) { g.beginPath(); g.rect(wx - w / 2, h > 8 ? -h : -13, w, h); fill('#080d1c'); if (lit > 0.01) { g.globalAlpha = cl(lit); fill('#ffdc92'); g.globalAlpha = 1; } ink(GOLD, 0.45 + 0.5 * lit, 0.8); }
  });
  /** 天下：一块地，底线在 y=0，半宽 104。lit(n) 第 n 间屋子的灯，lean 被风吹得多歪 */
  const isle = (now, lit, lean = 0) => {
    const lw = Math.sin(now * 0.9) * 0.05;
    for (const [cx, w, h] of [[-46, 52, 62], [40, 50, 50], [0, 46, 38]]) { const side = (k) => [cx + (k - 0.5) * 2 * w, -8 - h * Math.sin(Math.PI * k) ** 1.5]; const pts = Array.from({ length: 25 }, (_, n) => side(n / 24)); path(pts); g.closePath(); fill('#1b2a50'); path(pts); ink(PALE, 0.8, 1.1); for (let n = 1; n < 6; n++) { const k = 0.5 + n * 0.055, [a, b] = side(k); seg(a, b, a + 7 + n * 1.5, Math.min(-8, b + 17), PALE, 0.35, 0.6); } }
    g.beginPath(); g.moveTo(-106, 9); g.bezierCurveTo(-92, -13, -50, -12, 0, -11); g.bezierCurveTo(50, -12, 92, -13, 106, 9); g.bezierCurveTo(70, 24, -70, 24, -106, 9); g.closePath(); fill('#1d3345'); ink(LEAF, 0.8, 1.3);
    for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(0, 1 + n * 5, 92 - n * 14, 8, 0, 0.3, Math.PI - 0.3); ink(LEAF, 0.24, 0.6); }
    for (const [x, y, z] of [[-86, -2, 0.62], [-40, -7, 0.7], [16, -7, 0.62], [84, -2, 0.66]]) tree(x, y, z, lean + lw);
    [[-64, 0, 0.8], [-13, 1, 0.9], [38, -1, 0.82], [63, 3, 0.72]].forEach(([x, y, z], n) => house(x, y, z, lit(n)));
    for (const [x, y] of [[-42, 7], [6, 9], [22, 5], [80, 7]]) light(x, y, 2.2, LAMP, 0.95);
  };
  /** 捧在手里的天下：一个圆，里面是海和那块地 */
  const world = (x, y, r, now, lit) => {
    haze(x, y, r * 1.7, 0.4); g.save(); ell(x, y, r, r); g.clip(); g.fillStyle = '#14203f'; g.fillRect(x - r, y - r, r * 2, r * 2);
    for (let n = 0; n < 9; n++) { ell(x + Math.cos(n * 2.4) * r * 0.75, y - r * (0.25 + 0.6 * ((n * 0.37) % 1)), 0.9, 0.9); fill(`rgba(${LAMP},0.8)`); }
    const z = r / 116, y0 = y + r * 0.3; g.fillStyle = '#10203f'; g.fillRect(x - r, y0, r * 2, r); seg(x - r, y0, x + r, y0, PALE, 0.7, 0.9);
    at(x, y0, 0, () => { g.scale(z, z); isle(now, () => lit); });
    for (let k = 1; k < 5; k++) { const pts = []; for (let q = -r; q <= r; q += r / 14) pts.push([x + q, y0 + r * (0.12 + k * 0.12) + Math.sin(q * 9 / r + now * 1.2 + k) * r * 0.015]); path(pts); ink(PALE, 0.42, 0.8); }
    g.restore(); ring(x, y, r, LAMP, 1, 1.8); ring(x, y, r * 0.95, PALE, 0.4, 0.7);
  };
  /** 捧着：下面一道金弧，连到那个人 */
  const cup = (x, y, r, px, py, a, now) => { if (a <= 0.01) return; for (const [d, w, c] of [[7, 2.6, 1], [12, 1, 0.5]]) { g.beginPath(); g.arc(x, y, r + d, Math.PI * 0.14, Math.PI * 0.86); ink(GOLD, a * c, w); } for (const e of [-1, 1]) { const t = Math.PI / 2 - e * 0.62; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + e * r * 0.4, py - 2, x + Math.cos(t) * (r + 7), y + Math.sin(t) * (r + 7)); ink(GOLD, a * 0.85, 1.4); } };
  const self = (x, y, r, now, sh = 1) => { haze(x, y, r * 7, 0.55); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1); if (sh) ring(x, y, r * 2.4, LAMP, 0.95 * sh, 1.6); };
  /** 风绕过一个圆：离圆心 x 远、原本高 d 的那条线，被推到多高 */
  const around = (x, d, r) => { const e = d < 0 ? -1 : 1, m = Math.abs(d); let lo = Math.sqrt(Math.max(0, r * r - x * x)), hi = m + r; for (let k = 0; k < 14; k++) { const y = (lo + hi) / 2; if (y * (1 - (r * r) / (x * x + y * y || 1)) < m) lo = y; else hi = y; } return e * hi; };
  const crowd = (y0, half, now, gap = 52) => { for (const [x, v, t] of CROWD) { if (Math.abs(x - 200) > half + 20 || Math.abs(x - 200) < gap) continue; folk(x, lerp(y0, y0 + 44, v) + Math.sin(now * 0.9 + t) * 0.7, 0, lerp(2.8, 4.6, v)); } };

  return {
    // 左边被抬上高台，右边掉在坑里：那一圈心惊一模一样
    both({ s, now, p, half }) {
      const H = 206, A = [112, H - 76], B = [288, H + 36], a = ramp(s, 0.7, 2.2), b = ramp(s, 2.4, 4); sky(0.9); hills(H, L, R, 0.8); ground(H);
      tufts(H + 12, 296, half, 0.35, (x) => Math.abs(x - 288) < 56);
      beam(A[0], H - 66, 34, a);
      for (let n = 0; n < 4; n++) { const w = 82 - n * 13, y = H - n * 16; g.beginPath(); g.rect(A[0] - w / 2, y - 16, w, 16); fill(WOOD); ink(LAMP, 0.85, 1.2); for (let q = 6; q < w - 3; q += 9) seg(A[0] - w / 2 + q, y - 12, A[0] - w / 2 + q, y - 4, PALE, 0.3, 0.6); }
      path([[240, H], [251, H + 56], [325, H + 56], [336, H]]); fill('#070b18'); ink(PALE, 0.95, 1.4); for (let n = 1; n < 5; n++) for (const e of [-1, 1]) seg(288 + e * (48 - n * 2.4), H + n * 11, 288 + e * (54 - n * 2), H + n * 11 + 4, PALE, 0.4, 0.8);
      seg(240, H, 336, H, '7,11,24', 1, 2.4);
      for (const [x, y] of [[44, H + 20], [66, H + 33], [150, H + 26], [174, H + 14], [226, H - 6], [349, H - 5], [366, H + 2], [-60, H + 22], [-130, H + 34], [-220, H + 18], [-310, H + 30], [450, H + 24], [530, H + 14], [610, H + 32], [720, H + 20]]) folk(x, y, 0, 3.6);
      startle(A[0], A[1], 14, a, now); folk(A[0], A[1], a, 6.5); startle(B[0], B[1], 14, b, now); folk(B[0], B[1], b, 6.5);
    },
    // 一杆秤：一头是身体，一头是祸患，压得一样平
    scale({ now, p }) {
      const H = 246, X = 200, Y = 62, t = -0.24 * (1 - p.even) + Math.sin(now * 1.1) * 0.03 * (1 - p.even), W = 98; sky(1); hills(H, L, R, 0.9); ground(H);
      g.beginPath(); g.rect(X - 4, Y, 8, H - Y); fill(WOOD); ink(LAMP, 0.9, 1.2); path([[X - 34, H + 8], [X - 24, H - 6], [X + 24, H - 6], [X + 34, H + 8]]); g.closePath(); fill(WOOD); ink(LAMP, 0.9, 1.2);
      at(X, Y, t, () => { g.beginPath(); g.rect(-W - 8, -4, W * 2 + 16, 8); fill('#33446f'); ink(LAMP, 1, 1.3); for (let n = -9; n <= 9; n++) if (n) { ell(n * 10.4, 0, 1, 1); fill(`rgba(${GOLD},0.95)`); } }); ell(X, Y, 7, 7); fill(WOOD); ink(GOLD, 1, 1.5);
      for (const e of [-1, 1]) {
        const x = X + Math.cos(t) * W * e, y0 = Y + Math.sin(t) * W * e, y = y0 + 122; for (const d of [-38, 0, 38]) seg(x, y0, x + d, y, PALE, d ? 0.85 : 0.35, 0.9);
        const cy = y - 30;
        if (e < 0) { haze(x, cy, 62, 0.5); shell(x, cy, 26); light(x, cy, 7, GOLD, 1); } else { haze(x, cy, 58, 0.6, RED); for (let n = 0; n < 16; n++) { const q = (n / 16) * TAU + 0.1; thorn(x + Math.cos(q) * (n % 2 ? 31 : 26), cy + Math.sin(q) * (n % 2 ? 31 : 26), q, n % 2 ? 24 : 19, 1); } ell(x, cy, 10, 10); fill('#6a2a30'); ink(RED, 1, 1.4); }
        g.beginPath(); g.moveTo(x - 40, y); g.quadraticCurveTo(x, y + 22, x + 40, y); g.closePath(); fill('#33446f'); ink(LAMP, 1, 1.4); g.beginPath(); g.moveTo(x - 30, y + 5); g.quadraticCurveTo(x, y + 17, x + 30, y + 5); ink(PALE, 0.45, 0.7);
      }
    },
    // 坐在木板上被吊起来的人，绳子握在高台上那个人手里
    grace({ s, now, p, B, half }) {
      const H = 240, X = 138, T = 92, tug = B.p.tug ? Math.sin((s * Math.PI) / 3) ** 2 : 0, y = lerp(H - 5, 128, p.up) - 46 * tug, // 绳子一拉一放，人跟着一上一下
        sway = Math.sin(now * 1.3) * 2.2 * p.up, G = [326, T - 11]; sky(0.9); hills(H, L, R, 0.7); ground(H); tufts(H + 12, 298, half, 0.35, (x) => x > 280);
      beam(X, y, 36, p.beam);
      // 高台
      g.beginPath(); g.rect(290, T, R - 290, 600); fill('#1a2544'); ink(LAMP, 0.95, 1.5); for (let r = 0; r < 17; r++) { const yy = T + 12 + r * 12; seg(290, yy, R, yy, PALE, 0.24, 0.6); for (let x = 300 + (r % 2) * 12; x < Math.min(R, 200 + half + 26); x += 24) seg(x, yy - 12, x, yy, PALE, 0.2, 0.6); } g.beginPath(); g.rect(282, T - 5, R - 282, 7); fill('#33446f'); ink(LAMP, 1, 1.3);
      for (let x = 372; x < R; x += 62) { g.beginPath(); g.rect(x, T - 62, 8, 57); fill(WOOD); ink(PALE, 0.75, 1); } path([[352, T - 60], [372, T - 80], [R, T - 80], [R, T - 60]]); g.closePath(); fill('#17223f'); ink(PALE, 0.85, 1.2); for (let x = 372; x < Math.min(R, 200 + half + 20); x += 11) seg(x, T - 78, x - 6, T - 62, PALE, 0.35, 0.7);
      // 伸出来的木架，绳子绕过去
      const Y = 34; seg(300, T - 5, 300, Y - 8, '51,68,111', 1, 7); seg(300, T - 5, 300, Y - 8, PALE, 0.7, 1); seg(304, Y, X - 10, Y, '51,68,111', 1, 6); seg(304, Y - 3, X - 10, Y - 3, LAMP, 0.95, 1.1); seg(304, Y + 3, X - 10, Y + 3, LAMP, 0.6, 1); seg(300, Y + 32, 262, Y + 3, PALE, 0.9, 1.8);
      ring(X, Y + 8, 6, LAMP, 1, 1.6); ring(300, Y + 8, 6, LAMP, 1, 1.6);
      const hold = 0.35 + 0.65 * p.rope, rope = (pts) => { path(pts); ink(GOLD, hold, 1.8); };
      const slack = p.dull * 7; g.beginPath(); g.moveTo(X, Y + 14); g.quadraticCurveTo(X + sway * 0.5 + slack * 2.4, lerp(Y, y - 34, 0.6), X + sway, y - 34); ink(GOLD, hold, 1.8); rope([[X, Y + 14], [X, Y + 8]]); rope([[X + 2, Y + 14], [298, Y + 14]]); g.beginPath(); g.moveTo(300, Y + 14); g.quadraticCurveTo(306, T - 22 + slack, G[0] - 4, G[1]); ink(GOLD, hold, 1.8);
      for (let n = 0; n < 5; n++) { const k = (now * 0.35 + n / 5) % 1, d = k * (30 + 160 + y - 60), q = d < 26 ? [lerp(G[0], 300, d / 26), lerp(G[1], Y + 14, d / 26)] : d < 188 ? [300 - (d - 26), Y + 14] : [X + sway * 0.5, Y + 14 + (d - 188)]; if (q[1] < y - 34) { ell(q[0], q[1], 2.1, 2.1); fill(`rgba(255,226,158,${p.rope * (1 - p.dull)})`); } }
      for (const e of [-1, 1]) seg(X + sway, y - 34, X + sway + e * 27, y, GOLD, hold, 1.3); g.beginPath(); g.rect(X + sway - 31, y - 1, 62, 6); fill('#33446f'); ink(LAMP, 1, 1.3);
      haze(G[0], G[1], 40, 0.6, LAMP); folk(G[0], G[1], 0, 8.5);
      for (const [x, yy] of [[46, H + 18], [78, H + 30], [200, H + 16], [236, H + 28], [12, H + 10], [-60, H + 26], [-140, H + 14], [-210, H + 32], [-300, H + 18], [-380, H + 28]]) folk(x, yy, 0, 3.4);
      const j = p.jolt * (p.dull > 0.02 ? ramp(s, 1.9, 3) + (1 - ramp(s, 0, 0.6)) : ramp(s, 0.8, 2.4)); startle(X + sway, y - 12, 13, cl(j), now); folk(X + sway, y - 12, p.jolt, 6, p.dull * 0.5);
    },
    // 高高低低的路：到了顶上心惊，到了底下也心惊
    wave({ s, now, half }) {
      const D = 120, Y = (x) => 158 - 48 * Math.cos(((x - 80) / D) * Math.PI); sky(0.9); hills(206, L, R, 0.6);
      const pts = []; for (let x = L; x <= R; x += 5) pts.push([x, Y(x)]);
      for (let x = 80 - D * 4; x < R; x += D * 2) if (Math.abs(x - 200) < half + 50) beam(x, Y(x), 30, ramp(s, 0.2, 1.6));
      path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(LAND); path(pts); ink(LAMP, 1, 1.7); for (let n = 1; n < 7; n++) { path(pts.map(([x, y]) => [x, y + n * 7 + n * n])); ink(PALE, 0.32 - n * 0.04, 0.7); }
      // 走一段、停一停：每次停下来不是在顶上就是在底下，那一圈心惊都一样
      const u = Math.min(2.999, (s / 8) * 3), step = Math.floor(u) + ramp(u % 1, 0.3, 0.75), hot = Math.abs(Math.cos(step * Math.PI)) ** 3;
      for (let n = -8; n < 7; n++) { const x = 80 + (n + step) * D; if (Math.abs(x - 200) > half + 40 || x < L || x > R) continue; startle(x, Y(x) - 17, 13, hot, now); folk(x, Y(x) - 17, hot, 6); }
    },
    // 祸患都扎在身体这层壳上；壳没有了，就没有地方可扎
    body({ s, now, p, half }) {
      const X = 200, Y = 136, Q = 50, go = p.gone; sky(1); hills(262, L, R, 0.7); ground(262, 0.6);
      const shake = Math.sin(now * 15) * 0.9 * p.hit * (1 - go); haze(X, Y, lerp(100, 150, go), 0.55 + 0.2 * go);
      shell(X + shake, Y, Q, 1 - ease(go * 1.8), 2.2);
      if (go > 0.01) for (const [t, q, w] of MOTES) { const r = Q + go * (4 + q * 46) + Math.sin(now * 0.8 + w) * 2; ell(X + Math.cos(t) * r, Y + Math.sin(t) * r, 1.3, 1.3); fill(`rgba(${LAMP},${cl(go * 4) * lerp(1, 0.45 - q * 0.2, go)})`); }
      THORNS.forEach(([t, off, o, len], n) => {
        const k = ramp(p.hit, o * 0.55, o * 0.55 + 0.45), c = Math.cos(t), d = Math.sin(t);
        const far = lerp(lerp(330, Q - 7, k), -250, ease(go)); // 先扎住，壳一散就直直穿过去
        const a = cl(k * 3) * (1 - ramp(go, 0.55, 0.95)), side = off * go; thorn(X + c * far - d * side, Y + d * far + c * side, t + Math.PI, len, a);
        if (k > 0.9 && go < 0.5) { const hx = X + c * Q, hy = Y + d * Q; haze(hx, hy, 15, 0.8 * (1 - go * 2), RED); }
        // 之后再来的，也都从空处穿过去
        const u = (now * 0.13 + o + n * 0.31) % 1, f = lerp(300, -300, u); if (go > 0.6) { const b = (go - 0.6) * 2.5 * Math.sin(Math.PI * u) ** 0.5 * 0.85, x = X + c * f - d * off, y = Y + d * f + c * off; seg(x + c * len, y + d * len, x + c * (len + 46), y + d * (len + 46), RED, 0.35 * b, 0.9); thorn(x, y, t + Math.PI, len * 0.8, b); }
      });
      light(X + shake, Y, lerp(9, 7, go) * (1 + 0.05 * Math.sin(now * 1.6)), GOLD, 1);
    },
    // 天下是海中间的一块地；护着身体的那层壳张开，把它整个护在里面
    land({ now, p }) {
      const X = 200, r = lerp(22, 122, p.wide), y = lerp(66, 142, p.wide); sky(1); water(0, 2, 0.02, 184);
      haze(X, 66, 100, 0.55); if (p.wide > 0.02) haze(X, y, r * 1.1, 0.3 * p.wide);
      at(X, 204, 0, () => { g.scale(0.9, 0.9); isle(now, () => 0.25 + 0.5 * p.wide); }); water(4, 9, 0.02, 184);
      shell(X, y, r, 1, 2.2); light(X, 66, 8.5 * (1 + 0.05 * Math.sin(now * 1.6)), GOLD, 1);
    },
    // 大家把天下交到他手里
    keep({ now, p, half }) {
      const H = 226, k = p.pass, x = lerp(62, 200, k), y = 122 - Math.sin(Math.PI * k) * 14, r = 56; sky(1); hills(H, L, R, 0.9); ground(H); crowd(H + 8, half, now, 40);
      for (const [a, b] of [[24, H + 14], [52, H + 26], [84, H + 12], [112, H + 30], [146, H + 18]]) folk(a, b, 0, 4.6);
      const own = 1 - ramp(k, 0.55, 0.95); if (own > 0.01) for (const [d, w] of [[7, 2.4], [12, 1]]) { g.beginPath(); g.arc(x, y, r + d, Math.PI * 0.14, Math.PI * 0.86); ink(LAMP, own * (d > 7 ? 0.5 : 0.95), w); } // 本来是大家一起托着
      world(x, y, r, now, 0.75); cup(200, 122, r, 200, 236, lerp(0.35, 1, k), now); self(200, 236, 7.5, now);
    },
    // 外面刮着冷风，里面的灯一盏一盏亮起来
    warm({ now, p, half }) {
      const X = 200, Y = 142, Q = 122, lit = (n) => ramp(p.lit, 0.12 + n * 0.18, 0.36 + n * 0.18); sky(0.7); water(0, 2, 0.2, 184); haze(X, Y, Q, 0.12 + 0.4 * p.lit); haze(X, 66, 100, 0.55);
      at(X, 204, 0, () => { g.scale(0.9, 0.9); isle(now, lit, 0.9 * (1 - p.lit)); }); water(4, 9, 0.2, 184);
      // 他的暖意一层层落下去，落到哪里，哪里的灯就亮
      g.save(); ell(X, Y, Q - 2, Q - 2); g.clip(); for (let n = 0; n < 5; n++) { const q = (now * 0.16 + n / 5) % 1, d = 20 + q * 165; if (d < 20 + 175 * ramp(p.lit, 0, 0.5)) { g.beginPath(); g.arc(X, 66, d, Math.PI * 0.16, Math.PI * 0.84); ink(GOLD, 0.75 * Math.sin(Math.PI * q) ** 0.7, 1.5); } } g.restore();
      // 冷风：碰到壳就绕开
      for (let n = 0; n < 34; n++) {
        const d0 = -190 + n * 11.2, t = (now * 0.2 + n * 0.381) % 1, c = L - 40 + t * (R - L + 260), pts = []; if (Math.abs(c - 90 - 200) > half + 110) continue;
        for (let q = 0; q <= 180; q += 6) pts.push([c - q, Y + around(c - q - X, d0, Q + 7) + Math.sin((c - q) * 0.03 + n) * 1.5]);
        path(pts); ink(PALE, 0.85 * Math.min(1, t * 8, (1 - t) * 8), n % 2 ? 0.9 : 1.6);
        if (n % 3 === 0) { const [ex, ey] = pts[0], e = d0 < 0 ? -1 : 1; g.beginPath(); for (let q = 0; q < 5.4; q += 0.3) g.lineTo(ex + Math.sin(q) * (9 - q * 1.4), ey + e * (9 - Math.cos(q) * (9 - q * 1.4)) ); ink(PALE, 0.85 * Math.min(1, t * 8, (1 - t) * 8), 1.2); }
      }
      shell(X, Y, Q, 1, 2.2); light(X, 66, 8.5 * (1 + 0.05 * Math.sin(now * 1.6)), GOLD, 1);
    },
    // 天下在他手里，家家的灯都亮着
    trust({ now, p, half }) {
      const H = 226, k = p.big, r = lerp(56, 84, k), y = lerp(122, 108, k); sky(1); dawn(0.3 * k); hills(H, L, R, 0.9); ground(H);
      for (const [x, z, o] of HOMES) if (Math.abs(x - 200) < half + 30 && Math.abs(x - 200) > 104) house(x, H + 3, z * 1.15, ramp(k, o * 0.6, o * 0.6 + 0.4));
      haze(200, y, r * 2, 0.45 * k); world(200, y, r, now, 1); cup(200, y, r, 200, 236, 1, now); crowd(H + 14, half, now, 48); self(200, 236, 7.5, now);
      for (let n = 0; n < 3; n++) ring(200, y, r + 20 + n * 11 + Math.sin(now * 1.2 + n) * 1.5, GOLD, k * (0.4 - n * 0.11), 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
