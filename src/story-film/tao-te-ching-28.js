// 《道德经》第 28 章的画面：石头上叫的公鸡和窝里的母鸡；水都流去的谷底，停不住金光的山顶；越走越小的脚印；挂满灯的高楼和看得见星星的暗处；踩着石头过河；转一圈回到老地方的北斗；一样样淡掉的边；高台和堵住的水沟；装满金光的山谷；掉了漆的原木，分成六样器具，守着整段木头的圣人；一整块没有裁开的布。没有情节，只画经文说的关系。
// 和第 1 到 27 章同一套说法：照着道做事的人 = 金光点，别人 = 蓝白光点；德 = 金光（第 21、23 章）；被捧起来 = 从上面照下来的一束暖白光（第 3 章）；往哪里看 = 从光点照出去的一小片光（第 17、18 章）；虚线 = 已经没有的、本来的样子（第 14、15 章）；朴 = 没雕过的原木（第 15、19 章）。
// 这一章自己的说法：每一遍都先画「知道」的那一头（高、亮、风光），再画「守住」的这一头（低、暗、没人要）；想裁开的线 = 橙色虚线。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '知道什么是雄强', set: 'birds', dur: 7, p: {} },
  { at: '却守住雌柔', set: 'birds', dur: 7, p: { next: 1 } },
  { at: '做天下的溪谷', set: 'ravine', dur: 7, p: {} },
  { at: '永恒的德（道在万物身上', set: 'ravine', dur: 8, p: { next: 1 } },
  { at: '回到婴儿那样', set: 'cradle', dur: 7, p: {} },
  { at: '知道什么是明亮', set: 'lamps', dur: 6.5, p: {} },
  { at: '却守住暗淡', set: 'lamps', dur: 7, p: { next: 1 } },
  { at: '做天下的榜样', set: 'ford', dur: 8, p: {} },
  { at: '永恒的德就不会出差错', set: 'dipper', dur: 8, p: {} },
  { at: '回到无极', set: 'edge', dur: 8, p: {} },
  { at: '知道什么是荣耀', set: 'glory', dur: 6.5, p: {} },
  { at: '却守住屈辱', set: 'glory', dur: 8, p: { next: 1 } },
  { at: '做天下的山谷', set: 'valley', dur: 7, p: {} },
  { at: '永恒的德才会充足', set: 'valley', dur: 7, p: { next: 1 } },
  { at: '回到朴', set: 'log', dur: 7.5, p: {} },
  { at: '原木一剖开', set: 'tools', dur: 7.5, p: {} },
  { at: '圣人用它', set: 'tools', dur: 7.5, p: { next: 1 } },
  { at: '不去切割', set: 'cloth', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

const LAND = '#111a33', LEAF = '150,206,186', BARK = '196,170,160', CLAY = '226,182,140', WARM = '255,226,158', HOT = '240,150,90', RED = '226,104,88', STRAW = '222,190,120', GRAIN = '214,176,140', GREY = '176,188,220';

const TUFTS = (() => { const q = seeded(2801); return Array.from({ length: 160 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
const TREE = (() => { const q = seeded(2543), limbs = [], leaves = []; const grow = (x, y, t, len, w, d) => { const x1 = x + Math.sin(t) * len, y1 = y - Math.cos(t) * len; limbs.push([x, y, x1, y1, w]); if (d < 3) for (let n = 0; n < 5 - d; n++) { const k = 0.35 + 0.65 * ((n + q()) / (5 - d)); if (d) leaves.push([lerp(x, x1, k) + (q() - 0.5) * 13, lerp(y, y1, k) + (q() - 0.5) * 11, q() * 3, q()]); } if (d === 0) { for (const e of [-0.5, 0.4]) leaves.push([x1 + e * 7, y1 - 1 + e * 4, t + e, q()]); return; } for (const e of [-1, 1]) grow(x1, y1, t + e * (0.34 + q() * 0.3), len * (0.72 + q() * 0.1), w * 0.62, d - 1); }; grow(0, 0, 0.02, 31, 6.5, 4); return { limbs, leaves }; })();
// 山的一边：离中间多远 → 多高。溪谷又陡又窄，山谷又宽又平
const RAVINE = [[0, 236], [20, 234], [34, 212], [46, 178], [62, 160], [76, 118], [98, 96], [116, 50], [128, 62], [150, 104], [176, 92], [214, 66], [250, 98], [310, 78], [370, 110], [440, 84], [520, 104], [640, 90]];
const VALLEY = [[0, 264], [92, 262], [122, 244], [144, 196], [162, 134], [184, 84], [206, 74], [236, 98], [270, 82], [320, 104], [380, 80], [450, 108], [540, 84], [640, 100]];
const height = (pts, d) => { let n = 1; while (n < pts.length - 1 && d > pts[n][0]) n++; const [a, y0] = pts[n - 1], [b, y1] = pts[n]; return lerp(y0, y1, cl((d - a) / (b - a))); };
// 落在山顶上、滑进谷底的金光：[哪一边, 先后, 停在谷底哪里 x, y]
const SPECKS = (() => { const q = seeded(2811); return Array.from({ length: 46 }, (_, n) => [n % 2 ? 1 : -1, (n + q()) / 46, (q() + q() - 1) * 26, 196 + q() * 50, q()]); })();
// 从高处流下来的水：[哪一边, 从多远, 从多高, 中间拐到哪]
const RILLS = [[-1, 106, 92, 70, 152], [1, 112, 84, 74, 144], [-1, 172, 112, 96, 176], [1, 188, 104, 106, 182], [-1, 250, 118, 140, 204], [1, 262, 122, 150, 206]];
const NIGHT = (() => { const q = seeded(2821); return Array.from({ length: 300 }, () => [190 + q() * (R - 190), -110 + q() * 290, 0.5 + q() * q() * 1.7, q() * TAU]); })();
// 北斗七星的真位置（赤经小时、赤纬度），按 1, 2, 3, 4, 5, 6, 7 连成勺子
const DIPPER = [[11.06, 61.75], [11.03, 56.38], [11.9, 53.69], [12.26, 57.03], [12.9, 55.96], [13.4, 54.93], [13.79, 49.31]].map(([ra, dec]) => [(ra / 24) * TAU, (90 - dec) * 2.65]);
const MOTES = (() => { const q = seeded(2831); return Array.from({ length: 130 }, () => [L + q() * (R - L), -60 + q() * 330, 0.6 + q() * 1.3, q() * TAU]); })();
const CROWD = (() => { const q = seeded(2841); return Array.from({ length: 26 }, (_, n) => [n < 12 ? 24 + n * 32 + q() * 12 : L + ((n - 12) / 14) * (R - L) + q() * 40, 204 + q() * 12, q() * TAU]).filter(([x], n) => n < 12 || x < 0 || x > 410); })();
const HOMES = [[122, 206, 0.5, 0], [160, 214, 0.62, 1], [252, 208, 0.52, 2], [288, 214, 0.6, 3]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, shout, spokes } = K;
  const haze = (x, y, r, a, c = GOLD, wide = 1) => { if (a <= 0.01 || r <= 0.5) return; g.save(); g.translate(x, y); g.scale(wide, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c === GOLD ? WARM : c},${cl(0.8 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.34 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const ground = (y, a = 0.8, c = LAND) => { g.fillStyle = c; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const dashed = (f, d = [4, 5], off = 0) => { g.save(); g.setLineDash(d); g.lineDashOffset = off; f(); g.restore(); };
  const man = (x, y, r = 5, a = 1, c = LAMP) => light(x, y, r, c, a);
  const sage = (x, y, r, now, a = 1) => { haze(x, y, r * 5, 0.55 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1); };
  const shape = (pts, f, c, a = 1, w = 1.4) => { path(pts); g.closePath(); fill(f); ink(c, a, w); };
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.rect(-22, -28, 44, 28); fill('#26335a'); ink(PALE, 0.95, 1.3); shape([[-31, -27], [-17, -47], [17, -47], [31, -27]], '#17223f', PALE); for (let n = -5; n <= 5; n++) seg(n * 3.2, -46, n * 5.6, -28, PALE, 0.35, 0.6); for (const [wx, w, h, b] of [[-10, 10, 9, -20], [9, 11, 20, -20]]) { g.beginPath(); g.rect(wx - w / 2, b, w, h); fill(`rgba(255,220,146,${0.2 + 0.65 * lit})`); ink(GOLD, 0.9, 0.9); } });
  const bush = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); seg(0, 0, 0, -26, LEAF, 0.9, 3); for (const [cx, cy, r] of [[-11, -34, 13], [11, -34, 13], [0, -48, 14]]) { ell(cx, cy, r, r * 0.9); fill('#1c3a4a'); ink(LEAF, 0.9, 1.1); g.beginPath(); g.arc(cx, cy, r * 0.6, 0.4, 2.4); ink(LEAF, 0.5, 0.7); } });
  const sides = (y, z = 1.2) => { for (const [x, n] of [[-330, 0], [-210, 1], [-90, 0], [492, 0], [610, 1], [735, 0]]) (n ? house : bush)(x, y, z); };
  const tree = (x, y, z, now) => at(x, y, 0, () => { g.scale(z, z); const w = Math.sin(now * 0.9 + x) * 1.6; for (const [x0, y0, x1, y1, d] of TREE.limbs) seg(x0 + (w * -y0) / 90, y0, x1 + (w * -y1) / 90, y1, BARK, 1, d); for (const [lx, ly, t, o] of TREE.leaves) { ell(lx + (w * -ly) / 90, ly, 6.4, 3.8, t + Math.sin(now + o * 20) * 0.1); fill(`rgba(${LEAF},${0.5 + 0.45 * o})`); } });
  /** 往哪里看：从光点照出去的一小片光 */
  const gaze = (x, y, rot, len, a, c = LAMP, wide = 0.24) => { if (a <= 0.01) return; at(x, y, rot, () => { const q = g.createLinearGradient(0, 0, len, 0); q.addColorStop(0, `rgba(${c},${0.6 * a})`); q.addColorStop(1, `rgba(${c},0)`); path([[4, 0], [len, -len * wide], [len, len * wide]]); g.closePath(); g.fillStyle = q; g.fill(); }); };
  const foot = (x, y, z, rot, a = 1) => at(x, y, rot, () => { for (const [dx, rx, ry] of [[2, 4 * z, 2.1 * z], [-4.6 * z, 2.1 * z, 1.7 * z]]) { ell(dx, 0, rx, ry); fill(`rgba(8,11,26,${a})`); ink(CLAY, 0.85 * a, 0.9); } });
  const spiral = (x, y, r, c, a, w = 1.4, dir = 1) => { g.beginPath(); for (let t = 0; t < 11; t += 0.3) g.lineTo(x + Math.cos(t) * r * (1 - t / 12) * dir, y + Math.sin(t) * r * (1 - t / 12)); ink(c, a, w); };

  /** 公鸡，头朝右，脚在 y=0。crow 叫得多用力 */
  const rooster = (x, y, z, now, crow) => at(x, y, 0, () => {
    g.scale(z, Math.abs(z)); const up = crow * 5, w = Math.sin(now * 2) * 1.5;
    for (const [ex, ey, c] of [[-44, -14, '#2b5a68'], [-55, -26, '#23405f'], [-60, -42, '#2f6d74'], [-56, -60, '#29507a'], [-44, -74, '#3a7f82']]) { g.beginPath(); g.moveTo(-14, -30); g.bezierCurveTo(-24, -58 + ey * 0.25, ex + 4, ey - 26, ex + w, ey); g.bezierCurveTo(ex + 12, ey - 12, -26, -44 + ey * 0.1, -12, -42); g.closePath(); fill(c); ink(LEAF, 0.95, 1.2); }
    for (const [a, b] of [[-3, -5], [7, 7]]) { seg(a, -20, b, -1, WARM, 1, 2.4); for (const d of [-6, 1, 7]) seg(b, -1, b + d, 1, WARM, 1, 1.7); }
    const hx = 20, hy = -70 - up;
    g.beginPath(); g.moveTo(hx - 5, hy - 5); g.quadraticCurveTo(hx + 3, hy - 9, hx + 7, hy - 1); g.quadraticCurveTo(hx + 8, hy + 6, hx + 5, hy + 11); g.bezierCurveTo(33, -48, 32, -26, 12, -19); g.bezierCurveTo(-4, -14, -20, -20, -24, -38); g.bezierCurveTo(-14, -34, -2, -40, 3, -52); g.bezierCurveTo(7, -60, 9, hy + 2, hx - 5, hy - 5); g.closePath(); fill('#7c4a44'); ink(CLAY, 1, 1.6);
    for (let n = 0; n < 7; n++) { const nx = 8 + n * 3.4; g.beginPath(); g.moveTo(13 + n * 1.6, hy + 9); g.quadraticCurveTo(nx, -56, nx - 3, -42 + (n % 2) * 4); ink(WARM, 0.85, 1.3); } // 脖子上一圈长羽毛
    g.beginPath(); g.moveTo(12, -38); g.bezierCurveTo(4, -48, -12, -42, -22, -30); g.bezierCurveTo(-10, -20, 8, -22, 12, -38); g.closePath(); fill('#5a3440'); ink(CLAY, 1, 1.2); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(7 - n * 4, -37 + n); g.quadraticCurveTo(-4 - n * 3, -30 + n, -16 - n, -29 + n * 0.6); ink(CLAY, 0.7, 0.8); }
    g.beginPath(); g.moveTo(hx - 6, hy - 3); for (const [cx, cy] of [[-7, -13], [-3, -8], [0, -16], [3, -9], [7, -13], [7, -3]]) g.lineTo(hx + cx, hy + cy); g.closePath(); fill(`rgb(${RED})`); ell(hx + 8, hy + 9, 2.8, 5); fill(`rgb(${RED})`);
    const o = 3.5 * crow; shape([[hx + 6, hy - 3], [hx + 17, hy - 5 - o], [hx + 7, hy + 1]], '#e8c46c', WARM, 1, 0.8); shape([[hx + 6, hy + 2], [hx + 15, hy + 1 + o], [hx + 6, hy + 5]], '#c79a4c', WARM, 1, 0.8);
    ell(hx + 2, hy - 2, 1.6, 1.6); fill('#10131f');
  });
  /** 伏在窝里的母鸡，头朝右，窝底在 y=0。warm 蛋有多暖 */
  const hen = (x, y, z, now, warm) => at(x, y, 0, () => {
    g.scale(z, z); const b = Math.sin(now * 1.4) * 0.8; ell(0, 0, 54, 7); fill('rgba(4,8,20,0.55)');
    ell(0, -14, 48, 11); fill('#4a3b2c'); ink(STRAW, 0.9, 1.3);
    g.beginPath(); g.moveTo(20, -58 - b); g.quadraticCurveTo(29, -61 - b, 32, -53 - b); g.quadraticCurveTo(32, -46, 29, -42); g.bezierCurveTo(40, -28, 34, -8, 12, -8); g.lineTo(-18, -8); g.bezierCurveTo(-34, -10, -38, -28, -46, -46); g.bezierCurveTo(-32, -44, -20, -40 - b, -6, -40 - b); g.bezierCurveTo(6, -40, 12, -56, 20, -58 - b); g.closePath(); fill('#6d5560'); ink('240,214,200', 1, 1.6);
    g.beginPath(); g.moveTo(12, -31); g.bezierCurveTo(-2, -38, -20, -34, -30, -24); g.bezierCurveTo(-16, -12, 6, -14, 12, -31); g.closePath(); fill('#59454f'); ink('240,214,200', 0.9, 1.1); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(6 - n * 5, -30 + n); g.quadraticCurveTo(-6 - n * 4, -22, -20 - n * 2, -23 + n); ink('240,214,200', 0.55, 0.8); }
    g.beginPath(); g.moveTo(20, -58 - b); for (const [cx, cy] of [[20, -63], [23, -60], [26, -64], [28, -58]]) g.lineTo(cx, cy - b); g.closePath(); fill(`rgb(${RED})`); shape([[31, -54 - b], [39, -51 - b], [31, -48 - b]], '#e8c46c', WARM, 1, 0.8); ell(26, -53 - b, 1.5, 1.5); fill('#10131f');
    haze(0, -12, 60, 0.75 * warm, GOLD, 1.1); for (const ex of [-22, -2, 18]) { ell(ex, -11, 8.6, 6.6, 0.1); fill('#f3e6cc'); ink(WARM, 1, 1.1); }
    g.beginPath(); g.moveTo(-50, -14); g.quadraticCurveTo(-44, 0, -26, 1); g.lineTo(26, 1); g.quadraticCurveTo(44, 0, 50, -14); g.quadraticCurveTo(0, -1, -50, -14); g.closePath(); fill('#5b482f'); ink(STRAW, 1, 1.3);
    for (let n = 0; n < 15; n++) { const sx = -46 + n * 6.4; g.beginPath(); g.moveTo(sx, -10 + 7 * (1 - (sx / 50) ** 2)); g.quadraticCurveTo(sx + 7, -3, sx + (n % 2 ? 13 : 5), 1 - (n % 3) * 2); ink(STRAW, 0.75, 1); } for (const [a, c] of [[-50, -9], [-47, -5], [50, 9], [47, 5]]) seg(a, -13, a + c, -19 + Math.abs(c) * 0.5, STRAW, 0.9, 1.1);
  });
  /** 山：照着高低表画一边。e 哪一边 */
  const wall = (pts, e, c, lift = 0) => {
    const P = pts.map(([d, y]) => [200 + e * d, y + lift]); const ridge = () => { g.beginPath(); g.moveTo(...P[0]); for (let n = 1; n < P.length; n++) g.lineTo(...P[n]); };
    g.lineJoin = 'round'; ridge(); g.lineTo(200 + e * 640, 500); g.lineTo(200, 500); g.closePath(); fill(c); g.save(); g.clip();
    for (let n = 1; n < 46; n++) { const d = 14 * n, y0 = height(pts, d) + lift; path([[200 + e * d, y0 + 4], [200 + e * (d - 7), y0 + 24], [200 + e * (d - 6), y0 + 44], [200 + e * (d - 20), y0 + 72 + (n % 3) * 14]]); ink(PALE, 0.24, 0.8); } g.restore(); ridge(); ink(LAMP, 0.95, 1.6);
  };
  /** 篮子里的婴儿：一点小光，盖着软布 */
  const basket = (x, y, z, now, glow) => at(x, y, Math.sin(now * 1.1) * 0.03, () => {
    g.scale(z, z); const b = 0.5 + 0.5 * Math.sin(now * 1.5); ell(0, 2, 104, 9); fill('rgba(4,8,20,0.55)'); ell(0, -76, 104, 21); fill('#0d1529'); ink(CLAY, 0.9, 1.8);
    g.beginPath(); g.moveTo(-90, -74); g.bezierCurveTo(-66, -104, -34, -98, -8, -96); g.bezierCurveTo(32, -94, 66, -98, 90, -74); g.quadraticCurveTo(0, -46, -90, -74); fill('#2b3b63'); ink(LAMP, 0.9, 1.4);
    haze(-30, -98, 74 + 12 * b, glow); light(-30, -100, 10 + b, GOLD, glow);
    const h = 4 + 9 * b; g.beginPath(); g.moveTo(-22, -80); g.bezierCurveTo(-8, -98 - h, 40, -102 - h, 94, -76); g.quadraticCurveTo(40, -52, -30, -60); g.quadraticCurveTo(-30, -72, -22, -80); fill('#38507f'); ink(LAMP, 1, 1.6);
    const bowl = () => { g.beginPath(); g.moveTo(-104, -76); g.quadraticCurveTo(-94, -6, -52, -4); g.lineTo(52, -4); g.quadraticCurveTo(94, -6, 104, -76); g.quadraticCurveTo(0, -46, -104, -76); g.closePath(); }; bowl(); fill('#4a382e'); g.save(); bowl(); g.clip(); for (let r = 0; r < 9; r++) for (let n = 0; n < 24; n++) { const bx = -108 + n * 9.4 + (r % 2) * 4.7, by = -74 + r * 8.4 + 14 * (1 - (bx / 104) ** 2); g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + 3.6, by - 3.4, bx + 7.4, by); ink(CLAY, 0.7, 1.3); } g.restore(); bowl(); ink(CLAY, 1, 2);
  });

  /** 一段原木，中心在原点，长 200，粗 96。a 浓淡 */
  const logBody = (r = 48) => { g.beginPath(); g.moveTo(-94, -r); g.lineTo(94, -r); g.lineTo(94, r); g.lineTo(-94, r); g.ellipse(-94, 0, 19, r, 0, Math.PI / 2, Math.PI * 1.5); g.closePath(); };
  const logRim = (r = 48) => { g.beginPath(); g.moveTo(94, r); g.lineTo(-94, r); g.ellipse(-94, 0, 19, r, 0, Math.PI / 2, Math.PI * 1.5); g.lineTo(94, -r); };
  const logEnd = (c = '#a2806a') => { ell(94, 0, 23, 48); fill(c); ink('250,224,186', 1, 1.8); for (let n = 1; n < 8; n++) { ell(94 + n * 0.3, n * 0.4, 23 * (1 - n / 8), 48 * (1 - n / 8)); ink('90,62,48', 0.75, 1); } };
  const wood = () => { logBody(); { const q = g.createLinearGradient(0, -48, 0, 48); q.addColorStop(0, '#8a6b57'); q.addColorStop(1, '#3b2d30'); g.fillStyle = q; g.fill(); } g.save(); g.clip(); for (let n = 0; n < 15; n++) { const u = -1 + (n + 0.5) / 7.5, yy = Math.sin(u * 1.5) * 48, pts = []; for (let x = -114; x <= 94; x += 6) pts.push([x, yy + Math.sin(x * 0.07 + n * 2.1) * 2.2 + Math.sin(x * 0.19 + n) * 0.9]); path(pts); ink(GRAIN, n % 3 ? 0.4 : 0.65, 0.9); } for (const [kx, ky] of [[-46, -14], [36, 18]]) for (let n = 1; n < 5; n++) { ell(kx, ky, n * 4.6, n * 2.7, 0.1); if (n === 1) fill('#2a2024'); ink(GRAIN, 0.8, 0.9); } g.restore(); logBody(); ink(GRAIN, 1, 1.8); logEnd(); };
  const logLine = (a, c = LAMP) => { if (a <= 0.01) return; dashed(() => { logRim(); ink(c, a, 2); ell(94, 0, 23, 48); ink(c, a, 2); }, [6, 5]); };
  // 六样器具，中心都在原点，大约 60 宽
  const W0 = '#6d5348';
  const TOOLS = [
    () => { g.beginPath(); g.moveTo(-30, -12); g.quadraticCurveTo(-24, 20, -10, 20); g.lineTo(10, 20); g.quadraticCurveTo(24, 20, 30, -12); g.closePath(); fill(W0); ink(GRAIN, 1, 1.8); ell(0, -12, 30, 8); fill('#2a2024'); ink(GRAIN, 1, 1.8); for (const y of [2, 10]) { g.beginPath(); g.ellipse(0, y - 6, 27 - y * 0.7, 7, 0, 0.3, Math.PI - 0.3); ink(GRAIN, 0.5, 0.9); } }, // 碗
    () => { seg(-4, -8, 32, -26, '58,40,40', 1, 9); seg(-4, -8, 32, -26, GRAIN, 1, 6.4); seg(-4, -8, 31, -25.5, '109,83,72', 1, 3.6); g.beginPath(); g.moveTo(-34, -2); g.bezierCurveTo(-32, 26, 4, 26, 6, -2); g.closePath(); fill(W0); ink(GRAIN, 1, 1.8); ell(-14, -2, 20, 7); fill('#2a2024'); ink(GRAIN, 1, 1.8); }, // 勺子
    () => { g.beginPath(); g.moveTo(-21, -10); g.bezierCurveTo(-19, -40, 19, -40, 21, -10); ink(GRAIN, 1, 2.4); g.beginPath(); g.moveTo(-23, -10); g.lineTo(-18, 24); g.quadraticCurveTo(0, 30, 18, 24); g.lineTo(23, -10); g.closePath(); fill(W0); ink(GRAIN, 1, 1.8); for (let n = -2; n <= 2; n++) seg(n * 8, -4, n * 6.4, 26, GRAIN, 0.55, 1); for (const y of [2, 17]) { g.beginPath(); g.moveTo(-22 + y * 0.12, y - 2); g.quadraticCurveTo(0, y + 6, 22 - y * 0.12, y - 2); ink(WARM, 0.9, 1.8); } ell(0, -10, 23, 6.5); fill('#2a2024'); ink(GRAIN, 1, 1.8); }, // 水桶
    () => { for (const [a, b] of [[-22, -27], [22, 27], [-10, -13], [10, 13]]) seg(a, -8, b, Math.abs(a) > 15 ? 26 : 18, GRAIN, 1, 5); for (const [a, b] of [[-22, -27], [22, 27], [-10, -13], [10, 13]]) seg(a, -8, b, Math.abs(a) > 15 ? 25 : 17, '109,83,72', 1, 2.6); path([[-34, -8], [-22, -20], [24, -20], [34, -8]]); g.closePath(); fill('#836556'); ink(GRAIN, 1, 1.8); g.beginPath(); g.rect(-34, -8, 68, 6); fill(W0); ink(GRAIN, 1, 1.6); seg(-20, -14, 18, -14, GRAIN, 0.6, 0.9); }, // 凳子
    () => { g.beginPath(); g.rect(-30, -8, 60, 32); fill(W0); ink(GRAIN, 1, 1.8); path([[-33, -8], [-25, -23], [25, -23], [33, -8]]); g.closePath(); fill('#836556'); ink(GRAIN, 1, 1.8); for (const y of [3, 13]) seg(-29, y, 29, y, GRAIN, 0.5, 0.9); for (const x of [-20, 20]) seg(x, -8, x, 24, GRAIN, 0.8, 1.4); g.beginPath(); g.rect(-5, -11, 10, 11); fill('#3a2c30'); ink(WARM, 1, 1.4); }, // 箱子
    () => { ell(0, 0, 27, 27); fill('rgba(12,18,38,0.8)'); spokes(0, 0, 27, 0.2, GRAIN, 1); ring(0, 0, 21, GRAIN, 0.9, 1.3); ell(0, 0, 6, 6); fill(W0); ink(GRAIN, 1, 1.6); }, // 车轮
  ];
  const SPOT = [[72, 70], [200, 48], [328, 70], [72, 212], [200, 232], [328, 212]];

  return {
    // 公鸡在高石头上叫，金光点抬头看；next：他下到草窝旁边，陪着暖蛋的母鸡
    birds({ s, now, B, half }) {
      const k = B.p.next, t = k ? s : 0, H = 168; sky(0.95); hills(H, L, R, 0.9); ground(H); tufts(H + 10, 284, half); sides(206, 1.3);
      // 高石头
      shape([[236, 246], [244, 196], [262, 172], [266, 138], [290, 124], [326, 126], [344, 142], [352, 186], [368, 214], [376, 246]], '#223056', LAMP, 0.95, 1.6); for (const q of [[[266, 138], [292, 146], [344, 142]], [[292, 146], [286, 186], [296, 244]], [[262, 172], [286, 186], [352, 186]], [[318, 190], [322, 244]]]) { path(q); ink(PALE, 0.45, 0.9); }
      const beat = Math.max(0, Math.sin(s * 1.9 - 0.4)), crow = k ? 0.25 : Math.max(beat, ramp(s, 6, 7) * 0.9) * ramp(s, 1.4, 2.2); if (!k) for (let n = 0; n < 4; n++) { const u = (now * 0.42 + n / 4) % 1; g.beginPath(); g.arc(270, 42, 10 + u * 70, Math.PI * 0.78, Math.PI * 1.32); ink(WARM, 0.95 * Math.sin(Math.PI * u) * ramp(s, 1.8, 2.8), 1.8); }
      rooster(302, 126, -1.05, now, crow);
      const m = ramp(t, 0.5, 3.4); hen(96, 246, 1.12, now, k ? 0.35 + 0.65 * ramp(t, 3, 5.4) : 0.3);
      const come = k ? 1 : ramp(s, 0.2, 2.8), x = lerp(lerp(150, 206, come), 166, m), y = lerp(lerp(262, 206, come), 238, m); gaze(x, y, lerp(-1.03, -2.75, ramp(t, 2, 3.8)), lerp(96, 44, m), k ? 1 : ramp(s, 2.6, 4), GOLD, 0.2); sage(x, y, 8.5, now);
    },
    // 高处的水都流到谷底；next：金光落在山顶上停不住，滑到谷底留下来
    ravine({ s, now, B, half }) {
      const k = B.p.next, a = k ? 99 : s, t = k ? s : 0; sky(1); hills(120, L, R, 0.7); haze(200, 214, 120, 0.3 + 0.5 * ramp(t, 2.6, 7), GOLD, 0.9);
      for (const e of [-1, 1]) wall(RAVINE, e, '#1a2749');
      const brook = (v) => Array.from({ length: 16 }, (_, n) => { const u = n / 15; return [200 + Math.sin(u * 5) * 4 * u + v * lerp(6, 46, u * u), 226 + u * 90]; }); path([...brook(-1), ...brook(1).reverse()]); g.closePath(); fill('#345c96'); for (const v of [-1, -0.5, 0, 0.5, 1]) { path(brook(v)); ink(LAMP, Math.abs(v) === 1 ? 0.95 : 0.5, Math.abs(v) === 1 ? 1.5 : 0.9); }
      RILLS.forEach(([e, d, y, d1, y1], n) => { const q = ramp(a, 0.3 + n * 0.45, 3 + n * 0.5); if (q < 0.01) return; const pts = []; for (let u = 0; u <= q + 0.001; u += 0.04) { const v = 1 - u, X = v * v * d + 2 * v * u * d1 + u * u * 6, Y = v * v * y + 2 * v * u * (y1 + 12) + u * u * 238; pts.push([200 + e * X + Math.sin(u * 16 + n) * 2.6, Y]); } if (pts.length < 2) return; path(pts); ink('70,120,186', 0.95, 5); path(pts); ink(LAMP, 0.55, 1); dashed(() => { path(pts); ink('240,247,255', 1, 2); }, [9, 10], -now * 34); const [hx, hy] = pts.at(-1); if (q < 0.99) { ell(hx, hy, 2.6, 2.6); fill(`rgba(${LAMP},1)`); } });
      if (k) for (const [e, o, x, y, r] of SPECKS) { const u = cl((t - o * 4.4) / 3.2); if (u <= 0) continue; let px, py; if (u < 0.3) { px = 200 + e * (116 + (r - 0.5) * 150 * (1 - u / 0.3) ** 1.3); py = lerp(-30, 46, u / 0.3); } else { const v = ease((u - 0.3) / 0.7), d = lerp(116, Math.abs(x), v); px = 200 + e * d; py = Math.min(y, height(RAVINE, d) - 4); if (v > 0.9) { px = lerp(px, 200 + x, (v - 0.9) * 10); py = lerp(py, y + Math.sin(now * 1.2 + r * 9) * 2, (v - 0.9) * 10); } } light(px, py, 2.1 + r * 1.2, GOLD, 0.95); }
      sage(200, 222, 9, now);
    },
    // 脚印越走越小，走到竹篮旁边
    cradle({ s, now, half }) {
      const H = 128; sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 10, 284, half, 0.3); sides(170, 1.3);
      const way = (u) => [lerp(376, 180, u), 236 - Math.sin(u * 2.6) * 22 - u * 6], N = 15, k = ramp(s, 0.3, 4.6), done = ramp(s, 4.5, 6);
      for (let n = 0; n < N; n++) { const u = (n + 0.3) / N; if (u > k) break; const [x, y] = way(u), z = lerp(2.5, 0.7, u); foot(x, y + (n % 2 ? 4 : -4) * z * 0.9, z, Math.PI + 0.15); }
      const [x, y] = way(k); basket(112, 226, 0.62, now, done); if (done < 0.99) { const h = Math.sin(done * Math.PI) * 34, r = lerp(12, 6, k); haze(lerp(x, 93, done), lerp(y - 10, 163, done) - h, r * 5, 0.5); light(lerp(x, 93, done), lerp(y - 10, 163, done) - h, r, GOLD, 1); }
    },
    // 左边高楼挂满灯，右边是暗的山坡；next：金光点走到暗处，光收小了
    lamps({ s, now, B, half }) {
      const k = B.p.next, a = k ? 99 : s, t = k ? s : 0, H = 196, dark = k ? ramp(t, 0.4, 3) : 0, on = ramp(a, 0.2, 2.4); sky(0.2);
      for (const [x, y, r, o] of NIGHT) if (Math.abs(x - 200) < half + 10) { const q = cl((x - 196) / 70) * lerp(0.45, 1, dark) * (0.75 + 0.25 * Math.sin(now * 1.4 + o)); ell(x, y, r, r); fill(`rgba(232,240,255,${q})`); if (r > 1.5) { seg(x - r * 4, y, x + r * 4, y, LAMP, q * 0.6, 0.6); seg(x, y - r * 4, x, y + r * 4, LAMP, q * 0.6, 0.6); } }
      { const q = g.createRadialGradient(90, 120, 20, 90, 120, 210); q.addColorStop(0, `rgba(255,206,130,${0.5 * on})`); q.addColorStop(0.6, `rgba(214,150,90,${0.2 * on})`); q.addColorStop(1, 'rgba(214,150,90,0)'); g.fillStyle = q; g.fillRect(L, -100, R - L, 420); }
      ground(H, 0.5); tufts(H + 8, 288, half, 0.3); g.beginPath(); g.moveTo(206, H); g.bezierCurveTo(250, 176, 300, 168, 350, 172); g.bezierCurveTo(480, 178, 640, 160, R, 172); g.lineTo(R, H + 1); g.lineTo(206, H + 1); g.closePath(); fill('#0b1226'); { const q = g.createLinearGradient(150, 0, 320, 0); q.addColorStop(0, 'rgba(11,18,38,0)'); q.addColorStop(1, 'rgba(11,18,38,1)'); g.fillStyle = q; g.fillRect(150, H, R - 150, 400); } g.beginPath(); g.moveTo(206, H); g.bezierCurveTo(250, 176, 300, 168, 350, 172); g.bezierCurveTo(480, 178, 640, 160, R, 172); ink(PALE, 0.7, 1.3);
      for (const [bx, z] of [[90, 1], [-90, 0.8], [-230, 0.95], [-360, 0.8]]) if (Math.abs(bx - 200) < half + 80) at(bx, H + 6, 0, () => { g.scale(z, z); for (let f = 0; f < 3; f++) { const w = 104 - f * 22, y = -f * 48; g.beginPath(); g.rect(-w / 2, y - 34, w, 34); fill('#4a3444'); ink(CLAY, 1, 1.4); for (let n = 0; n < 4 - f; n++) { const wx = -w / 2 + ((n + 0.5) * w) / (4 - f); g.beginPath(); g.rect(wx - 6, y - 26, 12, 18); fill(`rgba(255,220,146,${0.15 + 0.8 * on})`); ink(GOLD, 0.9, 0.9); } path([[-w / 2 - 17, y - 32], [-w / 2 + 4, y - 48], [w / 2 - 4, y - 48], [w / 2 + 17, y - 32]]); g.closePath(); fill('#2b2342'); ink(CLAY, 1, 1.5); for (let n = 0; n < 6 - f; n++) { const lx = -w / 2 - 12 + (n * (w + 24)) / (5 - f), q = ramp(a, 0.2 + n * 0.12 + f * 0.4, 1 + n * 0.12 + f * 0.4); seg(lx, y - 32, lx, y - 27, CLAY, 1, 1); haze(lx, y - 21, 17, 0.9 * q); ell(lx, y - 21, 4.6, 5.8); fill(`rgba(255,${Math.round(lerp(120, 196, q))},110,${0.4 + 0.6 * q})`); ink(RED, 1, 1.1); } } });
      [[22, 226], [44, 214], [66, 230], [118, 214], [140, 230], [84, 246], [8, 244], [122, 246], [-60, 230], [-130, 224], [-210, 234], [-300, 226], [-370, 236]].forEach(([x, y], n) => { const q = ramp(a, 0.4 + (n % 8) * 0.25, 2.6 + (n % 8) * 0.25); man(lerp(x < 90 ? x - 160 : x + 200, x, q) + Math.sin(now * 2 + n * 2) * 2, y - Math.abs(Math.sin(now * 2.6 + n)) * 3, 5.6); });
      const m = ramp(t, 0.6, 4.2), x = lerp(92, 296, m), y = lerp(222, 190, ease(m)) - Math.sin(m * Math.PI) * -14; sage(x, y, lerp(9, 6.4, m), now, lerp(1, 0.55, m)); if (k) gaze(x, y, -1.2, 80, ramp(t, 4.4, 6), GOLD, 0.3);
    },
    // 夜里踩着石头过河：他先走，后面的人跟着他踩过的石头走
    ford({ s, now, half }) {
      const H = 96, bank = (y, e) => 200 + e * lerp(66, 152, (y - H) / 170); sky(0.8); hills(H, L, R, 0.8); ground(H, 0.9, '#15203e'); tufts(H + 10, 284, half, 0.4); sides(152, 1.2);
      path([[bank(H, -1), H], [bank(H, 1), H], [bank(330, 1), 330], [bank(330, -1), 330]]); g.closePath(); fill('#1d4276'); seg(bank(H, -1), H, bank(330, -1), 330, LAMP, 0.95, 1.7); seg(bank(H, 1), H, bank(330, 1), 330, LAMP, 0.95, 1.7);
      for (let n = 0; n < 34; n++) { const u = (n / 34 + now * 0.035) % 1, y = H + 6 + u * u * 200, w = lerp(7, 20, u), x = lerp(bank(y, -1) + w + 4, bank(y, 1) - w - 4, (n * 0.618) % 1); g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w / 2, y - 3, x, y); g.quadraticCurveTo(x + w / 2, y + 3, x + w, y); ink(LAMP, 0.42 * Math.sin(Math.PI * u), 1); }
      const N = 7, stone = (n) => [104 + n * 32, 194 + [0, -9, 4, -7, 6, -5, 2][n]], pos = (u) => { const spot = (n) => (n < 0 ? [72 + (n + 1) * 26, 198] : n >= N ? [326 + (n - N) * 22, 192 - (n - N) * 4] : [stone(n)[0], stone(n)[1] - 9]), f = Math.floor(u), q = ease(cl((u - f) * 1.7)), [x0, y0] = spot(f), [x1, y1] = spot(f + 1); return [lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(q * Math.PI) * 11]; };
      const lead = Math.min(9, -1 + Math.max(0, s - 0.3) / 0.4); for (let n = 0; n < N; n++) { const [x, y] = stone(n), hit = cl((lead - n) * 2); ell(x, y + 5, 16, 6.5); fill('#0e1c3a'); ell(x, y, 14.5, 6.5); fill('#4a5880'); ink(LAMP, 1, 1.3); if (hit > 0) { haze(x, y, 20, 0.6 * hit, GOLD, 1.1); ell(x, y, 14.5, 6.5); ink(GOLD, hit, 1.8); } }
      for (let n = 6; n >= 1; n--) { const u = -n * 0.9 + Math.max(0, s - 0.3 - n * 0.4) / 0.6, v = Math.min(u, 9.7 - n * 0.9), w = v < -1 ? null : pos(v); if (w) man(...w, 5.8); else man(72 - (-1 - v) * 24, 198 + (n % 2) * 6, 5.8); }
      sage(...pos(lead), 8.4, now);
    },
    // 北斗绕着中间那颗星转一圈，回到虚线画的老地方
    dipper({ s, now, half }) {
      const X = 200, Y = 124, a = ease(cl((s - 0.7) / 6.2)) * TAU, star = ([t, r], q = 0) => [X + Math.cos(t + q + 4.2) * r, Y - Math.sin(t + q + 4.2) * r], ORDER = [0, 1, 2, 3, 0], H = 236; sky(1); hills(H, L, R, 0.8); ground(H); tufts(H + 6, 290, half, 0.3);
      for (const [, r] of DIPPER) ring(X, Y, r, PALE, 0.13, 0.7);
      if (a > 0.02) for (const [t, r] of DIPPER) { const len = Math.min(a, 1.1) * (1 - ramp(s, 6.4, 7.8) * 0.75); for (let n = 0; n < 8; n++) { g.beginPath(); g.arc(X, Y, r, -(t + 4.2 + a) + (n * len) / 8, -(t + 4.2 + a) + ((n + 1) * len) / 8); ink(GOLD, 0.6 * (1 - n / 8), 1.5); } }
      dashed(() => { path(ORDER.map((n) => star(DIPPER[n]))); ink(LAMP, 0.9, 1.5); path([3, 4, 5, 6].map((n) => star(DIPPER[n]))); ink(LAMP, 0.9, 1.5); for (const d of DIPPER) ring(...star(d), 8, LAMP, 1, 1.5); }, [4, 4]);
      path(ORDER.map((n) => star(DIPPER[n], a))); ink(GOLD, 1, 1.8); path([3, 4, 5, 6].map((n) => star(DIPPER[n], a))); ink(GOLD, 1, 1.8); for (const d of DIPPER) light(...star(d, a), 4.4, GOLD, 1);
      light(X, Y, 3.4, LAMP, 1); for (const [dx, dy] of [[11, 0], [0, 11]]) seg(X - dx, Y - dy, X + dx, Y + dy, LAMP, 0.8, 0.8);
      house(66, 250, 0.8); house(334, 250, 0.8); sides(256, 1); sage(200, 246, 7.5, now); gaze(200, 246, -Math.PI / 2, 60, 0.8, GOLD, 0.3);
    },
    // 院墙、田里的格子、天和地的分界，一样一样淡掉，只剩没有边的光
    edge({ s, now, half }) {
      const H = 122, w = 1 - ramp(s, 1, 2.8), f = 1 - ramp(s, 2.6, 4.6), e = 1 - ramp(s, 4.4, 6.4), all = ramp(s, 3.6, 7.4); sky(1 - 0.6 * all); if (e > 0) { g.save(); g.globalAlpha = e; hills(H, L, R, 0.9); ground(H, 1); g.restore(); }
      if (f > 0) { g.save(); g.globalAlpha = f; for (let n = -14; n <= 14; n++) seg(200 + n * 26, H, 200 + n * 96, 330, LEAF, 0.7, 1.3); for (const y of [134, 150, 172, 202, 242, 292]) seg(L, y, R, y, LEAF, 0.7, 1.3); g.restore(); }
      if (w > 0) { g.save(); g.globalAlpha = w; for (const [x, y, z] of [[156, 178, 1], [246, 178, 0.9]]) house(x, y, z); const back = [[118, 150], [282, 150]], front = [[84, 236], [316, 236]]; for (const [p, q, h] of [[back[0], back[1], 9], [back[0], front[0], 0], [back[1], front[1], 0], [front[0], [172, 236], 22], [[228, 236], front[1], 22]]) { if (h) { g.beginPath(); g.rect(p[0], p[1] - h, q[0] - p[0], h); fill('#33406c'); ink(LAMP, 1, 1.5); for (let x = p[0] + 10; x < q[0]; x += 14) seg(x, p[1] - h, x, p[1], LAMP, 0.4, 0.8); seg(p[0], p[1] - h / 2, q[0], p[1] - h / 2, LAMP, 0.4, 0.8); } else shape([[p[0], p[1] - 9], [q[0], q[1] - 22], q, p], '#2a3660', LAMP, 1, 1.5); } g.restore(); }
      if (all > 0) { const q = g.createLinearGradient(0, -60, 0, 320); q.addColorStop(0, `rgba(66,62,86,${0.8 * all})`); q.addColorStop(0.5, `rgba(140,116,92,${0.85 * all})`); q.addColorStop(1, `rgba(66,62,86,${0.8 * all})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); haze(200, 150, 330, 0.6 * all, GOLD, 1.6);
        for (const [x, y, r, o] of MOTES) if (Math.abs(x - 200) < half + 20) { ell(x + Math.sin(now * 0.3 + o) * 9, y + Math.cos(now * 0.25 + o * 2) * 7, r, r); fill(`rgba(255,240,200,${all * (0.45 + 0.35 * Math.sin(now + o))})`); } }
      sage(200, 206 - 50 * ramp(s, 4, 7), 8, now);
    },
    // 高台上的一束光；next：他走下来，挖通堵着烂泥的水沟，别人背过身去
    glory({ s, now, B, half }) {
      const k = B.p.next, a = k ? 99 : s, t = k ? s : 0, H = 152, X = 200; sky(0.7); hills(H, L, R, 0.8); ground(H); tufts(H + 8, 216, half, 0.3); sides(186, 1.3);
      const lit = ramp(a, 2.4, 4) * lerp(1, 0.3, ramp(t, 1, 3)); { const q = g.createLinearGradient(0, -60, 0, 120); q.addColorStop(0, `rgba(255,244,214,${0.1 * lit})`); q.addColorStop(1, `rgba(255,236,190,${0.62 * lit})`); path([[X - 16, -80], [X + 16, -80], [X + 58, 116], [X - 58, 116]]); g.closePath(); g.fillStyle = q; g.fill(); }
      for (let n = 0; n < 4; n++) { const w = 78 + (3 - n) * 28, y = 186 - n * 18; g.beginPath(); g.rect(X - w / 2 - 12, y - 18, w + 24, 18); fill('#3c3258'); ink(CLAY, 1, 1.5); for (let x = X - w / 2; x < X + w / 2 + 10; x += 16) seg(x + (n % 2) * 8 - 8, y - 18, x + (n % 2) * 8 - 8, y, CLAY, 0.28, 0.8); }
      for (let n = 0; n < 12; n++) seg(X - 17, 116 + n * 6, X + 17, 116 + n * 6, WARM, 0.8, 1.3); for (const e of [-1, 1]) { seg(X + e * 17, 114, X + e * 17, 186, CLAY, 1, 1.6); seg(X + e * 46, 114, X + e * 46, 62, CLAY, 1, 2.2); g.beginPath(); g.moveTo(X + e * 46, 63); g.quadraticCurveTo(X + e * 60, 58 + Math.sin(now * 2) * 3, X + e * 76, 66 + Math.sin(now * 2 + 1) * 3); g.lineTo(X + e * 74, 86 + Math.sin(now * 2 + 1) * 3); g.quadraticCurveTo(X + e * 60, 78, X + e * 46, 84); g.closePath(); fill('#8e3f4c'); ink(RED, 1, 1.4); }
      // 水沟：左边的水被烂泥堵住；挖通以后一直流到右边
      const cut = ramp(t, 3.4, 6.6), flow = ramp(t, 6, 7.8), y0 = 234, y1 = 256; g.beginPath(); g.rect(L, y0, R - L, y1 - y0); fill('#241d2c'); for (const [xa, xb, q] of [[L, 176, 1], [176, lerp(176, R, flow), flow > 0.01 ? 1 : 0]]) if (q) { g.beginPath(); g.rect(xa, y0 + 4, xb - xa, y1 - y0 - 4); fill('#2f629f'); for (const y of [y0 + 5, y0 + 11, y0 + 17]) dashed(() => seg(xa, y, xb, y, LAMP, 0.8, 1.2), [16, 9], k && flow > 0.5 ? -now * 26 : 0); }
      seg(L, y0, R, y0, CLAY, 1, 1.6); seg(L, y1, R, y1, CLAY, 1, 1.6);
      for (let n = 0; n < 26; n++) { const mx = 178 + (n % 9) * 11 + (n % 2) * 4, my = y0 + 2 + Math.floor(n / 9) * 7, q = cl((cut * 1.25 - (n / 26)) * 5), bx = 274 + (n % 13) * 7.6 + (n > 12 ? 4 : 0), by = 231 - Math.floor(n / 13) * 5; if (k || a) { ell(lerp(mx, bx, q), lerp(my, by, q) - Math.sin(q * Math.PI) * 26, 9, 5.6); fill('#6d5140'); ink(CLAY, 0.85, 1); } }
      const away = ramp(t, 1.8, 3.4), up = (x, y) => Math.atan2(100 - y, X - x);
      CROWD.forEach(([x, y, o], n) => { if (Math.abs(x - 200) > half + 20) return; const side = x < 200 ? -1 : 1, px = x + (Math.abs(x - 200) < 60 ? side * 30 : 0) + side * 14 * away, py = y - 8 + Math.sin(now * 1.8 + o) * 1.4, r = up(px, py); gaze(px, py, k ? lerp(r, r < -Math.PI / 2 ? -0.42 : -2.72, away) : r, 40, ramp(a, 3, 4.4) * 0.95, LAMP, 0.26); man(px, py, 5.6); });
      const down = ramp(t, 0.4, 3), dig = cut > 0.01 && cut < 0.99 ? Math.sin(now * 7) * 3 : 0, sy = lerp(lerp(206, 100, ramp(a, 0.3, 3)), 224, down); sage(X + lerp(0, 32, ramp(t, 2.4, 3.6)) + dig, sy + dig * 0.5, 9, now);
      if (k && down > 0.95) { const sx = X + 48 + dig; seg(sx - 4, 216 + dig, sx + 9, 240 + dig, CLAY, 1, 2.6); shape([[sx + 5, 238 + dig], [sx + 14, 235 + dig], [sx + 16, 248 + dig], [sx + 10, 250 + dig]], '#8c98bc', LAMP, 1, 1.1); }
    },
    // 又宽又低的山谷，什么都住得下；next：金光从谷底涨上来
    valley({ s, now, B, half }) {
      const k = B.p.next, a = k ? 99 : s, t = k ? s : 0, H = 150; sky(1); hills(H, L, R, 1); g.fillStyle = '#172444'; g.fillRect(L, H, R - L, 500); seg(L, H, R, H, PALE, 0.5, 1); haze(200, 200, 130, 0.35, GOLD, 1.3);
      const q = ramp(a, 0.3, 3), river = (v, n = 1) => Array.from({ length: 21 }, (_, m) => { const u = (m / 20) * n; return [200 + Math.sin(u * 6) * 26 * (0.3 + u) + v * lerp(3, 25, u * u), H + 2 + u * 150]; }); path([...river(-1, q), ...river(1, q).reverse()]); g.closePath(); fill('#3465a4'); for (const v of [-1, 0, 1]) { path(river(v, q)); ink(LAMP, v ? 1 : 0.5, 1.4); }
      for (const e of [-1, 1]) wall(VALLEY, e, e < 0 ? '#1c2a4f' : '#1a274a');
      for (const [x, y, z, o] of [[98, 224, 0.46, 0], [140, 184, 0.3, 1], [272, 186, 0.32, 2], [306, 226, 0.48, 3], [228, 168, 0.2, 4]]) { const v = ramp(a, 1.6 + o * 0.35, 3.4 + o * 0.35); if (v > 0.01) tree(x, y, z * v, now); }
      HOMES.forEach(([x, y, z, n]) => { const v = ramp(a, 3.4 + n * 0.4, 4.8 + n * 0.4); if (v > 0.01) { g.save(); g.globalAlpha = v; house(x + (n > 1 ? 8 : -6), y + 14, z * lerp(0.6, 1, v) * 1.1, v); g.restore(); } });
      [[132, 246], [170, 250], [262, 248], [290, 244], [188, 198], [241, 182]].forEach(([x, y], n) => { const v = ramp(a, 3 + n * 0.35, 5 + n * 0.35); if (v > 0.02) man(lerp(200, x, v), lerp(156, y, v), 4.6); });
      const f = ramp(t, 0.4, 6.4); if (f > 0) { const top = lerp(266, 98, f), pts = []; for (let d = 0; d <= 200; d += 4) if (height(VALLEY, d) > top) pts.push([d, height(VALLEY, d)]); g.save(); path([...VALLEY.slice(0, 7).map(([d, y]) => [200 - d, y]).reverse(), ...VALLEY.slice(0, 7).map(([d, y]) => [200 + d, y])]); g.lineTo(406, -50); g.lineTo(-6, -50); g.closePath(); const pt = new Array(27).fill(0).map((_, n) => [-10 + n * 16, top + Math.sin(n * 0.7 + now * 1.2) * 2.4]); g.clip(); path([...pt, [420, 330], [-20, 330]]); g.closePath(); const c = g.createLinearGradient(0, top, 0, 250); c.addColorStop(0, 'rgba(255,226,158,0.62)'); c.addColorStop(0.5, `rgba(${GOLD},0.42)`); c.addColorStop(1, `rgba(${GOLD},0.34)`); g.fillStyle = c; g.fill(); path(pt); ink(WARM, 1, 2); for (let n = 0; n < 40; n++) { const y = top + 8 + ((n * 37) % 100) / 100 * (258 - top) + Math.sin(now + n) * 3; ell(110 + ((n * 61) % 180), y, 1.5, 1.5); fill('rgba(255,244,210,0.95)'); } g.restore(); }
      sage(200, 246, 8.5, now);
    },
    // 红漆、花纹、金片一块块掉下来，露出原木
    log({ s, now, half }) {
      const H = 214, Y = 148, bare = ramp(s, 5.4, 7.2); sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 6, 288, half, 0.4); sides(238, 1.3); haze(200, Y, 170, 0.25 + 0.6 * bare, GOLD, 1.2); ell(200, H + 4, 122, 9); fill('rgba(5,9,20,0.6)');
      for (const x of [140, 262]) shape([[x - 15, H + 4], [x - 9, 192], [x + 9, 192], [x + 15, H + 4]], '#2b2438', BARK, 1, 1.4);
      at(200, Y, 0, () => { g.scale(1.06, 1.06); wood(); if (bare > 0.02) { logRim(); ink(GOLD, bare, 2.4); }
        const N = 6, order = [3, 0, 4, 1, 5, 2]; for (let n = 0; n < N; n++) { const f = cl((s - 0.9 - order[n] * 0.72) / 1.5), x0 = -113 + n * 34.6; if (f < 1) at(x0 + 17, f * f * 104, f * (n % 2 ? 0.7 : -0.6), () => { g.globalAlpha = 1 - ramp(f, 0.7, 1); g.save(); g.beginPath(); g.rect(-17, -50, 34.8, 100); g.clip(); g.translate(-x0 - 17, 0); logBody(49); fill('#9c3236'); ink(RED, 1, 2); for (const y of [-38, 38]) seg(-116, y, 96, y, GOLD, 1, 2.4); spiral(x0 + 17, 14, 11, WARM, 1, 1.6, n % 2 ? 1 : -1); shape([[x0 + 17, -30], [x0 + 27, -17], [x0 + 17, -4], [x0 + 7, -17]], '#ecc365', WARM, 1, 1.2); g.restore(); seg(-17, -47, -17, 47, '110,30,36', 0.8, 1); g.globalAlpha = 1; }); }
        const rim = 1 - ramp(s, 4.8, 5.8); if (rim > 0) { ell(94, 0, 23, 48); fill(`rgba(156,50,54,${rim})`); ink(GOLD, rim, 2.2); spiral(94, 0, 15, WARM, rim, 1.6); }
      });
      // 掉在地上的碎片
      for (let n = 0; n < 18; n++) { const o = [3, 0, 4, 1, 5, 2][Math.floor(n / 3)], q = ramp(s, 2.1 + o * 0.72, 2.5 + o * 0.72); if (q <= 0) continue; const x = 86 + n * 13.2 + ((n * 7) % 5), y = 234 + ((n * 13) % 5) * 3.4; at(x, y, (n * 1.7) % 3, () => { g.scale(q, q); shape(n % 3 ? [[-8, -3], [5, -5], [9, 3], [-5, 4]] : [[-6, 0], [0, -5], [6, 0], [0, 5]], n % 3 ? '#9c3236' : '#ecc365', n % 3 ? RED : WARM, 1, 1); }); }
      sage(348, 226, 8, now);
    },
    // 原木分成六样器具；next：每个官守着一样，圣人守着中间那段整木头
    tools({ s, now, B, half }) {
      const k = B.p.next, a = k ? 99 : s, t = k ? s : 0, X = 200, Y = 140, open = ramp(a, 0.7, 2.6), whole = ramp(t, 0.4, 2.6); sky(0.85); g.fillStyle = 'rgba(17,26,51,0.75)'; g.fillRect(L, 116, R - L, 600); seg(L, 116, R, 116, PALE, 0.35, 1); tufts(126, 288, half, 0.25); sides(200, 1.3);
      haze(X, Y, 130, 0.3 + 0.6 * whole, GOLD, 1.2); const z = 0.56;
      if (k) SPOT.forEach(([x, y], n) => { const q = ramp(t, 3.2 + n * 0.25, 4.8 + n * 0.25); if (q <= 0) return; const dx = x - X, dy = y - Y, u0 = Math.abs(dx) > 10 ? 0.5 : 0.32, u1 = Math.abs(dx) > 10 ? 0.76 : 0.72, w = lerp(u0, u1, q); seg(X + dx * u0, Y + dy * u0, X + dx * w, Y + dy * w, GOLD, 0.95, 2); const v = lerp(u0, w, (now * 0.4 + n * 0.17) % 1); light(X + dx * v, Y + dy * v, 2.2, GOLD, 1); });
      at(X, Y, 0, () => { g.scale(z, z); if (open < 1) for (let n = 0; n < 6; n++) { const [sx, sy] = SPOT[n], q = ease(open), c = n % 3, r = n > 2; g.save(); g.globalAlpha = 1 - ramp(open, 0.35, 0.95); g.translate(((sx - X) / z) * q * 0.7, ((sy - Y) / z) * q * 0.7); g.beginPath(); g.rect(-120 + c * 80, r ? 0 : -52, 80, 52); g.clip(); wood(); g.restore(); if (open < 0.3 && open > 0) { seg(-114, 0, 116, 0, WARM, 1, 2); for (const x of [-40, 40]) seg(x, -48, x, 48, WARM, 1, 2); } }
        logLine(ramp(a, 1.4, 2.8) * (1 - whole)); if (whole > 0) { g.globalAlpha = whole; wood(); logRim(); ink(GOLD, 1, 2.6); g.globalAlpha = 1; } });
      SPOT.forEach(([x, y], n) => { const q = ramp(a, 1.5 + n * 0.45, 3 + n * 0.45); if (q <= 0) return; at(lerp(X, x, 0.6 + 0.4 * q), lerp(Y, y, 0.6 + 0.4 * q), (1 - q) * 0.8, () => { g.scale(1.04 * lerp(0.5, 1, q), 1.04 * lerp(0.5, 1, q)); g.globalAlpha = q; TOOLS[n](); g.globalAlpha = 1; });
        if (k) { const v = ramp(t, 1.4 + n * 0.25, 3.4 + n * 0.25), side = x < X ? -1 : 1, ox = x + side * (n % 3 === 1 ? 46 : 46), px = lerp(ox + side * 200, ox, v), py = y + 8; gaze(px, py, side > 0 ? Math.PI : 0, 26, ramp(t, 3.2, 4.6), LAMP, 0.3); man(px, py, 5.8); } });
      if (k) { sage(lerp(-40, X, ramp(t, 0.4, 2.8)), Y, 10, now); }
    },
    // 天下像一整块布：橙色虚线想把它裁开，刀放下了，布还是一整块
    cloth({ s, now, half }) {
      const w = Math.min(half - 14, 560), x0 = 200 - Math.max(172, w), x1 = 200 + Math.max(172, w), top = 56, bot = 216, wave = (x) => Math.sin(x * 0.021 + now * 0.7) * 4; sky(0.6);
      const want = ramp(s, 0.5, 2) * (1 - ramp(s, 4.8, 6.4)), edge = []; for (let x = x0; x <= x1 + 0.1; x += (x1 - x0) / 60) edge.push(x);
      const body = () => { path([...edge.map((x) => [x, top + wave(x)]), ...edge.map((x) => [x, bot + wave(x + 40)]).reverse()]); g.closePath(); }; body(); { const q = g.createLinearGradient(0, top, 0, bot); q.addColorStop(0, '#2c3a68'); q.addColorStop(1, '#23465a'); g.fillStyle = q; g.fill(); }
      g.save(); body(); g.clip(); const X0 = Math.floor((x0 + 100) / 200) * 200;
      for (let m = X0 - 200; m < x1 + 200; m += 200) for (const [dx, h, wd] of [[30, 46, 46], [78, 62, 54], [128, 40, 42], [180, 54, 50]]) { const bx = m + dx, by = 124 + wave(bx); path([[bx - wd, by], [bx - wd * 0.3, by - h * 0.8], [bx, by - h], [bx + wd * 0.35, by - h * 0.66], [bx + wd, by]]); { const q = g.createLinearGradient(0, by - h, 0, by); q.addColorStop(0, '#465a92'); q.addColorStop(1, '#2a4465'); g.fillStyle = q; g.fill(); } ink(LAMP, 0.85, 1.3); for (let n = 1; n < 4; n++) seg(bx - n * 3, by - h * 0.86 + n * 6, bx - n * 9, by - 5, PALE, 0.4, 0.8); }
      path([...edge.map((x) => [x, 120 + wave(x)]), [x1, 260], [x0, 260]]); g.closePath(); fill('#26465c'); const river = (x) => 176 + Math.sin(x * 0.024) * 13 + wave(x); for (const [c, q, d] of [['58,112,176', 1, 15], [LAMP, 0.9, 1.2]]) for (const o of d > 5 ? [0] : [-8, 8]) { path(edge.map((x) => [x, river(x) + o])); ink(c, q, d); } dashed(() => { path(edge.map((x) => [x, river(x)])); ink(LAMP, 0.9, 1.3); }, [14, 12], -now * 24);
      for (let m = X0 - 200; m < x1 + 200; m += 200) { for (const [dx, dy, z] of [[34, 150, 0.46], [66, 152, 0.4], [160, 146, 0.46]]) house(m + dx, dy + wave(m + dx), z); for (const [dx, dy, z] of [[104, 150, 0.4], [6, 210, 0.36], [142, 210, 0.4]]) bush(m + dx, dy + wave(m + dx), z); }
      const go = ramp(s, 4.6, 7.8); for (let n = -6; n < 13; n++) { const x = 30 + n * 46 + go * 40; if (x > x0 && x < x1) man(x, 201 + (n & 1) * 4 + wave(x), 4.4); } g.restore();
      body(); ink(WARM, 1, 2); for (const y of [top + 5, bot - 5]) dashed(() => { path(edge.map((x) => [x, y + wave(x + (y > 100 ? 40 : 0))])); ink(GOLD, 0.8, 1.2); }, [5, 4]); for (const x of edge) seg(x, bot + wave(x + 40), x, bot + 7 + wave(x + 40), WARM, 0.8, 1);
      if (want > 0.01) dashed(() => { for (const x of [120, 280]) seg(x, top - 8 + wave(x), x, bot + 8, HOT, want, 3); if (half > 260) for (const x of [-60, 460, -240, 640]) if (x > x0 && x < x1) seg(x, top - 8, x, bot + 8, HOT, want, 3); }, [8, 6]);
      // 刀：举到虚线上面，停住，再放下来
      const near = ramp(s, 1.2, 2.8), back = ramp(s, 3.6, 5.2), kx = lerp(lerp(340, 286, near), 262, back), ky = lerp(lerp(8, 40, near), 249, back), px = lerp(kx + 30, 204, back), py = lerp(ky - 26, 246, back);
      at(kx, ky, lerp(1.95, 0, back), () => { path([[-6, -5], [34, -5], [44, 4], [-6, 4]]); g.closePath(); fill('#a9b6d8'); ink('240,247,255', 1, 1.3); g.beginPath(); g.roundRect(-30, -4.5, 24, 9, 3); fill('#5c4040'); ink(CLAY, 1, 1.3); }); sage(px, py, 8.5, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
