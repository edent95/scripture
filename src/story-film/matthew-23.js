// 《马太福音》第 23 章，「讲成故事」：还是那个替老师记话的学生，听耶稣说他的老师们，也听出了自己。宽了两指的小盒、门口的长队、杯子里面、刷白的坟、翅膀底下。耶稣只画光。p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { mix } from './exodus-stage.js';
import { BOAT, GOSPEL_FOLK, HILL, HOUSE, JORDAN, LIGHT, PRAE, TOWN, gospelStage } from './gospel-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = { ...(seen[set] ?? BASE[set]), ...from }, p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);
const frac = (x) => ((x % 1) + 1) % 1;
const C0 = { cx: 200, cy: 150, z: 1 };
const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const { START, BEATS: ROWS } = visits({
  yard: { ...C0, coin: 1, wr: 0, hide: 0, wx: 214, turn: 0, up: 0, gone: 0, sun: 0, laugh: 0 }, load: { ...C0, x: 70 }, greet: { ...C0, x: 60, bow: 0 }, queue: { ...C0, bar: 0 }, sale: { ...C0, deal: 0 }, gold: C0, mint: { ...C0, n: 0, wid: 0 }, bowl: { ...C0, u: 0 },
  cup: { ...C0, tip: 0, wash: 0 }, white: { ...C0, x: 120, in: 0 }, carve: C0, chase: { ...C0, x: 100 }, hen: { ...C0, hawk: 0, in: 0 }, roofs: C0, ride: { ...C0, x: 90 }, late: { ...C0, call: 0, wr: 0 }, sheet: { ...C0, u: 0 },
}, [
  ['手里还握着那个银币', 'yard', 7, { cx: 130, cy: 166, z: 1.7 }],
  ['耶稣对众人和门徒说', 'yard', 8, { cx: 200, cy: 150, z: 1 }],
  ['学生把纸摊开', 'yard', 6, { coin: 0, wr: 1, cx: 134, cy: 190, z: 2.6 }],
  ['有个人背着一大捆东西上坡', 'load', 8, { x: 210, cx: 200, cy: 164, z: 1.3 }],
  ['他手臂上的那个，是上个月新做的', 'yard', 7, { wr: 0, hide: 1, cx: 126, cy: 196, z: 3 }],
  ['昨天有个卖菜的，也这样叫了学生一声', 'greet', 8, { x: 190, bow: 1, cx: 200, cy: 168, z: 1.45 }],
  ['你们都是弟兄', 'yard', 6, { hide: 0, cx: 262, cy: 156, z: 1.6 }],
  ['学生旁边站着一个挑水的', 'yard', 8, { wx: 164, cx: 146, cy: 176, z: 2.1 }],
  ['这一句，学生写得很慢', 'yard', 7, { wr: 1, cx: 140, cy: 182, z: 2.7 }],
  ['然后，耶稣转向他们', 'yard', 8, { wr: 0, turn: 1, cx: 150, cy: 156, z: 1.12 }],
  ['一扇门前面排着很长的队', 'queue', 9, { bar: 1, cx: 200, cy: 160, z: 1.2 }],
  ['市场上，一个卖牛的指着圣殿起了誓', 'sale', 9, { deal: 1, cx: 200, cy: 166, z: 1.35 }],
  ['学生抬头看看圣殿', 'gold', 8, { cx: 200, cy: 140, z: 1.05 }],
  ['把薄荷叶子摊在桌上', 'mint', 8, { n: 0.7, cx: 176, cy: 188, z: 2.1 }],
  ['门口站着一个寡妇', 'mint', 7, { n: 1, wid: 1, cx: 220, cy: 158, z: 1.2 }],
  ['碗里伸出一个骆驼头', 'bowl', 9, { u: 1, cx: 200, cy: 156, z: 1.5 }],
  ['一只杯子，外面擦得照得见人影', 'cup', 9, { tip: 1, cx: 200, cy: 150, z: 1.3 }],
  ['先把杯子和盘子的里面洗干净', 'cup', 7, { wash: 1, cx: 200, cy: 160, z: 1.1 }],
  ['城外的山坡上有一排坟', 'white', 9, { in: 1, cx: 230, cy: 160, z: 1.15 }],
  ['学生早上就是从那里走过来的', 'white', 7, { in: 0, x: 176, cx: 170, cy: 170, z: 1.7 }],
  ['修得最好的，是先知的坟', 'carve', 9, { cx: 200, cy: 164, z: 1.3 }],
  ['有的「从这城追赶到那城」', 'yard', 6, { wr: 1, cx: 270, cy: 156, z: 1.7 }, { wr: 1, coin: 0, hide: 0, wx: 164 }],
  ['一个人在前面跑，后面有几支火把', 'chase', 8, { x: 300, cx: 200, cy: 156, z: 1.1 }],
  ['约翰在河边也这样喊过', 'yard', 6, { cx: 60, cy: 160, z: 1.6 }],
  ['这一代人。学生的笔', 'yard', 6, { wr: 0, cx: 130, cy: 172, z: 2.5 }],
  ['耶稣不看他们了', 'roofs', 8, { cx: 200, cy: 150, z: 1.1 }],
  ['老鹰的影子从院子里滑过去', 'hen', 10, { hawk: 1, in: 1, cx: 200, cy: 176, z: 1.5 }],
  ['我多少次想要聚集你的儿女', 'hen', 7, { cx: 200, cy: 190, z: 2.2 }],
  ['你们的家要被撇下', 'roofs', 6, { cx: 230, cy: 136, z: 1.6 }],
  ['几天以前他骑着驴进城', 'ride', 8, { x: 230, cx: 200, cy: 160, z: 1.2 }],
  ['耶稣转身往外走', 'yard', 8, { gone: 1, cx: 220, cy: 150, z: 1.05 }, { sun: 1, turn: 0 }],
  ['从头到尾都是「你们」', 'sheet', 7, { cx: 200, cy: 156, z: 1.2 }],
  ['老师在柱子那边叫他', 'late', 9, { call: 1, wr: 1, cx: 170, cy: 156, z: 1.3 }],
]);
export const BEATS = ROWS;

const MORE = { stu: robe(FOLK.john, '#4f8f8a', '#3a6d69', { hair: '#241a1a', sash: '#e9dcc0', edge: '#e8cf9a' }), stukid: robe(FOLK.child, '#4f8f8a', '#3a6d69'), rabbi: robe(FOLK.elder, '#5a4a6f', '#433654', { wrap: '#f1ead8', band: '#433654' }), rab2: robe(FOLK.pharisee, '#3f4f6f', '#2e3b55'), rab3: robe(FOLK.pharisee, '#6a5240', '#503d2f', { band: '#503d2f', beard: '#cfc6b4', hair: '#cfc6b4' }), water: robe(FOLK.man2, '#a8784a', '#835a34', { wrap: undefined, hair: '#2a1f1c', beard: '#2a1f1c', gown: 0 }), buyer: robe(FOLK.man, '#7f8f5a', '#626f42', { gown: 0 }), ox: robe(FOLK.captain, '#b0563f', '#8a3f2d', { turban: '#e0c07a' }), greens: robe(FOLK.elder, '#8a9a55', '#6a7840'), mason: robe(FOLK.man2, '#8a7a68', '#6b5e50', { gown: 0 }), runner: robe(FOLK.brother, '#d9c79a', '#b09d72') };
const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, put, lens, cam, sky, flat } = S, { tone, crowd, block, little, pillar, torch } = X.A, R = LIGHT.rim;
  const br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, low = { sit: 1, seat: 12, legs: 'cross' };
  const slate = (x, y, k = 1) => put(x, y, k, () => { box(-15, -11, 30, 22, '#7a5236', 2); box(-12, -8, 24, 16, '#efdfb6', 1); for (let n = 0; n < 4; n++) limb([[-9, -5 + n * 3.4], [7 - (n % 2) * 4, -5 + n * 3.4]], '#6b4a3a', 0.9); }, -0.15);
  const streets = (v, now, time = 'day', base = 214) => { sky(time, v, now, { sun: [80, 16, 15], hills: ['#a5a08c', '#94936a'], y: 176 }); lens(v, 0.6, () => { box(-1600, 198, 3600, 900, tone('#c9b084', time)); for (let n = -9; n < 16; n++) block(n * 74, base, 70, 62 + RN[n + 20] * 34, { time, seed: n + 20 }); }); };
  /** 圣殿的院子：左边老师们，中间学生，右边耶稣和门徒 */
  function yard({ now, p, B }) {
    const v = cam(p, now), wr = p.wr > 0.6 ? Math.sin(now * 9) * 2.2 : 0, go = p.gone, st = going(p, B, 'wx', now, 5); const T = p.sun > 0.5 ? 'dusk' : 'day'; X.court(v, now, { crowd: 18, time: T });
    lens(v, 1, () => { crowd(-190, -90, 240, 9, now, { k: 1.25, time: T, seed: 23, spread: 8, face: 1 }); crowd(430, 700, 240, 12, now, { k: 1.25, time: T, seed: 71, spread: 8, face: -1 }); pillar(-80, 250, 190, 30, '#e9dfcb', T); pillar(446, 250, 190, 30, '#e9dfcb', T);
      const d = 210 * go; X.jesus(272 + d, 246, now, { h: LIGHT.stand, lean: go > 0.02 && go < 0.98 ? 0.12 : -0.06 }); ['peter', 'john', 'levi'].forEach((w, i) => person(w, 326 + i * 36 + d * 1.05, 246, { face: go > 0.02 ? 1 : -1, step: go > 0.02 && go < 0.98 ? now * 6 + i : null, breath: br(now, i), rim: 0.55 - i * 0.12, rimC: R }));
      ['rabbi', 'rab2', 'rab3'].forEach((w, i) => person(w, 46 - i * 38, 252 + (i % 2) * 4, { face: 1, breath: br(now, i + 3), nod: 0.03, h1: p.turn > 0.5 && i === 0 ? [13, -78] : undefined, rim: 0.25 * p.turn, rimC: R }));
      person('water', p.wx, 256, { face: -1, step: st, breath: br(now, 7), nod: 0.04 }); limb([[p.wx - 30, 196], [p.wx + 30, 196]], '#8a5a34', 4); for (const u of [-28, 28]) { limb([[p.wx + u, 197], [p.wx + u, 214]], '#6b4a32', 1.4); S.jar(p.wx + u, 238, 0.62); }
      const h = p.hide; person('stu', 116, 262, { face: 1, breath: br(now, 9), nod: p.coin > 0.5 ? 0.26 : p.wr > 0.5 ? 0.24 : 0.04, h1: h > 0.3 ? [20, -52] : p.coin > 0.5 ? [23, -62] : [27 + wr, -62 + wr * 0.4], h2: h > 0.3 ? [27, -66] : [18, -54], rim: 0.35, rimC: R });
      if (p.coin > 0.5) { glow(140, 196, 18, 0.6, '255,250,230'); oval(140, 195, 4.4, 4.4, '#9aa0a6'); oval(140, 195, 3.4, 3.4, '#e2e6e8'); } else if (h > 0.3) { box(131, 193, 11, 10, '#2a2030', 1); limb([[128, 204], [146, 202]], '#2a2030', 2); } else { slate(140, 198); limb([[143 + wr, 198 + wr * 0.4], [150 + wr, 182 + wr * 0.4]], '#8a5a34', 2); } });
  }
  function load({ now, p, B }) {
    const v = cam(p, now), st = going(p, B, 'x', now, 4), y = (x) => 262 - (x - 60) * 0.12; X.road(v, now, { time: 'noon', sunX: 90 }); lens(v, 1, () => { poly([[-1500, 270], [0, 266], [400, 216], [1900, 190], [1900, 900], [-1500, 900]], '#cdb283'); const x = p.x, f = y(x); put(x - 17, f - 62, 1.05, () => { for (let n = 0; n < 7; n++) limb([[-24, 8 - n * 6], [24, 4 - n * 6]], n % 2 ? '#8a5f3a' : '#a8764a', 6.4); for (const u of [-12, 12]) limb([[u, 13], [u, -37]], '#5a3d2a', 2.6); }, -0.45); person('water', x, f, { face: 1, step: st, lean: 0.52, nod: 0.4, h1: [12, -34], h2: [8, -40], breath: br(now) }); ['rab2', 'rab3'].forEach((w, i) => person(w, 312 + i * 38, y(312 + i * 38), { face: -1, breath: br(now, i), h1: [10, -46], h2: [8, -43], nod: 0.04 })); });
  }
  function greet({ now, p, B }) {
    const v = cam(p, now), st = going(p, B, 'x', now); streets(v, now); lens(v, 1, () => { flat(230, '#cdb283'); person('greens', 292, 252, { face: -1, breath: br(now, 1), lean: 0.24 * p.bow, nod: 0.24 * p.bow, h1: [16, -56] }); box(244, 226, 78, 8, '#a87c50', 2); for (const x of [252, 312]) box(x, 233, 6, 24, '#6b4a32'); for (let n = 0; n < 9; n++) { const x = 252 + n * 8; oval(x, 222 - (n % 2) * 4, 6, 5, n % 3 ? '#6f9a48' : '#c8553f'); } person('stu', p.x, 260, { face: 1, step: st, breath: br(now), nod: -0.12 * p.bow, lean: -0.04 * p.bow }); });
  }
  function queue({ now, p }) {
    const v = cam(p, now), b = p.bar; streets(v, now, 'dusk'); lens(v, 1, () => { flat(236, tone('#cdb283', 'dusk')); box(276, 60, 190, 180, tone('#d9c49a', 'dusk')); box(268, 52, 206, 12, tone('#e6d6b2', 'dusk'), 1); glow(330, 180, 110, 0.7); g.beginPath(); g.moveTo(300, 240); g.lineTo(300, 142); g.quadraticCurveTo(330, 96, 360, 142); g.lineTo(360, 240); g.closePath(); g.fillStyle = '#ffd98a'; g.fill(); ['woman', 'man2', 'widowp', 'elder', 'farmer', 'woman2'].forEach((w, i) => person(w, 226 - i * 36, 250 + (i % 2) * 5, { face: 1, breath: br(now, i), nod: i === 0 ? 0.16 * b : -0.02, h1: i === 0 ? [20, -56] : undefined, rim: 0.4 - i * 0.05, rimC: '255,214,140' })); person('rab2', 318, 252, { face: -1, breath: br(now, 8), h1: [lerp(16, 38, b), lerp(-46, -66, b)], h2: [lerp(12, -36, b), lerp(-42, -66, b)] }); });
  }
  const ox = (x, y, now) => put(x, y, 1, () => { const c = '#a8744c', d = '#835738'; for (const [u, q] of [[-26, d], [18, d], [-18, c], [27, c]]) limb([[u, -26], [u, 0]], q, 7); limb([[-36, -44], [-46, -30], [-44, -14 + Math.sin(now * 2) * 3]], d, 3); oval(0, -38, 38, 17, c); oval(24, -42, 17, 15, c); limb([[39, -50], [32, -46]], d, 4); oval(48, -46, 12, 10, c); oval(57, -42, 7, 6, '#d9bfa0'); limb([[44, -54], [48, -65], [57, -68]], '#efe4cc', 4); oval(49, -49, 1.5, 1.5, '#2a1c1a'); });
  function sale({ now, p }) {
    const v = cam(p, now), k = p.deal, q = ramp(k, 0.5, 0.9); streets(v, now); lens(v, 0.4, () => X.A.holy(150, 186, 0.7, 'day')); lens(v, 1, () => { flat(230, '#cdb283'); ox(202, 262, now); person('ox', 288, 256, { face: -1, breath: br(now), h1: q < 0.5 ? [22, -100] : [32, -62], h2: q < 0.5 ? [12, -48] : [-26, -62], lean: -0.05 * q }); person('buyer', 108, 258, { face: 1, breath: br(now, 2) * (1 + q), h1: [q > 0.5 ? 34 + Math.sin(now * 14) * 1.2 : 24, q > 0.5 ? -78 : -54], h2: q > 0.5 ? [28, -66 + Math.sin(now * 14) * 1.2] : undefined, lean: 0.1 * q }); });
  }
  function gold({ now, p }) {
    const v = cam(p, now); X.court(v, now, { crowd: 10 }); lens(v, 1, () => { S.above(200, 200, 0.4, now); for (let n = 0; n < 9; n++) { const u = frac(now * 0.16 + n / 9); oval(130 + RN[n] * 140, 60 + u * 90, 1.6, 1.6, `rgba(255,240,180,${0.8 * Math.sin(u * 3.14)})`); } person('stu', 150, 268, { face: 1, nod: -0.32, breath: br(now), h1: [12, -48], h2: [16, -46], rim: 0.5, rimC: '255,224,150' }); });
  }
  /** 数薄荷叶：每十片挑出一片；寡妇在门口 */
  function mint({ now, p }) {
    const v = cam(p, now), N = Math.floor(80 * p.n), w = p.wid; X.house(v, now, { time: 'day', hole: 0, door: 1 }); lens(v, 1, () => { if (w > 0.02) person('widowp', lerp(-20, 88, w), HOUSE.floor + 6, { face: 1, step: w < 0.98 ? now * 5 : null, breath: br(now, 1), h1: w > 0.9 ? [24, -58] : undefined, h2: w > 0.9 ? [19, -56] : undefined, nod: 0.1 }); person('rab3', 236, 254, { face: -1, sit: 1, seat: 22, breath: br(now), nod: 0.36, h1: [38 + Math.sin(now * 5) * 4, -46 + Math.abs(Math.cos(now * 5)) * -4], h2: [26, -44] }); box(118, 214, 104, 7, '#a87c50', 2); for (const x of [126, 208]) box(x, 220, 7, 40, '#6b4a32'); for (let n = 0; n < N; n++) { const t = n % 10 === 9; if (t) put(128 + ((n / 10) | 0) * 4, 211, 1, () => oval(0, 0, 3, 1.7, '#e0c04a'), 0.4); else put(150 + (n % 16) * 4.2 + RN[n] * 2, 212 - ((n / 16) | 0) * 2.2, 1, () => oval(0, 0, 3.2, 1.7, n % 3 ? '#5f9a4a' : '#7fb45f'), RN[n + 20] * 2 - 1); } });
  }
  /** 滤了三遍的酒，碗里伸出骆驼头 */
  function bowl({ now, p }) {
    const v = cam(p, now), k = ramp(p.u, 0.4, 0.8), s = 1 - ramp(p.u, 0.3, 0.4); S.wash(['#8a5f4a', '#c08a5f']); lens(v, 1, () => { flat(226, '#6b4636'); person('rab2', 326, 262, { face: -1, breath: br(now), h1: [44, -52], h2: [36, -44], nod: 0.2 - 0.3 * k, lean: 0.06 - 0.16 * k }); box(-1600, 222, 3600, 60, '#8f6248'); box(-1600, 220, 3600, 6, '#a87856');
      if (k > 0) { g.save(); g.beginPath(); g.rect(60, -40, 240, 228); g.clip(); put(196, 192 + 96 * (1 - k), 1, () => { limb([[4, 20], [10, -34], [-8, -74]], '#c49a62', 24); oval(-16, -82, 20, 13, '#c49a62'); oval(-36, -75, 12, 9, '#d6b07a'); limb([[-46, -72], [-32, -70]], '#7a5236', 1.8); oval(-18, -88, 2.4, 2.4, '#2a1c1a'); limb([[-24, -92], [-13, -93]], '#7a5236', 2); limb([[-2, -92], [4, -100]], '#a87f4c', 6); oval(-44, -78, 1.5, 1.2, '#5a3a2a'); }, 0.05 * Math.sin(now * 2)); g.restore(); }
      poly([[140, 186], [252, 186], [236, 214], [214, 222], [178, 222], [156, 214]], '#b8663c'); poly([[196, 186], [252, 186], [236, 214], [214, 222], [196, 222]], '#96502d'); oval(196, 186, 56, 7, '#d98a5a'); if (k < 0.05) oval(196, 187, 50, 5, '#7a2438'); else { oval(196, 188, 50, 4.6, '#7a2438'); limb([[190, 190], [206, 190]], '#c49a62', 9); }
      if (s > 0.02) S.fade(s, () => { poly([[158, 128], [234, 128], [214, 152], [196, 160], [178, 152]], '#f1e8d2'); limb([[156, 128], [236, 128]], '#d3c5a4', 3); limb([[196, 160], [196, 186]], '#8f2f46', 2.4); oval(192, 134, 2.4, 1.6, '#2a1c1a'); limb([[189, 131], [195, 131]], '#5a4a4a', 1); }); });
  }
  /** 杯子：外面照得见人影，倒过来看里面一层黑；wash 里面洗干净 */
  function cup({ now, p }) {
    const v = cam(p, now), t = p.tip, w = p.wash; S.wash(['#40304f', '#8a5a5a']); lens(v, 1, () => { flat(236, '#5a3f44'); glow(200, 150, 200, 0.5); const q = lerp(5, 34, t), ink = mix('#17121a', '#e9ddc0', w); poly([[182, 226], [218, 226], [208, 206], [192, 206]], '#a8a49a'); oval(200, 228, 34, 6, '#c9c5ba'); limb([[200, 214], [200, 196]], '#c9c5ba', 9); g.beginPath(); g.moveTo(130, 104); g.quadraticCurveTo(136, 200, 200, 202); g.quadraticCurveTo(264, 200, 270, 104); g.closePath(); g.fillStyle = '#d6d3ca'; g.fill(); g.beginPath(); g.moveTo(222, 104); g.quadraticCurveTo(226, 186, 204, 202); g.quadraticCurveTo(264, 200, 270, 104); g.closePath(); g.fillStyle = '#aeaaa0'; g.fill();
      put(172, 184, 0.5, () => { oval(0, -58, 9, 10, 'rgba(110,86,90,.5)'); poly([[-15, -10], [-11, -46], [11, -46], [15, -10]], 'rgba(79,143,138,.45)'); }); oval(200, 104, 70, q, '#ece9e0'); oval(200, 105, 63, q * 0.86, ink); if (w < 0.6) for (let n = 0; n < 7; n++) oval(160 + n * 13, 105 + Math.sin(n * 2 + now * 0.4) * q * 0.4, 7, q * 0.14, '#3a2a30'); const a = frac(now * 0.3); limb([[146 + a * 20, 130], [152 + a * 18, 168]], 'rgba(255,255,255,.7)', 3); if (w > 0.02) for (let n = 0; n < 5; n++) { const u = frac(now * 0.7 + n / 5); limb([[190 + n * 5, -20 + u * 110], [190 + n * 5, 2 + u * 110]], 'rgba(150,206,228,.85)', 3); } });
  }
  /** 刷白的坟；in 1 看见石头里面 */
  function white({ now, p, B }) {
    const v = cam(p, now), st = going(p, B, 'x', now), k = p.in; sky('day', v, now, { sun: [90, 34, 17], hills: ['#a5a08c', '#94936a'], y: 172 }); lens(v, 0.6, () => { flat(196, '#a8a46a'); X.olive(-30, 212, 0.8, now); X.olive(420, 208, 0.8, now); }); lens(v, 1, () => { poly([[-1500, 236], [0, 236], [260, 222], [1900, 200], [1900, 900], [-1500, 900]], '#c2ae76'); for (let n = -3; n < 8; n++) { const x = 214 + n * 74, y = 238 - n * 3; glow(x, y - 30, 60, 0.35, '255,252,236'); g.beginPath(); g.moveTo(x - 30, y); g.lineTo(x - 30, y - 42); g.quadraticCurveTo(x, y - 74, x + 30, y - 42); g.lineTo(x + 30, y); g.closePath(); g.fillStyle = '#fdfaf0'; g.fill(); poly([[x + 12, y], [x + 12, y - 54], [x + 30, y - 42], [x + 30, y]], '#dcd8ca'); oval(x - 4, y - 20, 15, 16, '#e9e5d8'); if (k > 0.03 && (n === 0 || n === 1)) S.fade(k, () => { oval(x - 4, y - 20, 15, 16, '#1d161c'); for (const [a, b] of [[-10, -14], [-2, -11], [5, -15]]) limb([[x + a - 4, y + b], [x + a + 5, y + b + 3]], '#cfc6ae', 2.6); }); } if (k < 0.5) person('stu', p.x, 268, { face: 1, step: st, breath: br(now), h1: st ? undefined : [30, -72], nod: -0.04 }); });
  }
  function carve({ now, p }) {
    const v = cam(p, now), c = Math.max(0, Math.sin(now * 5)); sky('day', v, now, { sun: [90, 34, 17], hills: ['#a5a08c', '#94936a'], y: 172 }); lens(v, 1, () => { flat(226, '#c2ae76'); box(190, 96, 150, 136, '#e6dcc4', 2); poly([[180, 98], [265, 54], [350, 98]], '#f1e9d4'); poly([[265, 54], [350, 98], [265, 98]], '#d3c8ac'); box(238, 142, 56, 90, '#6b5a50', 2); for (const x of [204, 316]) { box(x, 108, 14, 124, '#f6efdc'); box(x - 3, 104, 20, 7, '#d3c8ac', 1); } for (let n = 0; n < 5; n++) { const x = 226 + n * 20; for (let m = 0; m < 6; m++) { const a = (m / 6) * 6.283; oval(x + Math.cos(a) * 5, 124 + Math.sin(a) * 5, 2.8, 2.8, n < 3 ? '#b59f78' : 'rgba(181,159,120,.35)'); } } person('mason', 176, 254, { face: 1, breath: br(now), h1: [34, -106], h2: [24 - c * 9, -112 - c * 3] }); limb([[208, 144], [218, 136]], '#7f868c', 3); limb([[198 - c * 9, 140 - c * 3], [206 - c * 9, 146 - c * 3]], '#5a3d2a', 5); person('stu', 120, 258, { face: 1, breath: br(now, 2), h1: [24, -64] }); ['rab2', 'rabbi'].forEach((w, i) => person(w, 84 - i * 36, 256, { face: 1, breath: br(now, i + 3), h1: i ? undefined : [22, -68] })); });
  }
  function chase({ now, p }) {
    const v = cam(p, now); sky('night', v, now, { sun: [320, 24, 12], hills: ['#262c58', '#1f2450'], y: 176 }); lens(v, 0.6, () => { flat(198, '#2b3258'); for (const a of [-240, 60, 340]) for (let n = 0; n < 4; n++) block(a + n * 40, 214, 38, 40 + RN[n + 9] * 26, { time: 'night', seed: n + 9, lit: 0.6 }); }); lens(v, 1, () => { flat(228, '#39436a'); poly([[-1500, 250], [1900, 244], [1900, 280], [-1500, 286]], '#565d84'); person('runner', p.x, 262, { face: 1, step: now * 9, lean: 0.24, h1: [20, -60], h2: [-14, -54] }); for (let n = 0; n < 4; n++) { const x = p.x - 128 - n * 34; glow(x + 16, 176, 60, 0.4); person(n % 2 ? 'man2' : 'man', x, 262 + (n % 2) * 4, { face: 1, step: now * 8 + n, lean: 0.16, h1: [20, -84] }); torch(x + 20, 176, 0.8, now + n, 1); } });
  }
  function roofs({ now, p }) {
    const v = cam(p, now); sky('dusk', v, now, { sun: [320, 120, 18], hills: ['#8a5a74', '#74496a'], y: 168 }); lens(v, 0.8, () => { flat(184, tone('#b99c74', 'dusk')); for (let r = 0; r < 4; r++) for (let n = -12; n < 20; n++) block(n * 52 + r * 21, 188 + r * 22, 46, 26 + RN[n + 30 + r * 7] * 20, { time: 'dusk', seed: n + 40 + r * 9, lit: 0.3 }); }); lens(v, 1, () => { box(-1600, 252, 3600, 400, tone('#d6c39a', 'dusk')); box(-1600, 246, 3600, 8, tone('#efe0bd', 'dusk')); X.jesus(136, 256, now, { h: LIGHT.stand, lean: 0.06 }); });
  }
  /** 母鸡张开翅膀，小鸡全钻进去 */
  function hen({ now, p }) {
    const v = cam(p, now), h = p.hawk, k = ramp(p.in, 0.35, 0.8), hx = lerp(-140, 560, h); streets(v, now, 'day', 220); lens(v, 1, () => { flat(226, '#d3ba8c'); box(-1600, 176, 3600, 54, '#cdb48c'); box(-1600, 172, 3600, 6, '#e2cda2'); put(hx, 268, 1, () => poly([[-60, -4], [-20, -9], [0, -14], [20, -9], [60, -4], [22, 3], [6, 12], [-6, 12], [-22, 3]], 'rgba(60,40,50,.4)')); person('stukid', 340, 250, { k: 0.72, face: -1, breath: br(now), h1: [16, -56] });
      const x = 196, y = 256; put(x, y, 1.25, () => { for (const u of [-6, 6]) limb([[u, -12], [u, 0], [u + 6, 0]], '#d99a3a', 2.6); poly([[-26, -30], [-52, -56], [-48, -36], [-54, -34], [-40, -22]], '#8a4a2c'); oval(0, -28, 32, 20, '#b8683c'); limb([[20, -36], [30, -56]], '#b8683c', 15); oval(31, -61, 9.5, 9, '#b8683c'); for (const [u, w] of [[27, -71], [32, -73], [37, -70]]) oval(u, w, 3.4, 4, '#d8402f'); poly([[39, -63], [50, -59], [39, -56]], '#e8b04a'); oval(38, -54, 2.6, 4, '#d8402f'); oval(34, -63, 1.6, 1.6, '#1d1a18'); });
      for (let n = 0; n < 7; n++) { const a = n / 6, sx = [40, 86, 120, 262, 300, 330, 150][n], sy = [262, 250, 274, 272, 254, 268, 280][n], cx = lerp(sx, 156 + a * 78, k), cy = lerp(sy, 257, k), f = cx < 196 ? 1 : -1, m = k > 0.02 && k < 0.98 ? Math.abs(Math.sin(now * 12 + n)) * 3 : 0; if (k < 0.97) put(cx, cy - m, 0.9, () => { for (const u of [-2, 3]) limb([[u, -4], [u, 0]], '#d99a3a', 1.6); oval(0, -9, 8, 6.6, '#f4d060'); oval(6, -15, 5, 4.8, '#f4d060'); poly([[10, -16], [15, -14], [10, -13]], '#e08a3a'); oval(7.4, -16, 0.9, 0.9, '#1d1a18'); }, 0, f); else for (const u of [-2.4, 2.4]) limb([[cx + u, 246], [cx + u, 256], [cx + u + 3, 256]], '#d99a3a', 1.8); }
      const o = ramp(k, 0.05, 0.6); for (const e of [-1, 1]) put(x - 4, y - 34, 1.25, () => { poly([[0, -6], [30 * o + 14, -4 + 4 * o], [44 * o + 8, 22 * o + 6], [30 * o + 4, 24 * o + 4], [16, 26 * o + 6], [2, 20]], e > 0 ? '#a0562f' : '#c97a48'); for (let n = 0; n < 3; n++) limb([[10 + n * 9 * o, 4], [12 + n * 10 * o, 8 + 14 * o]], '#8a4a2c', 1.6); }, 0, e); });
  }
  function ride({ now, p, B }) { const v = cam(p, now), st = going(p, B, 'x', now); X.road(v, now, { time: 'day', city: 1, sunX: 90 }); lens(v, 1, () => { crowd(-60, 130, 238, 9, now, { k: 1.4, seed: 5, spread: 8, face: 1, arms: 1 }); crowd(270, 460, 238, 9, now, { k: 1.4, seed: 8, spread: 8, face: -1, arms: 1 }); for (let n = 0; n < 7; n++) put(40 + n * 58, 268, 1, () => poly([[-24, 0], [-18, -6], [20, -7], [26, 0], [4, 4]], ['#a86a7a', '#7f8f5a', '#5f7fa0', '#c08a3f'][n % 4])); S.donkey(p.x, 262, 1.1, st ?? 0, 1); X.jesus(p.x - 2, 214, now, { h: LIGHT.sit }); }); }
  /** 写满的一张纸，最上面空着一点地方 */
  function paper() { box(84, 44, 232, 218, '#7a5236', 7); box(98, 58, 204, 190, '#efdfb6', 2); for (let r = 0; r < 9; r++) for (let c = 0; c < 4; c++) { const x = 122 + c * 41, y = 98 + r * 16; limb([[x, y], [x + 25 + RN[r * 4 + c] * 8, y]], '#6b4a3a', 2.8); if ((r + c) % 3 === 0) limb([[x, y], [x + 9, y]], '#b8433a', 3.4); } }
  function sheet({ now, p }) { const v = cam(p, now); S.wash(['#8a6a5a', '#c99a6a']); lens(v, 1, () => { glow(200, 140, 230, 0.4); paper(); for (const [x, f] of [[92, 1], [308, -1]]) { limb([[x - f * 60, 300], [x - f * 8, 226]], '#4f8f8a', 30); limb([[x - f * 12, 230], [x + f * 6, 206]], '#a56b45', 17); oval(x + f * 8, 200, 11, 9, '#a56b45'); } }); }
  function late({ now, p }) {
    const v = cam(p, now), wr = Math.sin(now * 7) * 2; X.court(v, now, { time: 'dusk', crowd: 0 }); lens(v, 1, () => { for (const x of [-40, 330]) poly([[x - 12, 250], [x + 12, 250], [x + 150, 310], [x + 104, 310]], 'rgba(60,36,70,.28)'); pillar(26, 252, 200, 32, '#e9dfcb', 'dusk'); person('rabbi', 64, 254, { face: 1, breath: br(now, 1), h1: p.call > 0.3 ? [32, -84 + Math.sin(now * 3) * 4] : undefined }); person('stu', 224, 262, { face: 1, breath: br(now), nod: 0.26, h1: [27 + wr, -66 + wr * 0.3], h2: [18, -54], rim: 0.5, rimC: '255,190,120' }); slate(248, 198); glow(248, 190, 26, 0.5); limb([[251 + wr, 194], [258 + wr, 178]], '#8a5a34', 2); });
  }
  return named(START, { yard, load, greet, queue, sale, gold, mint, bowl, cup, white, carve, chase, hen, roofs, ride, sheet, late });
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
