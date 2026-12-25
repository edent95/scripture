// 《创世记》第 14 章，「讲成故事」的写法：罗得被捆走了，一个放羊的老人带三百一十八个人夜里追上去；回来的路上一个王给他饼和酒，一个王要把财物给他，他一根线也不拿。
// 东边和北边一律在右：四个王从右边来，抢了人往右走，亚伯兰往右追；回来往左走。打仗只画烟、旗、丢下的盾牌、营火和绳子，不画血、不画尸体。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const START = {
  gate: { cx: 140, cy: 150, z: 1.1, go: 1, shut: 0, lot: 0 }, gateShut: { cx: 120, cy: 160, z: 1.5, go: 0, shut: 1, lot: 0 }, gateOpen: { cx: 200, cy: 150, z: 1.1, go: 0, shut: 0, lot: 0 },
  king: { cx: 200, cy: 150, z: 1.3 },
  five: { cx: 200, cy: 150, z: 1 },
  empty: { cx: 200, cy: 150, z: 1.3 },
  army: { cx: 200, cy: 150, z: 1.1 },
  high: { cx: 200, cy: 150, z: 1, u: 0 },
  wall: { cx: 180, cy: 150, z: 1.2, n: 1, back: 0 },
  siddim: { cx: 200, cy: 150, z: 1, run: 0 },
  pit: { cx: 200, cy: 170, z: 1.4, fall: 0 },
  flee: { cx: 200, cy: 150, z: 1.1 },
  loot: { cx: 200, cy: 150, z: 1.1 },
  rope: { cx: 120, cy: 150, z: 1.1, look: 0 },
  oaks: { cx: 200, cy: 150, z: 1.05, come: 0, tell: 0, up: 0, alone: 0 }, oaksHome: { cx: 280, cy: 150, z: 1.2, come: 0, tell: 0, up: 1, alone: 1 },
  muster: { cx: 200, cy: 150, z: 1 },
  chase: { cx: 200, cy: 150, z: 1.1 },
  camp: { cx: 190, cy: 150, z: 1.2, split: 0, lit: 0, run: 0 }, campLit: { cx: 230, cy: 150, z: 1, split: 1, lit: 0, run: 0 },
  far: { cx: 200, cy: 150, z: 1.05 },
  dawn: { cx: 150, cy: 150, z: 1.1, walk: 0, kneel: 0, cut: 0 },
  back: { cx: 200, cy: 150, z: 1 },
  vale: { cx: 210, cy: 150, z: 1.1, late: 0, mel: 0, eat: 0, bless: 0, hands: 0, give: 0, sod: 0, offer: 0, oath: 0, thread: 0, young: 0 },
  valeLate: { cx: 210, cy: 150, z: 1.1, late: 1, mel: 0, eat: 0, bless: 0, hands: 0, give: 1, sod: 0, offer: 0, oath: 0, thread: 0, young: 0 },
  melgo: { cx: 200, cy: 150, z: 1.1 },
  share: { cx: 200, cy: 150, z: 1.1 },
  part: { cx: 200, cy: 150, z: 1.1 },
  home: { cx: 200, cy: 150, z: 1.2 },
  night: { cx: 200, cy: 150, z: 1.1, look: 0 },
};
export const BEATS = chain(START, [
  ['罗得挑中的那片平原', 'gate', 6, { cx: 190, cy: 142, z: 0.8 }],
  ['那是一个很远的王', 'king', 7, { cx: 206, cy: 150, z: 1.35 }],
  ['平原上有五座城', 'five', 6, { cx: 200, cy: 156, z: 1.25 }],
  ['一年又一年，驴子驮着', 'gate', 8, { cx: 220, cy: 160, z: 1.25 }],
  ['这一年，城门关着', 'gateShut', 6, { cx: 104, cy: 186, z: 2 }],
  ['罗得，这时候已经不在城外支帐篷', 'gateShut', 6, { lot: 1, cx: 128, cy: 130, z: 2.2 }],
  ['第十三年过去了', 'empty', 6, { cx: 200, cy: 148, z: 0.95 }],
  ['第十四年，东边的路上', 'army', 6, { cx: 330, cy: 150, z: 0.8 }],
  ['基大老玛来了', 'army', 6, { cx: 176, cy: 160, z: 1.5 }],
  ['他们没有先来平原', 'high', 9, { u: 1, cx: 210, cy: 146, z: 0.95 }],
  ['所多玛的人站在城墙上', 'wall', 6, { cx: 190, cy: 150, z: 1.05 }],
  ['今天是一处，过几天', 'wall', 7, { n: 4, cx: 214, cy: 144, z: 1.7 }],
  ['然后，烟转了方向', 'wall', 6, { n: 4, back: 1, cx: 246, cy: 146, z: 1.2 }],
  ['五座城的王只好出城', 'siddim', 7, { cx: 90, cy: 158, z: 1.25 }],
  ['四个王对五个王', 'siddim', 6, { cx: 200, cy: 146, z: 0.72 }],
  ['可是对面那四个', 'siddim', 6, { cx: 318, cy: 158, z: 1.5 }],
  ['西订谷到处是沥青坑', 'pit', 6, { cx: 236, cy: 206, z: 2 }],
  ['阵势一下子就散了', 'pit', 7, { fall: 1, cx: 214, cy: 178, z: 1.5 }],
  ['剩下的人往山里逃', 'flee', 7, { cx: 200, cy: 158, z: 0.95 }],
  ['所多玛的城门大开着', 'gateOpen', 5, { cx: 96, cy: 180, z: 1.75 }],
  ['那四个王的兵一间屋子', 'loot', 6, { cx: 210, cy: 160, z: 1.15 }],
  ['绳子一个连着一个', 'rope', 7, { cx: 180, cy: 148, z: 0.8 }],
  ['罗得就在这串人里面', 'rope', 5, { cx: 186, cy: 160, z: 1.9 }],
  ['他挑了水最多的地方', 'rope', 7, { cx: 200, cy: 194, z: 2.9 }],
  ['有一个逃出来的人', 'oaks', 7, { come: 1, cx: 170, cy: 146, z: 0.95 }],
  ['和三个本地的兄弟做邻居', 'oaks', 6, { cx: 124, cy: 156, z: 1.55 }],
  ['那人喘着气', 'oaks', 6, { tell: 1, cx: 262, cy: 168, z: 1.8 }],
  ['亚伯兰站了起来', 'oaks', 5, { up: 1, cx: 206, cy: 150, z: 2.1 }],
  ['他是个放羊的老人', 'oaks', 6, { cx: 216, cy: 200, z: 3 }],
  ['亚伯兰什么也没有说，叫人', 'muster', 8, { cx: 210, cy: 146, z: 0.86 }],
  ['他们往北追', 'chase', 9, { cx: 206, cy: 146, z: 1 }],
  ['夜里，亚伯兰蹲在山坡上', 'camp', 7, { cx: 214, cy: 152, z: 1.1 }],
  ['他把人分成几队', 'camp', 7, { split: 1, cx: 240, cy: 158, z: 0.88 }],
  ['火把忽然全亮了', 'campLit', 7, { split: 1, lit: 1, run: 1, cx: 236, cy: 168, z: 1.15 }],
  ['亚伯兰在后面追', 'far', 7, { cx: 200, cy: 142, z: 0.9 }],
  ['天亮了。被抓来的人', 'dawn', 7, { walk: 0.8, cx: 180, cy: 154, z: 1.05 }],
  ['他看见了罗得', 'dawn', 5, { walk: 1, cx: 286, cy: 172, z: 2.1 }],
  ['他蹲下去，把那根绳子', 'dawn', 7, { kneel: 1, cut: 1, cx: 282, cy: 200, z: 2.7 }],
  ['回去的路，走得很慢', 'back', 8, { cx: 196, cy: 146, z: 0.76 }],
  ['走到沙微谷', 'vale', 6, { cx: 180, cy: 142, z: 0.84 }],
  ['一个是所多玛王', 'vale', 5, { cx: 22, cy: 158, z: 1.9 }],
  ['另一个从撒冷来', 'vale', 6, { mel: 1, cx: 124, cy: 164, z: 1.75 }],
  ['饼掰开了', 'vale', 7, { eat: 1, cx: 276, cy: 172, z: 1.5 }],
  ['麦基洗德给亚伯兰祝福', 'vale', 7, { eat: 0.4, bless: 1, cx: 170, cy: 146, z: 1.3 }],
  ['亚伯兰看了看自己的手', 'vale', 6, { hands: 1, bless: 0.3, cx: 208, cy: 182, z: 3 }],
  ['所有东西的十分之一', 'vale', 6, { hands: 0, bless: 0, give: 1, eat: 0, cx: 136, cy: 172, z: 1.5 }],
  ['麦基洗德的事', 'melgo', 7, { cx: 200, cy: 142, z: 0.92 }],
  ['所多玛王一直等在旁边', 'valeLate', 6, { sod: 1, cx: 146, cy: 156, z: 1.5 }],
  ['地上堆着他城里的东西', 'valeLate', 5, { cx: 168, cy: 212, z: 2.4 }],
  ['人给我', 'valeLate', 6, { offer: 1, cx: 150, cy: 158, z: 1.7 }],
  ['跟着去打仗的年轻人', 'valeLate', 6, { young: 1, offer: 0.4, cx: 292, cy: 156, z: 1.6 }],
  ['亚伯兰举起一只手', 'valeLate', 7, { oath: 1, offer: 0, cx: 210, cy: 138, z: 1.9 }],
  ['他低下头，把沾在袖子上', 'valeLate', 6, { oath: 0, thread: 1, cx: 198, cy: 196, z: 3 }],
  ['所多玛王看着那根线', 'valeLate', 5, { thread: 0, cx: 164, cy: 146, z: 1.05 }],
  ['我什么都不要', 'share', 6, { cx: 200, cy: 158, z: 1.2 }],
  ['所多玛的人赶着驴子', 'part', 7, { cx: 226, cy: 152, z: 0.98 }],
  ['亚伯兰走回橡树底下', 'home', 7, { cx: 200, cy: 146, z: 1.1 }],
  ['天黑了，他一个人站在', 'night', 7, { cx: 214, cy: 128, z: 0.8 }],
  ['帐篷里很安静', 'night', 7, { look: 1, cx: 180, cy: 164, z: 1.7 }],
]);

const F = FOLK, KG = (cloth, shade, sash, hair = '#1a1418', more = {}) => ({ ...F.ninevehking, cloth, top: cloth, shade, sash, hair, beard: hair, ...more });
const MORE = {
  kedor: KG('#7a2f38', '#59212a', '#d9a24a'), k2: KG('#3f3a6a', '#2d294e', '#d9a24a', '#2a1c1a'), k3: KG('#2f5f5a', '#214542', '#e0b860', '#3a2a22'), k4: KG('#8a5a2f', '#6a4320', '#d8c79a'),
  sodom: KG('#5f8aa0', '#466b7f', '#f0c46a', '#4a3024'), gom: KG('#a8743f', '#85592c', '#f0dca0', '#2a1c1a'), g3: KG('#7f8f4a', '#606e34', '#f0dca0', '#5a4636'), g4: KG('#9a6a8a', '#77506a', '#f0dca0'), g5: KG('#b59a62', '#927a46', '#8a3f3a', '#33221c'),
  mel: { ...F.elder, skin: '#a8714a', cloth: '#f7f2e4', top: '#f7f2e4', shade: '#d9d1ba', sash: '#d9a24a', edge: '#f0b451', wrap: '#fbf7ec', band: '#e0a040' },
  mamre: { ...F.man, cloth: '#9a4f3a', top: '#9a4f3a', shade: '#783a2a', sash: '#e6d3a0', wrap: '#e6d3a0', band: '#783a2a', hair: '#8f8478', beard: '#8f8478' }, eshcol: { ...F.man, cloth: '#5f7a4a', top: '#5f7a4a', shade: '#465c35', sash: '#e6d3a0', wrap: '#d5dcb8', band: '#465c35' }, aner: { ...F.man, cloth: '#7a6a9a', top: '#7a6a9a', shade: '#5c4f78', sash: '#e6d3a0', turban: '#cfc3e0', hair: '#4a3024', beard: '#4a3024' },
  herd: { ...F.man, cloth: '#d8c9a8', top: '#d8c9a8', shade: '#b5a582', wrap: '#efe3c6', band: '#3f6f8f' }, herd2: { ...F.servant, wrap: '#efe3c6', band: '#3f6f8f' },
  runner: { ...F.brother2, cloth: '#a89a86', top: '#a89a86', shade: '#857866' },
};
const LOTS = ['#7a5a3c', '#5f442d'];

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, tent, house, bush, rock, sheep, camel, donkey, jar, palm, tree, dust, ridge, above, soldier, blaze, stars } = S;
  /** 旗：杆在 (x, y)，往 d 那边飘 */
  const flag = (x, y, h, c, now, d = 1) => { limb([[x, y], [x, y - h]], '#d8b777', 2); const w = Math.min(46, h * 0.5) * d, t = y - h + 2, a = Math.sin(now * 3 + x) * 3, H = h * 0.2; g.beginPath(); g.moveTo(x, t); g.quadraticCurveTo(x + w * 0.5, t - 4 + a, x + w, t + 3 - a); g.lineTo(x + w * 0.8, t + H * 0.55 - a * 0.6); g.lineTo(x + w, t + H - a); g.quadraticCurveTo(x + w * 0.5, t + H - 2 + a, x, t + H); g.closePath(); g.fillStyle = c; g.fill(); };
  const mix = (a, b, u) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], cl(u)))).join(',')})`;
  const abram = (x, y, { cane = 1, face = 1, k = 1, ...o } = {}) => { if (cane) limb([[x + face * 22 * k, y - 80 * k], [x + face * 22 * k, y + 2]], '#7a4f34', 3 * k); person('abraham', x, y, { face, k, ...(cane ? { h1: [22, -52] } : {}), ...o }); };
  /** 长矛：从手里竖着；t 往前倒多少 */
  const spear = (x, y, h = 118, t = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a6442', 3); poly([[-4, -h + 2], [0, -h - 13], [4, -h + 2]], '#d8d4dc'); }, t);
  const guard = (who, x, y, o = {}) => { const f = o.face ?? 1, k = o.k ?? 1; put(x + f * 15 * k, y, k, () => spear(0, 0)); person(who, x, y, { h1: [15, -58], ...o }); };
  /** 圆盾，一块皮一圈铜 */
  const shield = (x, y, r, sq = 1, rot = 0) => { oval(x, y, r, r * sq, '#c9a26a', rot); oval(x, y, r * 0.78, r * 0.78 * sq, '#8c4a34', rot); };
  /** 一捆货、一袋粮 */
  const sack = (x, y, k = 1, c = '#d9c08c') => { oval(x, y - 11 * k, 13 * k, 12 * k, c); poly([[x - 4 * k, y - 21 * k], [x + 4 * k, y - 21 * k], [x + 7 * k, y - 28 * k], [x - 7 * k, y - 28 * k]], c); limb([[x - 5 * k, y - 21 * k], [x + 5 * k, y - 21 * k]], '#8a6a44', 2.2 * k); };
  /** 一堆财物：布、粮、罐、金银 */
  const goods = (x, y, k = 1) => put(x, y, k, () => { oval(2, 1, 66, 7, 'rgba(40,26,34,.2)'); sack(-44, 0, 1.1); sack(-22, 2, 1.2, '#cdb27c'); for (let n = 0; n < 4; n++) box(-6, -9 - n * 8, 36, 8, ['#b8433a', '#e0b060', '#4f8a8f', '#8a5a8a'][n], 3); jar(42, 2, 0.95); jar(56, 4, 0.7, '#a8623a'); box(-14, -4, 26, 9, '#8a6442', 2); for (let n = 0; n < 7; n++) oval(-10 + n * 3.6, -5 - (n % 2) * 2.4, 3.2, 2.6, n % 3 ? '#f4c95a' : '#e6e6ea'); });
  /** 所多玛，和第 13 章同一座城。(x, y) 是城门脚下；shut 门关上多少 */
  const city = (x, y, k, lit = 0, shut = 0) => put(x, y, k, () => {
    if (lit > 0.02) glow(40, -60, 230, 0.4 * lit, '255,150,80'); const a = mix([205, 176, 134], [92, 66, 84], lit), b = mix([180, 150, 110], [70, 50, 72], lit), w = mix([84, 62, 50], [255, 206, 130], lit);
    box(-28, -76, 236, 30, b); for (const [u, v, W, H] of [[-30, -84, 44, 50], [16, -104, 50, 70], [70, -92, 44, 60], [116, -112, 46, 78], [164, -86, 44, 56], [-8, -124, 34, 50], [92, -132, 34, 50]]) { box(u, v, W, H, v < -120 ? b : a); box(u - 3, v - 4, W + 6, 6, b, 1); box(u + 8, v + 14, 7, 9, w, 1); box(u + W - 17, v + 14, 7, 9, w, 1); }
    box(-62, -52, 280, 54, b); for (let n = 0; n < 18; n++) box(-62 + n * 16, -59, 9, 8, b); for (const u of [-70, -22, 40, 204]) { box(u, -78, 26, 80, a); for (const q of [0, 9, 18]) box(u + q, -85, 6, 8, a); } box(4, -44, 36, 46, w, 3);
    if (shut > 0.02) for (const s of [0, 1]) { const W = 18 * shut, x0 = s ? 40 - W : 4; box(x0, -44, W, 46, '#7a5236', 1); for (const q of [-34, -18, -4]) box(x0, q, W, 3, '#c9a26a'); }
  });
  /** 一片营火和帐篷，在山谷里 */
  const tufts = (y, n, c, o = 0, h = 6) => { for (let i = 0; i < n; i++) { const x = -500 + RN[i + o] * 1500, q = y + RN[i + o + 90] * 70; for (const d of [-3, 0, 3]) limb([[x, q], [x + d, q - h]], c, 1.6); } };
  const smoke = (x, y, now, k = 1, c = '92,74,88') => { for (let n = 0; n < 9; n++) { const u = (((n / 9 + now * 0.07) % 1) + 1) % 1; oval(x + Math.sin(u * 5 + x) * 9 * k * u + u * 16 * k, y - u * 92 * k, (6 + u * 17) * k, (5 + u * 12) * k, `rgba(${c},${0.62 * (1 - u) * cl(u * 8)})`); } };
  /** 一根绳子，从一双手到另一双手，中间垂下来 */
  const rope = (x0, y0, x1, y1, sag = 12) => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); g.strokeStyle = '#e2c48c'; g.lineWidth = 3; g.lineCap = 'round'; g.stroke(); };
  const cuffs = (x, y) => { for (const d of [-2.4, 1.6]) limb([[x + d, y - 5], [x + d, y + 5]], '#e2c48c', 2.8); };
  /** 山坡上的橡树林，和第 13 章同一处 */
  const grove = (n1) => { const a = mix([90, 132, 74], [44, 54, 78], n1), b = mix([70, 110, 62], [34, 42, 66], n1); tree(-90, 232, 1.9, a, b); tree(420, 230, 1.8, a, b); tree(60, 234, 2.3, a, b); };
  const bread = (x, y, k = 1) => { oval(x, y, 10 * k, 4.6 * k, '#c98f4a'); oval(x, y - 1.2 * k, 8 * k, 3 * k, '#e8bd78'); };
  const cup = (x, y, k = 1) => { poly([[x - 5 * k, y - 9 * k], [x + 5 * k, y - 9 * k], [x + 2.4 * k, y], [x - 2.4 * k, y]], '#b06a40'); oval(x, y - 9 * k, 5 * k, 1.8 * k, '#7a2440'); };
  const dayGround = (y, c = '#c9ab72') => { flat(y, c); tufts(y + 18, 34, '#a08f4c'); };

  return {
    /** 所多玛的城门：驴子往东走；后来城门关了 */
    gate({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [320, 40, 18], hills: ['#a893a8', '#9b86a0'] }); lens(v, 0.6, () => { flat(204, '#8fb46c'); for (const [x, y, k] of [[300, 206, 0.34], [316, 205, 0.4], [420, 206, 0.36], [436, 205, 0.4], [-160, 206, 0.4]]) house(x, y, k); for (const x of [260, 350, 380, 470, 520]) palm(x, 210, 0.4, now); });
      lens(v, 1, () => { flat(220, '#a9b56c'); poly([[-1600, 244], [100, 236], [130, 236], [2000, 242], [2000, 268], [-1600, 268]], '#e0c48c'); city(80, 238, 1.05, 0, p.shut); for (const [x, k] of [[-70, 1], [356, 0.9]]) palm(x, 232, k, now);
        if (p.go > 0.1) { const w = now * 26; for (let n = 0; n < 6; n++) { const x = (((n * 106 + w) % 640) + 640) % 640 + 96; if (n % 3 === 2) person('servant', x, 252, { step: now * 5 + n, k: 0.86 }); else { donkey(x, 256, 0.86, now + n, { load: 1, go: 1 }); sack(x - 4, 256 - 34, 0.62, '#cdb27c'); } } dust(258, now, 0.16); }
        else { donkey(196, 252, 0.8, now, { face: -1 }); donkey(236, 256, 0.8, now + 2, { face: -1 }); if (p.shut > 0.5) { guard('soldier', 60, 250, { k: 0.78 }); guard('soldier', 144, 250, { k: 0.78, face: -1 }); } }
        if (p.shut < 0.1 && p.go < 0.1) { for (const [x, y, r] of [[70, 262, 0.4], [140, 266, 0.36]]) shield(x, y, 12, r); limb([[110, 268], [170, 258]], '#8a6442', 3); }
        if (p.lot > 0.02) { box(78, 100, 84, 40, '#cdb086'); box(74, 96, 92, 7, '#b4966e'); box(98, 110, 42, 34, '#4a352c', 2); g.save(); g.beginPath(); g.rect(60, 0, 130, 143); g.clip(); person('lot', 114, 176, { k: 0.66, nod: 0.06, h1: [18, -56] }); g.restore(); box(92, 140, 54, 6, '#8a6442', 2); } });
    },
    get gateShut() { return this.gate; }, get gateOpen() { return this.gate; },
    /** 基大老玛的高台，和第 13 章同一处 */
    king({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [60, 126, 18], hills: ['#7d5a7e', '#6a4a6c'] }); lens(v, 0.6, () => { flat(206, '#7a5668'); for (const [n, w] of [[0, 150], [1, 112], [2, 76], [3, 42]]) { const y = 214 - [30, 58, 84, 108][n]; box(330 - w, y, w * 2, [30, 28, 26, 24][n], n % 2 ? '#8f6a72' : '#7f5c6a'); box(330 - w, y, w * 2, 3, '#c79a86'); } poly([[322, 106], [338, 106], [352, 214], [308, 214]], '#a87c7a'); });
      lens(v, 1, () => { box(120, 236, 1900, 700, '#8a5f62'); box(120, 230, 1900, 9, '#c99a80'); poly([[-1600, 262], [60, 262], [60, 256], [80, 256], [80, 249], [100, 249], [100, 242], [122, 242], [122, 900], [-1600, 900]], '#6e4c5c'); person('kedor', 188, 232, { face: -1, h1: [30, -70], nod: -0.03 }); guard('soldier', 256, 232, { face: -1 }); guard('soldier', 306, 232, { face: -1 }); person('servant', 62, 258, { lean: 0.6, nod: 0.2, h1: [34, -30], h2: [30, -28] }); sack(100, 246, 0.8); sack(24, 262, 0.95); goods(-50, 264, 0.8); });
    },
    /** 平原上的五个王 */
    five({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [310, 40, 18], hills: ['#a893a8', '#9b86a0'] }); lens(v, 0.65, () => { flat(206, '#8fb46c'); [[30, 0.42], [112, 0.46], [196, 0.5], [282, 0.46], [364, 0.42]].forEach(([x, k]) => { for (const [u, q] of [[-16, 0.9], [0, 1.1], [16, 0.85]]) house(x + u, 208, k * q); }); for (const x of [70, 154, 240, 324]) palm(x, 210, 0.4, now); });
      lens(v, 1, () => { dayGround(224, '#a9b56c'); [['gom', 56], ['g3', 126], ['sodom', 200], ['g4', 272], ['g5', 342]].forEach(([w, x], i) => person(w, x, 244, { face: 1, nod: 0.24 + 0.05 * Math.sin(now + i), h1: [17, -46], h2: [13, -44] })); });
    },
    /** 路空着 */
    empty({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [300, 140, 20], hills: ['#8a6480', '#75566c'] }); lens(v, 1, () => { flat(218, '#a4826a'); poly([[60, 900], [330, 900], [262, 236], [250, 219], [246, 219], [232, 236]], '#d6ad86'); bush(120, 240, 0.8, '#7d7a52'); bush(356, 232, 0.6, '#7d7a52'); rock(300, 250, 0.8); person('man', 116, 252, { h1: [17, -88], k: 0.96 }); sheep(66, 254, 0.8, now, '#f2ead9', 1, 1); sheep(40, 262, 0.8, now + 2, '#f2ead9', 1, 1); for (let n = 0; n < 5; n++) { const x = 236 + n * 9 + Math.sin(now + n) * 2, y = 232 + n * 11; oval(x, y, 3 + n, 1.4, 'rgba(110,74,60,.3)'); } dust(240, now * 0.6, 0.1); });
    },
    /** 四个王带着兵，从右边来 */
    army({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [350, 130, 22], hills: ['#8a5a6a', '#74495c'] }); lens(v, 0.75, () => { flat(212, '#94685a'); for (let r = 0; r < 3; r++) for (let n = 0; n < 26; n++) { const x = 190 + n * 17 + r * 7, y = 214 + r * 7; soldier(x + Math.sin(now * 5 + n) * 0.8, y + Math.abs(Math.sin(now * 5 + n + r)) * -1.2, 1.15, r % 2 ? '#6b2b32' : '#4c3a58', '#7a4c38'); } dust(222, now * 2, 0.3, '236,176,130'); });
      lens(v, 1, () => { flat(226, '#a87a5c'); const st = now * 5.4; [['k4', 336, '#c98a4a'], ['k3', 270, '#4f9a90'], ['k2', 206, '#6a62a8'], ['kedor', 126, '#c2413c']].forEach(([w, x, c], i) => { flag(x + 26, 250, 148, c, now, -1); person(w, x, 250, { face: -1, step: st + i * 1.4, h1: [20, -52] }); if (i < 3) person('soldier', x + 30, 254, { face: -1, step: st + i + 0.7, h1: [4, -62] }); }); for (let n = 0; n < 4; n++) guard('soldier', 404 + n * 46, 250 + (n % 2) * 6, { face: -1, step: st + n }); dust(262, now * 2, 0.26, '244,196,150'); });
    },
    /** 东边的高地：尘土往南（往左）走，走到哪里，哪里起烟 */
    high({ s, now, p }) {
      const v = cam(p, now), u = cl(s / 8.2), x0 = lerp(430, -30, u); S.wash(['#4a3a60', '#a0607a', '#e89a70']); lens(v, 0.4, () => ridge(168, 30, '#7d587a', 0.012, 2));
      lens(v, 1, () => { const Y = (x) => 196 + Math.sin(x * 0.014) * 14 + Math.sin(x * 0.041) * 4, q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 16) q.push([x, Y(x)]); q.push([1900, 900]); poly(q, '#93624f'); poly([[-1500, 900], [-1500, 262], [0, 268], [200, 256], [420, 266], [1900, 258], [1900, 900]], '#6f8f5c'); g.beginPath(); g.moveTo(-1500, 280); g.bezierCurveTo(-200, 262, 300, 296, 1900, 272); g.strokeStyle = '#d9a684'; g.lineWidth = 6; g.stroke();
        [372, 288, 204, 120, 36].forEach((x, i) => { const on = ramp(x0, x + 6, x - 34) * (x0 < x + 6 ? 1 : 0), y = Y(x) + 3; fade(1, () => { for (const [d, k] of [[-15, 0.42], [2, 0.54], [19, 0.4]]) house(x + d, y, k, 0, mix([222, 188, 146], [96, 66, 70], on), mix([190, 154, 116], [76, 50, 58], on)); if (on < 0.4) flag(x + 2, y - 28, 20, '#f0dca0', now, 1); }); if (on > 0.05) fade(on, () => { glow(x, y - 12, 34, 0.5, '255,140,70'); smoke(x, y - 18, now, 0.9); }); });
        for (let n = 0; n < 26; n++) { const x = x0 + 14 + n * 4.4, y = Y(x) + 9 + (n % 3) * 5; soldier(x, y, 0.72, n % 2 ? '#5b2330' : '#3b2e4a', '#6d4334'); } for (let n = 0; n < 4; n++) flag(x0 + 12 + n * 20, Y(x0 + 12 + n * 20) + 8, 34, ['#c2413c', '#6a62a8', '#4f9a90', '#c98a4a'][n], now, -1); for (let n = 0; n < 8; n++) oval(x0 + 40 + n * 13, Y(x0 + 40 + n * 13) + 12, 20, 6, 'rgba(240,190,150,.28)'); });
    },
    /** 城墙上看烟的人。n 几处烟，back 烟往这边来 */
    wall({ now, p }) {
      const v = cam(p, now), b = p.back; sky('dusk', v, now, { sun: [60, 130, 18], hills: null }); lens(v, 0.55, () => { ridge(196, 32, '#7a5674', 0.01, 2); [[330, 0.8], [296, 0.9], [262, 1], [236, 1.1]].forEach(([x, k], i) => { const a = ramp(p.n, i + 0.2, i + 0.9); fade(a * (1 - b * (i < 3 ? 0.5 : 0)), () => smoke(x, 182, now + i, k)); }); fade(b, () => { smoke(276, 206, now, 1.4, '74,56,72'); smoke(312, 210, now + 3, 1.5, '74,56,72'); glow(294, 206, 60, 0.6, '255,130,70'); }); flat(210, '#7f8a5c'); });
      lens(v, 1, () => { [['elder', 34, -0.02], ['man2', 84, 0], ['woman', 132, 0.02], ['lot', 182, 0], ['woman2', 232, 0]].forEach(([w, x, n], i) => person(w, x, 246, { nod: n, h1: i === 1 ? [40, -78] : i === 3 ? [lerp(10, 16, b), lerp(-44, -58, b)] : i === 2 ? [9, -62] : [12, -44], lean: 0.04 })); person('child', 206, 252, { k: 0.6, h1: [22, -72] }); box(-1600, 236, 1870, 700, '#c2a67c'); box(-1600, 236, 1870, 5, '#e2c89c'); for (let n = -12; n < 7; n++) box(n * 46 - 14, 218, 26, 20, '#c2a67c', 1); for (let n = 0; n < 34; n++) box(-280 + RN[n] * 530, 250 + RN[n + 40] * 70, 22, 3, 'rgba(100,74,50,.22)', 1); box(258, 206, 22, 700, '#a88c66'); });
    },
    /** 西订谷：左边五个王，右边四个王，中间是黑坑 */
    siddim({ now, p }) {
      const v = cam(p, now); sky('storm', v, now, { sun: null, hills: ['#4b4a5c', '#454254'] }); lens(v, 0.7, () => { box(-1600, 200, 3600, 60, '#5b7688'); for (let n = 0; n < 24; n++) { const x = -260 + n * 42; limb([[x, 205 + (n % 3) * 4], [x + 18, 205 + (n % 3) * 4]], '#8fa6b0', 1.6); } });
      lens(v, 1, () => { flat(216, '#8d7a64'); for (const [x, y, r] of [[176, 238, 20], [214, 252, 26], [240, 232, 15], [150, 262, 18], [262, 262, 22], [196, 226, 11]]) { oval(x, y, r + 4, (r + 4) * 0.34, '#6d5c4c'); oval(x, y, r, r * 0.32, '#17131c'); }
        for (let r = 0; r < 3; r++) for (let n = 0; n < 13; n++) { soldier(110 - n * 15 - r * 6, 222 + r * 7, 1.1, r % 2 ? '#4f7488' : '#7f8f5a', '#a0653f'); soldier(292 + n * 15 + r * 6, 222 + r * 7, 1.1, r % 2 ? '#6b2b32' : '#4c3a58', '#7a4c38'); }
        [['g5', -56, '#e6cf90'], ['g4', -16, '#c98ab0'], ['g3', 24, '#a9b864'], ['gom', 64, '#e0a860'], ['sodom', 106, '#8fc0d8']].forEach(([w, x, c], i) => { flag(x - 16, 252, 142, c, now, 1); person(w, x, 254, { h1: [14, -58], nod: 0.02 + 0.03 * Math.sin(now * 2 + i) }); }); [['kedor', 296, '#c2413c'], ['k2', 338, '#6a62a8'], ['k3', 380, '#4f9a90'], ['k4', 422, '#c98a4a']].forEach(([w, x, c]) => { flag(x + 16, 252, 146, c, now, -1); person(w, x, 254, { face: -1, h1: [16, -52] }); }); dust(262, now, 0.12, '200,190,180'); });
    },
    /** 沥青坑：地上一个个黑洞；所多玛王掉了进去 */
    pit({ s, now, p }) {
      const v = cam(p, now), f = p.fall; sky('storm', v, now, { sun: null, hills: ['#4b4a5c', '#454254'] });
      const hole = (x, y, r) => { oval(x, y, r + 7, (r + 7) * 0.32, '#6a5848'); oval(x, y, r, r * 0.3, '#15111a'); for (let n = 0; n < 3; n++) { const u = (((RN[n + Math.round(r)] + now * 0.25) % 1) + 1) % 1, q = Math.sin(Math.PI * u) * 4; oval(x + (n - 1) * r * 0.42, y + (n % 2) * 3, q * 1.4, q, '#3a3240'); oval(x + (n - 1) * r * 0.42 - q * 0.4, y - q * 0.4 + (n % 2) * 3, q * 0.4, q * 0.3, '#8d8398'); } };
      lens(v, 1, () => { flat(212, '#8d7a64'); tufts(224, 20, '#6f654c'); hole(96, 226, 22); hole(330, 224, 26);
        if (f > 0.02) { for (let n = 0; n < 7; n++) { const x = 330 - ramp(s, 0, 6) * 300 + n * 40; person(['servant', 'man', 'brother2', 'soldier', 'brother', 'man2', 'servant'][n], x, 220, { face: -1, k: 0.62, step: now * 9 + n, lean: 0.24, h1: [22, -70] }); } }
        // 坑沿后半在人后面，前半盖住人
        const k = ramp(s, 1, 2.6), x = lerp(306, 236, ramp(s, 0, 1.4)); oval(234, 244, 62, 19, '#6a5848'); oval(234, 244, 54, 16, '#15111a'); if (f > 0.02) { g.save(); g.beginPath(); g.rect(-400, -400, 1400, 646); g.ellipse(234, 245, 53, 15, 0, 0, Math.PI); g.clip(); const y = 246 + k * 52; person('sodom', x, y, { face: -1, step: k > 0.05 ? null : now * 10, lean: lerp(0.26, -0.1, k), h1: [lerp(24, 26, k), lerp(-66, -104 + Math.sin(now * 6) * 4, k)], h2: [lerp(16, -18, k), lerp(-60, -106 - Math.sin(now * 6) * 4, k)] }); g.restore(); if (k > 0.6) { shield(300, 262, 15, 0.36); limb([[150, 266], [206, 274]], '#8a6442', 3.4); } }
        else hole(234, 244, 50); hole(110, 278, 40); hole(372, 270, 34); });
    },
    /** 往山里逃 */
    flee({ now, p }) {
      const v = cam(p, now); sky('storm', v, now, { sun: null, hills: ['#565468', '#4b495c'] }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 90], [-200, 96], [-60, 130], [70, 186], [180, 224], [340, 234], [1900, 232], [1900, 900]], '#82705e'); poly([[-1500, 900], [-1500, 170], [-140, 176], [20, 224], [180, 252], [1900, 256], [1900, 900]], '#94806a');
        const Y = (x) => (x > 180 ? 236 : x > 70 ? lerp(190, 228, (x - 70) / 110) : lerp(134, 190, cl((x + 60) / 130))); for (let n = 0; n < 9; n++) { const x = 330 - n * 42 - ((now * 9) % 30), y = Y(x) + 8; person(['man', 'servant', 'brother2', 'man2', 'servant', 'brother', 'man', 'servant', 'brother2'][n], x, y, { face: -1, k: lerp(0.9, 0.36, n / 8), step: now * 9 + n, lean: 0.28, h1: [24, -66] }); }
        for (const [x, y, r] of [[230, 262, 14], [300, 274, 16], [120, 254, 11], [366, 262, 13]]) shield(x, y, r, 0.38); for (const [x, y, d] of [[160, 270, 8], [250, 280, -10], [336, 256, 12]]) { limb([[x, y], [x + 56, y + d]], '#8a6442', 3.2); poly([[x + 55, y + d - 4], [x + 68, y + d * 1.2], [x + 55, y + d + 4]], '#d8d4dc'); } dust(250, now * 2, 0.2, '200,186,170'); });
    },
    /** 兵把东西往外搬 */
    loot({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: null }); lens(v, 0.8, () => { for (const [x, k] of [[-190, 1.6], [-70, 1.8], [50, 1.6], [168, 1.9], [290, 1.7], [410, 1.8], [530, 1.6]]) { house(x, 224, k, 0, '#c99f7c', '#a87e62'); } });
      lens(v, 1, () => { flat(222, '#a87c60'); for (const [x, y] of [[36, 246], [286, 250]]) put(x, y, 1, () => jar(0, 0, 0.9), 1.4); const w = now * 30; for (let n = 0; n < 5; n++) { const x = (((n * 118 + w) % 590) + 590) % 590 - 90; if (n === 2) { donkey(x, 254, 1, now, { load: 1, go: 1 }); sack(x - 4, 216, 0.7); } else { person(n % 2 ? 'soldier' : 'servant', x, 250 + (n % 2) * 5, { step: now * 5.4 + n, lean: 0.18, h1: [6, -80] }); sack(x - 13, 250 - 68 + (n % 2) * 5, 1, ['#d9c08c', '#b8433a', '', '#cdb27c', '#4f8a8f'][n]); } } limb([[330, 262], [360, 268]], '#b98d5a', 3); dust(262, now, 0.18, '240,196,150'); });
    },
    /** 被带走的人：一根绳子一个连着一个，往右（北）走 */
    rope({ now, p }) {
      const v = cam(p, now), W = 900, X = (x) => ((((x - now * 22) % W) + W) % W) - 300; sky('dusk', v, now, { sun: [40, 130, 20], hills: ['#8a5f78', '#75506a'] }); lens(v, 1, () => { flat(220, '#9a7158'); poly([[-1600, 238], [2000, 238], [2000, 266], [-1600, 266]], '#c49674'); for (let n = 0; n < 12; n++) { const x = X(n * 75); if (n % 2) rock(x, 232, 0.5); else oval(x, 274, 14, 3, '#7f5a48'); }
        const st = now * 4.6; for (const [x, k] of [[470, 0.95], [396, 0.95]]) { donkey(x, 250, k, now + x, { load: 1, go: 1 }); sack(x - 4, 214, 0.66); } guard('soldier', 330, 250, { step: st, nod: 0.02 });
        const P = [['woman', 268], ['lot', 200], ['man', 132], ['woman2', 66], ['elder', 0], ['brother2', -66]]; const Hx = (x) => x + 21; const hy = (i) => 250 - 47 + Math.sin(st + i * 1.3) * 1.2; rope(Hx(268), hy(0), 322, 200, 5); P.forEach(([w, x], i) => { person(w, x, 250, { step: st + i * 1.3, nod: 0.26, lean: 0.06, h1: [21, -47 + Math.sin(st + i * 1.3) * 1.2], h2: [20, -44] }); }); P.forEach(([, x], i) => { cuffs(x + 17, hy(i)); if (i < P.length - 1) rope(P[i + 1][1] + 21, hy(i + 1), x + 9, hy(i) + 4, 7); }); for (let n = 0; n < 6; n++) sheep(-130 - n * 28, 250 + (n % 2) * 6, 0.8, now * 2 + n, '#a97c50'); guard('soldier', -320, 252, { step: st + 2 }); dust(262, now, 0.18, '244,196,150'); });
    },
    /** 橡树底下：亚伯兰和三个邻居；逃出来的人从右边跑来 */
    oaks({ s, now, p, B }) {
      const v = cam(p, now), late = p.alone > 0.5; sky(late ? 'dusk' : 'day', v, now, { sun: late ? [60, 140, 18] : [330, 50, 18], hills: late ? ['#80587a', '#6a4866'] : ['#b0a294', '#a59078'] }); lens(v, 1, () => { flat(222, late ? '#8f6c60' : '#b8a664'); tufts(240, 30, late ? '#7a6450' : '#929650', 10); grove(late ? 0.6 : 0); tent(-10, 240, 0.95, late ? 1 : 0); 
        const c = p.come, run = c < 0.95 && B.p.come > 0 && s < 3.2, x = lerp(470, 276, c), t = p.tell, up = p.up;
        [['mamre', 60], ['eshcol', 104], ['aner', 146]].forEach(([w, q], i) => person(w, q, 246 + i * 3, { sit: 1 - ramp(up, 0.3, 0.9), seat: 20, nod: 0.05 + 0.05 * Math.sin(now * 1.2 + i), h1: up > 0.4 ? [14, -46] : [24, -34] })); if (up < 0.6) for (const q of [60, 104, 146, 206]) fade(1 - up * 1.6, () => rock(q - 4, 250, 0.72));
        limb([[lerp(233, 228, up), 168], [lerp(233, 228, up), 250]], '#7a4f34', 3); person('abraham', 206, 250, { sit: 1 - up, seat: 20, h1: [lerp(27, 22, up), lerp(-42, -52, up)], nod: lerp(0.06, 0.12, t) });
        if (c > 0.02) person('runner', x, 252, { face: -1, step: run ? now * 11 : null, sit: 0.92 * ramp(t, 0.1, 0.8), seat: 18, lean: run ? 0.26 : 0.3 + Math.sin(now * 5) * 0.03, nod: run ? 0 : 0.12, h1: run ? [26, -66] : t > 0.4 ? [32, -44] : [18, -40] }); if (run) dust(258, now * 2, 0.18); });
    },
    get oaksHome() { return this.oaks; },
    /** 三百一十八个人 */
    muster({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 0.2, 4.6); sky('dusk', v, now, { sun: [70, 130, 20], hills: ['#80587a', '#6a4866'] }); lens(v, 1, () => { flat(210, '#8f6c60'); grove(0.55); for (let r = 0; r < 6; r++) for (let n = 0; n < 18; n++) { const a = cl(u * 7.4 - r - n * 0.04), x = 168 + n * 20 + (r % 2) * 9; if (a > 0.05) fade(a, () => soldier(x, 212 + r * 5.6, 1 + r * 0.1, r % 2 ? '#d8c9a8' : '#b5a582', '#94603d')); }
        ['herd', 'herd2', 'herd', 'herd2', 'herd', 'herd2'].forEach((w, i) => guard(w, 208 + i * 42, 256 + (i % 2) * 6, { face: -1, a: cl(u * 7 - 5 - i * 0.2) })); [['mamre', 26], ['eshcol', -16], ['aner', -58]].forEach(([w, x], i) => guard(w, x, 252 + i * 3)); abram(106, 254, { nod: -0.02 }); });
    },
    /** 往北追：山一重一重，日夜换了又换 */
    chase({ s, now, p }) {
      const v = cam(p, now), n1 = 0.5 - 0.5 * Math.cos(cl(s / 8.4) * TAU * 1.5); sky('dusk', v, now, { sun: [310, 70, 17], hills: null }); fade(n1, () => sky('night', v, now, { sun: [310, 70, 13], hills: null })); lens(v, 0.4, () => ridge(196, 44, mix([125, 88, 122], [44, 50, 98], n1), 0.012, now * 0.18)); lens(v, 0.65, () => ridge(214, 28, mix([106, 72, 102], [34, 38, 78], n1), 0.015, now * 0.4));
      lens(v, 1, () => { const Y = (x) => 236 + Math.sin(x * 0.012 + now * 0.7) * 9, q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, Y(x)]); q.push([1900, 900]); poly(q, mix([143, 104, 88], [40, 42, 70], n1)); const st = now * 7; abram(300, Y(300) + 4, { step: st, lean: 0.12 }); ['mamre', 'eshcol', 'aner', 'herd', 'herd2', 'herd', 'herd2', 'herd', 'herd2'].forEach((w, i) => { const x = 252 - i * 42; guard(w, x, Y(x) + 5 + (i % 2) * 4, { step: st + i * 1.1, lean: 0.1 }); }); dust(258, now * 2, 0.16 * (1 - n1)); });
    },
    /** 夜里的营：满山谷的火。split 分成三队摸过去，lit 火把亮，run 营里的人跑 */
    camp({ s, now, p }) {
      const v = cam(p, now), L = p.lit, sp = p.split, rn = p.run; sky('night', v, now, { sun: null, hills: ['#262a55', '#1e2148'], y: 176 });
      const low = sp > 0.02, FR = [[150, 206], [186, 198], [222, 210], [262, 200], [300, 208], [340, 199], [376, 210], [170, 222], [214, 226], [256, 220], [302, 226], [350, 222], [396, 226], [420, 204], [130, 220]];
      lens(v, 0.85, () => { flat(182, '#23264a'); FR.forEach(([x, y], i) => { if (i % 2) tent(x + 16, y, 0.2, 0.4 * (1 - L)); }); FR.forEach(([x, y], i) => { glow(x, y - 3, 20, 0.6, '255,160,80'); oval(x, y - 3, 2.4, 4 + Math.sin(now * 7 + i), '#ffd98a'); }); });
      if (rn > 0.02) lens(v, 0.85, () => { for (let n = 0; n < 15; n++) { const u = ramp(s, 0.8, 6.6), x = 170 + RN[n] * 190 + u * (170 + RN[n + 30] * 120), y = 204 + RN[n + 60] * 26; person(['soldier', 'servant', 'brother2'][n % 3], x, y, { k: 0.3, step: now * 11 + n, lean: 0.3, h1: [26, -76], h2: [-4, -84] }); } person('kedor', 250 + ramp(s, 1, 6.6) * 160, 228, { k: 0.38, step: now * 11, lean: 0.3, h1: [26, -70] }); });
      // 三队人：左上、左下、右下往里围
      if (low) lens(v, 0.95, () => { const m = sp; const G = [[lerp(-20, 78, m), lerp(200, 206, m), 1], [lerp(40, 150, m), lerp(262, 248, m), 1], [lerp(480, 396, m), lerp(262, 250, m), -1]]; for (const [x, y, f] of G) for (let n = 0; n < 7; n++) { const px = x - f * n * 13 + f * rn * 26, py = y + (n % 3) * 6; person(n % 2 ? 'herd2' : 'herd', px, py, { k: 0.4, face: f, step: now * (L > 0.1 ? 9 : 5) + n, lean: lerp(0.5, 0.16, L), h1: L > 0.1 ? [16, -92] : [22, -52] }); if (L > 0.05) { const tx = px + f * 7, ty = py - 40; limb([[tx, ty + 4], [tx, ty - 8]], '#8a6442', 2); if (n % 2 === 0) glow(tx, ty - 12, 34 * L, 0.75 * L, '255,170,80'); oval(tx, ty - 12, 3 * L, 6 * L + Math.sin(now * 9 + n), '#ffdf9a'); } } });
      if (L < 0.5) lens(v, 1, () => { const a = low ? 260 + sp * 40 : 260; poly([[-1500, 900], [-1500, 226 + sp * 60], [-40, 226 + sp * 60], [80, 236 + sp * 60], [170, a], [230, 300 + sp * 40], [280, 900]], '#14163a'); if (sp < 0.6) { const y = 240 + sp * 70; g.save(); g.translate(84, y); person('abraham', 0, 0, { sit: 1, seat: 15, lean: 0.6, nod: -0.3, h1: [34, -14], h2: [30, -12] }); g.restore(); for (const [w, x] of [['mamre', 30], ['herd', -16]]) person(w, x, y - 6, { sit: 1, seat: 15, lean: 0.55, nod: -0.25, h1: [32, -14] }); } });
    },
    get campLit() { return this.camp; },
    /** 一直追过大马士革 */
    far({ now, p }) {
      const v = cam(p, now); S.wash(['#1a2350', '#4a4478', '#a8688a', '#f0a878']); lens(v, 0.12, () => stars(0.5, now)); lens(v, 0.4, () => { ridge(190, 50, '#4a4476', 0.01, 2); poly([[150, 200], [250, 150], [310, 102], [372, 148], [480, 200]], '#5d5488'); poly([[250, 150], [310, 102], [372, 148], [330, 140], [308, 126], [286, 142]], '#e8dce8'); }); lens(v, 0.6, () => { flat(206, '#5a4a70'); for (const [x, k] of [[150, 0.42], [170, 0.5], [192, 0.44], [212, 0.52], [234, 0.42]]) house(x, 208, k, 0.8, '#8f7890', '#75607c'); for (const x of [136, 252, 268]) palm(x, 209, 0.4, now); });
      lens(v, 1, () => { flat(222, '#4b3d60'); const go = now * 9; for (let n = 0; n < 6; n++) person(n % 2 ? 'soldier' : 'brother2', 346 + n * 26, 232 + (n % 3) * 4, { k: 0.52, step: go + n, lean: 0.3, h1: [24, -70] }); for (const [x, d] of [[250, 4], [292, 10]]) shield(x, 262 + d, 11, 0.38); ['herd', 'herd2', 'herd', 'herd2', 'mamre', 'aner'].forEach((w, i) => { const x = 150 - i * 38, y = 252 + (i % 2) * 6; person(w, x, y, { k: 0.84, step: go * 0.9 + i, lean: 0.2, h1: [16, -88] }); limb([[x + 13, y - 70], [x + 13, y - 92]], '#8a6442', 3); if (i % 2 === 0) glow(x + 13, y - 98, 40, 0.6, '255,170,80'); oval(x + 13, y - 98, 4, 8 + Math.sin(now * 9 + i), '#ffdf9a'); }); abram(206, 256, { k: 0.88, step: go * 0.8, lean: 0.16 }); dust(262, now * 2, 0.16, '220,170,170'); });
    },
    /** 天亮：一排坐着的人，手还捆着。亚伯兰一个一个看过去 */
    dawn({ s, now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [300, 140, 20], hills: ['#8f7590', '#7d6480'] }); lens(v, 0.8, () => { flat(214, '#a88a76'); for (const [x, k] of [[-60, 0.5], [120, 0.46], [420, 0.5]]) { tent(x, 220, k); smoke(x + 50, 222, now, 0.5, '150,130,140'); } });
      lens(v, 1, () => { flat(224, '#b8957a'); const kn = p.kneel, ct = ramp(p.cut, 0.35, 0.8); [['woman2', 20, 1], ['elder', 66, 1], ['woman', 112, 1], ['brother2', 158, 1]].forEach(([w, x], i) => { person(w, x, 236, { sit: 1, seat: 11, legs: 'cross', nod: 0.24, h1: [20, -20], h2: [18, -18] }); cuffs(x + 18, 216); if (i) rope(x - 27, 217, x - 8, 218, 3); }); person('child', 88, 240, { k: 0.62, sit: 1, seat: 11, legs: 'cross', nod: 0.2 });
        const lx = 318, done = ct > 0.9; person('lot', lx, 246, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: lerp(0.36, -0.12, ramp(p.walk, 0.86, 1)) + 0.1 * kn, h1: [lerp(24, 26, ct), -24], h2: [lerp(22, 14, ct), lerp(-22, -20, ct)] }); if (ct < 0.6) cuffs(lx - 22, 223); else { limb([[lx - 30, 247], [lx - 20, 250], [lx - 8, 247], [lx + 4, 250]], '#e2c48c', 3); } if (ct < 0.6) rope(lx - 21, 226, lx + 46, 246, 5); person('servant', 386, 244, { face: -1, sit: 1, seat: 11, legs: 'cross', nod: 0.3, h1: [20, -20] }); cuffs(368, 224);
        const x = lerp(-30, 262, p.walk), st = p.walk < 0.97 && B.p.walk > 0 && s < 3.2 && kn < 0.02 ? now * 5 : null; abram(x, 256, { cane: kn > 0.05 ? 0 : 1, step: st, sit: kn, seat: 17, lean: 0.24 * kn, nod: 0.24 + 0.04 * kn, ...(kn > 0.05 ? { h1: [lerp(22, 34, kn), lerp(-52, -32 + (ct > 0.02 && ct < 0.9 ? Math.sin(now * 12) * 2 : 0), kn)], h2: [lerp(10, 30, kn), lerp(-40, -26, kn)] } : {}) });
        if (kn > 0.4 && !done) { const hx = x + 34, hy = 256 - 33; poly([[hx, hy - 2.4], [hx + 15, hy - 5], [hx + 15, hy - 1], [hx, hy + 1.6]], '#e6e6ea'); } });
    },
    /** 回去的长队，往左 */
    back({ now, p }) {
      const v = cam(p, now), W = 1000, X = (x) => ((((x + now * 18) % W) + W) % W) - 330; sky('day', v, now, { sun: [80, 44, 18], hills: ['#b0a294', '#a59078'] }); lens(v, 1, () => { dayGround(216); poly([[-1600, 238], [2000, 238], [2000, 268], [-1600, 268]], '#e0c694'); for (let n = 0; n < 9; n++) rock(X(n * 111), 230, 0.5); const st = now * 4.4; abram(60, 252, { face: -1, step: st }); person('lot', 112, 252, { face: -1, step: st + 1.4, nod: 0.18 }); person('woman', 160, 254, { face: -1, step: st + 0.5 }); person('child', 186, 256, { face: -1, k: 0.62, step: st * 1.4, h1: [22, -72] }); donkey(236, 254, 0.96, now, { face: -1, load: 1, go: 1 }); sack(240, 216, 0.7); person('elder', 292, 254, { face: -1, step: st + 2 }); guard('herd', 336, 252, { face: -1, step: st + 2.6 }); donkey(396, 254, 0.96, now + 1, { face: -1, load: 1, go: 1 }); person('woman2', 450, 254, { face: -1, step: st + 1 }); guard('herd2', 494, 252, { face: -1, step: st + 3 }); for (let n = 0; n < 9; n++) sheep(540 + n * 24, 252 + (n % 2) * 7, 0.8, now * 2 + n, '#a97c50', -1); person('mamre', 8, 254, { face: -1, step: st + 0.8 }); person('eshcol', -38, 256, { face: -1, step: st + 2.1 }); person('aner', -82, 254, { face: -1, step: st + 3 }); dust(264, now, 0.16); });
    },
    /** 王谷：左边所多玛王，中间麦基洗德，右边亚伯兰和跟他去的人；地上一堆财物 */
    vale({ now, p }) {
      const v = cam(p, now), late = p.late > 0.5; sky(late ? 'dusk' : 'noon', v, now, { sun: late ? [70, 136, 20] : [90, 50, 18], hills: late ? ['#8a6480', '#75566c'] : ['#b0a08c', '#a5926e'] }); lens(v, 0.55, () => { ridge(208, 38, late ? '#6f5070' : '#b09c70', 0.01, 1); for (const [x, y, k] of [[90, 178, 0.36], [106, 174, 0.42], [124, 175, 0.36], [140, 178, 0.32]]) house(x, y, k, late ? 0.8 : 0); });
      lens(v, 1, () => { dayGround(222, late ? '#a07a62' : '#c4b070'); const m = p.mel, eat = p.eat, b = p.bless, hd = p.hands, gv = p.give, sd = p.sod, th = p.thread, of = p.offer;
        // 右边坐着、站着的人
        [['lot', 292], ['herd', 338], ['herd2', 384], ['mamre', 430], ['woman', 470]].forEach(([w, x], i) => { const e = ramp(eat, 0.1, 0.9); person(w, x, 246 + (i % 2) * 8, { face: -1, sit: e, seat: 13, legs: 'front', nod: 0.08 + 0.06 * e - 0.1 * p.young, h1: e > 0.4 ? [lerp(20, 17, Math.sin(now * 1.6 + i) * 0.5 + 0.5), lerp(-34, -50, Math.sin(now * 1.6 + i) * 0.5 + 0.5)] : [12, -44] }); if (e > 0.6) { const u = Math.sin(now * 1.6 + i) * 0.5 + 0.5, hx = x - lerp(20, 17, u), hy = 246 + (i % 2) * 8 + lerp(-34, -50, u); if (i % 2) cup(hx - 3, hy + 3, 0.9); else bread(hx - 3, hy - 2, 0.8); } });
        if (eat > 0.3) fade(eat, () => { poly([[250, 262], [330, 262], [342, 274], [238, 274]], '#e9dcc0'); bread(262, 266, 1); bread(278, 268, 1); bread(296, 266, 1); jar(318, 272, 0.62); });
        // 财物
        goods(160, 262, 0.92); if (gv > 0.02 && !late) { fade(gv, () => { sack(lerp(140, 84, gv), 262, 1); sack(lerp(150, 64, gv), 266, 0.9, '#cdb27c'); for (const x of [40, 56]) sheep(x, 262, 0.8, now, '#f2ead9', -1); }); }
        // 麦基洗德：捧着饼和酒，后来举手祝福
        if (!late) { const x = 126, h1 = b > 0.3 ? [lerp(27, 32, b), lerp(-56, -96, b)] : gv > 0.3 ? [28, -56] : [27, -56], h2 = b > 0.3 ? [lerp(20, 24, b), lerp(-50, -100, b)] : [20, -52]; person('mel', x, 250, { h1, h2, nod: 0.02 }); if (b < 0.25 && eat < 0.5) { oval(x + 27, 250 - 60, 15, 4, '#8a6442'); bread(x + 23, 250 - 65, 0.9); bread(x + 32, 250 - 66, 0.8); jar(x + 45, 251, 0.8, '#8a4a5a'); } }
        // 所多玛王
        person('sodom', lerp(22, 108, sd), 252, { h1: of > 0.05 ? [lerp(12, 38, of), lerp(-44, -66, of)] : [12, -44], h2: of > 0.05 ? [lerp(8, 22, of), lerp(-42, -40, of)] : undefined, nod: 0.06 }); for (const [x, y, r] of [[-8, -20, 5], [6, -34, 4], [-3, -58, 3.4]]) oval(lerp(22, 108, sd) + x, 252 + y, r, r * 0.8, 'rgba(30,24,34,.55)');
        // 亚伯兰
        const ot = p.oath, own = hd > 0.05 || th > 0.05 || ot > 0.05 || eat > 0.5 || b > 0.4; const tw = Math.sin(now * 1.4) * 1.2, bow = b * (1 - hd);
        abram(216, 252, { face: -1, cane: own ? 0 : 1, nod: 0.02 + 0.26 * bow + 0.42 * hd + 0.4 * th - 0.1 * ot, lean: 0.08 * bow + 0.1 * th, ...(own ? { h1: ot > 0.05 ? [lerp(14, 14, ot), lerp(-44, -112, ot)] : th > 0.05 ? [lerp(14, 32, th), lerp(-44, -46 + tw, th)] : hd > 0.05 ? [lerp(14, 27, hd), lerp(-44, -52, hd)] : [15, -46], h2: hd > 0.05 ? [lerp(12, 20, hd), lerp(-42, -47, hd)] : th > 0.05 ? [lerp(8, 17, th), lerp(-42, -50, th)] : [12, -44] } : {}) });
        if (own) { limb([[246, 170], [252, 254]], '#7a4f34', 3); }
        if (th > 0.3) fade(ramp(th, 0.3, 0.8), () => { const hx = 216 - 33, hy = 252 - 46 + tw; g.beginPath(); g.moveTo(hx, hy); g.bezierCurveTo(hx - 5, hy + 9, hx + 4 + Math.sin(now * 2) * 3, hy + 17, hx - 3 + Math.sin(now * 2) * 4, hy + 30); g.strokeStyle = '#ffdf6a'; g.lineWidth = 1.3; g.lineCap = 'round'; g.stroke(); }); });
    },
    get valeLate() { return this.vale; },
    /** 麦基洗德往撒冷走远了 */
    melgo({ s, now, p }) {
      const v = cam(p, now), u = cl(s / 7), x = lerp(210, 132, u), y = lerp(244, 194, u), k = lerp(0.8, 0.24, u); sky('dusk', v, now, { sun: [110, 120, 22], hills: ['#8a6480', '#75566c'], y: 180 }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 196], [-60, 184], [60, 160], [150, 162], [240, 200], [420, 226], [1900, 232], [1900, 900]], '#8f6a60'); poly([[90, 166], [104, 166], [146, 196], [196, 226], [260, 260], [300, 330], [190, 330], [196, 262], [156, 226], [120, 194]], '#d6a888'); for (const [hx, hy, q] of [[36, 170, 0.6], [62, 164, 0.7], [90, 162, 0.78], [118, 164, 0.68], [142, 170, 0.56], [76, 176, 0.5], [106, 178, 0.52]]) house(hx, hy, q, 0.8, '#c9a088', '#a87f70'); palm(166, 176, 0.5, now); person('mel', x, y, { face: -1, k, step: now * 5 }); donkey(x + 40 * k, y + 2, k, now, { face: -1, load: 1, go: 1 }); dayGround(330, '#7a5850'); abram(346, 262, { face: -1, k: 1.1 }); });
    },
    /** 三个邻居拿自己的一份 */
    share({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 136, 20], hills: ['#8a6480', '#75566c'] }); lens(v, 1, () => { dayGround(222, '#a07a62'); goods(196, 262, 0.95); person('mamre', 262, 254, { face: -1, lean: 0.32, h1: [36, -40], h2: [30, -36] }); sack(228, 236, 0.85); person('eshcol', 316, 254, { face: 1, step: null, h1: [6, -80] }); sack(303, 186, 1, '#cdb27c'); person('aner', 366, 256, { face: 1, h1: [20, -50], h2: [16, -46] }); box(376, 196, 28, 8, '#4f8a8f', 3); box(376, 204, 28, 8, '#e0b060', 3); for (const [x, w] of [[30, 'herd'], [-14, 'herd2']]) person(w, x, 254, { nod: 0.05, h1: [12, -42] }); abram(98, 254, { h2: [lerp(20, 24, 0.5 + 0.5 * Math.sin(now)), -58], nod: 0.04 }); });
    },
    /** 往平原回去的人，往右下走 */
    part({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [40, 126, 20], hills: ['#8a6480', '#75566c'], y: 190 }); lens(v, 0.6, () => { poly([[180, 200], [1900, 194], [1900, 300], [140, 300]], '#6f8668'); g.beginPath(); g.moveTo(520, 196); g.bezierCurveTo(420, 206, 560, 214, 430, 232); g.strokeStyle = '#f0b490'; g.lineWidth = 5; g.stroke(); });
      lens(v, 0.8, () => city(400, 214, 0.36, 0.5)); lens(v, 1, () => { poly([[-1500, 900], [-1500, 232], [70, 234], [180, 240], [360, 232], [1900, 236], [1900, 900]], '#9a7460'); const st = now * 5; [['sodom', 330, 0.7], ['woman', 298, 0.72], ['lot', 236, 0.78], ['elder', 176, 0.82]].forEach(([w, x, k], i) => person(w, x, 246 + i * 2, { k, step: st + i * 1.3 })); donkey(268, 250, 0.72, now, { load: 1, go: 1 }); donkey(206, 253, 0.78, now + 1, { load: 1, go: 1 }); person('child', 318, 247, { k: 0.45, step: st * 1.3 }); dust(256, now, 0.14, '248,206,160'); abram(52, 254, {}); person('herd', 6, 254, { nod: 0.05 }); person('herd2', -36, 256, {}); });
    },
    /** 走回橡树底下 */
    home({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [60, 146, 18], hills: ['#80587a', '#6a4866'] }); lens(v, 1, () => { flat(222, '#8f6c60'); tufts(240, 30, '#7a6450', 10); grove(0.6); tent(136, 242, 1.02, 0.8); jar(212, 246, 0.7); const x = lerp(350, 262, cl(s / 5.6)), go = s < 5.6; abram(x, 250, { face: -1, step: go ? now * 4.6 : null, nod: 0.08 }); person('sarah', 188, 248, { h1: s > 4 ? [26, -58] : [14, -42] }); for (let n = 0; n < 5; n++) sheep(-60 + n * 26, 250 + (n % 2) * 8, 0.76, now + n, '#f2ead9', 1, 1); });
    },
    /** 夜里，帐篷外面 */
    night({ now, p }) {
      const v = cam(p, now), l = p.look; sky('night', v, now, { sun: [330, 40, 13], hills: ['#2c3160', '#232650'] }); lens(v, 1, () => { flat(222, '#2f3052'); tufts(240, 24, '#3f4468', 10); grove(1); tent(136, 242, 1.02, 0.55); abram(238, 250, { face: l > 0.5 ? -1 : 1, nod: lerp(-0.16, 0.14, l) }); for (let n = 0; n < 5; n++) sheep(-70 + n * 26, 250 + (n % 2) * 8, 0.76, 0, '#8f8fae', 1, 1); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
