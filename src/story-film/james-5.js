// 《雅各书》第 5 章的画面：富人的库房、虫蛀的衣服、生锈的金银、喊叫的工钱、养肥的日子、等雨的农夫、门前的审判者、先知与约伯、祷告与抹油、以利亚求雨、把迷路的人带回来。
// 光色与布景照第 1–4 章（kit4）。锈 = 青绿与暗红的斑；喊叫 = 金的声弧；病 = 暗下去的光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, FAIR, JAMES, LEAF, RED, RND, STONE, WOODEN } from './james-1.js';
import { kit4 } from './james-4.js';

export const BEATS = [
  { at: '要为那将要临到你们的苦难', set: 'storm', dur: 7.5, p: {} },
  { at: '你们的衣服被虫蛀了', set: 'moth', dur: 8, p: {} },
  { at: '都生了锈', set: 'rust', dur: 8, p: {} },
  { at: '克扣的工钱在喊叫', set: 'wages', dur: 8, p: {} },
  { at: '已经进了万军之主', set: 'ears', dur: 7.5, p: {} },
  { at: '养肥了自己的心', set: 'fat', dur: 7.5, p: {} },
  { at: '他不抵挡你们吗', set: 'righteous', dur: 7.5, p: {} },
  { at: '农夫等着地里宝贵的出产', set: 'farm', dur: 9.5, p: {} },
  { at: '坚固你们的心', set: 'firm', dur: 7.5, p: {} },
  { at: '已经站在门前了', set: 'door', dur: 7.5, p: {} },
  { at: '作受苦和忍耐的榜样', set: 'prophets', dur: 8, p: {} },
  { at: '你们听过约伯', set: 'job', dur: 9, p: {} },
  { at: '最要紧的是不要起誓', set: 'oath', dur: 7.5, p: {} },
  { at: '他该祷告', set: 'pray', dur: 7, p: {} },
  { at: '他该唱歌赞美', set: 'sing', dur: 7, p: {} },
  { at: '用油抹他', set: 'oil', dur: 7.5, p: { rise: 0 } },
  { at: '主会叫他起来', set: 'oil', dur: 7.5, p: { rise: 1 } },
  { at: '彼此承认自己的罪', set: 'confess', dur: 7.5, p: {} },
  { at: '义人的祈求发出功效', set: 'power', dur: 7.5, p: {} },
  { at: '三年零六个月没有下雨', set: 'drought', dur: 8.5, p: {} },
  { at: '天就降下雨来', set: 'rain', dur: 9, p: {} },
  { at: '又有人使他回转', set: 'stray', dur: 8.5, p: {} },
  { at: '并且遮盖许多的罪', set: 'cover', dur: 8.5, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), oil: { rise: 0 } };
const GREEN = '96,170,140';

const sets = (K0) => {
  const J = kit4(K0), { g, at, ell, fill, hills, ink, jar, palm, path, ring, seg, sky, light, haze, fade, poly, box, ground, god, james, man, fall, hop, steps, blob, M: M0, V, D } = J;
  /** 往上去的声音：散开的细点 */
  const rise = (x, y, now, c, a, far, wide = 0.5, n = 24, r = 2) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const q = (now * 0.2 + m * 0.618) % 1, e = (((m * 7) % 11) / 5 - 1) * wide, d = 14 + q * far; ell(x + Math.sin(e) * d + Math.sin(now + m) * 3, y - Math.cos(e) * d, r - q * r * 0.35, r - q * r * 0.35); fill(`rgba(${c},${0.95 * a * Math.sin(Math.PI * Math.min(1, q + 0.08))})`); } };
  const M = { ...M0, say: (x, y, dir, c, a, now, far, n) => (Math.sin(dir) < -0.8 ? rise(x, y, now, c, a, far, 0.5, n * 4, 1.6) : M0.say(x, y, dir, c, a, now, far, n)) };
  const red = (x, y, r, a = 1) => { haze(x, y, r * 4, 0.6 * a, RED); man(x, y, r); light(x, y, 0.1 + r * 0.7 * a, RED, a); };
  const tears = (x, y, now, a = 1, n = 2) => { for (let m = 0; m < n; m++) { const t = (now * 0.6 + m / n) % 1; ell(x + (m % 2 ? 4 : -4), y + 6 + t * 20, 1.6, 3); fill(`rgba(170,206,255,${a * (1 - t)})`); } };
  /** 雨：x0–x1 之间，落到 y1 */
  const rain = (x0, x1, y0, y1, now, a, n = 70) => { for (let m = 0; m < n; m++) { const [p, q, r] = RND[(m * 3 + 11) % 400], t = (now * (0.9 + r * 0.5) + q) % 1, x = lerp(x0, x1, p), y = lerp(y0, y1, t); seg(x, y, x - 3, y + 13, '160,200,250', a * 0.85, 1.4); } };
  /** 地上裂开的干土 */
  const cracks = (H, a) => { if (a <= 0.01) return; for (let n = 0; n < 40; n++) { const [p, q, r] = RND[n + 200], x = L + p * (R - L), y = H + 4 + q * 60, w = 12 + r * 16; path([[x, y], [x + w * 0.4, y + 4], [x + w, y + 1]]); ink('6,8,18', a, 2.4); path([[x + w * 0.4, y + 4], [x + w * 0.5, y + 12]]); ink('6,8,18', a, 2); } };
  return {
    storm({ s, now }) {
      sky(0.6); const H = 214, k = ramp(s, 1, 6); hills(H - 14, L, R, 0.6); ground(H - 10);
      // 一座灯火通明的大宅，门口堆着钱箱和粮；黑云从上头压过来，灯一盏盏灭，宅里的人哭着出来
      haze(200, 150, 170, 0.8 * (1 - k)); for (const [x, w, h] of [[200, 130, 104], [112, 62, 74], [288, 62, 74]]) J.house(x, H - 4, w, h, 1 - 0.95 * k); J.trunk(96, H + 26, 0.9, 1); J.basket(300, H + 26, 0.9, 1); jar(330, H + 26, 32, 1); for (let n = 0; n < 7; n++) M.cloud(-60 + n * 88, lerp(-90, 34 + (n % 2) * 18, k), 1.9, 1, 1); if (k > 0.6) for (const [x, y] of [[70, 84], [342, 88]]) { const f = Math.sin(now * 3 + x) > 0.6 ? 1 : 0.35; path([[x, y], [x - 9, y + 26], [x + 3, y + 26], [x - 8, y + 58]]); ink('255,236,180', f * (k - 0.5) * 2, 2.6); }
      [[166, 226, 8], [200, 236, 9], [236, 226, 8]].forEach(([x, y, r], n) => { const a = ramp(s, 1.6 + n * 0.4, 3.6 + n * 0.4); man(lerp(200, x, a), lerp(H - 20, y, a), r, a); tears(x, y, now + n, k); if (k > 0.3) M.say(x, y, -Math.PI / 2, PALE, k * 0.8, now + n * 0.3, 34, 3); });
    },
    moth({ s, now }) {
      const FY = 194, k = ramp(s, 1.2, 6.8); V.room(now, { FY });
      // 库房里挂着的好衣服，飞蛾一落就是一个洞，越来越多；底下一堆粮发黑、长出毛，塌了下去
      haze(130, 110, 110, 0.6); seg(40, 40, 220, 40, WOODEN, 1, 4.4); for (const x of [48, 212]) seg(x, 40, x, FY + 6, WOODEN, 1, 4); g.beginPath(); g.moveTo(70, 42); g.lineTo(190, 42); g.quadraticCurveTo(196, 110, 204, 172); for (let n = 0; n <= 10; n++) g.lineTo(204 - n * 14.6, 172 + (n % 2 ? -14 * k : 4) + RND[n][0] * 5); g.quadraticCurveTo(62, 110, 70, 42); g.closePath(); fill('#7e2a4a'); ink(FAIR, 1, 1.6); for (let n = 1; n < 7; n++) { g.beginPath(); g.moveTo(70 + n * 17, 44); g.quadraticCurveTo(66 + n * 18, 110, 60 + n * 20, 168); ink('30,10,26', 0.6, 1.6); } seg(68, 60, 192, 60, GOLD, 1, 2.6); seg(64, 152, 200, 152, GOLD, 1, 2.6);
      const HO = [[96, 90, 11], [150, 78, 9], [128, 122, 13], [172, 116, 10], [88, 134, 9], [116, 66, 6], [158, 146, 10], [184, 84, 7]]; HO.forEach(([x, y, r], n) => { const a = cl(k * 1.4 - n * 0.09); if (a > 0) { const pts = []; for (let m = 0; m < 9; m++) { const t = (m / 9) * TAU; pts.push([x + Math.cos(t) * r * a * (0.75 + 0.4 * RND[n * 9 + m][0]), y + Math.sin(t) * r * a * (0.75 + 0.4 * RND[n * 9 + m][1])]); } path(pts); g.closePath(); fill('#0b1022'); ink(CLAY, 1, 1.2); } });
      for (let n = 0; n < 7; n++) { const [x, y] = HO[n], q = cl(s * 0.4 - n * 0.08), X = lerp(x + 150, x, q) + Math.sin(now * 2 + n * 2) * 16, Y = lerp(y - 40, y - 8, q) + Math.cos(now * 2.6 + n) * 10, w = 4 + 5 * Math.abs(Math.sin(now * 12 + n)); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(X, Y); g.lineTo(X + e * w, Y - 7); g.lineTo(X + e * (w + 1), Y + 4); g.closePath(); fill('#c9bfa6'); ink(FAIR, 1, 0.8); } seg(X, Y - 4, X, Y + 5, '80,64,48', 1, 2); }
      const h = lerp(66, 34, k); g.beginPath(); g.moveTo(238, FY + 34); g.quadraticCurveTo(300, FY + 34 - h * 2, 366, FY + 34); g.closePath(); fill(`rgb(${Math.round(lerp(196, 52, k))},${Math.round(lerp(154, 50, k))},${Math.round(lerp(84, 44, k))})`); ink(k > 0.5 ? GREEN : FAIR, 1, 1.8); for (let n = 0; n < 40; n++) { const [p, q] = RND[n + 60], x = 248 + p * 108, t = (x - 238) / 128, y = FY + 32 - q * h * 3.4 * t * (1 - t); ell(x, y, 2.2, 1.5); fill(k * 1.2 > q ? '#3f5a48' : '#f2d38c'); if (k > 0.55 && n % 3 === 0) { seg(x, y, x + 1, y - 9 * (k - 0.4), GREEN, 0.9, 1.1); ell(x + 1, y - 9 * (k - 0.4), 1.5, 1.5); fill(`rgb(${GREEN})`); } } if (k > 0.6) for (let n = 0; n < 3; n++) { const pts = []; for (let m = 0; m < 16; m++) pts.push([276 + n * 26 + Math.sin(m * 0.6 + now * 2 + n) * 5, FY - 6 - m * 4]); path(pts); ink('120,140,120', (k - 0.6) * 2, 1.8); }
    },
    rust({ s, now }) {
      sky(0.5); const H = 214, k = ramp(s, 0.4, 3.4), f = ramp(s, 4, 7); hills(H - 14, L, R, 0.6); ground(H - 10);
      // 一堆金银长满锈斑；锈顺着地爬到主人身上，把他一口口啃暗；整堆钱像火一样烧起来
      haze(150, H - 30, 120, 0.7 * (1 - k * 0.6)); haze(150, H - 40, 170, f, '240,96,54'); for (let r = 0; r < 7; r++) for (let n = 0; n < 9 - r; n++) { const x = 150 + (n - (8 - r) / 2) * 25, y = H + 12 - r * 14, q = RND[r * 9 + n + 120], a = cl(k * 1.7 - q[0] * 0.7); ell(x, y, 13, 7); fill(n % 3 === 0 ? '#9aa6c4' : '#b98f46'); ink(n % 3 === 0 ? '236,242,255' : FAIR, 1, 1.3); if (a > 0.02) { for (let m = 0; m < 3; m++) { const w = RND[(r * 31 + n * 7 + m) % 400]; ell(x + (w[0] - 0.5) * 16, y + (w[1] - 0.5) * 7, 6 * a, 3.4 * a); fill(m % 2 ? '#6e3420' : '#3f7a66'); } } } J.trunk(52, H + 34, 1, 0);
      const X = 310, Y = H; for (let m = 0; m < 5; m++) { const pts = [], e = ramp(s, 2, 4); for (let q = 0; q <= e + 0.001; q += 0.05) pts.push([lerp(230, X, q), lerp(H + 16, Y + (m - 2) * 4, q) + Math.sin(q * 11 + m * 2) * 6 * (1 - q)]); if (pts.length > 1) { path(pts); ink(m % 2 ? '168,84,50' : GREEN, 1, 2.4); } } const b = ramp(s, 3.6, 6.6); man(X, Y, 20, 1 - 0.3 * b); g.save(); g.beginPath(); g.arc(X, Y, 20, 0, TAU); g.clip(); for (let m = 0; m < 16; m++) { const q = RND[m + 21], a = cl(b * 1.7 - m * 0.05); if (a > 0) { ell(X - 20 + m * 2.1, Y - 18 + q[1] * 36, (4 + q[0] * 6) * a, (3 + q[2] * 5) * a, q[2] * 3); fill(m % 2 ? '#6e3420' : '#3f7a66'); } } g.restore(); ring(X, Y, 20, b > 0.5 ? '168,84,50' : PALE, b, 1.6); if (f > 0) for (let n = 0; n < 13; n++) J.flame(150 + (n - 6) * 17, H + 8 - (6 - Math.abs(n - 6)) * 13, (38 + (n % 3) * 14) * f, 9, now * 5 + n * 1.2, n % 2 ? '244,144,70' : '222,66,46', 0.8 * f);
    },
    wages({ s, now }) {
      sky(0.9); const H = 190, k = ramp(s, 0.3, 3), c = ramp(s, 3.6, 5.4); hills(H - 14, L, R, 0.7); g.fillStyle = '#2a2430'; g.fillRect(L, H - 8, R - L, 500); seg(L, H - 8, R, H - 8, PALE, 0.7, 1.2);
      // 收工了，割好的麦捆堆着；做工的人伸出空碗，主人把钱袋锁进墙里。墙里的钱自己喊了起来
      for (let n = 0; n < 5; n++) M.sheaf(30 + n * 32, H + 4, 1, 1); box(262, 82, 120, H - 78, '#2a3458', STONE, 1, 1.8); for (let r = 0; r < 6; r++) for (let n = 0; n < 4; n++) seg(264 + ((r % 2) * 14 + n * 30), 84 + r * 18, 264 + ((r % 2) * 14 + n * 30), 102 + r * 18, STONE, 0.4, 1); box(296, 116, 54, 46, '#0b1022', FAIR, 1, 1.8); haze(323, 140, 30 + 70 * c, 0.6 + 0.4 * c); J.sack(lerp(230, 323, k), lerp(H + 30, 160, k), 1.05); if (c > 0) for (let n = 0; n < 6; n++) { const q = now * 1.6 + n; ell(302 + n * 8.4, 158 - Math.abs(Math.sin(q)) * 10 * c, 4.6, 3); fill('#d8ac58'); ink(FAIR, 1, 1); }
      for (let n = 0; n < 6; n++) { const t = (now * 0.3 + n / 6) % 1; g.beginPath(); g.arc(323, 140, 40 + t * 150, Math.PI * 0.82, Math.PI * 1.5); ink('255,226,158', 0.95 * c * (1 - t), 2.4); } red(250, H + 20, 10); [[56, H + 22], [100, H + 34], [146, H + 24], [190, H + 36]].forEach(([x, y], n) => { man(x, y, 7.4, 0.85); J.bowl(x + 4, y + 22, 9, CLAY, 0); });
    },
    ears({ s, now }) {
      sky(1); const H = 222, k = ramp(s, 0.4, 4.4), a = ramp(s, 4, 6.8); god(200, 4, 62, now); hills(H - 14, L, R, 0.7); ground(H - 10);
      // 做工的人一起喊，声音往上走，穿过夜空，一直到金光里；天上成千上万的光一齐亮了
      for (let r = 0; r < 4; r++) for (let n = 0; n < 24; n++) { const x = -396 + n * 52 + (r % 2) * 26, y = 66 - r * 26 + Math.abs(x - 200) * 0.05, b = 0.35 + 0.65 * a; haze(x, y, 14, 0.7 * a); ell(x, y, 2.8, 2.8); fill(`rgba(255,232,176,${b})`); } for (let n = 0; n < 84; n++) { const t = (now * 0.12 + RND[n + 120][0]) % 1, x0 = 96 + (n % 7) * 34.7; if (t < k * 1.05) { ell(lerp(x0, 200 + (x0 - 200) * 0.25, t) + Math.sin(t * 7 + n) * 5, lerp(H + 4, 18, t), 2.1, 2.1); fill(`rgba(255,226,158,${0.95 * Math.sin(Math.PI * (0.1 + 0.88 * t))})`); } }
      [[96, 230], [130, 244], [166, 230], [200, 246], [236, 230], [270, 244], [304, 230]].forEach(([x, y], n) => { haze(x, y, 26, 0.5 * a); man(x, y - Math.abs(Math.sin(now * 3 + n)) * 3, 7.6); }); M.sheaf(50, H + 4, 1, 1); M.sheaf(352, H + 4, 1, 1);
    },
    fat({ s, now }) {
      const FY = 190, k = ramp(s, 0.4, 5.4), b = ramp(s, 4.6, 6.8); V.room(now, { FY });
      // 他一样样往嘴里送，越吃越大；旁边的槽里，养肥了的牛也在吃。外头的刀已经磨亮了，挂在两边都够得着的地方
      box(48, 190, 180, 10, '#5a3a26', CLAY, 1, 1.6); for (const x of [60, 206]) box(x, 200, 9, 18, '#5a3a26', CLAY, 1, 1.3); const F = [[70, 0], [98, 1], [124, 2], [194, 1], [216, 0]]; F.forEach(([x, q], n) => { const t = cl((s - 0.8 - n * 0.8) / 0.8), X = lerp(x, 158, ease(t)), Y = lerp(182, 140, ease(t)); if (t >= 1 && n !== 2) J.bowl(x, 188, 9, CLAY, 0); if (t < 1) { if (q === 0) jar(X, Y + 8, 28, 1); else if (q === 1) J.loaf(X, Y + 2, 1.3); else J.grapes(X, Y - 6, 1.2); } }); { const q = 12 + 34 * k, y = 176 - q; haze(148, y, q * 2.4, 0.8, RED); man(148, y, q); light(148, y, q * 0.94, '240,150,120', 1); ell(148, y + q * 0.1, q * 0.9, q * 0.82); fill('rgba(214,96,78,.75)'); } J.lamp(80, 90, 1, now, 1);
      J.ox(338, FY + 40, 1.1 + 0.25 * k, now * 0.6, { flip: -1 }); poly([[238, FY + 24], [282, FY + 24], [276, FY + 42], [244, FY + 42]], '#4a5472', STONE, 1, 1.5); for (let n = 0; n < 8; n++) { ell(244 + n * 4.6, FY + 23 - (n % 2) * 3, 3, 2); fill('#e8c88a'); } seg(248, 44, 248, 52, WOODEN, 1, 4); at(248, lerp(62, 72, b), Math.PI + Math.sin(now * 1.6) * 0.1, () => { haze(0, -30, 30 + 34 * b, 0.4 + 0.6 * b, RED); poly([[-5, -2], [-9, -24], [-4, -50], [7, -40], [6, -2]], '#8f9dc2', '236,242,255', 1, 1.5); seg(0, 0, 0, 16, WOODEN, 1, 6); }); haze(200, 140, 260, 0.5 * b, RED);
    },
    righteous({ s, now }) {
      sky(0.7); const H = 214, k = ramp(s, 0.6, 3), d = ramp(s, 3.6, 5.6); hills(H - 14, L, R, 0.7); ground(H - 10); J.bema(320, H + 6, 1.15, RED); red(320, H - 84, 11); M.say(320, H - 84, Math.PI - 0.2, RED, k, now, 130, 5);
      // 审判座上的人指着他定罪，刀围上来。他站着，没有拔刀，金圈灭了；倒下的地方，血一样的光往上喊
      [[84, 230, 1.1], [70, 200, 1.5], [186, 230, -1.1], [200, 200, -1.5]].forEach(([x, y, r], n) => { const X = lerp(x + (x < 130 ? -50 : 50), x, k); red(X, y, 8); J.sword(X + (x < 130 ? 10 : -10), y, r * (0.6 + 0.4 * k), 0.95); }); const y = lerp(H - 6, H + 22, d); haze(136, y, 60, 0.9 * (1 - d)); man(136, y, 12, 1 - 0.65 * d); J.whole(136, y, 19, 1 - d); if (d > 0.3) { ring(136, y, 12, LAMP, 0.9, 1.5); ell(136, H + 36, 34 * d, 6 * d); fill('#5a1018'); ink(RED, 1, 1.4); rise(136, y, now, '255,226,158', d, 160, 0.34, 34, 2.2); }
    },
    farm({ s, now }) {
      const r1 = ramp(s, 0.8, 1.6) * (1 - ramp(s, 3, 3.8)), gr = ramp(s, 1.8, 5), r2 = ramp(s, 5, 5.8) * (1 - ramp(s, 7.4, 8.2)), rp = ramp(s, 6, 8.6); sky(0.8); hills(150, L, R, 0.8); g.fillStyle = '#2a2430'; g.fillRect(L, 148, R - L, 500); seg(L, 148, R, 148, PALE, 0.7, 1.2); for (let n = 0; n < 6; n++) seg(L, 168 + n * 18, R, 168 + n * 18, CLAY, 0.45, 1.5);
      // 农夫坐在田头等。秋天的雨先来，地里冒出青苗；过了很久，春天的雨再来，麦子才黄
      const m = cl(s / 8.6); for (let n = 0; n < 5; n++) { const a = Math.max(r1, r2); if (a > 0) M.cloud(-40 + n * 118, 34 + (n % 2) * 14, 1.7, a, 1); } rain(L, R, 40, 240, now, Math.max(r1, r2), 150);
      for (let r = 0; r < 6; r++) for (let x = -400; x < R; x += 20) { const j = RND[(r * 41 + Math.floor((x + 400) / 20)) % 400][0]; if (x > 296 && x < 366 && r > 1) continue; const h = (12 * Math.min(1, gr * 2) + 8 * gr + (18 + r * 3) * rp); if (h > 2) { if (rp > 0.15) J.wheat(x + j * 9, 172 + r * 18, h, now, 1, rp > 0.6 ? '255,222,140' : '150,190,120'); else J.sprout(x + j * 9, 172 + r * 18, h, 1, LEAF); } } haze(200, 180, 240, 0.35 * rp);
      haze(330, 214, 56, 0.8); man(330, 212, 11); D.hoe(356, 236, 0.16, 1); jar(306, 238, 24, 1); void m;
    },
    firm({ s, now }) {
      sky(1); const H = 214, k = ramp(s, 0.6, 4), n0 = ramp(s, 2.6, 7); K0.dawn(0.5 * n0); god(330, lerp(300, 128, n0), 60, now, 0.2 + 0.8 * n0); hills(H - 26, L, R, 0.9); g.fillStyle = '#141d38'; g.fillRect(L, H - 10, R - L, 500); seg(L, H - 10, R, H - 10, PALE, 0.8, 1.2); K0.wind(0.9 * (1 - 0.7 * n0));
      // 大风里，几个人本来东倒西歪；一块块石头垒到脚下，他们站稳了，一起朝天边亮起来的地方看
      [[60, 0], [112, 1], [164, 2], [216, 3]].forEach(([x, n]) => { const sw = Math.sin(now * 3 + n) * 16 * (1 - k); for (let r = 0; r < 3; r++) { const a = cl(k * 4 - r); if (a > 0) for (let m = 0; m < 2; m++) box(x - 26 + m * 26 + (r % 2 ? 7 : 0), H + 26 - r * 13 - (1 - a) * 20, 25, 12, '#424b69', STONE, a, 1.3); } const y = lerp(H + 24, H - 24, k); haze(x + sw, y, 34, 0.5 + 0.5 * n0); man(x + sw, y, 9.5); J.whole(x + sw, y, 15, ramp(s, 4, 6)); });
    },
    door({ s, now }) {
      const FY = 196, k = ramp(s, 2.4, 6); V.room(now, { FY }); haze(306, 130, 100, k); poly([[262, FY], [350, FY], [lerp(350, 330, k) + 0, 250], [lerp(262, 120, k), 250]], `rgba(255,214,130,${0.3 * k})`);
      // 屋里的人互相指着埋怨，红的乱话飞来飞去；门缝底下、四边亮起金光，审判的那一位已经站在门外，话都停了
      box(256, 56, 100, FY - 54, '#1c2647', STONE, 1, 2); fade(1, () => { haze(306, 126, 40 + 40 * k, k); box(264, 64, 84, FY - 62, '#ffdf94', FAIR, k, 1); }); box(lerp(264, 268, k), lerp(64, 68, k), lerp(84, 76, k), FY - 62 - 9 * k, '#5a3a26', CLAY, 1, 1.6); for (let n = 1; n < 4; n++) seg(264 + n * 21, 72, 264 + n * 21, FY - 10, '40,24,16', 0.9, 1.6); for (const y of [90, 160]) seg(270, y, 342, y, '150,110,70', 1, 3);
      const q = 1 - ramp(s, 4, 5.6); [[60, 204, 0], [104, 228, 1], [150, 206, 2], [192, 230, 3]].forEach(([x, y, n]) => { man(x, y, 9); light(x, y, 0.1 + 6 * q, RED, q); if (q > 0) M.say(x, y, n % 2 ? -2.4 : -0.6, RED, q, now + n * 0.3, 46, 4); haze(x, y, 34, 0.7 * k); });
    },
    prophets({ s, now }) {
      sky(1); const H = 214, k = ramp(s, 0.4, 2.4); god(200, -10, 54, now); hills(H - 14, L, R, 0.8); ground(H - 10);
      // 三位先知，嘴上都接着上头来的话：一位被丢进枯井，一位被石头打，一位戴着木枷；他们都没有闭口
      const P = [[74, H + 24], [200, H], [374, H + 16]]; g.beginPath(); g.moveTo(40, H - 10); g.lineTo(48, H + 42); g.lineTo(100, H + 42); g.lineTo(108, H - 10); g.closePath(); fill('#050812'); ink(STONE, 1, 1.8); for (let n = 0; n < 5; n++) box(30 + n * 18 - (n > 0 ? 0 : 0), H - 20, 17, 10, n > 0 && n < 4 ? 'rgba(0,0,0,0)' : '#424b69', STONE, n > 0 && n < 4 ? 0 : 1, 1.3); for (const [x, y] of P) { for (let m = -1; m <= 1; m++) { const pts = []; for (let q = 0; q <= k + 0.001; q += 0.05) pts.push([lerp(200 + m * 12, x + m * 4, q) + Math.sin(q * 7 + now * 1.5 + m) * 4 * (1 - q), lerp(16, y - 14, q)]); path(pts); ink('255,226,158', 0.8, 1.5); } haze(x, y, 50, 0.8); man(x, y, 10.5); J.whole(x, y, 17, ramp(s, 4.6, 6.6)); M.say(x, y, -Math.PI / 2 + (x < 200 ? 0.7 : x > 200 ? -0.7 : 0.8), GOLD, ramp(s, 2.4, 3.6), now, 50, 4); }
      for (let n = 0; n < 7; n++) { const t = (now * 0.5 + n / 7) % 1, e = n % 2 ? 1 : -1, X = lerp(200 + e * 60, 200 + e * 15, t), Y = lerp(H + 10, H - 2, t) - Math.sin(Math.PI * t) * 34; ell(X, Y, 5, 4.4); fill('#6d7690'); ink(PALE, 1, 1.1); } for (let n = 0; n < 7; n++) { ell(n < 4 ? 150 + n * 8 : 192 + n * 8, H + 28 + (n % 2) * 5, 5.4, 4); fill('#4a5472'); ink(PALE, 0.9, 1); } for (const e of [-1, 1]) red(200 + e * 66, H + 14, 6); box(282, H + 13, 70, 9, '#6a4630', CLAY, 1, 1.6); box(282, H + 23, 70, 9, '#6a4630', CLAY, 1, 1.6); for (const x of [304, 330]) { ell(x, H + 22.5, 6, 5); fill('#0b1022'); ink(CLAY, 1, 1.4); } for (const x of [287, 347]) seg(x, H + 8, x, H + 38, WOODEN, 1, 5);
    },
    job({ s, now }) {
      const k = ramp(s, 3.4, 8); sky(0.9); const H = 210; K0.dawn(0.35 * k); if (k > 0) god(250, -20, 60, now, k); hills(H - 14, L, R, 0.8); ground(H - 10);
      // 约伯坐在灰堆旁，屋子塌了，身上都是疮，手里一片碎瓦；他没有走。后来屋子又立起来，羊和牛回来了，孩子围着他
      const f = 1 - k; for (let n = 0; n < 8; n++) { const q = RND[n + 40], col = n % 4, row = Math.floor(n / 4); at(lerp(290 + col * 22, 268 + q[0] * 110, f), lerp(H - 12 - row * 22, H + 4 + q[1] * 14, f), (q[2] - 0.5) * 2.4 * f, () => box(-11, -11, 22, 22, '#39425f', STONE, 1 - ramp(s, 6.4, 7.4), 1.2)); } fade(ramp(s, 6, 7.6), () => J.house(322, H - 2, 92, 76, 1)); g.beginPath(); g.moveTo(34, H + 34); g.quadraticCurveTo(88, H - 2, 142, H + 34); g.closePath(); fill(`rgba(96,100,116,${1 - 0.8 * k})`); ink(PALE, 0.8 * (1 - k * 0.8), 1.4); haze(190, H + 4, lerp(26, 80, k), 0.6 + 0.4 * k); man(190, H + 4, 13, lerp(0.75, 1, k)); for (let n = 0; n < 7; n++) { const t = (n / 7) * TAU; ell(190 + Math.cos(t) * 8, H + 4 + Math.sin(t) * 8, 2.4, 2.4); fill(`rgba(190,70,60,${1 - ramp(s, 3.6, 5.4)})`); } J.whole(190, H + 4, 21, ramp(s, 6.4, 8.4)); fade(1 - k, () => at(222, H + 16, 0.5, () => poly([[-7, 5], [-5, -6], [4, -8], [8, 3]], '#8a5a3c', CLAY, 1, 1.4))); 
      [[30, 0], [66, 0.4], [44, 0.8]].forEach(([x, d], n) => { const t = ramp(s, 4.2 + d, 6.8 + d); if (t > 0) J.sheep(lerp(-90, x, t), H + 16 + n * 12, 0.9, now); }); [[150, 42], [176, 50], [206, 50], [232, 42]].forEach(([x, y], n) => { const t = ramp(s, 5.6 + n * 0.3, 7.4 + n * 0.3); man(x, H + y - 8, 6 * Math.max(0.1, t), t); });
    },
    oath({ s, now }) {
      sky(1); const H = 214, k = ramp(s, 0.3, 2.6), w = ramp(s, 3.4, 5), y = ramp(s, 4.8, 6.6); hills(H - 14, L, R, 0.8); ground(H - 10);
      // 左边的人指天、指地、指着城，一圈圈绕来绕去赌咒，话越缠越乱；右边的人只说一句，两碗水一是一、二是二，直直递到对方跟前
      for (const [tx, ty] of [[74, 40], [156, 66], [120, 248], [40, 150]]) { const pts = []; for (let q = 0; q <= k + 0.001; q += 0.025) { const c = Math.sin(q * 15) * 8 * Math.sin(Math.PI * q); pts.push([lerp(96, tx, q) + c, lerp(H - 10, ty, q)]); } if (pts.length > 1) { path(pts); ink(RED, 1 - 0.4 * w, 2.8); haze(tx, ty, 26, 0.8 * k, RED); } } J.house(22, H - 50, 34, 28, 0.7); J.house(22, H - 4, 50, 46, 0.6); M.cloud(74, 26, 1.1, 1, 0); for (const [x, y] of [[156, 62], [140, 40], [172, 44]]) { haze(x, y, 14, 1); ell(x, y, 2.6, 2.6); fill('#fff0c4'); } J.rock(120, 256, 44, 18); red(96, H - 6, 11, 1 - 0.5 * w); fade(1 - 0.6 * w, () => man(172, H + 20, 7));
      seg(200, 40, 200, H + 40, STONE, 0.35, 1.2); haze(258, H - 6, 60, w); man(258, H - 6, 12, 0.4 + 0.6 * w); J.whole(258, H - 6, 19, y); if (w > 0) { seg(276, H - 6, lerp(276, 344, w), H - 6, '255,226,158', 1, 5); } man(364, H - 6, 9, 0.6 + 0.4 * w); haze(364, H - 6, 34, 0.8 * y);
    },
    pray({ s, now }) {
      sky(0.7); const H = 220, k = ramp(s, 0.6, 3), a = ramp(s, 3.2, 6.2); hills(H - 14, L, R, 0.7); ground(H - 10); K0.clouds(0.9 * (1 - a)); rain(L, R, 40, 246, now, 0.8 * (1 - 0.9 * a), 110); god(200, lerp(-60, -8, a), 54, now, a);
      // 雨夜里，一个人缩在倒了一半的墙边；他低声往上说话，一条细细的光往上走，云开了，金光照到他身上
      for (let r = 0; r < 5; r++) for (let n = 0; n < 5 - r; n++) box(238 + n * 26 + (r % 2) * 10, H - 2 - r * 17, 25, 16, '#39425f', STONE, 1, 1.3); for (let m = -1; m <= 1; m++) { const pts = []; for (let q = 0; q <= k + 0.001; q += 0.04) pts.push([200 + m * 5 + Math.sin(q * 9 + now * 1.8 + m) * 5, lerp(H - 24, 30, q)]); if (pts.length > 1) { path(pts); ink('255,226,158', 0.95, 1.8); } } fall(150, 250, 20, H + 20, now, a, 40); haze(200, H + 4, lerp(24, 100, a), 0.9); man(200, H + 4, 11); tears(200, H + 4, now, 1 - a);
    },
    sing({ s, now }) {
      sky(1); const H = 214, k = ramp(s, 0.2, 2.6); god(200, -22, 50, now); K0.dawn(0.3); hills(H - 14, L, R, 0.8); ground(H - 10); for (let n = 0; n < 46; n++) { const [p, q] = RND[n + 330], x = L + p * (R - L); if (Math.abs(x - 200) > 70) J.flower(x, H + 6 + q * 42, 16 + q * 10, now, 0, n); } D.tree(60, H + 2, 0.86, now); D.tree(346, H + 2, 0.8, now, 20);
      // 花开着的地方，一个人放声唱；声音一圈圈往上开，跳起来，把旁边的人也带得唱了
      rise(200, H - 10, now, '255,226,158', k, 175, 0.8, 44, 2.6); rise(200, H - 10, now + 1.7, JAMES, k, 160, 0.7, 30, 2.4); [[136, 20, 1.4], [168, 34, 2.2], [234, 34, 3], [266, 20, 3.8]].forEach(([x, y, d], n) => { const a = ramp(s, d, d + 1); man(x, H + y - Math.abs(Math.sin(now * 3.4 + n)) * 9 * a, 7.4, 0.6 + 0.4 * a); if (a > 0) M.say(x, H + y, -Math.PI / 2, GOLD, a, now + n * 0.3, 40, 3); }); haze(200, H - 10, 70, 0.9); man(200, H - 10 - Math.abs(Math.sin(now * 3.4)) * 12 * k, 12);
    },
    oil({ s, now, B }) {
      const up = !!B.p.rise, FY = 192, k = up ? 1 : ramp(s, 0.4, 2.8), o = up ? 1 : ramp(s, 3, 5.4), r = up ? ramp(s, 1.2, 4.4) : 0, c = up ? ramp(s, 3.6, 6.4) : 0; V.room(now, { FY }); J.lamp(330, 104, 1, now, 1); if (up) { haze(200, 70, 150, r); fall(140, 260, 20, FY + 10, now, r, 60); }
      // 席子上躺着一个快灭的人；几个长老进来围着他，一个角里的油倒下来，一滴滴落进席边的小碗。后来光照进来，他从席子上起来，压着他的黑影散掉
      poly([[124, FY + 22], [276, FY + 22], [292, FY + 42], [108, FY + 42]], '#6a4a34', CLAY, 1, 1.6); for (let n = 1; n < 8; n++) seg(124 + n * 19, FY + 23, 108 + n * 23, FY + 41, CLAY, 0.5, 1); for (let n = 0; n < 3; n++) box(126, FY + 32 - n * 5, 34, 5, n % 2 ? '#5b6896' : '#4d5a86', LAMP, 1, 1.1); haze(250, FY + 22, 26, o); J.bowl(250, FY + 32, 10, CLAY, o); const y = lerp(FY + 4, FY - 40, r); haze(200, y, lerp(14, 90, Math.max(o * 0.4, r)), 0.9); if (c < 1) J.haze(200 + 50 * c, y - 20 * c, 60, 0.95 * (1 - c), '8,4,16'); man(200, y, 12, lerp(0.42, 1, Math.max(o * 0.35, r))); J.whole(200, y, 20, c);
      [[92, 206], [128, 190], [300, 190], [334, 206]].forEach(([x, yy], n) => { const X = lerp(x < 200 ? -40 : 440, x, k); man(X, yy, 9); if (k > 0.8) M.say(X, yy, -Math.PI / 2 + (x < 200 ? 0.5 : -0.5), GOLD, up ? 1 - r * 0.7 : 1, now + n * 0.2, 40, 3); }); fade(k * (1 - r), () => at(234, 124, 0.5 + 1.1 * ramp(s, 2.6, 3.4) * (up ? 0 : 1) + (up ? 1.1 : 0), () => { g.beginPath(); g.moveTo(-9, -8); g.quadraticCurveTo(-12, 22, -34, 30); g.quadraticCurveTo(0, 34, 10, -8); g.closePath(); fill('#8a7350'); ink(FAIR, 1, 1.5); ell(0, -8, 9.5, 3.4); fill('#ffe29e'); ink(FAIR, 1, 1.2); })); if (o > 0 && r < 0.6) for (let n = 0; n < 6; n++) { const t = (now * 0.8 + n / 6) % 1; ell(246 + t * 4, lerp(124, FY + 22, t * t), 2.4, 4.2); fill(`rgba(255,222,130,${1 - r})`); }
    },
    confess({ s, now }) {
      const FY = 192, k = ramp(s, 0.6, 3.6), a = ramp(s, 3.6, 6.4); J.hall(now, { FY }); const P = [[100, 206], [150, 230], [250, 230], [300, 206]];
      // 两两面对面坐着，把藏在里面的黑块拿出来，放在中间的地上；黑块化掉，金光从这个人流到那个人，来回地走
      P.forEach(([x, y], n) => { const X = lerp(x, 200 + (x - 200) * 0.3, k), Y = lerp(y, 214 + (n % 2) * 10, k); haze(x, y, 44, 0.5 + 0.5 * a); man(x, y, 12.5); J.whole(x, y, 20, a); if (a < 1) fade((1 - a) * Math.min(1, k * 2), () => { haze(X, Y, 24, 0.7, RED); blob(X, Y, lerp(5, 11, k), now + n, 1); }); }); for (const [p, q] of [[0, 3], [1, 2], [0, 1], [2, 3]]) { const [x0, y0] = P[p], [x1, y1] = P[q], h = (Math.abs(x1 - x0) * 0.42); const pts = []; for (let t = 0; t <= a + 0.001; t += 0.05) pts.push([lerp(x0, x1, t), lerp(y0, y1, t) - 18 - Math.sin(Math.PI * t) * h]); if (a > 0.05) { path(pts); ink('255,226,158', 0.9, 2.2); for (let m = 0; m < 3; m++) { const t = (now * 0.3 + m / 3) % 1, u = m % 2 ? t : 1 - t; if (u < a) { ell(lerp(x0, x1, u), lerp(y0, y1, u) - 18 - Math.sin(Math.PI * u) * h, 3, 3); fill('#fff0c4'); } } } }
    },
    power({ s, now }) {
      sky(0.8); const H = 214, k = ramp(s, 0.4, 2), p = ramp(s, 2.4, 6.4); god(110, -10, 46, now); hills(H - 14, L, R, 0.7); ground(H - 10);
      // 小小一个人开口求；一股金色的大力从他那里过去，把堵死了路的大石头推得滚开，等在后头的人都过去了
      V.road((q) => [lerp(-420, 820, q), 228], 30, 30); for (let e = 0; e < 3; e++) { const P = []; for (let q = 0; q <= k + 0.001; q += 0.04) P.push([lerp(70, 106, q) + Math.sin(q * 6 + e * 2.1 + now * 0.8) * (3 + q * 9), lerp(H - 6, 6, q)]); path(P); ink('255,226,158', 0.5 * k, 1.2); } for (let n = 0; n < 30; n++) { const t = (now * 0.13 + n * 0.381) % 1; if (t > k) continue; ell(lerp(70, 106, t) + Math.sin(t * 6 + n * 2.1 + now * 0.8) * (3 + t * 9), lerp(H - 6, 6, t), 1.9, 1.9); fill(`rgba(255,236,186,${Math.sin(Math.PI * (0.1 + t * 0.85)) * k})`); } haze(70, H + 8, 50, 0.9); man(70, H + 8, 8.5); J.whole(70, H + 8, 14, k);
      const x = lerp(236, 470, p); haze(lerp(110, x - 50, 0.6), H - 26, 110, 0.7 * Math.min(1, p * 4)); for (let n = 0; n < 9; n++) { const t = (now * 0.9 + n / 9) % 1, X = lerp(90, x - 70, t); if (p > 0.01 && p < 0.99) seg(X, H - 84 + n * 13, X + 30, H - 84 + n * 13, '255,226,158', 1 - t * 0.4, 2.8); }
      [[128, 0], [152, 0.4], [140, 0.8]].forEach(([q, d], n) => { const t = ramp(s, 4 + d, 7 + d * 0.5); steps(q, 242 - n * 6, lerp(q, 330 - n * 40, t), 242 - n * 6, t, GOLD, 0.8); man(lerp(q, 330 - n * 40, t), 232 - n * 7 + hop(now, t > 0 && t < 1, n), 7.4); }); at(x, H - 36, p * 3.2, () => { const pts = []; for (let n = 0; n < 13; n++) { const t = (n / 13) * TAU, q = 62 + RND[n + 77][0] * 12; pts.push([Math.cos(t) * q, Math.sin(t) * q]); } path(pts); g.closePath(); fill('#39425f'); ink(PALE, 1, 2.2); for (const [a, b, c, d] of [[-30, -22, -4, -8], [-4, -8, 22, -30], [-20, 26, 12, 18], [12, 18, 36, 30], [-4, -8, 12, 18]]) seg(a, b, c, d, PALE, 0.6, 1.5); });
    },
    drought({ s, now }) {
      const k = ramp(s, 1.4, 5), sk = cl((s - 1.4) / 6); sky(1 - 0.5 * k); K0.dawn(0.85 * k); const H = 196; hills(H - 16, L, R, 0.9); g.fillStyle = k > 0.5 ? '#3a2c24' : '#23304a'; g.fillRect(L, H - 10, R - L, 500); seg(L, H - 10, R, H - 10, CLAY, 0.9, 1.3); 
      // 以利亚一个人在山石旁边求；云散光了，太阳一趟趟过天，三年半过去，河干了，地裂开，草木枯死
      for (let n = 0; n < 5; n++) M.cloud(-40 + n * 118, 40 + (n % 2) * 12, 1.4, 1 - k, 1); if (k > 0.2) { const u = (sk * 3.5) % 1, X = lerp(-40, 440, u), Y = 118 - Math.sin(Math.PI * u) * 72; J.haze(X, Y, 70, 1, '255,196,110'); ell(X, Y, 15, 15); fill('#ffe9b0'); } J.grass(H + 2, H + 54, now, k, 110); cracks(H, k); V.road((t) => [lerp(-420, 820, t), 240 + Math.sin(t * 9) * 5], 24, 24); fade(1 - k, () => { for (let n = 0; n < 5; n++) { const pts = []; for (let x = L; x <= R; x += 14) pts.push([x, 230 + n * 5 + Math.sin(x * 0.03 + now * 2 + n) * 2 + Math.sin((x + 420) / 1240 * 9) * 5]); path(pts); ink('110,170,230', 0.9, 3.6); } }); for (const [x, z] of [[300, 0.9], [352, 0.7], [-90, 0.9], [540, 0.9]]) { if (k < 0.99) fade(1 - k, () => D.tree(x, H + 4, z, now)); fade(k, () => { for (const [a, b, c, d] of [[0, 0, 0, -44], [0, -26, -22, -58], [0, -34, 20, -66], [0, -44, -7, -76], [-12, -44, -28, -50], [11, -51, 27, -53]]) seg(x + a * z, H + 4 + b * z, x + c * z, H + 4 + d * z, '150,116,88', 1, 3); }); }
      J.rock(110, H + 12, 84, 56); haze(178, H + 4, 40, 0.8); man(178, H + 4, 11); M.say(178, H + 4, -Math.PI / 2, GOLD, 1 - 0.4 * k, now, 60, 4);
      // 每过一年，地上就多摆一块石头：三块整的，一块半截的
      for (let n = 0; n < 4; n++) { const a = cl((sk * 3.5 - n) * (n === 3 ? 2 : 1) * 3), x = 212 + n * 22, y = H + 24 + (n % 2) * 3; if (a > 0) fade(a, () => { path((n === 3 ? [[-8, 0], [-7, -8], [0, -13], [1, -7], [-1, -4], [2, 0]] : [[-9, 0], [-8, -8], [-2, -13 - (n % 2) * 2], [6, -11], [9, -4], [10, 0]]).map(([u, v]) => [x + u, y + v])); g.closePath(); fill('#7a7488'); ink('244,226,196', 1, 1.3); }); }
    },
    rain({ s, now }) {
      const k = ramp(s, 0.8, 3), w = ramp(s, 2.6, 4), gr = ramp(s, 4.4, 8.4); sky(1); K0.dawn(0.6 * (1 - k)); const H = 196; hills(H - 16, L, R, 0.9); g.fillStyle = gr > 0.4 ? '#22332f' : '#3a2c24'; g.fillRect(L, H - 10, R - L, 500); seg(L, H - 10, R, H - 10, CLAY, 0.9, 1.3); cracks(H, 1 - gr);
      // 他又伏在地上求；天边起了一小片云，越长越大，盖满天，大雨下来；裂的地合上，青草、麦子、果树都长出来
      M.cloud(lerp(330, 200, k), lerp(116, 46, k), lerp(0.35, 2.4, k), 1, 1); if (k > 0.3) for (let n = 0; n < 7; n++) M.cloud(lerp(300, -150 + n * 112, k), lerp(90, 34 + (n % 2) * 16, k), 1.9 * k, k, 1); rain(L, R, 70, 246, now, w, 190); for (let r = 0; r < 4; r++) for (let x = -400; x < R; x += 24) { const j = RND[(r * 53 + Math.floor((x + 400) / 24)) % 400][0]; if (x > 62 && x < 208 || gr < 0.03) continue; J.wheat(x + j * 10, H + 14 + r * 17, (22 + r * 4) * gr, now, 1, j > 0.5 && gr > 0.7 ? '240,214,130' : '130,196,130'); } if (gr > 0) for (const [x, z] of [[300, 1], [358, 0.8], [-90, 1], [540, 1]]) at(x, H + 4, 0, () => { g.scale(Math.max(0.05, gr), Math.max(0.05, gr)); D.tree(0, 0, z, now); }); J.rock(110, H + 12, 84, 56); haze(178, H + 4, 50, 0.9); man(178, H + 4, 11); M.say(178, H + 4, -Math.PI / 2, GOLD, 1 - 0.7 * w, now, 60, 4); J.whole(178, H + 4, 17, ramp(s, 7, 8.4));
    },
    stray({ s, now }) {
      sky(0.8); const H = 200, a = ramp(s, 0, 2.4), b = ramp(s, 2.4, 4.4), c = ramp(s, 4.8, 8); hills(H - 24, L, R, 0.7); ground(H - 20); 
      // 有灯火的路上，一个人拐进黑石头和荆棘里，光暗下去；另一个人提着灯去找，把他一路领回来
      V.road((t) => [lerp(-420, 820, t), 214], 24, 24); J.house(-60, H - 8, 80, 66, 1); J.house(24, H - 12, 58, 50, 1); haze(40, 190, 110, 0.7); [[60, 214], [88, 214]].forEach(([x, y]) => man(x, y, 7)); for (const [x, y, w, h] of [[352, 252, 80, 66], [266, 262, 50, 28], [396, 238, 60, 60], [540, 250, 90, 70]]) J.rock(x, y, w, h, PALE, '#121a34'); J.thorn(284, 246, 34, now); J.thorn(326, 254, 30, now); J.thorn(380, 232, 34, now); J.haze(318, 240, 80, 0.6, '20,8,30');
      const Q = (t) => [lerp(140, 308, t), t < 0.45 ? 214 : lerp(214, 240, (t - 0.45) / 0.55)], p1 = c > 0 ? Q(1 - c) : Q(a), p2 = c > 0 ? Q(Math.max(0, 0.86 - c * 0.98)) : Q(0.86 * b); const lost = c > 0 ? 1 - c : a; for (let n = 0; n < 12; n++) { const t = n / 12; if (t < (c > 0 ? 1 : a)) { const [x, y] = Q(t); ell(x, y + 13 + (n % 2) * 4, 2.6, 1.4); fill(`rgba(${c > 1 - t ? GOLD : PALE},.95)`); } } haze(p1[0], p1[1], 40, 0.8 * (1 - lost)); man(p1[0], p1[1], 10, 1 - 0.55 * lost); if (b > 0) { const x = p2[0] - 6 * c, y = p2[1]; haze(x, y, 64, 0.95); man(x, y, 10); J.lamp(x + 10, y - 16, 0.62, now, 1); } if (c > 0.95) { J.whole(p1[0], p1[1], 16, 1); }
    },
    cover({ s, now }) {
      sky(1); const H = 206, k = ramp(s, 0.6, 3.4), w = ramp(s, 3.6, 7.2); god(200, -8, 60, now); hills(H - 14, L, R, 0.8); ground(H - 10);
      // 深坑边上，一个人把另一个往上拉，拉到了平地；一幅白布从金光里放下来，平平地盖在左边那堆黑块上，看不见了
      g.beginPath(); g.moveTo(262, H - 8); g.lineTo(274, 420); g.lineTo(386, 420); g.lineTo(398, H - 8); g.closePath(); fill('#03050c'); ink(RED, 1, 1.8); for (let n = 0; n < 6; n++) blob(284 + n * 18, 262 - (n % 2) * 6, 10, now + n, 1);
      const land = ramp(s, 6, 7.2); fade(1 - land, () => [[20, 226, 11], [48, 242, 12], [72, 224, 10], [96, 240, 11], [-8, 242, 10]].forEach(([x, y, r], n) => blob(x, y, r, now + n, 1)));
      if (w > 0) { const y0 = lerp(-90, 212, w), h = lerp(70, 42, w), q = 6 * (1 - w), W = (x) => Math.sin(x * 0.07 + now * 1.6) * q; g.beginPath(); for (let x = -20; x <= 112; x += 6) (x === -20 ? g.moveTo(x, y0 + W(x)) : g.lineTo(x, y0 + W(x))); for (let x = 128; x >= -36; x -= 6) g.lineTo(x, y0 + h + W(x)); g.closePath(); fill('rgb(236,234,224)'); ink('255,226,158', 1, 2); for (let n = 1; n < 5; n++) seg(-20 + n * 26.4, y0 + W(n * 26) + 2, -36 + n * 32.8, y0 + h - 2, '160,160,176', 0.7, 1.2); seg(-27, y0 + h * 0.5, 120, y0 + h * 0.5, '160,160,176', 0.5, 1.1); haze(46, y0 + 20, 90, 0.4); }
      const X = lerp(326, 232, ramp(s, 1.8, 3.6)), Y = lerp(246, H + 14, ramp(s, 0.6, 2.4)), x0 = 170, y0 = H - 16; if (w < 0.98) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + X) / 2, Math.min(y0, Y) - 8, X, Y); ink('255,226,158', 1 - w, 3); } haze(x0, y0, 50, 0.9); man(x0, y0, 11); haze(X, Y, 50, 0.9 * k); man(X, Y, 11, 0.5 + 0.5 * k);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
