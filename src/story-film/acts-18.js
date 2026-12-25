// 《使徒行传》第 18 章「讲成故事」：一张空凳子上的帐棚匠，夜里那句「不要怕」，没轮到他开口的审判台，和很会讲话的亚波罗。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK } from './acts-stage.js';

const EXTRA = {
  ...ACTS_FOLK,
  apollos: { ...FOLK.man, skin: '#96603c', hair: '#17131a', top: '#f1ead8', cloth: '#f1ead8', shade: '#cfc6ae', sash: '#2f8f8a', beard: '#17131a', edge: '#e0b060' },
  gallio: { ...FOLK.governor }, titius: { ...FOLK.man, hair: '#8a6a44', beard: '#8a6a44', top: '#7f9fc0', cloth: '#7f9fc0', shade: '#5f7f9f', sash: '#f1ead8' },
  crispus: { ...FOLK.elder, hair: '#8a8078', beard: '#8a8078', top: '#6a5a8f', cloth: '#6a5a8f', shade: '#51446f', wrap: '#e9e2d0', band: '#6a5a8f', sash: '#e8cf9a' },
  scribe: { ...FOLK.servant, gown: 1, top: '#d8c9a8' },
};
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b), k = cl(t); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], k))).join(',')})`; };
const mod = (x, m) => ((x % m) + m) % m;

/** 希腊、罗马城里共用的东西 */
const greek = (K) => {
  const { g } = K, S = bibleStage(K, EXTRA), { poly, limb, box, oval, glow, fade, put, person } = S;
  /** 正在走：这个参数还没走到，就给走路的相位 */
  const go = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2 ? now * 7 : null);
  const heading = (p, B, key, rest) => { const d = (B.p[key] ?? p[key]) - p[key]; return Math.abs(d) > 1.2 ? Math.sign(d) : rest; };
  const column = (x, y, h, w = 16, c = '#eadfca', d = '#c9b999') => { box(x - w / 2, y - h, w, h, c); box(x + w * 0.14, y - h, w * 0.36, h, d); for (const u of [-0.24, 0]) limb([[x + w * u, y - h + 4], [x + w * u, y - 4]], d, 1); box(x - w * 0.72, y - h - 6, w * 1.44, 7, c, 1); box(x - w * 0.72, y - 6, w * 1.44, 7, d, 1); };
  const temple = (x, y, k, c = '#efe4cd', d = '#cdbb98') => put(x, y, k, () => { for (let n = 0; n < 3; n++) box(-74 + n * 5, -5 - n * 5, 148 - n * 10, 5, n % 2 ? d : c); box(-54, -64, 108, 50, '#8f7c68'); box(-12, -56, 24, 42, '#5b4a44'); for (let n = 0; n < 6; n++) column(-55 + n * 22, -15, 50, 9, c, d); box(-64, -78, 128, 9, c); poly([[-68, -78], [0, -102], [68, -78]], d); poly([[-52, -80], [0, -98], [52, -80]], '#b8785a'); });
  /** 红瓦白墙的房子一排一排：y 地面，k 大小，t 夜色，lit 多少窗亮着 */
  const town = (y, k, t = 0, lit = 0, seed = 0, x0 = -1500, x1 = 1900) => { const w = 62 * k; for (let n = 0; n * w + x0 < x1; n++) { const i = (n * 7 + seed) % 180, x = x0 + n * w, h = (32 + RN[i] * 40) * k; box(x, y - h, w + 1, h + 30, mix(['#eedfc3', '#e0c9a4', '#f2e8d4', '#d8b98e'][i % 4], ['#2b3158', '#242a4e', '#323862'][i % 3], t)); poly([[x - 4 * k, y - h], [x + w / 2, y - h - (11 + RN[i + 9] * 9) * k], [x + w + 4 * k, y - h]], mix(i % 2 ? '#c8704c' : '#b8603f', i % 2 ? '#3d2f58' : '#352a50', t)); for (const u of [0.22, 0.6]) { const on = RN[i + (u > 0.5 ? 200 : 260)] < lit; box(x + w * u, y - h * 0.62, 9 * k, 12 * k, on ? '#ffcf82' : mix('#86604a', '#171a38', t), 1); if (on && k > 0.5) glow(x + w * u + 4 * k, y - h * 0.62 + 6 * k, 22 * k, 0.35); } } };
  /** 哥林多城后面的大石山 */
  const crag = (x, y, k, c = '#a98f7c', d = '#8b7466') => { poly([[x - 230 * k, y], [x - 150 * k, y - 62 * k], [x - 96 * k, y - 122 * k], [x - 58 * k, y - 128 * k], [x - 20 * k, y - 146 * k], [x + 44 * k, y - 138 * k], [x + 78 * k, y - 110 * k], [x + 130 * k, y - 60 * k], [x + 230 * k, y]], c); poly([[x + 6 * k, y], [x + 22 * k, y - 80 * k], [x - 4 * k, y - 142 * k], [x + 44 * k, y - 138 * k], [x + 78 * k, y - 110 * k], [x + 130 * k, y - 60 * k], [x + 230 * k, y]], d); for (let n = 0; n < 5; n++) box(x + (-20 + n * 13) * k, y - (149 - n * 1.6) * k, 8 * k, 7 * k, d); };
  /** 远处的小人：脚在 (x, y)，高约 62；up 举手 */
  const COAT = ['#c96f4c', '#4f8a8f', '#e2c27a', '#8a6a9f', '#7f9f6a', '#d8c9a8', '#a8503f', '#5f7fa8'];
  const mini = (x, y, k, i, face = 1, up = 0, dim = 0) => put(x, y, k, () => { const c = mix(COAT[mod(i, 8)], '#232849', dim), sk = mix(['#a56b45', '#94603d', '#b57c55'][mod(i, 3)], '#232849', dim), hr = mix(['#2a1c1a', '#4a3024', '#8a8078'][mod(i * 5, 3)], '#171a38', dim); limb([[-3, -2], [-3, -12]], sk, 3.4); limb([[4, -2], [4, -12]], sk, 3.4); poly([[-6, -46], [6, -46], [10, -6], [-9, -6]], c); limb([[-5, -44], [5, -44]], c, 5); limb([[4, -42], [lerp(8, 13, up), lerp(-30, -50, up)], [lerp(9, 11, up), lerp(-22, -64, up)]], sk, 3.6); oval(0, -55, 6, 7, hr); oval(1.6, -54, 5, 6, sk); }, 0, face);
  const stool = (x, y, h = 22) => { for (const u of [-11, 9]) limb([[x + u, y], [x + u * 0.8, y - h]], '#6b4530', 4); box(x - 16, y - h - 3, 31, 6, '#9a6a44', 2); };
  /** 卷起来的帐棚布 */
  const roll = (x, y, w, r, c = '#b08a5c', d = '#8a6440') => { box(x - w / 2, y - r * 2, w, r * 2, c, r * 0.6); for (const u of [-0.28, 0.24]) box(x + w * u - 2, y - r * 2, 4, r * 2, d); oval(x + w / 2 - 2, y - r, r * 0.6, r, d); oval(x + w / 2 - 2, y - r, r * 0.3, r * 0.5, c); };
  const loaf = (x, y, k = 1) => { oval(x, y - 4 * k, 12 * k, 5.4 * k, '#c98a48'); oval(x - 1.5 * k, y - 5.4 * k, 9 * k, 3.2 * k, '#e0aa66'); for (const u of [-5, 0, 5]) limb([[x + (u - 1) * k, y - 7 * k], [x + (u + 1) * k, y - 3.6 * k]], '#a86c34', 1.1 * k); };
  /** 摊开的书卷，中点 (x, y) */
  const scroll = (x, y, k = 1, w = 34) => put(x, y, k, () => { box(-w / 2, -9, w, 18, '#f3e6c4'); for (let n = 0; n < 4; n++) limb([[-w / 2 + 5, -5 + n * 3.4], [w / 2 - 5 - (n % 2) * 6, -5 + n * 3.4]], '#a8906a', 0.8); for (const u of [-w / 2, w / 2]) { box(u - 2.6, -12, 5.2, 24, '#e2cd9c', 2); limb([[u, -15], [u, 15]], '#7a5236', 1.8); } });
  /** 背着的小包袱，挂在手杖头上 */
  const pack = (x, y, f = 1) => { limb([[x + 16 * f, y + 20], [x - 22 * f, y - 10]], '#7a5236', 3); oval(x - 24 * f, y, 11, 13, '#c9a878'); poly([[x - 30 * f, y - 10], [x - 18 * f, y - 10], [x - 24 * f, y - 3]], '#a68555'); };
  const veil = (c, a) => { if (a <= 0.01) return; g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(-1600, -900, 3600, 2200); };
  const paving = (y, c, d) => { S.flat(y, c); for (let n = -14; n < 24; n++) limb([[n * 70 - (n - 3) * 6, y + 2], [n * 70 + (n - 3) * 60, y + 260]], d, 1.6); for (const h of [14, 36, 70, 120]) limb([[-1500, y + h], [1900, y + h]], d, 1.4); };
  return { ...S, go, heading, column, temple, town, crag, mini, stool, roll, loaf, scroll, pack, veil, paving, mix };
};
const DAYC = { cx: 200, cy: 140, z: 1 };
const START = {
  street: { ...DAYC, px: -60, look: 0, shut: 0 },
  streetgo: { ...DAYC, px: 240, look: 0, shut: 1 },
  streetlate: { ...DAYC, tell: 0 },
  sack: { cx: 200, cy: 150, z: 1.3, open: 0 },
  shop: { ...DAYC, px: 430, sit: 0, pull: 0, made: 1, gx: 560, hug: 0, days: 0, pack: 0 },
  shopat: { ...DAYC, px: 306, sit: 1, pull: 1, made: 2, gx: 560, hug: 0, days: 0, pack: 0 },
  shopback: { ...DAYC, px: 430, sit: 0, pull: 0, made: 9, gx: 560, hug: 0, days: 0, pack: 0 },
  shopnight: { ...DAYC, px: 262, voice: 0, lift: 0, dawn: 0, bed: 1 },
  roofs: { ...DAYC, many: 0, lift: 0 },
  syn: { ...DAYC, px: 200, tell: 0, up: 0, rage: 0, shake: 0, off: 0 },
  synfar: { ...DAYC, px: 200, tell: 0, up: 0, rage: 0, shake: 0, off: 0 },
  synap: { ...DAYC, px: 200, tell: 0, glance: 0, gone: 0 },
  doors: { ...DAYC, px: 96, cr: 96, fam: 0, shut: 0 },
  yard: { ...DAYC, dip: 0, more: 0, hear: 0 },
  bema: { ...DAYC, px: -90, cry: 0, open: 0, gal: 0, wave: 0, off: 0, look: 0, mob: 0 },
  bemalate: { ...DAYC, px: -90, cry: 0, open: 0, gal: 0, wave: 0, off: 0, look: 0, mob: 0 },
  hillsend: { ...DAYC, px: 20, far: 0 },
  port: { ...DAYC, cut: 0, blow: 0, bx: 420 },
  quay: { ...DAYC, ship: 300, land: 0 },
  away: { ...DAYC, d: 0 },
  hills: { ...DAYC, px: 40, far: 0 },
  table: { ...DAYC, eat: 0, tell: 0, letter: 0 },
};
export const BEATS = chain(START, [
  ['保罗一个人走进哥林多', 'street', 7, { cx: 200, cy: 128, z: 0.78, px: 70 }],
  ['街上什么人都有', 'street', 6, { cx: 140, cy: 168, z: 1.5, px: 132 }],
  ['他的包袱很小', 'sack', 6, { open: 1, z: 1.9, cy: 164 }],
  ['市场边上有一间铺子', 'street', 7, { cx: 292, cy: 160, z: 1.35, px: 232, look: 1 }],
  ['丈夫叫亚居拉', 'shop', 7, { cx: 150, cy: 168, z: 1.55 }],
  ['旁边还有一张凳子', 'shop', 6, { cx: 230, cy: 160, z: 1.25, px: 306, sit: 1, pull: 1 }],
  ['三根针在一块布上走', 'shop', 6, { cx: 214, cy: 194, z: 2.5 }],
  ['到了安息日', 'syn', 7, { cx: 200, cy: 142, z: 0.95, tell: 1 }],
  ['有人点头，有人摇头', 'syn', 6, { cx: 300, cy: 176, z: 1.7 }],
  ['站着两个满身是土的人', 'shopat', 6, { cx: 356, cy: 156, z: 1.4, px: 306, sit: 1, pull: 1, gx: 424, made: 2 }],
  ['保罗把针往布上一插', 'shopat', 6, { cx: 372, cy: 156, z: 1.9, px: 382, sit: 0, hug: 1, pull: 0 }],
  ['就专心传讲', 'syn', 6, { cx: 214, cy: 150, z: 1.4, tell: 1 }],
  ['坐着的人坐不住了', 'syn', 6, { cx: 262, cy: 156, z: 1.25, up: 1, rage: 1, tell: 0 }],
  ['他拎起衣襟，抖了抖', 'syn', 7, { cx: 200, cy: 178, z: 2.4, shake: 1 }],
  ['你们的血归到你们自己头上', 'syn', 6, { cx: 226, cy: 148, z: 1.5, shake: 0, tell: 1 }],
  ['他走出了会堂', 'syn', 6, { cx: 90, cy: 146, z: 1.1, off: 1, px: -70, tell: 0 }],
  ['拐进隔壁那一家', 'doors', 7, { cx: 190, cy: 146, z: 1.05, px: 214 }],
  ['主人叫提多犹士都', 'doors', 6, { cx: 290, cy: 164, z: 1.8, px: 262 }],
  ['两扇门，中间只隔一道墙', 'doors', 6, { cx: 200, cy: 118, z: 0.8, shut: 1 }],
  ['会堂的门开了', 'doors', 6, { cx: 116, cy: 164, z: 1.7, shut: 0, cr: 128 }],
  ['他的妻子、孩子', 'doors', 7, { cx: 226, cy: 158, z: 1.15, cr: 268, fam: 1 }],
  ['许多哥林多人听了也信了', 'yard', 7, { cx: 210, cy: 164, z: 1.35, dip: 1 }],
  ['墙那边的会堂', 'yard', 7, { cx: 170, cy: 130, z: 0.95, more: 1, hear: 1 }],
  ['做帐篷的两个人都睡了', 'shopnight', 6, { cx: 156, cy: 156, z: 1.05 }],
  ['这一回，还有多久', 'shopnight', 5, { cx: 262, cy: 170, z: 2.2 }],
  ['屋里亮了', 'shopnight', 7, { cx: 250, cy: 140, z: 1.3, voice: 1, lift: 1 }],
  ['因为我与你同在', 'shopnight', 6, { cx: 262, cy: 150, z: 1.9 }],
  ['我有许多子民', 'roofs', 7, { cx: 230, cy: 120, z: 0.85, many: 1 }],
  ['他认得的人，还没有几个', 'roofs', 6, { cx: 90, cy: 140, z: 1.6, many: 0.15 }],
  ['天亮了，他拿起针', 'shopat', 6, { cx: 296, cy: 170, z: 1.9, px: 306, sit: 1, pull: 1, made: 2 }],
  ['住了一年六个月', 'shopat', 9, { cx: 186, cy: 140, z: 0.95, days: 1, made: 9 }],
  ['罗马派来一位总督', 'bema', 7, { cx: 270, cy: 124, z: 0.95 }],
  ['一齐冲过来', 'bema', 6, { cx: 170, cy: 156, z: 1.2, px: 150 }],
  ['他们冲着台上喊', 'bema', 6, { cx: 130, cy: 162, z: 1.55, cry: 1 }],
  ['他吸了口气，刚要开口', 'bema', 6, { cx: 152, cy: 160, z: 2.3, cry: 0, open: 1 }],
  ['台上的人先说了', 'bema', 7, { cx: 314, cy: 104, z: 1.9, gal: 1, open: 0.4 }],
  ['你们自己去处理吧', 'bema', 6, { cx: 240, cy: 136, z: 1.2, gal: 0, wave: 1, open: 0 }],
  ['保罗一个字也没有说', 'bema', 6, { cx: 110, cy: 150, z: 1.15, off: 1, px: 40, wave: 0 }],
  ['众人揪住了另一个人', 'bemalate', 6, { cx: 130, cy: 152, z: 1.05, mob: 1 }],
  ['迦流只当没看见', 'bemalate', 6, { cx: 314, cy: 106, z: 2.1, look: 1 }],
  ['保罗走回铺子', 'shopback', 7, { cx: 300, cy: 172, z: 2.2, px: 306, sit: 1, pull: 1, made: 9 }],
  ['铺子关了门', 'streetgo', 7, { cx: 230, cy: 146, z: 1.15, px: 170 }],
  ['到了港口坚革哩', 'port', 7, { cx: 200, cy: 150, z: 1.2, cut: 1 }],
  ['头发从石头上飞走了', 'port', 6, { cx: 214, cy: 214, z: 2.3, blow: 1 }],
  ['靠在以弗所', 'quay', 7, { cx: 190, cy: 136, z: 0.95, land: 1 }],
  ['保罗进会堂讲了一回', 'synfar', 6, { cx: 200, cy: 146, z: 1.1, tell: 1 }],
  ['他却摇了摇头', 'synfar', 7, { cx: 200, cy: 152, z: 1.75, tell: 0.5, up: 1 }],
  ['岸上那两个人，越来越小', 'away', 8, { d: 1, z: 1.05 }],
  ['保罗回到了安提阿', 'hills', 8, { px: 250, cx: 230, z: 1.1, cy: 150 }],
  ['叫亚波罗', 'synap', 7, { cx: 200, cy: 150, z: 1.5, tell: 1 }],
  ['亚居拉和百基拉坐在下面听', 'synap', 6, { cx: 74, cy: 170, z: 1.9, glance: 1 }],
  ['他们没有当着众人', 'synap', 6, { cx: 150, cy: 146, z: 1.15, glance: 0.4 }],
  ['等人散了', 'synap', 6, { cx: 172, cy: 156, z: 1.45, gone: 1, tell: 0, glance: 0 }],
  ['两个缝帐篷的人讲', 'table', 7, { cx: 200, cy: 160, z: 1.35, tell: 1 }],
  ['饼拿在手里，忘了吃', 'table', 6, { cx: 292, cy: 164, z: 2.4 }],
  ['就写了一封信', 'table', 6, { cx: 216, cy: 178, z: 2.2, letter: 1, tell: 0.3 }],
  ['又有人站着讲了', 'streetlate', 7, { cx: 250, cy: 142, z: 1.05, tell: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = greek(K), { poly, limb, box, oval, glow, fade, put, lens, person, flat, go, heading, column, temple, town, crag, mini, stool, roll, loaf, scroll, pack, veil, paving } = S;
  const sew = (now, o) => [30 + Math.sin(now * 2.2 + o) * 3, -40 - Math.max(0, Math.sin(now * 2.2 + o)) * 13];
  const thread = (x, y, f, h) => { limb([[x + h[0] * f, y + h[1]], [x + (h[0] + 8) * f, y - 30]], '#f6eeda', 1); limb([[x + h[0] * f, y + h[1]], [x + (h[0] - 5) * f, y + h[1] - 5]], '#e8eef2', 1.6); };

  /** 哥林多的市场。look 停下来看，shut 铺子关了门、三个人要走 */
  const street = ({ now, p, B }, late) => {
    const v = S.cam(p, now), shut = late || B.p.shut;
    S.sky('day', v, now, { hills: null, sun: [320, 6, 15] });
    lens(v, 0.3, () => { S.ridge(206, 20, '#a9b7b4', 0.01, 2); crag(120, 214, 1); });
    lens(v, 0.5, () => { town(212, 0.62, 0, 0, 5); });
    lens(v, 0.8, () => { box(-1500, 206, 3400, 40, '#d9c6a0'); for (let n = -7; n < 5; n++) column(-30 + n * 56, 214, 84, 13); box(-1500, 118, 1720, 13, '#eadfca'); box(-1500, 129, 1720, 4, '#c9b999'); poly([[-1500, 118], [220, 118], [206, 104], [-1500, 104]], '#c06c48'); });
    lens(v, 1, () => {
      paving(212, '#dcc8a2', '#c8b187');
      // 铺子
      box(300, 92, 190, 128, '#e6d2ac'); box(300, 92, 190, 7, '#c06c48'); box(296, 88, 198, 7, '#a85a3c'); box(318, 126, 116, 94, shut ? '#7a5236' : '#4a352c');
      if (shut) { for (let n = 0; n < 6; n++) box(319 + n * 19.4, 127, 17, 92, n % 2 ? '#8a6040' : '#7f583a'); limb([[320, 172], [432, 172]], '#5d3d2a', 5); }
      else { glow(376, 190, 70, 0.3); stool(346, 214, 20); person('aquila', 346, 214, { k: 0.78, sit: 1, seat: 24, h1: sew(now, 0) }); person('priscilla', 410, 214, { k: 0.78, face: -1, sit: 1, seat: 24, h1: sew(now, 1.6) }); poly([[362, 190], [396, 190], [404, 214], [356, 214]], '#b08a5c'); limb([[366, 192], [360, 212]], '#8a6440', 3); limb([[390, 192], [396, 212]], '#8a6440', 3); }
      poly([[308, 124], [444, 124], [456, 146], [296, 146]], '#d98a4a'); for (let n = 0; n < 4; n++) poly([[325 + n * 34, 124], [342 + n * 34, 124], [336 + n * 40, 146], [316 + n * 40, 146]], '#f0dcb4');
      if (!shut) { roll(314, 226, 46, 8); roll(318, 211, 40, 7, '#c9b48a', '#a08358'); }
      // 街上的人
      if (!late) { [[-30, 0, 1], [18, 3, -1], [196, 1, 1], [262, 6, -1]].forEach(([x, i, f]) => mini(x + Math.sin(now * 0.3 + i) * 3, 217 + (i % 3), 0.92, i, f)); S.donkey(-94, 222, 0.8, now, { load: 1 }); person('sailor', 36, 236, { k: 0.92, face: -1, h1: [24, -56] }); person('man2', -8, 238, { k: 0.95, h1: [20, -48] }); }
      if (late) {
        box(232, 214, 62, 24, '#c9b48e', 2); box(228, 210, 70, 7, '#e2d0aa', 2);
        [[120, 'man2'], [160, 'woman'], [76, 'elder'], [196, 'man']].forEach(([x, w], i) => person(w, x, 246 + (i % 2) * 6, { k: 0.95, face: 1, nod: -0.1, breath: Math.sin(now * 1.2 + i) * 0.5 })); [[20, 1], [44, 4], [330, 2], [360, 5], [396, 7]].forEach(([x, i]) => mini(x, 236, 1.1, i, x < 250 ? 1 : -1));
        person('apollos', 264, 212, { k: 1.02, face: -1, h1: [lerp(8, 30, p.tell), lerp(-40, -62 + Math.sin(now * 2) * 5, p.tell)], h2: [16, -46], breath: Math.sin(now * 1.4) * 0.6 }); scroll(246, 160, 0.72);
      } else if (shut) {
        person('aquila', p.px + 86, 238, { face: -1, k: 1, step: go(p, B, 'px', now), h1: [8, -72], h2: [14, -66] }); roll(p.px + 80, 178, 58, 9);
        person('priscilla', p.px + 44, 240, { face: -1, k: 0.96, step: go(p, B, 'px', now), h1: [16, -48] }); box(p.px + 22, 188, 13, 12, '#8a6440', 4); person('paul', p.px + 0, 242, { face: -1, step: go(p, B, 'px', now) }); pack(p.px + 4, 176, -1);
      } else { person('paul', p.px, 240, { step: go(p, B, 'px', now), nod: 0.05, lean: 0.04, h1: p.look > 0.6 ? [18, -46] : [14, -52] }); pack(p.px - 2, 174); }
      if (!late) { mini(-60, 262, 1.5, 2, 1); mini(470, 262, 1.5, 0, -1); }
    });
  };

  /** 帐棚铺里面。px 保罗在哪，sit 坐下，pull 拉着布，made 缝好几顶，gx 两个同伴走到哪，days 日子一天天过 */
  const shop = ({ now, p, B, s }, night) => {
    const v = S.cam(p, now), dn = night ? p.dawn : 1, sweep = p.days > 0 && p.days < 1 ? (s * 0.55) % 1 : 0.45, dark = night ? 1 : p.days > 0.02 && s < 8.4 ? cl(Math.abs(sweep - 0.5) * 2.6 - 0.7) : 0;
    S.wash(['#c99f70', '#d9b384', '#c99f70']);
    lens(v, 0.92, () => { box(-1500, 34, 3400, 7, '#8a5f3f'); for (let n = -9; n < 14; n++) box(n * 92 + 20, 22, 14, 12, '#7a5236'); box(-1500, 178, 3400, 60, '#b98a5e'); for (let n = 0; n < 26; n++) box(-360 + RN[n] * 1100, 50 + RN[n + 30] * 120, 15, 2.4, 'rgba(120,80,48,.18)', 1);
      // 窗
      box(170, 66, 74, 66, '#7a5236', 3); g.save(); g.beginPath(); g.rect(176, 72, 62, 54); g.clip(); box(176, 72, 62, 54, S.mix('#8fc4d8', '#182150', dark)); if (!night) { oval(176 + sweep * 62, 98 - Math.sin(sweep * Math.PI) * 18, 6, 6, '#fff0c0'); } else { for (let n = 0; n < 12; n++) oval(178 + RN[n] * 58, 74 + RN[n + 9] * 30, 0.8, 0.8, '#fff'); oval(226, 82, 5, 5, '#f1ecd8'); } crag(200, 134, 0.22, S.mix('#a98f7c', '#2a2f55', dark), S.mix('#8b7466', '#232849', dark)); g.restore(); limb([[207, 72], [207, 126]], '#7a5236', 3);
      // 架子
      box(20, 92, 104, 5, '#8a5f3f'); for (let n = 0; n < 3; n++) roll(42 + n * 31, 92, 27, 8 + (n % 2) * 2, ['#c9b48a', '#a8543a', '#7f9fa0'][n], ['#a08358', '#823d2a', '#5f7f80'][n]);
      // 门
      box(410, 60, 78, 176, '#8a5f3f'); box(418, 68, 62, 168, night ? '#1c2248' : '#bfe0dc'); if (!night) { g.save(); g.beginPath(); g.rect(418, 68, 62, 168); g.clip(); town(190, 0.5, 0, 0, 3, 380, 520); box(410, 188, 80, 60, '#dcc8a2'); g.restore(); } });
    lens(v, 1, () => {
      flat(226, '#a87a50'); for (let n = -12; n < 22; n++) limb([[n * 60, 227], [n * 60 + (n - 3) * 26, 330]], '#96693f', 1.6);
      const N = p.made; for (let n = 0; n < 9; n++) { const u = cl(N - n); if (u > 0.02) fade(u, () => roll([-26, 24, -1, -46, 44, 0, 20, -22, 0][n] + 2, [232, 232, 213, 236, 236, 194, 176, 177, 160][n], 48, 9.5, ['#b08a5c', '#c9b48a', '#a5764a'][n % 3], ['#8a6440', '#a08358', '#7a5236'][n % 3])); }
      if (night) {
        // 两个睡着的人
        for (const [x, y, c, w] of [[52, 244, '#7f9fa0', 'aquila'], [168, 248, '#c98a6a', 'priscilla']]) { box(x - 74, y - 5, 104, 8, '#d8c39a', 3); oval(x - 62, y - 9, 14, 7, '#efe2c4'); oval(x - 60, y - 15, 9, 8, w === 'aquila' ? '#5a4636' : '#b9d0a8'); oval(x - 57, y - 14, 6.6, 6.6, w === 'aquila' ? '#a26a44' : '#b07850'); g.beginPath(); g.moveTo(x - 50, y - 2); g.quadraticCurveTo(x - 42, y - 24 - Math.sin(now * 1.1 + y) * 1.2, x - 14, y - 19); g.quadraticCurveTo(x + 24, y - 17, x + 34, y - 1); g.closePath(); g.fillStyle = c; g.fill(); }
        veil('12,14,48', 0.56 - 0.3 * p.voice); glow(207, 150, 120, 0.12, '170,190,255');
        if (p.voice > 0.01) S.above(276, 232, 1.1 * p.voice, now);
        stool(262, 240); person('paul', 262, 240, { sit: 1, seat: 24, nod: lerp(0.35, -0.3, p.lift), lean: lerp(0.22, -0.02, p.lift), h1: [lerp(22, 24, p.lift), lerp(-34, -48, p.lift)], h2: [18, -32], breath: Math.sin(now * 1.2) * 0.7, rim: 0.25 + 0.5 * p.voice, rimC: '255,230,180' });
        return;
      }
      stool(98, 238); stool(196, 230); stool(306, 238);
      const a = sew(now, 0), b2 = sew(now, 1.7), c2 = sew(now, 3.1), pl = p.pull;
      person('priscilla', 188, 230, { sit: 1, seat: 24, h1: b2, h2: [16, -34], nod: 0.28, lean: 0.12 }); thread(188, 230, 1, b2);
      const rx = lerp(252, 292, pl); poly([[112, 208], [150, 203], [210, 200], [rx, 206], [rx + 2, 238], [rx - 26, 244], [rx - 50, 238], [190, 247], [156, 240], [124, 246], [108, 236]], '#b9925f'); for (const u of [0.18, 0.5, 0.82]) { const x = lerp(112, rx, u); poly([[x - 6, 205], [x + 7, 203], [x + 9, 243], [x - 7, 241]], '#8f6840'); } limb([[112, 208], [150, 203], [210, 200], [rx, 206]], '#d6b480', 2);
      person('aquila', 98, 238, { sit: 1, seat: 24, h1: a, h2: [24, -32], nod: 0.24, lean: 0.14 }); thread(98, 238, 1, a);
      if (p.gx < 550) { const st = go(p, B, 'gx', now), f = heading(p, B, 'gx', -1); person('timothy', p.gx + 40, 236, { face: f, step: st, h1: [18, -46] }); person('silas', p.gx, 240, { face: f, step: st, h1: p.hug > 0.3 ? [28, -66] : [16, -48], h2: p.hug > 0.3 ? [24, -54] : undefined, lean: 0.1 * p.hug }); if (p.hug < 0.3) { pack(p.gx + 2, 176, -1); S.dust(240, now, 0.05); } }
      const st = go(p, B, 'px', now), f = p.sit > 0.5 ? -1 : heading(p, B, 'px', p.hug > 0 ? 1 : -1);
      person('paul', p.px, 238, { face: f, step: p.sit > 0.05 ? null : st, sit: p.sit, seat: 24, h1: p.hug > 0.3 ? [30, -64] : pl > 0.6 ? c2 : [16, -44], h2: p.hug > 0.3 ? [25, -50] : pl > 0.6 ? [20, -32] : undefined, nod: 0.24 * pl, lean: 0.12 * pl + 0.1 * p.hug }); if (pl > 0.8) thread(p.px, 238, -1, c2);
      if (dark > 0) veil('18,18,56', 0.45 * dark);
    });
  };

  /** 会堂里面。up 右边的人站起来，rage 伸手骂，shake 抖衣服，off 走出去 */
  const syn = ({ now, p, B, s }, kind) => {
    const v = S.cam(p, now), far = kind !== 'cor', w0 = far ? '#c9b8c0' : '#dccaa4', w1 = far ? '#b09fae' : '#c9b38a';
    S.wash([w1, w0, w0]);
    lens(v, 0.8, () => { box(-1500, 30, 3400, 10, w1); for (let n = -7; n < 10; n++) { const x = n * 104 + 44; box(x - 13, 52, 26, 38, '#8f7c68', 13); box(x - 10, 55, 20, 34, '#cfeaf0', 10); } for (let n = -6; n < 9; n++) column(n * 104 - 8, 218, 176, 18, far ? '#eadfe4' : '#f0e4c8', far ? '#c8b8c4' : '#d3bf98'); poly([[140, 60], [172, 60], [250, 250], [150, 250]], 'rgba(255,246,210,.22)'); poly([[244, 60], [276, 60], [360, 250], [262, 250]], 'rgba(255,246,210,.16)');
      box(170, 128, 60, 90, '#7a5236', 3); box(175, 134, 50, 84, far ? '#4f6f9f' : '#8c3f4a'); limb([[200, 134], [200, 218]], '#f0c46a', 2); });
    lens(v, 1, () => {
      flat(216, far ? '#b8a088' : '#c4a578'); for (let n = -12; n < 20; n++) limb([[n * 64, 217], [n * 64 + (n - 3) * 30, 340]], far ? '#a58d76' : '#b09064', 1.4);
      for (const e of [-1, 1]) { box(e < 0 ? -1400 : 286, 196, 1514, 12, '#a98c68'); box(e < 0 ? -1400 : 280, 226, 1526, 14, '#c0a37c'); box(e < 0 ? -1400 : 280, 238, 1526, 10, '#927656'); }
      const ap = kind === 'ap', gone = p.gone ?? 0, up = p.up ?? 0;
      const L = ap ? [['aquila', 88], ['priscilla', 46], ['man', -6], ['elder', -54]] : [['elder', 88], ['man2', 40], ['man', -10], ['brother', -60]];
      const Rr = [['man', 312], ['elder', 360], ['brother2', 406], ['man2', 452]];
      for (const [x, i] of [[-30, 1], [20, 4], [70, 6], [318, 3], [366, 0], [420, 5]]) if (gone < 0.4) mini(x, 222, 0.8, i, x < 200 ? 1 : -1);
      const guest = (w, x, i, f) => { const nodd = Math.sin(now * 2 + i * 2) * 0.1, ang = p.rage > 0.3 && f < 0; person(w, x + (ang ? -10 : 0) * p.rage, 246, { face: f, sit: f < 0 ? 1 - up : kind === 'far' ? 1 - up * (i % 2) : 1, seat: 24, h1: ang ? [lerp(17, 34, p.rage), lerp(-40, -72 + Math.sin(now * 6 + i) * 5, p.rage)] : up > 0.4 && kind === 'far' ? [26, -50] : undefined, nod: i % 2 ? nodd : -0.04 }); };
      if (ap) {
        if (gone < 0.35) { fade(1 - gone * 3, () => { for (const i of [2, 3]) person(L[i][0], L[i][1], 246, { sit: 1, seat: 24 }); Rr.forEach(([w, x], i) => person(w, x, 246, { face: -1, sit: 1, seat: 24, nod: -0.05 })); }); }
        const wx = gone * 42; person('priscilla', 46 + wx * 1.45, 248, { sit: 1 - ramp(gone, 0, 0.4), seat: 24, step: gone > 0.05 && gone < 0.95 ? now * 7 : null, nod: 0.05 * p.glance, h1: gone > 0.8 ? [26, -48] : undefined }); person('aquila', 88 + wx, 244, { face: p.glance > 0.35 ? -1 : 1, sit: 1 - ramp(gone, 0, 0.4), seat: 24, step: gone > 0.05 && gone < 0.95 ? now * 7 : null, nod: 0.05 });
      } else { L.forEach(([w, x], i) => guest(w, x, i, 1)); Rr.forEach(([w, x], i) => guest(w, x, i, -1)); }
      const t = p.tell, wv = Math.sin(now * 2.3) * 5, sh = p.shake ?? 0, jig = sh > 0.5 ? Math.sin(now * 13) * 5 * (s < 4 ? 1 : 0) : 0, off = heading(p, B, 'px', ap && gone > 0.3 ? -1 : kind === 'far' ? 1 : (p.up ?? 0) > 0.3 || t > 0.1 ? 1 : -1);
      const hs = sh > 0.05 ? [[lerp(8, 22, sh), lerp(-40, -34 + jig, sh)], [lerp(0, 16, sh), lerp(-40, -30 - jig, sh)]] : t > 0.05 ? [[lerp(8, 30, t), lerp(-40, -60 + wv, t)], [lerp(4, 18, t), lerp(-40, -46 - wv * 0.5, t)]] : [undefined, undefined];
      person(ap ? 'apollos' : 'paul', p.px, 250, { k: 1.06, face: off, step: go(p, B, 'px', now), h1: hs[0], h2: hs[1], nod: 0.22 * sh + (kind === 'far' && up > 0.5 ? Math.sin(now * 3) * 0.08 : 0), lean: 0.06 * sh });
      if (sh > 0.05) { const f = off; poly([[p.px + 4 * f, 214], [p.px + 23 * f, 213 + jig], [p.px + 27 * f, 232 + jig * 1.4], [p.px + 9 * f, 240]], '#8f6a3f'); limb([[p.px + 27 * f, 232 + jig * 1.4], [p.px + 9 * f, 240]], '#e8cf9a', 1.8); for (let n = 0; n < 34; n++) { const u = mod(now * 0.16 + RN[n], 1); oval(p.px + (RN[n + 40] - 0.3) * 70 * f, 200 + u * 54, 1.1 + RN[n + 80], 1 + RN[n + 80], `rgba(255,240,200,${0.75 * sh * (1 - u)})`); } }
      if (ap && gone < 0.5) { box(222, 196, 40, 5, '#7a5236'); limb([[242, 200], [242, 250]], '#7a5236', 5); limb([[228, 252], [256, 252]], '#7a5236', 4); scroll(242, 188, 0.9, 32); }
    });
  };

  /** 两扇门。px 保罗，cr 基利司布，fam 一家人跟着，shut 会堂的门关着 */
  const doors = ({ now, p, B }) => {
    const v = S.cam(p, now); S.sky('day', v, now, { hills: null }); lens(v, 0.35, () => { crag(320, 212, 0.8); town(214, 0.6, 0, 0, 11); });
    lens(v, 1, () => {
      box(-1500, 96, 1520, 124, '#d8c39c'); box(396, 120, 1500, 100, '#dcc6a0'); for (let n = 0; n < 8; n++) { box(-80 - n * 120, 130, 22, 28, '#86604a', 2); box(430 + n * 120, 146, 20, 26, '#86604a', 2); }
      // 会堂
      box(14, 62, 180, 160, '#efe2c6'); poly([[2, 64], [104, 22], [206, 64]], '#d3bd94'); poly([[24, 60], [104, 30], [184, 60]], '#efe2c6'); box(4, 62, 200, 9, '#c9b38a'); for (const x of [32, 62, 146, 176]) column(x, 222, 148, 14);
      box(80, 118, 48, 104, '#6b4530', 2); const sh = p.shut; box(84, 122, 40, 100, '#2e2430'); poly([[84, 122], [lerp(90, 104, sh), lerp(128, 122, sh)], [lerp(90, 104, sh), lerp(226, 222, sh)], [84, 222]], '#8a5c3c'); poly([[124, 122], [lerp(118, 104, sh), lerp(128, 122, sh)], [lerp(118, 104, sh), lerp(226, 222, sh)], [124, 222]], '#7f5236');
      // 提多犹士都的家
      box(208, 104, 190, 118, '#e8c79c'); poly([[198, 106], [214, 84], [392, 84], [408, 106]], '#c06c48'); for (let n = 0; n < 12; n++) limb([[212 + n * 16, 104], [220 + n * 14.6, 86]], '#a85a3c', 1.6); box(270, 136, 48, 86, '#8a5f3f', 2); box(274, 140, 40, 82, '#ffdc9c'); glow(294, 190, 70, 0.45); poly([[270, 140], [252, 146], [252, 230], [270, 222]], '#4f7f8a'); poly([[318, 140], [336, 146], [336, 230], [318, 222]], '#47727c'); box(226, 134, 20, 24, '#ffdc9c', 2); box(352, 134, 20, 24, '#ffdc9c', 2);
      S.palm(424, 226, 0.95, now); S.bush(222, 226, 0.7, '#7f9a5a'); S.bush(368, 226, 0.8, '#6f8a5a');
      paving(220, '#dcc8a2', '#c8b187'); box(72, 218, 64, 6, '#cbb68e'); box(262, 218, 64, 6, '#d8b98e');
      for (const [x, i] of [[-50, 2], [-20, 5], [446, 3]]) mini(x, 230, 1, i, x < 200 ? 1 : -1);
      person('titius', 306, 226, { k: 0.98, face: -1, h1: [26, -56 + Math.sin(now * 1.6) * 2] });
      if (p.shut < 0.5 || p.fam > 0) { const st = go(p, B, 'cr', now); if (p.fam > 0.02) [['woman2', -36], ['child', -62], ['servant', -90], ['woman', -118]].forEach(([w, d], i) => { const x = p.cr + d; if (x > 88) person(w, x, 236 + (i % 2) * 5, { k: w === 'child' ? 0.66 : 0.94, step: st === null ? null : st + i }); }); if (p.cr > 97) person('crispus', p.cr, 238, { step: st, nod: 0.05 }); }
      if (p.fam < 0.02 && p.cr < 97 && p.px > 97) person('paul', p.px, 242, { face: heading(p, B, 'px', 1), step: go(p, B, 'px', now), h1: p.px > 250 ? [24, -56] : undefined });
    });
  };

  /** 隔壁的院子，有一个水池。dip 下到水里又起来，more 人多起来，hear 保罗转头听墙那边 */
  const yard = ({ now, p }) => {
    const v = S.cam(p, now); S.sky('day', v, now, { hills: null }); lens(v, 0.6, () => { box(-260, 40, 250, 200, '#efe2c6'); poly([[-280, 42], [-135, -6], [10, 42]], '#d3bd94'); for (let n = 0; n < 4; n++) column(-220 + n * 62, 220, 172, 13); box(-126, 118, 40, 100, '#7f5236'); limb([[-106, 118], [-106, 218]], '#5d3a26', 2); town(206, 0.7, 0, 0, 31, 40); });
    lens(v, 1, () => {
      box(-1500, 134, 1510, 96, '#dcc09a'); box(-1500, 128, 1516, 9, '#c06c48'); box(10, 150, 1900, 80, '#e6cda6'); box(10, 144, 1900, 8, '#c06c48');
      for (let n = 0; n < 7; n++) oval(-20 + Math.sin(n * 2) * 9 - 4, 140 + n * 9, 13, 8, n % 2 ? '#6f9a5a' : '#5a8449'); paving(222, '#e0cba6', '#cbb48b');
      const m = p.more; [[330, 1], [356, 4], [384, 2], [412, 6], [440, 0], [470, 3]].forEach(([x, i], n) => { if (m * 6 > n - 1) mini(x + (1 - ramp(m, n / 7, n / 7 + 0.3)) * 160, 232, 1.05, i, -1); });
      [['woman', 318], ['crispus', 66], ['woman2', 36]].forEach(([w, x], i) => person(w, x, 238, { k: 0.95, face: x > 200 ? -1 : 1, nod: 0.08, breath: Math.sin(now + i) * 0.5 }));
      const dn = Math.sin(Math.PI * p.dip) * 30, wet = p.dip > 0.5;
      person('man', 218, 268 + dn, { k: 0.98, face: -1, nod: 0.12 - (wet ? 0.3 * p.dip : 0), h1: [12, -62], h2: [6, -60] });
      person('paul', 152, 264, { k: 1.02, face: p.hear > 0.5 ? -1 : 1, h1: p.hear > 0.5 ? undefined : [48, -70 + dn * 0.6], h2: p.hear > 0.5 ? undefined : [40, -58 + dn * 0.5], nod: p.hear > 0.5 ? -0.05 : 0.1 });
      box(106, 238, 164, 60, '#4f9ab4'); box(94, 234, 188, 0.1, '#fff'); for (let n = 0; n < 5; n++) { const x = 118 + n * 29, w = 8 + Math.sin(now * 1.6 + n) * 4; limb([[x, 245 + (n % 3) * 7], [x + w + 8, 245 + (n % 3) * 7]], '#a9d8e0', 1.6); } for (const r of [1, 2]) { g.beginPath(); g.ellipse(218, 241, 13 * r + mod(now * 6, 13), 2.4 * r + 1, 0, 0, 6.29); g.strokeStyle = `rgba(230,248,250,${0.6 / r})`; g.lineWidth = 1.4; g.stroke(); }
      if (wet) for (let n = 0; n < 8; n++) { const u = mod(now * 0.9 + n / 8, 1); oval(206 + RN[n] * 26, 170 + u * 66, 1.3, 2.2, `rgba(210,240,250,${0.9 * (1 - u)})`); }
      box(92, 262, 194, 60, '#d3b88c', 3); box(88, 258, 202, 9, '#f0e0bf', 3); box(92, 232, 14, 32, '#d3b88c'); box(270, 232, 16, 32, '#d3b88c');
      if (m > 0.3) [['man2', -20], ['elder', -58]].forEach(([w, x]) => person(w, x, 246, { k: 0.95 }));
    });
  };

  /** 市场里的审判台。px 保罗，cry 告状，open 要开口，gal 迦流说话，wave 摆手，off 被赶走；mob 围住另一个人，look 迦流看别处 */
  const bema = ({ now, p, B }, late) => {
    const v = S.cam(p, now); S.sky('noon', v, now, { hills: null }); lens(v, 0.3, () => { S.ridge(206, 18, '#b5b9a8', 0.01, 2); crag(70, 214, 0.95); }); lens(v, 0.5, () => { town(210, 0.62, 0, 0, 41); temple(-40, 214, 0.8); });
    lens(v, 1, () => {
      paving(214, '#e0cea8', '#cbb68c');
      for (const x of [236, 392, 440, 488]) column(x, 160, 136, 15); box(222, 14, 700, 13, '#f0e4c8'); box(222, 25, 700, 4, '#c9b38a');
      poly([[232, 30], [398, 30], [384, 62], [360, 40], [316, 66], [272, 40], [246, 62]], '#a83f3a');
      box(206, 146, 1500, 96, '#dfe3dc'); box(200, 140, 1500, 9, '#f4f3ea'); box(200, 236, 1500, 9, '#b9beb6'); for (let n = 0; n < 6; n++) { box(218 + n * 52, 162, 40, 62, '#cdd2ca', 2); oval(238 + n * 52, 193, 11, 11, '#dfe3dc'); }
      const tw = late ? p.look : 0, gf = tw > 0.4 ? 1 : -1; box(298, 100, 38, 42, '#8c5a34', 3); box(294, 116, 46, 7, '#c9a04a', 2); for (const u of [300, 334]) limb([[u, 118], [u, 141]], '#8c5a34', 4);
      person('gallio', 316, 141, { k: 0.98, face: gf, sit: 1, seat: 24, h1: tw > 0.4 ? [14, -62] : p.wave > 0.05 ? [lerp(17, 36, p.wave), lerp(-38, -62 + Math.sin(now * 5) * 7, p.wave)] : [lerp(17, 32, p.gal), lerp(-36, -56 + Math.sin(now * 2) * 4, p.gal)], nod: tw > 0.4 ? -0.16 : 0.12, breath: Math.sin(now * 1.2) * 0.5 });
      person('roman', 262, 141, { k: 0.94, face: -1, h1: [12, -56] }); limb([[250, 141], [250, 42]], '#8a5a34', 2.6); poly([[246, 42], [250, 28], [254, 42]], '#dfe6ea'); person('scribe', 372, 141, { k: 0.92, face: -1, h1: [18, -50], h2: [14, -44] }); scroll(354, 96, 0.6);
      if (!late) {
        const mv = -p.off * 170, st = p.off > 0.02 && p.off < 0.98 ? now * 8 : null;
        for (let n = 0; n < 9; n++) mini(-110 + n * 24 + mv * 0.6, 226 + (n % 2) * 4, 1, n, p.off > 0.3 ? -1 : 1, p.cry * (n % 2));
        const st2 = go(p, B, 'px', now), pf = p.off > 0.05 ? -1 : 1;
        [['man', -46], ['elder', -84], ['brother2', -122]].forEach(([w, d], i) => { const x = lerp(-90, 150, cl((p.px + 90) / 240)) + d + (p.off > 0 ? mv * 0.9 + (p.off * 110) : 0); person(w, x, 246 + (i % 2) * 6, { face: pf, step: st ?? st2, h1: p.cry > 0.05 ? [lerp(16, 34, p.cry), lerp(-46, -78 + Math.sin(now * 6 + i) * 5, p.cry)] : i === 0 && p.px > -80 && p.off < 0.05 && p.open < 0.3 && p.gal < 0.2 && p.wave < 0.2 ? [30, -62] : undefined }); });
        person('paul', p.px, 250, { face: pf, step: st2, nod: lerp(0, -0.24, p.open), h1: p.open > 0.05 ? [lerp(8, 28, p.open), lerp(-40, -62, p.open)] : undefined, h2: p.open > 0.05 ? [14, -44] : undefined, breath: 1.6 * p.open });
        if (p.off > 0.02) { person('soldier', p.px + 58, 250, { face: -1, step: st, h1: [30, -56], h2: [26, -46] }); limb([[p.px + 24, 206], [p.px + 34, 170]], '#8a5a34', 3); }
      } else {
        // 只看见围成一圈的背影，掉在地上的手杖和头巾
        for (let n = 0; n < 10; n++) mini(4 + n * 21, 224 + (n % 2) * 4, 1.05, n, n < 5 ? 1 : -1, p.mob * (0.5 + 0.5 * Math.sin(now * 5 + n)));
        [['man', 50, 1], ['brother', 84, 1], ['man2', 122, -1], ['brother2', 158, -1], ['servant', 106, 1]].forEach(([w, x, f], i) => person(w, x, 250 + (i === 4 ? 8 : 0), { face: f, lean: 0.24, nod: 0.15, h1: [24, lerp(-46, -70 + Math.sin(now * 6 + i * 2) * 14, p.mob)], h2: [20, -44] }));
        limb([[172, 258], [214, 268]], '#7a5236', 3.4); poly([[4, 262], [22, 256], [40, 264], [26, 271], [8, 270]], '#e9e2d0'); limb([[10, 266], [34, 264]], '#5a7a9a', 2);
      }
    });
  };

  const hairbit = (x, y, r, k = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(-1, -5, 6, -1); g.strokeStyle = '#4a3a30'; g.lineWidth = 2.4; g.lineCap = 'round'; g.stroke(); }, r);
  const walkers = {
    /** 坚革哩的码头：剪头发 */
    port({ now, p }) {
      const v = S.cam(p, now); S.sky('dawn', v, now, { sun: [300, 96, 14], hills: ['#8f7a96', '#75678a'], y: 178 }); lens(v, 0.7, () => { for (let k = 0; k < 3; k++) S.sea(k, now, { base: 172 }); S.ship(370, 200, 0.92, { now, sail: 0.12 }); });
      lens(v, 1, () => {
        for (let k = 3; k < 5; k++) S.sea(k, now, { base: 168 }); flat(224, '#cbb08a'); box(-1500, 218, 3400, 9, '#e6d0a8'); for (let n = -20; n < 30; n++) limb([[n * 58, 226], [n * 58 - 8, 246]], '#b1966f', 1.6); limb([[-1500, 246], [1900, 246]], '#b1966f', 1.6); for (const x of [40, 262]) { box(x - 7, 204, 14, 22, '#7a5a44', 4); limb([[x - 9, 212], [x + 9, 215]], '#d8c39a', 3.4); }
        S.jar(6, 236, 0.9); S.jar(-18, 240, 0.8, '#b8653a'); box(178, 218, 34, 22, '#a08468', 3); box(176, 214, 38, 7, '#b99b7a', 3);
        const c = p.cut, sn = c > 0.1 && p.blow < 0.3 ? Math.abs(Math.sin(now * 5)) : 0; person('servant', 152, 242, { h1: [34, -78], h2: [30, -70], nod: 0.14, lean: 0.06 }); 
        person('paul', 196, 242, { sit: 1, seat: 24, nod: 0.24, lean: 0.08, h1: [20, -30], h2: [16, -28] }); put(188, 164, 1, () => { limb([[-4, 0], [10, -3 - sn * 4]], '#dfe6ea', 2); limb([[-4, 0], [10, 1 + sn * 4]], '#dfe6ea', 2); oval(-5, 0, 3, 3, '#8a939a'); });
        for (let n = 0; n < 14; n++) { const at = n / 14, u = ramp(c, at * 0.7, at * 0.7 + 0.3), w = p.blow > 0 ? ramp(p.blow, RN[n] * 0.5, RN[n] * 0.5 + 0.5) : 0, x = 150 + RN[n + 50] * 84, fly = p.blow > 0.95 ? mod(now * 0.16 + RN[n + 5], 1) : w, x1 = x + fly * (70 + RN[n] * 80), y1 = lerp(168, 246 + RN[n + 70] * 12, u) - Math.sin(fly * 2.2) * (46 + RN[n + 20] * 40); if (u > 0.02) hairbit(x1, y1, RN[n] * 6 + w * 5, 0.7); }
        if (p.blow > 0) for (let n = 0; n < 4; n++) { const u = mod(now * 0.5 + n / 4, 1); limb([[150 + u * 160, 212 + n * 10], [190 + u * 160, 210 + n * 10]], `rgba(255,250,236,${0.5 * Math.sin(u * 3.14)})`, 1.6); }
        person('priscilla', 300, 240, { face: -1, h1: [18, -46] }); person('aquila', 338, 244, { face: -1, h1: [6, -72], h2: [12, -66] }); roll(334, 184, 56, 9);
      });
    },
    /** 以弗所的码头 */
    quay({ now, p }) {
      const v = S.cam(p, now); S.sky('day', v, now, { hills: ['#9fb0a4', '#86987f'], y: 166 }); lens(v, 0.5, () => { town(180, 0.62, 0, 0, 61, -1500, 230); temple(20, 158, 0.95); });
      lens(v, 1, () => {
        for (let k = 0; k < 5; k++) S.sea(k, now, { base: 184 }); S.ship(330, 224, 1, { now, sail: 0.15, deck: () => { person('sailor2', 48, 0, { k: 0.8, face: -1 }); person('captain', -34, 0, { k: 0.8, face: -1, h1: [24, -56] }); } });
        box(-1500, 216, 1712, 200, '#cbb08a'); box(-1500, 212, 1718, 9, '#e6d0a8'); box(206, 216, 9, 200, '#a88e68'); poly([[202, 212], [250, 206], [252, 212], [204, 219]], '#8a5f3f');
        const L = p.land, st = L < 0.97 ? now * 7 : null, x = lerp(196, 92, L); person('aquila', x - 34, 240, { face: -1, step: st, h1: [6, -72], h2: [12, -66] }); roll(x - 38, 180, 56, 9); person('priscilla', x + 6, 244, { face: L < 0.97 ? -1 : 1, step: st, h1: [16, -48] }); person('paul', x + 56, 246, { face: -1, step: st, h1: L > 0.9 ? [24, -58] : undefined }); [[-40, 1], [-66, 5], [-14, 3]].forEach(([a, i]) => mini(a, 226, 1, i)); S.jar(18, 236, 0.9); roll(-40, 258, 60, 11, '#a8543a', '#823d2a');
      });
    },
    /** 从船上回头看岸 */
    away({ now, p }) {
      const v = S.cam(p, now), k = lerp(0.62, 0.15, ramp(p.d, 0, 1)), hy = 158; S.sky('dusk', v, now, { sun: [96, 104, 16], hills: null });
      lens(v, 0.5, () => { put(150, hy, lerp(1, 0.42, p.d), () => { S.ridge(4, 34, '#6a4a72', 0.012, 2); }); box(-1600, hy, 3600, 400, '#34769a'); put(110, hy + 3, lerp(1, 0.34, p.d), () => { town(0, 0.66, 0.35, 0.3, 61, -2200, 2600); temple(-10, -26, 0.9, '#e6cdb4', '#b99a8c'); box(-2300, 0, 5000, 10, '#c9a884'); }); put(124, hy + lerp(16, 6, p.d), k, () => { person('aquila', -16, 0, { h1: [16, -92 + Math.sin(now * 3) * 6], rim: 0.6 }); person('priscilla', 20, 0, { h1: [18, -90 + Math.sin(now * 3 + 1) * 6], rim: 0.6 }); }); });
      lens(v, 1, () => { for (let q = 1; q < 5; q++) S.sea(q, now, { base: 160 + q * 5, c: ['', '#2f6b8c', '#295f7e', '#22526f', '#1b4560'][q] }); for (let n = 0; n < 8; n++) { const u = mod(n / 8 - now * 0.08, 1); limb([[250 - u * 110, 206 + (1 - u) * 60 - 28], [262 - u * 90, 209 + (1 - u) * 60 - 28]], `rgba(240,240,230,${0.5 * u})`, 2); }
        const b = Math.sin(now * 0.9) * 2; person('paul', 304, 252 + b, { k: 1.12, face: -1, h1: [27, -52], h2: [22, -50] }); poly([[214, 212 + b], [600, 200 + b], [700, 400], [252, 400]], '#8a5436'); limb([[214, 212 + b], [600, 200 + b]], '#e0b060', 5); for (let n = 0; n < 3; n++) limb([[226 + n * 9, 232 + n * 20 + b], [600, 222 + n * 20 + b]], '#6d3f28', 2.4); limb([[388, 210 + b], [388, -400]], '#6b4530', 8); limb([[226, 212 + b], [388, -30]], '#5a3d2c', 1.6); });
    },
    /** 山路；end 前面看得见以弗所 */
    hills({ now, p, B }, end) {
      const v = S.cam(p, now); S.sky(end ? 'dusk' : 'dawn', v, now, { sun: end ? [330, 118, 16] : [60, 90, 15], hills: null });
      lens(v, 0.3, () => { if (end) { box(-1600, 158, 3600, 300, '#7a6a96'); box(180, 156, 1800, 50, '#e09a6a'); for (let n = 0; n < 9; n++) limb([[250 + n * 26, 162 + (n % 4) * 8], [276 + n * 26, 162 + (n % 4) * 8]], '#fbdca0', 1.6); S.ridge(196, 24, '#7d5f86', 0.012, 3); } else { S.ridge(160, 46, '#a88aa6', 0.01, 1); S.ridge(182, 34, '#8f7a96', 0.014, 4); } });
      lens(v, 0.55, () => { if (end) { town(204, 0.42, 0.4, 0.55, 61, 190, 520); temple(330, 180, 0.5, '#f0d8bc', '#c0a090'); } S.ridge(212, 18, end ? '#6a5a72' : '#8a8468', 0.016, 2); for (let n = -4; n < 9; n++) S.tree(n * 78 + 20, 214 + (n % 2) * 4, 0.34, end ? '#4a5f58' : '#5f7f5c', end ? '#3d4f4a' : '#4f6d4e'); });
      lens(v, 1, () => { const q = [[-1500, 1000]]; for (let x = -1500; x <= 1900; x += 25) q.push([x, 238 + (end ? 22 : -22) * Math.sin((x - 60) * 0.006)]); q.push([1900, 1000]); poly(q, end ? '#8a6a5c' : '#b5986c'); const gy = (x) => 238 + (end ? 22 : -22) * Math.sin((x - 60) * 0.006); for (let n = -8; n < 14; n++) { S.rock(n * 97 + 40, gy(n * 97 + 40) + 30 + (n % 3) * 9, 0.5); S.bush(n * 83, gy(n * 83) + 4, 0.55, end ? '#5f6a50' : '#7f8f5a'); } S.tree(end ? 60 : 372, gy(end ? 60 : 372) + 5, 1.15, end ? '#4f6a5a' : '#6f8f64', end ? '#42594c' : '#5d7a55');
        const y = gy(p.px) + 8, st = B.p.px - p.px > 1.2 ? now * 7 : null; person('paul', p.px, y, { step: st, lean: 0.07, nod: end ? -0.06 : 0.04, h1: [20, -52] }); pack(p.px - 4, y - 66); limb([[p.px + 20, y - 74], [p.px + 25 + (st ? Math.sin(now * 7) * 4 : 0), y]], '#8a5a34', 3); });
    },
    /** 以弗所的家里，三个人一张桌子 */
    table({ now, p }) {
      const v = S.cam(p, now); S.wash(['#6a4258', '#a8685a', '#c98a62']);
      lens(v, 0.9, () => { box(-1500, 30, 3400, 8, '#5a3548'); box(170, 60, 60, 64, '#5a3548', 3); box(176, 66, 48, 52, '#2c3468'); for (let n = 0; n < 7; n++) oval(180 + RN[n] * 42, 70 + RN[n + 9] * 30, 0.9, 0.9, '#fff'); oval(212, 80, 5, 5, '#f1ecd8'); limb([[200, 66], [200, 118]], '#5a3548', 3); box(-1500, 186, 3400, 50, '#96584e'); box(330, 100, 100, 5, '#5a3548'); for (let n = 0; n < 3; n++) S.jar(350 + n * 29, 100, 0.6, ['#c2713f', '#4f8a8f', '#d9a04a'][n]); for (let n = 0; n < 4; n++) roll([-40, 14, -14, 66][n], [214, 214, 194, 216][n], 52, 10, ['#b08a5c', '#c9b48a', '#a5764a'][n % 3], ['#8a6440', '#a08358', '#7a5236'][n % 3]); });
      lens(v, 1, () => { flat(222, '#7a4a44'); poly([[-60, 262], [60, 226], [120, 230], [90, 252], [96, 290], [-60, 300]], '#b9925f'); limb([[-20, 256], [70, 230]], '#8f6840', 6); stool(94, 246); stool(146, 240); stool(300, 246);
        const t = p.tell, w = Math.sin(now * 2) * 5; person('priscilla', 146, 240, { sit: 1, seat: 24, h1: p.letter > 0.3 ? [42, -48 + Math.sin(now * 5)] : [lerp(20, 34, t), lerp(-34, -58 + w, t)], nod: 0.04 + 0.2 * p.letter, lean: 0.08 * p.letter }); person('aquila', 94, 246, { sit: 1, seat: 24, h1: [lerp(22, 30, t), lerp(-38, -48 - w * 0.6, t)], nod: 0.05 }); person('apollos', 300, 246, { face: -1, sit: 1, seat: 24, lean: 0.14, nod: 0.02, h1: [24, -50], h2: [28, -40], breath: Math.sin(now) * 0.6 }); loaf(275, 197, 0.75);
        box(172, 204, 106, 7, '#a8744a', 2); for (const x of [180, 268]) limb([[x, 210], [x, 246]], '#7a5236', 5); loaf(196, 204, 0.9); S.oil(228, 203, 0.9, now); const L = p.letter; if (L > 0.02) fade(L, () => { put(212, 200, 1, () => { poly([[-26, 4], [18, 4], [28, -4], [-15, -4]], '#f7ecd0'); for (let n = 0; n < 3; n++) limb([[-14 + n * 2.6, 2 - n * 2.4], [lerp(-14, 16, ramp(L, n * 0.25, n * 0.25 + 0.4)) + n * 2.6, 2 - n * 2.4]], '#8a7050', 0.9); }); limb([[184, 180], [193, 201]], '#5a3d2c', 1.8); }); veil('30,12,40', 0.12); glow(232, 190, 150, 0.45, '255,200,120'); });
    },
  };
  return {
    street: (o) => street(o), streetgo: (o) => street(o), streetlate: (o) => street(o, 1),
    sack: ({ now, p }) => { const v = S.cam(p, now); S.wash(['#c98a5a', '#e0ae78', '#ecc892']); lens(v, 1, () => { flat(196, '#cba878'); for (let n = -10; n < 16; n++) limb([[n * 60, 197], [n * 60 + (n - 3) * 30, 340]], '#b8935f', 1.6); const o = p.open; oval(200, 216, 92, 13, 'rgba(90,50,30,.25)'); poly([[lerp(160, 104, o), lerp(150, 196, o)], [200, lerp(140, 184, o)], [lerp(240, 296, o), lerp(150, 196, o)], [lerp(250, 288, o), 216], [200, 226], [lerp(150, 112, o), 216]], '#c9a878'); poly([[lerp(150, 112, o), 216], [200, 226], [lerp(250, 288, o), 216], [200, lerp(200, 204, o)]], '#a68555'); fade(ramp(o, 0.4, 0.9), () => { for (let n = 0; n < 4; n++) { limb([[132 + n * 12, 216 - n], [150 + n * 12, 184 + n * 2]], '#8a939a', 2); limb([[132 + n * 12, 215 - n], [150 + n * 12, 183 + n * 2]], '#f2f5f6', 1); limb([[150 + n * 12, 184 + n * 2], [156 + n * 12, 190], [150 + n * 12, 198]], ['#a8543a', '#f0e2bc', '#4f7f8a', '#f0e2bc'][n], 1); } g.beginPath(); g.moveTo(206, 206); g.quadraticCurveTo(228, 176, 256, 194); g.quadraticCurveTo(240, 196, 226, 210); g.closePath(); g.fillStyle = '#c3ccd2'; g.fill(); limb([[214, 210], [202, 218]], '#6b4530', 7); oval(186, 212, 11, 5, '#f0e2bc'); limb([[177, 212], [195, 211]], '#cbb48a', 1.4); }); limb([[60, 130], [lerp(150, 116, o), lerp(150, 190, o)]], '#8f6a3f', 20); oval(lerp(150, 116, o), lerp(150, 190, o), 9, 8, '#a26a44'); limb([[340, 130], [lerp(250, 284, o), lerp(150, 190, o)]], '#8f6a3f', 20); oval(lerp(250, 284, o), lerp(150, 190, o), 9, 8, '#a26a44'); }); },
    shop: (o) => shop(o), shopat: (o) => shop(o), shopback: (o) => shop(o), shopnight: (o) => shop(o, 1),
    /** 窗外的屋顶：many 亮起多少扇窗 */
    roofs({ now, p }) {
      const v = S.cam(p, now); S.sky('night', v, now, { sun: [330, 24, 13], hills: null }); lens(v, 0.3, () => crag(220, 190, 0.95, '#2a2f58', '#222749')); lens(v, 0.45, () => town(184, 0.5, 1, 0.08 + 0.5 * p.many, 71)); lens(v, 0.6, () => town(214, 0.72, 1, 0.06 + 0.45 * p.many, 17)); lens(v, 0.8, () => town(262, 1.05, 1, 0.05 + 0.4 * p.many, 47));
      lens(v, 1, () => { box(-1500, -900, 1530, 1400, '#241f3c'); box(30, -900, 12, 1400, '#5a4450'); box(-1500, 226, 1560, 300, '#3a2e48'); box(26, 222, 60, 9, '#7a5a5a', 2); person('paul', 62, 232, { k: 1.1, h1: [22, -34], h2: [20, -30], nod: 0.02, breath: Math.sin(now * 1.2) * 0.6, rim: 0.35 }); box(30, 214, 90, 12, '#6b4f56', 2); box(-1500, 224, 1640, 300, '#2c2540'); });
    },
    syn: (o) => syn(o, 'cor'), synfar: (o) => syn(o, 'far'), synap: (o) => syn(o, 'ap'),
    doors, yard, bema: (o) => bema(o), bemalate: (o) => bema(o, 1),
    port: walkers.port, quay: walkers.quay, away: walkers.away, hills: (o) => walkers.hills(o), hillsend: (o) => walkers.hills(o, 1), table: walkers.table,
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
