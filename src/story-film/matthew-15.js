// 《马太福音》第 15 章，「讲成故事」：彼得的手没有洗，挨了一顿说；后来一个外族母亲跟在他们后面喊了一路，不肯走。耶稣只画成一团光。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { BOAT, GOSPEL_FOLK, HILL, HOUSE, LAKE, LIGHT, TOWN, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 150, z: 1 };
const START = {
  shore: { ...C, ph: 0, ask: 0, look: 0 }, shoreLate: { ...C, ph: 1, ask: 0, look: 0 }, home: { ...C, bag: 0, up: 0 },
  call: { ...C, off: 0, back: 0 }, blindway: { ...C, x: 60, fall: 0 }, talk: { ...C, eat: 0 }, gossip: { ...C, x: -30, hear: 0 },
  north: { ...C, w: -60 }, chase: { ...C, w: 96 }, halt: { ...C, w: 84, beg: 0, away: 0, give: 0, stop: 0 }, haltGive: { ...C, w: 84, beg: 1, away: 0, give: 0, stop: 1 }, crumbs: { ...C }, girl: { ...C, wake: 0 }, homeward: { ...C, x: 220 },
  hill: { ...C, come: 0, heal: 0, joy: 0 }, feed: { ...C, call: 0, seven: 0, broke: 0, full: 0, found: 0 }, landing: { ...C, bx: 420 },
};
export const BEATS = chain(START, [
  ['几个门徒坐在湖边', 'shore', 7, { cx: 236, cy: 172, z: 1.35 }],
  ['一道影子落在饼上', 'shore', 6, { ph: 1, cx: 150, cy: 168, z: 1.45 }],
  ['只问耶稣', 'shore', 7, { ask: 1, cx: 190, cy: 150, z: 1 }],
  ['摇桨磨破了皮', 'shore', 7, { look: 1, cx: 184, cy: 208, z: 3 }],
  ['耶稣反过来问他们', 'shore', 7, { ask: 0, look: 0, cx: 236, cy: 160, z: 1.2 }],
  ['儿子照规矩洗手', 'home', 7, { cx: 200, cy: 152, z: 1.05 }],
  ['家里有一袋钱', 'home', 7, { bag: 1, cx: 228, cy: 160, z: 1.6 }],
  ['袋子放回了架子上', 'home', 6, { up: 1, cx: 292, cy: 146, z: 1.9 }],
  ['把上帝的话作废了', 'shoreLate', 6, { cx: 260, cy: 166, z: 1.5 }],
  ['他又念了以赛亚的话', 'shoreLate', 7, { cx: 76, cy: 164, z: 2 }],
  ['那几个人一动不动地站着', 'shoreLate', 6, { cx: 160, cy: 176, z: 1.6 }],
  ['耶稣把旁边的人群叫过来', 'call', 6, { cx: 200, cy: 146, z: 0.92 }],
  ['进到嘴里的，不能使人不洁净', 'call', 6, { cx: 216, cy: 158, z: 1.5 }],
  ['从耶路撒冷来的人走开了', 'call', 7, { off: 1, cx: 170, cy: 154, z: 1.1 }],
  ['彼得回头看了好几次', 'call', 6, { back: 1, cx: 286, cy: 160, z: 2 }],
  ['后面那个把手搭在', 'blindway', 7, { x: 150, cx: 180, cy: 160, z: 1.15 }],
  ['前面那个也看不见', 'blindway', 7, { x: 186, fall: 1, cx: 236, cy: 186, z: 1.6 }],
  ['彼得想来想去', 'talk', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['耶稣从吃的东西讲起', 'talk', 7, { cx: 214, cy: 162, z: 1.6 }],
  ['第三个人正提着水罐走过来', 'gossip', 8, { x: 58, hear: 1, cx: 142, cy: 162, z: 1.35 }],
  ['耶稣一样一样数下去', 'talk', 7, { cx: 180, cy: 146, z: 0.88 }],
  ['那半块饼还攥在手里', 'talk', 6, { eat: 1, cx: 172, cy: 172, z: 2.5 }],
  ['走进了外族人的地方', 'north', 7, { cx: 210, cy: 146, z: 0.92 }],
  ['彼得正觉得清静', 'north', 6, { w: 70, cx: 170, cy: 154, z: 1.15 }],
  ['是一个迦南妇人', 'chase', 6, { cx: 96, cy: 162, z: 2.1 }],
  ['却一句话也不回答她', 'chase', 6, { cx: 244, cy: 158, z: 1.5 }],
  ['他往前走，她就在后面跟着', 'chase', 9, { cx: 196, cy: 142, z: 0.8 }],
  ['路边的人都停下来看', 'halt', 7, { cx: 230, cy: 158, z: 1.35 }],
  ['我被派来，只是到', 'halt', 6, { stop: 1, cx: 262, cy: 152, z: 1.15 }],
  ['彼得等着她转身回去', 'halt', 6, { cx: 100, cy: 164, z: 1.9 }],
  ['从门徒中间挤过去', 'halt', 6, { beg: 1, cx: 240, cy: 170, z: 1.5 }],
  ['拿儿女的饼丢给小狗', 'halt', 7, { cx: 230, cy: 146, z: 0.95 }],
  ['彼得把眼睛转开了', 'halt', 6, { away: 1, cx: 186, cy: 158, z: 2.1 }],
  ['她还跪在那里', 'halt', 7, { cx: 264, cy: 192, z: 2.5 }],
  ['一张大桌子', 'crumbs', 7, { cx: 206, cy: 208, z: 1.9 }],
  ['你的信心真大', 'haltGive', 7, { give: 1, cx: 286, cy: 172, z: 1.75 }],
  ['一个女孩坐了起来', 'girl', 7, { wake: 1, cx: 232, cy: 176, z: 1.7 }],
  ['母亲还没有看见', 'homeward', 7, { x: -30, cx: 120, cy: 154, z: 1.05 }],
  ['上了山，坐在那里', 'hill', 6, { cx: 232, cy: 142, z: 0.95 }],
  ['山路上又来了人', 'hill', 7, { come: 1, cx: 170, cy: 158, z: 1.2 }],
  ['拐杖丢在草里', 'hill', 7, { heal: 1, cx: 160, cy: 186, z: 1.9 }],
  ['蹲在一朵红花前面', 'hill', 7, { cx: 88, cy: 206, z: 2.8 }],
  ['大家看得很惊奇', 'hill', 7, { joy: 1, cx: 180, cy: 146, z: 0.9 }],
  ['就这样过了三天', 'feed', 6, { cx: 180, cy: 146, z: 0.88 }],
  ['耶稣把门徒叫过来', 'feed', 6, { call: 1, cx: 276, cy: 158, z: 1.4 }],
  ['门徒往四面看', 'feed', 7, { cx: 150, cy: 140, z: 0.8 }],
  ['七个，还有几条小鱼', 'feed', 7, { seven: 1, cx: 234, cy: 192, z: 2.2 }],
  ['耶稣叫人群坐在地上', 'feed', 7, { broke: 1, cx: 292, cy: 156, z: 1.5 }],
  ['饼从这双手传到那双手', 'feed', 8, { cx: 92, cy: 206, z: 2.2 }],
  ['光男人就有四千', 'feed', 6, { cx: 90, cy: 140, z: 0.78 }],
  ['装满了七个筐子', 'feed', 6, { full: 1, cx: 246, cy: 178, z: 1.35 }],
  ['彼得在草里又找到一小块', 'feed', 7, { found: 1, cx: 214, cy: 208, z: 3 }],
  ['船还没有靠岸', 'landing', 8, { bx: 320, cx: 170, cy: 150, z: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, son: { ...GOSPEL_FOLK.jbrother2 }, sadducee: { ...GOSPEL_FOLK.scribe2, top: '#a8783f', cloth: '#a8783f', shade: '#83592c', turban: '#efe4c8', wrap: undefined, edge: '#f4cf7d' } }), X = gospelStage(S, K);
  const { poly, limb, box, oval, glow, put, lens, person, cam } = S, { tone, crowd, loaf } = X.A;
  const RIM = { rim: 0.55, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, W1 = (n) => ((n % 1) + 1) % 1, wr = (n, m) => ((n % m) + m) % m;
  const ground = (w, x, y, now, o = {}) => person(w, x, y, { sit: 1, seat: 12, legs: 'cross', breath: br(now, x), ...o });
  const half = (x, y, k = 1, f = 1) => put(x, y, k, () => { g.beginPath(); g.ellipse(0, 0, 11, 6.5, 0, -1.57, 1.57); g.closePath(); g.fillStyle = '#cf9550'; g.fill(); limb([[0, -6], [1.4, -2], [-0.8, 2], [0, 6]], '#f6e3b8', 2.4); }, 0, f);

  // ── 湖边 ──
  const LAW = [['pharisee', 24], ['scribe', 62], ['scribe2', 100]];
  function shore({ now, p, B }) {
    const v = cam(p, now), f = LAKE.floor, q = p.ph, on = B.set === 'shore' && q < 0.97 && q > 0.01, a = p.ask, l = p.look; X.lake(v, now, { nets: 0, far: 2 });
    lens(v, 1, () => {
      X.jesus(322, f, now, { h: LIGHT.sit, bright: 1 });
      ground('john', 272, f + 4, now, { face: -1, h1: [24, -34], ...RIM }); loaf(247, f - 28, 0.6); ground('andrew', 228, f + 2, now, { face: -1, h1: [18, -48 + Math.max(0, Math.sin(now * 3)) * 3 * (1 - q)], nod: 0.1 }); half(211, f - 47, 0.7, -1);
      X.basket(296, f + 22, 0.8, { loaf: 3, fish: 1 });
      LAW.forEach(([w, x], n) => person(w, lerp(x - 260, x, q), f - 2 + n * 2, { face: 1, step: on ? now * 6 + n : null, breath: br(now, n), lean: 0.05 * a, h1: n === 2 ? [lerp(16, 38, a), lerp(-50, -76, a)] : [18, -50], h2: n === 2 ? null : [16, -46], nod: n === 2 ? 0 : 0.08 }));
      if (q > 0.6) poly([[108, f + 3], [122, f - 2], [212, f + 8], [206, f + 22], [150, f + 18]], `rgba(60,34,40,${0.3 * ramp(q, 0.6, 1)})`);
      ground('peter', 184, f + 6, now, { face: -1, nod: 0.3 * l + 0.1 * q, h1: l > 0.4 ? [24, -38] : [22, -50], h2: l > 0.4 ? [31, -30] : null }); half(184 - (l > 0.4 ? 33 : 24), f + 6 - (l > 0.4 ? 32 : 52), 0.8, -1);
      if (l > 0.3) for (let n = 0; n < 5; n++) oval(158 + n * 2.6 + RN[n] * 2, f - 31 + RN[n + 5] * 4, 0.8, 0.7, `rgba(70,44,36,${l})`);
    });
  }
  /** 儿子把那袋钱放回架子上 */
  function home({ now, p }) {
    const v = cam(p, now), b = p.bag, u = p.up, sx = lerp(214, 274, u), mv = u > 0.03 && u < 0.97; X.bethany(v, now, { time: 'dusk', lit: 0.8, fire: 0.5 });
    lens(v, 1, () => {
      box(292, 132, 66, 6, '#8a5d3f', 1); for (const x of [298, 350]) limb([[x, 138], [x, 146]], '#6b452f', 3); S.jar(346, 132, 0.6, '#b8683c');
      X.A.table(196, 242, 60, 'dusk'); X.basin(196, 219, 0.72, now); X.towel(222, 219, 0.6);
      ground('motherlaw', 96, 246, now, { face: 1, nod: 0.12, h1: [24, -30], h2: [18, -28] }); put(120, 214, 1, () => { poly([[-11, -6], [11, -6], [6, 3], [-6, 3]], '#a8683c'); oval(0, -6, 11, 2.8, '#4f3022'); });
      const back = u > 0.4 && !mv ? 1 : u > 0.02 ? 1 : -1, wash = b < 0.3, hx = u > 0.75 ? 34 : 28, hy = u > 0.75 ? -104 : wash ? -42 + Math.sin(now * 3) * 2 : -58;
      person('son', sx, 238, { face: back, step: mv ? now * 6 : null, h1: wash ? [22 + Math.sin(now * 3) * 3, hy] : [hx, hy], h2: wash ? [17 - Math.sin(now * 3) * 3, -40] : null, lean: wash ? 0.2 : 0, nod: wash ? 0.16 : 0.06, breath: br(now, 2) });
      if (wash) for (let n = 0; n < 5; n++) { const t = W1(now * 1.2 + n / 5); oval(192 + n * 3 - 6, 200 + t * 9, 1.4, 2, `rgba(170,214,226,${1 - t})`); }
      if (!wash) put(sx + back * (hx + 3), 238 + hy + 6, 1, () => { poly([[-5, -9], [5, -9], [10, 7], [0, 12], [-10, 7]], '#a87c3c'); limb([[-6, -8], [6, -8]], '#6d3f28', 2.4); limb([[-5, 3], [5, 3]], '#d9ae6c', 1.6); });
    });
  }
  /** 人群围过来；耶路撒冷来的人走开 */
  function call({ now, p, B }) {
    const v = cam(p, now), f = LAKE.floor, o = p.off, b = p.back; X.lake(v, now, { boat: 0, nets: 0, time: 'noon', far: 2 });
    lens(v, 0.9, () => { crowd(-340, 60, 224, 14, now, { k: 1.25, seed: 14, spread: 9, face: 1, time: 'noon' }); crowd(360, 640, 226, 10, now, { k: 1.25, seed: 61, spread: 9, face: -1, time: 'noon' }); });
    lens(v, 1, () => {
      X.jesus(232, f, now, { h: 106 }); for (const [w, x, y, k] of [['woman2', 122, f + 4, 1], ['boy', 146, f + 8, 0.7], ['shepherd', 92, f, 1]]) person(w, x, y, { k, face: 1, breath: br(now, x), h1: w === 'woman2' ? [18, -46] : null });
      LAW.forEach(([w, x], n) => person(w, lerp(x - 62, x - 330, o), f + 8 + n * 2, { face: o > 0.03 ? -1 : 1, step: o > 0.03 && o < 0.97 ? now * 6 + n : null, breath: br(now, n), nod: 0.06 }));
      const hush = ramp(o, 0.3, 0.9) * (1 - b); person('peter', 282, f + 4, { face: b > 0.4 ? 1 : -1, nod: b > 0.4 ? -0.05 : 0.08, lean: 0.12 * hush, breath: br(now, 3), h1: b > 0.4 ? [14, -78] : [20, -50], ...RIM });
      person('john', 316, f, { face: -1, breath: br(now, 4), lean: 0.1 * hush, h1: hush > 0.4 ? [16, -82] : null, ...RIM }); person('andrew', 350, f + 5, { face: -1, breath: br(now, 5) });
    });
  }
  /** 瞎子领瞎子 */
  function blindway({ now, p, B }) {
    const v = cam(p, now), f = 246, q = p.fall, on = q < 0.45 && Math.abs((B.p.x ?? p.x) - p.x) > 1.2, x = p.x; X.road(v, now, { time: 'day' });
    lens(v, 1, () => {
      const px = 252; poly([[px - 40, f - 4], [px - 18, f - 9], [px + 26, f - 8], [px + 46, f - 2], [px + 40, f + 6], [px + 18, f + 11], [px - 20, f + 10], [px - 44, f + 3]], '#8a6a48'); poly([[px - 34, f - 3], [px - 16, f - 7], [px + 24, f - 6], [px + 40, f - 1], [px + 34, f + 4], [px + 16, f + 7], [px - 18, f + 7], [px - 37, f + 2]], '#3a2826');
      const a = ramp(q, 0.55, 0.85), c = ramp(q, 0.7, 1); g.save(); g.beginPath(); g.rect(-1600, -900, 3600, 900 + f + 4); if (a > 0.02) g.clip();
      const lx = lerp(x + 24, px - 8, a), ly = f + 1 + a * 62, bx = lerp(x - 14, px - 26, c), by = f + 2 + c * 40;
      person('hired', bx, by, { face: 1, step: on ? now * 4.4 + 1 : null, h1: [30, -78], h2: c > 0.2 ? [26, -96] : null, lean: 0.06 + 0.28 * c, breath: br(now, 1) });
      person('blind', lx, ly, { face: 1, step: on ? now * 4.4 : null, h1: a > 0.2 ? [22, -108] : [30, -56], h2: a > 0.2 ? [-18, -100] : null, lean: 0.05 + 0.2 * a, nod: -0.06, breath: br(now) }); if (a < 0.2) limb([[lx + 30, ly - 58], [lx + 46, f - 2 + Math.sin(now * 4.4) * 3]], '#8a5a34', 3);
      g.restore(); if (a > 0.1) { limb([[px + 26, f - 14], [px + 66, f - 6]], '#8a5a34', 3); poly([[px - 37, f + 2], [px - 18, f + 7], [px + 16, f + 7], [px + 34, f + 4], [px + 40, f + 6], [px + 18, f + 12], [px - 20, f + 11], [px - 44, f + 3]], '#a5825a'); for (let n = 0; n < 7; n++) { const t = W1(now * 0.5 + n / 7); oval(px - 40 + n * 13, f - 4 - t * 22, 6 + t * 6, 3 + t * 3, `rgba(226,200,156,${0.5 * (1 - t)})`); } }
    });
  }
  /** 傍晚坐在路边，彼得问那句话 */
  function talk({ now, p }) {
    const v = cam(p, now), e = p.eat, f = 250; X.road(v, now, { time: 'dusk' });
    lens(v, 1, () => {
      X.olive(-20, 238, 1.2, now, 'dusk'); X.jesus(256, f - 2, now, { h: LIGHT.sit + 4 }); ground('james', 306, f, now, { face: -1, ...RIM }); ground('john', 346, f + 4, now, { face: -1, h1: [14, -56], nod: 0.1 });
      ground('andrew', 122, f - 2, now, { face: 1, nod: 0.08 }); const m = e > 0.5 ? Math.max(0, Math.sin(now * 3)) : 0;
      ground('peter', 186, f + 4, now, { face: 1, nod: e > 0.5 ? 0.02 : 0.1, h1: e > 0.5 ? [16, -56 - m * 2] : [26, -46], h2: e > 0.5 ? null : [20, -34], ...RIM }); half(186 + (e > 0.5 ? 18 : 23), f + 4 - (e > 0.5 ? 57 + m * 2 : 35), 0.8); if (e > 0.5) for (let n = 0; n < 4; n++) { const t = W1(now * 0.8 + n / 4); oval(204 + n * 2, f - 46 + t * 36, 1.2, 1, `rgba(236,200,140,${1 - t})`); }
    });
  }
  /** 井边说坏话的两个人 */
  function gossip({ now, p, B }) {
    const v = cam(p, now), f = TOWN.floor, h = ramp(p.hear, 0.6, 1), on = Math.abs(B.p.x - p.x) > 1.5; X.town(v, now, { crowd: 0 });
    lens(v, 1, () => {
      S.well(214, f + 2, 1.05); person('hired2', 172, f + 4, { face: 1, lean: 0.12, breath: br(now), nod: 0.05 });
      person('taxman2', 250, f + 6, { face: -1, lean: 0.24, h1: [15, -76], breath: br(now, 2), nod: 0.05 });
      person('girl', p.x, f + 8, { k: 0.96, face: 1, step: on ? now * 5 : null, nod: 0.3 * h, h1: [16, -40], h2: [14, -36], breath: br(now, 3) }); S.jar(p.x + 17, f - 18, 0.72, '#b8683c');
    });
  }

  // ── 往北，海边的路 ──
  /** 外族人的海边：sc 往前走了多远 */
  function coast(v, now, { time = 'day', sc = 0 } = {}) {
    S.sky(time, v, now, { sun: time === 'day' ? [330, 14, 15] : [330, 130, 20], hills: null }); const sea = tone('#3f8fae', time);
    lens(v, 0.3, () => { box(-1600, 160, 3600, 900, sea); X.ripples(163, 200, now, time, 0.5, 34); for (const [x, k] of [[40, 0.3], [300, 0.22], [470, 0.3]]) X.boat(x + Math.sin(now * 0.12 + x) * 8, 172, k, { sail: 1, now, time });
      poly([[-1500, 200], [-1500, 128], [-300, 132], [-120, 140], [-30, 152], [30, 166], [70, 200]], tone('#b3a27c', time)); for (let n = 0; n < 9; n++) X.A.block(-330 + n * 36, 146 + n * 1.2, 32, 22 + RN[n + 6] * 20, { time, seed: n }); for (let n = 0; n < 5; n++) X.A.pillar(-150 + n * 11, 142, 40, 5, '#f1e6cc', time); box(-157, 98, 58, 6, tone('#c96a4c', time)); });
    lens(v, 0.6, () => { S.ridge(204, 12, tone('#9fa565', time), 0.012, 3); });
    lens(v, 0.8, () => { for (let n = 0; n < 9; n++) { const x = wr(-700 + n * 300 - sc * 0.8 + 900, 2700) - 900; if (n % 3 === 2) { S.house(x, 222, 1.25, 0, tone('#e2c9a0', time), tone('#bf9f74', time)); S.house(x + 74, 224, 1, 0, tone('#d8bd92', time), tone('#b3946a', time)); S.palm(x - 56, 224, 0.8, now); } else X.olive(x, 222, 0.82 + RN[n] * 0.2, now, time); } });
    lens(v, 1, () => { S.flat(226, tone('#b3ae6a', time)); box(-1600, 236, 3600, 36, tone('#e0c79a', time)); limb([[-1600, 236], [1900, 236]], tone('#a89660', time), 2.4); for (let n = 0; n < 54; n++) { const x = wr(RN[n] * 2400 - sc, 2400) - 800; oval(x, 241 + RN[n + 60] * 27, 4 + RN[n + 90] * 9, 1.5 + RN[n + 90], tone(n % 2 ? '#c4a878' : '#ecd9b2', time)); limb([[x + 30, 288 + (n % 4) * 6], [x + 31 + Math.sin(now + n), 277 + (n % 4) * 6]], tone('#8f9450', time), 2); } });
  }
  const PACK = [['andrew', 176, 0], ['john', 212, 3], ['peter', 256, 1]];
  const plead = (x, y, now, o = {}) => person('foreign', x, y, { face: 1, breath: br(now, 7) * 2, h1: [30, -84 + Math.sin(now * 5) * 4], h2: [26, -66], lean: 0.12, ...o });
  function north({ now, p, B }) {
    const v = cam(p, now), sc = now * 46, w = p.w; coast(v, now, { sc });
    lens(v, 1, () => { X.jesus(312, 250, now, { h: 106, lean: 0.16 }); PACK.forEach(([k, x, n]) => person(k, x, 251 + n, { face: 1, step: now * 6.2 + n, ...(n === 1 ? RIM : {}) })); if (w > -50) plead(w, 256, now, { step: now * 8.4 }); });
  }
  function chase({ now, p }) {
    const v = cam(p, now); coast(v, now, { sc: 400 + now * 46 });
    lens(v, 1, () => { X.jesus(316, 250, now, { h: 106, lean: 0.16 }); PACK.forEach(([k, x, n]) => person(k, x, 251 + n, { face: 1, step: now * 6.2 + n, nod: n === 1 ? 0.18 : 0.1, ...(n === 1 ? RIM : {}) })); plead(p.w, 256, now, { step: now * 7 }); S.dust(262, now, 0.05); });
  }
  function halt({ now, p }) {
    const v = cam(p, now), b = p.beg, st = p.stop, a = p.away, gv = p.give; coast(v, now, { sc: 940 });
    lens(v, 0.9, () => { for (const [w, x, d] of [['deaf', 6, 1], ['egyptwoman', 34, 1], ['bearer2', 392, -1], ['woman', 424, -1]]) person(w, x, 228, { k: 0.86, face: d, breath: br(now, x), h1: x === 34 || x === 424 ? [12, -78] : null }); });
    lens(v, 1, () => {
      const side = ramp(b, 0, 0.4); X.jesus(320, 250, now, { h: 106, lean: -0.12 * st - 0.2 * gv, to: [272, 196], grip: gv, bright: 1 + 0.2 * gv });
      person('andrew', lerp(196, 150, side), 246, { face: 1, breath: br(now, 1), nod: 0.06 }); person('john', 372, 250, { face: -1, breath: br(now, 2), ...RIM });
      person('peter', lerp(268, 196, side), 247, { face: a > 0.4 ? -1 : b < 0.1 && st > 0.4 ? -1 : 1, breath: br(now), h1: st < 0.5 ? [30, -62] : a > 0.4 ? [12, -44] : [16, -52], h2: st < 0.5 ? [-22, -58] : null, nod: a > 0.4 ? 0.34 : 0.04, ...RIM });
      const u = ramp(b, 0.05, 0.75), k = ramp(b, 0.75, 1), x = lerp(p.w, 256, u); if (k < 0.3) plead(x, 257, now, { step: u > 0.02 && u < 0.98 ? now * 8 : null, h1: st > 0.5 && u < 0.02 ? [16, -56] : [30, -80], h2: st > 0.5 && u < 0.02 ? [14, -52] : [26, -66], ...(u > 0.5 ? RIM : {}) });
      else person('foreign', x, 260, { face: 1, sit: 1, seat: 22, legs: 'cross', lean: 0.2, nod: gv > 0.4 ? -0.2 : -0.1, h1: [26, -56], h2: [22, -50], breath: br(now, 7), ...RIM });
    });
  }
  const dog = (x, y, k, now, c = '#c98f52', d = '#a06c38') => put(x, y, k, () => { for (const [u, q] of [[-14, d], [10, d], [-10, c], [14, c]]) limb([[u, -12], [u, 0]], q, 4.4); oval(0, -16, 18, 8, c); limb([[-17, -19], [-26, -28 + Math.sin(now * 9) * 4]], c, 4); poly([[12, -20], [22, -8], [30, -8], [26, -20]], c); oval(25, -11, 7, 5.6, c); limb([[29, -10], [34, -7]], c, 5); oval(36, -7, 1.6, 1.4, '#3a2826'); poly([[19, -15], [16, -3], [23, -9]], d); });
  /** 桌子底下 */
  function crumbs({ now, p }) {
    const v = cam(p, now); X.bethany(v, now, { time: 'night', lit: 1, fire: 0.8 });
    lens(v, 1, () => {
      for (const [w, x, k, d] of [['woman2', 74, 1, 1], ['boy', 124, 0.76, 1], ['girl', 292, 0.76, -1], ['deaf', 340, 1, -1]]) person(w, x, 240, { k, face: d, sit: 1, seat: 22, h1: [26, -56 + Math.max(0, Math.sin(now * 2 + x)) * 6], h2: [30, -48], breath: br(now, x), nod: 0.08 });
      const y = 196; for (const x of [104, 304]) box(x, y, 9, 48, '#5f3f2c'); box(82, y - 5, 252, 9, '#a5764a', 2); limb([[84, y - 4], [332, y - 4]], '#d9ab74', 2); for (const [x, k] of [[128, 0.9], [156, 1], [190, 1.1], [222, 1], [252, 0.9], [174, 0.8], [208, 0.8]]) loaf(x, y - 4 - (k === 0.8 ? 10 : 0), k); oval(284, y - 8, 14, 3.4, '#b8743f');
      dog(186, 248, 1, now); for (let n = 0; n < 8; n++) { const t = W1(now * 0.42 + n / 8); oval(216 + (n % 4) * 6, y + 6 + Math.min(1, t * 1.5) * 42, 2.2, 1.7, t > 0.9 ? 'rgba(240,205,140,.3)' : '#f3cf8c'); } for (let n = 0; n < 7; n++) oval(214 + RN[n] * 40, 246 + RN[n + 9] * 7, 2, 1.4, '#f3cf8c'); glow(226, 246, 30, 0.35);
    });
  }
  function girl({ now, p }) {
    const v = cam(p, now), w = p.wake, f = HOUSE.floor, u = ramp(w, 0.35, 0.8); X.house(v, now, { time: 'dusk', lit: 0.6 });
    lens(v, 1, () => {
      X.couch(244, f + 2, 128, 'dusk'); if (u < 0.5) X.lying('girl', 246, f - 26 - u * 6, { flip: 0, k: 0.86, breath: br(now) }); else person('girl', 226, f - 14, { k: 0.86, sit: 1, seat: 12, legs: 'cross', face: -1, breath: br(now), nod: -0.12, h1: [18, -44], h2: null }); if (u >= 0.5) glow(226, f - 60, 70, 0.4 * ramp(u, 0.5, 1));
      poly([[236, f - 24], [300, f - 24], [306, f - 4], [240, f - 4]], '#5f8f9a'); limb([[238, f - 9], [305, f - 9]], '#d9cba6', 2);
      person('widowp', 336, f + 2, { face: -1, sit: 1 - ramp(w, 0.6, 0.9), seat: 22, breath: br(now, 3), h1: w > 0.6 ? [18, -78] : [18, -36], h2: w > 0.6 ? [14, -74] : null });
    });
  }
  function homeward({ now, p, B }) {
    const v = cam(p, now); coast(v, now, { sc: 940, time: 'dusk' }); const on = Math.abs(B.p.x - p.x) > 1.5;
    lens(v, 1, () => { X.jesus(330, 250, now, { h: 106 }); person('john', 372, 250, { face: -1, breath: br(now, 2) }); person('peter', 286, 250, { face: -1, breath: br(now), ...RIM }); person('foreign', p.x, 254, { face: -1, step: on ? now * 9.5 : null, lean: 0.2, h1: [26, -56], h2: [-14, -50], breath: br(now, 5) }); if (on) for (let n = 0; n < 5; n++) { const t = W1(now + n / 5); oval(p.x + 14 + t * 34, 252 - t * 8, 4 + t * 7, 2 + t * 3, `rgba(240,214,168,${0.5 * (1 - t)})`); } });
  }

  // ── 山上 ──
  function hill({ now, p }) {
    const v = cam(p, now), c = p.come, h = p.heal, j = p.joy, mv = c > 0.01 && c < 0.97, at = (x) => lerp(x - 300, x, c), y = (x) => HILL.y(x); X.hillside(v, now, { time: 'day', crowd: 34 });
    lens(v, 1, () => {
      X.jesus(306, y(306) + 3, now, { h: LIGHT.sit, bright: 1 + 0.15 * h, to: [232, y(232) - 40], grip: h * (1 - j) }); person('peter', 366, y(366) + 2, { face: -1, breath: br(now, 1) }); person('john', 392, y(392) + 6, { face: -1, breath: br(now, 2) });
      // 瘸腿的人：扶着来，站起来走
      const lx = at(210), up = ramp(h, 0.2, 0.6), go = ramp(h, 0.6, 1); if (up < 0.5) { if (c > 0.9) ground('withered', lx, y(210) + 12, now, { face: 1, h1: [28, -44] }); else person('withered', lx, y(lx) + 10, { face: 1, step: mv ? now * 4 : null, lean: 0.2, h1: [18, -44] }); limb([[lx + 18, y(lx) - 36], [lx + (c > 0.9 ? 36 : 22), y(lx) + 12]], '#8a5a34', 3.4); } else { const x = lerp(210, 158, go); person('withered', x, y(x) + 12, { face: go > 0.05 ? -1 : 1, step: go > 0.03 && go < 0.97 ? now * 6 : null, h1: j > 0.3 ? [16, -112] : [20, -60], h2: j > 0.3 ? [-16, -110] : [-18, -58], breath: br(now) }); limb([[206, y(206) + 22], [246, y(246) + 26]], '#8a5a34', 3.6); limb([[202, y(206) + 16], [210, y(206) + 28]], '#8a5a34', 3); }
      // 瞎眼的人和那朵花
      const bx = at(112); if (h < 0.4) { person('blind', bx, y(bx) + 8, { face: 1, step: mv ? now * 5 : null, h1: [28, -62], breath: br(now, 4) }); person('bearer1', bx + 32, y(bx) + 6, { face: 1, step: mv ? now * 5 + 1 : null, h2: [-8, -60], breath: br(now, 5) }); }
      else { ground('blind', 106, y(106) + 12, now, { face: -1, nod: j > 0.4 ? -0.1 : 0.26, lean: 0.12, h1: [27, -30] }); const fx = 70, fy = y(70) + 12; limb([[fx, fy], [fx + 2, fy - 24]], '#5f7f3a', 2.4); poly([[fx + 1, fy - 8], [fx - 9, fy - 15], [fx + 1, fy - 12]], '#6f8f46'); const sw = Math.sin(now * 1.2); for (const [a, b] of [[-5, -27], [5, -27], [-3, -33], [5, -33]]) oval(fx + 2 + a + sw * 0.6, fy + b, 5.6, 5, '#d8402f'); oval(fx + 2 + sw * 0.6, fy - 29, 2.6, 2.6, '#3a1c22'); if (h > 0.4) person('bearer1', -34, y(-34) + 2, { face: 1, breath: br(now, 5), h1: j > 0.4 ? [14, -110] : null }); }
      const mx = at(40); X.A.matt(mx, y(mx) + 12, 1); if (h < 0.7) X.lying('paralytic', mx, y(mx) - 2, { breath: br(now) }); else person('paralytic', mx - 34, y(mx) + 6, { face: 1, breath: br(now), h1: j > 0.4 ? [18, -108] : [20, -52] }); if (c < 0.98 || h < 0.7) person('bearer3', mx - 62, y(mx) + 8, { face: 1, step: mv ? now * 5 : null, h1: [22, -40], breath: br(now, 6) });
      if (j > 0.3) { person('mourner', -8, y(-8) + 6, { face: 1, h1: [16, -108], h2: [-10, -100], breath: br(now, 8) }); }
    });
  }
  const HANDS = [['shepherd', 34], ['girl', 72], ['widowp', 112], ['bearer4', 152]];
  function feed({ now, p }) {
    const v = cam(p, now), c = p.call, s = p.seven, b = p.broke, f = p.full, q = p.found; X.desert(v, now, { time: 'dusk' });
    lens(v, 0.8, () => { crowd(-420, 230, 220, 60, now, { k: 0.95, seed: 3, spread: 20, face: 1, sit: 1, time: 'dusk' }); });
    lens(v, 1, () => {
      X.jesus(330, 246, now, { h: 106, bright: 1.05, to: [304, 190], to2: [358, 190], grip: b * (1 - f), grip2: b * (1 - f) }); if (b > 0.3 && f < 0.3) { half(312, 188, 0.95, -1); half(350, 188, 0.95, 1); }
      person('john', 384, 248, { face: -1, breath: br(now, 2), ...RIM }); if (q < 0.4) person('andrew', lerp(268, 232, b) - 4 + 170 * ramp(f, 0, 0.6), 244, { face: c > 0.3 && s < 0.3 ? 1 : b > 0.4 ? -1 : 1, breath: br(now, 3), h1: b > 0.4 && f < 0.4 ? [32, -46] : null, ...RIM }); if (b > 0.4 && f < 0.4) loaf(196, 200, 0.65);
      HANDS.forEach(([w, x], n) => { const k = w === 'girl' ? 0.76 : 1, r = Math.sin(now * 1.5 - n * 1.6); ground(w, x, 256 + (n % 2) * 5, now, { k, face: b > 0.5 && f < 0.5 ? (r > 0 ? 1 : -1) : 1, h1: b > 0.5 && f < 0.5 ? [30, -42 + Math.abs(r) * -3] : [20, -28], nod: f > 0.5 ? 0 : b > 0.5 ? 0.06 : 0.22 }); if (b > 0.5 && f < 0.5) loaf(x + (r > 0 ? 31 : -31) * k, 256 + (n % 2) * 5 - 39 * k, 0.72); });
      const bx = 222; if (s > 0.05 && f < 0.05) { const y0 = 262; box(bx - 34, y0 - 3, 76, 8, '#c9b78f', 2); for (let n = 0; n < 7; n++) loaf(bx - 24 + (n % 4) * 18 + (n > 3 ? 9 : 0), y0 - 2 - (n > 3 ? 8 : 0), 0.85 * s); for (let n = 0; n < 3; n++) X.fish(bx + 50 + n * 9, y0 - 4 + (n % 2) * 6, 0.66 * s, -0.2); }
      if (f > 0.1) for (let n = 0; n < 7; n++) X.basket(212 + (n % 4) * 34 + (n > 3 ? 16 : 0), n > 3 ? 270 : 254, 0.86, { loaf: 4, time: 'day' });
      const kn = (s > 0.4 && b < 0.3) || q > 0.4; if (f < 0.4) person('peter', b > 0.4 ? 290 : lerp(226, 286, c) - (s > 0.4 ? 86 : 0), kn ? 262 : 250, kn ? { face: 1, sit: 1, seat: 22, legs: 'cross', lean: 0.24, h1: [34, -14], breath: br(now) } : { face: 1, breath: br(now), h1: b > 0.4 ? [16, -56] : null, nod: 0.06, ...RIM });
      else { const px = 190; person('peter', px, 262, q > 0.4 ? { face: 1, sit: 1, seat: 22, legs: 'cross', lean: 0.16, nod: 0.3, h1: [30, -50], h2: [24, -44], breath: br(now), ...RIM } : { face: 1, lean: 0.3, h1: [30, -34], h2: [26, -30], breath: br(now), nod: 0.2, ...RIM }); if (q > 0.4) { glow(px + 31, 206, 22, 0.55 * q); poly([[px + 25, 207], [px + 28, 203], [px + 34, 202], [px + 37, 207], [px + 31, 209]], '#d9a35c'); limb([[px + 27, 204], [px + 34, 203]], '#f6e3b8', 1.6); } }
      if (q > 0.3) for (let n = 0; n < 12; n++) { const x = 176 + n * 7; limb([[x, 280], [x + Math.sin(now + n) * 1.5 + 2, 268 - RN[n] * 9]], '#a59248', 2); }
    });
  }
  function landing({ now, p, B }) {
    const v = cam(p, now), f = LAKE.floor, on = Math.abs(B.p.bx - p.bx) > 1.5; X.lake(v, now, { time: 'dusk', boat: 0, nets: 0, far: 1 });
    lens(v, 1, () => {
      X.boat(p.bx, 208 + Math.sin(now) * 1.5, 0.84, { now, time: 'dusk', oars: on ? 1 : 0.3, crew: () => { X.jesus(-66, BOAT.floor - 6, now, { h: 100 }); person('peter', -20, BOAT.floor, { face: -1, breath: br(now), lean: 0.1, h1: [16, -80], ...RIM }); for (const [w, x] of [['andrew', 34], ['john', 82]]) person(w, x, BOAT.floor, { sit: 1, seat: 18, face: -1, lean: 0.1 + Math.sin(now * 2.2) * 0.12, h1: [30, -38], h2: [26, -36] }); } });
      [['pharisee', 92], ['scribe', 56], ['sadducee', 14], ['scribe2', -24]].forEach(([w, x], n) => person(w, x, f + 4 + (n % 2) * 4, { face: 1, breath: br(now, n), h1: n === 0 ? [18, -50] : null, h2: n === 0 ? [16, -46] : null, nod: 0.04 }));
    });
  }
  return { shore, shoreLate: shore, home, call, blindway, talk, gossip, north, chase, halt, haltGive: halt, crumbs, girl, homeward, hill, feed, landing };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
