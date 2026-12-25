// 《撒母耳记上》第 1 章，「讲成故事」的写法：哈拿每年走在最后；她在示罗的门前祷告，没有声音；几年后她牵着孩子回来，松开了手。
// 去示罗往右走。示罗的会幕在 shiloh-stage.js，人物长相在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { SHILOH, SHILOH_FOLK, shilohStage } from './shiloh-stage.js';

const MEAL = { cx: 200, cy: 168, z: 1.2, serve: 0, two: 0, taunt: 0, sob: 0, crouch: 0, eat: 0, late: 0, dark: 0, gone: 0 };
const DOOR = { cx: 220, cy: 150, z: 1.1, x: 206, sob: 0, pray: 0, words: 0, point: 0, up: 0, open: 0, bless: 0, go: 0 };
const GIVE = { cx: 210, cy: 160, z: 1.2, x: 176, hold: 1, tell: 0, near: 0, bow: 0, sing: 0, gaze: 0 };
const START = {
  road: { cx: 200, cy: 150, z: 1, look: 0 }, roadBoy: { cx: 200, cy: 150, z: 1.1 },
  shiloh: { cx: 230, cy: 130, z: 0.7 }, shilohBoy: { cx: 200, cy: 130, z: 0.8 },
  meal: MEAL, mealAfter: { ...MEAL, late: 1, two: 1 }, feast: { ...MEAL, late: 1, two: 1, gone: 1, cx: 330, cy: 200, z: 1.5 }, pour: { cx: 200, cy: 160, z: 1.2 }, mealLate: { ...MEAL, late: 1, dark: 1, two: 1, gone: 0 },
  door: DOOR, doorPray: { ...DOOR, pray: 1 }, doorTalk: { ...DOOR, up: 1 }, doorUp: { ...DOOR, up: 1, open: 0.8, cx: 230, cy: 160, z: 1.5 },
  vow: { cx: 200, cy: 150, z: 1.1, grow: 0 }, vowOut: { cx: 220, cy: 150, z: 1.3, grow: 1 },
  dawn: { cx: 200, cy: 160, z: 1.1 }, ramah: { cx: 200, cy: 150, z: 1.1, light: 0 },
  room: { cx: 190, cy: 180, z: 1.4 }, stay: { cx: 210, cy: 160, z: 1.1, off: 0 }, stayClose: { cx: 210, cy: 160, z: 1.4, off: 0 }, grow: { cx: 210, cy: 180, z: 1.3 }, weaned: { cx: 230, cy: 180, z: 1.4 },
  load: { cx: 200, cy: 170, z: 1.1 }, give: GIVE, giveLate: { ...GIVE, x: 196, near: 1 },
};
export const BEATS = chain(START, [
  ['有一户人家每年出一次远门', 'road', 6, { z: 0.8, cy: 140 }],
  ['他们去示罗。那时候', 'shiloh', 7, { z: 0.95, cx: 236, cy: 138 }],
  ['走在最前面的男人叫以利加拿', 'road', 6, { cx: 318, cy: 176, z: 1.9 }],
  ['一个叫毗尼拿', 'road', 6, { cx: 206, cy: 184, z: 1.8 }],
  ['她一个人走在后面。她没有孩子', 'road', 7, { cx: 34, cy: 170, z: 1.7 }],
  ['管事的是老祭司以利', 'shiloh', 6, { cx: 262, cy: 164, z: 1.35 }],
  ['一家人坐下来吃祭肉', 'meal', 6, { z: 0.95, cy: 150 }],
  ['以利加拿分肉', 'meal', 6, { cx: 282, cy: 188, z: 1.75 }],
  ['他放下了双份', 'meal', 5, { serve: 1, two: 1, cx: 120, cy: 186, z: 1.8 }],
  ['摆在一个人面前。哈拿看着', 'meal', 6, { serve: 0, cx: 92, cy: 226, z: 2.4 }],
  ['毗尼拿知道哪里最疼', 'meal', 6, { taunt: 1, cx: 268, cy: 178, z: 2 }],
  ['同一个人来气她', 'meal', 6, { sob: 1, cx: 158, cy: 172, z: 1.2 }],
  ['以利加拿在她旁边蹲下来', 'meal', 6, { taunt: 0, crouch: 1, sob: 0.6, cx: 100, cy: 188, z: 2 }],
  ['比十个儿子还好吗', 'meal', 5, { cx: 126, cy: 186, z: 2.7 }],
  ['哈拿没有回答', 'meal', 6, { cx: 72, cy: 186, z: 2.6, sob: 0.3 }],
  ['大家吃喝完了，哈拿站了起来', 'mealAfter', 6, { gone: 0.3, cx: 130, cy: 160, z: 1.35 }],
  ['一个人朝圣所走过去', 'mealAfter', 7, { gone: 1, cx: 96, cy: 146, z: 1.05 }],
  ['老祭司以利正坐在门框旁边', 'door', 6, { x: 120, cx: 292, cy: 168, z: 1.9 }],
  ['哈拿在门前停下来', 'door', 7, { x: 206, sob: 1, cx: 218, cy: 160, z: 1.5 }],
  ['她向耶和华许了一个愿', 'door', 7, { sob: 0.2, pray: 1, cx: 212, cy: 158, z: 2.4 }],
  ['剃头刀也不会碰到他的头', 'vow', 8, { grow: 1, z: 1.2, cx: 214 }],
  ['是把这个儿子送出去', 'vowOut', 7, { grow: 2, cx: 200, z: 1 }],
  ['只有嘴唇在动，一点声音也没有', 'doorPray', 7, { words: 1, cx: 220, cy: 152, z: 3 }],
  ['以利一直盯着她的嘴', 'doorPray', 5, { cx: 300, cy: 172, z: 2.8 }],
  ['刚散了宴席，一个女人', 'feast', 6, { cx: 236, cy: 232, z: 2.2 }],
  ['你要醉到什么时候', 'doorPray', 5, { words: 0, point: 1, cx: 272, cy: 170, z: 2.1 }],
  ['哈拿听见了。家里有人气她', 'doorPray', 6, { pray: 0, up: 1, cx: 212, cy: 152, z: 2.7 }],
  ['她没有走开，也没有发火', 'doorPray', 6, { point: 0, open: 0.5, cx: 252, cy: 164, z: 1.7 }],
  ['我是在耶和华面前倾吐我的心', 'pour', 7, { cx: 214, cy: 164, z: 1.45 }],
  ['不要把你的婢女当成坏女人', 'doorUp', 6, { open: 1, cx: 246, cy: 142, z: 1 }],
  ['以利不作声了', 'doorUp', 5, { open: 0.2, cx: 306, cy: 172, z: 2.7 }],
  ['你平平安安地去吧', 'doorUp', 6, { bless: 1, cx: 266, cy: 164, z: 1.8 }],
  ['他没有问她求的是什么', 'doorTalk', 7, { go: 1, bless: 0.2, cx: 200, cy: 146, z: 1.1 }],
  ['哈拿走了回去，坐下来', 'mealLate', 6, { eat: 1, cx: 104, cy: 190, z: 2.2 }],
  ['毗尼拿还坐在对面', 'mealLate', 7, { eat: 1, cx: 190, cy: 160, z: 1.1 }],
  ['第二天清早，他们在耶和华面前下拜', 'dawn', 7, { z: 0.92, cy: 144, cx: 180 }],
  ['耶和华就记起了她', 'ramah', 7, { light: 1, z: 1.3, cy: 158 }],
  ['生下一个儿子', 'room', 6, { cx: 200, cy: 164, z: 1.15 }],
  ['她给他起名叫撒母耳', 'room', 7, { cx: 178, cy: 188, z: 2.6 }],
  ['哈拿没有动', 'stay', 7, { off: 0.3, z: 0.95, cy: 150 }],
  ['永远住在那里', 'stay', 6, { off: 0.3, cx: 190, cy: 170, z: 1.9 }],
  ['是她自己说出来的', 'stay', 6, { cx: 150, cy: 172, z: 3 }],
  ['以利加拿看了看她怀里的孩子', 'stay', 6, { cx: 176, cy: 160, z: 1.6 }],
  ['她留在家里给他喂奶', 'stay', 7, { off: 1, cx: 220, cy: 146, z: 1 }],
  ['他会抓她的手指了', 'grow', 10, { cx: 222, cy: 176, z: 1.25 }],
  ['断奶的那一天到了', 'weaned', 6, { cx: 214, cy: 186, z: 1.75 }],
  ['三头公牛，一袋面粉', 'load', 6, { cx: 256, cy: 160, z: 1.05 }],
  ['这一次，她手里牵着他', 'roadBoy', 7, { cx: 200, cy: 156, z: 1.2 }],
  ['她走得很慢', 'roadBoy', 6, { cx: 164, cy: 214, z: 2.4 }],
  ['孩子仰起头，看那座大帐幕', 'shilohBoy', 7, { cx: 200, cy: 128, z: 0.95 }],
  ['把孩子带到以利面前', 'give', 6, { x: 206, cx: 226, cy: 158, z: 1.25 }],
  ['以利看着这个女人', 'give', 5, { cx: 304, cy: 172, z: 2.5 }],
  ['我就是从前站在这里', 'give', 6, { tell: 1, cx: 222, cy: 160, z: 2.1 }],
  ['他以为喝醉了的那一个', 'doorPray', 6, { words: 0.6, cx: 262, cy: 152, z: 1.45 }],
  ['求的就是这个孩子', 'giveLate', 6, { near: 0, tell: 1, x: 206, cx: 236, cy: 196, z: 2.1 }],
  ['孩子抓着她的衣角', 'giveLate', 5, { near: 0, tell: 0, gaze: 1, cx: 232, cy: 216, z: 2.5 }],
  ['所以我也把他交给了耶和华', 'giveLate', 6, { gaze: 0, tell: 1, cx: 250, cy: 156, z: 1.45 }],
  ['她松开了手', 'giveLate', 6, { hold: 0, tell: 0, near: 1, cx: 246, cy: 208, z: 2.3 }],
  ['在那里向耶和华下拜', 'giveLate', 7, { bow: 1, cx: 220, cy: 146, z: 1.05 }],
  ['只有嘴唇在动，一个字也听不见', 'doorPray', 5, { words: 1, cx: 214, cy: 150, z: 2 }],
  ['现在她的手空了', 'giveLate', 8, { bow: 0, sing: 1, cx: 214, cy: 142, z: 1.7 }],
]);

const F = SHILOH_FOLK, MORE = {
  ...F, girl1: { ...F.peninnah, cloth: '#d98a5a', top: '#d98a5a', shade: '#b36c40', sash: '#8a3f4a', wrap: undefined }, boya: { ...F.elkanah, wrap: undefined, beard: undefined, cloth: '#8a9a5a', top: '#8a9a5a', shade: '#6c7a42' }, boyb: { ...F.elkanah, wrap: undefined, beard: undefined, cloth: '#5f8a94', top: '#5f8a94', shade: '#476c75' },
  longhair: { ...F.elkanah, wrap: undefined, beard: undefined, cloth: '#f1ead8', top: '#f1ead8', shade: '#cfc6ae', sash: '#6f8fb0' },
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), H = shilohStage(S), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, jar, donkey, oil, dust, ridge, palm, wash } = S;
  const Y = SHILOH.floor;
  /** 公牛，头朝右 */
  const ox = (x, y, k, now, { go = 0, c = '#8a5638', d = '#6c4029' } = {}) => put(x, y, k, () => { for (const [u, q, n] of [[-22, d, 0], [18, d, 1], [-16, c, 2], [24, c, 3]]) { const w = go ? Math.sin(now * 5 + n * 1.7) * 6 : 0; limb([[u, -30], [u + w * 0.4, -15], [u + w, -2]], q, 7); } oval(0, -40, 33, 16, c); oval(22, -48, 15, 13, c); limb([[-31, -46], [-39, -34], [-38, -18 + Math.sin(now * 2) * 2]], d, 3); limb([[34, -50], [48, -42]], c, 14); limb([[49, -40], [53, -37]], '#d8b494', 8); limb([[36, -58], [32, -68], [38, -76]], '#efe5cf', 3.4); limb([[40, -58], [48, -66], [46, -75]], '#efe5cf', 3.4); });
  /** 怀里的婴儿，(x, y) 是大人的脚底 */
  const baby = (x, y, f = 1, now = 0) => { const q = Math.sin(now * 1.2) * 0.7; oval(x + f * 13, y - 60 + q, 14, 7.4, '#f1e6cc', f * -0.35); limb([[x + f * 6, y - 60 + q], [x + f * 17, y - 58 + q]], '#d3c19a', 2); oval(x + f * 24, y - 66 + q, 6, 6, '#b57c55'); oval(x + f * 25, y - 69 + q, 5, 3.2, '#2a1a18'); };
  const meat = (x, y, k = 1, two = 0) => put(x, y, k, () => { oval(0, 0, 19, 6, '#8a5a3a'); oval(0, -1.4, 16, 4.4, '#b98456'); oval(-4, -5, 9, 5, '#a8503a'); limb([[3, -6], [12, -10]], '#f1e6cc', 3); fade(two, () => { oval(4, -10, 9, 5, '#bb5d42'); limb([[11, -12], [19, -16]], '#f1e6cc', 3); }); });
  const cup = (x, y, tip = 0) => put(x, y, 1, () => { poly([[-5, -11], [5, -11], [3.4, 0], [-3.4, 0]], '#c2713f'); limb([[-5, -11], [5, -11]], '#8f4a2a', 2); }, tip);
  const eli = (o = {}) => person('eli', SHILOH.seat, Y - 1, { face: -1, sit: 1, seat: SHILOH.sitH, ...o });
  /** 走路时地上往后退的东西 */
  const walkway = (now, sp, kind, v, sun) => { const X = (x, d) => ((((x - now * sp * d) % 1300) + 1300) % 1300) - 450; sky(kind, v, now, { sun, hills: ['#9aa07e', '#83895f'] }); lens(v, 0.7, () => { for (const [x, k] of [[60, 0.8], [330, 1], [640, 0.7], [980, 0.9]]) S.tree(X(x, 0.4), 218, k * 0.7, '#5d7f4f', '#4b6a42'); }); lens(v, 1, () => { flat(216, '#b9a266'); box(-1600, 234, 3600, 34, '#dcc48c'); for (let n = 0; n < 18; n++) { const x = X(n * 72, 1); if (n % 4) oval(x, 276 + (n % 4) * 9, 13, 3, '#9f8a52'); else rock(x, 230, 0.5); } }); };

  return {
    /** 山路：以利加拿在前，毗尼拿和孩子们在中间，哈拿隔着一段路走在最后 */
    road({ now, p }) {
      const v = cam(p, now), st = (n) => now * 5.4 + n; walkway(now, 26, 'day', v, [70, 40, 17]);
      lens(v, 1, () => {
        donkey(392, 247, 1, now, { load: 1, go: 1 }); person('elkanah', 330, 248, { step: st(0), h1: [26, -48] }); limb([[354, 200], [410, 204]], '#8a6a44', 1.6);
        person('boya', 262, 248, { k: 0.76, step: st(1) }); person('peninnah', 214, 248, { step: st(2), h1: [26, -58], h2: [-24, -46] }); person('girl1', 180, 249, { k: 0.6, step: st(3), h1: [18, -72] }); person('boyb', 240, 251, { k: 0.5, step: st(4), h1: [-12, -92] }); person('girl1', 148, 249, { k: 0.7, step: st(5) });
        person('hannah', 34, 249, { step: st(1.4), nod: 0.24, h1: [12, -46] }); dust(256, now, 0.16, '248,230,186');
      });
    },
    /** 哈拿牵着孩子走，其余的人在前面 */
    roadBoy({ now, p }) {
      const v = cam(p, now), st = (n) => now * 4 + n; walkway(now, 17, 'dawn', v, [70, 110, 17]);
      lens(v, 1, () => { ox(372, 248, 0.82, now, { go: 1 }); ox(446, 250, 0.82, now + 1, { go: 1, c: '#a06c48', d: '#7f5236' }); ox(520, 248, 0.82, now + 2, { go: 1 }); person('elkanah', 296, 248, { step: st(0) }); limb([[302, 208], [306, 250]], '#8a5a34', 3); person('hannah', 150, 250, { step: st(1), nod: 0.32, h1: [18, -37] }); person('samuelboy', 178, 251, { k: 0.42, step: now * 7, h1: [-24, -84], nod: -0.1 }); dust(256, now, 0.12, '255,232,196'); });
    },
    /** 示罗：从远处看见大帐幕，院子里有人来来往往，以利坐在门口，两个儿子在坛边 */
    shiloh({ now, p }) {
      const v = cam(p, now); H.court(v, now, { fire: 24 });
      lens(v, 1, () => { eli(); person('hophni', 108, 240, { face: -1, h1: [28, -54] }); person('phinehas', -26, 240, { h1: [26, -60] }); for (const [w, x, k, f] of [['man', -120, 0.96, 1], ['woman2', -156, 0.94, 1], ['man2', 470, 0.96, -1], ['woman', 508, 0.95, -1]]) person(w, x, 242, { k, face: f, nod: 0.12 }); });
    },
    shilohBoy({ now, p }) {
      const v = cam(p, now); H.court(v, now, { kind: 'noon', fire: 18 });
      lens(v, 1, () => { eli(); ox(-86, 246, 0.8, now); person('elkanah', -22, 244); person('hannah', 118, 244, { nod: 0.05, h1: [18, -37] }); person('samuelboy', 146, 245, { k: 0.42, nod: -0.5, lean: -0.1, h1: [-24, -84] }); });
    },
    /** 帐幕旁边的草地，一家人围着席子吃祭肉。哈拿在左边一头 */
    meal({ s, now, p, B }) {
      const v = cam(p, now), L = p.dark > 0.5; sky(L ? 'night' : 'dusk', v, now, { sun: L ? [60, 40, 12] : [70, 130, 17], hills: L ? ['#2c3160', '#232650'] : ['#7f5a80', '#6b4a70'] });
      lens(v, 0.7, () => { H.fence(-1454, 1900, 212, L ? 1 : 0); H.tabernacle(L ? 330 : 420, 214, 0.62, { now, open: 1, lit: 0.8, night: L ? 1 : 0 }); });
      lens(v, 1, () => {
        flat(218, L ? '#3a3a5e' : '#9a7a58'); glow(200, 236, 210, L ? 0.55 : 0.3, '255,190,110'); poly([[10, 230], [404, 230], [444, 270], [-30, 270]], L ? '#8a4650' : '#b8564a'); for (let n = 0; n < 10; n++) limb([[24 + n * 42, 232], [-10 + n * 49, 268]], L ? '#b08a7a' : '#e8c07a', 2);
        const f = (i) => Math.sin(now * 1.5 + i) * 0.04, si = { sit: 1, seat: 11, legs: 'cross' }, sob = Math.sin(now * 7) * 0.03 * p.sob, gone = p.gone;
        // 毗尼拿和孩子
        person('boya', 336, 236, { ...si, k: 0.78, face: -1, nod: f(1) }); person('girl1', 372, 238, { ...si, k: 0.7, face: -1, nod: f(2) }); person('peninnah', 292, 240, { ...si, face: -1, lean: 0.06 + 0.16 * p.taunt, nod: f(3), h1: p.taunt > 0.3 ? [36, -50 + Math.sin(now * 3) * 3] : [24, -32], h2: p.taunt > 0.3 ? [-26, -34] : undefined });
        person('girl1', 408, 246, { ...si, k: 0.6, face: -1, nod: f(4) }); person('boyb', 330, 256, { ...si, k: 0.56, face: -1, nod: f(5), h1: [22, -46 + Math.sin(now * 2.4) * 4] });
        for (const [x, y] of [[262, 250], [302, 256], [352, 252], [384, 262]]) meat(x, y, 0.72); oil(210, 236, 1.1, now); meat(206, 260, 1.3, 1); cup(238, 262); cup(180, 264, p.late * 1.4); cup(316, 266, p.late * -1.3); if (p.late > 0.5) { oval(170, 267, 11, 2.6, '#7a2f3f'); }
        // 以利加拿：在中间分肉、走过来放下、蹲下来
        const cr = p.crouch, sv = p.serve; if (p.late > 0.5) person('elkanah', 238, 238, { ...si, nod: 0.2 }); else { const x = lerp(lerp(214, 146, sv), 140, cr); person('elkanah', x, 242, { face: sv > 0.3 || cr > 0.3 ? -1 : 1, sit: cr, seat: 15, lean: lerp(lerp(0.3, 0.5, sv), 0.18, cr), nod: 0.1, h1: cr > 0.5 ? [31, -46] : [34, lerp(-36, -26, sv)], h2: cr > 0.5 ? [20, -30] : [28, -34] }); if (sv > 0.4 && cr < 0.2) meat(x - 34, 240 - sv * 6, 0.8, 1); }
        // 哈拿
        const up = ramp(gone, 0, 0.3), out = ramp(gone, 0.3, 1), hx = lerp(66, -60, out), eat = p.eat * Math.max(0, Math.sin(now * 1.5));
        person('hannah', hx, 242, up > 0.02 ? { sit: 1 - up, seat: 11, legs: up < 0.4 ? 'cross' : 'front', face: out > 0.02 ? -1 : 1, step: out > 0.02 && out < 0.99 ? now * 5.4 : null, nod: 0.2 } : { ...si, lean: 0.1 * p.sob + sob, nod: lerp(0.3, 0.06, p.eat) + 0.24 * p.sob + sob, h1: p.eat > 0.3 ? [lerp(27, 17, eat), lerp(-26, -62, eat)] : p.sob > 0.5 ? [16, -58] : [15, -19], h2: p.eat > 0.3 ? [22, -20] : undefined });
        if (p.eat > 0.3) oval(hx + lerp(29, 19, eat), 242 - lerp(28, 65, eat), 5, 3.6, '#a8503a'); meat(104, 256, 1, p.two * (1 - p.eat));
      });
    },
    get mealAfter() { return this.meal; }, get mealLate() { return this.meal; },
    /** 会幕门前：哈拿祷告，以利坐在门框旁边。这一章的戏都在这里 */
    door({ now, p }) {
      const v = cam(p, now); H.court(v, now, { kind: 'dusk', sun: [60, 120, 18], fire: 10, lit: 0.55 });
      lens(v, 1, () => {
        const sob = Math.sin(now * 7) * 0.035 * p.sob, tr = Math.sin(now * 5) * 0.8 * p.words, go = p.go, x = lerp(p.x, 40, go), walking = go > 0.02 && go < 0.98 || p.x < 200 && p.x > 122;
        eli({ lean: 0.06 + 0.2 * p.point + 0.14 * p.words, nod: 0.04 + 0.12 * p.words + 0.16 * p.bless, h1: p.point > 0.3 ? [lerp(17, 42, p.point), lerp(-38, -66, p.point) + Math.sin(now * 6) * 1.5] : p.bless > 0.1 ? [lerp(17, 34, p.bless), lerp(-38, -80, p.bless)] : undefined });
        const hands = p.open > 0.05 ? { h1: [lerp(12, 28, p.open), lerp(-58, -54, p.open)], h2: [lerp(10, 22, p.open), lerp(-54, -48, p.open)] } : p.pray > 0.2 ? { h1: [13, -66 + tr], h2: [11, -61 + tr] } : p.sob > 0.4 ? { h1: [15, -76], h2: [10, -50] } : {};
        person('hannah', x, 241, { face: go > 0.02 ? -1 : 1, step: walking ? now * 5.4 : null, lean: 0.08 * p.sob + 0.04 * p.pray + sob, nod: 0.3 * p.sob + 0.24 * p.pray - 0.04 * p.up + sob, ...hands });
        // 没有声音的话：嘴边飘出来的一点点亮，很快就没有了
        if (p.words > 0.05) for (let n = 0; n < 11; n++) { const u = (((RN[n] + now * 0.16) % 1) + 1) % 1; oval(x + 20 + u * 40 + Math.sin(now + n) * 3, 141 - u * 34 + (RN[n + 30] - 0.5) * 12, 1.5, 1.5, `rgba(255,244,206,${0.85 * p.words * Math.sin(Math.PI * u)})`); }
      });
    },
    get doorPray() { return this.door; }, get doorTalk() { return this.door; }, get doorUp() { return this.door; }, get feast() { return this.meal; },
    /** 把心倒出来：她端着一个罐子往下倒，水流进光里 */
    pour({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 0.4, 5); wash(['#17193c', '#33366a', '#6d6a94']); lens(v, 0.12, () => S.stars(0.8, now));
      lens(v, 1, () => { flat(238, '#2a2c58'); S.above(236, 236, 0.8, now); oval(250, 252, 20 + 78 * u, 4 + 9 * u, '#5f8fc0'); oval(250, 251, 14 + 60 * u, 2 + 6 * u, '#9cc4e4'); person('hannah', 158, 250, { lean: 0.2, nod: 0.28, h1: [38, -60], h2: [32, -72] }); const x = 218, y = 184; limb([[x, y], [x + 12, y + 14], [x + 16, 250]], '#5f8fc0', 9); limb([[x + 1, y + 1], [x + 12, y + 15], [x + 15, 249]], '#b8dcf0', 3); for (let n = 0; n < 6; n++) { const q = (((RN[n] + now * 1.1) % 1) + 1) % 1; oval(x + 17 + (RN[n + 9] - 0.5) * 30 * q, 250 - Math.sin(Math.PI * q) * 13, 1.8, 1.8, '#d6ecf8'); } put(200, 190, 0.95, () => jar(0, 14, 1), 1.75); limb([[184, 184], [192, 186]], '#b07850', 6.4); });
    },
    /** 她许的愿：一个还没有的孩子，头发越长越长，一个人往帐幕那边走 */
    vow({ now, p }) {
      const v = cam(p, now), a = cl(p.grow), out = cl(p.grow - 1); wash(['#231d4a', '#5a4478', '#c98a80']); lens(v, 0.12, () => S.stars(0.7, now)); lens(v, 0.5, () => { ridge(214, 20, '#4a3a68', 0.011, 2); H.tabernacle(400, 210, 0.5, { now, lit: 1, open: 1, night: 1 }); });
      lens(v, 1, () => {
        flat(232, '#3f3260'); glow(236, 190, 130, 0.55, '255,226,170'); person('hannah', 96, 246, { sit: lerp(1, 0, 0), seat: 17, lean: 0.06, nod: 0.16 - out * 0.1, h1: out > 0.2 ? [32, -60] : [13, -66], h2: out > 0.2 ? [22, -52] : [11, -61] });
        const k = lerp(0.42, 0.78, a), x = lerp(222, 318, out), y = 246, L = lerp(4, 40, a); limb([[x - 5 * k, y - 92 * k], [x - 11 * k, y - (88 - L * 0.5) * k], [x - 12 * k + Math.sin(now * 1.6) * 2, y - (88 - L) * k]], '#2a1c1a', 13 * k); person('longhair', x, y, { k, step: out > 0.02 && out < 0.98 ? now * 5 : null, nod: -0.05 }); limb([[x - 7 * k, y - 90 * k], [x - 13 * k, y - (84 - L * 0.7) * k]], '#2a1c1a', 8 * k);
        // 没有用过的剃刀，搁在石头上
        fade(1 - out, () => { rock(160, 252, 0.8, '#6d5a86', '#564670'); limb([[148, 233], [160, 232]], '#8a5a34', 4); poly([[160, 229], [180, 228], [184, 232], [160, 235]], '#d3dbe6'); });
      });
    },
    get vowOut() { return this.vow; },
    /** 清早，一家人在帐幕前伏下去 */
    dawn({ s, now, p }) {
      const v = cam(p, now), b = ramp(s, 0.6, 2.4); H.court(v, now, { kind: 'dawn', sun: [60, 120, 17], fire: 0, lit: 0.3, chair: false });
      lens(v, 1, () => { const kneel = (w, x, k, d = 0) => person(w, x, 243, { k, sit: b, seat: 15, lean: 0.95 * b, nod: 0.3 * b, h1: [lerp(8, 42, b), lerp(-40, -8, b)], h2: [lerp(6, 36, b), lerp(-40, -8, b)] }); kneel('girl1', -58, 0.66); kneel('boya', -10, 0.76); kneel('peninnah', 40, 1); kneel('elkanah', 104, 1); kneel('hannah', 174, 1); });
    },
    /** 拉玛的家，夜里，上面来的光 */
    ramah({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [320, 44, 13], hills: ['#2c3160', '#232650'] }); lens(v, 0.8, () => { for (const [x, k] of [[-60, 0.8], [10, 0.7], [352, 0.85], [430, 0.7]]) house(x, 218, k, 0, '#5d5f86', '#4a4c72'); });
      lens(v, 1, () => { flat(220, '#33345a'); S.above(200, 220, p.light, now); house(200, 236, 1.5, 1, '#8a86a4', '#6d6a8c'); bush(92, 240, 0.9, '#3a4a5e'); bush(300, 242, 0.8, '#3a4a5e'); palm(330, 238, 0.9, now); jar(262, 240, 0.8); });
    },
    /** 屋里：哈拿抱着刚出生的孩子 */
    room({ now, p }) {
      const v = cam(p, now); wash(['#6d4a48', '#a87455']); lens(v, 0.8, () => { box(262, 62, 56, 60, '#fae0a8', 4); glow(290, 92, 130, 0.55); limb([[290, 62], [290, 122]], '#7a5038', 3); limb([[258, 122], [322, 122]], '#7a5038', 5); for (const x of [28, 62]) { limb([[x - 15, 104], [x + 15, 104]], '#6d4530', 3); jar(x, 103, 0.62); } for (let n = 0; n < 24; n++) box(-300 + RN[n] * 1000, 20 + RN[n + 30] * 170, 26, 3, 'rgba(60,34,30,.13)', 1); });
      lens(v, 1, () => { flat(218, '#7d5444'); poly([[70, 230], [306, 230], [334, 264], [40, 264]], '#4f6f94'); for (let n = 0; n < 6; n++) limb([[86 + n * 40, 232], [64 + n * 48, 262]], '#c5d6e4', 2); glow(180, 196, 120, 0.4); const r = Math.sin(now * 1.2) * 0.03; person('hannah', 164, 246, { sit: 1, seat: 12, legs: 'cross', lean: 0.08 + r, nod: 0.42, h1: [27, -42], h2: [14, -36] }); put(180, 206, 1.05, () => { oval(0, 0, 17, 8.6, '#f1e6cc', -0.3); limb([[-9, 4], [-2, -5]], '#d3c19a', 2); limb([[1, 4], [7, -7]], '#d3c19a', 2); oval(14, -7, 7, 7, '#b57c55'); oval(16, -10, 5.6, 3.8, '#2a1a18'); }, r * 2); limb([[160, 208], [190, 212]], '#b07850', 6.6); oval(191, 211, 4, 4, '#b07850'); oil(262, 236, 1, now); person('elkanah', 330, 240, { face: -1, nod: 0.2, lean: 0.06 }); });
    },
    /** 家门口：一家人出门，哈拿抱着孩子留下 */
    stay({ now, p }) {
      const v = cam(p, now), o = ramp(p.off, 0.35, 1), w = o > 0.02 && o < 0.98; sky('day', v, now, { sun: [320, 40, 17], hills: ['#a9a58c', '#94906f'] }); lens(v, 0.8, () => { for (const [x, k] of [[-120, 0.8], [-60, 0.9], [440, 0.6]]) house(x, 216, k); });
      lens(v, 1, () => { flat(220, '#c7a56c'); poly([[150, 236], [2000, 222], [2000, 244], [150, 262]], '#e2c893'); house(92, 236, 1.9); bush(6, 242, 0.9); jar(36, 242, 0.9);
        const st = w ? now * 5.4 : null, X = o * 170; donkey(330 + X, 244, 0.95, now, { load: 1, go: w ? 1 : 0 }); person('peninnah', 282 + X * 0.95, 244, { step: st === null ? null : st + 1, k: 0.97 }); person('boya', 254 + X * 0.9, 246, { k: 0.78, step: st === null ? null : st + 2 }); person('girl1', 302 + X * 0.95, 249, { k: 0.66, step: st === null ? null : st + 3 });
        const ex = lerp(202, 236, o) + X * 0.62; person('elkanah', ex, 244, { face: o > 0.02 ? 1 : -1, step: st, nod: o > 0.02 ? 0 : 0.2, h1: o > 0.02 ? undefined : [25, -60] }); person('hannah', 150, 245, { nod: lerp(0.34, 0.1, o), h1: [27, -58], h2: [10, -56] }); baby(150, 245, 1, now); limb([[158, 192], [174, 187]], '#b07850', 6); oval(175, 187, 4, 4, '#b07850'); });
    },
    /** 孩子长大：抓手指、站起来、走到门口又走回来 */
    grow({ s, now, p }) {
      const v = cam(p, now); wash(['#7d5648', '#b98560']); lens(v, 0.8, () => { for (const x of [40, 76]) { limb([[x - 15, 104], [x + 15, 104]], '#6d4530', 3); jar(x, 103, 0.62); } for (let n = 0; n < 24; n++) box(-300 + RN[n] * 1000, 20 + RN[n + 30] * 170, 26, 3, 'rgba(60,34,30,.13)', 1); });
      lens(v, 1, () => { box(300, 92, 74, 134, '#f8e2ac', 4); glow(337, 160, 150, 0.5); box(292, 86, 8, 142, '#7a5038'); box(374, 86, 8, 142, '#7a5038'); box(286, 80, 102, 10, '#7a5038', 2); flat(224, '#8a5c46'); poly([[300, 226], [374, 226], [350, 300], [220, 300]], 'rgba(255,232,180,.26)'); poly([[56, 232], [236, 232], [252, 266], [30, 266]], '#4f6f94'); for (let n = 0; n < 5; n++) limb([[70 + n * 38, 234], [52 + n * 44, 264]], '#c5d6e4', 2);
        const u = Math.max(0, s - 4.6), wk = u > 0 && u < 5, x = u < 2.6 ? lerp(172, 306, ramp(u, 0, 2.6)) : lerp(306, 178, ramp(u, 2.8, 5)), one = s < 2.2;
        person('hannah', 130, 246, { sit: 1, seat: 12, legs: 'cross', lean: 0.16, nod: 0.24, h1: one ? [34, -28] : [36, -34], h2: u > 2.4 ? [32, -40] : undefined });
        const tot = Math.sin(now * 7) * 0.09 * (wk ? 1 : 0.2); if (one) person('samuelboy', 176, 248, { k: 0.3, face: -1, sit: 1, seat: 8, legs: 'cross', h1: [26, -56 + Math.sin(now * 3) * 4] }); else person('samuelboy', x, 249, { k: lerp(0.32, 0.4, cl(u / 4)), face: u > 2.7 || u <= 0 ? -1 : 1, step: wk ? now * 7 : null, lean: tot, h1: [24, -70], h2: [20, -76] }); });
    },
    /** 断了奶：孩子自己捧着杯子喝，哈拿看着他 */
    weaned({ now, p }) {
      const v = cam(p, now); wash(['#7d5648', '#b98560']); lens(v, 0.8, () => { for (let n = 0; n < 24; n++) box(-300 + RN[n] * 1000, 20 + RN[n + 30] * 170, 26, 3, 'rgba(60,34,30,.13)', 1); });
      lens(v, 1, () => { box(230, 92, 84, 134, '#f8e2ac', 4); glow(272, 160, 170, 0.6); box(222, 86, 8, 142, '#7a5038'); box(314, 86, 8, 142, '#7a5038'); box(216, 80, 112, 10, '#7a5038', 2); flat(224, '#8a5c46'); poly([[230, 226], [314, 226], [330, 310], [140, 310]], 'rgba(255,232,180,.28)'); person('hannah', 150, 248, { sit: 1, seat: 16, nod: 0.2, h1: [18, -24], h2: [14, -22] }); box(126, 230, 44, 18, '#7a5038', 3); person('samuelboy', 262, 246, { k: 0.42, face: 1, nod: -0.12, h1: [15, -84], h2: [13, -80] }); put(270, 212, 0.85, () => { poly([[-7, -7], [6, -9], [5, 3], [-4, 4]], '#a8653c'); }, -0.3 + Math.sin(now * 0.8) * 0.08); });
    },
    /** 家门口的清早：三头公牛、面粉、酒，一个很小的孩子 */
    load({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [70, 120, 17], hills: ['#a07890', '#8a6078'] }); lens(v, 0.8, () => { for (const [x, k] of [[-60, 0.9], [460, 0.8]]) house(x, 216, k); });
      lens(v, 1, () => { flat(220, '#bd9464'); house(40, 236, 1.8, 0.4); ox(398, 238, 0.95, now, { c: '#a06c48', d: '#7f5236' }); ox(326, 240, 0.95, now + 1); ox(358, 254, 1, now + 2, { c: '#7a4a32', d: '#5d3625' });
        put(222, 246, 1, () => { poly([[-17, 0], [-19, -26], [-9, -36], [9, -36], [19, -26], [17, 0]], '#e6d6b0'); limb([[-10, -35], [10, -35]], '#8a6a44', 3); poly([[-12, -36], [0, -45], [12, -36]], '#d8c496'); }); put(262, 247, 1, () => { oval(0, -11, 19, 11, '#6d3f30'); limb([[14, -17], [25, -26]], '#6d3f30', 7); limb([[21, -26], [28, -22]], '#d9b070', 2.6); });
        person('hannah', 128, 246, { nod: 0.36, h1: [18, -37] }); person('samuelboy', 156, 247, { k: 0.42, nod: -0.3, h1: [-24, -84] }); });
    },
    /** 把孩子交给以利 */
    give({ now, p }) {
      const v = cam(p, now); H.court(v, now, { kind: 'noon', sun: [70, 44, 17], fire: 26, lit: 0.45 });
      lens(v, 1, () => { if (p.sing > 0.02) S.above(p.x, 214, 0.75 * p.sing, now); const kn = p.bow, x = p.x, n = p.near, bx = lerp(x + 28, 278, n), mv = n > 0.02 && n < 0.98;
        person('elkanah', 118, 243, { sit: kn, seat: 15, lean: 0.9 * kn, nod: 0.12, h1: kn > 0.1 ? [lerp(8, 42, kn), lerp(-40, -8, kn)] : undefined, h2: kn > 0.1 ? [lerp(6, 36, kn), lerp(-40, -8, kn)] : undefined });
        eli({ lean: 0.08 + 0.08 * n, nod: 0.12 + 0.16 * n, h1: n > 0.5 ? [34, -44] : undefined });
        const tell = p.tell; person('hannah', x, 243, { sit: kn, seat: 15, lean: 0.9 * kn, nod: p.sing > 0.3 ? -0.3 * p.sing : 0.12 + 0.2 * p.gaze, h1: kn > 0.05 ? [lerp(12, 42, kn), lerp(-50, -8, kn)] : p.sing > 0.05 ? [lerp(12, 27, p.sing), lerp(-46, -78, p.sing)] : p.hold > 0.5 ? [18, -37] : [lerp(18, 28, 1 - p.hold), lerp(-37, -44, 1 - p.hold)], h2: kn > 0.05 ? [lerp(6, 36, kn), lerp(-40, -8, kn)] : p.sing > 0.05 ? [lerp(8, 20, p.sing), lerp(-44, -84, p.sing)] : tell > 0.3 ? [26, -62] : undefined });
        const b = kn; person('samuelboy', bx, 244, { k: 0.42, face: n > 0.6 && p.sing > 0.3 ? -1 : 1, step: mv ? now * 6 : null, sit: b, seat: 15, lean: 0.9 * b, nod: -0.24 * p.gaze - 0.12 * (1 - b), h1: b > 0.1 ? [40, -8] : p.hold > 0.5 && n < 0.1 ? [-24, -84] : undefined, h2: b > 0.1 ? [34, -8] : undefined }); });
    },
    get giveLate() { return this.give; },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
