// 《道德经》第 50 章的画面：从家门走出来、走进土里的一生；十盏油灯，三盏烧得久，三盏早早灭，三盏油还多却自己把火开得太大；被好吃好喝堆得喘不过气的人；走在犀牛和老虎中间的人；从兵器中间走过去的人；犀牛的角、老虎的爪、兵器的刃，都只碰到一片光；一边满地是坑，一边一个坑也没有。没有情节，只画经文说的关系。
// 和第 1 到 29、48、49 章同一套说法：照着道做事的人 = 金光点，别人 = 蓝白光点；争与兵 = 红；死了的 = 只剩一圈（全站的规矩）；太过头 = 橙色的大火（第 29 章）。
// 这一章自己的说法：一个人的一生 = 一盏灯和它底下的一罐油；死地 = 地上的黑坑。布景的零件在第 48 章的 props(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, GREY, HOT, LEAF, RED, WARM, props } from './tao-te-ching-48.js';

export const BEATS = [
  { at: '出世是生', set: 'life', dur: 8.5, p: {} },
  { at: '属于长寿一类的', set: 'ten', dur: 7, p: { n: 0 } },
  { at: '属于短命一类的', set: 'ten', dur: 7, p: { n: 1 } },
  { at: '却自己走向死地', set: 'ten', dur: 7.5, p: { n: 2 } },
  { at: '养得太过了', set: 'heap', dur: 8, p: {} },
  { at: '在陆地上走', set: 'wild', dur: 7.5, p: {} },
  { at: '进了军队', set: 'army', dur: 7.5, p: {} },
  { at: '没有地方顶它的角', set: 'horn', dur: 6.5, p: {} },
  { at: '没有地方下它的爪', set: 'claw', dur: 6.5, p: {} },
  { at: '没有地方刺进它的刃', set: 'blade', dur: 6.5, p: {} },
  { at: '因为他没有（可以致死的）死地', set: 'pits', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { n: 0 }]));

const HIDE = '#3f4a6c', FUR = '#a8683c', DARK = '44,28,34';
const GRASS = (() => { const q = seeded(5001); return Array.from({ length: 210 }, () => [L + q() * (R - L), q(), 16 + q() * 22, (q() - 0.5) * 12, q() * TAU]); })();
const PITS = [[46, 206, 20], [112, 200, 17], [70, 236, 27], [148, 232, 25], [26, 266, 30], [112, 270, 32], [-40, 216, 26], [-60, 258, 34], [-150, 226, 30], [-190, 268, 36], [-290, 222, 28], [-350, 262, 36]];
const BLOOMS = (() => { const q = seeded(5021); return Array.from({ length: 13 }, (_, n) => [n / 14, (n % 2 ? 1 : -1) * (12 + q() * 16) + 4, (n % 2 ? -1 : 1) * (4 + q() * 8), 0.7 + q() * 0.7]); })();
const MOTES = (() => { const q = seeded(5011); return Array.from({ length: 46 }, () => [q() * TAU, Math.sqrt(q()), q(), q() * TAU]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { bowl, daylight, ding, flame, ground, haze, house, man, pot, sack, sage, shadow, shape, sides, sun, tufts } = props(K);
  /** 犀牛，头朝右，脚在 y=0，约 120 长。step 走路，low 头压多低 */
  const rhino = (x, y, z, step, low = 0) => at(x, y, 0, () => {
    g.scale(z, Math.abs(z)); const w = 1.5 / Math.sqrt(Math.abs(z));
    for (const [lx, ph, back] of [[-34, 2, 1], [20, 3.4, 1], [-42, 0, 0], [28, 1.4, 0]]) { const d = Math.sin(step + ph) * 5; shape([[lx - 7, -22], [lx + 7, -22], [lx + d + 6, -3], [lx + d + 8, 0], [lx + d - 7, 0], [lx + d - 5, -4]], back ? '#2c3654' : HIDE, LAMP, back ? 0.7 : 1, w); }
    g.beginPath(); g.moveTo(-52, -36); g.quadraticCurveTo(-46, -57, -26, -57); g.quadraticCurveTo(-6, -53, 8, -58); g.quadraticCurveTo(24, -64, 34, -52 + low * 3); g.lineTo(44, -46 + low * 8); g.quadraticCurveTo(56, -42 + low * 11, 62, -33 + low * 13); g.quadraticCurveTo(70, -28 + low * 14, 67, -20 + low * 13); g.quadraticCurveTo(58, -15 + low * 11, 46, -20 + low * 9); g.quadraticCurveTo(36, -16, 30, -13); g.quadraticCurveTo(0, -7, -28, -12); g.quadraticCurveTo(-54, -14, -52, -36); g.closePath(); fill(HIDE); ink(LAMP, 1, w * 1.2);
    g.beginPath(); g.moveTo(16, -58); g.quadraticCurveTo(24, -40, 17, -22); ink(LAMP, 0.6, w); g.beginPath(); g.moveTo(-34, -18); g.quadraticCurveTo(-24, -26, -26, -36); ink(LAMP, 0.45, w); for (let n = 0; n < 26; n++) { const hx = -46 + ((n * 23) % 74), hy0 = -52 + ((n * 17) % 34); seg(hx, hy0, hx - 3, hy0 + 5, LAMP, 0.4, w * 0.7); } // 身上的粗毛
    const hy = low * 12; shape([[56, -40 + hy], [70, -34 + hy], [79, -58 + hy], [66, -47 + hy]], '#d9cfae', WARM, 1, w); shape([[45, -45 + low * 9], [53, -42 + low * 10], [52, -51 + low * 10]], '#d9cfae', WARM, 1, w); // 一大一小两只角
    shape([[31, -52 + low * 3], [29, -64 + low * 3], [38, -52 + low * 4]], HIDE, LAMP, 1, w); ell(50, -34 + low * 10, 1.5, 1.5); fill(`rgb(${LAMP})`); ell(65, -25 + hy, 1.1, 1.4); fill(`rgba(${DARK},1)`); g.beginPath(); g.moveTo(-52, -38); g.quadraticCurveTo(-60, -28, -57, -18); ink(LAMP, 1, w); ell(-57, -16, 1.6, 3.4); fill(`rgb(${LAMP})`);
  });
  /** 老虎，头朝右，脚在 y=0，约 130 长。reach 前爪伸出去多少 */
  const tiger = (x, y, z, step, now, reach = 0) => at(x, y, 0, () => {
    g.scale(z, Math.abs(z)); const w = 1.4 / Math.sqrt(Math.abs(z)), O = '246,190,130';
    for (const [c, t] of [[O, 6.4], ['168,104,60', 4]]) { g.beginPath(); g.moveTo(-48, -36); g.bezierCurveTo(-72, -34, -74, -58, -62, -64 + Math.sin(now * 1.6) * 3); ink(c, 1, t); } for (const [a, b] of [[-61, -37], [-68, -46], [-67, -56]]) seg(a - 2.6, b - 1, a + 2.6, b + 1, DARK, 1, 2);
    const leg = (lx, ph, back, r = 0) => { const d = Math.sin(step + ph) * 7, fx = lerp(lx + d, 66, r), fy = lerp(0, -20, r); g.beginPath(); g.moveTo(lx - 7, -26); g.quadraticCurveTo(lerp(lx - 6, 40, r), lerp(-12, -30, r), fx - 5, fy - 3); g.lineTo(fx - 4, fy); g.lineTo(fx + 8, fy); g.quadraticCurveTo(fx + 8, fy - 6, fx + 4, fy - 6); g.quadraticCurveTo(lerp(lx + 5, 46, r), lerp(-14, -36, r), lx + 8, -28); g.closePath(); fill(back ? '#7d4c30' : FUR); ink(O, back ? 0.7 : 1, w); if (!back && r < 0.1) for (const h of [-20, -14]) seg(lx - 4 + d * 0.3, h, lx + 3 + d * 0.3, h + 1, DARK, 1, 1.8); if (r > 0.1) for (const q of [0, 3, 6]) seg(fx + q + 1, fy, fx + q + 3, fy + 5 * r, WARM, 1, 1.3); };
    leg(-34, 2.4, 1); leg(18, 3.8, 1);
    g.beginPath(); g.moveTo(-52, -34); g.quadraticCurveTo(-48, -49, -30, -48); g.quadraticCurveTo(-4, -43, 14, -48); g.quadraticCurveTo(28, -50, 34, -42); g.lineTo(34, -26); g.quadraticCurveTo(22, -18, 6, -21); g.quadraticCurveTo(-14, -23, -28, -19); g.quadraticCurveTo(-52, -18, -52, -34); g.closePath(); fill(FUR); ink(O, 1, w * 1.2); g.beginPath(); g.moveTo(24, -21); g.quadraticCurveTo(-4, -17, -26, -20); ink('246,226,196', 0.9, 2.4);
    for (let n = 0; n < 8; n++) { const sx = -44 + n * 9; g.beginPath(); g.moveTo(sx, -46 + Math.abs(n - 3.5) * 0.3); g.quadraticCurveTo(sx + 5, -39, sx + 1, -31 + (n % 2) * 4); ink(DARK, 1, 2.4); }
    leg(-42, 0, 0); leg(26, 1.4, 0, reach);
    for (const e of [31, 47]) { ell(e, -59, 4, 4.4); fill(FUR); ink(O, 1, w); } ell(40, -46, 14.5, 13.5); fill(FUR); ink(O, 1, w * 1.2); ell(46, -40, 8, 6); fill('#e9d3b0'); shape([[47, -44], [53, -44], [50, -41]], '#5a2c34', O, 1, 0.6); for (const [ex, ey] of [[37, -49], [47, -50]]) { ell(ex, ey, 2, 1.6); fill('#ffe9a8'); ell(ex + 0.6, ey, 0.8, 1.4); fill(`rgb(${DARK})`); }
    for (const c of [[36, -58, 38, -54], [41, -59, 41, -54], [46, -58, 44, -54], [27, -48, 32, -47], [27, -42, 32, -42]]) seg(...c, DARK, 1, 1.8); seg(50, -40, 48, -37, DARK, 0.9, 1);
  });
  const tall = (y0, y1, half, now, a = 0.7) => { for (const [x, v, h, d, t] of GRASS) { if (Math.abs(x - 200) > half + 14) continue; const y = lerp(y0, y1, v), w = Math.sin(now * 0.9 + t) * 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 0.3, y - h * 0.7, x + d + w, y - h); ink(LEAF, a, 1.2); } };
  /** 一片没有实体的光：东西伸进去，光让开，又合上 */
  const veil = (x, y, r, now, k, ox, oy) => { haze(x, y, r * 1.5, 0.85); for (const [t, q, o, ph] of MOTES) { let px = x + Math.cos(t + now * 0.12) * r * q, py = y + Math.sin(t + now * 0.12) * r * q; const dx = px - ox, dy = py - oy, d = Math.hypot(dx, dy) || 1, push = Math.max(0, 26 - d) * k; px += (dx / d) * push; py += (dy / d) * push; ell(px, py, 1.4 + o * 1.8, 1.4 + o * 1.8); fill(`rgba(${WARM},${0.55 + 0.4 * Math.sin(now * 1.6 + ph)})`); } };
  const EDGE = '214,240,236', STEEL = '#6f8f94';
  /** 青铜剑，剑尖在原点，朝右 */
  const sword = () => { shape([[0, 0], [-12, -6], [-92, -7], [-92, 7], [-12, 6]], STEEL, EDGE, 1, 1.6); seg(-6, 0, -92, 0, EDGE, 0.9, 1.2); g.beginPath(); g.rect(-98, -10, 7, 20); fill('#8a6a3c'); ink(GOLD, 1, 1.3); g.beginPath(); g.rect(-126, -4.5, 28, 9); fill('#4b3831'); ink(CLAY, 1, 1.3); for (let n = 0; n < 4; n++) seg(-122 + n * 6, -4, -120 + n * 6, 4, CLAY, 0.8, 1); ell(-129, 0, 4, 7.5); fill('#8a6a3c'); ink(GOLD, 1, 1.3); };
  /** 长矛，尖在原点，朝右 */
  const spear = (len = 170) => { seg(-24, 0, -len, 0, CLAY, 1, 4); shape([[0, 0], [-18, -7], [-30, -3], [-30, 3], [-18, 7]], STEEL, EDGE, 1, 1.4); seg(-3, 0, -28, 0, EDGE, 0.9, 1); for (const e of [-1, 0, 1]) seg(-32, 0, -41, e * 6 + 3, RED, 1, 1.8); };
  /** 戈：长柄头上横着一片刃，竖着拿。原点在柄头 */
  const ge = (len = 100) => { seg(0, -6, 0, len, CLAY, 1, 3); shape([[0, 0], [30, 2], [36, 6], [28, 8], [6, 9], [4, 24], [0, 24]], STEEL, EDGE, 1, 1.2); shape([[0, 2], [-12, 2], [-12, 8], [0, 8]], STEEL, EDGE, 1, 1.1); };

  return {
    // 一个人从家门里走出来，走过一生，走进土里；太阳从这头走到那头
    life({ s, now, half }) {
      const H = 204, k = cl((s - 0.4) / 6.4), d = Math.sin(Math.PI * cl(k * 1.04)); sky(); daylight(0.42 * d); const a = Math.PI * (1 - k); sun(200 + Math.cos(a) * 170, 214 - Math.sin(a) * 158, 12, 1 - ramp(k, 0.96, 1)); hills(H, L, R, 0.95); ground(H); tufts(H + 14, 288, half, 0.4); sides(212, 1.1);
      shadow(62, 246, 62, 7); house(62, 244, 1.8, 0.95); const last = 1 - ramp(k, 0.94, 1);
      shadow(334, 253, 72, 7); const top = (x) => 252 - 40 * Math.sin(Math.PI * cl((x - 268) / 132)) ** 1.3 * (1 + 0.05 * Math.sin(x * 0.2)), brow = []; for (let x = 268; x <= 400; x += 6) brow.push([x, top(x)]); shape(brow, '#3a2f36', CLAY, 1, 1.7); for (let n = 0; n < 15; n++) { const x = 278 + n * 8; for (const e of [-3, 0, 3]) seg(x, top(x) + 1, x + e, top(x) - 7, LEAF, 0.9, 1.1); } for (let n = 0; n < 9; n++) { ell(300 + n * 8.6, 238 - ((n * 7) % 12), 2.4, 1.4); ink(CLAY, 0.45, 0.8); }
      const x = lerp(82, 336, k), r = lerp(4, 7.4, ramp(k, 0, 0.35)) - 1.8 * ramp(k, 0.6, 1); for (let q = 92; q < x - 8 && q < 318; q += 13) { ell(q, 254 + (q % 2 ? 3 : -2), 3.8, 1.8); fill(`rgba(${GREY},0.7)`); } if (last < 1) ring(336, 239, 6.4, LAMP, 0.95 * (1 - last), 1.8); man(x, 240 - Math.abs(Math.sin(k * 40)) * 2, r, last);
    },
    // 十盏灯，底下各有一罐油。0：三盏油多火稳，烧过一整夜；1：三盏油本来就少，早早灭了；2：三盏油还多，可是火开得太大，一下子烧光。最后一盏是金色的，一直稳稳亮着
    ten({ s, now, B, half }) {
      const n = B.p.n; sky(); const mk = (n + cl(s / 6.5)) / 3; moon(lerp(40, 360, mk), 64 - Math.sin(Math.PI * mk) * 34, 0.95); hills(196, L, R, 0.9); ground(196); tufts(262, 288, half, 0.35); sides(204, 1.1); shadow(200, 256, 190, 8); for (const x of [26, 374]) seg(x, 244, x, 256, CLAY, 1, 6); g.beginPath(); g.rect(10, 238, 380, 8); fill('#75594a'); ink(CLAY, 1, 1.4);
      for (let i = 0; i < 10; i++) { const x = 34 + i * 36.9, grp = Math.floor(i / 3), on = grp === n, j = i % 3; let oil = 0.85, f = 20;
        if (grp === 0) oil = n === 0 ? lerp(0.95, 0.7, cl(s / 6.5)) : n === 1 ? 0.6 : 0.5; else if (grp === 1) { oil = n === 0 ? 0.2 : n === 1 ? 0.2 * (1 - ramp(s, 0.3, 2 + j * 0.8)) : 0; f = 16 * ramp(oil, 0, 0.09); } else if (grp === 2) { oil = n < 2 ? 0.95 : 0.95 * (1 - ramp(s, 1, 5 + j * 0.5)); if (n === 2) f = lerp(20, 82, ramp(s, 0.4, 1.8)) * ramp(oil, 0, 0.12); }
        const gold = grp === 3, hi = on || gold;
        const vat = () => { g.beginPath(); g.moveTo(x - 9, 198); g.lineTo(x + 9, 198); g.bezierCurveTo(x + 17, 206, x + 16, 230, x + 10, 238); g.lineTo(x - 10, 238); g.bezierCurveTo(x - 16, 230, x - 17, 206, x - 9, 198); g.closePath(); }; vat(); fill('#0c1428'); g.save(); g.clip(); g.fillStyle = '#b07c34'; const top = 238 - 38 * oil; g.fillRect(x - 20, top, 40, 50); if (oil > 0.01) seg(x - 18, top, x + 18, top, WARM, 1, 1.8); g.restore(); vat(); ink(hi ? WARM : PALE, hi ? 1 : 0.6, 1.6);
        seg(x, 198, x, 184, hi ? GOLD : PALE, 0.95, 2.4); g.beginPath(); g.moveTo(x - 12, 176); g.quadraticCurveTo(x - 9, 185, x, 185); g.quadraticCurveTo(x + 9, 185, x + 12, 176); g.closePath(); fill('#3a3350'); ink(hi ? GOLD : PALE, 0.95, 1.4);
        if (f > 1.5) flame(x, 176, f, Math.min(24, f * 0.62), now + i * 1.3, on ? 0.9 : 0.3); else { path(Array.from({ length: 9 }, (_, m) => [x + Math.sin(m * 0.8 + now * 1.6 + i) * (1 + m * 0.5), 172 - m * 5])); ink(GREY, 0.6, 1.3); } if (gold) haze(x, 168, 44, 0.75); if (on) seg(x - 13, 268, x + 13, 268, HOT, 0.9, 2.2); }
    },
    // 好吃的、好喝的，一样一样往他身上堆；他的光越来越小
    heap({ s, now, half }) {
      const H = 190, k = ramp(s, 1, 7); sky(); hills(H, L, R, 0.9); ground(H); tufts(H + 14, 288, half, 0.35); sides(200, 1.1); haze(200, 200, 210, 0.3 * k, HOT); shadow(200, 262, 180, 9);
      const IT = [[-128, 258, 0, () => ding(0, 0, 1.15)], [128, 258, 0, () => ding(0, 0, 1.15)], [-70, 260, 1, () => pot(0, 0, 1.7, { full: 1 })], [70, 260, 1, () => sack(0, 0, 1.9)], [-26, 262, 2, () => ding(0, 0, 0.86)], [30, 262, 2, () => pot(0, 0, 1.55)], [-104, 192, 3, () => sack(0, 0, 1.5)], [104, 190, 3, () => pot(0, 0, 1.4, { full: 1 })], [-56, 214, 4, () => bowl(0, 0, 2, 1, 1)], [66, 210, 4, () => bowl(0, 0, 2, 1, 1)], [-24, 206, 5, () => pot(0, 0, 1.2, { full: 1 })], [24, 212, 5, () => sack(0, 0, 1.2)], [-66, 194, 6, () => pot(0, 0, 1.2)], [66, 191, 6, () => bowl(0, 0, 2, 1, 1)], [-2, 204, 7, () => bowl(0, 0, 1.8, 1, 1)]];
      const back = (i) => { const [dx, y, o, draw] = IT[i], q = ramp(s, 0.2 + o * 0.78, 1.3 + o * 0.78); if (q > 0) at(200 + dx * lerp(1.9, 1, q), y - (1 - q) * 46, 0, () => { g.globalAlpha = q; draw(); g.globalAlpha = 1; }); };
      [6, 7, 12, 13].forEach(back); man(200, 170, lerp(13, 4.4, k), lerp(1, 0.6, k)); [14, 10, 11, 8, 9, 0, 1, 2, 3, 4, 5].forEach(back);
    },
    // 草地上一条小路：犀牛往左边去了，老虎往右边去了，他从中间走过来
    wild({ s, now, half }) {
      const H = 168, k = ramp(s, 0.3, 6.8), y = lerp(172, 246, k); sky(); moon(200, 44, 1); hills(H, L, R, 0.95); ground(H, 0.8, '#13253a'); tall(H + 8, 208, half, now, 0.45); g.beginPath(); g.moveTo(192, H); g.quadraticCurveTo(186, 210, 150, 330); g.lineTo(262, 330); g.quadraticCurveTo(216, 210, 206, H); g.closePath(); fill('#3a3450'); ink(CLAY, 0.7, 1.2);
      shadow(lerp(146, 78, k), 236, 60, 7); rhino(lerp(146, 78, k), 236, -0.98, k * 22); shadow(lerp(262, 324, k), 238, 58, 7); tiger(lerp(262, 324, k), 238, 0.98, k * 24, now); tall(244, 292, half, now, 0.75); haze(200, y, 50, 0.4); sage(lerp(199, 205, k), y - Math.abs(Math.sin(k * 22)) * 2, lerp(4, 10, k), now);
    },
    // 两边的兵器对着刺，他从中间走过去，一支也没碰着他
    army({ s, now, half }) {
      const H = 160, k = ramp(s, 0.4, 7), px = lerp(196, 204, k), py = lerp(172, 266, k); sky(0.8); hills(H, L, R, 0.9); ground(H, 0.8, '#1c1830'); haze(200, 176, 260, 0.22, RED, 1.4); tufts(H + 14, 288, half, 0.3);
      for (let r = 0; r < 3; r++) { const y = 190 + r * 36, z = 0.66 + r * 0.17; for (const e of [-1, 1]) for (let c = 0; c < 8; c++) { const x = 200 + e * (66 + r * 10 + c * 62 * z); if (Math.abs(x - 200) > half + 60) continue; if (c === 0) { const j = (0.5 + 0.5 * Math.sin(now * 3.2 + r * 1.9 + e)) * 13; at(x - e * (14 + j), y - 6, e * 0.14, () => { g.scale(-e * z * 0.8, z * 0.8); spear(96); }); } else at(x + e * 7, y - 66 * z + Math.sin(now * 2 + c + r) * 1.5, e * 0.06, () => { g.scale(-e * z, z); if ((c + r) % 2) ge(78); else at(0, 0, -Math.PI / 2, () => { g.scale(0.72, 0.72); spear(112); }); }); light(x, y, 5.6 * z + 1, RED, 1); } }
      sage(px, py, lerp(5, 10, k), now);
    },
    // 近看：犀牛低头冲过来，角伸进光里，什么也没顶到
    horn({ s, now, half }) {
      const H = 214, k = ramp(s, 0.2, 2.6), k2 = ramp(s, 2.6, 5.6), x = lerp(-60, 112, k) + 34 * k2; sky(); hills(H, L, R, 0.9); ground(H, 0.8, '#13253a'); tall(H + 4, 232, half, now, 0.4); shadow(x, 256, 150, 11); for (let n = 0; n < 7; n++) { const t = (now * 0.9 + n * 0.14) % 1; haze(x - 120 - n * 14 - t * 30, 250 - t * 22, 20, 0.35 * (1 - t) * (1 - k2), CLAY); }
      rhino(x, 254, 2.05, k * 16, 0.55 + 0.1 * Math.sin(now * 2)); veil(290, 146, 74, now, 0.7, x + 2.05 * 76, 254 - 2.05 * 46); sage(lerp(300, 262, ramp(s, 1.6, 4.6)), lerp(150, 92, ramp(s, 1.6, 4.6)), 8, now); tall(262, 292, half, now, 0.7);
    },
    // 近看：老虎伸出爪子拍下去，拍在一片光上
    claw({ s, now, half }) {
      const H = 214, up = ramp(s, 0.3, 1.8), hit = ramp(s, 1.8, 2.7), x = lerp(360, 272, ramp(s, 0, 2.4)); sky(); hills(H, L, R, 0.9); ground(H, 0.8, '#13253a'); tall(H + 4, 232, half, now, 0.4); shadow(x, 258, 140, 11);
      tiger(x, 256, -2.05, s < 2.4 ? s * 4 : 9.6, now, up * lerp(1, 0.42, hit)); veil(118, 206, 70, now, hit * 0.7, x - 2.05 * lerp(70, 50, hit), 256 - 2.05 * lerp(18, 6, hit)); sage(lerp(112, 60, ramp(s, 1.6, 4.4)), lerp(204, 134, ramp(s, 1.6, 4.4)), 8, now); tall(264, 292, half, now, 0.7);
    },
    // 近看：剑和矛一齐刺过来，刺进光里，像刺进了月光
    blade({ s, now, half }) {
      sky(); hills(232, L, R, 0.9); ground(232); tufts(244, 288, half, 0.35); sides(240, 1.1); const C = [210, 138]; [[0.42, 0.3, 0], [0, 0.9, 1], [2.7, 1.6, 1], [-2.45, 2.2, 0], [-0.5, 2.8, 1]].forEach(([rot, t0, sp], n) => { const r = lerp(260, 14 + n * 3, ramp(s, t0, t0 + 1.5)); at(C[0] - Math.cos(rot) * r, C[1] - Math.sin(rot) * r, rot, () => { g.scale(1.12, 1.12); if (sp) spear(230); else sword(); }); });
      for (let n = 0; n < 4; n++) { const t = (now * 0.3 + n / 4) % 1; ring(...C, 14 + t * 86, WARM, 0.6 * (1 - t) * ramp(s, 1.4, 3), 1.5); } veil(...C, 74, now, 0.5, ...C); sage(...C, 10, now);
    },
    // 左边满地是坑，走着走着就掉进去；右边他走的地方，一个坑也没有
    pits({ s, now, half }) {
      const H = 172; sky(); hills(H, L, R, 0.9); ground(H, 0.8, '#1a1a30'); g.save(); g.beginPath(); g.moveTo(206, H); g.lineTo(R, H); g.lineTo(R, 400); g.lineTo(196, 400); g.quadraticCurveTo(214, 230, 206, H); g.closePath(); fill('#17383f'); g.clip(); tall(H + 10, 292, half, now, 0.75); g.restore();
      PITS.forEach(([x, y, r], n) => { const rim = [[-1, 0.1], [-0.66, -0.7], [-0.2, -0.45], [0.22, -1], [0.7, -0.5], [1, -0.05], [0.58, 0.55], [0.3, 0.4], [-0.16, 1], [-0.6, 0.5]].map(([u, v], m) => { const j = 1 + 0.2 * Math.sin(n * 2.3 + m * 1.9); return [x + (n % 2 ? -1 : 1) * u * r * j, y + v * r * 0.42 * j]; }); path(rim); g.closePath(); fill('#03050c'); ink(CLAY, 0.55, 1.2); for (const m of [0, 3, 5, 8]) { const [a, b] = rim[m], k = 1.3 + 0.12 * ((n + m) % 3); path([[a, b], [lerp(x, a, (1 + k) / 2), lerp(y, b, (1 + k) / 2) + 1.5], [lerp(x, a, k), lerp(y, b, k)]]); ink(CLAY, 0.5, 1); } });
      const pts = [[20, 190], [84, 212], [40, 222], [100, 248], [148, 232]], f = Math.min(3.999, cl(s / 3.6) * 4), i = Math.floor(f), u = f - i, x = lerp(pts[i][0], pts[i + 1][0], u), y = lerp(pts[i][1], pts[i + 1][1], u), fall = ramp(s, 3.7, 4.9); for (let q = 0; q < f; q += 0.2) { const j = Math.floor(q), v = q - j; ell(lerp(pts[j][0], pts[j + 1][0], v), lerp(pts[j][1], pts[j + 1][1], v) + 3, 2.6, 1.3); fill(`rgba(${GREY},0.75)`); }
      if (fall < 1) { g.save(); if (fall > 0) { g.beginPath(); g.rect(100, 100, 100, 138); g.clip(); } man(x, y - 6 + fall * 30, 7 * (1 - 0.3 * fall), 1); g.restore(); } else ring(163, 241, 5, LAMP, 0.95, 1.6);
      const k = ramp(s, 0.6, 7.8); for (const [q, dx, dy, z] of BLOOMS) { const o = ramp(k, q + 0.03, q + 0.13); if (o <= 0) continue; at(lerp(230, 352, q) + dx, lerp(192, 258, q) + dy, 0, () => { g.scale(z * o, z * o); seg(0, 0, 0, -9, LEAF, 1, 1.4); for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU + dx; ell(Math.cos(t) * 4, -12 + Math.sin(t) * 3.4, 2.9, 2.5); fill('rgba(236,190,214,0.95)'); } ell(0, -12, 2, 2); fill(`rgb(${GOLD})`); }); } sage(lerp(230, 352, k), lerp(184, 248, k), 9.5, now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
