// 《道德经》第 49 章的画面：倒进什么容器就是什么样子的水；一颗大心里装着大家各自盼的东西；一口锅、一样满的两碗饭，给背柴的人，也给踢翻罐子的人；借粮的竹契，还了的合上，没还的照样再借；夜里收小了光、轻轻走过村子的人；心里一格一格的线化掉；大家的目光都跟着他；他给孩子们铺好席子、叠好被子。没有情节，只画经文说的关系。
// 和第 1 到 29、48 章同一套说法：圣人 = 金光点，百姓 = 蓝白光点；心 = 一个圆圈（第 3、20 章）；不好的人 = 橙色光点，学好了才变成蓝白，被善待过的人里面留着一点金光（第 27 章）；往哪里看 = 从光点照出去的一小片光（第 17 章）。
// 这一章自己的说法：守信 = 对得上的两半竹契。布景的零件在第 48 章的 props(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, RED, STRAW, WARM, props } from './tao-te-ching-48.js';

export const BEATS = [
  { at: '没有固定不变的心意', set: 'water', dur: 8, p: {} },
  { at: '当作自己的心意', set: 'wish', dur: 8, p: {} },
  { at: '善良的人，我善待他', set: 'meal', dur: 7.5, p: { n: 0 } },
  { at: '我也善待他', set: 'meal', dur: 8, p: { n: 1 } },
  { at: '得到了善', set: 'meal', dur: 7.5, p: { n: 2 } },
  { at: '守信的人，我信任他', set: 'lend', dur: 7.5, p: { n: 0 } },
  { at: '我也信任他', set: 'lend', dur: 8, p: { n: 1 } },
  { at: '得到了信', set: 'lend', dur: 7.5, p: { n: 2 } },
  { at: '小心收敛（自己）', set: 'hush', dur: 8, p: {} },
  { at: '让自己的心浑朴', set: 'plain', dur: 7.5, p: {} },
  { at: '竖着耳朵', set: 'watch', dur: 8, p: {} },
  { at: '都当作孩子看待', set: 'quilt', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { n: 0 }]));

const VILLAGE = [[36, 214, 0.86], [106, 200, 0.66], [172, 216, 0.9], [246, 200, 0.68], [318, 214, 0.88], [384, 202, 0.7], [-50, 204, 0.8], [-150, 216, 1], [-260, 204, 0.85], [-370, 216, 1], [470, 216, 1], [570, 204, 0.85], [680, 216, 1], [780, 204, 0.85]];
// 心里的人：[橙不橙, 散开时 x, y, 隔着时在哪一格 x, y]（都从圆心算）
const INSIDE = (() => { const q = seeded(4901); return Array.from({ length: 16 }, (_, n) => { const t = n * 2.4, r = 14 + 17 * Math.sqrt(n); return [n % 2, Math.cos(t) * r, Math.sin(t) * r, [-54, -18, 18, 54][n % 4] + (q() - 0.5) * 12, [-46, 0, 46, 10][Math.floor(n / 4)] + (q() - 0.5) * 16]; }); })();
const CROWD = (() => { const q = seeded(4921); return Array.from({ length: 30 }, (_, n) => { const t = Math.PI * (0.04 + (0.92 * n) / 17); return n < 18 ? [200 + Math.cos(t) * (150 + (n % 2) * 26), 196 + Math.sin(t) * (58 + (n % 2) * 14)] : [n % 2 ? 400 + q() * 400 : -q() * 400, 206 + q() * 54]; }); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { bowl, dashed, daylight, ding, flame, gaze, ground, haze, house, lamp, man, ox, pot, sack, sage, shadow, sides, steam, tufts } = props(K);
  /** 中间带一点金光的人：hot 0 蓝白，1 橙 */
  const soul = (x, y, r, hot, core = 0) => { light(x, y, r, LAMP, 1 - hot); light(x, y, r, HOT, hot); if (core > 0.01) { haze(x, y, r * 4, 0.7 * core); ell(x, y, r * 0.6 * core, r * 0.6 * core); fill(`rgb(${GOLD})`); } };
  // 三样剖开看的容器：圆碗、方斗、高罐。底在 y=0，后面是水面多高
  const VES = [
    [() => { g.moveTo(-46, -46); g.bezierCurveTo(-44, -8, -22, 0, 0, 0); g.bezierCurveTo(22, 0, 44, -8, 46, -46); }, 38],
    [() => { g.moveTo(-42, -62); g.lineTo(-34, 0); g.lineTo(34, 0); g.lineTo(42, -62); }, 52],
    [() => { g.moveTo(-19, -102); g.bezierCurveTo(-15, -84, -36, -80, -36, -46); g.bezierCurveTo(-36, -18, -24, 0, -16, 0); g.lineTo(16, 0); g.bezierCurveTo(24, 0, 36, -18, 36, -46); g.bezierCurveTo(36, -80, 15, -84, 19, -102); }, 90],
  ];
  // 大家各自盼的东西，中心在原点，约 30 宽：雨、粮、屋子、火、牛
  const WISH = [
    (now) => { for (const [x, y, r] of [[-8, -5, 7], [8, -5, 7], [0, -9, 8]]) { ell(x, y, r, r * 0.8); fill('#5a74a8'); ink(LAMP, 0.9, 1); } for (let n = 0; n < 4; n++) { const t = (now * 0.9 + n * 0.3) % 1; seg(-9 + n * 6, 2 + t * 9, -10 + n * 6, 6 + t * 9, LAMP, 1 - t * 0.6, 1.5); } },
    () => sack(0, 13, 1),
    () => house(0, 15, 0.6, 1),
    (now) => flame(0, 13, 24, 15, now),
    () => ox(-2, 14, 0.36, 0),
  ];
  /** 一担柴，中心在原点 */
  const wood = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); for (const [dx, dy] of [[-8, 4], [0, 4], [8, 4], [-4, -3], [4, -3], [0, -10]]) { ell(dx, dy, 4.6, 4.6); fill('#6d5348'); ink(CLAY, 1, 1.1); ell(dx, dy, 1.8, 1.8); ink(CLAY, 0.7, 0.7); } g.beginPath(); g.moveTo(-15, 2); g.quadraticCurveTo(0, -24, 15, 2); ink(STRAW, 1, 1.6); });
  /** 倒了的罐子，k 倒了多少 */
  const spill = (x, y, k) => { if (k > 0) { ell(x - 16 * k, y + 2, 26 * k, 5 * k); fill('rgba(70,120,190,0.75)'); } at(x, y - 2 * k, -1.45 * k, () => pot(0, 0, 0.95)); };
  // 一口锅和一张长矮桌；桌子那头有一户人家
  const table = (now, half) => {
    sky(); hills(186, L, R, 0.9); ground(186); tufts(200, 288, half, 0.35); sides(196, 1.1); house(338, 200, 1.05, 0.9);
    shadow(74, 248, 48, 7); flame(74, 246, 30, 40, now, 0.9); ding(74, 246, 1.36); steam(74, 166, 40, now, 0.55); shadow(228, 254, 92, 7);
    for (const x of [150, 304]) seg(x, 234, x, 254, CLAY, 1, 5); g.beginPath(); g.rect(138, 227, 180, 8); fill('#75594a'); ink(CLAY, 1, 1.5);
  };
  /** 竹契：一片竹子劈成两半，缺口对得上。gap 两半离多远，miss 右边那一半只剩虚线 */
  const tally = (x, y, gap, miss, glow) => {
    haze(x, y, 80, 0.7 * glow); const part = (e) => { g.beginPath(); g.moveTo(0, -30); g.lineTo(e * 18, -30); g.lineTo(e * 18, 30); g.lineTo(0, 30); for (const [dx, dy] of [[0, 20], [7, 15], [0, 10], [0, -4], [7, -9], [0, -14]]) g.lineTo(dx, dy); g.closePath(); };
    for (const e of [-1, 1]) at(x + e * gap, y, 0, () => { part(e); if (e > 0 && miss > 0.5) { dashed(() => ink(HOT, 1, 1.6)); return; } fill('#8a7347'); ink(glow > 0.5 ? WARM : STRAW, 1, 1.5); for (const h of [-22, 24]) seg(e * 2, h, e * 17, h, RED, 1, 1.6); for (let n = 0; n < 4; n++) seg(e * 11, -13 + n * 8, e * 14, -13 + n * 8, '40,30,30', 1, 1.8); });
  };

  return {
    // 一瓢水，倒进圆的碗就是圆的，倒进方的斗就是方的，倒进高的罐就是高的
    water({ s, now, half }) {
      sky(); hills(196, L, R, 0.9); ground(196); tufts(250, 288, half, 0.35); sides(204, 1.1); shadow(207, 252, 168, 8); g.beginPath(); g.rect(40, 240, 334, 9); fill('#75594a'); ink(CLAY, 1, 1.4);
      const T = [0.5, 2.9, 5.3]; [108, 216, 322].forEach((x, n) => { const [draw, top] = VES[n], k = ramp(s, T[n] + 0.2, T[n] + 2.1);
        at(x, 240, 0, () => { g.beginPath(); draw(); g.closePath(); fill('rgba(20,30,58,0.95)'); g.save(); g.clip(); const y = -top * k; g.fillStyle = '#3f78bd'; g.fillRect(-60, y, 120, 120); if (k > 0.02) { seg(-60, y, 60, y, LAMP, 1, 2); for (let m = 1; m < 5; m++) seg(-24 + ((m * 13 + now * 5) % 20), y + m * 12, -6 + ((m * 13 + now * 5) % 20), y + m * 12, LAMP, 0.5, 1); haze(0, -top * 0.42, 46, 0.75 * k); } g.restore(); g.beginPath(); draw(); ink(CLAY, 1, 7); g.beginPath(); draw(); ink('110,76,64', 1, 4); }); });
      const i = s < 2.8 ? 0 : s < 5.2 ? 1 : 2, x = lerp(lerp(108, 216, ramp(s, 2.5, 3)), 322, ramp(s, 4.9, 5.4)), pour = ramp(s, T[i] + 0.1, T[i] + 0.4) * (1 - ramp(s, T[i] + 1.8, T[i] + 2.1)), ly = 100;
      if (pour > 0.02) for (const [c, w] of [['90,150,220', 6], [LAMP, 1.6]]) { g.beginPath(); g.moveTo(x - 8, ly + 8); g.quadraticCurveTo(x, ly + 10, x, ly + 26); g.lineTo(x, 236); ink(c, pour, w); }
      at(x - 28, ly - 2, 0.5 * pour, () => { seg(-6, -2, -48, -10, CLAY, 1, 4); g.beginPath(); g.arc(0, 0, 19, 0, Math.PI); g.closePath(); fill('#4b3831'); ink(CLAY, 1, 1.8); ell(0, 0, 19, 5); fill('#3f78bd'); ink(LAMP, 1, 1.3); }); sage(x - 78, ly - 14, 8, now);
    },
    // 底下的人各有各盼的，一样一样升上去，都装进他的心里
    wish({ s, now, half }) {
      const H = 222; sky(); hills(H, L, R, 0.9); ground(H); tufts(H + 14, 288, half, 0.35); sides(230, 1.1); const C = [200, 104], IN = [[-36, -30], [36, -30], [0, 4], [-38, 34], [38, 34]];
      haze(...C, 130, 0.35 + 0.35 * ramp(s, 1, 7)); { const q = g.createLinearGradient(0, 210, 0, 120); q.addColorStop(0, `rgba(${GOLD},0.5)`); q.addColorStop(1, `rgba(${GOLD},0.05)`); path([[200 - 2, 210], [200 + 2, 210], [200 + 66, 120], [200 - 66, 120]]); g.closePath(); g.fillStyle = q; g.fill(); } haze(...C, 92, 0.5); sage(200, 216, 8.5, now);
      [48, 122, 246, 278, 352].forEach((x, n) => { const mid = n === 2, bx = mid ? 238 : x, by = mid ? 262 : 214, px = mid ? 200 : x; haze(bx, by, 34, 0.55, LAMP); gaze(px, mid ? 272 : 260, mid ? -0.26 : -Math.PI / 2, 44, 0.8, LAMP, 0.4);
        man(px, mid ? 272 : 260, 6); at(bx, by, 0, () => { g.scale(0.92, 0.92); WISH[n](now); });
        const k = ramp(s, 0.6 + n * 1.15, 2.4 + n * 1.15); if (k > 0) at(lerp(bx, C[0] + IN[n][0], k), lerp(by, C[1] + IN[n][1], k), 0, () => { haze(0, 0, 26, 0.5 * k); g.scale(1.15, 1.15); WISH[n](now); }); });
    },
    // 0：背柴给邻居的人来了，盛一碗给他；1：踢翻罐子的人来了，也盛一碗，一样满；2：吃完了，他回去把罐子扶起来
    meal({ s, now, B, half }) {
      const n = B.p.n; table(now, half); const kick = n === 0 ? 0 : n === 1 ? ramp(s, 1, 1.6) : 1 - ramp(s, 3.4, 4.4); spill(372, 236, kick); if (n === 2) haze(372, 214, 34, 0.7 * ramp(s, 4.4, 6));
      const a = n ? 1 : ramp(s, 0.1, 1.6), b = n ? 1 : ramp(s, 2, 3.8), gx = lerp(lerp(440, 336, a), 190, b), gy = lerp(lerp(222, 206, a), 212, b); wood(a < 1 ? gx : 316, a < 1 ? gy - 18 : lerp(188, 216, n ? 1 : ramp(s, 1.6, 2.1)), 1.05);
      soul(gx, gy, 7, 0, n === 2 ? ramp(s, 0.4, 2) : 0);
      if (n) { const c = n === 2 ? 1 : ramp(s, 0.1, 1.2), d = n === 2 ? 1 : ramp(s, 2, 3.6), back = n === 2 ? ramp(s, 2, 3.3) : 0; soul(lerp(lerp(lerp(450, 384, c), 268, d), 350, back), lerp(lerp(218, 212, d), 220, back), 7, n === 2 ? 1 - ramp(s, 0.6, 2.4) : 1, n === 2 ? ramp(s, 0.4, 2) : 0); }
      const dish = (x, k, eaten) => { if (k <= 0) return; const bx = lerp(98, x, k), by = lerp(178, 227, k) - Math.sin(Math.PI * k) * 34; bowl(bx, by, 1.7, 1, eaten ? 0 : 1); if (k > 0.9 && !eaten) steam(bx, by - 26, 18, now, 0.4); };
      dish(190, n ? 1 : ramp(s, 4, 6), n === 2); if (n) dish(268, n === 2 ? 1 : ramp(s, 4, 6), n === 2);
      const serve = n < 2 ? ramp(s, 3.6, 4.2) * (1 - ramp(s, 6.2, 7)) : 0; sage(lerp(124, 110, serve), lerp(206, 186, serve), 9, now);
    },
    // 0：借粮的人照约定背着满罐回来，竹契合上；1：另一个人带回来的罐子是空的，他还是再借一满罐；2：天亮了，这个人把满满两罐背了回来
    lend({ s, now, B, half }) {
      const n = B.p.n; sky(); if (n === 2) daylight(0.4 * ramp(s, 0.4, 4)); hills(196, L, R, 0.9); ground(196); tufts(212, 288, half, 0.35); sides(204, 1.1); shadow(76, 246, 74, 7); house(76, 244, 2.1, 1);
      const come = n === 1 ? ramp(s, 0.1, 2) : ramp(s, 0.2, 3.4), leave = n === 1 ? ramp(s, 5.4, 7.8) : 0, x = lerp(lerp(430, 256, come), 356, leave), hop = Math.abs(Math.sin(x * 0.1)) * 2, full = (px, py) => pot(px, py, 1.05, { full: 1 });
      full(152, 250); if (n !== 1 || s < 4.2) full(180, 260);
      if (n === 0) { const d = ramp(s, 3.6, 4.6); full(lerp(x + 2, 212, d), lerp(212 - hop, 252, d) - Math.sin(Math.PI * d) * 12); tally(200, 96, lerp(36, 0.5, ramp(s, 4.4, 5.6)), 0, ramp(s, 5.2, 6.4)); }
      if (n === 1) { const d = ramp(s, 2.2, 3.2), f = ramp(s, 4.2, 5.4); at(lerp(x + 2, 232, d), lerp(212 - hop, 262, d), lerp(0, -1.45, d), () => pot(0, 0, 1.05, { cut: 1 })); if (s >= 4.2) full(lerp(180, x + 2, f), lerp(260, 212 - hop, f) - Math.sin(Math.PI * f) * 16); tally(200, 96, lerp(36, 27, ramp(s, 4.4, 6)), s < 4.4 ? 1 : 0, 0.45 * ramp(s, 4.6, 6)); }
      if (n === 2) { for (const [q, tx, ty] of [[-13, 210, 252], [15, 238, 262]]) { const d = ramp(s, 3.6 + q * 0.02, 4.8 + q * 0.02); full(lerp(x + q, tx, d), lerp(214 - hop, ty, d) - Math.sin(Math.PI * d) * 12); } tally(200, 96, lerp(27, 0.5, ramp(s, 4.6, 5.8)), 0, ramp(s, 5.4, 6.6)); }
      soul(x, 222 - hop, 7, n === 2 ? 1 - ramp(s, 0.2, 2.4) : n, n === 2 ? ramp(s, 5, 6.6) : 0); sage(n === 1 ? lerp(128, 204, ramp(s, 3.4, 4.4)) : 128, 212, 9, now);
    },
    // 夜里走过村子：先是一大片亮光，把家家都照醒；他把光收小，轻轻走过去，窗子里的灯又安稳了
    hush({ s, now, half }) {
      const H = 172, k = ramp(s, 1.4, 4.6), x = lerp(74, 306, ramp(s, 0.6, 7.6)), y = 252 - Math.abs(Math.sin(x * 0.07)) * lerp(4, 1.4, k); sky(lerp(0.35, 1, k)); hills(H, L, R, 0.9); ground(H); tufts(H + 16, 288, half, 0.35); moon(330, 44, 0.35 + 0.65 * k);
      haze(x, y - 10, lerp(330, 34, k), lerp(0.95, 0.6, k)); for (const [hx, hy, z] of VILLAGE) { house(hx, hy, z, lerp(0.15, 0.85, k)); const wake = (1 - k) * cl(1.3 - Math.abs(hx - x) / 190); if (wake > 0.05) { for (let m = 0; m < 5; m++) { const t = -Math.PI * (0.18 + m * 0.16); seg(hx + Math.cos(t) * 40 * z, hy - 26 * z + Math.sin(t) * 32 * z, hx + Math.cos(t) * 50 * z, hy - 26 * z + Math.sin(t) * 42 * z, HOT, wake, 1.6); } } else haze(hx + 4, hy - 10 * z, 30 * z, 0.4 * k); }
      light(x, y, lerp(15, 5.6, k), GOLD, 1);
    },
    // 心里原来用线隔着，一格蓝白、一格橙；线化掉了，都在一起
    plain({ s, now, half }) {
      const H = 232; sky(); hills(H, L, R, 0.9); ground(H); tufts(H + 12, 288, half, 0.35); sides(238, 1.1); const k = ramp(s, 1.6, 6), C = [200, 114], r = 94; haze(...C, 170, 0.25 + 0.4 * k); { const q = g.createLinearGradient(0, 244, 0, 150); q.addColorStop(0, `rgba(${GOLD},0.5)`); q.addColorStop(1, `rgba(${GOLD},0.05)`); path([[200 - 2, 244], [200 + 2, 244], [200 + 74, 150], [200 - 74, 150]]); g.closePath(); g.fillStyle = q; g.fill(); } g.save(); ell(...C, r, r); g.clip(); g.globalAlpha = k; { const q = g.createRadialGradient(...C, 8, ...C, r); q.addColorStop(0, 'rgba(236,196,120,0.72)'); q.addColorStop(0.7, 'rgba(150,114,78,0.45)'); q.addColorStop(1, 'rgba(130,98,70,0)'); g.fillStyle = q; g.fillRect(90, 10, 220, 220); } g.globalAlpha = 1;
      for (let n = -1; n <= 1; n++) seg(200 + n * 36, 16, 200 + n * 36, 216, PALE, (1 - k) * 0.95, 2.2); for (const e of [-1, 1]) seg(100, 114 + e * 23, 300, 114 + e * 23, PALE, (1 - k) * 0.95, 2.2);
      for (const [n, [hot, x, y, cx, cy]] of INSIDE.entries()) { const w = now * 0.25 + n; soul(200 + lerp(cx, x + Math.cos(w) * 5, k), 114 + lerp(cy, y + Math.sin(w) * 5, k), 5.4, hot, 0.9 * k); } g.restore(); sage(200, 248, 9, now);
    },
    // 他在小土坡上从左走到右，所有人的目光都跟着他转，说话的声音传到每个人那里
    watch({ s, now, half }) {
      const H = 168, x = 200 + Math.sin(-1.2 + ramp(s, 0.6, 7.6) * 2.4) * 112, y = 172; sky(); hills(H, L, R, 0.9); ground(H); tufts(H + 16, 288, half, 0.35); g.beginPath(); g.moveTo(40, 204); g.quadraticCurveTo(110, 178, 200, 178); g.quadraticCurveTo(290, 178, 360, 204); g.closePath(); fill('#1d2a4e'); ink(PALE, 0.9, 1.4);
      const on = ramp(s, 0.2, 2.4); for (let n = 0; n < 4; n++) { const t = (now * 0.24 + n / 4) % 1; g.save(); g.translate(x, y); g.scale(1, 0.62); g.beginPath(); g.arc(0, 0, 18 + t * 150, 0.12, Math.PI - 0.12); g.restore(); ink(GOLD, 0.75 * Math.sin(Math.PI * t) * on, 1.4); }
      for (const [cx, cy] of CROWD) { const d = Math.hypot(x - cx, y - cy); gaze(cx, cy, Math.atan2(y - cy, x - cx), Math.min(d * 0.7, 74), 0.85 * on, LAMP, 0.13); } for (const [cx, cy] of CROWD) man(cx, cy - Math.abs(Math.sin(now * 1.6 + cx)) * 1.4, 5.4); sage(x, y, 9.5, now);
    },
    // 他把席子铺平、被子一叠叠放好，留一盏小灯；一群小小的光跑回来，围在席边
    quilt({ s, now, half }) {
      sky(); moon(62, 44, 1); hills(176, L, R, 0.9); ground(176); tufts(196, 288, half, 0.3); sides(186, 1.1); const open = ramp(s, 0, 2), xr = lerp(96, 316, open), xb = lerp(110, 292, open);
      shadow(200, 262, 150, 7); path([[110, 208], [xb, 208], [xr, 256], [84, 256]]); g.closePath(); fill('#6a5636'); ink(STRAW, 1, 1.6); for (let n = 1; n < 15; n++) { const u = n / 15; if (u < open) seg(lerp(110, 292, u), 209, lerp(84, 316, u), 255, STRAW, 0.4, 0.8); } if (open < 0.98) for (const r of [7, 4]) { ell((xr + xb) / 2 + 4, 232, r, 25 + r * 0.3, -0.24); fill('#7d6741'); ink(STRAW, 1, 1.2); }
      [[142, 238], [200, 232], [258, 238]].forEach(([x, y], n) => { const k = ramp(s, 2.6 + n * 0.7, 3.4 + n * 0.7); if (k > 0) { g.save(); g.globalAlpha *= k; at(x, y - 26 * (1 - k), 0, () => { for (let m = 0; m < 3; m++) { g.beginPath(); g.roundRect(-20 + m, -7 - m * 7, 40 - m * 2, 7, 3); fill(['#6a2f42', '#7a3a4c', '#6a2f42'][m]); ink('240,206,214', 0.95, 1.2); } seg(-6, -21, -6, 0, WARM, 0.8, 1.6); }); g.restore(); } });
      [[58, 246], [84, 276], [128, 270], [168, 280], [214, 271], [262, 279], [312, 272], [344, 252], [340, 214]].forEach(([tx, ty], n) => { const k = ramp(s, 1 + (n % 4) * 0.4, 4.6 + (n % 4) * 0.4), x = lerp(200 + (tx < 200 ? -1 : 1) * (200 + n * 14), tx, k), y = ty - Math.abs(Math.sin(now * 5 + n)) * 8 * (1 - k) + Math.sin(now * 1.4 + n) * 0.8 * k; light(x, y, 5 + (n % 3) * 0.8, LAMP, 1); });
      lamp(374, 236, 1, now, 0.4 + 0.6 * ramp(s, 5, 7)); sage(lerp(116, 316, ramp(s, 0, 5)), 192 + Math.sin(now * 2) * 0.8, 9.5, now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
