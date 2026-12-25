// 《但以理书》第 9 章，「讲成故事」的写法：但以理在旧书里读到「七十年」，算一算快到了，就披麻蒙灰替整个民族认罪。话还没说完，加百列来了，给的却是另一个数。
// 加百列只画成光；七十个七只画成一片灯，不替经文算年份。人物长相在 bible-stage.js，屋子在 babylon-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { BABYLON_FOLK, babylonStage } from './babylon-stage.js';

const START = {
  read: { cx: 180, cy: 150, z: 1.1, day: 0.7 },
  prophet: { cx: 200, cy: 150, z: 1, turn: 0 },
  march: { cx: 200, cy: 150, z: 1.1, w: 0 },
  west: { cx: 200, cy: 150, z: 1, day: 0.7, folk: 0 },
  dawn: { cx: 200, cy: 146, z: 1.1, day: 0, folk: 0 },
  ash: { cx: 180, cy: 160, z: 1.2, day: 0.7, nod: 0.25, raise: 0, gab: 0, near: 0 },
  ash2: { cx: 160, cy: 158, z: 1.4, day: 1, nod: 0.2, raise: 0.2, gab: 0, near: 0 },
  ash3: { cx: 190, cy: 142, z: 1.15, day: 1, nod: -0.05, raise: 1, gab: 0.6, near: 0 },
  far: { cx: 200, cy: 150, z: 0.9, lit: 0 },
  ruin: { cx: 200, cy: 140, z: 0.9, boy: 0, old: 1, beam: 0, wall: 0, flood: 0 },
  moses: { cx: 200, cy: 150, z: 1.1 },
  sea: { cx: 200, cy: 150, z: 0.95, w: 0 },
  sevens: { cx: 200, cy: 130, z: 1, n: 0 },
  build: { cx: 200, cy: 150, z: 1, h: 0 },
  oiled: { cx: 200, cy: 150, z: 1.2, oil: 1, gone: 0 },
  waste: { cx: 200, cy: 150, z: 1, fire: 1, fall: 0 },
  after: { cx: 180, cy: 150, z: 1.1, day: 1.6, roll: 0 },
};
export const BEATS = chain(START, [
  ['玛代人大利乌刚坐上', 'read', 7, { cx: 170, cy: 156, z: 1.3 }],
  ['书里是耶利米的话', 'prophet', 7, { cx: 190, cy: 150, z: 1.05 }],
  ['他的手指往下走', 'read', 7, { cx: 146, cy: 172, z: 2.3 }],
  ['他算了一算', 'march', 8, { cx: 210, cy: 156, z: 1.25, w: 1 }],
  ['七十年，快要到了', 'west', 7, { cx: 200, cy: 142, z: 1.15 }],
  ['他没有去找王', 'ash', 8, { cx: 150, cy: 166, z: 1.5 }],
  ['他转过脸，朝着主上帝', 'ash', 7, { cx: 130, cy: 172, z: 2.1, nod: -0.05 }],
  ['先知说话的时候，王不听', 'prophet', 8, { cx: 220, cy: 146, z: 1, turn: 1 }],
  ['公义属于你，脸上蒙羞', 'ash', 7, { cx: 150, cy: 160, z: 1.3, nod: 0.4 }],
  ['住在近处的，被赶到远处的', 'far', 8, { cx: 200, cy: 146, z: 0.8, lit: 1 }],
  ['他说到了那座城', 'ruin', 7, { cx: 200, cy: 130, z: 0.8, old: 0 }],
  ['城墙倒了，殿也烧了', 'ruin', 8, { cx: 96, cy: 140, z: 1.6, boy: 1, old: 0 }],
  ['摩西的律法书里早就写着', 'moses', 7, { cx: 190, cy: 142, z: 1.35 }],
  ['他没有替自己人辩解', 'ash', 7, { cx: 140, cy: 168, z: 1.8, nod: 0.3 }],
  ['太阳往西边落', 'ash', 7, { cx: 200, cy: 146, z: 1.05, day: 1, nod: 0.35 }],
  ['从埃及地领出来', 'sea', 8, { cx: 200, cy: 150, z: 1.1, w: 1 }],
  ['使你的脸光照', 'ruin', 8, { cx: 220, cy: 136, z: 1, boy: 0, old: 0, beam: 1 }],
  ['不是靠我们的义', 'ash2', 7, { cx: 130, cy: 164, z: 1.6, day: 1, raise: 0.5, nod: 0 }],
  ['主啊，求你听！', 'ash2', 7, { cx: 140, cy: 182, z: 1.9, raise: 1, nod: -0.15 }],
  ['他的话还没有说完', 'ash2', 7, { cx: 190, cy: 142, z: 1.15, gab: 0.6, raise: 1 }],
  ['在晚上献素祭', 'waste', 7, { cx: 200, cy: 156, z: 1.3 }],
  ['来的是加百列', 'ash3', 8, { cx: 200, cy: 146, z: 1.15, gab: 1, near: 1, raise: 0.2 }],
  ['但以理满脸是灰', 'ash3', 7, { cx: 150, cy: 164, z: 2, gab: 1, near: 1, raise: 0, nod: -0.1 }],
  ['已经定了七十个七', 'sevens', 9, { cx: 200, cy: 126, z: 0.85, n: 1 }],
  ['城会重建', 'build', 9, { cx: 200, cy: 146, z: 0.95, h: 1 }],
  ['一位受膏者要被剪除', 'oiled', 8, { cx: 200, cy: 150, z: 1.3, gone: 1 }],
  ['要毁坏这城和圣所', 'ruin', 8, { cx: 200, cy: 150, z: 0.9, boy: 0, old: 1, beam: 0, wall: 1, flood: 1 }],
  ['他要使祭停止', 'waste', 8, { cx: 200, cy: 148, z: 0.9, fire: 0, fall: 1 }],
  ['加百列走了', 'after', 7, { cx: 200, cy: 150, z: 1 }],
  ['他求的是一座城早点站起来', 'after', 7, { cx: 130, cy: 166, z: 1.8 }],
  ['但以理拍掉身上的灰', 'after', 7, { cx: 160, cy: 164, z: 1.4, roll: 1 }],
  ['没过多久，往西去的那条路上', 'dawn', 9, { cx: 214, cy: 146, z: 0.95, day: 0, folk: 1 }],
]);

const base = BABYLON_FOLK.wise1;
const ROUGH = {
  sack: { ...base, skin: '#a56d47', hair: '#d8d2c8', beard: '#d8d2c8', top: '#8a7660', cloth: '#8a7660', shade: '#6d5c4a', sash: '#5c4c3c', edge: '#6d5c4a', turban: 0 },
  jeremiah: { ...base, skin: '#9a623f', hair: '#6a5f58', beard: '#6a5f58', top: '#8f7a4f', cloth: '#8f7a4f', shade: '#6f5e3a', sash: '#4a3a2c', edge: '#6f5e3a', turban: 0 },
  king: { ...base, skin: '#a26a44', hair: '#241a1a', beard: '#241a1a', top: '#7f3f6f', cloth: '#7f3f6f', shade: '#5f2c52', sash: '#f0b451', edge: '#f4cf7d', turban: 0, crown: 1 },
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...BABYLON_FOLK, ...ROUGH }), Y = babylonStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, cam, flat, sky, above } = S;
  const old = (x, y, o) => person('danielold', x, y, o);
  const tiny = (x, y, h, c) => { box(x - h * 0.18, y - h * 0.78, h * 0.36, h * 0.78, c, h * 0.16); oval(x, y - h * 0.88, h * 0.14, h * 0.16, '#8a5a40'); };
  const COL = ['#5a7f94', '#c98a5a', '#7a5f8f', '#b8604f', '#8f9a5a'];
  /** 一段城墙，按 h 砌到多高；br 塌的样子 */
  const wall = (x0, x1, y, c, d, h, br) => { for (let r = 0; r < 7; r++) for (let x = x0 + (r % 2) * 11; x < x1; x += 24) { const i = Math.abs(Math.round(x * 3 + r * 17)) % 480, top = br ? RN[i] * 1.4 + Math.sin(x * 0.02) * 0.6 + 0.6 : 1; if ((r + 1) / 7 <= h * (br ? top * 0.55 : 1) + 0.001) box(x, y - (r + 1) * 11, 22.6, 10, i % 3 ? c : d, 1.6); } };
  const rubble = (y, c, d) => { for (let n = 0; n < 34; n++) S.rock(-520 + n * 42 + RN[n] * 20, y + RN[n + 40] * 34, 0.36 + RN[n + 80] * 0.3, n % 2 ? c : d, d); };

  return {
    read({ now, p }) { const v = cam(p, now); Y.upper(v, now, { day: p.day, bed: 1, lamp: 0 }); lens(v, 1, () => { Y.scrollDesk(now, 1.4, { wr: 0, wall: p.day }); }); Y.dim(0.06, '120,70,40'); },
    /** 耶利米在街上说话；王和首领先是站着，后来转身走开 */
    prophet({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [80, 40, 14], hills: ['#b9a88c', '#a59372'], y: 190 }); lens(v, 0.8, () => { for (let n = -4; n < 9; n++) S.house(n * 92 + 10, 214, 1.1 + (n & 1) * 0.2, 0, n & 1 ? '#d8bd92' : '#cfae80'); }); lens(v, 1, () => { flat(212, '#c9a878'); person('jeremiah', 96, 246, { h1: [30, -78 + Math.sin(now * 2) * 3], h2: [16, -56] }); const t = p.turn, away = ramp(t, 0.15, 1); [['king', 222], ['elder', 276], ['man2', 326], ['woman', 372]].forEach(([w, x], i) => person(w, x + away * (54 + i * 8), 244 - (i % 2) * 6, { face: t > 0.12 ? 1 : -1, step: t > 0.12 && t < 0.98 ? now * 5 + i : null, nod: 0.06 })); }); },
    /** 被带走的那一年 */
    march({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 130, 20], hills: ['#8a5a5c', '#6f4650'], y: 186 }); lens(v, 1, () => { flat(210, '#a87c5a'); S.dust(246, now, 0.16); const go = lerp(-60, 40, p.w); for (let n = 0; n < 9; n++) tiny(-180 + go * 0.6 + n * 40, 220 + (n % 2) * 4, 44, COL[n % 5]); put(300 + go, 250, 1, () => { box(-54, -46, 96, 10, '#7a4e30', 2); for (const u of [-34, 26]) { oval(u, -16, 18, 18, '#5c3820'); oval(u, -16, 12, 12, '#a87c5a'); for (let k = 0; k < 4; k++) limb([[u - Math.cos(now * 1.6 + k * 0.785) * 14, -16 - Math.sin(now * 1.6 + k * 0.785) * 14], [u + Math.cos(now * 1.6 + k * 0.785) * 14, -16 + Math.sin(now * 1.6 + k * 0.785) * 14]], '#5c3820', 2.6); } for (const [u, c] of [[-38, '#e6bd62'], [-14, '#d9a84a'], [12, '#e6bd62']]) { oval(u, -58, 11, 12, c); box(u - 6, -76, 12, 8, c, 2); } }); person('daniel', 170 + go, 250, { step: now * 5, nod: 0.12 }); person('friend1', 116 + go, 246, { step: now * 5 + 2, nod: 0.2 }); person('guard', 50 + go, 250, { step: now * 5 + 1 }); }); },
    /** 楼上的窗口往外看：往西的路 */
    west({ now, p }) {
      const v = cam(p, now), D = p.day < 0.35; sky(D ? 'dawn' : 'day', v, now, { sun: D ? null : [300, 30, 14], hills: D ? ['#8f7a94', '#a08a78'] : ['#a8a08c', '#a39c78'], y: 150 });
      lens(v, 0.9, () => { poly([[-900, 168], [1300, 168], [1300, 700], [-900, 700]], D ? '#b59a78' : '#b9a878'); const P = [[196, 168], [214, 180], [176, 196], [236, 222], [190, 262], [240, 330]], W = [2, 4, 8, 15, 26, 46], L = P.map(([x, y], i) => [x - W[i], y]), R = P.map(([x, y], i) => [x + W[i], y]).reverse(); poly([...L, ...R], '#e4cf9e'); for (let n = 0; n < 26; n++) S.bush(-300 + n * 44 + RN[n] * 20 + (n > 9 && n < 13 ? 90 : 0), 184 + (n % 4) * 20, 0.34 + (n % 4) * 0.14, '#7f8f5a');
        if (p.folk > 0.02) { const at = (u) => { const q = cl(u) * 4, i = Math.min(3, Math.floor(q)), f = q - i; return [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f), lerp(0.16, 1, cl(u))]; }; for (let n = 0; n < 20; n++) { const u = 0.96 - n * 0.046 - ((now * 0.006) % 0.046) + (1 - p.folk) * 0.5; if (u > 1 || u < 0.03) continue; const [x, y, k] = at(u); if (n % 5 === 2) S.donkey(x, y, k * 0.8, now, { face: n % 2 ? 1 : -1, load: 1, go: 1 }); else tiny(x + (n % 3 - 1) * 9 * k, y + Math.abs(Math.sin(now * 4 + n)) * -1.6 * k, 40 * k, COL[n % 5]); } } });
      lens(v, 1.35, () => { const c = D ? '#6f4c3a' : '#8a5f42', d = D ? '#553828' : '#6e4830'; box(-1500, -900, 1560, 2200, c); box(356, -900, 1500, 2200, c); box(-100, -900, 700, 930, c); box(-100, 236, 700, 900, c); box(52, 22, 10, 222, d); box(354, 22, 10, 222, d); box(46, 20, 324, 10, d); box(40, 232, 336, 14, d, 2); });
      lens(v, 1.2, () => old(92, 268, { nod: 0.02, h1: [24, -46], h2: [18, -44] }));
    },
    dawn(q) { this.west(q); },
    /** 披麻蒙灰，坐在炭灰里 */
    ash({ now, p }) {
      const v = cam(p, now), G = p.gab; Y.upper(v, now, { day: p.day, bed: 0, lamp: 0 }); if (G > 0.02) lens(v, 1, () => { glow(295, 105, 200, 0.6 * G, '255,240,200'); }); if (p.near > 0.02) lens(v, 1, () => { const x = lerp(300, 236, p.near); oval(x, 250, 66, 8, `rgba(255,240,200,${0.4 * p.near})`); Y.shining(x, lerp(170, 250, p.near), lerp(80, 138, p.near), G, now); });
      lens(v, 1, () => { oval(120, 250, 74, 11, '#4a4348'); oval(116, 246, 58, 9, '#6b636a'); for (let n = 0; n < 16; n++) oval(62 + RN[n] * 116, 243 + RN[n + 20] * 12, 5, 2, n % 2 ? '#8a828a' : '#3a343a'); const r = p.raise; person('sack', 112, 246, { sit: 1, seat: 12, legs: 'cross', face: 1, nod: p.nod, lean: 0.1 - 0.1 * r, h1: [lerp(22, 28, r), lerp(-34, -84, r)], h2: [lerp(18, 14, r), lerp(-32, -82, r)] }); for (let n = 0; n < 7; n++) oval(100 + RN[n + 50] * 26, 214 + RN[n + 60] * 22, 2.4, 1.6, '#8a828a'); });
    },
    ash2(q) { this.ash(q); },
    ash3(q) { this.ash(q); },
    /** 住得近的，被赶到远方的：一小群一小群的人，各有一点灯 */
    far({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#26305c', '#1e274e'], y: 156 }); lens(v, 1, () => { for (const [y, c] of [[176, '#2a3058'], [206, '#232a4c'], [242, '#1c2240']]) { const P = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 40) P.push([x, y + Math.sin(x * 0.011 + y) * 9]); P.push([1900, 900]); poly(P, c); const k = (y - 140) / 100; for (let n = -3; n < 9; n++) { const x = n * 120 + (y % 7) * 12; if (y > 230 && x > 130 && x < 260) continue; const yy = y + Math.sin(x * 0.011 + y) * 9 + 8; glow(x, yy - 14 * k, 46 * k, 0.7 * p.lit, '255,196,110'); for (let m = 0; m < 4; m++) tiny(x + (m - 1.5) * 15 * k, yy + (m % 2) * 3, 34 * k, COL[(m + n + 9) % 5]); } } person('sack', 196, 274, { sit: 1, seat: 12, legs: 'cross', nod: 0.2, h1: [24, -50], h2: [20, -48] }); }); },
    /** 耶路撒冷。old 1 是没塌的样子；boy 小时候站过的屋顶；flood 水漫过来 */
    ruin({ now, p }) {
      const v = cam(p, now), O = p.wall > 0.3 ? 1 - ramp(p.flood, 0.35, 0.9) : p.old; sky(p.flood > 0.1 ? 'storm' : 'dusk', v, now, { sun: null, hills: ['#6a4a5c', '#53394c'], y: 186 }); if (p.beam > 0.02) lens(v, 1, () => above(250, 200, p.beam, now));
      lens(v, 1, () => { flat(206, '#6b5148'); for (let n = 0; n < 4; n++) { const x = 206 + n * 30, h = [58, 96, 34, 72][n]; box(x, 200 - lerp(h, 100, O), 15, lerp(h, 100, O), '#b89a86'); box(x + 10, 200 - lerp(h, 100, O), 5, lerp(h, 100, O), '#967a6a'); } if (O > 0.6) box(198, 88, 122, 14, '#c4a894', 2); box(190, 196, 140, 12, '#8f7466', 2); wall(-560, 60, 232, '#a88872', '#957562', 1, O < 0.5); wall(340, 940, 232, '#a88872', '#957562', 1, O < 0.5); wall(60, 340, 240, '#b5947c', '#a08068', O < 0.5 ? 0.5 : 0.36, O < 0.5); if (O < 0.7) { rubble(236, '#8f7466', '#74594e'); if (p.flood < 0.1 && p.beam < 0.5) for (const x of [150, 300, 420]) for (let n = 0; n < 6; n++) { const u = (((now * 0.08 + n / 6) % 1) + 1) % 1; oval(x + Math.sin(u * 5 + n) * 10 + u * 26, 214 - u * 130, 8 + u * 18, 7 + u * 12, `rgba(120,104,118,${0.32 * (1 - u)})`); } }
        if (p.boy > 0.02) fade(p.boy, () => { glow(96, 120, 120, 0.5, '255,214,150'); box(52, 160, 92, 90, '#d8bd92'); box(116, 160, 28, 90, '#b99b70'); box(46, 152, 104, 10, '#c9a878', 1); box(84, 196, 22, 54, '#6b4a36', 2); person('child', 96, 153, { h1: [22, -48], h2: null }); });
        if (p.flood > 0.02) for (let k = 0; k < 3; k++) { const y = lerp(330, 176 + k * 26, p.flood), P = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 24) P.push([x, y + Math.sin(x * 0.03 + now * 2 + k * 2) * 7]); P.push([1900, 900]); poly(P, ['#4f7390', '#3f6280', '#30506c'][k]); for (let n = 0; n < 24; n++) { const x = -500 + ((n * 61 + now * 60 + k * 30) % 1500); limb([[x, y + 10 + Math.sin(x * 0.03 + now * 2 + k * 2) * 7], [x + 24, y + 9 + Math.sin((x + 24) * 0.03 + now * 2 + k * 2) * 7]], 'rgba(220,236,244,.45)', 2); } } });
    },
    moses({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [300, 90, 18], hills: ['#a8694f', '#8f5442'], y: 190 }); lens(v, 0.7, () => poly([[-80, 230], [60, 60], [110, 84], [170, 24], [330, 230]], '#8a5444')); lens(v, 1, () => { flat(214, '#b98a5c'); person('mosesold', 150, 246, { h1: [36, -64], h2: [30, -60] }); put(190, 180, 1, () => { poly([[-20, -16], [24, -20], [27, 6], [-17, 10]], '#ecdcb4'); limb([[-21, -17], [-17, 11]], '#b98d4a', 7); limb([[24, -21], [28, 7]], '#b98d4a', 7); for (let n = 0; n < 4; n++) limb([[-11, -9 + n * 4.6], [16 - (n % 2) * 6, -11 + n * 4.6]], 'rgba(90,60,40,.45)', 1.4); }); for (let n = 0; n < 12; n++) tiny(250 + n * 26, 244 + (n % 3) * 8, 46, COL[n % 5]); }); },
    /** 出埃及：水立成两堵墙，人从中间走过去 */
    sea({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [200, 120, 22], hills: null, y: 170 }); lens(v, 1, () => { flat(172, '#d8b684'); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const X = (u) => 200 + s * (u * 1), a = 62 + k * 44, top = 96 - k * 34, P = [[X(a), 176 + k * 10], [X(a + 6), top + 34]]; for (let n = 0; n <= 12; n++) P.push([X(a + 10 + n * 130), top + Math.sin(now * 1.6 + n + k) * 6]); P.push([X(1700), 700], [X(a + 80 + k * 70), 700]); poly(P, ['#6fb0c0', '#4f94ae', '#3a7a98'][k]); for (let n = 0; n < 6; n++) limb([[X(a + 26 + n * 34), top + 26 + (n % 3) * 20], [X(a + 44 + n * 34), top + 30 + (n % 3) * 20]], 'rgba(230,246,248,.5)', 2); } for (let n = 0; n < 24; n++) { const u = (((n / 24 + now * 0.012 + p.w * 0.1) % 1) + 1) % 1, y = 268 - u * 92, k = 1 - u * 0.78; tiny(200 + (RN[n] - 0.5) * 120 * k, y - Math.abs(Math.sin(now * 4 + n)) * 2 * k, 52 * k, COL[n % 5]); } }); },
    /** 七十组灯，每组七点 */
    sevens({ now, p }) { const v = cam(p, now); wash(['#100f2c', '#1f2150', '#3a3068']); lens(v, 0.12, () => S.stars(0.5, now)); lens(v, 1, () => { for (let r = 0; r < 7; r++) for (let c = 0; c < 10; c++) { const i = r * 10 + c, a = cl(p.n * 74 - i), x = 38 + c * 36, y = 26 + r * 33; if (a < 0.02) continue; box(x - 13, y + 5, 26, 2.6, `rgba(214,170,96,${0.5 * a})`, 1); for (let k = 0; k < 7; k++) { const h = 7 + Math.abs(3 - k) * -0.8 + 0.8 * Math.sin(now * 4 + i + k * 2); poly([[x - 12.6 + k * 4 - 1.3, y + 4], [x - 12.4 + k * 4, y + 4 - h], [x - 12.6 + k * 4 + 1.5, y + 4]], `rgba(255,${206 + (k % 2) * 24},140,${a})`); } } glow(200, 130, 240, 0.28 * p.n, '255,200,120'); }); },
    build({ now, p }) { const v = cam(p, now); sky('storm', v, now, { sun: null, hills: ['#7f7470', '#6a605e'], y: 190 }); lens(v, 1, () => { flat(214, '#8f7a62'); wall(-600, 1000, 234, '#d3b48e', '#c2a07a', 0.42 + 0.58 * p.h, 0); poly([[-1500, 262], [1900, 262], [1900, 700], [-1500, 700]], '#6a5644'); limb([[-1500, 262], [1900, 262]], '#a88f70', 5); [['man', 90, 1], ['nehemiah', 200, -1], ['man2', 306, 1]].forEach(([w, x, f], i) => { person(w, x, 256, { face: f, h1: [28, -74 + Math.sin(now * 2.2 + i * 2) * 12], h2: [24, -66 + Math.sin(now * 2.2 + i * 2) * 10] }); box(x + f * 28 - 11, 173 + Math.sin(now * 2.2 + i * 2) * 12, 22, 11, '#d3b48e', 2); }); person('guard', 384, 254, { face: 1 }); Y.spear && limb([[402, 256], [402, 130]], '#7a4e30', 3); }); },
    /** 受膏者：头上倒了油的一个身影；后来不在了 */
    oiled({ now, p }) { const v = cam(p, now), a = 1 - ramp(p.gone, 0.45, 0.9); wash(['#1c1434', '#4a3050', '#a06a54']); lens(v, 1, () => { flat(236, '#3a2838'); glow(200, 150, 170, 0.25 + 0.5 * a, '255,214,140'); if (a > 0.02) fade(a, () => { put(200, 248, 1.4, () => { poly([[-9, -78], [9, -78], [15, -44], [22, 0], [-22, 0], [-15, -44]], '#241830'); limb([[-9, -74], [9, -74]], '#241830', 9); oval(0, -92, 10, 12, '#241830'); }); glow(200, 112, 46, 0.7, '255,206,110'); for (let n = 0; n < 5; n++) { const u = (((now * 0.5 + n / 5) % 1) + 1) % 1; oval(196 + n * 2.4, 78 + u * 26, 2, 4.6, '#ffd77e'); } put(218, 66, 1, () => { g.beginPath(); g.moveTo(-22, 10); g.quadraticCurveTo(4, 14, 34, -22); g.quadraticCurveTo(8, -6, -20, 0); g.closePath(); g.fillStyle = '#e6cf9c'; g.fill(); }); }); else for (let n = 0; n < 6; n++) oval(180 + n * 8, 248 + (n % 2) * 3, 4, 1.8, '#e6bd62'); }); },
    /** 圣所里的祭坛 */
    waste({ now, p }) { const v = cam(p, now), F = p.fall; wash([Y.mix('#e8b87a', '#2a2438', F), Y.mix('#f0cc94', '#4a3a48', F)]); lens(v, 0.8, () => { [0, 1, 2, 3].forEach((n) => { const x = 40 + n * 106, h = lerp(200, [70, 150, 44, 110][n], F); box(x - 13, 232 - h, 26, h, Y.mix('#e4cba0', '#7a6a72', F)); if (F < 0.5) box(x - 19, 232 - h - 8, 38, 9, '#d3b27e', 2); }); if (F < 0.4) box(-600, 6, 1700, 18, '#d3b27e'); }); lens(v, 1, () => { flat(230, Y.mix('#c49a68', '#4a3c46', F)); S.altar(200, 252, 1.6, now, 0); if (p.fire > 0.03) { blaze(200, 196, 50, 64 * p.fire, now, 1); fade(cl(1 - F * 3), () => person('highpriest', 106, 252, { h1: [34, -62], h2: [30, -60] })); if (F < 0.2) { oval(142, 192, 12, 4, '#8a5c38'); oval(142, 189, 9, 4, '#f4ead0'); } } if (F > 0.3) { rubbleLite(F); for (let n = 0; n < 9; n++) { const u = (((now * 0.12 + n / 9) % 1) + 1) % 1; limb([[-140 + u * 700, 120 + (n % 5) * 24], [-96 + u * 700, 122 + (n % 5) * 24]], `rgba(220,204,190,${0.25 * Math.sin(Math.PI * u)})`, 2.4); } } }); function rubbleLite(a) { fade(cl(a * 1.4 - 0.4), () => { for (let n = 0; n < 16; n++) S.rock(-240 + n * 58, 252 + (n % 3) * 10, 0.5 + RN[n] * 0.3, '#7a6a72', '#5c4e58'); }); } },
    after({ now, p }) { const v = cam(p, now); Y.upper(v, now, { day: p.day, bed: 1, lamp: 0 }); lens(v, 1, () => { Y.scrollDesk(now, 0.95, { wr: 0, roll: p.roll, wall: p.day, who: 'sack' }); }); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
