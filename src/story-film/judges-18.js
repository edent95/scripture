// 《士师记》第 18 章，「讲成故事」的写法：没有地的但支派往北找地方，路过米迦的家，拿走他的像，带走他的祭司；米迦追上去，又一个人走回来；最北边那座安静的城没有了。
// 镜头：p 里的 cx、cy、z。拉亿被毁只画远处的火光和水边一只瓢。米迦和那个少年利未人跟第 17 章同一个长相。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { beards } from './samson-stage.js';
import { RN, chain } from './people.js';

const who = (base, top, shade, sash, more = {}) => ({ ...FOLK[base], top, cloth: top, shade, sash, wrap: undefined, beard: undefined, ...more });
/** 第 17、18 章里没有写进 FOLK 的人；两章的这一段要一样 */
const MORE = {
  levi19: { skin: '#a26a44', hair: '#33241e', top: '#e4dcc6', edge: '#e8cf9a', cloth: '#e4dcc6', shade: '#bfb498', sash: '#3f5f7f', gown: 1, beard: '#33241e', wrap: '#5f7f9f', band: '#e8cf9a' }, // 和 19 章那个利未人一样
  micah: who('man', '#b8743a', '#8f5628', '#e9dcc0', { hair: '#3a2a22', beard: '#3a2a22', wrap: '#ecd9b0', band: '#8f5628' }),
  mother: who('woman', '#866592', '#674b72', '#e8cf9a', { hair: '#d8d0c6', wrap: '#d9c6dc', band: '#866592' }),
  levi: who('jacob', '#4f9a9a', '#3a7676', '#e9dcc0'), leviE: who('jacob', '#4f9a9a', '#3a7676', '#b8433a', { top: '#f6efdc', wrap: '#f6efdc', band: '#b8433a', edge: '#f0c050' }),
  son: who('jacob', '#c9a052', '#a07c38', '#7a4a34', { skin: '#a26a44' }), sonE: who('jacob', '#c9a052', '#a07c38', '#b8433a', { skin: '#a26a44', top: '#f6efdc', wrap: '#f6efdc', band: '#b8433a', edge: '#f0c050' }),
  son2: who('jacob', '#8a9a5a', '#6a7842', '#e9dcc0', { skin: '#a26a44' }), son3: who('jacob', '#a8604a', '#854836', '#e9dcc0', { skin: '#9a623f' }),
  smith: who('servant', '#5d5348', '#463e36', '#c9a26a', { gown: 0, beard: '#241a18', turban: '#a8543a' }),
  d1: who('man', '#7a3f4a', '#5c2e37', '#d9b060', { gown: 0, beard: '#1d1518', wrap: '#d8c49c', band: '#5c2e37' }), d2: who('man', '#4f5f74', '#3b485a', '#c9a26a', { gown: 0, beard: '#2a1c1a' }), d3: who('man', '#7d6238', '#5f4a28', '#8c3a34', { gown: 0, beard: '#3a2a22', wrap: '#b9a888', band: '#5f4a28' }), d4: who('man', '#5d6b48', '#465236', '#d9b060', { gown: 0, beard: '#1d1518' }), d5: who('man', '#8a5440', '#6b3f2f', '#3f5a6a', { gown: 0, beard: '#4a3024', turban: '#c9a26a' }),
};
const five = ['d1', 'd2', 'd3', 'd4', 'd5'];
const TONE = {
  day: { sky: 'day', sun: [330, 30, 14], hills: ['#a3b192', '#8ea077'], w: '#dcc196', d: '#bd9f72', r: '#a38458', door: '#4a352c', g: '#c4b07c', path: '#dccb9c', tree: ['#6f8f56', '#567444'] },
  dawn: { sky: 'dawn', sun: [340, 120, 18], hills: ['#a8869a', '#8a7a86'], w: '#d9b094', d: '#b88f78', r: '#977060', door: '#46302e', g: '#b09a78', path: '#cdb694', tree: ['#6a8060', '#54684e'] },
  dusk: { sky: 'dusk', sun: [90, 150, 20], hills: ['#8a5470', '#6a4260'], w: '#c08c74', d: '#9a6a5c', r: '#7a5048', door: '#38242e', g: '#7f5c52', path: '#a37a66', tree: ['#4f5a4a', '#3e483c'] },
  night: { sky: 'night', sun: [330, 24, 13], hills: ['#2b3260', '#232850'], w: '#615a80', d: '#4a4568', r: '#383456', door: '#1b1730', g: '#343555', path: '#4a4a6e', tree: ['#2c4450', '#223641'] },
  storm: { sky: 'storm', sun: null, hills: ['#33404e', '#2a3542'], w: '#6f6c74', d: '#56545e', r: '#43414c', door: '#24222c', g: '#3e444a', path: '#555b60', tree: ['#33483f', '#283a33'] },
};
const ov = (x) => ((x % 1) + 1) % 1;
/** 两章共用的道具：像、圣衣、家神像、银子、米迦的家、供神的屋子 */
function things(K) {
  const S = bibleStage(K, beards(K, MORE)), { g } = K, { person, limb, poly, box, oval, glow, fade, put, lens, wash, sky, flat, oil } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  /** 浇出来的银像：人形的轮廓，没有脸。底在 (x, y)，高约 62 */
  const cast1 = (x, y, k = 1, shine = 1) => { glow(x, y - 30 * k, 62 * k, 0.5 * shine, '214,228,246'); put(x, y, k, () => { box(-15, -7, 30, 7, '#8d9aac', 1); poly([[-9, -7], [-11, -34], [-7, -42], [7, -42], [11, -34], [9, -7]], '#dfe6ee'); poly([[2, -7], [3, -42], [7, -42], [11, -34], [9, -7]], '#aab7c7'); limb([[-10, -34], [-3, -24], [8, -27]], '#f7fafc', 4.4); limb([[10, -34], [4, -29], [-6, -28]], '#c3cedb', 4); oval(0, -48, 6.4, 7.4, '#e9eef4'); poly([[-7, -51], [-5, -64], [5, -64], [7, -51]], '#cbd5e0'); limb([[-7, -52], [7, -52]], '#f7fafc', 2.2); limb([[-9, -14], [9, -14]], '#8d9aac', 1.6); }); };
  /** 刻出来的像：四方的柱身、翅膀一样的披肩、一道道刻痕，外面包银。高约 74 */
  const carved = (x, y, k = 1, shine = 1, part = 1) => { glow(x, y - 36 * k, 66 * k, 0.45 * shine, '236,226,196'); put(x, y, k, () => { box(-18, -8, 36, 8, '#7f7a72', 1); poly([[-12, -8], [-14, -44], [14, -44], [12, -8]], '#d8d3c4'); poly([[3, -8], [4, -44], [14, -44], [12, -8]], '#a9a393'); poly([[-19, -30], [-14, -50], [14, -50], [19, -30], [0, -39]], '#ece7d8'); oval(0, -56, 7.4, 8, '#e6e0cf'); poly([[-9, -58], [-12, -72], [-4, -65], [0, -76], [4, -65], [12, -72], [9, -58]], '#c9b684'); for (let n = 0; n < 5 * part; n++) limb([[-11, -13 - n * 5.6], [-2, -11 - n * 5.6], [11, -13 - n * 5.6]], '#8c8676', 1.3); }); };
  /** 家神像：三个小陶像 */
  const tera = (x, y, k = 1) => put(x, y, k, () => { for (const [u, h, c] of [[-15, 21, '#b9693f'], [0, 26, '#c9824e'], [15, 19, '#a85c38']]) { poly([[u - 6, 0], [u - 4.4, -h * 0.66], [u + 4.4, -h * 0.66], [u + 6, 0]], c); oval(u, -h * 0.8, 4.2, 4.6, c); limb([[u - 5, -h * 0.38], [u + 5, -h * 0.38]], '#f0c88e', 1.6); } });
  const bands = (x0, y, w) => ['#b8433a', '#3f62a4', '#7a4a86', '#d9a83e'].forEach((c, n) => box(x0, y + n * 4.6, w, 3, c));
  /** 以弗得挂在木架上，脚在 (x, y) */
  const stand = (x, y, k = 1) => put(x, y, k, () => { limb([[0, 0], [0, -86]], '#6d472f', 4); limb([[-14, 0], [14, 0]], '#6d472f', 4); limb([[-22, -82], [22, -82]], '#6d472f', 4); poly([[-21, -84], [-8, -84], [0, -76], [8, -84], [21, -84], [17, -24], [-17, -24]], '#f6efdc'); poly([[4, -80], [8, -84], [21, -84], [17, -24], [6, -24]], '#dcd2b6'); bands(-18, -60, 36); limb([[-17, -25], [17, -25]], '#f0c050', 2.4); for (const u of [-14, 14]) oval(u, -82, 3.4, 3.4, '#f0c050'); });
  /** 叠好的以弗得，抱在怀里 */
  const folded = (x, y, k = 1) => put(x, y, k, () => { box(-15, -9, 30, 17, '#f6efdc', 3); bands(-15, -7, 30); limb([[-14, 8], [14, 8]], '#f0c050', 1.8); });
  /** 一堆碎银子：那时候没有银币，银子是一块一块称的 */
  const silver = (x, y, w, h, n = 30, o = 0) => { for (let i = 0; i < n; i++) { const u = RN[(i + o) % 600] * 2 - 1, v = RN[(i * 3 + o + 40) % 600], px = x + u * w * (1 - v * 0.75), py = y - v * h, q = 3.4 + RN[(i + o + 90) % 600] * 2.4; poly([[px - q, py], [px - q * 0.5, py - q * 0.8], [px + q * 0.7, py - q * 0.7], [px + q, py + 0.6], [px, py + q * 0.6]], i % 3 ? '#d3dce6' : '#f3f7fa'); limb([[px - q * 0.4, py + q * 0.4], [px + q * 0.8, py + 0.6]], '#8b98aa', 0.9); } };
  /** 装银子的坛子 */
  const pot = (x, y, k = 1, full = 1) => { if (full) glow(x, y - 32 * k, 40 * k, 0.5, '220,232,248'); S.jar(x, y, k, '#b0653a'); if (full) put(x, y, k, () => { for (const [u, v] of [[-4, -31], [3, -32], [0, -34], [5, -30.4]]) poly([[u - 3, v], [u - 1, v - 2.6], [u + 3, v - 1.6], [u + 2, v + 1.6]], u ? '#dfe6ee' : '#f7fafc'); }); };
  /** 走着的人：p[key] 还没到这一刻的位置就在走 */
  const go = (w, p, B, key, y, now, o = {}) => { const d = B.p[key] - p[key], mv = Math.abs(d) > 2; person(w, p[key], y, { breath: br(now, y), ...o, face: mv ? Math.sign(d) : o.face ?? 1, step: mv ? now * 6 : null }); return mv; };
  /** 但支派的人：腰上挂刀 */
  const dan = (w, x, y, o = {}) => { person(w, x, y, o); const f = o.face ?? 1, k = o.k ?? 1; limb([[x - 5 * f * k, y - 46 * k], [x - 20 * f * k, y - 25 * k]], '#4a3226', 4.4 * k); limb([[x - 3 * f * k, y - 49 * k], [x + 1 * f * k, y - 54 * k]], '#e0b060', 3 * k); };
  const blade = (x, y, k, rot, f = 1) => put(x, y, k, () => { poly([[0, -1.8], [30, -2.4], [38, 0], [30, 2.4], [0, 1.8]], '#cfd8de'); limb([[0, -5], [0, 5]], '#e0b060', 2.6); limb([[0, 0], [-8, 0]], '#4a3226', 3.6); }, rot, f);
  /** 米迦的家：左边住人的房子，中间供神的小屋（门在 x 286–332），右边院子的大门（柱子 x 440、512） */
  const estate = (tone, v, now, { lit = 0, god = 1, shut = 0 } = {}) => {
    const c = TONE[tone]; sky(c.sky, v, now, { sun: c.sun, hills: c.hills, y: 196 });
    lens(v, 0.72, () => { S.ridge(222, 12, c.tree[1], 0.02, 2); S.tree(196, 214, 0.9, ...c.tree); S.tree(610, 218, 1.05, ...c.tree); S.tree(-150, 216, 1.1, ...c.tree); });
    lens(v, 1, () => {
      flat(224, c.g); poly([[284, 230], [334, 230], [430, 246], [900, 252], [900, 286], [380, 276], [262, 246]], c.path);
      for (const [x0, x1] of [[-900, -84], [380, 436], [524, 1700]]) { box(x0, 200, x1 - x0, 32, c.d, 3); for (let x = Math.max(x0, -300); x < Math.min(x1, 900) - 14; x += 22) box(x + 4, 206 + (Math.round(x) % 2) * 10, 14, 7, 'rgba(60,40,30,.16)', 2); }
      box(-62, 96, 176, 136, c.w); box(78, 96, 36, 136, c.d); box(-68, 88, 188, 11, c.r, 1); box(4, 134, 42, 98, lit ? '#ffcf82' : c.door, 3); box(-40, 122, 24, 26, lit ? '#ffcf82' : c.door, 2); box(-30, 56, 70, 34, c.w); box(-34, 50, 78, 8, c.r, 1); if (lit) { glow(25, 190, 90, 0.45); glow(-28, 135, 40, 0.4); }
      box(248, 112, 122, 120, c.w); box(342, 112, 28, 120, c.d); box(242, 104, 134, 11, c.r, 1); box(286, 134, 46, 98, god ? '#39344c' : c.door, 3); if (god && !shut) { put(309, 226, 0.95, () => { box(-20, -20, 40, 20, '#6b6474'); cast1(-8, -20, 0.62, 0.6); carved(10, -20, 0.6, 0.6); }); glow(309, 186, 76, 0.5 * god, '214,228,246'); } if (shut) box(286, 134, 46, 98, '#5a3f34', 3);
      for (let n = 0; n < 9; n++) box([-52, 60, -10, 254, 262, 344, 88, -50, 348][n], [170, 112, 108, 126, 200, 160, 190, 208, 206][n], 15, 5, 'rgba(70,46,34,.18)', 2);
      S.jar(134, 234, 0.8, '#a8633c'); S.jar(156, 236, 0.62, '#b9774a');
      for (const x of [440, 512]) { box(x, 156, 18, 78, c.w); box(x + 12, 156, 6, 78, c.d); box(x - 4, 150, 26, 8, c.r, 1); }
    });
  };
  /** 供神的屋子里面：门在左（x 20–72），银像在右边石台上（x 296），以弗得挂在 x 384，家神像在墙上的板子上 */
  const chapel = (v, now, { idol = 1, eph = 0, ter = 1, lamp = 1, out = '#a9d0dc', dim = 0 } = {}) => {
    wash(['#5a4038', '#8a644c', '#a57c5c']);
    lens(v, 1, () => {
      for (let n = 0; n < 36; n++) box(-700 + RN[n] * 1800, -40 + RN[n + 40] * 240, 24, 4, 'rgba(70,40,30,.2)', 2); for (let n = -5; n < 9; n++) box(n * 140 - 40, -400, 18, 452, '#5b3d30'); box(-1600, 44, 3600, 14, '#4f342a');
      box(-1600, 230, 3600, 700, '#6f5040'); limb([[-1600, 230], [1900, 230]], '#543a2f', 3);
      g.beginPath(); g.moveTo(232, 206); g.lineTo(232, 128); g.quadraticCurveTo(296, 62, 360, 128); g.lineTo(360, 206); g.closePath(); g.fillStyle = '#4b352f'; g.fill(); g.strokeStyle = '#7a5742'; g.lineWidth = 5; g.stroke();
      box(16, 118, 60, 114, '#4a3026', 3); box(22, 124, 48, 108, out, 2); if (!dim) poly([[22, 232], [70, 232], [150, 262], [40, 262]], 'rgba(255,240,200,.14)');
      box(118, 150, 78, 6, '#5b3d30', 1); if (ter > 0.02) fade(ter, () => tera(157, 150, 1.05));
      box(240, 198, 112, 36, '#8f8478', 3); box(234, 192, 124, 9, '#a89c8e', 2); for (const u of [252, 290, 326]) box(u, 208, 20, 8, 'rgba(60,46,40,.2)', 2);
      if (idol > 0.02) fade(idol, () => { cast1(272, 192, 1, 0.9); carved(320, 192, 0.98, 0.8); });
      if (eph > 0.02) fade(eph, () => stand(392, 236, 0.98));
      limb([[214, 234], [214, 170]], '#6d472f', 3.4); limb([[204, 236], [214, 226], [224, 236]], '#6d472f', 3); box(203, 167, 22, 4, '#8a5a38', 1); oil(214, 167, 0.95, now, lamp);
    });
    if (dim) { g.fillStyle = `rgba(10,10,34,${dim})`; g.fillRect(-1600, -900, 3600, 2200); }
  };
  /** 住人的屋子里面：门在左（x 14–70），窗在中间 */
  const room = (v, night) => {
    wash(night ? ['#191a36', '#262546', '#33304f'] : ['#8d6a4c', '#b58a64', '#cda47a']);
    lens(v, 1, () => {
      const b = night ? '#1a1932' : '#7a5338', d = night ? '#15142b' : '#694832';
      for (let n = 0; n < 34; n++) box(-700 + RN[n] * 1800, -40 + RN[n + 40] * 240, 24, 4, night ? 'rgba(10,10,30,.3)' : 'rgba(90,60,38,.17)', 2); for (let n = -5; n < 9; n++) box(n * 150 - 30, -400, 18, 452, b); box(-1600, 44, 3600, 14, d); box(-1600, 230, 3600, 700, night ? '#1f1e3a' : '#86603f'); limb([[-1600, 230], [1900, 230]], d, 3);
      box(8, 116, 62, 116, d, 3); box(14, 122, 50, 110, night ? '#10122c' : '#a9d0dc', 2); if (!night) poly([[14, 232], [64, 232], [150, 266], [30, 266]], 'rgba(255,240,200,.25)');
      box(176, 82, 50, 48, d, 4); box(181, 87, 40, 38, night ? '#1f2b5e' : '#a9d0dc', 2); if (night) { oval(206, 102, 7, 7, '#f1ecd8'); glow(206, 102, 40, 0.5, '200,215,255'); poly([[181, 125], [221, 125], [330, 244], [240, 244]], 'rgba(190,206,255,.09)'); }
      box(330, 142, 76, 6, d, 2); S.jar(348, 142, 0.6, night ? '#4a3a52' : '#c98a4a'); S.jar(378, 142, 0.72, night ? '#54405a' : '#b0653a');
    });
  };
  return { ...S, br, cast1, carved, tera, stand, folded, silver, pot, go, dan, blade, estate, chapel, room };
}
const CH = { cx: 180, cy: 156, z: 1.3, turn: 0 };
const GATE = { cx: 460, cy: 160, z: 1, lx: 446, in: 0, out: 0, hush: 0, take: 0, look: 0, point: 0 };
const CHASE = { cx: 220, cy: 150, z: 1, turn: 1, leave: 0 };
const RALLY = { cx: 200, cy: 150, z: 0.9, up: 0 };
const START = {
  come: { cx: 440, cy: 150, z: 0.85, fx: 640 }, noland: { ...RALLY }, trek: { cx: 200, cy: 150, z: 0.85 },
  hear: { cx: 300, cy: 150, z: 0.95 }, ask: CH, leave: { cx: 400, cy: 150, z: 0.95, fx: 380 },
  laish: { cx: 200, cy: 140, z: 0.75, fx: 520 }, water: { cx: 200, cy: 150, z: 1, kid: 0 }, over: { cx: 200, cy: 150, z: 0.8 },
  rally: RALLY, good: { cx: 200, cy: 150, z: 0.9 },
  march: { cx: 200, cy: 140, z: 0.85 }, camp: { cx: 200, cy: 140, z: 0.8 }, gate: { ...GATE, lx: 560 }, gateB: GATE, memo: { cx: 470, cy: 164, z: 1.6 }, gateC: { ...GATE, in: 1, out: 1 },
  off: { cx: 200, cy: 150, z: 0.85 }, empty: { cx: 200, cy: 150, z: 1.05 }, run: { cx: 200, cy: 150, z: 1 }, chase: { ...CHASE, turn: 0 }, home: { cx: 300, cy: 150, z: 0.9 },
  laish2: { cx: 200, cy: 140, z: 0.75 }, burn: { cx: 200, cy: 140, z: 0.85 }, alone: { cx: 200, cy: 140, z: 0.85 }, ladle: { cx: 200, cy: 150, z: 1 }, built: { cx: 200, cy: 140, z: 0.8 },
  setup: { cx: 200, cy: 150, z: 0.95, sons: 0 }, shiloh: { cx: 200, cy: 140, z: 0.8 }, north: { cx: 200, cy: 150, z: 1 }, bare: { cx: 220, cy: 150, z: 1 }, next: { cx: 200, cy: 150, z: 0.95 },
};
export const BEATS = chain(START, [
  ['有五个人走到了米迦家的门口', 'come', 7, { cx: 450, cy: 160, z: 1.2, fx: 486 }],
  ['他们腰上带着刀，脚上全是土', 'come', 6, { cx: 496, cy: 184, z: 2.1 }],
  ['各个支派都分到了土地', 'noland', 8, { cx: 200, cy: 152, z: 1.05 }],
  ['于是族人挑出五个勇士', 'noland', 6, { cx: 252, cy: 168, z: 1.7 }],
  ['五个人一路往北走，走进了以法莲山地', 'trek', 7, { cx: 200, cy: 152, z: 1.15 }],
  ['这口音不是山里人的', 'hear', 7, { cx: 316, cy: 166, z: 1.4 }],
  ['他们拐过去，推开门', 'ask', 7, { cx: 170, cy: 162, z: 1.35 }],
  ['少年身上穿着祭司的圣衣', 'ask', 7, { cx: 214, cy: 162, z: 2 }],
  ['五个人看看那件衣服', 'ask', 6, { cx: 290, cy: 158, z: 2.2 }],
  ['「请你向上帝求问', 'ask', 6, { cx: 146, cy: 162, z: 2 }],
  ['少年对着灯站了一会儿', 'ask', 7, { cx: 216, cy: 158, z: 2.7, turn: 1 }],
  ['「平平安安地去吧！', 'ask', 7, { cx: 176, cy: 158, z: 1.6, turn: 0 }],
  ['有一个人在那间小屋前面停了一停', 'leave', 7, { cx: 440, cy: 162, z: 1.35, fx: 500 }],
  ['那里有一座城，叫拉亿', 'laish', 8, { cx: 200, cy: 140, z: 0.9 }],
  ['城门开着。没有人上前', 'laish', 6, { cx: 190, cy: 166, z: 1.5, fx: 262 }],
  ['女人在水边洗衣服', 'water', 8, { cx: 200, cy: 166, z: 1.35, kid: 1 }],
  ['城里的人安稳地住着', 'laish', 6, { cx: 110, cy: 160, z: 1.7, fx: 600 }],
  ['五个人喝完水，绕着城走了一圈', 'over', 7, { cx: 200, cy: 146, z: 1.05 }],
  ['他们把这些都记在了心里', 'over', 5, { cx: 282, cy: 176, z: 2 }],
  ['族人都围了上来', 'rally', 6, { cx: 220, cy: 160, z: 1.15 }],
  ['「起来，我们上去攻打他们！', 'rally', 6, { cx: 282, cy: 164, z: 1.9 }],
  ['他们说那里地方宽阔', 'good', 7, { cx: 200, cy: 150, z: 1.15 }],
  ['有人还坐在地上', 'rally', 6, { cx: 128, cy: 180, z: 1.8 }],
  ['「上帝已经把它交在你们手里了。」', 'rally', 5, { cx: 290, cy: 154, z: 2.5 }],
  ['坐着的人拍拍衣服', 'rally', 6, { cx: 190, cy: 154, z: 1, up: 1 }],
  ['六百个男人带着兵器出发了', 'march', 8, { cx: 200, cy: 150, z: 1.05 }],
  ['他们在犹大的基列耶琳扎营', 'camp', 7, { cx: 200, cy: 150, z: 1.05 }],
  ['又是那座房子，那间小屋', 'gate', 6, { cx: 330, cy: 146, z: 0.72, lx: 560 }],
  ['那五个人停下来，指着前面', 'gate', 7, { cx: 500, cy: 164, z: 1.5, point: 1 }],
  ['六百双眼睛都看着那间小屋', 'gate', 6, { cx: 316, cy: 164, z: 1.9, point: 0 }],
  ['他们先去向那个少年问安', 'gateB', 6, { cx: 456, cy: 166, z: 1.8 }],
  ['少年出来，站到了大门口', 'gateB', 6, { cx: 500, cy: 146, z: 0.82 }],
  ['那五个人从他身边走过去', 'gateB', 6, { cx: 390, cy: 162, z: 1.2, in: 1 }],
  ['一样一样抱了出来', 'gateB', 7, { cx: 366, cy: 168, z: 1.45, out: 1 }],
  ['「你们在做什么？」', 'gateB', 5, { cx: 424, cy: 162, z: 2.4, look: 1 }],
  ['「别出声！用手捂住嘴', 'gateB', 6, { cx: 430, cy: 162, z: 2, look: 1, hush: 1 }],
  ['这句话，米迦也对他说过', 'memo', 6, { cx: 470, cy: 166, z: 2 }],
  ['还是做以色列一个支派', 'gateC', 7, { cx: 470, cy: 142, z: 0.76, look: 0, hush: 1 }],
  ['少年回头看了看米迦的房子', 'gateC', 6, { cx: 250, cy: 152, z: 0.95, look: 1 }],
  ['他捂着嘴的手放下来了', 'gateC', 5, { cx: 432, cy: 156, z: 2.8, hush: 0 }],
  ['他自己伸出手，接过圣衣', 'gateC', 7, { cx: 470, cy: 164, z: 1.35, look: 0, take: 1, lx: 486 }],
  ['孩子、牲畜和贵重的东西放在前头', 'off', 8, { cx: 200, cy: 152, z: 1.05 }],
  ['石台上是空的', 'empty', 7, { cx: 250, cy: 164, z: 1.5 }],
  ['邻居们都被叫了出来', 'run', 7, { cx: 200, cy: 158, z: 1.2 }],
  ['追了很远，才追上', 'chase', 6, { cx: 230, cy: 146, z: 0.85 }],
  ['走在后头的几个人转过脸来', 'chase', 6, { cx: 150, cy: 164, z: 1.6, turn: 1 }],
  ['米迦喘着气', 'chase', 7, { cx: 282, cy: 166, z: 2 }],
  ['「你们怎么还对我说', 'chase', 6, { cx: 272, cy: 160, z: 2.8 }],
  ['他在人群里找那个少年', 'chase', 6, { cx: 88, cy: 160, z: 2.3 }],
  ['「你不要在我们这里出声', 'chase', 7, { cx: 184, cy: 166, z: 1.7 }],
  ['米迦看看对面的刀', 'chase', 6, { cx: 220, cy: 176, z: 1.15 }],
  ['他转过身，往回走', 'chase', 6, { cx: 336, cy: 162, z: 1.35, leave: 1 }],
  ['天黑的时候他到了家', 'home', 7, { cx: 320, cy: 170, z: 1.7 }],
  ['六百个人一直走到最北边的谷地', 'laish2', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['又用火烧了那城', 'burn', 7, { cx: 200, cy: 146, z: 1.05 }],
  ['「没有人救他们。」', 'alone', 7, { cx: 200, cy: 146, z: 1.05 }],
  ['水边留着一只瓢', 'ladle', 6, { cx: 200, cy: 160, z: 1.35 }],
  ['这一族在那里重新盖起了城', 'built', 7, { cx: 190, cy: 150, z: 1.1 }],
  ['那城起初叫拉亿', 'built', 6, { cx: 330, cy: 196, z: 2.1 }],
  ['他们把米迦的那个雕像立了起来', 'setup', 7, { cx: 206, cy: 158, z: 1.25 }],
  ['革舜的儿子、玛拿西的孙子约拿单', 'setup', 7, { cx: 152, cy: 164, z: 2 }],
  ['他做了，他的儿子们接着做', 'setup', 7, { cx: 170, cy: 164, z: 1.5, sons: 1 }],
  ['那些年里，上帝的殿在示罗', 'shiloh', 7, { cx: 200, cy: 146, z: 1.1 }],
  ['在最北边的但城，立着的', 'north', 7, { cx: 200, cy: 136, z: 1.6 }],
  ['灯油也没有人再添', 'bare', 7, { cx: 260, cy: 160, z: 1.4 }],
]);

const sets = (K) => {
  const S = things(K), { g } = K, { person, limb, poly, box, oval, glow, fade, put, lens, wash, sky, flat, br, dan, blade, estate, chapel, soldier, cam } = S;
  const SC = [['#7a3f4a', '#3a2620'], ['#4f5f74', '#3a2620'], ['#7d6238', '#3a2620'], ['#5d6b48', '#3a2620']];
  /** 六百人：小人影一排一排，从 x0 到 x1；y 每排的脚 */
  const ranks = (x0, x1, ys, k, now, walk = 0) => ys.forEach((y, r) => { const gap = 17 * (k + r * 0.12); for (let x = x0 + (r % 2) * gap * 0.5, n = 0; x < x1; x += gap, n++) { const c = SC[(n * 3 + r * 5) % 4]; soldier(x + (RN[n + r * 40] - 0.5) * 5, y + (walk ? Math.abs(Math.sin(now * 5 + n * 1.7 + r)) * -1.6 : 0), k * 1.55 + r * 0.16, c[0], c[1]); } });
  /** 拉亿：矮墙、开着的门、里面的平顶房子；mood day 白天 / dusk / burn 起火 / dark 烧过 */
  const city = (x, y, k, mood, now) => {
    const M = { day: ['#efdcb6', '#cfb588', '#b3925e', '#6a4a36'], dusk: ['#c08e78', '#9c6c5e', '#7c5048', '#ffcf82'], burn: ['#3a2430', '#2a1a28', '#241622', '#ff9a4a'], dark: ['#5a5254', '#474044', '#38323a', '#26202a'] }[mood];
    put(x, y, k, () => {
      const H = [[-92, 64, 34], [-54, 82, 40], [-10, 96, 36], [30, 78, 40], [72, 88, 32], [104, 60, 30]];
      H.forEach(([u, h, w], n) => { box(u - w / 2, -h, w, h, n % 2 ? M[0] : M[1]); box(u - w / 2 - 2, -h - 4, w + 4, 6, M[2]); box(u - 5, -h + 12, 9, 10, mood === 'day' || mood === 'dark' ? M[3] : M[3]); });
      if (mood === 'burn') H.forEach(([u, h], n) => { if (n % 2 === 0) S.blaze(u, -h + 3, 30, 40 + n * 4, now + n); }); if (mood === 'day') for (const [u, h] of [[-54, 82], [30, 78]]) { oval(u - 10, -h - 8, 7, 6, '#7a9a58'); oval(u - 2, -h - 7, 6, 5, '#93b06a'); }
      box(-128, -42, 256, 42, M[0]); box(-128, -46, 256, 7, M[2]); for (let n = 0; n < 15; n++) box(-122 + n * 16 + (n % 2) * 4, -32 + (n % 3) * 10, 10, 5, 'rgba(60,40,30,.15)', 1);
      box(-24, -60, 48, 60, M[1]); box(-28, -65, 56, 7, M[2]); g.beginPath(); g.moveTo(-15, 0); g.lineTo(-15, -34); g.quadraticCurveTo(0, -50, 15, -34); g.lineTo(15, 0); g.closePath(); g.fillStyle = mood === 'day' ? '#f6e7bf' : mood === 'burn' ? '#ff9a4a' : mood === 'dusk' ? '#ffcf82' : '#1f1a24'; g.fill(); if (mood === 'day') { box(-9, -22, 8, 14, '#d9c08c'); box(3, -26, 8, 18, '#cdb07c'); } if (mood !== 'dark') { poly([[-15, 0], [-15, -36], [-24, -32], [-24, 3]], '#7a5238'); poly([[15, 0], [15, -36], [24, -32], [24, 3]], '#7a5238'); }
    });
  };
  /** 最北边的谷地：雪山、树、一条水 */
  const valley = (v, now, kind, o = {}) => {
    const day = kind === 'day', C = { day: ['#a9c48c', '#8bb06e', '#7fa75f', '#7cc0d0'], dusk: ['#7a5a68', '#6a5458', '#5d5a4e', '#c98a80'], burn: ['#3a1f2c', '#2a1a28', '#241a24', '#a85a3c'], dark: ['#5f6068', '#50525a', '#4a4c50', '#8a949c'] }[kind];
    sky({ day: 'day', dusk: 'dusk', burn: 'fire', dark: 'storm' }[kind], v, now, { sun: day ? [70, 26, 14] : kind === 'dusk' ? [70, 140, 20] : null, hills: null });
    lens(v, 0.2, () => { poly([[-900, 230], [-120, 150], [60, 78], [150, 40], [250, 72], [330, 56], [470, 130], [1300, 230]], day ? '#9fb4c8' : kind === 'dusk' ? '#8a5f80' : kind === 'burn' ? '#4a2430' : '#56606c'); poly([[92, 66], [150, 40], [204, 58], [250, 72], [330, 56], [380, 82], [330, 80], [292, 94], [240, 86], [196, 92], [150, 74], [118, 84]], day ? '#f4f8fa' : kind === 'dusk' ? '#e0a8a8' : kind === 'burn' ? '#9a5a50' : '#98a2ac'); });
    lens(v, 0.45, () => S.ridge(196, 18, C[0], 0.013, 3)); lens(v, 1, () => { flat(206, C[1]); poly([[-1500, 262], [100, 252], [240, 268], [420, 256], [1900, 270], [1900, 296], [420, 278], [240, 290], [100, 274], [-1500, 284]], C[3]); if (o.trees !== 0) for (const [x, y, k] of [[-90, 214, 1], [-50, 220, 0.8], [360, 212, 0.95], [410, 220, 1.1], [-190, 218, 1.1], [520, 216, 1]]) S.tree(x, y, k, ...(day ? ['#5f9a58', '#4a7f48'] : [C[2], C[2]])); });
  };
  const tentRow = (now, lit) => { for (const [x, y, k] of [[-120, 218, 0.8], [40, 214, 0.75], [330, 214, 0.8], [470, 220, 0.9]]) S.tent(x, y, k, lit); };
  const crowdSit = [['man', 30], ['brother', 62], ['man2', 94], ['woman', 122], ['brother2', 150], ['servant', 178]];
  /** 但支派的营地：前面是挤在石头坡上的帐篷，远处是别人的绿地 */
  const rally = ({ s, now, p, B }) => {
    const v = cam(p, now), first = B.set === 'noland'; sky('noon', v, now, { sun: [80, 28, 14], hills: ['#9db59a', '#86a878'], y: 186 });
    lens(v, 0.6, () => { for (let n = 0; n < 7; n++) poly([[-260 + n * 120, 186], [-160 + n * 120, 184], [-150 + n * 120, 200], [-270 + n * 120, 202]], n % 2 ? '#8fb066' : '#d9bf62'); });
    lens(v, 1, () => {
      flat(206, '#b9a078'); for (let n = 0; n < 12; n++) S.rock(-300 + n * 74, 216 + (n % 3) * 26, 0.35 + RN[n] * 0.35, '#a8937a', '#8c7862'); tentRow(now, 0); const say = B.at.startsWith('「') || B.at.startsWith('他们说'), wv = Math.sin(now * 2) * 3;
      crowdSit.forEach(([w, x], n) => { const u = ramp(p.up, n * 0.13, n * 0.13 + 0.35), y = 242 + (n % 2) * 5; if (n % 2 === 0) limb([[x + 14, y], [x + 14, y - lerp(46, 92, u)]], '#8a5a38', 2.6); person(w, x, y, { k: 0.94, face: 1, sit: 1 - u, seat: 10, legs: 'cross', breath: br(now, n), h1: u > 0.6 && n % 2 === 0 ? [15, -52] : null }); });
      if (first) { person('elder', 214, 240, { face: 1, breath: br(now), h1: [28, -58 + wv] }); limb([[202, 240], [202, 166]], '#8a5a38', 3); } else person('elder', 208, 240, { face: 1, breath: br(now), h1: [14, -50] });
      five.forEach((w, n) => dan(w, 262 + n * 27, 242 + (n % 2) * 5, { face: -1, breath: br(now, n), h1: !first && n === 0 && say ? [28, -96 + wv] : !first && n === 2 && say ? [26, -64 - wv] : null }));
    });
  };
  const gate = ({ s, now, p, B }) => {
    const v = cam(p, now), I = p.in, O = p.out, T = p.take; estate('day', v, now, { god: O > 0.3 ? 0 : 1 });
    lens(v, 1, () => {
      ranks(548, 1100, [236, 250, 266], 1.05, now);
      const post = [394, 358, 324, 290, 256], loot = ['carved', 'cast', 'eph', 'tera', null];
      five.forEach((w, n) => { // 门外 → 走进小屋 → 抱着东西出来
        const home = [488, 520, 540, 566, 590][n]; let x, a = 1, f = -1, st = null; if (I < 0.02 && O < 0.02) x = home; else if (O < 0.02) { const u = cl(I * 1.5 - n * 0.1); x = lerp(home, 309, u); a = 1 - ramp(u, 0.9, 1); st = u < 0.98 ? now * 6 + n : null; } else { const u = cl(O * 1.5 - n * 0.1); x = lerp(309, post[n], u); a = ramp(u, 0, 0.15); f = 1; st = u > 0.02 && u < 0.98 ? now * 6 + n : null; }
        const y = O > 0.02 ? 246 + (n % 2) * 4 : 244 + (n % 2) * 6, gone = T > 0.4 && (n === 0 || n === 2), hold = O > 0.02 && loot[n] && !gone, pt = p.point > 0.02 && (n === 0 || n === 1);
        if (a < 0.02) return; const h1 = hold ? [20, -52] : pt ? [lerp(8, 42, p.point), lerp(-42, -74, p.point)] : B.at.startsWith('他们先去') && n === 0 ? [15, -66] : B.at.startsWith('「别出声') && n === 0 ? [24, -78] : null;
        fade(a, () => { dan(w, x, y, { face: f, step: st, breath: br(now, n), h1, h2: hold ? [16, -40] : null, nod: B.at.startsWith('他们先去') && n === 0 ? 0.3 : 0 }); if (hold) { const lx = x + 21 * f, ly = y - 34; if (loot[n] === 'carved') S.carved(lx, ly, 0.74, 0.12); if (loot[n] === 'cast') S.cast1(lx, ly, 0.8, 0.12); if (loot[n] === 'eph') S.folded(lx, y - 50, 0.9); if (loot[n] === 'tera') S.tera(lx + 3, y - 38, 0.78); limb([[x + 12 * f, y - 46], [x + 25 * f, y - 46]], '#a26a44', 5.6); } });
      });
      if (B.set !== 'gate') { const mv = Math.abs(p.lx - B.p.lx) > 2, hu = p.hush, out = B.set === 'gateB' && B.at.startsWith('他们先去'); person('levi' + (T > 0.02 || O > 0.4 || I > 0.02 ? '' : ''), p.lx, 248, { face: T > 0.02 ? 1 : p.look > 0.5 ? -1 : 1, step: mv ? now * 5 : null, breath: br(now, 2), nod: out ? 0.12 : 0.04, h1: T > 0.02 ? [19, -52] : hu > 0.02 ? [lerp(8, 11, hu), lerp(-42, -89, hu)] : B.at.startsWith('「你们在做') ? [27, -60] : null, h2: T > 0.02 ? [16, -44] : null }); if (T > 0.4) { S.carved(p.lx + 23, 214, 0.74, 0.12); S.folded(p.lx + 13, 206, 0.8); limb([[p.lx + 10, 200], [p.lx + 27, 204]], MORE.levi.skin, 6); } }
    });
  };
  const all = {
    /** 夜里，五个人来到大门口 */
    come({ now, p, B }) {
      const v = cam(p, now); estate('night', v, now, { lit: 1, god: 0 });
      lens(v, 1, () => { box(286, 134, 46, 98, '#ffd894', 3); glow(309, 184, 90, 0.5); person('micah', 418, 246, { face: 1, breath: br(now), h1: [24, -66] }); S.oil(442, 178, 0.9, now); five.forEach((w, n) => { const x = p.fx + n * 27, mv = Math.abs(p.fx - B.p.fx) > 2; dan(w, x, 246 + (n % 2) * 5, { face: -1, step: mv ? now * 5 + n : null, breath: br(now, n), h1: n === 0 ? [20, -58] : null }); oval(x - 5, 249 + (n % 2) * 5, 9, 2.4, '#b99a78'); }); });
    },
    noland: rally, rally,
    /** 五个人走山路 */
    trek({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [80, 146, 20], hills: ['#8a5470', '#6a4260'], y: 194 });
      lens(v, 1, () => { flat(218, '#7a5a52'); poly([[-1500, 242], [1900, 242], [1900, 272], [-1500, 276]], '#a37a66'); const d = now * 34; for (let n = 0; n < 13; n++) { const x = ov((n * 137 + d) / 1500) * 1500 - 550; if (n % 3) S.bush(x, 234, 0.6 + RN[n] * 0.6, '#5a5a4a'); else S.rock(x, 232, 0.6 + RN[n] * 0.7, '#8a6a66', '#6e5252'); } five.forEach((w, n) => dan(w, 122 + n * 40, 258 + (n % 2) * 5, { face: -1, step: now * 5 + n * 1.3 })); });
    },
    /** 院子里：小屋有人说话 */
    hear({ now, p }) {
      const v = cam(p, now); estate('night', v, now, { lit: 1, god: 0 });
      lens(v, 1, () => { box(286, 134, 46, 98, '#ffd894', 3); glow(309, 184, 100, 0.6); fade(0.75, () => put(311, 232, 0.92, () => { oval(0, -86, 9, 11, '#7a5236'); poly([[-12, -74], [12, -74], [15, 0], [-15, 0]], '#7a5236'); })); poly([[288, 232], [330, 232], [360, 270], [270, 270]], 'rgba(255,216,148,.22)'); five.forEach((w, n) => dan(w, [366, 398, 428, 462, 494][n], 248 + (n % 2) * 5, { face: -1, breath: br(now, n), h1: n === 0 ? [10, -84] : n === 1 ? [30, -56] : null, nod: 0.06 })); });
    },
    /** 小屋里：五个人围着少年 */
    ask({ now, p, B }) {
      const v = cam(p, now); chapel(v, now, { out: '#141a3a' });
      lens(v, 1, () => { [[4, 388, 238, -1], [3, 46, 238, 1]].forEach(([n, x, y, f]) => dan(five[n], x, y, { face: f, breath: br(now, n) })); [[2, 82, 1], [1, 114, 1], [0, 148, 1]].forEach(([n, x, f]) => dan(five[n], x, 242 + (n % 2) * 4, { face: f, breath: br(now, n), h1: n === 0 && (B.at.startsWith('他们拐') || B.at.startsWith('「请你')) ? [27, -62 + Math.sin(now * 2) * 2] : null }));
        const t = p.turn > 0.5; person('leviE', 196, 242, { face: t ? 1 : -1, breath: br(now, 3), nod: t ? 0.34 : 0.02, h1: t ? [15, -58] : B.at.startsWith('「平平') ? [24, -88 + Math.sin(now * 1.6) * 2] : B.at.startsWith('少年身上') ? [23, -58] : null, h2: t ? [13, -54] : null }); });
    },
    /** 天亮，五个人离开 */
    leave({ s, now, p, B }) {
      const v = cam(p, now); estate('dawn', v, now, {});
      lens(v, 1, () => { [4, 3, 2, 1].forEach((n, i) => { const x = p.fx + 34 + i * 30; dan(five[n], x, 247 + (n % 2) * 5, { face: 1, step: now * 5 + n }); }); const mv = B.p.fx - p.fx > 2, bk = ramp(s, 3, 3.6); dan('d1', p.fx - 30, 248, { face: mv || bk < 0.5 ? 1 : -1, step: mv ? now * 5 : null, breath: br(now) }); });
    },
    laish({ now, p, B }) {
      const v = cam(p, now); valley(v, now, 'day');
      lens(v, 1, () => { poly([[150, 214], [170, 214], [280, 250], [220, 250]], '#e2d3a0'); city(160, 216, 1.15, 'day', now); person('woman2', 122, 232, { k: 0.62, face: 1, breath: br(now) }); person('man', 104, 233, { k: 0.62, face: 1, breath: br(now, 1), h1: [22, -58] }); person('elder', 72, 236, { k: 0.66, sit: 1, seat: 16, face: 1, breath: br(now) }); person('child', 146, 238, { k: 0.42, face: 1, step: now * 6 }); for (const [x, y] of [[40, 244], [22, 238], [330, 240], [352, 246]]) S.sheep(x, y, 0.55, now, '#f2ead9', 1, 0.8); if (p.fx < 590) five.forEach((w, n) => { const mv = Math.abs(p.fx - B.p.fx) > 2; dan(w, p.fx + n * 21, 242 + (n % 2) * 4, { k: 0.68, face: -1, step: mv ? now * 5 + n : null, breath: br(now, n) }); }); });
    },
    /** 水边：孩子递过一瓢水 */
    water({ s, now, p, B }) {
      const v = cam(p, now); valley(v, now, 'day', { trees: 0 });
      lens(v, 1, () => { flat(236, '#94b974'); poly([[-1500, 250], [40, 250], [130, 262], [180, 300], [-1500, 330]], '#7cc0d0'); for (let n = 0; n < 5; n++) limb([[-60 + n * 38 + Math.sin(now + n) * 3, 266 + (n % 2) * 9], [-42 + n * 38 + Math.sin(now + n) * 3, 266 + (n % 2) * 9]], '#c5e6ea', 1.8); S.tree(38, 240, 1.35, '#5f9a58', '#4a7f48'); lens({ cx: 200, cy: 138, z: 1 }, 1, () => city(-60, 226, 0.7, 'day', now)); const q = Math.sin(now * 3.4); person('elder', 66, 248, { sit: 1, seat: 18, face: 1, breath: br(now) }); limb([[90, 248], [90, 200]], '#8a5a34', 3); S.rock(62, 249, 0.8);
        person('woman', 146, 256, { face: -1, lean: 0.9, h1: [36 + q * 4, -10], h2: [30 - q * 4, -8] }); limb([[106 - q * 4, 249], [122, 253]], '#f2e2c0', 7); person('woman2', 188, 246, { face: 1, k: 0.97, breath: br(now, 1), h1: [16, -56] }); S.jar(206, 206, 0.7);
        const x = lerp(206, 242, p.kid), mv = B.p.kid - p.kid > 0.03; person('child', x, 254, { k: 0.6, face: 1, step: mv ? now * 8 : null, h1: [30, -76], h2: [26, -70], breath: br(now) }); limb([[x + 16, 209], [x + 26, 207]], '#8a5a34', 2.6); oval(x + 31, 208, 6.4, 4.6, '#c98a4a'); oval(x + 31, 205.6, 5.6, 2, '#9fd8e2');
        five.forEach((w, n) => dan(w, 284 + n * 30, 252 + (n % 2) * 5, { face: -1, breath: br(now, n), lean: n === 0 ? 0.2 : 0, nod: n === 0 ? 0.2 : 0, h1: n === 0 ? [21, -52] : null })); });
    },
    /** 从坡上往下看那座城 */
    over({ now, p }) {
      const v = cam(p, now); valley(v, now, 'day');
      lens(v, 0.8, () => { city(130, 214, 0.86, 'day', now); for (let n = 0; n < 5; n++) S.sheep(210 + n * 17, 236 + (n % 2) * 6, 0.36, now, '#f2ead9', 1, 1); });
      lens(v, 1, () => { g.beginPath(); g.moveTo(-1500, 330); g.bezierCurveTo(0, 300, 160, 262, 262, 246); g.bezierCurveTo(380, 232, 500, 232, 1900, 226); g.lineTo(1900, 1300); g.lineTo(-1500, 1300); g.closePath(); g.fillStyle = '#6f8a52'; g.fill(); S.rock(200, 270, 1); S.bush(400, 238, 1.1, '#5f7f48'); five.forEach((w, n) => dan(w, 246 + n * 26, 254 - n * 4, { k: 0.86, face: -1, breath: br(now, n), h1: n === 0 ? [30, -70] : n === 3 ? [12, -84] : null })); });
    },
    /** 他们说的那块好地 */
    good({ now, p }) {
      const v = cam(p, now); valley(v, now, 'day'); lens(v, 0.8, () => city(300, 212, 0.6, 'day', now));
      lens(v, 1, () => { S.wheat(-400, 210, 246, 42, now); for (const x of [250, 300, 350]) { limb([[x, 250], [x + 2, 206]], '#6d472f', 4); limb([[x - 22, 206], [x + 24, 206]], '#6d472f', 3); for (let n = 0; n < 4; n++) oval(x - 18 + n * 12, 204, 9, 7, n % 2 ? '#6f9a50' : '#83ad5e'); for (const u of [-10, 10]) for (const [a, b] of [[0, 0], [5, 0], [2.5, 5], [0, 9]]) oval(x + u + a, 214 + b, 3, 3, '#7a3f74'); } for (const [x, y] of [[262, 262], [306, 270], [212, 272]]) S.sheep(x, y, 0.9, now, '#f2ead9', x > 280 ? -1 : 1, 0.6 + 0.4 * Math.sin(now * 0.7 + x)); });
    },
    /** 六百人上路，家眷在后 */
    march({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [60, 126, 20], hills: ['#a8869a', '#8a7a86'], y: 192 });
      lens(v, 1, () => { flat(212, '#b89a74'); poly([[-1500, 222], [1900, 222], [1900, 288], [-1500, 292]], '#d6bd90'); S.dust(222, now, 0.16); ranks(-420, 250, [226, 240, 256], 0.92, now, 1); for (const [w, x, y, k] of [['woman', 276, 246, 0.62], ['child', 296, 252, 0.4], ['woman2', 352, 250, 0.64], ['child', 334, 256, 0.36]]) person(w, x, y, { k, face: -1, step: now * 5 + x }); S.donkey(316, 244, 0.72, now, { face: -1, load: 1, go: 1 }); S.donkey(388, 250, 0.78, now, { face: -1, load: 1, go: 1 }); for (const [x, y] of [[420, 252], [438, 258], [456, 252]]) S.sheep(x, y, 0.6, now, '#f2ead9', -1); S.dust(262, now + 5, 0.14); });
    },
    camp({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [90, 20, 12], hills: ['#2b3260', '#232850'], y: 184 });
      lens(v, 1, () => { flat(206, '#3a3552'); for (let r = 0; r < 4; r++) for (let n = -5; n < 14; n++) { const x = n * 58 + (r % 2) * 29 - 60, y = 204 + r * 19, k = 0.24 + r * 0.06; if (r === 3 && n > 3 && n < 6) continue; S.tent(x, y, k, 0, r % 2 ? '#5a4860' : '#4c3f58', '#3a3048'); if ((n * 7 + r * 3 + 50) % 3 === 0) { poly([[x - 4 * k, y], [x + 6 * k, y - 38 * k], [x + 28 * k, y - 39 * k], [x + 38 * k, y]], '#e8a860'); glow(x + 16 * k, y - 14 * k, 60 * k, 0.35); } } S.blaze(206, 262, 26, 26, now); for (const [w, x, f] of [['d2', 168, 1], ['d3', 244, -1], ['woman', 270, -1]]) person(w, x, 266, { k: 0.7, sit: 1, seat: 8, legs: 'cross', face: f, breath: br(now), h1: [24, -26] }); });
    },
    gate, gateB: gate, gateC: gate,
    /** 米迦说同一句话的那个傍晚 */
    memo({ now, p }) {
      const v = cam(p, now); estate('dusk', v, now, { lit: 1 });
      lens(v, 1, () => { person('micah', 440, 246, { face: 1, breath: br(now), h1: [30, -58 + Math.sin(now * 1.8) * 2] }); person('levi', 506, 248, { face: -1, breath: br(now, 2), nod: 0.1 }); put(532, 250, 1, () => { oval(0, -11, 14, 12, '#c98a4a'); poly([[-5, -21], [5, -21], [9, -29], [-9, -29]], '#a86c34'); limb([[-12, -14], [0, -20], [12, -13]], '#e9c48a', 2); }); });
    },
    /** 队伍离开：家眷和东西在前，兵器在后 */
    off({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 26, 14], hills: ['#a3b192', '#8ea077'], y: 194 });
      lens(v, 1, () => { flat(212, '#bfae7c'); poly([[-1500, 224], [1900, 224], [1900, 288], [-1500, 292]], '#dccb9c'); ranks(262, 900, [228, 242, 258], 1, now, 1); S.dust(224, now, 0.14); for (const [w, x, y, k] of [['woman', 6, 248, 0.68], ['child', 32, 254, 0.42], ['child', 50, 250, 0.36], ['woman2', 74, 250, 0.66]]) person(w, x, y, { k, face: -1, step: now * 5 + x }); for (const [x, y] of [[-34, 252], [-56, 258], [-78, 252]]) S.sheep(x, y, 0.65, now, '#f2ead9', -1); S.donkey(116, 248, 0.86, now, { face: -1, load: 1, go: 1 }); person('levi', 170, 252, { k: 0.8, face: -1, step: now * 5, h1: [20, -52], h2: [16, -44] }); S.folded(152, 210, 0.75); person('d1', 214, 254, { k: 0.8, face: -1, step: now * 5 + 1, h1: [20, -52], h2: [16, -40] }); S.carved(197, 228, 0.6, 0.12); person('d2', 246, 252, { k: 0.8, face: -1, step: now * 5 + 2, h1: [20, -52], h2: [16, -40] }); S.cast1(229, 226, 0.62, 0.12); });
    },
    /** 空了的石台 */
    empty({ s, now, p }) {
      const v = cam(p, now); chapel(v, now, { idol: 0, ter: 0 });
      lens(v, 1, () => { for (const x of [272, 320]) oval(x, 193, 17, 2.6, '#c9bfae'); const x = lerp(66, 168, ramp(s, 0.3, 2.6)); person('micah', x, 241, { face: 1, step: s < 2.5 ? now * 5 : null, breath: br(now), nod: 0.12, h1: s > 2.5 ? [24, -48] : null, h2: s > 2.5 ? [20, -44] : null }); });
    },
    /** 邻居们跟着他追 */
    run({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 26, 14], hills: ['#a3b192', '#8ea077'], y: 194 });
      lens(v, 1, () => { flat(214, '#bfae7c'); poly([[-1500, 240], [1900, 240], [1900, 276], [-1500, 280]], '#dccb9c'); const d = now * 80; for (let n = 0; n < 12; n++) { const x = ov((n * 137 + d) / 1500) * 1500 - 550; if (n % 3 === 0) S.house(x, 224, 0.8 + RN[n] * 0.4); else S.bush(x, 232, 0.8, '#7f9a5a'); } [['man', 300, 1], ['brother', 254, 2], ['man2', 214, 1], ['servant', 342, 2], ['son2', 176, 0]].forEach(([w, x, tool], n) => { const y = 258 + (n % 2) * 6, st = now * 9 + n * 1.4, b = Math.abs(Math.cos(st)) * 1.6; person(w, x, y, { face: -1, step: st, lean: 0.22, h1: [24, -76] }); const hx = x - 24, hy = y - 76 - b; if (tool) limb([[hx + 13, hy + 30], [hx - 11, hy - 27]], '#8a5a38', 3); if (tool === 1) limb([[hx - 11, hy - 27], [hx - 22, hy - 21]], '#7a828a', 5); }); person('micah', 124, 262, { face: -1, step: now * 9, lean: 0.26, h1: [36, -84] }); S.dust(262, now * 3, 0.2); });
    },
    /** 追上了：左边是但支派，右边是米迦和邻居 */
    chase({ s, now, p, B }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 146, 20], hills: ['#9a6a70', '#7a5260'], y: 192 });
      lens(v, 1, () => {
        flat(212, '#94785e'); poly([[-1500, 226], [1900, 226], [1900, 286], [-1500, 290]], '#b89a78'); ranks(-460, 40, [224, 236], 1.05, now); const t = p.turn > 0.5 ? 1 : -1, w8 = B.at.startsWith('「你不要');
        person('levi', 84, 246, { face: 1, breath: br(now, 3), nod: 0.3, h1: [18, -52], h2: [14, -46] }); S.folded(100, 198, 0.95); limb([[92, 198], [105, 196]], MORE.levi.skin, 6);
        [[4, 20], [3, 52], [2, 116], [1, 146], [0, 182]].forEach(([n, x]) => { dan(five[n], x, 250 + (n % 2) * 5, { face: n === 2 && t < 0 ? 1 : t, breath: br(now, n), h1: n === 0 && t > 0 ? (w8 ? [30, -70 + Math.sin(now * 2) * 2] : [22, -56]) : n === 1 && t > 0 ? [24, -44] : null }); if (t > 0 && n === 1) blade(x + 24, 210, 0.85, -1.25); if (t > 0 && n === 4) blade(x + 7, 206, 0.8, -1.1); });
        const L = p.leave, nb = [['man', 322, 1], ['brother', 350, 0], ['man2', 380, 1], ['servant', 410, 0]]; nb.forEach(([w, x, hoe], n) => { const X = x + L * 64, y = 250 + (n % 2) * 6, dn = L > 0.5 || B.at.startsWith('米迦看看'); person(w, X, y, { face: L > 0.5 ? 1 : -1, breath: br(now, n), h1: [17, -54], step: L > 0.05 && L < 0.95 ? now * 4 + n : null }); const f = L > 0.5 ? 1 : -1; limb([[X + 17 * f, y - (dn ? 4 : 24)], [X + 19 * f, y - (dn ? 74 : 100)]], '#8a5a38', 3); if (hoe) limb([[X + 19 * f, y - (dn ? 74 : 100)], [X + 31 * f, y - (dn ? 70 : 95)]], '#7a828a', 5); });
        const pant = Math.sin(now * 5) * 1.2, ask = B.at.startsWith('「你们怎么') ? 1 : 0, X = lerp(276, 318, L), say = B.at.startsWith('米迦喘') ? 1 : 0; person('micah', X, 254, { face: L > 0.12 ? 1 : -1, step: L > 0.05 && L < 0.95 ? now * 3.6 : null, breath: L > 0.1 ? br(now) : pant, lean: L > 0.1 ? 0.12 : say * 0.12, nod: L > 0.1 ? 0.36 : 0, h1: L > 0.1 ? null : ask ? [28, -58 + pant] : say ? [34, -66 + pant] : B.at.startsWith('追了') ? [22, -100] : null, h2: L > 0.1 ? null : ask ? [22, -44 - pant] : null });
      });
    },
    /** 回到家，天黑了 */
    home({ now, p }) {
      const v = cam(p, now); estate('night', v, now, { god: 0 });
      lens(v, 1, () => { person('micah', 366, 246, { face: -1, breath: br(now), nod: 0.42, lean: 0.06 }); });
    },
    laish2({ now, p }) {
      const v = cam(p, now); valley(v, now, 'dusk');
      lens(v, 1, () => { poly([[150, 214], [170, 214], [280, 250], [220, 250]], '#a3806e'); city(130, 216, 1.05, 'dusk', now); person('child', 158, 232, { k: 0.4, face: 1, breath: br(now) }); S.sheep(60, 240, 0.55, now, '#d8bfb4', 1, 1); g.beginPath(); g.moveTo(180, 330); g.bezierCurveTo(260, 270, 330, 236, 460, 224); g.bezierCurveTo(700, 210, 1000, 214, 1900, 216); g.lineTo(1900, 1300); g.lineTo(150, 1300); g.closePath(); g.fillStyle = '#4a3542'; g.fill(); ranks(330, 900, [246, 258, 272], 1.0, now); });
    },
    /** 夜里远处的火光 */
    burn({ now, p }) {
      const v = cam(p, now); valley(v, now, 'burn', { trees: 0 });
      lens(v, 1, () => { for (let n = 0; n < 7; n++) { const u = ov(now * 0.06 + n / 7); oval(200 + Math.sin(n * 2 + now * 0.3) * 24 + u * 60, 150 - u * 190, 26 + u * 46, 18 + u * 26, `rgba(40,22,34,${0.5 * Math.sin(Math.PI * u)})`); } glow(200, 180, 190, 0.6, '255,140,70'); city(200, 214, 0.72, 'burn', now); g.beginPath(); g.moveTo(-1500, 300); g.bezierCurveTo(-100, 250, 60, 262, 200, 268); g.bezierCurveTo(380, 262, 520, 240, 1900, 250); g.lineTo(1900, 1300); g.lineTo(-1500, 1300); g.closePath(); g.fillStyle = '#160e1a'; g.fill(); for (let n = 0; n < 16; n++) { const u = ov(now * 0.14 + RN[n]); oval(150 + RN[n + 20] * 100 + u * 40, 190 - u * 170, 1.5, 1.5, `rgba(255,190,110,${1 - u})`); } });
    },
    /** 往西边去的路，空的 */
    alone({ now, p }) {
      const v = cam(p, now); sky('storm', v, now, { hills: ['#5a6674', '#4c5764'], y: 190 });
      lens(v, 0.3, () => { box(-1600, 176, 3600, 6, '#8a9aa8'); }); lens(v, 0.6, () => { S.ridge(206, 14, '#5a5f5c', 0.016, 2); for (let n = 0; n < 6; n++) { const u = ov(now * 0.05 + n / 6); oval(338 + u * 44, 196 - u * 150, 10 + u * 26, 9 + u * 18, `rgba(38,36,44,${0.5 * Math.sin(Math.PI * u)})`); } });
      lens(v, 1, () => { flat(222, '#6a6a5e'); poly([[196, 222], [204, 222], [330, 300], [330, 420], [20, 420], [110, 300]], '#a39a84'); for (let n = 0; n < 9; n++) S.rock(-160 + n * 88 + (n > 3 && n < 6 ? 60 : 0), 236 + (n % 3) * 14, 0.5 + RN[n] * 0.4, '#8a857a', '#6e6a62'); for (let n = 0; n < 30; n++) { const x = -260 + n * 32, q = Math.sin(now * 1.6 + n) * 4; if (x > 100 && x < 320) continue; limb([[x, 262], [x + q, 246]], '#8f8f78', 2); } S.tree(82, 230, 0.8, '#565f52', '#464e44'); });
    },
    /** 水边的一只瓢，水里漂着灰 */
    ladle({ now }) {
      const v = { cx: 200, cy: 150, z: 1 }; wash(['#6f7a80', '#7f8a8c', '#8a9290'], -100, 160);
      lens(v, 1, () => { poly([[-1500, 40], [1900, 0], [1900, 140], [-1500, 170]], '#8fa4ac'); for (let n = 0; n < 9; n++) limb([[-240 + n * 90 + Math.sin(now * 0.8 + n) * 8, 60 + (n % 3) * 28], [-190 + n * 90 + Math.sin(now * 0.8 + n) * 8, 60 + (n % 3) * 28]], '#b9c8cc', 2.4); for (let n = 0; n < 12; n++) { const x = ov(now * 0.02 + RN[n]) * 700 - 150; oval(x, 40 + RN[n + 30] * 90, 3.4, 1.8, '#4a4a50'); } poly([[-1500, 160], [60, 150], [220, 142], [420, 134], [1900, 120], [1900, 1200], [-1500, 1200]], '#7d7a66'); for (let n = 0; n < 26; n++) { const x = -260 + RN[n] * 900, y = 180 + RN[n + 60] * 90; oval(x, y, 7 + RN[n + 9] * 8, 4 + RN[n + 9] * 3, n % 2 ? '#94907c' : '#6b6858'); } for (let n = 0; n < 16; n++) { const x = -200 + n * 55, q = Math.sin(now * 1.2 + n) * 3; if (x > 90 && x < 330) continue; limb([[x, 172], [x + q, 142]], '#63704f', 3); }
        oval(214, 226, 74, 9, 'rgba(40,36,34,.3)'); limb([[196, 208], [288, 190]], '#8a5a34', 9); limb([[198, 205], [286, 188]], '#a8743f', 3); g.beginPath(); g.ellipse(168, 210, 36, 24, -0.2, 0, Math.PI * 2); g.fillStyle = '#b97a40'; g.fill(); oval(164, 203, 30, 14, '#6d4326', -0.2); oval(166, 207, 22, 8, '#9fb6bc', -0.2); for (let n = 0; n < 14; n++) { const u = ov(now * 0.07 + RN[n + 5]); oval(60 + RN[n + 80] * 300 + Math.sin(now + n) * 8, -20 + u * 250, 2.2, 1.6, `rgba(60,58,62,${0.8 * Math.sin(Math.PI * u)})`); } });
    },
    /** 重新盖起来的城 */
    built({ now, p }) {
      const v = cam(p, now); valley(v, now, 'day', { trees: 0 });
      lens(v, 1, () => { city(130, 216, 1.1, 'day', now); for (const x of [20, 58, 96]) limb([[x, 216], [x, 120]], '#8a5a38', 3); for (const y of [186, 150]) limb([[12, y], [104, y]], '#8a5a38', 3.4); person('d4', 58, 185, { k: 0.52, face: 1, breath: br(now), h1: [26, -80] }); const st = now * 4; person('brother', 196, 240, { k: 0.8, face: -1, step: st, h1: [16, -80], h2: [10, -78] }); box(172, 158, 24, 12, '#c9b48a', 2); person('d3', 246, 246, { k: 0.82, face: -1, lean: 0.5, h1: [34, -26] }); box(206, 226, 22, 14, '#d9c49a', 2); person('woman', 30, 246, { k: 0.8, face: 1, breath: br(now) }); person('child', 54, 250, { k: 0.5, face: -1, breath: br(now) });
        for (const [x, y, w, h, r] of [[300, 238, 30, 16, -0.1], [330, 242, 34, 18, 0.06], [312, 224, 28, 15, 0.12], [356, 240, 24, 14, -0.16], [338, 226, 22, 12, 0.3]]) put(x, y, 1, () => { box(-w / 2, -h, w, h, '#5a5254', 3); box(-w / 2, -h, w, 4, '#6e6668', 2); }, r); limb([[290, 236], [282, 208]], '#2f282c', 5); for (let n = 0; n < 5; n++) { const x = 306 + n * 13, q = Math.sin(now * 1.4 + n) * 2; limb([[x, 246], [x + q, 232 - (n % 2) * 6]], '#7a9a58', 2); if (n % 2) oval(x + q, 230 - (n % 2) * 6, 2.6, 2.6, '#e9c25e'); } });
    },
    /** 但城里立起的像，祭司和他的儿子们 */
    setup({ now, p }) {
      const v = cam(p, now); valley(v, now, 'day', { trees: 0 }); const G = ({ x, n }) => person('sonE', x, 244, { k: [0.96, 0.82, 0.62][n], face: 1, breath: br(now, n), h1: [16, -58], h2: [13, -52] });
      lens(v, 0.8, () => { box(-600, 176, 1700, 40, '#e2cba0'); for (let x = -596; x < 1100; x += 26) box(x, 166, 15, 11, '#e2cba0'); });
      lens(v, 1, () => { flat(214, '#c9b88a'); box(196, 222, 130, 22, '#b9ab98', 3); box(210, 204, 102, 20, '#cdc0ac', 3); for (const x of [204, 318]) limb([[x, 224], [x, 96]], '#8a5a38', 5); poly([[192, 100], [330, 100], [318, 84], [204, 84]], '#a8403c'); limb([[192, 100], [330, 100]], '#f0c46a', 3); S.carved(261, 204, 1.18, 1); S.oil(222, 203, 0.8, now); S.oil(292, 203, 0.8, now + 2); if (p.sons > 0.02) [0, 1, 2].forEach((n) => fade(ramp(p.sons, n * 0.25, n * 0.25 + 0.4), () => G({ x: 124 - n * 34, n }))); person('leviE', 160, 246, { face: 1, breath: br(now), h1: [25, -84], h2: [20, -78], nod: -0.04 }); [['man2', 366, -1], ['woman', 394, -1], ['d1', 424, -1], ['child', 448, -1]].forEach(([w, x, f], n) => person(w, x, 246, { k: w === 'child' ? 0.6 : 0.96, face: f, nod: 0.24, breath: br(now, n) })); });
    },
    /** 示罗的会幕 */
    shiloh({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [300, 136, 20], hills: ['#8a5470', '#6a4260'], y: 188 });
      lens(v, 1, () => { flat(210, '#7a5a50'); poly([[176, 300], [194, 236], [210, 236], [246, 300]], '#a37a66'); const y = 224; poly([[144, y], [150, 150], [262, 150], [268, y]], '#5f3d38'); poly([[232, 150], [262, 150], [268, y], [238, y]], '#4b2f2e'); for (let n = 0; n < 4; n++) limb([[160 + n * 24, 151], [157 + n * 24, y]], '#7d5248', 2); box(182, 172, 42, 52, '#3f5a96', 1); for (const [x, c] of [[182, '#a8403c'], [196, '#6f4680'], [210, '#a8403c']]) box(x, 172, 8, 52, c); limb([[142, 150], [270, 150]], '#e8cf9a', 3.4); glow(203, 198, 70, 0.6); for (const [a, b] of [[-240, 170], [236, 640]]) { box(a, 218, b - a, 26, '#e3cfc4'); for (let x = a; x <= b; x += 26) limb([[x, 213], [x, 246]], '#b98a5a', 2.6); } S.altar(203, 254, 0.6, now, 14); person('levi', 150, 262, { k: 0.72, face: 1, breath: br(now) }); person('elder', 256, 264, { k: 0.72, face: -1, breath: br(now) }); });
    },
    /** 傍晚，立着的那个像 */
    north({ now, p }) {
      const v = cam(p, now); valley(v, now, 'dusk', { trees: 0 });
      lens(v, 1, () => { flat(212, '#5d4850'); box(128, 220, 144, 26, '#6e5c62', 3); box(148, 200, 104, 22, '#85727a', 3); S.carved(200, 200, 1.4, 1); for (const x of [160, 240]) S.oil(x, 199, 0.85, now + x); S.house(20, 226, 1.1, 1, '#a87a6c', '#865c54'); S.house(390, 226, 1.2, 1, '#a87a6c', '#865c54'); });
    },
    /** 米迦的小屋，空着 */
    bare({ now, p }) {
      const v = cam(p, now); chapel(v, now, { idol: 0, ter: 0, lamp: 0, out: '#8a93c8', dim: 0.45 });
      lens(v, 1, () => { poly([[22, 126], [70, 124], [330, 244], [180, 262]], 'rgba(190,206,255,.12)'); for (let n = 0; n < 16; n++) { const u = ov(now * 0.03 + RN[n]); oval(70 + RN[n + 30] * 220, 130 + u * 100, 1.3, 1.3, `rgba(220,228,255,${0.6 * Math.sin(Math.PI * u)})`); } for (let n = 0; n < 5; n++) limb([[232, 128 + n * 9], [252 - n * 3, 112 + n * 2]], 'rgba(214,222,250,.35)', 0.9); limb([[232, 118], [262, 104]], 'rgba(214,222,250,.35)', 0.9); });
    },
  };
  return all;
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
