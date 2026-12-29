// 《约伯记》第 39 章的画面：耶和华数起人管不了的动物：野山羊、野驴、野牛、鸵鸟、战马、鹞鹰、老鹰。
// 动物的画法（beast、bird）在 job-38.js；这里再加鸵鸟、鹳鸟、停在崖上的鹰。骑马的人 = 蓝白光；被杀的人 = 只剩一圈；不画血。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, HOLY, RED } from './job-kit.js';
import { RND, mod, wild } from './job-38.js';

export const BEATS = [
  { at: '山崖上的野山羊', set: 'cliff', dur: 7, p: {} },
  { at: '怀胎几个月', set: 'months', dur: 7.5, p: {} },
  { at: '把幼崽生出来', set: 'birth', dur: 7.5, p: {} },
  { at: '不再回到它们身边', set: 'gone', dur: 7.5, p: {} },
  { at: '解开了野驴的绳子', set: 'free', dur: 7, p: {} },
  { at: '把盐碱地给它作住处', set: 'salt', dur: 7, p: {} },
  { at: '嘲笑城里的喧闹', set: 'city', dur: 7.5, p: {} },
  { at: '各样青绿的东西', set: 'range', dur: 7.5, p: {} },
  { at: '在你的槽边过夜', set: 'manger', dur: 7.5, p: {} },
  { at: '套在犁沟里', set: 'plough', dur: 7.5, p: {} },
  { at: '收到你的打谷场上', set: 'thresh', dur: 7.5, p: {} },
  { at: '鸵鸟的翅膀欢快', set: 'wings', dur: 7, p: {} },
  { at: '在尘土里受热', set: 'eggs', dur: 7.5, p: {} },
  { at: '有脚把蛋踩碎', set: 'step', dur: 7, p: {} },
  { at: '狠心对待自己的雏鸟', set: 'heedless', dur: 7.5, p: {} },
  { at: '嘲笑马和骑马的人', set: 'race', dur: 7.5, p: {} },
  { at: '颤动的鬃毛', set: 'mane', dur: 7, p: {} },
  { at: '像蝗虫一样跳跃', set: 'leap', dur: 7, p: {} },
  { at: '在山谷里刨地', set: 'paw', dur: 7.5, p: {} },
  { at: '不在刀剑面前退后', set: 'spears', dur: 7.5, p: {} },
  { at: '像要把地吞下去', set: 'swallow', dur: 7.5, p: {} },
  { at: '从远处就闻到了战争', set: 'aha', dur: 8, p: {} },
  { at: '张开翅膀往南去', set: 'south', dur: 7.5, p: {} },
  { at: '在高处搭窝', set: 'nest', dur: 7.5, p: {} },
  { at: '眼睛能望到很远', set: 'gaze', dur: 7.5, p: {} },
  { at: '哪里有被杀的人', set: 'slain', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const CLAYLINE = '226,182,140', GREEN = '150,206,186', TAN = { top: '#9a7a52', low: '#4a3a2c', far: '#33291f', c: '240,212,164' }, DUN = { top: '#a48c6c', low: '#51453a', far: '#3a322a', c: '244,226,196' }, DARKOX = { top: '#4a4058', low: '#16141f', far: '#0f0e18', c: '214,200,226' }, BAY = { top: '#7a4a34', low: '#2c1c1c', far: '#1e1416', c: '248,214,170' };

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const W = wild(K), { glow, dim, ground, bez, part, along, soul, above, whirl, tent, beast, bird, grass, crag, spline, tube, union, inside, shade } = W;
  const wash = (a, b, y0 = -120, y1 = 230) => { g.fillStyle = shade(y0, y1, a, b); g.fillRect(L, -420, R - L, 1120); };
  const land = (y, a, b, c = PALE) => { g.fillStyle = shade(y, 300, a, b); g.fillRect(L, y, R - L, 600); seg(L, y, R, y, c, 0.75, 1.2); };
  const dust = (x, y, w, a, now, seed = 0) => { for (let n = 0; n < 12; n++) { const [q, r, u] = RND[n + seed], t = mod(now * 0.5 + q, 1); glow(x - t * w + (r - 0.5) * 14, y - t * 16 * u, 8 + t * 20, 5 + t * 12, CLAYLINE, a * 0.5 * (1 - t)); } };
  const arcs = (x, y, t0, t1, a, now, far = 60, c = GOLD, n = 4) => { for (let m = 0; m < n; m++) { const t = mod(now * 0.35 + m / n, 1); g.beginPath(); g.arc(x, y, 8 + t * far, t0, t1); ink(c, a * (1 - t), 1.5); } };
  /** 飞起来的地：往后流的石头和草，v 速度 */
  const rush = (y, now, v, c = PALE) => { for (let n = 0; n < 60; n++) { const [a, b, q] = RND[n + 80], z = 0.5 + b, x = L + mod(a * 1240 - now * v * z, 1240), w = (8 + q * 26) * z * Math.min(2, v / 90); seg(x, y + 5 + b * 62, x + w, y + 5 + b * 62, c, 0.2 + 0.35 * b, 0.9 + b * 0.8); } };

  /** 鸵鸟，头朝右，脚在 y。wing 翅膀张开多少，run 步子多大，na 脖子 */
  const ostrich = (x, y, k, { t = 0, run = 0, wing = 0, face = 1, lean = 0, now = 0, a = 1, flapping = 1 } = {}) => at(x, y - Math.abs(Math.sin(t)) * 6 * run * k, 0, () => dim(a, () => {
    g.scale(k * face, k); const c = '240,230,236', dark = shade(-84, -36, '#4a4664', '#17162a'), w = 1 / Math.max(1, k * 0.75), pink = '#a8806c', pl = '248,216,196';
    const limb = (ph, far) => { const th = run * 0.95 * Math.sin(t + ph), fx = run * 1.5 * Math.max(0, -Math.cos(t + ph)), H = [-2, -46], rot = (u, v, q) => [u * Math.cos(q) - v * Math.sin(q), u * Math.sin(q) + v * Math.cos(q)]; const kn = rot(6, 13, th), an = rot(-6, 27, th), ft = (() => { const [p, q] = rot(3, 19, th + fx); return [an[0] + p, an[1] + q]; })(); const P = [tube([[H[0], H[1], 8], [H[0] + kn[0], H[1] + kn[1], 5], [H[0] + an[0], H[1] + an[1], 2.3], [H[0] + ft[0], H[1] + ft[1], 1.9]], 5), tube([[H[0] + ft[0] - 1, H[1] + ft[1], 1.9], [H[0] + ft[0] + 5, H[1] + ft[1] + 0.6, 1.8], [H[0] + ft[0] + 10, H[1] + ft[1] + 0.8, 0.8]])]; union(P, { f: far ? '#5e473e' : pink, c: pl, a: far ? 0.6 : 1, w }); };
    limb(Math.PI, true);
    const plume = (x0, y0, ang, len, r, f = '#d8d2e2') => { const p = tube([[x0, y0, r * 0.4], [x0 + Math.cos(ang) * len * 0.5, y0 + Math.sin(ang) * len * 0.5 - 1.5, r], [x0 + Math.cos(ang) * len, y0 + Math.sin(ang) * len + 2, r * 0.6]], 5); path(p); g.closePath(); fill(f); ink('110,104,140', 0.9, 0.7 * w); };
    for (let n = 0; n < 6; n++) plume(-19, -55 - n * 1.5, Math.PI + 0.5 - n * 0.2 + Math.sin(now * 3 + n) * 0.06, 15, 3.2);
    if (wing > 0.02) for (let n = 0; n < 9; n++) { const q = Math.sin(now * 8 * flapping + n * 0.12) * 0.3 * flapping; plume(4 - n * 1.6, -62, -1.15 - n * 0.17 * wing + q, (17 + n * 1.5) * (0.5 + 0.5 * wing), 3, '#aaa4be'); }
    const nk = [[13, -57, 6.5], [20 + lean * 7, -66 + lean * 5, 3.4], [19 + lean * 17, -82 + lean * 12, 2.3], [23 + lean * 23, -97 + lean * 20, 2.1]], T = nk[3]; union([tube(nk, 7), tube([[T[0] - 1, T[1], 3], [T[0] + 4, T[1] - 0.6, 3.3], [T[0] + 7, T[1] + 0.2, 2.2]])], { f: pink, c: pl, w }); path([[T[0] + 7, T[1] - 2], [T[0] + 15, T[1] + 1], [T[0] + 7, T[1] + 2.4]]); g.closePath(); fill('#c8a070'); ink(pl, 1, 0.8 * w); seg(T[0] + 7.4, T[1] + 0.7, T[0] + 14, T[1] + 1, '60,40,40', 0.9, 0.6 * w); ell(T[0] + 4.6, T[1] - 1.4, 1, 1); fill('#120c10');
    limb(0, false);
    const body = tube([[-21, -56, 5], [-12, -57, 12], [2, -57, 14], [13, -57, 9]], 7); union([body], { f: dark, c, w: 1.1 * w }); inside([body], () => { for (let r = 0; r < 4; r++) for (let n = 0; n < 11; n++) { const u = -22 + n * 3.8 + (r % 2) * 1.9, v = -67 + r * 6; g.beginPath(); g.moveTo(u + 2, v); g.quadraticCurveTo(u - 2, v + 3, u - 5, v + 5); ink(c, 0.32, 0.8 * w); } });
    if (wing > 0.02) for (let n = 0; n < 11; n++) { const q = Math.sin(now * 8 * flapping + n * 0.12) * 0.34 * flapping; plume(6 - n * 1.7, -62 + n * 0.5, -1.0 - n * 0.2 * wing + q, (20 + n * 1.7) * (0.45 + 0.55 * wing), 3.4, n % 2 ? '#ece8f2' : '#cdc6da'); } else for (let n = 0; n < 6; n++) plume(7 - n * 2, -60 + n * 1.6, Math.PI - 0.42 + n * 0.09, 19, 2.8, '#cdc6da');
    if (wing > 0.02) union([tube([[9, -61, 4], [1, -65, 4.4], [-10, -61, 2]])], { f: '#37344f', c, w });
  }));
  const egg = (x, y, r, rot = 0, crack = 0) => at(x, y, rot, () => { ell(0, 0, r * 1.18, r); fill(shade(-r, r, '#fbf3e0', '#a8987c')); ink('255,246,224', 1, 1.2); for (let n = 0; n < 7; n++) { const [a, b] = RND[n + 60]; ell((a - 0.5) * r * 1.6, (b - 0.5) * r * 1.2, 0.6, 0.6); fill('rgba(120,100,70,0.6)'); } if (crack > 0.02) { const P = [[-r * 1.05, -r * 0.2], [-r * 0.6, r * 0.12], [-r * 0.3, -r * 0.3], [0, r * 0.16], [r * 0.34, -r * 0.26], [r * 0.62, r * 0.14], [r * 1.08, -r * 0.12]]; path(part(P, crack)); ink('60,40,30', 1, 1.8); path([[0, r * 0.16], [r * 0.08, r * 0.62]]); ink('60,40,30', crack, 1.3); path([[-r * 0.3, -r * 0.3], [-r * 0.2, -r * 0.8]]); ink('60,40,30', crack, 1.3); } });
  /** 停在崖上的鹰，头朝右，爪子在 (x, y) */
  const perched = (x, y, k, now, face = 1, turn = 0) => at(x, y, 0, () => { g.scale(k * face, k); const c = '246,220,176', w = 1 / Math.max(1, k * 0.7), f = shade(-66, 0, '#8a6644', '#33251f');
    for (const q of [-3, 5]) { union([tube([[q, -14, 4.6], [q + 1, -6, 2.8], [q + 1, -1, 1.7]])], { f: '#6e5038', c, w: w * 0.9 }); for (const e of [-3, 1, 5]) { g.beginPath(); g.moveTo(q + 1, -1.6); g.quadraticCurveTo(q + e, -1, q + e + 2, 2.4); ink(GOLD, 1, 2 * w); } }
    for (let n = 0; n < 5; n++) { const p = tube([[-10 + n * 1.2, -16, 1.6], [-17 + n * 2, -3, 2.3], [-21 + n * 2.7, 9, 1.5]]); path(p); g.closePath(); fill('#3c2c24'); ink(c, 0.8, 0.8 * w); }
    const body = tube([[-8, -14, 6], [-3, -26, 12.4], [2, -39, 12.6], [5, -49, 8]], 7), hx = 7 + turn * 3, head = tube([[5, -51, 7.2], [hx + 1, -58, 7], [hx + 5, -58.4, 5.2]]); union([body, head], { f, c, w: 1.1 * w });
    inside([body, head], () => { for (let r = 0; r < 9; r++) for (let n = 0; n < 9; n++) { const u = -16 + n * 4 + (r % 2) * 2, v = -54 + r * 5; path([[u - 1.7, v], [u, v + 3.4], [u + 1.7, v]]); ink(c, 0.32, 0.8 * w); } });
    const wing = tube([[2, -45, 7.4], [-5, -33, 8.6], [-12, -17, 6], [-19, 0, 1]], 8); union([wing], { f: shade(-52, 2, '#6e4f38', '#2a1e1a'), c, w: 1.1 * w }); inside([wing], () => { for (let n = 0; n < 8; n++) { path(spline([[6 - n * 1.5, -46 + n * 3.4], [-3 - n * 1.4, -28 + n * 2.6], [-15 - n * 0.6, -4 + n * 0.6]], 6)); ink(c, 0.55, 0.9 * w); } for (let n = 0; n < 6; n++) { g.beginPath(); g.arc(-1 - n * 1.6, -44 + n * 3.4, 5, 0.3, 2.4); ink(c, 0.45, 0.8 * w); } });
    path([[hx + 8, -62], [hx + 13.6, -60.6], [hx + 16, -55.6], [hx + 14.4, -51.6], [hx + 12.6, -55.4], [hx + 8, -55]]); g.closePath(); fill('#e8bc5e'); ink('255,236,190', 1, w); seg(hx + 7, -56.6, hx + 13, -56.4, '80,50,30', 0.9, 0.9 * w); seg(hx + 2.6, -62.6, hx + 9.4, -60.8, '40,26,20', 1, 2 * w); ell(hx + 6, -59.4, 1.5, 1.5); fill('#ffd76a'); ell(hx + 6.4, -59.4, 0.75, 0.75); fill('#120c08'); });
  const nestAt = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 20], u = (a - 0.5) * 60; seg(u - 12 - c * 7, -b * 13 + Math.abs(u) * 0.05, u + 12 + b * 7, -c * 13 + 1, n % 3 ? CLAYLINE : GOLD, 0.95, 1.6); } });
  const eaglet = (x, y, k, now, ph) => at(x, y + Math.sin(now * 3 + ph), 0, () => { g.scale(k, k); const c = '250,240,220'; union([tube([[0, 0, 6], [0, -8, 6.4]]), tube([[1, -14, 5]  , [2, -17, 4.6]])], { f: '#b8a88c', c, w: 1 }); at(5, -18, -0.5, () => { path([[0, -2.4], [7, -2 - Math.abs(Math.sin(now * 4 + ph)) * 2], [1, 0]]); g.closePath(); fill('#e8bc5e'); path([[0, 0.4], [6, 1.4 + Math.abs(Math.sin(now * 4 + ph)) * 2], [0, 3]]); g.closePath(); fill('#c89a48'); }); ell(3, -17.6, 0.9, 0.9); fill('#120c08'); });
  /** 战马身上的皮带、箭袋、胸前的带子 */
  const gear = (o = {}) => ({ B, s, w, now = 0 }) => { const band = (P, c, q) => { path(spline(P, 6)); ink(c, 1, q * w); }; band([[B[0] - 6, B[1] - 10], [B[0] + 2, B[1] + 6], [B[0] + 5, B[1] + 14]], RED, 2.4); band([[-6, -s.S - 9], [-3, -s.S + 3], [-6, -s.S + 14]], RED, 2.4); g.beginPath(); g.moveTo(-14, -s.S - 9); g.lineTo(4, -s.S - 10); g.lineTo(6, -s.S + 1); g.lineTo(-14, -s.S + 2); g.closePath(); fill('#7a3a34'); ink(GOLD, 1, 1.1 * w); for (let n = 0; n < 5; n++) seg(-12 + n * 4, -s.S + 1, -12 + n * 4, -s.S + 5, GOLD, 1, 1.1 * w); if (o.quiver) at(-10, -s.S - 6, -0.55 + Math.sin((o.t ?? 0) * 2) * 0.05, () => { for (let n = -2; n <= 2; n++) { seg(n * 1.5, -14, n * 2 + Math.sin((o.t ?? 0) * 3 + n) * 0.6, -25, CLAYLINE, 1, 1.1 * w); for (const e of [-1, 1]) seg(n * 2, -22, n * 2 + e * 1.8, -26, HOLY, 1, 0.9 * w); } path([[-4.4, -15], [4.4, -15], [3.4, 9], [-3.4, 9]]); g.closePath(); fill('#5a3a28'); ink(GOLD, 1, 1.2 * w); for (const q of [-10, -4, 3]) seg(-4, q, 4, q, GOLD, 0.9, 1 * w); }); };
  const bridle = ({ T, M, B, w }) => { const q = (u) => [lerp(T[0], M[0], u), lerp(T[1], M[1], u)], a = q(0.62), b = q(0.12), d = Math.atan2(M[1] - T[1], M[0] - T[0]), n = [Math.sin(d), -Math.cos(d)]; seg(a[0] + n[0] * 4, a[1] + n[1] * 4, a[0] - n[0] * 4.4, a[1] - n[1] * 4.4, RED, 1, 1.5 * w); seg(b[0] + n[0] * 5, b[1] + n[1] * 5, b[0] - n[0] * 5, b[1] - n[1] * 5, RED, 1, 1.5 * w); seg(a[0] - n[0] * 1, a[1] - n[1], b[0] - n[0], b[1] - n[1], RED, 1, 1.3 * w); g.beginPath(); g.moveTo(a[0] - n[0] * 3, a[1] - n[1] * 3); g.quadraticCurveTo(B[0] + 9, B[1] - 1, B[0] - 9, B[1] - 7); ink(RED, 1, 1.3 * w); };
  const war = (x, y, k, o, now) => beast(x, y, k, { kind: 'horse', ...BAY, ...o, after: (q) => { if (o.gear !== 0) { gear({ quiver: o.quiver, t: now * 4 })(q); bridle(q); } o.after?.(q); } }, now);
  const spear = (x, y, len, rot, c = LAMP, a = 1, w = 1.6) => at(x, y, rot, () => { seg(0, 0, len, 0, CLAYLINE, a, w); path([[len - 1, -3], [len + 13, 0], [len - 1, 3]]); g.closePath(); fill(`rgba(170,196,240,${a})`); ink(c, a, 1); });
  const LEDGE = [[L, 200], [-330, 150], [-260, 170], [-190, 112], [-120, 140], [-60, 104], [0, 126], [34, 118], [58, 142], [96, 146], [110, 178], [168, 182], [182, 214], [250, 218], [262, 160], [276, 96], [300, 76], [352, 74], [372, 100], [420, 96], [470, 146], [560, 120], [640, 170], [720, 140], [R, 176]];
  /** 城：平顶的泥砖屋挤在一道墙里 */
  const town = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 20; n++) { const [a, b, c] = RND[n + 210], u = -84 + n * 8.6, h = 34 + a * 34, w = 16 + b * 8; path([[u - w / 2, 0], [u - w / 2 + 1, -h], [u + w / 2 - 1, -h], [u + w / 2, 0]]); g.closePath(); fill(n % 2 ? '#3a3040' : '#4a3a40'); ink(CLAYLINE, 0.85, 1); g.beginPath(); g.rect(u - 2.4, -h + 9 + c * 8, 4.4, 5.4); fill(`rgba(255,206,130,${0.6 + 0.35 * Math.sin(now * 2 + n)})`); } g.beginPath(); g.rect(-100, -22, 200, 22); fill('#2c2736'); ink(CLAYLINE, 1, 1.3); for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) seg(-98 + n * 8.4 + (r % 2) * 4, -19 + r * 6.5, -92 + n * 8.4 + (r % 2) * 4, -19 + r * 6.5, CLAYLINE, 0.35, 0.7); g.beginPath(); g.rect(-9, -17, 18, 17); fill('#ffce82'); ink(GOLD, 1, 1); });

  return {
    cliff({ s, now }) {
      sky(1); moon(92, 58, 0.9); glow(250, 30, 260, 160, HOLY, 0.3); whirl(-190, 150, 230, 0.5, now); hills(214, L, R, 0.9); crag(LEDGE.map(([x, y]) => [x, y + 6]), 700, { seed: 12, f: '#1a2544' });
      beast(322, 80, 1.02, { kind: 'ibex', male: 1, horn: 1.25, face: -1, ...TAN, na: 66, ha: 26 }, now); beast(142, 187, 0.98, { kind: 'ibex', horn: 0.5, ...TAN, na: 30, ha: 62 }, now); beast(222, 222, 0.86, { kind: 'ibex', horn: 0.45, ...DUN, face: -1, na: 70, ha: 30 }, now); beast(20, 128, 0.8, { kind: 'ibex', horn: 0.5, ...DUN, na: 58 }, now); for (const [x, k, f] of [[-222, 0.8, 1], [452, 0.8, -1], [600, 0.8, 1]]) beast(x, x < 0 ? 136 : x < 500 ? 134 : 144, k, { kind: 'ibex', horn: 0.6, ...TAN, face: f }, now);
      for (const [x, y] of [[74, 150], [120, 188], [204, 222], [290, 90], [-30, 122], [390, 106]]) grass(x, y, 10, 5, GREEN, 0.9, now);
    },
    /** 五六个月亮从亏到圆排过天上，母羊的肚子一点点大起来 */
    months({ s, now }) {
      sky(0.9); hills(214, L, R, 0.9); const k = ramp(s, 0.2, 6.5), n0 = k * 6; 
      for (let n = -3; n < 9; n++) { const x = 60 + n * 56, y = 92 - Math.sin(((n + 0.5) / 6) * Math.PI) * 42, on = n < 0 || n > 5 ? 0.35 : cl(n0 - n + 0.3), r = 13; glow(x, y, 34, 34, GOLD, 0.35 * on); ell(x, y, r, r); fill(`rgba(233,215,166,${0.14 + 0.82 * on})`); ink(GOLD, 0.35 + 0.6 * on, 1.2); if (n % 2) { g.save(); ell(x, y, r - 0.6, r - 0.6); g.clip(); ell(x + 9, y - 2, r, r); fill('rgba(16,26,50,0.93)'); g.restore(); } else for (const [u, v, q] of [[4, -4, 3], [-5, 4, 2.6], [5, 6, 1.8]]) { ell(x + u, y + v, q, q); fill(`rgba(150,128,84,${0.35 * on})`); } }
      crag([[L, 196], [-300, 176], [-190, 206], [-90, 182], [0, 208], [70, 212], [96, 204], [300, 204], [322, 214], [420, 186], [540, 208], [660, 178], [R, 204]], 700, { seed: 44, f: '#1a2544' });
      beast(198, 209, 2.05, { kind: 'ibex', horn: 0.52, ...TAN, na: 58, ha: 34, after: ({ s: z, inside: cut, all, c }) => { const b = tube([[-12, -z.H + 8, 6 + k * 3], [-1, -z.H + 9 + k * 2, 8 + k * 5], [9, -z.H + 8, 7 + k * 2]]); path(b); g.closePath(); fill(shade(-46, -16, '#80664a', '#6a5440')); glow(-1, -z.H + 9, 16 * k + 3, 11 * k + 3, GOLD, 0.95 * k); g.beginPath(); g.moveTo(-15, -z.H + 14 + k); g.quadraticCurveTo(-1, -z.H + 19 + k * 7, 13, -z.H + 14 + k); ink(c, 1, 0.9); light(-1, -z.H + 10 + k * 2, 1.4 * k, GOLD, k); } }, now);
      for (const [x, h] of [[84, 14], [300, 12], [330, 16], [20, 12]]) grass(x, 210, h, 6, GREEN, 0.9, now);
    },
    birth({ s, now }) {
      wash('#0c1430', '#4a4a68'); glow(330, 150, 330, 130, '255,196,130', 0.45); hills(196, L, R, 0.9); crag([[L, 160], [-320, 130], [-240, 170], [-120, 130], [-20, 158], [30, 120], [52, 192], [76, 216], [340, 216], [356, 176], [390, 120], [450, 146], [560, 110], [680, 160], [R, 130]], 700, { seed: 71, f: '#1d2847' });
      const k = ramp(s, 0.6, 3.4), u = ramp(s, 3, 6.6); glow(256, 206, 60, 26, GOLD, 0.55 * k);
      for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 90]; seg(196 + a * 130, 214 + b * 7, 206 + a * 130, 211 + b * 7, CLAYLINE, 0.8, 1.2); }
      beast(152, 219, 1.72, { kind: 'ibex', horn: 0.5, ...TAN, na: lerp(52, 4, k), ha: lerp(36, 62, k) }, now);
      // 小羊：先伏着，再站起来，腿还抖
      dim(k, () => { if (u < 0.35) at(272, 219, 0, () => { g.scale(1, 1); const c = DUN.c; union([tube([[-15, -7, 6], [-3, -9, 8], [9, -9, 7]]), tube([[9, -11, 4], [15, -18, 3.4]]), tube([[14, -20, 4], [22, -16, 2.2]]), tube([[6, -4, 2.4], [18, -2, 1.7]])], { f: DUN.top, c, w: 1 }); ell(17, -19.4, 0.8, 0.8); fill('#120c08'); }); else beast(274, 219 + (1 - u) * 7, lerp(0.72, 0.86, u), { kind: 'ibex', horn: 0.04, face: -1, ...DUN, run: 0.25 * (1 - u) + 0.1, t: now * 6 * (1 - u) + 0.8, na: 64, ha: 26, tilt: Math.sin(now * 7) * 0.04 * (1 - u) }, now); });
      for (const [x, h] of [[70, 14], [330, 16], [312, 11], [92, 9]]) grass(x, 219, h, 6, GREEN, 0.95, now);
    },
    gone({ s, now }) {
      wash('#0b1430', '#3a4a70'); glow(420, 150, 380, 130, '255,206,140', 0.45); hills(152, L, R, 0.9); land(152, '#24405a', '#101e36'); const k = ramp(s, 0.2, 7);
      const P = spline([[118, 226], [180, 210], [236, 190], [300, 174], [372, 162], [470, 156]], 12); path(P); ink(CLAYLINE, 0.55, 1.3);
      for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 240], y = 158 + b * b * 100; grass(L + a * 1240, y, 4 + (y - 150) * 0.13, 5, c > 0.7 ? '196,220,140' : GREEN, 0.75, now); }
      for (const [d, z, hz] of [[0.72, 0.62, 0.7], [0.5, 0.78, 0.6], [0.24, 0.98, 0.5]]) { const u = d * k + 0.1, [x, y] = along(P, u), q = z * lerp(1, 0.66, u); beast(x, y + 2, q, { kind: 'ibex', horn: hz, ...DUN, run: 0.8, t: now * 4.4 + d * 9, na: 60, ha: 30 }, now); }
      crag([[L, 120], [-340, 90], [-250, 116], [-170, 76], [-90, 104], [-30, 84], [14, 106], [84, 108], [100, 140], [122, 186], [126, 300]], 700, { seed: 22, f: '#1a2544' }); beast(44, 110, 1.18, { kind: 'ibex', horn: 0.55, ...TAN, na: 64, ha: 22 }, now); 
    },
    free({ s, now }) {
      wash('#0b1230', '#4a4668'); glow(380, 160, 400, 140, '255,190,120', 0.5); hills(186, L, R, 0.9); land(190, '#3c3448', '#17162a', CLAYLINE); const k = ramp(s, 1.2, 3), go = ramp(s, 1.6, 6.4); rush(192, now, 60 * go, CLAYLINE); above(0.5, 74, 200);
      // 木桩和散开的绳子
      union([tube([[66, 232, 5], [66, 200, 4.6], [67, 166, 4.6]])], { f: '#5a4030', c: CLAYLINE, w: 1.2 }); for (const q of [176, 181, 186]) seg(61, q, 72, q + 1, GOLD, 1, 2); 
      const E = [lerp(172, 118, k), lerp(178, 231, k)], mid = [lerp(122, 86, k), lerp(196, 226, k)]; path(bez(72, 182, mid[0], mid[1], E[0], E[1], 20)); ink('222,190,132', 1, 2.6); path(bez(72, 182, mid[0], mid[1], E[0], E[1], 20)); ink('90,66,40', 0.8, 0.8); if (k > 0.05) { g.beginPath(); g.ellipse(E[0] + 10, E[1] + 1, 11, 4, 0, 0.5, TAU + 0.1); ink('222,190,132', 1, 2.4); }
      const x = lerp(214, 252, go); dust(x - 34, 226, 90, go, now, 5); beast(x, 224, 1.62, { kind: 'ass', ...DUN, gallop: 1, run: go, t: now * 7, na: lerp(48, 34, go), ha: 24 }, now);
    },
    salt({ s, now }) {
      wash('#141c3e', '#6a6a8c'); glow(120, 146, 460, 90, '236,226,240', 0.5); hills(142, L, R, 1); land(146, '#8a90ae', '#3a4266', LAMP); const k = ramp(s, 0.2, 5);
      for (let r = 0; r < 7; r++) { const y = 152 + r * r * 2.5 + r * 5, w = 34 + r * 15; for (let n = Math.floor(L / w); n < R / w; n++) { const j = RND[(n * 7 + r * 31 + 700) % 480], x = n * w + (r % 2) * w * 0.5; path([[x + j[0] * 8, y + j[1] * 4], [x + w * 0.52, y - 3 + j[2] * 4], [x + w + 2, y + j[3] * 4], [x + w * 0.9, y + 8 + r * 2], [x + w * 0.4, y + 9 + r * 2], [x + j[0] * 8, y + j[1] * 4]]); ink('250,250,255', 0.65 * cl(k * 2 - r * 0.12), 1); } }
      for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 40], x = L + a * 1240, y = 162 + b * 80, h = (4 + c * 7) * k * (0.6 + b); path([[x - h * 0.6, y], [x - h * 0.2, y - h], [x + h * 0.2, y - h * 1.2], [x + h * 0.7, y]]); g.closePath(); fill('#dfe6fa'); ink('255,255,255', 1, 0.9); }
      beast(196, 220, 1.95, { kind: 'ass', ...DUN, na: 56, ha: 30 }, now); beast(330, 170, 0.62, { kind: 'ass', ...DUN, na: -18, ha: 60, face: -1 }, now); beast(40, 164, 0.5, { kind: 'ass', ...DUN, na: 44 }, now); beast(-180, 180, 0.9, { kind: 'ass', ...DUN }, now); beast(560, 184, 0.95, { kind: 'ass', ...DUN, face: -1 }, now);
    },
    city({ s, now }) {
      wash('#0b1026', '#3c3350'); hills(150, L, R, 0.7); land(156, '#2b2638', '#14131f', CLAYLINE); const k = ramp(s, 0.4, 3); glow(112, 130, 170, 80, '255,180,110', 0.55); town(112, 158, 0.92, now); for (const [x, y] of [[60, 104], [104, 92], [150, 100]]) arcs(x, y, -2.5, -0.64, 0.85 * k, now + x, 46, '255,190,130', 4);
      // 赶牲口的人和驮东西的驴
      const road = [[150, 176], [66, 172]]; for (const [x, y, z] of [[62, 180, 0.42], [98, 183, 0.44]]) { beast(x, y, z, { kind: 'ass', ...TAN, run: 0.6, t: now * 3 + x, na: 14, ha: 40, face: 1 }, now); g.beginPath(); g.roundRect(x - 9, y - 27, 17, 13, 4); fill('#7a5a40'); ink(CLAYLINE, 1, 1); } light(36, 170, 3, LAMP, 1); arcs(36, 170, -0.8, 0.8, 0.8, now, 34, LAMP, 3);
      crag([[128, 262], [170, 236], [206, 224], [330, 222], [420, 204], [520, 214], [640, 190], [R, 206]], 700, { seed: 140, f: '#1b2440' }); const kick = Math.max(0, Math.sin(now * 2.2)) * ramp(s, 2, 3);
      beast(276, 227, 1.72, { kind: 'ass', ...DUN, na: 62, ha: -6, run: 0.1, t: 1, tilt: 0.05 * kick }, now); for (const [x, h] of [[196, 13], [340, 15], [372, 12]]) grass(x, 226, h, 6, GREEN, 0.95, now);
    },
    range({ s, now }) {
      wash('#0b1532', '#3a5470'); glow(80, 90, 300, 110, '255,206,140', 0.35); const go = now * 16; const ridge = (y, h, f, sp, seed) => { const P = []; for (let x = L; x <= R; x += 14) { const u = x + go * sp + seed * 90; P.push([x, y - h * (0.5 + 0.32 * Math.sin(u * 0.012 + seed) + 0.2 * Math.sin(u * 0.031) + 0.06 * Math.sin(u * 0.11))]); } path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(f); path(P); ink(LAMP, 0.7, 1.2); for (let n = 1; n < 5; n++) { path(P.map(([x, y2]) => [x, y2 + n * n * 2.3])); ink(PALE, 0.26 - n * 0.045, 0.7); } return (x) => { const u = x + go * sp + seed * 90; return y - h * (0.5 + 0.32 * Math.sin(u * 0.012 + seed) + 0.2 * Math.sin(u * 0.031) + 0.06 * Math.sin(u * 0.11)); }; };
      ridge(150, 96, '#223154', 0.5, 1); const m = ridge(190, 74, '#1e3350', 1, 3); for (let n = 0; n < 26; n++) { const x = L + mod(n * 52 - go, 1240); grass(x, m(x) + 3, 8 + RND[n][0] * 8, 5, GREEN, 0.9, now); } const f = ridge(236, 34, '#18283f', 2.2, 5);
      for (let n = 0; n < 40; n++) { const x = L + mod(n * 31.4 - go * 2.2 + RND[n][1] * 12, 1240); grass(x, f(x) + 10 + RND[n][2] * 26, 12 + RND[n][3] * 12, 6, n % 4 ? GREEN : '206,226,140', 1, now); }
      const y = f(190) + 4; beast(190, y, 1.72, { kind: 'ass', ...DUN, run: 0.9, t: now * 4.2, na: 22, ha: 46 }, now); beast(330, m(330) + 3, 0.6, { kind: 'ass', ...DUN, run: 0.9, t: now * 4 + 1, na: 40 }, now); beast(66, m(66) + 3, 0.56, { kind: 'ass', ...DUN, run: 0.9, t: now * 4 + 2, na: -16, ha: 60 }, now);
    },
    /** 槽里添了草，野牛站在外面，掉头走开 */
    manger({ s, now }) {
      sky(1); moon(338, 60, 0.9); hills(206, L, R, 0.9); ground(212); const k = ramp(s, 2, 6.4);
      path([[-130, 216], [-128, 96], [88, 96], [90, 216]]); g.closePath(); fill('#3a3040'); ink(CLAYLINE, 1, 1.5); g.beginPath(); g.rect(-134, 90, 228, 9); fill('#4e4048'); ink(CLAYLINE, 1, 1.2); for (let n = 1; n < 12; n++) seg(-128, 99 + n * 9.6, 88, 99 + n * 9.6, CLAYLINE, 0.14, 0.7); g.beginPath(); g.rect(-30, 128, 106, 88); fill('#100d16'); ink(CLAYLINE, 1, 1.3); glow(24, 190, 70, 50, '255,190,110', 0.6); { seg(60, 128, 60, 140, CLAYLINE, 1, 1); ell(60, 143, 5, 3); fill('#7a5a40'); ink(GOLD, 1, 1); light(63, 138, 2.4, GOLD, 1); }
      g.beginPath(); g.moveTo(-18, 192); g.lineTo(72, 192); g.lineTo(64, 217); g.lineTo(-10, 217); g.closePath(); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n]; seg(-14 + a * 80, 194, -20 + a * 88 + (b - 0.5) * 16, 180 - c * 11, n % 3 ? '206,196,120' : GREEN, 0.95, 1.3); } g.beginPath(); g.moveTo(-18, 192); g.lineTo(72, 192); g.lineTo(64, 217); g.lineTo(-10, 217); g.closePath(); fill('#5c5466'); ink(LAMP, 1, 1.4); for (const q of [200, 208]) seg(-14, q, 68, q, PALE, 0.3, 0.8); path(bez(72, 200, 100, 224, 124, 220, 14)); ink('222,190,132', 1, 2.4); g.beginPath(); g.ellipse(132, 221, 9, 3.6, 0, 0, TAU); ink('222,190,132', 1, 2.2);
      const x = lerp(246, 266, k); beast(x, 222, 1.62, { kind: 'ox', ...DARKOX, horn: 1, run: 0.5 * Math.sin(Math.PI * k), t: k * 9, na: lerp(4, 16, k), ha: 34 }, now); if (s < 2) glow(x + 66, 150, 20, 14, LAMP, 0.25); for (const [u, h] of [[176, 9], [352, 13], [386, 16]]) grass(u, 224, h, 6, GREEN, 0.9, now);
    },
    /** 犁和断开的绳子留在犁沟里，野牛冲出去 */
    plough({ s, now }) {
      wash('#0f1634', '#4a4260'); glow(60, 130, 320, 110, '255,190,120', 0.4); hills(140, L, R, 0.9); land(144, '#4c3a36', '#1f1a24', CLAYLINE); const k = ramp(s, 1.4, 3), go = ramp(s, 1.6, 7);
      for (let n = -14; n < 20; n++) { const x0 = 150 + n * 17, x1 = 150 + (n * 17) * 4.4; seg(x0, 146, x1, 300, '20,14,20', 0.85, 2.6); seg(x0 + 1.6, 146, x1 + 7, 300, CLAYLINE, 0.4, 1); }
      // 木犁：一根弯木、一个扶手、一根长辕
      at(88, 226, 0, () => { const c = '236,196,146', f = '#6a4a32'; union([tube([[-30, 0, 2], [-12, 1, 5], [6, -5, 5], [28, -22, 3.6], [74, -38, 2.8], [104, -40, 2.4]], 7), tube([[-10, 0, 4], [-22, -22, 3.2], [-36, -44, 2.6], [-44, -46, 2.4]], 6)], { f, c, w: 1.3 }); path([[-34, 4], [-10, -6], [-8, 5]]); g.closePath(); fill('#a08a58'); ink(GOLD, 1, 1.2); seg(98, -50, 98, -30, c, 1, 4); });
      const e = [lerp(236, 206, k), lerp(170, 226, k)]; path(bez(186, 184, lerp(214, 176, k), lerp(180, 236, k), ...e, 18)); ink('222,190,132', 1, 2.6); if (k > 0.1) for (const q of [-0.5, 0, 0.5]) seg(...e, e[0] + 7, e[1] + q * 9, '222,190,132', 1, 1);
      const x = lerp(292, 306, go); dust(x - 40, 214, 100, go, now, 9); beast(x, 214, 1.36, { kind: 'ox', ...DARKOX, gallop: 1, run: 0.95 * go, t: now * 6, na: lerp(6, -6, go), ha: lerp(36, 26, go) }, now); if (k < 0.98) { path(bez(...e, lerp(262, 240, k), 150, x + 24, 146, 10)); ink('222,190,132', 1 - k, 2.4); }
    },
    /** 打谷场上谷捆堆着等人来运，野牛站在远远的山梁上 */
    thresh({ s, now }) {
      wash('#0d1434', '#5a4a62'); K.moon(168, 70, ramp(s, 0, 2)); const k = ramp(s, 0.4, 5); glow(230, 90, 220, 120, GOLD, 0.35); hills(166, L, R, 0.8);
      const H = [[L, 160], [-300, 130], [-180, 154], [-60, 140], [40, 154], [130, 146], [190, 124], [240, 116], [300, 116], [350, 130], [430, 118], [560, 146], [690, 120], [R, 148]]; crag(H, 700, { seed: 9, f: '#1d2340' }); beast(268, 119, 1.06, { kind: 'ox', ...DARKOX, na: 14, ha: 26 }, now);
      land(190, '#3c3040', '#1a1622', CLAYLINE); ell(150, 236, 178, 30); fill('#6a5240'); ink(CLAYLINE, 1, 1.5); ell(150, 236, 160, 25); ink(CLAYLINE, 0.4, 0.8); for (let n = 0; n < 80; n++) { const [a, b, c] = RND[n + 120], t = a * TAU, r = Math.sqrt(b); seg(150 + Math.cos(t) * r * 160, 236 + Math.sin(t) * r * 24, 150 + Math.cos(t) * r * 160 + 5 + c * 6, 235 + Math.sin(t) * r * 24, '240,206,130', 0.7, 1); }
      const sheaf = (x, y, z, r) => at(x, y, r, () => { g.scale(z, z); for (let n = -7; n <= 7; n++) { const u = n / 7; g.beginPath(); g.moveTo(u * 9, 0); g.quadraticCurveTo(u * 3, -17, u * 15, -38 + Math.abs(u) * 5); ink(n % 2 ? '240,206,130' : '206,160,84', 1, 1.8); ell(u * 15, -40 + Math.abs(u) * 5, 1.5, 3.4, u * 0.5); fill('#f2d488'); } seg(-5, -17, 5, -17, '120,80,44', 1, 3.4); });
      const S = [[40, 226, 1], [66, 222, 1.05], [92, 226, 1], [118, 222, 1.02], [52, 236, 1.1], [80, 238, 1.12], [108, 237, 1.1], [136, 236, 1.04]]; S.forEach(([x, y, z], n) => { if (k * 8 > n - 0.5) sheaf(x, y, z * cl(k * 8 - n + 0.5), (RND[n][0] - 0.5) * 0.16); });
      // 空着的拖车（木橇），绳子空空地放着
      at(236, 240, 0, () => { path([[-34, 0], [34, 0], [44, -8]]); ink('236,196,146', 1, 3.6); for (const x of [-26, -8, 10, 26]) seg(x, -1, x, -12, '236,196,146', 1, 2.4); seg(-32, -12, 34, -12, '236,196,146', 1, 3); path(bez(44, -8, 66, 8, 84, 0, 12)); ink('222,190,132', 1, 2.2); g.beginPath(); g.ellipse(94, 0, 10, 4, 0, 0, TAU); ink('222,190,132', 1, 2.2); });
    },
    wings({ s, now }) {
      wash('#10204a', '#8a6e74'); glow(200, 200, 460, 120, '255,206,150', 0.5); hills(196, L, R, 0.8); land(200, '#7a5c4c', '#33262c', CLAYLINE); const k = ramp(s, 0.2, 2);
      ostrich(140, 234, 1.62, { wing: 1, now, t: now * 5, run: 0.18 * k });
      // 飞着的鹳鸟
      at(306, 82 + Math.sin(now * 1.1) * 4, -0.08, () => { const q = Math.sin(now * 1.7), c = '250,246,255'; g.scale(1.15, 1.15); const wing = (e, far) => { const N = 9; for (let n = N; n >= 0; n--) { const u = n / N, p = tube([[-6 + u * 10 - 4, -2, 2], [-10 + u * 8 + e * 3, -24 - u * 8 + q * 6, 3], [-20 + u * 14 + e * 8, -44 - Math.sin(u * 2.4) * 12 + q * 14, 1.3]]); path(p); g.closePath(); fill(n < 6 ? (far ? '#1b1e34' : '#262a46') : far ? '#b8bcd4' : '#f0eefa'); ink(far ? PALE : c, 0.95, 0.8); } }; wing(1, 1); union([tube([[-24, 3, 2], [-10, 1, 6], [6, -1, 6], [18, -3, 3], [34, -7, 2.4], [42, -8, 3]])], { f: '#e6e4f4', c, w: 1 }); path([[43, -10.4], [63, -6], [43, -5.6]]); g.closePath(); fill('#d8705a'); ink('255,190,170', 1, 0.8); for (const e of [0, 3]) seg(-22, 3 + e, -52, 9 + e, '236,130,110', 1, 1.8); ell(42, -9, 0.8, 0.8); fill('#120c10'); wing(0, 0); });
      for (let n = 0; n < 14; n++) { const [a, b, c] = RND[n + 14]; grass(L + a * 1240, 212 + b * 40, 8 + c * 6, 5, '214,190,120', 0.8, now); }
    },
    eggs({ s, now }) {
      wash('#1a2550', '#b07c60'); glow(300, 150, 300, 150, '255,214,150', 0.75); light(330, 104, 15, GOLD, 1); hills(168, L, R, 0.7); land(172, '#a87c58', '#4a3430', '255,220,170'); const k = ramp(s, 0.4, 6.6);
      for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 55]; path(Array.from({ length: 9 }, (_, m) => [L + a * 1240 + m * 8, 180 + b * 90 + Math.sin(m * 0.9 + c * 9) * 1.4])); ink('255,226,180', 0.35, 0.8); }
      ostrich(lerp(196, 296, k), lerp(208, 184, k), lerp(1.1, 0.58, k), { t: now * 4.4, run: 0.5, now });
      for (let m = 0; m < 9; m++) { const u = m / 9; if (u < k) { const x = lerp(196, 290, u), y = lerp(212, 187, u); for (const e of [0, 5]) seg(x, y + e * 0.5, x + 5 * (1 - u * 0.5), y - 2 + e, '80,54,44', 0.9, 1.6); } }
      ell(118, 233, 82, 17); fill('#6a4a3a'); ink('255,220,170', 0.9, 1.3); ell(118, 235, 68, 12); fill('#4e362e'); for (const [x, y, r, q] of [[78, 226, 14, 0.2], [108, 221, 15, -0.2], [140, 223, 14.5, 0.3], [164, 230, 13, -0.1], [94, 236, 15, 0], [128, 238, 15.4, 0.15]]) egg(x, y, r, q);
      for (let n = 0; n < 7; n++) { const x = 62 + n * 19; path(Array.from({ length: 16 }, (_, m) => [x + Math.sin(m * 0.7 - now * 2.2 + n) * 3, 206 - m * 4.4])); ink('255,226,170', 0.55 * k, 1.3); } for (let n = 0; n < 22; n++) { const [a, b] = RND[n + 300]; ell(48 + a * 142, 244 + b * 8, 3, 1.5); fill('rgba(255,220,170,0.5)'); }
    },
    /** 走过来的大脚踩在蛋上 */
    step({ s, now }) {
      wash('#141c40', '#6a5060'); glow(200, 180, 420, 120, '255,196,140', 0.35); hills(150, L, R, 0.7); land(156, '#8a6650', '#3a2a2c', '255,220,170'); const k = ramp(s, 0.6, 2.6), cr = ramp(s, 2.4, 3.6);
      ell(200, 232, 122, 20); fill('#5c4036'); ink('255,220,170', 0.85, 1.3); for (const [x, y, r, q] of [[118, 222, 17, 0.2], [162, 232, 18, -0.15], [284, 224, 17, 0.25], [250, 236, 17, 0]]) egg(x, y, r, q, x === 250 ? cr * 0.6 : 0);
      egg(210, 222 + cr * 4, 18, 0.1, cr); if (cr > 0.4) for (const [x, y, q] of [[186, 226, -0.4], [238, 224, 0.6], [214, 236, 0.1]]) at(lerp(210, x, cr), lerp(222, y, cr), q, () => { path([[-9, 3], [-6, -7], [1, -4], [6, -9], [10, 2]]); g.closePath(); fill('#efe4cc'); ink('80,60,40', 1, 1.2); });
      // 野兽的腿：只看得见腿和蹄子，粗的、有毛的
      const leg2 = (x, y, far, lift) => { const C = [[x - 34, -60, 34], [x - 18, 40, 24], [x - 8, 96 - lift, 13], [x - 6, 150 - lift, 9.6], [x, y - 26 - lift, 11], [x + 2, y - 12 - lift, 14]]; const p = tube(C, 7); union([p], { f: far ? '#1a1826' : shade(-40, y, '#4a4058', '#221e2e'), c: DARKOX.c, a: far ? 0.6 : 1, w: 1.4 }); inside([p], () => { for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 180], u = -40 + b * (y + 20); seg(x - 50 + a * 80, u, x - 53 + a * 80, u + 10, DARKOX.c, 0.3, 0.9); } }); path([[x - 12, y - 13 - lift], [x + 16, y - 13 - lift], [x + 24, y - lift], [x + 5, y + 1 - lift], [x + 3, y - 6 - lift], [x + 1, y + 1 - lift], [x - 14, y - lift]]); g.closePath(); fill('#8a7a5a'); ink(GOLD, 1, 1.5); };
      leg2(330, 214, true, 8); leg2(66, 212, true, 0); leg2(206, 218 + cr * 4, false, lerp(84, 0, ease(k))); if (cr > 0 && cr < 1) for (let n = 0; n < 12; n++) { const t = (n / 11) * Math.PI; seg(210 - Math.cos(t) * (30 + cr * 30), 222 - Math.sin(t) * (14 + cr * 18), 210 - Math.cos(t) * (38 + cr * 34), 222 - Math.sin(t) * (18 + cr * 24), HOLY, 1 - cr, 1.6); } dust(236, 236, 70, 0.7 * cr, now, 30);
    },
    heedless({ s, now }) {
      wash('#101a3e', '#6e5668'); glow(60, 170, 360, 120, '255,196,140', 0.35); hills(176, L, R, 0.7); land(180, '#7e5e50', '#33262c', '255,220,170'); const k = ramp(s, 0.2, 7); rush(184, now, 26, CLAYLINE);
      const chick = (x, y, z, ph) => { const t = now * 8 + ph; at(x, y - Math.abs(Math.sin(t)) * 2, 0, () => { g.scale(z, z); const c = '250,226,180'; for (const e of [0, Math.PI]) { path([[-1, -13], [-1 + Math.sin(t + e) * 4 + 2, -7], [-1 + Math.sin(t + e) * 7, 0]]); ink('226,170,130', 1, 1.7); } union([tube([[-9, -17, 5], [-1, -18, 7.6], [5, -18, 5]]), tube([[4, -20, 3.4], [8, -28, 2.3], [9, -35, 2.4], [12, -36, 2]])], { f: '#a4825a', c, w: 1 }); for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 9]; seg(-9 + a * 13, -22 + b * 8, -12 + a * 13, -20 + b * 8, '70,50,36', 0.9, 1.1); } path([[13.4, -37], [17.6, -35.6], [13.4, -34.6]]); g.closePath(); fill('#c8a070'); ell(11.6, -36.4, 0.7, 0.7); fill('#120c08'); }); arcs(x + 16 * z, y - 38 * z, -0.7, 0.7, 0.7, now + ph, 18, '255,226,170', 3); };
      ostrich(lerp(262, 292, k), 216, 1.32, { t: now * 5, run: 0.62, now }); chick(lerp(84, 96, k), 228, 1.05, 0); chick(lerp(128, 142, k), 238, 1.12, 2); chick(lerp(48, 56, k), 240, 1.1, 4); 
      egg(-20, 236, 12, 0.3, 1); for (let n = 0; n < 12; n++) { const [a, b, c] = RND[n + 34]; grass(L + a * 1240, 192 + b * 60, 9 + c * 7, 5, '214,190,120', 0.8, now); }
    },
    race({ s, now }) {
      wash('#141a40', '#9a6a5c'); glow(380, 160, 420, 130, '255,206,140', 0.65); hills(176, L, R, 0.7); land(180, '#8a6450', '#38282c', '255,220,170'); rush(184, now, 210, '255,226,180'); const k = ramp(s, 0.4, 6);
      const hx = lerp(150, 66, k), ox = lerp(170, 278, k); dust(hx - 30, 222, 90, 1, now, 3); beast(hx, 216, 0.98, { kind: 'horse', ...BAY, gallop: 1, run: 1, t: now * 8, na: 30, ha: 26, after: (q) => { gear()(q); bridle(q); } }, now); light(hx - 6, 150 - Math.abs(Math.sin(now * 8)) * 4, 4.8, LAMP, 1);
      dust(ox - 26, 232, 120, 1, now, 20); ostrich(ox, 234, 1.42, { t: now * 9, run: 1, wing: 1, lean: 0.5, now, flapping: 0.7 }); for (let n = 0; n < 9; n++) seg(ox - 90 - RND[n][0] * 60, 110 + n * 11, ox - 52 - RND[n][1] * 20, 110 + n * 11, HOLY, 0.5 * k, 1.1);
    },
    /** 马的脖子和鬃毛，近看 */
    mane({ s, now }) {
      wash('#0b1230', '#4a3a50'); glow(150, 140, 360, 220, '255,190,120', 0.45); hills(262, L, R, 0.8); above(0.45, 150, 260); const k = ramp(s, 0.2, 3), c = BAY.c, f = shade(0, 280, '#9a5e3e', '#3a2422'), q = Math.sin(now * 2.2) * 1.5;
      const T = [252, 78 + q], M = [322, 142 + q]; const neck = tube([[92, 330, 118], [128, 226, 74], [186, 130, 41], [236, 84 + q, 26]], 9), head = tube([[246, 78 + q, 25], [272, 98 + q, 26], [300, 122 + q, 17], [320, 141 + q, 13.6], [327, 148 + q, 11]], 8), chest = tube([[-60, 330, 110], [60, 330, 120]], 5);
      const ear = (x, y, r, f2) => { const p = tube([[x, y + 8, 5], [x + r, y - 11, 6.4], [x + r * 2.2, y - 32, 0.8]], 8); union([p], { f: f2, c, w: 1.4 }); path(spline([[x + r * 0.6, y - 3], [x + r * 1.5, y - 20]], 5)); ink('60,34,30', 0.9, 3); }; ear(258, 58 + q, 5, '#4a2c26');
      const lock = (n, N, far) => { const u = n / N, r = RND[(n * 3 + (far ? 60 : 0)) % 300], a = lerp(250, 84, u) - 6, b = lerp(58 + q, 170, u ** 1.18) + (far ? -5 : 0), len = (78 + 40 * r[0]) * (0.7 + 0.3 * k), w1 = Math.sin(now * 2.6 - u * 6 + r[1] * 2) * 11, w2 = Math.sin(now * 2.6 - u * 6 + 1.2 + r[1] * 2) * 17; return tube([[a + 10, b + 6, 2.2], [a - len * 0.36, b - 11 + w1 * 0.5, 7.5], [a - len * 0.78, b + 4 + w1, 5], [a - len * 1.2, b + 26 + w2, 0.6]], 7); };
      for (let n = 0; n < 13; n++) { const p = lock(n, 13, true); path(p); g.closePath(); fill('#1c1218'); ink(GOLD, 0.45, 0.9); }
      union([chest, neck, head], { f, c, w: 1.7 });
      inside([chest, neck, head], () => { glow(214, 176, 50, 70, '18,10,14', 0.75); glow(150, 300, 150, 80, '18,10,14', 0.65); for (let n = 0; n < 12; n++) { path(spline([[lerp(214, 176, n / 11), lerp(112, 128, n / 11)], [lerp(208, 126, n / 11), lerp(176, 200, n / 11)], [lerp(236, 96, n / 11), 290]], 8)); ink(c, 0.16, 1); } path(spline([[252, 124 + q], [238, 112 + q], [240, 92 + q], [256, 82 + q]], 7)); ink('60,34,30', 0.85, 2); path(spline([[276, 112 + q], [296, 126 + q], [310, 140 + q]], 5)); ink(c, 0.3, 1.2); });
      ear(246, 56 + q, 3, '#8a5236'); at(276, 86 + q, 0.72, () => { path(spline([[-8, 1], [0, -5], [8, 0], [0, 4], [-8, 1]], 5)); g.closePath(); fill('#120a0c'); ink(c, 1, 1.5); ell(1.6, -1.2, 1.7, 1.4); fill('#fff2cc'); path(spline([[-11, -3], [-1, -9.5], [10, -4]], 6)); ink('60,34,30', 1, 2.2); }); at(323, 141 + q, 0.7, () => { ell(0, 0, 5, 3.2 + Math.max(0, Math.sin(now * 2.2)) * 1.2, 0.4); fill('#160c0e'); ink(c, 0.9, 1.2); }); path(spline([[331, 155 + q], [318, 158 + q], [306, 150 + q]], 6)); ink('60,34,30', 1, 2);
      for (let n = 0; n < 5; n++) { const t = mod(now * 0.45 + n / 5, 1); glow(334 + t * 40, 146 + q + t * 20, 8 + t * 22, 6 + t * 12, LAMP, 0.5 * (1 - t)); }
      for (let n = 0; n < 15; n++) { const p = lock(n, 15, false); path(p); g.closePath(); fill(n % 3 ? '#2a1a20' : '#4a2e2a'); ink(n % 2 ? GOLD : c, 0.95, 1.2); path(p.slice(2, Math.floor(p.length / 2) - 6).map(([x, y]) => [x + 1, y + 4])); ink(GOLD, 0.4, 0.8); } { const p = tube([[246, 54 + q, 4], [262, 58 + q, 6], [274, 68 + q + Math.sin(now * 2.6) * 1.5, 0.8]], 7); path(p); g.closePath(); fill('#2a1a20'); ink(GOLD, 0.95, 1.2); }
    },
    leap({ s, now }) {
      wash('#0e1534', '#5a4a5c'); glow(330, 150, 380, 140, '255,200,130', 0.5); hills(196, L, R, 0.9); land(200, '#4a4038', '#1c1a22', CLAYLINE); const c = mod(now * 0.42, 1), h = Math.sin(Math.PI * c), y = 222 - h * 66 - 8;
      const hop = (x, y0, z, ph) => { const u = mod(now * 0.5 + ph, 1), q = Math.sin(Math.PI * u), X = x + (u - 0.5) * 60; at(X, y0 - q * 44 * z, lerp(-0.5, 0.4, u), () => { g.scale(z, z); const cc = '206,226,140'; const op = q > 0.15; if (op) for (const e of [-0.3, 0.25]) { path(tube([[0, -2, 0.8], [-12, -9 + e * 14 + Math.sin(now * 40) * 1.5, 3], [-22, -9 + e * 22, 0.6]])); g.closePath(); fill('rgba(214,230,190,0.55)'); ink(cc, 0.8, 0.7); } path([[-3, 0], [-10 - q * 4, -8 + q * 12], [-17 - q * 9, 7]]); ink(cc, 1, 1.8); seg(3, 1, 5, 6, cc, 1, 1.1); seg(0, 1, 1, 6, cc, 1, 1.1); union([tube([[-15, 1, 1.2], [-4, 0, 2.6], [6, -1, 3], [10, 0, 2.2]])], { f: '#4e6a34', c: cc, w: 1 }); seg(10, -2, 19, -7, cc, 1, 0.8); ell(9.6, -0.8, 0.9, 0.9); fill('#120c08'); }); };
      for (const [x, y0, z, p] of [[70, 246, 1.2, 0.1], [130, 254, 1.4, 0.6], [320, 250, 1.3, 0.35], [366, 236, 1, 0.8], [30, 232, 0.9, 0.45], [262, 258, 1.4, 0.95], [-90, 240, 1.2, 0.2], [-200, 250, 1.3, 0.7], [480, 246, 1.2, 0.5], [610, 252, 1.3, 0.05]]) hop(x, y0, z, p);
      ell(196, 226, 60 - h * 18, 6 - h * 2); fill('rgba(8,8,16,0.6)'); const pose = lerp(-0.34, 0.3, c); war(196, y + 4, 1.72, { gallop: 1, run: 1, t: 1.15 + c * 0.9, na: 50, ha: 34, tilt: pose, gear: 0, after: ({ M }) => { for (let n = 0; n < 6; n++) { const t = mod(now * 0.9 + n / 6, 1); glow(M[0] + 4 + t * 24, M[1] + 3 + t * 9, 4 + t * 12, 3 + t * 7, LAMP, 0.7 * (1 - t)); } } }, now); dust(120, 228, 80, 0.8 * (1 - h), now, 40);
    },
    paw({ s, now }) {
      wash('#0d1430', '#54415a'); glow(370, 170, 260, 140, '255,160,110', 0.5); crag([[L, 40], [-340, 24], [-240, 62], [-140, 48], [-40, 92], [30, 116], [84, 158], [120, 200]], 700, { seed: 3, f: '#1a2242' }); crag([[250, 200], [290, 168], [330, 136], [390, 112], [470, 62], [570, 76], [680, 36], [R, 60]], 700, { seed: 130, f: '#1a2242' }); land(200, '#4a3a3c', '#1c1822', CLAYLINE); const k = ramp(s, 0.4, 5);
      for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n + 260], x = 306 + n * 21 + a * 8, y = 214 + b * 12, h = 54 + c * 26; seg(x, y, x - 14 - b * 8, y - h, CLAYLINE, 1, 1.7); at(x - 14 - b * 8, y - h, -0.26, () => { path([[-3, 0], [0, -13], [3, 0]]); g.closePath(); fill('#c8d8f8'); ink(HOLY, 1, 0.9); }); const gl = cl(Math.sin(now * 2 + n * 1.7) * 3 - 2); light(x - 17 - b * 8, y - h - 8, 1.6, HOLY, gl * k); light(x + 3, y - 14, 2.4, RED, 0.9); }
      war(166, 226, 1.92, { paw: 1, na: 58, ha: 46, run: 0.04, t: 0.6 }, now); const q = Math.max(0, Math.sin(now * 4.4)); for (let n = 0; n < 14; n++) { const [a, b, c] = RND[n + 5], t = mod(now * 0.7 + a, 1); ell(206 - t * (30 + b * 60), 226 - Math.sin(Math.PI * t) * (12 + c * 26), 2.2 - t, 1.8 - t); fill(`rgba(${CLAYLINE},${0.95 * (1 - t)})`); } ell(210, 229, 24, 4.4); fill('#120e16'); ink(CLAYLINE, 0.9, 1.1); dust(200, 230, 70, 0.5 + 0.5 * q, now, 60);
    },
    spears({ s, now }) {
      wash('#120f28', '#5e3c46'); glow(330, 150, 330, 160, '255,150,100', 0.5); hills(190, L, R, 0.6); land(196, '#46343a', '#1a151e', CLAYLINE); rush(200, now, 170, CLAYLINE); const k = ramp(s, 0.2, 5);
      for (let n = 0; n < 11; n++) { const t = mod(now * 0.32 + n * 0.27, 1), x = lerp(620, -260, t), y = 40 + mod(n * 47, 128) + t * 22; spear(x + 60, y, 58, Math.PI + 0.1 - 0.16 * t, HOLY, 0.95, 1.8); seg(x + 66, y - 1, x + 118, y - 5, HOLY, 0.35, 1); }
      dust(110, 226, 120, 1, now, 70); war(168, 224, 1.84, { gallop: 1, run: 1, t: now * 7.4, na: 36, ha: 26, quiver: 1 }, now);
      for (let n = 0; n < 5; n++) { const x = 330 + n * 25 + (n > 2 ? 40 : 0), y = 150 + (n % 2) * 26, r = -2.5 - (n % 3) * 0.16 + Math.sin(now * 2 + n) * 0.06; at(x, y + 24, r + Math.PI / 2, () => { path([[-3, 0], [-3.4, -40], [0, -50], [3.4, -40], [3, 0]]); g.closePath(); fill(shade(-50, 0, '#dfe9ff', '#7288b8')); ink(HOLY, 1, 1.1); seg(0, -4, 0, -40, '90,110,160', 0.8, 0.9); seg(-7, 1, 7, 1, GOLD, 1, 3.4); seg(0, 2, 0, 12, CLAYLINE, 1, 3.6); }); light(x + 3, y + 40, 3, RED, 0.95); }
    },
    swallow({ s, now }) {
      wash('#0d1230', '#7a4e4a'); glow(400, 150, 460, 150, '255,190,110', 0.7); hills(170, L, R, 0.7); land(174, '#7a5444', '#2a1e22', '255,214,160'); const k = ramp(s, 0.2, 5);
      // 地像一条布，从远处被扯过来、收到马的脚下
      for (let n = 0; n < 17; n++) { const u = (n - 8) / 8, P = Array.from({ length: 40 }, (_, m) => { const t = m / 39; return [lerp(820, 196, t), lerp(238 + u * 62, 230 + u * 3, t ** (2.6 - 1.4 * k)) + Math.sin(t * 26 + now * 10 + n * 0.3) * 2.4 * k * (1 - t)]; }); path(P); g.strokeStyle = (() => { const z = g.createLinearGradient(190, 0, 330, 0); z.addColorStop(0, 'rgba(255,226,180,0)'); z.addColorStop(1, n % 3 ? 'rgba(226,182,140,0.75)' : 'rgba(255,246,222,0.85)'); return z; })(); g.lineWidth = 1.5; g.stroke(); } for (let n = 0; n < 30; n++) { const [a, b, c] = RND[n + 230], t = mod(a + now * 0.55, 1); ell(lerp(820, 200, t), 236 + (b - 0.5) * 116 * (1 - t ** (2.6 - 1.4 * k)), 1.4 + 5 * c, 1 + 2.4 * c); fill(`rgba(${CLAYLINE},0.9)`); } rush(236, now, 300, '255,226,180');
      // 右上角的号角声
      at(372, 92, 0, () => { union([tube([[34, 14, 2], [20, 12, 3], [4, 4, 5], [-10, -8, 8.4], [-16, -20, 10]], 8)], { f: '#7a6238', c: HOLY, w: 1.3 }); ell(-17, -22, 10.4, 4.6, -0.42); fill('#2a1e14'); ink(HOLY, 1, 1.3); for (const [x, y] of [[4, 4], [18, 11]]) seg(x - 2, y - 6, x + 3, y + 6, GOLD, 1, 2); }); arcs(352, 72, 2.2, 4.1, 1, now, 170, GOLD, 6);
      dust(96, 230, 130, 1, now, 90); const j = Math.sin(now * 23) * 0.7; war(150 + j, 226, 1.9, { gallop: 1, run: 1.05, t: now * 9, na: 24, ha: 22 }, now);
    },
    aha({ s, now }) {
      wash('#0b1028', '#4e3240'); const k = ramp(s, 0.6, 5); hills(150, L, R, 0.6); land(156, '#2f2832', '#15121a', CLAYLINE); glow(318, 146, 170, 60, '255,130,80', 0.8 * (0.7 + 0.3 * k));
      // 远处的战场：两边的光点、矛、扬起的尘土
      for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 310], e = n % 2 ? 1 : -1, x = 318 + e * (6 + a * a * 96), y = 152 + b * 14, j = Math.sin(now * 5 + n * 2) * 1.6; seg(x + j, y, x + j - e * 5, y - 10, LAMP, 0.8, 0.8); light(x + j, y, 1.3, e > 0 ? RED : LAMP, 0.95); } for (let n = 0; n < 12; n++) { const [a, b] = RND[n + 370], t = mod(now * 0.12 + a, 1); glow(250 + b * 140, 142 - t * 50, 20 + t * 30, 14 + t * 18, CLAYLINE, 0.4 * (1 - t)); }
      arcs(318, 140, 2.75, 3.9, 0.95, now, 210, GOLD, 6); for (let n = 0; n < 3; n++) { const P = Array.from({ length: 40 }, (_, m) => { const u = m / 39; return [lerp(300, 196, u), lerp(136, 112, u) + n * 7 + Math.sin(u * 11 - now * 3 + n * 2) * 5 * (1 - u * 0.5)]; }); path(part(P, k)); ink(CLAYLINE, 0.75, 1.3); }
      crag([[L, 214], [-260, 222], [-80, 216], [60, 224], [190, 224], [226, 236], [262, 262], [300, 300]], 700, { seed: 27, f: '#1c1d36' }); war(110, 230, 1.98, { na: 62, ha: -2 + Math.sin(now * 2.4) * 3, run: 0.12, t: now * 3, after: ({ M }) => { for (let n = 0; n < 5; n++) { const t = mod(now * 0.8 + n / 5, 1); glow(M[0] + 3 + t * 16, M[1] + t * 3, 3 + t * 9, 2 + t * 6, LAMP, 0.65 * (1 - t)); } } }, now);
    },
    /** 鹞鹰一只跟一只往南去：身后是北边的雪山，前面是暖的海边 */
    south({ s, now }) {
      wash('#26355e', '#3c5a7c', -100, 80); const go = now * 7; for (let r = 0; r < 2; r++) for (let n = 0; n < 26; n++) { const [a, b] = RND[n + r * 40], x = L + n * 50 + r * 24, h = (r ? 26 : 38) + a * 22, w = 34 + b * 12, y = r ? 60 : 54, t = x + (b - 0.5) * 14; path([[x - w, y], [x - w * 0.45, y - h * 0.56], [t, y - h], [x + w * 0.4, y - h * 0.5], [x + w, y]]); g.closePath(); fill(r ? '#54709e' : '#46608e'); path([[x - w * 0.6, y - h * 0.42], [x - w * 0.45, y - h * 0.56], [t, y - h], [x + w * 0.4, y - h * 0.5], [x + w * 0.24, y - h * 0.42], [x + w * 0.08, y - h * 0.62], [x - w * 0.12, y - h * 0.36], [x - w * 0.3, y - h * 0.54]]); g.closePath(); fill('#e6eefc'); path([[x - w, y], [x - w * 0.45, y - h * 0.56], [t, y - h], [x + w * 0.4, y - h * 0.5], [x + w, y]]); ink('255,255,255', 0.85, 1.1); path([[t, y - h], [t + 3, y - h * 0.55], [t - 2, y - 4]]); ink('70,100,150', 0.6, 0.9); }
      g.fillStyle = shade(56, 210, '#3e5a62', '#7a6a4c'); g.fillRect(L, 56, R - L, 160); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 110], y = 62 + b * 140, w = 14 + c * 40; path(Array.from({ length: 8 }, (_, m) => [L + a * 1240 + (m / 7) * w, y + Math.sin(m + c * 9) * 1.6])); ink(b > 0.5 ? CLAYLINE : GREEN, 0.4, 1); } const riv = spline([[150, 56], [172, 90], [140, 124], [190, 160], [168, 212]], 9); path(riv); ink('80,130,190', 1, 6); path(riv); ink(LAMP, 0.8, 1);
      const co = Array.from({ length: 63 }, (_, n) => { const x = L + n * 20; return [x, 214 + 8 * Math.sin(x * 0.021) + 5 * Math.sin(x * 0.06)]; }); path(co); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1f4a7a'); path(co); ink(HOLY, 1, 2); for (let n = 1; n < 6; n++) { path(co.map(([x, y]) => [x, y + n * 9 + Math.sin(x * 0.05 + now + n) * 2])); ink(LAMP, 0.5 - n * 0.06, 1); } glow(200, 300, 420, 90, '255,206,140', 0.7);
      const k = ramp(s, 0, 7); const fly = (x, y, z, ph) => { const Y = lerp(-40, 0, k) + y; ell(x + 26 * z, Y + 46 * z, 26 * z, 5 * z); fill('rgba(10,16,30,0.24)'); bird(x + Math.sin(now * 0.7 + ph) * 4, Y, z, { kind: 'hawk', rot: Math.PI + 0.1 * Math.sin(now * 0.5 + ph), flap: Math.sin(now * 1.4 + ph) * 0.3, c: '255,240,214' }); };
      fly(320, 70, 0.62, 1); fly(92, 82, 0.7, 2.4); fly(206, 146, 1.42, 0); fly(-70, 120, 0.8, 4); fly(-230, 90, 0.7, 3); fly(470, 130, 0.85, 5); fly(640, 96, 0.7, 2);
    },
    nest({ s, now }) {
      sky(1); glow(120, 60, 260, 160, '140,170,240', 0.35); hills(262, L, R, 0.8); const k = ramp(s, 0.2, 5.4); crag([[230, 700], [236, 260], [226, 214], [246, 168], [238, 132], [262, 108], [348, 106], [366, 128], [420, 60], [470, 74], [520, 10], [600, 40], [680, -20], [R, 20]], 700, { seed: 200, f: '#1f2a4c' }); crag([[L, 180], [-330, 150], [-230, 200], [-130, 176], [-40, 226], [30, 262], [60, 300]], 700, { seed: 31, f: '#182240' }); K.clouds(0.5); for (let n = 0; n < 9; n++) glow(-300 + n * 130 + Math.sin(now * 0.2 + n) * 14, 252, 100, 24, LAMP, 0.3);
      nestAt(304, 110, 1.05); eaglet(290, 104, 0.95, now, 0); eaglet(316, 102, 0.85, now, 2);
      const P = spline([[40, 250], [90, 190], [110, 132], [160, 92], [196, 78]], 12), [x, y] = along(P, k); path(part(P, k)); ink(HOLY, 0.28, 1); const fl = Math.sin(now * 4.4) * 0.8 * (1 - k * 0.5); bird(x, y, lerp(0.7, 1.18, k), { kind: 'eagle', rot: lerp(0.5, 1.15, k), flap: fl, c: '250,226,184' }); if (k > 0.5) at(x + 24, y + 6, 0.3, () => { seg(-16, 0, 16, 2, CLAYLINE, 1, 2.2); seg(4, 0, 11, -6, CLAYLINE, 1, 1.5); });
    },
    gaze({ s, now }) {
      wash('#0d1638', '#4e6284'); glow(330, 176, 360, 90, '255,210,150', 0.5); const k = ramp(s, 0.6, 5); // 远远的地：山、河、平原，小得像撒了一把米
      hills(186, L, R, 0.7); land(188, '#34506a', '#1a2a44', LAMP); const riv = spline([[330, 189], [300, 198], [352, 210], [270, 226], [340, 260]], 8); path(riv); ink('90,140,200', 1, 3.4); path(riv); ink(LAMP, 0.8, 0.8); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 140]; grass(L + a * 1240, 192 + b * b * 70, 2 + b * 5, 3, GREEN, 0.7, now); }
      const hare = [312 + Math.sin(now * 0.9) * 5, 206]; path([[158, 78], [hare[0] - 34, hare[1] + 2], [hare[0] + 34, hare[1] + 2]]); g.closePath(); const q = g.createLinearGradient(156, 78, ...hare); q.addColorStop(0, `rgba(255,236,190,${0.05 * k})`); q.addColorStop(0.35, `rgba(255,236,190,${0.2 * k})`); q.addColorStop(1, `rgba(255,236,190,${0.24 * k})`); g.fillStyle = q; g.fill(); glow(...hare, 30 * k, 15 * k, GOLD, 0.8); at(hare[0], hare[1], 0, () => { union([tube([[-5, -2, 2.4], [1, -3, 2.8], [5, -4, 1.8]]), tube([[5, -6, 1.7], [7, -5.6, 1.2]]), tube([[4.4, -7, 0.7], [2.4, -12, 0.6]])], { f: '#c8b08c', c: HOLY, w: 0.7 }); });
      crag([[L, 210], [-330, 160], [-250, 196], [-160, 140], [-70, 176], [-10, 150], [36, 168], [70, 186], [170, 188], [186, 210], [176, 250], [190, 320]], 700, { seed: 88, f: '#1d2847' }); perched(128, 188, 1.86, now, 1, k);
    },
    /** 打过仗的地上散着兵器和熄掉的光圈；鹰在上面打转，崖上的窝里雏鸟张着嘴 */
    slain({ s, now }) {
      wash('#0e1022', '#4c3038'); glow(120, 170, 400, 110, '220,110,80', 0.45); hills(166, L, R, 0.6); land(170, '#33272e', '#131018', CLAYLINE); const k = ramp(s, 0.4, 4);
      for (let n = 0; n < 34; n++) { const [a, b, c, d] = RND[n + 270], x = L + a * 1240, y = 180 + b * 66, z = 0.6 + b * 0.7; if (x > 286 && x < 420) continue; if (n % 3 === 0) spear(x, y, 34 * z, -0.12 + d * 0.3 + (c > 0.5 ? Math.PI : 0), PALE, 0.8, 1.6); else if (n % 3 === 1) { ell(x, y, 11 * z, 4.6 * z, d - 0.5); fill('#5a3c2c'); ink(CLAYLINE, 0.95, 1.5); for (const q of [-5, 0, 5]) seg(x + q * z - 2, y - 3.4 * z, x + q * z + 2, y + 3.4 * z, CLAYLINE, 0.6, 0.9); } else { seg(x, y + 2, x + 5 - c * 10, y - 34 * z, CLAYLINE, 0.9, 1.6); } }
      for (let n = 0; n < 22; n++) { const [a, b, c] = RND[n + 200], x = -300 + a * 580 + (n % 4 === 0 ? 480 : 0), y = 182 + b * 58; ring(x, y, 3.4 + c * 1.6, LAMP, 0.7, 1.3); }
      const C = [158, 86]; for (let n = 0; n < 3; n++) { const t = now * 0.42 + n * 2.1, x = C[0] + Math.cos(t) * (72 - n * 10), y = C[1] + n * 7 + Math.sin(t) * 30; bird(x, y, (n ? 0.5 : 0.96) * (0.9 + 0.12 * Math.sin(t)), { kind: 'eagle', rot: t + Math.PI + (Math.cos(t) > 0 ? 0 : 0), flap: Math.sin(now * 1.8 + n) * 0.22, c: '250,226,184', a: n ? 0.8 : 1 }); } for (let n = 0; n < 2; n++) { g.beginPath(); g.ellipse(C[0], C[1] + 6, 72 - n * 12, 30 - n * 5, 0, now * 0.42 - 1.8, now * 0.42 - 0.35); ink(HOLY, 0.35, 1); }
      crag([[284, 700], [290, 240], [282, 196], [300, 160], [312, 146], [376, 144], [392, 168], [440, 90], [520, 110], [610, 40], [700, 80], [R, 30]], 700, { seed: 55, f: '#1d2442' }); nestAt(344, 148, 0.9); eaglet(332, 142, 0.9, now, 0); eaglet(355, 141, 0.8, now, 1.6);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
