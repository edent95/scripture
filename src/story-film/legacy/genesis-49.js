// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 49 章故事版的画面：雅各临终，对十二个儿子一个一个地说话；一个儿子一样东西：水、刀、小狮子和杖、船、驴、蛇、追兵、饼、母鹿、泉边的枝子、狼。
// 光的说法（第 37 章起到书末一致）：雅各 大一点的橙金；约瑟 金，下面挂宰相的金链（同第 41 章起）；犹大 橙；便雅悯 淡绿；别的儿子 蓝白；仇敌与抢掠的人 红；君王 紫加窄额带；去世的人 = 只剩一圈。
// 上帝只画成没有轮廓的金光。诗里的动物都是比喻，所以那个儿子的光总在动物旁边，认得出说的是谁。
// 第 50 章也用的布景在 parting(K)：雅各的床和泥砖屋、十二个儿子、幔利对面的田和山洞、洞里的坟、长箱。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { LEAF, WOODC } from '../genesis-kit.js';
import { MUD, RED, SAND, STRAW, WOOD } from './exodus-1.js';
import { ISAAC, SARAH, abraham } from './genesis-17.js';
import { BENJ, JACOB, JUDAH } from './genesis-42.js';
import { LINEN, WINE, WINELINE, josephProps } from './genesis-39.js';

export const LEAH = '204,178,246';
const GRAPE = '#6a3a6e', GRAPELINE = '214,170,226';
/** 照这一章说话的先后：流便 西缅 利未 犹大 西布伦 以萨迦 但 迦得 亚设 拿弗他利 约瑟 便雅悯 */
export const SONC = [LAMP, LAMP, LAMP, JUDAH, LAMP, LAMP, LAMP, LAMP, LAMP, LAMP, GOLD, BENJ];
const RND = (() => { const r = seeded(4949); return Array.from({ length: 900 }, () => r()); })();
/** 围在床前的十二个位置（床在左边） */
export const ROUND = [[126, 214], [108, 228], [130, 236], [94, 212], [84, 238], [66, 224], [46, 240], [106, 248], [66, 250], [150, 248], [180, 248], [210, 248]];

export function parting(K) {
  const { g, at, ell, fill, ink, light, moon, palm, path, ring, seg, sky } = K, J = josephProps(K), A = abraham(K), { box, fade, glow, lamp, pot, quad, shape } = J;
  // ── 人 ──
  const jacob = (x, y, now, k = 1, a = 1) => { if (a <= 0.01) return; glow(x, y, 58 * k, 0.5 * a, JACOB); light(x, y, 7.8 * k * (1 + 0.04 * Math.sin(now * 1.6)), JACOB, a); ring(x, y, 14 * k, JACOB, 0.7 * a, 1.2); };
  /** 第 n 个儿子（照 SONC 的先后）。main 是这一刻说到的那一个：大一点，带光圈 */
  const son = (n, x, y, now, { k = 1, a = 1, main = 0 } = {}) => { if (a <= 0.01) return; const c = SONC[n], r = (main ? 6.4 : n === 10 ? 5 : 4.2) * k; if (main) glow(x, y, 42 * k, 0.45 * a, c); light(x, y, r * (1 + 0.05 * Math.sin(now * 2.1 + n)), c, a); if (n === 10) J.chain(x, y + 1, r * 1.9, a); else if (main) ring(x, y, r * 2, c, 0.8 * a, 1.2); };
  /** 灭了的光：只剩一圈，还带一点自己的颜色 */
  const rest = (x, y, c, r = 9, a = 1) => { ring(x, y, r, c, 0.95 * a, 1.4); ring(x, y, r + 5, c, 0.35 * a, 0.9); };

  // ── 雅各的屋子 ──
  /** 约瑟的木床（第 50 章），床头在左，床面是平的，毯子叠好放在床尾。床面中间在 (x, y - 44k)，约 150 宽 */
  const bed = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-64, 60]) { seg(e, -30, e, 0, WOOD, 1, 5); seg(e - 4, 0, e + 4, 0, SAND, 1, 2); } quad([[-74, -34], [70, -34], [70, -25], [-74, -25]], '#5e4430', '214,166,108', 1, 1.3); box(-80, -58, 8, 34, '#6e5038', '214,166,108', 1, 1.2);
    shape([[-70, -34], [-72, -42, -60, -44], [0, -46, 64, -42], [72, -40, 70, -34]]); g.closePath(); fill('#8d8468'); ink(SAND, 1, 1.1); box(-60, -46, 16, 4, '#7a5a3c', SAND, 1, 1); seg(-52, -46, -52, -56, WOOD, 1, 4); shape([[-66, -62], [-52, -51, -38, -62]]); ink(SAND, 1, 4.4); shape([[-65, -62], [-52, -52, -39, -62]]); ink(WOOD, 1, 2.4);
    for (const [v, c] of [[0, '#6a3a3a'], [1, '#7a4644'], [2, '#6a3a3a']]) { box(38, -47 - v * 4, 30, 4, c, STRAW, 1, 1); for (const u of [44, 60]) seg(u, -47 - v * 4, u, -43 - v * 4, '110,190,190', 0.85, 1.6); } });
  /** 雅各的屋子，夜里：和第 47、48 章同一间。门在左，门外有星；矮木床在右，床头一小截挡板，旁边方墩上一盏碗灯。床面是平的（y = 199），毯子叠好放在床尾 */
  const bedroom = (now, { warm = 1, out = 0, lit = 1 } = {}) => { J.room(now, { door: -1, warm }); for (const [x, y] of [[74, 112], [60, 104], [48, 126], [67, 138], [53, 152]]) { ell(x, y, 1, 1); fill(`rgba(${LAMP},${0.6 + 0.3 * Math.sin(now * 1.4 + x)})`); } if (out > 0.01) { const q = g.createLinearGradient(0, 92, 0, 208); q.addColorStop(0, `rgba(255,236,190,${0.85 * out})`); q.addColorStop(1, `rgba(255,210,130,${0.55 * out})`); box(38, 92, 44, 116, q); glow(60, 150, 130, 0.55 * out, GOLD); }
    glow(230, 184, 170, 0.22 * warm, JACOB); box(336, 198, 36, 36, '#4a3426', WOOD, 1, 1.2); lamp(354, 190, 1.1, now, lit); for (const e of [154, 296]) seg(e, 218, e, 236, WOOD, 1, 5); box(150, 199, 146, 7, '#6d6a80', LAMP, 0.9, 1.1); box(146, 206, 158, 12, '#5a4030', WOOD, 1, 1.5); box(296, 189, 8, 28, '#5a4030', WOOD, 1, 1.4); for (let v = 0; v < 3; v++) { box(156, 195 - v * 4, 32, 4, v % 2 ? '#7a4644' : '#6a3a3a', STRAW, 1, 1); for (const u of [162, 180]) seg(u, 195 - v * 4, u, 199 - v * 4, '110,190,190', 0.85, 1.6); } };

  // ── 麦比拉 ──
  /** 幔利对面的田：右边石山上一个洞口，左边几棵橡树。lit 洞里的光；bounds 田界的石头亮到几成 */
  const field = (now, { night = 0, lit = 0, bounds = 0 } = {}) => { night ? sky(1) : A.air(0.36, 200); J.far(150, 0.9); J.earth(156, '#33363a', '176,196,150', 0.6);
    shape([[196, 210], [212, 150, 244, 118], [262, 96, 300, 88], [350, 84, 392, 112], [470, 90, 560, 120], [680, 110, 860, 170], [860, 212], [520, 222, 196, 210]]); g.closePath(); fill('#4a4048'); ink(SAND, 1, 1.4); for (const p of [[[226, 200], [232, 160, 258, 130]], [[262, 122], [300, 104, 344, 108]], [[380, 200], [372, 160, 390, 128]], [[430, 190], [440, 140, 480, 122]], [[560, 200], [570, 160, 600, 132]], [[344, 128], [360, 136, 366, 156]], [[214, 206], [226, 190, 230, 176]]]) { shape(p); ink(SAND, 0.4, 0.9); }
    shape([[272, 208], [268, 168, 290, 152], [308, 142, 326, 154], [344, 170, 340, 208]]); g.closePath(); fill('#0a0c18'); ink(SAND, 1, 1.8); if (lit > 0.01) { g.save(); shape([[272, 208], [268, 168, 290, 152], [308, 142, 326, 154], [344, 170, 340, 208]]); g.closePath(); g.clip(); glow(306, 196, 60, 0.95 * lit, GOLD); g.restore(); glow(306, 190, 80, 0.4 * lit, GOLD); }
    A.oak(52, 196, 112, now, 0); A.oak(128, 184, 78, now, 1); A.oak(-70, 200, 120, now, 2); A.oak(-210, 190, 96, now, 0);
    // 田：一垄一垄，四周一圈界石
    const E = [[96, 220], [330, 220], [386, 268], [48, 268]]; quad(E, '#463d30', null); for (let n = 1; n < 6; n++) seg(lerp(96, 48, n / 6), lerp(220, 268, n / 6), lerp(330, 386, n / 6), lerp(220, 268, n / 6), STRAW, 0.4, 1); const S = []; for (let e = 0; e < 4; e++) for (let q = 0; q < [7, 2, 8, 2][e]; q++) { const [a, b] = [E[e], E[(e + 1) % 4]], t = q / [7, 2, 8, 2][e]; S.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t)]); } S.forEach(([x, y], n) => { const on = cl(bounds * S.length - n), z = lerp(1.05, 1.5, (y - 220) / 48); if (on > 0) glow(x, y - 4, 13, 0.6 * on, GOLD); const f = n % 2 ? -1 : 1, P = (u, v) => [x + u * f * z, y + v * z]; quad([P(-12, 1), P(-9, -7), P(-2, -11), P(8, -8), P(11, 1)], '#5a5468', on > 0.5 ? GOLD : PALE, 0.9, 1.1); seg(...P(-2, -11), ...P(1, -3), PALE, 0.5, 0.8); seg(...P(1, -3), ...P(8, -8), PALE, 0.4, 0.8); }); };
  /** 洞里：石头凿出的一排石台，石台空着，上面一圈光，下面一盏小灯。seats = [x, 颜色, 几成亮] */
  const PLACES = [[56, GOLD], [104, SARAH], [168, ISAAC], [216, SARAH], [280, LEAH], [330, JACOB]];
  const tomb = (now, { on = 1, last = 0, wait = 0 } = {}) => { g.fillStyle = '#17131d'; g.fillRect(L - 300, -400, R - L + 600, 1100);
    for (let n = 0; n < 9; n++) { const y = 26 + n * 20; shape([[L, y + Math.sin(n * 2) * 8], [-120, y - 12 + n, 60, y + Math.sin(n) * 9], [220, y + 14 - n * 2, 420, y - 4], [620, y - 12, R, y + 6]]); ink(SAND, 0.16, 0.9); } shape([[L - 300, -400], [L - 300, 60], [-140, 70, 10, 44], [120, 22, 206, 26], [300, 30, 396, 52], [560, 76, R + 300, 58], [R + 300, -400]]); g.closePath(); fill('#0b0912'); ink(SAND, 0.8, 1.4);
    g.fillStyle = '#2a222a'; g.fillRect(L - 300, 214, R - L + 600, 600); for (let n = 0; n < 6; n++) seg(L, 214 + n * (6 + n), R, 214 + n * (6 + n), SAND, n ? 0.14 : 0.8, n ? 0.7 : 1.2);
    for (const [a, b] of [[-700, -20], [22, 138], [146, 250], [256, 378], [420, 1100]]) { box(a, 184, b - a, 30, '#43363c', SAND, 0.95, 1.3); for (let x = Math.max(a, L) + 12; x < Math.min(b, R) - 8; x += 19) seg(x, 194 + (x % 3) * 4, x + 9, 193 + (x % 3) * 4, SAND, 0.3, 0.8); }
    PLACES.forEach(([x, c], n) => { const a = n < 5 ? ramp(on, n * 0.16, n * 0.16 + 0.2) : last; if (n < 5 || last > 0.01) { glow(x, 146, 46, 0.4 * a, c); rest(x, 146, c, 9, a); lamp(x, 206, 0.42, now + n, a); } });
    if (wait > 0.01) { for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU; g.beginPath(); g.arc(330, 146, 10, t, t + 0.3); ink(JACOB, 0.95 * wait, 1.3); } glow(330, 180, 40, 0.3 * wait, JACOB); } };

  // ── 长箱 ──
  /** 木头的长箱：平盖、直角、没有任何画像。底边中间在 (x, y)，约 124 宽 36 高。lid 盖子抬起多少；poles 穿不穿抬杠 */
  const coffer = (x, y, k, { lid = 0, poles = 0, a = 1 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); if (poles) for (const v of [-9]) { seg(-88, v, 88, v, WOOD, 1, 4.4); seg(-88, v - 1, 88, v - 1, SAND, 0.9, 1); } for (const e of [-52, 52]) box(e - 6, -5, 12, 5, '#3c2a20', WOOD, 1, 1); box(-62, -31, 124, 27, '#6a4a30', '236,196,134', 1, 1.5); for (const v of [-22, -13]) seg(-60, v, 60, v, '56,36,24', 0.9, 1); for (const u of [-31, 0, 31]) seg(u, -30, u, -5, '56,36,24', 0.7, 0.9); for (const e of [-58, 58]) for (const v of [-27, -17, -8]) { ell(e, v, 1.1, 1.1); fill('#38241a'); }
    const h = -31 - lid * 26; if (lid > 0.02) quad([[-60, -31], [60, -31], [54, -35], [-54, -35]], '#120c10', '236,196,134', 0.8, 1); at(0, h, 0, () => { quad([[-66, 0], [66, 0], [66, -6], [-66, -6]], '#7c5a3a', '236,196,134', 1, 1.4); quad([[-66, -6], [66, -6], [58, -11], [-58, -11]], '#8a6644', '236,196,134', 1, 1.2); }); }));
  return { ...A, ...J, A, J, bed, bedroom, coffer, field, jacob, PLACES, rest, son, tomb };
}

export const BEATS = [
  { at: '他叫了他的儿子们来', set: 'bed', dur: 7, p: { on: 1 } },
  { at: '十二个儿子围过来听', set: 'tribes', dur: 7.5, p: { on: 1 } },
  { at: '你是我的长子', set: 'reuben', dur: 6, p: { on: 1 } },
  { at: '像水一样翻腾不定', set: 'reuben', dur: 7, p: { on: 1, fall: 1 } },
  { at: '他们的刀是行凶的器具', set: 'swords', dur: 7, p: { on: 1 } },
  { at: '把他们打散在以色列中间', set: 'scatter', dur: 7.5, p: { on: 1 } },
  { at: '你的兄弟们要称赞你', set: 'praise', dur: 7, p: { on: 1 } },
  { at: '犹大是一头小狮子', set: 'lion', dur: 7.5, p: { on: 1 } },
  { at: '权杖不会离开犹大', set: 'staff', dur: 7.5, p: { on: 1 } },
  { at: '把驴驹拴在葡萄树上', set: 'vine', dur: 7.5, p: { on: 1 } },
  { at: '船只停靠的岸', set: 'harbor', dur: 7.5, p: { on: 1 } },
  { at: '骨架粗壮的驴', set: 'load', dur: 6.5, p: { on: 1 } },
  { at: '弯下肩膀来扛重担', set: 'load', dur: 7, p: { on: 1, up: 1 } },
  { at: '大路上的蛇', set: 'snake', dur: 7, p: { on: 1 } },
  { at: '我等候你的拯救', set: 'wait', dur: 7.5, p: { on: 1 } },
  { at: '要被一队抢掠的人袭击', set: 'raid', dur: 7.5, p: { on: 1 } },
  { at: '亚设的粮食肥美', set: 'bread', dur: 7, p: { on: 1 } },
  { at: '一只放开了的母鹿', set: 'doe', dur: 7, p: { on: 1 } },
  { at: '一根多结果子的枝子', set: 'bough', dur: 7.5, p: { on: 1 } },
  { at: '弓箭手苦苦地害他', set: 'bough', dur: 7, p: { on: 1, shot: 1 } },
  { at: '有上面天上的福', set: 'bless', dur: 7.5, p: { on: 1 } },
  { at: '一只撕咬的狼', set: 'wolf', dur: 8, p: { on: 1 } },
  { at: '以色列的十二个支派', set: 'twelve', dur: 7.5, p: { on: 1 } },
  { at: '麦比拉那块田里的洞', set: 'field', dur: 7.5, p: { on: 1 } },
  { at: '我也把利亚葬在了那里', set: 'tomb', dur: 7.5, p: { on: 1 } },
  { at: '把脚收回床上', set: 'end', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.reuben = { on: 0, fall: 0 }; START.load = { on: 0, up: 0 }; START.bough = { on: 0, shot: 0 };

const sets = (K) => {
  const { g, at, ell, fill, hills, horse, ink, light, path, ring, seg, sky, water } = K;
  const T = parting(K), { A, J, bed, bedroom, box, curve, donkey, earth, fade, far, field, glory, glow, haze, jacob, lamp, loaves, longTent: _x, pot, prints, quad, rest, rock, say, shape, sheep, shrub, snake, son, sun, tomb } = T;
  const tent = (x, y, z, a = 1, lit = 1) => A.tent(x, y, z, a, lit), folk = (x, y, r = 2.4, a = 1, c = LAMP) => light(x, y, r, c, a);

  // ── 动物 ──
  /** 狮子，头朝右。约 150 宽 90 高。up 站着走，不写就是卧着；t 脚步 */
  const lionDown = (x, y, k, now, up = 0, t = 0) => at(x, y, 0, () => { g.scale(k, k); const F = '#7a5a34', E = '255,226,158'; if (up) { g.translate(0, -26); for (const [lx, ph, o] of [[-40, 0, 0], [16, 2.6, 0], [-50, 1.6, 1], [26, 4, 1]]) { const w = Math.sin(t + ph) * 11; for (const [c, q] of [[E, 13], [o ? '134,100,58' : '100,72,42', 10]]) { shape([[lx, -12], [lx + (lx < 0 ? -5 : 2) + w * 0.4, 6, lx + w, 24]]); ink(c, 1, q); } } }
    shape([[-58, -8], [-82, 2, -96, -8], [-104, -14, -100, -24 + Math.sin(now * 1.6) * 4]]); ink(E, 1, 2.6); ell(-100, -28 + Math.sin(now * 1.6) * 4, 5, 7, 0.2); fill('#4a3018'); ink(E, 1, 1);
    shape([[-62, -2], [-72, -34, -46, -46], [-10, -52, 22, -60], [44, -40, 34, -2]]); g.closePath(); fill(F); ink(E, 1, 1.6); if (!up) { ell(-42, -20, 24, 20); fill('#86643a'); ink(E, 0.9, 1.3); shape([[-52, -4], [-30, -10, -10, -7], [0, -5, -2, 0], [-26, 2, -54, 0]]); g.closePath(); fill('#86643a'); ink(E, 1, 1.3); }
    if (!up) for (const d of [8, 0]) { shape([[14 + d, -18], [36 + d, -16, 66 + d, -12 + d * 0.2], [80 + d, -10, 78 + d, 0], [50, 2, 18 + d, 0]]); g.closePath(); fill(d ? '#6a4c2a' : F); ink(E, 1, 1.4); for (const u of [66, 71]) seg(u + d, -4, u + d + 1, 0, E, 0.8, 1); }
    const X = 34, Y = -58; for (const [r, c, m] of [[33, '#4a3018', 24], [25, '#6a4622', 19]]) for (let n = 0; n < m; n++) { const t = (n / m) * TAU + 0.1, q = r + Math.sin(now * 1.2 + n) * 1.1, V = (a, b) => [X + Math.cos(t + a) * b, Y + Math.sin(t + a) * b]; const [a, b, c1, d, e] = [V(-0.2, 10), V(-0.16, q * 0.8), V(0.12, q), V(0.26, q * 0.7), V(0.3, 10)]; shape([a, [...b, ...c1], [...d, ...e]]); g.closePath(); fill(c); ink(GOLD, 0.85, 0.9); }
    shape([[26, -68], [36, -76, 48, -70], [52, -64, 62, -60], [66, -54, 60, -49], [52, -44, 40, -44], [26, -48, 26, -68]]); g.closePath(); fill('#94703f'); ink(E, 1, 1.4); ell(31, -72, 4.4, 4.4); fill('#94703f'); ink(E, 1, 1.1); ell(48, -63, 1.6, 1.4); fill('#160e0a'); shape([[58, -61], [64, -60, 62, -56]]); g.closePath(); fill('#160e0a'); shape([[61, -54], [54, -50, 48, -52]]); ink('60,36,20', 1, 1.2); });
  /** 卧着的驴，头朝右；骨架粗 */
  const donkeyDown = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); const B = '#56566e', E = '224,222,240', t = Math.sin(now * 1.3) * 1.4; shape([[-34, -16], [-46, -10, -44, -2]]); ink(E, 1, 1.8); ell(-44, 0, 3.4, 2.4); fill(`rgb(${E})`);
    shape([[-38, -4], [-44, -24, -28, -31], [-4, -37, 16, -31], [24, -36, 33, -50], [40, -59, 48, -57 + t * 0.4], [57, -50, 63, -38], [65, -31, 57, -31], [48, -34, 43, -39], [42, -22, 34, -4], [0, 3, -38, -4]]); g.closePath(); fill(B); ink(E, 1, 1.7); shape([[-34, -6], [-22, -20, -6, -8], [2, -2, -4, 1], [-22, 3, -36, 0]]); g.closePath(); fill('#626280'); ink(E, 0.95, 1.3); shape([[14, -12], [30, -18, 44, -8], [52, -2, 44, 1], [30, 2, 16, 0]]); g.closePath(); fill('#626280'); ink(E, 0.95, 1.3);
    for (const [a, b] of [[36, 32], [42, 38]]) { shape([[a, -56], [b - 3, -70, b + 1 + t, -80], [b + 9, -70, a + 6, -57]]); g.closePath(); fill(B); ink(E, 1, 1.4); } for (let n = 0; n < 7; n++) seg(18 + n * 2.6, -35 - n * 2.6, 14 + n * 2.6, -40 - n * 2.6, E, 0.9, 1.5); ell(49, -49, 1.5, 1.5); fill('#0a1022'); });
  /** 母鹿（没有角），正跳起来，头朝右 */
  const doe = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); const B = '#8a6844', E = '255,232,190'; for (const [a, b, c, d, e, f, o] of [[-22, 4, -44, 10, -62, 26, 0.6], [22, 0, 44, 6, 58, -4, 0.6], [-26, 0, -50, 4, -70, 16, 1], [26, 2, 50, 12, 66, 4, 1]]) { shape([[a, b], [c, d, e, f]]); ink(E, o, 4); shape([[a, b], [c, d, e, f]]); ink('112,82,54', 1, 2); }
    shape([[-31, -7], [-42, -18, -36, -20], [-30, -18, -28, -10]]); g.closePath(); fill('#efe4cc'); ink(E, 1, 1.1); shape([[-32, -4], [-34, -16, -20, -17], [4, -18, 20, -14], [28, -24, 34, -40], [38, -48, 45, -47], [54, -44, 60, -37], [59, -32, 51, -33], [45, -34, 43, -28], [40, -8, 28, 4], [10, 12, -14, 6], [-28, 8, -32, -4]]); g.closePath(); fill(B); ink(E, 1, 1.5); for (const [a, r] of [[38, -0.9], [43, -0.4]]) at(a, -46, r, () => { shape([[-3, 0], [-6, -12, 0, -19], [6, -12, 3, 0]]); g.closePath(); fill(B); ink(E, 1, 1.2); }); ell(49, -41, 1.5, 1.5); fill('#160e0a'); ell(58, -36, 1.4, 1.2); fill('#160e0a'); for (let n = 0; n < 12; n++) { ell(-22 + (n % 6) * 7, -11 + (n > 5 ? 7 : 0) + (n % 2) * 2, 1.4, 1.1); fill('rgba(255,240,210,0.85)'); } });
  /** 狼，头朝右。run 跑几成；carry 嘴里叼着的包 */
  const wolf = (x, y, k, t, run = 1, head = 0) => at(x, y, 0, () => { g.scale(k, k); const B = '#4c556e', E = '214,226,244'; for (const [lx, ph, o] of [[-24, 0, 0.6], [18, 2.6, 0.6], [-29, 0.8, 1], [24, 3.4, 1]]) { const w = Math.sin(t + ph) * 13 * run; shape([[lx, -26], [lx + (lx < 0 ? -5 : 2) + w * 0.4, -14, lx + w, 0]]); ink(E, o, 5); shape([[lx, -26], [lx + (lx < 0 ? -5 : 2) + w * 0.4, -14, lx + w, -1]]); ink('76,85,110', 1, 2.8); seg(lx + w, 0, lx + w + 5, 0, E, o, 2.4); }
    shape([[-33, -40], [-48, -44, -62, -32], [-74, -22, -80, -24], [-70, -12, -54, -18], [-42, -24, -32, -28]]); g.closePath(); fill(B); ink(E, 1, 1.4); shape([[-36, -34], [-36, -46, -20, -46], [4, -48, 22, -46], [34, -44, 36, -30], [30, -18, 14, -22], [-8, -22, -20, -25], [-34, -20, -36, -34]]); g.closePath(); fill(B); ink(E, 1, 1.6);
    at(24, -42, head, () => { shape([[-12, 14], [-10, -6, 6, -16], [8, -27, 12, -31], [15, -24, 17, -18], [20, -24, 23, -28], [25, -20, 25, -15], [36, -12, 47, -5], [48, -1, 45, 1], [34, 3, 26, 3], [16, 8, 10, 18]]); g.closePath(); fill(B); ink(E, 1, 1.5); path([[45, 1], [34, -1.4], [26, 0]]); ink(E, 0.9, 1); ell(46, -4, 2, 1.7); fill('#0a0c16'); ell(27, -10, 1.6, 1.2); fill('#ffe29e'); for (const [u, v] of [[-6, 4], [-1, 8], [4, 12]]) seg(u, v, u + 5, v + 5, E, 0.6, 1); }); for (let n = 0; n < 9; n++) seg(-26 + n * 6.4, -44, -29 + n * 6.4, -38, E, 0.5, 0.9); });
  /** 一把青铜短剑，刃朝上，柄在 (x, y) */
  const dagger = (x, y, k, rot) => at(x, y, rot, () => { g.scale(k, k); shape([[-8, -14], [-13, -42, -7, -76], [-3, -92, 0, -104], [3, -92, 7, -76], [13, -42, 8, -14]]); g.closePath(); fill('#b9824a'); ink('255,226,180', 1, 1.8); shape([[-3, -16], [-4, -50, 0, -94], [4, -50, 3, -16]]); ink('255,236,200', 0.8, 1.1); shape([[-9, -12], [-9, -20, 0, -20], [9, -20, 9, -12], [6, -6, 0, -6], [-6, -6, -9, -12]]); g.closePath(); fill('#4a3224'); ink(WOODC, 1, 1.3); for (const u of [-5, 0, 5]) { ell(u, -13 - (u ? 0 : 2), 1.4, 1.4); fill('#ffe2b4'); } g.beginPath(); g.roundRect(-4.6, -9, 9.2, 24, 3); fill('#4a3224'); ink(WOODC, 1, 1.3); for (let v = -4; v < 13; v += 4) seg(-4, v, 4, v + 2, WOODC, 0.8, 1); ell(0, 18, 8, 4.6); fill('#d8c8a4'); ink('255,244,220', 1, 1.2); });
  /** 掌权的杖：长木杆，上头一段铜的圆棱头 */
  const mace = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); seg(0, 0, 0, -118, '120,78,40', 1, 6); seg(0, 0, 0, -118, '255,214,128', 1, 2.6); for (const v of [-24, -52, -80, -108]) seg(-4, v, 4, v, GOLD, 1, 2.4); shape([[-8, -118], [-13, -128, -8, -138], [0, -146, 8, -138], [13, -128, 8, -118]]); g.closePath(); fill('#d8a848'); ink('255,240,200', 1, 1.6); for (const u of [-4, 0, 4]) shape([[u, -119], [u * 2, -128, u, -139]]), ink('112,76,30', 0.9, 1); }));
  /** 青铜时代迦南的货船：弯弯的船身，两头立着直柱，一面方帆上下各一根横杆。原点在吃水线中间，约 130 宽。sail 帆张开几成 */
  const hulk = (x, y, k, sail) => at(x, y, 0, () => { g.scale(k, k); seg(0, -8, 0, -84, WOODC, 1, 3); for (const e of [-1, 1]) seg(e * 58, -22, 0, -82, PALE, 0.55, 0.9); const h = lerp(6, 44, sail); shape([[-40, -78], [0, -82, 40, -78], [44, -78 + h / 2, 40, -78 + h], [0, -72 + h, -40, -78 + h], [-34, -78 + h / 2, -40, -78]]); g.closePath(); fill('#8d8468'); ink(LINEN, 1, 1.2); if (sail > 0.3) for (let n = -3; n <= 3; n++) seg(n * 11, -78, n * 11, -76 + h, '96,80,64', 0.6, 0.9); else for (let n = -3; n <= 3; n++) seg(n * 11, -80, n * 11 + 1, -71, STRAW, 1, 1.4); shape([[-44, -78], [0, -83, 44, -78]]); ink(WOODC, 1, 2.6); shape([[-44, -78 + h], [0, -73 + h, 44, -78 + h]]); ink(WOODC, 1, 2.2); pot(-30, -7, 15); pot(-20, -7, 13); K.bale(24, -6, 18, 11, 1);
    shape([[-64, -20], [-50, 14, -24, 15], [24, 15], [50, 14, 64, -20], [40, -7, 0, -7], [-40, -7, -64, -20]]); g.closePath(); fill('#4a3428'); ink('236,196,134', 1, 1.6); for (const v of [0, 7]) { shape([[-52 + v, -8 + v], [0, 1 + v, 52 - v, -8 + v]]); ink(WOODC, 0.7, 1); } for (const e of [-1, 1]) seg(e * 63, -18, e * 65, -38, '236,196,134', 1, 4); seg(-48, -16, -62, 18, WOODC, 1, 2.4); });
  /** 石榴，(x, y) 是果子中间 */
  const pome = (x, y, r) => { path([[x - r * 0.5, y + r * 0.8], [x - r * 0.6, y + r * 1.6], [x, y + r * 1.25], [x + r * 0.6, y + r * 1.6], [x + r * 0.5, y + r * 0.8]]); g.closePath(); fill('#9a3a36'); ink('255,190,160', 1, 1); ell(x, y, r, r); fill('#a83e3a'); ink('255,190,160', 1, 1.2); };
  /** 一串葡萄 */
  const grapes = (x, y, k, a = 1) => fade(a, () => { for (let r = 0; r < 5; r++) for (let c = 0; c < 5 - r; c++) { ell(x + (c - (4 - r) / 2) * 5.4 * k, y + r * 5 * k, 3.1 * k, 3.1 * k); fill(GRAPE); ink(GRAPELINE, 1, 0.8); } });
  const vineLeaf = (x, y, k, t) => at(x, y, t, () => { g.scale(k, k); shape([[0, 6], [-9, 6, -10, -1], [-6, -4, -9, -9], [-3, -9, 0, -13], [3, -9, 9, -9], [6, -4, 10, -1], [9, 6, 0, 6]]); g.closePath(); fill('#23504a'); ink(LEAF, 1, 1.2); seg(0, 5, 0, -8, LEAF, 0.6, 0.8); });
  const arrow = (x, y, rot, k = 1) => at(x, y, rot, () => { g.scale(k, k); seg(-26, 0, 0, 0, WOOD, 1, 1.8); path([[-2, -3.4], [7, 0], [-2, 3.4]]); g.closePath(); fill('#d8c8a4'); ink(LINEN, 1, 0.8); for (const u of [-26, -23, -20]) { seg(u, 0, u - 4, -4, LAMP, 1, 1); seg(u, 0, u - 4, 4, LAMP, 1, 1); } });
  const bow = (x, y, k, dir = 1, pull = 0, c = '236,196,134') => at(x, y, 0, () => { g.scale(k * dir, k); shape([[-4, -26], [4, -22, 7, -8], [9, 0, 7, 8], [4, 22, -4, 26]]); ink(c, 1, 2.8); path([[-4, -26], [-4 - pull * 11, 0], [-4, 26]]); ink(LINEN, 0.95, 1); });
  /** 石头垒的矮圈，里面有羊 */
  const fold = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); const W = (a0, a1) => { const N = 12; for (let n = 0; n <= N; n++) { const t = lerp(a0, a1, n / N), X = Math.cos(t) * 54, Y = Math.sin(t) * 17; shape([[X - 7, Y], [X - 8, Y - 11, X, Y - 12], [X + 8, Y - 11, X + 7, Y]]); g.closePath(); fill(n % 2 ? '#57506a' : '#4a4458'); ink(PALE, 0.95, 1); } }; W(Math.PI, TAU); sheep(-20, 4, 0.72, 0, 0.2 + 0.2 * Math.sin(now)); sheep(14, 0, 0.72, 0, 0); sheep(0, 10, 0.72, 0, 1); W(Math.PI, 0); });
  const hillside = (y, c = '#2f3a3a', day = 0.4) => { A.air(day, y + 40); hills(y, L, R, 0.9); earth(y, c, '170,196,160', 0.55); };
  /** 一条平顺的路：给几个点，取 t 处 */
  const along = (P) => (t) => { const m = cl(t) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(m)), f = m - i; return [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)]; };

  return {
    bed({ s, now }) {
      // 雅各坐在床边；门外一个一个走进来，在床前围成一圈
      bedroom(now, { warm: 0.9 }); jacob(228, 184, now, 1.15); say(216, 180, Math.PI + 0.35, now, JACOB, 1, 64, 20, 0.45);
      ROUND.forEach(([x, y], n) => { const t = ramp(s, 0.1 + n * 0.32, 2.4 + n * 0.36), Q = curve([60, 200], [62, 226], [lerp(66, x, 0.5), y + 4], [x, y]); if (t > 0.01) son(n, ...Q(t), now, { a: cl(t * 6), k: 1.05 }); });
    },
    tribes({ s, now }) {
      // 从父亲这里散开十二条脚印，每条尽头，一个儿子身边长出一片帐篷和人
      const k = lerp(ramp(s, 0, 6.4), Math.min(1, s / 6.4), 0.6); hillside(118, '#2c343c', 0.2); const S = [[40, 150], [106, 142], [172, 150], [238, 142], [304, 150], [366, 144], [28, 194], [92, 188], [316, 188], [376, 196], [58, 240], [344, 240]];
      S.forEach(([x, y], n) => { const t = ramp(k, n * 0.03, 0.45 + n * 0.03), m = ramp(k, 0.42 + n * 0.03, 0.72 + n * 0.03), z = lerp(0.42, 0.74, (y - 140) / 100), P = (q) => [lerp(200, x, q), lerp(238, y + 6, q)]; prints(P, t * 0.96, SONC[n], 1, 0.07, 0.1); if (m > 0.01) { tent(x - 24 * z, y - 7 * z, z, m); tent(x + 26 * z, y - 9 * z, z * 0.9, m); for (let q = 0; q < 9; q++) folk(x + (RND[n * 9 + q] - 0.5) * 64 * z, y + 5 + RND[n * 9 + q + 120] * 12 * z, 1.8, m, SONC[n]); } const [a, b] = P(t); son(n, a, b - 6, now, { k: 0.95 }); });
      jacob(200, 226, now, 1.15);
    },
    reuben({ s, now, p }) {
      // 一长条岩岸，流便站在水边最高的那一段，十一个兄弟在后面低一点的地方；水滚起来，把他从岸上冲进水里
      const w = p.fall, B = lerp(238, 196, w); sky(1); far(168, 0.7); glow(226, 124, 130, 0.4 * (1 - w), LAMP);
      water(0, 2, 0.05 + 0.3 * w, B - 16); shape([[L - 300, 700], [L - 300, 196], [-300, 178, -180, 190], [-90, 196, -30, 184], [24, 180, 60, 172], [96, 170, 112, 158], [134, 148, 170, 148], [214, 144, 246, 150], [262, 152, 266, 168], [288, 172, 296, 188], [330, 194, 342, 214], [380, 226, 420, 300], [420, 700]]); g.closePath(); fill('#3a3a58'); ink(PALE, 1, 1.6); for (const q of [[[-60, 202], [20, 192, 88, 190]], [[120, 172], [170, 162, 238, 168]], [[60, 206], [150, 188, 262, 194]], [[-240, 206], [-160, 200, -100, 210]], [[266, 168], [252, 176, 256, 186]], [[112, 158], [104, 168, 108, 178]]]) { shape(q); ink(PALE, 0.35, 1); }
      const Q = curve([226, 132], [286, 122], [296, 190], [350, 208]), t = ramp(w, 0.3, 0.95), [x, y] = Q(t);
      const O = [[96, 158], [76, 164], [56, 166], [36, 172], [16, 172], [-6, 176], [86, 176], [62, 180], [40, 184], [-30, 178], [16, 186]]; O.forEach(([a, b], n) => son(n + 1, a, b, now, { k: 0.9 }));
      if (w < 0.02) for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU; seg(226 + Math.cos(a) * 24, 132 + Math.sin(a) * 24, 226 + Math.cos(a) * (n % 2 ? 32 : 38), 132 + Math.sin(a) * (n % 2 ? 32 : 38), LAMP, 0.7 * p.on, 1.1); }
      water(3, 9, 0.06 + 0.72 * w, B - 6); if (w > 0.05) for (let n = 0; n < 26; n++) { const u = (now * 0.6 + RND[n]) % 1, X = 60 + RND[n + 30] * 300, Y = 236 + RND[n + 60] * 30 - Math.sin(Math.PI * u) * 42 * w; ell(X, Y, 1.5, 2.2); fill(`rgba(${LAMP},${0.8 * w * (1 - u)})`); }
      son(0, x, y + (t > 0.9 ? Math.sin(now * 2.6) * 6 : 0), now, { main: 1, k: lerp(1.6, 1, w) });
    },
    swords({ s, now }) {
      // 两兄弟各举起一把青铜短剑，并排立着，四周发红；雅各转身走开
      const k = ramp(s, 0.2, 2.6), m = ramp(s, 2.6, 6.4); sky(0.8); far(170, 0.6); earth(180, '#33232e', RED, 0.45); glow(140, 130, 190, 0.55 * k, RED); for (const [x, y] of [[-90, 206], [470, 208], [-200, 230], [560, 232]]) rock(x, y, 46, 22);
      dagger(lerp(40, 96, k), lerp(236, 182, k), 1.15, lerp(0.9, 0.16, k)); dagger(lerp(240, 190, k), lerp(236, 182, k), 1.15, lerp(1.1, 0.3, k)); son(1, lerp(20, 88, k), 216, now, { main: 1, k: 1.1 }); son(2, lerp(270, 200, k), 216, now, { main: 1, k: 1.1 });
      const x = lerp(272, 362, m); prints((t) => [lerp(262, x, t), 246], m, JACOB, 1.2, 0.12); jacob(x, 226, now, 1.1);
    },
    scatter({ s, now }) {
      // 两点光碎成许多小点，东一点西一点落进别人的帐篷中间
      const k = ramp(s, 1.2, 5.6); hillside(128, '#2c3036', 0.18); const Tn = []; for (let r = 0; r < 4; r++) for (let n = -6; n < 13; n++) { const z = 0.55 + r * 0.16; Tn.push([20 + n * 62 + (r % 2) * 30 + (RND[r * 20 + n + 6] - 0.5) * 14, 152 + r * 31, z]); } for (const [x, y, z] of Tn) tent(x, y, z, 1, 1);
      glow(200, 190, 70, 0.7 * (1 - k), RED); Tn.filter(([x]) => x > -300 && x < 700).forEach(([x, y, z], n) => { const e = n % 2 ? 1 : -1, X = x + 26 * z, Y = y + 5, t = ramp(k, RND[n] * 0.3, 0.55 + RND[n] * 0.45), q = Math.sin(Math.PI * t) * 44; const px = lerp(200 + e * 26, X, t), py = lerp(196, Y, t) - q; if (t > 0.02) folk(px, py, 3.2, 1); if (t > 0.05 && t < 0.98) seg(px, py, lerp(200 + e * 26, X, t - 0.05), lerp(196, Y, t - 0.05) - Math.sin(Math.PI * (t - 0.05)) * 44, LAMP, 0.6, 1.2); });
      for (const n of [1, 2]) { const x = n === 1 ? 174 : 226; if (k < 0.7) son(n, x, 196, now, { main: 1, k: 1.3 * (1 - k * 0.8), a: 1 - ramp(k, 0.4, 0.7) }); if (k > 0.5) ring(x, 196, 11, PALE, 0.5 * ramp(k, 0.5, 0.8), 1); }
    },
    praise({ s, now }) {
      // 犹大在中间，十一个兄弟从站着到伏在地上，光朝他聚过来
      const k = ramp(s, 1.4, 5.2); hillside(140, '#33363a', 0.32); glow(200, 176, 190, 0.2 + 0.35 * k, JUDAH);
      const P0 = [[52, 214], [84, 240], [124, 256], [168, 264], [214, 266], [258, 260], [300, 248], [336, 226], [96, 204], [312, 202], [356, 252]], id = [0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11]; P0.forEach(([x, y], n) => { const t = ramp(k, n * 0.05, 0.5 + n * 0.05), c = SONC[id[n]]; const a = Math.atan2(186 - y, 200 - x); for (let q = 0; q < 2; q++) { const u = (now * 0.24 + q / 2 + n * 0.1) % 1; g.beginPath(); g.arc(x, y - 8, 12 + u * 34, a - 0.36, a + 0.36); ink(c, 0.8 * Math.sin(Math.PI * u) * ramp(s, 0.2, 1) * (1 - t), 1.5); } g.save(); g.translate(x, lerp(y - 14, y - 2, t)); g.scale(1 + 0.2 * t, 1 - 0.3 * t); son(id[n], 0, 0, now, { k: 1.15 }); g.restore(); });
      son(3, 200, 194, now, { main: 1, k: 1.8 });
    },
    lion({ s, now }) {
      // 小狮子上了山崖，卧下来；红光想围上来，走到半路又退回去
      const t = ramp(s, 2.6, 4.6) - ramp(s, 4.8, 6.8) * 0.9; sky(1); far(160, 0.8); earth(196, '#2b2a38', PALE, 0.5); glow(196, 140, 190, 0.32, JUDAH); shape([[50, 300], [70, 226, 92, 196], [120, 178, 200, 180], [290, 178, 314, 196], [336, 226, 356, 300]]); g.closePath(); fill('#5a4a44'); ink(SAND, 1, 1.7); for (const q of [[[110, 196], [104, 230, 96, 262]], [[180, 190], [176, 220, 186, 256]], [[262, 192], [270, 226, 262, 260]], [[306, 206], [314, 230, 318, 262]]]) { shape(q); ink(SAND, 0.35, 1); }
      { const m = Math.min(1, s / 2.4), [a, b] = along([[-30, 262], [46, 250], [96, 196], [180, 184]])(m); if (m < 1) lionDown(a, b, 1.05, now, 1, s * 6); else lionDown(180, 184 - (1 - ramp(s, 2.4, 2.9)) * 18, 1.08, now); } son(3, 302, 170, now, { main: 1, k: 1.05 });
      [[-10, 236], [18, 254], [40, 236], [-40, 252], [410, 236], [384, 254], [362, 238], [438, 252]].forEach(([x, y], n) => { const e = x < 200 ? 1 : -1; folk(x + e * 34 * t, y - 10 * t, 4, 1, RED); });
    },
    staff({ s, now }) {
      // 杖立在犹大面前，一动不动；四方的人一队一队走来，到跟前就低下去
      const k = ramp(s, 0.2, 6.4); hillside(126, '#33343c', 0.34); glow(200, 130, 170, 0.24 + 0.3 * k, GOLD); for (const [x, y] of [[-120, 142], [470, 142], [600, 150], [-250, 150]]) J.house(x, y, 40, 22, 0.8, '#44394a');
      const W = [[[-20, 134], [40, 150], [70, 178], [120, 214]], [[30, 292], [60, 270], [100, 256], [146, 244]], [[420, 134], [366, 152], [330, 180], [280, 214]], [[372, 292], [344, 270], [300, 256], [256, 244]]], C = [LAMP, J.EGYPT ?? '112,212,216', '246,160,92', '206,186,246']; W.forEach((w, m) => { const P = along(w); for (let n = 0; n < 13; n++) { const u = k * 1.2 - n * 0.075; if (u < 0) continue; const v = Math.min(u, 1 - n * 0.072), [x, y] = P(cl(v)), b = v < u ? ramp(u - v, 0, 0.12) : 0; ell(x + Math.sin(n * 3) * 3, y + 4 * b, 3.4 * (1 + 0.6 * b), 3.4 * (1 - 0.35 * b)); fill(`rgba(${C[m]},0.98)`); glow(x, y, 12, 0.3, C[m]); } });
      shape([[158, 226], [164, 212, 200, 210], [238, 212, 244, 226], [200, 234, 158, 226]]); g.closePath(); fill('#54484a'); ink(SAND, 1, 1.3); lionDown(166, 218, 0.66, now); mace(236, 226, 1.02); son(3, 268, 176, now, { main: 1, k: 1.35 });
    },
    vine({ s, now }) {
      // 葡萄架下拴着驴驹；袍子放进满满一池红葡萄汁里，提起来，下半截染红了
      const d = ramp(s, 0.8, 3) - ramp(s, 4.2, 6.4) * 0.85, st = ramp(s, 1.6, 3.4); hillside(146, '#353a34', 0.45); sun(330, 46, 11, now);
      for (const x of [-250, -110, 36, 164, 300, 440, 580, 720]) { shape([[x, 206], [x - 5, 150, x + 3, 88]]); ink(WOODC, 1, 6); shape([[x, 206], [x - 5, 150, x + 3, 88]]); ink('86,60,42', 1, 3); } for (const y of [86, 92]) seg(L, y, R, y, WOODC, 1, 2.2); for (let n = 0; n < 62; n++) { const x = L + n * 20.2 + RND[n] * 8; vineLeaf(x, 86 + RND[n + 70] * 14, 0.95 + RND[n + 140] * 0.5, RND[n + 200] * 2 - 1); } for (let n = 0; n < 31; n++) grapes(L + 14 + n * 40.6, 104 + RND[n + 300] * 8, 0.95);
      donkey(82, 240, 0.86, Math.sin(now) * 0.2, 0); path([[124, 196], [146, 204], [163, 176]]); ink(STRAW, 1, 1.8); for (const v of [172, 176]) seg(158, v, 169, v + 1, STRAW, 1, 2);
      // 石头凿的池子
      const X = 272, Y = 232; for (const e of [-1, 1]) seg(X + e * 62, 146, X + e * 62, 222, WOOD, 1, 3.4); seg(X - 68, 146, X + 68, 146, WOOD, 1, 3.6); shape([[X - 72, Y - 14], [X - 70, Y + 24, X - 40, Y + 28], [X, Y + 32, X + 40, Y + 28], [X + 70, Y + 24, X + 72, Y - 14]]); g.closePath(); fill('#57506a'); ink(PALE, 1, 1.5); ell(X, Y - 14, 72, 14); fill('#3a3448'); ink(PALE, 1, 1.4); ell(X, Y - 12, 63, 10.5); fill(WINE); ink(WINELINE, 1, 1.2);
      const y0 = 146, len = 58 + 34 * d, bot = y0 + len, B = () => { shape([[X - 36, y0 - 2], [X - 40, y0 + len * 0.5, X - 42, bot - 3], [X - 14, bot + 6, X + 6, bot], [X + 24, bot + 5, X + 42, bot - 4], [X + 38, y0 + len * 0.5, X + 34, y0 - 2]]); g.closePath(); }; B(); fill('#e4dcc4'); g.save(); B(); g.clip(); g.fillStyle = '#8a2a48'; g.globalAlpha = st; g.fillRect(X - 60, bot - 32, 120, 60); g.globalAlpha = 1; for (let n = -4; n <= 4; n++) seg(X + n * 7, y0, X + n * 8.6, bot + 4, '110,92,80', 0.55, 1); g.restore(); B(); ink('255,250,236', 1, 1.4); for (let n = 0; n < 17; n++) seg(X - 40 + n * 5, bot, X - 41 + n * 5, bot + 7, st > 0.5 ? WINELINE : LINEN, 1, 1.2); { const F = () => { shape([[X - 36, y0 - 3], [X, y0 - 6, X + 34, y0 - 3], [X + 36, y0 + 12, X + 33, y0 + 22], [X + 4, y0 + 34, X - 38, y0 + 17], [X - 38, y0 + 8, X - 36, y0 - 3]]); g.closePath(); }; F(); fill('#efe8d2'); ink('255,250,236', 1, 1.4); g.save(); F(); g.clip(); for (const [d, c] of [[0, '58,128,140'], [6, '176,82,56']]) { shape([[X - 40, y0 + 13 - d], [X + 4, y0 + 30 - d, X + 36, y0 + 18 - d]]); ink(c, 1, 2.6); } g.restore(); for (let n = 0; n < 14; n++) { const u = n / 13, q = X - 37 + u * 70, v = y0 + 17 + Math.sin(u * 2.5) * 10; seg(q, v, q - 0.5, v + 6, LINEN, 1, 1.1); } } ell(X, Y - 12, 63, 10.5, 0, 0.12, Math.PI - 0.12); ink(WINELINE, 1, 1.2); if (d < 0.6 && st > 0.9) for (let n = 0; n < 5; n++) { const u = (now * 0.7 + n * 0.21) % 1; ell(X - 28 + n * 14, lerp(bot + 4, Y - 14, u), 1.6, 2.6); fill(`rgba(${WINELINE},0.95)`); } for (let n = 0; n < 2; n++) { const u = (now * 0.4 + n / 2) % 1; ell(X, Y - 12, 10 + u * 48, 2 + u * 7.4); ink(WINELINE, 0.8 * (1 - u), 1); } son(3, 190, 218, now, { main: 1, k: 1.2 });
    },
    harbor({ s, now }) {
      // 迦南的海在西边（左）。一只船从外海开进来，靠到岸边；岸上有房子，西布伦的光在岸上等着
      const k = ramp(s, 0.2, 6), X = lerp(-40, 168, k); sky(1); K.dawn(0.35); water(0, 5, 0.05, 170); hulk(-150, 192, 0.8, 1); hulk(-300, 180, 0.5, 1);
      hulk(X, 204 + Math.sin(now * 1.1) * 1.6, 1.12, 1 - 0.95 * ramp(s, 4.6, 6.6)); water(4, 9, 0.05, 172);
      shape([[250, 300], [244, 240, 262, 222], [272, 206, 300, 200], [420, 186, R + 300, 180], [R + 300, 700], [250, 700]]); g.closePath(); fill('#3a3238'); ink(SAND, 1, 1.6); for (let n = 0; n < 7; n++) { shape([[228 + n * 9, 226 - n * 0.6], [228 + n * 9, 217, 233 + n * 9, 217], [239 + n * 9, 217, 237 + n * 9, 226 - n * 0.6]]); g.closePath(); fill('#5a5468'); ink(PALE, 1, 1); } for (const [x, y, w, h] of [[296, 194, 42, 30], [344, 190, 48, 38], [312, 206, 38, 24], [420, 192, 50, 34], [500, 188, 46, 40], [600, 188, 50, 32]]) J.house(x, y, w, h, 0.9, '#4a3e48'); pot(300, 226, 18); pot(316, 230, 22); K.bale(338, 230, 20, 14, 1); const t = ramp(s, 5.4, 7); for (let n = 0; n < 4; n++) folk(lerp(X + 20, 246 + n * 12, ramp(t, n * 0.15, 0.55 + n * 0.15)), lerp(190, 212, t), 2.8, t); son(4, 282, 204, now, { main: 1, k: 1.25 });
    },
    load({ s, now, p }) {
      // 两个羊圈中间，粗壮的驴卧着；后来它站起来，背上压着高高的重担，往前走
      const u = p.up, w = ramp(u, 0.4, 1); hillside(142, '#33402f', 0.42); for (const [x, y] of [[14, 160], [372, 158], [-120, 166], [470, 164], [560, 170]]) A.plant('round', x, y, 0.8, now, x); for (let n = 0; n < 26; n++) { const x = L + n * 48 + RND[n] * 20, y = 230 + RND[n + 40] * 34; if (x < 90 || x > 330) A.plant('grass', x, y, 0.8, now, n); }
      fold(64, 208, 0.92, now); fold(336, 208, 0.92, now); fade(1 - ramp(u, 0.1, 0.4), () => { ell(200, 246, 74, 9); fill('rgba(8,12,18,0.45)'); donkeyDown(192, 244, 1.42, now); });
      if (u > 0.1) fade(ramp(u, 0.1, 0.4), () => { const X = lerp(140, 226, w), t = now * 3; ell(X, 252, 62, 8); fill('rgba(8,12,18,0.45)'); prints((q) => [lerp(40, X - 40, q), 254], w, LAMP, 1.2, 0.09); at(X, 250, 0, () => { g.rotate(0.05); }); donkey(X, 250, 1.36, s < 6.9 ? t : 0.6, 1); for (const [a, b, z] of [[-22, -58, 1.15], [10, -60, 1.15], [-8, -80, 1.1]]) J.sack(X + a, 250 + b, z * 0.95); path([[X - 36, 194], [X - 10, 142], [X + 26, 192]]); ink(STRAW, 1, 2); });
      son(5, lerp(262, 326, w), 226, now, { main: 1, k: 1.15 });
    },
    snake({ s, now }) {
      // 马跑过大路，路边的蛇咬它的脚后跟；马一扬蹄，红光往后摔下来
      const k = ramp(s, 0, 2.6), b = ramp(s, 2.6, 3.4), f = ramp(s, 3.1, 4.8), X = lerp(-60, 252, Math.min(1, s / 2.7)); hillside(138, '#3a3432', 0.38); quad([[L - 300, 196], [R + 300, 196], [R + 300, 254], [L - 300, 254]], '#54463c', SAND, 0.8, 1.2); for (let n = 0; n < 30; n++) ell(L + n * 42 + RND[n] * 20, 204 + RND[n + 30] * 44, 3 + RND[n] * 3, 1.8), fill(`rgba(${SAND},0.35)`); for (let n = 0; n < 16; n++) shrub(L + n * 78 + 20, 190 + (n % 3) * 3, 1);
      const rot = -0.52 * b; at(X - 50, 238, rot, () => horse(50, 0, 1.36, b > 0.3 ? -1.2 + Math.sin(now * 2) * 0.12 : s * 11, 1)); if (f < 0.01) folk(X - 6, 158, 7, 1, RED); else { const Q = curve([X - 8, 150], [200, 60], [96, 90], [92, 226]), [x, y] = Q(f); for (let n = 0; n < 5; n++) { const [a, c] = Q(Math.max(0, f - 0.05 * n)); if (f < 1) folk(a, c, 4 - n * 0.6, 0.6 - n * 0.1, RED); } folk(x, y, 7, 1, RED); if (f > 0.96) for (let n = 0; n < 5; n++) { const a = Math.PI * (1.1 + n * 0.2); seg(92 + Math.cos(a) * 12, 230 + Math.sin(a) * 9, 92 + Math.cos(a) * 22, 230 + Math.sin(a) * 17, SAND, 0.9, 1.4); } }
      const h = lerp(-14, 6, b); at(0, 0, 0, () => { g.save(); g.translate(150 + h, 246); g.scale(1.35, 1.35); snake(-96, 20, 0, now, 1); g.restore(); }); son(6, 40, 214, now, { main: 1, k: 1.15 });
    },
    wait({ s, now }) {
      // 说着说着，雅各抬起头等着：门外的光慢慢照进来，照到他床上
      const k = ramp(s, 0.8, 6.4); bedroom(now, { warm: 0.5 + 0.3 * k, out: k }); quad([[38, 208], [82, 208], [lerp(82, 196, k), 268], [lerp(38, 70, k), 268]], `rgba(255,220,150,${0.22 * k})`); jacob(228, 184, now, 1.15 + 0.2 * k); ROUND.slice(0, 12).forEach(([x, y], n) => son(n, x, y + 2, now, { k: 0.8, a: 0.45 }));
    },
    raid({ s, now }) {
      // 一队红光举着火把冲进营地；接着掉头就跑，迦得带着人紧紧追在他们脚跟后面
      const a = ramp(s, 0, 2.4), b = ramp(s, 2.8, 7); hillside(140, '#2c2f38', 0.1); for (const [x, y, z] of [[44, 176, 1], [106, 168, 0.9], [20, 210, 1.15], [92, 214, 1.15], [-70, 190, 1.1], [-160, 214, 1.2]]) tent(x, y, z, 1, 1); for (let n = 0; n < 12; n++) shrub(170 + n * 56, 176 + (n % 4) * 24, 1.1);
      for (let n = 0; n < 9; n++) { const dy = 186 + (n % 3) * 24 + RND[n] * 8, x0 = lerp(420 + n * 14, 134 + (n % 4) * 22, a), X = lerp(x0, 306 + (n % 4) * 22 + n * 3, b); if (b > 0.05) for (let q = 1; q < 5; q++) { ell(X - q * 11, dy + 5 + (q % 2) * 4, 3, 1.5); fill(`rgba(${RED},${0.7 - q * 0.12})`); } seg(X + 5, dy, X + 8, dy - 17, WOOD, 1, 2); J.tongue(X + 8, dy - 16, 11, 5, now * 5 + n, 1); folk(X, dy, 4.2, 1, RED); }
      for (let n = 0; n < 8; n++) { const dy = 190 + (n % 3) * 24 + RND[n + 20] * 8, X = lerp(60 + n * 6, 196 + (n % 4) * 16, b); if (b > 0.05) for (let q = 1; q < 5; q++) { ell(X - q * 11, dy + 5 + (q % 2) * 4, 3, 1.5); fill(`rgba(${LAMP},${0.7 - q * 0.12})`); } folk(X, dy, 3.4, 0.4 + 0.6 * ramp(s, 1.8, 3)); } son(7, lerp(84, 268, b), 214, now, { main: 1, k: 1.3 });
    },
    bread({ s, now }) {
      // 亚设从堆满粮和油的一边，把一盘好饭菜一样样送到君王桌上
      const k = ramp(s, 0.6, 5.8); J.room(now, { door: 0, warm: 1 }); glow(90, 190, 130, 0.3, STRAW); J.heap(40, 236, 96, 58); J.heap(-70, 238, 120, 70); for (const [x, y, h] of [[96, 224, 44], [118, 232, 38], [136, 222, 30]]) pot(x, y, h); J.basket(24, 252, 1.4, '#d8ac54'); J.throne(334, 230, 1.15); A.king(334, 160, now, 1, 8.4); J.box(236, 214, 60, 6, '#7a5a3c', WOOD, 1, 1.3); for (const e of [242, 290]) seg(e, 220, e, 246, WOOD, 1, 3.4);
      const items = [(x, y) => loaves(x, y, 0.62), (x, y) => grapes(x, y - 20, 0.9), (x, y) => pot(x, y, 24, 1, '#8a6a30')]; items.forEach((f, n) => { const t = ramp(k, n * 0.3, n * 0.3 + 0.36), x1 = [252, 272, 288][n], X = lerp(140, x1, t), Y = lerp(222, 214, t) - Math.sin(Math.PI * t) * 26; f(X, Y); }); const i = Math.min(2, Math.floor(k / 0.33)), f = ramp(k, i * 0.3, i * 0.3 + 0.36); son(8, lerp(150, 216, f), 236, now, { main: 1, k: 1.3 }); glow(266, 204, 50, 0.4 * k, GOLD); lamp(200, 120, 0, now, 0);
    },
    doe({ s, now }) {
      // 栏门开了，母鹿一跳一跳跑进山野；话像光一样从它身后散开
      const k = ramp(s, 0.2, 5.6), P = (t) => [lerp(60, 236, t), 206 - Math.abs(Math.sin(t * Math.PI * 2.5)) * 58]; hillside(132, '#2f4238', 0.5); for (const [x, y, z, d] of [[330, 158, 1.1, 'round'], [372, 170, 1.2, 'fruit'], [470, 162, 1.2, 'round'], [600, 166, 1.2, 'round'], [180, 150, 0.8, 'round']]) A.plant(d, x, y, z, now, x); for (let n = 0; n < 46; n++) { const x = 110 + RND[n] * 700, y = 224 + RND[n + 50] * 44; A.plant(n % 3 ? 'grass' : 'flower', x, y, 0.9, now, n); }
      for (let n = -6; n < 2; n++) { const x = -20 + n * 34; seg(x, 176, x, 232, WOOD, 1, 4); if (n < 1) for (const v of [188, 206]) seg(x, v, x + 34, v, WOOD, 1, 2.8); } at(14, 232, 0, () => { quad([[0, 0], [0, -52], [-24, -66], [-24, -14]], null, WOOD, 1, 3); seg(0, -26, -24, -40, WOOD, 1, 2.4); }); shape([[20, 236], [40, 226, 56, 238], [70, 246, 84, 238]]); ink(STRAW, 1, 2.2);
      const [x, y] = P(k), up = Math.cos(k * Math.PI * 2.5) * (Math.floor(k * 2.5) % 2 ? -1 : 1); for (let q = 0; q < k; q += 0.035) { const [a, b] = P(q); ell(a - 20, b - 4, 2.4, 2.4); fill(`rgba(255,226,158,${0.25 + 0.5 * (q / k)})`); } doe(x, k > 0.99 ? 186 : y, 1.2, -0.22 * up * (k < 0.99)); say(x + 66, (k > 0.99 ? 186 : y) - 48, -0.3, now, '255,226,158', ramp(s, 2, 4), 64, 10, 0.5); son(9, x - 60, 236, now, { main: 1, k: 1.15 });
    },
    bough({ s, now, p, B }) {
      // 泉水旁一棵果树，枝条长过石墙，果子一个个红了；后来箭从墙外飞来，插在墙上地上，金光手里的弓一点不动
      const k = B.p.shot ? 1 : ramp(s, 0, 6.2), w = p.shot; hillside(140, '#2e3a36', 0.36); glow(110, 190, 150, 0.35 + 0.2 * w, GOLD);
      ell(52, 244, 62, 15); fill('#2f5f9e'); ink(LAMP, 1, 1.5); for (let n = 0; n < 3; n++) { const u = (now * 0.35 + n / 3) % 1; ell(52, 242, 60 * u, 14 * u); ink(LAMP, 0.9 * (1 - u), 1.1); } for (const [x, y] of [[4, 236], [20, 230], [98, 236], [84, 254]]) rock(x, y, 20, 11);
      const C = '#4c4258'; for (let r = 0; r < 6; r++) for (let n = 0; n < 5; n++) { const x = 210 + n * 13 + (r % 2) * 6 - 6, y = 248 - r * 15; const j = RND[r * 5 + n] * 3; path([[x, y], [x - 0.5, y - 12 - j * 0.5], [x + 2.5, y - 14.5], [x + 10 - j * 0.6, y - 14.5], [x + 13, y - 12], [x + 13, y]]); g.closePath(); fill((n + r) % 2 ? C : '#584d64'); ink(PALE, 0.95, 1); }
      const br = (P, d, wd) => { const m = ramp(k, d, d + 0.4); if (m <= 0.01) return; const Q = curve(...P), pts = []; for (let t = 0; t <= m + 0.001; t += 0.04) pts.push(Q(t)); if (pts.length < 2) return; for (const [c, e] of [[WOODC, 1], ['72,52,38', 0.55]]) { path(pts); ink(c, 1, wd * e); } for (let t = 0.12, n = 0; t < m; t += 0.09, n++) { const [x, y] = Q(t); for (const e of [-1, 1]) at(x, y, e * 1.1 + Math.sin(now * 0.8 + n) * 0.06, () => { shape([[0, 0], [5, -5, 13, 0], [5, 5, 0, 0]]); g.closePath(); fill('#2a5c50'); ink(LEAF, 1, 1); }); if (d && n % 2 && m > t + 0.14) { const z = ramp(k, d + 0.3 + t * 0.2, d + 0.5 + t * 0.2) * 6.4; if (z > 0.4) { pome(x, y + 8, z); } } } };
      br([[104, 238], [102, 210], [100, 190], [112, 160]], 0, 11); br([[106, 200], [84, 176], [66, 166], [44, 152]], 0.18, 6); br([[110, 172], [104, 140], [92, 122], [82, 104]], 0.24, 6); br([[112, 164], [150, 120], [220, 112], [308, 134]], 0.28, 7); br([[118, 182], [160, 148], [230, 146], [292, 186]], 0.4, 6); br([[112, 160], [140, 110], [180, 92], [250, 92]], 0.36, 5);
      if (w > 0.01) { for (const [x, y, n] of [[330, 236, 0], [358, 218, 1], [384, 240, 2], [420, 226, 3]]) { folk(x, y, 5, w, RED); fade(w, () => bow(x - 12, y - 2, 0.85, -1, (s * 0.8 + n * 0.3) % 1, '240,150,120')); } const V = [[352, 220, 172, 238], [340, 216, 214, 184], [372, 210, 236, 224], [360, 224, 150, 250], [380, 214, 276, 214], [348, 220, 190, 216]]; V.forEach(([a, b, c, d], n) => { const t = ramp(s, 1 + n * 0.55, 2.2 + n * 0.55); if (t <= 0) return; const Q = curve([a, b], [lerp(a, c, 0.3), 96], [lerp(a, c, 0.8), 88], [c, d]), [x, y] = Q(t), [x1, y1] = Q(Math.max(0, t - 0.03)); arrow(x, y, Math.atan2(y - y1, x - x1), 0.95); }); fade(w, () => bow(150, 206, 1.25, 1, 0.9)); glow(136, 206, 70, 0.4 * w, GOLD); }
      son(10, 132, 208, now, { main: 1, k: 1.3 + 0.25 * w });
    },
    bless({ s, now }) {
      // 剖开来看：上面天上落下雨露，地底下的深水往上涌，两边都到约瑟这里
      const k = ramp(s, 0.2, 6), G = 150; sky(1); glory(200, 6, 0.8 * k, now, 60); for (const [x, w0, h] of [[-200, 260, 56], [20, 180, 44], [380, 190, 50], [600, 280, 60]]) { shape([[x - w0 / 2, G + 2], [x - w0 * 0.2, G - h * 1.3, x, G - h], [x + w0 * 0.24, G - h * 0.9, x + w0 / 2, G + 2]]); g.closePath(); fill('#2a3350'); ink(PALE, 0.8, 1.2); }
      g.fillStyle = '#3a2f30'; g.fillRect(L - 300, G, R - L + 600, 600); seg(L, G, R, G, LEAF, 1, 2); for (let n = 0; n < 90; n++) { const x = L + RND[n] * (R - L), y = G + 10 + RND[n + 90] * 66; ell(x, y, 2.4 + RND[n] * 3, 1.6 + RND[n] * 1.6); fill('#544440'); ink(MUD, 0.5, 0.6); } for (let n = 0; n < 40; n++) A.plant(n % 3 ? 'wheat' : 'flower', L + n * 31.4, G + 1, 0.4 + 0.75 * k, now, n);
      const D = lerp(262, 226, k); g.fillStyle = '#1f4f8e'; g.fillRect(L - 300, D, R - L + 600, 600); for (let n = 0; n < 6; n++) { const P = []; for (let x = L; x <= R; x += 8) P.push([x, D + n * 9 + Math.sin(x * 0.05 + now + n) * 1.6]); path(P); ink(LAMP, n ? 0.45 : 1, n ? 0.9 : 1.6); }
      for (let n = 0; n < 60; n++) { const x = -160 + RND[n] * 720, u = (now * 0.45 + RND[n + 60]) % 1, y = lerp(-10, G - 8, u); if (y < lerp(-10, G + 60, k * 1.6)) seg(x, y, x - 1, y + 9, LAMP, 0.85, 1.4); }
      for (const [x, d] of [[200, 0], [150, -12], [250, 12], [96, -8], [304, 8], [-60, 0], [460, 0]]) { const m = ramp(k, 0.3, 0.95), top = lerp(D, G + 4, m), P = []; for (let y = D; y >= top; y -= 4) P.push([x + Math.sin(y * 0.09 + x) * 5, y]); if (P.length > 1) { path(P); ink('70,136,206', 1, 6); path(P); ink(LAMP, 1, 1.4); } if (m > 0.95) { ell(x, G + 1, 16, 3.6); fill('#4a8ad0'); ink(LAMP, 1, 1.1); } } glow(200, 128, 100, 0.25 + 0.55 * k, GOLD); son(10, 200, 128, now, { main: 1, k: 1.35 + 0.4 * k });
    },
    wolf({ s, now }) {
      // 早晨狼扑到猎物跟前；天色转到晚上，它守着抢来的东西，分成三份
      const n1 = ramp(s, 3, 5), a = ramp(s, 0, 2.2); A.air(lerp(0.75, 0.05, n1), 190); if (n1 > 0.4) fade(n1, () => sky(1)); sun(lerp(66, 30, n1), lerp(92, 174, n1), 12, now, 1 - n1 * 0.95); far(150, 0.8); earth(158, '#2f3238', '170,190,170', 0.5); for (let n = 0; n < 16; n++) shrub(L + n * 80 + 30, 172 + (n % 4) * 7, 1.2);
      fade(1 - n1, () => { doe(296, 230, 0.78, 0.1); for (const e of [0, 6]) { shape([[322 + e, 200 + e * 0.4], [326 + e, 186, 340 + e, 182]]); ink('240,220,180', 1, 2.4); } });
      wolf(lerp(-20, 206, a) - 40 * n1, 240, 1.35, s < 2.2 ? s * 9 : 0.5, s < 2.4 ? 1 : 0.35, lerp(0.35 * ramp(s, 2, 2.6), 0.12, n1));
      fade(n1, () => { [[250, 246], [304, 236], [358, 246]].forEach(([x, y], n) => { const t = ramp(s, 4.6 + n * 0.7, 5.6 + n * 0.7); fade(t, () => { const X = lerp(230, x, t); J.folded(X, y, 0.6); pot(X - 14, y + 12, 22); K.bale(X + 12, y + 12, 20, 13, 1); glow(X, y, 34, 0.35, GOLD); }); }); }); son(11, lerp(-40, 190, a) - 40 * n1, 156, now, { main: 1, k: 1.25 });
    },
    twelve({ s, now }) {
      // 十二个儿子，每一个头上是说他的那样东西，一个接一个亮起来
      const X = (n) => 58 + (n % 4) * 95, Y = (n) => 84 + Math.floor(n / 4) * 78; sky(1); earth(236, '#26283a', PALE, 0.4); glow(200, 30, 220, 0.3, JACOB); jacob(200, 22, now, 0.9);
      const M = [
        () => { for (let n = 0; n < 4; n++) { const P = []; for (let x = -26; x <= 26; x += 3) P.push([x, -26 + n * 7 + Math.sin(x * 0.22 + now * 2 + n) * 4]); path(P); ink(LAMP, 1, 2); } },
        () => dagger(0, -6, 0.42, 0.5), () => dagger(0, -6, 0.42, -0.5), () => lionDown(4, -2, 0.42, now),
        () => { hulk(0, -12, 0.42, 1); for (const v of [-6, -2]) seg(-28, v, 28, v, LAMP, 0.8, 1.2); }, () => donkeyDown(-4, -2, 0.62, now),
        () => { g.save(); g.scale(0.75, 0.75); snake(-34, 24, -14, now, 1); g.restore(); },
        () => { for (let n = 0; n < 4; n++) { ell(-26 + n * 9, -12 + (n % 2) * 6, 3.6, 2); fill(`rgba(${LAMP},0.95)`); ell(8 + n * 8, -12 + (n % 2) * 6, 3.6, 2); fill(`rgba(${RED},0.95)`); } folk(-2, -24, 4); folk(34, -24, 4, 1, RED); },
        () => loaves(0, -4, 0.92), () => doe(-4, -12, 0.46, -0.08),
        () => { shape([[-24, -2], [-10, -30, 24, -30]]); ink(WOODC, 1, 3); for (const [x, y, t] of [[-18, -14, -1.4], [-8, -24, -0.6], [6, -30, -1.2], [20, -30, 0.2]]) at(x, y, t, () => { shape([[0, 0], [5, -5, 13, 0], [5, 5, 0, 0]]); g.closePath(); fill('#2a5c50'); ink(LEAF, 1, 1); }); for (const [x, y] of [[-10, -12], [4, -20], [18, -21]]) { pome(x, y, 4.4); } },
        () => wolf(4, -2, 0.5, 0.6, 0.3),
      ];
      M.forEach((f, n) => { const t = ramp(s, 0.2 + n * 0.42, 1.2 + n * 0.42), x = X(n), y = Y(n); glow(x, y - 16, 44, 0.3 * t, SONC[n]); fade(0.12 + 0.88 * t, () => at(x, y, 0, f)); son(n, x, y + 11, now, { k: 0.95, a: 0.35 + 0.65 * t }); });
    },
    field({ s, now }) {
      // 幔利对面的田：界石一块块亮起来，围成一圈，山洞里也有了光
      const k = ramp(s, 0.3, 6.4); field(now, { bounds: cl(k * 1.3), lit: ramp(k, 0.5, 1) });
    },
    tomb({ s, now }) {
      // 山洞里：五圈光依次亮起来，利亚旁边还空着一个位置
      const k = ramp(s, 0.2, 5.4); tomb(now, { on: k, wait: ramp(s, 5, 7) });
    },
    end({ s, now }) {
      // 雅各的光在床沿上慢慢暗下去，暗到没有；床空着，儿子们静静围着
      const k = ramp(s, 0.6, 3), d = ramp(s, 3, 7); bedroom(now, { warm: 0.8 - 0.5 * d, lit: 1 - 0.6 * d }); jacob(228, 184, now, lerp(1.15, 0.8, d), (1 - d) * (1 - 0.25 * k)); if (d > 0.2) for (let n = 0; n < 6; n++) { const u = cl((d - 0.2) * 1.25) * (0.5 + n * 0.1); ell(lerp(228, 64, u), lerp(172, 128, u) - Math.sin(Math.PI * u) * 34, 1.8, 1.8); fill(`rgba(255,226,170,${0.85 * (1 - ramp(s, 7, 8) * 0.6)})`); }
      ROUND.forEach(([a, b], n) => son(n, a + 4 * k, b, now, { k: 1, a: 1 - 0.35 * d }));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
