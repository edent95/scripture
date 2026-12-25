// 《使徒行传》第 10 章，「讲成故事」的写法：祷告的罗马军官，房顶上的布，和一道门槛。
// 人物长相在 bible-stage.js。p 里的 cx、cy、z 是镜头；m 是这个布景里正在演哪一段（直接换，不慢慢变）。天使和耶稣只画成光。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';

const START = {
  port: { cx: 200, cy: 130, z: 0.9, m: 0 },
  front: { cx: 200, cy: 145, z: 1, m: 0, x: 0, low: 0 },
  pray: { cx: 200, cy: 145, z: 1, m: 0, L: 0, x: 0 },
  way: { cx: 200, cy: 140, z: 1, m: 0 },
  roof: { cx: 200, cy: 140, z: 1, m: 0, open: 0, d: 0 },
  cloth: { cx: 200, cy: 150, z: 1, m: 0 },
  mother: { cx: 200, cy: 155, z: 1.1 },
  gate: { cx: 200, cy: 145, z: 1, m: 0, x: 0 },
  table: { cx: 200, cy: 155, z: 1.1 },
  hall: { cx: 200, cy: 145, z: 1, m: 0, L: 0 },
  lake: { cx: 200, cy: 140, z: 1, x: 0 },
  hill: { cx: 200, cy: 130, z: 1, day: 0 },
  pool: { cx: 200, cy: 145, z: 1, x: 0 },
  supper: { cx: 200, cy: 155, z: 1.1 },
  news: { cx: 200, cy: 140, z: 1, x: 0 },
};
export const BEATS = chain(START, [
  ['该撒利亚是海边的港口城', 'port', 8, { cx: 210, cy: 126, z: 1 }],
  ['他是个百夫长', 'port', 7, { m: 1, cx: 146, cy: 156, z: 1.7 }],
  ['他和全家都敬畏犹太人的上帝', 'pray', 7, { m: 0, cx: 190, cy: 160, z: 1.4 }],
  ['都停在他家门口，不进去', 'front', 8, { m: 0, cx: 212, cy: 156, z: 1.25 }],
  ['忽然屋里亮了，有声音叫他', 'pray', 7, { m: 1, L: 1, cx: 214, cy: 140, z: 1.05 }],
  ['管着一百个兵的人，害怕了', 'pray', 6, { m: 1, L: 0.9, cx: 170, cy: 170, z: 1.9 }],
  ['你的祷告和你的周济已经升到上帝面前', 'pray', 8, { m: 1, L: 1.3, cx: 214, cy: 110, z: 0.9 }],
  ['哥尼流叫来两个家仆', 'pray', 7, { m: 2, L: 0, cx: 224, cy: 156, z: 1.35 }],
  ['彼得上房顶去祷告', 'roof', 8, { m: 0, cx: 190, cy: 134, z: 0.95 }],
  ['楼下正在做饭，烟从院子里升上来', 'roof', 7, { m: 0, cx: 236, cy: 120, z: 1.8 }],
  ['他看见天开了', 'roof', 7, { m: 1, open: 1, cx: 214, cy: 70, z: 1.1 }],
  ['像一大块布，四个角吊着', 'roof', 9, { m: 1, open: 1, d: 1, cx: 184, cy: 104, z: 1.05 }],
  ['彼得往里看', 'cloth', 8, { m: 0, cx: 200, cy: 160, z: 1.35 }],
  ['彼得，起来，宰了吃！', 'roof', 6, { m: 1, open: 1, d: 1, cx: 214, cy: 116, z: 1.5 }],
  ['主啊，绝对不行！', 'roof', 6, { m: 2, open: 1, d: 1, cx: 258, cy: 116, z: 2.2 }],
  ['从小就是这样', 'mother', 8, { cx: 204, cy: 172, z: 1.55 }],
  ['上帝已经洁净的，你不可当作俗的', 'cloth', 8, { m: 1, cx: 200, cy: 120, z: 0.95 }],
  ['然后那块布收回天上去了', 'roof', 7, { m: 3, open: 0.3, d: 0, cx: 214, cy: 90, z: 1 }],
  ['房顶上只剩下风', 'roof', 7, { m: 4, open: 0, d: 0, cx: 258, cy: 120, z: 1.75 }],
  ['楼下大门口有人喊', 'gate', 7, { m: 0, cx: 164, cy: 158, z: 1.4 }],
  ['彼得没有动，他还在想那块布', 'roof', 7, { m: 4, open: 0.35, cx: 250, cy: 104, z: 1.3 }],
  ['彼得走下楼梯', 'gate', 8, { m: 1, x: 1, cx: 236, cy: 140, z: 1.05 }],
  ['我就是你们要找的人', 'gate', 6, { m: 2, x: 1, cx: 186, cy: 160, z: 1.7 }],
  ['到一个外族人的家里去', 'gate', 6, { m: 2, x: 1, cx: 240, cy: 194, z: 2 }],
  ['留他们住了一夜', 'table', 8, { cx: 204, cy: 164, z: 1.35 }],
  ['第二天一早，他跟他们走了', 'way', 8, { cx: 214, cy: 146, z: 1.1 }],
  ['哥尼流早就把亲戚和好朋友都请来了', 'hall', 7, { m: 0, cx: 246, cy: 150, z: 1.1 }],
  ['俯伏在他脚前拜他', 'front', 7, { m: 1, low: 1, cx: 186, cy: 168, z: 1.6 }],
  ['彼得把他拉了起来', 'front', 6, { m: 1, low: 0, cx: 190, cy: 156, z: 1.7 }],
  ['那道门槛就在前面', 'front', 7, { m: 2, cx: 226, cy: 190, z: 1.95 }],
  ['彼得迈了过去', 'front', 7, { m: 2, x: 1, cx: 246, cy: 160, z: 1.5 }],
  ['他先把话说明白', 'hall', 7, { m: 1, cx: 156, cy: 150, z: 1.15 }],
  ['不可把任何人看作俗的或不洁净的', 'hall', 7, { m: 1, cx: 96, cy: 156, z: 1.95 }],
  ['任何人。房顶上那块布', 'cloth', 7, { m: 2, cx: 200, cy: 150, z: 1.15 }],
  ['哥尼流讲了四天前的那个下午', 'hall', 7, { m: 2, cx: 156, cy: 160, z: 1.6 }],
  ['彼得看着这一屋子人', 'hall', 8, { m: 1, cx: 290, cy: 160, z: 1.45 }],
  ['上帝是不偏待人的', 'hall', 6, { m: 1, cx: 104, cy: 152, z: 1.6 }],
  ['他讲起了耶稣', 'lake', 9, { x: 1, cx: 214, cy: 140, z: 1.05 }],
  ['他们竟把他挂在木头上杀了', 'hill', 8, { day: 0, cx: 200, cy: 120, z: 1.15 }],
  ['第三天，上帝使他复活', 'hill', 9, { day: 1, cx: 262, cy: 144, z: 1.1 }],
  ['把头盔抱在怀里', 'hall', 7, { m: 1, cx: 356, cy: 158, z: 2 }],
  ['凡是信他的人', 'hall', 6, { m: 1, cx: 180, cy: 146, z: 1.05 }],
  ['圣灵降在所有听道的人身上', 'hall', 9, { m: 3, L: 1, cx: 246, cy: 134, z: 0.95 }],
  ['约帕来的弟兄靠着墙，看呆了', 'hall', 7, { m: 3, L: 0.9, cx: 6, cy: 156, z: 1.7 }],
  ['他转过身问那几个弟兄', 'hall', 7, { m: 4, L: 0.7, cx: 56, cy: 154, z: 1.45 }],
  ['一个接一个走到水里', 'pool', 9, { x: 1, cx: 204, cy: 150, z: 1.15 }],
  ['彼得在外族人中间坐了下来', 'supper', 8, { cx: 204, cy: 160, z: 1.35 }],
  ['这件事走得比他快', 'news', 8, { x: 1, cx: 216, cy: 138, z: 1.05 }],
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
    rwoman: Q('#b57c55', '#3a241c', '#d8906a', '#b57250', '#f0d9a0', { bun: 1, edge: '#f0d9a0' }), rwoman2: Q('#b07850', '#7a5a40', '#6fa098', '#537f78', '#f0d9a0', { bun: 1, edge: '#f0d9a0' }), rman: Q('#b57c55', '#2a1c1a', '#f1ead8', '#cfc6ae', '#5f7f9a', { edge: '#5f7f9a' }), rold: Q('#b07850', '#e6e0d4', '#d9c9e0', '#b5a3be', '#7a5a8a', { edge: '#7a5a8a' }), rboy: Q('#b57c55', '#5a3a2a', '#e0b060', '#bd8d3d', '#8a5a34', { gown: 0 }), cook: Q('#a26a44', '#2a1c1a', '#c9b08a', '#a68e6a', '#a8543a', { gown: 0, turban: '#f1ead8' }),
    corn: Q('#b57c55', '#5a4636', '#f1ead8', '#d3c8b0', '#a83f3a', { edge: '#a83f3a' }), rsold: Q('#b57c55', '#3a2a22', '#a83f3a', '#842f2b', '#e0b060', { armour: 1, gown: 0 }),
    mum: Q('#a26a44', '#4a3a34', '#8a7fa0', '#6b6180', '#e9dcc0', { wrap: '#d6d0e0', band: '#6b6180' }), simon: Q('#9a623f', '#4a3a30', '#8a6a4a', '#6b5036', '#3a2a22', { beard: '#4a3a30', gown: 0 }), bro: Q('#a26a44', '#5a4a3a', '#7f9a7a', '#607a5c', '#e0c07a', { beard: '#5a4a3a', wrap: '#e6dcc0', band: '#607a5c' }), bro2: Q('#94603d', '#2a1c1a', '#b5764a', '#8f5a36', '#e9dcc0', { beard: '#2a1c1a' }), bro3: Q('#a56b45', '#8a8078', '#8f86a8', '#6d6586', '#e9dcc0', { beard: '#8a8078', wrap: '#dcd6e4', band: '#6d6586' }),
  });
  const { person, poly, limb, box, oval, glow, wash, lens, cam, sky, oil, jar, sea, ship, bush, put, ridge, flat, sheep, camel, donkey, staff } = S;
  const { P, kneel, bowed, room, beams, win, door, bit, CL, city, row, ground, shaft, plate, hide, rack, tannery, grit } = props(K, S);
  const br = (now, n = 0) => Math.sin(now * 1.3 + n * 1.7) * 0.6;
  /** 罗马头盔 */
  const helmet = (x, y, k = 1) => put(x, y, k, () => { g.beginPath(); g.arc(0, 0, 11, Math.PI, TAU); g.closePath(); g.fillStyle = '#c9a85a'; g.fill(); box(-13, -2, 26, 4, '#a8843f', 1); poly([[4, 2], [10, 2], [9, 12], [5, 10]], '#a8843f'); g.beginPath(); g.moveTo(-14, -6); g.quadraticCurveTo(-8, -22, 9, -14); g.quadraticCurveTo(0, -12, -9, -2); g.closePath(); g.fillStyle = '#b8433a'; g.fill(); });
  const pig = (x, y, k, face = 1) => put(x, y, k, () => { for (const u of [-12, -6, 7, 12]) limb([[u, -9], [u, 0]], '#c98a7a', 4); oval(0, -16, 19, 10.5, '#e0a594'); oval(17, -17, 8.4, 7.6, '#e0a594'); oval(24, -15.6, 3.4, 4, '#c98a7a'); poly([[12, -22], [17, -29], [19, -21]], '#c98a7a'); oval(19, -19, 1.1, 1.1, '#3a2420'); g.beginPath(); g.arc(-21, -20, 3, 0, 4.6); g.strokeStyle = '#c98a7a'; g.lineWidth = 2; g.stroke(); }, 0, face);
  const lizard = (x, y, k, now, face = 1) => put(x, y, k, () => { const w = Math.sin(now * 2) * 3; g.beginPath(); g.moveTo(-28, -2 + w); g.quadraticCurveTo(-14, -9, 0, -5); g.strokeStyle = '#6f8f4a'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); oval(3, -6, 12, 4.4, '#7fa055'); oval(17, -8, 6, 3.8, '#7fa055'); for (const u of [-3, 9]) limb([[u, -5], [u + 4, 1]], '#6f8f4a', 2.6); oval(19, -9, 1, 1, '#22301a'); }, 0, face);
  const snake = (x, y, k, now, face = 1) => put(x, y, k, () => { g.beginPath(); for (let n = 0; n <= 18; n++) g[n ? 'lineTo' : 'moveTo'](-30 + n * 3, -4 + Math.sin(n * 0.7 + now * 2) * 4 - (n > 13 ? (n - 13) * 3 : 0)); g.strokeStyle = '#8a7a3a'; g.lineWidth = 5; g.lineCap = g.lineJoin = 'round'; g.stroke(); oval(26, -20 + Math.sin(12.6 + now * 2) * 4, 5, 3.4, '#9f8f4a'); }, 0, face);
  const bird = (x, y, k, now, c, d, face = 1) => put(x, y, k, () => { const f = Math.sin(now * 7 + x) * 9; poly([[-4, -3], [-14, -14 - f], [5, -4]], d); oval(0, 0, 11, 5.4, c); oval(10, -4, 4.4, 4.2, c); poly([[13, -5], [20, -3], [13, -2]], '#d99a3c'); poly([[-9, -1], [-20, 2], [-10, 3]], d); poly([[-3, -2], [-9, -18 - f], [7, -3]], c); }, 0, face);
  /** 四个角吊着的大布，(x, y) 是布底；里面是各样动物 */
  const sheet = (x, y, k, now) => put(x, y, k, () => {
    const w = Math.sin(now * 1.1) * 3; for (const [a, b] of [[-84, -74], [84, -74], [-128, -56], [128, -56]]) limb([[a, b + w * 0.3], [a * 0.72, -640]], 'rgba(255,246,216,.85)', 2.4);
    g.beginPath(); g.moveTo(-128, -56); g.quadraticCurveTo(-104, -58, -84, -74); g.quadraticCurveTo(0, -40 + w, 84, -74); g.quadraticCurveTo(104, -58, 128, -56); g.quadraticCurveTo(70, 6, 0, 6); g.quadraticCurveTo(-70, 6, -128, -56); g.closePath(); g.fillStyle = '#d6cdb8'; g.fill();
    camel(-30, -14, 0.52, now, {}); donkey(38, -14, 0.6, now, { face: -1 }); sheep(-62, -20, 0.8, now); sheep(74, -20, 0.8, now, '#8a6a52', -1); pig(6, -8, 0.95); pig(-34, -5, 0.7, -1); lizard(44, -8, 0.9, now); snake(-66, -14, 0.7, now, -1); bird(-58, -66, 0.8, now, '#8a5a3a', '#6b4228'); bird(24, -84, 0.7, now, '#f3ece0', '#c9c0b0', -1); bird(70, -60, 0.7, now, '#4f5f7a', '#3a475e', -1);
    g.beginPath(); g.moveTo(-128, -56); g.quadraticCurveTo(-60, -6 + w, 0, -9 + w); g.quadraticCurveTo(60, -6 + w, 128, -56); g.quadraticCurveTo(84, 14, 0, 16); g.quadraticCurveTo(-84, 14, -128, -56); g.closePath(); g.fillStyle = '#f7f1e0'; g.fill(); for (const u of [-70, -28, 22, 66]) limb([[u, -18 + Math.abs(u) * 0.05], [u * 0.8, 6 - Math.abs(u) * 0.12]], 'rgba(150,130,100,.28)', 2.4); for (const u of [-128, 128]) oval(u, -56, 5, 5, '#f7f1e0');
  });
  /** 天开了：一道亮口子 */
  const rift = (x, y, a, now) => { if (a <= 0.01) return; glow(x, y, 200, 0.8 * a, '255,244,206'); g.save(); g.globalAlpha *= cl(a); g.beginPath(); g.moveTo(x - 120 * a, y); g.quadraticCurveTo(x, y - 34 * a, x + 120 * a, y); g.quadraticCurveTo(x, y + 26 * a, x - 120 * a, y); g.fillStyle = '#fffbea'; g.fill(); g.restore(); void now; };
  /** 罗马人家的墙：下半截红的，上面一道边 */
  const villa = (seed, dim = 0) => { room(mix('#ecdcb8', '#6a5560', dim), mix('#c9a888', '#4a3a44', dim), { seed }); box(-1600, 158, 3600, 62, mix('#b5503f', '#5a2c38', dim)); box(-1600, 152, 3600, 6, mix('#e8b458', '#7a5a48', dim)); for (let n = -14; n < 24; n++) box(n * 74, 166, 60, 46, mix('#a34436', '#4f2632', dim), 1); };
  const pillar = (x, y0 = -80, y1 = 226) => { box(x - 11, y0, 22, y1 - y0, '#f6eed8'); box(x + 3, y0, 8, y1 - y0, '#d9cdb0'); box(x - 17, y1 - 9, 34, 10, '#e6dabc', 2); box(x - 17, y0 + 60, 34, 9, '#e6dabc', 2); };
  /** 三个去约帕的人 */
  const three = (x, y, now, o = {}, gap = 42) => { P('servant', x - gap, y - 3, { ...o, breath: br(now, 1) }); P('cook', x - gap * 2, y, { ...o, breath: br(now, 2) }); P('roman', x, y, { ...o, breath: br(now) }); };

  return {
    /** 该撒利亚。m 0 港口、1 百夫长和他的兵 */
    port({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.3);
      sky('day', v, now, { sun: [80, 24, 13], hills: null }); lens(v, 0.4, () => sea(0, now, { base: 158 })); lens(v, 0.55, () => { sea(1, now, { base: 164 }); ship(60, 178, 0.42, { now, sail: 1 }); ship(-60, 186, 0.5, { now, sail: 0.2 }); });
      lens(v, 0.7, () => { sea(2, now, { base: 176 }); box(150, 60, 26, 130, '#efe4c8'); box(144, 54, 38, 9, '#d0b888', 1); box(155, 36, 16, 20, '#e6d6b0'); glow(163, 38, 26, 0.6); poly([[150, 38], [163, 26], [176, 38]], '#b5503f'); poly([[90, 196], [100, 186], [1900, 186], [1900, 260], [90, 260]], '#d8c39a');
        for (let n = 0; n < 7; n++) { const x = 216 + n * 74, h = 62 + RN[n + 5] * 40; box(x, 190 - h, 66, h, n % 2 ? '#f0e4c6' : '#e2d2ac'); poly([[x - 6, 190 - h], [x + 33, 172 - h], [x + 72, 190 - h]], '#b5583f'); for (let q = 0; q < 4; q++) box(x + 6 + q * 16, 196 - h, 6, h - 8, '#fbf5e4'); } });
      lens(v, 1, () => {
        ground(222, '#d9c4a0'); for (let n = -20; n < 30; n++) limb([[n * 60, 224], [(n * 60 - 200) * 1.3 + 200, 330]], 'rgba(120,90,60,.2)', 2);
        if (m === 0) { for (let n = 0; n < 9; n++) bit(20 + n * 46 + RN[n] * 14, 236 + (n % 3) * 8, 1.2, CL[n % 6]); P('sailor', 60, 262, { step: now * 4 }); P('roman', 330, 258, { face: -1 }); }
        else { for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) S.soldier(230 + n * 26 + r * 9, 232 + r * 9, 2.5, '#a83f3a', '#c9a85a'); P('cornelius', 146, 252, { h1: [30, -66 + w], breath: br(now) }); P('roman', 96, 246, {}); }
      });
    },
    /** 哥尼流家门口。m 0 来领东西的人、1 彼得来了、2 门槛。low 俯伏；x 迈过去 */
    front({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.4), u = p.x;
      sky('day', v, now, { hills: null }); lens(v, 0.6, () => { sea(0, now, { base: 176 }); }); lens(v, 1, () => {
        box(-1500, 120, 1690, 112, '#e2cfa8'); box(-1500, 112, 1690, 9, '#b5583f'); grit(40, 70, 'rgba(110,80,50,.14)', -600, 170, 130, 220);
        box(178, 30, 1500, 204, '#f0e4c6'); poly([[160, 32], [178, 4], [1700, 4], [1700, 32]], '#b5583f'); for (let n = 0; n < 40; n++) limb([[176 + n * 18, 8], [170 + n * 18, 30]], 'rgba(90,34,28,.3)', 2); grit(40, 90, 'rgba(130,100,60,.14)', 340, 900, 50, 210); box(178, 180, 1500, 50, '#b5503f'); box(178, 175, 1500, 5, '#e8b458');
        box(236, 88, 96, 142, '#7a4a34', 2); box(244, 96, 80, 134, '#f2c98c'); glow(284, 160, 80, 0.45); g.save(); g.beginPath(); g.rect(244, 96, 80, 134); g.clip(); [['rwoman', 256, 1], ['rold', 288, -1], ['rwoman2', 314, -1]].forEach(([who, q, f], n) => person(who, q, 229, { k: 0.8, face: m === 0 ? f : -1, breath: br(now, n) })); g.restore();
        pillar(222, 26, 232); pillar(346, 26, 232); ground(230, '#d3bb94');
        // 门槛
        box(228, 226, 112, 6, '#fbf3dc', 1); box(224, 231, 120, 9, '#d9c8a2', 1); limb([[226, 231], [342, 231]], '#a88f66', 1.6);
        if (m === 0) { P('corn', 276, 229, { face: -1, lean: 0.14, h1: [38, -62], h2: [32, -58], breath: br(now) }); put(232, 168, 1, () => { oval(0, 0, 11, 12, '#c9a46a'); limb([[-5, -11], [5, -11]], '#7a5a30', 3); }); P('widow', 188, 246, { lean: 0.1, h1: [34, -68], h2: [28, -66], breath: br(now) }); P('elder', 138, 246, { h1: [18, -56] }); P('woman2', 92, 244, {}); P('child', 62, 246, { k: 0.62 }); }
        if (m >= 1) { P('bro', 60, 244, { breath: br(now, 2) }); P('bro2', 98, 248, { breath: br(now, 3), nod: m === 2 ? 0.1 : 0 }); P('bro3', 24, 247, {}); }
        if (m === 1) { const d = p.low; if (d > 0.35) bowed('corn', 210, 247, d, { face: -1, robe: '#d3c8b0' }); else P('corn', 212, 246, { face: -1, lean: 0.1 + d * 1.2, nod: 0.12, sit: d, h1: [28, -58] }); P('peter', 152, 246, { lean: 0.06 + (d > 0.05 ? 0.16 : 0), nod: 0.16, h1: [36, -56 + d * 14], h2: [30, -52 + d * 14], breath: br(now) }); }
        if (m === 2) { const x = lerp(196, 284, u), up = ramp(u, 0.3, 0.55) * 16; P('peter', x, 246 - up, { step: u > 0.02 && u < 0.98 ? now * 5 : null, nod: u < 0.5 ? 0.22 : 0, h1: [14, -56] }); if (u > 0.01) P('corn', 372, 246, { face: -1, h1: [22, -68 + w] }); }
      });
    },
    /** 哥尼流祷告的屋子。m 0 祷告、1 光、2 差人 */
    pray({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, L = p.L, w = Math.sin(now * 1.3);
      wash(['#ecdcb8', '#dcc8a0']); lens(v, 1, () => {
        villa(20, 0.22); win(66, 52, 44, 54, '#a9d3dc', '#a8705a'); win(330, 52, 44, 54, '#a9d3dc', '#a8705a'); pillar(28); pillar(400); box(118, 238, 110, 10, '#7a3f4a', 2); shaft(252, 238, L, now); if (L > 0.02) { glow(256, 160, 62 * cl(L), 0.9 * cl(L), '255,252,236'); }
        if (m === 0) { kneel('corn', 170, 246, { nod: 0.24, lean: 0.06, h1: [20, -56], h2: [17, -54], breath: br(now), shin: '#d3c8b0' }); P('rwoman', 292, 240, { face: -1, nod: 0.24, h1: [15, -70], h2: [12, -66] }); P('rboy', 326, 242, { k: 0.72, face: -1, nod: 0.2 }); P('cook', 362, 240, { face: -1, nod: 0.24 }); }
        if (m === 1) kneel('corn', 160, 246, { nod: -0.3, lean: -0.18, h1: [26, -72 + w], h2: [20, -62], breath: br(now), shin: '#d3c8b0' });
        if (m === 2) { P('corn', 176, 244, { h1: [32, -72 + w * 2], h2: [26, -56], breath: br(now) }); P('roman', 240, 246, { face: -1, breath: br(now, 1) }); P('servant', 282, 243, { face: -1, nod: 0.05 }); P('cook', 320, 246, { face: -1 }); }
      });
    },
    /** 彼得跟他们走 */
    way({ now, p }) {
      const v = cam(p, now), sc = now * 44, st = now * 6;
      sky('dawn', v, now, { sun: [320, 112, 15], hills: null }); lens(v, 0.4, () => sea(0, now, { base: 160 })); lens(v, 0.55, () => sea(1, now, { base: 168 }));
      lens(v, 0.8, () => { poly([[-1500, 206], [1900, 200], [1900, 600], [-1500, 600]], '#d8bd94'); for (let n = 0; n < 9; n++) bush(mod(n * 210 - sc * 0.6, 1890) - 700, 214, 0.8, n % 2 ? '#8f9a62' : '#7c8a56'); });
      lens(v, 1, () => { flat(226, '#e0c69c'); for (let n = 0; n < 26; n++) oval(mod(RN[n] * 1600 - sc, 1600) - 600, 236 + RN[n + 30] * 46, 9, 2, 'rgba(120,80,50,.22)'); three(330, 246, now, { step: st }, 40); P('peter', 196, 248, { step: st + 1, h1: [20, -62] }); staff(216, 250, 112); ['bro', 'bro2', 'bro3'].forEach((q, n) => P(q, 146 - n * 40, 245 + (n % 2) * 4, { step: st + n * 1.3 })); });
    },
    /** 硝皮匠家的房顶。open 天开多少；d 布下来多少；m 0 祷告、1 看、2 往后退、3 收走、4 一个人坐着 */
    roof({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.4), wind = Math.sin(now * 1.8) * 4;
      sky('noon', v, now, { sun: [330, -20, 14], hills: null }); lens(v, 0.4, () => sea(0, now, { base: 150 })); lens(v, 0.55, () => sea(1, now, { base: 160 })); lens(v, 0.7, () => { sea(2, now, { base: 172 }); poly([[-1500, 212], [100, 204], [1900, 210], [1900, 500], [-1500, 500]], '#dcc497'); });
      lens(v, 0.6, () => rift(150, -52, p.open, now));
      if (p.open > 0.02) lens(v, 1, () => glow(150, 70, 190, 0.45 * p.open, '255,246,214'));
      lens(v, 1, () => {
        if (p.d > 0.02 || m === 3) sheet(136, lerp(-190, 150, p.d), 0.86, now);
        flat(252, '#d3b788');
        // 房子：房顶在 y = 172
        box(204, 172, 1200, 82, '#d8bd92'); box(196, 164, 1200, 11, '#a8845a', 2); box(196, 168, 1200, 4, '#c9a97d'); grit(30, 40, 'rgba(110,74,46,.18)', 210, 620, 184, 240); box(236, 196, 24, 22, '#4a352c', 2); box(330, 152, 10, 16, '#c9a97d'); jar(352, 165, 0.6);
        rack(20, 256, 144, now); for (let n = 0; n < 7; n++) { const u = mod(now * 0.12 + n / 7, 1); oval(184 + u * 34 + wind * u, 250 - u * 150, 5 + u * 13, 4 + u * 9, `rgba(240,236,226,${0.3 * Math.sin(Math.PI * u)})`); } S.blaze(184, 256, 18, 15, now, 1); P('cook', 156, 262, { lean: 0.3, h1: [32, -36 + w], breath: 0 });
        const o = { breath: br(now) };
        if (m === 0) kneel('peter', 272, 168, { ...o, face: -1, nod: 0.1, h1: [20, -56], h2: [17, -54], shin: '#3a617d' });
        if (m === 1 || m === 3) P('peter', 278, 167, { ...o, face: -1, nod: lerp(-0.42, 0.02, p.d), lean: -0.04 + p.d * 0.12, h1: [24, -72 + w] });
        if (m === 2) P('peter', 292, 167, { ...o, face: -1, nod: -0.08, lean: -0.2, h1: [36, -82 + w * 2], h2: [30, -92 - w * 2] });
        if (m === 4) P('peter', 278, 168, { ...o, face: -1, sit: 1, legs: 'cross', seat: 12, lean: 0.14, nod: p.open > 0.1 ? -0.25 : 0.16, h1: p.open > 0.1 ? [18, -22] : [19, -50] });
      });
    },
    /** 那块布近看。m 1 光更亮、2 布里装的是人 */
    cloth({ now, p, B }) {
      const v = cam(p, now), m = B.p.m;
      sky('noon', v, now, { hills: null }); lens(v, 0.4, () => rift(200, -30, 1.1, now)); lens(v, 1, () => {
        glow(200, 90, 240, m === 1 ? 0.85 : 0.5, '255,248,224');
        if (m !== 2) sheet(200, 216, 1.35, now);
        else { put(200, 236, 1.35, () => { const w = Math.sin(now * 1.1) * 3; for (const [a, b] of [[-84, -74], [84, -74], [-128, -56], [128, -56]]) limb([[a, b], [a * 0.72, -640]], 'rgba(255,246,216,.85)', 2.4); g.beginPath(); g.moveTo(-128, -56); g.quadraticCurveTo(-104, -58, -84, -74); g.quadraticCurveTo(0, -40, 84, -74); g.quadraticCurveTo(104, -58, 128, -56); g.quadraticCurveTo(70, 6, 0, 6); g.quadraticCurveTo(-70, 6, -128, -56); g.closePath(); g.fillStyle = '#d6cdb8'; g.fill();
          [['rwoman', -72, 1], ['ethiopian', -38, 1], ['roman', -6, 1], ['rboy', 22, -1], ['rold', 48, -1], ['woman2', 78, -1]].forEach(([q, x, f], n) => person(q, x, -6 - Math.abs(x) * 0.12, { k: q === 'rboy' ? 0.52 : 0.72, face: f, nod: -0.08, breath: br(now, n) }));
          g.beginPath(); g.moveTo(-128, -56); g.quadraticCurveTo(-60, -10 + w, 0, -13 + w); g.quadraticCurveTo(60, -10 + w, 128, -56); g.quadraticCurveTo(84, 14, 0, 16); g.quadraticCurveTo(-84, 14, -128, -56); g.closePath(); g.fillStyle = '#f7f1e0'; g.fill(); for (const u of [-70, -28, 22, 66]) limb([[u, -18], [u * 0.8, 6 - Math.abs(u) * 0.12]], 'rgba(150,130,100,.28)', 2.4); }); }
      });
    },
    /** 小时候：母亲把两样东西分开 */
    mother({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 1.3);
      wash(['#b98f6a', '#d6b088']); lens(v, 1, () => {
        room('#cfa67c', '#96694a', { seed: 130 }); beams(26, '#7a5238', '#b08a62'); win(82, 64, 40, 44, '#f4e6b8', '#7a5238'); poly([[84, 108], [122, 108], [220, 280], [130, 280]], 'rgba(255,240,200,.18)'); limb([[250, 70], [340, 70]], '#7a5238', 3); for (const [x, c] of [[262, '#8a9a5a'], [290, '#c9a24a'], [318, '#8f5a4a']]) { limb([[x, 70], [x, 84]], '#7a5238', 1.6); oval(x, 94, 8, 12, c); }
        P('mum', 156, 244, { lean: 0.14, nod: 0.12, h1: [36, -64 + w * 2], h2: [30, -50], breath: br(now) }); P('child', 280, 246, { k: 0.68, face: -1, nod: -0.12, h1: [28, -72] });
        box(180, 196, 80, 8, '#7a4a30', 2); box(188, 204, 7, 42, '#5d3823'); box(246, 204, 7, 42, '#5d3823'); plate(204, 194, 0.95, 3); jar(236, 197, 0.5); 
        P('elder', 330, 244, { face: -1, sit: 1, seat: 24, nod: 0.06, h1: [20, -40] }); box(318, 220, 26, 24, '#5d3823', 2);
      });
    },
    /** 硝皮匠家门口。m 0 喊、1 彼得下楼、2 面对面 */
    gate({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.5), u = p.x;
      sky('noon', v, now, { sun: [60, 14, 13], hills: null }); lens(v, 0.5, () => sea(0, now, { base: 168 })); lens(v, 0.7, () => sea(1, now, { base: 178 }));
      lens(v, 1, () => { poly([[-1500, 226], [1900, 224], [1900, 600], [-1500, 600]], '#d8ba88'); for (let n = 0; n < 30; n++) oval(-500 + RN[n] * 1300, 240 + RN[n + 44] * 50, 9, 1.8, 'rgba(110,70,50,.2)');
        put(500, 0, 1, () => tannery(0, 236, now, 0), 0, -1); rack(-110, 240, 100, now); box(388, 234, 50, 4, '#c9a97d');
        // 院门的门槛
        box(206, 150, 12, 88, '#6b4530', 2); box(278, 150, 12, 88, '#6b4530', 2); box(200, 142, 96, 11, '#7d5236', 2); box(290, 176, 44, 62, '#cfb084'); box(214, 236, 68, 6, '#8a5a38', 1); box(160, 176, 46, 62, '#cfb084'); box(156, 170, 52, 8, '#a8845a', 1); box(288, 170, 48, 8, '#a8845a', 1);
        const o = m === 2 ? {} : { nod: -0.14 }; P('roman', 150, 248, { ...o, h1: m === 0 ? [22, -92 + w] : null, h2: m === 0 ? [18, -86] : null, breath: br(now) }); P('servant', 108, 245, { ...o, breath: br(now, 1) }); P('cook', 68, 248, { ...o, breath: br(now, 2) });
        if (m === 1) { const t = cl(u * 1.05), a = cl(t / 0.62), b = cl((t - 0.62) / 0.38); const x = b > 0 ? lerp(338, 252, b) : lerp(330, 338, 0) - 0; const y = b > 0 ? 246 : lerp(128, 236, a), xx = b > 0 ? x : lerp(290, 338, a); P('peter', xx, y, { face: b > 0 ? -1 : 1, step: t < 0.99 ? now * 5 : null, nod: 0.1 }); }
        if (m === 2) P('peter', 250, 247, { face: -1, nod: p.cx > 214 ? 0.34 : 0.02, h1: p.cx > 214 ? null : [28, -64 + w], breath: br(now) });
      });
    },
    /** 硝皮匠家的桌边，那一夜 */
    table({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 1.3);
      wash(['#3f3040', '#6a4c44']); lens(v, 1, () => { room('#94705a', '#66493c', { seed: 330 }); beams(26, '#4f362c', '#7d5c4a'); win(292, 58, 42, 48, '#1f2850', '#4f362c'); oval(318, 74, 5, 5, '#f1ecd8'); glow(200, 170, 190, 0.6); hide(82, 60, 1, now * 0.4, '#a8683f');
        P('servant', 176, 228, { nod: 0.04, breath: br(now, 1) }); P('simon', 230, 228, { face: -1, h1: [22, -60 + w], breath: br(now, 2) }); P('cook', 88, 244, { sit: 1, seat: 24, lean: 0.12, h1: [36, -46 + w * 2], breath: br(now, 3) }); P('roman', 42, 242, { sit: 1, seat: 24, h1: [22, -40] }); P('peter', 316, 244, { face: -1, sit: 1, seat: 24, lean: 0.16, nod: 0.05, h1: [40, -46], h2: [34, -42], breath: br(now) });
        box(124, 200, 156, 8, '#7a4a30', 2); box(134, 208, 8, 38, '#5d3823'); box(262, 208, 8, 38, '#5d3823'); oil(204, 200, 1.2, now); plate(156, 199, 1, 3); plate(250, 199, 1, 3); jar(180, 201, 0.5); });
    },
    /** 哥尼流家的大屋子。m 0 等着、1 彼得讲、2 哥尼流讲、3 圣灵降下、4 彼得问弟兄们 */
    hall({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, L = p.L, w = Math.sin(now * 1.4), J = m === 3 || m === 4;
      wash(['#ecdcb8', '#dcc8a0']); lens(v, 1, () => {
        villa(50, 0.06); for (const x of [-220, 40, 230, 440, 640]) pillar(x); win(120, 48, 46, 56, '#f4d9a0', '#a8705a'); win(312, 48, 46, 56, '#f4d9a0', '#a8705a'); door(-160, 226, 60, 116, 1, '#f4e4b8', '#8a5a38', '#7a4a34');
        if (L > 0.02) { shaft(300, 240, L * 0.9, now); glow(300, 130, 230, 0.55 * L, '255,240,196'); }
        const q = (n) => (J ? { nod: -0.24, h1: n % 2 ? [22, -98 + w * 3] : [24, -72], h2: n % 3 ? null : [16, -94 - w * 3] } : { nod: -0.03 });
        // 站在后面的
        [['rman', 214], ['rwoman2', 252], ['cook', 290], ['rsold', 356], ['rold', 396], ['rwoman', 432]].forEach(([who, x], n) => { P(who, x, 232, { face: -1, breath: br(now, n), ...q(n), ...(who === 'rsold' ? { h1: [16, -56], h2: [12, -50] } : {}) }); if (who === 'rsold') helmet(341, 180, 1); });
        // 坐在前面的
        [['rwoman', 246, 0.96], ['rboy', 288, 0.72], ['servant', 324, 0.96], ['woman2', 372, 0.96], ['rman', 416, 0.96]].forEach(([who, x, k], n) => P(who, x, 258 + (n % 2) * 5, { k, face: -1, sit: 1, seat: 12, legs: 'cross', breath: br(now, n + 6), nod: J ? -0.24 : -0.08, h1: J && n % 2 === 0 ? [20, -76 + w * 3] : undefined }));
        // 约帕来的弟兄
        if (m) ['bro', 'bro2', 'bro3'].forEach((who, n) => P(who, 22 - n * 38, 238 + (n % 2) * 4, { breath: br(now, n), nod: m === 3 ? -0.06 : 0, lean: m === 3 ? -0.1 : 0, h1: m === 3 ? (n === 1 ? [14, -78] : [22, -66]) : null }));
        if (m === 0) P('corn', 178, 246, { face: -1, nod: -0.02, h1: [24, -90 + w], breath: br(now) }); if (m === 1 || m === 3) P('corn', 186, 250, { face: -1, ...(J ? { nod: -0.3, h1: [24, -92 + w * 2], h2: [18, -88 - w * 2] } : { h1: [15, -52], h2: [12, -50] }), breath: br(now, 4) });
        if (m === 2) P('corn', 188, 250, { face: -1, h1: [32, -80 + w * 3], h2: [22, -58], breath: br(now, 4) }); if (m === 4) P('corn', 206, 250, { face: -1, nod: -0.2, h1: [22, -84] });
        if (m) P('peter', 104, 248, { face: m === 4 ? -1 : 1, h1: m === 2 ? [15, -54] : m === 3 ? [20, -70] : [32, -76 + w * 3], h2: m === 1 ? [24, -58 - w * 2] : m === 4 ? [-26, -80] : null, nod: m === 2 ? 0.04 : 0, breath: br(now) });
      });
    },
    /** 加利利的湖边：耶稣只画成一团走过去的光 */
    lake({ now, p }) {
      const v = cam(p, now), x = lerp(60, 230, p.x), w = Math.sin(now * 1.4);
      sky('dawn', v, now, { sun: [90, 104, 14], hills: ['#8f86a0', '#7f7a8c'], y: 164 }); lens(v, 0.6, () => { box(-1600, 168, 3600, 60, '#7fa6b4'); for (let n = 0; n < 16; n++) limb([[-200 + n * 52 + Math.sin(now + n) * 6, 176 + (n % 4) * 7], [-176 + n * 52 + Math.sin(now + n) * 6, 176 + (n % 4) * 7]], 'rgba(255,244,214,.5)', 2); });
      lens(v, 1, () => { ground(212, '#c9b98a', 'rgba(90,90,50,.2)'); for (let n = 0; n < 8; n++) bush(-120 + n * 92, 220 + (n % 2) * 6, 0.6, '#8fa06a'); limb([[-200, 250], [120, 244], [600, 250]], '#e0d0a4', 22);
        const near = (q) => cl(1 - Math.abs(x + 30 - q) / 90 + (x > q ? 1 : 0));
        glow(x, 182, 120, 0.95, '255,246,214'); glow(x, 196, 46, 1, '255,255,244'); for (let n = 0; n < 16; n++) { const u = mod(RN[n] + now * 0.1, 1); oval(x - 60 * u + (RN[n + 9] - 0.5) * 30, 232 - RN[n + 20] * 86, 1.8, 1.8, `rgba(255,250,226,${Math.sin(Math.PI * u)})`); }
        const a = cl(near(150) * 1.6); P('man', 150, 238, { sit: 1 - a, seat: 12, legs: 'cross', nod: -0.1, h1: a > 0.6 ? [16, -98 + w * 2] : [18, -24], h2: a > 0.6 ? [-12, -96] : null }); P('woman', 306, 246, { face: -1, h1: [28, -66 + w], h2: [22, -62] }); P('child', 336, 248, { k: 0.64, face: -1, h1: [24, -84] }); P('elder', 372, 244, { face: -1, lean: 0.24, h1: [22, -40] }); staff(350, 246, 46); });
    },
    /** 山上的木头，和空了的墓。day 0 天黑 → 1 第三天早晨 */
    hill({ now, p }) {
      const v = cam(p, now), d = p.day, c = ['#1a1426', '#3a2434', '#6a3a3c'].map((q, n) => mix(q, ['#8fb4cc', '#f2c89a', '#fbe6b4'][n], d));
      wash([mix('#1a1426', '#8fb4cc', d), mix('#3a2434', '#f2c89a', d), mix('#6a3a3c', '#fbe6b4', d)]); void c; lens(v, 0.14, () => { glow(330, 110, 110, d, '255,236,180'); if (d > 0.05) oval(330, lerp(180, 112, d), 14 * d, 14 * d, '#fff2c4'); });
      lens(v, 0.6, () => { ridge(196, 20, mix('#2a1d2c', '#a8a07c', d), 0.012, 2); poly([[40, 210], [96, 146], [150, 138], [204, 152], [270, 212]], mix('#241826', '#968e6e', d)); if (d < 0.98) { g.save(); g.globalAlpha *= 1 - d; limb([[138, 142], [138, 74]], '#120c14', 6); limb([[114, 92], [162, 92]], '#120c14', 5); g.restore(); } });
      lens(v, 1, () => { flat(226, mix('#1f1722', '#a9a274', d)); poly([[220, 236], [236, 170], [282, 142], [352, 138], [404, 168], [430, 236]], mix('#2b202e', '#b8a88c', d)); oval(320, 204, 30, 33, mix('#140e18', '#fff4cc', ramp(d, 0.4, 0.9))); box(280, 226, 90, 14, mix('#1f1722', '#a9a274', d)); glow(320, 200, 120, ramp(d, 0.45, 1) * 0.95, '255,246,210'); const o = ramp(d, 0.3, 0.8) * 62; oval(320 - o, 208, 33, 34, mix('#3a2e3c', '#9c8c74', d)); oval(320 - o - 3, 206, 25, 26, mix('#443848', '#b0a088', d)); for (let n = 0; n < 8; n++) bush(20 + n * 58, 246 + (n % 2) * 8, 0.6, mix('#1a1a22', '#7f9a5a', d)); if (d > 0.5) for (let n = 0; n < 8; n++) oval(36 + n * 50, 236 + (n % 3) * 6, 2.6, 2.6, `rgba(240,120,110,${(d - 0.5) * 2})`); });
    },
    /** 院子里的水池 */
    pool({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 1.4), x = lerp(150, 214, p.x);
      sky('dusk', v, now, { sun: [330, 70, 14], hills: null }); lens(v, 1, () => {
        box(-1500, 96, 3400, 134, '#ead9b4'); box(-1500, 86, 3400, 12, '#b5583f'); box(-1500, 176, 3400, 52, '#b5503f'); box(-1500, 172, 3400, 5, '#e8b458'); for (const u of [-200, -60, 80, 320, 460, 600]) pillar(u, 30, 230); box(-1500, 66, 3400, 24, '#efe0c0'); ground(228, '#d0ae8c');
        P('rsold', 330, 238, { face: -1, breath: br(now) }); P('rwoman2', 366, 240, { face: -1, h1: [15, -56] }); P('rold', 402, 238, { face: -1 }); P('bro2', 40, 238, { h1: [26, -60] }); P('bro', 2, 240, {}); P('rboy', 300, 240, { k: 0.72, face: -1, h1: [18, -80] });
        oval(196, 262, 128, 27, '#e6dabc'); oval(196, 262, 116, 21, '#4f93a8'); oval(196, 259, 104, 15, '#66aabb');
        g.save(); g.beginPath(); g.rect(-300, -300, 1000, 562); g.clip(); person('corn', x, 292, { face: -1, nod: 0.2 - Math.sin(now * 0.8) * 0.1, h1: [16, -58], h2: [12, -60] }); person('peter', 128, 292, { lean: 0.1, h1: [38, -88 + w * 2], h2: [30, -62], breath: br(now) }); g.restore();
        for (let n = 0; n < 4; n++) { const u = mod(now * 0.3 + n / 4, 1); for (const q of [x, 128]) { g.beginPath(); g.ellipse(q, 263, 14 + u * 34, 3 + u * 8, 0, 0, TAU); g.strokeStyle = `rgba(230,246,248,${0.6 * (1 - u)})`; g.lineWidth = 1.8; g.stroke(); } } for (let n = 0; n < 9; n++) { const u = mod(now * 0.7 + n / 9, 1); oval(x - 8 + (n % 4) * 5, 200 + u * 58, 1.6, 2.6, `rgba(220,242,248,${0.9 * (1 - u)})`); }
      });
    },
    /** 在外族人的桌边吃饭 */
    supper({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 1.3);
      wash(['#ecdcb8', '#dcc8a0']); lens(v, 1, () => { villa(80, 0.4); pillar(20); pillar(388); win(184, 46, 46, 56, '#2a2f5c', '#7a4a44'); glow(200, 160, 200, 0.6);
        P('rwoman', 152, 226, { h1: [20, -58], breath: br(now, 1) }); P('rsold', 204, 226, { face: -1, breath: br(now, 2) }); P('rold', 250, 226, { face: -1, breath: br(now, 5) }); P('bro', 54, 242, { sit: 1, seat: 24, lean: 0.06, h1: [22, -42] }); P('peter', 98, 246, { sit: 1, seat: 24, lean: 0.12, h1: [38, -52 + w * 3], h2: [32, -40], breath: br(now) }); P('corn', 312, 246, { face: -1, sit: 1, seat: 24, lean: 0.16, h1: [40, -48 - w * 2], h2: [34, -42], breath: br(now, 3) }); P('rboy', 352, 248, { k: 0.74, face: -1, sit: 1, seat: 24, h1: [26, -48] });
        box(126, 202, 160, 9, '#8a5a38', 2); box(136, 210, 8, 40, '#6b4228'); box(268, 210, 8, 40, '#6b4228'); oval(140, 190 + w * 3, 6, 4, '#d8a866'); oil(208, 202, 1.2, now); plate(168, 201, 1.1, 3); plate(250, 201, 1.1, 3); jar(228, 203, 0.55, '#a8543a'); });
    },
    /** 消息先往耶路撒冷去了 */
    news({ now, p }) {
      const v = cam(p, now), sc = now * 80;
      sky('dusk', v, now, { sun: [70, 100, 15], hills: ['#7a5f80', '#6a5272'], y: 172 }); lens(v, 0.5, () => { city(300, 180, 0.72, '#c9a48e', '#b08a78', '#ffcf82'); }); lens(v, 0.75, () => { ridge(214, 12, '#8f7466', 0.012, 3); for (let n = 0; n < 7; n++) S.tree(mod(n * 250 - sc * 0.6, 1750) - 700, 216, 0.5, '#6a7a52', '#566646'); });
      lens(v, 1, () => { flat(228, '#b8907a'); for (let n = 0; n < 24; n++) oval(mod(RN[n] * 1600 - sc, 1600) - 600, 238 + RN[n + 30] * 46, 9, 2, 'rgba(80,46,50,.22)'); const x = lerp(120, 200, p.x); donkey(x, 246, 1.15, now * 1.7, { go: 1, load: 1 }); person('man2', x - 4, 216, { k: 0.95, sit: 1, seat: 8, lean: 0.2, h1: [30, -30], h2: [26, -28] }); for (let n = 0; n < 5; n++) oval(x - 44 - n * 26 - mod(sc, 26), 247, 9 + n * 2, 4, `rgba(244,216,190,${0.45 - n * 0.08})`); });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
