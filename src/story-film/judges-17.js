// 《士师记》第 17 章，「讲成故事」的写法：米迦把偷来的银子还给母亲，银子做成像，像有了屋子，屋子有了祭司；他站在门口，觉得什么都不缺了。
// 镜头：p 里的 cx、cy、z。上帝不画。两个银像只画轮廓，没有脸。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { beards } from './samson-stage.js';
import { RN, chain } from './people.js';

const who = (base, top, shade, sash, more = {}) => ({ ...FOLK[base], top, cloth: top, shade, sash, wrap: undefined, beard: undefined, ...more });
/** 第 17、18 章里没有写进 FOLK 的人；两章的这一段要一样 */
const MORE = {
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
const CH = { cx: 220, cy: 150, z: 1.1, mx: 120, idol: 1, eph: 0, ter: 0, lamp: 1 };
const START = {
  bed: { cx: 200, cy: 150, z: 1 }, curse: { cx: 210, cy: 150, z: 1.1 }, storm: { cx: 120, cy: 150, z: 1 },
  give: { cx: 200, cy: 150, z: 1.05, mx: 70, hold: 1, bow: 0, up: 0, push: 0 }, count: { cx: 200, cy: 150, z: 1 },
  forge: { cx: 200, cy: 150, z: 1.05, pour: 0 }, carve: { cx: 200, cy: 150, z: 1.1, done: 0 }, haul: { cx: 330, cy: 150, z: 0.8, hx: 560 },
  chap: { ...CH, mx: 215 }, sons: { cx: 210, cy: 150, z: 0.95, pick: 0 }, dress: { ...CH, eph: 0, ter: 1, mx: 100 },
  land: { cx: 200, cy: 130, z: 0.75 }, beth: { cx: 260, cy: 150, z: 0.9, lx: 300 }, court: { cx: 200, cy: 140, z: 0.85 }, road: { cx: 200, cy: 150, z: 0.85 }, climb: { cx: 200, cy: 150, z: 1.2 }, far: { cx: 220, cy: 140, z: 0.85 },
  meet: { cx: 450, cy: 160, z: 1.2, lx: 600, look: 0, talk: 0, ltalk: 0, count: 0, drop: 0 }, meal: { cx: 200, cy: 160, z: 1.2 },
  hand: { ...CH, ter: 1, give: 0 }, serve: { ...CH, ter: 1, lx: 150, lamp: 0 }, sleep: { cx: 200, cy: 150, z: 1.1 }, night: { cx: 170, cy: 130, z: 0.95, five: 0 },
};
export const BEATS = chain(START, [
  ['米迦还醒着，眼睛看着屋角', 'bed', 7, { cx: 208, cy: 172, z: 1.35 }],
  ['坛子里是银子', 'bed', 6, { cx: 292, cy: 206, z: 3 }],
  ['咒诅了那个拿走银子的人', 'curse', 7, { cx: 216, cy: 168, z: 1.45 }],
  ['她不知道，她咒的是谁', 'curse', 5, { cx: 128, cy: 162, z: 2.6 }],
  ['从那天起，羊病了一只', 'storm', 7, { cx: 90, cy: 176, z: 1.5 }],
  ['他抱起坛子，走到母亲面前', 'give', 7, { cx: 200, cy: 164, z: 1.35, mx: 190 }],
  ['母亲一眼就看见了', 'give', 5, { cx: 284, cy: 184, z: 2.4 }],
  ['「看哪，那银子在我这里，」', 'give', 6, { cx: 226, cy: 176, z: 1.9, bow: 0.25 }],
  ['他低着头，等着', 'give', 5, { cx: 190, cy: 160, z: 2.9, bow: 1 }],
  ['「我儿啊，愿耶和华赐福给你！」', 'give', 7, { cx: 234, cy: 166, z: 1.75, up: 1 }],
  ['米迦把一千一百银子全还给了她', 'give', 6, { cx: 232, cy: 196, z: 2.5, hold: 0, bow: 0 }],
  ['她把坛子推过去，他又推了回来', 'give', 6, { cx: 236, cy: 176, z: 1.6, push: 1 }],
  ['母亲数出二百银子', 'count', 7, { cx: 200, cy: 150, z: 1.15 }],
  ['银匠生起火', 'forge', 7, { cx: 190, cy: 168, z: 1.5 }],
  ['银子像水一样流进模子里', 'forge', 6, { cx: 262, cy: 194, z: 2.6, pour: 1 }],
  ['他用凿子一下一下刻出来', 'carve', 6, { cx: 214, cy: 176, z: 2 }],
  ['银子，做成了两个像', 'carve', 7, { cx: 240, cy: 172, z: 1.5, done: 1 }],
  ['抬进了米迦的家', 'haul', 7, { cx: 340, cy: 168, z: 1.25, hx: 384 }],
  ['他把两个像摆在正中', 'chap', 7, { cx: 230, cy: 160, z: 1.35, mx: 160 }],
  ['他又做了以弗得', 'chap', 7, { cx: 268, cy: 162, z: 1.2, eph: 1, ter: 1, mx: 150 }],
  ['衣服有了，却没有人穿', 'chap', 7, { cx: 378, cy: 184, z: 2.5 }],
  ['米迦看看自己的几个儿子', 'sons', 6, { cx: 216, cy: 172, z: 1.55, pick: 1 }],
  ['他站在银像前面', 'dress', 6, { cx: 236, cy: 172, z: 1.8 }],
  ['米迦在门口看着', 'dress', 6, { cx: 112, cy: 166, z: 1.9, mx: 74 }],
  ['没有人来拦他，也没有人来教他', 'land', 9, { cx: 200, cy: 140, z: 1.05 }],
  ['有一个少年人背起包袱', 'beth', 7, { cx: 200, cy: 164, z: 1.3, lx: 150 }],
  ['他是利未人。（别的支派', 'court', 8, { cx: 200, cy: 158, z: 1.2 }],
  ['要去哪一座城', 'road', 7, { cx: 200, cy: 146, z: 1.1 }],
  ['他摸了摸干粮袋', 'climb', 6, { cx: 200, cy: 172, z: 2.3 }],
  ['太阳快落山的时候', 'far', 7, { cx: 180, cy: 130, z: 1.2 }],
  ['房子的主人在门口', 'meet', 6, { cx: 472, cy: 170, z: 1.6, lx: 508, talk: 1 }],
  ['我是犹大的伯利恒来的利未人', 'meet', 7, { cx: 492, cy: 164, z: 2, talk: 0, ltalk: 1 }],
  ['米迦只听见了三个字', 'meet', 5, { cx: 440, cy: 156, z: 3, ltalk: 0 }],
  ['米迦想到那间小屋', 'meet', 6, { cx: 384, cy: 166, z: 1.15, look: 1 }],
  ['「你住在我这里，做我的父亲和祭司。」', 'meet', 7, { cx: 470, cy: 168, z: 1.75, look: 0, talk: 1 }],
  ['自己的儿子都长大了', 'meet', 5, { cx: 262, cy: 158, z: 0.95, talk: 0 }],
  ['他一样一样数给少年听', 'meet', 7, { cx: 462, cy: 172, z: 2.6, count: 1 }],
  ['少年想到了那个空了的干粮袋', 'meet', 6, { cx: 504, cy: 186, z: 1.9, count: 0, drop: 1 }],
  ['米迦总往他碗里添东西', 'meal', 8, { cx: 204, cy: 182, z: 1.7 }],
  ['米迦的儿子脱下以弗得', 'hand', 7, { cx: 180, cy: 170, z: 1.6, give: 1 }],
  ['同一件衣服，这一回', 'serve', 6, { cx: 158, cy: 168, z: 2 }],
  ['点起了灯', 'serve', 6, { cx: 236, cy: 164, z: 1.6, lx: 188, lamp: 1 }],
  ['他觉得什么都不缺了', 'serve', 6, { cx: 84, cy: 160, z: 2.3, mx: 74 }],
  ['「现在我知道耶和华一定善待我，」', 'serve', 8, { cx: 200, cy: 150, z: 1 }],
  ['那天夜里他睡得很沉', 'sleep', 6, { cx: 190, cy: 186, z: 1.7 }],
  ['小屋的灯一直亮着', 'night', 7, { cx: 120, cy: 112, z: 1.5 }],
]);

const sets = (K) => {
  const S = things(K), { g } = K, { person, limb, poly, box, oval, glow, fade, put, lens, wash, sky, flat, br, go, estate, chapel, room, cam } = S;
  const bag = (x, y, k = 1) => put(x, y, k, () => { oval(0, -11, 14, 12, '#c98a4a'); poly([[-5, -21], [5, -21], [9, -29], [-9, -29]], '#a86c34'); limb([[-12, -14], [0, -20], [12, -13]], '#e9c48a', 2); });
  /** 背着包袱走的利未人，朝左 */
  const wander = (x, y, k, now, o = {}) => { person('levi', x, y, { k, face: -1, step: now * 5, ...o }); bag(x + 17 * k, y - 56 * k, 0.85 * k); limb([[x + 14 * k, y - 80 * k], [x - 7 * k, y - 62 * k]], '#a86c34', 2.4 * k); };
  const forgeRoom = (v) => { wash(['#2a1c22', '#4a3030', '#6a443a']); lens(v, 1, () => { for (let n = 0; n < 30; n++) box(-600 + RN[n] * 1600, -40 + RN[n + 40] * 240, 24, 4, 'rgba(20,10,14,.3)', 2); box(-1600, 44, 3600, 14, '#2a1a1c'); box(-1600, 232, 3600, 700, '#3f2a2a'); }); };
  const serve = ({ s, now, p, B }) => {
    const v = cam(p, now), up = p.lx > 180; chapel(v, now, { lamp: p.lamp, ter: 1, out: '#a9d0dc' });
    lens(v, 1, () => { person('micah', p.mx > 90 ? 74 : p.mx, 238, { face: 1, breath: br(now, 1), h1: B.at.startsWith('「现在') ? [lerp(8, 26, ramp(s, 0.4, 1.4)), lerp(-40, -62, ramp(s, 0.4, 1.4))] : null, h2: B.at.startsWith('「现在') ? [22, -58] : null }); go('leviE', p, B, 'lx', 240, now, { face: 1, h1: up ? [24, -70] : null, nod: 0.06 }); });
  };
  const dress = ({ now, p, B }) => {
    const v = cam(p, now); chapel(v, now, { ter: 1 });
    lens(v, 1, () => { go('micah', p, B, 'mx', 238, now, { face: 1, nod: 0.04 }); const q = Math.sin(now * 0.9), w = cl(q * 2, -1, 1) * 0.5 + 0.5; person('sonE', 186, 240, { face: 1, breath: br(now), nod: 0.14, h1: [lerp(12, 27, w), lerp(-46, -62, w)], h2: [lerp(20, 4, w), lerp(-56, -40, w)] }); });
  };
  const all = {
    /** 夜里：米迦坐在席子上，看着屋角的坛子 */
    bed({ now, p }) {
      const v = cam(p, now); room(v, 1);
      lens(v, 1, () => { box(78, 234, 96, 8, '#5a4468', 3); box(76, 228, 22, 9, '#7a628a', 4); person('micah', 122, 236, { face: 1, sit: 1, seat: 9, legs: 'cross', breath: br(now), lean: 0.14, h1: [22, -20] }); oval(292, 240, 26, 5, 'rgba(6,6,24,.4)'); S.pot(292, 238, 1.25); if (p.z > 1.8) { const t = 0.5 + 0.5 * Math.sin(now * 1.7); for (const [x, y] of [[288, 196], [297, 198]]) glow(x, y, 9, 0.8 * t, '240,246,255'); } });
    },
    /** 银子不见了的那一天 */
    curse({ s, now, p }) {
      const v = cam(p, now); room(v, 0);
      lens(v, 1, () => { box(262, 208, 60, 28, '#7a5238', 3); box(262, 206, 60, 6, '#5a3a28', 2); poly([[262, 206], [322, 206], [330, 172], [272, 170]], '#8f6444'); box(270, 208, 44, 5, '#2a1a16'); const u = ramp(s, 0.2, 1.1); person('mother', 236, 240, { face: 1, breath: br(now), lean: -0.05, h1: [lerp(12, 24, u), lerp(-46, -112 + Math.sin(now * 5) * 2, u)], h2: [lerp(8, 20, u), lerp(-44, -98, u)] }); person('micah', 128, 240, { face: 1, breath: br(now, 2), nod: 0.42, h1: [13, -46], h2: [16, -42] }); });
    },
    /** 夜里打雷 */
    storm({ now, p }) {
      const v = cam(p, now), f = Math.pow(Math.max(0, Math.sin(now * 0.9 + 0.4)), 24); estate('storm', v, now, { lit: 1 });
      lens(v, 1, () => { if (f > 0.05) limb([[210, -60], [196, -14], [216, 0], [198, 44], [212, 56], [202, 96]], `rgba(236,242,255,${f})`, 3); person('micah', 28, 238, { face: 1, breath: br(now), nod: -0.14, h1: [15, -52] }); put(92, 256, 1.1, () => { oval(0, -9, 21, 10, '#d8d2c4'); for (const [x, y] of [[-10, -14], [2, -17], [12, -13]]) oval(x, y, 9, 7, '#e6e0d2'); oval(24, -4, 7, 4.6, '#5a4a44'); oval(19, -7, 4, 2, '#4a3c38', 0.6); }); });
      lens(v, 0.9, () => S.rain(now, 0.32)); if (f > 0.05) { g.fillStyle = `rgba(214,226,255,${0.2 * f})`; g.fillRect(-1600, -900, 3600, 2200); }
    },
    /** 早上：母亲坐着，中间一张矮桌 */
    give({ s, now, p, B }) {
      const v = cam(p, now); room(v, 0);
      lens(v, 1, () => {
        box(56, 234, 290, 7, '#a5563f', 3); for (let n = 0; n < 14; n++) limb([[66 + n * 20, 235], [66 + n * 20, 240]], '#efc987', 1.8);
        const T = 238, held = p.hold > 0.5, u = 1 - p.hold, sw = p.push > 0.02 ? Math.sin(cl(s - 0.4, 0, 9) * 1.7) * 9 * p.push : 0, jx = lerp(p.mx + 25, T, u) + sw, jy = lerp(196, 210, u) - Math.sin(Math.PI * u) * 8;
        box(T - 26, 210, 52, 6, '#6d472f', 2); limb([[T - 20, 214], [T - 22, 238]], '#5a3a28', 4); limb([[T + 20, 214], [T + 22, 238]], '#5a3a28', 4);
        S.pot(jx, jy + 4, 0.86); const su = p.up; if (su < 0.5) box(290, 216, 30, 22, '#8a6244', 4);
        person('mother', lerp(304, 268, su), 240, { face: -1, sit: 1 - su, seat: 24, breath: br(now, 1), nod: 0.05, lean: 0.06 + 0.08 * su, h1: B.at.startsWith('「我儿啊') ? [lerp(20, 42, ramp(s, 0.8, 2)), lerp(-60, -92, ramp(s, 0.8, 2))] : u > 0.1 ? [24 - sw, -52] : su > 0.5 ? [16, -52] : null });
        const mv = Math.abs(B.p.mx - p.mx) > 2; person('micah', p.mx, 240, { face: 1, step: mv ? now * 6 : null, breath: br(now), nod: p.bow * 0.5, lean: p.bow * 0.12, h1: held ? [26, -50] : [38 + Math.min(0, sw), -52], h2: held ? [22, -40] : [32, -46] });
      });
    },
    /** 近看：一只手把银子一块一块拨开 */
    count({ now, p }) {
      const v = cam(p, now); wash(['#6a4836', '#805a42', '#8f684c']);
      lens(v, 1, () => { for (let n = 0; n < 12; n++) limb([[-500 + n * 130, -400], [-520 + n * 134, 700]], 'rgba(60,36,26,.24)', 6); glow(120, 110, 190, 0.35, '255,236,200'); put(52, 176, 3.1, () => S.jar(0, 0, 1, '#b0653a'), -1.2); S.silver(158, 164, 74, 58, 90, 10); S.silver(292, 196, 34, 22, 26, 200); const u = ov(now * 0.32), t = u < 0.6 ? ramp(u, 0, 0.6) : 1 - ramp(u, 0.6, 1), hx = lerp(196, 268, t), hy = lerp(150, 176, t) - Math.sin(Math.PI * u) * 10, C = FOLK.woman.skin, D = '#8a5a3a';
        limb([[430, -70], [hx + 78, hy - 62]], '#866592', 66); limb([[hx + 92, hy - 88], [hx + 66, hy - 36]], '#e8cf9a', 7); limb([[hx + 74, hy - 58], [hx + 42, hy - 26]], C, 34); oval(hx + 32, hy - 18, 25, 20, C, 0.7); for (const [a, b] of [[24, 6], [14, 9], [4, 9]]) limb([[hx + 14 + a, hy - 14 + b * 0.4], [hx + a - 2, hy - 6 + b], [hx - 8 + a, hy + 6 + b]], a === 14 ? D : C, 11); limb([[hx + 20, hy - 30], [hx + 2, hy - 20], [hx - 6, hy - 6]], C, 11); if (u < 0.6) S.silver(hx - 6, hy + 14, 5, 3, 3, 320); });
    },
    /** 银匠的炉子 */
    forge({ now, p }) {
      const v = cam(p, now), f = 0.5 + 0.5 * Math.sin(now * 6); forgeRoom(v);
      lens(v, 1, () => {
        g.beginPath(); g.moveTo(66, 236); g.quadraticCurveTo(70, 134, 116, 130); g.quadraticCurveTo(164, 134, 168, 236); g.closePath(); g.fillStyle = '#8a5a44'; g.fill(); box(106, 60, 22, 78, '#7a4e3c', 3); g.beginPath(); g.moveTo(90, 232); g.quadraticCurveTo(92, 176, 117, 174); g.quadraticCurveTo(142, 176, 144, 232); g.closePath(); g.fillStyle = '#2a120e'; g.fill(); S.blaze(117, 232, 44, 40, now); glow(117, 200, 170, 0.35 + 0.08 * f, '255,150,70');
        box(238, 208, 74, 30, '#5a4640', 4); box(250, 190, 50, 20, '#a8674a', 3); box(268, 186, 14, 6, '#5a2f24', 2); if (p.pour > 0.5) { oval(275, 188, 5, 2, '#ffffff'); glow(275, 188, 30, 0.7, '226,238,255'); }
        const px = lerp(152, 256, p.pour), py = lerp(200, 168, p.pour), tl = p.pour * 0.75; person('smith', 208, 240, { face: p.pour > 0.3 ? 1 : -1, breath: br(now), lean: 0.12, nod: 0.12, h1: p.pour > 0.3 ? [22, -66] : [30, -52], h2: p.pour > 0.3 ? [17, -60] : [26, -46] });
        limb([[p.pour > 0.3 ? 230 : 178, p.pour > 0.3 ? 174 : 188], [px, py - 4]], '#3a3436', 4); put(px, py, 1, () => { poly([[-11, -12], [11, -12], [7, 5], [-7, 5]], '#7a4a3a'); oval(0, -12, 10, 3, '#eef4fb'); glow(0, -12, 22, 0.7, '226,238,255'); }, tl);
        if (p.pour > 0.85) { limb([[px + 13, py - 4], [272, 176], [275, 188]], '#f3f8fd', 3.4); }
      });
    },
    /** 刻像 */
    carve({ now, p }) {
      const v = cam(p, now); forgeRoom(v);
      lens(v, 1, () => { poly([[300, 40], [350, 40], [280, 240], [160, 240]], 'rgba(255,226,170,.1)'); box(200, 204, 150, 8, '#8a5f42', 2); for (const x of [212, 336]) limb([[x, 210], [x, 236]], '#5f4030', 6); S.carved(236, 204, 1, 0.8, p.done > 0.5 ? 1 : 0.7); if (p.done > 0.02) fade(p.done, () => S.cast1(304, 204, 1.05, 0.9)); const t = Math.pow(Math.max(0, Math.sin(now * 4)), 3) * (1 - p.done);
        person('smith', 176, 240, { face: 1, breath: br(now), nod: 0.14, lean: 0.06, h1: p.done > 0.5 ? null : [34, -62], h2: p.done > 0.5 ? null : [lerp(18, 28, t), lerp(-82, -68, t)] }); if (p.done < 0.5) { limb([[206, 180], [224, 172]], '#c9d2d8', 3); limb([[lerp(192, 201, t), lerp(158, 173, t)], [lerp(200, 208, t), lerp(148, 164, t)]], '#7a5238', 3); box(lerp(196, 203, t), lerp(142, 158, t), 11, 9, '#6a6a72', 2); for (let n = 0; n < 5; n++) { const u = ov(now * 0.64 + n * 0.07); oval(226 + n * 3 + u * 12, 176 + u * u * 40, 1.3, 1.3, `rgba(240,240,230,${1 - u})`); } } });
    },
    /** 抬像进门 */
    haul({ now, p, B }) {
      const v = cam(p, now); estate('day', v, now, { god: 0 });
      lens(v, 1, () => { person('micah', 262, 240, { face: 1, breath: br(now), h1: [28, -64 + Math.sin(now * 2) * 3] }); const mv = Math.abs(p.hx - B.p.hx) > 2, st = mv ? now * 5 : null, b = mv ? Math.abs(Math.cos(now * 5)) * 1.6 : 0; person('smith', p.hx, 244, { face: -1, step: st, h1: [21, -52], h2: [18, -40], breath: br(now) }); S.cast1(p.hx - 21, 214 - b, 0.86, 0.8); limb([[p.hx - 10, 200 - b], [p.hx - 25, 196 - b]], MORE.smith.skin, 6); person('son2', p.hx + 58, 246, { face: -1, step: st, h1: [21, -52], h2: [18, -40], breath: br(now, 1) }); S.carved(p.hx + 37, 216 - b, 0.84, 0.8); limb([[p.hx + 48, 202 - b], [p.hx + 33, 198 - b]], MORE.son2.skin, 6); });
    },
    chap({ now, p, B }) {
      const v = cam(p, now); chapel(v, now, { eph: p.eph, ter: p.ter });
      lens(v, 1, () => { const bk = B.p.mx < p.mx - 2; person('micah', p.mx, 240, { face: 1, step: bk ? now * -4 : null, breath: br(now), h1: B.at.startsWith('他又做') ? [22, -88] : null, nod: 0.04 }); });
    },
    /** 叫一个儿子过来 */
    sons({ now, p }) {
      const v = cam(p, now); estate('day', v, now, {});
      lens(v, 1, () => { person('micah', 172, 244, { face: 1, breath: br(now), h1: [lerp(10, 36, p.pick), lerp(-42, -64, p.pick)] }); const x = lerp(256, 222, p.pick); person('son3', 292, 242, { face: -1, breath: br(now, 2), h1: [16, -50], h2: [13, -46] }); person('son2', 326, 244, { face: -1, breath: br(now, 3) }); person('son', x, 245, { face: -1, breath: br(now, 1), step: p.pick > 0.02 && p.pick < 0.96 ? now * 5 : null, nod: 0.1 }); });
    },
    dress,
    /** 山地上到处是人家，各走各的路 */
    land({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [200, 118, 20], hills: ['#9a5f78', '#7a4a68'], y: 176 });
      const spot = (x, y, k, n) => { S.house(x, y, k, 1, '#b98a78', '#966a62'); limb([[x + 30 * k, y - 58 * k], [x + 34 * k + Math.sin(now + n) * 3, y - 84 * k], [x + 28 * k + Math.sin(now * 0.8 + n) * 5, y - 108 * k]], 'rgba(240,216,210,.22)', 6 * k); };
      lens(v, 0.6, () => { S.ridge(196, 26, '#6a4260', 0.014, 2); [[-60, 184, 0.42], [70, 190, 0.4], [250, 180, 0.42], [380, 188, 0.4], [520, 184, 0.42], [-190, 186, 0.42]].forEach(([x, y, k], n) => spot(x, y, k, n)); });
      lens(v, 1, () => { S.ridge(228, 16, '#573650', 0.012, 5); [[40, 224, 0.74], [196, 226, 0.7], [352, 222, 0.76], [-150, 226, 0.76], [540, 226, 0.76]].forEach(([x, y, k], n) => spot(x, y, k, n + 6)); for (const [a, b, c, d] of [[60, 226, -120, 300], [210, 228, 260, 300], [336, 224, 520, 290], [190, 228, 96, 300]]) limb([[a, b], [(a + c) / 2 + 12, (b + d) / 2 - 8], [c, d]], '#7d566e', 7); [['man', 100, 1, 1], ['woman', 262, -1, 0], ['elder', 300, 1, 1], ['man2', 140, -1, 1], ['son2', 8, -1, 1]].forEach(([w, x, f, mv], n) => person(w, x + (mv ? f * (ov(now * 0.03 + n * 0.2) * 40 - 20) : 0), 244 + (n % 2) * 8, { k: 0.5, face: f, step: mv ? now * 5 + n : null })); });
    },
    /** 伯利恒的城门 */
    beth({ now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 34, 14], hills: ['#b0ae86', '#a09a68'], y: 198 });
      lens(v, 1, () => { flat(222, '#cdb27c'); for (const [x, y, k] of [[300, 196, 0.8], [362, 190, 1], [440, 194, 0.9], [510, 190, 1]]) S.house(x, y, k); box(236, 158, 1200, 74, '#d8bb8e'); for (let x = 240; x < 900; x += 26) box(x, 148, 15, 11, '#d8bb8e'); for (let n = 0; n < 24; n++) box(244 + n * 24, 170 + (n % 3) * 18, 15, 7, 'rgba(110,76,46,.16)', 2); box(284, 124, 74, 110, '#c9a679'); box(300, 146, 42, 88, '#5a4030', 3); box(278, 116, 86, 10, '#a08055'); S.wheat(-500, 96, 236, 34, now); poly([[300, 234], [342, 234], [330, 290], [-300, 300], [-300, 262], [120, 248]], '#e2cd9c');
        const x = p.lx, mv = x - B.p.lx > 2; wander(x, 250, 1, now, mv ? {} : { step: null, breath: br(now) }); person('woman2', 392, 246, { face: -1, k: 0.96, h1: [16, -80 + Math.sin(now * 3) * 3], breath: br(now) }); });
    },
    /** 会幕：利未人在这里做事 */
    court({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [310, 30, 14], hills: ['#b5a588', '#a39070'], y: 194 });
      lens(v, 1, () => { flat(210, '#d8bf8c'); poly([[120, 212], [128, 122], [276, 122], [284, 212]], '#8a5a44'); poly([[240, 122], [276, 122], [284, 212], [246, 212]], '#6f4536'); for (let n = 0; n < 5; n++) limb([[136 + n * 26, 124], [132 + n * 27, 210]], '#a87256', 2.4); box(172, 150, 56, 62, '#3f62a4', 1); for (const [x, c] of [[172, '#b8433a'], [191, '#7a4a86'], [210, '#b8433a']]) box(x, 150, 10, 62, c); limb([[118, 122], [286, 122]], '#e8cf9a', 4);
        for (const [a, b] of [[-900, 150], [250, 1300]]) { box(a, 206, b - a, 32, '#f4ecd8'); for (let x = Math.max(a, -360); x < Math.min(b, 800); x += 34) limb([[x, 200], [x, 240]], '#c9a26a', 3); } S.altar(200, 246, 0.85, now, 26); person('levi', 116, 250, { face: 1, breath: br(now), h1: [20, -54], h2: [17, -48] }); S.jar(138, 206, 0.6); person('aaron', 262, 250, { face: -1, breath: br(now, 1), h1: [26, -60] }); person('levi', 312, 254, { face: -1, step: now * 4, k: 0.98 }); limb([[290, 192], [332, 190]], '#8a5a38', 5); limb([[294, 186], [330, 184]], '#7a4e30', 5); });
    },
    /** 一个人走在路上 */
    road({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [120, 26, 15], hills: ['#b8ab82', '#a89868'], y: 196 });
      lens(v, 1, () => { flat(216, '#cdb482'); poly([[-1500, 240], [1900, 240], [1900, 270], [-1500, 274]], '#e2cf9f'); const d = now * 34; for (let n = 0; n < 14; n++) { const x = ov((n * 137 + d) / 1500) * 1500 - 550, k = 0.6 + RN[n] * 0.7; if (n % 3) S.bush(x, 232, k * 0.9, '#8f9a62'); else S.rock(x, 230, k); } for (let n = 0; n < 26; n++) { const x = ov((n * 71 + d) / 1500) * 1500 - 550; oval(x, 246 + (n % 4) * 7, 4, 1.8, '#b99a68'); } oval(200, 260, 22, 4, 'rgba(80,50,30,.25)'); wander(200, 259, 1, now); });
    },
    /** 往上走，摸一摸干粮袋 */
    climb({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [120, 20, 15], hills: ['#a9a57c', '#93905f'], y: 190 });
      lens(v, 1, () => { poly([[-1500, -40], [1900, 556], [1900, 1300], [-1500, 1300]], '#b9a56e'); poly([[-1500, -22], [1900, 574], [1900, 610], [-1500, 14]], '#dcc894'); const d = now * 14; for (let n = 0; n < 12; n++) { const x = ov((n * 97 + d) / 1100) * 1100 - 350, y = 257 + (x - 200) * 0.1753; if (n % 2) S.rock(x, y - 14, 0.7); else S.bush(x, y - 10, 0.8, '#7f8f58'); } person('levi', 200, 266, { face: -1, step: now * 3.4, lean: 0.16, nod: 0.3, h1: [20, -46], h2: [16, -42] }); bag(218, 212, 0.85); limb([[211, 184], [194, 200]], '#a86c34', 2.4); put(178, 224, 0.8, () => { poly([[-9, -12], [9, -12], [11, 4], [0, 9], [-11, 4]], '#d9c08c'); limb([[-8, -9], [8, -9]], '#8a5a38', 2); }); for (let n = 0; n < 4; n++) { const u = ov(now * 0.5 + n / 4); oval(176 + n * 3, 232 + u * 20, 1.3, 1.3, `rgba(255,240,206,${1 - u})`); } });
    },
    /** 坡上的房子，门里透出银光 */
    far({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 150, 22], hills: ['#9a5f78', '#7a4a68'], y: 196 });
      lens(v, 1, () => { g.beginPath(); g.moveTo(-1500, 200); g.bezierCurveTo(-200, 110, 60, 130, 170, 176); g.bezierCurveTo(280, 222, 500, 236, 1900, 246); g.lineTo(1900, 1200); g.lineTo(-1500, 1200); g.closePath(); g.fillStyle = '#6a4a50'; g.fill(); limb([[330, 256], [240, 236], [196, 210], [130, 192], [110, 162]], '#a37a66', 8); S.house(64, 146, 0.95, 1, '#c08c74', '#9a6a5c'); put(118, 156, 0.62, () => { box(-30, -50, 60, 50, '#c08c74'); box(-34, -56, 68, 8, '#7a5048'); box(-9, -34, 20, 34, '#dfe8f2'); }); glow(118, 146, 46, 0.8, '220,232,250'); S.tree(4, 152, 0.7, '#4f5a4a', '#3e483c'); S.tree(300, 232, 0.9, '#4f5a4a', '#3e483c'); wander(lerp(256, 238, cl(now % 60 / 8)), 244, 0.72, now, { step: null, nod: -0.12, breath: br(now) }); });
    },
    /** 大门口，两个人 */
    meet({ s, now, p, B }) {
      const v = cam(p, now); estate('dusk', v, now, { lit: 1 });
      lens(v, 1, () => {
        [['son', 150, 1], ['son2', 184, -1], ['son3', 222, -1]].forEach(([w, x, f], n) => person(w, x, 244 + (n % 2) * 3, { k: 0.96, face: f, breath: br(now, n), h1: n === 1 ? [24, -58] : null })); const wv = Math.sin(now * 1.8) * 2;
        const m = p.count > 0.02 ? [26, -72 + Math.max(0, Math.sin(now * 3)) * 3] : p.talk > 0.02 ? [lerp(8, 30, p.talk), lerp(-42, -58 - wv, p.talk)] : null; person('micah', 440, 246, { face: p.look > 0.5 ? -1 : 1, breath: br(now), h1: m, h2: p.count > 0.02 ? [22, -58] : null, lean: 0.05 * p.talk }); if (p.count > 0.4) { const n = 1 + Math.floor(cl(s / 1.5, 0, 2)); for (let i = 0; i < n; i++) limb([[464, 173], [463 + i * 4, 163 - (i === 1 ? 2 : 0)]], FOLK.man.skin, 2.8); }
        const mv = p.lx - B.p.lx > 2; person('levi', p.lx, 248, { face: -1, step: mv ? now * 5 : null, breath: br(now, 2), nod: 0.1, h1: p.ltalk > 0.02 ? [lerp(8, 24, p.ltalk), lerp(-42, -56 + wv, p.ltalk)] : null }); const u = p.drop; bag(lerp(p.lx + 17, p.lx + 26, u), lerp(192, 250, u), lerp(0.85, 1, u)); if (u < 0.3) limb([[p.lx + 14, 168], [p.lx - 7, 186]], '#a86c34', 2.4);
      });
    },
    /** 饭桌上 */
    meal({ now, p }) {
      const v = cam(p, now); room(v, 0); g.fillStyle = 'rgba(70,30,20,.22)'; g.fillRect(-1600, -900, 3600, 2200);
      lens(v, 1, () => { box(60, 234, 290, 7, '#a5563f', 3); box(152, 212, 100, 7, '#7a5238', 3); for (const x of [162, 242]) limb([[x, 218], [x, 238]], '#5a3a28', 5); S.oil(202, 210, 0.9, now); person('son2', 298, 240, { sit: 1, seat: 12, legs: 'cross', face: -1, breath: br(now, 2), h1: [24, -28] }); const q = 0.5 + 0.5 * Math.sin(now * 1.5); person('levi', 268, 244, { sit: 1, seat: 12, legs: 'cross', face: -1, breath: br(now), nod: 0.14, h1: [27, -40], h2: [22, -36] }); const bx = 238, by = 206; poly([[bx - 10, by - 6], [bx + 10, by - 6], [bx + 6, by + 3], [bx - 6, by + 3]], '#c98a4a'); oval(bx, by - 6, 10, 3, '#f3e4bc'); oval(bx + 1, by - 8, 7, 3.4 + q, '#e9d3a0'); person('micah', 154, 244, { sit: 1, seat: 12, legs: 'cross', face: 1, lean: 0.34, breath: br(now, 1), h1: [54, -50 - q * 7], h2: [24, -28] }); limb([[206, 196 - q * 7], [230, 194 - q * 9]], '#8a5a38', 2.6); oval(233, 195 - q * 9, 5, 3, '#8a5a38'); if (q > 0.6) limb([[234, 196 - q * 8], [235, 199]], '#f3e4bc', 2); });
    },
    /** 儿子把圣衣交给他 */
    hand({ now, p }) {
      const v = cam(p, now); chapel(v, now, { ter: 1 });
      lens(v, 1, () => { person('micah', 92, 238, { face: 1, breath: br(now, 1), h1: [14, -50], h2: [11, -46] }); person('levi', 146, 240, { face: 1, breath: br(now), h1: [lerp(10, 30, p.give), lerp(-44, -56, p.give)], h2: [lerp(8, 26, p.give), lerp(-42, -50, p.give)] }); person('son', 206, 240, { face: -1, breath: br(now, 2), h1: [30, -56], h2: [26, -50], nod: 0.1 }); S.folded(lerp(182, 175, p.give), 186, 1); });
    },
    serve,
    /** 睡着了 */
    sleep({ now, p }) {
      const v = cam(p, now); room(v, 1); const f = Math.pow(Math.max(0, Math.sin(now * 0.8)), 26);
      lens(v, 1, () => { if (f > 0.05) { box(181, 87, 40, 38, `rgba(226,234,255,${f * 0.85})`, 2); poly([[181, 125], [221, 125], [330, 244], [240, 244]], `rgba(210,222,255,${f * 0.2})`); } box(108, 232, 172, 10, '#5a4468', 4); const b = br(now) * 1.6; oval(132, 226, 20, 8, '#8a7298'); oval(134, 218, 10, 9.4, '#3a2a22'); oval(136, 219.6, 8.4, 8.4, FOLK.man.skin); poly([[140, 222], [146, 228], [156, 230], [146, 218]], '#3a2a22'); g.beginPath(); g.moveTo(146, 238); g.quadraticCurveTo(152, 212 - b, 178, 212 - b); g.quadraticCurveTo(214, 208 - b, 246, 222); g.quadraticCurveTo(272, 220, 280, 238); g.closePath(); g.fillStyle = '#8f5628'; g.fill(); for (let n = 0; n < 4; n++) limb([[172 + n * 26, 213 + n * 2 - b], [168 + n * 27, 237]], '#b8743a', 3); });
    },
    /** 山路上看得见的一点光，和五个人 */
    night({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 10, 12], hills: ['#2b3260', '#232850'], y: 190 });
      lens(v, 1, () => { g.beginPath(); g.moveTo(-1500, 190); g.bezierCurveTo(-300, 110, 40, 118, 150, 162); g.bezierCurveTo(260, 210, 500, 226, 1900, 236); g.lineTo(1900, 1200); g.lineTo(-1500, 1200); g.closePath(); g.fillStyle = '#2b2c4a'; g.fill(); limb([[460, 268], [350, 250], [250, 232], [190, 202], [130, 178], [116, 150]], '#4a4a6e', 9); S.house(62, 132, 0.95, 0, '#5c5578', '#474263'); put(116, 142, 0.7, () => { box(-30, -50, 60, 50, '#615a80'); box(-34, -56, 68, 8, '#383456'); box(-10, -36, 22, 36, '#ffe2a4'); }); glow(117, 130, 90, 0.8); poly([[108, 144], [128, 144], [250, 236], [190, 236]], 'rgba(255,220,150,.12)'); S.tree(2, 138, 0.75, '#2c4450', '#223641');
        if (p.five > 0.02) five.forEach((w, n) => { const x = lerp(470, 262, p.five) + n * 25; person(w, x, lerp(268, 240, p.five) + n * 4.6, { k: 0.62, face: -1, step: now * 4.6 + n }); }); });
    },
  };
  return all;
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
