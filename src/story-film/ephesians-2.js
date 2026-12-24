// 《以弗所书》第 2 章的画面：灭了的光重新点着；礼物；远处的人走近；圣殿里隔开外族人的墙拆掉；房角石和一起盖起来的殿。
// 光色照第 1 章。这一章有两种人：读信的外族人 蓝白，犹太人 淡紫 JEW；合在一起以后都是暖金。死 = 光熄成空圈。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, FAIR, RED, scatter } from './philippians-1.js';
import { WARM, ephProps } from './ephesians-1.js';

export const JEW = '206,176,240';

export const BEATS = [
  { at: '自己的过犯和罪', set: 'valley', dur: 6.5, p: {} },
  { at: '这个世界的潮流', set: 'current', dur: 7.5, p: {} },
  { at: '我们从前也都活在他们当中', set: 'crave', dur: 7.5, p: {} },
  { at: '在我们因过犯还是死的时候', set: 'valley', dur: 8, p: { live: 1 } },
  { at: '一同坐在天上', set: 'seat', dur: 7.5, p: {} },
  { at: '在将来的世代里', set: 'ages', dur: 8, p: {} },
  { at: '而是上帝的礼物', set: 'gift', dur: 7.5, p: {} },
  { at: '免得有人夸口', set: 'ladder', dur: 8, p: {} },
  { at: '他所造的作品', set: 'potter', dur: 8, p: {} },
  { at: '没受割礼的', set: 'mark', dur: 7, p: {} },
  { at: '被排除在以色列国民之外', set: 'city', dur: 7, p: {} },
  { at: '已经被带到近处', set: 'city', dur: 8, p: { near: 1 } },
  { at: '外族人不许越过', set: 'wall', dur: 7, p: {} },
  { at: '拆毁了中间隔开的墙', set: 'wall', dur: 8, p: { down: 1 } },
  { at: '一条条诫命和规条', set: 'rules', dur: 7.5, p: {} },
  { at: '把这两种人造成一个新人', set: 'one', dur: 8, p: {} },
  { at: '在十字架上杀死了', set: 'cross', dur: 8, p: {} },
  { at: '把和平的福音', set: 'peace', dur: 7.5, p: {} },
  { at: '得以进到父面前', set: 'access', dur: 7.5, p: {} },
  { at: '你们不再是外人和寄居的', set: 'home', dur: 7.5, p: {} },
  { at: '基督耶稣自己是房角石', set: 'build', dur: 7.5, p: { b: 0.2 } },
  { at: '整座建筑连接得合适', set: 'build', dur: 8, p: { b: 1 } },
  { at: '成为上帝在灵里居住的地方', set: 'build', dur: 8, p: { b: 1, dwell: 1 } },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), valley: { live: 0 }, city: { near: 0 }, wall: { down: 0 }, build: { b: 0, dwell: 0 } };

const DEAD = scatter(24, -30, 430, 192, 256, 71, 34), DRIFT = Array.from({ length: 15 }, (_, n) => (n * 0.618) % 1);
/** 殿的石头：[x, y, 宽, 高]，从下往上一层一层，中间留出门；第 0 块是房角石 */
const STONES = (() => { const out = []; for (let r = 0; r < 7; r++) { const y = 226 - r * 20, runs = r < 5 ? [[78, 176], [224, 322]] : [[78, 322]]; for (const [a, b] of runs) for (let x = a, m = 0; x < b - 2; m++) { const w = Math.min(b - x, (r + m) % 2 ? 33 : 49); out.push([x, y, w, 20]); x += w; } } return out; })();

const sets = (K0) => {
  const K = ephProps(K0), { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, dawn, haze, ground, scene, fade, poly, box, lamp, loaf, bowl, coins, table, glory, rays, feet, flow, bank, tileHouse, room, turn, cross, far, step } = K;
  const two = (x, y, r, c, k, a = 1) => { if (k > 0.02) haze(x, y, r * 6, 0.45 * k * a); light(x, y, r, c, (1 - k) * a); light(x, y, r * 1.08, WARM, k * a); };
  /** 耶路撒冷的圣殿：平顶、方门、四根半柱 */
  const temple = (x, y, z, glow, a = 1) => at(x, y, 0, () => { g.scale(z, z); fade(a, () => { if (glow > 0.02) haze(0, -44, 130, 0.7 * glow); for (let n = 0; n < 4; n++) box(-84 + n * 5, -4 - n * 4, 168 - n * 10, 4, '#2a3966', LAMP, 0.8, 0.9); box(-64, -92, 128, 76, '#2a3763', LAMP, 1, 1.5); box(-70, -100, 140, 9, '#33416b', GOLD, 1, 1.3); seg(-66, -96, 66, -96, GOLD, 0.5, 0.9); for (const c of [-50, -28, 28, 50]) { box(c - 4, -84, 8, 68, '#3a4a7a', LAMP, 0.9, 1); seg(c, -80, c, -18, LAMP, 0.35, 0.8); box(c - 6, -88, 12, 5, '#4a5b8e', GOLD, 0.9, 1); } box(-15, -74, 30, 58, '#0b1022', GOLD, 1, 1.6); if (glow > 0.02) { g.fillStyle = `rgba(255,220,150,${0.9 * glow})`; g.fillRect(-14, -73, 28, 57); } }); });
  return {
    valley({ s, now, p, B }) {
      const H = 178, k = B.p.live ? ramp(s, 0.4, 3) : 0; sky(0.35 + 0.6 * p.live); hills(H, L, R, 0.8); ground(H, 0.4); poly([[L, H + 4], [L, 60], [-60, 80], [30, 120], [84, 178], [70, H + 6]], '#121b36', PALE, 0.5, 1.2); poly([[R, H + 4], [R, 56], [470, 78], [372, 118], [318, 178], [330, H + 6]], '#121b36', PALE, 0.5, 1.2);
      // 一谷的灯都熄了，只剩空圈和一缕烟；后来光进来，一盏一盏重新着了
      const y = lerp(-60, 142, k); if (B.p.live) { haze(200, y, 210, 0.9 * k); rays(200, y, 24, 50, now, k); glory(200, y, 14, now, k); }
      DEAD.forEach(([x, Y], n) => { const w = 2.4 + Math.hypot(x - 200, Y - 200) / 60, q = B.p.live ? ramp(s, w, w + 1.2) : 0, out = B.p.live ? 0 : 1 - ramp(s, 0.4 + (n % 7) * 0.4, 1.6 + (n % 7) * 0.4); light(x, Y, 5.4, LAMP, out * 0.8); ring(x, Y, 5.4, PALE, 0.75 * (1 - q) * (1 - out), 1.3); if (q < 0.5 && out < 0.5) for (let m = 0; m < 3; m++) { const t = (now * 0.14 + m / 3 + n * 0.21) % 1; ell(x + Math.sin(t * 5 + n) * 3, Y - 7 - t * 22, 1.2 + t * 1.6, 1 + t); fill(`rgba(${PALE},${0.28 * (1 - t)})`); } turn(x, Y, 5.6, 1, q); });
    },
    current({ s, now }) {
      sky(0.5); hills(120, L, R, 0.6); ground(122, 0.3); const f = (t, e = 0) => [lerp(-60, 460, t), lerp(150, 232, t) + Math.sin(t * 7) * 18 + e * lerp(16, 34, t)]; // 一条黑沉沉的河，把人一个个往下冲；上头是暗红的烟
      const A = [], C = []; for (let n = -30; n <= 74; n++) { A.push(f(n / 40, -1)); C.push(f(n / 40, 1)); } path([...A, ...C.slice().reverse()]); g.closePath(); fill('#0a1226'); path(A); ink(PALE, 0.8, 1.4); path(C); ink(PALE, 0.8, 1.4); for (let m = 0; m < 34; m++) { const t = ((now * 0.12 + m * 0.381) % 1) * 1.3 - 0.15, e = ((m * 0.618) % 1) * 1.6 - 0.8, P = []; for (let q = 0; q < 6; q++) P.push(f(t + q * 0.012, e)); path(P); ink(PALE, 0.5, 1.2); }
      for (let n = 0; n < 13; n++) { const x = -160 + n * 62 + Math.sin(now * 0.4 + n) * 14; haze(x, 46 + (n % 3) * 18, 74, 0.55, RED); } for (let n = 0; n < 14; n++) { const P = [], o = ((now * 40 + n * 53) % 760) - 180; for (let q = 0; q < 16; q++) P.push([o + q * 8, 34 + (n % 5) * 17 + q * 2 + Math.sin(q * 0.5 + n) * 5]); path(P); ink(RED, 0.55, 1.6); }
      const go = ramp(s, 0.6, 7); DRIFT.forEach((b, n) => { const t = lerp(0.02 + n * 0.034, 0.46 + n * 0.035, go), [x, y] = f(t, b * 1.3 - 0.65); light(x, y + Math.sin(now * 2 + n) * 1.5, 5.4, LAMP, lerp(1, 0.5, go)); });
    },
    crave({ s, now }) {
      const H = 226, k = ramp(s, 0.4, 3.6), d = ramp(s, 2.6, 6.4); scene(H, 0.6, 0.4); for (let n = 0; n < 8; n++) haze(-150 + n * 100, lerp(10, 62, d), 110, 0.35 + 0.4 * d, RED); bank(lerp(-34, 34, d), 34, now, { c: RED, f: '#2a1424' }); bank(lerp(-60, 8, d), 30, now, { c: RED, f: '#20101e', ph: 2 });
      // 摆满吃喝和钱的长桌，所有的人都往那里挤；头上暗红的云越压越低
      table(200, 190, 270, 42); bowl(90, 187, 19, '150,60,110'); jar(124, 188, 40, 1); bowl(166, 187, 24, '214,120,70'); K.grapes(212, 168, 1); K.grapes(226, 170, 1); loaf(256, 188, 1.6); coins(288, 184, 5); coins(303, 184, 3); jar(328, 188, 30, 1);
      [[-40, 226, JEW], [-10, 244, LAMP], [20, 230, LAMP], [40, 250, JEW], [-60, 240, LAMP], [430, 228, LAMP], [450, 246, JEW], [380, 234, LAMP], [410, 240, LAMP], [370, 254, LAMP]].forEach(([x, y, c], n) => light(lerp(x, 80 + n * 26 + (n % 2) * 5, k), lerp(y, 240 + ((n * 7) % 3) * 9, k) - step(now + n, k > 0 && k < 1), 6, c, 1));
    },
    seat({ s, now }) {
      sky(1); const k = ramp(s, 0.6, 5); fade(1 - k, () => { hills(250, L, R, 1); ground(250, 0.5); }); haze(200, 80, 220, 0.6 + 0.35 * k); glory(200, 72, 17, now); rays(200, 72, 26, 52, now, 0.4 + 0.6 * k); // 从地上一起升上来，在云上围着那光坐下
      bank(226 + 90 * (1 - k), 24, now, { c: FAIR, f: '#26335c', down: -1 }); bank(252 + 90 * (1 - k), 24, now, { c: FAIR, f: '#1f2a4e', down: -1, ph: 2 });
      for (let n = 0; n < 11; n++) { const a = lerp(2.86, 0.28, n / 10), X = 200 + Math.cos(a) * 150, Y = 104 + Math.sin(a) * 76, q = ease(cl((s - 0.6 - (n % 4) * 0.35) / 3.6)); if (q > 0.9) fade((q - 0.9) * 10, () => { box(X - 13, Y + 8, 26, 7, '#4a4a78', FAIR, 0.95, 1.2); for (const e of [-9, 9]) seg(X + e, Y + 15, X + e, Y + 22, FAIR, 0.9, 2); }); turn(lerp(60 + n * 28, X, q), lerp(262, Y, q), 6.6, q); }
    },
    ages({ s, now }) {
      sky(1); const k = ramp(s, 0.4, 7); haze(200, 40, 200, 0.5); // 一重一重的山，从近到远，每一重都有新的灯亮起来；同一道光往远处流
      const ROW = [[108, 0.35], [128, 0.5], [152, 0.68], [182, 0.86], [218, 1.1]]; ROW.forEach(([y, z], m) => { const i = 4 - m, q = ramp(k, i * 0.19, i * 0.19 + 0.2), top = (x) => y - Math.sin((x * 0.014) / z + m * 2.1) * 12 * z - Math.sin((x * 0.031) / z + m) * 5 * z, P = []; for (let x = L; x <= R; x += 10) P.push([x, top(x)]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(['#1d2a52', '#1a264a', '#172242', '#141e3a', '#111a33'][m]); path(P); ink(q > 0.5 ? GOLD : PALE, 0.4 + 0.5 * q, 1.3); for (let n = 0; n < 60; n++) { const x = L + 30 + n * 60 * z + (n % 3) * 14 * z; if (x > R) break; const Y = top(x) + 12 * z; if (n % 3 === 0) tileHouse(x, Y + 6 * z, 30 * z, 22 * z, q); else turn(x, Y + 4 * z, 5 * z, q); } });
      const f = (t) => [200 + Math.sin(t * 8) * lerp(60, 14, t), lerp(282, 96, t)], P = []; for (let n = 0; n <= 50 * k; n++) P.push(f(n / 50)); if (P.length > 1) { path(P); ink(GOLD, 0.25, 12); path(P); ink('255,226,158', 0.9, 2.6); } flow(f, now, { k, n: 12, sp: 0.16, c: '255,248,224' });
    },
    gift({ s, now }) {
      const H = 230, k = ramp(s, 0.4, 3.6), j = ramp(s, 3.4, 5.2); scene(H, 0.8, 0.4); K.house(-70, H, 90, 60, 0.3); K.house(470, H, 90, 60, 0.3); room(200, H, 260, 148, { now, hang: false }); haze(200, 70, 140, 0.8 * (1 - 0.6 * j)); haze(200, 170, 150, 0.8 * j, '244,190,110'); table(200, 200, 110, 30); // 一张空桌子，一盏点着的灯从上面给下来
      flow((t) => [200 + Math.sin(t * 9) * 5, lerp(-60, 170, t)], now, { k: ramp(s, 0, 2), n: 12, sp: 0.3, a: 1 - 0.8 * j }); lamp(206, lerp(90, 197, k), 1.6, now, 1); [[100, 216], [126, 224], [276, 223], [302, 215]].forEach(([x, y]) => turn(x, y, 6.6, j)); far(now);
    },
    ladder({ s, now }) {
      const H = 234, d = ramp(s, 3.4, 6); scene(H, 0.8, 0.5); const y = lerp(-6, 196, d); haze(200, y, 150, 0.9); // 几架梯子搭了又搭，够不着上面的光；光自己下到地上来
      [[52, 118, 0], [116, 150, 0.5], [292, 134, 0.9], [354, 100, 0.3]].forEach(([x, h, w], n) => { const k = ramp(s, 0.2 + w, 2.4 + w), len = Math.max(1, h * k), top = H + 4 - len, tilt = (n < 2 ? 12 : -12) * k; for (const e of [-9, 9]) seg(x + e, H + 4, x + e * 0.85 + tilt, top, CLAY, 1, 2.6); for (let m = 1; m * 13 < len; m++) { const t = (m * 13) / len; seg(lerp(x - 9, x - 7.6 + tilt, t), H + 4 - m * 13, lerp(x + 9, x + 7.6 + tilt, t), H + 4 - m * 13, CLAY, 0.95, 2); } const q = ramp(s, 3.6 + n * 0.2, 5.6 + n * 0.2), up = cl((s - 0.4 - w) / 2.6) * 0.8; turn(lerp(x + 17 + tilt * up, 200 + [-66, -34, 34, 66][n], q), lerp(lerp(H, top, up), 222 + (n % 2) * 13, q), 6.4, ramp(s, 5, 6.4)); });
      rays(200, y, 20, 40, now, 0.6 + 0.4 * d); glory(200, y, 13, now);
    },
    potter({ s, now }) {
      const H = 218, k = ramp(s, 0.4, 4.6), j = ramp(s, 4.8, 6.8); scene(H, 0.6, 0.3); haze(200, 126, 190, 0.5 + 0.4 * j); // 转盘上一团泥，慢慢拉高，成了一只瓶；瓶里亮起光
      box(188, 188, 24, 44, '#4a3428', CLAY, 1, 1.4); ell(200, 232, 52, 11); fill('#3a2c2a'); ink(CLAY, 1, 1.5); ell(200, 186, 64, 14); fill('#5a4030'); ink(CLAY, 1, 1.7); for (let n = 0; n < 5; n++) { const a = now * (k < 1 ? 2.6 : 0.5) + n * 1.257; seg(200 + Math.cos(a) * 34, 186 + Math.sin(a) * 7, 200 + Math.cos(a) * 60, 186 + Math.sin(a) * 13, CLAY, 0.6, 1.2); }
      const h = lerp(26, 106, k), b = lerp(42, 36, k), nk = lerp(34, 13, k), lp = lerp(30, 20, k), Y = 184; g.save(); g.beginPath(); g.moveTo(180, Y); g.bezierCurveTo(200 - b * 1.4, Y - h * 0.25, 200 - b * 1.2, Y - h * 0.66, 200 - nk, Y - h * 0.8); g.quadraticCurveTo(200 - nk, Y - h * 0.92, 200 - lp, Y - h); g.lineTo(200 + lp, Y - h); g.quadraticCurveTo(200 + nk, Y - h * 0.92, 200 + nk, Y - h * 0.8); g.bezierCurveTo(200 + b * 1.2, Y - h * 0.66, 200 + b * 1.4, Y - h * 0.25, 220, Y); g.closePath(); fill('#80563a'); ink(FAIR, 1, 1.7); g.clip(); for (let n = 1; n < 12; n++) { ell(200, Y - (h * n) / 12, 60, 5, 0, 0.1, 3.04); ink(CLAY, 0.35, 0.9); } if (j > 0) haze(200, Y - h * 0.5, 80, j); g.restore(); ell(200, Y - h, lp, lp * 0.24); fill(j > 0.4 ? 'rgba(255,232,170,1)' : '#241815'); ink(FAIR, 1, 1.4);
      flow((t) => [200 + Math.sin(t * 8) * 8 * t, lerp(74, -60, t)], now, { k: j, n: 7, sp: 0.2 }); jar(86, H + 20, 50, 0.9); jar(52, H + 26, 38, 0.8); jar(322, H + 22, 54, 0.9); jar(358, H + 26, 36, 0.8); bowl(292, H + 30, 18, null); jar(-40, H + 20, 48, 0.7); jar(470, H + 20, 48, 0.7);
    },
    mark({ s, now }) {
      const H = 210, k = ramp(s, 0.6, 4); scene(H, 0.7, 0.4); haze(200, 146, 110, 0.5, '244,176,96'); table(200, 172, 170, 42); // 小石刀、叠好的布，摆在两群人中间；两群人各退到一边
      poly([[128, 169], [128, 157], [186, 157], [186, 169]], '#7a7890', FAIR, 1, 1.4); poly([[134, 168], [178, 168], [176, 204], [165, 201], [152, 205], [136, 201]], '#6a6880', FAIR, 1, 1.4); for (const x of [145, 157, 168]) seg(x, 172, x - 1, 200, FAIR, 0.4, 1); for (let n = 0; n < 10; n++) seg(138 + n * 4.2, 203 + (n % 2), 138 + n * 4.2, 209 + (n % 2), FAIR, 0.8, 1); seg(128, 163, 186, 163, FAIR, 0.5, 1); // 叠好的布，一角垂下来带穗子
      at(240, 160, -0.08, () => { poly([[-34, -5], [-6, -6], [-6, 6], [-34, 5]], '#5a4030', CLAY, 1, 1.4); for (let n = 0; n < 6; n++) seg(-31 + n * 4.6, -6, -28 + n * 4.6, 6, CLAY, 0.9, 1.4); poly([[-7, -9], [12, -13], [30, -9], [46, 1], [28, 7], [6, 9], [-7, 7]], '#6b789c', LAMP, 1, 1.6); path([[-4, -1], [14, -3], [45, 1]]); ink(LAMP, 0.7, 1); for (const q of [2, 12, 22, 32]) { seg(q, -10 + q * 0.12, q + 4, -3, LAMP, 0.6, 1); seg(q + 4, -2, q, 7 - q * 0.05, LAMP, 0.45, 1); } });
      [[-1, JEW], [1, LAMP]].forEach(([e, c]) => [[60, 0], [84, 14], [106, 2], [130, 16], [150, 4], [96, 26]].forEach(([d, y], n) => light(200 + e * lerp(d * 0.55, d + 26, k), 226 + y - step(now + n, k > 0 && k < 1), 6, c, 1)));
    },
    city({ s, now, p, B }) {
      const H = 196, n1 = p.near; sky(0.8); hills(H, L, R, 0.7); ground(H, 0.5); haze(330, 130, 170, 0.5); poly([[210, H + 6], [240, 150], [300, 126], [380, 120], [470, 136], [R, 140], [R, H + 6]], '#1b2747', PALE, 0.6, 1); temple(330, 126, 0.72, 1); for (const [x, y, w, h] of [[256, 164, 32, 26], [292, 156, 32, 24], [376, 158, 38, 28], [416, 160, 36, 30], [470, 158, 40, 30], [540, 160, 44, 34], [620, 160, 44, 34]]) K.house(x, y, w, h, 1);
      // 亮着的城，门关着；远处黑地里几个人。后来有光铺到他们脚下，把他们带到门口，门开了
      box(228, 150, R - 228, 52, '#26335a', LAMP, 1, 1.5); g.beginPath(); for (let r = 1; r < 5; r++) { g.moveTo(228, 150 + r * 10); g.lineTo(R, 150 + r * 10); } for (let n = 0; n < 44; n++) { g.moveTo(236 + n * 14, 150 + (n % 4) * 10); g.lineTo(236 + n * 14, 160 + (n % 4) * 10); } ink(LAMP, 0.24, 0.9); for (let n = 0; n < 34; n++) box(230 + n * 18, 143, 10, 8, '#26335a', LAMP, 0.9, 1); for (const x of [220, 306, 420]) box(x, 134, 26, 68, '#2d3c6a', LAMP, 1, 1.4); K.door(276, 202, 30, 44, { open: 0.9 * n1, glow: 0.15 + 0.85 * n1 });
      const k = B.p.near ? ramp(s, 0.4, 2.6) : 0, f = (t) => [lerp(22, 274, t) + Math.sin(t * 6) * 6, lerp(252, 208, t)]; if (k > 0) { const P = []; for (let n = 0; n <= 40 * k; n++) P.push(f(n / 40)); if (P.length > 1) { path(P); ink(GOLD, 0.25, 16); path(P); ink(GOLD, 0.95, 2.4); } flow(f, now, { k, n: 9, sp: 0.2 }); }
      const away = B.p.near ? 1 : ramp(s, 1.2, 6); [[24, 236], [52, 250], [78, 234], [100, 252], [58, 222]].forEach(([x, y], n) => { const q = B.p.near ? ease(cl((s - 1.6 - n * 0.35) / 3)) : 0; two(lerp(lerp(x + 100, x, away), 190 + n * 18, q), lerp(y, 222 + (n % 2) * 10, q) - step(now + n, (q > 0 && q < 1) || (away > 0 && away < 1)), 6, LAMP, q, lerp(1, 0.7, away * (1 - q))); }); if (!B.p.near) feet(200, 112, 240, away, 0.45);
    },
    wall({ s, now, p, B }) {
      const H = 184, d = B.p.down ? s : 0; sky(0.9); hills(H - 20, L, R, 0.5); g.fillStyle = '#17213e'; g.fillRect(L, H - 6, R - L, 500); g.beginPath(); for (let n = 0; n < 6; n++) { g.moveTo(L, H - 6 + n * n * 4.4); g.lineTo(R, H - 6 + n * n * 4.4); } for (let n = -16; n < 17; n++) { g.moveTo(200 + n * 26, H - 6); g.lineTo(200 + n * 60, 310); } ink(PALE, 0.22, 0.9); haze(200, 110, 190, 0.45 + 0.4 * p.down); for (const e of [-1, 1]) { const x = 200 + e * 250; box(x - 130, H - 62, 260, 8, '#2a3966', LAMP, 0.8, 1); for (let n = 0; n < 11; n++) K.column(x - 120 + n * 24, H - 6, 9, 46, 0.8); } temple(200, H, 1.12, 0.6 + 0.4 * p.down);
      const Y = 234, U = 32, j = ramp(d, 3.4, 6.6); // 齐腰高的石栏墙，上面嵌着刻字的石板；一段段倒下来，两边的人走到一处
      [[52, 200], [96, 205], [146, 199], [196, 204], [250, 200], [304, 205], [350, 199]].forEach(([x, y], n) => two(lerp(x, 60 + n * 47, j), lerp(y, 224 + (n % 2) * 10, j) - step(now + n, j > 0 && j < 1), 5.6, JEW, j));
      for (let n = -9; n < 14; n++) { const x = n * 46 + 12, q = ease(cl((d - 0.3 - Math.abs(n - 3.5) * 0.22) / 1.3)); if (q >= 1) { for (const [a, b, w] of [[2, 6, 15], [18, 3, 13], [32, 8, 12]]) fade(1 - 0.5 * j, () => poly([[x + a, Y + b + 6], [x + a + 2, Y + b - 3], [x + a + w * 0.7, Y + b - 5], [x + a + w, Y + b + 1], [x + a + w - 2, Y + b + 7]], '#33416b', LAMP, 0.9, 1.1)); continue; } at(x + 23, Y + 6, 0, () => { g.transform(1, 0, q * 0.9 * (n % 2 ? 1 : -1), 1 - 0.8 * q, 0, 0); box(-23, -U, 46, U, '#33416b', LAMP, 1, 1.4); box(-23, -U - 4, 46, 6, '#43538a', LAMP, 1, 1.2); if (((n % 3) + 3) % 3 === 0) { box(-16, -U + 6, 32, 21, '#5a6696', FAIR, 0.95, 1.1); for (let m = 0; m < 4; m++) for (let u = 0; u < 6; u++) seg(-13 + u * 4.6, -U + 10 + m * 4.4, -10.4 + u * 4.6 - ((m + u) % 2), -U + 10 + m * 4.4, FAIR, 0.8, 1); } else for (const e of [-11, 0, 11]) seg(e, -U + 7, e, -4, LAMP, 0.5, 1.4); }); }
      [[40, 260], [84, 266], [130, 258], [178, 265], [226, 259], [276, 266], [324, 258], [366, 264]].forEach(([x, y], n) => { const t = B.p.down ? 1 : ramp(s, 1.6, 5); two(lerp(x, 82 + n * 38, j), lerp(lerp(312, y, t), 226 + ((n + 1) % 2) * 12, j) - step(now + n, (j > 0 && j < 1) || t < 1), 6, LAMP, j); });
    },
    rules({ s, now }) {
      const H = 224; scene(H, 0.7, 0.4); const k = ramp(s, 1.4, 6); haze(200, 120, 180, 0.7 * k); // 两块刻满条文的石板，字一行行淡下去，光从后面透出来
      for (const e of [-1, 1]) { const x = 200 + e * 66; poly([[x - 56, 206], [x - 58, 70], [x - 50, 60], [x + 47, 57], [x + 57, 68], [x + 56, 206]], `rgb(${Math.round(lerp(44, 120, k))},${Math.round(lerp(57, 98, k))},${Math.round(lerp(99, 78, k))})`, k > 0.5 ? GOLD : LAMP, 1, 1.9); for (let r = 0; r < 10; r++) { const a = 1 - 0.88 * ramp(s, 1 + r * 0.4, 2.4 + r * 0.4); let u = x - 45, m = r * 7 + (e > 0 ? 3 : 0); while (u < x + 40) { const w = 4 + ((m * 0.618) % 1) * 8; seg(u, 76 + r * 12.8, u + w, 76 + r * 12.8 + ((m % 3) - 1) * 0.8, FAIR, a, 1.6); if (m % 3) seg(u + (m % 2) * w, 76 + r * 12.8, u + (m % 2) * w - 1, 82 + r * 12.8, FAIR, a, 1.5); u += w + 3.4; m++; } } } box(66, 206, 268, 12, '#2d3c6a', LAMP, 1, 1.4); box(56, 218, 288, 10, '#26335a', LAMP, 1, 1.4);
      const j = ramp(s, 3.6, 6.6); [[34, JEW], [58, JEW], [86, JEW], [314, LAMP], [340, LAMP], [366, LAMP]].forEach(([x, c], n) => two(lerp(x, 200 + (n - 2.5) * 36, j), 246 + (n % 2) * 7 - step(now + n, j > 0 && j < 1), 6.4, c, 0.8 * j)); far(now, 0.4);
    },
    one({ s, now }) {
      const k = ramp(s, 0.8, 5), j = ramp(s, 4.2, 6.6), H = 236; scene(H, 0.7, 0.4); haze(200, 130, 60 + 150 * j, 0.95 * j); // 两股不同颜色的光，绕到一处，成了一盏
      for (const [e, c] of [[-1, JEW], [1, LAMP]]) for (let n = 0; n < 22; n++) { const t = ease(cl(k * 1.35 - ((n * 0.618) % 1) * 0.35)), r0 = 16 + Math.sqrt(n) * 10, x0 = e * 118 + Math.cos(n * 2.4) * r0, y0 = Math.sin(n * 2.4) * r0, a = t * 3.4, m = 1 - t, X = (x0 * Math.cos(a) - y0 * Math.sin(a)) * m, Y = (x0 * Math.sin(a) + y0 * Math.cos(a)) * m * 0.8; light(200 + X, 130 + Y, 4.4, c, (1 - ramp(t, 0.94, 1)) * 0.95); }
      if (j > 0) { rays(200, 130, 30, 62, now, j); light(200, 130, 22 * j, WARM, j); }
    },
    cross({ s, now }) {
      const H = 232, k = ramp(s, 0.6, 3), out = ramp(s, 2.4, 4.2), j = ramp(s, 4, 6.8); scene(H, 0.8, 0.5); poly([[90, H + 2], [140, H - 18], [200, H - 26], [260, H - 18], [310, H + 2]], '#1a2647', PALE, 0.85, 1.3); cross(200, H - 22, 158, { lit: 0.25 + 0.75 * k, now });
      // 两边人中间烧着的红火熄了，他们走到十字架底下
      for (let n = 0; n < 5; n++) for (const e of [-1, 1]) { const x = 200 + e * (62 + ((n * 13) % 24)), y = 196 + n * 11; haze(x, y, 34, 0.7 * (1 - out), RED); K.flame(x, y + 10, 26 * (1 - out) + 0.6, 6, now * 6 + n, '226,104,80', 1 - out); K.flame(x, y + 10, 13 * (1 - out) + 0.4, 3, now * 6 + n, '250,190,110', 1 - out); if (out > 0.5) { const t = (now * 0.2 + n / 5) % 1; ell(x + Math.sin(t * 6) * 4, y - t * 40, 2 + t * 3, 1.5 + t * 2); fill(`rgba(${PALE},${0.3 * (1 - t)})`); } }
      [[-1, JEW], [1, LAMP]].forEach(([e, c]) => [[170, 236], [146, 248], [122, 238], [184, 254], [112, 254]].forEach(([d, y], n) => two(200 + e * lerp(d, 22 + n * 22, j), y + 4 * j - step(now + n, j > 0 && j < 1), 6.2, c, j)));
    },
    peace({ s, now }) {
      sky(1); hills(120, L, R, 0.8); ground(122, 0.4); const k = ramp(s, 0.8, 4), f = (t) => [lerp(200, 66, t), lerp(168, 162, t) + Math.sin(Math.PI * t) * 9], h = (t) => [lerp(200, 318, t), lerp(168, 240, t) + Math.sin(Math.PI * t) * 20], e = ramp(s, 0, 1.6);
      // 一处近，一处远；同一个消息两边都到了，两边的灯都亮
      [[30, 146, 26, 18], [58, 142, 28, 20], [90, 148, 28, 19], [-60, 150, 30, 20]].forEach(([x, y, w, q]) => tileHouse(x, y, w, q, ramp(s, 3, 5))); [[290, 214, 66, 48], [366, 222, 70, 52], [470, 214, 70, 52]].forEach(([x, y, w, q]) => K.house(x, y, w, q, ramp(s, 3, 5))); for (const F of [f, h]) { const P = []; for (let n = 0; n <= 30 * k; n++) P.push(F(n / 30)); if (P.length > 1) { path(P); ink(GOLD, 0.25, 9); path(P); ink('255,226,158', 0.9, 1.8); } flow(F, now, { k, n: 8, sp: 0.22 }); } haze(200, 168, 110, 0.85 * e); rays(200, 168, 18, 34, now, e); glory(200, 168, 12, now, e);
      [[26, 158], [50, 162], [76, 157], [98, 163]].forEach(([x, y], n) => two(x, y, 4, LAMP, ramp(s, 3 + n * 0.2, 5 + n * 0.2))); [[270, 238], [304, 248], [334, 238], [366, 250]].forEach(([x, y], n) => two(x, y, 6.4, JEW, ramp(s, 3 + n * 0.2, 5 + n * 0.2)));
    },
    access({ s, now }) {
      const H = 150, k = ramp(s, 0.4, 6); sky(1); hills(H, L, R, 0.8); ground(H, 0.4); haze(200, 96, 190, 0.9); box(146, 40, 108, 112, '#26335a', GOLD, 1, 2); g.beginPath(); for (let n = 1; n < 6; n++) for (const e of [0, 92]) { g.moveTo(146 + e, 40 + n * 19); g.lineTo(162 + e, 40 + n * 19); } ink(GOLD, 0.5, 1); box(138, 30, 124, 12, '#33416b', GOLD, 1, 1.6); box(162, 56, 76, 96, '#d8a95a', GOLD, 1, 1.6); haze(200, 104, 90, 1);
      for (let n = 0; n < 4; n++) box(146 - n * 13, 152 + n * 8, 108 + n * 26, 8, '#2d3c6a', LAMP, 0.95, 1.1); g.beginPath(); for (let n = 0; n < 4; n++) { g.moveTo(L, 196 + n * n * 9); g.lineTo(R, 196 + n * n * 9); } for (let n = -9; n < 10; n++) { g.moveTo(200 + n * 22, 186); g.lineTo(200 + n * 58, 320); } ink(PALE, 0.25, 0.9);
      // 两群人从两边走过大院子，到了门前已经站在一起
      for (const [e, c] of [[-1, JEW], [1, LAMP]]) for (let n = 0; n < 6; n++) { const t = ease(cl(k * 1.4 - n * 0.08)), x0 = 200 + e * (190 - n * 16), y0 = 258 - (n % 3) * 15, x1 = 200 + e * [12, 62, 38, 88, 26, 74][n], y1 = [206, 208, 226, 230, 248, 252][n]; two(lerp(x0, x1, t), lerp(y0, y1, t) - step(now + n, t > 0 && t < 1), 6, c, ramp(t, 0.7, 1)); }
    },
    home({ s, now }) {
      const H = 232, k = ramp(s, 0.6, 4); scene(H, 0.8, 0.5); room(200, H, 310, 150, { now }); table(200, 188, 230, 38); for (const x of [112, 150, 250, 288]) loaf(x, 185, 1); bowl(200, 185, 18, '240,190,110'); box(332, H - 74, 22, 74, '#0b1124', CLAY, 1, 1.6); // 外面的人进来，和里面的人间隔着坐在同一张桌边
      haze(200, 190, 170, 0.5 * ramp(s, 4, 6)); for (let n = 0; n < 5; n++) two(92 + n * 54, 206 + (n % 2) * 9, 6, JEW, ramp(s, 4, 6)); for (let n = 0; n < 4; n++) { const q = ease(cl((s - 0.6 - n * 0.5) / 3)); two(lerp(384 + n * 22, 119 + n * 54, q), lerp(244, 219 - (n % 2) * 8, q) - step(now + n, q > 0 && q < 1), 6, LAMP, ramp(s, 4, 6)); } tileHouse(-70, H, 84, 58, 0.4); fade(1 - k, () => feet(460, 372, 252, 1, 0.5));
    },
    build({ s, now, p, B }) {
      const H = 246, b = p.b * (STONES.length + 1), w0 = p.dwell; sky(1); if (w0 > 0) dawn(0.25 * w0); hills(H - 8, L, R, 0.7); ground(H - 4); haze(200, 150, 220, 0.8 * w0); // 先摆下金色的房角石，再一块一块砌上去，成了殿；最后光住进来
      box(58, H - 2, 284, 8, '#2d3c6a', LAMP, 0.9, 1.2); haze(100, 236, 70, 0.7 * cl(b));
      STONES.forEach(([x, y, w, h], n) => { const t = ease(cl(b - n)); if (t <= 0) return; const Y = y - (1 - t) * 46, c = n === 0 ? GOLD : LAMP; if (t < 1) haze(x + w / 2, Y + 10, 40, 0.7); box(x, Y, w - 1, h - 1, n === 0 ? '#b98a3c' : ((m) => `rgb(${Math.round(lerp(43, 118 + m * 70, w0))},${Math.round(lerp(58, 92 + m * 54, w0))},${Math.round(lerp(104, 74 + m * 24, w0))})`)((n * 0.618) % 1), c, 1, n === 0 ? 2.4 : 1.2); });
      const r = B.p.b === 1 ? (B.p.dwell ? 1 : ramp(s, 3, 4.4)) : 0; fade(r, () => { box(66, 96, 268, 11, '#4a5b8e', GOLD, 1, 1.5); seg(70, 101, 330, 101, GOLD, 0.5, 1); box(74, 90, 252, 6, '#3a4a7a', GOLD, 0.9, 1.1); }); if (w0 > 0.01) { g.fillStyle = `rgba(255,222,150,${0.92 * w0})`; g.fillRect(177, 147, 46, 98); haze(200, 200, 120, w0); }
      [[14, 254], [34, 262], [52, 255], [350, 256], [370, 263], [390, 255]].forEach(([x, y], n) => two(x, y, 5.6, n % 2 ? JEW : LAMP, w0));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
