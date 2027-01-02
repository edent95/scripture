// 《中庸》第 20 章的画面：哀公问政。人在政治就在；五条路、三种德行；九条常规；事先准备；天的道与人的道；学、问、想、辨、做，一百次一千次。
// 孔子、君子、贤人 = 金光；哀公、文王、诸侯 = 紫光加小冠；武王 = 蓝光加小冠；父母亲族 = 橙光；妻子 = 淡粉光；大臣、哥哥、远方来的人 = 青光；别人 = 蓝白光，心里都有一点金；说人坏话的 = 红光。
// gov 是第 20 到 25 章共用的布景：火、木船、袍子、光秃的树、雪、夯土墙、芦苇、竹子。器物只用先秦有的。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { BROWN, KING, LEAF, ORA, RED, RIPE, RND, THATCH, WATER, mod } from './doctrine-of-the-mean-2.js';
import { more } from './doctrine-of-the-mean-8.js';

export const ROSE = '250,196,206', TEAL = '112,214,206', EARTH = '196,150,110', WOOD = '196,160,112';

export function gov(K) {
  const { at, ell, fill, g, ink, light, path, seg } = K, T = more(K), { basket, dim, glow } = T;
  const person = (x, y, r, c, a = 1) => { glow(x, y, r * 6, r * 6, c, 0.35 * a); light(x, y, r, c, a); };
  const flame = (x, y, k, now) => { if (k <= 0.02) return; for (const [dx, h, w, c] of [[-5, 13, 4, '236,120,60'], [5, 14, 4, '236,120,60'], [0, 20, 6, '236,120,60'], [0, 12, 3.4, '255,214,130']]) { const q = h * k * (0.88 + 0.14 * Math.sin(now * 8 + dx)), X = x + dx * k; g.beginPath(); g.moveTo(X - w * k, y); g.quadraticCurveTo(X - w * k, y - q * 0.55, X + Math.sin(now * 5 + dx) * 2 * k, y - q); g.quadraticCurveTo(X + w * k, y - q * 0.5, X + w * k, y); g.closePath(); fill(`rgba(${c},0.92)`); } };
  /** 小木船，吃水线中点在 (x, y) */
  const boat = (x, y, k, r = 0) => at(x, y, r, () => { g.scale(k, k); g.beginPath(); g.moveTo(-30, -8); g.quadraticCurveTo(-20, 6, -12, 6); g.lineTo(14, 6); g.quadraticCurveTo(24, 5, 32, -9); g.quadraticCurveTo(0, -1, -30, -8); g.closePath(); fill('#4a3b2c'); ink('214,178,130', 0.95, 1.3); seg(-22, -2, 24, -2, '214,178,130', 0.5, 0.8); });
  /** 叠好的礼服，上面放着腰带。底边中点 (x, y) */
  const robe = (x, y, k = 1, a = 1) => at(x, y, 0, () => dim(a, () => { g.scale(k, k); for (const [q, w, c] of [[0, 21, '#4a3a6a'], [-6, 20, '#5a477e'], [-12, 19, '#6a5492']]) { path([[-w, q], [-w - 1.5, q - 3], [-w + 1, q - 6], [w - 2, q - 6], [w, q - 3], [w - 1, q]]); g.closePath(); fill(c); ink('214,196,250', 0.85, 0.9); } seg(-19, -15.5, 17, -15.5, GOLD, 0.8, 0.9); path([[-4, -18], [4, -18], [5, 0], [-5, 0]]); g.closePath(); fill('#7a5a30'); ink(GOLD, 0.95, 1); path([[-3, 0], [-4, 6]]); ink(GOLD, 0.8, 1); path([[3, 0], [4, 7]]); ink(GOLD, 0.8, 1); }));
  /** 光秃的树；snow 枝上的雪；lean 被风吹歪多少 */
  const bare = (x, y, k, snow = 0, lean = 0) => at(x, y, 0, () => { g.scale(k, k); const X = (h) => lean * h * h * 0.009; const br = (x0, h0, x1, h1, w) => { seg(x0 + X(h0), -h0, x1 + X(h1) * 1.25, -h1, PALE, 0.92, w); if (snow > 0.02 && h1 > 26) dim(snow, () => { ell(x1 + X(h1) * 1.25, -h1 - 1, 5, 1.8); fill('#e8eefc'); }); }; br(0, 0, 0, 30, 2.6); br(0, 26, -14, 44, 1.6); br(0, 28, 13, 43, 1.6); br(0, 30, 1, 54, 1.7); br(-7, 35, -4, 48, 1.1); br(7, 36, 6, 49, 1.1); });
  const snowfall = (a, now, x0 = L, x1 = R, n = 90) => { if (a <= 0.02) return; for (let q = 0; q < n; q++) { const [r, b, c] = RND[q + 100]; ell(x0 + r * (x1 - x0) + Math.sin(now + q) * 5, mod(b * 340 + now * (14 + c * 14), 330) - 70, 1 + c * 1.1, 1 + c * 1.1); fill(`rgba(236,242,255,${0.85 * a})`); } };
  /** 一段夯土墙：一层层的土纹。左下角 (x, y) */
  const rammed = (x, y, w, h, c = '#4a3c30') => { if (h < 0.5) return; g.beginPath(); g.rect(x, y - h, w, h); fill(c); ink(EARTH, 0.95, 1.1); for (let q = 7; q < h; q += 7) seg(x + 1, y - q, x + w - 1, y - q, EARTH, 0.45, 0.8); for (let n = 0; n < h / 7; n++) seg(x + w * (0.2 + RND[n][0] * 0.6), y - n * 7 - 3, x + w * (0.2 + RND[n][0] * 0.6) + 4, y - n * 7 - 3, EARTH, 0.35, 0.7); };
  /** 芦苇一丛，高 h */
  const reed = (x, y, h, now, a = 1) => { if (h < 1) return; const w = Math.sin(now * 0.9 + x) * h * 0.04; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + w, y - h); ink(LEAF, 0.9 * a, 1.5); for (const [q, e] of [[0.3, -1], [0.48, 1], [0.66, -1]]) { g.beginPath(); g.moveTo(x + w * q * q, y - h * q); g.quadraticCurveTo(x + e * h * 0.12, y - h * (q + 0.18), x + e * h * 0.22 + w, y - h * (q + 0.06)); ink(LEAF, 0.75 * a, 1); } if (h > 26) at(x + w, y - h, 0.16 + w * 0.03, () => { g.beginPath(); g.moveTo(0, 5); g.quadraticCurveTo(-5, -5, 1, -17); g.quadraticCurveTo(6, -4, 0, 5); fill(`rgba(168,128,92,${a})`); ink('226,196,150', 0.8 * a, 0.7); }); };
  /** 竹子一根：从 (x, y) 长到高 h，bend 弯多少 */
  const bamboo = (x, y, h, bend, now, w = 5, a = 1) => { if (h < 3) return; const N = Math.max(2, Math.round(h / 26)), pt = (t) => [x + bend * t * t * h * 0.6, y - h * t * (1 - Math.abs(bend) * 0.28 * t)]; dim(a, () => { for (let n = 0; n < N; n++) { const p = pt(n / N), q = pt((n + 0.94) / N), z = w * lerp(1, 0.5, n / N); path([p, q]); ink('150,206,150', 0.95, z); path([p, q]); ink('44,86,70', 1, z * 0.55); seg(q[0] - z * 0.62, q[1], q[0] + z * 0.62, q[1], '206,236,190', 0.95, 1.1); if (n > 0 || N < 4) for (const e of n % 2 ? [1, 0.5] : [-1, -0.5]) { const s = 13 + z * 2.4, yy = Math.sin(now * 1.6 + n + e) * 2; g.beginPath(); g.moveTo(q[0], q[1]); g.quadraticCurveTo(q[0] + e * s * 0.6, q[1] - 7, q[0] + e * s, q[1] + 3 + yy); g.quadraticCurveTo(q[0] + e * s * 0.5, q[1] + 1, q[0], q[1]); fill('#2f6a52'); ink('168,220,170', 0.9, 0.8); } } }); };
  /** 一筐谷子，底在 (x, y) */
  const grain = (x, y, w, a = 1) => dim(a, () => { for (let n = -3; n <= 3; n++) { ell(x + n * w * 0.25, y - w * 1.05 - (3 - Math.abs(n)) * w * 0.1, w * 0.25, w * 0.22); fill(`rgb(${RIPE})`); } basket(x, y, w); });
  return { ...T, person, flame, boat, robe, bare, snowfall, rammed, reed, bamboo, grain };
}

export const BEATS = [
  { at: '都写在木板和竹简上', set: 'archive', dur: 7, p: {} },
  { at: '有那样的人在', set: 'gone', dur: 8, p: {} },
  { at: '政治就像蒲苇', set: 'reeds', dur: 7, p: {} },
  { at: '关键在于得到合适的人', set: 'inward', dur: 8, p: {} },
  { at: '人和人相亲相爱', set: 'kin', dur: 7.5, p: {} },
  { at: '其中尊敬贤人最要紧', set: 'honor', dur: 7.5, p: {} },
  { at: '爱亲人有亲疏的差别', set: 'ritual', dur: 7.5, p: {} },
  { at: '最后「不能不懂得天」', set: 'heaven', dur: 8, p: {} },
  { at: '天下人都要走的路有五条', set: 'five', dur: 8, p: {} },
  { at: '走这五条路，要靠', set: 'three', dur: 8.5, p: {} },
  { at: '有的人生下来就懂得', set: 'know', dur: 8, p: {} },
  { at: '有的人心安理得地去做', set: 'build', dur: 8, p: {} },
  { at: '喜欢学习，就接近智慧了', set: 'near', dur: 8.5, p: {} },
  { at: '懂得这三点', set: 'widen', dur: 8, p: {} },
  { at: '第一条，修养自身', set: 'self', dur: 7.5, p: {} },
  { at: '第二条，尊敬贤人', set: 'worthy', dur: 8, p: {} },
  { at: '第三条，爱护亲族', set: 'clan', dur: 7.5, p: {} },
  { at: '第四条，敬重大臣', set: 'minister', dur: 7.5, p: {} },
  { at: '第五条，体恤众官员', set: 'officers', dur: 8, p: {} },
  { at: '第六条', set: 'people', dur: 8.5, p: {} },
  { at: '第七条，招来各种工匠', set: 'crafts', dur: 8, p: {} },
  { at: '第八条，善待远方来的人', set: 'guests', dur: 8, p: {} },
  { at: '第九条，安抚各国诸侯', set: 'lords', dur: 8.5, p: {} },
  { at: '诸侯来往也有定时', set: 'court', dur: 8.5, p: {} },
  { at: '事先有准备就能成功', set: 'ready', dur: 8, p: {} },
  { at: '走的路事先定好', set: 'marsh', dur: 8, p: {} },
  { at: '想得到上级的信任', set: 'back', dur: 8, p: {} },
  { at: '要让自己真诚，还有一个前提', set: 'back', dur: 7.5, p: { lit: 1 } },
  { at: '真诚，是天的道', set: 'turning', dur: 8, p: {} },
  { at: '生来就真诚的人', set: 'drift', dur: 8, p: {} },
  { at: '努力让自己真诚，是人的道', set: 'hold', dur: 7.5, p: {} },
  { at: '要广泛地学', set: 'learn', dur: 8, p: {} },
  { at: '仔细地问', set: 'ask', dur: 8, p: {} },
  { at: '谨慎地想', set: 'think', dur: 8, p: {} },
  { at: '清楚地分辨', set: 'sort', dur: 7.5, p: {} },
  { at: '踏实地做', set: 'tread', dur: 8, p: {} },
  { at: '别人用一分力气做到的', set: 'hundred', dur: 9, p: {} },
  { at: '真能照这个办法做下去', set: 'strong', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.back = { lit: 0 };

/** 竹简散着放的样子和理好以后的样子 */
const MESS = Array.from({ length: 28 }, (_, n) => ({ x: 74 + RND[n][0] * 262, y: 236 + RND[n][1] * 46, r: (RND[n][2] - 0.5) * 3, to: n % 4, k: Math.floor(n / 4) }));
const GRAINS = Array.from({ length: 84 }, (_, n) => ({ x: 200 + (RND[n + 40][0] - 0.5) * 190, y: 226 + (RND[n + 40][1] - 0.5) * 38, good: n % 3 !== 0, t: RND[n + 40][2], q: RND[n + 40][3] }));

const sets = (K) => {
  const { at, dawn, ell, fill, g, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { bamboo, bare, basket, bez, boat, bowl, desk, dim, ding, dou, flame, glow, grain, ground, hall, home, hut, king, lamp, land, line, mat, millet, one, person, petty, phase, pot, pupil, rammed, reed, robe, sage, slip, slips, snowfall, stone, tree, tuft, village, way } = gov(K);
  const wife = (x, y, r, heart = 0.5, a = 1) => { glow(x, y, r * 5, r * 5, ROSE, 0.3 * a); light(x, y, r, ROSE, 0.9 * a); if (heart > 0.02) light(x, y, r * 0.5, GOLD, a * heart); };
  /** 武王：蓝光，上面一顶小冠（全书同色） */
  const wu = (x, y, r, a = 1) => { person(x, y, r, '104,150,255', a); dim(a, () => { path([[x - r * 1.1, y - r * 1.35], [x - r * 1.1, y - r * 2.2], [x + r * 1.1, y - r * 2.2], [x + r * 1.1, y - r * 1.35]]); g.closePath(); fill('#243a78'); ink(GOLD, 0.95, 1.1); seg(x - r * 1.7, y - r * 2.3, x + r * 1.7, y - r * 2.3, GOLD, 1, 1.8); }); };
  /** 说话的声音：从 (x, y) 朝 e 那边散开的几道短弧 */
  const talk = (x, y, e, a, now, c = LAMP) => { for (let n = 0; n < 3; n++) { const t = mod(now * 0.6 + n / 3, 1), w = 0.42 + 0.06 * Math.sin(n * 5); g.beginPath(); g.arc(x, y, 14 + t * 26, (e > 0 ? 0 : Math.PI) - w, (e > 0 ? 0 : Math.PI) + w); ink(c, a * (1 - t) * 0.9, 1.3); } };
  const foot = (pts, c = GOLD, a = 0.7) => pts.forEach(([x, y], n) => { ell(x, y + (n % 2 ? 2.4 : -2.4), 2.6, 1.6); fill(`rgba(${c},${a})`); });
  const snowland = (F, a) => { if (a > 0.02) dim(a, () => { g.fillStyle = '#c4d0ec'; g.fillRect(L, F, R - L, 500); for (let n = 1; n < 6; n++) seg(L, F + n * n * 3, R, F + n * n * 3, '120,140,190', 0.35, 0.8); }); };
  const HP = [[356, 'hall'], [240, 'friend'], [146, 'kin'], [52, 'own']];

  return {
    /** 堂上：哀公问，孔子把记着文王武王治国之道的竹简摊开，一片片亮起来 */
    archive({ s, now }) {
      const F = 226, k = ramp(s, 1.6, 6); land(F); village(F, now, 215, 0.5); home(200, F, 156, 134);
      for (const x of [86, 314]) { seg(x - 30, F - 64, x + 30, F - 64, WOOD, 0.95, 3); for (const e of [-1, 1]) seg(x + e * 24, F - 63, x + e * 24, F - 54, WOOD, 0.8, 1.6); } for (const [x, h, r] of [[72, 32, -0.03], [102, 27, 0.04], [298, 29, -0.04], [330, 33, 0.03]]) at(x, F - 66, r, () => { g.beginPath(); g.rect(-15, -h, 30, h); fill('#5a4630'); ink(WOOD, 0.95, 1.2); for (let q = 0; q < 4; q++) { g.beginPath(); g.moveTo(-10 + q * 6.6, -h + 4); g.quadraticCurveTo(-7 + q * 6.6, -h / 2, -10 + q * 6.6, -4); ink(WOOD, 0.4, 0.7); } glow(0, -h / 2, 26, 34, GOLD, 0.4 * k); });
      mat(100, F + 20, 26); mat(300, F + 20, 26); king(100, F, 10, now); sage(300, F, 10, now); if (s < 2.2) talk(100, F - 6, 1, 1 - ramp(s, 1.4, 2.2), now, KING);
      desk(200, F - 22, 78, 24); const N = 4 + Math.round(20 * k), x0 = 134; for (let n = 0; n < N; n++) slip(x0 + n * 5.6, F - 46, 4.6, 40, ramp(k, n / 26 + 0.04, n / 26 + 0.16)); for (const q of [-11, 11]) seg(x0 - 2, F - 46 + q, x0 + N * 5.6 - 3, F - 46 + q, PALE, 0.8, 0.8); if (k < 0.98) { ell(x0 + N * 5.6 + 2, F - 46, 4 + 7 * (1 - k), 21); fill('#4a4330'); ink(GOLD, 0.9, 1); } glow(200, F - 46, 120, 50, GOLD, 0.45 * k);
    },
    /** 两位好君王在的时候，家家亮着、谷子长着；人不在了，一家家暗下去，只剩竹简 */
    gone({ s, now }) {
      const F = 198, k = ramp(s, 2.6, 7), a = 1 - ramp(s, 2.2, 3.8), on = (x) => 1 - 0.96 * ramp(k, Math.abs(x - 200) / 420, Math.abs(x - 200) / 420 + 0.35); sky(1); hills(F, L, R, 0.85); ground(F); hall(200, F + 2, 1.05); glow(200, F - 30, 130, 70, GOLD, 0.6 * a); if (a > 0.02) { king(178, F - 32, 7.5, now, a); wu(222, F - 32, 7.5, a); }
      for (const [x, q] of [[72, 1.05], [330, 1.05], [16, 0.9], [388, 0.9], [-66, 1], [-170, 0.9], [-280, 1], [-380, 0.9], [474, 1], [580, 0.9], [690, 1], [790, 0.9]]) hut(x, F + 6, q, on(x)); for (let n = 0; n < 58; n++) { const x = L + n * 21.6; if (x > 112 && x < 288) continue; millet(x, F + 36, 0.95, now, (n % 2 ? 0.7 : -0.62) * (1 - on(x)), lerp(0.45, 1, on(x))); } for (const x of [104, 296, 48, 352, -30, -130, 430, 540]) one(x, F + 48, 5, 0.6 * on(x), lerp(0.3, 1, on(x)));
      desk(200, F + 52, 54, 16); slips(158, F + 52, 76, 26, 0.55); glow(200, F + 40, 90, 34, GOLD, 0.35);
    },
    /** 蒲苇：对的人到了水边，新芽一下子蹿得比屋子还高 */
    reeds({ s, now }) {
      const F = 206, k = ramp(s, 1.6, 6.4), X = lerp(-20, 92, ramp(s, 0, 1.8)); land(F); village(F, now, 260, 0.6); hut(30, F + 2, 1.05, 0.8); tree(-28, F + 2, 1.1, now); { path([[138, F + 6], [R, F + 6], [R, 700], [90, 700], [118, 270]]); g.closePath(); fill(WATER); ink(LAMP, 0.8, 1.2); for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 20], y = F + 14 + b * 90, x = 144 + mod(a * 680 + now * 7, 660); seg(x, y, x + 14, y, LAMP, 0.4, 0.9); } }
      for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 60], x = 146 + n * 14.6 + a * 6, d = cl((x - 146) / 260) * 0.35, h = lerp(7, 96 + b * 46, ramp(k, d, d + 0.6)); reed(x, F + 12 + c * 34, h, now); } glow(230, F - 30, 160 * k, 90 * k, GOLD, 0.35); line((x) => F + 24 + Math.sin(x * 0.03) * 3, L, X, 0.9); sage(X, F + 12, 9.5, now);
    },
    /** 先有心里一点仁，再有脚下的道，人修养好了，合适的人才来 */
    inward({ s, now }) {
      const F = 216, h = ramp(s, 0.4, 2), w = ramp(s, 2, 4.2), c = ramp(s, 4, 7.4); land(F); village(F, now, 215, 0.4); rammed(60, F + 3, 280, 16); rammed(96, F - 13, 208, 14); for (let n = 0; n < 4; n++) seg(180 - n * 2, F - 23 + n * 7, 220 + n * 2, F - 23 + n * 7, GOLD, 0.7, 1.3); mat(200, F - 28, 30); glow(200, F - 44, lerp(20, 190, w), lerp(20, 110, w), GOLD, 0.25 + 0.4 * w); const X = 200, Y = F - 48;
      king(X, Y, 14, now); light(X, Y, lerp(1.2, 9, h) * (1 + 0.05 * Math.sin(now * 2)), GOLD, 1); if (h > 0 && h < 1) ring(X, Y, 12 + h * 20, GOLD, 1 - h, 1.4); line(() => F + 24, lerp(200, L, w), lerp(200, R, w), 0.95, 3);
      for (const [n, e] of [[0, -1], [1, 1], [2, -1], [3, 1], [4, -1], [5, 1]]) { const q = ramp(c, n * 0.09, 0.55 + n * 0.09), x = lerp(200 + e * (250 + n * 24), 200 + e * (72 + Math.floor(n / 2) * 42), q); light(x, F + 13, 7.5, LAMP, 0.85 * cl(c * 8)); light(x, F + 13, 4.2, GOLD, cl(c * 8)); }
    },
    /** 他先把热汤端给屋里的父母，暖意再一家家传到邻居 */
    kin({ s, now }) {
      const F = 220, go = ramp(s, 0.4, 2.8), k = ramp(s, 3.2, 7); sky(1); hills(F, L, R, 0.85); ground(F); for (const [x, q, d] of [[14, 1.1, 0], [386, 1.1, 0.1], [-76, 1, 0.3], [476, 1, 0.35], [-180, 1.1, 0.5], [580, 1.1, 0.55], [-290, 1, 0.7], [690, 1, 0.75], [-390, 1.1, 0.8], [790, 1.1, 0.8]]) { const u = ramp(k, d, d + 0.25); glow(x, F - 20, 60, 50, GOLD, 0.45 * u); hut(x, F + 2, q, 0.06 + 0.94 * u); one(x + (x < 200 ? 34 : -34), F + 18, 5.6, u, 0.35 + 0.65 * u); }
      home(200, F, 116, 112); glow(200, F - 34, lerp(70, 170, k), lerp(50, 96, k), ORA, 0.45); mat(258, F - 3, 40); person(240, F - 18, 10, ORA); person(276, F - 17, 9, ORA); ding(134, F - 3, 32); flame(134, F, 0.8, now); const X = lerp(160, 214, go); sage(X, F - 15, 8.5, now); bowl(lerp(176, 256, ramp(s, 0.4, 3.2)), F - 6 - (s < 3.2 ? 5 : 0), 9, 0.7, 1, now);
    },
    /** 君王从高台上走下来，一直走到贤人的草屋前，把自己放得比他低 */
    honor({ s, now }) {
      const F = 214, k = ramp(s, 0.5, 5.4), low = ramp(s, 5, 6.8); land(F); village(F, now, 235, 0.4); hall(82, F + 2, 1.05); const P = [[82, F - 34], [110, F - 32], [134, F - 14], [160, F + 14], [252, F + 18]], m = k * 4, i = Math.min(3, Math.floor(m)), X = lerp(P[i][0], P[i + 1][0], m - i), Y = lerp(P[i][1], P[i + 1][1], m - i) + 11 * low; hut(334, F + 2, 1.3, 0.8); tree(386, F + 2, 1.05, now); foot(Array.from({ length: 12 }, (_, n) => [150 + n * 9, F + 26]).filter(([x]) => x < X - 8), KING, 0.75); mat(302, F + 20, 24); glow(300, F, 80, 60, GOLD, 0.35 + 0.3 * low); sage(302, F + 4, 10, now); king(X, Y, 10, now); grain(276, F + 38, 9, low);
    },
    /** 亲人越近，面前的豆越多；贤人越高，座位的土台越高。中间一鼎，礼从这里生出来 */
    ritual({ s, now }) {
      const F = 222, k = ramp(s, 0.4, 6); land(F); village(F, now, 250, 0.4); glow(200, F - 30, 170, 80, GOLD, 0.2 + 0.35 * k); ding(200, F + 14, 52); flame(200, F + 18, 1, now); sage(200, F - 62, 9, now);
      [[148, 4], [100, 3], [56, 2], [18, 1]].forEach(([x, c], n) => { const u = ramp(k, n * 0.14, n * 0.14 + 0.35); mat(x, F + 2, 15, ORA, 0.4 + 0.5 * u); person(x, F - 13, lerp(9, 6, n / 3), ORA, lerp(0.35, 1 - n * 0.14, u)); for (let d = 0; d < c; d++) dou(x - (c - 1) * 5.4 + d * 10.8, F + 32 + (d % 2) * 5, 15, 0.8, cl(u * c - d)); });
      [[254, 40], [300, 28], [344, 16], [384, 5]].forEach(([x, h], n) => { const u = ramp(k, 0.1 + n * 0.14, n * 0.14 + 0.5), q = h * u; rammed(x - 19, F + 14, 38, q + 3); mat(x, F + 7 - q, 14, GOLD, 0.8); light(x, F - 7 - q, 7.5, LAMP, 0.85); light(x, F - 7 - q, 4.4, GOLD, 1); });
    },
    /** 从自己的家门口出发，过父母的屋、过众人的村子，路一直通到天上 */
    heaven({ s, now }) {
      const H = 146, k = ramp(s, 0.3, 6.6); sky(1.1); hills(H, L, R, 1); ground(H); const PX = (u) => 200 + Math.sin(u * 4.4 + 0.6) * 62 * u, PY = (u) => H + 134 * u ** 1.2, SKY = bez(PX(0), H, 236, 90, 196, 20, 24), sk = ramp(s, 5, 7.4); const pts = []; for (let u = 0.02; u <= 1.12; u += 0.04) pts.push([PX(u), PY(u), 1.6 + 17 * u]); way(pts, 0.3); const U = lerp(1, 0.02, k); way(pts.filter((_, n) => 0.02 + n * 0.04 >= U - 0.02), 1);
      for (const [x, y, q, u, c] of [[330, 268, 1.75, 0.92, 0], [106, 232, 1.4, 0.66, 1], [300, 196, 0.8, 0.4, 2], [262, 186, 0.7, 0.34, 2], [344, 190, 0.75, 0.37, 2], [134, 178, 0.6, 0.28, 2], [100, 182, 0.62, 0.3, 2], [66, 186, 0.66, 0.32, 2]]) { const on = ramp(1 - U, 1 - u - 0.12, 1 - u + 0.05); if (on) glow(x, y - 16 * q, 60 * q, 40 * q, GOLD, 0.3 * on); hut(x, y, q, 0.15 + 0.85 * on); if (c === 1) { person(x + 46, y + 4, 7, ORA); person(x + 62, y + 7, 6.4, ORA); } if (c === 2) one(x + 14, y + 6, 3.2, on); } for (const x of [-40, -130, -240, -350, 440, 540, 650, 760]) { hut(x, 226, 1.2, 0.5); tree(x + 48, 224, 1.1, now); }
      SKY.forEach(([x, y], n) => { if (n / 24 > sk) return; light(x, y, 1.6 + (n % 3 === 0 ? 1 : 0), GOLD, 0.9); }); glow(196, 20, 260 * sk, 120 * sk, GOLD, 0.6); for (let n = 0; n < 36; n++) { const [a, b, c] = RND[n + 9]; light(-60 + a * 520, -50 + b * 150, 1 + c * 1.3, GOLD, sk * (0.6 + 0.3 * Math.sin(now * 2 + n))); } sage(PX(U), PY(U) - 5 - 6 * U, 3.4 + 6 * U, now);
    },
    /** 五条路从脚下分出去，每条路上都有两个人并排走着 */
    five({ s, now }) {
      const H = 128, k = ramp(s, 0.2, 7); sky(1); hills(H, L, R, 1); ground(H); const PAIR = [[KING, TEAL, 9, 8], [ORA, LAMP, 9.5, 6], [LAMP, ROSE, 8, 8], [TEAL, LAMP, 9, 6.4], [LAMP, LAMP, 8, 8]];
      [-2, -1, 0, 1, 2].forEach((d, n) => { const on = ramp(k, n * 0.14, n * 0.14 + 0.34), P = []; for (let u = 0; u <= 1.001; u += 0.05) P.push([200 + d * lerp(16, 92, u), lerp(286, H, u ** 0.8), lerp(9, 3, u)]); P.forEach((q, n) => { q[0] += Math.sin(n * 0.42 + d) * 7 * Math.sin(Math.PI * n / 20); }); way(P, 0.12, 0.8); if (on > 0.02) way(P.slice(0, Math.max(2, Math.round(on * P.length))), 0.45); const u = lerp(0.12, 0.58 + (Math.abs(d) === 1 ? 0.14 : 0), on), x = 200 + d * lerp(16, 92, u), y = lerp(286, H, u ** 0.8), [a, b, ra, rb] = PAIR[n]; if (on > 0.02) { const o = cl(on * 5); if (a === KING) king(x - 9, y - 9, ra * 0.8, now, o); else person(x - 9, y - 7, ra * 0.8, a, o); person(x + 9, y - 6, rb * 0.8, b, o); } });
      for (const [x, y, q] of [[-90, 190, 1.1], [-210, 220, 1.2], [-340, 200, 1.1], [490, 190, 1.1], [610, 220, 1.2], [740, 200, 1.1]]) { hut(x, y, q, 0.6); tree(x + 46, y, q, now); } sage(200, 268, 8, now);
    },
    /** 同一盏金光：照见路上的坑，绕过去（智）；给口渴的人一碗水（仁）；踏上独木桥（勇） */
    three({ s, now }) {
      const F = 206, k = cl(s / 7.6), P = [[10, 0], [48, 0], [74, 26], [112, 26], [140, 2], [172, 2], [172, 2], [240, 0], [352, 0]], T = [0, 0.1, 0.17, 0.25, 0.32, 0.38, 0.58, 0.7, 1]; let i = 0; while (i < 7 && k > T[i + 1]) i++; const q = cl((k - T[i]) / (T[i + 1] - T[i])), X = lerp(P[i][0], P[i + 1][0], q), D = lerp(P[i][1], P[i + 1][1], q); sky(1); hills(F, L, R, 0.8); ground(F);
      { path([[258, F], [250, 250], [262, 700], [330, 700], [340, 250], [332, F]]); g.closePath(); fill('#070b18'); path([[258, F], [250, 232], [258, 262], [250, 300]]); ink(PALE, 0.8, 1.3); path([[332, F], [342, 236], [332, 266], [340, 300]]); ink(PALE, 0.8, 1.3); at(295, F + 9, 0, () => { g.beginPath(); g.roundRect(-50, -6, 100, 11, 5); fill('#4a3b2c'); ink(WOOD, 0.95, 1.3); for (let n = 0; n < 5; n++) seg(-42 + n * 18, 0, -30 + n * 18, 0, WOOD, 0.5, 0.8); }); }
      const seen = ramp(X, 26, 50); ell(92, F + 12, 24, 8); fill('#060a16'); ink(seen > 0.3 ? GOLD : PALE, 0.35 + 0.6 * seen, 1.4); for (let n = 0; n < 6; n++) seg(74 + n * 7, F + 8 + (n % 2) * 3, 76 + n * 7, F + 13 + (n % 2) * 3, PALE, 0.3, 0.8); hut(-30, F + 2, 1.1, 0.6); hut(210, F + 1, 1.05, 0.2); tree(392, F + 2, 1.2, now); for (const x of [-130, -250, -370, 470, 580, 700]) { hut(x, F + 2, 1.1, 0.5); tree(x + 50, F + 2, 1.1, now); }
      const give = ramp(k, 0.42, 0.55); person(212, F + 24, 8, LAMP, 0.5 + 0.5 * give); bowl(lerp(184, 202, give), F + 34, 8, 0); if (give > 0.4) { ell(202, F + 27.6, 6.6, 1.8); fill('#6fa4e0'); } if (give > 0) light(212, F + 24, 4.4 * give, GOLD, give);
      for (let n = 1; n < 40; n++) { const t = n / 40; if (t * 342 + 10 > X - 10) break; const x = 10 + t * 342; let j = 0; while (j < 7 && x > P[j + 1][0]) j++; ell(x, F + 14 + lerp(P[j][1], P[j + 1][1], cl((x - P[j][0]) / Math.max(1, P[j + 1][0] - P[j][0]))) - (x > 246 ? 12 : 0), 1.5, 1.5); fill(`rgba(${GOLD},0.8)`); } glow(X, F + D, 60, 50, GOLD, 0.4); sage(X, F + 4 + D - (X > 240 ? 12 : 0), 9, now);
    },
    /** 三个人：一个本来就亮；一个读着读着亮了；一个撞了石头才亮。到头来一样亮 */
    know({ s, now }) {
      const F = 142, X = (n) => [ramp(s, 0.2, 5.4), ramp(s, 0.4, 2) * 0.42 + ramp(s, 3.4, 6.4) * 0.58, 0][n]; sky(1); hills(F, L, R, 0.9); ground(F); tree(24, F + 2, 1, now); tree(374, F + 2, 1, now); hut(330, F + 2, 0.9, 0.7); for (const x of [-60, -190, -320, 450, 570, 700]) { hut(x, F + 2, 1, 0.5); tree(x + 50, F + 2, 1, now); }
      const Y = [176, 214, 254]; Y.forEach((y, n) => { const pts = []; for (let x = L; x <= R; x += 12) pts.push([x, y + 14 + Math.sin(x * 0.02 + n * 2) * 2]); path(pts); ink(GOLD, 0.35, 5); path(pts); ink(GOLD, 0.7, 1.4); });
      sage(lerp(36, 320, X(0)), Y[0], 9, now);
      { const u = ramp(s, 1.8, 3.6); for (let n = 0; n < 12; n++) slip(150 + n * 5.6, Y[1] - 9, 4.4, 26, ramp(u, n / 14, n / 14 + 0.1)); seg(148, Y[1] - 9, 214, Y[1] - 9, PALE, 0.7, 0.8); const x = lerp(36, 320, X(1)); light(x, Y[1], 8.5, LAMP, 1 - u); if (u > 0.02) sage(x, Y[1], 8.5 * u + 1, now, u); }
      { const u = ramp(s, 5, 5.9), hit = (t0) => { const t = cl((s - t0) / 1.3); return t < 0.45 ? t / 0.45 : 1 - (t - 0.45) / 0.55 * 0.55; }, x = s < 0.6 ? 36 : s < 1.9 ? lerp(36, 176, hit(0.6)) : s < 3.2 ? lerp(99, 176, hit(1.9)) : s < 5 ? lerp(134, 176, hit(3.6)) : lerp(153, 320, ramp(s, 5, 7.6)), y = Y[2] - (s > 5 ? Math.sin(Math.PI * cl((x - 160) / 90)) * 34 : 0); stone(206, Y[2] + 14, 20); for (const t of [1.2, 2.5, 4.2]) { const q = cl((s - t) / 0.5); if (q > 0 && q < 1) for (let n = 0; n < 5; n++) { const r = Math.PI + (n - 2) * 0.4; seg(186 + Math.cos(r) * (4 + q * 12), Y[2] + Math.sin(r) * (4 + q * 12), 186 + Math.cos(r) * (10 + q * 18), Y[2] + Math.sin(r) * (10 + q * 18), RED, 1 - q, 1.5); } } light(x, y, 8.5, LAMP, 1 - u); if (u > 0.02) sage(x, y, 8.5, now, u); }
    },
    /** 三个人各夯一段墙：一个不紧不慢，一个有了谷子才动手，一个咬着牙一点点来。最后一样高 */
    build({ s, now }) {
      const F = 224, H = [ramp(s, 0.2, 5.6), ramp(s, 1.8, 6.2), ((q) => (Math.floor(q * 6) + ramp(q * 6 - Math.floor(q * 6), 0.4, 1)) / 6)(cl((s - 0.3) / 6.5))]; land(F); village(F, now, 215, 0.5); rammed(L, F + 4, 412, 84, '#33302f'); rammed(400, F + 4, R - 400, 84, '#33302f');
      [[14, 124], [138, 124], [262, 124]].forEach(([x, w], n) => { const h = 12 + 72 * Math.min(1, H[n]); rammed(x, F + 4, w, h); for (const e of [0, 1]) seg(x + e * w, F + 4, x + e * w, F - 84, WOOD, 0.9, 2.4); const done = H[n] >= 0.999, y = F + 4 - h, b = done ? 0 : Math.abs(Math.sin(now * [2.4, 3.4, 1.6][n])), px = x + w / 2; at(px + 15, y - b * 13, 0, () => { seg(0, -34, 0, -6, WOOD, 0.95, 2); g.beginPath(); g.rect(-5.5, -8, 11, 8); fill('#2b3a62'); ink(PALE, 0.95, 1); }); one(px, y - 14, 8.5, 0.25 + 0.75 * Math.min(1, H[n]), 1); if (n === 1) grain(lerp(170, 166, ramp(s, 0.3, 1.6)), F + 40, 13, ramp(s, 0.2, 1.4)); if (n === 2 && !done) for (let q = 0; q < 3; q++) seg(px - 16 - q * 4, y - 22 + q * 5, px - 22 - q * 4, y - 25 + q * 5, LAMP, 0.7, 1.1); }); const all = ramp(s, 6.6, 7.6); seg(14, F - 80, 386, F - 80, GOLD, all, 2.4); glow(200, F - 80, 230, 50, GOLD, 0.4 * all);
    },
    /** 一道坡，三步：读，拉，跌倒了再起来。每一步都离天亮近一点 */
    near({ s, now }) {
      const f = (x) => 262 - ramp(x, 10, 330) * 122, k = ramp(s, 6.4, 8), T = s < 2.4 ? lerp(24, 92, ramp(s, 0, 1.2)) : s < 4.9 ? lerp(92, 196, ramp(s, 2.4, 4.8)) : s < 5.9 ? lerp(196, 224, ramp(s, 4.9, 5.4)) - 34 * ramp(s, 5.4, 5.9) : lerp(190, 318, ramp(s, 6, 8.2)), X = T; sky(1); dawn(0.12 + 0.75 * ramp(X, 40, 318)); glow(392, 120, 210, 150, '255,206,130', 0.2 + 0.7 * ramp(X, 40, 318)); hills(196, L, R, 0.6);
      { const q = lerp(182, 96, ramp(X, 40, 318)); ell(392, q, 24, 24); fill('#ffe0a0'); } const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, f(x) + Math.sin(x * 0.05) * 1.6]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#131d38'); path(pts); ink(PALE, 0.9, 1.4); for (let n = 1; n < 5; n++) { path(pts.map(([x, y]) => [x, y + n * n * 4 + 4])); ink(PALE, 0.18, 0.7); } path(pts.filter(([x]) => x < X)); ink(GOLD, 0.95, 2.6); for (const x of [-70, -180, -300, 470, 590, 720]) tree(x, f(x) + 2, 1.3, now); tree(20, f(20) + 1, 1.1, now);
      for (let n = 0; n < 9; n++) slip(84 + n * 5, f(100) - 9 - n * 0.5, 4, 22, ramp(s, 1 + n * 0.12, 1.3 + n * 0.12)); seg(82, f(100) - 9, 126, f(100) - 13, PALE, 0.7, 0.8);
      if (s > 2.2) { const gx = Math.min(196, Math.max(118, X)) - 30, u = ramp(s, 2.2, 2.7); at(gx, f(gx) + 2, -0.35, () => grain(0, 0, 13, u)); if (X > 100 && s < 4.9) seg(gx + 10, f(gx) - 14, X - 5, f(X) - 9, WOOD, 0.9 * u, 1.6); }
      stone(236, f(236) + 4, 9); const slipd = s > 5.4 && s < 6.3; if (s > 5.2) for (let n = 0; n < 3; n++) seg(212 - n * 7, f(212 - n * 7) + 4 + n, 200 - n * 7, f(200 - n * 7) + 5 + n, RED, 0.8, 1.5); sage(X, f(X) - (slipd ? 5 : 11) - (X > 224 && X < 252 ? 10 * Math.sin(Math.PI * (X - 224) / 28) : 0), 8.5, now); if (k > 0) glow(318, f(318) - 10, 90, 70, GOLD, 0.6 * k);
    },
    /** 从一个人一间屋，拉远成一个村子，再拉远成有城有河的一大片地方，光跟着铺开 */
    widen({ s, now }) {
      const k = ramp(s, 0.6, 7), z = Math.exp(lerp(Math.log(2.3), Math.log(0.42), k)), H = 92, Y0 = lerp(222, 178, k); sky(1); hills(H, L, R, 1); ground(H); 
      at(200, Y0, 0, () => { g.scale(z, z); glow(0, -10, 40 + 760 * k, 24 + 230 * k, GOLD, 0.5); { const w = bez(-900, 60, -200, 260, 120, 60, 24).concat(bez(120, 60, 360, -90, 900, -20, 24).slice(1)); path(w); ink('39,73,124', 1, 26); path(w.map(([x, y]) => [x, y - 13])); ink(LAMP, 0.6, 1.4); path(w.map(([x, y]) => [x, y + 13])); ink(LAMP, 0.6, 1.4); }
        const V = [[0, 0, 1]]; for (const [cx, cy] of [[-330, -70], [330, -110], [-240, 170], [420, 120], [40, -150], [-560, 40], [620, -30], [-760, -90], [800, 90]]) { V.push([cx, cy, 9]); } for (let n = 0; n < 9; n++) { const t = n * 0.698 + 0.3, r = n % 2 ? 190 : 140; V.push([Math.cos(t) * r, Math.sin(t) * r * 0.5, 1]); } V.sort((a, b) => a[1] - b[1]); for (const [x, y, q] of V) { const on = cl((k * 1000 - Math.hypot(x, y * 2)) / 90 + (x ? 0 : 1)); if (q === 9) { rammed(x - 74, y + 26, 148, 24); hut(x - 40, y + 4, 0.9, 0.1 + 0.9 * on); hut(x + 40, y + 4, 0.9, 0.1 + 0.9 * on); hall(x, y + 6, 0.62); rammed(x - 74, y + 34, 58, 20); rammed(x + 16, y + 34, 58, 20); } else { hut(x, y, 0.95, 0.1 + 0.9 * on); if (x) one(x + 24, y + 7, 4.4, on); } } sage(24, 6, 6, now); });
    },
    /** 斋戒洁净：在铜盆边洗干净，衣服叠得整整齐齐；屋外那条路跟着亮起来 */
    self({ s, now }) {
      const F = 218, k = ramp(s, 0.4, 3.6), w = ramp(s, 3.8, 7); land(F); village(F, now, 215, 0.4); home(200, F, 128, 116); glow(200, F - 34, 130, 80, GOLD, 0.15 + 0.35 * k); desk(110, F - 22, 30, 22); robe(110, F - 22, 1.15); mat(196, F - 2, 30);
      const bx = 272; for (const e of [-1, 1]) { path([[bx + e * 33, F - 27], [bx + e * 41, F - 28], [bx + e * 41, F - 20], [bx + e * 31, F - 20]]); ink(GOLD, 0.95, 2); } g.beginPath(); g.moveTo(bx - 34, F - 32); g.bezierCurveTo(bx - 32, F - 6, bx - 18, F - 2, bx - 12, F); g.lineTo(bx + 12, F); g.bezierCurveTo(bx + 18, F - 2, bx + 32, F - 6, bx + 34, F - 32); g.closePath(); fill('#2d4a4a'); ink(GOLD, 0.95, 1.3); for (let n = 0; n < 7; n++) { g.beginPath(); g.arc(bx - 24 + n * 8, F - 20, 4, 0, Math.PI); ink(GOLD, 0.5, 0.8); } ell(bx, F - 32, 34, 8); fill('#4c86cc'); ink(LAMP, 0.95, 1.1); for (let n = 0; n < 2; n++) { ell(bx, F - 32, 10 + n * 11 + Math.sin(now * 2 + n) * 2, 2.4 + n * 2.4); ink(LAMP, 0.6, 0.8); }
      const y = F - 62, x = lerp(262, 196, ramp(s, 3.2, 4.6)), Y = lerp(y, F - 18, ramp(s, 3.2, 4.6)); light(x, Y, 10, '150,140,130', 1 - k); sage(x, Y, 10, now, k); if (s < 3.4) for (let n = 0; n < 14; n++) { const t = mod(now * 0.9 + n / 14, 1), [a] = RND[n + 5]; ell(x + (a - 0.5) * 30, y + 4 + t * 26, 1.5, 2.4); fill(`rgba(150,200,255,${0.9 * Math.sin(Math.PI * t)})`); }
      line(() => F + 26, lerp(200, L, w), lerp(200, R, w), 0.95 * cl(w * 6), 3.2);
    },
    /** 说人坏话的被送走，绸子和贝壳推到一边；贤人来了，雾散了 */
    worthy({ s, now }) {
      const F = 214, out = ramp(s, 0.6, 2.8), side = ramp(s, 2.2, 3.8), come = ramp(s, 3.6, 6.4), clear = ramp(s, 4.4, 7.4); land(F); village(F, now, 235, 0.3 + 0.4 * clear); hall(200, F + 2, 1.45); glow(200, F - 50, 200, 110, GOLD, 0.45 * clear); king(200, F - 42, 11, now); { const x = lerp(166, -60, out), y = lerp(F - 38, F + 16, ramp(out, 0, 0.3)); petty(x, y, 9, now); if (s < 1.2) talk(x, y, 1, 1, now, RED); foot(Array.from({ length: 14 }, (_, n) => [150 - n * 13, F + 26]).filter(([q]) => q > x + 8), RED, 0.6); }
      at(lerp(250, 366, side), F + lerp(8, 22, side), 0, () => { for (const [dx, q, c] of [[-6, 0, '#7a3a4a'], [7, 1, '#3f5a86'], [1, -10, '#8a6a34']]) { path([[dx - 16, q - 10], [dx + 14, q - 10], [dx + 14, q], [dx - 16, q]]); g.closePath(); fill(c); ink(GOLD, 0.8, 0.9); ell(dx + 14, q - 5, 3, 5); fill(c); ink(GOLD, 0.95, 1); ell(dx + 14, q - 5, 1.2, 2.4); ink(GOLD, 0.8, 0.7); } basket(-34, 0, 9); for (let n = -2; n <= 2; n++) { ell(-34 + n * 3.4, -11 - (2 - Math.abs(n)) * 1.4, 2.6, 1.9); fill('#f0e6d2'); ink('160,140,110', 0.9, 0.6); } });
      { const x = lerp(400, 252, come), y = lerp(F + 16, F - 40, ramp(come, 0.55, 1)); foot(Array.from({ length: 10 }, (_, n) => [388 - n * 12, F + 40]).filter(([q]) => q > x + 6 && q > 290), GOLD, 0.7); if (come > 0) sage(x, y, 10, now, cl(come * 6)); }
      const fog = 1 - clear; if (fog > 0.02) for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 70], x = L + mod(a * 1240 + now * 9 + n * 77, R - L), y = 96 + b * 110; glow(x, y, 120 + c * 60, 20 + c * 12, '150,160,190', 0.5 * fog); }
    },
    /** 亲族从底下请上高台，坐在一起，每人面前一罐粮，吃同一鼎饭 */
    clan({ s, now }) {
      const F = 226, k = ramp(s, 0.5, 4.6), g2 = ramp(s, 3.8, 7); land(F); village(F, now, 215, 0.5); g.beginPath(); g.rect(24, F - 44, 352, 46); fill('#3a3440'); ink(EARTH, 0.95, 1.2); for (let q = 1; q < 6; q++) seg(25, F - 44 + q * 7.6, 375, F - 44 + q * 7.6, EARTH, 0.35, 0.8); for (let n = 0; n < 5; n++) seg(180 - n * 3, F - 38 + n * 9, 220 + n * 3, F - 38 + n * 9, GOLD, 0.7, 1.4); { const T = F - 44; for (const x of [40, 146, 254, 360]) { g.beginPath(); g.rect(x - 4, T - 84, 8, 84); fill('#4a4330'); ink(THATCH, 0.9, 1); } path([[6, T - 80], [66, T - 118], [334, T - 118], [394, T - 80]]); g.closePath(); fill('#3d3629'); ink(THATCH, 0.95, 1.4); for (let n = 0; n <= 50; n++) seg(lerp(68, 332, n / 50), T - 117, lerp(10, 390, n / 50), T - 79 - (n % 3), THATCH, 0.34, 0.7);
        glow(200, T - 26, lerp(80, 200, k), 66, ORA, 0.5); ding(200, T, 36); flame(200, T + 3, 0.85, now); king(200, T - 56, 10, now);
        [[70, 9.5], [112, 8.5], [288, 8.5], [330, 9.5]].forEach(([x, r], n) => { const q = ramp(k, n * 0.12, n * 0.12 + 0.6), e = x < 200 ? -1 : 1, px = lerp(200 + e * (70 + n % 2 * 34 + (n > 1 ? (n - 2) * 34 : (1 - n) * 34)), x, q), py = lerp(F + 26, T - 16, q) - Math.sin(Math.PI * q) * 12; mat(x, T - 1, 15, ORA, 0.8); person(px, py, r, ORA, lerp(0.55, 1, q)); const u = ramp(g2, n * 0.14, n * 0.14 + 0.5); dim(u, () => { pot(x + (n < 2 ? 21 : -21), T - 1, 22, 1); }); }); }
    },
    /** 大臣一个人对着满地散乱的竹简；来了四个帮手，一捆一捆理清楚 */
    minister({ s, now }) {
      const F = 212, k = ramp(s, 2, 6.8), come = ramp(s, 0.8, 2.6); land(F); village(F, now, 215, 0.4); home(200, F, 150, 116); glow(200, F - 30, lerp(60, 190, k), 80, GOLD, 0.3 + 0.2 * k); const u = ramp(s, 5.4, 7), X = (n) => 74 + n * 84;
      mat(200, F - 4, 30, TEAL); const jit = (1 - k) * Math.sin(now * 5) * 3; person(200 + jit, F - 24, 13, TEAL); if (k < 0.4) for (let n = 0; n < 3; n++) seg(180 - n * 5, F - 44 + n * 5, 174 - n * 5, F - 48 + n * 5, LAMP, 0.8 * (1 - k * 2.5), 1.3);
      MESS.forEach((m, i) => { const q = ramp(k, (i % 7) * 0.05 + m.to * 0.06, 0.5 + (i % 7) * 0.05 + m.to * 0.06), x = lerp(m.x, X(m.to) - 14 + m.k * 4.8, q), y = lerp(m.y, 268, q) - Math.sin(Math.PI * q) * 24; slip(x, y, 4.4, 30, q, m.r * (1 - q)); }); for (let n = 0; n < 4; n++) { if (u > 0.02) for (const q of [-7, 7]) seg(X(n) - 18, 268 + q, X(n) + 18, 268 + q, PALE, 0.9 * u, 1.1); const x = lerp(n < 2 ? -40 : 440, X(n), come); one(x, F + 14 + Math.sin(now * 2 + n) * 1.2, 7, 0.3 + 0.6 * k, cl(come * 5)); }
    },
    /** 一筐筐谷子送到士人家里；每家回来的，是两倍的金光 */
    officers({ s, now }) {
      const F = 200, H = [[52, 1.15], [128, 1.05], [284, 1.05], [352, 1.15]], back = (n) => ramp(s, 3.8 + n * 0.3, 6.4 + n * 0.3), all = ramp(s, 5, 7.6); land(F); village(F, now, 235, 0.5); hall(206, F + 2, 0.9); glow(206, F - 24, 60 + 130 * all, 40 + 80 * all, GOLD, 0.25 + 0.5 * all); king(206, F - 28, 7 + 2.5 * all, now); path([[190, F + 2], [222, F + 2], [252, 300], [160, 300]]); g.closePath(); fill(`rgba(${GOLD},0.14)`);
      const Y = [250, 226, 226, 250]; H.forEach(([x, q], n) => { hut(x, Y[n], q, 0.4 + 0.5 * ramp(s, 2.6, 3.8)); const e = x < 200 ? 1 : -1, go = ramp(s, 0.3 + n * 0.25, 2.8 + n * 0.25), dx = x + e * 40, dy = Y[n] + 8; one(x + e * 22, dy + 2, 7, 0.25 + 0.75 * ramp(s, 2.8, 4)); grain(lerp(206, dx + 4, go), lerp(F + 12, dy + 8, go) - Math.sin(Math.PI * go) * 8, 11, cl(go * 6)); const b = back(n); for (const m of [0, 1]) { const t = cl(b - m * 0.12), P = [lerp(x + e * 22, 206 + e * (m ? 58 : 34), t), lerp(dy - 8, F + 22 + m * 9, t) - Math.sin(Math.PI * t) * 36]; if (b > 0.02) { light(P[0], P[1], 4.6, GOLD, 1); for (let d = 1; d < 5; d++) { const tt = Math.max(0, t - d * 0.04); if (t < 1) { ell(lerp(x + e * 22, 206 + e * (m ? 58 : 34), tt), lerp(dy - 8, F + 22 + m * 9, tt) - Math.sin(Math.PI * tt) * 36, 2.2 - d * 0.3, 2.2 - d * 0.3); fill(`rgba(${GOLD},${0.6 - d * 0.1})`); } } } } });
    },
    /** 秋天先让百姓收自己的谷子，十筐只收走一筐；下雪了没有农活，才一起去夯墙 */
    people({ s, now }) {
      const F = 204, cut = ramp(s, 0.2, 2.6), tax = ramp(s, 2.8, 4.2), win = ramp(s, 4.4, 5.8), work = ramp(s, 5.6, 8.2); land(F); snowland(F, 0.8 * win); hut(40, F + 2, 1.25, 0.9); hut(118, F + 2, 1.1, 0.9); village(F, now, 235, 0.7); if (win > 0.02) dim(win, () => { for (const [x, q] of [[40, 1.25], [118, 1.1]]) { path([[x - 34 * q, F - 20 * q], [x - 18 * q, F - 44 * q], [x + 18 * q, F - 44 * q], [x + 34 * q, F - 20 * q], [x + 12 * q, F - 24 * q], [x - 10 * q, F - 21 * q]]); g.closePath(); fill('#e6edfb'); } });
      const X = lerp(170, 390, cut); for (let n = 0; n < 16; n++) { const x = 172 + n * 14; if (x > X) dim(1 - win, () => millet(x, F + 12, 1.35, now)); else seg(x, F + 12, x, F + 6, RIPE, 0.8 * (1 - win), 1.4); } if (win < 0.98) { one(X - 8, F + 10, 7.5, 0.6, 1 - win); one(X - 30, F + 14, 7, 0.6, 1 - win); }
      for (let n = 0; n < 10; n++) { const u = ramp(cut, n * 0.08, n * 0.08 + 0.15), last = n === 9, x = last ? lerp(30 + 9 * 24, 350, tax) : 30 + n * 24, y = 256 + (n % 2) * 11 - (last ? 6 * Math.sin(Math.PI * tax) : 0); grain(x, y, 11, u); } if (tax > 0) { const u = ramp(tax, 0, 0.4); king(366, 236, 8, now, u); }
      if (win > 0.02) { rammed(196, F + 4, 168, 8 + 46 * work); for (let n = 0; n < 4; n++) { const px = 220 + n * 40, y = F - 4 - 46 * work, b = work < 0.99 ? Math.abs(Math.sin(now * 2.6 + n * 0.8)) : 0; dim(win, () => at(px + 12, y - b * 11, 0, () => { seg(0, -28, 0, -6, WOOD, 0.95, 1.8); g.beginPath(); g.rect(-4.5, -7, 9, 7); fill('#2b3a62'); ink(PALE, 0.95, 0.9); })); one(px, y - 11, 7, 0.8, win); } } snowfall(win, now);
    },
    /** 长棚底下三种工匠：做陶的、做轮子的、铸铜的。活做得越多，面前的粮越多 */
    crafts({ s, now }) {
      const F = 214, k = ramp(s, 0.6, 6.6), X = [84, 200, 316]; land(F); village(F, now, 235, 0.5); g.beginPath(); g.rect(20, F - 96, 360, 96); fill('#151d37'); for (const x of [24, 142, 258, 376]) { g.beginPath(); g.rect(x - 4, F - 92, 8, 92); fill('#4a4330'); ink(THATCH, 0.9, 1); } path([[-4, F - 90], [52, F - 126], [348, F - 126], [404, F - 90]]); g.closePath(); fill('#3d3629'); ink(THATCH, 0.95, 1.4); for (let n = 0; n <= 52; n++) seg(lerp(54, 346, n / 52), F - 125, lerp(0, 400, n / 52), F - 89 - (n % 3), THATCH, 0.34, 0.7); glow(200, F - 40, 210, 70, ORA, 0.3);
      // 陶
      ell(X[0] - 24, F - 14, 17, 5); fill('#3a3524'); ink(WOOD, 0.95, 1.2); seg(X[0] - 24, F - 10, X[0] - 24, F, WOOD, 0.9, 3); pot(X[0] - 24, F - 15, 16 + 5 * Math.abs(Math.sin(now * 0.8))); { const N = 1 + 5 * k; for (let n = 0; n < 6; n++) pot(X[0] + 6 + (n % 3) * 15, F - 1 - Math.floor(n / 3) * 23, 21, 0, cl(N - n)); seg(X[0] - 3, F - 23, X[0] + 46, F - 23, WOOD, 0.8, 1.6); }
      // 车轮
      { const wheel = (x, y, r, a, rot = 0) => dim(a, () => { ring(x, y, r, WOOD, 1, 3); for (let n = 0; n < 14; n++) { const t = n / 14 * TAU + rot; seg(x + Math.cos(t) * 4, y + Math.sin(t) * 4, x + Math.cos(t) * r, y + Math.sin(t) * r, WOOD, 0.85, 1.1); } ell(x, y, 4.4, 4.4); fill('#4a3b2c'); ink(WOOD, 1, 1.2); }); const N = 1 + 2 * k; wheel(X[1] + 2, F - 24, 22, 1); wheel(X[1] + 42, F - 16, 14, cl(N - 1), 0.2); dim(cl(N - 2), () => { ell(X[1] + 22, F + 15, 24, 7); fill('#241d18'); ink(WOOD, 1, 2.6); for (let n = 0; n < 10; n++) { const t = n / 10 * TAU; seg(X[1] + 22, F + 15, X[1] + 22 + Math.cos(t) * 23, F + 15 + Math.sin(t) * 6.4, WOOD, 0.8, 1); } ell(X[1] + 22, F + 14, 5, 2.4); fill('#4a3b2c'); ink(WOOD, 1, 1); }); }
      // 铜
      flame(X[2] - 30, F - 1, 1.1, now); { const N = 1 + 2 * k; ding(X[2] + 0, F - 1, 30, cl(N)); ding(X[2] + 36, F - 1, 34, cl(N - 1)); ding(X[2] + 18, F - 36, 24, cl(N - 2)); seg(X[2] - 2, F - 36, X[2] + 40, F - 36, WOOD, 0.8 * cl(N - 2), 1.6); }
      X.forEach((x, n) => { const w = [[-44, -30], [-36, -34], [-46, -30]][n]; one(x + w[0] + 2, F + w[1] + 14, 7, 0.4 + 0.5 * k); const N = 1 + 3 * k; for (let m = 0; m < 4; m++) grain(x - 32 + m * 21, F + 40, 9.5, cl(N - m)); });
      king(lerp(46, 372, cl(s / 7.6)), F + 16, 6.5, now);
    },
    /** 夜路上：走的人有人举着火把送一程，来的人有人端着碗出来接；四面八方的人往这堆火来 */
    guests({ s, now }) {
      const F = 176, k = ramp(s, 0.4, 7.4); sky(1); hills(F, L, R, 1); ground(F); village(F, now, 235, 0.6); hut(116, F + 4, 1.1, 1); hut(282, F + 4, 1.1, 1); for (const P of [bez(200, 232, 90, 226, -20, 262), bez(200, 232, 310, 226, 420, 262), bez(200, 232, 194, 200, 200, F, 20), bez(200, 232, 150, 262, 110, 306), bez(200, 232, 256, 262, 300, 306)]) { path(P); ink(EARTH, 0.35, 11); path(P); ink(GOLD, 0.5, 1.2); }
      glow(200, 214, 90 + 90 * k, 50 + 40 * k, ORA, 0.6); ding(200, 236, 40); flame(200, 240, 1.2, now);
      { const x = lerp(166, 26, k), y = lerp(232, 250, k); person(x, y - 8, 8, TEAL); basket(x - 13, y + 5, 7); for (let n = -1; n <= 1; n++) { ell(x - 13 + n * 3.6, y - 4, 3, 2.4); fill(`rgb(${RIPE})`); } const h = Math.max(56, x + 24); one(h, y - 6, 7.5, 0.9); seg(h - 8, y + 2, h - 10, y - 20, WOOD, 0.95, 2); flame(h - 10, y - 19, 0.7, now); }
      [[430, 262, 246, 226, 0], [448, 268, 268, 238, 0.14], [200, F + 2, 214, 196, 0.1], [186, F + 1, 188, 194, 0.24], [310, 312, 236, 262, 0.2], [96, 312, 164, 262, 0.28], [470, 270, 290, 224, 0.3]].forEach(([a, b, c, d, t], n) => { const q = ramp(k, t, t + 0.7), x = lerp(a, c, q), y = lerp(b, d, q); person(x, y - 7, lerp(6, 7.6, q), n % 3 === 1 ? '196,170,240' : TEAL, cl(q * 8)); });
      { const x = lerp(214, 300, ramp(s, 0.4, 2.2)) - 70 * ramp(s, 4, 7); one(x, 246, 7.5, 0.9); bowl(x + 13, 252, 7, 0.7, 1, now); }
    },
    /** 一座毁了的小国，城塌了、祖庙暗了；扶它重新立起来。旁边一城着了火、屋子歪了，火扑灭，屋子撑住 */
    lords({ s, now }) {
      const F = 206, k = ramp(s, 0.5, 4), out = ramp(s, 3.4, 6), prop = ramp(s, 5, 7.2), X = 122; land(F); village(F, now, 260, 0.5); glow(X, F - 40, 130 * k, 80 * k, GOLD, 0.5); hall(X, F - 2, 0.92, 0.25 + 0.75 * k); if (k < 0.98) for (let n = 0; n < 5; n++) { const a = 1 - k; at(X - 40 + n * 20, F - 58 + (n % 2) * 16, (n - 2) * 0.5, () => seg(-14, 0, 14, 0, WOOD, a, 3)); } flame(X, F - 19, 0.9 * k, now); king(X, F - 40, 8, now, ramp(k, 0.6, 1));
      for (let n = 0; n < 9; n++) { const x = 8 + n * 25.4, h0 = [22, 9, 14, 4, 0, 6, 12, 7, 18][n], h = lerp(h0, 40, ramp(k, n * 0.05, 0.6 + n * 0.05)); if (n === 4 ? false : true) rammed(x, F + 18, 25.4, h); } if (k < 0.98) for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 3]; dim(1 - k, () => { path([[14 + a * 220, F + 24 + b * 14], [20 + a * 220, F + 18 + b * 14], [27 + a * 220, F + 24 + b * 14]]); g.closePath(); fill('#4a3c30'); ink(EARTH, 0.8, 0.9); }); }
      at(304, F + 4, 0.3 * (1 - prop), () => hut(0, 0, 1.4, prop)); if (prop > 0) for (const [a, b] of [[350, 336], [362, 342]]) seg(lerp(400, a, prop), F + 14, lerp(400, b, prop), F - 26, WOOD, prop, 3.4); glow(306, F - 40, 100, 80, ORA, 0.8 * (1 - out)); for (const [x, y, z, d] of [[278, F - 34, 1.6, 0], [306, F - 50, 2, 0.15], [334, F - 32, 1.5, 0.3]]) { const u = 1 - ramp(out, d, d + 0.6); if (u > 0.03) flame(x, y, z * u, now + x); } for (let n = 0; n < 6; n++) { const q = ramp(s, 2.6 + n * 0.2, 4.2 + n * 0.2); person(lerp(430 + n * 16, 256 + n * 25, q), F + 34 + (n % 2) * 10, 6.5, LAMP); if (out > 0 && out < 1) for (let m = 0; m < 3; m++) { const t = mod(now * 1.3 + m / 3 + n * 0.17, 1); ell(lerp(256 + n * 25, 306, t), lerp(F + 28, F - 34, t) - Math.sin(Math.PI * t) * 16, 1.8, 2.4); fill('rgba(120,184,250,0.9)'); } } for (const [x, t] of [[-120, 0.2], [-280, 0.5], [520, 0.2], [700, 0.5]]) king(x, F + 20, 8, now, ramp(k, t, t + 0.4));
    },
    /** 花开时，各国的君主沿着四条路来到天子堂前；回去时，来时一小筐，带走的是一大筐 */
    court({ s, now }) {
      const F = 178, come = ramp(s, 0.2, 3.6), back = ramp(s, 4.6, 8); sky(1); hills(F, L, R, 1); ground(F); village(F, now, 235, 0.6); for (const x of [40, 98, 304, 360]) { tree(x, F + 4, 1.5, now); for (let n = 0; n < 12; n++) { const [a, b] = RND[n + 60]; ell(x + (a - 0.5) * 44, F - 32 - b * 34, 2.4, 2.4); fill(`rgba(${ROSE},0.95)`); } } hall(200, F, 1.05); glow(200, F - 30, 130, 80, GOLD, 0.5); king(200, F - 28, 12, now);
      const W = [[60, 290, 150, 208], [140, 306, 184, 218], [262, 306, 218, 218], [342, 290, 252, 208]]; for (const [a, b, c, d] of W) { seg(a, b, c, d, EARTH, 0.4, 11); seg(a, b, c, d, GOLD, 0.35, 1.2); }
      W.forEach(([a, b, c, d], n) => { const q = come * (1 - back * 0.4), x = lerp(a, c, q), y = lerp(b, d, q), e = n < 2 ? -1 : 1, z = lerp(5, 13, ramp(s, 3.8, 4.8)); king(x, y - 8, 8, now, 1); grain(x + e * 20, y + 2, z, 1); });
    },
    /** 秋天：左边一家劈柴、补屋顶；右边一家什么也没备。雪一来，一家亮着，一家塌了 */
    ready({ s, now }) {
      const F = 218, k = ramp(s, 0.3, 3), win = ramp(s, 3.2, 4.8), fall = ramp(s, 5, 6.6), A = 104, B = 298; land(F); snowland(F, 0.85 * win); village(F, now, 260, 0.5); bare(202, F + 2, 1.5, win); if (win < 0.5) dim(1 - win * 2, () => { for (const [x, y, r] of [[180, -72, 13], [220, -70, 13], [202, -86, 15]]) { ell(x, F + y, r, r * 0.9); fill('#5a3a2a'); ink(ORA, 0.95, 1.1); } });
      hut(A, F + 2, 2, lerp(0.5, 1, win)); glow(A, F - 26, 110, 70, GOLD, 0.6 * win); for (let n = 0; n < 15; n++) { const r = n < 5 ? 0 : n < 9 ? 1 : n < 12 ? 2 : n < 14 ? 3 : 4, i = n - [0, 5, 9, 12, 14][r], u = cl(k * 15 - n); if (u > 0) { ell(20 + i * 9 + r * 4.5, F + 10 - r * 8, 4.6, 4.4); g.globalAlpha = u; fill('#6a4c30'); ink(WOOD, 1, 1); g.globalAlpha = 1; ell(20 + i * 9 + r * 4.5, F + 10 - r * 8, 1.8, 1.8); ink(WOOD, 0.7 * u, 0.7); } } grain(168, F + 22, 13, ramp(k, 0.5, 1)); one(lerp(46, 150, ramp(s, 0.2, 2.8)), F + 26, 8, 0.9, 1 - ramp(s, 3, 3.8));
      at(B, F + 2, 0, () => { g.scale(2, 2); g.beginPath(); g.rect(-29, -4, 58, 4); fill('#1d2848'); ink(PALE, 0.7, 0.7); g.beginPath(); g.rect(-24, -26, 48, 22); fill('#2c3352'); ink(PALE, 0.8, 0.8); g.beginPath(); g.rect(-6, -20, 10, 16); fill('#080d1c'); ink(PALE, 0.6, 0.7); const d = fall * 15; path([[-35, -21], [-17, -44], [-4, -43 + d * 0.8], [4, -28 + d * 0.4], [9, -43 + d], [17, -44 + d * 0.5], [35, -21 + d * 0.2], [8, -19], [2, -13 + d * 0.2]]); g.closePath(); fill('#463d2c'); ink(THATCH, 0.8, 0.9); for (let n = 0; n <= 14; n++) { const q = n / 14; if (n > 6 && n < 10) continue; seg(lerp(-16, 16, q), -43 + d * q * 0.6, lerp(-34, 34, q), -20, THATCH, 0.4, 0.5); } });
      { const u = ramp(s, 4.4, 6); light(lerp(330, 352, u), F + 22, 8, LAMP, lerp(0.95, 0.5, u)); if (u > 0.3) for (const e of [-1, 1]) seg(352 + e * 13, F + 18, 352 + e * 15, F + 25, LAMP, 0.7, 1.1); } if (win > 0.02) dim(win, () => { path([[A - 68, F - 42], [A - 35, F - 88], [A + 35, F - 88], [A + 68, F - 42], [A + 30, F - 50], [A - 20, F - 44]]); g.closePath(); fill('#e6edfb'); }); snowfall(win, now);
    },
    /** 一片沼泽：先看准一个个落脚的草墩，再一步步走过去；没看的那个，走到水边就没路了 */
    marsh({ s, now }) {
      const F = 150, plan = ramp(s, 0.3, 3), k = cl((s - 3) / 4.4), S = [[52, 262], [104, 244], [150, 256], [196, 232], [246, 240], [290, 216], [330, 196], [352, 176]]; sky(1); hills(F, L, R, 1); ground(F); path([[L, F + 24], [R, F + 24], [R, 700], [L, 700]]); g.closePath(); fill('#1b3352'); seg(L, F + 24, R, F + 24, LAMP, 0.8, 1.2); for (let n = 0; n < 50; n++) { const [a, b, c] = RND[n + 15], y = F + 30 + b * 100, x = L + a * (R - L); seg(x, y, x + 10 + c * 14, y, LAMP, 0.28, 0.9); } hut(362, F + 4, 1.1, 1); glow(362, F - 14, 70, 50, GOLD, 0.35); for (const x of [-70, -200, -330, 470, 600, 730]) { hut(x, F + 4, 1.1, 0.5); tree(x + 52, F + 4, 1.1, now); } tree(26, F + 3, 1, now);
      for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 80], x = L + n * 31 + a * 20, y = F + 34 + b * 100; if (S.some(([p, q]) => Math.hypot(p - x, (q - y) * 1.6) < 34)) continue; for (const e of [-3, 0, 3]) { const h = 14 + c * 14; g.beginPath(); g.moveTo(x + e, y); g.quadraticCurveTo(x + e, y - h * 0.6, x + e * 2 + Math.sin(now + x) * 1.4, y - h); ink(LEAF, 0.5, 1.1); } }
      S.forEach(([x, y], n) => { const on = ramp(plan, n / 9, n / 9 + 0.14), q = lerp(1.15, 0.7, n / 7); path([[x - 21 * q, y + 5 * q], [x - 14 * q, y - 5 * q], [x - 3 * q, y - 8 * q], [x + 11 * q, y - 6 * q], [x + 21 * q, y + 5 * q], [x + 6 * q, y + 8 * q], [x - 10 * q, y + 8 * q]]); g.closePath(); fill('#4a3c30'); ink(EARTH, 0.95, 1.1); for (const e of [-1.2, -0.6, 0.7, 1.25]) tuft(x + e * 12 * q, y - 1, 0.75 * q, now, 0.9); if (on > 0) { ell(x, y - 4 * q, 8 * q, 2.6 * q); fill(`rgba(${GOLD},${0.75 * on})`); } });
      if (plan > 0 && k < 1) for (let n = 0; n < 7; n++) for (let m = 1; m < 5; m++) { const t = (n + m / 5) / 8; if (t > plan) continue; ell(lerp(S[n][0], S[n + 1][0], m / 5), lerp(S[n][1], S[n + 1][1], m / 5) - 6, 1.2, 1.2); fill(`rgba(${GOLD},0.7)`); }
      const m = k * 7, i = Math.min(6, Math.floor(m)), q = ease3(m - i), x = lerp(S[i][0], S[i + 1][0], q), y = lerp(S[i][1], S[i + 1][1], q) - Math.sin(Math.PI * q) * 12; sage(x, y - 11, lerp(9, 6.4, k), now);
      { const t = ramp(s, 0.6, 3.4), bx = lerp(-10, 132, t), by = lerp(196, 200, t); path([[-420, 190], [138, 190], [142, 200], [134, 208], [-420, 210]]); g.closePath(); fill('#263a34'); ink(LEAF, 0.7, 1.1); light(bx - (s > 3.6 ? Math.sin(now * 1.6) * 7 + 7 : 0), by - 8, 6.6, LAMP, 0.85); }
    },
    /** 从上级的堂前往回走：朋友家、父母家，一直到自己的小屋。屋里那盏灯亮了，门才一扇扇亮回去 */
    back({ s, now, p, B }) {
      const F = 210, lit = B.p.lit ? s : -1, k = B.p.lit ? 1 : ramp(s, 0.3, 7), X = lerp(330, 40, k), on = (n) => (lit < 0 ? 0.05 : ramp(lit, 1.6 + (3 - n) * 1.2, 2.6 + (3 - n) * 1.2)); land(F); village(F, now, 262, 0.15 + 0.4 * p.lit); void p;
      HP.forEach(([x, w], n) => { const u = on(n); glow(x, F - 24, 60, 54, GOLD, 0.5 * u); if (w === 'hall') { hall(x - 22, F + 2, 0.72); if (u > 0.05) glow(x - 22, F - 26, 40, 20, GOLD, u); king(x - 22, F - 25, 6.4, now, 0.45 + 0.55 * u); } else { hut(x - 4, F + 2, [0, 1.05, 1.1, 1.05][n], u); if (w === 'friend') one(x + 30, F + 14, 6.6, u); if (w === 'kin') { person(x + 34, F + 14, 7, ORA, 0.55 + 0.45 * u); person(x + 48, F + 17, 6.4, ORA, 0.55 + 0.45 * u); } } });
      line(() => F + 40, B.p.lit ? L : X, R, B.p.lit ? 0.4 : 0.35, 1.6); if (lit >= 0) line(() => F + 40, 40, lerp(40, 380, ramp(lit, 1.4, 6.4)), 1, 3); foot(Array.from({ length: 26 }, (_, n) => [330 - n * 11, F + 33]).filter(([x]) => x > X + 10), PALE, 0.7);
      const h = lit < 0 ? 0 : ramp(lit, 0.3, 1.6); dou(66, F + 34, 15, 0); flame(66, F + 22, 0.8 * h, now); glow(66, F + 14, 60 * h, 50 * h, GOLD, 0.5); light(X, F + 28, 9, LAMP, 0.9 * (1 - h)); if (h > 0) sage(X, F + 28, 9, now, h);
    },
    /** 满天的星绕着北边那一点慢慢转，一直不停；底下的树从开花到落雪，又开花 */
    turning({ s, now }) {
      const F = 222, C = [200, 66], k = ramp(s, 0.2, 7.6), a0 = now * 0.09; g.fillStyle = '#0a1228'; g.fillRect(L, -400, R - L, 1100); { const q = g.createLinearGradient(0, -100, 0, 240); q.addColorStop(0, '#070c1c'); q.addColorStop(1, '#22365f'); g.fillStyle = q; g.fillRect(L, -400, R - L, 700); } for (let n = 0; n < 150; n++) { const [a, b, c, d] = RND[n], r = 14 + Math.pow(a, 1.25) * 520, t = b * TAU - a0, len = (0.03 + 0.42 * k) * (0.6 + 0.6 * c); g.beginPath(); g.arc(C[0], C[1], r, t, t + len); ink(d > 0.55 ? GOLD : LAMP, 0.35 + 0.4 * c, 0.9 + c * 0.9); const x = C[0] + Math.cos(t) * r, y = C[1] + Math.sin(t) * r; ell(x, y, 0.9 + c * 1.2, 0.9 + c * 1.2); fill(`rgba(${d > 0.55 ? '255,226,158' : LAMP},0.95)`); } light(C[0], C[1], 3.4, GOLD, 1); hills(F, L, R, 1); ground(F);
      const Q = k * 4, ss = (n) => cl(1 - Math.abs(Q - n) * 1.1); for (const [x, q] of [[92, 2.1], [308, 2.1], [-110, 1.9], [-300, 2], [510, 1.9], [700, 2]]) { bare(x, F + 4, q, ss(3)); at(x, F + 4, 0, () => { g.scale(q, q); for (const [c, f, a] of [['244,150,190', '#5a3350', ss(0) + ss(4)], [LEAF, '#1f4a48', ss(1)], [ORA, '#6a3c26', ss(2)]]) dim(a, () => { for (const [dx, dy, r] of [[-12, -41, 10], [12, -41, 10], [0, -52, 12]]) { ell(dx, dy, r, r * 0.9); fill(f); ink(c, 0.95, 0.9); for (let d = 0; d < 6; d++) { ell(dx + Math.cos(d * 2.4) * r * 0.55, dy + Math.sin(d * 2.4) * r * 0.5, 1.2, 1.2); fill(`rgba(${c},0.9)`); } } }); }); } hut(200, F + 6, 1.2, 0.9); snowland(F + 6, 0.5 * ss(3));
    },
    /** 圣人的船：不划桨，不掌舵，顺着弯弯的河，自自然然一直在正当中 */
    drift({ s, now }) {
      const H = 128, X = (u) => 200 + Math.sin(u * 6.4 + 0.5) * (12 + 78 * u) * 0.9, Y = (u) => H + 168 * u ** 1.25, W = (u) => 5 + 66 * u ** 1.1, U = lerp(0.1, 0.74, cl(s / 7.8) * 0.97 + 0.03 * ramp(s, 0, 7.8)); sky(1); hills(H, L, R, 1); ground(H); moon(320, 50, 1); const A = [], B2 = []; for (let u = 0; u <= 1.06; u += 0.03) { A.push([X(u) - W(u), Y(u)]); B2.push([X(u) + W(u), Y(u)]); } path([...A, ...B2.slice().reverse()]); g.closePath(); fill(WATER); path(A); ink(LAMP, 0.9, 1.3); path(B2); ink(LAMP, 0.9, 1.3);
      for (let n = 0; n < 54; n++) { const [a, b, c] = RND[n + 33], u = mod(a + now * 0.035, 1.04), x = X(u) + (b - 0.5) * 1.7 * W(u); seg(x, Y(u), x + 4 + 12 * u, Y(u), LAMP, 0.4 + 0.2 * c, 0.9); } for (const [u, e, r] of [[0.3, -0.72, 7], [0.42, 0.74, 9], [0.56, -0.74, 12], [0.68, 0.76, 14], [0.86, -0.72, 17]]) { stone(X(u) + e * W(u), Y(u) + 2, r); ell(X(u) + e * W(u), Y(u) + 3, r * 1.5, r * 0.4, 0, 0.1, Math.PI - 0.1); ink(LAMP, 0.7, 1); }
      const T = []; for (let u = 0.02; u < U; u += 0.02) T.push([X(u), Y(u)]); if (T.length > 1) { path(T); ink(GOLD, 0.85, 2.2); } for (const [u, e] of [[0.2, 1.9], [0.24, -2.1], [0.4, -1.7], [0.52, 1.6], [0.74, -1.55], [0.8, 1.5]]) tree(X(u) + e * W(u) + e * 8, Y(u), 0.5 + u, now); for (const x of [-110, -240, -370, 480, 610, 740]) { hut(x, 210, 1.2, 0.6); tree(x + 54, 212, 1.2, now); } const q = 0.42 + U * 1.15; boat(X(U), Y(U) + 2 + Math.sin(now * 1.5), q, Math.sin(now * 1.2) * 0.03); sage(X(U), Y(U) - 11 * q + Math.sin(now * 1.5), 9 * q, now);
    },
    /** 大风里飞过许多火星，他认准那一点金的，接到陶灯里，自己站到上风头挡着，火苗直直的，不灭 */
    hold({ s, now }) {
      const F = 218, X = 216, Y = F - 34, got = ramp(s, 0.8, 2.6), w = 0.5 + 0.5 * ramp(s, 2.6, 4.6), px = lerp(268, 166, ramp(s, 2.6, 4)); sky(0.9); hills(F, L, R, 0.9); ground(F); for (const [x, q] of [[52, 2], [352, 2.1], [-60, 1.8], [-190, 2], [-330, 1.9], [470, 1.9], [600, 2], [740, 1.8]]) bare(x, F + 4, q, 0, w * (1.1 + 0.14 * Math.sin(now * 3 + x)));
      const calm = (x, y) => x > px - 10 && x < 330 && Math.abs(y - Y) < 46; for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 50], x = L + mod(a * 1300 + now * (150 + c * 120), R - L), y = 20 + b * 230, l = 40 + c * 60; if (s > 3.4 && calm(x + l, y)) continue; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l * 0.5, y - 5, x + l, y + 2); ink(PALE, 0.5 * w, 1.1); } for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 90], x = L + mod(a * 1300 + now * (120 + c * 80), R - L), y = 50 + b * 130 + Math.sin(now * 2 + n) * 8; if (calm(x, y)) continue; light(x, y, 2.4, [RED, '120,160,240', KING][n % 3], 0.9); }
      const done = ramp(s, 3.4, 5.4); glow(X, Y, 60 + 90 * done, 50 + 60 * done, GOLD, 0.25 + 0.4 * done); pot(X, F + 10, 30); ell(X, Y + 12, 17, 4.6); fill('#5a463a'); ink(ORA, 1, 1.2); const gx = lerp(-10, X, got), gy = lerp(70, Y + 9, got) - Math.sin(Math.PI * got) * 26; if (got < 1) light(gx, gy, 4, GOLD, 1); else flame(X, Y + 11, lerp(0.7, 1.9, ramp(s, 2.6, 5)), now * (s > 3.6 ? 0.45 : 1.3)); light(px, F - 16, 13, LAMP, 0.9 * (1 - done)); if (done > 0) sage(px, F - 16, 13, now, done);
    },
    /** 到田里学种谷，到窑边学做罐，到河上学打鱼，每学会一样，心里就多一点 */
    learn({ s, now }) {
      const F = 200, k = s / 7.6, st = [ramp(k, 0.14, 0.3), ramp(k, 0.44, 0.6), ramp(k, 0.76, 0.94)], X = s < 0.6 ? lerp(0, 76, ramp(k, 0, 0.08)) : lerp(lerp(76, 200, ramp(k, 0.3, 0.42)), 300, ramp(k, 0.6, 0.74)); land(F); village(F, now, 250, 0.5); { path([[272, F + 2], [R, F + 2], [R, 700], [262, 700], [280, 262]]); g.closePath(); fill(WATER); ink(LAMP, 0.8, 1.2); for (let n = 0; n < 24; n++) { const [a, b] = RND[n + 8]; seg(290 + a * 500, F + 10 + b * 90, 306 + a * 500, F + 10 + b * 90, LAMP, 0.4, 0.9); } }
      for (let n = 0; n < 7; n++) for (let m = 0; m < 2; m++) millet(24 + n * 14 + m * 6, F + 6 + m * 12, lerp(0.4, 1.35, ramp(st[0], n * 0.08, 0.4 + n * 0.08)), now); one(34, F + 34, 7, 0.9);
      // 土窑
      { g.beginPath(); g.moveTo(152, F + 2); g.quadraticCurveTo(154, F - 52, 184, F - 56); g.quadraticCurveTo(216, F - 52, 218, F + 2); g.closePath(); fill('#4a3c30'); ink(EARTH, 0.95, 1.4); for (let q = 0; q < 5; q++) seg(158 + q * 3, F - 8 - q * 9, 212 - q * 3, F - 8 - q * 9, EARTH, 0.3, 0.8); path([[174, F + 2], [175, F - 16], [184, F - 21], [194, F - 16], [195, F + 2]]); g.closePath(); fill('#160d0c'); ink(ORA, 0.8, 1); flame(184, F + 2, 0.75, now); } for (let n = 0; n < 4; n++) pot(224 + n * 14, F + 5 + (n % 2) * 6, 19, 0, ramp(st[1], n * 0.2, 0.3 + n * 0.2)); one(150, F + 30, 7, 0.9);
      boat(344, F + 36, 0.95); one(330, F + 25, 7, 0.9); { const u = st[2]; seg(352, F + 30, 388, F + 6, WOOD, 0.9, 1.6); seg(388, F + 6, 388, F + 56, PALE, 0.7, 0.8); for (let n = 0; n < 3; n++) { const q = ramp(u, n * 0.22, 0.4 + n * 0.22); at(lerp(388, 348 + n * 9, q), lerp(F + 52, F + 27, q) - Math.sin(Math.PI * q) * 12, -0.3, () => { g.beginPath(); g.moveTo(8, 0); g.quadraticCurveTo(0, -5, -6, 0); g.lineTo(-11, -4); g.lineTo(-11, 4); g.lineTo(-6, 0); g.quadraticCurveTo(0, 5, 8, 0); fill(`rgba(120,164,214,${cl(q * 5)})`); ink(LAMP, 0.95 * cl(q * 5), 0.8); }); } }
      const Y = F + 40; pupil(X - 12, Y, 11.5, now, 0.5 + 2.1 * (st[0] + st[1] + st[2])); [[60, F - 6], [226, F - 16], [352, F + 18]].forEach(([a, b], n) => { const t = st[n]; if (t > 0 && t < 1) light(lerp(a, X - 12, t), lerp(b, Y, t) - Math.sin(Math.PI * t) * 26, 3.6, GOLD, 1); }); line(() => F + 56, L, X - 12, 0.8, 2);
    },
    /** 两个人对坐，中间一根打了死结的绳子：问一次，松一点，一直问到解开 */
    ask({ s, now }) {
      const F = 222, k = [ramp(s, 1.2, 2.2), ramp(s, 3.2, 4.2), ramp(s, 5.4, 7)], u = (k[0] * 0.3 + k[1] * 0.32 + k[2] * 0.38); land(F); village(F, now, 215, 0.5); tree(322, F + 2, 2.9, now); hut(48, F + 2, 1.3, 0.7); mat(112, F + 14, 28); mat(290, F + 14, 28); glow(200, F - 14, 150 * u, 60 * u, GOLD, 0.5); const Y = F - 4;
      { const r = 25 * (1 - u), P = []; for (let n = 0; n <= 90; n++) { const t = n / 90, x = lerp(134, 268, t), m = Math.exp(-(((t - 0.5) / 0.2) ** 2)), q = (t - 0.5) * 26; P.push([x + Math.sin(q) * r * m * 1.15, Y + 8 + Math.sin(Math.PI * t) * 10 * (1 - u) + Math.sin(q * 1.62 + 0.8) * r * m]); } path(P); ink('20,16,20', 0.9, 6.4); path(P); ink(u > 0.98 ? GOLD : '226,190,140', 0.95, 4); path(P); ink('120,84,56', 0.7, 0.9); }
      const turn = s < 1.2 ? 0 : s < 2.6 ? 1 : s < 3.2 ? 0 : s < 4.6 ? 1 : s < 5.4 ? 0 : s < 7 ? 1 : 2; if (turn === 0) talk(112, Y, 1, 1, now, LAMP); if (turn === 1) talk(290, Y, -1, 1, now, GOLD); pupil(112, Y, 12, now, 7 * u); sage(290, Y, 11, now);
    },
    /** 一盆浑水，他守在旁边不搅也不走：月亮从东走到西，水一点点清了，月亮整个照在里面 */
    think({ s, now }) {
      const F = 222, k = ramp(s, 0.4, 7), mx = lerp(66, 334, k), clear = ramp(s, 2.4, 7); land(F); village(F, now, 215, 0.35); tree(22, F + 2, 1.4, now); moon(mx, 74 - Math.sin(Math.PI * k) * 40, 1); mat(74, F + 16, 26); pupil(74, F - 2, 11, now, 1 + 6 * clear); const X = 232, Y = F - 36; for (const e of [-1, 1]) { path([[X + e * 97, Y + 6], [X + e * 110, Y + 5], [X + e * 110, Y + 22], [X + e * 94, Y + 22]]); ink(GOLD, 0.95, 3); } g.beginPath(); g.moveTo(X - 98, Y); g.bezierCurveTo(X - 94, Y + 44, X - 60, Y + 56, X - 40, Y + 58); g.lineTo(X + 40, Y + 58); g.bezierCurveTo(X + 60, Y + 56, X + 94, Y + 44, X + 98, Y); g.closePath(); fill('#2d4a4a'); ink(GOLD, 0.95, 1.6); for (let n = 0; n < 17; n++) { const x = X - 80 + n * 10, q = Y + 34 + 8 * (1 - ((x - X) / 92) ** 2); g.beginPath(); g.arc(x, q, 5, 0, Math.PI); ink(GOLD, 0.5, 0.8); }
      ell(X, Y, 98, 27); fill('#36595a'); ink(GOLD, 1, 1.6); ell(X, Y + 1, 90, 22.5); const c = (a, b) => Math.round(lerp(a, b, clear)); fill(`rgb(${c(104, 24)},${c(80, 52)},${c(56, 104)})`); ink(LAMP, 0.7, 0.9); g.save(); ell(X, Y + 1, 90, 22.5); g.clip(); if (clear < 0.98) for (let n = 0; n < 46; n++) { const [a, b, d] = RND[n + 30], t = a * TAU + now * 0.25 * (0.5 + b) * (1 - clear), r = 18 + b * 74; ell(X + Math.cos(t) * r, Y + Math.sin(t) * r * 0.24 + clear * 16, 5 + d * 8, 2 + d * 2); fill(`rgba(${d > 0.5 ? '150,112,74' : '70,52,40'},${0.6 * (1 - clear)})`); } glow(X, Y, 80, 26, GOLD, 0.55 * clear); dim(clear, () => { const mX = X + 40; ell(mX, Y - 4, 17, 6.4); fill('#f0dfb0'); ink(GOLD, 0.9, 1.1); for (const [x, y, q] of [[5, -1, 3.4], [-6, 1, 3]]) { ell(mX + x, Y - 4 + y, q, q * 0.4); fill('rgba(150,128,84,0.4)'); } for (let n = 0; n < 4; n++) { const w = 13 - n * 2 + Math.sin(now * 1.6 + n) * 2; seg(mX - w, Y + 5 + n * 3.6, mX + w, Y + 5 + n * 3.6, GOLD, 0.7 - n * 0.12, 1.2); } for (let n = 0; n < 12; n++) { const [a, b] = RND[n + 77]; ell(X - 74 + a * 96, Y - 12 + b * 25, 1.2, 0.9); fill(`rgba(${LAMP},0.9)`); } }); g.restore();
    },
    /** 谷粒和小石子混在一起，他一粒一粒挑：好的归左边一筐，石子归右边一堆，中间空了才停手 */
    sort({ s, now }) {
      const F = 200, k = ramp(s, 0.4, 6.8); land(F); village(F, now, 215, 0.5); tree(30, F + 2, 1.3, now); tree(372, F + 2, 1.3, now); path([[112, F + 2], [288, F + 2], [322, F + 62], [78, F + 62]]); g.closePath(); fill('#3a3524'); ink(GOLD, 0.9, 1.3); for (let n = 1; n < 12; n++) seg(lerp(112, 288, n / 12), F + 3, lerp(78, 322, n / 12), F + 61, GOLD, 0.16, 0.7); for (let n = 1; n < 5; n++) seg(112 - n * 6.8, F + 2 + n * 12, 288 + n * 6.8, F + 2 + n * 12, GOLD, 0.16, 0.7);
      let gn = 0, bn = 0; const D = GRAINS.map((o) => { const u = ramp(k, o.t * 0.78, o.t * 0.78 + 0.2); let tx, ty; if (o.good) { const i = gn++; tx = 58 + ((i % 8) - 3.5) * 5.6; ty = F + 22 - Math.floor(i / 8) * 3.6 - 3 * Math.cos(((i % 8) - 3.5) * 0.4); } else { const i = bn++, row = i < 9 ? 0 : i < 16 ? 1 : i < 22 ? 2 : 3, c = i - [0, 9, 16, 22][row]; tx = 344 + (c - [4, 3, 2.5, 2.5][row]) * 7.6 + (o.q - 0.5) * 3; ty = F + 54 - row * 6; } return { ...o, u, x1: lerp(o.x, tx, u), y1: lerp(o.y, ty, u) - Math.sin(Math.PI * u) * 40 }; });
      const put = (o) => { if (o.good) { ell(o.x1, o.y1, 3.9, 2.8, o.q * 3); fill(`rgb(${RIPE})`); ink('150,104,40', 0.9, 0.7); } else { const r = 3.6 + o.q * 1.6; path([[o.x1 - r, o.y1 + 2], [o.x1 - r * 0.6, o.y1 - 2.4], [o.x1 + r * 0.3, o.y1 - 3.2], [o.x1 + r, o.y1 + 0.6], [o.x1 + r * 0.7, o.y1 + 2.4]]); g.closePath(); fill('#6f7690'); ink(PALE, 0.95, 0.7); } };
      D.filter((o) => o.good && o.u >= 1).forEach(put); basket(58, F + 52, 27); D.filter((o) => !(o.good && o.u >= 1)).forEach(put); glow(58, F + 26, 60 * k, 40 * k, GOLD, 0.5); pupil(200, F - 26, 12, now, 1 + 6 * k); at(58, F - 6, 0, () => { }); millet(104, F + 48, 1, now, -1.1);
    },
    /** 雪地上，一步一个脚印，踩得又深又实，从眼前一直走到远处亮灯的屋 */
    tread({ s, now }) {
      const H = 134, k = cl(s / 7.6), N = 17, X = (u) => 150 + 92 * u + Math.sin(u * 5) * 26 * (1 - u * 0.6), Y = (u) => lerp(284, H + 14, u ** 0.72), Z = (u) => lerp(1.5, 0.3, u ** 0.72); sky(1); hills(H, L, R, 1); g.fillStyle = '#b7c5e6'; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, LAMP, 1, 1.3); for (let n = 0; n < 7; n++) { const y = H + 8 + n * n * 3.4; path(Array.from({ length: 64 }, (_, m) => [L + m * 20, y + Math.sin(m * 0.7 + n * 2) * (1 + n * 0.5)])); ink('110,130,184', 0.45, 1); } hut(X(1) + 26, H + 12, 0.95, 1); glow(X(1) + 26, H - 6, 70, 44, GOLD, 0.6); for (const [x, q] of [[40, 1.1], [92, 0.8], [330, 1], [378, 1.3], [-60, 1.3], [-180, 1.1], [-320, 1.4], [480, 1.2], [600, 1.4], [740, 1.1]]) bare(x, H + 10 + q * 8, q, 1);
      const m = k * N, i = Math.min(N - 1, Math.floor(m)); for (let n = 0; n <= i; n++) { const u = n / N, e = n % 2 ? 1 : -1, z = Z(u); at(X(u) + e * 9 * z, Y(u), 0.24 * e * 0.3, () => { g.scale(z, z); ell(0, 0, 6, 10); fill('#56689a'); ink('232,240,255', 0.95, 1.2); ell(0, 1.4, 4, 7.4); fill('#3c4d7c'); }); } const q = m - i, u = (i + ramp(q, 0, 0.6)) / N, z = Z(u), y = Y(u) - Math.sin(Math.PI * cl(q / 0.6)) * 10 * z; ell(X(u), Y(u) + 2, 15 * z, 5 * z); fill('rgba(60,76,120,0.5)'); glow(X(u), y - 16 * z, 70 * z, 60 * z, ORA, 0.55); light(X(u), y - 16 * z, 12 * z, GOLD, 1); ring(X(u), y - 16 * z, 18 * z, '214,150,50', 0.9, 1.4); snowfall(0.6, now);
    },
    /** 一道陡土坡：别人一口气就上去了；他滑下来，再上，再滑，坡上全是他的印子，终于也到了顶 */
    hundred({ s, now }) {
      const f = (x) => 258 - 134 * ramp(x, 60, 300), T = [[0.9, 0.3], [2, 0.44], [3.1, 0.55], [4.3, 0.7], [5.5, 0.82]], go = (q) => lerp(48, 330, q); land(212); village(212, now, 235, 0.4); const pts = []; for (let x = 8; x <= 420; x += 6) pts.push([x, f(x)]); path([[8, 262], ...pts, [470, 146], [520, 212], [560, 262], [560, 700], [8, 700]]); g.closePath(); fill('#4a3828'); path(pts); ink(EARTH, 1, 1.8); path([[420, f(420)], [470, 146], [520, 212], [560, 262]]); ink(EARTH, 1, 1.6); for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, y + n * n * 4.6 + 4])); ink(EARTH, 0.3, 0.9); } tree(362, f(362) + 2, 1.4, now); { const x = go(ramp(s, 0.1, 1.5)) + 14 * ramp(s, 0.1, 1.5); person(x + 6, f(x + 6) - 11, 8, LAMP); }
      let q = 0, base = 0.02; if (s < 0.9) q = base; else for (let n = 0; n < 5; n++) { const [t0, top] = T[n], d = (n < 4 ? T[n + 1][0] : 6.7) - t0, u = (s - t0) / d; if (u >= 0 && u < 1) q = u < 0.6 ? lerp(base, top, u / 0.6) : lerp(top, base, ramp(u, 0.6, 1)); } if (s >= 6.7) q = lerp(base, 0.9, ramp(s, 6.7, 8.7));
      T.forEach(([t0, top], n) => { const d = (n < 4 ? T[n + 1][0] : 6.7) - t0, u = cl((s - t0) / d); if (u < 0.6) return; const a = go(top), b = lerp(a, go(base) + 14, ramp(u, 0.6, 1)), P = []; for (let x = b; x <= a; x += 5) P.push([x, f(x) + 7 + n * 6.4 + Math.sin(x * 0.4 + n) * 1.2]); if (P.length > 1) { path(P); ink('24,16,14', 0.9, 4.4); path(P.map(([x, y]) => [x, y + 2.4])); ink('214,170,130', 0.6, 0.9); } }); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 140], x = go(0.04 + a * 0.76), v = cl(s * 9 - n); if (v > 0 && x < go(cl(s / 7))) { ell(x, f(x) + 5 + b * 34, 2.6, 1.7); fill(`rgba(${GOLD},${0.75 * v})`); } }
      const x = go(q), top = ramp(s, 7.8, 8.8); glow(x, f(x) - 11, 60 + 60 * top, 50 + 40 * top, GOLD, 0.3 + 0.4 * top); pupil(x, f(x) - 12, 10.5, now, 1 + 5 * cl(s / 8.4));
    },
    /** 一根细弱的小竹和一点昏暗的光：风里弯下去又起来，长高长粗，风再来也站得住 */
    strong({ s, now }) {
      const F = 226, k = ramp(s, 0.6, 7.2), gust = 0.5 + 0.5 * Math.sin(now * 1.7); land(F); village(F, now, 235, 0.4); hut(44, F + 2, 1.15, 0.6); for (let n = 0; n < 20; n++) { const [a, b, c] = RND[n + 60], x = L + mod(a * 1300 + now * (100 + c * 90), R - L), y = 40 + b * 170; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 24, y - 5, x + 54, y + 2); ink(PALE, 0.32, 1); }
      const B2 = lerp(1.25 + 0.2 * gust, 0.05 + 0.025 * gust, k); bamboo(246, F + 6, lerp(44, 236, k), B2, now, lerp(3, 10, k)); for (const [x, d, q] of [[286, 0.25, 0.8], [318, 0.4, 0.62], [214, 0.45, 0.5], [-70, 0.3, 0.8], [-200, 0.4, 0.7], [-330, 0.3, 0.85], [470, 0.3, 0.8], [600, 0.4, 0.75], [730, 0.3, 0.8]]) { const u = ramp(k, d, 1); bamboo(x, F + 4, u * 210 * q, 0.06 + 0.03 * gust, now + x, 7 * q); }
      const X = 142, Y = lerp(F + 6, F - 26, k), r = lerp(7, 17, k); if (k < 0.98) light(X, Y, r, '130,140,170', 0.8 * (1 - k)); dim(cl(k * 1.6), () => { glow(X, Y, 150 * k + 10, 120 * k + 10, GOLD, 0.6); sage(X, Y, r, now); }); line(() => F + 28, L, R, lerp(0.15, 0.9, k), 2.4);
    },
  };
};
const ease3 = (x) => { const k = cl(x); return k * k * (3 - 2 * k); };
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
