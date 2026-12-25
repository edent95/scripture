// 《撒母耳记上》1–4 章示罗的会幕：外面的院子（court）、大帐幕（tabernacle）、里面（inside，有灯、帘子、远处的约柜）、约柜（ark）、以利的椅子（seat）。
// 用法：import { SHILOH, SHILOH_FOLK, shilohStage } from './shiloh-stage.js'；const S = bibleStage(K, { ...SHILOH_FOLK, 自己的配角 }), H = shilohStage(S);
//   外面：H.court(v, now, { sky: 'day' }) 画整个背景（自己盖满），再 S.lens(v, 1, () => { H.seat(…); person(…) }) 画人。
//   里面：H.inside(v, now, { night: 1, lamp: 1, veil: 0.6 }) 也自己盖满，再 S.lens(v, 1, …) 画人。
// 位置（人的脚底）见 SHILOH：地 y = floor；外面门在 x = door（门框左右各 34），以利的椅子在门框右边 x = seat，朝左坐；坛在 x = altar，煮肉、献祭在左半边。
// 里面：灯台在 x = lamp，帘子在 x = veil，约柜在帘子后面；左边 x 60–180 是空地，给人躺、站。
import { cl, lerp } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';

export const SHILOH = { floor: 238, door: 250, seat: 318, sitH: 27, altar: 42, lamp: 232, veil: 330 };
/** 这几章的配角。撒母耳用 FOLK.samuelboy，大小用 k：刚断奶 0.42，小孩 0.55–0.7，第 3 章 0.75 左右；以利用 FOLK.eli，哈拿用 FOLK.hannah */
export const SHILOH_FOLK = {
  hophni: { ...FOLK.man, cloth: '#efe6d2', top: '#efe6d2', shade: '#cabfa4', sash: '#a83a3a', hair: '#1d1518', beard: '#1d1518', turban: '#c9503f', skin: '#9a623f' },
  phinehas: { ...FOLK.man, cloth: '#e6dcc4', top: '#e6dcc4', shade: '#beb294', sash: '#7a3f6a', hair: '#3a231c', beard: '#3a231c', turban: '#8a4f7a', skin: '#a56b45' },
  priestman: { ...FOLK.servant, cloth: '#d9c39a', top: '#d9c39a', shade: '#b39d74', sash: '#a83a3a', gown: 0 },
  elkanah: { ...FOLK.man, cloth: '#8a6a42', top: '#8a6a42', shade: '#6b5030', sash: '#e6d3a0', wrap: '#e6d8b4', band: '#8a6a42' },
  peninnah: { ...FOLK.woman, cloth: '#b8563f', top: '#b8563f', shade: '#91402e', sash: '#f0c46a', wrap: '#eab09a', band: '#91402e' },
};

/** 非利士兵的羽冠（4–14 章同一顶）：给 S.person 包一层，名单里的人自动戴上。要在 shilohStage(S) 和解构 person 之前调用 */
export function feathered(S, names) {
  const { limb, put, fade, person } = S;
  S.person = (who, x, y, o = {}) => {
    person(who, x, y, o); if (!names.includes(who)) return;
    const { k = 1, face = 1, sit = 0, seat = 14, lean = 0, nod = 0, step = null, a = 1, breath = 0 } = o, bob = step === null ? 0 : Math.abs(Math.cos(step)) * 1.6, n = lean * 0.55 + nod;
    const hx = lerp(0, -4, sit) + Math.sin(lean) * 35 + Math.sin(n) * 15, hy = lerp(-47, -seat, sit) - bob - Math.cos(lean) * 35 - breath - Math.cos(n) * 15;
    fade(a, () => put(x + hx * k * face, y + hy * k, k, () => { for (let i = 0; i < 7; i++) { const u = -9 + i * 3.4; limb([[u, -9], [u * 1.25, -23 + Math.abs(i - 3) * 0.9]], i % 2 ? '#e9dcc0' : '#c9503f', 2.8); } limb([[-11, -8], [12, -9.6]], '#e9c978', 3.4); }, n * face, face));
  };
  return S;
}

export function shilohStage(S) {
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person } = S;
  const BLUE = '#3f6aa8', PURPLE = '#7a4a8c', RED = '#b8433a', GOLD = '#e0a94c', LIGHT = '#f7d58a', LINEN = '#d9be8c';
  /** 约柜：金色木柜、盖上两片相对的翅膀（简单几何）、两根抬杆。原点在柜底中点，k = 1 时柜宽 84、高 46，杆伸到左右 pole；wings 0 不画翅膀；shine 发多少光；cover 1 用蓝布盖着（抬着走路时） */
  const ark = (x, y, k = 1, { shine = 0, wings = 1, pole = 78, cover = 0 } = {}) => put(x, y, k, () => {
    if (shine > 0) glow(0, -34, 120, 0.7 * shine, '255,224,150');
    limb([[-pole + 6, -15], [pole + 6, -15]], '#a8742e', 4.4);
    if (cover < 0.5) {
      box(-42, -42, 84, 40, GOLD, 2); box(-42, -42, 84, 6, LIGHT, 2); box(-42, -8, 84, 6, '#c08a34', 1); box(26, -36, 16, 28, '#c9923c');
      for (const u of [-28, -8, 12]) box(u, -31, 14, 19, '#cd9840', 1); for (const u of [-38, 34]) box(u, -2, 7, 4, '#a8742e', 1);
      box(-45, -49, 90, 8, LIGHT, 2); limb([[-44, -42], [44, -42]], '#a8742e', 1.4);
      if (wings) for (const f of [-1, 1]) { poly([[f * 38, -49], [f * 35, -66], [f * 24, -76], [f * 5, -73], [f * 14, -67], [f * 22, -60], [f * 27, -49]], GOLD); limb([[f * 35, -65], [f * 24, -75], [f * 6, -72.6]], LIGHT, 1.8); limb([[f * 31, -58], [f * 17, -68]], '#b9812f', 1.4); }
    } else { poly([[-48, -4], [-46, -50], [-20, wings ? -77 : -51], [20, wings ? -77 : -51], [46, -50], [48, -4]], BLUE); limb([[-47, -7], [47, -7]], GOLD, 2.4); for (const u of [-24, 2, 26]) limb([[u, -48], [u * 1.1, -10]], '#31558a', 2); }
    limb([[-pole, -11], [pole, -11]], '#d99a3e', 4.8); for (const u of [-34, 34]) { box(u - 4, -16, 8, 10, '#a8742e', 2); }
    for (const u of [-pole, pole]) oval(u, -11, 3, 3, LIGHT);
  });
  /** 四个祭司抬着约柜走，(x, y) 是中间的地面；face 朝哪边；go 在走 */
  const carried = (x, y, now, { k = 1, face = 1, go = 1, shine = 0.4, cover = 0, who = ['hophni', 'phinehas', 'priestman', 'priestman'] } = {}) => {
    const st = (n) => (go ? now * 5.4 + n * 1.5 : null), Y = y - 62 * k - (go ? Math.abs(Math.sin(now * 5.4)) * 1.2 * k : 0);
    for (const [n, u] of [[2, -76], [3, 66]]) person(who[n], x + u * k, y - 5 * k, { k: 0.96 * k, face, step: st(n), h1: [4, -78] });
    ark(x, Y, k, { shine, cover, pole: 96 }); for (const [n, u] of [[0, 88], [1, -92]]) person(who[n], x + u * k, y, { k, face, step: st(n), h1: [4, -76] });
  };
  /** 灯台：一根主干、左右各三根斜枝（直线），七个小灯碗。底在 (x, y)，高约 92；on 0–1 灯有多亮 */
  const lampstand = (x, y, k = 1, now = 0, on = 1) => {
    if (on > 0.02) glow(x, y - 92 * k, 120 * k, 0.75 * on, '255,206,130');
    put(x, y, k, () => {
      poly([[-17, 0], [-11, -7], [11, -7], [17, 0]], '#c08a34'); limb([[0, -5], [0, -82]], GOLD, 4.6);
      for (const f of [-1, 1]) for (let n = 1; n < 4; n++) limb([[0, -70 + n * 13], [f * n * 12, -82]], GOLD, 3.2);
      for (let n = -3; n < 4; n++) { const u = n * 12; poly([[u - 5, -87], [u + 5, -87], [u + 3, -81], [u - 3, -81]], LIGHT); if (on > 0.03) { const w = Math.sin(now * 7 + n * 2) * 0.8, h = 10 * on; poly([[u - 2.4, -87], [u + w, -88 - h], [u + 2.4, -87]], '#ffe9ae'); } }
      for (const u of [-22, -40, -58]) oval(0, u, 4, 2.6, LIGHT);
    });
  };
  /** 以利的椅子，朝左（face 1 朝右）；坐面离地 27；rot 往后倒（第 4 章） */
  const seat = (x, y, k = 1, { face = -1, rot = 0 } = {}) => put(x, y, k, () => { limb([[-15, -27], [-19, -74]], '#6d4530', 5); limb([[-12, -26], [-15, 0]], '#6d4530', 5); limb([[17, -26], [19, 0]], '#8a5a3a', 5); box(-19, -29, 40, 6, '#8a5a3a', 2); limb([[-17, -44], [15, -45], [16, -28]], '#8a5a3a', 3.6); limb([[-18, -66], [-16, -36]], PURPLE, 6); }, rot * face, face);
  /** 大帐幕的正面，门在中间，(x, y) 是门槛中点；门洞高 118、半宽 30。open 0 木门关着 1 开着；lit 里面亮灯；night 天黑 */
  const tabernacle = (x, y, k = 1, { now = 0, open = 1, lit = 0.4, night = 0 } = {}) => put(x, y, k, () => {
    const n = night, tone = (a, b) => (n > 0.5 ? b : a), w = Math.sin(now * 0.8) * 1.4;
    for (const f of [-1, 1]) { limb([[f * 168, -112], [f * 232, 4]], tone('#b98d5a', '#5a5470'), 1.6); limb([[f * 232, 6], [f * 229, -6]], tone('#7a5a3a', '#4a4058'), 4); }
    // 屋顶后面高起来的一截
    poly([[-116, -140], [-96, -186], [0, -206], [96, -186], [116, -140]], tone('#5d4650', '#2b2742')); limb([[-96, -186], [0, -206], [96, -186]], tone('#7d606a', '#413b5c'), 3);
    // 正面的木板墙，板上包金边；两边挂着绣花的细麻布
    box(-150, -128, 300, 130, tone('#a87842', '#4a3c50')); for (let q = -9; q < 10; q++) limb([[q * 16, -124], [q * 16, 0]], tone('#8c6234', '#3c3046'), 1.6);
    for (const f of [-1, 1]) { const a = Math.min(f * 44, f * 140); box(a, -118, 96, 108, tone(LINEN, '#8a88a4')); for (const [yy, c] of [[-118, BLUE], [-109, PURPLE], [-100, RED]]) box(a, yy, 96, 6, c); box(a, -18, 96, 4, tone(BLUE, '#34406c')); for (let q = 0; q < 5; q++) { const u = a + 10 + q * 19; limb([[u, -88], [u + w, -24]], tone('#c4a873', '#74728f'), 2); poly([[u + 9, -76], [u + 14, -68], [u + 9, -60], [u + 4, -68]], q % 2 ? PURPLE : BLUE); poly([[u + 9, -46], [u + 14, -38], [u + 9, -30], [u + 4, -38]], q % 2 ? RED : PURPLE); } }
    // 门洞里面
    box(-31, -118, 62, 120, `rgb(${Math.round(lerp(34, 214, lit))},${Math.round(lerp(26, 142, lit))},${Math.round(lerp(40, 74, lit))})`); if (lit > 0.02) { glow(0, -54, 96, 0.55 * lit, '255,206,130'); for (const [u, h] of [[-9, 62], [0, 66], [9, 62]]) { limb([[0, -34], [u, -h + 6]], '#a8742e', 2); poly([[u - 2, -h + 5], [u, -h - 5], [u + 2, -h + 5]], '#fff0bd'); } limb([[0, -4], [0, -40]], '#a8742e', 2.4); }
    // 门扇
    const d = lerp(30, 7, open); for (const f of [-1, 1]) { const a = f < 0 ? -31 : 31 - d; box(a, -118, d, 118, tone('#8a5a36', '#46364a')); box(a + d * 0.18, -108, d * 0.64, 44, tone('#9c6a42', '#544258'), 1); box(a + d * 0.18, -56, d * 0.64, 46, tone('#9c6a42', '#544258'), 1); }
    // 门框
    for (const f of [-1, 1]) { box(f * 36 - 6, -124, 12, 125, tone(GOLD, '#8a6a4a'), 1); box(f * 36 - 9, -6, 18, 8, tone('#c9ccd2', '#75789a'), 1); } box(-46, -132, 92, 13, tone(LIGHT, '#9a7a58'), 2);
    for (const u of [-146, 146]) { box(u - 5, -128, 10, 129, tone(GOLD, '#8a6a4a'), 1); box(u - 8, -6, 16, 8, tone('#c9ccd2', '#75789a'), 1); }
    // 顶上几层盖布：红皮子、黑羊毛
    poly([[-184, -106], [-156, -132], [0, -178], [156, -132], [184, -106], [160, -112], [0, -128], [-160, -112]], tone('#a8483c', '#4f2f48')); poly([[-182, -114], [-154, -140], [0, -188], [154, -140], [182, -114], [152, -124], [0, -146], [-152, -124]], tone('#4a3a42', '#231f38'));
    for (const u of [-110, -58, 58, 110]) limb([[u * 0.72, -186 + Math.abs(u) * 0.24], [u, -134 + Math.abs(u) * 0.06]], tone('#62505a', '#353050'), 2.4);
  });
  /** 院子的细麻布围子，一根根柱子，银色的头 */
  const fence = (x0, x1, y, night = 0) => { box(x0, y - 62, x1 - x0, 60, night > 0.5 ? '#6a6a8c' : '#eadfc6'); for (let x = x0; x <= x1; x += 58) { limb([[x + 29, y - 56], [x + 29, y - 8]], night > 0.5 ? '#5c5c7c' : '#d3c6a6', 2.4); box(x - 3, y - 68, 6, 68, night > 0.5 ? '#4a4460' : '#8f6a42'); box(x - 4, y - 72, 8, 6, night > 0.5 ? '#9c9cbc' : '#d3d6da', 1); } };
  /** 会幕前的铜坛：四角有角；fire 火多高 */
  const bronze = (x, y, k = 1, now = 0, fire = 0) => { put(x, y, k, () => { for (const f of [-1, 1]) poly([[f * 42, -46], [f * 45, -62], [f * 32, -47]], '#b0713a'); box(-42, -48, 84, 48, '#b0713a', 2); box(20, -46, 22, 46, '#935a2c'); box(-46, -50, 92, 8, '#cf8f50', 2); box(-44, -22, 88, 4, '#cf8f50'); for (let n = 0; n < 7; n++) limb([[-36 + n * 12, -40], [-36 + n * 12, -26]], '#8a5228', 2); for (const u of [-24, 0, 22]) limb([[u - 14, -53], [u + 14, -56]], '#5a3a2c', 6); }); if (fire > 0) S.blaze(x, y - 54 * k, 56 * k, fire, now); };
  /**
   * 整个院子的背景（盖满）。kind = 天色（SKIES 的名字）；sun 同 S.sky；open、lit 传给帐幕；fire 坛上的火多高，altar false 不画坛；chair false 不画以利的椅子
   */
  function court(v, now, { kind = 'day', sun = [70, 34, 17], hills, open = 1, lit = 0.4, fire = 20, altar = true, chair = true } = {}) {
    const n = kind === 'night' || kind === 'dark' ? 1 : 0, dusk = kind === 'dusk';
    S.sky(kind, v, now, { sun, hills: hills ?? (n ? ['#2c3160', '#232650'] : dusk ? ['#7f5a80', '#6b4a70'] : ['#a9a58c', '#94906f']) });
    lens(v, 0.86, () => { fence(-1454, 1900, 216, n); box(-1600, 214, 3600, 60, n ? '#34345a' : dusk ? '#a87456' : '#cda772'); });
    lens(v, 1, () => {
      S.flat(222, n ? '#34345a' : dusk ? '#a87456' : '#cda772'); for (let q = 0; q < 26; q++) oval(-420 + RN[q] * 1300, 244 + RN[q + 40] * 90, 10, 2.2, n ? 'rgba(20,18,50,.25)' : 'rgba(110,70,40,.18)');
      poly([[SHILOH.door - 34, 226], [SHILOH.door + 34, 226], [SHILOH.door + 110, 420], [SHILOH.door - 210, 420]], n ? 'rgba(110,110,160,.16)' : 'rgba(255,240,206,.28)');
      tabernacle(SHILOH.door, 227, 1, { now, open, lit, night: n }); if (altar) bronze(SHILOH.altar, 232, 1, now, fire); if (chair) seat(SHILOH.seat, SHILOH.floor);
    });
  }
  /**
   * 帐幕里面的整个背景（盖满）。night 0 白天 1 夜里；lamp 灯多亮；veil 帘子拉开多少（0 看不见约柜）；shine 约柜的光；table false 不画饼桌
   */
  function inside(v, now, { night = 1, lamp = 1, veil = 0.55, shine = 0.35, table = true } = {}) {
    const m = (a, b) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], night))).join(',')})`;
    wash([m([122, 84, 60], [24, 20, 48]), m([176, 126, 78], [52, 38, 66])]);
    lens(v, 0.72, () => {
      box(-1500, 10, 3400, 216, m([190, 138, 78], [66, 48, 72])); for (let x = -1480; x < 1900; x += 34) limb([[x, 14], [x, 224]], m([160, 112, 62], [52, 38, 62]), 2); for (const y of [74, 176]) box(-1500, y, 3400, 5, m([224, 172, 92], [104, 76, 76]));
      // 顶上绣花的幔子，一垂一垂
      box(-1500, -300, 3400, 316, m([92, 62, 82], [28, 22, 50])); for (let i = 0; i < 40; i++) { const x = -1360 + i * 80, c = [BLUE, PURPLE, RED][i % 3]; poly([[x, 6], [x + 80, 6], [x + 74, 26], [x + 40, 40 + Math.sin(now * 0.6 + i) * 1.2], [x + 6, 26]], c); limb([[x + 4, 24], [x + 40, 38 + Math.sin(now * 0.6 + i) * 1.2], [x + 76, 24]], GOLD, 2); } if (night > 0) box(-1500, -300, 3400, 344, `rgba(20,16,46,${0.5 * night})`);
    });
    lens(v, 1, () => {
      const y = 226, x = SHILOH.veil, w = 56, q = Math.sin(now * 0.8) * 1.6;
      S.flat(y - 4, m([148, 104, 68], [46, 34, 58])); for (let i = -14; i < 20; i++) limb([[i * 90, y], [(i * 90 - 200) * 1.6 + 200, 350]], 'rgba(30,16,30,.18)', 1.6);
      // 里面那一间：暗的，约柜在里面
      box(x - w, 64, w * 2, y - 64, '#1c1630'); if (shine > 0) glow(x, 178, 74, 0.6 * shine * cl(veil * 2), '255,220,150'); ark(x, y - 6, 0.62, { shine: shine * 0.5, pole: 62 });
      // 帘子：左右两幅往两边拉
      const c = lerp(w, 15, veil), cs = [BLUE, PURPLE, RED]; for (const f of [-1, 1]) { const e = x + f * w; for (let n = 0; n < 6; n++) { const a = e - (f * c * n) / 6, b = e - (f * c * (n + 1)) / 6; poly([[a, 62], [b, 62], [b + q * (1 - veil), y + 1], [a + q * (1 - veil) * 0.8, y + 1]], cs[n % 3]); } if (night > 0) poly([[e, 62], [e - f * c, 62], [e - f * c + q * (1 - veil), y + 1], [e, y + 1]], `rgba(20,16,46,${0.34 * night})`); }
      box(x - w - 12, 50, w * 2 + 24, 12, GOLD, 2); for (const f of [-1, 1]) { box(x + f * (w + 5) - 5, 58, 10, y - 56, GOLD, 1); box(x + f * (w + 5) - 8, y - 6, 16, 8, '#c9ccd2', 1); }
      if (table) { box(-48, y - 40, 74, 7, GOLD, 1); for (const u of [-42, 14]) box(u, y - 34, 6, 36, '#c08a34', 1); for (const u of [-34, -14]) for (let n = 0; n < 4; n++) oval(u + 8, y - 43 - n * 4.4, 9, 2.8, n % 2 ? '#d9a35c' : '#c98f4a'); }
      if (lamp > 0.02) { glow(SHILOH.lamp, 150, 230, 0.34 * lamp * (0.94 + 0.06 * Math.sin(now * 5)), '255,190,110'); oval(SHILOH.lamp, y + 6, 120, 12, `rgba(255,206,130,${0.16 * lamp})`); }
      lampstand(SHILOH.lamp, y + 2, 1.05, now, lamp);
    });
  }
  /** 躺在垫子上盖着被子的人：头在 (x, y) 左边，face -1 头在右边。skin、hair、blanket 是颜色 */
  const sleeper = (x, y, k = 1, now = 0, { face = 1, skin = '#b57c55', hair = '#2a1a18', beard = 0, blanket = '#6f8fb0', edge = '#c5d6e4' } = {}) => put(x, y, k, () => {
    const br = Math.sin(now * 1.3) * 1.2; box(-52, -4, 112, 6, '#c9a878', 3); oval(-40, -8, 13, 5, '#efe5cf'); oval(-39, -15, 9.6, 9.4, hair); oval(-36.4, -13.6, 7.8, 8, skin); if (beard) poly([[-36, -10], [-28, -12], [-20, -5], [-32, -4]], '#efe9dd');
    poly([[-28, -3], [-26, -14], [-14, -20 - br], [8, -19 - br], [30, -13], [52, -13], [56, -3]], blanket); limb([[-27, -5], [-25, -14], [-15, -19 - br]], edge, 3.4); limb([[4, -15 - br], [28, -8]], 'rgba(20,20,60,.18)', 2);
  }, 0, face);
  return { ark, carried, lampstand, seat, tabernacle, fence, bronze, court, inside, sleeper };
}
