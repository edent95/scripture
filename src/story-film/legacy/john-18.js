// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约翰福音》第 18 章故事版的画面：汲沦溪那边的园子、「我就是」、院子里的炭火、三次「我不是」、总督府的里面和外面。
// 光的说法照第 1 章与《路加福音》第 22、23 章：耶稣 金，门徒 稍大的蓝白，彼得 橙，祭司长、亚那、该亚法 淡紫，兵丁与差役 红，彼拉多 紫加冠，犹大 和第 13 章同一颗暗橙红、外面缠着红黑的影，巴拉巴 灰褐。
// 耶稣所爱的那个门徒没有写名字：蓝白，外面多一圈细环。上帝的国照全书画成一扇敞开的门。
// 砍耳朵只画刀的一道弧和暗下去的一点光；打耳光只画一道短弧。
// 第 19–21 章共用的布景在 trialProps(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { HOLY, JOHN, KING, PHAR, RND, STONE, WOOD, johnProps } from './john-1.js';
import { JUDAS } from './john-13.js';
import { FOE } from './luke-1.js';
import { passion } from './luke-22.js';

export { FOE };
export const BAR = '190,158,122', COAL = '240,140,80', ROPE = '206,176,128';

export function trialProps(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const S = passion(K), J = johnProps(K), { box, fade, haze, quad, shape, one, prints, lamp, crown, day, far, olive } = J;
  const { spear, club, trees, rooster, seat, judas, cup, flat } = S;
  const foe = (x, y, a = 1, r = 4.2) => light(x, y, r, FOE, a), priest = (x, y, a = 1, r = 4.6) => light(x, y, r, PHAR, a), dis = (x, y, now = 0, a = 1, r = 5) => one(x, y, LAMP, r, a, now);
  /** 耶稣所爱的那个门徒 */
  const loved = (x, y, now, a = 1, r = 5.4) => { one(x, y, LAMP, r, a, now); ring(x, y, r + 4.6, LAMP, 0.85 * a, 1.2); };
  const ruler = (x, y, r = 6.6, a = 1) => { light(x, y, r, KING, a); crown(x, y - r * 0.62, r / 8, a); };
  /** 短刀剑：两边笔直、尖头，木柄；柄在 (x, y)，尖朝 rot */
  const sword = (x, y, rot, k = 1, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); path([[4, -3.2], [35, -3.2], [44, 0], [35, 3.2], [4, 3.2]]); g.closePath(); fill('#6d7690'); ink('206,214,234', 1, 1.1); seg(7, 0, 37, 0, '206,214,234', 0.6, 0.8); box(1, -4.4, 3.2, 8.8, '#5a3e28', WOOD, 1, 0.9); box(-10, -2.3, 11, 4.6, '#6a4a30', WOOD, 1, 0.9); for (const e of [-7, -4, -1]) seg(e, -2.3, e, 2.3, '40,28,20', 0.9, 0.8); box(-12, -3, 2.6, 6, '#5a3e28', WOOD, 1, 0.9); }));
  /** 展开的书卷：两头自己卷着，没有木轴；字是长短不一的短道 */
  const scroll = (x, y, w, h, done = 1, k = 1, cols = 3) => at(x, y, 0, () => { g.scale(k, k); path([[-w / 2, -h / 2 + 1], [0, -h / 2 - 1], [w / 2, -h / 2 + 1], [w / 2, h / 2], [0, h / 2 + 1.5], [-w / 2, h / 2]]); g.closePath(); fill('#cbb98f'); ink('255,240,204', 1, 1.2); const rows = Math.max(2, Math.floor((h - 8) / 6)), cw = (w - 14) / cols; for (let n = 0; n < rows * cols * done; n++) { const c = cols - 1 - Math.floor(n / rows), q = n % rows, X = -w / 2 + 8 + c * cw; let e = X + cw - 4; const end = X + RND[n % 200][0] * cw * 0.35; for (let m = 0; e > end && m < 30; m++) { const d = 1.6 + RND[(n * 7 + m) % 240][1] * 3; seg(e, -h / 2 + 6 + q * 6, Math.max(end, e - d), -h / 2 + 6 + q * 6 + (m % 3 === 1 ? 1.4 : 0), '70,48,30', 1, 1.3); e -= d + 1.8; } } for (const e of [-1, 1]) { g.beginPath(); g.roundRect(e * w / 2 - 4.5, -h / 2 - 1, 9, h + 2, 4); fill('#a8946a'); ink('255,240,204', 1, 1.1); seg(e * w / 2 - 1, -h / 2 + 2, e * w / 2 - 1, h / 2 - 2, '90,66,40', 0.6, 0.8); } });
  const beams = (x, y, k, r0 = 16, r1 = 40, n = 20, c = GOLD) => { if (k > 0.01) for (let m = 0; m < n; m++) { const t = (m / n) * TAU + 0.05, q = (m % 2 ? 0.6 : 1) * (r1 - r0) * k * (0.8 + 0.2 * Math.sin(m * 2.3)); seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * (r0 + q), y + Math.sin(t) * (r0 + q), c, 0.8 * k, 1.3); } };
  const cam = (p, f) => { g.save(); g.translate(200 - p.cx * p.z, 145 - p.cy * p.z); g.scale(p.z, p.z); f(); g.restore(); };
  const wall = (x, y, w, h, c = '#2b3554', q = 14) => { box(x, y, w, h, c, STONE, 0.95, 1.4); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); for (let v = y + q, m = 0; v < y + h; v += q, m++) { seg(x, v, x + w, v, STONE, 0.18, 0.6); for (let e = x + (m % 2) * q; e < x + w; e += q * 2) seg(e, v, e, v + q, STONE, 0.13, 0.6); } g.restore(); };
  const steps = (x, y, w, n = 3) => { for (let m = 0; m < n; m++) box(x - m * 12, y + m * 8, w + m * 24, 8.4, '#3c4664', STONE, 1, 1.2); };
  /** 折凳：罗马官员坐的，弯腿、没有靠背 */
  const stool = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) for (const [c, w] of [['120,92,62', 4.2], [GOLD, 1.1]]) { g.beginPath(); g.moveTo(e * 14, 0); g.bezierCurveTo(e * 12, -9, -e * 11, -8, -e * 13, -19); ink(c, 1, w); } box(-17, -23, 34, 5, '#8a6c38', GOLD, 1, 1.1); g.beginPath(); g.roundRect(-16, -28, 32, 6, 3); fill('#6a3a6a'); ink('226,180,226', 1, 1); });
  /** 总督府一类的大房子：平顶、方柱门廊 */
  const palace = (x, y, k, c = '#2e3a5c', tint = GOLD) => at(x, y, 0, () => { g.scale(k, k); wall(-100, -104, 200, 104, c); box(-108, -112, 216, 9, '#4a5170', STONE, 1, 1.4); for (const e of [-86, 48]) wall(e, -138, 38, 27, c, 9); for (const e of [-88, 46]) box(e, -143, 42, 6, '#4a5170', STONE, 1, 1.1); box(-46, -84, 92, 84, '#0a0f1f', STONE, 1, 1.5); { const q = g.createLinearGradient(0, -84, 0, 0); q.addColorStop(0, 'rgba(150,100,66,0.5)'); q.addColorStop(1, 'rgba(246,196,116,0.85)'); box(-44, -82, 88, 82, q); } for (const e of [-46, -19, 11, 38]) { box(e, -82, 8, 82, '#46506e', STONE, 1, 1); box(e - 2.5, -86, 13, 6, '#59607c', STONE, 1, 1); } box(-52, -94, 104, 9, '#4a5170', tint, 1, 1.2); for (const e of [-80, 64]) box(e, -70, 14, 18, 'rgba(246,196,116,0.7)', GOLD, 0.9, 1); for (let n = 0; n < 3; n++) box(-54 - n * 7, n * 5, 108 + n * 14, 5.4, '#39425f', STONE, 0.9, 0.9); });
  /** 木架：一根直柱，一根横木。脚在 (x, y)，高 h */
  const cross = (x, y, h, a = 1, rot = 0) => fade(a, () => at(x, y, rot, () => { const w = h * 0.075, m = -h * 0.76, b = h * 0.34; box(-w / 2, -h, w, h, '#4c382a', WOOD, 1, 1.3); box(-b, m - w / 2, b * 2, w, '#5a4230', WOOD, 1, 1.3); for (const d of [-0.2, 0.18]) seg(w * d, -h + 3, w * d * 0.8, -4, WOOD, 0.45, 0.7); for (const d of [-0.18, 0.2]) seg(-b + 3, m + w * d, b - 3, m + w * d, WOOD, 0.45, 0.7); for (const e of [-1.05, -0.8, 0.8, 1.05]) seg(-w * 0.6, m + e * w, w * 0.6, m + e * w, '214,190,150', 1, 1.2); }));
  /** 粗绳：pts 一串点，带股纹 */
  const rope = (pts, w = 4, a = 1) => { if (pts.length < 2) return; path(pts); ink('44,32,24', a, w + 2); path(pts); ink('150,118,78', a, w); for (let n = 1; n < pts.length; n++) { const [x0, y0] = pts[n - 1], [x1, y1] = pts[n], d = Math.hypot(x1 - x0, y1 - y0) || 1, u = (x1 - x0) / d, v = (y1 - y0) / d, m = Math.max(1, Math.round(d / 5)); for (let q = 0; q < m; q++) { const x = lerp(x0, x1, (q + 0.5) / m), y = lerp(y0, y1, (q + 0.5) / m); seg(x - v * w * 0.42 - u * 1.4, y + u * w * 0.42 - v * 1.4, x + v * w * 0.42 + u * 1.4, y - u * w * 0.42 + v * 1.4, ROPE, a, 1); } } };
  const bend = (a, b, c, n = 14) => Array.from({ length: n + 1 }, (_, m) => { const t = m / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]]; });
  /** 说出来的话：三股小光点，朝 dir 流过去，越远越淡（盖过路加那个波纹的画法） */
  const say = (x, y, dir, now, c, a = 1, reach = 34, r0 = 9, wide = 0.5) => { if (a <= 0.02) return; for (let n = 0; n < 3; n++) { const t = dir + (n - 1) * wide * 0.62, N = Math.max(3, Math.round(reach / 13)); for (let m = 0; m < N; m++) { const q = (now * 0.34 + m / N + n * 0.21) % 1, d = r0 + q * reach, r = 1.9 - q * 0.7; ell(x + Math.cos(t) * d, y + Math.sin(t) * d + Math.sin(q * 5 + n * 2) * 1.6, r, r); fill(`rgba(${c},${a * Math.min(1, q * 7) * (1 - q * 0.75)})`); } } };
  /** 被捆着的耶稣：金光腰间一道粗绳，打了结，绳头垂下来；光很大时捆三道。k 捆了几成 */
  const loopAt = (x, y, r) => [x, y + r * (r > 15 ? 1.95 : 2.3)];
  // 绳子松松围成一圈，放在光下方的地上；光上什么也不压
  const bound = (x, y, now, r = 9, k = 1, n = 2) => { haze(x, y, r * 7, r * 5, 0.8); for (let m = 0; m < n; m++) ring(x, y, r * 1.9 + m * r * 0.8, GOLD, 0.5 - m * 0.2, 1); one(x, y, GOLD, r, 1, now); const [cx, cy] = loopAt(x, y, r), w = Math.max(1.8, r * 0.2), pts = []; for (let t = 0; t <= cl(k) + 0.001; t += 0.04) { const q = -0.5 + t * TAU * 1.12, z = 1 + t * 0.14; pts.push([cx + Math.cos(q) * r * 1.9 * z, cy + Math.sin(q) * r * 0.5 * z]); } if (k > 0.03) rope(pts, w); };
  /** 火把：木棍头上缠着布，烧着；(x, y) 手握的地方 */
  const torch = (x, y, k, now, rot = 0) => at(x, y, rot, () => { g.scale(k, k); haze(0, -40, 46, 42, 0.8, COAL); seg(0, 8, 0, -26, '120,88,56', 1, 3); quad([[-4, -25], [4, -25], [5, -35], [-5, -35]], '#3a2a22', WOOD, 1, 1); for (const [c, h, w] of [['222,96,50', 26, 7], ['255,196,104', 17, 4.4]]) { const t = Math.sin(now * 9 + x) * 2.4; shape([[-w, -34], [-w - 1, -40, t, -34 - h], [w + 1, -40, w, -34]]); g.closePath(); fill(`rgb(${c})`); } });
  /** 灯笼：一只有提绳的小陶罩，正面挖了几个孔，里面点着油灯 */
  const lantern = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); haze(0, 0, 40, 36, 0.8, '255,204,120'); shape([[-6, -11], [0, -25, 6, -11]]); ink(ROPE, 1, 1.3); shape([[-7, -11], [-12, -4, -10, 9], [10, 9], [12, -4, 7, -11]]); g.closePath(); fill('#6a4632'); ink('236,176,120', 1, 1.3); for (const [a, b, r] of [[0, 0, 4.4], [-7, 3, 1.5], [7, 3, 1.5], [0, -8, 1.3]]) { ell(a, b, r, r * 1.15); fill(`rgba(255,226,150,${0.88 + 0.12 * Math.sin(now * 7 + x)})`); } });
  /** 一堆炭火：石头围着，炭通红，几乎没有火苗 */
  const coals = (x, y, k, now, lo = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, -6, 110, 60, lo, COAL); haze(0, -4, 50, 26, lo, '255,190,110'); ell(0, 2, 34, 10); fill('#5e2016'); for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 40], t = a * TAU, q = Math.sqrt(b), u = Math.cos(t) * q * 27, v = Math.sin(t) * q * 7 - (1 - q) * 13, h = 0.55 + 0.45 * Math.sin(now * 1.7 + n * 2.1); shape([[u - 5, v + 1], [u - 3 - c, v - 4, u + 1, v - 4], [u + 6, v - 2, u + 4, v + 2], [u, v + 4, u - 5, v + 1]]); g.closePath(); fill(n % 9 === 0 ? '#4a2a24' : `rgb(${Math.round(176 + 72 * h * lo)},${Math.round(62 + 84 * h * lo)},${Math.round(34 + 26 * h * lo)})`); ink('255,176,104', 0.35 + 0.4 * h * lo, 0.8); } for (let n = 0; n < 11; n++) { const t = 0.16 + (n / 11) * TAU, [a, b] = RND[n]; ell(Math.cos(t) * 36, 3 + Math.sin(t) * 11, 6 + a * 2, 4.4 + b); fill('#454d68'); ink(STONE, 1, 1); } for (let n = 0; n < 5; n++) { const q = (now * 0.3 + n / 5) % 1; ell(Math.sin(n * 5 + q * 4) * 16, -10 - q * 40, 1, 1); fill(`rgba(255,180,110,${(1 - q) * lo})`); } });
  /** 总督府的审问厅 */
  const court = () => { g.fillStyle = '#1b2341'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 344, '#202a4a', 20); for (const x of [-190, -80, 30, 370, 480, 590]) { box(x - 11, -200, 22, 384, '#39425f', STONE, 1, 1.4); box(x - 16, 174, 32, 10, '#4a5170', STONE, 1, 1.2); } g.fillStyle = '#2a2a48'; g.fillRect(L * 2, 184, 2500, 500); seg(L, 184, R, 184, STONE, 0.9, 1.3); for (let n = -10; n < 22; n++) seg(200 + n * 34, 184, 200 + n * 70, 300, STONE, 0.16, 0.8); };
  /** 上帝的国：一扇敞开的门，不挨着地，里面整个是光 */
  const kdoor = (x, y, k, o, now) => at(x, y, 0, () => { g.scale(k, k); haze(0, -50, 190 * o + 20, 130 * o + 20, 1.1 * o); { const q = g.createLinearGradient(0, -100, 0, 0); q.addColorStop(0, `rgba(170,124,70,${o})`); q.addColorStop(1, `rgba(255,232,176,${o})`); box(-34, -98, 68, 98, '#0b1020'); box(-34, -98, 68, 98, q); } haze(0, -36, 40, 56, o, HOLY); for (const e of [-1, 1]) { const w = lerp(34, 9, o); quad([[e * 34, -98], [e * (34 - w + (o * 34)), -98 - 7 * o], [e * (34 - w + (o * 34)), 9 * o], [e * 34, 0]], '#5a4430', GOLD, 1, 1.3); } for (const e of [-42, 34]) box(e, -104, 8, 106, '#8a6c38', '255,226,158', 1, 1.4); box(-48, -112, 96, 10, '#8a6c38', '255,226,158', 1, 1.5); box(-44, 0, 88, 5, '#8a6c38', '255,226,158', 1, 1.2); });
  /** 一群拿着灯火和兵器的人，中间在 (x, y)；down 倒下多少 */
  const troop = (x, y, now, { down = 0, n = 18, w = 150, walk = 0, off = 40 } = {}) => { for (let m = 0; m < n; m++) { const [a, b, c] = RND[m + off], r = m % 3, px = x + ((m / n) - 0.5) * w + a * 9 + down * (12 + c * 26), py = y + (r - 1) * 17 + b * 7 + down * 9 - Math.abs(Math.sin(now * 5 + m)) * 2 * walk; const lean = down * (0.9 + c * 0.7) * (m % 2 ? 1 : -1), hy = down * 8; if (m % 6 === 1) torch(px + 6, py + 2 + hy, 0.86, now + m, 0.06 + lean); else if (m % 6 === 4) lantern(px + 9, py + 12 + hy, 0.8, now + m); else if (m % 6 === 0) spear(px + 6, py + 12 + hy, 44, 0.04 + lean); else if (m % 6 === 3) club(px + 7, py + 7 + hy, 0.15 + lean, 0.8); else if (m % 6 === 5) sword(px + 7, py + 3 + hy, -Math.PI / 2 + 0.1 + lean, 0.6); if (down > 0.02) { ell(px, py + 5, 10 * down, 2.6 * down); fill(`rgba(6,8,18,${0.7 * down})`); } if (m % 5 === 2) priest(px, py, 1, 4); else foe(px, py, 1, 4.2); } };
  const night = (now, mx = 70, my = 46, a = 1) => { sky(1); K.moon(mx, my, a); };
  return { ...S, ...J, beams, bend, bound, cam, coals, club, court, cross, cup, dis, flat, foe, judas, kdoor, lantern, loved, night, palace, priest, rooster, rope, ruler, say, scroll, seat, spear, steps, stool, sword, torch, trees, troop, wall };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
const Y = (z, cx, cy) => ({ z, cx, cy });
export const BEATS = [
  b('过了汲沦溪', 'brook', 7),
  b('也知道，因为耶稣常常', 'known', 6.5),
  b('他们拿着灯笼、火把和兵器', 'torches', 7),
  b('他走出来，对他们说', 'meet', 6.5, { out: 1 }),
  b('他们就往后退，倒在地上', 'meet', 6, { out: 1, fall: 1 }),
  b('就让这些人走吧', 'meet', 7, { out: 1, go: 1 }),
  b('削掉了那人的右耳', 'slash', 6),
  b('父给我的这杯', 'chalice', 7),
  b('把他捆了起来', 'bind', 6.5),
  b('带到亚那那里', 'led', 7),
  b('彼得却站在门外', 'gate', 6.5),
  b('把彼得带了进去', 'gate', 6, { in: 1 }),
  b('看门的女仆对彼得说', 'gate', 6.5, { in: 1, ask: 1 }),
  b('生了一堆炭火', 'yard', 7, { sit: 1 }),
  b('大祭司盘问耶稣', 'hall', 6, { q: 1 }),
  b('我向来是公开对世人说话的', 'openly', 7),
  b('就打了他一个耳光', 'hall', 5.5, { q: 1, slap: 1, ...Y(1.35, 230, 190) }),
  b('你为什么打我', 'hall', 6, { q: 1, slap: 1, back: 1, ...Y(1.35, 230, 190) }),
  b('送到大祭司该亚法那里', 'across', 6.5),
  b('他否认说', 'yard', 6, { sit: 1, no: 1, ...Y(1.45, 232, 210) }),
  b('你和他一起在园子里吗', 'yard', 6.5, { sit: 1, no: 1, kin: 1, ...Y(1.3, 240, 176) }),
  b('立刻，鸡就叫了', 'yard', 6, { sit: 1, no: 2, crow: 1, ...Y(1.12, 236, 142) }),
  b('免得沾染不洁净', 'sill', 7.5),
  b('你们告这个人什么罪', 'front', 6.5, { ask: 1 }),
  b('我们没有权处死任何人', 'front', 7, { ask: 0.3, sword: 1 }),
  b('自己将要怎样死', 'hint', 6.5),
  b('你是犹太人的王吗', 'inside', 6, { king: 1 }),
  b('还是别人对你讲到我的', 'inside', 6.5, { king: 1, heard: 1 }),
  b('我的国不属于这世界', 'realm', 8),
  b('就是要为真理作见证', 'truth', 7.5),
  b('真理是什么', 'turn', 7),
  b('我查不出他有什么罪', 'custom', 6),
  b('你们有个惯例', 'custom', 7, { two: 1 }),
  b('要巴拉巴', 'custom', 6.5, { two: 1, roar: 1, z: 1 }),
  b('这巴拉巴是个强盗', 'robber', 7),
];
const CAM = Y(1, 200, 145);
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { meet: { out: 0, fall: 0, go: 0 }, gate: { in: 0, ask: 0 }, yard: { sit: 0, no: 0, kin: 0, crow: 0, ...CAM }, hall: { q: 0, slap: 0, back: 0, ...CAM }, front: { ask: 0, sword: 0 }, inside: { king: 0, heard: 0 }, custom: { two: 0, roar: 0, z: 0 } });

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const T = trialProps(K), { beams, bend, bound, box, cam, club, coals, court, cross, crown, cup, curve, day, dis, fade, far, flat, foe, ground, haze, house, jerusalem, jesus, kdoor, lamp, lantern, loved, night, olive, one, palace, priest, prints, quad, rings, road, room, rooster, rope, row, ruler, say, scroll, shape, spear, steps, stone, stool, strands, sword, temple, torch, trees, troop, tufts, wall } = T;
  const judas = (x, y, now, dark = 1, r = 5) => { T.shade(x, y - 7, 0.62 * (r / 5), now, dark); light(x, y, r, JUDAS, 1); }; // 和第 13 章同一颗暗橙红
  const garden = (now, a = 1) => { far(166, 0.7); ground(172, '#152039'); trees(now, a); tufts(190, 80, now); };
  const SPOTS = [[36, 206], [60, 222], [30, 236], [84, 208], [92, 236], [58, 252], [112, 224], [14, 222], [118, 250], [84, 256], [136, 236]];
  /** 十一个门徒：第 0 个是彼得，第 1 个是耶稣所爱的 */
  const who = (n, x, y, now, a = 1, r = 5) => (n === 0 ? one(x, y, JOHN, r + 0.6, a, now) : n === 1 ? loved(x, y, now, a, r) : dis(x, y, now, a, r - 0.4));

  return {
    brook({ s, now }) {
      // 夜里，过一道溪；溪那边是种着橄榄树的园子
      night(now, 210, 40); far(150, 0.6); jerusalem(52, 158, 0.4, now, { lit: 0.6 }); ground(158, '#17203c'); const C = (y) => 176 + (y - 158) * 0.16 + Math.sin(y * 0.06) * 9, W = (y) => 8 + (y - 158) * 0.2, A = [], B = []; for (let y = 158; y <= 310; y += 6) { A.push([C(y) - W(y), y]); B.push([C(y) + W(y), y]); } path([...A, ...[...B].reverse()]); g.closePath(); fill('#1d3a66'); path(A); ink(LAMP, 0.8, 1.2); path(B); ink(LAMP, 0.8, 1.2); for (let n = 0; n < 16; n++) { const y = 166 + ((n * 9 + now * 7) % 134), x = C(y) + (RND[n][0] - 0.5) * W(y); seg(x - 4 - n % 5, y, x + 4 + n % 4, y + 1, LAMP, 0.6, 1); }
      for (const [x, y] of [[180, 214], [194, 218], [206, 215], [218, 219]]) stone(x, y + 4, 0.7, x % 9); for (const [x, y, k] of [[250, 182, 0.9], [300, 176, 0.9], [350, 184, 1], [392, 178, 0.9], [276, 208, 1.2], [336, 214, 1.35], [386, 226, 1.4], [450, 200, 1.2], [520, 210, 1.3], [600, 200, 1.2], [690, 212, 1.3]]) olive(x, y, k, now); tufts(200, 70, now, 50);
      const Q = curve([-30, 236], [90, 224], [190, 208], [316, 236]), t = ramp(s, 0.1, 6.6); for (let n = 10; n >= 0; n--) { const q = t * 1.02 - 0.09 - n * 0.045; if (q > 0.02) { const [x, y] = Q(q); who(n, x, y - 6 + (n % 2) * 8, now, 1, 4.6); } } const [x, y] = Q(t); prints(Q, t, GOLD, 1, 0.045); jesus(x, y - 6, now, 7.6);
    },
    known({ s, now }) {
      // 犹大也认得这地方：他站在远处的坡上，望着树底下常常坐着人的那块空地
      night(now, 330, 44); garden(now); olive(236, 214, 1.7, now); olive(346, 222, 1.6, now); const k = ramp(s, 1, 5); haze(290, 230, 120, 46, 0.7); for (let n = 0; n < 11; n++) { const t = (n / 11) * TAU + 0.2; fade(0.95, () => who(n, 292 + Math.cos(t) * (50 + (n % 3) * 8), 236 + Math.sin(t) * 17, now, 1, 4.4)); } jesus(292, 232, now, 7.4);
      shape([[L, 150], [-60, 160, 40, 176], [130, 192, 240, 262], [280, 300], [L, 300]]); g.closePath(); fill('#1a2543'); ink(STONE, 0.7, 1.2); const x = lerp(4, 86, k), y = lerp(158, 174, k); judas(x, y, now, 1, 5.8); for (let n = 0; n < 9; n++) { const u = 0.12 + n * 0.08; if (u < k) { ell(lerp(x, 280, u), lerp(y, 226, u) - Math.sin(u * Math.PI) * 8, 1.7, 1.7); fill('rgba(222,120,110,0.85)'); } } prints((q) => [lerp(-30, x, q), lerp(178, y + 9, q)], 1, FOE, 0.9, 0.09);
    },
    torches({ s, now }) {
      night(now, 60, 44, 0.9); garden(now); const k = ramp(s, 0.2, 6); haze(lerp(480, 280, k), 210, 200, 90, 0.6, '240,140,80'); troop(lerp(500, 286, k), 214, now, { n: 21, w: 190, walk: 1 - ramp(s, 5.6, 6.6) }); judas(lerp(380, 164, k), 212, now, 1, 5.8); for (let n = 0; n < 11; n++) who(n, SPOTS[n][0] * 0.8 - 14, SPOTS[n][1], now, 0.9, 4.2); jesus(46, 200, now, 7);
    },
    meet({ s, now, p, B }) {
      night(now, 60, 44, 0.9); garden(now); const f = B.p.fall ? ramp(s, 0.9, 2.6) : p.fall, G = p.go, x = lerp(70, 168, B.p.fall || B.p.go ? 1 : ramp(s, 0.6, 5) * p.out), y = 212; haze(300, 214, 170, 80, 0.6, '240,140,80');
      if (f > 0.01) { haze(x, y, 260 * f, 110 * f, f); for (let n = 0; n < 5; n++) { const q = cl(s * 0.4 - n * 0.12); g.beginPath(); g.ellipse(x, y, 20 + q * 190, 10 + q * 62, 0, -0.55, 0.55); ink(HOLY, f * (1 - q) * 1.2, 2); } }
      troop(300 + f * 22, 214, now, { n: 21, w: 164, down: f }); { const jx = 234 + f * 18, jy = 236 + f * 8; judas(jx, jy, now, 1, 5.4); }
      if (B.p.fall !== 1 && G < 0.02) say(x, y, 0, now, GOLD, p.out, 46, 14, 0.42);
      // 「让这些人走」：门徒往后走远，他一个人站在当中
      for (let n = 0; n < 11; n++) { const [a, c] = SPOTS[n], q = G > 0.01 ? ramp(s, 1 + (n % 5) * 0.3, 5.4 + (n % 5) * 0.3) * (B.p.go ? 1 : 0) : 0, X = a - q * 70 - (1 - q) * 6, Yy = c - q * 26; if (q > 0.05) for (let m = 1; m < 5; m++) { ell(X + m * 10, Yy + 7 + (m % 2) * 3, 2, 1.2); fill(`rgba(${LAMP},${0.6 - m * 0.12})`); } who(n, X, Yy, now, 1, lerp(4.6, 3.8, q)); }
      if (G > 0.01) { haze(x - 50, y, 170, 80, 1.1 * G); say(x, y, 0, now, GOLD, G, 40, 16, 0.5); } jesus(x, y, now, 9, 1, 3);
    },
    slash({ s, now }) {
      // 一刀：只画刀划过的弧，和一点暗下去的光
      night(now, 330, 40, 0.8); garden(now, 0.8); haze(300, 190, 150, 90, 0.7, COAL); torch(338, 200, 1.7, now); torch(384, 214, 1.5, now + 2, 0.1); foe(322, 214, 1, 7); foe(368, 230, 1, 7); const c = ramp(s, 1.2, 1.9), d = ramp(s, 1.8, 3), vx = 252, vy = 214, a = lerp(-1.95, 0.16, c); jesus(60, 200, now, 10); one(118, 236, JOHN, 10, 1, now); shape([[126, 232], [140, 226, 146, 220]]); ink(JOHN, 0.9, 3); prints((q) => [lerp(76, 130, q), 246], 1, JOHN, 1.4, 0.22);
      if (c > 0.02) for (const [r, w, al] of [[98, 5, 0.9], [86, 2.4, 0.6], [74, 1.4, 0.4]]) { g.beginPath(); g.arc(154, 218, r, -1.95, a); ink('240,245,255', al * (1 - d * 0.65), w); } sword(154, 218, a, 1.9); light(vx, vy, 9, LAMP, lerp(1, 0.4, d)); if (d > 0) { haze(vx, vy, 60 * d, 46 * d, 0.7 * d, FOE); for (let n = 0; n < 5; n++) seg(vx + 8 + n * 3, vy - 14 - n * 2, vx + 14 + n * 6, vy - 20 - n * 5, FOE, d * (0.9 - n * 0.14), 1.8); }
    },
    chalice({ s, now }) {
      // 刀收进鞘里；父给的那一杯，从上面来
      night(now, 340, 40, 0.8); garden(now, 0.8); const k = ramp(s, 0.4, 2.4), c = ramp(s, 2.2, 6.2), cy = lerp(72, 170, c); haze(232, -10, 260, 150, 0.4 + 0.7 * c); haze(232, cy - 20, 110, 90, c); for (let n = 0; n < 26; n++) { const [a, d] = RND[n + 20], q = (now * 0.14 + d) % 1; ell(232 + (a - 0.5) * 90 * (1 - q * 0.6), lerp(-30, cy - 10, q), 1.7, 2); fill(`rgba(${HOLY},${c * Math.sin(Math.PI * q)})`); } fade(ramp(s, 1.2, 2.6), () => cup(232, cy, 2.2, 1)); jesus(232, 208, now, 11, 1, 3);
      at(84, 240, -0.12, () => { const x = lerp(-66, 0, k); sword(-6 + x, 0, 0, 1.7); g.save(); path([[2, -9], [62, -9], [80, 0], [62, 9], [2, 9]]); g.closePath(); fill('#5a3c28'); ink('226,176,120', 1, 1.6); seg(6, 0, 68, 0, '226,176,120', 0.5, 1); for (const e of [12, 30]) seg(e, -11.5, e, 11.5, '226,176,120', 0.9, 2.2); shape([[20, -11], [34, -34, 58, -11]]); ink('150,104,62', 1, 3); g.restore(); }); one(66, 212, JOHN, 8, 1, now);
    },
    bind({ s, now }) {
      night(now, 60, 40, 0.9); garden(now, 0.7); const k = ramp(s, -0.6, 4.6), x = 200, y = 200; haze(x, y, 170, 100, 0.6, COAL); for (const [a, c, q] of [[92, 178, 0], [306, 182, 1], [350, 232, 2], [48, 230, 3]]) torch(a, c + 22, 1.15, now + q); for (let n = 0; n < 14; n++) { const t = -0.35 + (n / 14) * TAU, r = lerp(150, 78 + (n % 3) * 17, ramp(s, 0, 2)); if (Math.sin(t) > 0.72) continue; const px = x + Math.cos(t) * r * 1.25, py = y + 6 + Math.sin(t) * r * 0.5; n % 5 === 2 ? priest(px, py, 1, 6) : foe(px, py, 1, 6); if (n % 3 === 0) spear(px + 8, py + 16, 60, 0.03); }
      bound(x, y, now, 23, k, 2); if (k > 0.75) for (const e of [-1, 1]) { rope(bend([x + e * 46, y + 46], [x + e * 70, y + 54], [x + e * 86, y + 26]), 4.4, (k - 0.75) * 4); foe(x + e * 90, y + 20, 1, 7); }
    },
    led({ s, now }) {
      // 高墙大门里站着两个人：亚那，和他女婿该亚法
      night(now, 60, 40); g.fillStyle = '#141d38'; g.fillRect(L, 150, R - L, 500); row(170, now, 0.15, 0.95, -150); ground(176, '#1d2643'); wall(236, 66, 640, 120, '#2b3554', 13); box(228, 58, 660, 9, '#4a5170', STONE, 1, 1.4); box(282, 92, 82, 94, '#0a0f1f', STONE, 1, 2); { const q = g.createLinearGradient(0, 92, 0, 186); q.addColorStop(0, 'rgba(120,80,60,0.6)'); q.addColorStop(1, 'rgba(236,170,100,0.9)'); box(284, 94, 78, 92, q); } box(272, 82, 102, 11, '#5a4430', WOOD, 1, 1.4); one(312, 158, PHAR, 9.5, 1, now); one(342, 166, PHAR, 7, 0.9, now); say(312, 158, 0.3, now, PHAR, ramp(s, 4.4, 6), 24, 12, 0.5);
      const t = ramp(s, 0, 5.4), X = lerp(20, 214, t), Yy = lerp(236, 214, t); prints((q) => [lerp(-20, X - 8, q), lerp(250, Yy + 14, q)], 1, GOLD, 1, 0.08); for (const [a, c, m] of [[-40, -10, 0], [-44, 12, 1], [-18, 20, 2], [20, 16, 0], [32, -2, 1], [22, -18, 2], [-14, -20, 0]]) { foe(X + a, Yy + c, 1, 4.6); m === 0 ? torch(X + a + 6, Yy + c + 6, 0.9, now + a) : m === 1 ? spear(X + a + 6, Yy + c + 12, 48, 0.04) : lantern(X + a + 9, Yy + c + 12, 0.8, now); } rope(bend([X + 17, Yy + 20], [X + 30, Yy + 18], [X + 32, Yy + 1]), 2.2); bound(X, Yy, now, 9, 1, 1);
    },
    gate({ s, now, p, B }) {
      const z = 1 + p.ask * 0.45; g.save(); g.translate(200 - lerp(200, 196, p.ask) * z, lerp(145 - 145 * z, 150 - 196 * z, p.ask)); g.scale(z, z); night(now, 50, 40, 1 - p.ask); g.fillStyle = '#141d38'; g.fillRect(L * 2, 150, 2400, 500); ground(196, '#1d2643'); wall(-420, 74, 588, 124, '#26304e', 13); wall(252, 74, 640, 124, '#26304e', 13); box(-430, 66, 606, 9, '#4a5170', STONE, 1, 1.3); box(244, 66, 660, 9, '#4a5170', STONE, 1, 1.3); box(166, 58, 88, 13, '#5a4430', WOOD, 1, 1.5);
      box(168, 72, 84, 126, '#1a2140'); haze(214, 178, 60, 40, 0.9, COAL); quad([[168, 72], [150, 80], [150, 208], [168, 198]], '#5a4430', WOOD, 1, 1.5); for (const y of [100, 170]) seg(151, y + 3, 167, y, WOOD, 1, 3); g.save(); g.beginPath(); g.rect(168, 72, 84, 126); g.clip(); coals(226, 180, 0.42, now); for (const [x, y] of [[204, 172], [246, 174], [216, 164]]) foe(x, y, 1, 2.8); g.restore();
      if (B.p.in) { const t = B.p.ask ? 1 : ramp(s, 0.4, 5), t2 = p.in; one(lerp(90, 196, t), lerp(238, 214, t), JOHN, 7.4, lerp(1, 0.62, B.p.ask ? ramp(s, 2.6, 4) : 0), now); loved(lerp(150, 222, t), lerp(224, 198, t) - 4, now, B.p.ask ? 1 - ramp(s, 0, 1) : 1, 5.6); one(252, 212, '255,226,200', 6, 1, now); if (t2 > 0 && !B.p.ask) prints((q) => [lerp(90, 188, q), lerp(252, 226, q)], t, JOHN, 1.1, 0.1); if (B.p.ask) { say(252, 212, Math.PI, now, '255,226,200', ramp(s, 0.6, 1.8) * (1 - ramp(s, 3, 4.4) * 0.6), 34, 11, 0.45); const w = ramp(s, 3, 5); for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(196, 214, 15 + n * 5, -0.8, 0.8); ink(JOHN, w * (0.95 - n * 0.3), 2.2); } } } else { const t = ramp(s, 0.2, 4.8); loved(lerp(36, 206, t), lerp(238, 190, t), now, 1, lerp(6.4, 5, t)); prints((q) => [lerp(30, 206, q), lerp(250, 202, q)], t, LAMP, 1, 0.08); one(lerp(-20, 90, t), 238, JOHN, 7.4, 1, now); one(252, 212, '255,226,200', 6, 1, now); bound(236, 168, now, 4.6, 1, 0); }
      g.restore();
    },
    yard({ s, now, p, B }) {
      cam(p, () => {
        const no = p.no; sky(1); K.moon(lerp(70, 120, p.crow), lerp(46, 84, p.crow), 1 - p.crow * 0.5); K.dawn(0.3 * p.crow); wall(L, 88, 1300, 94, '#26304e', 13); box(L, 80, 1300, 9, '#39425f', STONE, 1, 1.3); box(60, 104, 52, 76, '#0a0f1f', STONE, 1, 1.6); { const q = g.createLinearGradient(0, 104, 0, 180); q.addColorStop(0, 'rgba(110,72,50,0.6)'); q.addColorStop(1, 'rgba(236,170,100,0.8)'); box(62, 106, 48, 74, q); } box(52, 95, 68, 10, '#5a4430', WOOD, 1, 1.3);
        g.fillStyle = '#1d2643'; g.fillRect(L, 182, R - L, 500); seg(L, 183, R, 183, STONE, 0.7, 1.1); for (let n = 0; n < 50; n++) { const [a, c, d] = RND[n + 30]; ell(L + a * 1240, 196 + c * 80, 10 + d * 10, 3); ink(STONE, 0.18, 0.8); }
        const lo = 0.75 + 0.25 * p.sit; coals(218, 232, 1.05, now, lo); [[156, 214, 0], [172, 252, 1], [214, 196, 0], [250, 200, 1], [286, 256, 0], [196, 200, 1]].forEach(([x, y, r], n) => { r ? foe(x, y, 1, 5.4) : light(x, y, 5.4, LAMP, 1); g.beginPath(); g.arc(x, y, 9, Math.atan2(232 - y, 218 - x) - 0.8, Math.atan2(232 - y, 218 - x) + 0.8); ink(COAL, 0.8, 1.3); }); // 朝着炭火的那一面是暖的
        const px = lerp(lerp(400, 268, B.p.no || B.p.crow ? 1 : ramp(s, 0.4, 5)), 318, no / 2), py = lerp(226, 236, no / 2), dim = lerp(1, 0.55, no / 2); if (p.sit < 0.99 && no < 0.01) prints((q) => [lerp(420, px + 10, q), 240], 1, JOHN, 1, 0.1); for (let n = 0; n < 2; n++) { const on = cl(no - n); if (on > 0.02) { const X = lerp(268, 318, n / 2); g.setLineDash([3, 3]); ring(X, lerp(226, 236, n / 2), 8, JOHN, on * 0.9, 1.4); g.setLineDash([]); } } one(px, py, JOHN, lerp(7, 5.4, no / 2), dim, now);
        if (B.p.no === 1 && !B.p.kin) for (const [x, y] of [[250, 200], [214, 196]]) say(x, y, Math.atan2(py - y, px - x), now + x, LAMP, 1 - ramp(s, 3, 5) * 0.6, 40, 9, 0.4);
        // 那人的亲戚指着他：园子里的那一幕浮在上头
        const kn = p.kin * (1 - p.crow); if (kn > 0.02) { const kx = lerp(250, 276, kn); light(kx, 206, 6.4, LAMP, kn); say(kx, 206, Math.atan2(py - 206, px - kx), now, LAMP, kn, 26, 9, 0.5); fade(kn * ramp(s, 1.2, 3.4), () => { haze(228, 128, 110, 66, 1, '120,170,150'); olive(180, 158, 1.1, now); olive(284, 156, 1.1, now); light(222, 136, 6, GOLD, 1); light(244, 142, 5, JOHN, 1); for (const [x, y] of [[250, 176], [246, 188]]) { ell(x, y, 2.6, 2.6); fill('rgba(200,220,240,0.9)'); } }); }
        if (p.z < 1.04 || p.crow > 0.02) rooster(338, 80, 1.15, p.crow > 0.02 ? p.crow : 0.02 + 0.02 * Math.sin(now * 1.4), now); if (p.crow > 0.02) for (let n = 0; n < 3; n++) for (let m = 0; m < 3; m++) { const q = (now * 0.5 + n / 3) % 1, t = Math.PI + 0.32 + (m - 1) * 0.36; seg(316 + Math.cos(t) * (12 + q * 44), 20 + Math.sin(t) * (12 + q * 44), 316 + Math.cos(t) * (22 + q * 52), 20 + Math.sin(t) * (22 + q * 52), '255,226,158', p.crow * Math.sin(Math.PI * q), 2); }
      });
    },
    hall({ s, now, p, B }) {
      cam(p, () => {
        room(now, { FY: 184 }); lamp(196, 118, now, 1, 1); box(176, 124, 44, 5, '#5a4430', WOOD, 1, 1.1); lamp(356, 124, now, 1, 0.9); box(338, 130, 40, 5, '#5a4430', WOOD, 1, 1.1); steps(66, 162, 112); box(70, 146, 68, 17, '#59607c', STONE, 1, 1.4); g.beginPath(); g.roundRect(74, 139, 60, 8, 4); fill('#4a3c6a'); ink(PHAR, 1, 1.2); one(160, 148, PHAR, 9, 1, now); for (const [x, y] of [[36, 206], [54, 226], [24, 236]]) priest(x, y, 1, 5.2);
        const gx = 240, gy = 214; for (const [e, c] of [[-30, 6], [52, 14]]) { foe(gx + e, gy + c, 1, 5); spear(gx + e * 1.2, gy + 26, 60, 0); } say(160, 148, 0.7, now, PHAR, p.q * (1 - p.slap), 54, 14, 0.4);
        // 问的是他的门徒和教导：几点蓝白的光、一卷书浮在中间
        const th = p.q * (1 - p.slap) * ramp(s, 1.4, 3.4); fade(th, () => { haze(188, 82, 90, 40, 0.8); for (let n = 0; n < 6; n++) dis(138 + n * 13, 74 + (n % 2) * 9, now, 1, 3.8); scroll(256, 78, 54, 30, 1, 1, 2); });
        const sl = B.p.back ? 1 : p.slap > 0.01 ? ramp(s, 1.4, 1.9) : 0, bk = B.p.back ? ramp(s, 1.2, 5) : p.back, fx = lerp(330, 274, Math.max(p.slap, sl)) + bk * 34, fy = 206; foe(fx, fy, 1, 6.4); if (sl > 0 && bk < 0.5) { const a = (1 - ramp(s, 2.2, 5.4) * 0.45) * (1 - bk * 2); for (const [r, w] of [[30, 4], [24, 2]]) { g.beginPath(); g.arc(gx + 8, gy + 2, r, -1.5, -1.5 + 1.7 * sl); ink('255,176,150', a, w); } for (let n = 0; n < 5; n++) { const t = -0.9 + n * 0.32; seg(gx + Math.cos(t) * 14, gy + Math.sin(t) * 14, gx + Math.cos(t) * 21, gy + Math.sin(t) * 21, FOE, a * sl, 1.8); } }
        bound(gx - (B.p.slap && !B.p.back ? 8 * sl * (1 - ramp(s, 2.6, 4)) : 0), gy, now, 11, 1, 1); if (bk > 0.01) { say(gx, gy, -0.1, now, GOLD, bk, 38, 19, 0.45); haze(gx, gy, 90 * bk, 60 * bk, bk); }
      });
    },
    openly({ s, now }) {
      // 白天，圣殿院子里、会堂门口：人人都听得见
      const k = ramp(s, 0.4, 5.6); day(0.6); far(140, 0.8); ground(146, '#262e4e'); T.colonnade(L, 60, 158, 60, 32); T.colonnade(232, R, 158, 60, 32); temple(146, 168, 0.8, now, { door: 0.4, glow: 0.8 }); house(338, 188, 1.25, now, { stair: 0, lit: 1 }); haze(200, 214, 250 * k, 80 * k, 0.9 * k); jesus(200, 206, now, 9.6, 1, 3); for (const e of [-1, 1]) strands(200, 206, e, now, k, 210, 0.7); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n + 70], x = -40 + a * 480, y = 194 + c * 72; if (Math.hypot(x - 200, (y - 206) * 1.4) < 32) continue; const r = Math.hypot(x - 200, y - 206), q = ramp(s, 0.8 + r * 0.014, 2.2 + r * 0.014); light(x, y, 3.2 + d, LAMP, 1 - q * 0.8); light(x, y, 3.4 + d, '255,226,168', q); }
    },
    across({ s, now }) {
      night(now, 200, 38); g.fillStyle = '#141d38'; g.fillRect(L, 150, R - L, 500); for (const [x, w] of [[-330, 420], [292, 700]]) { wall(x, 70, w, 116, '#2b3554', 13); box(x - 8, 62, w + 16, 9, '#4a5170', STONE, 1, 1.3); } ground(186, '#1d2643'); for (const [x, c] of [[46, 1], [344, 1]]) { box(x - 24, 104, 48, 82, '#0a0f1f', STONE, 1, 1.8); const q = g.createLinearGradient(0, 104, 0, 186); q.addColorStop(0, 'rgba(120,80,60,0.6)'); q.addColorStop(1, `rgba(236,170,100,${0.9 * c})`); box(x - 22, 106, 44, 80, q); box(x - 32, 94, 64, 10, '#5a4430', WOOD, 1, 1.3); } one(46, 164, PHAR, 8, 0.85, now); one(344, 164, PHAR, 8.6, 1, now); one(326, 174, PHAR, 4.6, 1, now); one(362, 176, PHAR, 4.6, 1, now);
      const Q = curve([60, 196], [120, 250], [240, 254], [318, 204]), t = lerp(0.12, 0.92, ramp(s, 0.2, 6)), [x, y] = Q(t); road(Q, 16, 16); prints(Q, t, GOLD, 1.1); for (const [a, c, m] of [[-26, 8, 0], [22, 12, 1], [26, -12, 0], [-22, -14, 1]]) { foe(x + a, y - 6 + c, 1, 5); m ? torch(x + a + 6, y + c, 1, now + a) : spear(x + a + 6, y + c + 8, 50, 0.04); } rope(bend([x + 18, y + 15], [x + 25, y + 16], [x + 23, y + 7]), 2.2); bound(x, y - 6, now, 9.6, 1, 1);
    },
    sill({ s, now }) {
      // 门槛：他被带进去；带他来的人停在外面，心里想着今晚的逾越节筵席
      day(0.55); far(120, 0.6); wall(210, -200, 700, 386, '#2e3a5c', 18); box(246, 52, 116, 134, '#0a0f1f', STONE, 1, 2); { const q = g.createLinearGradient(0, 52, 0, 186); q.addColorStop(0, 'rgba(130,86,60,0.5)'); q.addColorStop(1, 'rgba(246,196,116,0.85)'); box(248, 54, 112, 132, q); } for (const e of [234, 356]) { box(e, 50, 18, 136, '#46506e', STONE, 1, 1.3); box(e - 4, 42, 26, 9, '#59607c', STONE, 1, 1.2); } ground(186, '#262b47'); box(222, 186, 166, 8, '#59607c', STONE, 1, 1.4); box(206, 194, 198, 9, '#4a5170', STONE, 1, 1.3); box(190, 203, 230, 10, '#414a68', STONE, 1, 1.3);
      const t = ramp(s, 0.2, 4), x = lerp(120, 304, t), y = lerp(234, 170, ramp(t, 0.3, 0.9)); prints((q) => [lerp(100, 296, q), lerp(244, 184, ramp(q, 0.3, 0.9))], t, GOLD, 1.1, 0.08); for (const e of [-24, 24]) { foe(x + e, y + 4, 1, 5); spear(x + e * 1.2, y + 18, 54, 0); } bound(x, y, now, 9.4, 1, 1);
      const k = ramp(s, 2.6, 5); [[176, 232], [158, 214], [150, 246], [126, 226], [120, 250], [100, 212], [92, 240], [66, 226], [60, 250], [36, 216], [30, 242]].forEach(([a, c], n) => priest(a - (1 - ramp(s, 0, 3)) * 30 - k * 4, c, 1, 5.4)); path([[206, 194], [190, 203], [190, 213]]); ink('255,240,204', k, 2.6); // 停在台阶外面
      fade(k, () => { haze(102, 128, 120, 62, 1); quad([[36, 150], [168, 150], [180, 164], [24, 164]], '#5a4430', GOLD, 1, 1.4); for (const a of [58, 62, 60]) flat(a, 152 - (a - 58) * 1.4, 17); ell(112, 151, 24, 7); fill('#6e4c34'); ink('236,196,140', 1, 1.2); shape([[96, 149], [98, 138, 112, 137], [126, 137, 129, 145], [137, 143], [138, 148], [128, 151], [110, 154, 96, 149]]); g.closePath(); fill('#8a5230'); ink('250,190,130', 1, 1.2); cup(156, 156, 0.6); });
    },
    front({ s, now, p }) {
      day(0.7); far(130); ground(150, '#1e2744'); palace(110, 190, 1.02); const w = p.sword, out = w > 0.01 ? 1 : ramp(s, 0.6, 4.4), rx = lerp(112, 158, out), ry = lerp(158, 192, out); ruler(rx, ry, 8.6); say(rx, ry, 0.2, now, KING, p.ask * (1 - w) * out, 60, 15, 0.45); for (let n = 0; n < 24; n++) { const [a, c] = RND[n + 9], x = 236 + ((n * 0.618) % 1) * 170 + w * 6, y = 192 + (n / 24) * 74 + c * 8 + a * 4; priest(x, y, 1, 5); if (n % 5 === 0) say(x, y, Math.PI + 0.1, now * 1.2 + n, PHAR, 0.4 + 0.6 * w, 38, 9, 0.4); }
      // 「按你们的律法审判」：一卷律法推给他们；处死人的刀在罗马人这边
      if (w > 0.01) { const t = ramp(s, 0.2, 2.4), e = ramp(s, 2.6, 5); fade(w, () => { haze(230, 120, 60, 40, 0.8); scroll(lerp(150, 262, t), 118, 72, 36, 1, 1, 3); }); fade(e, () => { haze(56, 170, 66, 60, 0.9, FOE); foe(34, 206, 1, 7.4); sword(26, 196, -1.42, 1.5); foe(70, 216, 1, 6.4); spear(78, 234, 70, 0); }); }
    },
    hint({ s, now }) {
      // 他早先暗示过的死法：天边一座小山，山上的木头架子淡淡的
      const k = ramp(s, 0.8, 5); sky(0.6); K.dawn(0.45); far(176, 0.8); const H = () => { shape([[180, 214], [226, 158, 276, 150], [330, 150, 420, 214]]); g.closePath(); }; H(); fill('#1a2140'); ink(STONE, 0.8, 1.3); ground(212, '#1c2340'); const h = 104, x = 280, y = 152, m = y - h * 0.76; haze(x, m, 150 * k, 120 * k, k); cross(x, y + 3, h, 0.12 + 0.6 * k); jesus(82, 222, now, 11, 1, 3); for (let n = 0; n < 16; n++) { const u = n / 16; if (u < k) { ell(lerp(98, x - 14, u), lerp(214, m + 6, u) - Math.sin(Math.PI * u) * 24, 2, 2); fill(`rgba(${GOLD},${0.4 + 0.5 * u})`); } }
    },
    inside({ s, now, p, B }) {
      court(); steps(56, 160, 124); stool(94, 160, 1.7); ruler(154, 146, 8.6); const h = p.heard, gx = lerp(326, 236, B.p.heard ? 1 : ramp(s, 0, 2.8)), gy = 212; for (const e of [-34, 36]) { foe(gx + e, gy + 6, 1, 5); spear(gx + e * 1.2, gy + 24, 60, 0); } bound(gx, gy, now, 11, 1, 2);
      if (h < 0.98) { say(154, 146, Math.atan2(gy - 146, gx - 154), now, KING, p.king * (1 - h), 56, 14, 0.4); } fade(p.king * (1 - h * 0.45), () => { g.setLineDash([4, 3]); for (const d of [0, 11]) { ell(gx - 40, gy - 132 + d, 26, 8.4); ink(GOLD, 1, 2); } for (const e of [-26, 26]) seg(gx - 40 + e, gy - 132, gx - 40 + e, gy - 121, GOLD, 1, 2); g.setLineDash([]); });
      // 这话是你自己说的，还是外面那些人讲的？门外站着他们，话从门口飘进来
      box(296, 84, 60, 100, '#0a1022', STONE, 1, 2); { const q = g.createLinearGradient(0, 84, 0, 184); q.addColorStop(0, `rgba(120,110,130,${0.5 + 0.3 * h})`); q.addColorStop(1, `rgba(236,190,130,${0.5 + 0.4 * h})`); box(298, 86, 56, 98, q); } box(288, 74, 76, 10, '#5a4430', WOOD, 1, 1.3); for (const [x, y] of [[310, 168], [326, 160], [342, 170]]) priest(x, y, 0.4 + 0.6 * h, 5); if (h > 0.01) { for (let n = 0; n < 18; n++) { const q = (now * 0.13 + n / 18) % 1; ell(lerp(320, 166, q), lerp(150, 142, q) - Math.sin(Math.PI * q) * 34 + (n % 3) * 4, 2, 2); fill(`rgba(${PHAR},${h * Math.sin(Math.PI * q)})`); } say(gx, gy, Math.PI + 0.7, now, GOLD, h, 40, 18, 0.4); }
    },
    realm({ s, now }) {
      // 地上的国：城墙、兵、刀。他的国不从这里来：一扇敞开的门，不挨着地；没有人为他打仗，刀都放在地上
      const k = ramp(s, 0.8, 5.6); sky(1); haze(256, 80, 300 * k, 170 * k, 0.9 * k); far(186, 0.7); ground(192, '#171f3a'); T.village(76, 172, 0.7, 0.6, now); at(76, 204, 0, () => { wall(-520, -44, 640, 44, '#39425f', 11); box(-526, -50, 652, 8, '#4a5170', STONE, 1, 1.2); for (const e of [-62, 26]) { wall(e, -58, 36, 58, '#434c6a', 11); box(e - 3, -63, 42, 7, '#4a5170', STONE, 1, 1.1); } box(-26, -36, 52, 36, '#0a0f1f', WOOD, 1, 1.6); }); for (let n = 0; n < 9; n++) { const x = 4 + n * 19; foe(x, 218 + (n % 2) * 12, 1, 4.6); n % 2 ? spear(x + 6, 232 + (n % 2) * 8, 44, 0) : sword(x + 7, 218, -1.5, 0.7); }
      kdoor(276, lerp(196, 158, k), 1.12, k, now); for (let n = 0; n < 9; n++) { const w = (12 + n * 5) * k; seg(276 - w, lerp(200, 170, k) + n * 6, 276 + w, lerp(200, 170, k) + n * 6, '255,232,176', 0.55 * k * (1 - n / 9), 1.2); } jesus(276, 226, now, 10, 1, 3); for (const [x, r] of [[218, 0.3], [330, 2.8], [364, 0.1]]) sword(x, 250, r, 0.9, k); for (const [x, y] of [[206, 236], [344, 232], [372, 238]]) dis(x, y, now, 1, 5);
    },
    truth({ s, now }) {
      // 他说话；听见他声音的，转过来，往这边走
      court(); const gx = 200, gy = 168, k = ramp(s, 0.4, 3); haze(gx, gy, 260 * k, 150 * k, 1.1 * k); T.glow(gx, gy, 0.5 * k, now, 140); jesus(gx, gy, now, 13, 1, 3); for (const e of [-1, 1]) strands(gx, gy, e, now, k, 240, 1); for (let n = 0; n < 40; n++) { const [a, c, d] = RND[n + 60], hear = d < 0.6, e = n % 2 ? 1 : -1, x0 = gx + e * (90 + a * 170), y0 = 204 + c * 62, q = hear ? ramp(s, 1.6 + a * 2, 5 + a * 2) : 0, x = lerp(x0, gx + e * (30 + a * 74), q), y = lerp(y0, 210 + c * 46, q); if (q > 0.05 && q < 0.95) for (let m = 1; m < 4; m++) { ell(x + e * m * 8, y + 5, 2, 1.2); fill(`rgba(${GOLD},${0.7 - m * 0.18})`); } light(x, y, 4 + d, LAMP, hear ? 1 - q : 0.6); if (q > 0) light(x, y, 4.4 + d, '255,222,150', q); }
    },
    turn({ s, now }) {
      // 「真理是什么？」他问完就转身往外走，光就在他背后
      court(); const t = ramp(s, 1.6, 6); box(306, 62, 74, 122, '#0a1022', STONE, 1, 2.2); { const q = g.createLinearGradient(0, 62, 0, 184); q.addColorStop(0, 'rgba(110,110,140,0.8)'); q.addColorStop(1, 'rgba(216,176,130,0.85)'); box(308, 64, 70, 120, q); } box(296, 50, 94, 12, '#5a4430', WOOD, 1, 1.5); for (const [x, y] of [[322, 166], [342, 160], [362, 168]]) priest(x, y, 0.8, 4.6); haze(110, 196, 220, 130, 1.2); T.glow(110, 196, 0.42, now, 130); jesus(110, 196, now, 13, 1, 3); const x = lerp(168, 330, t), y = lerp(214, 188, t); prints((q) => [lerp(168, x - 8, q), lerp(228, y + 12, q)], t, KING, 1.2, 0.1); ruler(x, y, 9.4); say(168, 214, Math.PI + 0.2, now, KING, 1 - t, 36, 15, 0.45);
    },
    custom({ s, now, p, B }) {
      push(p.z, 208, 186, 1.55); const r = p.roar, t = p.two; day(0.75); far(136); ground(142, '#1e2744'); palace(84, 158, 0.8); wall(-80, 158, 330, 40, '#39425f', 12); box(-88, 151, 346, 9, '#4a5170', STONE, 1, 1.3); const o1 = B.p.two ? 1 : ramp(s, 0.4, 4.2); ruler(84, lerp(118, 138, o1), 8); // 台上两边各一个：耶稣，和从牢里带出来的巴拉巴
      const gx = lerp(lerp(96, 134, o1), 40, t); haze(gx, 140, 70 + 60 * o1 * (1 - t), 40 + 34 * o1 * (1 - t), 1.2, HOLY); bound(gx, 127, now, 9, 1, 2); say(84, 138, 0.7, now, KING, (1 - r) * 0.9, 74, 14, 0.5); wall(268, 88, 640, 110, '#2b3554', 14); box(260, 80, 660, 9, '#4a5170', STONE, 1, 1.3); box(292, 112, 54, 86, '#05070f', STONE, 1, 2); if (t > 0.01) { const bx = lerp(318, 206, ramp(s, 1, 4.6) * (p.roar > 0.01 ? 0 : 1) + (p.roar > 0.01 ? 1 : 0)); quad([[346, 112], [346 + 30 * t, 106], [346 + 30 * t, 206], [346, 198]], '#5a4430', WOOD, 1, 1.5); haze(bx, 140, 46, 36, 0.8, BAR); light(bx, lerp(182, 140, ramp(318 - bx, 20, 90)), 10, '216,172,120', 1); ring(bx, lerp(182, 140, ramp(318 - bx, 20, 90)), 15, BAR, 0.7, 1.3); } else { box(294, 114, 50, 84, '#5a4430', WOOD, 1, 1.4); for (let e = 303; e < 342; e += 9) seg(e, 116, e + RND[e % 90][0], 196, '40,28,20', 0.8, 1.2); box(288, 156, 62, 8, '#7a5c3c', WOOD, 1, 1.2); }
      for (let n = 0; n < 90; n++) { const [a, c, d] = RND[n + 20], x = L + ((a * 1240 + n * 97) % 1240), y = 216 + c * 48, hop = r * 5 * Math.max(0, Math.sin(now * 5 + n)); if (n % 3 === 0) priest(x, y - hop, 1, 4.4); else light(x, y - hop, 3.6 + d, r > 0.2 && d < r * 0.7 ? '244,176,160' : LAMP, 1); if (r > 0.1 && n % 6 === 0) say(x, y - hop, Math.atan2(140 - y, 206 - x), now * 1.4 + n, FOE, r, 44, 8, 0.4); } if (r > 0.02) { haze(206, 140, 80 * r, 50 * r, r, FOE); for (let m = 0; m < 3; m++) { const q = (now * 0.4 + m / 3) % 1; seg(206, 196 - q * 34, 206, 186 - q * 34, FOE, r * Math.sin(Math.PI * q), 3); } }
    },
    robber({ s, now }) {
      // 强盗：山路拐弯的石头后面等着，过路人的包袱落了一地
      const k = ramp(s, 1, 4.2); night(now, 60, 44, 0.9); T.wild(170, '#1c2340'); const Q = curve([-40, 262], [120, 214], [220, 270], [440, 214]); road(Q, 30, 24); path([[228, 228], [236, 196], [252, 188], [258, 162], [286, 150], [302, 160], [326, 156], [340, 182], [354, 192], [366, 228]]); g.closePath(); fill('#343c58'); ink(STONE, 1, 1.6); for (const q of [[[262, 176], [272, 196, 262, 216]], [[306, 166], [298, 190, 316, 214]]]) { shape(q); ink(STONE, 0.5, 1); } const x = lerp(330, 206, k), y = lerp(206, 226, k); haze(x, y, 60, 44, 0.8, BAR); light(x, y, 9.4, BAR, 1); club(x - 13, y + 16, lerp(0.2, -0.7, k), 1.5); for (const [a, c] of [[318, 198], [346, 214]]) { light(lerp(a, a - 40, k), lerp(c, 236, k), 6, BAR, 0.9); sword(lerp(a, a - 40, k) - 9, lerp(c, 236, k) + 4, Math.PI * 1.2, 0.9); }
      const f = lerp(134, 40, ramp(s, 2, 6)); for (const [d, c] of [[0, 0], [26, 9]]) { light(f - d, 232 + c, 5.6, LAMP, 1); for (let m = 1; m < 6; m++) { ell(f - d + m * 13, 242 + c + (m % 2) * 3, 2.4, 1.3); fill(`rgba(${LAMP},${0.7 - m * 0.11})`); } } const d = ramp(s, 2.4, 3.6); fade(d, () => { at(142, 266, 0.15, () => T.purse(0, 0, 1.5, 1)); at(98, 262, 0.5, () => T.purse(0, 0, 0.9, 0.7)); for (let n = 0; n < 9; n++) T.coin(100 + RND[n][0] * 76, 258 + RND[n][1] * 14, 4, 0.42); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
