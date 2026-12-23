// 《道德经》第 14 章的画面：看不见、听不到、摸不着的道；没有上下、挂不上名字、又散开的长绳；一团不成形的雾；没有头尾的长流；握住它，今天的事物就稳了；网的总绳。没有情节，只画经文说的关系。
// 和第 1 到 13 章同一套说法：看得见的东西 = 蓝白线，道 = 没有边的金光（不画成一个点，一个点 = 一个人）；照着道做事的人是金光点，别人是蓝白光点；找不到 = 虚线的空圈（第 4 章）。
// 这一章自己的说法：前三刻左边都是找得到的东西（树、钟、罐子），右边都是同一个空圈；道拉长了看，就是一根没有头尾的金绳、金色的长流。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '看它看不见', set: 'see', dur: 7, p: {} },
  { at: '听它听不到', set: 'hear', dur: 7, p: { on: 1 } },
  { at: '摸它摸不着', set: 'touch', dur: 7, p: {} },
  { at: '没法追问到底', set: 'well', dur: 7, p: { drop: 1 } },
  { at: '混合成一个整体', set: 'well', dur: 8, p: { drop: 1, one: 1 } },
  { at: '它的上面不明亮', set: 'sides', dur: 7.5, p: {} },
  { at: '无法叫出名字', set: 'strand', dur: 8, p: { tag: 1 } },
  { at: '又回到没有形体的状态', set: 'strand', dur: 7, p: { tag: 1, gone: 1 } },
  { at: '没有形状的形状', set: 'mist', dur: 8, p: {} },
  { at: '看不见它的头', set: 'meet', dur: 7, p: {} },
  { at: '看不见它的尾', set: 'follow', dur: 8, p: { far: 1 } },
  { at: '来驾驭今天的万事万物', set: 'rein', dur: 8, p: {} },
  { at: '能知道远古的开端', set: 'back', dur: 8, p: {} },
  { at: '道的纲纪', set: 'net', dur: 8, p: {} },
];
// 起始样子：strand 的长绳、back 的屋子树山、rein 歪着的东西，一开始就在；演的是它们变了
const START = { see: { x: 0 }, hear: { on: 0 }, touch: { x: 0 }, well: { drop: 0, one: 0 }, sides: { x: 0 }, strand: { tag: 0, gone: 0 }, mist: { x: 0 }, meet: { x: 0 }, follow: { far: 0 }, rein: { x: 0 }, back: { x: 0 }, net: { x: 0 } };

const LAND = '#111a33', WOOD = '#33446f', LEAF = '150,206,186', BRONZE = '214,176,112';

const TUFTS = (() => { const q = seeded(1409); return Array.from({ length: 150 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
const MOTES = (() => { const q = seeded(1423); return Array.from({ length: 260 }, () => [L + q() * (R - L), q(), q() * TAU, 0.8 + q() * 1.1]); })();
const PEBBLES = (() => { const q = seeded(1427); return Array.from({ length: 90 }, () => [(q() - 0.5) * 26, q(), q()]); })();
// 雾要像的三样东西，每样 420 点的轮廓：[x, y]
const along = (pts, n) => { const d = [0]; for (let k = 1; k < pts.length; k++) d.push(d[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1])); return Array.from({ length: n }, (_, i) => { const t = (i / n) * d.at(-1); let k = 1; while (d[k] < t) k++; const f = (t - d[k - 1]) / (d[k] - d[k - 1] || 1); return [lerp(pts[k - 1][0], pts[k][0], f), lerp(pts[k - 1][1], pts[k][1], f)]; }); };
const SHAPES = (() => {
  const hill = along([[70, 222], [104, 178], [122, 160], [142, 128], [160, 92], [172, 78], [186, 98], [204, 126], [220, 140], [244, 116], [256, 108], [274, 134], [300, 176], [332, 222], [70, 222]], 420);
  const half = [[25, 222], [40, 204], [52, 178], [56, 150], [48, 122], [32, 102], [24, 92], [24, 82], [32, 72]];
  const jar = along([...half.map(([x, y]) => [200 + x, y]), ...half.map(([x, y]) => [200 - x, y]).reverse(), [225, 222]], 420);
  const crown = Array.from({ length: 73 }, (_, n) => { const t = Math.PI / 2 + (n / 72) * TAU, r = 58 + 7 * Math.sin(t * 7); return [200 + Math.cos(t) * r * 1.12, 116 + Math.sin(t) * r * 0.86]; });
  const tree = along([[186, 222], [193, 196], [194, 166], ...crown.slice(3, 70), [207, 166], [208, 196], [216, 222]], 420);
  return [hill, jar, tree];
})();
const FOG = (() => { const q = seeded(1433); return Array.from({ length: 420 }, () => [(q() + q() - 1) * 130, (q() + q() - 1) * 80, q() * TAU, q()]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.32 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const folk = (x, y, r = 6, a = 1) => light(x, y, r, LAMP, a);
  const sage = (x, y, r, now) => { haze(x, y, r * 6, 0.5); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1); };
  /** 找不到东西的地方：虚线的空圈，慢慢转 */
  const none = (x, y, r, a, now, c = GOLD) => { if (a <= 0.01) return; for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + now * 0.1; g.beginPath(); g.arc(x, y, r, t, t + 0.22); ink(c, a, 2); } };
  const tree = (x, y, z, { lit = 1, tilt = 0 } = {}) => at(x, y, tilt, () => {
    g.scale(z, z); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 5, 0); g.quadraticCurveTo(e * 2.5, -10, e * 2.6, -34); ink(PALE, 0.35 + 0.6 * lit, 1.3); }
    for (const e of [-1, 1]) seg(0, -28, e * 12, -44, PALE, 0.3 + 0.6 * lit, 1.4);
    for (const [a, b, r] of [[-15, -46, 13], [15, -47, 13], [-7, -62, 14], [9, -63, 13], [0, -50, 14]]) { ell(a, b, r, r * 0.9); fill(lit > 0.5 ? '#1f4552' : '#182a45'); ink(LEAF, 0.25 + 0.7 * lit, 1.1); for (const k of [0.68, 0.38]) { g.beginPath(); g.arc(a, b, r * k, 0.2, 2); ink(LEAF, 0.15 + 0.35 * lit, 0.7); } }
  });
  const house = (x, y, z, { lit = 1, tilt = 0, a = 1 } = {}) => at(x, y, tilt, () => {
    g.scale(z, z); g.globalAlpha = a;
    g.beginPath(); g.rect(-24, -30, 48, 30); fill('#222d4a'); ink(PALE, 0.4 + 0.55 * lit, 1.3); for (const h of [-24, -18, -12, -6]) seg(-22, h, 22, h, PALE, 0.2, 0.5);
    path([[-33, -29], [-19, -50], [19, -50], [33, -29]]); g.closePath(); fill('#17223f'); ink(PALE, 0.4 + 0.6 * lit, 1.4); for (let n = -5; n <= 5; n++) seg(n * 3.6, -49, n * 6, -30, PALE, 0.35, 0.6);
    for (const [wx, w, h, b] of [[-11, 11, 10, -22], [10, 12, 21, -21]]) { g.beginPath(); g.rect(wx - w / 2, b, w, h); fill(`rgba(255,220,146,${0.12 + 0.8 * lit})`); ink(GOLD, 0.5 + 0.45 * lit, 0.9); seg(wx, b, wx, b + h, '23,34,63', 0.8, 0.8); }
    g.globalAlpha = 1;
  });
  /** 一辆木头车，两根车辕朝右 */
  const cart = (x, y, z, { lit = 1, tilt = 0, roll = 0 } = {}) => at(x, y, tilt, () => {
    g.scale(z, z); const a = 0.4 + 0.55 * lit;
    path([[-26, -36], [22, -36], [18, -18], [-22, -18]]); g.closePath(); fill('#26345a'); ink(PALE, a, 1.4); for (let n = 0; n < 6; n++) seg(-20 + n * 8, -35, -18 + n * 7, -19, PALE, a * 0.45, 0.7); seg(18, -21, 48, -15, PALE, a, 2.2); seg(-30, -37, 26, -37, PALE, a, 2.2);
    g.beginPath(); g.arc(-2, -14, 14, 0, TAU); fill('rgba(12,19,40,0.9)'); ring(-2, -14, 14, LAMP, a, 2.2); ring(-2, -14, 11.4, LAMP, a * 0.5, 0.7); for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU + roll; seg(-2, -14, -2 + Math.cos(t) * 12, -14 + Math.sin(t) * 12, LAMP, a, 0.9); } ell(-2, -14, 3, 3); fill(WOOD); ink(GOLD, a, 1);
  });
  /** 陶罐，底在 (0, 0)，高 94 */
  const pot = () => { g.beginPath(); g.moveTo(-15, -94); g.lineTo(15, -94); g.lineTo(12, -80); g.bezierCurveTo(48, -66, 40, -20, 16, 0); g.lineTo(-16, 0); g.bezierCurveTo(-40, -20, -48, -66, -12, -80); g.closePath(); fill('#6d503e'); ink('240,200,166', 1, 1.9); seg(-18, -94, 18, -94, '240,200,166', 1, 3); for (const y of [-62, -54, -30]) { const w = y === -30 ? 32 : 36; g.beginPath(); g.moveTo(-w, y); g.quadraticCurveTo(0, y + 8, w, y); ink('240,200,166', 0.55, 1); } };
  /** 一块木牌：树的牌子上刻树，屋子的刻屋子，道的那块是空白的，绳圈顶在 (x, y) */
  const tag = (x, y, r = 0, a = 1, mark = '') => at(x, y, r, () => {
    g.scale(1.25, 1.25); g.globalAlpha = a; g.beginPath(); g.moveTo(0, 14); g.quadraticCurveTo(-9, 4, 0, 0); g.quadraticCurveTo(9, 4, 0, 14); ink(LAMP, 0.95, 1.1); path([[-7, 12], [7, 12], [12, 18], [12, 44], [-12, 44], [-12, 18]]); g.closePath(); fill('#7a5f47'); ink('246,220,182', 1, 1.4); ell(0, 16, 1.6, 1.6); fill('#1a2747');
    if (mark === 'tree') { ell(0, 28, 6, 5.5); ink('255,240,212', 1, 1.5); seg(0, 33, 0, 41, '255,240,212', 1, 1.5); } if (mark === 'house') { path([[-8, 30], [0, 22], [8, 30]]); ink('255,240,212', 1, 1.5); path([[-5, 30], [-5, 40], [5, 40], [5, 30]]); ink('255,240,212', 1, 1.5); }
    g.globalAlpha = 1;
  });
  /** 几根线像手指一样伸过去，到 (tx, ty) 绕住一个半宽 rx、半高 ry 的东西；shut 合拢多少 */
  const grip = (x, y, tx, ty, rx, ry, k, shut) => {
    const e = tx < x ? -1 : 1;
    for (let n = -2; n <= 2; n++) {
      const v = n / 2, wrap = Math.abs(n), end = [tx + e * rx * (wrap === 2 ? 0.95 : wrap ? 0.1 : -1), ty + ry * (wrap === 2 ? Math.sign(n) * 0.62 : Math.sign(n) * 1.02)];
      const E = [lerp(end[0], tx - e * 3, shut), lerp(end[1], ty + n * 1.8, shut)], C1 = [x + e * 45, y + v * 14], C2 = [tx - e * rx * lerp(1.1, 0.8, shut), ty + v * ry * lerp(2.1, 0.9, shut)], pts = [];
      for (let m = 0; m <= 30; m++) { const t = (m / 30) * k, u = 1 - t; pts.push([0, 1].map((i) => u ** 3 * [x, y][i] + 3 * u * u * t * C1[i] + 3 * u * t * t * C2[i] + t ** 3 * E[i])); }
      path(pts); ink(LAMP, 0.95, 2.4); const [ex, ey] = pts.at(-1); ell(ex, ey, 2.6, 2.6); fill(`rgba(${LAMP},1)`);
    }
  };
  /** 两股拧在一起的金绳，f(x) 是中线高度 */
  const rope = (f, now, half, a = 1, amp = 5) => {
    if (a <= 0.01) return; const x0 = Math.max(L, 200 - half - 20), x1 = Math.min(R, 200 + half + 20);
    const line = (q) => { const pts = []; for (let x = x0; x <= x1; x += 3) pts.push([x, f(x) + q(x)]); return pts; };
    path(line(() => 0)); ink(GOLD, 0.16 * a, amp * 5); path(line(() => 0)); ink('92,72,40', a, amp * 2);
    for (const h of [0, Math.PI]) { path(line((x) => amp * Math.sin(x * 0.13 - now * 1.6 + h))); ink(h ? GOLD : '255,226,158', a, h ? 1.8 : 2.4); }
    for (const e of [-1, 1]) { path(line(() => e * (amp + 0.6))); ink(GOLD, 0.55 * a, 0.8); }
  };

  return {
    // 目光照到树，树就看见了；照到空圈，直直穿了过去
    see({ s, now, half }) {
      const H = 232, P = [200, 219], T = [84, 178], N = [312, 134], k = ramp(s, 2.2, 4.2), a = lerp(Math.atan2(T[1] - P[1], T[0] - P[0]) + TAU, Math.atan2(N[1] - P[1], N[0] - P[0]) + TAU, k);
      sky(0.8); hills(H, L, R, 0.8); ground(H); tufts(H + 10, 296, half);
      const open = ramp(s, 0.1, 1), far = lerp(150, 330, k) * open, w = 0.27; g.beginPath(); g.moveTo(...P); g.arc(P[0], P[1], far, a - w, a + w); g.closePath(); const q = g.createRadialGradient(P[0], P[1], 0, P[0], P[1], far + 1); q.addColorStop(0, `rgba(${LAMP},0.6)`); q.addColorStop(0.6, `rgba(${LAMP},0.24)`); q.addColorStop(1, `rgba(${LAMP},0)`); g.fillStyle = q; g.fill();
      tree(84, H + 2, 1.35, { lit: lerp(ramp(s, 0.5, 1.4), 0.8, k) });
      none(N[0], N[1], 38, 0.35 + 0.65 * k, now); folk(P[0], P[1], 7);
    },
    // 左边钟声一波一波传到，右边传来的线是平的
    hear({ s, now, p, half }) {
      const H = 232, P = [200, 219], b = p.on, k1 = ramp(s, 0.6, 2.8), k2 = ramp(s, 3, 4.6), sw = Math.sin(now * 3) * 0.05 * b; sky(0.9); hills(H, L, R, 0.7); ground(H); tufts(H + 10, 296, half);
      for (const x of [34, 126]) { g.beginPath(); g.rect(x - 4, 84, 8, H - 84); fill(WOOD); ink(PALE, 0.9, 1.2); path([[x - 13, H + 3], [x - 7, H - 9], [x + 7, H - 9], [x + 13, H + 3]]); g.closePath(); fill(WOOD); ink(PALE, 0.9, 1.1); } path([[18, 84], [22, 74], [138, 74], [142, 84]]); g.closePath(); fill(WOOD); ink(LAMP, 0.95, 1.4);
      haze(80, 150, 80, 0.35 * b, BRONZE);
      at(80, 84, sw, () => { ring(0, 8, 6, BRONZE, 1, 2.2); g.beginPath(); g.moveTo(-19, 14); g.lineTo(19, 14); g.quadraticCurveTo(24, 60, 33, 96); g.quadraticCurveTo(0, 84, -33, 96); g.quadraticCurveTo(-24, 60, -19, 14); g.closePath(); fill('#4a3b28'); ink(BRONZE, 1, 1.9); for (const y of [24, 42, 60]) { const w = 19 + (y - 14) * 0.13; seg(-w, y, w, y, BRONZE, 0.65, 0.9); } for (const y of [33, 51]) for (const x of [-13, -5, 5, 13]) { ell(x, y, 2.5, 2.5); fill(`rgba(${BRONZE},0.9)`); } g.beginPath(); g.arc(0, 74, 6, 0, TAU); ink(BRONZE, 0.9, 1.1); });
      // 声音的线：从钟到人是波，从空圈到人是平的
      for (let n = -2; n <= 2; n++) {
        const y0 = 150 + n * 13, pts = [], x0 = 133; for (let m = 0; m <= 60 * k1; m++) { const t = m / 60, x = lerp(x0, 190, t); pts.push([x, lerp(y0, 217 + n * 2, t) + Math.sin(t * 30 - now * 7 + n) * 6.5 * Math.sin(Math.PI * t) ** 0.6 * b]); } path(pts); ink(BRONZE, 0.95 * b, 1.7);
        const f = []; for (let m = 0; m <= 20 * k2; m++) { const t = m / 20; f.push([lerp(320 - Math.sqrt(38 * 38 - (n * 13) ** 2), 210, t), lerp(y0, 217 + n * 2, t)]); } path(f); ink(GOLD, 0.45 * b, 1);
      }
      none(320, 150, 38, 0.3 + 0.7 * k2, now); folk(P[0], P[1], 7 + 0.5 * Math.sin(now * 7) * b);
    },
    // 伸手：碰到罐子就握住，伸进空圈合拢来是空的
    touch({ s, now, half }) {
      const H = 232, P = [200, 172]; sky(0.9); hills(H, L, R, 0.7); ground(H); tufts(H + 10, 296, half);
      path([[172, H], [180, 184], [220, 184], [228, H]]); g.closePath(); fill('#1b2748'); ink(PALE, 0.8, 1.2); for (let n = 1; n < 5; n++) seg(180 - n * 1.6, 184 + n * 9, 220 + n * 1.6, 184 + n * 9, PALE, 0.25, 0.6);
      g.beginPath(); g.rect(44, 206, 78, H - 206); fill('#1b2748'); ink(PALE, 0.8, 1.2); for (const y of [213, 221]) seg(48, y, 118, y, PALE, 0.25, 0.6);
      const a = ramp(s, 0.2, 1.8), b = ramp(s, 2, 3.6), c = ramp(s, 3.8, 5.2) * (0.94 + 0.06 * Math.sin(now * 1.5));
      haze(83, 160, 74, 0.4 * a); at(83, 206, 0, pot); none(318, 158, 42, 1, now);
      grip(...P, 83, 162, 39, 40, a, 0); grip(...P, 318, 158, 27, 28, b, c); folk(...P, 7.5);
    },
    // 三口井放绳子，放不到底；再往下，三口井通到同一片光里
    well({ s, now, p, half }) {
      const cam = 400 * p.one, G = 74, E = 540, X = [84, 200, 316], W = 27; sky(0.9);
      g.save(); g.translate(0, -cam); hills(G, L, R, 0.8); g.fillStyle = '#141e3b'; g.fillRect(L, G, R - L, E - G + 40);
      for (let y = G + 16, n = 0; y < E + 20; y += 17, n++) { if (y < cam - 90 || y > cam + 310) continue; const pts = []; for (let x = L; x <= R; x += 14) pts.push([x, y + Math.sin(x * 0.03 + n * 1.7) * 3.5]); path(pts); ink(PALE, 0.27, 0.8); } seg(L, G, R, G, PALE, 0.9, 1.4);
      // 井底下那一片：没有边，也没有底
      const roof = (x) => { const d = Math.min(...X.map((c) => Math.abs(x - c))); return E + 10 - 16 * ease(1 - (d - W) / 26) + Math.sin(x * 0.05) * 3; };
      const lid = []; for (let x = L; x <= R; x += 5) lid.push([x, roof(x)]); path(lid); g.lineTo(R, 1300); g.lineTo(L, 1300); g.closePath(); const q = g.createLinearGradient(0, E - 10, 0, E + 130); q.addColorStop(0, '#4a4133'); q.addColorStop(1, '#a88a50'); g.fillStyle = q; g.fill(); path(lid); ink(GOLD, 0.95, 1.5);
      for (const x of X) { const d = g.createLinearGradient(0, G, 0, E); d.addColorStop(0, '#0b1226'); d.addColorStop(0.35, '#04070f'); d.addColorStop(0.75, '#0b0f1c'); d.addColorStop(1, '#4a4133'); g.fillStyle = d; g.fillRect(x - W, G - 1, W * 2, E - G + 4); for (const e of [-1, 1]) { seg(x + e * W, G, x + e * W, E - 5, PALE, 0.95, 1.5); for (let y = G + 9; y < E - 12; y += 13) seg(x + e * W, y, x + e * (W + 7), y, PALE, 0.5, 0.9); } }
      for (const [x, v, t, r] of MOTES) { const y = E + 14 + ((v * 230 - now * 5) % 230 + 230) % 230; ell(x + Math.sin(now * 0.5 + t) * 5, y, r, r); fill(`rgba(255,236,190,${0.75 * p.one * Math.sin((Math.PI * (y - E - 14)) / 230)})`); }
      X.forEach((x, n) => {
        const y = lerp(G + 10, 232 + n * 9 - 9, p.drop) + lerp(0, 385, p.one) + Math.sin(now * 0.8 + n) * 2, w = Math.sin(now * 0.9 + n * 2) * 2.5; // 坠子还在往下
        for (const e of [-1, 1]) seg(x + e * 20, G, x + e * 12, G - 27, PALE, 0.95, 2); seg(x - 17, G - 25, x + 17, G - 25, LAMP, 1, 3);
        g.beginPath(); g.moveTo(x, G - 24); g.quadraticCurveTo(x + w, (y + G) / 2, x + w, y); ink(LAMP, 1, 1.5); path([[x + w - 4, y], [x + w + 4, y], [x + w + 7, y + 13], [x + w, y + 21], [x + w - 7, y + 13]]); g.closePath(); fill(WOOD); ink(LAMP, 1, 1.4);
        folk(x - 36, G - 7, 5);
      });
      g.restore();
    },
    // 月光下的石头上面亮、下面暗；它上下一个样
    sides({ s, now, half }) {
      const H = 236, X = 104, Y = 178, N = [298, 164], k = ramp(s, 0.4, 4.6), mx = lerp(120, 200, k); sky(0.9); hills(H, L, R, 0.7); ground(H); tufts(H + 12, 296, half);
      moon(mx, 22, 1, 0);
      for (const [tx, ty, w] of [[X, Y + 5, 11], [N[0], N[1] + 70, 11]]) for (let n = -4; n <= 4; n++) { const ex = tx + n * w, q = 21 / Math.hypot(ex - mx, ty - 22), e = lerp(q, 1, k); seg(lerp(mx, ex, q), lerp(22, ty, q), lerp(mx, ex, e), lerp(22, ty, e), LAMP, 0.32, 0.9); } // 石头挡得住，它挡不住
      ell(X - 6, H + 3, 78, 9); fill('rgba(4,7,16,0.85)');
      const stone = [[-62, 57], [-66, 28], [-52, -10], [-26, -40], [6, -50], [36, -38], [58, -6], [64, 32], [58, 57]].map(([a, b]) => [X + a, Y + b]); path(stone); g.closePath(); const q = g.createLinearGradient(X + 12, Y - 50, X - 4, Y + 52); const lit = (a, b) => `rgb(${a.map((v, i) => Math.round(lerp(b[i], v, k)))})`; q.addColorStop(0, lit([223, 232, 255], [44, 58, 96])); q.addColorStop(0.3, lit([133, 150, 194], [36, 48, 82])); q.addColorStop(0.6, '#26345a'); q.addColorStop(1, '#060a16'); g.fillStyle = q; g.fill(); path(stone); g.closePath(); ink(PALE, 0.7, 1.2);
      g.save(); path(stone); g.closePath(); g.clip(); for (let n = 0; n < 26; n++) { const y = Y - 2 + n * 2.4; for (let m = 0; m < 9; m++) { const x = X - 62 + m * 15 + (n % 2) * 7; seg(x, y, x + 9, y + 3, '4,7,16', 0.1 + n * 0.02, 0.9); } } path([[X - 8, Y - 48], [X - 2, Y - 14], [X - 20, Y + 18]]); ink('20,30,56', 0.6, 1.1); path([[X + 34, Y - 38], [X + 26, Y - 6], [X + 40, Y + 22]]); ink('20,30,56', 0.6, 1.1); g.restore();
      // 它：从上到下一样匀
      const r = 54; haze(...N, 120, 0.3); ell(...N, r, r); fill(`rgba(${GOLD},${0.3 + 0.03 * Math.sin(now * 1.4)})`); none(...N, r, 1, now, '255,226,158');
      for (const [x, v, t, d] of MOTES.slice(0, 80)) { const u = t + now * 0.08, f = Math.sqrt(v) * r * 0.92; ell(N[0] + Math.cos(u) * f, N[1] + Math.sin(u) * f, d * 0.8, d * 0.8); fill('rgba(255,238,196,0.75)'); }
    },
    // 一根没有头尾的长绳：木牌挂不上去；后来绳子自己也散了
    strand({ s, now, p, B, half }) {
      const H = 232, f = (x) => 96 + 13 * Math.sin(x * 0.012 + 0.6) + 2 * Math.sin(now * 0.8 + x * 0.02), out = p.gone; sky(1); hills(H, L, R, 0.7); ground(H); tufts(H + 12, 296, half, 0.3);
      for (const [x, z] of [[-90, 1.1], [68, 1.15], [500, 1.1]]) { tree(x, H + 2, z); tag(x + 20, H - 62, 0.06 * Math.sin(now + x), 1, 'tree'); } for (const [x, z] of [[-200, 1.1], [334, 1.15], [630, 1.1]]) { house(x, H + 2, z); tag(x - 40, H - 37, 0.06 * Math.sin(now + x), 1, 'house'); }
      for (const [x, y, r, t] of [[172, 252, 1.35, 3], [236, 262, 1.75, 4.6], [150, 262, -1.5, 6.2]]) tag(x, y, r, B.p.gone ? 1 : ramp(s, t, t + 0.4)); // 掉下来的，越积越多
      rope(f, now, half, 1 - ease(out * 1.7));
      // 木牌一块块挂上去，一块块滑下来
      const live = p.tag * (1 - ease(out * 3)); if (live > 0.02) for (const [x, o] of [[152, 0.35], [226, 0.85]]) { const t = ((now * 0.2 + o) % 1), e = x > 200 ? 1 : -1, y0 = f(x) - 4, d = cl((t - 0.3) / 0.7), y = t < 0.22 ? lerp(y0 + 60, y0, ease(t / 0.22)) : y0 + d ** 1.5 * 118, X = x + d * 16 * e; if (d > 0.08) for (const q of [-9, 0, 9]) seg(X + q, y - 6, X + q - e * 2, Math.max(y0 + 12, y - 34), LAMP, 0.6 * live * (1 - d), 1.2); tag(X, y, d * 1.5 * e, live * Math.min(1, t * 8, (1 - t) * 8)); }
      if (out > 0.01) { for (let n = 0; n < 5; n++) haze(L + 130 + n * 245, 100, 200, 0.2 * out); for (const [x, v, t, r] of MOTES) for (const m of [0, 1]) { const X = x + m * 2.6, d = (v - 0.5) * 190 * out * (m ? 0.6 : 1) + Math.sin(now * 0.6 + t + m * 2) * 5 * out; if (Math.abs(X - 200) > half + 20) continue; ell(X + Math.cos(t) * 26 * out, f(X) + d, r * 1.1, r * 1.1); fill(`rgba(255,226,158,${cl(out * 5) * lerp(1, 0.6, out)})`); } }
    },
    // 一团雾：好像是山，好像是罐子，好像是树，都没有成形
    mist({ now, half }) {
      const H = 236, T = 4.6, u = now / T + 0.5, n = Math.floor(u), v = u - n, k = 0.87 * Math.sin(Math.PI * v) ** 0.7, S = SHAPES[n % 3]; sky(0.7); hills(H, L, R, 0.45); ground(H, 0.5);
      haze(200, 146, 170, 0.35 + 0.08 * Math.sin(now * 1.2));
      for (let m = 0; m < 11; m++) { const y = 74 + m * 16, pts = [], o = now * (m % 2 ? 7 : -6); for (let x = Math.max(L, 200 - half - 12); x <= Math.min(R, 200 + half + 12); x += 8) pts.push([x, y + Math.sin((x + o) * 0.021 + m * 1.9) * 7 + Math.sin((x - o) * 0.043 + m) * 3]); path(pts); ink(m % 3 ? PALE : GOLD, 0.2, 1); }
      FOG.forEach(([a, b, t, w], i) => { const [x, y] = S[i], q = ease(cl(k * 1.25 - w * 0.25)), X = lerp(200 + a, x, q) + Math.sin(now * 0.9 + t) * 4.5, Y = lerp(146 + b, y, q) + Math.cos(now * 0.8 + t) * 4.5, r = 1.1 + w * 1.1; ell(X, Y, r, r); fill(`rgba(255,226,158,${0.5 + 0.4 * q})`); });
    },
    // 迎着它走：它从地平线外、从天上来，望不到头
    meet({ s, now, half }) {
      const Hz = 128, go = now * 1.5; sky(1); hills(Hz, L, R, 0.8); g.fillStyle = LAND; g.fillRect(L, Hz, R - L, 700); seg(L, Hz, R, Hz, PALE, 0.6, 1);
      for (const [x, v, w] of PEBBLES) { const z = 1 + (((v * 14 - go) % 14) + 14) % 14, X = 200 + (x * 60) / z, y = Hz + 150 / z; if (Math.abs(x) < 2.1 || Math.abs(X - 200) > half + 20 || y > 300) continue; const h = (9 + w * 7) / z, a = cl((14 - z) / 5) * 0.7; for (const d of [-0.5, 0, 0.5]) seg(X, y, X + d * h, y - h, PALE, a, 0.9); }
      // 一段在地上，由近到远；一段升到天上，越来越细
      const mid = (z) => [200 + 50 * Math.sin(3.4 / z) / Math.sqrt(z), Hz + 158 / z, 50 / z + 2.4], pts = []; for (let z = 0.9; z < 34; z *= 1.05) pts.push(mid(z));
      const [hx] = pts.at(-1); const up = ramp(s, 1.2, 6); for (let t = 0.01; t <= up; t += 0.01) pts.push([hx + Math.sin(t * 7.5) * (90 * t * (1 - t * 0.4)), Hz + 4 - 270 * t, 3.8 * (1 - t * 0.7)]); // 走着走着，前面又露出一段
      const wide = (m) => { path([...pts.map(([x, y, w]) => [x - w * m, y]), ...pts.map(([x, y, w]) => [x + w * m, y]).reverse()]); g.closePath(); };
      haze(hx, Hz, 130, 0.45); wide(2.1); fill(`rgba(${GOLD},0.13)`); wide(1.35); fill(`rgba(${GOLD},0.22)`); wide(1); fill('rgba(214,176,100,0.85)');
      for (const m of [-1, -0.45, 0.1, 0.6, 1]) { path(pts.map(([x, y, w]) => [x + w * m, y])); ink('255,236,190', Math.abs(m) === 1 ? 0.95 : 0.4, Math.abs(m) === 1 ? 1.3 : 0.8); }
      for (let n = 0; n < 34; n++) { const u = ((n / 34 - now * 0.07) % 1 + 1) % 1, i = Math.min(pts.length - 1, Math.floor(u * pts.length)), [x, y, w] = pts[i], r = Math.min(3, 0.9 + w * 0.05); ell(x + w * 0.7 * Math.sin(n * 2.4), y, r, r * 0.8); fill('rgba(255,248,226,0.95)'); } // 朝着人流过来
      folk(200, 238, 7.5);
    },
    // 跟着它走，再退到很远：两边都望不到边
    follow({ now, p, half }) {
      const z = lerp(1.7, 0.25, p.far), off = now * 26, Y = (x) => 62 * Math.sin(x * 0.0085) + 34 * Math.sin(x * 0.0037 + 1), base = 128, y0 = Y(off) * (1 - p.far * 0.9); sky(1); g.save(); g.translate(0, 34 * p.far); hills(238, L, R, 0.9); ground(238); g.restore();
      const a = Math.max(L, 200 - half - 20), b = Math.min(R, 200 + half + 20), line = (d, w = 0) => { const pts = []; for (let x = a; x <= b; x += 4) { const X = (x - 200) / z + off; pts.push([x, base + (Y(X) - y0) * z + d + w * Math.sin(X * 0.03 + d) * z]); } path(pts); };
      const W = lerp(17, 8, p.far); line(0); ink(GOLD, 0.13, W * 5); line(0); ink(GOLD, 0.22, W * 2.8); line(0); ink('190,154,88', 1, W * 2); for (const m of [-1, -0.5, 0, 0.5, 1]) { line(m * W, 3); ink('255,236,190', Math.abs(m) === 1 ? 1 : 0.45, Math.abs(m) === 1 ? 1.4 : 0.8); }
      for (let n = -30; n < 40; n++) { const X = n * 60 * (0.42 / z + 0.35) + ((now * 60) % (60 * (0.42 / z + 0.35))), x = 200 + X * z; if (x < a || x > b) continue; ell(x, base + (Y(X + off) - y0) * z + Math.sin(n * 2.4) * W * 0.6, 1.8, 1.5); fill('rgba(255,248,226,0.95)'); }
      const py = base + (Y(off) - y0) * z; for (let n = 1; n < 9; n++) { const X = -n * 15, x = 200 + X * lerp(1, 0.6, p.far); folk(x, base + (Y((x - 200) / z + off) - y0) * z - W - 8, 2.6 - n * 0.2, 0.7 - n * 0.075); } folk(200, py - W - 8, 7);
    },
    // 从远古来的那根金绳握在手里，再一根根接到今天的东西上
    rein({ s, now, half }) {
      const H = 238, P = [200, 212], hold = ramp(s, 0.2, 2), T = [['cart', 62, 1.1, -0.3, 0], ['jar', 128, 1, 0.42, 1], ['tree', 272, 0.95, 0.34, 2], ['house', 344, 1.05, -0.24, 3], ['tree', -40, 1.1, -0.36, 3], ['house', -120, 1.1, 0.24, 4], ['cart', 446, 1.1, 0.28, 4], ['jar', 516, 1, -0.4, 5], ['house', 592, 1.1, 0.22, 5], ['jar', -200, 1, 0.4, 5], ['tree', -280, 1.1, 0.3, 6], ['tree', 680, 1.1, -0.3, 6]]; sky(0.9); hills(H, L, R, 0.7); ground(H); tufts(H + 14, 298, half, 0.3);
      haze(200, -10, 170, 0.75); const top = [], n0 = 40; for (let m = 0; m <= n0 * hold; m++) { const t = m / n0; top.push([200 + Math.sin(t * 9 - now * 0.7) * 11 * (1 - t), lerp(-110, P[1], t)]); } if (top.length > 1) { path(top); ink(GOLD, 0.2, 11); path(top); ink('255,226,158', 1, 3); }
      for (const [kind, x, z, tilt, o] of T) {
        if (Math.abs(x - 200) > 160 && Math.abs(x - 200) > half - 12) continue; const k = ramp(s, 1.9 + o * 0.45, 3.2 + o * 0.45), r = tilt * (1 - k) + 0.06 * Math.sin(now * 2.4 + x) * (1 - k), opt = { lit: lerp(0.4, 1, k), tilt: r }, y = H + 1;
        const hook = { cart: [44 * z, -20], jar: [0, -46], tree: [0, -76 * z], house: [0, -52 * z] }[kind], e = x < 200 ? 1 : kind === 'cart' ? 1 : -1, hx = x + (kind === 'cart' ? e * hook[0] : hook[0]) - hook[1] * Math.sin(r), hy = y + hook[1] * Math.cos(r);
        haze(x, y - 26, 58, 0.4 * k); if (kind === 'cart') cart(x, y, z, opt); else if (kind === 'tree') tree(x, y, z, opt); else if (kind === 'house') house(x, y, z, opt); else at(x, y, r, () => jar(0, 0, 46, 0.7 + 0.3 * k));
        const q = ramp(s, 1.4 + o * 0.45, 2.4 + o * 0.45), far = Math.abs(hx - 200), C = [(hx + 200) / 2, Math.min(hy, P[1]) - 18 - far * 0.13], pts = []; for (let m = 0; m <= 24 * q; m++) { const t = m / 24, u = 1 - t; pts.push([u * u * P[0] + 2 * u * t * C[0] + t * t * hx, u * u * P[1] + 2 * u * t * C[1] + t * t * hy]); } if (pts.length > 1) { path(pts); ink(GOLD, 1, 1.8); ell(...pts.at(-1), 2.4, 2.4); fill('rgba(255,226,158,1)'); }
      }
      sage(...P, 8, now);
    },
    // 从今天往回走：屋子、树、山一样样没有了，只留下虚线，最后是最初的那片光
    back({ s, now, half }) {
      const H = 224, a = ramp(s, 0.9, 2.3), b = ramp(s, 2.3, 3.8), c = ramp(s, 3.8, 5.2), d = ramp(s, 4.8, 7); sky(1 - 0.35 * d);
      const dash = (pts, k) => { if (k <= 0.01) return; g.setLineDash([4, 5]); path(pts); ink('236,242,255', 0.85 * k, 1.6); g.setLineDash([]); };
      const HILL = [[-420, 214], [-330, 150], [-250, 196], [-150, 132], [-60, 200], [18, 160], [92, 92], [150, 150], [196, 172], [262, 104], [336, 176], [410, 196], [500, 128], [590, 190], [680, 138], [820, 210]];
      if (c < 0.99) { const y = (v) => lerp(v, H, c); path([[L, H], ...HILL.map(([x, v]) => [x, y(v)]), [R, H]]); g.closePath(); g.globalAlpha = 1 - c; fill('#182548'); g.globalAlpha = 1; for (let n = 0; n < 4; n++) { path(HILL.map(([x, v]) => [x, Math.min(H, y(v) + n * 9)])); ink(PALE, (n ? 0.25 : 0.95) * (1 - c), n ? 0.7 : 1.4); } }
      g.globalAlpha = 1 - d; ground(H); g.globalAlpha = 1;
      if (d > 0) { const q = g.createRadialGradient(200, 158, 0, 200, 158, 330); q.addColorStop(0, `rgba(255,226,158,${0.9 * d})`); q.addColorStop(0.22, `rgba(${GOLD},${0.42 * d})`); q.addColorStop(0.55, `rgba(${GOLD},${0.13 * d})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.save(); g.translate(200, 158); g.scale(1.7, 1); g.translate(-200, -158); g.fillStyle = q; g.fillRect(-130, -172, 660, 660); g.restore(); for (let n = 0; n < 4; n++) { const t = (now * 0.12 + n / 4) % 1; ell(200, 158, 30 + t * 260, 18 + t * 150); ink('255,238,196', 0.5 * d * Math.sin(Math.PI * t), 1.2); } }
      dash(HILL, c);
      for (const [x, z] of [[-190, 1.1], [-62, 1], [136, 0.95], [268, 1.05], [470, 1.1], [640, 1]]) { if (b < 0.99) { g.globalAlpha = 1 - b; tree(x, H + 2, z * lerp(1, 0.25, b)); g.globalAlpha = 1; } dash(Array.from({ length: 33 }, (_, n) => { const t = Math.PI / 2 + 0.12 + (n / 32) * (TAU - 0.24); return [x + Math.cos(t) * 29 * z, H - 54 * z + Math.sin(t) * 24 * z]; }), b); for (const e of [-1, 1]) dash([[x + e * 3, H - 30 * z], [x + e * 4, H]], b); }
      for (const [x, z] of [[-122, 1.1], [68, 1.15], [340, 1.15], [560, 1.1], [-280, 1.1]]) { if (a < 0.99) house(x, H + 2, z, { a: 1 - a }); const o = ([u, v]) => [x + u * z, H + v * z]; dash([[-24, 0], [-24, -30], [-33, -30], [-19, -50], [19, -50], [33, -30], [24, -30], [24, 0]].map(o), a); }
    },
    // 渔网的总绳一拉起来，网眼就都张开了
    net({ s, now, half }) {
      const H = 240, A = 84, Z = 366, k = ramp(s, 0.6, 5), top = 58, sag = lerp(172, 7, k), P = [36, H - 12]; sky(1); hills(H, L, R, 0.8); ground(H); tufts(H + 12, 298, half, 0.3); haze(225, 150, 170, 0.32 * k);
      const ry = (x) => { const t = (x - A) / (Z - A); return top + sag * 4 * t * (1 - t); };
      for (const x of [A, Z]) { g.beginPath(); g.rect(x - 4, top - 6, 8, H - top + 6); fill(WOOD); ink(PALE, 0.95, 1.3); for (let y = top + 14; y < H - 8; y += 22) seg(x - 3, y, x + 3, y + 2, PALE, 0.4, 0.7); }
      const C = 14, N = 9, node = (i, j) => { const u = (i + (j % 2) * 0.5) / C, full = lerp(A + 8, Z - 8, cl(u, 0, 1)), x = lerp(225 + (u - 0.5) * 96 + Math.sin(i * 2.3 + j * 1.9) * 9, full, k), y = ry(x) + (j / N) * 146 * lerp(0.3, 1, k) + Math.sin(now * 1.1 + i * 0.5 + j * 0.3) * 1.6 * k; return [x, Math.min(y, H - 1 - 9 * (1 - k) * Math.abs(Math.sin(i * 1.7 + j * 2.9)))]; };
      g.beginPath(); for (let j = 0; j < N; j++) for (let i = 0; i <= C; i++) { const o = j % 2, a = node(i, j); for (const m of [o ? i : i - 1, o ? i + 1 : i]) { if (m < 0 || m > C - (o ? 0 : 1) || (o && i === C)) continue; const b = node(m, j + 1); g.moveTo(...a); g.lineTo(...b); } } ink(LAMP, 0.9, 1.1);
      for (let j = 1; j <= N; j++) for (let i = 0; i <= C - (j % 2); i++) { const [x, y] = node(i, j); ell(x, y, 1.6, 1.6); fill(`rgba(255,226,158,${0.4 + 0.6 * k})`); }
      { const low = []; for (let i = 0; i < C; i++) low.push(node(i, N)); path(low); ink(LAMP, 0.95, 1.6); for (const [x, y] of low) { ell(x, y + 3.5, 2.6, 3.4); fill(WOOD); ink(PALE, 0.95, 1); } }
      // 总绳：从人手里上去，绕过木杆，横过整张网
      const main = [[P[0], P[1]], [A, top]]; for (let x = A; x <= Z; x += 4) main.push([x, ry(x)]); main.push([Z, top], [Z + 20, H - 8]); path(main); ink(GOLD, 0.2, 11); path(main); ink('255,226,158', 1, 3.2); for (const x of [A, Z]) { ell(x, top, 6, 6); fill(WOOD); ink(GOLD, 1, 1.6); }
      seg(Z + 21, H - 14, Z + 18, H + 5, '92,112,166', 1, 5); ring(Z + 20, H - 8, 3.4, GOLD, 1, 1.6); // 另一头拴在木桩上
      sage(...P, 8, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
