// 约翰福音 21 章（讲成故事）：一夜空网，岸上的炭火，问了三遍。和 18 章火边那三次对着看。耶稣只画成一团光。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { chain, RN } from './people.js';
import { bibleStage, FOLK } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, LAKE, BOAT, HILL, gospelStage } from './gospel-stage.js';

const SEA = { cx: 200, cy: 150, z: 0.9, x: 200, net: 0, down: 0, full: 0, call: 0, jump: 0, look: 0 };
const BEACH = { cx: 180, cy: 160, z: 1, pt: 330, bt: 0, jx: 92, haul: 0, h: 1, cup: 0 };
const MEAL = { cx: 180, cy: 170, z: 1, give: 0, nod: 0.3, lean: 0, pal: 1, hot: 1 };
const START = {
  shore: { cx: 200, cy: 150, z: 0.9, up: 0, go: 0 }, sea: SEA, dawn: { ...SEA, x: 120 }, beach: BEACH, landed: { ...BEACH, pt: 300, bt: 1 },
  yard: { cx: 200, cy: 170, z: 1.2 }, meal: MEAL, ask: { ...MEAL, pal: 0 }, flock: { cx: 200, cy: 170, z: 1.2, n: 1, pt: 0 },
  led: { cx: 200, cy: 150, z: 1, x: 120 }, trail: { cx: 180, cy: 150, z: 1, x: 0, look: 0, jn: 0 }, talk: { cx: 200, cy: 160, z: 1.1 },
  write: { cx: 200, cy: 170, z: 1.2 }, four: { cx: 60, cy: 160, z: 1.7 }, books: { cx: 200, cy: 190, z: 1.6, up: 0 }, ash: { cx: 180, cy: 200, z: 1.8, out: 0 },
};
export const BEATS = chain(START, [
  ['后来有一天，七个门徒', 'shore', 7, { cx: 190, cy: 150, z: 0.95 }],
  ['大家坐着看水', 'shore', 7, { cx: 140, cy: 186, z: 1.6 }],
  ['彼得站了起来', 'shore', 6, { up: 1, cx: 196, cy: 168, z: 1.7 }],
  ['我们也跟你一起去', 'shore', 6, { up: 1, go: 1, cx: 220, cy: 150, z: 1 }],
  ['从前他就是靠这个湖吃饭的', 'sea', 6, { cx: 250, cy: 176, z: 1.8 }],
  ['网撒下去，拉上来是空的', 'sea', 8, { net: 1, cx: 262, cy: 170, z: 1.35 }],
  ['那一夜却什么也没有打到', 'sea', 7, { net: 0, x: 150, down: 1, cx: 190, cy: 136, z: 0.8 }],
  ['岸上站着一个人', 'dawn', 7, { call: 1, look: 1, cx: 240, cy: 146, z: 1 }],
  ['声音从水面上传过来', 'dawn', 6, { cx: 330, cy: 160, z: 1.9 }],
  ['「没有。」', 'dawn', 5, { cx: 150, cy: 166, z: 1.7 }],
  ['把网撒在船的右边', 'dawn', 6, { cx: 300, cy: 156, z: 1.3 }],
  ['他们还是把网撒了下去', 'dawn', 6, { net: 1, look: 0, cx: 190, cy: 178, z: 1.5 }],
  ['绳子一下子绷紧了', 'dawn', 7, { full: 1, cx: 196, cy: 188, z: 1.9 }],
  ['「是主！」', 'dawn', 6, { look: 1, cx: 156, cy: 158, z: 2.4 }],
  ['彼得把外衣往腰上一束', 'dawn', 7, { jump: 1, cx: 220, cy: 164, z: 1.35 }],
  ['离岸只有一百米左右', 'dawn', 6, { jump: 2, cx: 256, cy: 160, z: 1.15 }],
  ['彼得一身是水', 'beach', 7, { pt: 236, cx: 200, cy: 160, z: 1.2 }],
  ['那里有「一堆炭火」', 'beach', 6, { cx: 158, cy: 216, z: 2.4 }],
  ['上一回他站在炭火旁边', 'yard', 7, { cx: 204, cy: 170, z: 1.55 }],
  ['这堆火上烤着鱼', 'beach', 7, { cx: 142, cy: 186, z: 1.7 }],
  ['彼得转身就去拉网', 'landed', 8, { haul: 1, pt: 214, cx: 250, cy: 180, z: 1.35 }],
  ['来吃早饭吧', 'meal', 7, { cx: 240, cy: 162, z: 1.05 }],
  ['没有一个人敢问他是谁', 'meal', 6, { cx: 292, cy: 184, z: 1.8 }],
  ['拿起饼给他们', 'meal', 8, { give: 1, cx: 166, cy: 190, z: 2.3 }],
  ['从死里活过来以后', 'meal', 6, { give: 0, cx: 176, cy: 140, z: 0.82 }],
  ['早饭吃完了，火还红着', 'ask', 6, { cx: 170, cy: 210, z: 2.2 }],
  ['你爱我比这些更深吗', 'ask', 7, { cx: 164, cy: 178, z: 1.5 }],
  ['今天他没有说大话', 'ask', 6, { cx: 206, cy: 196, z: 2.2 }],
  ['你喂养我的小羊', 'flock', 7, { n: 1, cx: 214, cy: 198, z: 2.2 }],
  ['过了一会儿，耶稣又问', 'ask', 6, { cx: 120, cy: 180, z: 1.9, nod: 0.3 }],
  ['你牧养我的羊', 'flock', 7, { n: 6, cx: 204, cy: 180, z: 1.3 }],
  ['彼得看着炭火', 'ask', 6, { nod: 0.6, cx: 196, cy: 206, z: 2.5 }],
  ['第三次。', 'ask', 6, { nod: 0.5, cx: 166, cy: 160, z: 1.15 }],
  ['他抬起头来', 'ask', 6, { nod: -0.12, lean: 0.1, cx: 206, cy: 194, z: 2.6 }],
  ['你什么都知道，你知道我爱你', 'ask', 6, { nod: -0.1, lean: 0.2, cx: 172, cy: 176, z: 1.8 }],
  ['「你喂养我的羊。」', 'flock', 8, { n: 12, pt: 1, cx: 200, cy: 158, z: 0.95 }],
  ['那一夜的事，耶稣', 'ask', 7, { nod: 0, lean: 0.1, cx: 170, cy: 150, z: 0.9 }],
  ['你年轻的时候，自己束上腰带', 'ask', 6, { nod: 0.1, cx: 150, cy: 176, z: 1.6 }],
  ['彼得摸了摸腰带', 'ask', 6, { nod: 0.75, cx: 218, cy: 214, z: 3 }],
  ['但到你老了，你要伸出手来', 'led', 9, { x: 220, cx: 196, cy: 154, z: 1.2 }],
  ['「你跟从我吧。」', 'trail', 6, { cx: 190, cy: 160, z: 1.4 }],
  ['彼得站起来，跟了上去', 'trail', 7, { x: 0.45, cx: 130, cy: 150, z: 1.05 }],
  ['走出几步，他回头看了一眼', 'trail', 7, { x: 0.45, look: 1, jn: 1, cx: 200, cy: 158, z: 1.4 }],
  ['如果我要他留到我来的时候', 'trail', 7, { cx: 90, cy: 158, z: 1.7 }],
  ['彼得转回头', 'trail', 7, { look: 0, x: 1, cx: 60, cy: 146, z: 0.95 }],
  ['这句话传走了样', 'talk', 7, { cx: 206, cy: 160, z: 1.35 }],
  ['为这些事作见证', 'write', 7, { cx: 190, cy: 176, z: 1.7 }],
  ['他写了井边的女人', 'four', 11, { cx: 344, cy: 160, z: 1.45 }],
  ['还有很多，他没有写', 'books', 9, { up: 1, cx: 200, cy: 120, z: 0.75 }],
  ['湖边的炭慢慢变成了灰', 'ash', 9, { out: 1, cx: 60, cy: 170, z: 1.05 }],
]);

/** 这一章自己用的小零件 */
function bits(S, X) {
  const { poly, limb, box, oval, glow, fade, put, blaze, person } = S;
  const lit = (a = 0.55) => ({ rim: a, rimC: LIGHT.rim });
  /** 捆在光上的绳子；手牵到 (hx, hy) */
  const rope = (x, y, a = 1, hx = null, hy = 0) => fade(a, () => { for (const [o, w] of [[-52, 13], [-47, 14], [-42, 14.5]]) limb([[x - w, y + o - 2], [x, y + o + 2.5], [x + w, y + o - 1]], '#7a5634', 3); if (hx !== null) { const mx = (x + hx) / 2, my = Math.max(y - 47, hy) + 9; limb([[x + (hx > x ? 13 : -13), y - 47], [mx, my], [hx, hy]], '#7a5634', 2.6); } });
  const sword = (x, y, rot, k = 1, sheath = 0) => put(x, y, k, () => { if (sheath < 0.98) { poly([[-2.6, -6], [2.6, -6], [2.2, -46], [0, -52], [-2.2, -46]], '#cfd6de'); limb([[0, -8], [0, -44]], '#8f98a6', 0.9); } if (sheath > 0.02) poly([[-4, -6], [4, -6], [3.4, lerp(-6, -50, sheath)], [-3.4, lerp(-6, -50, sheath)]], '#6b4530'); limb([[-8, -6], [8, -6]], '#c79a4a', 3.4); limb([[0, -5], [0, 6]], '#5a3a28', 4); oval(0, 7.6, 3, 3, '#c79a4a'); }, rot);
  const spear = (x, y, h = 124, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#7d5a3e', 2.8); poly([[-4, -h], [4, -h], [0, -h - 17]], '#cfd6de'); }, rot);
  const lantern = (x, y, k, now, on = 1) => { glow(x, y + 9 * k, 58 * k, 0.75 * on, '255,190,100'); put(x, y, k, () => { limb([[0, -7], [0, 0]], '#4a3a34', 1.6); poly([[-7, 1], [7, 1], [5, -4], [-5, -4]], '#5a4438'); box(-6, 1, 12, 16, on > 0.3 ? '#ffd58a' : '#5a4a48', 1); for (const u of [-6, 0, 6]) limb([[u, 1], [u, 17]], '#5a4438', 1.5); box(-8, 16, 16, 3, '#5a4438', 1); }); };
  /** 炭火：一圈石头，红的炭，矮矮的火苗；(x, y) 底边中点 */
  const coals = (x, y, k, now, h = 1) => { glow(x, y - 8 * k, 120 * k, 0.6 * h, '255,130,60'); put(x, y, k, () => { oval(0, 0, 34, 8, '#2a1c22'); for (let n = 0; n < 15; n++) { const u = ((n * 0.618) % 1 - 0.5) * 52, v = (n % 3) * 2.4 - 4, b = 0.5 + 0.5 * Math.sin(now * 1.7 + n * 2.1); oval(u, v - 1, 6, 3.6, '#3a2226'); oval(u, v - 1.6, 4.8, 2.6, `rgb(${Math.round(150 + 100 * b * h)},${Math.round(44 + 74 * b * h)},${Math.round(30 + 24 * b)})`); } }); for (const u of [-14, 0, 13]) blaze(x + u * k, y - 1 * k, 11 * k, (9 + 4 * Math.sin(now * 3 + u)) * k * h, now, 0.8 * h); put(x, y, k, () => { for (let n = 0; n < 7; n++) { const u = -33 + n * 11; oval(u, 6 - Math.abs(n - 3) * 1.3, 7, 4.4, n % 2 ? '#6b5f70' : '#584d60'); } }); };
  /** 在走：这个参数还在变就迈步 */
  const walker = (p, B) => (key, f = 0.14) => (Math.abs((B.p[key] ?? 0) - p[key]) > 0.8 ? p[key] * f : null);
  /** 三四点在走的影子：一行人 */
  return { lit, rope, sword, spear, lantern, coals, walker, person };
}
const sets = (K) => {
  const S = bibleStage(K, { ...GOSPEL_FOLK, blind: { ...GOSPEL_FOLK.man, skin: '#ad7449', far: '#96613c', hair: '#2f211c', top: '#6f93a6', cloth: '#6f93a6', shade: '#55748a', sash: '#c2643f', edge: '#d9cba6', wrap: undefined, band: undefined, beard: undefined } /* 和第 9 章同一个人 */, samaritan: { skin: '#a26a44', hair: '#2a1a18', top: '#c0744a', edge: '#e8cf9a', cloth: '#c0744a', shade: '#985835', sash: '#4f7f8f', gown: 1, wrap: '#8fc4c6', band: '#2f6472' }, peterwork: { ...FOLK.peter, top: null, gown: 0 }, peterold: { ...FOLK.peter, hair: '#efe9dd', beard: 1 }, johnold: { ...FOLK.john, hair: '#e6dfd2', beard: 1 } }), X = gospelStage(S, K), J = bits(S, X), { g } = K;
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam, jar, sheep } = S, { lit, coals, walker, spear } = J;
  const SIT = { sit: 1, seat: 8, legs: 'cross' };
  const fishFire = (x, y, now, h = 1, fish = 1) => { coals(x, y, 1, now, h); if (fish > 0.02) { for (const u of [-30, 30]) limb([[x + u, y + 2], [x + u, y - 20]], '#5a4438', 2.4); limb([[x - 34, y - 19], [x + 34, y - 19]], '#5a4438', 2); X.fish(x - 11, y - 23, 0.95, 0.05, '#c9a06a'); X.fish(x + 15, y - 23, 0.85, -0.05, '#c9a06a'); for (let n = 0; n < 3; n++) { const u = ((now * 0.25 + n / 3) % 1 + 1) % 1; oval(x + Math.sin(now + n * 2) * 5, y - 32 - u * 46, 3 + u * 5, 2.4 + u * 4, `rgba(240,232,220,${0.26 * (1 - u)})`); } } };

  function shore({ now, p }) {
    const v = cam(p, now); X.lake(v, now, { time: 'dusk' }); const F = LAKE.floor, u = p.up, go = p.go, st = go > 0.03 && go < 0.97 ? now * 6 : null, x = (a, d) => a + d * go;
    const one = (who, a, y, d, f = 1) => person(who, x(a, d), y, go > 0.03 ? { step: st } : { face: f, ...SIT, nod: 0.12 });
    lens(v, 1, () => { one('bartholomew', 24, F + 4, 90); one('jamesalph', 62, F, 80); one('thomas', 98, F + 7, 70); one('james', 246, F + 6, 26, -1); one('john', 214, F + 2, 36, -1); one('andrew', 140, F + 12, 60); person('peter', x(176, 66), F + 9, { sit: 1 - u, seat: lerp(8, 40, u), legs: u > 0.4 ? 'front' : 'cross', step: st, h1: u > 0.5 && go < 0.1 ? [26, -66] : undefined }); });
  }

  const CREW = [['thomas', -112, 1], ['bartholomew', -84, 1], ['jamesalph', -52, 1], ['james', -18, 1], ['john', 46, 1], ['andrew', 104, -1]];
  function sea({ s, now, p, B }) {
    const v = cam(p, now), day = B.set === 'dawn', full = p.full, pull = p.net * (full > 0.1 ? 1 : 0.5 + 0.5 * Math.sin(now * 1.3)), look = p.look > 0.5, jumping = p.jump > 0.02, j = cl(p.jump), gone = p.jump > 0.02;
    const air = jumping && p.jump < 1.02 ? cl((p.jump - 0.35) / 0.6) : jumping ? 1 : 0;
    X.afloat(v, now, { time: day ? 'dawn' : 'night', x: p.x, coast: day ? 1 : 0, oars: 0, rot: 0.05 * full, crew: () => {
      const rowing = p.down;
      for (const [who, u, f] of CREW) { const work = p.net > 0.3 && (u > -30 && u < 110); person(who, u, BOAT.floor, { k: BOAT.k, face: look ? 1 : f, sit: work || look ? 0 : 0.96 * Math.max(rowing, u < -30 ? 1 : 0), seat: 22, lean: work ? 0.3 + 0.12 * full * Math.sin(now * 5) : 0, nod: rowing > 0.5 && !look ? 0.4 : 0, h1: work ? [24, lerp(-44, -30, pull)] : who === 'john' && B.at === '「是主！」' ? [30, -88] : undefined, h2: work ? [18, -40] : undefined }); }
      if (!gone) person('peterwork', 74, BOAT.floor, { k: BOAT.k, sit: 0.96 * p.down * (look ? 0 : 1), seat: 22, nod: p.down > 0.5 && !look ? 0.5 : 0, lean: p.net > 0.3 ? 0.32 + 0.12 * full * Math.sin(now * 5 + 1) : 0, h1: p.net > 0.3 ? [26, -32] : [15, -48], h2: p.net > 0.3 ? [20, -42] : undefined });
      else if (air <= 0) person('peter', lerp(74, 96, cl(p.jump * 3)), BOAT.floor, { k: BOAT.k, nod: 0.3, h1: [7, -46], h2: [6, -48] });
    }, walk: () => {
      const n = p.net; if (n > 0.03) { const nx = p.x + 86, ny = 228 + 6 * Math.sin(now * 1.3); for (const u of [40, 66, 92]) limb([[p.x + u, 186], [nx + (u - 66) * 1.1, ny - 6]], '#c9b48a', 1.6); X.net(nx, ny, lerp(34, 48, full), lerp(0.4, 0.9, Math.max(1 - pull, full)), now, day ? '#8a7458' : '#6d6a80'); if (full > 0.05) for (let q = 0; q < 16; q++) X.fish(nx - 40 + (q % 8) * 11.4, ny - 8 + Math.floor(q / 8) * 9 - Math.abs(Math.sin(now * 5 + q * 1.7)) * 7 * full, 0.78 * full + 0.02, Math.sin(now * 6 + q) * 0.6, q % 3 ? '#a9bcc4' : '#c9d6d8'); }
      if (p.call > 0.02) { X.jesus(388, 196, now, { h: 58, a: p.call }); glow(388, 176, 90, 0.35 * p.call, '255,214,130'); for (let q = 0; q < 7; q++) limb([[372 - q * 13 - 3, 214 + q * 2.6], [372 - q * 13 + 5, 214 + q * 2.6]], `rgba(255,226,150,${0.6 * p.call * (1 - q / 9)})`, 2); }
      if (air > 0 && p.jump < 1.02) { const q = air, px = p.x + lerp(96, 176, q), py = lerp(200, 236, q) - Math.sin(Math.PI * q) * 62; if (q < 0.98) put(px, py, 0.86, () => person('peter', 0, 0, { lean: 0.3, h1: [30, -88], h2: [26, -96], step: 1.2 }), 0.5 * q); else X.ripples(0, 0, 0, 'day', 0, 0); if (q > 0.75) for (let n = 0; n < 12; n++) { const t = (q - 0.75) * 4; oval(px + (RN[n] - 0.5) * 70 * t, 222 - Math.sin(Math.PI * t * 0.8) * (14 + RN[n + 9] * 26), 2.6, 2.6, 'rgba(236,246,250,.85)'); } }
      if (p.jump >= 1.02) { const q = p.jump - 1, px = p.x + lerp(176, 232, q), py = 222 - q * 6, a = Math.sin(now * 5); person('peter', px, py + 74, { k: 0.86, lean: 0.35, nod: -0.1, h1: [24 + a * 10, -84 - Math.max(0, a) * 14], h2: [22 - a * 10, -84 - Math.max(0, -a) * 14] }); poly([[px - 60, py + 4], [px - 20, py - 2 + a], [px + 24, py - 1 - a], [px + 70, py + 4], [px + 70, py + 90], [px - 60, py + 90]], '#357896'); for (let n = 0; n < 6; n++) { const u = ((now * 1.4 + n / 6) % 1 + 1) % 1; oval(px + 14 - u * 30 + n * 3, py - Math.sin(u * 3.1) * 12, 2.4 * (1 - u) + 0.5, 2.4 * (1 - u) + 0.5, 'rgba(240,248,250,.85)'); } limb([[px - 40, py + 6], [px - 16, py + 3]], 'rgba(255,240,220,.7)', 2); }
    } });
  }

  const drip = (x, y, now) => { for (let n = 0; n < 6; n++) { const u = ((now * 0.9 + n / 6) % 1 + 1) % 1; oval(x - 12 + n * 5, y - 60 + u * 58, 1.3, 2.2, `rgba(210,232,244,${0.9 * (1 - u)})`); } oval(x, y + 2, 20, 3.6, 'rgba(70,60,80,.25)'); };
  function beach({ s, now, p, B }) {
    const v = cam(p, now), land = B.set === 'landed', W = walker(p, B), F = LAKE.floor; X.lake(v, now, { time: 'dawn', boat: land ? 1 : 0, far: 1 });
    if (!land) lens(v, 0.86, () => { X.boat(lerp(470, 440, cl(s / 6)), 214, 0.62, { now, time: 'dawn', oars: 1, crew: () => { for (const [who, u, f] of CREW) person(who, u, BOAT.floor, { k: BOAT.k, face: f, sit: 0.96, seat: 22 }); } }); });
    lens(v, 1, () => {
      const jx = p.jx; X.basket(70, F + 12, 0.9, { loaf: 6, time: 'day' }); fishFire(158, F + 8, now); X.jesus(jx, F + 6, now, { h: LIGHT.stand, to: [138, 226], grip: B.at.startsWith('这堆火上') ? 1 : 0 });
      if (land) { const q = p.haul, nx = lerp(330, 262, q); X.basket(20, F + 16, 0.01, {}); for (const [who, x] of [['john', 316], ['james', 352]]) person(who, x, F + 6, { face: -1, lean: 0.2 * (1 - q), h1: [20, -40], h2: [14, -38] }); person('peter', p.pt, F + 12, { face: -1, lean: 0.42, step: W('pt'), h1: [-14, -52], h2: [-10, -44], ...lit(0.3) }); limb([[p.pt + 14, F - 40], [nx - 20, F + 6]], '#c9b48a', 2.6); put(nx, F + 16, 1.25, () => { oval(0, -10, 46, 16, '#7f8f94'); for (let n = 0; n < 24; n++) X.fish(-34 + (n % 8) * 10, -20 + Math.floor(n / 8) * 8 - Math.abs(Math.sin(now * 4 + n * 1.3)) * 3, 0.72, Math.sin(now * 5 + n) * 0.5, n % 3 ? '#a9bcc4' : '#d5dfe0'); for (let n = 0; n < 9; n++) { limb([[-46 + n * 10, 3], [-34 + n * 10, -25]], '#8a7458', 1); limb([[-34 + n * 10, 3], [-46 + n * 10, -25]], '#8a7458', 1); } }); }
      else { const st = W('pt'); person('peter', p.pt, F + 9, { face: -1, step: st, lean: 0.08, h1: [10, -50], ...lit(0.4) }); drip(p.pt, F + 9, now); }
    });
  }
  function yard({ now, p }) {
    const v = cam(p, now); S.sky('night', v, now, { sun: null, hills: null }); const N = (c) => X.tone(c, 'night'); lens(v, 0.6, () => { box(-1500, 96, 3400, 200, N('#a08c78')); box(-1500, 86, 3400, 12, N('#c7b494')); for (let n = -8; n < 14; n++) { const x = n * 92 + 20; g.beginPath(); g.moveTo(x - 26, 216); g.lineTo(x - 26, 146); g.arc(x, 146, 26, Math.PI, 0); g.lineTo(x + 26, 216); g.closePath(); g.fillStyle = N('#5f5058'); g.fill(); } });
    lens(v, 1, () => { X.A.paving(226, '#a8957e', 'night'); const f = { rim: 0.4, rimC: '255,150,80' }; person('servant', 172, 234, { h1: [34, -76], ...f }); person('maid', 214, 233, { h1: [26, -70], ...f }); coals(196, 248, 1, now); person('tguard', 142, 248, { h1: [36, -78], ...f }); person('peter', 254, 248, { face: -1, nod: 0.45, h1: [30, -46], h2: [26, -42], ...f }); });
  }

  function meal({ now, p, B }) {
    const v = cam(p, now), F = LAKE.floor, ask = B.set === 'ask'; X.lake(v, now, { time: ask ? 'day' : 'dawn', far: 1 });
    lens(v, 1, () => {
      const o = { ...SIT }, give = p.give, k = B.at.startsWith('第三次') || B.at.startsWith('你什么都知道') ? 0.5 : 0; X.basket(52, F + 16, 0.9, { loaf: ask ? 2 : 5 });
      
      person('john', 268, F + (ask ? -2 : 2), { ...o, face: -1, h1: [18, -28] }); person('andrew', 302, F + 8, { ...o, face: -1, h1: [18, -28] }); person('bartholomew', 334, F + 2, { ...o, face: -1 }); person('jamesalph', 366, F + 9, { ...o, face: -1 }); person('james', 396, F + 3, { ...o, face: -1 }); person('thomas', 426, F + 8, { ...o, face: -1 });
      fishFire(158, F + 12, now, ask ? 0.7 : 1, ask ? 0 : 1); X.jesus(106, F + 8, now, { h: LIGHT.sit + 6, lean: 0.12 + 0.12 * k, bright: 1.05, to: [196, 214], grip: give });
      person('peter', 226, F + 14, { ...o, face: -1, nod: p.nod, lean: p.lean + 0.06, h1: give > 0.3 ? [28, -44] : ask ? [16, -24] : [18, -30], h2: give > 0.3 ? [24, -38] : undefined, ...lit(0.5) }); if (give > 0.05) X.A.loaf(lerp(120, 197, cl(give)), lerp(206, 219, cl(give)), 0.95);
    });
  }
  function flock({ now, p, B }) {
    const v = cam(p, now); X.hillside(v, now, { time: 'day', crowd: 0, lake: 1 }); const w = p.pt > 0.05 ? 1 : 0;
    lens(v, 1, () => { const N = Math.round(p.n), at = [[214, 0.62], [180, 1], [256, 0.95], [146, 1.05], [292, 0.9], [232, 0.55], [104, 1], [66, 0.6], [330, 0.9], [30, 1.05], [118, 0.6], [-8, 0.95]];
      if (w) { person('peter', 214, HILL.y(214) + 12, { step: now * 4, h1: [24, -66], a: cl(p.pt * 2) }); fade(cl(p.pt * 2), () => S.staff(238, HILL.y(214) + 12, 108, 1)); }
      for (let n = 0; n < N; n++) { const [x, k] = at[n]; if (w && Math.abs(x - 214) < 24) continue; sheep(x, HILL.y(x) + 14 + (n % 3) * 9, k * 1.15, now + n, n % 4 === 3 ? '#e2d4bb' : '#f6efe0', n % 3 === 2 && !w ? -1 : 1, w ? 0 : 0.5 + 0.5 * Math.sin(now * 0.9 + n * 1.7)); } });
  }
  /** 老了的彼得：伸着手，别人束着他的腰带，领他走 */
  function led({ now, p, B }) {
    const v = cam(p, now), st = walker(p, B)('x'); X.road(v, now, { time: 'dusk' });
    lens(v, 1, () => { const x = p.x; person('gsoldier', x + 82, 256, { step: st, h2: [-22, -50] }); limb([[x + 60, 206], [x + 34, 214], [x + 5, 207]], '#7a5634', 3); person('peterold', x, 258, { step: st === null ? null : st + 1, lean: 0.16, nod: 0.1, h1: [36, -66], h2: [32, -60] }); person('gsoldier', x - 66, 256, { step: st === null ? null : st + 2 }); spear(x - 52, 256, 116); });
  }
  function trail({ now, p, B }) {
    const v = cam(p, now), F = LAKE.floor + 8, u = p.x, st = walker(p, B)('x', 60); X.lake(v, now, { time: 'day', nets: 1, far: 2, boat: 1 });
    lens(v, 1, () => { coals(286, F + 4, 0.9, now, 0.3); for (const [who, x] of [['andrew', 322], ['james', 350], ['thomas', 380]]) person(who, x, F, { ...SIT, face: -1 });
      const first = B.at.startsWith('「你跟从我吧'), jx = lerp(188, -40, u) - (first ? 0 : 0), px = lerp(246, 42, u), jn = lerp(308, px + 96, p.jn); X.jesus(jx, F, now, { lean: -0.12 }); person('john', jn, F - 2, { face: -1, step: p.jn > 0.02 ? st ?? walker(p, B)('jn', 60) : null, ...(p.jn > 0.02 ? {} : SIT) }); person('peter', px, F + 4, { face: p.look > 0.5 ? 1 : -1, step: st, sit: first ? 1 : 0, seat: 8, legs: first ? 'cross' : 'front', h1: p.look > 0.5 && B.at.startsWith('走出') ? [26, -60] : undefined, ...lit(0.4) }); for (let n = 0; n < 12; n++) { const x = jx + 26 + n * 16; if (x < 210) oval(x, F + 8 + (n % 2) * 5, 5, 1.8, 'rgba(120,90,60,.4)'); } });
  }
  function talk({ now, p }) {
    const v = cam(p, now); X.A.street(v, now, { time: 'day' });
    lens(v, 1, () => { const l = (n) => 0.16 + 0.05 * Math.sin(now * 2 + n); person('man', 70, 250, { h1: [24, -78], lean: l(0) }); person('woman', 112, 249, { face: -1, lean: l(1) }); person('elder', 156, 252, { face: 1, h1: [24, -76], lean: l(2) }); person('hired2', 200, 250, { face: -1, lean: l(3) }); person('woman2', 262, 252, { h1: [26, -78], lean: l(4) }); person('andrew', 306, 251, { face: -1, lean: l(5) }); });
  }
  function write({ now, p }) {
    const v = cam(p, now); S.wash(['#2a2038', '#4a3444'], -100, 230);
    lens(v, 1, () => { box(-1600, -900, 3600, 1130, '#4f3d48'); for (let n = 0; n < 24; n++) box(-500 + n * 50, 30 + RN[n + 8] * 140, 18, 2.6, 'rgba(20,12,30,.25)', 1); box(276, 66, 60, 74, '#6b5448', 2); box(282, 72, 48, 62, '#1c2350'); for (const [x, y] of [[294, 86], [316, 98], [302, 118]]) oval(x, y, 1.2, 1.2, '#f1ecd8'); limb([[306, 72], [306, 134]], '#6b5448', 3); box(40, 104, 90, 5, '#6b4a38', 1); for (let n = 0; n < 5; n++) box(48 + n * 15, 92 - (n % 2) * 4, 11, 12 + (n % 2) * 4, '#c9b48a', 3); S.flat(230, '#3a2c38');
      person('johnold', 134, 246, { sit: 1, seat: 28, lean: 0.26, nod: 0.22, h1: [44, -61 + Math.sin(now * 5)], h2: [30, -55] }); box(112, 218, 40, 7, '#7d5a3e', 2); for (const u of [116, 142]) box(u, 224, 6, 24, '#5f4230');
      box(156, 194, 120, 8, '#8a5f42', 2); for (const u of [164, 260]) box(u, 200, 7, 48, '#5f4230'); X.A.scroll(204, 189, 1.15, 1); limb([[178, 185 + Math.sin(now * 5)], [187, 165]], '#e9dcc0', 2.2); S.oil(252, 193, 1.2, now); glow(214, 176, 120, 0.4, '255,200,120'); });
  }
  /** 四扇拱窗，四个他写过的人 */
  function four({ s, now, p }) {
    const v = cam({ ...p, cx: 70 + 340 * (ramp(s, 1.6, 2.6) + ramp(s, 4.2, 5.2) + ramp(s, 6.8, 7.8)) / 3, z: 1.7 }, now); S.wash(['#2a2038', '#4a3444'], -100, 230);
    lens(v, 1, () => { box(-1600, -900, 3600, 2000, '#54424c'); S.flat(248, '#3a2c38');
      const win = (x, sky, f) => { const w = 48; const arch = (e) => { g.beginPath(); g.moveTo(x - w - e, 244 + e); g.lineTo(x - w - e, 120); g.arc(x, 120, w + e, Math.PI, 0); g.lineTo(x + w + e, 244 + e); g.closePath(); }; arch(6); g.fillStyle = '#c9a878'; g.fill(); g.save(); arch(0); g.clip(); box(x - 60, 40, 120, 230, sky[0]); box(x - 60, 172, 120, 90, sky[1]); f(); g.restore(); };
      win(60, ['#8fc0d4', '#d9bd8c'], () => { S.well(82, 240, 0.8); person('samaritan', 44, 240, { k: 0.95, h1: [22, -52] }); jar(66, 188, 0.6); });
      win(180, ['#b5d3d0', '#cbb48e'], () => { glow(196, 100, 70, 0.8, '255,240,190'); person('blind', 178, 241, { k: 0.95, nod: -0.3, h1: [14, -84], h2: [10, -90] }); });
      win(300, ['#7d6a5c', '#a89078'], () => { g.beginPath(); g.moveTo(274, 244); g.lineTo(274, 150); g.arc(302, 150, 28, Math.PI, 0); g.lineTo(330, 244); g.closePath(); g.fillStyle = '#2a2028'; g.fill(); person('lazarus', 300, 242, { k: 0.95, h1: [12, -54], h2: [8, -52] }); for (const y of [172, 184, 196, 208]) limb([[290, y], [311, y + 3]], '#f1e8d4', 4); limb([[311, 211], [318, 230]], '#f1e8d4', 3); glow(262, 200, 60, 0.6, LIGHT.rim); });
      win(420, ['#1a2350', '#3d3a60'], () => { coals(398, 240, 0.6, now); person('peter', 434, 242, { k: 0.95, face: -1, nod: 0.45, h1: [27, -44], h2: [23, -40], rim: 0.3, rimC: '255,150,80' }); }); });
  }
  /** 写不完的书：书卷一堆一堆，堆到天上 */
  function books({ now, p }) {
    const v = cam(p, now); S.sky('night', v, now, { sun: null, hills: ['#262c5c', '#1f2450'], y: 210 });
    const pile = (x, base, rows, k, c0) => { for (let r = 0; r < rows; r++) { const m = Math.max(1, Math.round((rows - r) * 0.7)); for (let n = 0; n < m; n++) { const w = 40 * k, xx = x + (n - (m - 1) / 2) * w * 1.06 + (RN[(r * 7 + n) % 590] - 0.5) * 6, y = base - r * 11 * k; box(xx - w / 2, y - 10 * k, w, 10 * k, ['#e6d3a8', '#d8c090', '#efe2c0', '#c9ae7c'][(r * 3 + n + c0) % 4], 4 * k); box(xx - 3 * k, y - 10 * k, 6 * k, 10 * k, ['#a8433f', '#3f6f9f', '#5f7f4a'][(r + n * 2 + c0) % 3]); } } };
    lens(v, 0.5, () => { S.flat(214, '#1d2350'); for (const [x, r] of [[-180, 18], [-40, 24], [110, 20], [300, 26], [450, 19], [620, 23]]) pile(x, 220, Math.round(lerp(4, r, p.up)), 0.8, x & 3); }); lens(v, 0.5, () => X.dim(0.22, '24,26,72'));
    lens(v, 1, () => { S.flat(246, '#2a2c58'); pile(-30, 262, Math.round(lerp(3, 9, p.up)), 1, 1); pile(440, 264, Math.round(lerp(4, 13, p.up)), 1, 2); person('johnold', 196, 264, { nod: -0.3 * p.up, h1: [10, -50] }); S.oil(232, 264, 1.4, now); glow(200, 210, 150, 0.4, '255,206,130'); });
  }
  function ash({ now, p }) {
    const v = cam(p, now), F = LAKE.floor; X.lake(v, now, { time: 'day', nets: 0, far: 2, boat: 1 });
    lens(v, 1, () => { const x = 186; coals(x, F + 12, 1, now, lerp(0.5, 0.02, p.out)); fade(p.out, () => { for (let n = 0; n < 12; n++) oval(x - 24 + n * 4.4, F + 9 + (n % 3) * 2, 6, 3, n % 2 ? '#b8b0aa' : '#8f8784'); }); const u = ((now * 0.2) % 1 + 1) % 1; oval(x + Math.sin(now) * 4, F - 4 - u * 40, 3 + u * 6, 3 + u * 5, `rgba(235,230,224,${0.25 * (1 - u)})`);
      for (let r = 0; r < 2; r++) for (let n = 0; n < 30; n++) { const q = x - 54 - n * 13 - r * 5, y = F + 20 - n * 0.7 + r * 11 + (n % 2) * 4, k = Math.max(0.3, 1 - n * 0.02); oval(q, y, 5.4 * k, 2.2 * k, 'rgba(120,88,56,.5)'); }
      X.jesus(-128, F - 2, now, { h: 70, lean: -0.08 }); person('peter', -96, F - 1, { k: 0.66, face: -1, step: now * 4 }); person('john', -62, F, { k: 0.66, face: -1, step: now * 4 + 1 }); });
  }
  return { shore, sea, dawn: sea, beach, landed: beach, yard, meal, ask: meal, flock, led, trail, talk, write, four, books, ash };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
