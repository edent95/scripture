// 《维摩诘所说经》「讲成故事」共用的人物长相、布景与道具：庵摩罗园的法会、佛与菩萨的光、毗舍离城、街市、维摩诘的宅子、他那间屋子（空的 / 有家具的 / 变大的）、大座椅。2–13 章都用这一份。
// 佛、菩萨（文殊、弥勒、持世……）不画人形：佛是 buddha() 最大最稳的暖金光，菩萨是 bodhi() 小一些、各有颜色的光。弟子、在家人、天神、魔王画成人。
// 用法：
//   import { VIMALA_FOLK, AMRA, ROOM, vimalaStage } from './vimala-stage.js';
//   const sets = (K) => { const S = vimalaStage(K, 本章配角), { cam, lens, person } = S; return { 布景名: ({ s, now, p, B }) => {
//     const v = cam(p, now); S.amra(v, now); lens(v, 1, () => { person('shariputra', 150, 230); }); } }; };
// 整屏的布景（amra vaishali market manor room，和借来的 street garden forest wild sky）第一个参数是镜头 v，自己铺满左右，人站的地面都在 y = 230；画完再在 lens(v, 1, …) 里放人。
//   amra    庵摩罗园的法会：佛坐在 AMRA.seat 的狮子座上（光心 AMRA.light），听的人一排排坐在左边 x < 200；要站人放在 x 60–230。jewel 0 → 1 满地变成珍宝（第 2 章佛用脚趾一按）
//   vaishali 毗舍离全景：三重城墙、城门在 x = 200、城外的路；time 天色
//   market  街口：两边人家、摊子、布棚；shift 往左走多少
//   manor   维摩诘家门口：宅门在 x = MANOR.door，门开多少 open
//   room    他那间屋子：床在 ROOM.bed、门在 ROOM.door（人从左边进来）。empty 0 摆满家具 → 1 空得只剩床；big 0 平常 → 1 变得极大（第 6 章）
// 维摩诘躺在床上：sickbed(x, y, k, now, { up })，床和人一起画；up 0 靠着 → 1 坐直；point 1 抬手说话。站着走路的他：person('vimala', …)。
// 道具 (x, y) 都是底，k 是大小（人高约 104 × k）。bcStage 的零件（bowl、lampstand、mini、crowd、lotus、petals、throne、parasol、devas、dusky……）也从这里带出去。
import { TAU, cl, lerp } from './kit.js';
import { RN } from './people.js';
import { bcStage } from './buddhacarita-stage.js';

export const AMRA = { floor: 230, seat: 306, light: [306, 146] };
export const ROOM = { floor: 230, bed: 270, door: 20, bedTop: 193 };
export const MANOR = { floor: 230, door: 236 };

/** 剃了头的出家人（头皮只比脸深一点，不戴首饰）。people.js 只会「披发」或「髻」两种，所以 bun 第一次读是真（不画披发）、第二次读是假（不画髻）；S.person 每次画之前归零。hair 同理：第一次读是后脑，第二次读是额前那撮刘海（剃了头没有，所以透明） */
const dim = (c, k) => `#${[1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;
const monk = (skin, cloth, shade, more = {}) => ({ skin, m: 0, get hair() { return this.m++ % 2 ? 'rgba(0,0,0,0)' : more.scalp ?? dim(skin, 0.96); }, top: cloth, edge: dim(skin, 0.86), cloth, shade, sash: cloth, gown: 1, robe: 1, bald: 1, n: 0, get bun() { return this.n++ % 2 === 0; }, ...more });
const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: more.top ?? cloth, edge: '#f4cf7d', cloth, shade, sash, gown: 1, ...more });
const bare = { top: null, gown: 0 };
/** 同一个人每一章都用同一个名字 */
export const VIMALA_FOLK = {
  // 主角：住在毗舍离的富商，白衣白须
  vimala: P('#a8714a', '#f1ede4', '#fbf7ee', '#d9cfbd', '#d9a24a', { beard: 1, turban: '#fffaf0', edge: '#e0b050' }),
  // 十大弟子：光头，袈裟一人一个颜色
  shariputra: monk('#a56b45', '#d98a35', '#b56a22'), // 舍利弗，智慧第一：橙黄
  mulian: monk('#82502f', '#a8502f', '#823a20'), // 目犍连，神通第一：深砖红，肤色深
  kashyapa: monk('#94664a', '#9a7a52', '#765a38', { scalp: '#b9aea2', beard: '#cfc6ba' }), // 大迦叶，苦行第一：旧褐色，花白短须，年纪大
  subhuti: monk('#b07850', '#e0a838', '#ba8420'), // 须菩提，解空第一：明黄
  purna: monk('#9a633f', '#c46a3a', '#9c4c24'), // 富楼那，说法第一：赤陶色
  katyayana: monk('#a87048', '#8c5a3c', '#6a4028', { beard: '#4a3a34' }), // 迦旃延，论议第一：深棕，短黑胡子
  aniruddha: monk('#b57c55', '#cf9a5c', '#a87640'), // 阿那律，天眼第一：浅驼
  upali: monk('#a56b45', '#b8862f', '#92661c'), // 优波离，持戒第一：赭黄
  rahula: monk('#b57c55', '#e89a5a', '#c4763a'), // 罗睺罗，佛出家前的儿子，年轻：浅橙
  ananda: monk('#b98058', '#f0a64a', '#c9822e'), // 阿难，佛的侍者，年轻：浅橙，和法华经同一个样子
  bhikkhu: monk('#a06a45', '#c98442', '#a3642a'), bhikkhu2: monk('#a56b45', '#b4703a', '#8e5224'), bhikkhu3: monk('#ae7850', '#d6a050', '#ae7c34'), // 无名的比丘
  // 离车族的青年
  ratnakara: P('#b07850', '#1f1820', '#2f7f8f', '#22616e', '#f0b451', { top: '#3f9aa8', gown: 0, crown: 1 }), // 宝积，献伞的（第 2 章）
  guangyan: P('#a87048', '#1f1820', '#7a5aa0', '#5e4480', '#f4cf7d', { top: '#9270b8', gown: 0, crown: 1 }), // 光严（第 4 章）
  sudatta: P('#a26a44', '#241b20', '#c2513f', '#9c3b2d', '#f4cf7d', { top: '#d9674f', crown: 1 }), // 善德，富商之子（第 4 章）
  licchavi: P('#a26a44', '#241b20', '#e9a53f', '#c4842a', '#a8404a', { top: '#f3c060', gown: 0 }), licchavi2: P('#b07850', '#1f1820', '#c94a68', '#a23753', '#f4cf7d', { top: '#e07088', gown: 0 }), licchavi3: P('#94603d', '#1d1722', '#5f9a68', '#467a4f', '#f4cf7d', { top: '#83b987', gown: 0 }), licchavi4: P('#a87048', '#2a1c20', '#4a76b0', '#365a8a', '#f4cf7d', { top: '#6c97cc', gown: 0 }),
  // 天神与魔
  brahma: P('#c99468', '#6a4a34', '#fdf3de', '#e0cfa8', '#f0b451', { bun: 1, robe: 1, beard: '#6a4a34' }), // 梵天
  shakra: P('#c08a5c', '#241a1e', '#e8b84a', '#c4922c', '#3f7fa8', { top: '#f4d070', crown: 1 }), // 帝释；第 4 章里是魔王假扮的，现形以后用 mara
  goddess: P('#c99468', '#1f1820', '#f3b7c4', '#dc8fa2', '#f4cf7d', { top: '#fbd3da', veil: '#fdf0e6', bun: 1, crown: 1 }), // 第 7 章的天女
  nymph: P('#bd8560', '#1f1820', '#79bfc4', '#579fa6', '#f4cf7d', { top: '#a3dadb', bun: 1 }), nymph2: P('#b57c55', '#1f1820', '#ee9fb0', '#d27a8e', '#f4cf7d', { top: '#f8c3cd', bun: 1 }), nymph3: P('#bd8560', '#2a1c20', '#c3a0dc', '#a07cbe', '#f4cf7d', { top: '#dcc3ee', bun: 1 }), nymph4: P('#b07850', '#1f1820', '#f2c25a', '#d19e38', '#f08a7a', { top: '#f9dc94', bun: 1 }), // 天宫的女子
  // 城里的人（king 之类的老名字 bcStage 里也有：man man2 woman woman2 child farmer merchant minister brahmin guard page oldman lady…）
  raja: P('#a26a44', '#4a3a36', '#8c3340', '#6c2632', '#f0b451', { top: '#a8404a', crown: 1, beard: '#4a3a36' }), // 毗舍离的王
  householder: P('#a8714a', '#4a3a36', '#c98a4a', '#a56c34', '#7a2f3a', { turban: '#f0d9a0', beard: '#4a3a36' }), householder2: P('#9a623f', '#6a6262', '#5b86a4', '#436a86', '#f0b451', { turban: '#e8dcc2', beard: '#6a6262' }),
  poorman: P('#a26a44', '#5a4a42', '#a3927a', '#83745e', '#6a5a4a', { ...bare, top: '#93836e', beard: '#5a4a42' }), poorwoman: P('#a87048', '#33262a', '#97808c', '#77626e', '#6a5a4a', { veil: '#b3a0a8' }),
  porter: P('#94603d', '#241b20', '#e8dcc2', '#c6b694', '#7a2f3a', { top: '#a8543a', gown: 0, turban: '#e9b44c' }), servant: P('#a26a44', '#241b20', '#e8dcc2', '#c9ba98', '#5f8f7a', { ...bare, top: '#d6cab0' }),
};
/** 菩萨的光：名字 → 颜色。文殊偏金橙，观音偏白蓝 */
export const BODHI = { manjushri: '255,176,92', maitreya: '255,138,170', gold: '255,214,120', avalokita: '206,232,255', jagat: '170,214,190', white: '232,238,255', rose: '255,190,200', violet: '214,190,255', green: '184,232,196' };

export function vimalaStage(K, MORE = {}) {
  const { g } = K, FOLK = { ...VIMALA_FOLK, ...MORE }, S = bcStage(K, FOLK), { poly, limb, box, oval, glow, fade, put, wash, lens, cam, u1, curve, shape, flat, sky, arch, vault, tree, bush, lotus, siddhartha, petals, lampstand, couch, mini } = S;
  const person = (who, x, y, o) => { const c = FOLK[who]; if (c?.bald) c.n = c.m = 0; S.person(who, x, y, o); };

  /** 城里的小楼。窄于 40 的照 48 宽整栋缩小，不然屋顶的弧和檐口会糊成一团 */
  const townhouse = (x, y, w, h, i = 0, o) => (w >= 40 ? S.townhouse(x, y, w, h, i, o) : put(x, y, w / 48, () => S.townhouse(0, 0, 48, (h * 48) / w, i, o)));

  // ── 光 ──
  /** 佛：最大最稳的暖金光。(x, y) 光心；r 平常 21；bright 1，放光时 1.6 */
  const buddha = (x, y, now, { r = 21, a = 1, bright = 1 } = {}) => { if (a <= 0.01 || r <= 0) return; const q = 1 + 0.025 * Math.sin(now * 0.8); glow(x, y, r * 8 * q, 0.3 * a * Math.min(1.6, bright), '255,214,130'); fade(a, () => { for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU + now * 0.03, l = r * (n % 2 ? 3 : 2.3) * q, w = 0.055; shape('rgba(255,236,176,.2)', () => { g.moveTo(x + Math.cos(t - w) * r, y + Math.sin(t - w) * r); g.lineTo(x + Math.cos(t) * l, y + Math.sin(t) * l); g.lineTo(x + Math.cos(t + w) * r, y + Math.sin(t + w) * r); }); } }); siddhartha(x, y, now * 0.5, { r, a, bright }); };
  /** 菩萨：小一些、带颜色的光，下面托一朵小莲花（seat 0 不画莲花）。c 是 BODHI 里的名字；r 平常 11 */
  const bodhi = (x, y, now, { c = 'white', r = 11, a = 1, seat = 1 } = {}) => { if (a <= 0.01 || r <= 0) return; const col = BODHI[c] ?? c, q = 1 + 0.05 * Math.sin(now * 1.3 + x), yy = y + Math.sin(now * 0.9 + x) * 1.2; glow(x, yy, r * 5.4 * q, 0.6 * a, col); glow(x, yy, r * 2.4 * q, 0.95 * a, col); const z = g.createRadialGradient(x, yy, 0, x, yy, r * 1.3); z.addColorStop(0, `rgba(255,254,246,${a})`); z.addColorStop(0.5, `rgba(255,250,232,${0.95 * a})`); z.addColorStop(0.72, `rgba(${col},${0.9 * a})`); z.addColorStop(1, `rgba(${col},0)`); g.fillStyle = z; g.fillRect(x - r * 1.3, yy - r * 1.3, r * 2.6, r * 2.6); if (seat) fade(a, () => { for (const [t, c2] of [[-1.15, '#f3b3bf'], [1.15, '#f3b3bf'], [-0.6, '#fbd9de'], [0.6, '#fbd9de'], [0, '#fff3f2']]) put(x, yy + r * 2.5, r / 15, () => shape(c2, () => { g.moveTo(0, 0); g.quadraticCurveTo(-7, -9, 0, -19); g.quadraticCurveTo(7, -9, 0, 0); }), t); }); };

  // ── 坐着听的人 ──
  const ROBES = [['#d98a35', '#b56a22'], ['#b8652f', '#92481c'], ['#e0a838', '#ba8420'], ['#9a7a52', '#765a38'], ['#cf9a5c', '#a87640'], ['#a8502f', '#823a20']];
  /** 一个盘腿坐着的小比丘（背景用）；face 朝哪边；bow 低头 */
  const mininun = (x, y, k, i = 0, face = 1, bow = 0) => put(x, y, k, () => { const [c, d] = ROBES[((i % 6) + 6) % 6], sk = ['#a56b45', '#82502f', '#b57c55', '#94603d'][((i % 4) + 4) % 4]; shape(c, () => { g.moveTo(-17, 0); g.quadraticCurveTo(-19, -9, -10, -13); g.quadraticCurveTo(-11, -30, 0, -32); g.quadraticCurveTo(10, -30, 10, -13); g.quadraticCurveTo(19, -9, 18, 0); }); poly([[-8, -28], [0, -31], [9, -14], [4, -10]], d); limb([[-13, -3], [13, -3]], d, 2.4); oval(3 + bow * 4, -39 + bow * 4, 6.6, 7.6, sk); }, 0, face);
  /** 一排排坐着的比丘：x0–x1，最前一排脚底 y，每排 m 个 */
  const sangha = (x0, x1, y, m, k, { rows = 2, face = 1, o = 0, bow = 0 } = {}) => { for (let r = 0; r < rows; r++) for (let n = 0; n < m; n++) { const i = r * m + n + o, f = (rows - 1 - r); mininun(lerp(x0, x1, (n + 0.5 + (r % 2 ? 0.25 : -0.2)) / m), y - f * 15 * k, k * (1 - f * 0.09), i * 5 + r * 2, face, bow); } };
  /** 大一点的坐姿：盘腿坐在草垫上，用 person 的长相 */
  const seated = (who, x, y, o = {}) => { oval(x, y + 1, 30 * (o.k ?? 1), 5 * (o.k ?? 1), o.mat ?? '#c9b862'); person(who, x, y - 2, { sit: 1, seat: 9, legs: 'cross', ...o }); };

  // ── 草木 ──
  /** 芒果树（庵摩罗就是芒果）：树冠浓绿、挂金黄的果子 */
  const mango = (x, y, k, now = 0, { c = '#4f8f5a', d = '#3a7348', e = '#6fae6a', fruit = 1, jewel = 0 } = {}) => put(x, y, k, () => { const w = Math.sin(now * 0.6 + x) * 1.2; shape(jewel > 0.5 ? '#d8a94a' : '#7a5640', () => { g.moveTo(-14, 1); g.quadraticCurveTo(-7, -20, -8, -62); g.lineTo(9, -62); g.quadraticCurveTo(8, -20, 16, 1); }); limb([[0, -56], [-26, -84]], jewel > 0.5 ? '#d8a94a' : '#7a5640', 7); limb([[2, -56], [30, -86]], jewel > 0.5 ? '#d8a94a' : '#7a5640', 7); for (const [u, v, r, q] of [[-42, -92, 27, d], [42, -94, 28, d], [0, -122, 32, d], [-22, -106, 29, c], [24, -110, 29, c], [0, -88, 26, c], [-8, -128, 17, e], [30, -122, 14, e], [-36, -104, 13, e]]) oval(u + w, v, r * 1.2, r, q); if (fruit) for (let n = 0; n < 9; n++) { const u = -52 + n * 13 + w, v = -84 - Math.sin(((n + 0.5) / 9) * Math.PI) * 14 + (n % 3) * 5, h = 9 + (n % 2) * 4; limb([[u, v], [u, v + h]], '#8a6a3a', 1.2); oval(u + 0.6, v + h + 4.4, 3.9, 5.4, jewel > 0.5 ? ['#7fd6e0', '#f2a0b4', '#fff0b8'][n % 3] : n % 2 ? '#f0b03c' : '#e8873c', 0.25); } });

  // ── 座椅 ──
  const lionhead = (x, y, k, f = 1) => put(x, y, k, () => { oval(0, 0, 11, 11, '#b9782c'); oval(2, 1, 7.4, 7.6, '#f0c25c'); oval(6, 3.4, 4, 3, '#fbe09a'); oval(8.8, 1.8, 1.4, 1.1, '#7a4a20'); oval(3, -1.4, 1, 1.2, '#7a4a20'); }, 0, f);
  /** 佛坐的狮子座：底边中点 (x, y)，坐面离地 38×k，光心放在 y - 84×k */
  const lionseat = (x, y, k) => put(x, y, k, () => { shape('#c9873a', () => { g.moveTo(-33, -36); g.lineTo(-33, -92); g.quadraticCurveTo(-30, -130, 0, -142); g.quadraticCurveTo(30, -130, 33, -92); g.lineTo(33, -36); }); shape('#a8404a', () => { g.moveTo(-26, -36); g.lineTo(-26, -90); g.quadraticCurveTo(-23, -122, 0, -132); g.quadraticCurveTo(23, -122, 26, -90); g.lineTo(26, -36); }); box(-58, -8, 116, 8, '#a8693c', 2); box(-50, -30, 100, 22, '#d8a045', 3); box(-56, -39, 112, 10, '#f0c25c', 4); for (let n = -3; n <= 3; n++) oval(n * 11, -19, 3.4, 3.4, n % 2 ? '#c2413c' : '#3a979c'); lionhead(-50, -20, 0.92, -1); lionhead(50, -20, 0.92, 1); });
  /** 第 6 章那种从远方飞来的大座椅：底边中点 (x, y)，坐面离地 96×k（人站在旁边像小孩），有台阶；坐的人放在 (x, y - 96×k) */
  const highseat = (x, y, k, now = 0, i = 0) => put(x, y, k, () => { const [c, d, q] = [['#a8404a', '#842c38', '#f4cf7d'], ['#2f7f8f', '#22616e', '#f4cf7d'], ['#7a5aa0', '#5e4480', '#f4cf7d']][((i % 3) + 3) % 3]; glow(0, -110, 110, 0.35); shape('#d8a045', () => { g.moveTo(-44, -90); g.lineTo(-48, -186); g.quadraticCurveTo(-30, -232, 0, -240); g.quadraticCurveTo(30, -232, 48, -186); g.lineTo(44, -90); }); shape(c, () => { g.moveTo(-35, -92); g.lineTo(-38, -184); g.quadraticCurveTo(-24, -220, 0, -228); g.quadraticCurveTo(24, -220, 38, -184); g.lineTo(35, -92); }); for (let r = 0; r < 4; r++) for (let n = -1; n <= 1; n++) oval(n * 19 + (r % 2) * 8 - 4, -112 - r * 24, 2.4, 2.4, q); box(-60, -98, 120, 14, '#f0c25c', 5); box(-52, -84, 104, 72, d); for (const u of [-42, 0, 42]) { box(u - 5, -84, 10, 72, '#d8a045'); } lionhead(-22, -50, 1.2, -1); lionhead(22, -50, 1.2, 1); box(-66, -13, 132, 13, '#c9873a', 3); for (let n = 0; n < 9; n++) oval(-56 + n * 14, -91, 3, 3, n % 2 ? '#fff4d8' : '#c2413c'); oval(0, -240, 6, 7, '#7fd6e0'); });

  /** 大座椅脚下的高台阶，要让人看出椅子有多高：底边中点 (x, y)，高 h；椅子放在 (x, y - h) */
  const plinth = (x, y, k, i = 0, h = 40) => { const w = 62 * k, [c, d] = [['#842c38', '#6a2230'], ['#22616e', '#1a4c58'], ['#5e4480', '#4a3568']][((i % 3) + 3) % 3]; box(x - w, y - h, w * 2, h, c); box(x + w * 0.62, y - h, w * 0.38, h, d); for (const u of [-1, -0.34, 0.34, 1]) box(x + u * (w - 3) - 2, y - h, 4, h, '#d8a045'); for (let n = 0; n < 3; n++) box(x - 11 + n * 1.5, y - (h * (n + 1)) / 3, 22 - n * 3, h / 3, ['#e8c27a', '#d8a045', '#c9873a'][n]); box(x - w - 5, y - 5, w * 2 + 10, 5, '#c9873a', 2); };

  // ── 病床上的维摩诘 ──
  /** 床：底边中点 (x, y)，长约 150×k，床头在右；他靠在床头、脸朝左（face 1 时）。up 0 靠着 → 1 坐直；point 0–1 抬手指着来人；nod 低头；who 换人时用；empty 1 只画床 */
  const sickbed = (x, y, k, now, { up = 0, point = 0, nod = 0, face = 1, empty = 0, h1, h2 } = {}) => put(x, y, k, () => {
    // 靠墙那一面的雕花背板：颜色深，白衣的他在前面才看得清
    shape('#d8a045', () => { g.moveTo(-14, -28); g.lineTo(-14, -84); g.bezierCurveTo(-12, -112, 12, -116, 27, -132); g.bezierCurveTo(42, -116, 66, -112, 68, -84); g.lineTo(68, -28); }); shape('#8f4a48', () => { g.moveTo(-9, -30); g.lineTo(-9, -83); g.bezierCurveTo(-7, -106, 14, -110, 27, -124); g.bezierCurveTo(40, -110, 61, -106, 63, -83); g.lineTo(63, -30); }); for (let n = 0; n < 5; n++) oval(-1 + n * 14, -88 - Math.sin((n / 4) * Math.PI) * 15, 2.6, 2.6, '#e0b050');
    for (const u of [-68, 66]) { limb([[u, 0], [u, -26]], '#8a5a34', 7); oval(u, -12, 5, 5, '#d8a045'); } box(60, -78, 9, 72, '#8a5a34', 3); oval(64.5, -80, 6.4, 6.4, '#d8a045'); box(-74, -32, 148, 11, '#a8693c', 3); box(-70, -41, 138, 11, '#f7eedb', 5);
    oval(50, -56, 12, 17, '#e9dcc0', -0.24); oval(46, -58, 11, 16, '#fdf6e6', -0.24);
    if (!empty) { const b = Math.sin(now * 1.2) * 0.6; person('vimala', 26, -38, { face: -1, sit: 1, seat: 3, legs: 'cross', lean: lerp(-0.42, 0.04, up), nod: nod + lerp(0.34, 0.04, up), breath: b, h1: h1 ?? (point > 0.02 ? [lerp(18, 40, point), lerp(-14, -50 - Math.sin(now * 2) * 2, point)] : [19, -10]), h2: h2 ?? [24, -8] }); }
    const m = Math.sin(now * 1.2) * 0.8, kx = empty ? -10 : 20; shape('#7fa0a8', () => { g.moveTo(-71, -30); g.quadraticCurveTo(-72, -52, -56, -53); g.quadraticCurveTo(-36, -57 - m, -14, -55 - m); g.quadraticCurveTo(kx - 4, -58 - m, kx + 14, -49); g.quadraticCurveTo(kx + 19, -38, kx + 10, -28); g.quadraticCurveTo(-30, -20, -71, -28); }); curve('#5f828c', 2, () => { g.moveTo(-60, -42); g.quadraticCurveTo(-30, -50, 2, -38); }); limb([[-70, -29], [-30, -23], [kx + 9, -28]], '#f0d9a0', 2.6);
  }, 0, face);

  // ── 整屏的布景（地面 y = 230）──
  /** 庵摩罗园的法会。time day / dawn / dusk / night；seat 0 不画狮子座与佛；bright 佛放光；folk 0 不画听众；jewel 0 → 1 满地珍宝；a 佛光浓淡；bodhis 0 不画菩萨的光 */
  function amra(v, now, { time = 'day', seat = 1, bright = 1, folk = 1, jewel = 0, a = 1, bodhis = 1, fall = 1 } = {}) {
    const n0 = time === 'night', J = cl(jewel), G = n0 ? ['#2f4a60', '#27405a'] : time === 'dusk' ? ['#95916a', '#83895f'] : ['#a5c98a', '#8cb873'], T = n0 ? { c: '#2f5a5e', d: '#26494f', e: '#3f7470' } : time === 'dusk' ? { c: '#74805a', d: '#5f6e4e', e: '#93945f' } : {}, F = n0 ? { c: '#33586a', d: '#2b4b5e', e: '#33586a' } : { c: '#86bb86', d: '#74aa79', e: '#9ac994' };
    sky(time, v, now, { sun: n0 ? [90, 36, 15] : time === 'dusk' ? [90, 132, 20] : [84, 26, 16], hills: n0 ? ['#2a3a66', '#27385a'] : ['#a8c4b8', '#8fb79a'], y: 190 });
    lens(v, 0.5, () => { flat(192, G[0]); for (let n = -7; n < 14; n++) mango(n * 74 + RN[n + 9] * 24, 208, 0.62 + RN[n + 30] * 0.14, now, { ...F, fruit: 0 }); });
    if (J > 0.01) lens(v, 0.5, () => fade(J, () => { flat(196, '#f3d9a4'); for (let n = -7; n < 14; n++) { mango(n * 74 + RN[n + 9] * 24, 208, 0.62 + RN[n + 30] * 0.14, now, { c: ['#8fd3d6', '#f0b3c4', '#c9b3ea'][(n + 9) % 3], d: ['#6fb9c0', '#dc93a8', '#ab93d4'][(n + 9) % 3], e: '#fdf3de', fruit: 0, jewel: 1 }); } }));
    lens(v, 1, () => {
      flat(220, G[1]); if (J > 0.01) fade(J, () => { flat(220, '#f0cd86'); for (let r = 0; r < 5; r++) { const y = 226 + r * 13 + r * r * 2, w = 25 + r * 5; for (let n = -22; n < 26; n++) { const x = 200 + n * w * 1.7 + (r % 2) * w * 0.85; if (x < -700 || x > 1100) continue; poly([[x - w * 0.8, y], [x, y - 5 - r], [x + w * 0.8, y], [x, y + 5 + r]], ['#7fc4cc', '#e98a9a', '#fdf6e6', '#b79ae0', '#8ccf9f'][(((n * 3 + r) % 5) + 5) % 5]); } } });
      for (const [x, k] of [[-130, 1.5], [452, 1.55], [-330, 1.35], [640, 1.4]]) mango(x, 232, k, now, J > 0.5 ? { c: '#7fcdd2', d: '#5fb0ba', e: '#fdf3de', jewel: 1 } : T);
      if (seat) { mango(AMRA.seat + 4, 228, 1.75, now, J > 0.5 ? { c: '#f0b3c4', d: '#dc93a8', e: '#fff3e6', jewel: 1 } : T); lionseat(AMRA.seat, 230, 1); }
      if (folk) { sangha(-300, 176, 226, 11, 0.62, { rows: 2 }); if (J > 0.3) for (let n = 0; n < 9; n++) put(-60 + n * 26, 233, 1, () => lotus(0, 0, 0.6 * J, '#f09aac', '#fbd3da')); }
      if (folk && bodhis) ['rose', 'white', 'green', 'violet'].forEach((c, n) => bodhi(392 + n * 34, 190 - (n % 2) * 16, now, { c, r: 6.6 }));
      if (seat) buddha(AMRA.light[0], AMRA.light[1], now, { bright: bright + J * 0.5, a });
    });
    if (fall) lens(v, 1, () => petals(now, 0.8, ['#fdf3de', '#f3d27a', '#f7b7c0'], 14));
  }
  /** 毗舍离全景：三重城墙，里面一层层屋顶；城门在 x = 200。time；folk 城门口进出的人 */
  function vaishali(v, now, { time = 'day', folk = 1, open = 1 } = {}) {
    const n0 = time === 'night' ? 1 : 0, W = n0 ? 1 : 0; sky(time, v, now, { sun: n0 ? [330, 34, 15] : time === 'day' ? [330, 28, 17] : [84, 128, 20], hills: n0 ? ['#232c60', '#20264f'] : ['#a3bdb4', '#8fb08c'], y: 190 });
    lens(v, 0.6, () => { flat(196, n0 ? '#23294f' : '#a8bf83'); for (let n = -9; n < 17; n++) townhouse(n * 48 + RN[n + 20] * 14, 196, 42, 42 + RN[n + 60] * 34, n + 12, { night: n0, lit: n0 && n % 3 ? 1 : 0 }); S.mansion(96, 196, 0.62, { night: n0, lit: n0 }); S.mansion(308, 196, 0.66, { night: n0, lit: n0 }); S.wall(-1500, 1900, 200, 22, W); });
    lens(v, 0.8, () => { for (let n = -7; n < 13; n++) townhouse(n * 62 + RN[n + 40] * 14, 218, 54, 28 + RN[n + 70] * 18, n + 13, { night: n0, lit: n0 && n % 2 }); S.wall(-1500, 1900, 220, 24, W); });
    lens(v, 1, () => { S.wall(-1500, 1900, 236, 42, W); for (const x of [-250, -20, 420, 650]) { box(x - 21, 168, 42, 70, n0 ? '#5f5788' : '#e9cfa2'); arch(x, 206, 9, 26, n0 ? '#1f1c42' : '#7a4a42'); vault(x - 23, x + 23, 168, 17, n0 ? '#4b355e' : '#c4633f', n0 ? '#3a294a' : '#9f4a30'); } S.gate(200, 238, 0.74, { open, night: n0 }); flat(236, n0 ? '#2f3460' : '#b5c07c'); poly([[174, 236], [226, 236], [330, 520], [60, 520]], n0 ? '#4a4672' : '#ecd2a0'); for (const [x, k] of [[-120, 1], [40, 0.6], [366, 0.66], [520, 1.05]]) mango(x, 250, k, now, n0 ? { c: '#2f5a5e', d: '#26494f', e: '#3f7470' } : {}); if (folk) { S.crowd(96, 176, 247, 4, 0.52, now, { rows: 1 }); S.crowd(226, 306, 247, 4, 0.52, now, { rows: 1, o: 11 }); } });
  }
  /** 摊子：布棚底下一张台子。底边中点 (x, y)；i 换颜色与货 */
  const stall = (x, y, k, i = 0) => put(x, y, k, () => { const [c, d] = [['#c2413c', '#fdf3de'], ['#3a979c', '#fdf3de'], ['#e0a040', '#a8404a']][((i % 3) + 3) % 3]; for (const u of [-38, 38]) limb([[u, 0], [u, -88]], '#8a5a34', 4); box(-42, -34, 84, 8, '#a8693c', 2); box(-38, -26, 76, 26, '#c98a4e'); for (let n = 0; n < 6; n++) poly([[-48 + n * 16, -92], [-32 + n * 16, -92], [-31 + n * 16.4, -74], [-49 + n * 16.4, -74]], n % 2 ? d : c); limb([[-48, -93], [48, -93]], '#8a5a34', 3); if (i % 3 === 0) for (let n = 0; n < 7; n++) oval(-28 + n * 9.4, -39 - (n % 2) * 3, 5.4, 5.4, n % 2 ? '#f0b03c' : '#e8873c'); else if (i % 3 === 1) for (let n = 0; n < 4; n++) { oval(-27 + n * 18, -42, 7, 8, '#b8652f'); box(-30 + n * 18, -53, 6, 6, '#92481c', 1); } else for (let n = 0; n < 4; n++) box(-34 + n * 17, -46, 14, 12, ['#c94a68', '#5b86b4', '#f3ead9', '#8a62a8'][n], 2); });
  /** 街口。time；shift 房子往左移多少；stalls 0 不画摊子；poor 1 穷人住的街：矮土屋、补过的布 */
  function market(v, now, { time = 'day', shift = 0, stalls = 1, poor = 0 } = {}) {
    if (!poor) S.street(v, now, { time, deck: 0, shift }); else { const n0 = time === 'night'; sky(time, v, now, { hills: null }); lens(v, 0.55, () => { flat(200, n0 ? '#2a2a56' : '#d9bd92'); for (let n = -8; n < 15; n++) { const x = n * 64 + RN[n + 9] * 14, h = 44 + RN[n + 29] * 22; box(x, 214 - h, 54, h, '#d9bd92'); poly([[x - 7, 214 - h], [x + 27, 192 - h], [x + 61, 214 - h]], '#b99a68'); } }); lens(v, 1, () => { flat(222, '#d3b483'); limb([[-1500, 222], [1900, 222]], '#b8945f', 4); for (let n = -6; n < 11; n++) { const x = n * 112 + 8 + RN[n + 19] * 14, h = 62 + RN[n + 49] * 16, c = ['#b98a5e', '#c49a6c', '#a87c54'][(n + 9) % 3]; box(x, 224 - h, 88, h, c); poly([[x - 11, 226 - h], [x + 42, 188 - h], [x + 99, 226 - h]], '#9a7a45'); for (let q = 0; q < 6; q++) limb([[x - 4 + q * 17, 223 - h], [x + 10 + q * 12, 205 - h]], '#7f6236', 2); box(x + 32, 224 - h * 0.62, 24, h * 0.62, '#4f3528'); if (n % 2) { poly([[x + 62, 236 - h], [x + 84, 238 - h], [x + 83, 262 - h], [x + 63, 260 - h]], '#8d8296'); box(x + 68, 245 - h, 9, 9, '#b9a06e'); } limb([[x + 8, 218 - h * 0.4], [x + 20, 212 - h * 0.4], [x + 16, 226 - h * 0.6]], '#8f6a44', 1.6); } }); }
    if (stalls && !poor) lens(v, 1, () => { for (let n = -3; n < 6; n++) { const x = 60 + n * 290 - shift; if (x > -900 && x < 1300) stall(x, 226, 0.95, n + 3); } });
  }
  /** 维摩诘家门口：一道白墙、宅门、院里的楼和芒果树。open 门开多少；time；lit 窗里亮 */
  function manor(v, now, { time = 'day', open = 1, lit = time === 'night' ? 1 : 0, inside } = {}) {
    const n0 = time === 'night' ? 1 : 0, [w, d, r] = n0 ? ['#7a78a8', '#5f5c8c', '#4b355e'] : time === 'dusk' ? ['#f6d3b4', '#d9a888', '#b0563c'] : ['#fdf6e6', '#e2d2b2', '#c4633f']; sky(time, v, now, { sun: n0 ? [90, 34, 15] : time === 'dusk' ? [70, 130, 20] : [80, 26, 16], hills: null });
    lens(v, 0.6, () => { flat(200, n0 ? '#2a2d58' : '#d9c493'); for (let n = -9; n < 16; n++) if (n < 1 || n > 6) townhouse(n * 60 + RN[n + 9] * 12, 214, 52, 60 + RN[n + 39] * 30, n + 12, { night: n0, lit: n0 && n % 2 }); });
    lens(v, 0.82, () => { S.mansion(236, 222, 1.28, { night: n0, lit, floors: 3 }); S.mansion(110, 222, 0.8, { night: n0, lit, floors: 2 }); S.mansion(366, 222, 0.8, { night: n0, lit, floors: 2 }); });
    lens(v, 1, () => { for (const [x, k] of [[-10, 1.2], [470, 1.25]]) mango(x, 214, k, now, n0 ? { c: '#2f5a5e', d: '#26494f', e: '#3f7470' } : {}); box(-1500, 178, 1690, 52, w); box(282, 178, 1700, 52, w); box(-1500, 214, 1690, 16, d); box(282, 214, 1700, 16, d); box(-1500, 172, 1696, 8, r); box(276, 172, 1700, 8, r); flat(228, n0 ? '#48406e' : time === 'dusk' ? '#c9a07c' : '#e6cfa0'); limb([[-1500, 229], [1900, 229]], n0 ? '#5d5488' : '#c9a87a', 3); S.gate(MANOR.door, 230, 0.72, { open, night: n0, inside }); poly([[208, 230], [264, 230], [330, 330], [140, 330]], n0 ? '#5a5282' : '#f3e2bc'); });
  }
  /** 他那间屋子。time；empty 0 摆满 → 1 空得只剩床；big 0 → 1 墙往后退、屋子变得极大；bed 0 不画床；bedO 给 sickbed 的选项 */
  function room(v, now, { time = 'day', empty = 0, big = 0, bed = 1, bedO = {}, lamp = time === 'day' ? 0 : 1 } = {}) {
    const n0 = time === 'night', H = n0 ? { a: '#2c2450', b: '#4a3a66', p: '#6a5a90', t: '#a8693c', f: '#3d2f56', l: '#4a3a66', w: ['#0c1236', '#27336b'] } : time === 'dusk' ? { a: '#b0685c', b: '#e0a078', p: '#f6d3b4', t: '#a8543a', f: '#8a5148', l: '#9c6054', w: ['#8a4c78', '#f6bb78'] } : { a: '#e8c08e', b: '#f8e3ba', p: '#fdf6e6', t: '#c4633f', f: '#b9805a', l: '#c99068', w: ['#8fcad2', '#dcebcf'] }, q = 1 - 0.5 * cl(big), full = 1 - cl(empty); wash([H.a, H.b], -80, 226);
    lens(v, lerp(0.8, 0.45, big), () => put(200, 222, q, () => { for (let n = -12; n < 13; n++) { const x = n * 128 + 64; arch(x, -48, 27, 96, H.p); g.save(); g.beginPath(); g.rect(x - 24, -152, 48, 100); g.clip(); arch(x, -52, 22, 84, H.w[0]); oval(x, -44, 34, 34, H.w[1]); g.restore(); limb([[x - 29, -49], [x + 29, -49]], H.t, 5); box(x + 56, -400, 16, 402, H.p); box(x + 52, -10, 24, 12, H.t, 2); box(x + 52, -196, 24, 8, H.t, 2); } box(-3000, -212, 6000, 9, H.t); box(-3000, -6, 6000, 9, H.t); }));
    lens(v, 1, () => { flat(222, H.f); limb([[-1500, 222], [1900, 222]], H.t, 3); for (let r = 0; r < 5; r++) limb([[-1500, 230 + r * 10 + r * r * 5], [1900, 230 + r * 10 + r * r * 5]], H.l, 1.6); for (let n = -16; n < 24; n++) limb([[200 + (n - 4) * 46, 223], [200 + (n - 4) * 86, 420]], H.l, 1.6);
      if (time === 'day') for (let n = -3; n < 6; n++) poly([[60 + n * 150, 226], [104 + n * 150, 226], [70 + n * 150, 300], [4 + n * 150, 300]], 'rgba(255,240,200,.22)');
      if (full > 0.02) fade(full, () => { for (const [x, i] of [[-190, 0], [-60, 1], [90, 2], [430, 0], [570, 1]]) { oval(x, 238, 40, 7, ['#a8404a', '#2f7f8f', '#7a5aa0'][i]); oval(x, 237, 30, 4.6, '#f0d9a0'); } couch(-130, 230, 0.86); put(136, 230, 1, () => { box(-22, -30, 44, 6, '#a8693c', 2); limb([[-16, -24], [-20, 0]], '#8a5a34', 4); limb([[16, -24], [20, 0]], '#8a5a34', 4); oval(-6, -40, 9, 10, '#3a979c'); box(-9, -54, 6, 7, '#2b777c', 1); oval(12, -33, 9, 4, '#d8a045'); for (let n = 0; n < 3; n++) oval(7 + n * 5, -37, 3.6, 3.6, '#e8873c'); }); couch(480, 230, 0.86, '#7fb7a8', '#2f7f8f'); for (const x of [-250, 400]) lampstand(x, 230, 0.95, now, Math.max(lamp, 0.05)); });
      if (bed) { if (lamp) lampstand(368, 230, 0.8, now, lamp); sickbed(ROOM.bed, 230, 1, now, bedO); } });
  }
  return { ...S, FOLK, person, townhouse, buddha, bodhi, mininun, sangha, seated, mango, lionhead, lionseat, highseat, plinth, sickbed, stall, amra, vaishali, market, manor, room };
}
