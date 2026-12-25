// 《创世记》第 33 章，「讲成故事」的写法：雅各第一次自己走在最前面，拜了七次；以扫跑过来抱住他。礼物收下了，两兄弟各走各的路。
// 雅各一家在左，以扫和四百人从右边来。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

// j 雅各走到哪；low 俯伏；e 以扫站在哪；run 正在跑；hug 抱住；sob 哭；bows 上前下拜的是哪一批
const MEET = { cx: 200, cy: 160, z: 1.1, j: -40, low: 0, e: 640, run: 0, hug: 0, sob: 0, line: 0, g: 0, give: 0, no: 0, pat: 0, off: 0 };
const START = {
  far: { cx: 260, cy: 150, z: 1.1, near: 0 },
  trick: { cx: 214, cy: 174, z: 1.5, ask: 0 },
  river: { cx: 200, cy: 160, z: 1.2 }, riverDawn: { cx: 200, cy: 160, z: 1.3, dawn: 1 },
  line: { cx: 60, cy: 160, z: 1.2, order: 0, front: 0 },
  meet: MEET, hugged: { ...MEET, j: 200, e: 236, hug: 1 }, talk: { ...MEET, j: 192, e: 252, g: 0 },
  droves: { cx: 60, cy: 150, z: 1 },
  leave: { cx: 230, cy: 150, z: 1.1, go: 0 },
  booths: { cx: 200, cy: 160, z: 1.1, up: 0 },
  leave2: { cx: 170, cy: 156, z: 1.3 },
  jordan: { x: 0 },
  shechem: { cx: 200, cy: 150, z: 1, camp: 0, pay: 0, dusk: 0 },
  altar: { cx: 200, cy: 170, z: 1.3, up: 0, name: 0 },
  dusk: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['尘土底下是人。四百个', 'far', 7, { near: 0.35, cx: 270, cy: 138, z: 0.78 }],
  ['走在最前头的那一个，头发是红的', 'far', 7, { near: 1, cx: 214, cy: 150, z: 2 }],
  ['当年，雅各装成他', 'trick', 6, { cx: 216, cy: 178, z: 1.8 }],
  ['昨夜，雅各在河边和一个人摔跤', 'river', 6, { cx: 204, cy: 160, z: 1.5 }],
  ['他把孩子们分开，让他们跟着', 'line', 7, { order: 1, cx: 130, cy: 150, z: 0.9 }],
  ['最后面是拉结和约瑟', 'line', 6, { cx: -56, cy: 176, z: 2.1 }],
  ['让使者走在前面，让礼物走在前面', 'line', 6, { cx: 262, cy: 146, z: 2.3 }],
  ['现在，他自己走到了最前面', 'line', 7, { front: 1, cx: 250, cy: 142, z: 0.82 }],
  ['额头贴着地。一次', 'meet', 6, { low: 1, j: -10, cx: 14, cy: 196, z: 1.9 }],
  ['他撑着站起来，一瘸一瘸', 'meet', 8, { low: 0, j: 96, cx: 90, cy: 164, z: 1.35 }],
  ['四次。五次。六次', 'meet', 7, { low: 1, j: 130, e: 520, cx: 300, cy: 138, z: 0.7 }],
  ['第七次，他离哥哥只有几步远', 'meet', 6, { low: 1, j: 188, e: 300, cx: 214, cy: 218, z: 2.5 }],
  ['他听见了脚步声', 'meet', 5, { e: 258, run: 1, cx: 238, cy: 184, z: 1.75 }],
  ['两只胳膊就把他抱住了', 'hugged', 6, { hug: 1, cx: 217, cy: 158, z: 1.5 }],
  ['以扫搂着他的脖子', 'hugged', 6, { cx: 218, cy: 156, z: 2.8 }],
  ['那两只胳膊毛茸茸的', 'hugged', 6, { cx: 214, cy: 178, z: 3.4 }],
  ['雅各哭了。以扫也哭了', 'hugged', 6, { sob: 1, cx: 218, cy: 150, z: 2 }],
  ['四百个人站在后面', 'hugged', 7, { sob: 0.7, cx: 236, cy: 134, z: 0.7 }],
  ['以扫一句也没有提', 'hugged', 6, { sob: 0.3, pat: 1, cx: 214, cy: 168, z: 2.4 }],
  ['过了好一会儿，以扫抬起头', 'talk', 6, { cx: 180, cy: 146, z: 1.15, pat: 0 }],
  ['是上帝恩赐给你仆人的孩子', 'talk', 6, { cx: 196, cy: 150, z: 1.8 }],
  ['两个婢女带着孩子上前来', 'talk', 7, { g: 1, cx: 142, cy: 170, z: 1.45 }],
  ['最后是约瑟和拉结', 'talk', 7, { g: 3, cx: 204, cy: 178, z: 1.9 }],
  ['以扫还有一件事想不明白', 'talk', 5, { g: 4, cx: 232, cy: 148, z: 2 }],
  ['一群山羊，一群绵羊', 'droves', 9, { cx: 820, cy: 144, z: 0.85 }],
  ['雅各照实说了', 'talk', 5, { g: 4, cx: 206, cy: 150, z: 2.3 }],
  ['我有的已经很多了', 'talk', 6, { g: 4, no: 1, cx: 232, cy: 156, z: 1.6 }],
  ['要是你看得起我', 'talk', 6, { no: 0, give: 1, cx: 214, cy: 172, z: 2.6 }],
  ['他看着哥哥的脸。这张脸', 'talk', 6, { give: 0.6, cx: 252, cy: 136, z: 3 }],
  ['就像见了上帝的面一样', 'talk', 6, { give: 0.6, cx: 220, cy: 148, z: 1.45 }],
  ['就在这天清早，他给河边', 'riverDawn', 7, { cx: 205, cy: 146, z: 1 }],
  ['当年他从哥哥那里拿走的，也叫', 'trick', 6, { cx: 200, cy: 186, z: 2.6 }],
  ['以扫还是推。雅各一求再求', 'talk', 6, { g: 4, give: 1, no: 0.8, cx: 222, cy: 158, z: 1.9 }],
  ['以扫收下了', 'talk', 6, { g: 4, give: 1, no: 0, pat: 1, cx: 224, cy: 176, z: 2.9 }],
  ['我们起程走吧', 'talk', 5, { give: 0, pat: 0, off: 1, cx: 240, cy: 144, z: 0.95 }],
  ['雅各看了看身后', 'talk', 7, { cx: 60, cy: 172, z: 1.4 }],
  ['以扫想留几个人给他', 'talk', 6, { off: 0, no: 0, give: 0.5, cx: 262, cy: 150, z: 1.25 }],
  ['他就带着人回西珥去了', 'leave', 8, { go: 0.6, cx: 262, cy: 142, z: 0.9 }],
  ['雅各站在路上', 'leave', 7, { go: 1, cx: 160, cy: 156, z: 1.7 }],
  ['他转了个方向，往疏割去了', 'leave2', 8, { cx: 190, cy: 146, z: 0.9 }],
  ['他在那里给自己盖了房子', 'booths', 8, { up: 1, cx: 214, cy: 156, z: 1 }],
  ['他又带着一家人上路，过了约旦河', 'jordan', 8, { x: 1 }],
  ['前面是迦南地的一座城，示剑', 'shechem', 7, { cx: 240, cy: 128, z: 0.8 }],
  ['拿出一百可锡他', 'shechem', 7, { camp: 1, pay: 1, cx: 170, cy: 178, z: 2.1 }],
  ['这块地不是骗来的', 'shechem', 6, { camp: 1, pay: 0, cx: 130, cy: 162, z: 1.15 }],
  ['他搬来石头，垒成了', 'altar', 8, { up: 1, cx: 210, cy: 190, z: 1.7 }],
  ['他给坛起的名字', 'altar', 7, { up: 1, name: 1, cx: 204, cy: 142, z: 1 }],
  ['傍晚，城里的姑娘们出来打水', 'dusk', 7, { cx: 300, cy: 150, z: 1.1 }],
  ['利亚有个女儿，叫底拿', 'dusk', 8, { cx: 96, cy: 150, z: 1.45 }],
]);

const F = FOLK, dye = (f, cloth, shade, more = {}) => ({ ...f, cloth, top: cloth, shade, ...more });
const DARK = '#10132c', MORE = {
  shade: { skin: DARK, hair: DARK, top: DARK, edge: DARK, cloth: DARK, shade: DARK, sash: DARK, far: DARK, gown: 1 },
  bilhah: { ...F.woman, cloth: '#a07a5a', top: '#a07a5a', shade: '#7d5c42', sash: '#e6cfa0', wrap: '#dcc4a4', band: '#7d5c42' }, zilpah: { ...F.woman2, cloth: '#8a8f9a', top: '#8a8f9a', shade: '#6a6f7c', sash: '#d8c79a', wrap: '#cfd2d8', band: '#6a6f7c' },
  jacobmid: { ...F.jacob, hair: '#6b6058', beard: '#8a8078' }, // 过了些年，头发花白；下一章起是白胡子,
  kid1: dye(F.child, '#7a8f5a', '#5d7042'), kid2: dye(F.child, '#b0605a', '#8c4844'), kid3: dye(F.child, '#7f86b8', '#626898'), kid4: F.child,
  joe: dye(F.child, '#3f8f8a', '#2f706c', { sash: '#c2413c' }),
  robed: { ...F.jacob, cloth: F.esau.cloth, top: F.esau.top, shade: F.esau.shade, sash: F.esau.sash },
  dinah: { skin: '#b57c55', hair: '#2a1a18', top: '#efe3c8', edge: '#e8cf9a', cloth: '#efe3c8', shade: '#cdbd9a', sash: '#7a8f5a', gown: 1, wrap: '#fbf3df', band: '#7a8f5a' }, // 和第 34 章同一个长相
  guard: { ...F.man, cloth: '#8a5a3c', top: '#8a5a3c', shade: '#6d452c', sash: '#d8b777' }, guard2: { ...F.man2, cloth: '#7a6a4a', top: '#7a6a4a', shade: '#5f5238' },
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, wash, lens, cam, sky, flat, bush, rock, sheep, camel, donkey, tent, well, palm, staff, dust, ridge, stars, blaze, oil, soldier, jar, above } = S;
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), mix = (a, b, k) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(k)))).join(',')})`; };
  const goat = (x, y, k, now, c = '#6a4a3a', face = 1) => { sheep(x, y, k, now, c, face); put(x, y, k, () => { limb([[16, -25], [11, -33]], '#d8c79a', 2); limb([[19, -25], [16, -34]], '#d8c79a', 2); }, 0, face); };
  const cow = (x, y, k, now, { face = 1, go = 0, c = '#a8683f', d = '#84502f' } = {}) => put(x, y, k, () => { [[-19, d], [15, d], [-14, c], [20, c]].forEach(([u, q], i) => { const w = go ? Math.sin(now * 5 + i * 1.7) * 6 : 0; limb([[u, -22], [u + w * 0.4, -11], [u + w, -1]], q, 6); }); oval(0, -33, 27, 14, c); oval(-6, -36, 9, 6, '#ead9bd'); limb([[24, -40], [33, -44]], c, 12); limb([[34, -44], [42, -36]], c, 10); limb([[30, -51], [25, -61]], '#e8dcc0', 2.6); limb([[36, -51], [41, -61]], '#e8dcc0', 2.6); limb([[-26, -36], [-31, -16]], d, 2.6); }, 0, face);
  /** 夜里盖一层蓝，天亮时没有 */
  const veil = (c, a) => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -1000, 4000, 2600); } };
  /** 胳膊上裹的山羊皮：手在 (x, y)，往回一截 */
  const fur = (x, y, rot) => put(x, y, 1, () => { for (let n = 0; n < 9; n++) limb([[-7 + n * 1.8, n % 2 ? -3.4 : 3.4], [-6 + n * 1.8, n % 2 ? -5.6 : 6.2]], '#5d4030', 1.5); oval(0, 0, 8.6, 4.8, '#6f4d38'); }, rot);
  const herd = (list, now, go = 0) => list.forEach(([w, x, y, k, f = 1], i) => (w === 's' ? sheep(x, y, k, now, i % 3 ? '#f2ead9' : '#e2d5bd', f) : w === 'g' ? goat(x, y, k, now, i % 2 ? '#6a4a3a' : '#8a6a50', f) : w === 'c' ? camel(x, y, k, now + i, { face: f, go }) : w === 'd' ? donkey(x, y, k, now + i, { face: f, go }) : cow(x, y, k, now + i, { face: f, go, c: i % 2 ? '#a8683f' : '#7a5240', d: i % 2 ? '#84502f' : '#5d3d30' })));
  /** 一大队人：近处几排，往后越来越小 */
  const troop = (x0, y0, now, rows = 7, col = 20) => { for (let r = 0; r < rows; r++) for (let n = 0; n < col; n++) { const k = 0.75 + r * 0.16; soldier(x0 + n * 25 + (r % 2) * 12 + RN[r * 20 + n] * 7 - r * 12, y0 + r * 7 + Math.abs(Math.sin(now * 4 + n + r)) * 1.4, k, ['#7a4a38', '#8a5a3c', '#6a4038'][(n + r) % 3], '#4a2a20'); } };
const cloud = (x, y, w, a, now, c = '226,186,132') => { for (let n = 0; n < 8; n++) { const u = (n / 7 - 0.5) * 2, r = w * (0.34 + 0.14 * RN[n + 5]); g.save(); g.translate(x + u * w * 0.75 + Math.sin(now * 0.5 + n) * 5, y - r * 0.22 - RN[n + 60] * w * 0.08); g.scale(1, 0.55); glow(0, 0, r, a, c); g.restore(); } };
  /** 山坳里的城：一圈石墙，一座城门 */
  const city = (x, y, k, lit) => put(x, y, k, () => { const w = lit ? '#a8806e' : '#d2b78c', d = lit ? '#8a6460' : '#b3976e'; for (const [a, b, q] of [[-76, -30, 0.8], [-34, -34, 0.95], [18, -36, 0.9], [62, -30, 0.8], [-8, -52, 0.7], [40, -52, 0.6]]) S.house(a, b, q, lit * (Math.abs(a) % 4 ? 0 : 0.9), w, d); box(-120, -34, 240, 34, d, 2); for (let n = 0; n < 13; n++) box(-120 + n * 19, -42, 11, 9, d, 1); box(-26, -50, 52, 50, w, 2); box(-12, -34, 24, 34, lit ? '#ffcf82' : '#4a352c', 3); });
  /** 俯伏在地：膝盖着地、额头贴土；low 0 站着 */
  const bower = (who, x, y, low, o = {}) => (low < 0.03 ? person(who, x, y, o) : person(who, x, y, { ...o, sit: ramp(low, 0, 0.6), seat: lerp(18, 13, ramp(low, 0.5, 1)), lean: lerp(o.lean ?? 0, 1.58, ramp(low, 0.3, 1)), nod: 0.78 * low, h1: [lerp(16, 67, low), lerp(-40, -3, low)], h2: [lerp(10, 61, low), lerp(-40, -3, low)] }));
  /** 雅各的一家：g 拜过几批 */
  const field = (v, now) => { sky('day', v, now, { sun: [120, 34, 17], hills: ['#a99a94', '#93806f'] }); };
  const clan = (x, y, now, f = 1, kneel = [0, 0, 0], skip = 0) => {
    const A = [['bilhah', 0, 1, 0], ['kid2', 26, 0.62, 0], ['zilpah', -34, 1, 0], ['kid3', -12, 0.56, 0], ['leah', -92, 1, 1], ['kid1', -66, 0.7, 1], ['kid4', -118, 0.56, 1], ['rachel', -176, 1, 2], ['joe', -152, 0.48, 2]];
    A.forEach(([w, dx, k, i]) => (skip && i === 2 ? 0 : bower(w, x + dx, y + (k < 1 ? 4 : 0), kneel[i] * 0.55, { k, face: f, nod: 0.05 })));
  };
  const river = ({ now, p }) => {
    const v = cam(p, now), d = p.dawn ?? 0; sky(d ? 'dawn' : 'night', v, now, { sun: d ? null : [350, 60, 13], hills: d ? ['#a98196', '#86667f'] : ['#232a56', '#1b2148'] });
    lens(v, 1, () => {
      box(-1600, 204, 3600, 60, d ? '#c99c8c' : '#1c2b5a'); for (let n = 0; n < 34; n++) { const x = ((RN[n] * 1100 + now * 14) % 1100) - 340, y = 208 + RN[n + 40] * 16; limb([[x, y], [x + 18 + RN[n + 9] * 16, y]], d ? '#ffe3bb' : '#4a62a0', 1.5); }
      flat(226, d ? '#a07d62' : '#262b4c'); for (let n = 0; n < 26; n++) oval(140 + RN[n + 100] * 130, 242 + RN[n + 130] * 20, 7, 2.6, d ? '#8a6850' : '#181c38', RN[n] - 0.5);
      if (d) { above(236, 226, 1, now); glow(236, 180, 120, 0.8, '255,250,232'); person('jacob', 170, 247, { sit: 1, seat: 19, nod: -0.36, h1: [27, -40], h2: [24, -34] }); return; }
      const X = Math.sin(now * 0.9) * 6, push = Math.sin(now * 1.7) * 0.07; person('shade', 230 + X, 247, { k: 1.06, face: -1, step: 1.57, lean: 0.34 - push, nod: 0.1, h1: [34, -72], h2: [36, -62], rim: 0.9, rimC: '120,150,235' }); person('jacob', 176 + X, 247, { step: 1.57, lean: 0.34 + push, nod: 0.16, h1: [35, -66], h2: [34, -74], rim: 0.5, rimC: '150,170,235' });
    });
  };
  const meet = ({ s, now, p }) => {
    const v = cam(p, now); field(v, now);
    lens(v, 0.75, () => { cloud(p.e > 400 ? 640 : 520, 204, 170, 0.35, now, '236,204,156'); });
    lens(v, 1, () => {
      flat(212, '#c8a06c'); poly([[-900, 240], [1200, 236], [1200, 266], [-900, 274]], '#e2c08c'); bush(60, 222, 0.6); bush(330, 224, 0.5); rock(20, 226, 0.5); for (let n = 0; n < 16; n++) oval(-240 + n * 62 + RN[n] * 20, 246 + (n % 3) * 7, 5, 1.6, '#c79f6a');
      const near = p.hug > 0 || p.e < 280, tx = near ? 372 : p.e + 84; troop(tx, 208, now * (near ? 0.15 : 1), 6, 15); person('guard', tx - 4, 246, { face: -1, k: 0.94 }); person('guard2', tx + 40, 250, { face: -1, k: 0.96 }); limb([[tx - 20, 158], [tx - 20, 248]], '#c99a62', 2.6); limb([[tx + 24, 160], [tx + 24, 252]], '#c99a62', 2.6);
      const G = p.g, talk = p.e < 256 && !p.hug, up = talk ? (i) => ramp(G, i, i + 0.5) * (1 - ramp(G, i + 1, i + 1.6)) : () => 0; const shift = talk ? ramp(G, 0, 1) * 72 * (1 - 0.6 * ramp(G, 3, 3.6)) : 0;
      clan((talk ? 104 : p.hug ? 88 : 0) - 130 + shift + (talk ? ramp(G, 2, 3) * 26 : 0), 250, now, 1, [up(0), up(1), 0], talk && G > 2.05 && G < 3.8);
      const js = p.sob * Math.sin(now * 6) * 0.03;
      if (p.hug > 0) {
        const pat = p.pat * Math.sin(now * 2.6) * 3;
        person('esau', 236, 251, { k: 1.08, face: -1, lean: 0.24 - js, nod: 0.3, h1: [30, -50], h2: [30, -60] }); limb([[222, 176], [206, 168], [192, 177]], '#8f5230', 8);
        person('jacob', 200, 250, { lean: 0.2 + js, nod: 0.42, h1: [35, -60], h2: [36, -72] }); oval(190, 178, 4.6, 4.6, '#8f5230');
        // 以扫的胳膊绕到雅各背上，带着一层毛
        const a = [222, 184], b = [197, 196 + pat * 0.4], c = [187, 184 + pat]; limb([a, b, c], F.esau.skin, 8); limb([a, [208, 191 + pat * 0.2]], F.esau.top, 10); oval(c[0], c[1], 4.8, 4.8, F.esau.skin); for (let n = 0; n < 9; n++) { const u = n / 8, x = lerp(208, 189, u), y = lerp(191, 187 + pat, u) + Math.sin(u * 3) * 3; limb([[x, y - 2], [x - 2.4, y + 2.6]], '#8a3a1e', 1.1); }
      } else if (talk) {
        const gv = p.give, nz = p.no, sh = Math.sin(now * 3) * 4 * nz;
        if (G > 2.05 && G < 3.8) { person('rachel', 166, 250, { lean: 0.5, nod: 0.3, h1: [20, -34] }); person('joe', 206, 254, { k: 0.48, nod: -0.24, lean: 0.06 }); }
        person('jacob', G > 0.5 && G < 3.6 ? lerp(p.j, 120, ramp(G, 0.5, 1) * (1 - ramp(G, 3.1, 3.6))) : p.j, 250, { face: p.cx < 110 ? -1 : 1, nod: G > 0 ? 0.06 : 0.1, lean: 0.1 * gv, h1: gv > 0.1 ? [lerp(16, 35, gv), lerp(-42, -56, gv)] : G < 0.5 && p.cx > 188 && p.cx < 200 ? [-22, -60] : [12, -46], h2: gv > 0.1 ? [lerp(12, 32, gv), lerp(-42, -52, gv)] : undefined });
        const kid = G > 2.3 && G < 3.7; person('esau', p.e, 251, { k: 1.08, face: -1, nod: kid ? 0.42 : 0.04 + nz * Math.sin(now * 2.4) * 0.08, lean: kid ? 0.24 : -0.05 * nz, h1: nz > 0.1 ? [28, -62 + sh] : gv > 0.8 ? [25, -50] : p.pat > 0.3 ? [27, -54] : p.off > 0.3 ? [-30, -78] : G < 0.4 && p.cx < 190 ? [36, -66] : [12, -48], h2: nz > 0.1 ? [24, -56 - sh] : gv > 0.8 && nz < 0.1 ? [22, -46] : undefined });
        if (gv > 0.8 && nz < 0.1 && p.pat > 0.3) glow(222, 196, 40, 0.4, '255,236,190');
      } else {
        const mv = p.low < 0.5 && s > 0.3 && s < 7, first = p.j < 40; let low = p.low, st = null, x = p.j;
        // 第二次、第三次：走几步又拜下去，再起来
        if (!first && p.j < 110 && p.low < 0.6) { const c = [ramp(s, 3, 3.8) - ramp(s, 4.8, 5.4), ramp(s, 6.8, 7.6)]; low = Math.max(p.low, c[0], c[1]); if (low < 0.05) st = now * 3.6; } else if (first && low < 0.05) st = now * 3.6;
        const rise = p.run * ramp(s, 1.6, 3); low *= 1 - rise * 0.35; bower('jacob', x, 250, low, { step: mv ? st : null, lean: 0.08 + (st === null ? 0 : 0.14 * Math.max(0, Math.sin(st))), h1: [18, -44] });
        const go = p.run > 0.02; person('esau', p.e, 251, { k: 1.08, face: -1, step: go ? now * 11 : p.e > 306 ? now * 3.4 : null, lean: go ? 0.3 : 0, nod: go ? -0.04 : 0.12, h1: go ? [36, -62] : [10, -46], h2: go ? [32, -70] : undefined }); if (go) dust(250, now * 3, 0.3, '248,226,186');
      }
    });
  };
  const droves = ({ now, p }) => { const v = cam(p, now); field(v, now); const w = now * 3; lens(v, 1, () => {
    flat(212, '#c8a06c'); poly([[-900, 236], [1600, 236], [1600, 270], [-900, 270]], '#e2c08c'); const seen = (x) => Math.abs(x - v.cx) < 700, st = now * 5.4, row = (k, x0, n, step) => { for (let i = 0; i < n; i++) { const x = x0 + i * step + w; if (seen(x)) herd([[k, x, 246 + (i % 3) * 8 + Math.abs(Math.sin(now * 5 + i)) * 1.4, k === 's' || k === 'g' ? 0.95 : 0.85]], now + i, 1); } }, sv = (x) => { person('servant', x + w, 254, { step: st + x, k: 0.95, h1: [20, -50] }); limb([[x + w + 20, 200], [x + w + 21, 256]], '#8a5a34', 3); };
    row('g', -40, 9, 26); sv(-76); row('s', 260, 9, 26); sv(226); row('c', 530, 3, 76); sv(486); row('o', 760, 4, 50); sv(722); row('d', 980, 3, 46); sv(942); dust(256, now, 0.14); }); };

  return {
    /** 尘土底下的四百人，以扫走在前头 */
    far({ now, p }) {
      const v = cam(p, now); field(v, now); lens(v, 0.6, () => cloud(330, 184, 300, 0.6, now, '214,176,126'));
      lens(v, 1, () => { flat(206, '#c8a06c'); troop(170, 206, now, 7, 24); cloud(400, 262, 300, 0.3, now, '236,204,156'); const x = lerp(236, 204, p.near); person('esau', x, 262, { k: 1.12, face: -1, step: now * 3.6, nod: 0.04 }); limb([[x - 26, 266], [x - 26, 150]], '#8a5a34', 3.4); });
    },
    /** 二十年前的帐篷：雅各穿着哥哥的衣服，胳膊上是山羊皮 */
    trick({ now, p }) {
      const v = cam(p, now); wash(['#2a1c2e', '#4a3040', '#6a4448']);
      lens(v, 0.8, () => { for (let n = -6; n < 16; n++) poly([[n * 60, -120], [n * 60 + 30, -120], [n * 60 + 44, 230], [n * 60 + 8, 230]], n % 2 ? 'rgba(20,10,24,.22)' : 'rgba(255,200,150,.04)'); limb([[60, -100], [60, 226]], '#6f4a38', 6); limb([[372, -100], [372, 226]], '#6f4a38', 6); });
      lens(v, 1, () => {
        flat(222, '#5a3a3a'); poly([[60, 232], [400, 232], [440, 270], [20, 270]], '#8a4640'); for (let n = 0; n < 9; n++) limb([[76 + n * 38, 233], [44 + n * 46, 269]], '#b87858', 1.8);
        oil(344, 226, 1.5, now); glow(320, 180, 200, 0.35); box(96, 214, 92, 26, '#7a5a48', 5); box(96, 208, 92, 12, '#c9b48a', 6); box(92, 196, 26, 18, '#a8806a', 7);
        person('isaacold', 160, 240, { sit: 1, seat: 28, lean: 0.14, nod: 0.02, h1: [lerp(38, 42, p.ask), -50 + Math.sin(now * 1.6) * 1.5], h2: p.ask > 0.5 ? [30, -30] : undefined });
        const hx = 204, hy = 200; person('robed', 244, 246, { face: -1, sit: 1, seat: 18, lean: 0.24, nod: lerp(0.2, 0.42, p.ask), h1: [38, -45], h2: [32, -36] }); fur(hx + 13, hy + 3, 0.3); fur(hx + 19, hy + 12, 0.35);
      });
    },
    river, riverDawn: river,
    /** 排好队：两个婢女在前，利亚在中间，拉结和约瑟在最后 */
    line({ now, p, s }) {
      const v = cam(p, now), u = p.order; field(v, now); lens(v, 0.55, () => { cloud(520, 200, 150, 0.7, now, '196,150,108'); for (let n = 0; n < 40; n++) soldier(440 + RN[n] * 160, 204 + RN[n + 60] * 5, 0.4, '#7a4a38', '#4a2a20'); });
      lens(v, 1, () => { flat(212, '#c8a06c'); poly([[-900, 240], [1200, 236], [1200, 266], [-900, 274]], '#e2c08c'); tent(-170, 224, 0.8); camel(-120, 238, 0.9, now, { load: 1 }); bush(300, 224, 0.5);
        const mv = u > 0.02 && u < 0.97, L = [['rachel', 90, -50, 1], ['joe', 66, -22, 0.48], ['leah', 118, 42, 1], ['kid1', 140, 68, 0.7], ['kid4', 104, 18, 0.56], ['zilpah', 60, 118, 1], ['kid3', 160, 142, 0.56], ['bilhah', 84, 170, 1], ['kid2', 128, 194, 0.62]];
        const peek = p.z > 1.6 && p.cx < 0; L.forEach(([w, a, b, k], i) => person(w, lerp(a, b, u) + (w === 'joe' && peek ? 2 + Math.sin(now * 1.2) * 5 : 0), 250 + (k < 1 ? 4 : 0), { k, step: mv ? now * 5 + i : null, nod: 0.05, h1: w === 'rachel' ? [18, -38] : undefined }));
        const f = p.front, m = f > 0.02 && f < 0.98, x = lerp(248, 352, f); person('jacob', x, 252, { face: u < 0.9 || (p.cx > 200 && p.z > 1.7) ? -1 : 1, step: m ? now * 3.4 : null, lean: m ? 0.06 + 0.16 * Math.max(0, Math.sin(now * 3.4)) : 0.05, nod: 0.06, h1: u < 0.9 ? [30, -64 + Math.sin(now * 2) * 5] : [18, -44] }); });
    },
    meet, hugged: meet, talk: meet, droves,
    /** 以扫往南回去，雅各站着看 */
    leave({ now, p }) {
      const v = cam(p, now), u = p.go; field(v, now); lens(v, 0.8, () => cloud(lerp(330, 470, u), 206, 130, 0.5 * (1 - 0.5 * u), now, '226,190,140'));
      lens(v, 1, () => { flat(210, '#c8a06c'); poly([[80, 262], [330, 232], [560, 216], [640, 212], [650, 214], [570, 222], [400, 246], [230, 290]], '#e2c08c'); const k = lerp(0.9, 0.3, u), x = lerp(270, 470, u), y = lerp(240, 216, u); for (let n = 0; n < 60; n++) soldier(x + 20 + (n % 15) * 14 * k + RN[n] * 6, y - 8 * k + Math.floor(n / 15) * 5 * k, k, '#7a4a38', '#4a2a20'); person('esau', x, y + 4, { k, step: now * 5 }); if (u < 0.5) herd([['s', x + 6, y + 14, k], ['g', x + 40 * k, y + 16, k]], now); person('jacob', 140, 250, { nod: 0.02, h1: [12, -46] }); person('joe', 112, 254, { k: 0.48 }); limb([[156, 206], [158, 252]], '#8a5a34', 3.2); bush(40, 226, 0.7); });
    },
    /** 一家人转向另一边 */
    leave2({ now, p }) {
      const v = cam(p, now), W = 900, X = (x, d) => ((((x + now * 22 * d) % W) + W) % W) - 280; sky('dusk', v, now, { sun: [80, 140, 20], hills: ['#8a6480', '#6d4d6c'] });
      lens(v, 1, () => { flat(214, '#9a705a'); poly([[-1600, 236], [2000, 236], [2000, 266], [-1600, 266]], '#c99470'); for (let n = 0; n < 6; n++) bush(X(n * 150, 1), 226, 0.5 + RN[n] * 0.3, '#6a6a4a'); const st = now * 4; person('jacob', 88, 252, { face: -1, step: now * 3.4, lean: 0.06 + 0.16 * Math.max(0, Math.sin(now * 3.4)), h1: [22, -46] }); limb([[66, 204], [64, 254]], '#8a5a34', 3.2); camel(168, 250, 1.02, now, { face: -1, load: 1, go: 1 }); person('rachel', 236, 252, { face: -1, step: st }); person('joe', 214, 255, { k: 0.48, face: -1, step: st + 1 }); person('leah', 286, 252, { face: -1, step: st + 2 }); person('kid1', 264, 255, { k: 0.7, face: -1, step: st + 3 }); herd([['s', 330, 250, 0.9, -1], ['s', 356, 258, 0.95, -1], ['g', 382, 252, 0.9, -1], ['s', 408, 260, 0.95, -1], ['o', 450, 254, 0.8, -1]], now, 1); });
    },
    /** 盖房子，搭棚 */
    booths({ now, p }) {
      const v = cam(p, now), u = p.up; sky('noon', v, now, { sun: [310, 40, 18], hills: ['#a9b08a', '#8f9a72'] });
      lens(v, 1, () => { flat(212, '#b8a468'); palm(24, 224, 0.9, now);
        // 石头一层一层长起来的房子
        const H = Math.round(ramp(u, 0, 0.8) * 6); for (let r = 0; r < H; r++) for (let n = 0; n < 6; n++) if (!(r < 4 && n === 3)) box(66 + n * 17 + (r % 2) * 3, 226 - r * 11, 16, 10, (n + r) % 2 ? '#d8bd92' : '#c9ab7e', 2); if (u > 0.85) box(60, 160, 116, 8, '#8a6442', 2);
        for (const [x, d] of [[240, 0], [330, 0.25], [420, 0.5]]) { const q = ramp(u, d, d + 0.45); for (const o of [0, 66]) limb([[x + o, 240], [x + o, lerp(238, 186, q)]], '#7a5a3a', 4); if (q > 0.7) { poly([[x - 10, 188], [x + 76, 184], [x + 70, 176], [x - 4, 179]], '#6f8a4a'); for (let n = 0; n < 9; n++) limb([[x - 6 + n * 9.6, 184], [x - 9 + n * 9.6, 193]], n % 2 ? '#7f9a55' : '#5d7540', 2.6); } }
        herd([['s', 262, 242, 0.85], ['s', 288, 246, 0.85, -1], ['o', 366, 244, 0.72], ['g', 446, 244, 0.85]], now); person('jacob', 196, 252, { face: -1, lean: 0.12 + Math.sin(now * 2) * 0.06, h1: [28, -58 + Math.sin(now * 2) * 5], h2: [24, -52 + Math.sin(now * 2) * 5] }); box(163, 188 - Math.sin(now * 2) * -5, 13, 9, '#d8bd92', 2); person('servant', 318, 254, { face: 1, h1: [18, -86], h2: [14, -80] }); person('kid1', 120, 256, { k: 0.7, h1: [16, -44] }); });
    },
    /** 过约旦河，这一次是一大家子 */
    jordan({ s, now }) {
      const x = lerp(60, 250, cl(s / 7.6)), v = { cx: 200, cy: 146, z: 0.95 }; sky('dawn', v, now, { sun: [90, 130, 18], hills: ['#a5809a', '#8a6a80'] });
      lens(v, 1, () => { flat(214, '#a58566'); box(-1600, 234, 3600, 40, '#a08ab0'); const st = now * 4.4, X = (d) => 400 - x + d; for (let n = 0; n < 12; n++) limb([[-160 + n * 66, 236], [-157 + n * 66 + Math.sin(now + n) * 2, 214 - RN[n] * 10]], '#6a7048', 2.4);
        person('jacobmid', X(-70), 254, { face: -1, k: 0.86, step: st * 0.8, lean: 0.1, h1: [20, -46] }); limb([[X(-88), 186], [X(-90), 262]], '#8a5a34', 3); camel(X(0), 252, 0.9, now, { face: -1, go: 1, load: 1 }); person('rachel', X(56), 254, { face: -1, k: 0.86, step: st }); person('joe', X(38), 252, { face: -1, k: 0.44, step: st }); person('leah', X(98), 254, { face: -1, k: 0.86, step: st + 1 }); person('kid1', X(80), 252, { face: -1, k: 0.6, step: st + 2 }); person('bilhah', X(136), 254, { face: -1, k: 0.86, step: st + 2 }); person('kid2', X(118), 252, { face: -1, k: 0.54, step: st + 3 }); herd([['c', X(196), 252, 0.86, -1], ['o', X(256), 252, 0.75, -1], ['s', X(296), 250, 0.8, -1], ['s', X(320), 252, 0.8, -1], ['g', X(344), 250, 0.8, -1]], now, 1);
        box(-1600, 248, 3600, 26, '#9079a4'); for (let n = 0; n < 26; n++) { const w = ((RN[n] * 1000 + now * 16) % 1000) - 300, y = 250 + RN[n + 30] * 20; limb([[w, y], [w + 22, y]], '#f3c9b0', 1.6); } flat(272, '#8f7058'); });
    },
    /** 示剑城外：支帐篷，付钱 */
    shechem({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [70, 40, 17], hills: null }); lens(v, 0.4, () => { ridge(196, 70, '#8fa08a', 0.009, 1.2); }); lens(v, 0.6, () => ridge(204, 26, '#7f9070', 0.015, 4));
      lens(v, 0.85, () => city(360, 216, 1, 0)); lens(v, 1, () => { flat(216, '#b9ab6c'); poly([[-60, 246], [220, 240], [262, 268], [-90, 276]], '#c9ba7c');
        const c = p.camp; if (c > 0.02) { put(20, 236, lerp(0.3, 1, c), () => tent(0, 0, 0.95, 0, '#6e4a3e', '#53362e')); put(-120, 240, lerp(0.3, 1, c), () => tent(0, 0, 0.8, 0, '#56604a', '#3f4836')); } else { camel(-20, 244, 0.95, now, { load: 1 }); person('rachel', 40, 250, {}); person('joe', 62, 254, { k: 0.48 }); person('leah', -70, 250, {}); person('kid1', -48, 254, { k: 0.7 }); }
        person('jacobmid', 140, 252, { h1: [30, -52], h2: [12, -44] }); if (c > 0.4) { person('elder', 206, 252, { face: -1, h1: [30, -50], nod: 0.12 }); person('man', 244, 253, { face: -1, nod: 0.08 }); if (p.pay > 0.5) { for (let n = 0; n < 6; n++) { const u = (((now * 0.55 + n / 6) % 1) + 1) % 1; oval(173 + Math.sin(n * 2) * 2, lerp(198, 204, u), 2.2, 1.6, '#e8e6dc'); } } oval(175, 203, 9, 6, '#8a6a4a'); for (let n = 0; n < 5; n++) oval(170 + n * 2.6, 198.5 - (n % 2), 2, 1.5, '#f1efe6'); limb([[167, 199], [183, 199]], '#6d4f34', 1.6); } });
    },
    /** 垒一座坛 */
    altar({ now, p, s }) {
      const v = cam(p, now), nm = p.name; sky(nm > 0.5 ? 'dusk' : 'day', v, now, { sun: nm > 0.5 ? null : [70, 40, 17], hills: nm > 0.5 ? ['#8a6480', '#6d4d6c'] : ['#8fa08a', '#7f9070'] });
      lens(v, 1, () => { flat(214, nm > 0.5 ? '#8f7358' : '#b9ab6c'); tent(20, 226, 0.7, nm, '#6e4a3e', '#53362e'); const q = [[-34, -14, 24, 14], [-9, -15, 20, 15], [12, -14, 22, 14], [-27, -29, 25, 15], [0, -29, 27, 15], [-31, -43, 22, 14], [-8, -44, 20, 15], [13, -43, 18, 14], [-24, -57, 26, 14], [3, -57, 23, 14]], m = nm > 0.02 ? 10 : Math.min(10, Math.floor(lerp(2, 10.9, cl(s / 6.4)))); for (let n = 0; n < m; n++) box(240 + q[n][0] * 1.1, 254 + q[n][1] * 1.1, q[n][2] * 1.1, q[n][3] * 1.1, ['#8c7a6a', '#a08c78', '#958270'][n % 3], 4);
        if (nm > 0.02) { blaze(240, 194, 30, 30 * nm, now); above(236, 200, 0.7 * nm, now); person('jacobmid', 164, 252, { sit: nm, seat: 18, nod: -0.3 * nm, h1: [27, -46], h2: [24, -40] }); person('leah', 92, 252, { nod: 0.2 }); person('rachel', 58, 252, { nod: 0.2 }); person('joe', 116, 255, { k: 0.48 }); } else { const l = Math.sin(now * 2.2); person('jacobmid', 178, 252, { lean: 0.34 + l * 0.12, nod: 0.12, h1: [34, -46 + l * 4], h2: [30, -40 + l * 4] }); if (m < 10) box(206, 202 + l * 4, 20, 13, '#a08c78', 4); rock(110, 258, 0.6); rock(134, 264, 0.5); } });
    },
    /** 傍晚的城外：姑娘们打水，底拿望着 */
    dusk({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [250, 140, 22], hills: null }); lens(v, 0.4, () => ridge(196, 70, '#6f5272', 0.009, 1.2)); lens(v, 0.6, () => ridge(204, 26, '#5f4662', 0.015, 4)); lens(v, 0.85, () => city(380, 214, 0.95, 1));
      lens(v, 1, () => { flat(216, '#8a6a58'); poly([[60, 262], [300, 232], [420, 216], [446, 216], [380, 240], [200, 290]], '#b98a68'); tent(-6, 242, 1.15, 0.8, '#4d5446', '#383f34'); person('dinah', 92, 252, { k: 0.96, nod: 0.02, h1: [10, -50] });
        const h = (o) => Math.abs(Math.sin(now * 1.8 + o)) * 2; well(312, 240, 0.8); person('woman', 266, 242, { k: 0.72, lean: 0.16, h1: [26, -44] }); person('woman2', 350, 242, { k: 0.72, face: -1, h1: [18, -60 + h(1) * 3], nod: -0.06 * h(0) }); person('woman', 384, 246, { k: 0.74, face: -1, h1: [6, -84], nod: 0.04 }); jar(379, 176, 0.5); person('woman2', 416, 244, { k: 0.72, face: -1, step: now * 3 }); jar(288, 242, 0.55); jar(336, 246, 0.5); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
