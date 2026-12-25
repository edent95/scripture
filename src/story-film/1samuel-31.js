// 《撒母耳记上》第 31 章，「讲成故事」的写法：扫罗的最后一天，和他当年救过的那座城：雅比的人走了一整夜，去把他接回来。
// 镜头：p 里的 cx、cy、z。死亡只画空的山头、留在石头旁边的盾牌（倒下的矛第 28 章画过了，这里不重复）；城墙那一段只画抬头看的人；遗体只画盖着外衣的担架。
// 雅比在河东（右边），伯珊在河西（左边）：去的时候往左走，回来往右走。非利士兵照第 27、28 章（蓝灰衣、红头巾）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { feathered } from './shiloh-stage.js';
import { RN, chain } from './people.js';

/** 非利士兵：和第 27、28 章一样，蓝灰衣、红头巾 */
const PHIL = { ...FOLK.soldier, cloth: '#5f7590', top: '#5f7590', shade: '#495c74', sash: '#d9b060', turban: '#c9954a' }, PHILS = { phil: PHIL, phil2: { ...PHIL, skin: '#a56b45' }, phil3: { ...PHIL, skin: '#9a623f', hair: '#2a1c1a' } };
/** 这几章共用的小零件（每章各抄一份，不互相 import） */
const extras = (S) => {
  const { poly, limb, box, oval, glow, fade, put, person } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, ov = (x) => ((x % 1) + 1) % 1;
  /** 腰上的刀 */
  const sword = (x, y, f = 1, k = 1) => put(x, y, k, () => { limb([[7, -51], [-15, -20]], '#5a3a2a', 5); limb([[7, -51], [11, -57]], '#e8cf9a', 3.4); limb([[3, -54], [12, -48]], '#e8cf9a', 2.6); }, 0, f);
  const spear = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#a87a48', 2.6); poly([[-3.4, -h + 1], [0, -h - 13], [3.4, -h + 1]], '#dfe3e2'); }, rot);
  /** 扫罗的矛：杆子中间有一段金色，每一章都一样 */
  const kspear = (x, y, h = 112, rot = 0) => { spear(x, y, h, rot); put(x, y, 1, () => limb([[0, -h * 0.4], [0, -h * 0.52]], '#c9a04a', 4.2), rot); };
  const ROBE = ['#c9b48a', '#8a9a8f', '#a86a5a', '#5f7f8f', '#b98a4a', '#7a6a86', '#d8c9a8'], GREY = ['#5f7590', '#56698a', '#6a7f98', '#4f627c'];
  /** 远处的小人。kind 0 百姓、1 以色列兵、2 非利士兵（红头巾） */
  const mini = (x, y, k, i, kind = 0, lean = 0) => { const c = kind === 2 ? GREY[i % 4] : ROBE[i % 7]; poly([[x - 2.6 * k + lean, y - 14 * k], [x + 2.6 * k + lean, y - 14 * k], [x + 4 * k, y], [x - 4 * k, y]], c); const h = x + lean * 1.2; oval(h, y - 16.6 * k, 2.6 * k, 2.8 * k, '#9a623f'); if (kind === 2) oval(h, y - 18.2 * k, 3.2 * k, 2 * k, '#c4573f'); else oval(h - 0.5 * k, y - 18 * k, 2.8 * k, 1.9 * k, '#2e2020'); if (kind && i % 2 === 0) limb([[x + 4.8 * k, y], [x + 5.4 * k, y - 26 * k]], '#a87a48', 0.9 * k); };
  /** 一群小人；go 往哪边走（每秒几格），走出右边从左边回来 */
  const throng = (x0, x1, y, rows, gap, now, { k = 0.9, step = 9, kind = 0, go = 0, o = 0, lean = 0 } = {}) => { const w = Math.ceil((x1 - x0) / gap) * gap; for (let r = 0; r < rows; r++) for (let n = 0; n * gap < w; n++) { const i = (r * 37 + n * 11 + o) % 300, u = n * gap + (r % 2) * gap * 0.5 + (RN[i] - 0.5) * gap * 0.6 + now * go; mini(x0 + (((u % w) + w) % w), y + r * step + RN[i + 200] * 3 - (go ? Math.abs(Math.sin(now * 5 + i)) * 1.4 : 0), k * (1 + r * 0.09), i, kind, lean); } };
  const shade = (a, c = '8,10,34') => { if (a > 0.01) S.g0(`rgba(${c},${a})`); };
  /** 倒在地上的盾牌 */
  const shield = (x, y, k, c = '#8a5a34') => put(x, y, k, () => { oval(0, 2, 26, 8, 'rgba(40,20,20,.25)'); oval(0, 0, 24, 9, c); oval(0, -1, 19, 6.6, '#b07a46'); oval(0, -2, 5, 2.6, '#e8cf9a'); });
  return { br, ov, sword, spear, kspear, mini, throng, shade, shield };
};
/** 扫罗比别人高一头：身量统一是常人的 1.2 倍；手和座位留在原来的地方，拿着的矛才对得上。远景里另给 big */
const tall = (S) => { const { person } = S; S.person = (who, x, y, { big, ...o } = {}) => { const k = o.k ?? 1, K = big ?? (k >= 1 && k < 1.2 ? 1.2 : k); if (!/^saul/.test(who) || K === k) return person(who, x, y, o); const r = k / K, q = (h) => h && [h[0] * r, h[1] * r]; person(who, x, y, { ...o, k: K, h1: q(o.h1), h2: q(o.h2), seat: (o.seat ?? 14) * r }); }; return S; };

const MORE = {
  // 从隐多珥回来的那一夜，扫罗还穿着普通人的衣服（和第 28 章同一身）
  sauldis: { ...FOLK.saul, crown: 0, cloth: '#8a7256', top: '#8a7256', shade: '#6b5842', sash: '#4a3a30', edge: '#b59a6e', wrap: '#75624c', band: '#4a3a30' },
  ...PHILS,
  d1: { ...FOLK.brother, gown: 0 }, d3: { ...FOLK.sailor2, beard: '#33221c' }, abishai: { ...FOLK.joab, armour: 0, cloth: '#6f5a3f', top: '#6f5a3f', shade: '#54432e', sash: '#3f6f8f', beard: '#3f2a1f', hair: '#3f2a1f' },
  abinadab: { ...FOLK.man, hair: '#33221c', top: '#5f7a6a', cloth: '#5f7a6a', shade: '#486050', sash: '#e0b060', beard: '#33221c', gown: 0 }, malchi: { ...FOLK.man, hair: '#4a3024', top: '#a0603f', cloth: '#a0603f', shade: '#7d482d', sash: '#e9dcc0', beard: null, gown: 0 },
  j1: { ...FOLK.man, top: '#8c4f42', cloth: '#6a5a4a', shade: '#514436', sash: '#d9b060', beard: '#3a2a22', gown: 0 }, j2: { ...FOLK.man2, gown: 0 }, j3: { ...FOLK.brother2, gown: 0 }, j4: { ...FOLK.man, gown: 0, cloth: '#b08a56', top: '#b08a56', shade: '#8a6a3e', sash: '#4f6f7f' },
  bare: { ...FOLK.man, top: '#d9c6a0', cloth: '#6a5a4a', shade: '#514436', sash: '#d9b060', beard: '#3a2a22', gown: 0 }, torn: { ...FOLK.man, hair: '#8a7258', top: '#8a7a62', cloth: '#7a6a54', shade: '#5f523f', sash: '#4a3a2c', beard: '#4a3a2c', gown: 0 },
};
const MOUNT = { cx: 200, cy: 150, z: 0.8, push: 0 }, HILL = { cx: -70, cy: 150, z: 0.95, dark: 0 }, WELL = { cx: 200, cy: 150, z: 1, up: 0 }, WALK = { cx: 200, cy: 150, z: 1, moon: 0 }, TREE = { cx: 200, cy: 150, z: 1, days: 0 };
const START = {
  south: { cx: 200, cy: 150, z: 0.9 }, mount: MOUNT, eve: { cx: 200, cy: 150, z: 1 }, sons: { cx: 200, cy: 150, z: 1.2 }, mountB: { ...MOUNT, push: 1 }, hill: HILL,
  flee: { cx: 200, cy: 150, z: 1 }, lamps: { cx: 200, cy: 150, z: 1, lit: 0 }, climb: { cx: 200, cy: 150, z: 0.9 }, runners: { cx: 200, cy: 150, z: 1 }, temple: { cx: 200, cy: 150, z: 1 }, wall: { cx: 200, cy: 150, z: 1, bow: 0 }, news: { cx: 200, cy: 150, z: 1, x: 0 },
  well: WELL, wellB: WELL, siege: { cx: 200, cy: 140, z: 0.8 }, plow: { cx: 200, cy: 150, z: 1, x: 60 }, rescue: { cx: 200, cy: 150, z: 1 }, siegeB: { cx: 80, cy: 120, z: 1 },
  gate: { cx: 200, cy: 150, z: 1 }, walk: WALK, walkB: { ...WALK, moon: 0.2 }, ford: { cx: 200, cy: 150, z: 1, x: 0 }, fordOld: { cx: 200, cy: 150, z: 1, x: 0 }, wallN: { cx: 200, cy: 150, z: 0.8, rope: 0 }, cloak: { cx: 200, cy: 190, z: 1.4, lay: 0 },
  carry: { cx: 200, cy: 150, z: 1, x: 0 }, pyre: { cx: 200, cy: 150, z: 1 }, tree: TREE, treeOld: { cx: 200, cy: 150, z: 1.2 }, treeB: TREE,
};
export const BEATS = chain(START, [
  ['大卫在很远的南边', 'south', 6, { cx: 214, cy: 150, z: 1.05 }],
  ['北边，非利士人攻上来了', 'mount', 8, { cx: 230, cy: 146, z: 0.78, push: 1 }],
  ['扫罗也在山上', 'mount', 7, { cx: 104, cy: 130, z: 2.1 }],
  ['前一天夜里，他听到过一句话', 'eve', 7, { cx: 190, cy: 160, z: 1.5 }],
  ['三个儿子都在他身边', 'sons', 6, { cx: 196, cy: 154, z: 1.25 }],
  ['约拿单早就知道', 'sons', 7, { cx: 232, cy: 146, z: 2.2 }],
  ['三个儿子都被他们杀了', 'mountB', 7, { cx: 214, cy: 200, z: 2 }],
  ['战斗对扫罗越来越猛烈', 'mountB', 7, { cx: 112, cy: 130, z: 1.7 }],
  ['扫罗死在自己的刀上', 'hill', 6, { cx: -70, cy: 146, z: 0.8 }],
  ['就这样，扫罗和他的三个儿子', 'hill', 8, { cx: 150, cy: 132, z: 1, dark: 0.6 }],
  ['山上没有声音了', 'hill', 7, { cx: 214, cy: 206, z: 1.9, dark: 0.7 }],
  ['谷地对面的人看见军队散了', 'flee', 7, { cx: 146, cy: 158, z: 1.3 }],
  ['那些窗子里又点起了灯', 'lamps', 7, { cx: 200, cy: 150, z: 1.15, lit: 1 }],
  ['第二天，非利士人上了山', 'climb', 6, { cx: 200, cy: 146, z: 1.1 }],
  ['他们没有放过他的尸体', 'runners', 7, { cx: 210, cy: 156, z: 1.25 }],
  ['兵器放进了亚斯他录的庙里', 'temple', 7, { cx: 200, cy: 152, z: 1.35 }],
  ['抬头就看得见', 'wall', 7, { cx: 200, cy: 130, z: 0.8 }],
  ['没有人敢去碰', 'wall', 7, { cx: 230, cy: 166, z: 1.7, bow: 1 }],
  ['消息一个村子一个村子地传', 'news', 7, { cx: 214, cy: 156, z: 1.2, x: 1 }],
  ['井边打水的人停了手', 'well', 7, { cx: 206, cy: 154, z: 1.15 }],
  ['雅比的人记得扫罗', 'well', 5, { cx: 262, cy: 146, z: 2.2 }],
  ['亚扪人的王围住这座城', 'siege', 7, { cx: 250, cy: 140, z: 0.78 }],
  ['有一个年轻人，刚刚作了王', 'plow', 8, { cx: 220, cy: 156, z: 1.25, x: 190 }],
  ['那个年轻人就是扫罗', 'rescue', 7, { cx: 214, cy: 146, z: 1.3 }],
  ['那时候躲在母亲身后的孩子', 'wellB', 7, { cx: 190, cy: 176, z: 1.9 }],
  ['所有的勇士都站了起来', 'wellB', 7, { cx: 200, cy: 150, z: 1, up: 1 }],
  ['天黑了，他们出了城', 'gate', 7, { cx: 190, cy: 154, z: 1.15 }],
  ['后面的人看着前面那个人的背', 'walk', 7, { cx: 212, cy: 160, z: 2, moon: 0.1 }],
  ['过约旦河的时候，水很凉', 'ford', 8, { cx: 196, cy: 172, z: 1.5, x: 1 }],
  ['当年，扫罗也是在夜里', 'fordOld', 8, { cx: 200, cy: 160, z: 1.15, x: 1 }],
  ['走了一整夜', 'walkB', 9, { cx: 200, cy: 128, z: 0.66, moon: 1 }],
  ['伯珊到了', 'wallN', 7, { cx: 200, cy: 128, z: 0.72 }],
  ['他们贴着墙，把扫罗放了下来', 'wallN', 8, { cx: 150, cy: 160, z: 1.55, rope: 1 }],
  ['有人脱下自己的外衣', 'cloak', 8, { cx: 204, cy: 206, z: 1.75, lay: 1 }],
  ['他们抬着他往回走', 'carry', 9, { cx: 214, cy: 160, z: 1.15, x: 1 }],
  ['到了雅比，他们点起火', 'pyre', 8, { cx: 200, cy: 148, z: 1.05 }],
  ['骨头收起来，葬在', 'tree', 7, { cx: 210, cy: 146, z: 0.95 }],
  ['扫罗从前也喜欢坐在', 'treeOld', 7, { cx: 196, cy: 150, z: 1.5 }],
  ['禁食七天', 'treeB', 9, { cx: 190, cy: 150, z: 1.15, days: 1 }],
  ['当年被围住的时候', 'siegeB', 7, { cx: 70, cy: 104, z: 1.7 }],
  ['风吹过来，树上细细的枝子', 'treeB', 7, { cx: 224, cy: 128, z: 1.9, days: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = tall(feathered(bibleStage(K, MORE), ['phil', 'phil2', 'phil3'])), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, cam, flat, sky, house, rock, dust } = S;
  S.g0 = (c) => { g.fillStyle = c; g.fillRect(-1600, -900, 3600, 2200); };
  const { br, ov, sword, spear, kspear, throng, shade, shield, mini } = extras(S);
  const at = (B, t) => B.at.startsWith(t), MEN = ['j1', 'j2', 'j3', 'j4'];
  /** 牛，头朝右（和第 11 章同一头） */
  const ox = (x, y, k, now, { go = 0, c = '#a8683c', d = '#86502c' } = {}) => put(x, y, k, () => { [[-22, d, 0], [17, d, 2], [-16, c, 1.6], [23, c, 3.6]].forEach(([u, q, o]) => { const w = go ? Math.sin(now * 4.4 + o) * 6 : 0; limb([[u, -26], [u + w * 0.4, -13], [u + w, -2]], q, 6.4); limb([[u + w, -1.6], [u + w + 2, -1.6]], '#3a2622', 4.6); }); limb([[-31, -44], [-37, -30], [-36, -14]], d, 2.6); const o = [[-32, -48], [-20, -54], [14, -58], [27, -54], [28, -30], [16, -22], [-20, -22], [-32, -30]]; poly(o, c); limb([...o, o[0]], c, 5); poly([[24, -52], [40, -56], [40, -38], [26, -28]], c); limb([[43, -50], [54, -40]], c, 11); oval(56, -38, 4.6, 4.8, '#d9a98a'); limb([[41, -56], [44, -66], [51, -69]], '#efe2c4', 3.2); limb([[37, -55], [36, -65], [42, -70]], '#d8c8a4', 3); oval(35, -51, 5.4, 2.8, d, 0.4); });
  /** 柽柳：扭着的树干，细枝一丛丛垂下来 */
  const tamarisk = (x, y, k, now) => put(x, y, k, () => { const w = Math.sin(now * 0.9) * 3; limb([[2, 0], [-6, -28], [6, -56], [-2, -84]], '#6a4a3a', 11); limb([[4, -50], [28, -78], [42, -100]], '#6a4a3a', 7); limb([[0, -58], [-26, -84], [-40, -102]], '#6a4a3a', 7); limb([[-2, -84], [4, -116]], '#6a4a3a', 6); const C = ['#7f9f7a', '#96b48c', '#c9929a']; for (let n = 0; n < 200; n++) { const a = -2.9 + ((n % 40) / 39) * 2.66, r = 34 + Math.floor(n / 40) * 15 + RN[n] * 12, sx = Math.cos(a) * r * 0.95, sy = -76 + Math.sin(a) * r * 0.72, dx = Math.sign(sx || 1) * (8 + RN[n + 90] * 12) + w * (1 + RN[n]), dy = 18 + RN[n + 200] * 22; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + dx * 0.8, sy + dy * 0.2, sx + dx, sy + dy); g.strokeStyle = C[n % 7 === 0 ? 2 : n % 2]; g.lineWidth = 2.9; g.lineCap = 'round'; g.stroke(); } });
  const grass = (x0, x1, y, rows, now, c) => { for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * 14; x < x1; x += 28) { const i = Math.abs(Math.round(x / 14 + r * 31)) % 300, w = Math.sin(now * 1.4 + x * 0.04) * 4, X = x + RN[i] * 14, Y = y + r * 13; for (const q of [-4, 0, 4]) limb([[X, Y], [X + q + w, Y - 9 - RN[i + 100] * 6]], c, 1.8); } };
  /** 城墙：x0 到 x1，顶在 y0 */
  const rampart = (x0, x1, y0, c, d, tooth = 34) => { box(x0, y0, x1 - x0, 230 - y0, c); for (let x = x0; x < x1 - 10; x += tooth) box(x, y0 - 16, 20, 17, c); box(x0, y0, x1 - x0, 5, d); for (let x = x0; x < x1 - 24; x += 34) for (let r = 0; r * 29 < 210 - y0; r++) box(x + (r % 2) * 15 + 2, y0 + 15 + r * 29, 22, 10, d, 2); };
  /** 扫罗的盾牌：紫红底，金边，立着 */
  const kingShield = (x, y, k, rot = 0) => put(x, y, k, () => { oval(0, 0, 23, 27, '#5c2137'); oval(0, 0, 21, 25, '#e0a94c'); oval(0, 0, 18, 22, '#7a2f4a'); for (const a of [0.5, 1.75, 3.0, 4.3, 5.5]) oval(Math.cos(a) * 12.5, Math.sin(a) * 15.5, 2.2, 2.2, '#f4cf7d'); poly([[0, -9], [7, 0], [0, 9], [-7, 0]], '#f4cf7d'); }, rot);
  const NIGHT = { hills: ['#2a3158', '#1c2244'] }, CREST = [[-1500, 60], [-200, 96], [20, 118], [110, 132], [230, 176], [340, 214], [500, 236], [1900, 246]];
  /** 山坡：左边高，一路往右下去 */
  const slope = (c, d) => { poly([...CREST, [1900, 1100], [-1500, 1100]], c); poly([[-1500, 150], [-100, 176], [90, 206], [250, 244], [420, 262], [1900, 280], [1900, 1100], [-1500, 1100]], d); };
  const slopeY = (x) => { for (let n = 1; n < CREST.length; n++) if (x <= CREST[n][0]) return lerp(CREST[n - 1][1], CREST[n][1], (x - CREST[n - 1][0]) / (CREST[n][0] - CREST[n - 1][0])); return 246; };
  const arrows = (now, m) => { for (let n = 0; n < m; n++) { const u = ov(now * 0.34 + RN[n]), x = lerp(520, 60, u) + RN[n + 20] * 60, y = 160 + RN[n + 40] * 40 - Math.sin(Math.PI * Math.min(1, u * 1.1)) * 130; put(x, y, 1, () => { limb([[-11, 0], [11, 0]], '#3c2824', 1.8); poly([[-11, -2.6], [-17, 0], [-11, 2.6]], '#dce2e4'); }, Math.cos(Math.PI * u) * 0.9); } };
  const mountSet = ({ now, p, B }) => {
    const v = cam(p, now), after = B.set === 'mountB', q = p.push; sky('storm', v, now, { hills: ['#5f6468', '#4d5256'], y: 200 }); shade(0.14, '150,110,80');
    lens(v, 1, () => {
      slope('#7f8262', '#6c6d50'); grass(-160, 330, 236, 3, now, '#8f9168');
      for (let r = 0; r < 4; r++) for (let n = 0; n < 26; n++) { const x = lerp(470, 278, q) + n * 15 + r * 9 + RN[n + r * 26] * 7; mini(x, slopeY(x) + 10 + r * 11, 1.2, n + r * 3, 2, -1.6); }
      if (!after) for (let r = 0; r < 3; r++) for (let n = 0; n < 15; n++) { const x = lerp(230, 40, q) + n * 12 + r * 7 + RN[n + r * 15 + 80] * 7; mini(x, slopeY(x) + 12 + r * 12 - Math.abs(Math.sin(now * 6 + n + r)) * 1.6, 1.15, n + r * 5, 1, -1.8); }
      if (after) { for (const [x, o] of [[176, 44], [246, 50], [140, 60]]) shield(x, slopeY(x) + o, 0.85); S.bow(212, 218, 74, 0.3); }
      if (at(B, '战斗') || (!after && q > 0.9)) arrows(now, after ? 20 : 9);
      if (after) for (let n = 0; n < 7; n++) { const x = 104 + n * 13 + RN[n] * 9, y = slopeY(x) + 8 + (n % 3) * 9; limb([[x, y], [x + 8, y - 17]], '#4a332c', 1.8); for (const q of [0, 3.4]) { limb([[x + 5 + q * 0.5, y - 11 - q], [x + 3 + q * 0.5, y - 15 - q]], '#dfe3e2', 1.5); limb([[x + 5 + q * 0.5, y - 11 - q], [x + 9.4 + q * 0.5, y - 12.4 - q]], '#dfe3e2', 1.5); } }
      if (!at(B, '三个儿子')) { g.save(); g.translate(84, 142); g.scale(0.6, 0.6); g.translate(-84, -140); person('saul', 84, 140, { k: 0.92, face: 1, breath: br(now), lean: after ? 0.1 : 0, h1: [16, -58] }); kspear(99, 140, 106); if (!after) { [['jonathan', 118, 146], ['abinadab', 48, 140], ['malchi', 20, 138]].forEach(([w, x, y], n) => person(w, x, y, { k: 0.76, face: 1, breath: br(now, n), h1: [15, -56] })); S.heldBow(130, 104, 56); } else { person('servant', 52, 138, { k: 0.76, face: 1, breath: br(now, 4), h1: [15, -54] }); kingShield(66, 98, 0.62); } g.restore(); }
    });
  };
  /** 雅比：城墙、井；wellB 是傍晚，人坐着，然后都站起来 */
  const jabesh = ({ now, p, B }) => {
    const v = cam(p, now), late = B.set === 'wellB'; sky(late ? 'dusk' : 'day', v, now, { sun: late ? [70, 150, 17] : [80, 44, 14], hills: late ? ['#8a5668', '#6a4458'] : ['#a9a48c', '#8f8c70'], y: 196 });
    lens(v, 1, () => {
      rampart(-900, 420, 104, late ? '#b98f72' : '#d6b78a', late ? '#a58068' : '#c9a97c'); flat(222, late ? '#8f6a58' : '#c8a878');
      if (!late) {
        S.well(196, 248, 1.05); limb([[164, 224], [164, 176], [228, 176], [228, 224]], '#7a5236', 4); limb([[196, 176], [196, 224]], '#e0cfa8', 1.8);
        person('woman2', 136, 248, { k: 0.97, face: 1, breath: br(now), h1: [28, -56], h2: [22, -50] }); S.jar(166, 222, 0.66); person('woman', 96, 252, { k: 0.97, face: 1, breath: br(now, 1), h1: [12, -46] }); S.jar(70, 254, 0.8, '#b0653a');
        person('servant', 316, 250, { k: 0.97, face: -1, lean: 0.3, nod: 0.1, breath: br(now * 1.8, 2) * 2.4, h1: [30, -52], h2: [18, -34] }); person('elder', 268, 246, { k: 0.98, face: 1, breath: br(now, 3), nod: 0.08, h1: [14, -54] }); S.staff(282, 246, 88); person('man2', 362, 246, { k: 0.97, face: -1, breath: br(now, 4) }); person('child', 236, 256, { k: 0.66, face: 1, breath: br(now, 5) });
      } else {
        const u = p.up; person('elder', 356, 246, { k: 0.98, face: -1, breath: br(now), h1: [14, -54] }); S.staff(342, 246, 88); person('woman', 398, 248, { k: 0.96, face: -1, breath: br(now, 2) });
        throng(-300, 30, 224, 2, 20, now, { k: 1.35 }); throng(420, 800, 224, 2, 20, now, { k: 1.35, o: 7 });
        [['j3', 78, 1], ['j1', 130, 1], ['j2', 184, 1], ['j4', 236, -1], ['j3', 290, -1]].forEach(([w, x, f], n) => { const k = ramp(u, n * 0.12, n * 0.12 + 0.45), y = 254 + (n % 2) * 7; if (k < 0.99) box(x - 14 - f * 4, y - 14, 26, 15, '#8a6a58', 4); person(w, x, y, { k: 1, face: f, sit: 1 - k, seat: 16, lean: 0.12 * (1 - k) + 0.3 * Math.sin(Math.PI * k), nod: 0.16 * (1 - k), breath: br(now, n), h1: k > 0.5 ? [15, -56] : [20, -26] }); if (k > 0.5) spear(x + f * 15, y - 2, 98); });
      }
    });
  };
  const siegeSet = ({ now, p, B }) => {
    const v = cam(p, now), wait = B.set === 'siegeB'; sky(wait ? 'dusk' : 'dawn', v, now, { sun: wait ? null : [360, 150, 16], hills: ['#a87a7a', '#8a6464'], y: 196 });
    lens(v, 1, () => {
      flat(222, '#b8906c'); [['woman', 34], ['man', -4], ['elder', -44], ['woman2', 78], ['man2', 118], ['servant', 150]].forEach(([w, x], n) => person(w, x, 142, { k: 0.72, face: 1, lean: 0.1, breath: br(now, n), h1: n === 2 ? [32, -64] : null })); person('child', 56, 126, { k: 0.52, face: 1 });
      rampart(-1400, 180, 96, '#d6b78a', '#c4a274'); box(56, 132, 66, 92, '#b1905f', 4); box(63, 140, 52, 84, '#7a4e30');
      for (let n = 0; n < 16; n++) put(250 + n * 46 + RN[n] * 12, 226 + (n % 3) * 9, 1 + (n % 3) * 0.14, () => { poly([[-26, 0], [0, -32], [26, 0]], '#a03c36'); poly([[0, -32], [26, 0], [9, 0]], '#672a2a'); }); for (let n = 0; n < 6; n++) blaze(274 + n * 74, 258, 12, 16, now); for (let n = 0; n < 40; n++) S.soldier(258 + n * 14 + RN[n] * 6, 266 + (n % 3) * 7, 1.2, n % 2 ? '#8c4038' : '#a05a34', '#c08a60'); S.banner(322, 236, 96, '#c2413c', now);
    });
  };
  const river = (now, y = 212) => { flat(y - 10, '#26304a'); poly([[-1500, y], [1900, y - 4], [1900, y + 60], [-1500, y + 64]], '#2f4a74'); for (let n = 0; n < 30; n++) { const x = -300 + ((n * 47 + now * 20) % 1050), q = y + 6 + (n % 6) * 9; limb([[x, q], [x + 22, q - 0.6]], 'rgba(190,210,240,.4)', 1.8); } for (let n = 0; n < 38; n++) { const x = -340 + n * 30 + RN[n] * 12, w = Math.sin(now * 1.2 + n) * 3; for (let r = 0; r < 3; r++) limb([[x + r * 5, y], [x + r * 5 + w, y - 26 - RN[n + r * 30] * 12]], '#24384a', 2.4); } };
  const wade = (x, y, now, c = '#2f4a74') => { poly([[x - 26, y - 42], [x + 26, y - 42], [x + 40, y + 6], [x - 40, y + 6]], c); limb([[x - 26, y - 42], [x - 8, y - 45 + Math.sin(now * 6 + x) * 1.4], [x + 10, y - 42], [x + 26, y - 44]], 'rgba(235,240,246,.7)', 2.2); };
  const bank = (y) => { poly([[-1500, y], [1900, y - 5], [1900, 1100], [-1500, 1100]], '#1c2438'); for (let n = 0; n < 9; n++) rock(-120 + n * 84, y + 10 + (n % 2) * 6, 0.6 + RN[n] * 0.4, '#46506a', '#343d56'); };
  /** 担架：盖着外衣，两头各有人抬 */
  const litter = (x, y, k, c = '#8c4f42', d = '#6d3a30') => put(x, y, k, () => { limb([[-66, 0], [66, 0]], '#7a5236', 4.4); g.beginPath(); g.moveTo(-46, -1); g.quadraticCurveTo(-46, -14, -32, -14); g.quadraticCurveTo(-10, -18, 12, -14); g.quadraticCurveTo(36, -12, 48, -1); g.closePath(); g.fillStyle = c; g.fill(); poly([[-46, -2], [48, -2], [44, 10], [20, 7], [-4, 11], [-28, 7], [-44, 10]], d); });
  const walkSet = ({ now, p }) => {
    const v = cam(p, now), m = p.moon; sky('night', v, now, { sun: [lerp(350, 50, m), 74 - Math.sin(Math.PI * m) * 60, 13], ...NIGHT, y: 190 });
    lens(v, 1, () => { flat(222, '#2c3454'); for (let n = 0; n < 22; n++) { const x = -500 + ((n * 67 + now * 30) % 1450); limb([[x, 228 + (n % 5) * 14], [x + 3, 220 + (n % 5) * 14]], '#46527a', 2); } for (let n = 0; n < 20; n++) { const x = n * 46 - 300, y = 254 + (n % 2) * 4; if (x < -190 || x > 560) mini(x, y - 8, 2.6, n * 3, 0, -1); else person(MEN[n % 4], x, y, { k: 1, face: -1, step: now * 4.6 + n * 1.3, lean: 0.08, nod: 0.12 }); } }); shade(0.2);
  };
  const fordSet = (old) => ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { sun: old ? [90, 44, 12] : [300, 40, 12], ...NIGHT, y: 186 });
    lens(v, 1, () => {
      river(now); if (old) throng(lerp(-500, -330, p.x), lerp(40, 210, p.x) - 60, 222, 4, 15, now, { k: 1.3, kind: 1, step: 10 });
      (old ? ['d1', 'd3', 'saulyoung', 'd1'] : ['j2', 'j3', 'j1', 'j4', 'j2', 'j3']).forEach((w, n) => { const x = old ? lerp(-20, 110, p.x) + n * 56 : lerp(270, 90, p.x) + n * 52, y = 268 + (n % 2) * 3, big = w === 'saulyoung'; person(w, x, y, { k: big ? 1.2 : 1, face: old ? 1 : -1, lean: 0.14, step: now * 4 + n * 1.4, h1: old ? [18, -70] : n % 2 ? [22, -84] : [24, -66], h2: [-16, -64] }); if (old) spear(x + 18 * (big ? 1.2 : 1), y - 30, 74); wade(x, y, now); });
      bank(280);
    }); shade(old ? 0.05 : 0.16, old ? '150,100,50' : '8,10,34');
  };
  const beth = (nt) => { rampart(-900, 1300, 30, nt ? '#3a3f5c' : '#a08a7a', nt ? '#32375a' : '#917c6c', 40); poly([[-1500, 230], [-200, 214], [500, 216], [1900, 232], [1900, 260], [-1500, 260]], nt ? '#282c48' : '#8a705e'); };
  const treeSet = ({ now, p, B }) => {
    const v = cam(p, now), D = p.days, cyc = at(B, '雅比的人为') || at(B, '禁食') ? (D < 0.995 ? 0.5 - 0.5 * Math.cos(D * Math.PI * 14) : 0) : 0; sky('dusk', v, now, { sun: [80, 140, 16], hills: ['#a0787a', '#7f5c66'], y: 196 });
    lens(v, 1, () => { rampart(-900, -60, 124, '#b98f72', '#a58068'); flat(220, '#b08a68'); grass(-300, 700, 236, 3, now, '#8f8252'); tamarisk(250, 240, 1.35, now); oval(204, 252, 44, 9, '#8a6448'); oval(204, 248, 36, 8, '#a07a58'); for (const [x, r] of [[176, 5], [190, 6], [206, 6.4], [222, 5.6], [234, 4.8]]) oval(x, 254, r * 1.2, r, '#a89a8c');
      const sit = B.set === 'treeB'; [['j2', 60, 1], ['bare', 104, 1], ['woman', 142, 1], ['j3', 330, -1], ['elder', 370, -1], ['j4', 410, -1]].forEach(([w, x, f], n) => person(w, x, 256 + (n % 2) * 8, { k: 0.98, face: f, sit: sit ? 1 : 0, seat: 10, lean: sit ? 0.2 : 0.06, nod: 0.34, breath: br(now, n), h1: sit ? [20, -20] : [11, -44], h2: sit ? [15, -18] : [12, -43] })); throng(-300, 20, 226, 2, 24, now, { k: 1.4 }); throng(440, 800, 226, 2, 24, now, { k: 1.4, o: 9 }); });
    shade(0.62 * cyc, '10,12,40');
  };
  return {
    south({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [300, 40, 15], hills: ['#cbb083', '#b99b6c'], y: 200 }); lens(v, 1, () => { flat(220, '#d6b27a'); throng(-400, 60, 228, 3, 18, now, { k: 1.3, kind: 1 }); [['d1', 110], ['abishai', 156], ['david', 212]].forEach(([w, x], n) => person(w, x, 252 + (n % 2) * 6, { k: w === 'david' ? 1.03 : 0.98, face: 1, step: now * 4.6 + n * 1.4, h1: [15, -52] })); sword(212, 252, 1, 1.03); }); dust(240, now, 0.2);
    },
    mount: mountSet, mountB: mountSet,
    /** 前一天夜里，扫罗往回走 */
    eve({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 44, 11], ...NIGHT, y: 190 }); lens(v, 1, () => { flat(220, '#262c48'); house(20, 224, 1.2, 1, '#5a5068', '#453d54'); for (let n = 0; n < 18; n++) { const x = -300 + n * 44; limb([[x, 232 + (n % 4) * 13], [x + 2, 224 + (n % 4) * 13]], '#3d4868', 2); } [['servant', 110], ['servant', 292]].forEach(([w, x], n) => person(w, x, 246, { k: 0.95, face: 1, step: now * 3.2 + n, nod: 0.2 })); person('sauldis', 200, 252, { k: 1.16, face: 1, step: now * 3, nod: 0.42, lean: 0.12 }); }); shade(0.26);
    },
    sons({ now, p }) {
      const v = cam(p, now); sky('storm', v, now, { hills: ['#5f6468', '#4d5256'], y: 200 }); shade(0.14, '150,110,80'); lens(v, 0.8, () => throng(300, 900, 214, 4, 14, now, { k: 1, kind: 2, lean: -1.4 })); lens(v, 1, () => { poly([[-1500, 196], [120, 216], [320, 240], [500, 300], [1900, 360], [1900, 1100], [-1500, 1100]], '#7f8262'); grass(-200, 420, 262, 3, now, '#979a70'); [['malchi', 74], ['abinadab', 118]].forEach(([w, x], n) => { person(w, x, 246 + n * 5, { k: 0.98, face: 1, breath: br(now, n), h1: [16, -56] }); spear(x + 16, 246 + n * 5, 98); }); person('saul', 178, 254, { k: 1.16, face: 1, breath: br(now), h1: [14, -56] }); kspear(194, 254, 128); person('jonathan', 236, 256, { k: 1, face: 1, breath: br(now, 3), nod: -0.04, h1: [17, -60] }); S.heldBow(254, 196, 76); });
    },
    /** 空了的山头：一块石头，靠着扫罗的盾牌 */
    hill({ now, p }) {
      const v = cam(p, now), d = p.dark; sky('dusk', v, now, { hills: ['#7a5668', '#5c4458'], y: 206 }); lens(v, 1, () => { poly([[-1500, 330], [-400, 262], [-100, 226], [90, 206], [230, 202], [380, 214], [620, 256], [1900, 330], [1900, 1100], [-1500, 1100]], '#6d5f58'); grass(-140, 540, 232, 5, now, '#94805f'); grass(-280, -140, 254, 4, now, '#94805f'); grass(-480, -280, 272, 3, now, '#94805f'); oval(222, 243, 50, 6, 'rgba(30,20,30,.3)'); rock(238, 242, 1.7, '#8a7a72', '#6c5e5a'); kingShield(206, 218, 0.92, 0.2); for (let n = 0; n < 11; n++) { const x = 160 + n * 12, w = Math.sin(now * 1.4 + n * 0.5) * 6; for (const q of [-3, 1, 5]) limb([[x, 252], [x + q + w, 234 - RN[n] * 6]], '#a08c66', 2); } }); shade(0.3 * d, '30,16,46');
    },
    flee({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 130, 16], hills: ['#8a5668', '#6a4458'], y: 196 }); lens(v, 1, () => { flat(218, '#a07a60'); for (const [x, k] of [[-120, 1.2], [270, 1.05], [372, 1.3], [470, 1.1]]) house(x, 224, k, 0, '#c9a582', '#a58466'); throng(-420, -60, 226, 3, 22, now, { k: 1.35, lean: -1.6 }); [['man', 244, 1], ['woman', 186, 1], ['child', 144, 0.64], ['elder', 92, 0.97], ['woman2', 38, 0.97], ['servant', -10, 1]].forEach(([w, x, k], n) => { const st = now * (w === 'elder' ? 6 : 8.4) + n * 1.4; person(w, x, 252 + (n % 2) * 7, { k, face: -1, lean: 0.2, step: st, h1: w === 'woman' ? [18, -62] : [20, -56], h2: w === 'woman' ? [14, -54] : [-14, -50] }); if (w === 'woman') { oval(x - 17, 197, 9, 13, '#e0b060', 0.3); oval(x - 14, 182, 6.6, 6.8, '#5a3626'); } if (w === 'man') { oval(x + 13, 188, 15, 16, '#8a5f42'); limb([[x + 2, 178], [x + 25, 182]], '#5a3a28', 2.4); } }); });
    },
    lamps({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [70, 40, 11], ...NIGHT, y: 192 }); lens(v, 1, () => { flat(220, '#2a2c46'); [[-150, 1.3, 0.7], [-40, 1.1, 0.3], [60, 1.25, 0], [164, 1.05, 0.45], [262, 1.3, 0.2], [368, 1.15, 0.6], [476, 1.3, 0.65]].forEach(([x, k, o]) => { const l = ramp(p.lit, o, o + 0.3); house(x, 224, k, l > 0.5 ? l : 0, '#4a4866', '#393752'); }); person('phil', 108, 254, { k: 1, face: 1, breath: br(now), h1: [16, -56] }); spear(124, 252, 104); person('phil2', 306, 252, { k: 1, face: -1, step: now * 4, h1: [24, -62] }); S.oil(281, 194, 0.9, now); person('phil3', 218, 256, { k: 1, face: -1, breath: br(now, 3), h1: [12, -48] }); }); shade(0.12);
    },
    climb({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 130, 16], hills: ['#8a7a80', '#6f6268'], y: 200 }); lens(v, 1, () => { slope('#8a8262', '#746c50'); grass(-160, 330, 240, 3, now, '#a39a70'); for (let r = 0; r < 3; r++) for (let n = 0; n < 20; n++) { const x = 270 + n * 19 + r * 9; mini(x, slopeY(x) + 16 + r * 13, 1.3, n + r * 7, 2, -1); } rock(70, slopeY(70) + 26, 0.9, '#8a7a72', '#6c5e5a'); kingShield(52, slopeY(70) + 12, 0.5, 0.2); [['phil', 214], ['phil2', 168]].forEach(([w, x], n) => person(w, x, slopeY(x) + 22, { k: 0.86, face: -1, step: n ? null : now * 3.6, lean: 0.13, nod: n ? 0.2 : 0, breath: br(now, n), h1: n ? [35, -70] : [16, -56] })); });
    },
    runners({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 44, 14], hills: ['#a8a484', '#94906a'], y: 196 }); lens(v, 1, () => { flat(218, '#cdb07c'); const m = (now * 26) % 420; for (let n = -1; n < 4; n++) { house(n * 420 - m, 222, 1.1); house(n * 420 + 70 - m, 220, 0.9, 0, '#cfae84', '#a98a62'); S.palm(n * 420 + 200 - m, 224, 0.9, now); person('phil3', n * 420 + 130 - m, 236, { k: 0.9, face: -1, h1: [20, -100], h2: [-16, -96] }); } [['phil', 176], ['phil2', 262]].forEach(([w, x], n) => person(w, x, 258 - n * 6, { k: 1.03, face: 1, lean: 0.24, step: now * 9 + n * 2, h1: [22, -104], h2: [-16, -54] })); }); dust(262, now, 0.18);
    },
    /** 亚斯他录的庙：柱子、灯，架子上挂着扫罗的兵器 */
    temple({ now, p }) {
      const v = cam(p, now); S.g0('#2a1c2c'); lens(v, 1, () => { box(-1500, 40, 3400, 190, '#4a3040'); flat(222, '#5f4048'); for (const x of [-230, -90, 50, 350, 490, 630]) { box(x - 15, 30, 30, 200, '#7a5458'); box(x + 5, 30, 10, 200, '#654248'); box(x - 21, 214, 42, 12, '#8a6264'); } glow(200, 150, 150, 0.45, '255,180,100');
        // 女神像：只画一根戴月牙的石柱，在后面
        poly([[222, 206], [228, 100], [260, 100], [266, 206]], '#a5886e'); poly([[248, 100], [260, 100], [266, 206], [252, 206]], '#8a6f58'); oval(244, 88, 13, 15, '#a5886e'); g.beginPath(); g.moveTo(225, 66); g.quadraticCurveTo(244, 94, 263, 66); g.quadraticCurveTo(244, 80, 225, 66); g.fillStyle = '#f0c46a'; g.fill(); box(120, 206, 160, 24, '#8a6264', 2);
        for (const x of [104, 296]) { limb([[x, 228], [x, 176]], '#8a5a34', 4); S.oil(x - 2, 176, 1.2, now); }
        limb([[160, 208], [160, 128]], '#6a4530', 5); limb([[136, 138], [184, 138]], '#6a4530', 5); poly([[136, 134], [148, 129], [172, 129], [184, 134], [180, 156], [176, 186], [144, 186], [140, 156]], '#7a2f4a'); for (const y of [148, 162, 176]) limb([[142, y], [178, y]], '#e0a94c', 2.6); kingShield(200, 184, 0.86, 0.12); limb([[126, 206], [134, 150]], '#dfe6e8', 4.4); limb([[126, 152], [142, 154]], '#e8cf9a', 3.6); limb([[134, 150], [136, 140]], '#5a3a2a', 4.4);
        person('phil', 60, 254, { k: 1, face: 1, nod: 0.3, lean: 0.24, breath: br(now), h1: [30, -70], h2: [26, -66] }); person('phil2', 344, 252, { k: 1, face: -1, nod: 0.3, lean: 0.24, breath: br(now, 2), h1: [30, -70], h2: [26, -66] }); });
    },
    /** 伯珊的城墙：只画抬头看的人 */
    wall({ now, p }) {
      const v = cam(p, now), b = p.bow; sky('dusk', v, now, { hills: null }); lens(v, 1, () => { beth(0); poly([[-1500, 30], [1900, 30], [1900, 120], [-1500, 74]], 'rgba(50,26,48,.34)'); flat(230, '#9a7a62'); [['phil', -60], ['phil2', 100], ['phil3', 340], ['phil', 460]].forEach(([w, x], n) => { person(w, x, 226, { k: 0.8, face: n % 2 ? -1 : 1, breath: br(now, n), h1: [16, -56] }); spear(x + (n % 2 ? -13 : 13), 226, 84); }); [['man2', 152, 1], ['woman', 194, 1], ['child', 222, -1], ['man', 258, -1], ['elder', 300, -1]].forEach(([w, x, f], n) => person(w, x, 262 + (n % 2) * 6, { k: w === 'child' ? 0.64 : 0.98, face: f, nod: lerp(-0.42, 0.42, b), breath: br(now, n), h1: n === 1 ? [lerp(10, 12, b), lerp(-44, -84, b)] : null })); }); shade(0.12 + 0.1 * b, '40,14,40');
    },
    news({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [90, 130, 17], hills: ['#8a5668', '#6a4458'], y: 186 }); lens(v, 1, () => { flat(200, '#8a6a50'); poly([[-1500, 212], [1900, 208], [1900, 270], [-1500, 274]], '#5a7f94'); for (let n = 0; n < 26; n++) { const x = -260 + ((n * 47 + now * 22) % 940), y = 218 + (n % 6) * 9; limb([[x, y], [x + 22, y - 0.6]], 'rgba(255,226,190,.4)', 1.8); } for (let n = 0; n < 34; n++) { const x = -300 + n * 29 + RN[n] * 12; for (let r = 0; r < 3; r++) limb([[x + r * 5, 211], [x + r * 5 + Math.sin(now * 1.2 + n) * 3, 184 - RN[n + r * 30] * 12]], '#6f7a4a', 2.4); } [['servant', 0], ['d3', 64]].forEach(([w, o], n) => { const x = lerp(70, 262, p.x) - o; person(w, x, 262, { k: 1, face: 1, lean: 0.24, step: now * 6 + n, h1: [26, -66 + Math.sin(now * 6 + n) * 5], h2: [-18, -60] }); wade(x, 262, now, '#5a7f94'); }); poly([[-1500, 276], [1900, 270], [1900, 900], [-1500, 900]], '#77593f'); for (let n = 0; n < 9; n++) rock(-120 + n * 84, 286 + (n % 2) * 6, 0.6 + RN[n] * 0.4); });
    },
    well: jabesh, wellB: jabesh, siege: siegeSet, siegeB: siegeSet,
    plow({ now, p }) {
      const v = cam(p, now), x = p.x; sky('dusk', v, now, { sun: [330, 130, 19], hills: ['#a0626a', '#7c4c5c'], y: 194 }); lens(v, 1, () => { flat(212, '#8a5c44'); for (let r = 0; r < 7; r++) limb([[-900, 226 + r * 12 + r * r], [1300, 220 + r * 13 + r * r]], '#75492f', 3 + r * 0.4); ox(x + 88, 244, 1.05, now, { go: 1 }); ox(x + 106, 254, 1.1, now + 0.5, { go: 1, c: '#8f5632', d: '#6f4024' }); person('saulyoung', x - 14, 256, { k: 1.2, face: 1, step: now * 4.4, nod: 0.04, h1: [26, -62] }); limb([[x + 17, 182], [x + 58, 154]], '#7a4c2c', 3.4); });
    },
    rescue({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 130, 19], hills: ['#a87a7a', '#8a6464'], y: 196 }); lens(v, 0.85, () => rampart(420, 1100, 104, '#caa680', '#b8946e')); lens(v, 1, () => { flat(220, '#b8906c'); throng(-460, 130, 224, 5, 15, now, { k: 1.35, kind: 1, step: 11, lean: 1.6 }); person('saulyoung', 216, 256, { k: 1.2, face: 1, lean: 0.12, step: now * 6, h1: [24.8, -107.5], h2: [-14, -50] }); limb([[245, 127], [262, 92]], '#8a5a34', 4); });
    },
    gate({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [90, 40, 12], ...NIGHT, y: 192 }); lens(v, 1, () => { rampart(236, 1300, 100, '#4f4c66', '#45425e'); box(290, 128, 74, 96, '#2c2a42', 4); box(298, 136, 58, 90, '#6a4a3a', 2); glow(327, 190, 60, 0.5); flat(224, '#2a2d48'); person('elder', 392, 246, { k: 0.97, face: -1, breath: br(now), h1: [14, -54] }); S.staff(378, 246, 88); person('woman2', 430, 248, { k: 0.95, face: -1, breath: br(now, 2) }); for (let n = 0; n < 9; n++) { const u = Math.min(1, n / 2); person(MEN[n % 4], 330 - n * 52, lerp(238, 256, u), { k: lerp(0.9, 1, u), face: -1, step: now * 4.4 + n * 1.3, nod: 0.06 }); } }); shade(0.18);
    },
    walk: walkSet, walkB: walkSet, ford: fordSet(0), fordOld: fordSet(1),
    /** 夜里的伯珊：墙上守夜的火，墙根底下的人 */
    wallN({ now, p }) {
      const v = cam(p, now), r = p.rope; sky('night', v, now, { sun: null, hills: null }); lens(v, 1, () => { beth(1); for (const x of [-220, 20, 390, 620]) { glow(x, 6, 60, 0.6, '255,160,80'); blaze(x, 14, 13, 18, now); } mini(440, 30, 2, 0, 2, 0); mini(-190, 30, 2, 0, 2, 0); flat(236, '#23273f'); throng(300, 700, 240, 2, 24, now, { k: 1.7 });
        // 只画绳子和举起来的手，不画遗体
        for (const x of [130, 174]) limb([[x, 32], [x + Math.sin(now * 0.9 + x) * 1.2 * r, lerp(34, 152, r)]], '#c9b08a', r > 0.02 ? 2.4 : 0.01);
        [['j2', 88, 1], ['j1', 126, 1], ['j3', 180, -1], ['j4', 218, -1]].forEach(([w, x, f], n) => { const out = n === 0 || n === 3; person(w, x, 258 + (n % 2) * 6, { k: 1, face: f, nod: -0.3, breath: br(now, n), h1: [lerp(10, out ? 32 : 12, r), lerp(-44, out ? -100 : -112, r)], h2: [lerp(-4, out ? 24 : 4, r), lerp(-41, out ? -98 : -108, r)] }); }); }); shade(0.14);
    },
    /** 外衣盖在王身上 */
    cloak({ now, p }) {
      const v = cam(p, now), l = p.lay; sky('night', v, now, { sun: null, hills: null }); lens(v, 1, () => { beth(1); flat(230, '#262a44'); glow(210, 226, 120, 0.22, '190,200,255'); [['j2', 324, -1], ['j3', 362, -1], ['j4', 70, 1]].forEach(([w, x, f], n) => person(w, x, 250, { k: 1, face: f, nod: 0.42, breath: br(now, n), h1: [11, -44], h2: [12, -43] })); oval(216, 258, 82, 9, 'rgba(8,10,28,.4)'); limb([[136, 254], [296, 254]], '#6a4a36', 5); g.beginPath(); g.moveTo(156, 252); g.quadraticCurveTo(158, 238, 176, 238); g.quadraticCurveTo(216, 232, 274, 246); g.lineTo(280, 253); g.closePath(); g.fillStyle = '#6a6478'; g.fill();
        person('bare', 128, 260, { k: 1, face: 1, sit: 1, seat: 15, lean: lerp(0.2, 0.42, l), nod: 0.2, breath: br(now), h1: [lerp(26, 40, l), lerp(-70, -36, l)], h2: [lerp(20, 34, l), lerp(-64, -30, l)] });
        const a = lerp(150, 158, l), t = lerp(192, 228, l), e = lerp(206, 284, l), h = lerp(56, 28, l); g.beginPath(); g.moveTo(a, t); g.quadraticCurveTo((a + e) / 2, t - 6 * l, e, t + lerp(4, 16, l)); g.quadraticCurveTo(e + 6, t + h * 0.6, e + lerp(-4, 4, l), t + h + 2); g.quadraticCurveTo(lerp(a, e, 0.75), t + h - 4, lerp(a, e, 0.5), t + h + 3); g.quadraticCurveTo(lerp(a, e, 0.25), t + h - 4, a - 4, t + h); g.closePath(); g.fillStyle = '#8c4f42'; g.fill(); for (const u of [0.25, 0.5, 0.76]) limb([[lerp(a, e, u), t + 6 + 8 * u * l], [lerp(a, e, u) + 2, t + h - 3]], '#6d3a30', 2.4); }); shade(0.1);
    },
    /** 抬着他往回走，天慢慢亮 */
    carry({ s, now, p }) {
      const v = cam(p, now), d = ramp(s, 1, 7.5); sky('night', v, now, { sun: null, ...NIGHT, y: 190 }); if (d > 0.01) fade(d, () => sky('dawn', v, now, { sun: [340, lerp(176, 126, d), 17], hills: ['#8a6a7a', '#6c5266'], y: 190 }));
      lens(v, 1, () => { flat(206, '#5c5262'); poly([[-1500, 210], [1900, 206], [1900, 232], [-1500, 236]], '#6f7f9a'); for (let n = 0; n < 26; n++) { const x = -260 + ((n * 47 + now * 22) % 940); limb([[x, 214 + (n % 4) * 5], [x + 22, 213.4 + (n % 4) * 5]], 'rgba(255,226,210,.45)', 1.6); } poly([[-1500, 236], [1900, 230], [1900, 1100], [-1500, 1100]], '#75605c'); const X = lerp(120, 214, p.x);
        for (const [o, c, e] of [[-480, '#5f6a7a', '#4a5462'], [-330, '#7a6a4a', '#5f5238'], [-180, '#5a6a58', '#465444']]) { for (const [u, w] of [[-54, 'j3'], [54, 'j2']]) person(w, X + o + u, 246, { k: 0.9, face: 1, step: now * 4 + u, nod: 0.16, h1: [6, -80], h2: [3, -78] }); litter(X + o, 171, 0.9, c, e); }
        person('j4', X - 52, 254, { k: 1, face: 1, step: now * 4 + 1.6, nod: 0.18, h1: [6, -82] }); person('j2', X + 66, 254, { k: 1, face: 1, step: now * 4 + 3, nod: 0.1, h1: [6, -82] }); litter(X, 176, 1.2); person('bare', X - 72, 264, { k: 1, face: 1, step: now * 4, nod: 0.18, h1: [6, -86] }); person('j3', X + 46, 264, { k: 1, face: 1, step: now * 4 + 2.1, nod: 0.1, h1: [6, -86] }); }); shade(0.3 * (1 - d));
    },
    pyre({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#8a6a7a', '#6c5266'], y: 192 }); lens(v, 1, () => { rampart(330, 1300, 112, '#a8846e', '#967260'); flat(218, '#8f6f5e'); { const A = [], Z = []; for (let n = 0; n <= 14; n++) { const u = n / 14, mx = 200 + u * u * 50 + Math.sin(u * 5 - now * 0.5) * 8 * u, r = 12 + u * 34; A.push([mx - r - Math.sin(u * 17 - now) * 4, 190 - u * 190]); Z.unshift([mx + r + Math.sin(u * 15 - now) * 4, 190 - u * 190]); } const f = g.createLinearGradient(0, 190, 0, 0); f.addColorStop(0, 'rgba(80,60,70,.5)'); f.addColorStop(1, 'rgba(80,60,70,0)'); poly([...A, ...Z], f); } for (let n = 0; n < 5; n++) limb([[158 + n * 4, 236 - n * 3], [244 - n * 4, 232 - n * 3]], n % 2 ? '#4a342c' : '#5a4034', 7); blaze(200, 226, 62, 66, now); throng(-300, 30, 224, 2, 22, now, { k: 1.4 }); throng(400, 760, 224, 2, 22, now, { k: 1.4, o: 9 }); [['j2', 58, 1], ['bare', 98, 1], ['j3', 302, -1], ['woman', 340, -1], ['elder', 378, -1]].forEach(([w, x, f], n) => person(w, x, 254 + (n % 2) * 8, { k: 1, face: f, nod: 0.36, breath: br(now, n), h1: [11, -44], h2: [12, -43] })); });
    },
    tree: treeSet, treeB: treeSet,
    /** 从前：扫罗坐在柽柳下，手里拿着矛 */
    treeOld({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 44, 15], hills: ['#a9b08c', '#8f9a70'], y: 196 }); lens(v, 1, () => { flat(220, '#c2b27a'); grass(-300, 700, 234, 3, now, '#98a060'); tamarisk(232, 238, 1.4, now); rock(196, 254, 1.1); person('saul', 192, 254, { k: 1.16, face: -1, sit: 1, seat: 20, breath: br(now), h1: [28, -52] }); kspear(160, 256, 130); [['servant', 78, 1], ['d3', 326, -1], ['abinadab', 364, -1]].forEach(([w, x, f], n) => person(w, x, 250 + (n % 2) * 6, { k: 0.97, face: f, breath: br(now, n) })); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
