// 《士师记》第 13 章，「讲成故事」的写法：一个书上没写名字的女人，在水边听见她要生一个儿子；丈夫也想亲耳听一遍，问来的还是她说过的话；使者在火焰里升上去，他怕得发抖，她先站了起来。
// 使者只画成一道人高的光，没有脸，没有翅膀。参孙的辫子和这家人的长相在 samson-stage.js。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { SAMSON, beards, samsonStage } from './samson-stage.js';

const FIELD = { cx: 200, cy: 150, z: 1, on: 1, wx: 150, ws: 1, mx: -60, ask: 0, bow: 0, look: 0, big: 0 };
const ROCK = { cx: 200, cy: 150, z: 1, fire: 0, up: 0, down: 0, mx: 120, goat: 1, on: 1 };
const AFTER = { cx: 200, cy: 160, z: 1, wup: 0, mup: 0, shake: 0, tell: 0 };
const HOME = { cx: 200, cy: 150, z: 1.1, ws: 0, tell: 0, sad: 0, night: 0, baby: 0 };
const START = {
  road: { cx: 190, cy: 150, z: 0.85 }, hill: { cx: 160, cy: 120, z: 0.72 }, door: { cx: 200, cy: 150, z: 1.1, kids: 0 },
  spring: { cx: 200, cy: 150, z: 1, lit: 0, on: 0, far: 0 }, springB: { cx: 230, cy: 160, z: 1.5, lit: 1, on: 1, far: 0 }, jar: { cx: 200, cy: 140, z: 1 }, signs: { cx: 170, cy: 150, z: 1.2 },
  run: { cx: 190, cy: 160, z: 1.2 }, runB: { cx: 210, cy: 165, z: 1.5 }, runC: { cx: 200, cy: 150, z: 1 }, home: HOME, homeN: { ...HOME, night: 1, ws: 1 }, homeB: { ...HOME, baby: 1 },
  pray: { cx: 200, cy: 120, z: 0.8 }, field: { ...FIELD, on: 0 }, fieldB: { ...FIELD, wx: 122, ws: 0, mx: 176 }, yard: { cx: 200, cy: 155, z: 1.2, wx: 420 }, vine: { cx: 190, cy: 140, z: 1 }, meal: { cx: 170, cy: 150, z: 1.15 },
  rock: ROCK, after: AFTER, back: { cx: 200, cy: 140, z: 0.9 }, braid: { cx: 200, cy: 160, z: 1.3, stop: 0 }, top: { cx: 160, cy: 150, z: 1.6, wind: 0 },
};
export const BEATS = chain(START, [
  ['交在非利士人手里', 'road', 8, { cx: 214, cy: 160, z: 1.15 }],
  ['山坡上有个小地方叫琐拉', 'hill', 7, { cx: 214, cy: 146, z: 1.15 }],
  ['邻居提起她，只说', 'door', 6, { cx: 186, cy: 170, z: 1.75 }],
  ['别人家的孩子从他们门口跑过去', 'door', 8, { cx: 206, cy: 162, z: 1.25, kids: 1 }],
  ['地上忽然亮了', 'spring', 6, { cx: 190, cy: 168, z: 1.5, lit: 1 }],
  ['耶和华的使者站在她面前', 'spring', 8, { cx: 214, cy: 150, z: 1.2, on: 1 }],
  ['她手里的水罐满了', 'jar', 7, { cx: 200, cy: 158, z: 1.25 }],
  ['剃刀不可碰他的头', 'signs', 8, { cx: 218, cy: 164, z: 1.6 }],
  ['拿细耳人是专门归给上帝的人', 'springB', 7, { cx: 206, cy: 158, z: 2 }],
  ['他要开始救以色列脱离非利士人的手。', 'springB', 7, { cx: 230, cy: 130, z: 0.8, far: 1 }],
  ['她放下水罐，跑回家去', 'run', 6, { cx: 200, cy: 158, z: 1.3 }],
  ['有一个上帝的人来到我这里', 'home', 7, { cx: 206, cy: 160, z: 1.45, tell: 1 }],
  ['我没有问他从哪里来', 'home', 6, { cx: 164, cy: 158, z: 2.2, tell: 0.4 }],
  ['她把听来的话一句一句说了', 'home', 6, { cx: 214, cy: 164, z: 1.35, tell: 1 }],
  ['他全是听来的', 'home', 6, { cx: 262, cy: 176, z: 2.5, tell: 0, sad: 1 }],
  ['他走到屋子外面祷告', 'pray', 9, { cx: 214, cy: 152, z: 1.35 }],
  ['妻子在屋里，看着灯', 'homeN', 6, { cx: 158, cy: 184, z: 2.2 }],
  ['使者真的又来了', 'field', 6, { cx: 220, cy: 146, z: 0.95, on: 1 }],
  ['田里还是只有她一个人', 'field', 6, { cx: 180, cy: 176, z: 1.7 }],
  ['她站起来就跑', 'runB', 5, { cx: 200, cy: 168, z: 1.7 }],
  ['她喘着气说', 'yard', 7, { cx: 214, cy: 166, z: 1.55, wx: 178 }],
  ['她在前面跑，丈夫在后面跟', 'runC', 6, { cx: 200, cy: 152, z: 1.05 }],
  ['对这女人说话的，就是你吗', 'fieldB', 7, { cx: 204, cy: 160, z: 1.3, ask: 0.6 }],
  ['「是我。」', 'fieldB', 5, { cx: 244, cy: 158, z: 1.8, ask: 0, big: 0.4 }],
  ['这孩子该守什么规矩', 'fieldB', 7, { cx: 200, cy: 170, z: 2, ask: 1, big: 0 }],
  ['我对这女人说过的一切', 'fieldB', 7, { cx: 210, cy: 144, z: 0.95, ask: 0, big: 0.3 }],
  ['葡萄树上来的，不吃', 'vine', 7, { cx: 214, cy: 122, z: 1.6 }],
  ['玛挪亚转过头，看了妻子一眼', 'fieldB', 6, { cx: 152, cy: 158, z: 2.3, look: 1, big: 0 }],
  ['我们好为你预备一只小山羊', 'fieldB', 6, { cx: 206, cy: 158, z: 1.35, look: 0, ask: 1 }],
  ['就是你留住我，我也不吃你的食物', 'meal', 7, { cx: 206, cy: 160, z: 1.5 }],
  ['你叫什么名字', 'fieldB', 7, { cx: 200, cy: 166, z: 1.9, bow: 1, ask: 0.5, big: 0, look: 0 }],
  ['它是奇妙的', 'fieldB', 7, { cx: 246, cy: 158, z: 1.65, ask: 0, big: 1 }],
  ['玛挪亚张了张嘴，又闭上了', 'fieldB', 5, { cx: 180, cy: 156, z: 2.7, bow: 0.6, big: 0.5 }],
  ['他牵来一只小山羊', 'rock', 7, { cx: 170, cy: 168, z: 1.45, mx: 158 }],
  ['火着了', 'rock', 6, { cx: 196, cy: 162, z: 1.35, fire: 0.45, goat: 0, mx: 128 }],
  ['使者也在那火焰里', 'rock', 9, { cx: 214, cy: 78, z: 0.95, fire: 1, up: 1 }],
  ['两个人一起扑倒', 'rock', 6, { cx: 150, cy: 200, z: 1.9, down: 1, fire: 0.6 }],
  ['石头上只剩一点红的火', 'after', 7, { cx: 214, cy: 164, z: 1.25 }],
  ['玛挪亚才知道他是谁', 'after', 6, { cx: 156, cy: 192, z: 2.2, mup: 0.6 }],
  ['他的手开始抖', 'after', 7, { cx: 146, cy: 186, z: 1.9, mup: 0.6, shake: 1 }],
  ['妻子看着那块石头', 'after', 6, { cx: 226, cy: 192, z: 2.1, wup: 1 }],
  ['要是耶和华想要杀我们', 'after', 8, { cx: 142, cy: 164, z: 1.6, tell: 1 }],
  ['手慢慢不抖了', 'after', 6, { cx: 160, cy: 182, z: 2.6, shake: 0, tell: 0, mup: 1 }],
  ['两个人一起走回家', 'back', 7, { cx: 200, cy: 158, z: 1.3 }],
  ['给他起名叫参孙', 'homeB', 7, { cx: 206, cy: 168, z: 1.7 }],
  ['编成七条辫子', 'braid', 9, { cx: 196, cy: 176, z: 1.8 }],
  ['编完一条，她的手会停一下', 'braid', 7, { cx: 196, cy: 166, z: 2.7, stop: 1 }],
  ['耶和华的灵开始推动他', 'top', 7, { cx: 164, cy: 160, z: 1.9, wind: 0.5 }],
  ['风把七条辫子都吹了起来', 'top', 9, { cx: 232, cy: 148, z: 1, wind: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, beards(K, SAMSON)), { samson, braid } = samsonStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, tree, blaze, cam, flat, sky, house, jar, bush, rock, wheat, sheep } = S;
  const ov = (x) => ((x % 1) + 1) % 1, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  /** 使者：一道人高的光，脚边亮一圈。(x, y) 是地面 */
  const being = (x, y, a, now, big = 0, foot = 1) => { if (a <= 0.01) return; const w = (15 + 3 * big) * (1 + 0.05 * Math.sin(now * 2.1)), h = 122 + 8 * big + Math.sin(now * 1.3) * 2; fade(a, () => {
    glow(x, y - 62, 120 + 46 * big, 0.75, '255,240,196'); if (foot) oval(x, y, 44 + 10 * big, 8, 'rgba(255,244,206,.5)');
    for (const [q, al] of [[1.7, 0.2], [1.25, 0.34], [0.85, 0.6], [0.5, 0.95]]) { const c = g.createLinearGradient(0, y - h, 0, y); c.addColorStop(0, 'rgba(255,252,236,0)'); c.addColorStop(0.18, `rgba(255,252,236,${al})`); c.addColorStop(0.75, `rgba(255,246,214,${al})`); c.addColorStop(1, 'rgba(255,246,214,.05)'); g.beginPath(); g.moveTo(x, y - h); g.bezierCurveTo(x + w * q, y - h * 0.86, x + w * q * 1.1, y - h * 0.35, x + w * q * 0.8, y); g.lineTo(x - w * q * 0.8, y); g.bezierCurveTo(x - w * q * 1.1, y - h * 0.35, x - w * q, y - h * 0.86, x, y - h); g.fillStyle = c; g.fill(); }
    for (let n = 0; n < 14; n++) { const u = ov(RN[n] + now * 0.09); oval(x + (RN[n + 20] - 0.5) * (60 + 50 * big), y - u * 140, 1.5, 1.5, `rgba(255,248,220,${0.9 * Math.sin(Math.PI * u)})`); } }); };
  const stalks = (y, n0, c1, c2, now, h = 12) => { for (let n = 0; n < n0; n++) { const x = -460 + (n * 1320) / n0 + RN[n] * 9, q = Math.sin(now * 1.3 + n) * 1.6; limb([[x, y + RN[n + 90] * 40], [x + q, y - h * (0.6 + RN[n + 40] * 0.6) + RN[n + 90] * 40]], n % 2 ? c1 : c2, 2); } };
  /** 非利士人的城：平原上，山下 */
  const town = (x, y, k, lit = 0) => put(x, y, k, () => { box(-92, -30, 184, 30, '#cba77c'); for (let n = 0; n < 12; n++) box(-92 + n * 16, -36, 9, 7, '#cba77c'); for (const [u, h, w] of [[-78, 50, 22], [-44, 40, 26], [-10, 58, 24], [22, 44, 28], [58, 52, 22]]) { box(u, -h, w, h - 24, '#dcbd92'); box(u + w * 0.62, -h, w * 0.38, h - 24, '#b99769'); box(u + 6, -h + 9, 5, 7, lit ? '#ffd58c' : '#6b4d3a'); } box(-10, -20, 20, 20, '#5b4232', 3); });
  const inside = (now, night) => { wash(night ? ['#2c2230', '#4a3540', '#5e4446'] : ['#93704f', '#bb9268', '#cda577']); };
  const room = (now, night) => { box(-1600, 230, 3600, 700, night ? '#3f2f34' : '#84603f'); limb([[-1600, 230], [1900, 230]], night ? '#33262b' : '#6d4d33', 3); for (let k = -6; k < 10; k++) box(k * 150 - 30, -400, 18, 456, night ? '#33262d' : '#7a5538'); box(-1600, 44, 3600, 14, night ? '#33262d' : '#6d4a31'); box(318, 92, 40, 40, night ? '#1d2550' : '#b7dbe0', 5); g.beginPath(); g.roundRect(318, 92, 40, 40, 5); g.strokeStyle = night ? '#2a1f25' : '#6d4a31'; g.lineWidth = 5; g.stroke(); if (!night) poly([[318, 132], [358, 132], [292, 244], [214, 244]], 'rgba(255,238,190,.17)'); box(42, 158, 70, 7, night ? '#2a1f25' : '#64452d', 2); jar(60, 158, 0.66, night ? '#6b3f30' : '#b0653a'); jar(92, 158, 0.56, night ? '#7a5236' : '#c98a4a'); };
  /** 一把青铜剃刀，刀口朝下 */
  const razor = (x, y, k, rot = 0) => put(x, y, k, () => { limb([[-34, 0], [-10, 0]], '#6b4630', 6); poly([[-10, -5], [26, -7], [34, 2], [26, 9], [-10, 6]], '#c98f4a'); poly([[-10, 2], [32, 2], [26, 9], [-10, 6]], '#f1cf8c'); }, rot);
  const run = (who) => ({ now, p, B }) => {
    const v = cam(p, now), far = B.set === 'runC'; sky('day', v, now, { sun: [310, 34, 14], hills: ['#a5b49a', '#8fa37c'], y: 196 });
    lens(v, 1, () => { flat(216, '#b7a467'); const d = who === 'home' ? 1 : -1, X = (n, w, sp) => ov((n * 0.137 + RN[n] * 0.05) + d * now * sp) * w - w / 2 + 200; for (let n = 0; n < 7; n++) tree(X(n, 1500, 0.05), 222, 0.7 + RN[n] * 0.3, '#5f8a5a', '#4d7549'); poly([[-1500, 236], [1900, 236], [1900, 262], [-1500, 262]], '#dcc48c'); for (let n = 0; n < 24; n++) { const x = X(n, 1500, 0.24); limb([[x, 272], [x - 4, 262]], '#8f9a58', 2.4); limb([[x + 5, 272], [x + 8, 264]], '#7f8a4c', 2.4); rock(X(n + 30, 1500, 0.24), 240, 0.24); }
      const f = who === 'home' ? -1 : 1, st = now * 10; person('manoahwife', far ? 262 : 200, 252, { face: f, lean: 0.24, step: st, h1: [18 + Math.sin(st) * 14, -62], h2: [4 - Math.sin(st) * 14, -58] }); if (far) person('manoah', 160, 253, { face: 1, lean: 0.28, step: st + 1.4, h1: [18 + Math.sin(st + 1.4) * 14, -60], h2: [4 - Math.sin(st + 1.4) * 14, -58] });
      for (let n = 0; n < 5; n++) { const u = ov(now * 1.2 + n / 5); oval((far ? 150 : 200) - f * (14 + u * 40), 252 - u * 7, 4 + u * 7, 2 + u * 3, `rgba(240,222,176,${0.55 * (1 - u)})`); } });
  };
  const spring = ({ s, now, p }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [80, 26, 13], hills: ['#a5b49a', '#8fa37c'], y: 192 });
    lens(v, 1, () => {
      if (p.far > 0.02) fade(p.far, () => town(520, 206, 0.6)); flat(210, '#aab072'); poly([[-1500, 236], [1900, 236], [1900, 1000], [-1500, 1000]], '#98a063');
      for (const [x, y, k] of [[94, 222, 1.9], [60, 232, 1.5], [122, 218, 1.3]]) rock(x, y, k, '#a89882', '#877864'); tree(20, 226, 1.15); tree(372, 216, 0.75);
      limb([[112, 206], [118, 222], [122, 242]], '#bfe3ea', 5); limb([[112, 206], [117, 220]], '#eefafa', 2); oval(140, 248, 42, 9, '#6fb0c0'); oval(140, 247, 36, 6, '#93cbd6'); for (let n = 0; n < 2; n++) { const u = ov(now * 0.6 + n / 2); limb([[126 - u * 14, 247], [126 + u * 14, 247]], `rgba(240,252,252,${0.6 * (1 - u)})`, 1.4); }
      stalks(262, 60, '#7f8f4c', '#b8bd76', now);
      glow(210, 238, 130, 0.75 * p.lit, '255,240,190'); oval(222, 246, 90 * p.lit, 13 * p.lit, `rgba(255,246,206,${0.5 * p.lit})`);
      being(270, 250, p.on, now, p.far * 0.3);
      person('manoahwife', 176, 250, { face: p.lit > 0.5 ? 1 : -1, lean: lerp(0.42, -0.06, p.lit), nod: lerp(0.1, -0.05, p.lit), h1: [lerp(28, 17, p.lit), lerp(-18, -50, p.lit)], h2: [lerp(24, 15, p.lit), lerp(-20, -36, p.lit)], breath: br(now) });
      if (p.lit > 0.5) jar(176 + 19, 250 - 32, 0.72); else jar(176 - 32, 246, 0.72);
    });
  };
  const home = ({ now, p }) => {
    const v = cam(p, now), N = p.night > 0.5; inside(now, N);
    lens(v, 1, () => {
      room(now, N); if (N) { box(196, 206, 40, 28, '#4b3630', 3); box(192, 202, 48, 6, '#6a4c3c', 2); oil(214, 202, 1.3, now, 1); glow(214, 190, 150, 0.35); }
      box(60, 232, 280, 7, N ? '#6a3a3c' : '#a65a48', 3); for (let n = 0; n < 14; n++) limb([[72 + n * 20, 233], [72 + n * 20, 238]], N ? '#a07c58' : '#eccb88', 2);
      if (p.baby > 0.5) { person('manoah', 256, 242, { face: -1, sit: 1, seat: 18, lean: 0.22, h1: [30, -36], breath: br(now, 1) }); person('manoahwife', 164, 242, { face: 1, sit: 1, seat: 18, lean: 0.12, nod: 0.28, h1: [27, -30], h2: [22, -28], breath: br(now) }); const q = Math.sin(now * 0.9) * 0.05; put(186, 208, 1, () => { oval(-3, 0, 18, 9, '#f4ead2'); poly([[-20, 0], [-16, 6], [4, 9], [10, 4]], '#dccfae'); for (const u of [-11, -4, 3]) limb([[u - 3, -7], [u + 3, 7]], '#c9bb96', 1.4); oval(13, -3, 7, 7, SAMSON.samsonboy.skin); poly([[7, -4], [10, -10], [19, -8.6], [20, -5], [13, -6]], '#241418'); oval(8, -4, 3, 6, '#241418'); }, -0.14 + q); limb([[162 + 15, 214], [190, 214]], SAMSON.manoahwife.skin, 6); return; }
      if (N) { person('manoahwife', 150, 242, { face: 1, sit: 1, seat: 16, lean: 0.1, nod: 0.1, breath: br(now) }); return; }
      const w = Math.sin(now * 1.7); person('manoah', 268, 242, { face: -1, sit: 1, seat: 20, lean: 0.06 + 0.12 * p.sad, nod: 0.24 * p.sad, h1: p.sad > 0.3 ? [24, -36] : null, h2: p.sad > 0.3 ? [21, -34] : null, breath: br(now, 1) });
      person('manoahwife', 160, 242, { face: 1, lean: 0.05, h1: [lerp(10, 30, p.tell), lerp(-44, -66 - w * 4, p.tell)], h2: [lerp(12, 24, p.tell), lerp(-46, -56 + w * 5, p.tell)], breath: br(now) });
    });
  };
  const field = ({ now, p, B }) => {
    const v = cam(p, now); sky('noon', v, now, { sun: [80, 28, 14], hills: ['#a9b795', '#93a67a'], y: 192 });
    lens(v, 1, () => {
      flat(208, '#c3b06a'); wheat(-620, 1100, 214, 26, now); flat(224, '#b39a5a'); for (let n = 0; n < 9; n++) limb([[-1500, 236 + n * 9], [1900, 236 + n * 9]], 'rgba(120,88,48,.16)', 2); tree(40, 226, 1.2); stalks(262, 50, '#8f9a50', '#cdb768', now);
      being(278, 250, p.on, now, p.big); if (p.big > 0.02) glow(278, 170, 210, 0.45 * p.big, '255,244,206');
      if (p.ws > 0.5) rock(p.wx - 4, 250, 0.8);
      const mv = Math.abs(p.mx - B.p.mx) > 3;
      person('manoahwife', p.wx, 250, { face: 1, sit: p.ws, seat: 18, lean: 0.04, h1: p.ws < 0.5 ? [14, -46] : null, h2: p.ws < 0.5 ? [11, -44] : null, breath: br(now, 1) });
      if (p.mx > -40) person('manoah', p.mx, 251, { face: p.look > 0.5 ? -1 : 1, step: mv ? now * 6 : null, lean: 0.04 + 0.34 * p.bow, nod: 0.12 * p.bow, h1: [lerp(9, 31, p.ask), lerp(-42, -64 - Math.sin(now * 1.7) * 3, p.ask)], h2: p.ask > 0.5 ? [22, -54] : null, breath: br(now) });
    });
  };
  /** 小山羊 */
  const kid = (x, y, k, now, f = 1) => put(x, y, k, () => { for (const u of [-9, -5, 7, 11]) limb([[u, -13], [u, 0]], '#7a5a42', 2.8); oval(0, -18, 15, 8, '#b98d64'); limb([[11, -20], [18, -30]], '#b98d64', 7); oval(22, -31 + Math.sin(now * 2) * 0.6, 6.4, 4.4, '#b98d64'); limb([[17, -34], [12, -41]], '#e6d5b0', 2); limb([[20, -35], [17, -42]], '#e6d5b0', 2); limb([[16, -31], [10, -28]], '#8f6a48', 3); limb([[-14, -21], [-19, -26]], '#b98d64', 3); }, 0, f);
  const slab = (hot = 0) => { oval(268, 250, 62, 8, 'rgba(70,48,40,.25)'); poly([[212, 250], [218, 216], [238, 204], [294, 202], [318, 214], [326, 250]], '#a39080'); poly([[286, 250], [294, 202], [318, 214], [326, 250]], '#7f6e62'); poly([[218, 216], [238, 204], [294, 202], [318, 214], [270, 220]], '#b9a794'); if (hot > 0) oval(268, 210, 32, 5, `rgba(232,96,44,${0.7 * hot})`); };
  const flat2 = (who, x, y, f, d, now, o) => person(who, x, y, { face: f, sit: d, seat: lerp(26, 16, d), legs: d > 0.5 ? 'cross' : 'front', lean: 1.46 * d, nod: 0.6 * d, h1: [lerp(8, 50, d), lerp(-40, -3, d)], h2: [lerp(4, 45, d), lerp(-40, -3, d)], breath: br(now, o) });
  return {
    /** 非利士人走过以色列人的田边，把粮食驮走 */
    road({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [310, 116, 17], hills: ['#96607a', '#70486a'], y: 198 });
      lens(v, 1, () => { flat(212, '#7f5f52'); wheat(-600, 1000, 218, 20, now, 9999); poly([[-1500, 230], [1900, 230], [1900, 258], [-1500, 258]], '#a98566'); house(-10, 228, 1.3, 0, '#a98670', '#86675a');
        for (const [w, x, o] of [['man', 90, 0], ['woman', 118, 1], ['man2', 150, 2]]) person(w, x, 234, { k: 0.9, face: 1, nod: 0.34, lean: 0.14, h1: [15, -42], h2: [12, -40], breath: br(now, o) });
        const X = 470 - ov(now * 0.022 + 0.42) * 640; for (const [w, d] of [['phil1', 0], ['phil2', 44], ['phil3', 200]]) { person(w, X + d, 258, { k: 1.06, face: -1, step: now * 4.6 + d, h1: [16, -58] }); limb([[X + d - 17, 258 - 4], [X + d - 17, 258 - 134]], '#6b4630', 2.8); poly([[X + d - 21, 124], [X + d - 17, 108], [X + d - 13, 124]], '#d8dde0'); }
        S.donkey(X + 98, 258, 1.05, now, { face: -1, load: 1, go: 1 }); S.donkey(X + 156, 258, 1.05, now + 1, { face: -1, load: 1, go: 1, c: '#a89a8c' }); });
    },
    hill({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 24, 15], hills: ['#a7b79c', '#8fa57e'], y: 186 });
      lens(v, 1, () => { flat(236, '#a8ad6c'); poly([[-1500, 300], [-900, 210], [-200, 236], [60, 196], [210, 178], [330, 196], [560, 246], [1900, 262], [1900, 1000], [-1500, 1000]], '#b4b272'); poly([[150, 262], [212, 200], [226, 200], [236, 262]], '#dcc894');
        for (const [x, y, k] of [[66, 206, 0.62], [112, 199, 0.72], [292, 200, 0.68], [338, 208, 0.6]]) house(x, y, k); house(214, 208, 1.05); tree(156, 208, 0.62); tree(376, 220, 0.7); bush(264, 214, 0.7); for (const [x, y] of [[110, 238], [134, 244], [92, 250], [300, 240]]) sheep(x, y, 0.6, now, '#f2ead9', x > 200 ? -1 : 1, 1);
        person('manoah', 232, 226, { k: 0.42, face: 1, breath: br(now) }); person('manoahwife', 206, 226, { k: 0.42, face: 1, breath: br(now, 1) }); stalks(282, 60, '#8f9a50', '#c6bf78', now); });
    },
    door({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#a7b79c', '#8fa57e'], y: 196 });
      lens(v, 1, () => { flat(226, '#cdb684'); box(60, 44, 210, 190, '#d8bd92'); box(52, 34, 226, 14, '#b99b70', 2); for (let n = 0; n < 16; n++) box(68 + RN[n] * 180, 56 + RN[n + 30] * 160, 20, 5, 'rgba(110,78,46,.16)', 2); box(152, 116, 60, 118, '#4a352c', 4); box(146, 108, 72, 9, '#8a6442', 2); box(86, 104, 26, 26, '#4a352c', 3); tree(372, 236, 1.2); jar(240, 236, 0.8); bush(40, 238, 1);
        const gone = p.kids > 0.5 ? ramp(s, 4.6, 6) : 0;
        person('manoahwife', 180, 236, { face: 1, nod: 0.05 + 0.16 * gone, h1: [13, -46], h2: [10, -44], breath: br(now) }); if (p.kids < 0.5) person('manoah', 112, 240, { face: 1, breath: br(now, 1), sit: 1, seat: 18 }); else person('manoah', 112, 240, { face: 1, breath: br(now, 1), sit: 1, seat: 18, nod: 0.1 }); box(96, 224, 34, 17, '#8f7a64', 3);
        if (p.kids > 0.02) [['child', 0], ['benjamin', 34], ['child', 74], ['friend2', 104]].forEach(([w, d], n) => { const x = -120 + s * 118 - d; if (x > -300 && x < 900) person(w, x, 258 + (n % 2) * 5, { k: 0.56 + n * 0.03, face: 1, lean: 0.18, step: now * 11 + n, h1: [20, -70 - Math.sin(now * 8 + n) * 8] }); }); });
    },
    spring, springB: spring,
    /** 近景：两只手抱着水罐，水漫出来 */
    jar({ now, p }) {
      const v = cam(p, now); wash(['#a9b98a', '#c6c58c', '#d9cf98']);
      lens(v, 1, () => { glow(330, 60, 260, 0.8, '255,244,206'); poly([[40, 300], [70, 60], [150, 10], [250, 10], [320, 60], [360, 300]], '#5f7fa6'); poly([[60, 300], [88, 70], [150, 10], [130, 300]], '#486384'); limb([[92, 236], [310, 236]], '#f0cf8a', 17);
        put(200, 252, 4.4, () => { g.beginPath(); g.moveTo(-6, -30); g.lineTo(6, -30); g.quadraticCurveTo(18, -20, 11, -2); g.lineTo(-11, -2); g.quadraticCurveTo(-18, -20, -6, -30); g.fillStyle = '#c2713f'; g.fill(); limb([[-13, -17], [13, -17]], '#e9b478', 1.2); oval(0, -30, 7.6, 2.4, '#8f4a2a'); oval(0, -30.2, 6.4, 1.8, '#a9dbe4'); });
        for (const [x, w, d] of [[176, 7, 0], [188, 10, 0.3], [220, 8, 0.6]]) { const e = x + (x < 200 ? -16 : 18); g.beginPath(); g.moveTo(x, 121); g.quadraticCurveTo(e, 140, e, 210); g.lineTo(e, 340); g.strokeStyle = 'rgba(190,230,238,.85)'; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); for (let n = 0; n < 3; n++) { const u = ov(now * 0.9 + n / 3 + d); limb([[e, 160 + u * 110], [e, 172 + u * 110]], 'rgba(255,255,255,.8)', 2); } }
        const SK = SAMSON.manoahwife.skin; limb([[66, 120], [84, 196], [134, 204]], '#5f7fa6', 34); limb([[334, 120], [318, 196], [268, 204]], '#486384', 34); limb([[98, 200], [132, 204]], SK, 24); limb([[304, 200], [270, 204]], SK, 24); limb([[112, 190], [115, 214]], '#f0cf8a', 5); limb([[290, 190], [287, 214]], '#f0cf8a', 5); for (let n = 0; n < 4; n++) { limb([[136, 193 + n * 8], [162 - Math.abs(n - 1) * 3, 191 + n * 9]], SK, 8.4); limb([[266, 193 + n * 8], [240 + Math.abs(n - 1) * 3, 191 + n * 9]], SK, 8.4); } });
    },
    /** 三样不可以：酒，不洁净的东西，剃刀 */
    signs({ now, p }) {
      const v = cam(p, now); wash(['#6b4c3c', '#8f6a4e', '#a97f5a']);
      lens(v, 1, () => { box(-1600, 206, 3600, 700, '#6b4630'); box(-1600, 200, 3600, 10, '#8f6242'); glow(262, 150, 150, 0.7, '255,236,186'); poly([[250, -40], [330, -40], [330, 204], [196, 204]], 'rgba(255,240,196,.16)');
        jar(110, 206, 2.2, '#8f4a3a'); put(166, 205, 1, () => { poly([[-13, -26], [13, -26], [8, 0], [-8, 0]], '#c98f5a'); oval(0, -26, 13, 3.6, '#7a2340'); }); razor(262, 196, 1.7, -0.03); for (let n = 0; n < 12; n++) { const u = ov(RN[n] + now * 0.06); oval(210 + RN[n + 9] * 110, 200 - u * 150, 1.3, 1.3, `rgba(255,246,214,${0.8 * Math.sin(Math.PI * u)})`); } });
    },
    run: run('home'), runB: run('home'), runC: run('field'), home, homeN: home, homeB: home,
    pray({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [320, 14, 12], hills: ['#26305c', '#1e2750'], y: 200 });
      lens(v, 1, () => { flat(226, '#2f3454'); house(96, 236, 2.1, 1, '#5d5670', '#474260'); glow(110, 226, 90, 0.35); tree(352, 236, 1.2, '#24405a', '#1c3350'); stalks(262, 50, '#3a4468', '#485277', now); const q = Math.sin(now * 0.8) * 2; person('manoah', 232, 250, { face: 1, lean: -0.1, nod: -0.24, h1: [24, -84 + q], h2: [18, -88 + q], breath: br(now) }); });
    },
    field, fieldB: field,
    /** 家门口：他在编篱笆，她跑来了 */
    yard({ now, p, B }) {
      const v = cam(p, now), mv = Math.abs(p.wx - B.p.wx) > 3; sky('noon', v, now, { hills: ['#a9b795', '#93a67a'], y: 194 });
      lens(v, 1, () => { flat(222, '#cdb684'); house(66, 236, 2.3); for (let n = 0; n < 10; n++) limb([[292 + n * 15, 240], [292 + n * 15, 198 + (n % 2) * 4]], '#8a6442', 4); for (const y of [210, 226]) limb([[288, y], [436, y]], '#a57c52', 4); const got = p.wx < 200 ? 1 : 0;
        person('manoah', 252, 250, { face: -1, lean: got ? 0 : 0.2, h1: got ? [18, -58] : [26, -44], breath: br(now) }); limb(got ? [[218, 252], [270, 250]] : [[222, 206], [244, 214]], '#a57c52', 4);
        person('manoahwife', p.wx, 251, { face: 1, step: mv ? now * 9 : null, lean: 0.16, h1: [30, -62], h2: [12, -52], breath: Math.sin(now * 5) * 1.4 }); });
    },
    vine({ now, p }) {
      const v = cam(p, now); wash(['#b9cf9a', '#d5d9a0', '#ecdfae']);
      lens(v, 1, () => { glow(320, 60, 200, 0.6, '255,246,206'); g.beginPath(); g.moveTo(-600, 66); g.bezierCurveTo(-60, 40, 90, 92, 210, 70); g.bezierCurveTo(330, 50, 420, 84, 1200, 60); g.strokeStyle = '#6b4a34'; g.lineWidth = 10; g.stroke();
        const leaf = (x, y, r, c, q) => put(x, y, r / 20, () => { poly([[0, 14], [-18, 10], [-14, -2], [-22, -12], [-7, -10], [0, -22], [7, -10], [22, -12], [14, -2], [18, 10]], c); limb([[0, 12], [0, -14]], 'rgba(255,255,220,.3)', 1.4); }, q + Math.sin(now + x) * 0.05);
        for (let n = 0; n < 22; n++) leaf(-420 + n * 58, 58 + RN[n] * 44, 22 + RN[n + 7] * 12, n % 2 ? '#5f8f4a' : '#77a656', RN[n + 3] - 0.5);
        for (const [x, y, k] of [[128, 100, 1], [226, 104, 1.35], [330, 96, 0.9], [-60, 98, 1], [470, 100, 1.1]]) put(x, y, k, () => { limb([[0, -26], [0, 0]], '#6b8a44', 3); for (let r = 0; r < 6; r++) for (let c = 0; c < 6 - r; c++) { const u = (c - (5 - r) / 2) * 11.4, w = r * 10; oval(u, w, 6.6, 6.8, (r + c) % 2 ? '#6a2f5c' : '#7f3c6e'); oval(u - 2, w - 2, 1.7, 1.7, 'rgba(255,235,250,.5)'); } }, Math.sin(now * 0.9 + x) * 0.04); });
    },
    /** 他想摆出来的那顿饭：饼和碗，光从旁边照着，没有人动 */
    meal({ now, p }) {
      const v = cam(p, now); wash(['#a9bd8c', '#c3bd7c', '#b39a5a']);
      lens(v, 1, () => { poly([[-1500, 120], [1900, 120], [1900, 1000], [-1500, 1000]], '#b39a5a'); stalks(150, 60, '#8f9a50', '#cdb768', now, 18); glow(330, 170, 220, 0.8, '255,244,206'); poly([[84, 176], [318, 176], [352, 250], [46, 250]], '#a65a48'); poly([[92, 180], [310, 180], [340, 245], [58, 245]], '#c27a5c'); for (let n = 0; n < 14; n++) limb([[52 + n * 23, 251], [51 + n * 23, 258]], '#eccb88', 2);
        for (const [x, y] of [[132, 218], [150, 211], [126, 206]]) { oval(x, y + 3, 28, 9, '#a8743f'); oval(x, y, 28, 9, '#e0b26a'); for (let n = 0; n < 4; n++) oval(x - 14 + n * 9, y - 2 + (n % 2) * 4, 2.4, 1.2, '#b98343'); }
        poly([[196, 198], [270, 198], [256, 230], [210, 230]], '#8f4a2a'); oval(233, 198, 37, 9, '#c2713f'); oval(233, 198, 30, 6.4, '#5f3a28'); limb([[204, 211], [262, 211]], '#e9b478', 2); jar(300, 232, 1.35, '#b0653a'); });
    },
    rock({ s, now, p, B }) {
      const v = cam(p, now), mv = Math.abs(p.mx - B.p.mx) > 3 && p.down < 0.1; sky('dusk', v, now, { sun: [60, 128, 15], hills: ['#a0677a', '#76506c'], y: 200 });
      lens(v, 1, () => { flat(220, '#8f7a56'); tree(-20, 230, 1.2, '#4d6a4c', '#3f5941'); stalks(264, 56, '#a08d5c', '#75683f', now);
        const f = p.fire, up = p.up; glow(268, 170, 200 * f + 20, 0.5 * f, '255,176,96'); slab(f);
        being(338, 250, cl(1 - ramp(f, 0.3, 0.45) * 1), now); if (p.goat > 0.02) fade(p.goat, () => { oval(296, 204, 11, 3, '#e9dcc0'); poly([[284, 203], [308, 203], [302, 212], [290, 212]], '#b87a48'); });
        if (f > 0.02) blaze(268, 214, 62 + 26 * up, 60 * f + 150 * up, now); if (up > 0.02) { const y = 212 - 152 * up; fade(1 - p.down, () => { glow(268, y - 40, 130, 0.7, '255,240,196'); being(268, y, 1, now, 0.4, 0); blaze(268, 214, 36, 40 + 70 * up, now + 3); }); }
        const wx = p.mx - 46; if (p.down < 0.03) { person('manoahwife', wx, 250, { face: 1, nod: -0.18 * up, step: mv ? now * 5 : null, h1: up > 0.5 ? [20, -76] : [13, -46], h2: [10, -44], breath: br(now, 1) }); person('manoah', p.mx, 251, { face: 1, nod: -0.2 * up, step: mv ? now * 5 : null, h1: p.goat > 0.5 ? [25, -44] : up > 0.5 ? [24, -80] : null, breath: br(now) }); if (p.goat > 0.02) fade(ramp(p.goat, 0.8, 1), () => { limb([[p.mx + 25, 207], [p.mx + 58, 224]], '#c9a878', 1.8); kid(p.mx + 36, 251, 0.95, now); }); }
        else { flat2('manoahwife', 74, 250, 1, p.down, now, 1); flat2('manoah', 136, 251, 1, p.down, now, 0); } });
    },
    /** 火熄了以后 */
    after({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#7a4a68', '#5a3a58'], y: 200 });
      lens(v, 1, () => { flat(220, '#6f5a50'); tree(-20, 230, 1.2, '#3f5548', '#33463e'); stalks(264, 56, '#8a7654', '#5f5240', now); slab(0.6 + 0.25 * Math.sin(now * 3)); glow(268, 206, 66, 0.55 + 0.1 * Math.sin(now * 3), '255,130,70'); for (let n = 0; n < 7; n++) oval(248 + n * 7, 208 + (n % 2) * 2, 5, 2.4, n % 2 ? '#e8602c' : '#4a3430');
        for (let n = 0; n < 11; n++) { const u = ov(now * 0.07 + n / 11); oval(268 + Math.sin(u * 7 + now * 0.4) * 12 * u, 200 - u * 230, 3 + u * 11, 5 + u * 13, `rgba(226,214,214,${0.24 * Math.sin(Math.PI * u)})`); }
        const m = p.mup, w = p.wup, sh = p.shake * Math.sin(now * 19) * 1.7;
        person('manoahwife', 98, 250, { face: 1, sit: 1 - w, seat: 12, lean: lerp(0.24, 0.03, w), h1: p.tell > 0.02 ? [lerp(12, 34, p.tell), lerp(-44, -58, p.tell)] : w > 0.5 ? [12, -44] : null, breath: br(now, 1) });
        person('manoah', 154, 251, { face: w > 0.5 && p.tell > 0.3 || p.shake > 0.3 ? -1 : 1, sit: 1, seat: 12, lean: lerp(0.5, 0.12, m), nod: 0.12, h1: [28 + sh, -36 + sh * 0.7], h2: [25 - sh, -31 - sh * 0.6], breath: br(now) }); });
    },
    back({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [96, 150, 18], hills: ['#a0677a', '#70486a'], y: 204 });
      lens(v, 1, () => { flat(222, '#6f5560'); house(360, 232, 1.5, 1, '#a07a70', '#7f5f5c'); const u = ov(now * 0.02 + 0.2) * 60; poly([[-1500, 240], [1900, 240], [1900, 262], [-1500, 262]], '#9c7a6c'); person('manoahwife', 194 + u, 252, { face: 1, step: now * 4.4, breath: br(now) }); person('manoah', 148 + u, 253, { face: 1, step: now * 4.4 + 0.8, breath: br(now, 1) }); stalks(276, 56, '#8a6a5c', '#5a4350', now); });
    },
    /** 母亲给小参孙编辫子 */
    braid({ now, p }) {
      const v = cam(p, now); inside(now, 0);
      lens(v, 1, () => { room(now, 0); box(90, 233, 220, 7, '#a65a48', 3); for (let n = 0; n < 10; n++) limb([[104 + n * 21, 234], [104 + n * 21, 239]], '#eccb88', 2); box(144, 214, 32, 28, '#8a6442', 3);
        const q = Math.sin(now * 3.2) * (1 - p.stop); samson(214, 246, { who: 'samsonboy', k: 0.74, face: 1, sit: 1, seat: 14, now, sway: 0.4, cut: 0, h1: [22, -26], breath: br(now, 1) });
        person('manoahwife', 164, 244, { face: 1, sit: 1, seat: 26, lean: 0.16, nod: 0.16 - 0.1 * p.stop, h1: [lerp(31, 28, p.stop), -49 + q * 4], h2: [34, -43 - q * 4], breath: br(now) }); });
    },
    top({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 104, 16], hills: ['#a87f92', '#8a7a86'], y: 190 });
      lens(v, 0.72, () => { flat(206, '#a9a470'); poly([[-1500, 226], [1900, 214], [1900, 1000], [-1500, 1000]], '#b7ac74'); town(336, 222, 0.86, 1); for (let n = 0; n < 12; n++) bush(210 + n * 26, 232 + (n % 3) * 8, 0.42, n % 2 ? '#7f945a' : '#6b824c'); });
      lens(v, 1, () => { poly([[-1500, 258], [-300, 240], [80, 244], [206, 250], [246, 276], [280, 340], [280, 1100], [-1500, 1100]], '#7f7d52'); poly([[206, 250], [246, 276], [280, 340], [280, 1100], [200, 1100]], '#66643f'); rock(60, 247, 0.9, '#a08a74', '#7d6a5a'); for (let n = 0; n < 40; n++) { const x = -260 + n * 12; limb([[x, 256 + RN[n] * 14], [x - 6 - 5 * p.wind + Math.sin(now * 3 + n) * 2, 244 + RN[n] * 14]], n % 2 ? '#a9a566' : '#66683e', 2); }
        glow(158, 186, 100, 0.3 + 0.25 * p.wind, '255,236,190'); samson(160, 250, { face: 1, now, hang: p.wind * (0.46 + 0.1 * Math.sin(now * 2.4)), sway: 1 + p.wind * 2, lean: 0.03, h1: null, breath: br(now) }); for (let n = 0; n < 8; n++) { const u = ov(now * 0.35 + n / 8); limb([[330 - u * 420, 96 + n * 17], [302 - u * 420, 98 + n * 17]], `rgba(255,246,222,${0.5 * p.wind * Math.sin(Math.PI * u)})`, 1.6); } });
    },
  };
};

export const createFilm = (g, opts = {}) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
