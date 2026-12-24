// 《歌罗西书》第 3 章的画面：藏起来的生命；要除掉的；脱下旧的穿上新的（全章的中心）；爱是带子；对家里的人、对奴隶说的话。
// 光色照第 1 章：众人 蓝白，基督与上帝给的 金光，恶的、发怒的 红。衣服一律叠好放在石台上，光站在旁边，不接在光的上下。
// 家里的人：妻子 淡粉，丈夫、父亲 稍大的蓝白，儿女 小的蓝白；奴隶 青绿 ONE（和第 4 章、腓利门书的阿尼西母同色），主人 暖白稍大 PHM。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, FAIR, IRON, LEAF, RED, scatter } from './philippians-1.js';
import { APP, BRIGHT, ONE, PHM, colProps } from './colossians-1.js';

export const BEATS = [
  { at: '就要寻求上面的事', set: 'above', dur: 8, p: {} },
  { at: '不要想地上的事', set: 'mind', dur: 8, p: {} },
  { at: '一同藏在上帝里面', set: 'hidden', dur: 8, p: { hide: 1 } },
  { at: '他显现的时候', set: 'hidden', dur: 8, p: { hide: 1, show: 1 } },
  { at: '贪婪就是拜偶像', set: 'idol', dur: 8, p: {} },
  { at: '上帝的愤怒', set: 'wrath', dur: 7.5, p: {} },
  { at: '也曾这样行', set: 'mire', dur: 8, p: {} },
  { at: '要把这一切都除掉', set: 'clear', dur: 8, p: {} },
  { at: '已经脱去了旧人', set: 'clothes', dur: 8, p: { off: 1 } },
  { at: '穿上了新人', set: 'clothes', dur: 8, p: { off: 1, on: 1 } },
  { at: '在这里没有希腊人和犹太人', set: 'nations', dur: 8, p: {} },
  { at: '就要穿上怜悯的心肠', set: 'shelf', dur: 8, p: {} },
  { at: '彼此容忍，彼此饶恕', set: 'thorns', dur: 8, p: {} },
  { at: '联结到完全的带子', set: 'band', dur: 8, p: {} },
  { at: '在你们心里作裁决', set: 'calm', dur: 8, p: {} },
  { at: '用诗篇、颂歌', set: 'sing', dur: 8, p: {} },
  { at: '无论做什么，说话也好', set: 'work', dur: 8, p: {} },
  { at: '作妻子的，你们要顺服丈夫', set: 'wife', dur: 7.5, p: {} },
  { at: '作丈夫的，你们要爱妻子', set: 'husband', dur: 8, p: {} },
  { at: '作儿女的，你们要凡事听从父母', set: 'child', dur: 8, p: {} },
  { at: '你们不要惹儿女的气', set: 'father', dur: 8, p: {} },
  { at: '不要只在眼前做事', set: 'slave', dur: 8, p: {} },
  { at: '得到产业作为回报', set: 'reward', dur: 8, p: {} },
  { at: '并没有偏待人的事', set: 'scales', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), hidden: { hide: 0, show: 0 }, clothes: { off: 0, on: 0 } };
const FOLK = [[60, 236], [104, 250], [146, 234], [254, 234], [296, 250], [340, 236], [200, 252]];
const CLOTHS = ['#7a4c52', '#4e5f86', '#5f7450', '#7d6640', '#6a5580'];

const sets = (K0) => {
  const K = colProps(K0), { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, dawn, wheat, haze, ground, scene, fade, poly, box, bowl, loaf, lamp, table, people, glory, rays, chain, road, flow, tileHouse, arch, room, rock, coins, sack, house, far, step, wall, town, chest, folded, papyrus, letter, water, clouds, feet } = K;
  const lit = (x, y, r, k, c = LAMP) => { light(x, y, r, c, 1 - k); light(x, y, r * 1.08, BRIGHT, k); };
  const smoke = (x, y, now, a, n = 6, c = PALE, up = 60) => { for (let m = 0; m < n; m++) { const t = (now * 0.2 + m / n) % 1; ell(x + Math.sin(t * 6 + m) * 5, y - t * up, 1.6 + t * 4, 1.6 + t * 3); fill(`rgba(${c},${0.4 * a * (1 - t)})`); } };
  const bench = (x, y, w, h) => { box(x - w / 2, y, w, h, '#26335a', PALE, 1, 1.4); box(x - w / 2 - 6, y - 7, w + 12, 8, '#2d3c6a', PALE, 1, 1.3); };
  /** 手推的石磨：两块圆石，一根木柄。底在 (x, y) */
  const quern = (x, y, z, turn) => at(x, y, 0, () => { g.scale(z, z); box(-34, -16, 68, 16, '#3a4468', LAMP, 1, 1.4); ell(0, -16, 34, 8); fill('#46527c'); ink(LAMP, 1, 1.4); box(-27, -34, 54, 16, '#4a5680', LAMP, 1, 1.4); ell(0, -34, 27, 7); fill('#5a6794'); ink(LAMP, 1, 1.4); ell(0, -34, 6, 2); fill('#0a1020'); const a = Math.cos(turn) * 21, b = Math.sin(turn) * 5; seg(a, -34 + b, a, -52 + b, CLAY, 1, 4); });
  /** 里拉琴：两根弯臂、一道横木、几根弦 */
  const lyre = (x, y, z, now) => at(x, y, 0, () => { g.scale(z, z); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 13, -8); g.bezierCurveTo(e * 24, -24, e * 12, -34, e * 19, -52); ink(CLAY, 1, 3.4); } seg(-23, -48, 23, -48, CLAY, 1, 3); g.beginPath(); g.moveTo(-17, -14); g.quadraticCurveTo(0, -19, 17, -14); g.quadraticCurveTo(17, 0, 0, 2); g.quadraticCurveTo(-17, 0, -17, -14); g.closePath(); fill('#5a3d26'); ink(CLAY, 1, 1.5); for (let n = -3; n <= 3; n++) seg(n * 3, -48, n * 2.6 + Math.sin(now * 18 + n) * 0.5, -8, FAIR, 0.95, 0.9); });
  return {
    above({ s, now }) {
      // 从谷底一级一级往上，云开了，上面是光
      const k = ramp(s, 0.2, 7), S = Array.from({ length: 10 }, (_, n) => [62 + n * 22, 246 - n * 15]); sky(1); hills(214, L, R, 0.7); haze(318, 34, 230, 0.4 + 0.6 * k); g.save(); g.translate(0, -8); clouds(1, 150 * k); g.restore(); rays(318, 36, 26, 54, now, k, GOLD, 34); glory(318, 36, 17, now, 0.35 + 0.65 * k); const P = [[L, 262], [62, 262]]; S.forEach(([x, y]) => P.push([x, y], [x + 22, y])); P.push([R, 111], [R, 700], [L, 700]); poly(P, '#1d294b', LAMP, 0.95, 1.6); g.beginPath(); S.forEach(([x, y], n) => { for (let m = 1; m < 5; m++) { g.moveTo(x + (m % 2) * 7, y + m * 15); g.lineTo(R, y + m * 15); if (m > 2) break; } }); ink(PALE, 0.12, 0.8);
      for (let n = 0; n < 6; n++) { const t = cl(k * 1.02) * 8.4 - n * 1.25 + 1.2, i = Math.max(-1, Math.min(9, Math.floor(t))), f = cl(t - i), y0 = i < 0 ? 262 : S[i][1], y1 = i >= 9 ? 111 : S[Math.max(0, i + 1)][1], x = 51 + t * 22, y = lerp(y0, y1, ease(cl(f * 2 - 1))) - 9 - step(now + n, k < 1); lit(x, y, 7, cl(t / 8)); }
    },
    mind({ s, now }) {
      const H = 218, k = ramp(s, 0.8, 5.6); scene(H, 1, 0.6); haze(200, 0, 250, 0.95 * k); glory(200, 34, 15, now, k); rays(200, 34, 24, 46, now, k); fade(1 - 0.72 * k, () => { chest(60, 246, 72, 32, 0.9, now); for (const [x, n] of [[112, 5], [130, 3]]) coins(x, 246, n); sack(282, 248, 1.2); jar(318, 248, 44, 1); folded(362, 248, 48, 28, '#6a4a6a', { band: GOLD }); }); [[150, 226], [176, 242], [202, 226], [228, 242], [252, 224]].forEach(([x, y], n) => { const q = ramp(s, 1.6 + n * 0.4, 3.4 + n * 0.4), e = n < 3 ? -1 : 1; if (q < 1) flow((t) => [lerp(x, x + e * 80, t), y - 4 - Math.sin(Math.PI * t) * 10], now, { n: 4, k: 1 - q, a: 1 - q, sp: 0.4, ph: n * 0.2, c: '255,196,140' }); flow((t) => [lerp(x, 200, t), lerp(y - 9, 52, t)], now, { n: 8, k: q, sp: 0.25, ph: n * 0.17, r: 2.2 }); lit(x, y, 7.4, q); });
    },
    hidden({ s, now, p }) {
      const H = 226, h = p.hide, w = p.show; sky(1 - 0.6 * w); dawn(0.85 * w); hills(H, L, R, 0.8); ground(H); haze(200, 96, 150 + 110 * w, 0.4 * h + 0.6 * w); // 一个个光走进那团云一样的光里，看不见了；地上只剩一个空的圈
      if (w > 0) { rays(200, 96, 28, 62, now, w, GOLD, 36); glory(200, 96, 19, now, w); } FOLK.forEach(([x, y], n) => { const t = ease(cl(h * 1.7 - n * 0.11)), a = -Math.PI + 0.25 + (n / 6) * (Math.PI - 0.5), X = lerp(lerp(x, 200, t), 200 + Math.cos(a) * 134, w), Y = lerp(lerp(y, 96, t), 128 + Math.sin(a) * 74, w); ring(x, y, 7, '130,142,176', 0.8 * t * (1 - w), 1.4); lit(X, Y, lerp(7, 8.4, w), w, LAMP); });
      fade(1 - w, () => { for (const [x, y, r] of [[128, 116, 34], [164, 94, 40], [206, 84, 46], [248, 96, 40], [282, 116, 34], [226, 124, 44], [174, 124, 44]]) { ell(x, y, r, r * 0.62); fill('#6b5836'); for (let n = 0; n < 4; n++) { ell(x, y + n * 2, r * (1 - n * 0.14), r * 0.62 * (1 - n * 0.14), 0, Math.PI + 0.25, TAU - 0.25); ink(BRIGHT, n ? 0.3 : 0.85, n ? 0.8 : 1.4); } } haze(204, 104, 130, 0.35 + 0.4 * h); });
    },
    idol({ s, now }) {
      // 一堆金子摆在供桌上，前面几盆红火；火一盆一盆灭掉
      const H = 232; scene(H, 0.7, 0.5); const F = [38, 92, 308, 362], out = (n) => ramp(s, 1.6 + n * 1.1, 2.8 + n * 1.1), all = ramp(s, 6, 7.4); haze(200, 120, 130, 0.8 * (1 - all)); box(146, 176, 108, 56, '#26335a', LAMP, 1, 1.5); box(136, 166, 128, 11, '#2d3c6a', LAMP, 1, 1.4); box(136, 226, 128, 9, '#2d3c6a', LAMP, 1, 1.4); fade(1 - 0.55 * all, () => { [[0, 7], [1, 6], [2, 5], [3, 3], [4, 2]].forEach(([r, n]) => { for (let c = 0; c < n; c++) { const x = 200 + (c - (n - 1) / 2) * 15, y = 161 - r * 7; ell(x, y, 9.6, 4); fill('#a87a34'); ink(BRIGHT, 1, 1.2); } }); });
      F.forEach((x, n) => { const o = out(n); box(x - 3, 204, 6, 30, '#4a3428', CLAY, 1, 1.2); box(x - 11, 232, 22, 5, '#4a3428', CLAY, 1, 1.1); bowl(x, 208, 17, null); if (o < 1) { haze(x, 178, 50 * (1 - o), 0.7, RED); for (const [d, h, w, c] of [[-6, 24, 5, '200,70,56'], [6, 22, 5, '200,70,56'], [0, 38, 8, RED], [0, 18, 4, '250,180,120']]) K.flame(x + d, 196, h * (1 - o) * (0.9 + 0.1 * Math.sin(now * 6 + d)), w, now * 5 + d, c, 0.95); } if (o > 0.3) smoke(x, 192, now + n, o, 6); });
      [[130, 250], [166, 258], [234, 258], [272, 250]].forEach(([x, y]) => { light(x, y, 7, RED, 1 - all); light(x, y, 7, LAMP, all); });
    },
    wrath({ s, now }) {
      const H = 224, k = ramp(s, 0.2, 7); sky(1 - 0.7 * k); hills(H, L, R, 0.7); ground(H); const X = lerp(-260, 40, k); haze(X + 90, 70, 230, 0.55 * k, RED); for (let r = 0; r < 4; r++) for (let n = 0; n < 11; n++) { const x = X - 330 + n * 62 + r * 23, y = 20 + r * 24 + Math.sin(n * 2.1 + r) * 8, w = 46 - r * 3; ell(x, y, w, w * 0.56); fill('#0b0a12'); ell(x, y, w, w * 0.56, 0, 0.2, Math.PI - 0.2); ink(RED, 0.45 + 0.4 * k, 1.5); ell(x, y, w * 0.76, w * 0.4, 0, 0.35, Math.PI - 0.35); ink(PALE, 0.25, 0.8); } const q = ramp(s, 2.6, 6); for (let n = 0; n < 26; n++) { const t = (now * 0.5 + n * 0.381) % 1, x = X - 220 + ((n * 0.618) % 1) * 480; seg(x + t * 30, 126 + t * 74, x + t * 30 + 9, 126 + t * 74 + 22, RED, 0.55 * q * Math.sin(Math.PI * t), 1.5); }
      for (const [x, w, h] of [[120, 54, 40], [196, 62, 50], [272, 54, 42], [344, 60, 46], [440, 56, 42], [530, 56, 42]]) tileHouse(x, H, w, h, 1 - 0.85 * ramp(k, 0.4, 1)); [[150, 244], [226, 250], [300, 244], [370, 250]].forEach(([x, y], n) => light(x, y, 6.6, RED, 0.9));
    },
    mire({ s, now }) {
      // 走过来的那条泥路，还留着红的脚印；人已经走上来了
      const k = ramp(s, 0.2, 7), f = (t) => [lerp(-60, 206, t) + Math.sin(t * 7) * 10, lerp(268, 196, t)], h = (t) => [lerp(206, 420, t), lerp(196, 148, t) + Math.sin(t * 3) * 4]; sky(1); hills(170, L, R, 0.8); ground(170, 0.4); haze(400, 130, 170, 0.7 * k); { const q = g.createRadialGradient(40, 260, 10, 40, 260, 230); q.addColorStop(0, 'rgba(70,26,24,0.85)'); q.addColorStop(1, 'rgba(70,26,24,0)'); g.fillStyle = q; g.fillRect(-200, 30, 480, 420); } for (const [x, y, w] of [[24, 208, 30], [-60, 232, 40]]) { ell(x, y, w, w * 0.22); fill('#2a1a1c'); ink(CLAY, 0.45, 1); }
      road(f, (t) => lerp(17, 11, t), { n: 14, a: 0.55 }); road(h, (t) => lerp(11, 6, t), { n: 12 }); const T = lerp(0.12, 1.75, k); for (let n = 0; n < 30; n++) { const t = n / 30; if (t > T - 0.05) break; const [x, y] = f(t), e = n % 2 ? 3.4 : -3.4; ell(x, y + e, 3.4, 1.7, -0.2); fill(`rgba(${RED},0.9)`); } for (let n = 0; n < 5; n++) { const t = T - n * 0.13, [x, y] = t < 1 ? f(Math.max(-0.2, t)) : h(t - 1), q = ramp(t, 0.8, 1.15); haze(x, y - 8, 34, 0.5 * (1 - q), RED); light(x, y - 8 - step(now + n, k < 1), 7, RED, 1 - q); light(x, y - 8 - step(now + n, k < 1), 7.4, BRIGHT, q); }
    },
    clear({ s, now }) {
      const H = 236; scene(H, 0.7, 0.4); room(132, H, 244, 152, { now }); box(248, H - 66, 12, 66, '#0a1020', CLAY, 1, 1.4); poly([[290, 246], [304, 232], [326, 226], [352, 230], [374, 246]], '#2c1c1e', RED, 0.7, 1.2); const S = [[64, 214], [100, 226], [140, 212], [176, 226], [212, 214]], q = ramp(s, 5.8, 7.4); S.forEach(([x, y], n) => { const t = cl((s - 0.4 - n * 1.05) / 1.5), u = ease(t), X = lerp(x, 302 + n * 14, u), Y = lerp(y - 26, 230 - (n % 2) * 6, u) - Math.sin(Math.PI * u) * 34; lit(x, y, 7.4, ramp(t, 0.4, 1)); const f = 1 - 0.75 * q; haze(X, Y - 6, 30 * f, 0.8, RED); K.flame(X + 3, Y - 1, 24 * f, 5.5, now * 6 + n, RED, 0.95); K.flame(X + 3, Y - 1, 12 * f, 3, now * 6 + n, '250,190,120', 0.95); at(X, Y + 2, (n % 2 ? 0.2 : -0.16) + Math.sin(Math.PI * u) * 0.8, () => { box(-15, -4, 30, 8, '#33221e', CLAY, 1, 1.3); seg(-10, 0, 8, -1, CLAY, 0.5, 0.9); ell(15, 0, 2.4, 4); fill('#6a4030'); ink(CLAY, 1, 1); }); }); haze(132, 180, 130, 0.5 * q); smoke(334, 224, now, q, 7); // 一段段着了火的木头，从屋里扔到外面，在外面慢慢熄掉
      tileHouse(-90, H, 90, 64, 0.4); tileHouse(480, H, 90, 64, 0.4);
    },
    clothes({ s, now, p }) {
      // 左边石台上是脱下来的旧衣服，右边石台上是叠好的新衣服，人从左走到右
      const H = 236, o = p.off, n = p.on; scene(H, 0.8, 0.5); haze(306, 40, 200, 0.35 + 0.6 * n); bench(92, 196, 116, 42); bench(308, 196, 116, 42); at(92, 189, 0, () => { folded(0, 0, 84, 40, '#3a3632', { n: 5, line: '150,136,122' }); for (const [a, b, w] of [[-26, -34, 12], [12, -20, 15], [-14, -9, 11], [24, -31, 9]]) { box(a, b, w, 7, '#57493a', '150,136,122', 1, 1); } for (let m = 0; m < 7; m++) seg(-40 + m * 5, 0, -41 + m * 5.4, 6 + (m % 3) * 2, '150,136,122', 1, 1.2); }); smoke(92, 150, now, 0.5 * o, 5, '150,136,122', 40);
      haze(308, 168, 80, 0.4 + 0.5 * n); folded(308, 189, 84, 40, '#d9cba6', { n: 5, line: '255,250,232', band: GOLD }); flow((t) => [lerp(306, 308, t) + Math.sin(t * 7) * 8, lerp(-40, 142, t)], now, { n: 9, k: n, sp: 0.24 }); const x = lerp(lerp(160, 200, o), 240, n), y = 222 - step(now, s < 2.6); haze(x, y, 60 * (0.5 + n), 0.8 * n); light(x, y, 11, '128,128,140', 1 - o); light(x, y, 11, LAMP, o * (1 - n)); light(x, y, 12.5, GOLD, n); if (n > 0) flow((t) => [lerp(300, x + 12, t), lerp(170, y - 4, t) - Math.sin(Math.PI * t) * 16], now, { n: 6, k: n, sp: 0.4, r: 2.2 }); far(now);
    },
    nations({ s, now }) {
      const H = 164, k = ramp(s, 1, 5.6), q = ramp(s, 4.4, 7); sky(1); hills(H, L, R, 0.7); ground(H, 0.4); haze(200, 190, 210, 0.95 * q); // 四处来的人：希腊的柱廊、犹太人的泥砖屋、草原上的帐篷、锁过奴隶的墙
      K.stoa(56, H + 2, 96, 74, 5, 1); house(152, H + 2, 62, 50, 0.8); poly([[214, H + 2], [230, 132], [254, 110], [278, 132], [294, H + 2]], '#4a3a3e', CLAY, 1, 1.5); for (const d of [-26, -12, 12, 26]) { g.beginPath(); g.moveTo(254 + d * 0.15, 112); g.quadraticCurveTo(254 + d * 0.9, 134, 254 + d * 1.45, H + 2); ink(CLAY, 0.45, 1); } poly([[244, H + 2], [254, 130], [265, H + 2]], '#0a1020', CLAY, 1, 1.2); wall(316, H + 2, 72, 66, { row: 13 }); K.wallRing(352, 120); chain(352, 132, 356, 162, 1);
      const C = [['250,206,140', 56], ['196,180,250', 152], ['236,140,110', 254], [ONE, 352]]; C.forEach(([c, x0], n) => [0, 1].forEach((j) => { const t = ease(cl(k * 1.35 - j * 0.2 - (n % 2) * 0.1)), i = n * 2 + j, X = 92 + i * 31, Y = 226 + Math.sin((i / 7) * Math.PI) * 22, x = lerp(x0 - 12 + j * 24, X, t), y = lerp(H + 16 + j * 10, Y, t) - step(now + i, t > 0 && t < 1); light(x, y, 8, c, 1 - q); light(x, y, 8.4, GOLD, q); })); glory(200, 206, 11 * q + 0.1, now, q);
    },
    shelf({ s, now }) {
      const H = 240; scene(H, 0.7, 0.4); haze(200, 60, 200, 0.55 * ramp(s, 0, 2)); wall(16, H - 12, 368, 180, { f: '#1a2342' }); box(26, 140, 348, 9, '#5a4030', CLAY, 1, 1.5); for (const x of [60, 200, 340]) poly([[x - 5, 149], [x + 5, 149], [x + 1, 162]], '#5a4030', CLAY, 1, 1.2); CLOTHS.forEach((c, n) => { const x = 68 + n * 66, q = ramp(s, 0.4 + n * 1.1, 1.8 + n * 1.1); haze(x, 122, 50, 0.85 * q); folded(x, 139, 50, 36, c, { n: 4, band: q > 0.5 ? GOLD : null }); flow((t) => [x + Math.sin(t * 6) * 6, lerp(164, 210, t)], now, { n: 4, k: q, sp: 0.5, ph: n * 0.2, r: 2.2 }); lit(x, 226, 8.4, q); }); far(now);
    },
    thorns({ s, now }) {
      const H = 232, a = ramp(s, 0.4, 2.4), k = ramp(s, 2.8, 5.8), m = ramp(s, 5.2, 7.4); scene(H, 0.8, 0.5); haze(90, 0, 150, 0.9 * a); flow((t) => [lerp(90, 92, t) + Math.sin(t * 8) * 6, lerp(-50, 196, t)], now, { n: 14, k: a, sp: 0.3, r: 2.4 }); // 两个人中间长着一丛荆棘；先得着饶恕的那个，把荆棘化掉，走过去
      fade(1 - k, () => { haze(200, 196, 80, 0.5, RED); for (let n = 0; n < 9; n++) { const x = 162 + n * 9.5, e = n % 2 ? 1 : -1, h = 76 + ((n * 7) % 5) * 9, P = []; for (let j = 0; j <= 12; j++) { const t = j / 12; P.push([x + Math.sin(t * 5 + n) * 13 * t + e * 8 * t, H + 4 - h * t]); } path(P); ink('150,74,62', 1, 3); P.forEach(([u, v], j) => { if (j % 2 && j < 12) { const d = j % 4 === 1 ? 1 : -1; seg(u, v, u + d * 8, v - 5, RED, 1, 1.7); } }); } }); if (k > 0) for (let n = 0; n < 12; n++) { const x = 156 + n * 8; K.leaf(x, H + 4, -Math.PI / 2 + (n % 3 - 1) * 0.5, k, LEAF, k); } const X = lerp(92, 176, m), Z = lerp(308, 226, m); flow((t) => [lerp(X + 10, Z - 10, t), 206 - Math.sin(Math.PI * t) * 22], now, { n: 9, k, a: 1 - m, sp: 0.4, r: 2.4 }); lit(X, 212 - step(now, m > 0 && m < 1), 11, a); haze(Z, 212, 44, 0.5 * (1 - k), RED); light(Z, 212, 11, '214,150,150', 1 - k); light(Z, 212, 11.6, BRIGHT, k); far(now);
    },
    band({ s, now }) {
      // 五件衣服叠在一起，一条金带子绕过去，把它们都系住
      const H = 240, a = ramp(s, 0.2, 2.6), k = cl((s - 2.8) / 3), t0 = ramp(s, 5.6, 7); scene(H, 0.7, 0.4); haze(200, 150, 220, 0.3 + 0.65 * k); bench(200, 206, 220, 34); CLOTHS.forEach((c, n) => { const q = ramp(a, n * 0.14, n * 0.14 + 0.42), e = n % 2 ? 1 : -1; folded(200 + e * 90 * (1 - q), lerp(150 - n * 10, 199 - n * 22, q), 140, 22, c, { n: 2, a: Math.min(1, 0.25 + q) }); }); const T = 89, B = 199; g.save(); g.beginPath(); g.rect(186, T - 2, 28, (B - T + 4) * k); g.clip(); box(188, T, 24, B - T, '#c79a48', BRIGHT, 1, 1.8); for (let n = 0; n < 14; n++) { const y = T + 5 + n * 8; path([[192, y], [200, y + 4], [208, y]]); ink('120,82,36', 0.8, 1.2); } g.restore(); if (k > 0 && k < 1) { haze(200, T + (B - T) * k, 34, 1); light(200, T + (B - T) * k, 6, GOLD, 1); } if (t0 > 0) fade(t0, () => { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(200, 137); g.quadraticCurveTo(200 + e * 14, 154, 200 + e * 20, 176); ink('199,154,72', 1, 7); g.beginPath(); g.moveTo(200, 137); g.quadraticCurveTo(200 + e * 14, 154, 200 + e * 20, 176); ink(BRIGHT, 0.7, 1.2); } g.beginPath(); g.roundRect(185, 128, 30, 15, 4); fill('#d6a64e'); ink(BRIGHT, 1, 1.5); }); [[40, 236], [66, 250], [334, 250], [360, 236]].forEach(([x, y]) => lit(x, y, 7.4, t0)); far(now);
    },
    calm({ s, now }) {
      const k = ramp(s, 0.8, 6), st = 0.62 * (1 - k); sky(0.4 + 0.6 * k); hills(158, L, R, 0.8); haze(200, 92, 220, 0.25 + 0.7 * k); water(0, 6, st, 166); if (k > 0.5) for (let n = 0; n < 11; n++) { const w = (8 + n * 3) * (k - 0.5) * 2; seg(200 - w, 172 + n * 8, 200 + w, 172 + n * 8, GOLD, 0.6 - n * 0.04, 1.4); } glory(200, 92, 13 + 4 * k, now, 0.4 + 0.6 * k); rays(200, 92, 26, 48, now, k); [[52, 0], [104, 1], [156, 0], [244, 1], [296, 0], [348, 1]].forEach(([x, d], n) => { const y = 212 + d * 14 + Math.sin(now * 2.1 + n * 1.9) * 26 * (1 - k); light(x, y, 7.4, n % 2 ? RED : LAMP, 1 - k); light(x, y, 7.8, BRIGHT, k); });
    },
    sing({ s, now }) {
      const H = 240, k = ramp(s, 0.6, 4); scene(H, 0.9, 0.5); room(200, H, 330, 168, { now, hang: false }); haze(200, 150, 190, 0.3 + 0.55 * k, '250,196,120'); papyrus(114, 128, 96, 54, { open: ramp(s, 0, 1.4), cols: 2 }); lyre(292, 156, 1.15, now); box(258, 159, 68, 6, '#5a4030', CLAY, 1, 1.2); for (let n = 0; n < 4; n++) { const t = (now * 0.4 + n / 4) % 1; for (const e of [-1, 1]) { g.beginPath(); g.arc(292, 128, 32 + t * 30, e > 0 ? -0.55 : Math.PI - 0.55, e > 0 ? 0.55 : Math.PI + 0.55); ink(BRIGHT, k * Math.sin(Math.PI * t), 1.7); } } lamp(204, 128, 0.9, now); box(182, 128, 42, 5, '#5a4030', CLAY, 1, 1.1); [[62, 212], [96, 226], [130, 212], [164, 226], [200, 212], [236, 226], [270, 212], [304, 226], [338, 212]].forEach(([x, y], n) => { lit(x, y - Math.abs(Math.sin(now * 2 + n)) * 3 * k, 7.6, ramp(s, 1 + n * 0.3, 2.4 + n * 0.3)); flow((t) => [lerp(x, 200 + (x - 200) * 0.55, t) + Math.sin(t * 8 + n) * 6, lerp(y - 12, -46, t)], now, { n: 7, k: ramp(s, 2, 4.6), sp: 0.2, ph: n * 0.13, r: 2 }); });
    },
    work({ s, now }) {
      const H = 234, C = [70, 200, 330]; scene(H, 0.9, 0.5); C.forEach((x, n) => { const q = ramp(s, 0.6 + n * 1.7, 2.4 + n * 1.7); haze(x, 150, 90, 0.6 * q); flow((t) => [x + Math.sin(t * 7) * 6, lerp(186, -46, t)], now, { n: 10, k: q, sp: 0.2, ph: n * 0.2, r: 2.2 }); }); quern(64, H, 1.05, now * 2.4); lit(108, 210, 9, ramp(s, 0.6, 2.4)); // 磨面、织布、写信，三样平常的活
      for (const x of [164, 236]) box(x - 3, 146, 6, H - 146, '#5a4030', CLAY, 1, 1.2); box(158, 146, 84, 7, '#6b4a30', CLAY, 1, 1.2); for (let n = 0; n < 11; n++) { seg(172 + n * 5.6, 153, 172 + n * 5.6, 218, LAMP, 0.85, 1.1); ell(172 + n * 5.6, 222, 2.2, 4); fill('#8a5a3c'); } const w = cl(s / 8) * 36; box(171, 154, 58, w, '#a8763c', BRIGHT, 1, 1); for (let n = 1; n < w / 5; n++) seg(171, 154 + n * 5, 229, 154 + n * 5, BRIGHT, 0.6, 0.9); lit(148, 214, 9, ramp(s, 2.3, 4.1)); papyrus(334, 176, 84, 48, { write: cl((s - 0.4) / 7), cols: 2 }); K.reed(334, 176, 84, 48, cl((s - 0.4) / 7), 2); table(334, 206, 90, 30); lit(286, 210, 9, ramp(s, 4, 5.8)); far(now);
    },
    wife({ s, now }) {
      const H = 212, k = ramp(s, 0.2, 7), x = lerp(74, 268, k); scene(H, 1, 0.7); tileHouse(330, H, 116, 82, 1); tileHouse(24, H, 74, 52, 0.4); road((t) => [lerp(L, R, t), 238], () => 14, { n: 46 }); feet(x - 150, x - 46, 244, 1, 0.5); light(x, 232 - step(now, k < 1), 10, LAMP, 1); haze(x - 34, 238, 44, 0.5, APP); light(x - 34, 238 - step(now + 0.4, k < 1), 9, APP, 1); far(now);
    },
    husband({ s, now }) {
      // 他原来红着火，慢慢静下来，把饼和灯推到她那一边
      const H = 240, k = ramp(s, 0.6, 3.6), m = ramp(s, 3.2, 6.4); scene(H, 0.8, 0.5); room(200, H, 300, 168, { lit: 0.5, now, hang: false }); table(200, 200, 150, 36); haze(126, 178, 60 * (1 - k) + 10, 0.8, RED); for (let n = 0; n < 9; n++) { const a = -Math.PI + (n / 8) * Math.PI, r = 15 + 6 * Math.abs(Math.sin(now * 4 + n)); seg(92 + Math.cos(a) * 14, 214 + Math.sin(a) * 14, 92 + Math.cos(a) * r, 214 + Math.sin(a) * r, RED, 1 - k, 2); } light(92, 214, 10, RED, 1 - k); light(92, 214, 10, LAMP, k); lamp(lerp(156, 246, m), 197, 1.15, now); loaf(lerp(150, 214, m), 197, 1.5); bowl(lerp(134, 186, m), 197, 13, '178,60,70', 1); haze(308, 214, 34 + 50 * m, 0.7, APP); light(308, 214, 9, APP, 0.55 + 0.45 * m); tileHouse(-80, H, 90, 64, 0.4); tileHouse(480, H, 90, 64, 0.4);
    },
    child({ s, now }) {
      const H = 210; scene(H, 1, 0.7); tileHouse(300, H, 150, 104, 1); K.palm(26, H, 92, 0.9); K.palm(-60, H, 80, 0.8); const c = ramp(s, 0.6, 2.4) * (1 - ramp(s, 5, 6.6)); for (let n = 0; n < 4; n++) { const t = (now * 0.45 + n / 4) % 1; g.beginPath(); g.arc(258, 224, 18 + t * 120, Math.PI - 0.45, Math.PI + 0.45); ink(LAMP, 0.9 * c * Math.sin(Math.PI * t), 1.9); } light(264, 220, 10, LAMP, 1); haze(294, 224, 40, 0.5, APP); light(294, 224, 9, APP, 1); for (const [x, y] of [[74, 250], [84, 246], [92, 252], [104, 247], [112, 251], [97, 243]]) { ell(x, y, 3.2, 2.4); fill('#8a94b4'); ink(LAMP, 0.9, 0.8); } // 在外面玩石子的孩子，一听见叫就回来
      [[66, 238], [92, 232], [122, 240]].forEach(([x, y], n) => { const t = ramp(s, 2 + n * 0.5, 5.4 + n * 0.5), X = lerp(x, 206 + n * 22, t), Y = lerp(y, 236 + (n % 2) * 8, t) - Math.abs(Math.sin(now * 6 + n)) * 4 * (t < 1 ? 1 : 0); lit(X, Y, 5.6, t); }); far(now);
    },
    father({ s, now }) {
      // 他一发火，小灯就快被吹灭；他静下来，小灯又亮了
      const H = 240, a = ramp(s, 0.2, 1.8) * (1 - ramp(s, 3.2, 5)), b = ramp(s, 4.4, 7), f = lerp(lerp(0.9, 0.22, ramp(s, 0.6, 2.8)), 1, b); scene(H, 0.8, 0.5); room(200, H, 310, 168, { lit: 0.35, now, hang: false }); table(276, 206, 116, 32); [240, 282, 324].forEach((x, n) => { lamp(x, 203, 0.95, now + n, f); light(x - 6, 232, 5.6, LAMP, lerp(0.35, 1, f)); }); for (let n = 0; n < 9; n++) { const t = (now * 0.8 + n / 9) % 1, y = 150 + n * 8, x = lerp(116, 226, t); g.beginPath(); for (let m = 0; m < 6; m++) g.lineTo(x + m * 7, y + Math.sin(m + n + now * 4) * 3); ink(RED, a * Math.sin(Math.PI * t), 2); } haze(96, 208, 70, 0.8 * a, RED); light(96, 208, 11, RED, a); light(96, 208, 11, LAMP, 1 - a); haze(276, 190, 110, 0.6 * b, '244,176,96'); tileHouse(-80, H, 90, 64, 0.4); tileHouse(480, H, 90, 64, 0.4);
    },
    slave({ s, now }) {
      // 主人在门口看着，他提水；主人走了，他还是一趟一趟提水
      const H = 230, gone = ramp(s, 2.8, 4.6); scene(H, 0.9, 0.5); wall(-60, H, 470, 118, { f: '#1a2342' }); door2(318, H, 56, 88, gone); haze(200, -10, 190, 0.7 * gone); { const n = s >= 8 ? 1 : (s / 8 * 3) % 1, back = n < 0.5 ? n * 2 : 2 - n * 2, x = lerp(100, 226, s >= 8 ? 0.8 : back); haze(x, 216, 50, 0.7, ONE); light(x, 216 - step(now, s < 8), 9.5, ONE, 1); jar(x + 20, 240, 26, 1); flow((t) => [x + Math.sin(t * 7) * 5, lerp(-46, 200, t)], now, { n: 10, k: gone, sp: 0.26, r: 2 }); }
      K.openJar(62, 242, 84, lerp(0.15, 0.9, cl(s / 7.4)), now, 1); light(318 + 70 * gone, 210 - step(now, gone > 0 && gone < 1), 11, PHM, 1 - gone); far(now);
      function door2(x, y, w, h, shut) { box(x - w / 2 - 6, y - h - 7, w + 12, h + 7, '#2d3c6a', PALE, 1, 1.3); box(x - w / 2, y - h, w, h, '#0a1020', CLAY, 1, 1.3); g.fillStyle = `rgba(250,196,110,${0.7 * (1 - shut)})`; g.fillRect(x - w / 2 + 1, y - h + 1, w - 2, h - 2); }
    },
    reward({ s, now }) {
      // 左边是磨房，右边是分给他的一块地：四角立着界石，麦子熟了
      const H = 232, k = ramp(s, 1.6, 6.4); scene(H, 1, 0.6); wall(-60, H, 210, 128, { f: '#151d38' }); box(-66, 95, 222, 9, '#2a3966', PALE, 1, 1.3); quern(64, H + 8, 1.25, s < 8 ? now * 2.4 : 0); lamp(56, 146, 0.8, now); box(34, 146, 44, 5, '#5a4030', CLAY, 1, 1.1); haze(118, 212, 60, 0.7, ONE); light(118, 212, 10, ONE, 1); flow((t) => [lerp(118, 112, t) + Math.sin(t * 7) * 5, lerp(-46, 196, t)], now, { n: 10, k: ramp(s, 0.2, 1.6), sp: 0.26, r: 2.2 }); haze(286, 180, 160, 0.95 * k); poly([[208, 196], [356, 196], [388, 256], [178, 256]], `rgba(120,90,46,${0.2 + 0.6 * k})`, BRIGHT, 0.3 + 0.7 * k, 1.8); for (let r = 0; r < 4; r++) for (let n = 0; n < 9; n++) wheat(214 - r * 8 + n * (16.5 + r * 1.9), 206 + r * 14, lerp(4, 40, ramp(k, n * 0.05, 0.6 + n * 0.05)), now, k, '238,196,104'); for (const [x, y] of [[208, 198], [356, 198], [388, 260], [178, 260]]) rock(x, y + 1, 19, 10, FAIR, '#3a4570'); flow((t) => [lerp(130, 206, t), 222 - Math.sin(Math.PI * t) * 16], now, { n: 6, k, sp: 0.4, r: 2.2 });
    },
    scales({ s, now }) {
      // 一架天平：一边放富人的石子，一边放穷人的石子，一样重就一样平
      const H = 244, a = ramp(s, 0.4, 2.2), b = ramp(s, 2.6, 4.4), t = 0.26 * a - 0.26 * b + 0.02 * Math.sin(now * 2) * (s < 8 ? 1 : 0); scene(H, 0.8, 0.5); haze(200, 60, 200, 0.7); box(196, 74, 8, H - 80, '#6b4a30', CLAY, 1, 1.5); box(164, H - 10, 72, 10, '#5a4030', CLAY, 1, 1.5); box(178, H - 18, 44, 9, '#5a4030', CLAY, 1, 1.4); const W = 104; at(200, 78, -t, () => { box(-W, -4, W * 2, 8, '#8a6036', BRIGHT, 1, 1.5); }); ell(200, 78, 7, 7); fill('#c79a48'); ink(BRIGHT, 1, 1.5); for (const e of [-1, 1]) { const x = 200 + e * W * Math.cos(t), y = 78 - e * W * Math.sin(t), v = y + 70; for (const d of [-26, 26]) seg(x, y, x + d, v, CLAY, 1, 1.3); g.beginPath(); g.moveTo(x - 32, v); g.quadraticCurveTo(x, v + 24, x + 32, v); g.closePath(); fill('#5a4030'); ink(BRIGHT, 1, 1.5); const q = e < 0 ? a : b; if (q > 0) { const Y = lerp(v + 60, v - 1, q); box(x - 12, Y - 15, 24, 17, '#4a5680', LAMP, 1, 1.5); seg(x - 7, Y - 7, x + 7, Y - 7, LAMP, 0.8, 1.3); } }
      light(96, 236, 13, PHM, 1); coins(124, 244, 5); coins(142, 244, 3); sack(58, 248, 0.95); light(304, 236, 8, LAMP, 1); K.bowl(334, 246, 12, null); far(now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
