// 《路得记》第 3 章故事版的画面：打谷场的一夜。路得和波阿斯都只是光；经文没写的亲密动作不画，「衣角」照字面画一角布。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { BOAZ, GRAIN, KIN, props } from './ruth-kit.js';

export const BEATS = [
  { at: '给你找个安稳的归宿', set: 'home', dur: 5, p: { night: 0.4 }, wish: 1 },
  { at: '今夜要在打谷场上扬大麦', set: 'floor', dur: 5, p: { eve: 1, bz: 0 }, winnow: 1 },
  { at: '你要洗一洗', set: 'ready', dur: 5.5, p: { on: 1 } },
  { at: '等他躺下', set: 'plan', dur: 5, p: { on: 1 } },
  { at: '我都照做', set: 'home', dur: 3.5, p: { night: 1 }, nod: 1 },
  { at: '她就下到打谷场去', set: 'down', dur: 5, p: { on: 1 } },
  { at: '就去睡在麦堆的一头', set: 'floor', dur: 5, p: { bz: 1 }, settle: 1 },
  { at: '路得悄悄地来了', set: 'floor', dur: 5.5, p: { bz: 1, rt: 1, z: 1 }, hush: 1 },
  { at: '到了半夜', set: 'floor', dur: 4, p: { bz: 1, rt: 1, wake: 1, z: 1, close: 1 }, start: 1 },
  { at: '用你的衣角盖住', set: 'cloak', dur: 6, p: { on: 1 } },
  { at: '你最后的这份情义', set: 'floor', dur: 4.5, p: { bz: 1, rt: 1, wake: 0.6 }, warm: 1 },
  { at: '不要怕', set: 'floor', dur: 4, p: { bz: 1, rt: 1, wake: 0.6 }, known: 1 },
  { at: '比我更近', set: 'nearer', dur: 5.5, p: { on: 1 } },
  { at: '你躺到早上吧', set: 'floor', dur: 5, p: { bz: 1, rt: 1, wake: 0.5 }, swear: 1 },
  { at: '天还没亮到人能认出别人', set: 'floor', dur: 6, p: { bz: 1, rt: 0.35, wake: 0.6, pre: 1 }, pass: 1 },
  { at: '他量了六份大麦', set: 'six', dur: 7, p: { on: 1 } },
  { at: '不要空着手回到', set: 'home', dur: 5, p: { night: 0, grain: 1 }, back: 1 },
  { at: '你坐着等吧', set: 'wait', dur: 6, p: { on: 1 } },
];
const START = { home: { night: 0.4, grain: 0 }, floor: { eve: 0, bz: 0, rt: 0, wake: 0, pre: 0, z: 0, close: 0 }, ready: { on: 0 }, plan: { on: 0 }, down: { on: 0 }, cloak: { on: 0 }, nearer: { on: 0 }, six: { on: 0 }, wait: { on: 0 } };

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { g, at, bale, ell, fill, ink, jar, light, moon, palm, path, ring, seg } = K;
  const { ruth, naomi, boaz, ground, day, town, sheaf, pile, room, dots, steps, sun, floor, hills } = props(K);
  /** 打谷场的夜景：天、远处的城、圆场、麦堆 */
  const yard = (now, k = 0) => { day(k); hills(176, L, R, 0.9); at(20, 184, 0, () => { g.scale(0.55, 0.55); town(k > 0.4 ? 0.7 : 0.45, now); }); ground(188); floor(); for (const x of [-60, -22, 414, 456]) sheaf(x, 222, 1); };
  const fork = (x, y, r) => at(x, y, r, () => { seg(0, 0, 0, -50, GOLD, 0.95, 2); for (const d of [-7, 0, 7]) { g.beginPath(); g.moveTo(0, -50); g.quadraticCurveTo(d, -54, d, -66); ink(GOLD, 0.95, 1.5); } });
  return {
    home({ s, now, p, B }) {
      room(now, { lamp: 1, dayK: 1 - p.night }); const x = B.back ? lerp(328, 232, ramp(s, 0.2, 2.2)) : 232;
      if (p.grain > 0.02) pile(206, 209, 60 * p.grain, 20 * p.grain); naomi(172, 196); ruth(x, 196);
      if (B.wish) { const t = ramp(s, 0.6, 3.6); g.globalAlpha = t; ell(200, 122, 46, 34); fill('#0c142a'); ink(GOLD, 0.95, 1.3); for (const [a, b, r] of [[182, 166, 3.6], [178, 178, 2.2]]) { ell(a, b, r, r); fill('#1a2747'); ink(GOLD, 0.95, 1); } g.beginPath(); g.moveTo(176, 142); g.lineTo(176, 116); g.lineTo(200, 100); g.lineTo(224, 116); g.lineTo(224, 142); g.closePath(); fill('#1a2747'); ink(GOLD, 0.95, 1.2); g.beginPath(); g.rect(194, 124, 12, 18); fill(`rgba(${GOLD},0.8)`); g.globalAlpha = 1; } // 盼一个安稳的家
      if (B.nod) for (let n = 0; n < 3; n++) ring(232, 196, 10 + n * 7, GOLD, 0.75 - n * 0.2, 1.1);
    },
    floor({ s, now, p, B }) {
      push(p.z, lerp(128, 150, p.close), 210, lerp(1.7, 3, p.close)); yard(now, 0.4 * p.eve + 0.42 * p.pre); const mt = B.pass ? ramp(s, 0.2, 4.6) : B.swear ? 0 : -0.35, ma = Math.PI * (1.62 + mt * 0.34); if (p.eve < 0.5) moon(200 + Math.cos(ma) * 190, 196 + Math.sin(ma) * 152, 1 - p.pre * 0.6, 0);
      pile(250, 220, 128, 50);
      if (B.winnow) { const h = Math.sin(now * 2.2); fork(150, 224, 0.5 - Math.max(0, h) * 0.75); for (let n = 0; n < 60; n++) { const t = (now * 0.55 + n * 0.0167 * 3.7) % 1, up = Math.sin(Math.PI * t); ell(lerp(166, 226, t) + (n % 7) * 2, 206 - up * (70 + (n % 5) * 12), 1.6, 1); fill(`rgba(${GRAIN},${0.95 * up})`); const q = cl(t * 1.3 - 0.3); if (n % 2 && q > 0) { const cx = lerp(190, -30, q), cy = 146 - q * 26 + Math.sin(q * 9 + n) * 8 - (n % 5) * 5; seg(cx, cy, cx + 5, cy - 1, '236,222,180', 0.6 * (1 - q), 0.8); } } for (let n = 0; n < 9; n++) { const y = 96 + n * 11, t = (now * 0.4 + n * 0.23) % 1; seg(390 - t * 420, y, 350 - t * 420, y + Math.sin(n) * 3, PALE, 0.35 * Math.sin(Math.PI * t), 0.9); } boaz(140, 210, 1, 5.4); } // 麦粒落回来，壳被风吹走
      else {
        const j = B.start ? Math.sin(now * 16) * 1.6 * (1 - ramp(s, 0.6, 1.8)) : 0, bx = lerp(150, 172, p.bz) + j, by = 217;
        g.beginPath(); g.moveTo(bx - 32, 224); g.quadraticCurveTo(bx, 219, bx + 32, 224); g.lineTo(bx + 30, 229); g.quadraticCurveTo(bx, 225, bx - 30, 229); g.closePath(); fill('#4a3a3a'); ink(BOAZ, 0.75, 1); for (let n = -5; n < 6; n++) seg(bx + n * 5, 222, bx + n * 5, 227, BOAZ, 0.35, 0.6);
        const br = 0.5 + 0.12 * Math.sin(now * 1.2); boaz(bx, by, lerp(B.settle ? lerp(1, br, ramp(s, 2, 4)) : br, 1, p.wake), 5.2); if (B.start) for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU, k = 10 + 11 * ramp(s, 0.2, 0.8) * (1 - ramp(s, 1.6, 3)); seg(bx + Math.cos(a) * 9, by + Math.sin(a) * 9, bx + Math.cos(a) * k, by + Math.sin(a) * k, BOAZ, 0.9 * (1 - ramp(s, 2, 3)), 1.2); }
        if (p.rt > 0.02) { const rx = lerp(20, 126, p.rt), hush = 0.55 + 0.45 * p.wake; if ((p.rt < 0.98 || B.hush) && !B.pass) steps(-30, rx, 233, GOLD, 0.7); ruth(rx, 222, B.pass ? 0.8 : hush); if (B.start) for (let n = 0; n < 3; n++) ring(rx, 222, 9 + n * 5, GOLD, ramp(s, 2, 3.4) * (0.8 - n * 0.22), 0.9); if (B.warm) for (let n = 0; n < 4; n++) ring(rx, 222, 9 + n * 6 + Math.sin(now * 1.5 + n), GOLD, 0.75 - n * 0.16, 1.1); if (B.swear) { const t = ramp(s, 0.6, 3); dots(bx - 4, by - 8, rx + 4, 214, t, BOAZ, 34); for (let n = 0; n < 3; n++) ring(bx, by, 11 + n * 7, BOAZ, t * (0.7 - n * 0.2), 1.1); } if (B.known) for (let n = 0; n < 26; n++) { const t = ramp(s, 0.2 + n * 0.07, 1.2 + n * 0.07), a = Math.PI * (1.04 + (n / 25) * 0.92); light(rx + Math.cos(a) * 74, 222 + Math.sin(a) * 54, 1.7, LAMP, 0.9 * t); } } // 全城的人都知道
      }
      for (const [x, k] of [[336, 0.8], [356, 0.6]]) jar(x, 220, 26 * k, 0.8); fork(312, 222, 0.42);
    },
    ready({ s, now }) {
      room(now, { lamp: 1, dayK: 0 }); const a = ramp(s, 0.2, 1.4), b = ramp(s, 1.7, 2.9), c = ramp(s, 3.2, 4.8);
      g.fillStyle = '#1a2542'; g.fillRect(70, 186, 210, 9); g.beginPath(); g.rect(70, 186, 210, 9); ink(GOLD, 0.95, 1.2); for (const x of [80, 266]) seg(x, 195, x, 222, GOLD, 0.95, 3);
      g.globalAlpha = 0.35 + 0.65 * a; g.beginPath(); g.moveTo(78, 164); g.quadraticCurveTo(108, 200, 138, 164); g.closePath(); fill('#22304f'); ink(GOLD, 1, 1.4); ell(108, 164, 30, 6); fill('#3a628c'); ink(LAMP, 1, 1); for (let n = 0; n < 3; n++) { const t = (now * 0.5 + n / 3) % 1; ell(108, 164, 5 + t * 23, 1 + t * 5); ink(LAMP, 0.8 * (1 - t), 0.8); } // 水
      g.globalAlpha = 0.35 + 0.65 * b; at(176, 186, 0, () => { g.beginPath(); g.moveTo(-5, -44); g.lineTo(5, -44); g.lineTo(4, -34); g.bezierCurveTo(20, -26, 16, -4, 7, 0); g.lineTo(-7, 0); g.bezierCurveTo(-16, -4, -20, -26, -4, -34); g.closePath(); fill('#3a3222'); ink(GOLD, 1, 1.3); for (const y of [-24, -20, -10]) seg(-13, y, 13, y, GOLD, 0.6, 0.8); ell(0, -47, 5, 3); fill('#22304f'); ink(GOLD, 1, 1); }); if (b > 0.3) for (let n = 0; n < 4; n++) { const t = (now * 0.45 + n / 4) % 1; ell(190 + n * 3, 150 + t * 30, 1.8, 2.6); fill(`rgba(${GOLD},${b * Math.sin(Math.PI * t)})`); } // 油
      g.globalAlpha = 0.25 + 0.75 * c; for (let n = 0; n < 4; n++) { const y = 186 - n * 8, w = 33 - n * 1.5; g.beginPath(); g.moveTo(240 - w, y); g.lineTo(240 + w - 4, y); g.quadraticCurveTo(240 + w + 3, y - 4, 240 + w - 4, y - 8); g.lineTo(240 - w, y - 8); g.closePath(); fill(n % 2 ? '#4a4070' : '#3d3558'); ink(GOLD, 1, 1.2); } for (let n = 0; n < 9; n++) { path([[213 + n * 6, 159], [216 + n * 6, 155.5], [219 + n * 6, 159]]); ink(GOLD, 0.8, 0.8); } g.globalAlpha = 1; // 外衣，叠好放着
      ruth(150, 214, 1, 4.6 + c); naomi(124, 214);
    },
    plan({ s, now }) {
      // 婆婆的吩咐：想好的一步一步，用虚线画，还没有发生
      K.sky(1); moon(330, 40, 1, 0); hills(176, L, R, 0.8); ground(188); floor(); pile(262, 220, 110, 42, 0.6); ring(190, 214, 8, BOAZ, 0.8, 1.2); ring(190, 214, 13, BOAZ, 0.35, 0.8); const t = ramp(s, 0.4, 3.4); dots(-6, 206, 144, 218, t, GOLD, 20); if (t > 0.95) { ring(150, 220, 7, GOLD, 0.9, 1.2); ring(150, 220, 12, GOLD, 0.4, 0.8); } naomi(-22 + 40, 200, 0.9); ruth(36, 202, 0.9);
    },
    down({ s, now }) {
      K.sky(1); moon(326, 38, 1, 0); hills(150, L, R, 0.9); at(96, 132, 0, () => { g.scale(0.9, 0.9); town(0.7, now); });
      // 从城里的坡上往下走到场上
      g.beginPath(); g.moveTo(L, 122); g.quadraticCurveTo(40, 126, 130, 134); g.quadraticCurveTo(230, 146, 286, 206); g.quadraticCurveTo(330, 214, R, 212); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#111b36'); ink(PALE, 0.9, 1.3); for (let n = 1; n < 13; n++) { g.beginPath(); g.moveTo(L, 122 + n * 10); g.quadraticCurveTo(40, 126 + n * 10, 130, 134 + n * 10); g.quadraticCurveTo(230, 146 + n * 10, 286, 206 + n * 8); g.quadraticCurveTo(330, 214 + n * 8, R, 212 + n * 8); ink(PALE, 0.15, 0.6); }
      ell(356, 226, 70, 13); fill('#1c2440'); ink(GOLD, 0.85, 1.1); pile(368, 228, 60, 26); const P = (k) => [lerp(104, 312, k) + Math.sin(k * 7) * 12, lerp(140, 222, k * k * 0.5 + k * 0.5)], t = ramp(s, 0.2, 4.6); for (let n = 0; n < 24 * t; n++) { const [x, y] = P(n / 24); ell(x, y + (n % 2) * 4 + 5, 2.5, 1.4); fill(`rgba(${GOLD},0.75)`); } ruth(...P(t)); boaz(346, 220, 0.8, 4);
    },
    cloak({ s, now }) {
      K.sky(1); ground(230); const t = ramp(s, 0.8, 4.4), sw = Math.sin(now * 0.9) * 2;
      // 一角大布，从波阿斯那边展开，盖到路得头上
      const X = (k) => lerp(286, lerp(262, 96, t), k), top = (k) => 74 + Math.sin(k * Math.PI) * -26 * t + k * 34 * t + sw * k, low = (k) => 210 - Math.sin(k * 5 + now * 0.8) * 5 - k * 26;
      ruth(152, 172, 1, 6); const a = [], b = []; for (let k = 0; k <= 1.001; k += 0.05) { a.push([X(k), top(k)]); b.unshift([X(k) + 6 * (1 - k), low(k)]); } path([...a, ...b]); g.closePath(); fill('rgba(92,58,52,0.62)'); ink(BOAZ, 1, 1.8);
      for (let n = 1; n < 12; n++) { const q = n / 12, pts = []; for (let k = 0; k <= 1.001; k += 0.05) pts.push([X(k), lerp(top(k), low(k), q) + Math.sin(k * 6 + n) * 2]); path(pts); ink(BOAZ, 0.3, 0.7); } for (let n = 1; n < 9; n++) seg(X(n / 9), top(n / 9), X(n / 9) + 3, low(n / 9), BOAZ, 0.25, 0.7); for (let n = 0; n < 15; n++) { const k = n / 14, y = lerp(top(1), low(1), k); seg(X(1), y, X(1) - 7, y + 3 + sw * 0.4, GOLD, 0.95, 1.1); } // 穗子
      boaz(296, 196, 1, 6.4); ruth(152, 172, 0.75, 4.6); for (let n = 0; n < 3; n++) ring(152, 172, 12 + n * 7, GOLD, t * (0.7 - n * 0.2), 1.1);
    },
    nearer({ s, now }) {
      // 三个人的远近：她在中间，另一个人那一圈更近
      K.sky(1); hills(214, L, R, 0.6); ground(224); const x = 150, y = 150, t = ramp(s, 0.6, 2.2), u = ramp(s, 2.4, 4.2); for (let n = 1; n < 6; n++) { ell(x, y, n * 36, n * 20); ink(PALE, 0.42 - n * 0.05, 0.9); }
      ruth(x, y, 1, 5); boaz(x + 144, y, 1, 5.6); dots(x + 10, y, x + 134, y, t, BOAZ, 26); light(x - 72, y, 4.8, KIN, u); dots(x - 10, y, x - 64, y, u, KIN, 14); for (let n = 0; n < 3; n++) ring(x - 72, y, 11 + n * 7, KIN, u * (0.75 - n * 0.2), 1.1);
    },
    six({ s, now }) {
      day(0.42); hills(150, L, R, 0.7); ground(196); pile(330, 200, 90, 42); 
      // 披肩兜着，六份大麦一份一份倒进来
      const d = 10 + ramp(s, 0.6, 5.6) * 20; for (const e of [-1, 1]) { g.beginPath(); g.moveTo(186 + e * 82, 150); g.quadraticCurveTo(186 + e * 60, 176, 186 + e * 34, 184 + d * 0.8); ink(GOLD, 0.7, 1); } g.beginPath(); g.moveTo(104, 150); g.quadraticCurveTo(186, 160, 268, 150); g.quadraticCurveTo(250, 214 + d, 186, 218 + d); g.quadraticCurveTo(122, 214 + d, 104, 150); g.closePath(); fill('#3d3558'); ink(GOLD, 1, 1.6);
      g.save(); g.clip(); for (let n = 0; n < 6; n++) { const t = cl((s - 0.4 - n * 0.9) / 0.7); if (t <= 0) continue; const x = 134 + n * 21; pile(x, 196 + (n % 2) * 9 + d * 0.35, 38, 24 * t); } g.restore(); for (let n = 1; n < 9; n++) { g.beginPath(); g.moveTo(104 + n * 2 + 6, 156 + n * 6); g.quadraticCurveTo(186, 172 + n * 7 + d * 0.5, 266 - n * 2 - 4, 156 + n * 6); ink(GOLD, 0.14, 0.7); }
      for (let n = 0; n < 6; n++) { const k = (s - 0.1 - n * 0.9) / 0.9; if (k > 0 && k < 1) for (let q = 0; q < 18; q++) { const f = cl(k * 1.5 - q * 0.03); ell(134 + n * 21 + Math.sin(q * 2.3) * 8, lerp(96, 184, f * f), 1.7, 1.1); fill(`rgba(${GRAIN},0.95)`); } const on = s > 0.8 + n * 0.9; ell(134 + n * 21, 62, 5, 5); ink(GOLD, on ? 1 : 0.35, 1.2); if (on) { ell(134 + n * 21, 62, 5, 5); fill(`rgba(${GOLD},0.9)`); } }
      ruth(86, 152, 1, 4.8); boaz(288, 148, 1, 5.4);
    },
    wait({ s, now }) {
      day(0.62); sun(338, 70, ramp(s, 0.4, 3), now); hills(170, L, R, 0.8); at(252, 192, 0, () => { g.scale(1.1, 1.1); town(0.4, now); }); ground(196);
      g.beginPath(); g.rect(10, 142, 84, 58); fill('#17223f'); ink(PALE, 0.95, 1.3); seg(4, 142, 100, 142, PALE, 1, 2.4); for (let y = 149; y < 198; y += 7) seg(12, y, 92, y, PALE, 0.14, 0.5); g.beginPath(); g.rect(42, 166, 20, 34); fill(`rgba(${GOLD},0.5)`); ink(GOLD, 0.95, 1.1); naomi(40, 212); ruth(58, 213); pile(86, 214, 30, 11);
      const t = ramp(s, 0.6, 5.2), x = lerp(120, 250, t); steps(104, x, 224, BOAZ); boaz(x, 212 - t * 5, 1, 5); // 他一早就进城去办这件事
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
