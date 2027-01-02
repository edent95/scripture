// 《中庸》第 19 章的画面：武王、周公接着先人的志向和事业；春秋两季修庙、摆器、陈衣、献食；祭祀时每一样安排的用意；像先人还在时一样；祭天祭地与宗庙。
// 光色沿用第 18 章：文王 = 紫光加冠，武王 = 宝蓝光加冠，周公 = 青绿光，更早的祖先 = 橙光；去世的人只剩一圈光。众子孙 = 蓝白光，身下一方朱红小席。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, ORA, PINK, RIPE, RND, THATCH, mod, tools } from './doctrine-of-the-mean-2.js';
import { family } from './doctrine-of-the-mean-15.js';
import { rites } from './doctrine-of-the-mean-16.js';
import { world } from './doctrine-of-the-mean-17.js';
import { WEN, WU, ZHOU, lords } from './doctrine-of-the-mean-18.js';

export const BEATS = [
  { at: '真是天下公认的孝啊', set: 'known', dur: 7, p: {} },
  { at: '善于继承先人的志向', set: 'will', dur: 7, p: {} },
  { at: '把先人的事业接着做下去', set: 'work', dur: 7.5, p: {} },
  { at: '他们修整祖庙', set: 'repair', dur: 7.5, p: {} },
  { at: '摆出祖传的宝器', set: 'vessels', dur: 7.5, p: {} },
  { at: '陈设祖先穿过的衣服', set: 'robes', dur: 7, p: {} },
  { at: '献上应季的食物', set: 'food', dur: 7.5, p: {} },
  { at: '是用来排定祖先和子孙的辈分', set: 'sides', dur: 8, p: {} },
  { at: '按爵位排列', set: 'rank', dur: 7, p: {} },
  { at: '按分到的差事排列', set: 'duty', dur: 7.5, p: {} },
  { at: '大家轮流敬酒', set: 'toast', dur: 8, p: {} },
  { at: '宴饮时按头发的颜色', set: 'hair', dur: 7.5, p: {} },
  { at: '站在先人站过的位置上', set: 'steps', dur: 7, p: {} },
  { at: '奏先人奏过的乐', set: 'music', dur: 7.5, p: {} },
  { at: '敬重先人敬重的人', set: 'dear', dur: 7.5, p: {} },
  { at: '侍奉死去的先人', set: 'alive', dur: 8, p: {} },
  { at: '在郊外祭天、祭地', set: 'altars', dur: 8, p: {} },
  { at: '宗庙的礼，是用来祭祀', set: 'own', dur: 7, p: {} },
  { at: '治理国家就像看自己的手掌', set: 'palm', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
const JADE = '170,226,200';
const HAIR = [0.95, 0.35, 0.7, 0.05, 0.5, 0.2, 0.85]; // 各人头发有多白，开头的座位次序

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, path, ring, seg, sky } = K;
  const { along, basket, bez, dim, ding, dou, glow, ground, hut, land, line, mat, millet, one, pot, tree, village } = tools(K);
  const { altar, bells, fane, flame, gui, hu, jue, miao, rack, steam, zhu } = rites(K), { elder, heaven, seas, terrace } = world(K), { gone, royal } = lords(K), { zither } = family(K);
  /** 众人：只是一点光，底下不垫东西（垫了像坐着的人） */
  const plain = (x, y, r, c = LAMP) => light(x, y, r, c, 0.95);
  const wu = (x, y, r, now, a = 1) => royal(x, y, r, WU, now, a), duke = (x, y, r, now, a = 1) => royal(x, y, r, ZHOU, now, a, 0);
  /** 玉璧（中间有孔的圆玉）和玉圭（上头尖的长条玉） */
  const bi = (x, y, r, a = 1) => { ring(x, y, r * 0.7, JADE, a, r * 0.6); ring(x, y, r, LAMP, 0.8 * a, 0.9); ring(x, y, r * 0.4, LAMP, 0.8 * a, 0.9); };
  const jade = (x, y, h, a = 1) => { path([[x - h * 0.16, y], [x - h * 0.16, y - h * 0.8], [x, y - h], [x + h * 0.16, y - h * 0.8], [x + h * 0.16, y]]); g.closePath(); fill(`rgba(${JADE},${0.8 * a})`); ink(LAMP, 0.95 * a, 1); };
  const hall = (F, now, w = 168, h = 142, lit = 0.4) => { land(F, 0.8); village(F, now, 246, 0.4); fane(200, F, w, h); glow(200, F - 40, 160, 100, ORA, lit); };
  return {
    /** 天下公认：两兄弟站在庙前，四面八方的人都朝着他们，一处一处亮起来 */
    known({ s, now }) {
      const F = 196, k = ramp(s, 0.4, 5.8); land(F); village(F, now, 170, 0.1 + 0.8 * k); miao(200, F + 3, 0.95, 0.3 + 0.5 * k); glow(200, 226, 80 + 190 * k, 40 + 50 * k, GOLD, 0.6 * k); wu(176, 226, 10, now); duke(226, 226, 10, now); for (let n = 0; n < 26; n++) { const e = n % 2 ? 1 : -1, q = (n >> 1) / 12, x1 = 200 + e * (72 + q * 128 + (n % 3) * 9), y1 = 212 + (n % 5) * 14, t = ramp(s, 0.2 + q * 1.6, 2.4 + q * 2.4), x = lerp(x1 + e * 90, x1, t); one(x, y1, 5, 0.1 + 0.9 * t); if (n % 4 < 2 && t > 0.9) { const u = mod(now * 0.45 + n * 0.17, 1), d = e > 0 ? Math.PI : 0; g.beginPath(); g.arc(x, y1, 8 + u * 18, d - 0.55, d + 0.55); ink(GOLD, 0.95 * Math.sin(Math.PI * u), 1.4); } }
    },
    /** 志向：文王只剩一圈光了，圈里那点金火还在；它分成两点，落进两个儿子心里 */
    will({ s, now }) {
      const F = 214, k = ramp(s, 1.2, 4.6), c = ramp(s, 4.4, 6.4); hall(F, now); glow(200, F - 84, 90, 70, WEN, 0.45); gone(200, F - 84, 17, WEN, now, 1, 1); light(200, F - 84, 7, GOLD, 1 - ramp(k, 0.02, 0.3)); mat(130, F + 40, 32); mat(270, F + 40, 32); wu(130, F + 24, 12, now); duke(270, F + 24, 12, now); for (const e of [-1, 1]) { const P = bez(200, F - 84, 200 + e * 62, F - 74, 200 + e * 70, F + 24, 40); path(P.slice(0, Math.max(2, Math.round(k * 41)))); ink(GOLD, 0.6, 1.4); const [x, y] = along(P, k); light(x, y, 5, GOLD, k > 0 ? 1 - c : 0); glow(200 + e * 70, F + 24, 66 * c, 58 * c, GOLD, 0.25 * c); }
    },
    /** 事业：先人筑了一半的城墙，他们一版一版接着夯下去，一直筑到头 */
    work({ s, now }) {
      const F = 224, k = ramp(s, 0.5, 6.4), X = lerp(150, 402, k), H = 86; land(F); for (const x of [470, 600, 740]) tree(x, F + 2, 1.1, now); hut(535, F + 2, 1, 0.6); hut(360, F + 2, 1, 0.6, 1 - k); tree(316, F + 2, 1, now, 1 - k); g.beginPath(); g.rect(L, F - H, 150 - L, H); fill('#3a3044'); ink(WEN, 0.9, 1.4); g.beginPath(); g.rect(150, F - H, X - 150, H); fill('#4a4034'); ink(GOLD, 0.95, 1.5); for (let q = F - H + 9; q < F; q += 9) { seg(L, q, 150, q, WEN, 0.3, 0.8); seg(150, q, X, q, THATCH, 0.5, 0.9); } glow(X - 40, F - H, 140, 70, GOLD, 0.4);
      // 夹板和立木
      if (k < 0.99) { for (const q of [F - H + 4, F - H + 24]) seg(X - 8, q, X + 24, q, THATCH, 1, 4); for (const x of [X + 6, X + 24]) seg(x, F - H - 14, x, F, THATCH, 1, 3); } const h = k < 0.99 ? Math.abs(Math.sin(s * 6.5)) * 13 : 0; for (const [x, e] of [[X - 24, 0], [X - 74, 1]]) { const z = e ? 13 - h : h; seg(x + 12, F - H - z, x + 12, F - H - 42 - z, THATCH, 1, 2.8); g.beginPath(); g.rect(x + 5, F - H - 12 - z, 14, 12); fill('#6b5232'); ink(THATCH, 1, 1.1); } wu(X - 82, F - H - 13, 9.5, now); duke(X - 30, F - H - 13, 9.5, now); gone(76, F + 28, 10, WEN, now, 1, 1); for (let n = 0; n < 6; n++) { const t = mod(now * 0.09 + n / 6, 1), x = lerp(120, X - 10, t); one(x, F + 26 + (n % 2) * 12, 5, 0.6, cl(t * 8) * cl((1 - t) * 8)); basket(x + 11, F + 34 + (n % 2) * 12, 6, cl(t * 8) * cl((1 - t) * 8)); }
    },
    /** 修庙：左边的树开着花，右边的树黄了；歪了的柱子扶正，漏了的屋顶铺好 */
    repair({ s, now }) {
      const F = 218, k = ramp(s, 0.6, 5.8), done = k * 6; land(F); village(F, now, 260, 0.5); for (const [x, c] of [[34, PINK], [366, ORA]]) { seg(x, F + 2, x, F - 48, THATCH, 0.95, 4); for (const [u, v] of [[-18, -62], [16, -64], [0, -80]]) { seg(x, F - 40, x + u, F + v, THATCH, 0.95, 2); for (let q = 0; q < 12; q++) { const a = q * 2.4, d = 15 * Math.sqrt(q / 12); ell(x + u + Math.cos(a) * d, F + v + Math.sin(a) * d * 0.85, 2.8, 2.4); fill(`rgba(${c},0.95)`); } } for (let n = 0; n < 5; n++) { const t = mod(now * 0.14 + n / 5, 1); ell(x - 16 + n * 9 + Math.sin(t * 6) * 6, F - 60 + t * 62, 2, 1.5); fill(`rgba(${c},${0.9 * Math.sin(Math.PI * t)})`); } }
      miao(200, F + 3, 1.22, 0.15 + 0.75 * k); for (let n = 0; n < 6; n++) { const x = 116 + n * 33, y = F - 98 - (n % 2) * 16, t = cl(done - n); if (t < 1) { path([[x - 13, y - 9], [x + 11, y - 11], [x + 15, y + 8], [x + 2, y + 5], [x - 12, y + 11]]); g.closePath(); fill('#0a1022'); ink(THATCH, 0.7, 1); } if (t > 0 && t < 1) at(x, lerp(F + 10, y, t), (1 - t) * 0.8, () => { g.beginPath(); g.rect(-13, -11, 26, 22); fill('#5a4a30'); ink(THATCH, 1, 1.2); for (let q = -10; q <= 10; q += 4) seg(q, -10, q, 10, THATCH, 0.7, 0.8); }); if (t > 0) one(x, lerp(F + 22 + (n % 2) * 8, y - 16, t < 1 ? t : 1 - ramp(s, 5.8 + n * 0.1, 7)), 5.4, 0.7); } const f = lerp(0.3, 0, ramp(s, 1, 3.4)); if (f > 0.01) at(290, F - 24, f, () => { g.beginPath(); g.rect(-4, -62, 8, 62); fill('#6a3028'); ink(ORA, 1, 1.2); }); wu(174, F + 64, 9, now); duke(226, F + 64, 9, now);
    },
    /** 宝器：打开木箱，玉璧、玉圭、簋、壶，一件一件请出来，摆在案上 */
    vessels({ s, now }) {
      const F = 214; hall(F, now, 168, 142, 0.3); altar(200, F - 14, 116, 24); const lid = ramp(s, 0.2, 1.2); g.beginPath(); g.rect(148, F + 28, 104, 38); fill('#4a2a22'); ink(ORA, 0.95, 1.4); for (const q of [166, 234]) seg(q, F + 28, q, F + 66, GOLD, 0.7, 2); at(148 - 96 * lid, lerp(F + 27, F + 68, lid) - Math.sin(Math.PI * lid) * 24, 0, () => { g.beginPath(); g.rect(0, -7, 104, 8); fill('#5a3428'); ink(ORA, 0.95, 1.3); }); glow(200, F + 26, 80 * lid, 30 * lid, GOLD, 0.6);
      const I = [[200, (x, y, a) => { bi(x, y - 21, 19, a); seg(x - 11, y, x + 11, y, THATCH, a, 3); }], [142, (x, y, a) => gui(x, y, 34, 0, a)], [258, (x, y, a) => gui(x, y, 34, 0, a)], [104, (x, y, a) => hu(x, y, 46, a)], [296, (x, y, a) => hu(x, y, 46, a)], [170, (x, y, a) => jade(x, y, 38, a)], [230, (x, y, a) => jade(x, y, 38, a)]]; I.forEach(([x, f], n) => { const t = ramp(s, 1 + n * 0.72, 2.3 + n * 0.72); if (t <= 0) return; const [a, b] = along(bez(200, F + 30, (x + 200) / 2, F - 100, x, F - 14, 24), t); f(a, b, cl(t * 4)); glow(a, b - 20, 40, 40, GOLD, 0.35 * t); }); wu(92, F + 44, 9.5, now); duke(308, F + 44, 9.5, now);
    },
    /** 衣服：祖先穿过的礼服，一件件展开，挂在他们原来坐的席子后面 */
    robes({ s, now }) {
      const F = 214; hall(F, now, 170, 146, 0.35); [[200, 1.28, 1], [100, 1, 0], [300, 1, 2]].forEach(([x, k, n]) => { const t = ramp(s, 0.4 + n * 1.5, 2.2 + n * 1.5); mat(x, F + 18, 34); for (const e of [-1, 1]) seg(x + e * 42 * k, F, x + e * 42 * k, F - 84 * k, THATCH, 0.95, 2.4); seg(x - 44 * k, F - 82 * k, x + 44 * k, F - 82 * k, THATCH, 0.95, 2.6); if (t > 0) { g.save(); g.beginPath(); g.rect(x - 60, F - 86 * k, 120, 88 * k * t); g.clip(); rack(x, F, k, ['#3a2a18', '#2c2438', '#1c2c40'][n], ['#6a3a22', '#7a3a30', '#5a3444'][n]); g.restore(); glow(x, F - 44 * k, 70, 70, GOLD, 0.35 * t); } }); wu(166, F + 48, 9.5, now); duke(234, F + 48, 9.5, now);
    },
    /** 应季的食物：春天的韭菜、夏天的麦、秋天的黍、冬天的稻，各盛一盘，热气升起来 */
    food({ s, now }) {
      const F = 212; hall(F, now, 170, 146, 0.4); altar(200, F - 10, 142, 24); [LEAF, RIPE, ORA, LAMP].forEach((c, n) => { const x = 92 + n * 72, t = ramp(s, 0.3 + n * 1.3, 1.8 + n * 1.3); glow(x, F - 44, 44 * t, 50 * t, c, 0.5); const y = lerp(F + 60, F - 10, t); dim(cl(t * 3), () => { dou(x, y, 42, n === 0 ? 0.1 : 1, 1, ['#fff', '#d8b060', '#e6c050', '#f0ecdc'][n]); if (n === 0) for (let q = -5; q <= 5; q++) { g.beginPath(); g.moveTo(x + q * 2.4, y - 36); g.quadraticCurveTo(x + q * 3, y - 52, x + q * 4.4 + (q > 0 ? 5 : -5), y - 58 + Math.abs(q)); ink(LEAF, 1, 2); } else if (n < 3) millet(x, y - 44, 1, now); else for (const [u, v] of [[-10, 0], [0, -5], [10, 0], [-5, -3], [5, -3]]) { ell(x + u, y - 42 + v, 3, 1.6); fill('#fffaf0'); } }); if (t > 0.95 && n) steam(x + 14, F - 56, 30, now, 0, 0.6); one(x, lerp(F + 74, F + 38, t), 6, 0.4 + 0.6 * t); });
    },
    /** 辈分：始祖居中，一代在左、一代在右，进门的人照着辈分一左一右站过去 */
    sides({ s, now }) {
      const F = 148; land(F, 0.85); village(F, now, 210, 0.4); miao(200, F + 3, 0.92, 0.8); gone(200, F - 38, 9, ORA, now); const G = 4; path([[186, F + 8], [214, F + 8], [236, F + 160], [164, F + 160]]); g.closePath(); fill('rgba(206,222,255,0.1)'); for (let n = 0; n < G * 2; n++) { const e = n % 2 ? 1 : -1, r = n >> 1, y = F + 30 + r * 27, t = ramp(s, 0.2 + n * 0.72, 1.8 + n * 0.72); for (let m = 0; m < 4; m++) { const x1 = 200 + e * (46 + m * 30 + r * 4), q = cl(t * 1.5 - m * 0.16), P = [[200, F + 150], [200, y], [x1, y]], [x, Y] = along(P, q); if (t > 0) light(x, Y, 5.6, e < 0 ? '255,214,160' : LAMP, cl(q * 5) * 0.95); } if (t > 0.9) { const a = (t - 0.9) * 10, x0 = 200 + e * 36, x1 = 200 + e * (146 + r * 4); dim(a, () => { path([[x0, y + 14], [x1, y + 14], [x1 + e * 2, y + 18], [x0, y + 18]]); g.closePath(); fill('#3a3428'); ink(e < 0 ? ORA : LAMP, 0.7, 0.9); }); } }
    },
    /** 爵位：原来站得乱，照着手里玉圭的长短排好，长的离庙最近 */
    rank({ s, now }) {
      const F = 200, k = ramp(s, 1, 5.4); land(F); village(F, now, 250, 0.5); tree(372, F + 2, 1.1, now); miao(72, F + 3, 0.66, 0.4 + 0.5 * k); const S = [3, 0, 4, 1, 2]; for (let n = 0; n < 5; n++) { const from = [150 + S[n] * 48, F + 30 + ((S[n] * 7) % 4) * 16], to = [142 + n * 54, F + 40], x = lerp(from[0], to[0], k), y = lerp(from[1], to[1], k) - Math.sin(Math.PI * k) * (n % 2 ? 14 : -10), h = 50 - n * 8, r = 10 - n * 1.1; plain(x, y, r, LAMP); jade(x + r + 9, y + 9, h); glow(x + r + 9, y - h * 0.4, 26, 34, JADE, 0.35 * k); const v = ramp(k, 0.8, 1); if (v > 0) { g.beginPath(); g.rect(to[0] - 20, F + 56, 48, 5 + (4 - n) * 0.1); fill('#26304e'); ink(PALE, v, 1); } } line(() => F + 68, 120, 120 + 270 * k, 0.9 * k, 2);
    },
    /** 差事：一个人领一样，捧鼎的、斟酒的、敲钟的、掌灯的，各在各的位置上 */
    duty({ s, now }) {
      const F = 206, t = (n) => ramp(s, 0.4 + n * 1.3, 2 + n * 1.3); hall(F, now, 172, 142, 0.35); const X = [74, 158, 250, 330]; bells(250, F, 46, 78, 4, (n) => (t(2) > 0.95 ? Math.sin(now * 5 + n) * 0.14 : 0)); ding(74, F - 2, 44); steam(74, F - 48, 34, now, 0, t(0)); hu(140, F, 46); jue(176, F, 25); if (t(1) > 0.6 && s < 7.4) { const P = bez(144, F - 42, 168, F - 56, 176, F - 24, 10); path(P); ink(ORA, t(1) * 0.95, 2); } flame(330, F, 62, now, 0, t(3)); X.forEach((x, n) => { const q = t(n), X0 = 200 + (n - 1.5) * 24; glow(x, F - 20, 60 * q, 60 * q, GOLD, 0.45); mat(x, F + 38, 24); plain(lerp(X0, x, q), lerp(F + 70, F + 24, q), 7.4); });
    },
    /** 轮流敬酒：酒杯从最下面的人手里递起，一级一级敬上去，传到谁，谁就亮 */
    toast({ s, now }) {
      const F = 240, k = cl((s - 0.8) / 6) * 5, P = [[40, 232], [104, 210], [168, 188], [232, 166], [296, 144], [356, 122]]; land(F); for (const x of [-60, -190, -330, 470, 600, 740]) tree(x, F + 2, 1.1, now); hut(-125, F + 2, 1, 0.5); hut(535, F + 2, 1, 0.5); P.forEach(([x, y]) => { g.beginPath(); g.rect(x - 32, y + 11, 64, F - y + 6); fill('#26304e'); ink(PALE, 0.9, 1.2); for (let q = y + 19; q < F + 14; q += 8) seg(x - 31, q, x + 31, q, PALE, 0.17, 0.6); }); P.forEach(([x, y], n) => { const on = cl(k - n + 0.8); mat(x, y + 8, 20); glow(x, y - 4, 60 * on, 50 * on, GOLD, 0.5); plain(x, y - 5, 5.4 + n * 0.9); if (on >= 1 && k > n + 0.6) jue(x + 19, y + 7, 15); }); const i = Math.min(4, Math.floor(k)), q = cl((k - i) * 1.3), [a, b] = along(bez(P[i][0], P[i][1] - 26, (P[i][0] + P[i + 1][0]) / 2, P[i + 1][1] - 78, P[i + 1][0], P[i + 1][1] - 32, 20), q); jue(a - 30, b + 16, 36); glow(a - 30, b, 52, 52, ORA, 0.6);
    },
    /** 头发的颜色：宴席上重新坐过，头发最白的坐到最上首，黑头发的往下排 */
    hair({ s, now }) {
      const F = 214, k = ramp(s, 1.4, 5.6), order = HAIR.map((h, n) => [h, n]).sort((a, b) => b[0] - a[0]).map(([, n]) => n), seat = (n) => 50 + n * 50; hall(F, now, 174, 146, 0.45); flame(38, F + 2, 54, now); flame(362, F + 2, 54, now); for (let n = 0; n < 7; n++) { mat(seat(n), F + 32, 19); dou(seat(n), F + 62, 20, 0.9); } HAIR.forEach((h, n) => { const to = order.indexOf(n), x = lerp(seat(n), seat(to), k), y = F + 14 + Math.sin(Math.PI * k) * (to > n ? 18 : to < n ? -34 : 0), r = 8.6, c = Math.round(lerp(26, 250, h)); light(x - 6, y, r, LAMP, 0.95); { const X = x + 14, w = Math.sin(now * 1.1 + n) * 1.2; g.beginPath(); g.moveTo(X - 5, y - 12); g.quadraticCurveTo(X, y - 8, X + 5, y - 13); g.quadraticCurveTo(X + 3, y - 7, X + 3.6, y - 3); g.quadraticCurveTo(X + 8.5, y + 8, X + 1 + w * 2, y + 21); g.quadraticCurveTo(X - 8, y + 9, X - 3.6, y - 3); g.quadraticCurveTo(X - 3, y - 7, X - 5, y - 12); g.closePath(); fill(`rgb(${c},${c},${Math.min(255, c + 8)})`); ink(h > 0.5 ? LAMP : '150,150,176', 0.95, 1.1); for (const v of [-1.6, 1.4]) { g.beginPath(); g.moveTo(X + v * 0.6, y - 8); g.quadraticCurveTo(X + v * 1.9, y + 3, X + v * 0.7 + w, y + 14); ink(h > 0.5 ? '150,158,186' : '120,120,148', 0.7, 0.7); } seg(X - 4.6, y - 3, X + 4.6, y - 3, '214,74,60', 1, 1.8); } // 一束头发，系着红绳，垂在光的旁边：从雪白到乌黑
      }); glow(seat(0), F + 10, 60 * k, 60 * k, GOLD, 0.7);
    },
    /** 先人站过的位置：地上留着几圈光，活着的人一个一个走进去，站在同一个地方 */
    steps({ s, now }) {
      const F = 186; hall(F, now, 170, 128, 0.5); altar(200, F - 12, 80, 22); gui(160, F - 12, 24, 0.8); ding(200, F - 12, 32); gui(240, F - 12, 24, 0.8); [[200, F + 36, WEN, 0], [132, F + 50, ORA, 1], [268, F + 50, ORA, 2], [70, F + 66, ORA, 3], [330, F + 66, ORA, 4]].forEach(([x, y, c, n]) => { const t = ramp(s, 0.4 + n * 0.8, 2.6 + n * 0.8), Y = lerp(F + 130, y, t), X = lerp(200 + (x - 200) * 1.35, x, t); mat(x, y + 12, 22, c); gone(x, y, 14, c, now, 1 - ramp(t, 0.75, 1)); glow(x, y, 46, 40, GOLD, 0.6 * ramp(t, 0.75, 1)); if (n === 0) wu(X, Y, 10, now); else if (n === 1) duke(X, Y, 9.5, now); else plain(X, Y, 7.6); });
    },
    /** 先人的乐：同一架钟、同一张琴瑟；从前响过的一圈圈橙光，今天又响成金的 */
    music({ s, now }) {
      const F = 206, k = ramp(s, 1, 5); hall(F, now, 174, 146, 0.35); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const S = Array.from({ length: 21 }, (_, m) => { const u = m / 20; return [200 + e * (98 + u * 58), F - 84 + n * 17 + Math.sin(u * 8 - now * 2.4 + n) * (2 + 5 * Math.sin(Math.PI * u))]; }); path(S); ink(ORA, 0.6 * (1 - k), 1.4); path(S); ink(GOLD, 0.9 * k, 1.8); } bells(200, F, 82, 88, 6, (n) => Math.sin(now * 5 + n * 1.4) * 0.13 * k); zither(100, F + 40, 50, false, now, k); zither(300, F + 40, 48, true, now, k); for (const [x, c] of [[100, ORA], [300, ORA], [200, ORA]]) { const y = x === 200 ? F + 6 : F + 12; if (k < 1) gone(x, y, 8, c, now, 1 - k); } dim(k, () => { plain(100, F + 12, 8); plain(300, F + 12, 8); plain(200, F + 6, 8); }); gone(200, F - 112, 8, WEN, now, 1);
    },
    /** 先人敬重的老人，他扶到上座；先人疼爱的孩子，他带在身边 */
    dear({ s, now }) {
      const F = 200, k = ramp(s, 0.6, 5.4); land(F); village(F, now, 215, 0.6); miao(200, F + 3, 0.98, 0.7); gone(200, F - 46, 10, WEN, now, 1, 1); glow(112, F + 36, 100 * k, 60 * k, GOLD, 0.55); glow(288, F + 40, 100 * k, 60 * k, GOLD, 0.55); mat(74, F + 48, 28); mat(126, F + 48, 28); for (const [x, n] of [[74, 0], [126, 1]]) { const t = ramp(s, 0.2 + n * 0.8, 2.6 + n * 0.8), X = lerp(x - 110, x, t); elder(X, F + 33, 8, now); for (let m = 0; m < 4; m++) { g.beginPath(); g.moveTo(X - 21, F + 46 + m * 1.7); g.quadraticCurveTo(X - 11, F + 44 + m * 2.4, X - 1, F + 46 + m * 1.7); ink('250,250,250', 1, 1.9); } seg(X - 15, F + 44, X - 15, F + 53, '214,74,60', 1, 1.8); seg(X + 15, F + 18, X + 15, F + 49, THATCH, 1, 2.6); dou(x + 24, F + 60, 18, 0.9, ramp(s, 4 + n * 0.5, 4.8 + n * 0.5)); } wu(164, F + 28, 10, now); duke(270, F + 30, 10, now); for (let n = 0; n < 6; n++) { const a = n * 1.05 + 0.4, t = ramp(s, 1 + n * 0.4, 3.4 + n * 0.4), x = lerp(430, 292 + Math.cos(a) * 42, t), y = F + 46 + Math.sin(a) * 18 * t - Math.abs(Math.sin(now * 3 + n)) * 5; one(x, y, 4.4, 0.3 + 0.7 * t); }
    },
    /** 像他还活着：席铺好，衣放好，热饭端上来；那一圈空空的光，看着像又满了 */
    alive({ s, now }) {
      const F = 212, k = ramp(s, 3.4, 7.2); hall(F, now, 170, 146, 0.35 + 0.35 * k); rack(296, F, 0.86); flame(98, F + 2, 60, now); mat(200, F - 5, 46); altar(200, F + 20, 46, 14); glow(200, F - 34, 40 + 110 * k, 40 + 70 * k, WEN, 0.6); gone(200, F - 34, 15, WEN, now, 1, 1); light(200, F - 34, 13, WEN, 0.62 * k); light(200, F - 34, 6, GOLD, k); const I = [[172, dou, 0.4], [200, gui, 1.6], [228, dou, 2.8]]; I.forEach(([x, f, t0], n) => { const t = ramp(s, t0, t0 + 1.4); if (t <= 0) return; f(lerp(n === 2 ? 268 : 132, x, t), lerp(F + 44, F + 20, t), 21, 0.9); if (t > 0.95) steam(x, F - 4, 24, now, 0, 0.7); }); mat(132, F + 56, 28); mat(268, F + 56, 28); wu(132, F + 42, 10.5, now); duke(268, F + 42, 10.5, now);
    },
    /** 郊外：左边高高的圆土丘上烧起柴堆，烟升到天上；右边方方的低坛上，酒浇进土里 */
    altars({ s, now }) {
      const F = 218, a = ramp(s, 0.4, 3.4), b = ramp(s, 3.6, 6.6); sky(1); heaven(0.75 * a, now); hills(F - 6, L, R, 1); ground(F); for (const x of [-60, -190, -330, 470, 600, 740]) tree(x, F + 2, 1.1, now); for (const [w, y] of [[88, F], [58, F - 18]]) { path([[108 - w, y], [108 - w, y - 16], [108 + w, y - 16], [108 + w, y]]); g.closePath(); fill('#3a3038'); ell(108, y, w, 7); fill('#3a3038'); ink(THATCH, 0.7, 1); ell(108, y - 16, w, 7); fill('#4a4048'); ink(THATCH, 0.95, 1.3); for (const e of [-1, 1]) seg(108 + e * w, y - 16, 108 + e * w, y, THATCH, 0.9, 1.2); }
      const Y = F - 34; for (let n = 0; n < 4; n++) { seg(88, Y - n * 6, 128, Y - n * 6 - 2, THATCH, 1, 4); seg(96 + n * 6, Y + 2, 94 + n * 6, Y - 4 - n * 5, '110,88,56', 1, 3); } if (a > 0.05) { glow(108, Y - 24, 80 * a, 80 * a, ORA, 0.8); for (let n = 0; n < 5; n++) { const x = 94 + n * 7, h = (20 + (2 - Math.abs(n - 2)) * 10 + Math.sin(now * 7 + n * 2) * 3) * a; g.beginPath(); g.moveTo(x - 6, Y - 16); g.quadraticCurveTo(x - 5, Y - 16 - h * 0.6, x + Math.sin(now * 5 + n) * 2, Y - 16 - h); g.quadraticCurveTo(x + 6, Y - 16 - h * 0.5, x + 6, Y - 16); g.closePath(); fill(`rgba(${n % 2 ? '255,214,136' : ORA},0.88)`); } steam(108, Y - 46, 118 * a, now, 0.2, 0.9); }
      path([[214, F - 14], [226, F - 34], [370, F - 34], [382, F - 14]]); g.closePath(); fill('#4a4048'); ink(THATCH, 0.95, 1.4); path([[214, F - 14], [382, F - 14], [382, F + 6], [214, F + 6]]); g.closePath(); fill('#3a3038'); ink(THATCH, 0.95, 1.4); for (const q of [-8, -2]) seg(215, F + q, 381, F + q, THATCH, 0.3, 0.8); gui(254, F - 20, 24, 0.8); gui(344, F - 20, 24, 0.8); jue(300, lerp(F - 40, F - 60, b), 30, 1, -0.75 * b); if (b > 0.4) { const P = [[287, F - 72], [284, F - 56], [283, F - 24]]; path(P); ink(ORA, 0.95, 2.6); ell(283, F - 23, 16 * b, 4 * b); fill(`rgba(${ORA},0.75)`); glow(298, F + 18, 130 * b, 44 * b, ORA, 0.7); for (let n = 0; n < 5; n++) { const x = 252 + n * 23; path([[x, F + 8], [x + 4, F + 8 + 14 * b], [x - 3, F + 8 + 30 * b]]); ink(ORA, 0.7 * b, 1.3); } } wu(160, F + 40, 10, now); duke(226, F + 40, 10, now);
    },
    /** 宗庙：一代代祖先的木主排在堂上，圈圈橙光亮起，子孙在下面 */
    own({ s, now }) {
      const F = 208, k = ramp(s, 0.4, 5.2); hall(F, now, 172, 146, 0.25 + 0.4 * k); altar(200, F - 14, 136, 26); [[200, 1.15, ORA], [150, 1, ORA], [250, 1, ORA], [102, 0.9, WEN], [298, 0.9, WU]].forEach(([x, z, c], n) => { const t = ramp(k, n * 0.14, 0.4 + n * 0.14); zhu(x, F - 14, 34 * z, t); gone(x, F - 66 - (z - 0.9) * 40, 10 * z, c, now, 0.12 + 0.88 * t, c === ORA ? 0 : t); }); for (let n = 0; n < 7; n++) { const t = ramp(s, 0.6 + n * 0.3, 2.6 + n * 0.3), x = 62 + n * 46; if (n === 3) duke(x, lerp(F + 86, F + 34, t), 10, now); else { plain(x, lerp(F + 90, F + 40, t), 7); if (n % 2) gui(x + 17, lerp(F + 98, F + 50, t), 16, 0.8); else dou(x + 16, lerp(F + 98, F + 50, t), 17, 0.9); } }
    },
    /** 像看自己的手掌：那么大的天下，山川屋舍，缩到眼前一小片，样样看得清 */
    palm({ s, now }) {
      const F = 206, k = ramp(s, 0.6, 5.6), z = lerp(1.06, 0.58, k); land(F, 0.9); village(F, now, 250, 0.6); if (k > 0.3) dim(ramp(k, 0.3, 0.8), () => mat(200, 256, 112)); glow(200, 206, 230 * k, 100 * k, GOLD, 0.7); g.save(); g.translate(200, lerp(168, 214, k)); g.scale(z, z); g.translate(-200, -186); ell(200, 190, lerp(700, 208, ramp(k, 0, 0.7)), lerp(520, 92, ramp(k, 0, 0.7))); g.save(); g.clip(); seas(1, now); g.restore(); ell(200, 190, 208, 92); ink(GOLD, ramp(k, 0.6, 1), 2.6); g.restore(); const a = ramp(k, 0.5, 0.95); if (a > 0) { wu(46, 226, 10.5, now, a); duke(354, 226, 10.5, now, a); }
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
