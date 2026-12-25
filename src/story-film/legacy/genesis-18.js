// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 18 章故事版的画面：幔利橡树下的三位客人、洗脚、烤饼、小牛、撒拉在帐里笑了、往所多玛去的路、从五十个义人讲到十个。
// 光的说法照第 17 章：亚伯拉罕 金带光圈，撒拉 淡粉，以撒 蓝白带两道光圈；三位客人只画成三团没有轮廓的光，不画人形，说话的那一位（耶和华）大一点。
// 所多玛画成平原上一座泥砖平顶的城；控告的呼声 = 从城里升起的红线；义人 = 城里的金点，数目照经文，一颗不多一颗不少。
// 第 19 章也用的布景在 plain(K)：城、城里的房子、三位客人的光、陶碗和水罐、从山上往平原看。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { RED, WOODC } from '../genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { FOLKC, ISAAC, SARAH, abraham } from './genesis-17.js';

export const VISIT = '255,240,204';
// 城里的房子 [行, x, 宽, 高]，从远到近
const HOUSES = (() => { const q = seeded(1919), out = []; for (let r = 0; r < 4; r++) { const z = 0.72 + r * 0.16; let x = -152 + r * 6 + q() * 8; while (x < 128) { const w = Math.min((22 + q() * 16) * z, 158 - x); out.push([r, x + w / 2, w, (15 + q() * 13) * z]); x += w + (2 + q() * 7) * z; } } return out; })();
/** 城里站得下人的五十个地方，先后打乱过：前十个就是最后剩下的十个 */
const SPOTS50 = (() => { const q = seeded(5010), out = []; for (let n = 0; n < 9000 && out.length < 50; n++) { const x = (q() - 0.5) * 270, y = [-47, -29, -8, 10][Math.floor(q() * 4)] + q() * 4; if (out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.2) < 14)) continue; out.push([x, y]); } return out; })();
const REDS = (() => { const q = seeded(777), out = []; for (let n = 0; n < 900 && out.length < 40; n++) { const x = (q() - 0.5) * 280, y = [-47, -29, -8, 10][Math.floor(q() * 4)] + q() * 4; if ([...SPOTS50, ...out].some((o) => Math.hypot(o[0] - x, o[1] - y) < 8.5)) continue; out.push([x, y]); } return out; })();

export function plain(K) {
  const A = abraham(K), { g, at, ell, fill, hills, ink, light, path, ring, seg } = K, { glory, haze, shape, see } = A;
  /** 客人：一团光，没有圆边。big 说话的那一位 */
  const guest = (x, y, now, a = 1, big = 0) => { if (a <= 0.01) return; glory(x, y, 0.95 * a, now + x, big ? 19 : 14); haze(x, y, big ? 13 : 9, big ? 12 : 8.5, 1.9 * a, '255,250,236'); };
  /** 泥砖平顶的房子；lit 窗和门里的灯 */
  const house = (x, y, w, h, lit = 0.7, c = '#5e4a3a') => { path([[x - w / 2, y - h], [x - w / 2 + 4, y - h - 5], [x + w / 2 + 4, y - h - 5], [x + w / 2, y - h]]); g.closePath(); fill('#7a614c'); ink(CLAY, 0.8, 0.8); path([[x + w / 2, y], [x + w / 2 + 4, y - 4], [x + w / 2 + 4, y - h - 5], [x + w / 2, y - h]]); g.closePath(); fill('#3a2c26'); ink(CLAY, 0.7, 0.8); g.beginPath(); g.rect(x - w / 2, y - h, w, h); fill(c); ink(CLAY, 0.95, 1); for (let q = 4; q < h; q += 5) seg(x - w / 2 + 1, y - h + q, x + w / 2 - 1, y - h + q, CLAY, 0.2, 0.5); g.beginPath(); g.rect(x - w * 0.12, y - h * 0.52, w * 0.24, h * 0.52); fill(lit > 0.05 ? `rgba(226,160,84,${lit})` : '#120d14'); if (w > 40) { for (let q = 7; q < w - 3; q += 11) { ell(x - w / 2 + q, y - h + 7, 2, 1.8); fill('#2c2018'); ink(WOODC, 0.9, 0.7); } g.beginPath(); g.rect(x - w * 0.12 - 5, y - h * 0.52 - 5, w * 0.24 + 10, 5); fill('#4a3422'); ink(WOODC, 1, 1); g.beginPath(); g.rect(x + w * 0.3, y - h * 0.7, 4, h * 0.12); fill(lit > 0.05 ? `rgba(226,160,84,${lit})` : '#120d14'); } else if (w > 24) { g.beginPath(); g.rect(x + w * 0.26, y - h * 0.78, w * 0.07, h * 0.14); fill(lit > 0.05 ? `rgba(226,160,84,${lit})` : '#120d14'); } };
  const gone = (x, y, r) => { ell(x, y, r, r); fill('#0a0e1c'); ink(PALE, 0.85, 1); };
  /** 一座城，(x, y) 是城中间的地面，z 多大。wall 画不画城墙，lit 灯，n 几点金光（义人），reds 几点红光，dead 这条线左边的光都灭了，只剩空圈 */
  const town = (x, y, z, now, { wall = 1, lit = 0.6, n = 0, reds = 0, glow = 0, dead = -999 } = {}) => at(x, y, 0, () => { g.scale(z, z);
    if (glow > 0) haze(0, -20, 210, 80, 1.3 * glow); const wy = [-48, -30, -9, 14]; if (wall) { path([[-168, 26], [-163, -56], [-120, -66], [0, -70], [120, -66], [163, -56], [168, 26]]); g.closePath(); fill('#33272a'); ink(CLAY, 0.8, 1.6); }
    for (let r = 0; r < 4; r++) { for (const [q, hx, w, h] of HOUSES) if (q === r) house(hx, wy[r] - 4, w, h, lit * (0.6 + 0.4 * Math.sin(hx * 7)), r % 2 ? '#634e3d' : '#584536'); }
    REDS.slice(0, Math.round(reds * REDS.length)).forEach(([a, b], m) => a < dead ? gone(a, b, 2.4) : light(a, b, 2.6, RED, 0.85 + 0.15 * Math.sin(now * 2 + m)));
    SPOTS50.forEach(([a, b], m) => { const k = cl(n - m); if (k > 0.01 && a < dead) gone(a, b, 3.2); else if (k > 0.01) { haze(a, b, 15, 13, 1.1 * k); light(a, b, 3.5 * k, GOLD, k); } });
    if (wall) { const W = []; for (let q = -168; q <= 168; q += 6) W.push([q, 36 - (q / 168) ** 2 * 6]); path([...W, ...W.slice().reverse().map(([a, b]) => [a, b - 15])]); g.closePath(); fill('#4f3e31'); ink(CLAY, 1, 1.3); for (const d of [4, 8, 12]) { path(W.map(([a, b]) => [a, b - d])); ink(CLAY, 0.32, 0.6); } for (let m = 0; m < 44; m++) { const q = -164 + m * 7.6, b = 36 - (q / 168) ** 2 * 6 - ((m % 3) + 1) * 4; seg(q, b, q, b + 4, CLAY, 0.35, 0.6); } for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 17 - 8, 12, 16, 25); fill('#5e4a3a'); ink(CLAY, 1, 1.2); } g.beginPath(); g.rect(-9, 20, 18, 17); fill('#120d14'); ink(WOODC, 1, 1.4); }
  });
  /** 陶碗，(x, y) 是底；inside 里面东西的颜色 */
  const bowl = (x, y, w, inside = '#d9e2f6', full = 1) => { ell(x, y - w * 0.42, w * 0.5, w * 0.14); fill('#2a1f1c'); if (full > 0.02) { ell(x, y - w * 0.4, w * 0.44 * full, w * 0.11 * full); fill(inside); } shape([[x - w * 0.5, y - w * 0.42], [x - w * 0.44, y - w * 0.06, x - w * 0.16, y]]); g.lineTo(x + w * 0.16, y); g.quadraticCurveTo(x + w * 0.44, y - w * 0.06, x + w * 0.5, y - w * 0.42); g.quadraticCurveTo(x, y - w * 0.16, x - w * 0.5, y - w * 0.42); g.closePath(); fill('#7a5238'); ink(CLAY, 1, 1.3); ell(x, y - w * 0.42, w * 0.5, w * 0.14); ink(CLAY, 1, 1.2); };
  /** 圆圆的薄饼 */
  const cake = (x, y, w) => { ell(x, y, w, w * 0.36); fill('#c08a4c'); ink('255,226,170', 1, 1.1); for (const [a, b] of [[-0.5, -0.05], [0, 0.14], [0.44, -0.08], [-0.1, -0.15]]) { ell(x + a * w, y + b * w, w * 0.1, w * 0.05); fill('#7a4a26'); } };
  /** 高处看下去的平原：近处是山坡，远处一片低地和盐海 */
  const overlook = (now, day = 0.4) => { A.air(day, 150); hills(118, L, R, 0.8); g.fillStyle = '#39423c'; g.fillRect(L - 300, 118, R - L + 600, 600); for (let n = 0; n < 7; n++) seg(L, 124 + n * n * 1.6 + n * 5, R, 124 + n * n * 1.6 + n * 5, PALE, 0.13, 0.6); shape([[250, 122], [330, 117, 460, 121], [640, 118, 830, 124], [830, 146], [600, 140, 480, 143], [340, 146, 250, 122]]); g.closePath(); fill('#24508c'); ink(LAMP, 0.8, 1); for (let n = 0; n < 9; n++) seg(320 + n * 56, 127 + (n % 3) * 4, 350 + n * 56, 127 + (n % 3) * 4, LAMP, 0.4, 0.7); };
  /** 近处的山坡：从 y0 往下 */
  const slope = (f, c = '#2c3038') => { const pts = []; for (let x = L - 300; x <= R + 300; x += 8) pts.push([x, f(x)]); path([...pts, [R + 300, 800], [L - 300, 800]]); g.closePath(); fill(c); for (let n = 0; n < 5; n++) { path(pts.map(([x, y]) => [x, y + n * n * 3 + n * 4])); ink(PALE, n ? 0.16 : 0.75, n ? 0.6 : 1.2); } };
  return { ...A, bowl, cake, guest, house, overlook, slope, town };
}

export const BEATS = [
  { at: '一天里最热的时候', set: 'mamre', dur: 6.5, p: { heat: 1 } },
  { at: '三个人站在他跟前', set: 'mamre', dur: 6.5, p: { heat: 1, come: 1, zoom: 1.4, zx: 212, zy: 190 } },
  { at: '跑去迎接他们', set: 'mamre', dur: 7, p: { heat: 1, come: 1, run: 1, zoom: 2, zx: 274, zy: 222 } },
  { at: '你们洗洗脚', set: 'wash', dur: 7, p: { on: 1 } },
  { at: '揉了做饼', set: 'dough', dur: 7.5, p: { on: 1 } },
  { at: '又嫩又好的小牛', set: 'calf', dur: 7, p: { on: 1 } },
  { at: '他把凝乳、奶和做好', set: 'meal', dur: 7.5, p: { on: 1 } },
  { at: '你的妻子撒拉在哪里', set: 'near', dur: 6, p: { ask: 1 } },
  { at: '我一定回到你这里来，那时', set: 'near', dur: 7, p: { ask: 0, say: 1 } },
  { at: '撒拉就在那人身后', set: 'near', dur: 6.5, p: { ask: 0, say: 0.35, hear: 1 } },
  { at: '撒拉心里暗笑', set: 'inner', dur: 6.5, p: { laugh: 1 } },
  { at: '有做不成的事吗', set: 'inner', dur: 7, p: { laugh: 0, word: 1 } },
  { at: '撒拉害怕', set: 'inner', dur: 7, p: { laugh: 0, word: 1, hide: 1 } },
  { at: '要送他们一程', set: 'road', dur: 7, p: { on: 1 } },
  { at: '难道要瞒着亚伯拉罕吗', set: 'bless', dur: 7.5, p: { on: 1 } },
  { at: '吩咐子孙和家人', set: 'way', dur: 7, p: { on: 1 } },
  { at: '呼声实在大', set: 'outcry', dur: 7.5, p: { on: 1 } },
  { at: '却还站在耶和华面前', set: 'stay', dur: 7, p: { on: 1 } },
  { at: '把义人和恶人一起除灭', set: 'sweep', dur: 7, p: { on: 1 } },
  { at: '不为了城里那五十个义人', set: 'fifty', dur: 7, p: { on: 1 } },
  { at: '审判全地的那一位', set: 'judge', dur: 7, p: { on: 1 } },
  { at: '饶过整个地方', set: 'spare', dur: 7, p: { on: 1 } },
  { at: '尘土和炉灰', set: 'dust', dur: 6.5, p: { on: 1 } },
  { at: '找到四十五个', set: 'less', dur: 6.5, p: { n: 45, step: 0.15 } },
  { at: '为了这四十个', set: 'less', dur: 6, p: { n: 40, step: 0.32, zoom: 1.35, zx: 200, zy: 183 } },
  { at: '为了这二十个', set: 'less', dur: 7, p: { n: 20, step: 0.66 } },
  { at: '为了这十个', set: 'less', dur: 7, p: { n: 10, step: 1 } },
  { at: '回自己的地方去了', set: 'home', dur: 7, p: { on: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.mamre = { heat: 0, come: 0, run: 0, ...FULL }; START.near = { ask: 0, say: 0, hear: 0 }; START.inner = { laugh: 0, word: 0, hide: 0 }; START.less = { n: 50, step: 0, ...FULL };

const RND = (() => { const q = seeded(1801); return Array.from({ length: 500 }, q); })();
const LANDS = (() => { const q = seeded(1802), out = []; for (let n = 0; n < 900 && out.length < 46; n++) { const u = q(), x = L + q() * (R - L), y = 152 + u * 118; if (out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.8) < 40 + u * 14)) continue; if (Math.hypot(x - 200, (y - 226) * 1.6) < 62) continue; out.push([x, y, 0.42 + u * 0.4, q()]); } return out.sort((a, b) => a[1] - b[1]); })();

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, voice } = K;
  const A = plain(K), { abe, air, bowed, bowl, cake, camp, chuckle, cradle, folk, garden, glory, ground, guest, haze, isaac, longTent, oak, overlook, ox, sarah, see, shape, slope, steps, sun, tent, town, veil } = A;
  const step = (x0, y0, x1, y1, k, c = GOLD) => { const st = [], d = Math.hypot(x1 - x0, y1 - y0), N = Math.max(2, Math.floor(d / 11)); for (let n = 0; n < N; n++) st.push([lerp(x0, x1, n / N), lerp(y0, y1, n / N)]); steps(st, k, c, 0.85); };
  /** 没长角的小牛，头朝右 */
  const calf = (x, y, k, t) => at(x, y, 0, () => { g.scale(k, k); for (const [lx, ph] of [[-20, 0], [-14, 2.2], [11, 1.1], [17, 3.3]]) { const w = Math.sin(t + ph) * 5; shape([[lx, -22], [lx + w * 0.3 - 1, -11, lx + w, 0]]); ink('236,242,255', 1, 4.2); shape([[lx, -22], [lx + w * 0.3 - 1, -11, lx + w, -1]]); ink('150,120,96', 1, 2.4); } shape([[-26, -34], [-10, -40, 10, -37], [20, -40, 26, -48], [33, -53, 40, -47], [48, -40, 47, -35], [42, -31, 34, -35], [28, -32, 26, -26], [20, -17, 4, -18], [-12, -16, -24, -21], [-30, -27, -26, -34]]); g.closePath(); fill('#c79a72'); ink('255,236,206', 1, 1.5); shape([[29, -47], [20, -52, 17, -46], [22, -42, 29, -44]]); g.closePath(); fill('#a97d58'); ink('255,236,206', 1, 1.1); ell(37, -43, 1.6, 1.6); fill('#1a1220'); ell(46, -37, 1.1, 0.9); fill('#1a1220'); shape([[-26, -33], [-34, -24, -31, -13]]); ink('255,236,206', 1, 1.6); });
  const heat = (now, a) => { for (let n = 0; n < 7; n++) { const pts = [], y = 176 + n * 5; for (let x = L; x <= R; x += 8) pts.push([x, y + Math.sin(x * 0.09 + now * 2 + n * 1.4) * 1.5]); path(pts); ink('255,232,190', 0.22 * a, 0.9); } };
  const mamre = (now, day) => { camp(now, { day, y: 172, soil: '#4a4538', bright: 0.7 }); };
  const redRise = (x, y, h, k, now, n0 = 9, w = 9) => { for (let n = 0; n < n0; n++) { const pts = [], top = h * ease(cl(k * 1.4 - (n % 4) * 0.08)); for (let q = 0; q < top; q += 5) pts.push([x + (n - (n0 - 1) / 2) * w * (1 - 0.45 * (q / h)) + Math.sin(q * 0.045 + now * 1.3 + n * 1.7) * 5, y - q]); if (pts.length > 1) { path(pts); ink(RED, 0.75, n % 2 ? 1 : 1.7); } for (let m = 0; m < 2; m++) { const q = ((now * 0.16 + m / 2 + n * 0.17) % 1) * top; light(x + (n - (n0 - 1) / 2) * w * (1 - 0.45 * (q / h)) + Math.sin(q * 0.045 + now * 1.3 + n * 1.7) * 5, y - q, 1.7, RED, 0.8 * k); } } };

  return {
    mamre({ now, p }) {
      // 正午：太阳在头顶，地上热气；长帐门口坐着一点金光；橡树下多了三团光；他跑过去，伏在他们面前
      zoomIn(p);
      const r = ease(p.run), c = ease(p.come), b = ease(cl(p.run * 2.4 - 1.4)), m = ease(cl(p.run * 1.7)); mamre(now, 0.95); sun(150, lerp(128, 34, ease(p.heat)), 15, now); heat(now, p.heat); ell(290, 226, 92, 13); fill('rgba(14,18,24,0.42)'); oak(304, 224, 168, now, 0); const [dx] = longTent(100, 224, 168, { door: 0.2 });
      for (const [x, y, n] of [[232, 208, 0], [330, 212, 2], [280, 220, 1]]) { const a = ease(cl(c * 2 - n * 0.3)); guest(x, y, now, a, n === 1); }
      const x = lerp(dx, 224, m); if (m > 0) step(dx, 246, 220, 252, m); if (b > 0.01) bowed(x, lerp(238, 250, b), now, b, GOLD, 7.6); else abe(x, lerp(226, 238, m), now, 1, 7.4);
      g.restore();
    },
    wash({ now, p }) {
      // 树荫下一只大陶盆，水罐往里倒水；三串带尘土的脚印走到盆边
      const k = p.on, f = ease(cl(k * 1.3)); mamre(now, 0.7); ell(200, 246, 260, 40); fill('rgba(14,18,24,0.4)'); oak(330, 214, 250, now, 1); const feet = (x0, y0, x1, y1) => { const st = []; for (let n = 0; n < 7; n++) st.push([lerp(x0, x1, n / 7), lerp(y0, y1, n / 7)]); st.forEach(([x, y], n) => { const Y = y + (n % 2 ? 4 : -4); shape([[x - 6, Y], [x - 6, Y - 2.6, x - 2, Y - 1.8], [x + 5, Y - 3.4, x + 6, Y], [x + 5, Y + 3.4, x - 2, Y + 1.8], [x - 6, Y + 2.6, x - 6, Y]]); g.closePath(); fill('rgba(206,168,124,0.8)'); }); }; feet(34, 270, 140, 262); feet(20, 246, 132, 246);
      bowl(200, 274, 124, '#3f78b8', f); for (let n = 0; n < 3; n++) { const t = (now * 0.4 + n / 3) % 1; ell(212, 225, 6 + t * 34 * f, 2 + t * 8 * f); ink(LAMP, (1 - t) * f, 1.1); }
      at(262, 178, lerp(-0.2, -1.15, ease(cl(k * 3))), () => jar(0, 30, 62, 1)); if (k > 0.25) { shape([[226, 186], [214, 200, 212, 226]]); ink('120,180,236', 1, 5 * (1 - 0.35 * ease(cl(k * 3 - 2.2)))); shape([[226, 186], [214, 200, 212, 226]]); ink('232,240,255', 0.9, 1.4); } guest(96, 214, now, 1); guest(136, 196, now, 1, 1); guest(56, 192, now, 1); abe(302, 232, now, 1, 7);
    },
    dough({ now, p }) {
      // 帐里：三只量过的面罐，木盆里的面团越揉越圆，烧热的石板上一张张饼
      const k = p.on, m = ease(cl(k * 1.8)); sky(0); g.fillStyle = '#241a20'; g.fillRect(L - 300, -500, R - L + 600, 1300); for (let x = L; x < R; x += 13) { shape([[x, -200], [x + Math.sin(x) * 5, 60, x + Math.sin(x * 2) * 3, 202]]); ink(CLAY, 0.2, 1); } for (const y of [60, 66, 128, 134]) seg(L, y, R, y, '196,96,74', 0.3, 1.6); ground(202, '#3a2a26', 0.5); for (const x of [-120, 24, 376, 520]) seg(x, -200, x, 214, WOODC, 1, 5); haze(300, 220, 200, 120, 1, '255,170,90'); haze(120, 190, 220, 120, 0.5, '255,206,132');
      for (const [x, n] of [[62, 0], [92, 1], [122, 2]]) { jar(x, 216, 52, 1); const q = ease(cl(k * 5 - n)); ell(x, 164, 8 * (1 - q * 0.6), 2.4); fill('#efe6d4'); } shape([[92, 246], [100, 268, 128, 270], [176, 270], [204, 268, 212, 246]]); g.closePath(); fill('#5a3f28'); ink(WOODC, 1, 2); ell(152, 246, 60, 12); fill('#3d2a1c'); ink(WOODC, 1, 1.6); const s = Math.sin(now * 3.4) * 4 * (k < 0.98 ? 1 : 0.3); ell(152, 241 - s * 0.4, lerp(16, 40, m) + s, lerp(7, 16, m) - s * 0.5); fill('#e6d6b6'); ink('255,246,224', 1, 1.4); shape([[126, 240], [150, 231, 178, 239]]); ink('176,150,110', 0.6 * m, 1.1);
      ell(300, 250, 62, 15); fill('#4a3428'); ink(CLAY, 1, 1.6); for (let n = 0; n < 9; n++) { ell(252 + n * 12, 258 + Math.sin(n * 2) * 3, 5, 3.2); fill(n % 2 ? '#ff9a4c' : '#c8502c'); } ell(300, 244, 56, 11); fill('#6a4636'); ink('255,170,90', 1, 1.4); [[270, 243], [302, 240], [332, 244], [286, 247], [318, 247]].forEach(([x, y], n) => { const a = ease(cl(k * 3.4 - 1.2 - n * 0.34)); if (a > 0.05) cake(x, y - (1 - a) * 14, 15 * a); }); for (let n = 0; n < 5; n++) { const t = (now * 0.3 + n / 5) % 1; shape([[272 + n * 14, 234 - t * 26], [276 + n * 14, 226 - t * 26, 272 + n * 14, 218 - t * 26]]); ink('255,232,190', 0.7 * Math.sin(Math.PI * t) * m, 1.2); }
      sarah(152, 212, now, 1, 7.6); abe(lerp(216, 246, k), 206, now, 1, 6.8);
    },
    calf({ now, p }) {
      // 牛群在左边，他牵着一头小牛跑过来，交给右边等着的一点光（仆人）
      const k = p.on, t = k > 0.02 && k < 0.97 ? now * 6 : 0, x = lerp(110, 232, ease(k)); mamre(now, 0.85); sun(300, 36, 13, now); oak(366, 204, 120, now, 2); ox(-40, 226, 0.95, 0); ox(64, 214, 0.8, 0.5); ox(-150, 236, 1.05, 0); at(130, 206, 0, () => { g.scale(-0.7, 0.7); ox(0, 0, 1, 0); }); at(24, 256, 0, () => { g.scale(-1, 1); ox(0, 0, 1.05, 0.4); }); step(96, 268, 300, 268, k); calf(x, 262, 1.12, t); shape([[x + 38, 218], [x + 54, 236, x + 66, 236]]); ink(WOODC, 1, 1.7); abe(x + 70, 234, now, 1, 7.6); folk(352, 238, now, 1, 6); ring(352, 238, 11, FOLKC, 0.8, 1.1);
    },
    meal({ now, p }) {
      // 橡树荫里铺一张席子：凝乳、奶、饼、做好的小牛一样样摆上来；三团光围着，他站在树下旁边
      const k = p.on, q = (n) => ease(cl(k * 3 - n * 0.42)); mamre(now, 0.72); ell(200, 240, 300, 46); fill('rgba(14,18,24,0.4)'); oak(200, 204, 232, now, 0); shape([[70, 232], [200, 226, 330, 232]]); g.lineTo(356, 276); g.quadraticCurveTo(200, 284, 44, 276); g.closePath(); fill('#5a3a34'); ink('226,186,136', 1, 1.5); for (let n = 1; n < 6; n++) { const u = n / 6; shape([[lerp(70, 44, u), lerp(232, 276, u)], [200, lerp(226, 284, u), lerp(330, 356, u), lerp(232, 276, u)]]); ink(n % 2 ? '214,120,90' : GOLD, 0.55, 1.4); }
      guest(98, 216, now, 1); guest(302, 216, now, 1); guest(152, 204, now, 1, 1); see(q(0), () => bowl(104, 264 - (1 - q(0)) * 16, 44, '#f3f1e6')); see(q(1), () => { jar(152, 268 - (1 - q(1)) * 16, 40, 1); bowl(184, 270 - (1 - q(1)) * 16, 26, '#f8f8f4'); }); see(q(2), () => { for (let n = 0; n < 5; n++) cake(232, 266 - n * 4.6 - (1 - q(2)) * 16, 19 - n * 0.5); }); see(q(3), () => { const y = 266 - (1 - q(3)) * 16; ell(296, y, 34, 10); fill('#7a5238'); ink(CLAY, 1, 1.3); for (const [a, b, r] of [[-16, -5, 10], [2, -8, 12], [18, -4, 9]]) { ell(296 + a, y + b, r, r * 0.62); fill('#8a4a30'); ink('240,180,130', 1, 1.2); } for (const e of [-1, 1]) seg(296 + e * 14, y - 8, 296 + e * 28, y - 18, '244,234,214', 1, 3); }); abe(246, 208, now, 1, 7.4);
    },
    near({ now, p }) {
      // 左边树下三团光，右边长帐。问的声音往帐篷去；说的时候帐顶上浮出一点小光；她挨到门帘后面听着
      const a = p.ask, s = p.say, h = ease(p.hear); mamre(now, 0.62); ell(70, 236, 130, 18); fill('rgba(14,18,24,0.4)'); oak(44, 218, 190, now, 1); const [dx] = longTent(258, 232, 228, { door: -0.1, shut: 0.45 }); guest(52, 226, now, 1); guest(92, 250, now, 1); guest(134, 224, now, 1, 1); abe(94, 206, now, 1, 6.6);
      for (let n = 0; n < 4; n++) { const t = (now * 0.3 + n / 4) % 1; g.beginPath(); g.arc(134, 222, 24 + t * 92, -0.42, 0.3); ink(VISIT, 1.1 * Math.max(a, s * 0.8) * (1 - t), 1.8); } if (s > 0.01) { haze(258, 128, 90, 60, 1.1 * s, ISAAC); isaac(258, lerp(176, 128, ease(s)), now, s, 6); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU; seg(258 + Math.cos(t) * 24, 128 + Math.sin(t) * 24, 258 + Math.cos(t) * 32, 128 + Math.sin(t) * 32, ISAAC, 0.9 * cl(s * 2 - 1), 1.4); } }
      sarah(lerp(dx + 26, dx - 5, h), lerp(214, 218, h), now, lerp(0.25, 1, h), lerp(4, 7.4, h));
    },
    inner({ now, p }) {
      // 帐篷里面：很暗，左边门帘的缝透进外面的光。她一颤一颤地笑；外面的光照进来，照到她；她退到罐子后面的暗处
      const l = p.laugh, w = ease(p.word), h = ease(p.hide), x = lerp(214, 321, h), y = lerp(232, 205, h); g.fillStyle = '#17111a'; g.fillRect(L - 300, -500, R - L + 600, 1300); for (let q = L; q < R; q += 12) { shape([[q, -200], [q + Math.sin(q) * 5, 60, q + Math.sin(q * 2) * 3, 206]]); ink(CLAY, 0.16, 1); } ground(206, '#2a1f20', 0.4); shape([[L, 30], [40, 60, 200, 24], [330, 60, R, 20]]); ink(CLAY, 0.8, 2.4); for (const q of [-140, 200, 520]) seg(q, -200, q, 210, WOODC, 0.9, 4.4);
      const gap = lerp(13, 34, w), slit = () => { shape([[84, 44], [84 - gap * 0.5, 120, 84 - gap * 1.3, 210]]); g.lineTo(84 + gap * 1.3, 210); g.quadraticCurveTo(84 + gap * 0.5, 120, 84, 44); g.closePath(); }; slit(); fill('#ffe2a4'); haze(84, 160, 70 + 60 * w, 100, 1.4, VISIT); path([[84 - gap * 1.3, 210], [84 + gap * 1.3, 210], [84 + gap * lerp(3, 7, w), 292], [84 - gap * 2, 292]]); g.closePath(); fill(`rgba(255,226,164,${lerp(0.16, 0.32, w)})`); for (const e of [-1, 1]) for (let n = 0; n < 5; n++) { shape([[84 + e * n * 3, 44], [84 + e * (gap * 0.5 + n * 12), 120, 84 + e * (gap * 1.3 + n * 15), 212]]); ink(CLAY, 1 - n * 0.17, 1.8 - n * 0.25); } haze(lerp(110, x, w), 226, 80 * w, 34 * w, 0.8 * w * (1 - 0.5 * h), VISIT);
      cradle(262, 274, 1.05, w * (1 - 0.4 * h)); if (w > 0.4) isaac(262, 254, now, 0.75 * w * (1 - 0.3 * h), 3.6);
      chuckle(214, 232, now, Math.max(l, 0.42 * h), SARAH); if (h > 0.05) ring(214, 232, 13, SARAH, 0.45 * h, 1.1); sarah(x, y, now, 1, lerp(8.4, 6, h)); jar(338, 262, 62, 1); jar(304, 268, 48, 1); jar(372, 266, 54, 1);
    },
    road({ now, p }) {
      // 山路往下走，远处低地里就是所多玛；他陪着三团光走了一程
      const k = ease(p.on); overlook(now, 0.5); town(292, 164, 0.36, now, { lit: 0.7 }); town(392, 176, 0.22, now, { lit: 0.7 }); slope((x) => 196 + (x - 40) * 0.09 + Math.sin(x * 0.02) * 5); const F = (u) => [lerp(16, 250, u), lerp(222, 246, u) + Math.sin(u * 5) * 4]; oak(16, 214, 78, now, 2); for (let n = 0; n < 30; n++) { const [x, y] = F(n / 26); ell(x + 2, y + 13 + (n % 3) * 2, 2.6, 1.3); fill(`rgba(${CLAY},0.65)`); }
      [[0.13, 0], [0.31, 1], [0.49, 0]].forEach(([d, b], n) => { const [x, y] = F(lerp(0.12, 0.66, k) + d); guest(x, y - 12, now, 1, b); }); const [ax, ay] = F(lerp(0.04, 0.58, k)); abe(ax, ay - 6, now, 1, 7.4);
    },
    bless({ now, p }) {
      // 大光在他旁边对他说话；金光从他这里一圈圈漫开，满地暗着的村子和帐篷一处处亮起来
      const k = p.on, f = ease(k); air(0.22, 170); hills(144, L, R, 0.9); ground(144, '#29303a'); guest(156, 206, now, 1, 1); glory(156, 206, 1, now, 40); for (let n = 0; n < 4; n++) { const t = (now * 0.1 + n / 4) % 1; ell(214, 226, 30 + t * 420, 11 + t * 130); ink(GOLD, 0.6 * (1 - t) * f, 1.3); }
      for (const [x, y, z, q] of LANDS) { const m = ease(cl(f * 2.4 - Math.hypot(x - 214, (y - 226) * 2) / 260)), y1 = y; haze(x, y1 - 6, 44 * z, 30 * z, 1.1 * m); if (q > 0.5) tent(x, y1, z * 1.15, 1, m > 0.5); else { A.house(x - 9 * z, y1 - 3, 22 * z, 17 * z, m); A.house(x + 14 * z, y1, 20 * z, 14 * z, m); } for (let n = 0; n < 3; n++) folk(x + (n - 1) * 11 * z, y1 + 7 * z, now, 0.25 + 0.75 * m, 2.5 * z + 0.6, m > 0.5 ? '255,226,158' : '120,134,176'); } abe(214, 226, now, 1, 8);
    },
    way({ now, p }) {
      // 一条笔直发亮的路通到天边的光；他走在前头，儿孙和家里人一个跟一个走在路上
      const k = p.on; camp(now, { day: 0.26, y: 158, far: 0, soil: '#29303a', skip: (x) => x > 60 && x < 340 }); glory(200, 112, 1, now, 60); const RX = (u) => 200 + Math.sin(u * 4.2 + 0.4) * 34 * u, RW = (u) => 5 + u * u * 34, side = (e) => Array.from({ length: 25 }, (_, n) => [RX(n / 20) + e * RW(n / 20), 160 + (n / 20) ** 1.6 * 120]); path([...side(-1), ...side(1).reverse()]); g.closePath(); fill('#6b5842'); for (const e of [-1, 1]) { path(side(e)); ink('255,232,176', 0.9, 1.6); } for (let n = 0; n < 60; n++) { const u = RND[n] * 1.2, x = RX(u) + (RND[n + 60] - 0.5) * 1.8 * RW(u); ell(x, 160 + u ** 1.6 * 120, 1 + u * 1.6, 0.6 + u * 0.7); fill(`rgba(${CLAY},0.7)`); } tent(50, 210, 1.1); tent(352, 206, 1.1);
      const N = 9; for (let n = N; n >= 0; n--) { const u = cl(lerp(1.35, 0.3, ease(cl(k * 1.15))) + n * 0.085, 0, 1.4); if (u > 1.2) continue; const y = 156 + u ** 1.6 * 120, z = 0.4 + u * 0.62, x = RX(u) + (n ? (n % 2 ? 1 : -1) * RW(u) * 0.4 : 0); if (!n) abe(x, y - 4, now, 1, 7.4 * z + 1); else folk(x, y, now, 1, 5.2 * z, '255,232,176'); }
    },
    outcry({ now, p }) {
      // 低地里两座城，红色的呼声从城里一直升上去，升到上面的光那里
      const k = p.on; overlook(now, 0.14); glory(200, 0, 1, now, 76); haze(150, 190, 160, 60, 0.9 * k, RED); redRise(142, 196, 158, k, now, 11, 12); redRise(306, 184, 146, k, now, 6, 9); town(142, 226, 0.62, now, { lit: 0.6, reds: 0.3 + 0.7 * k }); town(312, 196, 0.32, now, { lit: 0.6, reds: 0.3 + 0.7 * k });
    },
    stay({ now, p }) {
      // 两团光顺着路往下面的城去，越走越小；他还站在山上，面前是那一团大光
      const k = ease(p.on); overlook(now, 0.38); town(316, 176, 0.34, now, { lit: 0.7, reds: 0.5 }); slope((x) => 206 - Math.min(60, Math.max(0, x - 180) * 0.02) + Math.max(0, x - 226) * 0.42 + Math.sin(x * 0.03) * 3); const F = (u) => [lerp(214, 306, u), lerp(216, 188, u) + Math.sin(Math.PI * u) * 16]; for (let n = 0; n < 16; n++) { const [x, y] = F(n / 16); ell(x, y + 6, 2.2, 1.2); fill(`rgba(${CLAY},0.7)`); }
      for (const d of [0, 0.13]) { const [x, y] = F(cl(k * 0.86 + d)), z = lerp(17, 5, cl(k * 0.86 + d)); glory(x, y - 4, 1, now + d * 9, z); haze(x, y - 4, z * 0.7, z * 0.6, 1.6, '255,250,236'); } glory(140, 196, 1, now, 46); haze(140, 196, 24, 22, 1.6, '255,250,236'); abe(74, 226, now, 1, 8);
    },
    sweep({ now, p }) {
      // 城里红的金的都有；黑影从左往右压过来，经过的地方两种光一样灭了，只剩空圈
      const k = p.on, e = lerp(-60, 330, ease(k)); overlook(now, 0.2); town(200, 238, 1.02, now, { lit: 0.4 * (1 - 0.8 * k), n: 16, reds: 1, dead: (e - 200) / 1.02 }); const q = g.createLinearGradient(e - 60, 0, e + 90, 0); q.addColorStop(0, 'rgba(4,5,12,0.6)'); q.addColorStop(1, 'rgba(4,5,12,0)'); g.fillStyle = q; g.fillRect(L - 300, 120, R - L + 600, 700);
    },
    fifty({ now, p }) {
      // 从上面看这座城：一片暗红里，五十点金光一点点亮出来
      const k = p.on; overlook(now, 0.18); town(200, 238, 1.02, now, { lit: 0.14, n: 50 * ease(k), reds: 0.7 }); abe(200, 104, now, 0, 1);
    },
    judge({ now, p }) {
      // 整片大地的上面一团极大的光；他小小一点，站在底下仰着
      const k = ease(p.on); air(0.3, 200); haze(200, 60, 460, 170, 1.1 * k); glory(200, 44, 1, now, lerp(70, 128, k)); const f = (x) => 214 + ((x - 200) / 26) ** 2 * 0.16; slope(f, '#262c36'); for (let n = 0; n < 24; n++) { const x = L + 30 + n * 50, y = f(x) + 8 + RND[n] * 10; if (Math.abs(x - 200) < 34) continue; if (n % 2) tent(x, y, 0.5); else A.house(x, y, 14, 10, 0.8); } abe(200, 236, now, 1, 6.4); for (let n = 0; n < 4; n++) { const t = (now * 0.26 + n / 4) % 1; g.beginPath(); g.arc(200, 236, 14 + t * 60, -Math.PI / 2 - 0.42, -Math.PI / 2 + 0.42); ink(GOLD, (1 - t) * k, 1.7); }
    },
    spare({ now, p }) {
      // 为了这五十点金光，整座城都被一圈金光护住，黑影退开
      const k = ease(p.on); overlook(now, 0.24); glory(200, 0, 1, now, 70); town(200, 238, 1.02, now, { lit: lerp(0.14, 0.8, k), n: 50, reds: 0.7 * (1 - k), glow: 0.4 + 0.8 * k }); veil('4,5,12', 0.3 * (1 - k)); for (const d of [0, 6]) { ell(200, 214, 186 + d, 64 + d, 0, -Math.PI / 2 - Math.PI * k, -Math.PI / 2 + Math.PI * k); ink('255,232,176', d ? 0.5 : 0.95, d ? 1.1 : 2.4); }
    },
    dust({ now, p }) {
      // 地上一堆熄了的炉灰和土，风一吹就散；他那点光低低地在灰旁边，对着上面说话
      const k = p.on; camp(now, { day: 0.24, soil: '#3a322f' }); glory(200, 2, 1, now, 80); ell(200, 270, 116, 16); fill('#2a2424'); ink(CLAY, 0.7, 1.2); for (let n = 0; n < 11; n++) { const t = Math.PI + (n / 10) * Math.PI; ell(200 + Math.cos(t) * 112, 268 + Math.sin(t) * 12, 9, 6); fill('#4b4a5c'); ink(PALE, 0.7, 1); } shape([[118, 272], [150, 250, 176, 248], [204, 238, 230, 249], [262, 254, 284, 272], [200, 282, 118, 272]]); g.closePath(); fill('#6f7080'); ink('206,212,230', 0.9, 1.2); for (let n = 0; n < 70; n++) { const x = 130 + RND[n] * 142; ell(x, 272 - RND[n + 70] * 20 * (1 - Math.abs(x - 201) / 90), 1.8, 1.2); fill(n % 3 ? 'rgba(206,212,230,0.75)' : 'rgba(206,168,124,0.85)'); }
      for (let n = 0; n < 54; n++) { const t = (now * 0.15 + RND[n + 140]) % 1, x = 176 + RND[n + 200] * 60 + t * 190, y = 246 - Math.sin(t * 2.4) * (28 + RND[n + 260] * 46); ell(x, y, 1.9, 1.3); fill(`rgba(${n % 3 ? '206,212,230' : CLAY},${0.95 * k * Math.sin(Math.PI * t)})`); } abe(66, 246, now, 1, lerp(8, 6, k)); for (let n = 0; n < 4; n++) { const t = (now * 0.28 + n / 4) % 1; g.beginPath(); g.arc(66, 246, 16 + t * 76, -Math.PI / 2 - 0.36, -Math.PI / 2 + 0.36); ink(GOLD, (1 - t) * k, 1.6); }
    },
    less({ now, p }) {
      // 城里的金点一次比一次少：四十五、四十、二十、十。山坡上他每问一次，就往那团光走近一步
      zoomIn(p);
      const u = p.step, X = lerp(76, 206, u), f = (x) => 98 + Math.sin(x * 0.021 + 1) * 5 + Math.sin(x * 0.05) * 1.5; overlook(now, 0.18); town(200, 252, 0.94, now, { lit: 0.14, n: p.n, reds: 0.75 }); const pts = []; for (let x = L - 300; x <= R + 300; x += 8) pts.push([x, f(x)]); path([...pts, ...pts.slice().reverse().map(([x]) => [x, 138 + Math.sin(x * 0.03) * 5])]); g.closePath(); fill('#2c3038'); path(pts); ink(PALE, 0.9, 1.3); for (let n = 1; n < 4; n++) { path(pts.map(([x, y]) => [x, y + n * 8])); ink(PALE, 0.16, 0.6); } glory(286, 62, 1, now, 50); haze(286, 62, 26, 24, 1.6, '255,250,236'); const st = []; for (let x = 70; x < 206; x += 11) st.push([x, f(x) + 5]); steps(st, (X - 70) / 136, GOLD, 0.85); abe(X, f(X) - 8, now, 1, 7.2); for (let n = 0; n < 3; n++) { const t = (now * 0.3 + n / 3) % 1; g.beginPath(); g.arc(X, f(X) - 8, 16 + t * 44, -0.5, 0.22); ink(GOLD, 1 - t, 1.6); }
      g.restore();
    },
    home({ now, p }) {
      // 天快黑了：光往右边远去，他沿着自己的脚印走回左边的长帐
      const k = ease(p.on); camp(now, { day: 0.3, y: 170 }); haze(420, 176, 320, 40, 0.9, '240,150,96'); oak(24, 216, 130, now, 0); longTent(112, 224, 168, { door: 0.3 }); glory(lerp(300, 380, k), lerp(150, 60, k), lerp(1, 0.55, k), now, lerp(60, 26, k)); step(330, 262, 168, 252, k); abe(lerp(330, 168, k), lerp(248, 238, k), now, 1, 7.4); sarah(136, 214, now, k, 5.4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
