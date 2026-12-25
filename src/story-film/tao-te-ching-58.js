// 《道德经》第 58 章的画面：树下歇着的王和敞着门的村子；高台上盯着每一家的王；退了大水以后长出来的苗；装满东西、船底在漏的船；一明一暗、看不到头的山路；慢慢歪掉的屋子；放坏了的桃子；雾里绕圈的脚印；大家靠着坐的方石头；收进鞘里的剑；直直流着、不漫出岸的水；照着夜路的月亮。没有情节，只画经文说的关系。
// 和第 1 到 29 章同一套说法：圣人 = 金光点，百姓 = 蓝白光点；王 = 紫光点加平板垂珠的冠；往哪里看 = 从光点照出去的一小片光（第 17 章）；祸 = 红（第 9、13 章），福 = 金。
// 这一章自己的说法：祸福轮着来 = 一明一暗的山路；歪不歪 = 旁边挂着的一根直线。共用的布景在第 54 章。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, KING, LEAF, RED, WARM, props } from './tao-te-ching-54.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '政治宽厚、看着糊里糊涂', set: 'dull', dur: 7.5, p: {} },
  { at: '政治精明、事事苛察', set: 'pry', dur: 7.5, p: {} },
  { at: '福气就靠在它旁边', set: 'flood', dur: 8.5, p: {} },
  { at: '灾祸就藏在它里面', set: 'boat', dur: 8, p: {} },
  { at: '谁知道它们的尽头在哪里', set: 'ridge', dur: 8, p: {} },
  { at: '正的又会变成邪的', set: 'lean', dur: 8, p: {} },
  { at: '好的又会变成坏的', set: 'peach', dur: 8, p: {} },
  { at: '人对这一点的迷惑', set: 'loop', dur: 8.5, p: {} },
  { at: '方正却不割伤人', set: 'block', dur: 7.5, p: {} },
  { at: '有棱角却不划伤人', set: 'sheath', dur: 7.5, p: {} },
  { at: '直率却不放肆', set: 'ditch', dur: 7.5, p: {} },
  { at: '明亮却不刺眼', set: 'night', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const HOMES = [[64, 212, 1], [142, 204, 0.9], [262, 204, 0.9], [338, 212, 1], [100, 256, 1.1], [304, 256, 1.1]];
const SPROUT = (() => { const q = seeded(5801), out = []; for (let r = 0; r < 4; r++) for (let x = L; x < R; x += 20) out.push([x + q() * 9 + (r % 2) * 10, 178 + r * 27 + q() * 6, q(), 0.8 + r * 0.16]); return out; })();
const MIST = (() => { const q = seeded(5807); return Array.from({ length: 26 }, () => [L + q() * (R - L), 110 + q() * 150, 40 + q() * 40, q() * TAU]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { thatch, rammed } = taoFolk(K);
  const { haze, ground, tufts, dashed, fade, man, sage, shape, box, house, sides, tree, gaze, pot, stalk } = props(K);
  const foot = (x, y, z, rot, a = 1) => at(x, y, rot, () => { for (const [dx, rx, ry] of [[2, 4 * z, 2.1 * z], [-4.6 * z, 2.1 * z, 1.7 * z]]) { ell(dx, 0, rx, ry); fill(`rgba(8,11,26,${a})`); ink(CLAY, 0.85 * a, 0.9); } });
  /** 王：紫光，上方隔开一点浮着一道窄金圈 */
  const king = (x, y, r = 9) => { haze(x, y, r * 4, 0.4, KING); light(x, y, r, KING, 1); ell(x, y - r * 1.95, r * 0.95, r * 0.27); ink(WARM, 1, 1.8); };
  const base = (H, half, y = H + 30) => { sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 10, 290, half); sides(y, 1.2); };

  return {
    // 王在大树下歇着，看着懒洋洋的；家家开着门，人在外面慢慢走
    dull({ s, now, half }) {
      const H = 118, k = ramp(s, 0.4, 5); sky(1); hills(H, L, R, 1); ground(H); tufts(H + 10, 290, half); tree(200, 178, 1.5, now); haze(200, 160, 170, 0.4 + 0.2 * k, GOLD, 1.5); shape([[164, 186], [174, 174], [226, 174], [236, 186]], '#4a3b2c', WARM, 0.9, 1.2); king(200, 166 + Math.sin(now * 1.1) * 1.5, 10);
      HOMES.forEach(([x, y, z], n) => { house(x, y, z, 0.35 + 0.65 * ramp(s, n * 0.3, 2 + n * 0.3)); haze(x, y - 16, 40, 0.45 * k); pot(x + 34 * z, y + 4, 20, 1); }); for (const [x, y, z] of [[-70, 210, 1.1], [-200, 230, 1.2], [470, 210, 1.1], [600, 230, 1.2]]) house(x, y, z, 1);
      [[64, 60, 236], [142, 176, 226], [262, 232, 232], [338, 352, 238], [100, 158, 274], [304, 252, 272]].forEach(([x0, x1, y], n) => { const q = ramp(s, 0.6 + n * 0.4, 3.4 + n * 0.4); man(lerp(x0 + 8, x1, q) + Math.sin(now * 0.8 + n) * 3, lerp(y - 28, y, q), 7, q); });
    },
    // 王站到高台上，一道道目光盯着每一家；灯暗了，人躲到屋后，东西也藏起来
    pry({ s, now, half }) {
      const H = 118, k = ramp(s, 1.6, 5.4); sky(1); hills(H, L, R, 1); ground(H); tufts(H + 10, 290, half); rammed(200, 186, 134, 176, 160, { step: 9 }); rammed(200, 134, 83, 132, 118, { step: 9 }); box(138, 74, 124, 9, '#6d5348', CLAY, 1, 1.4); const up = ramp(s, 0, 1.4); king(200, lerp(164, 60, up), 11); for (const e of [-1, 1]) box(200 + e * 48 - 2.5, 26, 5, 48, '#5a4238', CLAY, 1, 1.1); thatch(134, 266, 160, 240, 29, 4);
      HOMES.forEach(([x, y, z], n) => { const hit = ramp(s, 1.6 + n * 0.55, 2.4 + n * 0.55), a = Math.atan2(y - 24 - 60, x - 200); { const d = Math.hypot(x - 200, y - 84), p = [200 + Math.cos(a) * 15, 60 + Math.sin(a) * 15], q = [200 + Math.cos(a) * d * hit, 60 + Math.sin(a) * d * hit]; if (hit > 0.15) { seg(...p, ...q, KING, 0.9, 1.4); haze(...q, 26, 0.55 * hit, KING); } } house(x, y, z, 1 - 0.92 * hit); const e = x < 200 ? -1 : 1, px = lerp(x - e * 30, x + e * 42 * z, hit), py = y - 5; man(px, py, 7, 1 - 0.45 * hit); if (hit > 0.5) { ell(px + e * 17, py + 6, 11, 3.6); fill('#0a0f20'); ink(CLAY, 0.9, 1); pot(px + e * 17, py + 7, 16, 0.4); ell(px + e * 17, py + 8, 11, 3); fill('#3a3048'); } }); for (const [x, y, z] of [[-70, 210, 1.1], [-200, 230, 1.2], [470, 210, 1.1], [600, 230, 1.2]]) house(x, y, z, 1 - 0.9 * k);
    },
    // 大水盖过了田；水退了，留下一层肥泥，苗长得又密又壮
    flood({ s, now, half }) {
      const H = 132, rise = ramp(s, 0, 1.8), down = 1 - rise + ramp(s, 2.7, 4.8), up = (o) => ramp(s, 3.8 + o * 1.4, 6.4 + o * 1.4); sky(1); hills(H, L, R, 1); ground(H, 0.8, '#2c2230'); for (let n = 0; n < 6; n++) seg(L, 164 + n * 22, R, 166 + n * 22, CLAY, 0.4, 1); for (const [x, y, z] of [[-100, 158, 1], [60, 154, 0.8], [336, 154, 0.8], [500, 158, 1]]) house(x, y, z, 0.1 + 0.9 * ramp(s, 5, 7.6));
      haze(200, 220, 230, 0.45 * ramp(s, 4.6, 8), GOLD, 1.6); for (const [x, y, o, z] of SPROUT) { const q = Math.max(up(o), 0.42 * (1 - ramp(s, 1.6, 1.9))); if (q < 0.02 || Math.abs(x - 200) > half + 14) continue; at(x, y, Math.sin(now * 1.2 + x) * 0.05, () => { g.scale(z * q, z * q); for (const [dx, h] of [[-11, 15], [-5, 23], [1, 26], [7, 21], [12, 13]]) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(dx * 0.3, -h * 0.8, dx, -h); ink(LEAF, 1, 2); } }); }
      if (down < 0.99) { const y = lerp(142, 320, down); g.beginPath(); for (let x = L; x <= R; x += 9) g.lineTo(x, y + Math.sin(x * 0.05 + now * 3) * 5); g.lineTo(R, 600); g.lineTo(L, 600); g.closePath(); fill('rgba(62,92,134,0.94)'); for (let n = 0; n < 9; n++) { const pts = []; for (let x = L; x <= R; x += 9) pts.push([x, y + n * 17 + Math.sin(x * 0.05 + now * 3 + n) * 5]); path(pts); ink(LAMP, n ? 0.45 : 1, n ? 1.2 : 2.2); } for (const [x, o, r] of [[90, 0, 0.3], [250, 2, -0.4], [330, 4, 0.2]]) at(x + Math.sin(now + o) * 14, y + 16 + o * 9 + Math.sin(now * 2 + o) * 4, r, () => { g.beginPath(); g.roundRect(-26, -5, 52, 10, 4); fill('#4b3831'); ink(CLAY, 1, 1.3); }); }
    },
    // 满满一船好东西；船底有个小洞，水悄悄进来，船往下沉
    boat({ s, now, half }) {
      const Y = 158, k = ramp(s, 1.6, 7.4), sink = 26 * k; sky(1); hills(Y - 14, L, R, 1); { const q = g.createLinearGradient(0, Y, 0, 300); q.addColorStop(0, '#24528e'); q.addColorStop(1, '#0d1c3c'); g.fillStyle = q; g.fillRect(L, Y, R - L, 600); }
      haze(200, 110, 140, 0.6 * (1 - 0.6 * k)); at(200, Y + sink + Math.sin(now * 1.4) * 1.4, Math.sin(now) * 0.012 + 0.05 * k, () => {
        for (const [x, y, h] of [[-84, -4, 46], [-42, -4, 52], [2, -4, 54], [46, -4, 52], [86, -4, 46], [-62, -40, 40], [-20, -44, 42], [24, -44, 42], [64, -40, 40], [0, -78, 34]]) pot(x, y, h, 1); man(-118, -22, 9);
        const hull = () => { g.beginPath(); g.moveTo(-160, -26); g.quadraticCurveTo(-126, 56, -76, 62); g.lineTo(80, 62); g.quadraticCurveTo(130, 56, 164, -26); g.quadraticCurveTo(0, 6, -160, -26); g.closePath(); }; hull(); fill('#2a2030'); g.save(); g.clip(); { const top = lerp(62, 14, k); g.beginPath(); for (let x = -170; x <= 170; x += 10) g.lineTo(x, top + Math.sin(x * 0.08 + now * 3) * 2); g.lineTo(170, 90); g.lineTo(-170, 90); g.closePath(); fill('#3f79bd'); ink(LAMP, 0.9, 1.4); } g.restore(); hull(); ink(CLAY, 1, 6); hull(); ink('90,62,56', 1, 3);
        box(20, 57, 13, 10, '#5a96da'); for (let n = 0; n < 7; n++) { const u = (now * 0.8 + n / 7) % 1; ell(26 + Math.sin(n * 5) * 12 * u, 62 - u * 34, 3.4 * (1 - u * 0.5), 3.4 * (1 - u * 0.5)); fill(`rgba(222,238,255,${1 - u})`); } ring(26, 62, 17, RED, 0.9 * ramp(s, 0.8, 2), 2.2); });
      for (let n = 0; n < 11; n++) { const y = Y + n * 12, pts = []; for (let x = L; x <= R; x += 12) pts.push([x, y + Math.sin(x * 0.04 + now * 1.6 + n) * 2.4]); path(pts); ink(LAMP, n ? 0.2 : 0.95, n ? 0.9 : 1.6); }
    },
    // 山路一上一下，高处亮、低处暗，走不到头
    ridge({ s, now, half }) {
      const go = s * 44, Y = (x) => { const t = x + go; return 164 - 34 * Math.sin(t * 0.0262) - 17 * Math.sin(t * 0.0141 + 1) - 12 * Math.sin(t * 0.061 + 2) - 3 * Math.sin(t * 0.17); }, bright = (x) => ramp(212 - Y(x), 0, 92); sky(1); const pts = []; for (let x = L; x <= R; x += 5) pts.push([x, Y(x)]); const x0 = Math.max(L, 200 - half - 60), x1 = Math.min(R, 200 + half + 60);
      for (let x = Math.ceil((x0 + go - 40) / 20) * 20 - go; x < x1 + 40; x += 20) { const b = bright(x); haze(x, Y(x), 58, 0.34 * ramp(b, 0.6, 1)); haze(x, Y(x), 58, 0.36 * ramp(1 - b, 0.6, 1), RED); }
      path(pts); g.lineTo(R, 600); g.lineTo(L, 600); g.closePath(); fill('#16203f'); for (let n = 1; n < 7; n++) { path(pts.map(([x, y]) => [x, y + n * 13 + n * n])); ink(PALE, 0.34 - n * 0.045, 0.9); }
      for (let x = x0; x < x1; x += 8) { const b = bright(x + 4), c = `${Math.round(lerp(196, 255, b))},${Math.round(lerp(72, 226, b))},${Math.round(lerp(72, 158, b))}`; seg(x, Y(x), x + 8.4, Y(x + 8), c, 1, 5); } for (let n = 1; n < 9; n++) { const x = 200 - n * 17 - (go % 17); if (x > x0) foot(x, Y(x) + 9 + (n % 2) * 5, 0.9, Math.atan2(Y(x + 4) - Y(x - 4), 8), 0.9); } man(200, Y(200) - 13, 10);
      for (const e of [-1, 1]) for (let n = 0; n < 5; n++) haze(200 + e * Math.min(half, 420) + e * (n * 12 - 10), 80 + n * 46, 80, 0.22, '92,106,150'); 
    },
    // 盖得端端正正的屋子，一年年过去，慢慢歪了
    lean({ s, now, half }) {
      const H = 224, k = ramp(s, 1.2, 7), a = 0.21 * k; base(H, half, H + 14); haze(200, 150, 160, 0.45 * (1 - 0.7 * k)); const sk = (f) => { g.save(); g.translate(200, H); g.transform(1, 0, a * 1.6, 1, 0, 0); f(); g.restore(); };
      sk(() => { box(-86, -96, 172, 96, '#46383a', CLAY, 1, 1.7); for (let n = 1; n < 9; n++) seg(-85, -n * 10.6, 85, -n * 10.6 + 0.8, CLAY, 0.24, 0.8); for (const x of [-86, -30, 30, 86]) box(x - 6, -98, 12, 98, '#5a4238', CLAY, 1, 1.4); box(-24, -66, 48, 66, `rgba(255,220,146,${0.8 - 0.6 * k})`, GOLD, 1, 1.3); seg(0, -66, 0, 0, '90,62,56', 1, 2.4); for (const x of [-58, 58]) { shape([[x - 11, -46], [x - 13, -58], [x - 3, -65], [x + 10, -61], [x + 12, -49], [x + 1, -43]], `rgba(255,220,146,${0.8 - 0.6 * k})`, GOLD, 1, 1.2); } at(0, -96, -0.07 * k, () => { thatch(-122, 122, -68, 68, 0, -58); if (k > 0.4) for (const [x, y] of [[36, -34], [-52, -26]]) { ell(x, y, 13 * k, 7 * k, 0.4); fill('#070b18'); ink(CLAY, 0.8, 1.1); } }); if (k > 0.3) { path([[62, -96], [52, -80], [66, -66], [50, -44], [60, -30]].map(([x, y]) => [x - 16, y])); ink('8,10,22', 1, 3); } });
      seg(56, 48, 56, H - 14, WARM, 1, 1.6); shape([[50, H - 20], [62, H - 20], [56, H - 3]], '#6d5348', WARM, 1, 1.2); seg(34, 48, 78, 48, CLAY, 1, 4); seg(34, 48, 34, H, CLAY, 1, 4); // 一根直直垂下来的线，比着看
      for (let n = 0; n < 5; n++) { const q = cl((s - 3.4 - n * 0.6) / 0.9); if (q > 0) at(lerp(262, 306 + n * 9, q), lerp(110, H + 5 + (n % 3) * 6, q * q), q * 4 + n, () => shape([[-7, -2], [-2, -5], [6, -3], [7, 3], [-4, 4]], '#4d3d40', CLAY, 1, 1.1)); }
    },
    // 一篮新鲜的桃子，放久了，发黑、塌了
    peach({ s, now, half }) {
      const H = 178; base(H, half, H + 30); const k = ramp(s, 1.2, 6.8), mix = (a, b, q) => `rgb(${a.map((v, n) => Math.round(lerp(v, b[n], q))).join()})`; haze(200, 150, 150, 0.6 * (1 - k)); ell(200, 252, 124, 10); fill('rgba(4,8,20,0.5)');
      [[128, 178, 0], [174, 176, 0.3], [222, 176, 0.1], [268, 178, 0.5], [150, 148, 0.6], [198, 142, 0.2], [246, 148, 0.8], [174, 118, 0.4], [222, 118, 0.7], [198, 94, 1]].forEach(([x, y, o], n) => { const q = ramp(s, 1 + o * 3, 4 + o * 3), dy = 20 * q * ((190 - y) / 96); at(x, y + dy, (n % 5) * 0.2 - 0.4, () => { g.scale(1, 1 - 0.22 * q); g.beginPath(); g.moveTo(0, -23); g.bezierCurveTo(18, -34, 34, -14, 26, 6); g.bezierCurveTo(20, 24, 6, 26, 0, 30); g.bezierCurveTo(-6, 26, -20, 24, -26, 6); g.bezierCurveTo(-34, -14, -18, -34, 0, -23); g.closePath(); const c = g.createRadialGradient(-8, -8, 3, 0, 0, 34); c.addColorStop(0, mix([255, 220, 160], [112, 88, 74], q)); c.addColorStop(1, mix([226, 104, 100], [54, 40, 42], q)); g.fillStyle = c; g.fill(); ink(q > 0.5 ? '150,120,104' : WARM, 1, 1.5); g.beginPath(); g.moveTo(0, -23); g.quadraticCurveTo(-9, 2, 0, 28); ink(q > 0.5 ? '30,22,26' : '190,70,76', 0.8, 1.3); if (q > 0.1) { const e = n % 3 ? 1 : -1; path([[4, -16], [15, -19], [24, -8], [21, 5], [13, 1], [9, 10], [3, 2], [7, -7]].map(([a, b]) => [e * (14 + (a - 14) * q), -4 + (b + 4) * q])); g.closePath(); fill(`rgba(104,120,96,${0.75 * q})`); for (const [a, b] of [[-e * 15, -6], [-e * 9, 13]]) { g.beginPath(); g.moveTo(a - 7, b); g.quadraticCurveTo(a, b + 5 * q, a + 8, b - 1); ink('28,20,24', 0.8 * q, 1.2); } } if (q < 0.7) { g.beginPath(); g.moveTo(0, -23); g.quadraticCurveTo(12, -40, 27, -33); g.quadraticCurveTo(18, -22, 0, -23); fill('#3f7a5c'); ink(LEAF, 1, 1.2); } }); });
      const bowl = () => { g.beginPath(); g.moveTo(88, 182); g.quadraticCurveTo(100, 246, 146, 250); g.lineTo(254, 250); g.quadraticCurveTo(300, 246, 312, 182); g.quadraticCurveTo(200, 212, 88, 182); g.closePath(); }; bowl(); fill('#4a382e'); g.save(); bowl(); g.clip(); for (let r = 0; r < 8; r++) for (let n = 0; n < 23; n++) { const x = 86 + n * 10 + (r % 2) * 5, y = 186 + r * 9 + 14 * (1 - ((x - 200) / 112) ** 2); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 4, y - 4, x + 8, y); ink(CLAY, 0.7, 1.3); } g.restore(); bowl(); ink(CLAY, 1, 2);
      for (let n = 0; n < 8; n++) if (k > 0.35) { const t = now * (1.3 + n * 0.16) + n * 2, x = 200 + Math.cos(t) * (60 + n * 9), y = 92 + Math.sin(t * 1.7) * 34; ell(x, y, 3, 2.2); fill(`rgba(24,18,26,${k})`); ink(PALE, 0.9 * k, 0.9); for (const e of [-1, 1]) { ell(x + e * 3, y - 3, 3, 1.4, e * 0.6); ink(LAMP, 0.7 * k, 0.8); } }
    },
    // 大雾里，几个人走来走去，脚印绕成了圈
    loop({ s, now, half }) {
      const H = 110; sky(0.7); hills(H, L, R, 0.8); ground(H); tufts(H + 10, 290, half, 0.25); for (const [cx, cy, rx, ry, n0, o] of [[122, 184, 80, 34, 26, 0], [272, 210, 94, 40, 30, 1.6], [214, 150, 60, 20, 20, 3.4], [-120, 200, 90, 40, 28, 0.7], [540, 196, 100, 40, 30, 2.4]]) { const T = Math.min(s, 8) * 1.15; const P = (t) => [cx + Math.cos(t + o) * rx, cy + Math.sin(t + o) * ry]; for (let n = 0; n < n0; n++) { const t = (n / n0) * TAU; if (t > T) break; const [x, y] = P(t), [xa, ya] = P(t + 0.05), a = Math.atan2(ya - y, xa - x); foot(x - Math.sin(a) * (n % 2 ? 4 : -4), y + Math.cos(a) * (n % 2 ? 3 : -3), 1.1, a); } const [x, y] = P(T); man(x, y - 6, 8.6); }
      for (const [x, y, r, ph] of MIST) if (Math.abs(x - 200) < half + 90) haze(x + Math.sin(now * 0.3 + ph) * 16, y, r * 1.2, 0.36, '138,152,190', 1.9);
    },
    // 四四方方的大石头，大家走过来，放心地靠着它坐
    block({ s, now, half }) {
      const H = 134; base(H, half, H + 32); const k = ramp(s, 3, 6.6); haze(200, 170, 180, 0.3 + 0.4 * k, GOLD, 1.3); shape([[150, 124], [262, 124], [248, 146], [132, 146]], '#5b6892', LAMP, 1, 1.8); shape([[262, 124], [268, 222], [248, 250], [248, 146]], '#2d3757', LAMP, 1, 1.8); shape([[132, 146], [248, 146], [248, 250], [128, 250]], '#3a4670', LAMP, 1, 1.8); for (const [x, y, w] of [[146, 170, 24], [204, 190, 30], [160, 226, 34], [216, 162, 18]]) seg(x, y, x + w, y + 1, PALE, 0.5, 1); for (const q of [[[150, 124], [186, 131], [192, 146]], [[131, 184], [152, 194], [160, 250]], [[248, 196], [228, 208], [214, 250]]]) { path(q); ink(PALE, 0.55, 1.1); } sage(292, 234, 11, now);
      [[116, 206, 0], [108, 242, 1.2], [168, 262, 0.7], [276, 204, 0.4], [60, 224, 1.8], [346, 252, 1.5]].forEach(([x, y, o], n) => { const q = ramp(s, 0.4 + o, 3.4 + o), e = x < 200 ? -1 : 1; man(lerp(x + e * 150, x, q), y + Math.sin(now * 1.6 + n) * 1.2, 8.4); }); 
    },
    // 有刃的剑，慢慢收进鞘里，躲开的人走近了
    sheath({ s, now, half }) {
      const H = 196; base(H, half, H + 24); const k = ramp(s, 1.4, 5), Y = 130, x = lerp(222, 88, k); haze(200, Y, 170, 0.3 + 0.35 * k, GOLD, 1.4);
      at(x, Y, 0, () => { shape([[0, -9], [146, -9], [168, 0], [146, 9], [0, 9]], '#d0a066', WARM, 1, 1.8); seg(0, 0, 156, 0, '109,72,52', 0.9, 1.2); for (let n = 0; n < 3; n++) if (k < 0.7) seg(40 + n * 44, -16 - 3 * Math.sin(now * 3 + n), 50 + n * 44, -24 - 3 * Math.sin(now * 3 + n), WARM, 0.9 * (1 - k), 1.8); });
      box(84, Y - 13, 186, 26, '#33463f', LEAF, 1, 1.8); for (const q of [100, 250]) box(q, Y - 15, 9, 30, '#6d5348', CLAY, 1, 1.3); for (let n = 0; n < 5; n++) shape([[128 + n * 26, Y], [136 + n * 26, Y - 7], [144 + n * 26, Y], [136 + n * 26, Y + 7]], '#4f7a68', LEAF, 1, 1); 
      at(x, Y, 0, () => { g.save(); g.scale(-1, 1); box(-4, -13, 8, 26, '#6d5348', CLAY, 1, 1.5); box(4, -6, 44, 12, '#3a3048', CLAY, 1, 1.5); for (let n = 0; n < 6; n++) seg(9 + n * 7, -6, 13 + n * 7, 6, CLAY, 0.8, 1.2); ell(52, 0, 6, 10); fill('#6d5348'); ink(CLAY, 1, 1.4); g.restore(); }); 
      sage(lerp(160, 34, k), Y - 2 + 26 * Math.sin(k * Math.PI), 10, now); [[110, 232, 0], [150, 250, 0.5], [206, 234, 0.9], [252, 252, 0.3], [296, 232, 1.2]].forEach(([px, py, o], n) => { const q = ramp(s, 3.6 + o, 6 + o), e = px < 200 ? -1 : 1; man(lerp(px + e * 170 * (0.6 + Math.abs(px - 200) / 160), px, q), py + Math.sin(now * 1.7 + n), 8.2); });
    },
    // 水直直地往前流，守在两岸里面，边上的田和人家都好好的
    ditch({ s, now, half }) {
      const H = 104, k = ramp(s, 0.3, 5), w = (y) => 8 + ((y - H) / 186) * 44; sky(1); hills(H, L, R, 1); ground(H); for (let r = 0; r < 5; r++) for (let x = L; x < R; x += 15) { const y = 132 + r * 34; if (Math.abs(x - 200) < w(y) + 26 || Math.abs(x - 200) > half + 14) continue; stalk(x + (r % 2) * 7, y, 16 + r * 4, now, ramp(s, 1.5 + r * 0.7, 3.6 + r * 0.7)); }
      for (const [x, y, z] of [[70, 128, 0.6], [330, 128, 0.6], [22, 128, 0.5], [378, 128, 0.5]]) house(x, y, z, 1); for (const e of [-1, 1]) shape([[200 + e * w(H), H], [200 + e * (w(H) + 7), H], [200 + e * (w(290) + 30), 290], [200 + e * w(290), 290]], '#6d5348', CLAY, 1, 1.4); path([[200 - w(H), H], [200 + w(H), H], [200 + w(290), 290], [200 - w(290), 290]]); g.closePath(); fill('#0f1830');
      const y1 = lerp(H + 2, 290, k); path([[200 - w(H), H], [200 + w(H), H], [200 + w(y1), y1], [200 - w(y1), y1]]); g.closePath(); fill('#3f7cc4'); for (let n = 0; n < 16; n++) { const u = (n / 16 + now * 0.22) % 1, y = H + u * u * 186; if (y > y1 - 3) continue; const q = [-0.6, 0.1, 0.55, -0.2][n % 4] * w(y); const d = 5 + u * 9; g.beginPath(); g.moveTo(200 + q - d, y); g.quadraticCurveTo(200 + q - d / 2, y - 3 - u * 3, 200 + q, y); g.quadraticCurveTo(200 + q + d / 2, y + 3 + u * 3, 200 + q + d, y); ink(LAMP, 0.8, 1.5); } haze(200, 210, 130, 0.35 * k);
      sage(286, 222, 9, now); [[110, 236, 0], [316, 262, 1], [84, 200, 2]].forEach(([x, y, o]) => man(x, y + Math.sin(now * 1.6 + o) * 1.3, 7.6));
    },
    // 月亮升起来，柔柔地照出夜里的路；屋里的人照样睡得香
    night({ s, now, half }) {
      const H = 128, k = ramp(s, 0.4, 5), my = lerp(120, 46, k); sky(1); haze(200, my, 200, 0.5 * k, GOLD, 1.4); moon(200, my, k); hills(H, L, R, 1); ground(H); tufts(H + 10, 290, half, 0.2 + 0.3 * k); const mid = (u) => [200 + Math.sin(u * 5) * 60 * (0.3 + u * 0.7), H + 2 + u * 170], l = [], r = []; for (let u = 0; u <= 1.001; u += 0.05) { const [x, y] = mid(u), w = 3 + u * 22; l.push([x - w, y]); r.unshift([x + w, y]); } path([...l, ...r]); g.closePath(); fill(`rgba(224,204,160,${0.06 + 0.5 * k})`); for (const q of [l, r]) { path(q); ink(WARM, 0.15 + 0.75 * k, 1.3); }
      for (const [x, y, z] of [[70, 186, 1], [330, 178, 1], [44, 250, 1.2], [352, 246, 1.2], [-90, 200, 1.1], [-220, 230, 1.2], [500, 200, 1.1], [620, 230, 1.2]]) { house(x, y, z, 0.05); seg(x - 17 * z, y - 47 * z, x + 17 * z, y - 47 * z, WARM, 0.9 * k, 2.4); } for (let n = 0; n < 4; n++) { const u = 0.94 - n * 0.13 - 0.42 * ramp(s, 1.6, 7.6), [x, y] = mid(Math.max(0.03, u)); man(x, y - 6 + Math.sin(now * 4 + n) * 1.2, 4 + 5 * Math.max(0.05, u)); } 
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
