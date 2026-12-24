// 《路得记》第 1 章故事版的画面：饥荒、摩押十年、岔路口、回到伯利恒。布景件与谁是哪种光见 ruth-kit.js。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { GRAIN, ORPAH, props } from './ruth-kit.js';

export const BEATS = [
  { at: '那地方闹了饥荒', set: 'famine', dur: 4, p: { dry: 1 } },
  { at: '到摩押地', set: 'trek', dur: 6, p: { x: 330 }, away: 1 },
  { at: '后来以利米勒死了', set: 'moab', dur: 3.5, p: { d1: 1 } },
  { at: '各娶了一个摩押女子为妻', set: 'moab', dur: 4, p: { d1: 1, wives: 1, z: 1 } },
  { at: '玛伦和基连两个人也死了', set: 'moab', dur: 4.5, p: { d1: 1, wives: 1, d2: 1 } },
  { at: '看顾了自己的百姓', set: 'trek', dur: 6, p: { x: 190, corn: 1 }, home: 1 },
  { at: '各人回自己母亲的家', set: 'fork', dur: 4, p: { side: 1 } },
  { at: '我们要和你一起回到', set: 'fork', dur: 3.5, p: { side: 1, near: 1 } },
  { at: '为什么要跟我去呢', set: 'fork', dur: 3.5, p: { side: 1, near: 0.5, low: 0.4 } },
  { at: '我比你们苦得多', set: 'fork', dur: 4, p: { side: 1, near: 0.5, low: 1, z: 1 }, bitter: 1 },
  { at: '路得却紧紧跟着她', set: 'fork', dur: 5, p: { side: 1, near: 1, low: 0.4, part: 1 } },
  { at: '回她的本族和她所拜的神', set: 'fork', dur: 3.5, p: { side: 1, near: 1, low: 0.4, part: 1.25 }, point: 1 },
  { at: '你到哪里去，我也到哪里去', set: 'vow', dur: 7, p: { on: 1 }, four: 1 },
  { at: '你死在哪里', set: 'vow', dur: 4.5, p: { on: 1, end: 1 } },
  { at: '就不再劝了', set: 'fork', dur: 5, p: { side: 1, near: 1, low: 0, part: 1.3, go: 1 } },
  { at: '全城都为她们轰动起来', set: 'gate', dur: 5.5, p: { x: 262, stir: 1 } },
  { at: '不要叫我拿俄米', set: 'gate', dur: 4, p: { x: 262, stir: 0.75, bitter: 1 } },
  { at: '我出去的时候是满满的', set: 'empty', dur: 6, p: { on: 1 } },
  { at: '正是开始割大麦的时候', set: 'barley', dur: 5, p: { on: 1 } },
];
const START = { famine: { dry: 0.4 }, trek: { x: 70, corn: 0 }, moab: { d1: 0, wives: 0, d2: 0, z: 0 }, fork: { side: 0.3, near: 0, low: 0, part: 0, go: 0, z: 0 }, vow: { on: 0, end: 0 }, gate: { x: 390, stir: 0, bitter: 0 }, empty: { on: 0 }, barley: { on: 0 } };

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { g, at, bale, clouds, ell, fill, ink, jar, light, moon, palm, path, ring, seg } = K;
  const { ruth, naomi, ground, day, town, ear, field, gone, dots, steps, sheaf, hills } = props(K);
  /** 往外滴的苦：一条条往下坠的短线 */
  const drips = (x, y, a, now) => { for (let n = 0; n < 9; n++) { const t = (now * 0.35 + n / 9) % 1; seg(x - 22 + n * 5.5, y - 44 + t * 52, x - 22 + n * 5.5, y - 34 + t * 52, LAMP, a * 0.7 * Math.sin(Math.PI * t), 1.2); } };
  return {
    famine({ now, p }) {
      day(0.55); hills(186, L, R, 0.7); at(210, 192, 0, () => town(0.25, now)); ground(192, '#1b1a26');
      // 裂开的地
      for (let n = 0; n < 52; n++) { const x = L + n * 24 + ((n * 37) % 15), y = 200 + ((n * 29) % 74), w = 9 + (n % 5) * 4; path([[x, y], [x + w * 0.5, y + 3 + (n % 3) * 2], [x + w, y - 1], [x + w * 1.6, y + 4]]); ink('176,140,100', 0.65 * p.dry, 1); seg(x + w * 0.5, y + 4, x + w * 0.4, y + 12, '176,140,100', 0.5 * p.dry, 0.8); }
      for (let n = 0; n < 34; n++) { const x = L + 12 + n * 37, y = 206 + (n % 3) * 17; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2, y - 13, x + 9, y - 14); g.quadraticCurveTo(x + 14, y - 13, x + 14, y - 7); ink('168,146,104', 0.8, 1); for (let q = 0; q < 3; q++) seg(x + 13, y - 11 + q * 2.4, x + 16, y - 9 + q * 2.4, '168,146,104', 0.6, 0.7); } // 枯了垂头的麦子
      at(92, 236, 1.5, () => jar(0, 0, 30, 0.9)); jar(132, 238, 25, 0.8); for (let n = 0; n < 4; n++) light(178 + n * 15, 200, n ? 3 : 4, LAMP, 0.85);
    },
    trek({ s, now, p, B }) {
      day(B.home ? 0.35 : 0.5); moon(330, 40, B.home ? 1 : 0, 0); hills(166, L, R, 1);
      // 中间是死海
      g.beginPath(); g.moveTo(130, 170); g.quadraticCurveTo(210, 162, 292, 170); g.quadraticCurveTo(300, 184, 280, 188); g.quadraticCurveTo(200, 194, 128, 187); g.closePath(); fill('#1d3157'); ink(LAMP, 0.7, 1); for (let n = 0; n < 5; n++) seg(142 + n * 5, 173 + n * 3, 280 - n * 6, 173 + n * 3, LAMP, 0.35, 0.7);
      ground(196); at(8, 198, 0, () => { g.scale(0.55, 0.55); town(B.home ? 1 : 0.3, now); });
      if (p.corn > 0.02) field(-190, 96, 206, now, p.corn, 17);
      for (const x of [338, 372, 420]) palm(x, 198, 32, 0.7); for (const [x, h] of [[356, 17], [392, 22], [440, 16]]) { path([[x - 16, 200], [x, 200 - h], [x + 16, 200]]); g.closePath(); fill('#1a2747'); ink(GOLD, 0.85, 1.1); for (let n = 1; n < 4; n++) seg(x, 200 - h, x - 16 + n * 8, 200, GOLD, 0.35, 0.6); } // 摩押的帐篷
      if (B.away) { steps(70, p.x, 214, LAMP); for (let n = 0; n < 4; n++) light(p.x - n * 15, 205, n > 1 ? 3 : 4, LAMP, 1); }
      else { steps(338, p.x, 214, GOLD); naomi(p.x, 205); ruth(p.x + 16, 205); light(p.x + 32, 205, 4, ORPAH, 1); }
    },
    moab({ now, p }) {
      push(p.z, 206, 196, 1.8); day(0.12); moon(318, 42, 1, 0); hills(188, L, R, 0.9); ground(196);
      palm(66, 200, 54, 0.75); palm(86, 200, 38, 0.6); palm(346, 199, 44, 0.7);
      // 摩押的家：一座平顶屋
      g.beginPath(); g.rect(120, 126, 164, 74); fill('#17223f'); ink(PALE, 0.9, 1.3); seg(114, 126, 290, 126, PALE, 1, 2.6); for (let y = 133; y < 198; y += 7) seg(122, y, 282, y, PALE, 0.14, 0.5); for (let n = 0; n < 8; n++) { ell(130 + n * 21, 132, 2.4, 2.4); fill('#2a3658'); ink(GOLD, 0.7, 0.8); }
      g.beginPath(); g.rect(190, 158, 25, 42); fill('#070b17'); ink(GOLD, 0.95, 1.2); for (const x of [140, 240]) { g.beginPath(); g.rect(x, 148, 20, 16); fill(`rgba(${GOLD},${0.5 - 0.3 * p.d2})`); ink(GOLD, 0.9, 1); seg(x + 10, 148, x + 10, 164, GOLD, 0.7, 0.8); }
      jar(296, 202, 19); jar(309, 202, 14);
      const y = 214, one = (x, k, c, r) => { if (k < 0.99) light(x, y, r, c, 1 - k); if (k > 0.05) gone(x, y, k); };
      one(134, p.d1, LAMP, 4.6); naomi(160, y, 1 - 0.35 * p.d2); one(206, p.d2, LAMP, 3.8); one(258, p.d2, LAMP, 3.8);
      if (p.wives > 0.02) { ruth(lerp(330, 224, p.wives), y, p.wives); light(lerp(360, 276, p.wives), y, 4, ORPAH, p.wives); }
      for (let n = 0; n < 10; n++) { const a = p.wives; ell(128 + n * 16, 238, 2, 2); ink(GOLD, 0.35 + 0.5 * a, 0.9); if (a * 10 > n) { ell(128 + n * 16, 238, 2, 2); fill(`rgba(${GOLD},0.8)`); } } // 十年
    },
    fork({ s, now, p, B }) {
      push(p.z, 200, 212, 2.2); day(0.2); moon(200, 36, 1, 0); hills(170, L, R, 1); ground(184);
      at(-6, 186, 0, () => { g.scale(0.44, 0.44); town(1, now); }); for (const x of [396, 418]) palm(x, 187, 30, 0.7); path([[360, 188], [376, 170], [392, 188]]); g.closePath(); fill('#1a2747'); ink(GOLD, 0.8, 1);
      // 路从下面上来，分成左右两条：左边回犹大，右边回摩押
      const road = (e) => { for (const d of [-7, 7]) { g.beginPath(); g.moveTo(200 + d * 2.4, 330); g.bezierCurveTo(200 + d * 1.8, 250, 200 + e * 40 + d, 214 + d * 0.6, 200 + e * 190, 191 + d * 0.35); ink(GOLD, 0.6 * p.side, 1.1); } for (let n = 0; n < 9; n++) { const t = n / 9; ell(200 + e * (30 + 160 * t), 212 - 20 * t, 2.4, 1); fill(`rgba(${GOLD},0.35)`); } }; road(-1); road(1);
      g.beginPath(); g.rect(197, 176, 6, 28); fill('#22304f'); ink(PALE, 0.8, 1); ell(200, 175, 7, 5); fill('#22304f'); ink(PALE, 0.8, 1); // 路口一块石柱
      const nx = 176 - p.go * 62, ny = 222 - p.go * 17 + p.low * 3, gap = lerp(34, 13, p.near), out = p.part;
      if (p.near > 0.6) for (let n = 0; n < 3; n++) ring(nx + 7, ny, 15 + n * 6, GOLD, (p.near - 0.6) * (1.4 - n * 0.4), 1);
      if (p.z > 0.01) { g.fillStyle = `rgba(6,9,20,${0.5 * p.z})`; g.fillRect(L, -400, R - L, 1100); } // 说到苦，四周暗下去
      if (B.bitter) drips(nx, ny, 1, now);
      naomi(nx, ny, 1 - 0.45 * p.low); ruth(nx + gap, ny + 1 + p.near * 9);
      const ox = nx + gap * 2 + out * 110, oy = ny - out * 22 + 18 * p.near * (1 - out); light(ox, oy, 4 - out * 1.1, ORPAH, 1 - Math.max(0, out - 0.6) * 0.7); if (out > 0.05) steps(nx + gap * 2, ox, ny + 9 - out * 5, ORPAH, 0.8);
      if (B.point) dots(nx, ny - 8, ox - 8, oy - 4, ramp(s, 0.4, 2), LAMP, 22);
      if (p.go > 0.05) { steps(190, nx + 20, 226, GOLD); }
    },
    vow({ s, now, p, B }) {
      day(0); moon(332, 40, 1 - p.end * 0.5, 0); hills(196, L, R, 0.9); ground(204);
      const e = p.end, x = 200;
      if (B.four) {
        // 四句话，四样东西，一样一样连到两个人身上：路、过夜的地方、族人、上帝（只画往上的一道光）
        const spots = [[56, 132], [136, 84], [264, 84], [344, 132]];
        spots.forEach(([a, b], n) => { const t = ramp(s, 0.3 + n * 1.4, 1.5 + n * 1.4); if (t < 0.02) return; g.globalAlpha = t; ring(a, b, 25, GOLD, 0.9, 1.2); ring(a, b, 28.5, GOLD, 0.35, 0.7);
          if (n === 0) { for (const d of [-1, 1]) { g.beginPath(); g.moveTo(a + d * 11, b + 17); g.quadraticCurveTo(a + d * 2 - 6, b + 2, a + d * 1.5 + 4, b - 14); ink(GOLD, 0.9, 1.2); } for (let q = 0; q < 4; q++) { ell(a - 1 + (q % 2) * 4, b + 12 - q * 7, 1.7, 1.1); fill(`rgba(${GOLD},0.9)`); } }
          if (n === 1) { path([[a - 15, b + 11], [a, b - 12], [a + 15, b + 11]]); g.closePath(); fill('#1a2747'); ink(GOLD, 0.95, 1.2); path([[a - 4, b + 11], [a, b], [a + 4, b + 11]]); ink(GOLD, 0.9, 1); ell(a + 13, b - 12, 2, 2); fill(`rgba(${LAMP},0.9)`); }
          if (n === 2) for (let q = 0; q < 7; q++) light(a + Math.cos(q * 1.05) * (q ? 11 : 0), b + Math.sin(q * 1.05) * (q ? 11 : 0), 1.8, LAMP, 0.85);
          if (n === 3) { for (let q = 0; q < 12; q++) { const w = (q / 12) * TAU; seg(a + Math.cos(w) * 5, b + Math.sin(w) * 5, a + Math.cos(w) * (q % 2 ? 12 : 17), b + Math.sin(w) * (q % 2 ? 12 : 17), GOLD, 0.95, 1.2); } }
          g.globalAlpha = 1; dots(x + 8, 192, a + (x - a) * 0.17, b + (192 - b) * 0.22, t, GOLD, 0); });
      }
      if (e > 0.02) { g.globalAlpha = e; path([[x - 96, 206], [x - 82, 176], [x - 52, 154], [x - 14, 144], [x + 30, 149], [x + 66, 168], [x + 88, 188], [x + 96, 206]]); g.closePath(); fill('#1a2747'); ink(PALE, 0.95, 1.4); for (const [a, b, c, d] of [[-70, 186, -56, 166], [-46, 178, -34, 158], [36, 160, 48, 176], [58, 172, 70, 192], [-84, 200, -76, 188]]) seg(x + a, b, x + c, d, PALE, 0.35, 0.8); g.beginPath(); g.rect(x - 20, 172, 28, 34); fill('#070b18'); ink(PALE, 0.9, 1.3); path([[x + 14, 206], [x + 11, 188], [x + 20, 173], [x + 35, 171], [x + 46, 184], [x + 45, 206]]); g.closePath(); fill('#2a3a62'); ink(PALE, 0.95, 1.3); g.globalAlpha = 1; } // 葬在一处：山边一座石洞墓，旁边是挡门的石头
      for (let n = 0; n < 4; n++) ring(x + 1, 214, 18 + n * 6 + Math.sin(now + n), GOLD, 0.7 - n * 0.15, 1.1);
      naomi(x - 6, 206); ruth(x + 6, 222); // 一高一低，圈里两点并排像眼睛
    },
    gate({ s, now, p }) {
      day(0.3); hills(180, L, R, 0.8); at(180, 196, 0, () => { g.scale(1.25, 1.25); town(0.35 + 0.65 * p.stir, now); }); ground(198);
      for (let n = 0; n < 17; n++) { const t = cl(p.stir * 1.7 - n * 0.05), x = lerp(180, 40 + n * 11.5 + (n % 3) * 4, t), y = lerp(196, 211 + (n % 4) * 6, t); light(x, y, 2.3, LAMP, 0.85 * t); if (p.stir > 0.6 && n % 4 === 0) ring(x, y, 5 + ((now * 9 + n * 3) % 13), LAMP, 0.35 * (1 - ((now * 9 + n * 3) % 13) / 13), 0.8); }
      steps(400, p.x + 14, 227, GOLD); if (p.bitter > 0.1) drips(p.x, 218, p.bitter, now); naomi(p.x, 218, 1 - 0.5 * p.bitter, 4.6); ruth(p.x + 17, 219);
    },
    empty({ s, now }) {
      day(0.05); ground(204); const t = ramp(s, 1.4, 4.4);
      // 满满一罐，倒空了
      for (let n = 0; n < 13; n++) seg(L, 20 + n * 14, R, 20 + n * 14, PALE, 0.05, 0.6);
      at(200, 166, t * 1.72, () => {
        g.beginPath(); g.moveTo(-15, -72); g.lineTo(15, -72); g.lineTo(12, -58); g.bezierCurveTo(54, -44, 42, 12, 13, 36); g.lineTo(-13, 36); g.bezierCurveTo(-42, 12, -54, -44, -12, -58); g.closePath(); fill('#1a2747'); ink(GOLD, 1, 1.8);
        g.save(); g.clip(); const lvl = lerp(-46, 40, t); g.fillStyle = 'rgba(150,120,62,0.55)'; g.fillRect(-60, lvl, 120, 100); for (let r = 0; r < 9; r++) for (let q = -44; q < 44; q += 6) if (lvl + 4 + r * 9 < 38) { ell(q + (r % 2) * 3, lvl + 4 + r * 9, 2, 1.2, 0.4); fill(`rgba(${GRAIN},0.8)`); } g.restore();
        for (const y of [-40, -34, 8, 14]) { g.beginPath(); g.moveTo(-36, y); g.quadraticCurveTo(0, y + 7, 36, y); ink(GOLD, 0.6, 0.9); } for (let n = 0; n < 9; n++) { g.beginPath(); g.moveTo(-32 + n * 8, -20); g.lineTo(-28 + n * 8, -10); g.lineTo(-24 + n * 8, -20); ink(GOLD, 0.55, 0.8); }
        for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * 13, -64); g.bezierCurveTo(d * 36, -66, d * 36, -48, d * 26, -42); ink(GOLD, 0.9, 1.6); }
      });
      for (let n = 0; n < 70; n++) { const k = cl((s - 1.7 - n * 0.032) / 0.8); if (k <= 0) continue; const fade = 1 - ramp(s, 4.4, 5.8); ell(278 + ((n * 17) % 44) * k, lerp(150, 206 + ((n * 7) % 20), k * k), 1.9, 1.1, n); fill(`rgba(${GRAIN},${0.9 * fade})`); }
      naomi(108, 212, 1 - 0.45 * t); ruth(126, 213);
    },
    barley({ now, p }) {
      day(0.75); hills(170, L, R, 0.8); at(200, 182, 0, () => { g.scale(0.95, 0.95); town(0.8, now); }); ground(184, '#1d2036'); field(L, R, 198, now, 1, 30); naomi(186, 214, 0.9); ruth(204, 215);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
