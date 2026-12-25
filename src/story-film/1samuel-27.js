// 《撒母耳记上》第 27 章，「讲成故事」的写法：大卫怕死在扫罗手里，带六百家人投奔从前的敌人；得到一座城，也开始天天说假话。
// 西在画面左边（去非利士），东在右边（犹大的山）。镜头：p 里的 cx、cy、z。人物长相在 bible-stage.js 的 FOLK，亚吉和非利士兵写在这里。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { feathered } from './shiloh-stage.js';
import { RN } from './people.js';

/** 扫罗比别人高一头：身量统一是常人的 1.2 倍；手和座位留在原来的地方，拿着的矛才对得上。远景里另给 big */
const tall = (S) => { const { person } = S; S.person = (who, x, y, { big, ...o } = {}) => { const k = o.k ?? 1, K = big ?? (k >= 1 && k < 1.2 ? 1.2 : k); if (!/^saul/.test(who) || K === k) return person(who, x, y, o); const r = k / K, q = (h) => h && [h[0] * r, h[1] * r]; person(who, x, y, { ...o, k: K, h1: q(o.h1), h2: q(o.h2), seat: (o.seat ?? 14) * r }); }; return S; };

const MORE = {
  achish: { ...FOLK.man, skin: '#a0653f', hair: '#3a2a22', beard: '#3a2a22', top: '#2f7a74', cloth: '#2f7a74', shade: '#225c58', sash: '#e0a040', edge: '#f4cf7d', crown: 1 },
  phil: { ...FOLK.soldier, cloth: '#5f7590', top: '#5f7590', shade: '#495c74', sash: '#d9b060', turban: '#c9954a' },
  ahinoam: { ...FOLK.woman, cloth: '#b8703f', top: '#b8703f', shade: '#91552d', wrap: '#ecc79a', band: '#b8703f' },
};
const START = {
  ridge: { cx: 200, cy: 110, z: 1.25, dx: 285 },
  plain: { cx: 200, cy: 150, z: 1.1, dx: 90, sx: 420 },
  fire: { cx: 210, cy: 140, z: 1.5, nod: 0.1, emb: 1 },
  west: { cx: 230, cy: 150, z: 1.4, glow: 0 },
  giant: { cx: 200, cy: 130, z: 1.2, sw: 0 },
  march: { cx: 260, cy: 120, z: 1.1, x: 420 },
  gate: { cx: 260, cy: 140, z: 1.1, x: 430, open: 0, in: 0 },
  mad: { cx: 180, cy: 150, z: 1.2, nod: 0 },
  gateIn: { cx: 190, cy: 160, z: 1.3, x: 330, open: 1, in: 0 },
  hall: { cx: 200, cy: 140, z: 1, hang: 0 },
  loft: { cx: 200, cy: 140, z: 1.1 },
  street: { cx: 160, cy: 140, z: 1, x: 40 },
  court: { cx: 200, cy: 130, z: 0.95, x: 300, bow: 0, nod: 0 },
  courtLate: { cx: 200, cy: 140, z: 1, x: 900, bow: 0, nod: 0 },
  town: { cx: 220, cy: 130, z: 0.8, x: 470, shut: 0 },
  townOut: { cx: 120, cy: 130, z: 0.95, x: 200, shut: 0 },
  townNight: { cx: 200, cy: 140, z: 0.9, x: 900, shut: 0 },
  lane: { cx: 200, cy: 140, z: 0.95, run: 0 },
  wall: { cx: 190, cy: 150, z: 1.6, nod: 0 },
  tents: { cx: 220, cy: 130, z: 0.9 },
  dune: { cx: 200, cy: 140, z: 0.95, up: 0 },
  after: { cx: 200, cy: 140, z: 1.1, sand: 0 },
  afterLate: { cx: 180, cy: 130, z: 0.8, sand: 1 },
  herd: { cx: 260, cy: 140, z: 0.85, x: 40 },
  yard: { cx: 200, cy: 140, z: 0.95, ax: 60, touch: 0, talk: 0, nod: 0 },
  negev: { cx: 200, cy: 140, z: 0.9 },
  loop: { cx: 200, cy: 120, z: 0.8, k: 0 },
  forge: { cx: 200, cy: 150, z: 1.1 },
  between: { cx: 200, cy: 130, z: 1.5, nod: 0 },
  truth: { cx: 200, cy: 140, z: 1.1 },
};
const weave = (rows) => { const last = {}, seen = {}; let prev, id; return rows.map(([at, set, dur, q]) => { if (set !== prev) { seen[set] = (seen[set] ?? 0) + 1; id = seen[set] > 1 ? `${set}~${seen[set]}` : set; if (last[set]) START[id] = Object.fromEntries(Object.keys(START[set]).map((k) => [k, last[set][k]])); } prev = set; last[set] = { ...(last[set] ?? START[set]), ...q }; return { at, set: id, dur, p: last[set] }; }); };
export const BEATS = weave([
  ['扫罗王隔着山喊过', 'ridge', 8, { dx: 330, cx: 215, cy: 120, z: 0.95 }],
  ['大卫坐在快要灭的火边', 'fire', 7, { cx: 200, cy: 150, z: 1.05 }],
  ['他没有说出口，只在心里转', 'fire', 6, { cx: 172, cy: 184, z: 2.3, nod: 0.3 }],
  ['火堆后面睡着六百个人', 'fire', 7, { cx: 330, cy: 170, z: 1.35, nod: 0.05, look: 1 }],
  ['他往西边看', 'west', 8, { cx: 170, cy: 130, z: 0.9 }],
  ['扫罗不会追到那里去', 'west', 7, { cx: 60, cy: 150, z: 1.9, glow: 1 }],
  ['从前有个非利士的巨人', 'giant', 7, { cx: 196, cy: 118, z: 0.95, sw: 1 }],
  ['六百个人跟着他往山下走', 'march', 8, { x: 190, cx: 215, cy: 140, z: 0.95 }],
  ['守门的人看见路上来了', 'gate', 8, { x: 330, cx: 220, cy: 130, z: 0.8 }],
  ['走在最前面的那个人', 'gate', 6, { x: 226, cx: 168, cy: 150, z: 1.55 }],
  ['上一次他一个人逃到这里', 'mad', 7, { cx: 200, cy: 172, z: 1.8, nod: 0.3 }],
  ['他不知道门会不会开', 'gate', 6, { x: 220, cx: 214, cy: 166, z: 2 }],
  ['门开了。迦特王亚吉', 'gate', 7, { open: 1, cx: 150, cy: 146, z: 1.15 }],
  ['大卫的两个妻子也来了', 'gateIn', 8, { x: 175, cx: 212, cy: 170, z: 1.55 }],
  ['有人告诉扫罗', 'hall', 6, { cx: 220, cy: 150, z: 1.3 }],
  ['靠回墙上', 'hall', 6, { hang: 1, cx: 150, cy: 150, z: 1.75 }],
  ['大卫躺在屋顶下面', 'loft', 8, { cx: 196, cy: 172, z: 1.6 }],
  ['他走到哪里，都有非利士人', 'street', 7, { x: 235, cx: 210, cy: 146, z: 1.15 }],
  ['他去见亚吉，低着头说话', 'court', 7, { x: 252, bow: 1, cx: 190, cy: 140, z: 1.05 }],
  ['你的仆人何必和你一起', 'court', 6, { cx: 240, cy: 166, z: 2.1 }],
  ['亚吉看着他。打倒过', 'court', 6, { cx: 126, cy: 140, z: 2.1, nod: 0.12 }],
  ['亚吉就把洗革拉给了他', 'town', 8, { x: 268, cx: 232, cy: 146, z: 1.1 }],
  ['孩子们在巷子里跑来跑去', 'lane', 8, { run: 1, cx: 200, cy: 150, z: 1.2 }],
  ['站在城墙上往东看', 'wall', 7, { cx: 236, cy: 130, z: 0.95 }],
  ['他在非利士人的地方住了', 'wall', 9, { cx: 206, cy: 158, z: 1.9, pass: 1 }],
  ['大卫常常带着他的人出城', 'townOut', 7, { x: 20, cx: 90, cy: 140, z: 0.95 }],
  ['南边的旷野里住着', 'tents', 8, { cx: 200, cy: 146, z: 1.2 }],
  ['大卫的人在沙丘后面停住了', 'dune', 7, { up: 1, cx: 190, cy: 154, z: 1.35 }],
  ['大卫攻击了那地方', 'after', 6, { cx: 200, cy: 130, z: 0.8, red: 1 }],
  ['风把沙吹过来', 'after', 7, { cx: 214, cy: 214, z: 2.1, sand: 1 }],
  ['他们赶着羊、牛、驴和骆驼', 'herd', 8, { x: 110, cx: 200, cy: 146, z: 0.9 }],
  ['大卫走在最前面，一路没有说话', 'herd', 6, { x: 170, cx: 340, cy: 170, z: 1.9 }],
  ['伸手摸了摸骆驼背上的衣服', 'yard', 7, { ax: 174, touch: 1, cx: 214, cy: 150, z: 1.1 }],
  ['「你们今天侵袭了哪里？」他问', 'yard', 5, { touch: 0, talk: 1, cx: 186, cy: 160, z: 1.9 }],
  ['大卫停了一下', 'yard', 4, { talk: 0, cx: 318, cy: 164, z: 2.5, nod: 0.12 }],
  ['耶拉篾人的南地，和基尼人的南地', 'negev', 8, { cx: 210, cy: 150, z: 1.1 }],
  ['亚吉没有再问', 'yard', 6, { talk: 0, cx: 226, cy: 140, z: 0.95, nod: 0 }],
  ['他一个活口也没有留', 'afterLate', 7, { cx: 236, cy: 190, z: 1.7 }],
  ['后来他又去了许多次', 'loop', 9, { k: 1, cx: 200, cy: 130, z: 0.95 }],
  ['他就永远作我的仆人了', 'courtLate', 7, { cx: 124, cy: 140, z: 1.9, nod: 0.1 }],
  ['叫人把城门关好', 'townNight', 7, { shut: 1, cx: 200, cy: 160, z: 1.35 }],
  ['非利士人在打矛头', 'forge', 7, { cx: 210, cy: 164, z: 1.45 }],
  ['大卫要站在哪一边', 'between', 9, { cx: 200, cy: 146, z: 0.95 }],
]);

const base = (K) => {
  const { g } = K, S = tall(feathered(bibleStage(K, MORE), ['phil'])), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, soldier, cam, flat, sky, tent, sheep, camel, donkey, well, jar, rock, bush, palm, house, ridge, dust, staff } = S;
  const breath = (now, o = 0) => Math.sin(now * 1.2 + o) * 0.5;
  const dim = (a, c = '12,12,40') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -1000, 4000, 2600); } };
  const pebbles = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 44; n++) oval(-700 + RN[n] * 1800, y + RN[n + 50] * 70, 8, 1.6, c); };
  /** 歌利亚的铜盔，和第 17 章同一顶：参数照他身上的 k、nod、lean */
  const helm = (x, y, k, nod = 0, lean = 0) => { const q = lean * 0.55 + nod, hx = Math.sin(lean) * 35 + Math.sin(q) * 15, hy = -47 - Math.cos(lean) * 35 - Math.cos(q) * 15; put(x, y, k, () => put(hx, hy, 1, () => { g.beginPath(); g.moveTo(-12, 1); g.quadraticCurveTo(-13, -15, 1, -15.5); g.quadraticCurveTo(11, -14, 11.4, -6.4); g.lineTo(-3, -5); g.lineTo(-5, 9); g.lineTo(-12, 9); g.closePath(); g.fillStyle = '#c8923f'; g.fill(); limb([[-4, -5], [11, -6.6]], '#f3cf7e', 2); limb([[-13, -9], [-9, -18], [2, -20.5], [9, -16]], '#8c2f2f', 4.6); }, q), 0, -1); };
  const spear = (x, y, h = 112, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a5a34', 3); poly([[-4.5, -h], [0, -h - 17], [4.5, -h]], '#dfe6ea'); limb([[-3, -h + 1], [3, -h + 1]], '#e0b060', 3); }, rot);
  /** 扫罗的矛：杆子中间有一段金色，每一章都一样 */
  const kspear = (x, y, h = 112, rot = 0) => { spear(x, y, h, rot); put(x, y, 1, () => limb([[0, -h * 0.4], [0, -h * 0.52]], '#c9a04a', 4.2), rot); };
  /** 睡在地上的人：一条毯子、一颗头 */
  const sleeper = (x, y, k, c, now, f = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-34, 0); g.quadraticCurveTo(-28, -15 - Math.sin(now * 0.9 + x) * 0.8, -4, -15); g.quadraticCurveTo(26, -13, 40, 0); g.closePath(); g.fillStyle = c; g.fill(); oval(-41, -6, 7, 7, '#2a1c1a'); oval(-42, -5, 5.6, 6, '#a56b45'); limb([[-14, -13], [-10, -1]], 'rgba(255,240,210,.25)', 3); }, 0, f);
  const cow = (x, y, k, now, c = '#8a5a3c') => put(x, y, k, () => { for (const [i, u] of [-20, 15, -14, 21].entries()) { const q = Math.sin(now * 5 + (i % 2 ? Math.PI : 0)) * 6; limb([[u, -26], [u + q, -1]], i < 2 ? '#6d452c' : c, 6); } oval(0, -35, 29, 14, c); limb([[24, -42], [38, -44]], c, 13); oval(43, -42, 8, 6.4, c); limb([[33, -51], [38, -60], [44, -61]], '#efe4cc', 3); limb([[-28, -40], [-33, -18]], '#6d452c', 2.4); });
  /** 一座石头城墙，从 x0 到 x1，墙头在 y - h，上面有垛子 */
  const rampart = (x0, x1, y, h, c = '#c9a87a', d = '#a88860') => { box(x0, y - h, x1 - x0, h + 4, c); for (let x = x0; x < x1 - 8; x += 26) box(x, y - h - 12, 16, 13, c); limb([[x0, y - h + 7], [x1, y - h + 7]], d, 3); for (let r = 0; r * 17 < h - 20; r++) for (let x = x0 + 12 + (r % 2) * 20; x < x1 - 20; x += 44) box(x, y - h + 18 + r * 17, 22, 2.4, 'rgba(90,64,40,.22)', 1); };
  /** 城门：洞在 (x, y) 中间底下，宽 w 高 h；open 0 关 1 开 */
  const portal = (x, y, w, h, open, inside = '#f0c98a') => { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h + w / 2); g.arc(x, y - h + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w / 2, y); g.closePath(); g.fillStyle = inside; g.fill(); g.save(); g.clip(); const q = (w / 2) * (1 - open * 0.84); for (const f of [-1, 1]) { const e = x + (f * w) / 2; poly([[e, y - h], [e - f * q, y - h], [e - f * q, y], [e, y]], '#6b4530'); for (let n = 1; n < 5; n++) limb([[e, y - (n * h) / 5], [e - f * q, y - (n * h) / 5]], '#4f3222', 3); limb([[e - f * (q - 2), y - h], [e - f * (q - 2), y]], '#4f3222', 2); } g.restore(); g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h + w / 2); g.arc(x, y - h + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w / 2, y); g.strokeStyle = '#8f6f4c'; g.lineWidth = 6; g.stroke(); };
  /** 一队人往左走（f = 1 往右），领头的在 x，后面 n 个小一点的 */
  const COL = ['joab', 'man', 'woman2', 'man2', 'woman', 'servant', 'brother', 'child', 'brother2', 'woman2', 'man'];
  const file = (x, y, k, now, { f = -1, n = 9, gap = 36, go = 1, men = 0, load = 1 } = {}) => { for (let i = n; i > 0; i--) { const u = x - f * i * gap - f * 14, who = men ? ['joab', 'man', 'brother', 'man2', 'brother2', 'servant'][i % 6] : COL[i % COL.length], kk = who === 'child' ? k * 0.6 : k * 0.96; if (load && i % 4 === 3) donkey(u, y - 1, k * 1.1, now, { face: f, load: 1, go }); else { person(who, u, y + (i % 2) * 3, { k: kk, face: f, step: go ? now * 5 + i * 1.3 : null, h1: men ? [16, -58] : null, breath: breath(now, i) }); if (men) put(u + f * 16 * k, y + (i % 2) * 3, k, () => spear(0, 0, 100)); } } };
  /** 亚吉的宝座 */
  const throne = (x, y) => { box(x - 62, y - 10, 130, 14, '#7d5a4a', 2); box(x - 50, y - 22, 104, 13, '#93705a', 2); poly([[x - 34, y - 22], [x - 34, y - 128], [x - 24, y - 142], [x - 14, y - 128], [x - 14, y - 22]], '#b5673a'); box(x - 34, y - 58, 48, 36, '#8f4a30', 2); limb([[x - 34, y - 58], [x + 14, y - 58]], '#f0c46a', 4); limb([[x - 34, y - 126], [x - 14, y - 126]], '#f0c46a', 3); };
  /** 石头屋子里面，几根柱子 */
  const chamber = (cs, floor, col, now, lamps = []) => { wash(cs, -60, 240); for (let x = -1480; x < 1900; x += 148) { box(x, -400, 26, 620, col, 0); box(x - 6, 40, 38, 9, 'rgba(255,220,160,.18)', 2); box(x - 6, 208, 38, 14, 'rgba(0,0,0,.18)', 2); } box(-1600, 222, 3600, 900, floor); limb([[-1600, 222], [2000, 222]], 'rgba(255,225,170,.25)', 2); for (const [x, y] of lamps) { limb([[x, 230], [x, y]], '#8a5f3e', 3); oil(x, y, 0.9, now, 1); } };

  function courtSet({ now, p, B }) {
    const v = cam(p, now), late = B.set.startsWith('courtLate');
    lens(v, 1, () => {
      chamber(late ? ['#2a2036', '#4d3a4e', '#6d5058'] : ['#5f7f86', '#a3b0a0', '#dcc79a'], late ? '#5a4148' : '#b08a62', late ? '#4a3648' : '#8fa098', now, late ? [[20, 150], [330, 150]] : []);
      poly([[96, 240], [330, 240], [390, 262], [70, 262]], '#a8483c'); limb([[70, 262], [390, 262]], '#e8b45a', 2.4);
      throne(112, 234); person('achish', 112, 214, { sit: 1, seat: 38, nod: p.nod, lean: 0.06, h1: [28, -58], breath: breath(now) }); limb([[140, 214], [140, 132]], '#d9b060', 3); oval(140, 130, 4.4, 4.4, '#f4cf7d');
      if (!late) { person('phil', 18, 238, { breath: breath(now, 2), h1: [15, -58] }); spear(33, 238, 104); person('phil', 384, 238, { face: -1, breath: breath(now, 4), h1: [15, -58] }); spear(369, 238, 104); }
      if (p.x < 800) { const go = Math.abs(p.x - B.p.x) > 3; person('david', p.x, 246, { face: -1, step: go ? now * 6 : null, lean: 0.24 * p.bow, nod: 0.3 * p.bow, h1: [16 + 4 * p.bow, -56], h2: [12, -52], breath: breath(now, 1) }); }
      if (late) dim(0.12);
    });
  }
  function gateSet({ now, p, B }) {
    const v = cam(p, now), mad = B.set.startsWith('mad'), inn = B.set.startsWith('gateIn'), go = Math.abs(p.x - B.p.x) > 3;
    sky(mad ? 'dusk' : 'day', v, now, { sun: mad ? [310, 150, 14] : [300, 26, 14], hills: mad ? ['#6a4068', '#53365a'] : ['#b7a98a', '#9f8f6c'], y: 196 });
    lens(v, 1, () => {
      flat(226, mad ? '#7d5a50' : '#cbab78'); pebbles(244);
      for (const [x, k] of [[-30, 1.3], [190, 0]]) if (k) house(x - 60, 120, k, 0, mad ? '#8a6a5a' : '#e0c79c', mad ? '#6d5248' : '#c2a67a');
      rampart(-1500, 176, 230, 142, mad ? '#8c6a58' : '#d3b384', mad ? '#6d5046' : '#b1905f'); rampart(26, 62, 230, 178, mad ? '#7d5c4e' : '#c4a273'); rampart(138, 178, 230, 178, mad ? '#7d5c4e' : '#c4a273');
      portal(100, 232, 66, 108, mad ? 0 : p.open, mad ? '#3a2a30' : '#f3d49a');
      if (!mad) { person('phil', 44, 62, { k: 0.62, h1: [22, -66], lean: 0.1 }); person('phil', 158, 62, { k: 0.62, lean: 0.14, h1: [14, -56] }); limb([[24, 62], [64, 62]], '#b1905f', 6); limb([[136, 62], [180, 62]], '#b1905f', 6); box(26, 51, 14, 12, '#c4a273'); box(48, 51, 14, 12, '#c4a273'); box(138, 51, 14, 12, '#c4a273'); box(164, 51, 14, 12, '#c4a273'); }
      if (mad) { // 装疯：一个人在门前乱划，看门的人远远站着
        const t = Math.sin(now * 5); person('phil', 82, 240, { h1: [16, -58], breath: breath(now) }); spear(98, 240, 104); person('david', 206, 244, { face: -1, lean: 0.34 + t * 0.05, nod: p.nod + t * 0.12, h1: [28 + t * 5, -82 + t * 9], h2: [20 - t * 6, -48 - t * 6] }); return;
      }
      if (inn) { person('phil', 46, 240, { h1: [14, -58] }); person('achish', 78, 244, { face: 1, h1: [26, -62], breath: breath(now) }); person('ahinoam', p.x + 6, 246, { face: -1, step: go ? now * 5 : null, h1: [14, -56], h2: [10, -52], breath: breath(now, 1) }); box(p.x - 16, 180, 20, 13, '#8c4a5a', 5); person('abigail', p.x + 66, 248, { face: -1, step: go ? now * 5 + 1 : null, h1: [-14, -54], breath: breath(now, 3) }); limb([[p.x + 80, 194], [p.x + 96, 200]], '#d8c79a', 2); donkey(p.x + 134, 248, 1.15, now, { face: -1, load: 1, go }); file(p.x + 160, 250, 0.95, now, { n: 5, gap: 52, go }); return; }
      if (p.open > 0.2) person('achish', lerp(96, 108, p.open), 240, { face: 1, h1: [27, -64 - Math.sin(now * 1.4) * 2], breath: breath(now) });
      person('phil', 40, 242, { h1: [15, -58] }); spear(56, 242, 104); person('phil', 160, 240, { h1: [15, -58] }); spear(175, 240, 104);
      file(p.x, 252, 0.94, now, { n: 11, gap: 44, go }); person('david', p.x, 252, { face: -1, step: go ? now * 5 : null, breath: breath(now, 2), nod: -0.06 });
    });
  }
  function townSet({ now, p, B }) {
    const v = cam(p, now), night = B.set.startsWith('townNight'), out = B.set.startsWith('townOut'), go = Math.abs(p.x - B.p.x) > 3;
    sky(night ? 'night' : out ? 'dawn' : 'day', v, now, { sun: night ? [310, 30, 11] : out ? [330, 120, 15] : [90, 24, 14], hills: night ? ['#363862', '#2c2f56'] : ['#c2a98a', '#ab9068'], y: 196 });
    lens(v, 1, () => {
      flat(222, night ? '#4d4258' : '#d3b27c'); pebbles(240, night ? 'rgba(10,8,30,.3)' : undefined);
      const c = night ? '#6f6070' : '#d9bd90', d = night ? '#574a5e' : '#b89a6c', gx = night ? 200 : out ? 250 : 130;
      for (const [u, k] of [[-86, 1.1], [-34, 1.3], [38, 1.2], [92, 1]]) house(gx + u, 178, k, night ? 0.8 : 0, c, d);
      rampart(gx - 150, gx + 150, 232, 74, c, d); rampart(gx - 40, gx + 40, 232, 98, d, c); portal(gx, 234, 44, 72, 1 - p.shut, night ? '#ffc97c' : '#efd6a2');
      palm(gx + 180, 234, 1.1, now); palm(gx - 186, 236, 0.9, now); bush(gx + 240, 236, 1, night ? '#3d4a56' : undefined);
      if (night) { for (const f of [-1, 1]) person(f < 0 ? 'joab' : 'man', gx + f * 34, 246, { face: -f, h1: [22, -58], lean: 0.12, breath: breath(now, f) }); person('david', gx + 92, 250, { face: -1, breath: breath(now, 2), nod: 0.1 }); glow(gx, 210, 90, 0.3 * (1 - p.shut * 0.8)); dim(0.14); return; }
      file(p.x, 254, 0.72, now, { n: out ? 12 : 14, gap: 30, go, men: out, load: !out }); person('david', p.x, 254, { k: 0.75, face: -1, step: go ? now * 5 : null, h1: out ? [18, -58] : [24, -70] }); if (out) put(p.x - 14, 254, 0.75, () => spear(0, 0, 100));
    });
  }
  function wallSet({ s, now, p, B }) {
    const v = cam(p, now), mid = B.set.startsWith('between'), pass = B.p.pass, day = pass ? (Math.sin(s * 1.15 - 1.57) + 1) / 2 : 0;
    if (mid) sky('night', v, now, { sun: [200, 20, 11], hills: ['#363862', '#2c2f56'], y: 190 }); else { sky('dusk', v, now, { sun: null, hills: ['#75506e', '#5f4262'], y: 186 }); if (pass) { fade(day, () => sky('day', v, now, { sun: [60 + ((s * 60) % 340), 40, 13], hills: ['#a99a84', '#91836a'], y: 186 })); } }
    if (mid) lens(v, 0.7, () => { for (let n = 0; n < 11; n++) for (const f of [-1, 1]) { const x = 200 + f * (92 + n * 21 + RN[n] * 9), y = 196 + (n % 3) * 9; blaze(x, y, 5, 8, now + n, 1); } for (let n = 0; n < 9; n++) { soldier(80 - n * 22, 206, 0.9, '#3a4a66', '#c4573f'); soldier(318 + n * 22, 206, 0.9, '#6d4a3a', '#a56b45'); } });
    else lens(v, 0.62, () => { ridge(208, 26, day > 0.5 ? '#a08f64' : '#7a5060', 0.012, 2); for (const [x, k] of [[330, 0.34], [352, 0.4], [374, 0.32]]) house(x, 192, k, day > 0.5 ? 0 : 0.8, '#b08f7a', '#8f7060'); });
    lens(v, 1, () => { const x = mid ? 200 : 178; rampart(mid ? -1500 : -1500, mid ? 1900 : 240, 420, 172, mid ? '#574a5e' : '#a07a68', mid ? '#453a50' : '#836052'); person('david', x, 252, { face: 1, nod: p.nod, h1: mid ? null : [22, -52], breath: breath(now) }); box(mid ? -1500 : -1500, 236, mid ? 3400 : 1740, 26, mid ? '#574a5e' : '#a07a68'); for (let u = -1500; u < (mid ? 1900 : 230); u += 26) box(u, 226, 16, 13, mid ? '#574a5e' : '#a07a68'); if (!mid && pass) dim(0.06 * (1 - day)); });
  }
  function afterSet({ now, p, B }) {
    const v = cam(p, now), late = B.set.startsWith('afterLate'), sd = p.sand;
    if (late) sky('night', v, now, { sun: [120, 34, 12], hills: ['#3d3a5e', '#33304f'], y: 198 }); else sky('fire', v, now, { sun: [306, 150, 18], hills: ['#7a3f3a', '#653434'], y: 198 });
    lens(v, 1, () => {
      flat(220, late ? '#5a4c5e' : '#a8704e'); g.beginPath(); g.moveTo(-600, 300); g.quadraticCurveTo(-200, 214, 180, 236); g.quadraticCurveTo(500, 210, 1000, 300); g.closePath(); g.fillStyle = late ? '#65566a' : '#b97e58'; g.fill();
      tent(80, 232, 1.05, 0, '#4a343a', '#38282f'); tent(330, 230, 1.15, 0, '#533a3c', '#3d2b30'); tent(540, 228, 0.9, 0, '#4a343a', '#38282f'); tent(-150, 230, 0.9, 0, '#4a343a', '#38282f');
      // 脚印，慢慢被沙盖住
      fade(1 - sd * 0.85, () => { for (let n = 0; n < 16; n++) oval(120 + n * 17, 264 - n * 1.6 + (n % 2) * 7, 5, 2.2, late ? 'rgba(20,14,34,.5)' : 'rgba(80,40,30,.5)', -0.1); });
      for (const [u, r] of [[-13, 0.3], [0, -0.1], [12, -0.4]]) put(214 + u, 250, 1, () => limb([[-10, 0], [10, 0]], '#4a2f28', 5), r); if (!late) glow(214, 248, 34, 0.45, '255,130,70'); for (let n = 0; n < 5; n++) { const u = (((now * 0.16 + n / 5) % 1) + 1) % 1; oval(214 + Math.sin(now + n * 2) * 5 + u * 26, 242 - u * 70, 4 + u * 9, 5 + u * 9, `rgba(214,196,190,${0.26 * (1 - u)})`); }
      put(258, 254, 0.9, () => jar(0, 0, 0.9, '#a5603a'), 1.5); limb([[150, 256], [178, 248]], '#8a5a34', 3); 
      dust(252, now, 0.12 + sd * 0.14, late ? '150,136,160' : '235,180,130'); if (sd > 0.05) for (let n = 0; n < 26; n++) { const x = ((RN[n] * 900 + now * 130) % 900) - 250, y = 214 + RN[n + 40] * 66; limb([[x, y], [x + 16, y - 1]], `rgba(245,205,160,${0.34 * sd * (late ? 0.5 : 1)})`, 1.2); }
    });
  }

  return {
    /** 两座山，中间隔着谷 */
    ridge({ now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [80, 120, 14], hills: ['#a98598', '#8f7080'], y: 196 });
      lens(v, 0.55, () => { poly([[-900, 700], [-900, 160], [-60, 128], [70, 122], [130, 150], [190, 260], [220, 700]], '#7f6270'); put(62, 124, 0.42, () => { person('saul', 0, 0, { h1: [28, -84 - Math.sin(now * 2) * 3], h2: [20, -72] }); }); for (let n = 0; n < 9; n++) soldier(30 - n * 15, 127 + n * 0.8, 1.1, '#6b2b38', '#a56b45'); });
      lens(v, 1, () => { poly([[180, 700], [214, 246], [262, 214], [420, 204], [1900, 190], [1900, 700]], '#9a7a5c'); poly([[180, 700], [214, 246], [262, 214], [290, 212], [260, 330], [250, 700]], '#836550'); rock(382, 208, 0.9); const go = Math.abs(p.dx - B.p.dx) > 3; for (const [u, w] of [[54, 'joab'], [84, 'man']]) person(w, p.dx + u, 212, { k: 0.8, step: go ? now * 5 + u : null }); person('david', p.dx, 214, { k: 0.86, face: go ? 1 : -1, step: go ? now * 5 : null, breath: breath(now) }); });
    },
    /** 扫罗追大卫 */
    plain({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 150, 16], y: 198 });
      lens(v, 1, () => { flat(224, '#8f6650'); pebbles(244); dust(250, now, 0.2); for (let n = 0; n < 12; n++) soldier(p.sx - 60 - n * 17, 236 + (n % 3) * 5, 1.9, '#6b2b38', '#a56b45'); person('saul', p.sx, 246, { step: now * 7, lean: 0.2, h1: [32, -72], h2: [-20, -58] }); put(p.sx + 28, 172, 1, () => { limb([[-46, 5], [46, -5]], '#8a5a34', 3); poly([[46, -10], [64, -7], [46, 0]], '#dfe6ea'); }); person('david', p.dx, 248, { step: now * 8.5, lean: 0.26, h1: [22, -62], h2: [-16, -54] }); rock(400, 246, 1); });
    },
    fire({ now, p, B }) {
      const v = cam(p, now); sky('night', v, now, { sun: [70, 26, 11], hills: ['#2f3158', '#28294c'], y: 196 });
      lens(v, 1, () => {
        poly([[-1500, 700], [-1500, 60], [-40, 86], [40, 150], [86, 236], [100, 700]], '#2b2744'); flat(224, '#46394f'); pebbles(240, 'rgba(10,8,30,.3)');
        for (let n = 0; n < 24; n++) { const r = n % 3; sleeper(290 + (n >> 0) * 27 - r * 9, 228 + r * 13, r === 1 && n % 2 ? 0.55 : 0.72 + r * 0.1, ['#5f4a5a', '#5a5f7a', '#74564e', '#4f5f62'][n % 4], now, n % 2 ? 1 : -1); }
        donkey(470, 226, 0.9, now, { c: '#6a6070' }); glow(206, 240, 120, 0.5, '255,140,70');
        for (const [u, r] of [[-10, 0.3], [2, -0.2], [12, -0.5]]) put(208 + u, 251, 1, () => limb([[-13, 0], [13, 0]], '#4a2f26', 5), r); blaze(208, 249, 17, 15, now);
        rock(154, 252, 1.1, '#5d4f5e', '#4a3f50'); person('david', 158, 252, { sit: 1, seat: 22, lean: 0.18, nod: p.nod, face: 1, h1: B.p.look ? [20, -34] : [22, -52], h2: [18, -46], breath: breath(now) });
      });
    },
    /** 从山边往西看：平原、城、海 */
    west({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: null, hills: null });
      lens(v, 0.6, () => { box(-1600, 146, 3600, 40, '#24406a'); for (let n = 0; n < 16; n++) box(-300 + n * 41, 152 + (n % 4) * 5, 20, 1.4, 'rgba(200,220,245,.35)'); box(-1600, 164, 3600, 600, '#343a5c'); for (const [x, k] of [[60, 1], [-120, 0.7], [210, 0.55]]) { glow(x, 160, 70 * k, 0.35 + 0.35 * p.glow); rampart(x - 44 * k, x + 44 * k, 182, 22 * k, '#5a5270', '#4a4460'); for (let n = 0; n < 6; n++) { const u = x - 34 * k + n * 13 * k; box(u, 182 - (32 + (n % 3) * 7) * k, 12 * k, 14 * k, '#655c78'); box(u + 4 * k, 182 - (27 + (n % 3) * 7) * k, 3.4 * k, 4.4 * k, '#ffcf82'); } } });
      lens(v, 1, () => { poly([[230, 700], [252, 262], [300, 236], [1900, 210], [1900, 700]], '#2a2540'); person('david', 318, 240, { face: -1, breath: breath(now), h1: [14, -50] }); bush(400, 238, 1, '#2f3a4a'); });
    },
    giant({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [200, 20, 16], hills: ['#c9a878', '#b39060'], y: 200 });
      lens(v, 1, () => { flat(226, '#d6b27a'); pebbles(244); for (let n = 0; n < 16; n++) { soldier(330 + n * 14, 222 + (n % 2) * 4, 1.3, '#5f7590', '#c4573f'); soldier(36 - n * 14, 222 + (n % 2) * 4, 1.3, '#8a5a40', '#a56b45'); } person('goliath', 296, 250, { k: 1.72, face: -1, lean: 0.06, h1: [17, -62], h2: [12, -46], breath: breath(now) }); helm(296, 250, 1.72, 0, 0.06); put(268, 250, 1.6, () => spear(0, 0, 118)); const t = now * 9; const hx = 106 + 9, hy = 158; person('davidboy', 106, 252, { k: 0.86, h1: [12, -108], h2: [22, -60], lean: -0.06, step: 0.6 }); limb([[hx, hy], [hx + Math.cos(t) * 26, hy - 6 + Math.sin(t) * 9]], '#e9dcc0', 1.8); oval(hx + Math.cos(t) * 27, hy - 6 + Math.sin(t) * 9, 3.4, 3.4, '#8a8078'); });
    },
    march({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [340, 96, 16], hills: ['#b58f98', '#9a7c82'], y: 190 });
      lens(v, 0.6, () => ridge(206, 26, '#a9886e', 0.014, 1));
      lens(v, 1, () => { flat(250, '#c39c6c'); poly([[-1500, 700], [-1500, 262], [60, 256], [1900, 60], [1900, 700]], '#b98f64'); const yy = (x) => 257 - Math.max(0, x - 60) * 0.107; for (let i = 14; i >= 0; i--) { const x = p.x + i * 34 + (i ? 12 : 0), who = i ? COL[i % COL.length] : 'david'; if (i % 5 === 4) donkey(x, yy(x) + 2, 0.86, now, { face: -1, load: 1, go: 1 }); else person(who, x, yy(x) + 2, { k: who === 'child' ? 0.48 : i ? 0.74 : 0.8, face: -1, step: now * 5 + i * 1.3 }); } rock(110, 270, 0.9); bush(300, 262, 0.8); });
    },
    gate: gateSet, mad: gateSet, gateIn: gateSet,
    /** 扫罗的屋子 */
    hall({ s, now, p, B }) {
      const v = cam(p, now), on = p.hang;
      lens(v, 1, () => { chamber(['#2f2030', '#5a3a40', '#84584c'], '#54383a', '#4c3238', now, [[70, 140]]); box(60, 226, 280, 7, '#7a2f3f', 2); const wy = 236; if (on > 0.6) { spear(104, wy - 4, 112, 0.1); } person('saul', 150, 242, { face: on > 0.05 ? -1 : 1, lean: on > 0.05 ? 0.12 * (1 - on) : 0, h1: on > 0.6 ? null : on > 0.05 ? [30, -62] : [18, -60], nod: on * 0.12, breath: breath(now) }); if (on <= 0.6) kspear(lerp(168, 120, cl(on / 0.6)), wy + 4, 112, 0); if (!B.p.hang) { person('servant', 268, 246, { face: -1, lean: 0.3, nod: 0.2, h1: [26, -56], breath: breath(now, 2) }); } else person('servant', 330, 246, { face: 1, step: now * 5 }); });
    },
    /** 迦特的夜，屋顶下面 */
    loft({ s, now, p }) {
      const v = cam(p, now);
      lens(v, 1, () => {
        wash(['#1c1a34', '#2f2944', '#453850'], -60, 240); for (let x = -1500; x < 1900; x += 60) box(x, 34, 40, 7, '#211b30'); box(-1600, 20, 3600, 15, '#3a2c3c'); box(-1600, 228, 3600, 900, '#3a2d40');
        box(232, 78, 96, 70, '#6f7fae', 3); g.save(); g.beginPath(); g.rect(232, 78, 96, 70); g.clip(); glow(290, 96, 60, 0.6, '220,228,255'); const x = 150 + ((s * 42) % 300); put(x, 196, 1.15, () => { limb([[0, -48], [0, -84]], '#171428', 25); oval(1, -102, 10, 11, '#171428'); limb([[13, 0], [13, -124]], '#171428', 3); }); g.restore(); for (const u of [264, 296]) box(u, 78, 4, 70, '#2a2136'); box(228, 74, 104, 5, '#2a2136'); box(228, 146, 104, 6, '#2a2136');
        poly([[232, 228], [328, 228], [262, 262], [140, 262]], 'rgba(190,205,250,.14)');
        box(112, 228, 172, 13, '#6a5668', 6); box(112, 217, 36, 13, '#8a7488', 6); put(232, 216, 1, () => person('david', 0, 0, { h1: [14, -46], breath: breath(now) }), -Math.PI / 2); poly([[166, 230], [178, 202], [226, 200], [262, 212], [270, 230]], '#6f4a56'); limb([[176, 206], [226, 203]], '#a87a72', 3); jar(320, 246, 0.8, '#6a4a48');
      });
    },
    /** 迦特的街 */
    street({ now, p, B }) {
      const v = cam(p, now), go = Math.abs(p.x - B.p.x) > 3; sky('noon', v, now, { hills: null });
      lens(v, 1, () => { for (let n = -6; n < 14; n++) { const x = n * 104, h = 130 + RN[n + 20] * 60; box(x, 226 - h, 100, h, n % 2 ? '#d6b788' : '#c9a676'); box(x - 3, 222 - h, 106, 8, '#a98a5e'); box(x + 34, 166, 30, 60, '#6b4a38', 2); box(x + 12, 226 - h + 24, 16, 18, '#5a4034', 1); box(x + 70, 226 - h + 30, 16, 18, '#5a4034', 1); } flat(226, '#b9966a'); pebbles(244);
        for (const [x, f] of [[60, 1], [130, 1], [338, -1], [396, -1]]) { person(x === 130 || x === 396 ? 'phil' : 'sailor2', x, 236, { face: p.x > x ? 1 : -1, nod: 0.05, h1: x === 130 || x === 396 ? [15, -58] : [12, -56], h2: [16, -54], breath: breath(now, x) }); if (x === 130 || x === 396) spear(x + (p.x > x ? 15 : -15), 236, 104); void f; } put(260, 226 - 128, 0.72, () => person('woman2', 0, 0, { face: p.x > 260 ? 1 : -1, nod: 0.25 })); box(246, 88, 32, 12, '#a98a5e');
        person('david', p.x, 254, { step: go ? now * 5.5 : null, nod: 0.12, breath: breath(now) }); });
    },
    court: courtSet, courtLate: courtSet, town: townSet, townOut: townSet, townNight: townSet,
    /** 洗革拉的巷子 */
    lane({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#c2a98a', '#ab9068'], y: 180 });
      lens(v, 1, () => { for (const [x, k] of [[-150, 1.9], [-16, 2.1], [330, 2], [470, 1.8], [610, 2]]) house(x, 226, k, 0, '#dcc094', '#bb9d70'); flat(226, '#cfae7a'); pebbles(244); palm(120, 228, 1.2, now); well(196, 240, 1.1); person('ahinoam', 152, 246, { face: 1, lean: 0.24, h1: [28, -46], breath: breath(now) }); jar(246, 250, 0.9); person('abigail', 300, 246, { face: -1, lean: 0.42, nod: 0.1, h1: [28, -34], h2: [24, -32], breath: breath(now, 2) }); poly([[236, 256], [316, 254], [330, 262], [228, 264]], '#a8483c'); limb([[232, 261], [326, 259]], '#f0c46a', 2);
        for (let n = 0; n < 4; n++) { const x = ((s * 62 + n * 56) % 620) - 120; person('child', x, 268 + (n % 2) * 6, { k: 0.58, step: now * 10 + n * 2, lean: 0.12, h1: [18, -70 - Math.sin(now * 6 + n) * 8], h2: [-10, -62] }); } });
    },
    wall: wallSet, between: wallSet,
    /** 南边旷野里的帐篷 */
    tents({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [310, 24, 15], hills: ['#d9b684', '#c89f6c'], y: 200 });
      lens(v, 1, () => { flat(222, '#dcb77c'); pebbles(240); g.beginPath(); g.moveTo(-600, 330); g.bezierCurveTo(100, 250, 500, 300, 470, 230); g.strokeStyle = '#ecd2a0'; g.lineWidth = 12; g.stroke(); tent(70, 230, 1, 0, '#5a4346', '#443339'); tent(250, 226, 0.85, 0, '#6a4a44', '#50383a'); tent(430, 230, 1, 0, '#5a4346', '#443339'); camel(330, 250, 1, now); camel(164, 246, 0.9, now, { face: -1 }); for (let n = 0; n < 5; n++) sheep(20 + n * 22, 266 + (n % 2) * 5, 0.8, now, n % 2 ? '#8a5a3a' : '#f2ead9', n % 2 ? -1 : 1, 1); person('man2', 216, 258, { k: 0.8, h1: [22, -62] }); person('woman', 262, 260, { k: 0.8, face: -1, h1: [18, -56] }); person('child', 238, 264, { k: 0.45, step: now * 4 }); });
    },
    /** 沙丘后面 */
    dune({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 156, 15], hills: ['#9a5f5a', '#84504e'], y: 196 });
      lens(v, 0.6, () => { flat(204, '#a06c50'); for (const [x, k] of [[60, 0.42], [110, 0.5], [160, 0.4], [20, 0.36]]) { tent(x, 212, k, 0.6, '#4a343c', '#38282f'); for (let n = 0; n < 4; n++) { const u = (((now * 0.12 + n / 4 + x) % 1) + 1) % 1; oval(x + 20 + u * 12, 190 - u * 60, 2 + u * 5, 3 + u * 5, `rgba(240,214,200,${0.3 * (1 - u)})`); } } });
      lens(v, 1, () => { const y = 250 - p.up * 10; person('david', 236, y + 10, { face: -1, lean: 0.3, h1: [30, -52], h2: [-10, -70], breath: breath(now) }); for (let i = 1; i < 8; i++) { const x = 240 + i * 34; person(['joab', 'man', 'brother', 'brother2', 'servant', 'man2', 'man'][i - 1], x, y + 10 + i * 2.4, { k: 0.94, face: -1, lean: 0.3, h1: [18, -50], breath: breath(now, i) }); put(x - 15, y + 14 + i * 2.4, 0.9, () => spear(0, 0, 92, -0.16)); } g.beginPath(); g.moveTo(-1500, 330); g.quadraticCurveTo(-60, 290, 130, 226); g.quadraticCurveTo(200, 206, 300, 236); g.quadraticCurveTo(460, 264, 1900, 268); g.lineTo(1900, 900); g.lineTo(-1500, 900); g.closePath(); g.fillStyle = '#7d5146'; g.fill(); dust(262, now, 0.1); });
    },
    after: afterSet, afterLate: afterSet,
    herd({ now, p }) {
      const v = cam(p, now), x = p.x + 180; sky('dusk', v, now, { sun: [60, 150, 16], hills: ['#a0685f', '#8a5852'], y: 198 });
      lens(v, 1, () => { flat(224, '#a87856'); pebbles(244); dust(258, now, 0.2); for (const [u, k] of [[-90, 1], [-250, 0.95], [-400, 1]]) camel(x + u, 246, k, now + u, { load: 1, go: 1 }); cow(x - 160, 256, 1, now); cow(x - 330, 258, 0.95, now + 1, '#a87c56'); donkey(x - 40, 258, 0.95, now, { load: 1, go: 1 }); donkey(x - 210, 262, 0.95, now + 2, { load: 1, go: 1 }); for (let n = 0; n < 12; n++) sheep(x - 60 - n * 30, 272 + (n % 3) * 5, 0.85, now * 3, n % 4 === 1 ? '#8a5a3a' : '#f2ead9'); for (const [u, w] of [[-124, 'joab'], [-290, 'man']]) person(w, x + u, 254, { step: now * 5 + u, h1: [18, -58] }); person('david', x + 16, 254, { step: now * 5, nod: 0.18 }); });
    },
    yard({ now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { hills: null });
      lens(v, 1, () => { rampart(-1500, 1900, 224, 104, '#d3b384', '#b1905f'); rampart(-60, 0, 224, 146, '#c4a273'); flat(224, '#c9a874'); pebbles(244); for (let n = 0; n < 6; n++) sheep(388 + n * 25, 246 + (n % 2) * 8, 0.85, now, n % 3 ? '#f2ead9' : '#8a5a3a', -1); person('phil', 24, 240, { h1: [15, -58], breath: breath(now, 3) }); spear(39, 240, 104);
        camel(236, 246, 1.12, now, { load: 1 }); limb([[298, 156], [322, 194]], '#d8c79a', 2); for (const [x, c] of [[212, '#a03f5f'], [226, '#4f8a8f'], [242, '#d9a24a']]) { box(x, 178 + (x % 5), 20, 9, c, 4); }
        const go = Math.abs(p.ax - B.p.ax) > 3; person('achish', p.ax, 252, { step: go ? now * 5 : null, h1: p.touch > 0.05 ? [lerp(16, 42, p.touch), lerp(-50, -70 + Math.sin(now * 2) * 1.6, p.touch)] : p.talk > 0.05 ? [26, -66 - Math.sin(now * 2) * 3] : [14, -52], breath: breath(now) });
        person('david', 332, 254, { face: -1, nod: p.nod, h1: [15, -58], breath: breath(now, 1) }); });
    },
    /** 他嘴里说的那几处：好好的村子 */
    negev({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 26, 14], hills: ['#cdb48a', '#b59a6c'], y: 196 });
      lens(v, 1, () => { flat(222, '#d3b680'); pebbles(240); house(60, 228, 1.3); house(128, 226, 1.05); house(366, 228, 1.3); house(440, 226, 1.1); palm(320, 230, 1.1, now); well(212, 248, 1); person('woman2', 176, 250, { h1: [24, -50], lean: 0.12, breath: breath(now) }); jar(250, 254, 0.8); person('elder', 276, 250, { face: -1, h1: [20, -58], breath: breath(now, 2) }); put(256, 250, 1, () => S.staff(0, 0, 80, 1)); for (let n = 0; n < 7; n++) sheep(70 + n * 38, 272 + (n % 2) * 6, 0.9, now, n % 3 ? '#f2ead9' : '#8a5a3a', n % 2 ? 1 : -1, 1); person('child', 118, 256, { k: 0.52, h1: [14, -86 - Math.sin(now * 4) * 6] }); });
    },
    /** 一次又一次：日头和月亮轮着过，队伍来来回回 */
    loop({ s, now, p }) {
      const v = cam(p, now), t = s * 0.9, d = cl(Math.sin(t) * 2 + 0.5), n0 = Math.floor(t / Math.PI) % 2, u = (((t / Math.PI) % 1) + 1) % 1;
      sky('night', v, now, { sun: n0 ? [lerp(-40, 440, u), 90 - Math.sin(u * Math.PI) * 60, 12] : null, hills: ['#3d3a5e', '#33304f'], y: 198 }); fade(d, () => sky('noon', v, now, { sun: n0 ? null : [lerp(-40, 440, u), 90 - Math.sin(u * Math.PI) * 60, 15], hills: ['#c89f6c', '#b38a5a'], y: 198 }));
      lens(v, 1, () => { flat(222, '#4c4056'); fade(d, () => flat(222, '#c79c68')); const f = n0 ? 1 : -1, x = n0 ? lerp(-60, 560, u) : lerp(460, -160, u); rampart(330, 480, 230, 60, d > 0.5 ? '#cfae7a' : '#6f6070', d > 0.5 ? '#b1905f' : '#574a5e'); portal(384, 232, 34, 50, 1, '#efd6a2'); file(x, 262, 0.62, now * 1.5, { f, n: 7, gap: 26, men: 1, load: 0 }); person('david', x, 262, { k: 0.66, face: f, step: now * 8 }); if (n0) for (let i = 0; i < 3; i++) { camel(x - 230 - i * 52, 262, 0.6, now * 1.5, { load: 1, go: 1 }); sheep(x - 206 - i * 52, 268, 0.6, now); } });
    },
    /** 从前：大卫把割下的衣角举给扫罗看 */
    truth({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [60, 110, 13], hills: ['#a98598', '#8f7080'], y: 196 });
      lens(v, 1, () => { flat(228, '#a8845f'); pebbles(244); rock(20, 236, 2.4, '#8a6f5c', '#6f5848'); person('david', 130, 250, { sit: 1, seat: 16, lean: 0.08, h1: [34, -72], h2: [20, -40], breath: breath(now) }); poly([[162, 176], [176, 180], [173, 196], [166, 192], [160, 198]], '#7a2f4a'); limb([[160, 197], [173, 195]], '#f4cf7d', 1.6); for (let n = 0; n < 9; n++) soldier(330 + n * 17, 238 + (n % 2) * 5, 2, '#6b2b38', '#a56b45'); person('saul', 262, 250, { face: -1, h1: [18, -60], nod: 0.05, breath: breath(now, 2) }); kspear(244, 250, 114); });
    },
    forge({ now, p }) {
      const v = cam(p, now), t = (((now * 0.9) % 1) + 1) % 1, hit = t < 0.7 ? Math.sin((t / 0.7) * 1.57) : 1 - (t - 0.7) / 0.12, h = cl(hit);
      lens(v, 1, () => { chamber(['#150f1e', '#33202a', '#5c3228'], '#38262c', '#281b26', now); glow(330, 190, 190, 0.6, '255,130,60'); box(290, 176, 90, 58, '#5a4048', 4); poly([[290, 176], [312, 60], [358, 60], [380, 176]], '#4a343e'); blaze(334, 194, 54, 30, now); box(290, 194, 90, 40, '#6d4c4c', 3);
        for (let n = 0; n < 7; n++) spear(20 + n * 15, 238, 100 + (n % 2) * 6, 0.12); limb([[8, 176], [130, 176]], '#6b4530', 5);
        box(218, 212, 22, 28, '#4a3a40', 2); box(204, 200, 52, 13, '#8c8a98', 3); limb([[214, 198], [252, 197]], '#ff9a4a', 5); poly([[250, 192], [268, 197], [250, 202]], '#ffc27a'); glow(246, 196, 34, 0.6, '255,150,70');
        const a = lerp(0.15, -1.25, h), hx = 172 + 30, hy = 196 - h * 48; person('phil', 172, 242, { lean: 0.22 - h * 0.14, h1: [hx - 172, hy - 242], h2: [40, -46] }); put(hx, hy, 1, () => { limb([[-4, 0], [26, 0]], '#8a5a34', 4); box(20, -9, 13, 20, '#9a98a6', 2); }, a);
        if (h < 0.12) for (let n = 0; n < 9; n++) { const q = RN[n + 3] * 3.1; limb([[234, 196], [234 + Math.cos(q) * 26, 192 - Math.sin(q) * 26]], '#ffd98a', 1.6); } });
    },
  };
};
const sets = (K) => { const B = base(K); return Object.fromEntries(Object.keys(START).map((id) => [id, B[id.split('~')[0]]])); };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
