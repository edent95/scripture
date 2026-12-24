// 《道德经》第 79 章的画面：两家中间烧起来的一把火，有人来把它浇灭；灰底下还红着的炭；粘回去还在漏水的陶罐；从中间剖开的木契，一人拿一半；下雪的晚上，两家之间一个脚印也没有；自己带着木契来还粮的人；踩着雪挨家收粮的人；一样落在两块田里的雨；帮人背东西走夜路的人，云让开，月光照着他们的路。没有情节，只画经文说的关系。
// 和第 1 到 54 章同一套说法：照着道做事的人（圣人、有德的人）= 金光点，别人 = 蓝白光点；心里有怨、不好的人 = 橙色；硬来的 = 红色；守信 = 对得上的两半契（第 49 章）。
// 这一章自己的说法：怨 = 火；契 = 先秦的木契：一块木板刻上道道，从中间剖开，左边一半归借出的人，右边一半归借的人（不画纸）。
import { L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { INK } from './tao-te-ching-42.js';
import { gear } from './tao-te-ching-78.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '调解了深重的怨恨', set: 'feud', dur: 7.5, p: {} },
  { at: '一定还会留下残余的怨恨', set: 'ember', dur: 7, p: {} },
  { at: '这怎么能算是好办法呢', set: 'patch', dur: 8, p: {} },
  { at: '圣人拿着借据的存根', set: 'split', dur: 8, p: {} },
  { at: '却不向人讨债', set: 'snow', dur: 7.5, p: {} },
  { at: '像掌管借据', set: 'keep', dur: 8, p: {} },
  { at: '像掌管收税', set: 'levy', dur: 8, p: {} },
  { at: '不偏爱谁', set: 'rain', dur: 8, p: {} },
  { at: '总是帮助善良的人', set: 'road', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const { LEAF, FRESH, CLAY, WARM, HOT, RED, STRAW } = INK, SNOW = '#c9d8f2', WOOD = '#8a6547';
const FLAKES = (() => { const q = seeded(7901); return Array.from({ length: 190 }, () => [L + q() * (R - L), q() * 330, 0.8 + q() * 1.3, q() * 9]); })();
const COALS = (() => { const q = seeded(7907); return Array.from({ length: 30 }, () => { const a = q() * TAU, d = Math.sqrt(q()); return [200 + Math.cos(a) * d * 78, 226 + Math.sin(a) * d * 15, 5 + q() * 6, q() * 3, q()]; }).sort((a, b) => a[1] - b[1]); })();
const JAR = [[-34, -112], [-30, -100], [-62, -76], [-70, -46], [-56, -14], [-30, 0], [30, 0], [56, -14], [70, -46], [62, -76], [30, -100], [34, -112]];
const CRACK = [[6, -114], [-6, -92], [10, -72], [-8, -50], [8, -28], [-4, 2]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, path, seg, sky, dawn, moon, spokes, clouds } = K;
  const { thatch } = taoFolk(K);
  const { haze, ground, tufts, man, sage, shape, sides, house, bush, fire, sack } = gear(K);
  /** 半块木契。e=-1 左半，1 右半；中间的边在 x=0，刻痕从中间断开，所以两半对得上 */
  const half1 = (x, y, e, z, marks = 3) => at(x, y, 0, () => { g.scale(z, z); path([[0, -40], [2.4, -26], [-1.6, -10], [1.8, 6], [-2, 22], [0, 40], [e * 19, 40], [e * 19, -40]]); g.closePath(); fill(WOOD); ink(WARM, 1, 1.6); for (const o of [7, 13]) { g.beginPath(); g.moveTo(e * o, -37); g.quadraticCurveTo(e * (o + 2), 0, e * o, 37); ink('70,46,34', 0.5, 0.8); } for (let n = 0; n < marks; n++) { const Y = -20 + n * 20; seg(e * 1.6, Y, e * 14, Y, '40,24,20', 1, 4); } });
  const snowfall = (now, half, a = 1) => { for (const [x, y, r, t] of FLAKES) { if (Math.abs(x - 200) > half + 8) continue; const Y = ((y + now * (14 + r * 6)) % 330) - 40; ell(x + Math.sin(now * 0.7 + t) * 7, Y, r, r); fill(`rgba(226,236,255,${0.85 * a})`); } };
  /** 屋顶的积雪，k 多厚 */
  const cap = (x, y, z, k) => at(x, y, 0, () => { g.scale(z, z); shape([[-31, -28], [-17, -47 - 5 * k], [17, -47 - 5 * k], [31, -28], [24, -29 - 4 * k], [10, -33 - 3 * k], [-6, -31 - 4 * k], [-20, -31 - 3 * k]], SNOW, LAMP, 1, 0.8); });
  const white = (y, k) => { g.fillStyle = `rgba(150,172,214,${0.85 * k})`; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, LAMP, 1, 1.5); for (let n = 0; n < 26; n++) { const x = L + n * 49, yy = y + 14 + ((n * 29) % 62); g.beginPath(); g.moveTo(x, yy); g.quadraticCurveTo(x + 22, yy - 5, x + 46, yy); ink('214,226,250', 0.55 * k, 1.1); } };
  return {
    // 两家结了怨，像一把火；有人提水来浇，火灭了
    feud: ({ s, now, half }) => {
      sky(); hills(206, L, R, 0.9); ground(206); tufts(250, 292, half); sides(212, 1.1); const k = 1 - ramp(s, 2.6, 5.2);
      house(66, 222, 1.35, 1); house(334, 222, 1.35, 1); ell(200, 250, 62, 9); fill('rgba(30,22,28,0.9)'); for (const [a, b] of [[-34, 26], [30, -28], [-8, 40]]) seg(200 + a, 250, 200 + b, 243, '92,64,52', 1, 6);
      for (const [x, h, o] of [[-34, 58, 0], [32, 64, 2], [-14, 92, 1], [14, 104, 3], [0, 74, 4]]) fire(200 + x, 250, h * k * (0.92 + 0.08 * Math.sin(now * 6 + o)), now + o);
      if (k < 0.9) for (let n = 0; n < 8; n++) { const t = (now * 0.3 + n / 8) % 1; ell(200 + Math.sin(n * 2.1 + t * 4) * 16, 238 - t * 130, 5 + t * 15, 4 + t * 11); fill(`rgba(170,184,214,${0.24 * (1 - k) * (1 - t)})`); }
      const my = lerp(278, 264, ramp(s, 1, 2.6)), calm = ramp(s, 4.6, 7);
      if (s > 2.3 && s < 5.4) for (let n = 0; n < 14; n++) { const t = (now * 1.2 + n * 0.381) % 1; ell(200 + ((n % 7) - 3) * 9 * t, lerp(262, 236, t) - Math.sin(Math.PI * t) * 34, 3.2, 3.8); fill(`rgba(150,196,250,${1 - t * 0.6})`); }
      for (const e of [-1, 1]) { const x = 200 + e * lerp(96, 88, calm); haze(x, 246, 30, 0.7 * (1 - calm), HOT); man(x, 246, 7.5, 1 - calm, HOT); man(x, 246, 7.5, calm); if (s < 3.4) for (let n = 0; n < 3; n++) { const t = (now * 0.9 + n / 3) % 1; g.beginPath(); g.arc(x, 244, 12 + t * 26, e > 0 ? Math.PI - 0.45 : -0.45, e > 0 ? Math.PI + 0.45 : 0.45); ink(HOT, 0.9 * (1 - t) * (1 - ramp(s, 2.6, 3.4)), 1.6); } }
      man(200, my, 7); K.jar(222, my + 9, 24, 1);
    },
    // 拉近看那堆灰：上面是白的，风一吹，底下的炭还红着
    ember: ({ s, now, half }) => {
      sky(); hills(176, L, R, 0.8); ground(176); house(26, 184, 0.95, 1); house(374, 184, 0.95, 1); house(-120, 186, 1, 1); house(530, 186, 1, 1); tufts(262, 294, half); const k = ramp(s, 1.6, 5.4);
      ell(200, 236, 122, 26); fill('#1c1a26'); haze(200, 224, 130, 0.65 * k, RED, 1.2); for (const [x, y, r, t, o] of COALS) { const on = cl(k * 1.7 - o * 0.7) * (0.75 + 0.25 * Math.sin(now * 2.4 + t * 3)); shape([[x - r, y], [x - r * 0.4, y - r * 0.8], [x + r * 0.7, y - r * 0.7], [x + r, y + r * 0.2], [x, y + r * 0.6]], `rgb(${Math.round(lerp(58, 236, on))},${Math.round(lerp(48, 96, on))},${Math.round(lerp(56, 60, on))})`, on > 0.4 ? WARM : '96,84,96', 0.8, 1); }
      const hole = 100 * k; for (let n = 0; n < 34; n++) { const a = n * 2.4, d = Math.sqrt(n / 34), x = 200 + Math.cos(a) * d * 100, y = 219 + Math.sin(a) * d * 15 - (1 - d) * 16; if (Math.abs(x - 176) < hole * 0.66 && y < 236) continue; ell(x, y, 22, 8); fill('rgba(132,138,160,0.95)'); }
      for (let n = 0; n < 9; n++) { const t = (now * 0.5 + n * 0.381) % 1, x = 60 + t * 280, y = 176 + (n % 5) * 11; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 22, y - 7, x + 46, y - 2); ink(LAMP, 0.75 * Math.sin(Math.PI * t) * ramp(s, 0.6, 1.6) * (1 - ramp(s, 5.6, 7)), 1.5); if (k > 0.03 && s < 5.8) for (let m = 0; m < 3; m++) { ell(x + 30 + m * 13, y - 6 - m * 5, 2.4, 1.6); fill(`rgba(176,184,206,${0.8 * (1 - t)})`); } }
      fire(166, 224, 26 * ramp(s, 4.8, 6.6), now); fire(188, 228, 15 * ramp(s, 5.2, 7), now + 2);
    },
    // 摔破的罐子粘回去，倒进水，水还是从缝里漏出来
    patch: ({ s, now, half }) => {
      sky(); hills(196, L, R, 0.8); ground(196); tufts(262, 294, half); sides(202, 1.1); const join = ramp(s, 0.4, 2.2), pour = ramp(s, 2.6, 3.1) * (1 - ramp(s, 5, 5.5)), full = ramp(s, 3, 5.2) * (1 - 0.42 * ramp(s, 5, 8)), leak = ramp(s, 3.6, 4.4), X = 200, Y = 250;
      ell(X, Y + 3, lerp(80, 112, ramp(s, 4, 8)), 11); fill(leak > 0 ? `rgba(63,111,180,${0.9 * leak})` : 'rgba(4,8,20,0.5)'); if (leak > 0.1) ink(LAMP, 0.8 * leak, 1.3);
      for (const e of [-1, 1]) at(X + e * 34 * (1 - join), Y, e * 0.24 * (1 - join), () => { g.save(); path([...CRACK, [e * 100, 2], [e * 100, -114]]); g.closePath(); g.clip(); shape(JAR, '#7a5644', CLAY, 1, 2.6); if (full > 0.02) { g.save(); path(JAR); g.closePath(); g.clip(); g.fillStyle = 'rgba(70,128,200,0.62)'; g.fillRect(-80, -92 * full, 160, 120); seg(-80, -92 * full, 80, -92 * full, LAMP, 1, 1.6); g.restore(); } for (const h of [-84, -78]) { g.beginPath(); g.moveTo(-64, h); g.quadraticCurveTo(0, h + 11, 64, h); ink(CLAY, 0.8, 1.3); } g.restore(); path(CRACK); ink('30,18,20', 1, 3.4); path(CRACK); ink(STRAW, join, 1.5); });
      if (pour > 0.02) for (const [c, w] of [['90,150,220', 7], [LAMP, 1.8]]) { g.beginPath(); g.moveTo(146, 92); g.quadraticCurveTo(196, 88, 198, 134); g.lineTo(198, Y - 92 * full); ink(c, pour, w); }
      const show = ramp(s, 2.1, 2.6) * (1 - ramp(s, 5.6, 6.2)); if (show > 0.02) { man(82, 96, 7.5, show); g.save(); g.globalAlpha = show; at(126, 92, 0.65 * pour, () => { seg(-36, 2, -14, 0, CLAY, 1, 4); g.beginPath(); g.arc(0, 0, 19, 0, Math.PI); g.closePath(); fill('#4b3831'); ink(CLAY, 1, 1.8); ell(0, 0, 19, 4.6); fill('#3f78bd'); ink(LAMP, 1, 1.2); }); g.restore(); }
      if (join > 0.98) for (const [n, [cx, cy]] of CRACK.slice(1, 5).entries()) if (-cy < 92 * full + 4 || leak > 0.9) for (let m = 0; m < 3; m++) { const t = (now * 0.75 + n * 0.29 + m / 3) % 1; ell(X + cx + (n % 2 ? 1 : -1) * 13 * Math.sqrt(t), lerp(Y + cy, Y + 4, t * t), 2.8, 4.2); fill(`rgba(150,200,252,${leak})`); }
    },
    // 一块刻了三道的木板从中间剖开：左边一半归借出的人，右边一半和三袋粮归借的人
    split: ({ s, now, half }) => {
      sky(); hills(206, L, R, 0.8); ground(206); tufts(256, 292, half); sides(212, 1.1); const cut = ramp(s, 1.4, 2.6), go = ramp(s, 3.2, 5.4); house(28, 214, 1.1, 1); house(372, 214, 0.9, 0.7);
      haze(200, 112, 100, 0.6 * (1 - go)); for (const e of [-1, 1]) half1(200 + e * (cut * 14 + go * 78), lerp(112, 158, go), e, lerp(1.45, 0.92, go));
      if (s < 2.7) at(200, lerp(20, 176, cl((s - 1.2) / 1.2)), 0, () => { seg(8, -26, 92, -34, CLAY, 1, 6); shape([[-9, -40], [11, -40], [9, -14], [22, 2], [0, 7], [-22, 2], [-8, -14]], '#5f8f7c', LEAF, 1, 1.6); seg(-9, -30, 10, -30, LEAF, 0.8, 1.2); });
      for (let n = 0; n < 3; n++) { const t = ramp(s, 4.6 + n * 0.6, 6 + n * 0.6); sack(lerp(76 + n * 24, 304 + n * 26, t), 262 + (n === 1 ? 4 : 0) - Math.sin(Math.PI * t) * 24, 1.15); }
      sage(108, 224, 8.5, now); man(292, 224, 7.5);
    },
    // 下雪的夜里，木契静静挂在墙上；去借粮那家的路上，一个脚印也没有
    snow: ({ s, now, half }) => {
      sky(0.7); hills(190, L, R, 1); const k = 0.25 + 0.75 * ramp(s, 0, 6.4); ground(190); white(190, k); for (const [x, z] of [[-90, 1.1], [-240, 1.2], [520, 1.1], [660, 1.2]]) { house(x, 200, z, 0.7); cap(x, 200, z, k); }
      for (let n = 0; n < 11; n++) { const a = 1 - ramp(s, 2.6 + n * 0.24, 4 + n * 0.24); ell(184 + n * 8, 244 + (n % 2) * 6, 3.6, 2); fill(`rgba(24,34,72,${a})`); } // 借粮那天的脚印，被雪一点点盖住
      // 左边的屋子剖开来看
      shape([[24, 232], [24, 124], [172, 124], [172, 232]], '#2c2a3c', PALE, 1, 1.8); haze(98, 190, 92, 0.6, WARM); thatch(6, 190, 42, 154, 128, 84); shape([[6, 127], [42, 83 - 8 * k], [154, 83 - 8 * k], [190, 127], [170, 122 - 6 * k], [138, 116 - 5 * k], [98, 120 - 6 * k], [58, 115 - 5 * k], [26, 122 - 5 * k]], SNOW, LAMP, 1, 1.1);
      seg(74, 136, 74, 146, CLAY, 1, 1.4); half1(82, 172, -1, 0.72); fire(132, 228, 20, now); seg(120, 229, 146, 226, CLAY, 1, 4); sage(106, 216, 8, now);
      // 右边借粮的人家
      shape([[272, 230], [272, 160], [364, 160], [364, 230]], '#2c2a3c', PALE, 1, 1.7); haze(318, 206, 54, 0.45, WARM); thatch(258, 378, 286, 350, 163, 132); shape([[258, 162], [286, 131 - 7 * k], [350, 131 - 7 * k], [378, 162], [360, 158 - 5 * k], [330, 154 - 5 * k], [298, 158 - 6 * k]], SNOW, LAMP, 1, 1);
      half1(296, 190, 1, 0.5); man(330, 218, 6.4); man(346, 222, 4.4); fire(312, 227, 12, now); snowfall(now, half, 0.95);
    },
    // 谁方便了谁自己来，两半一对就好
    keep: ({ s, now, half }) => {
      sky(0.5); dawn(0.35); hills(196, L, R, 0.9); ground(196); tufts(262, 294, half); sides(202, 1.1); house(52, 214, 1.7, 1);
      ell(158, 258, 84, 8); fill('rgba(4,8,20,0.5)'); shape([[84, 236], [90, 228], [232, 228], [238, 236]], '#6a4f3e', CLAY, 1, 1.6); for (const x of [98, 224]) seg(x, 237, x, 247, CLAY, 1, 8);
      [116, 160, 204].forEach((x, n) => { const T = n * 1.9, t = ramp(s, 0.6 + T, 2.4 + T), on = ramp(s, 2.3 + T, 2.8 + T), u = ramp(s, 1.9 + T, 2.5 + T), px = lerp(430, 268 + n * 38, t), py = 248 + (n % 2) * 12; haze(x, 200, 32, 0.8 * on); half1(x, 202, -1, 0.56); if (t > 0.01) half1(lerp(px - 10, x, u), lerp(py - 26, 202, u), 1, 0.56); man(px, py, 6.6); const back = ramp(s, 2.9 + T, 4 + T); sack(lerp(px + 15, 36 + n * 21, back), lerp(py + 13, 272 - (n % 2) * 6, back) - Math.sin(Math.PI * back) * 12, 0.95); });
      sage(82, 214, 8.5, now);
    },
    // 收税的人踩着雪，一家一家上门，一家拿走一袋
    levy: ({ s, now, half }) => {
      sky(0.7); hills(178, L, R, 1); ground(178); white(178, 1); const H = [44, 132, 220, 308], T = (n) => 0.5 + n * 1.75; let cx = 14; H.forEach((h, n) => { cx = lerp(cx, h + 12, ramp(s, T(n), T(n) + 0.8)); });
      for (const x of [-60, -160, -270, 420, 530, 650]) { house(x, 200, 1.15, 0.7); cap(x, 200, 1.15, 1); } H.forEach((x, n) => { const took = ramp(s, T(n) + 0.9, T(n) + 1.6); house(x, 200, 1.2, 1 - 0.95 * took); cap(x, 200, 1.2, 1); man(x + 26, 208, 5.4, 1 - 0.45 * took); });
      const step = (x, y, m) => { ell(x, y + (m % 2) * 5, 3.2, 1.8); fill('rgba(58,76,122,0.95)'); }; let m = 0; for (let x = -200; x < cx - 4; x += 9) step(x, 234, m++); H.forEach((h) => { if (cx > h + 6) for (let y = 230; y > 208; y -= 7) step(h + 11 + (m % 2) * 4, y, m++); });
      for (const y of [262, 272]) seg(L, y, cx - 40, y, '58,76,122', 0.8, 1.8);
      const bx = cx - 34; spokes(bx + 3, 252, 13, cx / 14, '150,116,96', 1); for (const d of [0, 7]) seg(bx + 20, 246 + d, cx + 6, 236 + d, CLAY, 1, 2.6); shape([[bx - 40, 240], [bx + 24, 240], [bx + 20, 254], [bx - 36, 254]], '#5b4534', CLAY, 1, 1.6); H.forEach((h, n) => { const t = ramp(s, T(n) + 0.8, T(n) + 1.5); if (t > 0.01) sack(lerp(h + 18, bx - 28 + n * 15, t), lerp(212, 242, t) - Math.sin(Math.PI * t) * 18, 0.9); }); spokes(bx - 8, 258, 14, cx / 14, CLAY, 1);
      haze(cx + 8, 232, 34, 0.75, RED); man(cx + 8, 232, 7.5, 1, RED); snowfall(now, half, 0.6);
    },
    // 同一片云，同一场雨，大屋的田和小屋的田都长起来
    rain: ({ s, now, half }) => {
      const grow = ramp(s, 1.8, 7.4), wet = ramp(s, 0.4, 1.6); sky(0.5); clouds(1); hills(170, L, R, 1); g.fillStyle = '#2b2734'; g.fillRect(L, 170, R - L, 500); seg(L, 170, R, 170, PALE, 0.8, 1.2);
      house(66, 192, 1.75, 1); house(336, 190, 0.85, 1); for (const [x, z] of [[-70, 1.1], [-190, 1.6], [-320, 0.9], [480, 1.3], [600, 0.9], [720, 1.5]]) house(x, 188, z, 1);
      for (const [r, y] of [208, 232, 260].entries()) { seg(L, y + 3, R, y + 3, CLAY, 0.5, 1.6); for (let x = L + 10 + r * 8; x < R; x += 25 + r * 3) { if (Math.abs(x - 200) > half + 20 || Math.abs(x - 200) < 13) continue; const h = (13 + 24 * grow) * (0.85 + r * 0.15); for (const d of [-1, -0.3, 0.4, 1]) { g.beginPath(); g.moveTo(x, y + 2); g.quadraticCurveTo(x + d * 3, y - h * 0.6, x + d * h * 0.36 + Math.sin(now * 1.4 + x) * 1.2, y - h * (1 - Math.abs(d) * 0.2)); ink(FRESH, 1, 1.5); } } }
      seg(200, 172, 200, 300, CLAY, 0.9, 6); man(120, 214, 7.5); haze(286, 214, 32, 0.6, HOT); man(286, 214, 7.5, 1, HOT);
      for (let n = 0; n < 150; n++) { const x = L + ((n * 83.7) % (R - L)), y = ((n * 61 + now * 210) % 250) + 24; if (Math.abs(x - 200) < half + 10) seg(x, y, x - 1.5, y + 11, '170,204,250', 0.75 * wet, 1.3); }
      for (let n = 0; n < 22; n++) { const t = (now * 1.6 + n * 0.381) % 1; ell(14 + ((n * 67) % 376), 212 + ((n * 23) % 64), 6 * t, 2 * t); ink(LAMP, 0.8 * wet * (1 - t), 1); }
    },
    // 夜里帮别人背东西的人：云让开了，月光一路照着他们走到家
    road: ({ s, now, half }) => {
      const open = ramp(s, 1, 5), go = ramp(s, 0.4, 7.2); sky(0.4 + 0.6 * open); moon(212, 48, 0.15 + 0.85 * open); clouds(1 - 0.35 * open, 190 * open); const Y = (x) => 222 - 22 * Math.sin((x - 40) * 0.0105) - 6 * Math.sin(x * 0.03);
      hills(196, L, R, 1); const pts = []; for (let x = L; x <= R; x += 6) pts.push([x, Y(x)]); path(pts); g.lineTo(R, 600); g.lineTo(L, 600); g.closePath(); fill('#141f3e'); path(pts); ink(PALE, 0.9, 1.4);
      for (const x of [-50, -170, -300, 470, 590, 720]) bush(x, Y(x) + 3, 1.1); house(346, Y(346) + 6, 1.35, 0.5 + 0.5 * ramp(s, 6, 7.5)); tufts(262, 294, half);
      const X = lerp(40, 268, go), way = pts.filter(([x]) => x < 330), u = (X - L) / (330 - L); path([...way.map(([x, y]) => [x, y + 13]), ...way.map(([x, y]) => [x, y + 32]).reverse()]); g.closePath(); const q = g.createLinearGradient(L, 0, 330, 0); q.addColorStop(0, `rgba(222,214,180,${0.42 * open})`); q.addColorStop(cl(u), `rgba(236,226,186,${0.2 + 0.55 * open})`); q.addColorStop(cl(u + 0.08), `rgba(200,206,220,${0.12 + 0.1 * open})`); q.addColorStop(1, 'rgba(180,192,220,0)'); g.fillStyle = q; g.fill();
      for (let x = -200; x < X - 40; x += 13) for (const d of [0, 5]) { ell(x + d, Y(x) + 20 + d, 2.4, 1.5); fill('rgba(30,38,70,0.8)'); }
      const y = Y(X) + 14, ox = X - 34; haze(X, y, 48, 0.4 + 0.3 * open, WARM); at(X - 1, y - 9, -0.12, () => sack(0, 2, 1)); man(X, y, 7.5); man(ox, Y(ox) + 17, 5.6, 0.8); seg(ox + 9, Y(ox) + 6, ox + 12, Y(ox) + 28, CLAY, 1, 2.2);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
