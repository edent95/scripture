// 《约伯记》第 3–41 章（诗和辩论）共用的布景：灰堆上坐着的几点光、上面来的光、旋风、夜空的星。第 1、2、42 章是「讲成故事」，人物布景在 job-stage.js。
// 谁是哪种光（全书一致）：约伯 = 金；以利法 = 橙；比勒达 = 青；琐法 = 淡紫；以利户 = 淡绿、小一点；上帝 = 上面来的暖白光，没有轮廓，不画来源；
// 别的人 = 蓝白；恶人与害人的 = 红；死人与阴间 = 只剩一圈暗的光。撒旦在这几章不出场，不画。
import { GOLD, LAMP, PALE, R, L, TAU, cl, lerp, seeded } from './kit.js';
import { props } from './analects-kit.js';

export const ELIPHAZ = '244,164,96', BILDAD = '112,214,206', ZOPHAR = '196,164,236', ELIHU = '164,226,150', HOLY = '255,246,222', RED = '226,104,80', ASH = '150,150,164';
export const FRIENDS = [ELIPHAZ, BILDAD, ZOPHAR];
const RND = (() => { const r = seeded(331); return Array.from({ length: 300 }, () => [r(), r(), r(), r()]); })();
const mod = (a, m) => ((a % m) + m) % m;

export function jobProps(K) {
  const { g, at, ell, fill, ink, jar, light, path, ring, seg, shout } = K;
  const { glow, dim, ground, bez, part, along, rays, tree } = props(K); // 通用的几样；中国的屋、席、竹简不要拿来用
  /** 一堆灰：顶在 (x, y)，半宽 w */
  const heap = (x, y, w = 74, h = 26) => {
    const top = (u) => y + h * (1 - Math.cos(cl(Math.abs(u)) * Math.PI / 2)) * 1.0 + Math.sin(u * 9) * 1.6, pts = []; for (let u = -1; u <= 1.001; u += 0.08) pts.push([x + u * w, top(u)]);
    path(pts); g.lineTo(x + w, y + h + 2); g.lineTo(x - w, y + h + 2); g.closePath(); fill('#232b42'); path(pts); ink(ASH, 0.85, 1.2);
    for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n], u = (a - 0.5) * 1.8, t = top(u); ell(x + u * w, lerp(t + 2, y + h, b), 0.7 + c * 1.5, 0.6 + c * 0.6); fill(`rgba(${ASH},${0.25 + c * 0.35})`); }
    path([[x + w * 0.34, y + h * 0.5], [x + w * 0.45, y + h * 0.36], [x + w * 0.52, y + h * 0.56]]); g.closePath(); fill('#5a4034'); ink('206,150,110', 0.8, 0.8); // 一块瓦片（2:8）
  };
  /** 一个人：r 大小，talk 正在说话（往外的弧），a 浓淡 */
  const soul = (x, y, r, c, now, { a = 1, talk = 0 } = {}) => { if (a <= 0.01) return; light(x, y, r * (1 + 0.05 * Math.sin(now * 2 + x)), c, a); if (talk > 0.02) shout(x, y, talk * a, 46, c); };
  /** 灰堆上的那一场：约伯在灰堆顶 (200, 176)，三个朋友坐在左边一排，以利户站在右后面。
   *  who：谁在说话 0 没有 1 约伯 2 以利法 3 比勒达 4 琐法 5 以利户；elihu 以利户看得见多少；near 三个朋友靠多近（1 坐在旁边，0 退远）；job 约伯有多亮 */
  const circle = (now, { who = 0, elihu = 0, near = 1, job = 1, talk = 1 } = {}) => {
    ground(214); heap(200, 186);
    FRIENDS.forEach((c, n) => soul(lerp(-10, 66, near) + n * 27, 205 + (n % 2) * 6, 4.4, c, now, { talk: who === n + 2 ? talk : 0, a: who === n + 2 || !who ? 1 : 0.72 }));
    soul(318, 203, 3.7, ELIHU, now, { a: elihu * (who === 5 || !who ? 1 : 0.72), talk: who === 5 ? talk : 0 });
    soul(200, 177, 5, GOLD, now, { a: job, talk: who === 1 ? talk : 0 });
  };
  /** 上面来的光：a 浓淡，x 落在哪里。上帝只这样画 */
  const above = (a, x = 200, y = 210) => { if (a <= 0.01) return; g.save(); const q = g.createLinearGradient(0, -120, 0, y); q.addColorStop(0, `rgba(${HOLY},${0.62 * cl(a)})`); q.addColorStop(1, `rgba(${HOLY},0)`); g.beginPath(); g.moveTo(x - 34, -420); g.lineTo(x + 34, -420); g.lineTo(x + 120, y); g.lineTo(x - 120, y); g.closePath(); g.fillStyle = q; g.fill(); g.restore(); glow(x, -30, 190, 120, HOLY, 0.5 * a); };
  /** 旋风（38:1、40:6）：脚在 (x, y)，高 h；a 有多大。里面透出没有轮廓的光 */
  const whirl = (x, y, h, a, now) => {
    if (a <= 0.01) return; glow(x, y - h * 0.62, h * 0.62, h * 0.6, HOLY, 0.6 * a);
    for (let n = 0; n < 30; n++) { const u = n / 29, w = lerp(7, h * 0.52, u ** 1.35), yy = y - u * h, sway = Math.sin(now * 0.9 + u * 3.4) * 9 * u, t = now * (2.6 - u) + n * 1.7; for (const m of [0, 1]) { ell(x + sway, yy, w, w * 0.2, 0, t + m * 3.1, t + m * 3.1 + 2.2); ink(m ? PALE : HOLY, a * (0.32 + 0.4 * RND[n][0]), 0.8 + RND[n][1]); } }
    for (let n = 0; n < 40; n++) { const u = mod(now * 0.22 + RND[n + 60][0], 1), w = lerp(12, h * 0.6, u), t = now * 2.4 + n; ell(x + Math.cos(t) * w, y - u * h + Math.sin(t) * w * 0.2, 1, 1); fill(`rgba(${HOLY},${a * 0.7 * Math.sin(Math.PI * u)})`); }
  };
  /** 星座：大熊座 bear、猎户座 orion、昴星团 pleiades，中心 (x, y)。lit 连线亮了多少 */
  const SKY = { bear: [[[-44, 4], [-27, -5], [-12, -3], [4, 2], [9, 17], [33, 14], [35, -3]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]], orion: [[[-17, -30], [15, -26], [-6, 1], [0, -2], [6, -5], [-13, 30], [18, 26]], [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6]]], pleiades: [[[-10, 3], [-3, -5], [3, 3], [9, -3], [-5, 9], [14, 4], [2, 11]], []] };
  const stars = (name, x, y, k = 1, lit = 1, now = 0) => { const [p, e] = SKY[name]; for (const [m, n] of e) seg(x + p[m][0] * k, y + p[m][1] * k, x + p[n][0] * k, y + p[n][1] * k, LAMP, 0.5 * lit, 0.8); p.forEach(([u, v], n) => light(x + u * k, y + v * k, (1.5 + (n % 3) * 0.35) * (1 + 0.1 * Math.sin(now * 2 + n)), LAMP, 0.6 + 0.4 * lit)); };
  /** 帐篷：底边中点 (x, y)，半宽 w；lit 里面的灯 */
  const tent = (x, y, w, lit = 1, a = 1) => dim(a, () => { const h = w * 0.72; path([[x - w, y], [x - w * 0.5, y - h * 0.82], [x, y - h], [x + w * 0.5, y - h * 0.82], [x + w, y]]); g.closePath(); fill('#1d2743'); ink(PALE, 0.9, 1.2); for (let n = -3; n <= 3; n++) seg(x + n * w * 0.13, y - h * (1 - Math.abs(n) * 0.055), x + n * w * 0.27, y, PALE, 0.2, 0.6); path([[x - w * 0.16, y], [x, y - h * 0.62], [x + w * 0.16, y]]); g.closePath(); fill(lit > 0.02 ? `rgba(${ELIPHAZ},${0.25 + 0.5 * cl(lit)})` : '#060a16'); ink(GOLD, 0.7, 0.9); glow(x, y - h * 0.2, w * 0.6, h * 0.6, ELIPHAZ, 0.35 * lit); for (const e of [-1, 1]) { seg(x + e * w * 0.5, y - h * 0.82, x + e * w * 1.24, y + 1, PALE, 0.4, 0.7); seg(x + e * w * 1.24, y + 2, x + e * w * 1.2, y - 5, GOLD, 0.7, 1.4); } });
  /** 地底下：地面线 y 以下是阴间，暗的一圈圈光停在里面 */
  const below = (y, now, a = 1, n = 22) => dim(a, () => { g.fillStyle = '#04060e'; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, PALE, 0.6, 1.1); for (let m = 0; m < n; m++) { const [u, v, w] = RND[m + 120]; ring(-160 + u * 720, y + 26 + v * 84 + Math.sin(now * 0.4 + m) * 1.4, 2.6 + w * 1.4, LAMP, 0.32, 0.9); } });
  /** 天平（6:2、31:6）：横梁中点 (x, y)，tilt 正数右边沉 */
  const scale = (x, y, w, tilt = 0) => { seg(x, y, x, y + w * 1.15, GOLD, 0.95, 2.2); ell(x, y + w * 1.15, w * 0.3, 3.2); fill('#3a3524'); ink(GOLD, 0.9, 1); const dx = Math.cos(tilt) * w, dy = Math.sin(tilt) * w, P = [[x - dx, y - dy], [x + dx, y + dy]]; seg(...P[0], ...P[1], GOLD, 1, 2); for (const [u, v] of P) { for (const e of [-1, 1]) seg(u, v, u + e * w * 0.26, v + w * 0.5, PALE, 0.7, 0.8); g.beginPath(); g.ellipse(u, v + w * 0.5, w * 0.28, w * 0.1, 0, 0, Math.PI); g.closePath(); fill('#3a3524'); ink(GOLD, 0.95, 1.1); } return P.map(([u, v]) => [u, v + w * 0.5]); };
  return { glow, dim, ground, bez, part, along, rays, tree, heap, soul, circle, above, whirl, stars, tent, below, scale, jar, at, TAU };
}
