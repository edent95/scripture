// 《撒母耳记上》第 24 章故事版的画面：隐基底的山洞，割下来的外袍一角。
// 光照第 22 章：大卫 金，扫罗 紫加王冠，大卫的人与扫罗的精兵 蓝白，在扫罗耳边说话的人 = 灰。扫罗的外袍 = 紫色的羊毛布，边上织着条纹、缀着穗子；割下来的那一角从头到尾画成同一块。
// 扫罗进洞解手只画他走进洞里坐下，不画别的。耶和华没有样子，只有光。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { EARTH, SAULC, outlaw } from './1samuel-22.js';

const GREY = '160,170,196';
const RND = (() => { const r = seeded(2424); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '住在隐基底的几处山寨里', set: 'engedi', dur: 7.5, p: {} },
  { at: '挑选了三千个精兵', set: 'three', dur: 8, p: {} },
  { at: '扫罗进去解手', set: 'enter', dur: 8, p: {} },
  { at: '大卫的人对他说', set: 'whisper', dur: 7.5, p: {} },
  { at: '悄悄割下了扫罗外袍的一角', set: 'cut', dur: 8, p: {} },
  { at: '大卫心里难受起来', set: 'regret', dur: 7, p: {} },
  { at: '拦阻他的人', set: 'stop', dur: 7.5, p: {} },
  { at: '扫罗从洞里起身', set: 'go', dur: 7, p: {} },
  { at: '我主我王', set: 'call', dur: 7.5, p: {} },
  { at: '你为什么听别人的话', set: 'talk', dur: 7, p: {} },
  { at: '看你外袍的一角在我手里', set: 'show', dur: 8, p: {} },
  { at: '你却在猎取我的性命', set: 'hunt', dur: 7, p: {} },
  { at: '在我和你中间判断', set: 'judge', dur: 7, p: {} },
  { at: '追一只跳蚤', set: 'flea', dur: 8, p: {} },
  { at: '扫罗就放声大哭', set: 'weep', dur: 7, p: {} },
  { at: '我却用坏事报答你', set: 'repay', dur: 8, p: {} },
  { at: '我知道你一定会作王', set: 'reign', dur: 7.5, p: {} },
  { at: '不除灭他的后代', set: 'heirs', dur: 7.5, p: {} },
  { at: '大卫就向扫罗起了誓', set: 'oath', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, palm, path, seg, sky } = K;
  const S = outlaw(K), { circlet, above, blade, crown, curve, david, day, fade, folk, goat, haze, house, land, one, prints, quad, road, rock, saul, say, seat, shape, spear } = S;
  const EARTHLAND = '#3a3140';
  /** 割下来的一角：左上是刀口（一道有点歪的斜边），右边和下边镶一道金线，角上垂一条长穗子。左上角在 (x, y)，k=1 时约 44 见方 */
  const corner = (x, y, k, rot = 0, now = 0) => at(x, y, rot, () => { g.scale(k, k); const w = Math.sin(now * 1.6) * 1.4, P = () => { g.beginPath(); g.moveTo(1, 28); g.quadraticCurveTo(10, 24, 17, 15); g.quadraticCurveTo(25, 9, 37, 0); g.quadraticCurveTo(48 + w, 20, 45, 45); g.quadraticCurveTo(22, 48 + w, 0, 45); g.closePath(); }; P(); fill('#6a4f9a'); g.save(); P(); g.clip(); for (const [a, b, u, v] of [[14, 20, 6, 46], [22, 12, 20, 46], [30, 6, 32, 46]]) { shape([[a, b], [(a + u) / 2 + 3, 30, u, v]]); ink('214,196,246', 0.45, 1.1); } g.restore(); P(); ink('226,210,255', 1, 1.5); shape([[41, 3], [45 + w, 22, 41, 41]]); g.quadraticCurveTo(20, 44 + w, 1, 41); ink('255,214,140', 1, 1.8); for (const e of [-2.4, 0, 2.4]) seg(45, 45, 47 + e + w, 58, '255,226,158', 1, 1.4); ell(45, 45, 2.4, 2.4); fill(`rgba(${GOLD},1)`); });
  /** 洞里面：洞口在 mx，外面是傍晚的天；右边越来越深 */
  const inside = (now, { mx = 60, lit = 1 } = {}) => {
    g.fillStyle = '#12101f'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 46; n++) { const x = L + RND[n] * (R - L), y = -40 + RND[n + 50] * 240, l = 14 + RND[n + 100] * 26; path([[x, y], [x + l * 0.4, y + l * 0.7], [x + l * 0.2, y + l * 1.3], [x + l, y + l * 2]]); ink(EARTH, 0.16, 1); }
    const M = () => { path([[mx - 62, 214], [mx - 56, 160], [mx - 66, 128], [mx - 38, 86], [mx - 20, 60], [mx + 8, 66], [mx + 30, 52], [mx + 50, 84], [mx + 48, 118], [mx + 66, 150], [mx + 58, 186], [mx + 66, 214]]); g.closePath(); }; g.save(); M(); g.clip(); day(0.75 * lit); land(176); g.restore(); M(); ink(EARTH, 1, 2); haze(mx, 160, 150, 110, 0.35 * lit, '255,206,160');
    shape([[L, 8], [-100, 26, -20, 14], [40, 30, 96, 18], [150, 34, 200, 20], [260, 42, 318, 26], [380, 44, R, 22]]); g.lineTo(R, -400); g.lineTo(L, -400); g.closePath(); fill('#1e1a2e'); ink(EARTH, 0.6, 1.3); g.fillStyle = '#1f1b2d'; g.fillRect(L, 212, R - L, 400); path([[L, 214], [-60, 210], [40, 215], [130, 211], [230, 216], [330, 210], [430, 215], [R, 211]]); ink(EARTH, 0.8, 1.4); for (let n = 0; n < 16; n++) { ell(L + RND[n + 150] * (R - L), 224 + RND[n + 170] * 40, 7 + RND[n] * 8, 3); fill('#2c2740'); ink(EARTH, 0.35, 0.8); } };
  /** 摊在地上的外袍。part = 右下那一角还在 */
  const robe = (x, y, k, part = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-30, -16], [-42, -6, -46, 4], [0, 11, 46, 6], part ? [90, 8, 110, 2] : [60, 6, 80, 4]]); if (part) g.lineTo(100, -14); else { g.lineTo(77, -3); g.lineTo(86, -6); g.lineTo(83, -12); g.lineTo(91, -16); } g.quadraticCurveTo(40, -24, -30, -16); g.closePath(); fill('#4f3a78'); ink('206,186,246', 1, 1.5); for (let n = 0; n < 6; n++) { shape([[-22 + n * 15, -17], [-14 + n * 17, -8, -24 + n * 19, 5]]); ink('206,186,246', 0.35, 1); } shape([[-43, -1], [0, 7, 46, 2], [60, 2, part ? 106 : 78, -1]]); ink(GOLD, 1, 2); });
  /** 扫罗在洞里坐着，外袍拖在旁边地上 */
  const seated = (x, y, k, now, part = 1) => { robe(x + 14 * k, y, k, part); saul(x - 20 * k, y - 52 * k, 14 * k, now); };
  const men = (x, y, n = 14, a = 0.55, seed = 0) => { for (let m = 0; m < n; m++) folk(x + (m % 5) * 21 + RND[m + seed] * 9, y + Math.floor(m / 5) * 16 + RND[m + seed + 30] * 5, 5, a); };
  /** 外面：右边是有洞的崖，左边是往下去的路 */
  const outside = (dk = 0.45) => { day(dk); land(160, 1); g.fillStyle = EARTHLAND; g.fillRect(L, 190, R - L, 300); for (let n = 0; n < 24; n++) { ell(L + RND[n + 200] * (R - L), 206 + RND[n + 230] * 60, 6 + RND[n] * 5, 2.4); fill('rgba(116,100,98,0.7)'); } rock([[252, 300], [262, 196], [280, 130], [306, 82], [350, 56], [400, 64], [460, 44], [R, 60], [R, 300]], { n: 14, seed: 10 }); S.mouth(328, 206, 38, 60, 0); };
  return {
    engedi({ now, s }) {
      day(0.4); land(150, 1); g.fillStyle = '#24527c'; g.fillRect(238, 160, R, 60); for (let n = 0; n < 7; n++) seg(250 + n * 8, 168 + n * 7, R, 168 + n * 7, LAMP, 0.35, 1); g.fillStyle = EARTHLAND; g.fillRect(L, 214, R - L, 300); rock([[L, 300], [L, 60], [-60, 40], [10, 34], [64, 52], [90, 46], [128, 66], [150, 92], [168, 90], [190, 122], [206, 176], [222, 222], [240, 300]], { n: 22 }); [[60, 150], [120, 118], [156, 172], [22, 96]].forEach(([x, y], n) => S.mouth(x, y, 15, 20, 0.4 + 0.5 * ramp(s, 2 + n, 4 + n))); // 高崖、泉水、右边的死海
      for (let n = 0; n < 6; n++) { shape([[196 + n * 2, 150], [204 + n * 2, 190, 214 + n * 3, 236]]); ink(LAMP, 0.45 + 0.35 * Math.sin(now * 4 + n * 2), 1.3); } ell(232, 244, 34, 8); fill('#2a6a94'); ink(LAMP, 1, 1.3); for (const [x, h] of [[268, 52], [290, 40], [312, 58], [186, 36]]) palm(x, 246, h, 1); const t = ramp(s, 0.3, 6), W = curve([-20, 262], [60, 256], [130, 226], [120, 116]); prints(W, t, GOLD, 1, 0.05); for (let n = 14; n > 0; n--) { const [x, y] = W(cl(t * 1.1 - n * 0.03)); folk(x + (RND[n] - 0.5) * 12, y - 4, 3.8); } const [x, y] = W(t); david(x, y - 6, 9.5, now);
    },
    three({ now, s }) {
      day(0.35); land(170); g.fillStyle = EARTHLAND; g.fillRect(L, 186, R - L, 300); rock([[196, 200], [214, 128], [240, 92], [262, 100], [282, 58], [312, 44], [336, 76], [364, 66], [402, 98], [470, 90], [R, 110], [R, 200]], { n: 14 }); [[244, 92, 1, 0.62], [310, 44, -1, 0.66], [366, 66, 1, 0.6], [286, 132, -1, 0.56]].forEach(([x, y, d, k]) => goat(x, y, k, d, now)); seg(266, 133, 308, 133, EARTH, 1, 2); const t = ramp(s, 0.2, 7); g.beginPath(); for (let n = 0; n < 3000; n++) { const u = RND[n % 1400], v = RND[(n * 7 + 311) % 1399], w = RND[(n * 13 + 77) % 1397], x = lerp(-250, 0, t) - 30 + (u + w) * 125 + (n % 3) * 18, y = 200 + v * 56 + Math.sin(x * 0.04) * 4; g.rect(x, y, 1.9, 1.9); } fill(`rgba(${LAMP},0.95)`); for (let n = 0; n < 40; n++) spear(lerp(-250, 0, t) + RND[n] * 260, 206 + RND[n + 40] * 50, 26, 0.85); saul(lerp(12, 262, t), 218, 12, now); // 三千个点就是三千人；崖上是野山羊
    },
    enter({ now, s }) {
      inside(now); const t = ramp(s, 0.4, 4), k = ramp(s, 3.6, 6.4); g.save(); g.beginPath(); g.rect(2, 60, 116, 152); g.clip(); for (let n = 0; n < 12; n++) folk(26 + (n % 6) * 12, 200 - Math.floor(n / 6) * 8, 2.6, 0.9); g.restore(); const x = lerp(36, 150, t); if (t < 0.99) { saul(x, lerp(196, 188, t), lerp(9, 15, t), now); prints((q) => [lerp(36, x - 10, q), 222], 1, SAULC, 1, 0.14); } else seated(150, 236, 1, now); fade(k, () => { david(330, 224, 10, now, 0.75); men(300, 238, 12, 0.5); }); // 光从洞口进来；深处慢慢看得见大卫和他的人
    },
    whisper({ now, s }) {
      inside(now, { mx: -40 }); const t = ramp(s, 0.4, 3), k = ramp(s, 3, 6.4); seated(84, 226, 0.72, now); david(252, 222, 13, now); men(292, 212, 13, 0.85, 7); for (let n = 0; n < 4; n++) say(292 + (n % 2) * 20, 210 + n * 12, Math.PI, now + n * 0.7, LAMP, t * (1 - 0.6 * k), 26, 10, 0.35); at(lerp(330, 270, k), lerp(200, 176, k), lerp(1.2, -0.9, k), () => { haze(0, -24, 46, 46, 0.7 * k, '196,208,232'); blade(0, 0, 1.15); }); // 有人把刀递过来，朝着那个坐着的人
    },
    cut({ now, s }) {
      // 近看：外袍铺在地上，刀从一角划过去，那一角离开了
      inside(now, { mx: -120, lit: 0.8 }); const c = ramp(s, 1, 4), u = ramp(s, 4.4, 7); haze(210, 180, 190, 110, 0.55); saul(22, 78, 17, now);
      const RB = () => { g.beginPath(); g.moveTo(8, 126); g.quadraticCurveTo(-30, 180, -40, 250); g.lineTo(60, 256); g.quadraticCurveTo(120, 250, 178, 254); g.lineTo(181, 222); g.quadraticCurveTo(195, 219, 207, 204); g.quadraticCurveTo(221, 193, 240, 178); g.quadraticCurveTo(232, 160, 218, 150); g.quadraticCurveTo(120, 150, 56, 118); g.closePath(); }; RB(); fill('#4f3a78'); g.save(); RB(); g.clip(); for (let n = 0; n < 9; n++) { shape([[20 + n * 9, 118], [40 + n * 24, 170, 10 + n * 28, 262]]); ink('206,186,246', 0.3, 1.4); } for (const [q, col] of [[7, '255,214,140']]) { shape([[-50, 252 - q], [60, 258 - q, 190, 255 - q]]); ink(col, 1, 3); } g.restore(); RB(); ink('226,210,255', 1, 1.8); 
      corner(178 + 40 * u, 178 - 74 * u, 1.72, 0.02 + u * 0.12, now); const bx = lerp(180, 234, c), by = lerp(224, 180, c); at(lerp(bx + 34, 336, u), lerp(by + 52, 262, u), lerp(-0.58, -0.35, u), () => blade(0, 0, 1.15)); david(lerp(286, 330, u), lerp(222, 200, u), 15, now);
    },
    regret({ now, s }) {
      inside(now, { mx: -90, lit: 0.7 }); seated(40, 226, 0.75, now, 0); const t = ramp(s, 0.6, 5); haze(236, 200, 110, 80, 0.6 * (1 - 0.4 * t)); corner(178, 176, 1.3, -0.05, now); david(276, lerp(170, 214, t), 14, now, lerp(1, 0.6, t)); blade(334, 244, 1, 1.45); for (let n = 0; n < 4; n++) { const q = (now * 0.3 + n / 4) % 1; ell(276 + (n % 2 ? 9 : -9), lerp(218, 244, q), 2, 2.8); fill(`rgba(${LAMP},${0.95 * t * Math.sin(Math.PI * q)})`); } men(340, 196, 8, 0.4, 50); // 刀放下了，他对着那一角低下去
    },
    stop({ now, s }) {
      inside(now, { mx: -60 }); const t = ramp(s, 0.4, 2.6), k = ramp(s, 3, 6.4); seated(66, 226, 0.72, now, 0); const dx = lerp(290, 214, t); david(dx, 212, 14, now); corner(dx - 54, 218, 0.62, 0, now); for (let n = 0; n < 15; n++) { const x0 = 262 + (n % 5) * 24 + RND[n] * 8, y = 192 + Math.floor(n / 5) * 20 + RND[n + 30] * 5, x = x0 - 20 * t * (1 - k) + 26 * k; folk(x, y, 5.6, lerp(1, 0.7, k)); if (n % 3 === 0) blade(x - 11, y + 4, 0.5, lerp(-1.1, -2.9, k)); } // 他挡在中间，刀都垂下去
    },
    go({ now, s }) {
      outside(); const t = ramp(s, 0.3, 6.2), P = curve([326, 204], [280, 244], [180, 250], [70, 214]); road((q) => P(q), 22, 12, 0.7); prints(P, t, SAULC, 1.1, 0.05); const [x, y] = P(t); saul(x, y - 8, lerp(13, 9.5, t), now); for (let n = 0; n < 60; n++) folk(-40 + RND[n] * 100, 190 + RND[n + 60] * 26, 2.8, 0.85); fade(ramp(s, 3.4, 5.4), () => { david(334, 194, 8, now); corner(298, 180, 0.42, 0, now); });
    },
    call({ now, s }) {
      outside(); const t = ramp(s, 0.2, 2.2), b = ramp(s, 4, 6.4), x = lerp(328, 262, t); road((q) => [lerp(290, -60, q), lerp(236, 206, q)], 24, 12, 0.7); prints((q) => [lerp(326, x + 10, q), lerp(212, 244, q)], t, GOLD, 1.1, 0.12); david(x, lerp(lerp(196, 214, t), 246, b), lerp(12, 10, b), now); say(x - 6, 216, Math.PI + 0.1, now, GOLD, t * (1 - b * 0.8), 120, 20, 0.35); const k = ramp(s, 2.6, 4); saul(lerp(60, 112, k), lerp(202, 210, k), 12, now); prints((q) => [lerp(66, 100, q), 228], k, SAULC, 1, 0.24); for (let n = 0; n < 50; n++) folk(-70 + RND[n] * 100, 186 + RND[n + 60] * 26, 2.8, 0.85); // 他伏在地上
    },
    talk({ now, s }) {
      sky(0.7); land(176); const t = ramp(s, 0.4, 3), k = ramp(s, 3, 6); saul(150, 212, 14, now); david(330, 222, 12, now); say(330, 220, Math.PI, now, GOLD, k, 90, 20, 0.3); for (let n = 0; n < 4; n++) { const x = [78, 100, 128, 96][n], y = [196, 172, 246, 234][n]; one(lerp(x - 90, x, t), y, GREY, 7.5, 1, now); say(x, y, [0.25, 0.75, -0.7, -0.35][n], now + n * 0.4, GREY, t, 32, 10, 0.4); } haze(180, 92, 120, 66, 0.8 * k, GREY); fade(k * 0.9, () => { one(232, 100, GOLD, 9, 0.8, now); blade(216, 104, 0.95, -1.3); saul(128, 98, 8, now); }); // 旁人在他耳边说的：大卫拿着刀要害他
    },
    show({ now, s }) {
      sky(0.75); land(190); const t = ramp(s, 0.6, 3.6), k = ramp(s, 4, 6.6); david(290, 224, 15, now); prints((q) => [lerp(360, 306, q), 246], 1, GOLD, 1.1, 0.14); haze(218, 122, 130, 100, 0.9 * t); corner(lerp(262, 172, t), lerp(208, 74, t), lerp(0.7, 2.1, t), lerp(0.4, 0.03, t), now); // 高高举起来的那一角
      saul(64, 200, 14, now); fade(k, () => robe(66, 250, 0.72, 0)); blade(330, 256, 0.8, 1.5);
    },
    hunt({ now, s }) {
      sky(0.55); land(150); g.fillStyle = EARTHLAND; g.fillRect(L, 176, R - L, 300); const t = ramp(s, 0.2, 6.6), dx = lerp(196, 306, t); rock([[210, 214], [222, 176], [244, 160], [266, 178], [276, 214]], { n: 4 }); rock([[330, 240], [342, 196], [370, 176], [402, 196], [420, 240]], { n: 5, seed: 5 }); prints((q) => [lerp(120, dx - 10, q), 236 + Math.sin(q * 9 * (0.6 + 0.4 * t)) * 9], 1, GOLD, 1.1, 0.06); david(dx, 228 + Math.sin(9 * t) * 5, 10, now); saul(lerp(-20, 116, t), 208, 14, now); for (let n = 0; n < 34; n++) { const x = lerp(-120, 20, t) + RND[n] * 150 - 40, y = 184 + RND[n + 60] * 68; folk(x, y, 4.4); if (n % 2) spear(x + 4, y + 4, 36, 1, 1.25 + RND[n] * 0.2); } // 满山追一点光
    },
    judge({ now, s }) {
      sky(0.7); land(184); const t = ramp(s, 0.6, 4.6); above(200, 0.4 + 0.6 * t, now, -80); saul(66, 222, 14, now); david(334, 222, 14, now); for (let n = 0; n < 30; n++) { const q = n / 29, k = ramp(t, q * 0.8, q * 0.8 + 0.2); ell(200 + Math.sin(q * 5) * 9 + (RND[n + 900] - 0.5) * 22, lerp(24, 232, q), 1.5 + RND[n + 940], 1.5 + RND[n + 940]); fill(`rgba(${GOLD},${0.95 * k})`); } blade(lerp(306, 278, t), lerp(214, 254, t), 1.1, lerp(-0.8, 1.55, t)); corner(352, 236, 0.5, 0, now); // 一串金点落在两个人中间；刀放在地上，刀尖朝着自己这边
    },
    flea({ now, s }) {
      day(0.35); land(160); g.fillStyle = EARTHLAND; g.fillRect(L, 184, R - L, 300); const t = ramp(s, 0.2, 3.6); saul(lerp(-60, 66, t), 198, 13, now); for (let n = 0; n < 80; n++) { const x = lerp(-160, -20, t) + RND[n] * 120 - 40, y = 190 + RND[n + 90] * 64; folk(x, y, 3.8); if (n % 3 === 0) spear(x + 4, y + 7, 30, 0.95, 0.1); }
      at(222, 240, 0, () => { const c = '#5b5468', q = '206,196,214'; for (const [a, b, u, v] of [[-26, -8, -44, 2], [-20, -4, -34, 8], [22, -8, 40, 3], [28, -10, 50, -2]]) { shape([[a, b], [(a + u) / 2, b + 6, u, v]]); ink(q, 1, 5.4); shape([[a, b], [(a + u) / 2, b + 6, u, v]]); ink('91,84,104', 1, 3); } shape([[-34, -6], [-34, -22, -12, -22], [10, -18, 26, -22], [42, -20, 40, -6], [20, 3, -34, -6]]); g.closePath(); fill(c); ink(q, 1, 1.5); shape([[-32, -14], [-48, -22, -58, -10]]); ink(q, 1, 2.6); shape([[34, -16], [46, -22, 56, -14], [66, -8, 76, -3], [76, 2, 62, 3], [48, 4, 36, -4]]); g.closePath(); fill(c); ink(q, 1, 1.5); shape([[48, -17], [44, -6, 52, 0], [58, -6, 55, -14]]); g.closePath(); fill('#443e52'); ink(q, 1, 1.2); seg(59, -8, 64, -6, q, 1, 1.4); for (let n = 0; n < 8; n++) seg(-26 + n * 7, -18, -22 + n * 7, -11, q, 0.4, 0.9); }); // 躺着的一条死狗
      const k = ramp(s, 3.6, 5), v = cl((s - 3.6) / 3.9), hop = (q) => Math.abs(Math.sin(q * Math.PI * 2)) * 74 * (1 - q * 0.35), fx = lerp(236, 336, v); fade(k, () => { for (let n = 0; n < 26; n++) { const q = n / 26; if (q > v) break; ell(lerp(236, 336, q), 212 - hop(q), 1.2, 1.2); fill('rgba(246,206,150,0.7)'); } at(fx, 210 - hop(v), 0, () => { g.scale(0.95, 0.95); shape([[-7, 0], [-6, -9, 2, -9], [9, -8, 9, -1], [2, 4, -7, 0]]); g.closePath(); fill('#7a4a34'); ink('246,190,140', 1, 1.2); for (const e of [-2, 2, 5]) seg(e, -8, e - 2, 1, '246,190,140', 0.6, 0.7); path([[-4, 1], [-12, -13], [-17, 7]]); ink('246,190,140', 1, 1.4); path([[2, 2], [-1, 6]]); ink('246,190,140', 1, 1.1); path([[6, 1], [7, 6]]); ink('246,190,140', 1, 1.1); }); }); // 一只跳蚤，跳着走
    },
    weep({ now, s }) {
      sky(0.8); land(180); const t = ramp(s, 0.8, 4); david(322, 216, 13, now); say(322, 216, Math.PI, now, GOLD, 1 - t, 70, 18, 0.35); haze(150, 200, 120, 90, 0.8 * t, SAULC); saul(150, lerp(196, 218, t), 16, now, { a: 1 - 0.4 * t }); S.tears(150, 226, 258, now, t); say(150, 186, -Math.PI / 2, now, SAULC, t, 90, 20, 0.8); corner(262, 222, 0.7, 0, now); at(lerp(118, 92, t), lerp(236, 256, t), lerp(0, 1.45, t), () => spear(0, 0, 84, 1)); // 矛掉在地上
    },
    repay({ now, s }) {
      sky(0.7); land(186); saul(62, 224, 14, now); david(338, 224, 14, now); const a = ramp(s, 0.4, 3.4), b = ramp(s, 3.6, 6.8), A = curve([90, 200], [140, 120], [250, 110], [306, 200]), B = curve([312, 206], [250, 90], [150, 90], [96, 190]); for (let n = 0; n < 3; n++) { const q = cl(a * 1.3 - n * 0.14); if (q > 0 && q < 1) { const [x, y] = A(q), [u, v] = A(q + 0.02); at(x, y, Math.atan2(v - y, u - x) + Math.PI / 2, () => spear(0, 0, 74, 1)); } if (q >= 1) at(268 + n * 12, 258 - (n % 2) * 5, 1.3 + n * 0.09, () => spear(0, 0, 74, 0.8)); } // 他扔过来的是矛，落在大卫脚边
      if (b > 0) { const [x, y] = B(b); haze(x, y, 70, 60, 1); for (let n = 1; n < 14; n++) if (b - n * 0.045 > 0) { const [u, v] = B(b - n * 0.045); ell(u, v, 3 - n * 0.14, 3 - n * 0.14); fill(`rgba(${GOLD},${0.95 - n * 0.06})`); } corner(x - 22, y - 22, 0.95, 0, now); } // 还回去的是好的：那一角，还有他的命
    },
    reign({ now, s }) {
      sky(0.85); land(180); const t = ramp(s, 0.2, 3), k = ramp(s, 2, 6); saul(60, 226, 13, now); say(60, 226, -0.3, now, SAULC, 1 - 0.5 * k, 46, 20, 0.4); fade(k, () => { for (const x of [96, 156, 304, 364]) house(x, 204 + (x % 5), 0.42, now, { stair: 0 }); }); haze(230, 130, 130, 100, 0.9 * t); fade(t, () => seat(230, 232, 1.7)); david(lerp(330, 230, t), lerp(226, 164, t), 15, now); (t < 0.97 ? circlet : crown)(230, lerp(100, 146, t), 1.75, t); for (let n = 0; n < 30; n++) { const x = 120 + (n % 15) * 16 + RND[n] * 7; if (Math.abs(x - 230) > 48) folk(x, 242 + Math.floor(n / 15) * 12, 4, k); }
    },
    heirs({ now, s }) {
      sky(0.7); land(180); const k = ramp(s, 3.8, 6.6); saul(66, 214, 14, now); for (let n = 0; n < 7; n++) { const a = ramp(s, 0.4 + n * 0.4, 1.2 + n * 0.4), x = 110 + n * 26, y = 222 + (n % 2) * 10; one(x, y, SAULC, 7.8 - n * 0.4, a, now); } haze(186, 226, 150, 46, 1.3 * k); david(338, 214, 14, now); blade(318, lerp(214, 256, k), 1.1, lerp(-0.9, 1.45, k)); // 他身后一代一代的孩子；大卫把刀放下
    },
    oath({ now, s }) {
      day(0.35); land(166); rock([[250, 300], [262, 200], [286, 140], [322, 92], [366, 80], [420, 96], [R, 90], [R, 300]], { n: 14 }); S.mouth(350, 136, 18, 24, 0.7); house(16, 206, 0.7, now, { stair: 0 }); const t = ramp(s, 2.6, 7.4); above(200, 0.8 * (1 - 0.6 * t), now, -90); const P = curve([176, 224], [130, 250], [70, 240], [26, 212]), Q = curve([224, 224], [262, 250], [330, 220], [340, 144]); prints(P, t, SAULC, 1.1, 0.07); prints(Q, t, GOLD, 1.1, 0.07); haze(200, 218, 60, 40, 1 - ramp(s, 2.4, 3.4)); for (let n = 16; n > 0; n--) { const [x, y] = Q(cl(t * 1.1 - n * 0.03)); folk(x + 18 * (1 - t) + (RND[n] - 0.5) * 18, y + (RND[n + 20] - 0.5) * 14, 4.2); } for (let n = 0; n < 24; n++) { const [x, y] = P(cl(t * 1.05 - n * 0.02)); folk(x - 24 * (1 - t) + (RND[n + 40] - 0.5) * 30, y + (RND[n + 70] - 0.5) * 18, 3.8); } const [x, y] = P(t), [u, v] = Q(t); saul(x, y - 7, 12, now); david(u, v - 6, 12, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
