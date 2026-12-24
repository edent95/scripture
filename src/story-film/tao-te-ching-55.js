// 《道德经》第 55 章的画面：竹篮里的婴儿，毒虫、老虎、老鹰都不伤他；软软的小手抓住布条不放；往外涌的泉水；从早哭到晚也不哑的声音；一排钟响成一个声音；清下来的水；灯里添了太多油反而灭了；拉得太满的弓；长到最盛就落叶的树；一下烧光的干草。没有情节，只画经文说的关系。
// 婴儿只画竹篮、襁褓和一点光，不画身体（和第 28 章同一只竹篮）；说到男婴身体反应的那一句，用泉水代替。
// 和第 1 到 29 章同一套说法：德 = 金光（第 21、28 章）；照着道做事的人 = 金光点，别人 = 蓝白光点；硬来的、多加上去的 = 橙色（第 19、29 章）。这一章自己的说法：「常」= 一直往前、不断的一道金光。共用的布景在第 54 章。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, LEAF, RED, STRAW, WARM, props } from './tao-te-ching-54.js';

export const BEATS = [
  { at: '好比刚出生的婴儿', set: 'born', dur: 7, p: {} },
  { at: '毒蜂、蝎子、毒蛇不蜇他', set: 'sting', dur: 8, p: {} },
  { at: '猛兽不扑他', set: 'tiger', dur: 8, p: {} },
  { at: '猛禽不抓他', set: 'hawk', dur: 7.5, p: {} },
  { at: '他骨头软、筋也柔', set: 'grip', dur: 7.5, p: {} },
  { at: '精气充足到了极点', set: 'spring', dur: 7.5, p: {} },
  { at: '他整天哭喊', set: 'cry', dur: 8.5, p: {} },
  { at: '懂得和谐，叫作「常」', set: 'bells', dur: 8, p: {} },
  { at: '懂得常，叫作「明」', set: 'pond', dur: 8, p: {} },
  { at: '硬要给生命添补', set: 'oil', dur: 8, p: {} },
  { at: '用心去驱使气', set: 'bow', dur: 7.5, p: {} },
  { at: '东西壮盛到顶就会衰老', set: 'grow', dur: 8.5, p: {} },
  { at: '不合道的很快就完了', set: 'straw', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const SPECKS = (() => { const q = seeded(5501); return Array.from({ length: 40 }, (_, n) => [(q() - 0.5) * 190, (n + q()) / 40, q() * TAU, 1.6 + q() * 1.6]); })();
const MUD = (() => { const q = seeded(5503); return Array.from({ length: 44 }, () => [Math.sqrt(q()), q() * TAU, 1.4 + q() * 2.4, q(), q() * TAU]); })();
const FALL = (() => { const q = seeded(5507); return Array.from({ length: 40 }, () => [(q() - 0.5) * 130, 70 + q() * 90, q(), (q() - 0.5) * 60, q() * TAU]); })();
const BELLS = [[44, 1.2, '226,150,120'], [88, 1.06, '222,190,120'], [130, 0.94, '150,206,186'], [170, 0.82, '120,164,226'], [206, 0.7, '186,150,232']];

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, moon, path, seg, sky } = K;
  const { haze, ground, tufts, dashed, fade, man, sage, shape, box, sides, tree, flame, pot, sound, lamp, cradle } = props(K);
  /** 夜里的草地，中间一只竹篮 */
  const field = (half, x = 200, y = 238) => { sky(1); hills(134, L, R, 0.9); ground(134); tufts(146, 288, half, 0.35, (tx, ty) => Math.abs(tx - x) < 74 && ty > y - 60); sides(178, 1.2); };

  const wasp = (now, sting) => { for (const e of [-1, 1]) { const f = Math.sin(now * 40 + e) * 0.25; g.save(); g.rotate(e * 0.55 + f); ell(2, -13, 5, 13); fill('rgba(206,222,255,0.4)'); ink(LAMP, 0.9, 0.9); g.restore(); } ell(-13, 0, 6.5, 6); fill('#4a3440'); ink(WARM, 1, 1.1); ell(-1, 0, 6.5, 6); fill('#5a3f38'); ink(WARM, 1, 1.1); g.save(); ell(15, 2, 13, 7.4, 0.15); fill('#d9a13c'); g.clip(); for (const q of [8, 15, 22]) seg(q, -8, q - 1, 12, '40,24,30', 1, 3.4); g.restore(); ell(15, 2, 13, 7.4, 0.15); ink(WARM, 1, 1.2); if (sting > 0.02) seg(27, 4, 27 + 9 * sting, 6 + 2 * sting, RED, 1, 1.8); for (const q of [-4, 1, 6]) seg(q, 5, q - 3, 13, WARM, 0.8, 1); for (const e of [-3, 1]) seg(-17, -4, -25, -12 + e, WARM, 0.9, 1); };
  const scorpion = (now, up) => { for (let n = 0; n < 4; n++) for (const e of [-1, 1]) { const q = -9 + n * 6; path([[q, 0], [q + 2, e * 9], [q + 5 + Math.sin(now * 5 + n) * 1.5, e * 15]]); ink(CLAY, 1, 1.4); } for (const e of [-1, 1]) { path([[-14, e * 3], [-25, e * 11], [-33, e * 7]]); ink(CLAY, 1, 2.2); for (const d of [-1, 1]) { g.beginPath(); g.moveTo(-32, e * 7); g.quadraticCurveTo(-41, e * 7 + d * 7, -47, e * 7 + d * 1.5); ink(CLAY, 1, 2.4); } } ell(-4, 0, 14, 7.4); fill('#6d4038'); ink(CLAY, 1, 1.4); for (const q of [-9, -3, 3]) seg(q, -6, q, 6, CLAY, 0.7, 0.9); let px = 10, py = 0, t = 0; for (let n = 0; n < 6; n++) { t -= lerp(0.12, 0.52, up); const nx = px + Math.cos(t) * 8, ny = py + Math.sin(t) * 8; ell((px + nx) / 2, (py + ny) / 2, 4.8, 3.6 - n * 0.2, t); fill('#7d4a3e'); ink(CLAY, 1, 1); px = nx; py = ny; } g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + Math.cos(t - 0.4) * 8, py + Math.sin(t - 0.4) * 8, px + Math.cos(t - 1.3) * 12, py + Math.sin(t - 1.3) * 12); ink(RED, 1, 2); };
  /** 蛇，头在右边，身子朝左拖。raise 头抬多高 */
  const snake = (x, y, z, now, raise) => at(x, y, 0, () => { g.scale(z, z); const pts = []; for (let u = 0; u <= 1; u += 0.025) pts.push([-104 + u * 84, Math.sin(u * 11 + now * 1.4) * 8 * (0.4 + 0.6 * (1 - u))]); const hx = -4, hy = -4 - raise * 34, y0 = pts.at(-1)[1]; for (let v = 0.1; v <= 1.01; v += 0.1) pts.push([lerp(-20, hx, v) + Math.sin(v * Math.PI) * 7 * raise, lerp(y0, hy, v)]); path(pts); ink('150,206,150', 1, 10); path(pts); ink('46,84,70', 1, 7); dashed(() => { path(pts); ink('214,214,130', 1, 3); }, [4, 6]); ell(hx + 7, hy - 1, 11, 6.6, 0.1); fill('#3f7a5c'); ink('170,220,160', 1, 1.4); ell(hx + 10, hy - 3.4, 1.5, 1.5); fill('#fff0c4'); if (Math.sin(now * 3) > 0) { seg(hx + 18, hy, hx + 26, hy, RED, 1, 1.4); seg(hx + 26, hy, hx + 30, hy - 3, RED, 1, 1.2); seg(hx + 26, hy, hx + 30, hy + 3, RED, 1, 1.2); } });
  /** 老虎，头朝左，脚在 y=0。stand 1 站着，0 伏下 */
  const tigerBody = (x, y, z, now, stand, step) => at(x, y, 0, () => {
    g.scale(z, z); const F = '#a8663a', l = 26 * stand; ell(4, 1, 66, 6); fill('rgba(4,8,20,0.5)');
    { const w = Math.sin(now * 1.6) * 5, tail = () => { g.beginPath(); g.moveTo(54, -20 - l); g.bezierCurveTo(78, -16 - l, 84, -2 - l * 0.4, 96, -16 - l + w); }; tail(); ink(WARM, 1, 7); tail(); ink('168,102,58', 1, 4.6); }
    if (stand > 0.05) for (const [lx, o] of [[-28, 0], [-14, 2.2], [32, 1.1], [46, 3.3]]) { const w = Math.sin(step + o) * 7 * stand; path([[lx, -8 - l], [lx + w * 0.4, -l * 0.5], [lx + w, -3]]); ink(WARM, stand, 12.4); path([[lx, -8 - l], [lx + w * 0.4, -l * 0.5], [lx + w, -3]]); ink('168,102,58', stand, 9.6); }
    at(0, -l, 0, () => { const body = () => { g.beginPath(); g.moveTo(-38, -2); g.bezierCurveTo(-46, -30, -32, -46, -6, -42); g.bezierCurveTo(18, -44, 50, -46, 58, -20); g.bezierCurveTo(62, -6, 54, 0, 44, 0); g.lineTo(-32, 0); g.closePath(); }; body(); fill(F); g.save(); g.clip(); for (let n = 0; n < 8; n++) { const q = -18 + n * 10; path([[q - 2, -48], [q + 5, -34], [q + 1, -20 - (n % 2) * 6]]); ink('48,26,30', 1, 3.4); path([[q + 4, 2], [q + 7, -8]]); ink('48,26,30', 0.9, 2.8); } g.restore(); body(); ink(WARM, 1, 1.6);
      if (stand < 0.95) fade(1 - stand, () => { ell(38, -11, 17, 12); fill(F); ink(WARM, 0.9, 1.3); ell(28, -2, 14, 4.6); fill(F); ink(WARM, 1, 1.3); ell(-50, -3, 16, 5); fill(F); ink(WARM, 1, 1.3); }); });
    at(-46, -36 - l * 0.9, 0.12 * (1 - stand), () => { for (const [ex, ey] of [[-10, -13], [9, -14]]) { ell(ex, ey, 5.4, 5.4); fill(F); ink(WARM, 1, 1.4); ell(ex, ey + 1, 2.4, 2.4); fill('#301a1e'); } ell(0, 0, 17, 15.5); fill(F); ink(WARM, 1, 1.6); ell(-3, 7, 9, 6.4); fill('#ead6b4'); path([[-6, 2], [0, 2], [-3, 5.4]]); g.closePath(); fill('#301a1e'); seg(-3, 5, -3, 9, '48,26,30', 1, 1.1); for (const [a, b] of [[-3, -8], [3, -8], [0, -12]]) seg(a, b, a * 0.6, b + 5, '48,26,30', 1, 2); for (const e of [-1, 1]) { seg(e * 15, -2, e * 10, 0, '48,26,30', 1, 2); seg(e * 14, 4, e * 10, 4, '48,26,30', 1, 1.8); for (const q of [6, 9]) seg(-3 + e * 6, q, -3 + e * 17, q - 1 + (q - 6), WARM, 0.8, 0.8); if (stand > 0.4) { ell(-2 + e * 7, -3, 2, 2.2); fill('#fff0c4'); ell(-2 + e * 7, -3, 0.9, 1.8); fill('#1a1014'); } else { g.beginPath(); g.arc(-2 + e * 7, -4, 2.8, 0.3, Math.PI - 0.3); ink('48,26,30', 1, 1.5); } } });
  });
  const hawk = (x, y, z, rot, flap, claw) => at(x, y, rot, () => { g.scale(z, z); for (const e of [-1, 1]) { const u = flap; g.beginPath(); g.moveTo(0, -5); g.bezierCurveTo(e * 22, -26 - u, e * 48, -24 - u, e * 78, -4 - u * 1.3); for (let n = 0; n < 5; n++) { g.lineTo(e * (69 - n * 6), 3 + n * 2.4 - u * (1 - n * 0.12)); g.lineTo(e * (70 - n * 9), 13 + n * 1.6 - u * (0.9 - n * 0.14)); } g.quadraticCurveTo(e * 16, 16, 0, 9); g.closePath(); fill('#5a4238'); ink(CLAY, 1, 1.5); for (let n = 0; n < 6; n++) seg(e * (12 + n * 9), -10 - u * (n / 7), e * (14 + n * 8.6), 9 - u * (n / 7), CLAY, 0.5, 0.9); } shape([[-7, 12], [7, 12], [13, 34], [0, 30], [-13, 34]], '#4a3440', CLAY); ell(0, 2, 9, 17); fill('#7d5a48'); ink(CLAY, 1, 1.5); for (let n = 0; n < 4; n++) seg(-4, n * 4 - 2, 4, n * 4 - 2, WARM, 0.6, 0.9); if (claw > 0.02) for (const e of [-1, 1]) for (const d of [-3, 0, 3]) seg(e * 5, 15, e * 7 + d, 15 + 12 * claw, WARM, 1, 1.6); ell(0, -16, 7, 7); fill('#e2cdb0'); ink(CLAY, 1, 1.4); shape([[-2.6, -20], [2.6, -20], [0, -28]], '#e8c46c', WARM, 1, 0.8); for (const e of [-1, 1]) { ell(e * 3.4, -17, 1.2, 1.2); fill('#10131f'); } });

  return {
    // 天上落下来的点点金光，都落进竹篮里
    born({ s, now, half }) { field(half); const k = ramp(s, 1, 6); haze(190, 170, 130, 0.65 * k); cradle(200, 246, 0.86, now, 0.22 + 0.78 * k); for (const [dx, o, ph, r] of SPECKS) { const u = cl((s - o * 4) / 2.6); if (u <= 0 || u >= 1) continue; light(200 + lerp(dx, -26, ease(u)) + Math.sin(now * 2 + ph) * 4 * (1 - u), lerp(-30, 160, u ** 1.2), r, GOLD, 1); } },
    // 毒蜂、蝎子、毒蛇爬到旁边，停住，收起刺，转开了
    sting({ s, now, half }) {
      field(half); const c = ramp(s, 0.2, 3), off = ramp(s, 4, 7); haze(195, 180, 100, 0.55); cradle(200, 240, 0.62, now, 1);
      at(lerp(lerp(330, 246, c), 330, off), lerp(lerp(40, 118, c), 66, off) + Math.sin(now * 3) * 4, 0, () => { g.scale(off > 0.3 ? -1.05 : 1.05, 1.05); wasp(now, 1 - ramp(s, 3.4, 4.2)); });
      at(lerp(lerp(420, 304, c), 332, off), lerp(244, 252, off), 0, () => { g.scale(off > 0.45 ? -1 : 1, 1); scorpion(now, 1 - 0.8 * ramp(s, 3.4, 4.6)); });
      snake(lerp(lerp(-60, 118, c), 100, off), 228, 0.95, now, 0.9 * ramp(s, 1.4, 3) * (1 - ramp(s, 3.8, 5.2)));
    },
    // 老虎走过来，伏下来睡了
    tiger({ s, now, half }) { field(half); const c = ramp(s, 0, 4), stand = 1 - ramp(s, 4.4, 6.4); haze(112, 182, 100, 0.55); cradle(108, 240, 0.62, now, 1); tigerBody(lerp(470, 262, c), 248, 1.12, now, stand, s * 5 * (1 - ramp(s, 3.8, 4.4))); },
    // 老鹰俯冲下来，到了竹篮上面又飞走
    hawk({ s, now, half }) { field(half); haze(195, 180, 100, 0.55); cradle(200, 246, 0.62, now, 1); const u = cl((s - 0.2) / 6.4), P = (v) => (v < 0.5 ? [lerp(44, 176, ease(v * 2)), lerp(-10, 126, ease(v * 2))] : [lerp(176, 312, ease(v * 2 - 1)), lerp(126, 38, ease(v * 2 - 1))]); dashed(() => { const pts = []; for (let v = 0; v <= u; v += 0.02) pts.push(P(v)); if (pts.length > 1) { path(pts); ink(PALE, 0.7, 1.2); } }, [3, 6]); const [x, y] = P(u); hawk(x, y, lerp(0.86, 0.8, u), u < 0.5 ? lerp(2.3, 1.5, u * 2) : lerp(1.5, 0.75, ramp(u, 0.5, 0.75)), Math.sin(now * (u < 0.5 ? 1 : 4)) * 8, u > 0.2 ? 1 - ramp(u, 0.46, 0.56) : 0); },
    // 大人轻轻拉布条，拉直了，拉不走
    grip({ s, now, half }) {
      field(half, 112); const pull = ramp(s, 1.6, 3.4), sway = s > 3.2 ? Math.sin(now * 3) * 2.4 : 0; haze(112, 172, 110, 0.6); cradle(112, 246, 0.84, now, 1);
      const mx = lerp(272, 330, pull) + sway, my = 196, pts = []; for (let u = 0; u <= 1.001; u += 0.04) pts.push([lerp(98, mx, u), lerp(166, my, u) + lerp(46, 1, pull) * 4 * u * (1 - u) + Math.sin(u * 9 + now) * 2 * (1 - pull)]); path(pts); ink('120,40,52', 1, 9); path(pts); ink(RED, 1, 6.4); path(pts); ink(WARM, 0.8, 1.2);
      light(98, 166, 7.4, GOLD, 1); man(mx, my, 10); if (pull > 0.9) for (const d of [-8, 0, 8]) seg(mx + 15, my + d, mx + 23 + Math.sin(now * 6) * 2, my + d * 1.2, LAMP, 0.7, 1.3); // 使劲
    },
    // 石头围着的泉眼，水自己涌上来，满到边，流出来
    spring({ s, now, half }) {
      sky(1); hills(128, L, R, 0.9); ground(128); tufts(140, 288, half, 0.35, (x, y) => Math.abs(x - 200) < 134 && y > 160); sides(170, 1.2); const k = ramp(s, 0.4, 5), y = lerp(216, 190, k), over = ramp(s, 4.8, 6.6);
      g.save(); ell(200, 190, 104, 34); fill('#0c1429'); g.clip(); { const q = g.createRadialGradient(158, y, 4, 176, y + 4, 130); q.addColorStop(0, `rgba(150,200,246,${0.5 + 0.4 * k})`); q.addColorStop(0.3, '#4c86c8'); q.addColorStop(1, '#24508c'); g.fillStyle = q; } ell(200, y, 104, 32); g.fill(); g.fillRect(90, y, 220, 90); for (let n = 0; n < 11; n++) { const x = 190 + ((n * 47 + now * 13) % 100), yy = y - 15 + (n % 6) * 7; g.beginPath(); g.moveTo(x, yy); g.quadraticCurveTo(x + 8, yy - 2.6, x + 16 + (n % 3) * 4, yy); ink(LAMP, 0.55 * Math.sin(Math.PI * ((n * 47 + now * 13) % 100) / 100), 1.2); } g.restore();
      { // 水从底下拱上来：一整团圆圆的水，顺着边往下淌
        const X = 158, h = (21 + 1.8 * Math.sin(now * 2.2)) * k, b = y + 4, dome = (w, z) => { g.beginPath(); g.moveTo(X - w, b); g.bezierCurveTo(X - w * 0.62, b - 1, X - w * 0.6, b - z, X, b - z); g.bezierCurveTo(X + w * 0.6, b - z, X + w * 0.62, b - 1, X + w, b); };
        dome(50, h); g.quadraticCurveTo(X, b + 13, X - 50, b); g.closePath(); const q = g.createLinearGradient(0, b - h - 1, 0, b + 9); q.addColorStop(0, `rgba(246,251,255,${k})`); q.addColorStop(0.5, `rgba(176,216,250,${0.92 * k})`); q.addColorStop(1, 'rgba(76,134,200,0)'); g.fillStyle = q; g.fill(); for (let n = 0; n < 9; n++) { const u = (now * 0.32 + n * 0.382) % 1, e = ((n * 5) % 9) / 4 - 1; ell(X + e * (10 + 30 * u), b + 4 - Math.sin(u * 2.2) * h * (1.15 - 0.5 * Math.abs(e)), 1.9 + 1.7 * u, 1.6 + 1.3 * u); fill(`rgba(240,248,255,${0.9 * k * Math.sin(Math.PI * u)})`); }
      } haze(166, y - 6, 120, 0.6 * k);
      if (over > 0) { const pts = []; for (let u = 0; u <= over; u += 0.05) pts.push([262 + u * 40 + Math.sin(u * 7) * 8, 216 + u * 92]); if (pts.length > 1) { path(pts); ink('76,134,200', 1, 17); path(pts); ink(LAMP, 0.8, 1.6); path(pts.map(([a, b]) => [a + 5, b + 1])); ink(LAMP, 0.45, 1.1); } }
      for (let n = 0; n < 15; n++) { const t = (n / 15) * TAU, w = [27, 17, 0, 22, 30, 16, 25, 19, 29, 15, 24, 31, 17, 26, 20][n], h = w * (0.62 + (n % 3) * 0.1), x = 200 + Math.cos(t) * 112, yy = 193 + Math.sin(t) * 40; if (w) shape([[-1, 0.5], [-0.86, -0.3], [-0.3, -0.86], [0.42, -0.74], [0.96, -0.1], [0.84, 0.6], [0.1, 0.74]].map(([a, b], m) => [x + a * w * (1 + 0.1 * Math.sin(n * 3 + m)), yy + b * h]), n % 2 ? '#33406c' : '#3d4b7a', LAMP, 0.9, 1.3); }
    },
    // 太阳从左走到右，天黑了，哭声还是一样
    cry({ s, now, half }) {
      const u = cl(((s - 0.2) / 6) * 1.12), day = Math.sin(Math.PI * u) ** 0.7, H = 146, t = lerp(Math.PI, 0, u); sky(1); if (day > 0) dawn(day * 0.8); if (u < 0.99) { const x = 200 + Math.cos(t) * 170, y = 150 - Math.sin(t) * 124; haze(x, y, 60, 0.9, HOT); ell(x, y, 16, 16); fill('#ffdf96'); ink(WARM, 1, 1.4); } moon(316, 40, ramp(s, 6, 7.6)); hills(H, L, R, 1); ground(H); tufts(H + 10, 288, half, 0.35, (x, y) => Math.abs(x - 170) < 74 && y > 180); sides(182, 1.2);
      dashed(() => { g.beginPath(); g.ellipse(200, 150, 170, 124, 0, Math.PI, Math.PI + Math.PI * u); ink(WARM, 0.4, 1.2); }, [3, 7]); haze(150, 176, 80, 0.55); cradle(166, 250, 0.74, now, 1); for (let n = 0; n < 2; n++) { const P = Array.from({ length: 33 }, (_, m) => { const v = m / 32; return [164 + n * 4 + v * 104, 152 + n * 13 - v * 46 + Math.sin(v * 15 - now * 5 + n * 0.8) * (2 + 6 * Math.sin(Math.PI * v))]; }); path(P); ink(GOLD, 0.14, 6); path(P); ink(GOLD, 0.9, 1.7); }
    },
    // 一排钟，每只声音不同，合成一道往前走不断的金光
    bells({ s, now, half }) {
      sky(1); hills(214, L, R, 0.9); ground(214); tufts(222, 288, half); sides(238, 1.2); box(8, 26, 226, 11, '#5a4238', CLAY, 1, 1.5); for (const x of [14, 220]) box(x, 26, 9, 190, '#5a4238', CLAY, 1, 1.5); for (const x of [6, 212]) box(x, 210, 26, 9, '#6d5348', CLAY, 1, 1.4);
      const on = ramp(s, 2.4, 5), go = ramp(s, 1, 4.4), Y = 150; haze(320, Y, 130, 0.4 * on, GOLD, 1.6);
      BELLS.forEach(([x, z, c], n) => { const h = Math.max(0, Math.sin(now * 1.9 - n * 0.9)), y0 = 58 + 34 * z, pts = []; for (let u = 0; u <= go + 0.001; u += 0.02) { const X = lerp(x, 330, u), m = ease(cl(u * 1.35)); pts.push([X, lerp(y0 + 30 * z, Y, m) + Math.sin(X * (0.09 + n * 0.02) - now * 5 + n) * (8 - n) * (1 - m)]); } if (pts.length > 1) { path(pts); ink(c, 0.95, 2); }
        at(x, 38, Math.sin(now * 1.9 - n * 0.9) * 0.05, () => { g.scale(z, z); box(-3, -2, 6, 16, '#2f6d5c', LEAF, 1, 1.2); shape([[-13, 14], [13, 14], [19, 56], [-19, 56]], '#2f6d5c', LEAF, 1, 1.8); g.beginPath(); g.moveTo(-19, 56); g.quadraticCurveTo(0, 44, 19, 56); g.quadraticCurveTo(0, 66, -19, 56); fill('#14303a'); ink(LEAF, 1, 1.4); for (const yy of [22, 30, 38]) for (const e of [-1, 1]) for (const q of [5, 11]) { ell(e * q, yy, 1.8, 1.8); fill(`rgba(${LEAF},1)`); } seg(0, 16, 0, 45, LEAF, 0.7, 1); }); sound(x, 100, Math.PI / 2, now, 0.55 * h, c, 24, 6, 0.8); });
      const end = lerp(300, R, ramp(s, 3.2, 6)); if (on > 0.02) { const pts = []; for (let X = 286; X <= end; X += 5) pts.push([X, Y + Math.sin(X * 0.035 - now * 2) * 4]); if (pts.length > 1) { path(pts); ink(GOLD, 0.4 * on, 13); path(pts); ink(WARM, on, 4); } } sage(276, 206, 8, now);
    },
    // 浑水清下来，看得见水底的石头和鱼，也照出月亮
    pond({ s, now, half }) {
      const H = 118, k = ramp(s, 0.6, 5.4); sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 10, 288, half, 0.35, (x, y) => ((x - 200) / 170) ** 2 + ((y - 200) / 66) ** 2 < 1); sides(150, 1.2); moon(300, 44, 1);
      const pond = () => ell(200, 200, 158, 56); pond(); fill('#1f4f84'); g.save(); g.clip(); { const q = g.createRadialGradient(200, 200, 20, 200, 200, 170); q.addColorStop(0, '#3a78b4'); q.addColorStop(1, '#1b4374'); g.fillStyle = q; g.fillRect(30, 130, 350, 150); }
      for (let n = 0; n < 26; n++) { ell(58 + ((n * 47) % 286), 162 + ((n * 29) % 84), 9 + (n % 4) * 3, 5 + (n % 3) * 1.6); fill(n % 2 ? '#7a86ac' : '#93866f'); ink(LAMP, 0.7, 1); }
      for (const [o, y, z] of [[0, 186, 1], [0.45, 224, 1.2]]) { const u = (now * 0.05 + o) % 1; at(lerp(60, 350, u), y + Math.sin(now + o * 9) * 3, 0, () => { g.scale(z, z); const w = Math.sin(now * 6 + o) * 3; g.beginPath(); g.moveTo(16, 0); g.quadraticCurveTo(2, -9, -12, 0); g.lineTo(-22, -6 + w); g.lineTo(-20, w); g.lineTo(-22, 6 + w); g.lineTo(-12, 0); g.quadraticCurveTo(2, 9, 16, 0); fill('#8fa3cc'); ink(LAMP, 1, 1.2); }); }
      g.fillStyle = `rgba(104,84,70,${0.94 * (1 - k)})`; g.fillRect(30, 130, 350, 150); for (const [r, t, z, o, ph] of MUD) { const a = 1 - ramp(s, 1 + o * 2.6, 3 + o * 2.6); if (a > 0) { ell(200 + Math.cos(t) * r * 154 + Math.sin(now * 0.8 + ph) * 6, 200 + Math.sin(t) * r * 54 + 6 * (1 - a), z, z * 0.7); fill(`rgba(158,130,100,${a})`); } }
      if (k < 0.98) for (let n = 0; n < 9; n++) { const x = 80 + ((n * 67) % 240), y = 162 + ((n * 23) % 74); g.beginPath(); for (let t = 0; t < 7; t += 0.35) g.lineTo(x + Math.cos(t + now * 0.9) * (4 + t * 3.4), y + Math.sin(t + now * 0.9) * (1.6 + t * 1.3)); ink('196,164,128', 0.75 * (1 - k), 1.6); } if (k > 0.3) { haze(292, 188, 40, 0.5 * k); ell(292, 188, 17, 7.6); fill(`rgba(240,224,176,${0.9 * k})`); for (let n = 0; n < 3; n++) seg(278 + n * 3, 198 + n * 4, 306 - n * 3, 198 + n * 4, WARM, 0.7 * k, 1.2); } g.restore(); pond(); ink(LAMP, 0.95, 1.7); haze(200, 200, 150, 0.16 * k, GOLD, 1.2); sage(60, 158, 8.5, now, 0.5 + 0.5 * k);
    },
    // 灯好好地亮着，有人一直往里添油，火反而灭了
    oil({ s, now, half }) {
      const H = 206; sky(1); hills(H, L, R, 0.7); ground(H); tufts(H + 30, 288, half); sides(H + 20, 1.2); const pour = ramp(s, 0.5, 1.3) * (1 - ramp(s, 5.8, 6.4)), full = ramp(s, 1.8, 4.6), out = ramp(s, 4.2, 5.6), over = ramp(s, 3.8, 6);
      haze(210, 110, 190, 0.5 * (1 - out), HOT); ell(178, 224, 60, 8); fill('rgba(4,8,20,0.5)'); lamp(178, 222, 2, lerp(30, 0, out), now, 0.3 + 0.7 * full);
      if (over > 0) { for (const [e, d] of [[-1, 0], [1, 0.15]]) { const q = cl(over * 1.3 - d); g.beginPath(); g.moveTo(178 + e * 58, 143); g.quadraticCurveTo(178 + e * 50, 143 + 14 * q, 178 + e * (58 - 26 * q), 143 + 26 * q); ink('199,154,76', q, 6); for (let n = 0; n < 4; n++) { const u = (now * 1.1 + n / 4 + d) % 1; if (q > 0.9) { ell(178 + e * 40, 166 + u * u * 56, 3, 5); fill('rgba(214,170,90,1)'); } } } ell(178, 226, 96 * over, 10 * over); fill('rgba(199,154,76,0.9)'); ink(WARM, over, 1.2); }
      at(118, 70, 0.95 * pour, () => pot(0, 24, 54, 0)); if (pour > 0.7) { const pts = [[146, 76], [154, 90], [157, 112], [157, 142]]; path(pts); ink('199,154,76', 1, 6); path(pts); ink(WARM, 0.9, 1.6); } light(84, 66, 8.5, HOT, 1);
      if (out > 0.5) for (let n = 0; n < 3; n++) { const pts = []; for (let u = 0; u <= 1; u += 0.06) pts.push([206 + n * 4 + Math.sin(u * 6 + now * 1.4 + n) * 9 * u, 134 - u * 84]); path(pts); ink(PALE, 0.6 * (out - 0.5) * 2, 1.5); }
    },
    // 弓越拉越满，抖起来，木头裂了
    bow({ s, now, half }) {
      const H = 218; sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 8, 288, half); sides(H + 14, 1.2); const k = ramp(s, 0.5, 5), hard = ramp(s, 3.6, 5), sh = hard * Math.sin(now * 34) * 1.6, bx = 246, by = 124, d = lerp(16, 146, k), tipx = lerp(-14, -66, k), tipy = lerp(98, 70, k);
      haze(bx - d * 0.4, by, 130, 0.34 * hard, HOT); const limb = () => { g.beginPath(); g.moveTo(bx + tipx + sh, by - tipy); g.bezierCurveTo(bx - 6 + k * 6, by - tipy * 1.02, bx + 14 + k * 8, by - 44, bx + 8, by); g.bezierCurveTo(bx + 14 + k * 8, by + 44, bx - 6 + k * 6, by + tipy * 1.02, bx + tipx + sh, by + tipy); }; limb(); ink(CLAY, 1, 11); limb(); ink('109,83,72', 1, 7.6); limb(); ink(CLAY, 0.5, 1);
      box(bx + 1, by - 13, 15, 26, '#7a3038', RED, 1, 1.3); const hx = bx + tipx - d + 30 * k + sh, hy = by; path([[bx + tipx + sh, by - tipy], [hx, hy], [bx + tipx + sh, by + tipy]]); ink(LAMP, 1, 2);
      for (const e of [-1, 1]) { const cx = bx + 4, cy = by + e * 42; if (hard > 0) { path([[cx - 12, cy - 9], [cx - 2, cy - 2], [cx - 5, cy + 4], [cx + 12 * hard, cy + 12 * hard]]); ink('8,10,22', 1, 5); for (let n = 0; n < 4; n++) seg(cx + 11, cy - 9 + n * 6, cx + 13 + 22 * hard, cy - 20 + n * 13, WARM, 0.95 * hard, 2.2); } }
      light(hx, hy, 9, HOT, 1); for (let n = 0; n < 9; n++) { const t = Math.PI * 0.6 + (n / 8) * Math.PI * 0.8, r = 14 + 6 * Math.abs(Math.sin(now * 5 + n)); seg(hx + Math.cos(t) * 13, hy + Math.sin(t) * 13, hx + Math.cos(t) * (13 + r * hard), hy + Math.sin(t) * (13 + r * hard), HOT, hard, 1.5); }
    },
    // 小树长到最茂盛，叶子就开始黄、开始落
    grow({ s, now, half }) {
      const H = 222, up = ramp(s, 0.2, 3.6), old = ramp(s, 4.2, 7.8); sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 8, 288, half); sides(H + 14, 1.2); haze(200, 110, 140, 0.4 * up * (1 - old)); const c = `${Math.round(lerp(150, 208, old))},${Math.round(lerp(206, 150, old))},${Math.round(lerp(186, 88, old))}`;
      tree(200, H + 6, lerp(0.5, 1.9, up), now, { full: lerp(1, 0.16, ramp(s, 5, 8.2)), c }); for (const [x, y, o, dx, ph] of FALL) { const u = cl((s - 4.8 - o * 2) / 1.7); if (u <= 0) continue; ell(200 + x + dx * u + Math.sin(u * 8 + ph) * 9 * (1 - u), lerp(y, H + 8 + ph * 4.6, u), 7.4, 4.2, ph + u * 4); fill('rgba(208,150,88,0.95)'); }
    },
    // 左边一堆干草轰地烧完，剩一点灰；右边的小灯一直亮着
    straw({ s, now, half }) {
      const H = 200; sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 10, 288, half, 0.35, (x, y) => Math.abs(x - 110) < 70 && y < 240); sides(H + 18, 1.2); const f = ramp(s, 0.3, 1.6), out = ramp(s, 3.2, 5.6), h = 132 * f * (1 - out); haze(110, 150, 180, 0.6 * f * (1 - out), HOT);
      const left = 1 - ramp(s, 1.4, 4.8); if (left > 0.02) { g.save(); g.translate(110, 232); g.scale(1, left); shape([[-58, 0], [-44, -36], [-16, -62], [14, -64], [44, -38], [58, 0]], '#5b482f', STRAW, 1, 1.6); for (let n = 0; n < 24; n++) { const x = -50 + n * 4.3; seg(x, -2, x * 0.55 + Math.sin(n * 2) * 6, -50 + Math.abs(x) * 0.55, STRAW, 0.75, 1.1); } g.restore(); }
      if (h > 2) for (const [dx, k, w] of [[-34, 0.62, 40], [32, 0.7, 42], [0, 1, 62]]) flame(110 + dx, 230, h * k, w, now + dx);
      if (out > 0.2) { ell(110, 232, 56, 8); fill(`rgba(70,68,84,${out})`); ink('190,176,176', 0.7 * out, 1.1); for (let n = 0; n < 9; n++) { ell(72 + n * 9, 229 + (n % 3) * 2, 4, 2); fill(`rgba(150,140,146,${out})`); } for (let n = 0; n < 3; n++) { const pts = []; for (let u = 0; u <= 1; u += 0.06) pts.push([96 + n * 13 + Math.sin(u * 6 + now + n * 2) * 10 * u, 224 - u * 96]); path(pts); ink(PALE, 0.5 * out, 1.5); } }
      haze(306, 170, 90, 0.6); lamp(296, 236, 1.05, 24, now, 0.6); sage(352, 228, 8, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
