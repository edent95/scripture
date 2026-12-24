// 《中论颂》第 17 品的画面：业和果报。零件与光色照第 1 品（mula）。
// 这一品的说法：稻种 = 业，稻子 = 果；贝叶（写了字、穿绳的长叶片）= 借据，也就是「不失」；一盏点着下一盏的灯 = 心的相续；
// 红光 = 烦恼与罪；绳子和垂下来的布 = 渴爱与无明；身上闪着碎光的淡光 = 幻化出来的人；云上的城 = 乾闼婆城。前半是别派的说法，后半（unborn 起）是龙树的回答，橙光坐在旁边。
import { BODHI, FIRE, GOLD, L, LAMP, OCHRE, PALE, PINK, R, RED, RND, cl, lerp, makeFilm, mula, starts } from './middle-way-verses-1.js';

export const BEATS = [
  { at: '能管住自己、又能帮助别人', set: 'seed', dur: 8, p: {} },
  { at: '心里动了念', set: 'give', dur: 8, p: {} },
  { at: '他们把业分成七样来数', set: 'seven', dur: 7.5, p: {} },
  { at: '其中福德是', set: 'well', dur: 7.5, p: {} },
  { at: '灭掉的东西又怎么能生出果来', set: 'keep', dur: 7.5, p: {} },
  { at: '从种子生出芽', set: 'grow', dur: 8, p: {} },
  { at: '一连串心的相续', set: 'lamps', dur: 8, p: {} },
  { at: '好看的、好听的', set: 'joys', dur: 7.5, p: {} },
  { at: '就会有很多大过失', set: 'turn', dur: 7, p: {} },
  { at: '就像一张借据', set: 'note', dur: 8, p: {} },
  { at: '只能靠修习', set: 'wear', dur: 8, p: {} },
  { at: '到了投生的那一刻', set: 'one', dur: 7.5, p: {} },
  { at: '每做一件事，就生出一张', set: 'each', dur: 8, p: {} },
  { at: '空却不是断', set: 'claim', dur: 8, p: {} },
  { at: '没有一个独立、固定的它', set: 'unborn', dur: 7.5, p: {} },
  { at: '谁也没有做过的事', set: 'stone', dur: 7.5, p: {} },
  { at: '没做过却遭到报应', set: 'unjust', dur: 7.5, p: {} },
  { at: '造福的人和造罪的人之间', set: 'same', dur: 7.5, p: {} },
  { at: '已经成熟过的业', set: 'again', dur: 8, p: {} },
  { at: '业以烦恼为本质', set: 'first', dur: 8, p: {} },
  { at: '被渴爱捆着', set: 'bound', dur: 7.5, p: {} },
  { at: '也不就是造业者', set: 'reap', dur: 8, p: {} },
  { at: '没有业和造业者', set: 'field', dur: 7.5, p: {} },
  { at: '好像佛用神通', set: 'phantom', dur: 8, p: {} },
  { at: '造业者就像那个化身人', set: 'work', dur: 8, p: {} },
  { at: '都像乾闼婆城', set: 'city', dur: 8, p: {} },
  { at: '走近却没有的那一片光', set: 'mirage', dur: 8, p: {} },
  { at: '「像梦」', set: 'dream', dur: 9, p: {} },
];

const sets = (K) => {
  const { g, at, ell, light, moon, path, seg, sky, dawn } = K;
  const M = mula(K), { T, faint, lean, motes, soil, grain, rice, plain, road, feet, who, ask, ans, lamp, pot, bowl, house, bough, cloth, mango, wheel, smoke } = M;
  const { veil, hills, flood, glow, enthroned, tree, hut, hall } = T;
  const sides = [[-250, 0.9], [-130, 0.7], [520, 0.8], [650, 0.95]], trees = (y, xs = sides) => { for (const [x, k] of xs) tree(x, y, k); };
  const red = (x, y, a = 1, r = 6) => light(x, y, r, RED, a);
  /** 贝叶借据：长长的叶片，两行刻痕，穿一根细绳，一头压着泥印。中心在 (x, y) */
  const leaf = (x, y, k, { rot = -0.06, wear = 0, lit = 0 } = {}) => { glow(x, y, 80 * k, GOLD, 0.45 * lit); at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.moveTo(-70, 1); g.quadraticCurveTo(-58, -9, -40, -9.5); g.quadraticCurveTo(0, -13, 46, -9); g.quadraticCurveTo(62, -6, 70, 2); g.quadraticCurveTo(58, 9, 40, 9); g.quadraticCurveTo(0, 12, -44, 9.5); g.quadraticCurveTo(-60, 8, -70, 1); g.closePath(); M.fill('#cbb27a'); K.ink(BODHI, 1, 1.3); veil(0.35, () => { for (const v of [-6.6, 0, 6.6]) seg(-54, v, 54, v * 0.96, '120,92,48', 1, 0.7); }); veil(1 - wear, () => { for (const v of [-3.4, 3.4]) for (let n = 0; n < 17; n++) { const u = -48 + n * 5.4 + RND[n + 7] * 1.4, z = Math.floor(RND[n * 3 + (v > 0 ? 90 : 40)] * 4); if (Math.abs(u + 12) < 5) continue; g.beginPath(); if (z === 0) { g.moveTo(u, v - 2.2); g.lineTo(u, v + 2.2); } else if (z === 1) g.arc(u + 1, v, 1.7, 0.6, 4.6); else if (z === 2) { g.moveTo(u - 1.4, v - 1.6); g.quadraticCurveTo(u + 2.6, v - 2.2, u + 0.6, v + 2.2); } else { g.moveTo(u, v - 2.2); g.lineTo(u, v + 1.4); g.moveTo(u - 1.7, v); g.lineTo(u + 1.7, v); } K.ink('74,48,28', 0.95, 0.9); } }); ell(-12, 0, 2.4, 2.4); K.fill('#1c1a20'); g.beginPath(); g.moveTo(-12, 0); g.bezierCurveTo(-14, 16, -30, 14, -34, 24); K.ink('196,120,80', 1, 1.4); ell(-34, 26, 5, 5.6); M.fill('#8a4a34'); K.ink(OCHRE, 1, 1); }); };
  /** 谷堆 */
  const heap = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-40, 0); g.quadraticCurveTo(-18, -30, 0, -32); g.quadraticCurveTo(20, -30, 40, 0); g.closePath(); M.fill('#b98a3c'); K.ink(BODHI, 1, 1.2); for (let n = 0; n < 40; n++) { const v = RND[n + 9], u = (RND[n + 70] - 0.5) * 66 * (1 - v * 0.8); ell(u, -2 - v * 25, 2.6, 1.3, RND[n + 30] * 3); K.ink('110,72,28', 0.75, 0.7); } });
  /** 幻化出来的人：淡一点的光，周围闪着碎光 */
  const phantom = (x, y, a = 1, r = 7) => { if (a <= 0.02) return; glow(x, y, r * 6, BODHI, 0.3 * a); light(x, y, r, '206,196,240', 0.72 * a); for (let n = 0; n < 16; n++) { const q = n * 2.4, d = r * (1.6 + RND[n] * 2.6), b = 0.5 + 0.5 * Math.sin(T.now * 3 + n * 1.7); ell(x + Math.cos(q) * d, y + Math.sin(q) * d, 1.2, 1.2); K.fill(`rgba(${BODHI},${a * b * 0.9})`); } };
  const ghost = (x, y, a) => { for (let n = 0; n < 16; n++) { const q = n * 2.4 + T.now * 0.15, r = 7 + RND[n] * 18; ell(x + Math.cos(q) * r, y + Math.sin(q) * r, 1.6, 1.6); K.fill(`rgba(${LAMP},${a * (0.4 + 0.5 * RND[n + 30])})`); } };
  const field = (y, c) => { sky(1); hills(150); soil(y, c); };
  const cloud = (x, y, w, a = 1) => { for (const [u, v, k] of [[-0.8, 0.14, 0.5], [0.8, 0.16, 0.46], [-0.3, 0, 0.7], [0.35, 0.02, 0.66]]) { ell(x + u * w, y + v * w, w * k, w * k * 0.34); K.fill(`rgba(120,136,176,${0.75 * a})`); K.ink('214,224,246', 0.75 * a, 1); } };
  const scenes = {
    // 种下一粒发亮的种子：近处长出稻子，远远的另一块田里也长出来
    seed: (t) => {
      field(192); const f = t(0.05, 0.28), a = t(0.35, 0.85), b = t(0.55, 0.98); who(82, 160, 1, 6.6); const x = lerp(94, 168, f), y = lerp(156, 218, f * f); glow(x, y, 46, GOLD, 0.7); grain(x, y, 2.3, { fade: 0.4 * a }); if (a > 0.02) { M.roots(168, 214, 1, a); seg(168, 212, 168, 192, '142,200,170', a, 2.6); rice(168, 193, 0.95, 9 * a); } lean(186, 212, 316, 212, b, 16, 10); if (b > 0.02) { glow(330, 218, 34, GOLD, 0.5 * b); grain(330, 218, 1.6 * b, { fade: 0.4 }); rice(330, 193, 0.72, 9 * b); }
    },
    // 心里先亮了一点意愿，然后说了话、走过去，把一碗饭给了别人
    give: (t) => {
      plain(186, '#2a2a2c'); trees(194); hut(30, 204, 1.3); const a = t(0.02, 0.22), u = t(0.32, 0.75), x = lerp(92, 232, u); glow(x, 232, 60, GOLD, 0.55 * a); feet(92, x - 12, 252, 0.8 * cl(u * 4)); who(x, 232, 1, 7); motes(x, 222, 14, 22, a * (1 - u), 14); bowl(x + 34, 250, 0.95); heap(x + 34, 238, 0.44); who(326, 236, 1, 5.6); if (u > 0.05 && u < 0.98) for (let n = 0; n < 3; n++) { const q = (T.now * 0.5 + n / 3) % 1; g.beginPath(); g.arc(x, 232, 14 + q * 34, -0.5, 0.3); K.ink(BODHI, 0.8 * (1 - q), 1.4); } glow(326, 236, 50, GOLD, 0.5 * t(0.75, 0.95));
    },
    // 七样，像七盏灯依次点着；罪过那两盏是红的
    seven: (t) => {
      plain(184, '#2a2826'); trees(192); [[52, 218, 0], [126, 210, 0], [200, 206, 1], [274, 210, 0], [348, 218, 0], [150, 256, 1], [250, 256, 0]].forEach(([x, y, r], n) => { const q = t(0.02 + n * 0.12, 0.14 + n * 0.12); lamp(x, y, 1.65, r ? 0 : q); if (r && q > 0) { glow(x, y - 16, 70, RED, 0.45 * q); T.flame(x + 15, y - 11, 34 * q, q, RED); } });
    },
    // 一口砖砌的井：过路的人一个个来打水，井边的金光一次比一次亮
    well: (t) => {
      plain(180, '#2c2a26'); trees(188, [[-250, 0.9], [520, 0.8], [650, 0.95]]); tree(56, 210, 1.05); road(262, 16); const u = t(0, 0.96) * 3; glow(210, 214, 60 + 40 * u / 3, GOLD, 0.2 + 0.13 * u);
      path([[150, 204], [156, 244], [264, 244], [270, 204]]); g.closePath(); K.fill('#6a4c3a'); K.ink(OCHRE, 1, 1.3); for (let r = 0; r < 4; r++) { seg(151 + r * 1.4, 213 + r * 10, 269 - r * 1.4, 213 + r * 10, '34,24,22', 0.8, 1); for (let n = 0; n < 7; n++) seg(162 + n * 16 + (r % 2) * 8, 204 + r * 10, 162 + n * 16 + (r % 2) * 8, 213 + r * 10, '34,24,22', 0.7, 1); } ell(210, 204, 60, 15); K.fill('#7e5c46'); K.ink(OCHRE, 1, 1.4); ell(210, 205, 47, 10); K.fill('#16243e'); K.ink(LAMP, 0.7, 1); for (let n = 0; n < 3; n++) seg(180 + n * 18, 206 + (n % 2) * 3, 196 + n * 18, 206 + (n % 2) * 3, LAMP, 0.7, 1);
      for (let n = 0; n < 3; n++) { const q = cl(u - n), go = cl(q * 2), X = lerp(430, 300, go), back = cl(q * 2 - 1); if (q > 0.01) { const x = lerp(X, [120, 350, 388][n], back), y = [238, 236, 254][n]; who(x, y, 1, 5.8); if (back > 0) pot(x + 16, y + 16, 26); } } pot(284, 236, 30);
    },
    // 左边罐里的种子一直不变；右边的种子化掉了，土上什么也没有
    keep: (t) => {
      sky(1); moon(lerp(60, 340, t(0, 1)), 60 - 22 * Math.sin(Math.PI * t(0, 1)), 1); hills(150); soil(196); const k = t(0.25, 0.7); glow(104, 214, 54, PALE, 0.35); at(104, 192, 0, () => { g.scale(1.6, 1.6); ell(0, 0, 32, 7); K.fill('#7a4e34'); K.ink(GOLD, 1, 1); }); grain(104, 178, 3.4); ell(292, 224, 38, 14); K.fill('#1c1512'); K.ink(OCHRE, 0.7, 1); grain(292, 224, 2.4, { fade: k }); motes(292, 214, 26, 30, k * (1 - 0.5 * t(0.85, 1)), 22); veil(t(0.6, 0.85), () => faint(1, () => rice(292, 194, 0.95, 7), 0.9)); for (const x of [-260, -130, 540, 660]) rice(x, 197, 0.85, 8);
    },
    // 种子、芽、叶、穗，一步接一步
    grow: (t) => {
      field(192); const u = t(0, 0.98) * 5; [[42, 0], [118, 1.3], [196, 3], [276, 5.4], [356, 9]].forEach(([x, st], n) => { const a = cl(u - n); if (a <= 0.02) return; veil(a, () => { if (n) M.roots(x, 212, 0.95, cl(n / 2)); grain(x, 214, 1.9, { fade: [0, 0.3, 0.5, 0.75, 0.9][n] }); if (n) { seg(x, 212, x, 192, '142,200,170', 1, 2.4); rice(x, 193, 0.92, st * a); } }); if (n < 4) lean(x + 16, 214, x + 60, 214, cl(u - n - 0.6), 7, 7); });
    },
    // 一盏灯点着下一盏，一路传到路的那一头，那里的稻子熟了
    lamps: (t) => {
      sky(1); hills(140); flood('#262a2c', 146); T.grass(156, 290, 90); trees(154, [[-260, 0.8], [-120, 0.6], [560, 0.8]]); const u = t(0, 0.95) * 7, P = [[38, 262, 1.7], [104, 246, 1.5], [168, 230, 1.3], [226, 214, 1.12], [276, 200, 0.95], [318, 188, 0.8]]; P.forEach(([x, y, k], n) => { lamp(x, y, k, cl(u - n + 0.2)); if (n < 5) lean(x + 16 * k, y - 16 * k, P[n + 1][0] + 6, P[n + 1][1] - 16 * P[n + 1][2], cl(u - n - 0.3) * (1 - 0.6 * cl(u - n - 2)), 6, 12); }); const b = cl(u - 5.6); glow(366, 156, 50, GOLD, 0.4 * b); for (let n = 0; n < 4; n++) rice(348 + n * 13, 184 + (n % 2) * 4, 0.4, 9 * Math.max(0.15, b));
    },
    // 五种感官的享乐：花、鼓、香、果子、布
    joys: (t) => {
      plain(178, '#2c2828'); trees(186); bough(46); const q = (n) => t(0.02 + n * 0.17, 0.18 + n * 0.17);
      veil(q(0), () => { ell(60, 256, 36, 10); K.fill('#1f3a5c'); K.ink(LAMP, 0.8, 1); M.waterlily(54, 254, 66, 1.4); }); veil(q(1), () => T.drum(148, 262, 0.72, q(1))); veil(q(2), () => { bowl(222, 262, 0.95, 0); at(222, 246, 0, () => { ell(0, 0, 18, 4); K.fill('#c0602c'); }); smoke(222, 244, 110, 2); }); veil(q(3), () => { bowl(292, 264, 1.15, 0); mango(280, 238, 12); mango(304, 238, 12); mango(292, 226, 12); }); veil(q(4), () => cloth(356, 56, 62, 118, 0, { c: '#a8587a', line: PINK }));
    },
    // 稻种这一堆放下了，另一派的人把一片贝叶摆到中间来
    turn: (t) => {
      plain(182, '#2a2826'); trees(190); const k = t(0.12, 0.65); ask(62, 236); heap(lerp(190, 104, k), 252, 0.95 * (1 - 0.2 * k)); const x = lerp(372, 214, k); leaf(x, lerp(240, 226, k), 1.35, { lit: 0.5 + 0.5 * t(0.6, 0.9) }); light(lerp(410, 330, k), 236, 6, '196,214,130', 1); enthroned(214, 158, 56, t(0.7, 0.98) * 0.85);
    },
    // 一罐粮食被借走、吃完了；石头上那片借据还在
    note: (t) => {
      plain(184, '#2a2826'); trees(192); hut(20, 204, 1.3); const u = t(0.05, 0.5), k = t(0.45, 0.8); path([[86, 254], [92, 236], [108, 224], [160, 221], [216, 225], [232, 238], [236, 254], [180, 260], [120, 259]]); g.closePath(); K.fill('#4c4a50'); K.ink(PALE, 0.8, 1.2); path([[92, 236], [130, 240], [186, 237], [232, 238], [186, 237], [180, 260]]); K.ink('20,20,28', 0.8, 1.1); leaf(162, 212, 1.25, { lit: 0.3 + 0.7 * k }); const x = lerp(214, 336, u); feet(236, x - 14, 268, 0.8 * cl(u * 5)); pot(x + 26, 256, 48); veil(1 - k, () => heap(x + 26, 214, 0.42)); who(x - 6, 236, 1, 6.2);
    },
    // 泼一次水，借据还在；人天天来来回回走，刻痕才一点点磨淡，旁边的稻子长熟
    wear: (t) => {
      field(196); const u = t(0.02, 0.98), k = t(0.3, 0.98); moon(lerp(50, 350, (u * 3) % 1), 58, u > 0.985 ? 1 : Math.sin(Math.PI * ((u * 3) % 1))); M.boulder(142, 210, 1.2); leaf(142, 172, 1.5, { wear: 0.72 * k, lit: 0.7 * (1 - 0.6 * k), rot: -0.04 }); rice(288, 197, 1.05, 9 * t(0.05, 0.9)); grain(288, 216, 1.8, { fade: 0.6 * u }); lean(196, 184, 270, 196, 1 - 0.5 * k, 10, 12); const w = Math.sin(u * 14); feet(40, 250, 226, 0.3 + 0.6 * u, 15, '14,10,10'); who(146 + w * 92, 216, 1, 5.8);
    },
    // 许多片借据，到了投生的门口，并成一片
    one: (t) => {
      plain(178, '#28282c'); trees(186); hut(322, 226, 2.1, 1, 0.35 + 0.6 * t(0.6, 0.95)); const k = t(0.2, 0.75); for (const [x, y, r, n] of [[60, 130, -0.4, 0], [168, 112, 0.24, 1], [44, 204, 0.18, 2], [180, 186, -0.24, 3], [108, 158, 0.06, 4], [92, 240, -0.1, 5]]) veil(1, () => { if (n === 4 || k < 0.98) leaf(lerp(x, 176, k), lerp(y, 206, k), 0.86 + 0.44 * k * (n === 4 ? 1 : 0.4), { rot: lerp(r, -0.05, k), lit: n === 4 ? k : 0 }); }); who(lerp(40, 92, k), 256, 1 - 0.6 * k, 6); light(322, 210, 4.6, GOLD, t(0.75, 0.98));
    },
    // 走一路、做一件件事，身后就多出一片片借据；到了灯灭的时候，它们才一起淡掉
    each: (t) => {
      plain(166, '#28282c'); trees(174); road(246, 24); const u = t(0, 0.6), k = t(0.72, 0.98), x = lerp(20, 330, u); feet(-20, x - 12, 252, 0.8); [44, 126, 208, 290].forEach((X, n) => { const a = cl((x - X - 6) / 24); veil(a * (1 - 0.5 * k), () => leaf(X + 6, 196 + (n % 2) * 14, 0.72, { rot: n % 2 ? 0.1 : -0.12, lit: 0.5 })); }); who(x, 240, 1 - 0.85 * k, 6.4); motes(x, 236, 16, 40, k, 22);
    },
    // 佛光下的一片稻田：收了又种、种了又收
    claim: (t) => {
      sky(1); hills(140); enthroned(200, 150, 84, 1); soil(204); const u = t(0, 0.95); for (let n = -4; n < 8; n++) { const x = -30 + n * 100, q = cl(u * 2.4 - (x + 60) / 330); if (x < 0 || x > 400 ? false : q <= 0) { grain(x, 226, 1.7); continue; } grain(x, 226, 1.7, { fade: 0.55 * Math.max(0, q) }); const e = x < -10 || x > 410 ? 1 : q; M.roots(x, 214, 0.8, e); seg(x, 218, x, 205, '142,200,170', e, 2); rice(x, 205, 0.56, 9 * e); lean(x + 14, 224, x + 84, 224, e, 8, 7); }
    },
    // 龙树坐在旁边：那粒种子只剩轮廓，田照样在
    unborn: (t) => {
      field(196); for (const [x, k] of [[-250, 0.9], [-120, 0.8], [56, 0.8], [336, 0.8], [520, 0.8], [650, 0.9]]) rice(x, 197, k, 9); ans(292, 180); const k = t(0.15, 0.7); glow(190, 228, 60, GOLD, 0.4 * (1 - k)); veil(1 - k, () => grain(190, 230, 4.2)); veil(k, () => { g.setLineDash([0.9, 1.1]); at(190, 230, -0.5, () => { g.scale(4.2, 4.2); T.sh('M-10 0 C-8 -6 4 -7 11 -1 C5 6 -7 6 -10 0 Z'); K.ink(BODHI, 1, 0.5); }); g.setLineDash([]); }); motes(190, 226, 44, 40, k, 34);
    },
    // 石头种子：浇了水，月亮走了一趟，还是石头，土也没有顶开
    stone: (t) => {
      sky(1); moon(lerp(50, 350, t(0, 1)), 52 - 14 * Math.sin(Math.PI * t(0, 1)), 1); hills(150); soil(192); for (const x of [40, 356, -120, -260, 540, 660]) rice(x, 193, 0.8, lerp(1.5, 9, t(0.05, 0.95))); at(200, 228, -0.3, () => { g.scale(4.6, 4.6); T.sh('M-10 0 C-8 -6 4 -7 11 -1 C5 6 -7 6 -10 0 Z'); K.fill('#686c80'); K.ink('214,220,236', 1, 0.4); for (const d of [-2.4, 0, 2.4]) { g.beginPath(); g.moveTo(-8, d * 0.5); g.quadraticCurveTo(0, d * 1.5, 9, d * 0.2 - 0.8); K.ink('38,40,54', 0.7, 0.3); } for (let n = 0; n < 16; n++) { ell(-6 + RND[n] * 13, (RND[n + 20] - 0.5) * 6, 0.3, 0.25); K.fill('rgba(214,220,236,0.6)'); } path([[1, -4.6], [0, -2], [2, 0], [0.6, 3]]); K.ink('30,32,46', 1, 0.4); }); M.pour(262, 128, 50, lerp(0.2, 1.65, t(0.08, 0.25)), 190, t(0.2, 0.3) * (1 - t(0.6, 0.7))); who(286, 110, 1, 5.6);
    },
    // 没借过粮的人：自家罐子没动过，借据却从天上落到他面前
    unjust: (t) => {
      plain(186, '#2a2826'); trees(194); hut(74, 214, 1.7, 1, 0.7); const k = t(0.1, 0.62); pot(148, 248, 44); who(206, 238, 1, 6.6); leaf(lerp(372, 262, k), lerp(70, 256, k * k), 1.15, { rot: lerp(-0.9, -0.05, k) + Math.sin(k * 9) * 0.3 * (1 - k), lit: 0.6 }); if (k > 0.9) glow(206, 238, 40, RED, 0.25 * t(0.65, 0.9)); ans(356, 214);
    },
    // 左边给人饭的，右边打破罐子的：最后两边的光变得一模一样，分不出来
    same: (t) => {
      plain(182, '#2a2a2c'); trees(190); const k = t(0.45, 0.95); tree(200, 214, 1.05); bowl(118, 254, 1.05); heap(118, 241, 0.48); for (let n = 0; n < 5; n++) at(270 + n * 19, 252 + (n % 2) * 9, n * 1.3, () => { path([[-10, 6], [-6, -9], [8, -7], [11, 5]]); g.closePath(); K.fill('#8a5434'); K.ink(GOLD, 1, 1.2); }); veil(1 - k, () => { glow(66, 226, 50, GOLD, 0.6); light(66, 226, 7.4, GOLD, 1); glow(344, 226, 50, RED, 0.6); red(344, 226, 1, 7.4); }); veil(k, () => { light(66, 226, 7.4, '150,156,176', 0.95); light(344, 226, 7.4, '150,156,176', 0.95); });
    },
    // 割过的稻子一遍遍又结穗：割下来的越堆越高
    again: (t) => {
      field(200); const u = t(0, 0.96) * 3, q = u >= 2.99 ? 1 : u % 1, m = Math.floor(Math.min(2.99, u)); for (const x of [68, 108, 148]) rice(x, 201, 0.86, lerp(2.4, 9, cl(q * 1.5))); for (let n = 0; n <= m + (q > 0.9 ? 1 : 0); n++) if (n) { heap(288, 202 - (n - 1) * 20, 1.35 - n * 0.12); } heap(288, 202, 0.95); ans(376, 188); for (const x of [-260, -130, 540, 660]) rice(x, 201, 0.8, 9);
    },
    // 红火、种子、屋子：第一样松开，后面跟着松开
    first: (t) => {
      plain(184, '#28282c'); trees(192); const a = t(0.15, 0.4), b = t(0.4, 0.65), c = t(0.65, 0.92); veil(1 - a, () => { glow(62, 214, 66, RED, 0.5); T.flame(50, 244, 44, 1, RED); T.flame(74, 244, 40, 1, RED); T.flame(62, 246, 68, 1, RED); }); veil(a, () => { M.unlit(50, 244, 44, 1); M.unlit(74, 244, 40, 1); M.unlit(62, 246, 68, 1); }); veil(1 - b, () => grain(172, 234, 3.2)); veil(b, () => { g.setLineDash([1.1, 1.4]); at(172, 234, -0.5, () => { g.scale(3.2, 3.2); T.sh('M-10 0 C-8 -6 4 -7 11 -1 C5 6 -7 6 -10 0 Z'); K.ink(BODHI, 1, 0.6); }); g.setLineDash([]); }); faint(c, () => house(306, 252, 0.95, [1, 1, 1, 1, 1, 1].map((v) => v * (1 - c)), 1 - c), 1); lean(88, 224, 140, 230, 1 - a, 8, 12); lean(204, 228, 246, 224, 1 - b, 8, 12);
    },
    // 一幅布垂在他和月光之间；一根绳子拴着他
    bound: (t) => {
      sky(1); moon(316, 70, 1); hills(176); flood('#26302c', 182); T.grass(192, 290, 90); trees(190, [[-280, 0.9], [640, 0.9]]); bough(40); const k = t(0.05, 0.55), r = t(0.45, 0.95); who(128, 216, 1, 7.4); veil(0.94, () => cloth(lerp(330, 214, k), 46, 116, lerp(110, 176, k), 0, { c: '#2c3050', line: PALE }));
      path([[40, 262], [42, 186], [50, 182], [56, 188], [58, 262]]); g.closePath(); K.fill('#6a4c36'); K.ink(OCHRE, 1, 1.3); const rope = (f, n = 16) => { const P = Array.from({ length: n + 1 }, (_, i) => f(i / n)); path(P); K.ink('22,18,20', 1, 7); path(P); K.ink('214,178,118', 1, 4.8); for (let i = 1; i <= n; i++) seg(P[i][0] - 1.4, P[i][1] - 2, P[i][0] + 1.4, P[i][1] + 2, '70,48,30', 0.9, 1); }; for (let m = 0; m < 5; m++) { const q = cl(r * 8 - m); if (q > 0.02) rope((u) => [38 + 22 * u * q, 246 - m * 8 + Math.sin(Math.PI * u) * 4], 6); } const z = cl(r * 8 - 5) + cl(r * 8 - 6.6); if (z > 0.02) { rope((u) => { const q = u * Math.min(1, z); return [lerp(60, 112, q), lerp(212, 224, q) + Math.sin(Math.PI * q) * 9]; }); if (z > 1) for (const d of [-1, 1]) rope((u) => [112 + 32 * u * (z - 1), 216 + d * 8 + 3 + Math.sin(Math.PI * u) * 6 - d * u * 4], 8); }
    },
    // 左边撒种的他，右边来收的他，中间隔着一季稻子
    reap: (t) => {
      field(200, '#3a2e24'); const u = t(0.02, 0.9); moon(lerp(60, 340, u), 56 - 18 * Math.sin(Math.PI * u), 1); for (let n = 0; n < 6; n++) { const x = 108 + n * 37; rice(x, 201, 0.72, cl(u * 1.7 - n * 0.08) * lerp(1.6, 9, n / 5)); if (u < 0.3) grain(x, 214, 1.2); } who(56, 186, 1 - 0.55 * t(0.5, 0.95), 6.6); for (let n = 0; n < 6; n++) { const q = (T.now * 0.5 + n / 6) % 1; ell(66 + q * 40, 180 - Math.sin(Math.PI * q) * 16 + q * 18, 2.2, 1.4, q * 5); K.fill(`rgba(${GOLD},${0.95 * (1 - t(0.25, 0.4))})`); } const b = t(0.62, 0.95); light(350, 186, 6.6, '226,232,226', b); lean(70, 176, 336, 176, b, 26, 60); for (const x of [-260, -130, 540, 660]) rice(x, 201, 0.8, 9);
    },
    // 撒种的、种子、稻子、收的人，一样跟着一样松开；山、月光、地都还在
    field: (t) => {
      field(200, '#3a2e24'); moon(316, 58, 1); const q = (n) => t(0.08 + n * 0.19, 0.28 + n * 0.19); who(58, 184, 1 - q(0), 6.6); ghost(58, 184, q(0)); veil(1 - q(1), () => grain(132, 224, 2.7)); veil(q(1), () => { g.setLineDash([1.3, 1.6]); at(132, 224, -0.5, () => { g.scale(2.7, 2.7); T.sh('M-10 0 C-8 -6 4 -7 11 -1 C5 6 -7 6 -10 0 Z'); K.ink(BODHI, 1, 0.7); }); g.setLineDash([]); }); faint(q(2), () => rice(224, 201, 0.98, 9), 1); light(346, 184, 6.6, '226,232,226', 1 - q(3)); ghost(346, 184, q(3)); lean(70, 188, 118, 216, 1 - q(0), 7, 8); lean(150, 220, 212, 206, 1 - q(1), 7, 8); lean(250, 160, 334, 178, 1 - q(2), 8, 10); for (const x of [-260, -130, 540, 660]) rice(x, 201, 0.8, 9);
    },
    // 佛光里分出一个幻化的人，这个人又分出一个
    phantom: (t) => {
      sky(1); hills(166); flood('#26302c', 172); T.grass(182, 290, 100); trees(180); enthroned(82, 186, 108, 1); const a = t(0.05, 0.42), b = t(0.5, 0.92); phantom(lerp(96, 224, a), lerp(126, 214, a), cl(a * 3), 9); lean(106, 134, lerp(100, 212, a), lerp(130, 206, a), a, 14, 18); phantom(lerp(224, 336, b), lerp(214, 236, b), cl(b * 3), 7); lean(236, 214, lerp(236, 324, b), lerp(214, 232, b), b, 9, 22);
    },
    // 幻化的人转着轮子、做出罐子；伸手一拿，罐子也是一片碎光
    work: (t) => {
      plain(188, '#28282e'); trees(196); const k = t(0.08, 0.5), b = t(0.55, 0.95); wheel(196, 238, 1.4, 5, -1); phantom(110, 212, 1, 9); veil(0.8 * (1 - 0.7 * b), () => { at(196, 226, 0, () => { g.scale(1.5, 1.5); M.lump(k); }); }); veil(b, () => faint(1, () => at(196, 226, 0, () => { g.scale(1.5, 1.5); M.lump(1); }), 1)); for (let n = 0; n < 34; n++) { const v = 0.5 + 0.5 * Math.sin(T.now * 3 + n * 1.9); ell(196 + (RND[n] - 0.5) * 76, 222 - RND[n + 40] * 66, 1.3, 1.3); K.fill(`rgba(${BODHI},${v * (0.3 + 0.65 * b)})`); } who(lerp(372, 262, b), 208, 1, 6.6); feet(384, lerp(384, 276, b), 230, 0.7);
    },
    // 天边云气里的一座城，看着看着淡了，只剩云和星
    city: (t) => {
      sky(1); hills(212); flood('#2c2c30', 216); T.grass(226, 290, 80); trees(222); const a = t(0.02, 0.35), b = t(0.6, 0.98); glow(200, 110, 170, GOLD, 0.32 * a * (1 - 0.6 * b)); veil(a * (1 - 0.72 * b), () => { for (const [x, k, f] of [[92, 0.62, 1], [308, 0.62, 1], [136, 0.82, 1], [266, 0.82, 1], [172, 0.62, 1], [230, 0.62, 1], [200, 1.12, 1]]) hall(x, 138, k, f, 1, '#5a4a70'); for (const x of [112, 290]) tree(x, 142, 0.34); }); cloud(110, 146, 56, a); cloud(290, 148, 58, a); cloud(200, 152, 74, a); who(120, 246, 1, 6); motes(200, 100, 100, 50, b * 0.9, 34);
    },
    // 晒着的平地上远远一片水光，走近了，只是干地
    mirage: (t) => {
      sky(1); dawn(0.6); hills(150); flood('#7a5e40', 154); for (let n = 0; n < 70; n++) { const v = RND[n + 3], y = 166 + v * v * 120; seg(lerp(L, R, RND[n + 80]), y, lerp(L, R, RND[n + 80]) + 10 + v * 26, y + 1, '60,42,30', 0.45, 1); } const u = t(0.05, 0.95), s = 1 - t(0.45, 0.95); for (let n = 0; n < 9; n++) { const w = (150 - n * 9) * (0.92 + 0.08 * Math.sin(T.now * 1.6 + n)), y = 164 + n * 5; ell(214 + Math.sin(T.now + n * 1.3) * 6, y, w, 3.4); K.fill(`rgba(120,176,226,${0.5 * s})`); seg(214 - w * 0.6 + n * 9, y, 214 + w * 0.3, y, '224,238,250', 0.7 * s, 1.1); } for (const x of [250, 292]) { tree(x, 164, 0.36); veil(0.5 * s, () => at(x, 166, 0, () => { g.scale(1, -1); tree(0, 0, 0.36); })); }
      const x = lerp(50, 196, u), y = lerp(262, 186, u); for (let n = 0; n < 14 * u; n++) { const v = n / 14; ell(lerp(50, 196, v) + (n % 2 ? 5 : -5), lerp(268, 192, v), 3.6 - v * 1.8, 2 - v * 0.9, -0.5); K.fill('rgba(50,32,22,0.85)'); } who(x, y, 1, lerp(7, 4.6, u)); veil(1 - s, () => { for (const [a, b, c, d] of [[150, 214, 190, 206], [190, 206, 236, 216], [190, 206, 200, 192], [236, 216, 262, 206], [236, 216, 244, 230]]) seg(a, b, c, d, '50,32,22', 0.9, 1.6); });
    },
    // 屋里睡着的人梦见稻田、罐子和路；梦淡了，屋子还是这间屋子，天亮了
    dream: (t) => {
      const a = t(0.02, 0.25) * (1 - t(0.45, 0.72)), m = t(0.6, 0.98); sky(1); dawn(0.9 * m); glow(300, 150, 170, FIRE, 0.3 * m); hills(168); flood('#2c3a32', 174); T.grass(184, 290, 90); trees(182); path([[62, 262], [70, 158], [198, 158], [206, 262]]); g.closePath(); K.fill('#5a4238'); K.ink(GOLD, 0.9, 1.3); path([[104, 262], [106, 190], [162, 190], [164, 262]]); g.closePath(); K.fill('#1a1418'); K.ink(GOLD, 0.8, 1.1); veil(m, () => { path([[104, 262], [106, 190], [162, 190], [164, 262]]); g.closePath(); K.fill('rgba(236,180,110,0.45)'); }); T.sh('M40 166 C62 136 96 108 134 106 C172 108 206 136 228 166 C208 158 190 168 172 160 C152 168 134 158 116 166 C98 158 82 168 66 160 C56 162 48 168 40 166 Z'); K.fill('#7a6034'); K.ink(GOLD, 1, 1.3); for (let n = -8; n <= 8; n++) { g.beginPath(); g.moveTo(134 + n * 3, 108 + Math.abs(n)); g.quadraticCurveTo(134 + n * 8, 130, 134 + n * 10.6, 158); K.ink(GOLD, 0.4, 0.8); }
      path([[108, 252], [160, 252], [163, 261], [105, 261]]); g.closePath(); K.fill('#8a7446'); K.ink(GOLD, 0.9, 1); for (let n = 0; n < 6; n++) seg(112 + n * 9, 252, 110 + n * 10, 261, GOLD, 0.5, 0.7); who(lerp(134, 250, t(0.78, 1)), lerp(242, 250, t(0.78, 1)), 0.6 + 0.4 * m, 6.4);
      veil(a, () => { cloud(296, 128, 62); glow(300, 90, 110, '190,176,240', 0.4); hut(262, 118, 0.8); rice(296, 120, 0.42, 9); rice(308, 120, 0.42, 9); pot(338, 120, 30); phantom(320, 78, 1, 5.4); for (const [x, y, r] of [[186, 196, 4], [206, 172, 6], [232, 152, 8.4]]) { ell(x, y, r * 1.3, r); K.fill('rgba(120,136,176,0.7)'); K.ink('214,224,246', 0.8, 1); } }); motes(300, 110, 70, 50, t(0.45, 0.7) * (1 - t(0.8, 1)), 30);
    },
  };
  return M.stage(scenes);
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
