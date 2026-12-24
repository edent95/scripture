// 《中庸》第 16 章的画面：鬼神看不见、听不到，却好像就在身边。照经文，鬼神没有样子：画面里从头到尾不画它，只画草木、烟气、帷帐、灯火被什么轻轻带动。
// 祭祀的人 = 蓝白光，穿了礼服的身下多一方朱红小席；诚 = 不灭的金光。rites 是第 17 到 19 章共用的：周代的宗庙、帷帐、编钟、簋、壶、爵、木主、衣架。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, ORA, RND, THATCH, WATER, mod, tools } from './zhongyong-2.js';

export const BRONZE = '#36595a', LACQ = '#6a3028';
export function rites(K) {
  const { at, ell, fill, g, ink, path, seg, light } = K, { dim, glow } = tools(K);
  /** 宗庙外观：夯土台、东西两道台阶、五根漆柱、平直的厚草顶。底边中点 (x, y) */
  const miao = (x, y, k, lit = 0.6, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => { for (const [w, q] of [[104, 0], [92, -11]]) { path([[-w, q - 11], [w, q - 11], [w + 3, q], [-w - 3, q]]); g.closePath(); fill('#26304e'); ink(PALE, 0.85, 1.1); for (const d of [3.6, 7.2]) seg(-w, q - d, w, q - d, PALE, 0.22, 0.6); } g.beginPath(); g.rect(-76, -72, 152, 50); fill('#0f1730'); if (lit > 0.01) glow(0, -44, 80, 42, ORA, 0.7 * lit); for (const q of [-74, -37, 0, 37, 74]) { g.beginPath(); g.rect(q - 3.4, -72, 6.8, 50); fill(LACQ); ink(ORA, 0.9, 1); seg(q - 6, -72, q + 6, -72, ORA, 0.9, 2.4); } for (const e of [-1, 1]) for (let n = 0; n < 5; n++) seg(e * 46 - 13, -2 - n * 4.6, e * 46 + 13, -2 - n * 4.6, GOLD, 0.8, 1); path([[-104, -68], [-60, -112], [60, -112], [104, -68]]); g.closePath(); fill('#463d2c'); ink(THATCH, 1, 1.4); for (let n = 0; n <= 42; n++) { const q = n / 42; seg(lerp(-59, 59, q), -111, lerp(-102, 102, q), -66 - (n % 3), THATCH, 0.38, 0.7); } seg(-64, -113, 64, -113, THATCH, 1, 4); }); });
  /** 宗庙里面：漆柱、横梁、草顶的下沿。地面 F，中点 x，半宽 w，高 h */
  const fane = (x, F, w, h) => { g.beginPath(); g.rect(x - w, F - h, w * 2, h); fill('#141c36'); for (let q = F - h + 16; q < F; q += 14) seg(x - w, q, x + w, q, PALE, 0.07, 0.7); path([[x - w - 26, F - h + 6], [x - w * 0.76, F - h - 34], [x + w * 0.76, F - h - 34], [x + w + 26, F - h + 6]]); g.closePath(); fill('#463d2c'); ink(THATCH, 0.95, 1.4); for (let n = 0; n <= 52; n++) { const q = n / 52; seg(lerp(x - w * 0.76, x + w * 0.76, q), F - h - 33, lerp(x - w - 24, x + w + 24, q), F - h + 8 - (n % 3), THATCH, 0.34, 0.7); } seg(x - w * 0.78, F - h - 35, x + w * 0.78, F - h - 35, THATCH, 1, 4); g.beginPath(); g.rect(x - w, F - h + 6, w * 2, 8); fill('#4a2620'); ink(ORA, 0.85, 1); for (const e of [-1, 1]) { g.beginPath(); g.rect(x + e * w - 6, F - h + 14, 12, h - 14); fill(LACQ); ink(ORA, 0.95, 1.2); g.beginPath(); g.rect(x + e * w - 11, F - h + 8, 22, 7); fill(LACQ); ink(ORA, 0.95, 1.1); } path([[L, F], [R, F], [R, F + 9], [L, F + 9]]); g.closePath(); fill('#26304e'); seg(L, F, R, F, PALE, 0.85, 1.2); seg(L, F + 9, R, F + 9, PALE, 0.5, 0.9); };
  /** 帷帐：从梁上挂下来的一幅布，下沿被气带动。sway 往哪边、多大 */
  const drape = (X, y, W, h, now, sway = 0, c = '#5a2f3c') => { const N = 3, w = W / N - 3; for (let m = 0; m < N; m++) { const x = X + (m * W) / N; const f = (q, v) => [x + q * w + (0.75 + m * 0.25) * sway * v * v * 17 + Math.sin(now * 1.3 + q * 5 + v * 2) * (0.6 + Math.abs(sway) * 0.8) * v, y + v * h - Math.abs(sway) * v * v * (7 + 5 * Math.sin(now * 1.7 + q * 6))], E = []; for (let v = 0; v <= 1.001; v += 0.1) E.push(f(0, v)); for (let q = 0.1; q <= 1.001; q += 0.1) E.push(f(q, 1)); for (let v = 0.9; v >= -0.001; v -= 0.1) E.push(f(1, v)); path(E); g.closePath(); fill(c); ink('226,150,150', 0.9, 1.1); for (const v of [0.84, 0.9]) { const P = []; for (let q = 0; q <= 1.001; q += 0.1) P.push(f(q, v)); path(P); ink('240,190,150', 0.8, v < 0.87 ? 0.9 : 1.6); } for (const q of [0.25, 0.75]) seg(x + q * w, y - 5, x + q * w, y, THATCH, 0.95, 1.6); } seg(X - 4, y - 5, X + W + 2, y - 5, THATCH, 1, 2.6); };
  /** 簋：盛饭的青铜器，圆肚、方座、两只耳。底在 (x, y)，高 h */
  const gui = (x, y, h, food = 0, a = 1) => at(x, y, 0, () => { g.scale(h / 30, h / 30); dim(a, () => { if (food > 0.02) { ell(0, -26, 14, 8 * food, 0, Math.PI, Math.PI * 2); fill('#e6d3a0'); } g.beginPath(); g.rect(-13, -7, 26, 7); fill(BRONZE); ink(GOLD, 0.95, 1); for (const e of [-1, 1]) { g.beginPath(); g.ellipse(e * 18, -17, 5, 7, 0, 0, Math.PI * 2); ink(GOLD, 0.95, 2); } g.beginPath(); g.moveTo(-16, -26); g.bezierCurveTo(-21, -14, -15, -8, -9, -7); g.lineTo(9, -7); g.bezierCurveTo(15, -8, 21, -14, 16, -26); g.closePath(); fill(BRONZE); ink(GOLD, 0.95, 1.2); for (let n = -3; n <= 3; n++) seg(n * 4, -22, n * 4 + 2, -13, GOLD, 0.45, 0.8); }); });
  /** 壶：盛酒的高瓶 */
  const hu = (x, y, h, a = 1) => at(x, y, 0, () => { g.scale(h / 44, h / 44); dim(a, () => { g.beginPath(); g.moveTo(-7, -44); g.lineTo(-6, -32); g.bezierCurveTo(-18, -20, -15, -6, -9, -3); g.lineTo(-10, 0); g.lineTo(10, 0); g.lineTo(9, -3); g.bezierCurveTo(15, -6, 18, -20, 6, -32); g.lineTo(7, -44); g.closePath(); fill(BRONZE); ink(GOLD, 0.95, 1.2); for (const q of [-36, -22, -12]) seg(q === -36 ? -6 : -13, q, q === -36 ? 6 : 13, q, GOLD, 0.6, 0.9); for (const e of [-1, 1]) { g.beginPath(); g.ellipse(e * 9, -35, 3, 4, 0, 0, Math.PI * 2); ink(GOLD, 0.9, 1.4); } }); });
  /** 爵：三只尖脚、一边是流一边是尾的酒杯 */
  const jue = (x, y, h, a = 1, rot = 0) => at(x, y, rot, () => { g.scale(h / 26, h / 26); dim(a, () => { for (const [p, q] of [[-4, -7], [0, 1], [4, 8]]) seg(p, -11, q, 0, GOLD, 0.95, 1.8); g.beginPath(); g.moveTo(-15, -25); g.quadraticCurveTo(-7, -20, -6, -10); g.lineTo(6, -10); g.quadraticCurveTo(7, -20, 13, -24); g.quadraticCurveTo(0, -20, -15, -25); g.closePath(); fill(BRONZE); ink(GOLD, 0.95, 1.1); seg(-3, -22, -3, -28, GOLD, 0.95, 1.6); seg(3, -22, 3, -28, GOLD, 0.95, 1.6); }); });
  /** 祖先的木主：一块方木，当中凿一个小孔 */
  const zhu = (x, y, h, on = 1) => { g.beginPath(); g.rect(x - h * 0.27, y - h * 0.8, h * 0.54, h * 0.8); fill('#7a5a38'); ink(on > 0.5 ? ORA : THATCH, 1, 1.3); for (const q of [-0.12, 0.1]) seg(x + q * h, y - h * 0.76, x + q * h, y - 2, THATCH, 0.4, 0.7); ell(x, y - h * 0.46, h * 0.07, h * 0.07); fill('#1a120c'); ink(ORA, 0.9, 0.8); };
  /** 编钟：两根柱一道梁，挂一排甬钟。hit(n) 返回第 n 个钟晃多少 */
  const bells = (x, F, w, h, count = 6, hit = () => 0) => { for (const e of [-1, 1]) { g.beginPath(); g.rect(x + e * w - 4, F - h, 8, h); fill(LACQ); ink(ORA, 0.95, 1.1); g.beginPath(); g.rect(x + e * w - 13, F - 5, 26, 5); fill(LACQ); ink(ORA, 0.95, 1.1); } g.beginPath(); g.rect(x - w - 14, F - h - 5, w * 2 + 28, 9); fill(LACQ); ink(ORA, 0.95, 1.2); for (let n = 0; n < count; n++) { const X = x - w + ((n + 0.5) * w * 2) / count, k = lerp(1.15, 0.66, n / Math.max(1, count - 1)); at(X, F - h + 4, hit(n), () => { g.scale(k, k); seg(0, 0, 0, 9, GOLD, 1, 2.6); path([[-8, 9], [8, 9], [12, 38]]); g.quadraticCurveTo(0, 30, -12, 38); g.closePath(); fill(BRONZE); ink(GOLD, 1, 1.3); seg(0, 11, 0, 32, GOLD, 0.6, 0.9); for (const e of [-1, 1]) for (let m = 0; m < 3; m++) { ell(e * 4.6, 14 + m * 5, 1.3, 1.3); fill(`rgba(${GOLD},0.9)`); } }); } };
  /** 衣架上摊开的礼服：上衣交领右衽（从正面看，衣襟从右上往左下压）、宽袖，下面是裳。横杆中点 (x, y) */
  const robe = (x, y, k, c = '#2c2438', c2 = '#7a3a30', a = 1, sway = 0) => at(x, y, sway, () => { g.scale(k, k); dim(a, () => { seg(-40, 0, 40, 0, THATCH, 1, 2.6); path([[-14, 36], [-20, 74], [20, 74], [14, 36]]); g.closePath(); fill(c2); ink(ORA, 0.95, 1.2); for (const q of [-9, -3, 3, 9]) seg(q, 38, q * 1.4, 73, ORA, 0.5, 0.8); path([[-6, -1], [-37, 0], [-39, 27], [-25, 28], [-17, 13], [-15, 40], [15, 40], [17, 13], [25, 28], [39, 27], [37, 0], [6, -1]]); g.closePath(); fill(c); ink(GOLD, 0.95, 1.3); path([[-6, -1], [1.4, 10.5]]); ink(GOLD, 0.95, 2); path([[6, -1], [-5, 20], [-5, 40]]); ink(GOLD, 0.95, 2); seg(-15, 34, 15, 34, GOLD, 0.95, 3); for (const e of [-1, 1]) seg(e * 38, 25, e * 26, 26.5, GOLD, 0.9, 2.4); }); });
  /** 衣架：两根立柱托着横杆 */
  const rack = (x, F, k, ...o) => { for (const e of [-1, 1]) { seg(x + e * 42 * k, F, x + e * 42 * k, F - 84 * k, THATCH, 1, 2.6); seg(x + e * 42 * k - 7, F, x + e * 42 * k + 7, F, THATCH, 1, 2.6); } robe(x, F - 82 * k, k, ...o); };
  /** 穿了礼服的人：一点光，身下一方滚金边的朱红小席（光点上不戴帽） */
  const dressed = (x, y, r, c = LAMP, a = 1) => { light(x, y, r, c, a * 0.95); dim(a, () => { path([[x - r * 1.3, y + r * 1.25], [x + r * 1.3, y + r * 1.25], [x + r * 1.65, y + r * 1.9], [x - r * 1.65, y + r * 1.9]]); g.closePath(); fill('#7a3028'); ink(GOLD, 0.95, 1); }); };
  /** 灯：豆形的陶灯，火苗歪向 lean */
  const flame = (x, y, h, now, lean = 0, on = 1) => { h *= 0.72; path([[x - h * 0.26, y], [x - h * 0.08, y - h * 0.2], [x - h * 0.07, y - h * 0.8], [x + h * 0.07, y - h * 0.8], [x + h * 0.08, y - h * 0.2], [x + h * 0.26, y]]); g.closePath(); fill('#4a3a30'); ink(ORA, 0.95, 1.1); ell(x, y - h * 0.86, h * 0.27, 3.4); fill('#4a3a30'); ink(ORA, 0.95, 1.1); if (on > 0.02) { const X = x + lean * 9, Y = y - h * 0.9 - 14 * on + Math.sin(now * 6 + x) * 0.8; glow(x, y - h, 52 * on, 52 * on, ORA, 0.5); g.beginPath(); g.moveTo(x - 3.4, y - h * 0.9); g.quadraticCurveTo(x - 5 + lean * 3, y - h * 0.9 - 7 * on, X, Y); g.quadraticCurveTo(x + 6 + lean * 5, y - h * 0.9 - 6 * on, x + 3.4, y - h * 0.9); g.closePath(); fill('#ffd68a'); } };
  /** 热气：从 (x, y) 升起，高 h；bend 被带向哪边 */
  const steam = (x, y, h, now, bend = 0, a = 0.7) => { for (const e of [-1, 0, 1]) { const P = []; for (let q = 0; q <= 1.001; q += 0.07) P.push([x + e * 5 + Math.sin(q * 6 + now * 1.6 + e * 2) * (2 + 5 * q) + bend * q * q * 60, y - q * h]); path(P); ink(LAMP, a * 0.7, 1.3); path(P.slice(0, 9)); ink(LAMP, a * 0.4, 2.4); } };
  /** 长案，桌面中点 (x, y) */
  const altar = (x, y, w, h = 20) => { g.beginPath(); g.rect(x - w, y, w * 2, 6); fill(LACQ); ink(ORA, 0.95, 1.2); for (const e of [-1, 1]) { path([[x + e * (w - 4), y + 6], [x + e * (w - 4), y + h], [x + e * (w - 14), y + h]]); ink(ORA, 0.95, 2.6); } };
  return { miao, fane, drape, gui, hu, jue, zhu, bells, robe, rack, dressed, flame, steam, altar };
}

export const BEATS = [
  { at: '真是盛大啊', set: 'vast', dur: 8, p: {} },
  { at: '看它看不见', set: 'look', dur: 7.5, p: {} },
  { at: '听它听不到', set: 'hear', dur: 7.5, p: {} },
  { at: '可万物里都有它', set: 'things', dur: 8, p: {} },
  { at: '斋戒洁净', set: 'wash', dur: 7.5, p: {} },
  { at: '穿上隆重的礼服', set: 'dress', dur: 8, p: {} },
  { at: '好像就在头顶上', set: 'above', dur: 7.5, p: {} },
  { at: '好像就在左右身边', set: 'beside', dur: 7.5, p: {} },
  { at: '没法揣测', set: 'when', dur: 8, p: {} },
  { at: '怎么还能怠慢呢', set: 'vigil', dur: 7.5, p: {} },
  { at: '再细微也掩盖不住', set: 'real', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { ding, dim, dou, glow, ground, hut, land, mat, millet, one, stone, tree, tuft, village } = tools(K);
  const { altar, bells, drape, dressed, fane, flame, gui, hu, jue, miao, rack, steam } = rites(K);
  /** 一片叶子 */
  const leaf = (x, y, t, a = 1) => at(x, y, t, () => { g.beginPath(); g.moveTo(-5, 0); g.quadraticCurveTo(0, -4, 5, 0); g.quadraticCurveTo(0, 4, -5, 0); g.closePath(); fill(`rgba(${LEAF},${0.85 * a})`); });
  return {
    /** 盛大：没有样子的一阵，从左到右经过整片大地，草、谷子、树、烟，全都跟着弯 */
    vast({ s, now }) {
      const F = 176, X = lerp(-140, 1000, ramp(s, 0.2, 7.4) ** 0.8), b = (x) => cl((X - x) / 90) * (0.62 + 0.12 * Math.sin(now * 1.6 - x * 0.02)); sky(1); hills(F, L, R, 1.2); ground(F);
      for (const [x, k] of [[-330, 1.3], [-180, 1.1], [-60, 1.4], [70, 1.35], [336, 1.5], [470, 1.2], [600, 1.4], [740, 1.2]]) { const w = b(x); at(x, F + 3, w * 0.3, () => tree(0, 0, k, now)); for (let n = 0; n < 6; n++) { const t = mod(now * 0.3 + n / 6 + x * 0.01, 1); if (w > 0.1) leaf(x + 14 + t * 120, F - 46 * k + Math.sin(t * 7 + n) * 14 + t * 12, now * 2 + n, w * Math.sin(Math.PI * t)); } }
      miao(200, F + 4, 0.62, 0.8); steam(200, F - 66, 74, now, b(200) * 1.8, 0.9);
      const rows = [[196, 0.85], [218, 1.1], [246, 1.45], [282, 1.9]]; for (const [y, k] of rows) for (let x = -414 + k * 7; x < R; x += 15 * k) millet(x, y, k, now, b(x));
    },
    /** 看不见：他举着火，把庙里照了一圈，席上什么也没有 */
    look({ s, now }) {
      const F = 214, t = ramp(s, 0.4, 6.6), P = [[70, F + 8], [104, F - 64], [200, F - 92], [296, F - 64], [318, F - 6], [262, F + 34]], m = t * 5, i = Math.min(4, Math.floor(m)), x = lerp(P[i][0], P[i + 1][0], m - i), y = lerp(P[i][1], P[i + 1][1], m - i); land(F, 0.8); village(F, now, 240, 0.3); fane(200, F, 160, 134);
      drape(52, F - 120, 40, 96, now, 0.05); drape(308, F - 120, 40, 96, now, -0.05); mat(200, F + 2, 58); altar(200, F - 32, 30, 34); gui(118, F + 6, 26, 0.7); gui(282, F + 6, 26, 0.7); dou(92, F + 30, 26, 0.8); hu(308, F + 32, 40); // 席和凭几都空着
      { const near = 1 - cl(Math.hypot(x - 200, y - F) / 230); glow(200, F - 4, 100, 44, ORA, 0.25 + 0.7 * near); } glow(x, y, 120, 100, ORA, 0.55); seg(x + 9, y + 10, x + 11, y - 10, THATCH, 1, 2.6); for (let n = 0; n < 3; n++) { ell(x + 11 + Math.sin(now * 7 + n) * 1.4, y - 14 - n * 4, 4 - n, 5 - n); fill(n ? '#ffe2a0' : `rgba(${ORA},0.95)`); } one(x, y, 7, 0.4);
    },
    /** 听不到：编钟敲过，声音一圈圈停了；安安静静的，只有帷帐还在动 */
    hear({ s, now }) {
      const F = 216, off = ramp(s, 1.6, 4), stir = ramp(s, 4, 6.4); land(F, 0.8); village(F, now, 240, 0.4); fane(200, F, 164, 140); glow(200, F - 40, 150, 80, ORA, 0.3);
      drape(44, F - 126, 46, 104, now, 0.1 + 0.85 * stir); drape(310, F - 126, 46, 104, now, 0.1 + 0.85 * stir); bells(200, F, 92, 92, 6, (n) => Math.sin(now * 5 + n * 2) * 0.12 * (1 - off));
      for (let n = 0; n < 4; n++) { const t = mod(now * 0.35 + n / 4, 1); if (off < 0.99) for (const e of [-1, 1]) { g.beginPath(); g.arc(200, F - 50, 40 + t * 90, e > 0 ? -0.5 : Math.PI - 0.5, e > 0 ? 0.5 : Math.PI + 0.5); ink(GOLD, 0.8 * (1 - t) * (1 - off), 1.5); } }
      const back = ramp(s, 1.4, 3.6); at(lerp(226, 262, back), lerp(F - 30, F + 32, back), lerp(-0.6, 1.5, back), () => { seg(-18, 0, 8, 0, THATCH, 1, 2.4); g.beginPath(); g.rect(6, -4, 9, 8); fill('#6b5232'); ink(THATCH, 1, 1); }); one(lerp(210, 200, back), lerp(F - 14, F + 36, back), 7.5, 0.4); if (back > 0.5) dim(back, () => { ell(200, F + 47, 20, 4); ink(PALE, 0.7, 1); });
      for (let n = 0; n < 5; n++) { const t = mod(now * 0.09 + n / 5, 1); leaf(90 + n * 55 + Math.sin(t * 9 + n) * 12, F - 110 + t * 130, now + n, stir * Math.sin(Math.PI * t)); }
    },
    /** 万物里都有它：树、谷子、石头、水里的鱼、天上的鸟，一样一样，里面都透出一点光 */
    things({ s, now }) {
      const F = 200, q = (n) => ramp(s, 0.4 + n * 0.9, 1.7 + n * 0.9), beat = 0.85 + 0.15 * Math.sin(now * 1.8), core = (x, y, r, n) => { const k = q(n); glow(x, y, r * 7 * k, r * 7 * k, GOLD, 0.6 * beat * k); ell(x, y, r * k, r * k); fill(`rgba(255,226,158,${0.95 * k})`); }; land(F); for (const [x, k] of [[-60, 1.1], [-190, 1.3], [-330, 1.1], [620, 1.2], [760, 1.3]]) { tree(x, F + 2, k, now); core(x, F - 32 * k, 3.4, 0); }
      tree(64, F + 4, 2, now); core(64, F - 64, 5, 0); for (let n = 0; n < 7; n++) { millet(122 + n * 11, F + 14 + (n % 2) * 8, 1.7, now); core(122 + n * 11, F - 4 + (n % 2) * 8, 1.9, 1); } stone(52, F + 56, 25); core(52, F + 42, 4.6, 2);
      g.beginPath(); g.moveTo(214, F + 18); for (let x = 214; x <= R; x += 8) g.lineTo(x, F + 18 + Math.sin(x * 0.07 + now * 1.3) * 1.6); g.lineTo(R, 500); g.lineTo(170, 500); g.quadraticCurveTo(222, F + 60, 214, F + 18); g.closePath(); fill(WATER); for (let n = 0; n < 15; n++) { const x = 236 + n * 38 + Math.sin(now + n) * 4; seg(x, F + 28 + (n % 4) * 15, x + 16, F + 28 + (n % 4) * 15, LAMP, 0.5, 1); }
      for (const [x, y, k, m] of [[268, F + 48, 1.3, 3], [340, F + 66, 1, 3], [470, F + 46, 1.2, 3], [600, F + 60, 1, 3]]) { at(x + Math.sin(now * 0.7 + x) * 9, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-17, 0); g.quadraticCurveTo(-2, -11, 13, 0); g.lineTo(22, -7 + Math.sin(now * 5) * 2); g.lineTo(22, 7); g.lineTo(13, 0); g.quadraticCurveTo(-2, 11, -17, 0); g.closePath(); fill('#1c335a'); ink(LAMP, 1, 1.3); const w = q(m); fill(`rgba(${GOLD},${0.75 * w})`); ink('255,232,176', w, 1.6); for (const e of [-6, -1, 4]) { g.beginPath(); g.arc(e, 0, 4, -1, 1); ink('90,70,34', 0.8 * w, 0.9); } }); glow(x + Math.sin(now * 0.7 + x) * 9, y, 40 * k * q(m), 26 * k * q(m), GOLD, 0.6 * beat); }
      for (const [x, y] of [[250, 84], [310, 64], [348, 98], [520, 80], [-140, 84]]) { const w = Math.sin(now * 4 + x) * 6, X = x + Math.sin(now * 0.4 + x) * 10; path([[X - 17, y - 6 - w], [X - 7, y - 4], [X, y], [X + 7, y - 4], [X + 17, y - 6 - w]]); ink(LAMP, 0.95, 1.8); path([[X, y - 1], [X - 4, y + 9], [X + 4, y + 9]]); g.closePath(); fill('#33436c'); ink(LAMP, 0.9, 1); core(X, y + 3, 2.4, 4); }
      for (let n = 0; n < 14; n++) { const x = 216 + n * 12 - (n % 3) * 4; if (n < 1) tuft(x, F + 16, 1, now); }
    },
    /** 洁净：水从匜里倒下来，身上灰蒙蒙的一层落进盘里，人亮了 */
    wash({ s, now }) {
      const F = 222, k = ramp(s, 1.4, 6), tip = ramp(s, 0.3, 1.4), X = 200, Y = 146; land(F, 0.85); village(F, now, 210, 0.4); hut(48, F + 2, 1.25, 0.6); hut(356, F + 2, 1.25, 0.6);
      // 盘（浅水盆）
      path([[138, F + 8], [134, F + 20], [266, F + 20], [262, F + 8]]); g.closePath(); fill('#36595a'); ink(GOLD, 0.95, 1.2); g.beginPath(); g.moveTo(98, F - 22); g.quadraticCurveTo(112, F + 10, 156, F + 12); g.lineTo(244, F + 12); g.quadraticCurveTo(288, F + 10, 302, F - 22); g.closePath(); fill('#36595a'); ink(GOLD, 0.95, 1.5); for (let n = 0; n < 9; n++) { const x = 132 + n * 17; path([[x - 6, F - 2], [x + 6, F - 2], [x + 6, F + 4], [x - 2, F + 4]]); ink(GOLD, 0.6, 1); } ell(200, F - 22, 102, 17); fill('#2d4a4a'); ink(GOLD, 1, 1.4); ell(200, F - 21, 92, 13); fill(WATER); ink(LAMP, 0.6, 0.9); for (let n = 0; n < 3; n++) { const t = mod(now * 0.5 + n / 3, 1); ell(200, F - 21, 14 + t * 72, 2 + t * 10); ink(LAMP, 0.6 * (1 - t) * tip, 1); }
      // 匜（带流口的水瓢）
      const pour = tip; at(262, 74, -0.55 * tip, () => { g.beginPath(); g.moveTo(-48, -10); g.quadraticCurveTo(-28, -8, -22, -14); g.lineTo(26, -14); g.quadraticCurveTo(26, 14, 2, 16); g.quadraticCurveTo(-24, 14, -30, 0); g.closePath(); fill('#36595a'); ink(GOLD, 1, 1.4); g.beginPath(); g.moveTo(24, -11); g.quadraticCurveTo(38, -14, 37, -3); g.quadraticCurveTo(35, 6, 19, 5); ink(GOLD, 1, 3); seg(-18, -7, 23, -7, GOLD, 0.6, 1); seg(-8, 15, -10, 22, GOLD, 1, 2.4); seg(10, 14, 12, 21, GOLD, 1, 2.4); });
      if (pour > 0.6) for (let n = 0; n < 5; n++) { const e = (n - 2) * 2.4, P = []; for (let q = 0; q <= 1; q += 0.1) P.push([lerp(217, 200 + e * 3.4, Math.min(1, q * 1.6)) + Math.sin(q * 9 + now * 8 + n) * 0.8, lerp(90, F - 22, q)]); path(P); ink(n % 2 ? LAMP : '120,170,230', 0.85, 1.5); }
      glow(X, Y, 90 * k, 80 * k, LAMP, 0.6); one(X, Y, lerp(9, 12, k), 0.2 + 0.8 * k); if (k < 0.98) { ell(X, Y, 14, 14); fill(`rgba(74,72,84,${0.85 * (1 - k)})`); } for (let n = 0; n < 16; n++) { const t = cl((s - 1.4 - n * 0.24) / 1.1); if (t > 0 && t < 1) { ell(X + (RND[n][0] - 0.5) * 34, lerp(Y + 6, F - 22, t * t), 2.4, 2); fill('rgba(140,136,150,0.95)'); } }
    },
    /** 礼服：衣架上挂着玄衣纁裳；一个个从衣架后面走出来，身下多了一方朱红小席，捧着器物往宗庙去 */
    dress({ s, now }) {
      const F = 214; land(F); village(F, now, 260, 0.5); miao(306, F + 3, 0.82, 0.4 + 0.5 * ramp(s, 3, 7)); tree(178, F + 2, 0.9, now); rack(78, F + 22, 1.25, '#2c2438', '#7a3a30', 1, Math.sin(now * 1.1) * 0.012);
      for (let n = 0; n < 6; n++) { const t = ramp(s, 0.1 + n * 0.55, 3.6 + n * 0.55) * (1 - n * 0.115), x = lerp(-34, 312, t), y = F + 34 + Math.sin(t * 3) * 8, on = x > 78 ? 1 : 0, r = 6.4; if (on) { dressed(x, y, r); if (n % 3 === 0) gui(x + 15, y + 9, 15, 0.7); else if (n % 3 === 1) hu(x + 14, y + 10, 21); else dou(x + 14, y + 9, 16, 0.8); } else one(x, y, r, 0.4); }
    },
    /** 如在其上：众人低着头，热气升上去，在头顶聚成一片；没有样子，可是梁下全亮了 */
    above({ s, now }) {
      const F = 214, k = ramp(s, 0.8, 5.8); land(F, 0.8); village(F, now, 246, 0.4); fane(200, F, 170, 150); glow(200, F - 124, 190 * k, 62 * k, ORA, 0.9 * k); glow(200, F - 120, 140 * k, 40 * k, GOLD, 0.8 * k);
      drape(36, F - 136, 40, 100, now, 0.12 + 0.55 * k); drape(324, F - 136, 40, 100, now, -0.12 - 0.55 * k); altar(200, F - 16, 74, 20); ding(200, F - 16, 34); gui(156, F - 16, 25, 0.8); gui(244, F - 16, 25, 0.8); for (const [x, e] of [[156, -0.35], [200, 0], [244, 0.35]]) steam(x, F - 44, 20 + 66 * k, now, e * k, 0.9);
      for (let n = 0; n < 15; n++) { const x = 66 + n * 19 + Math.sin(now * 0.5 + n) * 6, y = F - 118 + Math.sin(n * 2.3) * 9 + Math.sin(now * 0.9 + n) * 2; g.beginPath(); g.moveTo(x - 17, y); g.bezierCurveTo(x - 8, y - 9, x + 3, y + 7, x + 17, y - 2); ink(LAMP, 0.6 * ramp(k, 0.35 + (n % 5) * 0.08, 0.8), 1.3); }
      for (let n = 0; n < 9; n++) { const x = 72 + n * 32; dressed(x, lerp(F + 26, F + 40, k) + Math.abs(n - 4) * 2, 6.2); }
    },
    /** 如在其左右：两边的帷帐往里鼓，两边的灯火都偏过来，两边空席前的酒面起了细纹 */
    beside({ s, now }) {
      const F = 216, k = ramp(s, 0.6, 5.4); land(F, 0.8); village(F, now, 250, 0.4); fane(200, F, 172, 148); for (const e of [-1, 1]) { glow(200 + e * 82, F - 30, 80 * k, 80 * k, ORA, 0.75 * k); drape(e < 0 ? 36 : 318, F - 134, 46, 118, now, -e * (0.06 + 1.1 * k)); flame(200 + e * 104, F - 1, 58, now, -e * 1.5 * k); mat(200 + e * 76, F + 24, 30); const X = 200 + e * 76, Y = F + 4; ell(X, Y, 19, 6); fill(WATER); ink(GOLD, 1, 1.6); for (let n = 0; n < 2; n++) { const t = mod(now * 0.6 + n / 2, 1); ell(X, Y, 17 * t, 5 * t); ink(LAMP, k * (1 - t), 1.1); } g.beginPath(); g.moveTo(X - 19, Y); g.quadraticCurveTo(X - 14, Y + 15, X - 6, Y + 16); g.lineTo(X + 6, Y + 16); g.quadraticCurveTo(X + 14, Y + 15, X + 19, Y); ink(GOLD, 1, 1.6); }
      mat(200, F + 34, 30); glow(200, F + 16, 70, 50, LAMP, 0.3); dressed(200, F + 18, 9.5);
    },
    /** 什么时候来，没人知道：门开着，月亮从东走到西，灯油浅下去，人一直等 */
    when({ s, now }) {
      const F = 206, t = ramp(s, 0, 7.6); sky(1); moon(lerp(42, 358, t), 78 - Math.sin(Math.PI * t) * 46, 1); hills(F, L, R, 1); ground(F); village(F, now, 210, 0.3); miao(200, F + 4, 1.05, 0.5); for (const e of [-1, 1]) { flame(200 + e * 118, F + 22, 46, now, 0.4 * Math.sin(now * 0.8 + e), lerp(1, 0.4, t)); for (let n = 0; n < 4; n++) dressed(200 + e * (34 + n * 24), F + 44 + n * 4, 5.6); }
      path([[180, F + 6], [220, F + 6], [240, F + 94], [160, F + 94]]); g.closePath(); fill('rgba(206,222,255,0.09)'); ink(PALE, 0.4, 1); for (let n = 0; n < 5; n++) { const a = now * 0.9 + n * 1.26, r = 8 + n * 3.4; leaf(200 + Math.cos(a) * r, F + 30 - ((now * 9 + n * 11) % 40) * 0.3 + Math.sin(a) * r * 0.4, a, ramp(s, 4, 5.4)); }
    },
    /** 不能怠慢：夜深了，有一个撑不住暗了下去，又直起来，把灯油添满 */
    vigil({ s, now }) {
      const F = 214, low = ramp(s, 0.3, 2) * (1 - ramp(s, 2.8, 4)), full = ramp(s, 4.6, 6.2), on = lerp(0.35, 1.15, full); land(F, 0.8); village(F, now, 246, 0.25); fane(200, F, 168, 142); glow(200, F - 40, 170, 100, ORA, 0.15 + 0.5 * full); mat(200, F - 5, 34); altar(200, F + 10, 60, 16); for (const [x, m] of [[160, 0], [200, 1], [240, 0]]) (m ? dou : gui)(x, F + 10, 25, 0.8); flame(92, F + 12, 60, now, 0, on); flame(308, F + 12, 60, now, 0, on);
      const go = ramp(s, 3.8, 4.8) * (1 - ramp(s, 6.4, 7.2)); for (let n = 0; n < 6; n++) { if (n === 4) continue; dressed(98 + n * 41, F + 46, 6.4); } const x = lerp(262, 292, go), y = lerp(F + 46, F - 20, go); if (low > 0.02) light(x, y + low * 8, 6.4, LAMP, 0.95 - 0.7 * low); else dressed(x, y, 6.4); if (go > 0.6) jue(302, F - 26, 20, 1, 0.5);
    },
    /** 真实的东西盖不住：一点金光，蒙上布，扣上筐，光还是从每一条缝里透出来 */
    real({ s, now }) {
      const F = 214, X = 200, a = ramp(s, 0.8, 2.4), b = ramp(s, 3, 4.6), k = ramp(s, 4.6, 7.4), wob = 0.94 + 0.06 * Math.sin(now * 2.2); land(F, 0.8); village(F, now, 240, 0.3 + 0.4 * k); fane(200, F, 168, 144); glow(X, F - 34, 60 + 170 * k, 50 + 110 * k, GOLD, (0.5 + 0.4 * k) * wob); altar(X, F + 6, 92, 22); const Y = F + 6;
      light(X, Y - 11, 6, GOLD, 1); ring(X, Y - 11, 12, GOLD, 0.8 * (1 - a), 1.1);
      if (a > 0) { const y = lerp(-90, 0, a), d = ramp(a, 0.6, 1) * 34; at(0, y, 0, () => { g.beginPath(); g.moveTo(X - 50 + d * 0.2, Y - 34 + d); g.bezierCurveTo(X - 28, Y - 36 + d * 0.9, X - 24, Y - 36, X, Y - 37); g.bezierCurveTo(X + 24, Y - 36, X + 28, Y - 36 + d * 0.9, X + 50 - d * 0.2, Y - 34 + d); g.lineTo(X + 44, Y - 28 + d * 0.8); g.quadraticCurveTo(X, Y - 30 + d * 0.8, X - 44, Y - 28 + d * 0.8); g.closePath(); fill(`rgba(196,150,96,${0.55})`); ink('255,226,170', 1, 1.4); }); }
      // 圆底的竹筐，倒扣下来：篾条一上一下地编，缝里透光
      if (b > 0) at(X, Y + lerp(-170, 0, b), 0, () => { const dome = () => { g.beginPath(); g.moveTo(-66, 0); g.bezierCurveTo(-64, -44, -40, -66, 0, -66); g.bezierCurveTo(40, -66, 64, -44, 66, 0); g.closePath(); }; dome(); fill(`rgba(${lerp(70, 238, k)},${lerp(52, 196, k)},${lerp(28, 112, k)},0.92)`); g.save(); g.clip(); for (let n = -7; n <= 7; n++) { g.beginPath(); g.moveTo(n * 9.4, 2); g.bezierCurveTo(n * 9.2, -40, n * 6, -60, 0, -72); ink('70,50,24', 1, 3.2); } for (let r = 0; r < 9; r++) { const P = []; for (let x = -70; x <= 70; x += 2) P.push([x, -3 - r * 7.6 + (x * x) * 0.0012 * (r * 0.3) + Math.sin(x * 0.33 + r * Math.PI) * 1.9]); path(P); ink('70,50,24', 1, 4.4); path(P); ink(THATCH, 0.9, 1.7); } g.restore(); dome(); ink(THATCH, 1, 2.6); seg(-68, 0, 68, 0, THATCH, 1, 4.4); });
      if (k > 0) for (let n = 0; n < 34; n++) { const [u, v, z] = RND[n + 60], t = mod(now * 0.12 + z, 1), an = Math.PI * (1.04 + 0.92 * u), d = 74 + t * 90; ell(X + Math.cos(an) * d, Y - 22 + Math.sin(an) * d * 0.8, 1.3 + v, 1.3 + v); fill(`rgba(255,226,158,${k * Math.sin(Math.PI * t)})`); }
      for (const [x, e] of [[74, 0], [104, 1], [296, 1], [326, 0]]) one(x, F + 44 + e * 8, 6, 0.1 + 0.9 * k);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
