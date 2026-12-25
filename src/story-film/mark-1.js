// 《马可福音》第 1 章，「讲成故事」的写法：河边喊话的约翰；西门丢下网，跟着一个停不下来的人过了一天一夜；城外的病人进了城，进城的那位留在了城外。
// 布景与那团光在 gospel-stage.js（耶稣只画成光）。p 里的 cx、cy、z 是镜头，x、u 是走到哪；B.p.m 是这个布景里正在演哪一段（直接换）。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, LAKE, TOWN, HOUSE, SYN, HILL, JORDAN, gospelStage } from './gospel-stage.js';

const START = {
  river: { cx: 200, cy: 145, z: 1, m: 0, u: 0 },
  river2: { cx: 160, cy: 150, z: 1, m: 0, u: 0, x: -130, torn: 0, dv: -60, b: 1 },
  wild: { cx: 200, cy: 145, z: 1, m: 0, u: 0 },
  bank: { cx: 200, cy: 145, z: 1, m: 0 },
  village: { cx: 200, cy: 145, z: 1, m: 0, u: 0 },
  shore: { cx: 200, cy: 145, z: 1, m: 0, x: -150, u: 0 },
  boats: { cx: 200, cy: 145, z: 1, m: 0, u: 0 },
  leave: { cx: 200, cy: 145, z: 1, u: 0 },
  syn: { cx: 200, cy: 145, z: 1, m: 0, u: 0, b: 1 },
  street: { cx: 200, cy: 145, z: 1, m: 0, u: 0 },
  home: { cx: 180, cy: 150, z: 1.1, m: 0, u: 0, up: 0 },
  home2: { cx: 180, cy: 150, z: 1.1, m: 0, u: 0 },
  door: { cx: 200, cy: 145, z: 1, m: 0, u: 0, open: 0 },
  wake: { cx: 200, cy: 150, z: 1.2, u: 0 },
  hill: { cx: 200, cy: 145, z: 1, m: 0, u: 0, d: 0 },
  road: { cx: 200, cy: 150, z: 1, m: 0, u: 0, back: 0, grip: 0, k: 0 },
  tell: { cx: 200, cy: 145, z: 1, u: 0 },
  out: { cx: 200, cy: 145, z: 1, m: 0, u: 0 },
};
export const BEATS = chain(START, [
  ['故事从一条河边开始', 'river', 7, { m: 0, cx: 214, cy: 136, z: 0.85 }],
  ['有个人站在那里喊', 'river', 7, { m: 0, cx: 96, cy: 160, z: 1.8 }],
  ['有一个声音在荒野里喊', 'river', 8, { m: 0, cx: 150, cy: 130, z: 1.05 }],
  ['他叫人悔改', 'river', 8, { m: 1, u: 1, cx: 170, cy: 164, z: 1.45 }],
  ['这话不好听。可是人来了', 'river', 8, { m: 2, u: 1, cx: 60, cy: 142, z: 0.8 }],
  ['他们在岸上排着队', 'river', 7, { m: 2, u: 1, cx: 60, cy: 178, z: 1.7 }],
  ['有人看着约翰', 'river', 7, { m: 3, u: 1, cx: 164, cy: 168, z: 2 }],
  ['替他解鞋带都不配', 'river', 7, { m: 4, u: 1, cx: 150, cy: 184, z: 1.6 }],
  ['排队的人都回头看', 'river', 7, { m: 5, u: 1, cx: -60, cy: 146, z: 0.95 }],
  ['从北边的加利利来了一个人', 'river2', 8, { m: 0, x: 50, cx: 60, cy: 158, z: 1.25 }],
  ['他和别人一样走下河去', 'river2', 7, { m: 1, x: 214, cx: 180, cy: 176, z: 1.75 }],
  ['他一从水里上来', 'river2', 8, { m: 1, x: 214, torn: 1, dv: 70, cx: 200, cy: 104, z: 0.9 }],
  ['你是我亲爱的儿子', 'river2', 8, { m: 1, x: 214, torn: 1, dv: 116, b: 1.5, cx: 206, cy: 140, z: 1.5 }],
  ['河边的人还没回过神', 'wild', 7, { m: 0, u: 1, cx: 220, cy: 140, z: 0.95 }],
  ['四十天。白天是晒得发烫的石头', 'wild', 10, { m: 1, u: 1, cx: 206, cy: 176, z: 1.5 }],
  ['河边没有人喊了', 'bank', 6, { m: 0, cx: 90, cy: 196, z: 1.7 }],
  ['另一个声音响了起来', 'village', 9, { u: 1, cx: 190, cy: 150, z: 1.15 }],
  ['西门和兄弟安得烈正在撒网', 'shore', 7, { m: 0, cx: 190, cy: 142, z: 0.95 }],
  ['撒出去，沉下去，拉上来', 'shore', 7, { m: 0, cx: 176, cy: 184, z: 1.8 }],
  ['岸上有人停了下来', 'shore', 7, { m: 1, x: 40, cx: 130, cy: 156, z: 1.3 }],
  ['得人的渔夫？', 'shore', 6, { m: 1, x: 40, cx: 180, cy: 184, z: 2.4 }],
  ['他们立刻丢下网，跟从了他', 'shore', 6, { m: 2, x: 40, u: 1, cx: 160, cy: 176, z: 1.45 }],
  ['再往前一小段，有一条船', 'boats', 7, { m: 0, u: 0.2, cx: 236, cy: 156, z: 1.2 }],
  ['下了船。老父亲西庇太', 'boats', 8, { m: 1, u: 1, cx: 290, cy: 176, z: 1.7 }],
  ['西门回头看了一眼', 'leave', 9, { u: 1, cx: 190, cy: 140, z: 0.95 }],
  ['他们先到了迦百农', 'syn', 7, { m: 0, cx: 200, cy: 140, z: 0.9 }],
  ['他说话，「像一个自己有权柄的人」', 'syn', 7, { m: 0, b: 1.2, cx: 250, cy: 168, z: 1.6 }],
  ['有人喊叫起来', 'syn', 5, { m: 1, u: 0.55, cx: 30, cy: 160, z: 1.5 }],
  ['一个男人从人堆里冲了出来', 'syn', 7, { m: 1, u: 1, cx: 170, cy: 160, z: 1.35 }],
  ['站在那里的只有他一个人', 'syn', 6, { m: 1, u: 1, cx: 150, cy: 164, z: 2.2 }],
  ['「住口，」耶稣说', 'syn', 7, { m: 1, u: 1, b: 1.6, cx: 222, cy: 150, z: 1.3 }],
  ['那人抽搐了一阵', 'syn', 9, { m: 2, u: 1, b: 1, cx: 152, cy: 192, z: 2.2 }],
  ['这是怎么回事', 'syn', 7, { m: 3, u: 1, cx: 200, cy: 150, z: 1.05 }],
  ['话已经跑出门去了', 'street', 8, { u: 1, cx: 150, cy: 150, z: 1.05 }],
  ['进了门，他们才说', 'home', 7, { m: 0, u: 0.3, cx: 130, cy: 166, z: 1.35 }],
  ['耶稣走上前，拉着她的手', 'home', 8, { m: 1, u: 1, up: 1, cx: 176, cy: 176, z: 1.75 }],
  ['她站稳了，头一件事', 'home2', 8, { m: 0, u: 1, cx: 276, cy: 172, z: 1.5 }],
  ['西门端着碗坐下来', 'home2', 6, { m: 1, u: 1, cx: 180, cy: 192, z: 2 }],
  ['太阳下山了，安息日过去了', 'door', 7, { m: 0, cx: 180, cy: 128, z: 0.85 }],
  ['西门打开门，愣住了', 'door', 6, { m: 1, open: 1, cx: 236, cy: 176, z: 2 }],
  ['全城的人都聚在门口', 'door', 7, { m: 1, open: 1, cx: 90, cy: 150, z: 0.72 }],
  ['有的靠在儿子肩上', 'door', 8, { m: 1, open: 1, cx: 40, cy: 192, z: 1.6 }],
  ['耶稣走到他们中间', 'door', 9, { m: 2, open: 1, u: 1, cx: 120, cy: 172, z: 1.3 }],
  ['西门举着灯站在旁边', 'door', 7, { m: 2, open: 1, u: 1, cx: 210, cy: 164, z: 2 }],
  ['天还很黑，西门醒了', 'wake', 7, { u: 1, cx: 200, cy: 190, z: 1.55 }],
  ['他早就起来，一个人走出了镇子', 'hill', 8, { m: 0, d: 0, cx: 250, cy: 140, z: 1.1 }],
  ['西门带着人追了出去', 'hill', 7, { m: 1, u: 0.6, d: 0.3, cx: 90, cy: 160, z: 1.35 }],
  ['大家都在找你。', 'hill', 7, { m: 1, u: 1, d: 0.6, cx: 226, cy: 150, z: 1.6 }],
  ['我们到别处去', 'hill', 8, { m: 2, u: 1, d: 1, cx: 266, cy: 140, z: 1.2 }],
  ['西门回头望了望迦百农', 'hill', 7, { m: 3, u: 1, d: 1, cx: 130, cy: 136, z: 0.9 }],
  ['有一天在路上，门徒忽然都往后退', 'road', 7, { m: 0, u: 0.3, back: 1, cx: 190, cy: 156, z: 1.05 }],
  ['来的人患了麻风', 'road', 7, { m: 0, u: 0.6, back: 1, cx: 320, cy: 170, z: 1.8 }],
  ['他一直走到耶稣面前', 'road', 7, { m: 1, u: 1, back: 1, k: 1, cx: 220, cy: 178, z: 1.6 }],
  ['耶稣动了怒', 'road', 7, { m: 1, u: 1, back: 1, k: 1, grip: 1, cx: 226, cy: 186, z: 2.4 }],
  ['我肯，你洁净了吧', 'road', 8, { m: 2, u: 1, back: 1, k: 1, grip: 1, cx: 226, cy: 164, z: 1.5 }],
  ['耶稣严厉地叮嘱他', 'road', 7, { m: 3, u: 1, back: 0.6, grip: 0, cx: 230, cy: 160, z: 1.3 }],
  ['那人走了。可是一走到', 'tell', 8, { u: 1, cx: 190, cy: 160, z: 1.3 }],
  ['结果耶稣「不能再公开进城', 'out', 7, { m: 0, cx: 214, cy: 128, z: 0.8 }],
  ['从前，住在城外的是那个病人', 'out', 7, { m: 0, cx: 296, cy: 164, z: 1.7 }],
  ['可是城外也静不下来', 'out', 10, { m: 1, u: 1, cx: 170, cy: 134, z: 0.78 }],
]);

const EXTRA = {
  son: { ...GOSPEL_FOLK.hired2, gown: 1 }, sick1: { ...GOSPEL_FOLK.paralytic }, sick2: { ...GOSPEL_FOLK.motherlaw, top: '#7a8f8a', cloth: '#7a8f8a', shade: '#5c706b' },
};
const RIM = { rim: 0.55, rimC: LIGHT.rim };

const sets = (K) => {
  const S = bibleStage(K, { ...GOSPEL_FOLK, ...EXTRA }), X = gospelStage(S, K), { limb, box, oval, glow, fade, put, lens, person, blaze, oil, jar, rock } = S, { go, lying, kneel, jesus, A } = X;
  const br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.5, swing = (now, w = 2, n = 0) => Math.sin(now * w + n);
  /** 碗 */
  const bowl = (x, y, k = 1) => put(x, y, k, () => { S.poly([[-9, -6], [9, -6], [5, 0], [-5, 0]], '#a8683c'); oval(0, -6, 9, 2.4, '#e2c48c'); });
  /** 几个跟着的门徒，站着或走着；list [名字, x] */
  const followers = (list, y, now, o = {}) => list.forEach(([w, x], n) => person(w, x, typeof y === 'function' ? y(x) : y, { breath: br(now, n), ...o }));

  return {
    /** 约旦河：约翰喊，人来了，排队；最后都回头看路 */
    river({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m, inWater = m > 0; X.jordan(v, now, { crowd: m >= 2 ? 16 : 0, wade: () => {
        if (!inWater) return; const dip = m < 3 ? 0.5 + 0.5 * Math.sin(now * 1.2) : 0;
        person('baptist', 168, JORDAN.bed, m === 4 ? { face: -1, lean: 1.15, nod: 0.2, h1: [40, -46], h2: [36, -44] } : m === 3 || m === 5 ? { face: -1, h1: [30, -58], h2: [26, -70] } : { h1: [32, -72], h2: [28, -58], breath: br(now) });
        if (m < 3) person('brother', 212, JORDAN.bed + 16 * dip, { face: -1, nod: 0.5, lean: 0.12, h1: [14, -66], h2: [10, -62] }); } });
      lens(v, 1, () => {
        if (!inWater) { const q = 0.5 + 0.5 * swing(now, 2.2); person('baptist', 80, JORDAN.bank + 2, { h1: [24, -118 - 6 * q], h2: [22, -58], breath: br(now) }); return; }
        const line = [['man', 66], ['woman2', 32], ['elder', -2], ['taxman', -36], ['woman', -70], ['brother2', -104], ['hired2', -140], ['shepherd', -176], ['man2', -212]].slice(0, m === 1 ? 2 : 9), away = m === 5;
        line.forEach(([w, x], n) => person(w, x - (m === 1 ? (1 - ramp(s, 0.4, 3)) * 160 : 0), JORDAN.bank + 6 + (n % 2) * 6, { face: away ? -1 : 1, step: m === 1 && s < 3 && s > 0.4 ? now * 6 + n : null, breath: br(now, n), nod: m === 2 && n % 3 === 0 ? 0.35 : 0, h1: m === 2 && n % 3 === 1 ? [13, -66] : undefined }));
      });
    },
    /** 耶稣来了，下水，天裂开 */
    river2({ now, p, B }) {
      const v = S.cam(p, now), m = B.p.m, wet = p.x > 118;
      X.jordan(v, now, { crowd: 12, torn: p.torn, dove: p.torn > 0.05 ? [212, p.dv, 1.05] : null, wade: () => { person('baptist', 168, JORDAN.bed, { h1: [30, m ? -84 : -60], h2: [24, -56], breath: br(now), nod: 0.1, ...RIM }); if (wet) jesus(p.x, lerp(238, JORDAN.bed, ramp(p.x, 118, 190)), now, { bright: p.b }); } });
      lens(v, 1, () => { [['man', 20], ['woman2', -14], ['elder', -50], ['woman', -88], ['brother2', -166], ['shepherd', -200]].forEach(([w, x], n) => person(w, x, JORDAN.bank + 4 + (n % 2) * 4, { face: 1, breath: br(now, n), nod: p.torn > 0.3 ? -0.3 : 0, h1: p.torn > 0.3 && n % 2 ? [15, -96] : undefined })); if (!wet) jesus(p.x, 242, now, { lean: 0.12 }); });
    },
    /** 荒野：一个人走进去；白天夜里，四十天 */
    wild({ now, p, B, s }) {
      const v = S.cam(p, now), long = B.p.m === 1, nt = long && s > 3.6; X.desert(v, now, { time: nt ? 'night' : long ? 'noon' : 'day', wind: long ? 0 : 1 });
      lens(v, 1, () => {
        jesus(long ? 206 : lerp(-20, 206, p.u), 246, now, long ? { h: LIGHT.sit, bright: 1.1 } : { lean: 0.25 });
        if (nt) { const a = ramp(s, 3.8, 5); for (const [x, y, d] of [[70, 226, 1], [118, 232, 1.6], [330, 224, 2.2], [364, 236, 0.4], [292, 220, 3]]) { fade(a * 0.6, () => put(x, y, 1, () => { S.poly([[-26, 18], [-24, 4], [-10, -4], [2, -6], [6, -10], [9, -5], [12, -10], [15, -3], [24, 3], [12, 6], [10, 18]], '#161a3a'); }, 0, x > 206 ? -1 : 1)); const e = Math.sin(now * 0.7 + d * 3) > -0.92 ? 1 : 0.1; for (const u of [6, 13]) oval(x + (x > 206 ? -u : u), y - 1, 1.9, 1.7 * e * a, '#ffd98a'); } X.angel(162, 238, now, { a: ramp(s, 6, 8) * 0.8, h: 96 }); X.angel(252, 238, now, { a: ramp(s, 6.4, 8.4) * 0.8, h: 96 }); }
      });
    },
    /** 空了的河边：皮带丢在石头上 */
    bank({ now, p }) {
      const v = S.cam(p, now); X.jordan(v, now, { crowd: 0 }); lens(v, 0.6, () => { for (const [x, w] of [[300, 'woman2'], [330, 'man'], [372, 'elder']]) person(w, x + now * 1.5, 206, { k: 0.3, step: now * 4 }); });
      lens(v, 1, () => { rock(30, 262, 1.9, '#a89078', '#84705c'); limb([[2, 226], [16, 219], [32, 221], [44, 226], [58, 240], [62, 254]], '#3a2620', 6); limb([[2, 226], [16, 219], [32, 221], [44, 226], [58, 240], [62, 254]], '#7a4a30', 3); box(57, 252, 11, 11, '#d9a94e', 2); box(60, 255, 5, 5, '#5a3a2a', 1); X.basket(92, 264, 0.9, {}); for (let n = 0; n < 9; n++) oval(-96 + n * 13, 262 + (n % 2) * 7, 5, 2, 'rgba(110,76,56,.45)', 0.2); });
    },
    /** 一个村一个村地走 */
    village({ now, p }) {
      const v = S.cam(p, now); X.road(v, now, { city: 1 }); lens(v, 1, () => { const x = lerp(-60, 196, p.u); jesus(x, 256, now, { lean: 0.15 * (1 - p.u) }); followers([['farmer', 262], ['woman', 296], ['elder', 334], ['child', 366]], 256, now, { face: -1 }); person('shepherd', 120 - 40, 262, { breath: br(now, 5) }); });
    },
    /** 湖边：两兄弟撒网，岸上来了人，网掉在地上 */
    shore({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m, c = (now * 0.24) % 1; X.lake(v, now, { time: 'day', nets: 0 });
      lens(v, 1, () => {
        const X1 = 236; jesus(p.x + (m === 2 ? -50 * p.u : 0), 248, now, { lean: m === 1 ? 0.1 : 0 });
        if (m === 0) { // 一把网：撒、沉、拉
          const f = ramp(c, 0.08, 0.3), sink = ramp(c, 0.36, 0.5), pull = ramp(c, 0.62, 0.95), nx = lerp(lerp(196, 118, f), 188, pull), ny = lerp(lerp(180, 205 - Math.sin(f * Math.PI) * 40, f), 226, pull);
          fade(1 - sink * 0.75 * (1 - pull), () => X.net(nx, ny + sink * 6, 34, cl(f * 1.2 - pull * 1.1, 0.05, 1), now, '#6f5c44')); limb([[204, 184], [(204 + nx) / 2, (184 + ny) / 2 + 8], [nx, ny - 8]], '#6f5c44', 1.8); if (sink > 0.3 && pull < 0.1) for (const u of [22, 34]) { g2(nx, 210, u, now); }
          person('peter', X1, 246, { face: -1, lean: 0.16 + 0.3 * f * (1 - pull), h1: [32, -62 - 12 * (1 - f)], h2: [30, -56] }); person('andrew', X1 + 44, 250, { face: -1, lean: 0.12, h1: [28, -52], h2: [24, -48], breath: br(now) }); X.basket(X1 + 80, 254, 1, { fish: 5 });
        } else {
          X.basket(X1 + 80, 254, 1, { fish: 5 }); const drop = m === 2 ? ramp(s, 0.1, 0.7) : 0;
          if (drop > 0.95) X.netHeap(X1 - 22, 256, 0.95); else put(0, drop * 34, 1, () => { X.net(X1 - 27, 226, 34, 0.12, now, '#6f5c44'); });
          if (m === 1) for (let n = 0; n < 4; n++) { const u = ((now * 0.8 + n * 0.25) % 1 + 1) % 1; oval(X1 - 34 + n * 5, 216 + u * u * 34, 1.5, 2.3, `rgba(150,200,220,${0.9 * (1 - u)})`); }
          const to = (x0, d) => m === 2 ? go(d, x0, x0 - 90, ramp(s, 1.1, 5), 248, now, RIM) : person(d, x0, 248, { face: -1, h1: [26, -58], h2: [22, -54], breath: br(now, x0), ...RIM }); to(X1, 'peter'); to(X1 + 44, 'andrew');
        }
      });
    },
    /** 船上整理网的一家人 */
    boats({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m, out = m ? ramp(s, 1, 4.6) : 0; X.lake(v, now, { boat: 0, nets: 1, far: 2 });
      lens(v, 1, () => {
        const crew = (w, x, o) => person(w, x, -4, { k: 0.9, breath: br(now, x), ...o });
        X.boat(320, 226, 1, { now, crew: () => { if (m) { if (out < 0.3) { crew('james', -62, { face: -1, ...RIM }); crew('john', -26, { face: -1, ...RIM }); } } else { crew('james', -62, { face: 1, sit: 1, seat: 20, h1: [24, -34 + 3 * swing(now, 4)], h2: [18, -30] }); crew('john', -22, { face: -1, sit: 1, seat: 20, h1: [22, -32 - 3 * swing(now, 4)], h2: [18, -30] }); } crew('zebedee', 44, { face: -1, sit: 1, seat: 22, h1: [26, -42], h2: [20, -34], nod: m ? 0.1 : 0.25 }); crew('hired', 84, { face: -1, h1: [18, -56] }); crew('hired2', 112, { face: -1, k: 0.86 });
          X.net(m ? -8 : -40, -34, 30, 0.7, now, '#7a6448'); } });
        jesus(lerp(-40, 120, cl(p.u * 5)) - 40 * out, 250, now, { lean: 0.08 }); followers([['peter', 62 - 30 * out], ['andrew', 26 - 30 * out]], 252, now, { face: 1 });
        if (m && out >= 0.3) { go('james', 214, 176, (out - 0.3) / 0.7, 252, now, RIM); go('john', 252, 214, (out - 0.3) / 0.7, 254, now, RIM); }
      });
    },
    /** 沿着湖岸走远了，西门回头 */
    leave({ now, p, s }) {
      const v = S.cam(p, now); X.lake(v, now, { boat: 0, nets: 0, far: 1 });
      lens(v, 0.7, () => { put(-26, 226, 0.36, () => X.boat(0, 0, 1, { now, crew: () => { person('zebedee', 40, -4, { k: 0.9 }); person('hired', 84, -4, { k: 0.9 }); } })); });
      lens(v, 1, () => { const u = ramp(s, 0, 4), d = lerp(-120, 0, u); jesus(322 + d, 250, now, { lean: 0.16 * (1 - u) }); go('john', 160, 272, u, 252, now); go('james', 126, 238, u, 256, now); go('andrew', 88, 200, u, 252, now); const back = s > 4; person('peter', 150 + d, 254, { face: back ? -1 : 1, step: u < 0.985 && u > 0.01 ? now * 6.4 : null, nod: back ? -0.05 : 0 }); });
    },
    /** 会堂 */
    syn({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m; X.synagogue(v, now, { seated: 9 });
      lens(v, 1, () => {
        jesus(276, SYN.floor, now, { bright: p.b, lean: m === 1 && p.b > 1.2 ? -0.15 : 0 }); const talk = m === 3;
        [['andrew', 58], ['peter', 92], ['james', 24], ['john', -10]].forEach(([w, x], n) => person(w, x, 256, talk ? { sit: 1, seat: 14, legs: 'cross', face: n % 2 ? 1 : -1, h1: [22, -36 + 4 * swing(now, 3, n)] } : { sit: 1, seat: 14, legs: 'cross', nod: m === 0 && p.b < 1.1 ? 0.3 - 0.36 * ramp(s, 2, 5) : -0.05, face: m === 1 && p.u < 0.6 ? -1 : 1 }));
        if (m === 1) { const j = swing(now, 23) * 1.3, x = lerp(-120, 168, p.u); person('unclean', x + j, 246, { step: p.u < 0.98 && p.u > 0.01 ? now * 9 : null, lean: 0.24 + 0.05 * swing(now, 9), h1: [28, -92 + 6 * swing(now, 11)], h2: [22, -100 + 6 * swing(now, 13)], ...(p.u > 0.9 ? RIM : {}) }); }
        if (m >= 2) { const f = m === 2 ? ramp(s, 1.2, 2.6) : 1, sh = m === 2 && s < 2 ? swing(now, 27) * 3 : 0; person('unclean', 164 + sh, 248, { sit: f, seat: lerp(47, 14, f), legs: f > 0.5 ? 'cross' : 'front', nod: 0.4 * f, lean: 0.12, h1: m === 2 ? [lerp(26, 33, f), lerp(-90, -44 + 3 * swing(now, 1.6), f)] : undefined, h2: m === 2 ? [lerp(22, 24, f), lerp(-96, -26 - 3 * swing(now, 1.6), f)] : undefined, ...RIM }); }
        if (talk) { person('man2', 118, 244, { face: -1, h1: [26, -64 + 5 * swing(now, 3)] }); person('elder', 216, 246, { face: 1, h1: [24, -70 + 5 * swing(now, 2.6)] }); person('brother', 338, 246, { face: -1, h1: [20, -86] }); }
      });
    },
    /** 街上：消息从会堂的门口跑出来 */
    street({ now, p, s }) {
      const v = S.cam(p, now); X.town(v, now, { open: 1, crowd: 10 });
      lens(v, 1, () => { go('shepherd', 236, -30, ramp(s, 0.2, 4.6), 248, now, { lean: 0.2, h1: [26, -84] }); go('child', 250, 60, ramp(s, 0.8, 4.4), 256, now, { k: 0.66, lean: 0.2 }); go('hired2', 250, 420, ramp(s, 0.5, 4.8), 254, now, { h1: [24, -78] }); person('woman', 110, 246, { face: 1, h1: [16, -84], breath: br(now) }); person('elder', 340, 246, { face: 1 }); });
    },
    /** 西门家：岳母发烧 */
    home({ now, p, B }) {
      const v = S.cam(p, now), up = B.p.m ? cl(p.up * 1.6 - 0.6) : 0; X.house(v, now, { time: 'day', lit: 0.4 });
      lens(v, 1, () => {
        X.couch(190, 240, 122); const jx = B.p.m ? 268 : lerp(20, 60, p.u);
        if (up < 0.35) { lying('motherlaw', 192, 210, {}); if (!B.p.m) { oval(141, 205, 5, 3, '#dfeef0'); } } else person('motherlaw', 214, 240, { face: 1, sit: 1 - cl((up - 0.35) / 0.65), seat: 26, h1: [lerp(24, 26, up), -58], nod: 0.25 * (1 - up), ...RIM });
        jesus(B.p.m ? lerp(60, 268, cl(p.u * 1.6 - 0.6)) : jx, 244, now, B.p.m && p.u > 0.95 ? { lean: -0.35 * (1 - up * 0.7), to: [lerp(206, 240, up), lerp(212, 182, up)], grip: 1 } : {});
        if (!B.p.m) { person('peter', 100, 242, { face: 1, h1: [30, -56], h2: [10, -44], ...RIM }); person('andrew', -22, 242, { face: 1 }); } else { person('peter', 104, 242, { face: 1, breath: br(now), nod: -0.05 }); person('andrew', 68, 242, { face: 1 }); }
      });
    },
    /** 她去看锅；西门坐下来 */
    home2({ now, p, B, s }) {
      const v = S.cam(p, now); X.house(v, now, { time: 'dusk', lit: 1 });
      lens(v, 1, () => {
        for (const [a, b] of [[326, 240], [354, 240]]) limb([[a, b], [340, 208]], '#4a3a34', 3); blaze(340, 240, 24, 15, now); put(340, 232, 0.95, () => { S.poly([[-19, -18], [19, -18], [14, 0], [-14, 0]], '#4a3a38'); oval(0, -18, 19, 4.6, '#c9924c'); }); for (let n = 0; n < 3; n++) { const u = ((now * 0.3 + n / 3) % 1 + 1) % 1; oval(336 + n * 5 + Math.sin(now + n) * 3, 208 - u * 34, 5 + u * 5, 4 + u * 4, `rgba(255,250,240,${0.26 * (1 - u)})`); }
        const w = B.p.m === 0 ? ramp(s, 0.2, 2.8) : 1, st = w >= 1 ? swing(now, 3) * 4 : 0; go('motherlaw', 206, 302, w, 242, now, w > 0.985 ? { lean: 0.3, h1: [33 + st, -46], h2: [20, -40] } : {}); if (w > 0.985) limb([[336 + st, 194], [342 + st * 0.4, 214]], '#a87c50', 3);
        jesus(222, 246, now, { h: LIGHT.sit }); person('peter', 160, 250, { sit: 1, seat: 14, legs: 'cross', h1: [22, -34 - (B.p.m ? 12 * Math.max(0, swing(now, 1.4)) : 0)], h2: [19, -30], ...RIM }); bowl(183, 217 - (B.p.m ? 12 * Math.max(0, swing(now, 1.4)) : 0)); person('andrew', 116, 250, { sit: 1, seat: 14, legs: 'cross' }); person('john', 76, 252, { sit: 1, seat: 14, legs: 'cross' });
      });
    },
    /** 门口：全城的人 */
    door({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m; X.town(v, now, { time: m ? 'night' : 'dusk', open: p.open, lit: 1, crowd: 46 });
      lens(v, 0.9, () => { if (m) for (let n = 0; n < 11; n++) oil(-190 + n * 32 + RN[n] * 12, 214 - RN[n + 20] * 5, 0.42, now + n); });
      lens(v, 1, () => {
        const t = (w, x, y, o) => person(w, x, y, { breath: br(now, x), ...o }), near = m === 2 ? RIM : {};
        if (!m) { for (const [w, x, u] of [['man', -80, 0], ['woman2', -40, 1], ['brother2', 0, 2]]) t(w, x + 40 * ramp(s, 0, 5), 246 + u * 2, { step: s < 4.9 ? now * 5 + u : null }); return; }
        t('elder', -118, 246, { lean: 0.2, nod: 0.3 }); t('son', -98, 248, { h2: [-16, -64] }); t('woman2', -64, 246, { h1: [22, -58] }); oil(-41, 186, 0.7, now);
        t('brother', 4, 246, { sit: 1, seat: 18, legs: 'cross', nod: 0.4 }); A.matt(4, 262, 1.35, 0, 'night'); lying('sick1', 4, 256); t('sick2', 62, 248, { lean: 0.34, nod: 0.35, h1: [20, -42] }); limb([[82, 206], [84, 248]], '#8a5a34', 3); t('mourner', 98, 246, { h1: [14, -62], h2: [16, -58] }); t('child', 116, 250, { k: 0.6 });
        if (m === 2) { const x = lerp(236, 40, p.u); jesus(x, 254, now, { lean: -0.12, to: [x - 34, 206], grip: ramp(s, 3, 4.6) }); }
        const px = m === 2 ? 196 : 214; t('peter', px, 250, { face: -1, h1: m === 2 ? [20, -96] : [8, -46], ...near }); if (m === 2) oil(px - 20, 152, 0.9, now); if (m === 2) t('andrew', 268, 248, { face: -1 });
      });
    },
    /** 天没亮，旁边的垫子空了 */
    wake({ now, p, s }) {
      const v = S.cam(p, now); X.house(v, now, { time: 'night', lit: 0.25 });
      lens(v, 1, () => { A.matt(236, 254, 1.6, 0, 'night'); S.poly([[256, 246], [276, 238], [298, 242], [300, 252], [262, 252]], '#6f7a94'); A.matt(120, 258, 1.5, 0, 'night'); const u = ramp(s, 1.2, 2.6); if (u < 0.3) lying('peter', 122, 250); else person('peter', 142, 256, { sit: 1, seat: 14, legs: 'cross', h1: s > 3.4 ? [38, -26] : undefined, breath: br(now) }); lying('andrew', 40, 254); });
      X.dim(0.12, '14,14,48');
    },
    /** 山坡上祷告；追来的人；往别处走 */
    hill({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m; X.hillside(v, now, { time: m === 0 ? 'night' : 'dawn', crowd: 0, flowers: m > 0 });
      if (m >= 2) lens(v, 0.6, () => { for (let n = 0; n < 6; n++) A.block(-70 + n * 24, 200, 21, 12 + RN[n] * 6, { c: '#978b84', time: 'dawn', seed: n }); A.crowd(-60, 70, 206, 14, now, { k: 0.34, time: 'dawn', spread: 3 }); });
      lens(v, 1, () => {
        const y = HILL.y; const jx = m === 2 ? lerp(300, 326, ramp(s, 2, 6)) : m === 3 ? 360 : 300; jesus(jx, y(jx) + 3, now, m < 2 ? { h: lerp(LIGHT.kneel, LIGHT.stand, m && p.u > 0.9 ? 1 : 0), lean: m ? 0 : 0.1 } : { lean: 0.15 });
        if (m === 1) [['peter', 0], ['andrew', -40], ['james', -78], ['john', -112]].forEach(([w, d], n) => { const x = lerp(-90, 236, p.u) + d, run = p.u < 0.98; person(w, x, y(x) + 3, { step: run ? now * 9 + n : null, lean: run ? 0.22 : 0.16 + 0.05 * swing(now, 4, n), h1: n === 0 && !run ? [30, -70] : undefined }); });
        if (m >= 2) [['peter', 236], ['andrew', 196], ['james', 158], ['john', 124]].forEach(([w, x], n) => { const t = m === 3 && s > 3.6, xx = x + (m === 3 && n ? 30 : 0) + (t ? (s - 3.6) * 13 : 0); person(w, xx, y(xx) + 3, { face: m === 3 && !n && !t ? -1 : 1, step: t ? now * 6 + n : null, breath: br(now, n) }); });
      });
    },
    /** 路上：麻风病人 */
    road({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m, well = m === 3 || (m === 2 && s > 2.4); X.road(v, now, { city: 0 });
      lens(v, 1, () => {
        S.palm(420, 240, 1, now); jesus(176, 256, now, { lean: 0.3 * p.grip, bright: 1 + (m === 2 ? 0.5 * ramp(s, 1.4, 2.6) : 0), to: [214, 200], grip: p.grip });
        [['peter', 124], ['andrew', 86], ['james', 50], ['john', 16]].forEach(([w, x], n) => person(w, x - 36 * p.back, 256 + (n % 2) * 4, { lean: -0.12 * p.back, h1: n % 2 ? [12, -78] : [16, -60], breath: br(now, n) }));
        const lx = lerp(470, 236, p.u), who = well ? 'leperwell' : 'leper';
        if (m === 0) person(who, lx, 256, { face: -1, step: p.u < 0.99 ? now * 4 : null, nod: 0.3, lean: 0.1, h1: [14, -40] });
        else if (m < 3) kneel(who, 238, 258, { face: -1, nod: m === 2 ? -0.1 : 0.35, h1: well ? [24, -46 + 2 * swing(now, 2)] : [22, -42], h2: well ? [18, -40] : [18, -38], ...RIM });
        else { const q = ramp(s, 3.6, 6.8); go(who, 238, 400, q, 256, now, q > 0.015 ? {} : { face: -1, ...RIM }); }
        if (m === 2) glow(236, 214, 70 * ramp(s, 1.6, 2.8), 0.4 * (1 - ramp(s, 4, 6)), '255,240,196');
      });
    },
    /** 进了城，见一个讲一个 */
    tell({ now, p, s }) {
      const v = S.cam(p, now); X.town(v, now, { open: 1, crowd: 18 });
      lens(v, 1, () => { const q = 0.5 + 0.5 * swing(now, 2.4); go('leperwell', 420, 180, ramp(s, 0, 3), 250, now, s > 3 ? { h1: [32, -78 - 10 * q], h2: [26, -62 - 8 * q] } : {}); [['woman', 124], ['elder', 88], ['brother2', 52], ['child', 104]].forEach(([w, x], n) => person(w, x - 20 * (1 - ramp(s, 1, 3.4)), 250 + (n % 2) * 6, { k: w === 'child' ? 0.64 : 1, breath: br(now, n), lean: 0.08, h1: n === 0 ? [14, -82] : undefined })); person('shepherd', 226, 254, { face: -1, h1: [18, -84] }); });
    },
    /** 城外 */
    out({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m; X.desert(v, now, { time: m ? 'day' : 'dusk' }); const t = m ? 'day' : 'dusk';
      lens(v, 0.5, () => { for (let n = 0; n < 7; n++) A.block(-60 + n * 26, 206, 24, 15 + RN[n + 7] * 11, { time: t, seed: n, lit: m ? 0 : 0.9 }); box(-66, 196, 192, 11, X.tone('#c9ae82', t)); });
      if (m) { const u = ramp(s, 0, 9.5); lens(v, 0.62, () => { A.crowd(-330 + 150 * u, 120 + 80 * u, 210, 34, now, { k: 0.6, seed: 4, spread: 8, face: 1 }); A.crowd(520 - 90 * u, 900 - 90 * u, 210, 20, now, { k: 0.6, seed: 17, spread: 8, face: -1 }); }); lens(v, 0.84, () => { A.crowd(-260 + 170 * u, 30 + 80 * u, 226, 18, now, { k: 1, seed: 30, spread: 10, face: 1 }); }); }
      lens(v, 1, () => { jesus(300, 250, now, { h: m ? LIGHT.stand : LIGHT.sit }); if (m) { person('peter', 236, 250, { face: -1, h1: [17, -92], breath: br(now) }); person('andrew', 346, 250, { face: 1 }); person('john', 378, 254, { face: 1 }); } else { person('peter', 226, 254, { sit: 1, seat: 14, legs: 'cross', nod: 0.1, ...RIM }); person('john', 372, 256, { face: -1, sit: 1, seat: 14, legs: 'cross' }); } });
    },
  };
  /** 水面上的一圈涟漪 */
  function g2(x, y, r, now) { const { g } = K; g.beginPath(); g.ellipse(x, y, r + Math.sin(now * 2) * 2, (r + Math.sin(now * 2) * 2) * 0.26, 0, 0, 6.283); g.strokeStyle = 'rgba(236,248,248,.6)'; g.lineWidth = 1.5; g.stroke(); }
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
