// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《但以理书》第 4 章故事版的画面：顶到天的大树、只剩树墩、王在田野里过了七段时间。
// 光的说法（全书一致）：但以理 = 金；尼布甲尼撒王 = 紫，上面一顶小冠（全书的王都是紫，古列 = 青见第 6 章）；智者 = 青；别的人 = 蓝白。
// 至高者、守望者都没有样子，只有从上面来的光。
// 第 5、7、8 章共用的布景（王宫、王座、灯、光点）也写在这里，从 court(K) 拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { props } from '../genesis-kit.js';

export const NEB = '190,150,232', SAGE = '128,206,190', SAND = '214,190,142', HOLY = '255,240,200', LEAF = '150,206,186';
export const RND = (() => { const r = seeded(451); return Array.from({ length: 320 }, () => [r(), r(), r(), r()]); })();

/** 但以理书几章共用的件 */
export function court(K) {
  const { g, at, dawn, ell, fill, hills, ink, light, path, ring, seg, sky } = K, P = props(K), { haze, shape } = P;
  const gold = (x, y, a = 1, r = 5) => light(x, y, r, GOLD, a), folk = (x, y, a = 1, r = 2.8, c = LAMP) => light(x, y, r, c, a);
  const crown = (x, y, k, c = GOLD, a = 1) => { if (a > 0.01) at(x, y, 0, () => { const was = g.globalAlpha; g.scale(k, k); g.globalAlpha = was * cl(a); path([[-13, 0], [-13.8, -8.4], [13.8, -8.4], [13, 0]]); g.closePath(); fill('#5a4526'); ink(c, 1, 1.7); seg(-12, -3.4, 12, -3.4, c, 0.8, 0.9); for (const [u, v] of [[-7.5, -6], [0, -6], [7.5, -6]]) { ell(u, v, 2, 2); fill('rgb(255,226,158)'); } g.globalAlpha = was; }); };
  const king = (x, y, c, a = 1, r = 6) => { if (a <= 0.01) return; light(x, y, r, c, a); crown(x, y - r - 3.5, r / 11, GOLD, a); };
  const rings = (x, y, a, c = GOLD, n = 3, r0 = 11, now = 0) => { for (let m = 0; m < n; m++) ring(x, y, r0 + m * 7 + Math.sin(now * 1.4 + m), c, a * (0.7 - m * (0.55 / n)), 1.1); };
  const wave = (x, y, dir, now, c, a = 1, n = 4, far = 60, wide = 0.7) => { if (a <= 0.01) return; if (Math.abs(Math.sin(dir)) > 0.8) { for (let m = 0; m < n * 6; m++) { const q = (now * 0.32 * 0.7 + m * 0.618) % 1, e = dir + (((m * 7) % 11) / 5 - 1) * Math.min(wide, 0.8) * 0.8, d = 12 + q * far; ell(x + Math.cos(e) * d, y + Math.sin(e) * d, 1.9 - q * 0.6, 1.9 - q * 0.6); fill(`rgba(${c},${0.95 * a * Math.sin(Math.PI * Math.min(1, q + 0.1))})`); } return; } /* 往上往下的声音画成散开的细点，不画叠弧 */ for (let m = 0; m < n; m++) { const q = (now * 0.32 + m / n) % 1; g.beginPath(); g.arc(x, y, 9 + q * far, dir - wide, dir + wide); ink(c, 0.95 * Math.sin(Math.PI * Math.min(1, q + 0.15)) * a, 1.4); } };
  const day = (k) => { sky(1 - k * 0.8); dawn(k); };
  const far = (y, a = 0.8, c = '#121c38') => { hills(y, L - 200, R + 200, a); g.fillStyle = c; g.fillRect(L, y - 0.5, R - L, 80); };
  /** 从天上直直下来的一道光，落在 (x, y)；a 浓淡 */
  /* 软边的柔光加落下来的光点，不画有边的光柱 */ const shaft = (x, y, w, a, now) => { if (a <= 0.01) return; haze(x, y * 0.5, w * 1.7, y * 0.8, a * 0.5, HOLY); haze(x, y, w * 1.6, w * 0.8, a * 0.6, HOLY); haze(x, -30, w * 3.4, 110, a, HOLY); for (let n = 0; n < 16; n++) { const m = (now * 0.12 + RND[n][0]) % 1; ell(x + (RND[n][1] - 0.5) * w * 1.5, lerp(-80, y, m), 1.6, 1.6); fill(`rgba(255,246,220,${a * Math.sin(m * Math.PI)})`); } };
  const rays = (x, y, r0, r1, n, c, a, w = 1.3) => { for (let m = 0; m < n; m++) { const t = (m / n) * TAU - Math.PI / 2, q = m % 2 ? r1 : lerp(r0, r1, 0.62); seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * q, y + Math.sin(t) * q, c, a, w); } };
  /** 一串脚印：P(q) 给位置 */
  const prints = (F, t, c, k = 1, gap = 0.05) => { for (let q = 0, n = 0; q < t - 0.03; q += gap, n++) { const [x, y] = F(q); ell(x, y + (n % 2 ? 2.6 : -1) * k, 2.5 * k, 1.4 * k); fill(`rgba(${c},${lerp(0.3, 0.85, q / Math.max(0.05, t))})`); } };

  const column = (x, y0, y1, w = 13) => { g.beginPath(); g.rect(x - w, y0, w * 2, y1 - y0); fill('#1f2a4d'); ink(PALE, 0.9, 1.2); for (let n = -2; n <= 2; n++) seg(x + n * w * 0.36, y0 + 14, x + n * w * 0.36, y1 - 8, PALE, 0.28, 0.8); g.beginPath(); g.rect(x - w - 5, y0 - 9, w * 2 + 10, 9); fill('#2b3762'); ink(GOLD, 0.95, 1.3); g.beginPath(); g.moveTo(x - w - 4, y0); g.quadraticCurveTo(x - w, y0 + 12, x - w, y0 + 14); g.lineTo(x + w, y0 + 14); g.quadraticCurveTo(x + w, y0 + 12, x + w + 4, y0); g.closePath(); fill('#2b3762'); ink(GOLD, 0.9, 1.1); g.beginPath(); g.rect(x - w - 4, y1 - 8, w * 2 + 8, 8); fill('#2b3762'); ink(GOLD, 0.9, 1.1); };
  /** 王宫大殿：砖墙、一条花带、两排柱子、石板地。open = 1 时柱子之间看得见天；cols 柱子的位置 */
  const COLS = [-340, -240, -140, -40, 48, 352, 440, 540, 640, 740];
  const palace = (open = 0, cols = COLS) => {
    if (!open) { g.fillStyle = '#10172f'; g.fillRect(L, -400, R - L, 1100); for (let y = -120, m = 0; y < 206; y += 16, m++) { seg(L, y, R, y, PALE, 0.13, 0.6); for (let x = L + (m % 2) * 20; x < R; x += 40) seg(x, y, x, y + 16, PALE, 0.1, 0.6); } }
    g.fillStyle = '#1a2242'; g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, GOLD, 0.85, 1.4); for (let n = 1; n < 8; n++) seg(L, 206 + n * (5 + n), R, 206 + n * (5 + n), PALE, 0.22, 0.7); for (let n = -14; n < 20; n++) seg(200 + n * 40, 206, 200 + n * 74, 300, PALE, 0.2, 0.7);
    g.fillStyle = '#26305a'; g.fillRect(L, 8, R - L, 22); seg(L, 8, R, 8, GOLD, 0.9, 1.6); seg(L, 30, R, 30, GOLD, 0.9, 1.6); for (let x = L; x < R; x += 22) { ell(x + 11, 19, 4.4, 4.4); ink(GOLD, 0.7, 1); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU; ell(x + 11 + Math.cos(t) * 6.6, 19 + Math.sin(t) * 6.6, 1, 1); fill(`rgba(${GOLD},0.6)`); } }
    for (const x of cols) column(x, 40, 206);
  };
  /** 王座：台阶、高背、脚凳；(x, y) 是座面中间 */
  const throne = (x, y, k = 1, [c0, c1] = ['#3a2c52', '#4b3768']) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 3; n++) { g.beginPath(); g.rect(-52 - n * 14, 34 + n * 9, 104 + n * 28, 9); fill(['#36406e', '#2d3762', '#252f56'][n]); ink(GOLD, 0.9, 1.1); } path([[-24, 34], [-24, -74], [24, -74], [24, 34]]); g.closePath(); fill(c0); ink(GOLD, 1, 1.7); path([[-17, 0], [-17, -66], [17, -66], [17, 0]]); g.closePath(); fill(c1); ink(GOLD, 0.6, 0.9); for (let n = 0; n < 5; n++) for (let m = 0; m < 3; m++) { ell(-10 + m * 10, -56 + n * 11, 1.5, 1.5); fill(`rgba(${GOLD},0.75)`); } for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 30 - 5, 0, 10, 34); fill('#36406e'); ink(GOLD, 1, 1.2); ell(e * 30, -2, 7, 4.5); fill('#4a5688'); ink(GOLD, 1, 1.2); ell(e * 24, -77, 4.6, 4.6); fill('#8a6a32'); ink(GOLD, 1, 1.2); } g.beginPath(); g.rect(-25, 8, 50, 9); fill('#6a3a4a'); ink(GOLD, 1, 1.2); });
  /** 立着的灯盏：一根杆，上面一只浅碗，一朵火 */
  const lamp = (x, y, h, now, a = 1, k = 1) => { seg(x, y, x, y - h, GOLD, 0.95, 2.6 * k); seg(x - 8 * k, y, x + 8 * k, y, GOLD, 0.95, 2.4 * k); shape([[x - 11 * k, y - h], [x, y - h + 11 * k, x + 11 * k, y - h]]); g.closePath(); fill('#5a4526'); ink(GOLD, 1, 1.3); const f = (17 + Math.sin(now * 7 + x) * 2) * k; shape([[x - 6 * k, y - h], [x - 5 * k, y - h - 8 * k, x, y - h - f], [x + 5 * k, y - h - 8 * k, x + 6 * k, y - h]]); g.closePath(); fill(`rgba(255,214,140,${0.95 * a})`); haze(x, y - h - 8, 60 * k, 60 * k, 0.6 * a); };
  /** 一团梦：边上是一圈圈软软的弧，里面自己画 */
  const bubble = (x, y, rx, ry, c, a, draw) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * a; const M = 13, blob = (d) => { g.beginPath(); for (let n = 0; n <= M * 8; n++) { const t = (n / (M * 8)) * TAU, q = 1 + 0.07 * Math.abs(Math.sin((n / 8) * Math.PI)) - d; g.lineTo(x + Math.cos(t) * rx * q, y + Math.sin(t) * ry * q); } g.closePath(); }; haze(x, y, rx * 1.5, ry * 1.5, 0.5, c); blob(0); fill('#141b36'); ink(c, 0.95, 1.6); g.save(); blob(0.03); g.clip(); draw(); g.restore(); blob(0.05); ink(c, 0.3, 0.8); g.globalAlpha = was; };

  // ── 大树：枝子和叶子都用固定的随机数撒，放在单位尺寸里（树底 0,0，树顶 0,-1）──
  /** grow 长到几成；leaf、fruit 还剩几成 */
  const tree = (x, y, h, now, { leaf = 1, fruit = 1, lit = 0, dark = 0 } = {}) => at(x, y, 0, () => {
    if (h < 3) return; g.scale(h / 200, h / 200); const sway = Math.sin(now * 0.7) * 1.4;
    if (lit) haze(0, -125, 150, 130, lit);
    const limb = (x0, y0, cx, cy, x1, y1, w) => { const D = []; for (const e of [-1, 1]) { const S = []; for (let q = 0; q <= 1.001; q += 0.1) { const u = 1 - q, ww = w * (1 - q * 0.8) * e; S.push([u * u * x0 + 2 * u * q * cx + q * q * x1 + ww * 0.8, u * u * y0 + 2 * u * q * cy + q * q * y1 + ww * 0.3]); } D.push(e < 0 ? S : S.reverse()); } path(D.flat()); g.closePath(); fill(dark ? '#2a2230' : '#43342c'); ink(GOLD, 0.9, 1.1); };
    for (const [a, b, c, d, e, w] of LIMBS) limb(0, a, b, c, d, e, w);
    shape([[-30, 2], [-14, -8, -12, -40], [-10, -78, -5, -112], [5, -112], [10, -78, 12, -40], [14, -8, 30, 2], [14, -3, 8, 3], [0, -2, -8, 3], [-14, -3, -30, 2]]); g.closePath(); fill(dark ? '#2a2230' : '#4d3b30'); ink(GOLD, 1, 1.6); for (let n = -2; n <= 2; n++) shape([[n * 5.4, -4], [n * 4 + 2, -46, n * 2, -100]]), ink(GOLD, 0.32, 0.8);
    if (leaf > 0.02) for (const [u, v, r, t] of CLUMP) { const k = cl(leaf * 1.7 - t * 0.7); if (k <= 0.02) continue; const X = u + sway * (v / -150), Y = v; ell(X, Y, r * k, r * 0.78 * k); fill(['#1c4146', '#22494b', '#1a3a44'][Math.floor(t * 2.99)]); ink(LEAF, 0.8 * k, 1); for (let n = 0; n < 7; n++) { const q = -2.9 + n * 0.42 + t; const lx = X + Math.cos(q) * r * 0.68 * k, ly = Y + Math.sin(q) * r * 0.5 * k; at(lx, ly, q, () => { shape([[-4, 0], [0, -3.4, 5, 0], [0, 3.4, -4, 0]]); g.closePath(); fill('#3b7168'); ink(LEAF, 0.85 * k, 0.6); }); } }
    if (fruit > 0.02) for (const [u, v, , t] of CLUMP) if (t < 0.62) for (const [a, b] of [[-7, 4], [6, 8]]) { const k = cl(fruit * 1.6 - t * 0.6); if (k > 0.05) { ell(u + a + sway * (v / -150), v + b, 3.9 * k, 4.2 * k); fill('#f0a45a'); ink('255,232,190', 1, 0.8); } }
  });
  /** 树墩：(x, y) 是地面。band 铁箍铜箍合上几成 */
  const stump = (x, y, k, band = 0) => at(x, y, 0, () => {
    g.scale(k, k); for (const [e, a, b] of [[-1, 66, 9], [1, 70, 7], [-1, 42, 20], [1, 40, 21], [0, 4, 24]]) { shape([[(e || 0.2) * 24, -8], [(e || 0.2) * a * 0.7, -2, (e || 0.2) * a, b]]); ink('90,66,50', 1, 8); shape([[(e || 0.2) * 24, -8], [(e || 0.2) * a * 0.7, -2, (e || 0.2) * a, b]]); ink(GOLD, 0.45, 1); }
    shape([[-40, 6], [-28, -8, -29, -44], [29, -44], [28, -8, 40, 6], [0, 14, -40, 6]]); g.closePath(); fill('#4d3b30'); ink(GOLD, 1, 1.6); for (let n = -4; n <= 4; n++) { shape([[n * 7.4, 6], [n * 6 + 1, -20, n * 6.2, -38]]); ink(GOLD, 0.35, 0.9); }
    ell(0, -44, 29, 9); fill('#c49a62'); ink('255,232,190', 1, 1.5); for (let n = 1; n < 5; n++) { ell(0, -44, 29 - n * 6, 9 - n * 1.9); ink('110,72,40', 0.85, 0.9); }
    if (band > 0.02) for (const [yy, c, d, w] of [[-29, '#6f7c98', '214,226,250', 31], [-14, '#a8693c', '255,206,150', 32.5]]) { const S = [], q1 = lerp(Math.PI / 2, Math.PI, band), q0 = Math.PI - q1; for (let q = q0; q <= q1 + 0.001; q += (q1 - q0) / 14) S.push([Math.cos(q) * w, yy + Math.sin(q) * 7]); path(S); ink(d, 1, 9); path(S); g.strokeStyle = c; g.lineWidth = 6.6; g.stroke(); for (let n = 0; n < S.length; n += 2) { ell(S[n][0], S[n][1], 1.8, 2.1); fill(`rgb(${d})`); } }
  });
  /** 嫩草：一丛丛，y 是近处的底 */
  const grass = (x0, x1, y, h, now, n0 = 0, step = 9, a = 1) => { for (let x = x0, n = n0; x < x1; x += step, n++) { const [p, q, t] = RND[((n % 300) + 300) % 300]; for (let m = -2; m <= 2; m++) { const w = Math.sin(now * 1.1 + t * 9 + m * 0.4) * 1.8, X = x + p * 8, H = h * (0.6 + q * 0.6) * (1 - Math.abs(m) * 0.14); g.beginPath(); g.moveTo(X + m * 1.6, y); g.quadraticCurveTo(X + m * 2, y - H * 0.6, X + m * 4.2 + w, y - H); ink(LEAF, 0.85 * a, 1.2); } } };
  /** 露水：一颗颗往下落，落到草上停住 */
  const dew = (s, now, x0, x1, y0, y1, n0 = 26, a = 1) => { for (let n = 0; n < n0; n++) { const [p, q, t] = RND[n + 60], m = (now * 0.16 + t) % 1, X = lerp(x0, x1, p), Y = lerp(y0, y1, m); ell(X, Y, 1.5, 2.2); fill(`rgba(214,236,255,${0.9 * a * Math.sin(Math.PI * m)})`); ell(lerp(x0, x1, q), y1 + (p - 0.5) * 24, 2, 2); fill(`rgba(226,242,255,${a * (0.55 + 0.4 * Math.sin(now * 2 + n))})`); } };
  /** 巴比伦：一排平顶的砖房、带垛口的城墙、阶梯形的高塔。lit 灯亮几成 */
  const babylon = (y, now, lit = 1, a = 1) => {
    const was = g.globalAlpha; g.globalAlpha = was * a;
    for (let n = 0; n < 6; n++) { const w = 128 - n * 21, yy = y - 26 - n * 15; g.beginPath(); g.rect(292 - w / 2, yy - 15, w, 15); fill(n === 5 ? '#3a5a9a' : '#26305a'); ink(GOLD, 0.9, 1.1); for (let q = 6; q < w - 2; q += 7) seg(292 - w / 2 + q, yy - 12, 292 - w / 2 + q, yy - 2, PALE, 0.32, 0.7); } seg(292, y - 26, 292, y - 101, GOLD, 0.55, 2.4);
    for (let n = 0; n < 44; n++) { const [p, q, t] = RND[n + 9], x = L + 10 + n * 28.4, w = 24 + p * 12, h = 28 + q * 40; g.beginPath(); g.rect(x - w / 2, y - h, w, h); fill(n % 2 ? '#1c2549' : '#212b54'); ink(PALE, 0.75, 1); seg(x - w / 2 - 2, y - h, x + w / 2 + 2, y - h, PALE, 0.85, 1.6); for (let m = 0; m < 3; m++) { const wy = y - h + 9 + m * 11; if (wy > y - 16) break; for (const e of [-0.22, 0.24]) { g.beginPath(); g.rect(x + e * w - 2, wy, 4, 5.4); fill(`rgba(255,206,130,${lit * (0.6 + 0.35 * Math.sin(now * 1.2 + n + m * 2 + t * 6)) + 0.06})`); } } }
    const W = []; for (let x = L; x < R; x += 14) W.push([x, y - 22], [x + 7, y - 22], [x + 7, y - 16], [x + 14, y - 16]); path(W); g.lineTo(R, y + 20); g.lineTo(L, y + 20); g.closePath(); fill('#17204a'); ink(GOLD, 0.9, 1.2); for (let yy = y - 11, m = 0; yy < y + 20; yy += 6, m++) { seg(L, yy, R, yy, GOLD, 0.2, 0.5); for (let x = L + (m % 2) * 7; x < R; x += 14) seg(x, yy, x, yy + 6, GOLD, 0.16, 0.5); } g.globalAlpha = was;
  };
  /** 城门：蓝色的琉璃砖，两座方塔，中间一个圆拱的门洞（巴比伦的城门就是这样）；(x, y) 门脚 */
  const gate = (x, y, k, lit = 1) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { const X = e * 40; g.beginPath(); g.rect(X - 19, -108, 38, 108); fill('#24408a'); ink(GOLD, 1, 1.6); for (let q = -19; q < 18; q += 9.5) { g.beginPath(); g.rect(X + q, -116, 5.6, 8); fill('#24408a'); ink(GOLD, 1, 1.1); } for (const yy of [-96, -66, -36]) { seg(X - 19, yy, X + 19, yy, GOLD, 0.9, 1.2); for (let q = -1; q <= 1; q++) { ell(X + q * 11, yy + 14, 3.6, 3.6); ink('255,232,190', 0.9, 1.1); ell(X + q * 11, yy + 14, 1, 1); fill('rgb(255,232,190)'); } } } g.beginPath(); g.rect(-21, -84, 42, 84); fill('#1d3576'); ink(GOLD, 1, 1.4); g.beginPath(); g.moveTo(-14, 0); g.lineTo(-14, -40); g.arc(0, -40, 14, Math.PI, TAU); g.lineTo(14, 0); g.closePath(); fill(`rgba(255,206,130,${0.25 + 0.6 * lit})`); ink(GOLD, 1, 1.6); });
  return { ...P, gold, folk, crown, king, rings, wave, day, far, shaft, rays, prints, column, palace, throne, lamp, bubble, tree, stump, grass, dew, babylon, gate };
}
// 大枝：[从树干多高, 弯点 x, y, 末端 x, y, 粗]
const LIMBS = [[-78, -30, -98, -70, -104, 6], [-84, 32, -100, 74, -110, 6], [-96, -18, -128, -44, -146, 5], [-98, 20, -130, 46, -150, 5], [-104, 0, -140, -4, -178, 5]];
const CLUMP = (() => { const r = seeded(83), out = []; for (let n = 0; n < 900 && out.length < 46; n++) { const t = r() * TAU, q = Math.sqrt(r()), x = Math.cos(t) * 86 * q, y = -132 + Math.sin(t) * 56 * q; if (out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.25) < 14.5)) continue; out.push([x, y, 13 + r() * 6, r()]); } return out.sort((a, b) => a[1] - b[1]); })();

export const BEATS = [
  { at: '安安稳稳地住在自己家里', set: 'home', dur: 5, p: {} },
  { at: '他躺在床上，做了一个梦', set: 'bed', dur: 6, p: {} },
  { at: '却没有一个人讲得出', set: 'tell', dur: 7, p: { sage: 1 } },
  { at: '最后，但以理来了', set: 'tell', dur: 6, p: { sage: 0.35, dan: 1 } },
  { at: '看见地中央有一棵树', set: 'tree', dur: 5.5, p: { grow: 0.36 } },
  { at: '高得顶到天，从地的尽头', set: 'tree', dur: 7, p: { grow: 1 } },
  { at: '走兽在树下得荫凉', set: 'shade', dur: 6.5, p: { come: 1 } },
  { at: '一位圣者，从天上下来', set: 'shade', dur: 6, p: { come: 1, holy: 1 } },
  { at: '砍倒这棵树', set: 'fell', dur: 7, p: {} },
  { at: '用铁和铜的链子箍住', set: 'stump', dur: 6.5, p: { band: 1 } },
  { at: '给他一颗野兽的心', set: 'heart', dur: 8, p: {} },
  { at: '他想把国交给谁，就交给谁', set: 'given', dur: 7.5, p: {} },
  { at: '你要把讲解说出来', set: 'talk', dur: 5.5, p: { ask: 1 } },
  { at: '但以理愣了片刻', set: 'talk', dur: 6, p: { ask: 1, dread: 1 } },
  { at: '那棵树就是你', set: 'you', dur: 7, p: {} },
  { at: '你会被赶出人群', set: 'driven', dur: 7, p: {} },
  { at: '你的国会给你留着', set: 'kept', dur: 6, p: {} },
  { at: '用怜悯穷人除掉你的过错', set: 'mercy', dur: 7.5, p: {} },
  { at: '过了十二个月', set: 'roof', dur: 7.5, p: {}, months: 1 },
  { at: '用大力量建成的大巴比伦', set: 'roof', dur: 6.5, p: { pride: 1 } },
  { at: '国已经离开你了', set: 'roof', dur: 6.5, p: { pride: 0, voice: 1 } },
  { at: '吃草像牛一样', set: 'grass', dur: 7, p: {} },
  { at: '头发长得像鹰的羽毛', set: 'wild', dur: 7.5, p: { wild: 1 } },
  { at: '抬眼望天', set: 'wild', dur: 7, p: { wild: 0, up: 1 } },
  { at: '没有人能拦住他的手', set: 'host', dur: 7.5, p: {} },
  { at: '大臣和贵族来找他', set: 'back', dur: 6.5, p: {} },
  { at: '他能使他们降为卑', set: 'low', dur: 7.5, p: {} },
];
const START = { home: {}, bed: {}, tell: { sage: 0, dan: 0 }, tree: { grow: 0.04 }, shade: { come: 0, holy: 0 }, fell: {}, stump: { band: 0 }, heart: {}, given: {}, talk: { ask: 0, dread: 0 }, you: {}, driven: {}, kept: {}, mercy: {}, roof: { pride: 0, voice: 0 }, grass: {}, wild: { wild: 0, up: 0 }, host: {}, back: {}, low: {} };

const sets = (K) => {
  const { g, at, bale, clouds, dawn, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K, C = court(K);
  const { babylon, bird, bubble, crown, day, deer, dew, far, folk, gate, gold, grass, ground, haze, king, lamp, lion, ox, palace, prints, rays, rings, shaft, shape, sheep, stump, sun, throne, tree, wave } = C;
  const neb = (x, y, a = 1, r = 6) => king(x, y, NEB, a, r), bare = (x, y, a = 1, r = 6) => light(x, y, r, NEB, a);

  /** 树底下的走兽和枝子上的鸟；k 来了几成；run 跑开几成 */
  const guests = (now, k, run = 0) => {
    const A = [[deer, 82, 246, 0.62, 1], [lion, 138, 256, 0.56, 1], [sheep, 262, 252, 0.86, -1], [ox, 316, 262, 0.62, -1], [sheep, 40, 262, 0.8, 1], [deer, 376, 246, 0.56, -1]];
    A.forEach(([f, x, y, z, d], n) => { const e = d > 0 ? -1 : 1, X = lerp(x + e * 240, x, cl(k * 1.3 - n * 0.05)) + e * 300 * run, t = k < 0.95 || (run > 0.02 && run < 0.98) ? now * 7 : 0; at(X, y, 0, () => { g.scale(run > 0.02 ? -d : d, 1); f(0, 0, z, f === lion ? now : t, 0); }); });
    [[78, 96, 0], [326, 88, 1], [112, 40, 2], [292, 34, 3], [98, 146, 4], [308, 140, 5]].forEach(([x, y, n]) => { const q = cl(k * 1.4 - n * 0.06), a = n * 1.1 - 0.5; const X = lerp(x < 200 ? -60 : 460, x, q) + Math.cos(a - 1.4) * 330 * run * (x < 200 ? -1 : 1), Y = lerp(20, y, q) - 180 * run; at(X, Y, 0, () => { g.scale(x < 200 ? 1.25 : -1.25, 1.25); bird(0, 0, 1, q < 0.98 || run > 0.02 ? now * 9 : 1.3, 1); }); });
  };
  /** 七段时间：天上七个圆，过去一个亮一个 */
  const seven = (s, t0, dt, y = 40, a = 1) => { g.setLineDash([2, 6]); g.beginPath(); for (let q = 0; q <= 1.001; q += 0.05) g.lineTo(lerp(56, 344, q), y + 26 - Math.sin(Math.PI * q) * 26); ink(PALE, 0.6 * a, 1); g.setLineDash([]); for (let n = 0; n < 7; n++) { const q = n / 6, x = lerp(56, 344, q), yy = y + 26 - Math.sin(Math.PI * q) * 26, k = ramp(s, t0 + n * dt, t0 + n * dt + 0.6); ell(x, yy, 9.5, 9.5); fill('#1c2648'); ink(PALE, 0.8 * a, 1.1); if (k > 0.01) { haze(x, yy, 26, 26, 0.8 * k * a); g.globalAlpha = k * a; ell(x, yy, 9.5, 9.5); fill('#ecd9a4'); g.globalAlpha = 1; } } };
  const dreamTree = (x, y, h, now, down = 0) => { g.fillStyle = '#1b2a4c'; g.fillRect(x - 160, y, 320, 60); seg(x - 160, y, x + 160, y, LEAF, 0.9, 1.2); if (down < 0.5) tree(x, y, h, now); else stump(x, y - 2, 0.62, 1); };
  const field = (now, y = 176) => { far(y, 0.7, '#14213c'); g.fillStyle = '#16283e'; g.fillRect(L, y + 4, R - L, 500); for (let n = 0; n < 5; n++) grass(L, R, y + 14 + n * 22, 9 + n * 3, now, n * 37, 17 - n, 0.38 + n * 0.1); };

  const talk = ({ s, now, p }) => {
    g.fillStyle = '#10172f'; g.fillRect(L, -400, R - L, 1100); palace(0, [-340, -240, -140, -30, 430, 540, 640, 740]); lamp(34, 214, 52, now); lamp(366, 214, 52, now);
    const w = p.dread; const bx = lerp(128, 268, w), bc = w > 0.5 ? '232,112,88' : NEB; bubble(bx, 92, 86, 58, bc, 1, () => { if (w < 0.5) dreamTree(bx, 128, 0, now, 1); else { g.fillStyle = '#2a1c30'; g.fillRect(bx - 100, 128, 200, 60); seg(bx - 100, 128, bx + 100, 128, bc, 0.9, 1.2); at(bx - 34, 132, 1.42 * ramp(w, 0.5, 1), () => tree(0, 0, 96, now, { leaf: 0.5, fruit: 0.3, dark: 1 })); stump(bx - 40, 130, 0.42, 0); } }); for (const [x, y, r] of [[lerp(128, 278, w), 162, 5], [lerp(126, 281, w), 176, 3.4]]) { ell(x, y, r, r); fill('#141b36'); ink(bc, 0.95, 1.3); }
    neb(126, 200, 1, 10); haze(126, 200, 60, 50, 0.5, NEB); const sh = w * Math.sin(now * 21) * 1.6; gold(282 + sh, 206, 1, 9);
    if (w < 0.5) { wave(140, 200, 0, now, NEB, p.ask * (1 - w * 2), 4, 110, 0.4); rings(282, 206, 1, GOLD, 3, 17, now); }
    else { // 惊慌：外面一圈圈都是抖的
      for (let m = 0; m < 4; m++) { g.beginPath(); for (let n = 0; n <= 40; n++) { const t = (n / 40) * TAU, q = 18 + m * 9 + Math.sin(n * 2.4 + now * 9 + m) * 3.4; g.lineTo(282 + sh + Math.cos(t) * q, 206 + Math.sin(t) * q); } ink(m % 2 ? '232,112,88' : GOLD, (0.95 - m * 0.18) * (w - 0.5) * 2, 1.4); } wave(140, 200, 0, now, NEB, w, 3, 70, 0.4); }
  };

  return {
    home({ s, now }) {
      palace(); const k = ramp(s, 0.2, 3.4); haze(200, 120, 200, 140, 0.5 + 0.3 * k, NEB); throne(200, 156, 1.15); neb(200, 142, 1, 8); rings(200, 142, 0.8, NEB, 3, 18, now); for (const x of [92, 308]) lamp(x, 210, 56, now); // 兴旺：满地的罐子、货包
      for (const [x, h] of [[22, 38], [46, 30], [66, 24], [378, 38], [354, 30], [334, 24]]) jar(x, 246, h * lerp(0.4, 1, k), 1); for (const [x, w] of [[110, 34], [290, 34], [-40, 40], [440, 40]]) bale(x, 250, w, 20, 1); for (let n = 0; n < 9; n++) folk(152 + n * 12, 262 + (n % 2) * 6, k, 2.8);
    },
    bed({ s, now }) {
      palace(1); sky(1); moon(344, 56, 1); far(196, 0.7); palace(1, [-340, -240, -140, -40, 20, 380, 440, 540, 640, 740]); const k = ramp(s, 0.6, 3);
      g.beginPath(); g.rect(110, 208, 180, 24); fill('#3a2c52'); ink(GOLD, 1, 1.6); shape([[108, 208], [200, 192, 292, 208]]); g.closePath(); fill('#5d4688'); ink(GOLD, 1, 1.3); for (let n = 0; n < 11; n++) seg(122 + n * 16, 212, 122 + n * 16, 228, GOLD, 0.5, 1); for (const x of [116, 284]) { seg(x, 232, x, 250, GOLD, 1, 4); } shape([[110, 232], [110, 176, 122, 170]]); ink(GOLD, 1, 4); g.beginPath(); g.roundRect(120, 190, 40, 13, 5); fill('#e6d6ba'); ink(GOLD, 1, 1.1);
      const sh = Math.sin(now * 16) * 1.4 * k; bubble(196, 94, 100 * lerp(0.4, 1, k), 60 * lerp(0.4, 1, k), NEB, k, () => { g.fillStyle = '#1b2a4c'; g.fillRect(90, 138, 240, 40); at(196 + sh, 140, Math.sin(now * 2.2) * 0.07, () => tree(0, 0, 104, now, { dark: 1 })); for (let n = 0; n < 9; n++) { const y = 46 + n * 11, q = (now * 0.5 + n * 0.37) % 1; g.beginPath(); for (let m = 0; m < 12; m++) g.lineTo(90 + q * 260 - m * 7, y + Math.sin(m * 0.9 + n + now * 3) * 5); ink('232,112,88', 0.75 * Math.sin(Math.PI * q), 1.4); } });
      for (const [x, y, r] of [[112, 160, 5], [92, 178, 3.4]]) { ell(x, y, r * k, r * k); fill('#141b36'); ink(NEB, k, 1.2); } neb(68 + sh * 0.6, 204, 1, 7.4); /* 光在床边，枕头空着 */ for (let m = 0; m < 3; m++) ring(68 + sh, 204, 14 + m * 6 + Math.sin(now * 9 + m * 2) * 1.6, '232,112,88', k * (0.8 - m * 0.2), 1.2);
    },
    tell({ s, now, p, B }) {
      palace(0, [-340, -240, -140, -40, 26, 374, 440, 540, 640, 740]); throne(200, 178, 0.86); bubble(200, 66, 84, 50, NEB, 1, () => dreamTree(200, 104, 78, now)); neb(200, 168, 1, 7);
      const T = B.p.dan ? 9 : s; for (let n = 0; n < 24; n++) { const [a, b] = RND[n + 5], e = n % 2 ? 1 : -1, grp = Math.floor(n / 2) % 4, x1 = 200 + e * (68 + (n >> 1) * 11 + a * 5), y1 = 226 + (grp % 2) * 16 + b * 9, q = cl(p.sage * 2.2 - (n >> 1) * 0.05), x = lerp(200 + e * 300, x1, p.sage < 0.99 && !B.p.dan ? q : 1), al = B.p.dan ? lerp(0.35, 1, (p.sage - 0.35) / 0.65) : 1; folk(x, y1, al, 3.2, SAGE);
        // 一根根线伸向那个梦，到一半就断了
        if (n % 3 === 0) { const t = ramp(T, 1.6 + (n % 5) * 0.4, 3.4 + (n % 5) * 0.4), br = ramp(T, 3.4 + (n % 5) * 0.4, 4.4 + (n % 5) * 0.4), tx = 200 + e * (62 + (n % 5) * 9), ty = 112 - (n % 5) * 9, S = []; for (let u = 0; u <= t + 0.001; u += 0.05) S.push([lerp(x, tx, u) + e * Math.sin(Math.PI * u) * 22, lerp(y1, ty, u)]); if (S.length > 1) { g.setLineDash([lerp(12, 3, br), 5 * br]); path(S); ink(SAGE, lerp(0.95, 0.5, br) * al, 1.3); g.setLineDash([]); if (br > 0.05) for (const d of [-1, 1]) seg(tx + e * 5 - 4.5, ty - 4.5 * d, tx + e * 5 + 4.5, ty + 4.5 * d, '232,112,88', br * al, 2); } } }
      if (B.p.dan) { const d = p.dan, x = lerp(-30, 200, d), y = 240; prints((q) => [lerp(-30, 200, q), 252], d, GOLD, 1); haze(x, y, 70, 54, 0.8); gold(x, y, 1, 8); rings(x, y, d, GOLD, 3, 15, now); if (d > 0.9) wave(200, 176, Math.PI / 2, now, NEB, (d - 0.9) * 10, 3, 38, 0.6); }
    },
    tree({ s, now, p }) {
      const k = p.grow; day(0.5); if (k > 0.5) clouds(0.7 * ramp(k, 0.5, 0.95)); // 大地弯下去：从地的尽头都看得见
      const H = (x) => 226 + ((x - 200) / 300) ** 2 * 22; const S = []; for (let x = L; x <= R; x += 10) S.push([x, H(x)]); path(S); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#17283f'); for (let n = 0; n < 6; n++) { path(S.map(([x, y]) => [x, y + n * 9 + n * n])); ink(LEAF, n ? 0.28 - n * 0.03 : 0.95, n ? 0.7 : 1.5); }
      const h = lerp(18, 262, ease(k)); haze(200, 226 - h * 0.6, h * 0.95, h * 0.8, 0.75 * k); tree(200, 230, h, now); const u = ramp(k, 0.6, 1);
      for (const [x, c] of [[-150, 1], [-70, 0], [14, 1], [58, 0], [342, 1], [386, 0], [470, 1], [560, 0]]) { const y = H(x); for (const [e, w, z] of c ? [[-9, 11, 9], [2, 11, 14], [12, 9, 8]] : [[-5, 9, 8], [5, 10, 11]]) { g.beginPath(); g.rect(x + e - w / 2, y - z, w, z); fill('#28325c'); ink(SAND, 1, 0.9); g.beginPath(); g.rect(x + e - 1.2, y - z + 3, 2.4, 3); fill('rgb(255,214,140)'); } folk(x + 22, y - 3, 1, 1.8); if (u > 0.02) { g.setLineDash([2, 5]); seg(x + 22, y - 6, lerp(x + 22, 200 + (x - 200) * 0.12, u), lerp(y - 6, 80, u), LAMP, 0.6 * u, 1); g.setLineDash([]); } }
      if (u > 0.1) { haze(200, -30, 160 * u, 60 * u, u); }
    },
    shade({ s, now, p }) {
      const h = p.holy; day(lerp(0.6, 0.12, h)); far(206, 0.5, '#15263b'); g.fillStyle = '#17293d'; g.fillRect(L, 210, R - L, 400); ell(200, 246, 150, 22); fill('rgba(8,14,30,0.5)'); tree(200, 236, 262, now, { lit: 0.4 * (1 - h) }); for (const [x, y] of [[158, 246], [246, 243], [214, 256], [104, 250], [300, 248]]) { ell(x, y, 4, 4); fill('#f0a45a'); ink('255,232,190', 1, 0.8); } guests(now, p.come); grass(L, R, 292, 15, now, 4, 12, 0.9);
      if (h > 0.01) { const y = lerp(-90, 44, h); g.globalAlpha = 1; shaft(200, 250, 74, 0.72 * h, now); haze(200, y, 130, 90, 1.5 * h, HOLY); light(200, y, 9, HOLY, h); rays(200, y, 15, 42, 22, HOLY, 0.9 * h, 1.4); }
    },
    fell({ s, now }) {
      const k = cl((s - 1.2) / 3) ** 2, drop = ramp(s, 0.6, 3.6); day(0.15); far(206, 0.5, '#15263b'); g.fillStyle = '#17293d'; g.fillRect(L, 210, R - L, 400);
      const X = lerp(200, 112, ramp(s, 0.6, 4)); shaft(X, 232, 40, 0.8 * (1 - ramp(s, 4, 6.4) * 0.6), now); wave(X, 20, Math.PI / 2, now, HOLY, 1 - ramp(s, 4, 6), 5, 130, 0.6);
      guests(now, 1, ramp(s, 0.8, 5)); at(X - 6, 224, 0, () => stump(0, 6, 0.74, 0)); at(X + 14 * k, 216 + 6 * k, k * 1.5, () => tree(0, 8, 250, now, { leaf: 1 - drop * 0.86, fruit: 1 - drop }));
      for (let n = 0; n < 90; n++) { const [a, b, c, d] = RND[n + 20], t = cl((s - 0.7 - c * 2.2) / 2.2), fx = X - 90 + a * 200 + k * 90, y0 = 40 + b * 110, y1 = 222 + d * 62; if (t <= 0) continue; const x = lerp(fx, fx + (a - 0.3) * 130, t) + Math.sin(t * 7 + n) * 9 * (1 - t), y = lerp(y0, y1, t * t); if (n % 4) at(x, y, n + t * 5, () => { shape([[-5, 0], [0, -4, 6, 0], [0, 4, -5, 0]]); g.closePath(); fill('#3b7168'); ink(LEAF, 1, 0.8); }); else { ell(x, y, 4, 4.2); fill('#f0a45a'); ink('255,232,190', 1, 0.9); } }
    },
    stump({ s, now, p }) {
      sky(1); far(150, 0.7, '#14243a'); g.fillStyle = '#17293d'; g.fillRect(L, 154, R - L, 500); haze(200, 160, 190, 110, 0.55 + 0.3 * p.band); for (let n = 0; n < 2; n++) grass(L, R, 176 + n * 14, 13, now, n * 40, 13, 0.6); stump(200, 214, 1.75, p.band); if (p.band > 0.9) for (const y of [163, 189]) rays(200, y, 0, 0, 0, GOLD, 0); grass(L, 128, 246, 22, now, 7, 10); grass(276, R, 246, 22, now, 70, 10); grass(L, R, 280, 26, now, 11, 11); dew(s, now, 30, 370, 30, 236, 30);
      ell(268, 150, 0, 0); // 树没有死：根还在地里
    },
    heart({ s, now }) {
      sky(1); seven(s, 2.6, 0.66, 20); field(now, 168); const k = ramp(s, 1, 3.4); at(76, 244, 0, () => ox(0, 0, 0.92, 0)); at(324, 244, 0, () => { g.scale(-1, 1); ox(0, 0, 0.92, 0); });
      // 「他」：外面还是一点光，里面那颗心从亮的变成和走兽一样的青灰
      const x = 200, y = 222, hrt = (r, c, a) => { shape([[x, y + r], [x - r * 1.7, y - r * 0.2, x - r * 0.6, y - r], [x, y - r, x, y - r * 0.4], [x, y - r, x + r * 0.6, y - r], [x + r * 1.7, y - r * 0.2, x, y + r]]); g.closePath(); fill(`rgba(${c},${a})`); ink(HOLY, 0.9, 1.2); }; haze(x, y, 60, 50, 0.9, k > 0.5 ? '120,150,160' : LAMP); ring(x, y, 24, LAMP, 0.95, 1.6); ring(x, y, 30 + Math.sin(now * 1.6), LAMP, 0.4, 1); hrt(14, '236,240,255', 1 - k); hrt(14, '88,120,120', k); dew(s, now, 20, 380, 70, 246, 26, ramp(s, 0.4, 2)); grass(L, R, 286, 22, now, 11, 11);
    },
    given({ s, now }) {
      sky(1); haze(200, -10, 300, 130, 1.3, HOLY); for (let n = 0; n < 26; n++) { const t = Math.PI * (n + 0.5) / 26; seg(200 + Math.cos(t) * 40, -20 + Math.sin(t) * 30, 200 + Math.cos(t) * 330, -20 + Math.sin(t) * (n % 2 ? 90 : 120), HOLY, 0.3, 1.1); } far(196, 0.6, '#141e3a'); g.fillStyle = '#18223f'; g.fillRect(L, 200, R - L, 400);
      // 一排台阶，从最高的到最低的；王冠从上面来，越过高的，落在最低的那个头上
      const X = [70, 135, 200, 265, 330], H = [92, 68, 46, 24, 4]; for (const [n, x] of [[-3, -190], [-2, -80], ...X.map((v, i) => [i, v]), [6, 480], [7, 600]]) { const h = H[n] ?? 20; g.beginPath(); g.rect(x - 25, 238 - h, 50, h + 6); fill('#2d3762'); ink(GOLD, 0.95, 1.3); for (let y = 238 - h + 9; y < 240; y += 9) seg(x - 25, y, x + 25, y, PALE, 0.3, 0.7); folk(x, 238 - h - 10, 1, [7, 6, 5.2, 4.4, 3.6][n] ?? 4); }
      const t = cl((s - 0.6) / 4.8), i = t * 4, a = Math.min(3, Math.floor(i)), u = i - a, f = (n) => [X[n], 238 - H[n] - 24]; const [x0, y0] = f(a), [x1, y1] = f(a + 1), cx = lerp(x0, x1, ease(u)), cy = lerp(y0, y1, ease(u)) - Math.sin(Math.PI * u) * 20 - (t < 0.01 ? 40 : 0); for (let n = 0; n < 4; n++) if (i > n) { const S = []; for (let q = 0; q <= Math.min(1, i - n) + 0.001; q += 0.1) S.push([lerp(f(n)[0], f(n + 1)[0], ease(q)), lerp(f(n)[1], f(n + 1)[1], ease(q)) - Math.sin(Math.PI * q) * 20]); if (S.length > 1) { g.setLineDash([3, 4]); path(S); ink(GOLD, 0.7, 1.1); g.setLineDash([]); } }
      const e = ramp(s, 5.2, 6.8); shaft(330, 236, 26, 0.85 * e, now); if (e > 0) { haze(330, 226, 70, 60, e); light(330, 224, lerp(3.6, 7, e), LAMP, e); } crown(cx, cy + 4 * e, 0.95);
    },
    talk,
    you({ s, now }) {
      day(0.45); const k = ramp(s, 0.6, 4); clouds(0.6); far(210, 0.5, '#15263b'); g.fillStyle = '#17293d'; g.fillRect(L, 214, R - L, 400); for (const [x, z] of [[-230, 0.8], [-110, 1], [20, 0.9], [380, 0.9], [510, 1], [640, 0.8]]) for (const [e, h] of [[-24, 20], [0, 32], [22, 24]]) { g.beginPath(); g.rect(x + (e - 11) * z, 232 - h * z, 22 * z, h * z); fill('#28325c'); ink(SAND, 1, 1); for (const m of [-5, 3]) { g.beginPath(); g.rect(x + (e + m) * z, 232 - h * z + 6, 3, 4.4); fill('rgb(255,214,140)'); } }
      haze(200, 110, 300 * k, 180 * k, 0.9 * k, NEB); tree(200, 240, 268, now); // 王的光从树根升到树心，枝子伸到地的尽头
      const y = lerp(246, 128, k); { const S = []; for (let q = 0; q <= 1; q += 0.1) S.push([200, lerp(238, y, q)]); path(S); ink(NEB, 0.95, 3); } for (const e of [-1, 1]) for (let m = 0; m < 3; m++) { const S = []; for (let q = 0; q <= k + 0.001; q += 0.05) S.push([200 + e * q * (150 + m * 110), lerp(128, 60 + m * 46, Math.sin(q * 1.57)) + q * q * m * 34]); if (S.length > 1) { path(S); ink(NEB, 0.9 - m * 0.15, 1.6); } } neb(200, y, 1, 13); rays(200, y, 22, 22 + 30 * k, 22, NEB, 0.9 * k, 1.5); for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 30]; folk(-60 + a * 520, 250 + b * 26, 1, 2.6); }
    },
    driven({ s, now }) {
      day(0.35); far(178, 0.8, '#15263b'); g.fillStyle = '#17293d'; g.fillRect(L, 182, R - L, 400); const k = ramp(s, 0.8, 5.6); { const W = []; for (let x = L; x < 96; x += 14) W.push([x, 128], [x + 7, 128], [x + 7, 135], [x + 14, 135]); path(W); g.lineTo(96, 222); g.lineTo(L, 222); g.closePath(); fill('#1c2a5a'); ink(GOLD, 0.95, 1.3); for (let y = 146; y < 222; y += 9) seg(L, y, 96, y, GOLD, 0.22, 0.6); } gate(74, 224, 1.02);
      for (let n = 0; n < 15; n++) { const [a, b] = RND[n + 44]; folk(22 + a * 100, 234 + b * 26, 1, 3); } g.setLineDash([]); // 走出去：冠留在城里
      const F = (q) => [lerp(118, 276, q), 246 - Math.sin(q * Math.PI) * 12]; prints(F, k, NEB, 1.15, 0.055); const [x, y] = F(k); crown(118, 226, 0.95, GOLD, ramp(s, 0.4, 1.4)); ox(240, 212, 0.52, 0); at(346, 222, 0, () => { g.scale(-0.72, 0.72); ox(0, 0, 1, 0); }); at(352, 274, 0, () => { g.scale(-0.68, 0.68); ox(0, 0, 1, 0); }); haze(x, y - 6, 40, 34, 0.7, NEB); bare(x, y - 6, 1, 7); grass(200, R, 284, 22, now, 9, 11, 0.95); grass(L, 200, 290, 12, now, 80, 14, 0.5); dew(s, now, 220, 400, 40, 262, 16, k);
    },
    kept({ s, now }) {
      sky(0.8); dawn(0.28); far(150, 0.7, '#14243a'); g.fillStyle = '#17293d'; g.fillRect(L, 154, R - L, 500); const k = ramp(s, 0.6, 3.6); shaft(200, 150, 46, 0.85 * k, now); for (let n = 0; n < 2; n++) grass(L, R, 176 + n * 14, 13, now, n * 40, 13, 0.6); stump(200, 220, 1.6, 1); haze(200, 118, 100, 80, 1.1 * k); crown(200, lerp(40, 136, k), 1.9); rays(200, 112, 48, 48 + 32 * k, 24, GOLD, 0.9 * k, 1.4); grass(L, 134, 246, 22, now, 7, 10); grass(270, R, 246, 22, now, 70, 10); grass(L, R, 280, 26, now, 11, 11); bare(74, 236, 1, 6.6); haze(74, 236, 40, 34, 0.7, NEB); { const S = []; for (let q = 0; q <= k + 0.001; q += 0.05) S.push([lerp(80, 150, q), lerp(228, 150, q) - Math.sin(q * 3.1) * 26]); if (S.length > 1) { g.setLineDash([3, 5]); path(S); ink(NEB, 0.9, 1.4); g.setLineDash([]); } }
    },
    mercy({ s, now }) {
      palace(0, [-340, -240, -140, -40, 440, 540, 640, 740]); throne(92, 160, 0.82); lamp(166, 212, 60, now); lamp(30, 212, 60, now); const k = ramp(s, 0.4, 3), kx = lerp(92, 150, k), ky = lerp(150, 214, k); // 王从座上下来，把粮食分给穷人
      for (const [x, h] of [[186, 34], [208, 28]]) jar(x, 246, h, 1); bale(172, 258, 34, 20, 1); bale(214, 262, 30, 17, 1); neb(kx, ky, 1, 7.6); haze(kx, ky, 60, 50, 0.7, NEB);
      const N = 12; for (let n = 0; n < N; n++) { const [a, b, c] = RND[n + 90], x = 262 + (n % 6) * 22 + a * 9, y = 218 + Math.floor(n / 6) * 28 + b * 9, t = cl((s - 1.8 - n * 0.26) / 1.3); if (t > 0) { const bx = lerp(210, x, t), by = lerp(236, y - 13, t) - Math.sin(Math.PI * t) * 46; haze(x, y, 34 * t, 30 * t, 0.8 * t); ell(bx, by, 7, 4.2); fill('#d8a765'); ink('255,232,190', 1, 1.1); for (const d of [-3, 0, 3]) seg(bx + d - 1, by - 2, bx + d + 1, by + 2, '140,88,48', 0.9, 0.8); } folk(x, y, lerp(0.42, 1, t), lerp(2.6, 4, t)); }
      // 王身上的过错：一圈锁链，一环一环松开落地
      for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU, q = ramp(s, 2.6 + n * 0.28, 3.8 + n * 0.28), x = kx + Math.cos(t) * 23, y = lerp(ky + Math.sin(t) * 23, 262 + (n % 3) * 5, q * q); ell(x + (n - 6) * 3 * q, y, 6, 3.6, t + 1.57 + q * 3); ink(q > 0.98 ? '120,110,130' : '214,96,84', q > 0.98 ? 0.8 : 1, 2); }
    },
    roof({ s, now, p, B }) {
      const v = p.voice, pr = p.pride; sky(1); if (B.months) { const m = cl(s / 6.4) * 12; for (let n = 0; n < 12; n++) { const x = 34 + n * 30.2, y = 62 - Math.sin(Math.PI * n / 11) * 34, k = cl(m - n); ell(x, y, 8, 8); fill('#1c2648'); ink(PALE, 0.7, 1); if (k > 0) { haze(x, y, 20, 20, 0.6 * k); g.globalAlpha = k; ell(x, y, 8, 8); fill('#ecd9a4'); g.globalAlpha = 1; } } }
      babylon(178, now, lerp(0.8, 1, pr) * (1 - 0.85 * v)); haze(200, 150, 330, 100, 0.35 + 0.6 * pr - 0.3 * v, NEB);
      g.fillStyle = '#2a315a'; g.fillRect(L, 226, R - L, 500); seg(L, 226, R, 226, GOLD, 1, 2.2); for (let x = L; x < R; x += 22) { g.beginPath(); g.rect(x, 214, 13, 12); fill('#2a315a'); ink(GOLD, 0.95, 1.2); } for (let n = 0; n < 5; n++) seg(L, 238 + n * 12, R, 238 + n * 12, PALE, 0.22, 0.7); for (let n = -12; n < 20; n++) seg(200 + n * 40, 226, 200 + n * 66, 300, PALE, 0.18, 0.7);
      const x = B.months ? 200 + Math.sin(s * 1.15 - 1.4) * 96 * (1 - ramp(s, 6, 7.4)) : 200, y = lerp(242, 236, pr), r = lerp(8, 13, pr) * (1 - 0.35 * v); if (B.months) for (let n = 1; n < 24; n++) { const q = s - n * 0.17; if (q > 0) { ell(200 + Math.sin(q * 1.15 - 1.4) * 96 * (1 - ramp(q, 6, 7.4)), y + 13 + (n % 2) * 3, 2.6, 1.4); fill(`rgba(${NEB},${0.8 - n * 0.03})`); } }
      if (pr > 0.05 && !v) { wave(x, y, -Math.PI / 2, now, NEB, pr, 6, 210, 0.95); rays(x, y, 22, 60, 26, NEB, 0.9 * pr, 1.6); }
      shaft(x, y + 8, 54, v, now); if (v > 0.02) { wave(x, -20, Math.PI / 2, now, HOLY, v, 6, 230, 0.5); }
      light(x, y, r, NEB, 1); const ky = y - r - 4; crown(x + 0 * v, lerp(ky, 104, ease(v)), lerp(r / 11, 1.5, v), GOLD, 1); if (v > 0.5) { g.setLineDash([2, 5]); seg(x, ky, x, 110, GOLD, 0.8, 1); g.setLineDash([]); }
    },
    grass({ s, now }) {
      day(0.4); field(now, 160); const k = ramp(s, 0, 2.6), eat = 0.5 + 0.5 * Math.sin(now * 1.6); ox(92, 214, 0.9, 0); at(330, 218, 0, () => { g.scale(-0.96, 0.96); ox(0, 0, 1, 0); }); const x = lerp(20, 206, k), y = 236 + eat * 8 * (k > 0.98 ? 1 : 0); prints((q) => [lerp(20, 206, q), 252], k, NEB, 1.1); haze(x, y - 4, 56, 44, 0.9, NEB); bare(x, y - 4, 1, 8.4); ring(x, y - 4, 15, NEB, 0.8, 1.2); // 和牛一样低头吃草：身边一圈草短了
      for (let n = 0; n < 28; n++) { const X = 90 + n * 9, near = Math.abs(X - 206) < 40 ? 1 - 0.75 * ramp(s, 2.4, 6) : 1; grass(X, X + 5, 268, 22 * near, now, n * 3, 6); } grass(L, 90, 272, 24, now, 11, 10); grass(342, R, 272, 24, now, 90, 10); grass(L, R, 296, 20, now, 40, 12); at(98, 282, 0, () => { g.scale(0.9, 0.9); ox(0, 0, 1, 0); });
    },
    wild({ s, now, p, B }) {
      const w = p.wild, u = p.up; sky(1 - 0.4 * u); dawn(0.75 * u); if (B.p.up) sun(330, lerp(190, 118, u), 15, now, u); else seven(s, 0.4, 0.8, 18); far(172, 0.7, '#14243a'); g.fillStyle = '#17293d'; g.fillRect(L, 176, R - L, 500); for (let n = 0; n < 3; n++) grass(L, R, 194 + n * 16, 13 + n * 2, now, n * 40, 14, 0.55); const x = 200, y = 190;
      if (u > 0.01) { seg(x, y - 20, x, lerp(y - 20, -60, u), NEB, 0.55 * u, 1.3); for (let n = 0; n < 12; n++) { const q = (now * 0.12 + n / 12) % 1; ell(x + Math.sin(n * 2.4) * 5, lerp(y - 24, -40, q), 2, 2); fill(`rgba(${NEB},${u * Math.sin(Math.PI * q)})`); } haze(x, -40, 180, 110, 1.3 * u, HOLY); rays(x, y, 22, 60, 24, NEB, 0.9 * u, 1.5); }
      const a = Math.max(w, (1 - u) * (B.p.up ? 1 : 0)); // 头发像鹰的羽毛：一根根长出来，从背上披下来；最后掉在地上
      const F = (X, Y, rot, len, al) => at(X, Y, rot, () => { shape([[0, 0], [-8, -len * 0.5, 0, -len], [8, -len * 0.5, 0, 0]]); g.closePath(); g.globalAlpha = al; fill('#6b4e30'); ink(GOLD, 1, 1.1); seg(0, 4, 0, -len * 0.94, '255,232,190', 0.9, 0.9); for (let m = 1; m < 7; m++) for (const e of [-1, 1]) seg(0, -len * m / 8, e * 5 * Math.sin(m * 0.42), -len * (m + 0.9) / 8, GOLD, 0.55, 0.6); g.globalAlpha = 1; });
      const N = 21; for (let n = 0; n < N; n++) { const t = lerp(-2.05, 2.05, n / (N - 1)), len = (52 + (n % 3) * 9) * lerp(0.15, 1, a); if (B.p.up) { const [b, c, d] = RND[n + 14]; F(lerp(x + Math.sin(t) * 12, 60 + n * 14, u), lerp(y - Math.cos(t) * 12, 232 + b * 30, u), lerp(t, 1.4 + c * 3, u), lerp(56, 34, u), lerp(1, 0.75, u)); } else if (a > 0.02) F(x + Math.sin(t) * 12, y - Math.cos(t) * 12, t + Math.sin(now * 1.3 + n) * 0.03, len, 1); }
      if (a > 0.02) for (const e of [-1, 1]) for (let m = 0; m < 3; m++) at(x + e * (15 + m * 9), y + 26 + (m % 2) * 3, e * (-0.25 + m * 0.2), () => { const z = lerp(0.2, 1, a); g.scale(e * z, z); shape([[-4, 0], [-6, 16, 5, 30], [7, 14, 4, 0]]); g.closePath(); fill('#f0e2bd'); ink('120,86,40', 1, 1.2); }); // 指甲像鸟的爪子
      haze(x, y, 60, 54, 0.9, NEB); bare(x, y, 1, 13); if (!B.p.up) dew(s, now, 90, 310, 70, 250, 34); grass(L, 120, 262, 24, now, 7, 10); grass(290, R, 262, 24, now, 70, 10); grass(L, R, 290, 22, now, 11, 11);
    },
    host({ s, now }) {
      sky(1); const k = ramp(s, 0.2, 4); haze(200, 20, 420 * k, 220 * k, 1.3 * k, HOLY); for (let n = 0; n < 40; n++) { const t = (n / 40) * TAU; seg(200 + Math.cos(t) * 34, 24 + Math.sin(t) * 26, 200 + Math.cos(t) * (n % 2 ? 380 : 520) * k, 24 + Math.sin(t) * (n % 2 ? 160 : 210) * k, HOLY, 0.28 * k, 1.1); }
      for (let r = 0; r < 5; r++) { const N = 20 + r * 8; for (let n = 0; n < N; n++) { const t = Math.PI * (0.02 + 0.96 * (n / (N - 1))) + Math.sin(now * 0.1 + r) * 0.02, q = 70 + r * 34, on = cl(k * 1.8 - r * 0.18), x = 200 + Math.cos(t) * q * 1.75, y = 24 + Math.sin(t) * q * 0.8; if (y < 214) light(x, y, 2.4 - r * 0.15, HOLY, on * (0.75 + 0.25 * Math.sin(now * 2 + n + r))); } } // 天上的大军
      const S = []; for (let x = L; x <= R; x += 10) S.push([x, 252 + ((x - 200) / 260) ** 2 * 30]); path(S); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#101a33'); ink(PALE, 0.95, 1.4); for (let n = 0; n < 70; n++) { const x = L + 20 + n * 17; ell(x, 249 + ((x - 200) / 260) ** 2 * 30, 1, 1); fill(`rgba(${LAMP},0.8)`); } neb(200, 248, 1, 3.4);
      // 地上横起一道栏杆去拦，光照样穿过去，栏杆从中间断开
      { const b = ramp(s, 1.6, 3), w = ramp(s, 3.4, 5.2), c = '232,112,88'; shaft(200, lerp(20, 250, w), 30, 0.9 * k, now); for (const e of [-1, 1]) at(200 + e * lerp(0, 34, w), 206, e * 0.36 * w, () => { g.globalAlpha = b; g.beginPath(); g.rect(e > 0 ? 0 : -130, -5, 130, 10); fill('#5a2830'); ink(c, 1, 1.8); for (let n = 1; n < 6; n++) seg(e * n * 22, -5, e * n * 22, 5, c, 0.7, 1); g.globalAlpha = 1; }); }
    },
    back({ s, now }) {
      palace(1); day(0.75); far(196, 0.7); palace(1); const k = ramp(s, 0.4, 4.6); haze(200, 120, 230 * k, 170 * k, 1.1 * k, NEB); throne(200, 156, 1.15); crown(200, lerp(-30, 122, k), lerp(1.3, 1.1, k)); light(200, 142, lerp(7, 11, k), NEB, 1); rays(200, 142, 24, 24 + 34 * k, 26, NEB, 0.9 * k, 1.5);
      for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n], e = n % 2 ? 1 : -1, t = cl(k * 1.6 - c * 0.6), x1 = 200 + e * (20 + a * 160), y1 = 228 + b * 40; folk(lerp(200 + e * 320, x1, t), y1, 1, 3.2, n % 5 ? LAMP : '244,168,104'); } for (const x of [100, 300]) lamp(x, 210, 54, now);
    },
    low({ s, now }) {
      sky(1); haze(200, -40, 340, 120, 1.1, HOLY); far(214, 0.6, '#141e3a'); g.fillStyle = '#18223f'; g.fillRect(L, 218, R - L, 400); // 高台上一个个走得骄傲的光，走到头，一级级降到地面；王已经在低处，光朝着上面
      for (let n = 0; n < 6; n++) { const x0 = -L * 0 + L, w = 190 - n * 24 - L; g.beginPath(); g.rect(L, 238 - (n + 1) * 26, 420 + 236 - n * 34, 26); fill(n % 2 ? '#28325c' : '#2d3762'); ink(GOLD, 0.95, 1.3); for (let x = L; x < 236 - n * 34 - 8; x += 24) seg(x + (n % 2) * 12, 238 - (n + 1) * 26, x + (n % 2) * 12, 238 - n * 26, PALE, 0.22, 0.6); }
      const E = (n) => 236 - n * 34; for (let m = 0; m < 5; m++) { const t = cl((s - m * 0.62) / 5.2 + 0.1 - m * 0.0), q = t * 7.4, i = Math.floor(q), u = q - i; let x, y; if (q < 1) { x = lerp(-60 - m * 26, 50, u); y = 82; } else { const lv = Math.min(6, i - 1), l0 = 6 - lv, x0 = lv ? E(l0) + 17 : 50, x1 = Math.min(254 + m * 14, E(l0 - 1) + 17), y0 = 238 - l0 * 26, y1 = 238 - Math.max(0, l0 - 1) * 26; if (l0 <= 0) { x = 254 + m * 14; y = 238; } else { x = lerp(x0, l0 === 1 ? 254 + m * 14 : x1, u); y = u < 0.5 ? y0 : lerp(y0, y1, (u - 0.5) * 2); } } const h = cl((238 - y) / 156), r = lerp(4, 8, h); haze(x, y - 9, 34 * h, 30 * h, 0.8 * h, '232,112,88'); light(x, y - r - 2, r, '232,112,88', lerp(0.55, 1, h)); if (h > 0.5) crown(x, y - r * 2 - 6, 0.55, GOLD, (h - 0.5) * 2); }
      for (let n = 1; n < 5; n++) crown(E(n) - 17, 238 - (n + 1) * 26 - 1, 0.72, GOLD, 0.9 * ramp(s, 5.8 - n * 0.8, 6.4 - n * 0.8)); const k = ramp(s, 0.6, 3); shaft(352, 250, 34, 0.8 * k, now); neb(352, 244, 1, 8); rings(352, 244, k, NEB, 3, 16, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
