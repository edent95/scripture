// 《路得记》第 2 章故事版的画面：捡麦穗的一天。谁是哪种光见 ruth-kit.js。「翅膀底下」照经文的比喻画一双翅膀，不画上帝的样子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { BOAZ, GRAIN, props } from './ruth-kit.js';

export const BEATS = [
  { at: '名叫波阿斯，是个有能力', set: 'estate', dur: 4.5, p: { on: 1 } },
  { at: '请让我到田里去', set: 'home', dur: 5, p: { out: 1, grain: 0 } },
  { at: '要留给穷人、寡妇和外来的人', set: 'ears', dur: 5, p: { on: 1 } },
  { at: '跟在收割的人后面捡麦穗。', set: 'field', dur: 5, p: { cut: 0.3, sun: 0.1, rx: 70 }, reap: 1 },
  { at: '她碰巧来到了那块田', set: 'plots', dur: 5, p: { on: 1 } },
  { at: '波阿斯正从伯利恒来', set: 'field', dur: 5, p: { cut: 0.42, sun: 0.3, rx: 92, bx: 130 }, reap: 1, greet: 1 },
  { at: '这个年轻女子是谁家的', set: 'field', dur: 3.5, p: { cut: 0.42, sun: 0.35, rx: 92, bx: 200, z: 1 }, look: 1 },
  { at: '她从早晨一直站到现在', set: 'field', dur: 5, p: { cut: 0.5, sun: 0.55, rx: 110, bx: 214 }, reap: 1, arc: 1 },
  { at: '不要到别人的田里去捡', set: 'field', dur: 4, p: { cut: 0.5, sun: 0.55, rx: 124, bx: 158, stay: 1 }, stay: 1 },
  { at: '你渴了', set: 'water', dur: 5, p: { on: 1 } },
  { at: '我是个外族人', set: 'field', dur: 4, p: { cut: 0.5, sun: 0.58, rx: 128, bx: 158, bow: 1 } },
  { at: '她怎样离开了父母', set: 'past', dur: 6, p: { on: 1 } },
  { at: '他的翅膀底下', set: 'wings', dur: 6, p: { on: 1 } },
  { at: '你安慰了我', set: 'field', dur: 4, p: { cut: 0.5, sun: 0.6, rx: 128, bx: 158 }, warm: 1 },
  { at: '把你的饼蘸在酸醋里', set: 'meal', dur: 5.5, p: { on: 1 } },
  { at: '特意抽出一些', set: 'drop', dur: 6, p: { on: 1 } },
  { at: '把捡来的麦穗打了一遍', set: 'beat', dur: 6, p: { on: 1 } },
  { at: '她把大麦拿起来', set: 'home', dur: 5, p: { out: 0, grain: 1, night: 1 }, back: 1 },
  { at: '你今天在哪里捡麦穗', set: 'home', dur: 4, p: { out: 0, grain: 1, night: 1, z: 1 }, name: 1 },
  { at: '是我们的赎回人之一', set: 'kin', dur: 5.5, p: { on: 1 } },
  { at: '直到大麦收完', set: 'season', dur: 7, p: { on: 1 } },
];
const START = { estate: { on: 0 }, home: { out: 0, grain: 0, night: 0, z: 0 }, ears: { on: 0 }, field: { cut: 0.12, sun: 0, rx: 20, bx: -260, bow: 0, z: 0, stay: 0 }, plots: { on: 0 }, water: { on: 0 }, past: { on: 0 }, wings: { on: 0 }, meal: { on: 0 }, drop: { on: 0 }, beat: { on: 0 }, kin: { on: 0 }, season: { on: 0 } };

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { g, at, bale, ell, fill, ink, jar, light, moon, palm, path, ring, seg, ship } = K;
  const { ruth, naomi, boaz, ground, day, town, ear, field, stubble, sheaf, pile, room, dots, steps, sun, hills } = props(K);
  /** 镰刀 */
  const sickle = (x, y, r, a = 1) => at(x, y, r, () => { g.beginPath(); g.arc(0, -8, 9, -0.5, Math.PI * 1.1); ink(LAMP, a, 1.6); seg(8, -4, 11, 5, GOLD, a, 2); });
  return {
    estate({ s, now }) { day(0.7); sun(320, 60, 1, now); hills(150, L, R, 0.9); at(74, 160, 0, () => { g.scale(0.6, 0.6); town(0.7, now); }); ground(162, '#1d2036'); field(L, R, 176, now, 1, 26); for (let n = 0; n < 5; n++) sheaf(-40 + n * 104, 262, 0.95); const x = 214; for (let n = 0; n < 4; n++) ring(x, 196, 13 + n * 8 * ramp(s, 0.2, 1.8), BOAZ, 0.8 - n * 0.17, 1.2); boaz(x, 196, 1, 6.5); for (let n = 0; n < 9; n++) light(x + 38 + n * 15, 204 + (n % 2) * 6, 2.3, LAMP, 0.8 * ramp(s, 0.8 + n * 0.12, 1.6 + n * 0.12)); },
    home({ s, now, p, B }) {
      push(p.z, 262, 152, 1.7); room(now, { lamp: 1, dayK: 1 - p.night });
      const back = B.back ? 1 - ramp(s, 0.3, 2.4) : 0, x = lerp(232, 330, Math.max(p.out * ramp(s, 1.2, 4), back));
      naomi(170, 196); ruth(x, 196); if (B.name) { for (let n = 0; n < 3; n++) ring(x, 196, 10 + n * 6, GOLD, 0.6 - n * 0.15, 1); const t = ramp(s, 0.6, 2.4); dots(x, 186, 326, 120, t, BOAZ, 24); boaz(326, 116, t, 4); }
      pile(206, 208, 62 * p.grain, 21 * p.grain, 1); if (p.grain > 0.5) { g.beginPath(); g.moveTo(128, 200); g.quadraticCurveTo(140, 211, 152, 200); g.closePath(); fill('#22304f'); ink(GOLD, 0.95, 1.1); for (let n = 0; n < 7; n++) { ell(132 + n * 2.7, 199 - (n % 2), 1.4, 1); fill(`rgba(${GRAIN},0.95)`); } }
    },
    ears({ s, now }) {
      // 田边：割下来的捆走了，掉在地上的留着
      day(0.6); hills(120, L, R, 0.7); ground(134, '#1d2036'); field(L, R, 128, now, 0.8, 22); stubble(L, R, 176);
      for (let n = 0; n < 13; n++) { const t = ramp(s, 0.3 + n * 0.18, 1.2 + n * 0.18), x = 34 + n * 28, y = 200 + ((n * 23) % 34); if (t <= 0) continue; at(x, lerp(y - 40, y, t * t), 1.2 + (n % 5) * 0.25, () => ear(0, 0, 25, 2, t, '240,212,136')); ring(x + 9, y - 3, 13, GOLD, 0.22 * t, 0.7); }
      for (let n = 0; n < 4; n++) light(60 + n * 92, 252, 3, n === 2 ? GOLD : LAMP, 0.9 * ramp(s, 2.4, 3.8));
    },
    field({ s, now, p, B }) {
      push(p.z, 146, 212, 1.9); push(p.stay, 181, 214, 1.5); day(0.45 + 0.4 * Math.sin(Math.PI * cl(p.sun + 0.12))); const w = Math.PI * (1.08 + p.sun * 0.84); sun(200 + Math.cos(w) * 190, 190 + Math.sin(w) * 146, 1, now);
      if (B.arc) for (let n = 0; n < 30; n++) { const a = Math.PI * (1.08 + (n / 29) * 0.84 * p.sun); ell(200 + Math.cos(a) * 190, 190 + Math.sin(a) * 146, 1.3, 1.3); fill(`rgba(${GOLD},0.75)`); }
      hills(160, L, R, 0.8); at(46, 170, 0, () => { g.scale(0.5, 0.5); town(0.6, now); });
      ground(172, '#1d2036'); const edge = lerp(40, 380, p.cut); field(edge, R, 182, now, 1, 27); stubble(L, edge, 182);
      for (const [x, k] of [[-120, 1], [-40, 0.9], [10, 0.95], [edge - 60, 0.8]]) sheaf(x, 208, k * 0.72);
      // 田边的小屋
      g.beginPath(); g.rect(-176, 140, 46, 36); fill('#17223f'); ink(PALE, 0.8, 1); seg(-181, 140, -125, 140, PALE, 1, 2);
      for (let n = 0; n < 5; n++) { const y = 192 + n * 12, x = edge - 6 - ((n * 2) % 5) * 9; light(x, y, 2.9, LAMP, 0.95); sickle(x + 13, y + 1, B.reap ? Math.sin(now * 3 + n * 1.1) * 0.6 : 0.2); }
      const ry = 224 + p.bow * 9; for (let n = 0; n < 6; n++) at(p.rx - 22 - n * 15, 240 + (n % 2) * 5, 1.3, () => ear(0, 0, 14, 1, 0.6)); steps(p.rx - 74, p.rx, 233, GOLD); at(p.rx + 10, ry + 6, 1.2, () => ear(0, 0, 14, 1, 0.95));
      if (p.bx > -200) { boaz(p.bx, 208); if (B.greet) for (let n = 0; n < 4; n++) { const t = (now * 0.3 + n / 4) % 1; ring(p.bx, 208, 8 + t * 90, BOAZ, 0.7 * (1 - t), 1.1); } if (B.look) dots(p.bx - 8, 208, p.rx + 10, ry - 4, ramp(s, 0.4, 2), BOAZ, 20); }
      if (B.stay) { const t = ramp(s, 0.4, 2.8); ell((p.rx + p.bx) / 2 + 40, 222, 118, 34, 0, Math.PI, Math.PI + TAU * t); ink(BOAZ, 0.85, 1.3); } // 就留在这块田
      if (B.warm) for (let n = 0; n < 4; n++) ring(p.rx, ry, 9 + n * 6 + Math.sin(now * 1.6 + n), GOLD, 0.75 - n * 0.16, 1.1);
      ruth(p.rx, ry, 1 - 0.3 * p.bow);
    },
    plots({ s, now }) {
      // 从天上看：一块块田，一条脚印弯弯曲曲，正好走进其中一块
      g.fillStyle = '#10182f'; g.fillRect(L, -400, R - L, 1100); const cols = 9, W = 92, H = 66;
      for (let r = -1; r < 5; r++) for (let c = -4; c < cols; c++) { const x = c * W + 8 + (r % 2) * 22, y = r * H - 8, me = r === 2 && c === 2, a = ((r * 7 + c * 5) % 6) * 0.26 - 0.6; g.save(); g.beginPath(); g.roundRect(x, y, W - 7, H - 7, 4); fill(me ? '#4a3a1e' : (r + c) % 3 ? '#1b2542' : '#232b40'); ink(me ? GOLD : PALE, me ? 1 : 0.5, me ? 2 : 0.9); g.clip(); for (let n = -14; n < 24; n++) seg(x + n * 7, y, x + n * 7 + Math.sin(a) * 70, y + H, me ? GRAIN : PALE, me ? 0.65 : 0.2, 0.8); g.restore(); }
      const P = []; for (let k = 0; k <= 1.001; k += 0.02) P.push([lerp(-10, 252, k) + Math.sin(k * 8) * 36 * (1 - k), lerp(10, 158, k) + Math.sin(k * 11) * 20 * (1 - k)]); const m = Math.floor((P.length - 1) * ramp(s, 0.2, 3.6)); for (let n = 0; n <= m; n++) { ell(P[n][0], P[n][1] + (n % 2) * 4, 2.3, 1.4); fill(`rgba(${GOLD},0.85)`); } ruth(...P[m]); if (m > 48) for (let n = 0; n < 3; n++) ring(...P[m], 12 + n * 8, GOLD, 0.8 - n * 0.22, 1.1);
    },
    water({ s, now }) {
      day(0.6); hills(150, L, R, 0.7); ground(160, '#1d2036'); field(L, R, 156, now, 0.6, 20); g.fillStyle = '#141d38'; g.fillRect(L, 204, R - L, 500); seg(L, 204, R, 204, PALE, 0.8, 1.2); for (let n = 1; n < 8; n++) seg(L, 204 + n * 8, R, 204 + n * 8, PALE, 0.14, 0.6);
      for (const [x, h] of [[96, 78], [150, 92], [206, 74], [326, 84]]) { jar(x, 214, h, 0.95); for (let n = 0; n < 4; n++) seg(x - h * 0.22, 214 - h * (0.3 + n * 0.05), x + h * 0.22, 214 - h * (0.3 + n * 0.05), GOLD, 0.3, 0.6); }
      // 一只碗，水倒进去
      g.beginPath(); g.moveTo(236, 196); g.quadraticCurveTo(264, 232, 292, 196); g.closePath(); fill('#22304f'); ink(GOLD, 1, 1.4); const f = ramp(s, 1, 3.4); ell(264, 197, 27, 5); fill(`rgba(96,146,196,${0.35 + 0.5 * f})`); ink(LAMP, 0.95, 1); at(232, 128, 1.05, () => jar(0, 0, 50, 0.95)); if (s > 0.6 && f < 0.99) for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(276 - n * 2, 106); g.quadraticCurveTo(284 - n * 3, 140, 268 - n * 3, 195); ink(LAMP, 0.85, 1); } for (let n = 0; n < 3; n++) { const t = (now * 0.6 + n / 3) % 1; ell(264, 197, 5 + t * 21, 1 + t * 4); ink(LAMP, 0.7 * (1 - t), 0.8); }
      ruth(312, 222);
    },
    past({ s, now }) {
      // 她走过的路：身后的家，越来越远；前面是伯利恒
      day(0.1); moon(200, 40, 1, 0); hills(150, L, R, 1); ground(190); const t = ramp(s, 0.4, 5), x = lerp(334, 108, t);
      g.globalAlpha = 1 - 0.6 * t; palm(376, 190, 42, 0.8); g.beginPath(); g.rect(332, 160, 42, 32); fill('#17223f'); ink(PALE, 0.9, 1.2); g.beginPath(); g.rect(346, 173, 11, 19); fill('#070b17'); ink(GOLD, 0.9, 1); light(328, 198, 3.4, LAMP, 0.8); light(388, 198, 3.4, LAMP, 0.8); g.globalAlpha = 1; // 父母的家
      at(36, 192, 0, () => { g.scale(0.6, 0.6); town(0.4 + 0.6 * t, now); }); steps(334, x, 212, GOLD); naomi(x - 15, 203); ruth(x, 203); dots(338, 196, x + 10, 199, 1 - t, LAMP, 34);
    },
    wings({ s, now }) {
      K.sky(1); hills(214, L, R, 0.7); ground(222); const t = ramp(s, 0.2, 4), b = Math.sin(now * 0.8) * 0.02;
      // 一双大翅膀从上面合拢下来，一片片羽毛
      for (const e of [-1, 1]) at(200, 40, e * (0.62 * (1 - t) + b), () => { g.scale(e, 1); for (let r = 0; r < 4; r++) for (let n = 10; n >= 0; n--) { const a = 0.2 + n * 0.135 + r * 0.015, len = (196 - r * 42) * (0.72 + 0.28 * Math.sin((n / 10) * Math.PI * 0.9 + 0.35)), x = Math.sin(a) * len, y = Math.cos(a) * len, px = Math.cos(a), py = -Math.sin(a), w = 10 - r * 1.2; g.beginPath(); g.moveTo(px * 2, py * 2); g.quadraticCurveTo(x * 0.62 + px * w, y * 0.62 + py * w, x, y); g.quadraticCurveTo(x * 0.62 - px * w, y * 0.62 - py * w, -px * 2, -py * 2); g.closePath(); g.globalAlpha = t; fill(['#16213f', '#1b2849', '#213054', '#283a62'][r]); ink(GOLD, 0.9 - r * 0.1, 1.1); seg(0, 0, x * 0.96, y * 0.96, GOLD, 0.45, 0.6); for (let q = 3; q < 9; q++) { const k = q / 10; seg(x * k, y * k, x * (k + 0.05) + px * w * 0.5, y * (k + 0.05) + py * w * 0.5, GOLD, 0.25, 0.5); seg(x * k, y * k, x * (k + 0.05) - px * w * 0.5, y * (k + 0.05) - py * w * 0.5, GOLD, 0.25, 0.5); } } g.globalAlpha = 1; });
      for (let n = 0; n < 4; n++) ring(200, 214, 10 + n * 6 + Math.sin(now * 1.4 + n), GOLD, t * (0.7 - n * 0.15), 1); ruth(200, 214, 1, 5);
    },
    meal({ s, now }) {
      day(0.7); hills(140, L, R, 0.7); ground(150, '#1d2036'); field(L, R, 146, now, 0.55, 20); for (const x of [-60, 20, 372, 440]) sheaf(x, 182, 0.95);
      // 铺在地上的布，饼、酸醋、烤麦粒
      path([[66, 188], [334, 188], [382, 262], [18, 262]]); g.closePath(); fill('#25304e'); ink(GOLD, 0.95, 1.3); for (let n = 1; n < 9; n++) seg(66 + n * 30, 188, 18 + n * 40.4, 262, GOLD, 0.18, 0.7); for (let n = 0; n < 34; n++) seg(18 + n * 11, 262, 16 + n * 11, 268, GOLD, 0.7, 0.8);
      for (const [x, y] of [[112, 214], [132, 220], [120, 209]]) { ell(x, y, 21, 7.5); fill('#6a4e2a'); ink(GRAIN, 1, 1.1); for (let n = 0; n < 5; n++) { ell(x - 11 + n * 5.5, y - 1 + (n % 2) * 2.4, 1.6, 0.8); fill('rgba(40,28,16,0.75)'); } }
      g.beginPath(); g.moveTo(178, 208); g.quadraticCurveTo(202, 240, 226, 208); g.closePath(); fill('#22304f'); ink(GOLD, 1, 1.3); ell(202, 208, 24, 5); fill('#5c2a36'); ink(GOLD, 1, 1); const d = ramp(s, 1, 2) * (1 - ramp(s, 2.6, 3.6)); at(206, 196 + d * 9, 0.35, () => { ell(0, 0, 13, 4.6); fill('#6a4e2a'); ink(GRAIN, 1, 1); });
      const give = ramp(s, 2.4, 4.4); pile(lerp(308, 266, give), 232, 44, 17); boaz(326, 200, 1, 5.4); ruth(258, 200); for (let n = 0; n < 6; n++) light(66 + n * 21, 186 + (n % 2) * 4, 2.7, LAMP, 0.85);
    },
    drop({ s, now }) {
      day(0.75); hills(130, L, R, 0.7); ground(140, '#1d2036'); field(L, R, 134, now, 0.7, 22); stubble(L, R, 178); const x = lerp(120, 312, ramp(s, 0.2, 5.4));
      // 抱着麦捆的仆人走在前面，一路抽出几穗丢下来
      for (let n = 0; n < 11; n++) { const px = 116 + n * 18.5, t = cl((x - px) / 16); if (t <= 0) continue; const fy = 236 + (n % 3) * 5; at(px + (n % 2) * 4, lerp(196, fy, t * t), lerp(0.2, 1.25 + (n % 4) * 0.2, t), () => ear(0, 0, 25, 2, 1, '244,216,140')); }
      sheaf(x + 13, 224, 1.35); light(x - 3, 214, 3.4, LAMP, 1); const rx = lerp(20, 206, ramp(s, 1, 5.8)); for (let n = 0; n < 5; n++) at(rx - 9 + n * 3, 222, -0.5 + n * 0.2, () => ear(0, 0, 21, 0, 0.95)); ruth(rx, 226, 1, 4.8); boaz(364, 196, 1, 5);
    },
    beat({ s, now }) {
      day(0.28); moon(306, 46, ramp(s, 1, 4), 0); hills(150, L, R, 0.8); ground(196); stubble(L, R, 206); for (const x of [-100, -30, 384, 450]) sheaf(x, 204, 1);
      ell(200, 222, 96, 15); fill('#25304e'); ink(GOLD, 0.95, 1.2); const t = ramp(s, 0.6, 5.2), hit = Math.abs(Math.sin(now * 2.6)); pile(210, 226, 40 + 62 * t, 6 + 27 * t);
      at(146, 208, -0.9 + hit * 0.95, () => { seg(0, 0, 58, 0, GOLD, 1, 2.6); }); for (let n = 0; n < 7; n++) at(180 + n * 8, 221, 1.35 + (n % 3) * 0.12, () => ear(0, 0, 18, 1, 1 - t * 0.8)); if (hit > 0.75 && t < 0.98) for (let n = 0; n < 11; n++) { ell(196 + Math.sin(n * 2.1) * 32, 210 - Math.abs(Math.cos(n * 1.7)) * 24 * hit, 1.4, 1); fill(`rgba(${GRAIN},0.9)`); }
      ruth(138, 206, 1, 4.8); bale(322, 224, 30, 24, 0.9);
    },
    kin({ s, now }) {
      K.sky(1); moon(326, 38, 1, 0); hills(180, L, R, 0.8); at(200, 200, 0, () => { g.scale(1.3, 1.3); town(0.6, now); }); ground(202); const t = ramp(s, 0.4, 2.6), u = ramp(s, 2.4, 4.6);
      naomi(108, 220); ruth(126, 221); boaz(306, 216, 1, 5.6); dots(134, 212, 296, 210, t, BOAZ, 74); if (u > 0) for (const [x, y] of [[76, 220], [60, 226], [44, 220]]) { ring(x, y, 5, PALE, 0.7 * u, 1); ring(x, y, 9, PALE, 0.25 * u, 0.7); dots(x + 4, y - 6, 102, 213, u * 0.9, PALE, 9); } // 死去的三个人
      for (let n = 0; n < 3; n++) ring(306, 216, 13 + n * 8, BOAZ, u * (0.7 - n * 0.18), 1.1);
    },
    season({ s, now }) {
      // 田一片片割完，日头来来去去：先大麦，后小麦
      const cyc = (s * 0.62) % 1, a = Math.PI * (1.05 + cyc * 0.9); day(0.25 + 0.55 * Math.sin(Math.PI * cyc)); if (s < 6.9) sun(200 + Math.cos(a) * 200, 196 + Math.sin(a) * 158, 1, now); hills(150, L, R, 0.8); at(60, 160, 0, () => { g.scale(0.52, 0.52); town(0.8, now); }); ground(162, '#1d2036');
      const c1 = lerp(-150, 640, ramp(s, 0.2, 3.3)), c2 = lerp(-150, 640, ramp(s, 3.5, 6.7)); field(Math.max(L, c1), R, 158, now, 0.9, 22); stubble(L, Math.min(R, c1), 158); g.save(); g.translate(0, 46); field(Math.max(L, c2), R, 162, now, 1, 32); stubble(L, Math.min(R, c2), 162); g.restore();
      for (let n = 0; n < 12; n++) { const x = -130 + n * 62; if (c1 > x + 30) sheaf(x, 194, 0.72); if (c2 > x + 60) sheaf(x + 28, 250, 1.05); } const rx = lerp(60, 226, ramp(s, 0, 6.6)); for (let n = 0; n < 4; n++) light(rx + 26 + n * 14, 206 + (n % 2) * 5, 2.7, LAMP, 0.9); ruth(rx, 210);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
