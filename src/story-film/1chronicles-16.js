// 《历代志上》第 16 章故事版的画面：约柜进了帐篷，那首称谢的歌，天、海、田、树各一刻。
// 光：大卫 = 金加窄金额带，亚萨 = 暖黄，利未人 = 各色，祭司 = 近白，亚伯拉罕、以撒、雅各 = 三点后代的淡金，外邦君王 = 红加冠，以色列人 = 蓝白。
// 上帝不画样子，只有从上面来的金光。歌里的每一句画成歌里说的东西，不画字。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';
import { EARTH, STONE, WOMEN, WOOD } from './2samuel-1.js';
import { chron } from './1chronicles-10.js';
import { emptyTent } from './1chronicles-15.js';

const ASAPH = '255,214,140', PRIEST = '244,244,250', HEIR = '255,220,160', OBED = '150,214,220';
const LEVI = ['150,196,255', '250,196,140', '176,226,150', '206,180,246', '250,176,200', '140,222,216'];
const LANDS = ['126,146,250', '120,204,220', '222,140,90', '240,150,190', '180,214,120', '206,170,250'];
const RND = (() => { const r = seeded(11016); return Array.from({ length: 1800 }, () => r()); })();

export const BEATS = [
  { at: '安放在大卫搭的帐篷里', set: 'inside', dur: 7.5, p: {} },
  { at: '给百姓祝福', set: 'bless', dur: 7, p: {} },
  { at: '每人一个饼', set: 'share', dur: 7.5, p: {} },
  { at: '为首的是亚萨', set: 'asaph', dur: 7.5, p: {} },
  { at: '常在约柜前吹号', set: 'horns', dur: 7, p: {} },
  { at: '交在亚萨和他的弟兄手里', set: 'given', dur: 7.5, p: {} },
  { at: '把他的作为传给万民知道', set: 'tell', dur: 8, p: {} },
  { at: '要时常寻求他的面', set: 'seek', dur: 7.5, p: {} },
  { at: '要记住他做过的奇妙的事', set: 'remember', dur: 8, p: {} },
  { at: '直到一千代', set: 'thousand', dur: 8, p: {} },
  { at: '这约他先和亚伯拉罕立', set: 'fathers', dur: 8, p: {} },
  { at: '从这一国走到那一国', set: 'wander', dur: 8, p: {} },
  { at: '不要碰我受膏的人', set: 'guard', dur: 7.5, p: {} },
  { at: '全地都要向耶和华歌唱', set: 'dawn', dur: 8, p: {} },
  { at: '耶和华却造了诸天', set: 'made', dur: 8, p: {} },
  { at: '万民的各族都被叫来', set: 'nations', dur: 8, p: {} },
  { at: '世界坚立了，不会动摇', set: 'firm', dur: 7.5, p: {} },
  { at: '愿天欢喜，愿地快乐', set: 'heaven', dur: 8, p: {} },
  { at: '愿海和海里所充满的', set: 'seas', dur: 8, p: {} },
  { at: '愿田野和田野里的一切', set: 'field', dur: 8, p: {} },
  { at: '树林里的树木也要', set: 'trees', dur: 8, p: {} },
  { at: '因为他是美善的', set: 'river', dur: 7.5, p: {} },
  { at: '从列国中招聚回来', set: 'regather', dur: 8, p: {} },
  { at: '众百姓都说', set: 'amen', dur: 7.5, p: {} },
  { at: '守门的有六十八个人', set: 'keepers', dur: 7.5, p: {} },
  { at: '他们「每天早晚」都在坛上', set: 'gibeon', dur: 8, p: {} },
  { at: '希幔和耶杜顿也在那里', set: 'heman', dur: 7.5, p: {} },
  { at: '众百姓各回各家', set: 'home', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, path, ring, seg, sky } = K;
  const S = chron(K), B = props(K), { above, ark, arkTent, box, curve, dav, day, dots, fade, fire, folks, haze, house, land, mount, one, prints, pts, quad, road, shape, sheaf, village, wheat, who, words, zion } = S;
  /** 会摇的树：干、几团树冠，lean 摆多少 */
  const tree = (x, y, k, lean, c = '#2b5f49') => { const T = (h) => x + lean * (h / 90) ** 2; shape([[x - 5 * k, y], [x - 3 * k, y - 30 * k, T(56) - 2 * k, y - 56 * k], [T(56) + 2 * k, y - 56 * k], [x + 3 * k, y - 30 * k, x + 5 * k, y]]); g.closePath(); fill('#4a3626'); ink(WOOD, 1, 1); [[0, -86, 22, 20], [-19, -64, 19, 15], [19, -66, 19, 15], [2, -58, 19, 14]].forEach(([dx, dy, rx, ry], n) => { ell(T(-dy) + dx * k, y + dy * k, rx * k, ry * k); fill(n % 2 ? '#24513f' : c); ink('150,210,160', 0.8, 1.1); for (let m = 0; m < 7; m++) { const a = m * 2.4 + n, d = Math.sqrt((m + 0.5) / 7) * 0.8, u = T(-dy) + (dx + Math.cos(a) * rx * d) * k, v = y + (dy + Math.sin(a) * ry * d) * k; seg(u - 2.4 * k, v + 1.6 * k, u + 2.4 * k, v - 1.6 * k, '176,230,180', 0.6, 1); } }); };
  const nation = (x, y, c, now, k = 0.32, lit = 0.8) => { village(x, y, k, lit, now, x * 0.01); };
  const idol = (x, y, k, a) => fade(a, () => { quad([[x - 14 * k, y], [x + 14 * k, y], [x + 10 * k, y - 56 * k], [x - 10 * k, y - 56 * k]], '#6a5a4a', '214,190,150', 1, 1.2); box(x - 14 * k, y - 62 * k, 28 * k, 7 * k, '#7a6852', '214,190,150', 1, 1); box(x - 20 * k, y, 40 * k, 7 * k, '#565e78', STONE, 1, 1); });
  return {
    inside({ now, s }) {
      const t = ramp(s, 0.2, 3), k = ramp(s, 3.4, 5.6); sky(1); land(156); if (t < 1) emptyTent(K, S)(138, 230, 1.3); else arkTent(138, 230, 1.3, now, { glow: 1, open: 1 }); g.save(); g.beginPath(); g.rect(62, 100, 152, 140); g.clip(); haze(138, 200, 90, 70, t); g.restore(); if (t < 1) S.borne(lerp(-60, 138, t), 232, 0.66, now, 1, s * 4); S.stoneAltar(332, 232, 0.86, now, { fire: k, smoke: k }); dav(270, 210, 12, now, { crown: 1 }); for (const x of [376, 392]) one(x, 214, PRIEST, 7, 1, now); above(200, 0.7 * k, now);
    },
    bless({ now, s }) {
      const t = ramp(s, 0.6, 4.8); sky(1); land(150); arkTent(200, 178, 0.62, now, { glow: 1 }); dav(200, 200, 14, now, { crown: 1 }); above(200, t, now); pts(52, 200, 244, 200, 22, 6).forEach(([x, y], n) => { const e = Math.abs(x - 200) / 260, a = ramp(t, e, e + 0.3); haze(x, y, 20, 16, 0.6 * a); one(x, y, a > 0.5 ? '255,240,204' : LAMP, 5, lerp(0.55, 1, a), now); if (n % 3 === 0) { const q = (now * 0.3 + RND[n]) % 1; ell(lerp(200, x, q), lerp(182, y - 6, q) - Math.sin(Math.PI * q) * 22, 1.7, 1.7); fill(`rgba(255,226,158,${t * Math.sin(Math.PI * q)})`); } });
    },
    share({ now, s }) {
      const k = ramp(s, 0.2, 5); day(0.46); land(140); arkTent(70, 172, 0.5, now, { glow: 1 }); dav(120, 176, 11, now, { crown: 1 }); for (let n = 0; n < 9; n++) { const a = ramp(s, 0.2 + n * 0.45, 1.2 + n * 0.45), x = 40 + (n % 5) * 80 + (n > 4 ? 40 : 0), y = n > 4 ? 250 : 206, u = lerp(120, x, a), v = lerp(178, y, a); one(x, y - 12, n % 2 ? WOMEN : LAMP, 8, 1, now); if (a > 0) { S.bread(u - 15, v + 7, 0.9); S.meat(u + 5, v + 7, 0.8); S.raisin(u + 24, v + 7, 0.8); } }
    },
    asaph({ now, s }) {
      sky(1); land(166); arkTent(200, 214, 1.15, now, { glow: 1 }); haze(200, 180, 130, 80, 0.6); who(200, 244, 12, now, ASAPH); S.cymbals(232, 240, 0.95, 0.5 + 0.5 * Math.sin(s * 5)); for (let n = 0; n < 8; n++) { const e = n < 4 ? -1 : 1, i = n % 4, x = 200 + e * (92 + i * 34), y = 262 - i * 13, a = ramp(s, 0.4 + i * 0.5, 2 + i * 0.5); fade(0.3 + 0.7 * a, () => (n % 2 ? S.harp : S.lyre)(x, y, 0.66, now + n, a)); S.play(x, y - 42, now + n * 0.3, a, -1.57, GOLD, 24); one(x + e * 20, y - 6, LEVI[n % 6], 6, 1, now); }
    },
    horns({ now, s }) {
      const u = (s / 7) * 2, a = Math.sin(Math.PI * (u % 1)) ** 0.6; sky(1); day(0.4 * Math.max(0, Math.sin(s / 7 * TAU - 0.6))); land(176); haze(200, 196, 120, 80, 1); ark(200, 226, 0.95, now, { glow: 1 }); for (const e of [-1, 1]) at(200, 0, 0, () => { g.scale(e, 1); one(-158, 228, PRIEST, 11, 1, now); S.trumpet(-146, 220, 1.15, -0.62); S.play(-88, 178, now, a, -0.62, '236,242,255', 40); });
    },
    given({ now, s }) {
      // 歌画成一股金色的风，从大卫那里过到亚萨，再到弟兄手里
      const t = ramp(s, 0.4, 3.4), k = ramp(s, 3, 6.6); sky(1); land(170); arkTent(204, 186, 0.6, now, { glow: 1 }); dav(76, 214, 14, now, { crown: 1 }); who(226, 214, 12, now, ASAPH, lerp(0.7, 1, t)); for (let m = 0; m < 4; m++) { const P = (q) => [lerp(90, 214, q), 212 - Math.sin(Math.PI * q) * (30 + m * 9) + Math.sin(q * 9 + now * 2 + m) * 3], Q = []; for (let q = 0; q <= t + 0.001; q += 0.04) Q.push(P(q)); if (Q.length > 1) { path(Q); ink(GOLD, 0.8 - m * 0.13, 1.8); } } for (let n = 0; n < 9; n++) { const x = 290 + (n % 3) * 40 + RND[n] * 12, y = 192 + ((n / 3) | 0) * 28 + RND[n + 9] * 8, a = ramp(k, n * 0.07, 0.4 + n * 0.07); one(x, y, LEVI[n % 6], 7, lerp(0.5, 1, a), now); const Q = []; for (let q = 0; q <= a + 0.001; q += 0.1) Q.push([lerp(238, x - 8, q), lerp(212, y, q) - Math.sin(Math.PI * q) * 12]); if (Q.length > 1) { path(Q); ink(GOLD, 0.55, 1.2); } }
    },
    tell({ now, s }) {
      const t = ramp(s, 0.4, 7); sky(1); land(126); S.tentTop(200, 214, 1.3, now, 1); folks(pts(14, 200, 232, 46, 10, 2), now, { r: 5 }); [[40, 146], [140, 138], [262, 138], [362, 148], [24, 232], [378, 234]].forEach(([x, y], n) => { const a = ramp(t, 0.5 + n * 0.05, 0.75 + n * 0.04), P = curve([200, 208], [lerp(200, x, 0.3), 176], [lerp(200, x, 0.7), y - 18], [x, y - 6]); nation(x, y, 0, now, 0.36, 0.15 + 0.85 * a); haze(x, y - 8, 48, 34, 0.8 * a); for (let m = 0; m < 12; m++) { const q = t * 1.5 - m * 0.05; if (q > 0 && q < 1) { const [u, v] = P(q); ell(u, v, 2.2, 2.2); fill('rgba(255,226,158,0.95)'); } } for (let m = 0; m < 4; m++) one(x - 18 + m * 12, y + 13 + (m % 2) * 4, LANDS[n], 4.4, lerp(0.4, 1, a), now); });
    },
    seek({ now, s }) {
      const t = ramp(s, 0.2, 6.6); sky(1); land(196); above(286, 0.3 + 0.7 * t, now); mount(286, 96, 140, 232, '#26304e', PALE); const P = curve([20, 262], [120, 262], [180, 210], [280, 102]); road(P, 26, 8, 0.6); for (let n = 0; n < 12; n++) { const [x, y] = P(cl(t * 0.94 - n * 0.045)), a = ramp(t, 0.4 + n * 0.02, 0.8); haze(x, y - 6, 20, 18, 0.6 * a); one(x, y - 7 * lerp(1, 0.6, t), a > 0.5 ? '255,236,190' : LAMP, lerp(7, 5, t), 1, now); }
    },
    remember({ now, s }) {
      // 一个老人对着火堆讲；火光上面浮出从前的事：分开的海、天上落下的饼、磐石里流出的水
      const V = [[82, 82], [200, 62], [318, 82]]; sky(0.85); land(196); fire(200, 246, 1, now, 1); who(164, 232, 11, now, '255,226,190'); for (let n = 0; n < 9; n++) one(108 + n * 24 + (n > 3 ? 14 : 0), 258 - Math.abs(n - 4) * 5, HEIR, 5.4, 1, now); V.forEach(([x, y], n) => { const a = ramp(s, 0.8 + n * 1.7, 2.6 + n * 1.7); for (let m = 1; m < 6; m++) { ell(lerp(200, x, m / 6), lerp(214, y + 46, m / 6), 1.5, 1.5); fill(`rgba(255,214,140,${0.8 * a})`); } S.vision(x, y, 58, 46, a, () => { g.fillStyle = '#18244a'; g.fillRect(x - 70, y - 60, 140, 120); if (n === 0) { for (const e of [-1, 1]) { shape([[x + e * 70, y - 40], [x + e * 26, y - 40], [x + e * 20, y, x + e * 34, y + 60], [x + e * 70, y + 60]]); g.closePath(); fill('#245f92'); ink('190,226,250', 1, 1.3); for (let m = 0; m < 5; m++) seg(x + e * 66, y - 28 + m * 14, x + e * (30 + m), y - 28 + m * 14, '190,226,250', 0.5, 1); } for (let m = 0; m < 9; m++) one(x + (RND[m] - 0.5) * 22, y + 32 - m * 8, LAMP, 3.4, 1, now); } else if (n === 1) { for (let m = 0; m < 34; m++) { const q = (RND[m] + now * 0.14) % 1; ell(x + (RND[m + 40] - 0.5) * 110, y - 46 + q * 76, 2.4, 1.8); fill('rgba(255,246,220,0.95)'); } g.fillStyle = '#4a4034'; g.fillRect(x - 70, y + 28, 140, 40); for (let m = 0; m < 20; m++) { ell(x - 56 + m * 6, y + 32 + RND[m] * 6, 2.6, 1.8); fill('#fff2cf'); } } else { S.rock([[x - 40, y + 50], [x - 34, y - 10], [x - 10, y - 30], [x + 10, y - 22], [x + 14, y + 50]], { n: 6 }); for (let m = 0; m < 7; m++) { const w = (now * 1.4 + m / 7) % 1; shape([[x + 6 + m, y - 4 + m], [x + 34, y - 4, x + 34 + m * 3, y + 48]]); ink('170,220,250', 0.55 + 0.4 * w, 1.6); } } }); });
    },
    thousand({ now, s }) {
      // 一代传一代：一条光越传越远，绕着弯一直到看不见
      const t = ramp(s, 0.2, 7); sky(1); land(300); const P = (q) => { const z = 1 - q * 0.94; return [200 + Math.sin(q * 15) * 178 * z, 262 - q * 226]; }; for (let n = 0; n < 230; n++) { const q = 1 - (1 - n / 230) ** 1.5; if (q > t) continue; const [x, y] = P(q), z = 1 - q * 0.93; if (n % 3 === 0) haze(x, y, 20 * z, 17 * z, 0.45); ell(x, y, 6.2 * z, 6.2 * z); fill(n < 3 ? '#ffe7ad' : `rgba(${HEIR},${0.95 - q * 0.35})`); } const [hx, hy] = P(t); haze(hx, hy, 40, 34, 1); above(200, 0.5 * t, now);
    },
    fathers({ now, s }) {
      sky(1); land(176); const t = ramp(s, 3.4, 7); above(120, 0.6, now); [[58, 0.2], [122, 1.4], [186, 2.6]].forEach(([x, d], n) => { const a = ramp(s, d, d + 1.2); S.booth(x, 214 + n * 3, 0.95, a); who(x, 238, 12 - n * 0.6, now, HEIR, 0.2 + 0.8 * a); if (n < 2) dots((q) => [lerp(x + 14, x + 50, q), 236 - Math.sin(Math.PI * q) * 12], ramp(s, d + 0.8, d + 1.6), GOLD, 6, 1.8); }); S.vision(306, 150, 104, 84, t, () => { g.fillStyle = '#1b2443'; g.fillRect(190, 50, 230, 200); mount(270, 104, 60, 160, '#2b3a5c', PALE); mount(330, 96, 70, 160, '#2b3a5c', PALE); g.fillStyle = '#33402f'; g.fillRect(190, 160, 230, 90); shape([[250, 70], [230, 110, 236, 240], [190, 240], [190, 70]]); g.closePath(); fill('#1d4f7c'); ink('170,214,246', 0.9, 1.2); shape([[366, 120], [356, 160, 372, 240]]); ink('110,180,226', 1, 4); for (let n = 0; n < 7; n++) K.palm(256 + n * 15, 182 + (n % 3) * 16, 22, 0.9); S.vine(292, 226, 0.7, now); });
    },
    wander({ now, s }) {
      const t = s / 8; day(0.42); land(136); const V = [[60, 160, '120,204,220'], [206, 150, '222,140,90'], [350, 164, '180,214,120']]; V.forEach(([x, y, c]) => { S.town(x, y, 0.62, now, 0.8); folks(Array.from({ length: 6 }, (_, m) => [x - 30 + m * 12, y + 13 + (m % 2) * 5]), now, { r: 4.6, c }); }); const P = curve([-30, 244], [90, 214], [220, 268], [420, 222]); prints(P, t * 0.9, HEIR, 1, 0.035); for (let n = 0; n < 7; n++) { const [x, y] = P(cl(t * 0.92 - n * 0.045)); one(x, y - 5 + (n % 2) * 9, HEIR, n < 2 ? 8 : 5.6, 1, now); } { const [x, y] = P(cl(t * 0.92 - 0.35)); S.donkey(x, y + 12, 0.6, 1, now, { walk: 1 }); }
    },
    guard({ now, s }) {
      const t = ramp(s, 0.4, 2.6), k = ramp(s, 2.6, 4.6); sky(1); land(166); above(200, 0.3 + 0.7 * k, now); for (let n = 0; n < 7; n++) one(200 + (n - 3) * 13, 226 + (n % 2) * 12, HEIR, n === 3 ? 9 : 6, 1, now); S.horn(200, 172, 0.8, 0.35); for (let m = 0; m < 5; m++) { const q = (now * 0.5 + m / 5) % 1; ell(196, lerp(182, 216, q), 2, 3.2); fill(`rgba(255,226,140,${Math.sin(Math.PI * q)})`); } haze(200, 224, 80, 46, k); for (let m = 0; m < 26; m++) { const a = Math.PI + (m / 25) * Math.PI, x = 200 + Math.cos(a) * 92, q = (now * 0.4 + RND[m]) % 1; seg(x, 252 + Math.sin(a) * 64 - 4, x, 252 + Math.sin(a) * 64 + 8 + q * 5, GOLD, 0.8 * k, 1.8); } for (const e of [-1, 1]) { const x = 200 + e * (lerp(190, 118, t) + 46 * k); S.lord(x, 220, 12, now); for (let n = 0; n < 6; n++) { const u = x + e * (24 + (n % 3) * 18), v = 206 + ((n / 3) | 0) * 32; one(u, v, '255,110,90', 6, lerp(1, 0.5, k), now); S.spear(u + e * 6, v + 8, 40, lerp(1, 0.5, k), e * 0.5 * k); } }
    },
    dawn({ now, s }) {
      const t = ramp(s, 0.2, 7); sky(1 - t * 0.8); day(0.8 * t); haze(lerp(-80, 110, t), 132, 220, 110, 1.2 * t); { const x = lerp(20, 110, t), y = lerp(176, 104, t); g.save(); g.beginPath(); g.rect(L, -400, R - L, 548); g.clip(); haze(x, y, 70, 60, 1); ell(x, y, 17, 17); fill('#ffe1a0'); g.restore(); } land(148); K.hills(148, L, R, 0.8); for (let n = 0; n < 8; n++) { const x = -20 + n * 62, y = 184 + (n % 3) * 34, a = ramp(t, n * 0.09, 0.3 + n * 0.09); village(x, y, 0.36, 1 - 0.4 * a, now, n * 0.13); for (let m = 0; m < 4; m++) one(x - 18 + m * 12, y + 13, LANDS[n % 6], 4.6, lerp(0.35, 1, a), now); S.play(x, y - 14, now + n * 0.3, a, -1.57, GOLD, 26); }
    },
    made({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 2.6, 7); sky(0.25 + 0.75 * k); land(206); for (let n = 0; n < 5; n++) { idol(60 + n * 70, 246, 0.72 + RND[n] * 0.4, lerp(1, 0.14, t)); fade(1 - t, () => { S.bowl(60 + n * 70, 264, 0.6, 0); S.smoke(60 + n * 70, 258, 60, now + n, 0.7, 0.5); }); } const P = (n) => [L + RND[n] * (R - L), -80 + RND[n + 400] * 270]; for (let n = 0; n < 330; n++) { const a = ramp(k, RND[n + 800] * 0.7, RND[n + 800] * 0.7 + 0.2); if (a <= 0) continue; const [x, y] = P(n), r = 0.8 + RND[n + 900] * 1.5; ell(x, y, r * a, r * a); fill(`rgba(${n % 4 ? '226,234,255' : '255,232,184'},${0.6 + 0.4 * Math.sin(now * 2 + n)})`); } for (let n = 0; n < 150; n++) { const u = RND[n + 1000], x = lerp(-60, 460, u), y = 176 - u * 190 + (RND[n + 1200] - 0.5) * 62, a = ramp(k, u * 0.7, u * 0.7 + 0.3); if (n % 5 === 0) haze(x, y, 50, 36, 0.35 * a, '190,206,255'); ell(x, y, 1.1, 1.1); fill(`rgba(236,240,255,${0.8 * a})`); } haze(200, -40, 260, 120, 0.9 * k);
    },
    nations({ now, s }) {
      const t = ramp(s, 0, 6.6); sky(1); land(136); above(200, 0.4 + 0.6 * t, now); arkTent(200, 188, 0.72, now, { glow: 1 }); LANDS.forEach((c, n) => { const e = n % 2 ? 1 : -1, r = (n / 2) | 0, x0 = 200 + e * (270 + r * 40), y0 = 180 + r * 40, x1 = 200 + e * (74 + r * 10), y1 = 204 + r * 24; const q = cl(t * 1.2 - r * 0.08); for (let m = 0; m < 5; m++) one(lerp(x0, x1, q) + e * m * 16, lerp(y0, y1, q) + (m % 2) * 7, c, 6, 1, now); const x = lerp(x0, x1, q) - e * 17, y = lerp(y0, y1, q) + 8; if (n === 0) jar(x, y, 20, 1); else if (n === 1) S.sheep(x, y, 0.5, now, 0); else if (n === 2) S.sack(x, y, 0.6); else if (n === 3) sheaf(x, y, 0.6); else if (n === 4) S.bread(x, y - 3, 1); else jar(x, y, 24, 1); });
    },
    firm({ now, s }) {
      // 先一阵抖，之后山和地都稳稳立着
      const q = 1 - ramp(s, 1.8, 4), w = q * Math.sin(s * 30) * 4; sky(0.8); above(200, 0.4 + 0.6 * (1 - q), now); at(w, w * 0.4, 0, () => { land(170); mount(200, 40, 190, 236, '#26304e', PALE); mount(20, 96, 130, 220, '#222b48', PALE); mount(384, 88, 130, 224, '#222b48', PALE); for (let n = 0; n < 26; n++) { const x = L + n * 48; box(x, 236 + (n % 2) * 3, 46, 20, '#39425f', STONE, 0.9, 1); box(x + 22, 258, 46, 20, '#323a56', STONE, 0.8, 1); } village(200, 230, 0.4, 1, now, 0.2); }); for (let n = 0; n < 14; n++) { const u = (s * 0.5 + RND[n]) % 1; ell(60 + RND[n + 20] * 300, 120 + u * 110, 2.4, 2); fill(`rgba(170,180,206,${q * 0.9})`); }
    },
    heaven({ now, s }) {
      // 天：云开，日头、飞鸟；地：青草和花一片片亮起来
      const t = ramp(s, 0.2, 6.6); day(0.95); haze(286, 48, 170, 130, 1.1 * t); ell(286, 48, 20, 20); fill('#ffe6a8'); for (let n = 0; n < 28; n++) { const a = (n / 28) * TAU + now * 0.06; seg(286 + Math.cos(a) * 30, 48 + Math.sin(a) * 30, 286 + Math.cos(a) * (40 + 12 * t * (1 + (n % 2))), 48 + Math.sin(a) * (40 + 12 * t * (1 + (n % 2))), GOLD, 0.8 * t, 1.5); } K.clouds(0.7 * (1 - t)); for (let n = 0; n < 11; n++) { const x = lerp(-80, 270, t) - RND[n] * 170, y = 40 + RND[n + 20] * 74 + Math.sin(s * 2 + n) * 5; B.bird(x, y, 0.8, s * 7 + n); } land(156); K.hills(156, L, R, 0.9); for (let n = 0; n < 210; n++) { const x = L + RND[n] * (R - L), y = 166 + RND[n + 300] * 104, a = ramp(t, cl((x + 100) / 700) * 0.7, cl((x + 100) / 700) * 0.7 + 0.25), h = 9 * a * (0.6 + RND[n + 600]); seg(x, y, x + Math.sin(now * 2 + n) * 2, y - h, '150,206,140', 0.9, 1.3); if (n % 3 === 0) { ell(x + Math.sin(now * 2 + n) * 2, y - h, 2.4 * a, 2.4 * a); fill(['#ffd27a', '#f6a6bc', '#e6ecff'][(n / 3) % 3 | 0]); } } village(80, 196, 0.42, 1, now, 0.3);
    },
    seas({ now, s }) {
      const t = 0.42 + 0.3 * Math.sin(s * 0.8); sky(0.8); haze(200, 60, 240, 90, 0.5); K.water(0, 3, t, 138); for (let n = 0; n < 8; n++) { const q = (s / 8 * 1.6 + n * 0.37) % 1, x = -40 + n * 62 + q * 50, y = 206 - Math.sin(Math.PI * q) * (n % 2 ? 78 : 46); if (q < 0.95) { B.fish(x, y, 0.62 + RND[n] * 0.3, now, lerp(-0.9, 0.9, q)); if (q < 0.2 || q > 0.8) for (let m = 0; m < 6; m++) { ell(x + (m - 2.5) * 7, 208 - RND[m + n] * 14, 1.8, 1.8); fill('rgba(214,236,252,0.9)'); } } } K.water(5, 11, t, 138);
    },
    field({ now, s }) {
      const t = ramp(s, 0.2, 3); day(0.8); land(134); K.hills(134, L, R, 0.8); wheat(150, 96, now * 1.6, { n: 420, a: t }); for (let n = 0; n < 4; n++) { const x = 52 + n * 98, q = Math.abs(Math.sin(s * 2.4 + n * 1.2)); S.gazelle(x + Math.sin(s + n) * 8, 198 - q * 26 + (n % 2) * 26, 0.72, s * 6 + n, n % 2 ? -1 : 1); } for (let n = 0; n < 12; n++) { const x = 20 + n * 34, y = 132 + Math.sin(s * 2.4 + n * 1.7) * 16 - RND[n] * 30, w = Math.sin(s * 9 + n) * 4; shape([[x - 6, y - w], [x - 2, y - 3, x, y], [x + 2, y - 3, x + 6, y - w]]); ink('255,232,180', 1, 1.5); }
    },
    trees({ now, s }) {
      const t = ramp(s, 1, 6.4); sky(1 - 0.4 * t); day(0.3 * t); land(186); above(200, t, now); for (const [y, k, c, sd] of [[204, 0.86, '#234b3c', 0], [238, 1.2, '#2b5f49', 30]]) for (let n = 0; n < 15; n++) { const x = -330 + n * 76 + RND[n + sd] * 30, on = 0.4 + 0.6 * t; tree(x, y + RND[n + sd + 60] * 10, k * (0.85 + RND[n + sd + 90] * 0.35), Math.sin(s * 3 + n * 0.5 + sd) * 13 * on, c); } for (let n = 0; n < 26; n++) { const q = (now * 0.22 + RND[n + 200]) % 1; at(RND[n + 240] * 400, 150 - q * 100, q * 5, () => { shape([[-4, 0], [0, -3.4, 4, 0], [0, 3.4, -4, 0]]); g.closePath(); fill(`rgba(180,232,176,${t * Math.sin(Math.PI * q)})`); }); }
    },
    river({ now, s }) {
      const t = ramp(s, 0.2, 5); day(0.5); land(100); mount(330, 52, 90, 112, '#26304e', PALE); mount(60, 60, 110, 112, '#26304e', PALE); above(210, 0.6, now); const P = curve([214, 104], [240, 150], [120, 170], [190, 340]); road(P, 8, 124, 0.01); const Lp = [], Rp = []; for (let q = 0; q <= 1.001; q += 0.05) { const [x, y] = P(q), w = lerp(4, 74, q ** 1.4); Lp.push([x - w, y]); Rp.unshift([x + w, y]); } g.beginPath(); [...Lp, ...Rp].forEach(([x, y], n) => (n ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); fill('#1f5f92'); ink('190,226,250', 1, 1.4); for (let n = 0; n < 60; n++) { const q = (RND[n] + now * 0.1) % 1, [x, y] = P(q), w = lerp(4, 74, q ** 1.4); seg(x + (RND[n + 60] - 0.5) * 1.6 * w, y, x + (RND[n + 60] - 0.5) * 1.6 * w - 1, y + 10 * q + 2, '214,238,255', 0.8, 1.3); } for (let n = 0; n < 7; n++) { const q = 0.3 + n * 0.09, e = n % 2 ? 1 : -1, [x, y] = P(q), w = lerp(4, 74, q ** 1.4), a = ramp(t, n * 0.1, n * 0.1 + 0.3); fade(a, () => tree(x + e * (w + 34 + RND[n] * 40), y + 10, 0.45 + q * 0.6, Math.sin(now + n) * 3)); } for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, y = 200 + ((n / 2) | 0) * 13, x = 160 + e * (92 + RND[n + 30] * 50); one(x, y, LAMP, 5.4, 1, now); }
    },
    regather({ now, s }) {
      const t = ramp(s, 0.6, 7); sky(1); land(116); above(200, 0.7 * t, now); [[24, 138], [376, 136], [10, 244], [392, 246], [108, 128], [298, 128]].forEach(([x, y], n) => { S.town(x, y, 0.42, now, 0.5); for (let m = 0; m < 7; m++) { const q = cl(t * 1.3 - RND[n * 7 + m] * 0.3), a = (n * 7 + m) * 2.4, d = Math.sqrt((n * 7 + m + 1) / 42) * 96, u = 200 + Math.cos(a) * d, v = 212 + Math.sin(a) * d * 0.5; one(lerp(x + (m - 3) * 9, u, q), lerp(y + 12, v, q), LAMP, 5, 1, now); } }); haze(200, 212, 130, 80, 0.9 * t);
    },
    amen({ now, s }) {
      const k = ramp(s, 1, 2.4), J = Math.abs(Math.sin(s * 3)) * 9 * k; sky(1); land(140); arkTent(200, 176, 0.62, now, { glow: 1 }); above(200, 0.9 * k, now); who(166, 188, 10, now, ASAPH); dav(236, 186, 12, now, { crown: 1 }); for (let n = 0; n < 88; n++) { const x = -40 + RND[n] * 480, y = 208 + RND[n + 100] * 58; one(x, y - J * (0.6 + RND[n + 200] * 0.5), k > 0.5 ? '255,238,200' : LAMP, 5.2, lerp(0.6, 1, k), now); if (n % 4 === 0) { const q = (now * 0.5 + RND[n + 300]) % 1; ell(x, y - 14 - q * 90, 1.8, 1.8); fill(`rgba(255,230,170,${k * Math.sin(Math.PI * q)})`); } }
    },
    keepers({ now, s }) {
      const u = s / 7.5; sky(1); day(0.5 * Math.max(0, Math.sin(u * TAU * 2 - 1.2))); land(150); arkTent(200, 218, 1.05, now, { glow: 1 }); who(200, 236, 10, now, ASAPH); S.lyre(104, 236, 0.8, now, 1); S.harp(296, 236, 0.76, now, 1); one(128, 230, LEVI[0], 7, 1, now); one(272, 230, LEVI[4], 7, 1, now); for (let n = 0; n < 68; n++) { const a = Math.PI * 1.12 - (n / 67) * Math.PI * 1.24, r = 1 + (n % 2) * 0.13, x = 200 + Math.cos(a) * 176 * r, y = 196 + Math.sin(a) * 64 * r; const q = ramp(s, n * 0.05, 0.6 + n * 0.05); one(x, y, n === 34 ? OBED : LEVI[n % 6], 4.8, q, now); if (n % 5 === 0) seg(x + 7, y + 6, x + 7, y - 18, WOOD, q, 2); }
    },
    gibeon({ now, s }) {
      // 早上的光从左边来，晚上的月从右边来；坛上的火一直着
      const u = s / 8, m = 1 - ramp(u, 0.42, 0.6); sky(1 - 0.7 * m); day(0.7 * m); if (m > 0.02) haze(-40, 150, 200, 120, 1.2 * m); K.moon(352, 40, 1 - m, 0); land(140); mount(214, 128, 260, 224, '#26304e', EARTH); at(0, -34, 0, () => { S.tabernacle(236, 208, 0.62, now, { open: 0.6, glow: 1, fence: 1 }); S.stoneAltar(126, 212, 0.86, now, { fire: 1, smoke: 1 }); one(160, 206, PRIEST, 9, 1, now); for (let n = 0; n < 5; n++) one(68 - n * 15, 204 + (n % 2) * 8, PRIEST, 6, 1, now); }); for (const x of [40, 74]) S.sheep(x, 252, 0.7, now, 1);
    },
    heman({ now, s }) {
      const a = (n) => ramp(s, 0.3 + n * 0.6, 1.8 + n * 0.6); sky(1); land(152); S.tabernacle(214, 178, 0.5, now, { open: 0.6, glow: 1, fence: 1 }); one(124, 232, LEVI[3], 11, 1, now); one(276, 232, LEVI[5], 11, 1, now); S.trumpet(134, 224, 1, -0.5); S.play(186, 196, now, a(0), -0.5, '236,242,255', 32); S.cymbals(306, 228, 1.25, 0.5 + 0.5 * Math.sin(s * 5)); S.play(306, 206, now, a(1), -1.57, GOLD, 32); S.harp(58, 262, 0.84, now, a(2)); S.play(58, 212, now + 0.4, a(2), -1.57, GOLD, 28); S.lyre(366, 262, 0.9, now, a(3)); S.play(366, 212, now + 0.7, a(3), -1.57, GOLD, 28); pts(14, 200, 262, 96, 8, 5).forEach(([x, y], n) => one(x, y, LEVI[n % 6], 5.4, 1, now));
    },
    home({ now, s }) {
      const t = ramp(s, 0.2, 5), k = ramp(s, 4.6, 7.2); sky(1); K.moon(60, 34, 0.9, 0); land(140); S.tentTop(204, 160, 1, now, 1); [[36, 176], [110, 160], [28, 246], [128, 254]].forEach(([x, y], n) => { house(x, y, 0.52, now, { lit: ramp(t, 0.5 + n * 0.08, 0.95) }); for (let m = 0; m < 5; m++) { const q = cl(t * 1.2 - m * 0.05); one(lerp(210 + m * 8, x + 4 + m * 2, q), lerp(206 + m * 5, y + 5, q), m % 2 ? WOMEN : LAMP, 5, 1 - ramp(q, 0.93, 1), now); } }); S.cedarHouse(316, 236, 1, now, { lit: 1 }); const x = lerp(240, 316, t), y = lerp(200, 254, t); dav(x, y, 13, now, { crown: 1 }); for (let n = 0; n < 5; n++) { const u = [274, 290, 344, 360, 374][n]; haze(u, 254, 22, 20, k); one(u, 256 - (n % 2) * 7, n % 2 ? WOMEN : HEIR, n % 2 ? 7.5 : 5.6, 1, now); } haze(316, 246, 90, 50, 0.9 * k);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
