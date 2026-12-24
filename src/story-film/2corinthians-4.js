// 《哥林多后书》第 4 章的画面：光从黑暗里照出来；宝贝放在瓦器里；处处受挤压却没有垮；看不见的是永远的。
// 谁是哪种光照第 1 章；瓦器 = 有裂缝的粗陶罐，宝贝 = 罐里的金光（7 到 9 节同一只）；追他的人 = 红光加火把。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, BRONZE, CLAY, FAIR, LEAF, PAUL, RED, TILE, TIM, kor } from './2corinthians-1.js';

export const BEATS = [
  { at: '就不灰心', set: 'wind', dur: 7, p: {} },
  { at: '弃绝了那些见不得人的可耻的事', set: 'clear', dur: 8, p: {} },
  { at: '使他们看不见', set: 'fog', dur: 8, p: {} },
  { at: '自己则为耶稣的缘故作你们的奴仆', set: 'serve', dur: 8, p: {} },
  { at: '「光要从黑暗里照出来」', set: 'first', dur: 7.5, p: {} },
  { at: '照在我们心里', set: 'inside', dur: 7, p: {} },
  { at: '宝贝放在瓦器里', set: 'clay', dur: 8, p: {} },
  { at: '处处受挤压', set: 'press', dur: 7, p: {} },
  { at: '没有出路', set: 'maze', dur: 8, p: {} },
  { at: '遭迫害', set: 'chase', dur: 7.5, p: {} },
  { at: '被打倒', set: 'topple', dur: 7.5, p: {} },
  { at: '身上常带着耶稣的死', set: 'hill', dur: 8, p: {} },
  { at: '生命却在你们身上发动', set: 'oil', dur: 8, p: {} },
  { at: '「我信了，所以我说话。」', set: 'speak', dur: 7, p: {} },
  { at: '也要使我们与耶稣一同复活', set: 'rise', dur: 8, p: {} },
  { at: '借着越来越多的人而增多', set: 'spread', dur: 8, p: {} },
  { at: '一天新似一天', set: 'crumble', dur: 8.5, p: {} },
  { at: '极重无比、永远的荣耀', set: 'scale', dur: 8, p: {} },
  { at: '看得见的是暂时的', set: 'fade', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

/** 有裂缝的粗陶罐，底中点在 (x, y)，高 h；glow 里面的金光从裂缝和罐口透出来多亮；sq 被挤扁多少 */
export const crock = (K, x, y, h, glow, { rot = 0, sq = 0, cracks = 1 } = {}) => { const { g, at, ell, fill, ink, path, seg, haze } = K; if (glow > 0.02) haze(x, y - h * 0.5, h * 1.25, 0.75 * glow); at(x, y, rot, () => { const W = h * 0.4 * (1 - sq * 0.28), T = h * (1 + sq * 0.05); g.beginPath(); g.moveTo(-W * 0.5, -T); g.bezierCurveTo(-W * 0.55, -T * 0.86, -W * 1.1, -T * 0.8, -W, -T * 0.48); g.bezierCurveTo(-W * 0.92, -T * 0.2, -W * 0.6, -T * 0.06, -W * 0.42, 0); g.lineTo(W * 0.42, 0); g.bezierCurveTo(W * 0.6, -T * 0.06, W * 0.92, -T * 0.2, W, -T * 0.48); g.bezierCurveTo(W * 1.1, -T * 0.8, W * 0.55, -T * 0.86, W * 0.5, -T); g.closePath(); fill('#7a5238'); ink(CLAY, 1, 1.8); for (const q of [0.3, 0.62, 0.8]) { g.beginPath(); g.moveTo(-W * 0.86, -T * q); g.quadraticCurveTo(0, -T * q + h * 0.05, W * 0.86, -T * q); ink(CLAY, 0.3, 1); } ell(0, -T, W * 0.52, h * 0.055); fill(glow > 0.02 ? `rgba(255,232,170,${glow})` : '#1c120e'); ink(CLAY, 1, 1.6); for (const C of [[[-0.3, -0.8], [-0.12, -0.62], [-0.34, -0.5], [-0.16, -0.32]], [[0.5, -0.7], [0.28, -0.56], [0.44, -0.4], [0.22, -0.26], [0.34, -0.14]], [[0.02, -0.5], [0.12, -0.36], [-0.04, -0.2]]].slice(0, 3)) { const P = C.map(([a, b]) => [a * W * 1.3, b * T]); if (cracks <= 0) continue; path(P); ink('24,14,10', 0.9 * cracks, 2.6); if (glow > 0.02) { path(P); ink('255,226,150', glow * cracks, 2.4); path(P); ink(GOLD, 0.35 * glow * cracks, 8); } } }); };

const sets = (K0) => {
  const K = kor(K0), { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, dawn, water, haze, ground, scene, fade, poly, box, bowl, cross, fire, lamp, bale, papyrus, table, rays, flow, tileHouse, temple, torch, me, one, far, step, wallRoom, town, balance, bub, block } = K;
  return {
    wind({ s, now }) {
      // 顶着风走上坡的夜路，火把被吹得歪过去，一直没有灭
      const G = (x) => 250 - 62 * ease(cl((x + 20) / 430)); sky(0.7); hills(190, L, R, 0.8); const P = []; for (let x = L; x <= R; x += 14) P.push([x, G(x)]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#141e3a'); ink(PALE, 0.9, 1.5); for (let n = 1; n < 5; n++) { path(P.map(([x, y]) => [x, y + n * n * 3.6])); ink(PALE, 0.16, 0.7); } for (let n = 0; n < 14; n++) { const t = (now * 0.5 + n * 0.618) % 1, x = lerp(520, -120, t), y = 60 + ((n * 0.7549) % 1) * 140; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 40, y - 9, x - 84, y + 4); ink(PALE, 0.7 * Math.sin(Math.PI * t), 1.5); } const x = lerp(20, 226, cl(s / 6.6)), y = G(x), b = 0.5 + 0.12 * Math.sin(now * 3); haze(x + 10, y - 60, 100, 0.8, '244,150,70'); me(x, y - 11 - step(now, s < 6.6), 10, now); seg(x + 18, y - 8, x + 26, y - 50, CLAY, 1, 3.6); at(x + 26, y - 50, -b, () => { for (const [dx, h, w, c] of [[-3, 26, 6, '236,112,58'], [3, 24, 6, '236,112,58'], [0, 38, 8, '244,150,70'], [0, 21, 4.4, '255,234,180']]) K.flame(dx, 0, h * (0.92 + 0.08 * Math.sin(now * 9 + dx)), w, now * 6 + dx, c, 0.95); });
    },
    clear({ s, now }) {
      // 藏在桌底下见不得光的包袱，一个个拖出去烧掉；桌上只摊开那一卷，谁都看得见
      const H = 222, k = ramp(s, 4.6, 6.8); wallRoom(H, { warm: 0.1 + 0.5 * k }); papyrus(150, 132, 170, 76, { open: 0.2 + 0.8 * k, write: k }); table(150, 190, 200, 46); lamp(296, 104, 0.95, now, 0.4 + 0.6 * k); box(268, 105, 56, 5, '#5a4030', CLAY, 1, 1.1); haze(150, 134, 150, 0.7 * k); box(286, 222, 96, 20, '#2b3a68', PALE, 0.9, 1.3); fire(334, 226, 1.1 + 0.5 * ramp(s, 1.6, 4), now); for (const [n, x0] of [[0, 196], [1, 152], [2, 108]]) { const q = ramp(s, 0.4 + n * 1.3, 1.9 + n * 1.3); if (q < 1) fade(cl((1 - q) * 5), () => bale(lerp(x0, 322, q), lerp(236, 224, q) - Math.sin(Math.PI * q) * 26, 34, 24, 1)); } const w = s < 4.4 ? 0.5 - 0.5 * Math.cos((s / 1.3) * TAU * 0.98) : 0; me(lerp(74, 238, w * (1 - ramp(s, 4, 4.6))), 250, 9.4, now); [[-20, 246], [20, 256], [130, 256], [172, 250]].forEach(([x, y]) => one(x, y, 6, LAMP, 0.35 + 0.65 * k));
    },
    fog({ s, now }) {
      // 太阳已经在天上，一层黑云铺过来，挡在它和村子中间；下面的人看不见光
      const H = 196, k = ramp(s, 0.8, 5); sky(0.5); dawn(0.35); haze(200, 58, 260, 0.95); light(200, 58, 24, GOLD, 1); rays(200, 58, 34, 72, now, 1); hills(H, L, R, 1); ground(H); [[70, 214, 60, 42], [146, 226, 64, 44], [240, 216, 62, 42], [318, 230, 64, 44], [-60, 220, 66, 44], [-170, 226, 66, 44], [450, 220, 66, 44], [560, 226, 66, 44]].forEach(([x, y, w, h]) => tileHouse(x, y, w, h, 0)); g.fillStyle = `rgba(3,4,10,${0.55 * k})`; g.fillRect(L, 128, R - L, 400); for (let r = 0; r < 3; r++) for (let n = -1; n < 15; n++) { const e = n < 6 ? -1 : 1, x = L + n * 92 + r * 40 + Math.sin(now * 0.2 + n + r) * 12 + e * (1 - k) * 460, y = 124 + r * 15; haze(x, y, 74, 1.25, '10,10,18'); haze(x + 10, y - 16, 44, 0.24, '150,140,170'); } [[46, 238], [108, 248], [186, 240], [212, 254], [280, 246], [352, 250]].forEach(([x, y]) => one(x, y, 6, LAMP, lerp(1, 0.38, k)));
    },
    serve({ s, now }) {
      // 他把灯架高高立起来，自己退到低处，端着水罐，给众人一碗一碗倒水
      const H = 226, u = ramp(s, 0.2, 2.6), w = ramp(s, 2.8, 4); wallRoom(H, { warm: 0.25 + 0.4 * u }); const y = lerp(190, 78, u); seg(200, H + 6, 200, y + 4, BRONZE, 1, 4.4); for (const e of [-1, 0, 1]) seg(200, H - 10, 200 + e * 24, H + 10, BRONZE, 1, 3.4); box(182, y, 36, 6, '#7a5a34', BRONZE, 1, 1.4); haze(200, y - 18, 190, 0.95 * u); lamp(204, y, 1.4, now); const X = [70, 130, 270, 330]; X.forEach((x, n) => { const q = ramp(s, 4 + n * 0.85, 4.7 + n * 0.85); bowl(x, 250, 15, '150,190,240', q); one(x + (x < 200 ? -26 : 26), 246, 6.6, LAMP, 0.6 + 0.4 * q); }); const i = cl((s - 4) / 3.2) * 3, a = Math.min(2, Math.floor(i)), px = s < 4 ? lerp(158, 70, w) : lerp(X[a], X[a + 1], ease(i - a)); me(px + (px < 200 ? 2 : -2), 212, 8, now); fade(w, () => at(px + 20, 214, 0.5, () => { K.openJar(0, 14, 30, 0, now, 0); })); 
    },
    first({ s, now }) {
      // 起初全是黑的，只有水；一点光亮起来，照开了整片黑暗
      const k = ramp(s, 1.2, 5.6); g.fillStyle = '#020308'; g.fillRect(L, -400, R - L, 1100); fade(0.15 + 0.85 * k, () => { sky(1 - 0.5 * k); dawn(0.5 * k); }); haze(200, 118, 30 + 330 * k, 0.95 * ramp(s, 1, 2)); if (k > 0.3) rays(200, 118, 30, 60 + 90 * k, now, (k - 0.3) * 1.4); light(200, 118, 3 + 21 * k, GOLD, ramp(s, 0.9, 1.6)); fade(0.18 + 0.82 * k, () => water(1, 7, 0.08, 188)); for (let n = 0; n < 13; n++) { const w = (6 + n * 4) * (0.7 + 0.3 * Math.sin(now * 1.6 + n * 1.9)); seg(200 - w, 190 + n * 7, 200 + w, 190 + n * 7, GOLD, 0.8 * k * (1 - n * 0.05), 1.6); }
    },
    inside({ s, now }) {
      // 那光落进每个人里面，蓝白的光一点点透出金色来
      const H = 200; scene(H, 0.7, 0.6); haze(200, 20, 240, 0.8); light(200, 26, 16, GOLD, 1); [[200, 196, 12], [136, 212, 10], [264, 212, 10], [84, 236, 9], [316, 236, 9], [172, 246, 9], [232, 246, 9], [30, 220, 7], [370, 220, 7], [-50, 236, 7], [450, 236, 7], [-140, 224, 7], [540, 224, 7]].forEach(([x, y, r], n) => { const q = ramp(s, 1 + n * 0.32, 2.6 + n * 0.32); flow((t) => [lerp(200, x, t), lerp(36, y - r, t * t)], now, { n: 6, k: ramp(s, 0.3 + n * 0.32, 1.4 + n * 0.32), sp: 0.3, ph: n * 0.13, r: 2 }); haze(x, y, r * 6, 0.7 * q); light(x, y, r, n ? LAMP : PAUL, 1); light(x, y, r * 1.12, n ? '255,230,160' : '255,190,96', q); });
    },
    clay({ s, now }) {
      // 架子上一排不值钱的粗陶罐；中间那只放进了宝贝，光从裂缝里透出来
      const H = 232, k = ramp(s, 2, 5); wallRoom(H, { warm: 0.12 }); box(-30, 118, 130, 8, '#5a4030', CLAY, 1, 1.2); box(300, 118, 130, 8, '#5a4030', CLAY, 1, 1.2); for (const [x, y, h] of [[8, 118, 44], [46, 118, 36], [80, 118, 48], [320, 118, 46], [356, 118, 36], [394, 118, 50], [62, H + 4, 72], [112, H + 12, 54], [300, H + 6, 66], [350, H + 12, 58], [-60, H + 8, 80], [470, H + 8, 80]]) crock(K, x, y, h, 0, { cracks: 0 }); const d = ramp(s, 0.3, 2.2); if (d < 1) { haze(200, lerp(10, 90, d), 70, 0.9); light(200, lerp(10, 96, d), 11, GOLD, 1); } crock(K, 200, H + 12, 134, k); me(142, 252, 8, now);
    },
    press({ s, now }) {
      // 两边的大石从左右挤过来，上面也压下来；罐子挤得变了形，却没有碎，光还亮着
      const H = 236, k = cl(s / 5.6), q = ease(k), j = k < 1 ? Math.sin(now * 22) * 0.7 * k : 0; scene(H, 0.6, 0.4); const x0 = lerp(20, 150, q), x1 = 400 - x0; crock(K, 200 + j, H, 116, 0.95, { sq: q }); for (const e of [-1, 1]) { const x = e < 0 ? x0 : x1; poly([[x, 96], [x, H], [x + e * 420, H], [x + e * 420, 96]], '#2b3759', PALE, 1, 1.8); for (let r = 0; r < 3; r++) { seg(x, 96 + r * 47, x + e * 420, 96 + r * 47, PALE, 0.4, 1.1); for (let n = 1; n < 6; n++) seg(x + e * (n * 72 + (r % 2) * 30), 96 + r * 47, x + e * (n * 72 + (r % 2) * 30), 143 + r * 47, PALE, 0.35, 1.1); } for (let n = 0; n < 4; n++) { const t = (now * 0.7 + n / 4) % 1; seg(x + e * (40 + t * 14), 118 + n * 30, x + e * (24 + t * 14), 118 + n * 30, RED, 0.8 * (1 - t) * k, 2); } } const ty = lerp(-30, 116, q); box(118, ty - 60, 164, 60, '#33406a', PALE, 1, 1.8); seg(140, ty - 30, 250, ty - 30, PALE, 0.35, 1.1);
    },
    maze({ s, now }) {
      // 从上往下看的窄巷子：他一条条试，都是死路；最后墙角露出一道有光的缺口
      g.fillStyle = '#0c1429'; g.fillRect(L, -400, R - L, 1100); const B = [[20, 20, 76, 60], [120, 20, 70, 100], [214, 20, 90, 44], [328, 20, 90, 96], [20, 104, 76, 56], [214, 88, 90, 74], [20, 184, 122, 60], [166, 144, 26, 100], [214, 186, 76, 58], [328, 140, 90, 60], [314, 224, 104, 40]]; const wall = ([x, y, w, h], n) => { box(x, y + 7, w, h, '#0a1022', PALE, 0.4, 1); box(x, y, w, h, '#23305a', PALE, 0.95, 1.5); seg(x + 6, y + 6, x + w - 6, y + 6, PALE, 0.3, 0.9); for (let m = 1; m < 4; m++) seg(x + 6, y + (h * m) / 4, x + w - 6, y + (h * m) / 4, PALE, 0.14, 0.8); }; for (const dx of [-420, 420]) B.forEach(([x, y, w, h], n) => wall([x + dx, y, w, h], n)); B.forEach(wall); [[34, 40, 1], [240, 30, 0], [350, 60, 1], [50, 200, 0], [236, 110, 1], [140, 60, 0], [350, 160, 0]].forEach(([x, y, t]) => { if (t) { jar(x + 14, y + 26, 20, 0.8); jar(x + 28, y + 28, 15, 0.7); } else { box(x + 6, y + 8, 30, 20, '#5a4030', CLAY, 0.8, 1.1); for (const d of [14, 20]) seg(x + 6, y + d, x + 36, y + d, CLAY, 0.4, 0.9); } }); /* 屋顶上晒的席子、罐子 */ box(96, 20, 24, 14, '#23305a', PALE, 0.95, 1.4); box(304, 20, 24, 14, '#23305a', PALE, 0.95, 1.4); box(190, 232, 24, 14, '#23305a', PALE, 0.95, 1.4); const o = ramp(s, 5.2, 6.8); haze(302, 216, 120, 0.95 * o); g.fillStyle = `rgba(255,220,150,${0.8 * o})`; g.fillRect(292, 205, 128, 14);
      const P = [[-20, 172], [108, 172], [108, 46], [108, 134], [202, 134], [202, 222], [202, 128], [202, 78], [312, 78], [312, 46], [312, 176], [312, 212]], N = P.length - 1, u = Math.min(N, cl(s / 7) * N), i = Math.min(N - 1, Math.floor(u)), t = u - i, D = P.slice(0, i + 1), c = [lerp(P[i][0], P[i + 1][0], t), lerp(P[i][1], P[i + 1][1], t)]; path([...D, c]); ink(PAUL, 0.4, 3); me(...c, 7.4, now);
    },
    chase({ s, now }) {
      // 一群红火把在后面追；一团金光一直走在他旁边，没有离开
      const H = 196; scene(H, 0.8, 0.8); K.road((t) => [lerp(L, R, t), 236 + Math.sin(t * 9) * 3], () => 20, { n: 44 }); for (let n = -2; n < 6; n++) K.palm(n * 150 + 70 - ((s * 22) % 150), H + 6, 52 + (n & 1) * 16, 0.7); const k = ramp(s, 0, 3), x = lerp(150, 262, k), c = lerp(-10, 104, ramp(s, 0, 5)); [[0, 232], [-24, 246], [-30, 226], [-54, 240], [-78, 230], [-90, 250]].forEach(([d, y], n) => { one(c + d, y - step(now + n, true), 6.4, RED); if (n % 2 === 0) torch(c + d + 13, y - 2, 0.95, now, 1, n); }); haze(x + 34, 214, 120, 0.9); light(x + 34, 212, 11, GOLD, 1); me(x, 234 - step(now, true), 9, now); K.feet(c + 20, x - 14, 246, 1, 0.5, PAUL);
    },
    topple({ s, now }) {
      // 罐子被撞倒，滚了半圈，没有碎；它又自己立了起来，光还在里头
      const H = 226; scene(H, 0.8, 0.6); town(H, 0.4); const hit = ramp(s, 0.4, 1), fall = s < 1 ? 0 : s < 2 ? ((s - 1) ** 2) * 1.5 : 1.5 - 0.08 * Math.sin((s - 2) * 9) * Math.exp(-(s - 2) * 2), up = ramp(s, 4.2, 6.4), a = lerp(fall, 0, up); const rx = lerp(-80, 142, hit), back = ramp(s, 1, 2.4); at(lerp(rx, 78, back), lerp(170, H - 8, back), lerp(0.5, 0, back), () => block(-20, -14, 40, 28, RED, '#4a2f3c')); haze(210, H - 40, 120, 0.5); crock(K, lerp(200, 188, up) + a * 12, H + 4, 112, 0.6 + 0.4 * up, { rot: a }); if (s > 2 && up < 0.5) for (let n = 0; n < 7; n++) { const t = cl((s - 2) / 1); ell(250 + (n - 3) * 14 * t, H + 6 - Math.sin(Math.PI * t) * (8 + n * 2), 2.4, 1.6); fill(`rgba(${CLAY},${1 - t})`); } me(40, 250, 8, now); one(350, 248, 6); one(376, 242, 5.6); far(now);
    },
    hill({ s, now }) {
      // 他走在十字架长长的影子里；太阳从那后面升起来，影子里的他反而亮了
      const H = 206, k = ramp(s, 1.6, 6.6); sky(1 - 0.7 * k); dawn(0.75 * k); haze(-20, 190, 330, 0.95 * k); haze(20, 200, 150, 0.7 * k, FAIR); poly([[L, 330], [L, 214], [-60, 206], [40, 184], [110, 172], [180, 184], [290, 206], [R, 214], [R, 330]], '#141d38', PALE, 0.9, 1.5); cross(110, 176, 116, { lit: 0.15 + 0.5 * k, now }); g.save(); poly([[104, 178], [116, 178], [330, 290], [270, 290]], `rgba(4,6,14,${0.35 + 0.35 * k})`, null); poly([[150, 222], [226, 208], [240, 214], [160, 232]], `rgba(4,6,14,${0.35 + 0.35 * k})`, null); g.restore(); const x = lerp(170, 266, cl(s / 6.6)), y = lerp(212, 250, cl(s / 6.6)); haze(x, y, 100, 0.8 * k); me(x, y - step(now, s < 6.6), 9, now); light(x, y - step(now, s < 6.6), 5 * k, '255,232,160', k); one(x - 26, y - 2, 6, TIM);
    },
    oil({ s, now }) {
      // 他的灯里的油一直往外流，流进一排别人的灯：他的越来越小，他们的越来越亮
      const H = 228, k = cl((s - 0.8) / 6); wallRoom(H, { warm: 0.2 + 0.3 * k }); box(24, 108, 104, 10, '#5a4030', CLAY, 1, 1.4); for (const x of [36, 116]) seg(x, 118, x, H, CLAY, 1, 3.4); haze(62, 84, 90, 0.6 * (1 - 0.7 * k), PAUL); lamp(78, 108, 1.9, now, lerp(1, 0.32, k)); const X = [172, 230, 288, 346], A = [[122, 98], [146, 130], [160, 182]]; const q0 = ramp(s, 0.4, 1.4); K.stream((t) => [lerp(118, 176, t), 100 + 84 * t * t], q0, now, { w: 3.4 }); seg(150, 192, 372, 200, BRONZE, 1, 6); seg(150, 188, 372, 196, '255,214,130', q0, 2.4); X.forEach((x, n) => { const q = ramp(k, 0.1 + n * 0.17, 0.4 + n * 0.17); K.stream((t) => [x + 6, lerp(200, 222, t)], q, now, { w: 2.2, n: 2 }); lamp(x + 4, 238, 1.05, now + n, q * 1.25); haze(x, 226, 60, 0.6 * q, '244,176,96'); one(x + 6, 258, 6.4, LAMP, 0.35 + 0.65 * q); }); me(40, 250, lerp(10, 6.4, k), now, 1 - 0.35 * k);
    },
    speak({ s, now }) {
      // 他念经卷上那一句，字里的光进了他，又从他说出去
      const H = 226; wallRoom(H, { warm: 0.4 }); lamp(60, 96, 0.9, now); box(34, 97, 52, 5, '#5a4030', CLAY, 1, 1); papyrus(108, 146, 142, 84, { cols: 2 }); table(108, 200, 156, 40); const a = ramp(s, 0.4, 2), b = ramp(s, 2.2, 4); haze(108, 146, 110, 0.6 * a); flow((t) => [lerp(140, 216, t), lerp(140, 196, t) - Math.sin(Math.PI * t) * 16], now, { n: 7, k: a, sp: 0.35, r: 2.2 }); me(222, 200, 11, now); haze(222, 200, 90, 0.7 * b); [[290, 176], [312, 204], [296, 234], [340, 186], [346, 222], [374, 200], [372, 240]].forEach(([x, y], n) => { flow((t) => [lerp(236, x - 8, t), lerp(200, y, t) - Math.sin(Math.PI * t) * 12], now, { n: 4, k: ramp(s, 2.2 + n * 0.3, 3.6 + n * 0.3), sp: 0.3, ph: n * 0.17, r: 1.9 }); one(x, y, 6.6, LAMP, 0.4 + 0.6 * ramp(s, 3 + n * 0.3, 4.4 + n * 0.3)); });
    },
    rise({ s, now }) {
      // 先有一团金光从开着的石墓里升起来；跟着，地上一圈圈灭掉的光也亮了，一同升上去
      const H = 206, a = ramp(s, 0.4, 2.8), k = ramp(s, 2.8, 7); sky(1 - 0.3 * a); dawn(0.35 * a); hills(H - 6, L, R, 0.9); ground(H - 4); poly([[-10, H + 20], [10, 160], [56, 130], [110, 132], [150, 164], [168, H + 20]], '#1f2b52', PALE, 1, 1.7); box(52, 164, 50, 60, '#060913', PALE, 1, 1.8); at(138, H - 2, 0, () => { ell(0, 0, 27, 27); fill('#2b3759'); ink(PALE, 1, 1.8); ell(0, 0, 21, 21); ink(PALE, 0.35, 1); }); const gx = lerp(78, 200, a), gy = lerp(196, 50, a); haze(gx, gy, 60 + 150 * a, 0.95); light(gx, gy, 9 + 9 * a, GOLD, 1); [[190, 240], [226, 252], [262, 238], [298, 252], [334, 240], [370, 250], [150, 254], [440, 244], [-40, 250], [-100, 242], [500, 252]].forEach(([x, y], n) => { const q = ramp(s, 2.8 + (n % 7) * 0.25, 5.6 + (n % 7) * 0.25); ring(x, y, 7, ASH, 0.95 * (1 - q), 1.5); const X = lerp(x, 200 + (x - 200) * 0.8, q), Y = lerp(y, 110 + (n % 3) * 26, q); if (q > 0) { haze(X, Y, 44, 0.6 * q); light(X, Y, 7, n === 0 ? PAUL : n % 3 ? LAMP : '255,236,196', cl(q * 2)); } });
    },
    spread({ s, now }) {
      // 一家亮了传两家，两家传四家，灯一层层铺满山坡，感谢往上升
      sky(0.9); hills(120, L, R, 0.7); ground(126, 0.35); const T = [[[200, 246]], [[132, 214], [272, 212]], [[72, 186], [168, 180], [238, 178], [334, 184]], [[24, 158], [86, 154], [136, 150], [184, 148], [224, 150], [270, 148], [322, 154], [378, 158]], [[-60, 176], [-130, 152], [-210, 170], [460, 176], [540, 152], [620, 170], [-300, 150], [710, 150]]]; T.forEach((row, r) => row.forEach(([x, y], n) => { const q = ramp(s, 0.3 + r * 1.3, 1.3 + r * 1.3), z = 1 - r * 0.15, up = r && r < 4 ? T[r - 1][Math.floor(n / 2)] : null; if (up) { const f = (t) => [lerp(up[0], x, t), lerp(up[1] - 8, y - 8, t) - Math.sin(Math.PI * t) * 16], P = []; for (let m = 0; m <= 12 * q; m++) P.push(f(m / 12)); if (P.length > 1) { path(P); ink(GOLD, 0.6, 1.4); } } haze(x, y - 12, 60 * z, 0.6 * q); tileHouse(x, y, 40 * z, 28 * z, q); if (r > 1 && r < 4) flow((t) => [x + Math.sin(t * 5 + n) * 5, lerp(y - 34 * z, 6, t)], now, { n: 3, k: ramp(s, 5, 7), sp: 0.16, ph: n * 0.23 + r * 0.4, r: 1.8 }); })); haze(200, -10, 230, 0.6 * ramp(s, 5, 7.4)); me(162, 252, 8, now); one(236, 254, 6, TIM);
    },
    crumble({ s, now }) {
      // 日子一天天过去，屋子的外墙一块块剥落；里面的灯却一天比一天亮
      const H = 224, k = cl(s / 7.6), d = (k * 3) % 1, u = k >= 1 ? 0 : Math.max(0, Math.sin(TAU * d)); sky(1 - 0.5 * u); dawn(0.5 * u); if (u > 0) light(lerp(20, 380, cl(d * 2)), 70 - Math.sin(Math.PI * cl(d * 2)) * 34, 9, GOLD, u); hills(H - 4, L, R, 0.8); ground(H); haze(200, 160, 90 + 130 * k, 0.4 + 0.55 * k); g.fillStyle = `rgba(255,214,130,${0.35 + 0.6 * k})`; g.fillRect(104, 92, 192, H - 92); lamp(206, 184, 1.2 + 1 * k, now, 1); box(176, 184, 60, 8, '#5a4030', CLAY, 1, 1.2); for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) { const x = 96 + c * 23.2 + (r % 2 ? -8 : 0), y = 90 + r * 22.6, z = ((r * 9 + c) * 0.618) % 1, mid = Math.abs(c - 4) + Math.abs(r - 3.4), at0 = 0.12 + z * 0.55 + mid * 0.055, q = cl((k - at0) / 0.14); if (at0 > 0.84 || q <= 0) block(x, y, 23.4, 22.8, PALE, '#2b3a68'); else if (q < 1) at(x + 12, lerp(y + 11, H + 10, q * q), q * 1.4 * (z > 0.5 ? 1 : -1), () => block(-12, -11, 23, 22, PALE, '#2b3a68')); else if (r > 1) poly([[x + z * 14 - 6, H + 12], [x + 4, H + 3], [x + 18, H + 5], [x + 22, H + 12]], '#2b3a68', PALE, 0.8, 1); } box(82, 82, 236, 9, '#33467a', PALE, 1, 1.4); me(56, 250, 8, now); far(now);
    },
    scale({ s, now }) {
      // 天平：左边一颗小石子；右边一块沉沉的金子放上去，横梁一下子压到底
      const H = 236, d = ramp(s, 1.4, 3), t = ramp(s, 3, 5.4), wob = Math.sin((s - 5.4) * 5) * 0.08 * Math.exp(-Math.max(0, s - 5.4) * 1.6) * (s > 5.4 ? 1 : 0); scene(H, 0.7, 0.5); haze(300, 160, 170, 0.95 * t); balance(200, H, 104, 170, lerp(-0.35, 1.5, t) + wob, () => K.rock(0, 2, 24, 17, '196,120,112', '#4a3440'), d >= 1 ? () => { poly([[-28, 2], [-34, -14], [-22, -34], [2, -42], [26, -34], [34, -14], [28, 2]], '#b98534', '255,232,170', 1, 1.8); path([[-22, -34], [-8, -16], [-28, 2]]); ink('255,240,200', 0.7, 1.2); path([[-8, -16], [34, -14]]); ink('255,240,200', 0.7, 1.2); path([[2, -42], [-8, -16]]); ink('255,240,200', 0.7, 1.2); } : null); if (d < 1) { const y = lerp(-20, 128, d * d); haze(301, y, 80, 0.9); poly([[-28, 2], [-34, -14], [-22, -34], [2, -42], [26, -34], [34, -14], [28, 2]].map(([a, b]) => [301 + a, y + b]), '#b98534', '255,232,170', 1, 1.8); } me(40, 246, 8.6, now); one(66, 252, 6); far(now);
    },
    fade({ s, now }) {
      // 看得见的城、神庙、船，一样样淡下去；原先看不见的那片光，慢慢显出来
      const k = ramp(s, 1.2, 7); sky(1 - 0.5 * k); hills(182, L, R, 0.9 * (1 - 0.7 * k)); haze(200, 100, 290, 0.95 * k); if (k > 0.3) rays(200, 100, 40, 150, now, (k - 0.3) * 1.3); light(200, 100, 30 * k, GOLD, k); fade(1 - 0.86 * k, () => { g.fillStyle = '#111a33'; g.fillRect(L, 180, R - L, 20); K.colony(200, 196, 1.02, 1); temple(-100, 194, 100, 74, 1); temple(500, 194, 100, 74, 1); water(2, 7, 0.05, 196); K.boat(66, 244, 0.6, now); K.boat(330, 250, 0.5, now, 1, -1); }); fade(k, () => { ground(236, 0.4); }); me(176, 256, 8.6, now); one(202, 260, 6.4); one(226, 256, 6.4); haze(200, 256, 70, 0.6 * k);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
