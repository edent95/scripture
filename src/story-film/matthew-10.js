// 《马太福音》第 10 章，「讲成故事」：十二个人被派出去，什么都不许带。从前收税的马太腰带空了，旁边站着最恨罗马的西门。耶稣只画光。p 里的 cx、cy、z 是镜头。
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
const HB = { ...C0, named: 0, sz: -96, belt: 0, bro: 0, up: 0, over: 0, nodp: 0 };
const { START, BEATS: ROWS } = visits({
  hill: HB, door: { ...C0, open: 0, x: -20 }, stamp: { ...C0, off: 0 }, collect: { ...C0, x: 120, knock: 0 }, desk: C0, jeer: C0, wolves: { ...C0, near: 0 }, rock: { ...C0, hide: 0 }, hall: { ...C0, x: -10, lift: 0 }, flee: { ...C0, x: 60 },
  roof: { ...C0, up: 0 }, market: { ...C0, x: -20 }, wall: { ...C0, hop: 0 }, table: { ...C0, split: 0, say: 0 }, boat: C0, road: { ...C0, go: 0, sx: 0 }, well: { ...C0, x: -40, give: 0 },
}, [
  ['头一个念到的是西门', 'hill', 8, { named: 1, cx: 196, cy: 146, z: 0.95 }],
  ['镇上的人见了他就绕路走', 'hill', 6, { cx: 14, cy: 176, z: 2.1 }],
  ['前面的人越来越少', 'hill', 8, { named: 7, cx: 150, cy: 160, z: 1.35 }],
  ['名字前面还带着两个字', 'desk', 7, { cx: 200, cy: 150, z: 1.2 }],
  ['倒数第二个也叫西门', 'hill', 8, { named: 11, sz: -38, cx: -10, cy: 164, z: 1.55 }],
  ['最后一个是加略人犹大', 'hill', 6, { named: 12, cx: 62, cy: 170, z: 2 }],
  ['耶稣给了这十二个人权柄', 'hill', 8, { cx: 180, cy: 142, z: 0.9 }],
  ['这一次，是他们自己出门', 'hill', 7, { cx: 292, cy: 160, z: 1.6 }],
  ['叫他起来的那一声', 'collect', 7, { cx: 130, cy: 158, z: 1.4 }, { x: 122 }],
  ['他已经在心里开单子了', 'hill', 6, { cx: 8, cy: 168, z: 2.6 }],
  ['不要置办金子、银子、铜钱', 'hill', 6, { cx: 300, cy: 156, z: 1.9 }],
  ['奋锐党的西门哼了一声', 'hill', 6, { over: 1, cx: -14, cy: 188, z: 2.7 }],
  ['马太把腰带解下来', 'hill', 9, { belt: 1, cx: 10, cy: 202, z: 2.9 }],
  ['想一个村子', 'door', 8, { x: 128, cx: 176, cy: 156, z: 1.2 }],
  ['门开了。他们先向这一家问安', 'door', 8, { open: 1, cx: 206, cy: 172, z: 1.75 }],
  ['也有的门不开', 'stamp', 7, { cx: 190, cy: 170, z: 1.6 }],
  ['就把脚上的尘土跺掉', 'stamp', 8, { off: 1, cx: 120, cy: 206, z: 2 }],
  ['马太见得多了', 'collect', 7, { knock: 1, cx: 176, cy: 176, z: 1.9 }, { x: 178 }],
  ['就像羊进到狼群当中', 'wolves', 9, { near: 1, cx: 200, cy: 156, z: 1.15 }],
  ['石头上有一条蛇', 'rock', 9, { hide: 1, cx: 200, cy: 176, z: 1.4 }],
  ['把他们押到总督和君王面前', 'hall', 8, { x: 150, cx: 220, cy: 156, z: 1.05 }],
  ['腿是软的', 'hall', 6, { cx: 146, cy: 206, z: 2.4 }],
  ['不要担心怎么说、说什么', 'hall', 8, { lift: 1, cx: 170, cy: 150, z: 1.5 }],
  ['最难听的一句在后面', 'hill', 8, { bro: 1, over: 0, belt: 0, cx: 246, cy: 172, z: 2.1 }, { belt: 0, over: 0 }],
  ['坚持到底的人必定得救', 'hill', 7, { bro: 0, cx: 236, cy: 146, z: 1.1 }],
  ['你们就逃到另一座城去', 'flee', 8, { x: 250, cx: 200, cy: 150, z: 1.05 }],
  ['有人骂过耶稣', 'jeer', 7, { cx: 190, cy: 166, z: 1.45 }],
  ['有个人爬上自己家的屋顶', 'roof', 9, { up: 1, cx: 214, cy: 128, z: 1.2 }],
  ['两只麻雀不是只卖一个小铜钱吗', 'market', 6, { x: 60, cx: 240, cy: 150, z: 1.9 }],
  ['这个马太知道', 'market', 8, { x: 286, cx: 206, cy: 156, z: 1.15 }],
  ['一只也不会掉在地上', 'wall', 9, { hop: 1, cx: 200, cy: 170, z: 1.7 }],
  ['马太数了半辈子', 'hill', 8, { cx: 12, cy: 158, z: 3 }],
  ['凡是在人面前承认他的', 'hill', 6, { nodp: 1, cx: 290, cy: 160, z: 2.2 }],
  ['奋锐党的西门抬起了头', 'hill', 6, { nodp: 0, up: 1, cx: -40, cy: 160, z: 2.7 }],
  ['一家人正在吃饭', 'table', 10, { say: 1, split: 1, cx: 200, cy: 170, z: 1.3 }],
  ['雅各和约翰没有抬头', 'boat', 8, { cx: 200, cy: 166, z: 1.3 }],
  ['这笔账，马太怎么算也算不平', 'hill', 7, { up: 0, cx: 24, cy: 176, z: 1.9 }],
  ['接待你们的，就是接待我', 'hill', 7, { cx: 200, cy: 140, z: 0.92 }],
  ['太阳升起来，十二个人上路了', 'road', 9, { go: 1, cx: 200, cy: 148, z: 0.98 }],
  ['他又停下来，等着他', 'road', 7, { sx: 1, cx: 214, cy: 176, z: 1.7 }],
  ['两个人的嗓子都干得冒烟', 'well', 8, { x: 130, cx: 196, cy: 158, z: 1.25 }],
  ['把杯子递了过来', 'well', 9, { give: 1, cx: 190, cy: 176, z: 2.1 }],
]);
export const BEATS = ROWS;

const MORE = { levino: { ...FOLK.levi, sash: '#6a5180' }, host: robe(FOLK.elder, '#7f8f5a', '#626f42', { sash: '#e2d2ab' }), seller: robe(FOLK.man2, '#b8763f', '#925a2c', { gown: 0 }), son: robe(FOLK.brother, '#4f8a8a', '#3a6a6a', { beard: undefined }), dad: robe(FOLK.elder, '#8a6a4a', '#6b5036', { wrap: undefined, beard: '#cfc6b4', hair: '#cfc6b4' }), prisoner: robe(FOLK.man2, '#b9a888', '#94856a', { wrap: undefined }) };
const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, put, lens, cam, sky, flat, sheep, bush } = S, { tone, crowd, block, loaf } = X.A;
  const br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, RIM = (a = 0.5) => ({ rim: a, rimC: LIGHT.rim });
  /** 小鸟：头朝右；c 身 d 翅 */
  const bird = (x, y, k, now, c = '#a8835c', d = '#7a5a3e', belly = '#e6d3b0', peck = 0, face = 1) => put(x, y, k, () => { for (const u of [-2, 3]) limb([[u, -5], [u, 0], [u + 3, 0]], '#6b4a34', 1.3); poly([[-8, -11], [-22, -9], [-20, -14], [-7, -15]], d); oval(0, -11, 11, 7.4, c); oval(3, -8.6, 7, 4.6, belly); poly([[-8, -15], [5, -14], [-3, -7], [-14, -9]], d); const hy = -18 + peck * 9, hx = 9 + peck * 3; oval(hx, hy, 5.6, 5.4, c); poly([[hx + 4, hy - 2], [hx + 11, hy + 0.6], [hx + 4, hy + 2.4]], '#5a4230'); oval(hx + 1.6, hy - 1, 1.1, 1.1, '#231a1c'); }, 0, face);
  const ROW = [['peter', 282], ['andrew', 256], ['james', 228], ['john', 202], ['philipg', 174], ['bartholomew', 148], ['thomas', 122], ['jamesalph', 98], ['thaddaeus', 76], ['judas', 54]];
  function hill({ now, p, B }) {
    const v = cam(p, now), y = HILL.y; X.hillside(v, now, { time: 'dusk', crowd: 0, lake: 1 });
    lens(v, 1, () => {
      const jx = 330, n = p.named; X.jesus(jx, y(jx) + 10, now, { h: LIGHT.stand, lean: -0.06 });
      ROW.forEach(([w, x], i) => { const f = p.bro > 0.4 && (w === 'peter' || w === 'james') ? -1 : 1, on = cl(n - (i < 7 ? i : i + 1)); person(w, x, y(x) + 6 + 9 * on - (i % 2) * 5, { face: f, breath: br(now, i), nod: (w === 'peter' ? 0.22 * Math.abs(Math.sin(now * 4)) * p.nodp : 0) + 0.02, ...RIM(0.15 + 0.35 * on) }); });
      const off = B.p.belt > 0.5 && p.belt > 0.12, sh = off ? Math.sin(now * 7) * 3 : 0;
      person(off ? 'levino' : 'levi', 8, 262, { face: 1, breath: br(now, 3), nod: p.z > 2.8 && !off ? -0.05 : off ? 0.24 : 0.08, h1: off ? [27, -66 + sh] : [16, -44], h2: off ? [19, -60 + sh] : undefined, ...RIM(0.4) });
      if (off) { const hx = 8 + 27, hy = 262 - 66 + sh, e = hx + 1 + sh; limb([[hx - 1, hy], [hx + 2, hy + 14], [hx - 2, hy + 30], [e, hy + 44]], '#c99a3e', 9); limb([[hx - 1, hy + 2], [hx + 2, hy + 14], [hx - 2, hy + 30], [e, hy + 43]], '#f0c46a', 5.4); poly([[e - 7, hy + 42], [e + 7, hy + 42], [e + 9, hy + 51], [e - 9, hy + 51]], '#c99a3e'); oval(e, hy + 51, 9, 2.6, '#3a2a34'); oval(hx, hy, 4.4, 4.4, '#b07850'); }
      const st = going(p, B, 'sz', now); person('simonz', p.sz, 266, { face: 1, step: st, breath: br(now, 5), nod: 0.26 * p.over - 0.14 * p.up, lean: 0.08 * p.over, h1: st ? undefined : [14, -56], h2: st ? undefined : [19, -53], ...RIM(0.3) });
    });
  }
  /** 傍晚的门：两个人空着手 */
  function door({ now, p, B }) {
    const v = cam(p, now), f = TOWN.floor, o = p.open; X.town(v, now, { time: 'dusk', open: o, lit: 1 });
    lens(v, 1, () => { if (o > 0.05) { const q = cl(o * 2 - 1); glow(TOWN.door, 210, 110, 0.55 * o); person('host', TOWN.door + 6 + 14 * q, f - 2, { face: -1, breath: br(now, 2), h1: [lerp(12, 30, q), -58], ...RIM(0.4) }); } const st = going(p, B, 'x', now); person('simonz', p.x - 34, f + 8, { face: 1, step: st, breath: br(now, 1), ...RIM(0.5 * o) }); person('levi', p.x + 14, f + 12, { face: 1, step: st, breath: br(now), h1: st ? undefined : o > 0.4 ? [14, -62] : [30, -72], h2: o > 0.4 ? [11, -59] : undefined, nod: 0.14 * o, ...RIM(0.6 * o) }); });
  }
  /** 不开的门：跺掉脚上的土 */
  function stamp({ now, p }) {
    const v = cam(p, now), f = TOWN.floor, k = p.off, a = ramp(k, 0.02, 0.4), w = ramp(k, 0.72, 1); X.town(v, now, { time: 'dusk', open: 0, lit: 0 });
    lens(v, 1, () => { const hit = a > 0.1 && w < 0.05; for (const [q, x, n] of [['simonz', 100, 0], ['levi', 148, 1.6]]) { const xx = x - 50 * w; person(q, xx, f + 12, { face: k > 0.02 ? -1 : 1, step: hit ? now * 7 + n : w > 0.02 && w < 0.98 ? now * 6 + n : null, breath: br(now, n), nod: k < 0.02 ? 0.1 : 0 }); if (hit) for (let m = 0; m < 6; m++) { const u = frac(now * 0.9 + m / 6 + n); oval(xx + (m - 2.5) * 9 * (0.5 + u), f + 13 - u * 13, 7 + 9 * u, 3 + 4 * u, `rgba(236,204,160,${0.45 * (1 - u)})`); } } });
  }
  /** 从前：马太来敲门收税 */
  function collect({ now, p }) {
    const v = cam(p, now), f = TOWN.floor, kn = p.knock; X.town(v, now, { time: 'day', open: 0, crowd: 0 });
    lens(v, 1, () => { person('woman2', 60, f + 6, { face: -1, nod: 0.2, breath: br(now, 4) }); person('elder', 24, f + 8, { face: -1, nod: 0.12, breath: br(now, 5) }); person('levi', p.x, f + 10, { face: 1, breath: br(now), h1: kn > 0.1 ? [34, -80 + Math.max(0, Math.sin(now * 6)) * 7] : [22, -48], h2: [18, -44] }); const x = p.x + 19, y = f - 32; box(x - 9, y - 9, 20, 15, '#f0e2bd', 1); for (let n = 0; n < 3; n++) limb([[x - 6, y - 5 + n * 4], [x + 7 - n * 2, y - 5 + n * 4]], '#8a6a50', 1.1); put(p.x + 4, f - 22, 1, () => { oval(0, 0, 9, 10, '#a5703f'); limb([[-5, -8], [5, -8]], '#e0b478', 2.2); }); });
  }
  /** 写书的桌子：一卷摊开的名单，灯下 */
  function desk({ now, p }) {
    const v = cam(p, now); S.wash(['#4a3040', '#7a4f42', '#a87050']); lens(v, 1, () => {
      flat(214, '#6b4636'); box(-1600, 210, 3600, 6, '#8f6248'); glow(318, 170, 230, 0.8); poly([[92, 226], [308, 226], [296, 92], [104, 92]], '#efdfb6'); limb([[88, 226], [312, 226]], '#cdb486', 11); limb([[100, 90], [300, 90]], '#dcc698', 9);
      for (let n = 0; n < 12; n++) { const c = n % 2, y = 108 + Math.floor(n / 2) * 18, x = c ? 212 : 120; limb([[x + 14, y], [x + 40 + RN[n] * 14, y]], '#6b4a3a', 3); if (n === 7) { const u = 0.7 + 0.3 * Math.sin(now * 2); glow(x + 4, y, 26, 0.5 * u, '255,170,90'); limb([[x - 3, y], [x + 9, y]], '#b8433a', 4); } }
      S.oil(338, 214, 1.5, now, 1); put(74, 214, 1, () => { limb([[2, -12], [17, -48]], '#e6d3a4', 3); poly([[-9, 0], [-11, -14], [11, -14], [9, 0]], '#5a3a34'); oval(0, -14, 11, 3, '#231a22'); });
    });
  }
  const wolf = (x, y, k, f, now) => put(x, y, k, () => { const c = '#8086a6', d = '#5d6284'; for (const [u, q] of [[-20, d], [14, d], [-14, c], [20, c]]) limb([[u, -30], [u + 2, -14], [u, -1]], q, 5); poly([[-24, -36], [-46, -26], [-56, -10], [-38, -16], [-24, -26]], d); oval(-2, -34, 27, 11, c); oval(13, -35, 13, 13, c); limb([[16, -38], [29, -36]], c, 14); poly([[24, -42], [25, -56], [32, -44]], d); poly([[31, -43], [35, -56], [39, -41]], c); oval(33, -36, 10, 9, c); poly([[37, -41], [55, -33], [52, -28], [37, -28]], c); glow(38, -38, 9, 1, '255,214,120'); oval(38, -38, 1.9, 1.7, '#ffe08a'); }, 0, f);
  function wolves({ now, p }) {
    const v = cam(p, now); sky('night', v, now, { sun: [320, 22, 13], hills: ['#262c58', '#1f2450'], y: 178 }); lens(v, 0.6, () => { flat(200, '#2b3258'); for (const x of [-160, -40, 330, 460]) bush(x, 212, 1.1, '#20264a'); });
    lens(v, 1, () => { flat(226, '#39436a'); for (let n = 0; n < 60; n++) { const x = -500 + RN[n] * 1400, y = 234 + RN[n + 60] * 60; limb([[x, y], [x + Math.sin(now + n), y - 7]], '#4b5680', 1.8); }
      for (let n = 0; n < 12; n++) { const r = n % 3, q = Math.floor(n / 3); sheep(162 + q * 25 + r * 7 + Math.sin(now * 2 + n) * 0.8, 232 + r * 13, 0.92, now + n, r % 2 ? '#d8d6e0' : '#ece8ea', n % 5 < 3 ? 1 : -1, 0); }
      const d = 26 * p.near; wolf(28 + d, 252, 1.05, 1, now); wolf(-52 + d, 236, 0.85, 1, now); wolf(382 - d, 250, 1.05, -1, now); wolf(446 - d, 232, 0.85, -1, now); });
    lens(v, 0.6, () => { for (const [x, y] of [[90, 205], [270, 203], [-90, 206]]) for (const u of [-3, 3]) oval(x + u, y, 1.4, 1.4, `rgba(255,214,120,${0.6 + 0.4 * Math.sin(now * 1.7 + x)})`); });
  }
  /** 石头上：蛇缩进缝里，鸽子没有躲 */
  function rock({ now, p }) {
    const v = cam(p, now), h = p.hide; X.desert(v, now, { time: 'day' });
    lens(v, 1, () => {
      poly([[70, 262], [82, 226], [120, 210], [206, 211], [250, 216], [300, 236], [316, 262]], '#a88c70'); poly([[206, 211], [250, 216], [300, 236], [316, 262], [220, 262]], '#87705a'); poly([[108, 214], [140, 211], [150, 216], [142, 244], [122, 240]], '#33262a');
      const L = 1 - 0.8 * h, q = []; for (let n = 0; n <= 22; n++) { const t = (n / 22) * L; q.push([134 + t * 84, 218 - Math.min(1, t * 6) * 10 + Math.sin(t * 15 + now * (h > 0.02 && h < 0.98 ? 6 : 1)) * 5 * Math.min(1, t * 6)]); }
      limb(q, '#4f5a2a', 9); limb(q, '#8a9440', 6); const e = q[22]; oval(e[0] + 5, e[1] - 2, 8, 5, '#8a9440'); oval(e[0] + 8, e[1] - 3, 1.3, 1.3, '#1d1a18'); if (Math.sin(now * 3) > 0.4) limb([[e[0] + 12, e[1] - 1], [e[0] + 19, e[1] - 2]], '#c8362f', 1.2);
      bird(258, 219, 1.6, now, '#f4efe4', '#d9d2c4', '#fffdf6', 0.25 * Math.max(0, Math.sin(now * 1.4)), -1);
      const w = lerp(-80, 46, h); for (const u of [0, 28]) { limb([[w + u, 170], [w + u, 252]], u ? '#8f5c3c' : '#b07850', 12); limb([[w + u - 4, 257], [w + u + 15, 257]], u ? '#8f5c3c' : '#b07850', 8); } poly([[w - 18, -80], [w + 46, -80], [w + 43, 196], [w - 15, 196]], '#7a5f8f'); poly([[w - 18, -80], [w + 4, -80], [w + 2, 196], [w - 15, 196]], '#5d486e'); limb([[w - 14, 196], [w + 42, 196]], '#e8cf9a', 3);
    });
  }
  /** 总督的台前。lift 1：上面有光落在他身上 */
  function hall({ now, p, B }) {
    const v = cam(p, now), st = going(p, B, 'x', now), k = p.lift, sh = (1 - k) * Math.sin(now * 13) * 1.1; X.praetorium(v, now, { time: 'day', crowd: 16 });
    lens(v, 1, () => { person('governor', PRAE.seat, PRAE.dais, { face: -1, sit: 1, seat: PRAE.sitH, h1: [22, -52], nod: 0.06, breath: br(now, 4) }); person('gsoldier', 258, PRAE.floor - 4, { face: -1, h1: [14, -60] }); limb([[244, 252], [244, 150]], '#d8b777', 3); if (k > 0.02) S.above(p.x, 236, 0.8 * k, now); person('gsoldier', p.x - 44, PRAE.floor + 4, { face: 1, step: st, h1: [24, -58] }); person('prisoner', p.x + (st ? 0 : sh), PRAE.floor + 6, { face: 1, step: st, h1: k > 0.4 ? [26, -70 + Math.sin(now * 2) * 2] : [13, -44], h2: k > 0.4 ? [18, -50] : [10, -42], nod: lerp(0.34, -0.12, k), breath: br(now), rim: 0.7 * k, rimC: LIGHT.rim }); });
  }
  /** 街上：有人指着他骂 */
  function jeer({ now, p }) {
    const v = cam(p, now), f = TOWN.floor, t = Math.sin(now * 3); X.town(v, now, { time: 'day', open: 0, crowd: 8 });
    lens(v, 1, () => { X.jesus(286, f + 8, now, { h: LIGHT.stand }); person('john', 330, f + 6, { face: -1, breath: br(now, 1), nod: 0.14, ...RIM(0.4) }); person('scribe2', 132, f + 6, { face: 1, breath: br(now, 2), h1: [36, -72 + t * 2], lean: 0.08 }); person('scribe', 94, f + 10, { face: 1, breath: br(now, 3), h1: [20, -74], h2: [14, -48] }); person('man2', 40, f + 6, { face: 1, breath: br(now, 4), nod: 0.08 }); });
  }
  function flee({ now, p }) {
    const v = cam(p, now); X.road(v, now, { time: 'dusk', city: 1, sunX: 320 }); lens(v, 1, () => { for (let n = 0; n < 4; n++) block(-250 + n * 60, 236, 56, 62 + RN[n] * 26, { time: 'dusk', seed: n, lit: 0.6 }); for (const [w, d] of [['levi', 0], ['simonz', -44], ['thomas', -88]]) person(w, p.x + d, 256, { face: 1, step: now * 8 + d, lean: 0.16, nod: 0.02 }); for (let n = 0; n < 6; n++) { const u = frac(now * 0.8 + n / 6); oval(p.x - 100 - u * 60 + n * 14, 258 - u * 10, 8 + 10 * u, 3 + 5 * u, `rgba(236,204,170,${0.35 * (1 - u)})`); } });
  }
  function roof({ now, p }) {
    const v = cam(p, now), u = ramp(p.up, 0, 0.55), h = ramp(p.up, 0.6, 0.8); sky('dawn', v, now, { sun: [330, 130, 18], hills: ['#b59aa0', '#a08a80'], y: 176 }); lens(v, 0.6, () => { box(-1600, 190, 3600, 900, '#b99c80'); for (let n = -8; n < 14; n++) block(n * 78 - 10, 214, 74, 54 + RN[n + 20] * 30, { time: 'dawn', seed: n + 20 }); });
    lens(v, 1, () => { flat(232, tone('#cdb283', 'dawn')); block(120, 238, 170, 110, { time: 'dawn', seed: 5 }); box(112, 122, 186, 9, tone('#e2cda2', 'dawn'), 1); for (let n = 0; n < 7; n++) box(290 + n * 13, 238 - (7 - n) * 15.6, 16, (7 - n) * 15.6, tone('#c2a47a', 'dawn'));
      const x = u < 0.6 ? lerp(386, 290, u / 0.6) : lerp(290, 206, (u - 0.6) / 0.4), y = u < 0.6 ? lerp(238, 122, u / 0.6) : 122; person('son', x, y, { face: -1, step: u < 0.98 && u > 0.01 ? now * 7 : null, h1: h > 0.2 ? [15, -88] : undefined, h2: h > 0.2 ? [11, -86] : undefined, nod: -0.16 * h, lean: -0.05 * h, rim: 0.5, rimC: '255,214,150' });
      crowd(-30, 112, 252, 11, now, { k: 1.7, time: 'dawn', seed: 6, spread: 14, face: 1, arms: 0.2 * h }); person('woman2', 64, 268, { face: 1, nod: -0.34 * h, breath: br(now, 1) }); person('elder', 16, 270, { face: 1, nod: -0.3 * h, breath: br(now, 2) }); person('boy', 98, 270, { k: 0.72, face: 1, nod: -0.36 * h, h1: h > 0.4 ? [20, -76] : undefined }); });
  }
  /** 市场：一串一串的麻雀挂在杆子上 */
  function market({ now, p, B }) {
    const v = cam(p, now); sky('day', v, now, { sun: [80, 14, 15], hills: ['#a5a08c', '#94936a'], y: 176 }); lens(v, 0.7, () => { box(-1600, 200, 3600, 900, '#c9b084'); for (let n = -9; n < 16; n++) block(n * 74, 212, 70, 60 + RN[n + 20] * 34, { seed: n + 20 }); });
    lens(v, 1, () => { flat(228, '#cdb283'); for (const x of [170, 316]) limb([[x, 250], [x, 92]], '#6b4a32', 5); limb([[160, 98], [326, 98]], '#7d5a3e', 5); for (let c = 0; c < 5; c++) { const x = 188 + c * 28, w = Math.sin(now * 1.1 + c) * 2; limb([[x, 98], [x + w, 176]], '#d8c79a', 1.4); for (let n = 0; n < 4; n++) put(x + w * (n / 4) + (n % 2 ? 4 : -4), 118 + n * 19, 0.62, () => { oval(0, 0, 6.4, 11, '#8a6848'); oval(1.6, 1, 4, 8, '#d9c39c'); oval(0, 11, 5, 5, '#8a6848'); poly([[-2, 15], [2, 15], [0, 20]], '#5a4230'); limb([[0, -9], [0, -17]], '#6b4a34', 1.4); }, 0.1 * (n % 2 ? 1 : -1)); }
      person('seller', 356, 250, { face: -1, h1: [30, -70 + Math.sin(now * 2) * 4], breath: br(now, 3) }); const st = going(p, B, 'x', now); person('woman', 118, 246, { face: 1, h1: [24, -60], breath: br(now, 1) }); person('levi', p.x, 266, { face: 1, step: st, h1: [24, -50], h2: [18, -46], nod: 0.22, breath: br(now) }); box(p.x + 14, 206, 20, 15, '#f0e2bd', 1); });
  }
  /** 墙头一只麻雀，光从上面落下来 */
  function wall({ now, p }) {
    const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#b59aa0', '#a08a80'], y: 186 }); lens(v, 1, () => { S.above(206, 214, 0.75, now); flat(262, '#a88a6a'); box(-1600, 218, 3600, 46, '#c2a684'); box(-1600, 214, 3600, 7, '#dcc4a0'); for (let n = -20; n < 30; n++) box(n * 56 + 6, 226 + (n % 2) * 14, 44, 11, 'rgba(110,74,60,.14)', 2);
      const u = p.hop, h = Math.abs(Math.sin(u * Math.PI * 4)) * 14, x = lerp(128, 210, u), pk = u > 0.98 ? Math.max(0, Math.sin(now * 2.2)) : 0; bird(x, 214 - h, 2.1, now, '#a8835c', '#7a5a3e', '#ead8b6', pk); bird(278, 214, 1.9, now, '#9c7850', '#6f5038', '#e6d3b0', 0, -1); for (let n = 0; n < 4; n++) oval(238 + n * 6, 213, 1.8, 1.2, '#e0b45c'); });
  }
  /** 一张桌子坐成两边 */
  function table({ now, p }) {
    const v = cam(p, now), k = ramp(p.split, 0.35, 1), d = 26 * k; X.house(v, now, { time: 'dusk', lit: 1 });
    lens(v, 1, () => {
      const f = 246, L = 150 - d, R = 250 + d, low = { sit: 1, seat: 12, legs: 'cross' }; person('dad', L - 34, f, { ...low, face: 1, breath: br(now), nod: 0.2 * k, h1: [26, lerp(-40, -22, k)] }); person('woman', L + 14, f - 4, { ...low, face: 1, breath: br(now, 2), nod: 0.3 * k, h1: [24, -30] }); person('girl', R - 14, f - 4, { ...low, k: 0.86, face: -1, nod: 0.24 * k, h1: [22, -30] }); person('son', R + 34, f, { ...low, face: -1, breath: br(now, 3), h1: [30, lerp(-34, -58, ramp(p.say, 0.1, 0.5))], nod: -0.05, rim: 0.4 * k, rimC: LIGHT.rim });
      const half = (x0, x1) => { for (const x of [x0 + 10, x1 - 14]) box(x, 258, 6, 12, '#5a3a2a'); box(x0, 246, x1 - x0, 8, '#a5764a', 1); box(x0, 254, x1 - x0, 5, '#7d5436', 1); }; half(96 - d, 199.6 - d); half(200.4 + d, 304 + d); if (k > 0.05) { poly([[199 - d, 246], [205 - d, 249], [198 - d, 253], [206 - d, 259], [198 - d, 259]], '#7d5436'); poly([[201 + d, 246], [195 + d, 250], [202 + d, 254], [194 + d, 259], [202 + d, 259]], '#7d5436'); }
      loaf(L - 6, 246, 0.8); loaf(R + 6, 246, 0.8, 1); S.oil(L + 30, 246, 0.8, now, 1); for (const x of [L - 32, R + 34]) { oval(x, 245, 12, 3.4, '#b8743f'); oval(x, 244, 9, 2.2, '#7f8a4a'); } });
  }
  function boat({ now, p }) { const v = cam(p, now); X.afloat(v, now, { time: 'dusk', coast: 1, crew: () => { person('zebedee', -30, BOAT.floor, { k: BOAT.k, sit: 1, seat: 20, face: 1, nod: 0.24, h1: [26, -30 + Math.sin(now * 2) * 3], h2: [20, -26], breath: br(now) }); X.netHeap(18, -14, 0.8, 'dusk'); } }); }
  function road({ now, p }) {
    const v = cam(p, now), u = p.go, s = p.sx; X.road(v, now, { time: 'dawn', sunX: 210 }); lens(v, 0.6, () => { for (const e of [1, -1]) poly([[200 - e * 10, 199], [200 + e * 12, 199], [200 + e * 230, 240], [200 + e * 130, 240]], tone('#dcc294', 'dawn')); [['peter', 'andrew'], ['james', 'john'], ['philipg', 'bartholomew'], ['thomas', 'judas'], ['jamesalph', 'thaddaeus']].forEach((q, i) => q.forEach((w, m) => { const e = i % 2 ? 1 : -1, t = cl(0.72 - i * 0.14 + 0.16 * u), x = lerp(200 + e * 160, 200 + e * 8, t) + m * 15 * (1 - t * 0.6), y = lerp(234, 201, t); person(w, x, y, { k: lerp(0.62, 0.24, t), face: -e, step: now * 5 + m + i }); })); });
    lens(v, 1, () => { const w = u > 0.02 && u < 0.98 ? now * 6 : null, lx = lerp(20, 150, u), sx = lerp(30, 250, u) + 14 * s; person('simonz', sx, 254, { face: s > 0.3 ? -1 : 1, step: w && s < 0.3 ? w + 1 : null, breath: br(now, 1), h1: s > 0.6 ? [18, -52] : undefined }); person('levi', lx, 262, { face: 1, step: w, breath: br(now), h1: w ? undefined : [9, -44], h2: w ? undefined : [13, -42], nod: 0.16 * (1 - s) }); });
  }
  function well({ now, p, B }) {
    const v = cam(p, now), st = going(p, B, 'x', now), k = p.give; X.road(v, now, { time: 'noon', city: 1, sunX: 120 });
    lens(v, 1, () => { S.palm(372, 246, 1.1, now); S.well(268, 252, 1.05); S.jar(318, 256, 1); person('simonz', p.x - 46, 256, { face: 1, step: st, breath: br(now, 1), nod: 0.1, h1: st ? undefined : [12, -76] }); person('levi', p.x, 260, { face: 1, step: st, breath: br(now), h1: k > 0.5 ? [34, -62] : undefined, nod: 0.06, lean: 0.06 * k }); const x = lerp(232, 206, k), q = Math.sin(now * 2) * 5; person('woman2', x, 258, { face: -1, breath: br(now, 2), h1: k > 0.05 ? [lerp(14, 34, k), lerp(-46, -62, k)] : [18, -50 + q], h2: k > 0.05 ? [14, -46] : [24, -46 - q], step: k > 0.05 && k < 0.6 ? now * 6 : null }); if (k > 0.05) { const hx = x - lerp(14, 34, k), hy = 258 - lerp(46, 62, k); X.cup(hx, hy + 5, 0.95, 0); oval(hx, hy - 11.2, 5.6, 1.5, '#a9d6e4'); } });
  }
  return named(START, { hill, door, stamp, collect, desk, wolves, rock, hall, flee, jeer, roof, market, wall, table, boat, road, well });
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
