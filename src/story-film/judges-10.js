// 《士师记》第 10 章，「讲成故事」的写法：太平的年月里，架子上的神一个一个多起来；十八年以后，架子空了。最后一问「谁肯先出来」接到下一章的耶弗他。
// 神像只画几个没有脸的小像；上帝说话只画光。演员与布景在 bible-stage.js；亚扪人、基列长老和第 11 章一样。p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { beards } from './samson-stage.js';
import { RN, chain } from './people.js';

const old = (c, d, sash, wrap) => ({ ...FOLK.elder, top: c, cloth: c, shade: d, sash, wrap, band: d });
const MORE = {
  tola: { ...FOLK.man, hair: '#3a2820', beard: '#3a2820', top: '#4a7a72', cloth: '#4a7a72', shade: '#375d57', sash: '#e0b060' },
  tolaold: { ...FOLK.elder, top: '#4a7a72', cloth: '#4a7a72', shade: '#375d57', sash: '#e0b060', wrap: '#dcd4c0', band: '#375d57' },
  jair: { ...FOLK.man2, top: '#8a4f6a', cloth: '#8a4f6a', shade: '#6a3a50', sash: '#f0c46a', wrap: '#e6d2a8', band: '#6a3a50' },
  ammon: { ...FOLK.soldier, top: '#5a3a78', cloth: '#5a3a78', shade: '#432a5c', sash: '#d9a24a', turban: '#8a6aa8' },
  phil: { skin: '#9a623f', hair: '#1d1518', top: '#3f8f93', edge: '#e9d49a', cloth: '#3f8f93', shade: '#2e6e72', sash: '#e0b060', turban: '#c2563a', gown: 0 },
  e1: old('#8c97a0', '#6d7780', '#4c5560', '#e2e2da'), e2: old('#a07a58', '#7f5e42', '#5f4630', '#ead9b8'),
};
const COAT = ['#8a5a3a', '#4f6f7f', '#6b5a7a', '#a08358', '#6f7f56'];
const mod = (x, m = 1) => ((x % m) + m) % m;
const ROOM = { cx: 200, cy: 150, z: 1, n: 0, x: 118, beg: 0, day: 1, knock: 0 };
const CRY = { cx: 200, cy: 150, z: 0.9, up: 0, li: 0 };
const START = {
  ash: { cx: 200, cy: 150, z: 0.9, x: 60 }, shamir: { cx: 200, cy: 150, z: 1 }, turn: { cx: 200, cy: 140, z: 0.85, u: 0 }, grave: { cx: 200, cy: 150, z: 0.95 },
  sons: { cx: 200, cy: 150, z: 0.9 }, ride: { cx: 200, cy: 150, z: 0.85 }, towns: { cx: 200, cy: 140, z: 0.8 }, hush: { cx: 200, cy: 150, z: 1.1 },
  room: ROOM, roomB: { ...ROOM, n: 2 }, roomC: { ...ROOM, n: 7, day: 0 }, roomD: { ...ROOM, n: 7, day: 0, beg: 0, x: 150 },
  both: { cx: 200, cy: 150, z: 0.8, c: 0 }, take: { cx: 200, cy: 150, z: 0.95 }, bare: { cx: 200, cy: 150, z: 1 }, cross: { cx: 200, cy: 150, z: 0.9 },
  cry: CRY, past: { cx: 200, cy: 150, z: 0.8, n: 0 }, cryB: { ...CRY, up: 0.3, li: 0.9 }, door: { cx: 200, cy: 150, z: 1.1 },
  beg: { ...CRY, up: 0.2, li: 0 }, out: { cx: 200, cy: 150, z: 1, x: 118, more: 0 }, empty: { cx: 200, cy: 150, z: 1.2 }, turnup: { cx: 200, cy: 150, z: 0.95 }, mercy: { cx: 200, cy: 130, z: 0.8, li: 0 },
  camp: { cx: 200, cy: 150, z: 0.8 }, mizpah: { cx: 200, cy: 150, z: 0.95 }, chiefs: { cx: 200, cy: 150, z: 1, say: 0, log: 0, low: 0 }, shut: { cx: 200, cy: 150, z: 1.1 },
};
export const BEATS = chain(START, [
  ['这时候有一个人站起来', 'ash', 8, { cx: 196, cy: 152, z: 1.1, x: 196 }],
  ['他作士师，作了二十三年', 'shamir', 8, { cx: 196, cy: 164, z: 1.35 }],
  ['二十三年，两句话就说完了', 'turn', 8, { cx: 200, cy: 134, z: 0.95, u: 1 }],
  ['他老了，死了，葬在沙密', 'grave', 7, { cx: 200, cy: 158, z: 1.25 }],
  ['下一个士师叫睚珥', 'sons', 7, { cx: 200, cy: 158, z: 1.2 }],
  ['三十个儿子，三十头驴驹', 'ride', 8, { cx: 210, cy: 162, z: 1.05 }],
  ['意思是睚珥的村庄', 'towns', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['路上的蹄声散了', 'hush', 7, { cx: 200, cy: 170, z: 1.4 }],
  ['屋里的架子上，东西慢慢多了', 'room', 8, { cx: 236, cy: 134, z: 1.6, n: 2 }],
  ['后来，亚兰的神来了', 'roomB', 9, { cx: 224, cy: 140, z: 1.3, n: 7 }],
  ['架子摆满了', 'roomB', 7, { cx: 262, cy: 118, z: 2.1, n: 7 }],
  ['响起了敲门的声音', 'roomC', 7, { cx: 130, cy: 160, z: 1.6, knock: 1 }],
  ['从西边来的是非利士人', 'both', 8, { cx: 200, cy: 156, z: 1, c: 1 }],
  ['谷子打下来，有人来拉走', 'take', 8, { cx: 206, cy: 162, z: 1.2 }],
  ['压碎了以色列人', 'bare', 7, { cx: 200, cy: 176, z: 1.5 }],
  ['后来亚扪人连约旦河也渡', 'cross', 8, { cx: 200, cy: 158, z: 1.1 }],
  ['他们对着架子求过多少回', 'roomD', 8, { cx: 214, cy: 150, z: 1.4, beg: 1 }],
  ['他们终于走到外面', 'cry', 8, { cx: 200, cy: 150, z: 1.1, up: 1 }],
  ['来的是耶和华的话', 'cry', 7, { cx: 200, cy: 124, z: 0.85, li: 1, up: 0.4 }],
  ['他把从前的事一件一件', 'past', 9, { cx: 200, cy: 150, z: 0.95, n: 4 }],
  ['可是你们离弃了我', 'cryB', 7, { cx: 200, cy: 154, z: 1.35, up: 0 }],
  ['你们去，向你们选的那些神', 'cryB', 7, { cx: 200, cy: 116, z: 0.8, li: 0 }],
  ['有人回头看了看屋里的架子', 'door', 8, { cx: 224, cy: 156, z: 1.6 }],
  ['他们没有争辩，也没有走开', 'beg', 8, { cx: 200, cy: 170, z: 1.5, up: 1 }],
  ['没有回答', 'beg', 5, { cx: 200, cy: 100, z: 0.72, up: 0.6 }],
  ['有一个人走回家', 'out', 8, { cx: 180, cy: 164, z: 1.4, x: 196 }],
  ['隔壁也搬了', 'out', 8, { cx: 200, cy: 152, z: 0.95, more: 1, x: 250 }],
  ['架子空了', 'empty', 7, { cx: 226, cy: 140, z: 1.5 }],
  ['再也受不了以色列人受的苦', 'mercy', 8, { cx: 200, cy: 136, z: 0.95, li: 1 }],
  ['可是亚扪人已经来了', 'camp', 7, { cx: 200, cy: 152, z: 0.95 }],
  ['以色列人也聚到了米斯巴', 'mizpah', 8, { cx: 200, cy: 158, z: 1.2 }],
  ['晚上，基列的首领们围着火坐', 'chiefs', 7, { cx: 200, cy: 164, z: 1.25 }],
  ['谁肯先出来和亚扪人打仗', 'chiefs', 7, { cx: 142, cy: 168, z: 1.8, say: 1 }],
  ['一块木头塌进火里', 'chiefs', 7, { cx: 200, cy: 200, z: 1.9, say: 0, log: 1, low: 1 }],
  ['他是被自己的兄弟关在门外的', 'shut', 9, { cx: 176, cy: 160, z: 1.3 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, beards(K, MORE)), { person, poly, limb, box, oval, glow, fade, put, lens, flat, sky, cam, tent, tree, bush, rock, ridge, wash, blaze, soldier, oil, house, sheep, donkey, jar, banner } = S;
  const veil = (a, c = '14,14,48') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(-1600, -900, 3800, 2400); } };
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  /** 远处走着的人，很小；c 衣服颜色 */
  const mini = (x, y, k, c, now, go = 1) => { const b = go ? Math.abs(Math.sin(now * 5 + x * 0.3)) * 1.2 * k : 0; for (const d of [-1, 1]) limb([[x + d * 2 * k, y - 5 * k], [x + d * 2 * k + (go ? Math.sin(now * 5 + x) * 2 * k * d : 0), y]], '#7a5238', 1.8 * k); box(x - 4 * k, y - 18 * k - b, 8 * k, 14 * k, c, 3 * k); oval(x, y - 21.5 * k - b, 3.4 * k, 3.8 * k, '#a26a44'); poly([[x - 4 * k, y - 21 * k - b], [x - 2 * k, y - 25.6 * k - b], [x + 3 * k, y - 25 * k - b], [x - k, y - 21 * k - b], [x - 4 * k, y - 16 * k - b]], '#3a2622'); };
  /** 骑驴的人，头朝右 */
  const rider = (who, x, y, k, now, o = {}) => { donkey(x, y, k * 1.1, now, { go: 1, c: '#a89a92' }); person(who, x - 2, y - 30 * k, { k: k * 0.88, sit: 1, seat: 12, breath: br(now, x), h1: [20, -36], ...o }); };
  /** 山坡上的石坟：洞口和滚石 */
  const tomb = (x, y, k, c = '#b09a84', d = '#947e6a') => put(x, y, k, () => { poly([[-76, 4], [-60, -46], [-20, -74], [26, -70], [62, -40], [80, 4]], c); poly([[26, -70], [62, -40], [80, 4], [40, 4]], d); box(-26, -38, 40, 42, '#3a2a30', 14); box(12, -36, 38, 38, '#cbb79c', 19); limb([[24, -28], [36, -10]], '#ae9880', 2); });
  /** 架子上的七个小像，都没有脸。i 第几个 */
  const IDOL = [
    () => { box(-6, -22, 12, 22, '#c9973f', 3); oval(0, -27, 5, 5.4, '#c9973f'); poly([[-6, -30], [0, -44], [6, -30]], '#a8742e'); limb([[6, -18], [13, -34]], '#c9973f', 3); limb([[13, -40], [13, -26]], '#e8cf9a', 2); },
    () => { poly([[-9, 0], [-5, -24], [5, -24], [9, 0]], '#b9684a'); oval(0, -28, 5, 5.6, '#b9684a'); limb([[-8, -16], [0, -13], [8, -16]], '#8f4a36', 3); limb([[-6, -34], [0, -37], [6, -34]], '#e8cf9a', 2.4); },
    () => { box(-14, -8, 28, 8, '#5f7f8a', 2); oval(0, -16, 13, 8, '#7a9aa6'); poly([[9, -20], [16, -30], [21, -25], [15, -14]], '#7a9aa6'); limb([[15, -29], [12, -37]], '#e8e0cc', 2.4); limb([[18, -28], [21, -36]], '#e8e0cc', 2.4); },
    () => { box(-7, -34, 14, 34, '#4a4454', 2); poly([[-7, -34], [0, -46], [7, -34]], '#4a4454'); limb([[-7, -24], [7, -24]], '#d9a24a', 2.4); limb([[-7, -12], [7, -12]], '#d9a24a', 2.4); },
    () => { oval(0, -13, 11, 13, '#8c3a44'); oval(0, -29, 6, 6.4, '#8c3a44'); limb([[-10, -14], [-16, -28]], '#8c3a44', 4); limb([[10, -14], [16, -28]], '#8c3a44', 4); box(-12, -3, 24, 4, '#5f2a32', 1); },
    () => { box(-8, -18, 16, 18, '#5a3a78', 3); oval(0, -23, 6, 6, '#5a3a78'); limb([[-5, -29], [-9, -38]], '#d9a24a', 2.6); limb([[5, -29], [9, -38]], '#d9a24a', 2.6); },
    () => { poly([[-10, 0], [-3, -8], [-7, -20], [0, -36], [8, -20], [4, -8], [11, 0]], '#3f8f93'); limb([[-5, -16], [5, -16]], '#e9d49a', 2); limb([[-4, -24], [4, -24]], '#e9d49a', 2); },
  ];
  const shelf = (x, y, n, k = 1) => put(x, y, k, () => { box(-6, 0, 182, 9, '#7a5238', 2); box(-6, 7, 182, 3, '#5a3a28'); for (const u of [10, 160]) poly([[u - 3, 9], [u + 5, 9], [u + 1, 26]], '#5a3a28'); for (let i = 0; i < 7; i++) { const a = cl(n - i); if (a > 0.02) put(14 + i * 24.5, 0 - (1 - a) * 26, 1, () => fade(a, IDOL[i])); } });
  const roomBack = (now, day) => { wash(day ? ['#a98468', '#b99475', '#c7a584'] : ['#3a2a3c', '#4f3842', '#634846']); lens2.v && lens(lens2.v, 1, () => { box(-1600, 238, 3600, 800, day ? '#8f6a50' : '#4a3438'); for (let k = -6; k < 11; k++) box(k * 120 - 40, -400, 12, 446, day ? '#8a644c' : '#46323a'); box(-1600, 36, 3600, 12, day ? '#7a563f' : '#3a2832'); for (let k = 0; k < 20; k++) box(-400 + RN[k] * 1100, 60 + RN[k + 40] * 160, 22, 4, 'rgba(70,40,30,.12)', 2); }); };
  const lens2 = { v: null };
  const room = ({ now, p }) => {
    const v = cam(p, now), d = p.day; lens2.v = v; roomBack(now, d > 0.5);
    lens(v, 1, () => {
      const kn = p.knock, jit = kn * (Math.sin(now * 9) > 0.55 ? 1.6 : 0); box(34, 112, 70, 128, '#5a3a28', 3); put(jit, 0, 1, () => { box(39, 117, 60, 123, '#8a5a3a', 2); for (let n = 1; n < 4; n++) limb([[39 + n * 15, 119], [39 + n * 15, 238]], '#6b4530', 1.8); box(39, 176, 60, 6, '#6b4530'); }); if (kn > 0.05) { glow(70, 238, 70, 0.4 * kn, '255,150,80'); limb([[42, 239], [97, 239]], `rgba(255,180,100,${0.8 * kn})`, 2.6); }
      shelf(178, 142, p.n); jar(330, 238, 1); jar(364, 240, 0.8, '#a8674a'); box(222, 214, 70, 26, '#7a5238', 3);
      if (d < 0.5) { oil(258, 214, 1, now); glow(258, 150, 150, 0.3, '255,190,110'); }
      const b = p.beg; if (kn > 0.05) { person('woman', 150, 246, { face: -1, breath: br(now) * 2, h1: [16, -58], h2: [12, -54], lean: -0.06 }); person('child', 176, 248, { face: -1, k: 0.6, breath: br(now, 1) }); }
      else if (b > 0.02) { person('man', 176, 248, { face: 1, sit: b, seat: 20, legs: 'front', lean: 0.2 * b, nod: -0.1, h1: [30, lerp(-50, -84, b) + Math.sin(now * 1.7) * 3], h2: [22, lerp(-46, -80, b)], breath: br(now) }); person('woman', 122, 250, { face: 1, sit: b, seat: 20, nod: 0.36, h1: [18, -52], h2: [16, -50], breath: br(now, 1) }); }
      else { person('man', 150, 246, { face: 1, breath: br(now), h1: [30, -84 + Math.sin(now * 1.5) * 2] }); person('woman', 104, 248, { face: 1, breath: br(now, 1), nod: -0.06 }); }
    });
  };
  const cry = ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#262b50', '#1f2444'] });
    lens(v, 1, () => { if (p.li > 0.02) S.above(200, 90, p.li, now); flat(226, '#35304a'); for (const [x, k] of [[-70, 1], [30, 0.8], [370, 0.9], [470, 1.1]]) house(x, 236, k, 0.25, '#5d587a', '#4a4666'); const u = p.up, w = Math.sin(now * 1.3) * 3;
      [['elder', 92], ['woman', 132], ['man', 176], ['child', 206], ['woman2', 238], ['servant', 280], ['brother2', 318]].forEach(([n, x], i) => person(n, x, 252 + (i % 2) * 9, { k: n === 'child' ? 0.58 : 0.97, face: i < 4 ? 1 : -1, sit: i % 3 === 0 ? 1 : 0, seat: 16, legs: 'front', nod: lerp(0.32, -0.3, Math.max(u, p.li * 0.6)), breath: br(now, i), h1: [lerp(13, 20, u), lerp(-44, -96, u) + w], h2: i % 2 ? [lerp(9, 6, u), lerp(-42, -92, u) - w] : null })); });
  };
  const heap = (x, y, n) => { const P = [[0, 0, 1.3], [26, 2, -1.2], [-24, 3, 1.5], [12, -9, -0.4], [-10, -10, 0.5], [40, 4, 1.4], [2, -20, 1.2]]; P.forEach(([u, w, r], i) => { const a = cl(n - i); if (a > 0.02) put(x + u, y + w - (1 - a) * 30, 0.95, () => fade(a, IDOL[i]), r * a); }); };

  return {
    room, roomB: room, roomC: room, roomD: room, cry, cryB: cry, beg: cry,
    /** 烧黑的城，一个人走出来 */
    ash({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [320, 100, 15], hills: ['#8f7684', '#7a6474'] }); lens(v, 1, () => { flat(226, '#6a5a5a'); for (const [x, y, w] of [[-120, 170, 90], [-10, 140, 60], [70, 184, 74], [270, 160, 66], [350, 130, 58], [430, 180, 110]]) { box(x, y, w, 236 - y, '#4a3c42'); for (let k = 0; k < w / 16; k++) box(x + k * 16, y - 6 - RN[k + (x & 7)] * 10, 10, 12, '#4a3c42'); box(x + w * 0.35, 200, 18, 36, '#2a2028'); } for (let n = 0; n < 9; n++) limb([[-60 + n * 60, 258], [-34 + n * 60, 250 + RN[n] * 8]], '#33282e', 4); for (let n = 0; n < 5; n++) { const u = mod(now * 0.09 + n / 5); oval(90 + n * 60 + Math.sin(u * 6) * 8, 190 - u * 90, 4 + u * 9, 4 + u * 9, `rgba(120,104,110,${0.24 * (1 - u)})`); } [['elder', 320], ['woman', 354], ['child', 380]].forEach(([w, x], i) => person(w, x, 254 + i * 2, { face: -1, k: w === 'child' ? 0.58 : 0.95, breath: br(now, i), nod: 0.14 })); const go = p.x < 192; person('tola', p.x, 258, { face: 1, step: go ? p.x * 0.12 : null, breath: br(now), h1: go ? null : [30, -58] }); }); },
    /** 沙密：树下坐着的士师 */
    shamir({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [90, 34, 13], hills: ['#93a884', '#7f9a70'] }); lens(v, 0.6, () => { ridge(200, 24, '#a3ab70', 0.012, 2); for (const [x, y, k] of [[40, 190, 0.5], [78, 194, 0.42], [330, 188, 0.5], [366, 193, 0.42]]) house(x, y, k); }); lens(v, 1, () => { flat(226, '#b9ab66'); tree(250, 238, 1.9, '#6f9058', '#5b7a48'); rock(230, 250, 1.2); person('tola', 228, 252, { face: -1, sit: 1, seat: 20, breath: br(now), h1: [26, -56 + Math.sin(now * 2) * 3] }); person('man', 150, 254, { face: 1, breath: br(now, 1), nod: 0.08 }); person('woman2', 108, 256, { face: 1, breath: br(now, 2), h1: [18, -56] }); person('servant', 306, 256, { face: -1, breath: br(now, 3) }); }); },
    /** 同一块田，太阳一个接一个走过去 */
    turn({ now, p }) { const v = cam(p, now), q = mod(now * 0.22); sky(q < 0.5 ? 'day' : 'dusk', v, now, { sun: null, hills: ['#93a884', '#7f9a70'] }); lens(v, 0.4, () => { for (let n = 0; n < 3; n++) { const u = mod(now * 0.11 + n / 3), x = -60 + u * 520, y = 150 - Math.sin(u * Math.PI) * 120; glow(x, y, 80, 0.5, '255,240,190'); oval(x, y, 13, 13, n % 2 ? '#fff1c4' : '#f4e6c8'); } }); lens(v, 1, () => { flat(222, '#a8935c'); const u = mod(now * 0.16), c = u < 0.5 ? u * 2 : 1; S.wheat(-460, 860, 240, 10 + 34 * c, now); S.wheat(-460, 860, 262, 12 + 40 * c, now + 1); house(320, 226, 0.9); tree(70, 230, 1.2, c > 0.5 ? '#b99a4a' : '#7a9a58', c > 0.5 ? '#9c7f3a' : '#648248'); person('man', 196, 272, { face: 1, step: now * 3, lean: 0.14, h1: [24, -50] }); }); },
    /** 陀拉的坟，田又绿了 */
    grave({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [320, 130, 15], hills: ['#8a6478', '#6d5068'] }); lens(v, 1, () => { flat(230, '#7f9058'); tomb(200, 244, 1.15); S.wheat(-460, 70, 254, 24, now); S.wheat(340, 860, 254, 24, now); person('man', 96, 256, { face: 1, nod: 0.3, breath: br(now), h1: [14, -46], h2: [16, -44] }); person('woman', 318, 256, { face: -1, nod: 0.3, breath: br(now, 1), h1: [14, -46], h2: [16, -44] }); person('child', 344, 258, { k: 0.58, face: -1, nod: 0.1, breath: br(now, 2) }); }); },
    /** 睚珥和他的儿子们 */
    sons({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [310, 36, 14], hills: ['#a5b295', '#8fa37c'] }); lens(v, 1, () => { flat(226, '#bfa96c'); box(214, 96, 230, 146, '#d9bf95'); box(206, 86, 246, 13, '#bb9d70', 2); box(286, 150, 46, 92, '#5a3a28'); box(360, 130, 32, 30, '#5a3a28', 2); const T = ['brother', 'man', 'servant', 'brother2', 'sailor2', 'joshua', 'reuben']; for (let n = 0; n < 9; n++) { const x = -10 + n * 26; mini(x, 238, 1.5, COAT[n % 5], now, 0); } T.forEach((w, i) => person(w, 14 + i * 36, 254 + (i % 2) * 8, { k: 0.9, face: 1, breath: br(now, i), h1: i % 3 === 1 ? [18, -78] : null })); person('jair', 296, 256, { face: -1, breath: br(now), h1: [26, -74 + Math.sin(now * 2) * 3] }); }); },
    /** 一长串驴 */
    ride({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 90, 15], hills: ['#a08a98', '#8a8a78'] }); lens(v, 0.7, () => { ridge(208, 14, '#a59a70', 0.012, 2); for (let n = 0; n < 12; n++) { const x = -200 + n * 54 + mod(now * 9, 54), y = 216; donkey(x, y, 0.36, now + n, { go: 1 }); mini(x, y - 8, 0.62, COAT[n % 5], now, 0); } }); lens(v, 1, () => { flat(228, '#b9a066'); poly([[-1500, 244], [1900, 240], [1900, 280], [-1500, 284]], '#d9c08a'); ['joshua', 'brother', 'servant', 'man', 'brother2', 'sailor2', 'reuben'].forEach((w, i) => { const x = -150 + i * 88 + Math.sin(now * 0.8 + i) * 5; rider(w, x, 266 + (i % 2) * 5, 0.95, now + i); }); S.dust(272, now * 3, 0.16); }); },
    /** 三十座城，一座座小小的 */
    towns({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 130, 16], hills: ['#8a6a78', '#74586a'] }); lens(v, 1, () => { for (let r = 0; r < 4; r++) { ridge(196 + r * 24, 11, ['#8f7a62', '#a08762', '#ab9060', '#b89b62'][r], 0.016, r * 2.3); for (let n = 0; n < 6; n++) { const x = -110 + n * 118 + (r % 2) * 58 + RN[r * 6 + n] * 18, y = 198 + r * 24; tree(x - 20, y + 1, 0.2 + r * 0.05, '#6f7f58', '#5b6a48'); house(x, y, 0.3 + r * 0.07, 0.9, '#d9bf95', '#b89b70'); house(x + 17 + r * 3, y + 2, 0.24 + r * 0.06, 0.6, '#cdb083', '#ab8c60'); } } }); },
    /** 睚珥死了，路上只剩蹄印 */
    hush({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#7a5a70', '#644860'] }); lens(v, 1, () => { flat(222, '#8f7456'); tomb(330, 236, 0.7, '#a08a7c', '#84705f'); poly([[-1500, 250], [1900, 236], [1900, 270], [-1500, 298]], '#b0966c'); for (let n = 0; n < 16; n++) for (const d of [-3, 3]) oval(-60 + n * 32 + d, 264 - n * 0.7 + (n % 2) * 8, 2.4, 1.6, '#8a7048'); donkey(150, 262, 1.05, now, { c: '#a89a92' }); limb([[188, 226], [196, 262]], '#d9c49a', 1.8); rock(200, 264, 0.6); }); },
    /** 西边一群，东边一群 */
    both({ now, p }) { const v = cam(p, now), c = p.c; sky('storm', v, now, { hills: ['#4a4a5c', '#3f3f50'] }); lens(v, 1, () => { flat(222, '#7a6a52'); for (const [x, k] of [[160, 0.9], [205, 1.1], [250, 0.85]]) house(x, 236, k, 0.5, '#a89078', '#8c765f'); for (let r = 0; r < 3; r++) for (let n = 0; n < 14; n++) { const b = Math.abs(Math.sin(now * 5 + n + r)) * 1.6, o = lerp(150, 0, c); soldier(104 - n * 17 - r * 7 - o, 238 + r * 9 - b, 1.6 + r * 0.16, '#3f8f93', '#9a623f'); soldier(300 + n * 17 + r * 7 + o, 238 + r * 9 - b, 1.6 + r * 0.16, '#5a3a78', '#a0653f'); } banner(70 - lerp(150, 0, c), 238, 84, '#c2563a', now); banner(338 + lerp(150, 0, c), 238, 84, '#8a6aa8', now, -1); for (const [w, x, f] of [['phil', 58, 1], ['phil', 12, 1], ['ammon', 346, -1], ['ammon', 392, -1]]) person(w, x + (f > 0 ? -1 : 1) * lerp(150, 0, c), 276, { face: f, step: now * 5 + x, h1: [18, -56] }); }); },
    /** 谷子和牛被带走 */
    take({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [80, 36, 13], hills: ['#b0a07c', '#9c8b68'] }); lens(v, 1, () => { flat(224, '#c9ae70'); house(18, 238, 1.05); poly([[96, 256], [118, 238], [150, 236], [172, 256]], '#e6c56a'); for (let n = 0; n < 9; n++) limb([[104 + n * 7, 254], [108 + n * 7, 242]], '#c99f42', 1.6); person('man', 74, 258, { face: 1, breath: br(now), nod: 0.24, h1: [12, -40] }); person('woman', 42, 260, { face: 1, breath: br(now, 1), nod: 0.2, h1: [16, -58] }); donkey(238, 262, 1.1, now, { go: 1, load: 1 }); for (const [x, y] of [[226, 212], [244, 210], [234, 200]]) oval(x, y, 12, 9, '#c9a878'); person('ammon', 292, 262, { face: 1, step: now * 4, h1: [-20, -44] }); put(350, 264, 1.05, () => { const b = Math.sin(now * 4) * 2; for (const [u, d] of [[-16, 0], [-8, 1], [12, 1], [19, 0]]) limb([[u, -20], [u + (d ? b : -b), 0]], '#7a4a34', 5); oval(0, -28, 25, 13, '#a8683f'); poly([[16, -36], [30, -46], [40, -40], [38, -30], [22, -24]], '#a8683f'); limb([[31, -46], [27, -54]], '#ead9b8', 2.6); limb([[-24, -32], [-30, -14]], '#7a4a34', 2.4); }); limb([[388, 226], [410, 220]], '#d9c49a', 2); person('ammon', 424, 262, { face: 1, step: now * 4 + 1, h1: [-14, -40] }); }); },
    /** 空了的罐子，一家人坐着 */
    bare({ now, p }) { const v = cam(p, now); wash(['#3a2a3c', '#4f3842', '#634846']); lens(v, 1, () => { box(-1600, 238, 3600, 800, '#4a3438'); for (let k = -6; k < 11; k++) box(k * 120 - 40, -400, 12, 446, '#46323a'); box(-1600, 36, 3600, 12, '#3a2832'); glow(206, 236, 130, 0.3, '255,170,100'); oil(206, 250, 0.9, now, 0.4); put(270, 254, 1, () => jar(0, 0, 0.95), 1.35); oval(262, 258, 7, 2.6, '#2a1c24'); person('woman', 142, 256, { face: 1, sit: 1, seat: 12, legs: 'cross', nod: 0.34, breath: br(now), h1: [24, -34], h2: [18, -36] }); person('child', 172, 260, { k: 0.58, face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.4, breath: br(now, 1) }); person('man', 246, 258, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.46, breath: br(now, 2), h1: [18, -58], h2: [14, -56] }); person('elder', 96, 256, { face: 1, sit: 1, seat: 12, legs: 'cross', nod: 0.4, breath: br(now, 3) }); }); },
    /** 渡过约旦河 */
    cross({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 140, 15], hills: ['#7a5068', '#643f58'] }); lens(v, 1, () => { flat(214, '#7a6a54'); poly([[-1500, 236], [1900, 230], [1900, 1100], [-1500, 1100]], '#4a7f94'); for (let r = 0; r < 2; r++) for (let n = 0; n < 18; n++) soldier(-60 + n * 28 + r * 12 - mod(now * 5, 28), 236 + r * 8, 1.6, '#5a3a78', '#a0653f'); [30, 92, 158, 226, 292, 352].forEach((x, i) => { const y = 272 + (i % 2) * 8; person('ammon', x, y, { face: -1, step: now * 3.4 + i, lean: 0.1, h1: [18, -76], h2: [-10, -50] }); limb([[x - 18, y - 20], [x - 22, y - 128]], '#d8b777', 3); poly([[x - 26, y - 126], [x - 22, y - 142], [x - 18, y - 126]], '#cfd6da'); }); poly([[-1500, 262], [400, 258], [1900, 262], [1900, 1100], [-1500, 1100]], 'rgba(62,118,140,.94)'); for (let n = 0; n < 26; n++) { const x = -260 + n * 32 + Math.sin(now + n) * 6, y = 264 + (n % 4) * 8; limb([[x, y], [x + 18, y]], 'rgba(226,240,240,.5)', 1.8); } }); },
    /** 从前一回一回得救 */
    past({ now, p }) { const v = cam(p, now), n0 = p.n; sky('dawn', v, now, { sun: null, hills: ['#a0788a', '#8a6a78'] }); lens(v, 1, () => { S.above(200, 60, 0.7, now); flat(224, '#a8876a'); poly([[-1500, 262], [1900, 240], [1900, 266], [-1500, 296]], '#e0c08e'); [['#d9b46a', 34], ['#6f8a5a', 120], ['#5a3a78', 206], ['#3f8f93', 292]].forEach(([c, x], i) => { const a = cl(n0 - i), r = 1.35 * ramp(a, 0.2, 1); put(x + 24, 238 - i * 2, 1, () => { limb([[0, 0], [0, -92]], '#8a5a34', 3); poly([[0, -92], [32, -84], [28, -62], [0, -66]], c); }, r); for (let k = 0; k < 3; k++) put(x + k * 16, 240 - i * 2, 1, () => { limb([[0, 0], [0, -54]], '#d8b777', 2); poly([[-3, -54], [0, -64], [3, -54]], '#cfd6da'); }, r * (k % 2 ? 0.95 : 1.05)); }); for (let n = 0; n < 16; n++) mini(-120 + n * 33 + mod(now * 12, 33), 280 - n * 1.1, 1.5, COAT[n % 5], now, 1); }); },
    /** 从门外回头看架子 */
    door({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#262b50', '#1f2444'] }); lens(v, 1, () => { flat(236, '#35304a'); box(138, 66, 700, 176, '#5d587a'); box(128, 54, 720, 15, '#4a4666', 2); box(168, 104, 130, 138, '#2a1c2a'); box(174, 110, 118, 132, '#6b4a48'); glow(234, 200, 90, 0.5, '255,190,110'); put(182, 172, 0.6, () => shelf(0, 0, 7)); box(206, 218, 50, 22, '#5a3a30', 2); oil(232, 218, 0.8, now); poly([[174, 242], [292, 242], [324, 270], [140, 270]], 'rgba(255,200,130,.22)'); person('man', 138, 262, { face: 1, breath: br(now), nod: 0.06 }); person('woman', 98, 264, { face: 1, breath: br(now, 1), h1: [14, -60] }); person('servant', 328, 264, { face: -1, breath: br(now, 2) }); }); },
    /** 把神像搬出去 */
    out({ now, p }) { const v = cam(p, now), m = p.more; sky('dawn', v, now, { sun: [330, 110, 15], hills: ['#a0788a', '#8a6a78'] }); lens(v, 1, () => { flat(230, '#a88f6c'); for (const [x, w] of [[-190, 120], [-40, 150], [392, 130], [540, 130]]) { box(x, 96, w, 146, '#cdb08a'); box(x - 7, 86, w + 14, 13, '#ab8d64', 2); box(x + w * 0.5, 156, 42, 86, '#3a2830'); } heap(296, 262, 1 + 6 * m); const go = p.x < 246 && m < 0.98; person('man', p.x, 258, { face: 1, step: go ? p.x * 0.12 : null, lean: 0.06, breath: br(now), h1: m > 0.96 ? [26, -44] : [22, -56], h2: m > 0.96 ? null : [18, -46] }); if (m < 0.9) put(p.x + 22, 210, 0.9, IDOL[0], 0.2); if (m > 0.02) { const q = m; [['woman', -30, 128, 1, 5], ['servant', 470, 356, -1, 6], ['brother2', -90, 74, 1, 1]].forEach(([w, a, b, f, i]) => { const x = lerp(a, b, q); person(w, x, 264, { face: f, step: q < 0.98 ? x * 0.12 : null, h1: [22, -56], h2: [18, -46], breath: br(now, i) }); put(x + 22 * f, 216, 0.85, IDOL[i], 0.2 * f); }); } }); },
    /** 空架子 */
    empty({ now, p }) { const v = cam(p, now); lens2.v = v; roomBack(now, 1); lens(v, 1, () => { box(34, 112, 70, 128, '#5a3a28', 3); box(39, 117, 60, 123, '#cfe0e0'); poly([[39, 240], [99, 240], [210, 300], [60, 300]], 'rgba(255,244,210,.35)'); shelf(178, 142, 0); for (let i = 0; i < 7; i++) oval(192 + i * 24.5, 143, 7, 1.6, 'rgba(240,214,170,.6)'); for (let n = 0; n < 9; n++) { const u = mod(now * 0.05 + RN[n]); oval(110 + n * 26, 130 + u * 100, 1.1, 1.1, 'rgba(255,240,200,.7)'); } jar(330, 238, 1); jar(364, 240, 0.8, '#a8674a'); person('woman', 150, 248, { face: 1, breath: br(now), h1: [32, -88 + Math.sin(now * 2) * 2, 0] }); }); },
    /** 祭坛边的人，天上的光回来了 */
    mercy({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#a0788a', '#8a6a78'] }); lens(v, 1, () => { if (p.li > 0.02) S.above(200, 60, p.li, now); flat(226, '#a88f6c'); S.altar(200, 250, 1, now, 30); [['elder', 60, 1], ['woman', 100, 1], ['man', 142, 1], ['servant', 262, -1], ['woman2', 304, -1], ['child', 336, -1], ['brother2', 368, -1]].forEach(([w, x, f], i) => person(w, x, 256 + (i % 2) * 7, { face: f, k: w === 'child' ? 0.58 : 0.96, sit: i % 2 ? 0 : 1, seat: 16, legs: 'front', nod: 0.28 - 0.4 * p.li, breath: br(now, i), h1: [14, -50], h2: [16, -48] })); }); },
    /** 亚扪人的营 */
    camp({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 140, 16], hills: ['#7a4a60', '#633a52'] }); lens(v, 1, () => { for (let r = 0; r < 4; r++) { ridge(200 + r * 18, 7, ['#7f5f58', '#8a6858', '#967256', '#a27c58'][r], 0.012, r); for (let n = 0; n < 13; n++) tent(-190 + n * 62 + (r % 2) * 28, 204 + r * 18, 0.26 + r * 0.12, 0.5, '#6d4f8a', '#533a6c'); } for (let n = 0; n < 14; n++) soldier(-60 + n * 40, 268, 1.9, '#5a3a78', '#a0653f'); [['ammon', 84, 1], ['ammon', 300, -1]].forEach(([w, x, f]) => { person(w, x, 278, { face: f, breath: br(now, x), h1: [16, -56] }); limb([[x + 16 * f, 278], [x + 16 * f, 158]], '#d8b777', 3); }); blaze(196, 272, 30, 36, now); banner(230, 262, 96, '#8a6aa8', now); }); },
    /** 米斯巴：磨刀、扎绳子 */
    mizpah({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 140, 15], hills: ['#8a6478', '#6d5068'] }); lens(v, 1, () => { flat(222, '#8f7a56'); for (const [x, k] of [[-60, 1], [40, 1.25], [350, 1.3], [470, 1]]) tent(x, 238, k, 0.2, '#b09a78', '#927d5e'); const q = Math.sin(now * 5) * 5; person('man', 128, 260, { sit: 1, seat: 14, legs: 'cross', nod: 0.24, h1: [32 + q, -36], h2: [24, -32], breath: br(now) }); limb([[148 + q, 226], [188 + q, 220]], '#cfd6da', 4); oval(160, 236, 12, 5, '#8c8078'); person('servant', 272, 262, { face: -1, lean: 0.3, h1: [26, -26], h2: [20, -30], breath: br(now, 1) }); limb([[246, 234], [300, 190]], '#d9c49a', 2); person('brother2', 206, 256, { face: 1, breath: br(now, 2), h1: [14, -60] }); person('sailor2', 326, 264, { face: -1, breath: br(now, 3), h1: [14, -44] }); person('elder', 76, 258, { face: 1, breath: br(now, 4) }); }); },
    /** 首领们围着火 */
    chiefs({ now, p }) { const v = cam(p, now), l = p.low, s = p.say; sky('night', v, now, { sun: [330, 20, 10], hills: ['#232a50', '#1c2242'] }); lens(v, 1, () => { flat(226, '#3a3448'); tent(20, 236, 1.05, 0.2); tent(390, 236, 1.05, 0.2); glow(200, 240, 210, 0.45, '255,160,80'); blaze(200, 256, 38, lerp(46, 30, p.log), now); limb([[180, 258], [220, 252]], '#5a3a2a', 6); put(lerp(206, 224, p.log), lerp(236, 257, p.log), 1, () => limb([[-20, 0], [20, 0]], '#6b4530', 6), lerp(-0.9, -0.05, p.log)); if (p.log > 0.05) for (let n = 0; n < 14; n++) { const u = mod(now * 0.5 + RN[n]); oval(188 + RN[n + 7] * 40 + Math.sin(u * 8) * 6, 244 - u * 90, 1.6 * (1 - u), 1.6 * (1 - u), '#ffc27a'); } [['e2', 96, 1], ['man', 138, 1], ['e1', 262, -1], ['servant', 306, -1], ['jairson', 348, -1], ['brother2', 56, 1]].forEach(([w, x, f], i) => person(w === 'jairson' ? 'man2' : w, x, 258 + (i % 2) * 6, { face: f, sit: 1, seat: 12, legs: 'cross', nod: lerp(i % 2 ? 0.02 : -0.06, 0.42, l), breath: br(now, i), h1: w === 'man' && s > 0.05 ? [lerp(14, 34, s), lerp(-40, -72, s) + Math.sin(now * 2.6) * 3] : [18, -34] })); }); },
    /** 第 11 章的那扇门：门关着，一个人往外走 */
    shut({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 140, 16], hills: ['#8a5570', '#6d4560'] }); lens(v, 1, () => { flat(236, '#a8866a'); box(-300, 78, 370, 164, '#cfb18a'); box(-310, 68, 388, 13, '#ad8e66', 2); box(8, 122, 56, 120, '#8a5836'); for (let n = 1; n < 4; n++) limb([[8 + n * 14, 124], [8 + n * 14, 240]], '#6d4327', 1.8); box(2, 112, 68, 11, '#8a5f3c', 2); oval(56, 184, 2.8, 2.8, '#e8cf9a'); poly([[6, 245], [70, 245], [1900, 300], [1900, 262]], '#c9a580'); const x = 190 + Math.sin(now * 0.5) * 3; person('jephthah', x, 262, { face: 1, step: now * 3.6, nod: 0.24, lean: 0.06 }); limb([[x + 8, 212], [x - 18, 194]], '#8a5a34', 3); oval(x - 22, 192, 10, 8, '#c9a878'); }); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
