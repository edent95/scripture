// 《撒母耳记下》第 2 章，「讲成故事」的写法：大卫回了家，作了一个支派的王；河那边押尼珥立了另一个王。一池水边的「比试」，一个跑得最快的弟弟，山顶上的一句话，一条留在哥哥手里的腰带。
// 镜头：p 里的 cx、cy、z。比试与亚撒黑的死都不画人倒下：只画地上的剑、站住的人、解下来的腰带。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { DAVID_FOLK } from './david-stage.js';

const MORE = {
  // 洗鲁雅的另外两个儿子、扫罗的儿子伊施波设（第 3 章同一个样子）
  abishai: DAVID_FOLK.abishai, asahel: { ...FOLK.joab, skin: '#a86f48', hair: '#3a2620', top: '#4f8f7a', cloth: '#4f8f7a', shade: '#3a6f5e', sash: '#d8483a', beard: null, armour: 0 },
  ishbosheth: { ...FOLK.saul, skin: '#a8714a', hair: '#4a3830', top: '#b0985e', cloth: '#b0985e', shade: '#8a7544', sash: '#7a4a6a', beard: '#4a3830' }, ishprince: { ...FOLK.saul, skin: '#a8714a', hair: '#4a3830', top: '#b0985e', cloth: '#b0985e', shade: '#8a7544', sash: '#7a4a6a', beard: '#4a3830', crown: 0 },
  north1: { ...FOLK.brother2, top: '#7a5a6a', cloth: '#7a5a6a', shade: '#5d4350', sash: '#c9a26a', gown: 0 }, north2: { ...FOLK.brother, top: '#94785a', cloth: '#94785a', shade: '#735c43', sash: '#6f5a7a', gown: 0 },
  south1: { ...FOLK.brother2, top: '#4f7396', cloth: '#4f7396', shade: '#3b5873', sash: '#e0c48a', gown: 0 }, south2: { ...FOLK.brother, top: '#6f8f6a', cloth: '#6f8f6a', shade: '#546f50', sash: '#c98a4a', gown: 0 },
};
const HILL = { cx: 200, cy: 140, z: 0.8, call: 0, horn: 0 };
const START = {
  pack: { cx: 200, cy: 150, z: 0.9, light: 0 }, walk: { cx: 200, cy: 150, z: 0.9 }, oil: { cx: 200, cy: 150, z: 0.9, pour: 0 }, boy: { cx: 200, cy: 150, z: 1, pour: 0 }, court: { cx: 200, cy: 150, z: 0.9, news: 0 }, courtB: { cx: 200, cy: 150, z: 0.9, news: 1 },
  jabeshNight: { cx: 200, cy: 150, z: 0.9 }, jabesh: { cx: 200, cy: 150, z: 0.9, say: 0 }, cross: { cx: 200, cy: 150, z: 0.9 }, hall: { cx: 200, cy: 150, z: 0.9 }, lands: { cx: 200, cy: 120, z: 1.6 }, years: { cx: 200, cy: 150, z: 0.9 },
  pool: { cx: 200, cy: 160, z: 0.66, up: 0 }, poolNight: { cx: 200, cy: 170, z: 1.2, up: 0 }, swords: { cx: 200, cy: 190, z: 1.4 }, rout: { cx: 200, cy: 150, z: 0.9 },
  chase: { cx: 200, cy: 150, z: 0.9, gap: 200, look: 0, side: 0 }, drop: { cx: 200, cy: 200, z: 1.2 }, stood: { cx: 200, cy: 150, z: 1.1 },
  pass: { cx: 200, cy: 150, z: 1 }, hill: HILL, valley: { cx: 200, cy: 140, z: 1 }, ford: { cx: 200, cy: 150, z: 0.9 }, count: { cx: 120, cy: 160, z: 1.3 }, shields: { cx: 60, cy: 190, z: 1.4 },
  carry: { cx: 200, cy: 150, z: 0.9 }, tomb: { cx: 200, cy: 150, z: 0.8, belt: 0 }, home: { cx: 200, cy: 150, z: 0.9 }, homeDawn: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['大卫的人都收拾好了', 'pack', 7, { cx: 206, cy: 154, z: 1.05 }],
  ['他先问耶和华', 'pack', 7, { cx: 214, cy: 142, z: 1.5, light: 1 }],
  ['「去希伯仑。」', 'pack', 5, { cx: 222, cy: 150, z: 2.4, light: 0.6 }],
  ['大卫就动身了', 'walk', 8, { cx: 210, cy: 156, z: 1.1 }],
  ['到了希伯仑，犹大支派的人', 'oil', 8, { cx: 206, cy: 148, z: 1.5, pour: 1 }],
  ['现在他真的是王了', 'court', 6, { cx: 200, cy: 142, z: 0.8 }],
  ['有人来告诉他一件事', 'courtB', 6, { cx: 190, cy: 160, z: 1.6 }],
  ['基列雅比在约旦河东边', 'jabeshNight', 8, { cx: 206, cy: 154, z: 1.2 }],
  ['大卫派使者去见他们', 'jabesh', 7, { cx: 200, cy: 154, z: 1.15, say: 1 }],
  ['使者还有最后一句话', 'jabesh', 6, { cx: 156, cy: 160, z: 1.9, say: 1 }],
  ['带到了雅比', 'jabesh', 6, { cx: 268, cy: 158, z: 1.8, say: 0 }],
  ['有一个人不等大卫', 'cross', 7, { cx: 230, cy: 152, z: 1.7 }],
  ['他带着扫罗的儿子伊施波设', 'cross', 6, { cx: 196, cy: 156, z: 1.1 }],
  ['伊施波设四十岁了', 'hall', 8, { cx: 208, cy: 146, z: 1.6 }],
  ['从此有了两个王', 'lands', 9, { cx: 200, cy: 146, z: 0.92 }],
  ['大卫在希伯仑作犹大家的王', 'years', 8, { cx: 200, cy: 152, z: 1.2 }],
  ['有一天，两边的人', 'pool', 7, { cx: 200, cy: 156, z: 0.82 }],
  ['押尼珥的人在池子这边坐下', 'pool', 7, { cx: 66, cy: 178, z: 1.6 }],
  ['水面上映着两排人', 'pool', 6, { cx: 200, cy: 206, z: 1.5 }],
  ['让年轻人起来，在我们面前', 'pool', 6, { cx: 60, cy: 168, z: 2 }],
  ['「起来吧。」约押说', 'pool', 5, { cx: 344, cy: 168, z: 2 }],
  ['这边站起来十二个', 'pool', 7, { cx: 200, cy: 168, z: 1.05, up: 1 }],
  ['二十四个人，一起倒下了', 'swords', 8, { cx: 200, cy: 196, z: 1.05 }],
  ['坐着的人全跳了起来', 'rout', 7, { cx: 210, cy: 156, z: 1.05 }],
  ['约押的弟弟亚撒黑也在场', 'chase', 7, { cx: 88, cy: 166, z: 1.7, gap: 180 }],
  ['右边有人跑过，左边有人', 'chase', 6, { cx: 190, cy: 154, z: 0.95, gap: 160, side: 1 }],
  ['押尼珥听见脚步声越来越近', 'chase', 7, { cx: 236, cy: 156, z: 1.6, gap: 112, side: 0, look: 1 }],
  ['你转向右边或左边', 'chase', 6, { cx: 260, cy: 150, z: 2.2, gap: 96, look: 1 }],
  ['亚撒黑没有转开', 'chase', 5, { cx: 200, cy: 156, z: 2.1, gap: 84, look: 0 }],
  ['我为什么要把你击倒在地呢', 'chase', 6, { cx: 232, cy: 156, z: 1.4, gap: 74, look: 1 }],
  ['身后的脚步声没有停', 'chase', 6, { cx: 222, cy: 224, z: 2.4, gap: 62, look: 0 }],
  ['押尼珥把矛往后一刺', 'drop', 7, { cx: 200, cy: 206, z: 1.7 }],
  ['后面的人追上来', 'stood', 8, { cx: 200, cy: 160, z: 1.3 }],
  ['约押没有站住', 'pass', 6, { cx: 210, cy: 154, z: 1.4 }],
  ['太阳下山的时候', 'hill', 7, { cx: 210, cy: 140, z: 0.85 }],
  ['押尼珥朝山下喊', 'hill', 7, { cx: 300, cy: 92, z: 2.4, call: 1 }],
  ['约押喘着气，抬头看着他', 'hill', 7, { cx: 112, cy: 170, z: 1.8, call: 0 }],
  ['他拿起羊角号', 'hill', 6, { cx: 116, cy: 162, z: 2.3, horn: 1 }],
  ['号声传过山谷', 'valley', 8, { cx: 200, cy: 150, z: 0.8 }],
  ['押尼珥的人整夜赶路', 'ford', 7, { cx: 200, cy: 156, z: 1.15 }],
  ['约押把人聚起来', 'count', 7, { cx: 220, cy: 160, z: 1.3 }],
  ['押尼珥那边，死了三百六十人', 'shields', 8, { cx: 260, cy: 190, z: 1 }],
  ['早上，他们还隔着一池水', 'poolNight', 7, { cx: 200, cy: 176, z: 0.85 }],
  ['他们抬起亚撒黑', 'carry', 8, { cx: 238, cy: 158, z: 1.1 }],
  ['约押解下弟弟的腰带', 'tomb', 8, { cx: 206, cy: 172, z: 1.55, belt: 1 }],
  ['然后又是一整夜的路', 'home', 7, { cx: 180, cy: 156, z: 1.1 }],
  ['天亮的时候，他们看见了希伯仑', 'homeDawn', 7, { cx: 200, cy: 172, z: 1.8 }],
]);

/** 这几章共用的小道具（撒母耳记下 1–3 各带一份，不互相 import） */
const kitOf = (K, MORE) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, put, person, lens } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, ov = (x) => ((x % 1) + 1) % 1;
  /** 远处的一个人：长袍、头；stick 1 拿矛 */
  const mini = (x, y, k, c, stick = 0, lean = 0) => { poly([[x - 2.6 * k + lean, y - 14 * k], [x + 2.6 * k + lean, y - 14 * k], [x + 4 * k, y], [x - 4 * k, y]], c); oval(x + lean * 1.2, y - 16.6 * k, 2.6 * k, 2.8 * k, '#9a623f'); oval(x + lean * 1.2 - 0.5 * k, y - 18 * k, 2.8 * k, 1.9 * k, '#2e2020'); if (stick) limb([[x + 4.6 * k, y], [x + 5.4 * k, y - 25 * k]], '#c9a26a', 0.9 * k); };
  const ROBE = ['#c9b48a', '#8a9a8f', '#a86a5a', '#5f7f8f', '#b98a4a', '#7a6a86', '#d8c9a8'];
  /** 一群小人：x0–x1，从 y 起 rows 排，gap 一个多宽 */
  const throng = (x0, x1, y, rows, gap, now, { k = 0.9, step = 9, stick = 0, move = 0, o = 0, robe = ROBE, lean = 0 } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * gap * 0.5, n = 0; x < x1; x += gap, n++) { const i = (r * 37 + n * 7 + o) % 300; mini(x + (RN[i] - 0.5) * gap * 0.7, y + r * step + RN[i + 200] * 3 - (move ? Math.abs(Math.sin(now * 5 + i)) * 1.6 : 0), k * (1 + r * 0.09), robe[i % robe.length], stick && i % 2 === 0, lean); } };
  /** 矛，底在 (x, y)，长 h */
  const spear = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a5a34', 3); poly([[-4, -h + 1], [0, -h - 15], [4, -h + 1]], '#dfe3e2'); limb([[-3, -h + 3], [3, -h + 3]], '#e0b060', 2); }, rot);
  /** 短剑，柄在 (x, y)，尖朝上 */
  const sword = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[-3.4, -6], [-3, -44], [0, -52], [3, -44], [3.4, -6]], '#dfe5e6'); poly([[0, -6], [0, -52], [3, -44], [3.4, -6]], '#b4bec2'); limb([[-8, -5], [8, -5]], '#e0b060', 3.4); limb([[0, -4], [0, 8]], '#6b3a26', 4.4); oval(0, 10, 3.4, 3.4, '#e0b060'); }, rot);
  const night = (a, c = '8,10,34') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1600, -900, 3600, 2200); } };
  /** 王冠，底边中点 (x, y)，宽约 30 */
  const crown = (x, y, k = 1, rot = 0) => put(x, y, k, () => { oval(0, -9, 14, 3.6, '#8a5f22'); poly([[-15, 0], [-15, -10], [-9, -7], [-7.5, -16], [-2.5, -9], [0, -20], [2.5, -9], [7.5, -16], [9, -7], [15, -10], [15, 0]], '#f4cf7d'); g.beginPath(); g.ellipse(0, 0, 15, 4, 0, 0, Math.PI); g.fillStyle = '#f4cf7d'; g.fill(); limb([[-14, -2.5], [0, 0.6], [14, -2.5]], '#c98f34', 2); oval(0, -6, 2.4, 2.4, '#c2413c'); for (const u of [-9, 9]) oval(u, -4.6, 1.7, 1.7, '#3f8f8a'); for (const [u, v] of [[-7.5, -16], [0, -20], [7.5, -16]]) oval(u, v, 1.8, 1.8, '#fff1c0'); }, rot);
  /** 小竖琴：底在 (x, y) */
  const lyre = (x, y, k, now, play = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-11, -4); g.quadraticCurveTo(-22, -26, -13, -42); g.moveTo(11, -4); g.quadraticCurveTo(22, -26, 13, -42); g.strokeStyle = '#8a4f2a'; g.lineWidth = 4.4; g.lineCap = 'round'; g.stroke(); limb([[-18, -41], [18, -41]], '#a8683c', 4); for (let n = -2; n <= 2; n++) { const w = play * Math.sin(now * 19 + n * 2) * 0.7 * (0.5 + 0.5 * Math.sin(now * 2 + n)); g.beginPath(); g.moveTo(n * 4, -40); g.quadraticCurveTo(n * 4 + w * 2, -22, n * 3.4, -8); g.strokeStyle = '#f7eccb'; g.lineWidth = 0.9; g.stroke(); } box(-14, -10, 28, 13, '#8a4f2a', 6); limb([[-10, -3], [10, -3]], '#e0b060', 1.4); });
  /** 坐在石头上弹琴的人：脚底 (x, y) */
  const harper = (who, x, y, now, { k = 1, face = 1, nod = 0.1, play = 1, seat = 24 } = {}) => { person(who, x, y, { k, face, sit: 1, seat, nod: nod + Math.sin(now * 0.9) * 0.03, lean: 0.06, breath: br(now), h2: [31, -seat - 33], h1: [18, -seat - 25] }); lyre(x + face * 26 * k, y - (seat + 11) * k, 0.92 * k, now, play); const q = play * Math.sin(now * 2.6) * 6; limb([[x + face * 9 * k, y - (seat + 18) * k], [x + face * (21 + q * 0.6) * k, y - (seat + 29 + q * 0.3) * k]], FO(who).top, 8 * k); oval(x + face * (24 + q * 0.6) * k, y - (seat + 30 + q * 0.3) * k, 4 * k, 4 * k, FO(who).skin); };
  const FO = (w) => MORE[w] ?? FOLK[w];
  /** 衣服上撕开的口子：u 0 → 1 */
  const rip = (x, y, k, u, face = 1) => { if (u <= 0.02) return; put(x, y, k, () => { poly([[1, -83], [9 * u, -82], [5 * u, -70], [9 * u, -64], [2, -82 + 34 * u], [-3 * u, -66], [0, -72]], '#ecd9b6'); limb([[9 * u, -82], [5 * u, -70], [9 * u, -64], [2, -82 + 34 * u]], 'rgba(40,24,30,.5)', 1.2); }, 0, face); };
  /** 俯伏在地 / 跪着：u 0 站 → 1 伏下 */
  const bowDown = (who, x, y, u, now, { k = 1, face = 1, step = null } = {}) => person(who, x, y, { k, face, step, sit: ramp(u, 0, 0.5), seat: 15, lean: 1.02 * ramp(u, 0.35, 1), nod: 0.35 * ramp(u, 0.35, 1), breath: br(now), h1: u > 0.3 ? [lerp(14, 42, u), lerp(-40, -22, u)] : null, h2: u > 0.3 ? [lerp(8, 38, u), lerp(-38, -20, u)] : null });
  /** 站着哭、双手捂脸 */
  const weep = (who, x, y, now, { k = 1, face = 1, u = 1, o = 0 } = {}) => person(who, x, y, { k, face, lean: 0.14 * u, nod: (0.36 + Math.sin(now * 3 + o) * 0.04) * u, breath: br(now, o), h1: u > 0.3 ? [15, -86] : null, h2: u > 0.3 && o % 2 ? [13, -84] : null });
  /** 鹰，展翅朝右飞 */
  const eagle = (x, y, k, now, o = 0) => put(x, y, k, () => { const f = Math.sin(now * 2.1 + o) * 9; for (const [d, c] of [[-0.8, '#4a3228'], [1, '#6b4a36']]) { g.beginPath(); g.moveTo(9, -3); g.quadraticCurveTo(-2 - d * 6, -24 - f * d, -34 - d * 8, -31 - f * 1.6 * d); g.quadraticCurveTo(-24, -14 - f * 0.5 * d, -30, -8 - f * 0.4); g.quadraticCurveTo(-18, 0, -8, 4); g.closePath(); g.fillStyle = c; g.fill(); } poly([[-16, 0], [-34, 5], [-32, 10], [-12, 6]], '#4a3228'); oval(0, 1, 18, 6.4, '#7a5640'); oval(17, -2.4, 6.6, 5.4, '#efe6d2'); poly([[22, -4], [30, -1], [22, 1.4]], '#e0a040'); });
  return { ...S, br, ov, mini, throng, spear, sword, night, crown, lyre, harper, rip, bowDown, weep, eagle, ROBE };
};
/** 希伯仑的城门：两座方塔夹着一个拱门洞，(x, y) 是门洞底的中点；open 门开多少；lit 门洞里有灯 */
const gateOf = (K, S) => { const { g } = K, { poly, box, limb, glow, put } = S;
  return (x, y, k, { open = 1, lit = 0, c = '#d3b484', d = '#ae8d60', e = '#8f7250', hole = '#4a3a38' } = {}) => put(x, y, k, () => {
    box(-1500, -104, 3000, 104, c); for (let u = -1480; u < 1480; u += 34) if (Math.abs(u + 10) > 62) box(u, -118, 20, 15, c); box(-1500, -104, 3000, 5, d);
    for (let r = 0; r < 4; r++) for (let n = -16; n < 17; n++) box(n * 62 + (r % 2) * 28, -90 + r * 23, 26, 9, 'rgba(110,76,46,.14)', 2);
    for (const u of [-62, 34]) { box(u - 4, -144, 36, 144, c); box(u + 22, -144, 10, 144, d); box(u - 8, -148, 44, 9, d); for (const q of [-6, 9, 24]) box(u + q, -158, 10, 11, c); box(u + 7, -122, 9, 17, e, 3); }
    box(-34, -110, 68, 110, d); const arch = (w, h) => { g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w, -h + w); g.quadraticCurveTo(-w, -h, 0, -h); g.quadraticCurveTo(w, -h, w, -h + w); g.lineTo(w, 0); g.closePath(); }; arch(29, 92); g.fillStyle = e; g.fill(); arch(24, 86); g.fillStyle = hole; g.fill(); if (lit) glow(0, -30, 44, 0.8 * lit, '255,190,110');
    const w = 24 * (1 - open * 0.8); if (open < 0.99) { g.save(); arch(24, 86); g.clip(); box(-24, -90, w, 90, '#8a5a38'); box(24 - w, -90, w, 90, '#7a4e30'); for (const q of [-66, -40, -14]) limb([[-24, q], [24, q]], '#5a3822', w > 20 ? 2.4 : 0.1); g.restore(); }
  }); };
/** 羊毛腰带，从手 (x, y) 垂下来 */
const beltOf = (S) => (x, y, k, now) => S.put(x, y, k, () => { const w = Math.sin(now * 1.7) * 2.4; for (const [o, c] of [[0, '#c9382f'], [6, '#d8483a']]) S.limb([[o - 3, -1], [o - 6 + w * 0.4, 15], [o - 2 + w, 34 + o]], c, 6); for (const q of [10, 20, 29]) S.limb([[-8 + w * 0.5, q], [-1 + w * 0.5, q]], '#f4e2b8', 1.8); for (const q of [-3, 0, 3]) S.limb([[-2 + w + q, 35], [-2 + w + q * 1.5, 42]], '#f4e2b8', 1.4); });

const sets = (K) => {
  const { g } = K, S = kitOf(K, MORE), { poly, limb, box, oval, glow, put, lens, person, blaze, tree, cam, flat, sky, house, bush, rock, sheep, donkey, br, ov, mini, throng, spear, sword, night, ROBE } = S, gate = gateOf(K, S), belt = beltOf(S);
  const NORTH = ['#7a5a6a', '#94785a', '#6f5a7a', '#8a6a5a'], SOUTH = ['#4f7396', '#6f8f6a', '#3f6f9f', '#7a8f9a'];
  const waves = (x0, x1, y0, rows, now, c) => { for (let n = 0; n < 26; n++) { const x = x0 + ((n * 53 + now * 18) % (x1 - x0)), y = y0 + (n % rows) * 9; limb([[x, y], [x + 20, y - 0.6]], c, 1.6); } };
  /** 上身回过头来、腿照旧往前跑 */
  const twist = (who, x, y, k, step, look, o) => {
    if (look < 0.5) { person(who, x, y, { k, face: 1, lean: 0.3, step, ...o }); return; }
    g.save(); g.beginPath(); g.rect(x - 200, y - 51 * k, 400, 200); g.clip(); person(who, x, y, { k, face: 1, lean: 0.12, step, h1: [10, -76], h2: [-6, -76] }); g.restore();
    g.save(); g.beginPath(); g.rect(x - 200, y - 200 * k, 400, 200 * k - 50 * k); g.clip(); person(who, x, y, { k, face: -1, lean: -0.1, step, h1: o.b1, h2: o.b2 }); g.restore();
  };
  const horn = (x, y, k, face) => put(x, y, k, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(20, 6, 26, -8); g.quadraticCurveTo(29, -20, 40, -24); g.lineTo(46, -12); g.quadraticCurveTo(38, -8, 34, 0); g.quadraticCurveTo(24, 16, 0, 4); g.closePath(); g.fillStyle = '#d8c39a'; g.fill(); limb([[24, 2], [30, -14]], '#a88a5c', 2); limb([[14, 5], [15, 9]], '#a88a5c', 1.6); }, 0, face);
  const poolSet = (nt) => ({ now, p }) => {
    const v = cam(p, now); sky(nt ? 'night' : 'day', v, now, { sun: nt ? [230, 26, 12] : [310, 40, 14], hills: nt ? ['#2a3158', '#20264a'] : ['#9aa88a', '#7f9070'], y: 184 });
    lens(v, 0.8, () => { for (let n = 0; n < 6; n++) house(130 + n * 34, 196, 0.5 + RN[n] * 0.14, nt ? 0.7 : 0, nt ? '#5a5670' : '#d6bd92', nt ? '#484460' : '#b59a6e'); tree(60, 200, 0.7, nt ? '#2c3f52' : '#5f8a58', nt ? '#243446' : '#4a7046'); tree(368, 200, 0.8, nt ? '#2c3f52' : '#5f8a58', nt ? '#243446' : '#4a7046'); });
    lens(v, 1, () => {
      flat(200, nt ? '#3a3e5a' : '#c2ab7a'); oval(200, 238, 196, 42, nt ? '#55526a' : '#d8c5a0'); oval(200, 238, 178, 35, nt ? '#403e56' : '#ab9672'); oval(200, 241, 172, 31, nt ? '#22305c' : '#3f86a0'); oval(200, 246, 150, 23, nt ? '#2a3c6e' : '#5098b0');
      if (nt) { for (let n = 0; n < 5; n++) limb([[214 - n * 3 + Math.sin(now + n) * 3, 224 + n * 9], [240 + n * 3 + Math.sin(now + n) * 3, 224 + n * 9]], `rgba(241,236,216,${0.6 - n * 0.09})`, 3); limb([[92, 214], [120, 208]], '#8a5a34', 3); limb([[300, 208], [322, 216]], '#8a5a34', 3); return; }
      // 倒影
      for (const d of [-1, 1]) for (let n = 0; n < 5; n++) { const x = 200 + d * (76 + n * 17), w = Math.sin(now * 1.6 + n) * 1.6; oval(x + w, 247 - n * 1.6, 5.4, 11, d < 0 ? 'rgba(96,70,96,.5)' : 'rgba(38,66,110,.5)'); oval(x + w * 1.4, 260 - n * 1.8, 3.6, 3.6, 'rgba(60,40,50,.45)'); }
      for (let n = 0; n < 12; n++) limb([[70 + n * 22 + Math.sin(now + n) * 4, 228 + (n % 4) * 8], [86 + n * 22 + Math.sin(now + n) * 4, 228 + (n % 4) * 8]], 'rgba(235,246,246,.5)', 1.5);
      throng(-250, -46, 210, 4, 15, now, { k: 1.1, robe: NORTH, stick: 1 }); throng(448, 650, 210, 4, 15, now, { k: 1.1, robe: SOUTH, stick: 1 });
      const up = p.up; for (const d of [-1, 1]) for (let n = 0; n < 12; n++) { const u = cl(up * 1.6 - n * 0.05); if (u > 0.02) { const x = 200 + d * lerp(150 - n * 3, 12 + n * 11.5, u), y = 209 - (n % 2) * 6; mini(x, y - (up < 0.98 ? Math.abs(Math.sin(now * 6 + n)) * 2 : 0), 1.9, (d < 0 ? NORTH : SOUTH)[n % 4]); limb([[x - d * 7, y - 16], [x - d * 9, y - 32]], '#dfe5e6', 2); } }
      const spk = (c0) => Math.abs(p.cx - c0) < 14 && p.z > 1.85;
      [['north1', -34, 236], ['north2', -4, 240]].forEach(([w, x, y], n) => person(w, x, y, { k: 0.96, face: 1, sit: 1, seat: 14, nod: 0.1, breath: br(now, n) })); person('abner', 40, 246, { k: 1.06, face: 1, sit: 1, seat: 15, breath: br(now, 3), h1: spk(60) ? [34, -52 + Math.sin(now * 2) * 3] : null, nod: 0.02 });
      [['south1', 434, 236], ['south2', 404, 240]].forEach(([w, x, y], n) => person(w, x, y, { k: 0.96, face: -1, sit: 1, seat: 14, nod: 0.1, breath: br(now, n + 5) })); person('joab', 360, 246, { k: 1.04, face: -1, sit: 1, seat: 15, breath: br(now, 6), h1: spk(344) ? [30, -60 + Math.sin(now * 2) * 3] : null });
    });
  };
  return {
    pack({ now, p }) {
      const v = cam(p, now), Lt = p.light; sky('dawn', v, now, { sun: [80, 150, 16], hills: ['#a87a7a', '#8a6464'], y: 200 }); lens(v, 0.7, () => { for (let n = 0; n < 8; n++) put(-180 + n * 104, 212, 0.7, () => { poly([[-38, 0], [-38, -58], [-20, -62], [-8, -44], [6, -52], [14, -30], [36, 0]], '#4f4146'); box(-26, -32, 17, 32, '#221a20', 2); limb([[10, -46], [40, 2]], '#2a2026', 4); }); });
      lens(v, 1, () => { flat(218, '#a88470'); S.above(226, 190, Lt, now); throng(-200, 60, 224, 2, 15, now, { k: 1.05 }); throng(400, 640, 224, 2, 15, now, { k: 1.05, o: 9 }); donkey(104, 250, 1.15, now, { load: 1 }); donkey(356, 246, 1.1, now, { load: 1, face: -1 }); [['woman2', 146, 1], ['child', 170, 1], ['abigail', 292, -1], ['woman', 318, -1]].forEach(([w, x, f], n) => person(w, x, 246 + (n % 2) * 6, { k: w === 'child' ? 0.64 : 0.96, face: f, breath: br(now, n), nod: -0.04 })); person('david', 226, 250, { face: 1, breath: br(now), nod: lerp(0.06, -0.34, Lt), h1: [lerp(8, 19, Lt), lerp(-40, -58, Lt)], h2: [lerp(-5, 15, Lt), lerp(-40, -56, Lt)] }); });
    },
    /** 一队人往高处走 */
    walk({ s, now, p }) {
      const v = cam(p, now), q = s * 7; sky('day', v, now, { sun: [310, 44, 14], hills: ['#a2ac86', '#849468'], y: 194 }); lens(v, 0.7, () => { gate(520 - q * 0.4, 206, 0.34); for (let n = 0; n < 7; n++) tree(-150 + n * 88, 214, 0.5, '#7f9a5c', '#667f48'); });
      lens(v, 1, () => { flat(218, '#b3a26c'); poly([[-1500, 236], [1900, 232], [1900, 264], [-1500, 270]], '#d6c192'); const X = (o) => 260 + q * 0.6 - o; person('david', X(0), 256, { face: 1, step: now * 5, h1: [22, -58] }); S.staff(X(0) + 23, 254, 92); person('abigail', X(46), 252, { k: 0.96, face: 1, step: now * 5 + 1 }); person('woman', X(76), 256, { k: 0.95, face: 1, step: now * 5 + 2 }); donkey(X(130), 254, 1.1, now, { load: 1, go: 1 }); person('child', X(131), 218, { k: 0.6, sit: 1, seat: 6 }); person('south1', X(178), 254, { k: 0.97, step: now * 5 + 3, h1: [20, -70] }); person('elder', X(214), 258, { k: 0.95, step: now * 5 + 4 }); for (let n = 0; n < 5; n++) sheep(X(260) - n * 25, 258 + (n % 2) * 7, 0.95, now + n); for (let n = 0; n < 9; n++) bush(-180 + n * 92, 284 + (n % 2) * 8, 0.8, '#8a9458'); });
    },
    /** 城门口，长老把油倒在他头上 */
    oil({ now, p }) {
      const v = cam(p, now), o = p.pour; sky('noon', v, now, { sun: [70, 34, 15], hills: null }); lens(v, 0.85, () => { gate(204, 216, 1.12); });
      lens(v, 1, () => { flat(214, '#cbb07e'); throng(-260, 96, 220, 3, 14, now, { k: 1.15 }); throng(312, 660, 220, 3, 14, now, { k: 1.15, o: 5 }); person('david', 214, 254, { face: -1, sit: 0.62, seat: 27, nod: 0.3 * o, breath: br(now) }); [['man', 112, 1], ['man2', 82, 1], ['south1', 296, -1], ['woman2', 324, -1]].forEach(([w, x, f], n) => person(w, x, 250 + (n % 2) * 6, { k: 0.98, face: f, breath: br(now, n), nod: 0.05 })); person('elder', 162, 252, { k: 1.02, face: 1, lean: 0.12 * o, breath: br(now, 4), h1: [lerp(16, 33, o), lerp(-50, -96, o)], h2: [lerp(12, 28, o), lerp(-48, -92, o)] }); put(162 + lerp(16, 34, o) * 1.02, 252 - lerp(52, 99, o) * 1.02, 0.9, () => { poly([[-14, -9], [-11, 5], [2, 7], [16, 3], [10, -3], [-2, -4]], '#d8c39a'); limb([[-12, -7], [-10, 4]], '#a88a5c', 2.4); }); if (o > 0.6) { const a = ramp(o, 0.6, 1); limb([[212, 154], [209, 154 + 16 * a]], '#ffd977', 2.6); glow(208, 172, 26, 0.5 * a, '255,220,130'); oval(208, 169, 7 * a, 2.4 * a, 'rgba(255,220,130,.9)'); } });
    },
    /** 很多年前：放羊的孩子 */
    boy({ now, p }) {
      const v = cam(p, now), o = p.pour; sky('dawn', v, now, { sun: [310, 120, 18], y: 200 }); lens(v, 0.8, () => { house(320, 220, 1.1, 0); house(396, 222, 1.2, 0); }); lens(v, 1, () => { flat(222, '#a8a062'); tree(60, 230, 1.3); for (let n = 0; n < 5; n++) sheep(52 + n * 27 - (n > 2 ? 210 : 0), 262 - (n % 2) * 10, 1, now + n, '#f2ead9', 1, 0.8); sheep(300, 258, 1, now, '#f2ead9', -1); person('davidboy', 224, 254, { k: 0.82, face: -1, sit: 0.4, seat: 34, nod: 0.24 * o, breath: br(now) }); person('samuel', 172, 252, { face: 1, lean: 0.12 * o, breath: br(now, 1), h1: [lerp(16, 32, o), lerp(-50, -80, o)], h2: [12, -48] }); put(172 + lerp(16, 34, o), 252 - lerp(52, 83, o), 0.8, () => { poly([[-14, -9], [-11, 5], [2, 7], [16, 3], [10, -3], [-2, -4]], '#d8c39a'); }); if (o > 0.6) { limb([[218, 172], [217, 180]], '#ffd977', 2.4); glow(217, 184, 22, 0.5, '255,220,130'); } });
    },
    court: (o) => courtSet(o), courtB: (o) => courtSet(o),
    /** 夜里，雅比的勇士赶路 */
    jabeshNight({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [110, 34, 13], hills: ['#2a3158', '#20264a'], y: 186 }); lens(v, 0.6, () => { box(300, 130, 700, 90, '#3a3a5c'); for (let n = 0; n < 16; n++) box(300 + n * 28, 120, 16, 12, '#3a3a5c'); for (const x of [340, 420, 500]) { glow(x, 144, 26, 0.6); oval(x, 144, 2.4, 4, '#ffd98a'); } });
      lens(v, 1, () => { flat(212, '#2c3350'); const q = s * 8; ['north2', 'man', 'south2', 'north1', 'man2'].forEach((w, n) => { const x = 268 + q - n * 48, y = 252 + (n % 2) * 6; person(w, x, y, { face: 1, lean: 0.24, step: now * 6 + n * 1.3, h1: [20, -66] }); spear(x + 21, y + 4, 118, 0.1); }); for (let n = 0; n < 12; n++) bush(-180 + n * 74, 286 + (n % 2) * 8, 0.8, '#242b46'); });
    },
    /** 柽柳树下，使者对雅比的人说话 */
    jabesh({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 44, 14], hills: ['#a2ac86', '#849468'], y: 198 }); lens(v, 0.8, () => { house(20, 218, 0.9, 0); house(-60, 220, 1, 0); }); lens(v, 1, () => { flat(222, '#b8a872'); tree(300, 230, 1.9, '#8a9f7a', '#6f8560'); for (const [x, k] of [[262, 0.8], [284, 1], [306, 0.75]]) rock(x + 60, 240, k, '#b0a08c', '#8f8070'); [['elder', 250, -1], ['man', 282, -1], ['north2', 222, -1]].forEach(([w, x, f], n) => person(w, x + 8, 250 + (n % 2) * 6, { face: f, breath: br(now, n), nod: 0.12 + 0.12 * (1 - p.say), h1: n === 0 ? [16, -54] : null })); S.staff(242, 252, 88); person('servant', 142, 252, { face: 1, breath: br(now, 5), lean: 0.06 * p.say, h1: [lerp(10, 30, p.say), lerp(-44, -60 - Math.sin(now * 2) * 4, p.say)] }); person('south1', 108, 250, { face: 1, breath: br(now, 6) }); donkey(60, 252, 1.1, now); });
    },
    /** 押尼珥领着伊施波设过约旦河 */
    cross({ s, now, p }) {
      const v = cam(p, now), q = s * 5; sky('dusk', v, now, { sun: [60, 140, 18], hills: ['#8a5668', '#6a4458'], y: 190 }); lens(v, 1, () => { flat(204, '#7f6250'); poly([[-1500, 216], [1900, 210], [1900, 268], [-1500, 274]], '#5a7f94'); waves(-260, 700, 220, 6, now, 'rgba(255,226,190,.45)'); throng(-220, 90 + q, 224, 2, 17, now, { k: 1.2, stick: 1, robe: NORTH, move: 1 }); const wade = (x, y) => { poly([[x - 24, y - 19], [x + 24, y - 19], [x + 40, y + 6], [x - 40, y + 6]], '#5a7f94'); limb([[x - 22, y - 19], [x - 7, y - 22 + Math.sin(now * 8) * 1.4], [x + 9, y - 19], [x + 24, y - 21]], 'rgba(240,240,236,.75)', 2.2); }; const x = 214 + q; person('ishprince', x - 44, 258, { face: 1, lean: 0.12, nod: 0.24, step: now * 4, h1: [30, -52] }); wade(x - 44, 258); person('abner', x + 12, 256, { k: 1.12, face: 1, lean: 0.1, step: now * 4 + 1, h1: [22, -72], h2: [-20, -50] }); spear(x + 37, 262, 132, 0.06); wade(x + 12, 256); poly([[-1500, 276], [1900, 270], [1900, 900], [-1500, 900]], '#6f5446'); for (let n = 0; n < 9; n++) rock(-140 + n * 90, 286, 0.7, '#8a7060', '#6b5548'); });
    },
    /** 玛哈念：王坐着，将军站在他身后 */
    hall({ now, p }) {
      const v = cam(p, now); S.wash(['#2f2a44', '#54466a', '#8f7a86']); lens(v, 0.7, () => { for (let n = -5; n < 11; n++) { box(n * 92 - 30, -60, 24, 290, '#6d5a78'); box(n * 92 - 37, -4, 38, 9, '#8a7392'); } }); lens(v, 1, () => { flat(228, '#5a4860'); poly([[60, 240], [340, 240], [420, 310], [-20, 310]], '#7a3f52'); for (const x of [84, 334]) { box(x - 3, 180, 6, 58, '#b98a4a'); blaze(x, 180, 18, 24, now); } person('abner', 270, 236, { k: 1.18, face: -1, breath: br(now, 1), nod: 0.14, h1: [26, -88] }); box(190, 176, 52, 62, '#6b3a34', 4); box(228, 126, 14, 112, '#7a4438', 4); oval(235, 122, 8, 8, '#e0b060'); box(180, 236, 72, 8, '#5a302c', 2); person('ishbosheth', 212, 240, { k: 0.98, face: -1, sit: 1, seat: 42, lean: 0.1, nod: 0.14, breath: br(now) }); oval(223, 146, 5, 5, '#94603d'); for (const [w, x, f] of [['north1', 110, 1], ['north2', 138, 1]]) person(w, x, 246, { face: f, lean: 0.36, nod: 0.3, breath: br(now, x) }); });
    },
    /** 从高处看：北边一大片，南边一小块 */
    lands({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [120, 30, 15], hills: ['#9a86a0', '#84708c'], y: 104 }); lens(v, 1, () => { S.ridge(118, 16, '#8f8a86', 0.018, 2); flat(116, '#93906f'); S.ridge(152, 10, '#a09a70', 0.02, 3); flat(150, '#a09a70'); S.ridge(206, 9, '#c49a5c', 0.022, 1); flat(206, '#c49a5c'); g.beginPath(); g.moveTo(346, 104); g.bezierCurveTo(372, 128, 322, 152, 352, 184); g.bezierCurveTo(374, 210, 336, 240, 356, 420); g.lineTo(400, 420); g.bezierCurveTo(366, 250, 400, 210, 368, 180); g.bezierCurveTo(342, 150, 384, 128, 349, 104); g.closePath(); g.fillStyle = '#5f93b8'; g.fill();
        for (let n = 0; n < 22; n++) { const x = -190 + ((n * 97) % 620), y = 134 + (n % 4) * 14; if (Math.abs(x - 350) > 34) house(x, y, 0.2 + (n % 4) * 0.03, 1, '#d8c8a4', '#b0a07c'); } for (let n = 0; n < 4; n++) house(150 + n * 26, 236 + (n % 2) * 5, 0.38, 1, '#d8c49a', '#b59a70'); S.banner(420, 168, 44, '#8f6fa8', now); house(406, 170, 0.42, 1, '#c9b4c0', '#a08a9a'); house(438, 172, 0.42, 1, '#c9b4c0', '#a08a9a'); S.banner(200, 236, 48, '#3f7fc0', now); });
    },
    /** 希伯仑的院子，一年又一年：树叶绿了又黄 */
    years({ s, now, p }) {
      const v = cam(p, now), c = (s * 0.55) % 1, mix = (a, b, u) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], u))).join(',')})`, u = 0.5 - 0.5 * Math.cos(c * Math.PI * 2); sky('day', v, now, { sun: [lerp(60, 340, c), 60 - Math.sin(Math.PI * c) * 34, 14], hills: null }); lens(v, 0.85, () => { box(-1500, 130, 3600, 100, '#d3b484'); for (let n = -14; n < 24; n++) box(n * 40, 118, 24, 13, '#d3b484'); box(-1500, 130, 3600, 5, '#ae8d60'); house(40, 220, 1.3, 0); house(390, 220, 1.4, 0); });
      lens(v, 1, () => { flat(218, '#c9ad7c'); tree(290, 236, 1.6, mix([90, 140, 88], [206, 146, 62], u), mix([70, 112, 70], [176, 112, 48], u)); for (let n = 0; n < 9; n++) { const q = ov(now * 0.24 + RN[n]); oval(230 + RN[n + 8] * 130 + Math.sin(now * 2 + n) * 7, 120 + q * 130, 3.6 * u, 1.8 * u, '#d8963e'); } box(166, 226, 40, 26, '#a0764c', 3); person('davidking', 184, 252, { face: 1, sit: 1, seat: 27, breath: br(now), nod: 0.05 }); [['man', 118, 1], ['woman2', 90, 1], ['child', 236, -1]].forEach(([w, x, f], n) => person(w, x, 254, { k: n === 2 ? 0.6 : 0.97, face: f, breath: br(now, n), h1: n === 0 ? [28, -54 - Math.sin(now * 2) * 3] : null })); });
    },
    pool: poolSet(0), poolNight: poolSet(1),
    /** 地上二十四把剑 */
    swords({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [310, 30, 14], hills: ['#9aa88a', '#7f9070'], y: 158 }); lens(v, 1, () => { flat(178, '#c2ab7a'); oval(200, 192, 150, 11, '#3f86a0'); for (let n = 0; n < 24; n++) { const r = n % 2, x = 60 + (n >> 1) * 25 + r * 7, y = 222 + r * 22 + RN[n] * 8, t = 1.57 + (RN[n + 40] - 0.5) * 1.3 + (r ? Math.PI : 0); sword(x, y, 0.62, t); } const u = ramp(s, 0, 5); for (let n = 0; n < 10; n++) oval(20 + n * 40 + Math.sin(now * 0.5 + n) * 8, 226 + (n % 3) * 13 - u * 14, 44, 12, `rgba(230,208,164,${0.5 * (1 - u) + 0.08})`); });
    },
    /** 打败了，转身就跑 */
    rout({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 30, 15], hills: ['#b0a986', '#97906c'], y: 196 }); lens(v, 0.8, () => { throng(40 + s * 24, 620, 208, 3, 16, now, { k: 1, robe: NORTH, move: 1, lean: 2.5 }); throng(-420 + s * 24, -10 + s * 24, 208, 3, 15, now, { k: 1, robe: SOUTH, move: 1, stick: 1, lean: 2.5 }); }); lens(v, 1, () => { flat(228, '#c4ab78'); S.dust(232, now * 5, 0.3, '232,212,168'); const x = s * 5; [['north1', 300, 4], ['north2', 352, 2]].forEach(([w, u, q], n) => person(w, u + x, 254 + n * 6, { face: 1, lean: 0.32, step: now * 9 + q, h1: [22, -72], h2: [-18, -60] })); person('abner', 246 + x, 256, { k: 1.06, lean: 0.24, step: now * 9, h1: [18, -66], h2: [-18, -56] }); [['joab', 96, 0], ['abishai', 52, 2], ['south1', 8, 4]].forEach(([w, u, q], n) => { person(w, u + x, 252 + n * 6, { face: 1, lean: 0.28, step: now * 9 + q, h1: [22, -100], h2: [-16, -58] }); sword(u + x + 23, 252 + n * 6 - 103, 0.9, 0.5); }); put(200, 288, 1, () => { oval(0, 0, 26, 7, '#96602f'); oval(0, -2, 20, 4.6, '#b07a42'); }); });
    },
    /** 亚撒黑追押尼珥：两个人原地跑，地往后走 */
    chase({ now, p }) {
      const v = cam(p, now), run = now * 150, wrap = (o, w, f) => ((((o - run * f) % w) + w) % w) - w / 2 + 200; sky('noon', v, now, { sun: [310, 34, 15], hills: null }); lens(v, 0.28, () => S.ridge(184, 30, '#b0a986', 0.011, 1)); lens(v, 0.45, () => { for (let n = 0; n < 9; n++) { const x = wrap(n * 130, 1170, 0.16); oval(x, 204, 100, 22, '#97906c'); } flat(200, '#97906c'); });
      lens(v, 1, () => { flat(214, '#c4a872'); poly([[-1500, 238], [1900, 238], [1900, 266], [-1500, 266]], '#d8bf8c'); for (let n = 0; n < 9; n++) bush(wrap(n * 122 + RN[n] * 50, 1098, 0.8), 224, 0.7 + RN[n] * 0.4, '#8a9458'); const sd = p.side; if (sd > 0.03) for (let n = 0; n < 5; n++) { const far = n % 2; person(n % 2 ? 'north1' : 'north2', lerp(-260, 330, ov(now * 0.24 + n * 0.21)) + 40, far ? 232 : 284, { k: far ? 0.82 : 1.12, face: 1, lean: 0.3, step: now * 10 + n * 2, h1: [22, -70], h2: [-18, -58] }); }
        const ax = 268, bx = ax - p.gap; person('asahel', bx, 256, { k: 0.98, face: 1, lean: 0.34, nod: -0.28, step: now * 12, h1: [18 + Math.sin(now * 12) * 12, -58], h2: [-6 - Math.sin(now * 12) * 12, -54] }); limb([[ax - 34, 188], [ax + 62, 166]], '#8a5a34', 3.2); poly([[ax + 61, 162], [ax + 78, 162], [ax + 62, 170]], '#dfe3e2'); twist('abner', ax, 256, 1.06, now * 10, p.look, { h1: [24, -74], h2: [-14, -56], b1: [16, -78], b2: [-22, -74] }); if (p.look < 0.5) { limb([[ax + 6, 179], [ax + 44, 170]], '#8a5a34', 3.2); }
        for (const x of [bx, ax]) for (let n = 0; n < 4; n++) { const u = ov(now * 1.6 + n / 4); oval(x - 14 - u * 44, 257 - u * 9, 4 + u * 9, 2 + u * 5, `rgba(236,214,170,${0.7 * (1 - u)})`); } for (let n = 0; n < 9; n++) { const x = wrap(n * 100 + RN[n + 30] * 40, 900, 1.15); limb([[x, 288 + (n % 3) * 9], [x + 16, 287 + (n % 3) * 9]], '#a68c58', 3.4); } });
    },
    /** 尘土里落下一把剑 */
    drop({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [90, 120, 17], hills: ['#a0785e', '#84604c'], y: 186 }); lens(v, 1, () => { flat(206, '#b08c60'); poly([[-1500, 226], [1900, 226], [1900, 268], [-1500, 268]], '#c6a274'); const u = ramp(s, 0.3, 1.4); sword(lerp(188, 176, u), lerp(170, 250, u), 1.5, lerp(0.4, 1.66, u)); for (let n = 0; n < 11; n++) { const q = cl((s - 0.8) / 4), t = n * 0.6; oval(200 + Math.cos(t) * (20 + q * 70), 250 - Math.abs(Math.sin(t)) * (8 + q * 26), 16 + q * 26, 8 + q * 14, `rgba(236,208,160,${0.55 * (1 - q) * cl((s - 0.7) * 4)})`); } bush(330, 236, 1, '#8a8450'); });
    },
    /** 跑到这里的人都站住了 */
    stood({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [90, 120, 17], hills: ['#a0785e', '#84604c'], y: 194 }); lens(v, 1, () => { flat(214, '#a88058'); poly([[-1500, 236], [1900, 236], [1900, 290], [-1500, 290]], '#bf9a6c'); throng(-240, 640, 216, 2, 19, now, { k: 1.2, robe: SOUTH, stick: 1 }); oval(200, 262, 46, 8, 'rgba(70,40,30,.35)'); spear(200, 262, 104, 0.05); sword(222, 266, 0.8, 1.7); [['south1', 58, 1, 248], ['man', 92, 1, 256], ['south2', 130, 1, 248], ['south2', 272, -1, 248], ['south1', 308, -1, 256], ['band', 342, -1, 248]].forEach(([w, x, f, y], n) => person(w === 'band' ? 'brother2' : w, x, y, { k: 0.98, face: f, nod: 0.46, lean: 0.08, breath: br(now, n) * 2, h1: n % 2 ? [13, -46] : null, h2: n % 2 ? [10, -44] : null })); });
    },
    /** 约押和亚比筛没有停，跑过去 */
    pass({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [310, 140, 18], hills: ['#a0785e', '#84604c'], y: 194 }); lens(v, 0.8, () => throng(-300, 120, 214, 2, 15, now, { k: 0.9, robe: SOUTH })); lens(v, 1, () => { flat(218, '#a88058'); poly([[-1500, 236], [1900, 236], [1900, 272], [-1500, 272]], '#bf9a6c'); const x = s * 14; person('abishai', 146 + x, 250, { face: 1, lean: 0.32, step: now * 9 + 1, h1: [24, -66], h2: [-18, -56] }); person('joab', 200 + x, 258, { k: 1.05, face: 1, lean: 0.34, nod: 0.02, step: now * 9, h1: [22, -62], h2: [-18, -58] }); sword(200 + x + 24, 258 - 66, 0.9, 1.3); S.dust(262, now * 5, 0.22, '236,208,160'); });
    },
    /** 山顶上一队人，山下的人抬头看 */
    hill({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [66, 176, 20], hills: ['#8a5060', '#6a3c4e'], y: 206 });
      lens(v, 1, () => { flat(236, '#7a5248'); poly([[60, 300], [150, 232], [214, 170], [250, 140], [284, 128], [430, 126], [500, 150], [620, 230], [760, 320]], '#5c3a44'); poly([[284, 128], [430, 126], [500, 150], [620, 230], [760, 320], [420, 320], [380, 200]], '#4c2f3a'); throng(262, 470, 130, 2, 11, now, { k: 0.9, robe: NORTH, stick: 1, step: 6 }); const c = p.call; person('abner', 292, 138, { k: 0.56, face: -1, breath: br(now), nod: 0.18, h1: [lerp(10, 18, c), lerp(-44, -90, c)], h2: [lerp(-5, 26, c), lerp(-40, -72, c)] }); person('north1', 318, 138, { k: 0.52, face: -1, breath: br(now, 1) });
        throng(-240, 36, 250, 3, 14, now, { k: 1.15, robe: SOUTH, stick: 1 }); person('abishai', 66, 262, { face: 1, nod: -0.2, breath: br(now, 2) * 3, h1: [14, -48] }); const h = p.horn; person('joab', 116, 262, { k: 1.04, face: 1, nod: lerp(-0.24, -0.12, h), breath: br(now) * 3, h1: h > 0.02 ? [lerp(10, 26, h), lerp(-44, -89, h)] : [12, -44], h2: h > 0.5 ? [22, -84] : null }); if (h > 0.4) horn(116 + 13, 262 - 92, 0.72, 1); else horn(112, 218, 0.5, 1); });
    },
    /** 号声过处，一群一群人站住 */
    valley({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [80, 128, 18], hills: ['#8a5060', '#6a3c4e'], y: 170 }); lens(v, 1, () => { const L3 = [['#7a4c50', 196, 0.7, 0], ['#6a4048', 226, 0.95, 1], ['#57343e', 262, 1.25, 2]]; L3.forEach(([c, y, k, o]) => { poly([[-1500, 900], [-1500, y - 14], ...Array.from({ length: 30 }, (_, n) => [-420 + n * 44, y - 8 * Math.sin(n * 0.5 + o * 2)]), [1900, y - 14], [1900, 900]], c); const still = s > 1.4 + o * 1.4; throng(-260 + (still ? 0 : 0), 660, y + 2, 1, 22 - o, now, { k: k * 1.1, robe: o === 1 ? NORTH : SOUTH, move: still ? 0 : 1, stick: 1, o: o * 31, lean: still ? 0 : 2 }); }); for (let n = 0; n < 12; n++) { const u = ov(now * 0.16 + n / 12); oval(-60 + u * 560, 130 + Math.sin(u * 6 + n) * 20, 15, 1.4, `rgba(255,232,190,${0.5 * Math.sin(Math.PI * u)})`); } });
    },
    /** 夜里过约旦河 */
    ford({ s, now, p }) {
      const v = cam(p, now), q = s * 7; sky('night', v, now, { sun: [310, 34, 12], hills: ['#2a3158', '#20264a'], y: 186 }); lens(v, 1, () => { flat(200, '#2a3448'); poly([[-1500, 212], [1900, 206], [1900, 270], [-1500, 274]], '#2f4a74'); waves(-260, 700, 218, 6, now, 'rgba(190,210,240,.4)'); throng(-250 + q, 150 + q, 222, 2, 20, now, { k: 1.15, robe: ['#4a3f58', '#54485a', '#443c54'], move: 1, stick: 1 }); [['abner', 0, 1.06], ['north1', 52, 0.97], ['north2', 98, 0.97]].forEach(([w, o, k], n) => { const x = 226 + q - o; person(w, x, 258, { k, face: 1, lean: 0.22, nod: 0.24, step: now * 4 + n * 1.4, h1: [18, -56] }); if (n) spear(x + 20, 262, 112, 0.14); poly([[x - 26, 238], [x + 26, 238], [x + 40, 264], [x - 40, 264]], '#2f4a74'); limb([[x - 24, 238], [x - 8, 235 + Math.sin(now * 8) * 1.4], [x + 10, 238], [x + 26, 236]], 'rgba(235,240,246,.75)', 2.2); }); poly([[-1500, 276], [1900, 270], [1900, 900], [-1500, 900]], '#222c40'); for (let n = 0; n < 9; n++) rock(-120 + n * 84, 286 + (n % 2) * 6, 0.6 + RN[n] * 0.4, '#46506a', '#343d56'); });
    },
    /** 约押沿着队伍走，一个一个数 */
    count({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#2a3158', '#20264a'], y: 200 }); lens(v, 1, () => { flat(220, '#48425a'); glow(60, 220, 170, 0.35, '255,170,90'); glow(330, 220, 170, 0.35, '255,170,90'); ['south1', 'man', 'south2', null, 'brother2', 'south1', null, 'south2', 'man'].forEach((w, n) => { const x = 10 + n * 44; if (w) person(w, x, 238, { k: 0.96, face: 1, breath: br(now, n), nod: 0.1 }); else spear(x, 240, 96, 0.03); }); const x = lerp(96, 236, ramp(s, 0, 5)); person('joab', x, 258, { k: 1.06, face: 1, step: s < 5 ? now * 4 : null, breath: br(now), h1: [26, -64 + Math.sin(now * 3) * 4] }); limb([[x + 27, 190], [x + 34, 158]], '#8a5a34', 3); blaze(x + 34, 160, 9, 15, now); });
    },
    /** 一排一排没有人拿的盾牌 */
    shields({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [300, 40, 13], hills: ['#2a3158', '#20264a'], y: 176 }); lens(v, 1, () => { flat(196, '#3c3c58'); for (let r = 0; r < 4; r++) for (let n = 0; n < 34; n++) { const k = 0.3 + r * 0.17, x = -330 + n * (28 + r * 9) + (r % 2) * 14, y = 208 + r * r * 5 + r * 11; if (x > 560 + r * 60) continue; oval(x + 2 * k, y + 3 * k, 25 * k, 14 * k, 'rgba(10,10,30,.4)'); oval(x, y, 24 * k, 13 * k, r % 2 ? '#7a5a5a' : '#8a6a4e'); oval(x, y - 1 * k, 18 * k, 9 * k, r % 2 ? '#947070' : '#a8845e'); oval(x, y - 1 * k, 5 * k, 3 * k, '#d8b878'); } });
    },
    /** 四个人抬着他走夜路 */
    carry({ s, now, p }) {
      const v = cam(p, now), q = s * 7; sky('night', v, now, { sun: [90, 36, 12], hills: ['#2a3158', '#20264a'], y: 194 }); lens(v, 0.7, () => { for (let n = 0; n < 5; n++) house(330 + n * 44, 208, 0.6, n % 2, '#5a5670', '#484460'); }); lens(v, 1, () => { flat(214, '#3a3c56'); poly([[-1500, 238], [1900, 234], [1900, 270], [-1500, 274]], '#4c4c66'); const x = 190 + q, b = Math.abs(Math.sin(now * 3)) * 1.4; [[-62, 'south1'], [58, 'man']].forEach(([o, w], n) => person(w, x + o, 246, { k: 0.96, face: 1, nod: 0.2, step: now * 3 + n, h1: [4, -84] })); limb([[x - 96, 170 - b], [x + 98, 170 - b]], '#7a5236', 5); poly([[x - 66, 168 - b], [x - 60, 156 - b], [x - 40, 150 - b], [x + 20, 153 - b], [x + 44, 148 - b], [x + 60, 158 - b], [x + 64, 168 - b]], '#4f8f7a'); poly([[x - 66, 168 - b], [x + 64, 168 - b], [x + 58, 182 - b], [x - 60, 182 - b]], '#3a6f5e'); limb([[x - 10, 151 - b], [x - 13, 182 - b]], '#d8483a', 5); limb([[x - 98, 176 - b], [x + 100, 176 - b]], '#8a6042', 5); [[-78, 'south2'], [76, 'brother2']].forEach(([o, w], n) => person(w, x + o, 256, { face: 1, nod: 0.2, step: now * 3 + n + 2, h1: [6, -82] })); person('joab', x + 128, 256, { k: 1.05, face: 1, nod: 0.36, step: now * 3 }); person('abishai', x - 118, 254, { face: 1, nod: 0.34, step: now * 3 + 1, h1: [22, -62] }); limb([[x - 97, 192], [x - 90, 160]], '#8a5a34', 3); blaze(x - 90, 162, 9, 15, now); });
    },
    /** 坟墓门口：哥哥手里那条腰带 */
    tomb({ now, p }) {
      const v = cam(p, now), u = p.belt; sky('night', v, now, { sun: [90, 34, 12], hills: ['#2a3158', '#20264a'], y: 196 }); lens(v, 1, () => { flat(222, '#46445e'); poly([[214, 236], [226, 150], [262, 108], [330, 92], [420, 100], [520, 160], [560, 236]], '#5f5a70'); poly([[330, 92], [420, 100], [520, 160], [560, 236], [440, 236]], '#4c485e'); g.beginPath(); g.moveTo(282, 236); g.lineTo(282, 186); g.quadraticCurveTo(312, 158, 342, 186); g.lineTo(342, 236); g.closePath(); g.fillStyle = '#191626'; g.fill(); oval(366, 204, 33, 34, '#7d7688'); oval(362, 204, 30, 32, '#948c9c'); glow(120, 210, 130, 0.45, '255,180,100'); person('abishai', 96, 250, { face: 1, nod: 0.4, breath: br(now, 1), h1: [20, -62] }); limb([[117, 188], [122, 156]], '#8a5a34', 3); blaze(122, 158, 9, 15, now); person('joab', 186, 256, { k: 1.05, face: 1, nod: 0.44, lean: 0.06, breath: br(now), h1: [lerp(10, 25, u), lerp(-44, -58, u)], h2: [lerp(-5, 21, u), lerp(-40, -56, u)] }); belt(186 + lerp(10, 26, u) * 1.05, 256 - lerp(43, 57, u) * 1.05, 0.95, now); });
    },
    /** 天亮，走近希伯仑 */
    home: (o) => homeSet(o), homeDawn: (o) => homeSet(o),
  };
  function homeSet({ s, now, p, B }) {
      const v = cam(p, now), late = B.set === 'homeDawn', q = late ? 0 : s * 3; sky(late ? 'dawn' : 'night', v, now, { sun: late ? [300, 140, 16] : [80, 34, 12], hills: late ? ['#a87a7a', '#8a6464'] : ['#2a3158', '#20264a'], y: 196 }); lens(v, 0.75, () => { gate(late ? 262 : 380, 212, late ? 0.62 : 0.5, late ? {} : { c: '#5c5872', d: '#4a465e', e: '#403c54', hole: '#2a2638', lit: 1 }); }); lens(v, 1, () => { flat(216, late ? '#b38e76' : '#3a3c56'); poly([[-1500, 240], [300, 222], [330, 222], [240, 420], [-1500, 420]], late ? '#cfaa8c' : '#4c4c66'); throng(-300, 60, 232, 2, 20, now, { k: 1.2, robe: late ? SOUTH : ['#3f4664', '#4a4a64', '#3a4260'], move: 1 }); person('abishai', 116 + q, 252, { face: 1, nod: 0.24, step: now * 3.6 + 1 }); person('joab', 172 + q, 258, { k: 1.05, face: 1, nod: 0.2, step: late ? null : now * 3.6, breath: br(now), h1: [16, -48] }); belt(172 + q + 17, 258 - 48, 1, now); });
  }
  /** 希伯仑的院子：刚作王的大卫 */
  function courtSet({ now, p, B }) {
    const v = cam(p, now), nw = B.set === 'courtB'; sky('noon', v, now, { sun: [300, 34, 14], hills: null }); lens(v, 0.8, () => gate(330, 214, 0.9)); lens(v, 1, () => { flat(212, '#cbb07e'); throng(-300, 90, 218, 2, 15, now, { k: 1.1 }); throng(300, 660, 218, 2, 15, now, { k: 1.1, o: 5 }); poly([[120, 244], [280, 244], [320, 268], [80, 268]], '#3f6f9f'); limb([[80, 268], [320, 268]], '#f0b451', 2.4); box(194, 214, 44, 40, '#a0764c', 3); box(232, 172, 10, 82, '#8a5f3c', 3); person('davidking', 214, 256, { face: -1, sit: 1, seat: 38, breath: br(now), nod: nw ? 0.12 : 0, h1: nw ? [22, -52] : null }); if (nw) person('servant', 138, 258, { face: 1, lean: 0.2, nod: 0.1, breath: br(now, 2), h1: [28, -54 - Math.sin(now * 2) * 3] }); [['south1', 286, -1], ['elder', 316, -1], ['man', nw ? 84 : 118, 1]].forEach(([w, x, f], n) => person(w, x, 252 + n * 3, { k: 0.98, face: f, breath: br(now, n + 3) })); });
  }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
