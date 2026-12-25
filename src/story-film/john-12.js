// 《约翰福音》第 12 章，「讲成故事」的写法：马利亚把一整瓶香膏倒在耶稣脚上；一头小驴进了城；一粒麦子落进土里；天快黑了，有许多人信了却不敢说。
// 耶稣只画光（gospel-stage 的 jesus）；「被举起来」只画山头远景。人物长相在 bible-stage.js、gospel-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, makeFilm } from './kit.js';
import { bibleStage, FOLK } from './bible-stage.js';
import { COURT, GOSPEL_FOLK, LIGHT, TOMB, TOWN, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const HOME = { cx: 200, cy: 150, z: 1, kneel: 0, pour: 0, hair: 0, smell: 0, jud: 0, purse: 0, laz: 0, serve: 0 };
const DONE = { ...HOME, kneel: 1, hair: 1, smell: 1 };
const ENTRY = { cx: 200, cy: 150, z: 1, run: 1, x: -200, ph: 0 };
const TALK = { cx: 200, cy: 150, z: 1, greek: 0, voice: 0, up: 0, sink: 0, doubt: 0, x: 200, a: 1, shade: 0, seek: 0 };
const START = {
  home: HOME, homeLate: DONE, gate: { cx: 200, cy: 150, z: 1, touch: 0 }, priests: { cx: 200, cy: 150, z: 1, two: 0 },
  entry: ENTRY, entryIn: { ...ENTRY, run: 0, x: 170 }, told: { cx: 200, cy: 150, z: 1 }, phar: { ...ENTRY, run: 0, x: 60, ph: 1, cx: 400 },
  greeks: { cx: 240, cy: 150, z: 1, go: 0 }, talk: TALK, seed: { cx: 200, cy: 150, z: 1, drop: 0, rain: 0, grow: 0 }, first: { cx: 200, cy: 150, z: 1 },
  troubled: { ...TALK, sink: 0.4 }, lifted: { cx: 200, cy: 150, z: 1, dark: 0 }, evening: { ...TALK, shade: 0.4 },
  isaiah: { cx: 200, cy: 150, z: 1, hide: 0 }, dinner: { cx: 200, cy: 150, z: 1, sad: 0 }, lane: { cx: 200, cy: 150, z: 1 },
  cry: { cx: 200, cy: 150, z: 1, up: 0 }, night: { cx: 200, cy: 150, z: 1, reach: 0 }, city: { cx: 200, cy: 130, z: 1, lit: 0 }, basin: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['今天晚上又摆了一桌饭', 'home', 7, { cx: 190, cy: 154, z: 1.05 }],
  ['马大端菜', 'home', 7, { serve: 1, cx: 150, cy: 176, z: 1.7 }],
  ['手里捧着一瓶香膏', 'home', 6, { cx: 326, cy: 170, z: 2.1 }],
  ['那是哪哒香膏', 'home', 6, { cx: 316, cy: 188, z: 3.6 }],
  ['把香膏倒在他脚上', 'home', 7, { kneel: 1, pour: 1, cx: 280, cy: 200, z: 2.1 }],
  ['用自己的头发把他的脚擦干', 'home', 7, { pour: 0, hair: 1, cx: 286, cy: 214, z: 2.9 }],
  ['香气从地上升起来', 'home', 8, { smell: 1, cx: 200, cy: 146, z: 0.95 }],
  ['这香膏为什么不卖三百个银币', 'homeLate', 6, { jud: 1, cx: 116, cy: 176, z: 1.9 }],
  ['常拿里面存的钱', 'homeLate', 6, { jud: 0, purse: 1, cx: 104, cy: 206, z: 3.2 }],
  ['由她吧，让她把这香膏留到我安葬的日子', 'homeLate', 7, { purse: 0, cx: 266, cy: 176, z: 1.6 }],
  ['拉撒路放下了手里的饼', 'homeLate', 6, { laz: 1, cx: 180, cy: 186, z: 2.7 }],
  ['却不常有我', 'homeLate', 6, { cx: 236, cy: 156, z: 1.2 }],
  ['门外来了一大群人', 'gate', 7, { cx: 190, cy: 150, z: 1.05 }],
  ['有人伸手碰了碰他的袖子', 'gate', 6, { touch: 1, cx: 232, cy: 172, z: 2.3 }],
  ['城里的祭司长们也在商量', 'priests', 7, { two: 1, cx: 210, cy: 170, z: 1.45 }],
  ['折下棕树枝，跑出城去接他', 'entry', 7, { run: 0, cx: 220, cy: 154, z: 1.1 }],
  ['奉主的名来的、以色列的王', 'entry', 6, { cx: 220, cy: 156, z: 1.6 }],
  ['孩子们踮起脚', 'entry', 6, { cx: 326, cy: 200, z: 2.2 }],
  ['来的是一头小驴', 'entry', 7, { x: 120, cx: 150, cy: 166, z: 1.3 }],
  ['看，你的王来了，骑着驴驹', 'entry', 7, { x: 190, cx: 200, cy: 184, z: 2 }],
  ['都没有想起这句话', 'entryIn', 7, { x: 240, cx: 150, cy: 170, z: 1.6 }],
  ['一路走，一路讲给别人听', 'told', 7, { cx: 206, cy: 154, z: 1.15 }],
  ['看哪，世界都跟着他去了', 'phar', 7, { x: 130, cx: 390, cy: 168, z: 1.6 }],
  ['有几个希腊人', 'greeks', 7, { cx: 250, cy: 160, z: 1.4 }],
  ['腓力拿不定主意', 'greeks', 7, { go: 1, cx: 130, cy: 160, z: 1.35 }],
  ['人子得荣耀的时候到了', 'talk', 6, { cx: 190, cy: 154, z: 1.25 }],
  ['安得烈等着他说下去', 'talk', 6, { cx: 124, cy: 164, z: 2.4 }],
  ['手心里有一粒麦子', 'seed', 7, { cx: 220, cy: 120, z: 1.8 }],
  ['他松开手。麦子落进土里', 'seed', 7, { drop: 1, cx: 206, cy: 176, z: 1.9 }],
  ['那地方冒出一点绿', 'seed', 9, { rain: 1, grow: 1, cx: 200, cy: 146, z: 1.05 }],
  ['谁要服事我，就要跟从我', 'talk', 6, { cx: 160, cy: 160, z: 1.6 }],
  ['安得烈想起第一天', 'first', 7, { cx: 204, cy: 160, z: 1.4 }],
  ['现在我心里烦乱', 'troubled', 7, { sink: 1, cx: 200, cy: 176, z: 1.9 }],
  ['救我脱离这个时刻', 'troubled', 6, { cx: 200, cy: 146, z: 0.95 }],
  ['父啊，愿你荣耀你的名', 'troubled', 6, { sink: 0, cx: 200, cy: 156, z: 1.6 }],
  ['有声音从天上来', 'troubled', 7, { voice: 1, up: 0.4, cx: 200, cy: 110, z: 0.85 }],
  ['有人说是打雷', 'troubled', 6, { voice: 0.3, up: 1, cx: 306, cy: 158, z: 1.9 }],
  ['是为你们来的', 'troubled', 6, { voice: 0, up: 0, cx: 216, cy: 160, z: 1.35 }],
  ['我从地上被举起来的时候', 'lifted', 8, { dark: 0.45, cx: 216, cy: 146, z: 1.3 }],
  ['人群里有人不服气', 'evening', 6, { doubt: 1, cx: 300, cy: 164, z: 1.9 }],
  ['太阳快下山了', 'evening', 7, { doubt: 0, shade: 1, cx: 190, cy: 150, z: 0.95 }],
  ['免得黑暗追上你们', 'evening', 7, { cx: 190, cy: 166, z: 1.6 }],
  ['说完，他就离开了', 'evening', 7, { x: -190, a: 0, seek: 1, cx: 190, cy: 154, z: 1.1 }],
  ['主啊，我们所传的，有谁信呢', 'isaiah', 7, { cx: 200, cy: 156, z: 1.2 }],
  ['使他们的心刚硬', 'isaiah', 6, { hide: 1, cx: 120, cy: 164, z: 1.9 }],
  ['骂那个加利利来的人', 'dinner', 7, { cx: 196, cy: 164, z: 1.35 }],
  ['他怕被赶出会堂', 'dinner', 7, { sad: 1, cx: 284, cy: 180, z: 2.7 }],
  ['在黑巷子里走得很慢', 'lane', 7, { cx: 180, cy: 160, z: 1.2 }],
  ['耶稣大声说过一段话', 'cry', 7, { cx: 200, cy: 150, z: 1.05 }],
  ['看见我的，就是看见派我来的那一位', 'cry', 7, { up: 1, cx: 330, cy: 164, z: 2.2 }],
  ['我作为光来到世界上', 'night', 7, { cx: 200, cy: 150, z: 1.05 }],
  ['而是要拯救世界', 'night', 7, { reach: 1, cx: 226, cy: 180, z: 1.9 }],
  ['城里的灯都点起来了', 'city', 8, { lit: 1, cy: 146, z: 1.2 }],
  ['门边放着一个水盆', 'basin', 8, { cx: 286, cy: 204, z: 1.9 }],
]);

const MORE = {
  ...GOSPEL_FOLK, judas: { ...GOSPEL_FOLK.judas, top: '#8c4550', cloth: '#8c4550', shade: '#6a333d' } /* 约翰福音里犹大穿酒红，和穿绿的约翰分开 */, maryhair: { ...FOLK.marysis, wrap: undefined, band: undefined }, greek1: { ...FOLK.man, skin: '#c48e68', far: '#a87450', hair: '#6a4630', beard: undefined, top: '#f1ead8', cloth: '#f1ead8', shade: '#cfc6ae', sash: '#3f6f9f', edge: '#3f6f9f' }, greek2: { ...FOLK.man, skin: '#bd8761', far: '#9f6d49', hair: '#4a3024', beard: '#4a3024', top: '#d9785a', cloth: '#f1ead8', shade: '#cfc6ae', sash: '#a8503a', edge: '#e8cf9a' },
  ruler: { ...FOLK.nicodemus, hair: '#4a3a30', beard: '#4a3a30', top: '#3f6b73', cloth: '#3f6b73', shade: '#2e5057', sash: '#e9c27a', wrap: '#dfe6e2', band: '#2e5057' }, lazwrap: { ...FOLK.lazarus, top: '#f1ead8', cloth: '#f1ead8', shade: '#d3cbb5', sash: '#d3cbb5' },
};
const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), X = gospelStage(S, K), A = X.A, { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, rock, jar, oil, donkey } = S, { tone, mix } = X;
  const wrapN = (n, m) => ((n % m) + m) % m, RIM = { rim: 0.5, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6;
  /** 白玉小瓶，底在 (x, y) */
  const vial = (x, y, k = 1, rot = 0) => put(x, y, k, () => { oval(0, -7, 8, 7.4, '#f3ead8'); oval(3, -7, 4.6, 6.6, '#d9ccb2'); box(-3, -19, 6, 7, '#f3ead8'); box(-5, -21, 10, 3.4, '#e8cf9a', 1); limb([[-7, -8], [7, -8]], '#c9a25a', 1.2); }, rot);
  /** 棕树枝，握把在 (x, y)，往上长 */
  const frond = (x, y, k, rot, now) => put(x, y, k, () => { const w = Math.sin(now * 2.4 + x) * 3, P = (u) => [w * u * u + 12 * u * u, -62 * u]; limb([P(0), P(0.35), P(0.7), P(1)], '#5f8a4a', 2.4); for (let n = 2; n < 13; n++) { const u = n / 12.5, [a, b] = P(u), l = 19 * Math.sin(Math.PI * (0.18 + u * 0.8)); for (const f of [-1, 1]) poly([[a, b], [a + f * l * 0.6, b - 7], [a + f * l, b - 1 + l * 0.2], [a + f * l * 0.5, b - 2]], f > 0 ? '#5f9a52' : '#4a8044'); } }, rot);
  const smell = (now, a, x = 268, y = 246) => { if (a > 0.02) for (let n = 0; n < 34; n++) { const u = wrapN(RN[n] + now * 0.04, 1), d = RN[n + 60] * 2 - 1, X0 = x + d * 330 * u, Y0 = y - Math.pow(u, 0.8) * (50 + RN[n + 90] * 170), l = 9 + u * 16; limb(Array.from({ length: 7 }, (_, i) => [X0 + (i - 3) * l * 0.34, Y0 + Math.sin(i * 1.15 + now * 0.9 + n) * (2 + u * 3)]), `rgba(255,222,140,${0.5 * a * Math.sin(Math.PI * u)})`, 1.6 + u); oval(X0 + 8, Y0 - 6, 1.4, 1.4, `rgba(255,240,190,${0.8 * a * Math.sin(Math.PI * u)})`); } };

  function home({ now, p }) {
    const v = cam(p, now); X.bethany(v, now, { time: 'night', lit: 1, fire: 0.8 });
    lens(v, 1, () => {
      const k = p.kneel, hr = p.hair, jd = p.jud, pu = p.purse, t = Math.sin(now * 2.2);
      person('martha', lerp(8, 34, p.serve), 246, { step: p.serve > 0.02 && p.serve < 0.98 ? now * 6 : null, h1: [28, -56], h2: [22, -52], breath: br(now, 4) }); { const x = lerp(8, 34, p.serve) + 28; oval(x, 188, 17, 4, '#b8743f'); for (const u of [-8, 0, 8]) oval(x + u, 184.6, 5, 3.4, '#d9a35c'); }
      person('judas', 92, 244, { sit: 1, seat: 12, face: 1, breath: br(now, 1), lean: 0.1 * jd, h1: jd > 0.3 ? [34, -58 + t * 2] : pu > 0.3 ? [15, -23] : [18, -24], h2: pu > 0.3 ? [24, -22] : undefined });
      person('peter', 134, 243, { sit: 1, seat: 12, face: jd > 0.4 ? -1 : 1, breath: br(now, 2), h1: [18, -26], ...RIM, rim: 0.3 });
      const l = p.laz; person('lazarus', 182, 244, { sit: 1, seat: 12, face: 1, breath: br(now, 3), nod: 0.24 * l, h1: [22, lerp(-46, -23, l)], ...RIM, rim: 0.4 }); if (l < 0.95) oval(208, lerp(196, 219, l), 7, 4.4, '#d9a35c'); else oval(208, 220, 7, 4.4, '#d9a35c');
      oval(140, 256, 96, 7, 'rgba(40,16,30,.28)'); A.table(140, 256, 168); for (const u of [80, 164, 196]) A.loaf(u, 233, 0.6); X.cup(120, 233, 0.75); X.cup(180, 233, 0.75); oval(142, 231, 14, 3.4, '#b8743f'); oval(142, 230, 11, 2.2, '#8a9a5a');
      if (pu > 0.02) { const c = 1 + 0.02 * t; put(112, 233, 0.95 * c, () => { oval(0, -8, 11, 9, '#7a4f34'); poly([[-6, -14], [6, -14], [9, -21], [-9, -21]], '#8f6040'); limb([[-6, -14], [6, -14]], '#d9b060', 2); }); for (let n = 0; n < 3; n++) oval(124 + n * 6, 231.6 + (n % 2), 3, 1.5, '#d8dade'); oval(111, 218, 4.6, 4.2, FOLK.judas.skin); }
      glow(268, 250, 70, 0.4 * p.smell, '255,214,130'); X.jesus(256, 256, now, { h: LIGHT.sit });
      // 马利亚
      const x = lerp(332, 316, k);
      if (k < 0.06) { person('marysis', x, 248, { face: -1, nod: 0.16, h1: [19, -56], h2: [15, -53], breath: br(now) }); vial(x - 19, 197, 1); oval(x - 21, 193, 4, 4, FOLK.marysis.skin); } else {
        const s = cl(k * 1.6), ln = lerp(0.1, 0.82, s), nd = lerp(0.1, 0.45, s), st = 22, w = hr > 0.3 ? Math.sin(now * 1.7) * 5 : 0, who = hr > 0.12 ? 'maryhair' : 'marysis';
        const hx = -4 + Math.sin(ln) * 35, hy = -st - Math.cos(ln) * 35, nk = ln * 0.55 + nd, hd = [x - (hx + Math.sin(nk) * 15), 254 + hy - Math.cos(nk) * 15];
        person(who, x, 254, { face: -1, sit: 1, seat: st, legs: 'cross', lean: ln, nod: nd, h1: p.pour > 0.2 ? [48, -30] : [47 + w, -10], h2: p.pour > 0.2 ? [40, -24] : [42 + w, -8], ...RIM });
        if (hr > 0.05) for (let n = 0; n < 9; n++) { const e = cl(hr * 1.2 - n * 0.02), x1 = 262 + n * 2.6 - w, y1 = lerp(hd[1] + 10, 251, e); limb([[hd[0] - 9 + n * 1.5, hd[1] - 5 + n * 0.5], [lerp(hd[0] - 11 + n * 1.9, x1, 0.4), lerp(hd[1] + 4, y1, 0.45)], [x1, y1]], n % 3 ? '#33201c' : '#4a3028', 3.4); }
        if (p.pour > 0.05) { vial(x - 46, 221, 1, -2.1 * cl(p.pour)); limb([[x - 62, 226], [x - 62, 250]], `rgba(240,196,90,${p.pour})`, 2.4); } else { vial(x + 26, 258, 0.9, 1.5); }
        oval(262, 256, 24 * cl(k * 1.3), 4, 'rgba(240,200,100,.6)');
      }
      smell(now, p.smell);
    });
  }
  /** 伯大尼那间屋子的门外，夜里 */
  const gate = ({ now, p }) => { const v = cam(p, now), nt = (c) => tone(c, 'night'); sky('night', v, now, { sun: [70, 20, 13], hills: ['#2a3060', '#232852'], y: 184 }); lens(v, 0.6, () => { flat(200, '#2a3050'); for (const x of [-200, -60, 90, 470, 620]) X.olive(x, 212, 0.8, now, 'night'); }); lens(v, 1, () => { flat(228, nt('#b09a74')); box(190, 60, 260, 172, nt('#d6b88e')); box(180, 50, 280, 14, nt('#e8d2a8'), 2); box(420, 64, 30, 168, 'rgba(20,18,50,.25)'); const D = 268; box(D - 36, 116, 72, 116, nt('#8a6a50'), 2); box(D - 29, 122, 58, 110, '#e9a860'); glow(D, 180, 130, 0.6); X.jesus(D + 14, 226, now, { h: 66, a: 0.85 }); box(370, 116, 34, 34, '#ffc874'); limb([[387, 116], [387, 150]], nt('#6b4a32'), 2.4); poly([[D - 28, 234], [D + 28, 234], [D + 40, 310], [D - 110, 310]], 'rgba(255,196,110,.24)'); jar(340, 236, 1.1, nt('#b8683c'));
    const tc = p.touch; for (const [w, x, y] of [['elder', 20, 246], ['woman', 52, 244], ['man2', 88, 247], ['bearer3', 118, 244]]) person(w, x, y, { breath: br(now, x), h1: x === 118 ? [22, -76] : undefined, rim: 0.4, rimC: '255,196,110' }); person('lazarus', 250, 240, { face: -1, breath: br(now, 7), h1: [24, -46], rim: 0.6, rimC: '255,196,110' }); person('woman2', lerp(166, 190, tc), 248, { h1: tc > 0.1 ? [lerp(14, 37, tc), lerp(-50, -52, tc)] : undefined, breath: br(now, 2), rim: 0.5, rimC: '255,196,110' }); person('child', 148, 256, { k: 0.64, breath: br(now, 5), rim: 0.4, rimC: '255,196,110' }); }); };
  /** 祭司长在灯下 */
  const priests = ({ now, p }) => { const v = cam(p, now); A.upper(v, now, { time: 'night', lit: 0.7, shut: 1 }); lens(v, 1, () => { const Y = 246, t = Math.sin(now * 2) * 2; person('scribe', 128, Y, { sit: 1, seat: 20, breath: br(now, 1), h1: [20, -40] }); person('highpriest', 210, Y - 4, { sit: 1, seat: 24, face: 1, breath: br(now), h1: [30, -56 + t], nod: 0.08 }); person('pharisee', 296, Y, { face: -1, sit: 1, seat: 20, breath: br(now, 2), lean: 0.12, h1: [28, -38] }); A.table(206, 262, 150, 'night'); oil(250, 238, 1.1, now, 1); for (let n = 0; n < 2; n++) if (n === 0 || p.two > 0.4) { const x = 176 + n * 26; poly([[x - 9, 239], [x - 7, 233], [x + 11, 233], [x + 9, 239]], '#efe0bd'); limb([[x - 4, 236], [x + 5, 236]], '#8a5a3a', 1.2); } }); };
  /** 进城的路：后面一排人，前面几个孩子，中间驴走过 */
  function entry({ now, p }) {
    const v = cam(p, now); X.road(v, now, { time: 'day', city: 1 });
    lens(v, 1, () => {
      const r = p.run * 420, st = p.run > 0.02 && p.run < 0.99; const F = [['bearer1', -10], ['woman', 42], ['man2', 96], ['woman2', 150], ['man', 206], ['bearer4', 262], ['foreign', 318], ['elder', 372]];
      if (p.ph > 0.5) for (let n = 0; n < 5; n++) { const x = 620 - wrapN(now * 62 + n * 96, 480); person(['bearer2', 'woman2', 'boy', 'bearer1', 'foreign'][n], x, 246, { k: n === 2 ? 0.7 : 1, face: -1, step: now * 8 + n, lean: 0.14, h1: [22, -70] }); frond(x - 22, 246 - 70 * (n === 2 ? 0.7 : 1), 0.7, -0.3, now); }
      F.forEach(([w, x0], n) => { const x = x0 + r + (n % 3) * r * 0.2, up = 3 * Math.sin(now * 3 + n), y = 234 + (n % 2) * 2, f = p.x > x0 + 20 && !st ? 1 : -1; person(w, x, y, { face: f, step: st ? now * 8 + n : null, lean: st ? 0.12 : 0, h1: [24, -86 + up], breath: br(now, n), k: 0.9 }); frond(x + f * 21.6, y - 76 + up, 0.7, f * (0.16 + 0.1 * Math.sin(now * 2.4 + n)), now); });
      if (p.x > -190) { const x = p.x, y = 264, go = p.ph > 0.5 ? 0 : 1; for (const [w, d] of [['andrew', -84], ['philipg', -122]]) person(w, x + d, 256, { step: go ? now * 5 + d : null, breath: 0, ...RIM, rim: 0.3 }); donkey(x, y, 1.3, now, { go }); X.jesus(x - 2, y - 52, now, { h: 80, lean: 0.05 }); }
      if (p.ph < 0.5) for (const [w, x, n] of [['child', 296, 0], ['boy', 334, 1], ['girl', 370, 2]]) { const hop = Math.abs(Math.sin(now * 3 + n)) * 4; person(w, x + r * 0.8, 278 - hop, { k: 0.66, face: p.x > x + 10 ? 1 : -1, nod: -0.16, step: st ? now * 9 + n : null, h1: [16, -82] }); }
      if (p.ph > 0.5) { person('pharisee', 372, 262, { face: -1, breath: br(now), h1: [28, -62 + Math.sin(now * 2) * 2] }); person('scribe', 420, 264, { face: -1, breath: br(now, 2), nod: 0.08 }); person('scribe2', 456, 261, { face: -1, breath: br(now, 3), h1: [13, -58] }); }
    });
  }
  function court({ now, p }) {
    const v = cam(p, now), t = p.shade > 0.2 ? 'dusk' : 'day'; X.court(v, now, { time: t, crowd: 12 }); const u = p.up, Y = COURT.floor + 6, lk = -0.3 * u, sk = p.seek, look = (n) => (sk > 0.5 ? (Math.sin(now * 1.1 + n * 2) > 0 ? 1 : -1) : null);
    if (p.shade > 0.02) lens(v, 1, () => { const e = lerp(-200, 210, p.shade); poly([[-1600, 230], [e, 230], [e + 90, 340], [-1600, 340]], `rgba(50,24,60,${0.4 * cl(p.shade * 2)})`); });
    lens(v, 1, () => { if (p.voice > 0.02) S.above(p.x, 190, p.voice, now);
      for (const [w, x, f, n] of [['philipg', 92, 1, 1], ['andrew', 130, 1, 2], ['greek1', 276, -1, 3], ['greek2', 312, -1, 4], ['man2', 346, -1, 5], ['woman', 56, 1, 6]]) person(w, x, Y - (n % 2) * 4, { face: look(n) ?? f, nod: w === 'andrew' || w === 'philipg' ? lk * 0.6 : lk, breath: br(now, n), ...RIM, rim: 0.45 * p.a, h1: u > 0.5 && n === 3 ? [18, -92] : p.doubt > 0.3 && n === 4 ? [32, -72 + Math.sin(now * 3) * 3] : undefined });
    });
    if (p.shade > 0.02) X.dim(0.22 * p.shade * (1 + sk * 0.6), '40,20,60');
    lens(v, 1, () => { X.jesus(p.x, Y + 4, now, { a: p.a, bright: lerp(1, 0.88, p.sink), h: lerp(106, 98, p.sink), lean: 0.16 * p.sink }); });
  }
  const seed = ({ now, p }) => { const v = cam(p, now), d = p.drop, gr = p.grow, sk = FOLK.farmer?.skin ?? '#9a623f', G = 170; sky(p.rain > 0.02 && gr < 0.45 ? 'day' : 'day', v, now, { sun: [80, 26, 15], hills: ['#a9a08a', '#93986a'], y: 150 }); lens(v, 0.7, () => { flat(152, '#b9a05c'); if (gr > 0.6) fade((gr - 0.6) * 2.5, () => S.wheat(-560, 960, 166, 34, now)); });
    lens(v, 1, () => { box(-1600, G - 6, 3600, 1200, '#8a5f3e'); box(-1600, G - 6, 3600, 7, '#a87a4e'); for (let n = 0; n < 90; n++) oval(-500 + RN[n] * 1400, G + 10 + RN[n + 90] * 150, 3 + RN[n + 180] * 8, 2 + RN[n + 180] * 4, n % 2 ? '#7a5234' : '#9a6c48'); const gx = 206, gy = lerp(96, 206, cl(d * 1.3) ** 1.6), c = cl((d - 0.7) * 3.3);
      if (c < 0.98) poly([[gx - 15, G - 7], [gx + 15, G - 7], [gx + 6, 212], [gx - 6, 212]], '#5a3a28'); if (c > 0) poly([[gx - 15 * c - 1, G - 7], [gx + 15 * c + 1, G - 7], [gx + 7, 212 - 0], [gx - 7, 212]], '#7a5234'); if (c > 0.5) oval(gx, G - 7, 18, 5 * c, '#a87a4e');
      if (gr > 0.05) { const h = cl(gr * 1.15) * 104, rt = cl(gr * 2); for (const [a, b] of [[-26, 34], [4, 48], [26, 30], [-12, 44]]) limb([[gx, 206], [gx + a * 0.5 * rt, 206 + b * 0.6 * rt], [gx + a * rt, 206 + b * rt]], '#e6cfa0', 1.8); const w = Math.sin(now * 1.2) * 4 * gr, k = Math.min(5, Math.ceil(gr * 5)); for (let n = 0; n < k; n++) { const e = (n - 2) * 13 * cl(gr * 1.4), top = [gx + e + w, G - h * (n === 2 ? 1 : 0.84 - Math.abs(n - 2) * 0.05)]; limb([[gx, 206], [gx + e * 0.2, G - h * 0.3], top], gr > 0.8 ? '#c9b04a' : '#7fa04a', 3); if (gr < 0.75) poly([[gx + e * 0.3, G - h * 0.4], [gx + e * 0.3 + 14, G - h * 0.62], [gx + e * 0.3 + 3, G - h * 0.5]], '#8fb35a'); if (gr > 0.7) for (let m = 0; m < 9; m++) { const q = cl((gr - 0.7) * 4); oval(top[0] + (m % 2 ? 3.4 : -3.4) * q, top[1] - 2 - m * 3.6 * q, 3.2 * q, 5 * q, m % 2 ? '#f0cf74' : '#e0b04a', m % 2 ? 0.4 : -0.4); } } }
      if (gr < 0.5) { oval(gx, gy, 5.2, 8.4, '#c98f36', 0.3); oval(gx - 1, gy - 1, 3.4, 6.6, '#f0c862', 0.3); limb([[gx + 1.6, gy - 6], [gx - 1.4, gy + 6]], '#b57c2c', 1.1); }
      // 手：手心朝上，松开就往回收
      const a = cl(d * 2.2), hx = lerp(0, 90, cl(d * 1.4 - 0.4)), ty = lerp(0, 0.5, a); if (gr < 0.02 && d < 0.98) put(gx + 8 + hx, 108, 1, () => { limb([[34, 6], [96, -6], [230, -40]], '#e6d8b4', 34); limb([[24, 5], [54, 1]], '#9a623f', 21); oval(6, 4, 24, 10, '#a96f49'); for (let n = 0; n < 4; n++) limb([[-8, 2 + n * 2.4], [-24, -1 + n * 2.8], [-34 + n * 2, -7 + n * 3 + a * 10]], n % 2 ? '#9a623f' : '#a96f49', 6.4); limb([[14, -1], [2, -9], [-6, -12 + a * 4]], '#b57c55', 7); }, ty);
      if (p.rain > 0.02 && gr < 0.6) S.rain(now, 0.5 * p.rain * (1 - gr * 1.6)); }); };

  const out = {
    home, homeLate: home, gate, priests, entry, entryIn: entry, phar: entry, talk: court, troubled: court, evening: court, seed,
    told({ now, p }) { const v = cam(p, now); X.tomb(v, now, { time: 'day', open: 1, glow: 0.25 }); lens(v, 1, () => { person('lazwrap', TOMB.door - 4, 240, { face: -1, breath: br(now), h1: [14, -50] }); for (const [x, y] of [[-6, 172], [2, 184], [-7, 200]]) limb([[TOMB.door - 14 + x, y], [TOMB.door + 6 + x, y + 5]], '#d3c8b0', 1.6); const t = Math.sin(now * 3) * 3; person('bearer1', 146, 254, { face: -1, h1: [30, -72 + t], h2: [-24, -66], breath: br(now, 1) }); person('man2', 92, 252, { breath: br(now, 2), nod: -0.06 }); person('woman', 56, 254, { breath: br(now, 3), h1: [12, -80] }); person('boy', 116, 262, { k: 0.66, breath: br(now, 4) }); }); },
    greeks({ now, p }) { const v = cam(p, now); X.court(v, now, { time: 'day', crowd: 16 }); lens(v, 1, () => { const q = cl(p.go), Y = COURT.floor + 6, x = lerp(214, 128, q), mv = q > 0.02 && q < 0.98, t = Math.sin(now * 2.2) * 2; person('greek1', 276, Y, { face: -1, h1: q < 0.4 ? [28, -60 + t] : [12, -52], breath: br(now, 1) }); person('greek2', 316, Y - 3, { face: -1, breath: br(now, 2) }); person('andrew', 84, Y, { face: 1, breath: br(now, 3), h1: q > 0.9 ? [13, -56] : undefined }); person('philipg', x, Y + 3, { face: mv || q > 0.5 ? -1 : 1, step: mv ? now * 6 : null, breath: br(now), h1: q > 0.9 ? [-26, -60] : [10, -70] }); X.jesus(-10, Y + 2, now, { a: 0.95 }); }); },
    first({ now, p }) { const v = cam(p, now); X.road(v, now, { time: 'dawn' }); X.dim(0.12, '255,226,170'); lens(v, 1, () => { X.jesus(272, 254, now, { lean: 0.14 }); person('hired2', 112, 250, { breath: br(now, 2), ...RIM }); person('andrew', 154, 254, { breath: br(now), h1: [32, -64], ...RIM }); }); },
    lifted({ now, p }) { const v = cam(p, now); X.skull(v, now, { dark: 0, time: 'dusk', posts: 1, crowd: 26 }); lens(v, 0.5, () => glow(258, 100, 90, 0.7, '255,226,160')); lens(v, 0.8, () => { A.crowd(-80, 230, 226, 16, now, { k: 1, time: 'dusk', seed: 7, face: 1, spread: 12 }); A.crowd(290, 520, 226, 9, now, { k: 1, time: 'dusk', seed: 19, face: -1, spread: 12 }); }); X.dim(0.6 * p.dark, '20,14,40'); },
    isaiah({ now, p }) { const v = cam(p, now); X.desert(v, now, { time: 'dusk' }); lens(v, 1, () => { const h = p.hide; person('isaiah', 288, 250, { face: -1, breath: br(now), h1: [30, -74 + Math.sin(now * 2) * 2], h2: [18, -48] }); A.scroll(270, 200, 0.6, 0.5, 0.3); for (const [w, x, n] of [['man', 176, 0], ['woman', 140, 1], ['bearer2', 104, 2], ['elder', 66, 3]]) person(w, x, 250 + (n % 2) * 4, { face: -1, breath: br(now, n), nod: 0.12 + 0.1 * h, h1: h > 0.1 ? [lerp(8, n % 2 ? 12 : 9, h), lerp(-40, n % 2 ? -88 : -95, h)] : undefined, h2: h > 0.1 && n % 2 === 0 ? [lerp(0, 12, h), lerp(-40, -92, h)] : undefined }); }); },
    dinner({ now, p }) { const v = cam(p, now); A.upper(v, now, { time: 'night', lit: 1 }); lens(v, 1, () => { const Y = 246, t = Math.sin(now * 3) * 4, s = p.sad; person('scribe', 78, Y, { sit: 1, seat: 16, breath: br(now), h1: [30, -58 + t], lean: 0.08 }); person('scribe2', 132, Y - 2, { sit: 1, seat: 16, face: 1, breath: br(now, 1), nod: 0.05, h1: [20, -34] }); person('pharisee', 196, Y - 2, { sit: 1, seat: 16, face: -1, breath: br(now, 2), h1: [30, -62 - t] }); person('ruler', 290, Y, { sit: 1, seat: 16, face: -1, breath: br(now, 3), nod: lerp(0.14, 0.36, s), h1: [21, -40], h2: [17, -36] }); X.cup(268, 214, 0.9); oval(266, 207, 3.8, 3.8, '#a56d47'); A.table(182, 264, 250, 'night'); for (const u of [90, 150, 216]) X.cup(u, 241, 0.8); for (const u of [120, 186, 246]) A.loaf(u, 241, 0.75); oil(170, 240, 1, now, 1); }); },
    lane({ now, p }) { const v = cam(p, now); X.town(v, now, { time: 'night', lit: 0.5, open: 0 }); lens(v, 1, () => { person('ruler', 160, TOWN.floor + 6, { face: -1, nod: 0.24, h1: [13, -56], breath: br(now) }); }); X.dim(0.16, '8,8,30'); },
    cry({ now, p }) { const v = cam(p, now); X.court(v, now, { time: 'day', crowd: 20 }); lens(v, 1, () => { const Y = COURT.floor + 6; X.jesus(120, Y + 2, now, { bright: 1.15 }); for (const [w, x, f, n] of [['woman2', 20, 1, 1], ['elder', 54, 1, 2], ['man', 184, -1, 3], ['bearer3', 220, -1, 4], ['woman', 254, -1, 5]]) person(w, x, Y - (n % 2) * 3, { face: f, breath: br(now, n), ...RIM }); A.pillar(382, Y - 4, 280, 30, '#f1e6cc', 'day'); person('ruler', 336, Y + 2, { face: -1, nod: lerp(0.4, -0.04, p.up), breath: br(now), h1: [14, lerp(-46, -58, p.up)], ...RIM, rim: 0.7 * p.up }); }); },
    night({ now, p }) { const v = cam(p, now), r = p.reach; X.desert(v, now, { time: 'night' }); X.dim(0.35, '4,4,18'); lens(v, 1, () => { glow(170, 190, 240, 0.4); X.jesus(170, 256, now, { bright: 1.15, to: [240, 210], grip: r }); for (const [w, x, f, n] of [['foreign', 12, 1, 5], ['andrew', 46, 1, 4], ['woman', 82, 1, 1], ['child', 122, 1, 3]]) person(w, x, 250 + (n % 2) * 5, { k: n === 3 ? 0.66 : 1, face: f, breath: br(now, n), ...RIM, rim: 0.7 }); person('ruler', 272, 262, { face: -1, sit: 1, seat: 14, legs: 'cross', nod: lerp(0.4, 0, r), h1: r > 0.4 ? [32, -48] : [18, -26], breath: br(now), ...RIM, rim: 0.75 * r }); }); },
    city({ now, p }) { const v = cam(p, now); A.skyline(v, now, 'night', p.lit, 90); lens(v, 0.7, () => { for (let n = -10; n < 16; n++) A.block(n * 78, 262, 72, 50 + RN[n + 70] * 34, { time: 'night', lit: cl(p.lit * 1.8 - RN[n + 90]), dome: n % 3 === 0, seed: n + 50, door: 1 }); }); lens(v, 1, () => { box(-1600, 262, 3600, 900, '#20264a'); for (let n = -20; n < 26; n++) box(n * 72, 254, 40, 12, '#2a3058'); }); },
    basin({ now, p }) { const v = cam(p, now); X.supper(v, now, { lit: 1 }); lens(v, 1, () => { X.basin(306, 272, 1, now); X.towel(350, 272, 1); }); },
  };
  return out;
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
