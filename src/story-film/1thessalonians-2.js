// 《帖撒罗尼迦前书》第 2 章的画面：带着伤进城，不讨好人；像乳母、像父亲；日夜缝帐篷；人被迫走了，心没有走。
// 光色与布景照第 1 章（保罗橙、西拉淡紫、提摩太淡绿、帖撒罗尼迦的人蓝白转暖白、金光）。
// tentWork(K)：做帐篷的零件，后书第 3 章也用：goat(x, y, w, h, { sew }) 一幅幅山羊毛布，缝到哪里；needleKit(x, y) 骨针、锥子、线团；tent(x, y, z, k) 撑起来的帐篷
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, FAIR, IRON, PAUL, RED, SIL, STONE, TIM, WARM, scatter, thessProps } from './1thessalonians-1.js';

const LEAF = '150,196,128';
export const tentWork = (K) => {
  const { g, at, ell, fill, ink, path, seg, poly, ring } = K;
  /** 几幅山羊毛布横着拼成一大块，铺在架子上；sew 0..1 中间那道缝缝到哪里 */
  const goat = (x, y, w, h, { sew = 1, n = 4 } = {}) => { const bw = w / n; for (let m = 0; m < n; m++) { const x0 = x - w / 2 + m * bw, sag = 5; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + bw, y); g.lineTo(x0 + bw, y + h); g.quadraticCurveTo(x0 + bw / 2, y + h + sag, x0, y + h); g.closePath(); fill(m % 2 ? '#3b2f33' : '#4b3a36'); ink(CLAY, 0.85, 1.2); g.beginPath(); for (let q = 1; q < h / 6; q++) { g.moveTo(x0 + 2, y + q * 6); g.lineTo(x0 + bw - 2, y + q * 6); } ink(CLAY, 0.16, 0.8); for (const e of [0.3, 0.7]) seg(x0 + bw * e, y + 2, x0 + bw * e, y + h - 1, CLAY, 0.22, 1.6); } for (let m = 1; m < n; m++) { const done = m < n / 2 ? 1 : m === Math.round(n / 2) ? sew : 0; for (let q = 0; q < h / 7; q++) if (q / (h / 7) < done) { const X = x - w / 2 + m * bw, Y = y + 3 + q * 7; seg(X - 3.5, Y, X + 3.5, Y + 4, FAIR, 1, 1.5); } } };
  const needleKit = (x, y, z = 1) => at(x, y, 0, () => { g.scale(z, z); seg(-22, -2, -4, -5, FAIR, 1, 2); ell(-22, -2, 1.6, 1.6); ink(FAIR, 1, 1); seg(-20, 4, -8, 3, IRON, 1, 1.8); at(-3, 2.6, -0.08, () => { g.beginPath(); g.roundRect(0, -3, 11, 6, 2.5); fill('#5a4030'); ink(CLAY, 1, 1.1); }); ell(20, -4, 8, 7); fill('#6b5c4c'); ink(FAIR, 0.95, 1.2); for (const d of [-3, 0, 3]) { g.beginPath(); g.moveTo(13, -4 + d); g.quadraticCurveTo(20, -9 + d, 27, -4 + d); ink(FAIR, 0.6, 0.9); } path([[27, -1], [34, 3], [42, 1]]); ink(FAIR, 0.8, 1); });
  /** 黑羊毛布的帐篷：中间一根杆高，两边低，绳子拉到地桩 */
  const tent = (x, y, z = 1, k = 1, inside = 0.6) => at(x, y, 0, () => { g.scale(z, z); const h = 96 * k, P = [[-112, -34 * k], [-56, -62 * k], [0, -h], [56, -62 * k], [112, -34 * k]]; for (const e of [-1, 1]) { seg(e * 112, -34 * k, e * 142, 0, CLAY, 0.9, 1.3); seg(e * 142, 4, e * 139, -8, CLAY, 1, 2.6); } if (inside > 0) K.haze(0, -20, 100, 0.6 * inside * k, '244,176,96'); poly([[-112, -34 * k], [-104, 0], [104, 0], [112, -34 * k], [0, -h]], '#1a1620', null); for (const [a, b] of [[-104, -34], [-54, -62], [0, -94], [54, -62], [104, -34]]) seg(a, 0, a, b * k, CLAY, 0.95, 2.6); poly([...P, [100, -22 * k], [56, -46 * k], [0, -74 * k], [-56, -46 * k], [-100, -22 * k]], '#4b3a36', CLAY, 1, 1.6); for (let n = 1; n < 12; n++) { const X = -112 + n * 18.6, t = 1 - Math.abs(X) / 112; seg(X, lerp(-34, -96, t) * k, X * 0.92, lerp(-22, -74, t) * k, CLAY, 0.45, 1); } });
  return { goat, needleKit, tent };
};

export const BEATS = [
  { at: '我们到你们那里并没有落空', set: 'arrive', dur: 7.5, p: {} },
  { at: '我们先前在腓立比', set: 'stocks', dur: 7.5, p: {} },
  { at: '在很大的争战中', set: 'bold', dur: 7.5, p: {} },
  { at: '不是出于污秽', set: 'pure', dur: 7.5, p: {} },
  { at: '上帝既然验证过我们', set: 'tested', dur: 8, p: {} },
  { at: '而是要讨那察验我们内心的', set: 'heart', dur: 7.5, p: {} },
  { at: '来遮掩贪心', set: 'cover', dur: 7.5, p: {} },
  { at: '也没有向人求称赞', set: 'praise', dur: 7.5, p: {} },
  { at: '本可以摆出分量来', set: 'weight', dur: 7.5, p: {} },
  { at: '像乳母抚养自己的孩子', set: 'nurse', dur: 7.5, p: {} },
  { at: '连自己的性命也乐意给你们', set: 'share', dur: 7.5, p: {} },
  { at: '我们日夜做工', set: 'sew', dur: 8, p: {} },
  { at: '就这样把上帝的福音传给你们', set: 'under', dur: 7.5, p: {} },
  { at: '你们是见证人', set: 'plumb', dur: 7.5, p: {} },
  { at: '像父亲对自己的孩子一样', set: 'father', dur: 8, p: {} },
  { at: '他呼召你们进入他自己的国', set: 'gate', dur: 7.5, p: {} },
  { at: '并且在你们这些信的人里面运行', set: 'grow', dur: 8, p: {} },
  { at: '你们成了效法犹太', set: 'both', dur: 8, p: {} },
  { at: '又把我们赶出来', set: 'read', dur: 7, p: {} },
  { at: '拦阻我们向外族人', set: 'outside', dur: 7, p: {} },
  { at: '像成了孤儿', set: 'thread', dur: 7.5, p: {} },
  { at: '拦住了我们', set: 'blocked', dur: 8, p: {} },
  { at: '可夸耀的冠冕', set: 'wreath', dur: 8, p: {} },
  { at: '你们就是我们的荣耀和喜乐', set: 'joy', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const FAR = scatter(20, L, R, 238, 262, 47, 30).filter(([x]) => x < -10 || x > 410);

const sets = (K0) => {
  const T = thessProps(K0), K = { ...T, ...tentWork(T) }, { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, water, dawn, moon, haze, ground, scene, fade, paul, poly, box, bowl, loaf, lamp, people, glory, rays, chain, wallRing, cell, door, papyrus, road, milestone, flow, tileHouse, arch, stoa, room, table, soul, trio, portCity, smoke, mob, trail, goat, needleKit, tent } = K;
  const far = (now, a = 0.6) => people(FAR, now, a, 4.2), hop = (now, on = 1) => Math.abs(Math.sin(now * 5)) * 1.8 * on;
  const me = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.4 * a, PAUL); paul(x, y, r, now, a); };
  return {
    arrive({ s, now }) {
      const H = 214; sky(1); hills(H - 4, L, R, 0.7); ground(H, 0.5); const k = cl(s / 6.4); [[70, 92, 72], [176, 92, 80], [282, 92, 74], [386, 92, 70], [490, 92, 66], [590, 92, 66]].forEach(([x, w, h], n) => tileHouse(x, H, w, h, n < 4 ? ramp(k, 0.16 + n * 0.2, 0.32 + n * 0.2) : 0.1)); box(-60, 130, 62, H - 128, '#25325a', LAMP, 0.95, 1.4); for (let r = 1; r < 6; r++) seg(-60, 130 + r * 14, 2, 130 + r * 14, LAMP, 0.25, 0.8); box(L, 144, 360, H - 142, '#1b274a', LAMP, 0.7, 1.2); arch(-29, H + 2, 54, 64); road((t) => [lerp(L, R, t), 240], () => 13, { n: 46 });
      // 三个人从城门进来，走过一家，亮一家
      trio(lerp(-10, 330, k), 236, now, { gap: 19, hop: k < 1 ? 1 : 0 }); [[60, 0.2], [92, 0.26], [160, 0.42], [196, 0.48], [262, 0.62], [292, 0.68]].forEach(([x, t], n) => { const q = ramp(k, t, t + 0.12); soul(x, lerp(212, 264, q), 6.4, q); });
    },
    stocks({ s, now, half }) {
      const H = 226; cell(H, { half, slit: [330, 62] }); wallRing(52, 116); wallRing(300, 122); const k = ramp(s, 1.3, 3.6); chain(52, 128, 80, 188, 14); chain(300, 134, 280, 188, 12); // 木狗合上；旁边丢着打过人的棍子
      const up = lerp(-50, 0, k); for (const [y, dy] of [[200, 0], [184, up]]) { box(84, y + dy, 190, 15, '#5a3d26', CLAY, 1, 1.7); for (let n = 0; n < 5; n++) seg(92 + n * 36, y + dy + 5 + (n % 2) * 4, 118 + n * 36, y + dy + 4 + (n % 2) * 4, CLAY, 0.4, 0.9); } for (const x of [114, 148, 212, 246]) { g.beginPath(); g.arc(x, 200, 7, 0, Math.PI); fill('#070b18'); ink(CLAY, 1, 1.2); g.beginPath(); g.arc(x, 199 + up, 7, Math.PI, 0); fill('#070b18'); ink(CLAY, 1, 1.2); } box(76, 178, 10, 46, '#4a3428', CLAY, 1, 1.4); box(272, 178, 10, 46, '#4a3428', CLAY, 1, 1.4); box(170, 188 + up, 20, 9, '#3c4668', IRON, 1, 1.2);
      me(58, 206, 10, now, 1 - 0.2 * k); light(302, 208, 8.6, SIL, 1 - 0.2 * k); for (const [x, y, r] of [[312, 240, 0.1], [322, 247, -0.12], [330, 236, 0.22]]) at(x, y, r, () => { box(-44, -2.4, 88, 5, '#6a4a30', CLAY, 1, 1); }); for (let n = 0; n < 5; n++) haze(120 + n * 30, 168, 26, 0.25 * k, RED);
    },
    bold({ s, now }) {
      const H = 212; scene(H, 0.7, 0.5); stoa(200, H, 210, 112, 7, 0.75); tileHouse(-60, H, 92, 66, 0.4); tileHouse(460, H, 92, 66, 0.4); const w = ramp(s, 0, 2.4), k = ramp(s, 1.4, 5); haze(200, 206, 110, 0.6 * k); trio(200, 210, now, { gap: 22, r: 9.5 }); // 红的人从两边逼过来喊，他们没有停，话一直传到听的人那里
      mob([[52, 206], [26, 226], [66, 238], [6, 246], [-30, 220], [348, 206], [374, 228], [334, 240], [396, 246], [432, 220]].map(([x, y]) => [x + (x < 200 ? -60 : 60) * (1 - w), y]), now); for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, t = (now * 0.6 + n * 0.23) % 1, x = 200 + e * lerp(120, 78, t), y = 200 + (n * 11) % 36; seg(x, y, x - e * 9, y - 2, RED, w * Math.sin(Math.PI * t), 2.2); }
      [[112, 252], [142, 246], [172, 256], [202, 248], [232, 256], [262, 246], [290, 252]].forEach(([x, y], n) => { flow((t) => [lerp(200, x, t), lerp(212, y - 6, t) - Math.sin(Math.PI * t) * 12], now, { n: 4, k, sp: 0.4, ph: n * 0.19, r: 1.9 }); soul(x, y, 6.4, ramp(s, 2.8 + n * 0.25, 4.6 + n * 0.25)); });
    },
    pure({ s, now }) {
      const H = 240; scene(H, 0.8, 0.4); const k = ramp(s, 1.6, 6); haze(200, 180, 190, 0.6 * k); // 一罐水倒进碗里，一眼看到底：没有渣，没有混着别的
      at(118, 104, lerp(0.35, 1.2, ramp(s, 0, 1.6)), () => jar(0, 44, 96, 1)); const p = ramp(s, 1.2, 2.2) * (1 - 0.0 * k); if (p > 0) { g.beginPath(); g.moveTo(170, 76); g.quadraticCurveTo(206, 84, 212, lerp(90, 208 - 26 * k, p)); ink('190,222,255', 0.45, 12); g.beginPath(); g.moveTo(170, 76); g.quadraticCurveTo(206, 84, 212, lerp(90, 208 - 26 * k, p)); ink('232,244,255', 0.95, 4); }
      g.beginPath(); g.moveTo(134, 166); g.quadraticCurveTo(146, 234, 192, 236); g.lineTo(244, 236); g.quadraticCurveTo(290, 234, 302, 166); g.closePath(); fill('#5b4334'); g.save(); g.clip(); { const y = lerp(238, 176, k); g.fillStyle = 'rgba(120,170,220,0.5)'; g.fillRect(120, y, 200, 80); for (let n = 0; n < 6; n++) seg(150 + n * 24, y + 8 + (n % 3) * 8, 166 + n * 24, y + 8 + (n % 3) * 8, LAMP, 0.6 * k, 1.2); for (const [a, b] of [[180, 228], [206, 231], [236, 228], [258, 223]]) { ell(a, b, 7, 3.4); fill('#c08f3c'); ink(FAIR, 1, 1); } } g.restore(); g.beginPath(); g.moveTo(134, 166); g.quadraticCurveTo(146, 234, 192, 236); g.lineTo(244, 236); g.quadraticCurveTo(290, 234, 302, 166); ink(CLAY, 1, 2.2); seg(130, 166, 306, 166, CLAY, 0.9, 2.4); trio(356, 232, now, { gap: 16, r: 7 }); soul(48, 238, 6.4, k); soul(76, 248, 6.4, k); soul(24, 250, 6.4, k); far(now);
    },
    tested({ s, now }) {
      const H = 242; scene(H, 0.6, 0.3); const k = ramp(s, 1, 4.6), o = ramp(s, 5, 7.2); haze(150, 170, 150, 0.7, '238,128,64'); // 矿石在火里熔，渣滓漂开，剩下的是金；金子照着信卷
      g.beginPath(); g.moveTo(66, H); g.lineTo(74, 176); g.quadraticCurveTo(150, 150, 226, 176); g.lineTo(234, H); g.closePath(); fill('#3a2e36'); ink(CLAY, 1, 1.7); for (const [a, b, c] of [[80, 200, 30], [190, 200, 34], [74, 222, 34], [192, 222, 38], [78, 180, 142]]) seg(a, b, a + c, b, CLAY, 0.45, 1); poly([[112, H], [116, 206], [150, 194], [184, 206], [188, H]], '#120a10', CLAY, 1, 1.4); K.fire(150, H - 2, 1.25, now);
      const cy = 158; g.beginPath(); g.moveTo(112, cy - 34); g.quadraticCurveTo(116, cy + 8, 136, cy + 8); g.lineTo(164, cy + 8); g.quadraticCurveTo(184, cy + 8, 188, cy - 34); g.closePath(); fill('#6a4636'); g.save(); g.clip(); g.fillStyle = `rgba(${Math.round(lerp(150, 255, k))},${Math.round(lerp(92, 206, k))},${Math.round(lerp(70, 110, k))},1)`; g.fillRect(100, cy - 26, 100, 40); g.restore(); ink(CLAY, 1, 2); for (let n = 0; n < 6; n++) { const q = ramp(s, 1 + n * 0.4, 3 + n * 0.4), a = n % 2 ? 1 : -1, x = lerp(126 + n * 9, 150 + a * (92 + n * 5), q), y = lerp(cy - 26, H - 2, q) - Math.sin(Math.PI * q) * 26; poly([[x - 6, y + 2], [x - 3, y - 5], [x + 4, y - 4], [x + 6, y + 3]], '#2a2830', PALE, 0.85, 1.1); } haze(150, cy - 28, 80, 0.9 * k); if (k > 0.6) rays(150, cy - 28, 26, 42, now, (k - 0.6) * 2, GOLD, 18);
      fade(ramp(s, 4.4, 5.6), () => { haze(312, 172, 90, 0.6 * o); papyrus(312, 158, 104, 56, { cols: 2 }); }); trio(312, 222, now, { gap: 24, r: 9 }); if (o > 0) flow((t) => [lerp(162, 300, t), lerp(cy - 34, 140, t) - Math.sin(Math.PI * t) * 40], now, { n: 8, k: o, sp: 0.3, r: 2.2 });
    },
    heart({ s, now }) {
      const H = 226; scene(H, 0.6, 0.4); const k = ramp(s, 1.6, 5.4); haze(236, -30, 200, 0.9 * k); for (let n = 0; n < 34; n++) { const t = (now * 0.16 + n * 0.618) % 1; if (t > ramp(s, 0.8, 3)) continue; ell(236 + Math.sin(n * 2.4) * 17, lerp(-60, 198, t), 1.7, 1.7); fill(`rgba(255,232,170,${0.9 * Math.sin(Math.PI * t)})`); }
      haze(236, 212, 90, 0.8, PAUL); light(236, 212, 14, PAUL, 1); if (k > 0) { light(236, 212, 7.5 * k, '255,244,204', k); rays(236, 212, 18, 30, now, k); } // 底下的人抛花环叫好，花环落在台边，他没有去看；上面的光照进他里面
      for (let n = 0; n < 5; n++) { const t = cl((s - 0.2 - n * 0.7) / 1.6), x = lerp(40 + n * 12, 78 + n * 31, t), y = lerp(214, 240 + (n % 2) * 9, t) - Math.sin(Math.PI * t) * 60; if (t <= 0) continue; g.beginPath(); g.ellipse(x, y, 15, 8, 0.1 * n, 0.4, 5.9); ink('122,98,62', 0.9, 1.8); for (let m = 0; m < 16; m++) { const a = 0.5 + m * 0.34, e = m % 2 ? 0.45 : -0.45; K.leaf(x + Math.cos(a) * 15, y + Math.sin(a) * 8, Math.atan2(Math.cos(a) * 8, -Math.sin(a) * 15) + e, 0.62, LEAF, 0.95 - 0.3 * k); } } [[14, 224], [40, 236], [66, 222], [90, 208], [-14, 240], [-50, 226], [30, 208]].forEach(([x, y], n) => light(x, y - Math.abs(Math.sin(now * 3 + n)) * 4 * (1 - k), 6.4, LAMP, 1 - 0.45 * k)); people([[334, 244, 1], [360, 236, 2], [384, 248, 3]], now, 1, 6); tileHouse(-120, H, 90, 64, 0.4); tileHouse(470, H, 90, 64, 0.4);
    },
    cover({ s, now }) {
      const H = 240; scene(H, 0.9, 0.4); room(200, H, 330, 172, { now, hang: false }); haze(200, 150, 170, 0.6, '244,176,96'); lamp(330, 106, 1, now); seg(306, 107, 350, 107, CLAY, 1, 4); const k = ramp(s, 1.2, 4.6); // 桌上盖着一块布；掀开来，底下没有藏钱，只有饼和一卷信
      table(196, 190, 214, 48); haze(196, 176, 110, 0.6 * k); fade(cl(k * 1.6), () => { loaf(146, 187, 2); loaf(182, 187, 2); K.letter(246, 178, 56, 0, 1.2); });
      const lift = k * 96, drop = lerp(36, 26, k); g.beginPath(); g.moveTo(100 + 6 * k, 174 - lift); for (let n = 0; n <= 10; n++) g.lineTo(100 + n * 19.2, 174 - lift * (0.86 + 0.14 * Math.cos(n)) + Math.sin(n * 1.3 + now) * 2.4 * k); const E = []; for (let n = 10; n >= 0; n--) E.push([100 + n * 19.2, 174 - lift + drop + (n % 2) * 5]); E.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); fill('#5a4a6a'); ink(FAIR, 0.95, 1.4); for (let n = 1; n < 10; n++) seg(100 + n * 19.2, 176 - lift, 100 + n * 19.2 + 2, 172 - lift + drop, FAIR, 0.3, 1);
      trio(92, 226, now, { gap: 17, r: 7.4 }); [[288, 226], [312, 218], [332, 230]].forEach(([x, y]) => soul(x, y, 6.6, k));
    },
    praise({ s, now }) {
      const H = 220; scene(H, 1, 0.5); stoa(200, H, 420, 120, 13, 0.6); const k = ramp(s, 0.4, 6.4); // 广场上空着的石座，摆好了花环等人站上去；三个人从旁边走过去，没有停
      for (const x of [112, 214, 316]) { box(x - 26, H - 40, 52, 44, '#33406a', LAMP, 1, 1.5); box(x - 32, H - 48, 64, 9, '#3b4a7a', LAMP, 1, 1.4); box(x - 32, H + 2, 64, 9, '#3b4a7a', LAMP, 1, 1.4); for (let r = 0; r < 3; r++) seg(x - 17, H - 30 + r * 9, x + 17 - r * 5, H - 30 + r * 9, LAMP, 0.6, 1.4); for (let m = 0; m < 12; m++) { const a = 0.5 + (m / 11) * 5.3 - 1.57 - 0.5 + 0.26; K.leaf(x + Math.cos(a) * 14, H - 66 + Math.sin(a) * 14, a + 1.3, 0.72, LEAF, 1); } } haze(214, H - 60, 160, 0.3 * (1 - k));
      road((t) => [lerp(L, R, t), 250], () => 12, { n: 46 }); trio(lerp(20, 366, k), 246, now, { gap: 18, hop: k < 1 ? 1 : 0 }); [[150, 232], [262, 232], [172, 236], [286, 234]].forEach(([x, y]) => light(x, y, 5.4, LAMP, 0.9));
    },
    weight({ s, now }) {
      const H = 236; scene(H, 0.9, 0.5); const k = ramp(s, 1.6, 5.4), x = lerp(132, 312, k), y = lerp(134, H - 2, ease(cl(k * 1.4 - 0.4))); // 一块大石头本来可以压在人头上；他们把它挪开，放到一边地上
      for (const [a, b] of [[24, 60], [376, 340]]) { seg(a, H, b, 40, CLAY, 1, 5); } seg(48, 46, 352, 46, CLAY, 1, 6); ell(x, 46, 7, 7); fill('#4a3428'); ink(CLAY, 1, 1.6); seg(x, 52, x, y - 78, CLAY, 1, 2.4); path([[x - 36, y - 58], [x, y - 80], [x + 36, y - 58]]); ink(CLAY, 1, 2.2); poly([[x - 44, y], [x - 47, y - 30], [x - 38, y - 58], [x + 6, y - 62], [x + 40, y - 56], [x + 47, y - 26], [x + 42, y]], STONE, LAMP, 1, 1.8); for (const [a, b] of [[-30, -44], [4, -48], [-14, -26], [20, -30], [-32, -12], [10, -12]]) seg(x + a, y + b, x + a + 15, y + b + 4, LAMP, 0.4, 1.1);
      [[84, 224], [108, 236], [134, 222], [160, 236], [182, 224]].forEach(([a, b], n) => soul(a, b - 8 * k, 6.8, ramp(s, 3 + n * 0.2, 5 + n * 0.2))); haze(134, 216, 90, 0.6 * k); trio(230, 226, now, { gap: 15, r: 7 }); far(now);
    },
    nurse({ s, now }) {
      const H = 240; scene(H, 0.8, 0.3); room(200, H, 330, 176, { now, hang: false }); haze(196, 176, 170, 0.75, '244,176,96'); seg(66, 112, 112, 112, CLAY, 1, 4); lamp(92, 111, 0.9, now, 0.8); jar(334, 238, 42); bowl(296, 238, 15, '240,240,248'); // 夜里一盏大一点的暖光，把几点小光一个个拢到身边
      box(96, 226, 170, 8, '#5a4a6a', FAIR, 0.8, 1.2); for (let n = 0; n < 9; n++) seg(104 + n * 18, 226, 104 + n * 18, 234, FAIR, 0.4, 1); const rock = Math.sin(now * 1.1) * 3, X = 152 + rock, Y = 186; haze(X, Y, 84, 0.8, '250,196,150'); light(X, Y, 14, '250,204,160', 1); [[24, 14, 90], [44, 24, 110], [30, 34, 60], [62, 34, 120], [8, 30, -90]].forEach(([dx, dy, o], n) => { const q = ramp(s, 0.4 + n * 0.7, 2.6 + n * 0.7); light(X + dx + o * (1 - q), Math.min(218, Y + dy + 26 * (1 - q)) + Math.sin(now * 2 + n) * (1 - q) * 2, 4.8, q > 0.6 ? WARM : LAMP, 1); });
    },
    share({ s, now }) {
      const H = 226; scene(H, 0.8, 0.4); haze(200, 150, 170, 0.6); const k = cl((s - 0.4) / 6); // 他把自己灯里的油一盏一盏分给别人，自己的火越来越小
      box(150, 156, 100, 74, STONE, PALE, 1, 1.4); box(140, 148, 120, 9, '#2d3c6a', PALE, 1, 1.4); lamp(204, 148, 2, now, lerp(1, 0.42, k)); haze(160, 118, 60, 0.7 * (1 - 0.5 * k), PAUL); light(252, 122, 9, PAUL, 1);
      [[46, 216], [92, 236], [146, 250], [214, 252], [280, 246], [330, 232], [370, 212]].forEach(([x, y], n) => { const q = ramp(k, n / 8, n / 8 + 0.14), f = (t) => [lerp(166, x - 10, t), lerp(126, y - 14, t) - Math.sin(Math.PI * t) * 34]; if (q > 0 && q < 1) { const e = f(q); haze(...e, 26, 0.9); light(...e, 4, GOLD, 1); for (let m = 1; m < 5; m++) { const [a, b] = f(Math.max(0, q - m * 0.07)); ell(a, b, 2, 2); fill(`rgba(255,226,158,${0.8 - m * 0.17})`); } } lamp(x, y, 0.95, now + n, q); }); far(now);
    },
    sew({ s, now }) {
      const H = 244; scene(H, 0.9, 0.3); room(200, H, 344, 190, { now, hang: false }); const d = cl(s / 7.6) * 2, day = Math.max(0, Math.sin(Math.PI * Math.min(d, 1))), nt = d > 1 ? ramp(d, 1, 1.25) : 0; // 窗外太阳过去，月亮上来；针一直没停
      const wx = 306, wy = 100; box(wx - 34, wy - 28, 68, 58, '#0a1228', CLAY, 1, 2); g.save(); g.beginPath(); g.rect(wx - 33, wy - 27, 66, 56); g.clip(); g.fillStyle = `rgba(150,170,210,${0.75 * day})`; g.fillRect(wx - 34, wy - 28, 68, 58); if (d <= 1) { light(wx - 30 + 60 * d, wy + 18 - 30 * Math.sin(Math.PI * d), 8, GOLD, cl(day * 3)); } if (nt > 0) { for (const [a, b] of [[-22, -16], [20, -10], [-8, 14], [24, 16]]) { ell(wx + a, wy + b, 1.2, 1.2); fill(`rgba(${LAMP},${nt})`); } const mx = lerp(wx - 30, wx + 4, nt); ell(mx, wy - 2, 10, 10); fill('#e9d7a6'); } g.restore(); seg(wx - 40, wy + 32, wx + 40, wy + 32, CLAY, 1, 4); for (const e of [-1, 1]) { const u = wx + e * 34, v = wx + e * 48; poly([[u, wy - 28], [v, wy - 34], [v, wy + 38], [u, wy + 30]], '#5a3d26', CLAY, 1, 1.4); for (const m of [0.33, 0.66]) seg(lerp(u, v, m), wy - 30, lerp(u, v, m), wy + 34, CLAY, 0.5, 1); }
      haze(150, 150, 170, 0.35 + 0.35 * nt, '244,176,96'); seg(54, 104, 100, 104, CLAY, 1, 4); lamp(82, 103, 0.9, now, 0.25 + 0.75 * nt); seg(64, 134, 262, 134, CLAY, 1, 5); for (const x of [70, 256]) seg(x, 134, x, H, CLAY, 1, 4); const sew = cl(s / 7.4); goat(163, 137, 176, 78, { sew, n: 4 });
      const ny = 140 + 76 * sew, w = Math.sin(now * 5) * 7; seg(163 + w, ny - 2, 176 + w, ny - 12, FAIR, 1, 1.8); haze(196, ny - 14, 50, 0.6, PAUL); paul(196 + w * 0.3, ny - 14, 9, now); light(104, 232 + Math.sin(now * 5), 7.4, SIL, 1); light(232, 233 + Math.sin(now * 5 + 1), 7.2, TIM, 1); needleKit(306, 214, 1.1); table(306, 220, 92, 24); for (let n = 0; n < 3; n++) box(330 - n * 2, 230 + n * 5, 34 + n * 3, 5, n % 2 ? '#4b3a36' : '#3b2f33', CLAY, 0.9, 1);
    },
    under({ s, now }) {
      const H = 236; scene(H, 1, 0.6); const k = ramp(s, 0, 2.2), q = ramp(s, 2, 5); tent(200, H, 1.24, lerp(0.35, 1, k), 1); // 缝好的帐篷撑起来；他手里还在做活，话一路讲给坐在底下的人
      fade(k, () => { me(160, 200, 10, now); seg(172, 206, 192, 214, FAIR, 1, 1.6); goat(204, 212, 58, 20, { n: 3 }); }); [[84, 224], [108, 240], [138, 246], [180, 252], [224, 252], [262, 244], [292, 232], [312, 246], [264, 218]].forEach(([x, y], n) => { flow((t) => [lerp(162, x, t), lerp(196, y - 6, t) - Math.sin(Math.PI * t) * 16], now, { n: 3, k: q, sp: 0.4, ph: n * 0.17, r: 1.8 }); soul(x, y, 6.4, ramp(s, 2.6 + n * 0.25, 4.4 + n * 0.25)); }); light(244, 204, 7.4, SIL, k); light(126, 214, 7, TIM, k); tileHouse(-70, H, 92, 64, 0.5); tileHouse(480, H, 92, 64, 0.5);
    },
    plumb({ s, now }) {
      const H = 234; scene(H, 1, 0.5); const k = ramp(s, 0.4, 4), sw = Math.sin(now * 2.2) * 22 * (1 - ramp(s, 0, 4.4)); // 砌好的墙旁边垂一根铅锤线，晃一晃停住，和墙一样直
      for (let r = 0; r < 8; r++) for (let n = 0; n < 4; n++) { const o = r % 2 ? 12 : 0, x0 = 96 + (n ? n * 30 - o : 0), x1 = 96 + (n === 3 ? 112 : (n + 1) * 30 - o); const j = ((r * 7 + n * 5) % 5) * 2 - 4, a = n ? x0 + j : x0, b = n === 3 ? x1 : x1 + ((r * 7 + (n + 1) * 5) % 5) * 2 - 4, Y = H - r * 20; poly([[a + 1, Y - 15], [a + 5, Y - 19], [b - 5, Y - 18], [b - 1, Y - 14], [b - 1, Y - 3], [b - 4, Y], [a + 4, Y - 1], [a + 1, Y - 4]], (n + r) % 3 ? STONE : '#33406a', LAMP, 0.95, 1.2); } box(196, 58, 44, 6, '#5a4030', CLAY, 1, 1.4); const X = 230 + sw; seg(230, 64, X, 204, k > 0.9 ? GOLD : FAIR, 1, 1.8); poly([[X - 6, 202], [X + 6, 202], [X + 7, 214], [X, 226], [X - 7, 214]], '#4a5270', IRON, 1, 1.5); haze(226, 150, 120, 0.7 * k);
      trio(48, 220, now, { gap: 18, r: 7.6 }); [[288, 222], [314, 236], [340, 220], [366, 234], [300, 250], [350, 252]].forEach(([x, y], n) => soul(x, y, 6.6, ramp(s, 2.4 + n * 0.3, 4 + n * 0.3))); haze(330, 10, 130, 0.7 * k); far(now);
    },
    father({ s, now }) {
      sky(1); K.moon(340, 32, 0.9, 0); hills(176, L, R, 0.7); ground(178, 0.4); const f = (t) => [lerp(-20, 420, t), 244 - 44 * t + Math.sin(t * 6) * 9]; road(f, (t) => lerp(19, 11, t), { n: 26 }); tileHouse(372, 178, 60, 42, 0.9); const k = cl(s / 7), up = ramp(s, 2, 3.4), at0 = lerp(0.24, 0.72, k);
      // 大的光走在旁边：前面的催一催，跌倒的扶起来，落在后面的回头等
      const [bx, by] = f(at0); [[0.12, 0], [0.05, 1], [-0.03, 2], [-0.1, 3], [-0.17, 4]].forEach(([d, n]) => { const lag = n === 4 ? 0.05 * (1 - ramp(s, 3.6, 6)) : 0, [x, y] = f(cl(at0 + d - lag)), dn = n === 2 ? 12 * Math.sin(Math.PI * cl((s - 1) / 2.4)) : 0; light(x, y - 4 + dn - hop(now + n, k < 1 && !dn ? 1 : 0), 5.4, up > 0.5 ? WARM : LAMP, dn > 6 ? 0.55 : 1); }); const go = s < 1 ? 0.12 : s < 3.4 ? lerp(0.12, -0.03, ramp(s, 0.8, 1.8)) : lerp(-0.03, -0.17, ramp(s, 3.4, 4.6)), [x, y] = f(cl(at0 + lerp(go, 0, ramp(s, 6, 7.4)))); haze(x, y - 26, 90, 0.7, PAUL); paul(x, y - 24, 12, now); seg(0, 0, 0, 0, PALE, 0, 1); milestone(98, 212, 28); milestone(300, 190, 22);
    },
    gate({ s, now }) {
      const H = 196, k = ramp(s, 0.6, 4.6); sky(1); hills(H, L, R, 0.6); poly([[L, 330], [L, 246], [40, 240], [120, 206], [168, H], [250, H - 2], [300, 210], [380, 236], [R, 246], [R, 330]], '#18233f', PALE, 0.8, 1.4); haze(208, 130, 230, 0.95 * k); door(208, H, 74, 128, { open: k, glow: k }); road((t) => [208 + Math.sin(t * 5) * 34 * t, lerp(H, 320, t)], (t) => lerp(19, 30, t), { n: 14 }); // 门开了，叫他们进去
      if (k > 0.3) flow((t) => [208 + Math.sin(t * 5 + 2) * 30 * t, lerp(150, 262, t)], now, { n: 9, k: 1, sp: 0.2, a: k }); [[196, 210], [226, 218], [190, 230], [240, 238], [206, 246], [176, 252], [262, 254], [230, 262]].forEach(([x, y], n) => { const q = ramp(s, 2.4 + n * 0.25, 7.4), X = lerp(x, 208 + (x - 208) * 0.45, q), Y = lerp(y, y - 34, q); soul(X, Y - hop(now + n, q > 0 && q < 1 ? 1 : 0), lerp(6.8, 6, q), ramp(s, 2.4 + n * 0.25, 4.4 + n * 0.25)); }); people([[60, 256, 1], [340, 254, 2]], now, 0.6, 5);
    },
    grow({ s, now }) {
      const H = 214; scene(H, 0.9, 0.6); g.fillStyle = '#2a2026'; g.fillRect(L, H, R - L, 400); seg(L, H, R, H, CLAY, 0.7, 1.4); for (let r = 1; r < 5; r++) { g.beginPath(); for (let n = 0; n < 60; n++) { const x = L + n * 21 + (r % 2) * 9; g.moveTo(x, H + r * 14); g.lineTo(x + 9, H + r * 14 + 2); } ink(CLAY, 0.28, 1); } const d = ramp(s, 0.4, 2.6), k = ramp(s, 2.6, 7); trio(52, 172, now, { gap: 18, r: 8 }); haze(230, 180, 190, 0.5 * k); // 听起来是人在讲，落到地里是金的种子；自己发芽，长起来
      for (let n = 0; n < 8; n++) { const x = 116 + n * 35, q = cl((s - 0.2 - n * 0.18) / 1.7), X = lerp(60, x, q), Y = lerp(166, H + 14, q) - Math.sin(Math.PI * q) * (50 + n * 5); if (q > 0) { haze(X, Y, 18, 0.8 * q); ell(X, Y, 3.6, 2.6); fill(q < 0.5 ? `rgba(${PAUL},1)` : 'rgba(255,226,158,1)'); } const h = (36 + (n * 17) % 26) * ramp(s, 2.6 + n * 0.15, 6 + n * 0.15); if (h > 1) { seg(x, H + 14, x - 6, H + 14 + h * 0.3, LEAF, 0.7, 1.1); seg(x, H + 14, x + 6, H + 14 + h * 0.34, LEAF, 0.7, 1.1); K.wheat(x, H + 14, h + 20, now, 1, '238,204,110'); K.leaf(x, H - h * 0.2, -0.7, 0.8 * cl(h / 30), LEAF); K.leaf(x, H - h * 0.4, -2.4, 0.8 * cl(h / 30), LEAF); } }
    },
    both({ s, now }) {
      const H = 206; sky(0.8); hills(H, L, 150, 0.6); hills(H, 250, R, 0.6); g.fillStyle = '#111a33'; g.fillRect(L, H - 1, R - L, 20); water(1, 7, 0.04, 208); for (const [a, b] of [[L, 172], [228, R]]) { const P = a < 0 ? [[a, 330], [a, H], [b - 14, H], [b, H + 14], [b - 6, 330]] : [[a + 6, 330], [a, H + 14], [a + 14, H], [b, H], [b, 330]]; poly(P, '#18233f', PALE, 0.8, 1.4); } const a = ramp(s, 0, 2), b = ramp(s, 2.4, 4.6), k = ramp(s, 5, 7);
      // 海那边是犹太的平顶屋，海这边是他们的瓦顶屋：先是那边被围，后来这边也一样；两边的灯都还亮着
      K.house(84, H + 4, 104, 84, 0.9); tileHouse(316, H + 4, 104, 80, 0.9); const M = [[-52, 0], [-34, 22], [44, 26], [58, 2], [6, 34], [-14, 28]]; mob(M.map(([x, y]) => [84 + x * lerp(1.5, 1, a), H + 18 + y]), now, a, 6); mob(M.map(([x, y]) => [316 + x * lerp(1.5, 1, b), H + 18 + y]), now, b, 6); for (const x of [84, 316]) haze(x, H - 26, 80, 0.7 * k); if (k > 0) flow((t) => [lerp(110, 290, t), H - 70 - Math.sin(Math.PI * t) * 40], now, { n: 12, k, sp: 0.18 });
    },
    read({ s, now }) {
      const H = 240; scene(H, 0.5, 0.3); const k = ramp(s, 0.6, 5); room(200, H, 336, 180, { now, lit: lerp(1, 0.45, k) }); papyrus(200, 178, 124, 50, { cols: 2 }); table(200, 212, 144, 28); [[70, 214], [92, 230], [116, 212], [356, 232], [310, 230], [334, 214], [140, 234], [260, 234]].forEach(([x, y], n) => { light(x, y + 4 * k, 6.6, LAMP, 1 - 0.3 * k); }); // 念到这几句，屋里静下来，灯低了一点
      haze(200, 178, 80, 0.5, '244,176,96'); jar(54, 238, 30, 0.8); jar(350, 238, 30, 0.8); haze(290, 184, 40, 0.6); light(290, 184, 7, WARM, 1); for (const [x, y] of [[70, 208], [92, 224], [116, 206], [334, 208], [312, 224]]) flow((t) => [lerp(282, x, t), lerp(184, y, t) - Math.sin(Math.PI * t) * 20], now, { n: 4, k: ramp(s, 0, 2) * (1 - 0.6 * k), sp: 0.3, ph: x * 0.013, r: 1.7 });
    },
    outside({ s, now }) {
      const H = 224; sky(0.7); hills(H - 4, L, R, 0.6); const k = ramp(s, 0.2, 6); moon(120, 40, 0.8, 0); for (const [x, y, r] of [[90, 30, 46], [140, 48, 52], [40, 56, 60], [-30, 30, 70], [190, 26, 44]]) smoke(x - 130 * (1 - k), y, r, now + x, 0.9, 0.08); ground(H, 0.6); tileHouse(250, H, 150, 106, 1); tileHouse(-60, H, 92, 60, 0); tileHouse(60, H, 100, 64, 0); tileHouse(400, H, 100, 68, 0); tileHouse(520, H, 96, 62, 0); haze(226, H - 20, 90, 0.7, '244,176,96'); jar(176, H + 6, 34); road((t) => [lerp(L, R, t), 250], () => 11, { n: 46 }); // 同一间屋子，从外面看：云遮了月亮，只剩这一家的门窗亮着，人陆续进去听
      [[120, 0], [320, 1], [90, 2]].forEach(([x, n]) => { const q = ramp(s, 0.6 + n * 1.2, 3.6 + n * 1.2); light(lerp(x, 228, q), lerp(240, H - 10, q) - hop(now + n, q < 1 ? 1 : 0), 6, LAMP, 1 - ramp(q, 0.9, 1)); });
    },
    thread({ s, now }) {
      sky(1); hills(184, L, R, 0.8); ground(186, 0.3); portCity(86, 190, 0.56, 0.9); const k = cl(s / 7), f = (t) => [lerp(110, 440, t), 192 + 66 * t + Math.sin(t * 6) * 8]; road(f, (t) => lerp(5, 17, t), { n: 24 }); milestone(236, 210, 22); milestone(352, 230, 32); people([[70, 200, 1], [92, 206, 2], [112, 200, 3], [54, 208, 4]], now, 1, 4.4); // 人越走越远，有一根金线一直没断
      const [x, y] = f(lerp(0.2, 0.74, k)), P = []; for (let n = 0; n <= 24; n++) { const t = n / 24; P.push([lerp(92, x, t), lerp(188, y - 12, t) - Math.sin(Math.PI * t) * lerp(20, 74, k)]); } path(P); ink(GOLD, 0.25, 8); path(P); ink('255,226,158', 1, 1.8); flow((t) => { const u = t * 24, n = Math.min(23, Math.floor(u)); return [lerp(P[n][0], P[n + 1][0], u - n), lerp(P[n][1], P[n + 1][1], u - n)]; }, now, { n: 6, sp: 0.16, r: 2.2 }); haze(92, 176, 70, 0.6); trio(x, y - 10, now, { gap: 17, r: 8.4, hop: k < 1 ? 1 : 0 });
    },
    blocked({ s, now }) {
      sky(0.8); poly([[L, 330], [L, 214], [-40, 206], [60, 200], [110, 150], [146, 96], [176, 74], [196, 118], [206, 196], [226, 196], [240, 110], [262, 64], [300, 92], [346, 150], [420, 206], [R, 214], [R, 330]], '#1a2546', PALE, 0.9, 1.5); for (const [a, b, c, d] of [[146, 100, 134, 150], [176, 78, 178, 130], [120, 146, 100, 186], [262, 70, 264, 130], [300, 98, 314, 148], [250, 120, 246, 170]]) seg(a, b, c, d, PALE, 0.35, 1.1); portCity(360, 200, 0.3, 1); haze(360, 180, 60, 0.7); const f = (t) => [lerp(-60, 420, t), 226 + Math.sin(t * 5) * 6 - 8 * t]; road(f, (t) => lerp(17, 8, t), { n: 26 });
      // 往回去的路要穿过一道山口；他走到那里，黑烟堵上来，退回去，再走一次，还是过不去
      const up = 0.35 + 0.65 * Math.max(ramp(s, 1.4, 2.4) * (1 - ramp(s, 3, 3.8)), ramp(s, 4.8, 5.8)); for (const [x, y, r] of [[214, 214, 44], [222, 178, 38], [208, 146, 32], [238, 226, 40], [226, 120, 24]]) smoke(x, y, r * up, now + x, up, 0.12); const go = s < 2.4 ? lerp(0.16, 0.44, ramp(s, 0, 2.2)) : s < 4 ? lerp(0.44, 0.26, ramp(s, 2.4, 3.8)) : s < 6 ? lerp(0.26, 0.46, ramp(s, 4, 5.8)) : lerp(0.46, 0.4, ramp(s, 6, 7.4)), [x, y] = f(go); me(x, y - 9 - hop(now, s < 7 ? 1 : 0), 10, now); { const [a, b] = f(0.17); light(a, b - 6, 7.4, SIL, 1); light(a + 20, b - 2, 7.2, TIM, 1); }
    },
    wreath({ s, now }) {
      sky(0.8); haze(200, -20, 240, 0.8 * ramp(s, 3, 7)); hills(250, L, R, 0.5); const N = 15, R0 = 78, k = cl(s / 5.6); // 叶子编成的环，叶子之间一点一点亮起来的，是他们
      haze(200, 140, 170, 0.55 * ramp(s, 2, 7)); const A = (t) => 1.1 + Math.PI / 2 - 0.55 + t * (Math.PI * 2 - 1.1); { const P = []; for (let n = 0; n <= 50; n++) { if (n / 50 > cl(k * 1.3)) break; const a = A(n / 50) - 0.55; P.push([200 + Math.cos(a) * R0, 136 + Math.sin(a) * R0]); } if (P.length > 1) { path(P); ink('122,98,62', 1, 3.4); } }
      for (let n = 0; n < 52; n++) { const t = n / 51; if (t > k * 1.3) break; const a = A(t) - 0.55, e = n % 2 ? 1 : -1; K.leaf(200 + Math.cos(a) * R0, 136 + Math.sin(a) * R0, a + Math.PI / 2 + e * 0.7, 1.5, LEAF, 1); } for (let n = 0; n < N; n++) { const a = A((n + 0.5) / N) - 0.55, q = ramp(s, 1 + n * 0.32, 2.2 + n * 0.32), r = R0 + (n % 2 ? 9 : -9); haze(200 + Math.cos(a) * r, 136 + Math.sin(a) * r, 26, 0.6 * q); soul(200 + Math.cos(a) * r, 136 + Math.sin(a) * r, 6.2 * q, q); } trio(200, 252, now, { gap: 20 });
    },
    joy({ s, now }) {
      const H = 208, d = ramp(s, 0.4, 5); sky(1 - 0.5 * d); dawn(0.75 * d); hills(H - 2, L, R, 0.7); haze(200, H - 30, 220, 0.9 * d); light(200, lerp(H + 24, H - 34, d), 20, GOLD, d); rays(200, lerp(H + 24, H - 34, d), 30, 56, now, d); ground(H, 0.6); const P = scatter(34, -120, 520, 222, 268, 71, 24).filter(([x, y]) => Math.hypot(x - 200, (y - 240) * 1.5) > 44); P.forEach(([x, y, t], n) => soul(x, y - Math.abs(Math.sin(now * 2.4 + t)) * 7 * d, 6.4, ramp(s, 1 + Math.abs(x - 200) / 90, 2.6 + Math.abs(x - 200) / 90))); trio(200, 240 - Math.abs(Math.sin(now * 2.4)) * 6 * d, now, { gap: 21, r: 9 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
