// 《马太福音》第 11 章，「讲成故事」：约翰在牢里等斧头和火，等来的是瞎子看见、瘸子走路；路边的挑夫放下了担子。耶稣只画光。p 里的 cx、cy、z 是镜头。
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
  towns: { ...C0, x: 80 }, cell: { ...C0, vis: 1, ask: 0, look: 0, tell: 0, hear: 0 }, mind: { ...C0, u: 0 }, palace: C0, river: { ...C0, open: 0, hush: 0, talk: 0 }, meet: { ...C0, x: -60, ask: 0 }, healed: C0, mother: { ...C0, see: 0 }, back: { ...C0, x: 60 },
  speak: { ...C0, bow: 0 }, reeds: C0, court: C0, kids: { ...C0, play: 1, sad: 0 }, table: { ...C0, point: 0 }, booth: C0, fish: { ...C0, x: -40, sell: 1 }, night: { ...C0, lit: 0 }, sea: C0, porter: { ...C0, drop: 0, x: 96, look: 0 }, yoke: C0,
}, [
  ['耶稣一个城一个城地走', 'towns', 8, { x: 210, cx: 210, cy: 150, z: 1 }],
  ['约翰坐在里面', 'cell', 8, { vis: 0, cx: 160, cy: 156, z: 1.1 }, { vis: 0 }],
  ['跟着他学的几个人还常来', 'cell', 8, { vis: 1, cx: 226, cy: 174, z: 1.5 }],
  ['斧头。木锨。火。', 'mind', 9, { u: 1, cx: 200, cy: 150, z: 1.1 }],
  ['还睡在王宫里', 'palace', 7, { cx: 200, cy: 156, z: 1.2 }],
  ['他认错人了吗', 'river', 7, { open: 1, cx: 200, cy: 130, z: 1 }],
  ['要他们带一句话去问耶稣', 'cell', 8, { ask: 1, cx: 246, cy: 166, z: 1.9 }],
  ['他们走了好多天才找到耶稣', 'meet', 8, { x: 110, cx: 190, cy: 152, z: 1.05 }],
  ['年纪最小的那个把话问了出来', 'meet', 7, { ask: 1, cx: 144, cy: 168, z: 2.1 }],
  ['你们去把听见的、看见的告诉约翰', 'meet', 6, { ask: 0, cx: 226, cy: 162, z: 1.6 }],
  ['有个人把拐杖夹在腋下', 'healed', 8, { cx: 200, cy: 168, z: 1.5 }],
  ['聋子听见，死人起来', 'mother', 8, { see: 1, cx: 200, cy: 180, z: 2.1 }],
  ['谁不因为我跌倒', 'meet', 6, { cx: 250, cy: 156, z: 1.9 }],
  ['一路念着这几句话往回走', 'back', 8, { x: 270, cx: 200, cy: 156, z: 1.3 }],
  ['他们刚走，耶稣就对众人说起了约翰', 'speak', 7, { cx: 200, cy: 150, z: 1 }],
  ['河边到处是芦苇', 'reeds', 8, { cx: 206, cy: 160, z: 1.2 }],
  ['看穿细软衣服的人吗', 'court', 7, { cx: 200, cy: 164, z: 1.4 }],
  ['看先知吗？是的', 'speak', 6, { cx: 226, cy: 160, z: 1.7 }],
  ['人堆里有个男人低下了头', 'speak', 7, { bow: 1, cx: 96, cy: 200, z: 2.4 }],
  ['会有一个使者走在前面预备道路', 'towns', 8, { cx: 250, cy: 156, z: 1.25 }, { x: 330 }],
  ['凡是女人所生的', 'speak', 7, { cx: 180, cy: 146, z: 0.92 }],
  ['约翰正坐在牢里', 'cell', 7, { vis: 0, ask: 0, look: 1, cx: 140, cy: 186, z: 2.1 }, { vis: 0, ask: 0 }],
  ['街市上有两群孩子', 'kids', 8, { play: 1, cx: 196, cy: 172, z: 1.35 }],
  ['那就玩送葬吧', 'kids', 7, { sad: 1, cx: 136, cy: 200, z: 1.9 }],
  ['我们给你们吹笛子，你们不跳舞', 'kids', 7, { play: 0, cx: 288, cy: 206, z: 1.9 }],
  ['约翰来了，不吃也不喝', 'river', 7, { open: 0, hush: 1, talk: 1, cx: 130, cy: 176, z: 1.5 }, { open: 0 }],
  ['耶稣来了，又吃又喝', 'table', 8, { point: 1, cx: 176, cy: 176, z: 1.3 }],
  ['说这话的人，本来是要骂他的', 'booth', 7, { cx: 200, cy: 180, z: 1.7 }],
  ['湖边的几个镇，他去得最多', 'night', 8, { lit: 0, cx: 200, cy: 140, z: 0.95 }],
  ['那里有个卖鱼的人', 'fish', 9, { x: 210, cx: 200, cy: 160, z: 1.2 }],
  ['那样的神迹要是行在推罗和西顿', 'sea', 8, { cx: 200, cy: 160, z: 1.1 }],
  ['天黑了，镇上家家点灯吃饭', 'night', 9, { lit: 1, cx: 200, cy: 156, z: 1.2 }],
  ['可是耶稣也赞美天父', 'speak', 7, { bow: 0, cx: 280, cy: 136, z: 1.3 }],
  ['路边坐着一个挑夫', 'porter', 8, { cx: 110, cy: 206, z: 2.2 }],
  ['所有劳苦、背着重担的人', 'porter', 6, { cx: 240, cy: 166, z: 1.4 }],
  ['挑夫转过头来', 'porter', 6, { look: 1, cx: 110, cy: 192, z: 2.4 }],
  ['你们要负起我的轭', 'yoke', 8, { cx: 180, cy: 176, z: 1.35 }],
  ['挑夫解开绳子', 'porter', 9, { drop: 1, x: 236, cx: 200, cy: 164, z: 1.35 }],
  ['约翰的学生回到了牢里', 'cell', 8, { vis: 1, tell: 1, look: 0, cx: 246, cy: 170, z: 1.7 }, { vis: 1, look: 0 }],
  ['约翰听了以后说了什么', 'cell', 7, { cx: 130, cy: 190, z: 2.2 }],
  ['请他从头再说一遍', 'cell', 9, { hear: 1, cx: 206, cy: 164, z: 1.25 }],
]);
export const BEATS = ROWS;

const kidc = (a, b) => robe(FOLK.child, a, b);
const MORE = { jd1: robe(FOLK.brother, '#8a7a5a', '#6a5c42'), jd2: robe(FOLK.elder, '#6f7f6a', '#54624f', { wrap: undefined, hair: '#6a5a4c', beard: '#6a5a4c' }), jd3: robe(FOLK.john, '#b98d5a', '#94703f', { sash: '#5a3a2a', hair: '#241a1a' }), river1: robe(FOLK.man, '#7f8fa0', '#61707f', { beard: '#5a4a40', hair: '#5a4a40', sash: '#e2d2ab' }), porter: robe(FOLK.man2, '#a8784a', '#835a34', { wrap: undefined, hair: '#241a1a', beard: '#241a1a', gown: 0 }), fisher: robe(FOLK.sailor2, '#4f8a8f', '#386a70', { sash: '#e0a85a' }), soft: robe(FOLK.john, '#a03f7f', '#7c2f62', { sash: '#f0b451', edge: '#f4cf7d', turban: '#f0d9a0' }), kid1: kidc('#d9704a', '#b35434'), kid2: kidc('#5f9f8a', '#46806c'), kid3: kidc('#8f7fc0', '#6d5f9a'), kid4: kidc('#e0a94a', '#b98534') };
const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, put, lens, cam, sky, flat, blaze } = S, { tone, block, loaf } = X.A;
  const br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, RIM = (a = 0.5) => ({ rim: a, rimC: LIGHT.rim }), low = { sit: 1, seat: 12, legs: 'cross' }, H = HILL.y;
  /** 牢里：约翰坐着，学生在铁栏外面 */
  function cell({ now, p }) {
    const v = cam(p, now), a = p.ask, t = p.tell, h = p.hear, vis = p.vis > 0.3; X.A.prison(v, now, { torch: 0.4 + 0.6 * p.vis, day: 0.2 + 0.25 * h });
    lens(v, 1, () => {
      const jx = vis ? lerp(136, 240, Math.max(a, h)) : 136, mv = jx > 140 && jx < 236, near = jx >= 236; if (mv) person('baptist', jx, 246, { face: 1, step: now * 5, nod: 0.1 }); else person('baptist', jx, near ? 248 : 244, { sit: 1, seat: 13, legs: 'cross', face: 1, breath: br(now), nod: near ? -0.12 : lerp(0.16, -0.28, p.look), h1: near ? [30, -44 + (a > 0.2 ? Math.sin(now * 2) * 3 : 0)] : [20, -28], rim: 0.35 * p.vis, rimC: '255,190,110' });
      if (!near && !mv) X.A.chainOf(70, 154, jx - 8, 226, 16);
      if (p.vis > 0.05) { g.save(); g.beginPath(); g.rect(294, 87, 74, 145); g.clip(); person('jd2', 366, 232, { face: -1, breath: br(now, 2), nod: 0.1, rim: 0.4, rimC: '255,190,110' }); person('jd1', 350, 234, { face: -1, breath: br(now, 3), nod: 0.14, h1: t < 0.1 && a < 0.1 ? [22, -62 + Math.sin(now * 2.2) * 3] : undefined }); person('jd3', 322, 236, { face: -1, breath: br(now, 4), nod: 0.16, h1: t > 0.1 ? [24, -66 + Math.sin(now * 1.7) * 3] : [18, -56], h2: [21, -62], rim: 0.5, rimC: '255,190,110' }); g.restore(); for (let n = 0; n < 8; n++) limb([[296 + n * 9.7, 88], [296 + n * 9.7, 230]], '#8a8590', 3.2); for (const y of [94, 158, 222]) limb([[293, y], [367, y]], '#6c6876', 5); }
    });
  }
  /** 往城里走；x 过了 300 = 走在前面搬石头修路的人 */
  function towns({ now, p, B }) {
    const v = cam(p, now), st = going(p, B, 'x', now), pre = p.x > 300; X.road(v, now, { time: 'day', city: 1, sunX: 110 });
    lens(v, 1, () => {
      if (pre) { X.jesus(130, 258, now, { h: LIGHT.stand, lean: 0.1 }); for (const [x, k] of [[386, 0.6], [410, 0.8], [252, 0.4]]) S.rock(x, 278, k); person('baptist', 296, 258, { face: 1, lean: 0.4, h1: [32, -26 + Math.sin(now * 2) * 4], h2: [26, -24], nod: 0.1 }); S.rock(338, 262, 0.9); return; }
      X.jesus(p.x, 258, now, { h: LIGHT.stand, lean: 0.14 }); person('peter', p.x - 50, 256, { step: st, breath: br(now, 1), ...RIM(0.4) }); person('john', p.x - 84, 260, { step: st && st + 1, breath: br(now, 2), ...RIM(0.3) }); for (const [w, x] of [['woman2', 356], ['elder', 390]]) person(w, x, 254, { face: -1, breath: br(now, x), h1: [20, -62] });
    });
  }
  /** 他在等的三样东西：斧头、木锨、火 */
  function mind({ now, p }) {
    const v = cam(p, now), a = ramp(p.u, 0, 0.3), b = ramp(p.u, 0.3, 0.62), c = ramp(p.u, 0.62, 1); S.wash(['#17142a', '#2a2138', '#4a2f3a']); lens(v, 1, () => {
      flat(240, '#241b2c'); S.fade(a, () => { glow(92, 180, 110, 0.35); limb([[92, 180], [126, 92]], '#a8794a', 7); poly([[60, 244], [68, 176], [112, 176], [122, 244]], '#6b4a34'); oval(90, 176, 22, 6, '#c39a68'); poly([[110, 84], [134, 92], [150, 112], [126, 130], [104, 108]], '#a9b4c2'); limb([[150, 112], [126, 130]], '#eef3f8', 3); });
      S.fade(b, () => { glow(204, 180, 100, 0.3); limb([[214, 246], [196, 128]], '#a8794a', 6); for (const u of [-14, -5, 4, 13]) limb([[196, 130], [193 + u, 116], [190 + u, 84]], '#c39a68', 4.4); for (let n = 0; n < 16; n++) { const q = frac(now * 0.25 + n / 16); oval(186 + RN[n] * 20 + q * 60, 96 - Math.sin(q * 3.14) * 34 + q * 90, 2.4, 1.6, n % 2 ? '#f0cf7a' : '#d9b060'); } });
      if (c > 0.02) { for (const u of [-1, 1]) limb([[318 - u * 26, 246], [318 + u * 26, 236]], '#5a3d2c', 9); blaze(318, 240, 54 * c, 92 * c, now, 1); }
    });
  }
  function palace({ now, p }) {
    const v = cam(p, now); X.supper(v, now, { table: 0, lit: 0.6 }); lens(v, 1, () => { poly([[96, -60], [128, -60], [118, 200], [84, 236]], '#7a2f4a'); poly([[320, -60], [288, -60], [298, 200], [332, 236]], '#7a2f4a'); box(110, 208, 196, 26, '#8a5a34', 4); box(104, 196, 208, 16, '#c2503f', 6); box(116, 182, 44, 18, '#f1e2c0', 7); X.lying('herod', 206, 196, {}); poly([[186, 188], [302, 190], [312, 222], [180, 220]], '#8f3f7f'); limb([[182, 219], [311, 221]], '#f0b451', 2.4); for (const x of [104, 303]) box(x, 224, 9, 24, '#d9a24a'); S.oil(352, 206, 1, now, 1); box(334, 206, 34, 6, '#7d5a3e'); limb([[351, 212], [351, 246]], '#7d5a3e', 5); });
  }
  function river({ now, p }) {
    const v = cam(p, now), o = p.open, h = p.hush > 0.5; X.jordan(v, now, { crowd: 14, torn: o, wade: () => { if (!h) X.jesus(222, JORDAN.bed, now, { h: LIGHT.stand }); person('baptist', h ? 196 : 172, JORDAN.bed, { face: h ? -1 : 1, nod: -0.24 * o, h1: h ? [20, -58] : [16, -60], breath: br(now) }); } });
    lens(v, 1, () => { if (o > 0.1) X.dove(222, lerp(40, 112, o), 0.8, now, o); if (h) { person('scribe', 58, JORDAN.bank, { face: 1, h1: [32, -72 + Math.sin(now * 3) * 2], breath: br(now, 1) }); person('man2', 22, JORDAN.bank, { face: 1, nod: 0.12, h1: [15, -76], h2: [10, -50], breath: br(now, 2) }); person('woman', -14, JORDAN.bank, { face: 1, breath: br(now, 3) }); } });
  }
  function meet({ now, p, B }) {
    const v = cam(p, now), st = going(p, B, 'x', now), a = p.ask; X.town(v, now, { time: 'day', open: 1, crowd: 10 });
    lens(v, 1, () => { for (const [w, x, y] of [['woman', 322, 246], ['deaf', 356, 250], ['elder', 390, 248]]) person(w, x, y, { face: -1, breath: br(now, x), ...RIM(0.3) }); X.jesus(272, 254, now, { h: LIGHT.stand, lean: -0.08 }); for (const [w, d] of [['jd2', -76], ['jd1', -40]]) person(w, p.x + d, 254, { face: 1, step: st && st + d, breath: br(now, d) }); person('jd3', p.x + 20, 260, { face: 1, step: st, breath: br(now, 6), nod: 0.22 * a, h1: a > 0.1 ? [22, -62 + Math.sin(now * 3) * 3] : undefined, h2: a > 0.1 ? [10, -44] : undefined, ...RIM(0.5) }); });
  }
  /** 病好了的人，在路上走来走去 */
  function healed({ now, p }) {
    const v = cam(p, now), x = 200 + Math.sin(now * 0.55) * 80, f = Math.cos(now * 0.55) >= 0 ? 1 : -1; X.town(v, now, { time: 'day', open: 0, crowd: 6 }); lens(v, 1, () => { person('jd3', 344, 250, { face: -1, breath: br(now, 6), nod: 0.04 }); person('jd1', 378, 254, { face: -1, breath: br(now, 5) }); limb([[x - f * 24, 198], [x + f * 24, 184]], '#8a5a34', 4.4); limb([[x - f * 27, 190], [x - f * 21, 207]], '#8a5a34', 4.4); person('bearer2', x, 262, { face: f, step: now * 7, h1: [16, -72], h2: [-8 + Math.sin(now * 7) * 8, -42] }); });
  }
  function mother({ now, p }) {
    const v = cam(p, now), k = p.see; X.town(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { box(150, 236, 44, 18, '#a48d78', 3); person('kid4', 222, 256, { k: 0.72, face: -1, breath: br(now, 2), nod: -0.12, h1: [18, -56] }); person('widowp', 172, 254, { sit: 1, seat: 20, face: 1, breath: br(now), lean: 0.16 * k, nod: 0.06, h1: [lerp(24, 40, k), -50], h2: [lerp(18, 34, k), -46], ...RIM(0.4) }); person('jd3', 322, 254, { face: -1, breath: br(now, 5) }); });
  }
  function back({ now, p }) {
    const v = cam(p, now); X.road(v, now, { time: 'dusk', sunX: 300 }); lens(v, 1, () => { S.palm(360, 244, 1.1, now); for (const [w, d] of [['jd2', -78], ['jd1', -44], ['jd3', 20]]) person(w, p.x + d, 256 + (d > 0 ? 5 : 0), { face: 1, step: now * 6 + d, breath: br(now, d), nod: d > 0 ? 0.12 : 0, h1: d > 0 ? [20, -54 + Math.sin(now * 4) * 2] : undefined }); });
  }
  function speak({ now, p }) {
    const v = cam(p, now); X.hillside(v, now, { time: 'day', crowd: 30, lake: 1 }); lens(v, 1, () => { X.jesus(286, H(286) + 6, now, { h: LIGHT.stand, lean: -0.06 }); person('peter', 334, H(334) + 6, { face: -1, breath: br(now, 7), ...RIM(0.4) }); for (const [w, x, y] of [['elder', -30, 4], ['woman2', 8, 2], ['man2', 52, 6], ['river1', 98, 10], ['woman', 146, 6], ['farmer', 186, 4]]) { const m = w === 'river1'; person(w, x, H(x) + y, { ...low, face: 1, breath: br(now, x), nod: m ? 0.42 * p.bow : -0.04, h1: m && p.bow > 0.5 ? [16, -46] : undefined, ...RIM(0.25) }); } });
  }
  /** 风里的芦苇都往一边倒，水里站着的那个人没有倒 */
  function reeds({ now, p }) {
    const v = cam(p, now), w = 15 + 9 * Math.sin(now * 1.1); X.jordan(v, now, { crowd: 0, wade: () => person('baptist', 226, JORDAN.bed, { face: -1, h1: [24, -74], h2: [12, -48], breath: br(now) }) });
    lens(v, 1, () => { for (let n = 0; n < 34; n++) { const x = n < 20 ? 40 + n * 7.4 : 268 + (n - 20) * 12, h = 66 + RN[n] * 54, y = 272 + RN[n + 40] * 14, d = w * (0.8 + 0.5 * RN[n + 80]) * (h / 80); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 0.3, y - h * 0.6, x + d * 1.7, y - h); g.strokeStyle = n % 2 ? '#7f9448' : '#667c3c'; g.lineWidth = 2.8; g.lineCap = 'round'; g.stroke(); put(x + d * 1.7, y - h, 1, () => oval(0, -6, 3, 9, '#8a5a34'), 0.35 + d * 0.012); } for (let n = 0; n < 5; n++) { const q = frac(now * 0.35 + n / 5); limb([[-60 + q * 540, 96 + n * 22], [-30 + q * 540, 94 + n * 22]], 'rgba(255,255,255,.4)', 2); } });
  }
  function court({ now, p }) { const v = cam(p, now); X.A.audience(v, now, {}); lens(v, 1, () => { poly([[186, 180], [178, 170], [166, 236], [118, 258], [96, 260], [170, 262], [196, 246]], '#c65f9f'); limb([[96, 260], [170, 262]], '#f4cf7d', 2.4); person('soft', 196, 250, { face: 1, breath: br(now), h1: [28, -78 + Math.sin(now * 1.2) * 2], h2: [12, -46] }); person('servant', 270, 250, { face: -1, breath: br(now, 1), h1: [30, -56], h2: [26, -52] }); box(226, 192, 28, 4, '#e0b050', 1); X.cup(239, 192, 0.7); }); }
  /** 街市：左边一群玩，右边一群坐着不动 */
  function kids({ now, p }) {
    const v = cam(p, now), s = p.sad > 0.5, act = p.play > 0.5, q = Math.abs(Math.sin(now * 4)); sky('day', v, now, { sun: [80, 14, 15], hills: ['#a5a08c', '#94936a'], y: 176 }); lens(v, 0.7, () => { box(-1600, 200, 3600, 900, '#c9b084'); for (let n = -9; n < 16; n++) block(n * 74, 212, 70, 60 + RN[n + 20] * 34, { seed: n + 20 }); });
    lens(v, 1, () => { flat(228, '#cdb283'); const f = 256;
      if (!s) { person('kid1', 86, f, { k: 0.76, face: 1, h1: [21, -77 + q * 2], h2: [15, -78], breath: br(now) }); limb([[97, f - 63], [121, f - 55]], '#7a4a2a', 3.4); person('kid3', 136, f + 2 - q * 7, { k: 0.74, face: 1, h1: [14, -96], h2: [-12, -94], step: now * 6 }); person('kid4', 176, f - 2 - (1 - q) * 7, { k: 0.7, face: -1, h1: [14, -96], h2: [-12, -94], step: now * 6 + 1 }); }
      else for (const [w, x, n] of [['kid1', 88, 0], ['kid3', 130, 1], ['kid4', 170, 2]]) { const m = Math.sin(now * 5 + n) * 4; person(w, x, f, { k: 0.75, face: n === 2 ? -1 : 1, nod: 0.3, lean: 0.16, h1: [13, -62 - m], h2: [10, -58 + m] }); }
      person('kid2', 266, f, { ...low, k: 0.78, face: act ? -1 : 1, nod: 0.06, h1: [20, -32], h2: [17, -28] }); person('boy', 302, f + 3, { ...low, k: 0.74, face: -1, nod: 0.16, h1: [16, -44] }); person('girl', 336, f - 2, { ...low, k: 0.74, face: act ? -1 : 1, nod: 0.05 }); });
  }
  function table({ now, p }) {
    const v = cam(p, now), f = HOUSE.floor; X.house(v, now, { time: 'dusk', lit: 0.8 }); lens(v, 1, () => { g.save(); g.beginPath(); g.rect(0, 100, 62, 142); g.clip(); person('scribe2', 30, f - 2, { face: 1, breath: br(now, 1), h1: [lerp(14, 30, p.point), lerp(-44, -76, p.point)] }); g.restore(); X.jesus(200, f + 4, now, { h: LIGHT.sit + 12 }); for (const [w, x, d] of [['levi', 146, 1], ['taxman', 254, -1], ['taxman2', 292, -1], ['magdalene', 108, 1]]) person(w, x, f + 6, { ...low, face: d, breath: br(now, x), h1: [24, -32], ...RIM(0.45) }); poly([[84, 254], [316, 254], [330, 268], [70, 268]], '#a5764a'); box(70, 268, 260, 5, '#7d5436', 1); for (const x of [104, 172, 236, 300]) loaf(x, 262, 0.85); for (const x of [138, 206, 270]) X.cup(x, 263, 0.8); });
  }
  /** 税关里，两个收税的 */
  function booth({ now, p }) {
    const v = cam(p, now); X.lake(v, now, { boat: 0, nets: 0 }); lens(v, 1, () => { for (const x of [96, 304]) limb([[x, 250], [x, 116]], '#6b4a32', 6); for (let n = 0; n < 8; n++) poly([[80 + n * 30, 128], [92 + n * 27, 100], [92 + (n + 1) * 27, 100], [80 + (n + 1) * 30, 128]], n % 2 ? '#efdcb4' : '#b8503f'); for (const x of [146, 238]) box(x, 228, 28, 26, '#7d5a3e', 2); person('taxman', 160, 254, { sit: 1, seat: 26, face: 1, breath: br(now), h1: [30, -62 + Math.sin(now * 2.4) * 4], lean: 0.1 }); person('taxman2', 252, 254, { sit: 1, seat: 26, face: -1, breath: br(now, 2), h1: [20, -50], nod: -0.08 }); box(178, 218, 56, 7, '#a87c50', 2); for (const x of [184, 222]) box(x, 224, 6, 30, '#6b4a32'); for (let n = 0; n < 4; n++) oval(192 + n * 9, 216 - (n % 2) * 3, 5, 2, '#c9ced4'); });
  }
  function fish({ now, p, B }) {
    const v = cam(p, now), k = p.x, st = going(p, B, 'x', now); X.town(v, now, { time: 'day', open: 1, crowd: 8 }); lens(v, 1, () => {
      person('woman', k - 60, 250, { face: 1, step: st, h1: [20, -84], breath: br(now, 1) }); person('paralytic', k, 254, { face: 1, step: st, h1: [12, -90], h2: [6, -46], breath: br(now) }); put(k + 6, 168, 1, () => { oval(-28, 0, 8, 8, '#a88650'); box(-28, -8, 58, 16, '#c4a166', 4); oval(30, 0, 5, 8, '#9c7c49'); });
      const c = Math.max(0, Math.sin(now * 3)); person('fisher', 338, 262, { face: -1, breath: br(now, 2), nod: st ? 0 : 0.2, h1: st ? [14, -46] : [24, -54 - c * 8] }); box(292, 222, 92, 8, '#a87c50', 2); for (const x of [300, 372]) box(x, 230, 6, 30, '#6b4a32'); for (let n = 0; n < 6; n++) X.fish(306 + n * 13, 218 - (n % 2) * 4, 0.8, 0.1); });
  }
  /** 湖边的镇子：白天 → 夜里家家点灯 */
  function night({ now, p }) {
    const v = cam(p, now), n0 = p.lit > 0.5, t = n0 ? 'night' : 'day'; sky(t, v, now, { sun: [320, 22, 13], hills: n0 ? ['#262c58', '#1f2450'] : ['#a89a8c', '#96826e'], y: 176 }); lens(v, 0.6, () => { flat(186, n0 ? '#27386a' : '#4a9ab8'); X.ripples(190, 214, now, t, 0.5, 24); poly([[-1500, 900], [-1500, 210], [0, 206], [140, 212], [420, 204], [1900, 214], [1900, 900]], tone('#b8a878', t)); });
    lens(v, 1, () => { poly([[-1500, 900], [-1500, 226], [100, 232], [500, 226], [1900, 230], [1900, 900]], tone('#a99768', t)); for (let r = 0; r < 2; r++) for (let n = -7; n < 14; n++) block(n * 62 + r * 28, 226 + r * 32, 54, 36 + RN[n + 30 + r * 9] * 22, { c: '#9a8f88', time: t, seed: n + 30 + r * 7, lit: n0 ? cl(ramp(p.lit, 0.4, 1) * 1.6 - RN[n + 60] * 0.6) : 0 }); if (n0) for (let n = 0; n < 7; n++) glow(-20 + n * 70, 232, 34, 0.5); });
  }
  /** 海边的外族城：披着麻布坐在地上的人 */
  function sea({ now, p }) {
    const v = cam(p, now); X.A.voyage(v, now, { storm: 0, time: 'day', coast: 0 }); lens(v, 1, () => { X.A.swell(now, 0, 'day'); poly([[-1500, 900], [-1500, 246], [30, 238], [120, 220], [320, 222], [372, 246], [1900, 256], [1900, 900]], '#c2a884'); for (let n = 0; n < 6; n++) block(104 + n * 38, 232, 36, 46 + RN[n + 3] * 40, { c: '#e2d2b0', seed: n + 3 }); box(90, 226, 254, 14, '#cdb28a'); for (const [w, x, f] of [['leperwell', 96, 1], ['widowp', 152, 1], ['leperwell', 252, -1], ['mourner', 308, -1]]) { oval(x, 270, 34, 5, '#9a8f88'); person(w, x, 268, { ...low, face: f, k: 0.9, nod: 0.36 + 0.06 * Math.sin(now * 1.6 + x), h1: [20, -40] }); } });
  }
  function porter({ now, p, B }) {
    const v = cam(p, now), free = p.drop > 0.08, up = free ? 1 : 0, st = free ? going(p, B, 'x', now) : null, x = free ? p.x : 96; X.road(v, now, { time: 'dusk', city: 1, sunX: 330 }); lens(v, 1, () => {
      X.jesus(306, 256, now, { h: LIGHT.stand, lean: -0.1 }); S.rock(92, 262, 1.1); if (!up) { limb([[60, 232], [78, 204], [118, 202], [134, 232]], '#7a5a34', 2.2); }
      person('porter', x, 260, { face: 1, sit: up ? 0 : 1, seat: 24, step: st, breath: br(now) * 1.6, lean: up ? 0.04 : 0.22 - 0.14 * p.look, nod: up ? -0.06 : lerp(0.34, -0.1, p.look), h1: up ? undefined : [22, -34], ...RIM(0.5 * Math.max(p.look, up)) }); if (!up) limb([[72, 207], [122, 201]], '#8a5a34', 5); else limb([[66, 272], [140, 276]], '#8a5a34', 5);
      for (const u of [-36, 38]) put(96 + u, 270, 1, () => { poly([[-19, 0], [-22, -26], [-12, -37], [12, -37], [22, -26], [19, 0]], '#b98a4e'); limb([[-21, -24], [21, -24]], '#7a5a34', 2.4); limb([[-20, -10], [20, -10]], '#7a5a34', 2.4); limb([[0, -37], [0, 0]], '#7a5a34', 2.4); }); });
  }
  /** 一副轭，两头牛并排走 */
  function yoke({ now, p }) {
    const v = cam(p, now), ox = (x, y, c, d) => put(x, y, 1, () => { const q = Math.sin(now * 3 + x); for (const [u, m] of [[-26, 1], [-18, -1], [18, -1], [27, 1]]) limb([[u, -26], [u + q * m * 4, -13], [u + q * m * 6, 0]], m > 0 ? c : d, 7); limb([[-36, -44], [-46, -30], [-44, -16]], d, 3); oval(0, -38, 38, 17, c); oval(24, -42, 17, 15, c); limb([[39, -50], [32, -46]], d, 4); oval(48, -46, 12, 10, c); oval(57, -42, 7, 6, '#d9bfa0'); limb([[44, -54], [48, -65], [57, -68]], '#efe4cc', 4); oval(49, -49, 1.5, 1.5, '#2a1c1a'); });
    X.road(v, now, { time: 'dusk', sunX: 300 }); lens(v, 1, () => { limb([[232, 210], [120, 240], [66, 262]], '#8a5a34', 5); ox(208, 246, '#8a5f43', '#6b4632'); ox(192, 268, '#b08058', '#8a6040'); limb([[212, 216], [240, 190]], '#7a4a2a', 10); limb([[212, 214], [240, 188]], '#a87444', 6); limb([[208, 218], [206, 246]], '#7a4a2a', 4); person('farmer', 74, 272, { face: 1, step: now * 4, h1: [22, -46], breath: br(now) }); });
  }
  return named(START, { towns, cell, mind, palace, river, meet, healed, mother, back, speak, reeds, court, kids, table, booth, fish, night, sea, porter, yoke });
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
