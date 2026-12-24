// 《列王纪下》第 5 章故事版的画面：乃缦在约旦河里洗七次，基哈西追上去要银子。
// 光：乃缦 = 青绿，以利沙 = 嫩绿，基哈西 = 杏橙，以色列来的小女孩 = 小的淡粉，乃缦的妻子 = 浅紫，亚兰王 = 红（金额带），以色列王约兰 = 紫（金额带），仆人 = 暖白。
// 皮肤病不画皮肤：只在光点上浮着灰斑，约旦河里一次洗掉一块，第七次全没了；后来同样的灰斑落在基哈西的光上。
import { L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ARAM, EARTH, ELISHA, GEHAZI, JORAM, NAAMAN, STONE, WOOD, wonders } from './2kings-1.js';
const RND = (() => { const r = seeded(22005); return Array.from({ length: 700 }, () => r()); })(), GIRL = '255,206,222', WIFE = '206,180,250', RIM = '250,206,160', SILV = '214,224,244';

export const BEATS = [
  { at: '只是长了皮肤病', set: 'general', dur: 7.5, p: {} },
  { at: '她服侍乃缦的妻子', set: 'girl', dur: 7.5, p: {} },
  { at: '他就带着银子、金子和十套衣服上路了', set: 'depart', dur: 7.5, p: {} },
  { at: '要以色列王治好乃缦的皮肤病', set: 'letter', dur: 6.5, p: {} },
  { at: '就撕了衣服', set: 'torn', dur: 7, p: {} },
  { at: '以利沙听说了', set: 'heard', dur: 7, p: {} },
  { at: '乃缦带着马和战车来', set: 'door', dur: 7, p: {} },
  { at: '只派一个人对他说', set: 'message', dur: 7.5, p: {} },
  { at: '乃缦生气了', set: 'thought', dur: 7, p: {} },
  { at: '亚罢拿河和法珥法河', set: 'rivers', dur: 7.5, p: {} },
  { at: '仆人们上前劝他', set: 'reason', dur: 6.5, p: {} },
  { at: '一次又一次浸到水里', set: 'dips', dur: 8.5, p: {} },
  { at: '到第七次', set: 'clean', dur: 7.5, p: {} },
  { at: '他带着所有的随从回来', set: 'back', dur: 7, p: {} },
  { at: '我绝不收', set: 'refuse', dur: 7, p: {} },
  { at: '一对骡子驮得动的土', set: 'earth', dur: 7.5, p: {} },
  { at: '王去临门', set: 'rimmon', dur: 7.5, p: {} },
  { at: '我一定要跑去追他', set: 'want', dur: 7, p: {} },
  { at: '就跳下战车迎他', set: 'down', dur: 7, p: {} },
  { at: '基哈西说，是主人派他来的', set: 'lie', dur: 7, p: {} },
  { at: '包在两个袋子里', set: 'bags', dur: 7, p: {} },
  { at: '基哈西接过东西', set: 'hide', dur: 7.5, p: {} },
  { at: '你从哪里来', set: 'where', dur: 7, p: {} },
  { at: '我的心没有跟着去吗', set: 'heart', dur: 7.5, p: {} },
  { at: '像雪一样白', set: 'snow', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg } = K;
  const W = wonders(K), { above, box, chariot, curve, day, donkey, doorway, elisha, fade, folks, haze, house, hut, king, lamp, land, lit, mat, motes, one, prints, pts, road, say, shape, town, vision, wild } = W;
  // ── 光上的灰斑：七块，left 还剩几块 ──
  const SPOT = [[-0.5, -0.24, 0.2], [-0.2, -0.5, 0.13], [0.5, 0.3, 0.24], [0.24, 0.12, 0.12], [-0.14, 0.52, 0.17], [-0.6, 0.2, 0.1], [0.36, -0.56, 0.12]];
  const spots = (x, y, r, left, c = '92,98,112') => SPOT.forEach(([a, b, q], n) => { const k = cl(left - n); if (k > 0) { ell(x + a * r, y + b * r, q * r * 1.3 * k, q * r * 0.72 * k, 0.4 + n * 1.3); fill(`rgba(${c},0.95)`); } });
  const naaman = (x, y, r, now, left = 0) => { lit(x, y, r, now, NAAMAN); spots(x, y, r, left); };
  const geh = (x, y, r, now, a) => lit(x, y, r, now, GEHAZI, a);
  const men = (P, now, a = 1, r = 5.6) => folks(P, now, { r, c: '244,222,196', a });
  /** 泥版信：巴掌大的泥板，只有横着的浅压痕，不成字 */
  const tablet = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[-17, -11], [0, -14, 17, -11], [20, 0, 17, 11], [0, 14, -17, 11], [-20, 0, -17, -11]]); g.closePath(); fill('#9a7350'); ink('250,214,160', 1, 1.3); for (let n = 0; n < 5; n++) for (let m = 0; m < 6; m++) seg(-13 + m * 4.6 + (n % 2), -7.5 + n * 3.8, -11 + m * 4.6 + (n % 2), -7 + n * 3.8, '70,44,30', 0.9, 1.2); });
  /** 银块：砍下来称重的碎银，不是钱币 */
  const silver = (x, y, k, a = 1) => fade(a, () => { for (let n = 0; n < 12; n++) { const row = n < 6 ? 0 : n < 10 ? 1 : 2, q = row ? (row === 1 ? n - 6 : n - 10) : n, u = x + (q - [2.5, 1.5, 0.5][row]) * 9 * k + (RND[n] - 0.5) * 3 * k, v = y - row * 6 * k; path([[u - 6 * k, v], [u - 4 * k, v - 6 * k], [u + 2 * k, v - 7 * k], [u + 6 * k, v - 2 * k], [u + 5 * k, v]]); g.closePath(); fill(n % 3 ? '#9fabc6' : '#c3cce0'); ink(SILV, 1, 0.9); } });
  const gold = (x, y, k) => { for (let n = 0; n < 9; n++) { const row = n < 5 ? 0 : n < 8 ? 1 : 2, q = row ? (row === 1 ? n - 5 : 0) : n, u = x + (q - [2, 1, 0][row]) * 9 * k, v = y - row * 5 * k; ell(u, v - 2 * k, 5.6 * k, 3 * k); fill('#b98a34'); ink('255,220,130', 1, 1); } };
  /** 叠好平放的衣服，几种颜色摞着 */
  const clothes = (x, y, k, n = 5, a = 1) => fade(a, () => { const C = ['#7a3f52', '#3f6272', '#8a6a3a', '#56477c', '#4a6e52']; for (let q = 0; q < n; q++) { const v = y - q * 7 * k; shape([[x - 25 * k, v], [x - 28 * k, v - 3.5 * k, x - 24 * k, v - 7 * k], [x, v - 8 * k, x + 24 * k, v - 7 * k], [x + 27 * k, v - 3 * k, x + 25 * k, v]]); g.closePath(); fill(C[q % 5]); ink('244,216,190', 0.9, 1); } });
  const bag = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-24, -2], [-27, -14, -14, -19], [0, -23, 14, -19], [27, -13, 24, -2], [0, 4, -24, -2]]); g.closePath(); fill('#7c6248'); ink(RIM, 1, 1.4); for (const e of [-1, 1]) { shape([[0, -20], [e * 10, -33, e * 17, -27], [e * 14, -21, 0, -20]]); g.closePath(); fill('#8d7052'); ink(RIM, 1, 1.1); } shape([[-19, -7], [-8, -14, -2, -19]]); ink(RIM, 0.5, 1); shape([[18, -6], [8, -13, 2, -19]]); ink(RIM, 0.5, 1); }); // 一块布包起来打个结
  const wheels = (x, y, k, now, dir, run) => chariot(x, y, k, now, { dir, run });
  /** 约旦河：从远处弯过来，两岸芦苇 */
  const river = (now) => { day(0.55); land(136); shape([[176, 136], [222, 160, 150, 190], [20, 226, L, 236], [L, 300], [R, 300], [R, 250], [330, 214, 300, 186], [246, 160, 236, 136]]); g.closePath(); fill('#24598c'); ink('150,200,240', 0.8, 1.3); for (let n = 0; n < 34; n++) { const x = L + RND[n + 60] * (R - L), y = 232 + RND[n + 100] * 62, w = 14 + RND[n] * 18, o = Math.sin(now * 0.8 + n) * 5; shape([[x + o, y], [x + w / 2 + o, y - 2, x + w + o, y]]); ink('170,214,246', 0.6, 1.1); } for (let n = 0; n < 46; n++) { const e = n % 2, x = e ? 312 + RND[n + 140] * 480 : 120 - RND[n + 140] * 520, y = e ? 206 + RND[n + 200] * 30 : 206 - RND[n + 200] * 26, h = 24 + RND[n + 260] * 20, w = Math.sin(now * 0.7 + n) * 2.5; shape([[x, y], [x + 1, y - h / 2, x + w + 2, y - h]]); ink('140,190,130', 0.95, 1.5); ell(x + w + 2, y - h - 3, 1.8, 5); fill('rgba(196,160,110,0.95)'); } };
  const ring = (x, y, k, a) => { ell(x, y, 20 + k * 46, 5 + k * 12); ink('190,228,250', a * (1 - k), 1.6); };
  const DAMASCUS = (x, y, k, now) => town(x, y, k, now, 0.9);
  return {
    general({ now, s }) {
      day(0.5); land(150); town(322, 206, 0.95, now, 0.9); W.ground(206, '#2c2a40'); men(pts(46, 110, 250, 150, 30, 5), now, 1, 5); for (let n = 0; n < 9; n++) W.spear(-14 + n * 31, 244, 52, 0.9, 0.03); const t = ramp(s, 0, 2.6); wheels(lerp(-90, 150, t), 226, 1.05, now, 1, t < 1 ? 1 : 0); const k = ramp(s, 3.4, 6.2); naaman(248, 190, 17, now, 7 * k); king(330, 186, 11, now, ARAM); say(320, 186, Math.PI, now, ARAM, ramp(s, 1.8, 2.6) * (1 - ramp(s, 3.8, 4.6)), 40, 14, 0.4);
    },
    girl({ now, s }) {
      hut(now, 0.65); mat(204, 268, 170); clothes(330, 262, 1, 4); lit(236, 222, 12.5, now, WIFE); const k = ramp(s, 1.2, 4.4); lit(140, 240, 7, now, GIRL); say(150, 236, -0.1, now, GIRL, ramp(s, 0.6, 1.4), 54, 14, 0.4); vision(196, 110, 116, 56, ramp(s, 1, 2.4), () => { W.samaria(262, 146, 0.42, now, { lit: 0.8 }); elisha(226, 128, 10, now); naaman(lerp(104, 190, k), 126, 10, now, 7 * (1 - ramp(s, 4, 6))); });
    },
    depart({ now, s }) {
      day(0.6); land(148); DAMASCUS(66, 196, 0.85, now); const P = curve([0, 236], [120, 278], [260, 262], [440, 236]); road(P, 40, 34, 0.8); const t = ramp(s, 0.4, 6.4), X = lerp(76, 246, t), go = t > 0 && t < 1 ? 1 : 0; donkey(X - 168, 256, 0.9, 1, now, { walk: go }); clothes(X - 170, 224, 0.55, 5); donkey(X - 104, 264, 0.9, 1, now + 0.4, { walk: go }); silver(X - 106, 231, 0.8); donkey(X - 42, 266, 0.9, 1, now + 0.8, { walk: go }); gold(X - 44, 233, 0.8); wheels(X + 40, 266, 1.0, now, 1, go); naaman(X + 26, 226, 13, now, 7); king(54, 196, 10, now, ARAM); { const h = ramp(s, 0, 1.6); tablet(lerp(66, X + 26, h), lerp(196, 198, h) - Math.sin(h * Math.PI) * 26, 0.62, -0.1); } men([[X - 134, 282], [X - 70, 286], [X - 10, 288]], now, 1, 6);
    },
    letter({ now, s }) {
      W.ivoryHall(now, { lit: 0.8 }); king(300, 208, 14, now, JORAM); const t = ramp(s, 0, 2.4); naaman(lerp(-30, 78, t), 228, 13, now, 7); men([[lerp(-70, 40, t), 252], [lerp(-94, 22, t), 238]], now, 1, 6); const h = ramp(s, 2.2, 4.2); tablet(lerp(lerp(-6, 104, t), 214, h), lerp(226, 176, h), lerp(0.7, 2.6, h), -0.06); haze(214, 176, 90, 60, 0.8 * h);
    },
    torn({ now, s }) {
      W.ivoryHall(now, { lit: 0.35 }); const t = ramp(s, 1, 3.4); king(270, 186, 15, now, JORAM); W.rent(178, 262, 1.25, t, '#54407e', JORAM); tablet(332, 268, 1.1, 0.3); naaman(54, 220, 11, now, 7); say(258, 180, Math.PI + 0.3, now, JORAM, ramp(s, 2.6, 3.4), 62, 18, 0.4); W.dust(178, 262, 80, now, t * (1 - ramp(s, 4, 5)));
    },
    heard({ now, s }) {
      day(0.45); land(148); W.samaria(320, 190, 0.8, now, { lit: 0.7 }); house(70, 214, 1.15, now, { lit: 0.9 }); const P = curve([96, 240], [170, 286], [250, 262], [316, 200]); road(P, 28, 14, 0.8); elisha(84, 226, 13.5, now); const t = ramp(s, 1.2, 5.4), [x, y] = P(t * 0.94); prints(P, t * 0.94, LAMP, 1, 0.05); lit(x, y - 8, 8.5, now, LAMP); say(96, 224, 0.2, now, ELISHA, ramp(s, 0, 0.8) * (1 - ramp(s, 1.6, 2.4)), 32, 12, 0.4); king(322, 176, 9.5, now, JORAM); say(x + 4, y - 12, -0.6, now, LAMP, ramp(s, 5.4, 6.2), 20, 8, 0.4);
    },
    door({ now, s }) {
      day(0.6); land(148); W.far(148); house(320, 220, 1.6, now, { lit: 0.9 }); road(curve([-300, 270], [0, 284], [200, 282], [320, 236]), 40, 28, 0.7); const t = ramp(s, 0, 4), X = lerp(-150, 130, t), go = t < 1 ? 1 : 0; wheels(X - 120, 256, 0.85, now, 1, go); wheels(X, 272, 1.15, now, 1, go); W.dust(X - 90, 284, 130, now, go); men(pts(8, X - 70, 276, 40, 12, 9), now, 1, 5.4); naaman(lerp(X - 20, 236, ramp(s, 4, 5.8)), lerp(226, 232, ramp(s, 4, 5.8)), 13, now, 7);
    },
    message({ now, s }) {
      day(0.6); land(148); W.far(148); house(320, 220, 1.6, now, { lit: 1 }); haze(320, 206, 40, 34, 1, ELISHA); const t = ramp(s, 0.4, 2.2); naaman(150, 232, 14, now, 7); wheels(44, 264, 1, now, 1, 0); lit(lerp(318, 236, t), lerp(208, 238, t), 8.5, now, LAMP); say(226, 236, Math.PI, now, LAMP, ramp(s, 2, 2.8), 48, 14, 0.4); vision(168, 96, 106, 54, ramp(s, 2.6, 4), () => { shape([[60, 122], [120, 104, 170, 122], [230, 138, 280, 120], [280, 160], [60, 160]]); g.closePath(); fill('#24598c'); ink('170,214,246', 1, 1.2); for (let n = 0; n < 7; n++) { const q = ramp(s, 3.8 + n * 0.3, 4.3 + n * 0.3); const X = 94 + n * 25; shape([[X - 9, 130], [X - 4, 125, X, 130], [X + 4, 135, X + 9, 128]]); ink('210,240,255', q, 2.4); } naaman(126, 98, 10, now, 7 * (1 - ramp(s, 4, 6))); });
    },
    thought({ now, s }) {
      day(0.5); land(148); house(350, 220, 1.4, now, { lit: 0.6 }); const k = ramp(s, 3.6, 6); haze(120, 232, 100, 60, 1.1 * k, '240,90,60'); naaman(120, 230, 15, now, 7); for (let n = 0; n < 30; n++) { const q = (((now * 0.5 + RND[n + 500]) % 1) + 1) % 1; ell(120 + (RND[n + 530] - 0.5) * 70, 238 - q * 62, 2.2 * (1 - q) + 0.5, 3 * (1 - q) + 0.6); fill(`rgba(255,130,90,${0.95 * k * (1 - q)})`); } vision(200, 96, 112, 56, ramp(s, 0.4, 1.8) * (1 - 0.45 * k), () => { haze(200, 50, 100, 40, 1.2, '255,226,150'); elisha(164, 100, 11.5, now); motes(164, 88, 8, 60, -Math.PI * 0.8, -Math.PI * 0.2, now, 1, { n: 22, flow: 0.12 }); naaman(240, 116, 10, now, 7 * (1 - ramp(s, 2, 3.6))); for (let n = 0; n < 3; n++) { shape([[178, 100 + n * 5], [204, 88 + n * 6 + Math.sin(now * 3) * 3, 228, 108 + n * 5]]); ink(ELISHA, 0.9, 1.6); } });
    },
    rivers({ now, s }) {
      day(0.5); land(150); W.tufts(180, 100, now, 40, '150,170,120'); const k = ramp(s, 4, 7); wheels(lerp(262, 90, k), 268, 1.05, now, -1, k > 0 && k < 1 ? 1 : 0); naaman(lerp(268, 104, k), 224, 13.5, now, 7); haze(lerp(268, 104, k), 226, 80, 50, 0.9, '240,90,60'); W.dust(lerp(310, 160, k), 280, 80, now, k > 0 && k < 1 ? 1 : 0); vision(204, 98, 138, 60, ramp(s, 0.4, 2), () => { path([[60, 112], [96, 96], [120, 102], [166, 66], [196, 58], [226, 80], [262, 84], [300, 108], [350, 118], [350, 170], [60, 170]]); g.closePath(); fill('#3a4568'); ink('190,206,240', 0.9, 1.2); town(206, 124, 0.42, now, 1); for (const e of [0, 1]) { const y = 128 + e * 15; g.beginPath(); for (let n = 0; n <= 30; n++) g.lineTo(60 + n * 10, y + Math.sin(n * 0.5 + e * 2) * 4); ink('70,150,206', 1, 8); g.beginPath(); for (let n = 0; n <= 30; n++) g.lineTo(60 + n * 10, y - 2 + Math.sin(n * 0.5 + e * 2) * 4); ink('190,232,252', 0.9, 1.2); for (let n = 0; n < 8; n++) { const q = (((now * 0.12 + n / 8) % 1) + 1) % 1; ell(60 + q * 290, y + Math.sin(q * 15 + e * 2) * 4, 4, 1.2); fill('rgba(230,248,255,0.9)'); } } });
    },
    reason({ now, s }) {
      day(0.5); land(150); W.tufts(180, 100, now, 40, '150,170,120'); wheels(76, 262, 1.05, now, -1, 0); const t = ramp(s, 0, 2), k = ramp(s, 3.4, 5.8); men([[lerp(420, 268, t), 236], [lerp(446, 292, t), 256], [lerp(438, 300, t), 222], [lerp(470, 324, t), 242]], now, 1, 7); haze(196, 224, 90, 56, 1 * (1 - k), '240,90,60'); naaman(196, 224, 14.5, now, 7); say(256, 234, Math.PI, now, LAMP, ramp(s, 1.6, 2.4), 36, 16, 0.4); haze(196, 224, 80, 50, 0.7 * k, NAAMAN);
    },
    dips({ now, s }) {
      river(now); men([[326, 196], [344, 204], [364, 198], [384, 206]], now, 0.8, 5.6); const a = ramp(s, 0, 1.2), q = cl((s - 1.2) / 6.6) * 6, m = Math.min(5, Math.floor(q)), f = q >= 6 ? 0 : q - m, dip = Math.sin(f * Math.PI), x = lerp(320, 196, a), y = lerp(200, 226, a) + dip * 30; const left = 7 - (q >= 6 ? 6 : m + ramp(f, 0.4, 0.7)); g.save(); if (a >= 1) { g.beginPath(); g.rect(L, 0, R - L, 246); g.clip(); } naaman(x, y, 17, now, left); g.restore(); if (a >= 1) { ell(x, 246, 24, 5); fill('rgba(150,206,240,0.5)'); ring(x, 246, f, 1); ring(x, 246, cl(f * 1.4 - 0.4), 0.7); if (dip > 0.5) { ell(x, 254, 15, 9); fill(`rgba(${NAAMAN},0.3)`); } for (let n = 0; n < 8; n++) { const k = ramp(f, 0.5, 1); ell(x + (n - 3.5) * 9, 246 - Math.sin(k * Math.PI) * (12 + (n % 3) * 6), 1.8, 2.2); fill(`rgba(210,240,255,${k > 0 && k < 1 ? 0.95 : 0})`); } } for (let n = 0; n < 7; n++) { const on = n < Math.floor(q + 0.4); const X = 116 + n * 28; shape([[X - 11, 283], [X - 5, 277, X, 283], [X + 5, 288, X + 11, 281]]); ink('210,240,255', on ? 1 : 0.28, on ? 2.8 : 1.1); } // 第几次：水面上七道水圈，六道已亮
    },
    clean({ now, s }) {
      river(now); men([[326, 196], [344, 204], [364, 198], [384, 206]], now, 1, 5.6); const f = cl(s / 3), dip = Math.sin(f * Math.PI), k = ramp(s, 2.4, 5), y = 226 + dip * 34; above(196, 0.8 * k, now); haze(196, 216, 170, 90, 1.5 * k, '200,255,240'); g.save(); g.beginPath(); g.rect(L, 0, R - L, 246); g.clip(); naaman(196, y - 6 * k, 17 + 2 * k, now, 1 - ramp(f, 0.35, 0.6)); g.restore(); ell(196, 246, 26, 5); fill('rgba(150,206,240,0.55)'); ring(196, 246, cl(f * 1.3), 1); ring(196, 246, cl((s - 2) / 2), 1); for (let n = 0; n < 12; n++) { const T = -Math.PI * (n + 0.5) / 12, d = 34 + 8 * Math.sin(now * 1.5 + n); seg(196 + Math.cos(T) * d, 220 + Math.sin(T) * d, 196 + Math.cos(T) * (d + 14 * k), 220 + Math.sin(T) * (d + 14 * k), '220,255,244', 0.9 * k, 1.6); } for (let n = 0; n < 7; n++) { const on = n < 6 || f > 0.6; const X = 116 + n * 28; shape([[X - 11, 283], [X - 5, 277, X, 283], [X + 5, 288, X + 11, 281]]); ink('210,240,255', on ? 1 : 0.28, on ? 2.8 : 1.1); }
    },
    back({ now, s }) {
      day(0.65); land(148); W.far(148); house(334, 214, 1.4, now, { lit: 1 }); const t = ramp(s, 0, 3.2); elisha(300, 232, 14, now); wheels(lerp(-160, 34, t), 262, 0.95, now, 1, t < 1 ? 1 : 0); men(pts(14, lerp(-110, 100, t), 268, 60, 16, 8), now, 1, 5.6); naaman(lerp(-60, 196, t), 230, 14.5, now, 0); say(210, 226, 0, now, NAAMAN, ramp(s, 3.2, 4), 62, 16, 0.4); above(250, 0.6 * ramp(s, 3.6, 5.6), now);
    },
    refuse({ now, s }) {
      day(0.6); land(148); W.far(148); house(350, 214, 1.4, now, { lit: 1 }); elisha(318, 230, 14, now); naaman(88, 226, 13.5, now); const p = ramp(s, 0.6, 2.4) - ramp(s, 3.4, 5.6), X = lerp(140, 220, cl(p)); mat(X, 280, 130); silver(X - 34, 270, 1.05); gold(X + 8, 272, 1); clothes(X + 42, 274, 0.75, 4); say(306, 226, Math.PI, now, ELISHA, ramp(s, 2.6, 3.4), 52, 16, 0.4); say(100, 220, 0, now, NAAMAN, ramp(s, 0.4, 1.2) * (1 - ramp(s, 2.4, 3)), 50, 14, 0.4);
    },
    earth({ now, s }) {
      day(0.6); land(148); W.far(148); W.ground(200, '#4a382e'); const t = ramp(s, 0.4, 3.6); shape([[150, 284], [168, 256, 200, 262 + 8 * t], [236, 254, 252, 284]]); g.closePath(); fill('#6a4a34'); ink(EARTH, 1, 1.3); for (const [x, e] of [[92, 1], [312, -1]]) { donkey(x, 264, 1.15, e, now, { walk: 0 }); for (const o of [-1, 1]) { const u = x + o * 15; W.basket(u, 246, 0.72); g.globalAlpha = 1; shape([[u - 12, 231], [u, 231 - 15 * ramp(s, 1.4, 5), u + 12, 231]]); g.closePath(); fill('#7a553a'); ink(EARTH, 1, 1); } } for (let n = 0; n < 40; n++) { const e = n % 2 ? 1 : -1, q = (((now * 0.5 + RND[n]) % 1) + 1) % 1, k = s > 0.8 && s < 5.2 ? 1 : 0; ell(lerp(200, 200 + e * 104, q), lerp(260, 236, q) - Math.sin(q * Math.PI) * 40, 2, 1.8); fill(`rgba(200,150,104,${0.95 * k})`); } naaman(200, 222, 13, now); elisha(366, 214, 11, now); vision(200, 92, 66, 42, ramp(s, 4.4, 6), () => { shape([[166, 116], [176, 98, 200, 98], [226, 98, 236, 116]]); g.closePath(); fill('#6a4a34'); ink(EARTH, 1, 1.2); W.fire(200, 100, 0.8, now, 1); haze(200, 84, 40, 30, 0.8); });
    },
    rimmon({ now, s }) {
      // 临门的庙：亚兰的铁器时代神庙，石台阶、两根柱、平顶，屋里立着一块石头
      day(0.3); land(150); box(96, 74, 208, 126, '#3b3a56', STONE, 1, 1.6); box(86, 62, 228, 14, '#4c4a68', STONE, 1, 1.4); box(140, 92, 120, 108, '#1c1828', STONE, 1, 1.3); for (const x of [150, 238]) { box(x, 96, 12, 98, '#5a5674', STONE, 1, 1.2); box(x - 4, 90, 20, 7, '#6a6684', STONE, 1, 1); box(x - 4, 192, 20, 8, '#6a6684', STONE, 1, 1); } for (let n = 0; n < 6; n++) seg(98, 88 + n * 20, 138, 88 + n * 20, STONE, 0.35, 1), seg(262, 88 + n * 20, 302, 88 + n * 20, STONE, 0.35, 1); path([[182, 190], [184, 150], [188, 132], [204, 126], [213, 137], [216, 164], [219, 190]]); g.closePath(); fill('#66627e'); ink(STONE, 1, 1.4); haze(200, 160, 60, 60, 0.7, '255,170,100'); for (let n = 0; n < 4; n++) box(110 - n * 12, 200 + n * 10, 180 + n * 24, 10, '#444260', STONE, 0.9, 1.1); W.ground(240, '#2a2438'); const k = ramp(s, 1.6, 3.6), b = ramp(s, 4.6, 6.4); king(lerp(330, 214, k * 0) - 100, 226 + 14 * k, 13, now, ARAM); naaman(258, 226 + 14 * k, 13, now); shape([[242, 230 + 14 * k], [250, 236 + 14 * k, 246, 232 + 14 * k]]); ink(ARAM, 0.6, 2); haze(258, 242, 70, 40, 0.9 * b, '200,255,240'); motes(258, 230, 14, 150, -Math.PI * 0.62, -Math.PI * 0.2, now, b, { n: 30, flow: 0.1 }); elisha(372, 262, 10, now, b); say(362, 260, Math.PI, now, ELISHA, b, 50, 14, 0.4);
    },
    want({ now, s }) {
      day(0.5); land(148); W.far(148); house(66, 216, 1.3, now, { lit: 0.9 }); elisha(66, 206, 9, now, 0.8); const P = curve([96, 252], [180, 284], [300, 270], [R, 226]); road(P, 30, 22, 0.8); wheels(lerp(300, 372, cl(s / 7)), 236, 0.62, now, 1, 1); men([[lerp(262, 330, cl(s / 7)), 240], [lerp(248, 316, cl(s / 7)), 246]], now, 1, 4.6); const t = ramp(s, 3.6, 6.8), [x, y] = P(t * 0.27); geh(x, y - 10, 12.5, now); prints(P, t * 0.27, GEHAZI, 1.1, 0.03); vision(150, 98, 84, 46, ramp(s, 0.6, 2) , () => { silver(118, 120, 1.1); clothes(176, 122, 0.85, 5); });
    },
    down({ now, s }) {
      day(0.55); wild(150); road(curve([L, 270], [40, 280], [260, 278], [R, 250]), 36, 32, 0.8); const st = ramp(s, 0, 1.4), X = lerp(270, 304, st); wheels(X, 264, 1.15, now, 1, st < 1 ? 1 : 0); const j = ramp(s, 1.8, 3.2), m = ramp(s, 3.2, 4.8); naaman(lerp(lerp(X - 14, 236, j), 196, m), lerp(218, 244, j) - Math.sin(j * Math.PI) * 16, 13.5, now); const t = ramp(s, 0, 4.8); geh(lerp(-40, 108, t), 246, 12, now); prints((q) => [lerp(-60, 100, q), 270 - q * 2], t, GEHAZI, 1.1, 0.09); W.dust(lerp(-60, 70, t), 278, 60, now, t < 1 ? 0.9 : 0); say(184, 242, Math.PI, now, NAAMAN, ramp(s, 5, 5.8), 40, 14, 0.4);
    },
    lie({ now, s }) {
      day(0.5); wild(150); wheels(330, 264, 1.05, now, 1, 0); naaman(248, 240, 13.5, now); geh(112, 244, 12.5, now); say(124, 240, 0, now, GEHAZI, ramp(s, 0.4, 1.2), 72, 16, 0.4); const k = ramp(s, 4, 6); vision(176, 100, 116, 56, ramp(s, 1.2, 2.6), () => { house(108, 134, 0.5, now); elisha(118, 126, 7, now, 1 - 0.6 * k); fade(1 - 0.5 * k, () => { one(178, 118, '196,220,255', 7, 1, now); one(200, 124, '196,220,255', 7, 1, now); }); silver(244, 116, 0.75); clothes(244, 140, 0.55, 2); }); // 两个年轻人是编出来的：慢慢淡掉
    },
    bags({ now, s }) {
      day(0.5); wild(150); wheels(46, 252, 0.95, now, 1, 0); const a = ramp(s, 0, 2.2), t = ramp(s, 2.8, 6.6), P = (o) => lerp(150, 268, t) + o; naaman(96, 226, 12.5, now); silver(158, 272, 1.1, 1 - a); const u = P(40), v = P(96), bob = Math.sin(s * 7) * 2 * (t > 0 && t < 1 ? 1 : 0); fade(a, () => { bag(u, 240 + bob, 0.95); bag(v, 236 - bob, 0.95); clothes(u, 209 + bob, 0.55, 1); clothes(v, 205 - bob, 0.55, 1); }); men([[u - 4, 256], [v - 4, 252]], now, 1, 8.5); geh(P(-28), 240, 12.5, now); prints((q) => [lerp(150, P(90), q), 280], t, LAMP, 1, 0.08);
    },
    hide({ now, s }) {
      day(0.3); land(150); shape([[L, 226], [60, 190, 180, 204], [300, 214, R, 240], [R, 310], [L, 310]]); g.closePath(); fill('#363348'); ink(EARTH, 0.8, 1.3); house(150, 226, 1.7, now, { lit: 0.6 }); const a = ramp(s, 0.6, 3), b = ramp(s, 3.6, 6.6); for (const [e, o] of [[0, 0], [1, 0.3]]) { const q = ramp(a, o, 0.7 + o), x = lerp(250 + e * 38, 146 + e * 14, q), y = lerp(262, 222, q); if (q < 0.99) { bag(x, y, 0.9 - 0.3 * q); clothes(x, y - 36 + 12 * q, 0.5, 1); } } doorway(150, 226, 32, 44, 0.1); haze(150, 206, 30, 30, a, SILV); if (a > 0.95) { box(134, 183, 32, 43, `rgba(90,63,42,${ramp(s, 3, 3.6)})`, WOOD, ramp(s, 3, 3.6), 1.2); for (const x of [142, 150, 158]) seg(x, 184, x, 225, WOOD, 0.6 * ramp(s, 3, 3.6), 1); } geh(lerp(206, 188, a), lerp(248, 232, a), 12.5, now); men([[lerp(276, 430, b), 256 - 6 * b], [lerp(310, 462, b), 262 - 6 * b]], now, 1, 7.5);
    },
    where({ now, s }) {
      hut(now, 0.55); lamp(200, 176, now, 1, 1.1); box(176, 186, 48, 6, '#7a5638', WOOD, 1, 1.2); seg(184, 192, 180, 236, WOOD, 1, 2.6); seg(216, 192, 220, 236, WOOD, 1, 2.6); elisha(296, 218, 15, now); const t = ramp(s, 0, 1.8); geh(lerp(-30, 104, t), 224, 12.5, now); say(284, 212, Math.PI, now, ELISHA, ramp(s, 1.6, 2.4) * (1 - ramp(s, 3.6, 4.4)), 54, 16, 0.4); say(116, 220, 0, now, GEHAZI, ramp(s, 4, 4.8), 40, 14, 0.4); haze(104, 226, 60, 40, 0.9 * ramp(s, 4.4, 6), '20,14,30'); vision(118, 104, 74, 36, ramp(s, 4.6, 6), () => { bag(112, 114, 0.8); bag(136, 128, 0.8); clothes(80, 126, 0.5, 2); });
    },
    heart({ now, s }) {
      hut(now, 0.35); elisha(316, 222, 15, now); geh(88, 236, 12, now, 0.8); say(304, 218, Math.PI, now, ELISHA, ramp(s, 0, 0.8), 90, 20, 0.35); const k = ramp(s, 3, 4.4); vision(200, 104, 150, 62, ramp(s, 0.4, 1.8), () => { fade(1 - k, () => { chariot(268, 142, 0.72, now, { dir: 1, run: 0 }); naaman(214, 124, 9, now); geh(150, 126, 8, now); for (let n = 0; n < 9; n++) { const q = n / 9; ell(lerp(312, 182, q), 82 + Math.sin(q * 5) * 6, 2.2, 1.9); fill(`rgba(${ELISHA},${0.95 * ramp(s, 0.8 + n * 0.12, 1.2 + n * 0.12)})`); } haze(180, 92, 26, 20, 1, ELISHA); }); fade(k, () => { silver(94, 128, 0.9); clothes(146, 130, 0.6, 3); W.olive(196, 142, 0.7, now); W.vine(238, 142, 0.7, now); W.sheep(276, 138, 0.6, now); W.ox(318, 140, 0.45, 0); }); });
    },
    snow({ now, s }) {
      day(0.15); land(150); house(330, 216, 1.5, now, { lit: 0.7 }); elisha(330, 202, 10, now, 0.9); const t = ramp(s, 0, 4.4), x = lerp(300, 132, t), k = ramp(s, 1.4, 5); prints((q) => [lerp(300, 140, q), 270 - 4 * q], t, GEHAZI, 1.1, 0.06); haze(x, 240, 90, 60, 0.9 * k, '226,234,250'); geh(x, 240, 15, now); spots(x, 240, 15, 7 * k, '240,244,252'); for (let n = 0; n < 26; n++) { const q = (((now * 0.14 + RND[n + 400]) % 1) + 1) % 1; ell(x + (RND[n + 430] - 0.5) * 100, 170 + q * 90, 1.7, 1.7); fill(`rgba(240,246,255,${0.8 * k * Math.sin(q * Math.PI)})`); } fade(ramp(s, 4.6, 6.4), () => { bag(40, 284, 0.8); bag(76, 286, 0.8); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
