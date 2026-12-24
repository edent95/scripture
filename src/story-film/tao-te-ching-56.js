// 《道德经》第 56 章的画面：爬到山顶的人不出声，山脚下的人各说各的；关上窗和门，灯就不晃了；尖石头被水磨圆；乱线理顺；刺眼的灯柔下来；光点走进尘土里；各样东西的边都淡掉，里面是同一种光；走近走远都一样的月亮；倒不满也砍不断的水；高台上和土坑里一样亮的光；四面的人都转过来看他。没有情节，只画经文说的关系。
// 和第 1 到 29 章同一套说法：照着道做事的人 = 金光点，别人 = 蓝白光点；硬来的、引诱人的 = 橙色，害人的 = 红（第 28、29 章）；「玄」= 越往里越暗的紫（第 1、6 章）；往哪里看 = 从光点照出去的一小片光（第 17 章）；被捧起来 = 从上面照下来的一束暖白光（第 3 章）。
// 这一章自己的说法：各人猜的样子 = 头上的虚线。共用的布景在第 54 章。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, LEAF, RED, WARM, props } from './tao-te-ching-54.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '懂的人不说', set: 'peak', dur: 7.5, p: {} },
  { at: '说的人不懂', set: 'guess', dur: 7.5, p: {} },
  { at: '关上（欲望的）门', set: 'shut', dur: 8, p: {} },
  { at: '磨掉锋芒', set: 'stone', dur: 8, p: {} },
  { at: '解开纷乱', set: 'thread', dur: 7.5, p: {} },
  { at: '调和光芒', set: 'glare', dur: 7.5, p: {} },
  { at: '混同于尘土', set: 'dust', dur: 8, p: {} },
  { at: '这叫作「玄同」', set: 'same', dur: 8, p: {} },
  { at: '没法跟他亲近', set: 'moon', dur: 8, p: {} },
  { at: '没法给他好处', set: 'lake', dur: 8.5, p: {} },
  { at: '没法让他尊贵', set: 'rank', dur: 8.5, p: {} },
  { at: '所以他被天下人看重', set: 'all', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const DEEP = '132,126,208';
const PEAK = [[-150, 0], [-118, -34], [-98, -44], [-74, -92], [-58, -100], [-36, -142], [-20, -152], [-2, -176], [16, -172], [30, -140], [50, -122], [66, -84], [92, -66], [112, -30], [150, 0]];
const PATHUP = [[-128, -4], [-60, -18], [44, -34], [30, -58], [-42, -72], [-32, -96], [26, -112], [16, -136], [-10, -150], [6, -174]];
const JAG = [1.12, 0.92, 1.3, 0.86, 0.94, 1.04, 0.8, 1.26, 0.98, 0.84, 1.08, 1.22, 0.82, 0.9, 1.34, 0.96, 0.8, 1.02, 1.24, 0.88, 0.78, 1.18];
const KNOT = (() => { const q = seeded(5607); return Array.from({ length: 7 }, () => Array.from({ length: 4 }, () => [(q() - 0.5) * 150, (q() - 0.5) * 120, 1 + Math.floor(q() * 3), q() * TAU])); })();
const PUFF = (() => { const q = seeded(5611); return Array.from({ length: 70 }, () => [L + q() * (R - L), q(), 8 + q() * 16, q() * TAU]); })();
const WALK = (() => { const q = seeded(5613); return Array.from({ length: 26 }, (_, n) => [L + n * 48 + q() * 16, q() * 30, q() * TAU]); })();
const FOLK = (() => { const q = seeded(5617); return Array.from({ length: 34 }, (_, n) => [(n / 34) * TAU + q() * 0.1, 0.62 + q() * 0.5, q() * 0.35, q() * TAU]); })();

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, light, moon, path, seg, sky } = K;
  const { thatch } = taoFolk(K);
  const { haze, ground, tufts, dashed, fade, man, sage, shape, box, house, sides, tree, gaze, calm, flame, pot, sound, lamp } = props(K);
  const along = (pts, u) => { const f = cl(u) * (pts.length - 1), n = Math.min(pts.length - 2, Math.floor(f)); return [lerp(pts[n][0], pts[n + 1][0], f - n), lerp(pts[n][1], pts[n + 1][1], f - n)]; };
  const mount = () => { shape(PEAK, '#22315a', LAMP, 1, 1.7); g.save(); g.clip(); for (let n = 0; n < 22; n++) { const x = -140 + n * 13; path([[x + 10, -170 + Math.abs(x) * 0.9], [x + 2, -110 + Math.abs(x) * 0.5], [x + 5, -60], [x - 6, -4]]); ink(PALE, 0.22, 0.9); } g.restore(); };
  const plain = (H, half, y = H + 40) => { sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 10, 288, half); sides(y, 1.2); };

  return {
    // 他一步一步走到山顶，两边都看见了，不出声
    peak({ s, now, half }) {
      const H = 232; sky(1); hills(H, L, R, 1); ground(H); tufts(H + 8, 290, half); sides(H + 14, 1.2); at(200, H, 0, () => { mount(); dashed(() => { path(PATHUP); ink(WARM, 0.75, 1.6); }, [4, 4]); });
      const u = ramp(s, 0.2, 5), [x, y] = along(PATHUP, u), top = ramp(s, 5, 6.6); haze(200 + x, H + y - 8, 120, 0.5 * top); gaze(200 + x, H + y - 8, 0.5, 150, top * 0.6, GOLD, 0.3); gaze(200 + x, H + y - 8, Math.PI - 0.5, 150, top * 0.6, GOLD, 0.3); sage(200 + x, H + y - 8, 8.5, now);
    },
    // 山顶在云里，山脚下的人各猜各的，说个不停
    guess({ s, now, half }) {
      const H = 196; sky(1); hills(H, L, R, 1); ground(H); at(200, H, 0, () => { g.scale(0.94, 0.86); mount(); }); for (const [x, y, r] of [[130, 92, 46], [180, 66, 52], [232, 74, 50], [280, 102, 44], [206, 112, 56]]) { ell(x + Math.sin(now * 0.4 + x) * 5, y, r, r * 0.5); fill('#33416c'); for (let n = 0; n < 4; n++) { ell(x + Math.sin(now * 0.4 + x) * 5, y + n * 2, r * (1 - n * 0.2), r * 0.5 * (1 - n * 0.2), 0, Math.PI, TAU); ink(LAMP, n ? 0.3 : 0.75, n ? 0.7 : 1.2); } } tufts(H + 10, 290, half); sides(H + 24, 1.2);
      const SH = [[[-30, 0], [0, -56], [30, 0]], Array.from({ length: 19 }, (_, n) => [-32 * Math.cos((n / 18) * Math.PI), -34 * Math.sin((n / 18) * Math.PI)]), [[-34, 0], [-22, -34], [22, -34], [34, 0]]];
      [[72, 246, 0], [200, 256, 1], [328, 246, 2]].forEach(([x, y, n]) => { const q = ramp(s, 0.4 + n * 0.9, 1.6 + n * 0.9); man(x, y + Math.sin(now * 5 + n * 2) * 2 * q, 9); sound(x, y, n === 2 ? Math.PI : 0, now * 0.6 + n * 0.3, q, LAMP, 40, 14, 0.9); fade(q, () => at(x, y - 24, 0, () => { g.scale(0.94, 0.94); path(SH[n]); g.closePath(); fill('rgba(10,16,34,0.75)'); dashed(() => { path(SH[n]); g.closePath(); ink(HOT, 1, 2.2); }, [6, 4], -now * 8); })); });
    },
    // 外面的橙色一阵阵涌进来，灯晃个不停；窗和门关上，灯就稳了
    shut({ s, now, half }) {
      const H = 226, c = ramp(s, 2.4, 4.6), wild = 1 - ramp(s, 4, 5.4); sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 10, 290, half); sides(H + 12, 1.2);
      box(88, 104, 224, H - 104, '#241f38', null); { const q = g.createRadialGradient(200, 184, 10, 200, 184, 130); q.addColorStop(0, `rgba(255,214,140,${0.7 - 0.35 * wild})`); q.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = q; g.fillRect(88, 104, 224, H - 104); }
      thatch(60, 340, 112, 288, 106, 48);
      // 左墙有窗，右墙有门
      for (const [y0, y1] of [[104, 132], [172, H]]) box(80, y0, 14, y1 - y0, '#5a4238', CLAY, 1, 1.4); for (const [y0, y1] of [[104, 146]]) box(306, y0, 14, y1 - y0, '#5a4238', CLAY, 1, 1.4);
      box(82, lerp(94, 132, c), 10, 40 * cl(0.2 + c), '#8a5a44', WARM, c, 1.4); box(308, lerp(108, 146, c), 10, (H - 146) * cl(c), '#8a5a44', WARM, c, 1.4);
      const blow = (side, y0, spread, o) => { for (let n = 0; n < 6; n++) { const u = (now * 0.55 + n / 6 + o) % 1, inn = c < 0.6, x0 = side < 0 ? -110 : 510, x1 = inn ? 200 - side * -26 : side < 0 ? 72 : 328, pts = []; for (let v = 0; v <= 0.3; v += 0.03) { const w = cl(u + v), x = lerp(x0, x1, w), near = 1 - cl(Math.abs(x - (side < 0 ? 87 : 313)) / 90); pts.push([x, y0 + (n - 2.5) * spread * (1 - 0.55 * near) + Math.sin(w * 11 + n) * 5]); } path(pts); ink(HOT, 0.9 * Math.sin(Math.PI * u), 2); } }; blow(-1, 152, 9, 0); blow(1, 188, 13, 0.4);
      lamp(200, H, 1.05, 30 * (0.7 + 0.3 * (1 - wild)), wild > 0.02 ? now * (1 + 2.4) : now * 0.4, 0.6); if (wild > 0.02) flame(214 + Math.sin(now * 9) * 7 * wild, H - 44, 16 * wild, 20, now * 3); haze(214, H - 58, 80, 0.7 * (1 - wild)); sage(252, H - 9, 7, now);
    },
    // 溪水里的尖石头，一年年被水冲成了圆的
    stone({ s, now, half }) {
      const H = 92, k = ramp(s, 0.8, 6.8); sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 6, 126, half); sides(H + 16, 1); g.fillStyle = '#27578f'; g.fillRect(L, 134, R - L, 104); { const q = g.createLinearGradient(0, 134, 0, 238); q.addColorStop(0, 'rgba(14,30,62,0.5)'); q.addColorStop(0.5, 'rgba(90,150,214,0.25)'); q.addColorStop(1, 'rgba(14,30,62,0.5)'); g.fillStyle = q; g.fillRect(L, 134, R - L, 104); } for (const y of [134, 238]) { const pts = []; for (let x = L; x <= R; x += 14) pts.push([x, y + Math.sin(x * 0.05 + y) * 3]); path(pts); ink(LAMP, 0.95, 1.6); }
      for (let n = 0; n < 30; n++) { const y0 = 142 + ((n * 37) % 92), u = (now * 0.13 + n * 0.381) % 1, x = L + u * (R - L), pts = []; if (Math.abs(x - 200) > half + 80) continue; for (let d = 0; d <= 54; d += 6) { const X = x + d, near = Math.exp(-(((X - 200) / 74) ** 2)), e = y0 < 186 ? -1 : 1; pts.push([X, y0 + e * near * Math.max(0, 58 - Math.abs(y0 - 186)) + Math.sin(X * 0.06 + n) * 2]); } path(pts); ink(LAMP, 0.6, 1.3); }
      const pt = (n, m = 1) => { const t = (n / 22) * TAU, r = lerp(0.3 + 0.66 * JAG[n % 22], 0.94 + 0.05 * Math.sin(t * 2 + 1), k); return [200 + Math.cos(t) * 70 * r * m, 186 + Math.sin(t) * lerp(50, 38, k) * r * m]; }, rock = (m = 1) => { g.beginPath(); for (let n = 0; n <= 22; n++) { const [x, y] = pt(n, m), [px, py] = pt(n - 1 < 0 ? 21 : n - 1, m); if (!n) g.moveTo((x + px) / 2, (y + py) / 2); else { const [ax, ay] = pt(n, m), [bx, by] = pt(n - 1, m), mx = (ax + bx) / 2, my = (ay + by) / 2; const c = lerp(0, 1, k); g.lineTo(lerp(bx, mx, c * 0.5), lerp(by, my, c * 0.5)); g.lineTo(ax, ay); } } g.closePath(); };
      ell(200, 206, 76, 32); fill('rgba(8,18,40,0.5)'); rock(); { const q = g.createLinearGradient(0, 130, 0, 236); q.addColorStop(0, '#7f8cb4'); q.addColorStop(1, '#39446e'); g.fillStyle = q; g.fill(); } ink(LAMP, 1, 2); fade(1 - k, () => { for (const [a, X, Y] of [[2, 226, 180], [7, 178, 200], [11, 178, 200], [14, 196, 168], [18, 226, 180]]) { const [x, y] = pt(a); seg(x, y, X, Y, LAMP, 0.6, 1.2); } path([[178, 200], [196, 168], [226, 180], [178, 200]]); ink(LAMP, 0.6, 1.2); }); fade(k, () => { for (const m of [0.72, 0.42]) { ell(192, 180, 60 * m, 32 * m, -0.05, Math.PI * 0.9, Math.PI * 1.7); ink(LAMP, 0.7, 1.2); } }); haze(200, 184, 90, 0.5 * k);
      for (let n = 0; n < 12; n++) { const u = cl((s - 1 - n * 0.4) / 1.6); if (u <= 0 || u >= 1) continue; ell(262 + u * 150, 172 + (n % 5) * 8, 3 * (1 - u) + 0.6, 2 * (1 - u) + 0.4); fill(`rgba(${LAMP},${1 - u})`); }
    },
    // 缠成一团的线，一根根理顺
    thread({ s, now, half }) {
      sky(1); hills(214, L, R, 0.9); ground(214); tufts(224, 288, half); sides(240, 1.2); for (const x of [34, 366]) { box(x - 6, 50, 12, 176, '#5a4238', CLAY, 1, 1.5); } const COL = [LAMP, CLAY, LAMP, WARM, CLAY, LAMP, CLAY], w = 166; haze(200, 126, 150, 0.35 * ramp(s, 3, 6.6), GOLD, 1.4);
      KNOT.forEach((k, n) => { const q = ramp(s, 0.7 + n * 0.45, 3.4 + n * 0.45), y = 72 + n * 18, pts = []; for (let i = 0; i <= 90; i++) { const u = i / 90, x = lerp(200 - w, 200 + w, u), e = Math.exp(-(((x - 200) / 92) ** 2)) * (1 - q); let X = x, Y = lerp(y, 126, Math.exp(-(((x - 200) / 150) ** 2)) * (1 - q) * 0.8); for (const [ax, ay, f, ph] of k) { X += Math.sin(u * TAU * f * 2.2 + ph) * ax * 0.62 * e; Y += Math.cos(u * TAU * f * 2.6 + ph) * ay * 0.5 * e; } pts.push([X, Y + Math.sin(x * 0.02 + now + n) * 1.5 * q]); } path(pts); ink('10,16,34', 1, 6); path(pts); ink(COL[n], 1, 3); for (const x of [34, 366]) { ell(x, 72 + n * 18, 8, 4); fill(`rgb(${COL[n]})`); } });
      const m = Math.min(6, Math.max(0, (s - 0.9) / 0.6)); sage(200 + Math.sin(s * 2.4) * 26 * (1 - ramp(s, 5, 6)), 72 + m * 18 + (s > 5.2 ? ramp(s, 5.2, 6.6) * 34 : 0), 8, now);
    },
    // 刺眼的灯收成柔和的光，躲开的人走近了
    glare({ s, now, half }) {
      const H = 184, k = ramp(s, 1.8, 5); plain(H, half, H + 24); const X = 200, Y = 140; haze(X, Y, lerp(230, 130, k), lerp(1, 0.62, k), k < 0.5 ? '255,250,232' : GOLD); for (let n = 0; n < 28; n++) { const t = (n / 28) * TAU + 0.05, r = lerp(n % 2 ? 210 : 150, 30, k) * (1 + 0.05 * Math.sin(now * 13 + n * 3) * (1 - k)); if (k < 0.98) { path([[X + Math.cos(t - 0.045) * 22, Y + Math.sin(t - 0.045) * 22], [X + Math.cos(t) * r, Y + Math.sin(t) * r], [X + Math.cos(t + 0.045) * 22, Y + Math.sin(t + 0.045) * 22]]); g.closePath(); fill(`rgba(255,250,226,${0.85 * (1 - k)})`); } }
      lamp(188, 226, 1.75, 34, now * lerp(2, 0.7, k), 0.6); for (const [d, y, o] of [[64, 238, 0], [98, 226, 1], [60, 262, 2], [112, 252, 3], [150, 236, 4]]) for (const e of [-1, 1]) { const q = ramp(s, 3.4 + o * 0.35, 6 + o * 0.35); man(X + e * lerp(d + 130, d, q), y + Math.sin(now * 2 + o + e) * 1.4, 7.4); }
    },
    // 金光点从坡上走下来，走进扬着尘土的路上，和大家一样了
    dust({ s, now, half }) {
      const H = 150, k = ramp(s, 0.4, 4), same = ramp(s, 3.8, 6.4); sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 8, 184, half); sides(H + 24, 1.15); shape([[L, 196], [R, 190], [R, 268], [L, 272]], '#3f3446', CLAY, 0.8, 1.4); shape([[20, H + 1], [54, 118], [92, 104], [136, 112], [176, H + 1]], '#1d2a50', LAMP, 0.9, 1.4);
      const slide = now * 7; for (const [x, dy, ph] of WALK) { let X = ((x + slide - L) % (R - L)) + L; const mine = Math.abs(X - 206) < 20; if (mine) X += X < 206 ? -18 : 18; if (Math.abs(X - 200) < half + 20) man(X, 214 + dy + Math.sin(now * 5 + ph) * 1.6, 7.4, 1, '208,196,200'); }
      const x = lerp(94, 206, k), y = lerp(94, 230, ease(k)); haze(x, y, 44, 0.65 * (1 - same * 0.8)); light(x, y + Math.sin(now * 5) * 1.6 * k, lerp(10, 7.8, same), GOLD, 1 - 0.25 * same); light(x, y + Math.sin(now * 5) * 1.6 * k, 7.4, '208,196,200', 0.35 * same); ell(x, y + Math.sin(now * 5) * 1.6 * k, 3.4, 3.4); fill(`rgba(255,226,158,${same})`);
      for (const [px, v, r, ph] of PUFF) { const X = ((px + slide * 1.4 - L) % (R - L)) + L; if (Math.abs(X - 200) < half + 30) haze(X, 246 + v * 22 + Math.sin(now + ph) * 4 - 14 * v, r * 1.3, 0.34, '196,166,150', 1.7); }
    },
    // 树、屋子、石头、罐子、人：边都淡掉，里面是同一种光
    same({ s, now, half }) {
      const k = ramp(s, 1, 6); sky(1 - 0.6 * k); fade(1 - k, () => { hills(204, L, R, 0.9); ground(204); }); for (let n = 7; n > 0; n--) { ell(200, 196, n * 62, n * 34); fill(`rgba(${34 - n * 2},${26 - n},${70 - n * 5},${0.26 * k})`); ink(DEEP, 0.5 * k * (1 - n / 9), 1.2); }
      const TH = [[46, 224, 40], [124, 224, 20], [204, 224, 20], [282, 224, 16], [348, 224, 8], [-70, 224, 40], [-170, 224, 20], [470, 224, 40], [570, 224, 20]]; fade(1 - 0.76 * k, () => { for (const x of [46, -70, 470]) tree(x, 226, 1.05, now); for (const x of [124, -170, 570]) house(x, 226, 1.25); shape([[170, 226], [176, 198], [194, 184], [216, 188], [234, 206], [238, 226]], '#4a5880', LAMP, 1, 1.6); pot(282, 226, 48, 0); man(348, 216, 9); });
      TH.forEach(([x, y, d], n) => { const X = x, Y = n === 0 || n === 5 || n === 7 ? 164 : y - d + (d < 10 ? 0 : 4); haze(X, Y, 50, 0.7 * k); light(X, Y + Math.sin(now * 1.2 + n) * 1.5, 8, GOLD, k); });
    },
    // 有人朝月亮走，有人背着月亮走，月亮还是那么远
    moon({ s, now, half }) {
      const H = 178; sky(1); haze(200, 66, 130, 0.5); at(200, 66, 0, () => { g.scale(1.7, 1.7); moon(0, 0, 1); }); hills(H, L, R, 1); ground(H); tufts(H + 10, 290, half); sides(H + 28, 1.2); const u = ramp(s, 0.2, 6.6);
      const go = (x0, x1, y0, y1, dir) => { const x = lerp(x0, x1, u), y = lerp(y0, y1, u); for (let n = 0; n < 9; n++) { const v = n / 9; if (v > u - 0.05) break; const fx = lerp(x0, x1, v), fy = lerp(y0, y1, v) + 10; ell(fx, fy + (n % 2) * 5, 4.4, 2.4, 0.3 * dir); fill('rgba(6,10,24,0.9)'); ink(CLAY, 0.8, 0.9); } man(x, y + Math.sin(now * 5) * 1.6 * (u < 1 ? 1 : 0), 8.5); }; go(20, 152, 262, 200, 1); go(246, 384, 200, 262, 1);
    },
    // 左边往水里倒，右边用剑砍水，水面合起来还是老样子
    lake({ s, now, half }) {
      const H = 126; sky(1); hills(H, L, R, 1); calm(H, now, half, '#234c86', '#122a54'); haze(200, 176, 170, 0.4, GOLD, 1.5); const pour = ramp(s, 0.4, 1.4) * (1 - ramp(s, 4.6, 5.4)), cut = ramp(s, 1.2, 1.9), heal = ramp(s, 4.2, 7);
      shape([[L, 500], [L, 118], [-40, 116], [44, 112], [74, 122], [70, 150], [84, 184], [76, 220], [90, 500]], '#1a2546', PALE, 0.95, 1.4); shape([[R, 500], [R, 118], [440, 116], [366, 112], [334, 122], [338, 150], [322, 184], [332, 220], [318, 500]], '#1a2546', PALE, 0.95, 1.4); at(92, 104, 0.95 * pour, () => pot(0, 24, 56, 0)); if (pour > 0.6) { const pts = [[122, 110], [131, 126], [134, 148], [134, 180]]; path(pts); ink(WARM, 1, 7); } light(56, 98, 8.5, HOT, 1); for (let n = 0; n < 4; n++) { const u = (now * 0.35 + n / 4) % 1, a = Math.max(pour, 0.25 * (1 - heal)); ell(134, 182, 8 + u * 56, 2 + u * 15); ink(WARM, 0.9 * (1 - u) * a, 1.6); }
      const open = cut * (1 - heal); if (open > 0.01) { g.beginPath(); g.moveTo(272, 150); g.quadraticCurveTo(266 - 22 * open, 200, 256, 252); g.quadraticCurveTo(286 + 22 * open, 200, 272, 150); fill('#060c1e'); ink(LAMP, open, 2); for (let n = 0; n < 8; n++) { const e = n % 2 ? 1 : -1; ell(268 + e * (16 + n * 5), 160 - ((n * 13) % 40) * open, 2.6, 3.6); fill(`rgba(${LAMP},${open})`); } } for (let n = 0; n < 4; n++) { const u = (now * 0.3 + n / 4) % 1; ell(268, 200, 10 + u * 50, 3 + u * 15); ink(LAMP, 0.7 * (1 - u) * cut * (1 - ramp(s, 6.4, 8)), 1.3); }
      const lift = 1 - ramp(s, 1, 1.6) + ramp(s, 4, 5); at(lerp(300, 334, cl(lift)), lerp(108, 66, cl(lift)), lerp(0.55, 1.5, cl(lift)), () => { shape([[-4.5, 6], [-4.5, 62], [0, 72], [4.5, 62], [4.5, 6]], '#c2925c', WARM, 1, 1.5); seg(0, 10, 0, 62, WARM, 0.7, 1); box(-11, 1, 22, 6, '#6d5348', CLAY, 1, 1.3); box(-3, -18, 6, 19, '#3a3048', CLAY, 1, 1.3); }); { const q = cl(lift); light(lerp(322, 352, q), lerp(100, 74, q), 9, RED, 1); }
    },
    // 从高台上到土坑里，光一样亮
    rank({ s, now, half }) {
      const H = 212, m = ramp(s, 3, 6); sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 44, 290, half); sides(H + 14, 1.2);
      for (const [w, y, h] of [[196, H, 34], [148, H - 34, 30]]) { shape([[110 - w / 2, y], [110 - w / 2 + 7, y - h], [110 + w / 2 - 7, y - h], [110 + w / 2, y]], '#3c3258', CLAY, 1, 1.5); for (let n = 1; n < 6; n++) seg(110 - w / 2 + n * 1.2, y - (n * h) / 6, 110 + w / 2 - n * 1.2, y - (n * h) / 6, CLAY, 0.3, 0.8); } for (let n = 0; n < 11; n++) seg(95, H - 4 - n * 6, 125, H - 4 - n * 6, WARM, 0.6, 1.1);
      for (const x of [58, 88, 132, 162]) box(x - 3, 78, 6, H - 64 - 78, '#7a3038', RED, 1, 1.1); thatch(34, 186, 72, 148, 80, 44);
      g.beginPath(); g.moveTo(250, H); g.quadraticCurveTo(262, 268, 304, 268); g.quadraticCurveTo(346, 268, 358, H); g.closePath(); fill('#0a0f20'); ink(CLAY, 1, 1.6); for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(268 + n * 4, 232 + n * 6); g.quadraticCurveTo(304, 246 + n * 5, 340 - n * 4, 232 + n * 6); ink('140,106,90', 0.7, 1.4); } ell(304, 262, 32, 6); fill('#6d5140');
      const P = (u) => (u < 0.4 ? [lerp(110, 222, u / 0.4), lerp(134, 196, ease(u / 0.4))] : [lerp(222, 304, (u - 0.4) / 0.6), lerp(196, 248, ((u - 0.4) / 0.6) ** 2)]); const [x, y] = P(m); dashed(() => { g.beginPath(); g.arc(110, 134, 12, 0, TAU); ink(GOLD, 0.9 * ramp(m, 0.1, 0.5), 1.6); }, [4, 4]); haze(x, y, 64, 0.8); light(x, y, 12, GOLD, 1);
    },
    // 他坐在中间最低的地方，四面的人都转过来
    all({ s, now, half }) {
      const H = 96; sky(1); hills(H, L, R, 1); ground(H); tufts(H + 8, 290, half, 0.3); const k = ramp(s, 0.6, 5.6); haze(200, 188, 200, 0.3 + 0.4 * k, GOLD, 1.5); for (const [x, y, z] of [[60, 128, 0.7], [124, 116, 0.6], [276, 116, 0.6], [340, 128, 0.7], [-60, 140, 0.9], [-190, 150, 1], [460, 140, 0.9], [590, 150, 1]]) house(x, y, z, k);
      for (const [n, [, r, o, ph]] of FOLK.entries()) { const t = n * 2.4 + r * 0.7, q = ramp(s, 0.3 + o * 5, 3 + o * 6), d = Math.sqrt((n + 7) / 41) * lerp(2, 1, q), x = 200 + Math.cos(t) * 184 * d, y = 202 + Math.sin(t) * 74 * d; // 一片散开坐着的人，不排成一圈
        if (y < 120 || y > 285) continue; const face = Math.atan2(200 - y, 200 - x); gaze(x, y, face + (1 - ramp(s, 2 + o * 4, 4 + o * 4)) * 2.6, 34, 0.9, LAMP, 0.3); man(x, y + Math.sin(now * 2 + ph) * 1.2, 6); } sage(200, 200, 12, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
