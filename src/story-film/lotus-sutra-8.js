// 《妙法莲华经》第 8 章（化城喻品），「讲成故事」：很久以前一位佛坐了十劫才成佛，十六个孩子丢下玩具跑来；第十六个就是释迦牟尼，那时坐在他面前听的就是今天的弟子。然后是荒野里走不动的一队人，带路的人变出一座城，歇够了，城不见了。
// 佛只画光；十六个孩子后来都成了佛，所以从头到尾也只画成一蹦一跳的小光（kid），旁边的母亲、国王、听的人画成人。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { LOTUS_FOLK, PEAK, lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const HILL = { cx: 230, cy: 150, z: 1.1, hand: 0, nod: 0 }, TREE = { cx: 200, cy: 150, z: 1, lit: 0, days: 0, wind: 0, boys: 0, ring: 0 }, PATH = { cx: 200, cy: 150, z: 1, w: 0, sit: 0, up: 0, city: 0, back: 0, lie: 0, isle: 0 };
const START = {
  hill: HILL, hillAsk: { ...HILL, z: 1.4 }, hillWho: { ...HILL, z: 1.4, cx: 280 }, hillYou: { ...HILL, z: 1.6 }, hillNear: { ...HILL, z: 1.5 }, hillKnee: { ...HILL, z: 1.6, cx: 250 },
  dust: { cx: 200, cy: 150, z: 1, w: 0, bag: 1 }, old: { cx: 200, cy: 150, z: 1.2 },
  tree: TREE, treeBoys: { ...TREE, lit: 1, boys: 0 }, play: { cx: 200, cy: 170, z: 1.2, run: 0 }, chase: { cx: 100, cy: 160, z: 1.1, x: 0 },
  quake: { cx: 200, cy: 150, z: 0.9, on: 0 }, gap: { cx: 200, cy: 150, z: 1.2, on: 0 }, heaven: { cx: 200, cy: 150, z: 1.1, lit: 0 }, fly: { cx: 200, cy: 150, z: 1, x: 0 }, meet: { cx: 200, cy: 130, z: 0.8, in: 0 },
  talk: { cx: 200, cy: 150, z: 1, near: 0, robe: 0 }, seats: { cx: 200, cy: 150, z: 1, up: 0, out: 0 }, ages: { cx: 60, cy: 150, z: 1, x: 0 }, sixteen: { cx: 200, cy: 150, z: 0.9, n: 0 }, front: { cx: 200, cy: 170, z: 1.3 },
  path: PATH, pathTired: { ...PATH, w: 560, z: 1.3 }, pathCity: { ...PATH, w: 560, sit: 1, cx: 220, z: 1 }, pathGone: { ...PATH, w: 560, city: 1, lie: 1, cx: 200, z: 1 }, pathOn: { ...PATH, w: 560, up: 1, z: 1 },
  inside: { cx: 200, cy: 170, z: 1.2 }, gateSit: { cx: 200, cy: 170, z: 1.4 }, elders: { cx: 200, cy: 150, z: 1.1, gone: 0 }, last: { cx: 180, cy: 160, z: 1.3, w: 0 },
};
export const BEATS = chain(START, [
  ['久得没有办法数', 'hill', 6, { cx: 230, cy: 150, z: 1.3 }],
  ['他叫大家想一个人', 'dust', 9, { w: 420, bag: 0.6, cx: 210, cy: 146, z: 1.1 }],
  ['一直走到手里一粒也不剩', 'dust', 8, { w: 900, bag: 0, cx: 190, cy: 150, z: 1.5 }],
  ['那件事，比这个还要久', 'hillAsk', 5, { cx: 170, cy: 176, z: 1.7 }],
  ['回忆起他来', 'hillAsk', 6, { cx: 308, cy: 142, z: 1.9 }],
  ['他记得的，是从前的一位佛', 'old', 7, { cx: 200, cy: 150, z: 1.6 }],
  ['他在一棵树下坐好', 'tree', 7, { cx: 200, cy: 160, z: 1.2 }],
  ['什么也没有来', 'tree', 5, { cx: 200, cy: 186, z: 2.2 }],
  ['天上的神替他敲鼓', 'tree', 9, { wind: 1, cx: 200, cy: 130, z: 1 }],
  ['他坐了一个中劫', 'tree', 9, { days: 5, wind: 0.6, cx: 200, cy: 150, z: 0.85 }],
  ['连天上的神都发愁了', 'tree', 6, { cx: 200, cy: 70, z: 1.12 }],
  ['有一天，它来了', 'tree', 8, { lit: 1, wind: 0, cx: 200, cy: 160, z: 1.3 }],
  ['家里有十六个儿子', 'play', 7, { cx: 190, cy: 190, z: 1.7 }],
  ['妈妈和奶妈哭着跟在后面', 'chase', 8, { x: 260, cx: 280, cy: 166, z: 1.15 }],
  ['十六个孩子跑到树下', 'treeBoys', 8, { boys: 1, ring: 1, cx: 200, cy: 170, z: 1.25 }],
  ['然后他们开口要一样东西', 'treeBoys', 7, { ring: 1, cx: 170, cy: 196, z: 2 }],
  ['所有的世界都晃了一下', 'quake', 7, { on: 1, cx: 200, cy: 150, z: 1.05 }],
  ['世界和世界中间有一些缝', 'gap', 7, { cx: 200, cy: 176, z: 1.7 }],
  ['那一天，光照进去了', 'gap', 8, { on: 1, cx: 200, cy: 160, z: 1.25 }],
  ['梵天们的宫殿也忽然亮', 'heaven', 7, { lit: 1, cx: 200, cy: 150, z: 1.25 }],
  ['他们坐着自己的宫殿就出发了', 'fly', 8, { x: 520, cx: 200, cy: 140, z: 1.1 }],
  ['都飞到了同一棵树下', 'meet', 8, { in: 1, cx: 200, cy: 130, z: 0.75 }],
  ['梵天们撒了花', 'meet', 7, { cx: 200, cy: 170, z: 1.3 }],
  ['佛开始讲了', 'talk', 7, { cx: 200, cy: 160, z: 1.15 }],
  ['那十六个孩子还不满足', 'talk', 7, { near: 1, robe: 1, cx: 250, cy: 190, z: 1.7 }],
  ['孩子们全记住了', 'talk', 7, { cx: 80, cy: 180, z: 1.7 }],
  ['佛走进屋子去静坐', 'seats', 6, { cx: 316, cy: 160, z: 1.7 }],
  ['就各自摆好一个高高的座位', 'seats', 8, { up: 1, cx: 150, cy: 170, z: 1.35 }],
  ['这些人从此跟着他们', 'ages', 9, { x: 420, cx: 420, cy: 156, z: 1.15 }],
  ['佛终于走出来了', 'seats', 7, { up: 1, out: 1, cx: 220, cy: 156, z: 1.05 }],
  ['东方有两位', 'sixteen', 8, { n: 15, cx: 200, cy: 150, z: 0.8 }],
  ['是第十六位', 'sixteen', 8, { n: 16, cx: 200, cy: 150, z: 1.9 }],
  ['山上静得听得见风', 'hillWho', 5, { cx: 200, cy: 146, z: 0.85 }],
  ['坐在第十六个座位前面听的', 'front', 7, { cx: 216, cy: 176, z: 1.4 }],
  ['就是你们', 'hillYou', 7, { cx: 190, cy: 180, z: 1.9 }],
  ['大迦叶把这句话在心里又听了一遍', 'hillYou', 7, { hand: 1, cx: 256, cy: 190, z: 3.1 }],
  ['有一大群人，要到', 'path', 8, { w: 180, cx: 200, cy: 140, z: 0.9 }],
  ['带路的人走在最前面', 'path', 7, { w: 340, cx: 290, cy: 166, z: 1.8 }],
  ['走了很久。水袋空了', 'path', 8, { w: 540, cx: 150, cy: 190, z: 2 }],
  ['有一个人坐了下来', 'pathTired', 8, { sit: 1, cx: 160, cy: 180, z: 1.4 }],
  ['我们又累又乏', 'pathTired', 7, { cx: 130, cy: 186, z: 2.2 }],
  ['带路的人回过头', 'pathTired', 7, { back: 1, cx: 250, cy: 166, z: 1.6 }],
  ['有了一座城', 'pathCity', 8, { city: 1, cx: 390, cy: 120, z: 0.95 }],
  ['白的城墙', 'pathCity', 7, { cx: 520, cy: 130, z: 1.35 }],
  ['这就是那个大城镇', 'pathCity', 6, { back: 1, up: 0, cx: 260, cy: 160, z: 1.4 }],
  ['坐在地上的人，又站了起来', 'pathCity', 6, { sit: 0, cx: 150, cy: 180, z: 1.7 }],
  ['他们走进城门', 'inside', 8, { cx: 180, cy: 184, z: 1.5 }],
  ['有人说，到了', 'inside', 6, { cx: 290, cy: 196, z: 2.2 }],
  ['带路的人没有催', 'gateSit', 8, { cx: 180, cy: 184, z: 1.8 }],
  ['然后，城没有了', 'pathGone', 7, { city: 0, cx: 260, cy: 150, z: 0.95 }],
  ['没有墙，没有池塘', 'pathGone', 7, { lie: 0, cx: 140, cy: 176, z: 1.5 }],
  ['带路的人站在前面', 'pathGone', 7, { back: 1, cx: 300, cy: 164, z: 2 }],
  ['后面有了脚步声', 'pathOn', 9, { w: 860, isle: 1, cx: 230, cy: 150, z: 1.1 }],
  ['那座城，他们住过', 'elders', 8, { cx: 200, cy: 170, z: 1.4 }],
  ['你们只是离得近了', 'hillNear', 6, { cx: 270, cy: 156, z: 1.7 }],
  ['是千万众生的向导', 'hillNear', 6, { cx: 312, cy: 140, z: 2.2 }],
  ['先让他们歇一歇', 'inside', 7, { cx: 200, cy: 160, z: 1.05 }],
  ['还算不上任何涅槃', 'hillKnee', 6, { cx: 220, cy: 160, z: 1.4 }],
  ['大迦叶动了动膝盖', 'hillKnee', 6, { nod: 1, cx: 250, cy: 212, z: 3 }],
  ['他望着前面', 'last', 9, { w: 300, cx: 220, cy: 150, z: 1.15 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K, { seeker: { ...LOTUS_FOLK.monk, skin: '#a8714a', cloth: '#d8b06a', shade: '#b08a4a', sash: '#b08a4a' } }), { poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, listeners, seat, cam, flat, curve, shape, u1, tree, stars, mansion, sleeper } = S;
  const ELD = ['kashyapa', 'subhuti', 'katyayana', 'maudgalyayana'], moving = (B, p, k) => Math.abs((B.p[k] ?? p[k]) - p[k]) > 2;
  const hill = ({ now, p }) => { const v = cam(p, now); S.peak(v, now, { time: 'day' }); lens(v, 1, () => { listeners(-620, 236, 203, 30, 3, 0.5, now); listeners(400, 1000, 203, 20, 3, 0.5, now, { face: -1, o: 90 }); seat(PEAK.seat, 232, 1); buddha(PEAK.seat, PEAK.light, now); monk('shariputra', 56, 238, { now, nod: 0.04 }); monk('ananda', 398, 244, { now, face: -1 }); for (let n = 3; n >= 0; n--) { const h = n ? 0 : p.hand, j = n ? 0 : p.nod; monk(ELD[n], 250 - n * 45, 246 + (n % 2) * 5 - Math.max(0, Math.sin(now * 2.6)) * 1.6 * j, { now: now + n, kneel: 1, palm: j > 0.3 ? 0 : 1, bow: 0.06 + 0.24 * j, nod: 0.34 * h + 0.2 * j, h1: h > 0.05 ? [lerp(14, 27, h), lerp(-51, -46, h)] : j > 0.3 ? [13, -22] : undefined, h2: h > 0.05 ? [lerp(13, 21, h), lerp(-49, -43, h)] : j > 0.3 ? [8, -20] : undefined }); } }); S.flowers(now, 0.4, 8); };
  /** 十六个孩子里的一个：一小团会蹦的光。hop 0 静 → 1 蹦 */
  const KC = ['255,206,120', '255,226,150', '255,190,130', '250,236,180'];
  const kid = (x, y, now, i, { hop = 0, r = 5.6, a = 1 } = {}) => { const h = Math.abs(Math.sin(now * 5 + i * 1.3)) * 9 * hop; oval(x, y, 7, 2, `rgba(60,30,40,${0.18 * a})`); S.bodhisattva(KC[i % 4], x, y - 14 - h, now + i, { r, seat: 0, a }); };
  const cloudy = (x, y, k, a = 0.8) => { for (const [u, w, r] of [[-44, 50, 13], [0, 62, 18], [46, 50, 13]]) oval(x + u * k, y - (r - 13) * k, w * k, r * k, `rgba(255,248,240,${a})`); };
  /** 坐着宫殿飞的梵天：宫殿、云、阳台上一点淡光 */
  const flyer = (x, y, k, now, i, lit = 1) => { const yy = y + Math.sin(now * 0.9 + i) * 4; if (lit > 0.02) glow(x, yy - 50 * k, 130 * k, 0.55 * lit, '255,232,170'); cloudy(x, yy + 4, k * 1.05); mansion(x, yy, 0.8 * k, { lit: 0 }); for (const s of [-1, 1]) { put(x + s * 50 * k, yy - 2, k * 0.7, () => { shape('#c9985a', () => { g.moveTo(-14, -12); g.lineTo(14, -12); g.lineTo(9, 0); g.lineTo(-9, 0); }); for (let n = 0; n < 9; n++) oval(-11 + (n % 4) * 7, -15 - Math.floor(n / 4) * 6, 4.4, 4, ['#f7b7c0', '#fdf3de', '#f3b84a'][n % 3]); }); } };
  /** 浮在空中的一小块世界 */
  const isle = (x, y, k, i, lit = 1) => put(x, y, k, () => { const c = (a, b) => (lit > 0.5 ? a : b); if (lit > 0.5) glow(0, -10, 70, 0.35, '255,226,150'); poly([[-46, 0], [46, 0], [28, 16], [8, 30], [-12, 24], [-32, 12]], c('#b98a5e', '#3a3a68')); oval(0, 0, 47, 8, c(['#a9c47c', '#e0bd84', '#8fc0a4'][i % 3], '#4a4d80')); if (i % 3 === 0) tree(0, 0, 0.5, c('#5d9a62', '#3c4f78'), c('#47804e', '#33446a')); else if (i % 3 === 1) mansion(0, 0, 0.36, { night: lit < 0.5 }); else { S.hut(-10, 0, 0.5, lit); tree(20, 0, 0.36, c('#5d9a62', '#3c4f78'), c('#47804e', '#33446a')); } });
  // ── 很久以前的那棵树 ──
  const treeSet = ({ now, p }) => {
    const v = cam(p, now), d = Math.sin(p.days * Math.PI) ** 2, L = p.lit; S.sky(L > 0.5 ? 'dawn' : 'dusk', v, now, { sun: [lerp(50, 350, u1(p.days)), 60 - 40 * Math.sin(u1(p.days) * Math.PI), 16], hills: ['#8a5f8a', '#6f5a80'], y: 200 });
    if (d > 0.02) { g.fillStyle = `rgba(14,16,56,${0.72 * d})`; g.fillRect(-1600, -900, 3600, 2200); lens(v, 0.12, () => stars(d, now)); }
    lens(v, 1, () => {
      flat(220, L > 0.5 ? '#c9a67e' : '#8a6478'); limb([[-1500, 220], [1900, 220]], 'rgba(60,30,50,.2)', 3); S.devas(200, 6, 0.9, now, 7, 62); for (const [x, i] of [[70, 0], [330, 1]]) { cloudy(x, 44, 0.42, 0.55); S.drum(x, 40, 0.8, i ? '#3a979c' : '#b8433a'); const q = Math.abs(Math.sin(now * 4 + i)); limb([[x - 12, 6 - q * 7], [x - 3, 15 - q * 3]], '#fdf3de', 2.4); }
      if (L > 0.02) glow(200, 180, 330 * L, 0.5 * L, '255,220,140'); S.bodhi(200, 232, 1.1, now, { a: L * 0.8, leaves: 1, night: 0 }); S.grass(200, 241, 1); { const q = ramp(L, 0.25, 0.75); if (q < 0.99) fade(1 - q, () => monk('seeker', 200, 238, { now, k: 0.86, h1: [8, -14], h2: [6, -13], nod: 0.08 })); if (q > 0.01) buddha(200, 206, now, { r: 18, bright: 1.4, a: q }); } // 大通智胜：成佛以前画成人
      const w = p.wind; for (let n = 0; n < 34; n++) { const u = u1(RN[n] + now * (0.06 + RN[n + 9] * 0.04)); put(60 + RN[n + 40] * 280 + Math.sin(now + n) * 6, 30 + u * 214, 1, () => { oval(0, 0, 3.6, 2.2, ['#fff6ec', '#fbd3da', '#ffe2a6'][n % 3]); }, now + n); } for (let n = 0; n < 22; n++) { const u = w > 0.05 ? u1(RN[n + 70] + now * 0.32) : 0, x = 110 + RN[n + 20] * 180 + u * 460 * w, y = 246 + RN[n + 50] * 12 - Math.sin(u * Math.PI) * 30 * w; oval(x, y, 3.4, 1.7, n % 2 ? '#a8806a' : '#e8c9b0'); } if (w > 0.2) for (let n = 0; n < 4; n++) { const x = u1(now * 0.4 + n / 4) * 560 - 60; curve(`rgba(255,250,240,${0.4 * w})`, 2, () => { g.moveTo(x, 226 + n * 9); g.quadraticCurveTo(x + 24, 218 + n * 9, x + 52, 227 + n * 9); }); }
      if (p.boys > 0.02) { const r = p.ring; for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + r * now * 0.35, tx = 200 + Math.cos(t) * 118, ty = 250 + Math.sin(t) * 17; if (Math.sin(t) < -0.1) fade(0.95, () => kid(lerp(-200 - n * 12, tx, p.boys), ty, now, n, { hop: 0.8, r: 4.6 })); else kid(lerp(-200 - n * 12, tx, p.boys), ty, now, n, { hop: 0.8 }); } }
    });
  };

  const highseat = (x, y, k, now, i, up = 1) => put(x, y, k, () => { for (const u of [-17, 17]) limb([[u, 0], [u * 0.8, -52]], '#d8a045', 4); for (const h of [-14, -32]) limb([[-16, h], [16, h]], '#d8a045', 3); box(-24, -58, 48, 9, ['#c2413c', '#3a979c', '#8a62a8', '#e0a040'][i % 4], 3); limb([[-22, -50], [22, -50]], '#f0b451', 2.4); if (up > 0.02) S.bodhisattva(KC[i % 4], 0, lerp(-12, -72, up), now + i, { r: 7.4, seat: 0 }); });
  // ── 荒野上的一队人 ──
  /** 远处的宝洲：岛上长满彩色的宝石 */
  const jewelIsle = (x, a, now) => fade(a, () => { glow(x, 188, 120, 0.8, '255,240,190'); [[-58, 24, 15, '#8fd0e0', '#5fa8c4'], [-34, 40, 17, '#f2a0b4', '#cf7490'], [-6, 58, 21, '#ffe08a', '#e2b04e'], [24, 44, 18, '#a9dcb0', '#72b688'], [50, 28, 15, '#c4a8ea', '#9878c8']].forEach(([d, h, w, c, e]) => { const b = 206, t = b - h; poly([[x + d - w * 0.6, b], [x + d - w, t + h * 0.36], [x + d, t], [x + d + w, t + h * 0.36], [x + d + w * 0.6, b]], c); poly([[x + d, t], [x + d + w, t + h * 0.36], [x + d + w * 0.6, b], [x + d + w * 0.1, b], [x + d + w * 0.2, t + h * 0.4]], e); poly([[x + d - w * 0.62, t + h * 0.4], [x + d - w * 0.1, t + h * 0.14], [x + d - w * 0.16, t + h * 0.42]], 'rgba(255,255,255,.6)'); }); oval(x, 206, 92, 5, '#ffedb8'); for (let n = 0; n < 7; n++) { const q = Math.max(0, Math.sin(now * 2.4 + n * 2)); oval(x - 54 + n * 18, 188 - RN[n] * 30, 0.4 + q * 2, 0.4 + q * 2, '#fff'); } });
  const FOLKS = [['traveller', 176, 0, 1], ['traveller3', 136, 7, 1], ['traveller2', 96, 0, 1], ['runner', 56, 8, 1], ['laywoman', 14, 2, 1], ['layman', -28, 7, 1], ['merchant', -70, 0, 1]];
  const pathAt = (time) => ({ now, p, B }) => {
    const v = cam(p, now), go = moving(B, p, 'w'), st = go ? now * 6.4 : null; S.wildroad(v, now, { time, harsh: 1, shift: p.w });
    if (p.isle > 0.02) lens(v, 0.35, () => jewelIsle(330, p.isle, now));
    lens(v, 1, () => {
      if (p.city > 0.01) S.mirage(530, 228, 1.12, now, p.city);
      const ly = p.lie, sit = p.sit;
      FOLKS.forEach(([w, x, dy], n) => { const y = 246 + dy; if (ly > 0.5) { sleeper(w, x, y + 4, 0.9, now + n); return; } const q = cl(sit * 1.6 - n * 0.09), low = 1 - cl(p.isle * 2), rise = ly > 0.02 ? 1 - ly * 2 : 1; person(w, x, y, { sit: q, seat: lerp(30, 8, q), legs: q > 0.95 ? 'cross' : 'front', step: st === null ? null : st + n * 1.3, lean: q > 0.5 ? 0.24 : 0.14 * low + 0.03 + 0.5 * (1 - rise), nod: q > 0.5 ? 0.34 : ly > 0.02 || p.city > 0.5 ? -0.05 : 0.3 * low, h1: q > 0.5 ? [18, -16] : p.city > 0.5 && sit < 0.4 && n < 3 ? [26, -72] : undefined }); if (n === 2 && q < 0.5) { person('child', x - 7, y - 40, { k: 0.5, sit: 1, seat: 6, nod: 0.3, h1: [20, -40] }); } if (n === 2 && q >= 0.5) person('child', x + 26, y + 6, { k: 0.5, sit: 1, seat: 8, legs: 'cross', nod: 0.4 }); if (n % 2 === 0 && ly < 0.02) { const bx = q > 0.5 ? x - 20 : x - 11, by = q > 0.5 ? y - 2 : y - 58; if (n !== 2) { shape('#7a5a44', () => { g.moveTo(bx - 9, by); g.quadraticCurveTo(bx - 11, by - 16, bx, by - 18); g.quadraticCurveTo(bx + 11, by - 16, bx + 9, by); }); } } });
      const f = p.back > 0.5 ? -1 : 1, up = p.up; person('guide', 320, 250, { face: f, step: st, lean: 0.04, h1: up > 0.02 && !go ? [lerp(20, 34, up), lerp(-56, -96, up)] : p.back > 0.5 && p.city > 0.5 ? [32, -66] : [20, -58], h2: [-5, -40], nod: -0.04 }); limb([[320 + f * (up > 0.3 || (p.back > 0.5 && p.city > 0.5) ? -8 : 21), 251], [320 + f * (up > 0.3 || (p.back > 0.5 && p.city > 0.5) ? -7 : 20), 172]], '#8a5a34', 3.4);
      if (p.w > 500) for (let n = 0; n < 7; n++) { const x = u1(now * 0.22 + n / 7) * 760 - 180; curve('rgba(255,236,206,.35)', 1.6, () => { g.moveTo(x, 236 + n * 6); g.quadraticCurveTo(x + 26, 230 + n * 6, x + 58, 237 + n * 6); }); }
    });
  };
  const path = pathAt('dusk'), morn = pathAt('dawn');
  /** 城里：池塘边喝水、洗脚、躺下 */
  const inside = ({ now, p }) => { const v = cam(p, now); S.garden(v, now, { time: 'dusk', pondAt: null, hall: 0, fall: 1 }); lens(v, 0.8, () => { S.wall(-1500, 1900, 226, 46); for (let n = -5; n < 9; n++) if (n % 2) mansion(n * 104, 212, 0.9, { lit: 1 }); }); lens(v, 1, () => { flat(226, '#a9b478'); S.pond(150, 250, 74, 13, now); person('runner', 78, 246, { lean: 1.05, nod: 0.2, h1: [48, -14], h2: [42, -14] }); person('traveller2', 208, 242, { face: -1, sit: 1, seat: 10, h1: [14, -16], h2: [10, -14] }); person('child', 178, 236, { k: 0.56, h1: [16, -84 + Math.sin(now * 5) * 6], h2: [-14, -84 - Math.sin(now * 5) * 6] }); person('laywoman', 246, 240, { face: -1, h1: [18, -50], nod: 0.1 }); S.couch(312, 252, 0.8); sleeper('traveller', 312, 225, 0.72, now); S.couch(404, 256, 0.8, '#7cc4c0', '#3a979c'); sleeper('merchant', 404, 229, 0.72, now + 2); S.lampstand(262, 250, 0.8, now, 1); tree(20, 232, 1.2, '#5d9a62', '#47804e'); }); };
  return {
    hill, hillAsk: hill, hillWho: hill, hillYou: hill, hillNear: hill, hillKnee: hill, tree: treeSet, treeBoys: treeSet, path, pathTired: path, pathCity: path, pathGone: morn, pathOn: morn, inside,
    /** 抱着一袋土往东走，走过一个个世界，隔很久放下一粒 */
    dust({ now, p, B }) { const v = cam(p, now), go = moving(B, p, 'w'); S.space(v, now, { cs: ['#0d1133', '#262a66', '#6a4a80'], clouds: 0 }); lens(v, 0.6, () => { for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) { const x = ((n * 150 + r * 70 - p.w * 0.6 + 2700) % 1350) - 470; isle(x, r ? 118 : 60, r ? 0.62 : 0.4, n + r, 0); } }); lens(v, 1, () => { limb([[-1600, 236], [1900, 236]], 'rgba(255,240,196,.5)', 7); for (let n = 0; n < 12; n++) { const x = ((n * 130 - p.w + 5200) % 1560) - 560; isle(x, 292, 0.95, n, 1); if (x < 190 && n % 3 === 0) { glow(x, 230, 14, 0.8, '255,226,150'); oval(x, 232, 2.6, 2.6, '#ffe9b0'); } } person('digger', 200, 236, { step: go ? now * 7 : null, lean: 0.1, h1: go ? [16, -46] : [27, -40], h2: [13, -50] }); const k = 0.25 + p.bag * 0.75; put(186, 194, k, () => { shape('#8a5f45', () => { g.moveTo(-20, 8); g.quadraticCurveTo(-28, -18, -8, -24); g.lineTo(8, -24); g.quadraticCurveTo(24, -18, 16, 8); }); limb([[-9, -24], [9, -24]], '#5a3d30', 5); }); if (!go) for (let n = 0; n < 2; n++) { const u = u1(now * 0.5 + n / 2); oval(228, 200 + u * 34, 1.6, 1.6, `rgba(255,226,170,${1 - u})`); } }); },
    old({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#141338', '#3a2c66', '#8a5a80'], clouds: 1 }); lens(v, 1, () => { oval(200, 236, 90, 15, 'rgba(236,226,255,.5)'); seat(200, 236, 0.9, 1); buddha(200, 160, now, { r: 18 }); }); },
    /** 玩玩具的孩子们 */
    play({ now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'day' }); lens(v, 1, () => { S.toys(120, 250, 1.1); S.toys(236, 254, 0.9); put(200, 250, 0.9, () => { oval(0, -8, 8, 8, '#3a979c'); limb([[-7, -10], [7, -6]], '#fdf3de', 2.4); }); for (let n = 0; n < 12; n++) { const t = now * (0.5 + RN[n] * 0.5) + n * 2; kid(196 + Math.cos(t) * (50 + RN[n + 9] * 90), 246 + Math.sin(t * 1.3) * 14, now, n, { hop: 1 }); } person('lady', 356, 246, { face: -1, h1: [14, -50] }); person('nurse', 44, 244, { h1: [22, -46], lean: 0.12 }); }); },
    chase({ now, p, B }) { const v = cam(p, now), go = moving(B, p, 'x'), st = go ? now * 9 : null; S.street(v, now, { deck: 0.6 }); lens(v, 1, () => { const x = p.x; for (let n = 0; n < 16; n++) kid(x + 170 - n * 14 + RN[n] * 8, 240 + (n % 3) * 9, now, n, { hop: 1, r: 5 }); for (const [w, d, y] of [['queen', -90, 246], ['nurse', -130, 252], ['laywoman', -168, 245]]) person(w, x + d, y, { step: st === null ? null : st + d, lean: 0.18, h1: [30, -70], h2: [12, -80] }); person('king', x - 236, 248, { step: st === null ? null : st * 0.8, h1: [20, -56], lean: 0.08 }); S.parasol(x - 262, 250, 138, 0.9, now); person('steward', x - 270, 252, { step: st === null ? null : st * 0.8 + 1, h1: [9, -66] }); }); },
    /** 大大小小的世界一起晃、一起亮 */
    quake({ now, p }) { const w = Math.sin(p.on * Math.PI) * 1 + 0.2, v = cam({ ...p, cx: p.cx + Math.sin(now * 17) * 3 * w, cy: p.cy + Math.sin(now * 13) * 2 * w }, now); S.space(v, now, { cs: ['#0d1133', '#262a66', '#5a4a86'], clouds: 0 }); lens(v, 1, () => { glow(200, 150, 380 * p.on, 0.7 * p.on, '255,226,150'); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) { const x = -280 + n * 118 + (r % 2) * 58, y = [58, 160, 262][r], d = Math.hypot(x - 200, y - 150) / 600; isle(x, y + Math.sin(now * 15 + n) * 2 * w, 0.8, n + r, ramp(p.on, d * 0.9, d * 0.9 + 0.2) > 0.5 ? 1 : 0); } buddha(200, 118, now, { r: 9 * cl(p.on * 2) + 0.01, a: cl(p.on * 2) }); }); },
    /** 两个世界中间的黑缝：光照进来，他们看见了彼此 */
    gap({ now, p }) { const v = cam(p, now), o = p.on; wash(['#07061a', '#0c0a24', '#120e2c']); lens(v, 1, () => { if (o > 0.02) { const q = g.createLinearGradient(0, -120, 0, 260); q.addColorStop(0, `rgba(255,240,196,${0.95 * o})`); q.addColorStop(1, `rgba(255,216,150,${0.45 * o})`); poly([[200 - 22 * o, -500], [200 + 22 * o, -500], [200 + 230 * o, 262], [200 - 230 * o, 262]], q); } const c = ['#1c1840', '#7a5a78']; const col = o > 0.4 ? c[1] : c[0]; poly([[-1600, -900], [130, -900], [96, -40], [30, 60], [-60, 130], [-120, 230], [-1600, 230]], o > 0.4 ? '#4a3a62' : '#120f2a'); poly([[1900, -900], [270, -900], [304, -40], [370, 60], [460, 130], [520, 230], [1900, 230]], o > 0.4 ? '#4a3a62' : '#120f2a'); flat(228, o > 0.4 ? '#6a4f70' : '#181434'); limb([[-1500, 228], [1900, 228]], col, 3);
      const W = [['poor', 70, 1, 0], ['nun', 116, 1, 1], ['farmer', 160, -1, 2], ['laywoman', 240, 1, 3], ['digger', 286, -1, 4], ['child', 326, -1, 5]]; W.forEach(([w, x, f, n]) => { const lit = cl(o * 1.8 - Math.abs(x - 200) / 260), tf = lit > 0.5 ? (x < 200 ? (n === 0 ? 1 : n === 1 ? 1 : -1) : n === 3 ? 1 : -1) : -f, k = w === 'child' ? 0.6 : 0.94; if (lit < 0.6) { put(x, 250, k, () => { shape('#241f4a', () => { g.moveTo(-13, 0); g.quadraticCurveTo(-13, -70, 0, -80); g.quadraticCurveTo(13, -70, 13, 0); }); oval(0, -90, 9, 10.6, '#241f4a'); }); } if (lit > 0.02) fade(lit, () => person(w, x, 250, { k, face: tf, h1: lit > 0.8 ? [24, -72 + Math.sin(now * 2 + n) * 3] : [12, -46], nod: lit > 0.8 ? -0.05 : 0.2 })); }); }); },
    /** 高天上的宫殿忽然亮起来，梵天们互相去问 */
    heaven({ now, p }) { const v = cam(p, now), L = p.lit; S.sky('dawn', v, now, { sun: null, hills: null, y: 300 }); lens(v, 0.6, () => { for (let n = -4; n < 9; n++) { const y = 150 + (n % 2) * 24; cloudy(n * 120, y + 6, 0.8, 0.6); if (L > 0.02) glow(n * 120, y - 40, 90, 0.5 * L, '255,240,196'); mansion(n * 120, y, 0.56); } }); lens(v, 1, () => { for (const x of [40, 210, 380, 550, -130]) { if (L > 0.02) glow(x, 170, 150, 0.6 * L, '255,240,196'); cloudy(x, 240, 1.5, 0.95); mansion(x, 232, 1.15); } for (const [x, i] of [[96, 0], [136, 1], [172, 2], [290, 3], [322, 4]]) S.bodhisattva(['214,232,255', '236,220,255', '255,232,200'][i % 3], x + Math.sin(now * 0.9 + i) * 5, 206 - (i % 2) * 10, now + i, { r: 8, seat: 0 }); for (let n = -2; n < 5; n++) cloudy(n * 170 - 30, 268, 1.8, 0.9); }); },
    fly({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: [320, 60, 18], hills: ['#a0789c', '#8a6a94'], y: 270 }); const M = (x, w) => ((x % w) + w) % w - 420; lens(v, 0.5, () => { for (let n = 0; n < 8; n++) flyer(M(n * 160 + p.x * 0.5 + now * 8, 1280), 96 + (n % 2) * 30, 0.42, now, n); }); lens(v, 1, () => { for (let n = 0; n < 5; n++) { const x = M(n * 250 + p.x + now * 16, 1250), y = 176 + (n % 2) * 44; flyer(x, y, 0.92, now, n + 9); for (let q = 0; q < 4; q++) limb([[x - 90 - q * 10, y - 40 + q * 16], [x - 130 - q * 14, y - 40 + q * 16]], 'rgba(255,250,240,.5)', 2); } }); },
    /** 十个方向的宫殿都到了同一棵树下 */
    meet({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: null, hills: ['#a0789c', '#8a6a94'], y: 210 }); lens(v, 1, () => { flat(226, '#c9a67e'); glow(200, 170, 300, 0.45, '255,226,150'); S.bodhi(200, 236, 1, now, { a: 0.6 }); S.grass(200, 246, 1); buddha(200, 208, now, { r: 17, bright: 1.1 }); for (let n = 0; n < 10; n++) { const t = Math.PI + (n / 9) * Math.PI, R = lerp(900, 262, p.in); flyer(200 + Math.cos(t) * R * 1.25, 196 + Math.sin(t) * R * 0.82, 0.62, now, n); } for (let n = 0; n < 16; n++) kid(82 + (n % 8) * 16 + (n > 7 ? 124 : 0), 262 + (n % 2) * 6, now, n, { hop: 0.2, r: 4 }); }); if (p.in > 0.8) S.flowers(now, 1, 34); },
    /** 佛讲课；孩子们披上小小的袈裟，凑到最前面 */
    talk({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'day' }); lens(v, 1, () => { S.bodhi(316, 236, 0.95, now, { a: 0.4 }); seat(316, 240, 0.86); buddha(316, 164, now, { r: 18 }); listeners(-520, 214, 206, 24, 4, 0.62, now, { lay: 0.6 }); for (let n = 0; n < 16; n++) { const a = [210 + (n % 8) * 9, 238 + Math.floor(n / 8) * 12], x = lerp(-60 + n * 12, a[0], p.near), y = lerp(262, a[1] + 16, p.near); kid(x, y, now, n, { hop: 0.25, r: 4.8 }); if (p.robe > 0.1) fade(p.robe, () => shape(['#e08a35', '#cb7434', '#d9a441'][n % 3], () => { g.moveTo(x - 6.4, y - 1); g.quadraticCurveTo(x - 6, y - 9, x - 1, y - 9.6); g.quadraticCurveTo(x + 6, y - 8, x + 6.4, y - 1); })); } for (const [w, x, y] of [['layman', 60, 266], ['laywoman', 98, 270], ['poor', 22, 272]]) person(w, x, y, { sit: 1, seat: 9, legs: 'cross', nod: 0.05, h1: w === 'layman' ? [19, -66 + Math.sin(now * 3) * 2] : undefined }); }); },
    seats({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dusk' }); lens(v, 1, () => { const o = p.out; put(330, 236, 1, () => { box(-58, -92, 116, 92, '#e9cfa2'); box(34, -92, 24, 92, '#c9a877'); S.vault(-60, 60, -90, 36, '#c4633f', '#8f4530'); S.arch(0, 0, 25, 70, o > 0.3 ? '#ffe6a8' : '#8a4a34'); if (o < 0.3) { limb([[0, 0], [0, -66]], '#5a3028', 2.4); glow(0, -34, 60, 0.35, '255,226,150'); for (const u of [-6, 6]) oval(u, -30, 2, 2, '#f0b451'); } }); if (o > 0.02) buddha(lerp(330, 268, o), 172, now, { r: 17 * cl(o * 3) + 0.01, a: cl(o * 3) }); for (let n = 0; n < 9; n++) { const x = 224 - n * 62, y = 238 + (n % 2) * 6, u = cl(p.up * 2 - n * 0.12); if (o > 0.3 && n === 0) continue; if (u > 0.02) highseat(x, y, 0.9 * u, now, n, cl(u * 2 - 1)); else kid(x, y, now, n, { hop: 0.4 }); } listeners(-560, 212, 256, 34, 2, 0.5, now, { lay: 0.6, bow: 0.02, o: 20 }); }); },
    /** 一世又一世：同一群人跟着同一点光，走过一个个不同的地方 */
    ages({ now, p, B }) { const v = cam(p, now), x = p.x, go = moving(B, p, 'x'); wash(['#3a2c5e', '#8a5a80', '#f0b088']); lens(v, 1, () => { [[-200, '#a9c47c', 0], [20, '#e0bd84', 1], [240, '#cfd8ea', 2], [460, '#8fc0a4', 3], [680, '#e0bd84', 4]].forEach(([q, c, n]) => { box(q, 232, 221, 900, c); if (n % 5 === 0 || n === 3) { tree(q + 60, 234, 1, '#5d9a62', '#47804e'); tree(q + 170, 234, 0.8, '#5d9a62', '#47804e'); } else if (n === 2) { poly([[q, 232], [q + 60, 150], [q + 110, 232]], '#a9b4d4'); poly([[q + 90, 232], [q + 160, 120], [q + 221, 232]], '#8f9cc0'); poly([[q + 135, 160], [q + 160, 120], [q + 184, 160], [q + 160, 152]], '#fff'); } else { S.hut(q + 54, 234, 1.2, 1); mansion(q + 160, 234, 0.7); } }); limb([[-1500, 233], [1900, 233]], 'rgba(60,30,50,.2)', 3); const a = Math.floor((x + 100) / 170); kid(x + 74, 258, now, 0, { hop: 0.6, r: 9 }); [['farmer', 'monk', 'traveller', 'layman'], ['woman', 'nun', 'traveller3', 'laywoman'], ['smith', 'monk2', 'digger', 'merchant']].forEach((W, n) => person(W[((a % 4) + 4) % 4], x + 26 - n * 42, 254 + n * 3, { k: 0.86, step: go ? x / 6 + n : null, lean: 0.05, nod: -0.04 })); }); },
    /** 十六团光，一个一个亮在各个方向；最后一个在正中间 */
    sixteen({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#0d1133', '#262a66', '#6a4a80'], clouds: 1 }); lens(v, 1, () => { for (let n = 0; n < 16; n++) { const on = cl(p.n - n), last = n === 15, t = -0.28 + Math.floor(n / 2) * (TAU / 8), r = n % 2 ? 1 : 0.68, x = last ? 200 : 200 + Math.cos(t + (n % 2) * 0.12) * 210 * r, y = last ? 160 : 150 + Math.sin(t + (n % 2) * 0.12) * 118 * r; if (on < 0.02) { oval(x, y, 2, 2, 'rgba(255,240,206,.35)'); continue; } seat(x, y + (last ? 58 : 30), last ? 0.72 : 0.36, 1); buddha(x, y, now + n, { r: (last ? 16 : 7.4) * on, a: on, halo: last ? 1 : 0 }); } }); },
    /** 第十六张座位前面 */
    front({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dusk' }); lens(v, 1, () => { glow(300, 160, 130, 0.5, '255,226,150'); highseat(300, 248, 1.25, now, 0, 1); listeners(-420, 60, 214, 16, 3, 0.6, now, { lay: 0.7 }); [['farmer', 226, 0], ['laywoman', 182, 6], ['smith', 138, 0], ['traveller', 94, 6]].forEach(([w, x, d], n) => person(w, x, 252 + d, { sit: 1, seat: 9, legs: 'cross', nod: -0.12, h1: [13, -48], h2: [12, -46], breath: Math.sin(now * 1.2 + n) * 0.6 })); }); },
    gateSit({ now, p }) { const v = cam(p, now); S.sky('night', v, now, { sun: [80, 20, 14], hills: ['#2a3166', '#262a58'], y: 196 }); lens(v, 0.8, () => { for (let n = 1; n < 7; n++) mansion(150 + n * 90, 214, 0.95, { night: 1, lit: 1 }); }); lens(v, 1, () => { flat(226, '#4a4266'); S.wall(150, 1900, 228, 66, 1); S.gate(262, 232, 0.8, { open: 1, night: 1, inside: () => { box(-40, -120, 80, 120, '#3a2c50'); glow(0, -30, 60, 0.8, '255,206,130'); S.couch(4, 0, 0.42); sleeper('traveller', 4, -15, 0.4, now); } }); S.rock(156, 250, 1, '#6a628c', '#524a74'); person('guide', 158, 250, { face: -1, sit: 1, seat: 20, nod: 0.02, h1: [22, -50], h2: [10, -30] }); limb([[136, 252], [135, 172]], '#8a5a34', 3.4); }); },
    /** 四个老弟子也住在那座城里；城一散，路还在前面 */
    elders({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'dusk', harsh: 1, shift: 300 }); lens(v, 0.35, () => jewelIsle(330, p.gone, now)); lens(v, 1, () => { S.mirage(200, 230, 1.3, now, 1 - p.gone); ELD.forEach((w, n) => monk(w, [92, 150, 262, 320][n], 254 + (n % 2) * 5, { now: now + n, face: p.gone > 0.5 ? 1 : n < 2 ? 1 : -1, nod: p.gone > 0.5 ? -0.1 : 0.12 })); }); },
    /** 四个人走在路上，前面有光 */
    last({ now, p, B }) { const v = cam(p, now), go = moving(B, p, 'w'); S.wildroad(v, now, { time: 'dawn', harsh: 1, shift: 600 + p.w }); lens(v, 0.35, () => jewelIsle(330, 1, now)); lens(v, 1, () => { ELD.forEach((w, n) => person(w, 214 - n * 48, 250 + (n % 2) * 5, { step: go ? now * 5 + n : null, lean: 0.1, h1: n ? undefined : [21, -57] })); limb([[236, 251], [235, 176]], '#8a5a34', 3.4); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
