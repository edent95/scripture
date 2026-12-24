// 《士师记》第 14 章故事版的画面：亭拿的女子，狮子和蜂蜜，谜语，三十套衣服。
// 光照第 9 章开头：参孙 = 嫩黄绿，父亲 = 橙，母亲 = 淡紫蓝，他的妻子 = 珊瑚粉，非利士人 红，耶和华 = 没有轮廓的金光加散点。
// 狮子死了只画光灭、影子淡掉；再来的时候只剩干了的肋骨，里面有蜂房。杀人只画灭掉的光和衣服。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE } from './1samuel-1.js';
import { BRIDE, MANOAH, MOTHER, SAMSON, STONE, WOOD } from './judges-9.js';
import { zorah } from './judges-13.js';

const BRONZE = '222,160,92', HONEY = '244,178,70', LINEN = '232,236,246', BONE = '236,226,206';
const RND = (() => { const r = seeded(1414); return Array.from({ length: 900 }, () => r()); })();
const DYE = ['#7a4a50', '#46617e', '#6a5a36', '#4c6a58', '#74527e'];

/** 狮子、蜂房、叠好的衣服、亭拿城：第 15 章也用 */
export function timnah(K) {
  const { g, at, ell, fill, ink, path, seg } = K;
  const S = zorah(K), { fade, haze, hill, shape, town } = S;
  /** 狮子，头朝左（样子同撒母耳记上第 17 章） */
  const lion = (x, y, k, t) => at(x, y, 0, () => { g.scale(k, k); for (const [lx, ph] of [[34, 0], [27, 1], [-14, 2.8], [-22, 3.6]]) { const w = Math.sin(t + ph) * 8; path([[lx, -24], [lx - w * 0.4 + 2, -12], [lx - w, -1], [lx - w - 6, 0]]); ink(BRONZE, 1, 5.4); path([[lx, -24], [lx - w * 0.4 + 2, -12], [lx - w, -1], [lx - w - 6, 0]]); ink('92,58,36', 1, 3); } g.beginPath(); g.moveTo(42, -36); g.bezierCurveTo(58, -40, 60, -56, 70, -56 + Math.sin(t * 0.6) * 3); ink(BRONZE, 1, 2); ell(72, -57 + Math.sin(t * 0.6) * 3, 4.6, 3, -0.5); fill('#7a4a28'); ink(BRONZE, 1, 1);
    g.beginPath(); g.moveTo(42, -40); g.bezierCurveTo(48, -30, 42, -20, 32, -19); g.bezierCurveTo(14, -15, -4, -15, -22, -18); g.lineTo(-26, -42); g.bezierCurveTo(-4, -48, 20, -44, 42, -40); g.closePath(); fill('#6a4228'); ink(BRONZE, 1, 1.6); for (let n = 0; n < 9; n++) seg(-8 + n * 5.4, -22, -4 + n * 5.4, -30, BRONZE, 0.45, 0.8);
    const M = []; for (let n = 0; n <= 26; n++) { const a = (n / 26) * TAU, r = (n % 2 ? 20 : 26) + Math.sin(n * 5) * 1.5; M.push([-31 + Math.cos(a) * r * 0.95, -40 + Math.sin(a) * r]); } path(M); g.closePath(); fill('#4e2f22'); ink(BRONZE, 1, 1.5); for (let n = 0; n < 26; n++) { const a = (n / 26) * TAU; g.beginPath(); g.moveTo(-31 + Math.cos(a) * 11, -40 + Math.sin(a) * 11); g.quadraticCurveTo(-31 + Math.cos(a + 0.25) * 17, -40 + Math.sin(a + 0.25) * 17, -31 + Math.cos(a) * 21, -40 + Math.sin(a) * 22); ink(BRONZE, 0.6, 0.9); }
    g.beginPath(); g.moveTo(-22, -50); g.bezierCurveTo(-34, -56, -46, -50, -50, -42); g.lineTo(-59, -39); g.quadraticCurveTo(-62, -35, -57, -33); g.lineTo(-45, -31); g.lineTo(-56, -26); g.quadraticCurveTo(-48, -21, -38, -23); g.bezierCurveTo(-26, -26, -20, -38, -22, -50); g.closePath(); fill('#7d5030'); ink(BRONZE, 1, 1.5); ell(-26, -53, 4.4, 4.4); fill('#6a4228'); ink(BRONZE, 1, 1.2); ell(-59.4, -37, 2.2, 1.6); fill('rgba(30,18,14,1)'); });
  /** 一块巢脾，格子是六角的 */
  const comb = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); const B = () => { shape([[-20, -26], [0, -33, 20, -25], [25, -6, 18, 6], [13, 14, 9, 7], [10, 28, 1, 28], [-7, 26, -6, 11], [-12, 21, -17, 10], [-24, -4, -20, -26]]); g.closePath(); }; B(); fill('#a86c22'); ink('255,214,130', 1, 1.4); g.save(); B(); g.clip(); for (let r = 0; r < 9; r++) for (let n = -4; n <= 4; n++) { const a = n * 7 + (r % 2) * 3.5, b = -28 + r * 6.3; g.beginPath(); for (let q = 0; q < 6; q++) g.lineTo(a + Math.cos(q * TAU / 6 + TAU / 12) * 3.7, b + Math.sin(q * TAU / 6 + TAU / 12) * 3.7); g.closePath(); fill(RND[r * 9 + n + 8] > 0.45 ? '#f0b04a' : '#7a4a18'); ink('255,222,150', 0.75, 0.7); } g.restore(); });
  /** 一只只飞着的蜜蜂，绕着 (x, y) */
  const bees = (x, y, w, h, now, n = 12, a = 1) => { for (let m = 0; m < n; m++) { const q = now * (0.9 + RND[m] * 0.8) + m * 2.1, u = x + Math.cos(q) * w * (0.45 + RND[m + 20] * 0.55), v = y + Math.sin(q * 1.7) * h * (0.45 + RND[m + 40] * 0.55), f = Math.sin(now * 40 + m) * 1.2; ell(u - 0.6, v - 2.6, 1.6, 2.2 + f * 0.4, 0.4); fill(`rgba(220,232,255,${0.6 * a})`); ell(u, v, 3, 1.9); fill(`rgba(${HONEY},${a})`); seg(u - 0.4, v - 1.6, u - 0.4, v + 1.6, '40,24,14', a, 1); seg(u + 1.3, v - 1.4, u + 1.3, v + 1.4, '40,24,14', a, 0.8); } };
  /** 草里只剩干了的一副肋骨，侧着躺；中间在 (x, y) */
  const ribs = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-74, -30); g.bezierCurveTo(-40, -52, 30, -54, 80, -22); ink(BONE, 1, 4.4); for (let n = 0; n < 13; n++) { const q = n / 12, p = 1 - q, u = p * p * p * -74 + 3 * p * p * q * -40 + 3 * p * q * q * 30 + q * q * q * 80, v = p * p * p * -30 + 3 * p * p * q * -52 + 3 * p * q * q * -54 + q * q * q * -22; ell(u, v - 2.4, 3, 3.4); fill(`rgb(${BONE})`); } for (let n = 0; n < 8; n++) { const u = -54 + n * 14, v = -37 - Math.sin(((n + 1) / 9) * Math.PI) * 9; g.beginPath(); g.moveTo(u, v); g.bezierCurveTo(u - 13, v + 14, u - 12, -6, u + 2, 2); ink(BONE, 0.95, 2.6); } });
  /** 叠好的一摞衣服，n 件；linen 麻布的，不然是染了色的 */
  const pile = (x, y, n, k = 1, linen = 0) => at(x, y, 0, () => { g.scale(k, k); const c = linen ? LINEN : '240,214,180'; for (let m = 0; m < n; m++) { const v = -m * 5.2, w = 19 + (RND[m + 60] - 0.5) * 5, d = (RND[m + 80] - 0.5) * 5, e = m % 2 ? 1 : -1, z = Math.min(v, 0); shape([[d - w, z - 1], [d - w * 0.4, z + 2.6, d, z + 1], [d + w * 0.5, z - 0.6, d + w, z]]); g.quadraticCurveTo(d + w + 4, z - 3, d + w - 1, z - 5.4); g.quadraticCurveTo(d, z - 3.4, d - w + 1, z - 6); g.quadraticCurveTo(d - w - 4, z - 3.4, d - w, z - 1); g.closePath(); fill(linen ? '#a9b2c8' : DYE[m % 5]); ink(c, 0.85, 0.9); shape([[d + e * w * 0.95, z - 3], [d + e * w * 0.3, z - 1.4, d - e * w * 0.5, z - 2.6]]); ink(linen ? '90,100,130' : c, 0.5, 0.7); } const t = -(n - 1) * 5.2 - 4; shape([[-15, t], [-4, t - 4, 9, t - 1], [11, t + 7, 8, t + 13], [2, t + 11, -3, t + 14], [-9, t + 11, -13, t + 13], [-16, t + 6, -15, t]]); g.closePath(); fill(linen ? '#bcc4d8' : DYE[(n + 1) % 5]); ink(c, 1, 1); for (const u of [-9, -2, 4]) seg(u, t + 2, u + 0.6, t + 11, linen ? '90,100,130' : c, 0.5, 0.7); seg(-13, t + 10.4, 8, t + 10.4, linen ? '120,140,190' : '236,190,110', 0.9, 1); });
  /** 亭拿：平原上的一座非利士人的砖城，外面是葡萄园 */
  const tim = (x, y, k, now, lit = 0.8) => { haze(x, y - 30 * k, 190 * k, 80 * k, 0.35, FOE); town(x, y, k, now, { lit }); };
  return { ...S, bees, comb, lion, pile, ribs, tim };
}

export const BEATS = [
  { at: '在那里看见一个女子', set: 'see', dur: 7, p: {} },
  { at: '现在你们把她给我娶来作妻子', set: 'ask', dur: 7, p: {} },
  { at: '没有一个女子吗', set: 'none', dur: 7.5, p: {} },
  { at: '耶和华在找机会对付非利士人', set: 'chance', dur: 7, p: {} },
  { at: '有一头少壮的狮子', set: 'roar', dur: 7, p: {} },
  { at: '他手里什么也没有', set: 'tore', dur: 7, p: {} },
  { at: '他没有把自己做的事告诉', set: 'quiet', dur: 7, p: {} },
  { at: '里面有一群蜜蜂和蜜', set: 'bees', dur: 7.5, p: {} },
  { at: '他们也吃了', set: 'eat', dur: 7, p: {} },
  { at: '参孙就在那里设了宴席', set: 'feast', dur: 7, p: {} },
  { at: '三十件麻布衣和三十套衣服；', set: 'stake', dur: 7, p: {} },
  { at: '从吃东西的里出来了吃的', set: 'riddle', dur: 7.5, p: {} },
  { at: '他们三天都说不出', set: 'three', dur: 7.5, p: {} },
  { at: '免得我们用火烧你', set: 'threat', dur: 7, p: {} },
  { at: '你只是恨我，不爱我', set: 'weep', dur: 7, p: {} },
  { at: '他就告诉了她', set: 'told', dur: 8, p: {} },
  { at: '有什么比蜜更甜', set: 'answer', dur: 7, p: {} },
  { at: '用我的小母牛耕了地', set: 'heifer', dur: 7, p: {} },
  { at: '他就下到亚实基伦', set: 'ashkelon', dur: 7.5, p: {} },
  { at: '他把那几套衣服给了', set: 'pay', dur: 7, p: {} },
  { at: '归了他的一个同伴', set: 'given', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, seg, sky } = K;
  const S = timnah(K), { bees, bowl, comb, curve, dot, fade, gone, haze, hill, house, jar, lamp, lion, mat, motes, one, ox, pile, prints, ribs, road, scene, shape, spots, tim, torch, town, tufts, vineT, words, zor } = S;
  const sam = (x, y, r = 10, now = 0, a = 1) => one(x, y, SAMSON, r, a, now), dad = (x, y, now, r = 8.5) => one(x, y, MANOAH, r, 1, now), mum = (x, y, now, r = 8) => one(x, y, MOTHER, r, 1, now), bride = (x, y, now, r = 8.5, a = 1) => one(x, y, BRIDE, r, a, now);
  /** 葡萄园：近处一排葡萄树 */
  const yard = (now, xs = [[-96, 1], [16, 1.05], [330, 1.1], [440, 1]]) => { S.ground(204, '#182a30'); for (const [x, k] of xs) vineT(x, 232, k, now); };
  /** 宴席的屋子：两排碗、坛子、灯 */
  const party = (now, n = 30, a = 1) => { S.room(now, { FY: 196 }); lamp(48, 182, now, 1, 1.1); lamp(352, 182, now, 1, 1.1); mat(200, 250, 330, 1); for (const x of [92, 146, 254, 308]) bowl(x, 236, 0.95, 1); jar(20, 206, 40, 1); jar(382, 206, 40, 1); for (let m = 0; m < n; m++) { const r = Math.floor(m / 10), c = m % 10; dot(48 + c * 33.6 + (RND[m] - 0.5) * 11, [212, 254, 270][r] + (RND[m + 40] - 0.5) * 6, 4.6, FOE, a); } };
  /** 谜底：狮子的影子和蜜，v 看得清几成 */
  const secret = (x, y, k, v, now) => at(x, y, 0, () => { g.scale(k, k); haze(0, -30, 110, 70, 0.8 * v, HONEY); fade(v, () => { lion(-12, 0, 1, 0); comb(74, -34, 0.62); for (let n = 0; n < 3; n++) { const q = (((now * 0.4 + n / 3) % 1) + 1) % 1; ell(74, lerp(-14, 6, q * q), 2.4, 3.6); fill(`rgba(${HONEY},${Math.sin(Math.PI * q)})`); } }); });
  return {
    see({ now, s }) {
      scene(0.5, 190); hill(-40, 126, 170, 208, '#22305a'); S.ground(208, '#172241'); tim(300, 214, 0.72, now); const P = curve([-20, 214], [50, 262], [110, 262], [156, 244]), t = ramp(s, 0, 3); road(P, 8, 12); prints(P, t, SAMSON, 1.1, 0.08); const [x, y] = P(t); sam(x, y - 5, 10, now); const q = ramp(s, 1, 3.4); haze(286, 236, 50, 40, q, BRIDE); bride(286, 240, now, 8.5, 0.35 + 0.65 * q); for (const [u, v] of [[318, 242], [340, 236], [362, 246], [252, 230]]) dot(u, v, 4, FOE); 
    },
    ask({ now, s }) {
      scene(0.3, 192); house(120, 214, 1.3, now, { lit: 0.8 }); dad(150, 238, now); mum(122, 244, now); const t = ramp(s, 0, 2.2); prints((u) => [lerp(420, lerp(400, 232, t) + 8, u), 252], 1, SAMSON, 1.1, 0.1); sam(lerp(400, 232, t), 240, 10, now); words(220, 232, 164, 234, now, SAMSON, ramp(s, 1.8, 2.8), 10, 8); fade(0.6 * ramp(s, 1, 3.4), () => { tim(330, 130, 0.3, now); dot(330, 146, 5.4, BRIDE); }); // 半透明的：他说的那个女子
    },
    none({ now, s }) {
      scene(0.45, 190); zor(now); S.ground(208, '#172241'); tim(396, 200, 0.4, now); dad(58, 240, now); mum(34, 248, now); const w = ramp(s, 0, 2.6); for (const [x, y] of [[92, 252], [110, 238], [126, 254], [144, 240], [162, 252]]) { haze(x, y, 24, 20, w, LAMP); dot(x, y, 5.2, '236,222,255'); } words(70, 234, lerp(76, 156, w), 238, now, MANOAH, 1 - 0.6 * ramp(s, 3, 4.4), 9, 10); const t = ramp(s, 2.6, 5.6), x = lerp(212, 300, t); prints((u) => [lerp(206, x - 8, u), 250], 1, SAMSON, 1.1, 0.12); sam(x, 238, 10, now); bride(372, 226, now, 7);
    },
    chance({ now, s }) {
      sky(0.9); S.land(194); tim(310, 222, 0.8, now, 0.8 - 0.3 * ramp(s, 2, 6)); spots(300, 244, 90, 16, 24, 2).forEach(([x, y]) => dot(x, y, 4, FOE)); dad(66, 244, now, 7.5); mum(44, 250, now, 7); sam(150, 242, 9, now); const t = ramp(s, 0.2, 5.6); S.glow(lerp(60, 300, t), lerp(10, 90, t), now, 1, 1.3); motes(310, 120, 20, 120, 0.3, 2.84, now, t, { n: 24 });
    },
    roar({ now, s }) {
      scene(0.4, 190); yard(now); dad(28, 252, now, 7.5); mum(8, 246, now, 7); sam(110, 246, 10, now); const t = ramp(s, 0, 3.4), x = lerp(470, 254, t); lion(x, 262, 1.25, t < 1 ? now * 9 : 0.6); const r = ramp(s, 2.6, 3.4); for (let n = 0; n < 16; n++) { const q = (((now * 0.8 + n / 16) % 1) + 1) % 1; ell(x - 78 - q * 46, 222 + (RND[n] - 0.5) * lerp(8, 60, q), 1.8, 1.8); fill(`rgba(${BRONZE},${r * Math.sin(Math.PI * q)})`); }
    },
    tore({ now, s }) {
      scene(0.3, 190); yard(now); const t = ramp(s, 0, 1.6), h = ramp(s, 1.4, 2.6), o = ramp(s, 2.6, 5); S.glow(180, 210, now, t, 1.1); for (let n = 0; n < 40; n++) { const q = (((now * 0.7 + RND[n]) % 1) + 1) % 1; seg(180 + (RND[n + 50] - 0.5) * 160, lerp(-20, 200, q), 180 + (RND[n + 50] - 0.5) * 156, lerp(-20, 200, q) + 14, GOLD, 0.7 * t * Math.sin(Math.PI * q), 1.4); } fade(1 - o, () => lion(256, 262, 1.25, 0.6)); if (h > 0) { K.path([[-6, 176], [7, 190], [-5, 206], [8, 222], [-4, 238], [5, 256]].map(([u, v]) => [262 + u, v])); ink('255,236,176', h * (1 - o), 3.4); haze(262, 216, 46, 60, h * (1 - o)); } if (o > 0) gone(256, 226, 13, BRONZE, o); sam(lerp(150, 204, t), 244, 11, now); // 一道亮的裂口，狮子淡掉，只剩灭了的光
    },
    quiet({ now, s }) {
      scene(0.5, 190); yard(now, [[-96, 1], [30, 0.9]]); tim(372, 210, 0.56, now); gone(76, 238, 9, BRONZE, 0.8); const t = ramp(s, 0, 4.4); dad(lerp(110, 186, t), 252, now, 8); mum(lerp(90, 164, t), 258, now, 7.5); const x = lerp(140, 270, t); prints((u) => [lerp(96, x - 8, u), 250], 1, SAMSON, 1.1, 0.07); sam(x, 240, 10, now); bride(322, 238, now); const q = ramp(s, 4, 5.2); words(282, 234, 312, 234, now, SAMSON, q, 5, 5); words(312, 242, 282, 244, now, BRIDE, q, 5, 5); // 和父母没有话，和她有
    },
    bees({ now, s }) {
      scene(0.5, 180); S.ground(196, '#182a30'); vineT(-40, 226, 1.1, now); vineT(420, 222, 1.1, now); const t = ramp(s, 0.2, 3.4); haze(226, 206, 140, 80, t, HONEY); tufts(214, 60, now, 50); comb(196, 214, 0.62); comb(236, 210, 0.86); comb(272, 218, 0.56); ribs(228, 252, 1.55); for (const x of [214, 246, 268]) { const q = (((now * 0.3 + x * 0.013) % 1) + 1) % 1; ell(x, lerp(232, 252, q * q), 2.4, 3.8); fill(`rgba(${HONEY},${Math.sin(Math.PI * q)})`); } bees(230, 186, 120, 52, now, 22); tufts(256, 30, now, 40); sam(lerp(-10, 84, ramp(s, 0, 2.2)), 240, 10, now);
    },
    eat({ now, s }) {
      scene(0.55, 192); vineT(-60, 226, 0.9, now); vineT(24, 220, 0.75, now); const t = ramp(s, 0, 2.8), x = lerp(110, 196, t), q = ramp(s, 2.4, 4.6); prints((u) => [lerp(40, x - 8, u), 254], 1, SAMSON, 1.1, 0.08); for (let n = 0; n < 5; n++) { const u = 70 + n * 24; if (u < x - 10) { ell(u, 262, 3, 1.4); fill(`rgba(${HONEY},0.9)`); } } dad(296, 236, now); mum(330, 244, now); sam(x, 240, 10, now); comb(lerp(x + 22, 268, q), lerp(236, 238, q) - Math.sin(Math.PI * q) * 20, 0.42); haze(306, 240, 70, 44, 0.8 * ramp(s, 4, 5.4), HONEY); haze(x, 240, 40, 34, 0.6, HONEY);
    },
    feast({ now, s }) {
      const t = ramp(s, 0, 5); party(now, Math.round(30 * cl(t * 1.1))); sam(200, 232, 10, now); bride(226, 226, now, 8); dad(170, 226, now, 7.5);
    },
    stake({ now, s }) {
      S.room(now, { FY: 196 }); lamp(200, 176, now, 1, 1.1); const t = ramp(s, 0, 4.8); for (let c = 0; c < 6; c++) { const n = Math.ceil(5 * cl(t * 1.5 - c * 0.08)); if (n) { pile(72 + c * 51, 238, n, 1.05, 1); pile(72 + c * 51, 272, n, 1.05, 0); } } sam(22, 244, 10, now); for (let n = 0; n < 8; n++) dot(374 + (n % 2) * 14, 206 + n * 9, 4.6, FOE); // 上排三十件麻布衣，下排三十套衣服
    },
    riddle({ now, s }) {
      party(now, 30, 0.9); sam(200, 232, 10.5, now); words(200, 222, 200, 176, now, SAMSON, ramp(s, 0, 1), 12, 26); const t = ramp(s, 0.4, 3); at(200, 156, 0, () => { haze(0, -34, 150, 62, 0.8 * t, '120,130,170'); fade(0.2 * t, () => lion(-6, 6, 1.1, 0)); for (let n = 0; n < 4; n++) { const q = (((now * 0.26 + n / 4) % 1) + 1) % 1; ell(lerp(4, 112, q), -24 - Math.sin(Math.PI * q) * 12, 3.6, 3.6); fill(`rgba(${HONEY},${t * Math.sin(Math.PI * q)})`); } }); // 那头狮子只有很淡的影子，里面滚出一点点甜的
    },
    three({ now, s }) {
      const u = cl(s / 6.6) * 3, d = Math.min(2, Math.floor(u)), f = s >= 6.6 ? 0.5 : u - d, day = Math.sin(Math.PI * f); sky(1 - 0.7 * day); S.dawn(day * 0.7); S.land(196); const sx = lerp(20, 380, f), sy = 150 - Math.sin(Math.PI * f) * 110; light(sx, sy, 10, '255,226,158', cl(day * 3)); haze(sx, sy, 60, 60, day); house(200, 212, 1.05, now, { lit: 0.7 }); spots(200, 246, 130, 18, 30, 4).forEach(([x, y], n) => { const m = Math.sin(now * 1.4 + n) * 5; dot(x + m, y, 4.4, FOE); if (n % 3 === 0) { const q = (((now * 0.4 + n * 0.13) % 1) + 1) % 1; ell(x + m, y - 6 - Math.sin(Math.PI * q) * 20, 1.8, 1.8); fill(`rgba(${FOE},${Math.sin(Math.PI * q)})`); } }); // 太阳走过三回
    },
    threat({ now, s }) {
      sky(1); S.land(196); house(132, 216, 1.35, now, { lit: 0.6 }); bride(186, 240, now); const t = ramp(s, 0, 3.8); spots(330, 240, 70, 24, 22, 3).forEach(([x, y]) => dot(lerp(x + 150, x - 28, t), y, 4.4, FOE)); for (const [x, y] of [[262, 250], [306, 232], [350, 252]]) torch(lerp(x + 150, x - 14, t), y, 1.25, now + x); haze(140, 190, 100, 60, 0.6 * t, '255,130,70'); words(236, 232, 196, 238, now, FOE, t, 10, 12);
    },
    weep({ now, s }) {
      S.room(now, { FY: 206 }); lamp(330, 192, now, 1, 1.2); mat(190, 254, 220, 1); const t = ramp(s, 0, 2.4); bride(216, 236, now, 8.5, 0.85); for (const d of [-9, 9]) S.tears(216 + d, 236, 254, now + d, 0.5 + 0.4 * t); sam(lerp(180, 146, ramp(s, 2, 4.4)), 238, 10, now); words(206, 230, 162, 232, now, BRIDE, 1, 9, 8);
    },
    told({ now, s }) {
      S.room(now, { FY: 206, door: 344, open: 1 }); mat(150, 254, 210, 1); const d = Math.min(7, 1 + Math.floor(cl(s / 3) * 7)); for (let n = 0; n < 7; n++) lamp(44 + n * 38, 190, now + n, n < d ? 1 : 0, 0.8); const q = ramp(s, 2.6, 3.8), m = ramp(s, 4.4, 6); sam(112, 238, 10, now); words(124, 232, 190, 232, now, HONEY, q, 9, 8); const x = lerp(202, 306, m); if (m < 0.1) S.tears(202, 246, 266, now, 1 - q); bride(x, 236, now); [[352, 220], [366, 236], [380, 222], [372, 252]].forEach(([u, v]) => dot(u, v, 5, FOE)); words(316, 230, 350, 226, now, HONEY, ramp(s, 6, 6.8), 6, 6); // 七盏灯，一天一盏
    },
    answer({ now, s }) {
      sky(0.35); S.dawn(0.95); const sy = lerp(128, 160, ramp(s, 0, 6)); haze(60, sy, 120, 70, 1, '255,180,110'); light(60, sy, 13, '255,206,130', 1); S.land(196); sam(76, 244, 10, now); spots(306, 246, 84, 20, 30, 5).forEach(([x, y]) => dot(x, y, 4.4, FOE)); words(240, 236, 92, 238, now, FOE, 1, 16, 10); secret(210, 168, 1.15, ramp(s, 0.4, 3), now);
    },
    heifer({ now, s }) {
      scene(0.35, 184); S.ground(196, '#3a2c2c'); const t = ramp(s, 0, 6), x = lerp(70, 256, t); for (let r = 0; r < 5; r++) for (let n = 0; n < 30; n++) { const u = L + n * 42 + (r % 2) * 18; seg(u, 206 + r * 9, u + 30, 206 + r * 9, WOOD, 0.35, 1); } for (const e of [-3, 3]) seg(L, 258 + e, x - 44, 258 + e, '236,190,140', 0.9, 1.6); shape([[L, 256], [0, 252, x - 46, 258], [0, 264, L, 262]]); fill('#1f1618'); for (let n = 0; n < 9; n++) { const u = -20 + n * 34; if (u < x - 50) { ell(u, 257, 4, 4); fill(`rgba(${HONEY},1)`); haze(u, 257, 16, 14, 0.8, HONEY); } } ox(x + 34, 258, 0.92, now * 4, 1); seg(x + 6, 232, x - 40, 250, WOOD, 1, 3); seg(x - 40, 252, x - 58, 222, WOOD, 1, 3); shape([[x - 46, 246], [x - 34, 250, x - 28, 262]]); ink('190,200,220', 1, 3); for (const [u, v] of [[-72, 236], [-86, 246], [-96, 230]]) dot(x + u, v, 5, FOE); sam(374, 216, 10, now); // 别人赶着他的小母牛，犁沟里翻出来的正是谜底
    },
    ashkelon({ now, s }) {
      sky(0.9); S.land(188); S.sea(190, 300, 60, now); tim(250, 214, 0.92, now, 0.8 - 0.5 * ramp(s, 2.4, 6)); const t = ramp(s, 0, 5.4), X = lerp(420, 96, t); S.glow(X, 40, now, 0.7 * ramp(s, 0, 1.4), 0.9); for (let n = 0; n < 30; n++) { const x = 104 + (n % 10) * 29 + (RND[n] - 0.5) * 12, y = 232 + Math.floor(n / 10) * 15 + (RND[n + 40] - 0.5) * 6, o = cl((x - X) / 24); if (o < 1) dot(x, y, 4.4, FOE, 1 - o); if (o > 0) gone(x, y, 4, FOE, o); } sam(X, 246, 11, now);
    },
    pay({ now, s }) {
      scene(0.15, 192); tim(330, 208, 0.5, now); spots(326, 242, 64, 18, 22, 2).forEach(([x, y]) => dot(x, y, 4.4, FOE)); const t = ramp(s, 0, 2.2); for (let c = 0; c < 6; c++) { const q = cl(t * 2 - c * 0.16); if (q > 0) fade(q, () => pile(124 + (c % 3) * 42, 246 + Math.floor(c / 3) * 26, 5, 0.95, 0)); } const m = ramp(s, 2.4, 5.6), P = curve([100, 240], [40, 262], [20, 220], [-24, 200]), [x, y] = P(m * 0.72); hill(-60, 120, 150, 204, '#22305a'); prints(P, m * 0.72, SAMSON, 1.1, 0.08); haze(x, y - 6, 60, 50, m, '255,120,60'); sam(x, y - 6, 10, now); // 衣服留下，人走了，光烧得发红
    },
    given({ now, s }) {
      scene(0.3, 192); hill(-40, 116, 170, 210, '#22305a'); S.ground(210, '#172241'); house(300, 220, 1.2, now, { lit: 0.8 }); sam(24, 168, 6, now); const t = ramp(s, 0.2, 3.8); one(306, 244, FOE, 9, 1, now); prints((u) => [lerp(180, lerp(196, 270, t), u), 260], 1, BRIDE, 1, 0.14); bride(lerp(196, 262, t), 250, now); spots(362, 252, 30, 12, 6, 2).forEach(([x, y]) => dot(x, y, 4, FOE)); haze(290, 246, 60, 40, 0.5 * t, BRIDE);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
