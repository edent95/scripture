// 《道德经》第 3 章的画面：三样不抬高的东西（贤人、难得的财物、惹人想要的东西），和圣人怎样治理。没有情节，只画经文说的关系。
// 和第 1、2、8、11 章同一套说法：看得见的东西 = 蓝白线，空着的 = 金光；圣人是金光，百姓是蓝白光。
// 这一章自己的说法：被抬高、被看重、被摆出来 = 从上面照下来的一束暖白光（和第 2 章「挑中了美的」同一束）；心被搅动（争、偷、乱）= 那点光变成橙色、身边缠着乱线。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '捧得高高的', set: 'worthy', dur: 6.5, p: { up: 1 } },
  { at: '不推崇有才能的人', set: 'worthy', dur: 7, p: { up: 0 } },
  { at: '被看得贵重', set: 'goods', dur: 7, p: { dear: 1 } },
  { at: '不看重难得到的财物', set: 'goods', dur: 7, p: { dear: 0 } },
  { at: '摆在眼前', set: 'show', dur: 6.5, p: { open: 1 } },
  { at: '不把引起欲望的东西摆出来', set: 'show', dur: 7, p: { open: 0 } },
  { at: '让他们的心空下来', set: 'heart', dur: 7, p: { clear: 1 } },
  { at: '让他们的肚子吃饱', set: 'belly', dur: 7, p: { full: 1 } },
  { at: '让他们的心志柔弱', set: 'will', dur: 7, p: { slack: 1 } },
  { at: '让他们的筋骨强健', set: 'bone', dur: 7, p: { go: 1 } },
  { at: '也没有欲望', set: 'village', dur: 7, p: { quiet: 1 } },
  { at: '不敢妄为', set: 'village', dur: 8, p: { quiet: 1, clever: 1, act: 1 } },
  { at: '用无为', set: 'village', dur: 8, p: { quiet: 1, clever: 1, walk: 1 } },
  { at: '没有治理不好的', set: 'village', dur: 8, p: { quiet: 1, clever: 1, walk: 1, order: 1 } },
];
// 起始样子：心里的乱线（clear 0）、绷着的那股劲（slack 0）、村里的不安（quiet 0）一开始都是有的，演的是它们没了
const START = { worthy: { up: 0 }, goods: { dear: 0 }, show: { open: 0 }, heart: { clear: 0 }, belly: { full: 0 }, will: { slack: 0 }, bone: { go: 0 }, village: { quiet: 0, clever: 0, act: 0, walk: 0, order: 0 } };

const BODY = '#18233f', LAND = '#111a33', LEAF = '150,206,186', WARM = '240,168,112', FAIR = '255,240,212', GRAIN = '222,196,132';

// 高台前的人群：[家在哪 x, y, 抖动的相位, 往哪挤 x, y(-1 = 爬台阶), 第几级, 哪一边, 挤得多凶]
const STEPS = 5, STEP_W = 21;
const CROWD = (() => {
  const q = seeded(431), raw = [];
  for (let n = 0; n < 26; n++) raw.push([L + 40 + ((n + 0.5) / 26) * (R - L - 80) + (q() - 0.5) * 30, 224 + q() * 26, q() * 9]);
  const cnt = { '-1': 0, 1: 0 };
  return raw.sort((a, b) => Math.abs(a[0] - 200) - Math.abs(b[0] - 200)).map(([x, y, t]) => {
    const e = x < 200 ? -1 : 1, c = cnt[e]++;
    if (c < 4) return [x, y, t, 200 + e * (30 + (STEPS - 1 - c) * STEP_W - 8), -1, c, e, 1];
    if (c < 8) return [x, y, t, 200 + e * (128 + (c - 4) * 15), 218 + ((c * 7) % 3) * 9, 0, e, 1];
    return [x, y, t, lerp(x, 200 + e * 200, 0.4), y, 0, e, 0.5];
  });
})();
// 地上平常的东西：[x, 高, [歪, 鼓, 口]]
const WARES = (() => { const q = seeded(613), out = []; for (let x = L + 30; x < R; x += 46 + q() * 34) { if (Math.abs(x - 200) < 64) continue; out.push([x, 30 + q() * 22, [(q() - 0.5) * 0.12, (q() - 0.5) * 0.14, 0.8 + q() * 0.5]]); } return out; })();
const GAZERS = (() => { const q = seeded(271), out = []; for (let x = L + 30; x < R; x += 62) out.push([x + (q() - 0.5) * 22, 232 + q() * 18, q() * 9]); return out; })();
const HUTS = [[52, 200, 1], [348, 196, 0.95], [200, 168, 0.66], [-92, 186, 0.9], [-236, 196, 1], [-362, 182, 0.85], [470, 196, 1], [606, 184, 0.9], [744, 194, 1]];
// 村里的人：家门口两个。[x, y, 相位, 被什么引过去的方向]
const FOLK = HUTS.flatMap(([x, y, z], n) => [[x - 42 * z, y + 10, n * 1.7, -1], [x + 40 * z, y + 16, n * 2.3 + 1, 1]]);
const ROWS = (() => { const q = seeded(57), out = []; for (let row = 0; row < 2; row++) for (let x = L; x < R; x += 8) out.push([x + (q() - 0.5) * 6, row, 0.85 + q() * 0.3, q() * 9]); return out; })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, rage, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.3 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const wideHaze = (x, y, r, a, w, c) => { g.save(); g.translate(x, y); g.scale(w, 1); haze(0, 0, r, a, c); g.restore(); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); for (let n = 0; n < 7; n++) seg(L, y + n * n * 2.8, R, y + n * n * 2.8, PALE, n ? 0.2 - n * 0.024 : a, n ? 0.6 : 1.2); };
  const blend = (x, y, r, c0, c1, k, a = 1) => { light(x, y, r, c0, a * (1 - k)); light(x, y, r, c1, a * k); };
  /** 一个百姓：平静时蓝白，心被搅动时变橙 */
  const folk = (x, y, hot = 0, r = 5, a = 1) => blend(x, y, r, LAMP, WARM, cl(hot), a);
  /** 从上面照下来的那束光：被抬高、被看重、被摆出来 */
  const beam = (x, y, w, a) => { if (a <= 0.01) return; path([[x - 8, -190], [x + 8, -190], [x + w, y], [x - w, y]]); g.closePath(); const q = g.createLinearGradient(0, -150, 0, y); q.addColorStop(0, `rgba(${FAIR},0)`); q.addColorStop(1, `rgba(${FAIR},${0.34 * a})`); g.fillStyle = q; g.fill(); };
  const glint = (x, y, r, a, now, t = 0) => { if (a <= 0.01) return; const q = r * (0.8 + 0.2 * Math.sin(now * 2.2 + t)); seg(x - q, y, x + q, y, FAIR, a, 0.9); seg(x, y - q, x, y + q, FAIR, a, 0.9); };
  /** 心里的乱线 */
  const tangle = (x, y, r, a, t, now, c = WARM, w = 1.1) => { if (a <= 0.01) return; g.beginPath(); for (let k = 0; k < 44; k++) { const q = k * 0.83 + t, rr = r * (0.22 + 0.78 * Math.abs(Math.sin(k * 1.31 + t * 2 + now * 0.7))); g.lineTo(x + Math.cos(q) * rr, y + Math.sin(q) * rr * 0.86); } ink(c, a, w); };
  /** 伸出去的一条线，头上带个钩。k 伸出去多少 */
  const reach = (x0, y0, x1, y1, k, a, c = WARM) => { if (k <= 0.02 || a <= 0.01) return; const pts = []; for (let t = 0; t <= k + 0.001; t += 0.05) pts.push([lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(Math.PI * t) * 12]); if (pts.length < 2) return; path(pts); ink(c, a, 1.8); const [ex, ey] = pts.at(-1); g.beginPath(); g.arc(ex, ey + 3, 3, -Math.PI / 2, Math.PI * 0.75); ink(c, a, 1.3); };
  /** 一只罐子，底在原点，高 h */
  const pot = (h, [lean, lump, lip]) => { const m = h * 0.13 * lip, s = lean * h; g.beginPath(); g.moveTo(-h * 0.15, 0); g.bezierCurveTo(-h * (0.5 - lump), -h * 0.2, -h * (0.5 - lump) + s * 0.6, -h * 0.68, -m + s, -h * 0.84); g.lineTo(-m * 1.35 + s, -h); g.lineTo(m * 1.35 + s, -h + s * 0.3); g.lineTo(m + s, -h * 0.84); g.bezierCurveTo(h * (0.5 + lump) + s * 0.6, -h * 0.68, h * (0.5 + lump), -h * 0.2, h * 0.15, 0); g.closePath(); };
  /** 玉璧：中间有孔的圆玉片。圆心在原点。dear 被看重了多少 */
  const disc = (r, dear) => { ell(0, 0, r, r); fill('#1f3350'); ink(PALE, 0.9 * (1 - dear), 1.5); ell(0, 0, r, r); ink(FAIR, dear, 2); ell(0, 0, r * 0.3, r * 0.3); fill('#080d1c'); ink(dear > 0.5 ? FAIR : PALE, 0.9, 1.1); ring(0, 0, r * 0.82, dear > 0.5 ? FAIR : PALE, 0.35, 0.6); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU; ell(Math.cos(t) * r * 0.58, Math.sin(t) * r * 0.58, 1.3, 1.3); fill(`rgba(${dear > 0.5 ? FAIR : PALE},${0.5 + 0.4 * dear})`); } };
  /** 茅屋：底在原点。lit 窗里的灯多亮 */
  const hut = (lit, now, t) => { path([[-22, 0], [-20, -24], [20, -24], [22, 0]]); g.closePath(); fill('#1c2947'); ink(PALE, 0.85, 1.2); for (let y = -19; y < 0; y += 6) seg(-19, y, 19, y, PALE, 0.2, 0.6); path([[-29, -21], [-15, -44], [15, -44], [29, -21]]); g.closePath(); fill('#1a2442'); ink(PALE, 0.9, 1.3); for (let n = 0; n < 10; n++) { const k = n / 9; seg(lerp(-14, 14, k), -43, lerp(-27, 27, k), -22, PALE, 0.32, 0.6); } seg(-15, -44, 15, -44, PALE, 0.9, 2); g.beginPath(); g.rect(-5, -16, 10, 16); fill('#080d1c'); g.beginPath(); g.rect(-5, -16, 10, 16); fill(`rgba(255,214,136,${lit * (0.75 + 0.15 * Math.sin(now * 1.3 + t))})`); ink(PALE, 0.8, 0.9); g.beginPath(); g.rect(10, -18, 7, 7); fill(`rgba(255,214,136,${lit * 0.8})`); ink(PALE, 0.7, 0.8); };
  /** 一排庄稼。ripe 熟了多少 */
  const crop = (row, y, ripe, now, half, tall = 1) => { for (const [x, q, z, t] of ROWS) { if (q !== row || Math.abs(x - 200) > half + 16) continue; const h = lerp(11, 21, ripe) * z * tall, w = Math.sin(now * 1.1 + t + x * 0.02) * 1.4, c = ripe > 0.5 ? GRAIN : LEAF; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + w, y - h); ink(c, 0.85, 1); if (ripe > 0.05) for (let m = 0; m < 3; m++) { ell(x + w + 0.8 + m * 1.2, y - h + m * m * 0.9, 1.7 * ripe, 1.1 * ripe, 0.6); fill(`rgba(255,220,146,${0.95 * ripe})`); } } };

  let walked = 0, was = 0;
  const stride = (now, v) => { walked += cl(now - was, 0, 0.1) * v; was = now; return walked; };

  return {
    // 把一个人捧上高台：下面的都挤过来、往上爬。台子放平，大家散开
    worthy({ now, p }) {
      const H = 212, up = p.up, k = ease(up), sh = 21 * up, top = H - 4 - STEPS * sh; sky(0.9); hills(H - 6, L, R, 0.7); ground(H);
      beam(200, top, 30, up); haze(200, top - 8, 70, 0.5 * up, FAIR);
      for (let n = 0; n < STEPS; n++) { const w = 30 + (STEPS - 1 - n) * STEP_W, y = H - 4 - (n + 1) * sh, h = sh + (n ? 0 : 4); g.beginPath(); g.rect(200 - w, y, w * 2, h); fill(n % 2 ? '#202d51' : '#1b2747'); ink(LAMP, 0.85, 1.4); if (sh > 7) { seg(200 - w + 2, y + 4, 200 + w - 2, y + 4, PALE, 0.35 * up, 0.7); for (let q = -w + 10 + (n % 2) * 9; q < w - 4; q += 18) seg(200 + q, y + 5, 200 + q, y + h - 1, PALE, 0.22 * up, 0.7); } }
      for (const [hx, hy, t, tx, ty, step, e, push] of CROWD) {
        const yy = ty < 0 ? H - 4 - (step + 1) * sh - 6 : ty, hot = up * push, jx = Math.sin(now * 7 + t) * 1.7 * hot, jy = Math.cos(now * 6.1 + t) * 1.2 * hot;
        const x = lerp(hx, tx, k) + jx, y = lerp(hy, yy, k) + jy;
        if (push === 1) rage(x, y, 0.55 * up);
        folk(x, y, hot, 4.8);
      }
      // 被捧上去的那一个：台子放平以后，和别人站在同一层
      const wy = lerp(H + 16, top - 7, k); if (up > 0.02) ring(200, wy, 12 + Math.sin(now * 1.5), FAIR, 0.8 * up, 1.2); blend(200, wy, lerp(5, 7.5, up), LAMP, FAIR, up, 1);
    },
    // 一块玉璧被供起来照着：有一点光变了颜色，摸过去。不看重它，它就和罐子摆在一起
    goods({ now, p }) {
      const H = 206, d = p.dear, k = ease(d), st = 54 * k, dy = H - st - 21; sky(0.85); hills(H - 6, L, R, 0.7); ground(H);
      for (const [x, h, J] of WARES) at(x, H + 10, 0, () => { ell(0, 1, h * 0.36, 4); fill('rgba(4,8,20,0.6)'); pot(h, J); fill(BODY); ink(PALE, 0.8, 1.2); g.save(); pot(h, J); g.clip(); for (let m = 1; m < 8; m++) { g.beginPath(); g.ellipse(0, -m * h * 0.12, h * 0.6, 3.4, 0, 0, Math.PI); ink(PALE, 0.25, 0.6); } g.restore(); });
      beam(200, H, 46, d); haze(200, dy, 78, 0.62 * d * (0.93 + 0.07 * Math.sin(now * 1.5)), FAIR);
      // 供它的架子
      if (st > 1) { g.beginPath(); g.rect(193, H - st, 14, st); fill('#1b2747'); ink(LAMP, 0.85, 1.2); for (let y = 8; y < st - 2; y += 8) seg(195, H - y, 205, H - y, PALE, 0.3, 0.6); g.beginPath(); g.rect(176, H - st - 4, 48, 5); fill('#202d51'); ink(LAMP, 0.9, 1.3); g.beginPath(); g.rect(182, H - 4, 36, 5); fill('#202d51'); ink(LAMP, 0.85, 1.2); }
      at(200, dy + (1 - k) * 4, 0, () => disc(21, d));
      for (const [gx, gy, t] of [[-27, -22, 0], [28, -16, 2], [-20, 22, 4], [24, 20, 1]]) glint(200 + gx, dy + gy, 5.5, d, now, t);
      // 百姓。右边那一个起了偷的心：变色，压低，贴着地摸过去
      const tx = lerp(306, 236, k), ty = lerp(236, H + 8, k);
      for (let n = 1; n < 9; n++) { const q = n / 9; if (q < k) { ell(lerp(306, 236, q), lerp(236, H + 8, q) + 5, 1.3, 1.3); fill(`rgba(${WARM},${0.7 * d})`); } }
      reach(tx, ty - 2, 214, dy + 8, ramp(k, 0.55, 1) * 0.94, d);
      folk(tx, ty, d, lerp(5, 5.6, k));
      for (const [x, y, lean] of [[64, 238, 0.2], [112, 250, 0.12], [356, 246, 0.2], [-48, 240, 0], [-150, 248, 0], [452, 240, 0], [560, 248, 0], [-270, 240, 0], [680, 240, 0]]) folk(lerp(x, 200, lean * k), y, lean * 2.4 * d, 5);
    },
    // 好东西摆了一桌：看见的人心里都乱了。盖起来，乱线就没了
    show({ now, p }) {
      const H = 206, T = 166, o = p.open; sky(0.85); hills(H - 6, L, R, 0.7); ground(H);
      beam(200, T + 6, 124, o); wideHaze(200, T - 18, 60, 0.6 * o, 2.2, FAIR);
      for (const x of [98, 294]) { g.beginPath(); g.rect(x, T + 6, 8, H - T - 2); fill('#1b2747'); ink(PALE, 0.85, 1.1); }
      const c = o > 0.5 ? FAIR : LAMP, a = lerp(0.6, 1, o);
      // 鼎
      at(118, T, 0, () => { for (const x of [-11, 0, 11]) seg(x, -12, x * 1.15, 0, c, a, 2); g.beginPath(); g.moveTo(-18, -32); g.lineTo(18, -32); g.quadraticCurveTo(17, -10, 0, -10); g.quadraticCurveTo(-17, -10, -18, -32); g.closePath(); fill('#22345c'); ink(c, a, 1.6); for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 14 - 2.5, -41, 5, 9); ink(c, a, 1.3); } seg(-16, -25, 16, -25, c, a * 0.5, 0.7); for (let n = -2; n <= 2; n++) { ell(n * 6, -19, 1.4, 1.4); fill(`rgba(${c},${a * 0.8})`); } });
      // 玉璧，立着
      at(170, T - 17, 0, () => disc(16, o));
      // 一叠帛
      at(226, T, 0, () => { for (let n = 0; n < 3; n++) { g.beginPath(); g.roundRect(-20 + n * 2, -10 - n * 9, 40 - n * 4, 9, 4); fill('#22345c'); ink(c, a, 1.4); g.beginPath(); for (let q = 0; q < 9; q += 0.4) g.lineTo(-15 + n * 2 + Math.cos(q) * (3.4 - q * 0.36), -5.5 - n * 9 + Math.sin(q) * (3.4 - q * 0.36)); ink(c, a * 0.7, 0.7); seg(-6, -8 - n * 9, 14 - n * 2, -8 - n * 9, c, a * 0.4, 0.6); } });
      // 高脚杯
      at(282, T, 0, () => { g.beginPath(); g.moveTo(-9, 0); g.lineTo(9, 0); g.lineTo(3, -4); g.lineTo(2, -16); g.quadraticCurveTo(14, -19, 14, -34); g.lineTo(-14, -34); g.quadraticCurveTo(-14, -19, -2, -16); g.lineTo(-3, -4); g.closePath(); fill('#22345c'); ink(c, a, 1.5); seg(-12, -28, 12, -28, c, a * 0.5, 0.7); });
      for (const [x, y, t] of [[98, T - 46, 0], [146, T - 40, 2], [194, T - 38, 4], [250, T - 40, 1], [304, T - 38, 3]]) glint(x, y, 5.5, o, now, t);
      // 盖布从左边拉过来
      const cover = 1 - o; if (cover > 0.01) { g.save(); g.beginPath(); g.rect(60, -60, 12 + 262 * cover, 400); g.clip(); const top = [[76, T + 20], [80, T - 2], [98, T - 40], [136, T - 42], [152, T - 31], [170, T - 37], [190, T - 30], [206, T - 31], [246, T - 31], [264, T - 28], [270, T - 37], [294, T - 37], [304, T - 12], [322, T - 2], [326, T + 20]]; g.beginPath(); top.forEach(([x, y], n) => (n ? g.lineTo(x, y) : g.moveTo(x, y))); for (let x = 326; x > 76; x -= 25) g.quadraticCurveTo(x - 12.5, T + 28, x - 25, T + 20); g.closePath(); fill('#1a2748'); ink(PALE, 0.85, 1.3); for (let x = 90; x < 322; x += 15) { g.beginPath(); g.moveTo(x, T - 22 + Math.sin(x) * 5); g.quadraticCurveTo(x + 3, T, x - 1, T + 19); ink(PALE, 0.25, 0.7); } g.restore(); }
      g.beginPath(); g.rect(82, T, 236, 7); fill('#202d51'); ink(PALE, 0.9, 1.3);
      for (const [x, y, t] of GAZERS) { const jx = Math.sin(now * 6 + t) * 1.5 * o; tangle(x, y, 15, o, t, now); if (o < 0.99) ring(x, y, 10, LAMP, 0.3 * (1 - o), 0.8); folk(x + jx, y, o, 5); }
    },
    // 虚其心：每个人头上那一团塞满了乱线，圣人在的地方，它空了、亮了
    heart({ now, p }) {
      const H = 210, c = p.clear, Y = 116, Rr = 38; sky(1); hills(H - 4, L, R, 0.5); ground(H);
      for (let n = -5; n <= 5; n++) {
        const x = 200 + n * 118, t = n * 2.1 + 7;
        for (let m = 0; m < 3; m++) { ell(x + (m - 1) * 1.5, lerp(H - 16, Y + Rr + 6, (m + 1) / 4), 1.6 + m * 0.5, 1.6 + m * 0.5); fill(`rgba(${LAMP},0.55)`); }
        ell(x, Y, Rr, Rr); fill('#0a1022');
        haze(x, Y, Rr * 1.5, 0.5 * c * (0.9 + 0.1 * Math.sin(now * 1.6 + n)));
        g.save(); ell(x, Y, Rr - 1, Rr - 1); g.clip();
        haze(x, Y, Rr, 0.42 * c);
        const out = 1 - c; for (let m = 0; m < 3; m++) tangle(x, Y, Rr * (1.1 - m * 0.2), out * (0.95 - m * 0.15), t + m * 3.3, now, WARM, 1.3 - m * 0.2);
        g.restore();
        ring(x, Y, Rr, PALE, 0.85 * (1 - c), 1.5); ring(x, Y, Rr, GOLD, c, 1.8); ring(x, Y, Rr + 6 + Math.sin(now * 1.4 + n) * 1.2, GOLD, 0.4 * c, 0.9);
        folk(x + Math.sin(now * 6 + t) * 1.2 * (1 - c), H - 7, 1 - c, 6);
      }
      haze(200, 240, 62, 0.85); light(200, 240, 7.5, GOLD, 1); ring(200, 240, 15 + Math.sin(now * 1.4), GOLD, 0.5, 1);
    },
    // 实其腹：空碗一只只盛满，后面的庄稼熟了
    belly({ now, p, half }) {
      const H = 150, f = p.full; sky(1); hills(H, L, R, 0.8); ground(H);
      crop(0, 164, f, now, half, 1.3); crop(1, 175, f, now, half, 1.5);
      for (let n = -6; n <= 6; n++) {
        const x = 200 + n * 104, rim = 220, w = 26;
        haze(x, 192, 26, 0.3 * f, LAMP); folk(x, 192, 0, lerp(5, 7.4, f), lerp(0.7, 1, f));
        ell(x, 246, w * 0.8, 5); fill('rgba(4,8,20,0.55)');
        ell(x, rim, w, 6); fill('#0a1022'); ink(LAMP, 0.7, 1);
        // 碗里的粮食，一点点高出碗口
        const heap = ease(f) * 19 - 4; if (heap > -3.5) { g.save(); g.beginPath(); g.rect(x - w, rim - 40, w * 2, 40); g.ellipse(x, rim, w - 1, 5.4, 0, 0, Math.PI); g.clip(); ell(x, rim + 2, w - 2, Math.max(1, heap + 4)); fill(`rgba(${GRAIN},0.96)`); ink('255,232,170', 0.9, 1); const q = seeded(31 + n * n); for (let m = 0; m < 26; m++) { const gx = (q() - 0.5) * 2 * (w - 6), gy = rim + 2 - q() * Math.max(0, heap + 2) * Math.sqrt(cl(1 - (gx / (w - 3)) ** 2)); ell(x + gx, gy, 2, 1.1, q() * 3); fill('rgba(146,112,62,0.75)'); } g.restore(); }
        g.beginPath(); g.moveTo(x - w, rim); g.bezierCurveTo(x - w, rim + 16, x - 14, rim + 24, x - 9, rim + 24); g.lineTo(x + 9, rim + 24); g.bezierCurveTo(x + 14, rim + 24, x + w, rim + 16, x + w, rim); g.ellipse(x, rim, w, 6, 0, 0, Math.PI); g.closePath(); fill('#1f3350'); ink(LAMP, 0.95, 1.6);
        g.beginPath(); g.ellipse(x, rim, w, 6, 0, 0, Math.PI); ink(LAMP, 0.95, 1.4);
        for (const k of [9, 16]) { g.beginPath(); g.ellipse(x, rim + k * 0.4, w * (1 - k * 0.022), 6 + k * 0.5, 0, 0.5, Math.PI - 0.5); ink(PALE, 0.3, 0.6); }
        g.beginPath(); g.rect(x - 9, rim + 24, 18, 4); fill('#1f3350'); ink(LAMP, 0.9, 1.2);
      }
    },
    // 弱其志：每个人都绷着一支箭，指着高处那一点。高处暗了，箭垂下来，人落回地上
    will({ now, p }) {
      const H = 214, sl = p.slack, e = ease(sl), TX = 200, TY = 46; sky(1); hills(H - 6, L, R, 0.7); ground(H);
      haze(TX, TY, 64, 0.7 * (1 - sl), FAIR); glint(TX, TY, 15, 1 - sl, now); light(TX, TY, 5.5, FAIR, 1 - sl); beam(TX, TY + 40, 22, 0.5 * (1 - sl));
      for (let n = -7; n <= 7; n++) {
        const x = 200 + n * 84 + (n % 2) * 8, strain = Math.sin(now * 8 + n * 2) * 1.1 * (1 - sl), y = H - 8 - 20 * (1 - e) + strain, d = Math.hypot(TX - x, TY - y), ux = (TX - x) / d, uy = (TY - y) / d, len = 106;
        const tip = [lerp(x + ux * len, x + 40, e), lerp(y + uy * len, H + 16, e)], mid = [lerp(x + ux * len * 0.5, x + 50, e), lerp(y + uy * len * 0.5, H - 70, e)];
        g.beginPath(); g.moveTo(x + ux * 8 * (1 - e), y + uy * 8 * (1 - e)); g.quadraticCurveTo(mid[0], mid[1], tip[0], tip[1]); ink(WARM, 0.95 * (1 - sl), 2.2);
        g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(mid[0], mid[1], tip[0], tip[1]); ink(LAMP, 0.9 * sl, 1.7); if (sl > 0.02) ring(x, y, 12 + Math.sin(now * 1.3 + n), LAMP, 0.4 * sl, 0.9);
        // 箭头
        const hx = tip[0] - mid[0], hy = tip[1] - mid[1], hl = Math.hypot(hx, hy) || 1, ax = hx / hl, ay = hy / hl; path([[tip[0] - ax * 11 - ay * 6, tip[1] - ay * 11 + ax * 6], tip, [tip[0] - ax * 11 + ay * 6, tip[1] - ay * 11 - ax * 6]]); ink(WARM, 1 - sl, 2.2);
        ell(x, H + 3, 7, 2); fill(`rgba(4,8,20,${0.5 * (1 - e)})`);
        folk(x, y, 1 - sl, 7);
      }
    },
    // 强其骨：担子挑起来，稳稳地走
    bone({ now, p, half }) {
      const H = 194, go = p.go, d = stride(now, 13 * go); sky(1); hills(H - 4, L, R, 0.8); ground(H);
      const men = Array.from({ length: 8 }, (_, n) => [-420 + n * 155, n % 2 ? 216 : 242, n % 2 ? 1.15 : 1.5]).sort((a, b) => a[1] - b[1]);
      for (const [x0, y, z] of men) {
        const x = L + ((((x0 - L + d) % (R - L)) + (R - L)) % (R - L)); if (Math.abs(x - 200) > half + 80) continue;
        at(x, y, 0, () => {
          g.scale(z, z); const lift = ease(go), bob = Math.sin(now * 5 + x0) * 1.1 * go, py = lerp(-13, -38, lift) + bob;
          ell(0, 1, 34, 4); fill('rgba(4,8,20,0.5)');
          // 两头的筐，装满了石头
          for (const e of [-1, 1]) { const bx = e * 30, by = Math.min(0, py + 3 + 26 + Math.sin(now * 5 + x0 + e) * 0.8 * go); seg(bx - 7, by - 15, bx, py + 3, PALE, 0.8, 0.9); seg(bx + 7, by - 15, bx, py + 3, PALE, 0.8, 0.9); for (const [sx, sy, r] of [[-5, -18, 5], [4, -19, 5.5], [0, -24, 5]]) { ell(bx + sx, by + sy, r, r * 0.85); fill('#2b3a5e'); ink(LAMP, 0.8, 0.9); } path([[bx - 11, by - 15], [bx - 8, by], [bx + 8, by], [bx + 11, by - 15]]); g.closePath(); fill('#1f3350'); ink(LAMP, 0.95, 1.4); for (let m = 1; m < 4; m++) seg(bx - 10 + m * 0.6, by - 15 + m * 3.8, bx + 10 - m * 0.6, by - 15 + m * 3.8, PALE, 0.4, 0.6); }
          // 扁担：压弯了一点
          g.beginPath(); g.moveTo(-33, py + 4); g.quadraticCurveTo(0, py - 5, 33, py + 4); ink(LAMP, 1, 2.4);
          haze(0, py - 6, 30, 0.35 * go, LAMP); folk(0, py - 6, 0, lerp(4.6, 6.6, go));
        });
      }
      // 走过的脚印
      for (let n = 0; n < 40; n++) { const x = L + ((((n * 31 + d * 1.1) % (R - L)) + (R - L)) % (R - L)); if (go > 0.05 && Math.abs(x - 200) < half + 10) { ell(x, 251 - (n % 2) * 3, 2, 0.9); fill(`rgba(${PALE},${0.4 * go})`); } }
    },
    // 村子：没有算计、没有想要的；那个聪明的伸出钩子，没人接，自己收回去；圣人只是走过，什么也没碰；都安顿了
    village({ s, now, p, B, half }) {
      const H = 150, u = 1 - p.quiet, o = p.order, t = B.p.act ? s : 99; sky(1); hills(H, L, R, 0.9); ground(H);
      wideHaze(200, 206, 150, 0.42 * o, 2.8);
      // 远处闪着的、惹人想要的东西
      for (const [x, y, q] of [[18, 60, 0], [392, 52, 2], [-200, 70, 1], [600, 64, 3], [-380, 60, 4], [770, 70, 5]]) { haze(x, y, 30, 0.6 * u, FAIR); glint(x, y, 8, u, now, q); }
      for (const [x, y, z] of HUTS.slice().sort((a, b) => a[1] - b[1])) at(x, y, 0, () => { g.scale(z * 1.4, z * 1.4); hut(lerp(0.3, 1, o), now, x); });
      // 聪明人：橙色，带刺
      const back = ramp(t, 4.4, 6.4), cx = lerp(440, 262, ramp(t, 0, 1)) + 30 * back, cy = 228, spike = ramp(t, 0.1, 0.8) * (1 - back), ext = ramp(t, 0.7, 2.6) * (1 - back), c = p.clever;
      for (const [fx, fy, ft, e] of FOLK) {
        const gx = e < 0 ? (fx < 100 ? 18 : -200) : (fx > 300 ? 392 : 600), tx = fx + e * 20 * u, ty = fy - 6 * u;
        if (u > 0.01) { reach(tx, ty, lerp(tx, gx < -100 || gx > 500 ? tx + e * 90 : gx, 0.9), lerp(ty, 62, 0.9), 0.86, 0.5 * u, FAIR); tangle(tx, ty, 12, u, ft, now); }
        if (c > 0.01 && Math.hypot(fx - 262, fy - cy) < 130) { g.lineWidth = 1; reach(cx, cy - 2, fx, fy, ext * 0.86, c); reach(cx, cy - 1, fx, fy + 1, ext * 0.86, c * 0.6); }
        { const near = p.walk * cl(1.5 - Math.abs(fx - lerp(-70, 168, ease(p.walk))) / 190), gold = Math.max(o, near); ring(tx, ty, 9 + Math.sin(now * 1.2 + ft) * 0.8, LAMP, 0.3 * (1 - u) * (1 - gold), 0.8); ring(tx, ty, 10 + Math.sin(now * 1.2 + ft) * 0.8, GOLD, 0.75 * gold, 1.1); }
        folk(tx + Math.sin(now * 6 + ft) * 1.3 * u, ty, u, 5.4);
      }
      if (c > 0.01) { for (let n = 0; n < 12; n++) { const q = (n / 12) * TAU + now * 0.1, k = 9 + spike * (11 + 5 * Math.abs(Math.sin(now * 3 + n * 1.7))); seg(cx + Math.cos(q) * 9, cy + Math.sin(q) * 9, cx + Math.cos(q) * k, cy + Math.sin(q) * k, WARM, c * spike, 1.6); } if (back > 0.01) { g.setLineDash?.([3, 3]); ring(cx, cy, 12, WARM, 0.6 * back * c * (1 - o), 1); g.setLineDash?.([]); } blend(cx, cy, lerp(5.4, 8.4, spike), WARM, LAMP, o * 0.85, c); }
      // 圣人：从左边走进来，停在大家中间，和别人一样高
      const w = p.walk; if (w > 0.005) { const sx = lerp(-70, 168, ease(w)), sy = 224 + Math.sin(w * 9) * 3; for (let n = 0; n < 14; n++) { const q = n / 14; if (q < ease(w)) { ell(lerp(-70, 168, q), 224 + Math.sin(q * 9) * 3 + 6, 2, 2); fill(`rgba(255,226,158,${0.85 * (1 - o * 0.6)})`); } } haze(sx, sy, lerp(66, 88, o), 0.9 * cl(w * 4)); light(sx, sy, 9, GOLD, cl(w * 4)); ring(sx, sy, 18 + Math.sin(now * 1.4), GOLD, 0.6 * cl(w * 4), 1.1); }
      crop(0, 242, o, now, half, 1.1); crop(1, 252, o, now, half, 1.25);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
