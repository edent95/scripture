// 《撒母耳记下》第 20 章，「讲成故事」的写法：一声角号又把国家吹散；约押在大石头旁边杀了顶替他的人，追到最北边，要毁掉一座城；墙头上一个没有名字的女人把他拦住了。
// 镜头：p 里的 cx、cy、z。王宫、城门在 david-stage.js，人物长相在 bible-stage.js 的 FOLK 和 DAVID_FOLK，这里只加亚玛撒、示巴和城里的女人。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL, ROOF, davidStage } from './david-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  ...DAVID_FOLK,
  amasa: { ...FOLK.joab, hair: '#5c3a22', beard: '#5c3a22', cloth: '#7f8a5a', top: '#7f8a5a', shade: '#626b44', sash: '#e0b060' },
  rebel: { ...FOLK.man, hair: '#3a221a', beard: '#3a221a', cloth: '#b5532f', top: '#b5532f', shade: '#8f3f22', sash: '#3a2a22' },
  wise: { ...FOLK.naomi, hair: '#8a7f78', cloth: '#3f7f86', top: '#3f7f86', shade: '#2f6268', sash: '#f0d9a0', wrap: '#ecd9b0', band: '#3f7f86' },
};
const LAND = { cx: 200, cy: 150, z: 1 };
const FORD = { ...LAND, horn: 0, argue: 1, go: 0 };
const COURT = { ...LAND, shut: 0, dx: 250, out: 0 };
const THRONE = { ...LAND, ax: 176, tell: 0, sad: 0 };
const STONE = { ...LAND, ax: 520, jx: 96, slip: 0, near: 0, grip: 0 };
const SIEGE = { ...LAND, up: 0, ram: 0, wom: 0, jx: 60, talk: 0, plea: 0, yes: 0, horn: 0, home: 0 };
const START = {
  ford: FORD, homeward: { ...LAND, x: 60 }, court: COURT,
  hall: { ...THRONE, ax: 176 }, watch: { ...LAND, sun: 0 }, hallB: { ...THRONE, ax: 40 }, march: { ...LAND, x: 0 },
  stone: STONE, burst: { ...LAND, z: 1.6 }, halt: { ...LAND, cry: 0 }, cloak: { ...LAND, z: 1.1 }, feet: { ...LAND, cy: 196, z: 2 }, lead: { ...LAND, z: 1.1 },
  run: { ...LAND, x: 60 }, gate: { ...LAND, x: 60, shut: 0 },
  siege: SIEGE, home: { ...LAND, ears: 0 }, siegeB: { ...SIEGE, up: 1, jx: 60 }, elders: LAND, yard: LAND, siegeC: { ...SIEGE, up: 1, wom: 1, jx: 178 },
  hide: { ...LAND, there: 1 }, tell: { ...LAND, x: 90 }, siegeD: { ...SIEGE, up: 1, jx: 150 },
  back: { ...LAND, x: 20 }, list: LAND, row: LAND, plough: { ...LAND, dry: 0 },
};
export const BEATS = chain(START, [
  ['大卫刚刚过了约旦河', 'ford', 7, { cx: 180, cy: 146, z: 0.78 }],
  ['接王回来，怎么没有叫我们', 'ford', 6, { cx: 196, cy: 158, z: 1.35 }],
  ['人群里走出来一个人', 'ford', 6, { cx: 250, cy: 156, z: 2, horn: 0.7, argue: 0.4 }],
  ['号声一响', 'ford', 5, { cx: 226, cy: 146, z: 1.25, horn: 1, argue: 0 }],
  ['各人回自己的帐篷去吧', 'ford', 6, { cx: 252, cy: 154, z: 1.75, horn: 0 }],
  ['北边的人都转过身', 'ford', 8, { cx: 250, cy: 148, z: 0.85, go: 1 }],
  ['紧紧跟着他们的王', 'homeward', 7, { cx: 200, cy: 160, z: 1.25, x: 130 }],
  ['有十个女人在那里等他', 'court', 8, { cx: 200, cy: 158, z: 1.1 }],
  ['大卫把她们关在一座房子里', 'court', 7, { cx: 250, cy: 160, z: 1.5, dx: 380, out: 1 }],
  ['活着却像守寡一样', 'court', 8, { cx: 132, cy: 160, z: 1.9, shut: 1, dx: 560, out: 1 }],
  ['大卫要赶快派人去追', 'hall', 6, { cx: 262, cy: 148, z: 1.2, ax: -40 }],
  ['他没有叫约押，他叫来了亚玛撒', 'hall', 8, { cx: 210, cy: 156, z: 1.15, ax: 236 }],
  ['你替我把犹大人召集来', 'hall', 7, { cx: 288, cy: 154, z: 1.9, tell: 1 }],
  ['约押靠着柱子，看着他走远', 'hall', 7, { cx: 128, cy: 156, z: 1.6, ax: -130, tell: 0 }],
  ['第一天过去了', 'watch', 7, { cx: 190, cy: 148, z: 0.9, sun: 0.55 }],
  ['第三天，太阳落到山后面', 'watch', 7, { cx: 214, cy: 156, z: 1.5, sun: 1 }],
  ['他叫来亚比筛', 'hallB', 7, { cx: 240, cy: 156, z: 1.2, ax: 214 }],
  ['要比押沙龙造成的更大', 'hallB', 6, { cx: 292, cy: 152, z: 1.8, tell: 1 }],
  ['他停了一停', 'hallB', 6, { cx: 322, cy: 134, z: 2.7, tell: 0, sad: 1 }],
  ['队伍出了城', 'march', 8, { cx: 190, cy: 158, z: 1.3, x: 70 }],
  ['基遍的路边有一块大石头', 'stone', 6, { cx: 236, cy: 144, z: 0.8 }],
  ['亚玛撒迎面来了', 'stone', 6, { cx: 256, cy: 154, z: 1.1, ax: 300 }],
  ['剑就从鞘里掉了出来', 'stone', 6, { cx: 172, cy: 196, z: 2.3, jx: 160, slip: 1 }],
  ['我的兄弟，你平安吗', 'stone', 5, { cx: 216, cy: 158, z: 1.6, jx: 196, ax: 262, slip: 1, near: 1 }],
  ['抓住亚玛撒的胡子', 'stone', 6, { cx: 236, cy: 160, z: 2.1, jx: 222, ax: 258, grip: 1 }],
  ['另一只手里有剑', 'stone', 6, { cx: 208, cy: 190, z: 3 }],
  ['约押把剑刺进他的肚子', 'burst', 6, { cx: 200, cy: 118, z: 1 }],
  ['都停住了', 'halt', 8, { cx: 222, cy: 156, z: 1.3, cry: 1 }],
  ['在他身上盖了一件衣服', 'cloak', 7, { cx: 212, cy: 176, z: 1.7 }],
  ['脚步声又响起来', 'feet', 7, { cx: 230, cy: 206, z: 2.2 }],
  ['现在走在最前面的', 'lead', 7, { cx: 226, cy: 150, z: 1.6 }],
  ['示巴一直往北跑', 'run', 8, { cx: 230, cy: 150, z: 1.05, x: 250 }],
  ['城门在他身后关上', 'gate', 7, { cx: 224, cy: 160, z: 1.5, x: 230, shut: 1 }],
  ['把城围了起来', 'siege', 6, { cx: 150, cy: 150, z: 0.85 }],
  ['倒在城墙外面', 'siege', 8, { cx: 150, cy: 158, z: 1.2, up: 1 }],
  ['他们开始撞墙', 'siege', 6, { cx: 206, cy: 180, z: 1.7, up: 1, ram: 1 }],
  ['架子上的水罐就跳一跳', 'home', 6, { cx: 246, cy: 116, z: 1.7 }],
  ['一个孩子捂住了耳朵', 'home', 6, { cx: 176, cy: 178, z: 2, ears: 1 }],
  ['城墙上面站出来一个女人', 'siegeB', 6, { cx: 256, cy: 126, z: 1.15, ram: 1, wom: 1 }],
  ['「听啊！听啊！」', 'siegeB', 5, { cx: 308, cy: 92, z: 2.2, plea: 0.7 }],
  ['撞墙的声音停了', 'siegeB', 7, { cx: 206, cy: 146, z: 1.05, ram: 0, jx: 178, plea: 0 }],
  ['「你是约押吗？」', 'siegeB', 6, { cx: 240, cy: 140, z: 1.4 }],
  ['要请教，就到亚比拉去请教', 'elders', 8, { cx: 206, cy: 160, z: 1.4 }],
  ['一座在以色列里如同母亲的城', 'yard', 8, { cx: 200, cy: 156, z: 1.25 }],
  ['她的手按在墙头上', 'siegeC', 7, { cx: 158, cy: 140, z: 0.86 }],
  ['你为什么要吞掉耶和华的产业', 'siegeC', 6, { cx: 304, cy: 94, z: 2.1, plea: 1 }],
  ['绝对不会，绝对不会', 'siegeC', 6, { cx: 184, cy: 164, z: 2, plea: 0, yes: 1 }],
  ['举手攻击了大卫王', 'hide', 6, { cx: 204, cy: 170, z: 1.6 }],
  ['他的头会从城墙上丢给你', 'siegeC', 6, { cx: 250, cy: 128, z: 1.4, yes: 0 }],
  ['去见全城的人', 'tell', 8, { cx: 206, cy: 160, z: 1.25, x: 150 }],
  ['城里的人割下示巴的头', 'hide', 6, { cx: 190, cy: 190, z: 2, there: 0 }],
  ['约押把角号举到嘴边', 'siegeD', 6, { cx: 164, cy: 156, z: 1.9, horn: 1 }],
  ['兵丁放下撞墙的木头', 'siegeD', 8, { cx: 150, cy: 142, z: 0.8, horn: 0, home: 1, jx: -20 }],
  ['城墙还立着', 'siegeD', 7, { cx: 290, cy: 112, z: 1.35, home: 1, wom: 1, jx: -400 }],
  ['约押回到耶路撒冷', 'back', 6, { cx: 90, cy: 156, z: 1.2, x: 120 }],
  ['回来见他的，是约押', 'back', 7, { cx: 256, cy: 154, z: 1.35, x: 214 }],
  ['后面只有一张名单', 'list', 7, { cx: 206, cy: 176, z: 1.8 }],
  ['往下是管亲兵的', 'row', 7, { cx: 190, cy: 152, z: 1.05 }],
  ['兵都回家种地去了', 'plough', 6, { cx: 200, cy: 156, z: 1.1 }],
  ['地里没有长出粮食', 'plough', 8, { cx: 206, cy: 176, z: 1.35, dry: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), D = davidStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, soldier, oil, tree, cam, flat, sky, house, jar, bush, blaze } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, moving = (a, b) => Math.abs(a - b) > 2.5, md = (x, n = 1) => ((x % n) + n) % n;
  /** 羊角号：吹口在 (x, y)，弯着往前往上 */
  const horn = (x, y, face = 1, rot = 0) => put(x, y, 1, () => { g.beginPath(); g.moveTo(0, -1.6); g.quadraticCurveTo(17, 2, 27, -17); g.lineTo(36, -13); g.quadraticCurveTo(24, 11, 0, 2); g.closePath(); g.fillStyle = '#d9b27a'; g.fill(); limb([[27, -17], [36, -13]], '#8a5f3a', 2.6); limb([[10, 2.4], [12, -1]], '#a87c48', 1.6); limb([[17, 1], [19, -5]], '#a87c48', 1.6); }, rot, face);
  /** 剑：护手在 (x, y)，剑尖朝右 */
  const sword = (x, y, rot = 0, k = 1) => put(x, y, k, () => { poly([[0, -2.6], [34, -2.2], [41, 0], [34, 2.2], [0, 2.6]], '#dde3e4'); limb([[3, 0], [34, 0]], '#aeb8bc', 1); limb([[0, -6], [0, 6]], '#c9a04a', 3); limb([[-10, 0], [-1, 0]], '#5a3a2a', 4); }, rot);
  const spear = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a6038', 2.6); poly([[-4, -h + 2], [0, -h - 14], [4, -h + 2]], '#dbe0e0'); }, rot);
  /** 远一点的老百姓：袍子和头 */
  const folk = (x, y, k, c, w, step = 0) => put(x, y + (step ? -Math.abs(Math.sin(step)) * 1.4 : 0), k, () => { poly([[-7, 0], [-6, -30], [6, -30], [8, 0]], c); oval(0, -29, 6.4, 5, c); oval(0, -38, 5, 5.6, '#a26a44'); oval(-1, -40, 5.6, 4.6, w); });
  const CL = ['#a9743c', '#5d7a78', '#8f3f3a', '#c9b48a', '#6f7f3f', '#7a5a7a'], HD = ['#e0cfa4', '#3a2a22', '#d8d2c0', '#2a1c1a'];
  const grass = (y0, now, c, n0 = 60, c2 = '#6d8449') => { for (let n = 0; n < n0; n++) { const x = -420 + RN[n] * 1300, y = y0 + RN[n + 90] * 56, w = Math.sin(now * 1.4 + x * 0.02) * 3; limb([[x, y], [x + w, y - 8 - RN[n + 180] * 6]], n % 3 ? c : c2, 1.8); } };
  /** 一排兵走着，从 x0 起 n 个 */
  const file = (x0, y, n, gap, k, now, go = 1) => { for (let i = 0; i < n; i++) soldier(x0 + i * gap, y + (go ? -Math.abs(Math.sin(now * 5 + i * 1.7)) * 1.2 : 0), k, ['#8c3a34', '#6f5a3f', '#5a5f6a'][i % 3], '#a26a44'); };
  /** 大石头 */
  const great = (x, y, k, c = '#b3a390', d = '#8c7d70') => put(x, y, k, () => { oval(4, 1, 84, 8, 'rgba(60,46,36,.22)'); poly([[-66, 0], [-72, -38], [-58, -84], [-20, -104], [26, -98], [56, -66], [70, -24], [68, 0]], c); poly([[20, 0], [10, -56], [26, -98], [56, -66], [70, -24], [68, 0]], d); poly([[-58, -84], [-20, -104], [26, -98], [4, -86], [-34, -74]], '#cdbfab'); limb([[-50, -34], [-28, -28], [-20, -8]], d, 2.4); });
  const field = (v, now, kind) => { sky(kind, v, now, { sun: kind === 'dusk' ? [80, 124, 18] : [330, 44, 15], hills: kind === 'dusk' ? ['#8a5a74', '#6d4a66'] : ['#a9b596', '#8c9f78'], y: 198 }); };

  const ford = ({ s, now, p, B }) => {
    const v = cam(p, now); field(v, now, 'day');
    lens(v, 0.8, () => { for (const x of [-300, -210, -60, 470, 560, 690]) S.palm(x, 208, 0.8, now); });
    lens(v, 1, () => {
      flat(206, '#8fa56a'); box(-1600, 210, 3600, 24, '#4f93ae'); for (let n = 0; n < 30; n++) { const x = -700 + n * 62 + md(now * 7, 62); limb([[x, 215 + (n % 3) * 6], [x + 22, 215 + (n % 3) * 6]], 'rgba(230,244,240,.55)', 1.8); } for (let x = -700; x < 1100; x += 34) limb([[x, 212], [x + 2, 198 - RN[Math.abs(x) % 90] * 8]], '#6f8f4a', 2.4);
      flat(233, '#d2b684'); for (let n = 0; n < 26; n++) oval(-300 + RN[n] * 1100, 246 + RN[n + 40] * 70, 5, 2.2, '#b99c6c');
      const go = p.go, w = go > 0.02 && go < 0.98;
      for (let n = 0; n < 9; n++) folk(-120 + n * 24 + (n % 2) * 6, 236 + (n % 2) * 4, 1.25, CL[n % 6], HD[n % 4]);
      for (let n = 0; n < 15; n++) { const d = cl(go * 1.5 - (n % 5) * 0.1), x = 296 + n * 21 + d * 520; folk(x, 236 + (n % 3) * 3, 1.25, CL[(n + 2) % 6], HD[(n + 1) % 4], w ? now * 6 + n : 0); }
      person('davidking', 88, 242, { face: 1, breath: br(now), nod: 0.06 + go * 0.15 });
      const a = p.argue, q = (o) => Math.sin(now * 3 + o) * 6 * a;
      person('judah', 146, 243, { face: 1, breath: br(now, 1), lean: 0.12 * a, h1: a > 0.05 ? [lerp(6, 32, a), lerp(-40, -66, a) + q(0)] : null }); person('man', 172, 246, { face: 1, breath: br(now, 2), h1: a > 0.5 ? [28, -56 + q(2)] : null });
      const h = p.horn, gx = go * 560, gw = w ? now * 5 : null, f = go > 0.02 ? 1 : -1;
      person('man2', 214 + gx * 0.9 - 22 * p.horn - (B.at.startsWith('各人') ? 26 : 0), 246, { face: f, step: gw, breath: br(now, 3), lean: 0.12 * a, h1: a > 0.05 ? [lerp(6, 32, a), lerp(-40, -64, a) + q(1)] : null }); person('brother2', 330 + gx, 244, { face: f, step: gw, breath: br(now, 1) }); person('simeon', 362 + gx, 247, { face: f, step: gw, breath: br(now, 2) });
      const call = B.at.startsWith('各人'); person('rebel', 268 + go * 620, 244, { face: go > 0.02 ? 1 : -1, step: gw, breath: br(now), lean: -0.1 * h, h1: h > 0.05 ? [lerp(8, 24, h), lerp(-44, -86, h)] : call ? [30, -84 + Math.sin(now * 2.4) * 3] : null, h2: call ? [-24, -72] : null });
      if (go < 0.02) { if (h > 0.05) horn(268 - lerp(12, 11, h), 244 - lerp(48, 91, h), -1, lerp(0.7, 0, h)); else horn(272, 206, -1, 1.5); }
      if (h > 0.9) for (let n = 0; n < 6; n++) { const u = md(now * 0.6 + n / 6), y = 218 - 80 + (n % 3 - 1) * 26 * u; limb([[224 - u * 96, y], [212 - u * 96, y - (n % 3 - 1) * -3]], `rgba(255,246,214,${0.75 * (1 - u)})`, 2.4); }
    });
  };
  const stone = ({ s, now, p, B }) => {
    const v = cam(p, now); field(v, now, 'day'); lens(v, 0.7, () => { for (const [x, k] of [[-120, 0.7], [-60, 0.9], [470, 0.8], [540, 0.7]]) tree(x, 212, k, '#7f9a5a', '#667f48'); });
    lens(v, 1, () => {
      flat(212, '#a7ad6e'); poly([[-1500, 232], [1900, 228], [1900, 266], [-1500, 272]], '#dcc594'); flat(268, '#97a062'); great(400, 230, 1.15); grass(268, now, '#bcc27c'); grass(214, now, '#bcc27c', 30);
      file(-330, 240, 14, 24, 1.9, now, 0); file(-318, 252, 13, 24, 1.9, now, 0); if (p.ax < 420) file(p.ax + 90, 244, 5, 26, 1.9, now, 0);
      const aw = moving(p.ax, B.p.ax) && s < 3.1, jw = moving(p.jx, B.p.jx) && s < 3.1, near = p.near, gr = p.grip, first = B.at.startsWith('剑就从');
      person('abishai', 44, 240, { face: 1, breath: br(now, 2) });
      if (p.slip > 0.02 || first) { const d = first ? ramp(s, 1.6, 2.3) : 1; if (near < 0.05) sword(p.jx + 3 + d * 16, lerp(200, 243, d * d), lerp(1.5, 0.08, d)); }
      person('amasa', p.ax, 242, { face: -1, step: aw ? now * 5 : null, breath: br(now, 1), h1: near > 0.05 && gr < 0.5 ? [lerp(6, 28, near), lerp(-40, -56, near)] : null, nod: 0.03 });
      if (near > 0.05) { const hx = p.jx - 15, hy = 242 - 39; sword(hx, hy, 2.5); }
      person('joab', p.jx, 242, { face: 1, step: jw ? now * 5 : null, breath: br(now), lean: gr * 0.12, h1: gr > 0.02 ? [lerp(12, 29, gr), lerp(-50, -82, gr)] : near > 0.05 ? [22, -58] : null, h2: near > 0.05 ? [-15, -39] : null });
    });
  };
  const hall = ({ s, now, p, B }) => {
    const v = cam(p, now), late = B.set === 'hallB'; D.hall(v, now, { time: late ? 'dusk' : 'day' });
    lens(v, 1, () => {
      const w = moving(p.ax, B.p.ax) && s < 3.1, away = B.p.ax < p.ax - 2;
      if (!late) person('joab', 170, 240, { face: B.at.startsWith('约押靠') && p.ax < 150 ? -1 : 1, lean: B.at.startsWith('约押靠') && p.ax < 150 ? -0.1 : 0.02, breath: br(now, 2), nod: 0.08, h1: [15, -56], h2: [13, -51] });
      person(late ? 'abishai' : 'amasa', p.ax, 243, { face: away ? -1 : 1, step: w ? now * 5 : null, breath: br(now, 1), nod: w ? 0 : 0.2 });
      person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, breath: br(now), lean: 0.05 + p.tell * 0.12, nod: 0.05 + p.sad * 0.45, h1: p.tell > 0.02 ? [lerp(17, 36, p.tell), lerp(-43, -62 - Math.sin(now * 1.8) * 2, p.tell)] : p.sad > 0.02 ? [lerp(17, 14, p.sad), lerp(-43, -52, p.sad)] : null });
    });
  };
  /** 亚比拉的城墙：右边是墙，左边是围城的军队 */
  const siege = ({ s, now, p, B }) => {
    const v = cam(p, now), end = B.set === 'siegeD', kind = end ? 'dawn' : B.set === 'siege' ? 'day' : 'dusk', C = end ? ['#e0bd95', '#c49d78', '#a98262'] : B.set === 'siege' ? ['#d9c197', '#bfa67c', '#a08862'] : ['#c79a7c', '#a87c68', '#8a6258'];
    sky(kind, v, now, { sun: kind === 'dusk' ? [70, 126, 18] : [90, 60, 16], hills: kind === 'day' ? ['#b7c4cc', '#8c9f78'] : ['#9a7a90', '#7a5f70'], y: 192 }); lens(v, 0.3, () => { poly([[-420, 190], [-250, 112], [-190, 100], [-60, 128], [120, 190]], kind === 'day' ? '#a9b8c6' : '#a98298'); poly([[-262, 118], [-250, 112], [-190, 100], [-128, 113], [-176, 120], [-214, 116]], '#f3ece4'); });
    lens(v, 1, () => {
      flat(212, kind === 'day' ? '#a9a86c' : '#93805c');
      const gone = end ? p.home : 0;
      if (gone < 0.98) for (let r = 0; r < 3; r++) file(-500 - gone * 700 - r * 10, 214 + r * 10, r === 2 ? 20 : 25, 27, 1.9 + r * 0.2, now, gone > 0.02);
      if (!end) for (const [x, k] of [[-300, 0.5], [-210, 0.6], [-120, 0.5]]) S.tent(x, 212, k, kind === 'dusk' ? 0.8 : 0);
      // 城里露出来的房顶，墙，墙垛
      if (p.wom > 0.02) { const lift = lerp(212, 156, ramp(p.wom, 0, 0.7)); const pl = p.plea; person('wise', 306, lift, { face: -1, breath: br(now, 1), lean: 0.1, nod: 0.12, h1: [lerp(27, 33, pl), lerp(-47, -72 - Math.sin(now * 2) * 2, pl)], h2: pl > 0.4 ? [-26, -70] : [20, -46] }); }
      box(250, 110, 1700, 134, C[0]); for (let r = 0; r < 5; r++) for (let n = 0; n < 30; n++) if (RN[n * 5 + r] > 0.35) box(256 + n * 42 + (r % 2) * 18, 124 + r * 23, 36, 18, C[1], 2); box(244, 106, 1710, 7, C[2]);
      for (let n = 0; n < 40; n++) if (n !== 1 && n !== 2) box(248 + n * 24, 92, 15, 16, C[0], 1); box(250, 110, 12, 134, C[2]); for (const x of [430, 640]) { box(x, 70, 62, 174, C[1]); D.merlons(x - 3, x + 66, 70, 1, C[1]); box(x + 26, 96, 9, 22, C[2], 1); }
      // 土垒
      const up = end ? 1 : B.at.startsWith('倒在') ? ramp(s, 0.3, 7) : p.up; if (up > 0.01) { const y = lerp(236, 158, up); poly([[-70, 240], [60, lerp(238, 214, up)], [180, lerp(238, 176, up)], [249, y], [249, 242]], '#a9805a'); poly([[-70, 240], [60, lerp(239, 226, up)], [249, lerp(240, 204, up)], [249, 242]], '#8f6a48'); }
      if (B.set === 'siege' && B.at.startsWith('倒在')) for (let n = 0; n < 6; n++) { const u = md(now * 0.1 + n / 6), x = lerp(-60, 226, u), y = lerp(238, lerp(238, 176, up), u); person(['servant', 'sailor2', 'joshua'][n % 3], x, y, { k: 0.62, face: 1, step: now * 5 + n * 2, lean: 0.22, h1: [18, -76], h2: [12, -74] }); put(x + 8, y - 56, 1, () => { poly([[-9, -8], [9, -8], [6, 3], [-6, 3]], '#8a5f38'); oval(0, -8, 9, 4, '#a9805a'); }); }
      flat(240, kind === 'day' ? '#c4ab78' : '#a58560');
      if (B.at.startsWith('把城')) { for (const [x, k] of [[-150, 0.7], [20, 0.75], [150, 0.7]]) S.tent(x, 246, k, 0); file(-420, 262, 26, 34, 2.4, now, 0); file(-404, 280, 30, 34, 2.5, now, 0); }
      // 撞墙的木头
      const hit = p.ram > 0.05 ? Math.pow(Math.abs(Math.sin(now * 1.9)), 3) : 0, rx = 236 - 28 * (1 - hit) * (p.ram > 0.05 ? 1 : 1), drop = end ? ramp(p.home, 0, 0.3) : 0, ry = lerp(204, 240, drop);
      if (B.set === 'siege' ? B.at.startsWith('他们') : 1) { if (gone < 0.05 && !(B.set !== 'siege' && p.ram < 0.05)) for (const [i, x] of [[0, 96], [1, 142], [2, 186]]) person(['servant', 'joshua', 'sailor2'][i], x - 28 * (1 - hit) + 8, 243, { k: 0.95, face: 1, lean: 0.2 + hit * 0.14, h1: [24, -40], h2: [18, -38], step: hit > 0.1 && hit < 0.9 ? now * 4 + i : null }); limb([[rx - 172, ry + (p.ram > 0.05 ? 0 : 34)], [rx, ry + (p.ram > 0.05 ? 0 : 34)]], '#7a4f30', 13); limb([[rx - 6, ry + (p.ram > 0.05 ? 0 : 34)], [rx + 3, ry + (p.ram > 0.05 ? 0 : 34)]], '#8d9298', 15); if (hit > 0.9) for (let n = 0; n < 7; n++) oval(250 - RN[n] * 24, 196 + RN[n + 9] * 26, 2.6, 2, '#efdcb8'); }
      if (B.set !== 'siege' && p.ram < 0.6) { const w = moving(p.jx, B.p.jx) && s < 3.1, back = B.p.jx < p.jx - 2, h = back ? 0 : p.horn, yes = p.yes; if (h > 0.05) horn(p.jx + 11, 246 - lerp(60, 92, h), 1, 0); person('joab', p.jx, 246, { face: back ? -1 : 1, step: w ? now * 5 : null, breath: br(now), nod: w ? 0 : lerp(-0.42, 0, h), lean: -0.04, h1: h > 0.05 ? [lerp(8, 25, h), lerp(-44, -87, h)] : yes > 0.02 ? [lerp(8, 32, yes), lerp(-42, -62 + Math.sin(now * 2.6) * 3, yes)] : null, h2: yes > 0.02 ? [lerp(-5, -22, yes), lerp(-40, -58, yes)] : null }); }
    });
  };
  return {
    ford, hall, hallB: hall, stone, siege, siegeB: siege, siegeC: siege, siegeD: siege,
    /** 犹大人护着王往耶路撒冷走 */
    homeward({ now, p }) {
      const v = cam(p, now); field(v, now, 'dusk'); lens(v, 0.6, () => { put(420, 206, 0.8, () => { for (const [u, w, h] of [[-80, 40, 44], [-36, 44, 62], [12, 50, 80], [62, 40, 56]]) { box(u - w / 2, -h, w, h, '#c08a72'); box(u - w / 2, -h - 5, w, 6, '#9a6a5c'); box(u - 4, -h + 14, 7, 9, '#ffcf82'); } box(-110, -28, 220, 28, '#cf9a7c'); }); });
      lens(v, 1, () => { flat(210, '#8a7a52'); poly([[-1500, 238], [1900, 224], [1900, 250], [-1500, 290]], '#cda679'); for (let n = 0; n < 13; n++) folk(p.x - 250 + n * 26, 234 + (n % 3) * 3, 1.25, CL[n % 6], HD[n % 4], now * 5 + n); person('judah', p.x - 34, 246, { face: 1, step: now * 4.6 }); person('davidking', p.x + 34, 246, { face: 1, step: now * 4.6 + 1, nod: 0.18 }); person('man', p.x + 100, 247, { face: 1, step: now * 4.6 + 2 }); person('brother', p.x - 92, 248, { face: 1, step: now * 4.6 + 3 }); });
    },
    /** 王宫里的一座小院：十个女人，一扇门 */
    court({ s, now, p, B }) {
      const v = cam(p, now); wash(['#b98f74', '#d6b08c', '#e6cba4']); const shut = p.shut;
      lens(v, 1, () => {
        box(-1600, -900, 3600, 1140, '#d2b48c'); for (let r = 0; r < 8; r++) for (let n = -8; n < 22; n++) if (RN[Math.abs(n * 7 + r)] > 0.4) box(n * 58 + (r % 2) * 26, -20 + r * 31, 50, 25, '#dcc29c', 3); box(-1600, 226, 3600, 14, '#b2936a'); box(-1600, 238, 3600, 1100, '#bf9f76'); for (let n = -9; n < 18; n++) limb([[n * 70, 240], [n * 118 - 80, 380]], '#a98a62', 1.4);
        for (const x of [300, 396, 520]) { box(x, 90, 40, 56, '#a88660', 18); box(x + 5, 95, 30, 51, '#8a6a4a', 14); }
        // 那座房子的门
        box(80, 84, 104, 156, '#a98860', 3); box(90, 94, 84, 146, '#ffd592'); glow(132, 170, 110, 0.4 * (1 - shut)); box(70, 74, 124, 14, '#8a6a48', 2);
        const out = p.out, W = [[118, 0.86], [148, 0.86], [176, 0.9], [204, 0.86], [232, 0.9], [258, 0.86], [284, 0.9], [308, 0.86], [334, 0.9], [160, 0.94]], go = B.at.startsWith('大卫把她们') ? s / 6 : B.at.startsWith('有十个') ? 0 : 1;
        g.save(); g.beginPath(); g.rect(go > 0.98 ? 90 : -1500, -300, go > 0.98 ? 84 : 3400, 700); g.clip();
        W.forEach(([x, k], n) => { const d = cl(go * 1.7 - (n % 5) * 0.14), X = lerp(x, 108 + (n % 5) * 13, d); if (d >= 1 && n > 4) return; person(n % 3 === 0 ? 'woman2' : n % 3 === 1 ? 'maid' : 'woman', X, 238 + (n % 2) * 3, { k, face: go ? -1 : 1, step: go && d < 1 && d > 0 ? now * 4.4 + n : null, nod: 0.3, breath: br(now, n), h1: [10, -46], h2: [8, -43] }); });
        g.restore();
        box(90, 94, 42 * shut, 146, '#7a4f34'); box(174 - 42 * shut, 94, 42 * shut, 146, '#7a4f34'); if (shut > 0.6) { for (const y of [120, 168, 214]) box(90, y, 84, 5, '#5a3826'); limb([[126, 164], [126, 172]], '#e0b060', 3); limb([[138, 164], [138, 172]], '#e0b060', 3); limb([[132, 96], [132, 238]], '#5a3826', 2); }
        if (out > 0.02) { person('guard', 208, 244, { face: 1, breath: br(now) }); spear(228, 244, 112); }
        const dw = moving(p.dx, B.p.dx) && s < 3.1; person('davidking', p.dx + 128, 246, { face: out > 0.02 ? 1 : -1, step: dw ? now * 4.4 : null, nod: 0.2, breath: br(now) });
      });
    },
    /** 平顶上等人：太阳起落了三回 */
    watch({ s, now, p, B }) {
      const last = B.at.startsWith('第三天'), day = last ? 0 : s < 4 ? 0 : 1, v = cam(p, now), time = last ? 'dusk' : ['day', 'dusk', 'day', 'dusk'][Math.min(3, Math.floor(s / 1.9))];
      D.roof(v, now, { time, lit: last ? 0.3 : 0 });
      lens(v, 1, () => { person('davidking', 176 + day * 34 + (last ? 34 : 0), ROOF.floor, { face: 1, breath: br(now), nod: last ? 0.16 : -0.05, h1: last ? [26, -41] : [20, -92], lean: last ? 0.16 : 0.04, h2: last ? [20, -40] : null }); });
    },
    /** 出城的队伍：亚比筛在前，约押在中间 */
    march({ now, p }) {
      const v = cam(p, now); field(v, now, 'dawn'); lens(v, 0.6, () => { put(-60, 208, 1, () => { box(-180, -60, 330, 60, '#d3a888'); D.merlons(-180, 150, -60, 0.9, '#d3a888'); box(96, -92, 46, 92, '#c09478'); D.merlons(94, 146, -92, 0.9, '#c09478'); box(108, -40, 22, 40, '#5f4434', 10); }); });
      lens(v, 1, () => { flat(212, '#a99f6c'); poly([[-1500, 236], [1900, 232], [1900, 268], [-1500, 274]], '#dcc194'); file(-360 + p.x, 232, 25, 27, 1.8, now); person('soldier', 40 + p.x, 246, { step: now * 5 }); spear(58 + p.x, 246, 116); person('joab', 118 + p.x, 246, { step: now * 5 + 1, nod: 0.12 }); limb([[112 + p.x, 200], [96 + p.x, 226]], '#5a3a2a', 5); limb([[112 + p.x, 199], [116 + p.x, 193]], '#c9a04a', 4); person('guard', 188 + p.x, 246, { step: now * 5 + 2 }); spear(206 + p.x, 246, 116); person('abishai', 262 + p.x, 246, { step: now * 5 + 3 }); S.dust(262, now, 0.14); });
    },
    /** 一群鸟从石头上惊飞 */
    burst({ s, now, p }) {
      const v = cam(p, now); field(v, now, 'day'); lens(v, 1, () => { flat(212, '#a7ad6e'); great(200, 234, 1.35); grass(238, now, '#bcc27c');
        for (let n = 0; n < 16; n++) { const u = cl((s - 0.5 - RN[n] * 0.5) / 4.5), x = 150 + RN[n + 20] * 100 + (RN[n + 40] - 0.35) * 420 * u, y = 98 + RN[n + 60] * 14 - u * (110 + RN[n + 80] * 80), f = u > 0 ? Math.sin(now * 13 + n) * 7 : -2; limb([[x - 9, y - f], [x, y], [x + 9, y - f]], '#4a3f44', 2.6); oval(x, y + 1, 4, 2.4, '#4a3f44'); } });
    },
    /** 后面的兵都停住了 */
    halt({ now, p }) {
      const v = cam(p, now); field(v, now, 'day');
      lens(v, 1, () => { flat(212, '#a7ad6e'); poly([[-1500, 232], [1900, 228], [1900, 266], [-1500, 272]], '#dcc594'); flat(268, '#97a062'); great(430, 230, 1.15); grass(214, now, '#bcc27c', 30); file(-330, 234, 17, 26, 1.8, now, 0);
        [['soldier', 40], ['guard', 86], ['joshua', 130], ['soldier', 172], ['ittai', 214]].forEach(([w, x], n) => { person(w, x, 246 + (n % 2) * 3, { face: 1, nod: 0.42, breath: br(now, n) }); if (n !== 2) spear(x + 17, 246 + (n % 2) * 3, 112, n % 2 ? 0.03 : -0.02); });
        const c = p.cry; person('servant', 306, 246, { face: -1, breath: br(now) + c * Math.sin(now * 5) * 0.6, lean: 0.06, h1: c > 0.02 ? [lerp(6, 22, c), lerp(-40, -112 + Math.sin(now * 3) * 4, c)] : null, h2: c > 0.02 ? [lerp(-5, 26, c), lerp(-40, -66, c)] : null }); grass(268, now, '#bcc27c', 40); });
    },
    /** 麦田边上，铺着一件衣服 */
    cloak({ now, p }) {
      const v = cam(p, now); field(v, now, 'day'); lens(v, 1, () => { flat(210, '#c9ab5a'); great(-6, 228, 0.9); S.wheat(-420, 700, 226, 40, now); flat(232, '#b59a58'); person('servant', 128, 246, { face: 1, nod: 0.5, lean: 0.12, breath: br(now), h1: [10, -46], h2: [7, -42] });
        S.wheat(176, 330, 240, 26, now); poly([[178, 250], [192, 237], [240, 233], [288, 238], [312, 250], [286, 260], [206, 261]], '#a8443a'); limb([[200, 246], [240, 241], [288, 248]], '#86332c', 2.4); limb([[214, 254], [250, 249], [276, 254]], '#86332c', 2); limb([[178, 250], [206, 261], [286, 260], [312, 250]], '#f0c46a', 3); S.wheat(330, 420, 262, 26, now); S.wheat(190, 320, 284, 18, now); });
    },
    /** 只看见脚：一排一排走过去 */
    feet({ now, p }) {
      const v = cam(p, now); field(v, now, 'day'); lens(v, 1, () => { flat(210, '#a7ad6e'); great(330, 226, 1); poly([[-1500, 230], [1900, 226], [1900, 266], [-1500, 272]], '#dcc594'); flat(268, '#97a062'); for (let n = 0; n < 9; n++) { const x = -60 + md(n * 62 + now * 34, 558); person(['soldier', 'guard', 'joshua'][n % 3], x, 246 + (n % 2) * 5, { step: now * 5 + n * 1.9 }); } S.dust(262, now, 0.2); grass(272, now, '#bcc27c', 36); });
    },
    /** 约押走在最前面 */
    lead({ now, p }) {
      const v = cam(p, now); field(v, now, 'dusk'); lens(v, 1, () => { flat(212, '#86754f'); poly([[-1500, 236], [1900, 232], [1900, 268], [-1500, 274]], '#c39a70'); file(-420, 234, 21, 26, 1.8, now); person('guard', 62, 246, { step: now * 5 }); person('soldier', 112, 246, { step: now * 5 + 2 }); spear(130, 246, 116); person('abishai', 172, 246, { step: now * 5 + 1 }); person('joab', 250, 246, { step: now * 5 + 3, lean: 0.06, rim: 0.7, rimC: '255,190,120' }); limb([[244, 200], [228, 226]], '#5a3a2a', 5); limb([[244, 199], [248, 193]], '#c9a04a', 4); S.dust(262, now, 0.16); });
    },
    /** 示巴往北逃，雪山越来越近 */
    run({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 40, 15], hills: null }); lens(v, 0.22, () => { poly([[-300, 210], [40, 120], [190, 66], [250, 60], [370, 96], [640, 210]], '#9fb2c4'); poly([[128, 88], [190, 66], [250, 60], [330, 84], [286, 90], [252, 80], [206, 94], [170, 82]], '#f6f3ee'); }); lens(v, 0.45, () => S.ridge(204, 22, '#7f9a72', 0.016, 2));
      lens(v, 1, () => { flat(214, '#94ab64'); poly([[-1500, 240], [1900, 232], [1900, 256], [-1500, 274]], '#d8c18e'); for (const x of [-180, 20, 420, 560]) bush(x, 228, 0.8); [['man2', -150, 0], ['brother2', -104, 1], ['simeon', -58, 2]].forEach(([w, d, n]) => person(w, p.x + d, 246 + n * 2, { k: 0.95, step: now * 8 + n * 2, lean: 0.2, h1: [22, -56], h2: [-14, -48] })); person('rebel', p.x, 248, { step: now * 8, lean: 0.24, h1: [22, -56], h2: [-14, -48] }); horn(p.x - 8, 204, -1, 0.9); S.dust(262, now, 0.18); grass(266, now, '#b4c784', 40); });
    },
    /** 亚比拉的城门 */
    gate({ s, now, p }) {
      const u = ramp(s, 0, 3.2), sh = ramp(s, 3.4, 5.4), v = cam(p, now); D.gate(v, now, { time: 'day', open: 1 - sh, c: '#cdb894', d: '#a8936f' });
      lens(v, 1, () => { if (sh < 0.98) { g.save(); g.beginPath(); g.rect(u > 0.9 ? 186 + 44 * sh : -900, -300, u > 0.9 ? 88 * (1 - sh) : 2400, 800); g.clip(); person('rebel', lerp(60, 230, u), lerp(256, 238, u), { k: lerp(1, 0.86, u), face: 1, step: u < 1 ? now * 7 : null, lean: u < 1 ? 0.2 : 0, nod: 0.05 }); g.restore(); } person('guard', 146, 244, { face: 1, breath: br(now) }); spear(164, 244, 112); });
    },
    /** 墙里面的一户人家 */
    home({ s, now, p }) {
      const beat = Math.pow(Math.abs(Math.sin(now * 1.9)), 14), v = { ...cam(p, now), cy: p.cy + beat * 1.6 }; wash(['#6b4c3c', '#8a644a', '#a37a58']);
      lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#9a7253'); for (let n = 0; n < 60; n++) box(-700 + RN[n] * 1700, -60 + RN[n + 60] * 280, 26, 5, 'rgba(60,38,26,.2)', 2); box(-1600, 30, 3600, 12, '#5a3e2e'); box(-1600, 238, 3600, 900, '#6b4a36'); limb([[-200, 26], [60, 60], [330, 26]], '#d8c9a8', 1.6); for (const [x, y, c] of [[-60, 44, '#5a8a94'], [20, 54, '#c9b48a'], [104, 54, '#a86a7a']]) box(x, y, 34, 44, c, 2);
        box(176, 128, 160, 8, '#5a3e2e', 2); for (const x of [190, 314]) limb([[x, 136], [x, 152]], '#5a3e2e', 4); [[204, 0.8, '#c2713f'], [246, 0.95, '#c98a4a'], [292, 0.75, '#a85a34']].forEach(([x, k, c], n) => jar(x + Math.sin(now * 30 + n) * beat * 1.4, 129 - beat * (4 + n), k, c)); for (let n = 0; n < 8; n++) { const u = md(now * 0.6 + n / 8); oval(150 + RN[n] * 220, 44 + u * 190, 1.8, 1.8, `rgba(236,214,176,${0.6 * (1 - u)})`); }
        oil(330, 128, 0.9, now); const e = p.ears; person('woman', 224, 246, { sit: 1, seat: 14, face: -1, lean: 0.24, nod: 0.24, breath: br(now), h1: [40, -36], h2: [34, -30] }); person('child', 176, 246, { k: 0.66, face: 1, nod: 0.1 + e * 0.35, lean: e * 0.12, breath: br(now, 1), h1: e > 0.02 ? [lerp(6, 13, e), lerp(-40, -92, e)] : null, h2: e > 0.02 ? [lerp(-5, -8, e), lerp(-40, -90, e)] : null }); });
    },
    /** 从前：两个争执的人来亚比拉请教 */
    elders({ now, p }) {
      const v = cam(p, now); wash(['#d9b077', '#ecd09a', '#f6e6be']); lens(v, 0.6, () => { for (const [x, k] of [[-60, 1], [10, 0.8], [340, 0.9], [410, 1.1], [500, 0.8]]) house(x, 214, k, 0, '#dcbb86', '#c09a64'); });
      lens(v, 1, () => { flat(222, '#cfa970'); tree(232, 232, 1.7, '#a8a058', '#8c8446'); oval(200, 252, 200, 10, 'rgba(120,84,40,.18)'); box(196, 218, 60, 20, '#b98f5e', 4); person('elder', 226, 240, { sit: 1, seat: 22, face: -1, breath: br(now), h1: [32, -44 + Math.sin(now * 1.6) * 3] }); person('man2', 138, 244, { face: 1, breath: br(now, 1), nod: 0.22 }); person('brother', 100, 246, { face: 1, breath: br(now, 2), nod: 0.18 }); person('woman2', 296, 244, { face: -1, breath: br(now, 3) }); S.donkey(40, 246, 1, now); });
    },
    /** 城里的傍晚：一座像母亲的城 */
    yard({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: null }); lens(v, 0.6, () => { for (const [x, k] of [[-120, 1.1], [-40, 1.3], [44, 1.1], [130, 1.4], [230, 1.2], [320, 1.4], [410, 1.1], [500, 1.3]]) house(x, 214, k, 1, '#c79a7c', '#a87c68'); });
      lens(v, 1, () => { flat(218, '#a57f5e'); S.well(330, 244, 0.9); blaze(200, 246, 26, 20, now); person('woman', 146, 244, { face: 1, sit: 1, seat: 14, lean: 0.12, breath: br(now), h1: [30, -34] }); person('child', 120, 246, { k: 0.56, face: 1, breath: br(now, 1) }); person('wise', 252, 246, { face: -1, sit: 1, seat: 16, lean: 0.12, breath: br(now, 2), h1: [30, -36], h2: [26, -32] }); person('child', 226, 246, { k: 0.5, face: 1, breath: br(now, 3), h1: [18, -60] }); const x = 66 + Math.sin(now * 0.6) * 24; person('child', x, 252, { k: 0.62, face: Math.cos(now * 0.6) > 0 ? 1 : -1, step: now * 7 }); person('woman2', 372, 246, { face: -1, breath: br(now), h1: [20, -50] }); jar(388, 246, 0.8); });
    },
    /** 示巴躲着的屋子；后来只剩那只角号 */
    hide({ now, p, B }) {
      const v = cam(p, now), there = B.at.startsWith('举手'); wash(['#241a24', '#33252c', '#3f2e30']); lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#3d2d30'); for (let n = 0; n < 40; n++) box(-500 + RN[n] * 1400, -40 + RN[n + 40] * 260, 28, 5, 'rgba(20,12,18,.3)', 2); box(-1600, 238, 3600, 900, '#2c1f24'); box(276, 60, 30, 34, '#df9a6a', 2); limb([[291, 60], [291, 94]], '#3d2d30', 3); poly([[276, 94], [306, 94], [230, 262], [120, 262]], 'rgba(240,170,110,.16)'); if (!there) { box(20, 96, 66, 142, '#e08a5a', 2); poly([[20, 238], [86, 238], [170, 290], [0, 290]], 'rgba(240,160,100,.22)'); }
        jar(330, 240, 1, '#6a4636'); jar(362, 242, 0.8, '#5a3a30'); if (there) { person('rebel', 206, 244, { sit: 1, seat: 12, face: 1, lean: 0.3, nod: 0.2 + Math.sin(now * 2.6) * 0.03, breath: Math.sin(now * 5) * 0.6, h1: [30, -26], h2: [26, -20] }); horn(150, 244, 1, 0.1); } else { glow(188, 236, 60, 0.4, '240,170,110'); horn(172, 242, 1, 0.1); } });
    },
    /** 她在城里对众人说话 */
    tell({ s, now, p }) {
      const v = cam(p, now), w = s < 3; sky('night', v, now, { hills: null }); lens(v, 0.6, () => { for (const [x, k] of [[-120, 1.2], [-30, 1.4], [70, 1.2], [170, 1.5], [280, 1.2], [370, 1.4], [470, 1.2]]) house(x, 214, k, x % 4 ? 0 : 1, '#6d5a6c', '#574657'); });
      lens(v, 1, () => { flat(218, '#4f4152'); for (let n = 0; n < 12; n++) folk(214 + n * 19, 232 + (n % 2) * 4, 1.25, ['#6a4f6a', '#4f5a78', '#7a5550'][n % 3], ['#a59aa8', '#3a2f3c'][n % 2]); person('wise', p.x, 246, { face: 1, step: w ? now * 4 : null, breath: br(now), h1: w ? [18, -48] : [32, -66 + Math.sin(now * 2) * 4], h2: w ? null : [28, -50] }); person('elder', 236, 248, { face: -1, breath: br(now, 1), nod: 0.1 }); oil(212, 194, 1, now); person('man', 280, 249, { face: -1, breath: br(now, 2) }); person('woman2', 322, 250, { face: -1, breath: br(now, 3) }); person('man2', 362, 249, { face: -1, breath: br(now) }); });
    },
    /** 约押回来见王 */
    back({ s, now, p }) {
      const v = cam(p, now); D.hall(v, now, { time: 'day' }); lens(v, 1, () => { const w = s < 3 && p.x < 212; person('joab', p.x, 243, { face: 1, step: w ? now * 5 : null, breath: br(now), nod: 0.06 }); limb([[p.x - 6, 197], [p.x - 22, 223]], '#5a3a2a', 5); person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, breath: br(now, 1), lean: 0.1, nod: 0.06 }); });
    },
    /** 书记官写下名单 */
    list({ now, p }) {
      const v = cam(p, now); wash(['#8a644a', '#a88260', '#c9a47a']); lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#c4a47c'); for (let r = 0; r < 6; r++) for (let n = -8; n < 20; n++) if (RN[Math.abs(n * 5 + r * 3)] > 0.45) box(n * 62 + (r % 2) * 28, 20 + r * 34, 54, 28, '#cfb28c', 3); box(-1600, 240, 3600, 900, '#8a6448'); person('elder', 126, 244, { sit: 1, seat: 24, face: 1, lean: 0.26, nod: 0.3, breath: br(now), h1: [62 + Math.sin(now * 2.4) * 5, -52 + Math.sin(now * 5) * 1], h2: [44, -46] });
        box(150, 198, 150, 8, '#7a4f34', 2); for (const x of [158, 284]) box(x, 206, 8, 38, '#5f3c28'); poly([[166, 198], [178, 182], [276, 182], [272, 198]], '#f1e3c2'); oval(171, 190, 5, 9, '#dcc79a'); oval(275, 190, 5, 9, '#dcc79a'); for (let r = 0; r < 4; r++) limb([[184 - r * 2, 185 + r * 3.4], [r ? 246 - RN[r] * 24 : 264, 185 + r * 3.4]], r ? '#a88a62' : '#6b3a2a', r ? 1.2 : 2); { const x = 126 + 62 + Math.sin(now * 2.4) * 5; limb([[x, 192], [x + 10, 172]], '#5a3a2a', 2); } oil(292, 198, 1, now); jar(320, 244, 0.8); });
    },
    /** 替大卫办事的人，一个个站着 */
    row({ now, p }) {
      const v = cam(p, now); D.hall(v, now, { time: 'day' }); lens(v, 1, () => { person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, breath: br(now, 1), nod: 0.04 }); [['guard', 224], ['taskmaster', 184], ['hushai', 146], ['elder', 108], ['zadok', 70], ['zadok', 34]].forEach(([w, x], n) => { person(w === 'taskmaster' ? 'barak' : w, x, 243 + (n % 2) * 4, { face: 1, breath: br(now, n), nod: 0.14, h1: n === 2 || n === 3 ? [16, -56] : null }); if (n === 0) spear(240, 243, 108); if (n === 2 || n === 3) limb([[x + 14, 243 - 62 + (n % 2) * 4], [x + 22, 243 - 48 + (n % 2) * 4]], '#f1e3c2', 6); }); });
    },
    /** 种地；一年，又一年，地裂开了 */
    plough({ s, now, p, B }) {
      const last = B.p.dry > 0.5, d = last ? ramp(s, 0.6, 5) : 0, v = cam(p, now), mix = (a, b) => `rgb(${[0, 1, 2].map((i) => Math.round(lerp(parseInt(a.slice(1 + i * 2, 3 + i * 2), 16), parseInt(b.slice(1 + i * 2, 3 + i * 2), 16), d))).join(',')})`;
      sky(last ? 'noon' : 'day', v, now, { sun: [300, 44, last ? 21 : 15], hills: last ? ['#cdb98c', '#b89f70'] : ['#a9b596', '#8c9f78'], y: 198 }); lens(v, 0.7, () => { house(60, 212, 0.9); house(410, 212, 0.8); }); lens(v, 1, () => { flat(210, mix('#8a6a44', '#cda874')); for (let r = 0; r < 5; r++) for (let n = 0; n < 34; n++) { const x = -420 + n * 34 + r * 13, y = 222 + r * 17, h = 9 * (1 - d); if (h > 0.6) { limb([[x, y], [x, y - h]], '#6f9a4a', 2.4); limb([[x, y - h * 0.4], [x + 5, y - h]], '#8ab85c', 2); } }
        if (d > 0.05) for (let n = 0; n < 26; n++) { const x = -380 + RN[n] * 1200, y = 224 + RN[n + 30] * 74, k = 26 * d; limb([[x, y], [x + k * 0.4, y + 4], [x + k * 0.8, y - 2], [x + k * 1.3, y + 3]], '#8f6c44', 2); limb([[x + k * 0.4, y + 4], [x + k * 0.5, y + 12]], '#8f6c44', 1.6); }
        if (!last) { S.donkey(228 + s * 5, 240, 1.05, now, { go: 1 }); limb([[206 + s * 5, 212], [150 + s * 5, 232]], '#7a5030', 4); limb([[150 + s * 5, 232], [142 + s * 5, 198]], '#7a5030', 4); limb([[150 + s * 5, 230], [160 + s * 5, 244]], '#6b4530', 5); person('man', 122 + s * 5, 244, { step: now * 4, lean: 0.14, h1: [20, -46], h2: [18, -43] }); } else { person('man', 176, 246, { sit: d > 0.4 ? 1 : 0, seat: 13, face: 1, nod: 0.36, lean: 0.14, breath: br(now), h1: d > 0.4 ? [32, -8] : null }); } });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
