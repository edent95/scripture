// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记上》第 1 章故事版的画面：哈拿求子。
// 光：哈拿 = 淡粉，以利加拿 = 天青，毗尼拿 = 淡紫（孩子是小的淡紫），撒母耳 = 暖白（没有出生以前只是一个空圈），以利 = 橙，
// 以利的两个儿子 = 黄绿，以色列人 = 蓝白。上帝不画样子，只有从上面来的金光。
// 后面几章共用的布景也在这里：shiloh(K) 给出示罗的帐幕（外面、门口、里面）、灯台、约柜、石坛、军营、公牛、陶盆、椅子……从这一章 import。
// 那时还没有圣殿，也没有王：示罗的圣所画成石头矮墙上搭的帐幕，前面两根木门柱、两扇木门。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { props } from '../genesis-kit.js';
import { lukeProps } from './luke-1.js';

export const HANNAH = '246,170,196', ELKANAH = '120,204,220', PENINNAH = '184,164,232', SAMUEL = '255,240,214', ELI = '240,156,90', SONS = '190,200,96', FOE = '226,104,80';
const STONE = '222,204,170', WOOD = '196,150,100', GOAT = '170,150,146', LINEN = '214,222,240';
const RND = (() => { const r = seeded(1101); return Array.from({ length: 400 }, () => r()); })();

export function shiloh(K) {
  const { g, at, ell, fill, ink, jar, light, path, seg, ring, sky, dawn, palm } = K;
  const base = lukeProps(K), { ox, sheep } = props(K), { box, quad, fade, haze, shape, one } = base;
  const day = (k) => { sky(1 - k * 0.8); dawn(k); };
  /** 山地：几道山脊加一片地，gy 地平线 */
  const land = (gy, a = 0.8) => { base.far(gy, a); base.ground(gy, '#172241'); };
  /** 镜头：把 (cx, cy) 放大 z 倍放到画面 (200, ty) */
  const cam = (z, cx, cy, ty, f) => { g.save(); g.translate(200, ty); g.scale(z, z); g.translate(-cx, -cy); f(); g.restore(); };
  /** 泪：一滴，从光点旁边单独落到 y1，隔一会儿再一滴；不成对，地上不画水纹（成对加水纹会像坐着的人） */
  const tears = (x, y, y1, now, a = 1) => { for (const d of [0, 0.5]) { const t = (((now * 0.3 + d) % 1) + 1) % 1, v = lerp(y + 8, y1, t * t); fade(a * Math.sin(Math.PI * Math.min(1, t * 1.05)), () => { shape([[x + 4, v - 5], [x + 7, v + 1, x + 4, v + 2.6], [x + 1, v + 1, x + 4, v - 5]]); fill(`rgba(${LAMP},0.95)`); }); } };
  /** 刚出生的孩子：芦苇编的浅篮子里铺一块布，光在正中间（裹成长条会像人身） */
  const swaddled = (x, y, k, c, now, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, 0, 60, 42, 0.9, c); ell(0, 3, 36, 12); fill('#5a4a34'); ink('226,190,132', 1, 1.3); ell(0, 2, 30, 8.6); fill('#d5cdb8'); ink('255,248,232', 0.9, 1); for (const e of [-20, -12, 13, 21]) seg(e, -3, e * 1.12, 7, '146,126,100', 0.7, 1); light(0, 0, 7.2 * (1 + 0.04 * Math.sin(now * 2.4)), c, 1); shape([[-36, 4], [-30, 19, 0, 20], [30, 19, 36, 4], [28, 13, 0, 14], [-28, 13, -36, 4]]); g.closePath(); fill('#6a563a'); ink('226,190,132', 1, 1.2); for (let n = -6; n <= 6; n++) seg(n * 5, 14 - Math.abs(n) * 0.7, n * 4.6, 19.4 - Math.abs(n) * 1.1, '226,190,132', 0.6, 0.9); }));
  /** 王冠：一道窄金额带，贴着光点的上沿（那时没有带尖齿的王冠）。戴在半径 r 的光点上：crown(x, y - r * 1.2, r / 8.5) */
  const crown = (x, y, k = 1, a = 1) => fade(a, () => { const cy = y + 10.2 * k, B = (r, c, v, w) => { g.beginPath(); g.arc(x, cy, r * k, -2.55, -0.59); ink(c, v, w * k); }; B(11.6, '120,84,34', 1, 4.4); B(11.6, GOLD, 1, 3.2); B(12.6, '255,240,204', 0.9, 0.7); for (const [e, z] of [[-0.62, 0.8], [0, 1.25], [0.62, 0.8]]) { ell(x + Math.sin(e) * 11.6 * k, cy - Math.cos(e) * 11.6 * k, z * k, z * k); fill('rgb(255,250,232)'); } });
  /** 没有戴着的王冠：放在地上、椅子上、半空里的一个金环，底边中间在 (x, y) */
  const circlet = (x, y, k = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); ell(0, -7, 10.5, 3.7); fill('#4a3a1e'); ink('176,136,66', 1, 1); g.beginPath(); g.ellipse(0, -7, 10.5, 3.7, 0, Math.PI, 0, true); g.lineTo(10.5, -3.6); g.ellipse(0, -3.6, 10.5, 3.7, 0, 0, Math.PI); g.closePath(); fill('#d9ae5c'); ink('255,240,204', 1, 0.9); ell(0, -1.6, 1.6, 1.5); fill('rgb(255,248,226)'); }));
  /** 散落的小光点：在以 (x, y) 为心、半径 r0–r1、角度 a0–a1 的一片里慢慢往外飘；上帝说话、声音传开都用它，不画一圈圈的弧 */
  const motes = (x, y, r0, r1, a0, a1, now, a = 1, { n = 26, flow = 0.06, c = GOLD, k = 1 } = {}) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const q = (((RND[m * 3 + 40] + now * flow) % 1) + 1) % 1, th = lerp(a0, a1, (m + RND[m * 3 + 41]) / n), r = lerp(r0, r1, q), z = (0.9 + RND[m * 3 + 42] * 1.3) * k, u = a * Math.sin(Math.PI * q), X = x + Math.cos(th) * r, Y = y + Math.sin(th) * r; if (m % 3 === 0) haze(X, Y, z * 5, z * 5, 0.8 * u, c); ell(X, Y, z, z); fill(`rgba(${m % 3 ? c : '255,240,204'},${Math.min(1, u)})`); } };
  /** 从上面来的金光：一片柔光，里面散着小光点 */
  const above = (x, a, now, y = -90) => { if (a <= 0.01) return; haze(x, y + 70, 260, 140, 1.3 * a); haze(x, y + 80, 130, 110, 0.6 * a); motes(x, y, 74, 200, Math.PI * 0.16, Math.PI * 0.84, now, a, { n: 34, flow: 0.045 }); };
  /** 屋里：窗是泥砖墙上一个窄窗洞，上面压一根木过梁（不是方窗框）。win 窗的中间 */
  const room = (now, { win = null, view = null, ...rest } = {}) => {
    base.room(now, rest); if (win === null) return;
    const H = () => { g.beginPath(); g.moveTo(win - 11, 80); g.lineTo(win + 12, 79); g.lineTo(win + 11, 98); g.lineTo(win + 13, 120); g.lineTo(win - 13, 121); g.lineTo(win - 12, 99); g.closePath(); };
    for (let r = 0; r < 5; r++) for (const e of [-1, 1]) for (let m = 0; m < 2; m++) { const w = m ? 15 : 9 + (r % 2) * 6, d = m ? 13 + 9 + (r % 2) * 6 + 1 : 13; g.beginPath(); g.roundRect(e < 0 ? win - d - w : win + d, 77 + r * 9, w, 8.4, 2.4); fill((r + m) % 2 ? 'rgba(64,56,76,0.75)' : 'rgba(72,62,80,0.75)'); ink('222,158,118', m ? 0.14 : 0.26, 0.7); }
    g.save(); H(); fill('#0a1022'); g.clip(); view?.(); shape([[win - 11, 78], [win - 5, 98, win - 9, 122], [win - 15, 122], [win - 15, 78]]); g.closePath(); fill('#2c2430'); g.restore(); H(); ink('222,158,118', 0.8, 1.3);
    g.beginPath(); g.roundRect(win - 21, 73, 42, 5.6, 2.4); fill('#5a4430'); ink(WOOD, 1, 1.1); g.beginPath(); g.roundRect(win - 18, 120, 36, 5, 2); fill('#54434a'); ink('222,158,118', 0.8, 1);
  };
  /** 矮而宽的木椅，编的座面，座面在 (x, y) 上面 30 高 */
  const seat = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-22, 15]) { box(e, -24, 7, 24, '#5c4028', WOOD, 1, 1); } box(-17, -9, 34, 4, '#4a3424', WOOD, 0.8, 0.8); g.beginPath(); g.roundRect(-26, -30, 52, 8, 2.5); fill('#6a4a2e'); ink('236,190,130', 1, 1.2); for (let n = 0; n < 11; n++) seg(-23 + n * 4.4, -29, -20 + n * 4.4, -23, '236,190,130', 0.55, 0.8); });
  /** 陶盆，里面几块煮过的肉；full 剩几成 */
  const bowl = (x, y, k = 1, full = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 5; n++) if (n < full * 5) { ell(-8 + n * 4, -9 - (n % 2) * 3, 4.6, 3.6, n); fill('#a8644a'); ink('244,190,150', 1, 0.8); } shape([[-15, -8], [-12, 1, -6, 1], [6, 1], [12, 1, 15, -8]]); g.closePath(); fill('#7a5236'); ink('240,196,140', 1, 1.2); seg(-13, -4, 13, -4, '240,196,140', 0.5, 0.7); }));
  /** 皮袋：一整张羊皮缝的，口用绳扎住 */
  const skin = (x, y, k = 1, a = 0) => at(x, y, a, () => { g.scale(k, k); shape([[-16, -2], [-24, -16, -10, -22], [2, -25, 12, -20], [20, -27], [24, -21], [17, -14], [20, -2, 10, 0], [-6, 3, -16, -2]]); g.closePath(); fill('#6a3f34'); ink('232,170,140', 1, 1.2); seg(13, -21, 18, -14, GOLD, 1, 1.8); seg(-14, -2, -18, 4, '232,170,140', 1, 2.2); seg(8, 0, 11, 5, '232,170,140', 1, 2.2); for (let n = 0; n < 4; n++) seg(-10 + n * 5, -16, -8 + n * 5, -6, '232,170,140', 0.35, 0.7); });
  /** 布口袋（面粉） */
  const sack = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-10, 0], [-15, -14, -5, -21], [-8, -28], [8, -28], [5, -21], [15, -14, 10, 0]]); g.closePath(); fill('#8d8064'); ink('244,232,200', 1, 1.2); seg(-6, -21, 6, -21, GOLD, 1, 1.8); for (const e of [-5, 0, 5]) seg(e, -17, e * 1.2, -3, '244,232,200', 0.35, 0.7); });
  /** 火，根在 (x, y) */
  const fire = (x, y, k, now, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, -10, 62, 50, 0.9, '255,170,90'); for (const [e, h, c] of [[-10, 20, 'rgba(226,120,60,0.95)'], [9, 22, 'rgba(226,120,60,0.95)'], [-4, 30, 'rgba(240,160,80,0.95)'], [5, 27, 'rgba(240,160,80,0.95)'], [0, 18, 'rgba(255,228,150,1)']]) { const w = Math.sin(now * 6 + e) * 2.4, q = h * (1 + 0.1 * Math.sin(now * 8 + e * 2)); shape([[e - 6, 0], [e - 8, -q * 0.5, e + w, -q], [e + 8, -q * 0.5, e + 6, 0]]); fill(c); } }));
  /** 烟：一缕缕往上，越高越淡 */
  const smoke = (x, y, h, now, a = 1, w = 1) => { if (a <= 0.01) return; for (let n = 0; n < 5; n++) { const P = []; for (let q = 0; q <= 1.001; q += 0.06) P.push([x + (n - 2) * 5 * w + Math.sin(q * 6 - now * 0.9 + n) * (2 + q * 15) * w, y - q * h * (0.8 + 0.05 * n)]); for (let m = 0; m < P.length - 1; m++) seg(...P[m], ...P[m + 1], '206,214,236', 0.5 * a * (1 - m / P.length), 1.7); } };
  /** 坛：没有凿过的石头垒的方台，上面一堆柴、一把火。底边中间在 (x, y) */
  const stoneAltar = (x, y, k, now, { fire: f = 1, smoke: s = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); if (s) smoke(0, -58, 150, now, s);
    for (let r = 0; r < 4; r++) { const N = 7 - (r > 2), w = 78 - r * 4; for (let n = 0; n < N; n++) { const q = RND[r * 9 + n], e = -w / 2 + ((n + 0.5) * w) / N + (q - 0.5) * 3; g.beginPath(); g.roundRect(e - w / N / 2 + 0.4, -(r + 1) * 9.5 + (q - 0.5) * 1.4, w / N - 0.8, 9.2, 3.6); fill(q > 0.5 ? '#46506c' : '#39425f'); ink(STONE, 0.85, 0.9); } }
    for (const [a, b, t] of [[-26, -40, 0.12], [-22, -44, -0.1], [-24, -48, 0.06]]) at(a, b, t, () => { g.beginPath(); g.roundRect(0, -3, 50, 5.4, 2.6); fill('#5c4028'); ink(WOOD, 1, 0.9); }); if (f) fire(0, -48, 1.05, now, f);
  });
  /** 约柜：包金的木箱，长 2.5 肘、高 1.5 肘；盖上两只翅膀对着翅膀，两根抬它的杠。底边中间在 (x, y) */
  const ark = (x, y, k, now, { a = 1, glow = 1, poles = 1, cover = 0 } = {}) => fade(a, () => at(x, y, 0, () => {
    g.scale(k, k); haze(0, -34, 120, 90, 0.8 * glow); const G = '255,222,150';
    if (poles) for (const [q, v] of [[-13, 0.6], [-9, 1]]) { g.beginPath(); g.roundRect(-84, q, 168, 4, 2); fill('#7a5a2c'); ink(GOLD, v, 1); }
    box(-40, -44, 80, 42, '#7d5c26', G, 1, 1.6); box(-34, -38, 68, 30, '#94702f', GOLD, 0.8, 0.9); for (const e of [-17, 0, 17]) seg(e, -38, e, -8, GOLD, 0.45, 0.8); box(-43, -49, 86, 6.5, '#b48a3c', G, 1, 1.4); for (let n = 0; n < 17; n++) { ell(-40 + n * 5, -45.7, 1.1, 1.1); fill('rgba(255,240,200,0.9)'); } for (const e of [-34, 34]) { box(e - 3, -2, 6, 4, '#7d5c26', G, 1, 1); if (poles) { ring(e, -10, 4.4, G, 1, 1.5); } }
    // 基路伯：只画翅膀，不画脸
    for (const e of [-1, 1]) { for (let n = 0; n < 6; n++) { const u = n / 5; shape([[e * 32, -50], [e * (38 - u * 4), -72 + u * 12, e * (3 + u * 11), -86 + u * 22], [e * (20 + u * 6), -70 + u * 12, e * 27, -50]]); g.closePath(); fill(n % 2 ? 'rgba(150,112,48,0.9)' : 'rgba(178,136,60,0.9)'); ink(G, 0.95, 0.9); } }
    haze(0, -62, 34, 30, 1.2 * glow, '255,240,206');
    if (cover) fade(cover, () => { shape([[-48, 2], [-50, -40, -44, -52], [-30, -92, 0, -90], [30, -92, 44, -52], [50, -40, 48, 2]]); g.closePath(); fill('#33508e'); ink('150,184,240', 1, 1.4); });
  }));
  /** 灯台：陶的高座，上面一只七个灯嘴的灯盏。底在 (x, y)，高 70 */
  const stand = (x, y, k, now, a = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, -74, 120, 100, 0.9 * a); shape([[-17, 0], [-14, -5, -7, -9], [-3.4, -22], [-3.4, -52], [-8, -60], [8, -60], [3.4, -52], [3.4, -22], [7, -9], [14, -5, 17, 0]]); g.closePath(); fill('#6a4a30'); ink('240,196,140', 1, 1.3); for (const q of [-22, -37, -51]) seg(-5, q, 5, q, '240,196,140', 0.6, 1); shape([[-29, -70], [-22, -58, 0, -57], [22, -58, 29, -70], [22, -66, 0, -65], [-22, -66, -29, -70]]); g.closePath(); fill('#8a6238'); ink('255,222,150', 1, 1.2); for (let n = 0; n < 7; n++) { const e = -27 + n * 9, y = -69 + (1 - (Math.abs(n - 3) / 3) ** 2) * 4; ell(e, y, 3, 2); fill('#6a4a30'); ink('255,222,150', 1, 0.9); if (a > 0.03) { const w = Math.sin(now * 5 + n * 1.9) * 0.9, h = (6.5 + Math.sin(now * 7 + n * 2) * 0.8) * a; haze(e, y - 4, 9, 9, 0.9 * a); shape([[e, y - 1], [e - 3.2, y - 3, e + w, y - 2 - h], [e + 3.2, y - 3, e, y - 1]]); fill('rgba(255,206,112,1)'); } } });
  /** 示罗的帐幕，从外面看：石头矮墙上搭山羊毛的顶，正面朝右前方。正面底边中间在 (x, y) */
  const tabernacle = (x, y, k, now, { open = 0.5, glow = 1, fence = 1 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); haze(-50, -50, 190, 120, 0.55 * glow);
    if (fence) { for (const [a, b] of [[-250, -172], [40, 230]]) { for (let e = a; e < b; e += 26) { const w = Math.min(26, b - e); shape([[e, -34], [e + w / 2, -31, e + w, -34], [e + w, 0], [e, 0]]); g.closePath(); fill('#3a4870'); for (const q of [0.3, 0.6]) seg(e + w * q, -32, e + w * q, -1, LINEN, 0.2, 0.6); seg(e, -38, e, 1, WOOD, 1, 1.8); } g.beginPath(); g.moveTo(a, -34); g.lineTo(b, -34); ink(LINEN, 0.7, 1); } }
    // 侧面：一幅一幅毛毯，绳子拉到地上的橛子
    const SIDE = [[-34, -80], [-90, -72, -172, -72], [-176, -8], [-34, 0]]; shape(SIDE); g.closePath(); fill('#3a2f3e'); ink(GOAT, 1, 1.4); for (let n = 1; n < 10; n++) { const e = -34 - n * 14; seg(e, -77 + n * 0.4, e - 2, -1 - n * 0.7, GOAT, 0.4, 0.8); } for (let n = 0; n < 3; n++) { const q = -56 + n * 16; seg(-34, q, -174, q + 3, GOAT, 0.2, 0.7); }
    shape([[-34, -88], [-90, -80, -178, -78], [-178, -62], [-90, -66, -34, -70]]); g.closePath(); fill('#6e3a34'); ink('226,150,120', 1, 1.2); for (let n = 0; n < 6; n++) { const e = -46 - n * 25; seg(e, -69 + n * 0.8, e - 10, 8 - n, STONE, 0.7, 0.9); seg(e - 10, 4 - n, e - 10, 11 - n, WOOD, 1, 2); }
    quad([[-176, -9], [-34, -11], [-34, 0], [-176, 0]], '#46506c', STONE, 0.9, 1); for (let n = 1; n < 12; n++) seg(-34 - n * 12, -10, -35 - n * 12, 0, STONE, 0.5, 0.7);
    // 正面：两根门柱、一根横木、两扇木门，两边是织花的幔子
    box(-38, -80, 80, 80, '#2b3056', STONE, 0.9, 1.3); for (let n = 0; n < 9; n++) { box(-36, -76 + n * 8.4, 76, 3.4, ['#5a4a8e', '#8a3c4a', '#3f62a4'][n % 3]); } for (const e of [-36, 38]) { box(e - 3, -84, 6, 84, '#7a5a34', GOLD, 1, 1); }
    const q = g.createLinearGradient(0, -62, 0, 0); q.addColorStop(0, 'rgba(226,170,96,1)'); q.addColorStop(1, 'rgba(255,230,168,1)'); box(-15, -62, 34, 62, '#0c1226'); g.globalAlpha *= 0.35 + 0.65 * open; box(-15, -62, 34, 62, q); g.globalAlpha /= 0.35 + 0.65 * open; for (const e of [-1, 1]) { const w = lerp(17, 5, open); box(e < 0 ? -15 : 19 - w, -62, w, 62, '#5c4028', WOOD, 1, 1); } box(-20, -66, 6, 66, '#8a6238', GOLD, 1, 1.1); box(18, -66, 6, 66, '#8a6238', GOLD, 1, 1.1); box(-24, -72, 52, 7, '#8a6238', GOLD, 1, 1.2);
    shape([[-42, -79], [-40, -88], [44, -88], [46, -79]]); g.closePath(); fill('#6e3a34'); ink('226,150,120', 1, 1.4); for (const e of [-20, 2, 24]) seg(e, -87, e, -80, '226,150,120', 0.5, 0.8);
  });
  /** 站在圣所门口：正面。门在 dx，open 开多少，里面的光 lit。地面 FY=206 */
  const FY = 206;
  const gate = (now, { dx = 250, open = 0.35, lit = 1 } = {}) => {
    sky(0.7); g.fillStyle = '#241f33'; g.fillRect(L, 34, R - L, FY - 34); for (let x = L; x < R; x += 34) { seg(x, 34, x + Math.sin(x) * 2, FY, GOAT, 0.4, 1); for (const d of [9, 18, 26]) seg(x + d, 40, x + d + 1, FY, GOAT, 0.12, 0.7); } for (const q of [70, 118, 160]) seg(L, q, R, q, GOAT, 0.16, 0.8);
    shape([[L, 22], [R, 22], [R, 44]]); for (let x = R; x > L; x -= 34) { const q = (Math.round(x / 34) * 7) % 5; g.lineTo(x - 12, 47 + q); g.lineTo(x - 20, 43 + q * 0.6); g.lineTo(x - 34, 46 + (q * 3) % 4); } g.closePath(); fill('#6e3a34'); ink('226,150,120', 1, 1.4); // 染红的公羊皮做的顶，垂下来一道边
    for (let y = FY - 24, m = 0; y < FY; y += 12, m++) for (let x = L + (m % 2) * 13, n = 0; x < R; x += 26, n++) { g.beginPath(); g.roundRect(x + 0.6, y + 0.4, 24.8, 11.2, 3.5); fill(RND[(n + m * 40) % 400] > 0.5 ? '#3d4664' : '#343d59'); ink(STONE, 0.6, 0.8); }
    for (const e of [-1, 1]) { const a = e < 0 ? dx - 92 : dx + 44; box(a, 54, 48, FY - 54, '#2b3056'); for (let n = 0; n < 15; n++) box(a, 57 + n * 10, 48, 5, ['#5a4a8e', '#8a3c4a', '#3f62a4'][n % 3]); for (const d of [12, 24, 36]) seg(a + d, 54, a + d + Math.sin(now * 0.8 + d) * 1.2, FY, '20,26,52', 0.7, 1.6); }
    box(dx - 32, 66, 64, FY - 66, '#0c1226'); fade(0.25 + 0.75 * open, () => { const q = g.createLinearGradient(0, 66, 0, FY); q.addColorStop(0, `rgba(206,146,80,${lit})`); q.addColorStop(1, `rgba(255,230,168,${lit})`); box(dx - 32, 66, 64, FY - 66, q); });
    for (const e of [-1, 1]) { const w = lerp(32, 9, open), a = e < 0 ? dx - 32 : dx + 32 - w; box(a, 66, w, FY - 66, '#5c4028', WOOD, 1, 1.3); for (const v of [0.33, 0.66]) seg(a + w * v, 68, a + w * v, FY, WOOD, 0.4, 0.8); for (const v of [84, 136, 188]) seg(a, v, a + w, v, GOLD, 0.8, 1.6); }
    for (const e of [-1, 1]) { const a = dx + e * 38 - 6; box(a, 58, 12, FY - 58, '#8a6238', GOLD, 1, 1.4); for (const v of [80, 120, 165]) seg(a + 3, v, a + 8, v + 14, '255,222,150', 0.35, 0.8); } box(dx - 52, 50, 104, 13, '#8a6238', GOLD, 1, 1.5); haze(dx, FY - 40, 90, 110, 0.6 * lit * (0.3 + open));
    base.ground(FY, '#1d2440');
  };
  /** 圣所里面：竖板包金、上面是织花的幔子；veil 里间的幔子在 vx，拉开 part，约柜在后面 */
  const inside = (now, { vx = 292, part = 0.55, lamp = 1, lx = 176, dark = 0, arkGlow = 0.8 } = {}) => {
    g.fillStyle = '#1c2140'; g.fillRect(L, -400, R - L, 1100); for (let x = L; x < R; x += 24) { box(x, 60, 22, FY - 60, '#3a3246', GOLD, 0.3 * (1 - dark * 0.5), 0.8); } for (const q of [92, 150]) { seg(L, q, R, q, GOLD, 0.5 * (1 - dark * 0.5), 2.2); }
    for (let n = 0; n < 7; n++) box(L, -8 + n * 10, R - L, 5, ['#4a3f7a', '#6e3040', '#34508a'][n % 3]); seg(L, 62, R, 62, GOLD, 0.7, 1.4); for (let x = L + 20; x < R; x += 48) seg(x, -60, x, 60, '14,18,40', 0.6, 2);
    g.fillStyle = '#2a2a40'; g.fillRect(L, FY, R - L, 500); seg(L, FY, R, FY, STONE, 0.9, 1.3); for (let n = 1; n < 8; n++) seg(L, FY + n * (5 + n), R, FY + n * (5 + n), STONE, 0.14, 0.7);
    if (vx !== null) { box(vx - 66, 52, 132, FY - 52, '#0b1024'); ark(vx, FY - 12, 0.92, now, { glow: arkGlow }); for (const e of [-1, 1]) { const w = lerp(66, 14, part), a = e < 0 ? vx - 66 : vx + 66 - w; box(a, 52, w, FY - 52, '#2f3a72', PALE, 0.8, 1); for (let n = 0; n < 16; n++) box(a, 56 + n * 9.6, w, 3.4, ['#5a4a8e', '#8a3c4a', '#3f62a4'][n % 3]); for (let m = 1; m < 5; m++) seg(a + (w * m) / 5, 52, a + (w * m) / 5, FY, '16,20,44', 0.6, 1.4); } for (const e of [-70, 70]) box(vx + e - 4, 46, 8, FY - 46, '#8a6238', GOLD, 1, 1.2); box(vx - 78, 42, 156, 8, '#8a6238', GOLD, 1, 1.2); }
    if (dark) { g.fillStyle = `rgba(6,9,22,${0.5 * dark})`; g.fillRect(L, -400, R - L, 1100); } if (lx !== null) stand(lx, FY + 4, 1, now, lamp);
  };
  /** 山羊毛织的黑帐棚，几根柱子撑起来 */
  const booth = (x, y, k = 1, lit = 0.6, c = GOAT) => at(x, y, 0, () => { g.scale(k, k); shape([[-31, 0], [-25.7, -9, -19.2, -18], [-9.3, -18.5, 0, -22], [9.3, -18.5, 19.2, -18], [25.7, -9, 31, 0]]); g.closePath(); fill('#2c2638'); ink(c, 1, 1.3); for (const e of [-16, 0, 16]) seg(e, e ? -18.4 : -21.5, e * 1.3, 0, c, 0.4, 0.8); path([[-7, 0], [-4, -13], [4, -13], [7, 0]]); g.closePath(); fill(`rgba(255,206,122,${lit})`); for (const e of [-1, 1]) { seg(e * 21, -15, e * 38, 2, c, 0.7, 0.8); seg(e * 37.4, -1.5, e * 38.4, 3, WOOD, 1, 1.4); } });
  /** 一家人的小孩 */
  const kid = (x, y, now, n, a = 1, c = PENINNAH) => light(x, y - Math.abs(Math.sin(now * 3 + n * 1.3)) * 3, 3.2, c, a);
  return { ...base, above, ark, booth, bowl, cam, circlet, crown, day, fire, gate, inside, jar, kid, land, motes, ox, palm, room, sack, seat, sheep, skin, smoke, stand, stoneAltar, swaddled, tabernacle, tears, FY };
}

export const BEATS = [
  { at: '一个名叫哈拿，一个名叫毗尼拿', set: 'ramah', dur: 6, p: { z: 1 } },
  { at: '毗尼拿有孩子，哈拿没有孩子', set: 'two', dur: 6, p: {} },
  { at: '到示罗向万军之耶和华', set: 'up', dur: 7, p: {} },
  { at: '给哈拿的却是双倍的一份', set: 'meal', dur: 6.5, p: { give: 1 } },
  { at: '毗尼拿就一再激怒她', set: 'meal', dur: 6.5, p: { give: 1, vex: 1, cu: 1 } },
  { at: '不是比十个儿子还好吗', set: 'ten', dur: 6.5, p: {} },
  { at: '以利正坐在椅子上', set: 'door', dur: 6, p: { come: 1 } },
  { at: '哭得很伤心', set: 'door', dur: 6, p: { come: 1, z: 1, cry: 1 } },
  { at: '她许了一个愿', set: 'vow', dur: 7, p: {} },
  { at: '剃头刀也不会碰到他的头', set: 'razor', dur: 6.5, p: {} },
  { at: '以利一直盯着她的嘴', set: 'watch', dur: 6.5, p: { think: 1 } },
  { at: '把你的酒从身上除掉吧', set: 'watch', dur: 5.5, p: { think: 1, scold: 1 } },
  { at: '倾吐我的心', set: 'pour', dur: 7, p: {} },
  { at: '你平平安安地去吧', set: 'peace', dur: 6.5, p: {} },
  { at: '脸上不再有愁容了', set: 'eat', dur: 6.5, p: {} },
  { at: '耶和华就记起了她', set: 'home', dur: 7, p: {} },
  { at: '给他起名叫撒母耳', set: 'born', dur: 6.5, p: {} },
  { at: '哈拿却没有上去', set: 'stay', dur: 7, p: {} },
  { at: '哈拿就留在家里喂奶', set: 'wean', dur: 7.5, p: {} },
  { at: '还带了三头公牛', set: 'bring', dur: 7, p: {} },
  { at: '把孩子带到以利面前', set: 'before', dur: 7, p: {} },
  { at: '求的就是这个孩子', set: 'granted', dur: 6.5, p: {} },
  { at: '所以我也把他交给了耶和华', set: 'lent', dur: 7.5, p: {} },
];
const START = { ramah: { z: 0 }, two: { on: 0 }, up: { on: 0 }, meal: { give: 0, vex: 0 }, ten: { on: 0 }, door: { come: 0, z: 0, cry: 0 }, vow: { on: 0 }, razor: { on: 0 }, watch: { think: 0, scold: 0 }, pour: { on: 0 }, peace: { on: 0 }, eat: { on: 0 }, home: { on: 0 }, born: { on: 0 }, stay: { on: 0 }, wean: { on: 0 }, bring: { on: 0 }, before: { on: 0 }, granted: { on: 0 }, lent: { on: 0 } };

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, moon, path, ring, seg, sky } = K;
  const S = shiloh(K), { above, box, bowl, cam, curve, day, fade, fire, gate, haze, house, inside, kid, lamp, land, mat, olive, one, prints, quad, rings, road, room, sack, say, seat, shape, skin, smoke, stoneAltar, swaddled, tabernacle, tears, tufts, village, ox, FY } = S;
  /** 还没有的孩子：一个空圈 */
  const hope = (x, y, r, now, a = 1, k = 0) => { ring(x, y, r + Math.sin(now * 1.6) * 0.6, SAMUEL, 0.95 * a, 1.5); ring(x, y, r + 6, SAMUEL, 0.35 * a, 0.9); if (k > 0) one(x, y, SAMUEL, r * 0.8, k * a, now); };
  const eliSits = (x, now, y = FY + 26, k = 1) => { seat(x, y, k); one(x, y - 41 * k, ELI, 8 * k, 1, now); };
  const HOMEWARD = curve([-60, 262], [90, 268], [170, 214], [292, 178]); // 从拉玛上示罗的路
  return {
    ramah({ now, s, p }) {
      day(0.25); land(196); const z = lerp(1, 1.55, p.z); cam(z, lerp(200, 200, p.z), 205, lerp(205, 214, p.z), () => { tufts(206, 70, now, 60); village(200, 200, 0.86, 0.6, now, 0.3); for (const [x, y, k] of [[66, 214, 0.8], [40, 226, 0.95], [338, 212, 0.75], [366, 226, 0.95]]) olive(x, y, k, now); house(200, 226, 0.7, now, { stair: 1 });
        const t = ramp(s, 1.4, 3.6); one(200, lerp(216, 234, t), ELKANAH, 4.6, t, now); one(lerp(200, 172, t), lerp(216, 238, t), HANNAH, 4.6, t, now); one(lerp(200, 228, t), lerp(216, 238, t), PENINNAH, 4.6, t, now); });
    },
    two({ now, s }) {
      room(now, { FY: 196 }); lamp(200, 120, now, 1, 1); mat(98, 246, 74); mat(306, 246, 62); jar(196, 222, 30); box(190, 122, 22, 4, '#6a4e34', WOOD, 1, 1);
      one(98, 226, PENINNAH, 7.5, 1, now); for (let n = 0; n < 7; n++) { const t = ramp(s, 0.4 + n * 0.45, 1.3 + n * 0.45), a = (n / 7) * TAU + now * 0.25, rx = 46, ry = 17; kid(lerp(98, 98 + Math.cos(a) * rx, t), lerp(226, 228 + Math.sin(a) * ry, t), now, n, t); }
      const d = ramp(s, 2.6, 5); one(306, 226, HANNAH, 7.5, 1 - d * 0.25, now); ring(328, 236, 7, LAMP, 0.8 * d, 1.2); shape([[288, 240], [306, 252, 326, 240]]); // 身边空着的一小块席子
      ell(330, 241, 13, 4.4); fill(`rgba(20,26,48,${0.75 * d})`); ink(LAMP, 0.6 * d, 0.9);
    },
    up({ now, s }) {
      day(0.4); land(168); tabernacle(318, 176, 0.66, now, { open: 0.7 }); stoneAltar(386, 190, 0.42, now, { smoke: 0.7 }); for (const [x, q] of [[352, 188], [364, 194]]) one(x, q, SONS, 4.2, 1, now);
      road(HOMEWARD, 26, 12); tufts(210, 70, now, 60); for (const [x, y, k] of [[40, 200, 0.7], [90, 188, 0.55], [-90, 214, 0.9], [470, 214, 0.9]]) olive(x, y, k, now); const t = lerp(0.16, 0.86, ramp(s, 0, 6.6)); prints(HOMEWARD, t, LAMP, 0.9);
      [[0, ELKANAH, 5.6], [-0.07, PENINNAH, 5], [-0.2, HANNAH, 5]].forEach(([d, c, r]) => { const [x, y] = HOMEWARD(Math.max(0.02, t + d)); one(x, y - 5, c, r * lerp(1.1, 0.8, t), 1, now); }); for (let n = 0; n < 4; n++) { const [x, y] = HOMEWARD(Math.max(0.01, t - 0.1 - n * 0.02)); kid(x + (n % 2) * 6, y - 1 + (n % 3) * 4, now, n); }
    },
    meal({ now, s, p, B }) {
      day(0.35); land(150); tabernacle(214, 158, 0.72, now, { open: 0.5 }); stoneAltar(330, 166, 0.62, now, { smoke: 0.8, fire: 1 }); quad([[20, 262], [66, 196], [334, 196], [382, 262]], '#5a4a34', '226,190,132', 1, 1.3); for (let n = 1; n < 16; n++) seg(20 + n * 22.6, 262, 66 + n * 16.7, 196, '226,190,132', 0.22, 0.7);
      const v = p.vex, gv = (n) => ramp(p.give * 7, n * 0.7, n * 0.7 + 1.4); one(188, 200, ELKANAH, 7, 1, now); one(lerp(96, 226, v), 212, PENINNAH, 7, 1, now); bowl(96, 236, 0.8, 1, gv(0)); for (let n = 0; n < 5; n++) { const x = 62 + n * 27, y = 244 + (n % 2) * 9; kid(lerp(x + 14, 262 + n * 15, v), lerp(y - 10, 216 - Math.sin((n / 4) * Math.PI) * 20, v), now, n); bowl(x, y + 8, 0.52, 1, gv(1 + n * 0.7)); }
      const hx = lerp(312, 336, v), hy = lerp(210, 220, v); one(hx, hy, HANNAH, 7, 1 - v * 0.5, now); bowl(278, 238, 1.25, 1, gv(4)); bowl(320, 246, 1.25, 1, gv(5)); haze(299, 236, 60, 34, 0.7 * gv(5) * (1 - v)); if (v > 0.02) { say(lerp(130, 240, v), 212, 0.04, now, PENINNAH, v, lerp(130, 80, v), 14, 0.24); tears(hx, hy, 258, now, v); }
    },
    ten({ now, s }) {
      day(0.2); land(176); tabernacle(330, 178, 0.5, now, { open: 0.4, fence: 0 }); const t = ramp(s, 0.2, 2.6); one(286, 226, HANNAH, 8.5, lerp(0.5, 0.75, t), now); tears(286, 226, 256, now, 1 - t * 0.7); const ex = lerp(130, 246, t); one(ex, 222, ELKANAH, 9.5, 1, now); prints((q) => [lerp(110, ex, q), 240], 1, ELKANAH, 1, 0.12); say(ex, 222, 0.06, now, ELKANAH, t, 26, 13);
      for (let n = 0; n < 10; n++) { const a = ramp(s, 2.6 + n * 0.16, 3.4 + n * 0.16), x = 34 + (n % 5) * 27 + (n > 4 ? 12 : 0), y = n > 4 ? 122 : 92; ring(x, y, 7, ELKANAH, 0.9 * a, 1.3); ring(x, y, 11, ELKANAH, 0.25 * a, 0.8); } const k = ramp(s, 4.4, 5.8); rings(ex, 222, k, ELKANAH, 3, 15, now);
    },
    door({ now, s, p }) {
      day(0.3); cam(lerp(1, 1.5, p.z), lerp(200, 176, p.z), 214, lerp(214, 196, p.z), () => { gate(now, { dx: 226, open: 0.4 }); eliSits(312, now); const t = p.come, x = lerp(20, 172, t); prints((q) => [lerp(-20, x, q), 244 + Math.sin(q * 5) * 2], 1, HANNAH, 1, 0.07); one(x, 232, HANNAH, 7, 1 - 0.5 * p.cry, now); fade(1 - p.z, () => { mat(26, 262, 40); bowl(18, 256, 0.7, 0.2); bowl(38, 260, 0.7, 0); }); if (p.cry > 0.02) { tears(x, 232, 256, now, p.cry); for (let n = 0; n < 4; n++) { const q = (now * 0.25 + n / 4) % 1; ell(x + Math.sin(q * 7 + n) * 6, 222 - q * 120, 2.2 * (1 - q * 0.5), 2.2 * (1 - q * 0.5)); fill(`rgba(${HANNAH},${0.9 * p.cry * Math.sin(Math.PI * q)})`); } } });
    },
    vow({ now, s }) {
      gate(now, { dx: 200, open: 0.25, lit: 0.8 }); const t = ramp(s, 1, 5); above(200, 0.4 + 0.6 * t, now); one(200, 238, HANNAH, 9, 1, now); const y = lerp(222, 82, t); for (let n = 0; n < 9; n++) { const q = (n + 1) / 10; ell(200 + Math.sin(q * 9 + now) * 4, lerp(226, y + 14, q), 1.7, 1.7); fill(`rgba(${HANNAH},${0.9 * t})`); } g.beginPath(); g.arc(200, y + 2, 21, 0.25, Math.PI - 0.25); ink(HANNAH, 0.95, 1.8); hope(200, y, 11, now);
    },
    razor({ now, s }) {
      sky(0.8); land(206); const t = ramp(s, 0.5, 5), hx = 262, hy = 84; haze(hx, hy, 120, 110, 0.6); quad([[36, 244], [60, 212], [178, 212], [164, 244]], '#6e3a34', '226,150,120', 1, 1.2);
      const u = ramp(s, 1, 2.6) * (1 - ramp(s, 3, 4.4)); at(108 + u * 74, 226 - u * 76, -0.12 - u * 0.4, () => { fade(1 - 0.35 * ramp(s, 3, 4.4), () => { shape([[-2, -4], [10, -5, 16, -17], [38, -22, 60, -6], [44, -9, 32, -4], [22, 1, 16, 4], [8, 4, -2, 4]]); g.closePath(); fill('#a87038'); ink('255,206,140', 1, 1.5); shape([[16, -17], [38, -22, 60, -6]]); ink('255,244,220', 1, 2); g.beginPath(); g.roundRect(-52, -4.5, 52, 9, 3); fill('#4a3424'); ink(WOOD, 1, 1.3); for (const e of [-44, -36, -28, -20, -12]) seg(e, -4, e + 3, 4, GOLD, 0.8, 1.2); }); }); // 青铜的剃刀，伸过去又放下
      for (let n = 0; n < 9; n++) { const o = (n - 4) * 0.62, len = lerp(10, 132 - Math.abs(o) * 12, t), Q = (u) => [hx + o * 5 + o * 7 * Math.sin(Math.min(1, u * 1.6) * 1.57) + Math.sin(u * 4 + now * 0.7 + n) * 3 * u, hy - 12 + Math.abs(o) * 4 + u * len]; for (const e of [-1, 1]) { g.beginPath(); for (let u = 0; u <= 1.001; u += 0.02) { const [a, b] = Q(u), w = Math.sin(u * len * 0.34) * 3 * e; u ? g.lineTo(a + w * 0.6, b - w * 0.8) : g.moveTo(a, b); } ink(e > 0 ? '232,186,126' : '176,128,82', 0.95, 2.1); } const [a, b] = Q(1); for (const d of [-3, 0, 3]) seg(a, b, a + 5 + d * 0.4, b + 8 + d * 0.5, '232,186,126', 0.95, 1.2); } seg(hx - 13, hy - 4, hx + 13, hy - 4, '200,90,80', 1, 5); hope(hx + 78, hy + 34, 11, now, 1, 0.5); // 头发自成一束，用绳扎着；光在旁边
      for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(hx, hy, 60 + n * 10, 2.3, 3.7); ink(GOLD, u * (0.9 - n * 0.25), 1.4); }
    },
    watch({ now, s, p }) {
      gate(now, { dx: 112, open: 0.35 }); const hx = 116, hy = 232; one(hx, hy, HANNAH, 8.5, 1, now); for (let n = 0; n < 3; n++) { const w = 7 + n * 4 + Math.sin(now * 6 + n) * 2; g.beginPath(); g.arc(hx + 13, hy, w * 0.6, -0.6, 0.6); ink(HANNAH, 0.8 - n * 0.24, 1.2); } haze(hx, hy - 30, 60, 70, 0.4, HANNAH);
      seat(300, 262, 1.3); one(300, 209, ELI, 11, 1, now); const q = 0.5 + 0.5 * Math.sin(now * 1.6); for (let n = 0; n < 13; n++) { const u = n / 12, x = lerp(284, 142, u); ell(x, lerp(210, 230, u), 1.4, 1.4); fill(`rgba(${ELI},${(1 - p.scold) * (0.45 + 0.4 * Math.sin(now * 3 - n))})`); }
      // 他以为的：一只酒罐倒下来，酒流进杯里
      const mv = p.scold, a = p.think; fade(a * (1 - 0.15 * mv), () => at(lerp(238, 226, mv), lerp(112, 262, mv), lerp(-0.75, -1.5, mv), () => { jar(0, 14, 46, 1); })); if (mv < 0.5) fade(a * (1 - mv * 2), () => { for (let n = 0; n < 3; n++) ring(290 - n * 12, 176 - n * 15, 2.6 + n * 1.2, ELI, 0.9, 1.2); shape([[204, 96], [192, 104, 192, 134 + q]]); ink('206,90,110', 1, 3); bowl(192, 148, 0.85, 0); }); if (mv > 0.3) { shape([[190, 264], [170, 270, 158, 264], [146, 270, 132, 266], [150, 278, 190, 272]]); g.closePath(); fill(`rgba(150,52,74,${0.9 * mv})`); say(300, 209, Math.PI - 0.12, now, ELI, mv, 130, 17, 0.34); }
    },
    pour({ now, s }) {
      gate(now, { dx: 200, open: 0.3 }); const t = ramp(s, 0.8, 3), k = ramp(s, 2, 5.2); above(262, 0.3 + 0.7 * k, now); for (const x of [40, 72]) { jar(x, 262, 46, 0.9); ell(x, 215, 8, 4); fill('#6a4a30'); ink(GOLD, 1, 1.2); } // 封着口、没有动过的酒罐
      at(170, 236, lerp(0, 0.95, t), () => { jar(0, 20, 66, 1); haze(0, -8, 34, 40, 0.9 * (1 - k * 0.6), HANNAH); one(0, -6, HANNAH, 9, 1, now); }); for (let n = 0; n < 34; n++) { const u = (now * 0.14 + n / 34) % 1; if (u > k * 1.05) continue; const x = 204 + Math.sin(u * 2.6) * 62 + Math.sin(n * 2.4 + now) * (4 + u * 11), y = lerp(206, 34, u); light(x, y, 2.6 * (1 - u * 0.4), HANNAH, 0.95 * Math.sin(Math.PI * Math.min(1, u * 1.1 + 0.08))); }
    },
    peace({ now, s }) {
      day(0.3); gate(now, { dx: 300, open: 0.6 }); eliSits(236, now); const t = ramp(s, 1, 5.4); say(236, 220, Math.PI, now, ELI, 1 - 0.3 * t, 70, 14, 0.4); const x = lerp(186, 92, t); haze(x, 210, 80, 80, 0.9 * t); one(x, 234, HANNAH, lerp(7, 9, t), 1, now); prints((q) => [lerp(190, x, q), 252], 1, HANNAH, 1, 0.12); hope(x + 1, 206, 8, now, t, 0.15); above(110, 0.8 * t, now);
    },
    eat({ now, s }) {
      day(0.3); land(150); tabernacle(330, 158, 0.6, now, { open: 0.5 }); mat(206, 268, 158); const t = ramp(s, 0.2, 2), k = ramp(s, 2.2, 5); one(118, 214, ELKANAH, 8, 1, now); one(lerp(330, 222, t), lerp(196, 214, t), HANNAH, lerp(7, 10, k), 1, now); prints((q) => [lerp(330, 240, q), lerp(206, 236, q)], t, HANNAH, 1, 0.16); haze(222, 214, 100, 76, 0.9 * k, HANNAH); bowl(200, 252, 1.5, 1 - k * 0.85); bowl(256, 252, 1.2, 1 - k * 0.5); jar(300, 256, 34); jar(82, 252, 26); for (const [x, y] of [[140, 252], [156, 256]]) { ell(x, y, 11, 4.6); fill('#b98a4c'); ink('250,222,168', 1, 1); }
    },
    home({ now, s }) {
      const t = ramp(s, 0, 3.4), k = ramp(s, 3.2, 6); day(0.55 + 0.25 * t); land(176, 0.9); tabernacle(6, 184, 0.4, now, { open: 0.3, fence: 0 }); const P = curve([20, 188], [110, 230], [180, 262], [296, 240]); road(P, 9, 24); tufts(206, 74, now, 50); for (const [x, y, q] of [[120, 196, 0.6], [372, 236, 1]]) olive(x, y, q, now); house(306, 232, 1.1, now, { lit: 0.7 + 0.3 * k, stair: 1 }); haze(306, 150, 100, 130, 1.1 * k); for (let n = 0; n < 22; n++) { const u = (now * 0.16 + RND[n]) % 1; ell(306 + (RND[n + 30] - 0.5) * 86, lerp(18, 176, u), 1.8, 1.8); fill(`rgba(255,232,176,${k * Math.sin(Math.PI * u)})`); }
      const u = lerp(0.1, 0.93, t); prints(P, u, LAMP, 0.9); const [x, y] = P(u), [x2, y2] = P(Math.max(0.02, u - 0.07)); one(x, y - 6, ELKANAH, 5.5, 1, now); one(x2, y2 - 3, HANNAH, 5.5, 1, now);
    },
    born({ now, s }) {
      room(now, { FY: 190, win: 74, view: () => { sky(1); moon(74, 98, 1, 0); } }); lamp(330, 140, now); box(318, 142, 28, 4, '#6a4e34', WOOD, 1, 1); mat(206, 262, 110); const t = ramp(s, 0.6, 3); above(214, 0.5 * t, now); swaddled(222, 232, 0.9 + 0.35 * t, SAMUEL, now, t); one(134, 222, HANNAH, 11, 1, now); g.beginPath(); g.arc(196, 230, 72, 2.4, 3.6); ink(HANNAH, 0.8 * t, 1.4); one(320, 222, ELKANAH, 8, t, now); jar(368, 246, 34); rings(196, 232, ramp(s, 3, 5), SAMUEL, 3, 24, now);
    },
    stay({ now, s }) {
      day(0.45); land(172); tabernacle(26, 178, 0.42, now, { open: 0.6, fence: 0 }); smoke(74, 166, 90, now, 0.7); const P = curve([286, 246], [190, 266], [120, 230], [44, 184]); road(P, 24, 9); tufts(206, 74, now, 50); olive(384, 238, 1, now); house(310, 238, 1.2, now, { stair: 1 });
      const t = lerp(0.12, 0.86, ramp(s, 0, 6)); prints(P, t, LAMP, 0.9); [[0, ELKANAH, 6], [-0.08, PENINNAH, 5.4]].forEach(([d, c, r]) => { const [x, y] = P(Math.max(0.02, t + d)); one(x, y - 5, c, r * lerp(1.1, 0.75, t), 1, now); }); for (let n = 0; n < 5; n++) { const [x, y] = P(Math.max(0.01, t - 0.11 - n * 0.025)); kid(x, y - 2 + (n % 2) * 5, now, n); } haze(310, 218, 60, 50, 0.8, HANNAH); one(306, 214, HANNAH, 7, 1, now); one(316, 224, SAMUEL, 3.8, 1, now); g.beginPath(); g.arc(315, 222, 10, -0.3, 2.6); ink(HANNAH, 0.95, 1.3);
    },
    wean({ now, s }) {
      // 窗外的月亮圆了又缺，孩子从怀里下来，自己走到碗边
      const t = ramp(s, 0.6, 6.6); room(now, { FY: 194, win: 84, view: () => { sky(1); const m = (Math.min(s, 6.6) * 0.42) % 1; moon(lerp(50, 118, m), 98 - Math.sin(Math.PI * m) * 8, 1, 0); } }); lamp(208, 138, now); box(196, 140, 28, 4, '#6a4e34', WOOD, 1, 1); for (let n = 0; n < 3; n++) { const q = ramp(s, 1.2 + n * 1.9, 2 + n * 1.9); seg(306 + n * 13, 96, 303 + n * 13, 96 + 22 * q, '255,240,204', q, 2.2); } // 墙上三道刻痕：三年
      mat(186, 266, 150); one(120, 224, HANNAH, 10, 1, now); const w = ramp(s, 2.6, 6), x = lerp(136, 262, w), y = lerp(230, 240, w); g.beginPath(); g.arc(134, 230, 15, -0.5, 2.6); ink(HANNAH, 1 - w * 0.7, 1.5); prints((q) => [lerp(146, x, q), 254], w, SAMUEL, 0.8, 0.12); one(x, y - Math.abs(Math.sin(now * 3)) * 2 * (1 - ramp(s, 5.6, 6)), SAMUEL, lerp(4.4, 7, t), 1, now); bowl(296, 258, 1.05, 0.6); jar(352, 250, 36);
    },
    bring({ now, s }) {
      day(0.5); land(166); tabernacle(330, 174, 0.7, now, { open: 0.7 }); const G = 244; road((q) => [lerp(-60, 460, q), lerp(262, 226, q)], 40, 26); tufts(202, 26, now, 30); const t = ramp(s, 0, 6), dx = lerp(-150, 0, t), wk = t < 1 ? now * 5 : 0.6; for (const [x, y, k] of [[46, 236, 0.62], [128, 238, 0.62], [84, 272, 0.74]]) ox(x + dx, y, k, wk + x); one(196 + dx, 236, ELKANAH, 6.5, 1, now); sack(204 + dx, 264, 0.95); skin(174 + dx, 266, 0.95); one(248 + dx, 232, HANNAH, 7.5, 1, now); one(272 + dx, 239, SAMUEL, 4.6, 1, now); prints((q) => [lerp(240, 264, q) + dx - 60, 254], 1, HANNAH, 0.8, 0.3); haze(268 + dx, 238, 40, 34, 0.8, SAMUEL);
    },
    before({ now, s }) {
      day(0.3); gate(now, { dx: 246, open: 0.5 }); stoneAltar(46, 256, 0.95, now, { smoke: 1 }); eliSits(338, now); const t = ramp(s, 0.4, 3), k = ramp(s, 3.4, 5.6); one(lerp(120, 196, t), 236, HANNAH, 8.5, 1, now); one(lerp(140, 268, t), 242, SAMUEL, 5.4, 1, now); haze(lerp(140, 268, t), 240, 44, 40, 0.8, SAMUEL); prints((q) => [lerp(140, 262, q), 258], t, SAMUEL, 0.8, 0.1); fade(k, () => { ring(152, 196, 10, HANNAH, 1, 1.4); ring(152, 196, 5, HANNAH, 0.6, 1); tears(152, 196, 222, now, 0.8); }); say(196, 234, -2.4, now, HANNAH, k, 32, 13);
    },
    granted({ now, s }) {
      gate(now, { dx: 200, open: 0.35 }); const t = ramp(s, 0.6, 4.6); above(200, 1 - 0.3 * t, now); one(166, 238, HANNAH, 10, 1, now); const y = lerp(66, 236, t); for (let n = 0; n < 11; n++) { const q = n / 11; ell(212 + Math.sin(q * 8 + now) * 4, lerp(60, y - 14, q), 1.7, 1.7); fill(`rgba(255,232,176,${0.85 * t})`); } haze(212, y, 60, 56, 0.9, SAMUEL); hope(212, y, 11, now, 1, 0.2 + 0.8 * t); g.beginPath(); g.arc(196, 238, 38, 0.5, 2.6); ink(HANNAH, 0.95 * ramp(s, 4, 5.6), 1.7);
    },
    lent({ now, s }) {
      const t = ramp(s, 0.8, 5); inside(now, { vx: 300, part: 0.62, lx: 196, lamp: 1 }); box(-30, 40, 76, 170, '#101a36'); { const q = g.createLinearGradient(0, 60, 0, 206); q.addColorStop(0, 'rgba(70,84,130,1)'); q.addColorStop(1, 'rgba(190,140,96,1)'); box(-28, 62, 70, 144, q); } for (const e of [-32, 40]) box(e, 50, 11, 156, '#8a6238', GOLD, 1, 1.4); box(-44, 42, 106, 12, '#8a6238', GOLD, 1, 1.4);
      one(lerp(66, 26, ramp(s, 3, 6)), 232, HANNAH, 9, 1, now); const x = lerp(86, 238, t); haze(x, 236, 56, 50, 0.9, SAMUEL); prints((q) => [lerp(80, x, q), 254], 1, SAMUEL, 0.9, 0.09); one(x, lerp(238, 244, ramp(s, 5.4, 6.6)), SAMUEL, 6.4, 1, now); rings(x, 244, ramp(s, 5.6, 7), GOLD, 3, 14, now);
    },
  };
};

// 推近：哪个布景放大几倍、对准哪一点（x, y）、那一点落在画面多高；一刻里写 cu: 1 就推过去
const NEAR = { meal: [1.7, 290, 215, 140] };
for (const n of Object.keys(NEAR)) START[n].cu = 0;
const closeUp = (K) => { const S = sets(K); for (const [n, [z, x, y, v]] of Object.entries(NEAR)) { const draw = S[n]; S[n] = (o) => { const q = o.p.cu; K.g.save(); K.g.translate(lerp(x, 200, q), lerp(y, v, q)); K.g.scale(lerp(1, z, q), lerp(1, z, q)); K.g.translate(-x, -y); draw(o); K.g.restore(); }; } return S; };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets: closeUp }, opt);
