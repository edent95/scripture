// 《历代志上》第 17 章，「讲成故事」的写法：大卫想送上帝一座房子，夜里拿绳子量院子。第二天拿单带来回话：不是你给我盖，是我给你盖。大卫手里还拿着那根绳子，走进帐篷坐在地上，问「我是谁」。
// 哥哥们的长相照撒母耳记上第 16 章；上帝只画光。演员表的写法见 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK } from './david-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';
import { shilohStage } from './shiloh-stage.js';

const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const son = (base, cloth, shade, sash, hair, beard) => C(FOLK[base], cloth, shade, { sash, hair, gown: 0, beard: beard ? hair : 0, wrap: undefined });
const MORE = {
  ...DAVID_FOLK, ...KINGS_FOLK, jesse: C(FOLK.elder, '#a4693f', '#80502f', { sash: '#e9dcc0', wrap: '#e6d3ae', band: '#80502f' }),
  eliab: son('brother', '#8f3f3a', '#6f2e2c', '#e0b860', '#4a2a1e', 1), abinadab: son('man', '#4f7a72', '#3b5e58', '#d9c08a', '#3a231b', 1), shammah: son('brother', '#a9813c', '#85632b', '#5a3a2a', '#2f1d18', 1), bro4: son('jacob', '#6a7f9c', '#50627b', '#e0c890', '#4a2a1e', 0), bro5: son('jacob', '#8a6a86', '#6b5068', '#e0c890', '#3a231b', 0), bro6: son('jacob', '#7f8f55', '#626f3f', '#5a3a2a', '#4a2a1e', 0),
  boyfar: C(FOLK.child, '#b98a5a', '#936b40', { gown: 0, hair: '#4a2a1e' }), slave: C(FOLK.servant, '#b0a080', '#8a7c60', {}), heir: C(FOLK.man, '#7a4f9a', '#5d3a78', { crown: 1, sash: '#f0b451', edge: '#f4cf7d', hair: '#4a2a1e', beard: '#4a2a1e' }),
};
const BASE = { hall: {}, yard: { n: 1, line: 0 }, tents: { q: 0 }, sheep: {}, row: { far: 0 }, cave: {}, heirs: {}, build: {}, music: {}, inside: { lit: 0 }, egypt: {}, out: {}, hill: { many: 0 } };
const DN = { d: { w: 'davidking', x: 166, y: 248, f: 1, h1: [16, -48], hold: 'cord' }, n: { w: 'nathan', x: 238, y: 248, f: -1 } };
const SIT = { d: { w: 'davidking', x: 152, y: 250, f: 1, sit: 1, seat: 14, legs: 'cross' } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['大卫什么都有了', 'hall', 7, { cx: 200, cy: 142, z: 0.95, cast: { d: { w: 'davidking', x: 150, from: 60, y: 248, f: 1, t: 6, pace: 7, h1: [12, -62] } } }],
  ['他想了很久，只有一样', 'hall', 8, { cx: 170, cy: 150, z: 1.35, cast: { d: { h1: [18, -96], nod: -0.1 }, n: { w: 'nathan', x: 210, from: 260, y: 246, f: -1, t: 3 } } }],
  ['「你心里想做的，都去做吧', 'hall', 6, { cx: 190, cy: 146, z: 2, cast: { d: { h1: undefined, nod: 0 }, n: { h1: [26, -62] } } }],
  ['那天晚上，大卫用一根绳子', 'yard', 9, { cx: 200, cy: 150, z: 1.05, line: 1, cast: { d: { w: 'davidking', x: 274, from: 80, y: 250, f: 1, t: 7, pace: 7, h1: [-18, -48] } } }],
  ['「就在那一夜，上帝的话', 'yard', 8, { cx: 206, cy: 152, z: 1.2, n: 0, cast: { ...DN, n: { ...DN.n, from: 380, t: 5 } } }, true],
  ['「不是你来给我建造', 'yard', 6, { cx: 206, cy: 148, z: 2, n: 0, cast: { n: { h1: [28, -60] }, d: { nod: 0.12 } } }],
  ['这话是上帝的话。拿单接着说', 'tents', 9, { cx: 200, cy: 146, z: 0.95 }],
  ['这么多年，他对哪一个', 'tents', 6, { cx: 214, cy: 158, z: 1.5, q: 1 }],
  ['大卫等着听自己错在哪里', 'yard', 6, { cx: 176, cy: 156, z: 2.2, n: 0, cast: { ...DN, d: { ...DN.d, nod: 0.26 } } }],
  ['「我从草场，从跟着羊群', 'sheep', 8, { cx: 200, cy: 150, z: 1.1, cast: { b: { w: 'davidboy', x: 126, from: 60, y: 248, f: 1, t: 7, pace: 5, h1: [18, -56], hold: 'staff' } } }],
  ['那一年，老先知撒母耳', 'row', 9, { cx: 214, cy: 146, z: 0.92, cast: { s: { w: 'samuel', x: 74, y: 248, f: 1, h1: [20, -60] }, j: { w: 'jesse', x: 118, y: 244, f: 1, h1: [24, -66] } } }],
  ['「你无论走到哪里', 'cave', 8, { cx: 196, cy: 146, z: 1.1, cast: { d: { w: 'david', x: 150, y: 246, f: -1, sit: 1, seat: 16, nod: 0.14 }, a: { w: 'servant', x: 290, y: 248, f: -1, sit: 1, seat: 15, legs: 'cross', nod: 0.4 } } }],
  ['「我也告诉你：耶和华要为', 'yard', 7, { cx: 206, cy: 150, z: 1.4, n: 0, cast: { ...DN, n: { ...DN.n, h1: [20, -92] } } }],
  ['大卫低头看手里的绳子', 'yard', 7, { cx: 172, cy: 180, z: 2.9, n: 0, cast: { d: { nod: 0.34, h1: [20, -54], h2: [16, -48] }, n: { h1: undefined } } }],
  ['这座房子用不着木头', 'heirs', 8, { cx: 200, cy: 146, z: 1 }],
  ['大卫也会死。他死了以后', 'build', 8, { cx: 200, cy: 146, z: 1.1, cast: { h: { w: 'solomon', x: 150, y: 248, f: 1, h1: [24, -60], hold: 'cord' } } }],
  ['那个人是扫罗', 'music', 8, { cx: 200, cy: 150, z: 1.2, cast: { s: { w: 'saul', x: 316, y: 236, f: -1, sit: 1, seat: 32, nod: 0.4, lean: 0.14, h1: [16, -66] }, d: { w: 'davidboy', x: 150, y: 246, f: 1, sit: 1, seat: 16, h1: [18, -46], h2: [12, -40], harp: 1 } } }],
  ['「他的王座也要永远坚立', 'yard', 7, { cx: 200, cy: 146, z: 1, n: 0, cast: { ...DN, n: { ...DN.n, x: 300, from: 238, f: 1, t: 5, pace: 5 } } }, true],
  ['大卫走进放约柜的帐篷', 'inside', 8, { cx: 200, cy: 150, z: 1.05, cast: { d: { w: 'davidking', x: 152, from: 40, y: 250, f: 1, t: 5, pace: 6 } } }],
  ['平常是他坐着', 'hall', 7, { cx: 214, cy: 146, z: 1.05, cast: { d: { w: 'davidking', x: 316, y: 236, f: -1, sit: 1, seat: 32 }, a: { w: 'joab', x: 200, y: 246, f: 1, nod: 0.2 }, b: { w: 'nathan', x: 156, y: 242, f: 1, nod: 0.16 }, c: { w: 'benaiah', x: 112, y: 248, f: 1, nod: 0.2 }, e: { w: 'zadok', x: 68, y: 242, f: 1, nod: 0.16 } } }],
  ['「耶和华上帝啊，我是谁', 'inside', 8, { cx: 190, cy: 170, z: 1.8, cast: { d: { ...SIT.d, h1: [22, -40], h2: [14, -38], nod: 0.1 } } }],
  ['外面的人会说，你是打倒', 'inside', 7, { cx: 200, cy: 146, z: 0.85, cast: SIT }],
  ['「你又把我看作地位高的人', 'row', 8, { cx: 330, cy: 140, z: 1.3, far: 1, cast: {} }],
  ['「大卫还能再对你说什么呢', 'inside', 7, { cx: 152, cy: 186, z: 2.6, cast: { d: { ...SIT.d, nod: 0.36, h1: [14, -34], h2: [8, -32] } } }],
  ['坐了很久，他说起了', 'egypt', 8, { cx: 200, cy: 148, z: 1.05 }],
  ['「你使你的子民以色列永远', 'hill', 7, { cx: 200, cy: 146, z: 1, many: 1, cast: {} }],
  ['他来的时候想送东西', 'inside', 7, { cx: 164, cy: 182, z: 2.2, cast: { d: { ...SIT.d, h1: [28, -44], h2: [-20, -42], nod: -0.06 } } }],
  ['「愿你仆人大卫的家', 'inside', 8, { cx: 204, cy: 146, z: 1.2, lit: 1, cast: { d: { h1: [22, -78], h2: [-14, -72], nod: -0.24 } } }],
  ['他出来的时候，天快黑了', 'out', 9, { cx: 220, cy: 156, z: 1.45, cast: { d: { w: 'davidking', x: 262, from: 214, y: 250, f: 1, t: 2, h1: [18, -56], h2: [12, -50], hold: 'cord', nod: 0.2 } } }],
  ['城外的坡上，有个孩子', 'hill', 9, { cx: 200, cy: 142, z: 1.05, many: 0, cast: { d: { w: 'davidking', x: 66, y: 256, f: 1, h1: [10, -44], hold: 'cord' } } }],
]);
export { BEATS };

const sets = (K) => {
  const S = bibleStage(K, MORE), G = kingsStage(S), GL = kingsStage({ ...S, sky: (n, v, w, o) => S.sky(n, v, w, { ...o, sun: [160, 164, 17] }) }), H = shilohStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, lens, cam, wash, person, sky, ridge, blaze } = S;
  const md = (x) => ((x % 1) + 1) % 1;
  const COATS = ['#a8543a', '#5f8fae', '#c9a46a', '#7f8f5a', '#8a6a86', '#d8c9a8', '#4f7a72', '#b98a4a'], SKINS = ['#a26a44', '#94603d', '#b57c55'];
  /** 远处的一个人：一小块袍子加一个头；up 举着手 */
  const tiny = (x, y, k, n = 0, up = 0) => { const c = COATS[n % 8]; poly([[x - 3 * k, y - 14 * k], [x + 3 * k, y - 14 * k], [x + 4.4 * k, y], [x - 4.4 * k, y]], c); if (up) for (const e of [-1, 1]) limb([[x + e * 3 * k, y - 13 * k], [x + e * 6 * k, y - (17 + 3 * up) * k]], c, 1.8 * k); oval(x, y - 17.4 * k, 3 * k, 3.4 * k, SKINS[n % 3]); oval(x - 0.8 * k, y - 18.8 * k, 2.9 * k, 2.4 * k, n % 2 ? '#2a1c1a' : '#d9cdb0'); };
  /** 一片人：几排，从 x0 到 x1；bob 跟着音乐动，up 举手 */
  const crowd = (x0, x1, y, k, now, { rows = 2, gap = 15, bob = 0, up = 0, slope = 0 } = {}) => { for (let r = rows - 1; r >= 0; r--) for (let x = x0 + (r % 2) * gap * 0.5, n = r * 5; x < x1; x += gap, n++) { const q = RN[(n * 7 + r) % 400]; tiny(x + q * 5, y - r * 8 * k + q * 3 - (x - x0) * slope - bob * Math.abs(Math.sin(now * 5 + q * 6)) * 4, k * (0.92 + q * 0.16), n * 3 + r, up && q > 0.4 ? up * (0.6 + 0.4 * Math.sin(now * 5 + n)) : 0); } };
  /** 琴：底在 (x, y)，高约 42 */
  const lyre = (x, y, k, now, play = 0, rot = 0) => put(x, y, k, () => { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 8, -10); g.bezierCurveTo(e * 19, -20, e * 9, -32, e * 15, -44); g.strokeStyle = '#8a5030'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); } limb([[-18, -41], [18, -41]], '#a8683a', 3.4); box(-13, -14, 26, 14, '#b8743f', 5); for (let n = 0; n < 6; n++) { const u = -7.5 + n * 3; limb([[u, -8], [u + play * Math.sin(now * 38 + n * 2) * 0.8, -25], [u, -41]], '#fbf0d0', 0.8); } }, rot);
  const sword = (x, y, rot, h = 44) => put(x, y, 1, () => { limb([[0, 8], [0, 0]], '#5a3626', 4); limb([[-6, -1], [6, -1]], '#e0a040', 3.4); poly([[-3, -2], [3, -2], [2.6, -h + 6], [0, -h], [-2.6, -h + 6]], '#dfe6ea'); }, rot);
  const skin = (x, y, k = 1, full = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-3, -13); g.bezierCurveTo(-6, -8, -15 * full - 2, -4, -12 * full - 1, 8); g.bezierCurveTo(-8, 17, 8, 17, 12 * full + 1, 8); g.bezierCurveTo(15 * full + 2, -4, 6, -8, 3, -13); g.closePath(); g.fillStyle = '#8a5636'; g.fill(); limb([[-4, -12], [4, -12]], '#e8cf9a', 2.4); limb([[-6 * full, 2], [-5 * full, 9]], '#b47c54', 2); });
  const flower = (x, y, k = 1) => put(x, y, k, () => { limb([[0, 8], [0, -4]], '#5f8a4a', 1.8); for (let n = 0; n < 5; n++) oval(Math.cos(n * 1.257) * 4, -6 + Math.sin(n * 1.257) * 4, 3, 3, '#c9445a'); oval(0, -6, 2.2, 2.2, '#f0c46a'); });
  /** 手里的东西，画在每个人后面；(x, y) 手，f 朝向，k 大小，(X, Y) 脚 */
  const heldBy = (now) => (id, x, y, f, k, c, X, Y) => { const h = c.hold; if (!h) return;
    if (h === 'spear') { limb([[x, y + 58 * k], [x, y - 56 * k]], '#8a5a34', 3.2 * k); poly([[x - 5 * k, y - 54 * k], [x, y - 74 * k], [x + 5 * k, y - 54 * k]], '#dfe5e8'); }
    if (h === 'staff') limb([[x, Y - 2], [x, y - 30 * k]], '#8a5a34', 3); if (h === 'goad') limb([[x - f * 6, y + 12], [x + f * 34, y - 34]], '#8a5a34', 3);
    if (h === 'bow') S.heldBow(x, y, 74 * k, f < 0 ? 1 : 0); if (h === 'sword') sword(x, y, f * 0.7); if (h === 'swordlow') sword(x, y, f * 2.5);
    if (h === 'list') G.scroll(x - f * 2, y + 2, 0.8 * k, 1, f * 0.12); if (h === 'rolled') G.scroll(x, y + 1, 0.8 * k, 0, 0.5);
    if (h === 'skin') skin(x, y + 6, k); if (h === 'flower') flower(x, y - 3, 1.2);
    if (h === 'loaf') { oval(x + f * 3, y - 4, 10 * k, 5.4 * k, '#c98a45'); oval(x + f * 2, y - 5.6, 8 * k, 3.6 * k, '#e6b066'); }
    if (h === 'cake') { oval(x + f * 3, y - 4, 7 * k, 4 * k, '#8a4a5a'); for (const u of [-3, 1, 4]) oval(x + f * 3 + u, y - 5, 1.4, 1.2, '#4a2338'); }
    if (h === 'cord') { limb([[x, y], [x + f * 5, y + 14], [x + f * 2, y + 30]], '#e9d9a8', 2.6); for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(x + f * 2, y + 3, 5 + n * 1.6, 8 + n, 0.3, 0, 6.28); g.strokeStyle = '#d9c68e'; g.lineWidth = 2; g.stroke(); } }
    if (h === 'lyre') lyre(X + f * 21 * k, Y - 44 * k, 0.9 * k, now, 0, f * 0.12); if (h === 'babe') { oval(x - f * 4, y - 3, 14, 8, '#efe5cf', -0.3 * f); oval(x + f * 7, y - 9, 6, 6.4, '#b57c55'); oval(x + f * 6, y - 13, 5, 3, '#2a1a18'); }
    if (h === 'comb') { box(x - 2, y - 9, 5, 12, '#e9dcc0', 1); for (let n = 0; n < 4; n++) limb([[x - f * 3, y - 8 + n * 3], [x - f * 8, y - 8 + n * 3]], '#e9dcc0', 1.4); }
    if (h === 'jar') S.jar(x + f * 4, y + 14, 0.6 * k); };
  /** 大卫给约柜搭的帐篷：素色细麻布，一道蓝边；wind 风，lit 灯，open 门帘掀开；has 里面有没有约柜 */
  const arkTent = (x, y, k, now, { lit = 0, wind = 0.4, open = 0, night = 0, has = 1 } = {}) => put(x, y, k, () => {
    const c = night ? '#8f8aa6' : '#e9dcbe', d = night ? '#6f6a8a' : '#cbb994', w = (n) => Math.sin(now * 3.1 + n * 1.3) * 3.4 * wind; if (lit) glow(0, -40, 130, 0.55 * lit, '255,206,130');
    for (const u of [-66, 66]) limb([[u, -52], [u * 1.42, 2]], night ? '#5a4a5c' : '#a8875a', 1.6); poly([[-66, 0], [-66, -56], [0, -88], [66, -56], [66, 0]], c);
    poly([[-66, 0], [-66 + w(1), -28], [-66, -56], [-40, -69], [-42 + w(2), -30], [-40, 0]], d); poly([[40, 0], [42 + w(3), -30], [40, -69], [66, -56], [66 + w(4), -28], [66, 0]], d);
    const o = lerp(3, 22, open); poly([[-o, 0], [-o, -54], [0, -62], [o, -54], [o, 0]], lit ? '#f6c878' : night ? '#2a2444' : '#5a4440'); if (open > 0.3 && has) H.ark(0, -4, 0.42, { shine: 0.4, pole: 50 });
    for (const f of [-1, 1]) poly([[f * o, -56], [f * (o + 9), -60], [f * (o + 11) + w(5), -26], [f * (o + 7) + w(6) * 1.4, 0], [f * o + w(6), 0]], night ? '#4a5c94' : '#4f78b4');
    limb([[-70, -54], [0, -89], [70, -54]], night ? '#56689c' : '#4f78b4', 4); for (let n = 0; n < 9; n++) { const u = -64 + n * 16, yy = -54 - (1 - Math.abs(u) / 66) * 33; if (Math.abs(u) > 1) limb([[u, yy + 3], [u + w(n) * 0.6, yy + 10]], '#e0a94c', 1.8); } limb([[0, -88], [0, -98]], '#a8742e', 3);
  });
  const flock = (list, now) => { for (const [x, y, k, f, gr] of list) S.sheep(x, y, k, now, '#f2ead9', f, gr); };
  /** 山洞里往外看，洞口在左边 */
  const HOLE = [[18, 246], [10, 190], [22, 120], [52, 74], [104, 52], [160, 56], [208, 86], [232, 140], [236, 196], [228, 246]];
  const caveRock = (n) => { const rock = n ? '#241d30' : '#5d4638', rock2 = n ? '#1b1626' : '#4a372d'; g.beginPath(); g.rect(-1700, -1000, 3900, 1247); HOLE.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = rock; g.fill('evenodd'); limb(HOLE, n ? '#3a3150' : '#8d6c52', 5);
    for (let i = 0; i < 22; i++) { const x = 250 + RN[i] * 420 - (i % 3 === 0 ? 640 : 0), y = -40 + RN[i + 30] * 240; limb([[x, y], [x + 20, y + 9], [x + 46, y + 4]], rock2, 3); } box(-1700, 236, 3900, 1100, n ? '#2c2438' : '#7a5f49'); if (!n) poly([[18, 240], [228, 240], [330, 320], [40, 320]], 'rgba(255,236,190,.22)'); S.rock(338, 248, 1.7, n ? '#352c44' : '#6f5644', n ? '#292236' : '#594436'); };
  const all = (B, s, now) => G.players(B.p, s, now, { after: (() => { const f0 = heldBy(now); return (id, x, y, f, k, c, X, Y) => { if (c.harp) G.harp(X + f * 22, Y - 34, 0.95, 0.1); f0(id, x, y, f, k, c, X, Y); }; })() });
  return paint({
    hall({ s, now, p, B }) { const v = cam(p, now); G.hall(v, now, { time: 'day' }); lens(v, 1, () => all(B, s, now)); },
    yard({ s, now, p, B }) { // 王宫的院子：一根桩、一棵树，绳子从桩上拉出来
      const nt = B.p.n, v = cam(p, now), t = G.tone(nt ? 'night' : 'dawn'); G.front(v, now, { time: nt ? 'night' : 'dawn', open: 0 }); lens(v, 1, () => { S.tree(372, 246, 1.25, t('#5f8a5a'), t('#486c46')); limb([[84, 250], [84, 216]], t('#7a5236'), 6);
        if (B.p.line) { const c = B.p.cast.d, x = lerp(80, c.x, ramp(s, 0, 7)) - 18, y = 202, sag = 8 + 3 * Math.sin(now * 2); g.beginPath(); g.moveTo(84, 220); g.quadraticCurveTo((84 + x) / 2, (220 + y) / 2 + sag, x, y); g.strokeStyle = '#f0dfae'; g.lineWidth = 2.6; g.stroke(); for (let n = 1; n < 7; n++) { const u = n / 7, m = 1 - u; oval(m * m * 84 + 2 * m * u * (84 + x) / 2 + u * u * x, m * m * 220 + 2 * m * u * ((220 + y) / 2 + sag) + u * u * y, 3, 3, '#c9803f'); } } else if (!nt) { limb([[84, 222], [92, 240], [110, 250], [140, 252]], '#e9d9a8', 2.4); }
        if (nt) glow(200, 200, 160, 0.16); all(B, s, now); });
    },
    tents({ s, now, p, B }) { // 从这个帐篷到那个帐篷：拆了又搭，跟着人走
      const v = cam(p, now), q = B.p.q; sky(q ? 'night' : 'dusk', v, now, { sun: q ? [320, 32, 11] : [80, 128, 19], hills: q ? ['#28305a', '#20274b'] : ['#7f4d68', '#64405f'], y: 196 }); const T = G.tone(q ? 'night' : 'dusk'); lens(v, 1, () => { ridge(220, 10, T('#c49c68'), 0.012, 1); box(-1600, 238, 3600, 1100, T('#c9a572')); for (let n = -6; n < 14; n++) S.tent(n * 62 + 20, 232 - (n % 2 ? 6 : 0), 0.42, q || n % 3 === 0 ? 1 : 0, '#7a6a72', '#5e5058'); arkTent(224, 248, 1.15, now, { open: 0.85, lit: 1, night: q, wind: 0.8 }); if (!q) { const X = lerp(-250, 60, ramp(s, 0, 9)); for (let i = 0; i < 14; i++) tiny(X - i * 17, 262 + (i % 3) * 5 - Math.abs(Math.sin(now * 5 + i)) * 2, 2.4, i); limb([[X - 120, 218], [X - 40, 218]], '#e9dcbe', 7); S.dust(X, now, 0.12); } });
    },
    sheep({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'dawn', village: 0 }); lens(v, 1, () => { const X = lerp(0, 60, ramp(s, 0, 8)); flock([[X + 210, 250, 1.1, 1, 0.3], [X + 244, 244, 1, 1, 0], [X + 176, 258, 1.15, 1, 0], [X + 268, 258, 1.15, 1, 0.6], [X + 298, 248, 1.05, 1, 0], [X + 226, 268, 1.2, 1, 0]], now); all(B, s, now); }); },
    row({ s, now, p, B }) { // 六个哥哥站成一排（本书 2 章说大卫是第七个）；far 那个在外面放羊的
      const v = cam(p, now), f = B.p.far; G.hills(v, now, { time: 'day', village: 0 }); lens(v, 1, () => { if (!f) S.house(-40, 236, 1.7, 0); ['eliab', 'abinadab', 'shammah', 'bro4', 'bro5', 'bro6'].forEach((w, i) => person(w, (f ? 80 : 172) + i * 33, 246 + (i % 2) * 3, { face: -1, k: 1.04 - i * 0.03, breath: Math.sin(now * 1.7 + i) })); if (f) { const X = 400 - 10 * ramp(s, 0, 8); person('davidboy', X, 224, { k: 0.4, face: -1, step: now * 3, h1: [16, -56] }); for (let n = 0; n < 5; n++) S.sheep(X - 28 - n * 15, 226 + (n % 2) * 3, 0.42, now + n, '#f2ead9', -1, 0); } all(B, s, now); }); },
    cave({ s, now, p, B }) { const v = cam(p, now); sky('night', v, now, { sun: [110, 100, 11], hills: ['#28305a', '#20274b'], y: 186 }); lens(v, 1, () => { box(-1600, 206, 3600, 60, '#262f55'); caveRock(1); blaze(214, 250, 20, 30, now); for (const x of [320, 350]) { oval(x, 246, 20, 7, '#4a3f5c'); oval(x - 18, 243, 6, 6, '#7a5140'); } all(B, s, now); S.above(150, 200, 0.4, now); }); },
    heirs({ s, now, p }) { // 一代一代：从近到远，一个接一个
      const v = cam(p, now); G.hills(v, now, { time: 'dawn', village: 1 }); lens(v, 1, () => { const L = [['davidking', 70, 256, 1.02], ['solomon', 138, 250, 0.9], ['heir', 196, 245, 0.78], ['davidking', 244, 241, 0.66], ['solomon', 284, 238, 0.56], ['heir', 317, 235, 0.47], ['davidking', 344, 233, 0.39], ['solomon', 366, 231, 0.33]]; for (let i = L.length - 1; i >= 0; i--) { const [w, x, y, k] = L[i], u = ramp(s, i * 0.8, i * 0.8 + 0.9); if (u <= 0) continue; person(w, x, y + (1 - u) * 10, { k: k * lerp(0.9, 1, u), face: 1, step: now * 3 + i, h1: [24, -56] }); } glow(380, 210, 120, 0.5 * ramp(s, 5, 8), '255,226,160'); }); },
    build({ s, now, p, B }) { const v = cam(p, now); sky('day', v, now, { sun: [80, 40, 15], hills: ['#a9b596', '#8c9f78'], y: 190 }); lens(v, 1, () => { box(-1600, 238, 3600, 1100, '#cdb58c'); const N = 5 + Math.floor(ramp(s, 0.5, 7.5) * 14); for (let n = 0; n < 24; n++) { const r = Math.floor(n / 6), i = n % 6; if (n >= N) continue; box(200 + i * 34 + (r % 2) * 10, 214 - r * 24, 33, 23, (n * 3 + r) % 4 ? '#e6d6b4' : '#d4bf95', 2); } for (const x of [206, 392]) limb([[x, 238], [x, 70]], '#8f5634', 4); limb([[200, 104], [400, 104]], '#8f5634', 4); person('servant', 184, 252, { face: 1, lean: 0.3, h1: [28, -46 + Math.sin(now * 5) * 6], h2: [22, -40] }); all(B, s, now); limb([[172, 190], [262, 236]], '#e9d9a8', 2); }); },
    music({ s, now, p, B }) { const v = cam(p, now); G.hall(v, now, { time: 'night' }); lens(v, 1, () => { all(B, s, now); for (let n = 0; n < 4; n++) { const u = md(now * 0.22 + n / 4); oval(182 + u * 90, 190 - Math.sin(u * 3.1) * 26 - n * 3, 2.4, 1.9, `rgba(255,226,160,${0.8 * Math.sin(u * Math.PI)})`); } }); },
    inside({ s, now, p, B }) { // 帐篷里面：布墙、一盏灯、约柜
      const v = cam(p, now); wash(['#6a5a6a', '#8a7468', '#a88a6c']); lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#b39c7c'); for (let x = -900; x < 1300; x += 44) { const q = Math.sin(now * 0.9 + x) * 2.4; poly([[x, -300], [x + 20, -300], [x + 20 + q, 240], [x + q, 240]], '#a48d6e'); limb([[x + 32, -300], [x + 32 + q, 240]], '#bfa986', 3); } poly([[-1600, -900], [2000, -900], [2000, -20], [200, 30], [-1600, -20]], '#5f5468'); limb([[-1600, -20], [200, 30], [2000, -20]], '#4f78b4', 6); box(-1600, 240, 3600, 1100, '#8a6c52'); box(-1600, 240, 3600, 3, '#6b5240'); poly([[60, 246], [372, 246], [396, 278], [36, 278]], '#7a3f4e'); limb([[50, 262], [384, 262]], '#c9924a', 2);
        poly([[8, 240], [4, 80], [40, 62], [74, 84], [70, 240]], '#e6b27a'); for (const [a, b] of [[4, 22], [54, 76]]) poly([[a, 76], [b, 70], [b + 2, 240], [a - 4, 240]], '#4f78b4'); glow(300, 170, 200, 0.42 + 0.03 * Math.sin(now * 4), '255,214,140'); H.ark(300, 242, 1.02, { shine: 0.55, pole: 76 }); limb([[214, 242], [214, 206]], '#7a5236', 4); limb([[203, 243], [225, 243]], '#7a5236', 4); oval(214, 205, 11, 3, '#8f6240'); S.oil(214, 203, 0.9, now, 1); if (p.lit > 0.02) S.above(300, 200, 0.9 * p.lit, now); all(B, s, now); }); },
    egypt({ s, now, p }) { // 从前在埃及作奴隶：河边的芦苇，地上晾着土坯，扛砖去砌墙
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 44, 17], hills: ['#d9bf86', '#c9a96c'], y: 200 }); lens(v, 0.86, () => { box(-1600, 200, 3600, 16, '#6fa3a8'); for (let n = 0; n < 46; n++) { const x = -330 + n * 21 + RN[n] * 12, h = 20 + RN[n + 50] * 18, w = Math.sin(now * 1.1 + n) * 2.4; limb([[x, 218], [x + w, 218 - h]], n % 2 ? '#7f9a52' : '#6b8746', 2.2); oval(x + w, 215 - h, 2.2, 5, '#b08a4c', 0.2); } }); lens(v, 1, () => { box(-1600, 212, 3600, 1100, '#d3b276'); for (let r = 0; r < 9; r++) for (let n = 0; n < 26; n++) { const x = 286 + n * 26 + (r % 2 ? 13 : 0); if (r > 5 && n < (r - 5) * 2) continue; box(x, 236 - r * 13, 25, 12, (n + r) % 2 ? '#a8794c' : '#b98a5a', 1); } for (let r = 0; r < 2; r++) for (let n = 0; n < 16; n++) box(-170 + n * 24, 270 + r * 12, 18, 6, (n + r) % 3 ? '#b98a5a' : '#a8794c', 1); const X = md(now * 0.05) * 60; [[60, 250, 0], [116, 256, 1], [172, 250, 2], [228, 256, 3]].forEach(([x, y, i]) => { person('slave', x + X, y, { face: 1, step: now * 3.4 + i, lean: 0.34, h1: [2, -84], h2: [-4, -82] }); for (let q = 0; q < 2; q++) box(x + X - 22 + 8, y - 92 - q * 10, 32, 9.4, q ? '#b98a5a' : '#a8794c', 1); }); for (let i = 0; i < 12; i++) tiny(-140 + i * 22, 226 + (i % 2) * 4, 1.6, 5); S.dust(180, now, 0.14, '230,200,140'); }); },
    out({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'dawn', village: 1 }); lens(v, 1, () => { arkTent(176, 246, 1.4, now, { open: 0.8, lit: 0.6 }); all(B, s, now); }); },
    hill({ s, now, p, B }) { const v = cam(p, now), m = B.p.many; (m ? G : GL).hills(v, now, { time: 'dawn', village: 0 }); /* 傍晚那一镜太阳落到山后，别停在孩子头后面 */ lens(v, 1, () => { poly([[-1600, 330], [120, 262], [260, 196], [380, 158], [520, 176], [1900, 240], [1900, 1100], [-1600, 1100]], '#a89a6a'); poly([[-1600, 360], [140, 282], [300, 222], [420, 192], [1900, 280], [1900, 1100], [-1600, 1100]], '#b9a672'); if (m) { for (let r = 0; r < 5; r++) for (let i = 0; i < 20; i++) { const x = -80 + i * 26 + r * 9; tiny(x, 236 + r * 9 - Math.max(0, x - 120) * 0.12, 2.1, i * 3 + r * 5); } person('david', 206, 262, { k: 0.52, face: 1 }); } else { const u = ramp(s, 0, 9), x = lerp(226, 322, u), y = lerp(218, 180, u); person('boyfar', x, y + 4, { k: 0.6, face: 1, step: now * 4, h1: [18, -56] }); limb([[x + 11, y + 4], [x + 11, y - 34]], '#8a5a34', 2); for (let n = 0; n < 5; n++) { const X = x + 24 + n * 15, Y = X > 380 ? 160 + (X - 380) * 0.13 : lerp(196, 158, (X - 260) / 120); S.sheep(X, Y + 4, 0.52, now + n, '#f2ead9', 1, 0); } } all(B, s, now); }); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
