// 《薄伽梵歌》第 9 章故事版的画面：王者之秘。黑天 = 青蓝光加细环（不画样子），他遍布世界时用同一种青蓝；阿周那 = 金光；别的人 = 蓝白光。
// 画的都是经文自己举的：虚空里的风、劫末收回劫初放出、祭火、太阳和雨、一片叶子一朵花一个果子一点水。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, makeFilm } from './kit.js';
import { KRISHNA, RED, RND, SILVER, TAMAS, gita } from './bhagavad-gita-kit.js';

export const BEATS = [
  { at: '战车还停在两军之间', set: 'cabin', dur: 6, p: { say: 1 } },
  { at: '这整个世界都被', set: 'land', dur: 6.5, p: { fill: 1 } },
  { at: '他维持众生、生出众生', set: 'within', dur: 6.5, p: { on: 1 } },
  { at: '就像流遍各处的大风', set: 'wind', dur: 6, p: { on: 1 } },
  { at: '一切众生都回归我的原质', set: 'kalpa', dur: 7, p: { out: 0 } },
  { at: '我再把它们放出来', set: 'kalpa', dur: 7, p: { out: 1 } },
  { at: '像局外人一样安坐', set: 'turning', dur: 6, p: { on: 1 } },
  { at: '愚昧的人轻视我', set: 'driver', dur: 6.5, p: { on: 1 } },
  { at: '把我当作一，或当作多', set: 'many', dur: 7, p: { on: 1 } },
  { at: '我是酥油，我是祭火', set: 'rite', dur: 7, p: { on: 1 } },
  { at: '我留住雨水又降下雨水', set: 'rain', dur: 7.5, p: { on: 1 } },
  { at: '到了天王因陀罗的世界', set: 'heaven', dur: 6.5, p: { up: 1, fall: 0 } },
  { at: '又重新进入凡人的世界', set: 'heaven', dur: 7, p: { up: 1, fall: 1 } },
  { at: '我会替他们照管', set: 'keep', dur: 6.5, p: { on: 1 } },
  { at: '拜别的神的人呢', set: 'smoke', dur: 6.5, p: { on: 1 } },
  { at: '敬奉诸神的去诸神那里', set: 'ways', dur: 7, p: { on: 1 } },
  { at: '一片叶子、一朵花', set: 'leaf', dur: 7, p: { on: 1 } },
  { at: '都把它当作献给我的供品', set: 'offer', dur: 7, p: { on: 1 } },
  { at: '我对一切众生都一样', set: 'same', dur: 7, p: { on: 1 } },
  { at: '行为极恶的人', set: 'turn', dur: 7, p: { on: 1 } },
  { at: '即使是出身卑贱的人', set: 'steps', dur: 7, p: { on: 1 } },
  { at: '你就会来到我这里', set: 'cabin', dur: 6.5, p: { say: 0, come: 1 } },
];
const ON = { on: 0 };
const START = {
  cabin: { say: 0, come: 0 }, land: { fill: 0 }, within: ON, wind: ON, kalpa: { out: 1 }, turning: ON, driver: ON, many: ON, rite: ON, rain: ON,
  heaven: { up: 0, fall: 0 }, keep: ON, smoke: ON, ways: ON, leaf: ON, offer: ON, same: ON, turn: ON, steps: ON,
};

/** 第 9、10 章共用的小件：火、祭坛、树、屋子、云、荷花…… */
export function props(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky, dawn, jar } = K;
  const { cockpit, hills, ground, arjuna, krishna, dots, gandiva, arrow } = gita(K);
  /** 一大团柔光 */
  const glow = (x, y, r, c, a) => { if (a <= 0.01) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(0.5, `rgba(${c},${a * 0.38})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  /** 黑天不显现形相的光：一团青蓝加慢慢呼吸的细环 */
  const god = (x, y, r, now, a = 1, n = 5) => { glow(x, y, r * 8, KRISHNA, 0.42 * a); light(x, y, r, KRISHNA, a); for (let m = 0; m < n; m++) ring(x, y, r + 6 + m * r * 0.75 + Math.sin(now * 1.2 + m) * 1.2, KRISHNA, a * (0.8 - (m * 0.7) / n), 1.1); };
  const flame = (x, y, k, now, a = 1) => { glow(x, y - 16 * k, 62 * k, '240,140,64', 0.55 * a); for (const [w, h, c, ph] of [[17, 48, '196,84,44', 0], [12, 36, '238,142,70', 1.4], [7, 23, '255,214,130', 2.6]]) { const q = Math.sin(now * 5 + ph) * 3.4 * k, hh = h * k * (1 + 0.07 * Math.sin(now * 7 + ph * 2)); g.beginPath(); g.moveTo(x - w * k, y - 3 * k); g.bezierCurveTo(x - w * 1.25 * k, y - hh * 0.4, x - w * 0.2 * k + q, y - hh * 0.55, x + q, y - hh); g.bezierCurveTo(x + w * 0.45 * k + q, y - hh * 0.62, x + w * 1.25 * k, y - hh * 0.4, x + w * k, y - 3 * k); g.quadraticCurveTo(x, y + 5 * k, x - w * k, y - 3 * k); fill(`rgba(${c},${0.92 * a})`); } for (let n = 0; n < 6; n++) { const t = (now * 0.4 + n / 6) % 1; ell(x + Math.sin(n * 4 + t * 5) * 12 * k, y - (28 + t * 54) * k, 1.1, 1.1); fill(`rgba(255,196,110,${a * (1 - t)})`); } };
  /** 砖砌的祭坛，上口在 y-22k */
  const altar = (x, y, k, now, burn = 1) => { for (let m = 0; m < 3; m++) { const w = (30 + m * 7) * k, h = 7.4 * k, yy = y - (3 - m) * h; g.beginPath(); g.rect(x - w, yy, w * 2, h); fill(['#5a3a34', '#4c3034', '#3e2a34'][m]); ink(GOLD, 0.95, 1.1); for (let n = 1; n < 6; n++) seg(x - w + (n * w) / 3 - (m % 2) * 3 * k, yy, x - w + (n * w) / 3 - (m % 2) * 3 * k, yy + h, GOLD, 0.4, 0.7); } if (burn > 0.02) { for (const e of [-1, 1]) seg(x - e * 17 * k, y - 21 * k, x + e * 13 * k, y - 27 * k, '150,96,58', 1, 3.4 * k); flame(x, y - 23 * k, k, now, burn); } };
  /** 一棵枝叶满满的树，根在 (x, y)。bend 被风压弯多少；c 叶子的线 */
  const tree = (x, y, k, now, { bend = 0, a = 1, c = '142,200,170', body = '#1f3f48' } = {}) => at(x, y, 0, () => {
    g.scale(k, k); g.globalAlpha *= a; const w = bend * 48 + Math.sin(now * (0.8 + bend * 3)) * (1 + bend * 3);
    g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(-2, -26, w * 0.4 - 3, -46); g.lineTo(w * 0.4 + 4, -46); g.quadraticCurveTo(4, -24, 8, 0); g.closePath(); fill('#4a3430'); ink(GOLD, 0.95, 1.1); for (const [dx, dy] of [[-22, -58], [20, -62], [0, -74]]) { g.beginPath(); g.moveTo(w * 0.35, -40); g.quadraticCurveTo(w * 0.5 + dx * 0.3, dy + 18, w + dx, dy); ink(GOLD, 0.8, 1.7); }
    for (const [dx, dy, r] of [[-25, -56, 17], [25, -58, 17], [-13, -74, 18], [14, -76, 18], [0, -60, 19]]) { const cx = w * (0.5 - dy / 150) + dx; ell(cx, dy, r, r * 0.8); fill(body); for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + dx; g.beginPath(); g.arc(cx + Math.cos(t) * r * 0.86, dy + Math.sin(t) * r * 0.68, 3.6, t - 1.5, t + 1.5); ink(c, 0.95, 1); g.beginPath(); g.arc(cx + Math.cos(t + 0.3) * r * 0.45, dy + Math.sin(t + 0.3) * r * 0.36, 2.6, t - 1.2, t + 1.2); ink(c, 0.55, 0.8); } }
  });
  const hut = (x, y, k, a = 1, lit = 1) => at(x, y, 0, () => { g.scale(k, k); g.globalAlpha *= a; g.beginPath(); g.rect(-22, -24, 44, 24); fill('#2a3354'); ink(PALE, 0.9, 1.1); for (let n = 1; n < 4; n++) seg(-22, -n * 6, 22, -n * 6, PALE, 0.22, 0.6); path([[-30, -22], [-14, -43], [14, -43], [30, -22]]); g.closePath(); fill('#5a4634'); ink(GOLD, 0.95, 1.2); for (let n = -5; n <= 5; n++) seg(n * 2.6, -42, n * 5.4, -23, GOLD, 0.45, 0.7); g.beginPath(); g.rect(-6, -16, 12, 16); fill(`rgba(${GOLD},${0.75 * lit})`); ink(GOLD, 1, 0.9); });
  const cloud = (x, y, k, a = 1, c = '#24345c') => { g.globalAlpha = a; for (const [dx, dy, r] of [[-34, 5, 17], [34, 6, 16], [-14, -4, 21], [15, -3, 20], [0, 5, 22]]) { ell(x + dx * k, y + dy * k, r * k, r * 0.62 * k); fill(c); for (let n = 0; n < 3; n++) { ell(x + dx * k, y + dy * k, r * k * (1 - n * 0.22), r * 0.62 * k * (1 - n * 0.22), 0, Math.PI * 1.08, Math.PI * 1.92); ink(LAMP, n ? 0.3 : 0.9, n ? 0.7 : 1.1); } } g.globalAlpha = 1; };
  /** 荷花，中心在 (x, y)；open 开了多少 */
  const lotus = (x, y, k, open = 1, c = '232,150,170') => at(x, y, 0, () => { g.scale(k, k); for (const [m, len, body] of [[4, 25, '#7a4258'], [3, 21, '#955068'], [2, 16, '#b86a80']]) for (let n = -m; n <= m; n++) at(0, 6, (n / m) * 1.15 * open, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-8, -len * 0.4, -5, -len * 0.8, 0, -len); g.bezierCurveTo(5, -len * 0.8, 8, -len * 0.4, 0, 0); fill(body); ink(c, 1, 0.9); seg(0, -3, 0, -len * 0.72, c, 0.4, 0.6); }); ell(0, 3, 4.4, 2.6); fill(`rgba(${GOLD},${open})`); });
  /** 菩提叶：心形，带一条长长的尖；叶柄在上 */
  const leaf = (x, y, k, rot = 0, c = '142,200,170', body = '#2a5a52') => at(x, y, rot, () => { g.scale(k, k); seg(0, -30, 0, -14, c, 1, 1.6); g.beginPath(); g.moveTo(0, -14); g.bezierCurveTo(-8, -25, -28, -17, -24, 2); g.bezierCurveTo(-20, 16, -5, 18, 0, 38); g.bezierCurveTo(5, 18, 20, 16, 24, 2); g.bezierCurveTo(28, -17, 8, -25, 0, -14); g.closePath(); fill(body); ink(c, 1, 1.4); if (k > 0.3) { seg(0, -14, 0, 30, c, 0.9, 1); for (let n = 0; n < 5; n++) for (const e of [-1, 1]) { g.beginPath(); g.moveTo(0, -9 + n * 6); g.quadraticCurveTo(e * 9, -12 + n * 6, e * (20 - n * 3), -12 + n * 7); ink(c, 0.6, 0.7); } } });
  /** 碗；水面或饭 */
  const bowl = (x, y, k, what = 'water', now = 0) => at(x, y, 0, () => { g.scale(k, k); if (what === 'rice') for (let n = 0; n < 9; n++) { ell(-12 + (n % 5) * 6, -5 - Math.floor(n / 5) * 4, 4.4, 3.6); fill('#e8e2d2'); ink(GOLD, 0.6, 0.6); } g.beginPath(); g.moveTo(-23, -5); g.quadraticCurveTo(-18, 16, 0, 16); g.quadraticCurveTo(18, 16, 23, -5); g.closePath(); fill('#6a4a2e'); ink(GOLD, 1, 1.4); g.beginPath(); g.moveTo(-20, 3); g.quadraticCurveTo(0, 9, 20, 3); ink(GOLD, 0.6, 0.8); if (what === 'water') { ell(0, -5, 23, 6); fill('#4a7ab0'); ink(GOLD, 1, 1.3); for (let n = 0; n < 2; n++) { const t = (now * 0.4 + n / 2) % 1; ell(0, -5, 4 + t * 16, 1 + t * 4); ink(LAMP, 0.9 * (1 - t), 0.8); } } else { ell(0, -5, 23, 5, 0, 0, Math.PI); ink(GOLD, 1, 1.2); } });
  /** 天上的宫殿：早期印度木构的样子——多层平台、细柱、挑檐、筒形拱顶、马蹄形拱窗；不用圆顶（那是后代的样式） */
  const palace = (x, y, k, a = 1) => at(x, y, 0, () => {
    g.scale(k, k); g.globalAlpha *= a; const box = (w, y0, h, c) => { g.beginPath(); g.rect(-w, y0 - h, w * 2, h); fill(c); ink(GOLD, 1, 1); };
    /** 马蹄形拱窗：里面亮着灯，外面一道拱边，脚往里收 */
    const arch = (dx, y0, r) => { for (const [q, c] of [[r, '#8a6a3a'], [r * 0.62, `rgba(${GOLD},0.95)`]]) { g.beginPath(); g.arc(dx, y0 - r * 0.82, q, Math.PI * 0.76, Math.PI * 2.24); g.closePath(); fill(c); ink(GOLD, 1, 1); } };
    /** 筒形拱顶（侧面）：屋脊是平的，两头弯下来 */
    const vault = (dx, w, y0, h) => { g.beginPath(); g.moveTo(dx - w, y0); g.bezierCurveTo(dx - w, y0 - h * 0.7, dx - w * 0.9, y0 - h, dx - w * 0.72, y0 - h); g.lineTo(dx + w * 0.72, y0 - h); g.bezierCurveTo(dx + w * 0.9, y0 - h, dx + w, y0 - h * 0.7, dx + w, y0); g.closePath(); fill('#8a6a3a'); ink(GOLD, 1, 1.2); for (let n = -4; n <= 4; n++) seg(dx + n * w * 0.17, y0 - h + 1, dx + n * w * 0.2, y0, GOLD, 0.45, 0.6); };
    box(64, 0, 5, '#4a4468'); box(59, -5, 4, '#5a5078');
    for (const [w, y0, h, m] of [[52, -9, 19, 10], [35, -34, 15, 6]]) { box(w, y0, h, '#2e2a4c'); for (let n = 0; n < m; n++) { g.beginPath(); g.rect(-w + 4 + (n * (w * 2 - 8)) / m + 1.8, y0 - h * 0.74, (w * 2 - 8) / m - 3.6, h * 0.74); fill(`rgba(${GOLD},0.8)`); } for (let n = 0; n <= m; n++) { const u = -w + 4 + (n * (w * 2 - 8)) / m; seg(u, y0, u, y0 - h, '255,226,158', 1, 1.7); seg(u - 2, y0 - h + 2, u + 2, y0 - h + 2, GOLD, 1, 1.3); } path([[-w - 8, y0 - h + 2], [-w - 1, y0 - h - 5], [w + 1, y0 - h - 5], [w + 8, y0 - h + 2]]); g.closePath(); fill('#a8803e'); ink(GOLD, 1, 1.1); }
    for (const e of [-1, 1]) { vault(e * 46, 10, -33, 11); arch(e * 46, -32, 6); } vault(0, 37, -54, 19); for (const [dx, r] of [[-20, 6], [0, 9.5], [20, 6]]) arch(dx, -54, r);
  });
  const smokeLine = (x0, y0, x1, y1, now, a = 1, c = PALE, sway = 7) => { for (let m = -1; m <= 1; m++) { g.beginPath(); for (let n = 0; n <= 24; n++) { const t = n / 24, x = lerp(x0, x1, t * t * (3 - 2 * t)) + Math.sin(t * 9 - now * 1.6 + m) * sway * Math.sin(Math.PI * t) + m * 2.4 * Math.sin(Math.PI * t), y = lerp(y0, y1, t); n ? g.lineTo(x, y) : g.moveTo(x, y); } ink(c, a * (m ? 0.4 : 0.85), m ? 0.8 : 1.4); } };
  /** 车上两人说话。say 黑天在说；come 阿周那连向黑天；ask 阿周那在说 */
  const talk = ({ s, now, say = 0, come = 0, ask = 0 }) => {
    sky(0.5); dawn(0.4); hills(120, L, R, 0.8); ground(132, '#231f2e'); for (const e of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 22; n++) light(200 + e * (120 + n * 17 + r * 8), 142 + r * 11, 2.3, e < 0 ? LAMP : RED, 0.65); cockpit();
    gandiva(232, 246, 0.78, Math.PI / 2 + 0.08, 0, { arrow: 0 }); for (let n = 0; n < 3; n++) arrow(262 + n * 14, 220 + n * 7, 0.2 + n * 0.32, 0.9);
    const ax = 150, ay = 216; krishna(276, 170, 1, 10); arjuna(ax, ay, 1, 9);
    if (say > 0.02) { for (let n = 0; n < 6; n++) { const t = (now * 0.16 + n / 6) % 1; ring(276, 170, 18 + t * 84, KRISHNA, say * 0.8 * (1 - t), 1.3); } dots(262, 172, ax + 12, ay - 6, ramp(s, 0.8, 3.4) * say, KRISHNA, 24); }
    if (ask > 0.02) { for (let n = 0; n < 6; n++) { const t = (now * 0.16 + n / 6) % 1; ring(ax, ay, 14 + t * 80, GOLD, ask * 0.8 * (1 - t), 1.3); } dots(ax + 10, ay - 8, 264, 168, ramp(s, 0.8, 3.4) * ask, GOLD, 26); }
    if (come > 0.02) { glow(276, 170, 130, KRISHNA, 0.4 * come); const t = ramp(s, 0.6, 3.6); for (const b of [14, 26, 38]) dots(ax + 8, ay - 6, 266, 170, t, GOLD, b); for (let n = 0; n < 3; n++) ring(ax, ay, 16 + n * 7, KRISHNA, come * (0.9 - n * 0.25) * ramp(s, 3, 5), 1.3); for (let n = 0; n < 4; n++) ring(276, 170, 20 + n * 9, n % 2 ? GOLD : KRISHNA, come * (0.9 - n * 0.18), 1.2); }
  };
  return { glow, god, flame, altar, tree, hut, cloud, lotus, leaf, bowl, palace, smokeLine, talk, jar };
}

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky, dawn, jar } = K;
  const { hills, ground, arjuna, krishna, dots, chariot } = gita(K);
  const { glow, god, flame, altar, tree, hut, cloud, lotus, leaf, bowl, palace, smokeLine, talk } = props(K);
  /** 小小的世间万物：第 n 种 */
  const thing = (n, x, y, k, now) => { const m = n % 6; if (m === 0) tree(x, y + 14 * k, k * 0.38, now); else if (m === 1) { path([[x - 17 * k, y + 9 * k], [x - 5 * k, y - 10 * k], [x + 2 * k, y], [x + 7 * k, y - 6 * k], [x + 17 * k, y + 9 * k]]); g.closePath(); fill('#2a3c68'); ink(LAMP, 1, 1.1); path([[x - 8 * k, y - 5 * k], [x - 5 * k, y - 10 * k], [x - 2 * k, y - 5 * k]]); ink(SILVER, 1, 1.8); } else if (m === 2) lotus(x, y, k * 0.55); else if (m === 3) { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 6 * k, y - (9 + Math.sin(now * 5 + n) * 3) * k, x + e * 14 * k, y - 2 * k); ink(SILVER, 1, 1.7); } } else if (m === 4) hut(x, y + 9 * k, k * 0.42); else { for (let q = 0; q < 3; q++) { g.beginPath(); g.moveTo(x - 14 * k, y - 4 * k + q * 5 * k); g.quadraticCurveTo(x - 7 * k, y - 9 * k + q * 5 * k, x, y - 4 * k + q * 5 * k); g.quadraticCurveTo(x + 7 * k, y + 1 * k + q * 5 * k, x + 14 * k, y - 4 * k + q * 5 * k); ink(LAMP, 1 - q * 0.2, 1.2); } } };

  return {
    cabin({ s, now, p }) { talk({ s, now, say: p.say, come: p.come }); },
    land({ s, now, p }) { // 世间的东西一样样透出同一种青蓝的光
      sky(0.8); const f = (d) => p.fill * ramp(s, 0.4 + d, 2.2 + d); glow(200, 150, 330, KRISHNA, 0.4 * f(2)); hills(158, L, R, 1); ground(168, '#17223c'); moon(322, 52, 0.95);
      g.beginPath(); g.moveTo(233, 168); g.bezierCurveTo(296, 190, 100, 212, 150, 300); g.lineTo(262, 300); g.bezierCurveTo(176, 212, 312, 190, 240, 168); g.closePath(); fill('#2c4a7c'); ink(LAMP, 0.8, 1); for (let n = 0; n < 9; n++) { const y = 180 + n * 13, x = [246, 240, 214, 190, 178, 176, 180, 188, 196][n], w = 5 + n * 3; seg(x - w, y, x + w, y, LAMP, 0.5 + 0.3 * Math.sin(now * 2 + n), 0.9); }
      tree(84, 226, 1.35, now); hut(306, 224, 1.35); tree(-90, 220, 1.1, now); tree(470, 216, 1.2, now); hut(-190, 214, 1);
      const veil = (d, x, y, r) => { glow(x, y, r * 1.7, KRISHNA, 0.75 * f(d)); for (let n = 0; n < 3; n++) ring(x, y, r * (0.55 + n * 0.3) + Math.sin(now * 1.3 + n) * 1.5, KRISHNA, f(d) * (0.85 - n * 0.22), 1.1); light(x, y, 4.6, KRISHNA, f(d)); };
      veil(0, 84, 144, 40); veil(0.6, 306, 204, 32); veil(1.2, 196, 222, 34); veil(1.8, 176, 134, 28); veil(2.4, 322, 52, 30); veil(2.6, -90, 150, 34); veil(2.8, 470, 142, 36);
      for (let n = 0; n < 60; n++) { const x = L + RND[n] * (R - L), y = 24 + RND[n + 60] * 250; ell(x, y + Math.sin(now * 0.8 + n) * 3, 1.3, 1.3); fill(`rgba(${KRISHNA},${0.8 * f(1.5 + RND[n])})`); }
    },
    within({ s, now }) { // 众生亮了又灭，大光一点不变
      sky(1); const cx = 200, cy = 142; glow(cx, cy, 250, KRISHNA, 0.55); for (let n = 0; n < 8; n++) ring(cx, cy, 118 + n * n * 1.7 + n * 3, KRISHNA, 0.95 - n * 0.11, n ? 1 : 2);
      for (let n = 0; n < 74; n++) { const r = 104 * Math.sqrt(RND[n]), a = RND[n + 80] * TAU + now * 0.05, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, t = 0.5 + 0.5 * Math.sin(now * 0.9 + RND[n + 160] * 9), k = cl((t - 0.28) * 3) * ramp(s, RND[n + 9] * 2, 0.8 + RND[n + 9] * 2); light(x, y, 1.6 + RND[n + 20] * 2.4, n % 4 ? LAMP : GOLD, k); ring(x, y, 3.6, PALE, 0.45 * (1 - k), 0.8); }
    },
    wind({ s, now }) {
      sky(1); glow(200, 142, 330, KRISHNA, 0.34); for (let n = 0; n < 6; n++) ring(200, 142, 128 + n * (9 + n * 2), KRISHNA, 0.9 - n * 0.13, n ? 1 : 1.8); hills(222, L, R, 0.8); ground(230, '#17223c'); tree(52, 246, 1.05, now, { bend: 0.8 }); tree(336, 250, 1.25, now, { bend: 0.9 }); tree(-120, 244, 1, now, { bend: 0.8 }); tree(520, 246, 1, now, { bend: 0.8 }); for (let n = 0; n < 90; n++) { const x = L + n * 14, q = Math.sin(now * 3 + n * 0.6) * 2; g.beginPath(); g.moveTo(x, 262); g.quadraticCurveTo(x + 4, 252, x + 13 + q, 249); ink('142,200,170', 0.7, 1); }
      for (let n = 0; n < 64; n++) { const t = (now * (0.13 + (n % 5) * 0.016) + RND[n]) % 1, y0 = 34 + (n % 17) * 10.6, x = lerp(L - 160, R + 40, t), len = 130 + RND[n + 40] * 120, Y = (u) => y0 + Math.sin(u * 0.017 + n) * 12; g.beginPath(); for (let u = 0; u <= len; u += 9) u ? g.lineTo(x + u, Y(x + u)) : g.moveTo(x, Y(x)); ink(n % 3 ? LAMP : KRISHNA, 0.8, n % 3 ? 1.1 : 1.7); const ex = x + len, ey = Y(ex); if (n % 4 === 0) { g.beginPath(); for (let q = 0; q < 5.2; q += 0.3) g.lineTo(ex + Math.sin(q) * (10 - q * 1.5), ey - 10 + Math.cos(q) * (10 - q * 1.5)); ink(LAMP, 0.85, 1.2); } if (n % 2) light(x + len * 0.6, Y(x + len * 0.6), 3, n % 4 === 1 ? GOLD : LAMP, 1); }
    },
    kalpa({ now, p }) { // out 1 万物散开，0 全部收回一点
      sky(0.35 + 0.65 * p.out); const o = p.out, cx = 200, cy = 142; glow(cx, cy, lerp(150, 90, o), KRISHNA, lerp(0.9, 0.5, o)); for (let n = 0; n < 7; n++) { const q = ((now * 0.12 * (o > 0.5 ? 1 : -1) + n / 7) % 1 + 1) % 1; ring(cx, cy, 16 + q * lerp(60, 200, o), KRISHNA, 0.55 * (1 - q), 1); }
      for (let n = 0; n < 150; n++) { const r = lerp(20 + RND[n + 40] * 42, 60 + RND[n] ** 0.8 * 420, ease(cl(o * 1.35 - RND[n + 200] * 0.35))), a = RND[n + 150] * TAU + (1 - o) * 2.6 + now * 0.03, x = cx + Math.cos(a) * r * 1.1, y = cy + Math.sin(a) * r * lerp(1, 0.52, cl(o * 3)); if (o > 0.04 && o < 0.985) { g.beginPath(); g.arc(cx, cy, Math.max(1, r * 0.8), a - 0.3, a); ink(n % 3 ? LAMP : GOLD, 0.3, 0.8); } light(x, y, lerp(1.1, 2.2, o), [LAMP, GOLD, SILVER][n % 3], lerp(0.6, 0.9, o)); }
      for (let n = 0; n < 12; n++) { const q = ease(cl(o * 1.3 - (n % 4) * 0.09)), a = (n / 12) * TAU + 0.3 + (1 - o) * 2.6, x = cx + Math.cos(a) * 146 * q, y = cy + Math.sin(a) * 92 * q; if (q > 0.12) thing(n, x, y, q * 1.05, now); } god(cx, cy, lerp(15, 9, o), now, 1, 4);
    },
    turning({ s, now }) { // 世界在转，中间那点光不动
      sky(0.9); const cx = 200, cy = 142, t = now * 0.22; glow(cx, cy, 200, KRISHNA, 0.35); for (const r of [128, 118, 74]) ring(cx, cy, r, GOLD, r === 118 ? 0.5 : 0.9, r === 128 ? 2 : 1); for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU + t; seg(cx + Math.cos(a) * 118, cy + Math.sin(a) * 118, cx + Math.cos(a) * 128, cy + Math.sin(a) * 128, GOLD, 0.8, 1.1); if (n % 2 === 0) seg(cx + Math.cos(a) * 40, cy + Math.sin(a) * 40, cx + Math.cos(a) * 74, cy + Math.sin(a) * 74, GOLD, 0.55, 1); } for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU + t; thing(n, cx + Math.cos(a) * 96, cy + Math.sin(a) * 96, 0.82, now); }
      for (let n = 0; n < 5; n++) { const a = -t * 1.6 + (n / 5) * TAU; g.beginPath(); g.arc(cx, cy, 142 + (n % 2) * 7, a, a + 0.7); ink(LAMP, 0.7 * ramp(s, 0.5, 2), 1.2); } god(cx, cy, 11, 0, 1, 3);
    },
    driver({ s, now, p }) { // 他们看见的只是一个驾车的人
      sky(0.7); dawn(0.2); const k = ramp(s, 1.6, 5) * p.on, hx = 196, hy = 104; glow(hx, hy, 260, KRISHNA, 0.6 * k); for (let n = 0; n < 7; n++) { ring(hx, hy, 40 + n * 15 + Math.sin(now + n) * 2, KRISHNA, k * (0.85 - n * 0.09), 1.2); } for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU + now * 0.02, r = 56 + (n % 4) * 22; light(hx + Math.cos(a) * r, hy + Math.sin(a) * r, 1.6, n % 3 ? LAMP : KRISHNA, k * 0.95); }
      hills(196, L, R, 0.7); ground(204, '#231f2e'); chariot(176, 226, 1.02, Math.sin(now) * 0.1, now);
      for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (30 + Math.floor(n / 2) * 25), y = 250 + (n % 3) * 7; light(x, y, 4, TAMAS, 1); ring(x, y, 7, '150,136,180', 0.6, 0.9); } for (const [x, y] of [[80, 250], [130, 257], [255, 257], [305, 250]]) dots(x, y - 5, lerp(x, 182, 0.72), lerp(y, 183, 0.72), ramp(s, 0.3, 1.8), '176,160,206', 0); // 目光只到车前那一小点
    },
    many({ s, now }) { // 一，化成多，又面向四方
      sky(1); const cx = 200, cy = 118, k = ramp(s, 1.2, 3), all = ramp(s, 3.2, 5.6); glow(cx, cy, 200, KRISHNA, 0.45); for (let m = 0; m < 2; m++) for (let n = 0; n < (m ? 16 : 8); n++) { const a = (n / (m ? 16 : 8)) * TAU + m * 0.2 + now * (m ? -0.04 : 0.06), r = (m ? 94 : 54) * (m ? all : k); if (r < 3) continue; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; seg(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16, x, y, KRISHNA, 0.5, 0.9); light(x, y, m ? 3.4 : 5, KRISHNA, 1); ring(x, y, m ? 7 : 10, KRISHNA, 0.7, 1); } god(cx, cy, 13, now, 1, 3);
      if (all > 0.02) for (let n = 0; n < 32; n++) { const a = (n / 32) * TAU; seg(cx + Math.cos(a) * 106, cy + Math.sin(a) * 106, cx + Math.cos(a) * (106 + (n % 2 ? 12 : 24) * all), cy + Math.sin(a) * (106 + (n % 2 ? 12 : 24) * all), LAMP, 0.8 * all, 1.1); }
      ground(244, '#17223c'); for (let n = 0; n < 40; n++) light(L + n * 32 + RND[n] * 14, 254 + (n % 2) * 9, 3.2, n % 3 ? LAMP : GOLD, 0.95);
    },
    rite({ s, now }) { // 祭火、酥油、药草、念诵的声音，一样样亮起同一种光
      sky(0.6); hills(206, L, R, 0.7); ground(216, '#1c1f38'); const on = (n) => ramp(s, 0.6 + n * 1.1, 1.8 + n * 1.1), aura = (n, x, y, r) => { glow(x, y, r * 2, KRISHNA, 0.7 * on(n)); for (let m = 0; m < 3; m++) ring(x, y, r + m * 6 + Math.sin(now * 1.4 + m) * 1.2, KRISHNA, on(n) * (0.95 - m * 0.27), 1.3); };
      aura(2, 200, 148, 48); altar(200, 236, 1.7, now); g.beginPath(); g.moveTo(262, 120); g.quadraticCurveTo(238, 128, 215, 146 + Math.sin(now * 6)); ink('255,214,130', 0.95, 2.4); at(266, 116, -0.3, () => { g.beginPath(); g.moveTo(-9, -6); g.quadraticCurveTo(-7, 11, 9, 7); g.lineTo(14, 1); g.lineTo(62, 0); g.lineTo(62, -5); g.lineTo(13, -5); g.closePath(); fill('#6a4a2e'); ink(GOLD, 1, 1.4); ell(1, -5, 10, 2.6); fill('#ffd682'); ink(GOLD, 1, 1); }); aura(0, 268, 112, 22); // 一勺酥油
      jar(336, 236, 46, 1); aura(0, 336, 212, 26); for (let n = 0; n < 7; n++) at(68 + n * 4, 232, (n - 3) * 0.17, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(2, -20, 0, -46); ink('142,200,170', 1, 1.4); for (let m = 0; m < 5; m++) for (const e of [-1, 1]) { ell(e * 4, -14 - m * 7, 4, 1.8, e * -0.6); fill('#2a5a52'); ink('142,200,170', 1, 0.8); } }); seg(66, 222, 94, 222, GOLD, 1, 2.4); aura(1, 80, 204, 30); // 一束药草
      for (const [x, y] of [[122, 246], [106, 254], [138, 256], [268, 252], [286, 246]]) light(x, y, 4.8, LAMP, 1); for (let n = 0; n < 4; n++) { const t = (now * 0.25 + n / 4) % 1; g.beginPath(); g.arc(122, 240, 10 + t * 74, -2.3, -0.8); ink(on(3) > 0.4 ? KRISHNA : LAMP, 0.9 * (1 - t), 1.4); } smokeLine(200, 130, 214, -60, now, 0.7);
    },
    rain({ s, now }) { // 太阳、雨、种子：长出来，也枯下去，底下的种子一直亮
      sky(0.6); dawn(0.35); const sx = 72, sy = 66; glow(sx, sy, 150, '250,190,96', 0.6); ell(sx, sy, 21, 21); fill('#ffd98a'); ink(GOLD, 1, 1.4); ring(sx, sy, 29, KRISHNA, 0.9, 1.2); ring(sx, sy, 35, KRISHNA, 0.5, 1); for (let n = 0; n < 20; n++) { const a = (n / 20) * TAU + now * 0.05; seg(sx + Math.cos(a) * 40, sy + Math.sin(a) * 40, sx + Math.cos(a) * (n % 2 ? 48 : 58), sy + Math.sin(a) * (n % 2 ? 48 : 58), GOLD, 0.9, 1.3); }
      const wet = ramp(s, 1.4, 2.6); for (let n = 0; n < 70; n++) { const x = 176 + (n % 35) * 6.4, t = (now * 0.9 + RND[n]) % 1, y = 92 + t * 112; seg(x - t * 5, y, x - 2.2 - t * 5, y + 9, LAMP, wet * 0.75, 1.1); } cloud(242, 74, 1.5, 1); cloud(326, 66, 1.35, 1); cloud(-140, 60, 1.3, 1); cloud(500, 72, 1.5, 1); hills(196, L, R, 0.6); g.fillStyle = '#241c26'; g.fillRect(L, 204, R - L, 400); seg(L, 204, R, 204, GOLD, 0.9, 1.4); for (let n = 0; n < 110; n++) { ell(L + RND[n] * (R - L), 212 + RND[n + 110] * 80, 1.4, 0.9); fill(`rgba(${GOLD},0.3)`); }
      const grow = ramp(s, 2, 6), stalk = (x, h, bend, c) => { g.beginPath(); g.moveTo(x, 230); g.quadraticCurveTo(x + bend * 0.2, 204 - h * 0.6, x + bend, 204 - h); ink(c, 1, 2.2); }; const leafs = (x, h, c, body) => { for (let n = 0; n < 4; n++) { const y = 198 - n * h * 0.2, e = n % 2 ? 1 : -1; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 12, y - 15, x + e * 25, y - 8); g.quadraticCurveTo(x + e * 13, y + 3, x, y); fill(body); ink(c, 1, 1); } };
      const G = '142,200,170', B = '150,116,84'; stalk(96, 40, -18, B); for (let n = 0; n < 3; n++) { const y = 194 - n * 11; g.beginPath(); g.moveTo(94 - n * 3, y); g.quadraticCurveTo(84 - n * 3, y + 2, 82 - n * 3, y + 15); ink(B, 1, 2); } ell(75, 169, 6, 4, 0.5); fill('#5a4634'); ink(B, 1, 1); // 枯的
      if (grow > 0.02) { stalk(204, 78 * grow, 4, G); if (grow > 0.3) leafs(204, 78 * grow, G, '#2a5a52'); if (grow > 0.55) lotus(208, 204 - 78 * grow - 4, 1.15 * ramp(grow, 0.55, 1), 1, '244,176,190'); } stalk(310, 22 * ramp(s, 3, 6), -2, G); if (s > 5) for (const e of [-1, 1]) { ell(308 + e * 7, 180, 7, 3, e * -0.5); fill('#2a5a52'); ink(G, 1, 1); }
      for (const x of [96, 204, 310]) { glow(x, 236, 44, KRISHNA, 0.7); ell(x, 236, 5, 7.4); fill('#8fc4f4'); ink(SILVER, 1, 1.2); ring(x, 236, 12, KRISHNA, 0.9, 1.1); for (const e of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, 243); g.quadraticCurveTo(x + e * 6, 252, x + e * 13, 262); ink(PALE, 0.7, 1); } } // 种子
    },
    heaven({ s, now, p }) {
      sky(0.9); glow(200, 74, 210, GOLD, 0.42); palace(200, 88, 1.02); for (const [x, y, k] of [[110, 96, 1.2], [290, 96, 1.2], [200, 102, 1.5], [-20, 90, 1.3], [420, 92, 1.3], [-190, 98, 1.2], [600, 96, 1.4]]) cloud(x, y, k, 1); hills(228, L, R, 0.6); ground(236, '#1c1f38'); altar(76, 254, 0.8, now, 1 - 0.75 * p.fall); smokeLine(76, 210, 112, 112, now, 0.7 * (1 - p.fall)); hut(330, 252, 0.9);
      for (let n = 0; n < 11; n++) { const u = ease(cl(p.up * 1.5 - n * 0.045)), d = p.fall > 0.005 ? ramp(s, 0.5 + n * 0.32, 2.6 + n * 0.36) : 0, hx = 112 + n * 17.6, hy = 74 + (n % 3) * 9; let x = lerp(100 + n * 8, hx, u) - Math.sin(Math.PI * u) * 24, y = lerp(250 + (n % 2) * 8, hy, u); if (d) { x = lerp(hx, 150 + n * 15, d) + Math.sin(d * 3) * 22; y = lerp(hy, 250 + (n % 3) * 8, d * d); } const shine = u * (1 - d); light(x, y, 3.6, d > 0.9 ? LAMP : u > 0.5 ? GOLD : LAMP, 1 - 0.35 * d); for (let m = 0; m < 3; m++) ring(x, y, 7 + m * 4, GOLD, shine * (0.8 - m * 0.22), 0.9); if (d > 0.02 && d < 0.99) for (let m = 1; m < 6; m++) seg(x, y - m * 7, x, y - m * 7 - 4, GOLD, 0.7 - m * 0.11, 1.2); } // 身边的圈一圈圈用完，就掉下来
      if (p.fall > 0.02) { const t = ramp(s, 4.6, 6.6); for (const e of [-1, 1]) { const x = 200 + e * 112, y0 = e < 0 ? 206 : 124, y1 = e < 0 ? 128 : 206; g.beginPath(); for (let q = 0; q <= 20 * t; q++) { const u = q / 20; g.lineTo(x + e * Math.sin(Math.PI * u) * 24, lerp(y0, y1, u)); } ink(e < 0 ? GOLD : LAMP, 0.9, 1.8); if (t > 0.95) { const d = e < 0 ? 1 : -1; path([[x - 7 + e * 3, y1 + 8 * d], [x, y1], [x + 6 + e * 3, y1 + 9 * d]]); ink(e < 0 ? GOLD : LAMP, 0.9, 1.8); } } }
    },
    keep({ s, now }) {
      sky(0.8); hills(210, L, R, 0.7); ground(220, '#1c1f38'); god(200, 66, 13, now, 1, 5); const t = ramp(s, 1, 5.6); dots(200, 224, 200, 92, ramp(s, 0, 1.4), GOLD, 0);
      for (let n = 0; n < 34; n++) { const q = (now * 0.42 + n / 34) % 1; if (t < 0.02) break; const x = lerp(188, 92, ease(q)), y = lerp(80, 168, q * q) - Math.sin(q * Math.PI) * 20; ell(x + (n % 3) * 3, y, 2, 1.5, 0.6); fill(`rgba(${n % 2 ? GOLD : KRISHNA},0.95)`); } // 没有的，带来
      const pot = (x, lvl) => { g.beginPath(); g.moveTo(x - 22, 166); g.lineTo(x + 22, 166); g.lineTo(x + 18, 176); g.bezierCurveTo(x + 48, 192, x + 40, 234, x + 14, 240); g.lineTo(x - 14, 240); g.bezierCurveTo(x - 40, 234, x - 48, 192, x - 18, 176); g.closePath(); fill('#22304f'); g.save(); g.clip(); const y = lerp(242, 164, lvl); g.fillStyle = '#a8803e'; g.fillRect(x - 50, y, 100, 90); for (let n = 0; n < 90; n++) { const yy = y + 2 + (n % 9) * 9; ell(x - 42 + ((n * 17) % 84), yy, 2.4, 1.6, n); ink('255,226,158', 0.7, 0.8); } g.restore(); g.beginPath(); g.moveTo(x - 22, 166); g.lineTo(x + 22, 166); g.lineTo(x + 18, 176); g.bezierCurveTo(x + 48, 192, x + 40, 234, x + 14, 240); g.lineTo(x - 14, 240); g.bezierCurveTo(x - 40, 234, x - 48, 192, x - 18, 176); g.closePath(); ink(GOLD, 1, 1.7); }; pot(92, t * 0.82); pot(308, 0.94);
      const w = ramp(s, 2.6, 4.6); for (let n = 0; n < 4; n++) ring(308, 204, 52 + n * 6 + Math.sin(now * 1.3 + n), KRISHNA, w * (1 - n * 0.24), 1.6 - n * 0.2); dots(212, 78, 296, 150, w, KRISHNA, -8); light(200, 234, 6.4, LAMP, 1); ring(200, 234, 12, KRISHNA, 0.7, 1); // 已有的，守住
    },
    smoke({ s, now }) { // 各拜各的神，烟都到同一处
      sky(0.8); hills(214, L, R, 0.7); ground(222, '#1c1f38'); const t = ramp(s, 0.4, 4.4); god(200, 40, 12, now, 0.25 + 0.75 * ramp(s, 3, 5.4), 4); [[56, '246,170,196'], [152, '238,142,70'], [248, '142,200,170'], [344, '236,242,255']].forEach(([x, c], n) => {
        g.save(); g.beginPath(); g.rect(L, lerp(204, 44, t), R - L, 300); g.clip(); smokeLine(x, 196, 200 + (x - 200) * 0.1, 50, now + n, 1, c, 5); g.restore(); g.beginPath(); g.moveTo(x - 26, 226); g.lineTo(x - 26, 178); g.quadraticCurveTo(x, 146, x + 26, 178); g.lineTo(x + 26, 226); g.closePath(); fill('rgba(34,48,79,0.75)'); ink(c, 0.95, 1.5); g.beginPath(); g.moveTo(x - 20, 226); g.lineTo(x - 20, 182); g.quadraticCurveTo(x, 156, x + 20, 182); g.lineTo(x + 20, 226); ink(c, 0.5, 0.8); light(x, 186, 4.4, c, 1); ring(x, 186, 9, c, 0.7, 0.9); altar(x, 236, 0.52, now + n); for (const e of [-1, 0, 1]) light(x + e * 13, 250 + Math.abs(e) * -3, 3, LAMP, 1); });
    },
    ways({ s, now }) { // 心向着谁，就去到谁那里
      sky(0.9); hills(246, L, R, 0.5); ground(252, '#1c1f38'); const D = [[52, 92], [148, 74], [250, 78], [346, 96]]; const Q = ([x, y], t) => { const u = 1 - t; return [u * u * 200 + 2 * u * t * lerp(200, x, 0.75) + t * t * x, u * u * 250 + 2 * u * t * 178 + t * t * (y + 26)]; }; D.forEach((d, n) => { g.beginPath(); for (let q = 0; q <= 30; q++) { const [x, y] = Q(d, q / 30); g.lineTo(x, y); } ink('70,84,128', 0.55, 13); g.beginPath(); for (let q = 0; q <= 30; q++) { const [x, y] = Q(d, q / 30); g.lineTo(x, y); } ink([GOLD, SILVER, '150,136,180', KRISHNA][n], 0.85, 1.4); });
      glow(52, 74, 66, GOLD, 0.35); palace(52, 92, 0.6); cloud(52, 98, 0.95, 1); for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU; light(148 + Math.cos(a) * 25, 72 + Math.sin(a) * 13, 2.8, SILVER, 0.9); } bowl(148, 74, 0.55, 'rice'); // 祖先：围着一碗供饭
      for (const [x, h] of [[232, 44], [270, 36]]) { seg(x, 96, x, 96 - h, '150,136,180', 1, 2); for (const [e, u] of [[-1, 0.5], [1, 0.65], [-1, 0.85]]) seg(x, 96 - h * u, x + e * 13, 96 - h * u - 11, '150,136,180', 1, 1.3); } for (let n = 0; n < 4; n++) { const x = 238 + n * 9, y = 76 + Math.sin(now * 1.6 + n * 2) * 6; light(x, y, 2.6, '150,136,180', 0.9); g.beginPath(); g.moveTo(x, y + 3); g.quadraticCurveTo(x + 4, y + 9, x - 1, y + 15); ink('150,136,180', 0.8, 1.1); } god(346, 82, 10, now, 1, 4);
      for (let n = 0; n < 9; n++) light(200 + (n - 4) * 8, 256 + (n % 2) * 6, 3.2, LAMP, 1); D.forEach((d, m) => { for (let n = 0; n < 6; n++) { const t = ramp(s, 0.4 + n * 0.45, 3.4 + n * 0.5) * (0.96 - n * 0.13), [x, y] = Q(d, t); light(x + (n % 2) * 4 - 2, y, 3.2, [GOLD, SILVER, '176,160,206', KRISHNA][m], 1); } });
    },
    leaf({ s, now }) { // 叶、花、果、水，一样样捧上去
      sky(0.9); hills(228, L, R, 0.6); ground(236, '#1c1f38'); god(200, 46, 12, now, 1, 5); const up = (n) => ramp(s, 0.2 + n * 1, 1.7 + n * 1), Y = (n) => lerp(262, n === 0 || n === 3 ? 158 : 146, up(n)) + Math.sin(now * 1.3 + n) * 1.6; const X = [62, 152, 246, 340]; X.forEach((x, n) => { if (up(n) < 0.02) return; glow(x, Y(n), 52, GOLD, 0.4 * up(n)); dots(x, Y(n) - 34, 200 + (x - 200) * 0.16, 66, ramp(s, 1.6 + n, 3 + n), KRISHNA, 8); });
      g.globalAlpha = up(0); leaf(X[0], Y(0), 1.1, 0.12); g.globalAlpha = up(1); lotus(X[1], Y(1) + 4, 1.4, 1); g.globalAlpha = up(2); at(X[2], Y(2), 0, () => { g.beginPath(); g.moveTo(2, -23); g.bezierCurveTo(28, -27, 34, 6, 13, 21); g.bezierCurveTo(-3, 31, -25, 18, -22, -3); g.bezierCurveTo(-19, -19, -8, -22, 2, -23); g.closePath(); fill('#c8803a'); ink('255,214,130', 1, 1.6); for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(15 + n * 2 - n * n * 0.2, -15 + n * 2); g.quadraticCurveTo(24 - n * 2, 2, 11 - n * 2, 16); ink('255,226,158', 0.45, 0.8); } seg(2, -23, 0, -33, '150,96,58', 1, 2.6); g.beginPath(); g.moveTo(1, -29); g.quadraticCurveTo(17, -42, 30, -32); g.quadraticCurveTo(16, -25, 1, -29); fill('#2a5a52'); ink('142,200,170', 1, 1.1); }); g.globalAlpha = up(3); bowl(X[3], Y(3), 1.35, 'water', now); g.globalAlpha = 1;
      light(200, 240, 6.6, LAMP, 1); for (let n = 0; n < 3; n++) ring(200, 240, 13 + n * 7, GOLD, 0.75 - n * 0.2, 1.1);
    },
    offer({ s, now }) { // 做的、吃的、给的都献上去，身上的绳子松开
      sky(0.8); hills(222, L, R, 0.6); ground(230, '#1c1f38'); god(200, 44, 12, now, 1, 5); const lift = ramp(s, 0.6, 4), X = [[60, 176], [118, 122], [286, 122], [342, 176]]; X.forEach(([x, y0], n) => { const y = lerp(y0 + 40, y0, lift); glow(x, y, 44, GOLD, 0.35); dots(x, y - 22, 200 + (x - 200) * 0.18, 58, lift, KRISHNA, 6); if (n === 0) { seg(x - 24, y - 16, x + 6, y + 6, '176,124,72', 1, 4); path([[x - 2, y - 2], [x + 16, y + 14], [x + 22, y + 6], [x + 8, y - 4]]); g.closePath(); fill('#aab8dc'); ink(GOLD, 1, 1.1); seg(x + 2, y + 2, x + 34, y - 14, '176,124,72', 1, 3); } else if (n === 1) bowl(x, y, 1, 'rice'); else if (n === 2) altar(x, y + 14, 0.62, now); else { jar(x, y + 20, 38, 1); for (let m = 0; m < 5; m++) { ell(x + 18 + (m % 3) * 6, y + 18 - Math.floor(m / 3) * 4, 4, 2.4); fill('#c89a4a'); ink(GOLD, 1, 0.8); } } }); // 犁、饭、祭火、布施
      const o = ramp(s, 3, 6), x = 200, y = 194; glow(x, y, 80, GOLD, 0.25 + 0.35 * o); arjuna(x, y, 1, 9); for (let n = 0; n < 4; n++) { const c = n % 2 ? '132,112,150' : '206,170,116', q = ramp(o, n * 0.12, 0.6 + n * 0.12), pts = []; for (let m = 0; m <= 24; m++) { const u = m / 24, a = Math.PI * u, bx = x - Math.cos(a) * 19, by = y - 12 + n * 8 + Math.sin(a) * 6 + (u - 0.5) * (n % 2 ? 9 : -9), lx = x + (n - 1.5) * 44 + (u - 0.5) * 38, ly = 244 + (n % 2) * 8 + Math.sin(u * 8 + n) * 4; pts.push([lerp(bx, lx, q), lerp(by, ly, q * q)]); } path(pts); ink('30,22,34', 1, 5.4); path(pts); ink(c, 1, 3.6); for (let m = 1; m < 24; m += 2) seg(pts[m][0] - 1.3, pts[m][1] + 1.5, pts[m][0] + 1.3, pts[m][1] - 1.5, '60,44,48', 1, 0.9); }
    },
    same({ s, now }) { // 光照得一样；靠近的人，他中有我，我中有他
      sky(0.9); hills(206, L, R, 0.6); ground(214, '#1c1f38'); const gx = 200, gy = 74; glow(gx, gy, 240, KRISHNA, 0.45); const k = ramp(s, 3, 5.6); for (let n = 0; n < 21; n++) { const x = 200 + (n - 10) * 27, y = 224 + (n % 2) * 14, t = ramp(s, 0.2, 2.4); path([[gx, gy], [lerp(gx, x, t), lerp(gy, y, t)]]); ink(KRISHNA, 0.5, 1.2); }
      for (let n = 0; n < 21; n++) { const x = 200 + (n - 10) * 27, y = 224 + (n % 2) * 14, own = [7, 9, 10, 12, 14].includes(n), c = [LAMP, RED, '142,200,170', TAMAS, '246,170,196'][n % 5]; light(x, y, own ? 6 : 4.4, own ? GOLD : c, 1); if (own) { light(x, y, 2.8, KRISHNA, k); ring(x, y, 11, KRISHNA, k, 1.3); } } ell(gx, gy, 40, 40); fill('rgba(40,74,128,0.9)'); for (let n = 0; n < 4; n++) ring(gx, gy, 40 + n * 7, KRISHNA, 0.95 - n * 0.2, n ? 1 : 2); light(gx, gy, 7, KRISHNA, 1); for (let n = 0; n < 5; n++) { const a = (n / 5) * TAU + now * 0.1; light(gx + Math.cos(a) * 24, gy + Math.sin(a) * 24, 4, GOLD, k); }
    },
    turn({ s, now }) { // 转过身来，身上的黑壳一片片落在路上
      sky(0.7); hills(200, L, R, 0.7); ground(208, '#1c1b2c'); const gx = 330, gy = 78; god(gx, gy, 13, now, 1, 5); const T = (t) => [lerp(40, 262, t), 236 - Math.max(0, t) * (66 + 34 * t)]; g.beginPath(); for (let n = -30; n <= 38; n++) g.lineTo(...T(n / 30)); ink('70,84,128', 0.7, 15); g.beginPath(); for (let n = -30; n <= 38; n++) g.lineTo(...T(n / 30)); ink(GOLD, 0.6, 1.1); const t = ramp(s, 1, 6), [x, y] = T(t); glow(20, 230, 130, '70,20,30', 0.8 * (1 - 0.4 * t)); dots(x + 8, y - 8, gx - 18, gy + 14, ramp(s, 0.4, 2), KRISHNA, 16);
      light(x, y, 9, RED, 1 - t); light(x, y, 9, GOLD, ramp(t, 0.35, 1)); for (let n = 0; n < 12; n++) { const u = (n + 1) / 14, a = (n / 12) * TAU, off = t > u, q = cl((t - u) * 6), [fx, fy] = T(u); const px = off ? lerp(x + Math.cos(a) * 19, fx, q) : x + Math.cos(a) * 19, py = off ? lerp(y + Math.sin(a) * 19, fy + 6 + (n % 3) * 4, q) : y + Math.sin(a) * 19; at(px, py, a + Math.PI / 2 + q * 2, () => { path([[-6, -2], [1, -3.4], [7, -1], [4, 2.4], [-4, 2.6]]); g.closePath(); fill('#2a1a28'); ink(off ? '150,136,180' : RED, 0.95, 1); }); } for (let n = 0; n < 3; n++) ring(x, y, 15 + n * 8, GOLD, ramp(t, 0.6, 1) * (0.8 - n * 0.22), 1.2);
    },
    steps({ s, now }) { // 台阶有高低，到了那里都一样
      sky(0.9); const gx = 200, gy = 98; god(gx, gy, 13, now, 1, 3); ground(246, '#1c1f38'); for (let n = 0; n < 4; n++) { const w = 176 - n * 36, y = 246 - n * 17; g.beginPath(); g.rect(200 - w, y - 17, w * 2, 17); fill(['#2a2438', '#2c2c4a', '#2c365a', '#34426a'][n]); ink(GOLD, 0.95, 1.2); for (let m = 1; m < 14; m++) seg(200 - w + (m * w) / 7, y - 15, 200 - w + (m * w) / 7, y - 2, GOLD, 0.18, 0.6); }
      for (let n = 0; n < 24; n++) { const lv = n < 9 ? -1 : n < 15 ? 0 : n < 20 ? 1 : n < 23 ? 2 : 3, cnt = [9, 6, 5, 3, 1][lv + 1], i = n - [0, 9, 15, 20, 23][lv + 1], half = lv < 0 ? 184 : 158 - lv * 36, x0 = 200 + (cnt === 1 ? 0 : (i / (cnt - 1)) * 2 - 1) * (half - 6), y0 = lv < 0 ? 256 : 224 - lv * 17, a = ((n * 7) % 24 / 24) * TAU + now * 0.05, t = ramp(s, 0.6 + (n % 8) * 0.25, 3.8 + (n % 8) * 0.3), x = lerp(x0, gx + Math.cos(a) * 68, t), y = lerp(y0, gy + Math.sin(a) * 68, t); ring(x0, y0, 4.4, PALE, 0.5 * t, 0.8); if (t < 0.98) seg(x0, y0, x, y, GOLD, 0.35, 0.9); ring(x, y, 7, [TAMAS, '142,200,170', RED, LAMP, SILVER][lv + 1], t, 1.4); light(x, y, 4, t > 0.6 ? GOLD : [TAMAS, '142,200,170', RED, LAMP, SILVER][lv + 1], 1); }
      ring(gx, gy, 68, KRISHNA, 0.5 * ramp(s, 3, 6), 1); ring(gx, gy, 80, KRISHNA, 0.35 * ramp(s, 3, 6), 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
