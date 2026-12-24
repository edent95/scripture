// 《罗马书》第 10 章的画面：有热心却看错方向；不用上天、不用下深渊；凡呼求的都必得救；传好消息的脚步；整天开着的门。
// 光色照第 9 章：保罗 橙，众人 蓝白，摩西 金加杖，上帝与基督 金光（不画样子）；信了的人由蓝白变暖金。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, DOTS, FAIR, INK, PAUL, RED, WARM, romanProps, scatter } from './romans-9.js';

export const BEATS = [
  { at: '我心里所愿的', set: 'pray', dur: 7, p: {} },
  { at: '他们对上帝有热心', set: 'zeal', dur: 7, p: {} },
  { at: '想要立起自己的义', set: 'own', dur: 7.5, p: {} },
  { at: '的终点，好让', set: 'goal', dur: 7, p: {} },
  { at: '做到律法所要求的义', set: 'stairs', dur: 7.5, p: {} },
  { at: '谁要升到天上去呢', set: 'up', dur: 7, p: {} },
  { at: '谁要下到深渊里去呢', set: 'down', dur: 7, p: {} },
  { at: '这话离你很近', set: 'near', dur: 7, p: {} },
  { at: '你若口里承认', set: 'rise', dur: 7.5, p: {} },
  { at: '因为人心里信', set: 'window', dur: 7, p: {} },
  { at: '并没有分别', set: 'same', dur: 7.5, p: {} },
  { at: '凡呼求主名的人', set: 'call', dur: 7.5, p: {} },
  { at: '怎么能呼求他呢', set: 'gap', dur: 7, p: {} },
  { at: '没有被派出去', set: 'sent', dur: 7, p: {} },
  { at: '他们的脚多么美', set: 'steps', dur: 8, p: {} },
  { at: '但不是所有的人都听从', set: 'shut', dur: 7.5, p: {} },
  { at: '信是从听来的', set: 'hear', dur: 7.5, p: {} },
  { at: '传遍了全地', set: 'world', dur: 8, p: {} },
  { at: '难道以色列不知道吗', set: 'jealous', dur: 7, p: {} },
  { at: '没有寻找我的人', set: 'seek', dur: 7.5, p: {} },
  { at: '我整天向一群', set: 'allday', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const FAR = scatter(18, L, R, 234, 262, 57, 30).filter(([x]) => x < -10 || x > 410);
const VALE = scatter(17, -60, 460, 200, 244, 71, 40);

const sets = (K0) => {
  const K = romanProps(K0), { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, poly, box, lamp, table, rays, flow, tileHouse, house, me, walk, turned, tent, round, crowd, slab, scroll, letter, room, voyage, milestone, torch, jar } = K;
  const far = (now, a = 0.5) => crowd(FAR, now, { a, r: 4.2 });
  /** 从上面落到 (x, y) 的一阵光粒 */
  const fall = (x, y, k, now, { top = -20, n = 12, w = 9, sx = x } = {}) => flow((t) => [lerp(sx, x, t) + Math.sin(t * 7 + x) * w, lerp(top, y, t)], now, { k, n, sp: 0.22, ph: (x * 0.013) % 1 });
  const turn = (x, y, q, r = 6.6) => { if (q > 0) haze(x, y, r * 5.5, 0.8 * q); light(x, y, r, LAMP, 1 - q); light(x, y, r * 1.08, WARM, q); };
  return {
    pray({ s, now }) {
      const k = ramp(s, 0.6, 3), d = ramp(s, 2.6, 6); sky(1); K.moon(352, 34, 0.8, 0); hills(200, L, R, 0.7); ground(202, 0.4); for (const [x, y, w, h] of [[246, 214, 40, 32], [288, 208, 36, 38], [330, 216, 42, 30], [372, 208, 36, 40], [420, 214, 40, 34], [470, 210, 40, 40]]) house(x, y, w, h, 0.1 + 0.9 * d); box(20, 134, 118, 88, '#1b2747', PALE, 1, 1.6); box(12, 126, 134, 9, '#2a3966', PALE, 1, 1.3); box(66, 176, 26, 46, INK, CLAY, 1, 1.3); // 他在屋顶上替他们求，光过去落在他们的房子上
      for (const x of [-60, -130]) house(x, 218, 50, 40, 0.3); me(82, 113, 10, now); flow((t) => [lerp(86, 330, t), lerp(104, 176, t) - Math.sin(Math.PI * t) * 110], now, { k, n: 18, sp: 0.15, r: 2.3 }); haze(330, 180, 120, 0.7 * d); crowd([[268, 236, 1], [306, 244, 2], [346, 238, 3], [386, 246, 4]], now, { a: 0.75 });
    },
    zeal({ s, now }) {
      const k = ease(cl(s / 6)); sky(1); haze(346, 142, 210, 0.95); light(346, 142, 16, GOLD, 1); rays(346, 142, 24, 48, now, 0.8); hills(204, 120, R, 0.7); poly([[56, 330], [66, 262], [50, 232], [62, 206], [R, 206], [R, 330]], '#131c38', PALE, 0.9, 1.5); g.fillStyle = 'rgba(3,5,12,0.75)'; g.fillRect(L, 206, 56 - L, 130); // 举着火把拼命跑，跑的却是背着光的那一边，前头是断崖
      [[0, 222], [38, 236], [70, 220], [108, 240], [138, 226], [176, 236]].forEach(([d, y], n) => { const x = lerp(260, 82, k) + d; for (let j = 1; j < 6; j++) seg(x + 6 + j * 8, y - 2 + (j % 3) * 3, x + 11 + j * 8, y - 2 + (j % 3) * 3, LAMP, (0.6 - j * 0.09) * (1 - 0.8 * ramp(s, 5, 6.4)), 1.2); light(x, y - walk(now * 1.5 + n, true, 3), 6.6, LAMP, 1); if (n % 2 === 0) torch(x - 12, y, 0.62, now, 1, n); });
    },
    own({ s, now }) {
      const H = 226, k = cl(s / 6.6); scene(H, 0.9, 0.5); haze(326, 150, 130, 0.95); K.door(326, H, 54, 96, { open: 1, glow: 1 }); poly([[300, H], [352, H], [392, 290], [262, 290]], 'rgba(255,214,140,0.22)'); // 门开着，光铺到脚边；他们背对着门，忙着垒自己的那一座
      const S = [[52, 24], [48, 20], [44, 23], [38, 19], [34, 22], [28, 18], [24, 20]]; let y = H; S.forEach(([w, h], n) => { const t = ease(cl(k * 8 - n)), off = [0, 4, -3, 7, 1, 11, 6][n]; y -= h; if (t <= 0) return; at(112 + off, y + h / 2 - (1 - t) * 34, (n % 2 ? 1 : -1) * 0.025 * n, () => { poly([[-w * 0.82, h / 2], [-w * 0.86, -h * 0.3], [-w * 0.7, -h / 2], [w * 0.74, -h * 0.46], [w * 0.84, -h * 0.1], [w * 0.8, h / 2]], '#2f3c66', PALE, 1, 1.5); seg(-w * 0.5, -h * 0.05, w * 0.1, 0, PALE, 0.35, 0.9); }); });
      crowd([[36, 240, 1], [70, 246, 2], [150, 244, 3], [178, 236, 4], [18, 234, 5]], now, { on: k < 1, r: 6.2 }); far(now);
    },
    goal({ s, now }) {
      sky(1); hills(176, L, R, 0.7); ground(178, 0.4); const f = (t) => [lerp(-40, 330, t) + Math.sin(t * 5.4) * 24, lerp(258, 168, ease(t))], k = ramp(s, 0.2, 5.6), d = ramp(s, 4.4, 6.6); haze(334, 132, 90 + 110 * d, 0.95); K.road(f, (t) => lerp(20, 7, t)); [[0.2, 34], [0.4, 29], [0.58, 24], [0.75, 20]].forEach(([t, h]) => { const [x, y] = f(t); slab(x + 6, y - lerp(20, 8, t), h * 0.86, h * 1.5); }); light(334, 134, 13 + 5 * d, GOLD, 1); rays(334, 134, 26, 50, now, d); // 路边一对对石版，都指向路尽头的那片光
      [0, 0.09, 0.17, 0.26].forEach((o, n) => { const t = cl(k * 0.97 - o * (1 - 0.3 * k)), [x, y] = f(t); turn(x, y - 5 - walk(now + n, k < 1), ramp(t, 0.6, 0.78), lerp(7, 4.8, t)); }); far(now);
    },
    stairs({ s, now }) {
      sky(1); hills(236, L, R, 0.4); const k = cl(s / 7.2), N = 10, at1 = k * 6.4; ground(238, 0.4); for (let n = 0; n < N; n++) { const x = 120 + n * 26, y = 236 - n * 19, on = cl(at1 - n); box(x, y, R - x, 330, '#16213f', PALE, 0.75, 1.3); for (let r = 1; r < 8; r++) { const v = y + r * 19 + ((n * 5) % 7); seg(x + 1, v, x + 25, v, PALE, 0.22, 0.9); } if (on > 0) { seg(x, y, x + 26, y, GOLD, on, 2.6); haze(x + 13, y, 22, 0.5 * on); } } // 律法一条一条，像一级一级的石阶；每一级都要踏到
      const a = Math.floor(at1), q = ease(cl((at1 - a) * 1.6)), X = 107 + (a + q) * 26, Y = 236 - lerp(a - 1, a, q) * 19 - 8 - Math.sin(Math.PI * q) * 10; light(X, a + q < 0.05 ? 229 : Y, 7, LAMP, 1); light(48, 224, 9.5, GOLD, 1); seg(62, 240, 62, 192, CLAY, 1, 2.6); haze(48, 224, 60, 0.4); slab(14, 238, 24, 38); slab(-12, 238, 24, 38);
    },
    up({ s, now }) {
      const H = 232; scene(H, 1, 0.4); const k = ramp(s, 0.2, 4.4), d = ramp(s, 4, 6.4); // 梯子再高也够不到天；那光其实就在梯子脚边
      const A = [150, H], B = [208, 34]; for (const e of [-9, 9]) seg(A[0] + e, A[1], B[0] + e * 0.75, B[1], CLAY, 1, 3); for (let n = 1; n < 19; n++) { const t = n / 19; seg(lerp(A[0], B[0], t) - 9, lerp(A[1], B[1], t), lerp(A[0], B[0], t) + 9, lerp(A[1], B[1], t) - 1, CLAY, 0.95, 2); } for (const e of [-1, 1]) { seg(178, 134, 178 + e * 54, H, CLAY, 0.5, 1.4); }
      light(lerp(A[0], B[0], k * 0.96), lerp(H - 8, B[1] - 4, k * 0.96) + Math.sin(now * 5) * (k < 1 ? 1 : 0), 7, LAMP, 1); haze(272, 214, 40 + 100 * d, 0.5 + 0.5 * d); light(272, 220, 7 + 6 * d, GOLD, 0.6 + 0.4 * d); rays(272, 220, 20, 38, now, d); house(-70, H, 60, 44, 0.4); house(466, H, 60, 44, 0.4); far(now);
    },
    down({ s, now }) {
      sky(1); const k = ramp(s, 0.2, 4.6), d = ramp(s, 4, 6.4); poly([[L, 330], [L, 116], [104, 116], [118, 140], [110, 180], [122, 220], [114, 330]], '#1a2442', PALE, 0.95, 1.6); poly([[R, 330], [R, 116], [222, 116], [210, 144], [220, 184], [208, 224], [214, 330]], '#1a2442', PALE, 0.95, 1.6); { const q = g.createLinearGradient(0, 110, 0, 280); q.addColorStop(0, 'rgba(4,6,14,0.25)'); q.addColorStop(1, 'rgba(2,3,8,1)'); g.fillStyle = q; poly([[104, 116], [118, 140], [110, 180], [122, 220], [114, 330], [214, 330], [208, 224], [220, 184], [210, 144], [222, 116]], q); } for (let n = 0; n < 8; n++) for (const e of [0, 1]) seg(e ? 232 + n * 16 : 92 - n * 16, 134 + ((n * 23) % 90), e ? 246 + n * 16 : 80 - n * 16, 138 + ((n * 23) % 90), PALE, 0.25, 1); // 沿着坑壁凿出来的石级一步步往下走；那光却在坑边上
      const W = [[122, 128], [140, 146], [158, 164], [178, 182], [196, 200], [178, 218], [158, 236]]; W.forEach(([x, y], n) => { poly([[x - 13, y], [x + 13, y], [x + 11, y + 8], [x - 11, y + 8]], '#2f3c66', PALE, 1 - n * 0.09, 1.3); if (n < 5 && n) seg(x - 13, y, x - 13, y - 10, PALE, 0.5, 1); }); const u = k * 6, i = Math.min(5, Math.floor(u)), v = ease(u - i), X = lerp(W[i][0], W[i + 1][0], v), y = lerp(W[i][1], W[i + 1][1], v) - 8 - Math.sin(Math.PI * v) * 5; haze(X, y, 46, 0.4, LAMP); light(X, y, 6.6, LAMP, 1); haze(296, 98, 40 + 100 * d, 0.5 + 0.5 * d); light(296, 102, 7 + 6 * d, GOLD, 0.6 + 0.4 * d); rays(296, 102, 20, 38, now, d); house(30, 116, 44, 36, 0.5); house(-60, 116, 54, 42, 0.4); house(400, 116, 54, 42, 0.4);
    },
    near({ s, now }) {
      const H = 234, k = ramp(s, 0.5, 3), o = ramp(s, 3, 6); scene(H, 0.8, 0.4); room(200, H, 288, 146, { now, lit: 0.6 }); jar(82, H, 36, 0.8); jar(318, H, 30, 0.8); // 不在天上也不在深坑里：就在屋里，在这个人身上，一开口就说出来
      haze(160, 202, 40 + 80 * k, 0.95 * k); light(160, 204, 10, LAMP, 1); light(160, 204, 1 + 6 * k, GOLD, 1); [[222, 214, 1], [250, 202, 2], [276, 218, 3]].forEach(([x, y, t], n) => { flow((u) => [lerp(172, x - 8, u), lerp(202, y, u) + Math.sin(u * 9 + n) * 4], now, { k: o, n: 6, sp: 0.4, ph: n * 0.3, r: 1.9 }); light(x, y, 6.4, LAMP, 1); }); far(now);
    },
    rise({ s, now }) {
      sky(1); const u = ramp(s, 1, 3.4), v = ramp(s, 3.2, 6); ground(222, 0.5); poly([[176, 224], [196, 150], [238, 110], [300, 96], [366, 116], [420, 170], [470, 200], [560, 224]], '#1c2646', PALE, 0.95, 1.6); g.beginPath(); g.moveTo(252, 222); g.lineTo(254, 176); g.quadraticCurveTo(290, 146, 326, 176); g.lineTo(328, 222); g.closePath(); fill('#05070f'); ink(PALE, 0.95, 1.6); poly([[340, 222], [344, 178], [360, 168], [382, 176], [388, 222]], '#33416b', PALE, 1, 1.5); // 凿在石头里的坟：熄了的光圈又亮起来，照到外面
      haze(290, 196, 60 + 110 * u, 0.95 * u); light(290, 198, 12 * u + 0.01, GOLD, u); rays(290, 198, 20, 44, now, u * 0.9); // 这个人心里亮了，开口说给别人听
      haze(116, 214, 56, 0.8 * v); light(116, 216, 9, LAMP, 1); light(116, 216, 0.6 + 6 * v, GOLD, v); flow((t) => [lerp(276, 124, t), lerp(204, 214, t) + Math.sin(t * 8) * 5], now, { k: ramp(s, 2.4, 4), n: 9, sp: 0.25 }); [[30, 226], [54, 240], [84, 246]].forEach(([x, y], n) => { flow((t) => [lerp(108, x + 8, t), lerp(218, y, t)], now, { k: v, n: 4, sp: 0.4, ph: n * 0.3, r: 1.8 }); light(x, y, 5.8, LAMP, 0.6 + 0.4 * v); }); far(now);
    },
    window({ s, now }) {
      const H = 230, k = ramp(s, 0.4, 2.4), o = ramp(s, 2.6, 4.6); scene(H, 1, 0.5); box(110, 92, 180, H - 92, '#1b2747', PALE, 1, 1.8); box(102, 83, 196, 10, '#2a3966', PALE, 1, 1.4); g.beginPath(); for (let r = 1; r < 7; r++) { g.moveTo(110, 92 + r * 20); g.lineTo(290, 92 + r * 20); } ink(PALE, 0.18, 0.9); K.door(140, H, 34, 74, { glow: 0.5 * k }); // 灯先在屋里点着，窗板再打开，光照到街上
      haze(224, 154, 90, 0.35 * k + 0.6 * o); box(190, 122, 70, 60, `rgba(255,206,120,${0.12 + 0.75 * k * (0.35 + 0.65 * o)})`, CLAY, 1, 1.8); if (o > 0.02) { lamp(230, 181, 1, now, k); } const w = 35 * (1 - 0.82 * o); for (const e of [0, 1]) { const x = e ? 260 - w + 32 * o : 190 - 32 * o; box(x, 122 - 3 * o, w + 2, 60 + 6 * o, '#5a3d26', CLAY, 1, 1.5); for (const m of [0.33, 0.66]) seg(x, 122 + 60 * m, x + w, 122 + 60 * m, CLAY, 0.6, 1); }
      for (let n = 0; n < 5; n++) { haze(224 + (n - 2) * 26, 244, 50, 0.4 * o); } [[180, 246], [222, 240], [262, 248], [310, 242], [344, 250]].forEach(([x, y], n) => turn(x, y, ramp(s, 4 + n * 0.3, 5.4 + n * 0.3), 6)); house(-70, H, 80, 56, 0.4); house(470, H, 80, 56, 0.4);
    },
    same({ s, now }) {
      const H = 214, w = ramp(s, 1.6, 4.6), g1 = ramp(s, 3, 6.6); scene(H, 1, 0.5); haze(200, 0, 260, 0.35 + 0.6 * g1); [[52, 52, 40], [102, 46, 50], [148, 40, 34], [-10, 50, 44], [-76, 54, 40]].forEach(([x, a, b]) => house(x, H, a, b, 0.4 + 0.5 * g1)); [[256, 46, 34], [306, 52, 42], [358, 48, 36], [418, 54, 42], [484, 52, 38]].forEach(([x, a, b]) => tileHouse(x, H, a, b, 0.4 + 0.5 * g1)); // 一边平顶、一边瓦顶，中间一道墙；墙落下去，同一份光两边都得着
      { const h = 74 * (1 - w), y0 = H + 34; if (h > 1) { box(180, y0 - h, 40, h, '#2f3c66', LAMP, 1, 1.7); for (let u = 11, r = 0; u < h; u += 11, r++) { seg(180, y0 - u, 220, y0 - u, LAMP, 0.45, 1); for (const x of r % 2 ? [193, 208] : [187, 201, 214]) seg(x, y0 - u, x, y0 - u + 11, LAMP, 0.45, 1); } } for (let n = 0; n < 8 * w; n++) box(176 + n * 6.4, H + 16 + (n % 3) * 3, 7, 5, '#2f3c66', LAMP, 0.8, 0.9); } for (const [x, y, n] of [[64, 240, 0], [104, 246, 1], [146, 238, 2], [256, 238, 3], [298, 246, 4], [338, 240, 5]]) { const q = ramp(s, 4 + (n % 3) * 0.4, 5.4 + (n % 3) * 0.4); fall(x, y - 6, ramp(s, 3 + (n % 3) * 0.3, 5), now, { sx: lerp(200, x, 0.5), n: 9 }); turn(x, y, q); } far(now);
    },
    call({ s, now }) {
      sky(0.7); poly([[L, 330], [L, 150], [-40, 176], [80, 190], [200, 196], [320, 190], [440, 176], [R, 150], [R, 330]], '#10182f', PALE, 0.7, 1.4); // 黑谷里到处有人呼求，喊了的，一个不漏都有光落下来
      VALE.forEach(([x, y, t], n) => { const a = 0.2 + ((n * 7) % 17) * 0.24, c = cl((s - a) / 1.4), q = ramp(s, a + 0.9, a + 2.2); if (c > 0 && q < 1) for (let m = 0; m < 2; m++) { const u = cl(c * 1.3 - m * 0.3); if (u > 0 && u < 1) { g.beginPath(); g.arc(x, y, 7 + u * 20, -2.5, -0.64); ink(LAMP, 0.9 * (1 - u), 1.4); } } if (q > 0) { fall(x, y - 7, q, now, { n: 10, w: 5, top: -60 }); } turn(x, y, q, 6.4); });
    },
    gap({ s, now }) {
      sky(1); hills(170, L, R, 0.4); poly([[L, 330], [L, 206], [118, 206], [134, 226], [128, 260], [140, 330]], '#1a2442', PALE, 0.95, 1.6); poly([[R, 330], [R, 206], [262, 206], [246, 228], [254, 262], [244, 330]], '#141c36', PALE, 0.7, 1.6); // 这边屋里有人念，那边村子没有灯：没有人过去，话到崖边就断了
      room(46, 206, 124, 88, { now }); [[14, 192], [42, 186], [74, 193]].forEach(([x, y]) => light(x, y, 5.8, WARM, 1)); const k = ramp(s, 0.6, 2.4); for (let n = 0; n < 16; n++) { const t = (((now * 0.18 + n / 16) % 1) + 1) % 1, x = lerp(104, 206, t), y = 176 + t * t * t * 96 + Math.sin(n * 3) * 9; ell(x, y, 2.1, 2.1); fill(`rgba(255,226,158,${k * (1 - t ** 3)})`); } [[288, 42, 34], [332, 38, 42], [376, 44, 32], [430, 46, 38], [490, 48, 34]].forEach(([x, w, h]) => house(x, 206, w, h, 0)); const d = 0.35 + 0.35 * Math.abs(Math.sin(now * 0.9)); crowd([[276, 224, 1], [306, 236, 2], [344, 226, 3], [376, 240, 4], [430, 232, 5]], now, { a: lerp(0.75, d, ramp(s, 2, 5)) });
    },
    sent({ s, now }) {
      const H = 200; sky(1); hills(H - 6, L, R, 0.8); ground(H, 0.4); const o = ramp(s, 0.2, 1.8); box(140, 96, 120, H - 96, '#1b2747', PALE, 1, 1.7); box(132, 87, 136, 10, '#2a3966', PALE, 1, 1.3); K.door(200, H, 44, 78, { open: o, glow: 0.3 + 0.7 * o }); haze(200, H, 80, 0.7 * o); // 门开了，他们被差出去，各走一条路，手边带着信和灯
      const T = [[-30, 224], [120, 268], [296, 262], [440, 222]]; T.forEach(([x, y], n) => { const F = (t) => [lerp(200, x, t) + Math.sin(t * 3.1) * (n < 2 ? -10 : 10), lerp(H + 4, y, ease(t))], P = []; for (let m = 0; m <= 16; m++) P.push(F(m / 16)); path(P); ink(CLAY, 0.4, 7); path(P); ink('42,40,58', 1, 5); const t = ramp(s, 1 + n * 0.5, 6.4 + n * 0.1) * 0.72, [X, Y] = F(t); if (t > 0) { for (let m = 1; m < 12; m++) { const u = m / 12 * t; const [a, b] = F(u); ell(a, b, 2.2, 1.2); fill(`rgba(255,226,158,0.85)`); } haze(X, Y - 6, 44, 0.8); light(X, Y - 6 - walk(now + n, t < 0.7), 7.6, WARM, 1); letter(X + (n < 2 ? -18 : 18), Y + 3, 20, 0.1, 0.8); } }); far(now, 0.35);
    },
    steps({ s, now }) {
      sky(1); const k = ramp(s, 0.2, 6.4), d = ramp(s, 5.6, 7.6); poly([[L, 330], [L, 170], [-60, 130], [20, 88], [70, 40], [112, 22], [150, 48], [196, 96], [250, 128], [310, 176], [360, 206], [R, 216], [R, 330]], '#1a2546', PALE, 0.95, 1.7); g.beginPath(); for (let n = 0; n < 9; n++) { g.moveTo(60 - n * 14, 60 + n * 13); g.lineTo(52 - n * 15, 92 + n * 15); g.moveTo(140 + n * 18, 56 + n * 16); g.lineTo(134 + n * 17, 82 + n * 16); } ink(PALE, 0.22, 1); // 山路上一串脚印，走过的地方都亮；路一直下到山脚的村子
      const Z = [[112, 30], [150, 74], [84, 108], [176, 142], [96, 176], [214, 204], [150, 232], [292, 236]], f = (t) => { const u = cl(t) * (Z.length - 1), i = Math.min(Z.length - 2, Math.floor(u)), v = ease(u - i); return [lerp(Z[i][0], Z[i + 1][0], v), lerp(Z[i][1], Z[i + 1][1], u - i)]; }, P = []; for (let m = 0; m <= 90; m++) P.push(f(m / 90)); path(P); ink('58,62,92', 1, 9); path(P); ink(PALE, 0.25, 10);
      const M = 62; for (let m = 0; m < M * k; m++) { const [x, y] = f(m / M), [x2, y2] = f((m + 0.4) / M), r = Math.atan2(y2 - y, x2 - x), e = m % 2 ? 1 : -1, X = x - Math.sin(r) * 2.6 * e, Y = y + Math.cos(r) * 2.6 * e; haze(X, Y, 11, 0.5); ell(X, Y, 2.9, 1.5, r); fill('rgba(255,226,158,1)'); } const [x, y] = f(k); haze(x, y - 6, 54, 0.9); light(x, y - 6 - walk(now, k < 1), 7.5, WARM, 1); [[316, 40, 34], [354, 36, 42], [392, 42, 32], [446, 44, 38], [508, 46, 34]].forEach(([a, w, h], n) => house(a, 228, w, h, ramp(d, n * 0.12, 0.4 + n * 0.12))); crowd([[322, 244, 1], [350, 238, 2], [382, 246, 3]], now, { c: d > 0.5 ? WARM : LAMP });
    },
    shut({ s, now }) {
      const H = 208; scene(H, 1, 0.6); const k = cl(s / 6.4), x = lerp(-30, 372, k); [[34, 1], [90, 0], [146, 0], [202, 1], [258, 0], [314, 0], [370, 0]].forEach(([u, yes], n) => { const q = ramp(x, u - 26, u + 22); house(u, H, 46, 52 + (n % 3) * 8, yes ? 0.35 + 0.65 * q : 0); box(u - 12, H - 40, 24, 40, INK, CLAY, 1, 1.2); if (yes) { g.fillStyle = `rgba(250,196,110,${0.3 + 0.7 * q})`; g.fillRect(u - 11, H - 39, 22, 39); haze(u, H - 16, 50, 0.8 * q); } else { const w = lerp(6, 23, q); if (q < 1) { g.fillStyle = 'rgba(250,196,110,0.55)'; g.fillRect(u - 11, H - 39, 22, 39); } box(u - 11.5, H - 39.5, w, 39, '#4a3322', CLAY, 1, 1.3); for (const m of [0.3, 0.7]) seg(u - 11, H - 40 + 40 * m, u - 11 + w, H - 40 + 40 * m, CLAY, 0.7, 1.4); } }); // 他挨家走过去：有两家开着门，别的一家家关上了
      haze(x, 232, 56, 0.85); light(x, 232 - walk(now, k < 1), 8.4, WARM, 1); for (let n = 0; n < 40 * k; n++) { ell(-30 + n * 10, 243 + (n % 2) * 4, 2.2, 1.2); fill('rgba(255,226,158,0.7)'); } house(-60, H, 60, 54, 0); house(470, H, 60, 54, 0);
    },
    hear({ s, now }) {
      const H = 236; scene(H, 0.7, 0.3); room(200, H, 330, 164, { now, lit: 0.6 }); scroll(200, 172, 96, 56, 1, 1); light(136, 178, 8.4, WARM, 1); haze(200, 172, 110, 0.6); // 有人念，字一颗颗飘到听的人那里，谁听进去了谁就亮
      [[62, 224, 1], [96, 212, 2], [122, 230, 3], [160, 224, 4], [206, 230, 5], [246, 222, 6], [284, 230, 7], [308, 212, 8], [338, 226, 9]].forEach(([x, y, t], n) => { const o = Math.abs(x - 200) / 40, q = ramp(s, 0.9 + o, 2.4 + o); flow((u) => [lerp(200 + (x - 200) * 0.2, x, u), lerp(194, y - 7, u) - Math.sin(Math.PI * u) * 10], now, { k: ramp(s, 0.2 + o, 1.4 + o), n: 5, sp: 0.35, ph: n * 0.23, r: 2 }); turn(x, y, q, 6.4); });
    },
    world({ s, now }) {
      sky(1); const k = cl(s / 7), lay = [[92, '#1a2546', 0], [128, '#17213f', 1], [166, '#141d38', 2], [212, '#111a33', 3]]; haze(200, 214, 60 + 240 * k, 0.45); lay.forEach(([y, c, m]) => { const P = []; for (let x = L; x <= R; x += 14) P.push([x, y + Math.sin(x * 0.016 + m * 2) * 8 + Math.sin(x * 0.037 + m) * 3]); path([...P, [R, 400], [L, 400]]); g.closePath(); fill(c); path(P); ink(PALE, 0.75, 1.3); if (m === 1) { for (let r = 0; r < 4; r++) { path(P.map(([a, b]) => [a, b + 8 + r * 7 + Math.sin(a * 0.06 + now + r) * 1.4])); ink(LAMP, 0.35, 1); } } }); // 一处说出来的话，越过田、越过海，一直到最远的山
      voyage(268, 158, 0.34, now, 1); const T = [[200, 224, 0], [120, 222, 0.1], [292, 226, 0.12], [40, 218, 0.22], [372, 218, 0.24], [150, 178, 0.32], [330, 172, 0.36], [30, 176, 0.42], [-60, 220, 0.4], [470, 220, 0.42], [-40, 176, 0.55], [470, 176, 0.55], [90, 104, 0.62], [210, 100, 0.62], [320, 98, 0.7], [-20, 102, 0.78], [410, 104, 0.78], [540, 100, 0.86], [-110, 102, 0.86]]; T.forEach(([x, y, t]) => { const q = ramp(k, t, t + 0.12), z = lerp(0.45, 1, cl((y - 96) / 120)); if (q) haze(x, y - 8 * z, 50 * z, 0.8 * q); for (const [d, w, h] of [[-14, 16, 16], [2, 16, 22], [17, 14, 15]]) house(x + d * z, y, w * z, h * z, q); }); flow((t) => [200 + Math.sin(t * 9) * 60 * t, lerp(214, 92, t)], now, { k, n: 12, sp: 0.15 }); flow((t) => [lerp(200, -60, t), lerp(214, 104, t) + Math.sin(t * 6) * 10], now, { k, n: 12, sp: 0.14 }); flow((t) => [lerp(200, 470, t), lerp(214, 104, t) + Math.sin(t * 6) * 10], now, { k, n: 12, sp: 0.14 });
    },
    jealous({ s, now }) {
      const H = 214, k = ramp(s, 0.4, 3), j = ramp(s, 2.8, 6); scene(H, 1, 0.5); haze(284, 170, 170, 0.85 * k); table(284, 206, 176, 34); for (const [x, z] of [[230, 1], [262, 1.1], [300, 1], [334, 1.1]]) round(x, 204, z * 0.95); turned(282, 203, 34, [0.2, 0.34, 0.42, 0.42, 0.34, 0.2, 0.14, 0.14, 0.2]); [[204, 236, 0], [240, 246, 1], [284, 240, 2], [326, 246, 3], [366, 236, 4]].forEach(([x, y, n]) => { const q = ramp(s, 0.2 + n * 0.3, 2 + n * 0.3), X = lerp(x + 150, x, q); light(X, y - walk(now + n, q < 1), 6.6, WARM, q); }); // 别人坐上了席，本来该坐的人在外头看着，脸色变了
      house(54, H, 104, 92, 0.25); [[60, 232], [92, 244], [122, 232], [30, 246]].forEach(([x, y], n) => { const q = j * (n === 2 || n === 1 ? 1 : 0.75); haze(x, y, 34, 0.7 * q, RED); light(x, y, 6.8, LAMP, 1 - q); light(x, y, 6.8, RED, q); }); for (let n = 0; n < 6; n++) { const t = (((now * 0.3 + n / 6) % 1) + 1) % 1; ell(106 + Math.sin(n * 2 + t * 5) * 9, 224 - t * 40, 1.8, 1.8); fill(`rgba(${RED},${j * (1 - t)})`); } far(now);
    },
    seek({ s, now }) {
      sky(1); const k = ramp(s, 1.6, 5.4); haze(286, lerp(210, 116, k), 190, 0.95 * k); light(286, lerp(214, 120, k), 17, GOLD, k); rays(286, lerp(214, 120, k), 25, 48, now, k); poly([[L, 330], [L, 196], [-40, 176], [60, 196], [170, 178], [270, 158], [360, 176], [470, 200], [600, 180], [R, 196], [R, 330]], '#1d2440', PALE, 0.8, 1.5); g.beginPath(); for (let n = 1; n < 6; n++) { g.moveTo(L, 196 + n * 14); g.bezierCurveTo(20, 176 + n * 14, 240, 206 + n * 13, R, 192 + n * 14); } ink(PALE, 0.16, 1); // 旷野里过夜的人只管围着火堆，没有找什么；光自己从沙丘后面升起来
      tent(76, 226, 100, 54, 0.4); tent(-60, 222, 90, 48, 0.3); K.fire(178, 240, 0.8, now); [[140, 238], [160, 250], [204, 250], [222, 238], [118, 248]].forEach(([x, y], n) => turn(x, y, ramp(s, 4 + n * 0.35, 5.6 + n * 0.35), 6.4));
    },
    allday({ s, now }) {
      const H = 218, k = cl(s / 7.4), day = Math.sin(Math.PI * cl(k * 1.12)); sky(1 - 0.6 * day); dawn(0.75 * day); const sx = lerp(50, 480, cl(k * 1.12)); hills(H, L, R, 0.8); if (k < 0.9) { haze(sx, 160 - day * 130, 70, 0.6); light(sx, 160 - day * 130, 11, '255,240,200', 1); } ground(H, 0.5); // 日头从东走到西，门一直敞着，光一直铺出去；他们一个个背着走开
      haze(92, 166, 150, 0.9); box(40, 98, 104, H - 98, '#1b2747', PALE, 1, 1.7); box(32, 89, 120, 10, '#2a3966', PALE, 1, 1.3); K.door(92, H, 54, 88, { open: 1, glow: 1 }); poly([[70, H], [116, H], [330, 274], [150, 290]], 'rgba(255,214,140,0.3)'); for (let n = 0; n < 6; n++) haze(110 + n * 34, 230 + n * 7, 40, 0.35); [[150, 236, 0], [184, 246, 0.1], [176, 230, 0.2], [214, 240, 0.3], [236, 250, 0.14]].forEach(([x, y, d], n) => { const q = ease(cl((k - d * 0.6) * 1.3)), X = lerp(x, x + 170 + n * 14, q); for (let m = 0; m < 8 * q; m++) { ell(lerp(x, X, m / 8), y + 8 + (m % 2) * 3, 2.1, 1.1); fill(`rgba(${LAMP},0.45)`); } light(X, y - walk(now + n, q < 1), 6.6, LAMP, 1 - 0.35 * q); }); far(now, 0.35);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
