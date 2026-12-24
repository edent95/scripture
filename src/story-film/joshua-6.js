// 《约书亚记》第 6 章故事版的画面：城门关紧、绕城七天、羊角号、城墙塌下、喇合一家出来。
// 光照第 1、2 章：约书亚 金带天蓝，抬约柜和吹号的祭司 米白，众人 蓝白，喇合 淡粉，两个探子 薄荷绿，耶利哥人 暗红。灭城只画灯灭、墙塌、火烧，不画人。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CORD, FOE, MUD, PRIEST, RAHAB, SPY, STONE, WOOD, joshuaProps } from './joshua-1.js';
import { rahabHouse } from './joshua-2.js';

const RND = (() => { const r = seeded(6606); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '把城门关得严严实实', set: 'shut', dur: 7, p: {} },
  { at: '他已经把耶利哥和它的王', set: 'given', dur: 7, p: {} },
  { at: '所有能打仗的人每天绕城走一圈', set: 'plan', dur: 7.5, p: {} },
  { at: '七个祭司要拿着七支羊角号', set: 'horns', dur: 7.5, p: {} },
  { at: '等到号声拖得长长的', set: 'blast', dur: 7, p: {} },
  { at: '约书亚召来祭司', set: 'order', dur: 7.5, p: {} },
  { at: '队伍就出发了', set: 'march', dur: 7.5, p: {} },
  { at: '你们不可呼喊，不可出声', set: 'hush', dur: 7, p: {} },
  { at: '第一天，约柜绕城走了一圈', set: 'first', dur: 7.5, p: {} },
  { at: '六天都这样做。」', set: 'six', dur: 8, p: {} },
  { at: '他们黎明时就起来', set: 'seven', dur: 8, p: {} },
  { at: '呼喊吧！因为耶和华', set: 'shout', dur: 7, p: {} },
  { at: '只有喇合和在她家里的人可以活', set: 'only', dur: 7.5, p: {} },
  { at: '那当灭尽的东西，谁也不可拿', set: 'metal', dur: 7.5, p: {} },
  { at: '城墙就在原处塌下', set: 'fall', dur: 8, p: {} },
  { at: '他们把城里所有的都灭尽了', set: 'end', dur: 7, p: {} },
  { at: '约书亚叫那两个探子到喇合家里去', set: 'out', dur: 7.5, p: {} },
  { at: '他们放火烧了这城', set: 'burn', dur: 7, p: {} },
  { at: '她就住在以色列人中间', set: 'live', dur: 7.5, p: {} },
  { at: '谁起来重建耶利哥', set: 'oath', dur: 7.5, p: {} },
  { at: '他的名声传遍了全地', set: 'fame', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, moon, path, ring, seg, sky } = K;
  const J = joshuaProps(K), H = rahabHouse(K), { T, WIN, above, ark, box, camp, chief, city, curve, datePalm, day, elder, fade, foe, folk, haze, house, joshua, knoll, lamp, motes, one, out, priest, prints, quad, ramhorn, ridge, shape, smoke, spear, tufts } = J;
  const sun = (x, y, r) => { haze(x, y, r * 6, r * 5, 1.2, '255,206,130'); ell(x, y, r, r); fill('#ffdc92'); };
  const plain = (y = 150, c = '#2f3340') => { ridge(y, 66, { seed: 1.2 }); J.ground(y, c, 0.5); };
  // ── 绕城：城在椭圆中间，队伍沿椭圆走 ──
  const E = (a, m = 0) => [200 + Math.cos(a) * (206 + m * 7), 196 + Math.sin(a) * (52 + m * 4.6)];
  const track = (a0, a1, m, a = 0.6) => { const P = []; for (let q = 0; q <= 1.0001; q += 0.02) P.push(E(lerp(a0, a1, q), m)); path(P); ink('214,190,150', a, 1.6); };
  /** 一队人：带兵器的、七个吹号的、约柜、殿后的，头在角 A，往小角那边走（从前面看是往右） */
  const ORDER = [...Array.from({ length: 14 }, () => 's'), ...Array.from({ length: 7 }, () => 'h'), 'a', ...Array.from({ length: 14 }, () => 'r')];
  const column = (A, now, { m = 0, blow = 1, back }) => { let q = 0; ORDER.forEach((c, n) => { const e = A + q; q += c === 'a' ? 0.2 : c === 'h' ? 0.075 : ORDER[n + 1] === 'a' ? 0.17 : 0.05; if (Math.sin(e) < 0 !== back) return; const [x, y] = E(e, m + (c === 's' || c === 'r' ? (n % 3) * 1.4 - 1.4 : 0)), z = back ? 0.72 : 1; if (c === 'a') return ark(x, y + 4, 0.52 * z, now, { walk: 1 }); if (c === 'h') { priest(x, y, 3.6 * z); return ram(x + 3, y - 3, 0.2 * z, now, blow ? 0.8 : 0); } if (n % 2) spear(x + 3, y + 5, 20 * z, 0.9, 0, PALE); folk(x, y, 3.5 * z); }); };
  const round = (A, now, o = {}) => { for (let m = 0; m < (o.laps ?? 0); m++) track(Math.PI, TAU, m, 0.3); column(A, now, { ...o, back: true }); city(200, 208, 0.84, now, { rahab: 1, cord: 1, lit: 0.6, ...o.city }); for (let m = 0; m < (o.laps ?? 0); m++) track(0, Math.PI, m, 0.55); column(A, now, { ...o, back: false }); };
  /** 吹号：声音是一小把往前飘的光点 */
  const ram = (x, y, k, now, blow = 0, dir = 1) => { at(x, y, 0, () => { g.scale(dir, 1); ramhorn(0, 0, k, 0, now, 0); }); if (blow > 0.01) motes(x + dir * 62 * k, y - 38 * k, 6 * k, 46 * k + 8, dir > 0 ? -1.3 : -2.5, dir > 0 ? -0.6 : -1.8, now + x, blow, { n: 9, flow: 0.4, c: '255,226,174', k: 0.8 }); };
  const horn = (x, y, k, now, blow = 0, a = 1) => fade(a, () => { priest(x - 6 * k, y + 2 * k, 7 * k); ram(x + 4 * k, y, k, now, blow); });
  return {
    shut({ s, now }) {
      // 门口最后几点光进去，两扇门合拢，里面横上门杠；城外空空的
      const t = ramp(s, 0.6, 3.6); sky(0.9); K.dawn(0.2); plain(); for (const [x, y, k] of [[-30, 206, 0.9], [420, 206, 0.9], [452, 214, 0.7]]) datePalm(x, y, k, now); city(200, 244, 1.5, now, { lit: 0.9, open: 1 - t, rahab: 1, cord: 1 }); for (let n = 0; n < 7; n++) { const v = ramp(s, n * 0.24, 1.6 + n * 0.24); foe(lerp(200 + (n - 3) * 34, 200, v), lerp(272, 192, v), lerp(5, 2.6, v), 1 - ramp(v, 0.8, 1)); } const b = ramp(s, 3.8, 5); if (b > 0) for (const y of [160, 178]) { seg(200 - 26 * b, y, 200 + 26 * b, y, '64,42,26', 1, 7); seg(200 - 26 * b, y, 200 + 26 * b, y, WOOD, 1, 4.4); }
    },
    given({ s, now }) {
      // 金光从上面落到城上；城里王和勇士的光暗下去
      const t = ramp(s, 0.6, 5.8); sky(0.9); K.dawn(0.2); plain(); above(160, t, now); haze(150, 150, 240, 130, 1.2 * t); city(150, 226, 1.12, now, { lit: 0.8 - 0.6 * t, rahab: 1, cord: 1 }); chief(150, 128, lerp(9, 4.6, t), now, 1 - 0.4 * t); for (let n = 0; n < 9; n++) foe(68 + n * 19, 142 - (n % 2) * 5, lerp(4.4, 2.4, t), 1 - 0.5 * t); joshua(336, 246, 9, now); prints((q) => [lerp(420, 348, q), 262], t, GOLD, 1.2, 0.16);
    },
    plan({ s, now }) {
      // 从高一点的地方看：一队带矛的人绕城一整圈，地上留下一圈脚印
      const t = ramp(s, 0, 7), A = Math.PI * 0.12 - t * TAU; day(0.35); plain(130, '#323440'); const men = (back) => { for (let n = 0; n < 40; n++) { const e = A + n * 0.045, [x, y] = E(e, (n % 3) * 1.6); if (Math.sin(e) < 0 !== back) continue; if (n % 2) spear(x + 3, y + 5, back ? 16 : 24, 0.9, 0, PALE); folk(x, y, back ? 2.7 : 4); } }; const pr = (back) => { for (let n = 0; n < 90; n++) { const v = n / 90, e = Math.PI * 0.12 + 1.8 - v * TAU; if (v > t + 0.28 || Math.sin(e) < 0 !== back) continue; const [x, y] = E(e, 2.4 + (n % 2) * 0.7); ell(x, y, 1.8, 1); fill('rgba(236,220,190,0.8)'); } }; pr(true); men(true); city(200, 208, 0.84, now, { rahab: 1, cord: 1, lit: 0.6 }); pr(false); men(false);
    },
    horns({ s, now }) {
      // 近看：七支羊角号一支一支举起来，后面是约柜
      const n = ramp(s, 0.2, 4.6) * 7, k = ramp(s, 4.8, 6); day(0.4); T.far(146, 0.6); J.ground(156, '#2b313c', 0.5); ark(342, 232, 1.2, now); for (let m = 0; m < 7; m++) { const v = cl(n - m), x = 6 + m * 38 + (m % 2) * 8, y = 196 + (m % 2) * 40; if (v > 0) horn(x, y + (1 - v) * 22, 0.62, now + m, k, v); }
    },
    blast({ s, now }) {
      // 近看：一支长长的羊角号对着城墙吹，声音像细沙飘过去，墙上的裂缝一道道长出来
      const t = ramp(s, 0.6, 6), j = Math.sin(now * 31) * 1.2 * t; sky(0.8); K.dawn(0.3); J.ground(240, '#2f3340', 0.5); g.save(); g.translate(j, 0); g.beginPath(); g.rect(226, -400, R, 640); g.clip(); for (let r = 0; r < 12; r++) for (let n = 0; n < 9; n++) { const x = 214 + n * 66 - (r % 2) * 33, y = 224 - r * 16; H.brick(x, y, 64, 15, ['#4c3e4e', '#43364a', '#53424f'][(n + r) % 3]); } seg(228, 48, R, 48, MUD, 1, 4); seg(228, 48, 224, 240, MUD, 0.9, 1.8); for (const [x, y, sd] of [[300, 48, 0], [410, 48, 30], [250, 48, 60]]) { const P = [[x, y]]; for (let m = 1; m <= 12 * t; m++) P.push([x + (RND[m + sd] - 0.5) * 44, y + m * 15]); if (P.length > 1) { path(P); ink('10,10,22', 1, 5); path(P); ink(MUD, 0.7, 1); } } g.restore(); for (let n = 0; n < 24 * t; n++) { const v = (now * 0.7 + RND[n + 90]) % 1; ell(236 + RND[n + 120] * 190, 60 + v * 180, 1.8, 1.8); fill(`rgba(196,170,150,${1 - v})`); } horn(66, 196, 1.45, now, 0); motes(160, 140, 8, 150, -0.5, 0.42, now, 1, { n: 60, flow: 0.4, c: '255,226,174', k: 1.2 });
    },
    order({ s, now }) {
      // 一段一段排好：先是带矛的，再是七支号，再是约柜；约书亚站在旁边
      const a = ramp(s, 0, 2), b = ramp(s, 1.8, 4), c = ramp(s, 3.8, 6); day(0.45); plain(); joshua(196, 178, 9, now); for (let n = 0; n < 24; n++) { const x = 6 + Math.floor(n / 3) * 13 + (n % 3) * 4, y = 220 + (n % 3) * 16; const X = lerp(x + 40, x, a), Y = lerp(y + 60, y, a); if (n % 2) spear(X + 4, Y + 8, 32, a, 0, PALE); folk(X, Y, 4.2, a); } for (let m = 0; m < 7; m++) { const v = cl(b * 7 - m); if (v > 0) at(134 + m * 21 + 8, lerp(290, 236 + (m % 2) * 14, v), 0, () => { g.scale(-1, 1); ramhorn(0, 0, 0.34, 0, now, 0); }); if (v > 0) priest(138 + m * 21, lerp(292, 238 + (m % 2) * 14, v), 4.4, v); } ark(lerp(460, 340, c), 250, 0.86, now, { a: c, walk: 1 - c });
    },
    march({ s, now }) {
      // 队伍在城墙脚下走过去，号一路吹着，约柜在中间，殿后的人跟着
      const t = s / 7.5, X = lerp(120, -60, t); sky(0.9); K.dawn(0.35); J.ground(178, '#2f3340', 0.5); { const P = []; for (let x = L; x <= R; x += 44) P.push(x); for (let r = 0; r < 8; r++) for (let n = 0; n < 24; n++) H.brick(L - 30 + n * 54 + (r % 2) * 27, 164 - r * 13, 52, 12, (n + r) % 2 ? '#43364a' : '#3b3046'); seg(L, 70, R, 70, MUD, 1, 3); for (const x of [-250, 20, 290, 560]) { box(x - 30, 50, 60, 130, '#4c3c4c', MUD, 1, 1.4); seg(x - 34, 50, x + 34, 50, MUD, 1, 3.4); for (let v = 64; v < 176; v += 13) seg(x - 29, v, x + 29, v, MUD, 0.24, 0.8); } } for (const x of [L, 0]) if (x) light(0, -50, 0.1, PALE, 0); for (let n = 0; n < 6; n++) foe(-200 + n * 150, 62, 3.6, 0.9);
      for (let n = 0; n < 40; n++) { const lead = n < 18, x = X + (lead ? -30 - n * 13 : 350 + (n - 18) * 13), y = 224 + (n % 3) * 14; if (n % 2) spear(x + 4, y + 8, 34, 0.95, 0, PALE); folk(x, y - Math.abs(Math.sin(now * 5 + n)) * 1.6, 4.4); } for (let m = 0; m < 7; m++) { const x = X + m * 27, y = 232 + (m % 2) * 16; priest(x, y, 4.8); ram(x - 4, y - 2, 0.42, now, 1, -1); } ark(X + 268, 252, 1.05, now, { walk: 1 });
    },
    hush({ s, now }) {
      // 众人挨得紧紧的，本来飘起来的细光一点点收回去，夜里只剩脚步
      const t = ramp(s, 0.4, 4.6); sky(1); plain(150, '#262c38'); city(200, 176, 0.42, now, { lit: 0.5, rahab: 1, cord: 1 }); for (let n = 0; n < 110; n++) { const x = -150 + RND[n] * 700, y = 206 + RND[n + 120] * 68; light(x, y, lerp(4.4, 3.5, t), LAMP, 1 - 0.35 * t); if (n % 2) for (let m = 0; m < 4; m++) { const q = (now * 0.4 + m / 4 + RND[n + 240]) % 1; ell(x + Math.sin(q * 6 + n) * 3, y - 6 - q * 24 * (1 - t), 1.1, 1.1); fill(`rgba(230,240,255,${(1 - q) * (1 - t)})`); } } joshua(200, 204, 9, now);
    },
    first({ s, now }) {
      // 队伍绕完一圈，往右边走回营里，太阳落下去
      const t = ramp(s, 0, 5), k = ramp(s, 4.8, 7); sky(0.6 + 0.4 * k); K.dawn(0.5 * (1 - k)); sun(lerp(200, 60, t), lerp(40, 156, t), 13, now); plain(136, '#2f3340'); camp(now, [[486, 178, 0.6], [560, 182, 0.62], [470, 226, 0.84], [570, 232, 0.86]], { lit: k }); fade(1, () => { track(Math.PI, TAU, 0, 0.35 * t); if (k < 1) fade(1 - k, () => column(Math.PI * 0.2 - t * TAU, now, { back: true })); city(200, 208, 0.84, now, { rahab: 1, cord: 1, lit: 0.6 }); track(0, Math.PI, 0, 0.6 * t); if (k < 1) fade(1 - k, () => column(Math.PI * 0.2 - t * TAU, now, { back: false })); }); if (k > 0) { ark(lerp(330, 384, k), lerp(236, 238, k), 0.6, now, { a: k, walk: 1 - k }); for (let n = 0; n < 24; n++) folk(lerp(300, 400, k) + RND[n] * 150, 214 + RND[n + 30] * 56, 3.6, k); }
    },
    six({ s, now }) {
      // 天亮天黑，一天一圈；地上的圈从两道走成六道
      const d = 1 + cl(s / 7.4) * 5, q = d % 1, k = Math.sin(Math.PI * q) ** 0.6, end = s > 7.4; sky(1); if (!end) K.dawn(0.65 * k); if (!end) sun(lerp(410, -10, q), 120 - Math.sin(Math.PI * q) * 80, 11, now); else moon(300, 56, 1); plain(130, '#2f3340'); const laps = Math.min(6, Math.floor(d) + (end ? 1 : 0)); if (end) round(Math.PI * 0.2, now, { laps: 6 }); else round(Math.PI * 0.2 - q * TAU, now, { laps });
    },
    seven({ s, now }) {
      // 第七天黎明，队伍一圈接一圈，走了七圈
      const t = cl(s / 7.4) * 7, m = Math.min(6, Math.floor(t)); sky(0.7); K.dawn(0.35 + 0.05 * t); plain(130, '#3a3a44'); haze(440, 130, 200, 90, 1, '255,206,140'); round(Math.PI * 0.2 - t * TAU, now, { laps: Math.min(7, Math.ceil(t)), m, blow: 1 });
    },
    shout({ s, now }) {
      // 约书亚一开口，全体的光一下子亮起来，声音像光点一齐往城那边涌
      const t = ramp(s, 1.6, 4); sky(0.6); K.dawn(0.6); plain(140, '#3a3a44'); const j = Math.sin(now * 30) * t; city(80 + j, 192, 0.8, now, { lit: 0.6, rahab: 1, cord: 1 }); haze(300, 240, 300, 110, 1.2 * t, '236,240,255'); for (let n = 0; n < 130; n++) { const x = 176 + RND[n] ** 0.8 * 420, y = 206 + RND[n + 140] * 70, v = ramp(t, RND[n + 280] * 0.4, 0.6 + RND[n + 280] * 0.4); light(x, y, lerp(3, 5, v), LAMP, 1); if (v > 0 && n % 2) for (let m = 0; m < 3; m++) { const q = (now * 0.8 + m / 3 + RND[n + 420]) % 1; ell(x - q * 120, y - q * 74 + Math.sin(q * 7 + n) * 4, 1.6, 1.6); fill(`rgba(255,240,206,${v * (1 - q)})`); } } joshua(214, 232, lerp(8.6, 12, t), now);
    },
    only({ s, now }) {
      // 整座城暗下来，只有城墙上喇合那一扇窗亮着，朱红绳垂着，一家人的光在窗里
      const t = ramp(s, 0.4, 4.6); sky(1); plain(150, '#262a36'); g.save(); g.translate(200, 170); g.scale(1, 1); const [wx, wy] = WIN(0, 0, 2.3); city(-wx + 14, -wy - 26, 2.3, now, { lit: 0.8 * (1 - t), rahab: 1, cord: 1, win: 1 }); g.restore(); haze(214, 146, 110, 80, 0.5 + 0.8 * t, '255,206,150'); for (let n = 0; n < 9; n++) { const x = -150 + n * 38; if (x > 130) continue; const v = ramp(t, n * 0.08, 0.4 + n * 0.08); foe(x, 170 - (n % 2) * 8, 4, 1 - v); if (v > 0) out(x, 170 - (n % 2) * 8, 4, FOE, 0.6 * v); } light(210, 147, 5.4, RAHAB, 1); light(219, 141, 3.2, RAHAB, t); light(219, 150, 3, RAHAB, t);
    },
    metal({ s, now }) {
      // 金银和铜铁的器皿一件件摆到会幕前；左边那些布匹和杂物没有人碰
      const n = ramp(s, 0.4, 5.6) * 8; day(0.4); T.far(140, 0.6); T.earth(150, '#2b2c3a', PALE, 0.5); { const V = T.courtView({ x: 214, y: 182, k: 2 }); T.court(V, now, { inner: () => T.shrine(V.shift(20, 20), now, { screen: 0.4 }) }); } haze(300, 226, 110, 50, 1); const pot = (x, y, k, c, e) => at(x, y, 0, () => { g.scale(k, k); shape([[-9, -30], [-6, -24, -14, -17], [-20, -6, -8, 0], [8, 0], [20, -6, 14, -17], [6, -24, 9, -30]]); g.closePath(); fill(c); ink(e, 1, 1.4); ell(0, -30, 9, 2.6); fill('#1a1622'); ink(e, 1, 1.2); }), bar = (x, y, c, e) => { quad([[x - 14, y], [x + 14, y], [x + 11, y - 8], [x - 11, y - 8]], c, e, 1, 1.2); }, dish = (x, y, c, e) => { shape([[x - 17, y - 10], [x - 12, y, x - 5, y], [x + 5, y], [x + 12, y, x + 17, y - 10]]); g.closePath(); fill(c); ink(e, 1, 1.3); ell(x, y - 10, 17, 4); fill(c); ink(e, 1, 1.2); };
      [(x, y) => pot(x, y, 0.9, '#a87c2c', '255,226,140'), (x, y) => bar(x, y, '#9aa4b8', '244,248,255'), (x, y) => dish(x, y, '#8a5232', '246,180,130'), (x, y) => pot(x, y, 0.8, '#4a4e58', '190,200,216'), (x, y) => bar(x, y, '#b88a30', '255,230,150'), (x, y) => dish(x, y, '#8c94a8', '244,248,255'), (x, y) => pot(x, y, 0.75, '#86502e', '246,180,130'), (x, y) => dish(x, y, '#a87c2c', '255,226,140')].forEach((f, m) => { const v = cl(n - m), x = 204 + (m % 4) * 44, y = 246 + (m > 3 ? 24 : 0); if (v > 0) fade(v, () => f(lerp(x - 90, x, v), y)); if (v > 0 && v < 1) for (const e of [-1, 1]) folk(lerp(x - 90, x, v) + e * 21, y + 3, 4.2); });
      for (const [q, v, c] of [[-8, 0, '#6a3f4c'], [9, -4, '#4a5470'], [0, -11, '#75604a']]) { shape([[26 + q, 246 + v], [22 + q, 236 + v, 34 + q, 234 + v], [48 + q, 228 + v, 60 + q, 236 + v], [70 + q, 244 + v, 58 + q, 248 + v], [40 + q, 252 + v, 26 + q, 246 + v]]); g.closePath(); fill(c); ink('226,200,190', 0.7, 1); shape([[32 + q, 242 + v], [44 + q, 236 + v, 58 + q, 242 + v]]); ink('226,200,190', 0.4, 0.8); } jar(102, 252, 28); jar(-14, 262, 32); J.sack(-52, 262, 1); J.sack(76, 268, 0.8); for (let m = 0; m < 10; m++) folk(388 + m * 11, 236 + (m % 3) * 12, 3.6);
    },
    fall({ s, now }) {
      // 号声一响，城墙一段一段在原处塌下去，扬起尘土；只有喇合那一段立着，众人径直往上
      const f = ramp(s, 0.8, 4.4), t = ramp(s, 4, 7.6), j = Math.sin(now * 34) * 2 * f * (1 - ramp(s, 4, 5)); sky(0.6); K.dawn(0.6); plain(140, '#3a3a44'); city(200 + j, 232, 1.4, now, { fall: f, rahab: 1, cord: 1, lit: 0.7 - 0.45 * f }); for (let n = 0; n < 34; n++) { const q = ((now * 0.12 + RND[n]) % 1), x = 60 + RND[n + 40] * 250; ell(x + (RND[n + 80] - 0.5) * 50 * q, 214 - q * 60, 14 + q * 26, 8 + q * 14); fill(`rgba(176,152,140,${0.2 * f * (1 - q) * (1 - 0.6 * t)})`); } for (let n = 0; n < 76; n++) { const x = -170 + (n / 76) * 740 + RND[n + 120] * 8, y0 = 284 + RND[n + 200] * 14; folk(lerp(x, lerp(x, 190, 0.35), t), lerp(y0, 226 + RND[n + 280] * 24, t), 4); }
    },
    end({ s, now }) {
      // 倒了墙的城里，屋里的灯和人的光一盏盏灭了，地上只剩空空的圈；天色暗下来
      const t = ramp(s, 0.2, 6.2); sky(1); K.dawn(0.4 * (1 - t)); plain(140, '#262a34'); city(200, 226, 1.3, now, { fall: 1, rahab: 1, cord: 1, lit: 0.9 * (1 - t), win: 1 }); for (let n = 0; n < 34; n++) { const x = 40 + RND[n] * 240, y = 236 + RND[n + 40] * 38, v = ramp(t, RND[n + 80] * 0.75, RND[n + 80] * 0.75 + 0.2); foe(x, y, 4, 1 - v); if (v > 0) out(x, y, 4, FOE, 0.55 * v); } g.fillStyle = `rgba(6,9,22,${0.35 * t})`; g.fillRect(L, -400, R - L, 1100); haze(296, 124, 46, 36, 0.8 * t, '255,206,150');
    },
    out({ s, now }) {
      // 两个探子在前，喇合一家的光从那段没塌的墙里出来，走到右边的营外；门边还垂着红绳
      const t = ramp(s, 0.6, 7); day(0.4); plain(140, '#30343e'); city(96, 222, 1.1, now, { fall: 1, rahab: 1, cord: 1, lit: 0 }); camp(now, [[430, 178, 0.6], [510, 182, 0.62], [480, 224, 0.84], [570, 230, 0.86]], { lit: 0.8 }); const P = curve([180, 190], [176, 262], [260, 252], [352, 246]); prints(P, t, RAHAB, 1.2, 0.05); for (let n = 0; n < 2; n++) { const [x, y] = P(cl(t + 0.08)); light(x + 12 + n * 13, y - 4 + n * 10, 6, SPY, 1); } [[RAHAB, 7.6], [RAHAB, 5.4], ['236,196,190', 6], ['236,196,190', 6], [RAHAB, 5], ['246,206,176', 4.6], ['246,206,176', 3.6], [RAHAB, 3.4]].forEach(([c, r], n) => { const q = t * 1.04 - n * 0.045; if (q <= 0) return; const [x, y] = P(cl(q)); light(x, y - 6 + (n % 2) * 9, r, c, 1); }); for (let n = 0; n < 14; n++) folk(400 + RND[n] * 170, 252 + RND[n + 20] * 22, 3.6);
    },
    burn({ s, now }) {
      // 空城烧起来，烟往上走；右边，金银铜铁的器皿一件件抬进会幕
      const t = ramp(s, 0.4, 4); sky(1); plain(150, '#2a2a34'); haze(80, 130, 260, 150, 0.9 * t, '255,120,60'); city(84, 220, 0.96, now, { fall: 1, burn: t, lit: 0, rahab: 1, keep: 0 }); { const V = T.courtView({ x: 268, y: 196, k: 1.5 }); T.court(V, now, { inner: () => T.shrine(V.shift(20, 20), now, { screen: 0.6 }) }); } for (let n = 0; n < 7; n++) { const q = (now * 0.09 + n / 7) % 1, x = lerp(190, 330, q), y = lerp(262, 240, q); folk(x - 5, y + 5, 4, Math.sin(Math.PI * q)); fade(Math.sin(Math.PI * q), () => { quad([[x - 7, y - 4], [x + 7, y - 4], [x + 5, y - 10], [x - 5, y - 10]], ['#b88a30', '#9aa4b8', '#8a5232', '#4a4e58'][n % 4], ['255,230,150', '244,248,255', '246,180,130', '190,200,216'][n % 4], 1, 1.1); }); }
    },
    live({ s, now }) {
      // 白天，以色列的帐棚中间多了一顶，门口挂着一段朱红绳；喇合一家的光和众人的光混在一起
      const t = ramp(s, 0.4, 5.6); day(0.6); plain(148, '#303c40'); camp(now, [[-110, 186, 0.62], [-20, 182, 0.58], [70, 186, 0.62], [330, 186, 0.62], [420, 182, 0.58], [510, 186, 0.62], [20, 232, 0.86], [386, 232, 0.86], [500, 238, 0.9], [-100, 238, 0.9]], { lit: 0.6 }); haze(200, 214, 110, 60, t, '255,206,190'); T.longTent(200, 232, 1.25, 0.9); { const x = 244, P = []; seg(x, 238, x, 176, WOOD, 1, 3); for (let q = 0; q <= 1.001; q += 0.1) P.push([x + 3 + Math.sin(now * 1.1 + q * 3) * 2 * q, 180 + q * 40]); path(P); ink('92,20,24', 1, 5); path(P); ink(CORD, 1, 3); } [[RAHAB, 7.4], [RAHAB, 5], ['236,196,190', 5.6], ['236,196,190', 5.4], ['246,206,176', 4], [RAHAB, 3.6]].forEach(([c, r], n) => light(170 + n * 14, 250 + (n % 2) * 8, r, c, 1)); for (let n = 0; n < 26; n++) { const e = n % 2 ? 1 : -1; folk(210 + e * lerp(230 + RND[n] * 100, 58 + RND[n] * 130, t), 252 + RND[n + 40] * 22, 4); } for (let n = 0; n < 3; n++) J.sheep(300 + n * 34, 270, 0.6, now + n, 1);
    },
    oath({ s, now }) {
      // 废城的土堆上，刚放下一块基石，一点光灭成圈；立起一扇门，又一点光灭成圈；没有人再盖下去
      const a = ramp(s, 0.4, 1.6), b = ramp(s, 1.8, 3), c = ramp(s, 3.2, 4.4), d = ramp(s, 4.6, 5.8); sky(0.9); K.dawn(0.25); plain(150, '#2c2f3a'); knoll(200, 196, 330, 262, { c: '#3a3340', terr: 0, line: MUD }); for (let n = 0; n < 40; n++) { const x = 70 + RND[n] * 260; at(x, 204 + Math.abs(x - 200) * 0.18 + RND[n + 40] * 30, RND[n + 80] * 3, () => { path([[-6, 2], [-4, -5], [3, -6], [6, 0], [1, 4]]); g.closePath(); fill(n % 2 ? '#665060' : '#51424f'); ink(MUD, 0.7, 0.9); }); } fade(a, () => { for (let n = 0; n < 5; n++) { const x = 92 + n * 27; path([[x - 13, 208 + (n % 2)], [x - 14, 195], [x - 5, 190 - RND[n + 300] * 5], [x + 9, 191], [x + 13, 198], [x + 12, 209]]); g.closePath(); fill(n % 2 ? '#5b5266' : '#665a68'); ink(STONE, 1, 1.4); } }); fade(c, () => { for (let n = 0; n < 4; n++) { const x = 296 + n * 26; path([[x - 13, 210], [x - 13, 197], [x - 4, 191 - RND[n + 310] * 5], [x + 10, 193], [x + 12, 210]]); g.closePath(); fill(n % 2 ? '#5b5266' : '#665a68'); ink(STONE, 1, 1.4); } box(233, 148, 34, 56, '#5c4028', WOOD, 0.8, 1); for (const v of [250, 241.5, 258.5]) seg(v, 149, v, 204, '64,42,26', 1, v === 250 ? 2.4 : 1); for (const v of [162, 190]) seg(234, v, 266, v, WOOD, 1, 2.6); for (const x of [226, 266]) box(x, 146, 9, 60, '#5c4028', WOOD, 1, 1.4); box(220, 140, 62, 8, '#6a4a2e', WOOD, 1, 1.3); }); light(150, 240, 8.4, '255,206,150', a * (1 - b)); out(150, 240, 8.4, '255,206,150', b); light(252, 240, 6, '255,206,150', c * (1 - d)); out(252, 240, 6, '255,206,150', d); joshua(352, 250, 8, now); for (let n = 0; n < 12; n++) folk(376 + RND[n] * 130, 236 + RND[n + 20] * 34, 3.6);
    },
    fame({ s, now }) {
      // 高处看全地：金光停在约书亚身上，一点点光从他那里散到远远近近的城和山
      const t = ramp(s, 0.4, 6.4); sky(0.8); K.dawn(0.25); ridge(120, 50, { seed: 1.2 }); J.ground(120, '#2a3440', 0.5); above(200, 1, now); haze(200, 226, 120, 70, 1.3); [[-120, 156, 0.3], [-10, 148, 0.26], [96, 160, 0.32], [310, 154, 0.3], [420, 162, 0.32], [530, 150, 0.28], [40, 210, 0.4], [366, 214, 0.42], [-90, 226, 0.46], [490, 230, 0.48]].forEach(([x, y, k], n) => { const v = ramp(t, Math.hypot(x - 200, (y - 226) * 2) / 520, Math.hypot(x - 200, (y - 226) * 2) / 520 + 0.25); haze(x, y - 8, 60 * k * 3, 26, v); city(x, y - 6 * k, k, now, { lit: v }); }); for (let n = 0; n < 90; n++) { const a = RND[n] * TAU, q = (now * 0.12 + RND[n + 100]) % 1, r = q * 360 * t; ell(200 + Math.cos(a) * r, 232 + Math.sin(a) * r * 0.36, 1.7, 1.4); fill(`rgba(255,226,150,${0.9 * (1 - q)})`); } joshua(200, 234, 10, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
