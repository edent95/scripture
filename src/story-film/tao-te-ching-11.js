// 《道德经》第 11 章的画面：车轮、陶罐、屋子。没有情节的章的样板：只画经文举的东西，不加人、不加事。
// 从头到尾同一套说法：看得见的部分（有）= 蓝白线，空着的部分（无）= 金光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm } from './kit.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '正中间那块圆木叫车毂', set: 'wheel', dur: 4.5, p: { hub: 1 } },
  { at: '三十根辐条汇集', set: 'wheel', dur: 6, p: { hub: 1, sp: 1 } },
  { at: '正因为车毂中间是空的', set: 'wheel', dur: 5, p: { hub: 1, sp: 1, air: 1, roll: 1 } },
  { at: '揉和陶土', set: 'pot', dur: 6, p: { up: 1 } },
  { at: '正因为器皿中间是空的', set: 'pot', dur: 4.5, p: { up: 1, air: 1 } },
  { at: '盛水、装米', set: 'pot', dur: 6, p: { up: 1, air: 0.35, water: 1 } },
  { at: '开凿门窗', set: 'house', dur: 5.5, p: { open: 1 } },
  { at: '正因为（门窗和屋里）是空的', set: 'house', dur: 5, p: { open: 1, air: 1 } },
  { at: '「有」给人带来便利', set: 'three', dur: 5, p: { have: 1 } },
  { at: '「无」让它发挥作用', set: 'three', dur: 6, p: { have: 0, air: 1 } },
];
const START = { wheel: { hub: 0, sp: 0, air: 0, roll: 0 }, pot: { up: 0, air: 0, water: 0 }, house: { open: 0, air: 0 }, three: { have: 0, air: 0 } };

const CLAY = '#5b4334', WOOD = '#22304f', CLAYLINE = '226,182,140', WALL = '#4a3b3d';

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky, hills } = K;
  const { thatch } = taoFolk(K);
  let turn = 0, was = 0;
  const spin = (now, v) => { turn += cl(now - was, 0, 0.1) * v; was = now; return turn; };
  const ground = (y) => { g.fillStyle = '#111a33'; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, PALE, 0.75, 1.2); for (let n = 1; n < 6; n++) seg(L, y + n * n * 2.6, R, y + n * n * 2.6, PALE, 0.2 - n * 0.025, 0.6); };
  /** 空着的地方：一团金光，慢慢呼吸 */
  const air = (x, y, rx, ry, a, now) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const k = a * (0.86 + 0.14 * Math.sin(now * 1.6)), q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(255,226,158,${0.95 * k})`); q.addColorStop(0.55, `rgba(${GOLD},${0.6 * k})`); q.addColorStop(1, `rgba(${GOLD},${0.12 * k})`); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); };

  /** 车轮，圆心在原点，外半径 80。sp 三十根辐条装上了多少，have 实的部分多亮 */
  const wheel = ({ sp = 1, a = 0, have = 0.75, rim = 1, void_ = 0, now = 0 }) => {
    g.save(); g.rotate(a);
    for (let n = 0; n < 30; n++) {
      const k = ease(sp * 5 - (n / 30) * 4); if (k <= 0) continue;
      const t = (n / 30) * TAU, r1 = lerp(150, 69, k), r0 = r1 - 50, w = 1.5;
      g.save(); g.rotate(t); g.beginPath(); g.rect(r0, -w, r1 - r0, w * 2); g.globalAlpha = k; fill(WOOD); ink(PALE, have * k, 0.9); g.restore();
    }
    if (rim > 0.01) { g.beginPath(); g.arc(0, 0, 80, 0, TAU); g.arc(0, 0, 68, 0, TAU, true); g.globalAlpha = rim; fill(WOOD); g.globalAlpha = 1; ring(0, 0, 80, PALE, have * rim, 1.8); ring(0, 0, 68, PALE, have * rim, 1.1); ring(0, 0, 74, PALE, 0.3 * have * rim, 0.6); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + 0.1; seg(Math.cos(t) * 68, Math.sin(t) * 68, Math.cos(t + 0.05) * 80, Math.sin(t + 0.05) * 80, PALE, 0.7 * have * rim, 0.9); } }
    ell(0, 0, 21, 21); fill('#2b3a5e'); ring(0, 0, 21, PALE, have, 1.7); ring(0, 0, 17, PALE, have * 0.45, 0.7); if (sp > 0.3) for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU; seg(Math.cos(t) * 12, Math.sin(t) * 12, Math.cos(t + 0.12) * 16, Math.sin(t + 0.12) * 16, PALE, have * 0.4, 0.6); }
    g.restore();
    ell(0, 0, 9.5, 9.5); fill('#050914'); ring(0, 0, 9.5, GOLD, 0.55 + 0.45 * void_, 1.2);
    if (void_ > 0) { light(0, 0, 7, GOLD, 0.9 * void_); air(0, 0, 9, 9, void_, now); }
  };

  // 陶罐的外形：y 从底 0 到口 -100，返回半宽
  const PROFILE = [[0, 25], [12, 34], [30, 44], [50, 48], [68, 42], [82, 28], [90, 23], [100, 28]];
  const half = (h) => { let n = 1; while (n < PROFILE.length - 1 && h > PROFILE[n][0]) n++; const P = (k) => PROFILE[Math.max(0, Math.min(PROFILE.length - 1, k))], [a, x] = P(n - 1), [b, y] = P(n), t = cl((h - a) / (b - a)), d = b - a, m0 = n > 1 ? ((y - P(n - 2)[1]) / (b - P(n - 2)[0])) * d : y - x, m1 = n < PROFILE.length - 1 ? ((P(n + 1)[1] - x) / (P(n + 1)[0] - a)) * d : y - x; return (2 * t ** 3 - 3 * t * t + 1) * x + (t ** 3 - 2 * t * t + t) * m0 + (3 * t * t - 2 * t ** 3) * y + (t ** 3 - t * t) * m1; };
  /** 陶罐剖开看：底在原点。up 从一团泥拉成罐子，have 实的部分多亮，void_ 里面的空多亮，water 水有多高 */
  const pot = ({ up = 1, have = 0.8, void_ = 0, water = 0, now = 0 }) => {
    const H = lerp(44, 100, up), w = (k) => lerp(46 * Math.sqrt(cl(1 - k * k * 0.98)), half(k * 100), up), wall = lerp(40, 7, up);
    const out = [], inn = []; for (let n = 0; n <= 60; n++) { const k = n / 60; out.push([w(k), -k * H]); }
    const base = lerp(0.95, 0.08, ease(up * 1.15)); for (let n = 0; n <= 60; n++) { const k = lerp(base, 1, (n / 60) ** 1.6); inn.push([Math.max(0, w(k) - wall) * Math.sqrt(1 - (1 - cl((k - base) * 7)) ** 2), -k * H]); }
    const both = (pts) => [...pts.map(([x, y]) => [-x, y]).reverse(), ...pts];
    path(both(out)); g.closePath(); fill(CLAY); ink('224,178,142', have, 1.8);
    g.save(); path(both(out)); g.closePath(); g.clip(); for (let y = 4; y < H; y += 5) { g.beginPath(); g.ellipse(0, -y, 60, 5, 0, 0, Math.PI); ink('224,178,142', 0.2 * have, 0.6); } g.restore();
    if (up > 0.25) {
      const q = ease((up - 0.25) / 0.5); g.globalAlpha = q; path(both(inn)); g.closePath(); fill('#0a1022'); g.globalAlpha = 1; path(both(inn)); ink(GOLD, q * (0.4 + 0.5 * void_), 1);
      g.save(); path(both(inn)); g.closePath(); g.clip(); air(0, -H * 0.5, 56, 62, void_ * 0.95, now);
      if (water > 0.01) { const top = lerp(-6, -74, water), wave = (x) => top + Math.sin(x * 0.12 + now * 2.2) * 1.3; const pts = []; for (let x = -52; x <= 52; x += 4) pts.push([x, wave(x)]); path([...pts, [52, 4], [-52, 4]]); g.closePath(); fill('rgba(70,112,168,0.92)'); path(pts); ink(LAMP, 0.95, 1.3); for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, y + n * 9])); ink(LAMP, 0.26, 0.6); } }
      g.restore();
    }
  };

  /** 屋子：底在原点，宽 170。open 门窗凿开了多少 */
  const holes = (o) => { g.beginPath(); if (o <= 0.01) return; const quad = (cx, pts) => pts.forEach(([x, y], n) => (n ? g.lineTo(cx + x * o, y * o + (cx ? -52 * (1 - o) : 0)) : g.moveTo(cx + x * o, y * o + (cx ? -52 * (1 - o) : 0)))); quad(0, [[20, 0], [21, -51], [54, -53], [56, 0]]); g.closePath(); quad(-52, [[-13, -42], [-11, -59], [3, -63], [12, -55], [10, -42], [-2, -39]]); g.closePath(); quad(-14, [[-8, -26], [-9, -38], [1, -43], [9, -36], [7, -25]]); g.closePath(); }; // 低门洞在右边，左边两个小窗洞一大一小、一高一低
  const house = ({ open = 1, have = 0.8, void_ = 0, now = 0 }) => {
    path([[-84, 0], [-80, -88], [80, -88], [84, 0]]); g.closePath(); fill(WALL); ink(CLAYLINE, have, 1.8);
    for (let y = -80, m = 0; y < 0; y += 9, m++) { const x = Math.sin(m * 2.4) * 40; seg(-80, y, x - 5, y + 0.8, CLAYLINE, 0.34 * have, 0.8); seg(x + 5, y + 0.3, 80, y, CLAYLINE, 0.34 * have, 0.8); }
    thatch(-100, 100, -58, 58, -82, -124, { a: have });
    if (open <= 0.01) return;
    holes(open); fill('#080d1c'); g.save(); holes(open); g.clip(); air(0, -34, 84, 62, void_, now); g.restore(); holes(open); ink(GOLD, 0.6 + 0.4 * void_, 1.5);
    // 光从门里铺到地上
    if (void_ > 0.01) { path([[21, 0], [55, 0], [86, 40], [-10, 40]]); g.closePath(); const q = g.createLinearGradient(0, 0, 0, 40); q.addColorStop(0, `rgba(${GOLD},${0.5 * void_})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fill(); }
  };

  return {
    wheel({ now, p }) {
      const a = spin(now, p.roll * 0.55); sky(0.8); hills(226, L, R, 0.6); ground(228);
      for (let n = 0; n < 24; n++) { const x = L + ((((n * 52 - a * 80) % 1240) + 1240) % 1240); if (p.roll > 0.01) seg(x, 236 + (n % 3) * 9, x + 20, 236 + (n % 3) * 9, PALE, 0.5 * p.roll, 1); }
      at(lerp(200, 158, 1 - ease(p.sp * 2.2)), lerp(147, 176, 1 - ease(p.sp * 2.2)), 0, () => { const z = lerp(1.75, 1, ease(p.sp * 1.6)); const o = 1 - ease(p.sp * 2.2); g.scale(z * lerp(1, 0.6, o), z); g.globalAlpha = 1;
        // 还没有辐条的时候，斜着看：是一截圆木，中间打了一个洞
        if (o > 0.01) { g.globalAlpha = o; const D = 96; g.beginPath(); g.moveTo(0, -21); g.lineTo(D, -21); g.ellipse(D, 0, 21, 21, 0, -Math.PI / 2, Math.PI / 2); g.lineTo(0, 21); g.closePath(); fill('#22304f'); ink(PALE, 0.95, 1.6); for (let n = 0; n < 8; n++) { const y = -17 + n * 4.9, a0 = 23 + (n * 17) % 24; seg(a0, y, a0 + 26 + (n * 11) % 22, y + 0.6, PALE, 0.45, 0.8); } for (const x of [40, 90]) { g.beginPath(); g.ellipse(x, 0, 21, 21, 0, -Math.PI / 2, Math.PI / 2); ink(CLAYLINE, 0.8, 2.6); } g.globalAlpha = 1; }
        wheel({ sp: p.sp, a, rim: ease(p.sp * 3 - 2), have: 0.9, void_: p.air, now }); if (p.air > 0.01) for (let n = 0; n < 3; n++) ring(0, 0, 26 + n * 9 + Math.sin(now * 1.4 + n) * 1.5, GOLD, p.air * (0.6 - n * 0.17), 1); });
    },
    pot({ s, now, p }) {
      sky(0.7); hills(222, L, R, 0.5); ground(224); const work = 1 - ease((p.up - 0.93) / 0.07);
      // 拉坯的转盘
      g.beginPath(); g.rect(192, 226, 16, 40); fill('#1b2748'); ink(PALE, 0.7, 1); ell(200, 226, 78, 11); fill('#22304f'); ink(PALE, 0.95, 1.4); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + now * 2.4 * work; seg(200 + Math.cos(t) * 52, 226 + Math.sin(t) * 7, 200 + Math.cos(t) * 72, 226 + Math.sin(t) * 10, PALE, 0.5, 0.9); }
      at(200, 224, 0, () => { g.scale(1.45, 1.45); pot({ up: p.up, have: 0.95, void_: p.air, water: p.water, now }); });
      // 倒进来的水：装到差不多就停
      const pour = cl(p.water * 6) * (1 - ease((p.water - 0.86) / 0.13)); if (pour > 0.02) { for (let n = -2; n <= 2; n++) { g.beginPath(); g.moveTo(200 + n * 2.4, -130); g.lineTo(200 + n * 2 + Math.sin(now * 9 + n) * 0.8, 224 - 1.45 * lerp(6, 74, p.water)); ink(LAMP, 0.75 * pour, 1.7); } }
    },
    house({ s, now, p }) {
      sky(0.9); hills(218, L, R, 0.9); ground(220);
      at(200, 220, 0, () => { g.scale(1.4, 1.4); house({ open: p.open, have: 0.9, void_: p.air, now });
        // 凿下来的土块
        const w = Math.sin(Math.PI * cl(p.open)); if (w > 0.03) for (let n = 0; n < 24; n++) { const t = (now * 0.9 + n * 0.137) % 1, x0 = [38, -52, -14][n % 3], e = n % 2 ? 1 : -1; const x = x0 + e * (8 + t * 20), y = (n % 3 ? -50 : -34) + t * t * 48; if (y < 0) { g.beginPath(); g.rect(x, y, 3, 2.4); ink(PALE, w * 0.9, 0.9); } } });
    },
    three({ now, p }) {
      sky(1); ground(212); const have = lerp(0.42, 1, p.have), a = spin(now, 0.35 * p.air);
      at(68, 150, 0, () => { g.scale(0.76, 0.76); wheel({ sp: 1, a, have, void_: p.air, now }); });
      at(200, 211, 0, () => { g.scale(0.98, 0.98); pot({ up: 1, have, void_: p.air, now }); });
      at(330, 211, 0, () => { g.scale(0.66, 0.66); house({ open: 1, have, void_: p.air, now }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
