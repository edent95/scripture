// 《启示录》第 15 章，「讲成故事」的写法：最后的七位天使。约翰看见玻璃海里掺着火，海上站着胜过了兽的人，唱一首他从小就会的歌；殿开了，七只金碗递出来，烟满了，大家站在门外等。
// 天上的宝座、活物、长老在 patmos-stage.js；使者只画光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { LAMPS, PATMOS_FOLK, patmosStage } from './patmos-stage.js';

const W = (h, skin, more = {}) => ({ ...FOLK.man, skin, hair: h, beard: undefined, wrap: undefined, top: '#fbf7ec', cloth: '#fbf7ec', shade: '#d9d1be', sash: '#e6bd62', edge: '#f4cf7d', ...more });
const FOLKS = { ...PATMOS_FOLK, s1: W('#2a1c1a', '#a26a44'), s2: W('#1d1518', '#7a4a30'), s3: W('#5a3a2a', '#b57c55'), s4: W('#cfc6ba', '#96603c', { beard: '#cfc6ba' }), s5: W('#2a1c1a', '#a26a44', { beard: '#2a1c1a' }) };
const GLASS = { cx: 200, cy: 150, z: 0.9, fire: 0, folk: 0, play: 0, jx: 60, hush: 0 };
const TEMPLE = { cx: 200, cy: 140, z: 0.9, open: 0, out: 0, give: 0, smoke: 0, still: 0 };
const START = {
  seven: { cx: 200, cy: 130, z: 0.9, a: 0 }, page: { cx: 120, cy: 130, z: 1.3, lines: 0.1, hand: 1 },
  before: GLASS, glass: { ...GLASS, fire: 1 }, glass2: { ...GLASS, fire: 1, folk: 1, play: 1, jx: 96 },
  redsea: { cx: 200, cy: 140, z: 0.95, x: 0 }, nations: { cx: 200, cy: 150, z: 1, knee: 0 },
  temple: TEMPLE, temple2: { ...TEMPLE, open: 1, out: 1 }, temple3: { ...TEMPLE, open: 1, out: 1, give: 1 },
  lamps: { cx: 150, cy: 180, z: 1.3 }, bowls: { cx: 200, cy: 130, z: 1, inc: 0, wrath: 0 },
};
export const BEATS = chain(START, [
  ['七位天使站在那里', 'seven', 8, { cx: 200, cy: 140, z: 1, a: 1 }],
  ['要来的是七样灾害', 'seven', 7, { cx: 130, cy: 190, z: 1.7 }],
  ['老人把这句写下来', 'page', 7, { cx: 130, cy: 112, z: 1.6, lines: 0.32 }],
  ['宝座前面那片海', 'before', 7, { cx: 200, cy: 150, z: 0.95 }],
  ['现在玻璃底下有火', 'glass', 8, { cx: 200, cy: 220, z: 1.6, fire: 1 }],
  ['海面上有人', 'glass', 7, { cx: 180, cy: 180, z: 1.15, folk: 1, jx: 96 }],
  ['这些是「胜过了兽」的人', 'glass', 8, { cx: 270, cy: 200, z: 1.7, folk: 1 }],
  ['约翰记得自己写过', 'page', 7, { cx: 130, cy: 150, z: 1.4, lines: 0.62 }],
  ['琴响了', 'glass2', 7, { cx: 230, cy: 176, z: 1.2 }],
  ['他们唱的是', 'redsea', 9, { cx: 220, cy: 150, z: 1.05, x: 1 }],
  ['主啊，上帝，全能者', 'glass2', 8, { cx: 200, cy: 130, z: 0.86, play: 1.4 }],
  ['歌词里有些句子', 'glass2', 7, { cx: 104, cy: 196, z: 1.9, play: 1.4 }],
  ['因为只有你是圣洁的', 'nations', 9, { cx: 200, cy: 150, z: 0.95, knee: 1 }],
  ['天上的殿开了', 'temple', 8, { cx: 200, cy: 130, z: 1, open: 1 }],
  ['那七位天使从里面走出来', 'temple', 8, { cx: 190, cy: 150, z: 1.15, open: 1, out: 1 }],
  ['他们从他面前过去', 'temple2', 7, { cx: 110, cy: 190, z: 1.7 }],
  ['有一个走上前来', 'temple2', 8, { cx: 262, cy: 166, z: 1.3, give: 1 }],
  ['这种碗约翰见过', 'bowls', 7, { cx: 200, cy: 130, z: 1.05, inc: 1 }],
  ['现在碗里', 'bowls', 8, { cx: 200, cy: 130, z: 1.3, inc: 0, wrath: 1 }],
  ['烟是从殿里出来的', 'temple3', 8, { cx: 200, cy: 130, z: 1.05, smoke: 0.6 }],
  ['没有人能进殿', 'temple3', 8, { cx: 180, cy: 150, z: 1.15, smoke: 1 }],
  ['七位天使端着碗，站在门外', 'temple3', 7, { cx: 90, cy: 196, z: 1.6, smoke: 1, still: 1 }],
  ['大家都在等', 'temple3', 9, { cx: 200, cy: 140, z: 0.8, smoke: 1, still: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, FOLKS), R = patmosStage(S, K), { X, A } = R, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam } = S, m1 = (x) => ((x % 1) + 1) % 1;
  const john = (x, y, o) => person('johnold', x, y, o), stick = (x, y, h = 58) => limb([[x, y], [x + 1, y - h]], '#7a5232', 3.2);
  const curve = (pts, c, w = 0) => { g.beginPath(); g.moveTo(...pts[0]); for (const q of pts.slice(1)) g.quadraticCurveTo(...q); if (w) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(); } else { g.closePath(); g.fillStyle = c; g.fill(); } };
  /** 金碗，碗口中心 (x, y)。full 满的，pour 0–1 倒（光从碗边落下去，长 len） */
  const bowl = (x, y, k, now, { full = 1, pour = 0, len = 200, c = '255,120,70' } = {}) => put(x, y, k, () => { const r = pour * 1.75; if (pour > 0.3) { const q = g.createLinearGradient(0, 0, 0, len), a = cl(pour * 2 - 0.6); q.addColorStop(0, `rgba(${c},${0.95 * a})`); q.addColorStop(1, `rgba(${c},0)`); poly([[18, 12], [27, 12], [40 + Math.sin(now * 4) * 2, len], [8, len]], q); poly([[20, 12], [25, 12], [29, len * 0.8], [19, len * 0.8]], `rgba(255,236,190,${0.5 * a})`); } glow(0, 4, 54, 0.5, '255,214,130'); put(0, 6, 1, () => { curve([[-24, -6], [-22, 18, 0, 20], [22, 18, 24, -6]], '#d9a840'); curve([[4, 18], [22, 16, 24, -6], [16, 8, 4, 18]], '#b98d32'); box(-9, 18, 18, 5, '#e6bd62', 2); oval(0, -6, 24, 6, '#fbe9b8'); oval(0, -6, 20, 4.4, full > 0.02 ? `rgb(${Math.round(lerp(120, 226, full))},${Math.round(lerp(84, 96, full))},58)` : '#7a5626'); if (full > 0.3) glow(0, -8, 26, 0.7 * full, c); }, r); });
  const harp = (x, y, k = 1, now = 0, on = 1) => put(x, y, k, () => { curve([[-9, 13], [-14, -14, -3, -17], [9, -20, 14, -9]], '#d9a840', 4); limb([[-9, 13], [13, 3], [14, -9]], '#d9a840', 4); for (let n = 0; n < 5; n++) limb([[-7 + n * 4, 11 - n * 2], [-7 + n * 4.4 + Math.sin(now * 14 + n) * 0.7 * on, -13 + n * 0.8]], '#fff3c8', 0.9); });
  /** 宝座前的海，玻璃底下有一缕一缕的火 */
  const glass = ({ now, p }) => {
    const v = cam(p, now); R.heaven(v, now, { seats: 1, living: 1, host: 0.4, light: 1 });
    lens(v, 1, () => { if (p.fire > 0.02) { g.save(); g.beginPath(); g.rect(-1600, 212, 3600, 1200); g.clip(); fade(p.fire, () => { const q = g.createLinearGradient(0, 212, 0, 380); q.addColorStop(0, 'rgba(96,60,130,.35)'); q.addColorStop(1, 'rgba(110,26,52,.92)'); g.fillStyle = q; g.fillRect(-1600, 212, 3600, 1200); for (let n = 0; n < 40; n++) { const x = -300 + ((n * 83) % 1000) + Math.sin(now * 0.5 + n) * 22, y = 226 + (n % 7) * 17, w = 30 + (n % 5) * 14, f = Math.sin(now * 0.9 + n * 2); limb([[x - w, y], [x - w * 0.4, y - 5 * f], [x + w * 0.3, y + 5 * f], [x + w, y - 2 * f]], ['rgba(255,120,60,.95)', 'rgba(255,200,100,.95)', 'rgba(236,72,52,.95)'][n % 3], 2 + (n % 7) * 0.6); if (n % 5 === 0) glow(x, y, 60, 0.6, '255,140,70'); } }); g.restore(); for (let n = 0; n < 12; n++) { const x = -260 + n * 82; limb([[x, 218 + (n % 5) * 22], [x + 46, 218 + (n % 5) * 22]], 'rgba(255,255,255,.45)', 1.6); } }
      if (p.folk > 0.02) { for (let n = 0; n < 24; n++) { const x = 40 + n * 25 - (n % 2) * 6, y = 236 + (n % 3) * 5; fade(p.folk, () => { oval(x, y + 1, 6, 1.6, 'rgba(120,40,40,.25)'); A.little(x, y, 0.92, '#fffaf0', { skin: n % 3 ? '#a26a44' : '#6f4630', face: n % 2 ? -1 : 1 }); }); }
        [['s1', 196, 1], ['s2', 236, -1], ['s4', 276, 1], ['s3', 318, -1], ['s5', 362, -1], ['s2', 402, -1]].forEach(([w, x, f], n) => { const y = 266 + (n % 2) * 6, k = 0.62, pl = p.play > 0.02 ? Math.sin(now * 5 + n) * 3 : 0; fade(p.folk, () => { oval(x, y + 2, 13, 3, 'rgba(255,250,236,.55)'); person(w, x, y, { k, face: f, h1: [25, p.hush > 0.5 ? -56 : -58 + pl], h2: [15, -50], nod: p.play > 0.02 ? Math.sin(now * 1.6 + n) * 0.06 - 0.06 : 0.08 }); harp(x + f * 19 * k, y - 60 * k, 0.72, now, p.play); }); }); }
      if (p.play > 0.02) for (let n = 0; n < 24; n++) { const u = m1(now * 0.13 + n / 24), x = 190 + (n % 6) * 40 + Math.sin(u * 7 + n) * 14; oval(x, 226 - u * 190, 3, 1.7, `rgba(255,238,180,${cl(p.play) * 0.9 * Math.sin(u * 3.14)})`, -0.5); }
      const go = p.jx > 62 && p.jx < 95; person('johnold', p.jx, 276, { k: 0.8, step: go ? now * 5 : null, h1: [22, -46], nod: p.play > 1 ? Math.sin(now * 1.6) * 0.07 - 0.06 : 0, breath: p.play > 1 ? Math.sin(now * 2.2) * 1.4 : 0 }); limb([[p.jx + 18, 277], [p.jx + 19, 230]], '#7a5232', 2.8); });
  };
  /** 天上的殿：金柱子，两扇门，里面是光；约翰在左边，天使从门里出来排在门前 */
  const temple = ({ now, p }) => {
    const v = cam(p, now); wash(['#1c2560', '#5a56a0', '#c49ac0', '#f3cfc0']); lens(v, 0.12, () => S.stars(0.8, now)); lens(v, 0.4, () => { for (let n = 0; n < 12; n++) oval(-460 + n * 120, 190 + (n % 3) * 12, 110, 24, 'rgba(236,212,232,.45)'); });
    lens(v, 1, () => { const q = g.createLinearGradient(0, 214, 0, 400); q.addColorStop(0, '#dfe6f0'); q.addColorStop(1, '#6a86b8'); box(-1600, 220, 3600, 1200, q); for (let n = 0; n < 18; n++) limb([[-300 + n * 56, 232 + (n % 5) * 13], [-262 + n * 56, 232 + (n % 5) * 13]], 'rgba(255,255,255,.4)', 1.8);
      glow(236, 130, 300, 0.4 + 0.4 * p.open, '255,240,200'); for (let n = 0; n < 3; n++) box(106 - n * 12, 212 + n * 7, 260 + n * 24, 8, ['#fbe9b8', '#efcd84', '#dcb25e'][n], 2);
      poly([[100, 66], [236, 6], [372, 66]], '#e6bd62'); poly([[128, 62], [236, 16], [344, 62]], '#fbe9b8'); box(104, 64, 264, 14, '#d9a840'); limb([[104, 66], [368, 66]], '#fff3cc', 3); box(112, 78, 248, 134, '#c99a4a');
      box(188, 92, 96, 120, '#fffaf0'); const o = cl(p.open); if (o > 0.02) { glow(236, 150, 120, o, '255,255,246'); box(214, 152, 44, 30, `rgba(217,168,64,${0.75 * (1 - p.smoke)})`, 2); limb([[208, 158], [264, 158]], `rgba(251,233,184,${0.8 * (1 - p.smoke)})`, 2.6); }
      for (const s of [-1, 1]) { const w = lerp(48, 12, o); poly([[236 + s * 48, 88], [236 + s * (48 - w), 88 + o * 5], [236 + s * (48 - w), 212 + o * 6], [236 + s * 48, 212]], '#b98232'); if (o < 0.8) for (const y of [104, 142, 180]) box(236 + s * (48 - w / 2) - w * 0.3, y, w * 0.6, 26, '#d9a840', 2); }
      for (const x of [124, 166, 306, 348]) { box(x - 9, 82, 18, 130, '#f0cf82'); box(x + 3, 82, 6, 130, '#d9ad58'); box(x - 13, 78, 26, 9, '#fff3cc', 2); box(x - 13, 205, 26, 9, '#fff3cc', 2); }
      if (p.smoke > 0.01) for (let n = 0; n < 46; n++) { const u = m1(now * 0.05 + n * 0.618), a = ramp(p.smoke, (n / 46) * 0.6, (n / 46) * 0.6 + 0.4), out = u; if (a > 0.02) oval(236 + (RN[n] - 0.5) * (80 + out * 190) + Math.sin(now * 0.4 + n) * 6, 204 - out * 150 + (n % 4) * 8, 20 + out * 44, 14 + out * 30, `rgba(${n % 3 ? '250,240,226' : '226,208,214'},${0.62 * a * Math.sin(3.14 * Math.min(1, u + 0.12))})`); }
      const G = cl(p.give); if (p.give > 0.01 && p.smoke < 0.5) R.creature('man', lerp(420, 356, G), 246, 0.78, now, { a: cl(1 - p.smoke * 2) });
      for (let n = 0; n < 7; n++) { const u = ramp(p.out, n * 0.09, n * 0.09 + 0.45), x = lerp(236, 116 + n * 40, u), y = lerp(212, 250 + (n % 2) * 9, u); if (u > 0.02) { X.angel(x, y, now + n, { a: cl(u * 2), h: 78 }); limb([[x - 9, y - 53], [x + 9, y - 45]], `rgba(240,184,66,${cl(u * 2)})`, 4); const b = ramp(G, 1 - n * 0.12 - 0.28, 1 - n * 0.12); if (b > 0.02) { const bx = lerp(340, x + 12, b), by = lerp(190, y - 36, b) - Math.sin(b * 3.14) * 24; bowl(bx, by, 0.42, now, { full: 1 }); } } }
      person('johnold', 58, 262, { k: 0.92, h1: [22, -46], nod: p.still ? 0 : -0.05, rim: 0.3 * o, rimC: '255,240,200' }); stick(79, 263, 54);
      if (p.still > 0.02) for (let n = 0; n < 5; n++) { const x = -20 - n * 34, w = ['s1', 's4', 's2', 's3', 's5'][n]; person(w, x, 264 + (n % 2) * 7, { k: 0.84, h1: [22, -62], h2: [18, -52] }); harp(x + 15, 264 + (n % 2) * 7 - 52, 0.9, now, 0); } });
  };

  return {
    seven({ now, p }) { const v = cam(p, now); wash(['#10153c', '#2f3478', '#7a68a8', '#c9a0b8']); lens(v, 0.12, () => S.stars(1, now)); lens(v, 0.5, () => { for (let n = 0; n < 12; n++) oval(-460 + n * 120, 196 + (n % 3) * 12, 110, 26, 'rgba(206,190,232,.45)'); }); lens(v, 1, () => { box(-1600, 228, 3600, 1200, '#8a7ab0'); for (let n = 0; n < 10; n++) oval(-400 + n * 130, 236 + (n % 3) * 10, 120, 16, 'rgba(230,214,240,.35)'); for (let n = 0; n < 7; n++) { const on = cl(p.a * 7 - n); if (on > 0) X.angel(146 + n * 36, 224 - Math.abs(n - 3) * 2, now + n, { a: on, h: 96 }); } john(66, 256, { h1: [22, -46], nod: -0.05, rim: 0.4 * p.a, rimC: '226,234,255' }); stick(89, 257); }); },
    page({ now, p }) { const v = cam(p, now); R.page(v, now, { lines: p.lines, hand: p.hand, light: 0.6, time: 'dawn' }); },
    before: glass, glass, glass2: glass, temple, temple2: temple, temple3: temple,
    /** 从前红海边的早上：水立在后面，人已经走过来了 */
    redsea({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: [330, 96, 18], hills: null }); lens(v, 0.8, () => { const w = (x0, x1, c, s) => { const q = [[x0, 236]]; for (let x = x0; x <= x1; x += 14) q.push([x, 116 + Math.sin(x * 0.03 + now * s) * 9 + Math.sin(x * 0.08 - now) * 4]); q.push([x1, 236]); poly(q, c); }; w(-1500, 40, '#2f6f98', 0.8); w(150, 1900, '#2f6f98', 0.8); w(-1500, 20, '#4a90b4', 1.1); w(176, 1900, '#4a90b4', 1.1); poly([[10, 236], [70, 150], [118, 150], [190, 236]], '#d9c094'); for (let n = 0; n < 30; n++) { const x = n % 2 ? -10 - RN[n] * 380 : 186 + RN[n] * 380; limb([[x, 140 + RN[n + 30] * 70], [x + 3, 154 + RN[n + 30] * 70]], 'rgba(226,244,250,.45)', 2.4); } }); lens(v, 1, () => { box(-1600, 230, 3600, 1200, '#e0c69a'); for (let n = 0; n < 22; n++) { const u = m1(n / 22 + p.x * 0.3), y = lerp(158, 250, u); A.little(94 + Math.sin(n * 5) * 40 * u + u * 30, y, 0.3 + u * 0.7, ['#c9b48a', '#8f9fae', '#b87a5a', '#8a9f70'][n % 4], { face: 1, wrap: n % 2 ? '#e2d6bb' : null, arm: n % 4 === 0 ? 0.8 : 0 }); } person('moses', 236, 262, { h1: [24, -92], h2: [-14, -90], nod: -0.12, breath: Math.sin(now * 2) }); person('miriam', 300, 264, { face: -1, h1: [22, -84 + Math.sin(now * 5) * 4], h2: [12, -88] }); put(280, 176 + Math.sin(now * 5) * 4, 1, () => { oval(0, 0, 10, 10, '#a8543a'); oval(0, 0, 7.6, 7.6, '#f0e2c0'); }); person('woman', 340, 266, { face: -1, arm: 1, h1: [16, -92] }); person('child', 366, 268, { face: -1, k: 0.62, h1: [16, -92] }); }); },
    nations({ now, p }) { const v = cam(p, now); wash(['#5a6ab0', '#c9a0c0', '#fbd9b0', '#fff2cc']); lens(v, 0.3, () => { glow(200, 130, 420, 0.95, '255,250,226'); for (let n = 0; n < 16; n++) { const t = n * 0.3927 + now * 0.015; poly([[200, 130], [200 + Math.cos(t) * 700, 130 + Math.sin(t) * 700], [200 + Math.cos(t + 0.12) * 700, 130 + Math.sin(t + 0.12) * 700]], 'rgba(255,252,236,.16)'); } S.ridge(196, 18, '#c9a0a8', 0.012, 2); }); lens(v, 1, () => { S.flat(210, '#b98f8a'); for (let r = 0; r < 6; r++) for (let n = 0; n < 24; n++) { const i = r * 29 + n, u = (n + 0.5 * (r % 2) + (RN[i] - 0.5) * 0.4) / 24, x = -420 + u * 1240, y = 218 + r * 13, q = ramp(p.knee, RN[i + 60] * 0.5, RN[i + 60] * 0.5 + 0.4), k = 0.62 + r * 0.1, c = ['#c97a4a', '#3f8f8a', '#8f3f6f', '#d9a03f', '#4f6f9f', '#7a8f4a', '#e0d3b0', '#a8433f'][(i * 5) % 8], sk = ['#a26a44', '#5a3622', '#c08a60', '#7f4f34'][i % 4], f = x < 200 ? 1 : -1; if (q < 0.5) A.little(x, y, k, c, { face: f, skin: sk, wrap: n % 3 ? null : '#f1ead8', arm: n % 5 === 0 ? 0.8 : 0 }); else put(x, y, k, () => { curve([[-9, 0], [-9, -12, 5, -13], [12, -8, 9, 0]], c); oval(12, -9, 3.5, 3.7, sk); oval(11, -11, 3.7, 3.1, n % 3 ? '#2a1c1a' : '#f1ead8'); }, 0, f); } }); },
    lamps({ now, p }) { const v = cam(p, now); R.lamps(v, now, {}); lens(v, 1, () => { R.the(LAMPS.mid, LAMPS.floor, now, { h: 128 }); limb([[LAMPS.mid - 14, 166], [LAMPS.mid + 14, 178]], 'rgba(240,184,66,.95)', 5.4); A.bowing('johnold', 96, 258, 1, { rim: 0.3, rimC: '255,246,220' }); limb([[118, 268], [182, 272]], '#7a5232', 3.2); }); },
    /** 金碗，先是香，后来是别的 */
    bowls({ now, p }) { const v = cam(p, now); wash(['#2a2456', '#6a4a86', '#c98a96']); lens(v, 0.12, () => S.stars(0.7, now)); lens(v, 1, () => { glow(200, 130, 300, 0.45, p.wrath > 0.5 ? '255,150,90' : '255,226,160'); if (p.inc > 0.02) for (let n = 0; n < 20; n++) { const u = m1(now * 0.09 + n / 20); limb([[200 + Math.sin(u * 7 + n) * (8 + u * 26) + (n % 5 - 2) * 9, 118 - u * 190], [200 + Math.sin(u * 7 + n + 0.5) * (8 + u * 26) + (n % 5 - 2) * 9, 104 - u * 190]], `rgba(240,232,255,${0.5 * p.inc * Math.sin(u * 3.14)})`, 5 - u * 2); if (n % 4 === 0) glow(200 + Math.sin(u * 7 + n) * 30, 110 - u * 190, 18, 0.7 * p.inc * Math.sin(u * 3.14), '255,236,180'); } bowl(200, 120, 3, now, { full: p.wrath }); if (p.wrath > 0.02) { glow(200, 100, 110, 0.5 * p.wrath, '255,120,70'); g.save(); g.translate(200, 120); for (let n = 0; n < 5; n++) limb([[-50 + n * 20, -1 + Math.sin(now * 3 + n) * 2], [-36 + n * 20, 1 - Math.sin(now * 3 + n) * 2]], `rgba(255,220,150,${0.8 * p.wrath})`, 3); g.restore(); } }); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
