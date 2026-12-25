// 《但以理书》共用的布景（1–10、12 章）：巴比伦王宫的宝座大殿、蓝砖城门与城景、宫顶平台、王的寝宫、普通住处、但以理楼上的屋子 upper、底格里斯河边 tigris、只画成光的使者 shining、活的狮子 beast，和金碗银碗、灯台、泥板这些东西。
// 用法：import { BABYLON_FOLK, HALL, BED, babylonStage } from './babylon-stage.js'；const S = bibleStage(K, { ...BABYLON_FOLK, 自己的配角 }), Y = babylonStage(S, K)；
//   Y.hall(v, now, {…}) / Y.city(…) / Y.terrace(…) / Y.bedroom(…) / Y.chamber(…) 都是整个背景，自己盖满，不用另画天；之后 S.lens(v, 1, () => { 画人 })。最后 Y.dim(a) 可以把整幅压暗（夜里）。
// 位置（人的脚底）：
//   大殿 HALL：地 floor 238；宝座台面 dais 214，宝座 x = seat，朝左坐（face: -1, sit: 1, seat: HALL.sitH）；来的人从左边 HALL.door 进，站在 x 40–210；上台阶走 Y.stepY(x)。
//     墙在人的高度是一大片暖色的白灰墙（5 章写字的手就在 x 60–200、y 60–130 这一块，灯台正对着它）。
//   寝宫 BED：床面 y = BED.top，人躺在 x = BED.x，头朝左。Y.sleeper(who, BED.x, BED.top, { up }) up 0 躺着 → 1 坐起来；Y.quilt 自动盖上。
//   城景 city：地 y = 230；城门中点 x = gx（默认 200），门洞里的人用 k = 0.5 左右。平台 terrace：地 y = 238，后面是矮墙，墙外是整座城。
import { TAU, cl, lerp, ramp } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';

export const HALL = { floor: 238, dais: 214, seat: 322, sitH: 27, door: -170 };
export const BED = { x: 214, top: 204, floor: 238 };
const F = (base, more) => ({ ...FOLK[base], ...more });
/** 配角：ashpenaz 太监长（管内侍的官），steward 管饭的管事，arioch 护卫长，guard 兵，wise1–wise3 智者（wiseman 在 FOLK 里），cupbearer 端酒的，youth1–youth3 别国来的少年，lady 宫里的女人，nebnight 睡觉时的尼布甲尼撒（没戴冠） */
export const BABYLON_FOLK = {
  ashpenaz: F('wiseman', { skin: '#a86f48', hair: '#241a1a', top: '#b0503f', cloth: '#b0503f', shade: '#8a3b2f', sash: '#f0b451', edge: '#f4cf7d', beard: 0, turban: '#e8d3a0' }),
  steward: F('man', { skin: '#a26a44', hair: '#2a1c1a', top: '#8f9a5a', cloth: '#8f9a5a', shade: '#6f7a42', sash: '#7a4a2c', beard: '#2a1c1a', turban: '#d9c49a' }),
  arioch: F('soldier', { skin: '#9a623f', hair: '#1d1518', top: '#cf9a3c', cloth: '#7a2f34', shade: '#5c2228', sash: '#f0b451', edge: '#f4cf7d', beard: '#1d1518', armour: 1, turban: '#b8863c' }),
  guard: F('soldier', { skin: '#a26a44', top: '#d6c49a', cloth: '#d6c49a', shade: '#b09c70', sash: '#a8433f', beard: '#1d1518', turban: '#8c6a30' }),
  wise1: F('wiseman', { top: '#3f6f6a', cloth: '#3f6f6a', shade: '#2e5450', turban: '#a8c4b4', beard: '#d9d2c4', hair: '#d9d2c4' }),
  wise2: F('wiseman', { skin: '#a56d47', top: '#8f4f5f', cloth: '#8f4f5f', shade: '#6d3a48', turban: '#d8b0a8', beard: '#2a1c1a', hair: '#2a1c1a' }),
  wise3: F('wiseman', { skin: '#9a623f', top: '#a8843f', cloth: '#a8843f', shade: '#82642c', turban: '#5c4a7f', beard: '#6a5f58', hair: '#6a5f58' }),
  cupbearer: F('servant', { top: '#e6d6b4', cloth: '#e6d6b4', shade: '#c4b088', sash: '#2f7fa0', gown: 1 }),
  youth1: F('friend1', { skin: '#a0653f', hair: '#17131a', top: '#d8b060', cloth: '#d8b060', shade: '#b08c42', sash: '#8a3b2f' }),
  youth2: F('friend1', { skin: '#ad7449', hair: '#5a3a26', top: '#b86a5a', cloth: '#b86a5a', shade: '#924f42', sash: '#e8cf9a' }),
  youth3: F('friend1', { skin: '#9a623f', hair: '#17131a', top: '#7a6a9a', cloth: '#7a6a9a', shade: '#5c4f78', sash: '#f0c46a' }),
  nebnight: F('nebuchadnezzar', { crown: 0, top: '#6f86c4', cloth: '#6f86c4', shade: '#52679f' }),
  lady: F('woman', { hair: '#17131a', top: '#4f8f8a', cloth: '#4f8f8a', shade: '#3a6f6b', sash: '#f4cf7d', edge: '#f4cf7d', wrap: 0 }),
};

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b), k = cl(t); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], k))).join(',')})`; };

export function babylonStage(S, K) {
  const { g } = K, { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, palm, sky, flat } = S;
  const BLUE = '#2b63a6', DEEP = '#1f4c84', LINE = '#4a86bf', GOLD = '#e8b44a', CREAM = '#f2e6c8', TEAL = '#5fb0b0', RED = '#a8433f';
  /** 夜里往深蓝那边混多少 */
  const nt = (c, n) => (n > 0.01 ? mix(c, '#1a2048', 0.72 * n) : c);

  // —— 蓝砖上的走兽，头朝右，脚底在 (x, y)，长约 60 ——
  const lion = (x, y, k = 1, face = 1, n = 0) => put(x, y, k, () => { const c = nt(GOLD, n), d = nt('#c07a2c', n); for (const [a, b] of [[-19, -26], [-12, -8], [13, 7], [19, 27]]) limb([[a, -15], [(a + b) / 2 + 1, -7], [b, -1], [b + 4, -1]], c, 5); limb([[-22, -20], [-31, -15], [-35, -24]], c, 2.6); oval(0, -20, 24, 8.5, c); oval(20, -24, 12, 13, d); oval(28, -27, 7.6, 7, c); limb([[31, -25], [37, -23]], c, 5); limb([[32, -21], [37, -19.6]], '#f6efdc', 1.6); }, 0, face);
  const bull = (x, y, k = 1, face = 1, n = 0) => put(x, y, k, () => { const c = nt(CREAM, n), d = nt(GOLD, n); for (const [a, b] of [[-19, -23], [-13, -10], [13, 10], [18, 23]]) limb([[a, -18], [b, -2]], c, 4.6); limb([[-23, -26], [-28, -14], [-27, -6]], c, 2.2); oval(0, -25, 25, 9.5, c); limb([[20, -28], [30, -36]], c, 12); oval(34, -36, 7.4, 5.4, c, 0.4); limb([[31, -42], [35, -50], [41, -51]], d, 2.4); limb([[-20, -32], [14, -33]], d, 2.4); }, 0, face);
  const dragon = (x, y, k = 1, face = 1, n = 0) => put(x, y, k, () => { const c = nt('#f0d48a', n), d = nt('#c98a34', n); for (const [a, b] of [[-18, -23], [-12, -9], [13, 9], [18, 24]]) limb([[a, -18], [b, -2]], c, 4); limb([[-20, -24], [-30, -30], [-32, -44], [-28, -48]], c, 3); oval(0, -23, 24, 7, c); limb([[18, -26], [26, -40], [27, -50]], c, 7); limb([[26, -51], [38, -48]], c, 5.4); limb([[27, -54], [26, -63]], d, 2.2); limb([[38, -48], [44, -46]], d, 1.4); }, 0, face);
  /** 一条小菊花边，从 x0 到 x1 */
  const rosettes = (x0, x1, y, r = 5, gap = 22, n = 0) => { box(x0, y - r * 1.7, x1 - x0, r * 3.4, nt(DEEP, n)); box(x0, y - r * 1.9, x1 - x0, 2, nt(GOLD, n)); box(x0, y + r * 1.6, x1 - x0, 2, nt(GOLD, n)); for (let x = x0 + gap / 2; x < x1; x += gap) { for (let q = 0; q < 3; q++) oval(x, y, r, r * 0.36, nt(CREAM, n), (q * Math.PI) / 3); oval(x, y, r * 0.32, r * 0.32, nt(GOLD, n)); } };
  /** 一级一级的垛子 */
  const teeth = (x0, x1, y, c, w = 10) => { for (let x = x0; x < x1 - w * 0.5; x += w * 1.6) { box(x, y - w * 0.6, w, w * 0.6 + 1, c); box(x + w * 0.26, y - w * 1.15, w * 0.48, w * 0.6, c); } };
  /** 一块蓝砖墙面 */
  const glaze = (x, y, w, h, n = 0, row = 9) => { box(x, y, w, h, nt(BLUE, n)); for (let v = y + row, m = 0; v < y + h; v += row, m++) { limb([[x, v], [x + w, v]], nt(DEEP, n), 0.8); for (let u = x + 8 + (m % 2) * 13; u < x + w - 8; u += 52) box(u, v - row + 1.4, 11, row - 2.6, nt(LINE, n * 1.1), 0.6); } };

  /** 立着的灯台，火在 y-86；on 0–1 */
  const lampstand = (x, y, now, on = 1, k = 1) => { put(x, y, k, () => { limb([[-10, 0], [0, -9], [10, 0]], '#a8742c', 3.4); limb([[0, -6], [0, -76]], '#c9963c', 4); for (const u of [-24, -50]) oval(0, u, 4.4, 2.6, '#e8b44a'); poly([[-12, -82], [12, -82], [6, -73], [-6, -73]], '#e8b44a'); }); if (on > 0.03) blaze(x, y - 81 * k, 13 * k, 21 * k * on, now + x, on); };
  /** 长矛，立在 (x, y) */
  const spear = (x, y, h = 122) => { limb([[x, y], [x, y - h]], '#7a5236', 2.8); poly([[x, y - h - 15], [x + 4.4, y - h], [x - 4.4, y - h]], '#e6dcc0'); };
  /** 宝座，朝左；坐面离地 h */
  const throne = (x, y, h = HALL.sitH) => put(x, y, 1, () => { const c = '#e0a840', d = '#b47c28'; poly([[12, -h], [17, -104], [31, -108], [31, 0], [17, 0]], d); poly([[12, -h], [15, -100], [22, -104], [22, -h]], RED); oval(24, -112, 8, 8, '#f7d271'); box(-24, -h - 1, 48, 8, c, 2); box(-22, -h - 5, 40, 5, RED, 2); for (const u of [-22, 14]) { box(u, -h + 5, 7, h - 5, c, 2); poly([[u - 6, 0], [u - 4, -6], [u + 7, -7], [u + 8, 0]], c); } limb([[-18, -h - 19], [18, -h - 21]], c, 5); limb([[-17, -h - 18], [-17, -h]], c, 4); oval(-20, -h - 20, 4.6, 4.6, '#f7d271'); });
  /** 上台阶：走到 x 这里，脚底该在哪个高度 */
  const stepY = (x) => (x < 236 ? HALL.floor : x < 250 ? 230 : x < 264 ? 222 : HALL.dais);

  /** 宝座大殿。night 0 白天 → 1 夜里（门外黑，灯更亮）；lamps 灯多亮；seat false 不画宝座；carpet 地上的红毯 */
  function hall(v, now, { night = 0, lamps = 1, seat = true, carpet = true } = {}) {
    wash(['#2a2238', '#5a4048', '#8a6454']); const w = mix('#e2c096', '#a8806e', night), w2 = mix('#d0a97c', '#8f6a60', night);
    lens(v, 0.62, () => {
      box(-1500, -700, 3400, 960, w); for (let n = -9; n < 14; n++) box(n * 146 + 74, 30, 44, 200, 'rgba(255,240,206,.13)');
      glaze(-1500, -340, 3400, 284, night * 0.6, 14); rosettes(-1500, 1900, -58, 5, 24, night * 0.5); glaze(-1500, -46, 3400, 58, night * 0.5, 10); for (let n = -9; n < 14; n++) lion(n * 104 + 48, 6, 0.98, 1, night * 0.4); rosettes(-1500, 1900, 20, 5, 24, night * 0.5);
      for (let n = -8; n < 13; n++) { const x = n * 146 + 24; box(x - 13, 30, 26, 200, nt(BLUE, night * 0.5)); box(x + 5, 30, 8, 200, nt(DEEP, night * 0.5)); for (const [y, r] of [[64, 11], [84, 9]]) for (const e of [-1, 1]) { oval(x + e * r, y, r * 0.86, r * 0.86, nt(GOLD, night * 0.4)); oval(x + e * r, y, r * 0.42, r * 0.42, nt(BLUE, night * 0.5)); } poly([[x - 6, 60], [x, 38], [x + 6, 60]], nt(GOLD, night * 0.4)); box(x - 15, 95, 30, 4, nt(GOLD, night * 0.4)); box(x - 17, 208, 34, 18, nt(GOLD, night * 0.4), 2); }
      box(-1500, 196, 3400, 40, w2); box(-1500, 193, 3400, 4, nt(RED, night * 0.4));
      if (night < 0.98) fade(1 - night, () => { for (const x of [-330, -40, 460, 740]) poly([[x, -40], [x + 34, -40], [x + 170, 240], [x + 84, 240]], 'rgba(255,238,196,.13)'); });
    });
    lens(v, 1, () => {
      box(-1600, 224, 3600, 900, mix('#c4926a', '#7f5a56', night)); box(-1600, 224, 3600, 3, 'rgba(80,46,36,.4)'); for (let n = -14; n < 20; n++) limb([[n * 90, 227], [(n * 90 - 200) * 1.8 + 200, 350]], 'rgba(90,52,40,.2)', 1.6); for (const y of [250, 284, 330]) limb([[-1600, y], [1900, y]], 'rgba(90,52,40,.18)', 1.6);
      const D = HALL.door; if (night < 0.9) glow(D, 150, 150, 0.45 * (1 - night), '255,232,184'); box(D - 58, 66, 116, 162, nt(BLUE, night * 0.5)); rosettes(D - 58, D + 58, 78, 4.6, 19.3, night * 0.5); g.beginPath(); g.moveTo(D - 38, 228); g.lineTo(D - 38, 136); g.arc(D, 136, 38, Math.PI, 0); g.lineTo(D + 38, 228); g.closePath(); g.fillStyle = mix('#f6e2b0', '#1a2350', night); g.fill(); if (night < 0.6) poly([[D - 38, 228], [D + 38, 228], [D + 190, 290], [D + 30, 290]], 'rgba(255,236,190,.28)');
      if (carpet) { poly([[D + 30, 246], [238, 246], [238, 266], [D + 14, 266]], '#a8433f'); for (const y of [248, 264]) limb([[D + 26, y], [238, y]], GOLD, 1.8); }
      // 台阶、宝座后面的红帐
      box(236, 230, 900, 14, '#a8784f'); box(250, 222, 900, 9, '#bd8b5c'); box(264, 214, 900, 9, '#d3a370'); for (const [x, y] of [[236, 230], [250, 222], [264, 214]]) limb([[x, y + 1], [x + 900, y + 1]], GOLD, 1.8);
      poly([[272, 30], [384, 30], [390, 214], [266, 214]], '#8f3338'); for (let n = 0; n < 5; n++) poly([[280 + n * 23, 34], [288 + n * 23, 34], [285 + n * 24, 213], [276 + n * 24, 213]], '#a8433f'); box(262, 22, 132, 13, GOLD, 2); teeth(264, 392, 23, GOLD, 9); box(266, 206, 124, 8, '#d99a3a');
      lampstand(254, 222, now, lamps, 0.92); lampstand(412, 214, now, lamps, 0.98); if (seat) throne(HALL.seat, HALL.dais);
    });
  }

  /** 巴比伦的高塔，一层一层，底在 (x, y)，k = 1 时高约 190 */
  const ziggurat = (x, y, k, n = 0) => put(x, y, k, () => { const c = nt('#d8a874', n), d = nt('#b08050', n), e = nt('#c4935f', n); let h = 0; [[230, 46], [180, 32], [140, 28], [104, 26], [70, 24]].forEach(([w, t], i) => { box(-w / 2, -h - t, w, t + 1, i % 2 ? e : c); box(w * 0.22, -h - t, w * 0.28, t + 1, d); for (let q = -w / 2 + 6; q < w / 2 - 6; q += 14) limb([[q, -h - t + 6], [q, -h - 3]], 'rgba(90,54,34,.2)', 2); limb([[-w / 2, -h - t], [w / 2, -h - t]], nt('#ecc998', n), 2); h += t; }); box(-23, -h - 30, 46, 31, nt(BLUE, n)); box(7, -h - 30, 16, 31, nt(DEEP, n)); teeth(-23, 24, -h - 30, nt(BLUE, n), 7); box(-5, -h - 18, 10, 18, nt('#1a2048', n)); poly([[-15, 0], [15, 0], [4, -h], [-4, -h]], nt('#ecc998', n)); });
  /** 一片平顶房子，底在 y；lit 窗里的灯 */
  const roofs = (x0, x1, y, h = 40, n = 0, lit = 0, o = 0) => { for (let x = x0, i = o; x < x1; x += 34, i++) { const t = h * (0.6 + RN[(i * 7) % 300] * 0.7), c = nt(['#dcb685', '#cda172', '#e6c69a'][i % 3], n); box(x, y - t, 33, t + 200, c); box(x + 23, y - t, 10, t + 200, 'rgba(90,54,40,.16)'); box(x - 1, y - t - 3, 35, 4, nt('#b88a5c', n)); const on = lit > 0.02 && RN[(i * 3 + 5) % 300] > 0.45; box(x + 7, y - t + 10, 6, 8, on ? `rgba(255,206,120,${lit})` : nt('#7a5236', n), 1); } };
  /** 伊什塔尔那样的蓝砖大城门，门洞底在 (x, y)；k = 1 时高约 215，门洞宽 62 高 104 */
  const gate = (x, y, k = 1, n = 0) => put(x, y, k, () => {
    glaze(-74, -178, 148, 180, n); teeth(-74, 74, -178, nt(BLUE, n), 11); rosettes(-74, 74, -166, 4, 18.5, n);
    for (const [u, f] of [[-52, 1], [0, 1], [52, -1]]) bull(u, -130, 0.6, f, n);
    for (const e of [-1, 1]) { glaze(e * 82 - 27, -206, 54, 208, n); box(e * 82 + 13, -206, 14, 208, 'rgba(14,24,64,.22)'); teeth(e * 82 - 27, e * 82 + 27, -206, nt(BLUE, n), 11); rosettes(e * 82 - 27, e * 82 + 27, -194, 4, 18, n); [dragon, bull, dragon, bull].forEach((f, i) => f(e * 82 - e * 2, -146 + i * 41, 0.62, -e, n)); rosettes(e * 82 - 27, e * 82 + 27, -10, 3.6, 13.5, n); }
    g.beginPath(); g.moveTo(-41, 2); g.lineTo(-41, -74); g.arc(0, -74, 41, Math.PI, 0); g.lineTo(41, 2); g.closePath(); g.fillStyle = nt(GOLD, n); g.fill(); g.beginPath(); g.moveTo(-37, 2); g.lineTo(-37, -74); g.arc(0, -74, 37, Math.PI, 0); g.lineTo(37, 2); g.closePath(); g.fillStyle = nt(DEEP, n); g.fill(); g.beginPath(); g.moveTo(-31, 2); g.lineTo(-31, -73); g.arc(0, -73, 31, Math.PI, 0); g.lineTo(31, 2); g.closePath(); g.fillStyle = mix('#f0d8a4', '#0e1230', n); g.fill();
    if (n < 0.6) { box(-31, -38, 62, 40, '#e0bd86'); poly([[-10, 2], [10, 2], [4, -38], [-4, -38]], '#c99a62'); }
  });
  /** 城门与城景。kind 天色（见 SKIES）；night 0–1 建筑暗下来多少；lit 窗里的灯；gx 城门在哪；lions 两边墙上的狮子；river 前面有没有河 */
  function city(v, now, { kind = 'day', night = 0, lit = night, gx = 200, sun = kind === 'day' ? [330, 26, 15] : null } = {}) {
    sky(kind, v, now, { sun, hills: null }); const n = night;
    lens(v, 0.3, () => { ziggurat(gx - 118, 206, 0.92, n * 0.9); roofs(-900, 1300, 206, 34, n, lit, 3); });
    lens(v, 0.5, () => { roofs(-900, 1300, 216, 46, n, lit, 60); for (let i = -6; i < 10; i++) palm(i * 137 + 66, 218, 0.62 + RN[i + 8] * 0.2, now); if (n > 0.02) box(-1500, 80, 3400, 200, `rgba(20,26,70,${0.4 * n})`); });
    lens(v, 0.8, () => { box(-1500, 142, 3400, 92, nt('#d3a673', n)); teeth(-1500, 1900, 142, nt('#d3a673', n), 13); glaze(-1500, 172, 3400, 46, n, 11); limb([[-1500, 171], [1900, 171]], nt(GOLD, n), 3); limb([[-1500, 219], [1900, 219]], nt(GOLD, n), 3); for (let i = 0; i < 9; i++) { lion(gx - 150 - i * 74, 214, 0.82, 1, n); lion(gx + 150 + i * 74, 214, 0.82, -1, n); } gate(gx, 232, 1, n); });
    lens(v, 1, () => { flat(230, nt('#d0a574', n)); poly([[gx - 32, 230], [gx + 32, 230], [gx + 260, 700], [gx - 260, 700]], nt('#e6c998', n)); for (let i = 0; i < 5; i++) { const t = (i + 1) / 5, y = 230 + t * t * 130; limb([[gx - 32 - (y - 230) * 0.485, y], [gx + 32 + (y - 230) * 0.485, y]], 'rgba(120,80,50,.22)', 1.6); } });
  }
  /** 从高处看出去的整座城（平台、窗外用）；y 是远处地平线 */
  const below = (v, now, y, n, lit) => {
    lens(v, 0.25, () => { box(-1500, y - 2, 3400, 500, nt('#c9b07c', n)); ziggurat(70, y + 22, 0.8, n * 0.9); });
    lens(v, 0.4, () => { roofs(-900, 1300, y + 34, 30, n, lit, 20); poly([[330, y + 6], [348, y + 6], [420, y + 190], [300, y + 190]], nt('#6fb0bc', n)); for (let i = 0; i < 4; i++) limb([[334 + i * 3, y + 18 + i * 13], [350 + i * 5, y + 18 + i * 13]], 'rgba(240,250,250,.45)', 1.6); });
    lens(v, 0.55, () => { roofs(-900, 270, y + 66, 40, n, lit, 90); roofs(440, 1300, y + 66, 40, n, lit, 140); for (let i = -5; i < 10; i++) if (i !== 2 && i !== 3) palm(i * 121 + 30, y + 70, 0.5, now); });
  };
  /** 宫顶平台：地 y = 238，矮墙在后面，墙外是整座城。kind 天色；night 建筑多暗；garden 平台上的树 */
  function terrace(v, now, { kind = 'dusk', night = kind === 'night' ? 1 : kind === 'dusk' ? 0.35 : 0, lit = night, sun = kind === 'dusk' ? [318, 92, 17] : kind === 'night' ? [320, 26, 12] : [320, 30, 14], garden = 1 } = {}) {
    const n = night; sky(kind, v, now, { sun, hills: null }); below(v, now, 128, n, lit);
    lens(v, 1, () => {
      box(-1500, 190, 3400, 50, nt(BLUE, n)); rosettes(-1500, 1900, 201, 4.4, 22, n); teeth(-1500, 1900, 190, nt(BLUE, n), 17); flat(228, nt('#cf9f72', n)); box(-1500, 228, 3400, 3, 'rgba(80,46,36,.35)'); for (let i = -12; i < 18; i++) limb([[i * 100, 231], [(i * 100 - 200) * 1.7 + 200, 340]], 'rgba(90,52,40,.2)', 1.6); for (const y of [250, 284]) limb([[-1600, y], [1900, y]], 'rgba(90,52,40,.18)', 1.6);
      if (garden) for (const [x, k] of [[-70, 1.1], [462, 1.15], [-330, 1], [720, 1.1]]) { palm(x, 212, k, now); poly([[x - 24, 206], [x + 24, 206], [x + 17, 240], [x - 17, 240]], nt('#b8663f', n)); box(x - 27, 201, 54, 8, nt('#d98a52', n), 2); }
    });
  }
  /** 寝宫。night 窗外多黑；lamp 床边的灯；bed false 不画床。人躺在 BED.x、BED.top，头朝左 */
  function bedroom(v, now, { night = 1, lamp = 0.5, bed = true } = {}) {
    const n = night, l = cl(lamp + (1 - n)); wash(['#1a1730', '#3a2c48']);
    lens(v, 0.7, () => {
      box(-1500, -700, 3400, 940, mix('#3a3052', '#c99f78', l * 0.75)); glaze(-1500, -40, 3400, 40, 0.7 - 0.6 * l, 10); rosettes(-1500, 1900, 6, 5, 24, 0.7 - 0.6 * l); for (let i = -6; i < 10; i++) if (i !== 2) lion(i * 110 + 20, -4, 0.7, 1, 0.6 - 0.6 * l);
      box(296, 46, 88, 118, mix('#2a2442', '#a8784f', l)); g.beginPath(); g.moveTo(304, 160); g.lineTo(304, 92); g.arc(340, 92, 36, Math.PI, 0); g.lineTo(376, 160); g.closePath(); g.save(); g.clip(); box(290, 40, 100, 130, mix('#a8d2d8', '#18204e', n)); if (n > 0.3) { for (let i = 0; i < 12; i++) oval(306 + RN[i] * 68, 62 + RN[i + 40] * 80, 0.9, 0.9, `rgba(240,236,255,${0.5 + 0.4 * Math.sin(now * 1.4 + i)})`); oval(352, 84, 8, 8, '#f1ecd8'); } box(290, 146, 100, 30, mix('#d8b080', '#262a52', n)); g.restore(); box(292, 158, 96, 8, mix('#4a3a52', '#d9ac6c', l), 2);
    });
    if (n > 0.4) lens(v, 1, () => poly([[310, 150], [372, 150], [280, 262], [180, 262]], `rgba(190,205,255,${0.1 * n})`));
    lens(v, 1, () => { box(-1600, 226, 3600, 900, mix('#2c2440', '#9a6a4c', l * 0.8)); box(-1600, 226, 3600, 3, 'rgba(40,24,30,.5)'); poly([[90, 246], [330, 246], [372, 278], [50, 278]], mix('#4a2438', '#a8433f', l)); limb([[90, 247], [330, 247]], mix('#6a4a3a', GOLD, l), 2); if (bed) bedframe(l); lampstand(96, 238, now, lamp, 0.9); });
  }
  const bedframe = (l = 1) => { const x = BED.x, t = BED.top, c = mix('#6a4a3a', '#e0a840', l), d = mix('#4a3430', '#b47c28', l); poly([[x - 92, t - 44], [x - 78, t - 48], [x - 74, 240], [x - 88, 240]], c); oval(x - 86, t - 50, 7, 7, c); box(x - 82, t + 4, 176, 11, c, 2); for (const u of [-80, 84]) { box(x + u, t + 10, 8, 26, d, 2); poly([[x + u - 4, 240], [x + u - 2, 234], [x + u + 11, 233], [x + u + 13, 240]], c); } box(x - 78, t - 5, 170, 11, mix('#6a6480', '#f2e6c8', l), 4); oval(x - 56, t - 9, 20, 7.6, mix('#5a3a58', '#c9566a', l)); };
  /** 床上的人：up 0 躺着 → 1 坐起来；a 往后的手势照 person 的写法。light 0–1 被子多亮；turn 翻身（躺着时 -1–1） */
  const sleeper = (who, x, y, { up = 0, light = 0.6, now = 0, turn = 0, h1, h2, nod = 0 } = {}) => {
    const u = cl(up), br = Math.sin(now * 1.2) * 0.8; person(who, x - 16, y, { sit: 1, seat: 5, lean: lerp(-1.36, -0.04, u), nod: lerp(-0.72 + turn * 0.12, 0.1 + nod, u), breath: br * 0.5, h1: h1 ?? [lerp(6, 24, u), lerp(-14, -20, u)], h2: h2 ?? [lerp(0, 18, u), lerp(-13, -18, u)] });
    const c = mix('#3a3560', '#7a4f8f', light), d = mix('#2c284c', '#5c3a6e', light), q = lerp(-46, -18, u); poly([[x + q, y + 3], [x + q + 3, y - 14 - br * (1 - u)], [x - 4, y - 17 - br], [x + 26, y - 20 + turn * 3], [x + 58, y - 13], [x + 78, y - 15], [x + 88, y + 2], [x + 84, y + 14], [x + 40, y + 11], [x + q + 6, y + 13]], c); poly([[x + 26, y - 20 + turn * 3], [x + 58, y - 13], [x + 78, y - 15], [x + 88, y + 2], [x + 60, y - 2]], d); limb([[x + q + 6, y + 12], [x + 40, y + 10], [x + 84, y + 13]], mix('#6a5a5a', GOLD, light), 2.4);
  };
  /** 普通住处（受训的少年、但以理的家）：灰墙、一扇窗、架子。night 窗外多黑；lamp 屋里的灯多亮（灯在架子上 x = 96）；win 窗的位置 [x, y, 宽, 高]；mats 地上的席子有几张 */
  function chamber(v, now, { night = 0, lamp = night, win = [286, 70, 62, 62], shelf = 1, mats = 0, door = 0 } = {}) {
    const l = cl(1 - night + lamp * 0.72), W = mix('#2e2a4a', '#dcba90', l), D = mix('#231f3c', '#b88f66', l); wash(['#1a1730', '#4a3a4a']);
    lens(v, 1, () => {
      box(-1500, -700, 3400, 940, W); for (let i = 0; i < 46; i++) box(-560 + (i % 12) * 126 + (Math.floor(i / 12) % 2) * 62, 16 + Math.floor(i / 12) * 48, 58, 3, 'rgba(90,54,40,.16)', 1); box(-1500, 10, 3400, 9, D); for (let i = -11; i < 16; i++) oval(i * 118 + 40, 14, 7, 7, mix('#1f1b34', '#8f6242', l));
      const [x, y, w, h] = win; box(x - 8, y - 8, w + 16, h + 16, D, 2); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); box(x, y, w, h, mix('#a8d2d8', '#18204e', night)); if (night > 0.3) for (let i = 0; i < 12; i++) oval(x + RN[i] * w, y + RN[i + 40] * h * 0.7, 0.9, 0.9, `rgba(240,236,255,${night * (0.5 + 0.4 * Math.sin(now * 1.4 + i))})`); put(x + w * 0.35, y + h + 4, 0.2, () => ziggurat(0, 0, 1, night)); box(x, y + h - 9, w, 12, mix('#d8b080', '#262a52', night)); g.restore(); box(x - 12, y + h + 4, w + 24, 7, mix('#3a3454', '#c99a6c', l), 2);
      if (night < 0.6) poly([[x, y + h], [x + w, y + h], [x - 30, 290], [x - 150, 290]], `rgba(255,236,190,${0.16 * (1 - night)})`);
      if (door) { box(-86, 82, 70, 148, D, 2); box(-78, 90, 54, 140, mix('#141230', '#6a4632', l), 1); }
      if (shelf) { box(42, 126, 104, 6, mix('#2a2340', '#8a5f42', l), 1); for (let i = 0; i < 5; i++) tablet(52 + i * 8, 126, 0.62, l, i % 2 ? 0.08 : 0); S.jar(132, 126, 0.62, mix('#3a2c44', '#c2713f', l)); S.oil(104, 125, 0.95, now, lamp); }
      flat(230, mix('#241f3a', '#a87a56', l)); box(-1500, 230, 3400, 3, 'rgba(60,34,30,.4)'); for (let i = 0; i < mats; i++) { const u = 30 + i * 104; poly([[u, 240 + (i % 2) * 6], [u + 84, 240 + (i % 2) * 6], [u + 92, 254 + (i % 2) * 6], [u - 6, 254 + (i % 2) * 6]], mix('#3a3050', '#d8b878', l)); }
      if (lamp > 0.03) glow(104, 118, 210, 0.42 * lamp, '255,190,110');
    });
  }
  /** 泥板，底在 (x, y)；上面只有一点一点的刻痕，不是可认的字 */
  const tablet = (x, y, k = 1, l = 1, rot = 0) => put(x, y, k, () => { box(-9, -26, 18, 26, mix('#4a3c4a', '#cf9a68', l), 4); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) if (RN[r * 5 + c + 40] > 0.2) poly([[-6 + c * 4.6, -21 + r * 5], [-3.4 + c * 4.6, -21.6 + r * 5], [-4.8 + c * 4.6, -18.4 + r * 5]], mix('#2a2234', '#8a5c38', l)); }, rot);

  /** 从耶路撒冷殿里搬来的器皿（1 章搬走，5 章在宴席上拿出来）：kind bowl 大碗 / jug 壶 / cup 杯 / basin 盆。silver 1 是银的。底在 (x, y) */
  const vessel = (kind, x, y, k = 1, silver = 0, shine = 1) => { const c = silver ? '#d3dde6' : '#eebb4e', d = silver ? '#9fb0c0' : '#c08a2c', e = silver ? '#f4f9fc' : '#ffe39a'; if (shine > 0.03) glow(x, y - 10 * k, 30 * k, 0.34 * shine, silver ? '225,236,250' : '255,214,130'); put(x, y, k, () => {
    if (kind === 'jug') { g.beginPath(); g.moveTo(-5, -34); g.lineTo(6, -34); g.quadraticCurveTo(4, -27, 8, -23); g.quadraticCurveTo(15, -12, 6, -3); g.lineTo(9, 0); g.lineTo(-9, 0); g.lineTo(-6, -3); g.quadraticCurveTo(-15, -12, -8, -23); g.quadraticCurveTo(-4, -27, -5, -34); g.fillStyle = c; g.fill(); limb([[6, -31], [15, -26], [10, -14]], d, 2.6); limb([[-10, -16], [10, -16]], d, 1.8); limb([[-5, -34], [-9, -36]], c, 3); limb([[-6, -22], [-8, -12]], e, 1.8); return; }
    if (kind === 'cup') { poly([[-8, -20], [8, -20], [5.4, -9], [1.8, -6], [1.8, -2], [6, 0], [-6, 0], [-1.8, -2], [-1.8, -6], [-5.4, -9]], c); poly([[2, -20], [8, -20], [5.4, -9], [1.8, -6], [1.8, -2], [6, 0], [1, 0]], d); oval(0, -20, 8, 2.2, d); limb([[-5.4, -17], [-3.6, -10]], e, 1.4); return; }
    const w = kind === 'basin' ? 24 : 16, h = kind === 'basin' ? 13 : 13; g.beginPath(); g.moveTo(-w, -h - 3); g.quadraticCurveTo(-w * 0.8, -2, -5, -2); g.lineTo(-7, 0); g.lineTo(7, 0); g.lineTo(5, -2); g.quadraticCurveTo(w * 0.8, -2, w, -h - 3); g.closePath(); g.fillStyle = c; g.fill(); oval(0, -h - 3, w, 3.2, d); limb([[-w * 0.82, -h + 1], [w * 0.82, -h + 1]], d, 1.6); limb([[-w * 0.7, -h + 3], [-w * 0.4, -5]], e, 1.6);
  }); };
  /** 王桌上的一大盘肉；steam 热气 */
  const platter = (x, y, k = 1, now = 0, steam = 1) => { put(x, y, k, () => { oval(0, -2, 34, 5, '#c08a2c'); oval(0, -4, 31, 4, '#eebb4e'); oval(-9, -12, 14, 9, '#a8562f', -0.2); oval(10, -11, 13, 8.4, '#bd6a38', 0.2); limb([[-21, -14], [-31, -20]], '#f0e2c4', 3.4); limb([[21, -13], [31, -19]], '#f0e2c4', 3.4); oval(-12, -15, 7, 3, '#cf8450', -0.2); oval(1, -7, 5, 4, '#7a2f4a'); oval(-3, -6, 4, 3.4, '#8f3f5a'); }); if (steam > 0.03) for (let n = 0; n < 4; n++) { const u = (((now * 0.24 + n / 4) % 1) + 1) % 1; oval(x + Math.sin(u * 5 + n) * 7 * k, y - 22 * k - u * 40 * k, (3 + u * 6) * k, (3 + u * 5) * k, `rgba(250,240,226,${0.34 * steam * (1 - u)})`); } };
  /** 脸伏在地上下拜。b 0 站着 → 1 伏在地上；(x, y) 脚底 */
  const bowing = (who, x, y, b = 1, o = {}) => { const q = cl(b); if (q < 0.04) return person(who, x, y, o); person(who, x, y, { ...o, sit: q, seat: lerp(24, 15, q), legs: q > 0.5 ? 'cross' : 'front', lean: 1.42 * q, nod: 0.42 * q, step: null, h1: [lerp(8, 47, q), lerp(-40, -3, q)], h2: [lerp(4, 43, q), lerp(-40, -3, q)] }); };
  /** 跪着：q 0 站 → 1 跪；其余照 person */
  const kneel = (who, x, y, q = 1, o = {}) => person(who, x, y, { ...o, sit: q, seat: lerp(24, 10, q), legs: q > 0.5 ? 'cross' : 'front' });
  /** 活的狮子，头朝右。lie 趴着；open 张嘴；t 走路 */
  const beast = (x, y, k, now, { face = 1, lie = 0, open = 0, go = 0, low = 0 } = {}) => put(x, y, k, () => {
    const c = '#c98f4a', d = '#a87236', m = '#7a4326', sway = Math.sin(now * 1.1 + x) * 2, by = lie ? -14 : -34, br = lie ? 0 : Math.sin(now * 1.6 + x) * 0.6;
    g.beginPath(); g.moveTo(-28, by - 2); if (lie) g.quadraticCurveTo(-48, -4, -58 + sway, -6); else g.quadraticCurveTo(-46, by + 2, -44 + sway, -12); g.strokeStyle = d; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); oval(lie ? -60 + sway : -44 + sway, lie ? -6 : -9, 5.4, 4.6, m);
    if (!lie) [[-22, d, 1], [16, d, 0], [-16, c, 0], [23, c, 1]].forEach(([u, q, h]) => { const w = go ? Math.sin(now * 3.4 + h * Math.PI + u * 0.02) * 8 : 0; limb([[u, -30], [u + w * 0.4 - 1, -15], [u + w, -3]], q, 8); limb([[u + w, -3], [u + w + 5, -3]], q, 6); });
    oval(0, by, 31, 13 + br, c); if (lie) { oval(-17, -11, 14, 11, d); limb([[-14, -4], [2, -4]], d, 7); limb([[18, -7], [44, -4]], d, 7); limb([[20, -5], [48, -3.6]], c, 7); }
    const hx = lie ? 30 : 32, hy = (lie ? -30 : -47) + low * 14 + Math.sin(now * 1.3 + x) * 0.8; oval(hx - 5, hy + 3, 18, 20, m); for (let n = 0; n < 9; n++) { const t = 0.9 + n * 0.55; oval(hx - 5 + Math.cos(t) * 15, hy + 3 + Math.sin(t) * 17, 6, 6, m); }
    oval(hx - 3, hy - 13, 4.4, 4.6, d); oval(hx + 3, hy, 11, 11, c); if (open) poly([[hx + 6, hy + 5], [hx + 19, hy + 3], [hx + 15, hy + 13], [hx + 6, hy + 11]], '#5a1f24'); oval(hx + 12, hy + 2, 7.4, 5.4, '#dcab68'); if (open) limb([[hx + 7, hy + 12], [hx + 15, hy + 13]], c, 5); else limb([[hx + 8, hy + 6], [hx + 18, hy + 4.4]], '#8a5a30', 1.4); oval(hx + 18.4, hy - 0.8, 2.4, 2, '#3a2220');
    limb([[hx + 3, hy - 3], [hx + 7.4, hy - 2.4]], '#5a3420', 1.6);
  }, 0, face);
  /** 跪着的人：袍子拖在后面 */
  const kneelRobe = (who, x, y, o = {}) => { const c = { danielold: '#4f7fa8', darius: '#3f7f5f' }[who], f = o.face ?? 1, k = o.k ?? 1; put(x, y, k, () => { limb([[4, -6], [-22, -5]], c, 11); oval(-30, -4, 5, 3.6, '#7a4c30'); }, 0, f); person(who, x, y, { ...o, sit: 0.46, seat: 14 }); };
  const pile = (x, y, n, seed = 0) => { for (let i = 0; i < n; i++) box(x - 13 + RN[i + seed] * 5, y - 6 - i * 6.4, 25, 6, i % 2 ? '#c98f5e' : '#b57a4c', 2.4); };
  /** 但以理楼上的屋子：窗朝着耶路撒冷（西边，所以清早看不见太阳）。day 0 早晨 → 0.5 中午 → 1 傍晚 → 1.6 夜里；dream 窗外的梦；bed 1 画床（人躺在 Y.sleeper(who, 104, 201)），这时灯在床边的小凳上 (214, 203) */
  function upper(v, now, { day = 0.5, dream = 0, bed = 0, lamp = 1 } = {}) {
      const p = { dream }, d = day, T = [['#8a5f86', '#f0a878', '#f9d9a0'], ['#4f8fc0', '#a9d0d4', '#f0ead0'], ['#4a2f62', '#d9705a', '#f6c27a'], ['#0b0f2c', '#1a2350', '#3a3f70']], i = Math.min(2, Math.floor(cl(d, 0, 1.5) * 2)), f = cl(d * 2 - i), col = T[i].map((c, n) => mix(c, T[i + 1][n], f)), dark = ramp(d, 1.1, 1.6), warm = mix('#c79a6c', '#4a3444', dark);
      wash([warm, warm]);
      lens(v, 1, () => {
        const q = g.createLinearGradient(0, 20, 0, 190); col.forEach((c, n) => q.addColorStop(n / 2, c)); g.fillStyle = q; g.fillRect(230, 20, 130, 170);
        g.save(); g.beginPath(); g.rect(236, 26, 118, 158); g.clip(); if (dark > 0.05) for (let n = 0; n < 40; n++) oval(236 + RN[n] * 118, 26 + RN[n + 50] * 120, 0.7 + RN[n + 9], 0.7 + RN[n + 9], `rgba(250,244,220,${dark * (0.5 + 0.4 * Math.sin(now * 1.5 + n))})`);
        if (d > 0.2 && d < 1.15) { const sx = 340 - d * 80, sy = d < 0.5 ? lerp(120, 44, d * 2) : lerp(44, 142, (d - 0.5) * 2); glow(sx, sy, 60, 0.6); oval(sx, sy, 9, 9, '#ffeebd'); } if (p.dream > 0.02) { const a = p.dream; for (let n = 0; n < 5; n++) oval(260 + n * 20 + Math.sin(now * 0.4 + n) * 6, 72 + Math.sin(now * 0.5 + n * 2) * 9, 24, 9, `rgba(190,170,230,${0.2 * a})`); glow(300, 74, 60, 0.45 * a, '210,190,255'); }
        g.beginPath(); g.moveTo(230, 160); for (let x = 230; x <= 360; x += 10) g.lineTo(x, 150 - Math.sin(x * 0.05) * 7); g.lineTo(360, 200); g.lineTo(230, 200); g.fillStyle = mix('#8f7f96', '#2a2748', dark); g.fill(); poly([[230, 172], [300, 164], [360, 170], [360, 200], [230, 200]], mix('#a8906a', '#1f1c36', dark)); limb([[270, 190], [292, 174], [300, 164], [304, 152]], mix('#e6d3a2', '#4a4668', dark), 3); g.restore();
        box(-1600, -900, 1830, 1130, warm); box(360, -900, 1700, 1130, warm); box(228, -900, 134, 920, warm); box(228, 186, 134, 44, warm); for (let n = 0; n < 46; n++) { const x = -500 + RN[n] * 1300, y = -100 + RN[n + 60] * 300; if (x < 190 || x > 400) box(x, y, 20, 5, 'rgba(90,50,40,.14)', 2); }
        for (const [x, y, w, h] of [[226, 14, 138, 9], [226, 183, 138, 11], [226, 14, 9, 176], [355, 14, 9, 176]]) box(x, y, w, h, mix('#7a4e34', '#3a2634', dark), 1);
        poly([[226, 18], [190, 8], [190, 200], [226, 188]], mix('#96623f', '#46303c', dark)); poly([[364, 18], [400, 8], [400, 200], [364, 188]], mix('#96623f', '#46303c', dark)); for (const y of [52, 96, 140]) { limb([[194, y - 2], [223, y]], 'rgba(60,34,24,.4)', 2); limb([[367, y], [396, y - 2]], 'rgba(60,34,24,.4)', 2); }
        flat(228, mix('#8a5c42', '#33232f', dark)); for (let n = -5; n < 14; n++) limb([[n * 62, 228], [n * 62 - 30, 330]], 'rgba(50,28,24,.25)', 2); poly([[240, 230], [352, 230], [310, 300], [130, 300]], `rgba(255,226,170,${0.26 * (1 - dark)})`); box(96, 236, 150, 20, mix('#8c3f3a', '#4a2836', dark), 2); limb([[100, 246], [242, 246]], 'rgba(240,200,120,.5)', 2);
        if (!bed) { box(20, 170, 84, 9, '#6b4530', 2); box(28, 178, 8, 54, '#54351f'); box(88, 178, 8, 54, '#54351f'); pile(46, 170, 2, 5); S.jar(82, 170, 0.7); if (dark > 0.05) S.oil(62, 170, 1, now, dark * lamp); } else { box(8, 206, 176, 9, mix('#7a4e34', '#3a2634', dark), 2); for (const u of [12, 172]) box(u, 212, 7, 24, mix('#64402a', '#2c1c28', dark)); box(10, 201, 172, 8, mix('#e6d6b4', '#6a6480', dark), 4); oval(32, 198, 18, 7, mix('#d9c49a', '#56506e', dark)); box(200, 204, 30, 6, mix('#6b4530', '#3a2634', dark), 2); for (const u of [203, 222]) box(u, 209, 5, 27, mix('#54351f', '#2c1c28', dark)); S.oil(214, 203, 1, now, lamp); }
      });
  }
  /** 天上来的那一位：只有光，没有样子。(x, y) 光的脚底，h 多高，a 多亮；belt 1 时腰上多一道金光 */
  const shining = (x, y, h = 120, a = 1, now = 0, belt = 0) => { if (a <= 0.01) return; const w = 1 + 0.05 * Math.sin(now * 1.1); glow(x, y - h * 0.5, h * 1.5, 0.5 * a, '255,240,204'); g.save(); g.translate(x, y - h * 0.5); g.scale(0.27 * w, 1); glow(0, 0, h * 0.72, a, '255,250,232'); glow(0, 0, h * 0.5, a, '255,255,250'); g.restore(); if (belt) glow(x, y - h * 0.46, h * 0.16, 0.8 * a, '255,196,84'); for (let n = 0; n < 16; n++) { const u = (((RN[n + 7] + now * 0.07) % 1) + 1) % 1; oval(x + (RN[n + 60] - 0.5) * h * 0.8, y - u * h * 1.2, 1.4, 1.4, `rgba(255,246,216,${0.8 * a * Math.sin(Math.PI * u)})`); } };
  /** 底格里斯河边（10、12 章）：人站在 y 246 左右的岸上，河在后面 y 178–222，对岸一排芦苇。night 0 傍晚前 → 1 夜里；shine 河上的光映在水里，x 在 sx */
  function tigris(v, now, { night = 0, shine = 0, sx = 270 } = {}) {
    const n = night, wat = mix('#5f9fb4', '#18244e', n); sky(n > 0.6 ? 'night' : 'dawn', v, now, { sun: n > 0.6 ? [60, 30, 12] : [70, 118, 16], hills: n > 0.6 ? ['#1c2450', '#161c3e'] : ['#9a86a0', '#7f7488'], y: 176 });
    lens(v, 0.75, () => { box(-1500, 172, 3400, 60, wat); for (let i = -6; i < 11; i++) palm(i * 151 + 40, 174, 0.5 + RN[i + 12] * 0.25, now); box(-1500, 168, 3400, 7, mix('#a89a6a', '#1f2742', n)); for (let i = 0; i < 90; i++) { const x = -900 + i * 24 + RN[i] * 12, t = Math.sin(now + i) * 1.6; limb([[x, 174], [x + t, 160 - RN[i + 90] * 12]], mix('#7f8f5a', '#1c2a3e', n), 2); } });
    lens(v, 0.9, () => { for (let i = 0; i < 44; i++) { const x = -700 + ((i * 97 + now * 9) % 1800), y = 184 + (i % 6) * 7; limb([[x, y], [x + 16 + (i % 3) * 7, y]], mix('#cfe6e6', '#4a5c94', n) .replace('rgb', 'rgba').replace(')', ',.5)'), 1.7); } });
    lens(v, 1, () => { if (shine > 0.02) for (let i = 0; i < 9; i++) { const w = (30 - i * 1.6) * (0.75 + 0.25 * Math.sin(now * 1.8 + i * 1.7)); limb([[sx - w, 186 + i * 4.4], [sx + w, 186 + i * 4.4]], `rgba(255,240,196,${shine * (0.6 - i * 0.045)})`, 2.2); } const c = mix('#c9a878', '#262a48', n), e = mix('#a98a5c', '#1c203a', n); g.beginPath(); g.moveTo(-1500, 1100); for (let x = -1500; x <= 1900; x += 20) g.lineTo(x, 222 + Math.sin(x * 0.021) * 3); g.lineTo(1900, 1100); g.closePath(); g.fillStyle = c; g.fill(); for (let i = 0; i < 40; i++) oval(-600 + RN[i] * 1500, 236 + RN[i + 40] * 60, 10, 2, e); for (const x0 of [-130, -20, 366, 450, 560]) for (let i = 0; i < 9; i++) { const x = x0 + i * 5, h = 34 + RN[i + 20] * 26, t = Math.sin(now * 0.9 + i + x0) * 3; limb([[x, 232], [x + t * 0.4, 232 - h * 0.6], [x + t, 232 - h]], mix(i % 2 ? '#7f8f4a' : '#97a45a', '#1e2c40', n), 2.4); if (i % 3 === 0) oval(x + t, 230 - h, 2.6, 6.4, mix('#8a5c38', '#2a2438', n), 0.1); } });
  }
  /** 王的影子，(x, y) 脚底 */
  const shade = (x, y, k, c, face = 1) => put(x, y, k, () => { poly([[-9, -78], [9, -78], [15, -44], [22, 0], [-22, 0], [-15, -44]], c); limb([[-9, -74], [9, -74]], c, 9); oval(0, -92, 10, 12, c); poly([[-10, -99], [10, -99], [13, -113], [5, -106], [0, -117], [-5, -106], [-13, -113]], c); limb([[13, -70], [25, -54], [28, 0]], c, 4); limb([[28, 0], [28, -88]], c, 3); }, 0, face);
  /** 但以理坐在楼上的矮桌前，桌上一卷书：roll 0 摊开 → 1 卷好；wr 1 在写、0 在读。lamp 到 1.4 灯才全亮，wall 是屋里的天色（0 天亮 → 1.6 夜里），画在 lens 里，盖住窗下的床 */
  const scrollDesk = (now, lamp, { roll = 0, wr = 1, wall = lamp, who = 'danielold' } = {}) => { const w = Math.sin(now * 2.6); box(-600, 160, 825, 68, mix('#c79a6c', '#4a3444', ramp(wall, 1.1, 1.6))); flat(228, mix('#8a5c42', '#33232f', ramp(wall, 1.1, 1.6))); box(110, 198, 122, 8, '#6b4530', 2); box(118, 204, 8, 40, '#54351f'); box(216, 204, 8, 40, '#54351f'); box(66, 220, 32, 24, '#54351f', 3); S.oil(212, 197, 1.05, now, ramp(lamp, 0.6, 1.4));
        person(who, 84, 244, { sit: 1, seat: 26, lean: 0.2, nod: roll > 0.5 ? 0.12 : 0.3, h1: [roll > 0.5 ? 46 : 48 + w * wr * 1.5, -52 + w * wr * 0.6], h2: [40, -50] });
        if (roll < 0.5) { poly([[116, 197], [190, 197], [184, 189], [122, 189]], '#ecdcb4'); limb([[118, 193], [118, 190]], '#c9a26a', 9); limb([[190, 193], [190, 190]], '#c9a26a', 9); for (let i = 0; i < 4; i++) limb([[134 + i * 13, 191.5], [142 + i * 13, 191.5]], 'rgba(80,50,40,.5)', 1.4); if (wr) limb([[133 + w * 1.5, 192], [140 + w, 176]], '#7a4c30', 2.2); } else { limb([[122, 191], [160, 191]], '#ecdcb4', 11); limb([[122, 191], [160, 191]], '#d6c090', 3); limb([[141, 185], [141, 197]], '#a8433f', 2.4); } };
  /** 整幅压暗，画在最后 */
  const dim = (a, c = '14,14,48') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(-1600, -900, 3800, 2400); } };
  return { HALL, BED, mix, lion, bull, dragon, rosettes, teeth, glaze, lampstand, spear, throne, stepY, hall, ziggurat, roofs, gate, city, below, terrace, bedroom, bedframe, sleeper, chamber, tablet, vessel, platter, bowing, kneel, dim, beast, kneelRobe, pile, upper, shining, tigris, shade, scrollDesk, TAU };
}
