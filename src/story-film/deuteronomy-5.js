// 《申命记》第 5 章故事版的画面：十条诫命，一条一幕，每条一样看得懂的东西：
// 一灯不分给别的神龛、裂成两半的木牛、倒出灰的罐子、卸下来的轭、端给父母的一碗饭、放下的刀、放下的门帘、牵回去的羊、盖住人的黑话、收回来的眼光。
// 摩西 金加一根杖，长老 稍大加一圈，以色列人 蓝白，说假话和起了坏念头的 暗红。上帝没有样子，只有云、火和从上面来的光。
// 布景从 deuteronomy-1.js 的 moab(K) 来，西奈山和《出埃及记》同一座。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CORE, MUD, SAND, STRAW, WOOD, moab } from './deuteronomy-1.js';
import { lawProps } from './exodus-20.js';

const RND = (() => { const r = seeded(5505); return Array.from({ length: 1200 }, () => r()); })();
const RED = '226,92,84', ASH = '120,112,132', WARM = '255,226,158';

export const BEATS = [
  { at: '摩西把全体以色列人召集来', set: 'call', dur: 7, p: {} },
  { at: '他说，上帝在何烈山和我们立了约', set: 'alive', dur: 7.5, p: {} },
  { at: '摩西就站在中间', set: 'between', dur: 7.5, p: {} },
  { at: '十条诫命的开头是', set: 'egypt', dur: 7.5, p: {} },
  { at: '除我以外，你不可有别的神', set: 'only', dur: 7.5, p: {} },
  { at: '不可替自己雕刻什么像', set: 'carve', dur: 7.5, p: {} },
  { at: '恨上帝的，他向子孙追究', set: 'gens', dur: 8, p: {} },
  { at: '不可随便用上帝的名字', set: 'name', dur: 7.5, p: {} },
  { at: '六天做工，第七天谁都歇下', set: 'rest', dur: 8, p: {} },
  { at: '是上帝用有力的手把你从那里领出来的', set: 'slave', dur: 7.5, p: {} },
  { at: '要尊敬你的父亲和母亲', set: 'parents', dur: 7.5, p: {} },
  { at: '你不可杀人', set: 'knife', dur: 7, p: {} },
  { at: '你不可通奸', set: 'curtain', dur: 7, p: {} },
  { at: '你不可偷', set: 'sheep', dur: 8, p: {} },
  { at: '你不可作假证害你的同伴', set: 'witness', dur: 7.5, p: {} },
  { at: '不可贪恋别人的妻子', set: 'covet', dur: 8, p: {} },
  { at: '这些话是上帝大声说的', set: 'written', dur: 7, p: {} },
  { at: '山上烧着火，黑暗里出来声音', set: 'heads', dur: 7.5, p: {} },
  { at: '你自己近前去', set: 'near', dur: 7.5, p: {} },
  { at: '但愿他们常有这样的心', set: 'wish', dur: 7.5, p: {} },
  { at: '叫摩西留在山上', set: 'tents', dur: 7.5, p: {} },
  { at: '要照着去走这条路', set: 'road', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, moon, path, seg, sky } = K;
  const M = moab(K), S = lawProps(K), { J, X, curve, day, earth, elder, fade, glow, gone, haze, longTent, mass, moses, one, prints, quad, shape, sinai, slab, sun } = M;
  const home = X.home, dark = (c = '#17162a') => { g.fillStyle = c; g.fillRect(L - 300, -400, R - L + 600, 1100); };
  const wall = (y) => { dark(); for (let r = 0; r < 24; r++) for (let q = L + (r % 2) * 16; q < R; q += 32) if (RND[(r * 31 + Math.round(q + 420)) % 1000] < 0.34) seg(q, y - 8 - r * 11, q + 26, y - 8 - r * 11, MUD, 0.24, 0.9); g.fillStyle = '#2f2735'; g.fillRect(L - 300, y, R - L + 600, 800); seg(L, y, R, y, SAND, 0.7, 1.3); };

  return {
    call({ s, now }) {
      // 各处帐篷里的光都走过来，聚到摩西面前
      const k = ramp(s, 0.2, 6); M.plains(now, { k: 0.3, tents: 0 }); for (const [x, y, z] of [[-200, 176, 0.8], [-90, 172, 0.75], [30, 170, 0.75], [330, 170, 0.75], [450, 172, 0.75], [560, 176, 0.8]]) longTent(x, y, z, 0.7); glow(200, 184, lerp(60, 180, k), 0.5, GOLD); moses(200, 184, 2.2); for (let n = 0; n < 7; n++) X.words(200, 192, 50 + n * 50, 226, now, GOLD, 0.9, 6, 8); const T = [-200, -90, 30, 330, 450, 560]; for (let n = 0; n < 100; n++) { const t = ramp(k * 1.3 - RND[n] * 0.3, 0, 1), x1 = 20 + RND[n + 100] * 360, y1 = 216 + RND[n + 200] * 48; one(lerp(T[n % 6] + (RND[n + 300] - 0.5) * 40, x1, t), lerp(184 + RND[n + 400] * 10, y1, t), LAMP, lerp(3.4, 4.6, t), 1, now); }
    },
    alive({ s, now }) {
      // 后面一排灯是祖先，已经是空圈；从山上来的光越过他们，落在眼前活着的人身上
      const k = ramp(s, 0.6, 5.6); sky(0.9); X.far(130, 0.6); sinai(200, 134, 130, 84, now, { cloud: 0.7, fire: 0.8 }); earth(136, '#2c2636', SAND, 0.5); for (let n = 0; n < 34; n++) gone(L + 30 + n * 37, 160 + RND[n] * 14, 5, 0.9); for (let n = 0; n < 26; n++) { const t = (now * 0.2 + RND[n]) % 1, x1 = 20 + RND[n + 30] * 360; ell(lerp(200, x1, t), lerp(66, 226, t), 2.4, 2.4); fill(`rgba(${CORE},${k * Math.sin(Math.PI * t)})`); } haze(200, 230, 300, 50, 0.8 * k); for (let n = 0; n < 80; n++) { const x = L + 20 + RND[n + 60] * (R - L - 40), y = 200 + RND[n + 160] * 62, q = ramp(k * 1.4 - Math.abs(x - 200) / 700, 0, 0.5); one(x, y, q > 0.5 ? WARM : LAMP, lerp(4, 5.4, q), lerp(0.7, 1, q), now); } moses(200, 204, 1.8);
    },
    between({ s, now }) {
      // 山在上，百姓在下；摩西站在中间，火里的话先到他这里，再分给每个人
      const k = ramp(s, 0.4, 3.4), b = ramp(s, 2.6, 5); sky(0.7); X.far(150, 0.5); sinai(200, 150, 220, 120, now, { cloud: 0.6, fire: 1, smoke: 0.5, shake: 0.6 }); earth(152, '#2c2230', SAND, 0.6); X.words(200, 50, 200, 176, now, CORE, k, 18, 18); for (let n = 0; n < 9; n++) X.words(200, 186, 20 + n * 45, 236, now, GOLD, b, 6, 8); glow(200, 184, 80, 0.6, GOLD); moses(200, 184, 2.4); for (let n = 0; n < 90; n++) { const x = L + 20 + RND[n] * (R - L - 40), y = lerp(214, 232, k) + RND[n + 100] * 32, q = ramp(b * 1.4 - RND[n + 200] * 0.4, 0, 0.6); one(x + Math.sin(now * 17 + n) * (1 - q), y, q > 0.5 ? WARM : LAMP, 4.4, 1, now); }
    },
    egypt({ s, now }) {
      // 埃及的塔门开着，一长队光从门里出来，走进右边的天亮里
      const k = ramp(s, 0, 7); sky(0.5); K.dawn(0.6); X.far(170, 0.8); earth(174, '#33293a', SAND, 0.6); glow(40, 150, 170, 0.4, RED); X.pylon(50, 188, 0.95, 1); X.stack(-150, 210, 6, 5); haze(360, 130, 200, 100, 1.1 * k); const Q = curve([50, 186], [70, 240], [180, 240], [lerp(130, 336, k), 220]); for (let n = 0; n < 80; n++) { const t = (n + RND[n]) / 80; if (t > k * 1.7 + 0.2) continue; const [x, y] = Q(1 - t); one(x, y + (RND[n + 80] - 0.5) * 24 * (1.1 - t), LAMP, lerp(4.8, 2.6, t), 1, now); } moses(lerp(140, 346, k), 216, 1.7);
    },
    only({ s, now }) {
      // 墙上几个神龛，前面各有一盏灯；灯一盏盏熄了，只有中间桌上这一盏越来越亮，光从上面下来
      const k = ramp(s, 0.6, 4.8); wall(190); [[34, 1], [106, 2], [294, 3], [366, 4], [-60, 5], [-140, 6], [460, 7], [540, 8]].forEach(([x, i], n) => { const a = 1 - ramp(k, n * 0.1, n * 0.1 + 0.22); X.box(x - 25, 74, 50, 54, '#0f0e1d', MUD, 0.9, 1.4); X.box(x - 30, 67, 60, 8, '#5a4436', MUD, 1, 1.2); J.stele(x, 126, 0.86, i); X.box(x - 28, 128, 56, 6, '#4a3a42', SAND, 0.8, 1); if (a > 0.02) X.lamp(x, 146, 0.8, now, a); else { shape([[x - 8, 144], [x - 6, 150, x, 150], [x + 7, 149, x + 9, 144]]); g.closePath(); fill('#4a3a34'); ink(SAND, 0.6, 1); } X.box(x - 14, 151, 28, 4, '#4a3a42', SAND, 0.6, 0.9); }); J.above(200, 0.4 + 0.7 * k, now); glow(200, 176, lerp(60, 200, k), lerp(0.5, 0.9, k), WARM); X.box(166, 196, 68, 8, '#6a4e34', WOOD, 1, 1.4); seg(174, 204, 170, 238, WOOD, 1, 3); seg(226, 204, 230, 238, WOOD, 1, 3); X.lamp(196, 186, lerp(1.7, 2.3, k), now, 1); one(120, 240, LAMP, 8, 1, now); one(280, 240, LAMP, 8, 1, now);
    },
    carve({ s, now }) {
      // 一头木牛快要雕好了；凿子停下来放到地上，木牛裂成两半，一半倒进柴堆里
      const k = ramp(s, 2.4, 5.4), hit = Math.abs(Math.sin(s * 5)) * (1 - ramp(s, 1.8, 2.4)); sky(0.9); S.land(160); glow(200, 190, 170, 0.45 * k, GOLD); longTent(-120, 206, 1.4, 0.7); longTent(520, 206, 1.4, 0.7); for (let n = 0; n < 6; n++) { const y = 246 - Math.floor(n / 3) * 11, x = 250 + (n % 3) * 34 + Math.floor(n / 3) * 16; X.box(x, y - 9, 54, 10, '#5c4028', WOOD, 1, 1.2); ell(x, y - 4, 3.6, 5.4); fill('#8a6238'); ink(STRAW, 1, 1); } X.box(128, lerp(232, 238, k), 110, 12, '#5a5672', PALE, 0.9, 1.2); for (const e of [-1, 1]) at(lerp(182, e < 0 ? 160 : 292, k), lerp(232, e < 0 ? 238 : 226, k), e * lerp(0, e < 0 ? 0.35 : 0.5, k), () => { g.scale(1.9, 1.9); g.save(); path([[e * 70, -70], [2, -70], [-3 * k, -48], [3 * k, -34], [-2 * k, -18], [2, 6], [e * 70, 6]]); g.closePath(); g.clip(); shape([[-34, 0], [-36, -26, -30, -38], [-10, -46, 14, -42], [22, -54, 36, -50], [46, -44, 44, -34], [34, -28, 26, -26], [24, -10, 24, 0], [14, 0], [12, -18, -18, -18], [-22, -8, -22, 0]]); g.closePath(); fill('#8a6238'); ink('255,226,170', 1, 1); path([[24, -50], [20, -62], [28, -58]]); ink('255,226,170', 1, 1.4); for (let n = 0; n < 5; n++) { shape([[-32, -34 + n * 3.6], [-10, -40 + n * 4, 24, -36 + n * 3]]); ink(WOOD, 0.6, 0.7); } ell(36, -44, 0.9, 0.9); fill('#2a1a16'); g.restore(); }); for (let n = 0; n < 20; n++) { ell(150 + RND[n] * 80, 246 + RND[n + 30] * 10, 4, 1.6, RND[n + 60] * 3); ink(STRAW, 0.8, 1.2); } at(lerp(156, 78, k) - hit * 3, lerp(176, 244, k), lerp(-0.2, 0.06, k), () => quad([[-26, -3], [8, -3], [26, -1], [26, 1.6], [8, 3], [-26, 3]], '#b98650', '255,226,170', 1, 1.2)); at(lerp(116, 70, k) - hit * 14, lerp(176, 258, k), lerp(-0.2, -0.05, k), () => { quad([[14, -9], [36, -9], [36, 9], [14, 9]], '#7a5636', WOOD, 1, 1.4); quad([[-24, -3], [14, -3], [14, 3], [-24, 3]], '#7a5636', WOOD, 1, 1.2); }); one(lerp(86, 214, k), lerp(200, 262, k), LAMP, 8, 1, now);
    },
    gens({ s, now }) {
      // 左边四代人，暗红只到第四代就停；右边一层层的人一直铺到天边，全都亮起暖光
      const a = ramp(s, 0.2, 2.4), b = ramp(s, 2, 7.2); sky(1); X.far(126, 0.6); earth(130, '#1f1d33', SAND, 0.5); [[40, 240, 8.4], [62, 212, 7.4], [80, 190, 6.4], [95, 172, 5.6], [108, 158, 4.8], [119, 147, 4]].forEach(([x, y, r], n) => { const h = n < 4 ? ramp(a * 4, n * 0.8, n * 0.8 + 1) : 0; for (const e of [0, 1]) { one(x + e * r * 2.5, y + e, h > 0.5 ? RED : LAMP, r * 0.9, h > 0.5 ? lerp(0.9, 0.7, h) : 1, now); } }); haze(330, 190, 240, 90, 0.9 * b); for (let n = 0; n < 420; n++) { const v = RND[n] ** 1.7, y = lerp(134, 262, v), x = 182 + (RND[(n + 500) % 1200] ** 0.9) * (R - 182), h = ramp(b * 1.35 - (1 - v) * 0.9, 0, 0.35); light(x, y, lerp(1.1, 5, v), h > 0.5 ? WARM : '110,126,170', 0.5 + 0.5 * h); }
    },
    name({ s, now }) {
      // 一个人指着上面起誓，说罐子里是满的；罐子一倒，流出来的只有灰，他的话也变成灰落下来
      const k = ramp(s, 1.8, 4.6), a = ramp(s, 0, 1); sky(0.9); S.land(158); glow(96, -10, 170, 0.8, CORE); X.words(96, 204, 96, 0, now, GOLD, a * (1 - k), 14, 12); for (let n = 0; n < 40; n++) { const u = RND[n + 400] * 2 - 1, h = 1 - ramp(k, 0, 0.3); ell(220 + u * 15, 150 - RND[n + 440] * 15 * (1 - Math.abs(u)), 3.4, 2); fill(`rgba(246,206,112,${ramp(s, 0.2, 1.2) * h})`); } glow(220, 146, 50, 0.7 * a * (1 - ramp(k, 0, 0.3)), GOLD); const T = lerp(0, 1.9, k); at(220, 214, 0, () => { at(0, -20, T, () => X.pot(0, 26, 62)); }); if (k > 0.35) { const q = ramp(k, 0.35, 1); for (let n = 0; n < 40; n++) { const t = (now * 0.7 + RND[n]) % 1; ell(262 + RND[n + 40] * 14 + t * 6, lerp(206, 246, t), 2.4, 1.7); fill(`rgba(${ASH},${0.9 * q * (1 - ramp(s, 5.6, 6.8))})`); } for (let n = 0; n < 70; n++) { const u = RND[n + 80] * 2 - 1; ell(276 + u * 42 * q, 250 - RND[n + 150] * 12 * q * (1 - Math.abs(u)), 4, 2.2); fill(`rgba(${n % 2 ? ASH : '150,142,160'},${q})`); } } for (let n = 0; n < 26; n++) { const t = ramp(k * 1.4 - RND[n + 200] * 0.4, 0, 1); if (k > 0.02) { ell(96 + (RND[n + 230] - 0.5) * 70, lerp(40 + RND[n + 260] * 120, 246 + RND[n + 290] * 8, t * t), 3, 1.8); fill(`rgba(${ASH},${0.95 * ramp(k, 0, 0.2)})`); } } one(96, 218, LAMP, 10, lerp(1, 0.4, k), now); for (const [x, y] of [[334, 214], [356, 226]]) one(x, y, LAMP, 8, 1, now);
    },
    rest({ s, now }) {
      // 太阳走六回，牛一直拉犁；第七回，轭卸下来放在地上，牛、驴、主人和仆人、外人围着坐下
      const d = cl(s / 7.4) * 7, w = 1 - ramp(d, 5.6, 6.4), n0 = Math.min(6, Math.floor(d)); day(0.6); X.far(142, 0.7); for (let n = 0; n <= n0; n++) { const x = 32 + n * 56, y = 88 - Math.sin(((n + 0.5) / 7) * Math.PI) * 48, a = n < n0 ? 1 : ramp(d - n, 0, 0.5); if (n < 6) { ell(x, y, 7, 7); fill(`rgba(240,206,130,${0.85 * a})`); ink(GOLD, a, 1.2); } else sun(x - 6, y + 6, 16, now, a); } earth(146, '#4a3a3c', SAND, 0.6); for (let n = 0; n < 6; n++) { g.beginPath(); for (let x = L; x <= 200; x += 14) g.lineTo(x, 190 + n * 9 + Math.sin(x * 0.03 + n) * 1.6); ink('30,22,28', 0.7, 2.2); } glow(296, 196, 150, 0.6 * (1 - w), GOLD); longTent(320, 192, 1.2, lerp(0.35, 0.95, 1 - w)); const x = lerp(20, 104, cl(d / 5.6)); X.ox(x, 224, 0.92, w > 0.02 ? s * 6 : 0); if (w > 0.5) { path([[x - 34, 202], [x - 70, 218], [x - 84, 230]]); ink(WOOD, 1, 3); seg(x - 70, 218, x - 88, 200, WOOD, 1, 2.6); } const yx = lerp(x + 16, 130, 1 - w), yy = lerp(186, 250, (1 - w) ** 2); at(yx, yy, 0, () => { shape([[-34, 2], [-20, -7, -10, -1], [0, 3, 10, -1], [20, -7, 34, 2], [20, 0, 10, 5], [0, 8, -10, 5], [-20, 0, -34, 2]]); g.closePath(); fill('#8a6238'); ink('255,226,170', 1, 1.5); for (const e of [-25, -11, 11, 25]) seg(e, 0, e, 14, STRAW, 1, 2); }); X.donkey(lerp(210 + Math.sin(s * 1.3) * 24, 236, 1 - w), 218, 0.66, w > 0.02 ? s * 6 : 0, w > 0.5 ? 1 : 0); [[286, 220, LAMP], [312, 230, LAMP], [340, 222, LAMP], [362, 232, '188,204,120'], [262, 234, '236,150,116'], [300, 246, LAMP]].forEach(([x1, y1, c], n) => { const bx = 220 + ((s * 26 + n * 44) % 170), by = 214 + (n % 3) * 13; one(lerp(x1, bx, w), lerp(y1, by - Math.abs(Math.sin(s * 6 + n)) * 2, w), c, 5.4, 1, now); if (w > 0.4) X.basket(bx, by - 6, 0.6, '#c08a4c'); });
    },
    slave({ s, now }) {
      // 埃及的砖场，弯弯的一长列人搬砖，没有停的时候；光从上面伸下来，他们一个个亮起来，离开砖堆
      const k = ramp(s, 2.8, 6.6); J.day(0.3); glow(60, 130, 220, 0.35 * (1 - k), RED); X.far(160, 0.5); earth(162, '#3a2c30', SAND, 0.6); X.pylon(-120, 176, 0.8); X.pyramid(520, 164, 0.7); X.stack(28, 214, 7, 7, 17, 8); X.stack(170, 206, 4, 4, 15, 7); X.mudpit(70, 246, 50, 10, now); J.above(250, 1.1 * k, now); for (let n = 0; n < 44; n++) { const t = (s * 0.05 + n / 44) % 1, a0 = Math.PI * 2 * t, x0 = 200 + Math.cos(a0) * 170, y0 = 226 + Math.sin(a0) * 24, q = ramp(k * 1.4 - RND[n] * 0.4, 0, 1), x = lerp(x0, 260 + RND[n + 50] * 200, q), y = lerp(y0, 196 + RND[n + 100] * 62, q); one(x, y, q > 0.5 ? WARM : LAMP, lerp(3.8, 5, q), lerp(0.6, 1, q), now); if (q < 0.3 && n % 2) X.box(x - 5, y - 13, 10, 5.6, '#8a5a40', SAND, 1, 0.9); }
    },
    parents({ s, now }) {
      // 年老的父母坐在屋前；儿女端着一碗热的、几张饼走过来，屋前暖起来，旁边的树长大了
      const k = ramp(s, 0, 3.8), t = ramp(s, 1.4, 6.4); sky(0.4); K.dawn(0.7); S.land(156, '#40343d'); S.tree(350, 212, lerp(0.4, 1.3, t), now, lerp(0.4, 1, t)); home(84, 206, 1.3, { lit: 1, stair: 0 }); home(-150, 200, 1, { lit: 0.8 }); home(530, 202, 1.1, { lit: 0.8 }); glow(110, 226, 100, 0.6 * k, GOLD); elder(58, 232, 1, 8.4); elder(102, 236, 1, 8); const x = lerp(320, 186, k); prints((q) => [lerp(340, x + 14, q), 256], 1, LAMP, 1.1, 0.08); one(x + 6, 226, LAMP, 8, 1, now); X.bowl(x - 24, 246, 0.6, 1); for (let n = 0; n < 6; n++) { const q = (now * 0.3 + n / 6) % 1; ell(x - 24 + Math.sin(q * 6 + n) * 4, 232 - q * 26, 3 + q * 4, 3 + q * 3); fill(`rgba(230,226,240,${0.3 * Math.sin(Math.PI * q)})`); } for (let n = 0; n < 3; n++) J.loaf(x - 56 + n * 8, 250 - (n % 2) * 5, 9);
    },
    knife({ s, now }) {
      // 两点光隔着一把刀；刀低下来，搁到地上，两边的光都稳稳地亮
      const k = ramp(s, 1.4, 4.6), j = 1 - k; sky(0.9); S.land(156, '#26223a'); glow(200, 190, 200, 0.5 * k, GOLD); longTent(-110, 206, 1.4, 0.7); longTent(330, 196, 1.4, lerp(0.3, 0.9, k)); one(92, 214, lerp(0, 1, k) > 0.5 ? LAMP : RED, 11, 1, now); one(318 + Math.sin(now * 20) * 1.6 * j, 216, LAMP, 11, lerp(0.55, 1, k), now); at(lerp(190, 200, k), lerp(180, 246, k), lerp(-0.24, 0.05, k), () => { g.scale(-1, 1); shape([[-84, 0], [-62, -10, -34, -9], [-20, -8, -6, -7], [-6, 7], [-20, 8, -34, 9], [-62, 10, -84, 0]]); g.closePath(); fill('#d9c08a'); ink('255,244,214', 1, 1.8); seg(-76, 0, -8, 0, '255,240,206', 0.8, 1.1); shape([[-9, -7], [2, -5, 12, -5], [26, -6, 36, -8], [40, 0, 36, 8], [26, 6, 12, 5], [2, 5, -9, 7]]); g.closePath(); fill('#5a4030'); ink(WOOD, 1, 1.5); for (let u = -5; u < 32; u += 4.4) seg(u, -6, u + 2.4, 6, STRAW, 0.9, 1.5); });
    },
    curtain({ s, now }) {
      // 夜里一座小屋，两点光在门里；门帘放下来，外面那一点停了一下，转身走自己的路
      const k = ramp(s, 1.4, 4), q = ramp(s, 0.2, 2.4), b = ramp(s, 3.4, 6.6); sky(1); moon(56, 40, 1); X.far(166, 0.5); earth(168, '#26223a', SAND, 0.6); X.box(196, 100, 150, 122, '#3a3040', SAND, 1, 1.6); X.box(188, 92, 166, 10, '#4a3a42', SAND, 1, 1.4); for (let r = 0; r < 9; r++) for (let c = 0; c < 6; c++) if (RND[r * 6 + c + 300] < 0.5) seg(200 + c * 24 + (r % 2) * 8, 112 + r * 12, 216 + c * 24 + (r % 2) * 8, 112 + r * 12, MUD, 0.4, 1); X.box(230, 136, 82, 86, '#ffca78', WOOD, 1, 2); g.fillStyle = 'rgba(120,66,40,0.55)'; g.fillRect(231, 137, 80, 84); glow(271, 180, 90, 0.7, GOLD); one(262, 196, LAMP, 7.4, 1, now); one(280, 202, LAMP, 7.4, 1, now); const h = 82 * k; if (k > 0.02) { g.beginPath(); g.moveTo(232, 137); g.lineTo(310, 137); for (let n = 12; n >= 0; n--) g.lineTo(232 + n * 6.5, 137 + h + (n % 2) * 3); g.closePath(); fill('rgba(122,74,54,0.94)'); ink(SAND, 1, 1.4); for (let n = 1; n < 12; n++) seg(232 + n * 6.5, 139, 232 + n * 6.5 + Math.sin(now + n), 137 + h, n % 4 ? '70,40,36' : STRAW, 0.8, n % 4 ? 1.2 : 1.8); } glow(271, 232, 70, 0.6 * k, GOLD); const P = (t) => [lerp(-20, 150, t), 232], Q = (t) => [lerp(150, -10, t), 232 + t * 22]; prints((t) => [P(t)[0], 244], q, LAMP, 1.2, 0.08); prints((t) => [Q(t)[0], Q(t)[1] + 10], b * 0.8, LAMP, 1.2, 0.08); const [x, y] = b > 0 ? Q(b * 0.8) : P(q); one(x, y, LAMP, 8, 1, now);
    },
    sheep({ s, now }) {
      // 夜里邻人的羊圈少了一只：有人牵着羊走开；走到一半停住，又把羊牵了回去
      const a = ramp(s, 0.4, 2.8), b = ramp(s, 3.6, 6.8), t = a - b; sky(1); moon(350, 36, 1); X.far(156, 0.5); earth(158, '#26223a', SAND, 0.6); home(306, 200, 1.2, { lit: lerp(0.4, 1, b), stair: 0 }); glow(300, 210, 130, 0.5 * b, GOLD); for (const [x, y] of [[262, 238], [300, 246], [344, 240]]) J.sheep(x, y, 0.94, 0, 0); for (let n = 0; n < 16; n++) { const x = 226 + n * 11; J.boulder(x, 262, 0.5, n); } const x = lerp(224, 92, t), dir = b > 0 && b < 1 ? 1 : -1; at(x, 240, 0, () => { g.scale(b > 0 ? 1 : -1, 1); J.sheep(0, 0, 1, now * 5 * (t > 0.02 && t < 0.98 ? 1 : 0), 0); }); const hx = x + dir * 44; shape([[x + dir * 20, 222], [x + dir * 32, 232, hx, 214]]); ink(STRAW, 1, 1.8); one(hx, 212, b > 0.1 ? LAMP : RED, 8.4, 1, now); prints((q) => [lerp(214, 60, q), 254], a, LAMP, 1.1, 0.09);
    },
    witness({ s, now }) {
      // 城门口长老坐着听；一个人的黑话盖住同伴，同伴的光暗了；旁边另一点光说出实话，黑的一片片落下来
      const k = ramp(s, 0.2, 2.6), b = ramp(s, 3.4, 6.2); day(0.45); X.far(140, 0.6); earth(142, '#3a323c', SAND, 0.6); J.tell(200, 158, 0.9, now, { lit: 0.6, open: 1 }); quad([[120, 194], [280, 194], [296, 208], [104, 208]], '#5a4a3c', STRAW, 0.9, 1.2); for (let n = 0; n < 5; n++) elder(140 + n * 30, 184 + (n % 2) * 5, 1, 6.4); one(48, 232, RED, 9, 1, now); one(320, 228, LAMP, 12, lerp(lerp(1, 0.4, k), 1, b), now); one(200, 248, LAMP, 9, 1, now); X.words(62, 230, 306, 226, now, '30,22,34', k * (1 - b), 26, 16); for (let n = 0; n < 34; n++) { const a0 = RND[n] * 6.28, r = 4 + RND[n + 40] * 17, h = ramp(k * 1.5 - RND[n + 80] * 0.6, 0, 0.4), d = ramp(b * 1.5 - RND[n + 120] * 0.5, 0, 1), x = 320 + Math.cos(a0) * r + (RND[n + 160] - 0.5) * 30 * d, y = lerp(228 + Math.sin(a0) * r, 256 + RND[n + 200] * 5, d * d); ell(x, y, 6.4, 4, a0); fill(`rgba(34,26,38,${0.94 * h})`); ink(ASH, 0.6 * h, 0.8); } X.words(212, 246, 306, 232, now, GOLD, ramp(s, 3, 4), 12, 8); glow(320, 226, 70, 0.6 * b, GOLD);
    },
    covet({ s, now }) {
      // 左边一个人站在暗着的家门口，眼光伸到邻人的屋子、麦田、牛和驴；收回来以后，自己家的灯亮了
      const a = ramp(s, 0.1, 1.8), b = ramp(s, 3.6, 5.8), z = a * (1 - b); sky(0.9); K.dawn(0.2); S.land(150); home(58, 212, 1, { lit: lerp(0.1, 1, b), stair: 0 }); M.wheat(30, 250, 60, now, 0.7 + 0.3 * b); glow(60, 204, 110, 0.6 * b, GOLD); home(316, 194, 1.25, { lit: 1, stair: 0 }); one(304, 188, LAMP, 5.6, 1, now); one(328, 188, LAMP, 5.6, 1, now); M.wheat(262, 226, 90, now); X.ox(238, 258, 0.76, 0); X.donkey(356, 252, 0.74, 0, 0, -1); const x = lerp(126, 96, b), y = 224; for (const [u, v] of [[312, 150], [312, 180], [262, 212], [238, 230], [350, 226]]) if (z > 0.02) { for (let n = 0; n < 16; n++) { const t = (n / 16) * z; ell(lerp(x, u, t), lerp(y, v, t), 1.7, 1.7); fill(`rgba(${RED},${0.9 * z})`); } } one(x, y, b > 0.5 ? LAMP : RED, 9.4, 1, now);
    },
    written({ s, now }) {
      // 火光里两块石版写满了，从云里慢慢落到摩西面前
      const k = ramp(s, 0.4, 5.2); sky(0.7); haze(200, 0, 320, 110, 1.2); glow(200, 0, 160, 0.7, CORE); X.cloud(60, 26, 110, 38, now, 0.2, 1, 24, 10); X.cloud(340, 26, 110, 38, now, 0.2, 1, 24, 80); S.land(196); const y = lerp(54, 176, k); glow(200, y, 130, 0.6, CORE); slab(170, y, 1.15, { lit: 1 }); slab(230, y, 1.15, { lit: 1 }); moses(112, 224, 2.2); mass(250, 250, 270, 10, 60, { r: 4, seed: 30, now });
    },
    heads({ s, now }) {
      // 山上的火越来越大；十二个带圈的光离开后面的人群，跑到摩西跟前
      const k = ramp(s, 0.6, 5), f = ramp(s, 0, 4); sky(0.5); X.far(156, 0.5); sinai(290, 160, 200, 116, now, { cloud: 0.6, fire: lerp(0.6, 1, f), smoke: lerp(0.4, 1, f), bolts: 0.6, shake: 1 }); glow(290, 60, 260, 0.45 * f, '255,130,60'); earth(162, '#2c2230', SAND, 0.6); moses(236, 204, 2.3); for (let n = 0; n < 12; n++) { const t = ramp(k * 1.3 - RND[n] * 0.3, 0, 1); elder(lerp(-20 + RND[n + 20] * 100, 128 + (n % 6) * 15, t) + Math.sin(now * 16 + n) * 0.8, lerp(214 + RND[n + 40] * 40, 206 + Math.floor(n / 6) * 20 + (n % 2) * 4, t), 1, 5.6); } X.words(200, 216, 230, 208, now, LAMP, ramp(k, 0.7, 1), 7, 8); mass(20, 234, 90, 26, 60, { r: 4, seed: 200, now }); mass(-240, 234, 160, 26, 60, { r: 4, seed: 260, now });
    },
    near({ s, now }) {
      // 百姓停在下面，摩西一个人沿着山路往火里走
      const k = ramp(s, 0.3, 6.8); sky(0.6); X.far(196, 0.5); sinai(236, 200, 250, 168, now, { cloud: 0.7, fire: 0.9, smoke: 0.4 }); earth(202, '#2c2230', SAND, 0.6); const P = curve([120, 226], [170, 206], [150, 150], [222, 92]); prints((t) => { const [x, y] = P(t); return [x, y + 7]; }, k, CORE, 1.3, 0.05); const [x, y] = P(k); glow(x, y, 46, 0.7, GOLD); moses(x, y - 2, lerp(2, 1.5, k)); mass(90, 246, 250, 14, 80, { r: 4.2, seed: 300, now }); for (let n = 0; n < 6; n++) elder(70 + n * 17, 226 + (n % 2) * 5, 1, 5.2);
    },
    wish({ s, now }) {
      // 从上面看下去的一大片光，每一点都朝着上面亮起来；后面一排排小的是子孙，也亮了
      const k = ramp(s, 0.4, 6); sky(1); K.dawn(0.35 * k); J.above(200, 1.2, now); X.far(136, 0.6); earth(138, '#2a2838', SAND, 0.5); for (let r = 0; r < 7; r++) for (let n = 0; n < 34; n++) { const v = r / 6, y = lerp(256, 146, v) + (RND[r * 34 + n] - 0.5) * 10, x = L + 10 + (n + RND[r * 34 + n + 300]) * 36, q = ramp(k * 1.4 - v * 0.8, 0, 0.4); one(x, y, q > 0.4 ? WARM : LAMP, lerp(6, 2, v), lerp(0.55, 1, q), now); }
    },
    tents({ s, now }) {
      // 百姓往下走，回到一顶顶帐篷里，帐篷亮了；摩西一点光留在山上，云光就在他旁边
      const k = ramp(s, 0.2, 5.4); sky(0.9); X.far(150, 0.5); sinai(300, 156, 170, 112, now, { cloud: 0.6, fire: 0.6 }); earth(158, '#2c2636', SAND, 0.6); const T = [[36, 200, 0.95], [120, 194, 0.9], [204, 202, 0.95], [70, 244, 1.15], [172, 246, 1.15], [290, 244, 1.15], [-90, 206, 1], [-180, 244, 1.1], [470, 210, 1], [560, 244, 1.1]]; for (const [x, y, z] of T) longTent(x, y, z, 0.2 + 0.75 * k); for (let n = 0; n < 80; n++) { const [x1, y1] = T[n % 10], q = ramp(k * 1.3 - RND[n] * 0.3, 0, 1), x = lerp(200 + RND[n + 80] * 130, x1 + (RND[n + 160] - 0.5) * 34, q), y = lerp(166 + RND[n + 240] * 20, y1 - 3, q); one(x, y, LAMP, lerp(3.2, 4, q), 1 - 0.3 * q, now); } haze(312, 66, 80, 50, 0.8 * k); moses(282, 78, 1.8);
    },
    road({ s, now }) {
      // 一条路通到远处绿的山；左右都有岔开的小道，慢慢暗下去；队伍一直顺着中间走
      const k = ramp(s, 0.2, 6.8), b = ramp(s, 1.6, 5); J.day(0.45); K.dawn(0.4); haze(200, 118, 200, 60, 0.9); J.knoll(200, 86, 170, 126, { c: '#2f5a42' }); J.knoll(-20, 96, 200, 126, { c: '#2a4a3c' }); J.knoll(430, 96, 200, 126, { c: '#2a4a3c' }); earth(126, '#3a3438', SAND, 0.5); for (const e of [-1, 1]) for (const [y0, x1, y1] of [[236, 250, 176], [190, 190, 140]]) { shape([[200 + e * 8, y0], [200 + e * 46, y1 + 14, 200 + e * x1, y1]]); ink('170,140,110', 0.75 * (1 - b) + 0.1, 9 * (1 - 0.4 * b)); } shape([[128, 330], [146, 256, 178, 214], [196, 188, 186, 164], [184, 144, 197, 127], [204, 127], [200, 146, 212, 164], [230, 192, 222, 216], [230, 262, 270, 330]]); g.closePath(); fill(`rgba(222,184,120,${lerp(0.35, 0.65, b)})`); ink(GOLD, lerp(0.5, 1, b), 1.4); for (let n = 0; n < 64; n++) { const t = k * 1.3 - RND[n] * 1.1; const q = cl(t + 0.12); if (t < -0.12) continue; const y = lerp(262, 134, q), w = lerp(46, 4, q); one(199 + Math.sin((y - 127) * 0.045) * 3 + (RND[n + 80] * 2 - 1) * w * 0.7, y, LAMP, lerp(5, 1.6, q), 1, now); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
