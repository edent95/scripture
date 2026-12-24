// 《尼希米记》第 9 章故事版的画面：禁食认罪的一天，和利未人从天地说起的长祷告。人物颜色与布景见 nehemiah-1.js。
// 回顾历史的几刻整屏换到前面各书的布景：海 exodus-15、云柱火柱 exodus-13、西奈与牛犊 exodus-32；亚伯兰 金，摩西 金加杖，以色列人 蓝白，埃及人 红。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { pillarProps } from './exodus-13.js';
import { seaProps } from './exodus-15.js';
import { calfProps } from './exodus-32.js';
import { FOE, LEVI, RND, walls } from './nehemiah-1.js';

export const BEATS = [
  { at: '穿着麻布，身上带着尘土', set: 'sackcloth', dur: 7.5, p: {} },
  { at: '读了白天的四分之一', set: 'quarters', dur: 8, p: {} },
  { at: '利未人站在台上大声呼求', set: 'stairs', dur: 7.5, p: {} },
  { at: '你造了天，天上的天', set: 'made', dur: 8, p: {} },
  { at: '你拣选了亚伯兰', set: 'abram', dur: 8, p: {} },
  { at: '在埃及受的苦', set: 'egypt', dur: 7, p: {} },
  { at: '你在他们面前把海劈开', set: 'sea', dur: 8, p: {} },
  { at: '白天你用云柱引导', set: 'pillar', dur: 8, p: {} },
  { at: '你降在西奈山上', set: 'sinai', dur: 7.5, p: {} },
  { at: '你从天上赐饼给他们', set: 'bread', dur: 8, p: {} },
  { at: '为自己铸了一头牛犊', set: 'calf', dur: 7, p: {} },
  { at: '可是你是饶恕人的上帝', set: 'mercy', dur: 8, p: {} },
  { at: '四十年在旷野', set: 'forty', dur: 7.5, p: {} },
  { at: '子孙多得像天上的星星', set: 'landed', dur: 8, p: {} },
  { at: '把你的律法扔在背后', set: 'behind', dur: 7, p: {} },
  { at: '你就把他们交在敌人手里', set: 'cycle', dur: 8, p: {} },
  { at: '你就把他们交在列国之民手里', set: 'nations', dur: 7.5, p: {} },
  { at: '利未人说到了今天', set: 'today', dur: 7, p: {} },
  { at: '我们今天是奴仆', set: 'servants', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, moon, seg, sky } = K;
  const W = walls(K), X = calfProps(K), SEA = seaProps(K), { column } = pillarProps(K), { U, above, box, curve, day, fade, haze, land, motes, one, portal, prints, run, say, shape } = W;
  const rnd = (n) => RND[((Math.round(n) % 1200) + 1200) % 1200], DUST = '196,176,150', SAND = '206,170,120';
  const each = (n0, y0, y1, f) => { for (let n = 0; n < n0; n++) { const v = n / n0, y = lerp(y0, y1, v) + 6 * rnd(n + 99), x = 200 + (rnd(n) - 0.5) * lerp(640, 960, v); f(x, y, n, lerp(3.8, 5.8, v), n % 3 === 1 ? '250,216,226' : LAMP); } };
  /** 利未人站的石阶台 */
  const steps = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (let r = 0; r < 4; r++) for (let n = 0, w = 132 - r * 22; n < 6 - r; n++) { const u = w / (6 - r); box(-w / 2 + n * u, -9 - r * 9, u, 9, (n + r) % 2 ? '#3f496a' : '#48526f', '198,206,226', 0.85, 0.9); } });
  const fall = (now, n0, a, y0, y1, c) => { for (let n = 0; n < n0; n++) { const q = (now * 0.12 + rnd(n)) % 1, x = L + rnd(n + 200) * (R - L); ell(x + 6 * Math.sin(now + n), lerp(y0, y1, q), 1.3, 1.1); fill(`rgba(${c},${a * Math.sin(Math.PI * q)})`); } };
  return {
    sackcloth({ now, s }) {
      const t = ramp(s, 0.2, 6); sky(0.7); land(116); run(-420, 820, 162, 78, 1, { seed: 5 }); each(48, 192, 250, (x, y, n, r, c) => one(x, y + 5 * t, n % 2 ? c : DUST, r, lerp(1, 0.5, t), now)); for (let n = 0; n < 7; n++) { const x = -60 + n * 86 + 20 * rnd(n), a = ramp(t, n * 0.06, n * 0.06 + 0.3); fade(a, () => W.folded(x, 272, 0.8, '#4a3c34', DUST)); } fall(now, 90, 0.9 * t, 60, 270, DUST);
    },
    quarters({ now, s }) {
      // 太阳走过第一个四分之一：读；第二个四分之一：俯伏认罪
      const q = cl(s / 7.4), th = Math.PI * (1 - q * 0.5), x = 200 + Math.cos(th) * 190, y = 114 - Math.sin(th) * 88, dn = ramp(q, 0.5, 0.7); day(lerp(0.3, 0.95, q)); haze(x, y, 80, 66, 1.1); ell(x, y, 11, 11); fill('#f8dc94'); above(200, 0.4 * dn, now); land(120); steps(200, 200, 1); haze(200, 128, 70, 46, 0.9 * (1 - 0.6 * dn)); U.scroll(200, 134, 90, 48, { t: 1 }); for (const u of [-58, 58]) one(200 + u, 150, LEVI, 7.5, 1, now); each(54, 214, 258, (X0, Y, n, r, c) => { haze(X0, Y + 6, 14, 5, 0.5 * dn, c); ell(X0, Y + 8 * dn, lerp(r, r * 1.7, dn), lerp(r, r * 0.55, dn)); fill(`rgba(${c},${lerp(1, 0.75, dn)})`); });
    },
    stairs({ now, s }) {
      const t = ramp(s, 0.4, 5); sky(0.8); above(200, t, now); land(160); steps(200, 246, 2.1); [[96, 208], [128, 190], [160, 170], [200, 152], [150, 208], [240, 170], [272, 190], [304, 208]].forEach(([x, y], n) => { const a = ramp(t, n * 0.05, n * 0.05 + 0.4); one(x, y, LEVI, 9, lerp(0.5, 1, a), now); say(x, y, -Math.PI / 2 + (x - 200) * 0.004, now + n * 0.4, LEVI, a, 64, 12, 0.35); }); each(26, 256, 270, (x, y, n, r, c) => one(x, y + 6 * (1 - t), c, r, lerp(0.5, 1, t), now));
    },
    made({ now, s }) {
      // 黑暗里先有天和星，再有海、有地、有活物
      const t = cl(s / 7.4), a = ramp(t, 0.05, 0.4), b = ramp(t, 0.3, 0.55), c = ramp(t, 0.5, 0.75), d = ramp(t, 0.68, 0.95); g.fillStyle = '#05070f'; g.fillRect(L, -500, R - L, 1300); fade(a, () => sky(1)); above(200, 0.9 * a, now); for (let n = 0; n < 130; n++) { const q = ramp(a, rnd(n) * 0.7, rnd(n) * 0.7 + 0.3), x = L + rnd(n + 200) * (R - L), y = -80 + rnd(n + 400) * 210; ell(x, y, 1.3 + rnd(n + 60), 1.3 + rnd(n + 60)); fill(`rgba(240,244,255,${q * (0.65 + 0.35 * Math.sin(now * 2 + n))})`); } fade(a, () => moon(300, 46, 0.9, 0)); if (b > 0) fade(b, () => { g.fillStyle = '#16315a'; g.fillRect(L, 170, R - L, 700); for (let r = 0; r < 14; r++) { g.beginPath(); for (let x = L; x <= R; x += 12) g.lineTo(x, 172 + r * r * 0.7 + 2.4 * Math.sin(x * 0.04 + r * 2 + now)); K.ink('150,196,240', 0.55, 1); } }); if (c > 0) { const h = lerp(40, 0, c); shape([[-60, 300], [-20, 214 + h, 40, 196 + h], [100, 160 + h, 150, 182 + h], [190, 200 + h, 236, 216 + h], [280, 240 + h, 300, 300]]); g.closePath(); fade(c, () => { fill('#25423a'); K.ink('150,206,150', 1, 1.4); }); } fade(d, () => { W.oak(60, 208, 0.9, now); W.olive(118, 190, 0.85, now); W.palm(164, 200, 44); W.ox(96, 232, 0.5, now); W.sheep(150, 226, 0.5, now); W.sheep(174, 232, 0.45, now + 1); for (let n = 0; n < 4; n++) { const x = 300 + n * 26, y = 218 + (n % 2) * 14 - 8 * Math.abs(Math.sin(now * 1.4 + n)); shape([[x - 11, y], [x, y - 7, x + 9, y], [x + 15, y - 5], [x + 14, y + 5], [x + 9, y], [x, y + 6, x - 11, y]]); g.closePath(); fill('#5a86b4'); K.ink('210,230,255', 1, 1); } for (let n = 0; n < 5; n++) { const x = 200 + n * 24 + 20 * Math.sin(now * 0.3), y = 110 + 9 * (n % 2), w = 5 * Math.sin(now * 5 + n); shape([[x - 9, y - w], [x - 4, y - 2 - w * 0.3, x, y], [x + 4, y - 2 - w * 0.3, x + 9, y - w]]); K.ink('236,240,255', 1, 1.5); } });
    },
    abram({ now, s }) {
      // 右边大河旁的吾珥，左边迦南的山地；他一路走过去，走到了，天上的星一片亮
      const t = ramp(s, 0.4, 6.4); sky(1); for (let n = 0; n < 90; n++) { const q = ramp(t, 0.6 + rnd(n) * 0.25, 0.75 + rnd(n) * 0.25); ell(-60 + rnd(n + 100) * 300, -10 + rnd(n + 200) * 110, 1.7, 1.7); fill(`rgba(255,240,206,${q})`); } land(130); for (let n = 0; n < 4; n++) box(318 + n * 11, 134 - n * 13, 104 - n * 22, 13, '#6a4a3a', '226,176,130', 1, 1.1); box(364, 96, 12, 38, '#8a6048', '226,176,130', 1, 1); for (let n = 0; n < 7; n++) seg(364, 101 + n * 5, 376, 101 + n * 5, '226,176,130', 0.7, 0.8); for (const [x, y] of [[306, 156], [340, 164], [382, 158]]) U.house(x, y, 30, 20, 0.8); for (const d of [0, 5, 10]) { g.beginPath(); for (let x = 270; x <= R; x += 8) g.lineTo(x, 184 + d + 6 * Math.sin(x * 0.04) + (x - 270) * 0.06); K.ink('120,176,232', 0.9, 1.8); } fade(lerp(0.55, 1, t), () => { W.mount(20, 118, 190, 196, '#2c4438', '150,206,150'); W.mount(110, 140, 150, 206, '#27402f', '150,206,150'); W.oak(66, 206, 1, now); }); const P = curve([330, 172], [250, 160], [230, 250], [112, 184]); prints(P, t, GOLD, 1.1, 0.05); const [hx, hy] = P(cl(t + 0.14)); haze(hx, hy - 70, 50, 60, 1.1); one(...P(t), GOLD, 10, 1, now); one(...P(cl(t - 0.07)), '250,206,218', 7.5, t > 0.07 ? 1 : 0, now); above(90, 0.8 * ramp(t, 0.6, 1), now);
    },
    egypt({ now, s }) {
      const t = ramp(s, 0.4, 6); sky(0.8); land(150); X.pyramid(330, 152, 0.8); X.pyramid(250, 152, 0.5); X.stack(150, 206, 7, Math.max(1, Math.round(1 + 6 * t))); X.mudpit(330, 226, 56, 15, now); for (let n = 0; n < 16; n++) { const q = (now * 0.1 + n / 16) % 1, x = lerp(320, 96, q), y = 232 + 12 * Math.sin(n * 2); one(x, y, LAMP, 5, lerp(0.8, 0.42, t), now); box(x - 6, y - 15, 13, 7, '#8a5a40', '236,180,130', 1, 0.9); } for (const x of [70, 214, 372]) X.boss(x, 262, 1, now, x > 200 ? -1 : 1); say(150, 240, -Math.PI / 2, now, LAMP, t, 120, 20, 0.5); above(150, 0.6 * ramp(t, 0.5, 1), now);
    },
    sea({ now, s, half }) {
      const o = ramp(s, 0.2, 3), t = ramp(s, 2.2, 7.4); sky(0.7); above(200, 0.8, now); SEA.parted(now, o, 0.4, half); for (let n = 0; n < 60; n++) { const q = cl(t * 1.5 - rnd(n) * 0.5), z = lerp(1.15, 0.12, q); if (o < 0.6) continue; const x = 200 + (rnd(n + 60) - 0.5) * 190 * z, y = 134 + 140 * z; one(x, y, n === 0 ? GOLD : LAMP, 1.4 + 5 * z, ramp(o, 0.6, 1) * cl(q * 8 + 0.2), now); }
    },
    pillar({ now, s }) {
      // 白天是云柱，太阳落下去，同一根柱子成了火
      const n = ramp(s, 2.6, 5.4), t = cl(s / 7.6); day(0.9 * (1 - n)); land(150); W.mount(-40, 104, 220, 156); W.mount(420, 96, 240, 156); if (n > 0) haze(270, 130, 210, 120, 1.2 * n, '255,150,80'); column(280, 178, 170, 30, now, n, 1); for (let m = 0; m < 58; m++) { const x = lerp(-120, 30, t) + (rnd(m) * 220), y = 196 + rnd(m + 70) * 60; one(x, y, LAMP, 4.6, 1, now); } for (let m = 0; m < 4; m++) W.donkey(lerp(-60, 60, t) + m * 46, 262, 0.6, 1, now, { walk: 1 }); one(lerp(200, 236, t), 214, GOLD, 9, 1, now);
    },
    sinai({ now, s }) {
      const t = ramp(s, 0.2, 5); sky(1); above(200, t, now); land(176); X.sinai(200, 182, 270, 128, now, { cloud: t, fire: 0.9 * t, smoke: t, bolts: 0.6 * t, shake: 0.3 * t }); for (let n = 0; n < 60; n++) { const x = 200 + (rnd(n) - 0.5) * 780, y = 212 + rnd(n + 60) * 46; one(x, y, LAMP, 4.6, lerp(0.5, 1, t), now); } one(200, 192, GOLD, 9, 1, now); for (const e of [-1, 1]) fade(ramp(t, 0.4, 1), () => X.slab(e < 0 ? 152 : 244, e < 0 ? 246 : 252, 0.62, { lit: 1, tilt: e * 0.12, face: e > 0 ? 1 : 0 }));
    },
    bread({ now, s }) {
      // 先是夜里落下白的薄片，再是磐石里出水
      const t = ramp(s, 0.2, 3.4), w = ramp(s, 3.2, 6.8); day(0.5 * w); above(140, 0.6, now); land(140); for (const [x, y] of [[-80, 172], [0, 166], [84, 172], [168, 166]]) X.longTent(x, y, 0.8, 0.8); for (let n = 0; n < 90; n++) { const q = (now * 0.2 + rnd(n)) % 1, x = -300 + rnd(n + 90) * 540; X.flake(x, lerp(-40, 190 + 70 * rnd(n + 180), q), 3.4, now + n, (1 - 0.7 * w) * Math.min(1, (1 - q) * 6)); } for (let n = 0; n < 70; n++) X.flake(-300 + rnd(n + 300) * 540, 192 + rnd(n + 400) * 70, 3.6, n, ramp(t, rnd(n) * 0.6, rnd(n) * 0.6 + 0.4)); at(340, 214, 0, () => { K.path([[-92, 0], [-84, -20], [-62, -30], [-56, -56], [-34, -64], [-26, -90], [-4, -84], [12, -102], [30, -78], [48, -74], [56, -44], [78, -34], [92, 0]]); g.closePath(); fill('#3c3a4e'); K.ink(SAND, 1, 1.6); K.path([[-34, -64], [-20, -52], [-26, -26], [-10, 0]]); K.ink(SAND, 0.5, 1.1); K.path([[30, -78], [22, -56], [40, -36], [34, 0]]); K.ink(SAND, 0.5, 1.1); K.path([[-56, -56], [-46, -34], [-62, -30]]); K.ink(SAND, 0.5, 1.1); K.path([[56, -44], [40, -36]]); K.ink(SAND, 0.5, 1.1); K.path([[2, -78], [8, -62], [0, -42], [-16, -46], [-12, -60]]); g.closePath(); fill('#0e1226'); K.ink(SAND, 0.8, 1.1); }); if (w > 0) { for (let m = 0; m < 6; m++) { g.beginPath(); for (let k = 0; k <= 14; k++) { const u = (k / 14) * w; g.lineTo(334 - m * 2.6 - u * u * 60 + 2 * Math.sin(k + now * 5 + m), 160 + u * 92); } K.ink(m % 2 ? '170,214,255' : '104,164,230', 1, 2.2); } W.pool(268, 256, 76 * w, 13 * w, now); } for (let n = 0; n < 16; n++) { const a = lerp(-120 + n * 15, -20 + n * 12, w); one(a + 14 * rnd(n), 232 + 34 * rnd(n + 30), n % 3 === 1 ? '250,216,226' : LAMP, 5.4, 1, now); } one(226, 206, GOLD, 9, w, now);
    },
    calf({ now, s }) {
      const t = ramp(s, 0.2, 5.4); sky(0.9); land(160); X.sinai(20, 164, 170, 100, now, { cloud: 1, fire: 0.2 }); X.plinth(236, 208, 1.3); fade(ramp(s, 0, 1.6), () => X.calf(236, 202, 1.3, { now, heat: 1 - t })); haze(236, 170, 130, 80, 0.8 * t, '255,190,90'); W.fire(130, 226, 0.7, now); for (let n = 0; n < 44; n++) { const a = rnd(n) * 6.28, d = lerp(1.9, 1, t) * (0.9 + 0.5 * rnd(n + 50)), x = 236 + Math.cos(a) * 130 * d, y = 232 + Math.sin(a) * 26 * d; if (y > 212) one(x, y - 4 * Math.abs(Math.sin(now * 3 + n)) * t, LAMP, 5, 0.85, now); }
    },
    mercy({ now, s }) {
      // 营地暗着，柱子没有走开，光一顶顶帐篷照过去
      const t = ramp(s, 0.4, 6.6); sky(1); land(140); above(200, 0.8 * t, now); haze(200, 120, 220 * t + 20, 120, 1.1, '255,170,90'); column(200, 172, 170, 30, now, 1, 1); [[60, 182], [132, 200], [268, 200], [340, 182], [-40, 196], [440, 196], [96, 238], [304, 238], [-110, 236], [510, 236], [200, 244]].forEach(([x, y], n) => { const a = ramp(t, Math.abs(x - 200) / 700, Math.abs(x - 200) / 700 + 0.45); X.longTent(x, y, 1, lerp(0.05, 1, a)); for (const u of [-14, 0, 14]) one(x + u, y + 12 + (u ? 0 : 5), LAMP, 4.6, lerp(0.25, 1, a), now); });
    },
    forty({ now, s }) {
      const t = cl(s / 7.4), a = (t * 4.6) % 1, th = Math.PI * (1 - a); day(t >= 1 ? 0.5 : 0.15 + 0.7 * Math.sin(th)); { const x = 200 + Math.cos(th) * 190, y = 100 - Math.sin(th) * 74; haze(x, y, 60, 50, 1); ell(x, y, 10, 10); fill('#f8dc94'); } const off = t * 520; for (let n = 0; n < 9; n++) { const x = ((n * 170 - off * 0.5) % 1530 + 1530) % 1530 - 560; W.mount(x, 104 + 26 * rnd(n), 200, 152); } land(150); for (let n = 0; n < 26; n++) { const x = ((n * 52 - off) % 1352 + 1352) % 1352 - 480; X.shrub(x, 172 + 90 * rnd(n), 0.8); } prints((u) => [lerp(-420, 330, u), 232 + 4 * Math.sin(u * 40 - off * 0.03)], 1, LAMP, 1, 0.022); for (let n = 0; n < 40; n++) one(60 + rnd(n) * 260, 196 + rnd(n + 40) * 34 - 1.6 * Math.abs(Math.sin(now * 4 + n)), n % 3 === 1 ? '250,216,226' : LAMP, 4.8, 1, now); for (let n = 0; n < 3; n++) W.donkey(110 + n * 80, 236, 0.62, 1, now, { walk: 1 }); column(372, 172, 150, 24, now, 0.35, 1); [104, 200, 296].forEach((x, n) => W.folded(x, 272, 0.62, ['#8a6a4c', '#5a6a8a', '#8a5a5a'][n], '255,226,180'));
    },
    landed({ now, s }) {
      const t = ramp(s, 0.4, 7); day(0.5 * t); above(200, 0.7, now); for (let n = 0; n < 70; n++) { ell(-120 + rnd(n) * 640, -20 + rnd(n + 80) * 110, 1.8, 1.8); fill(`rgba(255,244,214,${1 - 0.5 * t})`); } land(120); W.mount(60, 74, 260, 154, '#2c4438', '150,206,150'); W.mount(330, 80, 260, 154, '#27402f', '150,206,150'); run(150, 256, 150, 40, 1, { seed: 3 }); for (const [x, y] of [[170, 112], [204, 108], [236, 112]]) U.house(x, y, 26, 18, 1); [[30, 200, 'vine'], [100, 206, 'vine'], [300, 200, 'olive'], [366, 208, 'olive'], [-60, 206, 'olive'], [450, 200, 'vine']].forEach(([x, y, f]) => W[f](x, y, 1, now)); U.house(200, 214, 60, 42, 1); for (const e of [-1, 1]) W.jar(200 + e * 42, 216, 26); W.pool(268, 204, 16, 5, now); for (let n = 0; n < 46; n++) { const q = ramp(t, rnd(n) * 0.35, rnd(n) * 0.35 + 0.65), x1 = -60 + rnd(n + 9) * 520, y1 = 224 + rnd(n + 50) * 38; one(lerp(420 + rnd(n) * 200, x1, q), lerp(250, y1, q), n % 3 === 1 ? '250,216,226' : LAMP, 5, 1, now); }
    },
    behind({ now, s }) {
      // 书卷被扔到身后的暗处；几点劝人的光灭下去，只剩叠好的布
      const t = ramp(s, 0.6, 3.4), d = ramp(s, 3, 6.4); sky(0.8 - 0.2 * d); land(150); const P = curve([196, 200], [170, 90], [90, 100], [56, 244]), [x, y] = P(t); haze(x, y, 60, 40, 0.8 * (1 - t)); at(x, y, -3 * t, () => U.scroll(0, 0, 56, 36, { t: 1 })); fade(0.6 * t, () => { for (let n = 0; n < 24; n++) { ell(56 + (rnd(n) - 0.5) * 110, 258 + 8 * rnd(n + 30), 2, 1.4); fill('#6a5a50'); } }); for (let n = 0; n < 24; n++) one(lerp(190, 268, t) + rnd(n) * 150, 206 + rnd(n + 24) * 54, LAMP, 5.2, lerp(0.9, 0.5, d), now); for (const [u, v] of [[120, 218], [150, 240], [176, 218]]) { one(u, v, '255,226,150', 8, 1 - d, now); say(u, v, 0, now, '255,226,150', (1 - d) * t, 44, 12, 0.5); fade(d, () => W.folded(u, v + 8, 0.6, '#8a6a4c', '255,226,180')); }
    },
    cycle({ now, s }) {
      // 红的压下来，呼求升上去，金光领着一个人来救；又一次，再一次
      const q = cl(s / 7.6) * 2.999, r = q % 1, c = Math.floor(q), foe = ramp(r, 0.05, 0.3) - ramp(r, 0.6, 0.85), cry = ramp(r, 0.25, 0.4) - ramp(r, 0.6, 0.75), save = ramp(r, 0.45, 0.65); sky(1); above(200, Math.max(0.12, save), now); land(130); for (const [x, y] of [[90, 178], [160, 170], [240, 170], [310, 178]]) U.house(x, y, 48, 34, lerp(1, 0.2, foe)); for (let n = 0; n < 26; n++) one(110 + rnd(n) * 180, 196 + rnd(n + 30) * 40, LAMP, 5.2, lerp(1, 0.35, foe), now); for (let n = 0; n < 34; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * lerp(330, 120 + rnd(n) * 90, foe), y = 184 + rnd(n + 60) * 70; one(x, y, FOE, 5.4, 0.2 + 0.8 * foe, now); if (n % 3 === 0) fade(0.2 + 0.8 * foe, () => W.spear(x + 8, y + 10, 42, 1, 0.05 * e)); } if (cry > 0) motes(200, 210, 90, 150, -2, -1.14, now, cry, { n: 26, flow: 0.14, k: 1.3 }); one(200, lerp(150, 206, save), '255,240,196', 11, save, now); for (let n = 0; n <= c; n++) W.stones(150 + n * 50, 268, 18, 2, n * 7);
    },
    nations({ now, s }) {
      // 一长队人被带往天边，城里的灯灭了；远处还有几点一直亮着
      const t = ramp(s, 0.2, 7); sky(1); land(110); run(-120, 130, 210, 50, (x) => lerp(0.9, 0.12 + 0.3 * rnd(Math.floor(x / 24)), t), { seed: 6 }); for (const [x, y] of [[-40, 182], [30, 178], [96, 184]]) U.house(x, y - 12, 40, 28, 1 - t); W.smoke(40, 160, 70, now, t); const P = curve([90, 236], [200, 262], [280, 200], [372, 124]); for (let n = 0; n < 44; n++) { const q = cl(t * 1.7 - n * 0.018 + 0.02), [x, y] = P(q * 0.98); const X0 = x + 22 * (rnd(n) - 0.5), Y0 = y + 16 * (rnd(n + 50) - 0.5), r0 = lerp(4.6, 2.4, q); if (n % 8 === 0) haze(X0, Y0, 24, 16, 0.6, LAMP); ell(X0, Y0, r0, r0); fill('rgba(226,234,255,0.92)'); } for (let n = 0; n < 9; n++) { const q = cl(t * 1.7 - n * 0.09), [x, y] = P(q * 0.98); one(x + 18, y + 14, FOE, lerp(5.4, 3, q), 1, now); } above(330, ramp(s, 4, 7), now); haze(362, 130, 80, 40, ramp(s, 4, 7)); 
    },
    today({ now, s }) {
      const t = ramp(s, 0.2, 5.4); day(0.4); above(200, 0.7 * t, now); land(116); run(-420, 820, 162, 78, 1, { seed: 5 }); portal(330, 164, 0.94, { built: 1, doors: 1, open: 0.5, lit: 0.5 }); steps(160, 206, 1.2); for (let n = 0; n < 8; n++) { const x = 104 + n * 16, y = 190 - Math.min(n, 7 - n) * 10; one(x, y, LEVI, 7, 1, now); } say(160, 146, -Math.PI / 2, now, LEVI, t, 80, 18, 0.6); each(50, 216, 258, (x, y, n, r, c) => { haze(x, y + 6, 14, 5, 0.4 * t, c); ell(x, y + 7 * t, lerp(r, r * 1.7, t), lerp(r, r * 0.55, t)); fill(`rgba(${n % 2 ? c : DUST},${lerp(1, 0.75, t)})`); });
    },
    servants({ now, s }) {
      // 自己的地，自己收的粮食，一车一车往外国的王那里去
      const t = cl(s / 7.6); sky(0.8); land(130); U.palaceFar(330, 132, 0.62, now); W.wheat(176, 34, now, { n: 220, cut: null, x0: -420, x1: 210, k: 0.9, a: lerp(1, 0.35, t) }); const P = curve([90, 236], [200, 262], [270, 220], [326, 148]); for (let n = 0; n < 11; n++) { const q = cl(t * 1.5 - n * 0.075), [x, y] = P(q), k = lerp(1, 0.45, q); one(x - 14 * k, y, LAMP, 5.6 * k, lerp(0.85, 0.5, t), now); n % 3 === 2 ? W.jar(x + 3 * k, y + 8 * k, 24 * k) : W.sheaf(x + 3 * k, y + 8 * k, 0.8 * k); } for (let n = 0; n < 3; n++) { const [x, y] = P(cl(t * 1.3 - 0.2 - n * 0.1)); W.sheep(x + 26, y + 12, 0.45, now + n); } for (let n = 0; n < 12; n++) one(-60 + n * 32 + 40 * rnd(n), 240 + 30 * rnd(n + 20), n % 3 === 1 ? '250,216,226' : LAMP, 5.4, lerp(0.9, 0.45, t), now);  haze(330, 112, 90, 50, 0.6 * t, '255,190,110');
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
