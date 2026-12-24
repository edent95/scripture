// 《出埃及记》第 11 章故事版的画面：预告最后一场灾。
// 光的说法照第 1 章开头；法老的心照第 7 章开头的画法，包三层石头。上帝走过埃及，只是一团在街上移动的光，没有样子。
// 长子的死只用夜色、门、灯灭带过，不画人倒下；哭喊是从一间间屋顶往上散的短弧。以色列人这边灯都亮着，狗趴着不叫。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, FIRE, MUD, SAND, STRAW, WOOD } from './exodus-1.js';
import { BLOOD, BLOODLINE } from './exodus-7.js';
import { swarmProps } from './exodus-8.js';
import { locustProps } from './exodus-10.js';

const RND = (() => { const r = seeded(3301); return Array.from({ length: 1000 }, () => r()); })();
const EGY = '226,140,110', SILVER = '222,232,248';

export const BEATS = [
  { at: '我还要让一场灾祸临到法老和埃及', set: 'last', dur: 7, p: { on: 1 } },
  { at: '是要把你们一个不剩地从这里赶出去', set: 'expel', dur: 7.5, p: { on: 1 } },
  { at: '女人向女邻居要银器和金器', set: 'ask', dur: 7.5, p: { on: 1 } },
  { at: '极为了不起', set: 'great', dur: 7, p: { on: 1 } },
  { at: '大约半夜的时候', set: 'midnight', dur: 8, p: { on: 1 } },
  { at: '从坐在宝座上的法老的长子', set: 'palace', dur: 7, p: { on: 1 } },
  { at: '推磨的女奴的长子', set: 'mill', dur: 7, p: { on: 1 } },
  { at: '埃及全地要有大哭喊', set: 'cry', dur: 7.5, p: { on: 1 } },
  { at: '连狗也不会冲他们叫一声', set: 'dog', dur: 7, p: { on: 1 } },
  { at: '你这些臣仆都要下来见我', set: 'bow', dur: 7.5, p: { on: 1 } },
  { at: '怒气冲冲地离开法老', set: 'anger', dur: 7, p: { on: 1 } },
  { at: '让我的奇事在埃及地多起来', set: 'wonders', dur: 8, p: { on: 1 } },
  { at: '他还是不放以色列人离开', set: 'shut', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, dawn, ell, fill, ink, moon, path, seg, sky } = K;
  const P = locustProps(K), { fly } = swarmProps(K);
  const { bare, basket, bolt, boss, box, beast, column, curve, desert, earth, fade, far, foe, folk, frog, glow, hall, holy, home, house, king, lamp, light = K.light, lump, moses, murk, nile, one, pot, prints, pylon, quad, room, say, seated, shape, storm, swarm, throne, tongue } = P;
  const near = (x, half, m = 60) => Math.abs(x - 200) < half + m;
  /** 埃及的猎犬趴在地上，头抬着、嘴闭着：尖耳、细长的嘴、卷尾、皮项圈。头朝右，底在 (x, y) */
  const hound = (x, y, k, now) => K.at(x, y, 0, () => { g.scale(k, k); const c = '250,214,160', f = '#8a6238', n = Math.sin(now * 1.1) * 0.8; ell(4, 1, 56, 5); fill('rgba(8,10,22,0.4)'); g.beginPath(); g.moveTo(-40, -8); g.bezierCurveTo(-60, -10, -60, -30, -48, -29); g.bezierCurveTo(-40, -28, -44, -19, -50, -21); ink(c, 1, 3); shape([[12, -5], [40, -6, 58, -4], [62, -1, 57, 0], [10, 0]]); g.closePath(); fill(f); ink(c, 1, 1.3); shape([[-42, 0], [-48, -16, -34, -24], [-14, -29, 6, -29], [14, -34, 18, -46 + n], [30, -52 + n, 34, -42 + n], [32, -24, 30, -12], [28, -2, 16, 0], [-10, 1, -42, 0]]); g.closePath(); fill(f); ink(c, 1, 1.5); shape([[-14, -2], [-34, -4, -34, -14], [-32, -24, -18, -21], [-6, -14, -10, -3], [2, -3, 6, 0], [-8, 1, -14, -2]]); g.closePath(); fill('#7a5630'); ink(c, 0.9, 1.2); shape([[17, -45 + n], [16, -56 + n, 26, -58 + n], [36, -58 + n, 42, -52 + n], [54, -49 + n, 58, -46 + n], [59, -42 + n, 54, -42 + n], [42, -40 + n, 34, -40 + n], [22, -38 + n, 17, -45 + n]]); g.closePath(); fill('#9a7044'); ink(c, 1, 1.4); for (const e of [0, 8]) { path([[17 + e, -54 + n], [15 + e, -72 + n], [26 + e, -56 + n]]); g.closePath(); fill(f); ink(c, 1, 1.3); } ell(38, -51 + n, 1.5, 1.3); fill('#24161a'); ell(57, -45.6 + n, 2, 1.6); fill('#24161a'); seg(44, -43.4 + n, 54, -43.6 + n, '40,24,20', 0.9, 1); seg(18, -36, 33, -32, '206,96,70', 1, 3); });
  /** 门里的一户：泥砖屋，窗和门的亮度各自给 */
  const row = (S, now, lit) => S.forEach(([x, y, w, h], n) => { const a = lit(n, x); if (a > 0.05) glow(x + w / 2, y - h * 0.4, w, 0.45 * a, GOLD); house(x, y, w, h, a * 1.5); });
  const wail = (x, y, now, a, n0 = 0) => { if (a <= 0) return; for (let m = 0; m < 3; m++) { const t = (now * 0.3 + m / 3 + n0 * 0.17) % 1, Y = y - 8 - t * 52; for (const d of n0 % 2 ? [0] : [-1, 1]) { const X = x + d * (6 + t * 12); g.beginPath(); for (let q = 0; q <= 1.001; q += 0.2) g.lineTo(X + Math.sin(q * 5 + m + d) * 2.4 + d * q * 4, Y - q * 14); ink('246,170,150', a * Math.sin(Math.PI * t), 1.7); } } };
  /** 金银器：碗、项圈、瓶、镯 */
  const ware = (kind, x, y, k, c, a = 1) => fade(a, () => K.at(x, y, 0, () => { g.scale(k, k); const f = c === GOLD ? '#a87a2c' : '#7c88a6'; glow(0, -6, 24, 0.5, c); if (kind === 0) { shape([[-13, -11], [-11, 0, 0, 0], [11, 0, 13, -11]]); g.closePath(); fill(f); ink(c, 1, 1.4); ell(0, -11, 13, 3.4); fill('#2a2030'); ink(c, 1, 1.2); for (let n = -2; n <= 2; n++) seg(n * 4, -8, n * 2.4, -2, c, 0.7, 0.8); } else if (kind === 1) { for (const r of [13, 10, 7]) { g.beginPath(); g.arc(0, -12, r, 0.15, Math.PI - 0.15); ink(c, 1, 2.2); } for (let n = 0; n < 7; n++) { const t = 0.35 + (n / 6) * 2.44; ell(Math.cos(t) * 16, -12 + Math.sin(t) * 16, 1.7, 2.3); fill(`rgb(${c})`); } } else if (kind === 2) { shape([[-4, -26], [4, -26], [3, -20], [11, -14, 8, -6], [5, 0, 0, 0], [-5, 0, -8, -6], [-11, -14, -3, -20]]); g.closePath(); fill(f); ink(c, 1, 1.4); seg(-7, -11, 7, -11, c, 0.8, 1); seg(-7, -8.4, 7, -8.4, c, 0.8, 1); } else { ell(0, -5, 9, 5); ink(c, 1, 3); ell(3, -10, 8, 4.4); ink(c, 1, 2.4); } }));

  return {
    last({ s, now }) {
      // 夜里，上帝对摩西说话；远处王宫和城里灯还亮着，一片比夜更黑的影子正在宫顶上聚拢
      const k = ramp(s, 1, 6.4); sky(1); far(150, 0.8); earth(162, '#231f33'); pylon(112, 184, 0.98, 2); glow(112, 160, 40, 0.8 - 0.5 * k, GOLD); row([[-150, 184, 46, 32], [-80, 188, 46, 32], [-22, 184, 42, 30], [206, 184, 42, 30], [256, 188, 44, 32]], now, () => 0.9 - 0.75 * k); for (let n = 0; n < 24; n++) { const a = RND[n] * TAU, d = 40 + RND[n + 30] * 70, o = (1 - k) * 160; ell(112 + Math.cos(a) * (d + o) * 1.5, 26 + Math.sin(a) * (d * 0.35 + o * 0.4) + Math.sin(now * 0.5 + n) * 3, 40 + RND[n + 60] * 26, 18 + RND[n + 90] * 10); fill(`rgba(2,2,7,${0.45 * k})`); } holy(340, 214, 1.35, now); moses(262, 230, 2.1); say(322, 200, Math.PI + 0.12, now, FIRE, 1, 44, 14, 0.4); K.palm(420, 190, 54, 0.8);
    },
    expel({ s, now }) {
      // 塔门敞开，拿棍的人在后面催；以色列人连牲畜带包裹涌出去，走到一个也不剩
      const k = ramp(s, 0.2, 7); sky(0.9); dawn(0.25); desert(156, { n: 18 }); pylon(76, 192, 1.02, 2); for (let n = 0; n < 92; n++) { const u = cl(k * 1.7 - RND[n] * 0.7), x = lerp(60 + RND[n + 100] * 30, 216 + RND[n + 200] * 280 + u * 40, u), y = lerp(186, 196 + RND[n + 300] * 58, u); if (u <= 0) continue; folk(x, y, Math.min(1, u * 6), n % 4 ? 4 : 2.7); if (n % 6 === 0 && u > 0.2) K.bale(x + 2, y - 5, 12, 8, 0.9); } for (const [n, x, y, d0] of [['sheep', 250, 250, 0.2], ['ox', 330, 214, 0.1], ['sheep', 300, 262, 0.35], ['donkey', 230, 226, 0.3]]) { const u = cl(k * 1.4 - d0); if (u > 0.02) beast(n, lerp(70, x + 40, u), lerp(196, y, u), 0.66, 1, now * 4 + x, Math.min(1, u * 4)); } moses(lerp(140, 372, k), lerp(210, 222, k), 1.9); for (let n = 0; n < 6; n++) { const u = ramp(s, 3 + n * 0.25, 6.2 + n * 0.2); boss(lerp(60, 128 + (n % 3) * 18, u), lerp(188, 204 + n * 10, u), 1.35, now * 1.6, 1, 0.35, Math.min(1, u * 5)); }
    },
    ask({ s, now }) {
      // 傍晚两家门对门：以色列人走到埃及邻居门前，金碗、银瓶、项圈一件件递过来，摆在自己铺开的布上
      sky(0.8); dawn(0.35); far(156, 0.7); earth(166, '#33293a', SAND, 0.6); home(70, 206, 1.05, { stair: -1 }); home(334, 206, 1.05, { stair: 1, c: '#2f3448' }); K.palm(200, 178, 60, 0.85); const w = ramp(s, 0, 2); foe(120, 220, 1, 7.4); foe(134, 244, 1, 6.8); folk(lerp(300, 212, w), 212, 1, 7); folk(lerp(320, 236, w), 218, 1, 6.6); quad([[208, 238], [324, 238], [342, 272], [192, 272]], '#8c8474', '255,248,232', 1, 1.4); for (let n = 0; n < 24; n++) seg(193 + n * 6.4, 272, 192 + n * 6.5, 276, '255,248,232', 0.9, 1); [[0, GOLD], [2, SILVER], [1, GOLD], [0, SILVER], [2, GOLD], [3, SILVER]].forEach(([kind, c], n) => { const u = ramp(s, 1 + n * 0.8, 2.4 + n * 0.8), tx = 222 + (n % 3) * 42 + (n > 2 ? 6 : 0), ty = 251 + Math.floor(n / 3) * 17; if (u > 0) ware(kind, lerp(136, tx, u), lerp(222, ty, u) - Math.sin(Math.PI * u) * 40, 1.25, c, Math.min(1, u * 6)); });
    },
    great({ s, now }) {
      // 摩西走过宫前的广场：臣仆和百姓从两边围过来看他，他的光越来越大
      const k = ramp(s, 0.4, 5.6); sky(0.9); far(158, 0.7); earth(168, '#2a2636', SAND, 0.6); pylon(200, 188, 0.98, 2); K.palm(30, 186, 60, 0.85); K.palm(376, 186, 60, 0.85); K.palm(-90, 188, 60, 0.8); K.palm(490, 188, 60, 0.8); glow(200, 218, 60 + 120 * k, 0.4 + 0.4 * k, GOLD); for (let n = 0; n < 64; n++) { const e = n % 2 ? 1 : -1, y = 204 + RND[n + 70] * 56, x1 = 200 + e * (62 + RND[n] * 190), x = lerp(x1 + e * 160, x1, ramp(s, RND[n + 140] * 2, 3 + RND[n + 140] * 2)); if (n % 3) foe(x, y, 1, 4.4); else folk(x, y, 1, 4.4); } moses(200, lerp(194, 224, k), lerp(1.3, 3.1, k));
    },
    midnight({ s, now }) {
      // 半夜，月亮在正当空；一团光走进埃及，沿着两排房子中间的街一直走到最里面
      const k = ramp(s, 0.6, 7.4); sky(1); moon(200, lerp(58, 30, k), 1, 0); far(128, 0.8); earth(136, '#1c1a2e', PALE, 0.4); pylon(200, 146, 0.4); const Z = [0.42, 0.58, 0.8, 1.1, 1.5]; quad([[186, 146], [214, 146], [330, 330], [70, 330]], '#2a2740', PALE, 0.35, 1); const gy = lerp(262, 152, k), gz = lerp(1.5, 0.42, k); Z.forEach((z, n) => { const y = 146 + n * 8 + z * z * 34, a = cl(1.2 - Math.abs(y - gy) / 60); for (const e of [-1, 1]) { const w = 56 * z, x = 200 + e * (28 + z * 44) - (e < 0 ? w : 0); house(x, y, w, 42 * z, 0.25 + 0.2 * a); if (n < 3) house(x + e * w * 1.2, y - 3, w, 38 * z, 0.25); if (a > 0) { g.save(); g.globalCompositeOperation = 'lighter'; glow(x + (e < 0 ? w : 0), y - 16 * z, 50 * z, 0.5 * a, CORE); g.restore(); } } }); glow(200, gy - 14 * gz, 110 * gz, 0.6, GOLD); glow(200, gy - 14 * gz, 44 * gz, 0.95, CORE); 
    },
    palace({ s, now }) {
      // 王宫里：宝座旁边一间小卧房，床头一盏灯；门外的夜伸进来，灯灭了
      const k = ramp(s, 2.2, 4.6), d = ramp(s, 0.6, 2.6); g.fillStyle = '#10152c'; g.fillRect(L - 300, -400, R - L + 600, 1100); glow(270, 150, 200, 0.4 * (1 - k), GOLD); g.fillStyle = '#25223a'; g.fillRect(L - 300, 210, R - L + 600, 500); seg(L, 210, R, 210, GOLD, 0.7, 1.2); for (let n = 1; n < 6; n++) seg(L, 210 + n * n * 3.4, R, 210 + n * n * 3.4, GOLD, 0.18, 0.7); for (const x of [-160, -60, 176, 390, 490, 590]) column(x, 214, 178, 26); box(L - 300, 16, R - L + 600, 18, '#33385c', GOLD, 0.95, 1.3); for (let x = L; x < R; x += 9) seg(x, 18, x, 32, Math.round((x - L) / 9) % 3 ? GOLD : '110,190,190', 0.5, 1.6); throne(94, 214, 1.5);
      P.bed(286, 222, 0.78); box(216, 158, 5, 56, '#6a4a30', WOOD, 1, 1); box(206, 154, 26, 5, '#6a4a30', WOOD, 1, 1.1); if (k < 0.98) lamp(218, 148, 1.2, now, 1 - k); else { lamp(218, 148, 1.2, now, 0); } if (k > 0.5) for (let n = 0; n < 2; n++) { g.beginPath(); for (let q = 0; q <= 40; q += 4) g.lineTo(227 + Math.sin(q * 0.16 + now + n * 2) * (2 + q * 0.12), 138 - q); ink('170,170,190', 0.5 * (k - 0.5) * 2, 1.3); } fade(1 - 0.75 * k, () => K.light(284, 174, 5, '226,104,80', 1)); fade(d, () => { const q = g.createLinearGradient(400, 0, 120, 0); q.addColorStop(0, 'rgba(4,5,14,0.8)'); q.addColorStop(0.5, `rgba(4,5,14,${0.42 * k})`); q.addColorStop(1, `rgba(4,5,14,${0.25 * k})`); g.fillStyle = q; g.fillRect(L - 300, -400, R - L + 600, 1100); });
    },
    mill({ s, now }) {
      // 女奴的小屋：一扇石磨（泥砖台上一块斜的石板，拿一块小石头在上面来回推），一撮麦子，一盏小灯；门开着，灯也灭了
      const k = ramp(s, 2.6, 5); room(now, { door: 1, warm: 1 - k }); const g0 = [128, 224]; const r = s < 2.6 ? Math.sin(s * 3.4) * 20 : 10; P.stack(76, 246, 6, 3, 16, 8); quad([[70, 206], [178, 220], [178, 230], [70, 222]], '#6e4c44', SAND, 1, 1.6); quad([[70, 206], [84, 199], [190, 213], [178, 220]], '#8c6458', SAND, 1, 1.4); for (let n = 0; n < 46; n++) { const u = RND[n], x = 88 + u * 84; ell(x, 204 + u * 11.5 + RND[n + 60] * 4, 2, 1.3, RND[n] * 3); fill(u > 0.62 ? 'rgba(240,228,200,0.95)' : `rgb(${STRAW})`); } K.at(g0[0] + r, g0[1] - 20 + r * 0.13, 0.13, () => { shape([[-9, 3], [-12, -9, 0, -10], [12, -9, 9, 3]]); g.closePath(); fill('#a57a6a'); ink('250,222,190', 1, 1.5); for (const [u, v] of [[-4, -4], [2, -6], [4, -1], [-1, 0]]) { ell(u, v, 0.9, 0.9); fill('#5a3a34'); } }); { ell(192, 238, 22, 6); fill('#74503e'); ink(SAND, 1, 1.3); shape([[173, 237], [186, 222, 193, 221], [202, 223, 211, 237], [192, 243, 173, 237]]); g.closePath(); fill('#e2d6b8'); ink('255,248,228', 1, 1.1); } for (let n = 0; n < 7; n++) { const x = 30 + n * 4; seg(x, 226, 22 + n * 7, 196 + Math.abs(n - 3) * 2, STRAW, 1, 1.2); for (let m = 0; m < 4; m++) { ell(22 + n * 7 + (m % 2 ? 1.6 : -1.6), 197 + Math.abs(n - 3) * 2 + m * 3, 1.4, 2.2); fill(`rgb(${STRAW})`); } } foe(g0[0] - 26 + r, g0[1] - 40 + r * 0.13, 1 - 0.4 * k, 6.6); basket(38, 252, 1.5, '#a8883c');
      quad([[226, 236], [300, 236], [310, 250], [220, 250]], '#6a5a38', STRAW, 1, 1.2); for (let n = 0; n < 9; n++) seg(230 + n * 8, 237, 226 + n * 9.6, 249, STRAW, 0.6, 0.8); fade(1 - 0.75 * k, () => K.light(266, 236, 4.6, '226,104,80', 1)); box(228, 150, 40, 5, '#5a4030', WOOD, 1, 1.1); lamp(248, 144, 1.1, now, 1 - k); if (k > 0.5) { g.beginPath(); for (let q = 0; q <= 36; q += 4) g.lineTo(256 + Math.sin(q * 0.16 + now) * (2 + q * 0.12), 134 - q); ink('170,170,190', k - 0.5, 1.3); } g.fillStyle = `rgba(4,5,14,${0.5 * k})`; g.fillRect(L - 300, -400, R - L + 600, 1100); fade(k, () => { quad([[319, 208], [361, 208], [300, 300], [210, 300]], 'rgba(150,176,226,0.16)'); });
    },
    cry({ s, now, half }) {
      // 从高处看全城：一家家的灯跳起来，哭声从一间间屋顶往上散，直到满城都是
      const S = []; for (let r = 0; r < 4; r++) for (let n = 0; n < 15; n++) { const z = 0.6 + r * 0.2; S.push([200 + (n - 7) * 62 * z + (r % 2) * 26, 158 + r * 27 + (n % 2) * 4, 42 * z, 30 * z, RND[n + r * 15]]); } sky(1); moon(326, 44, 1, 0); far(128, 0.8); earth(134, '#1c1a2e', PALE, 0.4); pylon(150, 150, 0.62); wail(150, 60, now, ramp(s, 0.4, 1.4)); for (const [n, [x, y, w, h, t]] of S.entries()) { if (!near(x, half)) continue; const d = Math.hypot((x - 150) / 520, (y - 150) / 200), u = ramp(s, 0.6 + d * 4.4 + t * 0.6, 1.4 + d * 4.4 + t * 0.6); if (u > 0) glow(x + w / 2, y - h * 0.4, w * 0.9, 0.5 * u, '226,104,80'); house(x, y, w, h, 0.08 + 0.5 * u); wail(x + w / 2, y - h, now, u, n); }
    },
    dog({ s, now }) {
      // 歌珊的夜里：一只猎犬趴在门口；一家人带着羊从它面前走过去，它闭着嘴，一声不叫
      const k = s / 7; sky(1); moon(86, 46, 1, 0); far(150, 0.8); earth(162, '#25403c', PALE, 0.5); row([[-150, 184, 54, 38], [-76, 188, 50, 36], [212, 182, 48, 34], [430, 186, 54, 38], [510, 182, 50, 36]], now, () => 0.9); home(110, 204, 1.12, { stair: -1 }); glow(110, 190, 90, 0.5, GOLD); home(340, 200, 0.95, { stair: 1 }); glow(340, 184, 80, 0.45, GOLD); K.palm(236, 188, 62, 0.95); const X = lerp(-20, 350, k); for (const [d, y, r] of [[0, 208, 6.4], [-24, 212, 6], [-46, 214, 3.8], [-60, 210, 3.4]]) folk(X + d, y, 1, r); beast('sheep', X - 96, 220, 0.64, 1, now * 4); beast('sheep', X - 138, 216, 0.62, 1, now * 4 + 2); hound(124, 268, 1, now);
    },
    bow({ s, now }) {
      // 法老的臣仆从宫前台阶上下来，一个个低到地上，围在摩西面前
      const k = (n) => ramp(s, 0.3 + n * 0.32, 2.8 + n * 0.32); sky(1); far(150, 0.7); earth(196, '#2a2636', SAND, 0.6); pylon(116, 130, 0.86, 2); glow(116, 90, 60, 0.45, '226,104,80'); g.fillStyle = '#2b2844'; quad([[L, 130], [230, 130], [330, 206], [L, 206]], '#2b2844'); for (let n = 0; n < 7; n++) { const y = 130 + n * 11, w = 200 + n * 18; quad([[L, y], [30 + w, y], [38 + w, y + 11], [L, y + 11]], n % 2 ? '#3d3a56' : '#33304c', GOLD, 0.8, 1.1); } moses(316, 226, 2.6); one(368, 240, AARON, 8, 1, now); glow(316, 226, 110, 0.4, GOLD); [[262, 240], [228, 230], [196, 246], [236, 256], [160, 236], [130, 250], [92, 238], [60, 252], [276, 260]].forEach(([x, y], n) => { const u = k(n), X = lerp(116, x, u), Y = lerp(124, y, u) + 10 * ramp(s, 3.6 + n * 0.32, 5 + n * 0.32); foe(X, Y, Math.min(1, u * 6), lerp(4, 6.6, u)); const low = ramp(s, 3.6 + n * 0.32, 5 + n * 0.32); if (low > 0) { ell(X, Y + 7, 15 * low, 2.6); fill(`rgba(226,104,80,${0.3 * low})`); } });
    },
    anger({ s, now }) {
      // 摩西说完就走：他的光烧得发红，大步穿过大殿往外去，身后一路热气；法老裹着石头留在宝座上
      const k = ramp(s, 1.2, 6), x = lerp(262, 52, k); hall(now, { lit: 0.7 }); seated(330, 206, 1.1, 1.15, 1, now, 3); for (const e of [400, 424]) foe(e, 224, 1, 5); glow(x, 220, 130, 0.75, FIRE); glow(x, 220, 64, 0.5, '240,96,60'); for (let n = 0; n < 9; n++) { const d = n * 15 * k; tongue(x + 14 + d, 240 + (n % 2) * 6, (24 - n * 2) * (0.7 + 0.3 * Math.sin(now * 6 + n)), 8, now * 6 + n, (1 - n / 10) * (0.35 + 0.65 * k)); } prints((t) => [lerp(266, x, t), 256], k, FIRE, 1.6, 0.09); moses(x, 220, 2.5); one(x - 44, 236, AARON, 8, 1, now);
    },
    wonders({ s, now, half }) {
      // 王宫四面，奇事一样接一样多起来：河变红、青蛙、苍蝇、冰雹和火、蝗虫、黑暗
      const u = (n) => ramp(s, 0.3 + n * 1.05, 1.5 + n * 1.05); sky(0.8); far(136, 0.7); earth(146, '#33323c', SAND, 0.5); pylon(200, 186, 0.9); king(200, 200, 1.05, 1, now, 3); fade(u(3), () => { g.save(); g.beginPath(); g.rect(L - 300, -500, 130 - L + 300, 1200); g.clip(); storm(now, 1, 0, 2, 0.3); g.restore(); bolt(60, 44, 176, 4, 0.45, now, 0.95); bolt(-90, 44, 180, 7, 0.5, now, 0.95); for (let n = 0; n < 50; n++) { const t = (now * 0.7 + RND[n]) % 1, x = -300 + RND[n + 60] * 410; if (near(x, half)) lump(x - t * 14, 44 + t * 130, 2 + RND[n + 90] * 2.4, n); } }); nile(222, 330, now); { const a = u(0); if (a > 0) fade(a, () => nile(222, 330, now, BLOOD, BLOODLINE)); } for (let n = 0; n < 24; n++) { const a = ramp(u(1), RND[n] * 0.5, RND[n] * 0.5 + 0.5), x = -230 + n * 38; if (a > 0 && near(x, half)) frog(x, 214 + (n % 3) * 5 - 12 * Math.sin(Math.PI * a), 0.82, n % 2 ? 1 : -1, 0, 0, a); } const f = u(2); if (f > 0) for (let n = 0; n < 34; n++) fly(200 + Math.cos(n * 2.4 + now * 0.4) * (56 + (n % 5) * 12), 116 + Math.sin(n * 1.7 + now * 0.5) * 34, 0.95, n + now * 0.4, now, f); const l = u(4); if (l > 0) { swarm(lerp(700, 330, l), 88, 170, 46, 210, now, l, { k: 1.1 }); for (let n = 0; n < 12; n++) { const x = 276 + n * 30; if (near(x, half)) P.locust(x, 196 + (n % 3) * 5, 0.62, -1, now, 0, l); } } murk(lerp(-90, 40, u(5)), now, 1);
    },
    shut({ s, now }) {
      // 夜里，百姓背着包裹站在门口；法老连人带石头堵在正中，门在他身后关死
      const h = ramp(s, 0.6, 4), d = ramp(s, 3, 5.6), b = ramp(s, 3.6, 7); sky(1); moon(56, 40, 1, 0); far(196, 0.5); earth(204, '#2a2636', SAND, 0.6); pylon(236, 212, 1.24, 2 - d); glow(236, 160, 54, 0.7 * (1 - d), CORE); king(236, 204, 2.35, lerp(0.3, 1, h), now, 3); bare(-90, 214, 66); bare(480, 214, 66); for (let n = 0; n < 46; n++) { const x = -60 + RND[n] * 200 - b * 26, y = 222 + RND[n + 60] * 40; folk(x, y, 1 - 0.3 * b, n % 4 ? 4.2 : 2.8); if (n % 7 === 0) K.bale(x + 2, y - 5, 13, 9, 0.9); } moses(148 - 12 * b, 232, 2.1); one(116 - 12 * b, 248, AARON, 7.4, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
