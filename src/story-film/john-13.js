// 《约翰福音》第 13 章，「讲成故事」的写法：没有人去碰门边的水盆，结果是耶稣站了起来；彼得把脚缩回去；一小块饼越过灯停在犹大面前，门开了，那时是夜里。
// 耶稣只画光（gospel-stage 的 jesus），洗脚用水盆、水罐和毛巾讲。人物长相在 bible-stage.js、gospel-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, makeFilm } from './kit.js';
import { bibleStage, FOLK } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, SUPPER, TOWN, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const TABLE = { cx: 200, cy: 150, z: 1, rise: 0, stir: 0, nodp: 0, near: 0, mors: 0, gone: 0, up: 0, sad: 0, watch: 0 };
const WASH = { cx: 200, cy: 150, z: 1, at: 0, pour: 0, dry: 0, a: 1, down: 0, mud: 0 };
const PETER = { cx: 200, cy: 150, z: 1, pull: 0, no: 0, all: 0, wash: 0 };
const START = {
  feet: { cx: 200, cy: 150, z: 1, dust: 1, walk: 1 }, enter: { cx: 250, cy: 150, z: 1, go: 0 }, table: TABLE, tableJ: TABLE, tableNear: { ...TABLE, gone: 1 }, window: { cx: 200, cy: 100, z: 1.1, gone: 0 }, windowGone: { cx: 200, cy: 140, z: 1.2, gone: 1 }, windowLate: { cx: 200, cy: 150, z: 1.5, gone: 1 }, tableEve: TABLE, tableAsk: { ...TABLE, stir: 1 }, tableBread: { ...TABLE, near: 1, mors: 1.6 }, tableGone: { ...TABLE, gone: 1 }, tableUp: { ...TABLE, gone: 1, up: 1 },
  wash: WASH, washOn: { ...WASH, at: 0.4 }, peter: PETER, peterNo: { ...PETER, pull: 1, no: 1 }, washLast: { ...WASH, at: 3, mud: 1 }, clean: { ...WASH, a: 0, down: 0.4 },
  each: { cx: 200, cy: 150, z: 1 }, loaf: { cx: 200, cy: 150, z: 1, in: 0 }, dish: { cx: 200, cy: 150, z: 1, dip: 0 },
  exit: { cx: 200, cy: 150, z: 1, open: 0, out: 0 }, dark: { cx: 200, cy: 130, z: 1, go: 0 }, towel: { cx: 200, cy: 150, z: 1 }, love: { cx: 200, cy: 150, z: 1 }, feetLate: { cx: 200, cy: 150, z: 1, dust: 0, walk: 0 }, cock: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['脚上全是土', 'feet', 7, { cx: 206, cy: 160, z: 1.15 }],
  ['门边放着一个水盆，一条毛巾', 'enter', 7, { go: 1, cx: 286, cy: 196, z: 1.8 }],
  ['彼得也看见了', 'table', 6, { watch: 1, cx: 130, cy: 176, z: 2 }],
  ['逾越节快到了', 'window', 7, { cx: 200, cy: 130, z: 0.85 }],
  ['桌边也坐着犹大', 'tableJ', 6, { cx: 292, cy: 178, z: 2.3 }],
  ['饭吃到一半，他站起来', 'tableJ', 7, { rise: 1, cx: 204, cy: 160, z: 1.35 }],
  ['水倒进盆里', 'wash', 7, { pour: 1, cx: 100, cy: 196, z: 2.2 }],
  ['他在第一个人的脚边弯下身去', 'wash', 6, { pour: 0, cx: 110, cy: 180, z: 1.5 }],
  ['用腰上的毛巾擦干', 'washOn', 8, { at: 1, dry: 1, cx: 170, cy: 170, z: 1.25 }],
  ['盆里的水慢慢变浑了', 'washOn', 6, { at: 1, dry: 0, mud: 1, cx: 166, cy: 226, z: 3 }],
  ['他把脚往回一缩', 'peter', 7, { pull: 1, cx: 206, cy: 176, z: 1.6 }],
  ['你现在不明白，以后会明白', 'peter', 6, { cx: 176, cy: 160, z: 1.3 }],
  ['你永远不可以洗我的脚', 'peter', 6, { no: 1, cx: 250, cy: 166, z: 2.3 }],
  ['你就和我没有份了', 'peter', 6, { no: 0.4, cx: 160, cy: 176, z: 1.7 }],
  ['他把两只手都伸了出来', 'peterNo', 7, { no: 0, pull: 0, all: 1, cx: 216, cy: 174, z: 1.8 }],
  ['洗过澡的人，只需要洗脚', 'peterNo', 6, { all: 0, wash: 1, cx: 204, cy: 208, z: 2.5 }],
  ['水很凉。他一动也不敢动', 'peterNo', 6, { cx: 256, cy: 168, z: 2.4 }],
  ['犹大的脚，也洗了', 'washLast', 7, { dry: 1, cx: 342, cy: 214, z: 2.3 }],
  ['我为你们做的事，你们明白吗', 'tableEve', 6, { cx: 200, cy: 164, z: 1.4 }],
  ['他们看着自己干净的脚', 'clean', 6, { down: 1, cx: 170, cy: 180, z: 1.5 }],
  ['你们也应当彼此洗脚', 'clean', 6, { down: 0, cx: 116, cy: 206, z: 2.4 }],
  ['知道了，还要去做', 'each', 7, { cx: 200, cy: 180, z: 1.5 }],
  ['桌上有一个饼', 'loaf', 7, { in: 1, cx: 200, cy: 160, z: 1.15 }],
  ['耶稣心里烦乱', 'tableEve', 6, { sad: 1, cx: 200, cy: 180, z: 2.2 }],
  ['不知道他说的是谁', 'tableEve', 7, { stir: 1, cx: 200, cy: 156, z: 1.02 }],
  ['彼得不敢自己问', 'tableAsk', 6, { nodp: 1, cx: 140, cy: 176, z: 2.3 }],
  ['那个门徒往后一靠', 'tableAsk', 6, { nodp: 0, near: 1, cx: 180, cy: 180, z: 2.7 }],
  ['我蘸一小块饼递给谁', 'dish', 6, { dip: 1, cx: 204, cy: 160, z: 1.2 }],
  ['停在犹大面前', 'tableBread', 7, { mors: 2, cx: 250, cy: 184, z: 2 }],
  ['犹大把饼接了过去', 'tableBread', 6, { mors: 3, cx: 280, cy: 190, z: 3 }],
  ['桌边没有一个人听懂', 'tableBread', 7, { stir: 1, cx: 200, cy: 156, z: 1.15 }],
  ['犹大站起来，拿着那块饼', 'exit', 6, { cx: 186, cy: 160, z: 1.4 }],
  ['门开了。外面很黑', 'exit', 6, { open: 1, cx: 220, cy: 156, z: 1.6 }],
  ['「那时是夜里。」', 'dark', 9, { go: 1, cx: 224, cy: 152, z: 1.15 }],
  ['桌边空出一个位子', 'tableGone', 6, { cx: 282, cy: 184, z: 2.1 }],
  ['现在人子得了荣耀', 'windowGone', 7, { cx: 200, cy: 146, z: 1.6 }],
  ['耶稣很少这样叫他们', 'tableNear', 6, { cx: 134, cy: 176, z: 2.4 }],
  ['我给你们一条新命令', 'tableNear', 7, { cx: 200, cy: 170, z: 1.7 }],
  ['湿毛巾还搭在水盆边上', 'towel', 7, { cx: 206, cy: 166, z: 1.25 }],
  ['所有的人就会因此知道', 'love', 7, { cx: 190, cy: 166, z: 1.35 }],
  ['主啊，你到哪里去', 'tableGone', 6, { cx: 164, cy: 170, z: 1.9 }],
  ['彼得站了起来', 'tableGone', 6, { up: 1, cx: 150, cy: 150, z: 1.5 }],
  ['他说的是真心话', 'tableUp', 5, { cx: 126, cy: 150, z: 2.8 }],
  ['鸡叫以前，你要三次不认我', 'tableUp', 7, { sad: 0.6, cx: 190, cy: 166, z: 1.7 }],
  ['他的脚刚刚洗过', 'feetLate', 7, { cx: 206, cy: 160, z: 1.2 }],
  ['一只公鸡把头埋在翅膀底下', 'cock', 8, { cx: 200, cy: 164, z: 1.4 }],
  ['桌边静静的', 'windowLate', 8, { cx: 200, cy: 140, z: 1.05 }],
]);

const sets = (K) => {
  const { g } = K, CASTJ = { ...GOSPEL_FOLK, judas: { ...GOSPEL_FOLK.judas, top: '#8c4550', cloth: '#8c4550', shade: '#6a333d' } /* 约翰福音里犹大穿酒红，和穿绿的约翰分开 */ }, S = bibleStage(K, CASTJ), X = gospelStage(S, K), A = X.A, { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, oil } = S, { mix } = X;
  const wrapN = (n, m) => ((n % m) + m) % m, RIM = { rim: 0.45, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6;
  const SEAT = [['bartholomew', 14], ['thaddaeus', 46], ['andrew', 82], ['peter', 122], ['john', 164], ['judas', 284], ['thomas', 313], ['james', 340], ['simonz', 367], ['levi', 394]], ENDS = [['jamesalph', -22, 1], ['philipg', 428, -1]] /* 连犹大一共十二个 */;
  const room = (v, now, t = 0) => X.supper(v, now, { lit: 1, table: t });
  const stool = (x, y, h = 24) => { box(x - 17, y - h, 32, 6, '#9a6d47', 2); for (const u of [-13, 8]) box(x + u, y - h + 5, 5, h - 5, '#6b4530'); };
  const folded = (x, y) => { poly([[x - 20, y], [x - 17, y - 11], [x + 17, y - 12], [x + 21, y]], '#c9a06a'); limb([[x - 18, y - 5], [x + 19, y - 6]], '#a57f4c', 1.8); limb([[x + 6, y - 11], [x + 8, y - 1]], '#f0dcae', 2.4); };
  /** 毛巾：从 (x, y) 垂下来 */
  const cloth = (x, y, w, h, now) => { const q = Math.sin(now * 1.6 + x) * 1.6, n = 4, b = w * 0.78, bot = (i) => [x - b + (i / n) * b * 2 + q, y + h + (i % 2 ? 0.9 : -0.9)]; poly([[x - w * 0.34, y], [x + w * 0.34, y], [x + w * 0.52, y + h * 0.4], ...Array.from({ length: n + 1 }, (_, i) => bot(n - i)), [x - w * 0.52, y + h * 0.4]], '#f7f0de'); for (let i = 1; i < n; i++) limb([[x + (i - n / 2) * w * 0.14, y + 2], bot(i)], '#ddd0b4', 1.1); limb(Array.from({ length: n + 1 }, (_, i) => { const [u, m] = bot(i); return [x + (u - x) * 0.94, m - 3.4]; }), '#4f7ab0', 1.3); oval(x, y, w * 0.36, 2.4, '#fffaf0'); };
  const bowl = (x, y, k, now, mud = 0) => put(x, y, k, () => { poly([[-26, -13], [26, -13], [17, 0], [-17, 0]], '#b8743f'); limb([[-22, -8], [22, -8]], '#e0a868', 1.4); oval(0, -13, 26, 5, '#8a4f2a'); oval(0, -12.6, 22.5, 3.7, mix('#7fb0bd', '#8f7a5c', mud)); limb([[-10 + Math.sin(now) * 3, -13], [4 + Math.sin(now) * 3, -13]], 'rgba(255,255,255,.7)', 1.1); });

  function table({ now, p }) {
    const v = cam(p, now), st = p.stir, up = cl(p.up), rs = cl(p.rise), m = p.mors;
    X.supper(v, now, { lit: 1, guests: () => {
      const LX = 206, h = lerp(LIGHT.sit + 6, 104, rs); if (rs > 0.3) fade((rs - 0.3) * 2, () => folded(LX + 34, 234));
      X.jesus(LX, 240, now, { h, bright: lerp(1, 0.88, p.sad), lean: 0.12 * p.sad + 0.06, to: m > 1.05 && m < 2.6 ? [lerp(220, 262, cl(m - 1)), lerp(218, 202, cl(m - 1))] : null, grip: cl((2.9 - m) * 2) });
      for (const [i, [w, x]] of SEAT.entries()) { if (w === 'judas' && p.gone > 0.5) { box(x - 15, 184, 30, 40, '#a3473f', 9); limb([[x - 10, 189], [x + 10, 189]], '#e8c07a', 1.6); continue; }
        const base = x < LX ? 1 : -1, look = st > 0.4 ? (Math.sin(now * 0.9 + i * 2.3) > 0 ? 1 : -1) : base, f = w === 'peter' ? 1 : w === 'john' ? (p.nodp > 0.4 ? -1 : 1) : w === 'judas' ? -1 : look, t = Math.sin(now * 1.6 + i);
        if (w === 'peter' && up > 0.02) { person('peter', x, 240, { face: 1, sit: 1 - up, seat: 12, lean: 0.12 * up, breath: Math.sin(now * 3) * 1, h1: up > 0.6 ? [22, -66 + Math.sin(now * 2.4) * 2] : [30, -40], h2: up > 0.6 ? [15, -60] : undefined, ...RIM }); continue; }
        person(w, x, SUPPER.seat, { sit: 1, seat: 12, face: f, breath: br(now, i), ...RIM, rim: Math.max(0.12, 0.6 - Math.abs(x - LX) / 260), lean: w === 'john' ? 0.62 * p.near : 0.03, nod: w === 'peter' ? (p.watch > 0.5 ? 0.02 : p.nodp > 0.3 ? 0.2 + 0.14 * Math.sin(now * 4) : 0) : w === 'judas' ? 0.16 : 0.05 * (i % 3), h1: w === 'judas' ? (m > 2.4 ? [24, -38] : m > 1.6 ? [22, -30] : [17, -24]) : st > 0.4 && i % 2 ? [20, -44 + t] : i % 3 === 0 ? [20, -30 + t] : [18, -24] }); }
      if (m > 1.05 && !(p.gone > 0.5)) { const q = cl(m - 1), x = lerp(220, m > 2.4 ? 266 : 262, q), y = lerp(218, m > 2.4 ? 198 : 202, q); glow(x, y, 16, 0.6); oval(x, y, 5, 3.6, '#d9a35c'); limb([[x - 3, y + 1.6], [x + 3, y + 1.6]], '#8a3f3a', 1.8); }
    } });
    if (p.gone > 0.5) lens(v, 1, () => { const cx = 283, cy = 232; limb([[cx, cy], [cx, cy - 7]], '#b8743f', 2.6); oval(cx, cy, 6, 1.8, '#b8743f'); poly([[cx - 7, cy - 16], [cx + 7, cy - 16], [cx + 4, cy - 7], [cx - 4, cy - 7]], '#c98a4a'); oval(cx, cy - 16, 7, 2.2, '#6d2f38'); }); // 犹大留下的杯子
    lens(v, 1, () => { for (const [w, x, f] of ENDS) { person(w, x, 250, { sit: 1, seat: 14, face: f, breath: br(now, x), h1: [22, -26] }); } });
  }
  const ROW = [['bartholomew', 40], ['thomas', 130], ['levi', 220], ['judas', 310]];
  /** 一排坐着的人，光和水盆从一个走到下一个 */
  function wash({ now, p }) {
    const v = cam(p, now); room(v, now); lens(v, 1, () => { const X0 = 40 + p.at * 90, bx = X0 + 31, d = p.down;
      if (p.a > 0.5) { folded(-20, 240); }
      ROW.forEach(([w, x], i) => { stool(x - 6, 246, 25); person(w, x, 246, { sit: 1, seat: 27, breath: br(now, i), nod: Math.max(0.28 * d, Math.abs(p.at - i) < 0.6 && p.a > 0.5 ? 0.24 : 0.04), ...RIM, rim: 0.4 * p.a, h1: [17, -38], h2: d > 0.5 ? [15, -36] : undefined }); });
      if (p.a > 0.02) { const pr = p.pour, q = Math.sin(now * 2.4) * 4 * (1 - pr); X.jesus(X0 + 66, 256, now, { h: lerp(70, 88, pr), lean: lerp(-0.4, -0.14, pr), to: pr > 0.1 ? [bx + 12, 200] : [bx + 6 + q, 242], a: p.a });
        if (pr > 0.05) { put(bx + 12, 212, 0.95, () => S.jar(0, 14, 0.9, '#a85c34'), -1.9 * pr); limb([[bx - 3, 209], [bx - 4, 244]], `rgba(186,224,236,${0.9 * pr})`, 3.4); for (let n = 0; n < 6; n++) { const u = wrapN(now * 1.6 + n / 6, 1); oval(bx - 4 + (n - 2.5) * 3.4 * u * 2, 244 - Math.sin(u * Math.PI) * 9, 1.4, 1.4, `rgba(206,236,246,${1 - u})`); } }
        bowl(bx, 260, 0.95, now, p.mud); if (p.dry > 0.05) fade(p.dry, () => cloth(bx + 8 + q, 232, 20, 17, now)); else if (pr < 0.3) cloth(X0 + 60, 222, 12, 20, now); } else { bowl(388, 262, 0.95, now, 1); cloth(394, 246, 16, 15, now); } });
  }
  function peter({ now, p }) {
    const v = cam(p, now); room(v, now); lens(v, 1, () => { const pl = cl(p.pull), x = 262 + 22 * pl, w = p.wash;
      for (const [q, u] of [['andrew', 352], ['john', 400]]) { stool(u + 6, 240, 25); person(q, u, 240, { face: -1, sit: 1, seat: 27, breath: br(now, u), nod: 0.05, ...RIM, rim: 0.2 }); } for (const [q, u] of [['james', 60], ['thaddaeus', 14]]) { stool(u - 6, 240, 25); person(q, u, 240, { sit: 1, seat: 27, breath: br(now, u), nod: 0.1, ...RIM, rim: 0.3 }); }
      X.jesus(172, 258, now, { h: lerp(80, 70, w), lean: 0.3, to: [220 + Math.sin(now * 2.2) * 4 * w, 240], grip: lerp(0.55, 1, Math.max(w, 1 - pl)) }); stool(x + 6, 248, 25);
      const no = p.no, al = p.all; person('peter', x, 248, { face: -1, sit: 1, seat: 27, lean: -0.16 * pl * (1 - al) + 0.24 * al, nod: 0.1 * w - 0.05 * no, breath: Math.sin(now * 2.4), ...RIM, h1: al > 0.2 ? [lerp(18, 40, al), lerp(-38, -52, al)] : no > 0.2 ? [lerp(18, 34, no), lerp(-38, -64, no) + Math.sin(now * 5) * 2] : [17, -39], h2: al > 0.2 ? [lerp(14, 38, al), lerp(-36, -42, al)] : no > 0.2 ? [26, -54] : undefined });
      bowl(230, 262, 1.05, now, 0.7); if (w > 0.3) for (let n = 0; n < 4; n++) { const u = wrapN(now * 0.9 + n / 4, 1); oval(224 + n * 5, lerp(236, 247, u), 1.3, 2, `rgba(206,236,246,${1 - u})`); } cloth(160, 226, 12, 21, now); });
  }
  /** 两只脚，侧面，近看；dust 脚上的土，walk 在走 */
  function feet({ now, p }) {
    const v = cam(p, now), d = p.dust, sk = mix('#a56b45', '#c0a077', d * 0.8), dk = mix('#8a5638', '#a88a62', d * 0.8), w = p.walk; S.wash(['#4a3434', '#6d4c42', '#7d5748'], -100, 200);
    lens(v, 1, () => { for (let n = 0; n < 30; n++) box(-700 + n * 52, 20 + RN[n] * 140, 24, 3, 'rgba(40,20,24,.2)', 1); box(-1600, 206, 3600, 900, '#9a6a48'); limb([[-1600, 206], [1900, 206]], '#c08a62', 3); for (let n = -14; n < 22; n++) limb([[n * 110, 209], [(n * 110 - 200) * 1.6 + 200, 340]], 'rgba(60,34,34,.2)', 2); glow(330, 160, 260, 0.35);
      if (d < 0.5) { poly([[-60, 224], [420, 224], [480, 290], [-120, 290]], '#a3473f'); limb([[-66, 231], [426, 231]], '#e8c07a', 3); }
      const foot = (x, y, c, dc, lift) => put(x, y - lift, 1, () => { limb([[-24, -120], [-20, -60], [-16, -22]], c, 34); g.beginPath(); g.moveTo(-36, -30); g.quadraticCurveTo(-46, -4, -32, 0); g.lineTo(66, 0); g.quadraticCurveTo(80, -2, 74, -14); g.quadraticCurveTo(40, -26, 6, -44); g.closePath(); g.fillStyle = c; g.fill(); for (let n = 0; n < 4; n++) limb([[60 + n * 4, -12 + n * 1.6], [66 + n * 4, -10 + n * 1.8]], dc, 1.8); oval(74, -7, 8, 6.4, c); oval(78, -9, 3, 2.2, '#e6c3a0'); oval(-20, -32, 5, 6, dc); if (d > 0.1) { poly([[-38, -12], [-10, -16], [30, -10], [78, -8], [74, 0], [-32, 0]], `rgba(214,186,140,${0.5 * d})`); for (let n = 0; n < 9; n++) limb([[-20 + n * 10, -5 - RN[n] * 16 * (1 - n / 11)], [-10 + n * 10, -4 - RN[n] * 16 * (1 - n / 11)]], `rgba(230,206,164,${0.6 * d})`, 2.2); } else limb([[2, -34], [28, -24], [52, -16]], 'rgba(255,236,206,.28)', 3); });
      const t = now * 3, a = w * Math.sin(t) * 26, u1 = w * Math.max(0, Math.cos(t)) * 16, u2 = w * Math.max(0, -Math.cos(t)) * 16; foot(248 - a, 240, dk, mix(dk, '#5a3a2a', 0.4), u2); foot(168 + a, 256, sk, dk, u1);
      if (w > 0.5) for (let n = 0; n < 12; n++) { const u = wrapN(now * 0.5 + RN[n], 1); oval(120 + RN[n + 20] * 190, 256 - u * 26, 3 + u * 6, 2 + u * 3, `rgba(214,184,140,${0.35 * (1 - u)})`); }
      const q = Math.sin(now * 1.5) * 3 + a * 0.4; poly([[70, -200], [330, -200], [306 + q, 150], [96 + q, 158]], '#4f7fa0'); poly([[210, -200], [330, -200], [306 + q, 150], [226 + q, 153]], '#3a617d'); limb([[96 + q, 157], [306 + q, 149]], d > 0.5 ? '#cbb185' : '#e8cf9a', 6); });
  }
  /** 从街对面看楼上那扇亮着的窗；gone 犹大已经走了 */
  function outside({ now, p }) {
    const v = cam(p, now); A.skyline(v, now, 'night', 0.35, 60);
    lens(v, 1, () => { box(20, 62, 360, 900, '#444a76'); box(290, 62, 90, 900, '#383e68'); box(10, 52, 380, 14, '#5a608c', 2); for (let r = 0; r < 12; r++) for (let n = 0; n < 8; n++) if (RN[r * 8 + n] > 0.6) box(28 + n * 44 + (r % 2) * 14, 74 + r * 19, 34, 13, 'rgba(20,20,54,.2)', 3);
      glow(200, 150, 170, 0.6, '255,196,110'); box(112, 98, 176, 100, '#6b5a78', 3); g.save(); g.beginPath(); g.rect(120, 106, 160, 84); g.clip(); box(110, 96, 190, 110, '#a8683f'); glow(200, 146, 110, 0.5, '255,214,130');
      X.jesus(200, 206, now, { h: LIGHT.sit }); for (const [w, x, f] of [['peter', 136, 1], ['john', 168, 1], ['judas', 236, -1], ['thomas', 266, -1]]) { if (w === 'judas' && p.gone) continue; person(w, x, 214, { face: f, sit: 1, seat: 12, breath: br(now, x), ...RIM }); } g.restore();
      limb([[120, 191], [280, 191]], '#8a7898', 5); });
  }
  const out = {
    feet, feetLate: feet, table, tableJ: table, tableNear: table, window: outside, windowGone: outside, windowLate: outside, tableEve: table, tableAsk: table, tableBread: table, tableGone: table, tableUp: table, wash, washOn: wash, washLast: wash, clean: wash, peter, peterNo: peter,
    enter({ now, p }) { const v = cam(p, now), k = p.go; X.supper(v, now, { lit: 1, guests: () => { for (const [w, x] of [['bartholomew', 46], ['andrew', 90], ['john', 150]]) person(w, x, SUPPER.seat, { sit: 1, seat: 12, breath: br(now, x) }); X.jesus(206, 240, now, { h: LIGHT.sit }); } }); lens(v, 1, () => { X.go('thomas', 372, 150, k * 1.25, 262, now); X.go('peter', 452, 262, k, 266, now, { nod: k > 0.55 ? 0.24 : 0.05 }); X.go('judas', 520, 356, k, 260, now); bowl(300, 280, 1.1, now); X.towel(346, 280, 1.05); }); },
    each({ now, p }) { const v = cam(p, now); room(v, now); lens(v, 1, () => { const q = Math.sin(now * 2.2) * 4; for (const [a, b, x, f] of [['levi', 'peter', 96, 1], ['simonz', 'andrew', 316, -1]]) { stool(x - 6 * f, 246, 25); person(a, x, 246, { face: f, sit: 1, seat: 27, nod: 0.14, breath: br(now, x), h1: [17, -38] }); person(b, x + f * 82, 256, { face: -f, sit: 1, seat: 20, legs: 'cross', lean: 0.5, nod: 0.2, h1: [40 + q, -14], h2: [34 + q, -12], breath: br(now, x + 2) }); bowl(x + f * 31, 260, 0.95, now, 0.4); cloth(x + f * 40 - q * 0.5, 232, 16, 14, now); } oil(206, 262, 1.2, now, 1); }); },
    loaf({ now, p }) { const v = cam(p, now); S.wash(['#6b4030', '#8a5a3e', '#9a6a48'], -100, 260); lens(v, 1, () => { box(-1600, -900, 3600, 2200, '#8f603f'); for (let n = -10; n < 16; n++) limb([[-1600, n * 44], [1900, n * 44 + 6]], 'rgba(60,30,26,.18)', 2); poly([[-40, 40], [440, 40], [500, 330], [-100, 330]], '#efe4cc'); limb([[-46, 54], [446, 54]], '#5f7fa8', 4); glow(200, 150, 260, 0.4); oval(200, 176, 92, 58, 'rgba(90,60,40,.3)'); oval(200, 168, 90, 56, '#b97d3e'); oval(198, 162, 82, 48, '#d9a35c'); for (const u of [-34, 0, 34]) limb([[186 + u, 134], [206 + u, 190]], '#a86c32', 4);
      const k = p.in, pull = Math.sin(now * 1.1) * 5; for (const [x0, y0, x1, y1, w, n] of [[-80, 80, 118, 140, 'peter', 0], [60, -90, 160, 116, 'john', 1], [350, -80, 246, 118, 'james', 2], [500, 90, 284, 148, 'judas', 3], [470, 330, 262, 204, 'thomas', 4], [-60, 330, 138, 206, 'andrew', 5]]) { const c = CASTJ[w] ?? FOLK[w], t = lerp(0.35, 1, k), ex = lerp(x0, x1, t) + (x0 - x1) * 0.0006 * pull * n, ey = lerp(y0, y1, t) + pull * (n % 2 ? 0.4 : -0.4), hx = lerp(x0, ex, 0.62), hy = lerp(y0, ey, 0.62); limb([[x0, y0], [hx, hy]], c.cloth, 40); limb([[hx, hy], [ex, ey]], c.skin, 21); limb([[lerp(x0, ex, 0.64), lerp(y0, ey, 0.64)], [lerp(x0, ex, 0.68), lerp(y0, ey, 0.68)]], c.edge, 42); const a = Math.atan2(ey - y0, ex - x0); for (const f of [-0.5, -0.1, 0.3, 0.8]) limb([[ex, ey], [ex + Math.cos(a + f) * 17, ey + Math.sin(a + f) * 17]], c.skin, 8); oval(ex, ey, 13, 12, c.skin); } }); },
    dish({ now, p }) { const v = cam(p, now); S.wash(['#4a2f34', '#6d4640', '#8a5a48'], -100, 200); lens(v, 1, () => { box(-1600, 176, 3600, 900, '#a5764a'); limb([[-1600, 177], [1900, 177]], '#d0a066', 3); for (let n = 0; n < 16; n++) limb([[-500 + n * 90, 190 + RN[n] * 90], [-440 + n * 90, 191 + RN[n] * 90]], 'rgba(90,50,34,.3)', 2); poly([[10, 184], [330, 184], [372, 300], [-40, 300]], '#efe4cc'); limb([[4, 192], [336, 192]], '#5f7fa8', 3); oil(340, 210, 2.2, now, 1); oval(206, 236, 74, 19, 'rgba(80,50,40,.3)'); oval(206, 228, 72, 18, '#b8743f'); oval(206, 225, 60, 12.6, '#8a4f2a'); oval(206, 226, 54, 10.4, '#6d2f38'); for (let n = 0; n < 5; n++) oval(172 + n * 17, 226 + (n % 2) * 3, 4, 1.8, '#8fa05a');
      const q = p.dip * (0.75 + 0.25 * Math.sin(now * 1.6)), y = lerp(150, 214, q); X.jesus(96, 330, now, { h: 270, lean: 0.1, to: [206, y - 10], bright: 1 }); for (const f of [1, 1.6]) limb([[206 - 20 * f, 226], [206 + 20 * f, 226]], `rgba(240,190,170,${0.4 * q})`, 1.4); poly([[188, y - 12], [206, y - 20], [226, y - 12], [220, y + 8], [204, y + 13], [190, y + 5]], '#d9a35c'); poly([[190, y + 1], [221, y + 3], [218, y + 9], [204, y + 13], [191, y + 6]], '#8a3f3a'); for (const [u, m] of [[198, -10], [212, -8], [206, -2]]) oval(u, y + m, 2.4, 1.6, '#f0d29a'); }); },
    exit({ now, p }) { const v = cam(p, now), o = cl(p.open), D = 250; S.wash(['#0a0c22', '#10142e', '#1a1f40'], -100, 220); lens(v, 0.3, () => { S.stars(0.5, now); for (let n = 0; n < 9; n++) A.block(60 + n * 44, 214, 40, 22 + RN[n] * 24, { time: 'night', seed: n }); }); lens(v, 1, () => {
      box(D - 44, 214, 88, 50, '#262a4a'); for (let n = 0; n < 3; n++) box(D - 40 + n * 10, 224 + n * 8, 90, 8, ['#343a5e', '#2a3050', '#20264a'][n]);
      g.beginPath(); g.rect(-1600, -900, 3600, 1140); g.moveTo(D - 40, 240); g.lineTo(D - 40, 104); g.lineTo(D + 40, 104); g.lineTo(D + 40, 240); g.closePath(); g.fillStyle = '#9a7058'; g.fill('evenodd'); box(-1600, 196, D - 46 + 1600, 40, '#7d5240'); box(D + 46, 196, 1600, 40, '#7d5240'); for (let n = 0; n < 36; n++) { const x = -700 + n * 48; if (x < D - 70 || x > D + 48) box(x, 24 + RN[n + 8] * 150, 16, 2.6, 'rgba(60,34,40,.2)', 1); } box(-1600, -30, 3600, 40, '#6b4538'); for (const [a, b, w, h] of [[-50, 96, 100, 10], [-50, 100, 10, 140], [40, 100, 10, 140]]) box(D + a, b, w, h, '#6b4530');
      const w = lerp(80, 14, o); poly([[D - 40, 106], [D - 40 + w, 106 - 6 * o], [D - 40 + w, 240 + 12 * o], [D - 40, 240]], '#7d5538'); for (let n = 1; n < 4; n++) limb([[D - 40 + (w * n) / 4, 108], [D - 40 + (w * n) / 4, 238]], '#5a3a28', 2); oval(D - 40 + w * 0.86, 176, 3, 3, '#d9b060');
      box(-1600, 238, 3600, 900, '#8a5f45'); limb([[-1600, 239], [1900, 239]], '#a87a58', 2.4); glow(-60, 170, 300, 0.6); if (o > 0.05) poly([[D - 38, 240], [D + 38, 240], [D + 8, 320], [D - 110, 320]], `rgba(12,14,40,${0.45 * o})`);
      person('judas', lerp(166, 196, o), 254, { h1: o > 0.1 ? [26, -58] : [24, -56], h2: [18, -40], nod: 0.12, breath: br(now), rim: 0.35, rimC: '255,196,120' }); oval(lerp(166, 196, o) + 19, 213, 6, 4.2, '#d9a35c'); }); },
    dark({ now, p }) { const v = cam(p, now), k = p.go; A.street(v, now, { time: 'night', lit: 0.9 }); X.dim(0.34, '4,4,18'); lens(v, 1, () => { const x = lerp(262, 118, k), mv = k > 0.02 && k < 0.98; glow(346, 100, 130, 0.5, '255,190,110'); poly([[318, 214], [374, 214], [330, 300], [210, 300]], `rgba(255,196,110,${0.16 * (1 - k * 0.6)})`); person('judas', x, 254, { face: -1, step: mv ? now * 5 : null, nod: 0.2, h1: [18, -50], breath: br(now), rim: 0.3 * (1 - k), rimC: '255,196,120' }); }); },
    towel({ now, p }) { const v = cam(p, now); S.wash(['#4a3434', '#6d4c42', '#7d5748'], -100, 200); lens(v, 1, () => { for (let n = 0; n < 30; n++) box(-700 + n * 52, 20 + RN[n] * 130, 24, 3, 'rgba(40,20,24,.2)', 1); box(-1600, 200, 3600, 900, '#9a6a48'); limb([[-1600, 200], [1900, 200]], '#c08a62', 3); for (let n = -14; n < 22; n++) limb([[n * 110, 203], [(n * 110 - 200) * 1.6 + 200, 340]], 'rgba(60,34,34,.2)', 2); glow(60, 130, 280, 0.6); oval(200, 252, 130, 15, 'rgba(40,20,24,.3)'); bowl(196, 250, 3.9, now, 1);
      poly([[214, 196], [282, 192], [290, 204], [286, 246], [256, 250], [226, 244], [216, 210]], '#f4ecd9'); poly([[262, 194], [282, 192], [290, 204], [286, 246], [264, 249]], '#d9ceb4'); limb([[220, 232], [256, 239], [287, 234]], '#4f7ab0', 4); limb([[238, 200], [240, 238]], '#d6cab0', 2.4); for (let n = 0; n < 3; n++) { const u = wrapN(now * 0.55 + n / 3, 1); oval(232 + n * 22, lerp(248, 268, u * u), 2.2, 3.6, `rgba(190,226,238,${1 - u * 0.7})`); } oval(256, 270, 30, 4, 'rgba(150,190,206,.4)'); }); },
    love({ now, p }) { const v = cam(p, now); X.town(v, now, { time: 'day', open: 0.4, crowd: 6 }); lens(v, 1, () => { const Y = TOWN.floor + 4; person('elder', 122, Y, { step: now * 2.4, lean: 0.16, h1: [20, -50], h2: [-18, -56] }); person('john', 94, Y + 3, { step: now * 2.4 + 1, h1: [24, -56], h2: [18, -64] }); person('widowp', 266, Y, { face: -1, h1: [22, -50], breath: br(now) }); person('peter', 222, Y + 4, { h1: [22, -52], h2: [16, -46], breath: br(now, 2) }); A.loaf(245, Y - 48, 0.8); person('child', 288, Y + 6, { k: 0.62, face: -1, h1: [18, -66], breath: br(now, 1) }); person('woman2', 332, Y - 2, { face: -1, breath: br(now, 4), h1: [13, -58] }); person('man2', 362, Y, { face: -1, breath: br(now, 5) }); }); },
    cock({ now, p }) { const v = cam(p, now); A.skyline(v, now, 'night', 0.25, 60); lens(v, 1, () => { box(-1600, 210, 3600, 1000, '#3a3f66'); box(-1600, 202, 3600, 12, '#565c86'); for (let r = 0; r < 5; r++) for (let n = -14; n < 24; n++) box(n * 46 + (r % 2) * 23, 220 + r * 19, 42, 15, RN[(n + 20) * 3 + r] > 0.5 ? '#40466e' : '#343960', 3); const b = Math.sin(now * 1.1) * 0.8;
      put(206, 202, 1.7, () => { for (const u of [-3, 4]) limb([[u, -7], [u, 0], [u + 4, 0]], '#a8803f', 2); for (const [u, w, c] of [[-26, -30, '#2f5f5a'], [-29, -21, '#3f7f6a'], [-26, -13, '#2a4a50']]) { g.beginPath(); g.moveTo(-8, -17); g.quadraticCurveTo(-18, w - 7, u, w); g.quadraticCurveTo(-16, w + 6, -7, -9); g.fillStyle = c; g.fill(); } oval(0, -14 - b * 0.4, 15, 11 + b * 0.4, '#8f452a'); oval(8, -19 - b * 0.6, 9, 8, '#b8743a'); oval(0, -15 - b * 0.5, 10.5, 7, '#6a3020', -0.2); for (let n = 0; n < 3; n++) limb([[-6 + n * 5, -12], [-9 + n * 5, -9]], '#8f452a', 1.6); for (const u of [3, 6.4, 9.6]) oval(u, -26.4 - b * 0.6 + Math.abs(u - 6.4) * 0.35, 2.1, 2.8, '#c8362f'); }); }); },
  };
  return out;
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
