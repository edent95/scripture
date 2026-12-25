// 《马可福音》第 10 章，「讲成故事」的写法：跑着来、难过地走了的财主；想坐左右两把椅子的兄弟；扔掉唯一一件外衣跑来的瞎子巴底买。
// 耶稣只画成一团光（X.jesus）。布景与人物在 gospel-stage.js；p 里的 cx、cy、z 是镜头，m 是这个布景里正在演哪一段（直接换，不慢慢变）。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, HOUSE, LIGHT, TOWN, gospelStage } from './gospel-stage.js';

const START = {
  judea: { cx: 200, cy: 145, z: 1, m: 0, x: 0 },
  sent: { cx: 200, cy: 145, z: 1, open: 1, x: 0 },
  pair: { cx: 200, cy: 145, z: 1, x: 0 },
  indoors: { cx: 200, cy: 150, z: 1 },
  kids: { cx: 200, cy: 145, z: 1, m: 0, L: 1, x: 0 },
  run: { cx: 180, cy: 145, z: 1, m: 0, x: 0, L: 1 },
  stores: { cx: 200, cy: 145, z: 1, x: 0 },
  leave: { cx: 200, cy: 145, z: 1, x: 0 },
  amazed: { cx: 200, cy: 145, z: 1, m: 0, L: 1 },
  needle: { cx: 200, cy: 145, z: 1, m: 0 },
  net: { cx: 200, cy: 145, z: 1 },
  up: { cx: 200, cy: 130, z: 1, m: 0, x: 0 },
  apart: { cx: 200, cy: 145, z: 1, m: 0, L: 1 },
  ask: { cx: 200, cy: 145, z: 1.1, m: 0, x: 0, L: 1 },
  seats: { cx: 200, cy: 145, z: 1, on: 0 },
  ten: { cx: 200, cy: 145, z: 1, m: 0, L: 1 },
  gate: { cx: 200, cy: 145, z: 1, m: 0 },
  call: { cx: 200, cy: 145, z: 1, m: 0, f: 0 },
  walk: { cx: 200, cy: 145, z: 1.1, x: 0 },
  face: { cx: 250, cy: 150, z: 1.4, m: 0, L: 1 },
  sight: { cx: 200, cy: 145, z: 1, dark: 1, x: 0 },
  after: { cx: 200, cy: 145, z: 1, m: 0, x: 0 },
};
export const BEATS = chain(START, [
  ['到了犹太，又过到约旦河东岸', 'judea', 7, { x: 1, cx: 214, cy: 142, z: 1 }],
  ['有人挤上前来试探他', 'judea', 7, { m: 1, x: 1, cx: 178, cy: 156, z: 1.6 }],
  ['抱着自己的东西，站到门外去', 'sent', 9, { open: 0, x: 1, cx: 200, cy: 150, z: 1.15 }],
  ['因为你们心硬', 'judea', 6, { m: 2, x: 1, cx: 244, cy: 158, z: 1.8 }],
  ['上帝造人就有男有女', 'pair', 9, { x: 1, cx: 200, cy: 146, z: 1.15 }],
  ['回到屋里，门徒又问了一遍', 'indoors', 7, { cx: 206, cy: 156, z: 1.25 }],
  ['门外有人带着小孩子来', 'kids', 6, { cx: 140, cy: 150, z: 1.15 }],
  ['门徒伸开手臂拦在前面', 'kids', 7, { m: 1, cx: 140, cy: 168, z: 1.7 }],
  ['耶稣看见了，很生气', 'kids', 8, { m: 2, L: 1.6, cx: 226, cy: 146, z: 1.15 }],
  ['一个小女孩从他胳膊底下钻了过去', 'kids', 8, { m: 3, x: 1, L: 1.2, cx: 188, cy: 186, z: 1.9 }],
  ['他把孩子一个一个抱在怀里', 'kids', 9, { m: 4, x: 1, L: 1.25, cx: 232, cy: 184, z: 2 }],
  ['有一个人跑过来', 'run', 7, { x: 1, cx: 200, cy: 152, z: 1.2 }],
  ['好老师，我该做什么', 'run', 6, { m: 1, x: 1, cx: 212, cy: 174, z: 1.9 }],
  ['诫命你是知道的', 'run', 7, { m: 1, x: 1, L: 1.15, cx: 246, cy: 158, z: 1.3 }],
  ['这一切我从年轻时就都遵守了', 'run', 6, { m: 2, x: 1, cx: 190, cy: 180, z: 2.5 }],
  ['耶稣定睛看着他，就爱他', 'run', 7, { m: 3, x: 1, L: 1.5, cx: 226, cy: 168, z: 1.8 }],
  ['他想到的是仓，是田', 'stores', 9, { x: 1, cx: 260, cy: 148, z: 1.05 }],
  ['他站起来，难过地走了', 'leave', 9, { x: 1, cx: 176, cy: 148, z: 1.1 }],
  ['有钱的人要进上帝的国', 'amazed', 7, { cx: 206, cy: 154, z: 1.3 }],
  ['骆驼穿过针眼', 'needle', 9, { cx: 208, cy: 146, z: 1.05 }],
  ['穿线的时候还得眯着眼睛找', 'needle', 7, { m: 1, cx: 192, cy: 118, z: 2.7 }],
  ['在人是不可能的', 'amazed', 7, { m: 1, L: 1.4, cx: 246, cy: 156, z: 1.6 }],
  ['他的船，他的网，都还留在湖边', 'net', 9, { cx: 220, cy: 146, z: 1.1 }],
  ['许多在前的要落到最后', 'amazed', 6, { m: 2, L: 1.2, cx: 200, cy: 146, z: 0.95 }],
  ['路开始往上了', 'up', 7, { x: 0.35, cx: 210, cy: 120, z: 0.95 }],
  ['耶稣一个人走在前头', 'up', 8, { m: 1, x: 1, cx: 214, cy: 132, z: 1.3 }],
  ['他把十二个人带到一边', 'apart', 8, { cx: 196, cy: 150, z: 1.1 }],
  ['他们要戏弄他', 'apart', 7, { m: 1, L: 0.8, cx: 246, cy: 158, z: 1.7 }],
  ['十二个人跟着走', 'apart', 5, { m: 2, cx: 120, cy: 160, z: 1.9 }],
  ['有两个人从后面赶了上来', 'ask', 7, { x: 1, cx: 200, cy: 150, z: 1.25 }],
  ['你们要我为你们做什么', 'ask', 5, { m: 1, x: 1, L: 1.15, cx: 250, cy: 154, z: 1.8 }],
  ['高高的座位，两边各有一把椅子', 'seats', 8, { on: 1, cx: 200, cy: 140, z: 1.15 }],
  ['你们不知道自己在求什么', 'ask', 8, { m: 2, x: 1, L: 1, cx: 222, cy: 172, z: 2 }],
  ['另外十个人听见了', 'ten', 7, { cx: 130, cy: 150, z: 1.3 }],
  ['骑在人头上作威作福', 'ten', 7, { m: 1, L: 1.15, cx: 206, cy: 146, z: 1.05 }],
  ['也不是要人服侍', 'ten', 8, { m: 2, L: 1.4, cx: 256, cy: 160, z: 1.7 }],
  ['坐着一个讨饭的瞎子', 'gate', 8, { cx: 170, cy: 150, z: 1.1 }],
  ['接别人扔下来的钱', 'gate', 7, { m: 1, cx: 146, cy: 208, z: 2.4 }],
  ['今天的脚步声不对', 'gate', 8, { m: 2, cx: 142, cy: 184, z: 1.8 }],
  ['巴底买朝着脚步声喊了起来', 'gate', 7, { m: 3, cx: 130, cy: 184, z: 2.2 }],
  ['好几个人冲着他摆手', 'gate', 7, { m: 4, cx: 150, cy: 160, z: 1.5 }],
  ['他喊得更响', 'gate', 6, { m: 5, cx: 126, cy: 180, z: 2.6 }],
  ['脚步声停了', 'gate', 5, { m: 6, cx: 230, cy: 206, z: 1.9 }],
  ['叫他过来', 'call', 6, { cx: 236, cy: 150, z: 1.15 }],
  ['放心，起来，他叫你呢', 'call', 6, { m: 1, cx: 124, cy: 176, z: 1.9 }],
  ['巴底买甩掉外衣，跳了起来', 'call', 7, { m: 2, f: 1, cx: 120, cy: 160, z: 1.45 }],
  ['他张着两只手', 'walk', 7, { x: 1, cx: 196, cy: 152, z: 1.3 }],
  ['耶稣刚才也问过雅各和约翰', 'face', 7, { L: 1.15, cx: 250, cy: 156, z: 1.6 }],
  ['拉波尼，我要能看见', 'face', 6, { m: 1, L: 1.15, cx: 226, cy: 164, z: 2.4 }],
  ['你的信救了你', 'face', 6, { m: 2, L: 1.6, cx: 240, cy: 150, z: 1.8 }],
  ['他立刻就看见了', 'sight', 7, { dark: 0, cx: 200, cy: 142, z: 1.1 }],
  ['路是往上走的', 'sight', 6, { dark: 0, x: 1, cx: 216, cy: 118, z: 1.3 }],
  ['耶稣叫他去吧，他就去了', 'after', 8, { x: 1, cx: 220, cy: 148, z: 1.15 }],
  ['那件外衣还在路边', 'after', 9, { m: 1, x: 1, cx: 184, cy: 138, z: 0.95 }],
]);

/** 几章马可共用的姿势和小零件（每一章各带一份，不互相 import） */
const props = (K, S, X) => {
  const { g } = K, { person, poly, limb, box, oval, put } = S;
  const br = (now, n = 0) => Math.sin(now * 1.3 + n * 1.7) * 0.6;
  /** 站着的人，脚下带影子 */
  const P = (who, x, y, o = {}) => { oval(x + 2 * (o.face ?? 1), y + 1, 19 * (o.k ?? 1), 4 * (o.k ?? 1), 'rgba(40,24,30,.2)'); person(who, x, y, o); };
  /** 盘腿坐在地上 */
  const sitting = (who, x, y, o = {}) => { oval(x, y + 1, 26 * (o.k ?? 1), 4, 'rgba(40,24,30,.2)'); person(who, x, y, { sit: 1, seat: 12, legs: 'cross', h1: [19, -22], h2: [13, -20], ...o }); };
  /** 跪着：小腿拖在后面 */
  const kneel = (who, x, y, o = {}) => { const f = o.face ?? 1, k = o.k ?? 1; oval(x - 6 * f, y + 1, 26 * k, 4, 'rgba(40,24,30,.2)'); limb([[x + 2 * f * k, y - 5 * k], [x - 21 * f * k, y - 4 * k]], o.shin ?? '#8a6a4a', 9 * k); g.save(); g.beginPath(); g.rect(x - 300, y - 400, 600, 400); g.clip(); person(who, x, y + 24 * k, { ...o, h1: o.h1 && [o.h1[0], o.h1[1] - 24], h2: o.h2 && [o.h2[0], o.h2[1] - 24] }); g.restore(); };
  /** 俯伏：d 0 坐着 → 1 脸到地 */
  const bowed = (who, x, y, d, o = {}) => { const f = o.face ?? 1; oval(x + 10 * f, y + 1, 42, 4, 'rgba(40,24,30,.2)'); if (o.robe) { limb([[x - 26 * f, y - 4], [x - 33 * f, y - 4]], '#8a5636', 6); limb([[x - 6 * f, y - 12], [x + 13 * f, y - 7], [x - 22 * f, y - 6]], o.robe, 12); } person(who, x, y, { sit: 1, seat: lerp(9, 17, d), legs: 'cross', lean: lerp(0.1, 1.5, d), nod: lerp(0.02, 0.7, d), h1: [lerp(18, 53, d), lerp(-22, -3, d)], h2: [lerp(12, 48, d), lerp(-18, -2, d)], ...o }); };
  /** 躺在床上，头在左边；up 0 躺平 → 1 坐起来；下半身盖着被子 */
  const inBed = (who, x, y, up, c, d, now, o = {}) => { person(who, x, y, { sit: 1, seat: 9, lean: lerp(-1.42, 0.02, up), nod: lerp(0.1, -0.06, up), h1: [lerp(8, 26, up), lerp(-17, -20, up)], h2: [lerp(4, 20, up), lerp(-14, -18, up)], breath: br(now) * 0.8, ...o }); const k = o.k ?? 1; put(x, y, k, () => { g.beginPath(); g.moveTo(-14, 4); g.quadraticCurveTo(-14, -19, 4, -21); g.quadraticCurveTo(24, -26, 44, -16); g.quadraticCurveTo(66, -15, 72, 4); g.closePath(); g.fillStyle = c; g.fill(); limb([[-8, -15], [5, -19]], d, 3); limb([[22, -18], [16, -2]], d, 2); limb([[46, -12], [42, -2]], d, 2); }); };
  /** 走到 to 之前脚在动，到了就停 */
  const pace = (at, to, now, v = 5) => (Math.abs(at - to) > 0.012 ? now * v : null);
  /** 一群站着看的人（大人），脸朝 face */
  const row = (list, y, now, o = {}) => list.forEach(([who, x, f = 1, q = {}], n) => P(who, x, y + (n % 2) * 3, { face: f, breath: br(now, n), ...o, ...q }));
  return { br, P, sitting, kneel, bowed, inBed, pace, row };
};

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K, {
    ...GOSPEL_FOLK,
    wife: { ...FOLK.woman2 },
    husband: { ...GOSPEL_FOLK.herodian, top: '#6f7f4a', cloth: '#6f7f4a', shade: '#546236', turban: undefined, sash: '#d9b060' },
    kidA: { ...GOSPEL_FOLK.girl }, kidB: { ...GOSPEL_FOLK.boy }, kidC: { ...GOSPEL_FOLK.girl, top: '#7fa3c8', cloth: '#7fa3c8', shade: '#5f82a6', sash: '#e9c27a' },
  });
  const X = gospelStage(S, K), { A } = X, { person, poly, limb, box, oval, glow, fade, put, wash, lens, cam, sky, jar, flat, rock, camel, palm } = S;
  const { br, P, sitting, kneel, pace, row } = props(K, S, X);
  const RIM = { rim: 0.5, rimC: LIGHT.rim }, mod = (x, n) => ((x % n) + n) % n, CLOAK = ['#a86a4a', '#834e34'];
  const purse = (now, n) => Math.sin(now * 4 + n * 2) * 5;
  /** 上耶路撒冷的坡路：城在右边高处 */
  const slope = (x) => 262 - 0.24 * (cl(x, -300, 900) - 20);
  const uphill = (v, now, time = 'day') => {
    const t = (c) => A.tone(c, time); sky(time, v, now, { sun: time === 'day' ? [80, 22, 14] : [60, 140, 18], hills: null });
    lens(v, 0.3, () => { S.ridge(200, 40, t('#c2a68c'), 0.009, 1); });
    lens(v, 0.46, () => { poly([[-1500, 1100], [-1500, 230], [60, 220], [220, 150], [330, 112], [560, 104], [900, 150], [1900, 230], [1900, 1100]], t('#bb9a74')); X.A.holy(414, 112, 0.6, time); for (let n = 0; n < 12; n++) box(300 + n * 28, 104, 26, 16, t('#dcc79c')); for (let n = 0; n < 12; n++) box(302 + n * 28, 99, 12, 6, t('#dcc79c')); });
    lens(v, 1, () => { const q = [[-1500, 1300]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, slope(x) - 4]); q.push([1900, 1300]); poly(q, t('#cbab7c')); limb(Array.from({ length: 62 }, (_, n) => [-320 + n * 20, slope(-320 + n * 20) + 8]), t('#e6cfa2'), 22); for (let n = 0; n < 60; n++) { const x = -300 + RN[n] * 1100, y = slope(x) + 26 + RN[n + 80] * 110; if (n % 3) oval(x, y, 6 + RN[n + 9] * 12, 2.6, t(n % 2 ? '#b08f64' : '#dcc092')); else rock(x, y, 0.35 + RN[n + 5] * 0.5, t('#b0926e'), t('#8f7452')); } });
  };
  /** 耶利哥城外：城墙、棕树、大路 */
  const jericho = (v, now, time = 'day') => { X.road(v, now, { time, city: 1 }); lens(v, 0.7, () => { for (const [x, k] of [[-150, 1], [-20, 1.15], [66, 0.9], [392, 1.1], [470, 0.95]]) palm(x, 224, k, now); }); };
  /** 巴底买的外衣铺在膝前，上面有几个钱 */
  const spread = (x, y, n = 5) => { X.cloak(x, y, 0.72, CLOAK[0], CLOAK[1]); X.coins(x, y - 7, n, 0.9, 34, 6); };
  const gang = ['peter', 'andrew', 'james', 'john', 'philipg', 'bartholomew', 'levi', 'thomas', 'jamesalph', 'thaddaeus', 'simonz', 'judas'];

  const F = {
    /** 约旦河东岸。m 0 教导、1 有人来试探、2 回答 */
    judea({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, x = lerp(20, 176, p.x), st = pace(p.x, B.p.x, now); X.desert(v, now, {}); lens(v, 0.86, () => A.crowd(-260, 620, 222, 44, now, { k: 1.1, seed: 22, spread: 14 }));
      lens(v, 1, () => { X.jesus(272, 245, now, { bright: m === 2 ? 1.25 : 1.05 }); if (m === 0) { P('woman', 60, 244); P('shepherd', 108, 246); P('man', 156, 244, { breath: br(now) }); } else { P('scribe', 76, 243, { breath: br(now) }); P('scribe2', 126, 246, { h1: m === 1 ? [26, -64 + purse(now, 1) * 0.5] : null, breath: br(now, 1) }); P('pharisee', x, 244, { step: st, h1: m === 1 ? [32, -70 + purse(now, 0)] : null, h2: m === 1 ? [26, -52] : null, nod: m === 2 ? 0.16 : 0, breath: br(now, 2), ...RIM }); } P('peter', 336, 246, { face: -1 }); P('thomas', 374, 244, { face: -1 }); });
    },
    /** 门在她背后关上 */
    sent({ now, p, B }) {
      const v = cam(p, now), D = TOWN.door, o = p.open; X.town(v, now, { time: 'dusk', open: o, lit: 0.5, lake: 0 });
      lens(v, 1, () => {
        if (o > 0.12) { const x0 = D - 29 + 58 * (1 - o) + 5; g.save(); g.beginPath(); g.rect(x0, 100, D + 29 - x0, 136); g.clip(); person('husband', D + 12, 236, { face: -1, h1: [28, -62], h2: [22, -58], breath: br(now) }); A.scroll(D - 16, 174, 0.6, 1, 0.1); g.restore(); }
        const x = lerp(196, 138, p.x), st = pace(p.x, B.p.x, now, 3.4); P('wife', x, 245, { face: -1, step: st, nod: 0.3, lean: 0.06, h1: [18, -56], h2: [14, -46], breath: br(now, 1) }); put(x - 17, 197, 1, () => { oval(0, 0, 15, 14, '#c98a5a'); poly([[-4, -12], [4, -12], [10, -20], [0, -15], [-9, -20]], '#b0703f'); limb([[-12, -4], [10, 6]], '#a86a40', 2); }); limb([[x - 6, 195], [x - 27, 201]], '#a06a44', 6.4); A.scroll(x + 26, 250, 0.5, 1, 0.3);
      });
    },
    /** 两个人一起走 */
    pair({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / (B.dur - 0.3)), st = u < 1 ? now * 3.6 : null, x = lerp(120, 236, u); X.road(v, now, { time: 'dawn', wheat: 1 });
      lens(v, 1, () => { P('husband', x + 24, 250, { step: st, h2: [-15, -46], breath: br(now) }); P('wife', x - 16, 252, { step: st, h1: [25, -47], breath: br(now, 1) }); }); lens(v, 1, () => X.wheatFront(now, 300));
    },
    indoors({ now, p }) { const v = cam(p, now); X.house(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => { X.jesus(244, HOUSE.floor, now, { h: LIGHT.sit }); sitting('levi', 100, 242, { breath: br(now), ...RIM }); sitting('peter', 168, 247, { lean: 0.12, h1: [28, -40], breath: br(now, 1), ...RIM }); sitting('andrew', 312, 243, { face: -1, breath: br(now, 2), ...RIM }); sitting('john', 356, 246, { face: -1, breath: br(now, 3), ...RIM }); }); },
    /** 孩子们。m 0 带来、1 拦住、2 耶稣生气、3 钻过去、4 抱着祝福 */
    kids({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, J = 282; X.town(v, now, { open: 0.7, lake: 0 });
      lens(v, 1, () => {
        const kx = lerp(136, 246, p.x), st = pace(p.x, B.p.x, now, 9); X.jesus(J, 243, now, { bright: p.L, h: m === 4 ? LIGHT.sit + 6 : 104, lean: m === 3 ? -0.2 : 0, to: [m === 4 ? J - 44 : 258, 196], grip: m === 3 ? p.x : m === 4 ? 1 : 0 });
        P('woman', 28, 243, { h1: [22, -54], breath: br(now) }); P('mary', 74, 245, { h1: [24, -44], breath: br(now, 1), }); if (m < 4) { P('kidB', 104, 249, { k: 0.62, breath: br(now, 2) }); P('kidC', 50, 251, { k: 0.52 }); }
        const block = m === 0 ? 0 : m < 3 ? 1 : 0; if (m < 4) { P('andrew', 184, 242, { face: -1, h1: block ? [32, -72] : null, h2: block ? [-22, -66] : null, breath: br(now, 3) }); if (m < 3) P('kidA', 136, 251, { k: 0.6, breath: br(now, 4), h1: [12, -50] }); P('peter', m === 3 ? 206 : 214, 247, { face: -1, h1: block ? [36, -62] : m === 3 ? [18, -56 + p.x * 10] : null, h2: block ? [30, -78] : null, nod: m === 3 ? 0.3 : 0, breath: br(now, 5) }); if (m === 3) P('kidA', kx, 254, { k: 0.6, step: st, lean: 0.24 * (st ? 1 : 0), h1: [18, -56], ...RIM }); }
        else { person('kidA', J - 2, 238, { k: 0.6, sit: 1, seat: 18, face: -1, h1: [18, -30], breath: br(now), ...RIM }); glow(J, 206, 42, 0.45, '255,240,200'); P('kidB', J - 50, 252, { k: 0.62, face: 1, breath: br(now, 1), ...RIM }); P('kidC', J + 42, 252, { k: 0.52, face: -1, breath: br(now, 2), ...RIM }); P('mary', 172, 246, { breath: br(now, 3), ...RIM }); P('peter', 358, 245, { face: -1, nod: 0.2 }); }
      });
    },
    /** 跑来的财主。m 0 跑、1 跪着问、2 遵守了、3 耶稣看着他 */
    run({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, x = lerp(20, 190, p.x), st = pace(p.x, B.p.x, now, 10); X.road(v, now, {}); lens(v, 0.84, () => A.crowd(360, 640, 226, 14, now, { k: 1.1, seed: 30, face: -1 }));
      lens(v, 1, () => { X.jesus(264, 250, now, { bright: p.L, lean: m === 3 ? -0.18 : 0, to: [214, 190], grip: m === 3 ? 0.55 : 0 }); P('peter', 326, 250, { face: -1, breath: br(now) }); P('james', 366, 252, { face: -1, breath: br(now, 1) });
        if (st) P('rich', x, 252, { step: st, lean: 0.28, h1: [28, -62], h2: [-12, -58] }); else kneel('rich', x, 255, { nod: m === 3 ? -0.2 : m === 2 ? -0.12 : -0.06, h1: m === 2 ? [10, -70] : [24, -62], h2: m === 2 ? [6, -66] : [20, -60], shin: '#482e6f', breath: br(now, 2) * 1.6, ...RIM }); });
    },
    /** 他的产业：仓、田、一间一间上锁的门；他自己站在当中，很小 */
    stores({ s, now, p, B }) {
      const v = cam({ ...p, cx: lerp(120, 330, cl(s / B.dur)) }, now); sky('dusk', v, now, { sun: [90, 142, 18], hills: ['#8a6a78', '#76586a'], y: 186 }); lens(v, 0.6, () => { flat(200, '#a8783f'); S.wheat(-400, 900, 216, 26, now); });
      lens(v, 1, () => { flat(232, '#b0805a'); for (let n = -1; n < 6; n++) { const x = n * 118 - 20, h = 118 + (n % 2 ? 18 : 0); box(x, 236 - h, 112, h, n % 2 ? '#b88a68' : '#a87a5c'); box(x - 5, 230 - h, 122, 10, '#8a5f48', 2); box(x + 30, 162, 52, 74, '#5f3f2c', 2); for (let q = 1; q < 4; q++) limb([[x + 30 + q * 13, 164], [x + 30 + q * 13, 234]], '#4a2f20', 1.8); box(x + 26, 192, 60, 9, '#c9a05a', 2); box(x + 50, 188, 13, 18, '#7a6a5a', 2); limb([[x + 52, 188], [x + 52, 181], [x + 61, 181], [x + 61, 188]], '#7a6a5a', 2.6); box(x + 44, 252 - h, 24, 14, '#3f2c26', 2); for (let q = 0; q < 3; q++) oval(x + 92 + (q % 2) * 12, 228 - Math.floor(q / 2) * 18, 12, 11, '#d2b27c'); }
        P('rich', cl(lerp(120, 330, cl(s / B.dur)), 0, 330), 252, { nod: 0.3, breath: br(now), step: s < B.dur - 0.05 ? now * 3 : null }); });
    },
    /** 他走了，慢慢地 */
    leave({ s, now, p, B }) {
      const v = cam(p, now), u = cl(s / (B.dur - 0.3)), st = u < 1 ? now * 3 : null, x = lerp(196, 84, u); X.road(v, now, { time: 'dusk' });
      lens(v, 1, () => { X.jesus(270, 250, now, { bright: 1 }); P('peter', 330, 250, { face: -1, breath: br(now) }); P('james', 370, 252, { face: -1, breath: br(now, 1) }); P('rich', x, 252, { face: -1, step: st, nod: 0.42, lean: 0.1, breath: br(now, 2) }); });
    },
    /** 门徒吃惊。m 1 在上帝什么都可能、2 在前的在后的 */
    amazed({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.road(v, now, { time: 'dusk' }); if (m === 1) lens(v, 0.8, () => S.above(270, 210, 0.7, now, '255,238,196'));
      lens(v, 1, () => { X.jesus(268, 250, now, { bright: p.L }); [['thomas', 24, 1], ['john', 68, 1], ['andrew', 114, -1], ['peter', 176, 1], ['james', 336, -1], ['levi', 378, -1]].forEach(([w, x, f], n) => P(w, x, 250 + (n % 2) * 3, { face: m ? (x < 268 ? 1 : -1) : f, h1: m === 0 && n % 2 === 0 ? [17, -78] : m === 1 && w === 'peter' ? [28, -60] : null, h2: m === 0 && n === 1 ? [22, -66] : null, breath: br(now, n), ...(n > 2 ? RIM : {}) })); });
    },
    /** 骆驼和针：前面一个缝衣服的女人，后面一头驮着货的骆驼；m 1 近看针眼 */
    needle({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.3); X.road(v, now, {});
      lens(v, 1, () => { camel(300, 246, 1.35, now, { load: 1, face: -1 }); limb([[222, 134], [206, 170], [214, 240]], '#c9a46a', 2.4);
        box(82, 228, 46, 16, '#857a76', 3); person('motherlaw', 104, 244, { sit: 1, seat: 17, nod: -0.06, h1: [44, -70], h2: [34, -52], breath: br(now) }); poly([[112, 214], [142, 208], [150, 236], [118, 242]], CLOAK[0]);
        // 针：骨头磨的，举起来看得见针眼
        const nx = 142, ny = 176; if (!m) { limb([[nx, ny + 6], [nx, ny - 34]], '#f7f0dc', 3.6); oval(nx, ny - 33, 3.4, 6, '#f7f0dc'); oval(nx, ny - 33, 1.3, 3.4, '#6f8fa0'); } if (m) { g.save(); g.translate(190, 122); limb([[-3, 62], [3, -30]], '#efe4c8', 9); oval(4, -36, 9, 17, '#efe4c8', 0.06); oval(4, -37, 4, 10.5, '#7fb2cc', 0.06); limb([[-5, 60], [1, -24]], '#fffaf0', 2); const ex = -34 + w * 5; limb([[-90, 40], [-62, 8], [ex, -34], [-6 + w * 5, -37]], '#b8433a', 2.6); g.restore(); oval(187, 178, 11, 9, '#a8714a'); oval(196, 174, 8, 6.5, '#b57c55'); oval(120 + w * 3, 122, 6, 5, '#a8714a'); }
      });
    },
    /** 彼得留在湖边的船和网 */
    net({ now, p }) { const v = cam(p, now); X.lake(v, now, { time: 'dawn', far: 1 }); lens(v, 1, () => { X.netHeap(214, 254, 1.1, 'dawn'); X.basket(148, 256, 0.9, { time: 'dawn' }); }); },
    /** 往上走。m 0 大家、1 他在前头走得很快 */
    up({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, u = m ? cl(s / (B.dur - 0.3)) : cl(s / (B.dur - 0.3)) * 0.4, go = s < B.dur - 0.35, st = go ? now * 4.6 : null, d = u * 84; uphill(v, now);
      lens(v, 1, () => { const jx = (m ? 262 : 236) + d; X.jesus(jx, slope(jx) + 8, now, { lean: st ? 0.24 : 0.05 }); [['peter', 150], ['john', 104], ['levi', 60], ['woman', 4], ['man2', -40], ['shepherd', -82]].forEach(([w, x0], n) => { const x = x0 + d * (m ? 0.7 : 1); P(w, x, slope(x) + 9 + (n % 2) * 3, { step: st && st * 0.8 + n * 1.3, lean: 0.14, h1: m && n < 3 ? [24, -56] : null, nod: n > 2 ? 0.14 : 0, breath: br(now, n) }); }); });
    },
    /** 带到一边说将来的事。m 1 他要受的、2 没有人出声 */
    apart({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.desert(v, now, { time: 'dusk' });
      lens(v, 1, () => { if (m === 1) A.dim(0.24, '30,16,44'); X.jesus(272, 246, now, { bright: p.L }); [40, 82, 124, 340, 378].forEach((x, n) => person(gang[n + 6], x, 240, { k: 0.95, face: x < 270 ? 1 : -1, nod: 0.24, breath: br(now, n) })); [18, 62, 106, 158, 322, 362].forEach((x, n) => P(gang[n], x, 250 + (n % 2) * 3, { face: x < 270 ? 1 : -1, nod: m === 2 ? 0.34 : 0.1, breath: br(now, n + 6), ...RIM })); });
    },
    /** 雅各和约翰。m 0 赶上来、1 你们要什么、2 我们能 */
    ask({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, st = pace(p.x, B.p.x, now, 7), d = lerp(-110, 0, p.x), t = 'dusk'; uphill(v, now, t);
      lens(v, 1, () => { const y = (x) => slope(x) + 9; X.jesus(268, y(268), now, { bright: p.L, lean: m ? -0.08 : 0 }); if (m === 2) X.cup(238, y(238) - 58, 1.1); P('james', 158 + d, y(158 + d), { step: st, h1: m === 2 ? [14, -66] : [30, -58], lean: st ? 0.18 : 0.06, breath: br(now), ...RIM }); P('john', 206 + d, y(206 + d) + 3, { step: st && st + 1.5, h1: m === 2 ? [10, -64] : [26, -64], h2: m === 0 ? [20, -70] : null, lean: st ? 0.18 : 0.04, breath: br(now, 1), ...RIM }); });
    },
    /** 他们想象的场面：中间是光，两边两把空椅子 */
    seats({ now, p }) {
      const v = cam(p, now), q = cl(p.on); wash(['#241a4a', '#4a3070', '#7a4a78']); lens(v, 0.6, () => { for (const x of [-180, -60, 60, 340, 460, 580]) { box(x - 13, -80, 26, 320, '#6a4a86'); limb([[x - 7, -80], [x - 7, 240]], '#8a68a4', 3); box(x - 19, 214, 38, 10, '#8a68a4', 2); } for (let n = 0; n < 5; n++) { const x = 100 + n * 50; g.beginPath(); g.moveTo(x - 25, 24); g.quadraticCurveTo(x, 54, x + 25, 24); g.strokeStyle = '#d9a03f'; g.lineWidth = 3; g.stroke(); oval(x, 41, 3, 4, '#f0c46a'); } });
      lens(v, 1, () => { flat(236, '#5a3c66'); for (let n = 0; n < 4; n++) box(60 + n * 16, 246 - n * 11, 280 - n * 32, 13, ['#7a5684', '#8a6492', '#9a74a0', '#ab84ae'][n], 2); glow(200, 130, 220, 0.7 * q, '255,226,150');
        const chair = (x, y, h, c, d, k = 1) => { box(x - 21 * k, y - h, 42 * k, h - 30 * k, c, 5); oval(x, y - h, 21 * k, 12 * k, c); box(x - 15 * k, y - h + 8, 30 * k, h - 46 * k, '#a83f4a', 4); box(x - 25 * k, y - 32 * k, 50 * k, 10 * k, d, 3); for (const u of [-1, 1]) { box(x + u * 21 * k - 3, y - 26 * k, 6, 26 * k, c); limb([[x + u * 24 * k, y - 52 * k], [x + u * 24 * k, y - 30 * k]], d, 5); } };
        chair(200, 215, 128, '#d9a03f', '#f0c46a', 1.2); X.jesus(200, 180, now, { h: 92, bright: 1.2 * q + 0.1 }); chair(112, 237, 82, '#b8843a', '#dcae5c'); chair(288, 237, 82, '#b8843a', '#dcae5c'); });
    },
    /** 另外十个人。m 0 生气、1 叫过来、2 服侍人 */
    ten({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = (n) => Math.sin(now * 4.4 + n * 2) * 5; X.desert(v, now, { time: 'dusk' });
      lens(v, 1, () => { X.jesus(272, 246, now, { bright: p.L, h: m === 2 ? LIGHT.kneel + 14 : 106, lean: m === 2 ? -0.3 : 0, to: [232, 238], grip: m === 2 ? 1 : 0 }); if (m === 2) X.basin(218, 252, 0.9, now);
        const T = gang.filter((n) => n !== 'james' && n !== 'john'); [8, 46, 84, 122, 160].forEach((x, n) => person(T[n + 5], x - 6, 239, { k: 0.95, face: 1, h1: m ? null : [22, -72 + w(n)], breath: br(now, n) })); [22, 66, 110].forEach((x, n) => P(T[n], x, 251 + (n % 2) * 3, { h1: m ? null : [30, -66 + w(n + 2)], h2: m ? null : [24, -80 - w(n)], lean: m ? 0 : 0.1, nod: m === 2 ? 0.16 : 0, breath: br(now, n + 5), ...(m ? RIM : {}) }));
        P('john', m ? 180 : 190, 252, { face: m ? 1 : -1, nod: m ? 0.28 : 0.2, lean: m ? 0 : -0.1, breath: br(now, 8), ...RIM }); P('james', m ? 340 : 230, 250, { face: -1, nod: 0.24, breath: br(now, 9), ...RIM }); if (m) { P(T[3], 380, 252, { face: -1 }); } });
    },
    /** 耶利哥城外的巴底买。m 0 远看、1 外衣上的钱、2 脚步声、3 喊、4 叫他别喊、5 喊得更响、6 脚停了 */
    gate({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, bx = 104, w = (n) => Math.sin(now * 5 + n * 2) * 7; jericho(v, now);
      const who = ['man', 'woman', 'shepherd', 'philipg', 'taxman2', 'man2', 'thomas', 'woman2'];
      lens(v, 0.94, () => { if (m === 2 || m === 3) for (let n = 0; n < 8; n++) { const x = mod(n * 82 + now * 44, 656) - 160; P(who[n], x, 238 + (n % 2) * 3, { step: now * 5 + n, breath: 0 }); } });
      lens(v, 1, () => {
        if (m === 0) { P('woman2', 262, 244, { face: 1, step: null }); P('man2', 306, 246, { face: 1 }); }
        if (m >= 4) { P('levi', 206, 244, { face: -1, h1: [32 + w(0) * 0.4, -64 + w(0)], lean: 0.12, breath: br(now) }); if (m !== 6) { P('man2', 164, 241, { face: -1, h1: [26 + w(1) * 0.5, -72 + w(1)], lean: 0.18 }); P('woman', 30, 242, { face: 1, h1: [30, -60 + w(2)], lean: 0.14 }); } }
        if (m === 6) { P('peter', 258, 247, { face: -1 }); P('james', 300, 246, { face: -1 }); X.jesus(338, 249, now, { lean: -0.12 }); }
        if (m === 2) P('shepherd', bx + 52, 239, { face: -1, h1: [16, -32], h2: [12, -52], lean: 0.14, nod: 0.2 });
        const cry = m === 3 || m === 5; sitting('blind', bx, 250, { nod: cry ? -0.34 : m === 2 ? -0.1 : 0.1, lean: m === 5 ? -0.1 : 0.04, h1: cry ? [23, -62 + Math.sin(now * 6) * 2] : m === 2 ? [32, -36] : [26, -20], h2: m === 5 ? [16, -78] : cry ? [19, -56] : [20, -22], breath: br(now) * (cry ? 2.2 : 1) }); spread(bx + 48, 256, m === 1 ? 7 : 5);
        if (m === 1) { const u = mod(now * 0.55, 1), y = lerp(196, 248, Math.min(1, u * 1.8) ** 2); person('woman2', 196, 244, { face: -1, lean: 0.3, h1: [36, -44], breath: br(now, 1) }); if (u < 0.9) { oval(158, y, 3.6, u * 1.8 < 1 ? 3 : 1.7, '#e3c069'); } }
        if (cry) for (let n = 0; n < 3; n++) { const u = mod(now * 0.9 + n / 3, 1); limb([[bx + 25 + u * 34, 178 - u * 9 - 7], [bx + 32 + u * 34, 176 - u * 9]], `rgba(255,250,230,${0.8 * (1 - u)})`, 2.4); limb([[bx + 25 + u * 34, 194 + u * 7], [bx + 32 + u * 34, 192 + u * 7]], `rgba(255,250,230,${0.8 * (1 - u)})`, 2.4); }
      });
    },
    /** m 0 耶稣说叫他过来、1 有人告诉他、2 甩掉外衣跳起来 */
    call({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, f = p.f, bx = 104; jericho(v, now); lens(v, 0.84, () => A.crowd(180, 640, 226, 26, now, { k: 1.1, seed: 12, face: -1 }));
      lens(v, 1, () => { X.jesus(306, 249, now, { bright: 1.2, lean: -0.1 }); P('peter', 254, 246, { face: -1, h1: m === 0 ? [28, -66] : null, breath: br(now) }); P('james', 356, 248, { face: -1 });
        if (m < 2) { sitting('blind', bx, 250, { nod: -0.1, h1: m ? [26, -34] : [24, -46], h2: [20, -26], breath: br(now, 1) }); spread(bx + 48, 256); if (m) { P('man2', 158, 244, { face: -1, lean: 0.34, h1: [33, -44], h2: [28, -50], breath: br(now, 2) }); } P('woman', 34, 243, { h1: m ? [30, -56] : null }); }
        else { const q = cl(f * 1.25), up = 14 * Math.sin(Math.PI * cl(f * 1.4)); if (f < 0.12) sitting('blind', bx, 250, { nod: -0.1 }); else { oval(bx + 24, 251, 19, 4, 'rgba(40,24,30,.2)'); person('blind', bx + 24, 250 - up, { nod: -0.14, lean: 0.06, h1: [28, -84 + f * 16], h2: [-20 + f * 40, -84 + f * 18], breath: br(now, 1) }); }
          // 外衣飞出去，钱滚了一地
          const cx = lerp(150, 44, q), cy = lerp(250, 258, q) - 96 * Math.sin(Math.PI * q); if (q < 0.98) put(cx, cy, 0.8, () => { const k = Math.sin(now * 9) * 5; g.beginPath(); g.moveTo(-46, -8 + k); g.quadraticCurveTo(-18, -34 - k, 8, -22); g.quadraticCurveTo(34, -30 + k, 48, -4); g.quadraticCurveTo(26, 14, 10, 6 + k); g.quadraticCurveTo(-14, 26, -46, -8 + k); g.closePath(); g.fillStyle = CLOAK[0]; g.fill(); limb([[-44, -7 + k], [-14, 14], [10, 6 + k], [46, -3]], '#e8cf9a', 1.6); }, -q * 2.2); else X.cloak(44, 258, 0.8, CLOAK[0], CLOAK[1]);
          for (let n = 0; n < 7; n++) { const a = cl(f * 1.6), x = 150 + (RN[n + 6] * 120 - 40) * a, y = 252 + RN[n + 16] * 16 * a - 26 * Math.sin(Math.PI * a) * RN[n + 26]; oval(x, y, 3.6, 2.1, n % 3 ? '#e3c069' : '#d5d9dc'); } }
      });
    },
    /** 张着两只手走过去，人群让出路 */
    walk({ now, p, B }) {
      const v = cam(p, now), x = lerp(120, 226, p.x), st = pace(p.x, B.p.x, now, 4.4), w = Math.sin(now * 2.2) * 4; jericho(v, now);
      lens(v, 0.94, () => { [['man', 70, 1], ['woman2', 116, 1], ['shepherd', 166, 1], ['woman', 374, -1]].forEach(([q, u, f], n) => P(q, u, 234 + (n % 2) * 3, { face: u < x ? 1 : -1, breath: br(now, n) })); });
      lens(v, 1, () => { X.cloak(30, 260, 0.8, CLOAK[0], CLOAK[1]); X.coins(120, 258, 7, 1, 90, 6); X.jesus(300, 249, now, { bright: 1.2, lean: -0.14 }); P('blind', x, 252, { step: st, nod: -0.16, h1: [35, -70 + w], h2: [32, -58 - w], ...RIM }); });
    },
    /** 面对面。m 0 问、1 我要能看见、2 去吧 */
    face({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; jericho(v, now); lens(v, 0.94, () => { [['woman2', 96, 1], ['shepherd', 140, 1], ['james', 356, -1], ['john', 394, -1]].forEach(([q, u, f], n) => P(q, u, 236 + (n % 2) * 3, { face: f, breath: br(now, n) })); });
      lens(v, 1, () => { X.jesus(280, 249, now, { bright: p.L, lean: -0.1 }); P('blind', 222, 252, { nod: m === 2 ? -0.26 : -0.12, h1: m === 1 ? [10, -84] : [26, -58], h2: m === 1 ? [24, -52] : [20, -54], breath: br(now) * 1.4, ...RIM }); });
    },
    /** 他看见的：先是一团光，然后路、人、天 */
    sight({ now, p, B }) {
      const v = cam(p, now), d = cl(p.dark), o = 1 - d; uphill(v, now);
      lens(v, 1, () => { [['peter', 60, 1], ['james', 104, 1], ['woman', 330, -1], ['shepherd', 374, -1]].forEach(([q, x, f], n) => P(q, x, slope(x) + 12, { face: f, breath: br(now, n) })); X.jesus(214, slope(214) + 12, now, { h: 112, bright: 1.3 }); });
      if (d > 0.01) { const q = g.createRadialGradient(214, 160, 0, 214, 160, 40 + o * 620); q.addColorStop(0, `rgba(255,240,200,${0.5 * d * cl(o * 6)})`); q.addColorStop(0.35, `rgba(30,20,30,${cl(d * 1.3) * (0.4 + 0.6 * d)})`); q.addColorStop(1, `rgba(12,8,18,${cl(d * 1.6)})`); g.fillStyle = q; g.fillRect(-900, -900, 2400, 2000); }
    },
    /** m 0 他跟着走；1 外衣留在路边，人已经走远 */
    after({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, u = cl(s / (B.dur - 0.3)), st = u < 1 ? now * 4.4 : null, d = u * 76; uphill(v, now, m ? 'dusk' : 'day');
      if (m === 0) lens(v, 1, () => { const y = (x) => slope(x) + 9; X.jesus(264 + d, y(264 + d), now, { lean: st ? 0.18 : 0 }); P('peter', 156 + d, y(156 + d), { step: st }); P('blind', 208 + d, y(208 + d) + 4, { step: st && st + 1.4, nod: -0.08, h1: [16, -48], ...RIM }); P('john', 110 + d, y(110 + d), { step: st && st + 2 }); P('woman', 56 + d, y(56 + d), { step: st && st + 3 }); });
      else lens(v, 1, () => { const k = 0.5, y = (x) => slope(x) - 2; X.jesus(292 + d * 0.5, y(292 + d * 0.5), now, { h: 60, lean: 0.14 }); [['blind', 266], ['peter', 246], ['james', 226], ['john', 208], ['woman', 188]].forEach(([w, x0], n) => { const x = x0 + d * 0.5; P(w, x, y(x) + (n % 2) * 2, { k, step: st && st + n }); }); X.cloak(110, slope(110) + 24, 1.05, CLOAK[0], CLOAK[1]); X.coins(168, slope(168) + 34, 7, 1.1, 60, 6); });
    },
  };
  return F;
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
