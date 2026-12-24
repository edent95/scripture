// 《道德经》第 34 章的画面：往左往右漫开的水，绕过每一间屋子每一棵树；从土里的金光接过养分长起来的草木；收成以后，金光退回土里，木牌还是空的虚线；像一块布盖住村子的金光；缩进草丛里一颗露水大小的光；人、鸟、河都归向它，主人的座位却空着；自己往高处垒的台子倒了，低处的金光铺满了天。没有情节，只画经文说的关系。
// 和第 1 到 33 章同一套说法：道 = 没有边的金光；照着道做事的人 = 金光点，别人 = 蓝白光点；名字 = 木牌（第 14、25、32 章）；虚线 = 没有的、没有去做的（第 14、15 章）；主人、王的位子 = 高台和伞盖（第 17、23、30 章）；抬高自己 = 橙色（第 9、24 章）；生命的根 = 土里的金线（第 16、33 章）。
// 这一章自己的说法：道像水时，水里带着金光；「小」和「大」是同一团金光，先缩到最小，再铺到最大。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, KING, LEAF, WARM, taoProps } from './tao-te-ching-30.js';

export const BEATS = [
  { at: '像漫开的水', set: 'flood', dur: 8, p: {} },
  { at: '万物靠它生长', set: 'feed', dur: 8, p: {} },
  { at: '它不说是自己的', set: 'harvest', dur: 8, p: {} },
  { at: '它像衣服一样覆盖', set: 'cover', dur: 8, p: {} },
  { at: '可以叫它「小」', set: 'small', dur: 8, p: {} },
  { at: '万物都归向它', set: 'home', dur: 8, p: {} },
  { at: '所以能成就它的大', set: 'great', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

const SPARKS = (() => { const q = seeded(3401); return Array.from({ length: 150 }, () => [L + q() * (R - L), q(), 0.6 + q() * 1.2, q() * TAU]); })();
const EARS = (() => { const q = seeded(3403), out = []; for (let r = 0; r < 4; r++) for (let x = L; x < R; x += 12 + r * 3) out.push([x + q() * 6, 186 + r * 17 + q() * 4, 26 + r * 5 + q() * 7, q()]); return out; })();
const BLADES = (() => { const q = seeded(3407); return Array.from({ length: 64 }, (_, n) => { const x = L + ((n + q()) / 64) * (R - L); return [x, 296 + q() * 14, 90 + q() * 90, (q() - 0.5) * 70, q()]; }); })();
const FOLK = (() => { const q = seeded(3411); return Array.from({ length: 26 }, (_, n) => { const t = (n / 26) * TAU + q() * 0.2; return [Math.cos(t), Math.sin(t), 0.86 + q() * 0.5, q()]; }); })();

const sets = (K0) => {
  const K = taoProps(K0);
  const { g, at, ell, fill, hills, ink, path, seg, sky, haze, ground, tufts, dashed, fade, man, sage, shape, box, shade, house, sides, bush, tree, terrace, field } = K;
  const bird = (x, y, z, now, e) => { const f = Math.sin(now * 7 + x * 0.1) * 5; g.beginPath(); g.moveTo(x - 12 * z, y - f * z); g.quadraticCurveTo(x - 5 * z, y - 5 * z, x, y); g.quadraticCurveTo(x + 5 * z, y - 5 * z, x + 12 * z, y - f * z); ink(LAMP, 0.95, 1.6); seg(x - e * 2, y, x + e * 5 * z, y + 1, LAMP, 0.95, 2.2); };
  const ear = (x, y, h, ripe, w) => { const tx = x + 5 * ripe + w, ty = y - h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.7, tx, ty); const c = ripe > 0.5 ? '232,198,112' : LEAF; ink(c, 0.95, 1.5); for (let n = 0; n < 4; n++) { ell(tx + (n % 2 ? 2 : -1.4) + ripe * n * 0.8, ty + n * 3, 2.3, 1.6, 0.6); fill(`rgba(${c},${0.4 + 0.6 * ripe})`); } };

  return {
    // 水从中间漫开，左边右边，每一间屋子、每一棵树旁边都到
    flood({ s, now, half }) {
      sky(); hills(116, L, R, 0.9); ground(116, 0.8, '#17223f'); tufts(130, 288, half, 0.35); const k = ramp(s, 0.2, 6.6), cx = 200, W = lerp(60, 660, k * k * 0.75 + k * 0.25);
      const top = (x) => { const d = Math.abs(x - cx) / W; return 204 - 62 * Math.sqrt(cl(1 - d * d)) * lerp(0.4, 1, k) * (0.75 + 0.25 * k) + Math.sin(x * 0.045 + 1) * 6 + Math.sin(x * 0.11) * 3; }, bot = (x) => { const d = Math.abs(x - cx) / W; return 206 + 86 * Math.sqrt(cl(1 - d * d)) * lerp(0.4, 1, k) * (0.55 + 0.45 * k) + Math.sin(x * 0.04) * 7 + Math.sin(x * 0.09 + 2) * 4; }, a = [], b = []; for (let n = 0; n <= 90; n++) { const x = cx - W + (n / 90) * W * 2; a.push([x, Math.min(top(x), 206)]); b.unshift([x, Math.max(bot(x), 206)]); } path([...a, ...b]); g.closePath(); { const q = g.createLinearGradient(0, 130, 0, 290); q.addColorStop(0, '#2c5a9c'); q.addColorStop(1, '#1d4480'); g.fillStyle = q; } g.fill(); ink(LAMP, 1, 1.8); g.save(); path([...a, ...b]); g.closePath(); g.clip(); haze(200, 206, 190, 0.75, GOLD, 1.2 + 1.2 * k);
      for (let n = 0; n < 90; n++) { const e = n % 2 ? 1 : -1, u = ((n * 0.618) % 1 + now * 0.05) % 1, x = cx + e * u * 620, y = 146 + ((n * 37) % 136); if (Math.abs(x - 200) > half + 20) continue; g.beginPath(); g.moveTo(x - 11, y); g.quadraticCurveTo(x, y - 4, x + 11, y); ink(n % 3 ? LAMP : WARM, 0.75 * Math.sin(Math.PI * u), 1.3); } g.restore();
      for (const [x, y, z, n] of [[52, 176, 0.62, 1], [118, 232, 0.8, 0], [290, 176, 0.62, 1], [336, 236, 0.86, 0], [44, 256, 0.62, 2], [256, 262, 0.62, 2], [372, 184, 0.56, 2], [160, 162, 0.5, 2], [-70, 200, 1, 0], [-190, 230, 1, 1], [480, 206, 1, 1], [610, 226, 1, 0]]) { ell(x, y + 1, 36 * z, 9 * z); fill('#26365e'); ink(LAMP, 0.95, 1.3); n === 0 ? house(x, y, z) : n === 1 ? tree(x, y, z * 0.9, now) : bush(x, y, z); }
    },
    // 土里的金光往上送，谁来都给：草、庄稼、花、大树、喝水的人
    feed({ s, now, half }) {
      sky(); hills(182, L, R, 0.8); const Y = 190, up = (n) => ramp(s, 0.6 + n * 0.55, 3 + n * 0.62); g.fillStyle = '#241f2e'; g.fillRect(L, Y, R - L, 500); haze(200, 300, 260, 0.95, GOLD, 1.8); seg(L, Y, R, Y, CLAY, 1, 1.7);
      const PL = [[58, 0.86, 0], [128, 1, 1], [196, 1.24, 2], [276, 1, 3], [342, 0.86, 4], [-96, 1, 2], [-190, 1, 0], [494, 1, 2], [580, 1, 1]];
      PL.forEach(([x, z, kind], i) => { const u = up(i % 5), spread = [16, 24, 34, 18, 22][kind]; for (const e of [-1, 0, 1]) { const f = (v) => [x + e * spread * Math.sin(v * 1.5) + Math.sin(v * 9 + e) * 2, Y + v * 82], pts = []; for (let v = 0; v <= 1.001; v += 0.06) pts.push(f(v)); path(pts); ink(GOLD, 0.3 + 0.65 * u, 1.6); for (let m = 0; m < 3; m++) { const v = 1 - ((now * 0.32 + m / 3 + i * 0.13) % 1), [a, b] = f(v); ell(a, b, 2.2, 2.2); fill(`rgba(${WARM},${Math.sin(Math.PI * v) * (0.4 + 0.6 * u)})`); } }
        if (kind === 0) for (const d of [-13, -6, 0, 7, 14]) ear(x + d, Y, 50 * u * (1 - Math.abs(d) * 0.012), 0.7 * u, Math.sin(now + d) * 1.5); if (kind === 1) { seg(x, Y, x, Y - 58 * u, LEAF, 1, 2.2); for (const [h, e] of [[16, 1], [26, -1], [38, 1]]) if (u * 58 > h) { ell(x + e * 10, Y - h - 4, 11 * u, 4.6 * u, e > 0 ? -0.5 : 0.5); fill('#2d6a62'); ink(LEAF, 1, 1.1); } for (let n = 0; n < 5; n++) { const t = (n / 5) * TAU - Math.PI / 2; ell(x + Math.cos(t) * 6 * u, Y - 60 * u + Math.sin(t) * 6 * u, 5 * u, 4.4 * u, t); fill('#d99aac'); ink('250,208,216', u, 1); } ell(x, Y - 60 * u, 2.6 * u, 2.6 * u); fill(`rgb(${WARM})`); } if (kind === 2) tree(x, Y + 1, z * lerp(0.12, 1, u), now);
        if (kind === 3) { g.beginPath(); g.moveTo(x, Y); for (let v = 0; v <= 1; v += 0.1) g.lineTo(x + Math.sin(v * 7) * 9, Y - v * 56 * u); ink(LEAF, 1, 2); for (const [v, e] of [[0.3, 1], [0.55, -1], [0.8, 1]]) { const bx = x + Math.sin(v * 7) * 9 + e * 12, by = Y - v * 56 * u; ell(bx, by + 9 * u, 8 * u, 11 * u); fill('#7fa66a'); ink('206,232,170', u, 1.2); ell(bx, by - 2 * u, 5.4 * u, 6 * u); fill('#7fa66a'); ink('206,232,170', u, 1.2); } } if (kind === 4) bush(x, Y, z * u); });
    },
    // 庄稼熟了，人挑回家；金光退回土里，没有挂名字
    harvest({ s, now, half }) {
      const ripe = ramp(s, 0, 2.6), cut = ramp(s, 3, 6.4), back = ramp(s, 4, 7.4); sky(); hills(164, L, R, 0.8); ground(164, 0.8, '#1d2136'); for (const [x, y, z] of [[52, 176, 0.86], [98, 170, 0.62], [-90, 180, 1], [-220, 178, 0.9]]) house(x, y, z); haze(236, lerp(196, 300, back), 190, 0.85, GOLD, 1.5);
      for (const [x, y, h, o] of EARS) { if (Math.abs(x - 200) > half + 20 || x < 128) continue; const gone = cl(cut * 1.5 - o * 0.5); if (gone < 1) ear(x, y, h * (1 - gone * 0.75), gone > 0.6 ? 0 : ripe, Math.sin(now * 1.1 + x * 0.05) * 2); else seg(x, y, x, y - 6, STRAWC, 0.9, 1.6); }
      for (let n = 0; n < 5; n++) { const u = ramp(s, 3.2 + n * 0.55, 6 + n * 0.45), x = lerp(320 - n * 14, 34 + n * 43, u), y = lerp(226 + (n % 2) * 12, 214 + (n % 2) * 20, u); man(x, y, 5.8); if (u > 0.02) { g.beginPath(); g.moveTo(x - 17, y - 5); g.quadraticCurveTo(x, y - 14, x + 17, y - 5); ink(CLAY, 1, 2); for (const e of [-1, 1]) { seg(x + e * 17, y - 5, x + e * 17, y + 2, CLAY, 1, 1); shape([[x + e * 17 - 7, y + 2], [x + e * 17 + 7, y + 2], [x + e * 17 + 5, y + 11], [x + e * 17 - 5, y + 11]], '#6b5644', WARM, 1, 1); for (let m = -1; m < 2; m++) { ell(x + e * 17 + m * 4, y + 1, 2.6, 2.2); fill(`rgb(${WARM})`); } } } }
      seg(300, 252, 300, 168, CLAY, ramp(s, 0.4, 1.4), 3); dashed(() => { g.beginPath(); g.roundRect(278, 172, 44, 30, 3); ink(WARM, ramp(s, 5, 6.6), 1.8); }, [5, 4]);
    },
    // 一大块金色的布轻轻盖下来，盖住山、树、屋子；没有绳子，也没有主人
    cover({ s, now, half }) {
      sky(); hills(150, L, R, 0.9); ground(178); tufts(196, 288, half); const k = ramp(s, 0.4, 5.4), warm = ramp(s, 3.6, 7); for (const [x, y, z, n] of [[52, 226, 0.9, 1], [112, 232, 0.92, 0], [176, 224, 0.7, 0], [236, 236, 0.96, 0], [302, 226, 0.98, 1], [354, 234, 0.8, 0], [-70, 234, 1, 0], [-190, 230, 1, 1], [470, 232, 1, 0], [590, 230, 1, 1]]) n ? tree(x, y, z * 0.84, now) : house(x, y, z, 0.45 + 0.55 * warm); [[82, 250], [146, 254], [206, 250], [274, 256], [330, 254]].forEach(([x, y]) => man(x, y, 5.2));
      const top = (x) => 118 - 20 * Math.exp(-(((x - 54) / 60) ** 2)) - 24 * Math.exp(-(((x - 304) / 62) ** 2)) + Math.sin(x * 0.03) * 5, edge = (x) => 268 + Math.sin(x * 0.06 + now * 0.7) * 5, Y = (x) => lerp(-36 + Math.sin(x * 0.02 + now) * 14, top(x), k), E = (x) => lerp(56 + Math.sin(x * 0.02 + now) * 16, edge(x), k), xs = []; for (let x = L; x <= R; x += 10) xs.push(x); const cloth = () => { path([...xs.map((x) => [x, Y(x) + Math.sin(x * 0.05 + now * 1.2) * 2]), ...[...xs].reverse().map((x) => [x, E(x)])]); g.closePath(); }; cloth(); { const q = g.createLinearGradient(0, 80, 0, 270); q.addColorStop(0, 'rgba(231,191,106,0.44)'); q.addColorStop(1, 'rgba(231,191,106,0.1)'); g.fillStyle = q; g.fill(); } ink(WARM, 1, 1.8); g.save(); cloth(); g.clip(); for (let n = 0; n < 40; n++) { const x = L + 16 + n * 31; g.beginPath(); g.moveTo(x, Y(x)); g.quadraticCurveTo(x + 12 + Math.sin(now * 0.8 + n) * 3, lerp(Y(x), E(x), 0.5), x - 6, E(x)); ink(WARM, 0.35, 1.1); } g.restore();
    },
    // 一大团金光收得越来越小，躲在草叶底下；人从旁边走过去，没有看见
    small({ s, now, half }) {
      field(206, half); const k = ramp(s, 0.4, 4.6), X = 206, Y = lerp(150, 262, k); for (const [x, z] of [[70, 0.9], [330, 0.8], [-80, 1.1], [500, 1.1]]) tree(x, 212, z, now); haze(X, Y, lerp(210, 22, k), lerp(0.8, 1, k), GOLD, lerp(1.2, 1, k)); if (k < 0.96) for (let n = 0; n < 60; n++) { const t = n * 2.399 + now * 0.06, r = (8 + Math.sqrt(n) * 14) * (1 - k); ell(X + Math.cos(t) * r * 1.2, Y + Math.sin(t) * r * 0.8, 1.3, 1.3); fill('rgba(255,240,200,0.8)'); }
      for (let n = 0; n < 5; n++) { const x = lerp(-60 - n * 34, 372 - n * 38, ramp(s, 1.4, 8)); man(x, 226 + (n % 2) * 5 - Math.abs(Math.sin(now * 3.4 + n)) * 2.4, 6.4); } for (const [x, y, h, d, o] of BLADES) { if (Math.abs(x - 200) > half + 60 || (Math.abs(x - X) < 20 && o > 0.3)) continue; const w = Math.sin(now * 0.8 + o * 9) * 4, hh = h * 0.6; g.beginPath(); g.moveTo(x - 5, y); g.quadraticCurveTo(x + d * 0.2, y - hh * 0.7, x + d + w, y - hh); g.quadraticCurveTo(x + d * 0.3 + 7, y - hh * 0.6, x + 6, y); g.closePath(); fill(o > 0.5 ? '#1e4650' : '#193b48'); ink(LEAF, 0.75, 1.2); } { g.beginPath(); g.moveTo(170, 300); g.quadraticCurveTo(176, 236, 226, 238); g.quadraticCurveTo(186, 250, 182, 300); g.closePath(); fill('#245a5c'); ink(LEAF, 1, 1.5); } K.light(X, Y, lerp(8, 4.4, k), GOLD, k);
    },
    // 人、鸟、河从四面归到金光里；旁边主人的高座空着，只有虚线
    home({ s, now, half }) {
      sky(); hills(120, L, R, 0.8); ground(120, 0.6, '#17223f'); tufts(134, 288, half, 0.3); const k = ramp(s, 0.3, 6.6), X = 200, Y = 176; haze(X, Y, lerp(70, 210, k), 0.9, GOLD, 1.25);
      for (const [x0, y0, cx, cy] of [[-420, 214, 40, 250], [820, 196, 350, 236], [60, 124, 130, 140], [330, 124, 270, 136], [120, 420, 170, 260]]) { const pts = [], q = lerp(0.45, 1, ramp(s, 0, 4)); for (let u = 0; u <= q + 0.001; u += 0.04) { const v = 1 - u; pts.push([v * v * x0 + 2 * v * u * cx + u * u * X, v * v * y0 + 2 * v * u * cy + u * u * Y]); } if (pts.length > 1) { path(pts); ink('62,118,186', 0.95, 7); path(pts); ink(LAMP, 0.6, 1.2); } }
      FOLK.forEach(([c, d, r, o]) => { const u = ramp(s, o * 2, 4 + o * 3), rr = lerp(330, 74, u) * r; man(X + c * rr, Math.max(134 + o * 14, Y + 14 + d * rr * 0.5), 5.2); }); for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, u = ramp(s, n * 0.2, 5 + n * 0.25); bird(lerp(200 + e * 330, 200 + e * (22 + n * 9), u), lerp(6, 66 + (n % 4) * 13, u) + Math.sin(now * 1.2 + n) * 3, 0.85, now, -e); } haze(X, Y, 62, 0.9);
      shade(344, 268, 48, 5); terrace(344, 268, 0.62, now); box(335, 226, 18, 8, '#5a4260', CLAY); dashed(() => { ell(344, 219, 6, 6); ink(KING, ramp(s, 4, 5.6), 1.5); }, [3, 3]);
    },
    // 橙色光点越垒越高，台子倒了；低低的金光点后面，金光铺满了天
    great({ s, now, half }) {
      const k = ramp(s, 3, 7.6), b = ramp(s, 0, 2.6), f = ramp(s, 3, 4.6); sky(1 - 0.5 * k); { const q = g.createLinearGradient(0, -80, 0, 216); q.addColorStop(0, `rgba(92,82,92,${0.75 * k})`); q.addColorStop(1, `rgba(226,186,110,${0.85 * k})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 620); } haze(250, 214, 320, 0.8 * k, GOLD, 1.7); for (const [x, y, r, t] of SPARKS) if (Math.abs(x - 200) < half + 10) { ell(x + Math.sin(now * 0.3 + t) * 8, lerp(200, -70, y), r, r); fill(`rgba(255,242,206,${k * (0.5 + 0.35 * Math.sin(now + t))})`); }
      hills(214, L, R, 1); ground(214); tufts(228, 288, half); sides(222, 1.1); const N = 7, X = 108; shade(X, 246, 50, 7); for (let n = 0; n < N; n++) { const q = cl(b * N - n); if (q <= 0) continue; const w = 52 - n * 3.4, y = 244 - n * 19, sway = Math.sin(now * 2.4) * n * n * 0.18 * (1 - f), fx = X + 20 + n * 13 - (n % 2) * 74, fy = 250 + (n % 3) * 7, a = ease(f); at(lerp(X + sway, fx, a), lerp(y - (1 - q) * 14, fy - 9, a * a), (n % 2 ? -1 : 1) * a * (0.5 + n * 0.32), () => { g.globalAlpha = q; box(-w / 2, -19, w, 18, '#5b3f3c', HOT, 1, 1.4); seg(-w / 2, -13, w / 2, -13, HOT, 0.6, 1); seg(-w / 2, -7, w / 2, -7, HOT, 0.45, 1); g.globalAlpha = 1; }); }
      const h = Math.min(N, b * N), ty = 236 - h * 19; K.light(lerp(X + Math.sin(now * 2.4) * 7 * (1 - f), 40, f), lerp(ty, 264, f * f), 8, HOT, 1); sage(266, 250, 7.5, now); for (const [x, y] of [[300, 244], [324, 256], [288, 264]]) man(x, y, 5.4);
    },
  };
};
const STRAWC = '222,190,120';

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
