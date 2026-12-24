// 《彼得后书》第 1 章的画面：一样一样加上去的枝叶、只看得见近处的人、快要脱下的帐棚、圣山上的光、暗处的灯、晨星、被风带动的船。
// 光色照 1peter-1.js 开头（彼得 橘、听信的人 蓝白、先知 淡紫）。同在山上的雅各、约翰用别的福音书里的暖色。第 2、3 章接着用。
import { L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, EVIL, GREY, LEAF, PETER, RND, SEER, STONE, WARM, WOOD, peterKit } from './1peter-1.js';
import { stoneKit } from './1peter-2.js';

export const BEATS = [
  { at: '同样宝贵的信', set: 'share', dur: 7.5, p: {} },
  { at: '因欲望而来的败坏', set: 'escape', dur: 7.5, p: {} },
  { at: '在信上加上美德', set: 'grow', dur: 9, p: {} },
  { at: '不至于闲着', set: 'fruit', dur: 7.5, p: {} },
  { at: '只看得见近处', set: 'near', dur: 7.5, p: {} },
  { at: '绝不会绊跌', set: 'gate', dur: 8, p: {} },
  { at: '还在这帐棚', set: 'tent', dur: 7.5, p: {} },
  { at: '脱下这帐棚', set: 'fold', dur: 8, p: {} },
  { at: '巧妙编造的故事', set: 'mount', dur: 8, p: {} },
  { at: '有声音从天上传来', set: 'voice', dur: 7.5, p: {} },
  { at: '像一盏灯照在暗处', set: 'lamp', dur: 7.5, p: {} },
  { at: '晨星在你们心里升起', set: 'star', dur: 8, p: {} },
  { at: '被圣灵', set: 'sail', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, seg, sky, water } = K, P = peterKit(K), { block, lump } = stoneKit(K);
  const { boat, bowl, box, bramble, core, dark, day, fade, far, folk, god, ground, haze, house, jesus, lamp, land, mat, olive, one, pen, prints, road, rock, rolled, room, shape, sheet, smoke, tent, tufts, village, walk, words } = P;
  /** 圣山：尖而不对称的一座 */
  const mount = (v) => { path([[L, 232], [-120, 214], [-40, 224], [24, 198], [58, 206], [92, 172], [112, 178], [142, 142], [156, 146], [180, 116], [212, 114], [226, 130], [242, 128], [262, 160], [286, 166], [306, 194], [336, 188], [372, 212], [460, 204], [540, 226], [R, 220]]); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1c2547'); ink(PALE, 0.9, 1.4); if (v > 0.01) haze(200, 120, 190 * v + 1, 90 * v + 1, v); for (const p of [[[180, 116], [172, 150], [186, 172], [170, 214]], [[212, 114], [218, 146], [206, 168], [216, 206]], [[242, 128], [246, 158], [268, 182], [272, 216]], [[142, 142], [128, 172], [136, 190], [116, 222]], [[92, 172], [84, 200], [94, 224]], [[306, 194], [300, 214], [314, 236]]]) { path(p); ink(PALE, 0.45, 1.2); } };
  return {
    share({ s, now }) {
      room(now, { FY: 196 }); const v = ramp(s, 1.6, 6); lamp(52, 138, now, 1, 1.1); box(34, 145, 38, 5, '#5a4230', WOOD, 1, 1); mat(214, 262, 150); god(200, 4, 170 * v + 1, now, v);
      // 每个人面前一只一样的碗，落进来的金粒一样多：彼得那只，和别人的没有分别
      [[92, 226], [150, 236], [208, 226], [266, 236], [324, 226]].forEach(([x, y], n) => { one(x, y - 14, n ? LAMP : PETER, n ? 8.5 : 10, 0.65 + 0.35 * v, now + n); if (n) core(x, y - 14, 8.5, v); bowl(x, y + 26, 0.95, 1, CLAY); for (let m = 0; m < 9; m++) { const q = cl((s - 0.8 - m * 0.42) / 1.2), [dx, dy] = [[-8, 0], [0, 0], [8, 0], [-4, 3.5], [4, 3.5], [-9, 3], [9, 3], [0, 6.5], [1, 3]][m], yy = y + 17 - dy; if (q <= 0) continue; ell(x + dx, lerp(30, yy, q * q), 2.6, 2.6); fill(`rgb(${WARM})`); } });
    },
    escape({ s, now }) {
      const H = 186, k = cl((s - 0.4) / 6.4), T = (x) => 238 - 42 * ease(cl((x - 150) / 190)), pts = []; sky(0.9); far(H, 0.6); for (let x = L; x <= R; x += 10) pts.push([x, T(x)]); god(356, 60, 210, now, 0.5 + 0.5 * k); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#17233f'); path(pts); ink(PALE, 0.8, 1.3);
      // 左边一株熟过了头的果树，果子一个个烂掉落下；人离开那里，往光那边走
      shape([[52, 244], [60, 200, 50, 160]]); ink('96,72,64', 1, 9); for (const [a, b] of [[14, 140], [92, 134], [38, 112], [74, 108]]) { shape([[52, 178], [52, 150, a, b]]); ink('96,72,64', 1, 4); } for (let n = 0; n < 12; n++) { const [u, w] = RND[n + 5], x = 6 + u * 96, y = 112 + w * 44, d = cl((s - 0.8 - n * 0.42) / 1.1), yy = lerp(y, 242 + (n % 4) * 6, d), xx = x + (d ? (u - 0.4) * 60 * d + Math.sin(d * 9 + n) * 5 : 0); at(xx, yy, n + d * 3, () => { shape([[-8, 0], [-2, -6, 8, -1], [1, 4, -8, 0]]); g.closePath(); fill(n % 2 ? '#7a6040' : '#5e5040'); ink('190,160,110', 0.9, 0.9); }); }
      for (let n = 0; n < 4; n++) { const q = ease(cl(k * 1.2 - n * 0.09)), x = lerp(84 + n * 12, 326 - n * 34, q), y = T(x) - 11; if (n === 0) prints((t) => { const a = lerp(92, x, t); return [a, T(a) + 6]; }, 1, WARM, 1.1, 0.05); one(x, y, LAMP, 8.5, 0.6 + 0.4 * q, now + n); core(x, y, 8.5, q); } fade(ramp(s, 3, 6), () => { for (let n = 0; n < 18; n++) { const x = 290 + n * 13; seg(x, T(x) + 6, x + 2, T(x) - 4, LEAF, 1, 1.4); } });
    },
    grow({ s, now }) {
      const H = 216; sky(1); far(H - 8, 0.7); god(200, 0, 180, now, 0.8); ground(H); const N = 8, k = cl((s + 0.4) / 8.2) * N, TR = [[200, 220], [204, 196], [197, 174], [203, 152], [199, 130], [202, 112]];
      // 一棵树：根是信，枝子一枝一枝加上去，左一枝右一枝；最后长出来的顶上那枝是爱，带着金光
      const tall = 1 + Math.min(4, k * 0.62); g.beginPath(); for (let n = 0; n <= Math.floor(tall); n++) g.lineTo(...TR[Math.min(5, n)]); { const n = Math.floor(tall), f = tall - n; if (n < 5) g.lineTo(lerp(TR[n][0], TR[n + 1][0], f), lerp(TR[n][1], TR[n + 1][1], f)); } g.save(); g.lineJoin = 'round'; ink('106,76,54', 1, 13); g.restore(); for (const [a, b] of [[-36, 10], [-16, 18], [18, 17], [38, 9]]) { shape([[200, 216], [200 + a * 0.4, 220, 200 + a, 218 + b]]); ink('106,76,54', 1, 4); }
      [[204, 196, -78, -16], [198, 182, 82, -22], [200, 166, -92, -34], [203, 152, 94, -36], [200, 140, -72, -56], [200, 130, 74, -58], [201, 120, -34, -66], [202, 114, 20, -78]].forEach(([x, y, dx, dy], n) => { const q = ease(cl(k - n)); if (q <= 0) return; const gold = n === 7; shape([[x, y], [x + dx * 0.4 * q, y + dy * 0.1 * q, x + dx * q, y + dy * q]]); ink('106,76,54', 1, 4.6); if (cl(k - n) < 0.999 || gold) haze(x + dx * 0.8 * q, y + dy * 0.8 * q, 60, 44, 0.9); for (let m = 0; m < 20; m++) { const [u, w, z] = RND[n * 20 + m], a = u * TAU, d = Math.sqrt(w) * 33 * q, X = x + dx * 0.84 * q + Math.cos(a) * d * 1.25, Y = y + dy * 0.9 * q + Math.sin(a) * d * 0.62; at(X, Y, z * 3 + Math.sin(now + m) * 0.08, () => { shape([[-6.5, 0], [0, -4.6, 6.5, 0], [0, 4.6, -6.5, 0]]); g.closePath(); fill(gold ? '#c49a4a' : m % 3 ? '#2f6450' : '#4a8a68'); ink(gold ? WARM : LEAF, 0.85, 0.7); }); } });
      folk([[70, 246], [104, 254], [300, 254], [334, 246]], now, { gold: cl(k / N), r: 7 });
    },
    fruit({ s, now }) {
      const H = 186, v = ramp(s, 1.4, 6.2); land(H, 0.85); god(280, 26, 190, now, 0.9); const post = (x) => { for (const e of [-52, 52]) seg(x + e, 256, x + e, 156, WOOD, 1, 4); seg(x - 58, 160, x + 58, 160, WOOD, 1, 3.2); shape([[x, 256], [x - 12, 220, x + 2, 196], [x + 10, 178, x, 162]]); ink('120,92,70', 1, 6); };
      // 两架葡萄：左边没人理，光秃秃的；右边有人浇水修剪，叶子和果串都满了
      post(94); for (const d of [-1, 1]) { shape([[94, 164], [94 + d * 24, 152, 94 + d * 46, 164]]); ink('120,92,70', 0.9, 2.4); seg(94 + d * 30, 158, 94 + d * 36, 176, '120,92,70', 0.8, 1.4); } one(62, 250, GREY, 8, 0.55, now * 0.4); post(290); for (const d of [-1, 1]) { shape([[290, 164], [290 + d * 28, 150, 290 + d * 54, 162]]); ink('120,92,70', 1, 2.8); }
      for (let n = 0; n < 11; n++) { const x = 238 + n * 10.4, q = ramp(s, 0.6 + n * 0.16, 2.4 + n * 0.16), y = 158 + Math.sin(n * 2) * 6; at(x, y, Math.sin(n * 3) * 0.6, () => { g.scale(q, q); shape([[0, 6], [-12, 6, -10, -4], [-6, -4, -4, -10], [2, -12, 5, -6], [12, -6, 10, 3], [6, 6, 0, 6]]); g.closePath(); fill('#3f7a5c'); ink(LEAF, 1, 1); }); } for (let n = 0; n < 5; n++) { const x = 246 + n * 22, q = ramp(s, 2.6 + n * 0.3, 4.6 + n * 0.3); for (let r = 0; r < 4; r++) for (let m = 0; m < 4 - r; m++) { ell(x + (m - (3 - r) / 2) * 7 * q, 172 + r * 7 * q, 4 * q, 4 * q); fill('#6a5ab0'); ink('200,186,250', 0.95, 0.8); } } const x = 262 + 54 * (0.5 + 0.5 * Math.sin(now * 0.7)); one(x, 246, LAMP, 9, 1, now); core(x, 246, 9, 0.4 + 0.6 * v); jar(344, 260, 30, 1);
    },
    near({ s, now }) {
      const k = cl((s - 0.4) / 6.4), H = 178; land(H, 0.6); god(340, 40, 170, now, 0.7); village(312, H + 8, 0.44, 1, now, 0.2); road((t) => [lerp(70, 330, t), 246 - t * 58], 26, 10); const v = ramp(s, 0.4, 3.4);
      // 从前洗过他的那盆清水还在身后；雾一层层合拢，他只剩下脚前一小圈
      const x = lerp(96, 176, k), y = 236 - 16 * k; for (let n = 0; n < 46; n++) { const [u, w, z] = RND[n + 30], a = u * TAU, d = 70 + w * 200, X = x + Math.cos(a) * d * 1.3 + Math.sin(now * 0.3 + n) * 8, Y = y - 20 + Math.sin(a) * d * 0.62; haze(X, Y, 70 + z * 30, 34 + z * 16, 1.15 * v * cl((d - 55) / 40), '92,98,120'); } fade(1 - 0.55 * v, () => { bowl(44, 256, 1.7, 1, CLAY); ell(44, 235, 18, 4); fill('#8fb4e0'); }); haze(x, y, 46, 34, 1); one(x + Math.sin(now * 1.7) * 3, y, LAMP, 9, 0.7, now); for (let n = 0; n < 6; n++) { ell(x + 18 + n * 6, y + 12 - (n % 2) * 4, 1.8, 1.1); fill(`rgba(${WARM},${0.8 - n * 0.11})`); }
    },
    gate({ s, now }) {
      const H = 206, k = cl((s - 0.2) / 6.2), o = ramp(s, 1.6, 5); sky(0.8); far(H - 16, 0.6); god(292, 34, 230 * o + 60, now, 0.5 + 0.5 * o); ground(H - 10); road((t) => [lerp(-20, 292, t), 256 - t * 50], 34, 44);
      // 路上有石头，他一步步稳稳地绕过去；城门大开，光一直铺到他脚前
      for (let r = 0; r < 6; r++) for (const d of [-1, 1]) for (let n = 0; n < 3; n++) block(292 + d * (30 + n * 24) - (d < 0 ? 24 : 0), 206 - r * 18, 24, 18, { seed: r * 3 + n, lit: 0.35 * o }); for (let n = 0; n < 5; n++) block(238 + n * 22, 98, 22, 16, { seed: n + 3, lit: 0.5 * o }); box(262, 98, 60, 108, `rgba(255,222,150,${0.12 + 0.8 * o})`); for (const d of [-1, 1]) { const w = lerp(30, 7, o), x0 = 292 + d * 30; shape([[x0, 98], [x0 - d * w, 98 + 5 * o], [x0 - d * w, 206 + 8 * o], [x0, 206]]); g.closePath(); fill('#5a4230'); ink(WOOD, 1, 1.4); for (const q of [0.2, 0.8]) seg(x0, 98 + 108 * q, x0 - d * w, 98 + 108 * q + 4 * o, WARM, 0.9, 2); }
      haze(262, 222, 130 * o + 1, 40 * o + 1, 1.2 * o); for (const [a, b, r] of [[86, 238, 10], [146, 236, 9], [198, 212, 8]]) rock(a, b, r, r, '#39415e'); const T = (t) => [lerp(8, 262, t), 252 - t * 42 + Math.sin(t * 13) * 7]; const [x, y] = T(ease(k)); prints((t) => { const [a, b] = T(ease(k) * t); return [a, b + 6]; }, 1, WARM, 1, 0.05); one(x, y - 4, LAMP, 9, 1, now); core(x, y - 4, 9, 0.4 + 0.6 * k);
    },
    tent({ s, now }) {
      const H = 184, v = ramp(s, 1.4, 5.6); land(H, 1); tent(204, 236, 1.7, 0.35 + 0.65 * v); haze(204, 226, 190 * v + 1, 70 * v + 1, 0.8 * v); smoke(60, 176, 260, 30, now, 0.4, 3); tufts(H + 14, 80, now, 70);
      // 旧帐棚被夜风吹得发抖，里面的光还亮着，一句一句说给外头的人听
      one(218, 222, PETER, 11, 0.9 + 0.1 * Math.sin(now * 3), now); [[60, 246], [92, 258], [306, 258], [344, 246], [130, 262]].forEach(([a, b], n) => { words(214, 222, a, b - 6, v, now + n * 0.3, WARM, { n: 8, bend: -30, r: 2.3 }); one(a, b, LAMP, 8, 0.45 + 0.55 * v, now + n); core(a, b, 8, v); }); for (let n = 0; n < 12; n++) { const [u, w] = RND[n + 44], q = (now * 0.4 + w) % 1; g.beginPath(); g.moveTo(L + q * (R - L), 110 + u * 90); g.quadraticCurveTo(L + q * (R - L) + 24, 104 + u * 90, L + q * (R - L) + 54, 110 + u * 90); ink(PALE, 0.4 * Math.sin(Math.PI * q), 1.2); }
    },
    fold({ s, now }) {
      const H = 184, k = ramp(s, 0.6, 3.4), up = ramp(s, 2.6, 5.4), v = ramp(s, 4.4, 7.2); land(H, 1); god(140, 34, 210, now, 0.5 + 0.5 * up);
      // 帐棚一点点放下，叠平在地上；里头那点光往上去了；留下的一卷字，人围着，还在念
      if (k < 0.97) at(140, 238, 0, () => { g.scale(1, 1 - 0.9 * k); fade(1 - ramp(k, 0.75, 0.97), () => tent(0, 0, 1.5, 1 - k)); }); fade(ramp(k, 0.7, 1), () => { P.cloth(140, 246, 1.7, '#5a4032', CLAY); for (const d of [0, 5, 10]) seg(74 + d, 258 + d * 0.4, 196 + d, 252 + d * 0.5, WOOD, 1, 3); }); const y = lerp(224, 44, up); for (let n = 1; n < 9; n++) { const q = Math.max(0, up - n * 0.05); if (up > 0.02 && up < 1) { ell(140 + Math.sin(n * 2) * 3, lerp(224, 44, q), 2, 2); fill(`rgba(${WARM},${0.8 * (1 - n / 9)})`); } } one(140, y, PETER, 10, 1 - 0.5 * ramp(up, 0.9, 1), now);
      sheet(292, 244, 58, 38, 1); haze(292, 226, 90 * v + 1, 56 * v + 1, 1.1 * v); [[236, 236], [250, 258], [338, 238], [346, 260], [292, 264]].forEach(([a, b], n) => { one(a, b, LAMP, 7.5, 0.5 + 0.5 * v, now + n); core(a, b, 7.5, v); words(292, 222, a, b - 6, v, now + n, WARM, { n: 5, bend: -12, r: 2 }); });
    },
    mount({ s, now }) {
      const v = ramp(s, 2, 6.2); sky(1); day(0.35 * v); mount(v); god(196, 96, 240 * v + 1, now, 0.85 * v);
      // 山顶上，他忽然亮得像白昼；三个人伏在坡上，是亲眼看见的
      haze(196, 100, 60 + 80 * v, 50 + 60 * v, 0.6 + v, '255,244,220'); jesus(196, 100, now, 1, 9 + 5 * v); for (let n = 0; n < 40; n++) { const [u, w, z] = RND[n + 11], q = (now * 0.2 + z) % 1, a = u * TAU, d = 20 + q * (60 + w * 60); ell(196 + Math.cos(a) * d, 100 + Math.sin(a) * d * 0.8, 1.7, 1.7); fill(`rgba(255,236,190,${v * Math.sin(Math.PI * q)})`); } [[126, 178, PETER], [172, 160, '150,196,240'], [250, 172, '214,150,170']].forEach(([a, b, c], n) => one(a, b + 5 * v, c, 9, 0.75 + 0.25 * v, now + n));
    },
    voice({ s, now }) {
      const v = ramp(s, 0.6, 3), w = ramp(s, 2.6, 6); sky(1); day(0.35); 
      // 一团发亮的云罩下来，声音像光的雨，从云里落到他身上，也落到三个人耳边
      mount(0.8); for (let n = 0; n < 26; n++) { const [u, w, z] = RND[n + 90], x = 200 + (u - 0.5) * 460 + Math.sin(now * 0.3 + n) * 8, y = lerp(-70, 44, v) + w * 52; haze(x, y, 90 + z * 50, 20 + z * 12, 0.75, '255,232,180'); }  jesus(196, 100, now, 1, 13);
      words(196, 46, 196, 86, w, now, WARM, { n: 14, bend: 0, r: 2.6, loose: 14 }); [[126, 182, PETER], [172, 164, '150,196,240'], [250, 176, '214,150,170']].forEach(([a, b, c], n) => { words(196 + (a - 196) * 0.4, 62, a, b - 9, w, now + n * 0.3, WARM, { n: 11, bend: 0, r: 2.3, loose: 6 }); haze(a, b, 34 * w + 1, 28 * w + 1, w); one(a, b, c, 9, 0.7 + 0.3 * w, now + n); });
    },
    lamp({ s, now }) {
      const k = ramp(s, 1, 4.4); g.fillStyle = '#060814'; g.fillRect(L, -400, R - L, 1200); const r = 40 + 210 * k;
      // 很黑的一间旧屋子；只有一盏小灯，照到哪，哪里的墙、水罐和人就看得见
      const q = g.createRadialGradient(200, 158, 0, 200, 158, r); q.addColorStop(0, 'rgba(255,214,140,0.62)'); q.addColorStop(0.4, 'rgba(214,150,90,0.26)'); q.addColorStop(1, 'rgba(214,150,90,0)'); for (let a = 0; a < 7; a++) for (let n = 0; n < 24; n++) { const [u, w] = RND[a * 24 + n], x = -40 + n * 34 - 90 + (a % 2) * 16 + u * 9, y = 40 + a * 24, m = cl((r - Math.hypot(x + 15 - 200, y + 10 - 158)) / 90); if (m > 0.02) block(x, y + w * 3, 24 + u * 9, 22, { seed: a * 5 + n, a: 0.75 * m }); } g.fillStyle = q; g.fillRect(200 - r, 158 - r, r * 2, r * 2); g.fillStyle = 'rgba(20,16,26,0.9)'; g.fillRect(L, 208, R - L, 500); seg(200 - r * 0.9, 208, 200 + r * 0.9, 208, STONE, 0.6, 1.1); { const f = g.createRadialGradient(200, 208, 0, 200, 208, r); f.addColorStop(0, 'rgba(255,214,140,0.4)'); f.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = f; g.fillRect(200 - r, 208, r * 2, 90); }
      seg(200, 214, 200, 170, WOOD, 1, 5); seg(182, 216, 218, 216, WOOD, 1, 4); lamp(200, 164, now, 1, 1.9); fade(ramp(s, 2.4, 4), () => { jar(80, 226, 40, 1); jar(108, 232, 28, 1); }); [[136, 236], [170, 250], [236, 250], [270, 236], [310, 246]].forEach(([a, b], n) => { const m = ramp(s, 1.8 + n * 0.5, 3.2 + n * 0.5); one(a, b, LAMP, 8, 0.22 + 0.78 * m, now + n); core(a, b, 8, m); });
    },
    star({ s, now }) {
      const H = 190, v = cl((s - 0.2) / 7); sky(1); { const q = g.createLinearGradient(0, H, 0, H - 60 - 130 * v); q.addColorStop(0, `rgba(255,196,130,${0.75 * v})`); q.addColorStop(1, 'rgba(255,196,130,0)'); g.fillStyle = q; g.fillRect(L, H - 200, R - L, 200); } far(H, 1); ground(H); const y = lerp(196, 84, ease(cl(v * 1.4))), a = cl((190 - y) / 12);
      // 灯还点着，天边先升起一颗很亮的星；接着每个人里面也亮起一颗
      haze(262, y, 60 * a + 1, 56 * a + 1, 1.3 * a, '236,240,255'); fade(a, () => { for (let n = 0; n < 4; n++) { const t = (n * Math.PI) / 4, l = n % 2 ? 9 : 19 + Math.sin(now * 2) * 2; seg(262 - Math.cos(t) * l, y - Math.sin(t) * l, 262 + Math.cos(t) * l, y + Math.sin(t) * l, '244,246,255', 0.9, 1.5); } light(262, y, 6, '250,250,255', 1); }); lamp(60, 226, now, 1 - 0.3 * v, 1.3); box(42, 234, 36, 7, '#5a4230', WOOD, 1, 1); seg(60, 241, 60, 262, WOOD, 1, 5); village(110, H + 6, 0.36, 0.4, now, 0.3);
      [[120, 232], [158, 250], [200, 232], [242, 250], [286, 232], [326, 250]].forEach(([p, q], n) => { const m = ramp(s, 3.4 + n * 0.4, 5 + n * 0.4); one(p, q, LAMP, 9.5, 0.45 + 0.35 * m, now + n); core(p, q, 9.5, m); if (m > 0) { haze(p, q, 34 * m, 28 * m, m); light(p, q, 5 * m, '244,246,255', 1); } });
    },
    sail({ s, now }) {
      const k = cl((s + 0.6) / 8.2), w = ramp(s, 0.2, 2.4), Y = 196; sky(0.9); god(30, 40, 230, now, 1); water(0, 3, 0.15, Y); 
      // 船自己不走；风从光那边来，鼓满了帆，船就带着几位先知往前去，话一路落到岸上
      for (let n = 0; n < 26; n++) { const [u, z] = RND[n + 60], q = (now * 0.24 + z) % 1, x = lerp(-60, 460, q), y = 60 + u * 120; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 14, y - 5, x + 28, y + 5, x + 44, y); ink(WARM, 0.8 * w * Math.sin(Math.PI * q), 1.6); } const x = lerp(70, 226, ease(k)); boat(x, Y + 12, 1.9, now, w); for (const [d, e] of [[-26, 0], [-6, 1], [16, 0]]) one(x + d, Y - 6 + e, SEER, 7.5, 1, now + d); water(4, 8, 0.15, Y); shape([[R, 190], [420, 186, 350, 206], [318, 222, 324, 244], [334, 280, 330, 700], [R, 700]]); g.closePath(); fill('#26304e'); ink(STONE, 0.9, 1.4); const v = ramp(s, 3.4, 6.6); [[352, 226], [380, 238], [350, 254]].forEach(([a, b], n) => { one(a, b, LAMP, 7.5, 0.5 + 0.5 * v, now + n); core(a, b, 7.5, v); words(x + 24, Y - 14, a, b - 6, v, now + n * 0.3, WARM, { n: 9, bend: -30, r: 2.4 }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
