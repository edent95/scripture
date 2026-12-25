// 《创世记》约瑟在埃及那几章（41–45）共用的布景：约瑟办公的大厅（royal 1 = 法老的大殿）、柱子、椅子、粮仓、麻袋、银包、银杯、战车。
// 用法：import { EGYPT_FOLK, HALL, egyptStage } from './egypt-stage.js'；const S = bibleStage(K, { ...EGYPT_FOLK, 自己的配角 }), E = egyptStage(S, K)；（K 就是 sets 收到的那个，画笔在里面）
//   E.hall(v, now, {…}) 画整个背景（自己盖满，不用另画天），再 S.lens(v, 1, () => { E.lord(HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH }); … }) 画人。
// 大厅的位置（人的脚底）：地 y = HALL.floor；约瑟的台子 y = HALL.dais，椅子 x = HALL.seat，朝左坐；来的人从左边 HALL.door 进，跪在 x 60–240；右边 HALL.side 是通里屋的门，挂着帘子（42 他转身哭、43 他躲进去哭）。
import { TAU, cl, lerp } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';

export const HALL = { floor: 236, dais: 222, seat: 330, sitH: 27, door: -190, side: 500 };
/** 埃及那边的配角：scribe 抄写的人，guard 兵，interp 翻译，steward 管家，egyptman 平民 */
export const EGYPT_FOLK = {
  scribe: { ...FOLK.pharaoh, wrap: undefined, sash: '#8a5a3a', edge: '#e8cf9a', skin: '#a06a45' },
  guard: { ...FOLK.pharaoh, wrap: '#e6dcc0', band: '#b8433a', top: '#d6ccae', cloth: '#e6dcc0', shade: '#c4b896', sash: '#b8433a', skin: '#a26a44', gown: 0 },
  interp: { ...FOLK.pharaoh, wrap: undefined, top: '#d9a05a', cloth: '#d9a05a', shade: '#b8813f', sash: '#7a3f52', skin: '#a86f48' },
  steward: { ...FOLK.pharaoh, wrap: '#efe6cf', band: '#2f8f8a', top: '#8fc0b4', cloth: '#8fc0b4', shade: '#6a9c90', sash: '#e0a040' },
  egyptman: { ...FOLK.pharaoh, wrap: undefined, edge: '#d8c39a', top: '#d9c8a2', cloth: '#ead9b4', shade: '#c8b48a', sash: '#a8683f', skin: '#a26a44', gown: 0 },
  // 约瑟故事里的三个人（39–42 章）：酒政、膳长，和外衣被扯走以后的约瑟（里面青绿的上衣，下身粗麻布）
  cupman: { ...FOLK.pharaoh, wrap: undefined, band: undefined, skin: '#a56b45', top: '#f6f0e0', cloth: '#f6f0e0', shade: '#d8cfb8', sash: '#8a2f4a' },
  baker: { ...FOLK.pharaoh, skin: '#9a623f', top: '#f0dcae', cloth: '#f0dcae', shade: '#d1b87e', sash: '#c9702e', wrap: '#f6eeda', band: '#c9702e' },
  josephp: { ...FOLK.pharaoh, wrap: undefined, band: undefined, skin: '#b57c55', hair: '#241a1a', top: '#3f8f8a', cloth: '#d9cdb0', shade: '#bdb08f', sash: '#8a6a44', edge: '#e8cf9a' },
};
/** 约瑟的几个哥哥，37–50 章每一章都用这一份（流便、西缅、犹大、便雅悯在 FOLK）。naph、issa 是短名 */
const kin = (b, c, d, s, more = {}) => ({ ...FOLK[b], cloth: c, top: c, shade: d, sash: s, ...more });
export const BROTHERS = {
  levi: kin('simeon', '#a85a3a', '#84432a', '#e6d3a0', { hair: '#2f211c', beard: '#2f211c' }), dan: kin('brother2', '#4f6a8a', '#3b526e', '#d9b060'), naphtali: kin('brother', '#8a9a5a', '#6c7a42', '#5a3f2a', { wrap: '#dfe0bd', band: '#6c7a42' }),
  gad: kin('brother2', '#8c4f4a', '#6d3a38', '#caa86a', { wrap: '#dcc0a8', band: '#6d3a38' }), asher: kin('brother', '#c08a3f', '#98692a', '#6b3a2a'), issachar: kin('brother2', '#6f5f8a', '#55476e', '#d8c79a'), zebulun: kin('brother', '#3f7f8a', '#2e626c', '#e0c890', { wrap: '#bcd8d8', band: '#2e626c' }),
};
BROTHERS.naph = BROTHERS.naphtali; BROTHERS.issa = BROTHERS.issachar; BROTHERS.zeb = BROTHERS.zebulun; BROTHERS.iss = BROTHERS.issachar;
/** 彩衣的颜色，从领口到下摆一条一条；OLD 是沾了土、旧了的 */
export const COAT = ['#c8413c', '#fbedc9', '#2f918c', '#f2b541', '#c8413c', '#3c68ab', '#fbedc9', '#2f918c', '#f2b541', '#c8413c', '#3c68ab', '#f2b541'], COAT_OLD = ['#9d332f', '#d3c39c', '#22706c', '#c48d2c', '#9d332f', '#2c5088', '#d3c39c', '#22706c', '#c48d2c', '#9d332f', '#2c5088', '#c48d2c'];
/** 彩衣的料子，当颜色用；old 1 旧的 */
export const coatCloth = (g, old = 0) => { const cs = old ? COAT_OLD : COAT, q = g.createLinearGradient(0, -88, 0, -4); cs.forEach((c, i) => { q.addColorStop(i / cs.length + (i ? 0.001 : 0), c); q.addColorStop((i + 1) / cs.length, c); }); return q; };
/** 穿着彩衣的约瑟：bibleStage(K, { …, robed: robedLook(K.g) }) */
export const robedLook = (g) => ({ ...FOLK.joseph, cloth: coatCloth(g), top: coatCloth(g), shade: coatCloth(g, 1), sash: '#8a2f38', edge: '#fbedc9' });

export function egyptStage(S, K) {
  const { g } = K, { poly, limb, box, oval, glow, fade, put, wash, lens, person, steed, palm } = S;
  const TEAL = '#2f7f8a', RED = '#b8433a', GOLD = '#f0b451';
  /** 纸莎草花头的大柱子，底在 (x, y)，高 h、宽 w */
  const column = (x, y, h, w = 34, c = '#d8b27c', d = '#b98f5e') => {
    const t = y - h; box(x - w / 2, t, w, h, c); box(x + w * 0.16, t, w * 0.34, h, d); for (const u of [-0.24, -0.02]) limb([[x + w * u, t + h * 0.2], [x + w * u, y - h * 0.12]], 'rgba(120,80,50,.22)', 1.6);
    poly([[x - w * 0.5, t + 46], [x - w * 0.95, t + 6], [x + w * 0.95, t + 6], [x + w * 0.5, t + 46]], TEAL); for (let n = -3; n <= 3; n++) poly([[x + n * w * 0.14 - 1.6, t + 46], [x + n * w * 0.26 - 3.4, t + 6], [x + n * w * 0.26 + 3.4, t + 6], [x + n * w * 0.14 + 1.6, t + 46]], n % 2 ? GOLD : RED);
    box(x - w * 1.02, t - 6, w * 2.04, 13, c); box(x - w * 0.56, t + 46, w * 1.12, 5, GOLD); box(x - w * 0.56, t + 54, w * 1.12, 5, RED); box(x - w * 0.56, t + 62, w * 1.12, 5, TEAL);
    box(x - w * 0.56, y - 34, w * 1.12, 5, TEAL); box(x - w * 0.56, y - 26, w * 1.12, 5, GOLD); box(x - w * 0.72, y - 12, w * 1.44, 12, d, 2);
  };
  /** 墙上的一条莲花花边 */
  const frieze = (x0, x1, y, k = 1) => { box(x0, y - 3 * k, x1 - x0, 3 * k, GOLD); box(x0, y, x1 - x0, 20 * k, '#e4c990'); box(x0, y + 20 * k, x1 - x0, 3 * k, GOLD); for (let x = x0 + 12 * k, n = 0; x < x1; x += 24 * k, n++) { const c = n % 2 ? RED : TEAL; poly([[x - 8 * k, y + 4 * k], [x, y + 18 * k], [x + 8 * k, y + 4 * k], [x + 3.4 * k, y + 9 * k], [x, y + 2 * k], [x - 3.4 * k, y + 9 * k]], c); } };
  /** 椅子，朝左；坐面离地 h。big 1 = 法老的宝座 */
  const chair = (x, y, h = 27, big = 0) => put(x, y, 1, () => {
    const t = big ? 104 : 78, c = big ? '#e0a040' : '#8a5a3a', d = big ? '#b87c2c' : '#6d4530';
    poly([[10, -h], [16, -t], [25, -t - 3], [24, 0], [16, 0], [15, -h + 4]], d); box(-20, -h - 1, 40, 7, c, 2); for (const u of [-18, 14]) { box(u, -h + 4, 6, h - 4, c, 2); poly([[u - 5, 0], [u - 3, -5], [u + 6, -6], [u + 7, 0]], c); } limb([[-14, -h + 14], [15, -h + 14]], d, 2.6);
    limb([[16, -t + 6], [12, -h - 2]], big ? RED : TEAL, 6); limb([[-16, -h - 17], [15, -h - 19]], c, 4); limb([[-15, -h - 17], [-15, -h]], c, 3.4); if (big) { oval(21, -t - 8, 7, 7, '#f7d271'); limb([[19, -t + 14], [15, -h - 10]], GOLD, 2); }
  });
  /** 门洞：外面亮着；night 1 是夜里 */
  const gateway = (x, y, w, h, now, night = 0) => { glow(x, y - h / 2, h * 0.9, 0.5 * (1 - night), '255,232,180'); box(x - w / 2 - 12, y - h - 14, w + 24, h + 14, '#caa270'); box(x - w / 2 - 20, y - h - 26, w + 40, 14, '#e0bd86', 2); g.save(); g.beginPath(); g.rect(x - w / 2, y - h, w, h); g.clip(); box(x - w, y - h, w * 2, h, night > 0.5 ? '#1f2752' : '#a8d2d8'); box(x - w, y - h * 0.3, w * 2, h, night > 0.5 ? '#2c2f55' : '#ecd49c'); palm(x + 8, y - h * 0.24, 0.62, now); if (night > 0.5) box(x - w, y - h, w * 2, h, 'rgba(20,24,64,.55)'); g.restore(); if (night < 0.5) poly([[x - w / 2, y], [x + w / 2, y], [x + w / 2 + 130, y + 60], [x - w / 2 + 60, y + 60]], 'rgba(255,236,190,.3)'); };
  /** 通里屋的门：帘子 open 0 垂着 1 拉开 */
  const sideDoor = (x, y, now, open = 0) => { box(x - 36, y - 134, 72, 134, '#caa270'); box(x - 42, y - 144, 84, 12, '#e0bd86', 2); box(x - 26, y - 124, 52, 124, '#231d3a'); const w = lerp(52, 13, open), q = Math.sin(now * 0.9) * 1.2; poly([[x - 26, y - 124], [x - 26 + w, y - 124], [x - 26 + w + q * (1 - open), y - 5], [x - 26, y - 5]], '#a8433f'); for (let n = 1; n < 5; n++) limb([[x - 26 + (w * n) / 5, y - 122], [x - 26 + (w * n) / 5 + q * (1 - open) * 0.7, y - 7]], '#8a3234', 2.4); limb([[x - 26, y - 10], [x - 26 + w, y - 10]], GOLD, 3); };
  /** 大厅的整个背景。royal 1 = 法老的大殿（台子高，宝座是金的）；night 0–1 天黑；curtain 帘子拉开多少；seat false 不画椅子 */
  function hall(v, now, { royal = 0, night = 0, curtain = 0, seat = true } = {}) {
    wash(royal ? ['#22305e', '#36588a', '#5d8aa0'] : ['#34375f', '#514f7a', '#75678a'], -120, 220);
    // 后墙：花边，下面画着一丛丛芦苇；一排柱子
    lens(v, 0.62, () => {
      frieze(-1500, 1900, 40, 1.1); box(-1500, 206, 3400, 200, royal ? '#2b4a74' : '#433f69');
      for (let n = -12; n < 20; n++) { const x = n * 78 + 14; for (const [u, h] of [[-12, 62], [0, 82], [12, 56]]) { limb([[x + u * 0.4, 208], [x + u, 208 - h]], royal ? 'rgba(150,196,190,.32)' : 'rgba(160,150,190,.3)', 2.6); poly([[x + u, 210 - h], [x + u - 7, 198 - h], [x + u + 7, 198 - h]], royal ? 'rgba(150,196,190,.38)' : 'rgba(176,160,200,.34)'); } }
      for (let n = -7; n < 12; n++) column(n * 150 + 62, 232, 300, 32, royal ? '#d9a86c' : '#c39a6e', royal ? '#b88448' : '#a27c56');
      // 高窗里斜下来的光
      if (night < 0.98) fade(1 - night, () => { for (const x of [-250, 50, 350, 650]) { poly([[x, -30], [x + 26, -30], [x + 150, 240], [x + 70, 240]], 'rgba(255,232,180,.10)'); } });
    });
    lens(v, 1, () => {
      box(-1600, 224, 3600, 900, royal ? '#c99a62' : '#b98d62'); box(-1600, 224, 3600, 3, 'rgba(90,56,40,.4)'); for (let n = -14; n < 20; n++) limb([[n * 100, 227], [(n * 100 - 200) * 1.7 + 200, 340]], 'rgba(110,70,44,.22)', 1.6); for (const y of [246, 276, 320]) limb([[-1600, y], [1900, y]], 'rgba(110,70,44,.2)', 1.6);
      gateway(HALL.door, 228, 86, 158, now, night); sideDoor(HALL.side, 228, now, curtain);
      if (royal) { box(228, 230, 222, 12, '#a87440', 1); box(244, 222, 190, 10, '#d9ac6c', 1); box(228, 230, 222, 2.4, GOLD); for (let n = 0; n < 9; n++) poly([[248 + n * 21, 224], [258 + n * 21, 231], [268 + n * 21, 224]], n % 2 ? RED : TEAL); poly([[268, 40], [420, 40], [432, 62], [256, 62]], RED); limb([[256, 62], [432, 62]], GOLD, 4); for (let n = 0; n < 12; n++) poly([[258 + n * 14.6, 64], [265 + n * 14.6, 74], [272 + n * 14.6, 64]], n % 2 ? GOLD : TEAL); box(410, 62, 8, 162, '#e0a040'); }
      else { box(258, 231, 172, 11, '#96684a', 1); box(268, 222, 152, 11, '#c79a6c', 1); limb([[268, 223], [420, 223]], GOLD, 2.4); }
      if (seat) chair(HALL.seat, HALL.dais, HALL.sitH, royal);
    });
  }
  /** 夜里或暗下来的房间，盖在最上面 */
  const dim = (a, c = '14,14,48') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(-1600, -900, 3800, 2400); } };
  /** 掌权的约瑟：和 person('josephlord', …) 一样，脖子上多一条金链；ring 1 手上有印戒。o.chain = 0 不画 */
  function lord(x, y, o = {}) {
    person('josephlord', x, y, o); if (o.chain === 0) return;
    const { k = 1, face = 1, sit = 0, seat = 14, lean = 0, breath = 0 } = o, hx = lerp(0, -4, sit), hy = lerp(-47, -seat, sit) - (o.step == null ? 0 : Math.abs(Math.cos(o.step)) * 1.6);
    fade(o.a ?? 1, () => put(x, y, k, () => put(hx + Math.sin(lean) * 35, hy - Math.cos(lean) * 35 - breath, 1, () => { limb([[-9, -1], [-5, 6], [1, 9.5], [7, 6], [10, -1]], '#d8892e', 4.6); limb([[-9, -1], [-5, 6], [1, 9.5], [7, 6], [10, -1]], '#ffd277', 2.6); oval(1.4, 12, 3.4, 3.6, '#ffd277'); oval(1.4, 12, 1.7, 1.8, TEAL); }, lean), 0, face));
  }
  /** 脸伏在地上下拜的人。b 0 站着 → 1 伏在地上；(x, y) 脚底 */
  const bowing = (who, x, y, b = 1, o = {}) => { const q = cl(b); if (q < 0.04) return person(who, x, y, o); person(who, x, y, { ...o, sit: q, seat: lerp(24, 15, q), legs: q > 0.5 ? 'cross' : 'front', lean: 1.42 * q, nod: 0.42 * q, step: null, h1: [lerp(8, 47, q), lerp(-40, -3, q)], h2: [lerp(4, 43, q), lerp(-40, -3, q)] }); };
  /** 装粮的麻袋，底在 (x, y)；open 1 袋口敞着看得见粮食；c 袋子的颜色；tie 扎口绳的颜色 */
  const sack = (x, y, k = 1, { open = 0, c = '#b8925e', d = '#987445', tie = '#6b4a30', full = 1 } = {}) => put(x, y, k, () => { const h = lerp(20, 38, full); g.beginPath(); g.moveTo(-15, 0); g.bezierCurveTo(-23, -h * 0.4, -19, -h * 0.85, -9, -h); g.lineTo(9, -h); g.bezierCurveTo(19, -h * 0.85, 23, -h * 0.4, 15, 0); g.closePath(); g.fillStyle = c; g.fill(); poly([[5, 0], [11, -h * 0.9], [18, -h * 0.55], [17, -3], [15, 0]], d); if (open) { oval(0, -h, 12, 4.6, '#6a4a2c'); oval(0, -h + 0.4, 9.6, 3.2, '#e2b95c'); limb([[-12, -h + 1], [-14, -h + 6]], c, 4); limb([[12, -h + 1], [14, -h + 6]], d, 4); } else { poly([[-7, -h], [-10, -h - 9], [-2, -h - 6], [3, -h - 10], [10, -h - 8], [7, -h]], c); limb([[-8, -h], [8, -h]], tie, 3.4); } for (const [u, w] of [[-8, 0.35], [-2, 0.6], [4, 0.3]]) limb([[u, -h * w], [u + 4, -h * w - 1]], 'rgba(90,60,36,.3)', 1.4); });
  /** 一小包银子；open 1 散开看得见银块（那时没有钱币） */
  const silver = (x, y, k = 1, open = 0, shine = 1) => { if (shine) glow(x, y - 6 * k, 26 * k, 0.32, '225,236,250'); put(x, y, k, () => { if (open) { poly([[-15, 0], [-10, -4], [11, -4], [16, 0]], '#8f6a86'); for (const [u, w, r] of [[-6, -4, 0.2], [2, -5, -0.3], [8, -3, 0.5], [-1, -8.5, 0.1]]) { oval(u, w, 5, 3, '#aebccd', r); oval(u - 0.6, w - 0.9, 3.8, 1.8, '#eef4fa', r); } } else { oval(0, -7, 9.5, 7.6, '#8f6a86'); oval(2.6, -5.6, 6, 5.4, '#7a5672'); poly([[-4, -13], [-6, -19], [0, -16.6], [6, -19], [4, -13]], '#a27c98'); limb([[-4.6, -13.4], [4.6, -13.4]], '#eef4fa', 2.2); } }); };
  /** 约瑟的银杯（44 章） */
  const cup = (x, y, k = 1) => { glow(x, y - 9 * k, 34 * k, 0.4, '225,236,250'); put(x, y, k, () => { poly([[-9, -20], [9, -20], [6, -8], [2, -5], [2, -2], [6, 0], [-6, 0], [-2, -2], [-2, -5], [-6, -8]], '#dfe8f0'); poly([[2, -20], [9, -20], [6, -8], [2, -5], [2, -2], [6, 0], [1, 0]], '#aebccd'); limb([[-8.4, -16], [8.4, -16]], '#6f8fb0', 1.8); oval(0, -20, 9, 2.4, '#8496aa'); }); };
  /** 泥砖粮仓：圆顶，上面有倒粮的口，下面有门；full 门里看得见多少粮，open 门开了没有 */
  const silo = (x, y, k = 1, { open = 0, c = '#e0bd8a', d = '#c29a66' } = {}) => put(x, y, k, () => { g.beginPath(); g.moveTo(-40, 0); g.lineTo(-40, -52); g.bezierCurveTo(-38, -92, -14, -108, 0, -108); g.bezierCurveTo(14, -108, 38, -92, 40, -52); g.lineTo(40, 0); g.closePath(); g.fillStyle = c; g.fill(); g.beginPath(); g.moveTo(16, 0); g.lineTo(16, -52); g.bezierCurveTo(16, -84, 8, -102, 0, -108); g.bezierCurveTo(14, -108, 38, -92, 40, -52); g.lineTo(40, 0); g.closePath(); g.fillStyle = d; g.fill(); box(-8, -113, 16, 8, '#8a5f3c', 2); limb([[-39, -52], [39, -52]], 'rgba(120,76,44,.35)', 2); box(-13, -34, 26, 34, '#5a3a28', 2); if (open > 0.02) { poly([[-12, 0], [-12, -30 * open], [0, -34 * open], [12, -28 * open], [12, 0]], '#e2b95c'); poly([[-12, 0], [-24 * open - 8, 4], [26 * open + 8, 4], [12, 0]], '#e2b95c'); } box(-13, -34, 26, lerp(34, 5, open), '#9a6a42', 1); if (open < 0.5) limb([[-13, -17], [13, -17]], '#6d4530', 3); });
  /** 两轮马车，头朝右，(x, y) 是轮子着地的地方；riders 在车板上画人（原点是车板） */
  const chariot = (x, y, k, now, { go = 1, riders, c = '#e0a040' } = {}) => put(x, y, k, () => {
    limb([[10, -26], [70, -34], [104, -44]], '#8a5a34', 4); steed(98, -Math.abs(Math.sin(now * 7)) * 3 * go, 0.98, now, '#e6d6c0', '#c9b59a'); steed(112, 2 - Math.abs(Math.sin(now * 7 + 1)) * 3 * go, 0.98, now + 1);
    if (riders) put(0, -28, 1, riders);
    poly([[-22, -28], [-26, -34], [16, -34], [26, -76], [34, -76], [30, -26]], c); limb([[16, -36], [27, -74], [-4, -54], [-24, -34]], RED, 3); oval(22, -48, 5, 7, TEAL); limb([[-24, -28], [31, -28]], '#8a5a34', 5);
    put(0, -20, 1, () => { g.beginPath(); g.arc(0, 0, 19, 0, TAU); g.strokeStyle = '#7a4a2c'; g.lineWidth = 4.6; g.stroke(); for (let n = 0; n < 3; n++) limb([[Math.cos((n * Math.PI) / 3) * 17, Math.sin((n * Math.PI) / 3) * 17], [-Math.cos((n * Math.PI) / 3) * 17, -Math.sin((n * Math.PI) / 3) * 17]], '#a86a3c', 2.6); oval(0, 0, 3.6, 3.6, GOLD); }, go ? now * 5 : 0);
  });
  /** 远处的埃及：尼罗河、棕榈、金字塔。画在天后面、地前面，y 是地平线 */
  const skyline = (v, now, y = 200, { river = 1 } = {}) => { lens(v, 0.3, () => { for (const [x, w, h] of [[20, 74, 62], [96, 50, 42], [420, 60, 50]]) { poly([[x - w, y + 4], [x, y - h], [x + w, y + 4]], '#d9b98c'); poly([[x + w * 0.16, y + 4], [x, y - h], [x + w, y + 4]], '#bd9870'); } box(-1500, y, 3400, 300, '#cdb480'); }); if (river) lens(v, 0.5, () => { box(-1500, y + 6, 3400, 18, '#5aa0b4'); for (let n = -10; n < 16; n++) limb([[n * 90 + Math.sin(now * 0.6 + n) * 8, y + 14], [n * 90 + 30 + Math.sin(now * 0.6 + n) * 8, y + 14]], 'rgba(240,250,250,.5)', 1.6); for (let n = -7; n < 12; n++) palm(n * 118 + 30, y + 8, 0.42 + (((n % 3) + 3) % 3) * 0.06, now); }); };
  /** 干裂的地：从 y 往下，a 浓淡，x0–x1 的范围 */
  const cracks = (y, a = 1, x0 = -900, x1 = 1300, c = '90,56,36') => { if (a < 0.02) return; for (let r = 0; r < 4; r++) { const yy = y + 8 + r * r * 9 + r * 9, w = 46 + r * 26; for (let n = Math.floor(x0 / w); n * w < x1; n++) { const j = (((n * 7 + r * 13) % 11) + 11) % 11, x = n * w + j * 2; if (x < x0) continue; limb([[x, yy], [x + w * 0.34, yy + 4 + (j % 3) * 2], [x + w * 0.62, yy - 1], [x + w * 0.96, yy + 3]], `rgba(${c},${0.5 * a})`, 1.6 + r * 0.7); limb([[x + w * 0.34, yy + 4 + (j % 3) * 2], [x + w * 0.24, yy + 12 + r * 6]], `rgba(${c},${0.42 * a})`, 1.3 + r * 0.6); } } };
  /** 彩衣摊开举着的样子，(x, y) 是下摆中点，领口在 y − 87k；spread 袖子张多开；old 1 旧了；torn 1 撕破了 */
  const robe = (x, y, k = 1, { rot = 0, spread = 1, old = 0, torn = 0, sway = 0 } = {}) => put(x, y, k, () => {
    const a = lerp(-52, -74, spread), b = lerp(24, 37, spread), w = sway, c = old ? COAT_OLD[1] : COAT[1]; poly([[-9, -87], [9, -87], [14, -84], [b + 2, a - 5], [b, a + 8], [14, -68], [13 + w * 0.5, -44], [20 + w, -5], [-20 + w, -5], [-13 + w * 0.5, -44], [-14, -68], [-b, a + 8], [-b - 2, a - 5], [-14, -84]], coatCloth(g, old));
    poly([[-13 + w * 0.5, -44], [-20 + w, -5], [-8 + w, -5], [-5 + w * 0.5, -50]], 'rgba(60,20,40,.22)'); oval(0, -86.5, 7, 3, '#5a2430'); limb([[-19 + w, -5], [19 + w, -5]], c, 2.4); limb([[b + 1, a - 4], [b, a + 7]], c, 2.4); limb([[-b - 1, a - 4], [-b, a + 7]], c, 2.4);
    if (torn) { poly([[-8, -58], [-1, -50], [-3, -40], [6, -24], [3, -4], [-6, -3], [-3, -20], [-10, -38]], '#3a2028'); limb([[8, -60], [12, -36]], '#5a2a30', 2.4); }
  }, rot);
  /**
   * 埃及的监牢（39–42 章同一座）：半在地下。地 y = 238；右边石阶从 (324, 238) 上到 (404, 138)，门在上面 x 426–478，人站在哪一级用 E.STEP(x)；
   * 墙高处三道窄窗 x 150–197，光斜着落到 x 222–318；墙上刻的道道从 (40, 112) 起，14 道一排。
   * sun 0 夜 → 1 白天；door 门开几成；feet 1 门缝外有人走动；marks 刻了几道。prison 只画，不带镜头；cell 盖满底色、带镜头。
   */
  const STEP = (x) => (x >= 404 ? 138 : x <= 324 ? 238 : 138 + Math.ceil((404 - x) / 16) * 20);
  const bricks = (x0, x1, y0, y1, w, h, c) => { g.beginPath(); for (let y = y0, r = 0; y <= y1; y += h, r++) { g.moveTo(x0, y); g.lineTo(x1, y); for (let x = x0 + (r % 2) * w * 0.5; x < x1; x += w) { g.moveTo(x, y); g.lineTo(x, Math.min(y1, y + h)); } } g.strokeStyle = c; g.lineWidth = 2; g.stroke(); };
  function prison(now, { door = 0, sun = 1, feet = 0, marks = 0 } = {}) {
    const day = cl(sun), open = cl(door), ray = `${Math.round(lerp(150, 255, day))},${Math.round(lerp(170, 234, day))},${Math.round(lerp(235, 184, day))}`;
    box(-1600, -900, 3600, 1140, '#55485a'); bricks(-720, 1120, -330, 238, 58, 31, '#43384a'); for (let n = 0; n < 26; n++) box(-690 + Math.floor(RN[n + 210] * 30) * 58, -299 + Math.floor(RN[n + 240] * 17) * 31, 55, 28, RN[n + 270] > 0.5 ? 'rgba(255,226,190,.05)' : 'rgba(20,10,30,.12)');
    box(-1600, 200, 2000, 38, 'rgba(30,18,40,.16)');
    // 三道窄窗和斜下来的光
    const out = `rgb(${lerp(44, 252, day)},${lerp(56, 230, day)},${lerp(110, 176, day)})`; for (const u of [0, 18, 36]) { box(150 + u, 8, 11, 34, '#2c2334'); box(152 + u, 10, 7, 30, out); }
    glow(172, 26, 90, 0.2 + 0.5 * day, ray); poly([[150, 40], [197, 40], [318, 238], [222, 238]], `rgba(${ray},${0.1 + 0.13 * day})`); poly([[158, 40], [178, 40], [282, 238], [240, 238]], `rgba(${ray},${0.07 + 0.09 * day})`);
    // 地与石阶
    box(-1600, 238, 3600, 900, '#6a5850'); box(-1600, 238, 3600, 5, '#7d6a5e'); for (let n = 0; n < 24; n++) limb([[-560 + n * 62, 243], [-600 + n * 70, 330]], '#5a4a45', 2); oval(270, 252, 62, 8, `rgba(${ray},${0.1 + 0.2 * day})`);
    box(404, 138, 1600, 100, '#4a3e50'); bricks(404, 1120, 138, 236, 58, 25, '#3a3042'); for (let n = 0; n < 5; n++) { const x = 324 + n * 16, y = 218 - n * 20; box(x, y, 404 - x, 238 - y, '#4a3e50'); box(x, y, 17, 6, '#8a7670'); box(x, y + 6, 3, 14, '#3a3042'); } box(404, 138, 1600, 6, '#8a7670');
    // 门
    box(418, 22, 68, 116, '#3a3042'); box(426, 30, 52, 108, open > 0.02 ? '#ffeec2' : '#1c1420'); if (open < 0.98) { const w = Math.max(3, 52 * (1 - open)); box(426, 30, w, 108, '#6b4530'); for (let n = 1; n < 4; n++) limb([[426 + (w * n) / 4, 31], [426 + (w * n) / 4, 137]], '#4a2f22', 2); for (const u of [51.6, 111]) box(426, u, w, 7, '#8a7a5a'); }
    if (open > 0.02) { glow(450, 90, 150 * open, 0.8 * open, '255,230,170'); poly([[426, 40], [426, 138], [404, 138], [324, 238], [150, 238]], `rgba(255,234,186,${0.2 * open})`); }
    if (!open) { limb([[427, 136.4], [477, 136.4]], `rgba(255,214,140,${0.55 + 0.4 * feet})`, 2.6); if (feet) { glow(452, 137, 44, 0.8 * feet); for (const [u, r] of [[436, 0], [444, 1], [460, 2], [468, 0.5]]) { const w = Math.sin(now * 3 + r * 2); box(u + w * 2.5, 133.6, 6, 5, '#1c1420'); } } }
    for (let n = 0; n < Math.ceil(marks); n++) { const x = 40 + (n % 14) * 8 + RN[n % 90] * 2, y = 112 + Math.floor(n / 14) * 17, h = 12 * cl(marks - n); limb([[x, y], [x + RN[(n + 9) % 90] * 2.4 - 1, y + h]], '#e6d6c0', 2); }
  }
  function cell(v, now, o = {}) { wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => prison(now, o)); }
  /** 袍子上的血：几块不规则的暗红，(x, y) 是中间；只是颜色，不往下流 */
  const stain = (x, y, k = 1) => put(x, y, k, () => { for (const [u, w, a, b, r] of [[-7, -6, 7, 4.6, 0.5], [-2, -2, 5, 6, 0.2], [8, 7, 6.4, 4, -0.4], [12, 10, 3.6, 3.4, 0], [-9, 15, 4, 2.8, 0.3], [3, -15, 3.2, 2.4, 0.2]]) oval(u, w, a, b, '#5c1620', r); });
  return { stain, HALL, STEP, cracks, cell, prison, robe, column, frieze, chair, gateway, sideDoor, hall, dim, lord, bowing, sack, silver, cup, silo, chariot, skyline };
}
