// 《但以理书》第 9 章故事版的画面：七十年、披麻蒙灰的祷告、飞来的加百列、七十个七。
// 这里也放第 9 到 12 章共用的布景（stage），后面三章从这里 import。
// 光的说法（接第 6 章）：但以理 = 金；王 = 带小冠的光，大利乌紫、古列青；百姓 = 蓝白；灭了的光只剩一圈。
// 加百列、米迦勒和河上那一位没有样子，只有一道竖着的白光。上帝只画成从上面来的金光。
// 异象照字面画，不解释成历史上的哪一国。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';

export const DARIUS = '190,150,232', CYRUS = '136,200,206', FOE = '232,112,88', SAND = '214,190,142', WHITE = '244,246,255', LEAF = '150,206,186', FIRE = '255,170,92';
export const RND = (() => { const r = seeded(912); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();

export function stage(K) {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, palm, path, ring, seg, sky } = K;
  const P = props(K), { haze, shape } = P;
  const poly = (pts, c, line, a = 1, w = 1.2) => { path(pts); g.closePath(); if (c) fill(c); if (line) ink(line, a, w); };
  const box = (x, y, w, h, c, line, a = 1, lw = 1.2) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, line, a, lw);
  const fade = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const gold = (x, y, a = 1, r = 5) => light(x, y, r, GOLD, a), folk = (x, y, a = 1, r = 2.8, c = LAMP) => light(x, y, r, c, a);
  const crown = (x, y, k, c = GOLD, a = 1) => at(x, y, 0, () => { g.scale(k, k); fade(a, () => { path([[-13, 0], [-13.8, -8.4], [13.8, -8.4], [13, 0]]); g.closePath(); fill('#5a4526'); ink(c, 1, 1.7); seg(-12, -3.4, 12, -3.4, c, 0.8, 0.9); for (const [u, v] of [[-7.5, -6], [0, -6], [7.5, -6]]) { ell(u, v, 2, 2); fill('rgb(255,226,158)'); } }); });
  const king = (x, y, a = 1, r = 6, c = DARIUS) => { if (a <= 0.01) return; light(x, y, r, c, a); crown(x, y - r - 3.5, r / 9, GOLD, a); };
  const rings = (x, y, a, c, n, r0, now) => { for (let m = 0; m < n; m++) ring(x, y, r0 + m * 7 + Math.sin(now * 1.4 + m), c, a * (0.7 - m * (0.55 / n)), 1.1); };
  const gone = (x, y, a = 1, r = 4, c = PALE) => { ring(x, y, r, c, 0.8 * a, 1.2); ring(x, y, r * 1.8, c, 0.22 * a, 0.7); };
  /** 说出去的话：一道道弧，朝 dir 走 */
  const wave = (x, y, dir, now, c, a = 1, n = 4, far = 60, wide = 0.7) => { for (let m = 0; m < n; m++) { const q = (now * 0.3 + m / n) % 1; g.beginPath(); g.arc(x, y, 9 + q * far, dir - wide, dir + wide); ink(c, 0.95 * Math.sin(Math.PI * Math.min(1, q + 0.15)) * a, 1.4); } };
  const night = (k = 0) => { sky(1 - k * 0.8); dawn(k); };
  const far = (y, a = 0.8) => { hills(y, L - 200, R + 200, a); g.fillStyle = '#121c38'; g.fillRect(L, y - 0.5, R - L, 90); };
  const ground = (y, c = '#17203f', line = SAND) => { g.fillStyle = c; g.fillRect(L - 300, y, R - L + 600, 700); seg(L, y, R, y, line, 0.85, 1.3); for (let n = 1; n < 8; n++) seg(L, y + n * (6 + n), R, y + n * (6 + n), PALE, 0.13, 0.6); for (let n = 0; n < 60; n++) { const [a, b, c2] = RND[n + 200]; ell(L + a * (R - L), y + 10 + b * 90, 2 + c2 * 5, 1.2 + c2 * 1.4); ink(line, 0.22, 0.7); } };
  /** 竖着的一道白光：使者没有样子 */
  const angel = (x, y, now, a = 1, k = 1, c = WHITE) => { if (a <= 0.01) return; haze(x, y, 46 * k, 84 * k, 1.1 * a, c); const q = 1 + 0.05 * Math.sin(now * 2); shape([[x, y - 52 * k * q], [x + 6 * k, y - 6 * k, x + 9 * k, y], [x + 6 * k, y + 6 * k, x, y + 40 * k * q], [x - 6 * k, y + 6 * k, x - 9 * k, y], [x - 6 * k, y - 6 * k, x, y - 52 * k * q]]); g.closePath(); fill(`rgba(${c},${0.42 * a})`); for (const e of [-1, 1]) seg(x, y, x + e * 26 * k * q, y, c, 0.75 * a, 1.2); light(x, y, 6 * k, c, a); };
  const mark = (x, y, h, c, a) => seg(x, y, x, y - h, c, a, 2);

  /** 一段墙：b 1 是好的，0 是塌的（矮一截、顶上缺口） */
  const wall = (x, y, w, h, b = 1, { c = '#26305a', line = GOLD, n = 0, teeth = 0, a = 1 } = {}) => {
    const H = h * lerp(0.26 + 0.42 * RND[n][0], 1, b), pts = [[x, y]], m = Math.max(3, Math.ceil(w / 7));
    for (let i = 0; i <= m; i++) { const cut = (1 - b) * h * 0.34 * RND[(n * 7 + i) % 400][1]; const top = y - Math.max(3, H - cut), px = x + (w * i) / m; if (i && b < 0.98) pts.push([px, pts.at(-1)[1]]); pts.push([px, top]); }
    pts.push([x + w, y]); poly(pts, c, line, a, 1.2);
    g.save(); path(pts); g.closePath(); g.clip(); for (let r = 1, q = y - 6; q > y - h; q -= 6, r++) { seg(x, q, x + w, q, line, 0.2 * a, 0.6); for (let i = x + (r % 2) * 5; i < x + w; i += 10) seg(i, q, i, q + 6, line, 0.15 * a, 0.5); } g.restore();
    if (teeth && b > 0.7) for (let i = x + 1; i < x + w - 3; i += 9) box(i, y - H - 5, 5, 5, c, line, a * cl((b - 0.7) * 3.3), 0.9);
  };
  const rubble = (x0, x1, y, n, a = 1, s = 7) => { for (let i = 0; i < n; i++) { const [u, v, w, z] = RND[i + 150], x = lerp(x0, x1, (i + u) / n), r = 2.5 + w * 5; poly([[x - r, y + v * s], [x - r * 0.5, y + v * s - r * 1.1], [x + r * 0.7, y + v * s - r * (0.7 + z * 0.5)], [x + r, y + v * s]], '#343a5e', SAND, 0.8 * a, 0.9); } };
  /** 圣殿的正面：平顶的长方石屋，门前两根柱子和台阶；(x, y) 是台阶脚下中间。b 1 好的、0 塌的 */
  const temple = (x, y, k, b = 1, lit = 1) => at(x, y, 0, () => {
    g.scale(k, k); for (let n = 0; n < 3; n++) box(-48 + n * 5, -5 - n * 5, 96 - n * 10, 5, '#2c3664', GOLD, 0.9, 1);
    wall(-36, -15, 25, 66, b, { n: 3 }); wall(11, -15, 25, 66, b, { n: 8 });
    if (b > 0.6) fade((b - 0.6) * 2.5, () => { box(-40, -88, 80, 10, '#36406e', GOLD, 1, 1.3); box(-11, -78, 22, 20, '#26305a', GOLD, 0.9, 1); });
    if (b > 0.6) { box(-11, -58, 22, 43, '#0c1226', GOLD, 1, 1.3); haze(0, -34, 26, 34, 0.9 * lit * b); box(-7, -52, 14, 37, `rgba(${GOLD},${0.42 * lit * b})`); } else box(-11, -44, 22, 29, '#0a0f20');
    for (const [e, d] of [[-1, 0.9], [1, 0.35]]) { const h = lerp(44 * d, 48, b); box(e * 22 - 4, -15 - h, 8, h, '#4a5688', GOLD, 1, 1.2); for (const q of [-1.4, 1.4]) seg(e * 22 + q, -17, e * 22 + q, -13 - h, GOLD, 0.35, 0.6); if (b > 0.7) { box(e * 22 - 7, -21 - h, 14, 6, '#6a5a3a', GOLD, 1, 1.2); } else seg(e * 22 - 4, -15 - h, e * 22 + 4, -19 - h, GOLD, 1, 1.2); }
    if (b < 0.7) { fade(1 - b / 0.7, () => { rubble(-46, 46, -6, 16); at(31, -9, -0.18, () => { for (let n = 0; n < 3; n++) box(-14 + n * 12, -8, 11, 8, '#4a5688', GOLD, 0.9, 1); }); }); }
  });
  /** 山上的圣城，从侧面看：城墙、平顶的房子、中间高处是圣殿。(x, y) 是山脚中间，宽约 260 */
  const city = (x, y, k, b = 1, { lit = b, moat = 0, now = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); shape([[-190, 4], [-120, -4, -96, -26], [-50, -52, 0, -54], [54, -52, 98, -26], [124, -4, 190, 4]]); g.closePath(); fill('#1c2648'); ink(SAND, 0.8, 1.2); for (let n = 0; n < 16; n++) { const q = -112 + n * 15; seg(q, -8 - RND[n][0] * 14, q + 8, -2 - RND[n][0] * 14, SAND, 0.25, 0.8); }
    temple(0, -52, 0.72, b, lit);
    for (const [q, h, w, n] of [[-88, 24, 22, 11], [-62, 32, 24, 12], [42, 33, 24, 13], [68, 25, 22, 14]]) { const yy = -30 - 14 * (1 - Math.abs(q + 11) / 100); wall(q, yy + 10, w, h, b, { c: '#222c54', line: PALE, n }); if (b > 0.5) for (const e of [5, 14]) { box(q + e, yy + 16 - h, 4, 6, `rgba(255,226,158,${lit * (0.6 + 0.3 * Math.sin(now * 1.6 + q + e))})`); } }
    for (const [q, w, n] of [[-112, 42, 21], [-70, 42, 22], [-28, 16, 23], [12, 16, 24], [28, 42, 25], [70, 42, 26]]) wall(q, 2 - (Math.abs(q + w / 2) < 60 ? -4 : 0), w, 28, b, { c: '#2a3560', n, teeth: 1 });
    wall(-14, 6, 6, 34, b, { c: '#2a3560', n: 31 }); wall(8, 6, 6, 34, b, { c: '#2a3560', n: 32 }); if (b > 0.6) { box(-8, -24, 16, 30, '#0b1022', GOLD, 1, 1.2); box(-8, -28, 16, 5, '#36406e', GOLD, 1, 1); } if (b < 0.7) fade(1 - b / 0.7, () => rubble(-116, 116, 6, 26));
    if (moat > 0.01) fade(moat, () => { shape([[-124, 9], [0, 22, 124, 9], [128, 17], [0, 34, -128, 17]]); g.closePath(); fill('#0a1430'); ink(SAND, 0.95, 1.2); for (let n = 0; n < 9; n++) { const q = -100 + n * 24; seg(q, 17 + 7 * (1 - (q / 120) ** 2), q + 12, 17 + 7 * (1 - (q / 120) ** 2), SAND, 0.4, 0.9); } box(-7, 5, 14, 26, '#4b3a2c', GOLD, 1, 1.1); });
  });
  /** 一卷展开的皮纸，只有短线，没有字。seal 印几成，shut 合起来几成 */
  const scroll = (x, y, k, { a = 1, lit = 0, shut = 0, seal = 0, n0 = 80 } = {}) => at(x, y, 0, () => fade(a, () => {
    g.scale(k, k); const H = lerp(44, 7, shut); if (lit) haze(0, 0, 110, 100, lit); box(-34, -H, 68, H * 2, '#c9b588', '110,84,50', 1, 1.2);
    g.save(); g.beginPath(); g.rect(-34, -H, 68, H * 2); g.clip(); for (let n = 0; n < 9; n++) { let q = 27; for (let m = 0; m < 5 && q > -24; m++) { const w = 5 + RND[n * 5 + m + n0][0] * 9; seg(q, -33 + n * 8, Math.max(-27, q - w), -33 + n * 8, '92,68,44', 0.85, 1.7); q -= w + 4; } } g.restore();
    for (const e of [-1, 1]) { g.beginPath(); g.roundRect(-41, e * (H + 2) - 5, 82, 10, 5); fill('#8a6a42'); ink('250,222,168', 1, 1.3); for (const d of [-44, 44]) { ell(d, e * (H + 2), 3.4, 4); fill(`rgb(${GOLD})`); } }
    if (seal > 0) { for (const e of [-1, 1]) seg(e * 7, -H - 8, e * 7, H + 8, '110,60,56', seal, 2.4); g.beginPath(); for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU, q = 12 * seal * (1.05 + 0.08 * Math.sin(n * 2.7)); g.lineTo(Math.cos(t) * q, Math.sin(t) * q); } g.closePath(); fill('#8a3a44'); ink('255,200,170', 1, 1.4); ring(0, 0, 8 * seal, '255,226,158', 0.9, 1); seg(-4 * seal, 3 * seal, 4 * seal, -3 * seal, '255,226,158', 1, 1.3); seg(-4 * seal, -3 * seal, 4 * seal, 3 * seal, '255,226,158', 1, 1.3); }
  }));
  const flame = (x, y, h, now, a = 1, c = FIRE) => { if (a <= 0.02 || h <= 0.5) return; const q = h * (1 + 0.1 * Math.sin(now * 7 + x)), w = Math.sin(now * 5 + x) * h * 0.08; haze(x, y - q * 0.4, h * 1.7, h * 1.5, 0.8 * a, c); shape([[x - h * 0.3, y], [x - h * 0.36, y - q * 0.45, x + w, y - q], [x + h * 0.4, y - q * 0.4, x + h * 0.3, y], [x, y + h * 0.12, x - h * 0.3, y]]); g.closePath(); fill(`rgba(${c},${0.9 * a})`); shape([[x - h * 0.14, y], [x - h * 0.16, y - q * 0.3, x + w * 0.5, y - q * 0.55], [x + h * 0.18, y - q * 0.3, x + h * 0.14, y]]); g.closePath(); fill(`rgba(255,240,196,${a})`); };
  /** 小油灯：一只捏出嘴的陶碟 */
  const lamp = (x, y, k, now, a = 1) => { at(x, y, 0, () => { g.scale(k, k); shape([[-9, -5], [-8, 2, 0, 2], [7, 2, 11, -5], [0, -2, -9, -5]]); g.closePath(); fill('#5c4530'); ink(GOLD, 1, 1.1); }); flame(x + 9 * k, y - 5 * k, 10 * k, now, a); };
  /** 祭坛：四角有角的石坛 */
  const altar = (x, y, k, fire, now, smoke = fire) => { at(x, y, 0, () => { g.scale(k, k); box(-34, -8, 68, 8, '#2c3664', GOLD, 1, 1.1); box(-27, -40, 54, 32, '#36406e', GOLD, 1, 1.4); for (let r = 0; r < 4; r++) { seg(-27, -32 + r * 7, 27, -32 + r * 7, GOLD, 0.28, 0.7); for (let i = -20 + (r % 2) * 7; i < 26; i += 14) seg(i, -39 + r * 7, i, -32 + r * 7, GOLD, 0.22, 0.6); } box(-30, -46, 60, 6, '#4a5688', GOLD, 1, 1.2); for (const e of [-1, 1]) poly([[e * 30, -46], [e * 32, -56], [e * 21, -46]], '#4a5688', GOLD, 1, 1.2); }); if (fire > 0.02) for (const [d, h] of [[-12, 20], [11, 22], [0, 32]]) flame(x + d * k, y - 46 * k, h * k * fire, now, fire); if (smoke > 0.02) for (let n = 0; n < 3; n++) { const pts = []; for (let q = 0; q < 90; q += 6) pts.push([x + (n - 1) * 7 * k + Math.sin(q * 0.06 - now * 1.2 + n) * (3 + q * 0.09), y - 74 * k - q * k]); path(pts); ink(PALE, 0.4 * smoke, 1); } };
  /** 平顶泥砖房，窗里亮灯 */
  const house = (x, y, w, h, { c = '#1f2950', line = PALE, lit = 1, n = 0, a = 1 } = {}) => fade(a, () => { box(x - w / 2, y - h, w, h, c, line, 0.9, 1.2); for (let q = y - 7; q > y - h; q -= 7) seg(x - w / 2, q, x + w / 2, q, line, 0.15, 0.5); box(x - w / 2 - 2, y - h - 3, w + 4, 4, c, line, 1, 1); box(x - w * 0.1, y - h * 0.48, w * 0.24, h * 0.48, '#0b1022', GOLD, 0.8, 0.9); box(x - w * 0.36, y - h * 0.78, w * 0.16, h * 0.18, `rgba(255,226,158,${lit * (0.65 + 0.2 * RND[n][2])})`, GOLD, 0.7, 0.8); });
  /** 金字塔（埃及那一边）*/
  const pyramids = (x, y, k, a = 1) => fade(a, () => { for (const [d, w, h] of [[46, 42, 34], [0, 64, 54]]) { poly([[x + (d - w) * k, y], [x + d * k, y - h * k], [x + (d + w) * k, y]], '#4a3f4c', SAND, 1, 1.2); poly([[x + d * k, y - h * k], [x + (d + w) * k, y], [x + (d + w * 0.28) * k, y]], '#2c2a40'); for (let n = 1; n < 8; n++) { const t = n / 8; seg(x + (d - w * t) * k, y - h * (1 - t) * k, x + (d + w * t) * k, y - h * (1 - t) * k, SAND, 0.3, 0.6); } } });
  /** 带窗的屋里：k 天色 0 夜 1 黄昏 */
  const room = (now, k = 0) => {
    g.fillStyle = '#10172f'; g.fillRect(L, -400, R - L, 1100); for (let y = -150, m = 0; y < 206; y += 15, m++) { seg(L, y, R, y, PALE, 0.12, 0.6); for (let x = L + (m % 2) * 18; x < R; x += 36) seg(x, y, x, y + 15, PALE, 0.09, 0.6); }
    g.fillStyle = '#1f2342'; g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, SAND, 0.9, 1.4); for (let n = 1; n < 7; n++) seg(L, 206 + n * (6 + n), R, 206 + n * (6 + n), PALE, 0.16, 0.7);
    const q = g.createLinearGradient(0, 40, 0, 130); q.addColorStop(0, k > 0.5 ? '#4a3c66' : '#0b1430'); q.addColorStop(1, k > 0.5 ? '#e59a5c' : '#24365f'); g.fillStyle = q; g.fillRect(62, 44, 74, 84); if (k <= 0.5) for (let n = 0; n < 9; n++) { ell(66 + RND[n][0] * 66, 48 + RND[n][1] * 56, 1, 1); fill('rgba(220,230,250,0.9)'); } poly([[62, 128], [62, 114], [84, 106], [104, 113], [122, 104], [136, 111], [136, 128]], '#3a3550', SAND, 0.7, 0.9); box(62, 44, 74, 84, null, GOLD, 1, 3); seg(54, 129, 144, 129, GOLD, 1, 4);
    for (const x of [-230, 640]) { box(x - 37, 44, 74, 84, k > 0.5 ? '#a8705c' : '#16244a', GOLD, 0.9, 2.4); seg(x - 45, 129, x + 45, 129, GOLD, 1, 3); }
    for (let x = L; x < R; x += 46) box(x, 4, 16, 11, '#3a2f30', GOLD, 0.7, 1);
  };
  /** 炭灰堆，上面铺着粗麻布 */
  const ashes = (x, y, k, now) => { for (const [r, h, c] of [[78, 21, '#3b3d52'], [58, 29, '#4c4e62']]) { shape([[x - r * k, y], [x - r * 0.6 * k, y - h * k, x, y - h * k], [x + r * 0.6 * k, y - h * k, x + r * k, y]]); g.closePath(); fill(c); ink(PALE, 0.55, 1); } for (let n = 0; n < 46; n++) { const [a, b] = RND[n]; ell(x + (a - 0.5) * 120 * k, y - 2 - b * 15 * k * (1 - Math.abs(a - 0.5) * 1.6), 1.5, 1); fill(`rgba(${n % 5 ? '196,200,216' : FIRE},${n % 5 ? 0.55 : 0.4 + 0.3 * Math.sin(now * 2 + n)})`); } };
  const sack = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); const S = [[-46, 9], [-38, -3, -27, -7], [-20, -15, -9, -13], [0, -8, 9, -14], [20, -17, 27, -8], [38, -2, 49, 12], [40, 9, 33, 15], [24, 7, 14, 12], [4, 16, -6, 10], [-16, 6, -25, 13], [-34, 15, -46, 9]]; for (let n = 0; n < 17; n++) seg(-44 + n * 5.6, 8 + (n % 3), -46 + n * 5.8, 17 + (n % 3) * 1.6, SAND, 0.9, 0.9); shape(S); g.closePath(); fill('#6b5638'); ink(SAND, 1, 1.3); g.save(); shape(S); g.closePath(); g.clip(); for (let n = -14; n < 14; n++) { seg(n * 5, -24, n * 5 + 14, 14, '40,30,20', 0.55, 0.8); seg(n * 5 + 14, -24, n * 5, 14, SAND, 0.28, 0.6); } g.restore(); for (const [a, b, c, d] of [[-9, -12, -14, 9], [9, -13, 5, 10], [27, -7, 25, 8], [-27, -6, -32, 9]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2 + 4, (b + d) / 2, c, d); ink('30,22,14', 0.8, 1.6); } });
  /** 拿矛和圆盾的一队人：光点加矛、盾，不画人。dir 朝哪边 */
  const troop = (x, y, n, c, dir, now, { a = 1, gap = 11, rows = 2, march = 1, down = 0 } = {}) => { for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const m = r * n + i, [u, v] = RND[(m * 3 + 17) % 400], px = x + dir * (-i * gap - r * 5 + (u - 0.5) * 4), py = y + r * 11 + (v - 0.5) * 4 + Math.sin(now * 4 * march + m) * 0.9 * march; if (down > u) { gone(px, py + 3, 0.8 * a, 2.6, c); seg(px - 7, py + 6, px + 8, py + 5, SAND, 0.6 * a, 1); continue; } seg(px + dir * 3, py + 6, px + dir * 7, py - 19, SAND, 0.9 * a, 1.1); poly([[px + dir * 7 - 1.6, py - 18], [px + dir * 7.6, py - 25], [px + dir * 7 + 1.8, py - 18]], `rgba(${LAMP},${a})`); light(px, py, 2.6, c, a); ell(px + dir * 3.4, py + 3, 3, 4); fill(`rgba(40,48,86,${a})`); ink(c, a, 1.1); } };
  /** 泥砖的堡垒，墙头有垛口；(x, y) 底边中间 */
  const fort = (x, y, k, c = PALE, { b = 1, flag = 0 } = {}) => at(x, y, 0, () => { g.scale(k, k); wall(-46, 0, 92, 40, b, { c: '#222c54', line: c, n: 40, teeth: 1 }); for (const [e, n] of [[-54, 41], [-12, 43], [36, 42]]) wall(e, 2, 20, e === -12 ? 62 : 56, b, { c: '#2b3766', line: c, n, teeth: 1 }); if (b > 0.5) box(-7, -22, 12, 24, '#0b1022', GOLD, 1, 1.2); if (flag) for (const e of [-44, 46]) for (const q of [-36, -26]) box(e - 2, q, 4, 6, 'rgba(255,226,158,0.8)'); if (b < 0.6) fade(1 - b, () => rubble(-60, 60, 3, 14)); });
  /** 金银宝器堆：碗、杯、锭、宝石 */
  const hoard = (x, y, k, now, a = 1) => at(x, y, 0, () => fade(a, () => { g.scale(k, k); haze(0, -16, 70, 44, 0.7); for (let r = 0; r < 4; r++) for (let i = 0; i < 6 - r; i++) { const px = (i - (5 - r) / 2) * 15, py = -r * 8, s = (r * 3 + i) % 2; poly([[px - 7, py], [px - 5, py - 7], [px + 5, py - 7], [px + 7, py]], s ? '#a8854a' : '#8f9cc0', s ? '255,226,158' : WHITE, 1, 1); } for (const [px, py, c] of [[-46, 0, GOLD], [47, 0, WHITE]]) { shape([[px - 8, py - 18], [px - 7, py - 8, px - 1, py - 7], [px - 1, py - 2], [px - 6, py], [px + 6, py], [px + 1, py - 2], [px + 1, py - 7], [px + 7, py - 8, px + 8, py - 18]]); g.closePath(); fill(c === GOLD ? '#8a6a34' : '#6f7da6'); ink(c, 1, 1.2); } jar(0, -30, 20, 1); for (const [px, py, c] of [[-23, -20, '120,214,180'], [22, -20, '236,104,112'], [-9, -34, '120,170,255'], [11, -36, '236,104,112']]) { poly([[px, py - 5], [px + 4, py], [px, py + 5], [px - 4, py]], `rgb(${c})`, WHITE, 0.9, 0.8); } for (let n = 0; n < 5; n++) { const q = 3 + 2 * Math.sin(now * 3 + n * 2), px = RND[n][0] * 70 - 35, py = -8 - RND[n][1] * 26; seg(px - q, py, px + q, py, '255,248,220', 0.8, 0.9); seg(px, py - q, px, py + q, '255,248,220', 0.8, 0.9); } }));
  return { ...K, ...P, altar, angel, ashes, box, city, crown, fade, far, flame, folk, fort, gold, gone, ground, hoard, house, king, lamp, mark, night, poly, pyramids, rings, room, rubble, sack, scroll, temple, troop, wall, wave };
}

export const BEATS = [
  { at: '玛代人大利乌被立为', set: 'babel', dur: 6, p: {} },
  { at: '从书卷里弄明白了一个年数', set: 'years', dur: 8, p: {} },
  { at: '不吃东西，披上麻布', set: 'ash', dur: 6, p: {} },
  { at: '大而可畏的上帝', set: 'tablets', dur: 6, p: { bond: 1 } },
  { at: '偏离了你的诫命', set: 'road', dur: 6.5, p: {} },
  { at: '众先知奉上帝的名', set: 'prophets', dur: 7, p: {} },
  { at: '脸上蒙羞属于我们', set: 'exile', dur: 7, p: {} },
  { at: '早就写着咒诅', set: 'curse', dur: 6.5, p: {} },
  { at: '普天之下', set: 'fallen', dur: 6, p: {} },
  { at: '从埃及地领出来', set: 'egypt', dur: 7, p: {} },
  { at: '怒气和愤怒从耶路撒冷', set: 'anger', dur: 6.5, p: {} },
  { at: '使你的脸光照', set: 'shine', dur: 6.5, p: {} },
  { at: '求你听！', set: 'cry', dur: 6.5, p: {} },
  { at: '飞得极快', set: 'flight', dur: 5, p: {} },
  { at: '挨近了他', set: 'near', dur: 6, p: {} },
  { at: '就有话发出来了', set: 'word', dur: 6.5, p: {} },
  { at: '已经定了七十个七', set: 'weeks', dur: 7, p: { all: 1 } },
  { at: '要止住过犯', set: 'anoint', dur: 7, p: {} },
  { at: '有七个七。', set: 'weeks', dur: 7, p: { all: 1, one: 1 } },
  { at: '街道和壕沟', set: 'rebuild', dur: 7, p: {} },
  { at: '要被剪除', set: 'cutoff', dur: 6, p: {} },
  { at: '要像洪水一样', set: 'flood', dur: 7, p: {} },
  { at: '祭和素祭停止', set: 'halt', dur: 7, p: {} },
  { at: '使人憎恶的东西', set: 'wing', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}])); START.tablets = { bond: 0 }; START.weeks = { all: 0, one: 0 };

const sets = (K0) => {
  const K = stage(K0), { g, altar, angel, ashes, at, box, city, coil, crown, ell, fade, far, fill, flame, folk, gold, gone, ground, haze, hills, house, ink, jar, king, lamp, light, mark, night, palm, path, poly, pyramids, ring, rings, room, sack, scroll, seg, shape, temple, wave } = K;
  /** 从上面落下来的光 */
  const beam = (x, y, w, a) => { if (a <= 0.01) return; path([[x - w * 0.35, -200], [x + w * 0.35, -200], [x + w, y], [x - w, y]]); g.closePath(); const q = g.createLinearGradient(0, -120, 0, y); q.addColorStop(0, `rgba(${GOLD},${0.6 * a})`); q.addColorStop(1, `rgba(${GOLD},${0.12 * a})`); fill(q); };
  return {
    babel({ s, now }) { // 巴比伦的夜，城里一扇窗后面是但以理；王冠落到王的光上
      const k = ramp(s, 0.4, 3.4); night(0.1); far(176, 0.7);
      for (let n = 0; n < 6; n++) { const w = 132 - n * 21; box(200 - w / 2, 176 - n * 17 - 17, w, 17, n % 2 ? '#2a3462' : '#232c56', GOLD, 0.8, 1.1); for (let q = 6; q < w; q += 9) seg(200 - w / 2 + q, 176 - n * 17 - 14, 200 - w / 2 + q, 176 - n * 17 - 3, PALE, 0.2, 0.6); } poly([[190, 176], [196, 74], [204, 74], [210, 176]], '#3a4678', GOLD, 0.9, 1); for (let n = 1; n < 16; n++) seg(196 - n * 0.4 + 5, 74 + n * 6.4, 204 + n * 0.4 - 5, 74 + n * 6.4, GOLD, 0.6, 0.8);
      king(200, 60, 1, 8); crown(200, lerp(-20, 48, k), 1); rings(200, 60, k, DARIUS, 3, 18, now);
      for (let x = -400, n = 0; x < 820; x += 36, n++) if (Math.abs(x - 200) > 70) house(x, 190, 32, 26 + RND[n][0] * 22, { n, lit: 0.35 }); ground(190); house(130, 212, 60, 56, { lit: 0 }); box(110, 164, 22, 20, '#e8b970', GOLD, 1, 1.5); haze(121, 174, 50, 44, 0.8); gold(121, 176, 1, 5); palm(66, 218, 44, 0.8); palm(330, 218, 44, 0.8); for (let n = 0; n < 12; n++) folk(180 + n * 13, 226 + (n % 3) * 5, 0.8, 2.2);
    },
    years({ s, now }) { // 摊开的书卷，上面七十道记号一道一道亮，底下是废墟
      night(0); far(150, 0.7); ground(156, '#141c38', PALE); city(200, 158, 0.86, 0, { lit: 0 });
      const k = cl((s - 0.6) / 5.4) * 70; for (let n = 0; n < 70; n++) { const x = 38 + (n % 35) * 9.5, y = 14 + Math.floor(n / 35) * 26; mark(x, y + 18, 17, GOLD, n < k ? 1 : 0.18); if (n < k) haze(x, y + 9, 7, 14, 0.5); }
      box(96, 238, 208, 9, '#5c452c', GOLD, 1, 1.2); for (const x of [110, 284]) box(x, 247, 7, 40, '#5c452c', GOLD, 0.9, 1); at(200, 212, 0, () => { g.scale(1.25, 0.56); scroll(0, 0, 1, { lit: 0.8 }); }); lamp(284, 236, 1.2, now); gold(132, 226, 1, 6);
    },
    ash({ s, now }) {
      room(now, 0); const k = ramp(s, 0.3, 3); ashes(210, 238, 1.15, now); sack(210, 214, 1.25); gold(lerp(40, 124, k), lerp(238, 226, k), 1, 7.5); /* 光在麻布旁边，不压在布堆上 */
      ell(330, 226, 20, 6); fill('#0d1226'); ink(SAND, 1, 1.4); shape([[310, 226], [314, 241, 330, 242], [346, 241, 350, 226]]); fill('#4b3a2c'); ink(SAND, 1, 1.3); jar(372, 240, 32, 0.8); // 空碗
      const u = ramp(s, 3, 5.5); for (let n = 0; n < 5; n++) { const q = ((now * 0.12 + n / 5) % 1) * u; ell(lerp(122, 99, q), lerp(214, 86, q) - Math.sin(q * Math.PI) * 16, 2.2, 2.2); fill(`rgba(${GOLD},${u * (1 - q * 0.5)})`); } wave(122, 220, -Math.PI * 0.55, now, GOLD, u, 4, 100, 0.36);
    },
    tablets({ s, now, p }) { // 两块石板，一根金绳从上面连到每一个人
      night(0); haze(200, -10, 230, 120, 1.1); beam(200, 170, 70, 0.5); const k = p.bond; ground(214); for (const e of [-1, 1]) at(200 + e * 34, 96, e * 0.03, () => { box(-28, -40, 56, 82, '#59617f', WHITE, 1, 1.7); for (let n = 0; n < 5; n++) { let q = 20; for (let m = 0; m < 4 && q > -18; m++) { const w = 5 + RND[n * 4 + m + (e + 1) * 20][0] * 8; seg(q, -26 + n * 13, Math.max(-20, q - w), -26 + n * 13, '24,30,56', 0.9, 2.2); q -= w + 4; } } });
      for (let n = 0; n < 19; n++) { const x = 38 + n * 18, y = 222 + (n % 3) * 9; g.beginPath(); g.moveTo(200, 140); g.quadraticCurveTo(lerp(200, x, 0.6), 160, lerp(200, x, k), lerp(140, y - 4, k)); ink(GOLD, 0.75 * k, 1.2); folk(x, y, 1, 3); const q = (now * 0.2 + RND[n][0]) % 1; if (k > 0.9) { ell(lerp(200, x, q * q * 0.4 + q * 0.6), lerp(140, y, q), 1.5, 1.5); fill(`rgba(255,240,200,${Math.sin(q * Math.PI)})`); } }
    },
    road({ s, now }) { // 一条亮的路，走的人一个个偏到黑地里去
      night(0); far(110, 0.7); g.fillStyle = '#0e1530'; g.fillRect(L, 114, R - L, 500); poly([[186, 114], [214, 114], [300, 300], [100, 300]], 'rgba(231,191,106,0.3)', GOLD, 1, 1.6); haze(200, 106, 90, 60, 1.2); for (const e of [-1, 1]) box(200 + e * 9 - 7, 82, 14, 28, '#59617f', WHITE, 1, 1.3);
      for (let n = 0; n < 9; n++) seg(200 - 14 - n * 9, 124 + n * n * 2.1, 200 + 14 + n * 9, 124 + n * n * 2.1, GOLD, 0.25, 0.8);
      for (let n = 0; n < 22; n++) { const [a, b, c] = RND[n + 30], e = n % 2 ? 1 : -1, k = ramp(s, 0.2 + a * 1.8, 3.6 + a * 1.8), y0 = 254 - b * 100, X = 200 + e * (100 + c * 90), Y = y0 - 6 + a * 26, pt = (q) => [lerp(200 + (c - 0.5) * 40, X, q), lerp(y0, Y, q) - Math.sin(q * 3) * 8]; for (let q = 0.06; q < k; q += 0.07) { const [u, v] = pt(q); ell(u, v + 3, 1.4, 0.9); fill(`rgba(${PALE},0.3)`); } const [x, y] = pt(k); light(x, y, 3.2, LAMP, 1 - 0.25 * k); }
    },
    prophets({ s, now }) { // 左边传话的人一直在喊，右边的王、首领、百姓背着走开
      night(0.12); far(168, 0.8); ground(176); palm(-60, 200, 60, 0.8); const k = ramp(s, 0.6, 6); for (const [x, y] of [[44, 196], [30, 220], [62, 232]]) { light(x, y, 5, FIRE, 1); } wave(50, 206, -0.1, now, FIRE, 1, 5, 128, 0.5); scroll(44, 150, 0.5, { lit: 0.6 });
      const go = 74 * k; king(224 + go, 196, 1, 6.5, DARIUS); for (let n = 0; n < 4; n++) { const x = 206 + n * 15 + go * (0.8 + n * 0.08); folk(x, 212 + (n % 2) * 6, 1, 3.4, '236,196,220'); } for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 60]; const x = 196 + a * 120 + go * (0.7 + b * 0.5), y = 222 + b * 32; folk(x, y, 1, 2.6); for (let q = 1; q < 5; q++) { ell(x - q * 6 * k, y + 4, 1.2, 0.8); fill(`rgba(${PALE},${0.5 * k})`); } }
    },
    exile({ s, now }) { // 废城在中间，人被赶散到近的、远的各处
      night(0); hills(118, L, R, 0.8); g.fillStyle = '#121b38'; g.fillRect(L, 117, R - L, 600); for (let n = 0; n < 5; n++) { const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, 136 + n * 30 + Math.sin(x * 0.014 + n * 2) * 8]); path(pts); ink(SAND, 0.2, 0.8); }
      const D = [[34, 146, 0.55], [92, 128, 0.4], [308, 128, 0.4], [368, 148, 0.55], [30, 236, 0.9], [118, 256, 1], [286, 256, 1], [372, 234, 0.9], [-120, 180, 0.8], [520, 180, 0.8]]; D.forEach(([x, y, k], n) => { if (n % 2) house(x, y, 34 * k, 28 * k, { n, lit: 0.6 }); else { poly([[x - 22 * k, y], [x, y - 28 * k], [x + 22 * k, y]], '#2a2f52', SAND, 1, 1.1); poly([[x - 4 * k, y], [x, y - 14 * k], [x + 4 * k, y]], '#0b1022', SAND, 0.8, 0.8); } });
      city(200, 206, 0.62, 0, { lit: 0 }); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 90], [x, y, z] = D[n % 10], k = ramp(s, 0.2 + a * 2.6, 3 + a * 2.6), tx = x + (b - 0.5) * 46 * z, ty = y + 6 + c * 8; for (let q = 0.1; q < k; q += 0.12) { ell(lerp(200, tx, q), lerp(200, ty, q), 0.9, 0.7); fill(`rgba(${LAMP},0.3)`); } light(lerp(200 + (b - 0.5) * 60, tx, k), lerp(200, ty, k), 2.3, LAMP, 0.95); }
    },
    curse({ s, now }) { // 律法书卷里写着的，倒在城上
      night(0); far(186, 0.6); ground(200); const k = ramp(s, 0.8, 4.4); city(200, 222, 0.86, lerp(0.55, 0, k), { lit: 0 }); scroll(200, 26, 1.05, { lit: 0.5 });
      for (let n = 0; n < 24; n++) { const [a, b] = RND[n], x0 = 166 + n * 2.95, x1 = 200 + (n - 11.5) * 11.5, y1 = lerp(82, 158 + Math.abs(n - 11.5) * 4.4, cl(k * 1.3 - a * 0.3)); g.beginPath(); g.moveTo(x0, 78); g.bezierCurveTo(x0, 112, x1, 96, x1, y1); ink(FOE, 0.75 * cl(k * 4), 1.7 + b); const q = (now * 0.5 + a) % 1; ell(lerp(x0, x1, q * q), lerp(78, y1, q), 1.6, 2.6); fill(`rgba(255,196,168,${cl(k * 2) * 0.9})`); } haze(200, 180, 170, 60, 0.6 * k, FOE);
    },
    fallen({ s, now }) { // 走近了看：烧毁的城门
      night(0.06); far(150, 0.6); ground(196, '#1a1c34'); const E = K.wall; E(-300, 200, 130, 96, 0, { n: 51 }); E(-150, 200, 110, 100, 0.12, { n: 53 }); E(-20, 202, 90, 118, 0.25, { n: 52 }); E(330, 202, 100, 118, 0.2, { n: 57 }); E(450, 200, 130, 96, 0, { n: 58 }); E(600, 200, 130, 96, 0.1, { n: 59 });
      E(88, 206, 58, 142, 0.5, { n: 54, c: '#2f3a68' }); E(254, 206, 58, 142, 0.3, { n: 55, c: '#2f3a68' }); for (const [x, r] of [[166, -0.35], [236, 0.9]]) at(x, 210, r, () => { box(-20, -78, 38, 78, '#3a2820', FIRE, 0.7, 1.3); for (let n = 1; n < 5; n++) seg(-20 + n * 7.6, -76, -20 + n * 7.6, -2, '0,0,0', 0.5, 1); for (const q of [-62, -20]) seg(-20, q, 18, q, SAND, 0.7, 2); });
      K.rubble(60, 344, 214, 34, 1, 22); for (let n = 0; n < 7; n++) { const x = 78 + n * 42, pts = []; for (let q = 0; q < 150 * cl(0.4 + s / 4); q += 6) pts.push([x + Math.sin(q * 0.04 - now * 0.9 + n) * (3 + q * 0.1), 190 - q]); path(pts); ink(PALE, 0.34, 1.6); } for (let n = 0; n < 16; n++) { ell(80 + RND[n][0] * 240, 208 + RND[n][1] * 26, 2.4, 1.6); fill(`rgba(${FIRE},${0.4 + 0.35 * Math.sin(now * 2 + n)})`); } for (let n = 0; n < 5; n++) gone(110 + n * 44, 246 + (n % 2) * 6, 0.8, 3.4);
    },
    egypt({ s, now }) { // 一长队光走出埃及，前面有一道从上面来的光
      night(0.1); far(170, 0.7); ground(178); pyramids(48, 180, 1.05); palm(4, 196, 50, 0.9); palm(118, 194, 38, 0.8); const k = ramp(s, 0.2, 6), X = lerp(190, 322, k); beam(X + 14, 214, 34, 0.9); ell(X + 14, 214, 34, 8); fill('rgba(231,191,106,0.14)'); haze(X + 14, 180, 110, 120, 0.8); for (let n = 0; n < 58; n++) { const x = X - n * 4.6 * (0.35 + k * 0.75) - 6; const y = 214 + Math.sin(n * 0.35 + 1) * 6 + (RND[n][1] - 0.5) * 22; folk(x, y + Math.sin(now * 4 + n) * 0.7, x < 60 ? cl((x - 20) / 40) : 1, 2.7); } for (let n = 0; n < 7; n++) seg(X + 14 + (n - 3) * 5, 20, X + 14 + (n - 3) * 9, 208, GOLD, 0.35, 1);
    },
    anger({ s, now }) { // 罩在城上的红云往一边转开，底下露出星光
      night(0); far(190, 0.6); const k = ramp(s, 1, 6); ground(204); city(200, 226, 0.86, 0, { lit: 0 }); for (const [x, y] of [[36, 232], [58, 246], [366, 230], [346, 246], [20, 214], [384, 212]]) folk(x, y, 0.9, 3, '216,160,200');
      for (let n = 0; n < 15; n++) { const [a, b, c] = RND[n + 5], x = 60 + a * 280 + k * 330, y = 30 + b * 66 - k * 20, w = 44 + c * 26; haze(x, y, w * 1.4, w, 0.75, FOE); ell(x, y, w, w * 0.46); fill('rgba(92,34,44,0.82)'); for (let m = 0; m < 4; m++) { ell(x, y + m * 2, w * (1 - m * 0.2), w * 0.46 * (1 - m * 0.2), 0, Math.PI * 1.02, Math.PI * 1.9); ink(FOE, 0.75 - m * 0.13, 1.1); } }
      haze(200, 140, 180, 100, 0.4 * k);
    },
    shine({ s, now }) { // 上面的光落进荒凉的圣所
      night(0); far(192, 0.6); ground(204); const k = ramp(s, 0.6, 4.4); haze(200, -30, 260 * k, 190 * k, 1.5 * k); beam(200, 210, 124, 1.2 * k); temple(200, 224, 1.5, 0.05, 0); for (let n = 0; n < 9; n++) { const e = n - 4; seg(200 + e * 9, -60, 200 + e * 30, 196, '255,240,200', 0.3 * k, 1.1); } haze(200, 200, 130, 50, 0.9 * k); for (let n = 0; n < 9; n++) { const x = 84 + n * 29; if (Math.abs(x - 200) < 20) continue; K0.g.beginPath(); for (const d of [-3, 0, 3]) { g.moveTo(x, 232); g.lineTo(x + d, 222 - Math.abs(d)); } ink(LEAF, 0.8, 1); }
    },
    cry({ s, now }) { // 三声「主啊」，一声比一声高
      night(0); ground(222); ashes(306, 242, 1, now); sack(306, 220, 1); gold(200, 188, 1, 8); haze(200, -40, 260, 120, 0.6 + 0.4 * ramp(s, 4, 6)); for (let n = 0; n < 3; n++) { const k = ramp(s, 0.3 + n * 1.5, 2.6 + n * 1.5); if (k <= 0) continue; const X = (q) => 200 + [-26, 24, 0][n] * Math.sin(q * Math.PI * 0.8) + Math.sin(q * 9 + now * 1.4 + n * 2) * 3, Y = (q) => 172 - q * 190, T = []; for (let q = 0; q <= k + 0.001; q += k / 26) T.push([X(q), Y(q)]); path(T); ink(GOLD, 0.24, 7); path(T); ink('255,240,200', 0.9, 2); if (k < 1) gold(X(k), Y(k), 1, 4.4); } /* 三声恳求，一声接一声往天上升（同心弧线会读成无线信号） */ for (let n = 0; n < 12; n++) { const q = (now * 0.2 + n / 12) % 1, a = (RND[n][0] - 0.5) * 0.9; ell(200 + Math.sin(a) * q * 210, 186 - Math.cos(a) * q * 210, 1.6, 1.6); fill(`rgba(${GOLD},${Math.sin(q * Math.PI)})`); }
    },
    flight({ s, now }) { // 一道白光斜着冲下来，屋里的祷告还没停
      night(0.35); far(176, 0.8); ground(184); for (const [x, n] of [[-120, 1], [-40, 2], [18, 3], [76, 4], [372, 5], [440, 6], [520, 7]]) house(x, 192, 46, 34 + RND[n][0] * 18, { n, lit: 0.3 }); house(270, 218, 104, 84, { lit: 0 }); box(236, 146, 42, 34, '#e8b970', GOLD, 1, 2); haze(257, 162, 76, 60, 0.8); gold(257, 168, 1, 6); wave(257, 164, -Math.PI / 2 - 0.5, now, GOLD, 0.8, 3, 26, 0.6);
      const k = cl(s / 3.6) ** 0.75, X = lerp(-140, 196, k), Y = lerp(-110, 104, k); for (let n = 0; n < 13; n++) { const d = (n - 6) * 4.4, l = 190 - Math.abs(n - 6) * 20; seg(X - 8 - d * 0.6, Y - 6 + d * 0.9, X - l * 0.84 - d * 0.6, Y - l * 0.54 + d * 0.9, WHITE, 0.75 - Math.abs(n - 6) * 0.09, n === 6 ? 3 : 1.3); } haze(X, Y, 74, 60, 1.2, WHITE); light(X, Y, 8, WHITE, 1); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + 0.3; seg(X + Math.cos(t) * 11, Y + Math.sin(t) * 11, X + Math.cos(t) * 21, Y + Math.sin(t) * 21, WHITE, 0.9, 1.4); }
    },
    near({ s, now }) { // 黄昏的屋里，白光挨近金光
      room(now, 1); const k = ramp(s, 0.4, 3.8); ashes(124, 246, 0.95, now); sack(124, 226, 1); gold(270, 200, 1, 8); angel(lerp(110, 238, k), 176, now, 1, 1.2); rings(258, 188, ramp(s, 3.4, 5), '255,240,200', 4, 26, now); ell(338, 236, 22, 6); fill('#d8c9a0'); ink(SAND, 1, 1.2); shape([[316, 236], [320, 250, 338, 251], [356, 250, 360, 236]]); fill('#4b3a2c'); ink(SAND, 1, 1.3); shape([[320, 235], [332, 222, 340, 223], [350, 226, 357, 235]]); g.closePath(); fill('#f0e6cc'); ink(SAND, 0.9, 1); // 一碗面粉
    },
    word({ s, now }) { // 刚开口，上面就有话出来，由白光带到
      night(0.15); haze(200, -50, 260, 130, 1.3); ground(222); const u = ramp(s, 0.1, 1.8), d = ramp(s, 1.2, 4), k = ramp(s, 4, 6); gold(270, 214, 1, 7); seg(270, 206, 270, lerp(206, 6, u), GOLD, 0.7, 1.4); const X = lerp(200, 182, d), Y = lerp(-20, 178, d); for (let n = 0; n < 7; n++) { const x = 170 + n * 10; seg(x, -60, lerp(x, 164 + n * 6, d), lerp(-60, 128, d), n % 2 ? WHITE : GOLD, 0.6, 1.3); } angel(X, Y, now, 1, 1.15); if (k > 0) { for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(194, 178 + n * 1.5); g.quadraticCurveTo(230, 160 + n * 7, lerp(194, 266, k), lerp(180, 212, k)); ink('255,240,200', 0.5 * k, 1.1); } haze(270, 214, 76 * k, 58 * k, 1.2 * k); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU; seg(270 + Math.cos(t) * 13, 214 + Math.sin(t) * 13, 270 + Math.cos(t) * (13 + (n % 2 ? 9 : 16) * k), 214 + Math.sin(t) * (13 + (n % 2 ? 9 : 16) * k), GOLD, k, 1.5); } }
    },
    weeks({ s, now, p, B }) { // 七十朵，每朵七点；one：先亮七朵，尽头是一位受膏的人
      night(0); far(216, 0.6); ground(222); city(200, 244, 0.46, 0, { lit: 0 }); const one = p.one, on = B.p.one ? 70 : cl((s - 0.3) / 5) * 70; for (let n = 0; n < 70; n++) { const c = n % 10, r = Math.floor(n / 10), first = n < 7, v = first ? one : 0, x = lerp(47 + c * 34, 34 + n * 39, v), y = lerp(22 + r * 25, 112, v), z = lerp(1, 1.45, v), lit = n < on ? lerp(1, first ? 1 : 0.1, one) : 0.12; if (first && one > 0.3) haze(x, y, 26, 24, one * cl(s - 1 - n * 0.4)); for (let m = 0; m < 7; m++) { const t = (m / 6) * TAU, q = m < 6 ? 7.2 * z : 0; ell(x + Math.cos(t) * q, y + Math.sin(t) * q, 2.2 * z, 2.2 * z); fill(`rgba(${GOLD},${lit})`); } }
      if (one > 0.02) { const k = ramp(s, 3.6, 6) * one, x = 330, y = 114; ring(x, y, 19, '255,240,200', k, 2); haze(x, y, 80 * k, 70 * k, 1.2 * k); light(x, y, 10, WHITE, k); at(x + 32, y - 40, -1.5, () => horn(0, 0, 0.8 * k)); for (let n = 0; n < 4; n++) { const q = (now * 0.7 + n / 4) % 1; ell(lerp(x + 6, x + 1, q), lerp(y - 38, y - 9, q), 2, 2.8); fill(`rgba(${GOLD},${k})`); } }
    },
    anoint({ s, now }) { // 封上的书卷；油从角里倒在至圣的地方
      night(0); far(196, 0.6); ground(208); const k = ramp(s, 0.4, 3), o = ramp(s, 2.6, 5.4); scroll(98, 116, 0.95, { shut: k, seal: ramp(s, 2.2, 3.4), lit: 0.5 }); for (let n = 0; n < 7; n++) { const x = 44 + n * 18; light(x, 206 + (n % 2) * 10, 3, FOE, 1 - k); gone(x, 206 + (n % 2) * 10, k * 0.8, 3); }
      haze(282, 130, 110, 120, 0.6 + 0.6 * o); box(238, 214, 88, 10, '#2c3664', GOLD, 1, 1.2); box(248, 130, 68, 84, '#26305a', GOLD, 1, 1.6); box(242, 120, 80, 11, '#36406e', GOLD, 1, 1.5); box(268, 154, 28, 60, `rgba(${GOLD},0.6)`, '255,240,200', 1, 1.6); at(326, 58, -0.9 - 0.7 * k, () => horn(0, 0, 1.3)); if (o > 0) { for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(292 + n * 1.4, 62); g.quadraticCurveTo(283 + n, 82, 280 + n * 1.6, lerp(66, 120, cl(o * 2))); ink(n % 2 ? '255,240,200' : GOLD, 0.95, 2); } for (let n = 0; n < 6; n++) { const x = 251 + n * 12 + RND[n + 9][1] * 5, l = cl(o * 2 - 0.8) * (6 + RND[n + 3][0] * 20); seg(x, 130, x, 130 + l, '255,226,158', cl(o * 2 - 0.8), 2.4); ell(x, 131 + l, 1.9, 2.8); fill(`rgba(255,226,158,${cl(o * 2 - 0.8)})`); } }
    },
    rebuild({ s, now }) { // 城墙、街道、壕沟修起来；四围不太平
      night(0.12); far(176, 0.7); ground(190); const k = ramp(s, 0.4, 5.6); city(200, 212, 1.12, k, { moat: k, now, lit: 0.8 * k }); for (let n = 0; n < 20; n++) { const [a, b] = RND[n + 40], t = (now * 0.12 + a) % 1; folk(lerp(80, 320, t), 204 + b * 10, 0.95, 2.4); if (k < 0.97 && n % 2) box(lerp(80, 320, t) - 3, 195 + b * 10, 6, 4, '#8a6a42', GOLD, 0.9, 0.7); }
      K.troop(70, 238, 5, FOE, 1, now, { rows: 2, gap: 12 }); K.troop(330, 238, 5, FOE, -1, now, { rows: 2, gap: 12 }); // 四围拿矛和盾的人
    },
    cutoff({ s, now }) { // 受膏的光灭了，只剩一圈；油角倒空，身边什么也没有
      night(0); far(200, 0.7); ground(210); const k = ramp(s, 1.6, 4); haze(200, 150, 150, 130, 0.9 * (1 - k)); if (k < 1) light(200, 160, 10, WHITE, 1 - k); gone(200, 160, k, 10, WHITE); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU, r = 18 + k * 34; seg(200 + Math.cos(t) * r, 160 + Math.sin(t) * r, 200 + Math.cos(t) * (r + 12), 160 + Math.sin(t) * (r + 12), GOLD, 1 - k, 1.5); } const c = ramp(s, 1.2, 2); seg(lerp(330, 100, c), lerp(80, 226, c), lerp(330, 100, c) + 40, lerp(80, 226, c) - 26, FOE, Math.sin(c * Math.PI), 3); at(262, 226, 1.62, () => horn(0, 0, 1.15)); ell(214, 232, 28, 5); fill('rgba(231,191,106,0.35)'); ink(GOLD, 0.8, 1.1); for (let n = 0; n < 5; n++) seg(120 + n * 34, 244 + (n % 2) * 6, 134 + n * 34, 243 + (n % 2) * 6, PALE, 0.35, 1);
    },
    flood({ s, now }) { // 大水漫过城和圣所
      night(0); far(190, 0.6); ground(204); const k = ramp(s, 0.2, 5); city(200, 224, 1.05, lerp(0.95, 0.1, k), { now, lit: 1 - k }); for (let m = 0; m < 5; m++) { const pts = [], y0 = lerp(300, 168, k) + m * 14; for (let x = L; x <= R; x += 8) pts.push([x, y0 + Math.sin(x * 0.03 + now * 1.4 + m * 1.7) * (7 - m) + Math.sin(x * 0.011 - now * 0.7) * 6 + (1 - k) * (x - 60) * 0.3]); path(pts); g.lineTo(R, 900); g.lineTo(L, 900); g.closePath(); fill(`rgba(${20 + m * 4},${44 + m * 5},${88 + m * 6},${m ? 0.75 : 0.5})`); path(pts); ink(m ? PALE : WHITE, 0.85 - m * 0.13, m ? 1 : 2); if (!m) for (let i = 3; i < pts.length; i += 6) { g.beginPath(); g.arc(pts[i][0], pts[i][1] + 4, 5, Math.PI, TAU); ink(WHITE, 0.7, 1.2); } }
      for (let n = 0; n < 12; n++) { const x = 30 + n * 31, y = lerp(300, 188, k) + Math.sin(now * 1.4 + n) * 4 + (n % 3) * 14; at(x, y, Math.sin(now + n) * 0.3 + n, () => { if (n % 2) { seg(-13, 0, 13, 0, SAND, 0.95, 2); poly([[13, -2], [20, 0], [13, 2]], `rgb(${LAMP})`); } else { ell(0, 0, 7, 7); fill('#5c452c'); ink(FOE, 1, 1.4); ell(0, 0, 2, 2); ink(GOLD, 1, 1); } }); } // 水里漂着矛和盾
    },
    halt({ s, now }) { // 七盏灯走到一半，祭坛的火停了
      night(0); far(196, 0.6); ground(208); const t = cl((s - 0.3) / 3.2) * 3.5, k = ramp(s, 3.4, 5); for (let n = 0; n < 7; n++) { const x = 62 + n * 46, on = cl(t - n) * (n < 3 ? 1 : 0.7); shape([[x - 13, 20], [x - 11, 30, x, 30], [x + 10, 30, x + 14, 20], [x, 24, x - 13, 20]]); g.closePath(); fill('#5c4530'); ink(GOLD, 0.45 + 0.55 * on, 1.3); flame(x + 10, 20, 17 * on, now, on); } seg(217, -14, 217, 52, FOE, k, 2.4); altar(200, 236, 1.35, 1 - k, now); if (k > 0) { haze(200, 160, 60, 30, 0.35 * k, PALE); for (let n = 0; n < 9; n++) { ell(172 + n * 7, 171, 3, 1.8); fill(`rgba(120,124,150,${k})`); } } for (const x of [98, 306]) { ell(x, 230, 22, 6); fill('#d8c9a0'); ink(SAND, 1, 1.2); shape([[x - 22, 230], [x - 18, 245, x, 246], [x + 18, 245, x + 22, 230]]); fill('#4b3a2c'); ink(SAND, 1, 1.3); }
    },
    wing({ s, now }) { // 暗色的翅膀罩住圣所；末了，一道火倒在它身上
      night(0); far(196, 0.6); ground(208); temple(200, 232, 1.05, 0.1, 0); const k = ramp(s, 0.2, 2.4), e2 = ramp(s, 3.4, 6), Y = lerp(-40, 92, k);
      const W = (e) => { shape([[0, -8], [e * 60, -52, e * 128, -34], [e * 166, -20, e * 184, 26], [e * 162, 14], [e * 154, 44], [e * 134, 22], [e * 122, 54], [e * 102, 28], [e * 88, 58], [e * 70, 30], [e * 52, 54], [e * 36, 26], [e * 14, 30, 0, 26]]); g.closePath(); };
      if (e2 > 0) { const w = 26, y = lerp(-160, Y - 4, cl(e2 * 2)); haze(200, 40, 120, 170, 0.9 * e2, FIRE); path([[200 - w * 0.7, -220], [200 + w * 0.7, -220], [200 + w, y], [200 - w, y]]); g.closePath(); fill('rgba(255,150,70,0.9)'); for (let n = 0; n < 6; n++) { const x = 200 + (n - 2.5) * 7; seg(x, -220, x + (n - 2.5) * 2 + Math.sin(now * 3 + n) * 1.5, y, '255,232,180', 0.75, 1.8); } }
      at(200, Y, 0, () => { for (const e of [-1, 1]) at(0, 0, e * 0.24 * e2, () => { W(e); fill('#241428'); if (e2 > 0.35) { g.save(); W(e); g.clip(); const r = 190 * cl((e2 - 0.35) * 1.6), q = g.createRadialGradient(0, -6, 0, 0, -6, Math.max(1, r)); q.addColorStop(0, 'rgba(255,214,140,0.95)'); q.addColorStop(0.45, 'rgba(255,130,66,0.8)'); q.addColorStop(1, 'rgba(200,60,40,0.12)'); g.fillStyle = q; g.fillRect(-200, -70, 400, 150); g.restore(); } W(e); ink(e2 > 0.5 ? FIRE : FOE, 1, 1.8); for (let n = 0; n < 7; n++) { g.beginPath(); g.moveTo(e * (16 + n * 14), -8 - n * 4); g.quadraticCurveTo(e * (30 + n * 18), 4, e * (38 + n * 20), 40 - (n % 2) * 14); ink(e2 > 0.5 ? '90,26,24' : FOE, 0.6, 1.1); } }); if (e2 < 0.5) light(0, 6, 8, FOE, 1 - e2 * 2); });
      if (e2 > 0.6) for (let n = 0; n < 22; n++) { const [a, b] = RND[n + 70], q = (now * 0.35 + b) % 1; ell(40 + a * 320, 130 + q * 70, 2.2 * (1 - q) + 0.6, 2.8 * (1 - q) + 0.6); fill(`rgba(${n % 3 ? FIRE : PALE},${(1 - q) * (e2 - 0.6) * 2.4})`); } // 烧碎了往下掉
    },
  };
  /** 盛油的牛角，口朝上（转过去就倒出来） */
  function horn(x, y, k) { if (k <= 0.02) return; at(x, y, 0, () => { g.scale(k, k); shape([[-11, -34], [-13, -4, 4, 16], [16, 28, 30, 27], [16, 18, 12, -2], [10, -20, 11, -34]]); g.closePath(); fill('#8a6a42'); ink('255,226,158', 1, 1.6); ell(0, -34, 11, 3.6); fill('#3a2a1a'); ink('255,226,158', 1, 1.5); for (const q of [-22, -8]) { g.beginPath(); g.moveTo(-12, q); g.quadraticCurveTo(0, q + 6, 11, q); ink(GOLD, 0.9, 1.6); } }); }
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
