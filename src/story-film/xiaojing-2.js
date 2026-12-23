// 《孝经》第 2 章的画面：天子怎样爱父母、敬父母，又怎样从自己家里一直影响到天下。没有情节，只画经文说的关系。
// 天子 = 紫光，外面绕着父母给的橙线；父母 = 橙（自己的、别人的都一样）；百姓 = 蓝白；爱、敬、德行 = 金光；厌恶 = 红刺。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { KING, LAND, ORA, RED, WALL, props } from './xiaojing-kit.js';

export const BEATS = [
  { at: '先说地位最高的天子', set: 'ranks', dur: 6, p: {} },
  { at: '真爱自己的父母', set: 'home', dur: 6, p: { love: 1 } },
  { at: '天下的人也一样爱自己的父母', set: 'think', dur: 7, p: {} },
  { at: '就不敢厌恶别人', set: 'hate', dur: 7, p: {} },
  { at: '真敬自己的父母', set: 'bow', dur: 6, p: {} },
  { at: '就不敢怠慢别人', set: 'slight', dur: 7, p: {} },
  { at: '全心用在侍奉父母上', set: 'serve', dur: 7, p: {} },
  { at: '教化到百姓身上', set: 'teach', dur: 8, p: {} },
  { at: '天下四方都拿他当榜样', set: 'four', dur: 8, p: {} },
  { at: '天子一个人有了善行', set: 'land', dur: 5.5, p: { one: 1 } },
  { at: '亿万百姓都靠着他得好处', set: 'land', dur: 8, p: { one: 1, all: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { home: { love: 0 }, land: { one: 0, all: 0 } });

/** 散开的一群点 [x, y, 随机数]，彼此隔开 gap */
const spread = (seed, n, x0, x1, y0, y1, gap, skip = () => false) => { const r = seeded(seed), out = []; for (let t = 0; t < 9000 && out.length < n; t++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), q = r(); if (!skip(x, y) && out.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.4) > gap)) out.push([x, y, q]); } return out.sort((a, b) => a[1] - b[1]); };
/** 五级台地：[顶边 y, 半宽, 每级几个人] */
const RANKS = [[108, 58, 1], [138, 100, 4], [168, 146, 7], [198, 196, 10], [228, 700, 40]];
/** 天下的人家（剖开的小屋） */
const HOMES = [[52, 168, 0.92], [348, 168, 0.92], [120, 246, 1.12], [280, 246, 1.12], [4, 240, 1.08], [396, 242, 1.08], [-66, 174, 0.92], [470, 176, 0.92], [-116, 246, 1.1], [518, 248, 1.1], [-188, 178, 0.9], [596, 176, 0.9], [-240, 246, 1.1], [642, 246, 1.1], [-316, 176, 0.92], [716, 178, 0.92], [-364, 248, 1.1], [768, 246, 1.1]];
/** 四方的人家，俯看：离宫城远近不一 */
const FAMILIES = spread(23, 34, 36, 364, 60, 240, 35, (x, y) => Math.abs(x - 200) < 20 || Math.abs(y - 150) < 12 || ((x - 200) / 158) ** 2 + ((y - 150) / 88) ** 2 > 1 || Math.hypot(x - 200, (y - 150) * 1.2) < 52);
/** 平原上的百姓，越远越小越密 */
const PEOPLE = (() => { const r = seeded(67), out = []; for (let t = 0; t < 9000 && out.length < 260; t++) { const k = r() ** 1.5, y = 136 + k * 124, x = L + r() * (R - L), gap = lerp(8, 27, k); if (Math.hypot(x - 200, (y - 172) * 1.8) < 50) continue; if (out.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.6) > gap)) out.push([x, y, lerp(1, 3.5, k), r()]); } return out.sort((a, b) => a[1] - b[1]); })();

/** 哪些人旁边有屋子：彼此隔开，也不挤着中间的台 */
const YARDS = (() => { const got = []; PEOPLE.forEach(([x, y, r], n) => { if (r > 1.5 && Math.hypot(x - 190, y - 172) > 74 && got.every((m) => Math.hypot(PEOPLE[m][0] - x, (PEOPLE[m][1] - y) * 1.5) > 74)) got.push(n); }); return new Set(got); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const { glow, ground, dim, bez, part, tree, hut, hall, mat } = props(K);
  /** 天子：紫光要看得出是紫的，所以橙线比别人的疏、淡，绕在外面 */
  const king = (x, y, r, now, gold = 0) => { light(x, y, r * 1.7, KING, 1); if (gold > 0.01) light(x, y, r * 0.9, GOLD, gold); const N = r > 4 ? 5 : 2; for (let n = 0; n < N; n++) { ell(x, y, r * 2.35, r * (0.55 + 0.5 * (n % 3)), (n * Math.PI) / N + now * 0.12); ink(ORA, 0.8, r > 4 ? 1 : 0.7); } };
  const old = (x, y, r = 6.6, a = 1) => { light(x - r * 1.6, y, r, ORA, a); light(x + r * 1.6, y + r * 0.12, r * 0.88, ORA, a); };
  /** 两头翘起一点的大屋顶，(x, y) 是檐口中点 */
  const roof = (x, y, w, h) => { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.76, y - h * 0.24, x - w * 0.6, y - h); g.lineTo(x + w * 0.6, y - h); g.quadraticCurveTo(x + w * 0.76, y - h * 0.24, x + w, y); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); const N = Math.round(w / 6); for (let n = 1; n < N; n++) seg(lerp(x - w * 0.6, x + w * 0.6, n / N), y - h + 1, lerp(x - w * 0.97, x + w * 0.97, n / N), y - 1, PALE, 0.26, 0.6); seg(x - w * 0.62, y - h, x + w * 0.62, y - h, GOLD, 0.9, 2.2); };
  /** 从站着的高处低下来：一串点记着走过的路 */
  const trail = (P, k) => { for (let n = 0; n < P.length; n += 2) if (n / P.length < k) { ell(...P[n], 1.4, 1.4); fill(`rgba(${KING},0.85)`); } return P[Math.min(P.length - 1, Math.floor(cl(k) * (P.length - 1)))]; };

  /** 天子的家：朱漆柱子的大屋，里面一张席子，父母坐在右边。dais 父母坐的台有多高 */
  const palace = (now, warm = 0, dais = 0) => {
    const F = 222; sky(0.9); hills(F - 8, L, R, 0.8); ground(F);
    // 两边连出去的宫墙和树
    g.beginPath(); g.rect(L, F - 48, R - L, 48); fill('#141d38'); seg(L, F - 48, R, F - 48, PALE, 0.8, 1.6); seg(L, F - 43, R, F - 43, GOLD, 0.4, 0.8); for (let y = F - 36, m = 0; y < F; y += 9, m++) { seg(L, y, R, y, PALE, 0.15, 0.6); for (let x = L + (m % 2) * 14; x < R; x += 28) seg(x, y, x, y + 9, PALE, 0.1, 0.6); }
    for (const [x, k] of [[-46, 1.7], [-140, 1.4], [-240, 1.8], [-350, 1.5], [446, 1.7], [540, 1.4], [640, 1.8], [750, 1.5]]) tree(x, F + 4, k, now);
    g.beginPath(); g.rect(16, 62, 368, F - 62); fill('#131b35'); glow(230, 170, 210, 130, ORA, 0.2 + 0.2 * warm);
    for (const x of [61, 339]) { g.beginPath(); g.rect(x - 24, 88, 48, 46); fill('#0b1226'); ink(PALE, 0.65, 1); for (let n = 1; n < 5; n++) { seg(x - 24 + n * 9.6, 88, x - 24 + n * 9.6, 134, PALE, 0.36, 0.7); seg(x - 24, 88 + n * 9.2, x + 24, 88 + n * 9.2, PALE, 0.36, 0.7); } }
    // 中间垂下来的帐子
    g.beginPath(); g.moveTo(134, 74); for (let n = 0; n < 6; n++) g.quadraticCurveTo(134 + n * 22 + 11, 96, 134 + (n + 1) * 22, 74); g.closePath(); fill('#2a2148'); ink(KING, 0.75, 1.1); for (let n = 0; n <= 6; n++) seg(134 + n * 22, 74, 134 + n * 22, 90, GOLD, 0.7, 1);
    for (const x of [16, 106, 294, 384]) { g.beginPath(); g.rect(x - 5, 64, 10, F - 64); fill('#30264e'); ink(KING, 0.7, 1.1); g.beginPath(); g.rect(x - 8, F - 6, 16, 6); fill('#2f3f6a'); ink(PALE, 0.8, 0.9); }
    g.beginPath(); g.rect(4, 58, 392, 14); fill('#26345a'); ink(GOLD, 0.8, 1.1); for (let n = 0; n < 24; n++) { const x = 12 + n * 16; path([[x, 70], [x + 4, 61], [x + 8, 70]]); ink(GOLD, 0.42, 0.8); }
    roof(200, 58, 232, 54);
    path([[10, F], [390, F], [424, 262], [-24, 262]]); g.closePath(); fill('#18223f'); ink(PALE, 0.6, 1); for (let n = 1; n < 12; n++) seg(lerp(10, 390, n / 12), F, lerp(-24, 424, n / 12), 262, PALE, 0.18, 0.6);
    seg(362, F + 6, 362, F - 40, GOLD, 0.95, 2); ell(362, F + 7, 11, 3.4); fill('#3a3524'); ink(GOLD, 0.9, 1); ell(362, F - 41, 10, 3); fill('#3a3524'); ink(GOLD, 0.95, 1); light(362, F - 48 + Math.sin(now * 7) * 0.4, 2.6, ORA, 0.95);
    if (dais) { for (const [w, y, h] of [[70, 242, 13], [58, 229, 13]]) { g.beginPath(); g.rect(238 - w, y - h, w * 2, h); fill('#26345a'); ink(GOLD, 0.85, 1.2); for (let q = -w + 8; q < w; q += 12) seg(238 + q, y - h + 3, 238 + q, y - 2, PALE, 0.25, 0.6); } }
    mat(238, dais ? 212 : 240, 44);
  };
  /** 一户剖开的人家：父母和孩子坐在里面。on 亮了多少 */
  const family = (x, y, k, on, now, c = LAMP) => { at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.rect(-27, -30, 54, 30); fill('#141c36'); ink(PALE, 0.5 + 0.4 * on, 1.1); glow(0, -10, 40, 28, GOLD, 0.6 * on); path([[-36, -28], [-19, -48], [19, -48], [36, -28]]); g.closePath(); fill(WALL); ink(PALE, 0.6 + 0.35 * on, 1.2); for (let n = 1; n < 11; n++) seg(lerp(-19, 19, n / 11), -48, lerp(-35, 35, n / 11), -29, PALE, 0.3, 0.6); seg(-27, 0, 27, 0, GOLD, 0.4 + 0.5 * on, 1.6);
    g.beginPath(); g.moveTo(-13, -9); g.quadraticCurveTo(-1, -24, 12, -10); ink(GOLD, on, 1.2); }); light(x - 14 * k, y - 8 * k, 3.4 * k, c, 0.35 + 0.65 * on); light(x + 5 * k, y - 8 * k, 3.6 * k, ORA, 0.35 + 0.65 * on); light(x + 15 * k, y - 7.6 * k, 3.2 * k, ORA, 0.35 + 0.65 * on); };
  /** 路边的一对老人：坐在自家门口的席子上 */
  const elders = (x, y, a, now) => { hut(x + 78, y + 4, 1.4, a); mat(x, y + 14, 30); glow(x, y, 80, 56, ORA, 0.5 * a); old(x, y, 7, lerp(0.35, 1, a)); };

  return {
    ranks({ s, now }) {
      const k = ramp(s, 1.4, 3.8); sky(1); hills(232, L, R, 0.8);
      for (let n = 4; n >= 0; n--) {
        const [y, w, m] = RANKS[n], b = n === 4 ? 700 : RANKS[n + 1][0]; g.beginPath(); g.rect(200 - w, y, w * 2, b - y); fill(['#2a2850', '#212d52', '#1c2747', '#17213e', LAND][n]); ink(PALE, 0.85, 1.3);
        if (n < 4) for (let q = -w + 10; q < w; q += 14) seg(200 + q, y + 5, 200 + q, b - 4, PALE, 0.15, 0.6); else for (let q = 1; q < 6; q++) seg(L, y + q * q * 3, R, y + q * q * 3, PALE, 0.16, 0.6);
        if (n) for (let i = 0; i < m; i++) { const half = Math.ceil(m / 2), e = i % 2 ? 1 : -1, j = Math.floor(i / 2), x = n === 4 ? 200 + e * (16 + j * 30) : 200 + e * lerp(RANKS[n - 1][1] + 10, w - 9, half > 1 ? j / (half - 1) : 0.5); light(x, y - 6 + (n === 4 ? 16 + (j % 3) * 7 : 0), 3.6 - n * 0.2, LAMP, lerp(0.95, 0.8, k) * ramp(s, (4 - n) * 0.25, (4 - n) * 0.25 + 0.5)); }
      }
      hall(200, 108, 0.62); glow(200, 84, 150 * k, 90 * k, KING, 0.55 * k); king(200, 84, lerp(3.4, 6.2, k), now); for (let n = 0; n < 3; n++) ring(200, 84, 20 + n * 11 + Math.sin(now * 1.4 + n) * 1.4, GOLD, k * (0.85 - n * 0.25), 1.3);
    },

    home({ s, now, p }) {
      const k = p.love, x = lerp(64, 164, ease(k)); palace(now, k); 
      if (k > 0.02) { glow(232, 216, 110 * k, 70 * k, GOLD, 0.6 * k); for (let n = 0; n < 4; n++) { const P = bez(x + 4, 212, 218, 170 - n * 15, 256 + n * 7, 212 - n * 3, 26); path(part(P, k * 1.3 - n * 0.1)); ink(GOLD, k * (0.95 - n * 0.18), 1.7 - n * 0.25); const [a, b] = P[Math.floor(((now * 0.25 + n * 0.27) % 1) * 26)]; light(a, b, 1.7, GOLD, ramp(k, 0.8, 1) * 0.95); } }
      old(238, 218, 7.6); king(x, 218, 7, now, 0);
    },

    think({ s, now }) {
      sky(1); hills(118, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, 118, R - L, 600); seg(L, 118, R, 118, PALE, 0.7, 1); for (let n = 1; n < 8; n++) seg(L, 118 + n * n * 2.6, R, 118 + n * n * 2.6, PALE, 0.12, 0.6);
      // 天子自己的家在中间，也剖开来看
      g.beginPath(); g.rect(142, 104, 116, 50); fill('#1b1a3a'); ink(GOLD, 0.9, 1.3); glow(200, 136, 84, 50, GOLD, 0.6); roof(200, 106, 78, 40); for (const x of [146, 254]) seg(x, 106, x, 152, KING, 0.85, 3); g.beginPath(); g.rect(132, 154, 136, 8); fill('#26345a'); ink(PALE, 0.9, 1.1);
      HOMES.forEach(([x, y, k], n) => { const t = ramp(s, 1 + n * 0.28, 1.9 + n * 0.28), e = x < 200 ? -1 : 1, near = Math.abs(x - 200) < 100, P = near ? bez(200 + e * 24, 162, x, 168, x, y - 50 * k, 24) : bez(200 + e * 74, 104, (200 + e * 74 + x) / 2, 96 - Math.abs(x - 200) * 0.12, x, y - 50 * k, 24); family(x, y, k, t, now); if (t > 0.02) { path(part(P, t)); ink(GOLD, Math.abs(x - 200) > 230 ? 0.28 : 0.7, 1.1); const [a, b] = P[Math.floor(((now * 0.3 + n * 0.37) % 1) * 24)]; light(a, b, 1.5, GOLD, ramp(t, 0.9, 1)); } });
      path(bez(178, 140, 196, 116, 226, 140)); ink(GOLD, 0.95, 1.4); king(172, 143, 3.9, now); old(218, 143, 5.2);
    },

    hate({ s, now }) {
      const F = 224, out = ramp(s, 0.5, 1.7) * (1 - 0.97 * ramp(s, 2.3, 4.2)), hold = ramp(s, 2, 3.4), ok = ramp(s, 3.8, 6); sky(0.9); hills(F - 6, L, R, 0.9); ground(F);
      for (const [x, k] of [[24, 1.3], [-60, 1.7], [-160, 1.3], [-260, 1.8], [-370, 1.4], [446, 1.5], [540, 1.8], [650, 1.3], [760, 1.7]]) tree(x, F + 4, k, now);
      elders(288, 210, lerp(0.55, 1, ok) - out * 0.3, now);
      const X = 112, Y = 200;
      // 厌恶的刺刚伸出去，就收回来，关在自己的圈里
      for (let n = 0; n < 15; n++) { const a = (n / 15) * TAU + 0.05, front = Math.max(0, Math.cos(a)) ** 2, len = 17 + (26 + 105 * front) * out + Math.sin(now * 5 + n * 2) * 2.2 * (0.3 + out), c = Math.cos(a), q = Math.sin(a) * lerp(1, 0.55, front); path([[X + c * 13 - q * 3, Y + q * 13 + c * 3], [X + c * len, Y + q * len], [X + c * 13 + q * 3, Y + q * 13 - c * 3]]); fill(`rgba(${RED},${0.5 * cl(out * 5)})`); ink(RED, cl(out * 5) * 0.95, 1.3); }
      glow(X, Y, 90, 80, GOLD, 0.45 * hold); ring(X, Y, 41, GOLD, hold, 2.2); ring(X, Y, 46, GOLD, 0.5 * hold, 1); king(X, Y, 7.4, now);
      // 换成温和的光，轻轻过去
      for (let n = 0; n < 4; n++) { const P = bez(X + 42, Y - 6 + n * 5, 210, 168 + n * 14, 262, 208 + (n - 1.5) * 3, 24); path(part(P, ok)); if (ok > 0.03) ink(GOLD, 0.85 * ok, 1.3); }
    },

    bow({ s, now }) {
      const k = ramp(s, 0.6, 4), P = bez(56, 134, 118, 124, 130, 236, 30); palace(now, k, 1); glow(238, 186, 120, 84, GOLD, 0.25 + 0.4 * k);
      for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(238, 196, 34 + n * 13, Math.PI * 1.08, Math.PI * 1.92); ink(GOLD, k * (0.95 - n * 0.26), 1.7 - n * 0.3); }
      old(238, 193, 8.2); const [x, y] = trail(P, k); ell(x, 248, 22, 4.5); ink(GOLD, 0.9 * ramp(k, 0.9, 1), 1.4); king(x, y, 7, now);
    },

    slight({ s, now }) {
      const F = 224, k1 = ramp(s, 0.2, 2), k2 = ramp(s, 2.7, 4.8); sky(0.9); hills(F - 6, L, R, 0.9); ground(F);
      for (const [x, k] of [[60, 1.2], [-40, 1.7], [-150, 1.3], [-260, 1.7], [-370, 1.4], [446, 1.5], [540, 1.8], [650, 1.3], [760, 1.7]]) tree(x, F + 4, k, now);
      elders(270, 204, lerp(0.4, 1, k2), now);
      // 本来要从人家头上高高地过去，停住，下来，比两位老人还低
      const A = bez(-60, 104, 60, 92, 168, 110, 26), B = bez(168, 110, 206, 124, 184, 240, 26); let [x, y] = trail(A, k1); if (k2 > 0) [x, y] = trail(B, k2);
      dim(1 - k2, () => { for (let n = -2; n <= 2; n++) seg(x - 24 - Math.abs(n) * 5, y + n * 5, x - 74 + Math.abs(n) * 8, y + n * 5 - 1, KING, 0.75, 1.4); }); // 高高地、快快地过去
      if (k2 > 0.02) { for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(270, 208, 27 + n * 8, Math.PI * 1.08, Math.PI * 1.92); ink(GOLD, k2 * (0.95 - n * 0.26), 1.6 - n * 0.3); } ell(x, 252, 22, 4); ink(GOLD, 0.9 * ramp(k2, 0.9, 1), 1.4); }
      king(x, y, 7, now);
    },

    serve({ s, now }) {
      // 前面两刻合在一起：爱的金线、敬的光拱，再加上端来的热饭
      const k = ramp(s, 0.3, 5), walk = ramp(s, 0.2, 2.6); palace(now, k, 1); glow(210, 190, 270 * k, 150 * k, GOLD, 0.5 * k); jar(30, 236, 30);
      g.beginPath(); g.rect(98, 244, 62, 5); fill('#3a3524'); ink(GOLD, 0.95, 1.1); for (const x of [103, 155]) seg(x, 249, x, 260, GOLD, 0.9, 2.2);
      [148, 129, 110].forEach((x, n) => { const t = ramp(s, 0.5 + n * 0.8, 1.5 + n * 0.8); if (t <= 0.01) return; at(lerp(60, x, t), 244 - Math.sin(Math.PI * t) * 14, 0, () => { g.beginPath(); g.moveTo(-8, -8); g.quadraticCurveTo(-5, 0, 0, 0); g.quadraticCurveTo(5, 0, 8, -8); g.closePath(); fill('#5b4334'); ink(ORA, 1, 1.2); for (const e of [-1, 1]) { g.beginPath(); for (let q = 0; q < 8; q++) g.lineTo(e * 3 + Math.sin(q * 0.8 + now * 2 + e + x) * 1.6, -11 - q * 1.6); ink(LAMP, 0.65, 0.8); } }); });
      const kx = lerp(36, 84, walk), ky = 212;
      for (let n = 0; n < 5; n++) { const P = bez(kx + 6, ky - 4, 150, 150 - n * 14, 218 + n * 5, 184 - n * 2, 26); path(part(P, k * 1.4 - n * 0.1)); if (k > 0.03) ink(n % 2 ? '255,240,206' : GOLD, 0.95 - n * 0.12, 1.7 - n * 0.18); const [a, b] = P[Math.floor(((now * 0.25 + n * 0.27) % 1) * 26)]; light(a, b, 1.7, GOLD, ramp(k, 0.8, 1) * 0.95); }
      for (let n = 0; n < 5; n++) { g.beginPath(); g.arc(238, 200, 40 + n * 13, Math.PI * 1.04, Math.PI * 1.96); ink(GOLD, ramp(k, 0.3 + n * 0.1, 0.6 + n * 0.1) * (0.95 - n * 0.16), 1.8 - n * 0.2); }
      old(238, 193, 8.2); king(kx, ky, 7.2, now, 0.45 * k);
    },

    teach({ s, now }) {
      const H = 112, w = (y) => 9 + (y - H) * 0.24, W = lerp(0, 1, ramp(s, 0.8, 6.8)); sky(1); hills(H, L, R, 1); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.7, 1); for (let n = 1; n < 9; n++) seg(L, H + n * n * 2.5, R, H + n * n * 2.5, PALE, 0.12, 0.6);
      const front = lerp(H + 14, 330, W); path([[200 - w(H), H], [200 + w(H), H], [200 + w(300), 300], [200 - w(300), 300]]); g.closePath(); fill('#26325a'); ink(PALE, 0.8, 1.2);
      // 光从宫门出来，沿着大路往外走，再拐进一条条横街
      const yy = Math.min(300, front); path([[200 - w(H) * 0.6, H], [200 + w(H) * 0.6, H], [200 + w(yy) * 0.6, yy], [200 - w(yy) * 0.6, yy]]); g.closePath(); fill(`rgba(${GOLD},0.5)`);
      const ROWS = [[139, 0.4, 44], [180, 0.6, 66], [236, 0.9, 92]];
      for (const [y, k, gap] of ROWS) { const run = Math.max(0, front - y) * 9; if (run > 2) for (const e of [-1, 1]) { const x1 = e < 0 ? Math.max(L, 200 - w(y) - run) : Math.min(R, 200 + w(y) + run); seg(200 + e * w(y) * 0.55, y + 10 * k, x1, y + 10 * k, GOLD, 0.75, 3 * k); }
        for (const e of [-1, 1]) for (let n = 0; n < 12; n++) { const j = Math.sin(n * 7.3 + e * 2 + y), x = 200 + e * (w(y) + gap * 0.52 + n * gap + j * gap * 0.09); if (x < L - 30 || x > R + 30) continue; const on = cl((run - Math.abs(x - 200) + w(y)) / 60); hut(x, y, k * lerp(0.84, 0.98, j * 0.5 + 0.5), on); if (n % 2 === (e > 0 ? 1 : 0)) tree(x + gap * 0.48, y + 2, k * 0.7, now); glow(x, y + 12 * k, 40 * k, 24 * k, GOLD, 0.45 * on);
          // 门前的一家：孩子原来离得远，后来到父母身边
          const py = y + 18 * k, cx = lerp(x - 34 * k, x - 9 * k, on); light(x + 5 * k, py, 3.7 * k, ORA, 0.45 + 0.55 * on); light(x + 16 * k, py + k, 3.3 * k, ORA, 0.45 + 0.55 * on); light(cx, py + 3 * k, 3.5 * k, LAMP, 0.5 + 0.5 * on); } }
      hall(200, H + 6, 0.72); glow(200, H - 16, 76, 50, GOLD, 0.75); king(190, H - 17, 3.8, now, 0.4); old(208, H - 17, 3.6);
    },

    four({ s, now }) {
      g.fillStyle = '#0c1a38'; g.fillRect(L, -400, R - L, 1100); const X = 200, Y = 150, W = 250 * ramp(s, 1.2, 6.4);
      // 四面都是海
      for (let m = 0; m < 48; m++) { const y = -190 + m * 11 + (m % 2) * 2; if (y > 300) break; const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, y + Math.sin(x * 0.07 + now * 0.9 + m * 1.9) * 2.1]); path(pts); ink('120,160,214', 0.3 + 0.1 * Math.sin(m), 0.8); }
      const coast = (k) => { const pts = []; for (let n = 0; n <= 90; n++) { const a = (n / 90) * TAU, r = 1 + 0.035 * Math.sin(a * 5 + 1) + 0.025 * Math.sin(a * 11) + 0.014 * Math.sin(a * 23); pts.push([X + Math.cos(a) * 192 * r * k, Y + Math.sin(a) * 108 * r * k]); } return pts; };
      for (const [k, a] of [[1.1, 0.25], [1.055, 0.45]]) { path(coast(k + Math.sin(now * 1.1 + k * 40) * 0.006)); ink(LAMP, a, 1); } path(coast(1)); g.closePath(); fill('#18233f'); ink(PALE, 1, 1.6);
      g.save(); path(coast(1)); g.closePath(); g.clip(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { seg(X + dx * 26, Y + dy * 20, X + dx * 200, Y + dy * 120, PALE, 0.4, 4); seg(X + dx * 26, Y + dy * 20, X + dx * Math.max(26, Math.min(200, W)), Y + dy * Math.max(20, Math.min(120, W * 0.6)), GOLD, 0.95, 2.4); }
      for (let n = 0; n < 4; n++) { const r = W - n * 16; if (r > 6 && r < 236) { ell(X, Y, r, r * 0.6); ink(GOLD, 0.7 - n * 0.16, 1.3); } } g.restore(); glow(X, Y, 60 + W * 0.7, 40 + W * 0.42, GOLD, 0.4);
      // 一家人怎么坐：中间那一家，孩子挨着父母；四方的人家本来各坐各的，后来都跟着他的样子
      const home = (x, y, k, q, on, c) => { const o = 1 - on, wh = c === KING ? 0 : 1; if (wh) { at(x, y, o * (q - 0.5) * 1.6, () => { g.beginPath(); g.rect(-15 * k, -8 * k, 30 * k, 16 * k); fill('#1d2947'); ink(on > 0.5 ? GOLD : PALE, 0.35 + 0.6 * on, 1.1); }); } const a = o * (q > 0.5 ? 1 : -1) * (0.8 + q * 1.6), kx = x + lerp(-13, -8.5, on) * k * Math.cos(a), ky = y + k * (lerp(-13, -8.5, on) * Math.sin(a) + 1); if (on > 0.02) { g.beginPath(); g.moveTo(kx, ky); g.quadraticCurveTo(x - 1 * k, y - 10 * k * on, x + 8 * k, y); ink(GOLD, on, 1.2); } light(x + 2 * k, y + 0.5 * k, 2.6 * k, ORA, 0.5 + 0.5 * on); light(x + 9 * k, y + 1 * k, 2.4 * k, ORA, 0.5 + 0.5 * on); if (c === KING) king(kx - 2, ky, 2.6 * k, now); else light(kx, ky, 2.5 * k, c, 0.5 + 0.5 * on); };
      for (const [x, y, q] of FAMILIES) home(x, y, 1, q, ease(cl((W - Math.hypot(x - X, (y - Y) / 0.6)) / 34)), LAMP);
      g.beginPath(); g.rect(X - 29, Y - 25, 58, 50); fill('#2a2850'); ink(GOLD, 1, 1.6); g.beginPath(); g.rect(X - 25, Y - 21, 50, 42); ink(PALE, 0.6, 0.8); for (const [dx, dy] of [[0, -25], [0, 25]]) { g.beginPath(); g.rect(X + dx - 5, Y + dy - 2.5, 10, 5); fill('#2a2850'); ink(GOLD, 1, 1.1); } for (const e of [-1, 1]) { g.beginPath(); g.rect(X + e * 29 - 2.5, Y - 5, 5, 10); fill('#2a2850'); ink(GOLD, 1, 1.1); }
      home(X, Y, 1.5, 0.5, 1, KING);
    },

    land({ now, p }) {
      const H = 130, X = 200, Y = 168, k = p.one, W = 900 * p.all ** 1.4; sky(1 - 0.3 * p.all); hills(H, L, R, 1); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.7, 1); for (let n = 1; n < 9; n++) seg(L, H + n * n * 2.3, R, H + n * n * 2.3, PALE, 0.12, 0.6);
      glow(X, Y, 110 * k + 560 * p.all, 80 * k + 110 * p.all, GOLD, 0.6 * k - 0.12 * p.all);
      for (let n = 0; n < 3; n++) { ell(X, Y + 24, (54 + n * 26) * k, (13 + n * 7) * k); ink(GOLD, k * (0.8 - n * 0.24) * (1 - 0.6 * p.all), 1.3); }
      const on = PEOPLE.map(([x, y]) => cl((W - Math.hypot(x - X, (y - Y) * 2.4)) / 60));
      // 每个人都连着他
      PEOPLE.forEach(([x, y, r, q], n) => { if (on[n] > 0.02 && n % 2 === 0) { const P = bez(X, Y, (x + X) / 2, Math.min(y, Y) - Math.abs(x - X) * 0.16 - 6, x, y, 14); path(part(P, on[n])); ink(GOLD, on[n] * lerp(0.28, 0.55, r / 3.5), lerp(0.6, 1.1, r / 3.5)); if (n % 6 === 0) { const [a, b] = P[Math.floor(((now * 0.3 + q) % 1) * 14)]; ell(a, b, 1.5, 1.5); fill(`rgba(255,232,176,${0.95 * on[n]})`); } } });
      PEOPLE.forEach(([x, y, r], n) => { const t = on[n]; if (YARDS.has(n)) hut(x + r * 5, y - r, r * 0.17, t, 0.6 + 0.4 * t); if (t > 0.3) ring(x, y, r * 2, GOLD, 0.8 * t, 0.9); light(x, y, r, LAMP, lerp(0.32, 1, t)); });
      for (const [w, y, h] of [[40, Y + 26, 9], [28, Y + 17, 9]]) { g.beginPath(); g.rect(X - w, y - h, w * 2, h); fill('#26345a'); ink(PALE, 0.9, 1.1); for (let q = -w + 7; q < w; q += 9) seg(X + q, y - h + 2, X + q, y - 2, PALE, 0.25, 0.6); }
      for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + now * 0.08; seg(X + Math.cos(t) * 21, Y - 4 + Math.sin(t) * 21, X + Math.cos(t) * (21 + (8 + (n % 2) * 9) * ramp(k, 0.4, 1)), Y - 4 + Math.sin(t) * (21 + (8 + (n % 2) * 9) * ramp(k, 0.4, 1)), GOLD, ramp(k, 0.4, 1), 1.4); } king(X, Y - 4, lerp(3.6, 7.6, k), now, 0.8 * k);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
