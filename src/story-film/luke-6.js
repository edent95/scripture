// 《路加福音》第 6 章，「讲成故事」的写法：田边和会堂里的安息日争论；右手枯干的人伸出手来，后来也站在平地上听；几个比方都演成小场面。
// 耶稣只画光。布景在 gospel-stage.js，那只近看的手和比方里的小场面写在这里；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = seen[set] ?? BASE[set], p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步；朝要去的那一边 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);
const wrap1 = (n) => ((n % 1) + 1) % 1;
const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const C0 = { cx: 200, cy: 150, z: 1 };

const { START, BEATS: ROWS } = visits({
  field: { ...C0, x: 120, eat: 0, ask: 0, ans: 0 }, bread: { ...C0, u: 0 },
  syn: { ...C0, who: 74, seat: 1, up: 0, lk: 0, mad: 0, talk: 0, glad: 0 }, hand: { ...C0, u: 0 },
  mount: { ...C0, day: 0, n: 0, jud: 0, x: 0 }, plain: { ...C0, x: 250, up: 0, share: 0, cheer: 0, rich: 0, own: 0, bowl: 0, press: 0 },
  slap: { ...C0, u: 0 }, lend: { ...C0, u: 0 }, market: { ...C0, u: 0 }, pit: { ...C0, u: 0 }, beam: { ...C0, u: 0 }, thorn: { ...C0, u: 0 },
  build: { ...C0, dig: 0, w1: 0, w2: 0, rain: 0, fall: 0 }, home: { ...C0, u: 0 }, town: { ...C0, x: 60 },
}, [
  ['安息日那天，路两边的麦子', 'field', 7, { x: 210, cx: 170, cy: 152, z: 1.1 }],
  ['西门顺手掐了几穗', 'field', 6, { eat: 1, cx: 134, cy: 176, z: 2.2 }],
  ['说话的是几个法利赛人', 'field', 7, { ask: 1, cx: 314, cy: 154, z: 1.6 }],
  ['彼得嘴里还嚼着', 'field', 5, { eat: 0.5, cx: 128, cy: 164, z: 2.6 }],
  ['耶稣替他们答了', 'field', 6, { ans: 1, cx: 246, cy: 152, z: 1.35 }],
  ['大卫进了上帝的殿', 'bread', 8, { u: 1, cx: 200, cy: 158, z: 1.35 }],
  ['到了另一个安息日', 'syn', 7, { lk: 0, cx: 196, cy: 146, z: 0.95 }],
  ['会堂里有一个人，右手总是藏在', 'syn', 6, { cx: 84, cy: 168, z: 2.2 }],
  ['今天却有人看他', 'syn', 6, { lk: 1, cx: 200, cy: 156, z: 1.2 }],
  ['他们不是可怜他', 'syn', 6, { cx: 352, cy: 158, z: 2.1 }],
  ['「起来，」耶稣对那个人说', 'syn', 5, { talk: 1, cx: 146, cy: 158, z: 1.6 }],
  ['中间，就是谁都看得见他的地方', 'syn', 7, { seat: 0, who: 176, talk: 0, cx: 186, cy: 154, z: 1.25 }],
  ['耶稣问那些盯着他的人', 'syn', 6, { talk: 1, cx: 298, cy: 156, z: 1.5 }],
  ['「把手伸出来。」', 'syn', 5, { talk: 0, cx: 204, cy: 160, z: 2 }],
  ['偏偏是这只手', 'hand', 6, { cx: 200, cy: 150, z: 1.05 }],
  ['手指一根一根张开了', 'hand', 7, { u: 1, cx: 214, cy: 146, z: 1.25 }],
  ['那些人「气得失去了理智」', 'syn', 6, { up: 1, mad: 1, cx: 356, cy: 158, z: 1.7 }, { up: 1 }],
  ['那个人从他们旁边走过去', 'syn', 7, { who: -60, glad: 1, cx: 60, cy: 156, z: 1.4 }],
  ['那些日子，耶稣上山去祷告', 'mount', 7, { cx: 306, cy: 140, z: 1.7 }],
  ['山下的火堆一个一个灭了', 'mount', 7, { x: 1, cx: 134, cy: 152, z: 0.92 }],
  ['天亮了，他把门徒都叫来', 'mount', 7, { day: 1, n: 1, cx: 170, cy: 150, z: 1 }],
  ['彼得、安得烈、雅各、约翰，是打鱼的', 'mount', 8, { cx: 84, cy: 176, z: 1.7 }],
  ['最后叫到的是加略人犹大', 'mount', 6, { jud: 1, cx: -90, cy: 172, z: 2 }],
  ['耶稣和他们下了山', 'plain', 7, { cx: 200, cy: 144, z: 0.92 }, { x: 420 }],
  ['人人都想摸他一下', 'plain', 6, { cx: 236, cy: 158, z: 1.6 }],
  ['会堂里的那个人也在', 'plain', 6, { own: 1, cx: 146, cy: 168, z: 2.2 }],
  ['耶稣抬头看着他的门徒', 'plain', 6, { up: 1, cx: 300, cy: 154, z: 1.45 }],
  ['人群里有个女人', 'plain', 7, { share: 1, own: 0, cx: 96, cy: 184, z: 2.4 }],
  ['为了他被人恨、被人骂', 'plain', 6, { cheer: 1, share: 0, cx: 190, cy: 150, z: 1.12 }],
  ['人群的外边，也有骑着牲口', 'plain', 7, { cheer: 0, rich: 1, cx: -110, cy: 156, z: 1.5 }],
  ['「要爱你们的仇敌，」耶稣说', 'plain', 6, { cx: 226, cy: 150, z: 1.25 }],
  ['会堂里那几张脸，也算仇敌吗', 'syn', 6, { lk: 0.6, who: -200, cx: 362, cy: 146, z: 2.5 }, { who: -200, up: 1 }],
  ['有人打你这边的脸', 'slap', 8, { u: 1, cx: 206, cy: 158, z: 1.5 }],
  ['邻居提着', 'lend', 6, { cx: 200, cy: 156, z: 1.35 }],
  ['「要借出去而不指望收回。」', 'lend', 7, { u: 1, cx: 216, cy: 172, z: 1.9 }],
  ['「不要评断别人', 'plain', 6, { cx: 384, cy: 162, z: 2 }],
  ['「要给别人，就会有给你们的。」', 'market', 6, { cx: 200, cy: 152, z: 1.2 }],
  ['大方的人，会把麦子按实', 'market', 8, { u: 1, cx: 214, cy: 178, z: 2.2 }],
  ['「瞎子难道能给瞎子领路吗？」', 'pit', 7, { u: 1, cx: 206, cy: 162, z: 1.3 }],
  ['一个人的脸上', 'beam', 7, { cx: 200, cy: 146, z: 1.3 }],
  ['木头一转，旁边的人', 'beam', 5, { u: 1, cx: 196, cy: 144, z: 1.1 }],
  ['一棵树好不好，看它结什么', 'thorn', 7, { u: 1, cx: 208, cy: 158, z: 1.3 }],
  ['「你们为什么叫我『主啊，主啊』', 'plain', 6, { bowl: 0, press: 1, cx: 244, cy: 150, z: 1.05 }],
  ['他讲了最后一个比方', 'build', 5, { dig: 0.15, w2: 0.2, cx: 200, cy: 148, z: 0.95 }],
  ['头一个先往下挖', 'build', 8, { dig: 1, w2: 0.8, cx: 96, cy: 206, z: 1.8 }],
  ['另一个嫌麻烦', 'build', 7, { w1: 1, w2: 1, cx: 200, cy: 150, z: 0.98 }, { dig: 1 }],
  ['后来下了大雨', 'build', 6, { rain: 0.6, cx: 200, cy: 144, z: 0.9 }],
  ['水撞在头一座房子上', 'build', 6, { rain: 1, cx: 92, cy: 166, z: 1.7 }],
  ['另一座，「河水一冲', 'build', 7, { fall: 1, cx: 320, cy: 164, z: 1.5 }],
  ['前面就是迦百农', 'town', 7, { x: 170, cx: 210, cy: 150, z: 1.02 }],
]);
export const BEATS = ROWS;

const MORE = {
  hurt: robe(FOLK.man, '#a8a07a', '#847d5c', { beard: '#5a4a40', hair: '#5a4a40', sash: '#7a4f3a' }), poorw: robe(FOLK.woman, '#8a7f6a', '#6a604e', { wrap: '#c9bfa2', band: '#6a604e' }), kid: robe(FOLK.child, '#c9a05a', '#a07c3e'),
  bully: robe(FOLK.brother2, '#7a3f3a', '#5c2e2a', { sash: '#d9b060' }), meek: robe(FOLK.isaac, '#e6d8b4', '#c4b48f', { sash: '#8a7a50' }), lender: robe(FOLK.lot, '#5f7f8a', '#466069', { sash: '#e0c07a' }), needy: robe(FOLK.man2, '#a08a6a', '#7d6a4e', {}),
  seller: robe(FOLK.brother, '#b8763f', '#925a2c', { turban: '#efe2c0' }), buyer: robe(FOLK.woman2, '#4f7f86', '#3a6167', {}), beamer: robe(FOLK.elder, '#6f5f8f', '#54476e', {}), mote: robe(FOLK.isaac, '#a9b06a', '#838a4c', {}),
  mason1: robe(FOLK.brother, '#c98a4a', '#a26c36', { gown: 0 }), mason2: robe(FOLK.brother2, '#7a9a86', '#5d7a68', { gown: 0 }), fine: robe(FOLK.solomon, '#6f3f8f', '#532e6d', { crown: 0, turban: '#f0c46a' }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), A = X.A, { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, jar, oil } = S, { tone } = X;
  const rim = { rim: 0.6, rimC: LIGHT.rim }, clip = (x, y, w, h, f) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); f(); g.restore(); };
  /** 一只近看的右手，从左边伸过来；o 0 蜷着、枯瘦 → 1 张开。squeeze 再握一下 */
  const bigHand = (x, y, o, k = 1) => put(x, y, k, () => {
    const c = X.mix('#8a6a55', '#a26a44', o), d = X.mix('#6d5244', '#83522f', o), w = lerp(0.72, 1, o); poly([[-300, -40], [-96, -30 * w], [-90, 30 * w], [-300, 50]], '#a8a07a'); poly([[-300, 20], [-92, 12], [-90, 30 * w], [-300, 50]], '#847d5c'); limb([[-94, -31 * w], [-90, 31 * w]], '#e8cf9a', 7);
    limb([[-88, 0], [-20, 0]], c, 40 * w); oval(6, 0, 40, 30 * lerp(0.86, 1, o), c); if (o < 0.6) for (const q of [-9, 1, 11]) limb([[-60, q], [-14, q * 1.3]], d, 1.6);
    const seg = (a, t1, t2, t3, l, th) => { const p1 = [a[0] + Math.cos(t1) * l, a[1] + Math.sin(t1) * l], p2 = [p1[0] + Math.cos(t2) * l * 0.8, p1[1] + Math.sin(t2) * l * 0.8], p3 = [p2[0] + Math.cos(t3) * l * 0.6, p2[1] + Math.sin(t3) * l * 0.6]; limb([a, p1, p2, p3], d, th + 3); limb([a, p1, p2, p3], c, th); };
    for (let n = 3; n >= 0; n--) { const u = cl(o * 1.8 - n * 0.22), f = [-0.34, -0.12, 0.1, 0.34][n]; seg([32 - Math.abs(n - 1.5) * 3, -20 + n * 13.4], lerp(0.5, f, u), lerp(1.9, f, u), lerp(3.1, f, u), lerp(23, [32, 36, 34, 27][n], u), lerp(10, 12.4, u)); }
    const u = cl(o * 1.6 - 0.3); seg([-8, -20], lerp(-0.1, -1.05, u), lerp(1, -0.7, u), lerp(1.7, -0.5, u), 24, 13);
  });
  const SEATS = [['scribe', 372], ['pharisee', 412], ['scribe2', 334]];

  const syn = ({ now, p, B }) => {
    const v = cam(p, now), t = Math.sin(now * 1.5); X.synagogue(v, now, { seated: 5 }); lens(v, 1, () => {
      box(306, 224, 132, 16, '#a89484', 2); limb([[306, 225], [438, 225]], '#cdb9a4', 2.4); box(40, 226, 66, 14, '#a89484', 2); limb([[40, 227], [106, 227]], '#cdb9a4', 2);
      if (p.up < 0.5) SEATS.forEach(([w, x], i) => person(w, x, 240, { face: -1, sit: 1, seat: 16, lean: 0.12 * p.lk, nod: 0.05 + 0.03 * Math.sin(now + i), h1: i === 1 && p.lk > 0.4 ? [24, -46] : undefined })); else { const m = p.mad; person('scribe2', 326, 246, { h1: [26, -58 + t * 4 * m], lean: 0.12, nod: 0.12 }); person('pharisee', 368, 246, { face: -1, lean: 0.14, h1: [28, -70 + Math.sin(now * 7) * 3 * m], h2: [18, -50] }); person('scribe', 410, 246, { face: -1, lean: 0.16, nod: 0.2, h1: [24, -56] }); }
      X.jesus(250, 246, now, { bright: 1 + 0.25 * p.talk, lean: 0.2 * p.talk * (p.who > 150 && p.seat < 0.5 ? 1 : -1) });
      const w = going(p, B, 'who', now, 4.6), st = p.seat; if (p.who > -120) person('hurt', p.who, 242, { face: p.glad > 0.5 ? -1 : 1, sit: st, seat: 16, step: st > 0.1 ? null : w, nod: p.glad > 0.5 ? 0.45 : st > 0.5 ? 0.3 : 0.1, h1: p.glad > 0.5 ? [26, -66] : st > 0.5 ? [8, -24] : w ? [8, -42] : [32, -60], h2: p.glad > 0.5 ? undefined : [12, -38], ...(st < 0.5 ? rim : {}) });
      if (st > 0.5) poly([[p.who - 2, 206], [p.who + 16, 210], [p.who + 12, 224], [p.who - 2, 222]], '#847d5c'); // 右手藏在袖子里
    });
  };

  return named(START, {
    syn,
    field({ now, p, B }) {
      const v = cam(p, now), w = going(p, B, 'x', now, 5.5), t = Math.sin(now * 5); X.road(v, now, { time: 'noon', wheat: 1 }); lens(v, 1, () => {
        X.jesus(p.x, 254, now, { bright: 1 + 0.2 * p.ans, lean: p.ans > 0.5 ? 0.18 : 0 }); person('james', p.x - 142, 250, { step: w, h1: p.eat > 0.3 && !w ? [14, -62] : undefined }); person('john', p.x - 114, 256, { step: w, h1: !w ? [26, -46] : undefined, h2: [22, -42] });
        person('peter', p.x - 76, 252, { step: w, face: p.ask > 0.5 ? 1 : 1, nod: p.eat > 0.8 ? 0.3 : 0, h1: p.eat > 0.8 ? [20, -50 + t] : p.eat > 0.3 ? [22, -68] : undefined, h2: p.eat > 0.3 ? [18, -46 - t * 0.6] : undefined });
        if (p.eat > 0.3 && !w) { const hx = p.x - 76 + 21, hy = 252 - (p.eat > 0.8 ? 53 : 70); for (let n = 0; n < 3; n++) { limb([[hx - 2 + n * 3, hy + 6], [hx + n * 4, hy - 8]], '#d8a83e', 1.8); oval(hx + n * 4.4, hy - 11, 2, 5, '#f0cf74', 0.2); } if (p.eat > 0.8) for (let n = 0; n < 10; n++) { const u = wrap1(now * 0.7 + RN[n]); oval(hx + u * 34, hy - u * 16 + RN[n + 9] * 12, 1.6, 1, `rgba(255,240,190,${0.9 * (1 - u)})`); } }
        if (p.ask > 0.02 || p.x > 180) { person('pharisee', 330, 250, { face: -1, h1: p.ask > 0.5 && p.ans < 0.5 ? [36, -68 + Math.sin(now * 2) * 2] : [16, -46] }); person('scribe', 366, 252, { face: -1, nod: 0.1, h1: [14, -52] }); person('scribe2', 400, 250, { face: -1 }); }
      }); lens(v, 1.06, () => X.wheatFront(now, 298));
    },
    /** 大卫逃命的时候，在殿里拿的饼 */
    bread({ now, p }) {
      const v = cam(p, now), u = p.u; S.wash(['#5a3f4a', '#8a5f50', '#b0805c']); lens(v, 1, () => {
        for (const x of [-120, 40, 360, 520]) A.pillar(x, 236, 240, 26, '#c9a87c'); for (let n = -14; n < 22; n++) limb([[n * 24, 20], [n * 24 + Math.sin(now * 0.6 + n) * 1.5, 226]], n % 2 ? '#7a3f5f' : '#4f4a7a', 9); box(-1500, 10, 3400, 14, '#d9a24a'); flat(232, '#8f6a52');
        X.lampstand(330, 236, 78, now); glow(200, 180, 150, 0.4); box(128, 196, 116, 8, '#e0b060', 2); for (const x of [134, 230]) box(x, 204, 7, 34, '#b5853c'); for (let r = 0; r < 2; r++) for (let n = 0; n < 6; n++) if (!(r === 1 && n > 5 - Math.floor(u * 3.9))) A.loaf(142 + n * 17, 196 - r * 8, 0.72);
        person('davidboy', 266, 248, { face: -1, h1: u < 0.5 ? [26, -58] : [16, -60], lean: 0.08 }); if (u > 0.4) A.loaf(251, 194, 0.7); person('eli', 100, 246, { h1: [24, -52] });
        for (const [w, x] of [['brother2', 310], ['brother', 348]]) { person(w, x, 252, { face: -1, h1: u > 0.6 ? [20, -62] : [22, -46] }); if (u > 0.6) A.loaf(x - 20, 193, 0.62); } });
    },
    hand({ now, p }) {
      const v = cam(p, now), o = p.u > 0.98 ? 1 - 0.75 * Math.max(0, Math.sin(now * 1.7)) ** 2 : p.u; S.wash(['#a08c84', '#bfa793', '#d3bb9d']); lens(v, 0.8, () => { for (let r = 0; r < 8; r++) limb([[-1500, 10 + r * 36], [1900, 10 + r * 36]], 'rgba(90,60,54,.13)', 2); for (let n = -10; n < 16; n++) for (let r = 0; r < 7; r++) limb([[n * 90 + (r % 2) * 45, 10 + r * 36], [n * 90 + (r % 2) * 45, 46 + r * 36]], 'rgba(90,60,54,.1)', 2); });
      lens(v, 1, () => { X.jesus(372, 330, now, { h: 330, bright: 1.05 }); glow(230, 150, 130, 0.35 * p.u, '255,226,152'); bigHand(196, 150 + Math.sin(now * 2.2) * 1.4 * (1 - p.u), Math.max(o, 0.02), 1); });
    },
    /** 山上一整夜的光；天亮叫来十二个人 */
    mount({ now, p }) {
      const v = cam(p, now), d = p.day > 0.5; X.hillside(v, now, { time: d ? 'dawn' : 'night', crowd: 0, flowers: d ? 1 : 0 }); lens(v, 1, () => {
        const H = (x) => 252 - (252 - (250 - 52 * (() => { const k = cl((x - 90) / 210); return k * k * (3 - 2 * k); })())); if (!d) { for (let n = 0; n < 6; n++) { const on = 1 - ramp(p.x, 0.05 + n * 0.11, 0.2 + n * 0.11), x = -66 + n * 29; limb([[x - 7, 250 + (n % 2) * 9], [x + 7, 247 + (n % 2) * 9]], '#3a2a30', 3); S.blaze(x, 248 + (n % 2) * 9, 12, 17 * on, now, on); X.lying(['james', 'levi', 'peter', 'andrew', 'thomas', 'john'][n], x + 8, 266 + (n % 2) * 9, { k: 0.5, rim: 0 }); } X.jesus(318, H(318) + 4, now, { h: LIGHT.kneel, bright: 1.15 }); S.above(318, H(318), 0.35, now); return; }
        X.jesus(262, H(262) + 6, now, { bright: 1, lean: -0.1 }); const T = ['peter', 'andrew', 'james', 'john', 'levi', 'simonz', 'philipg', 'bartholomew', 'thomas', 'jamesalph', 'thaddaeus']; T.forEach((w, i) => person(w, 190 - i * 27, H(190 - i * 27) + 6 + (i % 2) * 6, { k: 0.95, nod: 0.03 * Math.sin(now + i), breath: Math.sin(now + i) * 0.5, ...(i < 3 ? rim : {}) })); const jx = lerp(-190, -118, p.jud); person('judas', jx, 258, { k: 0.95, step: p.jud > 0.02 && p.jud < 0.98 ? now * 5 : null }); });
    },
    plain({ now, p, B }) {
      const v = cam(p, now), t = Math.sin(now * 1.4), jw = Math.abs(p.x - B.p.x) > 1; sky('day', v, now, { sun: [80, 26, 16], hills: ['#a5b0a0', '#94a27c'] }); lens(v, 0.6, () => { flat(200, '#b3b26c'); for (let n = 0; n < 9; n++) S.bush(-500 + n * 130, 206, 0.6, '#7f9058'); }); lens(v, 0.86, () => { flat(214, '#b9b46c'); A.crowd(-420, 560, 220, 52, now, { k: 0.98, spread: 16, seed: 9, arms: p.cheer * 0.7 }); });
      lens(v, 1, () => {
        flat(238, '#c2ba74'); for (let n = 0; n < 60; n++) { const x = -640 + RN[n] * 1640; limb([[x, 262 + RN[n + 60] * 40], [x + Math.sin(now + n) * 1.4, 254 + RN[n + 60] * 40]], '#8f9450', 2); }
        const S4 = [['peter', 316, 0], ['john', 350, 6], ['levi', 384, 0], ['simonz', 418, 6]]; for (const [w, x, o] of S4) person(w, x, 250 + o, { face: -1, nod: 0.05, ...(x < 340 ? rim : {}) });
        X.jesus(p.x, 254, now, { lean: jw ? -0.12 : 0.12 * p.up, bright: 1 + 0.15 * p.press, to: p.up < 0.5 ? [204, 206] : null, grip: p.up < 0.5 ? 0.9 : 0 });
        if (p.press < 0.5) person('widowp', 200, 250, { h1: p.up < 0.5 ? [22, -52] : [14, -44], nod: 0.1, ...rim }); if (p.bowl < 0.5) person('blind', 172, 258, { h1: p.up < 0.5 ? [30, -62 + t] : undefined, nod: 0.1 });
        const c = p.cheer > 0.5 ? Math.abs(Math.sin(now * 3)) : 0; person('hurt', 132, 252 - c * 7, { h1: p.bowl > 0.5 ? [27, -62] : p.own > 0.5 ? [26, -64 + t] : p.cheer > 0.5 ? [18, -94] : [16, -46], h2: p.bowl > 0.5 ? [22, -61] : p.cheer > 0.5 ? [-12, -92] : undefined, nod: p.bowl > 0.5 || p.own > 0.5 ? 0.35 : 0, ...rim });
        if (p.bowl > 0.5) { poly([[149, 187], [165, 187], [161, 194], [153, 194]], '#a26a44'); glow(157, 186, 16, 0.5, LIGHT.rim); }
        person('poorw', 88, 254, { face: -1, h1: p.share > 0.5 ? [22, -46] : [14, -44], h2: p.share > 0.5 ? [12, -50] : undefined, nod: 0.25 }); person('kid', 60, 258, { k: 0.66, h1: p.share > 0.5 ? [20, -58] : p.cheer > 0.5 ? [14, -92] : undefined }); if (p.share > 0.5) { A.loaf(68, 212, 0.5, 0); A.loaf(78, 206, 0.34, 0); }
        person('mourner', 20, 256, { nod: 0.3, h1: [10, -72] });
        const o = p.rich > 0.5 ? Math.sin(now * 1.2) * 3 : 0; if (p.rich > 0.02) { S.donkey(-120 + o, 262, 1.35, now, { face: 1 }); person('fine', -124 + o, 246, { sit: 1, seat: 28, h1: [26, -36], nod: 0.1, k: 0.96 }); limb([[-99 + o, 211], [-72 + o, 204]], '#8f3f3a', 2); person('servant', -176, 262, {}); }
      });
    },
    /** 被人拿走外衣，也不还手 */
    slap({ now, p }) {
      const v = cam(p, now), u = p.u, s = ramp(u, 0.1, 0.3) * (1 - ramp(u, 0.35, 0.5)), k = ramp(u, 0.55, 0.95); sky('day', v, now, { sun: null, hills: null }); lens(v, 0.8, () => { for (let n = 0; n < 11; n++) A.block(-520 + n * 92, 224, 84, 84 + RN[n] * 40, { seed: n * 4, door: n % 2 }); }); lens(v, 1, () => { flat(222, '#cdb084'); for (let n = 0; n < 30; n++) oval(-500 + RN[n] * 1400, 240 + RN[n + 40] * 50, 8, 2, 'rgba(120,86,56,.2)');
        person('meek', 160 - s * 5, 252, { nod: -0.25 * s, lean: -0.14 * s, h1: k > 0.3 ? [30, -48] : undefined }); person('bully', lerp(216, 262, k), 252, { face: k > 0.6 ? 1 : -1, lean: 0.2 * s, h1: s > 0.05 ? [lerp(14, 40, s), -80] : k > 0.05 ? [22, -58] : [14, -44], h2: k > 0.05 ? [16, -50] : undefined, step: k > 0.6 && k < 0.99 ? now * 6 : null });
        const cx = k < 0.05 ? 0 : lerp(192, 280, k); if (cx) { poly([[cx - 12, 192], [cx + 10, 190], [cx + 16, 234], [cx - 18, 236]], '#4f7a6a'); poly([[cx, 191], [cx + 10, 190], [cx + 16, 234], [cx + 2, 236]], '#3b5e52'); } else poly([[150, 176], [158, 172], [160, 236], [142, 238]], '#4f7a6a'); });
    },
    /** 门口借粮：装满，不记账 */
    lend({ now, p }) {
      const v = cam(p, now), u = p.u; sky('dusk', v, now, { sun: [60, 142, 18] }); lens(v, 1, () => { flat(236, '#a5805c'); box(210, 60, 1500, 182, '#c9a883'); box(204, 52, 1500, 12, '#a07a58'); box(236, 116, 78, 126, '#6b4630', 3); box(244, 124, 62, 118, '#ffcf82'); glow(275, 180, 110, 0.45); for (let n = 0; n < 18; n++) box(330 + RN[n] * 400, 76 + RN[n + 20] * 140, 22, 4, 'rgba(110,70,50,.16)');
        box(288, 214, 40, 28, '#8a5f3c', 2); poly([[288, 214], [308, 202], [328, 214]], '#e6b84e'); person('lender', 256, 250, { face: -1, lean: 0.12, nod: 0.2, h1: [34, -56], h2: [24, -52] }); person('needy', 166, 252, { nod: 0.2, h1: [26, -46], h2: [18, -44] });
        const h = lerp(8, 34, u); poly([[186, 212], [212, 212], [216, 212 + h], [208, 250], [188, 250], [182, 212 + h]], '#c2a878'); limb([[186, 212], [212, 212]], '#8f7a50', 3); poly([[213, 188], [232, 190], [229, 202], [216, 200]], '#8a5a34'); if (u > 0.05) for (let n = 0; n < 20; n++) { const q = wrap1(now * 1.3 + RN[n]); oval(212 - q * 12 + RN[n + 9] * 6, 196 + q * 20, 1.8, 1.4, '#f4cf6e'); } });
    },
    /** 量麦子：按实、摇一摇、满得往外流，倒进衣襟 */
    market({ now, p }) {
      const v = cam(p, now), u = p.u, sh = Math.sin(now * 14) * 2 * ramp(u, 0.2, 0.3) * (1 - ramp(u, 0.45, 0.55)), pour = ramp(u, 0.6, 0.75); sky('day', v, now, { sun: null, hills: ['#c2ac8c', '#a9946c'] }); lens(v, 0.8, () => { for (let n = 0; n < 10; n++) A.block(-500 + n * 104, 222, 90, 56 + RN[n] * 40, { seed: n * 5, door: 1 }); A.crowd(-200, 520, 226, 10, now, { k: 1.05, seed: 40 }); });
      lens(v, 1, () => { flat(234, '#cdb084'); for (const x of [96, 292]) limb([[x - 40, 236], [x - 40, 96]], '#6b4a32', 5); poly([[44, 100], [60, 74], [250, 74], [266, 100]], '#b8563f'); for (let n = 0; n < 5; n++) poly([[60 + n * 44, 100], [74 + n * 38, 74], [90 + n * 38, 74], [80 + n * 44, 100]], '#ecdcb8'); for (const x of [92, 130]) { poly([[x - 20, 214], [x + 20, 214], [x + 24, 250], [x - 24, 250]], '#c2a878'); poly([[x - 20, 214], [x, 198], [x + 20, 214]], '#e6b84e'); }
        person('seller', 178, 252, { lean: 0.12 + 0.14 * pour, nod: 0.2, h1: [36, -58 + sh], h2: pour > 0.1 ? [30, -62] : [30, -76 + Math.abs(sh) * 2] }); person('buyer', 268, 252, { face: -1, nod: 0.25, h1: [26, -44], h2: [20, -42] }); poly([[232, 212], [262, 208], [260, 224], [244, 228], [232, 222]], '#b4d0d4');
        put(222, 200 + sh * 0.5, 1, () => { poly([[-14, -20], [14, -20], [11, 3], [-11, 3]], '#8a5a34'); limb([[-14, -20], [14, -20]], '#5a3a24', 2.6); limb([[-12.4, -8], [12.4, -8]], '#5a3a24', 2); poly([[-14, -20], [0, -33 - 4 * ramp(u, 0.45, 0.6)], [14, -20]], '#e6b84e'); }, 0.75 * pour);
        if (u > 0.45) for (let n = 0; n < 36; n++) { const q = wrap1(now * 1.1 + RN[n]); oval(lerp(234, 250, q) + (RN[n + 9] - 0.5) * 12, 186 + q * 28 + (RN[n + 30] > 0.7 ? q * 42 : 0), 2, 1.5, n % 2 ? '#f6d684' : '#d9a23e'); } if (pour > 0.5) { poly([[234, 214], [248, 204], [261, 211]], '#e6b84e'); for (let n = 0; n < 14; n++) oval(224 + RN[n] * 44, 254 + RN[n + 9] * 6, 1.8, 1.3, '#d9a23e'); } });
    },
    /** 瞎子领瞎子 */
    pit({ now, p }) {
      const v = cam(p, now), u = p.u, a = lerp(70, 226, ramp(u, 0, 0.78)), f = ramp(u, 0.8, 1), w = u < 0.78 && u > 0.01 ? now * 4 : null; sky('day', v, now, { sun: [330, 30, 16], hills: ['#b7a894', '#a5917a'] }); lens(v, 1, () => {
        flat(232, '#c9ae78'); poly([[214, 244], [312, 240], [326, 252], [300, 300], [232, 300], [204, 256]], '#4a3430'); poly([[232, 256], [296, 252], [290, 300], [240, 300]], '#2c1f22'); limb([[204, 256], [214, 244], [312, 240], [326, 252]], '#e2c890', 3);
        const one = (k, x, q) => clip(-600, -300, 1500, 300 + 268 + 0, () => person(k, x + q * 14, 256 + q * 44, { lean: q * 0.5, step: q > 0.01 ? null : w, nod: -0.1, h1: q > 0.1 ? [36, -96] : [34, -60 + Math.sin(now * 3) * 4], h2: q > 0.1 ? [-20, -92] : undefined }));
        person('jamesalph', a - 46, 258, { step: w, nod: -0.1, h1: [36, -74], lean: f * 0.25 }); limb([[a - 26, 210], [a - 14, 258]], '#8a5a34', 3); one('blind', a, f); if (f > 0.05) poly([[204, 258], [326, 254], [340, 300], [180, 300]], 'rgba(0,0,0,0)'); if (f > 0.5) S.dust(262, now, 0.2); });
    },
    /** 脸上横着大木头的人，要替别人挑木屑 */
    beam({ now, p }) {
      const v = cam(p, now), u = p.u, sw = Math.sin(u * 3.14); sky('day', v, now, { sun: null, hills: null }); lens(v, 0.7, () => { for (let n = 0; n < 10; n++) A.block(-460 + n * 100, 224, 92, 76 + RN[n + 3] * 46, { seed: n * 6, door: n % 2 }); }); lens(v, 1, () => { flat(226, '#cdb084');
        person('mote', 270, 252, { face: -1, sit: u > 0.2 ? 0 : 0, lean: u > 0.2 ? 0.55 : 0.02, nod: u > 0.2 ? 0.35 : -0.05, h1: u > 0.2 ? [16, -74] : [14, -62] }); person('woman2', 62, 254, { lean: u > 0.2 ? 0.6 : 0, nod: u > 0.2 ? 0.3 : 0, h1: u > 0.2 ? [12, -72] : undefined }); person('boy', 20, 258, { k: 0.72 });
        person('beamer', 168, 252, { lean: 0.1, nod: 0.02, h1: [40, -84 + Math.sin(now * 3) * 2], h2: [14, -44] }); put(183, 157, 1, () => { poly([[-104, -7], [96, -8], [96, 7], [-104, 6]], '#8a5a34'); poly([[-104, 1], [96, 0], [96, 7], [-104, 6]], '#6b4329'); box(92, -8, 6, 15, '#c79a62', 1); for (const x of [-70, -30, 24, 60]) limb([[x, -4], [x + 20, -3]], '#a87446', 1.6); }, -0.05 - 0.34 * sw + Math.sin(now * 1.7) * 0.03); });
    },
    /** 荆棘上收不到无花果 */
    thorn({ now, p }) {
      const v = cam(p, now), u = p.u, o = Math.sin(now * 5) * 1.5 * (u > 0.5 ? 1 : 0); sky('day', v, now, { sun: [70, 34, 16], hills: ['#a9a582', '#97926c'] }); lens(v, 1, () => { flat(234, '#b9ae72'); S.tree(338, 240, 1.4, '#5a8a55', '#46703f'); for (const [x, y] of [[312, 150], [336, 164], [362, 146], [326, 124], [352, 118], [372, 170]]) { oval(x, y, 5, 6, '#6f3f6a'); oval(x, y - 6, 1.6, 2.4, '#4a2f4a'); }
        for (let n = 0; n < 16; n++) { const a = -2.9 + n * 0.17, l = 44 + RN[n] * 34, x0 = 96 + (n - 8) * 2, x1 = x0 + Math.cos(a) * l, y1 = 246 + Math.sin(a) * l; limb([[x0, 248], [(x0 + x1) / 2 + 7, (248 + y1) / 2 - 6], [x1, y1]], n % 2 ? '#6b5636' : '#7f6a42', 3); for (const k of [0.4, 0.62, 0.85]) { const x = lerp(x0, x1, k), y = lerp(248, y1, k) - 3; limb([[x, y], [x + 6, y - 6]], '#4f3f28', 1.7); limb([[x, y], [x - 5, y - 6]], '#4f3f28', 1.7); } }
        person('farmer', 184, 254, { face: -1, lean: 0.2, nod: 0.25, h1: u > 0.5 ? [24, -56 + o] : [44, -40] }); X.basket(226, 258, 1); });
    },
    /** 两座房子：一座挖到岩石，一座直接盖在地上 */
    build({ now, p }) {
      const v = cam(p, now), r = p.rain, wet = r > 0.3, dig = p.dig, f = ramp(p.fall, 0.25, 1), t = Math.sin(now * 3); sky(wet ? 'storm' : 'day', v, now, { sun: wet ? null : [200, 20, 16], hills: wet ? ['#3a4550', '#303a44'] : ['#b7ae8a', '#a39c70'] }); const dm = (c) => X.mix(c, '#26323f', wet ? 0.42 : 0);
      const wall = (x, y, w, h, c = '#d8bd92') => { box(x, y - h, w, h, dm(c)); for (let q = 0; q * 13 < h - 4; q++) for (let n = 0; n < 5; n++) if (n * 20 + (q % 2) * 9 < w - 16) box(x + 3 + n * 20 + (q % 2) * 9, y - 12 - q * 13, 16, 9, dm(n % 2 ? '#c9ab7e' : '#e0c9a0'), 2); };
      const home = (h) => { wall(-46, 0, 92, 78 * h); if (h > 0.95) { box(-52, -86, 104, 10, dm('#a88a62'), 1); box(-13, -44, 26, 44, dm('#5a3d2c'), 2); box(-38, -58, 14, 15, dm('#5a3d2c'), 1); box(24, -58, 14, 15, dm('#5a3d2c'), 1); } };
      lens(v, 1, () => {
        flat(236, dm('#c29a68')); // 剖开的土
        box(-1600, 268, 3600, 900, dm('#a57f56')); poly([[-1600, 286], [-200, 290], [40, 278], [150, 282], [240, 292], [1900, 292], [1900, 1300], [-1600, 1300]], dm('#7d7470')); for (let n = 0; n < 40; n++) oval(-500 + RN[n] * 1400, 300 + RN[n + 40] * 50, 13, 3, dm('#94897f'));
        const px = 92, pd = 46 * dig; if (dig > 0.02) box(px - 50, 235, 100, pd, dm('#6f5236')); if (p.w1 < 0.02) { put(px + 72, 238, 1, () => poly([[-24 * dig, 0], [0, -26 * dig], [30 * dig, 0]], dm('#a57f56'))); clip(-400, -200, 1500, 440 + 43, () => person('mason1', px - 14, 238 + pd, { lean: 0.4 + t * 0.12, h1: [30, -36 - t * 9], h2: [16, -50 - t * 5] })); limb([[px - 6, 178 + pd - t * 6], [px + 26, 230 + pd - Math.max(0, t) * 14]], '#7a5636', 3.4); poly([[px + 20, 224 + pd - Math.max(0, t) * 14], [px + 32, 226 + pd - Math.max(0, t) * 14], [px + 32, 238 + pd - Math.max(0, t) * 14], [px + 22, 236 + pd - Math.max(0, t) * 14]], '#aab2b8'); if (dig > 0.95 && t < 0) { glow(px + 28, 236 + pd, 16, 0.8, '255,240,190'); for (let n = 0; n < 5; n++) limb([[px + 28, 234 + pd], [px + 28 + Math.cos(n * 0.7 + 3.4) * 14, 234 + pd + Math.sin(n * 0.7 + 3.4) * 14]], '#ffe9a8', 1.5); } }
        else { for (let q = 0; q < 4; q++) for (let n = 0; n < 5; n++) box(px - 49 + n * 20, 282 - (q + 1) * 11.6, 18.4, 10, dm(['#9a8f88', '#8f8580', '#aaa098'][(n + q) % 3]), 2); put(px, 237, 1, () => home(p.w1)); }
        // 另一座
        const hx = 316; if (f < 0.02) put(hx, 238, 1, () => home(p.w2)); else { const s = 1 - f; put(hx, 238 + f * 10, 1, () => { fade(1, () => { put(-40, 0, 1, () => wall(-6, 0, 44, 66 * s + 40), -0.5 * f); put(20, 0, 1, () => wall(-6, 0, 40, 50 * s + 46), 0.7 * f); limb([[-62, -60 * s - 16], [44, -60 * s - 44]], dm('#a88a62'), 9); }); for (let n = 0; n < 9; n++) box(-56 + n * 14, -10 - RN[n] * 12 * f + (1 - f) * -40, 17, 11, dm(n % 2 ? '#c9ab7e' : '#e0c9a0'), 2); }); }
        if (p.w2 < 0.95 && !wet) { const y = 238 - 78 * p.w2; box(372, 236 - 78 * p.w2 * 0.5, 44, 5, '#8a5a34', 1); for (const x of [376, 410]) limb([[x, 238], [x, 236 - 39 * p.w2]], '#8a5a34', 3.4); person('mason2', 392, 236 - 78 * p.w2 * 0.5, { face: -1, lean: 0.12, h1: [34, -52 + t * 5] }); box(350, Math.min(y, 200) - 6 + t * -3, 16, 9, '#e0c9a0', 2); }
        if (p.w1 > 0.98 && !wet) { person('mason1', px + 74, 250, { face: -1, h1: [14, -44] }); person('mason2', hx + 74, 250, { face: -1, h1: [14, -46] }); }
        if (r > 0.02) { const y0 = lerp(262, 214, r); for (let k = 0; k < 3; k++) { const q = [[-1600, 1300]]; for (let x = -1600; x <= 1900; x += 14) q.push([x, y0 + k * 11 + Math.sin(x * 0.03 - now * (3 + k) + k) * (4 + 3 * r) + Math.sin(x * 0.071 - now * 4.2) * 2]); q.push([1900, 1300]); fade(0.86, () => poly(q, ['#5f7480', '#4d626f', '#3d505d'][k])); } if (r > 0.75) for (const x of [px - 50, ...(f < 0.3 ? [hx - 50] : [])]) for (let n = 0; n < 12; n++) { const u = wrap1(now * 1.1 + RN[n]); oval(x - 6 - RN[n + 7] * 26 * u, y0 - Math.sin(u * 3.1) * (18 + RN[n + 20] * 34), 3.4 * (1 - u * 0.5), 3, `rgba(226,238,242,${0.85 * (1 - u)})`); } if (f > 0.2) for (let n = 0; n < 7; n++) put(hx - 30 + n * 26 + Math.sin(now + n) * 5 + f * 20, y0 + 10 + Math.sin(now * 2 + n) * 3, 1, () => box(-14, -4, 28, 7, '#8a6a48', 1), Math.sin(now + n) * 0.3); }
      }); if (wet) S.rain(now, 0.45 * r);
    },
    /** 路上蹲下来，用右手往下挖 */
    home({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 3.4); X.road(v, now, { time: 'dusk' }); lens(v, 1, () => { oval(214, 263, lerp(6, 21, p.u), lerp(1.4, 5, p.u), '#6b4a34'); poly([[232, 266], [246, 266 - 14 * p.u], [262, 266]], '#a57f56'); person('hurt', 172, 258, { sit: 1, seat: 14, legs: 'cross', lean: 0.55, nod: 0.3, h1: [40, 1 + t * 3], h2: [14, -14] }); for (let n = 0; n < 6; n++) { const u = wrap1(now * 0.8 + n / 6); oval(216 + u * 30, 258 - Math.sin(u * 3.1) * 16, 1.8, 1.5, `rgba(165,127,86,${1 - u * 0.5})`); } });
    },
    town({ now, p, B }) {
      const v = cam(p, now), w = going(p, B, 'x', now, 5); X.town(v, now, { time: 'night', lit: 0.9, open: 0.25 }); lens(v, 1, () => { person('peter', p.x - 88, 250, { step: w }); person('john', p.x - 54, 254, { step: w, ...rim }); X.jesus(p.x, 252, now, { lean: w ? 0.12 : 0 }); });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
