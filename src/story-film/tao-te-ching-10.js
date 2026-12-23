// 《道德经》第 10 章的画面：两股线合成一股、乱的气收拢变软、睡着的婴儿、擦亮的铜镜、松开的线、一开一合的门、看见了却不伸手，和生了万物却不占着的道。没有情节，只画经文说的关系。
// 和第 1 到 9、11 章同一套说法：看得见的东西（形体、万物）= 蓝白线，看不见的（精神、道）= 金光；照着道做事的人是金光，百姓是蓝白光；「玄」= 越往里越暗的一圈圈（紫，同第 6 章）。
// 这一章自己的说法：硬加上去的（乱的气、牵人的线、绑树的绳子）= 橙色，它松开了，东西就活过来。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '让魂魄合在一起', set: 'twine', dur: 7, p: { join: 1 } },
  { at: '能不分离吗', set: 'twine', dur: 8, p: { join: 1, pull: 1 } },
  { at: '集中精气', set: 'breath', dur: 7, p: { calm: 1 } },
  { at: '能像婴儿一样吗', set: 'cradle', dur: 7, p: { sleep: 1 } },
  { at: '这面镜子洗擦干净', set: 'mirror', dur: 7.5, p: {} },
  { at: '能不用心机吗', set: 'rule', dur: 8, p: {} },
  { at: '感官一开一合', set: 'gate', dur: 7, p: { flow: 1 } },
  { at: '守着柔静', set: 'gate', dur: 7, p: { flow: 1, hen: 1 } },
  { at: '明白通达四方', set: 'four', dur: 7, p: { far: 1 } },
  { at: '能做到无为吗', set: 'four', dur: 8, p: { far: 1, near: 1 } },
  { at: '生养万物，养育万物', set: 'all', dur: 7, p: { born: 1 } },
  { at: '生了它们却不占有', set: 'all', dur: 8, p: { born: 1, own: 1 } },
  { at: '做了事却不倚仗', set: 'canal', dur: 8, p: {} },
  { at: '让它们成长却不主宰', set: 'grove', dur: 8, p: {} },
  { at: '这叫作玄德', set: 'deep', dur: 8, p: { down: 1 } },
];
// 起始样子：散开的两股线、乱的气、镜子上的污、牵人的线、绑树的绳子，一开始都是有的，演的是它们变了
const START = { twine: { join: 0, pull: 0 }, breath: { calm: 0 }, cradle: { sleep: 0 }, mirror: { x: 0 }, rule: { x: 0 }, gate: { flow: 0, hen: 0 }, four: { far: 0, near: 0 }, all: { born: 0, own: 0 }, canal: { x: 0 }, grove: { x: 0 }, deep: { down: 0 } };

const BODY = '#18233f', LAND = '#111a33', WOOD = '#22304f', LEAF = '150,206,186', WARM = '240,168,112', CLAY = '224,178,142', WATER = '120,170,235', DEEP = '132,126,208';

const TUFTS = (() => { const q = seeded(1009); return Array.from({ length: 170 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
// 气：乱的时候在哪、朝哪、有多长；收拢以后是哪一条弯线
const BREATHS = (() => { const q = seeded(331); return Array.from({ length: 44 }, (_, n) => ({ x: -190 + q() * 780, y: 6 + q() * 250, a: q() * TAU, l: 46 + q() * 46, z: 5 + q() * 7, t: q() * 9, arm: (n / 44) * TAU + q() * 0.1, r: 96 + q() * 150 })); })();
// 镜子上的污：[x, y, 大小, 浓淡]，圆心在原点，半径 80
const SPOTS = (() => { const q = seeded(577); return Array.from({ length: 80 }, () => { const a = q() * TAU, r = Math.sqrt(q()) * 74; return [Math.cos(a) * r, Math.sin(a) * r, 5 + q() * 12, 0.4 + q() * 0.4]; }); })();
const GLINTS = (() => { const q = seeded(83); return Array.from({ length: 26 }, () => { const a = q() * TAU, r = Math.sqrt(q()) * 72; return [Math.cos(a) * r, Math.sin(a) * r, 0.6 + q() * 0.9, q() * 9]; }); })();
// 屋子 [x, 大小]，和屋前的百姓 [x, y, 相位, 走多远]
const HOMES = [[40, 0.95], [108, 0.8], [296, 0.82], [362, 1], [-40, 0.9], [-124, 1], [-214, 0.85], [-306, 1], [-390, 0.9], [440, 0.86], [528, 1], [616, 0.9], [706, 1], [790, 0.88]];
const FOLK = (() => { const q = seeded(229); return [[36, 240], [78, 226], [112, 250], [156, 236], [246, 246], [288, 228], [324, 248], [370, 236], [-22, 246], [-90, 232], [-170, 246], [430, 244], [500, 230], [586, 246]].map(([x, y], n) => [x, y, q() * 9, 7 + q() * 8, n]); })();
const PLACES = [['hill', 86, 144, 0.62], ['hill', 318, 144, 0.72], ['tree', 60, 172, 0.8], ['tree', 104, 166, 0.66], ['house', 336, 172, 0.5], ['tree', 292, 163, 0.6], ['tree', 372, 174, 0.8], ['house', 74, 236, 0.72], ['flower', 134, 246, 1.1], ['tree', 28, 240, 1.15],
  ['hill', -40, 144, 0.8], ['hill', 470, 144, 0.8], ['hill', -210, 144, 0.9], ['hill', 640, 144, 0.9], ['house', -60, 172, 0.55], ['tree', -120, 174, 0.8], ['tree', -30, 238, 1.2], ['house', -150, 240, 0.8], ['tree', -260, 236, 1.2], ['tree', 450, 172, 0.8], ['house', 520, 174, 0.55], ['tree', 440, 240, 1.2], ['house', 540, 240, 0.8], ['tree', 640, 236, 1.2]];
// 万物：[哪一种, x, y, 大小, 圈松开以后往外走多少]。中间几样一定看得见
const THINGS = [['tree', 118, 184, 1.1], ['tree', 284, 182, 1.15], ['flower', 146, 212, 1.2], ['grass', 104, 222, 1.2], ['flower', 262, 214, 1.2], ['grass', 300, 220, 1.25], ['fish', 172, 236, 1], ['fish', 230, 242, 0.9], ['bird', 150, 116, 1.1], ['bird', 246, 104, 1.1], ['bird', 206, 80, 0.9], ['tree', 156, 172, 0.8], ['tree', 246, 170, 0.8]];
const SPREAD = [['tree', 40, 196, 1.1], ['tree', 362, 196, 1.1], ['flower', 60, 238, 1.1], ['grass', 346, 240, 1.2], ['grass', 16, 226, 1.1], ['flower', 386, 226, 1.1], ['tree', -40, 190, 1.2], ['tree', 446, 190, 1.2], ['flower', -80, 226, 1.1], ['grass', -150, 236, 1.2], ['tree', -190, 196, 1.1], ['flower', 500, 230, 1.1], ['grass', 560, 240, 1.2], ['tree', 600, 196, 1.1]];
const CROPS = (() => { const q = seeded(701), out = []; for (let row = 0; row < 5; row++) for (let x = L + 8; x < R; x += 17 + row * 1.5) out.push([x + (q() - 0.5) * 5, 182 + row * 17 + q() * 3, 0.75 + row * 0.1 + q() * 0.15, q()]); return out; })();
// 五种长法：[x, 地面 y, 高, 往哪边弯, 树冠]，绑着的时候都一样高、一样直
const GROVE = [[42, 226, 104, 16, 'round'], [122, 234, 142, -8, 'pine'], [198, 226, 84, 12, 'wide'], [282, 234, 122, 8, 'willow'], [362, 226, 94, -9, 'flat'],
  [-38, 234, 120, -12, 'willow'], [-118, 226, 100, 12, 'round'], [-198, 234, 136, 6, 'pine'], [-280, 226, 90, -20, 'wide'], [-362, 234, 110, 12, 'flat'], [442, 234, 138, 8, 'pine'], [522, 226, 96, -18, 'round'], [604, 234, 116, 14, 'willow'], [686, 226, 92, 20, 'wide'], [768, 234, 108, -12, 'flat']];
const ABOVE = [['tree', 40, 0.95], ['flower', 78, 0.95], ['house', 118, 0.62], ['tree', 164, 0.8], ['grass', 200, 1], ['flower', 236, 1], ['tree', 278, 1], ['grass', 316, 1], ['house', 356, 0.62], ['tree', -10, 0.8], ['flower', -58, 1], ['tree', -110, 1], ['house', -176, 0.62], ['tree', -240, 0.9], ['grass', -300, 1], ['tree', -366, 1], ['tree', 410, 0.9], ['flower', 456, 1], ['tree', 510, 1], ['house', 574, 0.62], ['tree', 636, 0.9], ['grass', 700, 1], ['tree', 766, 1]];

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c === GOLD ? '255,226,158' : c},${cl(0.9 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.36 * a)})`); q.addColorStop(0.7, `rgba(${c},${cl(0.08 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const oval = (x, y, r, a, sx, sy, c) => { g.save(); g.translate(x, y); g.scale(sx, sy); haze(0, 0, r, a, c); g.restore(); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.4) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const bird = (x, y, z, t) => { const w = Math.sin(t) * 5; at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-14, -w); g.quadraticCurveTo(-6, -6 - w * 0.4, 0, 0); g.quadraticCurveTo(6, -6 - w * 0.4, 14, -w); ink(LAMP, 0.95, 1.7); }); };
  // 和第 2 章同一套草木
  const THING = {
    tree: (now, t) => { seg(0, 0, 0, -24, PALE, 0.9, 2.2); const w = Math.sin(now * 0.8 + t) * 0.8; for (const [x, y, r] of [[-9, -27, 9], [9, -28, 9], [0, -37, 12]]) { ell(x + w, y, r, r * 0.92); fill('#1b3548'); ink(LEAF, 0.85, 1); g.beginPath(); g.arc(x + w, y, r * 0.62, 0.2, 1.9); ink(LEAF, 0.4, 0.7); } },
    grass: (now, t) => { for (let n = -3; n <= 3; n++) { const w = Math.sin(now * 1.2 + t + n * 0.4) * 1.5; g.beginPath(); g.moveTo(n * 1.4, 0); g.quadraticCurveTo(n * 2, -9, n * 4 + w, -17 + Math.abs(n) * 2.4); ink(LEAF, 0.85, 1.1); } },
    flower: (now, t) => { const w = Math.sin(now + t) * 1.2; for (const [x, h] of [[-6, 13], [0, 20], [7, 15]]) { g.beginPath(); g.moveTo(x * 0.3, 0); g.quadraticCurveTo(x * 0.4, -h * 0.6, x + w, -h); ink(LEAF, 0.8, 0.9); for (let n = 0; n < 5; n++) { const a = (n / 5) * TAU + t; ell(x + w + Math.cos(a) * 2.3, -h + Math.sin(a) * 2.3, 1.7, 1.7); fill('rgba(232,240,255,0.9)'); } } },
    hill: () => { path([[-62, 0], [-34, -30], [-22, -23], [0, -56], [20, -28], [32, -35], [62, 0]]); g.closePath(); fill('#1a2748'); ink(PALE, 0.8, 1.2); for (const [x, y, n] of [[0, -54, 4], [-34, -29, 2], [32, -34, 2]]) for (let m = 0; m < n; m++) seg(x + m * 3, y + m * 9, x + 7 + m * 4, y + 12 + m * 8, PALE, 0.34, 0.7); },
    house: () => { g.beginPath(); g.rect(-26, -30, 52, 30); fill('#1c2947'); ink(PALE, 0.8, 1.1); for (let y = -24; y < 0; y += 6) seg(-25, y, 25, y, PALE, 0.18, 0.5); path([[-35, -28], [-20, -48], [20, -48], [35, -28]]); g.closePath(); fill('#1a2442'); ink(LAMP, 0.9, 1.3); for (let n = 1; n < 10; n++) seg(lerp(-20, 20, n / 10), -47, lerp(-34, 34, n / 10), -29, PALE, 0.32, 0.6); g.beginPath(); g.rect(-6, -20, 12, 20); fill('#0a1022'); ink(PALE, 0.8, 0.9); for (const x of [-19, 11]) { g.beginPath(); g.rect(x, -21, 8, 8); fill(`rgba(${GOLD},0.7)`); ink(PALE, 0.7, 0.7); } },
    fish: (now, t) => { const w = Math.sin(now * 3 + t) * 2.4; g.beginPath(); g.moveTo(13, 0); g.quadraticCurveTo(2, -7, -8, 0); g.quadraticCurveTo(2, 7, 13, 0); fill('#22406a'); ink(LAMP, 0.95, 1.1); path([[-8, 0], [-15, -5 + w], [-13, w * 0.6], [-15, 5 + w], [-8, 0]]); ink(LAMP, 0.95, 1); for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(5 - n * 4, 0, 3, 2.2, 4.1); ink(PALE, 0.5, 0.6); } },
    bird: () => {},
  };
  const put = (kind, x, y, z, now, k = 1) => { if (k <= 0.01) return; if (kind === 'bird') bird(x, y, z * k, now * 5 + x); else at(x, y, 0, () => { g.scale(z * k, z * k); THING[kind](now, x); }); };

  /** 一只伏在窝里的母鸟，窝底在原点 */
  const hen = (now) => {
    const b = Math.sin(now * 1.3) * 0.7;
    // 窝的后沿
    ell(0, -15, 47, 11); fill('#141d36'); ink(CLAY, 0.7, 1);
    g.beginPath(); g.moveTo(-34, -20); g.bezierCurveTo(-32, -44 - b, -8, -46 - b, 6, -46 - b); g.bezierCurveTo(12, -48, 13, -60, 22, -62); g.bezierCurveTo(33, -64, 36, -52, 32, -46); g.bezierCurveTo(38, -34, 34, -18, 20, -12); g.lineTo(-24, -12); g.closePath(); fill('#2a3a62'); ink(LAMP, 1, 1.5);
    path([[-33, -24], [-58, -35], [-56, -28], [-60, -25], [-52, -22], [-32, -17]]); fill('#2a3a62'); ink(LAMP, 0.95, 1.3); seg(-54, -30, -36, -22, LAMP, 0.4, 0.7);
    path([[34, -56], [42, -53], [34, -51]]); g.closePath(); fill('#7a5f2c'); ink(GOLD, 1, 1);
    // 眼睛闭着：一道弯线
    g.beginPath(); g.arc(27, -56, 2.6, 0.3, 2.8); ink(LAMP, 0.95, 1.1);
    g.beginPath(); g.moveTo(8, -38 - b); g.bezierCurveTo(-8, -42 - b, -28, -36 - b, -40, -22); g.bezierCurveTo(-20, -14, 6, -18, 8, -38 - b); fill('#223156'); ink(LAMP, 0.9, 1.1);
    for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(3 - n * 3, -33 + n * 2.4 - b); g.quadraticCurveTo(-12 - n * 2, -30 + n * 2.6, -31 + n, -24 + n * 1.6); ink(PALE, 0.5, 0.7); }
    for (let r = 0; r < 3; r++) for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(13 + n * 5 - r * 1.5, -37 + r * 7, 2.8, 0.3, 2.8); ink(PALE, 0.45, 0.6); }
    // 窝的前沿：一根根草
    g.beginPath(); g.moveTo(-48, -17); g.quadraticCurveTo(0, -4, 48, -17); g.quadraticCurveTo(36, 7, 0, 7); g.quadraticCurveTo(-36, 7, -48, -17); fill('#3a2c26'); ink(CLAY, 0.95, 1.2);
    for (let n = 0; n < 24; n++) { const x = -42 + n * 3.6, k = 1 - (x / 48) ** 2, e = n % 2 ? 1 : -1; g.beginPath(); g.moveTo(x - e * 7, -14 + 7 * k); g.quadraticCurveTo(x, -4 + 6 * k, x + e * 8, -9 + 11 * k); ink(CLAY, 0.6, 0.8); }
    for (const [x, d] of [[-50, -8], [-44, -11], [47, 9], [51, 5]]) seg(x * 0.86, -13, x + d * 0.4, -21, CLAY, 0.7, 0.9);
  };

  const road = [[126, 154], [136, 170], [164, 184], [180, 200], [168, 218], [176, 236], [206, 254], [222, 300]];
  const along = (pts, t) => { const m = cl(t) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(m)), u = m - i, P = (n) => pts[Math.max(0, Math.min(pts.length - 1, n))]; return [0, 1].map((d) => { const [a, b, c, e] = [P(i - 1)[d], P(i)[d], P(i + 1)[d], P(i + 2)[d]]; return b + 0.5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - e + u * (3 * (b - c) + e - a))); }); };

  return {
    // 精神（金）和形体（蓝白）两股线，绕着中间那个「一」合起来；心一跑远就散开，再收回来
    twine({ s, now, p, B, half }) {
      const tight = p.pull, away = B.p.pull ? ramp(s, 0.4, 2.2) * (1 - ramp(s, 3.6, 6.6)) : 0, open = cl(1 - p.join + away * 0.85);
      sky(0.9); hills(262, L, R, 0.7); ground(264, 0.6); tufts(268, 296, half);
      const one = 0.55 + 0.45 * (1 - open);
      oval(200, 140, 120, 0.5 * one, 0.7, 1.15); seg(200, -140, 200, 262, GOLD, 0.3 * one, 1);
      const X = (e, y) => { const near = Math.exp(-(((y - 140) / 46) ** 2)), amp = lerp(lerp(17, 6.5, tight) + lerp(24, 15, tight) * near, 104 + 22 * Math.sin(y * 0.021 + e + now * 0.7), open), t = (y - 140) * lerp(0.062, 0.135, tight) + now * 0.35; return [200 + lerp(e * Math.cos(t) * amp, e * amp + Math.sin(y * 0.04 + now * 1.1 + e) * 15, ease(open * 1.5)), open > 0.3 ? e : -e * Math.sin(t)]; };
      const strand = (e, front) => {
        const c = e < 0 ? GOLD : LAMP, runs = []; let run = null;
        for (let y = -140; y <= 264; y += 3) { const [x, z] = X(e, y); if ((z > 0) === front) { if (!run) runs.push((run = [])); run.push([x, y]); } else { if (run) run.push([x, y]); run = null; } }
        for (const r of runs) { if (r.length < 2) continue; path(r); ink(e < 0 ? '92,70,34' : '38,54,92', 1, 9); for (const d of [-4, -1.4, 1.4, 4]) { path(r.map(([x, y]) => [x + d + Math.sin(y * 0.16 + d) * 0.7, y])); ink(c, front ? 0.95 : 0.5, 1.1); } }
      };
      for (const e of [-1, 1]) strand(e, false);
      haze(200, 140, lerp(44, 74, tight * one), one); light(200, 140, lerp(9, 11, tight) * (1 + 0.04 * Math.sin(now * 1.8)), GOLD, one);
      for (const e of [-1, 1]) strand(e, true);
      // 往两边拉的劲
      const tug = B.p.pull ? ramp(s, 0.2, 1.2) : 0; if (tug > 0.02) for (const e of [-1, 1]) for (let n = 0; n < 6; n++) { const y = 40 + n * 36, t = (now * 0.45 + n * 0.37) % 1, x = 200 + e * (lerp(62, 132, away) + t * 66), a = tug * 0.95 * Math.sin(Math.PI * t); seg(x, y, x + e * 30, y, WARM, a, 1.6); path([[x + e * 23, y - 5], [x + e * 30, y], [x + e * 23, y + 5]]); ink(WARM, a, 1.6); }
    },

    // 气：一开始一截一截又急又乱，收拢以后是一圈圈软的弯线，往中间那一点去
    breath({ now, p, half }) {
      const k = p.calm; sky(0.7); hills(262, L, R, 0.6); ground(264, 0.6); tufts(268, 296, half);
      haze(200, 138, 130, 0.75 * k);
      for (const b of BREATHS) {
        const pts = [], pin = [];
        for (let n = 0; n <= 40; n++) {
          const u = n / 40, saw = Math.sin(u * TAU * 2.5 + b.t + now * 5) * b.z * 1.15, wob = Math.sin(u * 9 - now * 3 + b.t) * 3, dx = (u - 0.5) * b.l;
          const x0 = b.x + Math.cos(b.a) * dx - Math.sin(b.a) * (saw + wob), y0 = b.y + Math.sin(b.a) * dx + Math.cos(b.a) * (saw + wob);
          const r = lerp(b.r, 12, u), t = b.arm + 1.9 * u + now * 0.12, x1 = 200 + Math.cos(t) * r * 1.12, y1 = 138 + Math.sin(t) * r * 0.66;
          pin.push([x1, y1]); pts.push([lerp(x0, x1, k), lerp(y0, y1, k)]);
        }
        path(pts); ink(WARM, 0.8 * (1 - k), 1.2); path(pts); ink(LAMP, 0.55 * k, 1.1);
        if (k > 0.5) { const [x, y] = pin[Math.floor(((now * 0.16 + b.t) % 1) * 40)]; ell(x, y, 1.6, 1.6); fill(`rgba(255,226,158,${(k - 0.5) * 1.8})`); }
      }
      light(200, 138, lerp(4, 9, k) * (1 + 0.07 * Math.sin(now * 1.5)), GOLD, 0.4 + 0.6 * k);
    },

    // 竹篮里睡着的婴儿：一点小小的光，盖着软布，呼吸一下一下很匀
    cradle({ now, p, half }) {
      const k = p.sleep, b = 0.5 + 0.5 * Math.sin(now * 1.5), rock = Math.sin(now * 1.1) * lerp(0.13, 0.03, k); sky(0.95); hills(222, L, R, 0.8); ground(224); tufts(232, 292, half);
      ell(200, 238, 104, 9); fill('rgba(4,8,20,0.55)');
      at(200, 238, rock, () => {
        const bowl = () => { g.beginPath(); g.moveTo(-104, -76); g.quadraticCurveTo(-94, -6, -52, -4); g.lineTo(52, -4); g.quadraticCurveTo(94, -6, 104, -76); g.quadraticCurveTo(0, -46, -104, -76); g.closePath(); };
        ell(0, -76, 104, 21); fill('#0d1529'); ink(CLAY, 0.8, 1.6);
        // 里面垫的软布，和枕着的地方
        g.beginPath(); g.moveTo(-90, -74); g.bezierCurveTo(-66, -104, -34, -98, -8, -96); g.bezierCurveTo(32, -94, 66, -98, 90, -74); g.quadraticCurveTo(0, -46, -90, -74); fill('#2b3b63'); ink(LAMP, 0.8, 1.2);
        haze(-30, -96, lerp(38, 58, k) + 26 * b * k, 0.95); // 光跟着呼吸一胀一缩
        light(-30, -97, 9 + b * 0.8, GOLD, 1);
        // 盖在身上的布，跟着呼吸一起一落
        const h = lerp(4, 14, b) * k; g.save(); g.translate(92, 0); g.scale(lerp(0.3, 1, k), 1); g.translate(-92, 0); g.beginPath(); g.moveTo(-22, -80); g.bezierCurveTo(-8, -98 - h, 40, -102 - h, 94, -76); g.quadraticCurveTo(40, -52, -30, -60); g.quadraticCurveTo(-30, -72, -22, -80); fill('#38507f'); ink(LAMP, 1, 1.5);
        for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(-10 + n * 18, -84 - h * 0.5 + n); g.quadraticCurveTo(-2 + n * 18, -72, -14 + n * 20, -60); ink(LAMP, 0.35, 0.8); } g.restore();
        bowl(); fill('#3a2c26'); g.save(); bowl(); g.clip(); // 竹篾一横一竖
        for (let r = 0; r < 9; r++) for (let n = 0; n < 24; n++) { const x = -108 + n * 9.4 + (r % 2) * 4.7, y = -74 + r * 8.4 + 14 * (1 - (x / 104) ** 2); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 3.6, y - 3.4, x + 7.4, y); ink(CLAY, 0.62, 1.1); }
        g.restore(); bowl(); ink(CLAY, 1, 1.7);
        g.beginPath(); g.moveTo(-104, -76); g.quadraticCurveTo(0, -46, 104, -76); ink(CLAY, 1, 4); g.beginPath(); g.moveTo(-104, -76); g.quadraticCurveTo(0, -46, 104, -76); ink('91,67,52', 1, 1.6);
        g.beginPath(); g.moveTo(-74, -5); g.quadraticCurveTo(0, 7, 74, -5); ink(CLAY, 0.95, 4); // 底下弯弯的脚，能摇
      });
    },

    // 铜镜：布一行一行擦过去，污没了，照出镜子前面的那点光
    mirror({ s, now, half }) {
      const t = cl((s - 0.5) / 5.2), done = ramp(s, 5.6, 7), CY = 126, RR = 80; sky(0.7); hills(222, L, R, 0.55); ground(224); tufts(234, 292, half, 0.35);
      const rows = 6, m = t * rows, row = Math.min(rows - 1, Math.floor(m)), u = t >= 1 ? 1 : m - row, cy = -68 + row * 27, cx = (row % 2 ? -1 : 1) * lerp(-78, 78, u);
      const wiped = (x, y) => { const r = cl(Math.round((y + 68) / 27), 0, rows - 1), v = (r % 2 ? 78 - x : x + 78) / 156; return ease((m - r - v) * 5); };
      haze(200, CY, 150, 0.35 * done, LAMP);
      // 木架
      for (const e of [-1, 1]) { path([[200 + e * 62, 60], [200 + e * 98, 60], [200 + e * 96, 226]]); ink(PALE, 0.9, 6); path([[200 + e * 62, 60], [200 + e * 98, 60], [200 + e * 96, 226]]); ink('34,48,79', 1, 3.6); g.beginPath(); g.roundRect(200 + e * 96 - 22, 222, 44, 8, 3); fill(WOOD); ink(PALE, 0.9, 1.1); }
      g.beginPath(); g.roundRect(104, 210, 192, 7, 3); fill(WOOD); ink(PALE, 0.9, 1.1);
      ell(200, CY, RR + 9, RR + 9); fill('#5a4524'); ink(GOLD, 1, 1.8); ring(200, CY, RR + 5, GOLD, 0.5, 0.7); for (let n = 0; n < 48; n++) { const a = (n / 48) * TAU; seg(200 + Math.cos(a) * (RR + 2), CY + Math.sin(a) * (RR + 2), 200 + Math.cos(a + 0.05) * (RR + 8), CY + Math.sin(a + 0.05) * (RR + 8), GOLD, 0.55, 0.7); }
      g.save(); ell(200, CY, RR, RR); g.clip(); g.translate(200, CY);
      const q = g.createLinearGradient(-60, -80, 50, 80); q.addColorStop(0, '#3a5588'); q.addColorStop(0.5, '#22365f'); q.addColorStop(1, '#2f4878'); g.fillStyle = q; g.fillRect(-90, -90, 180, 180);
      for (const [x, y, r, a] of GLINTS) { ell(x, y, r, r); fill(`rgba(232,240,255,${0.55 + 0.35 * Math.sin(now * 1.3 + a)})`); }
      haze(0, 14, 58, 0.95); light(0, 14, 9, GOLD, 1);
      // 还没擦到的：一层暗，加一块块污
      for (let r = 0; r < rows; r++) for (let n = 0; n < 26; n++) { const x = -78 + n * 6.24, y = -68 + r * 27, k = 1 - wiped(x, y); if (k > 0.01) { g.fillStyle = `rgba(48,42,46,${0.93 * k})`; g.fillRect(x - 3.3, y - 13.7, 6.8, 27.4); } }
      for (const [x, y, r, a] of SPOTS) { const k = 1 - wiped(x, y); if (k <= 0.01) continue; ell(x, y, r, r * 0.8); fill(`rgba(126,104,74,${a * k})`); ell(x, y, r * 0.6, r * 0.45); ink('176,146,104', 0.4 * k, 0.7); }
      for (let n = 0; n < 3; n++) seg(-62 + n * 11, -20 + n * 3, -20 + n * 11, -66 + n * 3, '255,255,255', 0.5 * done * (1 - n * 0.25), 2.2 - n * 0.5);
      g.restore(); ring(200, CY, RR, GOLD, 0.9, 1.2);
      // 那块布，擦完放在架子上
      const x = lerp(200 + cx * 0.94, 262, done), y = lerp(CY + cy * 0.94, 208, done); at(x, y, Math.sin(now * 8) * 0.12 * (1 - done), () => { g.beginPath(); g.moveTo(-17, -9); g.quadraticCurveTo(-4, -15, 15, -10); g.quadraticCurveTo(21, 2, 14, 11); g.quadraticCurveTo(-3, 6, -18, 10); g.quadraticCurveTo(-13, 0, -17, -9); fill('#c3cfe8'); ink('255,255,255', 0.95, 1.2); for (const d of [-8, 0, 8]) { g.beginPath(); g.moveTo(d, -9); g.quadraticCurveTo(d + 4, 0, d - 2, 8); ink('70,88,130', 0.7, 0.9); } });
      haze(200, 250, 36, 0.9); light(200, 250, 7, GOLD, 1);
    },

    // 管事的人在高处。一开始每个人身上都牵着一根线，后来一根根松开，掉在地上，大家自己走动
    rule({ s, now, half }) {
      const G = 212, T = [200, 118]; sky(0.95); hills(G - 6, L, R, 0.8); ground(G);
      for (const [x, z] of HOMES) if (Math.abs(x - 200) < half + 50) put('house', x, G + 4, z * 1.25, now);
      // 他站的土台，一级一级
      for (let n = 0; n < 5; n++) { const w = 92 - n * 15, y = G + 12 - n * 18; g.beginPath(); g.rect(200 - w / 2 - 6, y - 18, w + 12, 18); fill(n % 2 ? '#1d2a4b' : BODY); ink(PALE, 0.8, 1.1); for (let x = -w / 2 + 4 + (n % 2) * 6; x < w / 2; x += 13) seg(200 + x, y - 14, 200 + x + 7, y - 14, PALE, 0.25, 0.6); }
      tufts(236, 294, half, 0.3); const all = ramp(s, 2.2, 6.6);
      haze(T[0], T[1], lerp(46, 104, all), 0.85); light(T[0], T[1], 8, GOLD, 1);
      for (const [x0, y0, t, far, n] of FOLK) {
        const off = ramp(s, 2.2 + (n % 8) * 0.38, 3.4 + (n % 8) * 0.38), jerk = Math.sign(Math.sin(now * 3.2 + t)) * 3 * (1 - off), x = x0 + jerk + Math.sin(now * 0.6 + t) * far * off, y = y0 - (1 - off) * 3 + Math.sin(now * 1.2 + t) * 2 * off;
        if (off < 0.99) { g.beginPath(); g.moveTo(...T); const mx = (T[0] + x) / 2, my = (T[1] + y) / 2 + off * 60; g.quadraticCurveTo(mx, my, lerp(x, x0, off), lerp(y, y0 + 7, off)); ink(WARM, 0.95 * (1 - off * 0.8), 1.5); if (off < 0.3) ring(x, y, 9, WARM, 0.95 * (1 - off * 3), 1.4); }
        if (off > 0.4) { const k = ramp(off, 0.4, 1); g.beginPath(); for (let m = 0; m <= 16; m++) { const u = m / 16; g.lineTo(x0 - 26 + u * 52 + Math.sin(u * 13) * 6, y0 + 10 + Math.cos(u * 11 + n) * 3.4); } ink(WARM, 0.6 * k, 1.2); }
        light(x, y, 5, LAMP, 1);
      }
    },

    // 天门：两扇门一开一合，外面的光和风一阵阵进来；门前的母鸟一动不动
    gate({ s, now, p, B, half }) {
      const G = 198, W = 58, H = 128, a = (0.5 - 0.5 * Math.cos(now * 1.05 + 2)) * p.flow, th = a * 1.32, k = ramp(p.hen, 0, 0.4);
      sky(0.8); clouds(0.75, 60); hills(G, L, R, 0.7); ground(G); tufts(212, 294, half);
      // 门洞外面的亮光
      g.beginPath(); g.rect(200 - W, G - H, W * 2, H); fill('#0a1022'); g.save(); g.beginPath(); g.rect(200 - W, G - H, W * 2, H); g.clip(); oval(200, G - 62, 92, 0.95 * a, 1, 1.1, LAMP); g.restore();
      if (a > 0.02) { path([[200 - W * a, G], [200 + W * a, G], [200 + W * 2.1 * a, G + 66], [200 - W * 2.1 * a, G + 66]]); g.closePath(); const q = g.createLinearGradient(0, G, 0, G + 66); q.addColorStop(0, `rgba(${LAMP},${0.45 * a})`); q.addColorStop(1, `rgba(${LAMP},0)`); g.fillStyle = q; g.fill(); }
      // 门扇：开的时候朝外面这边转
      for (const e of [-1, 1]) {
        const x0 = 200 + e * W, x1 = x0 - e * W * Math.cos(th), d = Math.sin(th) * 15, leaf = () => { path([[x0, G - H], [x1, G - H - d * 0.6], [x1, G + d], [x0, G]]); g.closePath(); };
        leaf(); fill('#26375f'); ink(LAMP, 1, 1.5);
        for (let r = 1; r < 8; r++) { const v = r / 8; seg(x0, G - H * v, x1, lerp(G + d, G - H - d * 0.6, v), PALE, 0.3, 0.7); for (let n = 1; n < 5; n++) if (r % 2) { const u = n / 5; ell(lerp(x0, x1, u), lerp(G - H * v, lerp(G + d, G - H - d * 0.6, v), u), 1.7 * Math.max(0.35, Math.cos(th)), 1.7); fill(`rgba(${GOLD},0.95)`); } }
        const rx = lerp(x0, x1, 0.84), ry = lerp(G - H * 0.5, G - H * 0.5 + d * 0.2, 0.84); ell(rx, ry + 5, 4.6 * Math.max(0.3, Math.cos(th)), 5.4); ink(GOLD, 1, 1.5);
      }
      // 柱子、横梁、瓦顶
      for (const e of [-1, 1]) { g.beginPath(); g.rect(200 + e * (W + 8) - 8, G - H - 8, 16, H + 10); fill('#1c2947'); ink(LAMP, 0.95, 1.4); for (let y = G - H; y < G; y += 12) seg(200 + e * (W + 8) - 6, y, 200 + e * (W + 8) + 6, y, PALE, 0.25, 0.6); }
      g.beginPath(); g.rect(200 - W - 24, G - H - 18, (W + 24) * 2, 13); fill('#22304f'); ink(LAMP, 0.95, 1.3);
      g.beginPath(); g.moveTo(200 - W - 48, G - H - 20); g.quadraticCurveTo(200 - W - 6, G - H - 28, 200 - W + 6, G - H - 50); g.lineTo(200 + W - 6, G - H - 50); g.quadraticCurveTo(200 + W + 6, G - H - 28, 200 + W + 48, G - H - 20); g.closePath(); fill('#1a2442'); ink(LAMP, 1, 1.6); for (let n = 1; n < 20; n++) { const u = n / 20; g.beginPath(); g.moveTo(lerp(200 - W + 6, 200 + W - 6, u), G - H - 49); g.quadraticCurveTo(lerp(200 - W - 4, 200 + W + 4, u), G - H - 30, lerp(200 - W - 44, 200 + W + 44, u), G - H - 21); ink(PALE, 0.4, 0.7); }
      seg(200 - W + 2, G - H - 51, 200 + W - 2, G - H - 51, LAMP, 1, 3);
      // 外面的东西从门里一点点涌进来，绕过那只鸟
      for (let n = 0; n < 46; n++) { const e = n % 2 ? 1 : -1, t = (now * 0.22 + n * 0.618) % 1, w = ((n * 0.37) % 1), x = 200 + e * (w * W * 0.8 * Math.min(1, a * 1.2) * (1 + t * 1.6) + 52 * k * ramp(t, 0.3, 0.6)), y = G - 100 + (n % 5) * 14 + t * (104 + (n % 4) * 8), q = 1.2 + t * 1.6, v = a * Math.sin(Math.PI * t); ell(x, y, q, q); fill(`rgba(${n % 3 ? LAMP : '255,240,206'},${0.95 * v})`); }
      // 门里面的那个人：外面的东西都往他这里来
      if (k < 0.99) { haze(200, 240, 46, 0.95 * (1 - k) * p.flow); light(200, 240, 8, GOLD, (1 - k) * p.flow); }
      if (k > 0.01) { g.globalAlpha = k; oval(200, 222, 84, 0.6, 1.2, 0.6); at(200, 248, 0, () => { g.scale(1.12, 1.12); hen(now); }); g.globalAlpha = 1; }
    },

    // 站在中间看四方：光沿着四条路照出去，什么都看清了。看见小苗，手伸过去，又收回来
    four({ s, now, p, B, half }) {
      const H = 142, C = [200, 194], k = p.far, near = B.p.near ? 1 : 0, reach = near * ramp(s, 0.3, 1.7) * (1 - ramp(s, 2.9, 4.4)), grow = near * ramp(s, 4.2, 7.4);
      sky(1); ground(H, 0.6); const lit = (x, y) => ramp(k * 1.25, Math.min(0.9, Math.hypot((x - 200) / 420, (y - 194) / 150)) * 0.8, Math.min(0.9, Math.hypot((x - 200) / 420, (y - 194) / 150)) * 0.8 + 0.3);
      g.save(); g.beginPath(); g.rect(L, H, R - L, 400); g.clip(); oval(C[0], C[1], 150, 0.42 * k, 2.9, 0.75); g.restore();
      // 四条路
      const ways = [[[-420, 202], [-420, 186], [820, 186], [820, 202]], [[197, H], [203, H], [252, 320], [148, 320]]]; for (const w of ways) { path(w); g.closePath(); fill('#24345a'); } seg(L, 186, R, 186, PALE, 0.7, 1); seg(L, 202, R, 202, PALE, 0.7, 1); seg(197, H, 148, 320, PALE, 0.7, 1); seg(203, H, 252, 320, PALE, 0.7, 1); ell(200, 194, 30, 11); fill('#2b3d69'); ink(PALE, 0.8, 1);
      const places = (front) => { for (const [kind, x, y, z] of PLACES) { if (y > 200 !== front || Math.abs(x - 200) > half + 60) continue; const v = lit(x, y); g.globalAlpha = 0.16 + 0.84 * v; put(kind, x, y, z, now); g.globalAlpha = 1; } }; places(false);
      // 照出去的光，一段段沿着路走
      const far = Math.min(620, half + 20); for (const [dx, dy, len, w] of [[-1, 0, far, 1], [1, 0, far, 1], [0, -1, 50, 0.6], [0, 1, 92, 1.4]]) { const e = len * k; seg(200, 194, 200 + dx * e, 194 + dy * e, GOLD, 0.85, 2.4 * w); const m = Math.ceil(len / 46); for (let n = 0; n < m; n++) { const t = ((now * 0.16 * (46 / len) * 4 + n / m) % 1) * e; ell(200 + dx * t, 194 + dy * t, 2.5 * w, 2.5 * w); fill('rgba(255,240,206,0.95)'); } }
      places(true);
      // 小苗，在右前方的一小块地里
      const X = 316, Y = 244, h = lerp(20, 66, grow) + reach * 7; g.globalAlpha = 0.16 + 0.84 * k; ell(X, Y + 2, 34, 8); fill('#33291f'); ink(CLAY, 0.8, 1); for (const d of [-18, -6, 7, 19]) seg(X + d - 4, Y + 3, X + d + 4, Y + 1, CLAY, 0.5, 0.8);
      const sway = Math.sin(now * 1.1) * 1.4 * (1 - reach); g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X - 2, Y - h * 0.5, X + sway, Y - h); ink(LEAF, 1, 1.8 + grow); const pairs = 1 + Math.round(grow * 4);
      for (let n = 0; n < pairs; n++) { const u = 1 - n * 0.19, v = n ? ramp(grow * 4, n - 0.5, n + 0.5) : 1, r = (10 + n * 1.6 * grow + grow * 3) * v; for (const e of [-1, 1]) at(X + sway * u, Y - h * u, e * (0.5 + reach * 0.4) + (e < 0 ? Math.PI : 0), () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(r * 0.5, -r * 0.55, r, 0); g.quadraticCurveTo(r * 0.5, r * 0.4, 0, 0); fill('#24506a'); ink(LEAF, 1, 1.1); seg(0, 0, r * 0.8, 0, LEAF, 0.5, 0.6); }); }
      g.globalAlpha = 1;
      if (reach > 0.01) { const ex = lerp(200, X, reach), ey = lerp(194, Y - h - 3, reach), pts = []; for (let n = 0; n <= 14; n++) { const u = n / 14; pts.push([lerp(200, ex, u), lerp(194, ey, u) - Math.sin(Math.PI * u) * 22 * reach]); } path(pts); ink(WARM, 1, 2.6); if (reach > 0.9) { ring(X, Y - h + 1, 8, WARM, 1, 1.8); } }
      haze(200, 190, 46, 0.95); light(200, 190, 8, GOLD, 1);
    },

    // 从一团光里生出万物；画过一个圈要围起来，圈又断开，万物往外走
    all({ s, now, p, B, half }) {
      const H = 150, own = B.p.own ? 1 : 0, shut = own * ramp(s, 0.2, 2), open = own * ramp(s, 2.8, 5.4), out = own * ramp(s, 3.4, 7.4), k = p.born, S = [200, 158];
      sky(1); hills(H + 2, L, R, 0.7); ground(H); tufts(166, 292, half, 0.35);
      ell(200, 240, 66, 14); fill('#1c3157'); ink(WATER, 0.9, 1.2); for (let n = 1; n < 4; n++) { ell(200, 240, 66 - n * 15, 14 - n * 3.2); ink(WATER, 0.35, 0.7); }
      haze(S[0], S[1], 86, 0.95); light(S[0], S[1], 10, GOLD, 1);
      // 一根根养着它们的光
      const feed = k * (1 - open);
      THINGS.forEach(([kind, x, y, z], n) => { const u = ramp(k * 2.4, (n % 7) * 0.12, (n % 7) * 0.12 + 0.8), pts = []; for (let t = 0; t <= u + 0.001; t += 0.05) pts.push([lerp(S[0], x, t), lerp(S[1], y - (kind === 'bird' ? 0 : 8), t) + Math.sin(Math.PI * t) * (kind === 'bird' ? -14 : 12)]); if (pts.length > 1) { path(pts); ink(GOLD, 0.65 * feed, 1.2); if (u > 0.95) { const m = pts[Math.floor(((now * 0.4 + n * 0.3) % 1) * pts.length)]; ell(m[0], m[1], 1.9, 1.9); fill(`rgba(255,240,206,${feed})`); } } });
      THINGS.forEach(([kind, x, y, z], n) => { const v = ramp(k * 2.4, (n % 7) * 0.12 + 0.6, (n % 7) * 0.12 + 1.4), e = x < 200 ? -1 : 1; if (kind === 'bird') put(kind, x + e * out * (56 + n * 5) + Math.sin(now * 0.5 + n) * 5, y - out * 46 + Math.sin(now * 0.9 + n) * 4, z, now, v); else put(kind, x + (kind === 'fish' ? Math.sin(now * 0.5 + n) * 9 : 0), y, z * (1 + 0.18 * out), now, v); });
      SPREAD.forEach(([kind, x, y, z], n) => put(kind, x, y, z, now, ramp(out, (n % 6) * 0.1, (n % 6) * 0.1 + 0.45)));
      // 那个圈：从前面断开，两头往后缩，只剩后面两小截
      if (shut > 0.01) for (const e of [-1, 1]) { const pts = [], a0 = -Math.PI / 2 + e * 0.12, a1 = a0 + e * (Math.PI - 0.12) * shut * lerp(1, 0.24, open); for (let n = 0; n <= 40; n++) { const t = lerp(a0, a1, n / 40); pts.push([200 + Math.cos(t) * 142, 172 + Math.sin(t) * 104]); } for (const [w, c, a] of [[6, WARM, 0.22], [2.4, WARM, 1]]) { path(pts); ink(c, a * (1 - 0.7 * open), w); } }
    },

    // 挖一条水渠：水跟着流到田里，庄稼长起来，挖渠的人走开了
    canal({ s, now, half }) {
      const dig = ramp(s, 0.2, 4) * 0.86, wet = cl(dig * 1.02), go = ramp(s, 4.6, 7.6); sky(1); hills(140, L, R, 0.9); ground(140, 0.7);
      for (let n = 0; n < 6; n++) seg(L, 176 + n * 17 + n, R, 176 + n * 17 + n, CLAY, 0.24, 1);
      // 后面的河
      g.fillStyle = '#23406f'; g.fillRect(L, 144, R - L, 16); seg(L, 144, R, 144, LAMP, 0.8, 1); seg(L, 160, R, 160, LAMP, 0.8, 1); for (let n = 0; n < 60; n++) { const x = L + ((n * 41 + now * 16) % (R - L)); seg(x, 147 + (n * 7) % 11, x + 15, 147 + (n * 7) % 11, LAMP, 0.45, 0.8); }
      // 渠：先是土沟，水接着进来
      const part = (t) => { const pts = []; for (let n = 0; n <= 50; n++) pts.push(along(road, (n / 50) * t)); path(pts); };
      g.save(); g.beginPath(); g.rect(L, 159, R - L, 400); g.clip(); part(dig / 0.86); ink(CLAY, 1, 21); part(dig / 0.86); ink('50,38,32', 1, 18); if (wet > 0.03) { g.restore(); g.save(); g.beginPath(); g.rect(L, 150, R - L, 400); g.clip(); part(wet / 0.86 * 0.985); ink('44,80,138', 1, 14); for (const e of [-1, 0, 1]) { const pts = []; for (let n = 0; n <= 80; n++) { const t = n / 80; if (t > wet / 0.86) break; const [a, b] = along(road, t); pts.push([a + e * 4.2 + Math.sin(t * 46 - now * 3.4 + e * 1.7) * 1.5, b]); } if (pts.length > 1) { path(pts); ink(LAMP, e ? 0.6 : 0.85, 1); } } } g.restore();
      for (const [x, y, z, t] of CROPS) {
        if (Math.abs(x - 200) > half + 12) continue; let d = 999, u = 0; for (let n = 0; n <= 24; n++) { const [a, b] = along(road, n / 24), q = Math.hypot(x - a, (y - b) * 1.6); if (q < d) { d = q; u = n / 24; } } if (d < 21) continue;
        const k = ramp(s, 1.4 + u * 1.6 + Math.min(d, 420) * 0.007, 3 + u * 1.6 + Math.min(d, 420) * 0.007 + t * 0.6), h = lerp(4, 17, k) * z, w = Math.sin(now * 1.1 + x * 0.05) * 1.6 * k;
        for (const e of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 2, y - h * 0.6, x + e * 5 * z * (0.4 + k * 0.6) + w, y - h * (e ? 0.8 : 1.1)); ink(k > 0.3 ? LEAF : PALE, 0.45 + 0.5 * k, 1.1); } if (k > 0.8) { ell(x + w, y - h * 1.12, 1.4, 2.6); fill(`rgba(255,226,158,${(k - 0.8) * 4.5})`); }
      }
      // 他沿着渠一路挖到前面，再走到远处的田埂上
      const [dx, dy] = along(road, dig / 0.86), foot = [[along(road, 1)[0], 246], [262, 238], [306, 214], [326, 190], [334, 172]], [fx, fy] = along(foot, go), x = go > 0 ? fx : dx, y = go > 0 ? fy : Math.min(246, dy);
      if (go > 0.02) for (let n = 0; n < 16; n++) if (n / 16 < go) { const [a, b] = along(foot, n / 16); ell(a, b + 2, 1.9, 1.3); fill('rgba(255,226,158,0.85)'); }
      if (go <= 0 && dig < 0.85) for (let n = 0; n < 9; n++) { const t = (now * 1.4 + n / 9) % 1, e = n % 2 ? 1 : -1; g.beginPath(); g.rect(x + e * (6 + t * 18), y - Math.sin(Math.PI * t) * 17, 3, 2.6); ink(CLAY, 0.95 * (1 - t), 1.2); }
      haze(x, y - 4, 40, 0.95); light(x, y - 4, 7.5, GOLD, 1);
    },

    // 树：一开始绑在木桩上，全一个样；绳子松了，桩倒了，各长各的
    grove({ s, now, half }) {
      const off = ramp(s, 1.6, 3.4), k = ramp(s, 2.8, 7.4), G = 214; sky(1); hills(G - 4, L, R, 0.8); ground(G); tufts(228, 294, half);
      for (const [x, y, h1, bend1, kind] of GROVE) {
        if (Math.abs(x - 200) > half + 70) continue;
        const h = lerp(82, h1, k), bend = bend1 * k, w = Math.sin(now * 0.8 + x) * 1.5 * k, top = [x + bend + w, y - h];
        // 倒在地上的木桩
        for (const e of [-1, 1]) at(x + e * 17, y + 2, e * off * 1.5, () => { seg(0, 0, 0, -92 * lerp(1, 0.42, off), CLAY, lerp(0.95, 0.6, off), 3); });
        g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - bend * 0.5, y - h * 0.35, x + bend * 1.3, y - h * 0.55, ...top); ink(LAMP, 0.95, lerp(3.4, 6, k)); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - bend * 0.5, y - h * 0.35, x + bend * 1.3, y - h * 0.55, ...top); ink('44,62,104', 1, lerp(1.6, 3.8, k));
        const blob = (dx, dy, rx, ry = rx * 0.86) => { const a = top[0] + dx, b = top[1] + dy; ell(a, b, rx, ry); fill('#1b3548'); ink(LEAF, 0.95, 1.2); for (const q of [0.72, 0.42]) { g.beginPath(); g.ellipse(a, b, rx * q, ry * q, 0, 0.2, 2.2); ink(LEAF, 0.42, 0.7); } };
        // 绑着的时候：一样大的一小团，两道绳子勒着
        if (k < 0.5) { g.globalAlpha = 1 - ramp(k, 0.1, 0.5); blob(0, 0, 14, 19); g.globalAlpha = 1; }
        const v = ramp(k, 0.05, 1); if (v > 0.01) {
          g.globalAlpha = ramp(k, 0.05, 0.35);
          if (kind === 'round') for (const [a, b, r] of [[-17, 12, 16], [18, 10, 17], [-8, -8, 18], [10, -10, 16], [0, 6, 17]]) blob(a * v, b * v, r * lerp(0.6, 1, v));
          if (kind === 'wide') for (const [a, b, r] of [[-32, 11, 12], [31, 8, 13], [-16, 0, 15], [17, -3, 15], [0, -8, 16]]) blob(a * v, b * v, r * lerp(0.6, 1, v));
          if (kind === 'flat') for (const [a, b, r] of [[-20, 26, 18], [19, 13, 19], [0, -3, 22]]) { seg(top[0] + a * v, top[1] + b * v, top[0] - bend * 0.3, top[1] + b * v + 14, LAMP, 0.8, 1.6); blob(a * v, b * v, r * lerp(0.6, 1, v), r * 0.34); }
          if (kind === 'pine') for (let n = 4; n >= 0; n--) { const yy = top[1] - 12 + n * 21 * v, ww = (10 + n * 7) * lerp(0.6, 1, v), xx = top[0] - bend * 0.1 * n; path([[xx, yy - 14], [xx + ww, yy + 15], [xx + ww * 0.4, yy + 11], [xx, yy + 16], [xx - ww * 0.4, yy + 11], [xx - ww, yy + 15]]); g.closePath(); fill('#1b3548'); ink(LEAF, 0.95, 1.2); for (const d of [-0.5, 0, 0.5]) seg(xx + d * 6, yy - 4, xx + d * ww, yy + 9, LEAF, 0.4, 0.7); }
          if (kind === 'willow') { blob(0, 4, 24 * lerp(0.6, 1, v), 13); for (let n = 0; n < 15; n++) { const u = (n / 14) * 2 - 1, len = (44 + 16 * Math.sin(n * 2.3)) * v, sw = Math.sin(now * 0.9 + n * 0.5) * 4; g.beginPath(); g.moveTo(top[0] + u * 20, top[1] + 2); g.quadraticCurveTo(top[0] + u * 40 * v, top[1] + 4, top[0] + u * 38 * v + sw, top[1] + 8 + len); ink(LEAF, 0.85, 1.2); for (let m = 1; m < 5; m++) { const t = 0.3 + m * 0.16, a = top[0] + lerp(u * 27, u * 38 * v + sw, t), b = top[1] + 6 + len * t; seg(a, b, a + 3, b + 4, LEAF, 0.7, 1); } } }
          g.globalAlpha = 1;
        }
        // 横档和绳子
        if (off < 0.99) { g.globalAlpha = 1 - off; for (const q of [24, 50, 72]) { const yy = y - q + off * 34; seg(x - 20, yy, x + 20, yy, CLAY, 0.95, 2.4); for (const d of [-2.4, 0, 2.4]) { ell(x, yy + d, 6 + off * 7, 2.4); ink(WARM, 1, 1.4); } for (const e of [-1, 1]) { ell(x + e * 17, yy, 3.6, 3); ink(WARM, 1, 1.4); } } g.globalAlpha = 1; }
        if (off > 0.5) { g.beginPath(); for (let m = 0; m <= 14; m++) { const u = m / 14; g.lineTo(x - 13 + u * 26, y + 8 + Math.sin(u * 12 + x) * 2.6); } ink(WARM, 0.7 * (off - 0.5) * 2, 1.3); }
      }
      haze(164, 246, 50, 0.95); light(164, 246, 7.5, GOLD, 1);
    },

    // 上面是活着的万物，下面很深的地方有一团光养着它们，它们看不见
    deep({ now, p, half }) {
      const G = 112, k = p.down, C = [200, 206]; sky(1); hills(G + 2, L, R, 0.7); g.fillStyle = '#121a36'; g.fillRect(L, G, R - L, 700);
      g.save(); g.beginPath(); g.rect(L, G, R - L, 700); g.clip();
      for (let n = 0; n < 9; n++) { const u = n / 8, r = lerp(400, 30, u ** 0.72); ell(C[0], C[1], r * 1.5, r * 0.62); g.globalAlpha = k; fill(`rgb(${Math.round(lerp(30, 5, u))},${Math.round(lerp(34, 6, u))},${Math.round(lerp(74, 22, u))})`); g.globalAlpha = 1; ell(C[0], C[1], r * 1.5 + Math.sin(now * 0.7 + n) * 1.5, r * 0.62 + Math.sin(now * 0.7 + n) * 0.8); ink(DEEP, k * (0.45 + 0.4 * u), 1.1); }
      // 金色的细根，一根根往上接到每一样东西
      ABOVE.forEach(([, x], n) => { if (Math.abs(x - 200) > half + 200) return; const u = ramp(k * 1.7, 0.3 + (n % 5) * 0.06, 1.2 + (n % 5) * 0.06), pt = (t) => [lerp(C[0], x, ease(t)) + Math.sin(t * 8 + n) * 4 * Math.sin(Math.PI * t), lerp(C[1], G, t ** 1.25)], pts = []; for (let t = 0; t <= u + 0.001; t += 0.025) pts.push(pt(t)); if (pts.length < 2) return; path(pts); ink(GOLD, 0.6, 1.2); if (u > 0.95) for (const d of [0, 0.5]) { const [a, b] = pt((now * 0.17 + n * 0.31 + d) % 1); ell(a, b, 1.8, 1.8); fill('rgba(255,240,206,0.95)'); } });
      haze(C[0], C[1], 84, k * (0.9 + 0.1 * Math.sin(now * 1.3))); haze(C[0], C[1], 34, k);
      g.restore(); seg(L, G, R, G, LAMP, 0.9, 1.4);
      for (const [kind, x, z] of ABOVE) if (Math.abs(x - 200) < half + 60) put(kind, x, G, z, now);
      [[108, 44, 0.9], [262, 34, 1], [320, 56, 0.75], [-80, 40, 1], [480, 44, 0.9]].forEach(([x, y, z], n) => bird(x + Math.sin(now * 0.4 + n) * 14, y + Math.sin(now * 0.8 + n) * 3, z, now * 5 + n * 2));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
