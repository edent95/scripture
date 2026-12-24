// 《道德经》第 31 章的画面：出了鞘的宝剑，旁边的草都垂下去，人往后退；家里左边的席子亮，军营里右边的席子亮；从桌上拿走的剑；一颗平的心和一颗乱的心；降下来的旗子；踩在兵器堆上的红光，和没有人愿意留下的山头；喜事和丧事的座位；换到右边去的主将；一盏一盏灯送到倒下的人身边；打赢的军队把长矛放倒，在坟前站着。没有情节，只画经文说的关系，不画血。
// 和第 1 到 30 章同一套说法：照着道做事的人、君子 = 金光点，别人 = 蓝白光点；拿兵器去打人的 = 红光点（第 30 章）；心 = 一个圆圈，被搅动 = 橙色的乱线（第 3、12、20 章）；高兴、夸功的声音 = 橙色弧线（第 9、24、30 章）；虚线 = 本来在那里的（第 14、15 章）。
// 这一章自己的说法：座位都从背后看过去，人脸朝着画面里面，所以他的左边就是画面的左边；尊贵的位子 = 亮起来的席子；死了的人 = 只剩一圈的空光。白布是丧事用的。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BRONZE, CLAY, GREY, HOT, LEAF, RED, WARM, taoProps } from './tao-te-ching-30.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '精良的兵器', set: 'omen', dur: 7, p: {} },
  { at: '人们常常厌恶它', set: 'omen', dur: 7.5, p: { next: 1 } },
  { at: '君子平时以左边为尊', set: 'mats', dur: 8, p: {} },
  { at: '不是君子该用的东西', set: 'desk', dur: 7, p: {} },
  { at: '不得已才用它', set: 'hearts', dur: 8, p: {} },
  { at: '打了胜仗也不当作好事', set: 'lower', dur: 7.5, p: {} },
  { at: '就是以杀人为乐', set: 'heap', dur: 8, p: {} },
  { at: '不可能在天下实现他的志向', set: 'alone', dur: 8, p: {} },
  { at: '吉利的事以左边为上', set: 'rites', dur: 8, p: {} },
  { at: '副将站在左边', set: 'generals', dur: 8, p: {} },
  { at: '杀的人多了', set: 'weep', dur: 8, p: {} },
  { at: '打了胜仗，要用丧礼', set: 'mound', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

const WHITE = '236,238,246';
const BLADES = (() => { const q = seeded(3101); return Array.from({ length: 46 }, (_, n) => { const e = n % 2 ? 1 : -1; return [200 + e * (24 + q() * 190), 222 + q() * 46, 13 + q() * 16, q(), e]; }).sort((a, b) => a[1] - b[1]); })();
const FALLEN = (() => { const q = seeded(3111); return Array.from({ length: 30 }, (_, n) => [n < 15 ? 22 + (n % 5) * 76 + q() * 54 : (n % 2 ? 420 + q() * 380 : -20 - q() * 380), 188 + Math.floor(n / 5) % 3 * 27 + q() * 22, q()]).sort((a, b) => a[1] - b[1]); })();
const HEAP = (() => { const q = seeded(3121); return Array.from({ length: 30 }, () => [(q() + q() - 1) * 74, q(), (q() - 0.5) * 2.4, q() < 0.5 ? 1 : 0, 34 + q() * 20]); })();

const sets = (K0) => {
  const K = taoProps(K0);
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, haze, ground, tufts, dashed, fade, man, sage, shape, box, shade, mix, house, sides, gaze, spear, soldier, banner, town, field } = K;
  const { thatch } = taoFolk(K);
  /** 青铜剑，剑尖朝右，护手在原点 */
  const sword = (len = 120, z = 1) => { g.save(); g.scale(z, z); shape([[0, -7], [len * 0.62, -6], [len * 0.72, -4.6], [len * 0.9, -4.4], [len, 0], [len * 0.9, 4.4], [len * 0.72, 4.6], [len * 0.62, 6], [0, 7]], '#a9b7ae', BRONZE, 1, 1.4); seg(2, 0, len - 3, 0, '84,100,100', 1, 1.2); for (let n = 0; n < len * 0.56; n += 9) { path([[8 + n, -4.4], [12 + n, 0], [8 + n, 4.4]]); ink('100,118,112', 0.7, 0.8); } shape([[-3, -11], [3, -9], [3, 9], [-3, 11]], '#7f7a4e', GOLD, 1, 1.2); box(-34, -3.6, 31, 7.2, '#4b3831', CLAY, 1, 1); for (const d of [-26, -15]) box(d, -5, 4, 10, '#7f7a4e', GOLD, 1, 0.9); ell(-37, 0, 4, 8); fill('#7f7a4e'); ink(GOLD, 1, 1.2); g.restore(); };
  /** 剑鞘 */
  const sheath = (len = 126) => { shape([[0, -9], [len - 8, -8], [len, -4], [len, 4], [len - 8, 8], [0, 9]], '#42283c', RED, 1, 1.4); for (const d of [4, 48, 92]) box(d, -9.5, 8, 19, '#7f7a4e', GOLD, 1, 1); };
  /** 席子：从背后看，近宽远窄 */
  const mat = (x, y, z, on, cloth = '#3b3a52') => at(x, y, 0, () => { g.scale(z, z); haze(0, 2, 58, 0.85 * on, GOLD, 1.1); const c = mix(GREY, WARM, on); shape([[-25, -9], [25, -9], [33, 11], [-33, 11]], on > 0.5 ? '#8d6f3e' : cloth, c, 1, 1.5); for (let n = -2; n <= 2; n++) seg(n * 10, -8, n * 13, 10, c, 0.45, 0.8); seg(-28, -1, 28, -1, c, 0.45, 0.8); });
  /** 敞开的屋子：里面看得见，左右各一张席子 */
  const hall = (x, y, w, { back = '#1b2446', roof = '#1d2342', line = PALE } = {}) => { shape([[x - w / 2, y - 64], [x + w / 2, y - 64], [x + w / 2 + 9, y + 30], [x - w / 2 - 9, y + 30]], '#222c50', line, 0.9, 1.3); box(x - w / 2, y - 64, w, 52, back, line, 0.7, 1); for (const e of [-1, 1]) box(x + e * (w / 2) - 3, y - 64, 6, 94, '#4b3831', CLAY, 1, 1.1); thatch(x - w / 2 - 14, x + w / 2 + 14, x - w / 2 + 10, x + w / 2 - 10, y - 62, y - 98, { line: line === PALE ? undefined : line }); };
  const lowTable = (x, y, w) => { box(x - w / 2, y - 15, w, 5, '#6b4450', RED, 1, 1.1); for (const e of [-1, 1]) seg(x + e * (w / 2 - 4), y - 10, x + e * (w / 2 - 2), y, RED, 1, 2); };
  const stone = (x, y, a = 1) => { if (a > 0.01) { ell(x, y + 6, 9, 2.4); fill(`rgba(4,8,20,${0.4 * a})`); ring(x, y, 5.6, LAMP, 0.9 * a, 1.4); } };
  /** 小油灯，放在地上 */
  const lampOn = (x, y, a, now) => { if (a <= 0.01) return; haze(x, y - 5, 22, 0.75 * a); shape([[x - 6, y - 2], [x + 6, y - 2], [x + 3, y + 3], [x - 3, y + 3]], '#6b5644', GOLD, a, 0.9); g.beginPath(); g.moveTo(x - 2, y - 3); g.quadraticCurveTo(x - 2.6, y - 8, x + Math.sin(now * 5 + x), y - 11); g.quadraticCurveTo(x + 2.6, y - 7, x + 2, y - 3); g.closePath(); fill(`rgba(255,226,158,${a})`); };
  const steps = (x0, y, x1) => { const e = x1 > x0 ? 1 : -1; for (let x = x0, m = 0; e * (x1 - x) > 10; x += e * 11, m++) { ell(x, y + 7 + (m % 2) * 3, 2.6, 1.4); fill(`rgba(${CLAY},0.6)`); } };

  return {
    // 宝剑从鞘里抽出来，发红光，旁边的草垂下去；next：人往后退，金光从另一条路走开
    omen({ s, now, B, half }) {
      const k = B.p.next, a = k ? 99 : s, t = k ? s : 0, out = ramp(a, 0.4, 3.2), bad = ramp(a, 2.6, 6); field(206, half); sides(216, 1.2); haze(200, 160, 150, 0.6 * bad, RED, 1.25);
      for (const [x, y, h, o, e] of BLADES) { const near = cl(1.2 - Math.abs(x - 200) / 190), d = cl(bad * 1.4 - o * 0.4) * near; for (const v of [-1, 0, 1]) { g.beginPath(); g.moveTo(x + v * 2, y); g.quadraticCurveTo(x + v * 3, y - h * 0.9, x + v * 6 + e * d * h * 0.85 + Math.sin(now * 1.2 + x) * 1.4 * (1 - d), y - h * lerp(1, 0.3, d)); ink(mix(LEAF, '150,120,110', d), 0.95, 1.5); } }
      shade(200, 238, 104, 8); for (const x of [150, 252]) { shape([[x - 13, 238], [x - 4, 196], [x + 4, 196], [x + 13, 238]], '#4b3831', CLAY, 1, 1.4); path([[x - 10, 190], [x - 7, 198], [x + 7, 198], [x + 10, 190]]); ink(CLAY, 1, 3); } seg(158, 224, 244, 224, CLAY, 1, 2.4);
      at(130, 186 - 40 * out, 0, () => { sword(152, 1); for (let n = 0; n < 3; n++) { const u = (now * 0.35 + n / 3) % 1; seg(14 + u * 120, -5, 26 + u * 120, 5, '255,255,255', 0.85 * out * Math.sin(Math.PI * u), 1.4); } }); at(133, 186, 0, () => sheath(150));
      [[54, 238], [78, 256], [44, 266], [104, 268], [300, 262], [326, 240], [350, 260], [334, 274]].forEach(([x, y], n) => { const e = x < 200 ? -1 : 1, u = ramp(t, 0.4 + n * 0.12, 3.4 + n * 0.12), X = x - e * 34 + e * 58 * u; gaze(X, y, Math.atan2(160 - y, 200 - X), 34, 0.55 * (1 - 0.7 * u)); man(X, y, 5.6); });
      if (k) { const u = ramp(t, 1.4, 6.6), q = (v) => [(1 - v) * (1 - v) * 182 + 2 * v * (1 - v) * 130 + v * v * 22, (1 - v) * (1 - v) * 262 + 2 * v * (1 - v) * 268 + v * v * 210]; for (let v = 0.04, m = 0; v < u - 0.04; v += 0.075, m++) { const [x, y] = q(v); K.foot(x, y + (m % 2 ? 4 : -2), 0.8, Math.PI + 0.3); } const [X, Y] = q(u); gaze(X, Y, Math.PI + 0.4, 46, 0.8, GOLD); sage(X, Y, 8, now); }
    },
    // 左：家里，左边的席子亮。右：军营，右边的席子亮
    mats({ s, now, half }) {
      field(172, half); sides(184, 1); const a = ramp(s, 0.6, 2.6), b = ramp(s, 3.8, 6); hall(100, 214, 146);
      lowTable(100, 206, 30); jar(100, 191, 17, 1); mat(62, 226, 0.8, a); mat(138, 226, 0.8, 0); man(138, 216, 5.6, a); sage(lerp(100, 62, a), lerp(262, 216, a), 7, now);
      // 军营：大帐篷，后面是长矛和旗子
      for (let n = 0; n < 9; n++) spear(246 + n * 13, 150, 40, 0.03, n % 2); for (const x of [246, 312]) banner(x, 190, 120, now); shape([[234, 150], [226, 244], [370, 244], [362, 150]], '#2c2540', CLAY, 1, 1.4); shape([[222, 152], [262, 118], [334, 118], [374, 152]], '#54344a', CLAY, 1, 1.6); for (let n = -6; n <= 6; n++) seg(298 + n * 6, 119, 298 + n * 12, 151, CLAY, 0.4, 0.8); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(298 + e * 64, 152); g.quadraticCurveTo(298 + e * 48, 196, 298 + e * 68, 242); ink(CLAY, 0.7, 1.2); }
      mat(260, 226, 0.8, 0); mat(336, 226, 0.8, b); man(260, 216, 5.6, b); sage(lerp(298, 336, b), lerp(266, 216, b), 7, now);
    },
    // 君子的桌上有竹简、玉璧、一碗饭；剑被拿下来，放进箱子
    desk({ s, now }) {
      sky(); g.fillStyle = '#1a2244'; g.fillRect(L, 214, R - L, 500); seg(L, 214, R, 214, PALE, 0.6, 1.2); for (let n = -8; n < 14; n++) seg(200 + n * 56, 214, 200 + n * 120, 330, PALE, 0.2, 0.9); for (const x of [-300, -80, 480, 700]) box(x - 6, -300, 12, 516, '#4b3831', CLAY, 0.9, 1.2);
      const go = ramp(s, 1.2, 4), lid = ramp(s, 4.2, 5.6); shade(160, 254, 134, 8); for (const x of [52, 268]) { shape([[x - 8, 179], [x + 8, 179], [x + 12, 252], [x - 12, 252]], '#54344a', RED, 1, 1.4); g.beginPath(); for (let u = 0; u < 5; u += 0.3) g.lineTo(x + Math.cos(u) * (6 - u), 206 + Math.sin(u) * (6 - u)); ink(WARM, 0.8, 1); }
      // 竹简：一片片用绳子编起来，一头卷着
      for (let n = 0; n < 11; n++) box(52 + n * 6.4, 122 + (n % 2), 5.4, 45, '#8c7a4c', WARM, 0.95, 0.9); for (const y of [134, 155]) seg(51, y, 123, y, '120,60,50', 1, 1.5); for (let n = 4; n > 0; n--) { ell(127, 145, n * 3.2, n * 3.2 + 9); fill('#7a6a42'); ink(WARM, 0.95, 1); }
      // 玉璧立在架子上，和一碗饭
      ell(180, 138, 23, 23); fill('#5f8f7c'); ink('186,230,206', 1, 1.6); ell(180, 138, 8, 8); fill('#14203f'); ink('186,230,206', 1, 1.4); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU; ell(180 + Math.cos(t) * 15.5, 138 + Math.sin(t) * 15.5, 1.5, 1.5); fill('rgba(214,246,228,0.8)'); } shape([[164, 168], [172, 157], [188, 157], [196, 168]], '#4b3831', CLAY, 1, 1.2);
      ell(246, 150, 17, 9, 0, Math.PI, TAU); fill('#f1e9d6'); g.beginPath(); g.moveTo(227, 149); g.quadraticCurveTo(230, 167, 246, 167); g.quadraticCurveTo(262, 167, 265, 149); g.closePath(); fill('#6b5644'); ink(GOLD, 1, 1.5); for (let n = 0; n < 3; n++) { g.beginPath(); for (let u = 0; u <= 1; u += 0.1) g.lineTo(238 + n * 8 + Math.sin(u * 6 + now * 1.4 + n) * 2.4, 138 - u * 22); ink(LAMP, 0.45, 1.1); }
      box(34, 168, 252, 13, '#6b4450', RED, 1, 1.6); dashed(() => { path([[72, 162], [204, 157], [222, 165], [204, 172], [72, 172]]); g.closePath(); ink(PALE, 0.7 * go, 1.3); }, [5, 4]);
      // 长箱子；剑横着放进去
      shade(334, 262, 60, 6); const sx = lerp(98, 306, go), sy = lerp(165, 226, go * go) - Math.sin(go * Math.PI) * 62; box(280, 222, 108, 36, '#2a2233', CLAY, 1, 1.4); at(sx, sy, 0, () => sword(122, lerp(1, 0.52, go))); box(280, 232, 108, 28, '#4a3a48', CLAY, 1, 1.6); for (const x of [298, 370]) seg(x, 233, x, 259, CLAY, 0.7, 1.4); at(280, 224, lerp(-1.2, 0, lid), () => box(-3, -9, 114, 10, '#6a4658', CLAY, 1, 1.6)); sage(lerp(120, 334, go), lerp(150, 206, go * go) - Math.sin(go * Math.PI) * 62 - (go < 1 ? 0 : 6 * lid), 8.5, now);
    },
    // 两个人都拿着长矛，心里不一样
    hearts({ s, now, half }) {
      field(222, half); sides(232, 1.1); const still = ramp(s, 1.6, 5.6), wild = ramp(s, 0.4, 5); spear(136, 268, 62, 0.02, 0); sage(112, 246, 9, now); spear(266, 268, 62, -0.02 + Math.sin(now * 9) * 0.03 * wild, 0); light(292 + Math.sin(now * 11) * 1.6 * wild, 246, 9, RED, 1); for (let n = 0; n < 3; n++) for (const [x, c] of [[112, GOLD], [292, RED]]) { ell(x, 228 - n * 11, 1.6 + n * 0.7, 1.6 + n * 0.7); fill(`rgba(${c},0.9)`); }
      const Y = 126, rr = 64; haze(112, Y, 112, 0.42 * still); haze(292, Y, 112, 0.55 * wild, RED); for (const x of [112, 292]) { ell(x, Y, rr, rr); fill('#0e1833'); }
      // 平的心：水面从起浪到像镜子
      g.save(); ell(112, Y, rr - 1, rr - 1); g.clip(); const amp = 12 * (1 - still); ell(134, Y - 32, 8, 8); fill('#f2e2b4'); for (let n = 0; n < 6; n++) { const pts = []; for (let x = 44; x <= 180; x += 4) pts.push([x, Y + 4 + n * 10 + Math.sin(x * 0.075 + now * 2.4 + n) * amp * (1 - n * 0.1)]); if (!n) { path([...pts, [180, 220], [44, 220]]); g.closePath(); fill('#2b5a98'); } path(pts); ink(LAMP, n ? 0.4 - n * 0.05 : 1, n ? 1 : 2); } for (let n = 0; n < 5; n++) { const w = 13 - n * 2; seg(134 - w, Y + 14 + n * 7, 134 + w, Y + 14 + n * 7, WARM, 0.9 * still, 1.8); } g.restore(); ring(112, Y, rr, GOLD, 1, 2.2);
      g.save(); ell(292, Y, rr - 1, rr - 1); g.clip(); for (let m = 0; m < 3; m++) { g.beginPath(); for (let u = 0; u <= 1.001 * (0.25 + 0.75 * wild); u += 0.012) { const t = u * TAU * (4 + m), r = 50 * Math.abs(Math.sin(u * 9 + m * 1.3 + now * 0.35)) + 8; g.lineTo(292 + Math.cos(t + m * 2 + now * 0.5) * r, Y + Math.sin(t * 1.3 + m) * r); } ink(m ? HOT : RED, 0.9, 1.9); } g.restore(); ring(292, Y, rr, RED, 1, 2.2);
    },
    // 大家正要庆祝，君子把旗子降下来，走向倒下的人
    lower({ s, now, half }) {
      field(188, half); sides(198, 1.1); const down = ramp(s, 1.4, 4.2), go = ramp(s, 4.2, 6.8), X = 126; FALLEN.forEach(([x, y, o]) => { if (x > 246 && x < 700) { stone(x - 4, y, 1); if (o > 0.4) spear(x + 8, y + 8, 34, 1.42, o > 0.7 ? 1 : 0, 0.8); } });
      shade(X, 252, 26, 5); seg(X, 252, X, 66, CLAY, 1, 3.4); const by = lerp(72, 226, down), len = lerp(98, 20, down), w = 34, sw = (u) => Math.sin(now * 2 + u * 4) * 5 * u * (1 - down) + u * lerp(8, 34, down); seg(X - 3, by, X + w + 8, by, CLAY, 1, 2.6); g.beginPath(); g.moveTo(X + 4, by); for (let u = 0; u <= 1.01; u += 0.1) g.lineTo(X + 4 + sw(u), by + u * len); g.lineTo(X + 4 + w / 2 + sw(0.84), by + len * 0.84); for (let u = 1; u >= -0.01; u -= 0.1) g.lineTo(X + 4 + w + sw(u), by + u * len); g.closePath(); fill('#8e3f4c'); ink(RED, 1, 1.6); for (const u of [0.2, 0.45]) seg(X + 6 + sw(u), by + u * len, X + 2 + w + sw(u), by + u * len, WARM, 0.8, 1.2);
      [[38, 226], [62, 244], [40, 262], [86, 262], [92, 226], [66, 208]].forEach(([x, y], n) => { for (let m = 0; m < 2; m++) { const u = (now * 0.5 + n * 0.17 + m / 2) % 1; g.beginPath(); g.arc(x, y, 8 + u * 22, -2.4, -0.7); ink(HOT, 0.95 * Math.sin(Math.PI * u) * (1 - down), 1.6); } const X1 = x + go * 12; gaze(X1, y, 0, 36, go, LAMP); man(X1, y - Math.abs(Math.sin(now * 5 + n)) * 5 * (1 - down), 5.6, 1, mix(HOT, LAMP, down)); });
      const gx = lerp(142, 236, go), gy = lerp(232, 224, go); gaze(gx, gy, 0.1, 56, go, GOLD); sage(gx, gy, 8, now);
    },
    // 兵器越堆越高，红光在上面又叫又跳；周围的光一个一个只剩空圈
    heap({ s, now, half }) {
      field(196, half); const k = ramp(s, 0.2, 6), top = 236 - 60 * lerp(0.35, 1, k); haze(200, top - 20, 150, 0.35 + 0.35 * k, RED);
      FALLEN.forEach(([x, y, o]) => { if (Math.abs(x - 200) < 88) return; const d = ramp(s, 0.8 + o * 4.4, 1.5 + o * 4.4); stone(x, y, d); man(x, y, 5.6, 1 - d); if (d > 0 && d < 1) ring(x, y, 6 + d * 16, LAMP, 1 - d, 1.2); }); shade(200, 246, 100, 9);
      HEAP.forEach(([dx, v, rot, kind, len], n) => { const q = cl(k * 1.3 - (n / 30) * 0.9 + 0.3); if (q <= 0) return; const y = 246 - v * 60 * (1 - Math.abs(dx) / 80) * lerp(0.4, 1, k) - (1 - q) * 50; at(200 + dx, y, rot + Math.PI / 2 * (rot > 0 ? 0.4 : -0.4), () => fade(q, () => spear(0, len / 2, len, 0, kind))); });
      const hop = Math.abs(Math.sin(now * 4.4)) * 13, X = 200 + Math.sin(now * 2.2) * 9, Y = top - 16 - hop; for (let n = 0; n < 7; n++) { const v = -Math.PI / 2 + (n - 3) * 0.42, u = 0.5 + 0.5 * Math.sin(now * 5 + n * 1.7), d = 19 + (n % 2) * 5; seg(X + Math.cos(v) * d, Y + Math.sin(v) * d, X + Math.cos(v) * (d + 8 + u * 9), Y + Math.sin(v) * (d + 8 + u * 9), HOT, 0.95, 2); } light(X, Y, lerp(7, 12, k), RED, 1);
    },
    // 山头上插着他的旗；人都背着包走了，灯也灭了
    alone({ s, now, half }) {
      field(182, half); const go = ramp(s, 1, 6.6); shape([[112, 236], [140, 188], [168, 158], [190, 146], [214, 146], [238, 160], [262, 190], [290, 236]], '#25264a', CLAY, 1, 1.6); for (let n = 0; n < 9; n++) seg(140 + n * 15, 200 + Math.abs(n - 4) * 5, 134 + n * 16, 230, CLAY, 0.3, 0.9);
      for (const [x, y, z, o] of [[44, 208, 0.86, 0.1], [92, 192, 0.6, 0.3], [330, 196, 0.68, 0.2], [366, 218, 0.9, 0.45], [-70, 212, 1, 0.3], [-180, 206, 0.9, 0.5], [470, 212, 1, 0.4], [600, 208, 0.9, 0.6]]) house(x, y, z, 1 - ramp(s, 1.4 + o * 5, 2.6 + o * 5));
      banner(184, 150, 78, now); haze(212, 134, 54, 0.6, RED); light(212, 134, 9.5, RED, 1); for (let n = 0; n < 3; n++) { const u = (now * 0.35 + n / 3) % 1; ring(212, 134, 14 + u * 70, RED, 0.55 * (1 - u) * (1 - go), 1.3); }
      [[96, 240], [70, 226], [118, 256], [60, 254], [92, 268], [300, 244], [330, 230], [284, 260], [344, 256], [312, 270]].forEach(([x, y], n) => { const e = x < 200 ? -1 : 1, X = x + e * go * (44 + (n % 5) * 14), Y = y + Math.sin(now * 3 + n) * 1; steps(x, y, X); ell(X - e * 2, Y - 8, 5, 3.8); fill('#6b5a52'); ink(CLAY, 1, 0.9); man(X, Y, 5.6); gaze(X, Y, e < 0 ? Math.PI : 0, 30, go); });
    },
    // 左：喜事，红绸和饭菜，左边的席子亮。右：丧事，白布和棺木，右边的席子亮
    rites({ s, now, half }) {
      field(172, half); sides(184, 1); const a = ramp(s, 0.6, 2.8), b = ramp(s, 3.8, 6.2); hall(100, 214, 152, { back: '#3a2440', line: RED }); hall(300, 214, 152, { back: '#252c44', line: WHITE });
      const drape = (x, c, line, w = 146) => { box(x - w / 2, 151, w, 13, c, line, 1, 1.1); for (let n = 1; n < 12; n++) seg(x - w / 2 + (n * w) / 12, 153, x - w / 2 + (n * w) / 12 + Math.sin(now * 1.4 + n) * 1.2, 163, line, 0.6, 0.8); for (const e of [-1, 1]) shape([[x + e * (w / 2 - 2), 152], [x + e * (w / 2 - 14), 152], [x + e * (w / 2 - 12), 204], [x + e * (w / 2 - 2), 208]], c, line, 1, 1.1); }; drape(100, '#a8404a', RED); drape(300, '#c9cede', WHITE);
      lowTable(100, 210, 58); for (const [dx, h] of [[-18, 13], [0, 17], [18, 13]]) jar(100 + dx, 195, h, 1); at(300, 208, 0, () => { for (const x of [-26, 26]) box(x - 3, -4, 6, 6, '#4b3831', CLAY, 1, 0.9); box(-36, -25, 72, 21, '#5b4538', CLAY, 1, 1.4); box(-39, -31, 78, 7, '#6b5244', CLAY, 1, 1.3); shape([[-13, -31], [13, -31], [13, -8], [-13, -8]], '#c9cede', WHITE, 1, 1); });
      mat(60, 230, 0.78, a); mat(140, 230, 0.78, 0); mat(260, 230, 0.78, 0); mat(340, 230, 0.78, b); for (const [x, o, q, c] of [[60, 140, a, 100], [340, 260, b, 300]]) { man(o, 220, 5.6, 1); const X = lerp(c, x, q), Y = lerp(266, 220, q); haze(X, Y, 26, 0.3, LAMP); man(X, Y, 7.4); }
    },
    // 从背后看军队：主将从左边换到右边，旗子从红换成白
    generals({ s, now, half }) {
      field(150, half); const m = ramp(s, 1.6, 4.4), w = ramp(s, 3.6, 6), c = `rgb(${mix('142,63,76', '206,212,228', w)})`, line = mix(RED, WHITE, w); for (let r = 0; r < 3; r++) for (let n = -20; n < 26; n++) { const z = lerp(0.62, 0.94, r / 2), x = 200 + (n + (r % 2) * 0.5) * 33 * z, y = 166 + r * 17; if (Math.abs(x - 200) > half + 20) continue; spear(x + 5, y + 6, 40 * z, 0, n % 2 ? 1 : 0); if (w > 0.02) { g.beginPath(); g.moveTo(x + 5, y + 6 - 32 * z); g.quadraticCurveTo(x + 12, y - 24 * z + Math.sin(now * 2 + n), x + 11, y - 14 * z); ink(WHITE, w, 2.2); } man(x, y, 4.6 * z, 1, mix(RED, LAMP, w)); }
      mat(104, 254, 1, 0); mat(282, 254, 1.1, w); const u = Math.sin(m * Math.PI), put = (x, y, big) => { banner(x + 24, y + 14, big ? 112 : 78, now, c, line); haze(x, y, big ? 40 : 28, 0.45, LAMP); man(x, y, big ? 11.5 : 7); }; put(lerp(282, 104, m), 240 - u * 14, false); put(lerp(104, 282, m), 240 + u * 14, true); for (const x of [-70, 490]) banner(x, 256, 96, now, c, line);
    },
    // 夜里的野地：一个一个空圈，大家送灯过去
    weep({ s, now, half }) {
      field(168, half); FALLEN.forEach(([x, y, o], n) => { if (Math.abs(x - 200) > half + 20) return; const b = 0.8 + o * 3.6, q = ramp(s, b, b + 1.6), lit = ramp(s, b + 1.4, b + 2.2); stone(x, y, 1); lampOn(x + 14, y + 5, lit, now); if (n % 3 === 1) return; const X = lerp(x + (x < 200 ? -90 : 90), x - 16, q), Y = lerp(y + 34, y + 1, q); man(X, Y, 5.2, ramp(s, b - 0.4, b)); if (lit > 0.2) for (let m = 0; m < 2; m++) { const u = (now * 0.55 + o + m / 2) % 1; ell(X, Y + 8 + u * 13, 1.5, 2.8); fill(`rgba(150,190,240,${lit * Math.sin(Math.PI * u)})`); } });
      const u = ramp(s, 0.2, 2.6), X = lerp(130, 196, u), Y = lerp(286, 268, u); sage(X, Y, 8.5, now); lampOn(X + 17, Y + 6, 1, now); for (let m = 0; m < 2; m++) { const v = (now * 0.5 + m / 2) % 1; ell(X, Y + 11 + v * 12, 1.6, 3); fill(`rgba(150,190,240,${ramp(s, 3, 4) * Math.sin(Math.PI * v)})`); }
    },
    // 打赢的军队回来，挂上白布，在坟前把长矛放倒，站着不动
    mound({ s, now, half }) {
      field(190, half); const come = ramp(s, 0, 3.2), lay = ramp(s, 3.2, 5.4), cloth = ramp(s, 1.4, 4); town(-120, 206, 1, 1, now); shade(296, 240, 108, 9); g.beginPath(); g.moveTo(196, 240); g.quadraticCurveTo(214, 214, 236, 184); g.quadraticCurveTo(250, 160, 268, 157); g.lineTo(326, 156); g.quadraticCurveTo(344, 158, 358, 182); g.quadraticCurveTo(380, 214, 396, 240); g.closePath(); fill('#2c2c4a'); ink(CLAY, 1, 1.8); g.save(); g.clip(); for (let r = 0; r < 7; r++) for (let n = 0; n < 12; n++) { const x = 206 + n * 17 + (r % 2) * 8, y = 170 + r * 12; for (const d of [-3, 0, 3]) seg(x, y, x + d, y - 6, LEAF, 0.45, 0.9); } g.restore();
      for (const [x, y, h] of [[214, 246, 104], [382, 246, 104]]) { const e = x > 300 ? -1 : 1; seg(x, y, x, y - h, CLAY, 1, 2.4); g.beginPath(); g.moveTo(x, y - h + 2); for (let u = 0; u <= 1.01; u += 0.1) g.lineTo(x + e * 3 + Math.sin(now * 1.4 + u * 5 + x) * 3.4 * u, y - h + 2 + u * 66 * cloth); for (let u = 1; u >= -0.01; u -= 0.1) g.lineTo(x + e * 16 + Math.sin(now * 1.4 + u * 5 + x) * 3.4 * u, y - h + 2 + u * 66 * cloth); g.closePath(); fill('#c9cede'); ink(WHITE, 1, 1.2); }
      shade(298, 256, 32, 5); box(272, 238, 52, 6, '#6b4450', RED, 1, 1.1); for (const x of [277, 319]) seg(x, 244, x, 256, RED, 1, 2); for (const x of [284, 312]) lampOn(x, 235, cloth, now); jar(298, 238, 14, 1);
      for (let n = 0; n < 12; n++) { const c = n % 4, r = Math.floor(n / 4), x = lerp(-130, 18, come) + c * 38 + r * 6, y = 206 + r * 24; soldier(x, y + lay * 3, LAMP, { h: 40, kind: n % 2, rot: lerp(0.05, 1.5, lay), r: 5.6 }); if (lay < 0.6) { const hx = x + 7, hy = y - 24; g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo(hx - 8, hy + 6 + Math.sin(now * 2 + n) * 2, hx - 7, hy + 16); ink(WHITE, 1 - lay / 0.6, 2.4); } }
      sage(lerp(60, 232, come), 264 + lay * 3, 8.5, now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
