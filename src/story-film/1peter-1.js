// 《彼得前书》第 1 章的画面：写给散居各地的人；存在天上的产业、火里试的金子、先知查考、束上腰、用羔羊的血赎出来、草枯了话还在。
// 全书（1–5 章）与《彼得后书》的光色：彼得 橙 '236,158,96'（和四福音里一样，偏浅偏土；保罗是更艳的 '246,146,66'，两人同场时保罗旁边总有一卷信），
// 收信的众人 蓝白，信住在里面 = 蓝白光当中一点金；耶稣 金（一点光），上帝 = 没有轮廓的一大团金光；天使 暖白；古时的先知 浅青紫 '190,176,240'；
// 欲望、恶 = 暗红；魔鬼 = 散开的黑烟（第 5 章照经文画成狮子）。
// 1–5 章和彼后、犹大书共用的布景 peterKit(K) 也写在这里；底子是 1john-1.js 的 johnKit(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BLOOD, CLAY, EVIL, GREY, LEAF, RND, WARM, flock, johnKit } from './1john-1.js';
import { things } from './1john-2.js';
import { STONE, WOOD } from './legacy/luke-1.js';
import { kit as jamesKit } from './james-1.js';

export const PETER = '236,158,96', SEER = '190,176,240', SOIL = '#2b2638';
export { BLOOD, CLAY, EVIL, GREY, LEAF, RND, WARM, STONE, WOOD, flock };

export const peterKit = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K, J = johnKit(K), T = things(K), { box, core, fade, haze, house, lamp, one, quad, rock, shape } = J, M = jamesKit(K);
  /** 一群人。gold 里面的金有多亮 */
  const folk = (P, now, { c = LAMP, r = 5, a = 1, gold = 0 } = {}) => P.forEach(([x, y, k = 1], n) => { one(x, y, c, r * k, a, now + n * 1.7); if (gold > 0.01) core(x, y, r * k, gold); });
  /** 一点光走一段路：从 a 到 b，后面留脚印。k 走到几成 */
  const walk = (a, b, k, now, { c = LAMP, r = 5.5, gold = 0, bend = 0, feet = 0.75, al = 1 } = {}) => { const P = (t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + Math.sin(Math.PI * t) * bend], [x, y] = P(k); fade(feet * al, () => J.prints((t) => { const q = P(t); return [q[0], q[1] + r + 3]; }, k, c, 1, Math.min(0.3, 11 / (Math.hypot(b[0] - a[0], b[1] - a[1]) + 1)))); one(x, y, c, r, al, now + a[0]); core(x, y, r, gold * al); return [x, y]; };
  /** 死了的光：只剩一圈 */
  const gone = (x, y, r, a = 1) => { ell(x, y, r, r); fill(`rgba(8,12,26,${0.8 * a})`); ink(PALE, 0.8 * a, 1.1); };
  /** 低而长的黑帐棚（山羊毛织的），底边中间在 (x, y) */
  const tent = (x, y, k, lit = 0.6) => at(x, y, 0, () => { g.scale(k, k); haze(14, -8, 54, 30, 0.6 * lit); shape([[-66, 0], [-54.9, -11.5, -41.3, -23], [-20.5, -23.5, -1, -28], [18.5, -23.5, 39.3, -23], [52.9, -11.5, 64, 0]]); g.closePath(); fill('#241f2b'); ink(CLAY, 0.95, 1.3); for (const q of [5, 10, 15]) { shape([[-58 + q, -q * 0.9], [-30, -q - 1, -1, -q * 1.3], [28, -q - 1, 56 - q, -q * 0.9]]); ink(CLAY, 0.32, 0.9); } quad([[14, 0], [17, -14], [36, -16], [41, 0]], `rgba(244,196,116,${0.2 + 0.6 * lit})`); shape([[36, -16], [46, -8, 42, 0]]); ink(CLAY, 0.9, 1.6); for (const e of [-1, 1]) { seg(e * 46, -18, e * 78, 2, CLAY, 0.6, 0.9); seg(e * 78, -3, e * 77, 4, WOOD, 1, 1.8); } });
  /** 陶坩埚，里面是化开的金子；底在 (x, y)。hot 多亮 */
  const crucible = (x, y, k, hot, now, dross = 0) => at(x, y, 0, () => { g.scale(k, k); haze(0, -26, 70, 50, 0.9 * hot, '255,190,90'); shape([[-26, -30], [-26, -6, -12, 0], [12, 0], [26, -6, 26, -30]]); g.closePath(); fill('#6b4636'); ink(CLAY, 1, 1.5); for (const [a, b, c, d] of [[-18, -20, -12, -10], [8, -8, 15, -16], [-4, -5, 3, -4]]) seg(a, b, c, d, CLAY, 0.4, 1); ell(0, -30, 26, 7.5); fill('#2a1814'); ink(CLAY, 1, 1.3); ell(0, -30.5, 23, 6); fill(`rgb(${Math.round(lerp(150, 255, hot))},${Math.round(lerp(96, 214, hot))},${Math.round(lerp(44, 120, hot))})`); for (let n = 0; n < 17; n++) { const u = n / 17 * TAU, [p, q] = RND[n + 30]; if (dross > 0.02) { ell(Math.cos(u) * (18 - p * 12 * dross), -30.5 + Math.sin(u) * (4.4 - q * 3 * dross), 5.5 * dross, 1.9 * dross, p); fill(n % 2 ? '#4a3430' : '#2e2024'); } } });
  /** 火：一簇不齐的火舌，底边中间在 (x, y)，宽 w。pal 从外到里三层颜色 */
  const blaze = (x, y, w, h, now, a = 1, n = 7, pal = ['#c94f2c', '#f29a48', '#ffe2a0']) => { if (a <= 0.01) return; haze(x, y - h * 0.4, w * 1.3, h * 1.3, 0.9 * a, pal[1] === '#f29a48' ? '238,128,64' : EVIL); fade(a, () => { for (const [k, c] of [[1, pal[0]], [0.7, pal[1]], [0.4, pal[2]]]) for (let m = 0; m < n; m++) { const [u, v] = RND[m + 300], px = x + ((m + 0.5) / n - 0.5) * w, H = h * (0.6 + 0.5 * u) * k * (1 + 0.12 * Math.sin(now * 6 + m * 2)), W = (w / n) * 0.85 * (0.5 + 0.5 * k), d = Math.sin(now * 3 + m) * W * 0.4; shape([[px - W, y], [px - W * 1.1, y - H * 0.5, px + d, y - H], [px + W * 1.1, y - H * 0.5, px + W, y]]); g.closePath(); fill(c); } }); };
  /** 写信的屋子里挂着的渔网：两角挂起，中间垂下 */
  const net = (x, y, w, h) => { const P = (u, v) => [x + (u - 0.5) * w * (1 - v * 0.24), y + v * h * (0.62 + 0.38 * Math.sin(Math.PI * u)) + Math.sin(Math.PI * u) * 13]; for (let m = -7; m <= 9; m++) for (const d of [1, -1]) { const pts = []; for (let v = 0; v <= 1.001; v += 0.1) { const u = d > 0 ? m / 9 + v * 0.75 : 1 - m / 9 - v * 0.75; if (u >= 0 && u <= 1) pts.push(P(u, v)); } if (pts.length > 1) { path(pts); ink('196,176,140', 0.62, 0.9); } } const top = []; for (let u = 0; u <= 1.001; u += 0.1) top.push(P(u, 0)); path(top); ink('220,200,160', 1, 2); for (let u = 0.1; u < 1; u += 0.2) { const [a, b] = P(u, 0); ell(a, b, 3.4, 2.6); fill('#8a6a44'); ink(WOOD, 1, 0.9); } for (const u of [0, 1]) { const [a, b] = P(u, 0); seg(a, b, a, b - 9, WOOD, 1, 2.6); } };
  /** 叠好的长袍，底边中间在 (x, y)。belt：地上散着的腰带绕上去、扎紧 */
  const robe = (x, y, k, belt = 0) => at(x, y, 0, () => { g.scale(k, k); const w = lerp(46, 40, belt); for (let n = 0; n < 4; n++) { const b = -n * lerp(9, 7, belt), e = n * 1.5; shape([[-w + e, b], [-w - 3 + e, b - 5, -w + 2 + e, b - lerp(9, 7, belt)], [0, b - lerp(12, 9, belt), w - e - 2, b - lerp(9, 7, belt)], [w + 2 - e, b - 4, w - e, b], [0, b - 2, -w + e, b]]); g.closePath(); fill(n % 2 ? '#7a6c98' : '#66597f'); ink('222,212,244', 1, 1.2); seg(-w + e + 8, b - 5, w - e - 8, b - 5, '222,212,244', 0.3, 0.8); } const top = -lerp(40, 31, belt); const q = ramp(belt, 0.15, 0.85); if (q < 1) { g.beginPath(); g.moveTo(lerp(52, 12, q), 8); g.bezierCurveTo(lerp(80, 20, q), 18, lerp(96, 24, q), -2, lerp(126, 26, q), 10); ink('122,74,44', 1 - ramp(belt, 0.7, 0.9), 6); } g.save(); g.beginPath(); g.rect(-8, top - 4 + (1 - q) * (-top + 8), 40, -top + 10); g.clip(); quad([[4, 1], [4, top], [13, top], [13, 1]], '#7a4a2c', CLAY, 1, 1.3); g.restore(); if (belt > 0.85) { const h = ramp(belt, 0.85, 1); g.beginPath(); g.moveTo(8, top + 6); g.quadraticCurveTo(26 * h, top + 2, 30 * h, top + 20); ink('150,96,58', 1, 4); g.beginPath(); g.moveTo(8, top + 6); g.quadraticCurveTo(18 * h, top + 12, 16 * h, top + 26); ink('150,96,58', 1, 4); ell(8, top + 6, 5, 4.4); fill('#8a5634'); ink(CLAY, 1, 1.2); } });
  /** 三四座泥灰平顶屋，底在 (x, y)；一处聚居的地方 */
  const hamlet = (x, y, k, now, lit = 1) => at(x, y, 0, () => { house(-34 * k, -5 * k, 0.42 * k, now, { lit }); house(30 * k, -7 * k, 0.4 * k, now, { lit, stair: 1 }); house(0, 5 * k, 0.5 * k, now, { lit, stair: 1 }); });
  /** 黑烟：魔鬼、恶的，散开没有轮廓 */
  const smoke = (x, y, w, h, now, a = 1, seed = 0) => { if (a <= 0.01) return; for (let n = 0; n < 22; n++) { const [u, v, t] = RND[(n * 7 + seed * 13) % 400], q = (now * (0.05 + v * 0.05) + t) % 1, px = x + (u - 0.5) * w * (0.8 + q * 0.6) + Math.sin(now * 0.7 + n) * 5, py = y - q * h, r = h * (0.2 + 0.22 * v) * (0.6 + q); const G = g.createRadialGradient(px, py, 0, px, py, r); G.addColorStop(0, `rgba(10,6,14,${0.62 * a * Math.sin(Math.PI * q)})`); G.addColorStop(0.6, `rgba(48,16,24,${0.24 * a * Math.sin(Math.PI * q)})`); G.addColorStop(1, 'rgba(60,20,26,0)'); g.fillStyle = G; g.fillRect(px - r, py - r, r * 2, r * 2); } };
  /** 天使：没有样子，一团暖白的光，散着细小的光粒（不画一圈芒，缩小了像烟花） */
  const angel = (x, y, now, a = 1, k = 1) => { if (a <= 0.01) return; haze(x, y, 170 * k, 150 * k, 0.9 * a); haze(x, y, 80 * k, 76 * k, 1.1 * a, '255,242,212'); for (let n = 0; n < 16; n++) { const [u, v, w] = RND[(n * 3 + Math.round(Math.abs(x))) % 400], q = (now * (0.08 + v * 0.06) + w) % 1, d = (12 + q * 46) * k; ell(x + Math.cos(u * TAU) * d, y + Math.sin(u * TAU) * d * 0.9 - q * 8 * k, 1.5, 1.5); fill(`rgba(255,242,212,${0.9 * a * Math.sin(Math.PI * q)})`); } light(x, y, 11 * k, '255,242,212', a); };
  return { ...J, ...T, M, angel, blaze, crucible, folk, gone, hamlet, net, robe, smoke, tent, walk, ring };
};

export const BEATS = [
  { at: '跟过耶稣的那个打鱼人', set: 'write', dur: 7, p: {} },
  { at: '本都、加拉太', set: 'scatter', dur: 8, p: {} },
  { at: '被他的血洒上', set: 'sprinkle', dur: 7, p: {} },
  { at: '得着活的盼望', set: 'hope', dur: 7.5, p: {} },
  { at: '不会朽坏，不会玷污', set: 'estate', dur: 7.5, p: {} },
  { at: '被上帝的能力看守着', set: 'guard', dur: 7.5, p: {} },
  { at: '各种各样的试炼', set: 'trial', dur: 7.5, p: {} },
  { at: '尚且要用火试验', set: 'gold', dur: 8, p: {} },
  { at: '你们没有见过他', set: 'unseen', dur: 7, p: {} },
  { at: '仔细地寻求、查考', set: 'seek', dur: 7, p: {} },
  { at: '基督要受苦，后来要得荣耀', set: 'when', dur: 8, p: {} },
  { at: '服事的这些事不是为自己', set: 'foryou', dur: 7.5, p: {} },
  { at: '要束上心思的腰', set: 'gird', dur: 7.5, p: {} },
  { at: '从前无知时的那些欲望', set: 'holy', dur: 7.5, p: {} },
  { at: '不偏待人', set: 'sojourn', dur: 7.5, p: {} },
  { at: '空虚的生活方式', set: 'ransom', dur: 7.5, p: {} },
  { at: '没有瑕疵、没有玷污的羔羊', set: 'ransom', dur: 7.5, p: { lamb: 1 } },
  { at: '创立世界以前', set: 'before', dur: 8, p: {} },
  { at: '彼此热切地相爱', set: 'love', dur: 7, p: {} },
  { at: '不是出于会朽坏的种子', set: 'seed', dur: 7.5, p: {} },
  { at: '草枯干了，花也凋落了', set: 'grass', dur: 7.5, p: { dry: 1 } },
  { at: '主的话存到永远', set: 'grass', dur: 7.5, p: { dry: 1, word: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
START.ransom = { lamb: 0 }; START.grass = { dry: 0, word: 0 };

const CLUSTER = flock(311, 11, 120, 290, 214, 256, 22), FIELD = flock(77, 26, L, R, 206, 268, 40), LIT = flock(512, 60, L + 20, R - 20, 206, 282, 26);

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, palm, path, ring, seg, sky, dawn } = K, P = peterKit(K);
  const { M, angel, blaze, bowl, bramble, box, coins, core, crucible, dark, day, fade, far, folk, god, gloom, gone, ground, hamlet, haze, house, jesus, lamp, land, loaf, mat, net, olive, one, pen, prints, quad, road, robe, rock, rolled, room, shape, sheep, sheet, staff, stains, tent, tufts, village, walk, words } = P;
  return {
    write({ s, now }) {
      room(now, { FY: 206 }); net(318, 66, 118, 84); lamp(62, 168, now, 1, 1.2); box(44, 175, 38, 5, '#5a4230', WOOD, 1, 1.1); jar(100, 240, 34, 0.95); jar(366, 244, 40, 0.95);
      quad([[70, 214], [106, 196], [284, 196], [320, 214]], '#5a4230', WOOD, 1, 1.5); for (const x of [82, 300]) box(x, 214, 9, 34, '#4a3628', WOOD, 1, 1.1);
      const w = cl((s + 0.4) / 6.6), rows = 9, col = Math.min(2, Math.floor(w * 3)), f = Math.min(0.999, w * 3 - col), u = (f * rows) % 1; sheet(176, 146, 164, 96, w);
      const x = 176 - 82 + 11 + ((col + u * 0.86) / 3) * 134, y = 146 - 48 + 12 + Math.floor(f * rows) * 9; pen(w < 1 ? x : 250, w < 1 ? y : 204, w < 1 ? Math.sin(now * 9) * 0.05 : 1.1);
      one(w < 1 ? x + 36 : 286, w < 1 ? y - 38 : 168, PETER, 8, 1, now);
    },
    scatter({ s, now }) {
      land(74, 0.9, '#1d2645'); far(74, 0.6);
      // 上北下南：黑海在顶上，五个省各一处聚居的地方；一封信照经文的次序走一圈
      shape([[L, 74], [R, 74], [R, 92], [330, 104], [270, 92, 210, 104], [130, 116, 80, 98], [L, 112]]); g.closePath(); fill('#18305c'); ink(PALE, 0.7, 1.1); for (let n = 0; n < 26; n++) { const [u, v] = RND[n + 140]; seg(L + u * (R - L), 80 + v * 14, L + u * (R - L) + 14, 80 + v * 14, PALE, 0.35, 0.8); }
      const T = [[318, 134], [214, 172], [334, 214], [74, 226], [104, 144]], k = cl((s - 0.3) / 7) * 4.6, W = [[438, 96], ...T], seg1 = Math.min(4, Math.floor(k)), q = ease(k - seg1);
      for (let n = 0; n < seg1 + 1; n++) { const [a, b] = W[n], [c, d] = W[n + 1]; prints((t) => [lerp(a, c, t), lerp(b, d, t) + 10], n < seg1 ? 1 : cl(q), WARM, 0.9, 0.07); }
      T.forEach(([x, y], n) => { const on = cl((k - n - 0.7) * 3); hamlet(x, y, 0.72, now, 0.15 + 0.85 * on); folk([[x - 22, y + 16], [x - 4, y + 21], [x + 16, y + 17]], now, { r: 3.4, a: 0.35 + 0.65 * on, gold: on }); });
      const [a, b] = W[seg1], [c, d] = W[seg1 + 1], x = lerp(a, c, q), y = lerp(b, d, q); haze(x, y, 40, 30, 1); rolled(x, y - 2, 0.62, -0.2); one(x - 15, y + 5, LAMP, 4, 1, now);
    },
    sprinkle({ s, now }) {
      const H = 200; land(H, 0.8); god(200, 24, 220, now, 1); tufts(H + 10, 50, now, 40); const sw = Math.sin(cl((s - 0.4) / 5.8) * Math.PI * 4) * 0.42, X = lerp(120, 262, ramp(s, 0.4, 6)), Y = 122;
      // 一只碗，一把牛膝草；从左洒到右，洒到谁，谁就亮
      bowl(66, 224, 1.5, 1, CLAY); ell(66, 206.5, 19, 4.4); fill('rgb(214,122,112)');
      at(X, Y, 0.5 + sw, () => { seg(0, 4, -2, -26, WOOD, 1, 3.4); for (let n = 0; n < 9; n++) { const [u, v] = RND[n + 44], t = (n / 8 - 0.5) * 1.15 + (u - 0.5) * 0.3, len = 24 + v * 18, bx = Math.sin(t) * len, by = Math.cos(t) * len; shape([[0, -4], [bx * 0.3 + (u - 0.5) * 8, by * 0.6, bx, by]]); ink('128,150,96', 1, 1.5); for (let m = 2; m < 7; m++) { const q = m / 6.4, e = m % 2 ? 1 : -1; at(bx * q + e * 2.4, by * q, t * -1 + e * 0.9, () => { ell(0, 0, 1.5, 3.6); fill(m % 3 ? '#6f8f58' : '#93ac74'); }); } } for (const q of [-3, 0, 3]) seg(-4, q, 4, q + 1, CLAY, 1, 1.6); });
      for (let n = 0; n < 46; n++) { const [u, v, w] = RND[n + 20], t = (now * 0.55 + w) % 1, a = X - 26 * t + (u - 0.5) * (30 + 70 * t), b = Y + 24 + t * (84 + v * 34); ell(a, b, 1.7, 2.6); fill(`rgba(${n % 2 ? '236,140,128' : WARM},${0.95 * Math.sin(Math.PI * Math.min(1, t * 1.2))})`); }
      [[122, 232], [158, 214], [168, 246], [204, 228], [240, 212], [246, 244], [284, 230]].forEach(([x, y], n) => { const h = cl((X - x + 40) / 40); one(x, y, LAMP, 6, 0.45 + 0.55 * h, now + n); core(x, y, 6, h); });
    },
    hope({ s, now }) {
      const H = 196, up = ramp(s, 1.4, 3.4); land(H, 0.8); dark(0.45 * (1 - up)); god(200, 40, 260 * up + 2, now, 0.8 * up); rock(82, 210, 30, 3); rock(112, 216, 18, 7); rock(326, 212, 26, 5); olive(44, 214, 1.1, now); olive(370, 216, 1.1, now);
      // 先只剩一圈；亮回来以后，一点一点传给四面的人
      LIT.forEach(([x, y, r], n) => { if (Math.abs(x - 200) < 30 && y < 236) return; const d = Math.hypot(x - 200, (y - 214) * 2), h = ramp(s, 2.8 + d / 90, 3.8 + d / 90); one(x, y, LAMP, 4.6, 0.28 + 0.72 * h, now + r); core(x, y, 4.6, h); });
      gone(200, 214, 11, 1 - up); jesus(200, 214 - 10 * up, now, up, 11);
    },
    estate({ s, now }) {
      const k = cl((s - 0.8) / 6), H = 206; land(H, 0.7, SOIL); god(200, 78, 250, now, 1);
      // 上面：光里的一块地，房子和树一直是好的
      fade(0.95, () => { shape([[84, 118], [120, 96, 200, 98], [290, 96, 318, 118]]); ink(WARM, 0.9, 1.6); house(196, 110, 0.72, now, { c: '#6a5630' }); olive(128, 114, 0.95, now); olive(272, 114, 1.05, now); olive(300, 118, 0.7, now); for (let n = 0; n < 15; n++) M.sprout(100 + n * 14, 122 + (n % 3) * 2, 9, 1, '236,206,120'); });
      // 下面：无花果烂了，布给虫蛀了，花枯了
      mat(82, 250, 58); for (let n = 0; n < 7; n++) { const x = 50 + (n % 4) * 20 + (n > 3 ? 10 : 0), y = 240 - (n > 3 ? 11 : 0); ell(x, y + 3 * k, 9, 9 - 3 * k); fill(k > 0.5 ? '#3a2c30' : '#7a4470'); ink(k > 0.5 ? GREY : '232,170,214', 0.95, 1.2); seg(x, y - 8 + 5 * k, x + 2, y - 13 + 6 * k, LEAF, 1 - k * 0.7, 1.4); if (k > 0.4) for (const e of [-3, 3]) { ell(x + e, y + 2, 1.6, 1.4); fill(`rgba(150,170,120,${k})`); } }
      quad([[166, 226], [240, 224], [246, 262], [160, 264]], k > 0.55 ? '#5c4a5a' : '#8a3440', '250,190,170', 1, 1.4); for (let n = 1; n < 6; n++) seg(162 + n * 14, 226, 160 + n * 14.5, 263, '250,190,170', 0.35, 0.8); for (const [a, b, r] of [[180, 238, 5], [206, 250, 7], [228, 236, 5], [190, 256, 4], [222, 256, 4]]) { ell(a, b, r * k, r * 0.7 * k); fill('#191626'); if (k > 0.1) ink('250,190,170', 0.7, 0.9); }
      M.flower(304, 262, 52, now, k, 0); M.flower(330, 256, 46, now, k, 1); M.flower(356, 264, 50, now, k, 2);
    },
    guard({ s, now }) {
      const H = 184, m = ramp(s, 4.6, 7.4); land(H, 0.7); fade(m, () => { const q = g.createLinearGradient(0, 60, 0, H); q.addColorStop(0, 'rgba(214,150,80,0)'); q.addColorStop(1, 'rgba(236,170,90,0.75)'); g.fillStyle = q; g.fillRect(L, 0, R - L, H); });
      ground(H); hamlet(196, 226, 1.05, now, 0.8); const B = Array.from({ length: 34 }, (_, n) => { const t = (n / 34) * TAU + 2.2; return [200 + Math.cos(t) * 146, 224 + Math.sin(t) * 40, n]; });
      // 四围的墙一块块亮起来；外面的黑，到墙就停住
      for (let n = 0; n < 40; n++) { const [u, v, w] = RND[n + 40], t = u * TAU, d = 1.32 + v * 0.5 - 0.1 * Math.sin(now + n), x = 200 + Math.cos(t) * 150 * d, y = 224 + Math.sin(t) * 44 * d, r = 40 + w * 26, G = g.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, `rgba(4,4,12,${0.6 * (1 - m)})`); G.addColorStop(1, 'rgba(4,4,12,0)'); g.fillStyle = G; g.fillRect(x - r, y - r, r * 2, r * 2); }
      const wall = (front) => B.filter((b) => (b[1] > 224) === front).sort((a, b) => a[1] - b[1]).forEach(([x, y, n]) => { const h = ramp(s, 0.3 + n * 0.1, 1.3 + n * 0.1); rock(x, y, 17, n % 9, '#39425f'); haze(x, y - 6, 44, 34, 0.75 * h); if (h > 0.02) fade(h, () => rock(x, y, 17, n % 9, '#8a6c38')); });
      wall(false); folk([[128, 226], [152, 240], [246, 240], [272, 226], [200, 246], [100, 234]], now, { gold: 1 }); wall(true); haze(200, 214, 190, 70, 0.6 * ramp(s, 2, 5));
    },
    trial({ s, now }) {
      const H = 168; land(H, 0.35, '#1c2340'); K.clouds(0.9); const W = (t) => [lerp(-60, 470, t), 246 - Math.sin(t * 5) * 9 - t * 26], k = cl((s + 0.6) / 8); road(W, 50, 34); god(438, 120, 200, now, 0.9);
      for (const [x, y, z] of [[60, 226, 1], [150, 262, 1.1], [262, 210, 0.85], [-60, 262, 1.2], [520, 250, 1.2]]) bramble(x, y, z, Math.abs(Math.round(x)) % 60); for (const [x, y, r] of [[108, 246, 13], [206, 238, 15], [226, 246, 10], [318, 230, 12], [338, 226, 8]]) rock(x, y, r, Math.round(r));
      const x0 = -10, n0 = 80; g.beginPath(); for (let n = 0; n < 190; n++) { const [u, v, w] = RND[n], t = (now * 1.2 + w) % 1, x = L + u * (R - L), y = 20 + t * 250; if (x > 372) continue; g.moveTo(x + 10, y - 16); g.lineTo(x, y); } ink('160,186,230', 0.5, 1);
      [0, 0.07, 0.14, 0.21].forEach((d, n) => { const t = cl(k * 0.92 - d), [x, y] = W(t); prints((q) => { const [a, b] = W(q * t); return [a, b + 8 + n]; }, 1, WARM, 0.9, 0.06); one(x, y - 4, LAMP, 6.5, 0.8, now + n); core(x, y - 4, 6.5, 0.9); });
    },
    gold({ s, now }) {
      room(now, { FY: 204 }); const k = cl((s - 0.4) / 6.4); for (const [x, y, z] of [[150, 252, 17], [176, 258, 15], [204, 260, 16], [232, 258, 15], [256, 252, 17], [140, 240, 12], [264, 240, 12]]) rock(x, y, z, z); 
      blaze(202, 252, 96, 66, now, 1, 9); for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 60]; ell(160 + u * 86, 246 + v * 10, 5, 3.4); fill(n % 3 ? '#3a2220' : '#c8582c'); } crucible(202, 214, 1.55, 0.35 + 0.65 * k, now, 1 - k);
      // 杂质浮起来，被火烧走
      for (let n = 0; n < 12; n++) { const [u, v] = RND[n + 80], t = cl((s - 0.6 - n * 0.42) / 1.6); if (t <= 0 || t >= 1) continue; ell(202 + (u - 0.5) * 56 + (u - 0.5) * 60 * t, 166 - t * (54 + v * 34), 4 * (1 - t * 0.6), 3 * (1 - t * 0.6)); fill(`rgba(46,30,34,${1 - t})`); }
      seg(64, 214, 152, 246, CLAY, 1, 6); seg(64, 214, 152, 246, '107,70,54', 1, 3.4); one(56, 208, LAMP, 6, 1, now); // 吹火的管子，握在一个人手里
      const h = ramp(s, 3.6, 7.2); haze(330, 180, 170 * h + 1, 120 * h + 1, 1.2 * h); one(330, 186, LAMP, 11, 0.7 + 0.3 * h, now); core(330, 186, 11, 0.35 + 0.65 * h); // 他里面的那一点，后来比金子还亮
    },
    unseen({ s, now }) {
      const k = ramp(s, 1, 5.6); room(now, { FY: 206 }); lamp(52, 160, now, 0.7, 1); box(34, 167, 40, 5, '#5a4230', WOOD, 1, 1.1); mat(130, 262, 130);
      g.save(); g.beginPath(); g.rect(266, 36, 400, 190); g.clip(); g.fillStyle = '#2a2436'; g.fillRect(266, 36, 400, 190); haze(330, 130, 150, 140, 1.4 + 0.2 * Math.sin(now)); haze(330, 130, 74, 80, 1.1, '255,240,204'); g.restore();
      // 一幅垂到地的布帘，看不见那边是谁，只有光透过来
      const F = Array.from({ length: 13 }, (_, n) => 266 + n * 13); shape([[262, 40], [430, 40], [430, 210], ...F.slice().reverse().map((x, n) => [x + 6, 214 + (n % 2 ? 4 : 0), x, 210])]); g.closePath(); fill('rgba(120,84,96,0.5)'); ink('240,206,190', 1, 1.6); F.forEach((x, n) => { g.beginPath(); g.moveTo(x, 42); g.quadraticCurveTo(x + (n % 2 ? 4 : -4), 130, x + 2, 210); ink('240,206,190', n % 2 ? 0.5 : 0.28, 1.3); }); seg(250, 38, 450, 38, WOOD, 1, 5);
      [[66, 224], [104, 212], [112, 246], [150, 230], [186, 214], [194, 246], [226, 232]].forEach(([x, y], n) => { const h = ramp(s, 0.9 + n * 0.35, 2.8 + n * 0.35), up = 7 * h * Math.abs(Math.sin(now * 2.1 + n * 1.3)); one(lerp(x - 14, x + 6, k), y - up, LAMP, 6, 0.5 + 0.5 * h, now); core(lerp(x - 14, x + 6, k), y - up, 6, h); });
    },
    seek({ s, now }) {
      room(now, { FY: 206 }); const k = cl((s - 0.2) / 6), x = lerp(74, 306, k), y = 118 + Math.sin(k * 9) * 10;
      dark(0.42); sheet(190, 136, 272, 116, 1); { const q = g.createRadialGradient(x, y + 12, 20, x, y + 12, 150); q.addColorStop(0, 'rgba(6,8,20,0)'); q.addColorStop(1, 'rgba(6,8,20,0.72)'); g.fillStyle = q; g.fillRect(55, 79, 270, 113); }
      quad([[34, 214], [70, 198], [312, 198], [350, 214]], '#5a4230', WOOD, 1, 1.4); for (const a of [48, 326]) box(a, 214, 9, 34, '#4a3628', WOOD, 1, 1); for (const [a, b, r] of [[84, 252, 0.1], [120, 258, -0.2], [262, 256, 0.15], [298, 250, -0.1], [178, 262, 0]]) rolled(a, b, 0.95, r); jar(372, 246, 48, 0.9); rolled(369, 196, 0.6, 1.2);
      lamp(x, y + 6, now, 1, 1.25); one(x - 26, y - 6, SEER, 8, 1, now); // 一位先知举着灯，一行行地找
    },
    when({ s, now }) {
      sky(0.8); far(190, 0.6); const T = (x) => 206 + 46 * Math.exp(-(((x - 190) / 46) ** 2)) - 92 * Math.exp(-(((x - 322) / 62) ** 2)) - 30 * Math.exp(-(((x - 52) / 60) ** 2)) + (x > 236 ? (8 * Math.abs(((x * 0.043) % 1) - 0.5) + 14 * Math.abs(((x * 0.017 + 0.2) % 1) - 0.5) - 5) * cl((x - 236) / 30) : 0), pts = []; for (let x = L; x <= R; x += 6) pts.push([x, T(x)]);
      const k = cl((s - 0.4) / 6.8), u = lerp(100, 322, ease(k)), dead = ramp(k, 0.38, 0.5) * (1 - ramp(k, 0.58, 0.72)), glory = ramp(k, 0.66, 1); god(322, 66, 210 * glory + 1, now, glory);
      path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1c2543'); path(pts); ink(PALE, 0.9, 1.4); for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, y + n * 9])); ink(PALE, 0.2 - n * 0.025, 0.8); }
      gloom(120, 190, 0); { const G = g.createRadialGradient(190, 236, 0, 190, 236, 70); G.addColorStop(0, 'rgba(3,3,10,0.85)'); G.addColorStop(1, 'rgba(3,3,10,0)'); g.fillStyle = G; g.fillRect(120, 166, 140, 140); } bramble(158, T(158) + 4, 0.7, 3); bramble(222, T(222) + 4, 0.7, 8);
      // 先知在自己的山头上望：那一位先走下深谷，光熄了，后来在对面山上大亮
      prints((t) => { const x = lerp(100, 322, t); return [x, T(x) + 3]; }, ease(k), WARM, 1, 0.05); if (dead > 0.5) gone(u, T(u) - 11, 8.5); jesus(u, T(u) - 11, now, 1 - dead, 8.5 + 3 * glory);
      one(38, T(38) - 10, SEER, 7, 1, now); lamp(56, T(56) - 8, now, 1, 0.9); words(38, T(38) - 14, u, T(u) - 20, 1, now, SEER, { n: 12, bend: -46, r: 1.5, a: 0.8 });
    },
    foryou({ s, now }) {
      const k = ramp(s, 0.6, 4.4), H = 206; sky(0.9); far(H - 4, 0.8); ground(H); const G = g.createLinearGradient(20, 0, 210, 0);
      box(8, 120, 116, 86, '#4a4248', GREY, 0.8, 1.2); box(18, 130, 96, 76, '#1e1c2c'); for (let n = 0; n < 9; n++) { ell(16 + n * 12.5, 125, 3, 3); fill('#6a5444'); } mat(66, 204, 40); one(50, 178, SEER, 7, 1, now); lamp(88, 186, now, 0.8, 0.7); rolled(66, 200, 0.7);
      box(222, 94, 178, 112, '#6a5648', CLAY, 0.95, 1.4); box(236, 108, 150, 98, '#2a2434'); for (let n = 0; n < 12; n++) { ell(232 + n * 14.4, 101, 3.6, 3.6); fill('#8a6a4a'); ink(WOOD, 1, 0.9); } mat(310, 204, 62); const h = ramp(s, 3, 5.6); lamp(360, 140, now, 1, 0.9);
      // 他写下的，隔了许多代，到了另一屋子人手里
      for (let n = 0; n < 6; n++) { const x = 138 + n * 15; seg(x, 208, x, 200 - n % 2 * 3, GREY, 0.7, 1.4); } const x = lerp(70, 306, k), y = 184 - Math.sin(Math.PI * k) * 112; haze(x, y, 60, 44, 1); at(x, y, -0.2 + 0.4 * k, () => rolled(0, 0, 1.25)); words(58, 172, x, y, 1, now, SEER, { n: 8, bend: -40 * k, r: 1.6 });
      folk([[262, 184], [282, 196], [338, 196], [364, 180], [318, 180]], now, { r: 6, a: 0.5 + 0.5 * h, gold: h }); haze(310, 160, 120 * h + 1, 80 * h + 1, h);
      const d = ramp(s, 3.4, 6.6); [[222, 14, 44], [300, 4, 40], [376, 16, 46]].forEach(([a, b, c], n) => angel(a, lerp(b, c, d), now + n, d, 0.5));
    },
    gird({ s, now }) {
      room(now, { FY: 196 }); const o = ramp(s, 3.6, 6.4); { box(290, 78, 62, 120, `rgb(${Math.round(lerp(14, 214, o))},${Math.round(lerp(20, 150, o))},${Math.round(lerp(42, 92, o))})`, STONE, 1, 2.6); box(282, 70, 78, 8, '#5a4230', WOOD, 1, 1.4); haze(321, 140, 160 * o + 1, 130 * o + 1, 1.1 * o, '255,206,140'); }
      mat(140, 262, 116); robe(118, 250, 1.05, ramp(s, 0.8, 4.4)); staff(270, 226, 86); for (const e of [0, 1]) { shape([[238 + e * 15, 246], [246 + e * 15, 240, 252 + e * 15, 248], [246 + e * 15, 255, 238 + e * 15, 250]]); g.closePath(); fill('#7a5638'); ink(CLAY, 1, 1.2); seg(242 + e * 15, 244, 248 + e * 15, 250, CLAY, 1, 1.2); }
      lamp(40, 150, now, 1, 1.1); box(24, 157, 36, 5, '#5a4230', WOOD, 1, 1); const w = ramp(s, 0.4, 5.6); [[40, 226], [70, 206], [36, 256]].forEach(([x, y], n) => { const [a, b] = walk([x, y], [300 + n * 18, 212 + n * 13], ease(cl(w * 1.2 - n * 0.1)), now, { r: 6.5, gold: 0.5 + 0.5 * o, bend: -26 + n * 5, feet: 0.4 }); });
    },
    holy({ s, now }) {
      const H = 188, k = cl((s - 0.2) / 6.4); land(H, 0.6); god(326, 82, 250, now, 1); for (const [x, y, w] of [[44, 232, 70], [-70, 244, 100], [92, 262, 50]]) { ell(x, y, w, w * 0.24); fill('#2e211f'); ink('150,104,84', 0.8, 1.3); ell(x - 6, y + 2, w * 0.6, w * 0.12); ink('150,104,84', 0.35, 1); } haze(20, 224, 170, 70, 0.7, EVIL); for (let n = 0; n < 5; n++) bramble(-30 + n * 34, 214 + (n % 2) * 8, 0.6, n + 1);
      road((t) => [lerp(110, 440, t), 238 - t * 24], 26, 34); tufts(H + 10, 60, now, 40); olive(376, 212, 1.2, now); one(12, 220, LAMP, 5, 0.4, now);
      [0, 1, 2].forEach((n) => { const q = ease(cl(k * 1.25 - n * 0.14)), A = [58 - n * 26, 232 + n * 9], B = [322 - n * 34, 214 + n * 11]; const h = ramp(q, 0.3, 0.95), [x, y] = walk(A, B, q, now, { r: 8, gold: h, feet: 0.7, al: 0.4 + 0.6 * h }); haze(x, y, 30, 26, 0.9 * (1 - h), EVIL); });
    },
    sojourn({ s, now }) {
      const H = 178; land(H, 0.95); god(200, 26, 300, now, 0.95); K.palm(28, 214, 54, 0.8); const T = [[82, 212, 0.8], [206, 200, 0.7], [326, 212, 0.8]], b = ramp(s, 0.2, 2.2);
      // 同样的光，落在大大小小的帐棚上，一样多；住一夜，又收拾上路
      T.forEach(([x, y, k], n) => { haze(x, y - 6, 74, 44, 0.9 * b); tent(x, y, k, 0.9); }); for (let n = 0; n < 48; n++) { const [u, v, w] = RND[n + 100], [x, y] = T[n % 3], t = (now * 0.2 + w) % 1; ell(x + (u - 0.5) * 70, lerp(56, y - 22, t), 1.6, 1.6); fill(`rgba(${WARM},${0.85 * b * Math.sin(Math.PI * t)})`); }
      const k = cl((s - 1) / 6.4); prints((t) => [lerp(-80, lerp(30, 360, k), t), 256 + Math.sin(t * 6) * 3], 1, LAMP, 1, 0.035); [0, 1, 2, 3].forEach((n) => { const x = lerp(30, 360, k) - n * 27; one(x, 244 + (n % 2) * 6, LAMP, n === 1 ? 7 : 5.5, 1, now + n); core(x, 244 + (n % 2) * 6, 5.5, 0.8); if (n % 2 === 0) staff(x + 10, 260, 32); });
    },
    ransom({ s, now, p, B }) {
      const H = 186, l = p.lamb, lamb = !!B.p.lamb, k = cl((s - 0.2) / 7); land(H, 0.6); god(372, 60, 200 * l + 1, now, l); const cx = 128, cy = 226, c = lamb ? 1 : ramp(s, 3.2, 6.8);
      // 脚印绕来绕去，还是在荆棘篱里打转；一堆金银放在篱外，自己先朽了，篱门没有开
      for (let n = 0; n < 60; n++) { const t = n / 60 * TAU; ell(cx + Math.cos(t) * (62 + (n % 2) * 6), cy + Math.sin(t) * (22 + (n % 2) * 3), 2.4, 1.5); fill(`rgba(${GREY},0.55)`); } const back = [[-90, -18], [-52, -34], [0, -38], [52, -34], [88, -20]], front = [[-92, 14], [-54, 34], [0, 40], [50, 35]]; back.forEach(([a, b], n) => bramble(cx + a, cy + b + 8, 0.72, n + 2));
      const out = lamb ? ramp(s, 3, 7) : 0, t0 = 0.3 + (lamb ? 7 : k * 7) * 0.9, px = cx + Math.cos(t0) * 60, py = cy + Math.sin(t0) * 22, qx = lerp(px, 258, out), qy = lerp(py, 232, out); if (out > 0) prints((t) => [lerp(px, qx, t), lerp(py, qy, t) + 9], 1, WARM, 1, 0.08); one(qx, qy, LAMP, 8, 0.6 + 0.4 * out, now); core(qx, qy, 8, out);
      front.forEach(([a, b], n) => bramble(cx + a, cy + b + 8, 0.76, n + 9)); const open = lamb ? ramp(s, 1.6, 3.4) : 0; fade(1 - open, () => { bramble(cx + 92, cy + 16, 0.8, 4); bramble(cx + 84, cy + 32, 0.7, 6); });
      fade(lamb ? 1 - l : 1, () => { for (let n = 0; n < 22; n++) { const [u, v, w] = RND[n + 210], lay = Math.floor(n / 8), x = 312 + (u - 0.5) * (92 - lay * 26), y = 246 - lay * 9 + v * 6 + c * lay * 5; ell(x, y, 7 * (1 - 0.3 * c * w), 3.2); fill(c > w ? '#4a4242' : n % 3 ? '#b98a4c' : '#a9b4cc'); ink(c > w ? GREY : n % 3 ? WARM : LAMP, 1, 1); if (c > w) { ell(x + 2, y, 2, 1.2); fill('#1d1a22'); } } });
      if (l > 0.01) { const x = lerp(420, 312, ramp(s, 0, 3)), y = 238; haze(x, y - 22, 120, 84, 1.3 * l); fade(l, () => sheep(x, y + 6, 2, now, -1)); for (let n = 0; n < 9; n++) { const q = (now * 0.3 + n / 9) % 1; ell(lerp(x - 40, qx, q), lerp(y - 26, qy, q) - Math.sin(Math.PI * q) * 20, 2, 2); fill(`rgba(${n % 2 ? '236,140,128' : WARM},${0.95 * l * Math.sin(Math.PI * q)})`); } }
    },
    before({ s, now }) {
      const k = ramp(s, 1.6, 4.2), d = ramp(s, 3.6, 6.6), H = 208; sky(1); fade(k, () => { far(H - 2, 0.9); ground(H); village(318, H + 6, 0.5, 0.8, now, 0.2); olive(62, H + 14, 1.1, now); tufts(H + 12, 40, now, 40); }); dark(0.96 * (1 - k)); god(200, 78, lerp(170, 220, k), now, 1);
      const x = 200, y = lerp(78, H + 18, d); for (let n = 0; n < 12; n++) { const q = d * (1 - n * 0.06); ell(200 + Math.sin(n * 2 + q * 6) * 5, lerp(78, H + 18, q), 2.4 - n * 0.12, 2.4 - n * 0.12); fill(`rgba(${WARM},${0.7 * (1 - n / 12) * (d > 0.02 && d < 0.98 ? 1 : 0)})`); }
      jesus(x, y, now, 1, 10); [[96, 236], [134, 252], [150, 226], [262, 228], [280, 254], [318, 240], [226, 258]].forEach(([a, b], n) => { const h = ramp(s, 5.4 + n * 0.15, 7 + n * 0.15); one(a, b, LAMP, 5.5, k * (0.4 + 0.6 * h), now + n); core(a, b, 5.5, h); });
    },
    love({ s, now }) {
      const H = 190, k = ramp(s, 0.3, 3.8), h = ramp(s, 3, 6.4); land(H, 0.85); house(46, 196, 0.85, now); house(356, 196, 0.85, now, { stair: 1 }); house(480, 202, 1, now); house(-80, 202, 1, now);
      haze(200, 230, 230 * h + 1, 84 * h + 1, 1.2 * h); mat(200, 264, 92); loaf(190, 250, 15); loaf(214, 254, 13); jar(238, 252, 26, 1);
      [[40, 232, 126, 226], [22, 256, 146, 250], [84, 214, 158, 214], [374, 230, 278, 228], [386, 256, 262, 256], [320, 214, 246, 214]].forEach(([a, b, c, d], n) => { const [x, y] = walk([a, b], [c, d], k, now, { r: 7, gold: h, feet: 0.6 }); });
      const Q = [[126, 226], [278, 228], [158, 214], [262, 256], [146, 250], [246, 214]]; for (let n = 0; n < 6; n++) { const a = Q[n], b = Q[(n + 1) % 6]; words(a[0], a[1] - 4, b[0], b[1] - 4, h, now + n, WARM, { n: 7, bend: -34, loose: 3, r: 1.9 }); }
    },
    seed({ s, now }) {
      const H = 146, k = cl((s - 0.5) / 6.2); sky(0.9); far(H - 2, 0.7); g.fillStyle = '#33262a'; g.fillRect(L, H, R - L, 500); seg(L, H, R, H, CLAY, 0.95, 1.8); for (const [u, v, w] of RND.slice(0, 200)) { ell(L + u * (R - L), H + 8 + v * 130, 1 + w * 3, 0.8 + w * 2); fill(`rgba(${CLAY},${0.12 + 0.2 * w})`); } tufts(H + 1, 1, now, 60);
      // 左边的种子烂在土里；右边的一颗发着光，扎根、破土、抽条
      const rot = ramp(k, 0.1, 0.8), grain = (x, y, r, c, e, tilt) => at(x, y, tilt, () => { shape([[-r, 1], [-r * 0.7, -r * 0.55, 0, -r * 0.5], [r * 0.8, -r * 0.45, r, 2], [r * 0.6, r * 0.55, -r * 0.1, r * 0.5], [-r * 0.8, r * 0.45, -r, 1]]); g.closePath(); fill(c); ink(e, 1, 1.5); shape([[-r * 0.75, r * 0.1], [0, -r * 0.16, r * 0.8, r * 0.14]]); ink(e, 0.8, 1.2); for (const q of [-0.4, 0, 0.4]) seg(q * r, -r * 0.4, q * r + 2, -r * 0.16, e, 0.45, 0.9); });
      grain(106, 204 + rot * 3, 17 - rot * 5, rot > 0.5 ? '#2a2024' : '#7a5a3a', rot > 0.5 ? GREY : CLAY, 0.2); for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 50]; ell(106 + (u - 0.5) * 60 * rot, 206 + (v - 0.4) * 40 * rot, 2.6, 2); fill(`rgba(90,74,70,${rot})`); }
      haze(278, 196, 120, 90, 1.1 + 0.3 * k); const up = ramp(k, 0.2, 1); for (const [a, b] of [[-34, 40], [-14, 56], [10, 54], [32, 38]]) { const q = ramp(k, 0.08, 0.55); g.beginPath(); g.moveTo(278, 212); g.quadraticCurveTo(278 + a * 0.3 * q, 212 + b * 0.6 * q, 278 + a * q, 212 + b * q); ink(WARM, 0.9, 2); } if (up > 0) { const top = lerp(190, 52, up); g.beginPath(); g.moveTo(278, 190); g.quadraticCurveTo(270, (190 + top) / 2, 278, top); ink('214,206,120', 1, 3); for (let n = 0; n < 5; n++) { const y = 136 - n * 17; if (y < top + 6) continue; const e = n % 2 ? 1 : -1; shape([[277, y], [277 + e * 16, y - 18, 277 + e * 36, y - 9], [277 + e * 18, y + 4, 277, y]]); g.closePath(); fill('#6f8a4a'); ink('226,232,150', 1, 1.3); } if (up > 0.75) for (let n = 0; n < 11; n++) { const q = ramp(up, 0.75, 1); ell(278 + (n % 2 ? 4 : -4) * q, top - 2 + n * 4.4, 3 * q, 4.4 * q, n % 2 ? 0.5 : -0.5); fill('#e8c878'); ink('255,240,190', 1, 0.9); } }
      grain(278, 202, 21, '#d6a850', '255,240,190', -0.25);
    },
    grass({ s, now, p, B }) {
      const d = B.p.word ? 1 : cl((s - 0.8) / 6), w = p.word, H = 178; day(0.4 * (1 - d)); far(H, 0.8); ground(H, d > 0.6 ? '#2e2836' : '#1c3040'); god(200, 74, 250 * w + 1, now, w);
      M.grass(H + 6, 276, now, d, 230); [[34, 236], [72, 258], [104, 222], [146, 246], [184, 262], [214, 226], [252, 250], [290, 226], [322, 256], [362, 236], [-20, 250], [-64, 228], [-118, 254], [424, 252], [466, 230], [520, 256], [-180, 240], [580, 240]].forEach(([x, y], n) => M.flower(x, y, 46 + (n % 3) * 7, now, cl(d * 1.4 - (n % 5) * 0.1), n));
      if (w > 0.01) { fade(w, () => { rock(200, 196, 36, 4, '#39425f'); sheet(200, 132, 150, 74, 1); }); [[62, 246], [98, 230], [136, 250], [262, 252], [302, 232], [336, 248]].forEach(([a, b], n) => { const h = ramp(s, 3 + n * 0.25, 5 + n * 0.25); words(200 + (a - 200) * 0.3, 150, a, b, ramp(s, 2, 4.6), now + n, WARM, { n: 9, bend: -14, r: 1.8 }); one(a, b, LAMP, 7, w * (0.5 + 0.5 * h), now + n); core(a, b, 7, h * w); }); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
