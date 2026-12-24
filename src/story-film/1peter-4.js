// 《彼得前书》第 4 章的画面：和从前的日子断开、不跟着奔的洪流、结局近了要警醒、爱遮盖许多的罪、款待客人、火一样的磨炼、把性命交托给造物主。
// 光色照 1peter-1.js 开头。放荡狂欢只画酒罐、翻倒的杯子和乱走的光。
import { L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, EVIL, GREY, LEAF, RND, STONE, WARM, WOOD, flock, peterKit } from './1peter-1.js';
import { NEIGH, stoneKit } from './1peter-2.js';
import { letterProps } from './philippians-1.js';

export const BEATS = [
  { at: '同样的想法武装自己', set: 'cut', dur: 7.5, p: {} },
  { at: '酗酒、狂欢、聚饮', set: 'revel', dur: 7, p: {} },
  { at: '放荡的洪流', set: 'flood', dur: 7.5, p: {} },
  { at: '福音也传给了死人', set: 'dead', dur: 8, p: {} },
  { at: '万事的结局近了', set: 'watch', dur: 7.5, p: {} },
  { at: '爱遮盖许多的罪', set: 'cover', dur: 7.5, p: {} },
  { at: '要彼此款待', set: 'guest', dur: 7.5, p: {} },
  { at: '用它彼此服事', set: 'gifts', dur: 8, p: {} },
  { at: '像在讲上帝的话', set: 'speak', dur: 7.5, p: {} },
  { at: '有火一样的磨炼', set: 'fire', dur: 7.5, p: {} },
  { at: '他的荣耀显现的时候', set: 'glory', dur: 7.5, p: {} },
  { at: '安歇在你们身上', set: 'rest', dur: 7.5, p: {} },
  { at: '因为是基督徒而受苦', set: 'cells', dur: 8, p: {} },
  { at: '审判要从上帝的家开始', set: 'judge', dur: 8, p: {} },
  { at: '交托给那信实的造物主', set: 'trust', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const CLODS = flock(431, 24, 20, 380, 212, 270, 26, (x, y) => Math.hypot(x - 200, (y - 236) * 2) > 34), RUSH = flock(62, 30, 0, 1000, 0, 60, 24);

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, palm, path, seg, sky } = K, P = peterKit(K), Q = letterProps(K), { block, lump } = stoneKit(K);
  const { blaze, bowl, box, bramble, cloth, core, dark, day, fade, far, folk, god, gone, ground, hamlet, haze, house, jesus, lamp, land, loaf, mat, olive, one, prints, quad, road, rock, rolled, room, shape, sheet, staff, tufts, village, walk, words } = P;
  const cup = (x, y, k, r = 0) => at(x, y, r, () => { g.scale(k, k); shape([[-8, -13], [-8, -2, 0, 0], [8, -2, 8, -13]]); g.closePath(); fill('#7a4a34'); ink(CLAY, 1, 1.4); ell(0, -13, 8, 2.4); fill('#1c1a30'); ink(CLAY, 1, 1); });
  return {
    cut({ s, now }) {
      const T = (x) => 238 - Math.max(0, x - 90) * 0.2, k = cl((s - 0.3) / 6.6), x = lerp(78, 262, ease(k)), pts = []; sky(0.9); far(190, 0.6); for (let a = L; a <= R; a += 10) pts.push([a, T(a)]); god(350, 62, 200, now, 0.9); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1a2442'); path(pts); ink(PALE, 0.85, 1.3);
      // 前面的人踩着荆棘走过去，留下脚印；后面的跟上，酒罐那边牵着他的红线一根根断了
      jar(28, 244, 44, 1); jar(56, 250, 30, 1); cup(12, 256, 1.1); haze(34, 226, 80, 50, 0.7, EVIL); for (const [a, z] of [[176, 0.6], [232, 0.65], [290, 0.6]]) bramble(a, T(a) + 26, z, a % 20);
      prints((t) => { const a = lerp(96, 330, t); return [a, T(a) + 4]; }, 1, WARM, 1.3, 0.06); jesus(334, T(334) - 12, now, 1, 9); const y = T(x) - 11;
      for (let n = 0; n < 4; n++) { const b = 0.16 + n * 0.17, on = 1 - cl((k - b) * 12), x0 = 40 + n * 5, y0 = 216 + n * 9; if (on > 0) { for (let m = 0; m < 16; m++) { const t = m / 16; ell(lerp(x0, x - 6, t), lerp(y0, y + 3, t) + Math.sin(Math.PI * t) * (12 - n * 3), 1.7, 1.7); fill(`rgba(${EVIL},${on})`); } } else { const f = cl((k - b) * 5); for (let m = 0; m < 8; m++) { const t = m / 16; ell(lerp(x0, x0 + 70, t), y0 + t * 30 + f * (238 - y0) * t, 1.7, 1.4); fill(`rgba(${EVIL},${0.7 * (1 - f * 0.8)})`); } } }
      one(x, y, LAMP, 9.5, 1, now); core(x, y, 9.5, k);
    },
    revel({ s, now }) {
      room(now, { FY: 196 }); const t = ramp(s, 2.6, 5.8); lamp(52, 140, now, 1 - 0.6 * t, 1.1); lamp(346, 140, now, 1 - 0.9 * t, 1.1); for (const x of [36, 330]) box(x, 147, 38, 5, '#5a4230', WOOD, 1, 1); haze(200, 190, 220, 110, 0.9 * (1 - t), EVIL); mat(200, 262, 140);
      // 先是一屋子乱走的光；后来杯子翻了，灯暗了，人都没了神
      jar(108, 240, 46, 1); at(300, 244 - 4 * t, 1.45 * t, () => K.jar(0, 0, 40, 1)); if (t > 0.3) { ell(262, 250, 34 * t, 5 * t); fill('rgba(70,58,110,0.9)'); } [[156, 246, -1.5], [204, 254, 1.4], [240, 240, 1.6], [178, 234, -1.4]].forEach(([a, b, r], n) => cup(a, b, 1.1, r * ramp(s, 2.4 + n * 0.6, 3 + n * 0.6)));
      for (let n = 0; n < 9; n++) { const [u, v] = RND[n + 14], w = 1 - t, x = 60 + n * 35 + Math.sin(now * (1.6 + u) + n * 2) * 24 * w, y = lerp(196 + Math.cos(now * (2.1 + v) + n) * 16, 224 + v * 24, t); one(x, y, n % 3 ? NEIGH : EVIL, 7.5, 1 - 0.62 * t, now); }
    },
    flood({ s, now }) {
      const H = 168; land(H, 0.7); hamlet(56, 186, 0.8, now, 0.6); const Y = (x, e) => 214 + Math.sin(x * 0.012) * 7 + e, A = [], B = []; for (let x = L; x <= R; x += 14) { A.push([x, Y(x, -14)]); B.push([x, Y(x, 34)]); } path([...A, ...B.reverse()]); g.closePath(); fill('#23345e'); path(A); ink(LAMP, 0.9, 1.5); for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 60], x = L + ((((u * (R - L) + now * (70 + w * 60)) % (R - L)) + (R - L)) % (R - L)), y = Y(x, -10 + v * 40); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 12, y - 4, x + 26, y + 1); ink('190,206,240', 0.5, 1.2); } for (let n = 0; n < 34; n++) { const [u, w] = RND[n + 200], x = L + ((((u * (R - L) + now * 80) % (R - L)) + (R - L)) % (R - L)); ell(x, Y(x, -13 + w * 4), 5 + w * 5, 2.2); fill('rgba(214,226,250,0.75)'); }
      // 一河的人挤着往前冲；只有一个走出来，停在岸上
      RUSH.forEach(([a, b, t], n) => { const x = -300 + ((a + now * 62) % 1000), y = Y(x, b * 0.62 - 6) + Math.sin(now * 3 + t) * 2.6; one(x, y, n % 4 ? NEIGH : EVIL, 6, 0.95, now + t); });
      const k = ramp(s, 1, 4), x = lerp(150, 214, k), y = lerp(222, 182, k); one(x, y, LAMP, 9.5, 1, now); core(x, y, 9.5, k); haze(x, y, 60 * k + 1, 44 * k + 1, k); for (const d of [-60, 10, 74]) words(x + d, 214, x + 5, y + 8, ramp(s, 3.6, 5), now + d, EVIL, { n: 7, bend: -34, r: 2.2 });
    },
    dead({ s, now }) {
      const H = 150, k = ramp(s, 0.6, 3.6), v = ramp(s, 3.2, 7); sky(0.9); far(H, 0.7); g.fillStyle = '#241f30'; g.fillRect(L, H, R - L, 500); seg(L, H, R, H, STONE, 0.95, 1.7); for (const [a, b, r] of RND.slice(0, 150)) { ell(L + a * (R - L), H + 8 + b * 120, 1 + r * 2.6, 0.8 + r * 1.6); fill(`rgba(${STONE},${0.1 + 0.16 * r})`); } god(200, 26, 220, now, 1);
      folk([[92, 138], [126, 142], [276, 142], [310, 138], [346, 142], [54, 142]], now, { r: 6.5, gold: 1 });
      // 地面上活着的，地底下熄了的，都在同一个光跟前；话也传到了底下
      shape([[22, 250], [20, 206], [34, 192], [150, 188], [262, 190], [372, 188], [384, 204], [380, 250]]); g.closePath(); fill('#0d0f1e'); ink(STONE, 0.8, 1.4); for (const x of [112, 206, 300]) { box(x - 7, 190, 14, 60, '#241f30', STONE, 0.6, 1); } for (const [x, w] of [[30, 74], [126, 74], [220, 74], [314, 62]]) box(x, 236, w, 6, '#39344a', STONE, 0.8, 1);
      [[70, 222], [142, 222], [178, 222], [254, 222], [340, 222]].forEach(([x, y], n) => { const h = ramp(s, 3 + n * 0.45, 5 + n * 0.45); one(x + (n % 2 ? 9 : -9), y + 6, GREY, 7, 0.4 * (1 - h), now * 0.3); haze(x, y, 48 * h + 1, 30 * h + 1, h); one(x + (n % 2 ? 9 : -9), y + 6, WARM, 7.5, h, now); for (let m = 0; m < 9; m++) { const [u] = RND[n * 9 + m], q = (now * 0.24 + u) % 1; if (q > k * 1.1) continue; ell(lerp(200, x, q) + Math.sin(m * 3) * 5, lerp(50, y, q), 2, 2.4); fill(`rgba(${WARM},${0.95 * Math.sin(Math.PI * q)})`); } });
    },
    watch({ s, now }) {
      const H = 170, v = cl((s - 0.4) / 6.8); sky(1); far(H, 0.9); { const q = g.createRadialGradient(330, H, 0, 330, H, 60 + 260 * v); q.addColorStop(0, `rgba(255,214,140,${0.35 + 0.55 * v})`); q.addColorStop(1, 'rgba(255,190,110,0)'); g.save(); g.beginPath(); g.rect(L, -400, R - L, 400 + H); g.clip(); g.fillStyle = q; g.fillRect(-60, -200, 780, 400); g.restore(); } ground(H); village(330, H + 8, 0.42, 0.25, now, 0.6);
      // 屋顶上几个人不睡，灯油快尽了也守着；天边越来越亮
      box(26, 204, 226, 120, '#2a2c48', CLAY, 0.95, 1.5); box(18, 194, 242, 11, '#6a5648', CLAY, 1, 1.4); for (let n = 0; n < 15; n++) { ell(34 + n * 15, 213, 3.6, 3.6); fill('#8a6a4a'); ink(WOOD, 1, 0.9); } lamp(142, 187, now, 1, 1.5);
      [[60, 180], [92, 184], [192, 182], [224, 180]].forEach(([a, b], n) => { one(a, b, LAMP, 8, 1, now + n); core(a, b, 8, 0.4 + 0.6 * v); for (let m = 0; m < 5; m++) { const q = (now * 0.22 + m / 5 + n * 0.13) % 1, y = lerp(b - 12, 40, q); shape([[a - 2, y], [a - 3, y - 3, a + Math.sin(q * 6 + n) * 3, y - 8], [a + 3, y - 3, a + 2, y]]); g.closePath(); fill(`rgba(${WARM},${0.95 * Math.sin(Math.PI * q)})`); } }); for (const [a, b] of [[300, 232], [336, 244], [372, 232]]) one(a, b, GREY, 5, 0.35, now * 0.4);
    },
    cover({ s, now }) {
      const H = 176, v = cl((s - 1) / 5.4); land(H, 0.85); olive(36, 196, 1.1, now); olive(366, 196, 1.2, now); const r = 40 + 240 * ease(v);
      // 地上到处是黑块；他们彼此靠着，光一圈圈铺开，铺到哪，黑的就没了，长出草来
      haze(200, 236, r * 1.15, r * 0.5, 1.3); CLODS.forEach(([x, y], n) => { const d = Math.hypot(x - 200, (y - 236) * 2), h = cl((r * 0.86 - d) / 40); lump(x, y, 8, n, 1 - h); if (h > 0.02) fade(h, () => { for (const e of [-1, 0, 1, 2]) seg(x + e * 3, y + 5, x + e * 5, y - 7 + Math.abs(e) * 2, LEAF, 1, 1.5); }); });
      [[186, 230], [214, 230], [200, 246], [176, 246], [226, 246]].forEach(([a, b], n) => { one(a, b, LAMP, 8, 1, now + n); core(a, b, 8, 1); });
    },
    guest({ s, now }) {
      const H = 206, k = ramp(s, 0.2, 3.2), o = ramp(s, 1.4, 2.8), v = ramp(s, 3.4, 6.4); sky(0.6); far(H - 10, 0.6); ground(H - 6); road((t) => [lerp(-60, 190, t), 246 - t * 22], 26, 22); box(172, 96, 214, 112, '#6a5648', CLAY, 0.95, 1.5); box(188, 110, 184, 96, '#2a2434'); for (let n = 0; n < 14; n++) { ell(182 + n * 15, 103, 3.6, 3.6); fill('#8a6a4a'); ink(WOOD, 1, 0.9); } haze(286, 160, 130, 80, 1, '255,200,120'); lamp(352, 142, now, 1, 1); mat(300, 204, 62);
      // 走夜路的人到了门口，门开了；里头有水洗脚，有饼有床席
      box(172, 134, 16, 72, `rgba(255,214,140,${0.2 + 0.7 * o})`); quad([[172, 134], [172 - 26 * o - 2, 138], [172 - 26 * o - 2, 212], [172, 206]], '#5a4230', WOOD, 1, 1.5); const x = lerp(20, 162, k) + 82 * v, y = lerp(238, 214, k) - 24 * v; prints((t) => [lerp(-60, Math.min(x, 166), t), 252 - t * 26], 1, LAMP, 1, 0.055);
      loaf(300, 198, 12); jar(324, 202, 26, 1); bowl(246, 204, 0.95, 1, CLAY); ell(246, 193.5, 12, 2.8); fill('#8fb4e0'); one(lerp(300, 212, o) + 66 * v, 186, LAMP, 8.5, 1, now); core(lerp(300, 212, o) + 66 * v, 186, 8.5, 1); one(336, 184, LAMP, 7, 1, now + 1); core(336, 184, 7, 1); one(x, y, LAMP, 8.5, 0.5 + 0.5 * v, now + 2); core(x, y, 8.5, v); if (v < 0.5) fade(1 - v * 2, () => { staff(x + 14, y + 16, 40); }); fade(v, () => staff(158, 214, 44));
    },
    gifts({ s, now }) {
      const H = 178, N = 6; land(H, 0.85); god(200, 14, 200, now, 0.9); mat(200, 256, 70); const P0 = [[92, 220], [150, 204], [250, 204], [308, 220], [262, 256], [138, 256]], turn = cl((s - 0.8) / 6) * 2, st = Math.min(1, Math.floor(turn)), q = ease(cl((turn - st) * 1.5));
      // 六个人六样东西：饼、水、灯、布、书卷、网；一样一样递给旁边的人
      const T = [(x, y) => { loaf(x, y, 13); loaf(x + 3, y - 6, 11); }, (x, y) => jar(x, y + 10, 28, 1), (x, y) => lamp(x, y + 2, now, 1, 1.1), (x, y) => cloth(x, y + 8, 0.62, '#4c5a86', PALE), (x, y) => rolled(x, y, 0.95, -0.1), (x, y) => { bowl(x, y + 8, 1, 1, CLAY); for (const e of [-7, 0, 7]) { ell(x + e, y - 7, 4.4, 4.4); fill('#6a5aa8'); ink(PALE, 0.8, 0.9); } }];
      P0.forEach(([a, b], n) => { one(a, b, LAMP, 8.5, 1, now + n); core(a, b, 8.5, 0.6 + 0.4 * ramp(s, 2, 6)); }); T.forEach((f, n) => { const a = P0[(n + st) % N], b = P0[(n + st + 1) % N], x = lerp(a[0], b[0], q), y = lerp(a[1], b[1], q) - Math.sin(Math.PI * q) * 12; f(x + (x < 200 ? -26 : 26), y + 3); });
    },
    speak({ s, now }) {
      const H = 186, v = ramp(s, 1.2, 4.4), w = ramp(s, 4, 6.6); land(H, 0.85); god(200, 26, 240, now, 0.8 + 0.2 * w); house(-60, 194, 1, now); house(460, 194, 1, now, { stair: 1 }); sheet(110, 188, 60, 40, 1);
      // 左边一个人念，右边一个人倒水；力量都从上头来，经过他们到众人那里，又成了往上去的光
      one(110, 154, LAMP, 9, 1, now); core(110, 154, 9, v); jar(302, 206, 34, 1); one(282, 172, LAMP, 9, 1, now); core(282, 172, 9, v); words(192, 50, 112, 146, 1, now, WARM, { n: 9, bend: -8, r: 2.2 }); words(208, 50, 280, 164, 1, now + 0.4, WARM, { n: 9, bend: -8, r: 2.2 });
      [[62, 238], [102, 250], [142, 240], [246, 246], [288, 256], [330, 240]].forEach(([a, b], n) => { const S = n < 3 ? [110, 162] : [290, 190]; words(S[0], S[1], a, b - 5, v, now + n * 0.3, n < 3 ? WARM : '150,196,240', { n: 7, bend: -10, r: 2.2 }); one(a, b, LAMP, 7.5, 0.45 + 0.55 * v, now + n); core(a, b, 7.5, v); words(a, b - 8, 200, 60, w, now + n, WARM, { n: 8, bend: 0, r: 1.7, a: 0.8 }); });
    },
    fire({ s, now }) {
      const H = 180, k = cl((s - 0.1) / 5.6), v = ramp(s, 3, 6.6), x0 = lerp(400, 70, k); land(H, 0.5); g.fillStyle = 'rgba(16,10,16,0.75)'; g.fillRect(x0, H, R - x0, 400); tufts(H + 8, 90, now, 80);
      // 火从右边烧过来，烧过他们站的地方；草成了灰，他们身上的黑块烧掉了，人却更亮
      for (let n = 0; n < 9; n++) { const [u, w] = RND[n + 5]; blaze(x0 + n * 34, 196 + w * 60, 36, 46 + u * 34 - n * 4, now + n, 1 - n * 0.09, 4); }
      [[120, 226], [156, 242], [190, 218], [226, 240], [258, 222]].forEach(([a, b], n) => { const h = cl((a - x0) / 70); one(a, b, LAMP, 9, 0.7 + 0.3 * h, now + n); core(a, b, 9, h); haze(a, b, 40 * h + 1, 34 * h + 1, 0.9 * h); lump(a + 12, b + 7, 6 * (1 - h) + 0.1, n, 1 - h); }); for (let n = 0; n < 40; n++) { const [u, w, z] = RND[n + 77], q = (now * 0.3 + z) % 1; ell(x0 + u * 300, 230 - q * 190, 1.6, 1.6); fill(`rgba(255,170,90,${0.9 * Math.sin(Math.PI * q)})`); }
    },
    glory({ s, now }) {
      const H = 186, v = ramp(s, 1.8, 6); day(0.75 * v); far(H, 0.85); god(200, 92, 30 + 300 * v, now, 0.25 + 0.75 * v); ground(H); bramble(40, 250, 0.9, 4); bramble(352, 252, 0.9, 8); jesus(200, 118, now, v, 13);
      // 先是压着重担走在荆棘中；天一开，大家都跳起来
      for (let n = 0; n < 9; n++) { const a = 74 + n * 32, b = 232 + (n % 3) * 12, h = 11 * v * Math.abs(Math.sin(now * 2.6 + n * 1.1)); lump(a, b - 13, 8, n, (1 - v) * 0.9); one(a, b - h, LAMP, 7.5, 0.45 + 0.55 * v, now); core(a, b - h, 7.5, v); }
    },
    rest({ s, now }) {
      const H = 190, v = ramp(s, 1.4, 5); land(H, 0.6); house(20, 200, 1.1, now, { lit: 0.4 }); house(388, 200, 1.1, now, { lit: 0.4, stair: 1 }); K.palm(120, 200, 50, 0.5); const y = lerp(60, 212, v), x = 200;
      // 两边的人朝他喊红的话；一片柔光从天上慢慢落下来，停在他身上，红的话碰到就化了
      haze(x, y - 8, 110, 74, 1.5); haze(x, y - 8, 54, 42, 1.2, '255,242,212'); for (let n = 0; n < 26; n++) { const [u, w, z] = RND[n + 33], q = (now * 0.2 + z) % 1; ell(x + (u - 0.5) * 120, lerp(20, y, q), 1.9, 2.2); fill(`rgba(${WARM},${0.95 * Math.sin(Math.PI * q)})`); } one(x, 226, LAMP, 11, 0.75 + 0.25 * v, now); core(x, 226, 11, v);
      [[72, 232], [48, 250], [96, 254], [328, 232], [352, 250], [304, 254]].forEach(([a, b], n) => { one(a, b, EVIL, 7.5, 1, now + n); words(a, b - 5, lerp(x, a < x ? x - 64 : x + 64, v), 216, 1, now + n * 0.3, EVIL, { n: 7, bend: -34, r: 2.5 }); });
    },
    cells({ s, now }) {
      g.fillStyle = '#121a33'; g.fillRect(L, -400, R - L, 1200); const v = ramp(s, 2.4, 6.4); for (let r = 0; r < 15; r++) for (let n = 0; n < 26; n++) seg(L + n * 50 + (r % 2) * 25, -60 + r * 22, L + n * 50 + (r % 2) * 25, -40 + r * 22, PALE, 0.13, 1); for (let r = 0; r < 15; r++) seg(L, -40 + r * 22, R, -40 + r * 22, PALE, 0.13, 1);
      // 两间石牢：左边的手里有刀、有偷来的袋子；右边的什么恶也没做，为那个名坐在这里，却唱起来
      for (const [x, c] of [[104, EVIL], [296, LAMP]]) { shape([[x - 80, 262], [x - 80, 112], [x, 106, x + 80, 112], [x + 80, 262]]); g.closePath(); fill('#080a16'); ink(STONE, 0.9, 1.8); Q.chain(x - 66, 178, x - 24, 248, 12); }
      at(140, 246, 1.2, () => { shape([[-3, 0], [-4, -26, 1, -36], [6, -26, 4, 0]]); g.closePath(); fill('#8f9dc2'); ink(LAMP, 1, 1.2); seg(0, 0, 0, 13, WOOD, 1, 5); }); Q.sack(66, 256, 0.9); one(104, 226, EVIL, 11, 0.9, now);
      haze(296, 200, 130 * v + 1, 100 * v + 1, 1.4 * v); one(296, 226, LAMP, 11, 0.7 + 0.3 * v, now); core(296, 226, 11, v); for (let n = 0; n < 16; n++) { const [u, z] = RND[n + 9], q = (now * 0.2 + z) % 1; ell(296 + (u - 0.5) * 50 + Math.sin(q * 7 + n) * 5, lerp(212, 20, q), 2.3, 2.3); fill(`rgba(${WARM},${v * Math.sin(Math.PI * q)})`); }
    },
    judge({ s, now }) {
      const H = 184, k = cl((s - 0.3) / 6.6), x0 = lerp(30, 400, k); land(H, 0.6); dark(0.35); house(76, 196, 1.2, now, { lit: 0.5 }); hamlet(300, 200, 1, now, 0.2);
      // 一道光从上帝的家开始照，慢慢往外挪；照到哪，藏着的黑块就露出来
      { const q = g.createRadialGradient(x0, 150, 0, x0, 150, 150); q.addColorStop(0, 'rgba(255,236,190,0.75)'); q.addColorStop(0.5, 'rgba(231,191,106,0.28)'); q.addColorStop(1, 'rgba(231,191,106,0)'); g.fillStyle = q; g.fillRect(x0 - 150, 0, 300, 300); } god(x0, 40, 120, now, 1);
      [[36, 236], [66, 250], [98, 234], [128, 254]].forEach(([a, b], n) => { const h = cl((x0 - a + 60) / 60), c = cl((x0 - a - 40) / 80); lump(a + 13, b + 3, 7, n, h * (1 - c)); one(a, b, LAMP, 8, 0.5 + 0.5 * h, now + n); core(a, b, 8, c); }); [[256, 238], [290, 254], [322, 236], [356, 252]].forEach(([a, b], n) => { const h = cl((x0 - a + 70) / 60); lump(a + 14, b + 5, 9, n, h); one(a - 6 * h, b, EVIL, 8, 0.9 - 0.45 * h, now + n); });
    },
    trust({ s, now }) {
      const H = 186, k = ramp(s, 1.6, 5), v = ramp(s, 4.6, 7.4); sky(1); far(H, 0.9); ground(H); god(200, 54, 200 + 60 * v, now, 0.8 + 0.2 * v); palm(52, 206, 60, 0.9); olive(352, 204, 1.6, now); fade(v, () => { village(290, H + 6, 0.34, 0.9, now, 0.3); tufts(H + 8, 80, now, 90); });
      // 他一面把饼分给坐在地上的人，一面把自己那点金光往上交到那双看不见的手里
      const x = 176, y = 232; one(x, y, LAMP, 11, 1, now); core(x, y, 11, 1 - 0.4 * k); const b = ramp(s, 0.4, 2.4); loaf(lerp(x + 16, 250, b), lerp(y + 4, 246, b), 14); one(270, 238, LAMP, 8, 0.4 + 0.6 * b, now); core(270, 238, 8, b); one(300, 250, LAMP, 7, 0.4 + 0.6 * b, now + 1); core(300, 250, 7, b); jar(228, 262, 26, 1);
      const yy = lerp(y - 10, 62, k); for (let n = 0; n < 14; n++) { const q = k * (1 - n * 0.055); ell(lerp(x, 200, q) + Math.sin(n + now) * 2, lerp(y - 10, 62, q), 2.4 - n * 0.1, 2.4 - n * 0.1); fill(`rgba(${WARM},${0.8 * (1 - n / 14)})`); } haze(lerp(x, 200, k), yy, 40, 36, 1); one(lerp(x, 200, k), yy, WARM, 7, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
