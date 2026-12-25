// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《路加福音》第 13 章故事版的画面：悔改、安息日松绑、窄门、耶路撒冷。
// 光的说法照第 12、15 章：耶稣 = 金，众人 = 蓝白，法利赛人与管会堂的人 = 淡紫，彼拉多与希律 = 紫加冠，兵丁 = 红，邪灵 = 红黑的影。
// 弯腰的女人 = 玫红（和马利亚的淡粉分开）；比喻里：主人、家主 = 橙，管园的人 = 青。上帝只画成光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { ELDER, GRAIN, LEAF, PHAR, RED, RND, SEEK, WALL, lib } from './luke-12.js';

const WOMAN = '246,150,170', STONE = '#2b3658';

export const BEATS = [
  { at: '把他们的血和他们的祭物搀在了一起', set: 'altar', dur: 6.5, p: {} },
  { at: '比别的加利利人更有罪', set: 'edge', dur: 7, p: {} },
  { at: '西罗亚的塔', set: 'tower', dur: 6.5, p: {} },
  { at: '葡萄园里栽着一棵无花果树', set: 'fig', dur: 6, p: { yr: 0, dig: 0 } },
  { at: '已经三年了', set: 'fig', dur: 6.5, p: { yr: 1, dig: 0 } },
  { at: '今年再留它一年', set: 'fig', dur: 7, p: { yr: 0, dig: 1 } },
  { at: '在一个会堂里教导人', set: 'syn', dur: 5.5, p: { her: 0, free: 0, up: 0 } },
  { at: '她弯着腰，完全直不起来', set: 'syn', dur: 6, p: { her: 1, free: 0, up: 0 } },
  { at: '你脱离你的病了', set: 'syn', dur: 5.5, p: { her: 1, free: 1, up: 0 } },
  { at: '她立刻直起腰来', set: 'syn', dur: 6, p: { her: 1, free: 1, up: 1 } },
  { at: '有六天是应当做工的', set: 'week', dur: 6.5, p: {} },
  { at: '从槽边解开', set: 'manger', dur: 7, p: {} },
  { at: '被撒旦捆绑了十八年', set: 'bonds', dur: 7, p: {} },
  { at: '所有反对他的人都觉得羞愧', set: 'glad', dur: 6, p: {} },
  { at: '好像一粒芥菜种子', set: 'seed', dur: 8, p: {} },
  { at: '藏在三斗面里', set: 'dough', dur: 7.5, p: {} },
  { at: '一路经过各城各村', set: 'journey', dur: 7, p: {} },
  { at: '竭力从窄门进去', set: 'narrow', dur: 7, p: {} },
  { at: '家主起来把门关上', set: 'shut', dur: 6, p: { mem: 0 } },
  { at: '我们在你面前吃过喝过', set: 'shut', dur: 6.5, p: { mem: 1 } },
  { at: '自己却被赶到外面', set: 'inside', dur: 6.5, p: {} },
  { at: '还会有人从东方', set: 'four', dur: 7, p: {} },
  { at: '有些在后的要成为在前的', set: 'last', dur: 6.5, p: {} },
  { at: '因为希律想要杀你', set: 'warn', dur: 6.5, p: {} },
  { at: '你们去告诉那只狐狸', set: 'fox', dur: 6.5, p: {} },
  { at: '我必须往前走', set: 'days', dur: 7, p: {} },
  { at: '你杀害先知', set: 'stones', dur: 6.5, p: {} },
  { at: '像母鸡把自己的一窝小鸡', set: 'hen', dur: 7, p: {} },
  { at: '你们的家要被撇下', set: 'left', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, Object.fromEntries(Object.keys(b.p).map((k) => [k, 0]))]));

/** 第 13、14 章共用：圣殿、耶路撒冷、驴、撑开的树、锄头、斧头 */
export const more = (K) => {
  const { at, box, bricks, column, ell, fill, g, ink, path, seg, shape } = K;
  /** 圣殿：平顶的高房子，前面四根柱子，方的大门 */
  const temple = (x, y, k, lit = 1) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 4; n++) box(-62 + n * 4, -n * 4 - 4, 124 - n * 8, 4, STONE, PALE, 0.8, 0.8); box(-46, -100, 92, 84, '#22304f', PALE, 1, 1.4); bricks(-46, -100, 92, 84, 16, 9, 0.2); box(-13, -72, 26, 56, lit > 0.02 ? `rgba(246,206,128,${lit})` : '#04070f', GOLD, 1, 1.5); for (const e of [-36, -21, 21, 36]) column(e, -16, 66, 8); box(-50, -108, 100, 11, STONE, GOLD, 1, 1.4); for (let e = -47; e < 48; e += 10) box(e, -113, 5, 5, '#b98f46', GOLD, 0.9, 0.6); });
  /** 山上的耶路撒冷：石墙、一层层平顶屋、中间的圣殿 */
  const jeru = (x, y, k, lit, now) => at(x, y, 0, () => { g.scale(k, k); path([[-150, 0], [-120, -22], [120, -22], [150, 0]]); g.closePath(); fill('#18213c'); ink(PALE, 0.7, 1); for (let row = 1; row >= 0; row--) for (let n = 0; n < 12; n++) { const [a, b] = RND[row * 17 + n + 60], w = 15 + a * 8, h = 22 + b * 14 + row * 16, q = -112 + n * 18.5; box(q, -22 - h, w, h, row ? '#17233f' : WALL, PALE, 0.85, 1); if (n % 2 || row) box(q + 5, -17 - h, 4, 5, lit > 0.02 ? `rgba(${GOLD},${lit * (0.8 + 0.1 * Math.sin(now * 1.5 + n))})` : '#060a16', null, 0); } temple(0, -40, 0.62, lit); box(-124, -44, 248, 24, STONE, GOLD, 0.95, 1.4); bricks(-124, -44, 248, 24, 14, 6, 0.4); box(-9, -38, 18, 18, lit > 0.02 ? `rgba(246,206,128,${lit * 0.8})` : '#04070f', GOLD, 1, 1.1); });
  const donkey = (x, y, k, dir, now, down = 0) => at(x, y, 0, () => { g.scale(k * dir, k); const c = '#6f7488', q = '222,226,240'; for (const e of [-24, -17, 14, 21]) { seg(e, -22, e, 0, q, 1, 4.4); seg(e, -22, e, -1, '100,106,130', 1, 2.2); } shape([[-30, -44], [-10, -50, 18, -46], [30, -40, 27, -28], [6, -17, -20, -22], [-34, -28, -30, -44]]); g.closePath(); fill(c); ink(q, 1, 1.4); at(20, -42, down * 1.1, () => { shape([[-4, 6], [2, -14, 14, -24], [22, -30, 30, -20], [40, -10], [38, -3, 31, -5], [20, -12, 12, 8]]); g.closePath(); fill(c); ink(q, 1, 1.4); for (const e of [0, 6]) { shape([[14 + e, -24], [6 + e, -40, 10 + e, -46], [18 + e, -40, 19 + e, -25]]); g.closePath(); fill(c); ink(q, 1, 1.2); } ell(25, -18, 1.3, 1.3); fill('#1a2442'); }); g.beginPath(); g.moveTo(-31, -42); g.quadraticCurveTo(-40, -30, -36 + Math.sin(now * 1.6) * 2, -14); ink(q, 1, 1.6); ell(-36 + Math.sin(now * 1.6) * 2, -12, 2.4, 4); fill(c); });
  /** 枝条撑开的树 */
  const tree = (x, y, k, now, seed = 0) => at(x, y, 0, () => {
    g.scale(k, k); shape([[-9, 0], [-6, -26, -4, -48], [4, -48], [6, -26, 9, 0]]); g.closePath(); fill('#5a4030'); ink('206,160,116', 1, 1.4); for (const [a, b, c, d] of [[-3, -40, -42, -72], [3, -42, 42, -76], [0, -46, -20, -98], [1, -46, 22, -100], [0, -44, 0, -80]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2 + c * 0.1, b - 10, c, d); ink('206,160,116', 1, 3.4); }
    for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 100 + seed], t = a * TAU, q = Math.sqrt(b), x1 = Math.cos(t) * q * 58 + Math.sin(now * 0.8 + n) * 0.8, y1 = -84 + Math.sin(t) * q * 36; ell(x1, y1, 10 + c * 5, 7 + c * 3, a * 3); fill(n % 3 ? '#234a48' : '#2d5c54'); ink(LEAF, 0.75, 0.9); seg(x1 - 5, y1, x1 + 5, y1, LEAF, 0.4, 0.6); }
  });
  const hoe = (x, y, rot, k = 1) => at(x, y, rot, () => { g.scale(k, k); seg(0, 0, 0, -50, '196,150,104', 1, 2.8); path([[-1, -50], [-16, -46], [-15, -40], [0, -44]]); g.closePath(); fill('#7a86a8'); ink(LAMP, 1, 1.1); });
  const axe = (x, y, rot, k = 1) => at(x, y, rot, () => { g.scale(k, k); seg(0, 0, 0, -52, '196,150,104', 1, 3.2); path([[-3, -52], [-22, -58], [-22, -38], [-3, -43]]); g.closePath(); fill('#7a86a8'); ink('236,242,255', 1, 1.4); });
  return { temple, jeru, donkey, tree, hoe, axe };
};

const sets = (K0) => {
  const K = { ...lib(K0) }; Object.assign(K, more(K));
  const { g, alpha, at, axe, basket, box, bird, bricks, column, crown, curve, day, donkey, doorway, elder, ell, far, field, fill, flame, folk, grass, ground, haze, hoe, house, ink, jar, jeru, jesus, king, lamp, light, moon, ox, palm, path, phar, poly, prints, pupil, ring, rings, road, room, sack, scroll, seek, seg, shape, sky, spear, sun, table, temple, town, tree, tuft, wheat } = K;
  /** 说话：一把小光点往那边飘，不画弧 */
  const say = (x, y, dir, c, a, now, reach = 34, n = 4) => { if (a > 0.01) for (let m = 0; m < n * 3; m++) { const q = (now * 0.3 + m * 0.618) % 1, t = dir + (((m * 0.755) % 1) - 0.5) * 2 * 0.46, d = 11 + q * reach, r = 2.1 - q * 0.6; ell(x + Math.cos(t) * d, y + Math.sin(t) * d, r, r); fill(`rgba(${c},${0.95 * Math.min(1, a) * Math.sin(Math.PI * q)})`); } };
  /** 邪灵：没有样子的一团红黑的影 */
  const shade = (x, y, k, now, a = 1) => { if (a <= 0.01 || k <= 0.02) return; const w = 34 * k, h = 20 * k; haze(x, y, w * 2.1, h * 2.1, 1.5 * a, '150,34,40'); for (let n = 0; n < 5; n++) { const q = n * 1.26 + now * 0.25; haze(x + Math.cos(q) * w * 0.55, y + Math.sin(q) * h * 0.45, w, h * 0.85, 1.5 * a, '10,4,10'); } for (let n = 0; n < 3; n++) { const q = (now * 0.13 + n / 3) % 1; haze(x + Math.sin(q * 5 + n * 2.3) * w * 0.5, y - h * (0.3 + q * 1.3), w * (0.6 - q * 0.2), h * 0.42, 1.5 * a * Math.sin(Math.PI * q), '22,7,13'); } haze(x, y, w * 0.85, h * 0.75, 1.8 * a, '8,3,8'); };
  const vine = (x, y, now) => { seg(x, y, x, y - 34, '190,150,110', 1, 2.2); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 9, y - 12, x - 9, y - 22, x + 4, y - 34); ink(LEAF, 0.9, 1.6); for (const [a, b] of [[-8, -30], [8, -26], [-6, -18], [9, -36], [0, -40]]) { ell(x + a + Math.sin(now + x + a) * 0.6, y + b, 6, 4.6, a); fill('#24504a'); ink(LEAF, 0.8, 0.8); } for (let n = 0; n < 5; n++) { ell(x + 9 + (n % 3) * 3 - (n > 2 ? -1.5 : 0), y - 18 + Math.floor(n / 3) * 4, 1.9, 1.9); fill('#8a5aa0'); } };
  /** 直不起腰的女人：光压在近地面的地方，旁边撑着一根拐棍；直起来了，光升到拐棍上头，拐棍倒在地上 */
  const back = (x, y, up) => { at(lerp(x + 20, x + 30, up), lerp(y + 6, y + 14, up), lerp(-0.12, 1.5, up), () => { seg(0, 0, 0, -58, '206,160,110', 1, 3); seg(-7, -58, 5, -60, '206,160,110', 1, 3.4); }); ell(x, y + 8, 16, 4); fill('rgba(4,7,16,0.5)'); const e = [x, lerp(y - 4, y - 66, up)]; light(e[0], e[1], lerp(6, 8.4, up), WOMAN, 1); if (up < 0.95) for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(x, y + 2, 13 + n * 6, Math.PI * 1.12, Math.PI * 1.88); ink(WOMAN, (0.7 - n * 0.2) * (1 - up), 1.3); } if (up > 0.3) prints((q) => [x, lerp(y, e[1] + 12, q)], up, WOMAN, 0.7, 0.16); return e; };
  const wall = (x0, x1, y0, y1) => { box(x0, y0, x1 - x0, y1 - y0, WALL, PALE, 0.95, 1.5); bricks(x0, y0, x1 - x0, y1 - y0, 28, 14, 0.25); };
  return {
    altar({ s, now }) {
      sky(0.8); for (let n = -7; n < 14; n++) column(n * 56 + 8, 178, 78, 12); box(L, 92, R - L, 9, STONE, PALE, 1, 1.2); ground(178, '#1c2238'); temple(200, 182, 1.05, 0.7); box(318, 166, 32, 14, '#4a3050', GOLD, 1, 1.2); king(334, 156, 1, 6.6);
      poly([[128, 252], [136, 216], [264, 216], [272, 252]], STONE, GOLD, 1, 1.6); bricks(136, 218, 128, 32, 18, 9, 0.35); for (const x of [140, 260]) poly([[x - 6, 216], [x, 204], [x + 6, 216]], STONE, GOLD, 1, 1.2); for (const x of [172, 200, 228]) flame(x, 216, 24, now + x, 1); const k = ramp(s, 1.6, 4.4);
      for (let n = 0; n < 5; n++) { const pts = []; for (let m = 0; m < 26; m++) pts.push([176 + n * 12 + Math.sin(m * 0.4 + now * 0.9 + n) * (2 + m * 0.6), 190 - m * 8]); path(pts); ink(k > 0.3 ? '214,96,84' : LAMP, 0.7, 1.4); } // 烟里搀进了红
      [[70, 236], [96, 262], [130, 274], [174, 272], [226, 272], [270, 274], [304, 262], [332, 238]].forEach(([x, y], n) => { const d = ramp(s, 1.4 + n * 0.25, 2.4 + n * 0.25), e = x < 200 ? -1 : 1, q = ramp(s, 0, 1.6); folk(x, y, 1 - d, 5); ring(x, y, 7, PALE, d, 1.6); ring(x, y, 12, PALE, d * 0.4, 1); if (n % 2 === 0 || n === 7) { const rx = lerp(x + e * 120, x + e * 24, q); light(rx, y - 14, 4.6, RED, 1); spear(rx + e * 6, y, e * 0.1, 44); } });
    },
    edge({ s, now }) {
      sky(0.9); g.fillStyle = '#04060e'; g.fillRect(L, 170, R - L, 500); path([[L, 176], [292, 176], [300, 200], [288, 224], [304, 250], [294, 320], [L, 320]]); g.closePath(); fill('#1a2340'); ink(PALE, 1, 1.8); for (const [a, b, c] of RND.slice(0, 40)) if (a * 660 - 400 < 270) seg(a * 660 - 400, 190 + b * 90, a * 660 - 390 + c * 8, 188 + b * 90, PALE, 0.3, 0.9); for (let n = 0; n < 7; n++) seg(303 + (n % 2) * 6, 186 + n * 16, 316 + (n % 3) * 7, 196 + n * 17, PALE, 0.35 - n * 0.03, 1);
      // 大家走的是同一条路，前面是断崖；悔改就是掉头往回走
      const t = ramp(s, 0, 5), turn = ramp(s, 3, 6.6); for (let n = 0; n < 13; n++) { const [a, b] = RND[n + 8], y = 194 + b * 70, x0 = -10 + a * 190, back0 = n % 3 === 1, x1 = Math.min(276, x0 + 90), x = back0 ? lerp(lerp(x0, x1, t), x0 + 10, turn) : lerp(x0, x1, t), home = back0 && turn > 0.3; for (let m = 1; m < 6; m++) { ell(x + (home ? 1 : -1) * m * 9, y + 6 + (m % 2) * 3, 2.2, 1.3); fill(`rgba(${home ? GOLD : LAMP},${0.75 - m * 0.12})`); } light(x, y, 4.6, home ? GOLD : LAMP, 1); }
      jesus(236, 146, now, 1, 7); say(232, 148, Math.PI * 0.8, GOLD, 1, now, 60, 4);
    },
    tower({ s, now }) {
      field(0.3, 160); town(-40, 170, 0.8, 0.7, now); town(420, 170, 0.8, 0.7, now); const f = ramp(s, 0.8, 3.2), N = 11; for (let n = 0; n < 18; n++) { const [a, b] = RND[n + 5], x = 120 + a * 170, y = 222 + b * 44, d = ramp(s, 2.6, 3.6); folk(x, y, 1 - d, 4); }
      for (let r = 0; r < N; r++) for (let c = 0; c < 4; c++) { const [a, b, q] = RND[r * 4 + c + 40], keep = r < 3 && c < 3 - (r === 2 ? 1 : 0), k = keep ? 0 : cl(f * 1.5 - (1 - r / N) * 0.3), x = lerp(62 + c * 22 + (r % 2) * 5, 104 + a * 190, k), y = lerp(206 - r * 15, 214 + b * 50, k * k) - Math.sin(k * Math.PI) * 12; at(x, y, k * (q - 0.3) * 4, () => { box(-11, -7.5, 22, 15, STONE, LAMP, 1, 1.2); seg(-7, -3, 5, -3, PALE, 0.35, 0.8); }); }
      for (let n = 0; n < 18; n++) { const [a, b] = RND[n + 5], d = ramp(s, 2.8, 4.4); ring(120 + a * 170, 222 + b * 44, 7, GOLD, d, 1.6); } if (f > 0.4) for (let n = 0; n < 12; n++) { const q = (now * 0.3 + n / 12) % 1; ell(100 + n * 17, 214 - q * 46, 12 + q * 16, 7 + q * 9); fill(`rgba(170,176,206,${0.13 * (1 - q)})`); } jesus(352, 226, now, 1, 5.6);
    },
    fig({ s, now, p }) {
      field(0.5, 150); for (const [x, y] of [[-150, 190], [-100, 206], [-60, 186], [-10, 200], [36, 184], [364, 184], [410, 200], [460, 188], [510, 204], [560, 190], [-130, 246], [-40, 252], [440, 250], [540, 246]]) vine(x, y, now); tree(200, 228, 1.45, now); const dg = p.dig;
      if (dg < 0.98) alpha(1 - dg, () => { seek(110, 214, 1, 7); rings(110, 214, 1, SEEK, 2, 14, now); prints((t) => [lerp(14, 104, t), 236 - t * 10], 1, SEEK, 1, 0.12); alpha(1 - p.yr, () => { at(150, 252, 0, () => basket(0, 0, 1.2)); say(114, 208, -0.85, SEEK, 1, now, 90, 4); }); }); // 拿着筐来找，满树叶子没有果子
      if (p.yr > 0.02) alpha(p.yr, () => { for (let n = 0; n < 3; n++) alpha(ramp(s, 0.4 + n, 1.2 + n), () => basket(26 + n * 40, 262, 1.05)); axe(246, 250, -0.42); }); // 三年，三只空筐
      if (dg > 0.02) alpha(dg, () => { ell(200, 232, 74, 17); fill('#4a3428'); ink('206,160,116', 1, 1.4); for (let n = 0; n < 46; n++) { const [a, b] = RND[n], t = a * TAU, q = 0.3 + 0.7 * Math.sqrt(b); if (n / 46 > ramp(s, 0.4, 5)) continue; ell(200 + Math.cos(t) * 68 * q, 233 + Math.sin(t) * 14 * q, 4.5, 2.6); fill(n % 3 ? '#6e4c36' : '#8a6a3a'); ink('226,180,130', 0.7, 0.7); } elder(292, 214, 1, 7); hoe(280, 236, -0.5 - 0.35 * Math.abs(Math.sin(now * 2.2))); basket(330, 256, 1.2); ell(330, 238, 17, 7); fill('#6b4a2c'); ink(GRAIN, 0.9, 1); seek(76, 214, 1, 6); }); // 松土、施粪
    },
    syn({ s, now, p }) {
      room(196, 20); for (const x of [-190, -90, 10, 390, 490, 590]) column(x, 196, 150, 16); for (const [y, h, a] of [[172, 12, 0], [184, 12, 8]]) { box(46 - a, y, 116, h, STONE, PALE, 1, 1.2); box(238, y, 116 + a, h, STONE, PALE, 1, 1.2); } for (const [x, y] of [[60, 164], [84, 165], [108, 163], [132, 165], [256, 164], [280, 165], [304, 163]]) folk(x, y, 0.95, 4); phar(334, 164, 1, 5); for (const x of [66, 306]) { lamp(x, 96, 1, now + x); box(x - 14, 101, 40, 4, '#4a3828', GRAIN, 1, 1); }
      const h = p.her; poly([[180, 196], [186, 158], [214, 158], [220, 196]], '#4a3828', GRAIN, 1, 1.4); scroll(200, 146, 58, 22, 3); jesus(lerp(236, 232, h), lerp(150, 214, h), now, 1, 7.4); if (h < 0.5) for (let n = 0; n < 2; n++) say(236, 150, n ? 0.5 : Math.PI - 0.5, GOLD, 1 - h * 2, now, 80, 4);
      if (h > 0.02) { const x = lerp(-40, 120, h), y = 262, [ex, ey] = back(x, y, p.up), f = p.free; if (p.up < 0.4) { shade(lerp(x, x - 64, f), lerp(y - 40, y - 176, f), lerp(1.25, 0.7, f), now, 1); } if (f > 0.1) haze(ex, ey, 70, 50, f * (1 - p.up) * 1.2); if (f > 0.05) say(228, 218, Math.PI * 0.94, GOLD, f * (1 - p.up), now, 60, 4); if (p.up > 0.05) { haze(ex, ey, 80 * p.up, 80 * p.up, 1); for (let n = 0; n < 18; n++) { const a = (n / 18) * TAU; seg(ex + Math.cos(a) * 14, ey + Math.sin(a) * 14, ex + Math.cos(a) * lerp(14, n % 2 ? 24 : 32, p.up), ey + Math.sin(a) * lerp(14, n % 2 ? 24 : 32, p.up), GOLD, p.up, 1.4); } } }
    },
    week({ s, now }) {
      sky(0.8); ground(196, '#1b2140'); for (let n = 0; n < 7; n++) { const k = ramp(s, 0.3 + n * 0.5, 1.2 + n * 0.5), x = 34 + n * 51; alpha(k, () => { if (n < 6) { sun(x, 78, 8, now); [() => hoe(x + 5, 182, 0.12, 1), () => axe(x + 6, 182, 0.12, 1), () => sack(x, 182, 1.3), () => jar(x, 182, 42, 1), () => basket(x, 180, 1.1, 1), () => wheat(x - 15, x + 16, 180, 1, now, GRAIN, 1, 2)][n](); } else { for (const e of [-7, 7]) lamp(x + e * 1.4, 172, 0.9, now + e, 1); } }); } // 六个白天各有活计；第七天日落点灯，歇了工
      phar(200, 214, 1, 8); haze(200, 214, 50, 38, 1.2, RED); phar(200, 214, 1, 8); for (let n = 0; n < 22; n++) { const [a, b] = RND[n], q = ramp(s, 3.4, 5.6), x = 30 + a * 340; folk(x + (x < 200 ? -1 : 1) * 22 * q, 246 + b * 28, 0.95, 4); } say(200, 216, Math.PI / 2, PHAR, 1, now, 50, 4);
    },
    manger({ s, now }) {
      field(0.6, 150); house(74, 178, 1.1, now, { up: 0 }); const t = ramp(s, 1.4, 6); // 拴在石槽边的牛和驴，解开绳子，牵到水边
      box(20, 214, 84, 22, STONE, PALE, 1, 1.5); for (let n = 0; n < 16; n++) seg(24 + n * 5, 214, 21 + n * 5 + (n % 3) * 3, 205, GRAIN, 1, 1.3); for (const x of [32, 92]) seg(x, 214, x, 192, '196,150,104', 1, 3);
      for (let n = 0; n < 11; n++) { const a = (n / 11) * TAU; ell(330 + Math.cos(a) * 62, 247 + Math.sin(a) * 16, 9, 5.4); fill(STONE); ink(PALE, 1, 1); } ell(330, 246, 58, 13); fill('#2a5a8e'); ink(LAMP, 1, 1.6); for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1; ell(318, 246, 8 + q * 42, 2 + q * 9); ink(LAMP, 0.8 * (1 - q), 1); }
      const x2 = lerp(146, 212, t), hx = lerp(196, 312, t); ox(x2, 222, 1.05, t < 0.98 ? s * 4 : 0); donkey(lerp(102, 206, t), 262, 1.05, 1, now, 0.6 * ramp(s, 5.4, 6.6)); folk(hx, 206, 1, 5); g.beginPath(); g.moveTo(hx, 207); g.quadraticCurveTo((hx + x2 + 58) / 2, 212, x2 + 58, 180); ink('214,180,130', 1, 1.8); for (const x of [32, 92]) { g.beginPath(); g.moveTo(x, 200); g.quadraticCurveTo(x + 12, 226, x + 7, 244); ink('214,180,130', 1, 2); } // 松开了的绳子还挂在桩上
    },
    bonds({ s, now }) {
      sky(0.85); ground(232, '#18213c'); const k = ramp(s, 2.6, 6), x = 150, y = 168; haze(x, y, 60 + 90 * k, 60 + 80 * k, k); light(x, y, lerp(8, 13, k), WOMAN, lerp(0.75, 1, k)); shade(x - 4 - 90 * k, 70 - 60 * k, 1.5, now, 1 - k);
      for (let n = 0; n < 18; n++) { const u = n / 17, q = cl(k * 2 - u), yy = lerp(y - 40 + u * 80, 244 + (n % 6) * 5, q * q), w = 24 + 13 * Math.sin(u * Math.PI); if (q < 0.5) { const v = (RND[n][0] - 0.5) * 2.6, y1 = y + (yy - y) * 0.45; ell(x, y1, 34 - Math.abs(yy - y) * 0.2, 7 + RND[n][1] * 9, v); ink('60,30,34', 1, 5); ell(x, y1, 34 - Math.abs(yy - y) * 0.2, 7 + RND[n][1] * 9, v); ink('214,150,120', 1, 2.2); } else { const cx = x + (RND[n][0] - 0.5) * 230 * q, r = (RND[n][1] - 0.5) * 24, yb = lerp(yy, 242 + RND[n][2] * 34, q); g.beginPath(); g.moveTo(cx - 20, yb + r * 0.4); g.bezierCurveTo(cx - 14, yb - 14, cx + 2, yb + 14, cx + 6, yb - 4); g.bezierCurveTo(cx + 9, yb - 12, cx + 20, yb - 4, cx + 22, yb + r * 0.5); ink('214,150,120', 1, 2.4); } } // 十八年，一年一道绳
      jesus(312, 176, now, 1, 7.4); say(306, 176, Math.PI, GOLD, 1, now, 80, 5);
    },
    glad({ s, now }) {
      field(0.6, 160); const k = ramp(s, 0.4, 3.6); town(60, 172, 0.7, 1, now); town(-190, 172, 0.7, 1, now); town(480, 172, 0.7, 1, now); jesus(166, 212, now, 1, 7.4); haze(166, 212, 150 * k, 70 * k, 0.9); for (let n = 0; n < 34; n++) { const [, b, c] = RND[n], t = (n / 34) * TAU, r = 1 + b * 0.45, h = Math.abs(Math.sin(now * 3 + c * 9)) * 12 * k; light(166 + Math.cos(t) * 82 * r, 218 + Math.sin(t) * 29 * r - h, 3.6, n % 4 ? LAMP : GOLD, 1); } light(130, 208 - Math.abs(Math.sin(now * 2.6)) * 10 * k, 6, WOMAN, 1);
      for (let n = 0; n < 5; n++) { const x = lerp(300, 340, k) + (n % 3) * 17, y = lerp(196, 210, k) + n * 9; phar(x, y, lerp(1, 0.6, k), lerp(5, 3.4, k)); for (let m = 1; m < 4; m++) { ell(x - m * 8, y + 5, 2, 1.2); fill(`rgba(${PHAR},${k * (0.6 - m * 0.13)})`); } } // 反对的人低下去，往后退
    },
    seed({ s, now }) {
      day(0.55); far(154, 0.8); g.fillStyle = '#2c2430'; g.fillRect(L, 214, R - L, 500); seg(L, 214, R, 214, GRAIN, 0.9, 1.6); for (const [a, b, c] of RND.slice(0, 70)) { ell(L + a * (R - L), 222 + b * 60, 1.4 + c * 2, 1 + c); fill('rgba(196,150,110,0.45)'); } for (let x = L; x < R; x += 22) if (Math.abs(x - 200) > 90) tuft(x, 214, 9, now, LEAF, 0.7); const k = ramp(s, 1.6, 6.4);
      ell(200, 226, 2.6, 2.6); fill(`rgb(${GOLD})`); haze(200, 226, 22, 18, 1 - k * 0.7); const F = curve([120, 130], [150, 150], [196, 170], [200, 222]), q = cl(s / 1.3); if (q < 1) { const [x, y] = F(q); light(x, y, 2, GOLD, 1); } for (const e of [-3, -1.5, 0, 1.5, 3]) { g.beginPath(); g.moveTo(200, 226); g.quadraticCurveTo(200 + e * 8, 240, 200 + e * 17 * k, 236 + (34 - Math.abs(e) * 5) * k); ink('206,160,116', k, 1.6); }
      if (k > 0.02) tree(200, 216, 1.7 * k, now, 30); const b = ramp(s, 5, 7.6); if (b > 0) for (const [x, y, d, ph] of [[142, 90, 1, 0], [256, 84, -1, 1.4], [200, 46, 1, 2.6]]) { alpha(b, () => { shape([[x - 14, y + 4], [x, y + 17, x + 14, y + 4]]); g.closePath(); fill('#6b4a2c'); ink(GRAIN, 1, 1.4); for (let n = 0; n < 5; n++) seg(x - 12 + n * 5, y + 5 + (n % 2) * 3, x - 4 + n * 4, y + 8, GRAIN, 0.7, 0.8); }); at(lerp(x + d * -170, x, b), lerp(y - 50, y, b), 0, () => { g.scale(d, 1); bird(0, 0, 1.25, b < 0.97 ? now * 9 : 1.2 + Math.sin(now + ph) * 0.3); }); } // 飞鸟来搭窝
    },
    dough({ s, now }) {
      room(200); box(20, 240, 360, 9, '#4a3828', GRAIN, 1, 1.4); for (const x of [40, 350]) box(x, 249, 10, 50, '#3a2c22', GRAIN, 0.8, 1); const m = ramp(s, 0.2, 2.6), k = ramp(s, 3, 7), w = lerp(70, 104, k), h = lerp(18, 106, k);
      for (let n = 0; n < 3; n++) { const x = 40 + n * 33; at(x, 239, 0, () => { g.scale(1.1, 1.1); shape([[-13, -26], [-11, 0], [11, 0], [13, -26]]); g.closePath(); fill('#5a4028'); ink(GRAIN, 1, 1.3); for (const y of [-18, -8]) seg(-12, y, 12, y, GRAIN, 0.6, 0.9); alpha(1 - ramp(m, n * 0.3, n * 0.3 + 0.35), () => { shape([[-12, -26], [0, -44, 12, -26]]); g.closePath(); fill('#e6dcc2'); ink('255,248,230', 1, 1); }); }); const q = cl(m * 3 - n); if (q > 0 && q < 1) for (let j = 0; j < 16; j++) { const e = cl(q * 1.4 - j * 0.03); ell(lerp(x, 250, e), 206 - Math.sin(e * Math.PI) * 46 + (j % 4) * 3, 2, 1.6); fill('rgba(240,232,212,0.9)'); } } // 三斗面
      const D = () => { shape([[250 - w, 214], [250 - w * 1.02, 214 - h, 250, 214 - h], [250 + w * 1.02, 214 - h, 250 + w, 214]]); g.closePath(); }; haze(250, 180, 150 * k, 110 * k, 1); D(); fill('#dccba4'); ink('255,244,214', 1, 1.8); g.save(); D(); g.clip(); haze(236, 206, 26 + 120 * k, 20 + 100 * k, 1.6, '246,190,90'); for (let n = 0; n < 30; n++) { const [a, b, c] = RND[n + 20], q = ramp(k, c * 0.6, c * 0.6 + 0.35); ell(250 + (a - 0.5) * w * 1.8, 210 - b * h * 0.9, (2 + c * 6) * q, (1.6 + c * 4.6) * q); ink('190,140,70', 0.85, 1.1); } g.restore(); poly([[138, 212], [362, 212], [336, 242], [164, 242]], '#5a4028', GRAIN, 1, 1.8); for (const y of [221, 231]) seg(146 + (y - 212) * 0.8, y, 354 - (y - 212) * 0.8, y, GRAIN, 0.4, 0.9); light(lerp(160, 122, k), 178, 6.6, WOMAN, 1);
    },
    journey({ s, now }) {
      day(0.6); far(138, 1); path([[L, 176], [120, 168], [240, 140], [300, 116], [R, 108], [R, 500], [L, 500]]); g.closePath(); fill('#1a2442'); ink(PALE, 0.9, 1.4); jeru(318, 118, 0.52, 1, now); const Q = curve([-20, 266], [330, 280], [70, 190], [302, 122]); road(Q, 28, 5); for (const [x, y, k] of [[56, 222, 0.62], [270, 234, 0.6], [100, 184, 0.42], [250, 172, 0.36], [-150, 236, 0.7], [470, 230, 0.7]]) town(x, y, k, 1, now + x); for (const [x, y] of [[340, 268], [350, 206]]) palm(x, y, 36, 0.9); // 各城各村
      const t = 0.08 + ramp(s, 0, 7) * 0.62, [x, y] = Q(t); prints(Q, t, GOLD, 0.8, 0.03); for (let n = 1; n < 6; n++) { const [a, b] = Q(Math.max(0, t - n * 0.025)); pupil(a, b - 3, 1, 2.8); } jesus(x, y - 4, now, 1, 5);
    },
    narrow({ s, now }) {
      sky(0.85); ground(212, '#18213c'); wall(L, R, 50, 214); { const q = g.createLinearGradient(0, 96, 0, 214); q.addColorStop(0, 'rgba(206,150,80,1)'); q.addColorStop(1, 'rgba(255,226,158,1)'); g.fillStyle = q; g.fillRect(186, 98, 28, 116); } box(186, 98, 28, 116, null, GOLD, 1, 2.4); seg(178, 97, 222, 97, '170,122,76', 1, 6); haze(200, 170, 70, 110, 0.8); path([[186, 214], [214, 214], [226, 290], [174, 290]]); g.closePath(); fill('rgba(246,206,128,0.22)');
      for (let n = 0; n < 64; n++) { const [a, b, c] = RND[n], q = ramp(s, 0, 5), t = a * 2 - 1, r = lerp(1.5, 1, q), x = 200 + t * (230 - b * 90) * r + Math.sin(now * 2 + n) * 1.8; if (Math.abs(x - 200) < 19) continue; folk(x, 226 + b * 46, 0.95, 3.6 + c); } for (let n = 0; n < 5; n++) { const q = (now * 0.1 + n / 5) % 1; light(200, lerp(284, 128, q), lerp(5, 2.4, q), GOLD, Math.sin(Math.PI * Math.min(1, q * 1.1 + 0.05))); } // 门窄，一次只容一个，两边挤满了人
    },
    shut({ s, now, p }) {
      sky(0.9); ground(206, '#141c36'); wall(L, R, 44, 208); const o = p.mem > 0.02 ? 0 : 1 - ramp(s, 0.4, 2.2); doorway(200, 208, 58, 112, o, 0); if (o > 0.02) { const d = 58 * lerp(1, 0.16, o); g.fillStyle = `rgba(246,206,128,${0.85 * o})`; g.fillRect(171 + d, 96, 58 - d, 112); } seg(172, 154, 228, 154, '170,122,76', 1 - o, 7); for (const x of [96, 304]) { box(x - 11, 74, 22, 26, '#e0b468', GOLD, 1, 1.6); seg(x, 74, x, 100, '60,44,40', 1, 2.4); } light(304, 90, 5, SEEK, 1); say(300, 96, Math.PI * 0.6, SEEK, 1 - o, now, 46, 3); // 家主在里面，隔着窗回答
      for (let n = 0; n < 17; n++) { const [a, b] = RND[n + 60]; folk(120 + a * 160, 232 + b * 38, 0.95, 4.2); } for (let n = 0; n < 3; n++) { const q = (now * 0.9 + n / 3) % 1; ring(200, 172, 4 + q * 24, LAMP, (1 - q) * (1 - o) * (1 - p.mem * 0.6), 1.8); }
      if (p.mem > 0.02) alpha(p.mem, () => { g.fillStyle = 'rgba(6,10,24,0.98)'; g.fillRect(L, -400, R - L, 608); haze(104, 118, 110, 74, 0.9); haze(300, 118, 110, 74, 0.9); table(104, 128, 46, 1); for (let n = 0; n < 7; n++) { const a = (n / 7) * TAU + 0.3; folk(104 + Math.cos(a) * 62, 128 + Math.sin(a) * 25, 1, 3.4); } light(104, 98, 6.6, SEEK, 1); town(300, 122, 0.66, 1, now); light(300, 132, 6.6, SEEK, 1); say(300, 134, Math.PI / 2, SEEK, 1, now, 26, 3); for (let n = 0; n < 8; n++) folk(250 + n * 14, 160 + (n % 3) * 6, 1, 3.2); }); // 吃过喝过；在街上听过
    },
    inside({ s, now }) {
      g.fillStyle = '#080c1a'; g.fillRect(L, -400, R - L, 1100); const k = ramp(s, 0.4, 4); { const q = g.createLinearGradient(0, 40, 0, 212); q.addColorStop(0, '#5a4030'); q.addColorStop(1, '#c8975a'); g.fillStyle = q; g.fillRect(152, 42, 700, 170); } bricks(152, 42, 700, 168, 34, 16, 0.12); seg(130, 40, R, 40, '170,122,76', 1, 5); g.fillStyle = '#3a2c2c'; g.fillRect(150, 212, 700, 400); g.fillStyle = '#0c1226'; g.fillRect(L, 212, 150 - L, 400); seg(L, 212, R, 212, GOLD, 0.8, 1.4); wall(136, 158, 42, 214); // 里面亮，外面黑，中间一道墙
      table(270, 190, 76, 1); for (const [x, y, r] of [[222, 158, 9], [262, 148, 9], [302, 154, 9]]) { light(x, y, r, '255,226,158', 1); rings(x, y, 0.9, '255,244,214', 2, 15, now); } for (let n = 0; n < 12; n++) { const [a, b] = RND[n]; light(338 + (n % 4) * 17 + a * 14, 138 + Math.floor(n / 4) * 19 + b * 13, 4.4, '255,240,206', 1); }
      for (let n = 0; n < 11; n++) { const [a, b] = RND[n + 34], x = lerp(120, 18 + a * 96, k), y = 226 + b * 40, w = Math.sin(now * 9 + n) * 1.2 * k; folk(x + w, y, 0.85, 4); for (let m = 0; m < 2; m++) { const q = (now * 0.6 + m / 2 + a) % 1; ell(x + (m ? 3 : -3), y + 4 + q * 15, 1.1, 1.9); fill(`rgba(150,190,255,${(1 - q) * k})`); } } // 哀哭
    },
    four({ s, now }) {
      sky(0.9); ground(120, '#18213c'); const D = [curve([L, 150], [-60, 150], [60, 196], [140, 200]), curve([R, 150], [460, 150], [340, 196], [260, 200]), curve([96, 121], [130, 150], [180, 140], [200, 184]), curve([214, 330], [170, 290], [206, 256], [200, 216])]; D.forEach((Q, n) => road(Q, n === 2 ? 5 : n === 3 ? 26 : 9, 14)); haze(200, 200, 150, 80, 1); table(200, 200, 58, 1); sun(372, 92, 10, now); moon(26, 88, 0.9); // 东、西、北、南四条路
      const k = ramp(s, 0, 6.4); D.forEach((Q, m) => { for (let n = 0; n < 7; n++) { const t = cl(k * 1.9 - n * 0.12); if (t <= 0) continue; const [x, y] = Q((m < 2 ? 0.55 + t * 0.45 : t) * (0.93 - n * (m < 2 ? 0.06 : 0.13))); light(x, y - 3, 3.8, [LAMP, '206,190,240', '190,226,206', '244,206,170'][m], 1); } }); for (let n = 0; n < 14; n++) { const a = (n / 14) * TAU, q = ramp(s, 3.4 + (n % 5) * 0.4, 4.6 + (n % 5) * 0.4); light(200 + Math.cos(a) * 76, 201 + Math.sin(a) * 27, 4.4, GOLD, q); }
    },
    last({ s, now }) {
      sky(0.9); ground(170, '#18213c'); wall(L, R, 60, 174); box(306, 90, 56, 84, '#c8975a', GOLD, 1, 2); seg(298, 89, 370, 89, '170,122,76', 1, 5); haze(334, 140, 80, 80, 0.9); const t = ramp(s, 1, 5.6), N = 8; path([[L, 246], [330, 246], [362, 174], [306, 174], [290, 200], [L, 200]]); g.closePath(); fill('rgba(70,66,84,0.7)'); ink(GOLD, 0.5, 1); // 门前一条长队，前后掉了个个儿
      for (let n = 0; n < N; n++) { const x0 = 282 - n * 34, x1 = 282 - (N - 1 - n) * 34, late = n >= N / 2, x = lerp(x0, x1, t), y = 222 + (late ? -1 : 1) * Math.sin(t * Math.PI) * 26; light(x, y, lerp(5.4, late ? 7 : 4.4, t), late ? GOLD : PHAR, 1); if (late && t > 0.05) for (let m = 1; m < 5; m++) { ell(x - m * 6, y + 10, 2, 1.2); fill(`rgba(${GOLD},${0.7 - m * 0.13})`); } }
    },
    warn({ s, now }) {
      sky(0.85); far(166, 0.9); ground(172, '#18213c'); at(322, 172, 0, () => { box(-60, -72, 120, 72, '#2a2444', PALE, 1, 1.5); bricks(-60, -72, 120, 72, 18, 9, 0.25); box(-34, -104, 68, 34, '#241e3c', PALE, 1, 1.3); seg(-64, -72, 64, -72, GOLD, 1, 2.4); seg(-38, -104, 38, -104, GOLD, 1, 2.2); for (const e of [-44, -22, 22, 44]) column(e, 0, 60, 9); box(-11, -42, 22, 42, '#120c20', GOLD, 1, 1.2); box(-15, -98, 30, 26, '#4a3050', GOLD, 1, 1.2); }); haze(322, 88, 50, 40, ramp(s, 2, 3.4) * 1.2, RED); king(322, 90, 1, 7); // 希律的宫
      const k = ramp(s, 2.6, 6); for (let n = 0; n < 4; n++) { const x = lerp(340 - n * 6, 296 - n * 24, k), y = lerp(182, 226 + (n % 2) * 14, k); light(x, y, 5, RED, k); alpha(k, () => spear(x + 7, y + 8, -0.7, 46)); } jesus(82, 218, now, 1, 7.4); const t = ramp(s, 0, 2); for (let n = 0; n < 4; n++) phar(lerp(230, 142, t) + (n % 2) * 18, 196 + n * 13, 1, 5); say(134, 214, Math.PI, PHAR, t, now, 30, 3); // 几个法利赛人来报信
    },
    fox({ s, now }) {
      sky(0.9); far(150, 0.9); ground(156, '#18213c'); at(286, 226, 0, () => { g.scale(1.25, 1.25); const c = '#a4522e', q = '255,196,150', w = Math.sin(now * 1.4) * 3; shape([[24, -20], [52, -20 + w, 58, -42 + w], [66, -20 + w, 48, -6], [34, -4, 22, -10]]); g.closePath(); fill(c); ink(q, 1, 1.4); shape([[54, -31 + w], [58, -42 + w], [62, -30 + w], [58, -28 + w, 54, -31 + w]]); g.closePath(); fill('#f0e2cc'); for (const e of [-22, -15, 12, 19]) { seg(e, -14, e - 1, 0, q, 1, 4); seg(e, -14, e - 1, -1, '70,40,34', 1, 2); } shape([[-26, -22], [-10, -32, 14, -29], [30, -24, 24, -12], [0, -7, -20, -10], [-30, -14, -26, -22]]); g.closePath(); fill(c); ink(q, 1, 1.4); shape([[-18, -26], [-24, -44], [-31, -34], [-41, -42], [-41, -28], [-58, -18], [-42, -12, -28, -14], [-18, -18, -18, -26]]); g.closePath(); fill(c); ink(q, 1, 1.4); shape([[-57, -18], [-44, -20, -34, -15], [-44, -11, -57, -18]]); g.closePath(); fill('#f0e2cc'); ell(-58, -18, 2, 1.7); fill('#140a0c'); ell(-40, -26, 1.5, 1.5); fill(`rgb(${GOLD})`); }); king(330, 112, 1, 8); rings(330, 112, 0.6, '176,132,226', 2, 20, now); // 那只狐狸：希律
      jesus(96, 206, now, 1, 7.6); say(102, 204, -0.04, GOLD, 1, now, 74, 5); [[56, 252], [104, 260], [150, 248]].forEach(([a, b], n) => { const q = ramp(s, 0.6 + n * 1.2, 2.2 + n * 1.2); light(a, b, 5, q > 0.5 ? GOLD : LAMP, 0.5 + 0.5 * q); shade(a - 40 * q, b - 14 - 110 * q, 0.6, now + n, 1 - q); }); // 赶鬼治病
    },
    days({ s, now }) {
      const k = ramp(s, 0, 7); day(0.5 + 0.35 * Math.sin(k * 3 * TAU - 1.2)); far(146, 1); path([[L, 184], [140, 176], [262, 146], [330, 124], [R, 120], [R, 500], [L, 500]]); g.closePath(); fill('#1a2442'); ink(PALE, 0.9, 1.4); jeru(326, 126, 0.62, 1, now); const Q = curve([-10, 258], [150, 280], [150, 200], [306, 134]); road(Q, 30, 6);
      for (let n = 0; n < 3; n++) { const q = ramp(s, 0.2 + n * 2, 1.8 + n * 2), x = 44 + n * 66; if (q > 0) alpha(q, () => sun(x, lerp(130, 78 - n * 6, q), 11, now)); } // 今天、明天、后天
      const t = 0.06 + k * 0.66, [x, y] = Q(t); prints(Q, t, GOLD, 1, 0.035); for (const q of [0.06, 0.28, 0.5]) if (t > q + 0.02) { const [a, b] = Q(q); flame(a + 14, b + 22, 13, now + q, 0.9); } jesus(x, y - 5, now, 1, 6);
    },
    stones({ s, now }) {
      sky(0.85); ground(196, '#1b1c32'); jeru(200, 190, 1.02, 0.8, now); for (const [x, y, n0] of [[96, 250, 0], [200, 262, 1], [306, 250, 2]]) { const d = ramp(s, 1.4 + n0, 2.6 + n0); light(x, y - 12, 6, GOLD, 1 - d); ring(x, y - 12, 9, GOLD, d, 1.8); ring(x, y - 12, 15, GOLD, 0.4 * d, 1); for (let n = 0; n < 13; n++) { const [a, b, c] = RND[n + n0 * 14 + 20], q = cl((s - 0.4 - n0 - c * 1.6) / 0.9), tx = x + (a - 0.5) * 66, ty = y + 2 + b * 16; if (q > 0) { ell(lerp(200, tx, q), lerp(176, ty, q) - Math.sin(q * Math.PI) * 50, 6 + b * 4, 4.6 + b * 3, a * 3); fill('#4a5478'); ink(LAMP, 1, 1.2); } } } // 被派来的人，换来的是石头
    },
    hen({ s, now }) {
      day(0.4); far(150, 0.9); ground(156, '#18213c'); jeru(330, 160, 0.5, 0.8, now); grass(180, 90, now, LEAF, 0.4); const k = ramp(s, 0.4, 3.4), c = '#8a5a34', q = '255,214,160'; haze(170, 204, 150, 90, 0.9); at(170, 250, 0, () => { g.scale(1.6, 1.6); const b = Math.sin(now * 1.8) * 0.6;
        shape([[30, -30], [46, -48, 58, -44], [54, -40], [62, -36], [54, -32], [58, -26], [44, -20, 28, -18]]); g.closePath(); fill('#6b4228'); ink(q, 1, 1.2); // 尾
        shape([[-20, -34], [-6, -46 + b, 20, -38], [40, -30, 36, -14], [20, -2, -4, -4], [-28, -8, -20, -34]]); g.closePath(); fill(c); ink(q, 1, 1.4); shape([[-18, -22], [-28, -42, -24, -56], [-14, -64, -8, -54], [-6, -44, 2, -36]]); g.closePath(); fill(c); ink(q, 1, 1.4); for (const [x, y] of [[-20, -61], [-16, -63], [-12, -61]]) { ell(x, y, 2.4, 3); fill(`rgb(${RED})`); } path([[-25, -56], [-33, -53], [-25, -50]]); g.closePath(); fill(`rgb(${GOLD})`); ell(-25, -47, 1.8, 3.4); fill(`rgb(${RED})`); ell(-20, -55, 1.3, 1.3); fill('#140a0c');
        for (const e of [-1, 1]) { const w = lerp(0.5, 1, k), X = (v) => e * v * w + 6; shape([[e * 4 + 6, -32], [X(34), -44 * w, X(62), -8], [X(54), -2], [X(46), -6], [X(38), 0], [X(30), -5], [X(22), 0], [X(10), -8]]); g.closePath(); fill('#7a4c2c'); ink(q, 1, 1.4); for (let n = 1; n < 6; n++) seg(e * 6 + 6, -28 + n, X(14 + n * 8), -8 - n, q, 0.45, 0.9); } }); // 张开翅膀
      const chick = (x, y, d, t) => at(x, y, 0, () => { g.scale(d, 1); for (const e of [-2, 2]) seg(e, -3, e + Math.sin(t + e) * 2, 2, '240,160,80', 1, 1.4); ell(0, -8, 8, 6.6); fill('#f0d070'); ink('255,244,200', 1, 1.1); ell(7, -15, 5, 4.8); fill('#f0d070'); ink('255,244,200', 1, 1.1); path([[11.5, -16], [16, -14], [11.5, -12.6]]); g.closePath(); fill('#e08a40'); ell(8.4, -16, 1, 1); fill('#140a0c'); }); const t = ramp(s, 2.4, 6.6); [[118, 258, 0], [210, 262, 0], [250, 256, 1], [70, 262, -1], [282, 246, 1], [150, 270, 0], [50, 246, -1]].forEach(([x, y, e], n) => chick(x + e * (e < 0 ? 32 : 62) * t, y + (e ? 4 * t : 0), e || (n % 2 ? 1 : -1), e ? now * 9 : 0)); // 有的往外跑，不愿意
    },
    left({ s, now }) {
      sky(1); ground(188, '#121a34'); const k = ramp(s, 0.4, 3.8); jeru(142, 186, 1, 1 - k, now); g.fillStyle = `rgba(5,8,20,${0.4 * k})`; g.fillRect(L, -400, R - L, 588); const Q = curve([142, 196], [150, 250], [260, 240], [372, 216]); road(Q, 14, 20); const t = ramp(s, 1.4, 6.6) * 0.92, [x, y] = Q(t); prints(Q, t, GOLD, 1, 0.05); haze(x, y, 60, 44, 0.8); jesus(x, y - 6, now, 1, 7); // 屋里的灯一盏盏灭了，他走远了
      for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 9]; folk(40 + a * 170, 256 + b * 20, 0.7, 3.8); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
