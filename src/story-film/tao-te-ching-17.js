// 《道德经》第 17 章的画面：四等统治者（山上的一盏灯，被围着夸，被怕，被瞧不起），四级台阶；说好一满罐只给了罐底，相信的线断了；树下看河，一颗话落进池子，大家自己开的水渠，丰收的村子。没有情节，只画经文说的关系。
// 和第 1 到 16 章同一套说法：看得见的东西 = 蓝白线；照着道做事的人是金光点，百姓是蓝白光点；祸患、威吓 = 红色的尖刺（第 9、13、16 章）；虚线 = 说了却没有的（第 14、15 章）。
// 这一章自己的说法：后三等的统治者 = 紫光，站在高台的伞盖下；百姓往哪里看 = 从光点照出去的一小片光（第 14 章的目光）；相信 = 连着两边的线；话 = 金色的珠子。最后一刻回到第一刻的村子，每个人身上多了自己的金光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '百姓只知道有他', set: 'village', dur: 7, p: {} },
  { at: '百姓亲近他', set: 'court', dur: 6, p: { love: 1 } },
  { at: '百姓怕他', set: 'court', dur: 6, p: { love: 0, fear: 1 } },
  { at: '百姓瞧不起他', set: 'court', dur: 7, p: { fear: 0, scorn: 1 } },
  { at: '把四等放在一起看', set: 'steps', dur: 8, p: {} },
  { at: '统治者的诚信不够', set: 'jars', dur: 8, p: {} },
  { at: '就有百姓不相信他', set: 'threads', dur: 8, p: {} },
  { at: '他悠闲从容', set: 'river', dur: 7, p: {} },
  { at: '看重自己的话', set: 'pond', dur: 8, p: {} },
  { at: '事情办成了', set: 'canal', dur: 8, p: {} },
  { at: '百姓都说', set: 'village', dur: 8, p: { done: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
START.court = { love: 0, fear: 0, scorn: 0 };
START.village = { done: 0 };

const LAND = '#111a33', LEAF = '150,206,186', RIPE = '240,204,120', BARK = '196,178,176', RED = '236,104,84', KING = '204,160,246', RICE = '246,232,204', WATER = '#2b5488';
const mix = (a, b, k) => { const p = a.split(','), q = b.split(','); return p.map((v, n) => Math.round(lerp(+v, +q[n], cl(k)))).join(','); };
const TUFTS = (() => { const q = seeded(1701); return Array.from({ length: 150 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
// 高台边的百姓：[平时, 围过来, 躲起来, 走开] 各在哪里
const HOMES = [[58, 1], [342, 1], [-64, 0.95], [464, 0.95], [-190, 1], [590, 1], [-310, 0.95], [710, 0.95]];
const CROWD = (() => {
  const q = seeded(1709);
  return Array.from({ length: 22 }, (_, n) => {
    const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), h = HOMES[(m % 3) * 2 + (e > 0 ? 1 : 0)], row = m % 3;
    return { e, love: [200 + e * (row === 0 ? 62 + m * 6 : 14 + m * 9 + q() * 5), [212, 228, 244][row] + q() * 5], hide: [h[0] + e * (30 + q() * 7), 203 - (m % 4) * 9 - q() * 5], go: [200 + e * (78 + m * 25 + q() * 12), 216 + q() * 32], o: q() };
  });
})();
const TREE = (() => {
  const q = seeded(1721), limbs = [], leaves = [];
  const grow = (x, y, t, len, w, d) => {
    const x1 = x + Math.cos(t) * len, y1 = y + Math.sin(t) * len, b = (q() - 0.5) * len * 0.3;
    limbs.push([x, y, (x + x1) / 2 - Math.sin(t) * b, (y + y1) / 2 + Math.cos(t) * b, x1, y1, w]);
    if (d < 3) for (let n = 0; n < (d ? 2 : 4); n++) leaves.push([x1 + (q() - 0.5) * 17, y1 + (q() - 0.5) * 14, q(), q() * TAU]);
    if (d) { grow(x1, y1, t - 0.3 - q() * 0.3, len * (0.7 + q() * 0.13), w * 0.66, d - 1); grow(x1, y1, t + 0.28 + q() * 0.3, len * (0.7 + q() * 0.13), w * 0.66, d - 1); }
  };
  grow(0, 0, -Math.PI / 2 + 0.03, 31, 4.6, 4);
  return { limbs, leaves };
})();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.32 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.3) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const folk = (x, y, r = 5, a = 1) => light(x, y, r, LAMP, a);
  const sage = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.5 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, a); };
  /** 目光：从 (x, y) 朝 t 那边照出去的一小片光 */
  const gaze = (x, y, t, len, a, c = LAMP) => { if (a <= 0.01) return; const q = g.createRadialGradient(x, y, 3, x, y, len); q.addColorStop(0, `rgba(${c},${0.75 * a})`); q.addColorStop(1, `rgba(${c},0)`); g.beginPath(); g.moveTo(x, y); g.arc(x, y, len, t - 0.24, t + 0.24); g.closePath(); g.fillStyle = q; g.fill(); };
  /** 尖刺：r0 往外 r1，绕着 (x, y) 一圈 */
  const spikes = (x, y, r0, r1, a, now, n = 14) => { if (a <= 0.01) return; haze(x, y, r1 * 1.7, 0.7 * a, RED); for (let m = 0; m < n; m++) { const t = (m / n) * TAU + 0.11, w = 0.1, q = r1 * (0.88 + 0.12 * Math.sin(now * 3 + m * 1.9)); path([[x + Math.cos(t - w) * r0, y + Math.sin(t - w) * r0], [x + Math.cos(t) * q, y + Math.sin(t) * q], [x + Math.cos(t + w) * r0, y + Math.sin(t + w) * r0]]); g.closePath(); fill(`rgba(${RED},${0.9 * a})`); } };
  /** 屋子，底在原点，宽约 62。lit 窗里的灯 */
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.rect(-24, -30, 48, 30); fill('#26335a'); ink(PALE, 0.95, 1.3); for (const h of [-23, -15, -7]) seg(-23, h, 23, h, PALE, 0.2, 0.5); path([[-33, -29], [-18, -50], [18, -50], [33, -29]]); g.closePath(); fill('#17223f'); ink(PALE, 1, 1.4); for (let n = -5; n <= 5; n++) seg(n * 3.4, -49, n * 6, -30, PALE, 0.35, 0.6);
    for (const [wx, w, h, b] of [[-11, 11, 9, -21], [10, 11, 21, -21]]) { g.beginPath(); g.rect(wx - w / 2, b, w, h); fill('#080e1e'); g.globalAlpha = cl(lit); fill('rgba(255,220,146,0.88)'); g.globalAlpha = 1; ink(lit > 0.3 ? GOLD : PALE, 0.8, 0.9); } seg(-11, -21, -11, -12, '20,28,50', 0.8, 0.9); });
  const tree = (x, y, z, now = 0, hue = LEAF) => at(x, y, 0, () => { g.scale(z, z); const b = (px, py) => px + Math.sin(now * 0.8 + x) * 1.5 * (Math.max(0, -py) / 100) ** 1.5; for (const l of TREE.limbs) { g.beginPath(); g.moveTo(b(l[0], l[1]), l[1]); g.quadraticCurveTo(b(l[2], l[3]), l[3], b(l[4], l[5]), l[5]); ink(BARK, 0.95, l[6]); } for (const [lx, ly, o, r] of TREE.leaves) { ell(b(lx, ly), ly, 5.4, 3, r); fill(`rgba(${hue},${0.45 + 0.4 * o})`); } });
  /** 剖开看的罐子，底在原点，高 62 */
  const pot = (inside, a = 1) => {
    const body = () => { g.beginPath(); g.moveTo(-15, -62); g.bezierCurveTo(-13, -52, -32, -46, -31, -28); g.bezierCurveTo(-30, -10, -20, -3, -16, 0); g.lineTo(16, 0); g.bezierCurveTo(20, -3, 30, -10, 31, -28); g.bezierCurveTo(32, -46, 13, -52, 15, -62); g.closePath(); };
    body(); fill('#0d152b'); g.save(); g.clip(); inside?.(); g.restore(); body(); ink(LAMP, a, 1.8); ell(0, -62, 16, 3.6); fill('#0a1122'); ink(LAMP, a, 1.6);
  };
  const GRAIN = (() => { const q = seeded(1733), out = []; for (let m = 0; m < 14; m++) for (let n = 0; n < 11; n++) out.push([-31 + n * 6.2 + (m % 2) * 3.1 + q() * 1.4, -2 - m * 4 - q(), q() * 3]); return out; })();
  /** 罐子里的米，装到 h 这么高 */
  const rice = (h) => { if (h <= 0.5) return; g.beginPath(); g.moveTo(-34, 2); g.lineTo(-34, -h); g.quadraticCurveTo(0, -h - 4, 34, -h); g.lineTo(34, 2); g.closePath(); fill('#8d7a5c'); for (const [x, y, t] of GRAIN) if (-y < h) { ell(x, y, 2.9, 1.6, t); fill(`rgba(${RICE},0.95)`); } };
  /** 一块田：四角的梯形，up 庄稼长多高，ripe 黄了多少 */
  const field = ([x0, x1, y0, x2, x3, y1], up, ripe, now, rows = 5, cols = 10) => {
    path([[x0, y0], [x1, y0], [x3, y1], [x2, y1]]); g.closePath(); fill('#231f30'); ink(BARK, 0.55, 0.9); const c = mix(LEAF, RIPE, ripe);
    for (let m = 0; m < rows; m++) { const v = (m + 0.6) / rows, y = lerp(y0, y1, v), a = lerp(x0, x2, v), b = lerp(x1, x3, v); seg(a + 2, y, b - 2, y, BARK, 0.3, 0.7); if (up <= 0.02) continue;
      for (let n = 0; n < cols; n++) { const x = lerp(a, b, (n + 0.5) / cols), h = up * (9 + v * 5) * (0.88 + 0.12 * Math.sin(n * 2.3 + m)), w = Math.sin(now * 1.2 + x * 0.05) * 1.4 * up; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + w + ripe * 2, y - h); g.moveTo(x, y - h * 0.3); g.lineTo(x - 3 * up, y - h * 0.7); g.moveTo(x, y - h * 0.3); g.lineTo(x + 3.4 * up, y - h * 0.65); ink(c, 0.9, 1.1); if (ripe > 0.1) { ell(x + w + ripe * 3, y - h + 1, 1.5 * ripe, 3.1 * ripe, 0.4); fill(`rgba(${RIPE},1)`); } } }
  };
  /** 远处的山，山上一间亮着灯的屋子，里面是他 */
  const hilltop = (x, y, now, z = 1) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-120, 0); g.bezierCurveTo(-70, -8, -48, -52, -14, -54); g.lineTo(18, -54); g.bezierCurveTo(48, -52, 76, -10, 130, 0); g.closePath(); fill('#1a274a'); ink(PALE, 0.75, 1.1); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(20 + n * 9, -53 + n * n * 1.7); g.quadraticCurveTo(34 + n * 10, -28 + n * 4, 40 + n * 12, -2); ink(PALE, 0.22, 0.7); } haze(1, -68, 52, 0.75); house(1, -53, 0.62, 1); sage(-24, -59, 5, now); });

  // 四级台阶上的小图，n 第几等
  const small = (n, now, k) => {
    const c = n ? KING : GOLD, kx = n ? 0 : 22, ky = n ? 0 : -25;
    for (let m = 0; m < 8; m++) {
      const t = (m / 8) * TAU + 0.35, w = Math.sin(now * 1.6 + m) * 1.2; let x, y, look;
      if (n === 0) { [x, y] = [[-27, -8], [-9, -19], [-14, 6], [6, -3], [-25, 21], [-2, 25], [27, 5], [19, 23]][m]; x += w; look = Math.PI / 2; seg(x - 6, y + 7, x + 6, y + 7, LEAF, 0.8, 1); for (const d of [-4, 0, 4]) seg(x + d, y + 7, x + d, y + 3, LEAF, 0.9, 1); }
      if (n === 1) { const r = lerp(34, 16, k); x = Math.cos(t) * r; y = Math.sin(t) * r + Math.abs(w); look = t + Math.PI; }
      if (n === 2) { const r = lerp(16, 36, k); x = Math.cos(t) * r + Math.sin(now * 17 + m) * 0.5; y = Math.sin(t) * r; look = null; }
      if (n === 3) { const r = lerp(14, 31, k) + w; x = Math.cos(t) * r; y = Math.sin(t) * r; look = t; }
      if (look !== null && n) gaze(x, y, look, n === 3 ? 13 : 15, 0.9, n === 1 ? '255,224,160' : LAMP); light(x, y, 2.7, LAMP, n === 2 ? 0.65 : 1);
    }
    if (n === 2) spikes(0, 0, 8, 24, k, now, 10); light(kx, ky, n ? 6 : 4.2, c, n === 3 ? 0.65 : 1);
  };

  return {
    // 山上一盏灯，山下各种各的田（done：丰收了，大家聚在一起，每个人身上都有自己的金光）
    village({ s, now, half, p, B }) {
      const d = p.done, H = 118, out = B.p.done ? 1 : ramp(s, 0.3, 4.2), sprung = B.p.done ? 1 : ramp(s, 2.5, 6.6); sky(1); hills(H, L, R, 0.9); hilltop(292, H, now); ground(H); tufts(H + 6, 172, half, 0.25);
      for (const [x, z] of [[40, 0.86], [112, 0.78], [186, 0.82], [-60, 0.9], [-170, 0.84], [430, 0.86], [530, 0.9], [650, 0.84], [-290, 0.9], [750, 0.86]]) if (Math.abs(x - 200) < half + 40) house(x, H + 34, z);
      for (const [x, z] of [[-8, 0.62], [342, 0.6], [-120, 0.7], [590, 0.7], [-350, 0.7]]) if (Math.abs(x - 200) < half + 50) tree(x, H + 32, z, now);
      const F = [[24, 128, 176, -6, 118, 214], [142, 246, 176, 134, 252, 214], [260, 366, 176, 268, 396, 214], [-130, 4, 176, -176, -26, 214], [386, 508, 176, 416, 556, 214], [-290, -150, 176, -350, -196, 214], [528, 660, 176, 576, 720, 214], [-410, -310, 176, -480, -370, 214], [680, 800, 176, 740, 860, 214]];
      F.forEach((f, n) => { if (f[3] - 200 < half + 20 && 200 - f[4] < half + 20) field(f, lerp(0.5 * sprung, 1.15, d), d, now + n); });
      if (d < 0.98) F.forEach((f, n) => { for (const m of [0, 1]) { const u = 0.28 + m * 0.44 + 0.1 * Math.sin(now * 0.5 + n * 2 + m * 3), x1 = lerp(lerp(f[0], f[3], 0.5 + m * 0.4), lerp(f[1], f[4], 0.5 + m * 0.4), u), x = lerp((f[0] + f[1]) / 2 + m * 14, x1, out), y = lerp(154, 188 + m * 16, out), a = 1 - ramp(d, 0.1, 0.8), hoe = Math.max(0, Math.sin(now * 2 + n * 1.7 + m * 2)); gaze(x, y, 0.55, 26, 0.9 * a * out); seg(x + 3, y - 1, x + 13, y + 8 - hoe * 14, BARK, a, 1.6); seg(x + 13, y + 8 - hoe * 14, x + 9, y + 11 - hoe * 14, LAMP, a, 1.8); folk(x, y, 4.6, a); } });
      if (d > 0.02) {
        for (const x of [66, 334, -90, 480, -240, 640]) at(x, 262, 0, () => { g.globalAlpha = d; g.scale(0.68, 0.68); pot(() => rice(56 * ramp(d, 0.3, 1))); g.globalAlpha = 1; });
        [[112, 238], [146, 250], [176, 236], [206, 252], [236, 238], [264, 250], [292, 236], [20, 240], [384, 240], [-40, 246], [430, 250], [-140, 240], [540, 240], [-190, 252], [590, 252]].forEach(([x, y], n) => { const yy = y - Math.abs(Math.sin(now * 2.2 + n * 1.3)) * 3 * d, own = ramp(s, 2.4 + (n % 7) * 0.4, 4 + (n % 7) * 0.4) * d; for (let m = 0; m < 2; m++) { const t = (now * 0.35 + m / 2 + n * 0.17) % 1; ring(x, yy, 7 + t * 13, mix(LAMP, GOLD, own), 0.55 * (1 - t) * d, 1); } light(x, yy, 6, LAMP, d); haze(x, yy, 26, 0.8 * own); if (own > 0.02) { ell(x, yy, 3.4 * own, 3.4 * own); fill('rgba(255,196,84,1)'); } });
      }
    },
    // 高台：围着夸，躲着怕，转身走
    court({ s, now, half, p, B }) {
      const { love, fear, scorn } = p, H = 206, K0 = [200, 158]; sky(1 - 0.4 * fear); hills(H, L, R, 0.9); ground(H); tufts(H + 8, 288, half);
      const people = (behind) => CROWD.forEach((c, n) => {
        const mv = scorn * (4 * Math.sin(now * 0.5 + n) + lerp(-26, 6, B.p.scorn ? ramp(s, 0, 7) : 1)), x = 200 * 0 + c.love[0] * love + c.hide[0] * fear + (c.go[0] + c.e * mv) * scorn + (1 - love - fear - scorn) * c.go[0], y = c.love[1] * love + c.hide[1] * fear + c.go[1] * scorn + (1 - love - fear - scorn) * c.go[1];
        if ((fear > 0.5) !== behind) return; const hop = love * Math.abs(Math.sin(now * 2.6 + c.o * 9)) * 4, sh = fear * Math.sin(now * 19 + n * 2) * 0.7;
        gaze(x, y - hop, Math.atan2(K0[1] - y, K0[0] - x), 34, 0.85 * love, '255,224,160'); gaze(x, y, c.e > 0 ? 0.08 : Math.PI - 0.08, 34, 0.9 * scorn);
        if (love > 0.4 && n % 3 === 0) { const t = (now * 0.5 + c.o) % 1; ring(x, y - hop, 6 + t * 13, '255,224,160', 0.6 * (1 - t) * love, 1); }
        folk(x + sh, y - hop, 4.8, 1 - 0.3 * fear);
      });
      people(true);
      for (const [x, z] of HOMES) if (Math.abs(x - 200) < half + 45) house(x, H + 1, z * 1.12, 1 - ramp(fear, 0.3, 0.8));
      if (fear > 0.02) haze(...K0, 250, 0.32 * fear, RED);
      // 台子、台阶、伞盖
      for (let n = 0; n < 4; n++) { const w = 108 - n * 18, y = H + 4 - n * 9; g.beginPath(); g.rect(200 - w / 2, y - 9, w, 9); fill('#22305a'); ink(PALE, 0.9, 1.2); for (let q = 9; q < w; q += 12) seg(200 - w / 2 + q + (n % 2) * 4, y - 8, 200 - w / 2 + q + (n % 2) * 4, y - 1, PALE, 0.25, 0.6); }
      at(222, H - 32, 0.32 * scorn, () => { seg(0, 0, 0, -76, PALE, 1, 2); g.beginPath(); g.moveTo(-46, -64); g.quadraticCurveTo(-24, -90, 0, -92); g.quadraticCurveTo(24, -90, 46, -64); g.closePath(); fill('#2f2850'); ink(KING, 0.95, 1.5); for (let n = -3; n <= 3; n++) { g.beginPath(); g.moveTo(0, -92); g.quadraticCurveTo(n * 9, -84, n * 13, -64); ink(KING, 0.4, 0.8); } for (let n = -7; n <= 7; n++) { const w = Math.sin(now * 2 + n) * 1; seg(n * 6.2, -64, n * 6.2 + w, -55 - (n % 2 ? 0 : 3), KING, 0.8, 1); } });
      spikes(...K0, 15, 62, fear, now);
      if (scorn > 0.05) for (let n = 0; n < 3; n++) { const t = (now * 0.35 + n / 3) % 1; for (const e of [0, Math.PI]) { g.beginPath(); g.arc(...K0, 14 + t * 42, e - 0.6, e + 0.6); ink(KING, 0.9 * (1 - t) * scorn, 1.5); } }
      haze(...K0, 50, 0.6 * (1 - 0.7 * scorn), KING); light(...K0, 9.5, KING, 1 - 0.35 * scorn);
      people(false);
    },
    // 四级台阶，从高到低
    steps({ s, now }) {
      const X = [56, 152, 248, 344], Y = [92, 122, 152, 182], r = 43; sky(1); hills(268, L, R, 0.7);
      const top = [[L, Y[0] + r + 4]]; for (let n = 0; n < 4; n++) { const y = Y[n] + r + 4, e = n < 3 ? X[n] + 48 : R; top.push([e, y]); if (n < 3) top.push([e, y + 30]); }
      path([...top, [R, 700], [L, 700]]); g.closePath(); fill('#16213f'); path(top); ink(PALE, 0.95, 1.6); for (let m = 1; m < 6; m++) { path(top.map(([x, y]) => [x - m * 2.4, y + m * 8])); ink(PALE, 0.22, 0.6); }
      for (let n = 0; n < 4; n++) { const k = ramp(s, n * 1.4, n * 1.4 + 1.3), k2 = ramp(s, n * 1.4 + 0.4, n * 1.4 + 2.4); if (k <= 0.01) continue; g.save(); if (!n) haze(X[0], Y[0], 92, 0.6 * ramp(s, 6, 7.6)); ell(X[n], Y[n], r, r); g.globalAlpha = k; fill('#0c1530'); g.globalAlpha = 1; ring(X[n], Y[n], r, n ? PALE : GOLD, 0.95 * k, n ? 1.4 : 2.2); g.clip(); if (k > 0.3) at(X[n], Y[n], 0, () => small(n, now, k2)); g.restore(); }
    },
    // 说好一满罐，只给了罐底
    jars({ s, now, half }) {
      const H = 204, say = ramp(s, 0.4, 3), give = ramp(s, 3.6, 6); sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 10, 288, half);
      for (const [x, z] of [[-70, 1], [-190, 1.1], [476, 1.1], [600, 1], [-320, 1], [720, 1.1]]) if (Math.abs(x - 200) < half + 45) house(x, H + 1, z);
      for (let n = 0; n < 4; n++) { const t = (now * 0.3 + n / 4) % 1; g.beginPath(); g.arc(46, 150, 14 + t * 46, -0.5, 0.5); ink(KING, 0.9 * (1 - t) * (1 - 0.6 * give), 1.6); } haze(46, 150, 48, 0.6, KING); light(46, 150, 9.5, KING, 1); g.beginPath(); g.rect(20, 164, 52, 42); fill('#22305a'); ink(PALE, 0.9, 1.2); for (const y of [174, 184, 194]) seg(21, y, 71, y, PALE, 0.25, 0.6);
      [142, 238, 334].forEach((x, n) => {
        // 他说的：半空中一只满满的罐子，只有虚线
        const k = ramp(say, n * 0.2, 0.6 + n * 0.2);
        if (k > 0.01) at(x, 112, 0, () => { g.scale(1.12, 1.12); g.save(); g.setLineDash?.([4, 3.4]); g.beginPath(); g.moveTo(-15, -62); g.bezierCurveTo(-13, -52, -32, -46, -31, -28); g.bezierCurveTo(-30, -10, -20, -3, -16, 0); g.lineTo(16, 0); g.bezierCurveTo(20, -3, 30, -10, 31, -28); g.bezierCurveTo(32, -46, 13, -52, 15, -62); g.closePath(); g.save(); g.clip(); g.fillStyle = `rgba(${KING},${0.2 * k})`; g.fillRect(-34, -52, 68, 54); g.restore(); ink('222,192,252', k, 1.7); ell(0, -62, 16, 3.6); ink('222,192,252', k, 1.5); g.setLineDash?.([]);
          for (let a = 0; a < 7; a++) for (let b = -3; b <= 3; b++) { const gx = b * 7 + (a % 2) * 3.5, gy = -6 - a * 6.6, w = gy > -10 ? 15 : gy > -42 ? 25 : 17; if (Math.abs(gx) < w) { ell(gx, gy, 2.6, 1.4, ((a * 3 + b * 5) % 7) * 0.4); ink('222,192,252', 0.8 * k, 0.8); } } g.restore(); });
        // 他给的：真的罐子，只有罐底一点点
        at(x, H + 16, 0, () => { g.scale(1.12, 1.12); pot(() => rice(10 * ramp(give, n * 0.12, 0.7 + n * 0.12))); });
        gaze(x, 246, -Math.PI / 2, 30, 0.85 * give); folk(x, 246, 6, 1 - 0.25 * give);
      });
    },
    // 相信的线一根根断了
    threads({ s, now, half }) {
      const H = 84, C = [200, 168]; sky(1); hills(H, L, R, 1); ground(H); tufts(H + 10, 288, half);
      for (const [x, z] of [[-90, 0.9], [500, 0.9], [-230, 1], [640, 1]]) if (Math.abs(x - 200) < half + 60) tree(x, H + 60, z, now);
      haze(...C, 60, 0.6, KING);
      const N = 10, ORDER = [3, 7, 0, 5, 9, 2, 6, 99, 4, 99];
      for (let n = 0; n < N; n++) {
        const t = (n / N) * TAU + 0.3, k = ORDER[n] > 50 ? 0 : cl((s - 1 - ORDER[n] * 0.55) / 1.3), out = ease(k), px = C[0] + Math.cos(t) * (132 + 26 * out), py = C[1] + Math.sin(t) * (62 + 16 * out);
        const dx = Math.cos(t), dy = Math.sin(t) * 0.47, sag = (x) => Math.sin(Math.PI * x) * 7;
        if (k <= 0) { path(Array.from({ length: 21 }, (_, m) => [lerp(C[0], px, m / 20), lerp(C[1], py, m / 20) + sag(m / 20) + Math.sin(now * 2 + n + m * 0.4) * 0.5])); ink(LAMP, 0.95, 1.7); }
        else { // 断成两截，两头都垂下来、卷起来
          const q = ease(k * 1.4);
          for (const [ax, ay, e] of [[C[0], C[1], 1], [px, py, -1]]) { const len = lerp(64, e > 0 ? 21 : 32, q); path(Array.from({ length: 15 }, (_, m) => { const u = m / 14, b = u * u * q; return [ax + e * dx * len * u + Math.sin(u * 7) * 4 * b, ay + e * dy * len * u + (e > 0 ? 3 : 20) * b]; })); ink(mix(LAMP, '232,140,112', q), 0.95 * (e > 0 ? 1 - q : 1), 1.6); }
          const f = 1 - cl(k * 1.6); if (f > 0) { const mx = lerp(C[0], px, 0.5), my = lerp(C[1], py, 0.5); for (let m = 0; m < 6; m++) { const a = (m / 6) * TAU; seg(mx + Math.cos(a) * 4, my + Math.sin(a) * 4, mx + Math.cos(a) * 12, my + Math.sin(a) * 12, '255,214,150', f, 1.4); } }
        }
        gaze(px, py, k > 0 ? Math.atan2(dy, dx) + (1 - out) * Math.PI : Math.atan2(-dy, -dx), 32, 0.9); folk(px, py, 6);
      }
      light(...C, 10, KING, 1);
    },
    // 坐在树下，看河水自己流
    river({ s, now, half }) {
      const H = 128, Y = 186; sky(1); hills(H, L, R, 1); ground(H, 0.5); tufts(H + 8, Y - 6, half, 0.35);
      for (const [x, z] of [[-90, 1], [430, 1.05], [-250, 1.1], [590, 1]]) if (Math.abs(x - 200) < half + 60) tree(x, Y - 14, z, now);
      const bank = (x) => Y + Math.sin(x * 0.017) * 4, pts = []; for (let x = L; x <= R; x += 10) pts.push([x, bank(x)]); path([...pts, [R, 700], [L, 700]]); g.closePath(); const q = g.createLinearGradient(0, Y, 0, 290); q.addColorStop(0, '#2d5a90'); q.addColorStop(1, '#12264a'); g.fillStyle = q; g.fill(); path(pts); ink(LAMP, 0.9, 1.4);
      for (let n = 0; n < 60; n++) { const row = n % 9, y0 = Y + 9 + row * row * 0.7 + row * 5, sp = 16 + row * 5, len = 34 + (n % 4) * 16, x = L + ((n * 173.3 + now * sp) % (R - L)); if (Math.abs(x - 200) > half + 80) continue; path(Array.from({ length: 9 }, (_, m) => { const xx = x + (m / 8) * len; return [xx, y0 + Math.sin(xx * 0.05 + row) * 1.8]; })); ink(LAMP, 0.55 - row * 0.02, 1.1); }
      // 落在水上的叶子，跟着水走
      for (let n = 0; n < 9; n++) { const row = n % 3, x = L + ((n * 141 + 60 + now * (22 + row * 6)) % (R - L)), y = Y + 20 + row * 18; if (Math.abs(x - 200) < half + 10) { ell(x, y + Math.sin(now * 1.4 + n) * 1.2, 7, 3, 0.2 * Math.sin(now + n)); fill(`rgba(${LEAF},0.95)`); } }
      tree(140, Y - 6, 1.42, now); const b = 0.5 + 0.5 * Math.sin(now * 1.1); haze(206, Y - 19, 70 + 14 * b, 0.55 + 0.2 * b); for (let n = 0; n < 2; n++) ring(206, Y - 19, 18 + n * 9 + b * 5, GOLD, 0.4 - n * 0.15, 1);
      ell(206, Y - 5, 26, 6); fill('#2b385e'); ink(PALE, 0.9, 1.2); light(206, Y - 19, 9.5, GOLD, 1);
      // 树上落下三片叶子，掉到水上，慢慢漂走
      for (let n = 0; n < 3; n++) { const k = cl((s - 0.3 - n * 0.9) / 2.4), go = Math.max(0, s - 2.7 - n * 0.9), x = lerp(178 + n * 22, 236 + n * 26, k) + Math.sin(k * 9 + n) * 9 * (1 - k) + go * 15, y = lerp(78 + n * 9, Y + 22 + n * 17, k * k); if (s > 0.3 + n * 0.9) { ell(x, y + (k >= 1 ? Math.sin(now * 1.4 + n) : 0), 8, 3.6, (1 - k) * 4 + 0.1); fill(`rgba(${LEAF},1)`); if (k >= 1) { ell(x, y + 2, 13 + (now * 5 + n * 4) % 9, 4.5); ink(LAMP, 0.5, 0.9); } } }
    },
    // 一颗话落进池子，岸上的人都收到了
    pond({ s, now, half }) {
      const H = 96, C = [200, 198], RX = 158, RY = 50; sky(1); hills(H, L, R, 1); ground(H, 0.6); tufts(H + 8, 288, half);
      for (const [x, z, y] of [[-70, 0.95, 176], [470, 1, 178], [-220, 1.05, 200], [620, 1, 200]]) if (Math.abs(x - 200) < half + 60) tree(x, y, z, now);
      ell(...C, RX + 5, RY + 4); fill('#2b385e'); ink(PALE, 0.8, 1.1); ell(...C, RX, RY); fill(WATER); ink(LAMP, 0.95, 1.5);
      const drop = cl((s - 2) / 1.5), hit = 3.5, go = cl((s - hit) / 3), a0 = [172, 92], pos = [lerp(a0[0], C[0], ease(drop)), lerp(a0[1], C[1], drop * drop) - Math.sin(Math.PI * drop) * 26];
      g.save(); ell(...C, RX, RY); g.clip(); for (let n = 0; n < 5; n++) seg(70 + n * 9, 170 + n * 13, 330 - n * 12, 170 + n * 13, LAMP, 0.12, 0.7);
      if (s > hit) { for (let n = 0; n < 5; n++) { const k = go * 1.15 - n * 0.2; if (k > 0) { ell(...C, RX * k, RY * k); ink(GOLD, 0.95 - n * 0.12, 2); } } for (let n = 0; n < 3 && go >= 1; n++) { const t = (now * 0.2 + n / 3) % 1; ell(...C, RX * t, RY * t); ink(GOLD, 0.4 * (1 - t), 1); } } g.restore();
      // 他、他的一罐子话
      ell(172, 131, 26, 7); fill('#2b385e'); ink(PALE, 0.9, 1.1); sage(172, 117, 9, now);
      at(240, 138, 0, () => { g.scale(0.95, 0.95); pot(() => { haze(0, -24, 40, 0.8); for (const [x, y] of [[-14, -9], [0, -8], [14, -9], [-22, -22], [-7.5, -21], [7.5, -21], [22, -22], [-15, -34], [0, -34], [15, -34]]) { haze(x, y, 13, 0.7); ell(x, y, 5.2, 5.2); fill('rgba(255,222,150,1)'); ink('255,246,220', 0.9, 0.9); } }); });
      if (s > 1) { const up = ramp(s, 1, 2); if (drop < 1) { const [x, y] = drop > 0 ? pos : [lerp(240, a0[0], up), lerp(80, a0[1], up) - Math.sin(Math.PI * up) * 16]; haze(x, y, 30, 0.9 * up); ell(x, y, 5.4, 5.4); g.globalAlpha = up; fill('rgba(255,220,140,1)'); g.globalAlpha = 1; } else { haze(...C, 44, 0.8); ell(...C, 6, 3.6); fill('rgba(255,220,140,1)'); } }
      for (let n = 0; n < 9; n++) { const t = lerp(-0.1, Math.PI + 0.1, n / 8), x = C[0] + Math.cos(t) * (RX + 17), y = C[1] + Math.sin(t) * (RY + 8), got = ramp(s, 6, 7) * (go > 0.9 ? 1 : 0); haze(x, y, 30, 0.85 * got); folk(x, y, 5.6, 0.6 + 0.4 * got); if (got > 0.05) ring(x, y, 9.5, GOLD, 0.95 * got, 1.5); }
    },
    // 大家自己开的水渠，水到哪里，庄稼长到哪里
    canal({ s, now, half }) {
      const H = 84, dig = ramp(s, 0.2, 4.6), wet = ramp(s, 1.4, 5.6); sky(1); hills(H, L, R, 1); hilltop(74, H, now, 0.8); ground(H, 0.6);
      // 远处的河
      g.fillStyle = WATER; g.fillRect(L, 94, R - L, 17); seg(L, 94, R, 94, LAMP, 0.8, 1.1); seg(L, 111, R, 111, LAMP, 0.8, 1.1); for (let n = 0; n < 40; n++) { const x = L + ((n * 97 + now * 18) % (R - L)); seg(x, 98 + (n % 3) * 4.4, x + 24, 98 + (n % 3) * 4.4, LAMP, 0.5, 0.9); }
      const F = [[196, 252, 126, 176, 246, 160], [292, 372, 126, 298, 396, 160], [40, 176, 126, 10, 156, 160], [6, 176, 188, -30, 166, 246], [206, 392, 188, 214, 426, 246], [-130, 16, 126, -176, -18, 160], [394, 520, 126, 420, 560, 160], [-210, -22, 188, -270, -64, 246], [418, 580, 188, 454, 640, 246], [-300, -154, 126, -360, -200, 160], [544, 680, 126, 588, 740, 160], [-400, -236, 188, -470, -296, 246], [606, 780, 188, 668, 850, 246]];
      const P = [[272, 110], [272, 140], [268, 162], [250, 175], [200, 175], [190, 175]], line = []; for (let n = 0; n < P.length - 1; n++) for (let m = 0; m < 8; m++) line.push([lerp(P[n][0], P[n + 1][0], m / 8), lerp(P[n][1], P[n + 1][1], m / 8)]); line.push(P.at(-1));
      const main = Math.min(1, dig * 2), cut = line.slice(0, Math.max(2, Math.round(line.length * main))), wm = cl(wet * 2), wcut = line.slice(0, Math.max(2, Math.round(line.length * wm))), side = cl(dig * 2 - 1), ws = cl(wet * 2 - 1);
      F.forEach((f, n) => { const cx = (f[0] + f[1]) / 2, far = Math.abs(cx - 230) / 400, t0 = f[2] < 150 && n < 2 ? 3 : 4 + far * 1.2; if (Math.abs(cx - 200) < half + 130) field(f, ramp(s, t0, t0 + 2.2) * 1.15, ramp(s, 6.2, 7.8), now + n, f[2] < 150 ? 4 : 5, f[2] < 150 ? 9 : 13); });
      const arms = [[190, lerp(190, L, side), lerp(190, L, ws)], [250, lerp(250, R, side), lerp(250, R, ws)]];
      const strip = (c, w, a) => { path(cut); g.strokeStyle = c; g.globalAlpha = a; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(); for (const [x, e] of arms) { path([[x, 175], [e, 175]]); if (side > 0) g.stroke(); } g.globalAlpha = 1; };
      strip(`rgb(${BARK})`, 15, 0.9); strip('#1a1524', 12, 1);
      if (wm > 0.03) { g.strokeStyle = '#4a86c4'; g.lineWidth = 9; g.lineCap = g.lineJoin = 'round'; path(wcut); g.stroke(); if (ws > 0) for (const [x, , e] of arms) { path([[x, 175], [e, 175]]); g.stroke(); }
        for (let n = 0; n < 6; n++) { const u = Math.floor(((now * 0.25 + n / 6) % 1) * Math.max(0, wcut.length - 3)); if (wcut[u + 2]) seg(...wcut[u], ...wcut[u + 2], LAMP, 0.85, 1.3); } if (ws > 0) for (const [x, , e] of arms) for (let n = 0; n < 14; n++) { const u = ((now * 26 + n * 44) % 620) * Math.sign(e - x); if (Math.abs(u) < Math.abs(e - x) - 12) seg(x + u, 174 + (n % 3) * 1.6, x + u + 11 * Math.sign(e - x), 174 + (n % 3) * 1.6, LAMP, 0.85, 1.2); } }
      if (main > 0.02) { g.fillStyle = WATER; g.fillRect(262, 95, 20, 16); }
      // 挖渠的人：跟着渠头往前走，最后散在渠边
      const tip = cut.at(-1);
      for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), end = [220 + e * (34 + m * 38), n % 4 < 2 ? 163 : 187], k = side, x = lerp(tip[0] + e * (10 + m * 3), end[0], k), y = lerp(tip[1] - 6 + m * 5, end[1], k), w = Math.max(0, Math.sin(now * 4 + n * 1.3)) * (1 - ramp(s, 4.4, 5)); if (dig < 0.99) { seg(x, y, x - e * 9, y + 8 - w * 13, BARK, 1, 1.7); if (w > 0.3) { ell(x - e * 10, y - w * 8, 2.4, 1.8); fill(`rgba(${BARK},0.95)`); } } folk(x, y, 5, 1); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
