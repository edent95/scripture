// 《希伯来书》第 2 章的画面：没系好的船随水漂走；人算什么；他比天使低了一点，替每个人尝了死味；和弟兄一样，才帮得上忙。
// 光色与布景照第 1 章（hebProps）。魔鬼只画成红黑的烟，没有样子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { carve } from './1corinthians-1.js';
import { CLAY, HOLY, RED, RND, SOIL, WARM, hebProps, scatter, yardWall } from './hebrews-1.js';

/** 第 3–7 章也用：skiff 小木船，wreath 金叶冠，slabs 两块石版，bad 红黑的烟 */
export const heb2 = (K) => {
  const { g, at, ell, fill, ink, path, seg } = K, H = hebProps(K), { haze, poly } = H;
  /** 小木船，吃水线中间在 (x, y) */
  const skiff = (x, y, k, now, rock = 1) => at(x, y + Math.sin(now * 1.3) * 1.2 * rock, Math.sin(now * 0.9) * 0.04 * rock, () => { g.scale(k, k); const D = () => { g.beginPath(); g.moveTo(-52, -20); g.quadraticCurveTo(-34, -8, 0, -8); g.quadraticCurveTo(34, -8, 54, -24); g.quadraticCurveTo(44, 10, 20, 12); g.lineTo(-22, 12); g.quadraticCurveTo(-44, 8, -52, -20); g.closePath(); }; D(); fill('#4a3428'); g.save(); D(); g.clip(); for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(-54, -12 + n * 7); g.quadraticCurveTo(0, 0 + n * 7, 56, -15 + n * 7); ink(CLAY, 0.45, 1); } g.restore(); D(); ink(CLAY, 1, 1.6); seg(-22, -9, -22, -3, CLAY, 0.8, 2); seg(20, -10, 20, -3, CLAY, 0.8, 2); });
  /** 金叶子编的一圈冠，平着放，中间在 (x, y) */
  const wreath = (x, y, r, a = 1) => H.fade(a, () => { ell(x, y, r, r * 0.34); ink('120,86,40', 1, 3); for (let n = 0; n < 26; n++) { const t = (n / 26) * TAU, u = x + Math.cos(t) * r, v = y + Math.sin(t) * r * 0.34, e = n % 2 ? 1 : -1; at(u, v, Math.atan2(Math.cos(t) * 0.34, -Math.sin(t)) + e * 0.6, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(r * 0.14, -r * 0.1, r * 0.3, 0); g.quadraticCurveTo(r * 0.14, r * 0.1, 0, 0); fill('#d9ae5c'); ink('255,240,204', 0.9, 0.8); }); } });
  /** 两块刻了字的石版，粗凿的长方石头，底边中间在 (x, y)，每块高 h */
  const slabs = (x, y, h, lit = 0) => { if (lit > 0.01) haze(x, y - h * 0.5, h * 1.2, 0.6 * lit); for (const e of [-1, 1]) { const w = h * 0.62, X = x + e * w * 0.56; poly([[X - w / 2, y], [X - w * 0.51, y - h * 0.94], [X - w * 0.4, y - h], [X + w * 0.38, y - h * 1.01], [X + w / 2, y - h * 0.93], [X + w * 0.49, y]], '#565064', '232,222,206', 1, 1.7); g.beginPath(); carve(g, X, y - h * 0.48, w * 0.76, 6, h * 0.135, { z: h / 66, m: e + 9 }); ink(lit > 0.5 ? WARM : LAMP, 0.9, 1.1); } };
  /** 红黑的烟：一团团散开，没有脸、没有轮廓 */
  const bad = (x, y, w, h, now, a = 1, n = 16) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const t = (now * 0.07 + m / n) % 1, r = (0.16 + 0.2 * RND[m + 30]) * w * (0.7 + t * 0.5), px = x + (RND[m] - 0.5) * w + Math.sin(now * 0.5 + m * 2) * 6, py = y - RND[m + 60] * h * 0.8 - t * h * 0.3; haze(px, py, r * 1.6, 0.55 * a * Math.sin(Math.PI * t), m % 3 ? '96,34,40' : '190,66,56'); } };
  return { ...H, skiff, wreath, slabs, bad };
};

export const BEATS = [
  { at: '免得随流漂走', set: 'drift', dur: 8, p: {} },
  { at: '传的话（指摩西的律法）尚且是确定的', set: 'law', dur: 7.5, p: {} },
  { at: '怎么逃得掉呢', set: 'pass', dur: 7.5, p: {} },
  { at: '后来由听见的人向我们证实了', set: 'told', dur: 7.5, p: {} },
  { at: '圣灵（上帝的灵）分给人的恩赐', set: 'gifts', dur: 7.5, p: {} },
  { at: '那将来的世界', set: 'world', dur: 7.5, p: {} },
  { at: '人算什么，你竟惦记他', set: 'small', dur: 7.5, p: {} },
  { at: '使万物都服在他脚下。」', set: 'under', dur: 7.5, p: {} },
  { at: '我们还没有看见万物都服了他', set: 'notyet', dur: 7, p: {} },
  { at: '我们却看见了那位', set: 'lower', dur: 7, p: {} },
  { at: '替每一个人尝了死的滋味', set: 'cups', dur: 8, p: {} },
  { at: '要带许多儿子进入荣耀', set: 'gorge', dur: 8, p: {} },
  { at: '都出于同一个源头', set: 'spring', dur: 7.5, p: {} },
  { at: '在会众当中歌颂你', set: 'sing', dur: 7.5, p: {} },
  { at: '孩子们既然同有血肉之身', set: 'clay', dur: 7.5, p: {} },
  { at: '就是魔鬼', set: 'tomb', dur: 8, p: {} },
  { at: '因为怕死而一辈子作奴仆', set: 'free', dur: 7.5, p: {} },
  { at: '他帮助的不是天使', set: 'pit', dur: 7.5, p: {} },
  { at: '仁慈、忠信的大祭司', set: 'priest', dur: 7.5, p: {} },
  { at: '就能帮助受试探的人', set: 'help', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const FOLK = scatter(14, 40, 360, 222, 262, 37, 30);

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, palm, path, ring, seg, sky, water } = K, H = heb2(K), { P, T, S, C, angel, land, son, high, fall, folk, walk, home, skiff, wreath, slabs, bad, haze, box, poly, fade } = H;
  const town = (x, y, z, lit) => { haze(x, y - 40 * z, 170 * z, 0.6 * lit); C.citadel(x, y, z); };
  return {
    drift({ s, now }) {
      // 河边木桩上的绳子松了；船载着一点光，随着水往右漂远，岸上的屋子留在左边
      const k = ramp(s, 0.8, 7.6), off = ramp(s, 0.3, 1.2); sky(1); hills(120, L, R, 0.8); moon(318, 40, 0.8); water(0, 9, 0.02, 122); for (let n = 0; n < 34; n++) { const t = (now * 0.13 + RND[n]) % 1, x = lerp(-420, 820, t), y = 146 + RND[n + 40] * 130; seg(x, y, x + 34, y + 1, LAMP, 0.65 * Math.sin(Math.PI * t), 1.3); }
      poly([[L, 178], [-60, 176], [30, 186], [84, 204], [96, 226], [70, 250], [30, 300], [L, 300]], SOIL, CLAY, 0.9, 1.5); home(16, 200, 0.62, 1); home(-90, 204, 0.8, 1); home(-220, 200, 0.7, 0.7); seg(82, 218, 82, 180, '80,54,36', 1, 7); seg(82, 218, 82, 180, CLAY, 1, 4); const x = lerp(152, 322, k), y = lerp(212, 156, k), z = lerp(1.05, 0.5, k); if (off < 1) { g.beginPath(); g.moveTo(82, 190); g.quadraticCurveTo(100, 214, x - 50 * z, y - 18 * z); ink(CLAY, 1 - off, 2); } else { g.beginPath(); g.moveTo(82, 186); g.quadraticCurveTo(92, 206, 88, 222); ink(CLAY, 1, 2); g.beginPath(); g.moveTo(x - 50 * z, y - 16 * z); g.quadraticCurveTo(x - 62 * z, y + 8 * z, x - 88 * z, y + 6 * z); ink(CLAY, 1, 1.8 * z + 0.4); } skiff(x, y, z, now); light(x + 4 * z, y - 22 * z, 8 * z, LAMP, 1);
    },
    law({ s, now }) {
      // 西奈山前两块石版立得稳稳的，天使在上面；两点光越过界石走开，走着走着就灭了
      land(186, { hill: 0 }); S.sinai(200, 188, 230, 138, now, { cloud: 0.7, fire: 0.45 }); [[112, 92], [200, 40], [288, 92]].forEach(([x, y]) => angel(x, y, now, 0.85, 0.46)); for (let n = 0; n < 3; n++) fall([112, 200, 288][n], [98, 48, 98][n], 200 + (n - 1) * 30, 176, now, { n: 7, ph: n * 0.3 }); slabs(200, 238, 62, ramp(s, 0.4, 2.4)); for (const x of [-60, 20, 380, 460]) S.rock(x, 232, 40, 14, '#6a6480'); folk([[118, 238, 1], [138, 252, 2], [262, 252, 3], [284, 240, 4]], now, ramp(s, 1.6, 3), 5.6);
      [[92, 250, -1], [308, 250, 1]].forEach(([x, y, e], n) => { const k = ramp(s, 1 + n * 0.7, 6 + n * 0.7), X = x + e * 96 * k; S.prints((t) => [lerp(x, x + e * 96, t), y + 9], k, LAMP, 1, 0.1); light(X, y - walk(now, k > 0 && k < 1 ? 1 : 0), 6, LAMP, 1 - 0.95 * ramp(k, 0.5, 1)); if (k > 0.9) ring(X, y, 6, PALE, (k - 0.9) * 8, 1.4); });
    },
    pass({ s, now }) {
      // 一扇敞开、亮着的大门就在路边；一队光没有停，从门前走过去，走进右边涨水的黑夜
      const H0 = 200, k = cl(s / 7); sky(0.6); hills(H0 - 2, L, R, 0.5); S.earth(H0, SOIL, CLAY, 0.6); { const q = g.createLinearGradient(150, 0, 400, 0); q.addColorStop(0, 'rgba(3,5,14,0)'); q.addColorStop(1, 'rgba(3,5,14,0.88)'); g.fillStyle = q; g.fillRect(150, -400, R, 1100); } haze(96, 150, 190, 0.8); box(36, 64, 120, 142, '#3a3450', CLAY, 1, 2); for (let r = 0; r < 10; r++) for (let n = 0; n < 6; n++) seg(38 + n * 20 + (r % 2) * 10, 66 + r * 14, 38 + n * 20 + (r % 2) * 10, 80 + r * 14, CLAY, 0.2, 0.8); box(28, 54, 136, 12, '#4a4258', CLAY, 1, 1.8); box(62, 92, 68, 114, '#f3d79a', '255,248,226', 1, 2); haze(96, 150, 80, 0.9, HOLY);
      const w = ramp(s, 1.5, 6.5); g.beginPath(); g.moveTo(R, 300); for (let n = 0; n <= 14; n++) g.lineTo(lerp(430, 270, w) + n * 40, lerp(306, 206, ease(cl(n / 5)) * w) + Math.sin(now * 1.6 + n * 1.3) * 4); g.closePath(); fill('#1d3a68'); ink(LAMP, 0.8, 1.6); for (let n = 0; n < 4; n++) seg(330 + n * 60 - w * 20, 256 - n * 6 + Math.sin(now + n) * 2, 372 + n * 60 - w * 20, 254 - n * 6, LAMP, 0.5 * w, 1.1); for (let n = 0; n < 7; n++) { const x = lerp(-90 + n * 26, 176 + n * 25, k); light(x, 238 + (n % 3) * 8 - walk(now + n, k < 1 ? 1 : 0), 6.4, LAMP, 1 - 0.55 * cl((x - 200) / 160)); }
    },
    told({ s, now }) {
      // 山坡上的金光先讲；听见的人点着了灯，一个传一个，一直传到最右边我们这间屋子
      land(200, { hill: 0.8 }); poly([[L, 206], [-40, 176], [40, 150], [90, 154], [150, 186], [190, 206]], '#26304e', PALE, 0.7, 1.3); son(62, 134, 13, now); const A = [[70, 178], [110, 190], [24, 184], [150, 218], [198, 230], [246, 222], [294, 234]]; A.forEach(([x, y], n) => { const k = n < 3 ? ramp(s, 0.2 + n * 0.3, 1.4 + n * 0.3) : ramp(s, 1.6 + (n - 3) * 0.9, 2.6 + (n - 3) * 0.9), [u, v] = n < 3 ? [62, 140] : A[n === 3 ? 1 : n - 1]; if (k > 0 && k < 1) { const X = lerp(u, x, k), Y = lerp(v, y, k) - Math.sin(Math.PI * k) * 18; haze(X, Y, 26, 0.9); light(X, Y, 3.6, GOLD, 1); } folk([[x, y, n]], now, k, 7); }); const e = ramp(s, 5.2, 6.8); home(348, 236, 1.05, 0.1 + 0.9 * e, 0); folk([[328, 254, 1], [350, 260, 2], [374, 254, 3]], now, e, 6); home(480, 230, 0.8, e); home(-160, 226, 0.7, 0.4);
    },
    gifts({ s, now }) {
      // 高处一团光分成许多份，颜色各不相同，各人得一份
      const D = ['255,206,120', '244,168,186', '150,214,196', '170,190,255', '236,160,110', '206,184,250', '190,224,140']; land(212, { hill: 0.7 }); high(200, 20, 170, 1); haze(200, 24, 60, 0.8); FOLK.forEach(([x, y], n) => { const k = ramp(s, 0.4 + (n % 7) * 0.35, 3 + (n % 7) * 0.35), c = D[n % 7]; light(x, y, 6, LAMP, 1 - 0.7 * ramp(k, 0.85, 1)); if (k <= 0) return; const X = lerp(200, x, k) + Math.sin(k * 5 + n) * 10 * (1 - k), Y = lerp(24, y, k); haze(X, Y, lerp(24, 40, k), 0.8, c); light(X, Y, lerp(3.6, 6.4, k), c, 1); for (let m = 1; m < 5 && k < 1; m++) { const q = cl(k - m * 0.04); ell(lerp(200, x, q) + Math.sin(q * 5 + n) * 10 * (1 - q), lerp(24, y, q), 2.4 - m * 0.4, 2.4 - m * 0.4); fill(`rgba(${c},${0.7 - m * 0.13})`); } });
    },
    world({ s, now }) {
      // 天亮时远处山上露出一座城；天使都退到两边，城门前空着，路通向它
      const k = ramp(s, 0.2, 4.4); land(196, { clear: 1 - 0.6 * k, day: 0.6 * k, hill: 0.6 }); poly([[60, 200], [110, 150], [160, 128], [244, 126], [296, 152], [346, 200]], '#26304e', CLAY, 0.7, 1.4); fade(0.25 + 0.75 * k, () => town(200, 134, 0.82, k)); g.beginPath(); g.moveTo(196, 136); g.bezierCurveTo(206, 170, 190, 200, 158, 320); g.lineTo(246, 320); g.bezierCurveTo(222, 200, 222, 170, 207, 136); g.closePath(); fill('#4a4252'); ink(CLAY, 0.8, 1.2); [[150, 214], [250, 214], [120, 244], [282, 244]].forEach(([x, y]) => { const e = x < 200 ? -1 : 1; angel(lerp(x, x + e * 74, k), lerp(y, y - 8, k), now, 0.9 - 0.3 * k, 0.5); }); folk([[184, 262, 1], [206, 254, 2], [192, 238, 3]], now, k, 6);
    },
    small({ s, now }) {
      // 满天的星底下，平地上只有一点小小的光；高处的光找到了它，一直照着
      const k = ramp(s, 1, 4.6), w = 252; sky(1); hills(232, L, R, 0.35); S.earth(236, SOIL, CLAY, 0.5); for (let n = 0; n < 70; n++) { const x = L + RND[n + 100] * 1240, y = -30 + RND[n + 180] * 232, r = 1 + RND[n + 260] * 2.6; seg(x - r * 2, y, x + r * 2, y, LAMP, 0.7, 0.8); seg(x, y - r * 2, x, y + r * 2, LAMP, 0.7, 0.8); ell(x, y, r * 0.6, r * 0.6); fill(`rgba(${LAMP},1)`); } high(140, -20, 190, 0.7 * k); for (let n = 0; n < 4; n++) fall(140 + n * 8, 0, w - 12 + n * 8, 238, now, { n: 11, a: k, sp: 0.2, ph: n * 0.22, w: 3 }); haze(w, 246, 60, 0.9 * k); light(w, 248, lerp(3.4, 4.8, k), k > 0.6 ? WARM : LAMP, 1);
    },
    under({ s, now }) {
      // 天使在上，人在下面一点；一圈金叶冠从高处落到他上方；牛、羊、鱼、飞鸟都聚到他脚下
      const k = ramp(s, 0.2, 2.6), b = ramp(s, 0.6, 5.2); land(196, { hill: 0.7 }); [[60, 40], [130, 26], [270, 26], [340, 40]].forEach(([x, y]) => angel(x, y, now, 0.75, 0.46)); high(200, -10, 150, 0.8); wreath(200, lerp(-20, 78, k), 30); if (k > 0.8) for (let n = 0; n < 3; n++) fall(180 + n * 20, 90, 190 + n * 10, 134, now, { n: 5, a: k }); haze(200, 146, 100, 0.8); light(200, 146, 11, WARM, 1);
      ell(200, 250, 64, 13); fill('#2f62a4'); ink(LAMP, 0.9, 1.2); for (let n = 0; n < 3; n++) { const x = 172 + n * 26 + Math.sin(now + n) * 5, y = 248 + (n % 2) * 5; ell(x, y, 6, 2.2); fill('rgba(214,230,255,0.9)'); path([[x - 5, y], [x - 10, y - 3], [x - 10, y + 3]]); g.closePath(); fill('rgba(214,230,255,0.9)'); } const go = b < 1 ? now * 5 : 0; T.ox(lerp(-90, 72, b), 232, 0.95, go); S.sheep(lerp(-150, 34, b), 262, 0.9, go); g.save(); g.translate(400, 0); g.scale(-1, 1); S.donkey(lerp(-120, 72, b), 228, 0.8, go, 0); S.sheep(lerp(-60, 98, b), 262, 0.9, go); g.restore(); for (let n = 0; n < 5; n++) { const x = lerp(n % 2 ? 460 : -60, 130 + n * 35, b), y = 172 - Math.abs(n - 2) * 5, f = Math.sin(now * 6 + n) * 5; path([[x - 9, y - f], [x, y], [x + 9, y - f]]); ink(LAMP, 1, 1.9); }
    },
    notyet({ s, now }) {
      // 左边的地在光里，羊安静吃草；光往右推到一半停下来，右边还是黑的：风暴、红光和矛
      const k = ramp(s, 0.2, 4), X = lerp(60, 206, k); land(190, { hill: 0.7 }); g.fillStyle = 'rgba(255,214,140,0.3)'; g.fillRect(L, 190, X - 130 - L, 300); { const q = g.createLinearGradient(X - 130, 0, X + 10, 0); q.addColorStop(0, 'rgba(255,214,140,0.3)'); q.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = q; g.fillRect(X - 130, 190, 140, 300); const d = g.createLinearGradient(X - 30, 0, X + 60, 0); d.addColorStop(0, 'rgba(4,5,14,0)'); d.addColorStop(1, 'rgba(4,5,14,0.66)'); g.fillStyle = d; g.fillRect(X - 30, -400, R, 1100); } haze(70, 176, 130, 0.7); light(70, 180, 11, WARM, 1); for (const [x, y] of [[30, 232], [104, 226], [68, 256], [-60, 240], [-150, 228]]) S.sheep(x, y, 0.9, 0, 1); palm(130, 212, 52, 1); S.cloud(316, 60, 120, 30, now, 0, 1, 30, 10); S.cloud(560, 60, 150, 34, now, 0, 1, 30, 60); for (let n = 0; n < 40; n++) { const t = (now * 0.7 + RND[n]) % 1, x = 216 + RND[n + 30] * (n % 2 ? 200 : 460), y = lerp(78, 200, t); seg(x, y, x - 5, y + 15, PALE, 0.45, 1); }
      for (let n = 0; n < 7; n++) { const x = 250 + (n % 4) * 40 + (n > 3 ? 18 : 0), y = 226 + Math.floor(n / 4) * 24 + Math.sin(now * 1.7 + n) * 1.5; C.spear(x + 17, y + 12, 44, 1, 0.14 * Math.sin(now + n)); light(x, y, 5.4, RED, 1); } for (let n = 0; n < 6; n++) { C.spear(480 + n * 46, 250, 42); light(472 + n * 46, 236, 5, RED, 1); }
    },
    lower({ s, now }) {
      // 金光从天使之上往下走，经过天使，到了他们下面，走进路上的人群
      const k = ramp(s, 0.4, 5.2), y = lerp(26, 232, k); land(196, { hill: 0.7 }); home(40, 214, 0.8, 0.8); home(360, 216, 0.8, 0.8, 1); home(-110, 214, 0.7, 0.6); home(510, 216, 0.7, 0.6); [[42, 104], [104, 90], [296, 90], [358, 104]].forEach(([x, v]) => angel(x, v, now, 0.85, 0.5)); for (let n = 0; n < 16; n++) { const v = 26 + n * 13; if (v < y - 12) { ell(200 + Math.sin(n) * 4, v, 2.1, 2.1); fill(`rgba(${WARM},${0.3 + n * 0.035})`); } } folk([[110, 236, 1], [142, 250, 2], [164, 230, 3], [238, 232, 4], [262, 252, 5], [294, 236, 6], [186, 258, 7], [222, 262, 8]], now, ramp(s, 5, 6.6) * 0.6, 6.4); son(200, y, lerp(15, 9, k), now, 1, 1 - k * 0.7);
    },
    cups({ s, now }) {
      // 每个人面前都有一碗苦的、黑的；碗里的都流到正中他的那一只里，他的光灭了，只剩一圈；众人的碗空了，光还亮着
      const k = ramp(s, 0.6, 4.2), d = ramp(s, 4.6, 6.6); land(206, { clear: 0.7, hill: 0.4 }); g.fillStyle = `rgba(3,4,12,${0.45 * d})`; g.fillRect(L, -400, R - L, 1100); P.cross(200, 212, 140, { lit: 0.3 * (1 - d), now }); const Q = [[42, 240], [88, 254], [134, 242], [284, 246], [324, 256], [364, 242]]; Q.forEach(([x, y], n) => { const e = x < 200 ? 1 : -1; P.bowl(x, y + 14, 13, '20,14,26', 1 - k); light(x - e * 22, y - 4, 6.4, LAMP, 1); if (k > 0 && k < 1) for (let m = 0; m < 7; m++) { const t = (now * 0.5 + m / 7 + n * 0.1) % 1; ell(lerp(x, 190, t), lerp(y, 218, t) - Math.sin(Math.PI * t) * 26, 3, 3); fill('rgba(40,26,48,1)'); ink('176,140,190', 0.7, 0.8); } }); P.bowl(190, 236, 30, '34,20,40', 0.2 + 0.8 * k); son(238, 214, 11, now, 1 - d, 0.6); if (d > 0) ring(238, 214, 11, GOLD, 0.85 * d, 1.8);
    },
    gorge({ s, now }) {
      // 两边是黑崖，路上长着荆棘；金光走在最前面，后面跟着长长一串光，走向尽头的亮处
      const k = cl(s / 7), F = (t) => [200 + Math.sin(t * 5 + 0.4) * 62 * (1 - t), lerp(290, 118, t)]; sky(0.6); high(200, 104, 130 + 80 * k, 0.6 + 0.4 * k); g.fillStyle = '#33293a'; g.fillRect(L, 118, R - L, 400); poly([[L, -400], [40, -400], [74, 20], [118, 60], [150, 108], [176, 124], [150, 160], [92, 200], [66, 250], [20, 300], [L, 300]], '#141a32', PALE, 0.8, 1.6); poly([[R, -400], [360, -400], [330, 10], [286, 56], [250, 100], [222, 124], [256, 164], [316, 206], [340, 252], [388, 300], [R, 300]], '#141a32', PALE, 0.8, 1.6); for (let n = 0; n < 12; n++) for (const e of [-1, 1]) seg(200 + e * (110 + n * 26), 130 - n * 12, 200 + e * (130 + n * 26), 190 + n * 8, PALE, 0.16, 1); for (let n = 0; n < 16; n++) for (const e of [-1, 1]) { const u = 26 + n * 24, y0 = 118 - n * 20; path([[200 + e * u, y0], [200 + e * (u + 10), y0 + 60], [200 + e * (u + 4), y0 + 110 + n * 14]]); ink(PALE, 0.22, 1.1); } for (let n = 0; n < 40; n++) { const [a, b] = F(n / 40), z = lerp(1, 0.25, n / 40); ell(a, b, 17 * z, 6 * z); fill('rgba(240,196,140,0.14)'); }
      for (let n = 0; n < 9; n++) { const t = 0.05 + n * 0.09, [x, y] = F(t), e = n % 2 ? 1 : -1, z = lerp(1.2, 0.4, t), X = x + e * 34 * z; for (let m = 0; m < 5; m++) { const a = -Math.PI / 2 + (m - 2) * 0.42, u = X + Math.cos(a) * 24 * z, v = y + 8 + Math.sin(a) * 24 * z; g.beginPath(); g.moveTo(X, y + 8); g.quadraticCurveTo(X + Math.cos(a) * 10 * z, y + Math.sin(a) * 16 * z, u, v); ink('176,140,110', 1, 1.5 * z); for (const q of [0.45, 0.75]) seg(lerp(X, u, q), lerp(y + 8, v, q), lerp(X, u, q) + 4 * z, lerp(y + 8, v, q) - 4 * z, '176,140,110', 1, 1 * z); } } for (let n = 13; n >= 0; n--) { const t = k * 0.96 - n * 0.05 + 0.03; if (t < 0) continue; const [x, y] = F(Math.min(0.99, t)), z = lerp(1.15, 0.36, t); if (n) folk([[x, y - 8 * z]], now, 0.6 * t, 7 * z); else son(x, y - 8 * z, 11 * z, now); }
    },
    spring({ s, now }) {
      // 石头里涌出一处泉水，分成几条小沟；每条沟边都亮起一点光，金的那一点也在中间，喝的是同一处水
      const k = ramp(s, 0.2, 4.2); land(140, { hill: 0.7 }); poly([[120, 158], [132, 116], [168, 92], [220, 88], [262, 112], [282, 158]], '#343c60', LAMP, 1, 1.7); for (let n = 0; n < 6; n++) seg(140 + n * 22, 118 + (n % 2) * 8, 150 + n * 22, 146, LAMP, 0.3, 1); high(200, 130, 60, 0.5); poly([[184, 152], [180, 138], [194, 130], [210, 132], [220, 142], [216, 152]], '#0a1226', LAMP, 1, 1.4); ell(200, 170, 58, 14); fill('#2f6cb4'); ink(LAMP, 1, 1.4); seg(200, 148, 200, 168, '150,196,250', 1, 13); seg(196, 148, 196, 168, '236,246,255', 0.8, 2);
      [-150, -92, -38, 38, 92, 150, 0].forEach((d, n) => { const u = cl(k * 1.3 - Math.abs(d) / 500), pts = []; for (let t = 0; t <= u; t += 0.05) pts.push([200 + d * (0.25 + 0.75 * t) + Math.sin(t * 6 + n) * 4, 178 + 66 * t]); if (pts.length > 1) { path(pts); ink('47,108,180', 1, 11); path(pts); ink(LAMP, 0.35, 1.2); P.flow((t) => pts[Math.min(pts.length - 1, Math.floor(t * pts.length))], now, { n: 6, sp: 0.3, ph: n * 0.13, c: '226,240,255', r: 1.5 }); } const [x, y] = [200 + d + Math.sin(6 + n) * 4, 254]; if (d) folk([[x, y, n]], now, ramp(s, 4 + n * 0.2, 5 + n * 0.2) * 0.8, 8); else son(x, y - 2, 10, now, 1, 0.5); });
    },
    sing({ s, now }) {
      // 一屋子人，金光就在他们当中；声音像光粒从每个人那里往上升；几点小孩子的光靠到他身边
      const H0 = 236, k = ramp(s, 0.6, 3); land(H0, { hill: 0.5 }); home(-70, H0, 0.9, 0.5); home(476, H0, 0.9, 0.5, 1); box(42, 78, 316, 158, '#2a2440', CLAY, 1, 2.2); for (let r = 0; r < 12; r++) for (let n = 0; n < 13; n++) seg(46 + n * 23 + (r % 2) * 11, 80 + r * 13, 46 + n * 23 + (r % 2) * 11, 93 + r * 13, CLAY, 0.1, 0.8); box(32, 66, 336, 13, '#4a4258', CLAY, 1, 1.8); for (const x of [78, 322]) { poly([[x - 16, 134], [x + 16, 134], [x + 13, 140], [x - 13, 140]], '#5a4030', CLAY, 1, 1.1); P.lamp(x, 134, 0.7, now); } haze(200, 180, 170, 0.6 * k + 0.2); const Q = [[76, 220], [106, 206], [136, 222], [160, 204], [240, 204], [264, 222], [296, 206], [326, 220]]; folk(Q, now, k, 7.4); son(200, 188, 14, now); Q.concat([[200, 180]]).forEach(([x, y], n) => fall(x, y - 8, lerp(x, 200, 0.25), 92, now, { n: 6, a: k, sp: 0.24, ph: n * 0.17, w: 5 })); [[182, 226], [202, 230], [222, 226]].forEach(([x, y], n) => { const q = ramp(s, 1.4 + n * 0.4, 4.4 + n * 0.4); folk([[lerp(x + (n - 1) * 60, x, q), y - 1 + walk(now, q < 1 ? 1 : 0), n]], now, q, 4.6); });
    },
    clay({ s, now }) {
      // 一排陶土灯，每盏都有一点火；高处的金光也落进同样的一盏里
      const k = ramp(s, 0.4, 4.4); g.fillStyle = '#17172a'; g.fillRect(L, -400, R - L, 1100); S.earth(212, '#3a2c34', CLAY, 0.7); for (const x of [-230, -140, -50, 40, 120, 280, 360, 450, 540, 630]) P.lamp(x, 224, 1.35, now + x); P.lamp(200, 224, 1.35, now, ramp(k, 0.94, 1)); const y = lerp(30, 206, k), x = lerp(200, 174, k); for (let n = 0; n < 9; n++) { const v = 30 + n * 18; if (v < y - 16) { ell(200 - n * 2.6, v, 2, 2); fill(`rgba(${WARM},0.6)`); } } haze(x, y, 120, 0.8); son(x, y, lerp(14, 7, k), now, 1 - 0.75 * ramp(k, 0.85, 1), 1 - k);
    },
    tomb({ s, now }) {
      // 山脚一个黑洞口，里面全是红黑的烟；金光走进去，灭了；接着从里面亮起来，烟散了
      const a = ramp(s, 0.2, 2.4), out = ramp(s, 2.3, 3.2), b = ramp(s, 4, 6.8), M = [[132, 226], [128, 160], [148, 122], [186, 104], [230, 108], [262, 130], [274, 172], [268, 226]]; land(222, { clear: 0.7, hill: 0 }); poly([[L, 224], [-60, 150], [60, 96], [150, 62], [240, 56], [330, 88], [450, 140], [R, 200], [R, 224]], '#20284a', PALE, 0.8, 1.7); for (let n = 0; n < 9; n++) seg(20 + n * 44, 116 - Math.sin(n * 0.5) * 30, 30 + n * 44, 160, PALE, 0.2, 1); poly(M, '#04050c', LAMP, 1, 2); bad(200, 216, 120, 80, now, 0.6 * (1 - b), 18); if (b > 0) { poly(M, `rgba(255,226,158,${0.85 * b})`, GOLD, b, 2); haze(200, 170, 230, 0.9 * b); for (let n = 0; n < 20; n++) { const t = Math.PI * (1 + (n + 0.5) / 20); seg(200 + Math.cos(t) * 86, 190 + Math.sin(t) * 96, 200 + Math.cos(t) * lerp(88, 170, b), 190 + Math.sin(t) * lerp(98, 190, b), GOLD, 0.6 * b, 1.6); } } const x = lerp(40, 200, a), y = lerp(250, 196, a); if (b < 0.3) { son(x, y, 11, now, 1 - out, 0.6); ring(200, 196, 10, GOLD, out * (1 - b * 3) * 0.9, 1.6); } son(200, 190, lerp(6, 17, b), now, b); folk([[330, 250, 1], [356, 240, 2], [372, 258, 3]], now, b, 6);
    },
    free({ s, now, half }) {
      // 监里的铁链一根根断开掉在地上，门开了，里面的人走出去
      const H0 = 224, o = ramp(s, 1.4, 3.2); P.cell(H0, { half, slit: null }); P.door(318, H0, 78, 142, { open: o, glow: o }); [[52, 122], [122, 122], [192, 122]].forEach(([x, y], n) => { const b = ramp(s, 0.9 + n * 0.45, 1.6 + n * 0.45); P.wallRing(x, y); if (b < 0.02) P.chain(x, y + 12, x + 26, 216, 8); else { P.chain(x, y + 12, x + 3, lerp(180, 166, b), 0); P.chain(x + 8, lerp(200, 236, b), x + 44, lerp(212, 240, b), 1); } const q = ramp(s, 2.6 + (2 - n) * 0.7, 5.8 + (2 - n) * 0.5); folk([[lerp(x + 34, 304 + n * 14, q), lerp(222, 214 + n * 3, q) - walk(now + n, q > 0 && q < 1 ? 1 : 0), n]], now, q, 8); });
    },
    pit({ s, now }) {
      // 天使高高在上；他却下到坑边，放一根绳子下去，把坑里的人一个个拉上来
      const H0 = 164; land(H0, { hill: 0.7 }); [[60, 40], [140, 26], [250, 30], [340, 44]].forEach(([x, y]) => angel(x, y, now, 0.7, 0.48)); path([[104, H0], [112, 178], [98, 192], [116, 214], [106, 236], [122, 262], [112, 320], [306, 320], [298, 270], [312, 244], [296, 222], [308, 196], [294, 180], [304, H0]]); fill('#080a14'); ink(CLAY, 1, 2); for (let n = 0; n < 10; n++) { S.rock(92 - (n % 3) * 26 - n * 8, 196 + n * 10, 15, 9, '#3a3048'); S.rock(322 + (n % 3) * 26 + n * 8, 192 + n * 10, 15, 9, '#3a3048'); } const u = cl((s - 0.4) / 6.4) * 3, i = Math.min(2, Math.floor(u)), f = u >= 3 ? 1 : cl((u - i) * 1.25), y = lerp(258, 150, ease(f)), B = [[172, 262], [206, 270], [236, 260]], done = (n) => u >= 3 || n < i || (n === i && f >= 1); son(206, 146, 12, now); seg(206, 154, 206 + Math.sin(now * 2) * 2, done(i) ? 236 : y, CLAY, 1, 2.6); haze(206, 230, 80, 0.3); B.forEach(([x, v], n) => { if (done(n)) folk([[[84, 330, 58][n], 158, n]], now, 1, 7); else if (n === i) folk([[lerp(x, 206, cl(f * 4)), f < 0.25 ? lerp(v, y, f * 4) : y, n]], now, f, 7); else folk([[x, v, n]], now, 0, 7); });
    },
    priest({ s, now }) {
      // 会幕前面，他站在众人当中，和他们一样大小；然后替众人走到坛前，众人身上的暗点都不见了
      land(134, { hill: 0.6 }); yardWall(T, 138, now, 7.4); T.shrine(T.frontView({ x: 316, y: 178, k: 9.6 }), now, { screen: 1 }); T.altar(T.near({ x: 206, y: 200, k: 12 }), 0, 0, now, { fire: 0.6, poles: 0 }); const k = ramp(s, 1.2, 3.8), b = ramp(s, 3.8, 6.2), Q = [[40, 214], [68, 236], [30, 254], [100, 220], [104, 252], [134, 240]]; folk(Q, now, b, 7); Q.forEach(([x, y], n) => { for (let m = 0; m < 3; m++) { const a = n + m * 2.1; ell(lerp(x + Math.cos(a) * 13, 206, b), lerp(y + Math.sin(a) * 11, 168, b) - Math.sin(Math.PI * b) * 20, 3.6, 3); fill(`rgba(120,44,50,${1 - ramp(b, 0.7, 1)})`); } }); son(lerp(70, 154, k), lerp(216, 200, k) - walk(now, k > 0 && k < 1 ? 1 : 0), 8.6, now, 1, 0.5 * k);
    },
    help({ s, now }) {
      // 旷野里一条走过的脚印，是他从前留下的；一点光被红烟围住，他走过来，红烟退开
      const k = ramp(s, 0.2, 3.6), b = ramp(s, 3.2, 6); S.day(0.1); S.desert(150, { n: 16 }); S.rock(60, 214, 60, 40); S.rock(362, 206, 46, 30); S.prints((t) => [lerp(-120, 176, t), 246 + Math.sin(t * 7) * 6 - t * 14], 1, GOLD, 1.5, 0.045); bad(lerp(246, 330, b * 0.4), 236, 130, 78, now, 1 - 0.92 * b, 20); folk([[250, 222, 1]], now, b, 8.4); son(lerp(-30, 218, k), lerp(240, 220, k) - walk(now, k > 0 && k < 1 ? 1 : 0), 11.5, now, 1, 0.5 + 0.5 * b); haze(236, 220, 110, 0.6 * b);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
