// 《民数记》第 27 章故事版的画面：西罗非哈的五个女儿求一份地；摩西上山看那地；约书亚接过去。
// 五个女儿 五点不同颜色 FIVE（第 26 章已用），她们的父亲 玛拿西的紫蓝；摩西 金加一根杖，以利亚撒 浅橙，亚伦 橙，约书亚 蓝，会众 蓝白。死 = 光灭了只剩一圈。
// 上帝没有样子，只有光；按手 = 两点光并排靠近，金色的光粒流过去。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, SAND, STRAW } from './exodus-1.js';
import { JOSHUA } from './exodus-17.js';
import { TRIBES } from './numbers-1.js';
import { ELEAZAR } from './numbers-19.js';
import { roadProps } from './numbers-21.js';
import { FIVE } from './numbers-26.js';

const MAN = TRIBES[7].c;
const RND = (() => { const r = seeded(2727); return Array.from({ length: 1200 }, () => r()); })();

export const BEATS = [
  ['西罗非哈的五个女儿走上前来', 'step', 7.5], ['她们站在会幕门口', 'door', 7.5], ['她们说，父亲死在旷野', 'name', 8], ['求你在我们父亲的兄弟当中', 'ask', 7.5],
  ['摩西就把她们的案子', 'bring', 7.5], ['西罗非哈的女儿们说得对', 'right', 8], ['这也成了以后断案的定例', 'rule', 8.5],
  ['你上这座亚巴琳山去', 'climb', 8.5], ['你也要被收到你的族人那里去', 'gathered', 7.5], ['因为在寻的旷野', 'meribah', 8],
  ['指派一个人管理会众', 'leader', 8], ['免得耶和华的会众像没有牧人的羊群', 'flock', 7.5],
  ['你把嫩的儿子约书亚带来', 'joshua', 7.5], ['你要把你的威严分一些给他', 'share', 7.5], ['以后约书亚要站在以利亚撒面前', 'urim', 8.5],
  ['摩西照着做了', 'stand', 7], ['把双手按在他身上', 'hands', 9],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, dawn, ell, fill, g, ink, light, path, seg, sky } = K, W = roadProps(K), { breast, cliff, ephod, earth, fade, far, frontView, glow, graves, longTent, mass, mount, moonAt, moses, one, plant, pool, river, shape, sheep, shrine, shrub, spark, spent, town, view, words } = W;
  const plain = (y, d = 0.3, c = '#2d2636') => { sky(1 - d * 0.6); dawn(d); far(y - 6, 0.5); earth(y, c, SAND, 0.6); };
  const five = (P, r = 7, a = 1) => { for (let n = 0; n < 5; n++) { glow(P[n][0], P[n][1], r * 3.4, 0.4 * a, FIVE[n]); light(P[n][0], P[n][1], r, FIVE[n], a); } };
  /** 一块地：不规则一片，石头垒的边；q 0–1 青苗长出几成 */
  const field = (x, y, w, h, q, seed, lit = 0) => { const J = (m) => (RND[seed + m] - 0.5) * 12, P = [[x - w * 0.9 + J(0), y - h + J(1) * 0.4], [x + w * 0.1 + J(2), y - h * 1.12], [x + w + J(3), y - h * 0.8 + J(4) * 0.4], [x + w * 1.08 + J(5), y + h * 0.7], [x + J(6), y + h * 1.06], [x - w * 1.06 + J(7), y + h * 0.8]]; path(P); g.closePath(); fill(q > 0.05 ? '#33402f' : '#43343a'); for (let m = 0; m < 6; m++) { const [a, b] = [P[m], P[(m + 1) % 6]], k = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 9); for (let n = 0; n < k; n++) { const u = n / k; ell(lerp(a[0], b[0], u), lerp(a[1], b[1], u) + (RND[seed + n + m] - 0.5) * 2, 4 + RND[n + m] * 1.6, 3.2); fill(lit > 0.5 ? '#96866a' : '#5c5264'); ink(lit > 0.5 ? CORE : '196,184,190', 0.8, 0.8); } } if (q > 0.02) for (let n = 0; n < (w > 100 ? 170 : 44); n++) { const u = (RND[(seed + n + 20) % 1200] - 0.5) * 1.7, v = (RND[(seed + n * 3 + 370) % 1200] - 0.5) * 1.6, X = x + u * w, Y = y + v * h; for (const e of [-1, 0, 1]) seg(X, Y, X + e * 3 * q, Y - 9 * q, '150,206,120', 0.9, 1.1); } };
  return {
    step: ({ s, now }) => {
      // 清早，五点颜色不同的光从玛拿西的营里走出来，一直走到前面
      const q = ramp(s, 0.4, 6.8); plain(112, 0.6, '#352e3b'); for (const [x, y, k] of [[34, 146, 0.6], [110, 140, 0.56], [196, 146, 0.62], [286, 140, 0.56], [366, 146, 0.6], [-60, 144, 0.6], [460, 142, 0.6], [560, 146, 0.6]]) longTent(x, y, k, 0.6, 1); for (let n = 0; n < 60; n++) spark(L + ((n * 0.618034) % 1) * (R - L), 160 + RND[n] * 26, 3.2, MAN, 0.65); const O = [[92, 172], [150, 178], [204, 170], [252, 180], [310, 172]], D = [[104, 226], [150, 244], [200, 232], [246, 250], [298, 230]]; five(O.map((o, n) => { const z = ramp(q, n * 0.07, 0.72 + n * 0.07); return [lerp(o[0], D[n][0], z), lerp(o[1], D[n][1], z)]; }), lerp(3.8, 8.6, q));
    },
    door: ({ s, now }) => {
      // 会幕门口，摩西、以利亚撒和首领在一边，五点光走来站在他们对面
      const q = ramp(s, 0.2, 4.4), a = ramp(s, 4, 6.6); sky(0.6); dawn(0.4); far(106, 0.5); earth(112, '#352d3a', SAND, 0.6); glow(120, 130, 120, 0.4, CORE); shrine(frontView({ x: 118, y: 186, k: 9.6 }), now, { screen: 1 }); moses(66, 218, 2); one(108, 220, ELEAZAR, 8.6, 1, now); for (const [n, [x, y]] of [[24, 232], [46, 250], [-10, 224], [-40, 244], [84, 252]].entries()) light(x, y, 6, TRIBES[n * 2].c, 0.95); five([[212, 206], [230, 232], [254, 214], [270, 244], [296, 224]].map(([x, y]) => [lerp(x + 190, x, q), y]), 7.6); words(216, 212, 82, 212, now, FIVE[1], a, 16, 30); mass(250, 272, 220, 8, 50, { r: 3.2, seed: 300, a: 0.55 });
    },
    name: ({ s, now }) => {
      // 一个家族像一棵枝子，几兄弟都亮着，父亲那一点灭了；那一枝暗下去，枝头外五点光还在
      const f = ramp(s, 0.8, 3), b = ramp(s, 3, 6.4), T = [[58, 158], [122, 118], [206, 112], [330, 146]]; sky(1); dawn(0.08); far(236, 0.2); earth(236, '#251f2d', SAND, 0.5); for (const [c, w] of [['40,30,40', 14], ['150,110,84', 9]]) { shape([[196, 262], [190, 240, 197, 212]]); ink(c, 1, w); } for (const [n, [x, y]] of T.entries()) { const cut = n === 2, a = cut ? 1 - 0.78 * b : 1; for (const [c, w] of [['40,30,40', 8], ['170,126,96', 4.6]]) { shape([[196, 216], [196 + (x - 196) * 0.12, y + 40, x, y + 11]]); ink(c, a, w); } if (cut) { one(x, y, MAN, 9, 1 - f, now); spent(x, y, 8.4, f); continue; } for (let m = 0; m < 3; m++) { const X = x + (m - 1) * 19 + RND[n * 3 + m] * 6, Y = y - 30 - RND[n * 3 + m + 20] * 16; shape([[x, y - 8], [x + (X - x) * 0.2, Y + 18, X, Y + 6]]); ink('170,126,96', 0.9, 2.2); light(X, Y, 5, MAN, 0.9); } one(x, y, MAN, 9, 1, now); } five([[172, 78], [196, 58], [222, 72], [250, 62], [246, 92]], 7);
    },
    ask: ({ s, now }) => {
      // 叔伯们一家一块地都长着青苗，中间空着一块；五点光走到那块空地边上
      const q = ramp(s, 0.4, 5.6); plain(100, 0.5, '#312a37'); field(66, 146, 50, 20, 1, 0); field(196, 136, 48, 17, 1, 90); field(332, 146, 50, 20, 1, 180); field(56, 222, 46, 24, 1, 270); field(346, 224, 46, 24, 1, 360); field(202, 212, 66, 27, 0, 450, q > 0.9 ? 1 : 0); glow(202, 212, 90, 0.35 * q, CORE); for (const [x, y] of [[66, 146], [196, 136], [332, 146], [56, 222], [346, 224]]) light(x, y, 7, MAN, 1); five([[140, 252], [170, 262], [204, 258], [236, 266], [266, 254]].map(([x, y], n) => [lerp(x - 260 - n * 10, x, q), y]), 6.8);
    },
    bring: ({ s, now }) => {
      // 摩西带着五缕颜色走进会幕，停在幔子前，至圣所里的光亮了
      const a = ramp(s, 0.2, 4.6), b = ramp(s, 4, 7); sky(1); dawn(0.1); far(108, 0.5); earth(116, '#241f34', SAND, 0.4); const V = view({ x: 204, y: 214, k: 10.4 }); shrine(V, now, { linen: 0, cut: 1, ark: 1, veil: 0.35, table: 1, lamps: 7, incense: 1 }); glow(...V(5, 5, 3), 60 + 60 * b, 0.4 + 0.5 * b, CORE); const [mx, my] = V(lerp(40, 15, a), 3, 0); moses(mx, my - 6, 1.6); for (let n = 0; n < 5; n++) for (let m = 0; m < 5; m++) spark(mx + 12 + m * 6 + n * 2, my - 14 + n * 5 + Math.sin(now * 1.4 + m + n) * 1.8, 2.6 - m * 0.3, FIVE[n], 1 - m * 0.16);
    },
    right: ({ s, now }) => {
      // 光落下来，那块空地长满青苗；五点光站到地里去了
      const a = ramp(s, 0.2, 2.4), b = ramp(s, 1.8, 6.4); sky(0.4 * (1 - b)); dawn(0.5 + 0.5 * b); far(108, 0.6); glow(200, 30, 180, 0.6 * a, CORE); earth(114, '#3a333c', SAND, 0.7); for (const [x, y] of [[36, 142], [360, 142], [-60, 146], [470, 144]]) plant('fig', x, y, 0.8, now); field(200, 204, 126, 48, b, 450, a); glow(200, 204, 150, 0.35 * a, CORE); const O = [[110, 268], [150, 276], [200, 270], [246, 276], [292, 268]], D = [[122, 196], [164, 222], [204, 188], [246, 220], [284, 194]]; five(O.map((o, n) => [lerp(o[0], D[n][0], b), lerp(o[1], D[n][1], b)]), 8);
    },
    rule: ({ s, now }) => {
      // 三家，每家父亲都只剩一圈：第一家的水流进女儿的地；第二家没有女儿，流过空地到兄弟那里；第三家兄弟也没有，再往前流到近亲
      plain(92, 0.55, '#352e3a'); for (const [x, w, h] of [[60, 160, 40], [240, 190, 30], [420, 170, 44], [-120, 180, 36], [620, 200, 40]]) mount(x, 94, w, h, '#28263f'); for (let n = 0; n < 3; n++) { const y = 130 + n * 54, X = 128 + n * 96, q = ramp(s, 0.3 + n * 2, 2.3 + n * 2), z = ramp(s, 1.7 + n * 2, 3.2 + n * 2), E = lerp(40, X - 30, q), Q = []; spent(30, y, 9, 1); glow(30, y, 28, 0.4, MAN); for (let m = 0; m < n; m++) fade(0.7, () => field(128 + m * 96, y, 32, 14, 0, n * 90 + m * 40)); for (let u = 42; u <= E; u += 5) Q.push([u, y + 3 + Math.sin(u * 0.07 + n) * 4]); if (Q.length > 1) { path(Q); ink('30,60,110', 1, 8); path(Q); ink('96,164,232', 1, 5); path(Q); ink('220,240,255', 0.7, 1.1); } field(X, y, 36, 16, z, n * 90 + 40, z); light(X, y - 1, 8, [FIVE[0], MAN, '232,214,190'][n], 0.4 + 0.6 * z); }
    },
    climb: ({ s, now }) => {
      // 摩西沿山坡走上去，停在崖边；云开了，河那边的地一直亮到天边
      const q = ramp(s, 0.2, 4.6), b = ramp(s, 3.8, 8); sky(0.5 - 0.4 * b); dawn(0.3 + 0.7 * b); glow(110, 96, 200, 0.6 * b, '255,214,150'); far(110, 0.6); earth(114, '#38333f', SAND, 0.5); for (let n = 0; n < 5; n++) { const y = 122 + n * 15; shape([[L, y], [-100, y - 5, 40, y + 2], [180, y + 7, 300, y]]); ink('176,200,130', 0.2 + 0.5 * b, 1.1); } for (const [x, y, k] of [[-120, 148, 0.5], [-30, 136, 0.4], [28, 150, 0.5], [88, 134, 0.4], [150, 148, 0.5], [-200, 140, 0.4]]) fade(0.3 + 0.7 * b, () => plant('fig', x, y, k, now)); fade(0.3 + 0.7 * b, () => { town(60, 170, 0.42, { now }); town(-150, 176, 0.42, { now }); }); river([[L, 192], [-60, 186], [80, 196], [190, 188], [330, 194]], 9, now); g.beginPath(); path([[150, 330], [176, 268], [186, 232], [206, 206], [212, 176], [236, 158], [286, 150], [340, 130], [430, 122], [520, 100], [R, 90], [R, 340]]); g.closePath(); fill('#2a2742'); ink(STRAW, 0.9, 1.6); for (const P of [[[214, 178], [226, 214], [214, 260]], [[260, 156], [270, 200], [258, 250]], [[330, 134], [336, 190], [350, 250]], [[430, 122], [440, 190], [430, 260]]]) { path(P); ink(STRAW, 0.25, 1); } const x = lerp(420, 252, q), y = lerp(238, 176, q) + Math.sin(q * 14) * 2; glow(x, y, 50, 0.5, GOLD); moses(x, y, 1.8);
    },
    gathered: ({ s, now }) => {
      // 山坡上摩西一个人；远处另一座山边，亚伦那一圈旁边升起一点点光，慢慢没入星星里
      const q = ramp(s, 0.4, 6.8); sky(1); dawn(0.1 * (1 - q)); far(170, 0.5); mount(92, 178, 170, 84, '#25233c'); mount(-120, 178, 200, 60, '#25233c'); mount(420, 178, 200, 50, '#25233c'); earth(174, '#241f2f', SAND, 0.5); graves(92, 200, 0.7); spent(132, 196, 8, 1); glow(132, 196, 34, 0.4, AARON); for (let n = 0; n < 26; n++) { const t = (now * 0.08 + RND[n]) % 1; ell(lerp(132, 170 + (RND[n + 40] - 0.5) * 150, t), lerp(192, 30 + RND[n + 80] * 40, t), 1.8, 1.8); fill(`rgba(${AARON},${q * Math.sin(Math.PI * t)})`); } moses(300, 226, 2.2); glow(300, 226, 80 - 40 * q, 0.7 - 0.3 * q, GOLD);
    },
    meribah: ({ s, now }) => {
      // 从前那块大石头，杖打下去，水涌出来；旁边两点光却暗了下去
      const h = s < 1 ? lerp(-0.5, 0.5, ramp(s, 0.5, 1)) : 0.5, w = ramp(s, 1, 4), d = ramp(s, 4, 7); sky(0.8); dawn(0.24); far(112, 0.5); earth(118, '#392f39', SAND, 0.6); cliff(280, 200, 1); if (w > 0) { shape([[214, 160], [196, 176, 200, 206], [220, 212, 238, 206], [240, 182, 230, 160]]); g.closePath(); fill(`rgba(66,130,196,${w})`); ink('200,230,255', w, 1.3); for (let n = 0; n < 12; n++) { const t = (now * 0.7 + RND[n]) % 1; seg(206 + RND[n + 20] * 24, 164 + t * 34, 205 + RND[n + 20] * 24, 172 + t * 34, '230,244,255', 0.8 * w, 1.3); } pool(214, 222, 110 * w, 20 * w, now); } at(150, 206, h, () => { seg(0, 0, 0, -66, '60,36,30', 1, 5); seg(0, 0, 0, -66, STRAW, 1, 3); }); one(136, 204, GOLD, 10, 1 - 0.55 * d, now); one(98, 212, AARON, 9, 1 - 0.55 * d, now); mass(150, 262, 220, 14, 70, { r: 3.4, seed: 420, a: 0.6 });
    },
    leader: ({ s, now }) => {
      // 摩西站在一旁祷告；会众跟着前头一点还没有颜色的光，出营去，又回来
      const q = ramp(s, 0.2, 7.4); plain(112, 0.4); glow(60, 30, 130, 0.5, CORE); words(58, 206, 60, 40, now, GOLD, 1, 18, 26); moses(58, 224, 2); for (const [x, y, k] of [[150, 146, 0.6], [214, 140, 0.56], [280, 146, 0.6], [352, 140, 0.56], [450, 146, 0.6], [560, 142, 0.6]]) longTent(x, y, k, 0.8, 1); const P = (t) => { const z = Math.PI * (1.06 - 1.1 * t); return [262 + Math.cos(z) * 116, 172 + Math.sin(z) * 76]; }, H = lerp(0.12, 1, q); for (let n = 0; n < 44; n++) { const t = H - 0.08 - RND[n] * 0.34, [x, y] = P(t); spark(x + (RND[n + 50] - 0.5) * 22, y + (RND[n + 90] - 0.5) * 24, 3.6, LAMP); } const [x, y] = P(H); glow(x, y, 40, 0.6, '255,255,250'); light(x, y, 9, '255,255,250', 1);
    },
    flock: ({ s, now }) => {
      // 夜里一群羊没有人看着，一只一只各走各的，散得远远的
      const q = ramp(s, 0.6, 7), S = [[180, 176, -170, 150], [210, 190, 60, 160], [240, 178, 330, 148], [196, 208, 70, 240], [230, 214, 200, 262], [262, 200, 370, 214], [216, 172, 214, 146], [250, 222, 520, 246], [170, 196, -60, 214], [276, 186, 620, 170]]; sky(1); far(126, 0.4); moonAt(92, 60, 12, 0.45); earth(132, '#221f2e', SAND, 0.5); for (const [x, y] of [[30, 158], [330, 176], [140, 236], [300, 250], [480, 190], [-100, 200]]) shrub(x, y, 1); for (const [n, [x, y, X, Y]] of S.entries()) { const u = lerp(x, X, q), v = lerp(y, Y, q); at(u, v, 0, () => { if (X < x) g.scale(-1, 1); sheep(0, 0, 0.7 + (v - 150) * 0.004, now * 0.7 + n); }); }
    },
    joshua: ({ s, now }) => {
      // 会众里一点蓝光亮起来，里头像有火；他从人群里走到摩西跟前
      const a = ramp(s, 0.2, 2.4), q = ramp(s, 2.4, 6.6); plain(116, 0.35); mass(270, 214, 150, 44, 90, { r: 3.6, seed: 500, a: 0.6 }); moses(76, 212, 2.2); const x = lerp(286, 142, q), y = lerp(206, 212, q); glow(x, y, 30 + 40 * a, 0.7 * a, JOSHUA); one(x, y, JOSHUA, lerp(4, 10.4, a), 1, now); for (let n = 0; n < 9; n++) { const z = now * 0.8 + n * 0.7, r = 3 + RND[n] * 5; ell(x + Math.cos(z) * r, y + Math.sin(z * 1.3) * r, 1.5, 1.5); fill(`rgba(255,244,214,${a})`); }
    },
    share: ({ s, now }) => {
      // 摩西身上的金光分一缕过去，约书亚亮起来，众人都往他那边靠
      const a = ramp(s, 0.4, 3.4), q = ramp(s, 3, 7); plain(110, 0.5, '#332c39'); moses(104, 176, 2.2); glow(104, 176, 60, 0.6, GOLD); for (let n = 0; n < 30; n++) { const t = (now * 0.22 + RND[n]) % 1; ell(lerp(112, 246, t), 176 - Math.sin(t * Math.PI) * (16 + RND[n + 40] * 22) + 4, 2, 2); fill(`rgba(${GOLD},${a * Math.sin(Math.PI * t)})`); } glow(254, 178, 50 + 40 * a, 0.7 * a, GOLD); one(254, 178, JOSHUA, 11, 1, now); for (let n = 0; n < 110; n++) { const x0 = L + ((n * 0.618034) % 1) * (R - L), y0 = 226 + RND[n + 200] * 44, z = 0.4 + RND[n + 500] * 2.3; spark(lerp(x0, 254 + Math.cos(z) * (70 + RND[n + 600] * 130), q), lerp(y0, 200 + Math.sin(z) * (24 + RND[n + 700] * 46), q), 3.6, LAMP, 0.6 + 0.4 * q); }
    },
    urim: ({ s, now }) => {
      // 以利亚撒胸前的牌亮了；约书亚站在他面前，会众照着这话走出营去
      const a = ramp(s, 0.6, 2.8), q = ramp(s, 3, 8); sky(0.8); dawn(0.3); far(118, 0.5); earth(124, '#30293a', SAND, 0.5); glow(104, 134, 60 + 50 * a, 0.3 + 0.5 * a, CORE); ephod(104, 88, 1.3); breast(104, 88 + 36 * 1.3, 33, now, { names: 0 }); one(104, 228, ELEAZAR, 10, 1, now); one(172, 226, JOSHUA, 10, 1, now); words(124, 136, 170, 214, now, CORE, a, 14, 16); for (const [x, y, k] of [[262, 158, 0.7], [340, 152, 0.66], [430, 158, 0.7], [540, 154, 0.7]]) longTent(x, y, k, 0.8, 1); for (let n = 0; n < 60; n++) { const t = cl(q * 1.4 - RND[n] * 0.4), x = lerp(230 + RND[n + 50] * 150, 180 + RND[n + 50] * 420, t), y = lerp(178 + RND[n + 90] * 14, 232 + RND[n + 130] * 34, t); spark(x, y, 3.7, LAMP); }
    },
    stand: ({ s, now }) => {
      // 会幕前，摩西领着约书亚走来，站在以利亚撒和全体会众当中
      const q = ramp(s, 0.2, 5); sky(0.5); dawn(0.5); far(104, 0.5); earth(110, '#352d3a', SAND, 0.6); glow(180, 126, 120, 0.4, CORE); shrine(frontView({ x: 172, y: 178, k: 9 }), now, { screen: 1 }); one(236, 204, ELEAZAR, 9, 1, now); moses(lerp(-50, 138, q), 210, 2); one(lerp(-90, 186, q), 214, JOSHUA, 9.6, 1, now); for (let n = 0; n < 130; n++) { const x = L + ((n * 0.618034) % 1) * (R - L), d = Math.abs(x - 186) / 200; spark(x, lerp(248, 196, cl(d * 0.7)) + RND[n + 800] * 30, 3.5, LAMP, 0.85); }
    },
    hands: ({ s, now }) => {
      // 两点光并排靠近，金色流到蓝色里，两个一样亮；天也亮了
      const q = ramp(s, 0.2, 3.2), b = ramp(s, 2.6, 8); sky(0.8 - 0.6 * b); dawn(0.2 + 0.8 * b); far(140, 0.6); glow(214, 140, 210, 0.5 * b, '255,214,150'); earth(146, '#352e39', SAND, 0.7); const X = lerp(90, 172, q), J = 218, Y = 176; at(X - 40, 226, 0, () => { path([[0, 0], [-2, -40], [1, -84], [-1, -120]]); ink('60,36,30', 1, 7); path([[0, 0], [-2, -40], [1, -84], [-1, -120]]); ink(STRAW, 1, 4.4); }); glow(X, Y, 90, 0.6, GOLD); glow(J, Y + 4, 60 + 40 * b, 0.7, JOSHUA); one(X, Y, GOLD, 16, 1, now); one(J, Y + 4, JOSHUA, lerp(13, 16, b), 1, now); for (let n = 0; n < 40; n++) { const t = (now * 0.2 + RND[n]) % 1; ell(lerp(X + 12, J + (RND[n + 40] - 0.5) * 16, t), lerp(Y, Y + 4, t) + (RND[n + 80] - 0.5) * 30 * Math.sin(t * Math.PI) - 6 * Math.sin(t * Math.PI), 2.1, 2.1); fill(`rgba(255,226,150,${q * Math.sin(Math.PI * t) ** 0.6})`); } for (let n = 0; n < 14; n++) { const z = n * 2.4 + now * 0.3, r = 11 * Math.sqrt((n + 0.5) / 14); ell(J + Math.cos(z) * r, Y + 4 + Math.sin(z) * r, 1.8, 1.8); fill(`rgba(255,230,160,${b})`); } for (let n = 0; n < 130; n++) { const x = L + ((n * 0.618034) % 1) * (R - L), d = cl(Math.abs(x - 196) / 230); spark(x, lerp(236, 178, d * d) + RND[n + 640] * 34, 3.8, LAMP, 0.55 + 0.4 * b); }
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
