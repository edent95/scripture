// 《出埃及记》第 20 章故事版的画面：十条诫命，一条一刻；百姓退后，摩西走进浓云；一座土的坛。
// 摩西 金加一根杖，长老（断案的人）稍大的蓝白加一圈，以色列人 蓝白，埃及 红。上帝没有样子：只有西奈山上的云、火和光。
// 「不可杀人」= 一把刀放下来，灯还亮着；「不可通奸」= 一顶帐篷，两点光，门帘放下，外面的人走开。不画伤害。
//
// ── 第 21、22 章（律例）也用的零件 ──
//   从本文件 import { lawProps }；const S = lawProps(K);  // 连同 sinaiProps 的全部零件
//   S.silver(x, y, n, k, seed)   一小堆碎银子，n 块，底边中间在 (x, y)
//   S.tree(x, y, k, now, leaf)   橄榄树，根在 (x, y)，约 80 高；leaf 叶子长了几成
//   S.stele(x, y, w, h, n)       别的民族立的石像：只是一块刻了花纹的立石
//   S.land(y, c)                 远山加地；S.mob(y0, y1, f, n) 散开的人；S.pour(from, to, now, c, a, n) 一点点光从一处流到另一处
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CORE, FIRE, MUD, RED, SAND, STRAW, WOOD } from './exodus-1.js';
import { beastGod } from './exodus-18.js';
import { sinaiProps } from './exodus-19.js';

const RND = (() => { const r = seeded(2003); return Array.from({ length: 1400 }, () => r()); })();
const LEAF = '156,190,140', ASH = '142,138,156';

export function lawProps(K) {
  const { g, at, ell, fill, ink, path, ring, seg } = K, P = sinaiProps(K), { earth, far, quad, shape } = P;
  const land = (y, c = '#33293a') => { far(y - 2, 0.6); earth(y, c, SAND, 0.6); };
  const silver = (x, y, n, k = 1, sd = 0) => { for (let m = 0; m < n; m++) { const row = Math.floor(Math.sqrt(n - m - 1)), u = RND[sd + m] * 2 - 1, z = (3.6 + RND[sd + m + 40] * 2.6) * k; at(x + u * (5 + n * 0.75 - row) * k, y - z * 0.4 - (n - 1 - m < n * 0.4 ? 0 : 1) * RND[sd + m + 80] * Math.min(11, n * 0.55) * k * (1 - Math.abs(u)), RND[sd + m + 120] * 3, () => (m % 5 === 4 ? (g.beginPath(), g.arc(0, 0, z * 0.95, 0.4, 5.6), ink('214,224,240', 1, 2 * k)) : quad([[-z, -z * 0.4], [-z * 0.2, -z * 0.66], [z * 0.9, -z * 0.3], [z * 0.7, z * 0.5], [-z * 0.6, z * 0.46]], ['#9aa6c2', '#c2cbe0', '#7f8bab'][m % 3], '236,242,255', 1, 0.8))); } };
  const tree = (x, y, k, now, leaf = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-7, 0], [-3, -14, -8, -28], [-12, -38, -20, -46], [-8, -38, -2, -34], [2, -44, 12, -52], [6, -36, 5, -26], [2, -12, 9, 0]]); g.closePath(); fill('#5a4636'); ink(SAND, 1, 1.2); for (const q of [[[-2, -4], [-1, -16], [-4, -28]], [[3, -3], [2, -14], [3, -26]]]) { path(q); ink(SAND, 0.5, 0.8); } for (let n = 0; n < 60 * leaf; n++) { const t = RND[n + 200] * TAU, q = Math.sqrt(RND[n + 260]), px = Math.cos(t) * 34 * q - 3, py = -58 + Math.sin(t) * 20 * q, w = Math.sin(now * 1.1 + n) * 0.12; ell(px, py, 6.4, 2.6, (RND[n + 320] - 0.5) * 2 + w); fill(['#3f5f48', '#4d7056', '#345240'][n % 3]); ink(LEAF, 0.9, 0.7); } });
  const stele = (x, y, w, h, n = 0) => { const lean = (RND[n + 400] - 0.5) * 7; quad([[x - w * 0.52, y], [x - w * 0.48 + lean, y - h * 0.8], [x - w * 0.4 + lean, y - h * 0.95], [x - w * 0.1 + lean, y - h * 0.97], [x + w * 0.22 + lean, y - h], [x + w * 0.46 + lean, y - h * 0.93], [x + w * 0.5, y - h * 0.4], [x + w * 0.54, y]], '#2b2744', PALE, 1, 1.3); const c = y - h * 0.6; if (n % 3 === 0) { ring(x, c, w * 0.17, SAND, 1, 1.3); for (let q = 0; q < 6; q++) seg(x + Math.cos(q * 1.05) * w * 0.23, c + Math.sin(q * 1.05) * w * 0.23, x + Math.cos(q * 1.05) * w * 0.32, c + Math.sin(q * 1.05) * w * 0.32, SAND, 1, 1.1); } else if (n % 3 === 1) { g.beginPath(); g.moveTo(x - w * 0.27, c - 6); g.quadraticCurveTo(x - w * 0.24, c + 6, x, c + 6); g.quadraticCurveTo(x + w * 0.24, c + 6, x + w * 0.27, c - 6); ink(SAND, 1, 1.4); } else for (let q = 0; q < 3; q++) { path([[x - w * 0.28, c + q * 7], [x - w * 0.14, c - 4 + q * 7], [x, c + q * 7], [x + w * 0.14, c - 4 + q * 7], [x + w * 0.28, c + q * 7]]); ink(SAND, 1, 1.2); } };
  const mob = (y0, y1, f, n = 90) => { for (let m = 0; m < n; m++) { const c = Math.floor(m / 5), v = cl(RND[c + 500] * 0.6 + RND[m + 520] * 0.45); f(L + ((c * 211.7 + RND[c + 620] * 60) % (R - L)) + (RND[m + 660] - 0.5) * 66, lerp(y0, y1, v), m, v); } };
  const pour = (A, B, now, c, a = 1, n = 12, wide = 6, r = 2.4) => { if (a > 0.01) for (let m = 0; m < n; m++) { const t = (now * 0.22 + m / n) % 1, o = (RND[m + 800] - 0.5) * wide * 2; ell(lerp(A[0], B[0], t) + o * Math.sin(Math.PI * t), lerp(A[1], B[1], t) + o * 0.6 * Math.sin(Math.PI * t), r, r); fill(`rgba(${c},${a * Math.sin(Math.PI * t)})`); } };
  return { ...P, land, mob, pour, silver, stele, tree };
}

export const BEATS = [
  { at: '开口，说了下面这一切话', set: 'speak', dur: 7, p: { on: 1 } },
  { at: '从为奴的家领出来的', set: 'egypt', dur: 7.5, p: { on: 1 } },
  { at: '你不可有别的神', set: 'only', dur: 7, p: { on: 1 } },
  { at: '你不可为自己造雕刻的像', set: 'images', dur: 7, p: { on: 1 } },
  { at: '直到第三代、第四代', set: 'gens', dur: 8, p: { on: 1 } },
  { at: '你不可妄用耶和华', set: 'name', dur: 7, p: { on: 1 } },
  { at: '要记住安息日', set: 'rest', dur: 8, p: { on: 1 } },
  { at: '造了天、地、海', set: 'made', dur: 8, p: { on: 1 } },
  { at: '要尊敬你的父亲', set: 'parents', dur: 7, p: { on: 1 } },
  { at: '不可杀人', set: 'kill', dur: 7, p: { on: 1 } },
  { at: '不可通奸', set: 'tent', dur: 7, p: { on: 1 } },
  { at: '不可偷盗', set: 'steal', dur: 7, p: { on: 1 } },
  { at: '不可作假见证', set: 'witness', dur: 7, p: { on: 1 } },
  { at: '不可贪图你邻人的家', set: 'covet', dur: 7.5, p: { on: 1 } },
  { at: '全体百姓都见到了', set: 'tremble', dur: 7, p: { on: 1 } },
  { at: '你来同我们说话', set: 'plead', dur: 7, p: { on: 1 } },
  { at: '是要试验你们', set: 'fear', dur: 7, p: { on: 1 } },
  { at: '那片浓黑的云', set: 'near', dur: 7.5, p: { on: 1 } },
  { at: '我是从天上同你们说话的', set: 'heaven', dur: 7, p: { on: 1 } },
  { at: '银的神、金的神', set: 'mould', dur: 7, p: { on: 1 } },
  { at: '造一座土的坛', set: 'mound', dur: 8, p: { on: 1 } },
  { at: '不可用凿过的石头', set: 'stones', dur: 7, p: { on: 1 } },
  { at: '踩着台阶上我的坛', set: 'steps', dur: 7, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const S = lawProps(K), { altar, basket, bird, blade, blast, bounds, camp, cloud, curve, day, desert, donkey, drying, earth, elder, fade, far, fire, folk, glow, home, lamp, land, longTent, mob, moses, one, ox, pot, pour, prints, pylon, quad, rock, room, say, shape, sheep, silver, sinai, stack, stele, sun, tongue, trail, tree } = S;
  const fishy = (x, y, k, now, c = LAMP) => at(x, y, 0, () => { g.scale(k, k); const w = Math.sin(now * 5 + x) * 3; shape([[20, 0], [6, -9, -13, 0], [6, 9, 20, 0]]); g.closePath(); fill('#35507f'); ink(c, 1, 1.4); path([[-12, 0], [-22, -7 + w], [-19, w * 0.6], [-22, 7 + w], [-12, 0]]); ink(c, 1, 1.2); ell(12, -2, 1.2, 1.2); fill(`rgb(${GOLD})`); });
  /** 祭坛上往上升的烟 */
  const reek = (x, y, now, a = 1, h = 120) => { for (let n = 0; n < 14; n++) { const t = (now * 0.1 + n / 14) % 1, r = 5 + t * 14; ell(x + Math.sin(t * 6 + n) * 7 * t, y - t * h, r, r * 0.8); fill(`rgba(180,174,194,${0.26 * a * Math.sin(Math.PI * t)})`); } };
  /** 铜凿与木槌，躺在地上 */
  const chisel = (x, y, k, a = 0) => at(x, y, a, () => { g.scale(k, k); quad([[-24, -3], [8, -3], [24, -1], [24, 1.6], [8, 3], [-24, 3]], '#b98650', '255,226,170', 1, 1.1); });
  const mallet = (x, y, k, a = 0) => at(x, y, a, () => { g.scale(k, k); shape([[-27, -6], [-26, -10, -18, -10], [-4, -9, 2, -4], [14, -3, 26, -2.6], [28, 0, 26, 2.6], [14, 3, 2, 4], [-4, 9, -18, 10], [-26, 10, -27, 6], [-29, 0, -27, -6]]); g.closePath(); fill('#7a5636'); ink(WOOD, 1, 1.4); seg(-20, -4, 4, -1, WOOD, 0.5, 0.9); });

  return {
    speak({ s, now }) {
      // 山上的云火里，话一点一点落下来，落到谁身上，谁的光就暖起来
      const k = ramp(s, 0.2, 6); sky(0.8); far(166, 0.6); sinai(210, 168, 240, 128, now, { cloud: 1, fire: 0.85, smoke: 0.35, shake: 0.4 }); earth(168, '#2c2230', SAND, 0.6);
      mob(196, 264, (x, y, n) => { const a = ramp(k * 1.5 - RND[n] * 0.7, 0, 0.5); one(x, y, a > 0.5 ? '255,232,186' : LAMP, 4.2, 1, now); if (x > -40 && x < 440 && n % 2) for (let m = 0; m < 2; m++) { const t = (now * 0.2 + RND[n + 90] + m / 2) % 1; ell(lerp(210, x, t), lerp(66, y, t * t * 0.4 + t * 0.6), 2, 2); fill(`rgba(${CORE},${ramp(s, 0, 1.2) * Math.sin(Math.PI * t)})`); } }, 150); moses(210, 206, 1.7);
    },
    egypt({ s, now }) {
      // 埃及的塔门和晒着的砖留在左边；一长队人从门里走出来，跟着云柱往右去
      const k = ramp(s, 0, 7); sky(0.5); K.dawn(0.55); far(170, 0.8); earth(174, '#33293a', SAND, 0.6); glow(40, 150, 170, 0.4, RED); pylon(44, 186, 0.92); drying(-20, 206, 5, 3, 1, 1); stack(-150, 210, 6, 5); const x0 = lerp(120, 304, k); glow(x0 + 40, 110, 130, 0.5, CORE); for (let n = 0; n < 5; n++) cloud(x0 + 42 + Math.sin(n * 2 + now * 0.3) * 4, 176 - n * 30, 19 + n * 2, 21, now, 0.75, 1, 12, n * 40); const Q = curve([44, 186], [60, 236], [150, 236], [x0, 222]); for (let n = 0; n < 60; n++) { const t = (n + RND[n]) / 60; if (t > k * 1.6 + 0.2) continue; const [x, y] = Q(1 - t); one(x, y + (RND[n + 80] - 0.5) * 22 * (1.1 - t), LAMP, lerp(4.8, 2.6, t), 1, now); } moses(x0 + 8, 218, 1.5);
    },
    only({ s, now }) {
      // 一个人面前好几条路，通到一座座别的神像；那些路一条条暗下去，只剩通到山上那团光的一条
      const k = ramp(s, 1.4, 5.4); sky(0.9); far(160, 0.6); sinai(200, 160, 150, 104, now, { cloud: 0.75, fire: 0.5 + 0.4 * k }); earth(162, '#26223a', SAND, 0.6); [[36, 196, 34, 72], [104, 186, 28, 56], [296, 186, 28, 58], [366, 198, 34, 74], [-60, 206, 36, 70], [460, 206, 36, 72]].forEach(([x, y, w, h], n) => { const a = 1 - ramp(k, n * 0.1, n * 0.1 + 0.45); fade(lerp(0.3, 1, a), () => { beastGod({ ...K, shape }, x, y, h / 72, n, '#2b2744'); }); if (n < 4) { path([[200, 246], [lerp(200, x, 0.45), 236], [x, y + 8]]); ink(PALE, 0.75 * a, 5 * a); } }); const w = lerp(5, 15, k); shape([[200 - w * 2.4, 300], [200 - w * 1.2, 236, 200 - w * 0.9, 214], [196, 186, 198, 163], [202, 163], [206, 186, 200 + w, 214], [200 + w * 1.3, 236, 200 + w * 2.4, 300]]); g.closePath(); fill(`rgba(${GOLD},${lerp(0.22, 0.5, k)})`); ink(GOLD, lerp(0.3, 1, k), 1.3); prints((t) => [200, lerp(244, 178, t)], k, CORE, 1.2, 0.09); one(200, lerp(248, 214, k), LAMP, 9, 1, now);
    },
    images({ s, now }) {
      // 一块石头上刚凿出鸟、牛、鱼的样子，又停下来，工具放在地上；真的鸟在天上飞，羊在地上走，鱼在水里游
      const a = ramp(s, 0, 1.3), b = ramp(s, 3, 5.4); day(0.6); far(146, 0.7); earth(150, '#40343d', SAND, 0.6); shape([[270, 214], [310, 200, 360, 206], [500, 196, R, 208], [R, 330], [250, 330], [246, 240, 270, 214]]); g.closePath(); fill('#24508c'); ink(LAMP, 0.95, 1.3); for (let n = 0; n < 6; n++) { g.beginPath(); for (let x = 270 + n * 3; x < R; x += 9) g.lineTo(x, 218 + n * 9 + Math.sin(x * 0.07 + now * 1.2 + n * 2) * 2); ink(LAMP, 0.4, 0.8); } for (const [x, y, k] of [[340, 232, 0.9], [392, 250, 0.7], [300, 256, 0.6], [470, 236, 0.8]]) fishy(x + Math.sin(now * 0.5 + x) * 12, y, k, now); for (const [x, y, k] of [[90, 44, 1.3], [150, 26, 0.9], [300, 40, 1.2]]) bird(x + ((now * 9) % 30) - 15, y + Math.sin(now + x) * 4, k, now * 6 + x); for (const [x, y] of [[26, 236], [72, 246], [-40, 240]]) sheep(x + Math.sin(now * 0.3 + x) * 5, y, 0.95, now * 2, 1);
      path([[146, 238], [140, 160], [152, 112], [186, 98], [226, 102], [250, 118], [254, 170], [248, 238]]); g.closePath(); fill('#5b5672'); ink(PALE, 1, 1.8); for (let n = 0; n < 20; n++) { const x = 150 + RND[n + 30] * 90, y = 112 + RND[n + 60] * 116; seg(x, y, x + 6, y + 5, PALE, 0.35, 0.9); } const m = a * (1 - b * 0.86); fade(m, () => { for (const q of [0, 1]) { const c = q ? SAND : '30,26,44', w = q ? 1.6 : 4; at(196, 132, 0, () => { shape([[-24, 4], [-8, -8, 10, -5], [22, -10, 30, -2], [14, 6, 0, 8], [-14, 10, -24, 4]]); g.closePath(); ink(c, 1, w); path([[2, -5], [-10, -19], [-14, -2]]); ink(c, 1, w); }); at(198, 176, 0, () => { shape([[-28, -8], [-10, -14, 8, -12], [18, -22, 28, -12], [30, -4, 20, -2], [14, 6, -24, 4], [-32, 0, -28, -8]]); g.closePath(); ink(c, 1, w); for (const x of [-20, -12, 6, 13]) seg(x, 4, x, 17, c, 1, w); path([[19, -17], [17, -25], [24, -25]]); ink(c, 1, w); }); at(198, 218, 0, () => { shape([[24, 0], [4, -11, -16, 0], [4, 11, 24, 0]]); g.closePath(); ink(c, 1, w); path([[-16, 0], [-27, -8], [-27, 8], [-16, 0]]); ink(c, 1, w); }); } });
      const hit = Math.abs(Math.sin(s * 5)) * (1 - ramp(s, 2.4, 3)), d = ramp(s, 2.6, 4); chisel(lerp(262, 226, d) + hit * 3, lerp(132, 256, d), 1, lerp(-0.4, 0.1, d) + Math.PI * (1 - d)); mallet(lerp(300, 166, d) + hit * 12, lerp(118, 256, d), 1, lerp(0.5, 0.2, d));
    },
    gens({ s, now }) {
      // 左边：一家四代，暗红从最前一代染到第四代就停了。右边：金光一直铺到天边，数不完的人
      const a = ramp(s, 0.2, 2.6), b = ramp(s, 2, 7.4); sky(1); far(120, 0.6); earth(124, '#1f1d33', SAND, 0.5); [[36, 246, 8.4], [66, 212, 7], [92, 184, 5.8], [112, 161, 4.8], [128, 144, 3.8], [139, 132, 3]].forEach(([x, y, r], n) => { const h = n < 4 ? ramp(a * 4, n * 0.8, n * 0.8 + 1) : 0; if (n < 4) glow(x, y, r * 6, 0.55 * h, RED); const rr = r * 0.95; one(x, y, LAMP, rr, 1 - 0.75 * h, now); one(x, y, RED, rr, h, now); one(x + r * 2.2, y + 1, LAMP, rr * 0.9, 1 - 0.75 * h, now); one(x + r * 2.2, y + 1, RED, rr * 0.9, h, now); if (n) { const [px, py] = [[36, 246], [66, 212], [92, 184], [112, 161], [128, 144]][n - 1]; seg(px + 8, py - 10, x + 4, y + r + 3, h > 0.5 ? RED : LAMP, 0.6, 1.2); } });
      glow(320, 200, 260, 0.4 * b, GOLD); for (let n = 0; n < 420; n++) { const v = RND[n] ** 1.7, d = 1 - v, y = lerp(128, 262, v), x = 186 + (RND[(n + 700) % 1400] ** 0.9) * (R - 186) + v * -6, h = ramp(b * 1.35 - d * 0.9, 0, 0.35); if (x < 196 - v * 26) continue; light(x, y, lerp(1.1, 5, v), h > 0.5 ? '255,226,158' : '110,126,170', 0.5 + 0.5 * h); }
    },
    name({ s, now }) {
      // 一个人指着高处的光，说这只倒着的空罐子是满的；罐子上浮出一堆金色的粮食，接着变成灰落下来，罐子还是空的，他自己也暗了
      const a = ramp(s, 0, 1.3), k = ramp(s, 2.4, 5.6); sky(0.9); land(150); glow(70, 6, 150, 0.6, CORE); glow(70, 6, 50, 0.8, CORE);
      pour([74, 192], [70, 20], now, GOLD, a * (1 - k), 9, 4); at(206, 236, 1.5, () => pot(0, 34, 84)); ell(252, 240, 9, 14, 0.06); fill('#0c0a14'); ink(SAND, 1, 1.6); for (let n = 0; n < 90; n++) { const r = Math.floor(n / 12), i = (n % 12) - 5.5, x = 204 + i * (7.4 - r * 0.75) + (RND[n] - 0.5) * 4, y = 190 - r * 6.6, h = ramp(k * 1.5 - RND[n + 100] * 0.5, 0, 1), yy = lerp(y, 252 + RND[n + 200] * 8, h * h); at(x + (RND[n + 300] - 0.5) * 60 * h, yy, RND[n] * 3, () => { ell(0, 0, 4.4, 2.4); fill(`rgba(${h > 0.06 ? ASH : '246,206,112'},${a * (h > 0.06 ? 0.95 : 0.85)})`); }); } glow(204, 172, 74, 0.5 * a * (1 - k), GOLD);
      one(74, 214, LAMP, 11, lerp(1, 0.35, k), now); ring(74, 214, 18, ASH, k, 3); one(340, 214, LAMP, 11, 1, now); say(90, 208, -0.1, now, k > 0.3 ? ASH : GOLD, a, 46, 10, 0.4);
    },
    rest({ s, now }) {
      // 太阳在天上走六回，每回留下一个；牛拉犁、人搬东西。第七个太阳升起来，全都停下，围着帐篷坐着
      const d = cl(s / 7) * 7, w = 1 - ramp(d, 5.9, 6.5), n0 = Math.min(6, Math.floor(d)); day(0.62); far(142, 0.7); const P7 = (n) => [32 + n * 56, 92 - Math.sin(((n + 0.5) / 7) * Math.PI) * 52]; for (let n = 0; n <= n0; n++) { const [x, y] = P7(n), a = n < n0 ? 1 : ramp(d - n, 0, 0.5); if (n < 6) { ell(x, y, 7.5, 7.5); fill(`rgba(240,206,130,${0.85 * a})`); ink(GOLD, a, 1.2); } else sun(x - 6, y + 6, 17, now, a); } earth(146, '#4a3a3c', SAND, 0.6); for (let n = 0; n < 6; n++) { g.beginPath(); for (let x = -160; x <= 190; x += 14) g.lineTo(x, 196 + n * 9 + Math.sin(x * 0.03 + n) * 1.6); ink('30,22,28', 0.7, 2.2); } if (!(w > 0.02)) glow(300, 190, 150, 0.4, GOLD); longTent(312, 200, 1.35, lerp(0.35, 0.95, 1 - w));
      const X = lerp(26, 148, cl(d / 6)); ox(X, 232, 0.92, w > 0.02 ? s * 6 : 0); path([[X - 34, 208], [X - 70, 226], [X - 84, 238]]); ink(WOOD, 1, 3); seg(X - 70, 226, X - 88, 208, WOOD, 1, 2.6); quad([[X - 84, 232], [X - 74, 236], [X - 86, 244]], '#b98650', STRAW, 1, 1); one(lerp(X - 96, 246, 1 - w), lerp(206, 226, 1 - w), LAMP, 6.4, 1, now);
      donkey(lerp(230 + Math.sin(s * 1.3) * 26, 372, 1 - w), 252, 0.72, w > 0.02 ? s * 6 : 0, w > 0.4 ? 1 : 0); [[276, 222], [300, 230], [328, 230], [352, 222], [312, 214]].forEach(([x, y], n) => { const bx = 210 + ((s * 26 + n * 48) % 190), by = 212 + (n % 3) * 12; one(lerp(x, bx, w), lerp(y, by - Math.abs(Math.sin(s * 6 + n)) * 2, w), LAMP, 5, 1, now); if (w > 0.4) basket(bx, by - 5, 0.6, '#c08a4c'); }); if (w < 0.5) for (const x of [226, 246]) basket(x + 90, 264, 0.7, '#c08a4c');
    },
    made({ s, now }) {
      // 天、地、海和里面的一切，一样一样出来；都有了以后，一片安静的暖光铺开
      const f = (n) => ramp(s, n * 0.8 - 0.8, n * 0.8 + 0.2), q = ramp(s, 5.6, 7.6); g.fillStyle = '#060913'; g.fillRect(L - 300, -400, R - L + 600, 1100); fade(f(0), () => { sky(1); K.dawn(0.35); }); fade(f(3), () => { sun(300, 60, 14, now); moon(86, 48, 1, 0); }); glow(200, 172, 320, 0.7 * q, GOLD); fade(f(1), () => { g.fillStyle = '#24508c'; g.fillRect(L - 300, 176, R - L + 600, 400); for (let n = 0; n < 9; n++) { g.beginPath(); for (let x = L; x <= R; x += 10) g.lineTo(x, 176 + n * 10 + Math.sin(x * 0.06 + now * (1.3 - q) + n * 2) * 2 * (1 - 0.6 * q)); ink(LAMP, n ? 0.4 : 0.95, n ? 0.8 : 1.3); } });
      fade(f(2), () => { shape([[R, 330], [R, 150], [470, 130, 410, 142], [340, 128, 286, 158], [240, 176, 196, 180], [150, 196, 176, 222], [210, 250, 180, 330]]); g.closePath(); fill('#3a4a3c'); ink(LEAF, 1, 1.5); for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(250 + n * 20, 178 + n * 14); g.quadraticCurveTo(330 + n * 12, 160 + n * 18, 460 + n * 60, 172 + n * 18); ink(LEAF, 0.35, 0.9); } }); fade(f(3), () => { tree(338, 186, 1.05, now, 1); tree(410, 176, 0.8, now, 1); K.palm(262, 190, 44, 1); }); fade(f(4), () => { sheep(262, 238, 1, now, q); sheep(312, 246, 0.9, now + 2, q); ox(376, 238, 0.7, 0); for (const [x, y, k] of [[52, 222, 1.1], [112, 240, 0.9], [-60, 230, 1]]) fishy(x + Math.sin(now * 0.4 + x) * 8, y, k, now); for (const [x, y, k] of [[150, 96, 1.2], [206, 78, 0.9]]) bird(x + Math.sin(now * 0.3) * 10, y, k, now * 4 + x); });
    },
    parents({ s, now }) {
      // 年老的父母坐在帐前；儿女端着饼和水过来。右边的树一年年长大，日子长久
      const k = ramp(s, 0, 3.6), t = ramp(s, 1, 6.4); sky(0.4); K.dawn(0.7); land(152, '#40343d'); tree(344, 214, lerp(0.35, 1.35, t), now, lerp(0.4, 1, t)); longTent(96, 206, 1.8, 0.85); glow(104, 222, 90, 0.55 * k, GOLD); elder(74, 224, 1, 8.4); elder(116, 226, 1, 8); const x = lerp(290, 166, k); prints((q) => [lerp(310, x + 12, q), 250], 1, LAMP, 1.1, 0.08); one(x, 226, LAMP, 7.4, 1, now); S.bowl(x - 18, 236, 0.34, 0); for (let n = 0; n < 3; n++) { ell(x - 26 + n * 8, 233 - (n % 2) * 3, 6.6, 3); fill('#c99a5e'); ink('250,218,160', 1, 1); } pot(x + 18, 246, 20);
    },
    kill({ s, now }) {
      // 帐篷前一盏灯，一把刀对着它；刀慢慢放下来，搁在地上，灯又稳稳地亮
      const k = ramp(s, 1.6, 4.8); sky(0.9); land(150, '#26223a'); longTent(150, 214, 2.3, lerp(0.12, 0.7, k)); quad([[92, 218], [206, 218], [222, 232], [76, 232]], '#5a2f34', STRAW, 0.9, 1.2); seg(84, 225, 214, 225, STRAW, 0.5, 0.9); lamp(146, 208, lerp(1.7, 2.3, k), now * (1 + (1 - k) * 2), lerp(0.45, 1, k)); glow(158, 190, 190, 0.55 * k, GOLD);
      at(lerp(326, 316, k), lerp(118, 250, k), lerp(-0.55, 0.04, k), () => { shape([[-84, 0], [-62, -10, -34, -9], [-20, -8, -6, -7], [-6, 7], [-20, 8, -34, 9], [-62, 10, -84, 0]]); g.closePath(); fill('#a8743e'); ink('255,226,170', 1, 1.6); seg(-76, 0, -8, 0, '255,240,206', 0.8, 1.1); shape([[-9, -7], [2, -5, 12, -5], [26, -6, 36, -8], [40, 0, 36, 8], [26, 6, 12, 5], [2, 5, -9, 7]]); g.closePath(); fill('#5a4030'); ink(WOOD, 1, 1.5); for (let u = -5; u < 32; u += 4.4) seg(u, -6, u + 2.4, 6, STRAW, 0.9, 1.5); });
    },
    tent({ s, now }) {
      // 夜里一顶帐篷，两点光在里面；门帘放下来，外面的人从旁边走过去，走远了
      const k = ramp(s, 0.4, 3), q = ramp(s, 0.6, 6.4); sky(1); moon(340, 38, 1, 0); land(156, '#26223a'); glow(170, 200, 150, 0.45, GOLD); longTent(170, 226, 2.7, 0.9); one(156, 208, LAMP, 8, 1, now); one(182, 208, LAMP, 8, 1, now); const w = 200 * k; g.beginPath(); g.moveTo(70, 176); for (let n = 0; n <= 20; n++) g.lineTo(70 + (w * n) / 20, 178 + Math.sin(n) * 0.6); for (let n = 20; n >= 0; n--) g.lineTo(70 + (w * n) / 20 + Math.sin(now + n) * 0.6, 224 + (n % 2) * 2); g.closePath(); if (k > 0.03) { fill('rgba(112,70,52,0.86)'); ink(SAND, 1, 1.3); for (let n = 1; n < 20; n++) seg(70 + (w * n) / 20, 180, 70 + (w * n) / 20, 222, n % 5 ? '60,36,34' : STRAW, 0.7, n % 5 ? 1.2 : 1.8); glow(156, 206, 26, 0.75 * k, CORE); glow(182, 206, 26, 0.75 * k, CORE); } const P = (t) => [lerp(-30, 372, t), lerp(262, 196, t * t)]; prints(P, q, LAMP, 1.2, 0.045); const [x, y] = P(q); one(x, y - 10, LAMP, lerp(8, 5, q), 1, now); longTent(430, 190, 0.8, 0.8);
    },
    steal({ s, now }) {
      // 夜里，邻人家门口拴着羊、放着罐子和银子；一点光走到跟前，停了停，又原路走回去
      const a = ramp(s, 0, 2.2), b = ramp(s, 3, 6.2); sky(1); moon(96, 36, 1, 0); land(154, '#26223a'); home(300, 212, 1.35, { lit: lerp(0.25, 1, b), stair: 0 }); glow(300, 200, 120, 0.5 * b, GOLD); pot(220, 234, 34); pot(200, 240, 24); silver(238, 246, 16, 1.1, 10); sheep(352, 246, 1.05, 0, 0); sheep(392, 240, 0.95, 0, 0); seg(372, 214, 372, 246, WOOD, 1, 3); const P = (t) => [lerp(-10, 196, t), 226 + Math.sin(t * 5) * 3], x = P(a * (1 - b * 0.8)); prints((t) => { const [u, v] = P(t); return [u, v + 14]; }, a, LAMP, 1.2, 0.07); prints((t) => { const [u, v] = P(1 - t * 0.8); return [u, v + 26]; }, b, GOLD, 1.2, 0.07); one(x[0], x[1], LAMP, 9, lerp(0.6, 1, b), now);
    },
    witness({ s, now }) {
      // 断案的长老坐着听；左边那人说出来的话是一团乱线，缠到右边邻人身上，把他的光遮住
      const k = ramp(s, 0.4, 6); day(0.45); land(140); tree(200, 176, 1.25, now, 1); quad([[128, 192], [274, 192], [290, 206], [112, 206]], '#5a2f34', STRAW, 0.9, 1.2); seg(120, 199, 282, 199, STRAW, 0.5, 0.9); for (let n = 0; n < 5; n++) { elder(140 + n * 30, 180 + (n % 2) * 6, 1, 6); } one(56, 224, RED, 10, 1, now); one(330, 220, LAMP, 11, lerp(1, 0.5, k), now); for (let n = 0; n < 9; n++) { const y = 216 + (RND[n + 30] - 0.5) * 16, e = Math.min(1, k * 1.9); g.beginPath(); for (let q = 0; q <= 30; q++) { const t = (q / 30) * e; g.lineTo(lerp(70, 316, t), y + Math.sin(t * (9 + n) + n * 2 + now * 0.4) * (3 + 11 * t) + Math.sin(Math.PI * t) * 22); } ink(n % 3 ? '120,96,112' : RED, 0.85, 1.6); } const m = ramp(s, 2.6, 6.4); for (let n = 0; n < 13; n++) { const e = ramp(m * 13, n, n + 2); if (e <= 0) continue; g.beginPath(); for (let q = 0; q <= 30 * e; q++) { const t = (q / 30) * 7 + n; g.lineTo(330 + Math.cos(t) * (17 + 7 * Math.sin(t * 1.7 + n)), 220 + Math.sin(t * 1.12 + n) * (17 + 6 * Math.cos(t * 1.3 + n))); } ink(n % 3 ? '120,96,112' : RED, 0.9, 1.7); }
    },
    covet({ s, now }) {
      // 站在自己暗着的家门口，眼光一条条伸向邻人的家、牛、驴；后来收回来，自己家的灯亮了
      const a = ramp(s, 0.1, 1.6), b = ramp(s, 3.4, 5.6), z = a * (1 - b); sky(0.9); K.dawn(0.2); land(150); home(62, 210, 0.95, { lit: lerp(0.12, 1, b), stair: 0 }); glow(62, 196, 90, 0.5 * b, GOLD); home(318, 200, 1.35, { lit: 1, stair: 0 }); one(306, 192, LAMP, 5.6, 1, now); one(330, 192, LAMP, 5.6, 1, now); ox(236, 246, 0.8, 0); donkey(352, 252, 0.72, 0, 0, -1); pot(398, 240, 30); const X = lerp(118, 84, b), Y = 226; for (const [x, y] of [[318, 176], [312, 128], [236, 212], [352, 222], [398, 222]]) if (z > 0.02) { path([[X, Y], [lerp(X, x, z), lerp(Y, y, z)]]); ink(GOLD, 0.95, 1.6); light(lerp(X, x, z), lerp(Y, y, z), 3.4, GOLD, z); } one(X, Y, LAMP, 9.4, lerp(0.7, 1, b), now);
    },
    tremble({ s, now }) {
      // 雷声、闪电、角声、冒烟的山；界石前的人一齐往后退，退到远处
      const k = ramp(s, 0.6, 6); sky(0.7); far(150, 0.6); sinai(200, 152, 230, 104, now, { cloud: 0.75, fire: 1, smoke: 0.9, bolts: 0.9, shake: 1 }); earth(152, '#2c2230', SAND, 0.6); bounds(200, 154, 214, 24, 1); blast(200, 76, now, 0.8, 150, 1.57); mob(180, 200, (x, y, n, v) => { const q = ramp(k * 1.3 - RND[n + 40] * 0.3, 0, 1); one(x + Math.sin(now * 21 + n * 2) * 1.7, lerp(y, 236 + v * 32, q), LAMP, lerp(3.6, 5, q), 1, now); }, 150);
    },
    plead({ s, now }) {
      // 摩西站在山和百姓中间：百姓的话都去到他那里；山上的光也先到他那里，再由他传给百姓
      const a = ramp(s, 0.2, 1.4), b = ramp(s, 3, 5); sky(0.8); far(144, 0.6); sinai(334, 146, 170, 108, now, { cloud: 0.8, fire: 0.9, smoke: 0.4 }); earth(148, '#2c2230', SAND, 0.6); const M = [214, 186]; for (let n = 0; n < 60; n++) { const v = RND[n + 70], x = 20 + (RND[n] - 0.5) * 230 + v * 30 - 20, y = lerp(188, 264, v); one(x + Math.sin(now * 18 + n) * (1 - b), y, b > 0.5 && RND[n + 140] < b ? '255,232,186' : LAMP, 4.4 + v, 1, now); } for (let n = 0; n < 7; n++) { const A = [60 + n * 12, 196 + ((n * 37) % 60)]; pour(A, M, now + n * 0.3, LAMP, a * (1 - b * 0.8), 6, 4); pour(M, [40 + n * 14, 200 + ((n * 41) % 56)], now + n * 0.4, GOLD, b, 5, 6, 2.6); } pour([330, 74], M, now, CORE, b, 14, 8, 3); glow(M[0], M[1], 80, 0.6, GOLD); moses(...M, 2.3);
    },
    fear({ s, now }) {
      // 摩西说不要怕：乱抖的光一点点定下来，每个人里头亮起一小点金色
      const k = ramp(s, 0.6, 6); sky(0.8); glow(420, 20, 240, 0.5); land(136); camp(0.4, { dy: -24, k: 0.6, skip: (x, y) => y > 210 }); moses(200, 176, 2.6); glow(200, 176, lerp(50, 260, k), 0.4 * k, GOLD); for (let n = 0; n < 40; n++) { const r = Math.floor(n / 10), x = -40 + (n % 10) * 54 + (r % 2) * 26 + (RND[n + 90] - 0.5) * 22, y = 196 + r * 19 + (RND[n + 130] - 0.5) * 12; if (Math.abs(x - 204) < 30 && y < 216) continue; const d = Math.hypot(x - 200, (y - 176) * 2) / 300, q = ramp(k * 1.5 - d * 0.8, 0, 0.5), j = (1 - q) * 3.4; one(x + Math.sin(now * 23 + n * 2) * j, y + Math.cos(now * 19 + n) * j * 0.6, LAMP, 7, lerp(0.7, 1, q), now); if (q > 0) { ell(x, y, 3.6 * q, 3.6 * q); fill(`rgb(${'240,168,64'})`); } }
    },
    near({ s, now }) {
      // 百姓小小地留在左下角；摩西一个人往前，走进一大片浓黑的云，云的深处有一点光
      const k = ramp(s, 0.3, 7), Q = curve([96, 236], [150, 222], [190, 190], [262, 150]); sky(0.6); far(190, 0.5); earth(192, '#231d30', SAND, 0.5); const C = (x, y, w, h, sd, a = 1, lit = 0) => cloud(x, y, w, h, now, lit, a, 34, sd); g.save(); C(470, 90, 150, 90, 40); C(320, 84, 160, 104, 0); C(300, 150, 130, 62, 200); C(560, 150, 170, 60, 90); g.restore(); glow(318, 96, 150, 0.35, '10,8,20'); glow(322, 92, 62, 0.75, CORE); prints(Q, k, GOLD, 1.4, 0.05); const [x, y] = Q(k); glow(x, y, 44, 0.6, GOLD); moses(x, y - 4, 1.9); for (const [a, b, r] of [[232, 178, 26], [262, 190, 30], [300, 192, 34], [344, 186, 34]]) { fade(0.9, () => C(a, b, r * 1.5, r * 0.6, Math.round(a) % 300)); } for (let n = 0; n < 40; n++) one(-90 + RND[n] * 170, 236 + RND[n + 50] * 28, LAMP, 3, 0.9, now);
    },
    heaven({ s, now }) {
      // 夜里的营地上空，云往两边让开，光从天上落到每一顶帐篷
      const k = ramp(s, 0.3, 5.6); sky(1); glow(200, -30, lerp(90, 300, k), 0.9 * k, CORE); far(168, 0.6); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) cloud(200 + e * (lerp(24, 128, k) + n * 116), 22 + n * 8, 82, 34, now, 0.35 * k, 1, 26, n * 70 + (e > 0 ? 200 : 0)); earth(170, '#26223a', SAND, 0.6); camp(lerp(0.15, 0.95, k), { dy: 8, k: 0.76 }); for (let n = 0; n < 110; n++) { const t = (now * 0.13 + RND[n]) % 1, x1 = -200 + RND[n + 120] * 800, x = lerp(200 + (x1 - 200) * 0.22, x1, t), y = lerp(-20, 214, t); ell(x, y, 2.1, 2.1); fill(`rgba(${n % 3 ? CORE : GOLD},${k * Math.sin(Math.PI * t)})`); } moses(200, 246, 1.7);
    },
    mould({ s, now }) {
      // 地上一堆金环和碎银，一副泥模子，凹下去的是一头小牛的样子；火灭了，模子裂成两半，什么像也没造
      const k = ramp(s, 1.6, 5); sky(0.9); land(146); fire(62, 236, 1.5 * (1 - k * 0.55), now, 1 - k); shape([[36, 206], [40, 226, 62, 226], [84, 226, 88, 206], [62, 214, 36, 206]]); g.closePath(); fill('#5a3f38'); ink(SAND, 1, 1.4); ell(62, 206, 26, 6); fill(k > 0.7 ? '#6a5a3a' : '#f0b04a'); ink(SAND, 1, 1.2); silver(338, 246, 26, 1.6, 40); for (let n = 0; n < 9; n++) { const x = 296 + RND[n + 7] * 34, y = 240 - RND[n + 17] * 9; ell(x, y, 7, 5, RND[n] * 3); ink(GOLD, 1, 2.6); }
      for (const e of [-1, 1]) at(200 + e * k * 34, 238 + k * 4, e * k * 0.3, () => { g.save(); const E = (n) => Math.sin(n * 2.3) * 5 * k; path([[0, -130], [e * 78, -130], [e * 78, 20], [0, 20], [E(4), 0], [E(3), -24], [E(2), -50], [E(1), -76], [0, -130]]); g.clip(); shape([[-62, 0], [-70, -52, -58, -88], [-20, -100, 22, -96], [66, -96, 64, -50], [70, -18, 58, 0], [0, 8, -62, 0]]); g.closePath(); fill('#86604a'); ink(SAND, 1, 2); for (let n = 0; n < 24; n++) { const x = -56 + RND[n + 20] * 112, y = -88 + RND[n + 60] * 82; ell(x, y, 1.6, 1.1); fill('rgba(60,38,34,0.7)'); } shape([[-40, -52], [-20, -58, 6, -55], [10, -66, 18, -70], [28, -72, 33, -66], [42, -58, 44, -50], [40, -44, 32, -48], [28, -44, 24, -36], [22, -30, 20, -28], [21, -8], [16, -8], [14, -27], [-22, -28], [-25, -8], [-30, -8], [-31, -26, -37, -34], [-42, -42, -40, -52]]); g.closePath(); fill(k > 0.5 ? '#2a1a1e' : '#3a2220'); ink('40,24,24', 1, 2); shape([[-40, -50], [-52, -46, -48, -24]]); ink('42,26,30', 1, 3); shape([[20, -69], [12, -78, 20, -86]]); ink('42,26,30', 1, 3.6); shape([[26, -70], [32, -80, 40, -82]]); ink('42,26,30', 1, 3.6); g.restore(); if (k > 0.05) { path([[0, -96], [E(1), -76], [E(2), -50], [E(3), -24], [0, 2]]); ink(SAND, k, 1.6); } });
    },
    mound({ s, now }) {
      // 大家一筐一筐倒土，土坛高起来；羊和牛在旁边，坛上点起火，光从上面照下来
      const k = ramp(s, 0, 4.4), f = ramp(s, 4.6, 6.6); sky(0.8); K.dawn(0.25); land(150); glow(200, 60, 230, 0.6 * f, CORE); glow(200, 150, 160, 0.5 * f); reek(200, 146, now, f); const h = lerp(8, 62, k), W = lerp(44, 74, k); if (f > 0.02) for (let n = 0; n < 6; n++) tongue(172 + n * 11, 230 - h, (40 - Math.abs(n - 2.5) * 6) * f, 12, now * 3 + n * 2, f); shape([[200 - W, 232], [200 - W * 0.86, 232 - h * 0.7, 200 - W * 0.62, 232 - h], [200, 230 - h * 1.08, 200 + W * 0.62, 232 - h], [200 + W * 0.86, 232 - h * 0.7, 200 + W, 232], [200, 240, 200 - W, 232]]); g.closePath(); fill('#6e4c38'); ink(SAND, 1, 1.6); for (let n = 0; n < 34; n++) { const u = RND[n + 10] * 2 - 1, v = RND[n + 50]; ell(200 + u * W * lerp(0.86, 0.56, v), 230 - v * h * 0.9, 3, 1.7, u); fill(n % 2 ? 'rgba(48,32,30,0.7)' : `rgba(${MUD},0.7)`); } sheep(76, 240, 1.15, now, 0); sheep(38, 248, 1, now + 1, 0); ox(334, 244, 0.95, 0); [[1, 0], [-1, 0.5], [1, 0.33], [-1, 0.83]].forEach(([e, o], n) => { if (k > 0.98) { one(200 + e * (104 + n * 10), 250 + (n % 2) * 6, LAMP, 5.4, 1, now); return; } const t = (s * 0.42 + o) % 1, x = 200 + e * lerp(180, 66, t), y = lerp(256, 226, t); one(x, y, LAMP, 6, 1, now); basket(x - e * 12, y + 4, 0.75, '#6e4c38'); }); moses(262, 258, 1.4);
    },
    stones({ s, now }) {
      // 左边那几块凿得方方正正的石头搁在一旁，暗了；右边用没凿过的石头，一块块垒成坛
      const k = ramp(s, 0.2, 5.6), f = ramp(s, 5.4, 6.8); sky(0.6); K.dawn(0.4); land(150); glow(268, 150, 140, 0.55 * f); if (f > 0.02) for (let n = 0; n < 5; n++) tongue(246 + n * 11, 158, (32 - Math.abs(n - 2) * 5) * f, 11, now * 3 + n * 2, f); altar(268, 232, 1.32, k); fade(lerp(1, 0.55, k), () => { for (const [x, y, w, h] of [[34, 238, 54, 28], [92, 238, 50, 28], [58, 210, 54, 26]]) { quad([[x - w / 2, y], [x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2, y]], '#6a6684', PALE, 1, 1.6); quad([[x - w / 2, y - h], [x - w / 2 + 9, y - h - 8], [x + w / 2 + 9, y - h - 8], [x + w / 2, y - h]], '#7e7a98', PALE, 1, 1.3); quad([[x + w / 2, y - h], [x + w / 2 + 9, y - h - 8], [x + w / 2 + 9, y - 8], [x + w / 2, y]], '#4a4662', PALE, 1, 1.3); for (let n = 0; n < 9; n++) seg(x - w / 2 + 4 + n * w * 0.1, y - 4, x - w / 2 + 9 + n * w * 0.1, y - h + 4, '30,28,44', 0.7, 1.2); } }); const d = ramp(s, 0.3, 1.8); chisel(lerp(96, 128, d), lerp(180, 254, d), 1, lerp(1.2, 0.1, d)); mallet(lerp(104, 74, d), lerp(150, 256, d), 1, lerp(0.8, 0.15, d));
    },
    steps({ s, now }) {
      // 坛本来在高高的台阶上；台阶沉下去，坛落到平地，献祭的人站在平地上
      const k = ramp(s, 1.7, 5.4), H = lerp(15, 0, k); sky(0.7); K.dawn(0.3); land(156); const top = 236 - H * 5; glow(256, top - 70, 130, 0.6); for (let n = 0; n < 5; n++) tongue(236 + n * 10, top - 48, 32 - Math.abs(n - 2) * 5, 10, now * 3 + n * 2, 1); reek(256, top - 78, now, 0.9, 90); if (H > 0.3) for (let n = 0; n < 5; n++) { const y = 236 - n * H, x0 = 96 + n * 21; quad([[x0, y], [x0, y - H], [350, y - H], [350, y]], n % 2 ? '#4a4662' : '#565272', PALE, 1, 1.4); for (let q = 0; q < 7; q++) seg(x0 + 26 + q * 34 + (n % 2) * 14, y, x0 + 26 + q * 34 + (n % 2) * 14, y - H, PALE, 0.4, 0.9); } altar(256, top, 0.94, 1); const c = ramp(s, 0, 1.3) * (1 - ramp(s, 1.7, 2.8)); one(lerp(lerp(70, 146, c), 166, k), lerp(222, 182, c), LAMP, 9, 1, now); prints((t) => [lerp(-20, 150, t), 252], k, LAMP, 1.2, 0.09); for (let n = 0; n < 10; n++) folk(-60 + RND[n] * 110, 236 + RND[n + 20] * 26, 0.9, 4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
