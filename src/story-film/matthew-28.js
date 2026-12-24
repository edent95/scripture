// 《马太福音》第 28 章故事版的画面，也是这卷书的最后一章：地震、滚开的石头、空的石台、加利利的山、最后的吩咐。
// 颜色照《马可福音》第 16 章：耶稣 金，妇女 很浅的粉，门徒 灯黄，彼得 橙；兵丁 红、祭司长 淡紫、彼拉多 紫加一条窄金额带照第 27 章。
// 天使只是一团白光，没有衣服形状；兵丁编的说法整块用虚线框着，和真的发生的事分开。收尾照《马可》最后一刻，多一层：每一点旁边都有一点金。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, HOLY, RND, STONE, WOOD } from './luke-19.js';
import { PETER, PHAR } from './luke-22.js';
import { WOMAN, markProps } from './mark-13.js';
import { tombKit } from './mark-15.js';

export const BEATS = [
  { at: '来看坟墓', set: 'walk', dur: 7, p: {} },
  { at: '忽然发生了大地震', set: 'roll', dur: 8, p: {} },
  { at: '他的样子像闪电', set: 'roll', dur: 6.5, p: { flash: 1, z: 1.35, cx: 186, cy: 150 } },
  { at: '变得像死人一样', set: 'roll', dur: 7, p: { flash: 0, faint: 1, z: 1.2, cx: 232, cy: 170 } },
  { at: '我知道你们找的是', set: 'roll', dur: 6.5, p: { flash: 0, faint: 1, wom: 1 } },
  { at: '来看安放他的地方', set: 'cave', dur: 7, p: {} },
  { at: '要比你们先到加利利去', set: 'ahead', dur: 7.5, p: {} },
  { at: '又害怕又非常欢喜', set: 'run', dur: 7.5, p: {} },
  { at: '你们好', set: 'meet', dur: 7, p: {} },
  { at: '抱住他的脚', set: 'meet', dur: 6.5, p: { bow: 1, z: 1.4, cx: 226, cy: 196 } },
  { at: '去告诉我的弟兄', set: 'meet', dur: 7, p: { tell: 1 } },
  { at: '卫兵中有几个进了城', set: 'report', dur: 7, p: {} },
  { at: '拿了很多银子给士兵', set: 'silver', dur: 7, p: {} },
  { at: '他的门徒夜里来', set: 'story', dur: 7.5, p: {} },
  { at: '传到总督耳朵里', set: 'smooth', dur: 7, p: {} },
  { at: '这个说法在犹太人中间流传', set: 'spread', dur: 8, p: {} },
  { at: '指定给他们的那座山', set: 'climb', dur: 7.5, p: {} },
  { at: '但也有人疑惑', set: 'top', dur: 7, p: {} },
  { at: '天上和地上所有的权柄', set: 'top', dur: 7.5, p: { sky: 1 } },
  { at: '使所有的民族都作门徒', set: 'nations', dur: 8, p: {} },
  { at: '圣灵的名给他们施洗', set: 'water', dur: 7.5, p: {} },
  { at: '遵守我吩咐你们的一切', set: 'teach', dur: 7.5, p: {} },
  { at: '我天天和你们在一起', set: 'last', dur: 12, p: {} },
];
const CAM = { z: 1, cx: 200, cy: 145 };
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), roll: { flash: 0, faint: 0, wom: 0, ...CAM }, meet: { bow: 0, tell: 0, ...CAM }, top: { sky: 0 } };

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const M = markProps(K), { box, coin, curve, dais, day, dis, fade, far, foe, folk, gaze, gold, ground, haze, house, jerusalem, lamp, line, moon, olive, one, peter, priest, prints, quad, road, room, say, scroll, shape, spear, sun, tufts, wom } = M;
  const { tomb } = tombKit(K, M);
  const cam = (p, f) => { g.save(); g.translate(200 - p.cx * p.z, 145 - p.cy * p.z); g.scale(p.z, p.z); f(); g.restore(); };
  const P7 = curve([-80, 262], [60, 206], [150, 276], [272, 214]);
  /** 天使：一大片柔和的白光，几道垂直的细光，没有实心的点，没有形状 */
  const white = (x, y, now, a = 1, k = 1, flash = 0) => { if (a <= 0.01) return; haze(x, y, (80 + 70 * flash) * k, (64 + 50 * flash) * k, a * (1 + 0.5 * flash), HOLY); fade(a, () => { for (let n = 0; n < 11; n++) { const e = (n - 5) * 7 * k, h = (40 - Math.abs(n - 5) * 5 + Math.sin(now * 0.9 + n * 1.9) * 4) * k * (1 + flash * 0.6); for (let m = 0; m < 6; m++) seg(x + e, y + lerp(-h, h, m / 6), x + e, y + lerp(-h, h, (m + 1) / 6), HOLY, (n % 2 ? 0.75 : 0.45) * Math.sin(Math.PI * ((m + 0.5) / 6)), 1.2); } haze(x, y, 58 * k, 46 * k, 1, HOLY); haze(x, y, 38 * k, 32 * k, 0.8, HOLY); }); };
  const two = (x, y, now, r = 7, a = 1) => { wom(x, y, r, a); wom(x - 28, y + 9, r, a); };
  const guard = (x, y, a = 1, tilt = 0) => { foe(x, y, 5.4, a); spear(x + 9, y + 13, 56, tilt, Math.max(a, 0.6)); };
  const pilateKing = (x, y, now) => M.king(x, y, 7.6, 1, now);
  const lake = () => { hills(104, L, R, 1); g.fillStyle = '#22304e'; g.fillRect(L, 103, R - L, 500); shape([[270, 150], [320, 130, 440, 134], [R, 130], [R, 196], [440, 200, 330, 196], [262, 180, 270, 150]]); g.closePath(); fill('#2f5a8e'); ink('176,214,252', 1, 1.5); for (let n = 0; n < 9; n++) seg(330 + n * 40, 150 + (n % 3) * 12, 350 + n * 40, 150 + (n % 3) * 12, '176,214,252', 0.6, 1); };
  const mountain = () => { shape([[-60, 300], [20, 220, 110, 130], [150, 92, 206, 84], [262, 92, 300, 150], [360, 240, 420, 300]]); g.closePath(); fill('#2c3a5c'); ink(STONE, 1, 1.6); for (let n = 0; n < 22; n++) { const [a, b] = RND[n + 14], y = 130 + b * 120, x = 206 + (a - 0.5) * (y - 90) * 1.3; path([[x, y], [x + 9, y - 6], [x + 20, y + 1]]); ink(STONE, 0.3, 0.9); } };


  return {
    walk({ s, now }) {
      const k = ramp(s, 0, 6.4); day(lerp(0.12, 0.4, k)); dawn(0.35 + 0.65 * k); hills(146, L, R, 1); g.fillStyle = '#1c2744'; g.fillRect(L, 145, R - L, 500); jerusalem(48, 176, 0.5, now, { lit: 0.2 }); for (const [x, z] of [[200, 0.8], [404, 1]]) olive(x, 176, z, now); tomb(310, 192, 0.62, { shut: 1 }); for (const x of [256, 366]) { foe(x, 188, 3.8); spear(x + 6, 196, 34, 0); } road(P7, 32, 10); const t = lerp(0.12, 0.6, k); prints(P7, t - 0.1, WOMAN, 1, 0.05); for (let n = 0; n < 2; n++) { const [x, y] = P7(t - n * 0.085); haze(x, y - 9, 30, 24, 0.8, WOMAN); wom(x, y - 9, 7); } tufts(200, 70, now, 60);
    },
    roll({ s, now, p, B }) {
      cam(p, () => {
        const first = B.at.startsWith('忽然发生'), down = first ? ramp(s, 1.6, 3.4) : 1, o = first ? ramp(s, 3.2, 5.4) : 1, j = first ? Math.sin(now * 31) * 3 * (1 - ramp(s, 4.4, 6)) : 0; day(0.35); dawn(0.8); far(196, 0.6); g.save(); g.translate(j, j * 0.5); ground(214, '#1d2743'); if (first) for (let r = 0; r < 4; r++) { const P = []; for (let x = L; x <= R; x += 8) P.push([x, 226 + r * 17 + Math.sin(x * 0.06 - s * 4 + r) * 4 * (1 - ramp(s, 4.4, 6.4))]); line(P, STONE, 0.4, 1.2); } tomb(250, 214, 1.4, { shut: 1 - o, glow: o * 0.7 }); // 地在震，一团白光落下来，石头滚到一边，光笼着石头的上半边
        g.restore(); const sx = lerp(251, 163, o), sy = lerp(126, 134, o), x = sx, y = lerp(-60, sy, down), fl = p.flash * (0.55 + 0.45 * Math.max(0, Math.sin(now * 3.1)) ** 6); if (down < 1) for (let n = 0; n < 9; n++) seg(x + (n - 4) * 8, -80, x + (n - 4) * 8, y - 14, HOLY, 0.4 * (1 - Math.abs(n - 4) / 6), 1.2); white(x, y + 12 * down, now, 1, 1.3, fl);
        if (p.flash > 0.01) { for (let n = 0; n < 5; n++) { const t = -Math.PI * (0.06 + n * 0.22), q = (now * 0.7 + n * 0.37) % 1, a = p.flash * (q < 0.55 ? 1 : 0.45), P = []; for (let m = 0; m <= 5; m++) { const d = 30 + m * 17; P.push([x + Math.cos(t) * d + (m % 2 ? 6 : -6) * Math.sin(t), y + Math.sin(t) * d * 0.8 - (m % 2 ? 6 : -6) * Math.cos(t)]); } line(P, HOLY, a, 2); } for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 30], q = (now * 0.12 + b) % 1; ell(40 + a * 300 + Math.sin(now + n) * 5, 30 + q * 230, 1.6 + c, 1.6 + c); fill(`rgba(244,248,255,${p.flash * 0.9 * Math.sin(Math.PI * q)})`); } }
        const f = p.faint, sh = f > 0 ? Math.sin(now * 23) * 2.6 * (1 - ramp(s, 3, 5)) * (p.wom > 0 ? 0 : 1) : 0; [[300, 236], [330, 250], [362, 234], [270, 252]].forEach(([u, v], n) => { const q = p.wom > 0 ? 1 : f > 0 ? ramp(s, 2.6 + n * 0.4, 5 + n * 0.4) : 0; foe(u + sh, v + q * 4, 5.6, 1 - q * 0.82); if (q > 0.5) ring(u, v + 4, 6.6, FOE, 0.6, 1.2); at(u + 9 + sh, v + 13, q * 1.5, () => spear(0, 0, 58, 0, 0.95)); });
        if (p.wom > 0.01) { two(62, 238, now, 7, p.wom); say(x, y, Math.PI * 0.72, now, HOLY, p.wom, 92, 20, 0.4); }
      });
    },
    cave({ s, now }) {
      cam({ z: 1.12, cx: 180, cy: 160 }, () => {
        g.fillStyle = '#1a2240'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 90; n++) { const [a, b, c, d] = RND[n + 100], x = L + a * (R - L), y = -80 + b * 280; path([[x, y], [x + 8 + c * 14, y - 5 - d * 5], [x + 24 + c * 14, y + 1]]); ink(STONE, 0.18, 0.8); } shape([[L, 50], [40, 30, 200, 36], [400, 30, R, 52]]); ink(STONE, 0.6, 1.4); g.fillStyle = '#262e4a'; g.fillRect(L, 214, R - L, 500); seg(L, 214, R, 214, STONE, 0.8, 1.2); { const q = g.createLinearGradient(0, 112, 0, 214); q.addColorStop(0, 'rgba(190,150,116,0.9)'); q.addColorStop(1, 'rgba(250,216,150,1)'); box(6, 116, 60, 98, q, STONE, 1, 2.2); }
        box(104, 118, 172, 52, '#0d1328', STONE, 0.8, 1.5); quad([[96, 170], [284, 170], [292, 182], [88, 182]], '#4a5070', STONE, 1, 1.4); box(92, 182, 196, 32, '#343b58', STONE, 0.9, 1.2); const see = ramp(s, 1.8, 4.4); haze(186, 164, 90 * see + 1, 40 * see + 1, see, GOLD); if (see > 0.02) { g.setLineDash([5, 5]); ell(190, 158, 82, 9); ink(GOLD, see * (0.7 + 0.3 * Math.sin(now * 1.4)), 1.8); g.setLineDash([]); } // 安放他的那块石台空着
        for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 5], w = (now * 0.16 + b) % 1; light(114 + a * 152, 162 - w * 40, 1.8, GOLD, see * Math.sin(Math.PI * w)); } const q = ramp(s, 0.4, 2.8); for (const [u, v] of [[64, 238], [36, 246]]) { wom(lerp(-20, u, q), v, 6.8); gaze(lerp(-20, u, q) + 8, v - 6, 150, 166, WOMAN, see, 0.08, 0.92, 9); }
      });
    },
    ahead({ s, now }) {
      day(0.75); dawn(0.4); hills(104, L, R, 1); g.fillStyle = '#22304e'; g.fillRect(L, 103, R - L, 500); shape([[214, 122], [262, 108, 326, 112], [400, 116, 392, 136], [350, 152, 276, 148], [212, 146, 214, 122]]); g.closePath(); fill('#2f5a8e'); ink('176,214,252', 1, 1.6); for (let n = 0; n < 5; n++) seg(244 + n * 24, 124 + (n % 3) * 8, 266 + n * 24, 124 + (n % 3) * 8, '176,214,252', 0.7, 1); for (const [x, y, z] of [[330, 108, 0.26], [354, 110, 0.32], [384, 112, 0.28]]) house(x, y, z, now, { stair: 0, lit: 1 }); at(300, 136, 0, () => { g.scale(0.24, 0.24); K.ship({ sail: 1 }); }); // 他要先到湖边的加利利去；这句话是带给门徒的
      const P = curve([40, 268], [180, 262], [120, 176], [246, 150]); road(P, 34, 8); const k = ramp(s, 0.4, 3.6), [gx, gy] = P(lerp(0.5, 0.97, k)); prints((q) => P(lerp(0.4, lerp(0.5, 0.94, k), q)), 1, GOLD, 1, 0.12); haze(gx, gy - 8, 60, 44, 1); gold(gx, gy - 7, now, 6.4); house(56, 226, 1.02, now, { stair: 0, lit: 0.7 }); [[98, 240], [112, 254], [78, 250], [130, 242], [60, 256], [96, 264], [146, 256], [160, 244], [176, 256], [42, 246], [128, 264]].forEach(([x, y], n) => { (n ? dis : peter)(x, y, 4.8); if (n % 3 === 0) gaze(x + 6, y - 8, gx, gy, LAMP, ramp(s, 3.4, 5.6), 0.08, 0.92, 10); });
    },
    run({ s, now }) {
      day(0.6); dawn(0.8); far(186, 0.6); ground(200, '#202b48'); tomb(64, 204, 0.8, { shut: 0, glow: 0.9 }); for (const [x, y, z] of [[330, 186, 0.5], [372, 188, 0.6], [416, 188, 0.6]]) house(x, y, z, now, { stair: 0, lit: 0.6 }); tufts(214, 70, now, 60); const k = ramp(s, 0.4, 6); [[306, 226], [262, 246]].forEach(([ex, ey], n) => { const q = cl(k * 1.1 - n * 0.08), sh = Math.sin(now * 17 + n * 2) * 1.8, x = lerp(86, ex, q) + sh, y = lerp(212, ey, q) - Math.abs(Math.sin(now * 7 + n)) * 5; prints((u) => [lerp(90, x - 10, u), lerp(222, ey + 13, u)], q, WOMAN, 1, 0.07); haze(x, y, 48 * q + 10, 38 * q + 8, 1, '255,206,150'); wom(x, y, 7.2); for (let m = 0; m < 5; m++) { const u = (now * 0.7 + m / 5 + n * 0.1) % 1; light(x - 8 - u * 52, y + 2 - Math.sin(u * 5 + m) * 9, 2 * (1 - u), GOLD, q * (1 - u)); } for (let m = 0; m < 2; m++) { const X = x + 14 + m * 6; shape([[X, y - 8], [X + 4, y - 3, X, y], [X - 4, y + 4, X, y + 8]]); ink(WOMAN, (0.75 - m * 0.3) * q, 1.5); } }); // 发抖的边、暖起来的光：又怕又欢喜，一路跑
    },
    meet({ s, now, p }) {
      cam(p, () => { day(0.65); dawn(0.9); far(150); ground(156, '#212c49'); jerusalem(330, 152, 0.36, now, { lit: 0.5 }); for (const [x, z] of [[30, 1], [96, 0.7], [250, 0.7]]) olive(x, 172, z, now); tufts(190, 80, now, 90); const P = curve([-60, 268], [90, 220], [210, 260], [460, 190]); road(P, 40, 24); const first = !p.bow && !p.tell, k = first ? ramp(s, 1, 3.4) : 1, x = 236, y = 210; haze(x, y, 120 * k + 1, 90 * k + 1, k); gold(lerp(300, x, k), lerp(200, y, k), now, 10, k); if (first) say(x, y, Math.PI, now, GOLD, ramp(s, 3, 4), 80, 20, 0.4); const b = p.bow; [[118, 226], [90, 236]].forEach(([u, v], n) => { const w = first ? lerp(-30 - n * 28, u, ramp(s, 0, 2.6)) : u, X = lerp(w, 212 + n * 48, b), Y = lerp(v, 242 + n * 2, b); prints((q) => [lerp(-60, X - 10, q), lerp(256, Y + 12, q)], 1 - b, WOMAN, 0.8, 0.12); wom(X, Y, 7, 1); if (b > 0.01) haze(X, Y + 9, 40 * b, 9 * b, 1, WOMAN); }); // 她们低到他跟前
        if (p.tell > 0.01) { say(x, y, Math.PI * 0.85, now, GOLD, p.tell, 60, 18, 0.4); fade(p.tell, () => { haze(118, 92, 120, 60, 1, '70,120,180'); shape([[34, 80], [58, 52, 84, 62], [110, 40, 138, 60], [170, 48, 204, 80]]); g.closePath(); fill('#2c3a5c'); ink(STONE, 0.9, 1.3); shape([[40, 92], [62, 76, 92, 82], [120, 74, 146, 80], [188, 78, 198, 94], [178, 112, 140, 106], [104, 118, 80, 108], [44, 110, 40, 92]]); g.closePath(); fill('#2f5a8e'); ink('176,214,252', 1, 1.6); for (let n = 0; n < 4; n++) seg(80 + n * 22, 88 + (n % 2) * 9, 94 + n * 22, 88 + (n % 2) * 9, '176,214,252', 0.8, 1); for (let n = 0; n < 11; n++) dis(48 + n * 14, 126 + (n % 2) * 8, 3.8); house(54, 78, 0.24, now, { stair: 0, lit: 1 }); house(162, 78, 0.24, now, { stair: 0, lit: 1 }); gold(118, 70, now, 6); }); } });
    },
    report({ s, now }) {
      room(now, { FY: 178, door: 40, open: 1 }); lamp(210, 104, now, 1, 1.1); seg(194, 110, 226, 110, WOOD, 1, 3); [[270, 196], [300, 184], [332, 200], [290, 222], [324, 234], [356, 220]].forEach(([x, y]) => priest(x, y, 6)); const t = ramp(s, 0.2, 2.4), k = ramp(s, 2.6, 4.6); for (let n = 0; n < 3; n++) { const x = lerp(-20, 118 - n * 28, t) + Math.sin(now * 19 + n) * 1.4, y = 222 + (n % 2) * 16; guard(x, y); say(x, y, -0.15, now * 1.2 + n * 0.5, FOE, ramp(s, 2, 3), 70, 12, 0.35); } fade(k, () => { haze(212, 58, 96, 44, 1, HOLY); tomb(220, 82, 0.5, { shut: 0, glow: 1 }); haze(189, 60, 30, 24, 1, HOLY); haze(189, 60, 18, 15, 0.8, HOLY); }); // 三个兵抢着说；他们看见的，浮在屋子当中
    },
    silver({ s, now }) {
      room(now, { FY: 178 }); lamp(60, 104, now, 1, 1.1); seg(44, 110, 76, 110, WOOD, 1, 3); lamp(340, 104, now, 1, 1.1); seg(324, 110, 356, 110, WOOD, 1, 3); [[296, 192], [326, 184], [352, 202], [316, 216], [346, 236]].forEach(([x, y]) => priest(x, y, 6)); for (const [x, y] of [[92, 204], [62, 220], [98, 240]]) guard(x, y); const N = []; for (let r = 0; r < 8; r++) for (let c = 0; c < 10 - r; c++) N.push([200 + (c - (9 - r) / 2) * 15, 244 - r * 8.4]); N.forEach(([X, Y], n) => { const q = cl((s - 0.6 - n * 0.075) / 0.7); if (q > 0) coin(lerp(308, X, q), lerp(200, Y, q) - Math.sin(q * Math.PI) * 40, 6.8); }); haze(200, 214, 90, 60, 0.4, '190,206,240'); // 比三十块多得多的一堆
    },
    story({ s, now }) {
      room(now, { FY: 178 }); [[316, 208], [346, 196], [338, 230]].forEach(([x, y], n) => { priest(x, y, 6); say(x, y, Math.PI, now + n, PHAR, 1, 60, 12, 0.35); }); for (const [x, y] of [[76, 208], [48, 224], [88, 238]]) guard(x, y); const k = ramp(s, 0.6, 2.6), m = ramp(s, 2.4, 5.6); fade(k, () => { g.fillStyle = '#080d1c'; g.fillRect(84, 48, 232, 106); ink(PHAR, 1, 0); g.setLineDash([6, 4]); quad([[84, 48], [316, 48], [316, 154], [84, 154]], 'rgba(0,0,0,0)', PHAR, 0.9, 1.6); g.setLineDash([]); moon(112, 68, 7); tomb(214, 146, 0.68, { shut: 1 - m }); for (const x of [272, 292]) { foe(x, 140, 4, 0.35); } g.setLineDash([3, 3]); for (let n = 0; n < 3; n++) ring(lerp(96, 130 + n * 15, ramp(s, 1.6, 4)), 134 + (n % 2) * 6, 5, LAMP, 1, 1.5); g.setLineDash([]); }); // 编出来的事，整块用虚线框着：看守的睡着了，几个人摸黑来搬石头
    },
    smooth({ s, now }) {
      room(now, { FY: 178 }); const k = ramp(s, 0.6, 2.8), m = ramp(s, 3, 5.6); dais(330, 166, 1); pilateKing(286, 148, now); [[214, 214], [240, 230], [206, 240]].forEach(([x, y], n) => { priest(x, y, 6.2); say(x, y, -1.0, now + n * 0.6, PHAR, m, 66, 12, 0.35); }); for (let n = 0; n < 3; n++) guard(78 - (n % 2) * 26, 200 + n * 20); { const P = []; for (let q = 0; q <= k; q += 0.03) P.push([lerp(90, 270, q), 120 - Math.sin(q * Math.PI) * 40 + Math.sin(q * 24 + now * 3) * 6 * (1 - m)]); if (P.length > 1) line(P, FOE, 0.95 * (1 - m * 0.75), 2); } if (m > 0) for (let n = 0; n < 2; n++) { g.beginPath(); g.ellipse(150, 220, 26 + n * 8, 56 + n * 8, 0, -1, 1); ink(PHAR, m * (1 - n * 0.35), 2.6); } // 风声传到总督那里，祭司长替他们挡着
    },
    spread({ s, now }) {
      const k = ramp(s, 0.6, 7); sky(0.7); dawn(0.25); hills(96, L, R, 0.8); ground(104, '#17203c'); const C = [70, 236]; for (let n = 0; n < 24; n++) { const [a, b] = RND[n + 60], r = Math.floor(n / 8), x = -200 + (n % 8) * 122 + a * 30 + r * 34, y = 142 + r * 42 + b * 8; if (Math.abs(x - 70) < 60 && y > 200) continue; const q = ramp(k, Math.hypot(x - 70, y - 236) / 640, Math.hypot(x - 70, y - 236) / 640 + 0.16); house(x, y, 0.42 + r * 0.12, now, { stair: 0, lit: 0.1 + 0.6 * q }); folk(x + 22, y + 9, 4.4, 0.35 + 0.65 * q); if (q > 0.02) say(x + 22, y + 9, -0.5, now + n, FOE, q, 30, 7, 0.45); } for (let n = 0; n < 3; n++) guard(C[0] + n * 26 - 26, C[1] + (n % 2) * 12); for (let n = 0; n < 9; n++) coin(C[0] - 30 + n * 10, C[1] + 30, 4.6); for (let n = 0; n < 4; n++) { const q = (now * 0.12 + n / 4) % 1; ell(C[0], C[1], 40 + q * 420, 18 + q * 150); ink(FOE, k * 0.8 * (1 - q), 1.8); } // 同一句话，一家传一家
    },
    climb({ s, now }) {
      const k = ramp(s, 0.2, 6.4); day(0.7); dawn(0.35); lake(); mountain(); const P = curve([20, 262], [150, 270], [110, 176], [204, 92]); road(P, 22, 6); prints(P, k * 0.86, LAMP, 0.9, 0.05); for (let n = 0; n < 11; n++) { const t = Math.max(0.01, lerp(0.06, 0.94, k) - n * 0.05), [x, y] = P(t); (n ? dis : peter)(x, y - 6, 5); } haze(206, 74, 70 * k + 1, 50 * k + 1, 0.8 * k); // 十一盏灯，一个接一个上山
    },
    top({ s, now, p, B }) {
      const f = B.at.startsWith('但也有人'), b = f ? ramp(s, 2.4, 4.4) : 1, w = p.sky; day(0.7); dawn(0.4); hills(150, L, R, 0.9); g.fillStyle = '#22304e'; g.fillRect(L, 149, R - L, 500); if (w > 0) { const q = ramp(s, 0.4, 5); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n + 90], x = L + a * (R - L), y = -70 + c * 190; light(x, y, 1 + d * 1.8, GOLD, w * ramp(q, Math.abs(x - 200) / 900, Math.abs(x - 200) / 900 + 0.4)); } for (let n = 0; n < 4; n++) { const u = (now * 0.16 + n / 4) % 1; ell(200, 150, 40 + u * 420, 20 + u * 200); ink(GOLD, w * q * 0.85 * (1 - u), 2); } for (let n = 0; n < 12; n++) { const [a, c] = RND[n + 20], x = -300 + n * 88 + a * 20; if (x > 60 && x < 330) continue; house(x, 178 + c * 20, 0.34, now, { stair: 0, lit: q }); } } shape([[-40, 320], [20, 226, 104, 200], [200, 176, 296, 200], [380, 226, 440, 320]]); g.closePath(); fill('#2c3a5c'); ink(STONE, 1, 1.6); haze(200, 150, 130, 90, 1); gold(200, lerp(150, 156, w), now, 11); [[88, 236], [112, 222], [138, 238], [160, 222], [180, 244], [208, 228], [234, 244], [250, 222], [276, 238], [304, 224], [322, 240]].forEach(([x, y], n) => { const doubt = n === 0 || n === 9 || n === 10; if (doubt) { const j = f ? Math.sin(now * 2.4 + n) * 4 : 0; dis(x + j + (x < 200 ? -20 : 20) * b * (f ? 1 : 0.4), y - 8, 5.4, f ? 0.62 + 0.3 * Math.sin(now * 3 + n * 2) : 0.8); return; } const Y = lerp(y, 252 + (n % 2) * 9, b); haze(x, Y + 7, 26 * b + 1, 7 * b + 1, b, n === 5 ? PETER : LAMP); (n === 5 ? peter : dis)(x, Y, 5.4); }); // 多数低下去；边上几个站着，光晃来晃去
    },
    nations({ s, now }) {
      const k = ramp(s, 0.4, 6.4); day(0.6); dawn(0.5); hills(104, L, R, 1); g.fillStyle = '#22304e'; g.fillRect(L, 103, R - L, 500); const C = [200, 180], E = [[-300, 200], [-150, 140], [-60, 250], [44, 134], [52, 226], [140, 268], [262, 268], [348, 226], [356, 134], [480, 240], [620, 150]], H = ['120,206,190', '236,158,96', '226,150,190', '170,200,250', '222,206,120', '178,216,112']; E.forEach(([x, y], n) => { const W = curve(C, [lerp(200, x, 0.25) + (n % 2 ? 26 : -26), lerp(180, y, 0.3) + 22], [lerp(200, x, 0.7) + (n % 2 ? -24 : 24), lerp(180, y, 0.7) - 22], [x, y]), pts = []; for (let q = 0; q <= k; q += 0.04) pts.push(W(q)); if (pts.length > 1) { line(pts, '108,98,104', 0.8, 9); line(pts, '222,190,130', 0.35, 1.2); } const c = H[n % 6], m = ramp(k, 0.8, 1); house(x - 14, y - 4, 0.44, now, { stair: 0, lit: 0.15 + 0.85 * m }); for (let i = 0; i < 6; i++) one(x + Math.cos(i * 1.05) * 24, y + Math.sin(i * 1.05) * 13, c, 4, 0.35 + 0.6 * m); haze(x, y, 50 * m + 1, 34 * m + 1, m, c); const [u, v] = W(k * 0.93); (n === 5 ? peter : dis)(u, v, 5.4); }); haze(200, 180, 60, 40, 1); gold(200, 180, now, 9); // 十一条路，走到一群群颜色不同的人那里
    },
    water({ s, now }) {
      day(0.7); hills(112, L, R, 1); g.fillStyle = '#24344f'; g.fillRect(L, 111, R - L, 500); shape([[176, 112], [150, 160, 180, 196], [196, 236, 150, 320], [306, 320], [268, 238, 246, 194], [218, 152, 206, 112]]); g.closePath(); fill('#2f5a8e'); ink('176,214,252', 1, 1.6); for (let n = 0; n < 15; n++) { const [a] = RND[n + 9], y = 128 + ((n * 13 + now * 9) % 150), x = 200 + (a - 0.5) * (20 + (y - 112) * 0.3); seg(x - 8, y, x + 8, y + 1, '190,224,255', 0.6, 1.1); } olive(336, 172, 1, now); olive(30, 150, 0.8, now); for (let n = 0; n < 9; n++) { const u = cl(s * 0.13 + 0.12 - n * 0.07, 0, 0.9 - n * 0.045), x = lerp(60, 356, u), inW = Math.max(0, 1 - Math.abs(u - 0.5) / 0.16), y = 212 + inW * 12 + (n % 2) * 9, d = ramp(u, 0.46, 0.62); if (inW > 0.2) { ell(x, y + 5, 15, 4.6); ink('220,240,255', inW, 1.6); } haze(x, y, 26 * d + 1, 22 * d + 1, d); one(x, y, d > 0.5 ? '255,226,160' : LAMP, 5.8 + d, 0.95); if (d > 0.1) for (let m = 0; m < 3; m++) { ell(x - 5 + m * 5, y + 9 + ((now * 0.7 + m * 0.3) % 1) * 10, 1.4, 2.3); fill('rgba(190,224,255,0.85)'); } } // 走下水去，从那边上来，光就暖了
      for (const [x, y] of [[150, 176], [262, 178]]) dis(x, y, 6); gold(206, 170, now, 7.4);
    },
    teach({ s, now }) {
      sky(0.8); dawn(0.15); hills(120, L, R, 0.8); ground(126, '#18213d'); const k = ramp(s, 0.4, 6); house(330, 176, 1, now, { stair: 0, lit: 0.8 }); olive(40, 172, 1.2, now); [[200, 178, GOLD], [96, 222, LAMP], [304, 222, LAMP], [-70, 226, LAMP], [470, 226, LAMP]].forEach(([x, y, c], n) => { const q = n ? ramp(k, 0.25, 0.7) : 1; if (n) { const P = []; for (let u = 0; u <= q; u += 0.05) P.push([lerp(200, x, u), lerp(178, y, u) - Math.sin(u * Math.PI) * 26]); if (P.length > 1) line(P, GOLD, 0.8, 2); dis(x, y, 7, 0.4 + 0.6 * q); } else { haze(x, y, 60, 44, 1); gold(x, y, now, 9); } if (n) for (let i = 0; i < 6; i++) { const t = Math.PI * (0.08 + i * 0.168), X = x + Math.cos(t) * 44, Y = y + Math.sin(t) * 30, m = ramp(k, 0.6 + i * 0.05, 0.8 + i * 0.04); folk(X, Y, 4.4, 0.4 + 0.6 * m); if (m > 0) light(X, Y - 9, 2.6, GOLD, m); } }); scroll(200, 84, 150, 70, k, 1, 3); // 他说过的话，一句一句传下去：每一点旁边都多了一点金
    },
    last({ s, now }) {
      // 收住整部书：先是一小群人，一条条路走出去；走到哪里，哪里亮一盏灯，每一点旁边都有一点金；最后天亮了
      const k = ramp(s, 0.6, 9), d = ramp(s, 6.4, 12); sky(1 - d * 0.75); if (d > 0) { fade(d, () => day(0.8)); dawn(d); } haze(200, 104, 330 * d + 1, 130 * d + 1, 1.1 * d); if (d > 0) sun(200, lerp(130, 88, d), 17, now, d); hills(104, L, R, 1); hills(122, L, R, 0.7); g.fillStyle = '#182240'; g.fillRect(L, 121, R - L, 500);
      const E = [[-330, 178], [-210, 148], [-90, 206], [10, 152], [66, 206], [118, 140], [282, 140], [334, 206], [392, 152], [490, 206], [610, 148]], C = [200, 244], W = E.map(([x, y], n) => curve(C, [lerp(200, x, 0.3), 240 - (n % 3) * 8], [lerp(200, x, 0.72), y + 26], [x, y + 8])).map((P, n) => (q) => { const [x, y] = P(q), w = Math.sin(q * Math.PI); return [x + Math.sin(q * 8 + n * 1.7) * 13 * w, y + Math.cos(q * 7 + n * 2.3) * 8 * w]; }), T = (n) => cl(k * 1.12 - (n % 4) * 0.035, 0.02, 1); W.forEach((P, n) => { const pts = []; for (let q = 0; q <= T(n); q += 0.03) pts.push(P(q)); if (pts.length > 1) { line(pts, '108,98,104', 0.7, 5); line(pts, GOLD, 0.65, 1.4); } });
      for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 40], x = -380 + (n % 20) * 58 + a * 26, y = 136 + Math.floor(n / 20) * 46 + b * 16, z = 0.24 + (y - 130) * 0.0045, m = Math.min(...E.map(([u, v]) => Math.hypot((x - u) * 0.7, y - v))), q = ramp(k, 0.68 + m * 0.0025, 0.8 + m * 0.0025); if (Math.abs(x - 200) < 46 && y > 170) continue; house(x, y, z, now, { stair: 0, lit: 0.08 + 0.92 * q }); if (q > 0.02) folk(x + 30 * z, y + 5, 2.4 + z * 3, q); } W.forEach((P, n) => { const [x, y] = P(T(n)); haze(x, y, 26, 20, 0.9); (n === 5 ? peter : dis)(x - 4, y - 4, 5); light(x + 7, y - 7, 3.6, GOLD, ramp(k, 0.08, 0.3)); }); haze(200, 244, 60, 34, 0.9 * (1 - k * 0.4)); light(200, 244, 4.6, GOLD, 1); 
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
