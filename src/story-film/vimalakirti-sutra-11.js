// 《维摩诘所说经》第 11 章（菩萨行品），「讲成故事」：没跟去探病的阿难守在佛身边；维摩诘用一只手掌托着满屋子的人来了，大家身上都有一种他没闻过的香。
// 佛和菩萨只画光。人物、芒果园都在 vimala-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { AMRA, ROOM, vimalaStage } from './vimala-stage.js';
import { RN, chain } from './people.js';

const G = { cx: 200, cy: 146, z: 1, bright: 1, an: 0.04, al: 0.03, ah: 0, ax: 376, vx: 214, vh: 0, vn: 0.03, sh: 1, shn: 0.03, shh: 0, shf: 1, ch: 0, sc: 0, guests: 0, fl: 0, away: 0 };
const START = {
  first: { ...G, sh: 0, vx: -400, cx: 330, cy: 160, z: 1.6 }, widen: { ...G, sh: 0, vx: -400, w: 0, cx: 260, cy: 150, z: 1.5 }, set: { ...G, sh: 0, cx: 150, cy: 160, z: 1.4, put: 0 }, round: { ...G, sh: 0, ch: 1, cx: 260, cy: 150, z: 1.1 },
  grove: { ...G, ch: 1 }, smell: { ...G, ch: 1, sc: 1 }, learn: { ...G, ch: 1, sc: 1 }, gift: { ...G, ch: 1, sc: 1, guests: 1 }, smell2: { ...G, ch: 1, sc: 1, ax: 268, cx: 280, cy: 156, z: 1.5 }, strew: { ...G, ch: 1, guests: 1, fl: 0 }, after: { ...G, ch: 0, fl: 1, an: 0.2 },
  rise: { cx: 220, cy: 150, z: 1.3, up: 0 }, palm: { cx: 200, cy: 170, z: 1.2 }, walk: { cx: 120, cy: 150, z: 1.1 }, bowl: { cx: 200, cy: 180, z: 1.7 }, days: { cx: 200, cy: 130, z: 1.05 }, cure: { cx: 200, cy: 160, z: 1.3, out: 0 },
  tree: { cx: 160, cy: 130, z: 1.05 }, moon: { cx: 200, cy: 130, z: 1.1 }, lands: { cx: 60, cy: 130, z: 1.05 }, deep: { cx: 200, cy: 70, z: 1.2, d: 0 }, care: { cx: 130, cy: 160, z: 1.4 }, cave: { cx: 120, cy: 160, z: 1.4, go: 0 }, doctor: { cx: 60, cy: 150, z: 1.3 },
};
export const BEATS = chain(START, [
  ['阿难守在佛的身边', 'first', 7, { cx: 336, cy: 160, z: 1.95 }],
  ['园子忽然变宽了', 'widen', 7, { w: 1, bright: 1.5, cx: 220, cy: 142, z: 0.92 }],
  ['这是什么的前兆', 'first', 6, { an: -0.14, ah: 1, bright: 1.3, cx: 352, cy: 156, z: 2.3 }],
  ['城里那一头，维摩诘下了床', 'rise', 7, { up: 1, cx: 200, cy: 150, z: 1.6 }],
  ['他伸出右手', 'palm', 9, { cx: 196, cy: 186, z: 1.12 }],
  ['他就这样托着', 'walk', 8, { cx: 226, cy: 160, z: 1.35 }],
  ['像放下一盘果子', 'set', 8, { put: 1, cx: 130, cy: 164, z: 1.35 }],
  ['绕着佛走了七圈', 'round', 8, { cx: 290, cy: 156, z: 1.25 }],
  ['阿难往后挪了半步', 'grove', 6, { ax: 398, an: 0.24, cx: 372, cy: 158, z: 2.2 }],
  ['又坐回自己的椅子上', 'grove', 6, { ax: 390, an: 0.05, cx: 30, cy: 146, z: 1.2 }],
  ['你都看见了吧', 'grove', 6, { bright: 1.4, cx: 236, cy: 150, z: 1.5 }],
  ['想起那些椅子，那些花，那碗饭', 'grove', 7, { bright: 1, shh: 1, shn: 0.2, cx: 150, cy: 162, z: 2.3 }],
  ['阿难的鼻子动了动', 'smell', 7, { an: -0.24, al: -0.16, cx: 376, cy: 158, z: 2.5 }],
  ['从那些菩萨的毛孔里散出来', 'smell', 6, { an: 0, cx: 10, cy: 140, z: 1.5 }],
  ['舍利弗往前站了一步', 'smell', 6, { shh: 0.6, shn: -0.12, al: 0, cx: 156, cy: 158, z: 2.2 }],
  ['阿难听得直咽口水', 'bowl', 7, { cx: 200, cy: 186, z: 2.4 }],
  ['他去问维摩诘', 'smell2', 6, { cx: 262, cy: 160, z: 1.9 }],
  ['要七个七天才会消化', 'days', 8, { cx: 200, cy: 146, z: 1.3 }],
  ['像有一种药，名叫美味', 'cure', 9, { out: 1, cx: 200, cy: 168, z: 1.75 }],
  ['这食物在做佛事呀', 'learn', 6, { an: -0.08, ah: 0.8, cx: 346, cy: 156, z: 2 }],
  ['有的地方，是一棵树', 'tree', 9, { cx: 226, cy: 140, z: 1.05 }],
  ['一场梦可以，水里的月亮可以', 'moon', 8, { cx: 200, cy: 176, z: 1.5 }],
  ['看了维摩诘一眼', 'learn', 6, { ah: 0, shn: 0, shf: 1, cx: 180, cy: 158, z: 2.2 }],
  ['各处的国土都不一样', 'lands', 9, { cx: 340, cy: 126, z: 1.05 }],
  ['靠的就是一副好记性', 'learn', 7, { an: 0.06, bright: 1.5, cx: 350, cy: 152, z: 1.8 }],
  ['阿难的脸红了', 'learn', 6, { an: 0.5, al: 0.12, bright: 1, cx: 374, cy: 160, z: 2.6 }],
  ['大海再深，也有量得到底的时候', 'deep', 9, { d: 1, cx: 200, cy: 176, z: 1.2 }],
  ['肩膀倒松了下来', 'learn', 6, { an: -0.04, al: 0, cx: 366, cy: 158, z: 2.1 }],
  ['众香世界来的客人要回去了', 'gift', 7, { cx: 170, cy: 160, z: 1.3 }],
  ['回到众香世界后，能忆念世尊', 'gift', 6, { cx: 250, cy: 156, z: 1.7 }],
  ['佛给他们的礼物，是两个词', 'gift', 7, { bright: 1.6, cx: 290, cy: 146, z: 1.9 }],
  ['孩子要一天一天地带', 'care', 8, { cx: 196, cy: 162, z: 1.3 }],
  ['也不要躲在里面不出来', 'cave', 8, { go: 1, cx: 214, cy: 162, z: 1.35 }],
  ['像一个好医生', 'doctor', 10, { cx: 330, cy: 160, z: 1.5 }],
  ['一直铺到膝盖那么深', 'strew', 8, { fl: 1, cx: 200, cy: 146, z: 1.15 }],
  ['他们行了礼，绕佛三圈', 'strew', 7, { away: 1, bright: 1.2, cx: 200, cy: 130, z: 1.1 }],
  ['低头找自己的脚', 'after', 6, { an: 0.56, al: 0.2, cx: 378, cy: 178, z: 2.3 }],
  ['佛转过来，有一句话要问他', 'after', 8, { an: 0.03, al: 0, bright: 1.4, cx: 260, cy: 154, z: 1.7 }],
]);

const sets = (K) => {
  const { g } = K, S = vimalaStage(K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, u1, curve, shape, flat, bodhi, buddha } = S;
  const wisp = (x, y, w, h, now, c = '246,170,196', a = 0.7, o = 0, lw = 3.4) => { const m = 14, P = [], Q = [], f = (t) => [x + w * t + Math.sin(t * 7 + now * 1.3 + o) * 7 * (0.3 + t), y + h * t + Math.cos(t * 6 + now * 1.1 + o) * 8 * (0.3 + t)]; for (let n = 0; n <= m; n++) { const u = n / m, [p0, p1] = f(u), [q0, q1] = f(u + 0.02), d = Math.hypot(q0 - p0, q1 - p1) || 1, k = lw * 0.75 * Math.sin(Math.PI * lerp(0.04, 0.96, u)); P.push([p0 - ((q1 - p1) / d) * k, p1 + ((q0 - p0) / d) * k]); Q.unshift([p0 + ((q1 - p1) / d) * k, p1 - ((q0 - p0) / d) * k]); } poly([...P, ...Q], `rgba(${c},${a})`); };
  const WC = ['246,170,196', '255,214,130', '176,220,200', '200,180,240'], BC = ['rose', 'white', 'green', 'violet'];
  /** 手掌上那一屋子人缩小的样子：几张大椅子、几点光、几个小人。底边中点 (x, y)，宽约 150×k */
  const party = (x, y, k, now) => put(x, y, k, () => { for (const [u, i] of [[-60, 1], [-22, 2], [20, 0], [60, 1]]) { S.highseat(u, 0, 0.34, now, i); oval(u, -46, 11, 11, 'rgba(255,240,210,.6)'); oval(u, -46, 6.4, 6.4, '#fffcf2'); } for (let n = 0; n < 11; n++) S.mini(-68 + n * 13.6, 5 + (n % 2) * 4, 0.62, n * 3 + 1); });
  const heaps = (d, front, now) => { if (d < 0.02) return; const c = ['#f7b7c4', '#fdf3de', '#f3c25a', '#cbb6ea', '#a9dccb']; const y0 = front ? 262 : 242; for (let n = 0; n < (front ? 54 : 34); n++) { const x = -240 + n * (front ? 17 : 26) + RN[n] * 10, h = 22 * d; oval(x, y0 + 8, 24, h + (front ? 8 : 0), ['#f3a9b8', '#f7dba0', '#e6c4e6'][n % 3]); } for (let n = 0; n < (front ? 150 : 90); n++) { const x = -240 + RN[n] * 900, y = y0 + 2 - h1(n) * 22 * d + (front ? RN[n + 200] * 40 : 0); put(x, y, front ? 1.15 : 0.9, () => { for (let q = 0; q < 5; q++) { const t = (q / 5) * TAU; oval(Math.cos(t) * 3, Math.sin(t) * 2.6, 2.8, 2.4, c[n % 5]); } oval(0, 0, 1.7, 1.5, n % 5 === 2 ? '#fff3d6' : '#e8a63c'); }, n); } };
  const h1 = (n) => RN[(n * 7 + 31) % 500];
  const grove = ({ s, now, p }) => {
    const v = cam(p, now); S.amra(v, now, { bright: p.bright, bodhis: 0, folk: p.ch > 0.5 ? 0 : 1 });
    lens(v, 1, () => {
      if (p.ch > 0.02) { for (const [x, i, c] of [[-150, 0, 'violet'], [-92, 1, 'rose'], [-34, 2, 'white'], [24, 0, 'green'], [82, 1, 'violet']]) { S.highseat(x, 226, 0.5 * p.ch, now, i); if (p.guests < 0.5 && p.away < 0.5) { const y = 226 - 62 * p.ch; bodhi(x, y, now, { c, r: 8, seat: 0 }); if (p.sc > 0.02) for (let n = 0; n < 2; n++) wisp(x - 5 + n * 10, y - 10, (n - 0.5) * 34, -50, now, WC[(n + i) % 4], 0.8 * p.sc, x + n * 2, 3.8); } } S.sangha(-300, 60, 250, 7, 0.7, { rows: 1 }); }
      heaps(p.fl, 0, now);
      if (p.guests > 0.5) for (let n = 0; n < 7; n++) { const w = p.away, a = ramp(s, 0, 4.6) * TAU * 1.5 * (w > 0.01 ? 1 : 0), x0 = 60 + n * 24, y0 = 206 + (n % 2) * 14, out = w > 0.01 ? ramp(s, 4.4, 5.4) : 0, th = (n / 7) * TAU + a, k = w > 0.01 ? ramp(s, 0, 1) : 0, x = lerp(x0, 306 + Math.cos(th) * 118, k), y = lerp(y0, 196 + Math.sin(th) * 26, k) - out * 190; if (out < 0.98) { bodhi(x, y, now, { c: BC[n % 4], r: 9 * (1 - out * 0.6), a: 1 - out, seat: k < 0.1 ? 1 : 0 }); if (!k) wisp(x, y - 11, (n - 3) * 6, -44, now, WC[n % 4], 0.75, n * 2, 3.8); } }
      const br = Math.sin(now * 1.2) * 0.5, h = p.shh;
      if (p.sh > 0.02) { if (p.sc > 0.02) for (let n = 0; n < 3; n++) wisp(140 + n * 8, 160 - n * 8, (n - 1) * 34, -66, now, WC[n], 0.85 * p.sc, n * 2 + 1, 4); person('shariputra', 150, 240, { face: p.shf, nod: p.shn, breath: br, h1: [lerp(13, 25, h), lerp(-42, -58, h)], h2: [lerp(11, 22, h), lerp(-42, -54, h)] }); }
      if (p.vx > -300) { if (p.sc > 0.02) for (let n = 0; n < 2; n++) wisp(p.vx - 4 + n * 9, 156, (n - 0.5) * 40, -64, now, WC[n + 2], 0.8 * p.sc, n * 2 + 4, 4); person('vimala', p.vx, 240, { nod: p.vn, breath: br, h1: [lerp(13, 28, p.vh), lerp(-42, -62, p.vh)] }); }
      const a = p.ah; person('ananda', p.ax, 240, { face: -1, nod: p.an, lean: p.al, breath: Math.sin(now * 1.2 + 1) * (p.sc > 0.5 && p.an < -0.1 ? 1.6 : 0.5), h1: [lerp(13, 21, a), lerp(-42, -63, a)], h2: [lerp(11, 20, a), lerp(-42, -61, a)] });
      heaps(p.fl, 1, now); if (p.fl > 0.05 && p.away < 0.5 && p.guests > 0.5) S.petals(now * 2.4, 1, ['#f7b7c4', '#fdf3de', '#f3c25a'], 60);
    });
    return v;
  };
  return {
    first: grove, grove, smell: grove, learn: grove, gift: grove, strew: grove, after: grove,
    smell2({ s, now, p }) { grove({ s, now, p }); },
    /** 树往两边退开，金色漫过来 */
    widen({ s, now, p }) { const v = grove({ s, now, p }), w = p.w; lens(v, 1, () => { glow(230, 180, 560, 0.38 * w, '255,204,92'); for (const [x, d, k] of [[96, -1, 1.7], [452, 1, 1.75], [30, -1, 1.45], [540, 1, 1.5]]) S.mango(x + d * 330 * ramp(s, 0.2, 5.5), 244, k, now); for (let n = 0; n < 26; n++) { const u = u1(RN[n] + now * 0.16); oval(-60 + RN[n + 40] * 540, 246 - u * 130, 2, 2, `rgba(255,240,180,${w * Math.sin(Math.PI * u)})`); } }); },
    /** 他弯腰，把那一屋子人放到草地上，放下就长回原来那么大 */
    set({ s, now, p, B }) {
      const v = cam(p, now), b = ramp(s, 0.6, 2.8), gr = ramp(s, 3, 6), up = ramp(s, 3.2, 4.6), l = b * (1 - up); S.amra(v, now, { bodhis: 0, folk: 0 });
      lens(v, 1, () => { S.sangha(-300, -120, 250, 4, 0.7, { rows: 1 }); person('ananda', 376, 240, { face: -1, nod: 0.1, lean: 0.06 }); const x = lerp(182, 236, up), hx = lerp(40, 46, l), hy = lerp(-62, -12, l); if (b < 0.98 || gr < 0.02) party(x - hx, 240 + hy - 3, 0.52, now); else { const k = lerp(0.52, 1.5, gr); party(lerp(x - hx, 60, gr), lerp(228, 236, gr), k, now); } person('vimala', x, 242, { face: -1, lean: lerp(0.02, 0.92, l), nod: lerp(0, 0.2, l), h1: up > 0.5 ? [13, -42] : [hx, hy], h2: up > 0.5 ? [11, -42] : [hx - 10, hy + 3] }); });
    },
    round({ s, now, p }) {
      const v = cam(p, now), a = -s * 0.85 + 2.2, x = 306 + Math.cos(a) * 128, y = 236 + Math.sin(a) * 20, back = Math.sin(a) < 0, st = s < 7.95 ? now * 5 : null; const him = () => person('vimala', x, y, { k: 0.86 + 0.1 * Math.sin(a), face: Math.sin(a) > 0 ? 1 : -1, step: st, h1: [18, -62], h2: [15, -58] }); S.amra(v, now, { bodhis: 0, folk: 0, seat: 0 });
      lens(v, 1, () => { for (const [q, i, c] of [[-150, 0, 'violet'], [-92, 1, 'rose'], [-34, 2, 'white'], [24, 0, 'green'], [82, 1, 'violet']]) { S.highseat(q, 226, 0.5, now, i); bodhi(q, 164, now, { c, r: 8, seat: 0 }); } S.mango(AMRA.seat + 4, 228, 1.75, now); if (back) him(); S.lionseat(AMRA.seat, 230, 1); buddha(AMRA.light[0], AMRA.light[1], now); if (!back) him(); });
    },
    rise({ s, now, p }) { const v = cam(p, now); S.room(v, now, { empty: 1, big: 0.85, bed: 0 }); lens(v, 1, () => { S.plinth(20, 230, 0.6, 1); S.highseat(20, 190, 0.6, now, 1); bodhi(20, 118, now, { c: 'rose', r: 8, seat: 0 }); S.plinth(88, 230, 0.6, 2); S.highseat(88, 190, 0.6, now, 2); bodhi(88, 118, now, { c: 'green', r: 8, seat: 0 }); S.sickbed(300, 230, 1, now, { empty: 1 }); const t = ramp(s, 0.2, 2.6), x = lerp(286, 216, t); bodhi(146, 170, now, { c: 'manjushri', r: 14 }); person('vimala', x, 242, { face: -1, step: t > 0.02 && t < 0.98 ? now * 4.6 : null, h1: [lerp(14, 30, ramp(s, 2.6, 4)), lerp(-42, -62, ramp(s, 2.6, 4))] }); }); },
    /** 近看那只手掌 */
    palm({ s, now, p }) {
      const v = cam(p, now); wash(['#8fcad2', '#e6ecd0', '#f6e2b4'], -60, 260);
      lens(v, 1, () => { glow(206, 150, 240, 0.6, '255,248,220'); const b = Math.sin(now * 0.9) * 2; put(0, b, 1, () => { shape('#fbf7ee', () => { g.moveTo(-260, 330); g.lineTo(-40, 236); g.lineTo(24, 250); g.lineTo(36, 306); g.lineTo(-120, 420); }); curve('#e0b050', 6, () => { g.moveTo(24, 250); g.quadraticCurveTo(38, 280, 36, 306); }); curve('#d9cfbd', 3, () => { g.moveTo(-150, 300); g.quadraticCurveTo(-60, 274, 10, 290); }); for (const [y, l] of [[232, 356], [246, 368], [260, 360], [273, 338]]) limb([[230, y + 6], [l - 14, y - 4], [l, y - 12]], '#a8714a', 17); shape('#a8714a', () => { g.moveTo(20, 252); g.quadraticCurveTo(70, 220, 130, 224); g.lineTo(262, 226); g.quadraticCurveTo(286, 254, 262, 282); g.quadraticCurveTo(150, 306, 34, 304); }); shape('#c08a60', () => { g.moveTo(66, 238); g.quadraticCurveTo(150, 226, 262, 232); g.quadraticCurveTo(262, 246, 170, 250); g.quadraticCurveTo(100, 252, 66, 238); }); limb([[76, 244], [60, 214], [70, 196]], '#a8714a', 18); curve('#8f5c3c', 2, () => { g.moveTo(120, 262); g.quadraticCurveTo(190, 280, 246, 258); }); party(174, 240, 1.18, now); bodhi(174, 128, now, { c: 'manjushri', r: 11, seat: 0 }); }); for (const [x, y, k] of [[-20, 96, 1.2], [380, 70, 1.3], [340, 196, 0.9]]) for (const [u, w, r] of [[-20, 0, 24], [14, -6, 28], [38, 2, 18]]) oval(x + (u + Math.sin(now * 0.3) * 5) * k, y + w * k, r * k * 1.2, r * 0.42 * k, 'rgba(255,253,246,.85)'); });
    },
    walk({ s, now, p }) { const v = cam(p, now), x = lerp(90, 214, cl(s / 7.6)), st = s < 7.6 ? now * 4.8 : null; S.vaishali(v, now, { folk: 0 }); lens(v, 1, () => { S.crowd(-60, 60, 250, 6, 0.9, now, { rows: 1 }); S.crowd(330, 440, 250, 5, 0.9, now, { rows: 1, o: 20 }); person('vimala', x, 262, { step: st, h1: [36, -66], h2: [-10, -42] }); const b = st ? Math.abs(Math.cos(st)) * -1.6 : 0; party(x + 40, 192 + b, 0.56, now); glow(x + 40, 176, 60, 0.6, '255,244,210'); }); },
    /** 那碗饭：他只能在话里吃 */
    bowl({ now, p }) { const v = cam(p, now); S.room(v, now, { empty: 1, big: 0.85, bed: 0 }); lens(v, 1, () => { box(150, 214, 100, 7, '#a8693c', 3); limb([[160, 220], [156, 244]], '#8a5a34', 5); limb([[240, 220], [244, 244]], '#8a5a34', 5); glow(200, 196, 100, 0.8, '255,246,220'); for (let n = 0; n < 4; n++) wisp(186 + n * 9, 188, (n - 1.5) * 22, -76, now, WC[n], 0.8, n * 2, 5); S.bowl(200, 214, 1.7, 1); put(200, 214, 1.7, () => { shape('#fffdf6', () => { g.moveTo(-12.4, -11); g.quadraticCurveTo(-9, -23, 0, -24); g.quadraticCurveTo(9, -23, 12.4, -11); g.quadraticCurveTo(0, -7.4, -12.4, -11); }); for (let n = 0; n < 11; n++) oval(-8 + n * 1.6, -13 - (n % 3) * 3, 1.4, 0.8, n % 2 ? '#f3e6c6' : '#fff', n); }); }); },
    /** 太阳一天天过去 */
    days({ now, p }) {
      const v = cam(p, now), d = u1(now * 0.13), n0 = Math.pow(cl(Math.abs(d - 0.5) * 2.4 - 0.3), 1.4); S.sky('day', v, now, { hills: null }); fade(cl(n0), () => S.sky('night', v, now, { hills: null }));
      lens(v, 0.4, () => { const a = Math.PI * (1.15 - 1.3 * d) ; const x = 200 + Math.cos(a) * 190, y = 210 - Math.sin(a) * 170; glow(x, y, 90, 0.7, '255,232,176'); oval(x, y, 15, 15, '#fff0c4'); }); lens(v, 1, () => { flat(224, n0 > 0.5 ? '#3f5a5e' : '#8cb873'); S.mango(330, 234, 1.3, now, n0 > 0.5 ? { c: '#2f5a5e', d: '#26494f', e: '#3f7470' } : {}); for (let n = 0; n < 4; n++) wisp(166 + n * 12, 188 - n * 3, (n - 1.5) * 34, -78, now, WC[n], 0.85, n * 1.8, 4.6); S.seated('bhikkhu', 184, 242, { nod: 0.05, k: 1.05 }); });
    },
    cure({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 1.4, 6.6); S.market(v, now, { poor: 1, time: 'dawn' });
      lens(v, 1, () => { for (let n = 0; n < 16; n++) { const u = u1(RN[n] + now * 0.22), a = RN[n + 20] * TAU, q = (1 - t) * Math.sin(Math.PI * u); oval(206 + Math.cos(a) * (12 + u * 56), 188 + Math.sin(a) * 24 - u * 40, 8 + u * 9, 6 + u * 6, `rgba(92,70,96,${0.6 * q})`); } glow(204, 190, 90 * t, 0.7, '210,244,200'); person('sickman', 200, 242, { sit: 1, seat: 14, lean: lerp(0.44, 0.04, t), nod: lerp(0.5, -0.04, t), h1: [22, -24], h2: [18, -20] }); person('servant', 292, 242, { face: -1, nod: 0.14, h1: [26, -50], h2: [20, -46] }); S.bowl(264, 192, 0.9, 0); });
    },
    tree({ s, now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'day', sun: [350, 34, 18] }); lens(v, 1, () => { glow(232, 90, 190, 0.6, '255,240,190'); S.blossom(232, 244, 2.3, now, '#8cc474', '#5f9e5c'); for (let n = 0; n < 16; n++) { const u = u1(RN[n] + now * 0.09); oval(120 + RN[n + 30] * 230 + Math.sin(now + n) * 8, 70 + u * 170, 3.4, 1.9, `rgba(255,232,150,${Math.sin(Math.PI * u)})`, now + n); } [['woman2', 60], ['man', 104], ['child', 146]].forEach(([w, x], n) => person(w, x, 246, { k: w === 'child' ? 0.7 : 0.95, sit: 1, seat: 12, nod: -0.36, lean: -0.05, h1: [22, -20], h2: [18, -18] })); person('farmer', 330, 246, { nod: -0.5, lean: -0.06, h1: [12, -44] }); person('poorwoman', 372, 246, { face: -1, nod: -0.46, h1: [12, -44] }); }); },
    moon({ now, p }) { const v = cam(p, now); S.sky('night', v, now, { sun: null, hills: ['#2a3a66', '#27385a'], y: 176 }); lens(v, 0.6, () => { glow(200, 60, 110, 0.7, '220,230,255'); oval(200, 60, 20, 20, '#f5f0dc'); }); lens(v, 1, () => { box(-1600, 182, 3600, 600, '#203a68'); limb([[-1600, 182], [1900, 182]], '#6f86c8', 2); for (let n = 0; n < 9; n++) { const w = 21 * Math.sin(((n + 0.7) / 9.4) * Math.PI), y = 206 + n * 4.4; limb([[200 - w + Math.sin(now * 1.6 + n) * 2, y], [200 + w + Math.sin(now * 1.6 + n) * 2, y]], '#f5f0dc', 3.6); } for (let n = 0; n < 16; n++) { const x = -200 + RN[n] * 800, y = 190 + RN[n + 20] * 80; limb([[x, y], [x + 20, y]], 'rgba(150,176,240,.4)', 1.6); } S.lotus(120, 226, 0.9); S.lotus(300, 244, 1.1); oval(66, 262, 90, 18, '#2c3f62'); person('child', 82, 256, { k: 0.8, sit: 1, seat: 10, lean: 0.4, nod: 0.3, h1: [34, -12 + 2 * Math.sin(now * 2)], h2: [18, -14] }); }); },
    /** 三处不一样的国土，同一片天 */
    lands({ now, p }) {
      const v = cam(p, now); S.sky('day', v, now, { sun: [210, 10, 17], hills: null });
      lens(v, 1, () => { flat(224, '#9cc47a'); poly([[-1500, 214], [90, 214], [130, 232], [130, 700], [-1500, 700]], '#e6c488'); for (const [x, h] of [[-60, 40], [30, 54]]) shape('#dcb474', () => { g.moveTo(x - 90, 216); g.quadraticCurveTo(x, 216 - h, x + 90, 216); }); for (let n = 0; n < 3; n++) S.townhouse(-40 + n * 40, 226, 34, 34 + RN[n] * 20, n); S.palm(92, 232, 0.8, now); S.palm(-70, 234, 0.9, now); S.pond(214, 246, 72, 14, now); S.blossom(160, 236, 0.9, now); S.blossom(270, 238, 0.8, now, '#f9dc9a', '#e9bf70'); poly([[290, 226], [350, 100], [392, 160], [440, 76], [520, 226]], '#a9bccb'); poly([[332, 138], [350, 100], [364, 122], [352, 130]], '#f7f5ec'); poly([[418, 118], [440, 76], [462, 116], [442, 126]], '#f7f5ec'); poly([[310, 222], [1900, 222], [1900, 700], [300, 700]], '#eef0ea'); S.leafhut(372, 236, 0.7); S.tree(430, 238, 0.7, '#5d8a78', '#47705f'); person('farmer', 60, 252, { k: 0.8, nod: -0.4 }); person('woman', 222, 268, { k: 0.8, nod: -0.4 }); person('ascetic', 400, 252, { k: 0.8, face: -1, nod: -0.4 }); });
    },
    /** 船上的人放绳子量海 */
    deep({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 0.6, 5.4), y = lerp(70, 236, t); wash(['#a3d2d0', '#4f9fb4', '#1f5d86', '#0f2f58'], -40, 270);
      lens(v, 1, () => { box(-1600, -900, 3600, 960, '#a9d6d4'); box(-1600, 58, 3600, 3, '#e6f6f0'); for (let n = 0; n < 6; n++) poly([[20 + n * 70, 62], [42 + n * 70, 62], [10 + n * 84, 300], [-40 + n * 84, 300]], 'rgba(220,246,244,.09)'); shape('#c9b184', () => { g.moveTo(-1500, 246); g.quadraticCurveTo(200, 226, 1900, 246); g.lineTo(1900, 700); g.lineTo(-1500, 700); }); for (const [x, c] of [[70, '#d9647a'], [320, '#e9a53f'], [374, '#8a62a8']]) for (let q = -2; q <= 2; q++) curve(c, 5, () => { g.moveTo(x, 244); g.quadraticCurveTo(x + q * 6, 222, x + q * 10 + Math.sin(now + q) * 2, 210 + Math.abs(q) * 6); }); for (let n = 0; n < 7; n++) { const x = u1(RN[n] + now * 0.03) * 700 - 150, q = 96 + RN[n + 9] * 110; oval(x, q, 9, 4.4, ['#f3b84a', '#f2a0b4', '#e8f0ee'][n % 3]); poly([[x - 8, q], [x - 15, q - 5], [x - 15, q + 5]], ['#f3b84a', '#f2a0b4', '#e8f0ee'][n % 3]); } const b = Math.sin(now * 1.2) * 1.6; curve('#f3e2b4', 2, () => { g.moveTo(222, 24 + b); g.quadraticCurveTo(210, (y + 24) / 2, 208 + Math.sin(now) * 2, y); }); for (let n = 1; n < 12; n++) { const yy = 30 + n * 18; if (yy < y - 6) oval(lerp(220, 208, yy / 236), yy, 2.6, 2, '#c2413c'); } poly([[203, y - 4], [213, y - 4], [216, y + 8], [200, y + 8]], '#6f7a86'); person('servant', 194, 58 + b, { k: 0.82, sit: 1, seat: 14, lean: 0.26, nod: 0.3, h1: [32, -36], h2: [26, -30] }); shape('#8a5a34', () => { g.moveTo(134, 44 + b); g.quadraticCurveTo(150, 72 + b, 200, 72 + b); g.quadraticCurveTo(250, 72 + b, 268, 42 + b); g.quadraticCurveTo(200, 58 + b, 134, 44 + b); }); });
    },
    /** 夜里：带孩子的，守病人的 */
    care({ s, now, p }) { const v = cam(p, now); S.room(v, now, { time: 'night', empty: 1, bed: 0, lamp: 1 }); lens(v, 1, () => { S.lampstand(196, 232, 0.9, now, 1); person('woman', 96, 240, { sit: 1, seat: 22, nod: 0.36, lean: 0.06 + 0.03 * Math.sin(now * 1.4), h1: [22, -40], h2: [12, -44] }); box(72, 218, 44, 8, '#8a5a34', 2); S.baby(112, 194 + Math.sin(now * 1.4), 0.85, now); S.couch(306, 234, 0.9); S.sleeper('sickman', 308, 200, 0.9, now); person('licchavi4', 240, 240, { sit: 1, seat: 18, lean: 0.24, nod: 0.24, h1: [36, -38 + Math.sin(now * 1.6) * 2], h2: [20, -26] }); }); },
    /** 洞里很安静；他坐够了，走下山回村子去 */
    cave({ s, now, p, B }) { const v = cam(p, now), t = B.p.go ? ramp(s, 1.6, 7.6) : 0; S.wild(v, now, { time: 'dawn' }); lens(v, 1, () => { poly([[-1500, 60], [20, 70], [120, 96], [172, 160], [186, 236], [-1500, 236]], '#7a6a70'); poly([[120, 96], [172, 160], [186, 236], [150, 236]], '#615460'); S.arch(92, 236, 48, 108, '#2f2638'); glow(92, 196, 60, 0.6 * (1 - t), '200,214,255'); for (let n = 0; n < 4; n++) S.townhouse(300 + n * 42, 234, 36, 34 + RN[n] * 18, n, { lit: 1 }); const x = lerp(92, 262, t), st = t > 0.01 && t < 0.99, sit = 1 - ramp(s, 0.6, 1.8); person('ascetic3', x, 244, sit > 0.5 ? { sit: 1, seat: 9, legs: 'cross', h1: [15, -14], h2: [12, -12] } : { step: st ? now * 4.8 : null, h1: [15, -42] }); }); },
    /** 左边山上采药，右边一家一家送 */
    doctor({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 2.6, 7.6); S.wild(v, now, { time: 'day', sun: [60, 30, 16] });
      lens(v, 1, () => { poly([[-1500, 90], [-20, 110], [70, 160], [150, 226], [170, 240], [-1500, 240]], '#7fa66a'); poly([[70, 160], [150, 226], [170, 240], [90, 240]], '#6a8f58'); for (let n = 0; n < 13; n++) { const x = -60 + n * 16, y = 228 + (n % 3) * 6; for (const d of [-1, 0, 1]) limb([[x, y], [x + d * 6, y - 15]], ['#4f8a52', '#6fae5c', '#8a9a3c'][n % 3], 2.4); oval(x, y - 16, 3, 3, ['#d9647a', '#f3c25a', '#cbb6ea'][n % 3]); } S.townhouse(276, 236, 84, 90, 1); S.townhouse(376, 236, 84, 96, 2); const x = lerp(34, 262, t), st = t > 0.01 && t < 0.99, pick = 1 - ramp(s, 1.8, 2.6); person('oldman', x, 248, { step: st ? now * 5 : null, lean: 0.7 * pick, nod: 0.2 * pick, h1: pick > 0.3 ? [38, -18 + 5 * Math.sin(now * 4)] : t > 0.97 ? [32, -56] : [18, -48], h2: [10, -44] }); put(x - 21, 200 + 14 * pick, 0.9, () => { shape('#c9a05a', () => { g.moveTo(-14, -18); g.quadraticCurveTo(-17, 4, -8, 10); g.lineTo(8, 10); g.quadraticCurveTo(17, 4, 14, -18); }); for (let n = 0; n < 5; n++) limb([[-9 + n * 4.5, -18], [-12 + n * 6, -31]], ['#4f8a52', '#6fae5c', '#8a9a3c'][n % 3], 3); }, 0.5 * pick); person('poorwoman', 316, 248, { face: -1, nod: 0.1, h1: [t > 0.97 ? 24 : 14, t > 0.97 ? -54 : -42] }); if (t > 0.97) { oval(294, 192, 5, 6, '#7fb06a'); } person('child', 352, 248, { k: 0.7, face: -1 }); });
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
