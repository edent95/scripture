// 《使徒行传》第 11 章，「讲成故事」的写法：一屋子人听彼得讲门槛那边的事，一个守了一辈子规矩的老弟兄；后半章是安提阿，和送到南边的一袋钱。
// 人物长相在 bible-stage.js 与 acts-stage.js。彼得复述第 10 章的事时，画面留在听的人这边，他讲的东西只是灯照在墙上的影子。
// p 里的 cx、cy、z 是镜头；m 是这个布景里正在演哪一段（直接换，不慢慢变）。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, CITY, UPPER, actsStage } from './acts-stage.js';

const START = {
  street: { cx: 200, cy: 145, z: 1, m: 0 },
  old: { cx: 200, cy: 150, z: 1.1, m: 0, open: 0 },
  room: { cx: 200, cy: 145, z: 1, m: 0, sh: 0, warm: 0 },
  antioch: { cx: 200, cy: 130, z: 0.95, m: 0 },
  house: { cx: 200, cy: 145, z: 1, m: 0, x: 0 },
  tarsus: { cx: 200, cy: 145, z: 1, x: 0 },
  shop: { cx: 200, cy: 150, z: 1.05, m: 0 },
  way: { cx: 200, cy: 140, z: 1 },
  dry: { cx: 200, cy: 140, z: 1, t: 0 },
  coins: { cx: 200, cy: 150, z: 1.05, n: 0 },
  give: { cx: 200, cy: 145, z: 1, m: 0 },
  door: { cx: 200, cy: 150, z: 1.05, m: 0, open: 0, side: 0 },
  palace: { cx: 200, cy: 140, z: 1 },
};
export const BEATS = chain(START, [
  ['彼得还没有回来，消息先到了耶路撒冷', 'street', 8, { cx: 190, cy: 140, z: 1.05 }],
  ['城里有个老弟兄，听见这话', 'old', 7, { m: 0, cx: 186, cy: 164, z: 1.7 }],
  ['他信耶稣，也守了一辈子的规矩', 'old', 8, { m: 0, cx: 214, cy: 146, z: 1.1 }],
  ['彼得一回来，就有人跟他争论起来', 'room', 7, { m: 0, cx: 168, cy: 150, z: 1.15 }],
  ['你进了没受割礼的人家里', 'room', 6, { m: 0, cx: 208, cy: 150, z: 1.8 }],
  ['老人坐在后面，没有喊', 'room', 7, { m: 0, cx: 372, cy: 166, z: 1.9 }],
  ['彼得没有吵。他坐下来', 'room', 7, { m: 1, cx: 146, cy: 162, z: 1.5 }],
  ['他张开两只手，比给他们看', 'room', 8, { m: 2, sh: 1, cx: 190, cy: 134, z: 1.15 }],
  ['布里什么动物都有', 'room', 7, { m: 2, sh: 1, cx: 200, cy: 100, z: 2 }],
  ['屋里有人吸了一口气', 'room', 6, { m: 2, sh: 1, cx: 268, cy: 158, z: 1.7 }],
  ['从来没有进过我的口', 'room', 7, { m: 3, sh: 0.7, cx: 122, cy: 172, z: 2 }],
  ['老人点了点头。换了他', 'room', 6, { m: 3, sh: 0.6, cx: 372, cy: 172, z: 2.1 }],
  ['一连三次。彼得伸出三根手指', 'room', 8, { m: 4, sh: 0.5, cx: 214, cy: 148, z: 1.05 }],
  ['有三个人站在我们住的那家门口', 'room', 7, { m: 5, sh: 1, cx: 186, cy: 120, z: 1.4 }],
  ['彼得回过头，指了指墙边', 'room', 7, { m: 6, cx: 60, cy: 150, z: 1.15 }],
  ['六个人站在那里，都是受过割礼的犹太人', 'room', 7, { m: 6, cx: -6, cy: 158, z: 1.7 }],
  ['圣灵就降在他们身上，正像当初', 'room', 8, { m: 7, warm: 1, cx: 170, cy: 142, z: 1.2 }],
  ['当初。屋里好些人都记得那个早晨', 'room', 8, { m: 7, warm: 1, cx: 290, cy: 146, z: 1.4 }],
  ['彼得问他们', 'room', 7, { m: 8, warm: 0.5, cx: 124, cy: 168, z: 2 }],
  ['屋里静下来，灯芯', 'room', 7, { m: 9, warm: 0.2, cx: 200, cy: 128, z: 0.95 }],
  ['老人看着自己的手', 'room', 7, { m: 9, cx: 366, cy: 178, z: 2.6 }],
  ['上帝也把悔改得生命的机会赐给外族人了', 'room', 9, { m: 10, warm: 0.8, cx: 220, cy: 138, z: 1 }],
  ['有一座大城叫安提阿', 'antioch', 9, { m: 0, cx: 200, cy: 124, z: 0.92 }],
  ['有的一直走到了这里。他们讲耶稣的事', 'antioch', 7, { m: 1, cx: 112, cy: 160, z: 1.5 }],
  ['也跟说希腊话的人讲', 'antioch', 8, { m: 2, cx: 214, cy: 156, z: 1.4 }],
  ['听的人停下来，坐下来', 'antioch', 8, { m: 3, cx: 220, cy: 146, z: 1.05 }],
  ['派了巴拿巴去看看', 'way', 8, { cx: 200, cy: 150, z: 1.25 }],
  ['巴拿巴推开门', 'house', 8, { m: 0, x: 1, cx: 196, cy: 146, z: 1 }],
  ['他看见了上帝的恩典', 'house', 7, { m: 0, x: 1, cx: 84, cy: 156, z: 1.8 }],
  ['他是个好人，被圣灵充满', 'house', 7, { m: 1, x: 1, cx: 170, cy: 158, z: 1.5 }],
  ['一屋子的脸都望着他', 'house', 7, { m: 2, x: 1, cx: 214, cy: 138, z: 0.92 }],
  ['一条街一条街地打听扫罗', 'tarsus', 8, { x: 1, cx: 220, cy: 146, z: 1.15 }],
  ['扫罗正低着头缝一块帐篷布', 'shop', 7, { m: 0, cx: 222, cy: 160, z: 1.35 }],
  ['两个人一起回到安提阿，教导了许多人', 'house', 8, { m: 3, x: 1, cx: 170, cy: 146, z: 1.1 }],
  ['不知道该管他们叫什么', 'antioch', 7, { m: 4, cx: 250, cy: 156, z: 1.45 }],
  ['后来有了一个新名字', 'antioch', 8, { m: 4, cx: 170, cy: 138, z: 0.98 }],
  ['一个叫亚迦布的站起来', 'house', 7, { m: 4, x: 1, cx: 150, cy: 150, z: 1.45 }],
  ['革老丢做罗马皇帝的时候', 'dry', 9, { t: 1, cx: 200, cy: 146, z: 1.1 }],
  ['屋里的人想到了南边', 'give', 7, { m: 0, cx: 230, cy: 146, z: 1.1 }],
  ['各人照自己的力量捐钱', 'coins', 9, { n: 1, cx: 200, cy: 158, z: 1.3 }],
  ['口袋扎好了，交给巴拿巴和扫罗', 'give', 7, { m: 1, cx: 156, cy: 160, z: 1.6 }],
  ['那位老人听见敲门，把门打开', 'door', 8, { m: 0, open: 1, cx: 206, cy: 152, z: 1.25 }],
  ['现在他手里捧着一袋钱', 'door', 7, { m: 0, open: 1, cx: 262, cy: 166, z: 2.3 }],
  ['老人往旁边让了一步', 'door', 8, { m: 1, open: 1, side: 1, cx: 206, cy: 148, z: 1.1 }],
  ['王宫里的希律王已经盯上了', 'palace', 9, { cx: 214, cy: 134, z: 1.12 }],
]);

const Q = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#e8cf9a', cloth, shade, sash, gown: 1, ...more });
const mix = (a, b, t) => { const h = (c, i) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return `rgb(${[0, 1, 2].map((i) => Math.round(lerp(h(a, i), h(b, i), cl(t)))).join(',')})`; };
const mod = (x, n) => ((x % n) + n) % n;

/** 这几章共用的小零件 */
const props = (K, S) => {
  const { g } = K, { person, poly, limb, box, oval, glow, put, lens, flat } = S;
  const P = (who, x, y, o = {}) => { oval(x + 2 * (o.face ?? 1), y + 1, 19 * (o.k ?? 1), 4 * (o.k ?? 1), 'rgba(40,24,30,.2)'); person(who, x, y, o); };
  /** 跪着：小腿拖在后面 */
  const kneel = (who, x, y, o = {}) => { const f = o.face ?? 1, k = o.k ?? 1; oval(x - 6 * f, y + 1, 26 * k, 4, 'rgba(40,24,30,.2)'); limb([[x + 2 * f * k, y - 5 * k], [x - 21 * f * k, y - 4 * k]], o.shin ?? '#8a6a4a', 9 * k); g.save(); g.beginPath(); g.rect(x - 300, y - 400, 600, 400); g.clip(); person(who, x, y + 24 * k, { ...o, h1: o.h1 && [o.h1[0], o.h1[1] - 24], h2: o.h2 && [o.h2[0], o.h2[1] - 24] }); g.restore(); };
  /** 俯伏：d 0 坐着 → 1 脸到地 */
  const bowed = (who, x, y, d, o = {}) => { const f = o.face ?? 1; oval(x + 10 * f, y + 1, 42, 4, 'rgba(40,24,30,.2)'); if (o.robe) { limb([[x - 26 * f, y - 4], [x - 33 * f, y - 4]], '#8a5636', 6); limb([[x - 6 * f, y - 12], [x + 13 * f, y - 7], [x - 22 * f, y - 6]], o.robe, 12); } person(who, x, y, { sit: 1, seat: lerp(9, 17, d), legs: 'cross', lean: lerp(0.1, 1.5, d), nod: lerp(0.02, 0.7, d), h1: [lerp(18, 53, d), lerp(-22, -3, d)], h2: [lerp(12, 48, d), lerp(-18, -2, d)], ...o }); };
  /** 躺在垫子 / 床上，头在左边；up 0 躺平 → 1 坐起来；下半身盖着被子 */
  const inBed = (who, x, y, up, c, d, now, o = {}) => { person(who, x, y, { sit: 1, seat: 9, lean: lerp(-1.42, 0.02, up), nod: lerp(0.1, -0.06, up), h1: [lerp(8, 26, up), lerp(-17, -20, up)], h2: [lerp(4, 20, up), lerp(-14, -18, up)], breath: Math.sin(now * 1.2) * (o.still ? 0 : 0.5), ...o }); g.beginPath(); g.moveTo(x - 14, y + 4); g.quadraticCurveTo(x - 14, y - 19, x + 4, y - 21); g.quadraticCurveTo(x + 24, y - 26, x + 44, y - 16); g.quadraticCurveTo(x + 66, y - 15, x + 72, y + 4); g.closePath(); g.fillStyle = c; g.fill(); limb([[x - 8, y - 15], [x + 5, y - 19]], d, 3); limb([[x + 22, y - 18], [x + 16, y - 2]], d, 2); limb([[x + 46, y - 12], [x + 42, y - 2]], d, 2); };
  /** 墙上零星几块砖石的纹 */
  const grit = (n, seed, c, x0 = -500, x1 = 900, y0 = -80, y1 = 200) => { for (let i = 0; i < n; i++) box(x0 + RN[(i + seed) % 600] * (x1 - x0), y0 + RN[(i * 3 + seed + 90) % 600] * (y1 - y0), 22, 6, c, 2); };
  /** 屋里：墙、墙根、地板 */
  const room = (wall, floor, { y = 226, seed = 0, line = 'rgba(60,34,24,.2)' } = {}) => { box(-1600, -900, 3600, 900 + y, wall); grit(70, seed, 'rgba(70,40,30,.13)'); box(-1600, y - 7, 3600, 7, 'rgba(60,34,24,.22)'); flat(y, floor); for (let n = -24; n < 32; n++) limb([[n * 62, y], [(n * 62 - 200) * 1.5 + 200, y + 110]], line, 1.6); };
  const beams = (y, c, d) => { box(-1600, -900, 3600, 900 + y, d); for (let n = -14; n < 20; n++) box(n * 92, y - 10, 24, 18, c, 2); box(-1600, y + 6, 3600, 4, c); };
  /** 窗：看得见外面的颜色 */
  const win = (x, y, w, h, out, frame = '#6b4530') => { box(x - 5, y - 5, w + 10, h + 10, frame, 3); box(x, y, w, h, out, 1); };
  /** 门：open 0 关着 → 1 全开；inside 门里的颜色 */
  const door = (x, y, w, h, open, inside = '#3a2822', leaf = '#8a5a38', frame = '#6b4530') => { box(x - 6, y - h - 7, w + 12, h + 7, frame, 3); box(x, y - h, w, h, inside); const q = w * (1 - 0.82 * cl(open)); poly([[x, y - h], [x + q, y - h + open * 5], [x + q, y - open * 5 + 2], [x, y]], leaf); for (const u of [0.24, 0.72]) limb([[x + 2, y - h * u], [x + q - 2, y - h * u]], 'rgba(40,22,16,.4)', 2.4); };
  /** 卷起来的信 */
  const scroll = (x, y, k = 1, rot = 0) => put(x, y, k, () => { box(-13, -4, 26, 8, '#f0e0b8', 3); limb([[-13, -4], [-13, 4]], '#a8743f', 2.6); limb([[13, -4], [13, 4]], '#a8743f', 2.6); box(-2.6, -5, 5.2, 10, '#b8433a', 1); }, rot);
  const coil = (x, y, k = 1, c = '#c9a46a') => put(x, y, k, () => { for (let n = 0; n < 4; n++) { g.beginPath(); g.ellipse(0, -3 - n * 3.6, 14 - n * 0.6, 5, 0, 0, TAU); g.strokeStyle = n % 2 ? c : '#a8824a'; g.lineWidth = 3.4; g.stroke(); } limb([[13, -4], [22, -1], [28, -2]], c, 3); });
  /** 远处一个小人 */
  const bit = (x, y, k, c, h = '#2a1c1a') => { box(x - 5 * k, y - 26 * k, 10 * k, 26 * k, c, 4 * k); oval(x, y - 31 * k, 4.6 * k, 5 * k, '#a26a44'); oval(x - 0.6 * k, y - 33 * k, 4.8 * k, 3.6 * k, h); };
  const CL = ['#8a6a9a', '#b0713f', '#5a8a94', '#c9b48a', '#7a8f5a', '#a86a7a'];
  /** 一道城墙和里面的房子，y 是墙根 */
  const city = (x, y, k, c, d, h = '#3a2c34') => put(x, y, k, () => { for (let n = 0; n < 16; n++) { const w = 26 + RN[n + 40] * 22, t = 48 + RN[n + 60] * 40, u = -230 + n * 29; box(u, -t, w, t, n % 2 ? c : d); box(u + 7, -t + 10, 5, 7, h); if (n % 3 === 0) box(u + 17, -t + 14, 5, 7, h); } box(-250, -40, 500, 40, c); for (let n = 0; n < 25; n++) box(-250 + n * 20, -47, 11, 8, c); for (const u of [-250, -96, 60, 214]) { box(u, -66, 36, 66, d); for (let n = 0; n < 3; n++) box(u + n * 13, -73, 9, 8, d); } box(-34, -34, 26, 34, h, 12); });
  /** 正面的街：一排石头房子，doors 是门的位置 */
  const row = (c, d, doors, { y = 230, h = 170, leaf = '#8a5a38' } = {}) => { for (let n = -6; n < 9; n++) { const t = h - 26 + RN[n + 20] * 60; box(n * 160 - 40, y - t, 160, t, n % 2 ? c : d); box(n * 160 - 44, y - t - 7, 168, 9, 'rgba(90,60,44,.45)', 2); for (let q = 0; q < 2; q++) { box(n * 160 + q * 76, y - t + 24, 16, 20, '#4a342e', 2); } } grit(80, 30, 'rgba(100,66,44,.16)', -900, 1300, y - h + 20, y - 14); doors.forEach(([x, o = 0, ins]) => door(x, y, 50, 96, o, ins, leaf)); };
  const ground = (y, c, spot = 'rgba(90,56,40,.18)') => { flat(y, c); for (let n = 0; n < 44; n++) oval(-700 + RN[n] * 1800, y + 8 + RN[n + 44] * 60, 9, 1.8, spot); };
  /** 天上照下来的光柱，没有形状 */
  const shaft = (x, y, a, now, c = '255,244,214') => { if (a <= 0.01) return; g.save(); g.globalAlpha *= 0.3 * cl(a); for (let n = 0; n < 5; n++) { const o = Math.sin(now * 0.5 + n * 1.7) * 9, w = 22 + n * 15; poly([[x - w * 0.6 + o, y - 520], [x + w * 0.6 + o, y - 520], [x + w * 1.5 - o, y + 8], [x - w * 1.5 - o, y + 8]], `rgb(${c})`); } g.restore(); glow(x, y - 60, 170, 0.7 * a, c); oval(x, y + 2, 90 * cl(a), 11, `rgba(${c},${0.4 * cl(a)})`); for (let n = 0; n < 22; n++) { const u = mod(RN[n] + now * 0.06, 1); oval(x + (RN[n + 30] - 0.5) * 170, y - 210 + u * 200, 1.6, 1.6, `rgba(255,250,232,${0.9 * cl(a) * Math.sin(Math.PI * u)})`); } };
  const plate = (x, y, k = 1, n = 3) => put(x, y, k, () => { oval(0, 0, 15, 4, '#a8683f'); for (let i = 0; i < n; i++) oval(-7 + i * 7, -4 - (i % 2) * 2, 6.4, 3.6, i % 2 ? '#d8a866' : '#c9924f'); });
  /** 晾着的一张皮子 */
  const hide = (x, y, k, now, c) => put(x, y, k, () => { const w = Math.sin(now * 1.3 + x) * 3; poly([[-17, 0], [17, 0], [15 + w, 24], [23 + w, 42], [12 + w, 40], [4 + w, 50], [-6 + w, 41], [-20 + w, 44], [-14 + w, 24]], c); limb([[-2, 5], [-1 + w * 0.6, 32]], 'rgba(60,34,24,.22)', 3); });
  const rack = (x, y, w, now) => { limb([[x, y], [x, y - 74]], '#6b4530', 4); limb([[x + w, y], [x + w, y - 74]], '#6b4530', 4); limb([[x - 6, y - 72], [x + w + 6, y - 72]], '#8a5a38', 3.4); const n = Math.floor(w / 44); for (let i = 0; i < n; i++) hide(x + 24 + i * 44, y - 71, 1, now, ['#a8683f', '#c9a47a', '#7d5236'][i % 3]); };
  /** 海边硝皮匠的家：平房顶，外面一道楼梯。(x, y) 是墙根左边；房顶在 y-112 */
  const tannery = (x, y, now, lit = 0, c = '#dcc299', d = '#bf9f74') => { box(x, y - 112, 170, 112, c); box(x + 128, y - 112, 42, 112, d); box(x - 5, y - 120, 180, 9, '#a8845a', 2); for (let n = 0; n < 12; n++) box(x + 8 + RN[n + 9] * 110, y - 100 + RN[n + 33] * 84, 16, 5, 'rgba(110,74,46,.2)', 2); box(x + 20, y - 78, 22, 24, lit ? '#ffcf82' : '#4a352c', 2); box(x + 66, y - 68, 40, 68, '#6b4530', 3); box(x + 71, y - 63, 30, 63, lit ? '#f2b868' : '#3a2822'); if (lit) glow(x + 86, y - 32, 70, 0.4 * lit); for (let n = 0; n < 8; n++) box(x + 170 + n * 11, y - 112 + n * 14, 12, 112 - n * 14, n % 2 ? '#c9a97d' : '#c2a175'); };
  return { P, kneel, bowed, inBed, grit, room, beams, win, door, scroll, coil, bit, CL, city, row, ground, shaft, plate, hide, rack, tannery };
};

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K, {
    ...ACTS_FOLK,
    oldbro: Q('#a8714a', '#efe9dd', '#6f6a4a', '#545036', '#d9c49a', { beard: 1, wrap: '#efe6cf', band: '#7a3f3a' }),
    bro: Q('#a26a44', '#5a4a3a', '#7f9a7a', '#607a5c', '#e0c07a', { beard: '#5a4a3a', wrap: '#e6dcc0', band: '#607a5c' }), bro2: Q('#94603d', '#2a1c1a', '#b5764a', '#8f5a36', '#e9dcc0', { beard: '#2a1c1a' }), bro3: Q('#a56b45', '#8a8078', '#8f86a8', '#6d6586', '#e9dcc0', { beard: '#8a8078', wrap: '#dcd6e4', band: '#6d6586' }),
    bro4: Q('#a26a44', '#2a1c1a', '#5f8a96', '#476c77', '#e9dcc0', { beard: '#2a1c1a', wrap: '#d0dde0', band: '#476c77' }), bro5: Q('#96603c', '#4a3a30', '#c0a060', '#997d44', '#7a3f3a', { beard: '#4a3a30' }), bro6: Q('#a86f48', '#5a4a40', '#a8685a', '#844e42', '#e9dcc0', { beard: '#5a4a40', wrap: '#ecd8cc', band: '#844e42' }),
    listenj: Q('#a26a44', '#6a5a4a', '#8a9a8f', '#6a7a70', '#c98a4a', { beard: '#6a5a4a', wrap: '#f0e6cf', band: '#4f6f9f' }), king1: { ...FOLK.governor, skin: '#a26a44', hair: '#4a3024', beard: '#4a3024', top: '#7a2f5a', cloth: '#7a2f5a', shade: '#5a2042', sash: '#f0b451', edge: '#f4cf7d', crown: 1 },
    strict: Q('#94603d', '#2a1c1a', '#5a5478', '#433e5c', '#e0c07a', { beard: '#2a1c1a', wrap: '#ded8e8', band: '#433e5c' }), strict2: Q('#a26a44', '#6a5a4a', '#8a5a4a', '#6a4236', '#e0c890', { beard: '#6a5a4a', wrap: '#ead9c0', band: '#6a4236' }),
    greek: Q('#b57c55', '#6a4a30', '#e9e2d0', '#c4bba4', '#4f7f9f', { edge: '#4f7f9f' }), greek2: Q('#b07850', '#2a1c1a', '#d99a5a', '#b27a40', '#f0e6cf', { edge: '#f0e6cf' }), gwoman: Q('#b57c55', '#3a241c', '#8fae7a', '#6f8c5c', '#f0e0b0', { bun: 1, edge: '#f0e0b0' }), gwoman2: Q('#a8704a', '#1d1518', '#c87f92', '#a26074', '#f0e0b0', { bun: 1, edge: '#f0e0b0' }), cyrene: Q('#7a4c30', '#1d1518', '#4f8a86', '#3a6b68', '#f0c46a', { beard: '#1d1518' }), cyprus: Q('#a86f48', '#4a3024', '#c4703f', '#9c552c', '#f0dcae', { beard: '#4a3024' }), agabus: Q('#a8714a', '#efe9dd', '#7d8a6a', '#5e6a4e', '#3a2a22', { beard: 1, wrap: '#cfc4a8', band: '#5e6a4e' }),
  });
  const { person, poly, limb, box, oval, glow, wash, lens, cam, sky, oil, jar, sea, donkey, staff, bush, rock, put, ridge, flat, tree } = S;
  const { P, room: walls, beams, win, door, bit, CL, row, ground, plate, grit } = props(K, S), A = actsStage(S, K);
  const br = (now, n = 0) => Math.sin(now * 1.3 + n * 1.7) * 0.6;
  /** 一袋钱 */
  const purse = (x, y, k = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-5, -17); g.quadraticCurveTo(-19, -4, -12, 5); g.quadraticCurveTo(0, 10, 12, 5); g.quadraticCurveTo(19, -4, 5, -17); g.closePath(); g.fillStyle = '#b98a50'; g.fill(); poly([[-8, -24], [8, -24], [4, -16], [-4, -16]], '#c99a60'); limb([[-5, -16], [5, -16]], '#7a3f3a', 3); limb([[-5, -6], [-3, 3]], 'rgba(80,50,30,.35)', 2); });
  /** 灯照在墙上的影子 */
  const SH = 'rgba(58,30,34,.42)';
  const beast = (x, y, k, neck, f = 1) => put(x, y, k, () => { g.beginPath(); g.ellipse(0, -15, 15, 7.4, 0, 0, 7); g.rect(-12, -12, 4, 13); g.rect(-5, -12, 3.4, 13); g.rect(5, -12, 3.4, 13); g.rect(10, -12, 4, 13); g.moveTo(10, -18); g.lineTo(18, -20 - neck); g.lineTo(28, -18 - neck); g.lineTo(25, -13 - neck); g.lineTo(20, -13 - neck); g.lineTo(15, -11); g.closePath(); g.fillStyle = 'rgba(48,24,30,.62)'; g.fill(); }, 0, f);
  const shadowSheet = (x, y, k, now) => put(x, y, k, () => { const w = Math.sin(now * 2.1) * 2; beast(-34, -20, 1.1, 14); beast(6, -14, 1.05, 2); beast(44, -20, 1, 8, -1); for (const [u, h] of [[-18, -64], [30, -70]]) { limb([[u - 11, h - 6 + w], [u, h], [u + 11, h - 6 - w]], 'rgba(48,24,30,.55)', 4); } g.beginPath(); g.moveTo(-96, -50 + w); g.quadraticCurveTo(-50, -10, 0, -8); g.quadraticCurveTo(50, -10, 96, -50 - w); g.quadraticCurveTo(64, 14, 0, 15); g.quadraticCurveTo(-64, 14, -96, -50 + w); g.closePath(); g.fillStyle = SH; g.fill(); for (const u of [-96, 96]) limb([[u, -50], [u * 0.86, -96]], SH, 2.4); });

  return {
    /** 耶路撒冷的街，传话的人 */
    street({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 1.6);
      A.street(v, now, { time: 'day' }); lens(v, 1, () => { P('servant', 118, 246, { lean: 0.14, h1: [33, -84 + w * 2], h2: [26, -62], breath: br(now) }); P('strict', 168, 246, { face: -1, nod: 0.05, h1: [16, -82], breath: br(now, 1) }); P('strict2', 206, 243, { face: -1, breath: br(now, 2) }); P('woman2', 52, 243, { h1: [18, -58] }); P('man', 10, 246, { step: now * 5 }); });
    },
    /** 老弟兄的家 */
    old({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 1.3);
      wash(['#8a6656', '#b08a6c']); lens(v, 1, () => {
        walls('#b9926f', '#80583f', { seed: 410 }); beams(26, '#5d4030', '#94704f'); win(96, 60, 40, 46, '#cfe0dc', '#6b4a34'); poly([[98, 106], [134, 106], [230, 280], [140, 280]], 'rgba(255,240,200,.16)'); door(296, 226, 58, 112, 1, '#e6cf9c', '#8a5a38', '#5d4030');
        box(154, 196, 92, 8, '#6b4530', 2); box(162, 204, 7, 42, '#54351f'); box(230, 204, 7, 42, '#54351f'); plate(214, 194, 0.9, 1); jar(178, 197, 0.5); oval(192, 191, 9, 4.6, '#d8a866'); box(108, 220, 30, 26, '#54351f', 2);
        P('oldbro', 126, 246, { sit: 1, seat: 26, lean: 0.06, nod: -0.05, h1: [40, -50], h2: [28, -46], breath: br(now) }); P('strict2', 292, 244, { face: -1, lean: 0.08, h1: [30, -72 + w * 2], h2: [24, -56] }); });
    },
    /** 楼上的屋子，彼得讲给他们听。m 0 争论、1 坐下、2 比布、3 摇头、4 三次、5 门口三个人、6 六个弟兄、7 当初、8 摊开手、9 安静、10 赞美 */
    room({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.4), Y = UPPER.floor;
      A.upper(v, now, { time: 'night', lit: 1 }); lens(v, 1, () => {
        if (m === 2 || m === 3 || m === 4) S.fade(p.sh, () => shadowSheet(200, 142, 0.62, now)); if (m === 5) S.fade(p.sh, () => { g.fillStyle = SH; for (const [u, h] of [[150, 1], [173, 1.06], [196, 0.96]]) { g.beginPath(); g.roundRect(u - 9 * h, 188 - 68 * h, 18 * h, 68 * h, 8); g.ellipse(u, 188 - 78 * h, 8 * h, 9 * h, 0, 0, 7); g.fill(); } limb([[201, 134], [214, 116]], SH, 5); });
        if (p.warm > 0.02) { glow(200, 120, 260, 0.6 * p.warm, '255,214,140'); for (let n = 0; n < 24; n++) { const u = mod(RN[n] + now * 0.05, 1); oval(-60 + RN[n + 30] * 520, 40 + u * 170, 1.6, 1.6, `rgba(255,236,190,${0.8 * p.warm * Math.sin(Math.PI * u)})`); } }
        ['bro', 'bro2', 'bro3', 'bro4', 'bro5', 'bro6'].forEach((q, n) => P(q, 40 - n * 31, Y - 5 + (n % 2) * 5, { breath: br(now, n), nod: m === 9 ? 0.05 : 0 }));
        const pk = { 0: {}, 1: { h1: [24, -44], h2: [18, -36] }, 2: { h1: [36, -70 + w * 2], h2: [-26, -72 - w * 2], nod: -0.06 }, 3: { h1: [29, -58 + w * 2], h2: [22, -50] }, 4: { h1: [22, -84], h2: [18, -34] }, 5: { h1: [34, -72 + w], h2: [18, -34] }, 6: { h1: [-28, -66 + w], h2: [18, -34], nod: -0.05 }, 7: { h1: [22, -86 + w * 2], h2: [16, -80 - w * 2], nod: -0.14 }, 8: { h1: [33, -46 + w], h2: [-20, -44 + w], nod: 0.02 }, 9: { h1: [20, -34], h2: [14, -32], nod: 0.06 }, 10: { h1: [22, -88], h2: [16, -84], nod: -0.14 } }[m];
        if (m === 0) P('peter', 112, Y + 3, { h1: [16, -56], breath: br(now) }); else { box(98, Y - 20, 28, 24, '#54351f', 2); P('peter', 112, Y + 4, { sit: 1, seat: 25, lean: 0.06, breath: br(now), ...pk }); }
        if (m === 4) for (let n = 0; n < 3; n++) limb([[133 + n * 3.4, 157], [132 + n * 5, 146 - (n === 1 ? 2 : 0)]], '#a56b45', 2.6);
        const up = m === 10 ? { nod: -0.24 } : m === 9 ? { nod: 0.12 } : {};
        P('strict', m === 0 ? 176 : 212, Y - 3, { face: -1, breath: br(now, 1), lean: m === 0 ? 0.2 : m === 2 ? -0.08 : 0.02, h1: m === 0 ? [37, -76 + w * 4] : m === 2 ? [13, -82] : m === 10 ? [22, -98] : [14, -56], h2: m === 10 ? [16, -94] : m === 0 ? null : [10, -52], ...up });
        P('strict2', 256, Y + 1, { face: -1, breath: br(now, 2), lean: m === 0 ? 0.14 : 0, h1: m === 0 ? [30, -90 - w * 4] : m === 7 ? [16, -80] : null, ...up, ...(m === 10 ? { h1: [24, -94 + w * 2] } : {}) });
        P('john', 298, Y - 4, { face: -1, breath: br(now, 3), nod: m === 7 ? -0.2 : 0, ...up, ...(m === 10 ? { h1: [20, -96], h2: [14, -92] } : {}) }); if (m !== 0) P('mary', 330, Y - 6, { face: -1, breath: br(now, 5), nod: m === 7 ? -0.2 : 0, h1: [14, -56], ...up });
        const nodding = m === 3 ? 0.16 + Math.max(0, Math.sin(now * 3)) * 0.22 : m === 9 ? 0.46 : m === 10 ? -0.22 : m === 2 ? -0.1 : 0.05; box(362, Y - 20, 30, 28, '#54351f', 2); P('oldbro', 378, Y + 8, { face: -1, sit: 1, seat: 26, lean: m === 9 ? 0.18 : 0.02, nod: nodding, h1: m === 9 ? [30, -48] : m === 10 ? [22, -88] : m === 2 ? [14, -72] : [21, -38], h2: m === 9 ? [25, -43] : m === 10 ? [16, -84] : [16, -35], breath: br(now, 4) });
      });
    },
    /** 安提阿。m 0 全城、1 只跟自己人讲、2 也跟希腊人讲、3 坐下来听、4 指指点点 */
    antioch({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.5), Y = CITY.floor;
      A.city(v, now, { time: m === 4 ? 'dusk' : 'day', temple: 1, stalls: 1, folk: 1 }); lens(v, 1, () => {
        if (m === 0) { P('greek', 90, Y + 2, { step: now * 4.6 }); P('gwoman', 150, Y, { face: -1 }); P('cyrene', 184, Y + 3, { h1: [22, -58] }); donkey(290, Y + 4, 1, now, { load: 1, go: 1, face: -1 }); P('servant', 330, Y + 3, { face: -1, step: now * 4 }); P('arab', 236, Y - 2, { face: -1 }); }
        if (m === 1) { P('bro5', 72, Y + 4, { h1: [30, -70 + w * 2], breath: br(now) }); P('listenj', 128, Y + 2, { face: -1, nod: 0.04 }); P('bro4', 160, Y + 5, { face: -1 }); P('greek', 250, Y, { step: now * 4.4 }); P('gwoman2', 296, Y + 2, { face: -1, step: now * 4 }); }
        if (m === 2) { P('cyrene', 176, Y + 4, { h1: [32, -76 + w * 3], h2: [24, -58], breath: br(now) }); P('cyprus', 136, Y + 2, { h1: [20, -58] }); P('greek', 236, Y + 4, { face: -1, breath: br(now, 1) }); P('gwoman', 272, Y + 1, { face: -1 }); P('greek2', 316, Y + 3, { face: -1, step: null, nod: -0.05 }); }
        if (m === 3) { P('cyrene', 130, Y + 2, { h1: [32, -78 + w * 3], h2: [24, -60 - w * 3], breath: br(now) }); P('cyprus', 84, Y + 2, {}); [['greek', 206], ['gwoman', 244], ['greek2', 284], ['bro4', 324]].forEach(([q, x], n) => P(q, x, Y + 14 + (n % 2) * 5, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: -0.08, breath: br(now, n) })); [['gwoman2', 262], ['bro5', 302], ['servant', 344]].forEach(([q, x], n) => P(q, x, Y - 5, { face: -1, breath: br(now, n + 4) })); }
        if (m === 4) { P('listenj', 60, Y + 3, { step: now * 4 }); P('greek', 98, Y + 1, { step: now * 4 + 1 }); P('cyrene', 136, Y + 4, { step: now * 4 + 2 }); P('gwoman', 24, Y + 2, { step: now * 4 + 3 }); P('citizen', 246, Y + 3, { face: -1, h1: [34, -76 + w], breath: br(now) }); P('citizen2', 292, Y + 2, { face: -1, h1: [14, -78], nod: 0.08, breath: br(now, 1) }); P('citywoman', 332, Y + 4, { face: -1, h1: [22, -62 + w * 2], breath: br(now, 2) }); }
      });
    },
    /** 安提阿的一间屋子。m 0 巴拿巴进来、1 劝勉、2 人太多、3 两个人教、4 亚迦布 */
    house({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.4);
      wash(['#d9c7a2', '#e9dabb']); lens(v, 1, () => {
        walls('#e3d0aa', '#b38c68', { seed: 450 }); box(-1600, 164, 3600, 55, '#5f8f9a'); box(-1600, 159, 3600, 5, '#e8c070'); for (let n = -20; n < 32; n++) poly([[n * 56, 216], [n * 56 + 14, 200], [n * 56 + 28, 216]], '#4f7c88'); beams(24, '#7a5a40', '#b59670'); win(120, 58, 44, 56, '#f4dca4', '#8a6444'); win(300, 58, 44, 56, '#f4dca4', '#8a6444'); door(6, 226, 58, 116, 1, '#f0dca8', '#8a5a38', '#7a5236');
        const back = [['greek2', 218], ['bro4', 256], ['gwoman2', 294], ['bro5', 334], ['citizen', 372]], front = [['bro', 214], ['greek', 256], ['woman2', 298], ['gwoman', 338], ['cyrene', 380]];
        back.forEach(([q, x], n) => P(q, x, 233, { face: -1, breath: br(now, n) })); if (m >= 2) [['bro2', 412], ['gwoman', 446], ['cyprus', 480], ['greek', 514]].forEach(([q, x], n) => P(q, x, 235 + (n % 2) * 4, { face: -1, breath: br(now, n + 3) }));
        front.forEach(([q, x], n) => P(q, x, 260 + (n % 2) * 4, { face: m === 0 && n % 2 ? 1 : -1, sit: 1, seat: 12, legs: 'cross', nod: -0.07, breath: br(now, n + 6), h1: m === 0 ? [24, -34 + w * 2] : undefined }));
        if (m === 0) P('barnabas', lerp(30, 86, p.x), 244, { step: p.x < 0.98 ? now * 4.6 : null, h1: p.x > 0.7 ? [24, -78 + w] : [30, -66], h2: p.x > 0.7 ? [-14, -72] : null, breath: br(now) });
        if (m === 1) P('barnabas', 156, 246, { h1: [34, -66 + w * 2], h2: [28, -54], lean: 0.08, breath: br(now) }); if (m === 2) P('barnabas', 150, 246, { h1: [14, -82], nod: 0.08, breath: br(now) });
        if (m === 3) { P('paul', 158, 246, { h1: [32, -80 + w * 3], h2: [24, -58 - w * 2], breath: br(now) }); P('barnabas', 104, 244, { h1: [18, -56], breath: br(now, 2) }); }
        if (m === 4) { P('agabus', 158, 246, { h1: [28, -96 + w * 2], h2: [18, -56], nod: -0.1, breath: br(now) }); P('barnabas', 104, 244, { breath: br(now, 2) }); P('paul', 70, 247, { h1: [15, -78] }); }
      });
    },
    /** 大数的街 */
    tarsus({ now, p }) {
      const v = cam(p, now), x = lerp(60, 176, p.x), w = Math.sin(now * 1.6);
      sky('day', v, now, { hills: ['#9aa3b8', '#8a97a4'], y: 120 }); lens(v, 1, () => { row('#d9b894', '#caa680', [[60, 0], [220, 0.8, '#5a4034'], [380, 0], [-120, 0]], { h: 168, leaf: '#4f7f86' }); ground(230, '#c9a580'); for (let n = -5; n < 9; n++) poly([[n * 170 + 20, 116], [n * 170 + 104, 116], [n * 170 + 112, 134], [n * 170 + 12, 134]], n % 2 ? '#c2603f' : '#d9a24a');
        P('woman', 270, 240, { face: -1, h1: [-26, -78], h2: [14, -56], breath: br(now) }); P('child', 304, 242, { k: 0.64, face: -1 }); P('servant', 20, 238, { face: -1, step: now * 4.4 }); P('barnabas', x, 246, { step: p.x < 0.98 ? now * 5 : null, h1: p.x > 0.9 ? [30, -68 + w * 2] : null, breath: br(now) }); });
    },
    /** 做帐篷的铺子 */
    shop({ s, now, p }) {
      const v = cam(p, now), up = ramp(s, 3, 4), w = Math.sin(now * 2) * (1 - up);
      wash(['#7a5a4c', '#a9805f']); lens(v, 1, () => { walls('#ae8664', '#7a563e', { seed: 480 }); beams(24, '#54382a', '#8a6648'); door(290, 226, 66, 122, 1, '#f4e0a8', '#8a5a38', '#54382a'); glow(326, 170, 90, 0.45); for (const [x, c] of [[-30, '#5a463e'], [20, '#8a6a4a'], [66, '#4a3a40']]) box(x, 60, 40, 78 + (x % 3) * 6, c, 2); limb([[-40, 60], [116, 60]], '#54382a', 4);
        box(106, 214, 32, 26, '#54351f', 3); P('paul', 122, 242, { sit: 1, seat: 26, lean: lerp(0.24, 0.02, up), nod: lerp(0.24, -0.12, up), h1: [36 + w * 4, -52 - w * 7], h2: [32, -34], breath: 0 }); poly([[136, 200], [176, 206], [232, 240], [226, 250], [122, 248], [126, 214]], '#5f4a44'); for (let n = 0; n < 4; n++) limb([[148 + n * 18, 212 + n * 6], [138 + n * 22, 246]], '#78605a', 2.4); limb([[158 + w * 4, 190 - w * 7], [150, 208]], '#f0e6cf', 1.2); limb([[156 + w * 4, 188 - w * 7], [165 + w * 4, 184 - w * 7]], '#eef2f4', 2);
        P('barnabas', 312, 240, { face: -1, h1: [22, -72], h2: [-16, -92], breath: br(now) }); });
    },
    /** 路上：往北去 */
    way({ now, p }) {
      const v = cam(p, now), sc = now * 40, st = now * 5.6;
      sky('dawn', v, now, { sun: [80, 108, 15], hills: ['#8f86a0', '#7a7690'], y: 176 }); lens(v, 0.8, () => { flat(204, '#a8a072'); for (let n = 0; n < 9; n++) tree(mod(n * 210 - sc * 0.6, 1890) - 700, 214, 0.6, '#6f8f5a', '#587546'); }); lens(v, 1, () => { flat(226, '#cdb083'); for (let n = 0; n < 26; n++) oval(mod(RN[n] * 1600 - sc, 1600) - 600, 236 + RN[n + 30] * 46, 9, 2, 'rgba(110,74,46,.22)'); for (let n = 0; n < 3; n++) rock(mod(n * 560 - sc, 1680) - 700, 284, 0.8); P('barnabas', 208, 246, { step: st, h1: [20, -62] }); staff(228, 248, 112); donkey(120, 246, 1, now, { load: 1, go: 1 }); });
    },
    /** 饥荒：田一点一点干了 */
    dry({ now, p }) {
      const v = cam(p, now), t = p.t;
      wash([mix('#8fb4c8', '#c98f5a', t), mix('#dfe0b8', '#ecc07a', t)]); lens(v, 0.14, () => { glow(290, 40, 130, 0.7, '255,226,150'); oval(290, 40, 17, 17, '#fff0c0'); }); lens(v, 0.45, () => ridge(182, 18, mix('#8f9f7a', '#b98a60', t), 0.014, 3));
      lens(v, 1, () => { flat(206, mix('#a08a52', '#c99a68', t)); for (let n = 0; n < 34; n++) { const x = -500 + RN[n] * 1300, y = 216 + RN[n + 40] * 66; limb([[x, y], [x + 16, y + 5], [x + 30, y + 1], [x + 44, y + 7]], `rgba(100,58,36,${0.45 * t})`, 1.8); limb([[x + 16, y + 5], [x + 12, y + 14]], `rgba(100,58,36,${0.45 * t})`, 1.5); }
        for (let n = 0; n < 66; n++) { const x = -500 + n * 20, y = 214 + (n % 4) * 9, h = lerp(42, 18 + RN[n] * 8, t), b = Math.sin(now * 1.2 + n) * 2 + t * (12 + RN[n + 9] * 10); limb([[x, y], [x + b * 0.3, y - h * 0.7], [x + b, y - h * (1 - t * 0.25)]], mix('#8fa04a', '#a87a48', t), 2.4); if (t < 0.6) oval(x + b, y - h, 2.4, 5, '#d8b850'); }
        P('man2', 188, 252, { nod: 0.34 * t, lean: 0.06 + 0.1 * t, h1: [24, -44] }); P('child', 230, 254, { k: 0.66, face: -1 }); jar(262, 256, 0.8); });
    },
    /** 桌上的手和钱 */
    coins({ now, p }) {
      const v = cam(p, now), n = p.n;
      wash(['#6a4a40', '#8f6448']); lens(v, 1, () => { glow(200, 90, 240, 0.5); box(-1500, 178, 3400, 600, '#8a5a3c'); limb([[-1500, 178], [1900, 178]], '#b07c52', 5); for (let q = 0; q < 5; q++) limb([[-1500, 200 + q * 24], [1900, 204 + q * 22]], 'rgba(60,32,24,.18)', 2);
        oval(200, 214, 84, 24, '#6b4a30'); oval(200, 209, 78, 20, '#a87a4a'); oval(200, 211, 66, 14, '#8a6038'); for (let q = 0; q < 26; q++) { const u = 0.16 + q / 32, on = n > u ? 1 : 0; if (!on) continue; const a = q * 2.4, r = Math.sqrt(q / 26), fall = cl((n - u) / 0.07), x = 200 + Math.cos(a) * r * 52, y = 210 + Math.sin(a) * r * 9 - (1 - fall) * 46; oval(x, y + 1.6, 7, 4, 'rgba(50,28,20,.4)'); oval(x, y, 7, 4, q % 5 === 2 ? '#b8683c' : '#e6e2d6'); oval(x, y - 0.6, 4.6, 2.4, q % 5 === 2 ? '#d08a58' : '#fbf8ee'); }
        const hand = (x, y, f, sleeve, edge, skin, open) => { limb([[x - 190 * f, y - 74], [x - 60 * f, y - 26]], sleeve, 40); limb([[x - 72 * f, y - 30], [x - 58 * f, y - 25]], edge, 41); limb([[x - 48 * f, y - 21], [x - 10 * f, y - 5]], skin, 22); for (let q = 0; q < 4; q++) limb([[x - 12 * f, y - 9 + q * 5], [x + (10 + open * 8 - q * 2) * f, y - 6 + q * 6]], skin, 8); limb([[x - 16 * f, y - 10], [x + 2 * f, y - 20]], skin, 8); };
        const k = Math.sin(now * 1.1) * 3; hand(142, 166 + k, 1, '#4f8a86', '#f0c46a', '#7a4c30', 1); hand(262, 160 - k, -1, '#e9e2d0', '#4f7f9f', '#b57c55', 0.4); const c = 176 - k * 0.4; hand(322, c + 8, -1, '#8a8494', '#c8c4d0', '#a8714a', 0); oval(304, c + 4, 6.4, 5, '#b8683c'); oval(304, c + 3, 4, 3, '#d08a58'); });
    },
    /** 捐钱的屋子。m 0 想着南边、1 袋子交出去 */
    give({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.4);
      wash(['#6a5048', '#94705a']); lens(v, 1, () => { walls('#b8986f', '#86603f', { seed: 450 }); box(-1600, 164, 3600, 55, '#4a727e'); box(-1600, 159, 3600, 5, '#c9a058'); beams(24, '#5d4232', '#8f7050'); win(206, 50, 60, 66, '#e58a5c', '#5d4232'); poly([[206, 100], [232, 90], [266, 98], [266, 116], [206, 116]], '#6a4a62'); oval(250, 78, 7, 7, '#ffeebd'); glow(200, 180, 180, 0.5);
        if (m === 0) { [['bro4', 120, 1], ['greek', 160, 1], ['gwoman', 292, -1], ['cyrene', 330, -1], ['bro5', 370, -1], ['gwoman2', 84, 1]].forEach(([q, x, f], n) => P(q, x, 240 + (n % 2) * 6, { face: f, nod: -0.2, breath: br(now, n), h1: n === 1 ? [30, -90] : n === 3 ? [15, -56] : null })); }
        else { P('barnabas', 136, 246, { h1: [32, -58], h2: [26, -54], breath: br(now) }); P('paul', 90, 244, { breath: br(now, 1) }); P('cyrene', 206, 246, { face: -1, lean: 0.06, h1: [34, -58], h2: [28, -54], breath: br(now, 2) }); purse(171, 188 + w * 0.5, 1); P('greek', 250, 243, { face: -1 }); P('gwoman', 288, 246, { face: -1, h1: [14, -56] }); P('bro4', 326, 243, { face: -1 }); }
        void w; });
    },
    /** 老弟兄家的门。side 他让到一边 */
    door({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, o = ramp(p.open, 0.25, 0.8), X = 262, w = Math.sin(now * 1.3);
      wash(['#8a6656', '#b08a6c']); lens(v, 1, () => { walls('#b9926f', '#80583f', { seed: 410 }); beams(26, '#5d4030', '#94704f'); win(66, 60, 40, 46, '#e8c890', '#6b4a34');
        // 门外：天、远处的房子
        box(X - 38, 96, 84, 134, '#54382c', 3); box(X - 30, 104, 68, 122, '#f0d9a0'); box(X - 30, 176, 68, 50, '#d8bd92'); box(X + 8, 140, 30, 40, '#d0b48a'); box(X - 28, 154, 22, 26, '#c9ab80'); if (o > 0.02) { g.save(); g.beginPath(); g.rect(X - 30, 104, 68, 128); g.clip(); person('barnabas', X + 26, 224, { k: 0.94, face: -1 }); person('paul', X + 2, 228, { face: -1, h1: [26, -56 + w * 0.4], h2: [22, -52], breath: br(now) }); g.restore(); }
        const q = 68 * (1 - 0.84 * o); poly([[X - 30, 104], [X - 30 + q, 104 + o * 5], [X - 30 + q, 230 - o * 2], [X - 30, 226]], '#8a5a38'); for (const y of [134, 192]) limb([[X - 28, y], [X - 32 + q, y]], 'rgba(40,22,16,.4)', 2.4);
        if (o > 0.4) { poly([[X - 28, 228], [X + 36, 228], [X + 10, 300], [X - 110, 300]], 'rgba(255,230,170,.26)'); purse(X - 24, 180 + w * 0.4, 1.05); }
        box(60, 196, 70, 8, '#6b4530', 2); box(68, 204, 7, 42, '#54351f'); box(114, 204, 7, 42, '#54351f'); plate(96, 194, 0.9, 2);
        const x = lerp(202, 164, p.side); P('oldbro', x, 246, { h1: m ? [-10, -52] : [lerp(30, 24, o), lerp(-70, -58, o)], h2: m ? [30, -56] : null, lean: m ? 0.12 : 0.02, nod: m ? 0.14 : 0, step: m && p.side > 0.03 && p.side < 0.97 ? now * 4 : null, breath: br(now, 1) }); });
    },
    /** 王宫：窗前一个戴王冠的黑影，看着底下的城 */
    palace({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 1.2);
      sky('dusk', v, now, { sun: null, hills: ['#4f3a5a', '#42304e'], y: 176 }); lens(v, 0.5, () => { for (let n = 0; n < 18; n++) { const x = -200 + n * 46, h = 24 + RN[n] * 26; box(x, 200 - h, 40, h + 40, n % 2 ? '#5a4258' : '#4f3a50'); if (n % 3) box(x + 12, 208 - h, 6, 9, '#ffcb78'); } });
      lens(v, 1, () => { g.beginPath(); g.rect(-1600, -900, 3600, 1900); g.moveTo(86, 206); g.lineTo(86, 60); g.arc(190, 60, 104, Math.PI, 0); g.lineTo(294, 206); g.closePath(); g.fillStyle = '#2a1b30'; g.fill('evenodd'); g.beginPath(); g.moveTo(86, 206); g.lineTo(86, 60); g.arc(190, 60, 104, Math.PI, 0); g.lineTo(294, 206); g.strokeStyle = '#7a4a4a'; g.lineWidth = 7; g.stroke(); box(74, 204, 232, 12, '#6a3f46', 2); box(-1600, 232, 3600, 900, '#1f1426'); limb([[-1600, 232], [1900, 232]], '#54344a', 2);
        for (const [x, f] of [[40, 1], [340, -1]]) { poly([[x - 26, -140], [x + 26, -140], [x + 20 + f * 4, 232], [x - 24, 232]], '#6d222c'); for (let n = 0; n < 3; n++) limb([[x - 14 + n * 14, -130], [x - 16 + n * 15, 228]], '#541824', 3); }
        P('king1', 232, 246, { face: -1, h1: [28, -58], h2: [22, -54], nod: 0.14, breath: w * 0.6 }); P('soldier', 336, 246, { face: -1, h1: [16, -58] }); limb([[320, 250], [320, 120]], '#8a6a4a', 3); S.blaze(392, 160, 14, 22, now); limb([[392, 162], [392, 236]], '#6b4530', 5); });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
