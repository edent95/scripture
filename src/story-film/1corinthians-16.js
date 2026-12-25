// 《哥林多前书》第 16 章的画面：信的结尾，几件实际的事：存钱、送钱、行程、开着的门、两个同伴、问候。
// 光色照第 12–15 章：保罗 橙，众人 蓝白，爱 金光，反对的人 红；提摩太 淡绿，亚波罗 淡紫。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { stoneWin } from './1corinthians-1.js';
import { BRONZE, CLAY, FAIR, PAUL, RED, crowd, tools } from './1corinthians-12.js';

export const BEATS = [
  { at: '收捐款的事', set: 'gather', dur: 7, p: {} },
  { at: '拿出一些存起来', set: 'coins', dur: 8, p: {} },
  { at: '送到耶路撒冷去', set: 'carry', dur: 7.5, p: {} },
  { at: '我经过马其顿', set: 'route', dur: 7, p: {} },
  { at: '甚至过冬', set: 'winter', dur: 7, p: {} },
  { at: '又大又有功效的门', set: 'door', dur: 7.5, p: {} },
  { at: '如果提摩太', set: 'timothy', dur: 8, p: {} },
  { at: '至于亚波罗弟兄', set: 'apollos', dur: 7.5, p: {} },
  { at: '你们要警醒', set: 'watch', dur: 7, p: {} },
  { at: '都要在爱里做', set: 'love', dur: 7, p: {} },
  { at: '初熟的果子', set: 'first', dur: 7.5, p: {} },
  { at: '福徒拿都和亚该古', set: 'visit', dur: 7.5, p: {} },
  { at: '众教会问候你们', set: 'sea', dur: 7.5, p: {} },
  { at: '亚居拉和百基拉', set: 'house', dur: 7, p: {} },
  { at: '亲手写下这问候', set: 'pen', dur: 7.5, p: {} },
  { at: '玛拉那塔', set: 'come', dur: 7.5, p: {} },
  { at: '与你们所有的人同在', set: 'end', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
START.winter = { storm: 0.62 }; START.apollos = { storm: 0.05 }; START.visit = { storm: 0.05 }; START.sea = { storm: 0.06 };
const TIM = '170,212,140', APO = '190,170,240';
const FOLK = crowd(47, 26, 170), ALL = crowd(71, 60, 0, 214, 268, -240, 640);

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path,  ring, seg, ship, sky, water, dawn } = K, V = tools(K);
  const { haze, ground, land, fade, one, glow, rays, flame, lamp, loaf, scroll, strand, thread, staff, stone, column } = V;
  const wide = (a = 0.5) => FOLK.forEach(([x, y]) => (x < 0 || x > 400) && one(x, y, 4, LAMP, a));
  const coin = (x, y, r = 5, a = 1, rot = 0) => fade(a, () => { ell(x, y, r, r * 0.82, rot); fill('#a8823e'); ink(FAIR, 1, 1.1); ell(x, y, r * 0.55, r * 0.45, rot); ink(FAIR, 0.7, 0.7); });
  /** 扎了口的钱袋，底在 (x, y) */
  const purse = (x, y, z, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-6, -30); g.bezierCurveTo(-30, -18, -27, 0, -12, 0); g.lineTo(12, 0); g.bezierCurveTo(27, 0, 30, -18, 6, -30); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.6); path([[-6, -30], [-12, -40], [-3, -36], [3, -42], [7, -36], [13, -39], [6, -30]]); g.closePath(); fill('#6d4a2c'); ink(CLAY, 1, 1.4); seg(-8, -30, 8, -30, GOLD, 1, 2.6); g.beginPath(); g.moveTo(8, -30); g.quadraticCurveTo(17, -24, 14, -15); ink(GOLD, 1, 1.4); for (const [a1, b] of [[-10, -12], [2, -18], [9, -8]]) { g.beginPath(); g.arc(a1, b, 5, 0.3, 2.6); ink(CLAY, 0.55, 1); } }));
  /** 平顶泥砖房，底在 (x, y)；on 屋里亮不亮 */
  const home = (x, y, w, h, on = 1) => { g.beginPath(); g.rect(x - w / 2, y - h, w, h); fill('#1c2744'); ink(CLAY, 0.95, 1.3); g.beginPath(); g.rect(x - w / 2 - 3, y - h - 5, w + 6, 6); fill('#4a3428'); ink(CLAY, 0.95, 1.1); for (let r = 1; r * 9 < h - 4; r++) for (let n = 0; n < w / 14 - 1; n++) seg(x - w / 2 + 4 + n * 14 + (r % 2) * 5, y - r * 9, x - w / 2 + 12 + n * 14 + (r % 2) * 5, y - r * 9, CLAY, 0.25, 0.7); g.beginPath(); g.rect(x - w * 0.13, y - h * 0.55, w * 0.26, h * 0.55); fill(on > 0.02 ? `rgba(${GOLD},${0.2 + 0.7 * on})` : '#060a16'); ink(CLAY, 1, 1.1); g.beginPath(); g.rect(x + w * 0.24, y - h * 0.8, w * 0.13, h * 0.17); fill(on > 0.02 ? `rgba(${GOLD},${0.2 + 0.7 * on})` : '#060a16'); ink(CLAY, 0.9, 0.9); haze(x, y - h * 0.4, w * 0.9, 0.45 * on); };
  const steps = (x, y, n, d, c = PALE) => { for (let m = 0; m < n; m++) { ell(x - m * d, y + (m % 2) * 5, 4, 1.9); fill(`rgba(${c},${0.65 * (1 - m / (n + 2))})`); } };
  /** 码头：从左边伸到 x */
  const quay = (x, y) => { g.beginPath(); g.rect(L, y, x - L, 200); fill('#22305a'); ink(PALE, 1, 1.6); for (let r = 0; r < 4; r++) for (let n = 0; n < 14; n++) { const q = x - 22 - n * 40 - (r % 2) * 18; seg(q, y + 8 + r * 14, q + 14, y + 8 + r * 14, PALE, 0.3, 0.9); } };

  return {
    gather({ s, now }) {
      const H = 198; land(H, 0.95); const T = [[36, 214, 40, 32], [104, 206, 38, 30], [296, 206, 38, 30], [364, 214, 40, 32], [62, 250, 44, 34], [338, 250, 44, 34], [-60, 226, 42, 34], [460, 226, 42, 34]]; T.forEach(([x, y, w, h], n) => home(x, y, w, h, ramp(s, 0.2 + n * 0.2, 1.4 + n * 0.2)));
      const k = ramp(s, 1.4, 6); haze(200, 214, 110, 0.7 * k); purse(200, 250, lerp(1, 1.7, k)); T.forEach(([x, y], n) => { for (let m = 0; m < 2; m++) { const t = cl((s - 0.8 - n * 0.35 - m * 1.4) / 2.2); if (t > 0 && t < 1) { const u = ease(t), cx = lerp(x, 200, u), cy = lerp(y - 10, 176, u) - Math.sin(Math.PI * u) * 46; haze(cx, cy, 18, 0.5); coin(cx, cy, 5.5); } } });
      one(200, 66, 11, PAUL); haze(200, 66, 60, 0.5, PAUL); for (const e of [-1, 1]) strand(200 + e * 10, 70, 200 + e * 132, 158, ramp(s, 0, 1.6), now, PAUL, 0.75, 4, 0.2, 1.6);
    },
    coins({ s, now }) {
      const H = 232; sky(0.5); g.fillStyle = 'rgba(20,26,50,0.9)'; g.fillRect(L, -400, R - L, H + 400); for (let r = -4; r < 12; r++) for (let n = 0; n < 30; n++) seg(L + n * 42 + (r & 1) * 20, 14 + r * 19, L + 24 + n * 42 + (r & 1) * 20, 14 + r * 19, CLAY, 0.13, 0.9); ground(H);
      // 自己家里的一只陶盆。每到一周头一天的早上，放进去一点；墙上一周划一道
      const wk = cl((s - 0.4) / 6.8) * 4, n0 = Math.min(3, Math.floor(wk)), f = wk - n0, day = Math.max(0.7 * cl(s - 6.8), Math.sin(Math.PI * cl(f * 1.4)));
      g.beginPath(); g.rect(46, 52, 72, 62); fill('#0b1430'); g.save(); g.clip(); { const q = g.createLinearGradient(0, 52, 0, 114); q.addColorStop(0, `rgba(96,110,160,${0.7 * day})`); q.addColorStop(1, `rgba(236,170,96,${0.95 * day})`); g.fillStyle = q; g.fillRect(46, 52, 72, 62); } light(82, 120 - 32 * day, 10, GOLD, day); g.restore(); g.beginPath(); g.rect(46, 52, 72, 62); ink(CLAY, 1, 2.4);
      g.beginPath(); g.rect(130, 214, 200, 11); fill('#4a3428'); ink(CLAY, 1, 1.7); for (const x of [148, 312]) { g.beginPath(); g.rect(x - 5, 225, 10, 40); fill('#3a2a26'); ink(CLAY, 1, 1.3); }
      at(236, 213, 0, () => { const have = Math.min(4, Math.floor(wk + 0.45)); for (let r = 0; r < have + 1; r++) for (let n = 0; n < (r ? 7 - r : 7) && have; n++) coin((n - (r ? 6 - r : 6) / 2) * 11.5, -46 - r * 8, 7, 1, n + r); g.beginPath(); g.moveTo(-50, -50); g.bezierCurveTo(-48, -14, -30, -4, -20, 0); g.lineTo(20, 0); g.bezierCurveTo(30, -4, 48, -14, 50, -50); g.quadraticCurveTo(0, -36, -50, -50); g.closePath(); fill('#5a3d2c'); ink(CLAY, 1, 2.2); const z = []; for (let n = 0; n <= 12; n++) z.push([-42 + n * 7, -29 + (n % 2) * 6 + Math.cos((n - 6) * 0.25) * 4]); path(z); ink(BRONZE, 0.9, 1.6); });
      if (f < 0.55 && s > 0.4 && s < 7.2) { const u = f / 0.55; for (let m = 0; m < 3; m++) coin(lerp(162, 236, ease(cl(u * 1.4))) + (m - 1) * 8, lerp(154, 112, Math.sin(Math.PI * cl(u * 1.4) * 0.5)) - 16 * Math.sin(Math.PI * cl(u * 1.4)) + (u > 0.7 ? (u - 0.7) * 110 : 0) + m * 3, 6.5); } one(152, 162, 9, LAMP); haze(236, 170, 90, 0.4); lamp(306, 213, 0.75, now, 1 - 0.5 * day);
      for (let n = 0; n < 4; n++) seg(352 + n * 11, 92, 352 + n * 11, 118, FAIR, wk > n + 0.3 ? 1 : 0.15, 2.4);
    },
    carry({ s, now }) {
      const H = 212, k = ease(cl((s - 0.3) / 6.4)); land(H, 1); // 山上一座有城墙的城
      at(326, 158, 0, () => { path([[-120, 60], [-70, 14], [-50, 2], [52, 2], [80, 22], [130, 60]]); g.closePath(); fill('#1a2748'); ink(PALE, 0.8, 1.3); for (const [x, w, h] of [[-32, 20, 34], [-8, 26, 50], [18, 22, 40], [38, 16, 30]]) { g.beginPath(); g.rect(x - w / 2, -h, w, h); fill('#26304f'); ink(CLAY, 0.95, 1.2); g.beginPath(); g.rect(x - 3, -h + 9, 6, 8); fill(`rgba(${GOLD},${0.4 + 0.55 * k})`); } g.beginPath(); g.rect(-56, -20, 112, 24); fill('#1c2744'); ink(CLAY, 1, 1.6); for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) seg(-50 + n * 12 + r * 5, -13 + r * 9, -42 + n * 12 + r * 5, -13 + r * 9, CLAY, 0.4, 0.8); g.beginPath(); g.rect(-34, -14, 15, 18); fill(`rgba(${GOLD},${0.4 + 0.55 * k})`); ink(CLAY, 1, 1.2); haze(0, -20, 100, 0.5 * k); });
      const P = (t) => { const u = 1 - t; return [u * u * 10 + 2 * u * t * 190 + t * t * 292, u * u * 262 + 2 * u * t * 262 + t * t * 172]; }, a = [], b = []; for (let n = 0; n <= 30; n++) { const [x, y] = P(n / 30), w = lerp(15, 4, n / 30); a.push([x, y - w * 0.7]); b.push([x, y + w * 0.7]); } path(a); ink(PALE, 0.75, 1.2); path(b); ink(PALE, 0.75, 1.2);
      for (let n = 3; n >= 0; n--) { const [x, y] = P(cl(lerp(0.34, 0.8, k) - n * 0.11)), z = lerp(1.15, 0.8, k); one(x, y - 5, 7.5 * z, n === 2 ? PAUL : LAMP); if (n === 0) purse(x + 23 * z, y - 6 * z, 0.75 * z); if (n === 1) scroll(x, y - 26 * z, 30 * z, 22 * z); if (n === 3) staff(x + 9, y + 3, 38 * z); } wide(0.4);
    },
    route({ s, now }) {
      const H = 214; land(H, 1); const k = ease(cl(s / 6.4)); // 一重一重的山，他绕过去，往有柱廊的城走
      for (const [x, h, w] of [[60, 120, 92], [150, 150, 104], [236, 104, 84]]) { path([[x - w, H + 4], [x - w * 0.5, H - h * 0.5], [x - w * 0.34, H - h * 0.46], [x, H - h], [x + w * 0.22, H - h * 0.72], [x + w * 0.36, H - h * 0.7], [x + w, H + 4]]); g.closePath(); fill('#18233f'); ink(PALE, 0.95, 1.5); for (let n = 0; n < 8; n++) seg(x + 3 + n * w * 0.08, H - h * 0.88 + n * h * 0.1, x + 7 + n * w * 0.09, H - h * 0.66 + n * h * 0.085, PALE, 0.35, 0.9); }
      for (const x of [328, 352, 376]) column(x, H + 6, 56, 0.95, 9); path([[318, H - 50], [352, H - 68], [386, H - 50]]); g.closePath(); fill('#1a2748'); ink(PALE, 1, 1.4); haze(352, H - 20, 70, 0.6 * k); for (const [x, y] of [[330, 236], [354, 244], [380, 236]]) one(x, y, 5, LAMP, lerp(0.4, 1, k));
      const Y = (x) => H + 24 + Math.sin(x * 0.03) * 9, x = lerp(-10, 296, k), r1 = [], r2 = []; for (let q = L; q <= 330; q += 8) { r1.push([q, Y(q) - 7]); r2.push([q, Y(q) + 8]); } path(r1); ink(PALE, 0.6, 1.1); path(r2); ink(PALE, 0.6, 1.1); for (let n = 1; n < 12; n++) { const q = x - n * 14; ell(q, Y(q) + (n % 2) * 4 - 2, 3.6, 1.7); fill(`rgba(${PAUL},${0.7 * (1 - n / 13)})`); } one(x, Y(x) - 8, 9, PAUL); staff(x + 10, Y(x) + 2, 38);
    },
    winter({ s, now }) {
      sky(0.4); K.clouds(0.8); hills(170, L, R, 0.5); water(0, 3, 0.62, 188); K.foam(1, 0.62); // 海上风浪大，船收了帆靠在码头；屋里点着灯
      at(292, 186 + Math.sin(now * 1.3) * 3, Math.sin(now * 1.1) * 0.05, () => { g.scale(0.92, 0.92); ship({ sail: 0 }); }); quay(196, 190); g.beginPath(); g.moveTo(190, 188); g.quadraticCurveTo(212, 202, 240, 172); ink(CLAY, 1, 1.6); g.beginPath(); g.rect(184, 176, 8, 15); fill('#4a3428'); ink(CLAY, 1, 1.4);
      const k = ramp(s, 0.6, 3); g.beginPath(); g.rect(22, 84, 142, 106); fill('#241f33'); ink(CLAY, 1, 2); g.beginPath(); g.rect(14, 74, 158, 11); fill('#4a3428'); ink(CLAY, 1, 1.6); haze(92, 150, 110, 0.7 * k, PAUL); lamp(102, 132, 0.8, now, k); seg(100, 86, 100, 118, PALE, 0.8, 1.1); one(92, 172, 9, PAUL); for (const [x, y] of [[44, 176], [66, 164], [122, 166], [144, 176]]) one(x, y, 6, LAMP, lerp(0.5, 1, k));
      for (let n = 0; n < 16; n++) { const t = (now * 0.8 + n * 0.17) % 1, x = 430 - t * 250, y = 30 + (n * 37) % 120; if (x > 200) seg(x, y, x - 26, y + 5, PALE, 0.5 * Math.sin(Math.PI * t), 1.1); }
    },
    door({ s, now }) {
      const H = 232, k = ramp(s, 0.8, 4); land(H, 0.5); // 两扇大木门打开，光照出来；红的人挤在两边
      haze(200, 140, lerp(40, 230, k), 0.95 * k); for (const x of [112, 288]) column(x, H + 4, 184, 0.95, 24); stone(200, 52, 226, 16, CLAY, 1); g.beginPath(); g.rect(134, 52, 132, H - 48); fill('#0a0f20'); g.beginPath(); g.rect(134, 52, 132, H - 48); fill(`rgba(${GOLD},${0.6 * k})`); ink(CLAY, 1, 2); glow(200, 138, 0.2 + 15 * k, now, k); rays(200, 138, 24, 58, 0.8 * k, now, 24);
      for (const e of [-1, 1]) { const w = lerp(66, 20, k), x0 = 200 + e * 66, x1 = x0 - e * w, d = 15 * k; path([[x0, 52], [x1, 52 - d * 0.4], [x1, H + 4 + d], [x0, H + 4]]); g.closePath(); fill('#5e4220'); ink(CLAY, 1, 1.9); for (let n = 1; n < 4; n++) seg(lerp(x0, x1, n / 4), 54, lerp(x0, x1, n / 4), H + 3 + d * n * 0.25, CLAY, 0.7, 1.1); for (const v of [84, 200]) seg(x0, v, x1, v, BRONZE, 1, 5); }
      one(200, 254, 10, PAUL); const j = ramp(s, 3, 5.4); [[34, 214], [66, 238], [28, 252], [84, 258], [366, 214], [334, 238], [372, 252], [316, 258], [-30, 236], [430, 236]].forEach(([x, y]) => { const e = x < 200 ? 1 : -1, q = lerp(x - e * 50, x, j); fade(j, () => { seg(q + e * 8, y + 7, q + e * 15, y - 20 + Math.sin(now * 3 + x) * 2, CLAY, 1, 2.2); seg(q + e * 13, y - 12, q + e * 15, y - 20 + Math.sin(now * 3 + x) * 2, CLAY, 1, 5); }); one(q, y, 7, RED, j); });
    },
    timothy({ s, now }) {
      const H = 214; land(H, 0.95); home(200, 190, 74, 56, 1); // 他走进来，大家围住他；再带着饼和杖平安上路，去找保罗
      const a = ease(cl(s / 2.8)), b = ease(cl((s - 4.4) / 3.2)), x = b > 0 ? lerp(196, 306, b) : lerp(-20, 196, a), y = 232; steps(x - 14, y + 9, 8, 13, TIM); [[-54, -8], [-34, 20], [0, 28], [34, 20], [54, -8]].forEach(([dx, dy]) => { const X = 196 + dx, Y = 236 + dy; one(X, Y, 6.5, LAMP, lerp(0.6, 1, ramp(s, 1.6, 3))); thread(X, Y, 196, 232, 14, ramp(s, 2.2, 3.2), GOLD, 0.9 * (1 - b), 1.5); });
      haze(x, y, 50, 0.5, TIM); one(x, y, 9, TIM); if (b > 0) fade(ramp(b, 0, 0.2), () => { staff(x + 13, y + 8, 46); loaf(x - 15, y - 9, 0.95); }); home(364, 196, 44, 34, 1); haze(352, 212, 50, 0.6, PAUL); one(352, 212, 10, PAUL); wide(0.45);
    },
    apollos({ s, now }) {
      sky(1); hills(172, L, R, 0.6); water(0, 3, 0.05, 186); const k = ease(cl((s - 2) / 5.2)), x = lerp(262, 326, k); at(x, 184 + Math.sin(now * 1.2) * 1.5, Math.sin(now * 0.9) * 0.02, () => { g.scale(0.95, 0.95); ship({ sail: ramp(s, 1.4, 3.2) }); }); for (let n = 0; n < 3; n++) one(x - 22 + n * 20, 163 + Math.sin(now * 1.2) * 1.5, 5.5, LAMP); // 船带着弟兄们走了，他留在岸上
      quay(178, 190); g.beginPath(); g.rect(160, 176, 9, 15); fill('#4a3428'); ink(CLAY, 1, 1.4); const ax = 104 + 44 * ease(cl((s - 0.8) / 1.4)) - 36 * ease(cl((s - 3) / 1.6)); if (s > 3) steps(ax + 14, 186, 3, -11, APO); haze(ax, 176, 60, 0.6, APO); one(ax, 176, 11, APO); one(66, 176, 10, PAUL); for (let n = 0; n < 3; n++) { const t = cl((s - 0.2 - n * 0.35) / 1.2); if (t > 0 && t < 1) { g.beginPath(); g.arc(66, 176, 14 + t * 26, -0.45, 0.45); ink(PAUL, Math.sin(Math.PI * t), 2); } } home(16, 190, 50, 44, 1); for (let n = 0; n < 5; n++) { const q = lerp(186, x - 62, (n + 1) / 6); seg(q - 6, 199 + (n % 2) * 4, q + 6, 199 + (n % 2) * 4, LAMP, 0.7 * k, 1.4); }
    },
    watch({ s, now }) {
      const H = 232; land(H, 0.4); path([[92, H + 6], [104, 196], [122, 178], [160, 170], [244, 172], [282, 182], [298, 200], [310, H + 6]]); g.closePath(); fill('#22305a'); ink(PALE, 1, 1.8); for (let n = 0; n < 11; n++) seg(118 + n * 16, 186 + (n % 3) * 7, 112 + n * 17, 214 + (n % 3) * 5, PALE, 0.35, 0.9); // 黑夜刮大风，他们站在磐石上，火没有灭
      for (let n = 0; n < 24; n++) { const t = (now * 0.6 + n * 0.137) % 1, y = 42 + (n * 29) % 150, x = 640 - t * 860; path([[x, y], [x - 22, y - 4], [x - 52, y + 2], [x - 78, y - 2]]); ink(PALE, 0.65 * Math.sin(Math.PI * t), 1.3); }
      const k = ramp(s, 0.4, 2.4); haze(200, 140, 130, 0.8 * k, PAUL); seg(200, 172, 200, 116, CLAY, 1, 3.6); path([[186, 112], [190, 122], [210, 122], [214, 112]]); g.closePath(); fill('#4a3428'); ink(CLAY, 1, 1.5); flame(200, 113, 34 * k + 1, 9, now * 5, '248,176,84', 1); flame(200, 113, 17 * k + 1, 4.5, now * 6, '255,240,200', 1); [[132, 170], [160, 162], [232, 162], [262, 166], [176, 178], [222, 180]].forEach(([x, y], n) => one(x, y, 7.5, LAMP, lerp(0.5, 1, ramp(s, 0.8 + n * 0.3, 2 + n * 0.3))));
    },
    love({ s, now }) {
      const H = 212, k = ramp(s, 1, 5.4); land(H, 0.9); glow(200, 58, lerp(8, 17, k), now); rays(200, 58, 26, 56, 0.85 * k, now, 26); haze(200, 150, 260, 0.45 * k); const c = (x) => cl(k * 1.6 - Math.abs(x - 200) / 330);
      // 提水、织布、烤饼、照看灯：每一样都照在爱里
      jar(44, H + 26, 52, 1); haze(44, H, 50, 0.6 * c(44)); at(128, H + 22, 0, () => { for (const x of [-30, 30]) seg(x, 0, x * 0.9, -86, CLAY, 1, 3); seg(-33, -84, 33, -84, CLAY, 1, 3.4); for (let n = -7; n <= 7; n++) seg(n * 3.6, -82, n * 3.6, -14, LAMP, 0.6, 0.9); for (let y = 0; y < 14 + 34 * ramp(s, 0, 6.6); y += 3.4) seg(-26, -79 + y, 26, -79 + y, k > 0.5 ? GOLD : BRONZE, 0.95, 2.5); for (let n = -3; n <= 3; n++) { ell(n * 8, -11, 3, 4); fill('#5b4334'); ink(CLAY, 0.9, 0.9); } });
      at(268, H + 20, 0, () => { g.beginPath(); g.moveTo(-36, 0); g.quadraticCurveTo(-36, -54, 0, -56); g.quadraticCurveTo(36, -54, 36, 0); g.closePath(); fill('#3a2c30'); ink(CLAY, 1, 1.8); g.beginPath(); g.moveTo(-16, 0); g.quadraticCurveTo(-16, -25, 0, -26); g.quadraticCurveTo(16, -25, 16, 0); g.closePath(); fill('#2a120c'); ink(PAUL, 1, 1.3); for (const x of [-8, 0, 8]) flame(x, 0, 17, 5, now * 5 + x, '244,150,70', 0.95); }); for (const x of [314, 330]) loaf(x, H + 28, 1.15); lamp(362, H + 6, 0.9, now); haze(128, H - 20, 70, 0.5 * c(128)); haze(268, H - 10, 70, 0.5 * c(268));
      for (const [x, y] of [[76, 236], [174, 224], [222, 236], [322, 256], [362, 240]]) { one(x, y, 7, LAMP); fade(c(x), () => light(x, y, 3.4, GOLD, 1)); } wide(0.5);
    },
    first({ s, now }) {
      const H = 196, k = ramp(s, 0.3, 1.8); land(H, 0.9); [[40, 214, 0], [350, 214, 2], [52, 258, 1], [350, 262, 3], [-60, 236, 2], [460, 236, 3]].forEach(([x, y, n]) => { const q = ramp(s, 3 + n * 0.6, 4.6 + n * 0.6); home(x, y, 46, 34, q); if (q > 0 && q < 1) loaf(lerp(200, x + 34, q), lerp(222, y, q) - Math.sin(Math.PI * q) * 14, 1.1); else if (q >= 1) loaf(x + 34, y + 2, 1.1); });
      home(200, 238, 104, 82, k); haze(200, 200, 130, 0.6 * k); [[158, 256], [186, 262], [214, 262], [242, 256]].forEach(([x, y]) => one(x, y, 7, LAMP, lerp(0.5, 1, k))); // 这一带最先亮起来的一家，把饼送给别人；门边立着初熟的麦捆
      fade(k, () => { for (const e of [-1, 1]) { const x = 200 + e * 72; for (let n = -2; n <= 2; n++) { const tx = x + n * 6, ty = 176 + Math.abs(n) * 3; g.beginPath(); g.moveTo(x + n * 1.5, 240); g.quadraticCurveTo(x + n * 2, 206, tx, ty); ink('238,196,104', 1, 1.5); for (let m = 0; m < 4; m++) for (const d of [-1, 1]) { ell(tx + d * 2.6, ty + m * 4.4, 1.7, 3.2, d * 0.5); fill('rgba(238,196,104,1)'); } } seg(x - 6, 220, x + 6, 220, GOLD, 1, 2.6); } });
    },
    visit({ s, now }) {
      sky(1); hills(172, L, R, 0.6); water(0, 3, 0.05, 186); const k = ease(cl(s / 2.4)), sx = lerp(420, 318, k); at(sx, 184 + Math.sin(now * 1.2) * 1.5, 0, () => { g.scale(-0.95, 0.95); ship({ sail: 1 - 0.8 * k }); }); quay(238, 190); home(26, 190, 60, 52, 1);
      // 三个空位，三个人从船上下来，正好补上；保罗的光亮了
      const X = [[126, 170], [200, 170], [163, 140]], full = ramp(s, 5.4, 6.8); haze(82, 168, lerp(40, 110, full), lerp(0.4, 0.95, full), PAUL); one(82, 168, lerp(8, 12, full), PAUL, lerp(0.6, 1, full)); X.forEach(([x, y], n) => { const q = ease(cl((s - 2.2 - n * 0.7) / 2)); for (let m = 0; m < 12; m++) { const a = (m / 12) * TAU; seg(x + Math.cos(a) * 14, y + Math.sin(a) * 14, x + Math.cos(a + 0.26) * 14, y + Math.sin(a + 0.26) * 14, q > 0.98 ? GOLD : PALE, 0.95, 1.5); } if (q > 0) one(lerp(286, x, q), lerp(166, y, q) - Math.abs(Math.sin(s * 5 + n)) * 4 * (1 - q), 8, LAMP); else one(sx - 20 + n * 18, 163, 5.5, LAMP); });
    },
    sea({ s, now }) {
      sky(1); hills(150, L, R, 0.5); water(0, 5, 0.06, 176); for (const e of [-1, 1]) { const X = (x) => 200 + e * x; path([[X(96), 176], [X(110), 160], [X(150), 150], [X(640), 142], [X(640), 420], [X(170), 420], [X(128), 260], [X(104), 214]]); g.closePath(); fill('#18233f'); ink(PALE, 1, 1.6); for (let n = 0; n < 6; n++) seg(X(122 + n * 3), 186 + n * 14, X(150 + n * 3), 184 + n * 14, PALE, 0.3, 0.9); }
      // 左岸：发信的几处教会；右岸：哥林多。问候一阵一阵过海
      [[36, 168, 40, 32], [-20, 172, 40, 34], [50, 222, 40, 34], [4, 240, 40, 34], [-90, 200, 44, 34]].forEach(([x, y, w, h], n) => home(x, y, w, h, ramp(s, 0.2 + n * 0.3, 1.4 + n * 0.3))); for (const x of [336, 358, 380]) column(x, 168, 46, 0.95, 8); path([[326, 122], [358, 106], [390, 122]]); g.closePath(); fill('#1a2748'); ink(PALE, 1, 1.4); const k = ramp(s, 1.2, 4); for (let n = 0; n < 4; n++) strand(88, 186 + n * 14, 316, 186 + n * 14, k, now * (1 + n * 0.12), n % 2 ? FAIR : GOLD, 0.95, 5, 0.11 + n * 0.02, 1.8);
      for (const [x, y] of [[84, 186], [90, 214], [86, 242]]) one(x, y, 6, LAMP); [[326, 184], [350, 194], [322, 212], [346, 224], [374, 206], [370, 238]].forEach(([x, y], n) => one(x, y, 6.5, LAMP, lerp(0.35, 1, ramp(s, 3.4 + n * 0.3, 4.6 + n * 0.3))));
    },
    house({ s, now }) {
      const H = 234; land(H, 0.7); g.beginPath(); g.rect(52, 78, 296, H - 74); fill('#241f33'); ink(CLAY, 1, 2.2); g.beginPath(); g.rect(42, 66, 316, 13); fill('#4a3428'); ink(CLAY, 1, 1.7); for (let n = 0; n < 15; n++) seg(52 + n * 21, 66, 52 + n * 21, 79, CLAY, 0.6, 1); for (const x of [310]) { g.beginPath(); g.rect(x - 13, 102, 26, 24); fill('#0b1430'); ink(CLAY, 1, 1.5); stoneWin(K, x, 114, 26, 24); } haze(200, 160, 170, 0.6, PAUL); seg(200, 79, 200, 108, PALE, 0.8, 1.2); lamp(208, 124, 1, now);
      // 主人夫妻两个在当中；大家两个两个走近，光点在中间来回
      one(178, 188, 10, '255,220,180'); one(214, 170, 9, '236,170,196'); [[92, 214, 0], [156, 238, 1], [246, 238, 2], [308, 214, 3]].forEach(([x, y, n]) => { const q = ramp(s, 0.6 + n * 1.1, 2 + n * 1.1), d = lerp(26, 18, q), e = n % 2 ? 5 : -5; haze(x, y, 44, 0.8 * q); one(x - d, y - e, 7, LAMP); one(x + d, y + e, 6, LAMP); for (let m = 0; m < 6; m++) { const t = (now * 0.25 + m / 6) % 1; ell(lerp(x - d + 5, x + d - 5, t), lerp(y - e, y + e, t) - Math.sin(Math.PI * t) * 15, 1.7, 1.7); fill(`rgba(${GOLD},${q})`); } }); wide(0.45);
    },
    pen({ s, now }) {
      const H = 246; sky(0.5); ground(H); haze(330, 200, 160, 0.6, PAUL); scroll(186, 118, 260, 168, ramp(s, 0, 1), 0.72, 1); lamp(352, H + 4, 1.05, now);
      // 前面是代笔的小字；最后一行，保罗自己接过笔，写得又大又重
      const k = cl((s - 2.2) / 4.2), Y = 178, X0 = 84, W = 204, PT = []; for (let n = 0; n <= 90; n++) { const t = n / 90; PT.push([X0 + t * W, Y + Math.sin(t * 46) * 7 * (0.6 + 0.4 * Math.sin(t * 13)) + Math.sin(t * 21) * 3]); } const m = Math.max(1, Math.floor(k * 90)), op = ramp(s, 0, 1); if (op > 0.95) { g.beginPath(); g.rect(64, 160, 244, 38); fill('#3a3650'); } if (k > 0.01) { path(PT.slice(0, m + 1)); ink(PAUL, 0.3, 8); path(PT.slice(0, m + 1)); ink(PAUL, 1, 3.4); }
      const h = ramp(s, 1, 2.2), [px, py] = k > 0 ? PT[m] : [lerp(250, X0, h), lerp(150, Y, h)]; seg(px, py, px + 26, py - 44, GOLD, 1, 3.4); seg(px, py, px + 4, py - 7, FAIR, 1, 1.5); haze(px + 32, py - 50, 50, 0.7, PAUL); one(px + 32, py - 50, 11, PAUL); one(lerp(216, 34, h), lerp(110, 236, h), 7, LAMP, 0.9);
    },
    come({ s, now }) {
      const H = 220, k = ramp(s, 1.4, 6.2), y0 = lerp(-30, 78, k); sky(1 - 0.4 * k); dawn(0.8 * k); hills(H - 4, L, R, 0.9); ground(H); haze(222, y0, lerp(60, 210, k), 0.95 * k); glow(222, y0, lerp(6, 18, k), now, k); rays(222, y0, 28, 70, 0.9 * k, now, 28); // 大家往上喊：来吧；左边一个红的转身走进暗处
      const w = g.createLinearGradient(-60, 0, 110, 0); w.addColorStop(0, 'rgba(4,6,14,0.95)'); w.addColorStop(1, 'rgba(4,6,14,0)'); g.fillStyle = w; g.fillRect(L, -400, 530, 1000); [[142, 236], [172, 254], [206, 240], [238, 256], [270, 240], [304, 254], [340, 238], [440, 246], [520, 240]].forEach(([x, y], n) => { for (let m = 0; m < 6; m++) { const t = (now * 0.22 + m / 6 + n * 0.21) % 1; ell(x + Math.sin(m * 2.3 + n + t * 3) * (3 + t * 7), y - 12 - t * 78, 1.8, 1.8); fill(`rgba(${GOLD},${0.9 * Math.sin(Math.PI * t) * ramp(s, 0.2, 1)})`); } one(x, y - Math.abs(Math.sin(now * 2.2 + n)) * 5, 7, k > 0.6 ? '255,220,150' : LAMP); }); const q = ease(cl((s - 0.6) / 5)), x = lerp(104, 40, q); one(x, 244, 7, RED, 0.9); steps(x + 14, 252, 5, -11, RED);
    },
    end({ s, now }) {
      const H = 206; land(H, 1); const k = ramp(s, 0.4, 2), r = ramp(s, 1.8, 6.6); haze(200, 90, lerp(90, 320, r), 0.7 * r); // 信卷起来扎好；金光和他的橙光，落到每一个人身上
      glow(150, 66, 15, now); rays(150, 66, 24, 46, 0.85, now, 22); haze(250, 70, 80, 0.8, PAUL); one(250, 70, 13, PAUL); thread(166, 68, 236, 70, -20, k, GOLD, 1, 2.2); at(200, 162, 0, () => { g.scale(1.25, 1.25); scroll(0, 0, 100, 60, 1 - k, 1, 1); if (k > 0.8) seg(-9, 0, 9, 0, RED, 1, 3.4); });
      ALL.forEach(([x, y], n) => { const q = cl(r * 1.5 - Math.abs(x - 200) / 520); one(x, y, 5.6, q > 0.5 ? '255,220,150' : LAMP, lerp(0.35, 1, q)); if (x > -20 && x < 420 && n % 3 === 0) thread(n % 2 ? 150 : 250, 84, x, y - 7, (x - 200) * 0.05, q, n % 2 ? GOLD : PAUL, 0.5, 1.1); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
