// 《道德经》第 27 章的画面：留下车辙脚印的路和什么也没留下的路；裂了的珠子和圆的珠子；摆算筹的人和看一眼就数清的人；没有门闩的门；没有绳子的柴捆；坑里、石头上、水里的三个人；火边坐满的一圈；苗、树、鱼；三样旧东西各有用处；收起来的光；照着砌直的墙；断了板的桥；两样都不看的人；绕着树桩打转的脚印；面对面的两个人。没有情节，只画经文说的关系。
// 和第 1 到 26 章同一套说法：照着道做事的人 = 金光点，别人 = 蓝白光点；心 = 一个圆圈（第 3 章）；话 = 金色的珠子（第 17 章）；往哪里看 = 从光点照出去的一小片光（第 17、18 章）；虚线 = 没有的、本来在那里的（第 14、15 章）；玄妙 = 越往里越暗的紫圈（第 1、6 章）。
// 这一章自己的说法：不好的人 = 橙色光点（还没做好），学好了才变成蓝白；救过、帮过的东西里面留着一点金光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '善于行走的', set: 'walk', dur: 7, p: {} },
  { at: '善于说话的', set: 'speech', dur: 7.5, p: {} },
  { at: '善于计算的', set: 'count', dur: 7, p: {} },
  { at: '善于关门的', set: 'door', dur: 7, p: {} },
  { at: '善于捆绑的', set: 'tie', dur: 7, p: {} },
  { at: '所以圣人总是善于救助人', set: 'people', dur: 8, p: {} },
  { at: '所以没有被丢弃的人', set: 'circle', dur: 7.5, p: {} },
  { at: '总是善于救助万物', set: 'things', dur: 8, p: {} },
  { at: '所以没有被丢弃的东西', set: 'reuse', dur: 8, p: {} },
  { at: '这叫作袭明', set: 'hidden', dur: 7, p: {} },
  { at: '好人是不好的人的老师', set: 'teach', dur: 7.5, p: {} },
  { at: '不好的人是好人的借鉴', set: 'lesson', dur: 8, p: {} },
  { at: '不尊重自己的老师', set: 'ignore', dur: 7.5, p: {} },
  { at: '即使自以为聪明', set: 'lost', dur: 8, p: {} },
  { at: '这叫作要妙', set: 'depth', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const LAND = '#111a33', SOIL = '#1c1a2c', LEAF = '150,206,186', BARK = '196,170,160', CLAY = '226,182,140', WARM = '255,226,158', HOT = '240,150,90', GREY = '176,188,220', PINK = '236,190,214', DEEP = '176,142,232', WATER = '#17305a';

const TUFTS = (() => { const q = seeded(2601); return Array.from({ length: 160 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
const STONES = (() => { const q = seeded(2603); return Array.from({ length: 90 }, () => [L + q() * (R - L), q(), 1.4 + q() * 3.4, q() * 3]); })();
// 树：高约 100，原点在地面。枝 [x0,y0,x1,y1,粗]，叶 [x,y,角度,先后]
const TREE = (() => { const q = seeded(2543), limbs = [], leaves = []; const grow = (x, y, t, len, w, d) => { const x1 = x + Math.sin(t) * len, y1 = y - Math.cos(t) * len; limbs.push([x, y, x1, y1, w]); if (d < 3) for (let n = 0; n < 5 - d; n++) { const k = 0.35 + 0.65 * ((n + q()) / (5 - d)); if (d) leaves.push([lerp(x, x1, k) + (q() - 0.5) * 13, lerp(y, y1, k) + (q() - 0.5) * 11, q() * 3, q()]); } if (d === 0) { for (const e of [-0.5, 0.4]) leaves.push([x1 + e * 7, y1 - 1 + e * 4, t + e, q()]); return; } for (const e of [-1, 1]) grow(x1, y1, t + e * (0.34 + q() * 0.3), len * (0.72 + q() * 0.1), w * 0.62, d - 1); }; grow(0, 0, 0.02, 31, 6.5, 4); return { limbs, leaves }; })();
// 一捆柴：[截面里的前后, 截面里的上下, 散开时的 x, y, 歪多少, 先后]
const STICKS = (() => { const q = seeded(2707), out = []; for (let r = -2; r <= 2; r++) for (let c = 0; c < 5 - Math.abs(r); c++) out.push([(c - (4 - Math.abs(r)) / 2) * 12, r * 10.5, 70 + q() * 260, 146 + q() * 78, (q() - 0.5) * 2.2, q()]); return out.sort((a, b) => a[0] - b[0]); })();
const WOODS = (() => { const q = seeded(2711); return Array.from({ length: 46 }, (_, n) => [L + ((n + q() * 0.8) / 46) * (R - L), q(), q()]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, spokes } = K;
  const { cottage, shrub } = taoFolk(K);
  const haze = (x, y, r, a, c = GOLD, wide = 1) => { if (a <= 0.01 || r <= 0.5) return; g.save(); g.translate(x, y); g.scale(wide, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c === GOLD ? WARM : c},${cl(0.8 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.34 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const ground = (y, a = 0.8, c = LAND) => { g.fillStyle = c; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const dashed = (f, d = [4, 5]) => { g.save(); g.setLineDash(d); f(); g.restore(); };
  const man = (x, y, r = 5, a = 1, c = LAMP) => light(x, y, r, c, a);
  const sage = (x, y, r, now) => { haze(x, y, r * 5, 0.55); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1); };
  const shape = (pts, f, c, a = 1, w = 1.4) => { path(pts); g.closePath(); fill(f); ink(c, a, w); };
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z); cottage(lit); });
  const bush = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); shrub(x / 7); });
  const flower = (x, y, z, now) => at(x, y, 0, () => { g.scale(z, z); const w = Math.sin(now + x) * 1.4; for (const [fx, h] of [[-9, 20], [0, 29], [9, 22]]) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(fx * 0.3, -h * 0.7, fx + w, -h); ink(LEAF, 0.95, 1.4); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU; ell(fx + w + Math.cos(t) * 4.2, -h + Math.sin(t) * 4.2, 3.2, 2.3, t); fill(`rgba(${PINK},0.95)`); } ell(fx + w, -h, 2.3, 2.3); fill(`rgba(${GOLD},1)`); } });

  /** 树，底在 (x, y)。blow 风多大，tilt 歪了多少 */
  const tree = (x, y, z, now, blow = 0.3, tilt = 0) => at(x, y, tilt, () => {
    g.scale(z, z); const S = Math.sin(tilt), C = Math.cos(tilt), lay = (px, py, up = 0) => { const d = tilt > 0.1 ? Math.max(0, px * S + py * C + 2 + up) : 0; return [px - d * S, py - d * C]; }, b = (px, py) => px + (3 + Math.sin(now * 2.4 + py * 0.02) * 2.2) * blow * (Math.max(0, -py) / 60) ** 1.6;
    for (const [x0, y0, x1, y1, w] of TREE.limbs) seg(...lay(b(x0, y0), y0), ...lay(b(x1, y1), y1), BARK, 1, w);
    for (const [lx, ly, t, o] of TREE.leaves) { const j = blow * 2.6; const [X, Y] = lay(b(lx, ly), ly, o * 15); ell(X + Math.sin(now * 7 + o * 40) * j, Y + Math.cos(now * 6 + o * 30) * j * 0.6, 6.4, 3.8, t * (1 - 0.6 * blow) + Math.sin(now * 8 + o * 20) * 0.35 * blow); fill(`rgba(${LEAF},${0.5 + 0.45 * o})`); }
  });
  /** 牛，头朝右，蹄在 y=0。step 走路的步子 */
  const ox = (x, y, k, step) => at(x, y, 0, () => {
    g.scale(k, k); const C = '#5b4a4c', E = CLAY;
    for (const [lx, ph] of [[-30, 0], [-22, 2.2], [16, 1.1], [24, 3.3]]) { const w = Math.sin(step + ph) * 7; for (const [c, d, e] of [[E, 5.4, 0], ['91,74,76', 3, 2]]) { g.beginPath(); g.moveTo(lx, -27); g.quadraticCurveTo(lx + w * 0.3 - 2, -13, lx + w, -e); ink(c, 1, d); } }
    g.beginPath(); g.moveTo(-38, -46); g.quadraticCurveTo(-20, -54, 4, -52); g.quadraticCurveTo(14, -62, 26, -54); g.quadraticCurveTo(38, -56, 45, -62); g.quadraticCurveTo(55, -66, 60, -56); g.lineTo(65, -44); g.quadraticCurveTo(61, -38, 54, -41); g.quadraticCurveTo(46, -42, 42, -36); g.quadraticCurveTo(36, -21, 20, -22); g.quadraticCurveTo(-8, -16, -30, -24); g.quadraticCurveTo(-42, -30, -38, -46); g.closePath(); fill(C); ink(E, 1, 1.7);
    for (let n = 0; n < 8; n++) { g.beginPath(); g.moveTo(-31 + n * 7, -45); g.quadraticCurveTo(-27 + n * 7, -34, -32 + n * 7, -26); ink(E, 0.28, 0.8); }
    g.beginPath(); g.moveTo(47, -62); g.quadraticCurveTo(42, -76, 53, -80); ink(LAMP, 1, 2.4); g.beginPath(); g.moveTo(52, -63); g.quadraticCurveTo(54, -76, 63, -76); ink(LAMP, 1, 2.4); ell(45, -57, 5.4, 2.4, 2.6); fill(C); ink(E, 1, 1.1); ell(55, -54, 1.4, 1.4); fill(`rgba(${LAMP},1)`);
    g.beginPath(); g.moveTo(-38, -44); g.quadraticCurveTo(-48, -32, -43 + Math.sin(step) * 2, -16); ink(E, 1, 1.5); ell(-43 + Math.sin(step) * 2, -13, 2.2, 4); fill(`rgb(${E})`);
  });
  /** 盖着篷的牛车：原点在车轮着地的地方，车头朝右 */
  const oxcart = (x, y, z, step, roll) => at(x, y, 0, () => {
    g.scale(z, z); ox(106, 0, 0.8, step); seg(40, -34, 132, -40, CLAY, 1, 3); seg(130, -48, 134, -28, CLAY, 1, 2.6);
    g.beginPath(); g.moveTo(-54, -36); g.bezierCurveTo(-60, -72, -44, -92, -4, -92); g.bezierCurveTo(36, -92, 52, -72, 46, -36); g.closePath(); fill('#4b4358'); ink(CLAY, 1, 1.8);
    for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(-54 + n * 16.6, -36); g.bezierCurveTo(-58 + n * 18, -60, -46 + n * 15, -84, -34 + n * 11, -90); ink(CLAY, 0.6, 1); }
    g.beginPath(); g.rect(-58, -37, 108, 8); fill('#4a3a3c'); ink(CLAY, 1, 1.5); ell(0, -19, 19, 19); fill('rgba(17,24,48,0.75)'); spokes(0, -19, 19, roll, CLAY, 1);
  });
  /** 一只脚印，脚尖朝 rot 的方向 */
  const foot = (x, y, z = 1, rot = 0, a = 1) => at(x, y, rot, () => { for (const [dx, rx, ry] of [[2, 4 * z, 2.1 * z], [-4.6 * z, 2.1 * z, 1.7 * z]]) { ell(dx, 0, rx, ry); fill(`rgba(12,14,30,${a})`); ink(CLAY, 0.75 * a, 0.8); } });
  /** 往哪里看：从光点照出去的一小片光 */
  const gaze = (x, y, rot, len, a, c = LAMP, wide = 0.24) => { if (a <= 0.01) return; at(x, y, rot, () => { const q = g.createLinearGradient(0, 0, len, 0); q.addColorStop(0, `rgba(${c},${0.6 * a})`); q.addColorStop(1, `rgba(${c},0)`); path([[4, 0], [len, -len * wide], [len, len * wide]]); g.closePath(); g.fillStyle = q; g.fill(); }); };
  /** 还没做好的人，good 从 0 到 1 变回蓝白 */
  const learner = (x, y, r, good) => { light(x, y, r, HOT, 1 - good); light(x, y, r, LAMP, good); };
  /** 两个时刻之间走路：keys 是 [时刻, x, y] */
  const along = (keys, s) => { let n = 0; while (n < keys.length - 2 && s > keys[n + 1][0]) n++; const [t0, x0, y0] = keys[n], [t1, x1, y1] = keys[n + 1], k = ramp(s, t0, t1); return [lerp(x0, x1, k), lerp(y0, y1, k)]; };
  /** 使劲的方向：两个尖角 */
  const effort = (x, y, rot, a = 0.95) => at(x, y, rot, () => { for (const d of [0, 6]) { path([[d - 4, -5], [d, 0], [d - 4, 5]]); ink(LAMP, a, 1.7); } });
  const sides = (y, z = 1.2) => { for (const [x, n] of [[-330, 0], [-210, 1], [-90, 0], [492, 0], [610, 1], [735, 0]]) (n ? house : bush)(x, y, z); };
  /** 一堵夯土墙，一层一层夯起来的，左下角在 (x, y)。bend(行) 给出这一行往旁边歪多少、斜多少 */
  const bricks = (x, y, c, bend = () => [0, 0], z = 1) => at(x, y, 0, () => { g.scale(z, z); for (let r = 0; r < 7; r++) { const [dx, t] = bend(r); at(48 + dx, -r * 11, t, () => { path([[-48, 0], [-47.4, -11], [47.4, -11], [48, 0]]); g.closePath(); fill(r % 2 ? '#4d3d40' : '#564549'); ink(c, 0.8, 1.1); for (let n = 0; n < 7; n++) { ell(-40 + ((n * 0.618 + r * 0.31) % 1) * 80, -3 - ((n * 3) % 6), 1.3, 0.9); fill(`rgba(${CLAY},0.45)`); } }); } });
  /** 木桥，桥面在 y：gap 那块板没有了（虚线），fresh 新板铺上几分 */
  const bridge = (x, y, z, fresh = 0, broken = 1) => at(x, y, 0, () => { g.scale(z, z); for (const e of [-62, 62]) { seg(e, 4, e, 66, BARK, 0.9, 3.4); } seg(-90, 8, -12, 8, BARK, 0.8, 2.4); seg(12, 8, 90, 8, BARK, 0.8, 2.4);
    for (let n = 0; n < 7; n++) { const px = -87 + n * 25; if (n === 3) continue; g.beginPath(); g.rect(px, 0, 24, 7); fill('#4a3a3c'); ink(BARK, 1, 1.2); }
    if (!broken) { g.beginPath(); g.rect(-12, 0, 24, 7); fill('#4a3a3c'); ink(BARK, 1, 1.2); path([[-6, 0], [-2, 4], [2, 2], [5, 7]]); ink(HOT, 1, 1.3); } else if (fresh < 1) dashed(() => { g.beginPath(); g.rect(-12, 0, 24, 7); ink(GREY, 1 - fresh, 1.3); }, [3, 3]);
    if (fresh > 0) { g.save(); g.globalAlpha *= fresh; g.beginPath(); g.rect(-12, -26 * (1 - fresh), 24, 7); fill('#a8803c'); ink(WARM, 1, 1.6); g.restore(); } });
  const fish = (x, y, z, rot, now) => at(x, y, rot, () => { g.scale(z, z); const w = Math.sin(now * 6) * 2; g.beginPath(); g.moveTo(14, 0); g.quadraticCurveTo(3, -9, -9, 0); g.lineTo(-17, -6 + w); g.lineTo(-15, w * 0.5); g.lineTo(-17, 6 + w); g.lineTo(-9, 0); g.quadraticCurveTo(3, 9, 14, 0); g.closePath(); fill('#4c6c96'); ink(LAMP, 1, 1.3); ell(8, -1.4, 1.1, 1.1); fill(`rgba(${LAMP},1)`); g.beginPath(); g.arc(1, 0, 4, -1, 1); ink(LAMP, 0.8, 0.8); });
  /** 水面：一个扁圆，里面几道水纹 */
  const pool = (x, y, rx, ry, now) => { ell(x, y, rx, ry); fill(WATER); ink(LAMP, 0.95, 1.3); for (let n = 0; n < 3; n++) { const w = rx * (0.62 - n * 0.14), d = (n - 1) * ry * 0.5; seg(x - w + Math.sin(now + n) * 3, y + d, x + w * 0.5 + Math.sin(now + n) * 3, y + d, LAMP, 0.4, 0.8); } };

  return {
    // 上面一条路：牛车和走路的人，后面是车辙和脚印。下面一条路：金光点走过，地还是平的
    walk({ s, now, half }) {
      const H = 88; sky(0.9); hills(H, L, R, 0.8); ground(H, 0.9, '#2c2b47'); for (const [x, v, r] of STONES) if (Math.abs(x - 200) < half + 10) { ell(x, H + 14 + v * 180, r * 0.5, r * 0.3); fill(`rgba(${CLAY},0.35)`); }
      const t = cl(s / 6.6), x = lerp(-70, 206, t), step = t < 1 ? s * 5 : 33; for (const y of [150, 161]) { seg(L, y, x, y, '12,14,30', 1, 4.4); seg(L, y - 2.6, x, y - 2.6, CLAY, 0.8, 1); }
      const wx = x - 58; for (let f = Math.floor(L / 13) * 13, n = 0; f < wx - 6; f += 13, n++) if (Math.abs(f - 200) < half + 20) foot(f, 181 + (n % 2 ? 4 : -4), 1.25); oxcart(x, 160, 0.66, step, x / 12.5); man(wx, 174 - Math.abs(Math.sin(step * 0.8)) * 2, 6);
      ell(200, 208, 900, 1); fill(`rgba(${LEAF},0.25)`); for (const [tx, v, h] of TUFTS) if (Math.abs(tx - 200) < half + 10) for (const d of [-0.5, 0, 0.5]) seg(tx, 210 + v * 4, tx + d * h, 210 + v * 4 - h * 1.3, LEAF, 0.75, 1);
      sage(lerp(-20, 300, t), 238 - Math.abs(Math.sin(step * 0.8)) * 2, 8, now);
    },
    // 话像珠子：上面有几颗裂了，一眼就被挑出来；下面的颗颗都是圆的
    speech({ s, now, half }) {
      const H = 76; sky(0.8); hills(H, L, R, 0.7); ground(H); tufts(H + 10, 280, half, 0.3); sides(190, 1.3);
      [[132, 0], [222, 1]].forEach(([y, good]) => {
        g.beginPath(); g.roundRect(92, y + 11, 282, 9, 2); fill('#4a3a3c'); ink(CLAY, 1, 1.3); for (const x of [106, 360]) seg(x, y + 20, x, y + 31, CLAY, 1, 2.6);
        for (let n = 5; n >= 0; n--) { const k = ramp(s, 0.2 + (5 - n) * 0.35, 1.3 + (5 - n) * 0.35), x = lerp(56, 122 + n * 45, k); if (k < 0.02) continue; haze(x, y - 2, 24, 0.4 * k); ell(x, y - 2, 13 * k, 13 * k); fill(good ? '#d9b35c' : '#a48a58'); ink(WARM, 1, 1.4); ell(x - 4, y - 7, 3 * k, 2 * k, -0.6); fill('rgba(255,248,224,0.9)');
          if (!good && [1, 3, 4].includes(n)) { for (const [w, c] of [[4, '60,30,30'], [1.6, HOT]]) { path([[x + 1, y - 15], [x - 4, y - 7], [x + 4, y - 2], [x - 2, y + 4], [x + 3, y + 11]]); ink(c, k, w); } const q = ramp(s, 3.6, 4.6); dashed(() => ring(x, y - 2, 18, HOT, q, 1.7), [4, 3]); } }
        const to = good ? [0, 2, 5] : [1, 3, 4]; to.forEach((n, m) => { const wander = good ? Math.sin(now * 0.9 + m * 2) * 20 * (1 - ramp(s, 6, 7.4)) : 0, k = ramp(s, 1.8 + m * 0.3, 3.8 + m * 0.3), x = lerp(420 + m * 24, 122 + n * 45, k) + wander * k; gaze(x, y - 43, Math.PI / 2, 27, k); man(x, y - 43, 5.4); });
        good ? sage(58, y - 2, 9, now) : man(58, y - 2, 8);
      });
    },
    // 左边数一个罐子摆一根算筹，还没数完；右边看一眼，都在心里了
    count({ s, now, half }) {
      const H = 60; sky(0.8); hills(H, L, R, 0.7); ground(H); tufts(H + 10, 280, half, 0.25); sides(190, 1.3);
      const n0 = Math.min(7, Math.floor(s / 0.8)), all = ramp(s, 1.2, 2);
      for (const e of [0, 1]) for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = (e ? 238 : 42) + c * 40, y = 98 + r * 38, n = r * 4 + c; if (e) haze(x, y - 15, 24, 0.75 * all); else if (n < n0) { ell(x, y + 1, 14, 4); ink(LAMP, 1, 1.6); } jar(x, y, 32, 1); }
      g.beginPath(); g.roundRect(38, 190, 128, 38, 3); fill('#3a3350'); ink(CLAY, 0.9, 1.2); for (let n = 0; n < 7; n++) { const k = ramp(s, n * 0.8 + 0.3, n * 0.8 + 0.8); if (k > 0.01) { const x = 50 + n * 15, y = lerp(180, 196, k); seg(x, y, x, y + 26, '90,60,50', k, 5); seg(x, y, x, y + 26, WARM, k, 3); } }
      man(lerp(50, 142, cl(s / 5.6)), 240, 6.4);
      const k = ramp(s, 1.8, 3); if (k > 0.01) { ell(298, 204, 34 * k, 25 * k); fill('#1a2747'); ink(GOLD, 1, 1.8); for (let n = 0; n < 12; n++) { const q = ramp(s, 2.4 + n * 0.04, 3 + n * 0.04); light(280 + (n % 4) * 12, 194 + Math.floor(n / 4) * 10, 2.4 * q, GOLD, q); } } sage(298, 242, 8, now);
    },
    // 门合上，没有门闩；外面的人一起推，一动不动
    door({ s, now, half }) {
      const H = 210, top = 78; sky(1); ground(H); tufts(H + 14, 280, half, 0.3);
      const x0 = Math.max(L, 200 - half - 20), x1 = Math.min(R, 200 + half + 20); g.beginPath(); g.rect(L, 50, R - L, H - 50); fill('#4a3b3e'); for (let r = 0; r < 14; r++) { const y = 60 + r * 11; seg(x0, y, x1, y + (r % 2), CLAY, 0.3, 0.9); }
      g.beginPath(); g.rect(L, 40, R - L, 12); fill('#5a4a30'); seg(L, 40, R, 40, '222,190,120', 0.9, 1.6); for (let x = L; x < x1; x += 6) if (x > x0) seg(x, 41, x - 1, 53 + (x % 4), '222,190,120', 0.6, 1);
      g.beginPath(); g.rect(124, top - 10, 152, H - top + 10); fill('#4a3a3c'); ink(CLAY, 1, 1.6); g.beginPath(); g.rect(134, top, 132, H - top); fill('#0a0f20');
      const k = ramp(s, 0.5, 2.2); haze(200, 160, 80, 0.8); sage(200, lerp(176, 150, k), 10, now);
      for (const e of [-1, 1]) { const w = 66 * lerp(0.2, 1, k), d = (1 - k) * 12, X = (u) => 200 + e * (66 - u * w), Y = (u, v) => lerp(top, H, v) + u * d * (v - 0.5) * 2; path([[X(0), top], [X(1), Y(1, 0)], [X(1), Y(1, 1)], [X(0), H]]); g.closePath(); fill('#5c4040'); ink(CLAY, 1, 1.6); for (let n = 1; n < 5; n++) seg(X(n / 5), Y(n / 5, 0), X(n / 5), Y(n / 5, 1), CLAY, 0.4, 0.9); for (const v of [0.14, 0.86]) seg(X(0.04), Y(0.04, v), X(0.96), Y(0.96, v), CLAY, 0.9, 4); ring(X(0.8), Y(0.8, 0.36), 6 * Math.max(0.3, k), GOLD, 1, 1.8); }
      if (k > 0.9) { seg(200, top + 2, 200, H - 2, WARM, 1, 2.2); haze(200, 148, 46, 0.6 * (k - 0.9) * 10); }
      const b = ramp(s, 2.1, 3); dashed(() => { g.beginPath(); g.rect(150, 141, 100, 13); ink(LAMP, b, 2); for (const x of [158, 232]) { g.beginPath(); g.rect(x, 135, 10, 25); ink(LAMP, b, 1.4); } }, [5, 4]);
      [[-52, 0], [-34, 14], [-17, 2], [17, 3], [35, 13], [53, 0], [-68, 18], [69, 17]].forEach(([dx, dy], n) => { const q = ramp(s, 1.8 + n * 0.12, 3.8 + n * 0.12), push = q > 0.98 ? Math.max(0, Math.sin(now * 5 + (n % 2) * 0.6)) * 4 : 0, x = lerp(200 + Math.sign(dx) * 260, 200 + dx, q), y = 211 + dy - push; man(x, y, 6); if (q > 0.98) effort(x, y + 20, -Math.PI / 2); });
    },
    // 散了一地的柴拢成一捆，没有绳子；两头的人拉也拉不开
    tie({ s, now, half }) {
      const H = 104, X = 200, Y = 168; sky(0.9); hills(H, L, R, 0.9); ground(H); tufts(H + 12, 280, half, 0.3); sides(178, 1.3); haze(X, Y, 120, 0.4 * ramp(s, 2, 3.4), GOLD, 1.3);
      for (const [ox, oy, x, y, t, u] of STICKS) { const k = ramp(s, 0.4 + u * 0.6, 2.2 + u * 0.8), len = 78; at(lerp(x, X + ox * 0.45, k), lerp(y, Y + oy + ox * 0.12, k), t * (1 - k), () => { seg(-len, 0, len, 0, BARK, 1, 11.5); seg(-len, 0, len, 0, '98,72,70', 1, 9); seg(-len + 8, -2, len - 26, -2, BARK, 0.45, 0.9); seg(-20, 2.4, len - 8, 2.4, BARK, 0.35, 0.8); ell(len + 2, 0, 3.6, 5.4); fill('#d9b48c'); ink(BARK, 1, 1); ell(len + 2, 0, 1.6, 2.6); ink('120,84,70', 1, 0.8); }); }
      const b = ramp(s, 3, 3.8); dashed(() => { for (const x of [158, 236]) { ell(x, Y, 7, 30, 0, -Math.PI / 2, Math.PI / 2); ink(LAMP, b, 2.2); } }, [5, 4]);
      for (const e of [-1, 1]) [-20, 1, 22].forEach((dy, n) => { const q = ramp(s, 2.4 + n * 0.2, 4.2 + n * 0.2), pull = q > 0.98 ? Math.max(0, Math.sin(now * 5 + n)) * 4 : 0, x = lerp(X + e * 280, X + e * (100 + (n === 1 ? 6 : 0)), q) + e * pull, y = Y + dy; man(x, y, 6); if (q > 0.98) effort(x + e * 15, y, e > 0 ? 0 : Math.PI); });
      sage(X, lerp(228, 234, b), 9, now);
    },
    // 坑里、石头上、水里：一个一个去找，带回平地
    people({ s, now, half }) {
      const H = 150, G = H - 8; sky(1); hills(H, L, R, 0.7); for (const x of [-250, -90, 480, 660]) tree(x, H, 0.9, now, 0.2);
      path([[156, H], [160, 118], [170, 96], [176, 82], [198, 80], [206, 100], [214, 122], [218, H]]); g.closePath(); fill('#2a3358'); ink(PALE, 1, 1.5); path([[176, 82], [180, 104], [174, 126], [178, H]]); ink(PALE, 0.5, 0.9); path([[198, 80], [194, 112], [202, 134]]); ink(PALE, 0.5, 0.9);
      g.beginPath(); g.rect(302, H + 9, 70, 50); fill(WATER);
      path([[L, H], [54, H], [60, 210], [106, 210], [112, H], [300, H], [308, 200], [364, 200], [372, H], [R, H], [R, 700], [L, 700]]); g.closePath(); fill(SOIL); ink(CLAY, 0.95, 1.5); for (const [x, v, r, t] of STONES) if (Math.abs(x - 200) < half + 10 && !(x > 46 && x < 120) && !(x > 292 && x < 380)) { ell(x, H + 14 + v * 118, r * 1.3, r, t); ink(CLAY, 0.3, 0.8); }
      for (let n = 0; n < 3; n++) { const y = H + 10 + n * 9; seg(304 + n, y + Math.sin(now * 1.6 + n), 370 - n, y - Math.sin(now * 1.6 + n), LAMP, 0.85 - n * 0.25, 1.2); }
      const keys = [[0, 16, G], [0.9, 50, G], [1.5, 78, 196], [2.2, 116, G], [3, 150, G], [3.7, 178, 70], [4.6, 224, G], [5.4, 296, G], [6, 322, H + 14], [6.8, 288, G], [7.4, 252, G - 2]], [gx, gy] = along(keys, s);
      const trail = []; for (let t = 0; t <= s; t += 0.08) trail.push(along(keys, t)); dashed(() => { path(trail); ink(GOLD, 0.7, 1.3); }, [2, 4]);
      for (const [pick, drop, x, y, tx] of [[1.6, 2.4, 90, 200, 130], [3.8, 4.7, 190, 72, 226], [6.1, 7, 338, H + 14, 282]]) { const k = ramp(s, pick, drop), q = ramp(s, pick, pick + 0.4); dashed(() => ring(x, y, 11, GREY, q, 1.6), [3, 3]); man(lerp(x, tx, k), lerp(y, G, k) - Math.sin(Math.PI * k) * 14, 6.2, 0.4 + 0.6 * q); }
      sage(gx, gy, 8, now);
    },
    // 火边的一圈，空着一个位子；把落在最后的那个人带回来
    circle({ s, now, half }) {
      const H = 118, X = 200, Y = 186, N = 15, E = 6; sky(0.9); hills(H, L, R, 0.9); ground(H); for (const [x, z] of [[96, 1.1], [200, 1.25], [306, 1.1], [-60, 1], [-260, 1.1], [470, 1], [660, 1.1]]) house(x, H + 14, z); tufts(H + 30, 280, half, 0.25);
      haze(X, Y, 150, 0.55, HOT, 1.2); for (const e of [-1, 1]) seg(X - 20 * e, Y + 10, X + 18 * e, Y + 2, BARK, 1, 6); for (let n = 0; n < 5; n++) { const h = [16, 25, 34, 24, 15][n] * (1 + 0.12 * Math.sin(now * 6 + n * 2)), x = X - 16 + n * 8, w = Math.sin(now * 4 + n) * 3; g.beginPath(); g.moveTo(x - 7, Y + 4); g.quadraticCurveTo(x - 9, Y - h * 0.5, x + w, Y - h); g.quadraticCurveTo(x + 9, Y - h * 0.4, x + 7, Y + 4); g.closePath(); fill(n % 2 ? 'rgba(255,190,96,0.85)' : 'rgba(240,136,76,0.8)'); }
      const seat = (n) => { const t = (n / N) * TAU + 0.12; return [X + Math.cos(t) * 128, Y + Math.sin(t) * 47]; }, [ex, ey] = seat(E), inn = ramp(s, 5, 6.2);
      for (let n = 0; n < N; n++) { if (n === E) continue; const [x, y] = seat(n); ell(x, y + 7, 10, 3.2); fill('#3a3350'); ink(CLAY, 0.7, 0.9); man(x, y - Math.sin(now * 1.4 + n) * 0.5, 6); }
      ell(ex, ey + 7, 10, 3.2); fill('#3a3350'); ink(CLAY, 0.7, 0.9); dashed(() => ring(ex, ey, 11, LAMP, 1 - inn, 1.8), [4, 3]);
      const back = [[0, 6, 240], [2, 8, 240], [5.2, ex - 26, 236], [6.2, ex, ey]], [px, py] = along(back, s), [gx, gy] = along([[0, 112, 240], [1.6, 28, 238], [2.2, 28, 238], [5.2, ex - 2, 238], [6.4, ex - 30, 230]], s); dashed(() => { const q = []; for (let u = 2; u <= Math.min(s, 6.2); u += 0.1) q.push(along(back, u)); if (q.length > 1) { path(q); ink(LAMP, 0.8, 1.4); } }, [3, 4]); man(px, py, 6, 0.4 + 0.6 * ramp(s, 2, 5.8)); sage(gx, gy, 8, now);
    },
    // 干了的苗浇了水，快倒的树撑住了，小水洼里的鱼回了大池塘
    things({ s, now, half }) {
      const H = 140; sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 12, 280, half, 0.25); for (const x of [-280, -110, 510, 700]) tree(x, 184, 1, now, 0.2);
      const wet = ramp(s, 1, 2.6), prop = ramp(s, 3, 4.4), home = ramp(s, 5.2, 6.6); ell(66, 206, 56, 14); fill(wet > 0.5 ? '#2c2838' : '#4a3c40'); ink(CLAY, 0.9, 1.2); g.save(); g.globalAlpha = 1 - wet; for (const [x, y] of [[30, 206], [56, 212], [84, 203], [104, 210]]) { path([[x - 9, y - 3], [x, y], [x + 4, y + 5]]); ink('16,14,28', 1, 1.5); path([[x, y], [x + 9, y - 4]]); ink('16,14,28', 1, 1.5); } g.restore();
      for (let n = 0; n < 5; n++) { const x = 26 + n * 20, y = 205 + (n % 2) * 5, k = ramp(s, 1.4 + n * 0.16, 2.8 + n * 0.16), h = lerp(20, 36, k), bx = lerp(15, 1.5, k), by = lerp(-9, -h, k); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 1.1, x + bx, y + by); ink(k > 0.5 ? LEAF : GREY, 1, 2.2); for (const [e, f] of [[-1, 0.45], [1, 0.62], [-1, 0.86]]) { ell(x + e * 6 + bx * f * 0.4, y - h * f + (1 - k) * 5, 6.4, 2.7, e * lerp(1.1, -0.5, k)); fill(k > 0.5 ? `rgba(${LEAF},1)` : 'rgba(146,140,140,1)'); } }
      const pour = ramp(s, 0.5, 1) * (1 - ramp(s, 2.6, 3)); if (pour > 0.01) { const jx = lerp(28, 92, cl((s - 0.7) / 2)); g.save(); g.globalAlpha = pour; at(jx, 146, 2.1, () => jar(0, 18, 42, 1)); for (let n = 0; n < 9; n++) { const q = (now * 1.6 + n / 9) % 1; ell(jx + 14 + q * 4, 152 + q * 44, 1.6, 3); fill(`rgba(${LAMP},0.95)`); } g.restore(); }
      const tl = lerp(0.62, 0.2, prop), tx = 176, ty = 204; tree(tx, ty, 1.02, now, 0.2, tl); if (prop > 0.02) { const a = [tx + Math.sin(tl) * 46 + 3, ty - Math.cos(tl) * 46], b = [232, 210]; for (const [c, w] of [['70,48,44', 7], [WARM, 4.4]]) seg(b[0], b[1], lerp(b[0], a[0], prop), lerp(b[1], a[1], prop), c, 1, w); }
      pool(272, 222, 20, 6, now); pool(344, 208, 48, 18, now); const [fx, fy] = [lerp(272, 344, home), lerp(220, 206, home) - Math.sin(Math.PI * home) * 48]; if (home > 0.9) for (let n = 0; n < 2; n++) { const q = (now * 0.4 + n / 2) % 1; ell(344, 208, 12 + q * 28, 4 + q * 10); ink(LAMP, 0.8 * (1 - q), 1.1); } fish(fx, fy, 1.15, Math.sin(home * Math.PI * 2) * -0.5, now);
      const [gx, gy] = along([[0, 14, 168], [0.8, 24, 152], [2.7, 88, 152], [3.4, 244, 192], [4.6, 252, 196], [5.3, 276, 204], [6.6, 306, 176], [7.4, 296, 178]], s); sage(gx, gy, 8, now);
    },
    // 漏水的罐子种花，断了辐条的车轮爬藤，弯树枝挂一盏小陶灯
    reuse({ s, now, half }) {
      const H = 124, Y = 214; sky(0.9); hills(H, L, R, 0.8); ground(H); for (let x = L; x < R; x += 17) if (Math.abs(x - 200) < half + 20) { seg(x, 150, x, 118 + Math.sin(x) * 2, BARK, 0.75, 2.4); } for (const y of [127, 141]) seg(L, y, R, y, BARK, 0.7, 1.6); tufts(156, 280, half, 0.25); sides(200, 1.25);
      const a = ramp(s, 1, 2), b = ramp(s, 3, 4), c = ramp(s, 5, 6), fa = ramp(s, 1.8, 3.2), fb = ramp(s, 3.8, 5.4), fc = ramp(s, 5.9, 6.8);
      haze(76, 172, 60, 0.5 * fa); haze(200, 172, 66, 0.5 * fb); haze(320, 160, 74, 0.8 * fc);
      if (fa > 0.01) for (const [dx, h, z] of [[-14, 0, 0.9], [0, 0, 1.25], [14, 0, 0.9]]) flower(76 + dx, Y - 58 + h, z * 1.15 * fa, now); at(76, Y, lerp(1.35, 0, a), () => { jar(0, 0, 66, 1); for (const [w, q] of [[4, '10,14,28'], [1.6, HOT]]) { path([[8, -46], [2, -36], [12, -28], [5, -19], [10, -10]]); ink(q, 1, w); } });
      { const r = 38, sq = lerp(0.34, 1, b); at(200, Y - r * sq, 0, () => { g.scale(1, sq); ring(0, 0, r, CLAY, 1, 4.5); ring(0, 0, r - 5, CLAY, 0.7, 1); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + 0.2, f = n === 1 || n === 6 ? 0.42 : 1; if (n === 3) continue; seg(0, 0, Math.cos(t) * r * f, Math.sin(t) * r * f, CLAY, 1, 2.6); } ell(0, 0, 6, 6); fill('#4a3a3c'); ink(CLAY, 1, 1.6);
        const pts = [], M = 90; for (let n = 0; n <= M * fb; n++) { const u = n / M, t = Math.PI * 0.62 + u * TAU * 1.05; pts.push([Math.cos(t) * (r + Math.sin(u * 44) * 6), Math.sin(t) * (r + Math.sin(u * 44) * 6)]); } if (pts.length > 1) { path(pts); ink(LEAF, 1, 1.9); for (let n = 4; n < pts.length; n += 5) { const [x, y] = pts[n]; ell(x + Math.cos(n) * 4, y + Math.sin(n) * 4, 5.4, 3.4, n); fill(`rgba(${LEAF},1)`); if (n % 3 === 0) { ell(x, y, 3.4, 3.4); fill(`rgba(${PINK},1)`); ell(x, y, 1.2, 1.2); fill(`rgba(${GOLD},1)`); } } } }); }
      at(lerp(268, 304, c), Y, lerp(1.4, 0, c), () => { for (const [q, w] of [[BARK, 7.5], ['98,72,70', 5]]) { g.beginPath(); g.moveTo(0, 2); g.bezierCurveTo(-16, -34, 14, -48, -2, -78); g.bezierCurveTo(-8, -104, 26, -112, 38, -92); ink(q, 1, w); g.beginPath(); g.moveTo(-2, -76); g.lineTo(-18, -92); ink(q, 1, w * 0.6); } });
      if (fc > 0.01) { g.save(); g.globalAlpha = fc; const w = Math.sin(now * 1.4) * 1.6; seg(342, Y - 90, 342 + w, Y - 74, GOLD, 1, 1.2); haze(342 + w, Y - 60, 40, 1); for (const e of [-12, 12]) seg(342 + w, Y - 74, 342 + w + e, Y - 54, GOLD, 1, 1.2); path([[329 + w, Y - 55], [355 + w, Y - 55], [349 + w, Y - 45], [335 + w, Y - 45]]); g.closePath(); fill('#7a4a3a'); ink(CLAY, 1, 1.4); path([[338 + w, Y - 55], [342 + w + Math.sin(now * 7), Y - 68], [346 + w, Y - 55]]); g.closePath(); fill('#ffdf98'); ink(HOT, 1, 1); g.restore(); }
      const [gx, gy] = along([[0, 30, 236], [1, 112, 226], [2.6, 118, 230], [3.4, 246, 228], [4.6, 250, 230], [5.4, 284, 228], [7, 262, 234]], s); sage(gx, gy, 8, now);
    },
    // 他把自己的光收起来；帮过的人、树、罐子里都亮着一点金光
    hidden({ s, now, half }) {
      const H = 140; sky(0.75); hills(H, L, R, 0.9); ground(H); tufts(H + 12, 280, half, 0.3); sides(190, 1.25); house(326, 172, 1.35, 0.2); tree(62, 190, 1.08, now, 0.2); jar(136, 208, 44, 1); flower(136, 168, 1, now);
      const out = [[63, 160], [136, 187], [262, 210], [296, 224], [328, 208], [360, 222]], k = ramp(s, 3, 5); out.slice(2).forEach(([x, y]) => man(x, y, 8.5)); haze(200, 206, 90, 0.8 * (1 - k));
      out.forEach(([x, y], n) => { const q = ramp(s, 0.8 + n * 0.2, 2.8 + n * 0.2), X = lerp(200, x, q), Y = lerp(206, y, q) - Math.sin(Math.PI * q) * 46; if (q < 0.02) return; if (q > 0.98 && n < 2) haze(x, y, 34, 0.9); if (n < 2 || q < 0.98) light(X, Y, 4.6, GOLD, 1); else { ell(x, y, 4.6, 4.6); fill('#e0a02c'); } });
      dashed(() => ring(200, 206, 38, GOLD, k, 1.8), [5, 5]); light(200, 206, lerp(12, 4, k), GOLD, 1 - 0.3 * k); ell(200, 206, 13, 13); fill(`rgba(66,82,120,${0.72 * k})`); ink(GREY, k, 2); ell(200, 206, 3.4, 3.4); fill(`rgba(${WARM},${0.85 * k})`);
    },
    // 右边的墙歪了，看看左边的墙，一行一行摆直
    teach({ s, now, half }) {
      const H = 136, Y = 212; sky(0.9); hills(H, L, R, 0.9); ground(H); tufts(H + 12, 280, half, 0.3); sides(190, 1.25); bricks(50, Y, WARM); bricks(254, Y, LAMP, (r) => { const k = ramp(s, 2 + r * 0.5, 3 + r * 0.5), d = [0, 5, -6, 9, 17, 12, 25][r]; return [d * (1 - k), [0.03, 0.05, -0.07, 0.08, 0.11, -0.05, 0.14][r] * (1 - k)]; });
      const good = ramp(s, 4.6, 6.4); gaze(218, 206, Math.PI + 0.36, 84, ramp(s, 0.5, 1.3), WARM); learner(218, 206 - Math.abs(Math.sin(now * 3)) * 1.5, 8, good); haze(98, Y - 40, 90, 0.35); sage(98, Y - 87, 8.5, now);
    },
    // 踩断桥板掉进浅水；先拉他上岸，换上新板，再走过去
    lesson({ s, now, half }) {
      const H = 140; sky(1); hills(H, L, R, 0.8); for (const x of [-260, -80, 490, 670]) tree(x, H, 0.95, now, 0.2);
      g.beginPath(); g.rect(110, 188, 180, 34); fill(WATER); for (let n = 0; n < 3; n++) { const y = 189 + n * 9; seg(112, y + Math.sin(now * 1.5 + n), 288, y - Math.sin(now * 1.5 + n), LAMP, 0.85 - n * 0.25, 1.2); }
      path([[L, H + 6], [104, H + 6], [116, 216], [284, 216], [296, H + 6], [R, H + 6], [R, 700], [L, 700]]); g.closePath(); fill(SOIL); ink(CLAY, 0.95, 1.5); for (const [x, v, r, t] of STONES) if (Math.abs(x - 200) < half + 10 && (x < 96 || x > 304)) { ell(x, H + 22 + v * 110, r * 1.3, r, t); ink(CLAY, 0.3, 0.8); }
      const fell = s > 1.3, nw = ramp(s, 4, 5); bridge(200, H, 1.1, nw, fell); if (fell) { const q = ramp(s, 1.3, 1.9); at(lerp(200, 236, q), lerp(148, 188, q) + Math.sin(now * 1.6), 0.3, () => { g.beginPath(); g.rect(-13, -3, 11, 6); fill('#4a3a3c'); ink(HOT, 1, 1.3); g.beginPath(); g.rect(6, 0, 11, 6); fill('#4a3a3c'); ink(HOT, 1, 1.3); }); }
      const [x, y] = along([[0, 96, H - 7], [1.3, 200, H - 7], [1.9, 202, 188], [2.9, 202, 188], [3.7, 62, H - 2]], s); if (s > 1.8 && s < 3) for (let n = 0; n < 2; n++) ell(202, 191, 12 + n * 9, 3 + n * 2), ink(LAMP, 0.8, 1.2);
      const [gx, gy] = along([[0, 6, H - 3], [1.2, 40, H - 3], [2.2, 166, H - 7], [2.8, 182, H + 14], [3.6, 88, H - 3], [4.2, 176, H - 8], [5.1, 176, H - 8], [7, 264, H - 8]], s); if (s > 2.9) { const q = ramp(s, 2.9, 3.7), pts = []; for (let u = 0; u <= q + 0.001; u += 0.05) pts.push([lerp(202, 62, u), lerp(188, H - 2, u) - Math.sin(Math.PI * u) * 34]); dashed(() => { ring(202, 188, 11, HOT, q, 1.6); if (pts.length > 1) { path(pts); ink(HOT, 0.95, 1.6); } }, [4, 4]); } light(x, y, 7, HOT, 1); sage(gx, gy, 8.5, now);
    },
    // 左边有直直的墙，右边有断了板的桥，他两样都不看
    ignore({ s, now, half }) {
      const H = 104, t = cl(s / 7); sky(0.7); hills(H, L, R, 0.9); ground(H); tufts(H + 12, 200, half, 0.3); for (const [x, u, v] of WOODS) if (x > 432 || x < -60) bush(x, 176 + u * 18, 1.3 + v * 0.8); haze(76, 140, 76, 0.55); bricks(32, 176, WARM, undefined, 0.92); sage(76, 97, 8, now);
      pool(242, 182, 74, 13, now); bridge(242, 140, 0.8, 0, 1); seg(236, 178, 226, 184, HOT, 1, 4); seg(250, 184, 262, 180, HOT, 1, 4);
      g.fillStyle = '#28294a'; g.fillRect(L, 206, R - L, 44); for (const y of [206, 250]) seg(L, y, R, y, CLAY, 0.75, 1.2);
      const x = lerp(20, 300, t); for (let f = -414, n = 0; f < x - 10; f += 14, n++) if (Math.abs(f - 200) < half + 20) foot(f, 236 + (n % 2 ? 4 : -4), 1.2); gaze(x, 226, 0, 88, 1, HOT, 0.2); haze(x, 226, 34, 0.6, HOT); light(x, 226 - Math.abs(Math.sin(s * 4)) * 2, 8, HOT, 1);
    },
    // 自以为走得对，脚印一圈又一圈，回到同一个树桩；远处山上的金光还亮着
    lost({ s, half }) {
      const H = 104; sky(0.6); hills(H, L, R, 1); path([[-10, H], [30, 66], [58, 44], [90, 70], [140, H]]); g.closePath(); fill('#1b2850'); ink(PALE, 0.9, 1.3); haze(58, 32, 80, 0.75); light(58, 34, 7, GOLD, 1); ground(H, 0.5, '#1f2140');
      for (const [x, u, v] of WOODS) if (Math.abs(x - 200) < half + 60 && (x < 0 || x > 124)) bush(x, H + 8 + u * 14, 1.05 + v * 0.7);
      const pos = (n) => { const a = Math.PI / 2 + n * 0.115, r = 1 + 0.16 * Math.sin(a * 0.47 + 0.6) + 0.05 * Math.sin(a * 3); return [200 + Math.cos(a) * 118 * r, 186 + Math.sin(a) * 38 * r]; }, N = 2.12 * TAU / 0.115, m = cl(s / 7.4) * N; for (let n = 1; n < m - 1; n++) { const [x, y] = pos(n), [x2, y2] = pos(n + 1), t = Math.atan2(y2 - y, x2 - x), e = n % 2 ? 3 : -3; foot(x - Math.sin(t) * e, y + Math.cos(t) * e, 1.05, t); }
      at(200, 190, 0, () => { g.beginPath(); g.moveTo(-19, -20); g.quadraticCurveTo(-18, -4, -28, 4); g.quadraticCurveTo(0, 9, 28, 4); g.quadraticCurveTo(18, -4, 19, -20); g.closePath(); fill('#4a3a3c'); ink(BARK, 1, 1.5); ell(0, -20, 19, 7); fill('#c49a74'); ink(BARK, 1, 1.4); for (const q of [12, 6.5, 2]) { ell(0, -20, q, q * 0.36); ink('110,74,62', 0.9, 0.9); } for (const e of [-9, 1, 10]) seg(e, -11, e * 1.3, 2, BARK, 0.5, 0.9); });
      const [x, y] = pos(m), [x2, y2] = pos(m + 1); gaze(x, y, Math.atan2(y2 - y, x2 - x), 62, 1, HOT, 0.24); haze(x, y, 34, 0.6, HOT); light(x, y, 8, HOT, 1);
    },
    // 面对面的两个人：金光流过去，蓝白光流回来；背后一圈圈往里变暗
    depth({ s, now }) {
      sky(0.7); const X = 200, Y = 112, k = ramp(s, 0.2, 3); hills(84, L, R, 0.8); g.fillStyle = '#17163a'; g.fillRect(L, 84, R - L, 600); seg(L, 84, R, 84, PALE, 0.6, 1.2); const lip = (n) => { const u = n / 8; return [X + Math.sin(n * 0.9) * 4 * u, Y + 168 * u ** 0.85, lerp(172, 16, u ** 0.8), lerp(26, 5, u), u]; }; for (let n = 0; n < 9; n++) { const [cx, cy, rx, ry, u] = lip(n), q = cl(k * 10 - n), [bx, by, rb, hb] = lip(Math.min(8, n + 1)); if (q <= 0) continue; g.beginPath(); if (n) g.ellipse(cx, cy, rx, ry, 0, Math.PI, 0, true); else g.ellipse(cx, cy, rx, ry, 0, Math.PI, TAU); g.lineTo(bx + rb, by); g.ellipse(bx, by, rb, hb, 0, 0, Math.PI); g.closePath(); fill(`rgba(${Math.round(lerp(48, 6, u))},${Math.round(lerp(40, 6, u))},${Math.round(lerp(98, 16, u))},${q})`); g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, n ? 0 : 0, n ? Math.PI : TAU); ink(DEEP, q * lerp(0.95, 0.35, u), 1.3); }
      const a = ramp(s, 1.4, 2.8), b = ramp(s, 3, 4.6), arc = (e, u) => [X - Math.cos(u * Math.PI) * 122, Y - 8 + (e < 0 ? -48 : 34) * Math.sin(u * Math.PI)];
      for (const [e, c, q, d] of [[-1, GOLD, a, 1], [1, LAMP, b, -1]]) { const pts = []; for (let u = 0; u <= q + 0.001; u += 0.04) pts.push(arc(e, d > 0 ? u : 1 - u)); if (pts.length > 1) { path(pts); ink(c, 0.85, 2); } if (q > 0.05) for (let n = 0; n < 7; n++) { const u = (now * 0.13 + n / 7) % 1; if (u < q) light(...arc(e, d > 0 ? u : 1 - u), 4, c, 0.95 * Math.min(1, u * 8, (1 - u) * 8)); } }
      const good = ramp(s, 2.4, 6); sage(X - 122, Y - 8, 12, now); learner(X + 122, Y - 8, 11, good); haze(X + 122, Y - 8, 30, 0.6 * good);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
