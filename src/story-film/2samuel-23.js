// 《撒母耳记下》第 23 章，「讲成故事」的写法：老大卫弹最后一首歌，听书记官念勇士的名册；念到三个人，他想起自己随口说想喝家乡井里的水，他们就冲过敌营去打，他却把水倒在地上；名册的最后一个名字是乌利亚。
// 布景：王的卧房、城门、王宫门口用 david-stage，山坡用 kings-stage；山洞、敌营、雪地的坑是这一章自己画的。演员表的写法见 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK } from './david-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';

const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const MORE = {
  ...DAVID_FOLK, ...KINGS_FOLK,
  scribe: C(FOLK.elder, '#7f8a94', '#606a73', { hair: '#8a8078', beard: '#8a8078', sash: '#c9a26a', wrap: '#e0dccb', band: '#606a73' }),
  hero1: C(FOLK.joab, '#8a4f3a', '#6a3b2b', { armour: 0, sash: '#e0b060', hair: '#2a1c1a', beard: '#2a1c1a' }), hero2: C(FOLK.joab, '#4f7a63', '#3a5c4a', { armour: 0, sash: '#d9c49a', hair: '#5a3a26', beard: '#5a3a26', skin: '#a26a44' }), hero3: C(FOLK.joab, '#a8893f', '#80682d', { armour: 0, sash: '#7a3a34', hair: '#17131a', beard: '#17131a', skin: '#9a623f' }),
  eleazar: C(FOLK.joab, '#a5583c', '#80422c', { hair: '#3a2a22', beard: '#3a2a22' }), shammah: C(FOLK.joab, '#5f7f9a', '#486279', { armour: 0, hair: '#4a3024', beard: '#4a3024', sash: '#d9b060' }),
  benyoung: { ...KINGS_FOLK.benaiah, armour: 0, turban: undefined }, egyptian: { ...FOLK.potiphar, beard: undefined, top: '#d9cfb8' },
};
const BASE = { room: { time: 1 }, dawnhill: { grow: 0 }, thorn: { fire: 0 }, clash: { late: 0, foe: 1, back: 0 }, lentil: { foe: 1 }, cave: { t: 0 }, camp: {}, well: { rope: 0, up: 0 }, slope: { wet: 0 }, bowl: { tilt: 0 }, pit: { down: 0 }, duel: {}, door: {} };
const DAV = { w: 'davidold', x: 262, y: 238, f: -1, sit: 1, seat: 34, lean: 0.12, nod: 0.2 }, PLAY = { ...DAV, h1: [30, -62], h2: [16, -50], hold: 'harp' }, READ = { w: 'scribe', x: 132, y: 243, f: 1, sit: 1, seat: 22, h1: [28, -46], h2: [16, -44], hold: 'list', nod: 0.24 };
const BED = { w: 'davidold', x: 262, y: 238, f: -1, sit: 1, seat: 34, hold: 'lap', h1: [22, -46], h2: [14, -44] };
const THREE = { a: { w: 'hero1', x: 108, y: 240, f: 1 }, b: { w: 'hero2', x: 146, y: 243, f: 1 }, c: { w: 'hero3', x: 70, y: 243, f: 1 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['把墙上的琴取下来', 'room', 7, { cx: 214, cy: 148, z: 1.05, time: 0, cast: { s: { w: 'maid', x: 206, from: 120, y: 243, f: 1, h1: [30, -58], h2: [24, -54], hold: 'harpgive', carry: 1 }, dav: DAV } }],
  ['他从放羊的孩子做到王', 'room', 6, { cx: 252, cy: 162, z: 1.9, cast: { s: { x: 60, y: 240, hold: undefined, h1: undefined, h2: undefined, f: -1 }, dav: PLAY } }],
  ['他的手指慢了，弦还是准的', 'room', 7, { cx: 234, cy: 182, z: 3, cast: { dav: { ...PLAY, pluck: 1 } } }],
  ['那个人公平地治理百姓', 'room', 6, { cx: 236, cy: 150, z: 1.35, cast: { s: null } }],
  ['一个没有云的早晨', 'dawnhill', 9, { cx: 190, cy: 150, z: 1.1, grow: 1, cast: { boy: { w: 'davidboy', x: 150, y: 240, k: 0.9, from: 90, t: 5, f: 1 } } }],
  ['有儿子起兵反他', 'room', 6, { cx: 262, cy: 146, z: 2.2, cast: { dav: { ...PLAY, nod: 0.42 } } }],
  ['他同我立了永远的约', 'room', 8, { cx: 240, cy: 140, z: 1.25, up: 1, cast: { dav: { ...PLAY, nod: -0.14, pluck: 1 } } }],
  ['歌的末尾，他唱到荆棘', 'thorn', 8, { cx: 206, cy: 176, z: 1.3, fire: 1 }],
  ['书记官摊开了一卷名册', 'room', 7, { cx: 196, cy: 152, z: 1.15, cast: { r: { ...READ, x: 132, from: 60, t: 2 }, dav: BED } }, true],
  ['他一次杀了八百人', 'room', 5, { cx: 146, cy: 184, z: 2.4 }],
  ['第二个是以利亚撒', 'clash', 8, { cx: 200, cy: 152, z: 1, back: 1, cast: { e: { w: 'eleazar', x: 176, from: 146, y: 246, f: 1, t: 2.4, h1: [30, -62], hold: 'sword' } } }],
  ['他打到太阳偏西', 'clash', 7, { cx: 200, cy: 202, z: 2.8, late: 1, foe: 0, cast: { e: { h1: [20, -36], h2: [16, -40], nod: 0.5, lean: 0.12 } } }],
  ['这时候大家才跟着回来', 'clash', 7, { cx: 196, cy: 164, z: 1.15, pick: 1, cast: { e: { f: 1, nod: 0.3 }, p1: { w: 'man', x: 98, from: -30, y: 244, f: -1, lean: 0.9, h1: [30, -14] }, p2: { w: 'servant', x: 262, from: -10, y: 248, t: 4, f: 1, lean: 0.9, h1: [30, -14] }, p3: { w: 'man2', x: 40, from: -90, y: 246, f: 1, lean: 0.7, h1: [28, -20] } } }],
  ['他站在一块扁豆田中间', 'lentil', 8, { cx: 200, cy: 160, z: 1.15, cast: { m: { w: 'shammah', x: 190, y: 250, f: 1, h1: [28, -54], hold: 'spear' } } }],
  ['赢的是谁呢', 'lentil', 7, { cx: 200, cy: 118, z: 0.8, foe: 0, light: 1, cast: { m: { nod: -0.2 } } }],
  ['叫书记官等一等', 'room', 6, { cx: 226, cy: 152, z: 1.6, cast: { r: READ, dav: { ...BED, h1: [34, -72] } } }],
  ['守在亚杜兰的山洞里', 'cave', 8, { cx: 200, cy: 146, z: 0.95, cast: { a: { w: 'hero1', x: 84, y: 244, sit: 1, seat: 18, f: 1 }, b: { w: 'hero2', x: 128, y: 246, sit: 1, seat: 18, f: -1 }, c: { w: 'hero3', x: 196, y: 244, f: -1, nod: 0.1 }, dav: { w: 'david', x: 310, y: 246, sit: 1, seat: 22, f: -1 } } }],
  ['驻在伯利恒', 'cave', 6, { cx: 150, cy: 130, z: 1.9, cast: { c: { x: 236 } } }],
  ['回不去', 'cave', 7, { cx: 276, cy: 168, z: 2, cast: { c: { x: 24, f: 1, y: 246, sit: 1, seat: 18 }, dav: { x: 292, nod: -0.05 } } }],
  ['水袋里的水是温的', 'cave', 6, { cx: 288, cy: 176, z: 2.6, cast: { dav: { h1: [22, -70], h2: [18, -62], hold: 'skin' } } }],
  ['谁能给我喝一口', 'cave', 7, { cx: 262, cy: 160, z: 1.7, cast: { dav: { h1: [30, -50], h2: undefined, hold: undefined, nod: -0.12 } } }],
  ['他就靠着石头睡着了', 'cave', 6, { cx: 236, cy: 156, z: 1.25, t: 1, cast: { dav: { x: 316, h1: undefined, lean: -0.28, nod: 0.5 } } }],
  ['洞口坐着三个人', 'cave', 7, { cx: 96, cy: 172, z: 1.8, t: 1, cast: { a: { sit: 0, h1: [16, -52], hold: 'blade' }, b: { sit: 0, h1: [20, -44], hold: 'flat' }, c: { sit: 0, h1: [16, -50], hold: 'blade' } } }],
  ['要穿过一整座军营', 'camp', 8, { cx: 200, cy: 148, z: 0.92, cast: { c: { w: 'hero3', x: 60, from: -20, y: 252, t: 7, lean: 0.5, nod: -0.2, pace: 5 }, a: { w: 'hero1', x: 104, from: 24, y: 254, t: 7, lean: 0.5, nod: -0.2, pace: 5 }, b: { w: 'hero2', x: 150, from: 70, y: 252, t: 7, lean: 0.5, nod: -0.2, pace: 5 } } }],
  ['冲破非利士人的营', 'camp', 6, { cx: 232, cy: 164, z: 1.5, alarm: 1, cast: { c: { x: 196, t: 5, pace: 11, lean: 0.3, hold: 'sword' }, a: { x: 250, t: 5, pace: 11, lean: 0.3, hold: 'sword' }, b: { x: 306, t: 5, pace: 11, lean: 0.3 } } }],
  ['伯利恒的城门立在黑暗里', 'well', 8, { cx: 150, cy: 150, z: 1.1, rope: 0.5, cast: { b: { w: 'hero2', x: 70, y: 244, f: 1, h1: [28, -56], h2: [24, -48], lean: 0.2, hold: 'rope' }, a: { w: 'hero1', x: 34, y: 248, f: -1, h1: [26, -52], hold: 'sword' }, c: { w: 'hero3', x: 168, y: 248, f: 1, h1: [26, -52], hold: 'sword' } } }],
  ['井很深', 'well', 7, { cx: 100, cy: 184, z: 2.2, rope: 1, up: 1 }],
  ['天亮的时候，三个人爬上了', 'slope', 9, { cx: 150, cy: 160, z: 1.2, cast: { b: { w: 'hero2', x: 176, from: 60, y: 228, fromY: 252, t: 6, h1: [16, -48], h2: [10, -42], hold: 'skin', carry: 1, pace: 5, lean: 0.12 }, a: { w: 'hero1', x: 128, from: 6, y: 236, fromY: 256, t: 6, pace: 5, lean: 0.12, bare: 1 }, c: { w: 'hero3', x: 82, from: -50, y: 244, fromY: 260, t: 6.4, pace: 4, lean: 0.3 } } }],
  ['大卫端着那碗水', 'bowl', 8, { cx: 200, cy: 140, z: 1.15 }],
  ['他看见了那只撕破的袖子', 'slope', 6, { cx: 156, cy: 172, z: 2, cast: { dav: { w: 'david', x: 226, y: 222, f: -1, h1: [26, -56], h2: [22, -52], hold: 'bowl', nod: 0.2 }, b: { w: 'hero2', x: 88, y: 244, f: 1 }, a: { w: 'hero1', x: 134, y: 238, f: 1, bare: 1, h1: [16, -46] }, c: { w: 'hero3', x: 48, y: 249, f: 1 } } }],
  ['把碗斜了过来', 'slope', 7, { cx: 206, cy: 176, z: 1.9, wet: 1, cast: { dav: { h1: [32, -54], h2: [28, -48], hold: 'pour' } } }],
  ['我绝不能做这件事', 'slope', 7, { cx: 190, cy: 150, z: 1.3, wet: 1, cast: { dav: { h1: [22, -76], h2: [16, -72], hold: undefined, nod: -0.25 } } }],
  ['地上湿了一小片', 'slope', 7, { cx: 158, cy: 186, z: 1.95, wet: 0.35, cast: { dav: { h1: undefined, h2: undefined, nod: 0.3 }, a: { nod: 0.4 }, b: { nod: 0.4 }, c: { nod: 0.4 } } }],
  ['书记官接着往下念', 'room', 6, { cx: 190, cy: 154, z: 1.25, cast: { r: READ, dav: BED } }],
  ['听见这个名字，大卫笑了', 'room', 5, { cx: 254, cy: 142, z: 2.4, cast: { dav: { nod: -0.1, h1: [24, -60] } } }],
  ['有一天下雪，井里有一头狮子', 'pit', 8, { cx: 200, cy: 158, z: 1.05, down: 1 }],
  ['碰上一个高大的埃及人', 'duel', 8, { cx: 200, cy: 146, z: 1.15, cast: { e: { w: 'egyptian', x: 268, y: 246, k: 1.22, f: -1, h1: [26, -58], hold: 'spear' }, b: { w: 'benyoung', x: 150, from: 96, y: 246, f: 1, h1: [28, -52], hold: 'stick' } } }],
  ['这会儿守在门外的，就是他', 'door', 6, { cx: 204, cy: 158, z: 1.35, cast: { b: { w: 'benaiah', x: 262, y: 236, f: -1, h1: [18, -56], hold: 'spear' } } }],
  ['书记官念得快了', 'room', 6, { cx: 150, cy: 172, z: 2, cast: { r: { ...READ, h1: [30, -42] }, dav: { ...BED, nod: 0.3 } } }],
  ['像羚羊一样快', 'dawnhill', 6, { cx: 200, cy: 150, z: 1.1, grow: 0, run: 1, cast: { as: { w: 'youngrun', x: 330, from: 40, y: 244, t: 6, pace: 13, lean: 0.34, f: 1 } } }],
  ['大卫闭着眼睛听', 'room', 6, { cx: 246, cy: 146, z: 1.8, cast: { r: READ, dav: { ...BED, nod: 0.4 } } }],
  ['书记官的声音低了下去', 'room', 6, { cx: 140, cy: 186, z: 2.8, cast: { r: { nod: 0.42 } } }],
  ['大卫睁开了眼睛', 'room', 6, { cx: 264, cy: 138, z: 2.9, cast: { dav: { nod: 0, h1: undefined } } }],
  ['当年乌利亚在外面替他打仗', 'clash', 7, { cx: 214, cy: 160, z: 1.25, late: 1, foe: 1, back: 1, cast: { u: { w: 'uriah', x: 186, y: 246, f: 1, h1: [28, -56], hold: 'spear' } } }],
  ['从前，有人为他冒着性命', 'slope', 8, { cx: 178, cy: 214, z: 2.6, wet: 1, cast: {} }],
  ['一共三十七人', 'room', 7, { cx: 200, cy: 152, z: 1.25, cast: { r: { ...READ, h1: [22, -44], hold: 'rolled', nod: 0.1 }, dav: { ...BED, hold: 'harp', nod: 0.36 } } }],
  ['大卫没有再弹', 'room', 8, { cx: 214, cy: 138, z: 0.9, cast: { r: { x: 40, sit: 0, f: -1, y: 241, h1: undefined, h2: undefined, hold: undefined, t: 4 } } }],
]);
export { BEATS };

const sets = (K) => {
  const S = bibleStage(K, { ...MORE, youngrun: C(FOLK.joshua, '#c98a4a', '#a06c34', { beard: undefined, sash: '#f0e0b8' }) }), G = kingsStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, lens, cam, person, soldier, wash, blaze } = S;
  const md = (x) => ((x % 1) + 1) % 1;
  const sword = (x, y, rot, h = 44) => put(x, y, 1, () => { limb([[0, 8], [0, 0]], '#5a3626', 4); limb([[-6, -1], [6, -1]], '#e0a040', 3.4); poly([[-3, -2], [3, -2], [2.6, -h + 6], [0, -h], [-2.6, -h + 6]], '#dfe6ea'); }, rot);
  const skin = (x, y, k = 1, full = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-3, -13); g.bezierCurveTo(-6, -8, -15 * full - 2, -4, -12 * full - 1, 8); g.bezierCurveTo(-8, 17, 8, 17, 12 * full + 1, 8); g.bezierCurveTo(15 * full + 2, -4, 6, -8, 3, -13); g.closePath(); g.fillStyle = '#8a5636'; g.fill(); limb([[-4, -12], [4, -12]], '#e8cf9a', 2.4); limb([[-6 * full, 2], [-5 * full, 9]], '#b47c54', 2); });
  const cup = (x, y, rot = 0, water = 1) => put(x, y, 1, () => { g.beginPath(); g.moveTo(-13, -5); g.quadraticCurveTo(-10, 8, 0, 8); g.quadraticCurveTo(10, 8, 13, -5); g.closePath(); g.fillStyle = '#b06a3e'; g.fill(); oval(0, -5, 13, 3, water ? '#8fd0dc' : '#7a4228'); }, rot);
  const held = (now, p) => (id, x, y, f, k, c, X, Y) => {
    const h = c.hold; if (c.bare) { const a = [X + f * 6, Y - 74]; limb([[a[0] - 1, a[1] + 12], [lerp(a[0], x, 0.6), lerp(a[1], y, 0.72)]], '#8f5a3a', 7.6); for (const u of [-3, 1, 4]) limb([[a[0] + u, a[1] + 8], [a[0] + u - 1, a[1] + 16 + Math.sin(now * 3 + u) * 1.4]], '#8a4f3a', 2.6); } if (!h) return;
    if (h === 'harp') { const q = c.pluck ? Math.sin(now * 5) * 3 : 0; G.harp(X + f * 24, Y - 44, 1, f * 0.1); oval(X + f * 30 + q, Y - 62, 4, 4, '#a8714a'); if (c.pluck) for (let n = 0; n < 3; n++) { const u = md(now * 0.4 + n / 3); limb([[X + f * (34 + u * 40), Y - 76 - u * 34], [X + f * (40 + u * 40), Y - 80 - u * 36]], `rgba(255,224,150,${0.8 * Math.sin(Math.PI * u)})`, 2); } }
    if (h === 'harpgive') G.harp(x + f * 6, y + 10, 1, 0);
    if (h === 'list') G.scroll(x - f * 2, y + 2, 0.86, 1, f * 0.12);
    if (h === 'rolled') G.scroll(x, y + 1, 0.86, 0, 0.5);
    if (h === 'sword') sword(x, y, f * (id === 'e' && p.late > 0.5 ? 2.5 : 0.7)); if (h === 'blade') sword(x, y, f * 2.6, 36);
    if (h === 'spear') { limb([[x, y + 58 * k], [x, y - 56 * k]], '#8a5a34', 3.2); poly([[x - 5, y - 54 * k], [x, y - 74 * k], [x + 5, y - 54 * k]], '#dfe5e8'); }
    if (h === 'stick') limb([[x - f * 10, y + 46], [x + f * 12, y - 34]], '#7a5030', 4.6);
    if (h === 'skin') skin(x, y + 5, 1, 1); if (h === 'flat') skin(x, y + 8, 0.9, 0.35); if (h === 'bowl') cup(x + f * 2, y - 4);
    if (h === 'pour') { cup(x + f * 4, y - 3, f * 1.1, 0); for (let n = 0; n < 9; n++) { const u = md(now * 1.4 + n / 9); oval(x + f * (15 + u * 5), y + 2 + u * u * (Y - y + 4), 2.2, 3.6, '#9fd8e4'); } limb([[x + f * 14, y + 1], [x + f * 18, y + 18], [x + f * 20, Y + 4]], 'rgba(159,216,228,.75)', 3.4); }
    if (h === 'rope') { limb([[x, y], [108, 150], [108, 216]], '#e0cfa0', 2.4); }
  };
  const all = (B, s, now, o = {}) => G.players(B.p, s, now, { after: held(now, B.p), ...o });
  /** 一排排小兵。dir 1 朝右站在 x0 往右 */
  const troop = (x0, y, n, c, d, now, amp = 1) => { for (let r = 0; r < 3; r++) for (let i = 0; i < n; i++) soldier(x0 + i * 15 + r * 6, y + r * 8 - Math.abs(Math.sin(now * 5 + i + r)) * amp, 1.45 + r * 0.14, c, d); };
  const spears = (seed, n, x0, x1, y) => { for (let i = 0; i < n; i++) { const x = lerp(x0, x1, RN[seed + i]), q = y + RN[seed + i + 30] * 16; put(x, q, 1, () => { limb([[-24, 0], [22, 0]], '#7a5030', 2.6); poly([[22, -3.4], [32, 0], [22, 3.4]], '#c8d0d6'); }, (RN[seed + i + 60] - 0.5) * 0.8); } };
  /** 山洞里面往外看：洞口在左边，外面是山谷和伯利恒 */
  const HOLE = [[18, 246], [10, 190], [22, 120], [52, 74], [104, 52], [160, 56], [208, 86], [232, 140], [236, 196], [228, 246]];
  const cave = ({ s, now, p, B }) => {
    const v = cam(p, now), n = p.t > 0.5, t = G.tone(n ? 'night' : 'day'); S.sky(n ? 'night' : 'noon', v, now, { sun: n ? [60, 34, 9] : [70, 40, 14], hills: n ? ['#28305a', '#20274b'] : ['#c2ab84', '#ac956c'], y: 178 });
    lens(v, 0.75, () => { S.ridge(196, 12, t('#a8996a'), 0.013, 3); for (let i = 0; i < 7; i++) G.block(108 + i * 13, 178 - Math.sin(i * 0.5) * 8 - (i % 2) * 5, 0.44, { t, lit: n && i % 2 ? 1 : 0 }); box(104, 176, 98, 5, t('#c9ad7e'), 1); poly([[-1500, 400], [-1500, 206], [60, 200], [300, 210], [1900, 204], [1900, 400]], t('#b9a468')); for (let i = 0; i < 9; i++) { const x = 20 + i * 25, y = 214 + (i % 3) * 6; poly([[x - 8, y], [x, y - 10], [x + 8, y]], t('#e6dcc4')); if (n && i % 2) { glow(x + 12, y, 12, 0.8, '255,170,90'); oval(x + 12, y - 1, 1.8, 2.4, '#ffd890'); } } });
    lens(v, 1, () => {
      const rock = n ? '#241d30' : '#5d4638', rock2 = n ? '#1b1626' : '#4a372d'; g.beginPath(); g.rect(-1700, -1000, 3900, 1247); HOLE.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = rock; g.fill('evenodd'); limb(HOLE, n ? '#3a3150' : '#8d6c52', 5);
      for (let i = 0; i < 22; i++) { const x = 250 + RN[i] * 420 - (i % 3 === 0 ? 640 : 0), y = -40 + RN[i + 30] * 240; limb([[x, y], [x + 20, y + 9], [x + 46, y + 4]], rock2, 3); } for (let i = 0; i < 5; i++) poly([[250 + i * 58, 8], [262 + i * 58, 40 + RN[i] * 22], [276 + i * 58, 8]], rock2);
      box(-1700, 236, 3900, 1100, n ? '#2c2438' : '#7a5f49'); if (!n) poly([[18, 240], [228, 240], [330, 320], [40, 320]], 'rgba(255,236,190,.22)'); S.rock(338, 248, 1.7, n ? '#352c44' : '#6f5644', n ? '#292236' : '#594436'); for (let i = 0; i < 14; i++) oval(-80 + i * 42, 254 + RN[i] * 22, 10, 2.4, rock2);
      const { dav, ...rest } = B.p.cast; if (n) { blaze(212, 250, 16, 17, now, 0.9); limb([[200, 251], [226, 249]], '#4a3024', 4); limb([[202, 248], [224, 252]], '#4a3024', 4); }
      all(B, s, now);
    });
  };
  const slope = ({ s, now, p, B }) => {
    const v = cam(p, now); S.sky('dawn', v, now, { sun: [70, 120, 16], hills: ['#a8909a', '#8c7f7c'], y: 190 });
    lens(v, 1, () => { poly([[-1600, 290], [-40, 268], [90, 246], [200, 226], [300, 222], [1900, 214], [1900, 1100], [-1600, 1100]], '#a58a68'); poly([[-1600, 304], [-40, 282], [90, 260], [200, 240], [300, 236], [1900, 228], [1900, 1100], [-1600, 1100]], '#957a5a');
      poly([[238, 226], [250, 120], [290, 56], [360, 18], [480, -20], [1900, -60], [1900, 230]], '#8a7058'); poly([[250, 120], [290, 56], [360, 18], [480, -20], [430, 60], [350, 90], [300, 140]], '#a3876a'); poly([[268, 226], [274, 160], [300, 124], [338, 120], [366, 152], [372, 226]], '#33262a'); limb([[268, 226], [274, 160], [300, 124], [338, 120], [366, 152], [372, 226]], '#6b5444', 5);
      for (const [x, y, k] of [[20, 272, 0.5], [224, 236, 0.4], [390, 236, 0.7]]) S.rock(x, y, k); S.bush(56, 258, 0.6, '#8a9a5c'); const w = p.wet; if (w > 0.02) { const q = w * (B.p.cast.dav?.hold === 'pour' ? ramp(s, 1, 5) : 1); oval(176, 231, 27 * q, 5.4 * q, '#6d543c', -0.12); oval(172, 229.6, 15 * q, 2.4 * q, 'rgba(170,215,222,.65)', -0.12); }
      all(B, s, now); });
  };
  const hill = (v, now, time) => G.hills(v, now, { time, village: 0 });
  return paint({
    room({ s, now, p, B }) { const v = cam(p, now); G.chamber(v, now, { time: p.time > 0.5 ? 'day' : 'dawn', lamp: p.time > 0.5 ? 0 : 0.6 }); lens(v, 1, () => { if (B.p.cast.r?.sit) G.stool(132, 243); all(B, s, now); if (p.up) S.above(262, 200, 1 * p.up, now); }); },
    dawnhill({ s, now, p, B }) { // 雨后的早晨：草从地里长出来
      const v = cam(p, now), u = p.run ? 0.8 : ramp(s, 0.8, 7) * p.grow; S.sky('dawn', v, now, { sun: [300, lerp(168, 108, p.run ? 1 : ramp(s, 0, 8)), 20], hills: ['#a8909a', '#8f8a78'], y: 196 });
      lens(v, 1, () => { S.ridge(222, 9, '#8f9a62', 0.012, 2); box(-1600, 226, 3600, 1100, '#7f8f56'); for (let n = 0; n < 150; n++) { const x = -420 + n * 8.4, y = 230 + RN[n] * 56, h = (7 + RN[n + 160] * 13) * (0.25 + 0.75 * cl(u * 1.6 - RN[n + 300] * 0.6)); limb([[x, y], [x + Math.sin(now * 1.2 + n) * 1.6, y - h]], n % 3 ? '#a9c26a' : '#8fae58', 2); if (n % 4 === 0 && u > 0.5) oval(x + 1, y - h - 1, 1.7, 1.9, 'rgba(255,250,226,.9)'); }
        if (!p.run) for (const [x, y, k] of [[236, 242, 1.1], [286, 250, 1.2], [334, 240, 1], [68, 252, 1.1]]) S.sheep(x, y, k, now, '#f2ead9', x > 280 ? -1 : 1, x % 4 ? 0.7 : 0.2); all(B, s, now); if (!p.run) { const b = B.p.cast.boy; if (b) S.staff(lerp(90, 150, ramp(s, 0, 5)) - 12, 240, 84, 1); } });
    },
    thorn({ s, now, p }) { const v = cam(p, now), f = ramp(s, 2.4, 6) * p.fire; S.sky('dusk', v, now, { sun: [80, 128, 18], hills: ['#7f4d68', '#64405f'], y: 200 }); lens(v, 1, () => { box(-1600, 222, 3600, 1100, '#6b4a42'); if (f > 0.02) for (let n = 0; n < 4; n++) blaze(136 + n * 46, 250, 62, (62 + RN[n] * 40) * f, now + n * 3, 0.72); for (let n = 0; n < 15; n++) { const x = 112 + n * 13, y = 249 - (n % 3) * 4, w = (n % 2 ? 1 : -1) * (26 + RN[n] * 34), h = 52 + RN[n + 9] * 46, c = f > 0.5 ? '#2a1a1c' : '#4a3230', at = (u) => [x + 2 * u * (1 - u) * w * 0.25 + u * u * w, y - 2 * u * (1 - u) * h * 1.1 - u * u * h * 0.72]; for (let m = 0; m < 9; m++) limb([at(m / 9), at((m + 1) / 9)], c, 4.6 - m * 0.36); for (let m = 1; m < 9; m++) { const [a, b] = at(m / 9), e = m % 2 ? 1 : -1; poly([[a - 2, b + 2], [a + e * 9, b - 5], [a + 2, b - 2]], c); } } limb([[44, 250], [92, 214]], '#8a5a34', 3.4); poly([[90, 209], [106, 203], [98, 219]], '#c8d0d6'); }); },
    clash({ s, now, p, B }) { const v = cam(p, now), q = B.p.back ? ramp(s, 0, 6) * 60 : 0; hill(v, now, p.late > 0.5 ? 'dusk' : 'day'); lens(v, 0.9, () => { if (p.foe > 0.5) troop(262 - q * 0.3, 224, 18, '#5a3f4a', '#8a5a3a', now, 1.6); if (B.p.back) troop(-250 - q, 224, 20, '#4f6a86', '#a26a44', now, 1.6); }); lens(v, 1, () => { if (p.late > 0.5) { spears(12, 9, 40, 380, 246); for (const [x, y, c] of [[92, 252, '#8c3a34'], [300, 250, '#5a4a6a'], [250, 262, '#8a6a3a']]) { oval(x, y, 15, 7, '#7a4a2c'); oval(x, y - 1, 12, 5.4, c); } } S.dust(250, now, 0.18); all(B, s, now); }); },
    lentil({ s, now, p, B }) { const v = cam(p, now); hill(v, now, 'day'); lens(v, 0.9, () => { if (p.foe > 0.5) troop(286 - ramp(s, 0, 8) * 20, 222, 16, '#5a3f4a', '#8a5a3a', now, 1.6); for (let i = 0; i < 6; i++) if (p.foe > 0.5) soldier(20 - i * 24 - s * 9, 222 + (i % 2) * 5, 1.4, '#c9b48a', '#a26a44'); }); lens(v, 1, () => { const row = (r) => { for (let n = 0; n < 30; n++) { const x = -60 + n * 18 + (r % 2) * 8, y = 236 + r * 9, w = Math.sin(now * 1.4 + n + r) * 0.8; if (x < 26 || x > 372) continue; for (const [a, b] of [[-5, -7], [5, -7], [0, -11]]) oval(x + a + w, y + b, 4.8, 3, (n + r) % 2 ? '#6f9a4a' : '#83ad58', a * 0.1); oval(x + 3 + w, y - 5, 2.6, 1.6, '#c9c26a'); } }; row(0); row(1); all(B, s, now); row(2); row(3); row(4); if (p.light) S.above(190, 250, 0.9 * ramp(s, 1, 4), now); }); },
    cave, slope,
    camp({ s, now, p, B }) { // 夜里的敌营
      const v = cam(p, now), al = B.p.alarm ? 1 : 0; S.sky('night', v, now, { sun: [330, 30, 9], hills: ['#28305a', '#20274b'], y: 176 }); lens(v, 0.7, () => { box(-1600, 184, 3600, 900, '#1e2545'); for (let n = -9; n < 16; n++) { const x = n * 46, y = 200 - (n & 1) * 8; poly([[x - 18, y], [x, y - 24], [x + 18, y]], n % 3 ? '#4a4a6a' : '#5a4a62'); poly([[x - 4, y], [x, y - 14], [x + 4, y]], '#f2b860'); } }); lens(v, 1, () => { box(-1600, 216, 3600, 1100, '#252c50'); for (const [x, k] of [[24, 0.95], [214, 1.05], [396, 1]]) { poly([[x - 52 * k, 234], [x, 234 - 74 * k], [x + 52 * k, 234]], '#6a5670'); poly([[x, 234 - 74 * k], [x + 52 * k, 234], [x + 24 * k, 234]], '#54445c'); poly([[x - 13 * k, 234], [x - 1, 234 - 42 * k], [x + 13 * k, 234]], '#2a2036'); S.banner(x, 234 - 72 * k, 22, '#a8443a', now, 1); } for (const x of [120, 306]) { blaze(x, 236, 20, 30, now + x, 1); for (const e of [-1, 1]) person('soldier', x + e * 36, 236, { k: 0.84, face: al ? (x < 200 ? 1 : -1) : -e, sit: al ? 0 : 1, seat: 14, h1: al ? [26, -70] : [22, -34 + Math.sin(now * 2 + e) * 3] }); } g.fillStyle = 'rgba(14,16,48,.2)'; g.fillRect(-1700, -900, 3900, 2400); all(B, s, now); });
    },
    well({ s, now, p, B }) { const v = cam(p, now); G.gate(v, now, { time: 'night', open: 0 }); lens(v, 1, () => { for (const e of [-26, 26]) limb([[108 + e, 230], [108 + e, 148]], '#5d4636', 4.4); limb([[78, 150], [138, 150]], '#6d5342', 5); const { b, ...rest } = B.p.cast; S.well(108, 244, 1.05); G.players({ ...B.p, cast: rest }, s, now, { after: held(now, p) }); if (b) G.players({ ...B.p, cast: { b } }, s, now, { after: held(now, p) }); if (B.p.up) { const y = lerp(230, 196, ramp(s, 1.6, 5)); g.save(); g.beginPath(); g.rect(60, 100, 100, 120); g.clip(); skin(108, y + 4, 1.05, 1); g.restore(); for (let n = 0; n < 4; n++) { const u = md(now * 0.9 + n / 4); if (y < 215) oval(103 + n * 3, 206 + u * 10, 1.4, 2.2, '#9fd8e4'); } } glow(108, 190, 90, 0.16, '200,215,255'); }); },
    bowl({ s, now, p }) { // 碗里晃着一小块天
      const v = cam(p, now); wash(['#8d6c52', '#6f5442', '#54402f']); lens(v, 1, () => { for (let n = 0; n < 14; n++) limb([[-300 + RN[n] * 1000, -20 + RN[n + 20] * 300], [-260 + RN[n] * 1000, -12 + RN[n + 20] * 300]], '#5f4738', 5); poly([[-60, 420], [40, 236], [96, 210], [130, 246], [70, 420]], '#3f6f9f'); poly([[460, 420], [360, 236], [304, 210], [270, 246], [330, 420]], '#2f557c'); limb([[52, 246], [108, 214]], '#f4cf7d', 7); limb([[348, 246], [292, 214]], '#f4cf7d', 7);
        g.beginPath(); g.moveTo(92, 128); g.bezierCurveTo(100, 226, 160, 252, 200, 252); g.bezierCurveTo(240, 252, 300, 226, 308, 128); g.closePath(); g.fillStyle = '#b06a3e'; g.fill(); g.beginPath(); g.moveTo(230, 250); g.bezierCurveTo(270, 236, 304, 200, 308, 128); g.lineTo(284, 128); g.bezierCurveTo(280, 190, 260, 226, 230, 250); g.closePath(); g.fillStyle = '#8f5230'; g.fill(); oval(200, 128, 108, 30, '#d08a56'); oval(200, 130, 98, 24, '#5fa8c4'); g.save(); g.beginPath(); g.ellipse(200, 130, 98, 24, 0, 0, Math.PI * 2); g.clip(); const w = Math.sin(now * 1.5) * 6; oval(186 + w, 124, 40, 6, 'rgba(255,250,236,.75)'); oval(212 + w, 120, 24, 6, 'rgba(255,250,236,.7)'); oval(248 - w, 140, 26, 4, 'rgba(255,250,236,.45)'); for (let n = 0; n < 3; n++) limb([[120 + n * 50 + w, 136 + n * 4], [150 + n * 50 + w, 135 + n * 4]], 'rgba(220,244,248,.6)', 2); g.restore();
        for (const e of [-1, 1]) for (let n = 0; n < 4; n++) limb([[200 + e * (114 - n * 5), 176 + n * 13], [200 + e * (80 - n * 7), 182 + n * 13]], '#b07850', 13); });
    },
    pit({ s, now, p }) { // 下雪天，井里的狮子
      const v = cam(p, now), d = ramp(s, 1.2, 6) * p.down; wash(['#8c9ab0', '#b9c4d2', '#dfe4ea']); lens(v, 0.4, () => S.ridge(150, 24, '#c3ccd8', 0.012, 2)); lens(v, 1, () => { poly([[-1600, 168], [128, 162], [128, 1100], [-1600, 1100]], '#8d7a6a'); poly([[288, 162], [1900, 168], [1900, 1100], [288, 1100]], '#8d7a6a'); box(128, 158, 160, 900, '#3a2f38'); for (let r = 0; r < 5; r++) for (const [x, w] of [[122, 14], [280, 14]]) box(x, 166 + r * 18, w, 14, r % 2 ? '#a3907e' : '#94806e', 3); box(120, 252, 176, 900, '#6b594e'); poly([[-1600, 172], [-1600, 158], [60, 152], [132, 156], [134, 166]], '#f4f6f8'); poly([[1900, 172], [1900, 158], [350, 152], [284, 156], [282, 166]], '#f4f6f8'); oval(206, 254, 66, 5, '#dfe6ec');
        S.tree(-10, 156, 0.7, '#e6ecf0', '#ccd6de'); const y = lerp(158, 236, d); limb([[126, 150], [146, 170], [148, 250]], '#cbb58a', 2.6); person('benyoung', lerp(110, 158, cl(d * 3)), y, { face: 1, k: 0.8, h1: [lerp(8, 30, d), lerp(-40, -62, d)], h2: [-12, -88], step: d > 0.03 && d < 0.97 ? now * 5 : null }); if (d > 0.9) sword(158 + 24, y - 50, 0.8, 34); G.lion(238, 252, 0.95, { face: -1, now, step: d > 0.6 ? now * 2 : null }); });
      for (let n = 0; n < 70; n++) { const y = md(RN[n] + now * (0.05 + RN[n + 80] * 0.05)) * 340 - 20, x = -120 + RN[n + 200] * 660 + Math.sin(now + n) * 8; oval(x, y, 1.6 + RN[n + 9], 1.6 + RN[n + 9], 'rgba(255,255,255,.85)'); }
    },
    duel({ s, now, p, B }) { const v = cam(p, now), sw = s > 4.4, c = B.p.cast; hill(v, now, 'day'); lens(v, 1, () => { S.dust(252, now, 0.16); const cast = sw ? { e: { ...c.e, hold: undefined, h1: [30, -84], h2: [20, -76], lean: -0.18, x: 280 }, b: { ...c.b, hold: 'spear', h1: [30, -56], h2: [18, -50], x: 158, from: undefined } } : c; if (sw) limb([[176, 254], [226, 250]], '#7a5030', 4.6); G.players({ ...B.p, cast, was: sw ? c : B.p.was }, sw ? s - 4.4 : s, now, { after: held(now, p) }); }); },
    door({ s, now, p, B }) { const v = cam(p, now); G.front(v, now, { time: 'day' }); lens(v, 1, () => all(B, s, now)); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
