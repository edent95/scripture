// 《约书亚记》第 20 章，「讲成故事」的写法：斧头脱了柄，一个人跑了一整天，跑到一座城的门口；很多年以后，他从同一个门口走回家。六块石头，六座城。
// 布景用 joshua-stage.js；林子、城门、街上、沙地上的图是这一章自己画的。倒下的人不画，只画散在地上的柴。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { JOSHUA_FOLK, joshuaStage } from './joshua-stage.js';

const old = (cloth, shade, sash, wrap) => ({ ...FOLK.elder, top: cloth, cloth, shade, sash, wrap, band: sash });
const MORE = {
  ...JOSHUA_FOLK,
  runner: { ...FOLK.man, skin: '#a86f48', hair: '#3a2a22', beard: '#3a2a22', cloth: '#d0a04a', top: '#d0a04a', shade: '#a87e34', sash: '#7a3f2a', gown: 0 },
  neighbor: { ...FOLK.man, skin: '#96603c', hair: '#1d1518', beard: '#1d1518', cloth: '#5a86a0', top: '#5a86a0', shade: '#43687e', sash: '#e0c890', gown: 0 },
  kin: { ...FOLK.man, skin: '#96603c', hair: '#1d1518', beard: '#1d1518', cloth: '#8c3f4a', top: '#8c3f4a', shade: '#6a2d36', sash: '#d9b878', gown: 0 },
  el1: old('#e2d8c0', '#bfb396', '#5a4636', '#f3ecda'), el2: old('#8c97a0', '#6d7780', '#4c5560', '#e2e2da'), el3: old('#a4766a', '#835b50', '#543a34', '#ecd6c4'),
  foreign: { ...FOLK.man2, cloth: '#7a5a9a', top: '#7a5a9a', shade: '#5d4378', sash: '#e8c060', wrap: '#e8b860', band: '#5d4378' },
};
const GATE = { cx: 200, cy: 150, z: 1, mx: 120, hands: 0, tell: 0, es: 1, ex: 306, stop: 0, bx: -420, up: 0, dark: 0 };
const START = {
  camp: { cx: 200, cy: 146, z: 0.8, light: 0 }, campB: { cx: 220, cy: 150, z: 1.2, light: 0 }, moses: { cx: 200, cy: 146, z: 0.95 },
  lane: { cx: 200, cy: 150, z: 0.9 }, laneB: { cx: 200, cy: 150, z: 0.85 }, woods: { cx: 210, cy: 146, z: 0.95 }, birds: { cx: 220, cy: 110, z: 0.95 }, call: { cx: 240, cy: 160, z: 1.1 },
  loaf: { cx: 200, cy: 150, z: 1 }, peg: { cx: 200, cy: 140, z: 1.1 }, far: { cx: 220, cy: 150, z: 0.95 }, edge: { cx: 180, cy: 156, z: 1.1 }, village: { cx: 220, cy: 150, z: 1 },
  stream: { cx: 180, cy: 156, z: 1, x: 60 }, back: { cx: 200, cy: 150, z: 1.1, near: 0 }, hill: { cx: 220, cy: 150, z: 1 },
  gate: { ...GATE, mx: -60 }, gateDay: { ...GATE, mx: 250, cx: 230, z: 1.2 }, gateHome: { ...GATE, mx: 262, cx: 230, z: 1.1 }, gateOpen: { ...GATE, mx: -900, cx: 170, z: 0.85 },
  trial: { cx: 200, cy: 150, z: 0.9 }, mason: { cx: 200, cy: 150, z: 1 }, top: { cx: 180, cy: 150, z: 0.95 }, street: { cx: 200, cy: 150, z: 1 }, mourn: { cx: 200, cy: 150, z: 1.05 },
  house: { cx: 230, cy: 150, z: 1 }, sand: { cx: 200, cy: 146, z: 1, line: 0, west: 0, east: 0, paths: 0 }, night: { cx: 200, cy: 146, z: 0.9 }, pack: { cx: 190, cy: 150, z: 0.9 },
};
export const BEATS = chain(START, [
  ['仗打完了，地也分好了', 'camp', 7, { cx: 214, cy: 156, z: 1.05 }],
  ['你们要为自己定出逃城', 'camp', 7, { cx: 146, cy: 150, z: 1.6, light: 1 }],
  ['约书亚还记得他举的例子', 'moses', 7, { cx: 190, cy: 160, z: 1.3 }],
  ['一早扛着斧头出门', 'lane', 7, { cx: 204, cy: 172, z: 1.5 }],
  ['到了林子里，一个站在这边砍', 'woods', 9, { cx: 190, cy: 160, z: 1.2 }],
  ['鸟一下子全飞走了', 'birds', 5, { cx: 220, cy: 66, z: 1.05 }],
  ['他喊邻居的名字', 'call', 7, { cx: 206, cy: 180, z: 1.6 }],
  ['他没有恨过这个人', 'loaf', 7, { z: 1.25 }],
  ['死者的近亲有责任替死者讨命', 'peg', 8, { cy: 132, z: 1.5 }],
  ['他得先跑得到', 'far', 7, { cx: 214, cy: 168, z: 1.25 }],
  ['跑出林子才发现', 'edge', 6, { cx: 214, cy: 172, z: 1.5 }],
  ['死者的哥哥拿起刀', 'village', 7, { cx: 230, cy: 168, z: 1.4 }],
  ['他跑过麦田，蹚过一条溪', 'stream', 8, { x: 300, cx: 236, cy: 172, z: 1.35 }],
  ['路的那一头有一个很小的人影', 'back', 8, { cx: 180, cy: 166, z: 1.5, near: 1 }],
  ['前面的山上有一座城', 'hill', 7, { cx: 246, cy: 156, z: 1.3 }],
  ['到了门口，他停住了', 'gate', 8, { mx: 150, cx: 222, cy: 150, z: 0.95 }],
  ['先伸出两只空手给他们看', 'gate', 7, { mx: 196, hands: 1, cx: 252, cy: 176, z: 1.75 }],
  ['那棵树，那把斧头，那根木柄', 'gate', 7, { hands: 0, tell: 1, cx: 212, cy: 170, z: 2.5 }],
  ['坡下已经有脚步声了', 'gate', 6, { cx: 90, cy: 170, z: 0.95, bx: -110 }],
  ['最老的一个站起来，把路让开', 'gate', 7, { tell: 0, es: 0, mx: 244, cx: 252, cy: 160, z: 1.4, bx: -30 }],
  ['老人站在门当中，没有动', 'gate', 7, { ex: 232, stop: 1, mx: 266, bx: 150, up: 1, cx: 200, cy: 162, z: 1.4 }],
  ['长老们不可把这个杀人的人交在他手里', 'gate', 8, { cx: 224, cy: 156, z: 2.1 }],
  ['拿刀的人在门外站了很久', 'gate', 8, { up: 0, stop: 0.3, dark: 1, cx: 172, cy: 158, z: 1.6 }],
  ['他要受审，当着会众', 'trial', 7, { cx: 200, cy: 164, z: 1.3 }],
  ['审过了，他还是不能回家', 'gateDay', 8, { mx: 214, cx: 180, cy: 156, z: 1.15 }],
  ['他替人修墙，搬石头', 'mason', 7, { cx: 190, cy: 168, z: 1.45 }],
  ['傍晚他常常爬上城墙', 'top', 8, { cx: 200, cy: 142, z: 1.25 }],
  ['他们叫他的名字了', 'street', 7, { cx: 206, cy: 172, z: 1.5 }],
  ['满城的人都在哭', 'mourn', 7, { cx: 200, cy: 160, z: 1.2 }],
  ['他走到城门口，站住了', 'gateHome', 7, { mx: 222, cx: 214, cy: 164, z: 1.7 }],
  ['回到他自己的城、他自己的家', 'house', 7, { cx: 250, cy: 164, z: 1.5 }],
  ['还是那条路。这一次', 'laneB', 8, { cx: 210, cy: 168, z: 1.35 }],
  ['摩西讲的是一个例子', 'campB', 6, { cx: 160, cy: 156, z: 1.6 }],
  ['用杖在沙地上画了一条弯弯的线', 'sand', 7, { line: 1, z: 1.1 }],
  ['河这边放三块石头', 'sand', 7, { west: 1, cx: 150, cy: 150, z: 1.5 }],
  ['河那边也是三块', 'sand', 7, { east: 1, cx: 250, cy: 150, z: 1.5 }],
  ['不管从哪里跑，总有一座城在前面', 'sand', 7, { paths: 1, cx: 200, cy: 146, z: 0.95 }],
  ['这些门也给外族人开着', 'gateOpen', 7, { cx: 196, cy: 156, z: 1.2 }],
  ['就有一个人正在路上跑', 'night', 8, { cx: 214, cy: 160, z: 1.25 }],
  ['行李早就捆好了', 'pack', 8, { cx: 200, cy: 164, z: 1.3 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), J = joshuaStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, sky, bush, rock, house, wheat, tree, jar } = S;
  const ov = (x) => ((x % 1) + 1) % 1, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const shade = (x, y, w = 24) => oval(x, y + 1, w, 4.6, 'rgba(50,30,20,.17)');
  /** 斧柄从手 (x, y) 沿 rot 伸出去，head 1 有斧头 */
  const axe = (x, y, rot, head = 1, k = 1) => put(x, y, k, () => { limb([[-12, 0], [38, 0]], '#8a5a34', 4); if (head) blade(38, 0); }, rot);
  const blade = (x, y, rot = 0, k = 1) => put(x, y, k, () => { poly([[-5, -5], [5, -5], [9, 13], [-9, 13]], '#c3c9cc'); limb([[-9, 13], [9, 13]], '#eef2f2', 2); box(-6, -7, 12, 8, '#8d979c', 1); }, rot);
  const knife = (x, y, rot) => put(x, y, 1, () => { limb([[-7, 0], [3, 0]], '#5a3626', 5); poly([[4, -4], [30, -5], [40, 1], [30, 4], [4, 4]], '#d5dadb'); limb([[5, 3.4], [30, 3.6], [39, 1]], '#8d979c', 1.4); }, rot);
  const shoe = (x, y, k = 1, rot = 0) => put(x, y, k, () => { limb([[-10, 0], [10, 0]], '#8a5232', 5); limb([[-6, -2], [0, -7], [6, -2]], '#6d3c24', 2); }, rot);
  const loaf = (x, y, k = 1, half = 0) => put(x, y, k, () => { g.save(); if (half) { g.beginPath(); g.rect(-30, -20, 32, 40); g.clip(); } oval(0, 0, 20, 9, '#b9773a'); oval(0, -2, 18, 7, '#d99c56'); for (const u of [-9, 0, 9]) limb([[u - 3, -6], [u + 2, 1]], '#a86a30', 1.8); g.restore(); if (half) poly([[1, -9], [5, -5], [2, -1], [5, 4], [1, 8]], '#f3dcae'); });
  const sticks = (x, y, k = 1, tied = 1) => put(x, y, k, () => { for (let n = 0; n < 9; n++) { const r = tied ? 0 : (RN[n + 4] - 0.5) * 1.6, u = tied ? 0 : (RN[n + 20] - 0.5) * 60, yy = tied ? -2 - (n % 4) * 4 : -2 + RN[n + 40] * 9; limb([[u - 24 * Math.cos(r), yy - 12 * Math.sin(r)], [u + 24 * Math.cos(r), yy + 12 * Math.sin(r)]], n % 2 ? '#7a5236' : '#94663f', 3.4); } if (tied) for (const u of [-10, 10]) limb([[u, 1], [u, -17]], '#e0c890', 2.4); });
  const trunk = (x, y, k, c = '#6a4a38') => put(x, y, k, () => { poly([[-13, 0], [-8, -30], [-8, -420], [9, -420], [9, -30], [15, 0]], c); poly([[4, 0], [3, -420], [9, -420], [9, -30], [15, 0]], 'rgba(30,14,10,.2)'); for (let n = 0; n < 5; n++) limb([[-3, -40 - n * 46], [-1, -62 - n * 46]], 'rgba(30,14,10,.22)', 2); });
  const forest = (v, now, cut = 0) => {
    S.wash(['#6f9f8a', '#a3c09a', '#dfe3b4'], -120, 210); lens(v, 0.4, () => { for (let n = -9; n < 16; n++) trunk(n * 62 + RN[n + 20] * 26, 216, 0.55, '#7f9a82'); glow(220, 80, 220, 0.4, '255,246,200'); }); lens(v, 0.65, () => { box(-1500, 206, 3400, 500, '#7f9a62'); for (let n = -7; n < 13; n++) trunk(n * 96 + RN[n + 50] * 40, 222, 0.8, '#5f7560'); for (let n = -16; n < 26; n++) oval(n * 56, -70 + RN[n + 80] * 40, 60, 52, n % 2 ? '#5f8a5c' : '#6f9a66'); });
    lens(v, 1, () => { flat(222, '#8aa262'); for (let n = 0; n < 40; n++) { const x = -600 + RN[n] * 1600, y = 232 + RN[n + 60] * 60; for (const u of [-3, 0, 3]) limb([[x + u, y], [x + u * 2, y - 8]], '#6f8a4a', 1.8); } for (const [x, k] of [[-190, 1], [-60, 0.9], [430, 1], [560, 1.1]]) trunk(x, 234, k); for (const [x, y, k] of [[-120, 236, 1.2], [480, 236, 1.3], [20, 232, 0.8]]) bush(x, y, k, '#5f8a52'); trunk(236, 238, 1.25); if (cut) poly([[219, 182], [236, 188], [219, 200]], '#e6c891'); });
  };
  const gy = (x) => 242 + Math.max(0, 96 - x) * 0.2;
  /** 城门外面：右边是墙和门，左边是坡 */
  const gateway = (time, folk) => ({ s, now, p, B }) => {
    const v = cam(p, now), day = time === 'day', c = J.tone('#d8bb8e', time), d = J.tone('#b3936a', time), e = J.tone('#8f7250', time), tr = J.tone;
    J.air(v, now, time); lens(v, 0.6, () => { for (const [x, k] of [[-120, 0.5], [-40, 0.4], [40, 0.45]]) J.olive(x, 214, k, time); });
    lens(v, 1, () => {
      const q = [[-1500, 900]]; for (let x = -1500; x <= 100; x += 40) q.push([x, 228 + Math.max(0, 96 - x) * 0.2]); q.push([1900, 228], [1900, 900]); poly(q, tr('#b9a873', time)); poly([[-1500, 566], [90, 236], [330, 236], [300, 300], [-1500, 700]], tr('#d6bf90', time));
      box(150, 50, 1700, 186, c); box(150, 42, 1700, 11, d); for (let x = 154; x < 1000; x += 32) { box(x, 26, 19, 17, c); for (let r = 0; r < 5; r++) box(x + (r % 2) * 14, 66 + r * 32, 21, 11, 'rgba(100,66,40,.14)', 2); }
      // 门洞里的街
      const dk = day ? 0 : 1; box(212, 96, 72, 142, day ? '#c8d8c8' : '#7a4a50'); for (const [x, h] of [[214, 62], [246, 78], [268, 54]]) { box(x, 232 - h, 26, h, tr('#c79f70', time)); box(x + 8, 236 - h + 14, 8, 11, dk ? '#ffcf82' : '#5a4030'); } box(212, 226, 72, 14, tr('#cfb380', time)); if (dk) glow(248, 180, 90, 0.5, '255,196,110');
      const DOOR = tr('#7a5236', time); for (const f of [0, 1]) { const x = f ? 284 : 196; box(x, 98, 16, 140, DOOR); for (const y of [118, 166, 212]) box(x, y, 16, 5, e); }
      for (const x of [160, 296]) { if (x === 160) box(158, 20, 42, 220, d); else box(298, 20, 42, 220, d); } for (const x of [152, 292]) { box(x, 10, 54, 12, c, 1); for (let n = 0; n < 3; n++) box(x + 2 + n * 18, -2, 12, 13, d); } box(198, 76, 104, 24, d); box(198, 97, 104, 5, e); box(198, 70, 104, 7, c);
      box(346, 214, 120, 24, e, 3); box(344, 210, 124, 7, tr('#cdb592', time), 2);
      if (p.dark > 0.01) box(-1600, -900, 3600, 2200, `rgba(24,20,62,${0.42 * p.dark})`);
      const lead = p.ex, mv = Math.abs(p.mx - B.p.mx) > 2, em = Math.abs(p.ex - B.p.ex) > 2, bm = Math.abs(p.bx - B.p.bx) > 2, inside = p.es < 0.5 && !day;
      // 进了门的人画在门框里
      const man = () => { if (p.mx < -500) return; const run = mv && B.p.mx - p.mx > 30 && time === 'dusk', f = day ? -1 : 1, x = p.mx + (inside ? 0 : 0); if (!inside) shade(x, gy(x)); person('runner', x, gy(x) - (inside ? 6 * ramp(p.mx, 196, 244) + 6 * ramp(p.mx, 246, 266) : 0), { face: f, k: inside ? lerp(1, 0.9, ramp(p.mx, 196, 244)) - 0.12 * ramp(p.mx, 246, 266) : 1, step: mv ? now * (run ? 11 : 6) : null, lean: run ? 0.26 : p.hands * 0.12 + p.tell * 0.2 + (day ? 0 : 0.06), nod: p.tell * 0.42, breath: Math.sin(now * (p.hands || (!mv && !day && p.tell < 0.1) ? 5 : 1.4)) * 1, h1: p.hands > 0.05 ? [lerp(8, 34, p.hands), lerp(-42, -56, p.hands)] : p.tell > 0.3 ? [13, -44] : run ? [20 + Math.sin(now * 11) * 9, -58] : null, h2: p.hands > 0.05 ? [lerp(0, 30, p.hands), lerp(-42, -48, p.hands)] : p.tell > 0.3 ? [10, -43] : run ? [-2 - Math.sin(now * 11) * 9, -56] : null }); };
      const elder = () => { const x = p.ex, up = 1 - p.es; shade(x, 241); person('el1', x, 242, { face: -1, sit: p.es, seat: 27, step: em ? now * 5 : null, h1: p.stop > 0.05 ? [lerp(12, 34, p.stop), lerp(-44, -78, p.stop)] : up > 0.9 && B.p.stop === 0 ? [28, -52] : [24, -42], breath: br(now) }); if (p.stop < 0.05) limb([[x - 25, 242], [x - 25, 176]], '#7a5030', 3.2); };
      if (day) { for (const [w, x] of [['el2', 372], ['el3', 410]]) person(w, x, 240, { face: -1, sit: 1, seat: 27, breath: br(now, x), h1: [24, -40] }); }
      else { for (const [w, x, n] of [['el2', 366, 1], ['el3', 404, 2], ['elder', 442, 3]]) person(w, x, 240, { face: -1, sit: 1, seat: 27, lean: 0.08, breath: br(now, n), nod: p.tell * 0.1, h1: n === 2 ? [24, -58] : [22, -38] }); }
      if (p.mx > 226 && p.es < 0.99) { man(); if (!day) elder(); } else { if (!day) { box(290, 216, 34, 24, e, 3); elder(); } man(); }
      if (p.bx > -400) { const x = p.bx, y = gy(x); shade(x, y); const run = bm && p.up < 0.9; person('kin', x, y, { face: 1, step: bm ? now * 10 : null, lean: run ? 0.24 : 0.06 + 0.1 * p.up, nod: 0.3 * (1 - p.up) * (p.dark), h1: [lerp(12, 30, p.up), lerp(-42, -66, p.up)], breath: Math.sin(now * 3) * 0.8 }); knife(x + lerp(12, 31, p.up), y + lerp(-41, -67, p.up), lerp(p.dark > 0.1 ? 1.4 : 0.6, -0.7, p.up)); }
      if (folk) folk({ s, now, p });
    });
  };
  const pair = (now, w, x, y, o) => { shade(x, y); person(w, x, y, { step: now * 5.2, ...o }); };
  /** 走在田边的路 */
  const lane = (v, now, time, roll) => { J.air(v, now, time); lens(v, 0.55, () => { for (let n = -8; n < 14; n++) J.olive(n * 84 - ov(roll * 0.4) * 84, 212, 0.4, time); }); lens(v, 1, () => { flat(216, J.tone('#a9b06a', time)); poly([[-1500, 230], [1900, 230], [1900, 262], [-1500, 262]], J.tone('#dcc596', time)); const o = ov(roll) * 90; for (let n = -12; n < 20; n++) { const x = n * 90 - o; if (n % 1 === 0) { for (const u of [-3, 0, 3]) limb([[x + u, 226], [x + u * 2, 217]], J.tone('#7f9a4a', time), 2); oval(x + 40, 250, 11, 2.4, 'rgba(110,80,40,.2)'); } } }); };
  return {
    /** 大家在搭房子 */
    camp({ s, now, p }) {
      const v = cam(p, now); J.hills(v, now, { time: 'day', town: 0 });
      lens(v, 1, () => {
        house(300, 230, 1.25); house(398, 228, 1.1); const h = 34; box(212, 230 - h, 60, h, '#cfae7e'); for (let r = 0; r < 3; r++) for (let n = 0; n < 5; n++) box(214 + n * 12 - (r % 2) * 2, 232 - h + r * 11, 9, 8, 'rgba(110,76,46,.18)', 1); limb([[206, 232], [226, 150]], '#8a5a34', 3); limb([[216, 232], [236, 150]], '#8a5a34', 3); for (let n = 0; n < 6; n++) limb([[208 + n * 3.2, 222 - n * 13], [218 + n * 3.2, 222 - n * 13]], '#8a5a34', 2.4);
        J.wee(236, 197, 1.2, '#a8543a', now, { face: 1 }); J.wee(258, 197, 1.2, '#5a8a94', now, { face: -1 }); for (let n = 0; n < 3; n++) { const u = ov(now * 0.05 + n / 3); J.wee(lerp(430, 280, u), 243 + n * 3, 1.25, ['#8f9a5a', '#c9b48a', '#a86a7a'][n], now, { walk: 1, face: -1, load: 1 }); }
        S.above(140, 226, p.light, now); shade(140, 246); person('joshuagray', 140, 246, { face: 1, nod: -0.12 * p.light, breath: br(now), h1: p.light > 0.5 ? [16, -58] : [20, -50] }); if (p.light < 0.5) S.staff(161, 246, 66); else limb([[122, 246], [118, 182]], '#8a5a34', 3);
      });
    },
    campB({ now, p }) {
      const v = cam(p, now); J.hills(v, now, { time: 'day', town: 1 });
      lens(v, 1, () => { shade(140, 246); shade(210, 246); shade(250, 244); person('officer', 210, 246, { face: -1, breath: br(now, 1), h1: [20, -46] }); person('el2', 250, 244, { face: -1, breath: br(now, 2) }); person('joshuagray', 140, 246, { face: 1, breath: br(now), h1: [30, -64 + Math.sin(now * 1.6) * 3] }); });
    },
    /** 摩西当年讲的时候 */
    moses({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [320, 140, 22], hills: ['#8a5a78', '#6b4666'], y: 206 });
      lens(v, 1, () => { flat(224, '#9a6e54'); S.tent(360, 230, 1, 1); S.tent(-60, 230, 1.1, 1, '#5a4048', '#432f38'); rock(120, 252, 1.5, '#a8866e', '#85674f'); shade(122, 250); person('mosesold', 120, 238, { face: 1, breath: br(now), h1: [31, -72 + Math.sin(now * 1.4) * 3] }); limb([[106, 240], [102, 160]], '#7a5030', 3.4); [['joshua', 200], ['brother2', 236], ['woman2', 272], ['man2', 306]].forEach(([w, x], n) => { shade(x, 252); person(w, x, 252 + (n % 2) * 3, { face: -1, sit: 1, seat: 10, nod: -0.08, breath: br(now, n) }); }); });
    },
    /** 两个邻居上路 */
    lane({ s, now, p }) {
      const v = cam(p, now); lane(v, now, 'dawn', now * 0.5);
      lens(v, 1, () => { const b = ramp(s, 1.4, 2.6); pair(now, 'neighbor', 248, 250, { face: -1, step: null, h1: null, a: 0 }); pair(now, 'runner', 168, 250, { face: 1, h1: [lerp(14, 33, b), lerp(-46, -58, b)], h2: [8, -78] }); axe(160, 172, -2.6); pair(now + 0.8, 'neighbor', 228, 248, { face: 1, h1: [lerp(16, 22, b), lerp(-46, -62, b)], h2: [-24, -56] }); limb([[222, 178], [236, 158]], '#8a5a34', 0.1); loaf(203, 189, 0.62, 1); put(245, 184, 0.62, () => loaf(0, 0, 1, 1), Math.PI); });
    },
    laneB({ now, p }) {
      const v = cam(p, now); lane(v, now, 'dawn', now * 0.32);
      lens(v, 1, () => { pair(now * 0.72, 'runner', 190, 250, { face: 1, h1: [15, -62] }); limb([[196, 182], [170, 196]], '#8a5a34', 3); oval(166, 200, 11, 10, '#b8804e'); limb([[160, 192], [172, 193]], '#8a5a34', 2.4); });
    },
    /** 林子里：斧头脱了柄 */
    woods({ s, now, p }) {
      const v = cam(p, now); forest(v, now, 1);
      lens(v, 1, () => {
        const T = 4.6, c = s < T ? s : T, u = ov(c / 1.55), up = s >= T + 0.4 ? 0 : u < 0.62 ? ramp(u, 0, 0.55) : 1 - ramp(u, 0.62, 0.74), off = s > T - 0.35, a = lerp(0.12, -2.1, up);
        const nx = 330; if (s < 2.9) { const k = s; shade(nx, 246); person('neighbor', nx, 246, { face: 1, lean: 0.8, h1: [30 + Math.sin(k * 3) * 4, -12], h2: [16, -30] }); }
        for (const [x, y, k] of [[318, 252, 1.5], [364, 254, 1.8], [402, 252, 1.4]]) bush(x, y, k, '#4f7a48'); if (s >= 2.9 && s < 5.2) for (let n = 0; n < 3; n++) limb([[340 + n * 9, 226], [338 + n * 10, 208 - Math.sin(s * 5) * 3]], '#94663f', 3);
        sticks(286, 250, 0.7);
        const hx = lerp(34, 6, up), hy = lerp(-60, -100, up), still = s > T + 0.4; shade(178, 248); person('runner', 178, 248, { face: 1, lean: lerp(0.24, -0.08, up), h1: still ? [30, -62] : [hx, hy], h2: still ? [24, -58] : [hx - 5, hy + 4], breath: br(now) }); axe(178 + (still ? 30 : hx), 248 + (still ? -62 : hy), still ? -0.5 : a, off ? 0 : 1);
        if (off) { const f = ramp(s, T - 0.35, T + 0.55); if (f < 1) blade(lerp(206, 352, f), lerp(160, 212, f) - Math.sin(Math.PI * f) * 50, f * 9, 0.95); }
      });
    },
    birds({ s, now, p }) {
      const v = cam(p, now); forest(v, now);
      lens(v, 1, () => { for (let n = 0; n < 26; n++) { const t = Math.max(0, s - RN[n] * 0.7), x = 60 + RN[n + 20] * 300 + (RN[n + 40] - 0.4) * t * 90, y = 130 - RN[n + 60] * 60 - t * (34 + RN[n + 80] * 40), w = Math.sin(now * 13 + n * 2) * 6; if (y < -300) continue; limb([[x - 9, y - w], [x, y], [x + 9, y - w]], '#2f3a34', 2.8); } for (let n = 0; n < 14; n++) { const t = ov(now * 0.12 + RN[n + 9]); oval(40 + RN[n + 30] * 330 + Math.sin(now + n) * 12, -30 + t * 240, 4, 2, `rgba(96,132,70,${Math.sin(Math.PI * t)})`, now + n); } });
    },
    /** 灌木后面：散了一地的柴 */
    call({ s, now, p }) {
      const v = cam(p, now); forest(v, now, 1);
      lens(v, 1, () => { sticks(262, 254, 1, 0); const k = ramp(s, 0.4, 1.6); shade(180, 250, 30); person('runner', 176, 250, { face: 1, sit: k, seat: lerp(47, 14, k), lean: 0.3, nod: 0.12, h1: [32, lerp(-50, -34, k)], h2: [28, lerp(-46, -24, k)], breath: Math.sin(now * 4) }); axe(140, 254, 0.1, 0); for (const [x, y, q] of [[318, 262, 1.6], [362, 266, 1.9]]) bush(x, y, q, '#4f7a48'); });
    },
    /** 树桩上，另一半饼 */
    loaf({ now, p }) {
      const v = cam(p, now); S.wash(['#5f8a5c', '#86a868', '#9db574']); lens(v, 0.6, () => { for (let n = -5; n < 10; n++) trunk(n * 120 + 30, 260, 1.1, '#5f7560'); });
      lens(v, 1, () => { flat(226, '#7f9a58'); poly([[118, 176], [282, 176], [300, 268], [98, 268]], '#7a5438'); oval(200, 176, 82, 20, '#d9b27c'); for (const r of [0.74, 0.46]) { g.beginPath(); g.ellipse(196, 176, 82 * r, 20 * r, 0, 0.5, 5.6); g.strokeStyle = '#bb905a'; g.lineWidth = 2; g.stroke(); } poly([[146, 172], [226, 160], [262, 178], [184, 192]], '#5a86a0'); limb([[150, 174], [184, 190], [258, 178]], '#e0c890', 2); loaf(208, 164, 1.7, 1); for (const [x, y] of [[226, 176], [238, 172], [220, 182]]) oval(x, y, 2, 1.4, '#e8c890'); const t = ov(now * 0.1); oval(140 + t * 90, 40 + t * 120, 6, 3, `rgba(190,170,70,${Math.sin(Math.PI * t)})`, now); });
    },
    /** 墙上挂着的刀 */
    peg({ now, p }) {
      const v = cam(p, now); S.wash(['#6d4a40', '#946a50', '#a87a58']);
      lens(v, 1, () => { box(-1600, 228, 3600, 700, '#6a4838'); for (let n = 0; n < 34; n++) box(-600 + RN[n] * 1500, -40 + RN[n + 40] * 250, 26, 4, 'rgba(60,34,26,.17)', 2); poly([[60, 60], [104, 60], [280, 230], [180, 230]], 'rgba(255,226,170,.14)'); box(60, 40, 44, 50, '#f0cf98', 3); limb([[180, 96], [252, 96]], '#4a2e22', 5); limb([[216, 96], [216, 106]], '#e0c890', 2.4); const w = Math.sin(now * 1.2) * 0.05; put(216, 106, 1.35, () => knife(0, 8, Math.PI / 2), w); person('kin', 118, 246, { face: 1, nod: -0.1, breath: br(now), h1: [14, -44] }); jar(306, 236, 1.1); jar(334, 238, 0.8, '#a8543a'); });
    },
    /** 一条很长的路 */
    far({ now, p }) { const v = cam(p, now); J.hills(v, now, { time: 'day' }); lens(v, 1, () => { const x = 96 + ov(now * 0.03) * 120; J.wee(x, 246, 1.5, '#d0a04a', now * 1.9, { walk: 1 }); oval(x - 14, 246, 8, 2.4, 'rgba(235,215,170,.7)'); }); },
    /** 出了林子，把木柄扔掉 */
    edge({ s, now, p }) {
      const v = cam(p, now); J.air(v, now, 'day'); lens(v, 0.7, () => { box(-1500, 214, 3400, 600, '#9fa86a'); for (let n = -14; n < 1; n++) S.tree(n * 46 + 60, 222, 1, '#4f7a52', '#3f6644'); });
      lens(v, 1, () => { flat(226, '#b9b272'); const o = ov(now * 1.1) * 120; for (let n = -8; n < 12; n++) { const x = n * 120 - o; for (const u of [-3, 0, 3]) limb([[x + u, 238], [x + u * 2, 228]], '#8a9450', 2); oval(x + 60, 266, 14, 2.4, 'rgba(110,90,40,.2)'); } const t = ramp(s, 2.2, 3.4), w = Math.sin(now * 11); shade(200, 254); person('runner', 200, 254, { face: 1, step: now * 11, lean: 0.24, h1: t > 0 ? [lerp(26, 6, t), lerp(-70, -96, Math.sin(Math.PI * Math.min(1, t)))] : [28, -70], h2: [w * 9, -56] }); if (t < 0.4) axe(228, 184, -1, 0, 0.9); else if (t < 1) { const f = (t - 0.4) / 0.6; axe(lerp(200, 90, f), lerp(150, 250, f * f), -1 - f * 6, 0, 0.9); } });
    },
    /** 死者家门口 */
    village({ s, now, p }) {
      const v = cam(p, now); J.air(v, now, 'day'); lens(v, 0.7, () => { box(-1500, 212, 3400, 500, '#b9a873'); for (const [x, k] of [[-80, 1], [60, 0.9], [420, 1.1], [560, 1]]) house(x, 220, k); });
      lens(v, 1, () => { flat(226, '#cdb384'); house(150, 236, 2.3); house(-120, 234, 2.1); [['woman', 84, 1], ['woman2', 58, 1]].forEach(([w, x], n) => { shade(x, 246); person(w, x, 246, { face: 1, nod: 0.5, lean: 0.14, h1: [13, -84], h2: [10, -82], breath: Math.sin(now * 3 + n) }); }); J.wee(330, 236, 2, '#8f9a5a', now, { face: -1 }); J.wee(352, 238, 2, '#c9b48a', now, { face: -1 }); const x = lerp(160, 290, ramp(s, 0.8, 4.6)), m = s > 0.8 && s < 4.6; shade(x, 252); person('kin', x, 252, { face: 1, step: m ? now * 7 : null, lean: 0.12, h1: [28, -58] }); knife(x + 29, 193, -0.4); });
    },
    /** 麦田尽头的一条溪 */
    stream({ s, now, p, B }) {
      const v = cam(p, now); J.air(v, now, 'noon');
      lens(v, 1, () => { flat(216, '#c9b468'); wheat(-420, 170, 230, 46, now); wheat(330, 760, 230, 46, now); flat(238, '#a9a860'); poly([[150, 236], [280, 236], [330, 420], [70, 420]], '#4f97ae'); for (let n = 0; n < 12; n++) { const u = ov(now * 0.14 + n / 12), y = 240 + u * 90; limb([[176 + RN[n] * 70, y], [190 + RN[n] * 70, y]], 'rgba(240,248,246,.55)', 1.8); } for (const [x, y] of [[146, 244], [286, 246], [128, 262], [306, 268]]) rock(x, y, 0.6); const x = p.x, wet = x > 160 && x < 272, mv = B.p.x - x > 2; person('runner', x, 254 + (wet ? 8 : 0), { face: 1, step: mv ? now * 9 : now * 9, lean: 0.24, h1: [22 + Math.sin(now * 9) * 8, -58], h2: [-Math.sin(now * 9) * 8, -56] }); if (wet) J.wade(x, now, { time: 'noon', y: 258 }); if (x > 214) { const f = ramp(x, 214, 300); shoe(212 - f * 6, 262 + f * 12, 0.95, Math.sin(now * 2) * 0.2); limb([[196, 268 + f * 12], [226, 268 + f * 12]], 'rgba(240,248,246,.7)', 2); } });
    },
    /** 回头看 */
    back({ s, now, p }) {
      const v = cam(p, now); J.air(v, now, 'dusk'); lens(v, 0.6, () => { for (const [x, k] of [[-60, 0.5], [330, 0.55], [420, 0.5]]) J.olive(x, 216, k, 'dusk'); });
      lens(v, 1, () => { flat(214, J.tone('#b3a468', 'dusk')); poly([[122, 214], [130, 214], [330, 420], [40, 420]], J.tone('#dcc596', 'dusk')); const k = lerp(0.42, 1.35, ramp(s, 1.6, 6)); oval(126, lerp(217, 226, k - 0.4), 7 * k, 1.6 * k, 'rgba(60,30,30,.25)'); J.wee(126, lerp(217, 226, k - 0.4), k, '#8c3f4a', now * 1.8, { walk: 1, time: 'dusk' }); limb([[126 + 5 * k, lerp(217, 226, k - 0.4) - 18 * k], [126 + 11 * k, lerp(217, 226, k - 0.4) - 24 * k]], '#eef0e6', 1.6 * k); shade(238, 256); person('runner', 238, 256, { face: -1, lean: 0.12, h1: [15, -40], h2: [8, -38], breath: Math.sin(now * 6) * 1.6 }); });
    },
    hill({ s, now, p }) { const v = cam(p, now); J.hills(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => { const x = lerp(130, 176, ramp(s, 0, 6)); shade(x, 250); person('runner', x, 250, { face: 1, k: 0.9, step: now * 9, lean: 0.28, h1: [22 + Math.sin(now * 9) * 8, -58], h2: [-Math.sin(now * 9) * 8, -56] }); }); },
    gate: gateway('dusk'), gateDay: gateway('day'), gateHome: gateway('day'),
    gateOpen: gateway('day', ({ s, now }) => { const x = lerp(20, 176, ramp(s, 0.2, 6)); S.donkey(x - 66, 246, 1, now, { load: 1, go: 1 }); for (const [w, u, k] of [['foreign', 0, 1], ['hagar', -30, 0.96], ['child', 30, 0.62]]) { shade(x + u, 246); person(w, x + u, 246, { k, step: now * 5 + u }); } }),
    /** 会众中间 */
    trial({ now, p }) {
      const v = cam(p, now); J.hills(v, now, { time: 'day', road: 0 });
      lens(v, 1, () => { J.folk(-260, 660, 228, 37, now, { k: 1.8, spread: 10 }); flat(240, 'rgba(159,168,106,0)'); shade(200, 254); person('runner', 200, 254, { face: 1, nod: 0.2, h1: [20, -52 + Math.sin(now * 1.8) * 3], h2: [16, -46], breath: br(now) }); [['el1', 266], ['el2', 298], ['el3', 330]].forEach(([w, x], n) => { shade(x, 254); person(w, x, 254, { face: -1, sit: 1, seat: 24, breath: br(now, n) }); box(x - 6, 232, 22, 22, '#a8967e', 4); }); [['woman2', 110], ['kin', 76]].forEach(([w, x], n) => { shade(x, 254); person(w, x, 254, { face: 1, breath: br(now, n) }); }); });
    },
    /** 修墙 */
    mason({ now, p }) {
      const v = cam(p, now); J.air(v, now, 'day'); lens(v, 0.7, () => { box(-1500, 214, 3400, 500, '#c4a878'); for (let n = -6; n < 11; n++) house(n * 104 + 20, 220 - RN[n + 20] * 8, 1.2 + RN[n + 40] * 0.4); });
      lens(v, 1, () => { flat(228, '#cdb384'); for (let r = 0; r < 5; r++) for (let n = 0; n < 14; n++) { const x = 232 + n * 36 + (r % 2) * 14; if (x < 236 + r * 12) continue; box(x, 220 - r * 19, 33, 17, n % 3 ? '#b8a286' : '#a48e72', 4); } const u = ov(now * 0.13), lift = u < 0.5 ? ramp(u, 0.1, 0.4) : 1 - ramp(u, 0.7, 0.9); shade(184, 250); person('runner', 184, 250, { face: 1, lean: 0.5 * (1 - lift), h1: [32, lerp(-22, -66, lift)], h2: [27, lerp(-18, -62, lift)] }); if (u < 0.72) box(208, 250 + lerp(-26, -72, lift), 28, 17, '#c6b196', 4); else box(244, 163, 33, 17, '#b8a286', 4); axe(110, 262, 0.05, 1, 0.9); for (const [x, y] of [[96, 246], [128, 250]]) rock(x - 30, y + 6, 0.9); shade(320, 250); person('man2', 342, 250, { face: -1, h1: [24, -66] }); });
    },
    /** 城墙上，望着山那边 */
    top({ now, p }) {
      const v = cam(p, now); J.air(v, now, 'dusk', { sun: [96, 148, 20] }); lens(v, 0.4, () => { house(78, 208, 0.2, 1); J.plume(82, 196, 0.42, now, 0.9); });
      lens(v, 1, () => { for (let n = -26; n < 40; n++) box(n * 40, 196, 25, 30, J.tone('#d8bb8e', 'dusk')); box(-1600, 220, 3600, 900, J.tone('#c4a478', 'dusk')); box(-1600, 216, 3600, 7, J.tone('#e0c79c', 'dusk')); for (let n = 0; n < 40; n++) box(-600 + (n % 20) * 70, 240 + Math.floor(n / 20) * 24, 34, 12, 'rgba(90,50,44,.18)', 3); person('runner', 232, 222, { face: -1, breath: br(now), h1: [25, -52], h2: [20, -50] }); });
    },
    /** 街上有人叫他 */
    street({ s, now, p }) {
      const v = cam(p, now); J.air(v, now, 'day'); lens(v, 0.7, () => { box(-1500, 212, 3400, 500, '#c4a878'); for (let n = -6; n < 11; n++) house(n * 100 + 30, 222, 1.7); });
      lens(v, 1, () => { flat(228, '#d6bd8e'); house(400, 238, 2.5); house(-60, 238, 2.4); jar(338, 244, 1); shade(180, 252); const t = ramp(s, 0.6, 2.4), x = lerp(330, 222, t); person('runner', 180, 252, { face: 1, nod: 0.18 * t, h1: t > 0.9 ? [24, -50] : null, breath: br(now) }); shade(x, 252, 16); person('child', x, 252, { k: 0.66, face: -1, step: t < 1 ? now * 9 : null, h1: [26, -68] }); if (t > 0.05) loaf(x - 18, 206, 0.62); shade(292, 250); person('woman', 292, 250, { face: -1, h1: [22, -86 - Math.sin(now * 5) * 4] }); shade(116, 250); person('el3', 104, 250, { face: 1, h1: [24, -62] }); });
    },
    mourn({ now, p }) {
      const v = cam(p, now); J.air(v, now, 'dawn', { sun: null }); lens(v, 0.7, () => { box(-1500, 212, 3400, 500, '#a98a72'); for (let n = -6; n < 11; n++) house(n * 100 + 30, 222, 1.7, 0, '#b89a80', '#957a66'); });
      lens(v, 1, () => { flat(228, '#b59a80'); const W = ['woman2', 'el2', 'woman', 'man2', 'el3', 'servant', 'egyptwoman', 'officer']; W.forEach((w, n) => { const x = 28 + n * 48 + (n > 3 ? 16 : 0), y = 246 + (n % 2) * 7, k = Math.sin(now * 1.5 + n); shade(x, y); if (n % 3 === 1) person(w, x, y, { face: n > 3 ? -1 : 1, sit: 1, seat: 12, nod: 0.5, lean: 0.24 + k * 0.03, h1: [18, -56], h2: [15, -54] }); else person(w, x, y, { face: n > 3 ? -1 : 1, nod: 0.46, lean: 0.16 + k * 0.03, h1: [12, -84], h2: [9, -82] }); }); });
    },
    /** 他自己的家 */
    house({ s, now, p }) {
      const v = cam(p, now); J.air(v, now, 'dawn'); lens(v, 1, () => { flat(218, J.tone('#a9b06a', 'dawn')); poly([[-1500, 236], [230, 236], [330, 236], [330, 262], [-1500, 270]], J.tone('#dcc596', 'dawn')); J.olive(120, 226, 0.8, 'dawn'); J.olive(470, 230, 1, 'dawn'); house(320, 240, 2.4, 1); J.plume(350, 96, 0.8, now, 0.7); bush(400, 246, 0.9); jar(262, 246, 0.9); const x = 252; shade(x, 250); person('woman2', x, 250, { face: -1, h1: s > 2 ? [26, -84] : [14, -50], h2: [10, -46], breath: br(now) }); const q = lerp(60, 170, ramp(s, 0, 6)); shade(q, 254); person('runner', q, 254, { step: s < 6 ? now * 5 : null, h1: null }); });
    },
    /** 沙地上的图：从上往下看，左边是河西 */
    sand({ s, now, p, B }) {
      const v = cam(p, now); S.wash(['#d9bf8c', '#d3b67f', '#c9a96f'], -100, 320);
      lens(v, 1, () => {
        for (let n = 0; n < 70; n++) oval(-300 + RN[n] * 1000, -100 + RN[n + 70] * 480, 6 + RN[n + 140] * 12, 1.8, 'rgba(120,84,44,.16)'); const R = []; for (let n = 0; n <= 30; n++) { const u = n / 30; R.push([206 + Math.sin(u * 9) * 9 + Math.sin(u * 4) * 8, 20 + u * 230]); } const N = Math.max(2, Math.ceil(p.line * 31)), Q = R.slice(0, N); oval(200, 34, 17 * Math.min(1, p.line * 3), 11 * Math.min(1, p.line * 3), '#a9854e'); limb(Q.map(([x, y]) => [x + 2, y + 2]), '#eed7a4', 9); limb(Q, '#a07a45', 6);
        const W = [[156, 62], [136, 140], [118, 214]], E = [[266, 62], [286, 132], [274, 206]], drop = (L, t, o) => L.forEach(([x, y], n) => { const a = ramp(t, n * 0.28, n * 0.28 + 0.36); if (a < 0.02) return; oval(x + 3, y + 6, 17, 7, `rgba(80,50,24,${0.3 * a})`); put(x, y + 6 - (1 - a) * 46, 0.85, () => rock(0, 0, 0.9, ['#b8b0a4', '#a8927c', '#c4a78a'][(n + o) % 3], ['#8f877c', '#836f5c', '#9c8066'][(n + o) % 3])); });
        if (p.paths > 0.01) [[[20, 20], W[0]], [[40, 250], W[2]], [[60, 120], W[1]], [[370, 40], E[0]], [[390, 160], E[1]], [[360, 262], E[2]]].forEach(([a, b], n) => { for (let q = 0; q < 9; q++) { const u = q / 10; if (u > p.paths * 1.1 - n * 0.03) break; oval(lerp(a[0], b[0], u) + (q % 2 ? 4 : -4) * 0.6, lerp(a[1], b[1], u) + (q % 2 ? 3 : -3), 3.2, 2, '#9a7440'); } });
        drop(W, p.west, 0); drop(E, p.east, 1);
        const SK = FOLK.joshua.skin, SL = FOLK.joshua.cloth; if (p.line < 0.995 || (B.at.startsWith('用杖') && s < 5)) { const [x, y] = Q[Q.length - 1]; limb([[x, y], [x + 90, y + 190]], '#8a5a34', 7); limb([[x + 60, y + 126], [x + 78, y + 166]], SK, 19); } const put3 = p.west < 0.99 && B.p.west ? [W, p.west] : p.east < 0.99 && B.p.east ? [E, p.east] : null; if (put3) { const [L, t] = put3, n = Math.min(2, Math.floor(t / 0.3)), [x, y] = L[n], a = ramp(t, n * 0.28, n * 0.28 + 0.36), h = y - 8 - (1 - a) * 46 - (a > 0.95 ? 10 : 0), f = L === W ? -1 : 1; limb([[x + f * 150, h + 170], [x + f * 50, h + 40]], SL, 38); limb([[x + f * 54, h + 44], [x + f * 18, h - 2]], SK, 17); oval(x + f * 12, h - 8, 13, 10, SK); limb([[x + f * 8, h - 10], [x - f * 6, h]], SK, 7); limb([[x + f * 12, h - 2], [x + f * 2, h + 6]], '#8f5c3c', 6); }
      });
    },
    /** 夜里 */
    night({ now, p }) { const v = cam(p, now); J.hills(v, now, { time: 'night', lit: 1 }); lens(v, 0.55, () => glow(286, 150, 80, 0.4, '255,200,120')); lens(v, 1, () => { const u = ov(now * 0.024 + 0.25), x = lerp(60, 200, u), y = 246 - u * 14; J.wee(x, y, 1.5, '#e0c080', now * 1.9, { walk: 1, time: 'night' }); glow(x, y - 16, 30, 0.35, '210,220,255'); }); },
    /** 河东来的人，行李捆好了 */
    pack({ now, p }) {
      const v = cam(p, now); J.gilgal(v, now, { time: 'day', stones: 0, city: 0 });
      lens(v, 0.8, () => J.folk(-240, 660, 221, 12, now, { k: 1.4, spread: 5 }));
      lens(v, 1, () => { const sack = (x, y, k, c) => put(x, y, k, () => { g.beginPath(); g.moveTo(-18, 0); g.quadraticCurveTo(-24, -26, -6, -32); g.lineTo(7, -32); g.quadraticCurveTo(24, -26, 18, 0); g.closePath(); g.fillStyle = c; g.fill(); limb([[-7, -31], [8, -31]], '#6a4630', 3); limb([[-20, -13], [20, -13]], '#6a4630', 2); }); S.donkey(330, 244, 1.1, now, { face: 1, load: 1 }); [['eastman', 120, 1], ['eastman2', 196, -1], ['brother', 258, -1]].forEach(([w, x, f], n) => { shade(x, 250); sack(x + (n ? 26 : -30), 254, 0.95, ['#b8804e', '#8f7a5a', '#a8694a'][n]); person(w, x, 250, { face: f, sit: n === 1 ? 1 : 0, seat: 24, h1: n === 1 ? [22, -36] : [18, -46], nod: n === 1 ? 0.2 : 0, breath: br(now, n) }); if (n === 1) box(186, 228, 22, 24, '#8a6a4a', 3); }); });
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
