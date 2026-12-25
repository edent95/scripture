// 《列王纪下》第 17 章，「讲成故事」的写法：北边的以色列国没有了，满城的人被带走；队伍里的一个祭司后来被叫回来，教住进空屋子的人敬畏上帝。
// 人是平涂的（people.js），布景在 kings-stage.js；上帝只用上面来的光。人被杀、被烧的事不画：只画空了的宝座、关上的门、熄掉的火。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { ASSYRIANS, assyria } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
const MORE = {
  ...KINGS_FOLK, ...ASSYRIANS,
  hoshea: Q('jeroboam', { hair: '#5a3a2a', beard: '#5a3a2a', cloth: '#8a7a3a', top: '#8a7a3a', shade: '#6b5e2a', sash: '#a02f5f' }),
  levite: Q('eli', { hair: '#4a3a30', beard: '#4a3a30', cloth: '#e6dfca', top: '#e6dfca', shade: '#c0b795', sash: '#4f7f8f', wrap: '#f1ead8', band: '#4f7f8f' }),
  leviteold: Q('eli', { cloth: '#e6dfca', top: '#e6dfca', shade: '#c0b795', sash: '#4f7f8f', wrap: '#f1ead8', band: '#4f7f8f' }),
  babman: Q('man', { cloth: '#b5653a', top: '#b5653a', shade: '#8f4c2a', sash: '#3f5f8f', turban: '#3f5f8f' }),
  babwoman: Q('woman', { cloth: '#3f8576', top: '#3f8576', shade: '#2f675b', sash: '#f0c46a', wrap: '#e6b46a', band: '#2f675b' }),
  babchild: Q('child', { cloth: '#8f6fa8', top: '#8f6fa8', shade: '#705487', sash: '#f0c46a' }),
  seer: Q('elijah', { cloth: '#7a6f8f', top: '#7a6f8f', shade: '#5d5470' }),
};
const BASE = {
  yard: { carts: 1 }, hall: {}, jail: {}, siege: { night: 1, ring: 1, lit: 0.5, ruin: 0 }, top: { n: 7 }, road: { city: 1, dusk: 0 }, empty: { gone: 1 },
  exodus: { beam: 0 }, grove: { many: 0, night: 0 }, smokes: {}, street: { up: 0 }, stars: {}, valley: { out: 0 }, line: {}, jeru: {}, river: { bag: 0 },
  house: { bowl: 0, night: 0, idol: 0, shut: 0 }, lions: {}, assyr: {}, back: {}, bethel: { late: 0, dusk: 0, nodding: 0 }, shrines: { on: 0 }, tablets: {}, south: {},
};
const COURTY = 240, sitG = { sit: 1, seat: 9, legs: 'cross' };
const { BEATS, START, paint } = storyboard(BASE, [
  ['他在撒玛利亚看人装车', 'yard', 7, { cx: 150, cy: 150, z: 1.1, cast: { hoshea: { x: 206, y: 222, f: -1 }, porter: { w: 'servant', x: 92, from: 150, t: 3, f: -1, h1: [26, -56], h2: [22, -50], carry: 1 }, porter2: { w: 'northguard', x: 286, f: -1 } } }],
  ['车上的东西不是给他的', 'yard', 7, { cx: 78, cy: 184, z: 2.0, cast: { hoshea: { x: 206, y: 222, f: -1 }, porter: { x: 104, f: -1, h1: [24, -44], h2: [18, -44] } } }],
  ['亚述王撒缦以色带兵来过', 'hall', 7, { cx: 190, cy: 150, z: 1.0, cast: { hoshea: { x: 226, f: -1, bow: 1, d: 0.4 }, shalmaneser: { x: 118, f: 1, h1: [30, -66] }, g1: { w: 'assyrian', x: 62, f: 1 }, g2: { w: 'assyrian', x: 24, f: 1 } } }],
  ['把使者叫到跟前，把门关上', 'hall', 7, { cx: 236, cy: 150, z: 1.55, night: 1, cast: { hoshea: { x: 262, f: -1, h1: [30, -64], lean: 0.12 }, runner: { w: 'servant', x: 206, f: 1, nod: 0.2 } } }, true],
  ['那一年，车没有出发', 'yard', 7, { cx: 110, cy: 160, z: 1.2, dusk: 1, cast: { porter: { w: 'servant', x: 116, f: 1, sit: 1, seat: 22 } } }, true],
  ['亚述王发现了', 'jail', 7, { cx: 200, cy: 160, z: 1.35, cast: { hoshea: { w: 'hoshea2', x: 214, f: -1, sit: 1, seat: 24, lean: 0.35, nod: 0.45, h1: [26, -30], h2: [24, -28] } } }],
  ['宝座空了', 'hall', 7, { cx: 268, cy: 160, z: 1.35, dusk: 1 }, true],
  ['亚述的军队走遍了全国', 'siege', 8, { cx: 200, cy: 134, z: 0.95, ring: 0.5 }],
  ['城外的营火，一圈都是', 'top', 7, { cx: 196, cy: 172, z: 1.25, n: 7 }],
  ['上去看的人少了', 'top', 6, { cx: 224, cy: 182, z: 1.55, n: 2 }],
  ['到了第三年，城破了', 'siege', 7, { cx: 208, cy: 118, z: 1.3, night: 0, ruin: 1, lit: 0 }],
  ['老人，女人，抱着孩子的', 'road', 8, { cx: 200, cy: 148, z: 0.95 }],
  ['走到山坡上，他回头看了一眼', 'road', 7, { cx: 210, cy: 164, z: 1.7, cast: { priest: { w: 'levite', x: 236, f: -1, nod: 0.1 } } }],
  ['满城的门都开着', 'empty', 7, { cx: 260, cy: 165, z: 1.25 }],
  ['走到一条河边', 'river', 7, { cx: 200, cy: 140, z: 0.85, cast: { priest: { w: 'levite', x: 214, from: 20, t: 5, f: 1 }, a: { w: 'elder', x: 50, from: -60, t: 5 }, b: { w: 'woman', x: 10, from: -110, t: 5 } } }],
  ['他心里想的，大概也是这些', 'river', 7, { cx: 226, cy: 184, z: 1.8, bag: 1, cast: { priest: { x: 214, sit: 1, seat: 12, lean: 0.2, nod: 0.3 } } }],
  ['他们的祖先在埃及做奴隶', 'exodus', 8, { cx: 210, cy: 140, z: 0.95, beam: 1 }],
  ['有了自己的地，他们却去', 'grove', 7, { cx: 206, cy: 140, z: 0.92, many: 1, cast: { a: { w: 'man', x: 150, f: 1, bow: 1 }, b: { w: 'woman', x: 104, f: 1, bow: 1 }, c: { w: 'elder', x: 330, f: -1, h1: [26, -76], h2: [22, -80] }, d: { w: 'man2', x: 58, f: 1, from: -30 } } }, true],
  ['耶和华差来一个先知', 'street', 7, { cx: 170, cy: 150, z: 1.15, cast: { seer: { x: 130, from: -20, t: 4, f: 1 }, a: { w: 'man', x: 250, f: -1 }, b: { w: 'woman', x: 216, f: -1 }, c: { w: 'man2', x: 300, f: -1 } } }],
  ['街上的人听见了，照样上山', 'street', 7, { cx: 180, cy: 146, z: 0.95, cast: { seer: { x: -90, t: 11 }, a: { x: 430, t: 11 }, b: { x: 390, t: 11 }, c: { x: 480, t: 11 } } }],
  ['最黑的一件事', 'valley', 8, { cx: 200, cy: 140, z: 1.0, out: 1 }],
  ['数过一个又一个王', 'line', 8, { cx: 40, cy: 150, z: 1.1 }],
  ['只剩下犹大一个支派', 'jeru', 7, { cx: 200, cy: 130, z: 1.0 }],
  ['押队的兵喊他们起来', 'river', 7, { cx: 190, cy: 150, z: 1.05, dusk: 1, cast: { priest: { w: 'levite', x: 262, from: 214, t: 7, f: 1 }, a: { w: 'elder', x: 150, from: 50, t: 7 }, b: { w: 'woman', x: 104, from: 10, t: 7 } } }, true],
  ['撒玛利亚的空屋子，没有空很久', 'empty', 7, { cx: 230, cy: 150, z: 1.0, gone: 0, cast: { m: { w: 'babman', x: 256, from: 40, t: 6, f: 1 }, w: { w: 'babwoman', x: 214, from: 0, t: 6 }, c: { w: 'babchild', x: 180, from: -34, t: 6, k: 0.62 } } }, true],
  ['有一家人推开一扇门', 'house', 7, { cx: 130, cy: 160, z: 1.15, cast: { m: { w: 'babman', x: 56, from: 24, t: 2.4 } } }],
  ['女人把碗捡起来', 'house', 7, { cx: 206, cy: 160, z: 1.75, bowl: 1, cast: { w: { w: 'babwoman', x: 220, f: 1, h1: [22, -88], h2: [16, -80] }, m: { w: 'babman', x: 96, f: 1 }, c: { w: 'babchild', x: 262, f: -1, k: 0.62 } } }],
  ['到了夜里，外面有声音', 'house', 7, { cx: 130, cy: 164, z: 1.3, night: 1, shut: 1, bowl: 1, cast: { m: { w: 'babman', x: 84, f: -1, h1: [30, -56], h2: [28, -70] }, w: { w: 'babwoman', x: 186, f: -1, sit: 1, seat: 9 }, c: { w: 'babchild', x: 168, f: -1, k: 0.62, sit: 1, seat: 9 } } }, true],
  ['是狮子', 'lions', 8, { cx: 200, cy: 156, z: 1.05 }],
  ['有人赶去告诉亚述王', 'assyr', 7, { cx: 200, cy: 150, z: 1.05, cast: { shalmaneser: { x: 318, y: 222, f: -1, sit: 1, seat: 30 }, r: { w: 'servant', x: 192, from: 40, t: 2.2, f: 1, lean: 0.4, h1: [30, -44] }, g: { w: 'assyrian', x: 98, f: 1 } } }],
  ['亚述王下令，在掳来的祭司里', 'assyr', 6, { cx: 286, cy: 146, z: 1.7, cast: { shalmaneser: { x: 318, y: 222, h1: [36, -74] } } }],
  ['叫到的，就是坐在河边的那一个', 'river', 7, { cx: 190, cy: 166, z: 1.4, bag: 1, cast: { priest: { w: 'levite', x: 214, f: -1, sit: 1, seat: 12 }, g: { w: 'assyrian', x: 120, from: -10, t: 3, f: 1, h1: [34, -66] } } }, true],
  ['来的时候，路上全是人', 'back', 9, { cx: 200, cy: 150, z: 0.9, cast: { priest: { w: 'levite', x: 200, f: -1, go: 1, pace: 4 } } }],
  ['他在伯特利住了下来', 'bethel', 7, { cx: 200, cy: 146, z: 0.95, cast: { priest: { w: 'levite', x: 252, from: 400, t: 4, f: -1 } } }],
  ['院子里坐满了人', 'bethel', 7, { cx: 190, cy: 166, z: 1.5, cast: { priest: { w: 'levite', x: 252, f: -1, h1: [26, -72], h2: [18, -58] } } }],
  ['他们听了，也点头', 'bethel', 6, { cx: 118, cy: 190, z: 2.0, nodding: 1 }],
  ['架子上摆的是另外一个', 'house', 7, { cx: 206, cy: 142, z: 1.9, idol: 1, night: 0, bowl: 1, cast: { m: { w: 'babman', x: 168, f: 1, h1: [24, -84], h2: [20, -84] } } }, true],
  ['从前以色列人留在山上的那些庙', 'shrines', 8, { cx: 200, cy: 136, z: 1.0, on: 1 }],
  ['祭司从一家门口走过', 'house', 8, { cx: 124, cy: 158, z: 1.2, idol: 1, dusk: 1, bowl: 1, cast: { priest: { w: 'levite', x: 34, f: 1, y: 236, k: 0.96 }, m: { w: 'babman', x: 190, f: 1, bow: 1 } } }, true],
  ['那份约，说得清清楚楚', 'tablets', 8, { cx: 200, cy: 144, z: 1.1 }],
  ['领他们从埃及出来的那一位', 'exodus', 8, { cx: 250, cy: 156, z: 1.35, beam: 1 }, true],
  ['以色列人没有听。新来的人', 'shrines', 7, { cx: 150, cy: 150, z: 1.5, on: 1 }, true],
  ['一年又一年过去', 'bethel', 7, { cx: 150, cy: 160, z: 1.2, late: 1, cast: { priest: { w: 'leviteold', x: 270, f: -1, sit: 1, seat: 24 } } }, true],
  ['天黑了，祭司把灯点上', 'bethel', 7, { cx: 262, cy: 178, z: 1.9, late: 2, dusk: 1, cast: { priest: { w: 'leviteold', x: 270, f: -1, sit: 1, seat: 24, nod: 0.3, h1: [28, -38] } } }, true],
  ['往南，隔着几道山', 'south', 8, { cx: 200, cy: 130, z: 0.95 }],
  ['那里的王很年轻', 'top', 8, { cx: 210, cy: 158, z: 1.7, n: 0, calm: 1, cast: { hezekiah: { x: 206, f: 1 } } }, true],
]);
export { BEATS };

const fr = (x) => ((x % 1) + 1) % 1;
const sets = (K) => {
  const S = bibleStage(K, { ...MORE, hoshea2: { ...MORE.hoshea, crown: 0 }, shalmX: { ...MORE.hoshea, cloth: '#5f4a7a', top: '#5f4a7a', shade: '#48385e', hair: '#2a1c1a', beard: '#2a1c1a' } }), G = kingsStage(S), A = assyria(S, G);
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, cam, flat, ridge, sky, above, rock, jar, oil, tree, palm, dust } = S, { tone, players } = G;
  const bowl = (x, y, k = 1) => put(x, y, k, () => { poly([[-10, -8], [10, -8], [6, 0], [-6, 0]], '#a85a34'); oval(0, -8, 10, 2.6, '#6d3a24'); limb([[-9, -5], [9, -5]], '#e9b478', 1.2); });
  /** 自己带来的小神像：一根圆头的木雕 */
  const idol = (x, y, k = 1) => put(x, y, k, () => { box(-9, -4, 18, 4, '#6d3f27'); poly([[-6, -4], [-8, -22], [8, -22], [6, -4]], '#c98a3c'); oval(0, -27, 6, 7, '#c98a3c'); poly([[-7, -30], [0, -40], [7, -30]], '#f0c46a'); limb([[-8, -18], [8, -18]], '#8f5a24', 2); limb([[-7, -12], [7, -12]], '#8f5a24', 2); });
  const walkers = ['man', 'woman', 'elder', 'man2', 'woman2', 'servant', 'man', 'elder', 'woman'];
  const pole = (x, y, h, t) => { limb([[x, y], [x, y - h]], t('#7d5236'), 8); for (let n = 0; n < 3; n++) limb([[x - 6, y - h * (0.3 + n * 0.2)], [x + 6, y - h * (0.3 + n * 0.2)]], t('#c98a4a'), 3); poly([[x - 11, y - h + 4], [x, y - h - 16], [x + 11, y - h + 4]], t('#5f8a4a')); };
  const pillar = (x, y, h, t) => { poly([[x - 11, y], [x - 9, y - h], [x - 2, y - h - 9], [x + 7, y - h - 3], [x + 11, y]], t('#b9aa90')); poly([[x + 2, y], [x + 2, y - h - 7], [x + 7, y - h - 3], [x + 11, y]], t('#978872')); };
  const incense = (x, y, now, k = 1) => { put(x, y, k, () => { box(-9, -26, 18, 26, '#a08c78', 2); box(-12, -30, 24, 6, '#c2ae96', 2); }); glow(x, y - 32 * k, 22 * k, 0.6, '255,160,80'); for (let n = 0; n < 6; n++) { const u = fr(now * 0.1 + n / 6); oval(x + Math.sin(u * 5 + n) * 7 * k, y - 34 * k - u * 90 * k, (3 + u * 9) * k, (3 + u * 8) * k, `rgba(238,230,220,${0.42 * (1 - u)})`); } };
  const mound = (x, y, w, h, c) => { const q = [[x - w, y]]; for (let n = 0; n <= 20; n++) { const u = n / 20; q.push([x - w + u * 2 * w, y - h * Math.sin(Math.PI * u) ** 1.3]); } q.push([x + w, y]); poly(q, c); };

  return paint({
    yard({ s, now, p, B }) {
      const v = cam(p, now), time = p.dusk ? 'dusk' : 'day'; G.front(v, now, { time, open: 0.4 });
      lens(v, 1, () => { oval(60, 246, 90, 5, 'rgba(80,56,36,.25)'); A.cart(40, 246, 1.05, now, { donkey: !p.dusk }); if (p.dusk) { A.cart(-70, 252, 1.05, now, { donkey: 0 }); for (let n = 0; n < 3; n++) limb([[-30 + n * 22, 262], [-22 + n * 22, 258]], '#c9a878', 1.6); } players(B.p, s, now, { after: (id, x, y) => { if (id === 'porter' && !p.dusk && p.z < 1.6) box(x - 13, y - 14, 26, 18, '#b98a5a', 4); } }); });
    },
    hall({ s, now, p, B }) {
      const v = cam(p, now), time = p.night ? 'night' : p.dusk ? 'dusk' : 'day'; G.ivory(v, now, { time, lamps: p.night ? 0.8 : 0 });
      lens(v, 1, () => { if (p.dusk) { G.crown(306, 192, 0.9, -0.12); } players(B.p, s, now, {}); });
    },
    /** 牢房：一扇高窗，一条锁链 */
    jail({ s, now, p, B }) {
      const v = cam(p, now); wash(['#1d1826', '#2c2432', '#3a2e38']);
      lens(v, 1, () => { box(-1600, -600, 3600, 840, '#3a3140'); for (let r = 0; r < 9; r++) for (let n = -8; n < 16; n++) if (RN[(n + 9) * 9 + r] > 0.4) box(n * 62 + (r % 2) * 28, -40 + r * 32, 54, 26, '#453b4b', 3); flat(238, '#2a2230'); box(86, 56, 44, 40, '#8fb0c8'); for (const q of [94, 106, 118]) limb([[q, 54], [q, 98]], '#1d1826', 4); poly([[86, 96], [130, 96], [268, 250], [150, 250]], 'rgba(200,220,235,.10)'); box(182, 214, 84, 9, '#5a4a48', 2); box(188, 222, 9, 17, '#4a3c3e'); box(250, 222, 9, 17, '#4a3c3e'); oval(292, 150, 7, 7, '#8a8a94'); players(B.p, s, now); const sw = Math.sin(now * 0.8) * 2; for (let n = 0; n < 11; n++) { const u = n / 10, x = lerp(292, 192, u), y = lerp(152, 212, u) + Math.sin(Math.PI * u) * (24 + sw); oval(x, y, 5, 3.2, n % 2 ? '#a0a0aa' : '#7a7a86', 0.5); } });
    },
    /** 撒玛利亚：山顶的城，山下一圈营火 */
    siege({ now, p }) {
      const v = cam(p, now), time = p.night > 0.5 ? 'night' : 'dusk', t = tone(time); sky(time, v, now, { sun: time === 'night' ? [320, 16, 10] : null, hills: time === 'night' ? ['#28305a', '#20274b'] : ['#7f4d68', '#64405f'], y: 170 });
      lens(v, 0.8, () => { flat(176, t('#a09468')); A.hillcity(200, 204, 1, now, { time, lit: p.lit, ruin: p.ruin }); }); lens(v, 1, () => { flat(226, t('#a89a6c')); A.camp(246, now, { time, fires: p.night > 0.5 ? 1 : 0.35, x0: -520, x1: 940 }); });
    },
    top({ s, now, p, B }) {
      const v = cam(p, now); A.rampart(v, now, { time: 'night', tents: p.calm ? 0 : 1, fires: p.calm ? 0 : 1 }); const near = Math.round(p.n);
      lens(v, 1, () => { if (p.calm) glow(206, 180, 120, 0.25); ['man', 'woman', 'elder', 'man2', 'woman2', 'northguard', 'man'].forEach((w, n) => { const stay = n === 3 || n === 5, x = 40 + n * 56; if (B.p.n > 3) person(w, x, 242 + (n % 2) * 4, { face: n % 3 ? 1 : -1, breath: Math.sin(now * 1.3 + n) * 0.6, h1: n % 2 ? [16, -44] : null }); else if (B.p.n > 0 && stay) person(w, x, 242, { face: 1, lean: 0.14, nod: 0.18, h1: [15, -42] }); }); void near; players(B.p, s, now); });
    },
    /** 离开的路：城在左后方的山上，人一个接一个往右走 */
    road({ s, now, p, B }) {
      const v = cam(p, now), time = p.dusk ? 'dusk' : 'dawn', t = tone(time); sky(time, v, now, { sun: p.dusk ? [80, 128, 19] : null, hills: p.dusk ? ['#7f4d68', '#64405f'] : ['#a8909a', '#8c7f7c'], y: 180 });
      if (p.city) lens(v, 0.5, () => { A.hillcity(110, 204, 0.8, now, { time, ruin: 1 }); }); else lens(v, 0.5, () => ridge(200, 22, t('#a08a68'), 0.01, 2));
      lens(v, 0.75, () => { flat(204, t('#b8a06c')); for (let n = 0; n < 44; n++) { const u = fr(n / 44 + now * 0.004); A.dot(lerp(20, 760, u) - (p.city ? 0 : 240), 206 + Math.sin(u * 9) * 5 + u * 10, 0.95, t(['#a08058', '#7f8a90', '#b08a6a', '#8f6f7a'][n % 4]), now, n); } });
      lens(v, 1, () => { flat(222, t('#c4a878')); poly([[-1600, 236], [2000, 236], [2000, 268], [-1600, 268]], t('#d6bd8c')); for (let n = 0; n < 30; n++) rock(-620 + n * 56, 230 + RN[n] * 4, 0.2 + RN[n + 9] * 0.22, t('#b09a7a'), t('#927d60'));
        for (let n = 0; n < 8; n++) { const x = fr(n / 8 + now * 0.018) * 760 - 180, w = walkers[n]; if (p.z > 1.4 && Math.abs(x - 236) < 46) continue; person(w, x, 242 + (n % 3) * 5, { k: 0.94, step: now * 4 + n * 2, nod: 0.3, lean: 0.08, h1: w === 'woman' || n === 5 ? [16, -56] : null, h2: w === 'woman' ? [12, -52] : null }); if (w === 'woman') { oval(x + 13, 242 + (n % 3) * 5 - 60, 8, 11, '#e9dcc0', 0.6); oval(x + 11, 242 + (n % 3) * 5 - 69, 4.6, 4.6, '#a86f48'); } if (n === 5) { oval(x + 14, 242 + 10 - 60, 13, 11, '#8f7a58'); } }
        A.guard(-40 + fr(now * 0.018) * 60, 262, { step: now * 4 }); A.guard(372, 262, { step: now * 4 + 2 }); players(B.p, s, now, { after: (id, x, y, F) => { if (id === 'priest') oval(x - F * 26, y - 6, 11, 13, '#8a6a48', 0.3); } }); dust(262, now, 0.1); });
    },
    /** 空了的街；后来别的人住进来 */
    empty({ s, now, p, B }) {
      const v = cam(p, now); G.street(v, now, { time: p.gone ? 'dusk' : 'day', lit: 0 });
      lens(v, 1, () => { poly([[333, 148], [356, 140], [356, 246], [333, 236]], p.gone ? '#6a3f38' : '#8a5a3a'); limb([[337, 170], [354, 165]], '#4a2f28', 2); limb([[337, 212], [354, 217]], '#4a2f28', 2); poly([[-70, 176], [-52, 176], [-52, 238], [-70, 238]], '#3f2c26'); if (p.gone) { put(214, 246, 1, () => { oval(0, -8, 15, 9, '#8a4a34'); oval(15, -8, 4, 7, '#3f2420'); }, 0.1); oval(180, 252, 4, 4, '#b0703a'); poly([[120, 250], [146, 244], [168, 250], [140, 256]], '#8a5f70'); const u = fr(now * 0.09); for (let n = 0; n < 4; n++) oval(-60 + fr(u + n * 0.27) * 560, 232 - Math.abs(Math.sin(now * 1.4 + n)) * 16, 3.4, 1.6, '#a08a54', now + n); } dust(250, now, 0.1); players(B.p, s, now, { after: (id, x, y, F, k, c, X, Y) => { if (id === 'm') oval(X - F * 16, Y - 66, 15, 18, '#8a6a48', 0.2); if (id === 'w') box(X - 13, Y - 124, 28, 14, '#b98a5a', 5); } }); });
    },
    /** 出埃及：后面是金字塔，前面是光 */
    exodus({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: null });
      lens(v, 0.35, () => { for (const [x, w, h] of [[-30, 74, 74], [60, 56, 54], [116, 34, 32]]) { poly([[x - w, 206], [x, 206 - h], [x + w, 206]], '#b98a72'); poly([[x, 206 - h], [x + w, 206], [x + w * 0.3, 206]], '#96695c'); } });
      lens(v, 0.6, () => { ridge(212, 9, '#d8a878', 0.012, 1); }); if (p.beam) { lens(v, 0.8, () => above(388, 214, p.beam, now)); }
      lens(v, 1, () => { flat(222, '#e0b684'); ridge(236, 4, '#e9c494', 0.02, 0); for (let n = 0; n < 34; n++) A.dot(lerp(-260, 330, n / 34) + Math.sin(now * 0.3) * 4 + now * 1.2 % 20, 226 + (n % 3) * 3, 1.2, ['#a8543a', '#7f8a90', '#c9a878', '#5f7f98'][n % 4], now, n); [['man', 150], ['woman', 196], ['child', 226], ['elder', 262], ['man2', 306]].forEach(([w, x], n) => person(w, x, 250 + (n % 2) * 6, { k: w === 'child' ? 0.6 : 0.95, step: now * 4.4 + n * 2, nod: -0.08 })); S.staff(262 + 18, 250, 96, 1); dust(258, now, 0.14); });
    },
    /** 山冈上的树、石柱、木柱、香炉 */
    grove({ s, now, p, B }) {
      const v = cam(p, now), time = p.night ? 'night' : 'day', t = tone(time); sky(time, v, now, { sun: time === 'night' ? [330, 24, 10] : [70, 40, 14], hills: time === 'night' ? ['#28305a', '#20274b'] : ['#a9b596', '#8c9f78'], y: 190 });
      lens(v, 1, () => { ridge(236, 12, t('#a5a864'), 0.006, 1.2); flat(236, t('#9a9a58')); tree(240, 240, 1.75, t('#4f8a4a'), t('#3b6f3c')); pillar(196, 242, 52, t); pole(286, 244, 84, t); if (p.many) { pillar(346, 244, 40, t); pole(24, 246, 66, t); pillar(-30, 246, 48, t); } incense(222, 252, now, 1); for (let n = 0; n < 40; n++) limb([[-300 + n * 27, 246 + (n % 5) * 8], [-298 + n * 27, 239 + (n % 5) * 8]], t('#7f8a44'), 1.8); players(B.p, s, now, { after: (id, x, y) => { if (id === 'a' && p.night) oil(x, y - 2, 0.9, now); } }); });
    },
    /** 一座山头接一座山头的烟 */
    smokes({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [80, 118, 18], hills: ['#7f4d68', '#64405f'], y: 160 }); const t = tone('dusk'), top = [[0.4, 40, 178, 0.5], [0.4, 300, 172, 0.5], [0.6, 150, 186, 0.7], [0.6, 400, 192, 0.7]];
      const wisp = (x, y, k) => { glow(x, y, 16 * k, 0.8, '255,170,90'); for (let n = 0; n < 7; n++) { const u = fr(now * 0.07 + n / 7 + x); oval(x + Math.sin(u * 4 + x) * 8 * k + u * 18 * k, y - u * 110 * k, (3 + u * 11) * k, (3 + u * 9) * k, `rgba(240,214,204,${0.5 * (1 - u)})`); } };
      for (const [d, x, y, k] of top) lens(v, d, () => { mound(x, 230, 150 * k * 1.5, 230 - y, t(d < 0.5 ? '#a08a72' : '#94866a')); limb([[x - 9 * k, y + 1], [x - 9 * k, y - 26 * k]], t('#7d5236'), 5 * k); pillar(x + 8 * k, y + 2, 16 * k, t); wisp(x, y, k); });
      lens(v, 1, () => { flat(228, t('#9a8f5a')); mound(80, 262, 220, 62, t('#a89c62')); box(56, 130, 48, 74, t('#d8c196')); box(90, 130, 14, 74, t('#b39a6e')); G.merlons(52, 108, 131, 0.8, t('#d8c196')); box(68, 176, 16, 28, t('#4a352c'), 2); incense(140, 206, now, 0.9); for (let n = 0; n < 6; n++) G.block(250 + n * 36, 250 - (n % 2) * 8, 0.9, { t, lit: n % 2 }); box(226, 236, 240, 30, t('#d8c196')); G.merlons(226, 466, 238, 0.8, t('#d8c196')); wisp(350, 208, 1); });
    },
    street({ s, now, p, B }) { const v = cam(p, now); G.street(v, now, { time: 'day' }); lens(v, 1, () => players(B.p, s, now)); },
    /** 星空底下的两头牛犊 */
    stars({ s, now, p, B }) {
      const v = cam(p, now); sky('night', v, now, { sun: [200, 26, 13], hills: ['#28305a', '#20274b'], y: 196 });
      lens(v, 1, () => { flat(228, '#2f3154'); ridge(236, 6, '#3a3b60', 0.01, 1); G.calf(158, 240, 0.95, now); G.calf(256, 240, 0.95, now); for (const x of [104, 312]) { limb([[x, 240], [x, 200]], '#8a5a34', 3); blaze(x, 200, 12, 18, now + x); } players(B.p, s, now); });
    },
    /** 黑下来的山谷：只有一堆火，然后火灭了 */
    valley({ s, now, p }) {
      const v = cam(p, now), f = 1 - ramp(s, 2, 6); void p; wash(['#07060f', '#120f20', '#1f1828']);
      lens(v, 0.4, () => { ridge(150, 40, '#171426', 0.01, 1); }); lens(v, 0.7, () => { poly([[-1500, 1000], [-1500, 20], [20, 90], [110, 206], [170, 236], [170, 1000]], '#120f1c'); poly([[1900, 1000], [1900, 0], [390, 80], [300, 200], [232, 236], [232, 1000]], '#0f0c18'); }); lens(v, 1, () => { flat(232, '#1a1522'); for (let n = 0; n < 7; n++) box(168 + n * 9, 232 - (n % 2) * 5, 11, 8, '#3a303a', 3); blaze(200, 232, 26, 34 * f, now); if (f < 0.9) { for (let n = 0; n < 5; n++) oval(184 + n * 8, 230, 2.6, 1.6, `rgba(230,110,60,${0.7 * (0.5 + 0.5 * Math.sin(now * 1.4 + n)) * (1 - f)})`); for (let n = 0; n < 4; n++) { const u = fr(now * 0.09 + n / 4); oval(200 + Math.sin(u * 5) * 6, 226 - u * 80, 3 + u * 8, 3 + u * 7, `rgba(150,140,150,${0.3 * (1 - u) * (1 - f)})`); } } });
    },
    /** 一个王接一个王，数到最左边的第一个 */
    line({ s, now, p }) {
      const e = ramp(s, 0.3, 7), v = cam({ ...p, cx: lerp(560, 40, e), z: lerp(1.25, 1.5, e) }, now); wash(['#2a1f36', '#5a3a50', '#a8644f', '#d99a62']);
      lens(v, 1, () => { flat(238, '#6a4650'); for (let x = -400; x < 1100; x += 72) limb([[x, 240], [(x - 200) * 1.4 + 200, 320]], '#7d5760', 1.4); G.calf(-70, 240, 0.8, now); ['jeroboam', 'ahab', 'jehu', 'jeroboam', 'ahab', 'jehu', 'jeroboam', 'ahab', 'hoshea'].forEach((w, n) => { const x = 44 + n * 66; oval(x, 241, 22, 4, 'rgba(30,16,26,.35)'); person(n && w === 'jeroboam' ? 'hoshea' : w === 'jehu' ? 'shalmX' : w, x, 240, { face: -1, h1: n ? [16, -46] : [30, -78], nod: n ? 0.08 : 0, breath: Math.sin(now + n) * 0.5 }); }); });
    },
    jeru({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [320, 20, 10], hills: ['#28305a', '#20274b'], y: 180 }); lens(v, 0.8, () => { flat(196, '#262a4c'); A.hillcity(200, 226, 1.1, now, { time: 'night', lit: 0.7, temple: 1 }); }); lens(v, 1, () => { ridge(262, 9, '#1c1f3c', 0.013, 1); });
    },
    /** 哈博河边 */
    river({ s, now, p, B }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [300, 126, 18], hills: ['#7f4d68', '#64405f'], y: 176 }); lens(v, 0.7, () => { flat(186, '#8a5a5c'); for (const [x, k] of [[-40, 0.7], [20, 0.55], [430, 0.7], [470, 0.55]]) palm(x, 192, k, now); box(-1600, 198, 3600, 60, '#c97a62'); for (let n = 0; n < 26; n++) limb([[-300 + n * 38 + Math.sin(now + n) * 6, 203 + (n % 4) * 7], [-276 + n * 38 + Math.sin(now + n) * 6, 203 + (n % 4) * 7]], n % 2 ? 'rgba(255,220,170,.55)' : 'rgba(110,60,80,.4)', 1.8); });
      lens(v, 1, () => { ridge(234, 5, '#7a5650', 0.014, 2); flat(236, '#7a5650'); for (let n = 0; n < 16; n++) { const x = [-110, 296, 330, 420][n % 4] + n * 3, h = 34 + RN[n] * 24, w = Math.sin(now * 1.2 + n) * 3; limb([[x, 240], [x + w, 240 - h]], '#5f6a44', 2.4); oval(x + w, 238 - h, 2.6, 7, '#8a5a44'); } if (p.bag) { oval(172, 238, 18, 12, '#8a6a48'); limb([[164, 230], [172, 222], [180, 230]], '#6b4a30', 3); } players(B.p, s, now, { after: (id, x, y, F, k, c, X, Y) => { if (id === 'priest' && !p.bag) oval(X - F * 15, Y - 64, 13, 15, '#8a6a48', 0.3); } }); });
    },
    /** 撒玛利亚的一间屋：先是空的，后来有了新的人和新的神 */
    house({ s, now, p, B }) {
      const v = cam(p, now), time = p.night ? 'night' : p.dusk ? 'dusk' : 'day'; G.cottage(v, now, { time, fire: p.idol || p.night ? 0.6 : 0, lamp: p.night || p.dusk ? 1 : 0, door: p.shut ? 0 : 1 });
      lens(v, 1, () => { if (p.shut) { box(8, 116, 51, 122, '#7a5236'); for (const q of [20, 34, 48]) limb([[q, 118], [q, 236]], '#5f3f2a', 1.6); box(2, 168, 66, 9, '#4a2f24', 2); } if (p.idol) { glow(236, 104, 46, 0.4); idol(238, 123, 0.95); for (const q of [224, 253]) oval(q, 120, 3, 2, '#e0b478'); } if (!p.bowl) bowl(150, 244, 1.1); else if (p.bowl === 1 && B.at.startsWith('女人')) void 0; else bowl(176 - 2, 105, 0.8);
        players(B.p, s, now, { after: (id, x, y) => { if (id === 'w' && B.at.startsWith('女人')) bowl(x + 3, y + 2, 1); } }); });
    },
    /** 夜里的街，狮子走过来 */
    lions({ now, p, s }) {
      const v = cam(p, now); G.street(v, now, { time: 'night', lit: 0 }); lens(v, 1, () => { box(299, 148, 34, 88, '#2f2440'); for (const q of [310, 322]) limb([[q, 150], [q, 235]], '#211930', 1.6); const e = ramp(s, 0, 7); G.lion(lerp(-10, 168, e), 252, 1.15, { step: now * 3, now, c: '#8a6a58', d: '#4a3340' }); G.lion(lerp(-150, 20, e), 244, 0.95, { step: now * 3 + 2, now, c: '#7a5c50', d: '#42303c' }); G.lion(258, 276, 1.05, { face: -1, sit: 1, c: '#94725c', d: '#503844' }); glow(200, 120, 260, 0.12, '170,190,255'); });
    },
    assyr({ s, now, p, B }) { const v = cam(p, now); A.palace(v, now, {}); lens(v, 1, () => players(B.p, s, now)); },
    /** 回头路：同一条路，只有一个人 */
    back({ s, now, p, B }) {
      const v = cam(p, now), m = now * 26, t = tone('dawn'); sky('dawn', v, now, { sun: [80, 122, 17], hills: ['#a8909a', '#8c7f7c'], y: 180 }); lens(v, 0.5, () => { ridge(202, 20, t('#a99a70'), 0.01, 2 - now * 0.03); });
      lens(v, 1, () => { flat(220, t('#c4a878')); box(-1600, 238, 3600, 30, t('#d6bd8c')); for (let n = 0; n < 30; n++) rock(fr((n * 61 + m) / 1700) * 1700 - 640, 230 + RN[n] * 4, 0.2 + RN[n + 9] * 0.24, t('#b09a7a'), t('#927d60')); for (let n = 0; n < 40; n++) { const x = fr((n * 43 + m) / 1700) * 1700 - 640; oval(x, 247 + (n % 3) * 7, 5, 1.8, 'rgba(120,86,60,.35)', 0.2); } players(B.p, s, now, { after: (id, x, y, F, k, c, X, Y) => { oval(X - F * 15, Y - 64, 12, 14, '#8a6a48', 0.2); limb([[X + 22 * F, Y - 80], [X + (24 + Math.sin(now * 4) * 6) * F, Y]], '#8a5a34', 3); } }); });
    },
    /** 伯特利的院子：一棵树，地上坐着人。late 1 孩子长大了，2 人散了、天黑了 */
    bethel({ s, now, p, B }) {
      const v = cam(p, now), time = p.dusk ? 'night' : 'day', t = tone(time); sky(time, v, now, { sun: time === 'night' ? [90, 22, 10] : [330, 40, 14], hills: time === 'night' ? ['#28305a', '#20274b'] : ['#a9b596', '#8c9f78'], y: 184 });
      lens(v, 0.6, () => { ridge(206, 12, t('#a3a468'), 0.012, 2); for (let n = 0; n < 11; n++) G.block(-190 + n * 62, 214 - (n % 3) * 5, 0.8, { t, lit: p.dusk && n % 3 === 0 ? 1 : 0 }); });
      lens(v, 1, () => { flat(224, t('#c8ac7c')); box(-1600, 206, 3600, 24, t('#cdb48a')); for (let n = 0; n < 40; n++) box(-600 + n * 44, 210 + (n % 2) * 9, 30, 6, t('#b39a6e'), 2); tree(322, 240, 1.7, t('#6f8a4a'), t('#587038')); box(284 - 28, 216, 66, 8, t('#efddb6'), 2); box(262, 223, 9, 17, t('#b39a6e')); box(306, 223, 9, 17, t('#b39a6e'));
        if (p.late < 2) { const kids = p.late ? 1 : 0; [['babman', 20, 0], ['babwoman', 58, 6], ['man2', 96, -2], ['woman2', -22, 4], ['babchild', 128, 10], ['babchild', 166, 6], ['babwoman', 150, -4], ['babman', -60, 0]].forEach(([w, x, dy], n) => { const ch = w === 'babchild', who = ch && kids ? (n % 2 ? 'babman' : 'babwoman') : w; const nod = 0.1 + 0.16 * Math.max(0, Math.sin(now * 2 + n * 1.3)) * (p.nodding ? 1.6 : 0.6); person(who, x, 246 + dy, { ...sitG, k: ch && !kids ? 0.66 : 0.96, face: 1, nod, h1: [20, -22], h2: [14, -20] }); if (ch && kids) person('babchild', x + 26, 254 + dy, { ...sitG, k: 0.56, face: 1, nod: nod * 0.7, h1: [20, -22], h2: [14, -20] }); }); }
        else { box(222, 214, 18, 24, t('#b39a6e'), 2); oil(230, 214, 1.1, now); glow(236, 190, 130, 0.4, '255,190,110'); }
        players(B.p, s, now); });
    },
    /** 山上的老庙一座座亮起来 */
    shrines({ s, now, p }) {
      const v = cam(p, now), t = tone('dusk'); sky('dusk', v, now, { sun: [310, 128, 17], hills: ['#7f4d68', '#64405f'], y: 176 });
      const shrine = (x, y, k, on) => { put(x, y, k, () => { box(-30, -36, 60, 36, t('#d8c196')); box(14, -36, 16, 36, t('#b39a6e')); box(-35, -42, 70, 8, t('#c4ab7c'), 1); box(-10, -25, 18, 25, on > 0.02 ? `rgb(${Math.round(lerp(58, 255, on))},${Math.round(lerp(40, 207, on))},${Math.round(lerp(44, 130, on))})` : t('#4a352c'), 1); }); if (on > 0.02) glow(x, y - 14 * k, 60 * k, 0.6 * on); };
      lens(v, 0.5, () => { mound(60, 240, 170, 70, t('#94866a')); mound(330, 240, 190, 84, t('#8c7f66')); shrine(60, 172, 0.5, ramp(s, 1, 2) * p.on); shrine(330, 158, 0.5, ramp(s, 2, 3) * p.on); });
      lens(v, 1, () => { flat(238, t('#9a8f5a')); mound(140, 262, 230, 74, t('#a89c62')); shrine(140, 196, 1, ramp(s, 0.3, 1.4) * p.on); pole(196, 206, 48, t); pillar(90, 204, 28, t); [['babman', 96, 214], ['babwoman', 64, 222], ['man2', 30, 232]].forEach(([w, x, y], n) => person(w, x + Math.min(s, 6) * 4, y - Math.min(s, 6) * 1.2, { k: 0.5, step: s < 6 ? now * 5 + n : null, face: 1, h1: [18, -56] })); });
    },
    /** 两块石版，光落在上面；字只是短刻痕 */
    tablets({ s, now, p }) {
      const v = cam(p, now); wash(['#1a1730', '#3a2f4e', '#6a4f56']); lens(v, 0.5, () => ridge(190, 90, '#2c2540', 0.008, 0.6)); lens(v, 0.9, () => above(200, 214, 0.8, now)); const e = ramp(s, 0.4, 5);
      lens(v, 1, () => { flat(228, '#3f3446'); rock(130, 244, 2.2, '#5f5360', '#4a404e'); rock(280, 246, 2.4, '#5f5360', '#4a404e'); for (const [x, r, o] of [[162, -0.05, 0], [238, 0.05, 1]]) put(x, 232, 1, () => { K.g.beginPath(); K.g.moveTo(-32, 0); K.g.lineTo(-32, -86); K.g.quadraticCurveTo(-32, -116, 0, -116); K.g.quadraticCurveTo(32, -116, 32, -86); K.g.lineTo(32, 0); K.g.closePath(); K.g.fillStyle = '#cbbd9f'; K.g.fill(); box(24, -88, 8, 88, '#a5977c'); for (let n = 0; n < 5; n++) { const u = cl(e * 10 - n - o * 5); if (u > 0) limb([[-20, -88 + n * 18], [-20 + (30 + RN[n + o * 5] * 10) * u, -88 + n * 18]], '#7d6d58', 3.4); } }, r); });
    },
    /** 往南：几道山，远处一座亮着灯的城 */
    south({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [80, 24, 10], hills: null }); lens(v, 0.45, () => { ridge(168, 14, '#28305a', 0.012, 1); }); lens(v, 0.55, () => { A.hillcity(236, 190, 0.52, now, { time: 'night', lit: 0.95, temple: 1, hill: '#8a7f68' }); glow(236, 150, 90, 0.4); }); lens(v, 0.7, () => ridge(204, 16, '#20274b', 0.015, 3)); lens(v, 0.85, () => ridge(230, 16, '#191f3e', 0.012, 5)); lens(v, 1, () => { ridge(258, 12, '#12172f', 0.01, 1); person('leviteold', 118, 256, { k: 0.72, face: 1 }); });
    },
  });
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
