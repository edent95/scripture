// 《约翰福音》第 9 章，「讲成故事」的写法：生来瞎眼的人。前面是黑的，只看得见他摸得到的那一小圈；在水池边睁开眼以后，街、脸、爹娘才有样子。
// 人物长相在 bible-stage.js / gospel-stage.js，布景多半用那里的。p 里的 cx、cy、z 是镜头；D 是黑多少（1 全黑，只剩 r 那一圈）；m 是这一刻演哪一段（直接换）。耶稣只画成光。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

const START = {
  beg: { cx: 90, cy: 170, z: 1.5, D: 1, r: 90, m: 0, coin: 0, walk: 0, j: 0, L: 1, nod: 0.3, mud: 0, grip: 0, em: 0 },
  lane: { cx: 110, cy: 160, z: 1.2, D: 0.95, r: 120, m: 0, x: 0, em: 1 },
  pool: { cx: 110, cy: 160, z: 1.1, D: 0.95, r: 110, m: 0, x: 0, em: 1, wash: 0 },
  face: { cx: 200, cy: 145, z: 1.15, h: 0, still: 0 },
  laneSee: { cx: 230, cy: 60, z: 1.05, D: 0, r: 120, m: 1, x: 0.1, em: 0 },
  street: { cx: 170, cy: 150, z: 1.1, m: 0, c: 0, x: 0 },
  feet: { cx: 130, cy: 200, z: 2.2, D: 0, r: 120, m: 2, x: 0, em: 0 },
  mudmem: { cx: 130, cy: 190, z: 1.6, D: 0, r: 120, m: 5, coin: 0, walk: 0, j: 1, L: 1, nod: 0, mud: 1, grip: 1, em: 0 },
  hall: { cx: 190, cy: 150, z: 1, m: 0, par: 0, x: 0, arm: 0 },
  shut: { cx: 330, cy: 160, z: 1.3, m: 9, x: 0, open: 1, j: 0, n: 0, bow: 0 },
  leave: { cx: 150, cy: 150, z: 1.1, m: 4, par: 1, x: 0, arm: 0 },
  hall2: { cx: 190, cy: 150, z: 1, m: 5, par: 0, x: 0, arm: 0 },
  begmem: { cx: 100, cy: 200, z: 1.7, D: 0.93, r: 100, m: 0, coin: 0, walk: 0, j: 0, L: 0, nod: 0.3, mud: 0, grip: 0, em: 0 },
  hall3: { cx: 190, cy: 150, z: 1.2, m: 5, par: 0, x: 1, arm: 0.2 },
  out: { cx: 300, cy: 155, z: 1.25, m: 0, x: 0, open: 1, j: 0, n: 0, bow: 0 },
};
export const BEATS = chain(START, [
  ['他认得这条街，靠的是声音', 'beg', 7, { cx: 96, cy: 176, z: 1.7 }],
  ['一个铜钱掉进他的碗里', 'beg', 6, { coin: 1, walk: 1, cx: 108, cy: 222, z: 2.6 }],
  ['他生下来就看不见', 'beg', 7, { coin: 1, cx: 78, cy: 186, z: 2.7, r: 64 }],
  ['一群人的脚步走过来', 'beg', 7, { j: 1, L: 0.9, r: 120, D: 0.93, cx: 140, cy: 168, z: 1.15 }],
  ['是谁犯了罪？是他自己', 'beg', 8, { D: 0.72, r: 170, cx: 190, cy: 168, z: 1.5 }],
  ['当他连耳朵也没有', 'beg', 6, { D: 0.94, r: 80, nod: 0.5, cx: 80, cy: 192, z: 2.6 }],
  ['也不是他的父母犯了罪，」那个声音说', 'beg', 7, { D: 0.86, L: 1.1, r: 120, cx: 118, cy: 172, z: 1.8 }],
  ['他把头抬了起来', 'beg', 5, { nod: -0.32, r: 90, cx: 84, cy: 186, z: 2.5 }],
  ['是世界的光', 'beg', 8, { L: 1.5, D: 0.7, r: 190, cx: 150, cy: 146, z: 0.95 }],
  ['他一直不知道那是什么', 'beg', 6, { L: 1.2, D: 0.85, r: 110, nod: -0.2, cx: 100, cy: 180, z: 2.2 }],
  ['往地上吐了一口唾沫', 'beg', 7, { m: 1, mud: 1, grip: 1, nod: 0, D: 0.86, cx: 122, cy: 222, z: 2.7 }],
  ['有什么东西碰到他的眼皮', 'beg', 7, { m: 2, mud: 1, em: 1, grip: 1, nod: -0.1, cx: 92, cy: 186, z: 2.6 }],
  ['你到西罗亚池子里去洗', 'beg', 6, { m: 3, em: 1, grip: 0, D: 0.88, cx: 120, cy: 160, z: 1.4 }],
  ['他站起来，扶着墙走', 'lane', 8, { x: 1, cx: 246, cy: 164, z: 1.35 }],
  ['他一级一级数着', 'pool', 8, { x: 1, cx: 176, cy: 176, z: 1.35 }],
  ['他蹲下来，捧起水', 'pool', 7, { m: 1, x: 1, em: 0.25, r: 90, cx: 206, cy: 196, z: 2.3 }],
  ['有什么东西刺了进来', 'pool', 8, { m: 1, x: 1, em: 0, D: 0, r: 300, wash: 0.5, cx: 214, cy: 160, z: 1.15 }],
  ['水里有一张脸，正看着他', 'face', 8, { h: 1, still: 1, cx: 200, cy: 138, z: 1.3 }],
  ['回去的路，他是看着走的', 'laneSee', 8, { x: 0.8, cx: 200, cy: 130, z: 0.9 }],
  ['他闭上眼睛听了一会儿', 'street', 6, { cx: 172, cy: 150, z: 2.1 }],
  ['邻居们盯着他看', 'street', 7, { m: 1, cx: 170, cy: 154, z: 1.15 }],
  ['有人绕着他走了一圈', 'street', 7, { m: 2, c: 1, cx: 170, cy: 158, z: 1.45 }],
  ['一开口，他全认得', 'street', 7, { m: 1, c: 1, cx: 120, cy: 152, z: 2 }],
  ['有人不信，他就再说一遍', 'street', 6, { m: 3, c: 1, cx: 200, cy: 152, z: 1.8 }],
  ['他往街上看。每一张脸都是生的', 'street', 8, { m: 5, c: 1, cx: 160, cy: 142, z: 0.88 }],
  ['看它们怎么走路', 'feet', 7, { x: 1, cx: 262, cy: 234, z: 3.5 }],
  ['麻烦出在日子上', 'mudmem', 8, { cx: 118, cy: 214, z: 2.2 }],
  ['这一回他说得更短', 'hall', 7, { cx: 186, cy: 152, z: 1.08 }],
  ['因为他不守安息日', 'hall', 7, { m: 1, cx: 262, cy: 150, z: 1.8 }],
  ['另一个人摇头', 'hall', 6, { m: 2, cx: 96, cy: 152, z: 1.8 }],
  ['屋里的人分成了两边', 'hall', 7, { m: 3, arm: 1, cx: 186, cy: 140, z: 0.92 }],
  ['所有的脸一起转向他', 'hall', 6, { m: 0, arm: 0, cx: 186, cy: 152, z: 1.3 }],
  ['从前没有人问过他怎么想', 'hall', 7, { m: 0, cx: 186, cy: 146, z: 2.3 }],
  ['门口进来一个老人', 'hall', 7, { m: 4, par: 1, cx: 130, cy: 154, z: 1.25 }],
  ['原来她长这个样子', 'hall', 7, { m: 4, cx: 104, cy: 150, z: 2.3 }],
  ['这是你们的儿子吗', 'hall', 7, { m: 4, arm: 0.6, cx: 200, cy: 150, z: 1.1 }],
  ['他往前走了一步', 'hall', 6, { m: 4, x: 1, arm: 0, cx: 138, cy: 154, z: 1.8 }],
  ['两个人都看着地', 'hall', 8, { m: 6, x: 1, cx: 82, cy: 158, z: 1.9 }],
  ['他们是害怕', 'shut', 8, { open: 0, cx: 336, cy: 158, z: 1.6 }],
  ['就只看见两个背影', 'leave', 7, { par: 0, cx: 0, cy: 146, z: 0.82 }],
  ['他们第二次叫他进去', 'hall2', 8, { arm: 0.4, cx: 190, cy: 146, z: 1 }],
  ['我只知道一件事：我从前瞎眼', 'hall2', 8, { arm: 0, x: 1, cx: 190, cy: 148, z: 2.1 }],
  ['他们只好从头再问', 'hall2', 7, { m: 7, x: 1, cx: 286, cy: 152, z: 1.7 }],
  ['难道你们也想作他的门徒吗', 'hall2', 7, { m: 5, x: 1, arm: 0, cx: 196, cy: 152, z: 1.4 }],
  ['屋里炸开了', 'hall2', 7, { m: 8, arm: 1, x: 1, cx: 190, cy: 140, z: 0.94 }],
  ['从前他坐在地上，等人丢', 'begmem', 7, { cx: 92, cy: 196, z: 2 }],
  ['从古到今，没有听说过', 'hall3', 9, { arm: 0, cx: 190, cy: 150, z: 1.6 }],
  ['还来教训我们吗', 'hall3', 6, { m: 8, arm: 1, cx: 244, cy: 146, z: 1.35 }],
  ['又是从小听到大的那句话', 'out', 8, { x: 1, open: 0, cx: 250, cy: 160, z: 1.2 }],
  ['每一扇门他都看得见', 'out', 7, { x: 1, open: 0, cx: 170, cy: 132, z: 0.82 }],
  ['就来找他', 'out', 7, { j: 1, cx: 150, cy: 156, z: 1.15 }],
  ['他站住不动了', 'out', 6, { j: 1, m: 1, cx: 196, cy: 150, z: 2.3 }],
  ['现在和你说话的就是他', 'out', 7, { j: 1, m: 2, cx: 156, cy: 150, z: 1.6 }],
  ['就在街上向他拜了下去', 'out', 8, { j: 1, m: 3, bow: 0.5, cx: 150, cy: 180, z: 1.7 }],
  ['让看得见的反倒瞎了眼', 'out', 7, { m: 4, bow: 0.55, cx: 190, cy: 150, z: 1 }],
  ['几个法利赛人就站在旁边', 'out', 7, { m: 4, cx: 290, cy: 132, z: 1.8 }],
  ['你们要是瞎眼的，就没有罪了', 'out', 8, { m: 5, cx: 206, cy: 146, z: 1.2 }],
  ['太阳落到了屋顶后面', 'out', 8, { m: 5, n: 0.6, cx: 200, cy: 124, z: 0.85 }],
  ['他还是看得见', 'out', 8, { m: 5, n: 1, bow: 0.4, cx: 150, cy: 178, z: 1.7 }],
  ['他先认得的是那个声音', 'out', 8, { m: 5, n: 1, bow: 0.4, cx: 160, cy: 140, z: 0.9 }],
]);

const Q = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#e8cf9a', cloth, shade, sash, gown: 1, ...more });

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K, {
    ...GOSPEL_FOLK,
    born: Q('#ad7449', '#2f211c', '#6f93a6', '#55748a', '#c2643f', { edge: '#d9cba6' }),
    father9: Q('#a26a44', '#cfc6ba', '#a08a62', '#7f6c4a', '#5a4636', { beard: '#cfc6ba', wrap: '#ded2b6', band: '#7f6c4a' }),
    mother9: Q('#ad7449', '#b8aea2', '#a8637a', '#844a5e', '#e9dcc0', { wrap: '#e2bcc6', band: '#844a5e' }),
    neigh: Q('#94603d', '#1d1518', '#7a8f5a', '#5d7042', '#d9b060', { beard: '#1d1518' }),
  }), X = gospelStage(S, K), { A } = X;
  const { person, poly, limb, box, oval, glow, put, lens, cam, sky, flat, jar, fade } = S;
  const br = (now, n = 0) => Math.sin(now * 1.3 + n * 1.7) * 0.6;
  const P = (who, x, y, o = {}) => { oval(x + 2 * (o.face ?? 1), y + 1, 19 * (o.k ?? 1), 4 * (o.k ?? 1), 'rgba(40,24,30,.2)'); person(who, x, y, o); };
  /** 头在哪里（和 people.js 的算法一样），给泥用 */
  const headAt = (x, y, { face = 1, sit = 0, seat = 14, lean = 0, nod = 0 }) => { const hx = -4 * sit, hy = lerp(-47, -seat, sit), n = lean * 0.55 + nod; return [x + face * (hx + Math.sin(lean) * 35 + Math.sin(n) * 15), y + hy - Math.cos(lean) * 35 - Math.cos(n) * 15, n * face]; };
  /** 主角；em 眼睛上的泥有多少 */
  const born = (x, y, o = {}, em = 0) => { P('born', x, y, o); if (em > 0.02) { const [hx, hy, t] = headAt(x, y, o); put(hx, hy, 1, () => fade(em, () => { poly([[-3, -4], [3, -5.6], [10.4, -4], [10.8, 0.6], [5, 2.6], [-2, 1.6]], '#5a3d2a'); oval(6.4, -1.4, 3.2, 2.2, '#7a5538'); oval(0.6, -1.6, 2.6, 1.9, '#6b4830'); limb([[7, 1], [7.6, 5.4]], '#5a3d2a', 1.8); }), t, o.face ?? 1); } };
  /** 坐在路边 */
  const seated = { sit: 1, seat: 9, legs: 'cross' };
  /** 黑：只剩 (x, y) 旁边 r 那么一圈看得见 */
  const black = (x, y, r, a) => { if (a <= 0.01) return; const q = g.createRadialGradient(x, y, r * 0.25, x, y, Math.max(1, r)); q.addColorStop(0, 'rgba(7,5,14,0)'); q.addColorStop(0.55, `rgba(7,5,14,${0.55 * cl(a)})`); q.addColorStop(1, `rgba(7,5,14,${cl(a)})`); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200); };
  /** 俯伏：d 0 跪坐 → 1 脸到地 */
  const bowed = (who, x, y, d, o = {}) => { const f = o.face ?? 1; oval(x + 10 * f, y + 1, 42, 4, 'rgba(40,24,30,.2)'); person(who, x, y, { sit: 1, seat: lerp(10, 17, d), legs: 'cross', lean: lerp(0.06, 1.45, d), nod: lerp(-0.22, 0.6, d), h1: [lerp(20, 53, d), lerp(-24, -3, d)], h2: [lerp(15, 48, d), lerp(-20, -2, d)], ...o }); };
  const bowl = (x, y, coins) => { poly([[x - 12, y - 8], [x + 12, y - 8], [x + 7, y], [x - 7, y]], '#8a5234'); oval(x, y - 8, 12, 3.4, '#5c3422'); if (coins) for (const [u, w] of [[-3, -8], [4, -7.6]]) oval(x + u, y + w, 3, 1.4, '#d9b45a'); limb([[x - 12, y - 8], [x - 6, y - 5.4], [x + 6, y - 5.4], [x + 12, y - 8]], '#a86a44', 1.6); };
  const mudAt = (x, y, k) => { if (k < 0.02) return; oval(x, y, 15 * k, 4.6 * k, '#5a3d2a'); oval(x - 2, y - 1.4, 9 * k, 2.6 * k, '#7a5538'); oval(x + 5, y - 1.6, 2.4 * k, 0.9 * k, '#c9a884'); };

  /** 路边讨饭。m 0 坐着、1 和泥、2 抹眼睛、3 抹好了、5 只看和泥（白天，讲安息日的时候） */
  const beg = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, mem = m === 5, X0 = 72, jx = lerp(330, 158, p.j), st = p.j < 0.98 ? now * 5 : null;
    A.street(v, now, { time: 'day' });
    lens(v, 1, () => {
      if (p.walk > 0.02 && p.walk < 0.99) { const x = lerp(-90, 300, p.walk); P('man', x, 240, { step: now * 6 }); }
      if (p.j > 0.02 && !mem) { P('john', jx + 52, 240, { face: -1, step: st, breath: br(now) }); P('peter', jx + 88, 243, { face: -1, step: st, lean: 0.06, h1: [28, -66 + Math.sin(now * 1.6) * 2], breath: br(now, 1) }); P('james', jx + 126, 240, { face: -1, step: st, breath: br(now, 2) }); }
      const pose = { ...seated, nod: p.nod, lean: 0.06, h1: [22, -15], h2: [17, -13], breath: br(now) };
      if (!mem) born(X0, 246, pose, p.em); bowl(104, 249, p.coin > 0.75);
      if (p.coin > 0.03 && p.coin < 0.8) oval(106, lerp(170, 240, cl(p.coin / 0.78)), 3.2, 2, '#f0cf74');
      mudAt(128, 250, p.mud);
      black(m === 1 ? 112 : X0 + 14, m === 1 ? 230 : 206, p.r, p.D);
      if (p.j > 0.02 && p.L > 0.02) { const [hx, hy] = headAt(X0, 246, pose), low = m === 1 || m === 2 || mem; X.jesus(jx, 246, now, { a: cl(p.j * 2), bright: Math.min(1.2, p.L), h: low ? LIGHT.kneel + 14 : LIGHT.stand, lean: low ? -0.3 : -0.08, to: m === 2 ? [hx + 9, hy] : [128 + Math.sin(now * 2.4) * 4, 246], grip: p.grip }); if (p.D > 0.4) glow(hx + 7, hy + 4, 30, 0.3 * p.L, '255,214,130'); }
    });
  };
  /** 沿着墙下坡的小街。m 0 摸着墙走、1 看着走回来、2 低头看脚 */
  const lane = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, x = m === 1 ? lerp(330, 130, p.x) : lerp(60, 270, p.x), on = p.x > 0.02 && p.x < 0.985, st = on ? now * 5 : null;
    sky('day', v, now, { sun: [300, 6, 15], hills: ['#a89a8c', '#96826e'], y: 176 });
    lens(v, 0.5, () => { for (let n = -14; n < 20; n++) A.block(n * 62, 214, 58, 40 + RN[n + 40] * 34, { dome: n % 4 === 0, c: n % 2 ? '#d6bf97' : '#c9ad82', seed: n + 20 }); X.olive(120, 206, 0.6, now); });
    lens(v, 1, () => put(200, 240, 1, () => { g.translate(-200, -240);
      box(-1600, 128, 3600, 110, '#d8b98a'); box(-1600, 120, 3600, 10, '#efd9ae', 2); for (let r = 0; r < 5; r++) for (let n = -20; n < 34; n++) { const q = RN[(n * 7 + r * 31 + 300) % 590]; box(n * 44 + (r % 2) * 22, 132 + r * 21, 41, 18, q > 0.66 ? '#e3c89c' : q > 0.33 ? '#cfae80' : '#d8b98a', 3); }
      for (const [u, c] of [[-150, '#3f7f86'], [20, '#8a5a38'], [360, '#a8503f'], [560, '#4f7a5a']]) { box(u - 5, 140, 54, 98, '#b08a62', 2); box(u, 146, 44, 92, c); for (let n = 1; n < 4; n++) limb([[u + n * 11, 148], [u + n * 11, 236]], 'rgba(30,20,20,.28)', 1.6); }
      for (const [u, k] of [[112, 1], [300, 0.8], [470, 1.1]]) S.bush(u, 126, k, '#7f9a50'); for (const u of [100, 112, 124, 306, 470]) oval(u, 116 + (u % 5), 3, 3, '#d9503f');
      flat(238, '#cdb084'); for (let n = 0; n < 60; n++) oval(-700 + RN[n] * 1900, 243 + RN[n + 60] * 60, 8 + RN[n + 90] * 12, 2.4, n % 2 ? '#b8986c' : '#dcc49a'); jar(212, 244, 1.05); 
      const boys = m === 0 ? [[168, 1], [330, -1]] : [];
      for (const [u, f] of boys) P('child', u, 252, { k: 0.64, face: f, nod: -0.12, h1: [22, -76 + Math.sin(now * 6 + u) * 5], h2: [12, -60] });
      if (m === 0) born(x, 248, { step: st, lean: 0.07, nod: -0.06, h1: [34, -68 + Math.sin(now * 3) * 2], h2: [27, -80] }, p.em);
      else if (m === 1) born(x, 248, { face: -1, step: st, nod: -0.3, h1: [20, -46], h2: [30, -78] });
      else { P('man2', x + 54, 246, { step: st, h2: [-14, -58] }); P('man', x - 50, 250, { step: st, h1: [30, -66] }); born(x, 248, { step: st, nod: 0.42, lean: 0.08 }); }
      black(x + 12, 196, p.r, p.D);
    }, 0.045));
  };
  /** 西罗亚池子：一级一级下到水边。m 0 走下去、1 蹲在水边洗 */
  const stepY = (x) => 150 + cl(Math.floor((x + 40) / 32), 0, 6) * 14;
  const pool = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, x = lerp(4, 172, p.x), st = p.x > 0.02 && p.x < 0.985 ? now * 4.6 : null, y = m ? 234 : lerp(stepY(x), 150 + cl((x + 40) / 32, 0, 6) * 14, 0.35);
    sky('day', v, now, { sun: [330, 8, 15], hills: ['#a89a8c', '#96826e'], y: 150 });
    lens(v, 0.6, () => { box(-1500, 110, 3400, 200, '#d6bd92'); box(-1500, 102, 3400, 10, '#efdcb4'); for (let n = -8; n < 14; n++) A.pillar(n * 96 + 30, 214, 112, 15, '#f1e6cc'); box(-1500, 88, 3400, 16, '#e6d3aa'); });
    lens(v, 1, () => {
      box(120, 196, 1800, 200, '#5fa3ad'); X.ripples(200, 236, now, 'day', 0.6, 30);
      for (let n = 0; n < 7; n++) { const y0 = 150 + n * 14; box(-1600, y0, 1560 + (n + 1) * 32 + (n === 6 ? 12 : 0), 400, ['#ecd9b2', '#e2cca2'][n % 2]); limb([[-1600, y0 + 1], [-40 + (n + 1) * 32 + (n === 6 ? 12 : 0), y0 + 1]], '#fff4d8', 2); box(-40 + n * 32, y0 + 3, 32, 4, 'rgba(110,80,60,.16)'); }
      if (m) { const dip = 0.5 + 0.5 * Math.sin(now * 1.5), seen = p.em < 0.12 && p.D < 0.4, pose = seen ? { sit: 1, seat: 18, legs: 'cross', lean: 0.2, nod: -0.05, h1: [24, -62], h2: [34, -54], breath: br(now) } : { sit: 1, seat: 18, legs: 'cross', lean: 0.6, nod: 0.25, h1: [lerp(36, 41, dip), lerp(-50, -8, dip)], h2: [lerp(32, 38, dip), lerp(-46, -6, dip)] }; born(x, y, pose, p.em); if (!seen) for (let n = 0; n < 6; n++) { const u = (((now * 0.9 + n / 6) % 1) + 1) % 1; oval(x + 36 + (n % 3) * 4, y - 44 + u * 44, 1.8, 2.6, n % 2 ? '#8a6a4c' : '#bfe3e6'); } }
      else born(x, y, { step: st, lean: 0.05, nod: 0.05, h1: [28, -56], h2: [-22, -56] }, p.em);
      poly([[193, 240], [1900, 240], [1900, 1300], [193, 1300]], '#4a8f9c'); X.ripples(242, 300, now, 'day', 0.65, 34); box(186, 238, 8, 400, '#c9b087'); if (m) for (let n = 0; n < 3; n++) { const u = (((now * 0.4 + n / 3) % 1) + 1) % 1; g.beginPath(); g.ellipse(214, 244, 8 + u * 40, 2 + u * 7, 0, 0, 6.283); g.strokeStyle = `rgba(230,250,250,${0.7 * (1 - u)})`; g.lineWidth = 1.6; g.stroke(); }
      black(x + 22, y - 36, p.r, p.D);
    });
    if (p.wash > 0.01) { lens(v, 0.4, () => glow(300, 20, 330, 1.1 * p.wash, '255,248,224')); g.fillStyle = `rgba(255,250,232,${0.42 * cl(p.wash)})`; g.fillRect(-900, -900, 2600, 2000); }
  };
  /** 水里的自己：从上往下看，水纹慢慢平下来 */
  const face = ({ now, p }) => {
    const v = cam(p, now), w = lerp(15, 2.6, p.still);
    S.wash(['#8fcbd4', '#5fa9b6', '#3d8494'], -60, 300);
    lens(v, 1, () => {
      for (let n = 0; n < 5; n++) oval(40 + n * 90 + Math.sin(now * 0.5 + n) * 8, 40 + (n % 2) * 26, 60, 12, 'rgba(248,252,246,.35)');
      const H = 13; for (let n = 0; n < H; n++) { const y0 = 26 + n * 20; g.save(); g.beginPath(); g.rect(-300, y0, 1000, 20.6); g.clip(); g.translate(Math.sin(now * 2.2 + n * 0.9) * w, 0); fade(0.9, () => person('born', 196, 372, { k: 2.9, nod: 0.02, h1: [lerp(8, 31, p.h), lerp(-46, -92 + Math.sin(now * 1.6) * 2, p.h)] })); g.restore(); }
      g.fillStyle = 'rgba(70,150,168,.2)'; g.fillRect(-900, -900, 2600, 2000);
      for (let n = 0; n < 22; n++) { const y = 20 + RN[n] * 260, x = -200 + RN[n + 30] * 800 + Math.sin(now * 0.7 + n) * 12; limb([[x, y], [x + 26 + RN[n + 60] * 44, y]], 'rgba(240,252,252,.42)', 1.8); }
      poly([[-1600, 262], [1900, 254], [1900, 1300], [-1600, 1300]], '#e2cca2'); limb([[-1600, 262], [1900, 254]], '#fff4d8', 4);
    });
  };
  /** 看得见以后的那条街。m 0 闭眼听、1 邻居围着、2 有人绕一圈、3 我就是、4 讲经过、5 望着街上的生脸 */
  const street = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.5);
    A.street(v, now, { time: 'day' });
    if (m === 5) lens(v, 0.84, () => A.crowd(-240, 260, 228, 17, now, { k: 1.35, seed: 9, spread: 10 }));
    lens(v, 1, () => {
      bowl(62, 240, 0); const t = m === 2 ? p.c * Math.PI * 1.75 + 0.4 : null, cx = 172, ring = t === null ? null : [cx + Math.cos(t) * 62, 244 + Math.sin(t) * 9], walker = () => P('neigh', ring[0], ring[1], { face: Math.sin(t) > 0 ? -1 : 1, step: p.c < 0.98 ? now * 5 : null, nod: 0.1 });
      if (m >= 1) { P('woman', 74, 243, { h1: m === 1 ? [22, -78 + w] : null, breath: br(now) }); P('man', 34, 246, { h1: m === 3 ? [28, -70] : null, breath: br(now, 1) }); P('woman2', 262, 245, { face: -1, h1: m === 3 ? [16, -80] : null, breath: br(now, 2) }); if (m !== 2) P('neigh', 228, 243, { face: -1, lean: 0.08, h1: m === 1 || m === 3 ? [33, -72 + w * 2] : null, breath: br(now, 3) }); }
      if (ring && Math.sin(t) <= 0) walker();
      const O = [{ nod: 0.12, h1: [15, -88], h2: null }, { face: -1, h1: null }, { face: 1, h1: null }, { face: 1, h1: [13, -66], h2: [22, -58 + w] }, { face: 1, h1: [18, -92 + w * 2], h2: [24, -78] }, { face: -1, nod: -0.05, h1: [17, -96] }][m];
      born(cx, 246, { ...O, breath: br(now, 4) });
      if (ring && Math.sin(t) > 0) walker();
    });
  };
  /**
   * 法利赛人问话的屋子。主角在中间，右边两个、左边两个；m 0 都看着他、1 右边的说、2 左边的摇头、3 两边对吵、
   * 4 爹娘进来（左边两个不在）、6 爹娘看着地、5 第二次叫他、7 右边两个互相看、8 炸开
   */
  const hall = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.7), par = m === 4 || m === 6, late = B.set === 'hall2' || B.set === 'hall3', q = p.arm;
    X.synagogue(v, now, { time: late ? 'dusk' : 'day', seated: par ? 0 : 7, lit: late ? 1 : 0 });
    lens(v, 1, () => {
      const hx = par ? lerp(196, 164, p.x) : late ? lerp(180, 192, p.x) : 186;
      const up = (n) => [lerp(16, 34, q), lerp(-46, -88 + w * 4 * (n % 2 ? 1 : -1), q)];
      P('scribe', 322, 240, { face: m === 7 ? -1 : -1, breath: br(now, 1), nod: m === 7 ? 0.15 : 0, h1: q > 0.05 ? up(1) : [14, -58] });
      P('pharisee', 268, 243, { face: m === 7 ? 1 : -1, breath: br(now), lean: m === 1 || m === 8 ? 0.14 : 0.03, h1: m === 1 ? [36, -74 + w * 2] : q > 0.05 ? up(0) : null });
      if (!par) { P('scribe2', 104, 243, { breath: br(now, 2), nod: m === 2 ? Math.sin(now * 3) * 0.14 : 0, lean: m === 8 ? 0.12 : 0.02, h1: m === 2 ? [26, -62] : q > 0.05 ? up(1) : null, h2: m === 2 ? [22, -54] : null }); P('jairus', 54, 240, { breath: br(now, 3), h1: q > 0.05 ? up(0) : [12, -56] }); }
      if (par) { const u = p.par, leave = B.set === 'leave', X1 = lerp(-150, 104, u), on = u > 0.02 && u < 0.985, st = on ? now * 5 : null, d = m === 6 ? 0.42 : leave ? 0.3 : 0.02, f = leave ? -1 : 1; P('father9', X1 - 46, 241, { face: f, step: st, nod: d, lean: 0.1, h1: [16, -52], breath: br(now, 4) }); P('mother9', X1, 244, { face: f, step: st, nod: d, lean: 0.06, h1: m === 4 && !leave && p.x < 0.3 ? [12, -78] : [15, -54], h2: [11, -50], breath: br(now, 5) }); }
      const talk = late && (m === 5 || m === 7) && p.x > 0.4;
      born(hx, 246, { face: par ? -1 : m === 2 || m === 3 ? -1 : 1, nod: m === 3 ? -0.08 : par && B.set === 'leave' ? 0.05 : 0, breath: br(now, 6), h1: talk ? [30, -66 + w * 3] : par && p.x > 0.4 ? [27, -54] : B.at.startsWith('从前没有人问过') ? [13, -84] : null, h2: talk ? [22, -52 - w * 2] : null });
    });
  };
  /** 门外的街，傍晚。x 他从门里出来走到街上；j 光走过来；bow 跪拜；n 天黑多少。m 0 站着、1 听出声音、2 看着光、3 跪、4 和 5 法利赛人在旁边、9 只看门关上 */
  const out = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.5), x = lerp(340, 196, p.x), y = x > 262 ? 217 : lerp(246, 217, cl((x - 214) / 48)), on = p.x > 0.02 && p.x < 0.985;
    A.street(v, now, { time: 'dusk', open: p.open, lit: 0.35 * (1 - p.n * 0.6) });
    lens(v, 1, () => {
      if (p.open > 0.12 && m !== 9) { fade(cl(p.open * 1.6), () => { P('scribe', 338, 216, { face: -1, k: 0.92, lean: 0.12, h1: [36, -78 + w * 2] }); }); }
      if (m === 9) { P('father9', 224, 246, { face: 1, lean: 0.12, nod: 0.2, h1: [15, -52] }); P('mother9', 256, 248, { face: 1, nod: 0.24, h1: [14, -54] }); }
      if (m >= 4 && m !== 9) { P('pharisee', 284, 218, { face: -1, h1: m === 4 ? [32, -64 + w * 2] : null, breath: br(now) }); P('scribe', 322, 217, { face: -1, breath: br(now, 1), h1: [14, -56] }); P('scribe2', 360, 217, { face: -1, breath: br(now, 2) }); }
      if (p.n > 0.01) { g.fillStyle = `rgba(14,12,38,${0.74 * p.n})`; g.fillRect(-1600, -900, 3600, 2200); }
      if (m === 9) return;
      if (p.j > 0.02) X.jesus(lerp(-110, 118, p.j), 246, now, { a: cl(p.j * 2), lean: p.j < 0.97 ? 0.18 : m === 3 ? 0.22 : 0.04, bright: 1 + 0.25 * p.n });
      const rim = p.j > 0.6 ? { rim: 0.5 + 0.3 * p.n, rimC: LIGHT.rim } : {};
      if (m >= 3) bowed('born', x + 4, 247, p.bow, { face: -1, ...rim, breath: br(now, 4) * 0.5 });
      else born(x, y, { face: p.j > 0.5 && m >= 1 ? -1 : p.x > 0.98 && p.j < 0.3 ? (Math.sin(now * 0.8) > 0 ? 1 : -1) : -1, step: on ? now * 6 : null, lean: on ? 0.3 : 0.02, nod: m === 1 ? 0.1 : 0, h1: on ? [36, -56] : m === 2 ? [24, -58] : null, h2: on ? [26, -70] : null, ...rim, breath: br(now, 4) });
    });
  };
  return { beg, mudmem: beg, begmem: beg, lane, laneSee: lane, feet: lane, pool, face, street, hall, leave: hall, hall2: hall, hall3: hall, shut: out, out };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
