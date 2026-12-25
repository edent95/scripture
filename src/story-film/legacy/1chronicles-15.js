// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《历代志上》第 15 章故事版的画面：利未人照规矩用杠子把约柜抬进大卫城。
// 光：大卫 = 金加窄金额带，祭司 = 近白，利未六家各一色（哥辖 = 天蓝，米拉利 = 淡橙，革顺 = 嫩绿，以利撒反 = 淡紫，希伯仑 = 粉，乌薛 = 青），俄别以东 = 浅青，米甲 = 玫红，以色列人 = 蓝白。
// 上帝不画样子，只有从上面来的金光和约柜上的光。六家的人数：一点光是十个人。献祭只画站着的牛羊和坛上的火。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { EARTH, MICHAL, STONE, WOOD } from './2samuel-1.js';
import { chron } from './1chronicles-10.js';

const UZZAH = '240,206,150', OBED = '150,214,220', PRIEST = '244,244,250', LINEN = '232,236,250';
const SIX = [['150,196,255', 12], ['250,196,140', 22], ['176,226,150', 13], ['206,180,246', 20], ['250,176,200', 8], ['140,222,216', 11]];
const RND = (() => { const r = seeded(11015); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '替它搭了一座帐篷', set: 'pitch', dur: 7.5, p: {} },
  { at: '大卫说，除了利未人', set: 'only', dur: 7.5, p: {} },
  { at: '他把全以色列人都召集到', set: 'gather', dur: 7.5, p: {} },
  { at: '利未人一共来了六家', set: 'families', dur: 7, p: {} },
  { at: '哥辖家一百二十人', set: 'count', dur: 8, p: {} },
  { at: '又召来六家的首领', set: 'charge', dur: 7.5, p: {} },
  { at: '头一回抬约柜的不是他们', set: 'before', dur: 8, p: {} },
  { at: '把自己分别出来', set: 'wash', dur: 7.5, p: {} },
  { at: '用杠子把上帝的约柜扛在肩上', set: 'poles', dur: 8, p: {} },
  { at: '派出歌唱的人', set: 'appoint', dur: 7.5, p: {} },
  { at: '他们敲着铜钹', set: 'bronze', dur: 7, p: {} },
  { at: '八个人弹瑟', set: 'strings', dur: 8, p: {} },
  { at: '他也教人唱', set: 'teach', dur: 7.5, p: {} },
  { at: '七个祭司走在约柜前面吹号', set: 'seven', dur: 8, p: {} },
  { at: '欢欢喜喜地去俄别以东的家', set: 'fetch', dur: 7.5, p: {} },
  { at: '七头公牛、七只公羊', set: 'offer', dur: 7.5, p: {} },
  { at: '大卫穿着细麻布的外袍', set: 'linen', dur: 7.5, p: {} },
  { at: '以色列众人欢呼着', set: 'shout', dur: 8, p: {} },
  { at: '从窗户往外看', set: 'window', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

/** 还没有约柜的空帐篷，地面正中在 (x, y) */
export const emptyTent = ({ g, at, fill, ink, seg }, { quad, shape }) => (x, y, k) => at(x, y, 0, () => { g.scale(k, k); quad([[-60, 0], [-56, -72], [56, -72], [60, 0]], '#101530'); for (const e of [-1, 1]) { shape([[e * 58, -74], [e * 8, -74], [e * 26, -40, e * 38, 0], [e * 61, 0]]); g.closePath(); fill('#34406e'); ink('150,170,226', 1, 1.2); for (let n = 0; n < 4; n++) { seg(e * lerp(16, 58, n / 4), -72, e * lerp(42, 60, n / 4), -1, '120,104,178', 0.6, 1.4); } } shape([[-66, -70], [-58, -84, -50, -88], [0, -80, 50, -88], [58, -84, 68, -68], [0, -62, -66, -70]]); g.closePath(); fill('#5b4657'); ink('226,196,190', 1, 1.4); });

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, sky } = K;
  const S = chron(K), { above, ark, arkTent, box, cart, curve, dav, day, dots, fade, fire, folks, gone, haze, house, land, mat, mount, one, prints, pts, quad, road, shape, vision, who, words, zion } = S;
  /** 一幅织好的细麻布，对折搭在横杆上，底边有穗子 */
  const linen = (x, y, k, now, c = '#c9cfe2') => at(x, y, 0, () => { g.scale(k, k); const w = Math.sin(now * 1.2 + x) * 1.4; for (const e of [-1, 1]) seg(e * 36, -6, e * 36, 100, WOOD, 1, 2.6); seg(-40, -4, 40, -4, WOOD, 1, 3.4); shape([[-28, 0], [-27, 30, -28 + w, 58], [0, 61, 28 + w, 58], [28, 30, 28, 0]]); g.closePath(); fill('#8f99b8'); ink(LINEN, 0.8, 1); shape([[-28, -6], [0, -8, 28, -6], [29, 40, 27 + w, 78], [0, 82, -29 + w, 78], [-28, 40, -28, -6]]); g.closePath(); fill(c); ink(LINEN, 1, 1.3); for (const e of [-18, -7, 5, 17]) { shape([[e, -4], [e * 1.05, 40, e + w, 76]]); ink('110,122,166', 0.5, 1); } for (let n = 0; n < 12; n++) seg(-26 + n * 4.8 + w, 79, -26 + n * 4.8 + w * 1.4, 86, LINEN, 0.9, 1); });
  /** 以弗得：一块长方形的细麻布，两条肩带搭在横杆上，中间一条腰带 */
  const vest = (x, y) => { for (const e of [-1, 1]) seg(x + e * 34, y - 2, x + e * 34, y + 94, WOOD, 1, 2.4); seg(x - 38, y, x + 38, y, WOOD, 1, 3.2); for (const e of [-1, 1]) box(x + e * 17 - 3, y - 3, 6, 30, '#aab3cd', LINEN, 1, 1); box(x - 27, y + 26, 54, 40, '#dfe4f2', '255,255,255', 1, 1.3); for (let n = 1; n < 9; n++) seg(x - 27 + n * 6, y + 28, x - 27 + n * 6, y + 64, '110,122,166', 0.4, 0.8); box(x - 29, y + 42, 58, 7, '#8a7a4c', GOLD, 1, 1); for (let n = 0; n < 11; n++) seg(x - 25 + n * 5, y + 66, x - 25 + n * 5, y + 72, LINEN, 0.9, 1); };
  const empty = emptyTent(K, S);
  const LEAD = (n, a) => (a > 0.5 ? '255,238,200' : SIX[n % 6][0]);
  const carry = (x, y, k, now, step, glow = 1) => S.borne(x, y, k, now, glow, step);
  return {
    pitch({ now, s }) {
      const t = ramp(s, 0.4, 4), k = ramp(s, 4, 6.6); sky(1); land(170); zion(338, 176, 0.42, now, { lit: 0.8, wall: 1, house: 1 }); for (const e of [-1, 1]) { const q = cl(t * 2); seg(164 + e * 70, 236, 164 + e * 70, 236 - 92 * q, WOOD, 1, 4); } if (t > 0.4) { const q = ramp(t, 0.4, 1); g.save(); g.beginPath(); g.rect(L, 240 - 130 * q, R - L, 200); g.clip(); empty(164, 236, 1.3); g.restore(); } haze(164, 212, 60, 46, k); if (k > 0) { ell(164, 236, 22, 5); ink(GOLD, 0.8 * k, 1.4); } dav(262, 220, 13, now, { crown: 1 }); for (let n = 0; n < 6; n++) one([52, 66, 42, 280, 270, 60][n], [226, 240, 250, 240, 256, 210][n], LAMP, 6.4, 1, now); },
    only({ now, s }) {
      const t = ramp(s, 0.4, 4.4); sky(1); land(170); haze(250, 206, 130, 80, 1); ark(250, 244, 1.25, now, { glow: 1 }); dav(70, 196, 13, now, { crown: 1 }); words(84, 194, 180, 200, GOLD, now, 1 - ramp(s, 5, 6), 9, 14); for (let n = 0; n < 4; n++) { const e = n < 2 ? -1 : 1, x1 = 250 + e * (n % 2 ? 112 : 104), y1 = n % 2 ? 236 : 220; one(lerp(e < 0 ? 120 : 420, x1, t), lerp(262, y1, t), SIX[n][0], 9, 1, now); } folks(pts(15, 66, 254, 60, 12, 5), now, { r: 5.6, a: 0.6 }); above(250, 0.7 * ramp(s, 3.6, 6), now);
    },
    gather({ now, s }) {
      const t = ramp(s, 0, 6.6); day(0.4); land(124); zion(200, 176, 0.66, now, { lit: 1, wall: 1, house: 1, tent: 1 }); for (const [P, sd] of [[curve([-60, 236], [40, 210], [100, 226], [170, 212]), 0], [curve([460, 236], [360, 210], [300, 226], [230, 212]), 90], [curve([200, 330], [180, 290], [210, 260], [200, 222]), 180]]) { road(P, 34, 14, 0.6); for (let n = 0; n < 34; n++) { const q = cl(t * 1.35 - RND[n + sd] * 0.8); if (q <= 0) continue; const [x, y] = P(q * 0.95); one(x + (RND[n + sd + 40] - 0.5) * 26, y + (RND[n + sd + 300] - 0.5) * 17, LAMP, 5, 1, now); } } dav(200, 196, 11, now, { crown: 1 });
    },
    families({ now, s }) {
      sky(1); land(146); zion(200, 158, 0.34, now, { lit: 0.8, wall: 1, tent: 1 }); dav(200, 180, 12, now, { crown: 1 }); one(170, 184, PRIEST, 8, 1, now); one(230, 184, PRIEST, 8, 1, now); SIX.forEach(([c], n) => { const q = ramp(s, 0.2 + n * 0.4, 3.2 + n * 0.4), i = n % 3, r = (n / 3) | 0, x1 = 36 + i * 128 + r * 14, y1 = 222 + r * 32, x0 = i === 0 ? -80 : i === 2 ? 480 : x1, y0 = i === 1 ? 320 : y1, x = lerp(x0, x1, q), y = lerp(y0, y1, q); one(x, y - 7, c, 9.5, 1, now); for (let m = 0; m < 6; m++) one(x + 18 + m * 9, y - 14 + RND[n * 6 + m] * 18, c, 4.4, 1, now); });
    },
    count({ now, s }) {
      // 一点是十个人，照经文的数目
      sky(0.9); land(136); SIX.forEach(([c, N], n) => { const x = 40 + n * 64, t = ramp(s, 0.2 + n * 0.75, 2 + n * 0.75); haze(x, 206, 40, 70, 0.35 * t, c); one(x, 150, c, 10, 0.4 + 0.6 * t, now); for (let m = 0; m < N; m++) if (t * N > m) one(x - 13 + (m % 3) * 13 + (RND[m + n * 30] - 0.5) * 3, 256 - ((m / 3) | 0) * 11.4 + (RND[m + n * 30 + 200] - 0.5) * 2, c, 4.8, 1, now); });
    },
    charge({ now, s }) {
      const k = ramp(s, 1.4, 5.8); S.cedarRoom(now, { win: 330, view: () => { sky(1); S.tentTop(332, 142, 0.7, now, 1); } }); mat(200, 260, 200); dav(200, 186, 14, now, { crown: 1 }); one(158, 192, PRIEST, 9, 1, now); one(242, 192, PRIEST, 9, 1, now); SIX.forEach(([c], n) => { const x = 62 + n * 55, y = 240 + Math.abs(n - 2.5) * -4; words(200, 194, x, y - 8, GOLD, now + n, 1 - ramp(s, 5.4, 7), 6, 12); one(x, y, c, 10, 1, now); const a = ramp(k, n * 0.1, 0.4 + n * 0.1); haze(x, y, 32, 28, a, '255,248,226'); ring(x, y, 16, LINEN, 0.9 * a, 1.4); });
    },
    before({ now, s }) {
      // 上面是记得的那一回：车、牛、灭了的光；底下是还空着的两根杠子
      const k = ramp(s, 0.4, 3), w = ramp(s, 2.6, 4.4), d = ramp(s, 4.6, 7); sky(0.9); land(196); dav(62, 218, 13, now, { crown: 1 }); vision(210, 104, 176, 78, k, () => { g.fillStyle = '#1b2443'; g.fillRect(20, 20, 380, 170); g.fillStyle = '#3a3444'; g.fillRect(20, 136, 380, 60); at(150, 152, 0.09 * w, () => cart(0, 0, 0.82, now, { load: 1, gifts: 0, cows: 1, step: 1.6 })); one(146, 110, UZZAH, 8, 1 - w, now); if (w > 0) gone(146, 110, 8, UZZAH, w); }); S.dots((q) => [lerp(76, 116, q), lerp(206, 160, q)], k, GOLD, 5, 1.8); for (const e of [0, 13]) { box(150, 236 + e, 180, 5, '#b98a3c', '255,222,150', 0.4 + 0.6 * d, 1.2); } haze(240, 244, 120, 30, 0.8 * d); SIX.forEach(([c], n) => one(130 + n * 44, 218, c, 7, 1, now));
    },
    wash({ now, s }) {
      const t = ramp(s, 0.4, 5.6); sky(1); land(150); above(200, 0.6 * t, now); S.water(200, 236, 1.5, now); for (let n = 0; n < 24; n++) { const q = cl(t * 1.5 - (n / 24) * 0.5), c = n < 4 ? PRIEST : SIX[n % 6][0], P = curve([-50, 238], [70, 250], [150, 196], [200, 208]), Z = curve([200, 208], [250, 196], [300, 226], [272 + (n % 8) * 18 + RND[n] * 12, 186 + ((n / 8) | 0) * 22 + RND[n + 40] * 14]), [x, y] = q < 0.5 ? P(q * 2) : Z(q * 2 - 1), a = ramp(q, 0.5, 0.7); if (a > 0) haze(x, y, 20, 18, 0.7 * a, '255,248,226'); one(x, y, a > 0.5 ? '250,248,240' : c, 5.4, lerp(0.75, 1, a), now); } for (const [x, d] of [[40, 0], [96, 1.4]]) fade(1, () => linen(x, 156, 0.6, now + d));
    },
    poles({ now, s }) {
      const t = s / 8; day(0.5); land(186); K.hills(186, L, R, 0.7); road((q) => [lerp(L, R, q), 254], 34, 34, 0.6); const x = lerp(150, 226, t); haze(x, 176, 150, 90, 1); ark(x, 224, 1.35, now, { glow: 1.1 }); // 杠子两头各有几个人，整齐地走
      for (const e of [-1, 1]) for (let d = 0; d < 3; d++) for (const b of [0, 1]) one(x + e * (96 + d * 17) , 212 + b * 17 - Math.abs(Math.sin(s * 3 + b)) * 2, SIX[(d * 2 + b + (e > 0 ? 3 : 0)) % 6][0], 8, 1, now); for (const e of [-1, 1]) for (const b of [0, 1]) box(e < 0 ? x - 142 : x + 60, 219 + b * 10, 82, 4, '#b98a3c', '255,222,150', 1, 1); for (let n = 0; n < 11; n++) one(x - 196 - n * 13, 232 + (n % 3) * 9, SIX[n % 6][0], 5.4, 1, now); prints((q) => [lerp(L, x - 80, q), 262], 1, LAMP, 0.9, 0.03);
    },
    appoint({ now, s }) {
      sky(1); land(156); S.tentTop(338, 160, 1.3, now, 1); haze(200, 236, 190, 40, 0.5); [0, 1, 2, 3, 4].forEach((n) => { const x = 62 + n * 69, a = ramp(s, 0.4 + n * 0.7, 1.8 + n * 0.7); fade(0.3 + 0.7 * a, () => { if (n % 4 === 0) S.harp(x, 260, 0.82, now, a); else if (n === 2) S.cymbals(x, 238, 1.05, 0.5 + 0.5 * Math.sin(s * 5)); else S.lyre(x, 260, 0.86, now, a); }); S.airs(x, 214, now + n * 0.4, ramp(s, 1.6 + n * 0.7, 2.6 + n * 0.7), -1.57, GOLD, 26); one(lerp(200, x - 28, a), lerp(176, 240, a), SIX[n][0], 8, 1, now); }); dav(200, 176, 13, now, { crown: 1 });
    },
    bronze({ now, s }) {
      const h = (n) => 0.5 + 0.5 * Math.sin(s * 5 - n * 0.6); sky(1); land(196); [78, 200, 322].forEach((x, n) => { const y = 172 + (n % 2) * -14; haze(x, y, 80, 70, 0.8 * (1 - h(n))); S.cymbals(x, y, 2.5, h(n)); for (let m = 0; m < 26; m++) { const q = (now * 0.45 + RND[m + n * 26]) % 1, d = -Math.PI * (0.08 + 0.84 * RND[m + n * 26 + 100]), u = 34 + q * 44; ell(x + Math.cos(d) * u, y + Math.sin(d) * u, 1.9, 1.9); fill(`rgba(${GOLD},${0.9 * Math.sin(Math.PI * q)})`); } one(x + 46, y + 72, SIX[n][0], 11, 1, now); });
    },
    strings({ now, s }) {
      // 上排八架瑟，声音往高处；下排六张琴，声音贴着地
      const a = ramp(s, 0.2, 2.4), b = ramp(s, 3, 5.2); sky(1); land(176); for (let n = 0; n < 8; n++) { const x = 32 + n * 48; fade(0.25 + 0.75 * a, () => S.harp(x, 186, 0.62, now + n, a)); S.airs(x, 140, now + n * 0.3, a, -1.57, '236,240,255', 34); one(x - 21, 180, SIX[n % 6][0], 5.6, 1, now); } for (let n = 0; n < 6; n++) { const x = 54 + n * 62; fade(0.25 + 0.75 * b, () => S.lyre(x, 258, 0.8, now + n, b)); one(x - 26, 252, SIX[n][0], 6.4, 1, now); S.airs(x + 20, 246, now + n * 0.4, b, 0, '240,190,110', 16); }
    },
    teach({ now, s }) {
      // 他先唱，歌声一串光点飘过去；听见的人一个接一个跟着亮、跟着唱
      const t = ramp(s, 0.6, 6.4); sky(1); land(166); haze(70, 210, 90, 80, 0.9); who(70, 214, 15, now, '255,226,170'); S.lyre(40, 262, 0.7, now, 1); for (const [y, up, n] of [[190, 34, 13], [220, 20, 12], [252, 8, 11]]) words(88, 212, 232, y, GOLD, now + up, 1, n, up); for (let n = 0; n < 15; n++) { const x = 222 + (n % 5) * 38 + RND[n] * 12, y = 184 + ((n / 5) | 0) * 36 + RND[n + 30] * 8, a = ramp(t, (n / 15) * 0.8, (n / 15) * 0.8 + 0.12); haze(x, y, 26, 22, 0.8 * a); one(x, y, LEAD(n, a), lerp(5, 8, a), lerp(0.35, 1, a), now); }
    },
    seven({ now, s }) {
      const t = s / 8, x = lerp(60, 104, t), a = ramp(s, 1, 3); day(0.36); land(150); road((q) => [lerp(L, R, q), 244], 60, 60, 0.45); carry(x, 236, 0.92, now, s * 3.4); for (const [dx, dy, c] of [[-64, -56, UZZAH], [64, -56, UZZAH], [-76, 26, OBED], [70, 26, UZZAH]]) { who(x + dx, 226 + dy, 7, now, c); seg(x + dx + 10, 236 + dy, x + dx + 10, 200 + dy, WOOD, 1, 2.6); } for (let n = 0; n < 7; n++) { const u = x + 142 + (n % 4) * 42 + (n > 3 ? 20 : 0), v = n > 3 ? 254 : 206; one(u, v, PRIEST, 7.4, 1, now); S.trumpet(u + 6, v - 5, 0.52, -0.55); S.airs(u + 34, v - 24, now + n * 0.2, a, -0.55, GOLD, 22); }
    },
    fetch({ now, s }) {
      const t = ramp(s, 0, 5.4); day(0.56); land(138); zion(58, 158, 0.36, now, { lit: 0.8, wall: 1, tent: 1 }); house(332, 214, 1.1, now, { lit: 1 }); haze(332, 196, 80, 60, 0.9); ark(332, 232, 0.52, now, { glow: 1 }); who(376, 238, 9, now, OBED); const P = curve([70, 172], [90, 226], [160, 246], [280, 240]); road(P, 14, 36, 0.7); for (let n = 0; n < 24; n++) { const q = cl(t * 0.96 - 0.03 - n * 0.026), [x, y] = P(q); if (q > 0) one(x + (RND[n] - 0.5) * 8, y + (RND[n + 40] - 0.5) * 26 - Math.abs(Math.sin(s * 4 + n)) * 5, n < 9 ? '236,220,190' : LAMP, n < 9 ? 7 : 5.4, 1, now); } const [u, v] = P(t * 0.98); dav(u, v - 6 - Math.abs(Math.sin(s * 4)) * 5, 12, now, { crown: 1 });
    },
    offer({ now, s }) {
      const k = ramp(s, 1.4, 5); sky(1); land(140); above(200, 0.75 * k, now); S.stoneAltar(200, 206, 1.1, now, { fire: 0.3 + 0.7 * k, smoke: k }); carry(56, 190, 0.5, now, 0); for (let n = 0; n < 7; n++) { const a = ramp(s, n * 0.3, 0.8 + n * 0.3); fade(a, () => S.bull([22, 66, 110, 152, 40, 88, 134][n], n > 3 ? 268 : 240, 0.5, 0)); fade(a, () => S.ram([252, 292, 332, 372, 272, 314, 356][n], n > 3 ? 266 : 240, 0.7, 0)); } dav(290, 184, 11, now, { crown: 1 }); one(162, 190, PRIEST, 7, 1, now); one(238, 190, PRIEST, 7, 1, now);
    },
    linen({ now, s }) {
      const k = ramp(s, 2.6, 5); sky(1); land(214); haze(200, 150, 180, 90, 0.5, LINEN); for (let n = 0; n < 4; n++) { const a = ramp(s, 0.2 + n * 0.35, 1.4 + n * 0.35), x = [94, 186, 22, 364][n]; fade(a, () => linen(x, n === 1 ? 84 : 112, n === 1 ? 1.3 : 0.9, now + n * 0.4, n === 1 ? '#dfe4f2' : '#aab3cd')); } fade(k, () => { haze(282, 146, 60, 50, 1); vest(282, 108); }); dav(232, 238, 14, now, { crown: 1 }); SIX.slice(0, 3).forEach(([c], n) => one([22, 94, 364][n], 236, c, 8, 1, now));
    },
    shout({ now, s }) {
      const t = s / 8, J = (n) => -Math.abs(Math.sin(s * 4 + n * 1.1)) * 8; day(0.5); land(132); zion(352, 156, 0.44, now, { lit: 1, wall: 1, house: 1, tent: 1 }); const x = lerp(104, 176, t); haze(x, 186, 130, 70, 1); carry(x, 214, 0.86, now, s * 3.4); dav(x + 122, 190 + J(0) * 1.3, 13, now, { crown: 1 }); folks(pts(26, 200, 156, 200, 9, 3).filter(([u]) => Math.abs(u - x) > 58 && u < 300).map(([u, v], n) => [u, v + J(n)]), now, { r: 4.8 }); folks(pts(44, 200, 256, 214, 11, 9).map(([u, v], n) => [u, v + J(n)]), now, { r: 5.6 }); S.shofar(34, 204, 0.72, -0.3, 1, now); S.trumpet(18, 180, 0.7, -0.5); S.cymbals(x - 96, 178, 0.8, 0.5 + 0.5 * Math.sin(s * 6)); for (let n = 0; n < 7; n++) S.airs(30 + n * 56, 236, now + n * 0.3, ramp(s, 0.4, 2), -1.57, GOLD, 26);
    },
    window({ now, s }) {
      const t = ramp(s, 0.2, 5.4), k = ramp(s, 3.6, 6.6), a = s * 2.6; S.cedarRoom(now, { win: 212, view: () => { box(150, 50, 130, 60, '#26335c'); box(150, 104, 130, 60, '#1a2444'); ark(lerp(180, 202, t), 124, 0.22, now, { glow: 1 }); for (let n = 0; n < 9; n++) one(172 + RND[n] * 80, 126 + RND[n + 9] * 8 - Math.abs(Math.sin(s * 4 + n)) * 2, SIX[n % 6][0], 2.2, 1, now); const u = lerp(206, 224, t) + Math.cos(a) * 7, v = 102 - Math.sin(s * 5) ** 2 * 7; one(u, v, GOLD, 4.4, 1, now); S.crown(u, v - 5, 0.5, 1); } }); haze(212, 104, 60, 50, 0.5); haze(172, 178, 80, 66, 0.9 * k, '70,74,120'); who(lerp(120, 172, ramp(s, 0, 1.8)), 178, lerp(14, 12.5, k), now, MICHAL, lerp(1, 0.6, k)); for (let n = 0; n < 6; n++) { const q = n / 5; ell(lerp(182, 206, q), lerp(164, 140, q), 1.5, 1.5); fill(`rgba(${MICHAL},${0.8 * (1 - k)})`); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
