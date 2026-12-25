// 《妙法莲华经》第 10 章，「讲成故事」：离佛最近的两个人一直没有听到自己的名字。佛讲起他和阿难同一天出发；阿难全都想起来了；罗睺罗是儿子；两千棵树一起亮。
// 佛只画光；从前发心的那两个人也画成两团小光（金的是佛的前身，橙的是阿难的前身）。
import { cl, lerp, makeFilm } from './kit.js';
import { PEAK, lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const HILL = { cx: 320, cy: 160, z: 1.2, ask: 0, an: 0, ra: 0, two: 0, new8: 0, smile: 0, joy: 0, bowl: 1, look: 0 };
const START = {
  hill: HILL, hillCall: { ...HILL, ask: 1, two: 1, cx: 330, cy: 166, z: 1.4 }, hillNew: { ...HILL, ask: 1, two: 1, new8: 1, cx: 150, cy: 150, z: 1.1 }, hillRa: { ...HILL, ask: 1, two: 1, cx: 390, cy: 180, z: 1.7 }, hillTwo: { ...HILL, ask: 1, two: 1, cx: 240, cy: 160, z: 1 }, hillEnd: { ...HILL, ask: 2, two: 1, cx: 200, cy: 150, z: 0.95 },
  town: { cx: 200, cy: 150, z: 1.1, x: 330 }, realm: { cx: 200, cy: 150, z: 0.9 }, serve: { cx: 60, cy: 160, z: 1.1, x: 20 }, old: { cx: 200, cy: 150, z: 0.95, spark: 0 }, road: { cx: 200, cy: 150, z: 0.95, g: 0 }, roadLate: { cx: 260, cy: 140, z: 1.1, g: 1 }, memory: { cx: 200, cy: 150, z: 1, on: 0 }, memLate: { cx: 200, cy: 180, z: 1.6, on: 1 },
  walk: { cx: 60, cy: 160, z: 1.1, x: 20 }, sons: { cx: 200, cy: 150, z: 1 }, night: { cx: 170, cy: 150, z: 1.1, go: 0 }, still: { cx: 200, cy: 160, z: 1.2 }, trees: { cx: 200, cy: 150, z: 1.5, on: 0 },
};
export const BEATS = chain(START, [
  ['阿难坐在佛座旁边', 'hill', 7, { cx: 372, cy: 176, z: 1.6 }],
  ['有一句话在他心里翻来翻去', 'hill', 6, { cx: 384, cy: 204, z: 2.7 }],
  ['他看了看旁边的罗睺罗', 'hill', 6, { look: 1, cx: 414, cy: 196, z: 2.3 }],
  ['两个人一起站了起来', 'hill', 7, { look: 0, ask: 1, cx: 380, cy: 182, z: 1.7 }],
  ['我们的父亲、生养者', 'hill', 6, { cx: 350, cy: 164, z: 1.5 }],
  ['走到哪里，都有人指着他们', 'town', 8, { x: 176, cx: 200, cy: 164, z: 1.35 }],
  ['从早上到现在', 'hillCall', 6, { two: 0, cx: 400, cy: 200, z: 2.2 }],
  ['后面又有两千个人站了起来', 'hillCall', 7, { two: 1, cx: 60, cy: 164, z: 1.1 }],
  ['佛先叫了阿难', 'hillCall', 6, { cx: 356, cy: 176, z: 1.9 }],
  ['又亮又透，像一块蓝色的宝石', 'realm', 8, { cx: 210, cy: 140, z: 1.15 }],
  ['还有数不清的佛等着他去侍奉', 'serve', 9, { x: 470, cx: 470 }],
  ['阿难忍不住笑了一下', 'hillCall', 6, { smile: 1, cx: 382, cy: 196, z: 2.8 }],
  ['法会里有八千位菩萨', 'hillNew', 7, { cx: 110, cy: 140, z: 1.3 }],
  ['他们没有说出口', 'hillNew', 6, { cx: 256, cy: 150, z: 1.4 }],
  ['那一天，有另一位佛在说法', 'old', 7, { cx: 214, cy: 156, z: 1.15 }],
  ['我和阿难曾在同一刹那', 'old', 7, { spark: 1, cx: 140, cy: 200, z: 2.1 }],
  ['两个人，从同一个地方出发', 'road', 6, { cx: 150, cy: 176, z: 1.4 }],
  ['一个最爱听', 'road', 7, { g: 0.12, cx: 130, cy: 180, z: 1.9 }],
  ['另一个听完一句', 'road', 9, { g: 0.72, cx: 270, cy: 136, z: 1.25 }],
  ['后来，一个成了佛', 'roadLate', 8, { g: 1.6, cx: 220, cy: 130, z: 0.95 }],
  ['八千位菩萨看看佛', 'hillNew', 6, { look: 0, cx: 250, cy: 160, z: 1.05 }],
  ['正法宝藏的守护者', 'hillCall', 6, { smile: 0, cx: 376, cy: 190, z: 2.3 }],
  ['阿难想起来了', 'memory', 6, { on: 0.2, cx: 200, cy: 170, z: 1.7 }],
  ['一位佛的声音，又一位佛的声音', 'memory', 9, { on: 1, cx: 200, cy: 140, z: 0.9 }],
  ['他也想起了自己许过的愿', 'memLate', 7, { cx: 206, cy: 196, z: 2.3 }],
  ['阿难把手里的钵捧紧了些', 'bowl', 7, { cx: 200, cy: 150, z: 1.2 }],
  ['佛转向罗睺罗', 'hillRa', 6, { cx: 384, cy: 178, z: 1.8 }],
  ['往后每遇到一位佛', 'walk', 9, { x: 470, cx: 470, z: 1.2 }],
  ['等阿难成了佛', 'hillRa', 6, { look: 1, cx: 414, cy: 194, z: 2.4 }],
  ['佛出家以前是一位王子', 'night', 9, { go: 1, cx: 216, cy: 158, z: 1.3 }],
  ['他也是我的儿子', 'hillRa', 6, { look: 0, cx: 384, cy: 170, z: 1.6 }],
  ['罗睺罗平日话不多', 'still', 8, { cx: 196, cy: 190, z: 1.9 }],
  ['罗睺罗这不为人知的修行', 'hillRa', 6, { ra: 1, cx: 430, cy: 196, z: 2.4 }],
  ['过了好一会儿才抬起来', 'hillRa', 7, { ra: 0, cx: 432, cy: 200, z: 3 }],
  ['那两千个人还站着', 'hillTwo', 7, { cx: 90, cy: 170, z: 1.35 }],
  ['看见了，世尊', 'hillTwo', 6, { cx: 384, cy: 190, z: 2.2 }],
  ['这两千个人会一起往前走', 'march', 8, { cx: 220, cy: 150, z: 1.1 }],
  ['他们会散在十方', 'trees', 9, { on: 1, z: 0.9 }],
  ['两千位佛，名字也一样', 'trees', 7, { cx: 330, cy: 130, z: 1.2 }],
  ['两千个人高兴极了', 'hillEnd', 7, { ask: 1.4, joy: 1, cx: 90, cy: 160, z: 1.4 }],
  ['阿难回到佛座旁边坐下', 'hillEnd', 7, { ask: 2, joy: 0.4, cx: 380, cy: 192, z: 2 }],
  ['弟子们都轮到了', 'hillEnd', 8, { joy: 0, cx: -200, cy: 176, z: 1.35 }],
]);
Object.assign(START, { bowl: { cx: 200, cy: 150, z: 1 }, march: { cx: 200, cy: 150, z: 0.95 } });

const sets = (K) => {
  const { g } = K, S = lotusStage(K), { poly, limb, oval, glow, lens, person, monk, buddha, listeners, sitter, walker, seat, cam, flat, curve, shape, u1, tree, lights } = S;
  const lay = (now) => { for (const [w, x, y] of [['layman', -330, 246], ['laywoman', -282, 250], ['farmer', -236, 246], ['woman', -190, 251], ['smith', -142, 246], ['laywoman', -96, 250]]) person(w, x, y, { sit: 1, seat: 9, legs: 'cross', h1: [15, -40], h2: [14, -38], breath: Math.sin(now * 1.3 + x) * 0.5, nod: -0.05 }); };
  const hill = ({ now, p }) => {
    const v = cam(p, now); S.peak(v, now, { time: 'day' });
    lens(v, 1, () => {
      listeners(-620, 250, 200, 29, 2, 0.5, now, { lay: 0.6 }); listeners(500, 1000, 203, 16, 3, 0.5, now, { face: -1, o: 90 });
      // 站起来的两千人：一排排小人
      for (let r = 0; r < 2; r++) for (let n = 0; n < 16; n++) { const i = r * 16 + n, x = -60 + n * 19 + (r % 2) * 9 + RN[i] * 4, y = 226 + r * 12, up = cl(p.two * 1.8 - RN[i + 40] * 0.7); if (up > 0.5) walker(x, y, 0.62 + r * 0.06, i); else sitter(x, y, 0.62 + r * 0.06, i); }
      lay(now);
      if (p.new8 > 0.02) lights(-260, 236, 150, 17, 3, now, { k: 0.8, a: p.new8, c: '200,226,255' });
      seat(PEAK.seat, 232, 1); buddha(PEAK.seat, PEAK.light, now, { bright: 1 + p.joy * 0.25 });
      const A = p.ask, dn = A > 1.5 ? 0 : cl(A * 2 - 1), up = A > 1.5 ? 0 : cl(A * 2), late = A > 1.5 ? 1 : 0, ax = 392, rx = 442;
      const bow = 0.12 * dn;
      const one = (w, x, k, o) => { if (up < 0.04) monk(w, x, 247, { now, face: -1, k, ...o }); else if (dn < 0.4) person(w, x, 247, { k, face: -1, sit: 1 - up, seat: 9, h1: [18, -64], h2: [17, -62] }); else monk(w, x, 247, { now, face: -1, k, kneel: 1, palm: 1, bow, ...o }); };
      monk('gotami', 512, 247, { now, face: -1 });
      one('rahula', rx, 0.93, { nod: -0.06 + p.ra * 0.62 }); const lk = p.look > 0.5; if (lk) one('ananda', ax, 1, { face: 1, nod: 0.06 }); else one('ananda', ax, 1, { nod: -0.05 - p.smile * 0.1 });
      if (up < 0.04) S.bowl(ax - 32, 249, 0.95, 0); else S.bowl(ax - 34, 252, 0.95, 0);
    });
    if (p.joy > 0.02) lens(v, 1, () => { for (let n = 0; n < 46; n++) { const u = u1(RN[n] + now * (0.16 + RN[n + 9] * 0.1)), x = -260 + RN[n + 70] * 760, y = -30 + u * 270; glow(x, y, 7, 0.6 * p.joy, '200,240,255'); limb([[x, y - 4], [x, y + 2]], `rgba(240,252,255,${p.joy * 0.9})`, 2); } });
  };
  /** 一排佛：他一位接一位侍奉过去。who 走着的人 */
  const row = (who, now, p, B, on) => { const v = cam(p, now); S.space(v, now, { cs: ['#1f2458', '#5a4a80', '#c98a80'] }); lens(v, 1, () => {
    for (let n = 0; n < 7; n++) { const x = 90 + n * 120; oval(x, 240, 62, 11, 'rgba(236,226,255,.45)'); seat(x + 22, 238, 0.64, 1); buddha(x + 22, 180, now + n, { r: 12 }); if (!on && p.x > x - 34) S.bowl(x - 24, 242, 0.7, 1); }
    if (on) for (let n = 0; n < 16; n++) { const x = 20 + n * 32, near = cl((p.x + 12 - x) / 20); if (near > 0.02) { S.lotus(x, 256, 0.95 * near, ['#f09aac', '#7fc8d8', '#f0c46a', '#b79ae0'][n % 4], '#fff0e0'); } }
    const go = p.x < 462; person(who, p.x, on ? 252 : 254, { k: 0.86, step: go ? p.x / 7 : null, h1: [22, -56], h2: [19, -54], nod: 0.06 }); if (!on) S.bowl(p.x + 21, 254 - 48, 0.6, 1); lights(-300, 1000, 274, 64, 1, now, { k: 0.5, a: 0.5 }); }); };
  /** 从前的路：起点有树有佛，一条路上山 */
  const G = (u) => { const q = cl(u); return [lerp(150, 356, q), 224 - Math.pow(q, 1.3) * 132 + Math.sin(q * 9) * 5]; };
  const road = ({ now, p }) => { const v = cam(p, now); S.sky('dusk', v, now, { sun: [70, 118, 19], hills: ['#8f5a80', '#74507c'], y: 196 }); lens(v, 1, () => {
    poly([[-1600, 236], [130, 230], [230, 190], [300, 130], [348, 96], [380, 92], [430, 110], [520, 170], [700, 220], [1900, 236], [1900, 900], [-1600, 900]], '#a8745e'); poly([[348, 96], [380, 92], [430, 110], [520, 170], [700, 220], [1900, 236], [1900, 900], [500, 900], [420, 240]], '#8f5f56');
    const L = [], R = []; for (let n = 0; n <= 20; n++) { const [x, y] = G(n / 20), w = lerp(12, 3, n / 20); L.push([x - w, y + 4]); R.unshift([x + w, y + 8]); } poly([[60, 262], ...L, ...R, [150, 268]], '#f0c891');
    S.blossom(40, 244, 1.5, now, '#e3937c', '#c4705f'); if (p.g < 1.1) { seat(56, 250, 0.7); buddha(56, 186, now, { r: 14 }); }
    const [x, y] = G(p.g), fin = cl(p.g * 2 - 2.1); if (p.g > 0.05) for (let n = 0; n < 9; n++) { const u = p.g > 1 ? n / 9 : p.g * n / 9, [a, b] = G(u); oval(a, b + 4, 1.8, 1.4, 'rgba(255,248,214,.8)'); }
    if (fin < 0.5) { const go = p.g > 0.02 && p.g < 0.99; glow(x, y - 20, 30, 0.6); person('strider', x, y + 6, { k: lerp(0.62, 0.42, cl(p.g)), step: go ? now * 6 : null, lean: go ? 0.12 : 0.02 }); } else { seat(362, 100, 0.5); buddha(362, 54, now, { r: 13 * fin }); }
    const ax = p.g > 1.1 ? 316 : 118, ay = p.g > 1.1 ? 116 : 232; glow(ax, ay - 8, 26, 0.5, '255,196,120'); person('hearer', ax, ay + 16, { k: p.g > 1.1 ? 0.42 : 0.62, face: p.g > 1.1 ? 1 : -1, sit: 1, seat: 9, legs: 'cross', nod: -0.1, h1: [16, -34], h2: [14, -32] }); // 爱听的那一个
    const sx = p.g > 1.1 ? 350 : 70, sy = p.g > 1.1 ? 58 : 188; for (let n = 0; n < 6; n++) { const u = u1(n / 6 + now * 0.16); oval(lerp(sx, ax, u), lerp(sy, ay - 10, u) - Math.sin(u * Math.PI) * 14, 2, 2, `rgba(255,250,220,${Math.sin(Math.PI * u)})`); }
    if (p.g < 1.1) for (let n = 0; n < 9; n++) { const t = n * 0.7 + now * 0.4; oval(ax + Math.cos(t) * (12 + (n % 3) * 3), ay - 8 + Math.sin(t) * (12 + (n % 3) * 3), 1.6, 1.6, 'rgba(255,240,196,.9)'); }
  }); };
  return {
    hill, hillCall: hill, hillNew: hill, hillRa: hill, hillTwo: hill, hillEnd: hill, road, roadLate: road,
    town({ now, p }) { const v = cam(p, now); S.street(v, now, { deck: 0 }); lens(v, 1, () => { const go = p.x > 180, st = go ? p.x / 7 : null; for (const [w, x, f, h] of [['laywoman', 40, 1, [30, -84]], ['merchant', 84, 1, [26, -40]], ['farmer', 332, -1, [32, -80]], ['child', 366, -1, [22, -62]]]) person(w, x, 240, { face: f, k: w === 'child' ? 0.6 : 1, h1: h }); person('ananda', p.x, 246, { face: -1, step: st, h1: [20, -50], h2: [17, -48] }); S.bowl(p.x - 20, 200, 0.8, 0); person('rahula', p.x + 56, 246, { face: -1, k: 0.93, step: st === null ? null : st + 1 }); }); },
    /** 琉璃的国土：蓝而透亮的地，长旗 */
    realm({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: [80, 70, 18], hills: null }); lens(v, 0.5, () => { flat(196, '#7fc0d0'); for (let n = -7; n < 14; n++) S.banner(n * 60, 200, 60 + RN[n + 12] * 20, n % 2 ? '#e98a7a' : '#f0b451', now); }); lens(v, 1, () => { flat(210, '#4fa0c4'); for (let n = -10; n < 18; n++) poly([[n * 70, 210], [n * 70 + 30, 210], [n * 100 - 120, 420], [n * 100 - 190, 420]], n % 2 ? 'rgba(170,226,240,.35)' : 'rgba(40,110,160,.25)'); seat(210, 232, 1.1); buddha(210, 132, now, { r: 24 }); oval(210, 262, 46, 12, 'rgba(255,240,190,.45)'); for (const [x, h, c] of [[70, 170, '#c2413c'], [350, 170, '#3a979c'], [-60, 150, '#f0b451'], [480, 150, '#e98a7a']]) { S.banner(x, 238, h, c, now); oval(x, 238 - h, 4, 5, '#fff0c0'); } lights(-500, 160, 226, 32, 2, now, { k: 0.7 }); lights(262, 900, 226, 32, 2, now, { k: 0.7, o: 80 }); }); },
    serve: ({ now, p, B }) => row('ananda', now, p, B, 0), walk: ({ now, p, B }) => row('rahula', now, p, B, 1),
    old({ now, p }) { const v = cam(p, now); S.peak(v, now, { time: 'dusk', fig: 0, crag: 0 }); lens(v, 1, () => { S.blossom(330, 224, 1.7, now, '#e3937c', '#c4705f'); listeners(-620, 250, 203, 29, 3, 0.5, now, { o: 40 }); listeners(420, 1000, 203, 19, 3, 0.5, now, { face: -1, o: 130 }); seat(PEAK.seat, 232, 1); buddha(PEAK.seat, PEAK.light, now); const k = p.spark, pop = 1 + 0.5 * Math.sin(cl(k) * Math.PI); for (const [x, w, c] of [[112, 'strider', '255,220,130'], [160, 'hearer', '255,196,120']]) { glow(x, 212, 34 + 30 * k, (0.2 + k * 0.5) * pop, c); person(w, x, 254, { sit: 1, seat: 9, legs: 'cross', nod: -0.08, h1: [16, -34], h2: [14, -32] }); if (k > 0.3) for (let n = 0; n < 6; n++) { const u = u1(n / 6 + now * 0.3); oval(x + Math.sin(n * 2 + u * 4) * 5, 210 - u * 40, 1.8, 1.8, `rgba(255,248,214,${k * (1 - u)})`); } } }); },
    /** 想起来了：四面八方的佛的光，话像光点流到他耳边 */
    ...Object.fromEntries(['memory', 'memLate'].map((q) => [q, ({ now, p }) => { const v = cam(p, now); S.space(v, now, { cs: ['#141338', '#3a2c66', '#a8707e'] }); lens(v, 1, () => { oval(200, 250, 120, 14, 'rgba(236,226,255,.35)'); for (let n = 0; n < 12; n++) { const t = Math.PI + (n + 0.5) / 12 * Math.PI, R0 = 150 + (n % 3) * 46, x = 200 + Math.cos(t) * R0 * 1.25, y = 200 + Math.sin(t) * R0 * 0.94, on = cl(p.on * 13 - n); if (on < 0.02) continue; buddha(x, y, now + n, { r: 8 + (n % 3) * 1.5, a: on, still: 1 }); for (let m = 0; m < 4; m++) { const u = u1(m / 4 + now * 0.22 + RN[n]); oval(lerp(x, 194, u), lerp(y, 172, u) - Math.sin(u * Math.PI) * 12, 1.8, 1.8, `rgba(255,248,214,${on * Math.sin(Math.PI * u)})`); } } monk('ananda', 200, 250, { now, nod: -0.12 * cl(p.on * 3), palm: q === 'memLate' ? 1 : 0.2 }); S.bowl(234, 252, 0.9, 0); }); }])),
    /** 近景：手里的钵，里面映着光 */
    bowl({ now, p }) { const v = cam(p, now); S.wash(['#e8b98a', '#f0c996', '#d9a878'], 0, 260); lens(v, 1, () => { shape('#f0a64a', () => { g.moveTo(-600, 500); g.lineTo(-600, 40); g.quadraticCurveTo(20, -60, 130, -160); g.lineTo(300, -160); g.quadraticCurveTo(420, -40, 1000, 30); g.lineTo(1000, 500); }); poly([[150, -160], [250, -160], [120, 500], [-120, 500]], '#c9822e'); for (let n = 0; n < 6; n++) curve('#d98f36', 3, () => { g.moveTo(290 + n * 26, -120); g.quadraticCurveTo(330 + n * 40, 120, 280 + n * 60, 420); });
      const sk = '#b98058', dk = '#9a6644'; for (const s of [-1, 1]) { limb([[200 + s * 330, 330], [200 + s * 92, 216]], sk, 44); limb([[200 + s * 330, 330], [200 + s * 210, 272]], '#f0a64a', 66); }
      shape('#8a5232', () => { g.moveTo(110, 128); g.quadraticCurveTo(114, 236, 200, 240); g.quadraticCurveTo(286, 236, 290, 128); }); shape('#a5673f', () => { g.moveTo(110, 128); g.quadraticCurveTo(114, 226, 186, 236); g.quadraticCurveTo(136, 200, 140, 132); }); oval(200, 128, 90, 24, '#c98a55'); oval(200, 131, 81, 19, '#5d3524'); glow(200, 132, 70, 0.75, '255,220,140'); oval(200 + Math.sin(now * 0.7) * 3, 134, 22, 5.6, 'rgba(255,240,190,.85)');
      for (const s of [-1, 1]) { oval(200 + s * 92, 208, 24, 28, sk, s * 0.5); for (let n = 0; n < 4; n++) { limb([[200 + s * (94 - n * 4), 192 + n * 12], [200 + s * (58 - n * 5), 200 + n * 12]], dk, 13); limb([[200 + s * (94 - n * 4), 191 + n * 12], [200 + s * (58 - n * 5), 199 + n * 12]], sk, 11); } limb([[200 + s * 100, 190], [200 + s * 92, 150]], sk, 13); } }); },
    /** 那一夜：床上的母子，走到门口的那团光停了一下 */
    night({ now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 0.5 }); lens(v, 1, () => { S.couch(120, 238, 1.15, '#e98a7a', '#c4633f'); S.sleeper('yasodhara', 112, 200, 0.95, now, 1); S.baby(172, 196, 0.8, now); S.oil(38, 236, 1, now); const x = lerp(236, 330, cl(p.go)); S.siddhartha(x, 166, now, { r: 13, bright: 0.8 }); S.curtain(300, 70, 90, 168, now, { open: 0.75 }); }); },
    /** 没有人看见的功夫：天还没亮，树林里只有他一个人 */
    still({ now, p }) { const v = cam(p, now); S.forest(v, now, { time: 'night', deep: 0.7 }); lens(v, 1, () => { S.grass(196, 250, 1); monk('rahula', 196, 246, { now, k: 0.95 }); glow(196, 206, 60, 0.28); for (let n = 0; n < 8; n++) { const x = 70 + RN[n] * 260, y = 150 + RN[n + 8] * 80, q = 0.5 + 0.5 * Math.sin(now * 1.6 + n * 2); glow(x + Math.sin(now * 0.5 + n) * 8, y, 7, q, '214,240,150'); } S.deer(330, 246, 0.8, now, -1, 1); }); },
    march({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: [330, 120, 22], hills: ['#9a7a9c', '#8a7a94'], y: 196 }); lens(v, 1, () => { flat(212, '#d9b088'); poly([[-1600, 220], [1900, 214], [1900, 262], [-1600, 276]], '#efcf9c'); for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) { const x = -280 + u1((n + RN[n + r * 24] * 0.4 + now * 0.35) / 24) * 960; walker(x, 226 + r * 15, 0.72 + r * 0.12, n * 3 + r, { step: now * 4 + n + r * 2 }); } }); },
    /** 一个世界一棵树，两千棵树一起亮 */
    trees({ now, p }) { const v = cam(p, now), on = cl(p.on * 2.4 - 1.3); S.space(v, now, { clouds: 0, cs: ['#0a0e2c', '#1b1f52', '#4a3a78'] }); lens(v, 1, () => { for (let r = 0; r < 4; r++) for (let n = 0; n < 11; n++) { const i = r * 11 + n, k = [0.42, 0.56, 0.74, 0.6][r], x = -330 + n * 104 + (r % 2) * 52 + RN[i] * 20, y = [34, 104, 190, 268][r] + RN[i + 50] * 12; if (Math.abs(x - 200) > 480) continue; poly([[x - 40 * k, y], [x + 40 * k, y], [x + 14 * k, y + 20 * k], [x - 16 * k, y + 18 * k]], '#3a3468'); oval(x, y, 41 * k, 7 * k, on > 0.5 ? '#a9c47c' : '#3f4478'); if (on > 0.05) glow(x, y - 14 * k, 44 * k, on, '255,220,140'); tree(x, y, 0.62 * k, on > 0.5 ? '#6fae6a' : '#34487a', on > 0.5 ? '#528f56' : '#2a3a66'); if (on < 0.6) sitter(x + 1, y + 2, 0.42 * k, i); if (on > 0.05) { oval(x, y - 11 * k, 7 * k * on, 8.4 * k * on, '#fff6d2'); } } if (on > 0.3) for (let n = 0; n < 7; n++) S.banner(-40 + n * 84, 176 - (n % 2) * 74, 26, n % 2 ? '#e98a7a' : '#f0b451', now); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
