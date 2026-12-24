// 《罗马书》第 12 章的画面：活的祭物；许多肢体一个身体（画成一座房子的各样材料）；同喜乐同哭泣；炭火和一碗饭；用善胜过恶。
// 光色照第 9 章：众人 蓝白，被上帝改变的 暖金，上帝 金光，仇敌与恶 红（不画脸，只是暗红的光和散开的烟）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { oliveProps } from './romans-11.js';
import { BRONZE, CLAY, DOTS, FAIR, INK, LEAF, POTS, RED, TILE, WARM, romanProps, scatter } from './romans-9.js';

export const BEATS = [
  { at: '当作活的祭物', set: 'altar', dur: 7.5, p: {} },
  { at: '不要照这个世代的样子', set: 'stream', dur: 7.5, p: {} },
  { at: '不要把自己看得太高', set: 'measure', dur: 7.5, p: {} },
  { at: '一个身体上有许多肢体', set: 'build', dur: 6, p: { up: 0 } },
  { at: '我们这许多人在基督里', set: 'build', dur: 8, p: { up: 1 } },
  { at: '各有不同的恩赐', set: 'gifts', dur: 7.5, p: {} },
  { at: '劝勉的，就专心劝勉', set: 'gifts2', dur: 7.5, p: {} },
  { at: '紧紧抓住善', set: 'cling', dur: 7, p: {} },
  { at: '彼此争着先敬重对方', set: 'door', dur: 7.5, p: {} },
  { at: '灵里火热', set: 'boil', dur: 7, p: {} },
  { at: '在患难中忍耐', set: 'gale', dur: 7.5, p: {} },
  { at: '客人要尽力款待', set: 'guest', dur: 7.5, p: {} },
  { at: '要祝福那些迫害你们的人', set: 'bless', dur: 7.5, p: {} },
  { at: '与喜乐的人一同喜乐', set: 'both', dur: 9, p: {} },
  { at: '倒要和卑微的人来往', set: 'low', dur: 7, p: {} },
  { at: '不要以恶报恶', set: 'lay', dur: 7.5, p: {} },
  { at: '不要自己报仇', set: 'sword', dur: 7.5, p: {} },
  { at: '你的仇敌若是饿了', set: 'feed', dur: 7.5, p: {} },
  { at: '把炭火堆在他的头上', set: 'coals', dur: 7, p: {} },
  { at: '用善胜过恶', set: 'over', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), build: { up: 0 } };

const FAR = scatter(18, L, R, 234, 262, 77, 30).filter(([x]) => x < -10 || x > 410);
const SHOAL = scatter(44, -160, 560, 128, 236, 41, 25);

const sets = (K0) => {
  const K1 = romanProps(K0), K = { ...K1, ...oliveProps(K1) }, { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, poly, box, bowl, lamp, table, altar, rays, flow, house, tileHouse, walk, turned, round, crowd, room, scroll, torch, fire, sack, jar, door } = K;
  const far = (now, a = 0.5) => crowd(FAR, now, { a, r: 4.2 });
  const turn = (x, y, q, r = 6.6, c = LAMP, to = WARM) => { if (q > 0) haze(x, y, r * 5.5, 0.8 * q); light(x, y, r, c, 1 - q); light(x, y, r * 1.08, to, q); };
  const print = (x0, y0, x1, y1, k, c = LAMP, a = 0.6) => { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 12)); for (let m = 0; m < n * k; m++) { ell(lerp(x0, x1, m / n), lerp(y0, y1, m / n) + (m % 2) * 4, 2.3, 1.2); fill(`rgba(${c},${a})`); } };
  const smoke = (x, y, now, a, { n = 9, w = 60, h = 90, c = '120,60,56' } = {}) => { for (let m = 0; m < n; m++) { const t = (((now * 0.09 + DOTS[m][0]) % 1) + 1) % 1; haze(x + (DOTS[m][1] - 0.5) * w * (1 + t) + Math.sin(t * 5 + m) * 8, y - t * h, 18 + t * 30, a * (1 - t) * Math.min(1, t * 5), c); } };
  /** 墙上垂挂的花串：两头钉着，中间垂下来 */
  const wreath = (x, y, r, a = 1) => fade(a, () => { for (let n = 0; n < 34; n++) { const u = n / 33 * 2 - 1, X = x + u * r, Y = y + 16 * (1 - u * u); K.leaf(X, Y, u * -0.6 + (n % 2 ? 0.8 : 2.3), 0.72, LEAF); if (n % 5 === 2) { ell(X, Y + 2, 2.6, 2.6); fill('#d0808e'); } } for (const e of [-1, 1]) { ell(x + e * r, y, 2, 2); fill(`rgba(${CLAY},1)`); seg(x + e * r, y, x + e * (r + 3), y + 22, LEAF, 0.9, 1.6); } });
  return {
    altar({ s, now }) {
      const H = 212, k = ramp(s, 0.4, 2.8), w = ramp(s, 3.4, 7); scene(H, 1, 0.5); haze(118, 10, 150, 0.9 * k); flow((t) => [lerp(118, 172, t) + Math.sin(t * 7) * 8, lerp(-20, 218, t)], now, { k, n: 14, a: 1 - 0.7 * w }); altar(92, H, 86, 66, now, 0.55); // 祭坛上没有牲口；他自己来了，亮起来，又带着这份光走回日子里去：田、井、家
      const x = w > 0 ? lerp(172, 344, w) : lerp(300, 172, ramp(s, 0, 2)), y = 232; print(172, 242, x, 242, w > 0 ? 1 : 0, '255,226,158', 0.9); tileHouse(372, H, 54, 44, 0.3 + 0.7 * w); for (let n = 0; n < 14; n++) K.wheat(206 + n * 7, H + 8 + (n % 3) * 3, 26, now, 0.5 + 0.5 * ramp(w, n * 0.05, n * 0.05 + 0.2)); turn(x, y - walk(now, w < 1), ramp(s, 1.8, 3.2), 8); far(now);
    },
    stream({ s, now }) {
      sky(0.8); g.fillStyle = '#101a34'; g.fillRect(L, 112, R - L, 400); hills(114, L, R, 0.7); for (let n = 0; n < 8; n++) { g.beginPath(); for (let x = L; x <= R; x += 14) { const y = 126 + n * 17 + Math.sin(x * 0.024 + n + now * 0.7) * 4; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(PALE, 0.28, 1); } const k = ramp(s, 1.6, 3.6), m = ramp(s, 3, 7); // 大家都顺着一个方向漂；有一个从里头亮起来，掉过头，自己往另一边走
      SHOAL.forEach(([x, y, t], n) => { const X = ((((x + now * 26) + 160) % 720) + 720) % 720 - 160; if (Math.abs(y - 182) < 11 && Math.abs(X - 210) < 160 && m > 0) return; light(X, y + Math.sin(now + t) * 2, 5.4, LAMP, 0.75); for (let j = 1; j < 4; j++) { ell(X - j * 8, y, 1.4, 1); fill(`rgba(${LAMP},${0.4 - j * 0.1})`); } }); const x = lerp(260, 108, m); haze(x, 182, 50 + 60 * k, 0.9 * k); turn(x + (1 - k) * 20 * ramp(s, 0, 1.6), 182, k, 9); for (let j = 1; j < 9 * m; j++) { ell(x + j * 13, 182 + Math.sin(j) * 2, 2, 1.5); fill(`rgba(255,226,158,${0.9 - j * 0.09})`); }
    },
    measure({ s, now }) {
      const H = 214; scene(H, 0.7, 0.3); table(200, H, 360, 36); haze(200, -20, 210, 0.7); const V = [[52, 40, 'cook', 0.86], [118, 78, 'jar', 0.8], [184, 30, 'cook', 0.86], [248, 60, 'jug', 0.86], [330, 92, 'jar', 0.8]]; // 大大小小的量器，各按自己的分量装满；那一只想垫高的，自己下来站平
      V.forEach(([x, h, P, f], n) => { const q = ramp(s, 1.6 + n * 0.5, 3.4 + n * 0.5), lift = n === 2 ? 1 - ramp(s, 0.6, 2.4) : 0; if (n === 2) for (let m = 0; m < 3; m++) { const u = lift, dx = lerp([-44, 48, 34][m], 0, u), r = lerp([0.1, -0.12, 0.2][m], 0, u); at(x + dx * (1 - u), H - 9 - m * 13 * u, r, () => box(-20, -5, 40, 12, '#3a2c28', CLAY, u, 1.2)); } const y = H - 3 - lift * 39; flow((t) => [lerp(200, x, t), lerp(-30, y - h, t * t)], now, { k: q, n: 8, sp: 0.35, ph: n * 0.2 }); turned(x, y, h, POTS[P], { full: q * f + 0.14 * q, glow: 0.6 * q, bands: n % 2 ? [[0.5, 2]] : [] }); }); far(now);
    },
    build({ s, now, p }) {
      const H = 226, u = p.up; sky(1); hills(H - 6, L, R, 0.5); ground(H, 0.5); const T = (n) => ease(cl(u * 1.9 - n * 0.06)); haze(200, 160, 200, 0.75 * ramp(u, 0.7, 1)); // 石头、木梁、砖、瓦、门、灯，样样不同，用处也不同；合在一起，才是一座房子
      const put = (n, x0, y0, r0, x1, y1, f) => { const t = T(n), c = u > 0 ? 1 : ramp(s, n * 0.42, n * 0.42 + 0.7); if (u <= 0 && c > 0 && c < 1) haze(x0, y0 - 24, 70, 0.8 * Math.sin(Math.PI * c)); if (c <= 0) return; g.globalAlpha = c; at(lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(Math.PI * t) * 30 - (1 - c) * 20, r0 * (1 - t), f); g.globalAlpha = 1; };
      for (let n = 0; n < 4; n++) put(n, [24, 62, 30, 76][n], [H + 22, H + 26, H + 4, H + 6][n], [0.1, -0.08, 0.05, -0.12][n], 118 + n * 55, H - 7, () => { poly([[-27, 8], [-28, -5], [-20, -8], [21, -8], [28, -4], [27, 8]], '#33416b', PALE, 1, 1.5); }); // 墙脚石
      put(4, 130, H + 14, 0, 130, H - 15, () => { for (let r = 0; r < 6; r++) for (let m = 0; m < 4; m++) if (r * 4 + m < 24) box(-36 + m * 18 + (r % 2) * 2, -12 - r * 13, 17, 12, '#4a3a3e', CLAY, 0.95, 1); }); put(5, 326, H + 20, 0, 262, H - 15, () => { for (let r = 0; r < 6; r++) for (let m = 0; m < 5; m++) { if (r > 1 && r < 5 && (m === 2 || m === 1)) continue; box(-46 + m * 18 + (r % 2) * 2, -12 - r * 13, 17, 12, '#4a3a3e', CLAY, 0.95, 1); } }); // 两面砖墙
      put(6, 214, H + 22, Math.PI / 2, 188, H - 15, () => { box(-18, -76, 36, 76, '#5a3d26', CLAY, 1, 1.5); for (const x of [-6, 6]) seg(x, -74, x, -2, CLAY, 0.6, 1); for (const y of [-58, -20]) seg(-17, y, 17, y, CLAY, 0.8, 1.8); }); // 门
      put(7, 196, H - 6, -0.05, 200, H - 98, () => { box(-116, -6, 232, 12, '#4a3428', CLAY, 1, 1.6); for (let n = 0; n < 5; n++) seg(-100 + n * 46, -1, -74 + n * 46, 1, CLAY, 0.45, 0.9); }); // 大梁
      put(8, 372, H - 4, 0, 200, H - 104, () => { const w = lerp(26, 124, T(8)), h = lerp(26, 18, T(8)); poly([[-w, 0], [-w * 0.91, -h], [w * 0.91, -h], [w, 0]], TILE, CLAY, 1, 1.6); g.beginPath(); for (let n = 1; n < 14; n++) { const q = n / 14; g.moveTo(lerp(-w * 0.91, w * 0.91, q), -h); g.lineTo(lerp(-w, w, q), 0); } for (const v of [0.33, 0.66]) { const q = lerp(w, w * 0.91, v); g.moveTo(-q, -h * v); g.lineTo(q, -h * v); } ink(CLAY, 0.6, 1); }); // 屋瓦
      const lt = ramp(u, 0.75, 1); put(9, 282, H + 30, 0, 256, H - 34, () => { if (lt > 0) haze(-6, -10, 80, lt, '244,190,110'); lamp(2, 0, 0.72, now, 0.15 + 0.85 * lt); }); [[60, 246], [340, 246], [374, 238], [28, 238]].forEach(([x, y], n) => turn(x, y, lt * (u > 0.7 ? 1 : 0), 6)); far(now);
    },
    gifts({ s, now }) {
      const H = 236, a = ramp(s, 0.3, 1.8), b = ramp(s, 2, 3.8), c = ramp(s, 3.8, 6); scene(H, 0.7, 0.3); room(200, H, 356, 168, { now, lit: 0.5 }); for (const x of [142, 262]) seg(x, H - 140, x, H, CLAY, 0.3, 1.2); // 三个人做三样事：一个站着说话，一个端水洗脚，一个摊开书卷教人
      haze(56, 184, 60, 0.9 * a); turn(54, 184, a, 8); [[96, 224], [118, 212], [74, 228]].forEach(([x, y], n) => { flow((t) => [lerp(60, x, t), lerp(188, y - 6, t)], now, { k: a, n: 4, sp: 0.4, ph: n * 0.3 }); light(x, y, 5.6, LAMP, 0.55 + 0.45 * a); });
      haze(200, 214, 60, 0.8 * b); bowl(204, H - 4, 24, '120,170,236', 1); at(178, H - 44, -0.7 * b, () => turned(0, 14, 34, POTS.jug, {})); if (b > 0.5) flow((t) => [lerp(190, 202, t), lerp(H - 52, H - 22, t * t)], now, { k: 1, n: 6, sp: 0.9, c: '170,206,250', r: 1.8 }); turn(168, 224, b, 7.4); light(238, 222, 6, LAMP, 1); poly([[222, H - 4], [250, H - 6], [252, H], [224, H + 1]], '#8a8fae', LAMP, 1, 1);
      haze(316, 184, 70, 0.8 * c); scroll(318, 178, 62, 44, 0.1 + 0.9 * c, 1); turn(278, 196, c, 7.6); [[300, 224], [326, 214], [350, 226]].forEach(([x, y]) => light(x, y, 5.6, LAMP, 0.55 + 0.45 * c)); far(now);
    },
    gifts2({ s, now }) {
      sky(1); hills(176, L, R, 0.7); ground(178, 0.4); const T = [0, 1.7, 3.4, 5].map((t) => ramp(s, t + 0.2, t + 1.7)); poly([[L, 330], [L, 158], [-20, 152], [120, 156], [240, 150], [R, 156], [R, 330]], '#17213f', PALE, 0.6, 1.1); poly([[L, 330], [L, 248], [R, 248], [R, 330]], '#121b36', PALE, 0.5, 1); const V = (X, Y, ox, oy, f) => at(X, Y, 0, () => { g.scale(1.75, 1.75); g.translate(-ox, -oy); f(); }); // 扶起一个走不动的；把饼分出去；提着灯走在前头；给躺着的人送水
      V(100, 146, 46, 212, () => { haze(48, 206, 34, 0.8 * T[0]); light(36, 210 + 6 * (1 - T[0]), 6.4, LAMP, 0.4 + 0.6 * T[0]); turn(56, 206, T[0], 7); flow((t) => [lerp(54, 38, t), 200 - Math.sin(Math.PI * t) * 8], now, { k: T[0], n: 4, sp: 0.5 }); });
      V(292, 150, 134, 214, () => { K.basket(126, 212, 20); for (const [x, y] of [[-9, 0], [6, 1], [-1, -7]]) round(126 + x, 200 + y, 0.8); turn(102, 206, T[1], 7); [[150, 214, 0], [166, 202, 1]].forEach(([x, y, n]) => { light(x + 10, y, 6, LAMP, 1); fade(T[1], () => round(lerp(128, x, T[1]), lerp(200, y + 6, T[1]) - Math.sin(Math.PI * T[1]) * 14, 0.8)); }); });
      V(112, 240, 234, 240, () => { const x = lerp(214, 262, T[2]); torch(x + 12, 232, 0.85, now, 0.25 + 0.75 * T[2]); turn(x, 232, T[2], 7.4); [22, 42, 62].forEach((d, n) => light(x - d, 236 + (n % 2) * 5 - walk(now + n, T[2] > 0 && T[2] < 1), 6, LAMP, 0.6 + 0.4 * T[2])); });
      V(316, 242, 342, 224, () => { box(318, 200, 66, 6, '#5a4030', CLAY, 1, 1.2); for (const e of [322, 380]) seg(e, 206, e, 216, CLAY, 1, 2.6); box(320, 196, 62, 4, '#6a5668', FAIR, 0.8, 0.9); light(352, 188, 5.6, LAMP, 0.45 + 0.55 * T[3]); bowl(lerp(318, 330, T[3]), 226, 11, '150,190,246', 1, T[3]); turn(306, 214, T[3], 7); });
    },
    cling({ s, now }) {
      const H = 224, k = ramp(s, 0.4, 3); sky(0.7); ground(H, 0.4); for (let n = 0; n < 20; n++) { const [u, v] = DOTS[n], t = (((now * 0.12 + u) % 1) + 1) % 1; haze(lerp(-260, 200, t), 70 + v * 150, 26 + t * 26, 0.5 * Math.sin(Math.PI * t) * k, '150,60,52'); } for (let n = 0; n < 12; n++) { const y = 60 + n * 14, x = (((now * 90 + n * 71) % 300) + 300) % 300 - 90; seg(x, y, x + 34, y + 2, RED, 0.4 * k, 1.2); } // 暗红的风一阵阵刮来，他紧紧靠住那棵深深扎在地里、发着光的树
      haze(262, 130, 170, 0.6 + 0.3 * k); K.olive(262, H + 14, 1.12, now, { glow: 0.22 + 0.2 * k, c: '206,206,136' }); const x = lerp(110, 218, k) - Math.sin(now * 4) * 1.4 * k; print(110, H + 12, x - 6, H + 12, k); turn(x, H - 12, ramp(s, 2.6, 4.4), 8.4); [[288, 240], [316, 232], [350, 244]].forEach(([a, b]) => light(a, b, 6, WARM, 1)); far(now, 0.4);
    },
    door({ s, now }) {
      const H = 216, o = ramp(s, 4.6, 7); scene(H, 1, 0.5); box(118, 78, 164, H - 78, '#1b2747', PALE, 1, 1.7); box(110, 69, 180, 10, '#2a3966', PALE, 1, 1.3); g.beginPath(); for (let r = 1; r < 7; r++) { g.moveTo(118, 78 + r * 20); g.lineTo(282, 78 + r * 20); } ink(PALE, 0.18, 0.9); door(200, H, 66, 100, { open: 1, glow: 0.95 }); haze(200, H, 110, 0.6); // 两个人在门口，你退一步让我先，我退一步让你先；最后一起进去
      const b = Math.sin(s * 1.9) * (1 - o), xa = lerp(150 - Math.max(0, b) * 38, 206, o), xb = lerp(250 + Math.max(0, -b) * 38, 232, o); for (const [x, e, on, y] of [[xa, 1, b > 0.2, lerp(234, H - 16, o)], [xb, -1, b < -0.2, lerp(234, 236, o)]]) { if (on && o < 0.1) for (let n = 0; n < 5; n++) { ell(x + e * (16 + n * 9), y + 2, 2.4 - n * 0.2, 1.8); fill(`rgba(255,226,158,${0.95 - n * 0.12})`); } haze(x, y, 44, 0.5 + 0.4 * o); light(x, y - Math.abs(Math.sin(s * 4)) * (1 - o), e > 0 ? lerp(8.4, 6.4, o) : 8.4, o > 0.6 ? WARM : LAMP, 1); } [[60, 240, 1], [90, 248, 2], [318, 246, 3], [350, 238, 4]].forEach(([x, yy]) => light(x, yy, 5.8, LAMP, 0.8)); far(now);
    },
    boil({ s, now }) {
      const H = 228, k = ramp(s, 0.4, 4.6); g.fillStyle = '#1a1a2c'; g.fillRect(L, -400, R - L, H + 400); ground(H, 0.5); haze(200, 180, 190, 0.35 + 0.6 * k, '244,150,76'); fire(200, H - 4, 1 + 0.9 * k, now, 0.4 + 0.6 * k); for (const [x, r] of [[-40, 0.12], [-14, -0.1], [16, 0.08], [42, -0.14]]) at(200 + x, H + 3, r, () => { g.beginPath(); g.roundRect(-22, -4, 44, 8, 3); fill('#4a3224'); ink(CLAY, 1, 1.2); }); for (const e of [-1, 1]) seg(200 + e * 70, H + 4, 200 + e * 46, 142, PALE, 1, 4); // 柴一根根添上去，锅里的水从不动到翻滚
      turned(200, 190, 92, [0.4, 0.56, 0.66, 0.7, 0.68, 0.6, 0.52, 0.5, 0.56], { f: '#4a3a3a', c: BRONZE }); ell(200, 98, 48, 11); fill('#2a4a78'); ink(LAMP, 0.9, 1.4); for (let n = 0; n < 16; n++) { const [u, v] = DOTS[n], t = (((now * (0.6 + v * 0.5) + u) % 1) + 1) % 1, x = 200 + (u - 0.5) * 80; ring(x, 98 - Math.sin(t * Math.PI) * 9 * k, 2 + 4 * t, LAMP, k * (1 - t), 1.3); } for (let n = 0; n < 12; n++) { const [u, v] = DOTS[n + 20], t = (((now * 0.22 + v) % 1) + 1) % 1; haze(200 + (u - 0.5) * 60 + Math.sin(t * 5 + n) * 10, 92 - t * 100, 10 + t * 20, 0.5 * k * (1 - t), LAMP); } const x = lerp(330, 284, ramp(s, 0, 1.6)); turn(x, 220 - walk(now, s < 1.6), k, 8); K.bundle(336, 236, 0.9); K.bundle(66, 236, 0.9); 
    },
    gale({ s, now }) {
      const H = 214, k = ramp(s, 0.4, 2.4), d = ramp(s, 3, 6.6); sky(0.4); ground(H, 0.4); K.wind(0.9 * k * (1 - 0.35 * d)); house(200, H, 116, 86, 0.6 + 0.4 * d); haze(200, H - 30, 130, 0.55 + 0.35 * d); flow((t) => [200 + Math.sin(t * 9) * 12, lerp(H - 96, -60, t)], now, { k: d, n: 18, sp: 0.15, r: 2.3 }); haze(200, -20, 170, 0.8 * d); for (const [x, h] of [[64, 74], [336, 66]]) { const b = 12 * k + Math.sin(now * 3 + x) * 4 * k; g.beginPath(); g.moveTo(x, H + 8); g.quadraticCurveTo(x, H - h * 0.5, x - b * 1.6, H - h); ink(CLAY, 1, 3); for (let n = 0; n < 16; n++) K.leaf(x - b * 1.6 + (DOTS[n][0] - 0.3) * -44, H - h + (DOTS[n][1] - 0.5) * 34, Math.PI + 0.2 + Math.sin(now * 4 + n) * 0.2, 0.9, LEAF); } // 外头风再大，屋里那盏灯没有灭，祷告一直往上走
      [[176, 234], [200, 240], [226, 234]].forEach(([x, y]) => light(x, y, 6.4, WARM, 1)); far(now, 0.35);
    },
    guest({ s, now }) {
      const H = 226, k = ramp(s, 0.2, 2.8), t = ramp(s, 3, 6.4); scene(H, 1, 0.5); room(250, H, 230, 136, { now, lit: 0.7 }); g.fillStyle = `rgba(250,196,110,${0.8})`; box(126, H - 74, 20, 74, `rgba(250,196,110,0.85)`, CLAY, 1, 1.6); haze(136, H - 30, 90, 0.7); const x = lerp(-10, 176, k); print(-20, 240, Math.min(x, 122), 238, 1); // 赶夜路的人到了门口；桌上添了碗，添了饼，还给他铺好了席子
      if (x < 160) K.bundle(x - 18, 236, 0.6); light(x, 226 - walk(now, k < 1), 7.4, LAMP, 1); haze(x, 226, 40, 0.6 * t); table(252, H - 26, 104, 26); lamp(290, H - 29, 0.6, now); fade(ramp(s, 3, 4), () => bowl(222, H - 29, 13, '230,180,110', 1)); fade(ramp(s, 3.8, 4.8), () => { round(248, H - 28, 0.95); round(264, H - 28, 0.95); }); fade(ramp(s, 4.8, 6), () => { box(306, H - 5, 50, 6, '#6a5668', FAIR, 1, 1.1); for (let n = 1; n < 6; n++) seg(306 + n * 8, H - 5, 306 + n * 8, H + 1, FAIR, 0.5, 0.8); }); [[208, 218], [296, 216], [324, 212]].forEach(([a, b]) => light(a, b, 6.4, WARM, 1)); K.moon(48, 40, 0.8, 0);
    },
    bless({ s, now }) {
      const H = 206, r = ramp(s, 0.2, 2), k = ramp(s, 2.4, 6); scene(H, 0.7, 0.5); haze(330, 200, 150, 0.7 * r * (1 - 0.6 * k), RED); [[290, 226], [316, 240], [340, 222], [366, 238], [392, 226]].forEach(([x, y], n) => { haze(x, y, 34, 0.6 * (1 - k), RED); haze(x, y, 34, 0.7 * k); light(x, y, 7, RED, 1); }); for (let n = 0; n < 9; n++) { const [u, v] = DOTS[n], t = (((now * 0.42 + u) % 1) + 1) % 1, a = r * (1 - 0.75 * k); if (a > 0.05) poly([[-7, 1], [-5, -5], [3, -6], [8, 0], [2, 6]].map(([a1, b1]) => [lerp(300, 128, t) + a1, lerp(216, 232, t) - Math.sin(Math.PI * t) * (44 + v * 30) + b1]), '#6a4a4c', '240,160,140', a, 1.3); } // 那边扔过来的是石头，这边送回去的是祝福
      [[72, 232], [98, 220], [104, 244], [46, 242], [40, 224]].forEach(([x, y], n) => { light(x, y, 7, WARM, 1); flow((t) => [lerp(x + 10, 296 + n * 22, t), lerp(y, 226, t) - Math.sin(Math.PI * t) * (90 + n * 14)], now, { k, n: 8, sp: 0.22, ph: n * 0.19, r: 2.4 }); }); house(-70, H, 70, 54, 0.6); tileHouse(480, H, 70, 50, 0.2); far(now, 0.35);
    },
    both({ s, now }) {
      const H = 216, j = ramp(s, 0.2, 1.4), m = ramp(s, 3.4, 5.2), w = ramp(s, 5.6, 8); scene(H, 1, 0.4); for (const x of [104, 296]) { box(x - 82, 92, 164, H - 92, '#1e2440', CLAY, 1, 1.7); box(x - 90, 82, 180, 11, '#2d3558', CLAY, 1, 1.3); } haze(104, 170, 120, 0.8 * j * (1 - 0.55 * m)); wreath(104, 108, 56); table(104, H - 22, 90, 22); K.turned(88, H - 25, 24, POTS.jug); round(116, H - 25, 1); K.grapes(136, H - 42, 0.8); [[44, 206], [64, 190], [146, 190], [166, 206], [104, 176]].forEach(([x, y], n) => light(x, y - Math.abs(Math.sin(now * 3 + n)) * 5 * j, 6.4, WARM, 1)); // 先到这家，跟他们一起欢喜；再到隔壁，挨着他们坐下，一起落泪
      haze(296, 180, 100, 0.35 * m, '120,150,220'); box(280, H - 30, 34, 30, '#2d3558', PALE, 0.9, 1.2); lamp(299, H - 30, 0.7, now, 0); box(232, H - 5, 34, 5, '#6a6e8c', LAMP, 0.9, 1); box(234, H - 9, 30, 4, '#5c607e', LAMP, 0.8, 0.9); [[246, 204], [346, 204], [330, 188]].forEach(([x, y], n) => { light(x, y, 6.2, LAMP, 0.6); const t = (((now * 0.4 + n * 0.37) % 1) + 1) % 1; ell(x + (n % 2 ? 4 : -4), y + 7 + t * 18, 1.5, 2.6); fill(`rgba(176,206,250,${0.95 * (1 - t)})`); }); const f = (t) => t < 0.5 ? [lerp(84, 196, t * 2), lerp(206, 240, Math.sin(t * Math.PI))] : [lerp(196, 266, t * 2 - 1), lerp(240, 206, ease(t * 2 - 1))], [x, y] = f(m); print(110, 248, Math.min(270, x + 14), 248, m); haze(x, y, 44, 0.8, m < 0.5 ? GOLD : '150,180,240'); light(x, y - (m < 0.05 ? Math.abs(Math.sin(now * 3)) * 5 : 0), 8.2, m > 0.9 ? LAMP : WARM, 1); for (let n = 0; n < 3; n++) { const t = (((now * 0.4 + n / 3) % 1) + 1) % 1; ell(x + 3 - n * 3, y + 9 + t * 18, 1.5, 2.6); fill(`rgba(176,206,250,${w * (1 - t)})`); } far(now, 0.4);
    },
    low({ s, now }) {
      const H = 224, k = ramp(s, 0.6, 5); scene(H, 1, 0.5); for (let n = 0; n < 6; n++) box(262 + n * 20, 104 + (5 - n) * 20, R, 400, '#22305a', PALE, 0.95, 1.3); K.stoa(470, 104, 200, 96, 6, 0.9); box(372, 60, 8, 46, '#33416b', LAMP, 1, 1.2); // 从高处的台阶一级级走下来，坐到地上那一圈人中间
      const u = k * 7.6, i = Math.floor(u), v = ease(u - i), P = (n) => [n < 6 ? 384 - n * 20 : lerp(262, 178, Math.min(1, (n - 6) / 1.6)), n < 6 ? 96 + n * 20 : 230], a = P(i), b = P(Math.min(7.6, i + 1)), x = lerp(a[0], b[0], v), y = lerp(a[1], b[1], v) - Math.sin(Math.PI * v) * 5, q = ramp(k, 0.86, 1); fire(140, 238, 0.6, now, 0.9); haze(140, 226, 110, 0.4 + 0.4 * q); [[84, 230], [106, 246], [146, 252], [100, 214], [176, 214]].forEach(([c, d]) => turn(c, d, q, 6.2)); K.bundle(58, 246, 0.8); bowl(120, 226, 9, '230,180,110', 1); haze(x, y, 44, 0.6); light(x, y, 7.8, WARM, 1); far(now);
    },
    lay({ s, now }) {
      const H = 208, k = ramp(s, 0.2, 1.4), q = ramp(s, 1.8, 3.2), w = ramp(s, 3.4, 7); scene(H, 1, 0.6); house(24, H, 70, 56, 0.4 + 0.5 * w); tileHouse(376, H, 74, 52, 0.4 + 0.5 * w); // 石头扔到脚边，他没有扔回去，把它放下，一块接一块，铺成两家中间的路
      const N = 9, X = (n) => 112 + n * 22, Y = (n) => 238 + Math.sin(n * 1.7) * 4; for (let n = 0; n < N; n++) { const t = n === 0 ? q : ramp(w, n / N - 0.06, n / N + 0.06); if (t > 0) { const x = lerp(n ? X(n) - 26 : 130, X(n), t), y = lerp(222, Y(n), t); poly([[-10, 2], [-8, -4], [2, -6], [10, -3], [9, 4], [-2, 6]].map(([a, b]) => [x + a, y + b]), '#3a4774', LAMP, 1, 1.3); } } if (q <= 0) { const x = lerp(300, 130, k), y = lerp(200, 222, k) - Math.sin(Math.PI * k) * 60; for (let j = 1; j < 5; j++) { ell(x + j * 9, y - j * 2, 3 - j * 0.4, 2); fill(`rgba(${RED},${(1 - k) * 0.6})`); } poly([[-10, 2], [-8, -4], [2, -6], [10, -3], [9, 4], [-2, 6]].map(([a, b]) => [x + a, y + b]), '#3a2a30', RED, 1, 1.4); }
      const x = lerp(100, 282, w); haze(x, 224, 46, 0.8); light(x, 224 - walk(now, w > 0 && w < 1), 8, WARM, 1); const r = ramp(s, 5.4, 7.2); haze(322, 224, 46, 0.7 * (1 - r), RED); haze(322, 224, 46, 0.8 * r); light(322, 224, 7.6, RED, 1 - r); light(322, 224, 7.8, WARM, r); far(now);
    },
    sword({ s, now }) {
      const H = 210, k = ramp(s, 1, 3.4), g1 = ramp(s, 2.6, 6); sky(0.9); poly([[L, 260], [L, 190], [120, 176], [210, 120], [270, 66], [318, 86], [372, 140], [460, 180], [R, 196], [R, 260]], '#1a2546', PALE, 0.8, 1.5); for (let n = 0; n < 9; n++) { const [u, v] = DOTS[n]; haze(270 + (u - 0.5) * 150, 40 + v * 40 + Math.sin(now * 0.4 + n) * 5, 40, 0.75 * g1, n % 3 ? '150,60,50' : '238,140,80'); } ground(H, 0.5); // 刀搁在地上，他空着身子往家走；那笔账留在远处的山上，不归他管
      at(150, 238, 0.06, () => { poly([[0, -5.5], [16, -4.6], [40, -6], [50, -4], [62, 0], [50, 4], [40, 6], [16, 4.6], [0, 5.5]], '#5b6484', LAMP, 1, 1.4); seg(4, 0, 54, 0, LAMP, 0.6, 1); g.beginPath(); g.roundRect(-7, -8, 7, 16, 3); fill('#6a4a30'); ink(CLAY, 1, 1.1); g.beginPath(); g.roundRect(-28, -4, 23, 8, 3); fill('#5a3d26'); ink(CLAY, 1, 1.2); ell(-31, 0, 5, 5); fill('#8a6a3a'); ink(GOLD, 1, 1.1); }); const x = lerp(146, 50, k), y = lerp(214, 226, k); print(140, 226, x + 8, 236, k); haze(x, y, 46, 0.4 + 0.4 * k); turn(x, y - walk(now, k > 0 && k < 1), ramp(s, 2, 4), 8); house(14, H, 60, 50, 0.3 + 0.7 * g1); house(-66, H, 60, 44, 0.4); far(now, 0.4);
    },
    feed({ s, now }) {
      const H = 222, a = ramp(s, 0.4, 2.8), b = ramp(s, 2.8, 5.4); scene(H, 0.9, 0.5); haze(280, 222, 100, 0.7 * (1 - 0.4 * b), RED); light(304, 224, 9, RED, 1); smoke(286, 214, now, 0.4 * (1 - b)); // 坐在对面的是仇敌；先端来吃的，再倒水给他喝
      const x = lerp(20, 150, a); print(10, 246, x, 246, 1); light(x, 226 - walk(now, a < 1), 8, WARM, 1); haze(x, 226, 50, 0.7); const bx = lerp(x + 24, 200, ramp(s, 2, 3.4)); bowl(bx, 242, 20, '236,188,120', 1); for (let n = 0; n < 4; n++) { const t = (((now * 0.25 + n / 4) % 1) + 1) % 1; haze(bx + Math.sin(t * 5 + n) * 4, 224 - t * 34, 8 + t * 8, 0.35 * (1 - t), FAIR); } round(bx + 28, 244, 0.95, a); const p = ramp(s, 3.2, 4.4), jx = lerp(120, 236, p); at(jx, 192, 1.05 * ramp(s, 4, 5), () => turned(0, 22, 44, POTS.jug, {})); turned(262, 240, 24, POTS.cook, { f: '#4a5a7a', c: LAMP, a: p, full: 0 }); if (b > 0.5) flow((t) => [lerp(254, 262, t), lerp(180, 214, t * t)], now, { k: 1, n: 7, sp: 1, c: '170,206,250', r: 2 }); far(now, 0.4);
    },
    coals({ s, now }) {
      const H = 228, k = ramp(s, 0.4, 3.2); g.fillStyle = '#17172a'; g.fillRect(L, -400, R - L, H + 400); ground(H, 0.5); haze(140, 170, 180, 0.35 + 0.6 * k, '244,130,66'); for (const e of [-1, 0, 1]) seg(140 + e * 40, 190, 140 + e * 52, H + 6, BRONZE, 1, 4); g.beginPath(); g.moveTo(70, 160); g.quadraticCurveTo(84, 204, 140, 206); g.quadraticCurveTo(196, 204, 210, 160); g.closePath(); fill('#4a3428'); ink(BRONZE, 1, 2); ell(140, 160, 70, 17); fill('#1c1016'); ink(BRONZE, 1, 1.8); // 只有一盆炭火，和一碗饭
      const C = []; for (let r = 0; r < 3; r++) for (let n = 0; n < 6 - r * 2; n++) C.push([140 - (5 - r * 2) * 10 + n * 20 + (DOTS[n + r * 9][1] - 0.5) * 9, 160 - r * 13 - DOTS[n + r * 9][0] * 7, DOTS[n + r * 9][2], r]); C.forEach(([x, y, z], n) => { const q = ramp(s, 0.3 + (n % 8) * 0.3, 1.8 + (n % 8) * 0.3), h = q * (0.7 + 0.3 * Math.sin(now * 2 + n * 1.7)); const ro = z * 5, co = Math.cos(ro), si = Math.sin(ro); poly([[-13, 3], [-11, -5], [-2, -8], [9, -6], [14, 1], [6, 8], [-6, 7]].map(([a, b]) => [x + a * co * 0.95 - b * si * 0.8, y + a * si * 0.55 + b * co]), `rgb(${Math.round(lerp(34, 66, h))},${Math.round(lerp(30, 36, h))},${Math.round(lerp(38, 36, h))})`, q > 0.5 ? '255,150,70' : '90,80,90', 0.95, 1.4); path([[x - 7, y + 1], [x - 1, y - 2], [x + 3, y + 2], [x + 9, y]]); ink('255,190,96', h, 2.2); }); for (let n = 0; n < 6; n++) K.flame(96 + n * 17, 152 - (2.5 - Math.abs(n - 2.5)) * 9, (9 + (n % 3) * 5) * k, 4.5, now * 4 + n * 1.7, n % 2 ? '250,190,96' : '240,120,60', 0.8); for (let n = 0; n < 12; n++) { const [u, v] = DOTS[n], t = (((now * 0.3 + v) % 1) + 1) % 1; ell(140 + (u - 0.5) * 90 + Math.sin(t * 6 + n) * 6, 130 - t * 110, 1.5, 1.5); fill(`rgba(255,190,110,${k * (1 - t)})`); }
      bowl(294, H - 2, 40, '240,206,150', 1); for (let n = 0; n < 22; n++) { const [u, v] = DOTS[n + 30]; ell(294 + (u - 0.5) * 54, H - 32 - v * 9 * (1 - Math.abs(u - 0.5) * 1.6), 3.4, 2.2, u * 3); fill('#e6c792'); ink('140,100,60', 0.6, 0.6); } haze(294, H - 40, 70, 0.5); for (let n = 0; n < 5; n++) { const t = (((now * 0.2 + n / 5) % 1) + 1) % 1; haze(294 + Math.sin(t * 5 + n * 2) * 8, H - 42 - t * 50, 9 + t * 12, 0.4 * (1 - t), FAIR); }
    },
    over({ s, now }) {
      const k = ramp(s, 1, 7.2), H = 214; sky(0.7); hills(H - 4, L, R, 0.6); ground(H, 0.4); [[40, 46, 38], [100, 50, 46], [166, 44, 34], [230, 50, 44], [292, 46, 36], [352, 50, 42], [-30, 50, 40], [424, 50, 40]].forEach(([x, w, h], n) => house(x, H, w, h, ramp(k, Math.abs(x - 100) / 380, Math.abs(x - 100) / 380 + 0.2))); for (let n = 0; n < 30; n++) { const [u, v] = DOTS[n], x = lerp(-120, 520, u), d = Math.abs(x - 100), a = 1 - ramp(k, d / 420, d / 420 + 0.24); haze(x + Math.sin(now * 0.3 + n) * 10, 90 + v * 130, 56, 0.75 * a, '122,44,44'); } haze(100, 226, lerp(60, 420, k), 0.95); light(100, 228, 10, GOLD, 1); // 一盏小灯守着，暗红的烟一层层退开，灯光一家一家推过去
      [[60, 240], [140, 244], [184, 236], [226, 246], [270, 236], [316, 244], [360, 236]].forEach(([x, y]) => { const d = Math.abs(x - 100) / 380; turn(x, y, ramp(k, d + 0.05, d + 0.25), 6.4, '190,110,110'); });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
