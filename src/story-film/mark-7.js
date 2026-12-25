// 《马可福音》第 7 章，「讲成故事」的写法：没洗的手和洗得很干净的手；桌底下的碎渣；一个聋子先听见水声。
// 耶稣只画成一团光（X.jesus）。布景与人物在 gospel-stage.js；p 里的 cx、cy、z 是镜头，m 是这个布景里正在演哪一段（直接换，不慢慢变）。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { BETHANY, GOSPEL_FOLK, HOUSE, LAKE, LIGHT, TOWN, gospelStage } from './gospel-stage.js';

const START = {
  meal: { cx: 200, cy: 145, z: 1, m: 0, up: 0 },
  wash: { cx: 200, cy: 150, z: 1.2, m: 0 },
  door: { cx: 200, cy: 145, z: 1, m: 0, x: 0, open: 1 },
  square: { cx: 200, cy: 145, z: 1, m: 0 },
  ask: { cx: 200, cy: 150, z: 1, m: 0 },
  envy: { cx: 200, cy: 145, z: 1, m: 0 },
  tyre: { cx: 160, cy: 145, z: 1, m: 0, x: 0 },
  lodge: { cx: 200, cy: 150, z: 1, m: 0, x: 0, d: 0 },
  crumbs: { cx: 200, cy: 150, z: 1.2, m: 0 },
  child: { cx: 200, cy: 150, z: 1, x: 0, m: 0 },
  shore: { cx: 200, cy: 145, z: 1, m: 0, x: 0, mute: 1, grip: 0 },
  apart: { cx: 200, cy: 150, z: 1.2, m: 0, mute: 1, grip: 0, up: 0, L: 1 },
  talk: { cx: 200, cy: 145, z: 1, m: 0, x: 0 },
  meal2: { cx: 190, cy: 150, z: 1.2, m: 0 },
  lodgeUp: { cx: 200, cy: 150, z: 1.3, d: 0 },
  far: { cx: 200, cy: 145, z: 1.1, x: 0 },
};
export const BEATS = chain(START, [
  ['就有人盯着他们的手', 'meal', 6, { cx: 236, cy: 186, z: 2.1 }],
  ['一坐下就伸手去拿', 'meal', 7, { m: 1, cx: 236, cy: 156, z: 1.2 }],
  ['门口站着几个人', 'meal', 7, { m: 2, cx: 104, cy: 160, z: 1.6 }],
  ['从市场回来，先洗手', 'wash', 8, { cx: 200, cy: 168, z: 1.3 }],
  ['那是祖先一代一代传下来的规矩', 'wash', 7, { m: 1, cx: 148, cy: 176, z: 2.1 }],
  ['指缝里还有路上的灰', 'meal', 7, { m: 3, up: 1, cx: 252, cy: 184, z: 2.6 }],
  ['他们问的是耶稣', 'meal', 8, { m: 4, up: 0.6, cx: 220, cy: 154, z: 1.05 }],
  ['以赛亚预言你们这些装模作样的人', 'meal', 8, { m: 4, up: 0.4, cx: 310, cy: 160, z: 1.6 }],
  ['这些人用嘴唇尊敬我', 'meal', 7, { m: 5, up: 0.4, cx: 92, cy: 152, z: 2 }],
  ['他做不动活了', 'door', 8, { x: 1, cx: 172, cy: 150, z: 1.15 }],
  ['门里有满满的一袋粮', 'door', 8, { m: 1, x: 1, cx: 234, cy: 178, z: 2.1 }],
  ['话说得很虔诚', 'door', 5, { m: 1, x: 1, cx: 176, cy: 160, z: 1.8 }],
  ['门关上了', 'door', 8, { m: 2, x: 1, open: 0, cx: 166, cy: 140, z: 0.9 }],
  ['像这一类的事', 'meal2', 8, { cx: 200, cy: 150, z: 1 }],
  ['几双洗得干干净净的手', 'meal2', 6, { m: 1, cx: 92, cy: 196, z: 2.5 }],
  ['耶稣又把众人叫过来', 'square', 7, { cx: 190, cy: 146, z: 0.95 }],
  ['从人外面进到他里面的东西', 'square', 8, { m: 1, cx: 236, cy: 160, z: 1.6 }],
  ['等离开人群进了屋子', 'ask', 7, { cx: 200, cy: 152, z: 1.1 }],
  ['他说，吃下去的东西', 'ask', 7, { m: 1, cx: 158, cy: 188, z: 2.2 }],
  ['那从里面出来的，又是什么', 'ask', 5, { m: 2, cx: 226, cy: 172, z: 1.7 }],
  ['隔壁的房子比他的大', 'envy', 9, { cx: 176, cy: 146, z: 1 }],
  ['洗不到那里', 'envy', 7, { m: 1, cx: 58, cy: 176, z: 2.2 }],
  ['耶稣数了一长串', 'ask', 7, { m: 3, cx: 200, cy: 146, z: 1.1 }],
  ['白天那个门徒坐着没有动', 'ask', 7, { m: 3, cx: 112, cy: 186, z: 2.5 }],
  ['走到推罗一带', 'tyre', 7, { cx: 230, cy: 138, z: 0.95 }],
  ['她刚听到一点风声', 'tyre', 7, { m: 1, x: 1, cx: 214, cy: 156, z: 1.4 }],
  ['她进了门就俯伏在他脚前', 'lodge', 8, { x: 1, d: 1, cx: 190, cy: 154, z: 1.2 }],
  ['先让儿女吃饱', 'lodge', 8, { m: 1, x: 1, d: 1, cx: 214, cy: 170, z: 1.7 }],
  ['她没有走。她想起自己家的桌子', 'crumbs', 8, { cx: 210, cy: 172, z: 1.5 }],
  ['也吃孩子们掉下来的碎渣', 'crumbs', 8, { m: 1, cx: 236, cy: 212, z: 2.8 }],
  ['就凭这句话', 'lodgeUp', 8, { d: 0, cx: 196, cy: 160, z: 1.45 }],
  ['她带着它往家里跑', 'tyre', 7, { m: 2, x: 0, cx: 190, cy: 150, z: 1.15 }],
  ['门推开了。孩子躺在床上', 'child', 9, { x: 1, cx: 226, cy: 168, z: 1.45 }],
  ['绕了很大一圈', 'shore', 7, { cx: 200, cy: 134, z: 0.86 }],
  ['有人带来一个人', 'shore', 8, { m: 1, x: 1, cx: 146, cy: 160, z: 1.6 }],
  ['大家抢着替他说', 'shore', 6, { m: 2, x: 1, cx: 156, cy: 150, z: 2.1 }],
  ['单独带到一边', 'apart', 7, { cx: 206, cy: 150, z: 1.1 }],
  ['有手指伸进他的耳朵', 'apart', 8, { m: 1, grip: 1, cx: 196, cy: 152, z: 2.3 }],
  ['然后耶稣抬头望天', 'apart', 7, { m: 2, grip: 0, up: 1, cx: 210, cy: 112, z: 1 }],
  ['以法大！', 'apart', 5, { m: 3, L: 1.5, mute: 0, cx: 188, cy: 148, z: 2 }],
  ['先进来的是水声', 'apart', 9, { m: 4, mute: 0, up: 0, cx: 232, cy: 172, z: 1.5 }],
  ['他张开嘴，说了一句话', 'talk', 7, { cx: 140, cy: 150, z: 1.2 }],
  ['可是他越嘱咐', 'talk', 8, { m: 1, x: 1, cx: 200, cy: 148, z: 1 }],
  ['有的人家很远', 'far', 9, { x: 1, cx: 200, cy: 140, z: 0.95 }],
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
    oldpa: { ...GOSPEL_FOLK.zebedee, hair: '#efe9dd', beard: '#efe9dd', top: '#a39482', cloth: '#a39482', shade: '#827464', wrap: '#ddd2bd', band: '#827464' },
    sonny: { ...GOSPEL_FOLK.bearer1, top: '#7a5a86', cloth: '#7a5a86', shade: '#5c4268', gown: 1, sash: '#f0b451' },
    tyreman: { ...GOSPEL_FOLK.magus3, turban: undefined, top: '#5f8f86', cloth: '#5f8f86', shade: '#477068', sash: '#d9c08a', edge: '#e8cf9a' },
    foreignkid: { ...GOSPEL_FOLK.girl, top: '#e0b060', cloth: '#e0b060', shade: '#bd8d3d', sash: '#3f7f8a' },
  });
  const X = gospelStage(S, K), { A } = X, { person, poly, limb, box, oval, glow, fade, put, wash, lens, cam, jar, oil, staff } = S;
  const { br, P, sitting, kneel, bowed, inBed, pace, row } = props(K, S, X);
  const RIM = { rim: 0.5, rimC: LIGHT.rim };
  /** 小狗，头朝右 */
  const pup = (x, y, k, now, { face = 1, head = 0 } = {}) => put(x, y, k, () => { const w = Math.sin(now * 9) * 4; limb([[-15, -15], [-22, -22], [-25 + w * 0.6, -29]], '#c98f52', 4); for (const u of [-11, 8]) limb([[u, -10], [u, 0]], '#a8703a', 4.4); for (const u of [-7, 12]) limb([[u, -10], [u, 0]], '#c98f52', 4.4); oval(0, -14, 16, 8.5, '#c98f52'); const hy = lerp(-25, -8, head), hx = lerp(17, 21, head); limb([[10, -16], [hx, hy]], '#c98f52', 9); oval(hx, hy, 8, 7, '#d59d5f'); oval(hx + 7, hy + 2, 5, 3.6, '#e8c08a'); oval(hx + 11, hy + 1, 1.8, 1.6, '#3a2420'); poly([[hx - 5, hy - 5], [hx - 9, hy + 6], [hx - 1, hy + 2]], '#a8703a'); }, 0, face);
  const crumb = (x, y, n, w, seed = 0) => { for (let q = 0; q < n; q++) oval(x + (RN[q + seed] - 0.5) * w, y + RN[q + seed + 30] * 6, 2.2, 1.5, q % 2 ? '#e2b46c' : '#c9924f'); };
  const sack = (x, y, k = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-17, 0); g.quadraticCurveTo(-25, -24, -9, -42); g.lineTo(10, -42); g.quadraticCurveTo(26, -24, 18, 0); g.closePath(); g.fillStyle = '#d2b27c'; g.fill(); oval(0, -43, 13, 5, '#e6bf5f'); for (let n = 0; n < 9; n++) oval(-9 + n * 2.2, -45 - (n % 3), 2, 1.4, '#c99a3e'); limb([[-10, -40], [10, -40]], '#8a6a3a', 2.4); limb([[-9, -30], [-12, -8]], '#b0905c', 2); limb([[8, -30], [11, -8]], '#b0905c', 2); });
  /** 吃饭的那间屋子：门徒坐在矮桌后面，法利赛人站在门边，光在桌子右头 */
  const mealRoom = (now, m, up, stare) => {
    const eat = (n) => (Math.sin(now * 1.1 + n * 2) + 1) / 2;
    sitting('philipg', 196, 236, { face: 1, h1: m < 2 ? [lerp(16, 26, eat(0)), lerp(-48, -20, eat(0))] : [24, -20], nod: m > 3 ? -0.1 : 0.05, breath: br(now) });
    sitting('jamesalph', 296, 236, { face: -1, h1: m < 2 ? [lerp(14, 26, eat(1)), lerp(-50, -20, eat(1))] : [22, -20], nod: 0.06, breath: br(now, 1) });
    const u = m < 2 ? eat(2) * 0.8 : up; sitting('thaddaeus', 246, 236, { face: 1, h1: [lerp(26, 25, u), lerp(-20, -40, u)], h2: m >= 3 ? [20, -34] : [16, -20], nod: m === 3 ? 0.34 : m > 3 ? -0.12 : 0.1, breath: br(now, 2) });
    X.jesus(360, HOUSE.floor, now, { h: LIGHT.sit, lean: m > 3 ? -0.12 : 0, bright: 1.05 });
    A.table(256, 256, 190); for (const x of [186, 300]) A.loaf(x, 234, 0.8); A.loaf(222, 234, 0.9, 1); oval(262, 233, 13, 3.4, '#b8743f'); oval(262, 232, 10, 2.2, '#8a9a4f'); X.cup(326, 234, 0.75); crumb(238, 232, 7, 60, 4);
    const hx = 246 + lerp(26, 25, u), hy = 236 + lerp(-20, -40, u); put(hx + 2, hy - 1, 0.62, () => A.loaf(0, 3, 1)); oval(hx - 2, hy + 1, 3.4, 3.4, '#a56b45'); if (m === 3) for (const [a, b, q] of [[-4.6, 0.4, 0.5], [-3.2, 2.4, 0.45], [-1, 3.4, 0.4]]) limb([[hx + a, hy + b], [hx + a + 2.6, hy + b - 1]], `rgba(74,54,44,${q})`, 1.1);
    const pt = stare ? null : m === 4 ? [32, -66] : m === 2 ? [22, -58] : null;
    P('scribe2', 28, 242, { nod: 0.16, breath: br(now, 3) }); P('scribe', 74, 240, { nod: 0.2, h1: stare ? null : [13, -52], h2: stare ? null : [10, -48], breath: br(now, 4) }); P('pharisee', 120, 243, { nod: stare ? 0.26 : 0.12, h1: pt, breath: br(now, 5) });
  };

  const F = {
    /** m 0 盯着手、1 吃饭、2 门口的人、3 低头看手、4 问耶稣、5 文士 */
    meal({ now, p, B }) { const v = cam(p, now); X.house(v, now, {}); lens(v, 1, () => mealRoom(now, B.p.m, p.up, B.p.m === 5)); },
    /** 答不上来：m 1 近看几双干净的手 */
    meal2({ now, p }) { const v = cam(p, now); X.house(v, now, {}); lens(v, 1, () => mealRoom(now, 5, 0.2, 1)); },
    /** 法利赛人家里：什么都要洗 */
    wash({ now, p, B }) {
      const v = cam(p, now), w = Math.sin(now * 2), m = B.p.m; X.bethany(v, now, {});
      lens(v, 1, () => {
        X.couch(300, 244, 120, 'day', '#5f7fa8'); P('maid', 356, 242, { face: -1, lean: 0.62, nod: 0.2, h1: [32 + w * 5, -34], h2: [26 + w * 5, -32] }); X.towel(322 - w * 5, 222, 0.6);
        A.table(132, 246, 130); for (const [x, k] of [[82, 0.42], [98, 0.5], [184, 0.55]]) jar(x, 224, k, '#c98a4a'); X.cup(170, 224, 0.8); X.cup(158, 224, 0.7); X.basin(128, 224, 0.95, now);
        P('scribe', 212, 244, { face: -1, lean: 0.1, h1: [46, -78], h2: [36, -74] }); put(166, 172, 0.72, () => jar(0, 14, 1, '#c98a4a'), -1.1); limb([[153, 172], [139, 180], [136, 210]], 'rgba(190,226,238,.95)', 3.4);
        P('pharisee', 66, 244, { lean: 0.18, nod: 0.3, h1: [68 + w * 1.5, -58], h2: [62 - w * 1.5, -53], k: 1 }); for (const [a, b] of [[134, 187], [128, 191]]) oval(a + w * 1.5, b, 4.2, 4.2, m ? '#c99872' : '#b98660'); limb([[108, 190], [128 + w, 190]], '#b98660', 6); for (let n = 0; n < 6; n++) { const u = ((now * 1.4 + n / 6) % 1 + 1) % 1; oval(124 + n * 4, 192 + u * 18, 1.6, 2.4, `rgba(200,232,242,${1 - u})`); }
      });
    },
    /** 老父亲来到儿子门口。m 0 走来、1 那袋粮、2 门关上 */
    door({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, D = TOWN.door, o = p.open; X.town(v, now, { time: 'dusk', open: o, lit: 0.55 });
      lens(v, 1, () => {
        if (o > 0.12) { const x0 = D - 29 + 58 * (1 - o) + 5; g.save(); g.beginPath(); g.rect(x0, 100, D + 29 - x0, 136); g.clip(); sack(D - 6, 234, 0.95); person('sonny', D + 16, 236, { face: -1, h1: m ? [22, -36] : [8, -44], h2: m ? [16, -70] : null, nod: 0.08, breath: br(now) }); g.restore(); }
        const x = lerp(70, 168, p.x), st = pace(p.x, B.p.x, now, 3.4), back = m === 2 && o < 0.3; staff(x + (back ? -17 : 17), 244, 78); P('oldpa', x, 243, { face: back ? -1 : 1, step: st, lean: 0.24, nod: m === 2 ? 0.34 : 0.05, h1: back ? [17, -56] : [17, -58], h2: m === 1 ? [30, -48] : null, breath: br(now, 2) });
      });
    },
    /** 门外对众人说话 */
    square({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.town(v, now, { open: 0.9, crowd: 16 });
      lens(v, 1, () => { X.jesus(TOWN.door, 236, now, { bright: m ? 1.2 : 1, h: 104 });
        row([['woman', 60, 1], ['man2', 104, 1, { nod: -0.05 }], ['shepherd', 150, 1], ['peter', 300, -1, { h1: [16, -50] }], ['thaddaeus', 340, -1]], 246, now, RIM); P('child', 128, 254, { k: 0.62, ...RIM }); });
    },
    /** 晚上屋里，门徒问他。m 0 问、1 手里的饼、2 光、3 数出来的那些 */
    ask({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.house(v, now, { time: 'dusk', lit: 1 });
      lens(v, 1, () => { X.jesus(238, HOUSE.floor, now, { h: LIGHT.sit, bright: m === 3 ? 1.25 : 1.05 });
        sitting('thaddaeus', 104, 242, { nod: m === 3 ? 0.34 : 0.05, h1: m === 3 ? [25, -34] : [20, -22], h2: m === 3 ? [21, -31] : [12, -20], breath: br(now), ...RIM }); sitting('peter', 164, 246, { lean: 0.12, h1: m === 0 ? [30, -44] : m === 1 ? [25, -34] : [20, -22], breath: br(now, 1), ...RIM }); if (m === 1) { A.loaf(191, 214, 0.75, 1); crumb(190, 226, 4, 14); }
        sitting('john', 306, 244, { face: -1, breath: br(now, 2), ...RIM }); sitting('james', 352, 242, { face: -1, breath: br(now, 3), ...RIM }); });
    },
    /** 手洗得很干净的人，望着隔壁的大房子 */
    envy({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.town(v, now, { time: 'dusk', open: 0.95, lit: 1 });
      lens(v, 1, () => { box(-120, 150, 112, 92, A.tone('#a5907a', 'dusk')); box(-126, 142, 124, 10, A.tone('#b9a68a', 'dusk'), 2); box(-84, 178, 34, 64, A.tone('#3f302c', 'dusk')); poly([[-8, 160], [22, 168], [22, 172], [-8, 166]], '#7a5a44'); limb([[20, 170], [20, 242]], '#6b4a32', 3.4);
        P('woman2', 290, 246, { face: 1, h1: [20, -60] }); P('zebedee', 326, 245, { face: -1, h1: [18, -54] }); box(20, 228, 48, 14, '#8a7a70', 3); person('sonny', 40, 242, { sit: 1, seat: 16, face: 1, lean: m ? 0.2 : 0.08, nod: m ? -0.12 : -0.05, h1: [30, -30], h2: [26, -28], breath: br(now) }); X.basin(84, 246, 0.8, now); for (const q of [70, 66]) oval(q, 213, 4, 4, '#c08a5e'); });
    },
    /** 推罗：海边的外族城。m 0 光走进来、1 她跑、2 跑回去 */
    tyre({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m; A.city(v, now, { sea: 1, temple: 0, stalls: m ? 0 : 1, time: m === 2 ? 'dusk' : 'day' });
      lens(v, 1, () => {
        if (m === 0) { const x = 130 + cl(s / 6) * 90, st = s < 5.9 ? now * 4.4 : null; X.jesus(x, 242, now, { lean: st ? 0.15 : 0 }); P('peter', x - 54, 243, { step: st }); P('john', x - 98, 241, { step: st }); P('tyreman', 330, 242, { face: -1, h1: [14, -56] }); P('woman2', 366, 244, { face: -1, k: 0.96 }); }
        else { const go = s < B.dur - 0.05, u = cl(s / B.dur), x = m === 1 ? lerp(96, 300, u) : lerp(300, 90, u); P('foreign', x, 243, { face: m === 1 ? 1 : -1, step: go ? now * 9 : null, lean: 0.24, h1: [22, -60], h2: [-8, -58] }); if (m === 1) { P('tyreman', 60, 242, { h1: [26, -70] }); P('woman2', 30, 244, {}); } }
      });
    },
    /** 她来求。x 走到光跟前，d 俯伏 */
    lodge({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; X.bethany(v, now, { time: 'dusk', lit: 1, open: 1 });
      lens(v, 1, () => { X.jesus(262, BETHANY.floor, now, { bright: 1.1 }); P('peter', 330, 242, { face: -1, breath: br(now), ...RIM }); P('john', 366, 240, { face: -1, breath: br(now, 1), ...RIM });
        const x = lerp(20, 176, p.x), st = pace(p.x, B.p.x, now, 7); if (st) P('foreign', x, 243, { step: st, lean: 0.2, h1: [26, -62] }); else bowed('foreign', x, 246, m ? 0.55 : p.d, { robe: '#98482d', breath: br(now, 2), nod: m ? -0.25 : 0.7, ...RIM }); });
    },
    /** 她抬起头来，站起来 */
    lodgeUp({ now, p }) {
      const v = cam(p, now); X.bethany(v, now, { time: 'dusk', lit: 1, open: 1 });
      lens(v, 1, () => { X.jesus(262, BETHANY.floor, now, { bright: 1.25, to: [206, 196], grip: 0.5 }); P('peter', 330, 242, { face: -1, h1: [14, -58], breath: br(now), ...RIM }); P('john', 366, 240, { face: -1, breath: br(now, 1), ...RIM }); kneel('foreign', 176, 246, { nod: -0.2, h1: [22, -62], h2: [18, -58], shin: '#98482d', breath: br(now, 2), ...RIM }); });
    },
    /** 她家的桌子：孩子掰着饼，小狗在底下 */
    crumbs({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, e = (Math.sin(now * 1.4) + 1) / 2, n = cl(m); X.bethany(v, now, { fire: 1 });
      lens(v, 1, () => { box(196, 216, 24, 30, '#7d5a3e', 2); person('foreignkid', 206, 246, { k: 0.86, sit: 1, seat: 34, h1: [lerp(24, 34, e), lerp(-62, -58, e)], h2: [28, -56], nod: 0.1, breath: br(now) }); P('foreign', 320, 244, { face: -1, lean: 0.1, h1: [40, -62], h2: [32, -60] });
        for (const x of [224, 296]) box(x, 204, 6, 42, '#6b4a32'); box(214, 198, 98, 7, '#a5764a', 2); A.loaf(238, 196, 0.85, 1); A.loaf(276, 197, 0.8); jar(298, 198, 0.42);
        for (let q = 0; q < 6; q++) { const u = ((now * 0.5 + q / 6) % 1 + 1) % 1; oval(238 + (q % 3) * 6, lerp(202, 247, u * u), 2, 1.5, `rgba(226,180,108,${u < 0.95 ? 1 : 0})`); } crumb(248, 247, 10, 40, 9); pup(262, 250, n ? 1 : 0.95, now, { face: -1, head: 0.72 + 0.28 * Math.sin(now * 5) }); });
    },
    /** 女儿的床 */
    child({ now, p, B }) {
      const v = cam(p, now), x = lerp(-10, 176, p.x), st = pace(p.x, B.p.x, now, 7); X.bethany(v, now, { time: 'dusk', lit: 1, open: 1 });
      lens(v, 1, () => { X.couch(270, 246, 128, 'day', '#3f7f8a'); inBed('foreignkid', 252, 226, 0, '#7f9fb8', '#5f7f98', now, { k: 0.86 }); pup(330, 250, 0.9, now, { face: -1 }); if (st) P('foreign', x, 244, { step: st, lean: 0.16, h1: [28, -64] }); else kneel('foreign', x, 248, { lean: 0.22, nod: 0.2, h1: [44, -44], h2: [36, -40], shin: '#98482d', breath: br(now) }); });
    },
    /** 湖边：m 0 回来、1 有人带他来、2 大家抢着说 */
    shore({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = (n) => Math.sin(now * 5 + n * 2); X.lake(v, now, { nets: 1 });
      lens(v, 1, () => {
        if (m === 0) { const st = s < 5.9 ? now * 4.4 : null, x = 300 - cl(s / 6) * 60; X.jesus(x, LAKE.floor, now, { lean: st ? -0.15 : 0 }); P('peter', x + 48, 247, { face: -1, step: st }); P('james', x + 88, 245, { face: -1, step: st }); return; }
        X.jesus(262, LAKE.floor, now, {}); const x = lerp(60, 172, p.x), st = pace(p.x, B.p.x, now);
        P('woman', x - 78, 244, { step: st, h1: m === 2 ? [22, -76 + w(3) * 4] : null }); P('man2', x + 40 - (st ? 78 : 78), 243, { step: st, h1: [30, -62 + (m === 2 ? w(0) * 4 : 0)], h2: m === 2 ? [24, -84 + w(1) * 5] : null }); P('deaf', x, 247, { step: st, nod: m === 2 ? 0.1 : 0.16, breath: br(now), ...RIM });
        P('taxman2', x + 40, 243, { face: m === 2 ? 1 : -1, step: st && now * 4, h1: m === 2 ? [20, -80 + w(2) * 5] : [18, -56], h2: m === 2 ? [24, -58] : null, ...RIM });
      });
      if (m === 2) A.dim(0.16 * p.mute, '70,78,104');
    },
    /** 只有他们两个。mute 1 声音进不来（颜色发灰）→ 0 都听见了 */
    apart({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, q = p.mute; X.lake(v, now, { nets: 0, far: 2 });
      A.dim(0.26 * q, '70,78,104');
      lens(v, 0.8, () => A.crowd(-240, -20, 232, 9, now, { k: 1.05, face: 1, seed: 14 }));
      lens(v, 1, () => {
        X.jesus(228, LAKE.floor, now, { bright: p.L, h: 106 + 10 * p.up, to: [186, 158], grip: p.grip, to2: [193, 166], grip2: p.grip * 0.9 });
        if (p.up > 0.05) glow(228, 40, 130, 0.45 * p.up, '255,240,200');
        P('deaf', 178, 247, { nod: m === 2 ? -0.28 : m === 1 ? -0.06 : m === 4 ? -0.16 : 0.02, face: 1, h1: m === 4 ? [15, -78] : null, h2: m === 4 ? [8, -80] : null, breath: br(now), ...RIM });
        if (m >= 3) { const a = 1 - q; for (let n = 0; n < 9; n++) { const u = ((now * 0.3 + n / 9) % 1 + 1) % 1, x = -40 + ((n * 97) % 460); limb([[x - 16 - 12 * u, 214 + u * 14], [x + 16 + 12 * u, 214 + u * 14]], `rgba(255,255,255,${0.8 * a * Math.sin(Math.PI * u)})`, 1.8); } for (let n = 0; n < 4; n++) { const x = 290 + n * 26 + Math.sin(now * 0.5 + n) * 14, y = 104 + (n % 2) * 20 + Math.cos(now * 0.7 + n) * 6, f = Math.sin(now * 7 + n) * 6; fade(a, () => { limb([[x - 11, y - 4 - f], [x, y], [x + 11, y - 4 - f]], '#fffaf0', 3); oval(x, y + 1, 4, 2.2, '#fffaf0'); }); } }
      });
    },
    /** m 0 他说话，远处的人回头；1 大家往外传 */
    talk({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, x = lerp(0, 1, p.x), st = pace(p.x, B.p.x, now), w = (n) => Math.sin(now * 4 + n * 2) * 4; X.lake(v, now, { nets: 0 });
      lens(v, 1, () => { X.jesus(300, LAKE.floor, now, {}); if (m === 0) { P('deaf', 214, 247, { face: -1, h1: [30, -76 + w(0)], h2: [22, -58], ...RIM }); P('man2', 60, 245, { h1: [24, -66] }); P('woman', 100, 243, { h1: [13, -78], h2: [9, -80] }); P('taxman2', 20, 243, {}); }
        else { P('deaf', 214 - x * 34, 247, { face: -1, step: st, h1: [32, -78 + w(0)], h2: [26, -60 - w(1)], ...RIM }); P('taxman2', 116 - x * 10, 243, { face: 1, h1: [28, -74 + w(2)] }); P('woman', 70 - x * 50, 245, { face: -1, step: st, h1: [26, -80 + w(3)] }); P('man2', 30 - x * 70, 243, { face: -1, step: st, h1: [28, -84 - w(1)] }); P('peter', 346, 247, { face: -1, h1: [22, -60] }); } });
    },
    /** 从很远的地方来的人，走在荒野里 */
    far({ s, now, p, B }) {
      const v = cam(p, now), go = s < B.dur - 0.05, u = cl(s / B.dur) * 90; X.desert(v, now, {}); lens(v, 0.8, () => A.crowd(-260 + u * 0.5, 120 + u * 0.5, 232, 14, now, { k: 1, face: 1, seed: 40 }));
      lens(v, 1, () => { [['shepherd', 0], ['woman', 52], ['child', 82, 0.62], ['zebedee', 124], ['man', 172]].forEach(([w, x, k = 1], n) => { P(w, 60 + x + u, 244 + (n % 2) * 3, { k, step: go ? now * 4.4 + n : null, lean: 0.12, h1: n === 3 ? [17, -58] : null }); if (n === 3) staff(60 + x + u + 17, 246, 80); if (n === 4) { const q = 60 + x + u - 11; poly([[q - 9, 168], [q + 5, 168], [q + 3, 190], [q - 9, 192]], '#b08a5a'); limb([[q + 4, 168], [q + 16, 186]], '#8a6438', 2.4); } }); });
    },
  };
  return F;
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
