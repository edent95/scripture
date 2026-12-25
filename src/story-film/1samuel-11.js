// 《撒母耳记上》第 11 章，「讲成故事」的写法：一个作了王还在耕田的高个子，听见墙那边的哭声；一对牛，三队人，天亮以前；打赢以后，那几个看不起他的人低着头等。
// 镜头：p 里的 cx、cy、z。扫罗比别人高出一个头（k 1.2 对 0.98）：立王以前用 saulyoung，吉甲立王以后用 saul。右眼的事只画盾牌挡住半边，不画伤；打仗只画影子和倒下的帐篷。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  nahash: { ...FOLK.man, skin: '#a56b45', hair: '#1a1216', top: '#8c2f2c', cloth: '#a83c34', shade: '#7c2826', sash: '#e0a040', edge: '#f0c46a', beard: '#1a1216', turban: '#e0b050' },
  ammon: { ...FOLK.soldier, top: '#7a3a34', cloth: '#8c4038', shade: '#642a28', sash: '#d9a24a', turban: '#b0803a' },
  elder2: { ...FOLK.elder, top: '#7f93a0', cloth: '#7f93a0', shade: '#61747f', sash: '#4a4038', wrap: '#e6e4da', band: '#4a4038' },
  scoff1: { ...FOLK.man, top: '#6a5a56', cloth: '#6a5a56', shade: '#50423f', sash: '#a8764a' }, scoff2: { ...FOLK.brother2, top: '#5a6a5c', cloth: '#5a6a5c', shade: '#445246', sash: '#b98a4a' },
};
const TALL = 1.2;

const WALL = { cx: 200, cy: 140, z: 0.7, el: 0, nh: 0, talk: 0, nt: 0, run: 0, open: 0, out: 0, fires: 1 };
const TOWN = { cx: 200, cy: 150, z: 1, sx: 236, weep: 1, hear: 0, light: 0, turn: 0 };
const HOST = { cx: 200, cy: 140, z: 0.8, msg: 0 };
const TRIAL = { cx: 200, cy: 150, z: 1, point: 0, bow: 1, saul: 0, call: 0 };
const START = {
  wallDawn: WALL, wallDay: { ...WALL, el: 1, nh: 1 }, wallDusk: WALL, wallNight: WALL, wallBattle: WALL, wallNoon: { ...WALL, fires: 0 },
  shield: { cx: 200, cy: 130, z: 1, up: 0 }, ford: { cx: 200, cy: 150, z: 1, x: 0 }, fordNight: { cx: 200, cy: 150, z: 1, x: 0 },
  field: { cx: 60, cy: 150, z: 1, x: 40, hear: 0 }, town: { ...TOWN, sx: 420, weep: 0 }, townB: TOWN, yokes: { cx: 200, cy: 170, z: 1.1, go: 0 },
  bags: { cx: 200, cy: 150, z: 1.2 }, run: { x: 0, z: 1.1 }, hills: { cx: 200, cy: 130, z: 1, go: 0 }, host: HOST,
  yard: { cx: 200, cy: 150, z: 1.2 }, march: { cx: 200, cy: 150, z: 1, go: 0 }, camp: { cx: 200, cy: 150, z: 0.8, go: 0 }, flee: { cx: 200, cy: 140, z: 1.2 },
  trial: TRIAL, trialB: { ...TRIAL, bow: 0, saul: 1 }, gilgal: { cx: 200, cy: 140, z: 0.8, crown: 0 }, feast: { cx: 200, cy: 150, z: 0.8 },
};
export const BEATS = chain(START, [
  ['一夜之间，城墙外面', 'wallDawn', 7, { cx: 290, cy: 134, z: 0.66 }],
  ['城里的人站在墙上', 'wallDawn', 6, { cx: 104, cy: 104, z: 1.5 }],
  ['拿辖答应得很快', 'wallDay', 6, { cx: 236, cy: 176, z: 1.75, nt: 1 }],
  ['盾牌挡住了左眼', 'shield', 6, { z: 1.25, up: 1 }],
  ['他要的还不只是这座城', 'wallDay', 6, { cx: 266, cy: 160, z: 2.3, nt: 1 }],
  ['城门口静了很久', 'wallDay', 7, { cx: 186, cy: 160, z: 1.15, nt: 0, talk: 1 }],
  ['如果没有人来救我们', 'wallDay', 6, { cx: 152, cy: 176, z: 2.1, talk: 1 }],
  ['天黑以前，几个使者', 'wallDusk', 7, { cx: 70, cy: 160, z: 1.15, open: 1, run: 0.72 }],
  ['七天。城门在他们身后关上', 'wallDusk', 6, { cx: 82, cy: 168, z: 1.9, open: 0, run: 1.4 }],
  ['使者蹚过约旦河', 'ford', 7, { x: 1, cx: 190, cy: 166, z: 1.3 }],
  ['先是一个女人哭出来', 'town', 7, { cx: 130, cy: 168, z: 1.45, weep: 1 }],
  ['可是他不在，他在地里', 'field', 6, { cx: 160, cy: 140, z: 0.8, x: 120 }],
  ['太阳快落山了', 'field', 7, { cx: 214, cy: 160, z: 1.6, x: 220, hear: 1 }],
  ['百姓怎么了', 'townB', 6, { cx: 206, cy: 160, z: 1.2 }],
  ['人们把雅比的事讲给他听', 'townB', 6, { cx: 214, cy: 146, z: 1.75, hear: 0.7 }],
  ['手里还握着赶牛的棍子', 'townB', 6, { cx: 224, cy: 172, z: 3, hear: 1 }],
  ['他怒气大发', 'townB', 8, { cx: 232, cy: 130, z: 1.05, light: 1, hear: 0 }],
  ['他躲在行李堆里', 'bags', 7, { cx: 206, cy: 176, z: 1.9 }],
  ['看着自己那对牛', 'townB', 6, { cx: 304, cy: 172, z: 1.55, light: 0.25, turn: 1 }],
  ['他把牛宰了', 'yokes', 8, { cx: 200, cy: 176, z: 1.35, go: 1 }],
  ['使者跑到哪里', 'run', 8, { x: 625, z: 1.1 }],
  ['耶和华使百姓惧怕', 'hills', 8, { cy: 150, z: 0.8, go: 1 }],
  ['扫罗在一个叫比色的地方', 'host', 7, { cx: 220, cy: 142, z: 0.66 }],
  ['站在人群里，谁都看得见他', 'host', 6, { cx: 200, cy: 158, z: 1.5 }],
  ['几天以前，走在他前面的', 'host', 7, { cx: 190, cy: 136, z: 2.4 }],
  ['雅比来的使者还等在旁边', 'host', 6, { cx: 250, cy: 156, z: 1.7, msg: 1 }],
  ['使者又蹚过河', 'fordNight', 7, { x: 1, cx: 200, cy: 158, z: 1.15 }],
  ['有人笑出来，又赶紧捂住嘴', 'yard', 7, { cx: 196, cy: 172, z: 1.75 }],
  ['长老走出城门，去见亚扪人', 'wallNight', 7, { cx: 206, cy: 172, z: 1.45, el: 1, nh: 1, talk: 1, open: 1 }],
  ['援兵已经在路上', 'wallNight', 6, { cx: 146, cy: 158, z: 2.5, talk: 0 }],
  ['亚扪人营里的火堆', 'wallNight', 7, { cx: 520, cy: 150, z: 0.9, fires: 0, nh: 0, el: 0, open: 0 }],
  ['河边全是脚步声', 'march', 7, { cx: 214, cy: 156, z: 1.2, go: 1 }],
  ['从三面围住了营地', 'camp', 7, { cx: 200, cy: 170, z: 0.9, go: 0.66 }],
  ['晨更到了', 'camp', 8, { cx: 190, cy: 186, z: 1.4, go: 1 }],
  ['雅比的人挤在墙上往外看', 'wallBattle', 7, { cx: 206, cy: 132, z: 1, fires: 0 }],
  ['太阳升起来，越来越晒', 'flee', 8, { cx: 206, cy: 176, z: 1.05 }],
  ['雅比的城门打开了', 'wallNoon', 7, { cx: 130, cy: 160, z: 1.15, open: 1, out: 1 }],
  ['两只眼睛都在', 'wallNoon', 6, { cx: 164, cy: 162, z: 2.4, open: 1, out: 1 }],
  ['有人想起一笔旧账', 'trial', 6, { cx: 220, cy: 146, z: 0.78 }],
  ['百姓去找撒母耳', 'trial', 7, { cx: 116, cy: 162, z: 1.5, point: 1 }],
  ['有几个人低下了头', 'trial', 6, { cx: 356, cy: 164, z: 1.9, point: 0.4 }],
  ['扫罗也记得那些话', 'trial', 7, { cx: 222, cy: 132, z: 2.2, point: 0.2 }],
  ['百姓问的是撒母耳', 'trialB', 7, { cx: 210, cy: 152, z: 1.15 }],
  ['那几个人慢慢把头抬起来', 'trialB', 6, { cx: 350, cy: 162, z: 2.1 }],
  ['在那里重新立王权', 'trialB', 6, { cx: 150, cy: 154, z: 1.3, saul: 0, call: 1 }],
  ['所有的人都跟着去了', 'gilgal', 8, { cx: 200, cy: 142, z: 1.1, crown: 1 }],
  ['这一回，他没有躲', 'gilgal', 6, { cx: 212, cy: 126, z: 2.3, crown: 1 }],
  ['他们献上平安祭', 'feast', 7, { cx: 240, cy: 172, z: 1.3 }],
  ['火光照着撒母耳的白头发', 'feast', 8, { cx: 84, cy: 176, z: 2.1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, tree, cam, flat, sky, house, bush, rock, sheep, altar, staff, stars, ridge } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, ov = (x) => ((x % 1) + 1) % 1;
  /** 牛，头朝右；背脊离地约 60 */
  const ox = (x, y, k, now, { face = 1, go = 0, c = '#a8683c', d = '#86502c' } = {}) => put(x, y, k, () => { [[-22, d, 0], [17, d, 2], [-16, c, 1.6], [23, c, 3.6]].forEach(([u, q, o]) => { const w = go ? Math.sin(now * 4.4 + o) * 6 : 0; limb([[u, -26], [u + w * 0.4, -13], [u + w, -2]], q, 6.4); limb([[u + w, -1.6], [u + w + 2, -1.6]], '#3a2622', 4.6); }); const t = Math.sin(now * 1.1 + x * 0.1) * 1.6; limb([[-31, -44], [-37, -30], [-36 + t, -14]], d, 2.6); oval(-36 + t, -12, 2.6, 4, '#3a2622'); poly([[-32, -48], [-20, -54], [14, -58], [27, -54], [28, -30], [16, -22], [-20, -22], [-32, -30]], c); limb([[-32, -48], [-20, -54], [14, -58], [27, -54], [28, -30], [16, -22], [-20, -22], [-32, -30], [-32, -48]], c, 5); poly([[24, -52], [40, -56 + t], [40, -38 + t], [26, -28]], c); limb([[43, -50 + t], [54, -40 + t]], c, 11); oval(56, -38 + t, 4.6, 4.8, '#d9a98a'); limb([[41, -56 + t], [44, -66 + t], [51, -69 + t]], '#efe2c4', 3.2); limb([[37, -55 + t], [36, -65 + t], [42, -70 + t]], '#d8c8a4', 3); oval(35, -51 + t, 5.4, 2.8, d, 0.4); }, 0, face);
  /** 一对牛共用的木轭，架在脖子上 */
  const yoke = (x, y, k = 1, rot = 0) => put(x, y, k, () => { limb([[-24, 0], [24, 0]], '#7a4f30', 6); limb([[-22, -1.6], [22, -1.6]], '#a8764a', 2); for (const u of [-14, 14]) { g.beginPath(); g.moveTo(u - 7, 2); g.quadraticCurveTo(u - 7, 19, u, 19); g.quadraticCurveTo(u + 7, 19, u + 7, 2); g.strokeStyle = '#c9a26a'; g.lineWidth = 2.6; g.stroke(); } }, rot);
  /** 远处的一个百姓：长袍、头；stick 拿一根棍子 */
  const mini = (x, y, k, c, stick = 0, lean = 0) => { poly([[x - 2.6 * k + lean, y - 14 * k], [x + 2.6 * k + lean, y - 14 * k], [x + 4 * k, y], [x - 4 * k, y]], c); oval(x + lean * 1.2, y - 16.6 * k, 2.6 * k, 2.8 * k, '#9a623f'); oval(x + lean * 1.2 - 0.5 * k, y - 18 * k, 2.8 * k, 1.9 * k, '#2e2020'); if (stick) limb([[x + 4.6 * k, y], [x + 5.4 * k, y - 22 * k]], '#8a5a34', 0.9 * k); };
  const ROBE = ['#c9b48a', '#8a9a8f', '#a86a5a', '#5f7f8f', '#b98a4a', '#7a6a86', '#d8c9a8'];
  /** 一群小人：x0–x1，从 y 起 rows 排，gap 一个多宽 */
  const throng = (x0, x1, y, rows, gap, now, { k = 0.9, step = 9, stick = 0, move = 0, o = 0 } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * gap * 0.5, n = 0; x < x1; x += gap, n++) { const i = (r * 37 + n * 7 + o) % 300; mini(x + (RN[i] - 0.5) * gap * 0.7, y + r * step + RN[i + 200] * 3 - (move ? Math.abs(Math.sin(now * 5 + i)) * 1.6 : 0), k * (1 + r * 0.09), ROBE[i % 7], stick && i % 3 === 0); } };
  /** 军营里的小帐篷 */
  const camp = (x, y, k, c = '#7a2f34', d = '#5a2028', lit = 0) => put(x, y, k, () => { poly([[-26, 0], [0, -32], [26, 0]], c); poly([[0, -32], [26, 0], [9, 0]], d); poly([[-6, 0], [0, -17], [5, 0]], lit ? '#f4b860' : '#2a1418'); limb([[0, -32], [0, -39]], '#c9a26a', 1.6); });
  const spear = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#a87a48', 2.6); poly([[-3.4, -h + 1], [0, -h - 13], [3.4, -h + 1]], '#dfe3e2'); }, rot);
  const night = (a, c = '8,10,34') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1600, -900, 3600, 2200); } };
  /** 雅比的城墙和墙外的敌营。kind 天色 */
  const siege = (kind, { ground = '#c8a878', road = '#dcc394', veil = 0, sun = null, hills = ['#a9a48c', '#8f8c70'] } = {}) => ({ s, now, p, B }) => {
    const v = cam(p, now); sky(kind, v, now, { sun, hills, y: 196 });
    lens(v, 0.7, () => { for (let n = 0; n < 16; n++) camp(250 + n * 62 + RN[n] * 20, 204 + (n % 3) * 4, 0.62 + RN[n + 9] * 0.2, n % 3 ? '#8a3c38' : '#a86a3c', n % 3 ? '#672a2a' : '#86502c'); });
    lens(v, 1, () => {
      flat(222, ground); poly([[70, 222], [112, 222], [330, 380], [20, 380]], road);
      // 墙上的人站在墙后面
      const up = B.set === 'wallDawn' || B.set === 'wallBattle'; if (up) [['woman', 34, 1], ['man', 2, 1], ['elder', -34, 1], ['man2', 118, 1], ['woman2', 146, 1], ['servant', -72, 1]].forEach(([w, x, f], n) => person(w, x, 127, { k: 0.72, face: f, lean: 0.12, breath: br(now, n), h1: B.set === 'wallBattle' ? [24, n % 2 ? -70 : -48] : n === 1 ? [30, -62] : null }));
      box(-1400, 92, 1572, 132, '#d6b78a'); box(172, 92, 18, 132, '#b1905f'); for (let x = -480; x < 170; x += 34) { box(x, 76, 20, 17, '#d6b78a'); box(x + 15, 76, 5, 17, '#b1905f'); if (x < 130) for (let r = 0; r < 4; r++) box(x + (r % 2) * 15, 106 + r * 29, 22, 10, 'rgba(110,76,46,.15)', 2); } box(-1400, 92, 1590, 5, '#b99a6c');
      const o = p.open; box(56, 128, 70, 96, '#b1905f', 4); box(64, 136, 54, 88, kind === 'night' ? '#3a2a30' : '#6d5440', 3); if (o > 0.02) { if (kind === 'night') glow(91, 180, 60, 0.5 * o); }
      // 从门里出来的人，走在门板前面
      const door = () => { const w = 27 * (1 - o * 0.86); box(64, 136, w, 88, '#8a5a38'); box(118 - w, 136, w, 88, '#7a4e30'); for (let r = 0; r < 3; r++) { limb([[65, 150 + r * 28], [63 + w, 150 + r * 28]], '#5a3822', 2.4); limb([[119 - w, 150 + r * 28], [117, 150 + r * 28]], '#5a3822', 2.4); } }; door();
      // 敌营
      const FI = [[330, 246], [402, 236], [470, 252], [548, 238], [626, 250], [706, 240]];
      for (let n = 0; n < 9; n++) camp(350 + n * 74, 236 + (n % 2) * 6, 1 + (n % 3) * 0.12, n % 2 ? '#8a3c38' : '#a03c36', '#672a2a');
      S.banner(322, 236, 96, '#c2413c', now);
      if (kind !== 'noon') FI.forEach(([x, y], n) => { const on = cl(p.fires * 7 - n) || (p.fires >= 1 ? 1 : 0); if (on > 0.05) blaze(x, y + 8, 13, 17 * on, now, on); else { limb([[x - 8, y + 9], [x + 8, y + 7]], '#4a342c', 3); oval(x, y - 6 - ov(now * 0.2 + n * 0.3) * 24, 3, 5, `rgba(190,180,200,${0.25 * (1 - ov(now * 0.2 + n * 0.3))})`); } });
      if (kind !== 'noon') for (let n = 0; n < 26; n++) if (p.fires > 0.5) S.soldier(318 + n * 19 + RN[n] * 8, 256 + (n % 3) * 7, 1.25, n % 2 ? '#8c4038' : '#a05a34', '#c08a60');
      // 拿辖和长老
      if (p.nh > 0.02) { const nx = lerp(420, 268, p.nh), wk = p.nh < 0.98; for (const [x, w] of [[36, 'ammon'], [66, 'ammon']]) { person(w, nx + x, 236, { k: 0.98, face: -1, step: wk ? now * 6 : null, h1: [20, -52], breath: br(now, x) }); spear(nx + x - 20, 236, 104); } const west = B.at.startsWith('他要的还'); person('nahash', nx, 238, { k: 1.04, face: -1, step: wk ? now * 6 : null, lean: 0.04, breath: br(now), h1: p.nt > 0.02 ? (west ? [lerp(16, 36, p.nt), lerp(-42, -86 + Math.sin(now * 1.4) * 4, p.nt)] : [lerp(10, 21, p.nt), lerp(-42, -92, p.nt)]) : [10, -50], h2: [-8, -46] }); }
      if (p.el > 0.02) [['elder2', 0], ['elder', 1], ['man2', 2]].forEach(([w, n]) => { const x = lerp(88, 178 - n * 30, p.el); person(w, x, 238 - n * 2, { k: 0.97, face: 1, step: p.el < 0.97 ? now * 6 + n : null, nod: 0.12, breath: br(now, n), h1: n === 0 && p.talk > 0.02 ? [lerp(8, 26, p.talk), lerp(-42, -58 - Math.sin(now * 1.6) * 3, p.talk)] : n === 1 ? [16, -56] : [12, -46], h2: n === 0 ? [10, -46] : null }); if (n === 1) staff(x + 16, 236, 88, 0); });
      if (p.run > 0.02) [['servant', 0], ['sailor2', 0.16], ['servant', 0.3]].forEach(([w, d], n) => { const u = cl(p.run - d, 0, 1.4), x = lerp(92, -230, u), y = lerp(230, 250, cl(u * 2)); if (u > 0.02) person(w, x, y, { k: 0.94, face: -1, lean: 0.26, step: now * 9 + n, h1: [24, -56 + Math.sin(now * 9 + n) * 6], h2: [-16, -52] }); });
      if (p.out > 0.02) [['elder', 210, 0], ['woman', 172, 0.1], ['child', 144, 0.16], ['man2', 116, 0.26], ['woman2', 86, 0.4]].forEach(([w, x1, d], n) => { const u = cl((p.out - d) / (1 - d)); if (u <= 0.02) return; const x = lerp(90, x1, u); person(w, x, 238 + (n % 2) * 4, { k: w === 'child' ? 0.66 : 0.97, face: 1, step: p.out < 0.97 ? now * 5.4 + n : null, nod: -0.1, breath: br(now, n), h1: n === 1 ? [13, -101] : n === 2 ? [12, -99] : n === 0 ? [14, -52] : [16, -46] }); if (w === 'elder') staff(x + 14, 238, 86, 0); });
      if (B.set === 'wallBattle') { for (let n = 0; n < 5; n++) { const q = ramp(s, 0.2, 2.4); poly([[392 + n * 92, 238], [392 + n * 92 + 24, 238 - 34 * (1 - q)], [392 + n * 92 + 56, 238]], '#5a2028'); } throng(230 + ramp(s, 0, 5) * 50, 640, 244, 4, 15, now, { k: 1.15, stick: 1, move: 1 }); const q = ramp(s, 0, 5); person('saulyoung', lerp(200, 300, q), 262, { k: 1.02, face: 1, lean: 0.24, step: now * 8, h1: [22, -104], h2: [-14, -50] }); limb([[lerp(200, 300, q) + 22, 156], [lerp(200, 300, q) + 40, 120]], '#8a5a34', 4); }
    });
    night(veil);
  };
  const townSet = ({ s, now, p, B }) => {
    const v = cam(p, now), L0 = p.light; sky('dusk', v, now, { sun: [60, 150, 18], hills: ['#a0626a', '#7c4c5c'], y: 200 });
    lens(v, 1, () => {
      flat(218, '#a8785a'); poly([[150, 218], [250, 218], [420, 380], [20, 380]], '#bd8c68');
      house(-96, 222, 1.3, 1); house(18, 220, 1.12, 0, '#cfae84', '#a98a62'); house(110, 218, 0.94, 1, '#c9a578', '#a3835a'); house(388, 220, 1.2, 0, '#d0b086', '#aa8c64'); house(486, 222, 1.32, 1);
      // 哭的人
      const W = p.weep, hands = (n) => [lerp(9, 13, W), lerp(-44, -88, W)];
      [['woman', 64], ['elder', 30], ['woman2', 104], ['man2', -6]].forEach(([w, x], n) => person(w, x, 240 + (n % 2) * 4, { k: 0.97, face: 1, lean: 0.14 * W, nod: 0.34 * W + Math.sin(now * 3 + n) * 0.04 * W, h1: hands(n), h2: n % 2 ? hands(n) : null, breath: br(now, n) }));
      // 使者说话
      const near = p.sx < 330; person('servant', 150, 244, { k: 0.95, face: near ? 1 : -1, lean: 0.12, breath: br(now, 5) * 2, h1: [28, -58 - Math.sin(now * 2) * 4] }); person('sailor2', 176, 238, { k: 0.93, face: near ? 1 : -1, sit: 1, seat: 12, lean: 0.4, nod: 0.3, breath: br(now, 2) * 2.4 });
      // 扫罗、牛
      const sx = p.sx, t = p.turn > 0.5 ? 1 : -1;
      ox(sx + 116, 244, 1.08, now, { face: -1 }); ox(sx + 92, 254, 1.12, now, { face: -1, c: '#8f5632', d: '#6f4024' }); if (B.set === 'townB') yoke(sx + 76, 197, 0.72, 0.3);
      S.above(sx, 214, L0, now, '255,214,150'); if (L0 > 0.3) for (let n = 0; n < 16; n++) { const u = ov(now * 0.5 + n / 16), y = 120 + (n % 8) * 15; limb([[sx + 150 - u * 330, y], [sx + 120 - u * 330, y + 3]], `rgba(255,236,196,${0.6 * L0 * Math.sin(Math.PI * u)})`, 2); }
      const st = Math.abs(sx - B.p.sx) > 3; person('saulyoung', sx, 250, { k: TALL, face: t, step: st ? now * 5 : null, nod: p.hear * 0.2, lean: p.hear * 0.05 - L0 * 0.05, breath: br(now) * (1 + L0 * 2), h1: L0 > 0.5 ? [26, -52] : [24, -56], h2: L0 > 0.5 ? [-18, -50] : null }); { const hx = sx + t * (L0 > 0.5 ? 26 : 24) * TALL, hy = 250 - (L0 > 0.5 ? 52 : 56) * TALL; limb([[hx + t * 2, hy + 62], [hx - t * 3, hy - 64]], '#7a4c2c', 3.6); limb([[hx - t * 3, hy - 64], [hx - t * 3.6, hy - 72]], '#cfd6da', 2.6); oval(hx, hy, 4.8, 4.8, FOLK.saulyoung.skin); }
    });
  };
  const river = (nightly) => ({ now, p }) => {
    const v = cam(p, now), d = nightly ? 1 : -1; sky(nightly ? 'night' : 'dusk', v, now, { sun: nightly ? [300, 40, 13] : [90, 120, 17], hills: nightly ? ['#2a3158', '#20264a'] : ['#8a5668', '#6a4458'], y: 186 });
    lens(v, 1, () => {
      flat(200, nightly ? '#2a3448' : '#8a6a50'); poly([[-1500, 212], [1900, 206], [1900, 270], [-1500, 274]], nightly ? '#2f4a74' : '#5a7f94'); for (let n = 0; n < 26; n++) { const x = -260 + ((n * 47 + now * 22) % 940), y = 218 + (n % 6) * 9; limb([[x, y], [x + 22, y - 0.6]], nightly ? 'rgba(190,210,240,.4)' : 'rgba(255,226,190,.4)', 1.8); }
      for (let n = 0; n < 34; n++) { const x = -300 + n * 29 + RN[n] * 12, w = Math.sin(now * 1.2 + n) * 3; for (let r = 0; r < 3; r++) limb([[x + r * 5, 211], [x + r * 5 + w, 184 - RN[n + r * 30] * 12]], nightly ? '#24384a' : '#6f7a4a', 2.4); }
      [['servant', 0], ['sailor2', 44], ['servant', 92]].forEach(([w, o], n) => { const x = d > 0 ? lerp(20, 262, p.x) - o : lerp(400, 158, p.x) + o; person(w, x, 256 - n * 3, { k: 0.98, face: d, lean: 0.24, step: now * 6 + n * 1.3, h1: [26, -66 + Math.sin(now * 6 + n) * 5], h2: [-18, -60] }); poly([[x - 26, 236 - n * 3], [x + 26, 236 - n * 3], [x + 40, 262 - n * 3], [x - 40, 262 - n * 3]], nightly ? '#2f4a74' : '#5a7f94'); limb([[x - 24, 236 - n * 3], [x - 8, 233 - n * 3 + Math.sin(now * 8) * 1.4], [x + 10, 236 - n * 3], [x + 26, 234 - n * 3]], 'rgba(235,240,246,.75)', 2.2); });
      poly([[-1500, 276], [1900, 270], [1900, 900], [-1500, 900]], nightly ? '#222c40' : '#77593f'); for (let n = 0; n < 9; n++) rock(-120 + n * 84, 286 + (n % 2) * 6, 0.6 + RN[n] * 0.4, nightly ? '#46506a' : '#9a8068', nightly ? '#343d56' : '#7d6652');
    });
  };
  const trialSet = ({ now, p, B }) => {
    const v = cam(p, now); sky('noon', v, now, { sun: [306, 40, 15], hills: ['#b0a986', '#97906c'], y: 198 });
    lens(v, 0.75, () => throng(-300, 760, 206, 3, 13, now, { k: 0.95, stick: 1 }));
    lens(v, 1, () => {
      flat(226, '#d0ae7a'); for (let n = 0; n < 7; n++) put(-150 + n * 120, 268 + (n % 2) * 14, 1, () => { limb([[-24, 0], [20, -4]], '#a87a48', 2.6); poly([[19, -7], [33, -5], [20, -1]], '#cfd3d0'); });
      const P = p.point; [['man', 40, 1], ['brother', 12, 1], ['man2', -20, 1], ['servant', -54, 1]].forEach(([w, x, f], n) => person(w, x, 240 + (n % 2) * 5, { k: 0.98, face: f, lean: 0.1 * P, breath: br(now, n), h1: P > 0.5 ? [n % 2 ? 35 : 28, (n % 2 ? -78 : -98) + Math.sin(now * 5 + n) * 4] : [10, -44] }));
      person('samuel', 128, 246, { face: p.call > 0.3 || B.set === 'trialB' ? 1 : -1, breath: br(now, 1), nod: 0.05, h1: p.call > 0.02 ? [lerp(16, 34, p.call), lerp(-56, -88, p.call)] : [16, -56] }); { const f = p.call > 0.3 || B.set === 'trialB' ? 1 : -1; if (p.call < 0.3) staff(128 + 16 * f, 246, 100, 0); }
      const s1 = p.saul; person('saulyoung', 222, 252, { k: TALL, face: B.set === 'trialB' ? 1 : B.at.startsWith('扫罗也') ? 1 : -1, breath: br(now), nod: B.at.startsWith('扫罗也') ? 0.1 : 0, h1: s1 > 0.02 ? [lerp(8, 35, s1), lerp(-42, -72, s1)] : [8, -42] });
      const b = p.bow; [['scoff1', 340], ['scoff2', 372], ['brother2', 404]].forEach(([w, x], n) => person(w, x, 244 + (n % 2) * 5, { k: 0.98, face: -1, nod: lerp(-0.12, 0.62, b), lean: 0.12 * b, breath: br(now, n + 3), h1: [lerp(9, 11, b), lerp(-41, -44, b)], h2: [lerp(-4, 13, b), lerp(-41, -43, b)] }));
      [['woman2', 460, -1], ['man', 492, -1], ['child', 520, -1]].forEach(([w, x, f], n) => person(w, x, 242, { k: w === 'child' ? 0.68 : 0.97, face: f, breath: br(now, n) }));
    });
  };
  return {
    wallDawn: siege('dawn', { sun: [360, 150, 16], hills: ['#a87a7a', '#8a6464'], ground: '#b8906c', road: '#caa27a' }), wallDay: siege('day', { sun: [330, 50, 14] }), wallDusk: siege('dusk', { hills: ['#8a5668', '#6a4458'], ground: '#8f6a58', road: '#a57c64' }),
    wallNight: siege('night', { hills: ['#2a3158', '#20264a'], ground: '#a08468', road: '#b0937a', veil: 0.34 }), wallBattle: siege('dawn', { sun: [420, 176, 15], hills: ['#8a6070', '#6f4c5e'], ground: '#a07c62', road: '#b28d70', veil: 0.12 }), wallNoon: siege('noon', { sun: [250, 36, 16] }),
    /** 举着盾牌的人：左边半张脸挡住了 */
    shield({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#8a4f58', '#6a3c4c'], y: 214 });
      lens(v, 1, () => { flat(226, '#7a4a44'); S.dust(232, now, 0.12); person('brother', 176, 300, { k: 1.9, face: 1, lean: 0.12, h2: [-14, -58], h1: [22, -72], breath: br(now) }); const u = p.up, x = lerp(196, 208, u), y = lerp(214, 152, u) + Math.sin(now * 1.6); oval(x + 3, y + 3, 47, 50, 'rgba(40,16,24,.4)'); oval(x, y, 46, 49, '#8a5a34'); oval(x, y, 39, 42, '#b07a46'); for (let n = 0; n < 8; n++) oval(x + Math.cos(n * 0.785) * 42, y + Math.sin(n * 0.785) * 45, 2.6, 2.6, '#e8cf9a'); for (const q of [-18, 0, 18]) limb([[x + q, y - 36], [x + q, y + 36]], '#8a5a34', 2.4); put(150, 200, 1, () => { limb([[-60, 34], [120, -70]], '#a87a48', 5); poly([[114, -72], [140, -83], [124, -60]], '#dfe3e2'); }); oval(150, 200, 8, 8, FOLK.brother.skin); });
    },
    ford: river(0), fordNight: river(1), town: townSet, townB: townSet,
    /** 扫罗跟在牛后面走回来 */
    field({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [120, 130, 20], hills: ['#a0626a', '#7c4c5c'], y: 194 });
      lens(v, 0.6, () => { house(420, 206, 0.6, 1); house(462, 205, 0.7, 1); house(505, 207, 0.6, 0); tree(384, 206, 0.6, '#5a6a50', '#46523e'); });
      lens(v, 1, () => { flat(212, '#8a5c44'); for (let r = 0; r < 7; r++) limb([[-900, 226 + r * 12 + r * r], [1300, 220 + r * 13 + r * r]], '#75492f', 3 + r * 0.4); for (let n = 0; n < 60; n++) { const x = -300 + n * 17; limb([[x, 217 + (n % 4) * 14], [x + 2, 212 + (n % 4) * 14]], '#a9905a', 2); }
        const x = p.x, go = 1; ox(x + 84, 246, 1.08, now, { go }); ox(x + 104, 254, 1.12, now + 0.5, { go, c: '#8f5632', d: '#6f4024' }); yoke(x + 134, 200, 0.75, -0.5); person('saulyoung', x - 22, 254, { k: TALL, face: 1, step: now * 4.4, nod: lerp(0.1, -0.14, p.hear), h1: [26, -62], breath: br(now) }); limb([[x + 9, 180], [x + 52, 152]], '#7a4c2c', 3.4); oval(x + 9.5, 179.5, 4.6, 4.6, FOLK.saulyoung.skin); if (p.hear > 0.05) for (let n = 0; n < 9; n++) { const u = ov(now * 0.22 + n / 9), y = 96 + (n % 4) * 16; g.beginPath(); g.moveTo(x + 210 - u * 210, y); g.quadraticCurveTo(x + 196 - u * 210, y - 6, x + 180 - u * 210, y); g.strokeStyle = `rgba(255,236,214,${0.55 * p.hear * Math.sin(Math.PI * u)})`; g.lineWidth = 2; g.stroke(); } });
    },
    /** 选王那天：行李堆里躲着一个高个子 */
    bags({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 50, 13], y: 196 });
      lens(v, 1, () => { flat(222, '#c4a474'); throng(-260, 90, 218, 2, 14, now, { k: 1 }); S.tent(420, 226, 1, 0); S.donkey(330, 244, 0.95, now, { face: -1 });
        const peek = ramp(s, 1.4, 3) - ramp(s, 4.6, 6); person('saulyoung', 214, 250 - 6 * peek, { k: TALL, face: -1, sit: 1, seat: 10, lean: 0.3, nod: 0.3 - 0.3 * peek, breath: br(now) });
        for (const [x, y, w, h, c] of [[150, 222, 50, 32, '#a8683c'], [246, 220, 54, 36, '#7a6a86'], [178, 226, 58, 30, '#c9a25a'], [222, 228, 46, 28, '#8a4f3a'], [118, 232, 44, 24, '#5f7f8f'], [268, 232, 50, 25, '#b98a4a']]) { box(x, y, w, h, c, 9); limb([[x + w * 0.3, y + 2], [x + w * 0.3, y + h - 2]], 'rgba(50,30,20,.4)', 2.4); limb([[x + w * 0.7, y + 2], [x + w * 0.7, y + h - 2]], 'rgba(50,30,20,.4)', 2.4); } S.jar(134, 256, 0.9); S.jar(312, 258, 0.9, '#b0653a'); });
    },
    /** 木轭空了；使者背着布包往四面跑 */
    yokes({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#7a4a60', '#5c3a50'], y: 190 });
      lens(v, 1, () => { flat(206, '#8a5f4c'); house(-60, 210, 1, 1); house(440, 210, 1, 1); for (const [d, y0, o] of [[-1, 226, 0], [1, 222, 0.1], [-1, 214, 0.35], [1, 212, 0.45]]) { const u = cl(ramp(s, 0.4 + o * 2, 9 + o * 2)), x = 200 + d * (26 + u * (y0 > 218 ? 125 : 72)), k = y0 > 218 ? 0.96 : 0.74; person(o === 0.1 ? 'sailor2' : 'servant', x, y0, { k, face: d, lean: 0.24, step: now * 8 + o * 9, h1: [15, -76], h2: [-16, -52] }); oval(x - d * 9 * k, y0 - 74 * k, 13 * k, 11 * k, '#b98a5a'); limb([[x - d * 2 * k, y0 - 82 * k], [x + d * 13 * k, y0 - 77 * k]], '#7a5230', 2.4); }
        oval(200, 254, 62, 9, 'rgba(50,24,24,.3)'); yoke(200, 238, 2.1, 0.06); limb([[118, 262], [286, 256]], '#7a4c2c', 4); });
    },
    /** 使者跑过一个个村子 */
    run({ s, now, p }) {
      const x0 = p.x, v = { cx: x0 + 200, cy: 158, z: p.z }; sky('day', v, now, { sun: [300, 44, 13], hills: ['#a9b08c', '#8f9a70'], y: 196 });
      lens(v, 1, () => { flat(220, '#bfa56e'); poly([[-900, 246], [1900, 242], [1900, 268], [-900, 274]], '#dcc394');
        for (const x of [-40, 330, 700, 1060]) { house(x, 222, 1.1, 0); house(x + 66, 220, 0.9, 0, '#cfae84', '#a98a62'); tree(x + 128, 222, 0.8); }
        const W = [['man', 226, 0], ['woman', 262, 1], ['farm', 520, 0], ['brother2', 580, 0], ['woman2', 868, 1], ['elder', 902, 1], ['man2', 990, 0]];
        W.forEach(([w, x, r], n) => { const near = ramp(x0 + 190 - x, -60, 60); person(w === 'farm' ? 'servant' : w, x, 236, { k: 0.93, face: near > 0.5 ? 1 : -1, lean: r ? 0.05 : 0.4 * (1 - near), h1: r ? [14, -52] : [lerp(28, 12, near), lerp(-34, -44, near)], breath: br(now, n) }); if (!r) { const f = near > 0.5 ? 1 : -1; if (near < 0.5) limb([[x + 25 * f, 204], [x + 46 * f, 240]], '#8a5a34', 3); else limb([[x - 24, 238], [x - 34, 178]], '#8a5a34', 3); } }); for (let n = 0; n < 5; n++) sheep(640 + n * 22, 238 + (n % 2) * 6, 0.8, now, '#f2ead9', 1, 1);
        const x = x0 + 190; person('servant', x, 262, { k: 1.02, face: 1, lean: 0.26, step: now * 9, h1: [16, -78], h2: [-18, -54 + Math.sin(now * 9) * 6] }); oval(x - 10, 185, 14, 12, '#b98a5a'); limb([[x, 178], [x + 15, 184]], '#7a5230', 2.6); for (let n = 0; n < 4; n++) oval(x - 30 - n * 16, 262 - n * 2, 9 + n * 3, 4, `rgba(240,220,180,${0.35 - n * 0.08})`); });
    },
    /** 山坡上，每条路都有人往同一个地方走 */
    hills({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [200, 92, 17], hills: ['#a87a7a', '#8a6a62'], y: 176 });
      lens(v, 1, () => { flat(196, '#a0936a'); poly([[-900, 700], [-420, 214], [-120, 194], [60, 206], [200, 220], [350, 206], [540, 192], [830, 214], [1300, 700]], '#8f8a5c');
        const R = [[[-300, 206], [-60, 214], [110, 232], [200, 262]], [[690, 204], [470, 212], [300, 230], [204, 262]], [[60, 198], [100, 206], [170, 226], [200, 262]], [[380, 196], [320, 206], [240, 226], [202, 262]], [[-260, 300], [-60, 286], [100, 272], [198, 264]], [[660, 300], [460, 288], [310, 274], [204, 264]]];
        const on = (r, u) => { const t = cl(u, 0, 0.999) * 3, i = Math.floor(t), k = t - i; return [lerp(r[i][0], r[i + 1][0], k), lerp(r[i][1], r[i + 1][1], k)]; };
        for (const r of R) limb(r, '#cdb98a', 13); oval(200, 266, 92, 24, '#cdb98a'); const M = []; R.forEach((r, i) => { for (let n = 0; n < 24; n++) { const u = ov(n / 24 + now * 0.022) , [x, y] = on(r, u); if (u < 0.3 + p.go) M.push([x + (n % 2) * 6 - 3, y + (n % 3) * 2 - 2, i * 24 + n]); } }); for (let n = 0; n < 44; n++) if (RN[n + 60] < p.go) M.push([200 + (RN[n] * 2 - 1) * 80, 252 + RN[n + 100] * 28, n]); M.sort((a, b) => a[1] - b[1]); for (const [x, y, i] of M) mini(x, y - Math.abs(Math.sin(now * 5 + i)) * 1.4, 0.85 + (y - 196) * 0.007, ROBE[i % 7], i % 3 === 0); });
    },
    /** 比色：扫罗在一大片人里 */
    host({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 48, 13], hills: ['#a9b08c', '#8f9a70'], y: 176 });
      lens(v, 0.6, () => { throng(-500, 960, 184, 4, 11, now, { k: 0.72, step: 6, stick: 1 }); }); lens(v, 1, () => { flat(204, '#b59d68'); throng(-520, 940, 214, 3, 15, now, { k: 1.1, step: 9, stick: 1, o: 60 });
        [['man', 62], ['brother', 98], ['man2', 134], ['brother2', 292], ['servant', 330], ['man', 366], ['simeon', 26], ['reuben', 402]].forEach(([w, x], n) => { if (p.msg > 0.3 && x > 280 && x < 300) return; person(w, x, 250 - (n % 2) * 5, { k: 0.97, face: x < 200 ? 1 : -1, breath: br(now, n) }); if (n % 2) limb([[x + (x < 200 ? 9 : -9), 250], [x + (x < 200 ? 11 : -11), 158]], '#8a5a34', 3); });
        person('saulyoung', 200, 256, { k: TALL, face: 1, breath: br(now), nod: -0.04, h1: p.msg > 0.02 ? [lerp(12, 33, p.msg), lerp(-52, -66, p.msg)] : [12, -52] }); if (p.msg > 0.02) { [['servant', 268], ['sailor2', 300]].forEach(([w, x], n) => person(w, lerp(x + 60, x, p.msg), 254, { k: 0.97, face: -1, step: p.msg < 0.97 ? now * 6 : null, nod: 0.1, h1: [14, -56], breath: br(now, n) })); }
      });
    },
    /** 雅比城里的夜：一盏灯，几个人凑在一起 */
    yard({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: null }); lens(v, 1, () => { box(-1400, 86, 3400, 146, '#54465a'); for (let x = -500; x < 900; x += 34) { box(x, 70, 20, 17, '#54465a'); for (let r = 0; r < 4; r++) box(x + (r % 2) * 15, 100 + r * 31, 22, 11, 'rgba(20,10,30,.2)', 2); } flat(228, '#4a3a44'); glow(200, 214, 190, 0.6, '255,190,110'); house(20, 232, 1.2, 0, '#7a6660', '#5e4c4c'); house(392, 232, 1.2, 0, '#7a6660', '#5e4c4c');
        const laugh = ramp(s, 1, 1.8), hush = ramp(s, 3, 3.8); person('servant', 262, 244, { k: 0.96, face: -1, lean: 0.16, h1: [26, -56], breath: br(now) * 2 }); person('woman', 142, 246, { face: 1, nod: lerp(-0.2 * laugh, 0.12, hush), breath: br(now) + Math.sin(now * 14) * laugh * (1 - hush), h1: [lerp(12, 13, hush), lerp(-46, -91, hush)] }); person('man2', 104, 242, { face: 1, breath: br(now, 1), h1: [14, -50] }); person('elder', 300, 246, { face: -1, breath: br(now, 2), h1: [14, -58] }); staff(286, 246, 92); person('child', 172, 252, { k: 0.66, face: 1, h1: [20, -60], breath: br(now, 3) }); box(188, 232, 30, 20, '#7a5a48', 4); oil(200, 231, 1.3, now); });
    },
    /** 夜里过河的队伍，月亮，没有火把 */
    march({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [90, 34, 13], hills: ['#2a3158', '#20264a'], y: 180 });
      lens(v, 1, () => { flat(194, '#28324a'); poly([[-1500, 206], [1900, 200], [1900, 250], [-1500, 256]], '#33507c'); for (let n = 0; n < 20; n++) { const x = -260 + ((n * 47 + now * 20) % 940); limb([[x, 212 + (n % 5) * 9], [x + 22, 212 + (n % 5) * 9]], 'rgba(200,218,244,.4)', 1.7); }
        for (let r = 0; r < 4; r++) for (let n = 0; n < 40; n++) { const x = -420 + ov(n / 40 + now * 0.012) * 1100, i = r * 40 + n; mini(x + RN[i] * 12, 216 + r * 9 - Math.abs(Math.sin(now * 5 + i)) * 1.6, 1.15, ['#4a5270', '#565a78', '#414a68'][i % 3], i % 3 === 0); }
        poly([[-1500, 262], [1900, 256], [1900, 900], [-1500, 900]], '#1f283c'); const x = lerp(120, 236, p.go); [['man', -46], ['brother2', -88], ['man2', -128]].forEach(([w, o], n) => person(w, x + o, 272, { k: 0.98, face: 1, step: now * 5 + n, h1: [20, -50] })); person('saulyoung', x, 276, { k: TALL, face: 1, step: now * 5, lean: 0.08, h1: [24, -56] }); limb([[x + 29, 276], [x + 28, 162]], '#7a4c2c', 3.4); });
      night(0.28);
    },
    /** 亚扪人的营在中间，三队人从三面进来 */
    camp({ s, now, p, B }) {
      const go = p.go, hit = ramp(go, 0.7, 1), v = cam(p, now); wash(['#0b0f2c', '#1a2350', '#3a3f70']); fade(hit, () => wash(['#1c2248', '#4a4270', '#a8706e'])); lens(v, 0.12, () => stars(1 - hit * 0.7, now)); lens(v, 0.4, () => ridge(150, 22, '#2a2f56', 0.012, 2));
      lens(v, 1, () => { flat(160, '#4a4658'); oval(204, 226, 190, 50, '#5a5260');
        const T = []; for (let n = 0; n < 15; n++) T.push([88 + (n % 5) * 58 + (Math.floor(n / 5) % 2) * 22, 200 + Math.floor(n / 5) * 26, n]); for (const [x, y, n] of T) { const f = cl(hit * 2.4 - RN[n + 11] * 1.2); if (f > 0.5) put(x, y, 0.95, () => { poly([[-30, 0], [-12, -9], [10, -6], [30, 0]], '#7a3438'); limb([[-20, -2], [8, -10]], '#c9a26a', 2); }); else camp(x, y, 0.95 - f * 0.3, '#8a3c40', '#66282e'); }
        // 三队：左、上、右
        const G = [[-190, 232, 64, 0], [204, 166, 0, 34], [598, 232, -64, 0]]; G.forEach(([x, y], q) => { const tx = lerp(x, q === 0 ? 106 : q === 1 ? 204 : 302, ramp(go, 0.1, 1)), ty = lerp(y, q === 1 ? 206 : 232, ramp(go, 0.1, 1)); for (let n = 0; n < 42; n++) { const i = q * 42 + n; mini(tx + (RN[i] * 2 - 1) * (q === 1 ? 86 : 66), ty + (RN[i + 130] - 0.5) * (q === 1 ? 20 : 62) - Math.abs(Math.sin(now * 7 + i)) * 2, 1.12, ['#c9b48a', '#8a9a8f', '#a99a7a', '#7f93a0'][i % 4], i % 3 === 0); } });
        if (hit > 0.05) { S.dust(238, now, 0.2 * hit, '230,190,170'); for (let n = 0; n < 16; n++) { const u = ov(now * 0.13 + n / 16), a = n * 2.4; S.soldier(204 + Math.cos(a) * (60 + u * 260), 226 + Math.sin(a) * (16 + u * 40), 1.05, '#8c4038', '#b0805a'); } }
        person('saulyoung', lerp(-150, 128, ramp(go, 0.1, 1)), 268, { k: 0.86, face: 1, lean: 0.2, step: now * 8, h1: [22, -104], h2: [-14, -50] }); { const x = lerp(-150, 128, ramp(go, 0.1, 1)) + 19; limb([[x, 180], [x + 14, 146]], '#8a5a34', 3.6); } });
    },
    /** 天热的时候：没有两个人还在一起 */
    flee({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [200, 40, 19], hills: ['#c0a878', '#a88f60'], y: 182 });
      lens(v, 1, () => { flat(200, '#d9ba84'); for (const [x, y, k] of [[-140, 262, 1.2], [90, 212, 0.6], [330, 218, 0.7], [470, 270, 1.3]]) rock(x, y, k, '#b8986c', '#977a52');
        for (const [x0, y, k, d] of [[70, 214, 1.3, -1], [320, 212, 1.2, 1], [130, 236, 2, -1], [290, 246, 2.3, 1], [430, 226, 1.6, 1], [-40, 224, 1.6, -1]]) { const x = x0 + d * s * 2.2 * k, b = Math.abs(Math.sin(now * 9 + x0)) * 2 * k; box(x - 2.6 * k, y - 13 * k - b, 5.2 * k, 9 * k, '#8c4038', 2 * k); for (const e of [-1, 1]) limb([[x, y - 5 * k - b], [x + e * Math.sin(now * 9 + x0) * 5 * k, y]], '#6a2c2a', 2 * k); oval(x + d * k, y - 15.6 * k - b, 2.5 * k, 2.7 * k, '#b0805a'); oval(x, y + 2, 6 * k, 1.4 * k, 'rgba(90,60,30,.25)'); }
        for (const [x, y, r] of [[196, 262, 0], [240, 254, 0.5], [150, 268, -0.3]]) put(x, y, 1, () => { limb([[-34, 0], [28, -5]], '#a87a48', 3); poly([[27, -9], [44, -6], [28, -1]], '#dfe3e2'); }, r); oval(216, 268, 20, 7, '#8a5a34'); oval(216, 266, 17, 5.6, '#b07a46'); });
    },
    trial: trialSet, trialB: trialSet,
    /** 吉甲：河边立着的石头，立王 */
    gilgal({ s, now, p }) {
      const v = cam(p, now), c = ramp(p.crown, 0.1, 0.8); sky('day', v, now, { sun: [310, 46, 14], hills: ['#a9b08c', '#8f9a70'], y: 178 });
      lens(v, 1, () => { flat(196, '#b7aa72'); poly([[-1500, 200], [1900, 194], [1900, 210], [-1500, 216]], '#6fa0b8'); for (let n = 0; n < 12; n++) put(-20 + n * 40, 220 - Math.sin((n / 11) * Math.PI) * 6, 0.9, () => { poly([[-10, 0], [-11, -24], [-5, -32], [6, -30], [11, -14], [10, 0]], '#a39a8c'); poly([[3, 0], [5, -30], [11, -14], [10, 0]], '#847b6e'); });
        throng(-460, 90, 232, 3, 15, now, { k: 1.25 }); throng(316, 880, 232, 3, 15, now, { k: 1.25, o: 40 }); S.above(212, 236, 0.4 * p.crown, now);
        const cy = p.crown > 0.97; [['man', 60, 1], ['woman', 28, 1], ['brother', 92, 1], ['scoff1', 338, -1], ['scoff2', 372, -1], ['woman2', 404, -1]].forEach(([w, x, f], n) => person(w, x, 258 + (n % 2) * 4, { k: 0.97, face: f, breath: br(now, n), h1: cy ? [20, -88 - Math.sin(now * 5 + n) * 6] : [10, -44] }));
        person(cy ? 'saul' : 'saulyoung', 218, 262, { k: TALL, face: -1, nod: lerp(0.3, 0, p.crown), breath: br(now) }); const ax = lerp(150, 168, c); person('samuel', ax, 262, { k: 1, face: 1, breath: br(now, 1), h1: cy ? [28, -84] : [lerp(20, 30, c), lerp(-60, -106, c)], h2: cy ? null : [lerp(16, 26, c), lerp(-56, -102, c)] }); if (!cy) { const x = ax + lerp(24, 42, c), y = 262 - lerp(60, 118, c); limb([[x - 9, y], [x + 9, y]], '#f4cf7d', 4); for (const u of [-8, 0, 8]) limb([[x + u, y], [x + u, y - 6]], '#f4cf7d', 3); } });
    },
    /** 夜里大家坐在火边吃祭肉 */
    feast({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#5c3c5c', '#46304c'], y: 186 }); lens(v, 1, () => { flat(204, '#5c4a4c'); throng(-500, 940, 214, 2, 15, now, { k: 1.05 }); night(0.3, '30,16,44'); for (const [x, y, k] of [[-120, 232, 0.8], [520, 232, 0.8], [220, 262, 1.4]]) blaze(x, y, 30 * k, 38 * k, now); altar(330, 232, 1, now, 22);
        for (const [w, x, y, f, h] of [['man', 146, 256, 1, [26, -44]], ['brother', 288, 258, -1, [22, -62]], ['scoff1', 322, 262, -1, [26, -40]], ['woman', 380, 256, -1, null], ['man2', 414, 260, -1, [22, -62]]]) { person(w, x, y, { k: 0.96, face: f, sit: 1, seat: 12, legs: 'cross', breath: br(now, x), h1: h }); if (h) oval(x + f * h[0], y + h[1] - 3, 6, 4, '#a8603c', 0.3); }
        person('saul', 250, 248, { k: TALL, face: -1, breath: br(now), h1: [24, -86 - Math.sin(now * 3) * 4], h2: [-16, -76] }); for (const [w, x, o] of [['woman2', -30, 0], ['servant', -62, 1], ['child', -92, 2]]) person(w, x, 246, { k: w === 'child' ? 0.66 : 0.96, face: 1, step: now * 4 + o, h1: [20, -96 - Math.sin(now * 5 + o) * 6], h2: [-16, -90] });
        person('samuel', 84, 260, { face: 1, sit: 1, seat: 20, breath: br(now, 1), nod: 0.04, h1: [20, -44] }); box(66, 242, 30, 18, '#7a6a64', 5); staff(104, 262, 92, 0); glow(92, 176, 40, 0.3, '255,190,120'); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
