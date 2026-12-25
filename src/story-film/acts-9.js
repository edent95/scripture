// 《使徒行传》第 9 章，「讲成故事」的写法：揣着信去抓人的扫罗，敢把门闩抽出来的亚拿尼亚，绳子的另一种用处；后半章是彼得，八年的垫子和多加缝的衣服。
// 人物长相在 bible-stage.js。p 里的 cx、cy、z 是镜头；m 是这个布景里正在演哪一段（直接换，不慢慢变）。耶稣只画成光。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, UPPER, actsStage } from './acts-stage.js';

const START = {
  road: { cx: 200, cy: 150, z: 1, m: 0, near: 0, L: 0, fall: 0 },
  court: { cx: 200, cy: 145, z: 1, m: 0 },
  coats: { cx: 200, cy: 145, z: 1, m: 0 },
  dgate: { cx: 200, cy: 145, z: 0.9, x: 0 },
  dark: { cx: 200, cy: 150, z: 1.05, m: 0, x: 0, hand: 0, L: 0, clear: 1 },
  home: { cx: 200, cy: 145, z: 1, m: 0, x: 0, L: 0, bolt: 0 },
  straight: { cx: 90, cy: 140, z: 1, x: 0 },
  syn: { cx: 200, cy: 145, z: 1, m: 0 },
  wall: { cx: 560, cy: 150, z: 1.05, m: 0, y: 0, x: 0 },
  jeru: { cx: 200, cy: 145, z: 1, m: 0, a: 1, b: 1, x: 0 },
  upper: { cx: 200, cy: 150, z: 1, m: 0 },
  harbor: { cx: 200, cy: 145, z: 1, x: 0 },
  land: { cx: 200, cy: 130, z: 1, lit: 0 },
  lydda: { cx: 200, cy: 150, z: 1.05, m: 0, up: 0 },
  town: { cx: 160, cy: 145, z: 1, x: 0 },
  sew: { cx: 200, cy: 145, z: 1, m: 0, up: 0 },
  coast: { cx: 200, cy: 140, z: 1, m: 0, x: 0 },
  tanner: { cx: 200, cy: 150, z: 1.1, x: 0 },
};
export const BEATS = chain(START, [
  ['扫罗怀里揣着几封信', 'road', 6, { cx: 236, cy: 164, z: 2 }],
  ['信是他自己去要的', 'court', 8, { cx: 206, cy: 152, z: 1.2 }],
  ['不论男女，都可以捆起来带到', 'court', 7, { m: 1, cx: 196, cy: 172, z: 2.3 }],
  ['耶路撒冷的门都敲过了', 'coats', 8, { cx: 190, cy: 152, z: 1.2 }],
  ['行李上挂着一捆绳子', 'road', 7, { m: 1, near: 0.12, cx: 96, cy: 172, z: 1.7 }],
  ['大马士革的城墙看得见了', 'road', 7, { m: 1, near: 0.7, cx: 214, cy: 128, z: 0.95 }],
  ['有光从天上四面照着他', 'road', 5, { m: 2, near: 0.7, L: 1, cx: 220, cy: 140, z: 1.05 }],
  ['扫罗倒在地上，信从怀里掉了出来', 'road', 6, { m: 3, L: 0.9, fall: 1, cx: 250, cy: 186, z: 1.8 }],
  ['有个声音在叫他，叫了两遍', 'road', 8, { m: 3, L: 1, fall: 1, cx: 236, cy: 120, z: 0.85 }],
  ['主啊，你是谁？', 'road', 6, { m: 3, L: 0.9, fall: 0.62, cx: 256, cy: 180, z: 2.1 }],
  ['我是耶稣，就是你迫害的那一位', 'road', 7, { m: 3, L: 1.2, fall: 0.8, cx: 236, cy: 150, z: 1.25 }],
  ['和他同行的人站在那里，说不出话来', 'road', 7, { m: 3, L: 0.7, fall: 0.8, cx: 120, cy: 160, z: 1.5 }],
  ['光没有了。扫罗爬起来', 'road', 7, { m: 4, L: 0, fall: 0, cx: 236, cy: 156, z: 1.8 }],
  ['他们拉着他的手，把他领进了城门', 'dgate', 8, { x: 1, cx: 214, cy: 146, z: 1.1 }],
  ['一连三天，他坐在黑暗里', 'dark', 9, { m: 0, cx: 170, cy: 156, z: 1.35 }],
  ['同一座城里，住着一个叫亚拿尼亚的人', 'home', 7, { m: 0, cx: 180, cy: 156, z: 1.25 }],
  ['这几天，他家的门一直闩着', 'home', 6, { m: 0, cx: 296, cy: 152, z: 1.8 }],
  ['主在异象里叫他', 'home', 7, { m: 1, L: 1, cx: 170, cy: 140, z: 1.1 }],
  ['亚拿尼亚以为自己听错了', 'home', 6, { m: 1, L: 0.9, cx: 156, cy: 156, z: 1.9 }],
  ['要捆绑所有呼求你名的人', 'home', 7, { m: 2, L: 0.8, cx: 196, cy: 152, z: 1.35 }],
  ['因为这个人是我拣选的器皿', 'home', 8, { m: 2, L: 1.3, cx: 176, cy: 126, z: 1 }],
  ['把门闩抽了出来', 'home', 7, { m: 3, L: 0, x: 1, bolt: 1, cx: 288, cy: 158, z: 1.9 }],
  ['直街又直又长', 'straight', 9, { x: 1, cx: 380, cy: 146, z: 1.1 }],
  ['犹大家的屋里很暗', 'dark', 7, { m: 1, x: 0, cx: 220, cy: 150, z: 1.05 }],
  ['他的眼睛睁着，却没有看对地方', 'dark', 6, { m: 1, x: 0.45, cx: 160, cy: 178, z: 2.1 }],
  ['手伸出去，停住了', 'dark', 6, { m: 1, x: 1, hand: 0.55, cx: 186, cy: 160, z: 1.6 }],
  ['然后他把手按在扫罗身上', 'dark', 7, { m: 1, x: 1, hand: 1, L: 0.35, cx: 172, cy: 172, z: 2.2 }],
  ['让你能再看见，并且被圣灵充满', 'dark', 7, { m: 1, x: 1, hand: 1, L: 1, cx: 180, cy: 140, z: 1.15 }],
  ['有像鳞片一样的东西', 'dark', 8, { m: 2, x: 1, L: 0.6, clear: 1, cx: 176, cy: 168, z: 1.9 }],
  ['有人拿来一件干的给他换上', 'dark', 7, { m: 4, x: 1, L: 0.35, cx: 166, cy: 176, z: 1.8 }],
  ['然后有人端来了饭', 'dark', 7, { m: 3, x: 1, L: 0.25, cx: 190, cy: 166, z: 1.45 }],
  ['扫罗走进了会堂', 'syn', 8, { m: 0, cx: 214, cy: 146, z: 1.05 }],
  ['满屋子的人你看我，我看你', 'syn', 7, { m: 1, cx: 110, cy: 160, z: 1.7 }],
  ['日夜守着各个城门', 'wall', 8, { m: 0, cx: 560, cy: 156, z: 1.2 }],
  ['夜里，他的门徒把他带到城墙上', 'wall', 7, { m: 1, cx: 214, cy: 78, z: 1.7 }],
  ['绳子的那一头在这些人手里', 'wall', 9, { m: 2, y: 0.55, cx: 206, cy: 108, z: 1.15 }],
  ['筐子碰到了地', 'wall', 8, { m: 3, y: 1, x: 1, cx: 150, cy: 150, z: 0.9 }],
  ['扫罗去找门徒。大家都怕他', 'jeru', 7, { m: 0, a: 0, cx: 130, cy: 160, z: 1.45 }],
  ['一扇门关上了，又一扇门关上了', 'jeru', 7, { m: 1, a: 0, b: 0, cx: 220, cy: 134, z: 0.9 }],
  ['有一个人没有走开', 'jeru', 7, { m: 2, a: 0, b: 0, x: 1, cx: 216, cy: 164, z: 1.7 }],
  ['巴拿巴替他把事情讲了一遍', 'upper', 8, { m: 0, cx: 196, cy: 156, z: 1.15 }],
  ['他去跟说希腊话的犹太人辩论', 'jeru', 7, { m: 3, a: 0, b: 0, cx: 236, cy: 156, z: 1.25 }],
  ['弟兄们把他送到海边的该撒利亚', 'harbor', 9, { x: 1, cx: 226, cy: 136, z: 0.95 }],
  ['过了一段平安的日子', 'land', 8, { lit: 1, cx: 200, cy: 146, z: 1.12 }],
  ['正一个镇一个镇地走', 'town', 7, { m: 0, cx: 190, cy: 156, z: 1.3 }],
  ['那里有个瘫痪的人，叫以尼雅', 'lydda', 8, { m: 0, cx: 168, cy: 188, z: 1.9 }],
  ['以尼雅，耶稣基督治好你了', 'lydda', 7, { m: 1, cx: 200, cy: 160, z: 1.3 }],
  ['他立刻就起来了', 'lydda', 8, { m: 2, up: 1, cx: 190, cy: 160, z: 1.45 }],
  ['镇上的人看见他在街上走', 'town', 8, { m: 1, x: 1, cx: 214, cy: 150, z: 1.1 }],
  ['她手里总有针线', 'sew', 8, { m: 0, cx: 168, cy: 160, z: 1.5 }],
  ['就在那些日子，她病死了', 'sew', 7, { m: 1, cx: 200, cy: 146, z: 1.1 }],
  ['门徒派了两个人赶去求他', 'coast', 7, { m: 0, x: 1, cx: 250, cy: 150, z: 1.15 }],
  ['屋里全是哭着的寡妇', 'sew', 7, { m: 2, cx: 226, cy: 150, z: 1.1 }],
  ['彼得请大家都出去', 'sew', 7, { m: 3, cx: 214, cy: 168, z: 1.5 }],
  ['然后他转过身，对她说', 'sew', 6, { m: 4, cx: 196, cy: 158, z: 1.35 }],
  ['她睁开眼睛，看见彼得', 'sew', 7, { m: 4, up: 1, cx: 166, cy: 166, z: 1.8 }],
  ['彼得伸手扶她站好，把门打开', 'sew', 8, { m: 5, up: 1, cx: 238, cy: 152, z: 1.25 }],
  ['彼得就在约帕住了下来', 'tanner', 8, { x: 1, cx: 214, cy: 156, z: 1.25 }],
  ['那房子就在海边，有个平平的房顶', 'tanner', 9, { x: 1, cx: 292, cy: 118, z: 1.25 }],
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
  const S = bibleStage(K, { saulp: ACTS_FOLK.saulp, saulbare: { ...ACTS_FOLK.saulp, wrap: undefined, band: undefined },
    ...ACTS_FOLK,
    guard: Q('#94603d', '#1d1518', '#8a7a6a', '#6a5c50', '#5a3f2a', { beard: '#1d1518', gown: 0, turban: '#a8683f' }), guard2: Q('#a26a44', '#2a1c1a', '#6f7f8a', '#55636c', '#c98a4a', { gown: 0, turban: '#d8c79a' }),
    aeneas: Q('#ad7449', '#6a5a4a', '#c9a878', '#a68555', '#6f8a5a', { beard: '#6a5a4a' }),
    dorcas: Q('#ad7449', '#4a3a34', '#7fa3a8', '#5f8287', '#f0d9a0', { wrap: '#e6eef0', band: '#5f8287' }),
    widow2: Q('#a26a44', '#2a1a18', '#7a7088', '#5c546a', '#4a4654', { wrap: '#b8afc4', band: '#5c546a' }), widow3: Q('#a8714a', '#cfc6ba', '#8f8078', '#6e625c', '#4a4654', { wrap: '#d3c8bc', band: '#6e625c' }),
    listener: Q('#a26a44', '#6a5a4a', '#8a9a8f', '#6a7a70', '#c98a4a', { beard: '#6a5a4a', wrap: '#f0e6cf', band: '#4f6f9f' }), listener2: Q('#94603d', '#2a1c1a', '#b98a5a', '#966c42', '#5f7f8f', { beard: '#2a1c1a', wrap: '#f0e6cf', band: '#a8543a' }),
  });
  const { person, poly, limb, box, oval, glow, wash, lens, cam, sky, stars, oil, jar, sea, ship, palm, bush, rock, house, donkey, staff, dust, put, ridge, flat } = S;
  const { P, kneel, bowed, inBed, room, beams, win, door, scroll, coil, bit, CL, city, row, ground, shaft, plate, rack, tannery, grit } = props(K, S), A = actsStage(S, K);
  const br = (now, n = 0) => Math.sin(now * 1.3 + n * 1.7) * 0.6;
  /** 一捧衣服 */
  const garment = (x, y, k, c, d) => put(x, y, k, () => { poly([[-27, -15], [27, -15], [28, 7], [15, 7], [18, 48], [-18, 48], [-15, 7], [-28, 7]], c); for (const u of [-9, 9]) limb([[u, -13], [u * 1.15, 46]], d, 3); limb([[-5, -15], [5, -15]], 'rgba(50,30,30,.5)', 2.4); });
  /** 筐子，里面的人先画 */
  const basket = (x, y) => { poly([[x - 27, y - 34], [x + 27, y - 34], [x + 21, y], [x - 21, y]], '#a87a44'); for (let r = 0; r < 4; r++) for (let n = 0; n < 6; n++) box(x - 23 + n * 8 + (r % 2) * 3, y - 31 + r * 8, 6, 5, (n + r) % 2 ? '#c99a5a' : '#8f6434', 1); limb([[x - 28, y - 34], [x + 28, y - 34]], '#d8ad6c', 5); };

  return {
    /** 去大马士革的路。m 0 近看扫罗、1 走着、2 光来了、3 倒在地上、4 站起来看不见 */
    road({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, L = p.L, go = m < 2, w = Math.sin(now * 1.4), sc = go ? now * 46 : 0;
      sky('day', v, now, { sun: [70, 26, 13], hills: ['#a89ab0', '#9a8a94'], y: 176 });
      lens(v, 0.5, () => { const k = lerp(0.24, 0.72, p.near); city(292, 196, k, '#cfa983', '#b58d6c'); for (let n = 0; n < 12; n++) oval(292 + (n - 6) * 36 * k, 196, 20 * k, 12 * k, n % 2 ? '#6f8f5f' : '#5d7d52'); });
      lens(v, 0.8, () => { poly([[-1500, 200], [1900, 194], [1900, 600], [-1500, 600]], '#c9a47a'); for (let n = 0; n < 12; n++) bush(mod(n * 170 - sc * 0.6, 2040) - 700, 210 + (n % 3) * 4, 0.7, n % 2 ? '#8f9a62' : '#7c8a56'); });
      lens(v, 1, () => {
        flat(222, '#d6b083'); poly([[-1500, 228], [1900, 226], [1900, 262], [-1500, 268]], '#e2c296'); for (let n = 0; n < 26; n++) oval(mod(RN[n] * 1600 - sc, 1600) - 600, 230 + RN[n + 30] * 50, 8, 2, 'rgba(120,80,50,.22)'); for (let n = 0; n < 4; n++) S.rock(mod(n * 430 - sc, 1720) - 700, 288, 0.8, '#b08a68', '#96724f');
        const st = go ? now * 6 : null, far = m >= 2;
        // 牲口和行李，绳子就挂在外面
        donkey(-6, 238, 1.1, now, { load: 1, go: go ? 1 : 0 }); put(-10, 214, 1, () => coil(0, 0, 0.9));
        P('man', 76, 240, { step: st, lean: far && m < 4 ? -0.12 : 0.04, h1: far && m < 4 ? [22, -98 + w] : null, h2: far && m < 4 ? [15, -90] : null, nod: far && m < 4 ? 0.15 : 0 });
        if (m < 4) P('man2', 136, 242, { step: st, lean: far ? -0.16 : 0.04, h1: far ? [16, -84] : null, h2: far ? [28, -72 + w] : null, nod: far ? -0.25 : 0 });
        if (m < 2) { P('saulp', 236, 240, { step: st, lean: 0.08, h1: [15, -62], h2: null }); for (const [a, b, r] of [[8, -66, -0.9], [13, -70, -0.7]]) scroll(236 + a, 240 + b, 0.72, r); limb([[242, 177], [251, 178]], '#a26a44', 7); }
        if (m >= 2) shaft(250, 238, L, now);
        if (m === 2) { P('saulp', 236, 240, { lean: -0.28, nod: -0.2, h1: [22, -100 + w], h2: [16, -92] }); scroll(256, 200, 0.8, 0.6); }
        if (m === 3) { for (const [a, b, r] of [[318, 246, 0.2], [336, 238, -0.5], [212, 252, 0.4]]) scroll(a, b, 0.9, r); bowed('saulp', 236, 242, cl(p.fall), { robe: '#6f3f3f', breath: br(now) * 0.5 }); }
        if (m === 4) { P('man2', 176, 242, { h1: [34, -62], lean: 0.12 }); const u = p.fall; if (u > 0.4) bowed('saulp', 236, 242, u, { robe: '#6f3f3f' }); else P('saulp', 236, 240, { nod: -0.16 + u, lean: 0.04 + u, h1: [36, -66 + w * 3 + u * 30], h2: [30, -78 - w * 3 + u * 30] }); scroll(318, 246, 0.9, 0.2); }
      });
      if (m === 2 || m === 3) { g.fillStyle = `rgba(255,246,220,${0.16 * cl(L)})`; g.fillRect(-900, -900, 2400, 2000); }
      if (m === 4) { g.fillStyle = `rgba(20,14,30,${0.42 * (1 - p.L)})`; g.fillRect(-900, -900, 2400, 2000); }
    },
    /** 大祭司那里。m 0 要信、1 信到了手里 */
    court({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.2);
      wash(['#d9c7a4', '#eadcc0']); lens(v, 1, () => {
        room('#dccaa6', '#b08f6c', { seed: 10 }); for (const x of [-250, -60, 340, 530]) { box(x - 15, -60, 30, 286, '#efe4c8'); box(x - 21, -70, 42, 14, '#d0b888', 2); box(x - 21, 214, 42, 12, '#d0b888', 2); } box(88, 20, 190, 130, '#3f5f9f', 2); for (let n = 0; n < 8; n++) limb([[100 + n * 24, 22], [98 + n * 24, 148]], 'rgba(20,34,80,.28)', 5); limb([[84, 20], [282, 20]], '#f0b451', 5); limb([[88, 148], [278, 148]], '#f0b451', 3);
        box(210, 184, 96, 8, '#7a4a30', 2); box(218, 192, 8, 46, '#5d3823'); box(290, 192, 8, 46, '#5d3823'); box(310, 160, 36, 78, '#8a5a38', 4);
        P('highpriest', 326, 240, { face: -1, sit: 1, seat: 30, lean: 0.12, h1: m ? [44, -62] : [40, -56 + w], h2: [34, -58], breath: br(now) }); oil(296, 184, 0.9, now); jar(224, 184, 0.45, '#4a3a44');
        P('saulp', 176, 240, { lean: m ? 0.16 : 0.08, nod: 0.05, h1: m ? [36, -66] : [30, -74 + w * 2], h2: m ? [30, -62] : null, breath: br(now, 1) }); if (m) { scroll(216, 171, 1, -0.1); scroll(218, 179, 1, 0.12); } else for (const x of [246, 262]) scroll(x, 180, 0.8, 0);
        P('servant', 60, 238, {}); P('elder', 20, 242, { h1: [16, -56] });
      });
    },
    /** 司提反死的那天：地上是石头，别人的外衣堆在扫罗脚边；远处的人背着包袱离开 */
    coats({ now, p }) {
      const v = cam(p, now), sc = now * 9;
      sky('dusk', v, now, { sun: [330, 110, 15], hills: ['#7a5a78', '#694c66'], y: 180 }); lens(v, 0.55, () => { city(80, 206, 0.9, '#8f6a70', '#7a5862', '#f0b06a'); });
      lens(v, 0.8, () => { flat(206, '#a07260'); for (let n = 0; n < 9; n++) { const x = 230 + mod(n * 47 + sc, 420); bit(x, 218 + (n % 3) * 3, 0.95, CL[n % 6]); oval(x - 6, 218 - 24 + (n % 3) * 3, 6, 6, '#c9a878'); } });
      lens(v, 1, () => { ground(224, '#b98a6c'); for (let n = 0; n < 11; n++) S.rock(226 + RN[n + 7] * 150, 240 + RN[n + 19] * 24, 0.24 + RN[n] * 0.2, '#8f7a70', '#74625c');
        P('saulp', 150, 242, { h1: [10, -52], h2: [14, -50], breath: br(now) });
        [['#c9b48a', 0], ['#8a9a8f', -7], ['#a86a7a', -13], ['#d8c9a8', -18]].forEach(([c, y], n) => { g.beginPath(); g.moveTo(172 + n * 3, 250 + y); g.quadraticCurveTo(178, 236 + y, 202, 238 + y); g.quadraticCurveTo(222, 236 + y, 226 - n * 3, 250 + y); g.closePath(); g.fillStyle = c; g.fill(); limb([[186, 243 + y], [210, 246 + y]], 'rgba(60,40,40,.2)', 2); }); });
    },
    /** 大马士革的城门 */
    dgate({ now, p }) {
      const v = cam(p, now), x = lerp(110, 226, p.x), st = p.x < 0.99 ? now * 4.4 : null, w = Math.sin(now * 1.3);
      sky('dusk', v, now, { sun: [40, 116, 15], hills: ['#8a6a86', '#765a74'], y: 186 });
      lens(v, 1, () => {
        box(210, 34, 1700, 200, '#c0906e'); for (let n = 0; n < 30; n++) box(210 + n * 34, 22, 20, 14, '#c0906e'); box(-1600, 90, 1816, 144, '#b48464'); for (let n = -30; n < 6; n++) box(n * 34, 78, 20, 14, '#b48464'); for (const q of [204, 372]) { box(q, -14, 62, 248, '#cc9c78'); for (let n = 0; n < 3; n++) box(q + n * 23, -26, 15, 14, '#cc9c78'); box(q + 26, 30, 9, 24, '#5a3c38', 3); } grit(90, 40, 'rgba(90,50,40,.18)', -600, 1000, 60, 220);
        box(268, 96, 102, 140, '#e9b878'); g.beginPath(); g.arc(319, 98, 51, Math.PI, TAU); g.fillStyle = '#e9b878'; g.fill(); for (let n = 0; n < 3; n++) box(276 + n * 32, 150 - n * 12, 28, 84 + n * 12, ['#a87a5e', '#96694f', '#b0805f'][n]); for (const q of [272, 344]) box(q - 6, 104, 8, 132, '#6b4530');
        ground(234, '#b98a68');
        P('woman2', 344, 240, { face: -1 }); P('child', 364, 242, { k: 0.62, face: -1 });
        P('man2', x + 48, 243, { step: st, face: 1, h2: [-16, -58], h1: null }); P('saulp', x, 243, { step: st, nod: 0.12, lean: 0.06, h1: [33, -58], h2: [22, -66 + w * 3] }); P('man', x - 58, 242, { step: st, h1: [30, -72], h2: null });
        donkey(x - 124, 242, 1, now, { load: 1, go: st ? 1 : 0 }); coil(x - 128, 218, 0.8);
      });
    },
    /** 犹大家的屋子。m 0 三天、1 亚拿尼亚进来、2 看见了、3 吃饭 */
    dark({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, L = cl(p.L), t = m === 0 ? mod(s / 2.9, 1) : 0.42, day = m === 0 ? cl(Math.sin(t * Math.PI) * 1.2) : 0.55, b = m === 3 ? 1 : cl(0.12 + day * 0.16 + L * 0.7), w = Math.sin(now * 1.4);
      wash(['#1c1624', '#2a2030']); lens(v, 1, () => {
        room(mix('#2f2634', '#c09a74', b), mix('#241c28', '#8f684c', b), { seed: 60 }); beams(26, mix('#1a141e', '#6b4530', b), mix('#221a26', '#9a7352', b));
        win(66, 62, 34, 40, mix('#141a3a', '#f0cf94', day), mix('#1c151f', '#6b4530', b)); poly([[68, 102], [98, 102], [210, 262], [120, 262]], `rgba(255,220,160,${0.2 * day})`);
        door(300, 226, 58, 104, m ? 1 : 0, m ? '#f0c98a' : '#1a1420', mix('#2a1f28', '#8a5a38', b), mix('#1c151f', '#6b4530', b)); if (m) poly([[302, 226], [356, 226], [330, 290], [230, 290]], 'rgba(255,214,150,.2)');
        shaft(150, 236, L, now); box(98, 236, 110, 12, mix('#3a2c3c', '#8c4f3f', b), 3);
        
        const seen = m >= 2, sx = 148;
        if (m === 4) { // 受洗之后换衣服：一块干布举起来挡着，放下时衣服换了，人还是那个人
          const up = ramp(s, 1.6, 2.6) * (1 - ramp(s, 3.8, 4.9)), dry = s > 3.2; P(dry ? 'paul' : 'saulbare', sx, 240, { nod: 0.04, h1: dry ? [14, -56] : [10, -48], h2: [12, -50], breath: br(now) });
          if (!dry) for (let n = 0; n < 6; n++) { const q = (now * 0.7 + n * 0.17) % 1; oval(sx - 14 + n * 6, lerp(196, 240, q * q), 1.3, 2.4, `rgba(190,220,232,${0.8 * (1 - q)})`); }
          jar(sx - 50, 244, 1); P('ananiasd', 214, 243, { face: -1, h1: [lerp(16, 40, up), lerp(-50, -70, up)], h2: [lerp(12, 34, up), lerp(-48, -66, up)], breath: br(now, 2) });
          const t = lerp(214, 178, up), h = lerp(20, 62, up), l = lerp(196, 118, up); poly([[l, t], [lerp(204, 180, up), t], [lerp(206, 182, up), t + h], [l - 2, t + h + 2]], dry ? '#e2d3b0' : '#8f6a3f'); limb([[l, t], [lerp(204, 180, up), t]], '#f0e4c6', 2);
        } else if (m === 3) { P('paul', sx, 240, { sit: 1, legs: 'cross', seat: 12, lean: 0.14, h1: [24, -46 + w * 3], h2: [22, -20], breath: br(now) }); oval(sx + 27, 196 + w * 3, 6, 4, '#d8a866'); plate(sx + 44, 246, 1.1, 2); P('woman', 306, 240, { face: -1, h1: [26, -58], h2: [22, -54] }); jar(278, 192, 0.6); P('ananiasd', 236, 240, { face: -1, sit: 1, legs: 'cross', seat: 12, h1: [20, -22], breath: br(now, 2) }); }
        else {
          poly([[100, 240], [104, 233], [126, 231], [138, 236], [140, 241]], '#e9e2d0'); person('saulbare', sx, 240, { sit: 1, legs: 'cross', seat: 12, lean: m === 0 ? 0.24 : -0.02, nod: m === 0 ? 0.42 : seen ? -0.34 : p.hand > 0.8 ? -0.05 : -0.18, face: m === 1 && p.hand < 0.7 ? -1 : 1, h1: [18, -20], h2: [12, -18], breath: br(now) });
          if (m) { const ax = lerp(324, 187, p.x), h = p.hand, st = p.x > 0.02 && p.x < 0.98 && Math.abs(p.x - 0.45) > 0.01 ? now * 4.6 : null, on = seen ? 1 : h; P('ananiasd', ax, 241, { face: -1, step: st, lean: 0.06 + 0.14 * on, nod: 0.1 * on, h1: on > 0.03 ? [lerp(12, 35, on), lerp(-44, seen ? -56 : -62, on) + (h > 0.3 && h < 0.8 ? w * 1.4 : 0)] : null, h2: on > 0.7 ? [30, -60] : null, breath: br(now, 2) }); }
          if (seen) for (let n = 0; n < 7; n++) { const q = cl((s - 0.5 - n * 0.18) / 1.3), y = lerp(180, 238, q * q); oval(sx + 9 + (n % 4) * 3 + q * (n - 3) * 5, y, 2.8, 1.7, `rgba(236,240,232,${s > 0.5 + n * 0.18 ? 0.95 : 0})`, n + q * 4); }
        }
      });
    },
    /** 亚拿尼亚的家：一扇闩着的门 */
    home({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, L = p.L, w = Math.sin(now * 1.3);
      wash(['#4a3844', '#6a4c48']); lens(v, 1, () => {
        room('#8a6656', '#5f4438', { seed: 100 }); beams(22, '#4a3230', '#6d4f46'); glow(70, 150, 150, 0.5);
        const o = ramp(p.bolt, 0.72, 1) * 0.55; door(288, 226, 66, 126, o, '#8fb0c4', '#9a6840', '#54382c');
        // 门闩
        const bx = lerp(0, 58, ramp(p.bolt, 0.1, 0.7)); if (o < 0.02) for (const x of [296, 338]) box(x, 144, 9, 24, '#4a322a', 2); box(284 + bx, 150, 74, 11, '#d0a060', 3); limb([[288 + bx, 153], [354 + bx, 153]], '#ecc588', 2); box(374, 138, 12, 34, '#4a322a', 2);
        box(38, 184, 78, 8, '#54382c', 2); box(46, 192, 7, 46, '#46302a'); box(102, 192, 7, 46, '#46302a'); oil(76, 184, 1.1, now); plate(98, 182, 0.7, 2);
        shaft(170, 240, L, now);
        const x = lerp(152, 258, p.x);
        if (m === 0) { P('ananiasd', 256, 241, { nod: 0.1, lean: 0.12, h1: [36, -84], h2: [32, -74], breath: br(now) }); }
        if (m === 1) P('ananiasd', x, 241, { nod: -0.3, lean: -0.06, h1: [24, -66 + w], h2: [14, -58], breath: br(now) });
        if (m === 2) P('ananiasd', x, 241, { nod: -0.22, lean: 0.05, h1: [33, -76 + w * 2], h2: [28, -58 - w * 2], breath: br(now) });
        if (m === 3) P('ananiasd', x, 241, { step: p.x < 0.98 ? now * 5 : null, lean: 0.1, h1: p.x > 0.4 ? [lerp(34, 40, p.bolt), -84] : null, h2: p.x > 0.4 ? [33, -76] : null });
      });
    },
    /** 直街：一长排柱子和门 */
    straight({ now, p }) {
      const v = cam(p, now), x = lerp(40, 384, p.x);
      sky('day', v, now, { hills: null }); lens(v, 0.8, () => { for (let n = -6; n < 14; n++) box(n * 90, 34 - RN[n + 12] * 50, 90, 230, n % 2 ? '#caa684' : '#bd9674'); });
      lens(v, 1, () => {
        box(-1500, 62, 3400, 170, '#dcbc94'); grit(90, 12, 'rgba(110,74,46,.16)', -600, 1300, 76, 210); for (let n = -10; n < 16; n++) { const c = ['#8a5a38', '#5f7f8a', '#a8543a', '#6f7f4a', '#7a5a80'][mod(n, 5)]; door(n * 118 + 6, 230, 46, 92, n === 4 ? 0.7 : 0, '#3a2822', c, '#7d5a40'); box(n * 118 + 70, 116, 18, 22, '#5a4038', 2); }
        box(-1500, 44, 3400, 20, '#efe0c0'); box(-1500, 60, 3400, 5, '#b99870'); ground(230, '#cfae88'); for (let n = -20; n < 30; n++) limb([[n * 60, 232], [(n * 60 - 200) * 1.3 + 200, 330]], 'rgba(120,84,56,.22)', 2);
        P('woman', 250, 236, { face: -1, step: now * 3.6 }); P('listener2', 330, 235, { h1: [18, -56] }); P('man', 356, 235, { face: -1 });
        P('ananiasd', x, 246, { step: p.x < 0.99 ? now * lerp(5.4, 3, p.x) : null, nod: 0.06, h1: [14, -58], h2: [10, -54] });
        for (let n = -8; n < 12; n++) { const q = n * 118 - 34; if (Math.abs(q - 320) > 9999) continue; box(q - 9, 62, 18, 200, '#f3e6c8'); box(q + 3, 62, 6, 200, '#d8c49c'); box(q - 14, 56, 28, 10, '#e2d0a8', 2); box(q - 14, 256, 28, 12, '#e2d0a8', 2); }
      });
    },
    /** 会堂。m 0 他站着讲、1 听的人交头接耳 */
    syn({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.5);
      wash(['#cdb48c', '#e0cba6']); lens(v, 1, () => {
        room('#d6bd96', '#a88460', { seed: 200 }); for (const x of [-200, -20, 160, 400, 580]) { box(x - 12, -40, 24, 266, '#eadbb8'); box(x - 17, -10, 34, 10, '#c9ae80', 2); } for (const x of [54, 236, 460]) win(x, 40, 44, 54, '#a9d3dc', '#a8845a'); box(276, 212, 210, 22, '#b9986c', 2); box(290, 200, 180, 14, '#c9a97d', 2); box(384, 96, 60, 104, '#7a4a30', 3); box(390, 102, 48, 92, '#5f8f9f', 2); limb([[414, 102], [414, 194]], '#e8cf9a', 3);
        P('paul', 316, 202, { face: -1, lean: 0.06, h1: m ? [28, -66 + w * 2] : [32, -82 + w * 3], h2: m ? null : [26, -62 - w * 2], breath: br(now) });
        const F = m ? [1, -1, 1, -1] : [1, 1, 1, 1]; box(-60, 222, 300, 10, '#8a6444', 2);
        ['man2', 'listener', 'man', 'listener2'].forEach((q, n) => P(q, 14 + n * 58 + (m && n % 2 ? -8 : 0), 236, { sit: 1, seat: 22, face: F[n], lean: m ? 0.16 : 0.02 + n * 0.02, nod: m ? 0.02 : -0.06, h1: m && n % 2 === 0 ? [27, -50 + w * 2] : null, breath: br(now, n) }));
        ['elder', 'listener', 'servant'].forEach((q, n) => P(q, -28 + n * 74, 262, { k: 1.06, sit: 1, seat: 18, face: m && n === 1 ? -1 : 1, nod: -0.04, breath: br(now, n + 4) }));
      });
    },
    /** 夜里的城墙。m 0 守城门的人、1 墙头、2 往下放、3 到地上了 */
    wall({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, y = lerp(66, 240, p.y) + (p.y > 0.02 && p.y < 0.97 ? Math.sin(now * 2) * 1.2 : 0), X = 200;
      sky('night', v, now, { sun: [96, -8, 11], hills: null });
      lens(v, 1, () => {
        // 墙头上的人
        const up = (who, x, o) => { g.save(); g.beginPath(); g.rect(-900, -400, 2400, 462); g.clip(); person(who, x, 112, o); g.restore(); };
        const pull = Math.sin(now * 1.8) * 3; up('man2', 156, { h1: [36, -50 + pull], h2: [30, -56 - pull], lean: 0.3 }); up('ananiasd', 250, { face: -1, h1: [40, -50 - pull], h2: [32, -56 + pull], lean: 0.3 }); up('man', 288, { face: -1, h1: m === 3 ? [18, -104 + pull] : [30, -58] });
        if (m === 1) { limb([[186, 62], [180, 30]], '#c9a46a', 2.4); limb([[214, 62], [216, 30]], '#c9a46a', 2.4); g.save(); g.beginPath(); g.rect(-900, -400, 2400, 462); g.clip(); person('paul', X, 96, { sit: 1, seat: 24, h1: [18, -44], h2: [-14, -46] }); g.restore(); }
        box(-1600, 60, 3600, 182, '#3f3a58'); for (let r = 0; r < 7; r++) for (let n = -20; n < 36; n++) if (RN[(r * 37 + n + 60) % 600] > 0.55) box(n * 40 + (r % 2) * 20, 70 + r * 24, 34, 18, r % 2 ? '#48426424' : '#37324f', 2);
        box(-1600, 56, 3600, 8, '#565072'); for (let n = -28; n < 36; n++) { const x = n * 46; if (x > 110 && x < 280) continue; box(x, 40, 26, 20, '#4a4566'); }
        // 城门和守着的人
        for (const x of [476, 632]) box(x, 18, 44, 224, '#4a4566'); for (const x of [476, 632]) for (let n = 0; n < 2; n++) box(x + n * 27, 6, 17, 13, '#4a4566'); box(520, 100, 112, 142, '#241f38'); for (let n = 0; n < 5; n++) box(523 + n * 22, 104, 19, 138, '#5d4238', 1); for (const q of [136, 196]) box(520, q, 112, 6, '#3f2c2c');
        flat(240, '#2c2a48'); for (let n = 0; n < 40; n++) oval(-600 + RN[n] * 1500, 250 + RN[n + 40] * 50, 9, 2, 'rgba(10,10,30,.25)'); for (let n = 0; n < 7; n++) bush(-140 + n * 44 - (n % 2) * 12, 250 + (n % 3) * 8, 0.7, '#2f3f4a');
        if (p.cx > 330) { P('guard', 496, 246, { h1: [18, -58] }); limb([[514, 250], [514, 128]], '#8a6a4a', 3); P('guard2', 566, 250, { face: -1, h1: [22, -70] }); S.blaze(544, 174, 12, 22, now); limb([[544, 188], [544, 174]], '#6b4530', 5); P('guard', 640, 248, { face: -1, h1: [16, -58] }); limb([[624, 252], [624, 130]], '#8a6a4a', 3); }
        if (m >= 2) { const by = m === 3 ? y : y; limb([[190, 60], [X - 24, by - 32]], '#d8b87c', 2.2); limb([[212, 60], [X + 24, by - 32]], '#d8b87c', 2.2); const out = m === 3 ? cl((p.x - 0.45) / 0.55) : 0; if (out <= 0) { g.save(); g.beginPath(); g.rect(X - 100, by - 300, 200, 272); g.clip(); person('paul', X, by - 3, { sit: 1, seat: 22, h1: [20, -46], h2: [-18, -46], nod: -0.12, breath: 0 }); g.restore(); } basket(X, by); if (out > 0) P('paul', X - 34 - out * 40, 252, { face: out > 0.97 ? 1 : -1, step: out < 0.97 ? now * 4 : null, nod: out > 0.97 ? -0.42 : 0, lean: out > 0.97 ? -0.05 : 0.06 }); }
      });
    },
    /** 耶路撒冷的街：门一扇一扇关上。a、b 两扇门开多少 */
    jeru({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.5);
      sky('noon', v, now, { hills: null }); lens(v, 1, () => {
        row('#e2d2ae', '#d6c39a', [[130, p.a, '#5a4034'], [296, p.b, '#5a4034'], [-130, 0], [470, 0]], { h: 196 }); ground(230, '#cdb590');
        const peek = (x, o, who) => { if (o < 0.12) return; g.save(); g.beginPath(); g.rect(x + 50 * (1 - 0.82 * o), 134, 50 * 0.82 * o, 96); g.clip(); person(who, x + 38, 234, { face: -1, h1: [26, -62] }); g.restore(); }; if (m < 2) { peek(130, p.a, 'elder'); peek(296, p.b, 'woman2'); }
        if (m === 0) { P('paul', 106, 244, { h1: [30, -76 + w], breath: br(now) }); P('woman', 20, 240, { face: -1, step: now * 5 }); P('child', -4, 242, { k: 0.62, face: -1, step: now * 6 }); }
        if (m === 1) P('paul', 244, 246, { nod: 0.24, lean: 0.05, breath: br(now) });
        if (m === 2) { const x = lerp(96, 200, p.x); P('paul', 244, 246, { face: -1, nod: 0.08, h1: p.x > 0.9 ? [22, -60] : null, breath: br(now) }); P('barnabas', x, 245, { step: p.x < 0.98 ? now * 5 : null, lean: 0.06, h1: p.x > 0.6 ? [34, -82] : null, h2: p.x > 0.8 ? [24, -58] : null }); }
        if (m === 3) { P('paul', 196, 246, { h1: [30, -74 + w * 2], h2: [24, -60 - w * 2], breath: br(now) }); P('barnabas', 146, 244, {}); [['man2', 262, 1], ['listener2', 302, 0], ['man', 344, 1], ['servant', 384, 0]].forEach(([q, x, h], n) => P(q, x, 246 - (n % 2) * 6, { face: -1, lean: 0.14, h1: h ? [32, -86 + w * 4] : [16, -58], breath: br(now, n) })); }
      });
    },
    /** 使徒的屋子 */
    upper({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 1.4);
      A.upper(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => { const Y = UPPER.floor;
        P('paul', 92, Y + 2, { nod: 0.16, breath: br(now) }); P('barnabas', 146, Y + 2, { h1: [34, -76 + w * 3], h2: [-26, -76], breath: br(now, 1) });
        P('john', 246, Y - 8, { face: -1, nod: 0.02, h1: [16, -58] }); P('andrew', 296, Y - 8, { face: -1, breath: br(now, 3) }); A.table(262, Y + 4, 88, 'dusk'); oil(262, Y - 19, 1.1, now); P('peter', 340, Y + 4, { face: -1, sit: 1, seat: 24, lean: 0.2, h1: [38, -42], h2: [34, -40], breath: br(now, 2) }); P('matthew', 384, Y, { face: -1 }); P('thomas', 420, Y + 4, { face: -1, h1: [16, -56] });
      });
    },
    /** 该撒利亚的码头，船开出去 */
    harbor({ now, p }) {
      const v = cam(p, now), x = lerp(214, 292, p.x), w = Math.sin(now * 3);
      sky('dawn', v, now, { sun: [300, 118, 15], hills: null }); lens(v, 0.6, () => sea(0, now, { base: 176 })); lens(v, 0.8, () => sea(1, now, { base: 184 }));
      lens(v, 1, () => { ship(x, 226 + Math.sin(now * 0.9) * 2, 0.92, { sail: 0.4 + p.x * 0.6, now, deck: () => { person('sailor', 44, 0, { k: 0.8, h1: [16, -84] }); person('paul', -40, 0, { k: 0.8, face: -1, h1: [20, -88 + w * 2] }); } }); sea(2.4, now, { base: 212 });
        poly([[-1500, 226], [112, 226], [126, 238], [112, 340], [-1500, 340]], '#c9ad84'); poly([[-1500, 226], [112, 226], [122, 234], [-1500, 234]], '#e2cba0'); for (let n = 0; n < 9; n++) limb([[96 - n * 46, 236], [92 - n * 46, 330]], 'rgba(90,60,40,.25)', 2); box(98, 206, 12, 24, '#6b4530', 3); coil(40, 236, 1);
        P('barnabas', 76, 236, { h1: [22, -100 + w * 4], breath: br(now) }); P('john', 24, 235, { h1: [20, -98 - w * 4] }); P('man', -22, 236, {}); });
    },
    /** 各处的村子，一盏一盏亮起来 */
    land({ now, p }) {
      const v = cam(p, now);
      sky('dusk', v, now, { sun: [310, 92, 15], hills: ['#7f5f7f', '#6d5272'], y: 160 });
      const lit = (n) => cl(p.lit * 3 - RN[n + 70] * 2); lens(v, 0.6, () => { ridge(178, 16, '#7a6468', 0.015, 2); for (let n = 0; n < 9; n++) house(-120 + n * 74 + RN[n] * 20, 178 - Math.sin(n * 1.3) * 6, 0.42, lit(n), '#a88a86', '#8c7074'); });
      lens(v, 0.8, () => { ridge(212, 14, '#6f6a56', 0.012, 5); for (let n = 0; n < 7; n++) { house(-90 + n * 96 + RN[n + 9] * 26, 212 - Math.sin(n * 2.1) * 5, 0.7, lit(n + 10), '#b99a86', '#9a7c70'); S.tree(-40 + n * 96, 216, 0.42, '#5f7a52', '#4e6846'); } });
      lens(v, 1, () => { ridge(246, 10, '#5d6248', 0.01, 1); poly([[150, 238], [180, 236], [260, 330], [90, 330]], '#a08860'); house(70, 246, 1.25, lit(20), '#cfae88', '#b08e6c'); house(330, 248, 1.35, lit(21), '#c9a683', '#a98867'); for (let n = 0; n < 6; n++) bit(152 + n * 18 + Math.sin(now * 0.8 + n) * 2, 256 + (n % 2) * 10, 1.15, CL[n]); oil(206, 262, 0.9, now); });
    },
    /** 吕大：躺了八年的人。m 0 看着屋顶、1 彼得来了、2 起来了 */
    lydda({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, u = p.up, w = Math.sin(now * 1.4), x = 138;
      wash(['#b08a66', '#caa57c']); lens(v, 1, () => {
        room('#cba67c', '#9a7452', { seed: 160 }); beams(30, '#7a5238', '#b08a62'); win(120, 66, 38, 42, '#cfe2da', '#8a6444'); poly([[122, 108], [156, 108], [250, 270], [160, 270]], 'rgba(255,240,200,.16)'); door(318, 226, 58, 108, 1, '#e9d7a8', '#8a5a38', '#7a5238');
        jar(44, 236, 0.9); plate(82, 244, 0.9, 1);
        const st = u > 0.45; if (st) { const k = ramp(u, 0.45, 1); put(150, 250, 1, () => { box(-52 + 78 * k, -7, 104 - 78 * k, 7, '#b8654a', 3); oval(-52 + 78 * k, -9, 4 + 7 * k, 4 + 7 * k, '#a04f3a'); oval(-52 + 78 * k, -9, 2 + 3 * k, 2 + 3 * k, '#d98f6c'); }); P('aeneas', lerp(120, 128, k), 246, { lean: lerp(0.7, 0.62, k), nod: 0.1, h1: [lerp(24, 46, k), lerp(-24, -18, k)], h2: [lerp(18, 42, k), lerp(-22, -18, k)] }); } else { box(76, 242, 134, 9, '#b8654a', 3); limb([[84, 247], [204, 247]], '#e0b060', 2); inBed('aeneas', x, 243, ramp(u, 0, 0.42), '#d8c9a8', '#b5a582', now, { h1: m === 1 ? [22, -24] : undefined }); }
        if (m) P('peter', m === 2 ? 252 : 238, 243, { face: -1, lean: st ? 0 : 0.14, h1: st ? [16, -56] : [36, -64 + w], breath: br(now) }); if (m) { P('woman', 306, 240, { face: -1, h1: [14, -76], h2: [10, -72] }); }
      });
    },
    /** 吕大的街。m 0 彼得走来、1 以尼雅自己走 */
    town({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, sc = now * 30;
      if (m === 0) { sky('day', v, now, { hills: ['#a3a9a0', '#8f9a80'], y: 176 }); lens(v, 0.55, () => { for (let n = 0; n < 5; n++) house(150 + n * 46, 196, 0.6 + RN[n] * 0.2, 0); }); lens(v, 0.8, () => { flat(200, '#b9b07c'); for (let n = 0; n < 10; n++) S.tree(mod(n * 190 - sc * 0.6, 1900) - 700, 214, 0.55, '#7f9a5f', '#6a8650'); }); lens(v, 1, () => { flat(224, '#d3b689'); for (let n = 0; n < 26; n++) oval(mod(RN[n] * 1600 - sc, 1600) - 600, 234 + RN[n + 30] * 46, 8, 2, 'rgba(120,80,50,.22)'); P('peter', 200, 242, { step: now * 5.4, h1: [20, -62] }); staff(220, 244, 112); P('man2', 130, 240, { step: now * 5.4 + 1 }); }); return; }
      sky('day', v, now, { hills: null }); lens(v, 1, () => { row('#dcc299', '#cfb288', [[60, 0.7], [330, 0.8], [-150, 0]], { h: 178 }); ground(230, '#d0b083'); const x = lerp(96, 214, p.x);
        P('woman2', 78, 236, { h1: [24, -84] }); P('listener2', 330, 236, { face: -1, h1: [26, -80] }); P('child', 296, 238, { k: 0.62, face: -1, h1: [22, -96] }); P('elder', 376, 238, { face: -1, h1: [14, -74], h2: [10, -70] });
        P('aeneas', x, 247, { step: p.x < 0.99 ? now * 5 : null, nod: -0.06, h1: [14, -70], h2: null }); put(x + 6, 181, 1, () => { box(-24, -8, 48, 15, '#b8654a', 7); limb([[-12, -8], [-12, 7]], '#e0b060', 2); limb([[12, -8], [12, 7]], '#e0b060', 2); }, -0.5); P('peter', 24, 244, {}); });
    },
    /** 多加的楼上。m 0 她在缝、1 停在床上、2 寡妇们、3 彼得一个人、4 叫她、5 站起来了 */
    sew({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 2), sad = m > 0 && m < 4;
      wash(['#b8a088', '#d3bb9a']); lens(v, 1, () => {
        const day = m === 1 ? 0.35 : 1; room(mix('#7f6d70', '#d6bb98', sad ? 0.55 : day), mix('#5c4a48', '#a37c5c', sad ? 0.55 : day), { seed: 240 }); beams(24, '#7a5a44', '#b39674');
        win(140, 50, 62, 56, '#bfe0e2', '#8a6444'); box(140, 84, 62, 22, '#5a9ab0'); for (let n = 0; n < 4; n++) limb([[146 + n * 15, 90 + (n % 2) * 6], [153 + n * 15, 90 + (n % 2) * 6]], '#d9eef0', 1.4); poly([[144, 106], [200, 106], [300, 280], [190, 280]], 'rgba(255,244,214,.13)');
        door(334, 226, 56, 110, m === 0 || m === 2 || m === 5 ? 1 : m === 3 ? 0 : 0.1, '#e6cf9c', '#8a5a38', '#7a5a44');
        // 墙上挂着缝好的衣服
        limb([[220, 74], [318, 74]], '#7a5a44', 3); garment(244, 92, 0.72, '#c9704a', '#f0c46a'); garment(292, 92, 0.72, '#5f8fae', '#e9dcc0');
        if (m === 0) {
          box(104, 214, 34, 26, '#7a5236', 3); P('dorcas', 122, 242, { sit: 1, seat: 26, lean: 0.2, nod: 0.24, h1: [34 + w * 4, -56 - w * 7], h2: [30, -36], breath: 0 }); poly([[134, 200], [168, 204], [178, 238], [138, 238], [128, 214]], '#d9a24a'); limb([[172, 226], [140, 230]], '#8f3f3a', 2.6); limb([[156 + w * 4, 186 - w * 7], [150, 206]], '#fbf5e6', 1); limb([[154 + w * 4, 184 - w * 7], [161 + w * 4, 180 - w * 7]], '#eef2f4', 1.8);
          box(186, 222, 40, 20, '#a87a44', 3); for (const [q, c] of [[194, '#c9566a'], [206, '#5f8fae'], [218, '#e0b060']]) oval(q, 221, 7, 6, c); P('woman', 292, 240, { face: -1, h1: [24, -60], h2: [20, -56] }); P('child', 258, 242, { k: 0.64, face: -1, h1: [24, -70] });
        } else {
          box(62, 216, 160, 10, '#8a5a38', 3); for (const x of [70, 208]) box(x, 224, 8, 22, '#6b4530'); box(66, 208, 152, 10, '#e9dfc8', 4); const st = m === 5; if (!st) inBed('dorcas', 130, 212, m === 4 ? p.up : 0, '#f3ecda', '#d3c8b0', now, { still: m < 4 }); oval(88, 206, 15, 6, '#fbf5e6');
          if (m === 1) { oil(40, 214, 1, now); box(28, 214, 26, 30, '#7a5236', 2); P('widow', 262, 242, { face: -1, nod: 0.4, lean: 0.12, h1: [15, -80], h2: [12, -76], breath: br(now) }); P('widow3', 300, 240, { face: -1, nod: 0.35, h1: [14, -56] }); }
          if (m === 2) { P('peter', 212, 244, { nod: 0.12, h1: [22, -60], breath: br(now) }); P('widow', 268, 244, { face: -1, nod: 0.15, h1: [30, -72 + w], h2: [24, -72 + w] }); garment(236, 178 + w, 0.86, '#c9704a', '#f0c46a'); P('widow2', 326, 246, { face: -1, nod: 0.2, h1: [28, -66 - w], h2: [22, -66 - w] }); garment(298, 186 - w, 0.86, '#6f9f7a', '#f0e0b8'); P('widow3', 372, 244, { face: -1, nod: 0.3, h1: [15, -80], h2: [12, -78] }); P('widow', 40, 242, { nod: 0.4, h1: [15, -80], h2: [12, -76] }); }
          if (m === 3) kneel('peter', 266, 246, { nod: 0.3, lean: 0.1, h1: [20, -54], h2: [17, -52], breath: br(now), shin: '#3a617d' });
          if (m === 4) P('peter', 250, 245, { face: -1, lean: 0.12, h1: [36, -66], h2: p.up > 0.5 ? [30, -60] : null, breath: br(now) });
          if (st) { P('dorcas', 206, 246, { h1: [30, -66], breath: br(now) }); P('peter', 262, 246, { face: -1, h1: [28, -66], h2: [-22, -76] }); P('widow2', 330, 246, { face: -1, h1: [24, -62], h2: [18, -60] }); garment(312, 188, 0.7, '#6f9f7a', '#f0e0b8'); P('widow', 372, 242, { face: -1, h1: [26, -96 + w], h2: [18, -94] }); P('widow3', 408, 246, { face: -1, h1: [18, -62] }); }
        }
      });
    },
    /** 海边的路，两个人跑去报信 */
    coast({ now, p }) {
      const v = cam(p, now), x = lerp(150, 262, p.x), sc = now * 90;
      sky('day', v, now, { sun: [330, 30, 13], hills: null }); lens(v, 0.4, () => sea(0, now, { base: 158 })); lens(v, 0.55, () => sea(1, now, { base: 164 }));
      lens(v, 0.8, () => { poly([[-1500, 208], [-300, 198], [200, 206], [900, 196], [1900, 206], [1900, 600], [-1500, 600]], '#e6cf9f'); for (let n = 0; n < 7; n++) palm(mod(n * 260 - sc * 0.7, 1820) - 700, 218, 0.9 + RN[n] * 0.3, now); });
      lens(v, 1, () => { flat(226, '#d8ba88'); for (let n = 0; n < 26; n++) oval(mod(RN[n] * 1600 - sc, 1600) - 600, 236 + RN[n + 30] * 46, 9, 2, 'rgba(120,80,50,.22)'); P('man2', x, 246, { step: now * 9.4, lean: 0.3, h1: [24 + Math.sin(now * 9.4) * 9, -62], h2: [-14 - Math.sin(now * 9.4) * 9, -58] }); P('servant', x - 74, 243, { step: now * 9.4 + 1.4, lean: 0.28, h1: [22 + Math.sin(now * 9.4 + 1.4) * 9, -62], h2: [-14, -58] }); for (let n = 0; n < 5; n++) oval(x - 30 - n * 26 - mod(sc, 26), 245, 9 + n * 2, 4, `rgba(244,226,186,${0.5 - n * 0.09})`); });
    },
    /** 硝皮匠西门的家，在海边 */
    tanner({ now, p }) {
      const v = cam(p, now), x = lerp(60, 172, p.x), w = Math.sin(now * 1.4);
      sky('dusk', v, now, { sun: [120, 118, 17], hills: null }); lens(v, 0.5, () => sea(0, now, { base: 164, c: '#8a5f80' })); lens(v, 0.65, () => sea(1, now, { base: 174, c: '#744f76' })); lens(v, 0.85, () => sea(2, now, { base: 180, c: '#60436a' }));
      lens(v, 1, () => { poly([[-1500, 226], [-200, 222], [200, 224], [1900, 218], [1900, 600], [-1500, 600]], '#b98f76'); for (let n = 0; n < 30; n++) oval(-500 + RN[n] * 1300, 238 + RN[n + 44] * 50, 9, 1.8, 'rgba(80,46,50,.2)'); tannery(212, 232, now, 1, '#c9a288', '#a9826e'); rack(30, 238, 100, now); box(140, 214, 26, 24, '#7a5236', 4); oval(153, 214, 13, 4, '#5a3440');
        P('servant', 254, 243, { face: -1, h1: [30, -72 + w], h2: null }); P('peter', x, 246, { step: p.x < 0.99 ? now * 5 : null, nod: p.x > 0.99 ? -0.14 : 0, h1: [18, -56] }); });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
