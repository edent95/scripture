// 《路加福音》第 7 章，「讲成故事」的写法：不敢请人进门的百夫长；拿因城门口两群人撞上，一个寡妇和一副木架；牢里的约翰问一句话；法利赛人的席上，一个谁也绕着走的女人用眼泪洗脚。
// 耶稣只画光；死去的年轻人只画白布盖着的木架。人物与布景在 bible-stage.js、gospel-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BETHANY, GOSPEL_FOLK, HILL, JORDAN, LIGHT, TOWN, gospelStage } from './gospel-stage.js';

const W1 = { skin: '#b07850', far: '#8f5c3c', hair: '#3a1f18', top: '#9a4f6a', cloth: '#9a4f6a', shade: '#763a50', sash: '#d9b060', edge: '#e8cf9a', gown: 1 };
const MORE = {
  slave: { ...FOLK.servant, top: '#d8c9a8', gown: 1 }, son: { ...FOLK.john, hair: '#2a1a18', top: '#e9dfc8', cloth: '#e9dfc8', shade: '#c6b996', sash: '#8a8494' },
  her: { ...W1, wrap: '#d3a0ae', band: '#763a50' }, herhair: { ...W1 }, host: { ...FOLK.pharisee, top: '#3f5a72', cloth: '#3f5a72', shade: '#2d4256', sash: '#e9c27a', edge: '#f4cf7d', wrap: '#fbf5e6', band: '#c9a04a' },
  lender: { ...FOLK.elder, top: '#6f4a7a', cloth: '#6f4a7a', shade: '#53365c', sash: '#f0b451', edge: '#f4cf7d', wrap: '#e6d8b4', band: '#53365c' },
  disc1: { ...FOLK.andrew, top: '#a8784a', cloth: '#a8784a', shade: '#835b36' }, disc2: { ...FOLK.philip, top: '#5f7f7a', cloth: '#5f7f7a', shade: '#48625e' },
  joanna: { ...FOLK.woman, top: '#c98a3c', cloth: '#c98a3c', shade: '#a06c2a', sash: '#f4e6c4', wrap: '#f0d9a0', band: '#a06c2a' },
};
const BEDSIDE = { cx: 160, cy: 170, z: 1.1, cx2: 214, wet: 0, well: 0, day: 0 };
const ROOF = { cx: 200, cy: 150, z: 1, near: 0, turn: 0, run: 0, dusk: 0 };
const MEET = { cx: 200, cy: 150, z: 1, fx: 460, jx: 90, stop: 0, turn: 0 };
const NAIN = { cx: 200, cy: 150, z: 1, bx: 420, jx: -40, part: 0, look: 0, touch: 0, stir: 0, up: 0, dusk: 0, kid: 0 };
const DIN = { cx: 200, cy: 150, z: 1, jx: 206, wx: -70, kneel: 0, hair: 0, weep: 0, oil: 0, host: 0, turn: 0, stare: 0, gone: 0 };
const JOHN = { cx: 200, cy: 150, z: 1, call: 0, wind: 0 };
const START = {
  night: BEDSIDE, door: { ...BEDSIDE, cx2: 150, z: 1.3, cx: 80 }, plead: { ...MEET, jx: 230, fx: 140 }, roof: ROOF, meet: MEET, order: { cx: 200, cy: 150, z: 1, go: 0 }, wonder: { ...MEET, fx: 262, jx: 170, stop: 1 }, well: { ...BEDSIDE, well: 1, day: 1, z: 1 }, roof2: { ...ROOF, near: 0.5, dusk: 1 },
  joy: { cx: 150, cy: 150, z: 1.1, jx: 90 }, nain: NAIN, before: { ...NAIN, dusk: 1, kid: 1, bx: 340, z: 1.2 }, empty: { cx: 200, cy: 150, z: 1.3, lamp: 0 }, nain2: { ...NAIN, bx: 236, jx: 40 },
  rise: { ...NAIN, bx: 236, jx: 122, part: 1, touch: 1, look: 1, z: 1.4 }, arms: { cx: 200, cy: 170, z: 1.4, near: 0 }, awe: { ...NAIN, bx: 236, jx: 122, part: 1, up: 1, touch: 1, look: 1 }, home: { cx: 200, cy: 150, z: 1, lamp: 1 },
  cell: { cx: 160, cy: 160, z: 1.2, ask: 0 }, river: JOHN, heal: { cx: 200, cy: 150, z: 1, n: 0, see: 0, tell: 0 }, back: { cx: 200, cy: 150, z: 1.1, x: 60 },
  reeds: { ...JOHN, cx: 300, z: 1.4, wind: 1 }, silk: { cx: 200, cy: 150, z: 1 }, ahead: { cx: 200, cy: 150, z: 1, x: 120 }, hear: { cx: 200, cy: 150, z: 1, back: 0 }, market: { cx: 200, cy: 160, z: 1.1, sad: 0 }, fast: { cx: 200, cy: 150, z: 1.2 }, eat: { cx: 200, cy: 150, z: 1.1 },
  arrive: { ...DIN, jx: 40 }, din: { ...DIN, z: 1.1 }, lane: { cx: 200, cy: 150, z: 1.1, x: 330 }, chest: { cx: 200, cy: 170, z: 1.3, open: 0 }, sill: { cx: 200, cy: 150, z: 1.2, x: 60 }, enter: { ...DIN, wx: 20 }, tears: { cx: 200, cy: 150, z: 1, track: 0 }, wipe: { ...DIN, wx: 128, weep: 1, z: 1.5 },
  debt: { cx: 200, cy: 160, z: 1.1, show: 0, mark: 0 }, book: { cx: 200, cy: 150, z: 1.1, mark: 0 }, free: { cx: 200, cy: 150, z: 1.1, off: 0 },
  say: { ...DIN, wx: 128, kneel: 1, hair: 1, weep: 0.5, turn: 0, z: 1.2 }, basin: { cx: 200, cy: 160, z: 1.2 }, kiss: { ...DIN, wx: 128, kneel: 1, hair: 1, weep: 0.4, turn: 1, z: 1.6 }, leave: { ...DIN, wx: 128, kneel: 0.3, hair: 1, turn: 1, gone: 1 }, jar: { ...DIN, wx: -200, gone: 1, turn: 0, z: 1.6, cx: 160 },
  women: { cx: 200, cy: 150, z: 1.1, x: 150 },
};
export const BEATS = chain(START, [
  ['家里的灯已经好几夜没有灭了', 'night', 7, { cx: 216, cy: 146, z: 0.95 }],
  ['百夫长拧了一块湿布', 'night', 7, { cx: 246, cy: 190, z: 2.0, wet: 1 }],
  ['走到门口，又停住了', 'door', 7, { cx: 40, cy: 158, z: 1.4, cx2: 34 }],
  ['长老们求得很恳切', 'plead', 8, { cx: 196, cy: 154, z: 1.2 }],
  ['远远看见一群人朝这边走来', 'roof', 8, { cx: 214, cy: 142, z: 1.05, near: 1 }],
  ['主啊，不要麻烦了', 'meet', 7, { cx: 210, cy: 150, z: 1.1, fx: 250, jx: 150, stop: 1 }],
  ['他是当兵的，懂得一句话有多重', 'order', 8, { cx: 200, cy: 148, z: 1.0, go: 1 }],
  ['耶稣站住了。他对这个人很惊奇', 'wonder', 8, { cx: 130, cy: 150, z: 1.15, turn: 1 }],
  ['那个奴仆坐在床边，正端着碗喝水', 'well', 8, { cx: 226, cy: 170, z: 1.4 }],
  ['始终没有见上一面', 'roof2', 7, { cx: 190, cy: 140, z: 0.95, near: 0.12 }],
  ['耶稣到一座叫拿因的城去', 'joy', 7, { cx: 210, cy: 146, z: 1.0, jx: 236 }],
  ['这群人没有说话', 'nain', 7, { cx: 276, cy: 150, z: 1.15, bx: 330 }],
  ['木架旁边走着他的母亲', 'nain', 7, { cx: 178, cy: 164, z: 1.9, bx: 268 }],
  ['这条路，她走过一次', 'before', 8, { cx: 230, cy: 152, z: 1.1, bx: 250 }],
  ['她的家里就没有人了', 'empty', 8, { cx: 196, cy: 160, z: 1.05 }],
  ['两群人在城门口碰上了', 'nain2', 7, { cx: 170, cy: 144, z: 0.84, part: 1, jx: 58 }],
  ['耶稣没有让开', 'nain2', 6, { cx: 118, cy: 158, z: 1.5, jx: 74 }],
  ['耶稣走上前，碰了碰木架', 'nain2', 7, { look: 1, cx: 190, cy: 168, z: 1.5, touch: 1, jx: 122 }],
  ['抬架子的人差点松了手', 'rise', 7, { stir: 1, cx: 224, cy: 156, z: 1.5, up: 1 }],
  ['她摸他的脸，又摸他的手', 'arms', 8, { cx: 208, cy: 168, z: 1.9, near: 1 }],
  ['所有的人都又敬又怕', 'awe', 7, { cx: 200, cy: 146, z: 0.88 }],
  ['天黑了，人们各自回家', 'home', 8, { cx: 200, cy: 164, z: 1.3 }],
  ['传进了一间牢房', 'cell', 7, { cx: 150, cy: 158, z: 1.25 }],
  ['从前他站在河里', 'river', 7, { cx: 200, cy: 146, z: 1.0, call: 1 }],
  ['让他们替他去问一句', 'cell', 7, { cx: 178, cy: 168, z: 1.6, ask: 1 }],
  ['耶稣身边围满了病人', 'heal', 8, { cx: 200, cy: 148, z: 1.0, n: 1 }],
  ['一个瞎子睁开眼', 'heal', 7, { cx: 196, cy: 170, z: 1.8, see: 1 }],
  ['你们去把看见的、听见的告诉约翰', 'heal', 7, { cx: 230, cy: 156, z: 1.3, see: 0.3, tell: 1 }],
  ['两个人往回走，一路上掰着手指头数', 'back', 8, { cx: 220, cy: 156, z: 1.35, x: 226 }],
  ['看被风吹动的芦苇吗', 'reeds', 8, { cx: 330, cy: 166, z: 1.7 }],
  ['看穿细软衣服的人吗', 'silk', 7, { cx: 246, cy: 156, z: 1.25 }],
  ['看先知吗', 'ahead', 8, { cx: 200, cy: 146, z: 1.0, x: 272 }],
  ['百姓和税吏听了都服气', 'hear', 8, { cx: 170, cy: 150, z: 1.15, back: 1 }],
  ['好像坐在街市上的小孩子', 'market', 8, { cx: 200, cy: 180, z: 1.5, sad: 1 }],
  ['约翰不吃饼也不喝酒', 'fast', 6, { cx: 210, cy: 160, z: 1.25 }],
  ['耶稣又吃又喝', 'eat', 7, { cx: 190, cy: 156, z: 1.1 }],
  ['耶稣进了门。主人没有叫人端水来', 'arrive', 8, { cx: 160, cy: 150, z: 1.05, jx: 206 }],
  ['客人们侧着身子靠在矮榻上吃饭', 'din', 7, { cx: 262, cy: 172, z: 1.4 }],
  ['街上的人看见她，都绕着走', 'lane', 7, { cx: 200, cy: 152, z: 1.15, x: 196 }],
  ['从箱底拿出一个玉瓶', 'chest', 7, { cx: 214, cy: 192, z: 2.0, open: 1 }],
  ['走到那家门口，她站了一会儿', 'sill', 7, { cx: 200, cy: 152, z: 1.3, x: 158 }],
  ['她进去了。说话的声音', 'enter', 8, { cx: 180, cy: 150, z: 1.1, wx: 128, stare: 1 }],
  ['泪水落在他的脚上', 'tears', 8, { cx: 200, cy: 160, z: 1.2, track: 1 }],
  ['她跪下来，解开头发', 'wipe', 8, { cx: 172, cy: 190, z: 1.9, kneel: 1, hair: 1 }],
  ['整间屋子都是香的', 'wipe', 7, { cx: 200, cy: 158, z: 1.1, oil: 1, stare: 1 }],
  ['西门手里拿着饼，忘了吃', 'wipe', 7, { cx: 340, cy: 170, z: 2.0, host: 1 }],
  ['西门吃了一惊', 'wipe', 6, { cx: 278, cy: 168, z: 1.45, host: 0.4 }],
  ['有两个人欠了一个债主的钱', 'debt', 7, { cx: 200, cy: 152, z: 1.05 }],
  ['债主把两笔账都划掉了', 'book', 7, { cx: 200, cy: 150, z: 1.3, mark: 1 }],
  ['耶稣转向那女人，话却是对西门说的', 'say', 7, { host: 0.3, cx: 200, cy: 164, z: 1.35, turn: 1 }],
  ['门边的水盆是干的', 'basin', 6, { cx: 196, cy: 178, z: 1.7 }],
  ['她却从我进来起，不停地亲我的脚', 'kiss', 7, { cx: 166, cy: 196, z: 2.3 }],
  ['同席的人你看我，我看你', 'kiss', 6, { host: 0.6, cx: 290, cy: 166, z: 1.6, stare: 1 }],
  ['她站起来，从那扇门走了出去', 'leave', 8, { cx: 130, cy: 148, z: 1.05, wx: 10, kneel: 0 }],
  ['空玉瓶立在席边', 'jar', 7, { cx: 226, cy: 184, z: 1.5, host: 0.8 }],
  ['天亮以后，耶稣又上路了', 'women', 9, { cx: 200, cy: 146, z: 1.0, x: 270 }],
]);

const sets = (K) => {
  const S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { A } = X, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, sky, flat, oil } = S, { g } = K, tone = A.tone;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const lit = { rim: 0.5, rimC: LIGHT.rim }, br = (now, n) => Math.sin(now * 1.5 + n) * 0.7, fr = (x) => ((x % 1) + 1) % 1;
  const abed = (who, x, y, lie, now, o = {}) => person(who, x, y, { sit: 1, seat: 8, lean: lerp(0.06, -1.36, lie), nod: lerp(0.05, -0.3, lie), breath: Math.sin(now * 2.2) * 0.6, h1: [lerp(20, 8, lie), -16], h2: [lerp(14, 2, lie), -14], ...o });
  const flask = (x, y, k = 1, rot = 0) => put(x, y, k, () => { g.beginPath(); g.moveTo(-3.4, -24); g.lineTo(3.4, -24); g.lineTo(3.4, -18); g.bezierCurveTo(13, -14, 11, -2, 6, 0); g.lineTo(-6, 0); g.bezierCurveTo(-11, -2, -13, -14, -3.4, -18); g.closePath(); g.fillStyle = '#f6efe2'; g.fill(); limb([[-7, -9], [-2, -6], [6, -10]], '#dccbb8', 1.6); limb([[-5, -24.6], [5, -24.6]], '#d9a95c', 2.6); }, rot);

  const bedside = ({ now, p }) => {
    const v = cam(p, now), t = p.day > 0.5 ? 'day' : 'night'; X.bethany(v, now, { time: t, lit: p.day > 0.5 ? 0 : 1, open: 1 });
    lens(v, 1, () => { const F = BETHANY.floor; box(180, 60, 0, 0, '#000');
      X.couch(280, F, 116, t, '#8f4a48');
      if (p.well < 0.5) { abed('slave', 286, F - 23, 1, now); poly([[280, F - 24], [282, F - 42], [298, F - 50], [314, F - 42], [328, F - 30], [330, F - 18], [280, F - 18]], '#6f7a8a'); if (p.cx2 > 180) { const w = p.wet; poly([[230, F - 48], [250, F - 51], [252, F - 45], [231, F - 41]], w > 0.6 ? '#dfeaf0' : 'rgba(0,0,0,0)'); person('centurion', 204, F + 2, { sit: 0.55, seat: 32, lean: 0.36, nod: 0.24, h1: [lerp(24, 40, w), lerp(-30, -46, w)], h2: [lerp(20, 34, w), lerp(-26, -42, w)], breath: br(now, 1) }); X.basin(188, F + 14, 0.7, now); } else person('centurion', p.cx2, F + 2, { face: -1, step: gait('cd', p.cx2), nod: 0.2, breath: br(now, 1) }); }
      else { person('slave', 274, F, { sit: 1, seat: 26, h1: [17, -62], h2: [15, -58], nod: -0.12, breath: br(now, 2) }); poly([[284, F - 70], [300, F - 72], [296, F - 62], [288, F - 62]], '#b8743f'); person('centurion', 212, F + 2, { nod: 0.16, h1: [22, -60], breath: br(now, 1) }); [['man', 20], ['man2', 62]].forEach(([w, x], n) => person(w, x, F + 4 + n * 4, { h1: [16, -66], breath: br(now, n + 3) })); }
    });
  };
  /** 路上：光带着人从左边来，朋友从右边跑来 */
  const meet = ({ now, p }) => {
    const v = cam(p, now); X.road(v, now, { time: 'day', city: 1 }); lens(v, 0.86, () => A.crowd(-330, p.jx - 90, 240, 12, now, { k: 1.6, face: 1, seed: 14, spread: 6 }));
    lens(v, 1, () => { const F = 256, tu = p.turn; [['peter', -52], ['john', -84], ['woman2', -116], ['james', -150]].forEach(([w, o], n) => { const x = p.jx + o; person(w, x, F + (n % 2) * 7 - 3, { step: gait('mt' + n, x), h1: tu > 0.4 && n === 1 ? [16, -64] : null, breath: br(now, n), ...(tu > 0.4 ? lit : {}) }); }); X.jesus(p.jx, F, now, { lean: tu > 0.03 ? -0.22 * tu : 0 }); [['man', 0], ['man2', 36]].forEach(([w, o], n) => { const x = p.fx + o; person(w, x, F + n * 6, { face: -1, step: gait('fr' + n, x), h1: p.stop > 0.4 ? [28, -66 + Math.sin(now * 2 + n) * 3] : null, lean: 0.08, breath: br(now, n + 4) }); }); });
  };
  /** 百夫长的屋顶，看得见来的路 */
  const roof = ({ now, p }) => {
    const v = cam(p, now), t = p.dusk > 0.5 ? 'dusk' : 'day'; sky(t, v, now, { sun: t === 'day' ? [60, 14, 15] : [70, 140, 19], hills: [tone('#a5a08c', t), tone('#94936a', t)], y: 172 });
    lens(v, 0.5, () => { flat(184, tone('#b9b374', t)); poly([[60, 186], [74, 186], [150, 216], [230, 250], [330, 330], [210, 330], [150, 256], [100, 220]], tone('#dcc294', t)); for (const [x, y, k] of [[-120, 212, 0.6], [0, 204, 0.5], [230, 208, 0.6], [340, 214, 0.7], [470, 210, 0.6]]) X.olive(x, y, k, now, t); const q = p.near, x = lerp(80, 146, q), y = lerp(194, 232, q), k = lerp(0.6, 1.25, q); A.crowd(x - 40 * k, x - 8 * k, y - 1, 8, now, { k, face: t === 'day' ? 1 : -1, seed: 3, spread: 3, time: t }); X.jesus(x + 4, y, now, { h: 27 * k }); });
    lens(v, 1, () => { box(-1600, 236, 3600, 900, tone('#c8aa80', t)); limb([[-1600, 236], [1900, 236]], tone('#e3cba0', t), 3); for (let n = 0; n < 40; n++) oval(-600 + n * 46, 250 + RN[n] * 30, 12, 2, tone('#b8996e', t)); box(-1600, 226, 1640, 12, tone('#a0958e', t), 2); S.jar(372, 246, 1.1, tone('#b8683c', t)); const tu = p.turn; person('centurion', 230, 244, { face: tu > 0.5 ? 1 : -1, nod: tu > 0.5 ? 0 : 0.05, h1: tu > 0.5 ? [30, -66 + Math.sin(now * 6) * 3] : [17, -76 * (1 - p.dusk) - 44 * p.dusk], h2: tu > 0.5 ? [24, -58] : null, breath: br(now, 1) }); if (p.dusk < 0.5) { const u = p.run; [['man', 292], ['man2', 326]].forEach(([w, a], n) => { const x = a + 90 * ramp(u, 0.45, 1); person(w, x, 246 + n * 5, { face: u > 0.45 ? 1 : -1, step: gait('rr' + n, x), lean: u > 0.45 ? 0.2 : 0, breath: br(now, n) }); }); } });
  };
  /** 当兵的：一句话，一个去，一个来 */
  const order = ({ s, now, p }) => {
    const v = cam(p, now); sky('day', v, now, { hills: ['#a89a8c', '#96826e'], sun: [330, 14, 14] }); lens(v, 0.7, () => { flat(206, '#cdb283'); box(-1500, 120, 3400, 90, '#cbb491'); for (let n = -20; n < 34; n++) box(n * 46, 110, 26, 12, '#cbb491'); for (const x of [40, 330]) { box(x, 84, 70, 126, '#bfa67f'); for (let n = 0; n < 3; n++) box(x + n * 26, 74, 17, 12, '#bfa67f'); } g.beginPath(); g.moveTo(176, 210); g.lineTo(176, 156); g.arc(204, 156, 28, Math.PI, 0); g.lineTo(232, 210); g.closePath(); g.fillStyle = '#5a463c'; g.fill(); });
    lens(v, 1, () => { flat(230, '#d3b98c'); for (const x of [-52, -14, 24, 62, 100, 300, 338, 376, 414, 452]) person('roman', x, 238, { k: 0.8, face: x < 200 ? 1 : -1, breath: br(now, x) }); const a = ramp(s, 1, 4.6), b = ramp(s, 3.4, 6.6), x1 = lerp(262, 452, a), x2 = lerp(-60, 138, b); S.banner(360, 236, 90, '#a83f3a', now, 0.8); person('roman', x1, 252, { step: gait('o1', x1) }); person('roman', x2, 256, { step: gait('o2', x2) }); person('centurion', 200, 250, { face: s < 3.2 ? 1 : -1, h1: s < 3.2 ? [34, -76] : [26, -70 + Math.sin(now * 4) * 4], breath: br(now, 1) }); });
  };

  /** 拿因的城门。门洞在 x 290–372；送葬的队从门里往左走 */
  const nainBack = (v, now, t) => { X.road(v, now, { time: t, city: 0 }); lens(v, 1, () => { const c = tone('#cbb08a', t), d = tone('#a98e6a', t); box(286, 96, 1500, 140, c); for (let n = 0; n < 24; n++) box(290 + n * 42, 84, 25, 13, c); box(268, 58, 30, 178, c); box(366, 58, 34, 178, c); box(290, 58, 8, 178, d); box(392, 58, 8, 178, d); for (const x of [268, 366]) for (let n = 0; n < 2; n++) box(x - 2 + n * 20, 47, 14, 13, c); g.beginPath(); g.moveTo(298, 236); g.lineTo(298, 142); g.quadraticCurveTo(332, 108, 366, 142); g.lineTo(366, 236); g.closePath(); g.fillStyle = tone('#5a463c', t); g.fill(); for (let n = 0; n < 22; n++) box(410 + RN[n] * 420, 108 + RN[n + 30] * 112, 24, 3, d, 1); for (const [x, y] of [[272, 90], [276, 150], [272, 200], [372, 86], [376, 170]]) box(x, y, 16, 3, d, 1); }); };
  /** 木架：四个抬的人（两前两后），白布盖着；up 坐起来 */
  const bier = (x, F, now, { up = 0, stir = 0, step = null, startle = 0, who = 'son', t = 'day' } = {}) => {
    const y = F - 52, hold = { h1: [8, -48], h2: [4, -48] }; person('bearer2', x - 46, F - 5, { face: -1, step, lean: -0.2 * startle, ...hold }); person('bearer3', x + 66, F - 5, { face: -1, step, lean: 0.24 * startle, ...hold }); limb([[x - 72, y + 1], [x + 88, y + 1]], tone('#5f4230', t), 4);
    box(x - 44, y - 5, 104, 6, tone('#8a6442', t), 2);
    if (up < 0.04) { const w = Math.sin(now * 2.2) * 1.6, q = stir * Math.max(0, Math.sin(now * 3.4)) * 5; poly([[x - 42, y - 4], [x - 40, y - 15], [x - 30, y - 19 - q], [x - 18, y - 15], [x + 6, y - 17 - q * 0.6], [x + 34, y - 13], [x + 48, y - 18], [x + 54, y - 5], [x + 50, y + 13 + w], [x + 22, y + 9 - w], [x - 8, y + 14 + w], [x - 36, y + 10 - w]], tone('#f6f0e2', t)); for (const u of [-24, 2, 30]) limb([[x + u, y - 9], [x + u + 3, y + 7 + w]], tone('#d9cfb8', t), 1.6); }
    else { put(x + 4, y - 4, 1, () => abed(who, 0, 0, lerp(1, 0, up), now, { k: 0.9, ...lit, h1: [lerp(8, 24, up), lerp(-16, -40, up)] })); const w = Math.sin(now * 2) * 1.4; poly([[x - 2, y - 2], [x + 2, y - 20], [x + 16, y - 25], [x + 30, y - 16], [x + 52, y - 7], [x + 56, y + 14 + w], [x + 30, y + 9], [x + 6, y + 14 - w]], '#f6f0e2'); limb([[x + 16, y - 20], [x + 18, y + 6]], '#d9cfb8', 1.6); }
    person('bearer1', x - 62, F + 8, { face: -1, step, lean: -0.22 * startle, nod: startle ? 0 : 0.12, ...hold }); person('bearer4', x + 82, F + 8, { face: -1, step, lean: 0.2 * startle, nod: startle ? 0 : 0.12, ...hold });
  };
  const nain = ({ now, p }) => {
    const v = cam(p, now), t = p.dusk > 0.5 ? 'dusk' : 'day'; nainBack(v, now, t);
    lens(v, 1, () => {
      const F = 250, x = p.bx, st = gait('bier' + t, x), P = p.part;
      // 后面陪着的人
      [['woman', 128, 0], ['elder', 156, 5], ['woman2', 186, -1], ['man2', 214, 6], ['man', 244, 0]].forEach(([w, o, d], n) => { const u = x + o; if (u < 470) person(w, u, F + d - 6, { face: -1, step: st, nod: p.up > 0.5 ? -0.06 : 0.32, h1: p.up > 0.5 ? [18, -88] : null, h2: p.up > 0.5 ? [8, -86] : null, breath: br(now, n) }); });
      // 跟着光来的人：让到两边
      if (!p.kid) { [['peter', -44, -8], ['john', -74, 10], ['woman2', -104, -8], ['andrew', -132, 12], ['hired', -162, -6]].forEach(([w, o, d], n) => { const u = Math.min(p.jx, 90) + o; person(w, u - 14 * P, F + d * (0.5 + P * 0.5), { step: gait('ja' + n, u), nod: 0.14 * P * (p.up > 0.5 ? 0 : 1), h1: p.up > 0.5 && n % 2 ? [16, -90] : null, breath: br(now, n + 5) }); }); X.jesus(p.jx, F + 1, now, { lean: 0.12 * p.touch, to: [x - 40, F - 56], grip: p.touch }); }
      bier(x, F, now, { up: p.up, stir: p.stir, step: st, startle: p.up, t });
      const q = p.touch, side = ramp(q, 0.1, 0.9), mx = lerp(x - 114, x + 30, side), up = p.up > 0.3; // 母亲：先走在木架前头，光碰到木架时退到旁边
      person('mourner', mx, F + lerp(10, 17, side), { face: side > 0.6 || (p.look > 0.4 && side > 0.02) ? (side > 0.96 ? -1 : 1) : -1, step: gait('mm' + t + p.kid, mx) ?? st, nod: up ? -0.2 : lerp(0.5, -0.08, Math.max(p.look, side * 0.7)), lean: lerp(0.16, 0, Math.max(p.look, side)), h1: up ? [24, -78] : p.kid ? null : [lerp(15, 13, p.look), lerp(-66, -54, p.look)], h2: up ? [18, -70] : [12, -56], breath: Math.sin(now * 2.6), ...(p.look > 0.3 || side > 0.5 ? lit : {}) }); if (p.kid) person('child', mx - 26, F + 12, { k: 0.62, face: -1, step: st, nod: 0.3, h1: [-10, -52] });
    });
  };
  /** 寡妇的家：两个碗，一盏灯 */
  const widowRoom = (full) => ({ now, p }) => {
    const v = cam(p, now); X.bethany(v, now, { time: full ? 'night' : 'dusk', lit: p.lamp, open: full ? 0 : 1 });
    lens(v, 1, () => { const F = BETHANY.floor, t = full ? 'day' : 'dusk'; if (full) { person('mourner', 138, F + 2, { sit: 1, seat: 13, nod: 0.02, h1: [30, -36], breath: br(now, 1), ...lit }); person('son', 262, F + 2, { sit: 1, seat: 13, face: -1, h1: [24, lerp(-26, -46, 0.5 + 0.5 * Math.sin(now * 1.2))], breath: br(now, 2), ...lit }); } A.table(200, F + 8, 92, t); for (const x of [176, 224]) { poly([[x - 9, F - 20], [x + 9, F - 20], [x + 6, F - 14], [x - 6, F - 14]], tone('#b8743f', t)); oval(x, F - 20, 9, 2, full ? '#efe2c2' : tone('#6b4530', t)); } if (full) { A.loaf(200, F - 14, 0.8); glow(200, F - 40, 90, 0.35); } else { for (const x of [138, 262]) { box(x - 15, F - 10, 30, 6, tone('#7d5a3e', t), 2); for (const u of [-11, 8]) box(x + u, F - 5, 4, 9, tone('#5f4230', t)); } } });
  };

  const jordan = ({ now, p }) => { const v = cam(p, now); X.jordan(v, now, { crowd: 26, wade: () => { const c = p.call; person('baptist', 200, JORDAN.bed, { face: 1, h1: c > 0.05 ? [lerp(8, 28, c), lerp(-40, -96 + Math.sin(now * 3) * 4, c)] : [12, -56], h2: c > 0.05 ? [14, -56] : null, nod: -0.1 * c, breath: br(now, 1) }); } });
    if (p.wind > 0.02) lens(v, 1, () => { for (let n = 0; n < 30; n++) { const x = 290 + n * 5.4, sw = 16 + 12 * Math.sin(now * 1.7 + n * 0.35), h = 52 + RN[n] * 36, y = 262 + (n % 4) * 5; limb([[x, y], [x + sw * 0.35, y - h * 0.55], [x + sw, y - h]], n % 2 ? '#7f9a50' : '#5f7f48', 2.8); if (n % 3 === 0) oval(x + sw + 2, y - h - 5, 3, 8, '#8a5f3f', 0.35); } for (let n = 0; n < 5; n++) { const u = fr(now * 0.25 + n / 5), x = 180 + u * 280; limb([[x, 150 + n * 14], [x + 26, 147 + n * 14]], `rgba(255,255,255,${0.45 * Math.sin(Math.PI * u)})`, 1.6); } }); };

  // ── 法利赛人西门家的席 ──
  const FD = 244;
  const hall = (v, now) => {
    wash(['#4a3a56', '#6d5262', '#8f6a62'], -100, 220);
    lens(v, 1, () => {
      box(-1600, -200, 3600, 420, '#a5786a'); for (let n = -12; n < 20; n++) { box(n * 94, -10, 88, 6, '#c4977c', 1); } box(-1600, 150, 3600, 70, '#7f4f56'); limb([[-1600, 150], [1900, 150]], '#e0b878', 3); for (let n = -22; n < 32; n++) poly([[n * 56, 160], [n * 56 + 14, 172], [n * 56, 184], [n * 56 - 14, 172]], n % 2 ? '#93606a' : '#6d4350');
      // 大门开着，外面天快黑了
      box(-8, 74, 84, 160, '#5f3f3a', 2); g.save(); g.beginPath(); g.rect(2, 84, 64, 150); g.clip(); box(2, 84, 64, 150, '#5a4a7a'); box(2, 140, 64, 60, '#d9835f'); glow(34, 176, 60, 0.6, '255,200,120'); box(2, 190, 64, 50, '#7a5a5a'); A.block(4, 194, 34, 40, { time: 'dusk', seed: 2 }); g.restore();
      for (const x of [118, 410]) { limb([[x, -60], [x, 66]], '#3a2a30', 1.6); oil(x, 74, 1.1, now, 1); } box(176, 62, 70, 74, '#5f3f3a', 2); box(182, 68, 58, 62, '#4a4270'); for (const f of [-1, 1]) poly([[211 + f * 38, 62], [211 + f * 14, 62], [211 + f * 24, 132], [211 + f * 40, 134]], '#a83f4a'); A.pillar(150, 236, 260, 18, '#d8c0a4'); A.pillar(452, 236, 260, 18, '#d8c0a4');
      box(-1600, 234, 3600, 900, '#8c5f52'); limb([[-1600, 234], [1900, 234]], '#c4977c', 2.6); for (let n = -14; n < 22; n++) limb([[n * 80, 236], [(n * 80 - 200) * 1.8 + 200, 340]], 'rgba(50,20,30,.18)', 1.5); poly([[162, 238], [412, 238], [440, 268], [134, 268]], '#74384a'); for (const y of [242, 264]) limb([[160 - (y - 242), y], [414 + (y - 242), y]], '#e0b878', 1.8);
      // 门边的水盆，干的
      put(98, 246, 0.9, () => { poly([[-26, -13], [26, -13], [17, 0], [-17, 0]], '#b8743f'); oval(0, -13, 26, 6, '#8a4f2a'); oval(0, -11.6, 21, 3.6, '#6b3a22'); });
    });
  };
  const dinner = ({ now, p }) => {
    const v = cam(p, now); hall(v, now);
    lens(v, 1, () => {
      const F = FD, sat = p.jx > 200 ? 1 : ramp(p.jx, 150, 206), eat = (n) => 0.5 + 0.5 * Math.sin(now * 1.1 + n * 2), st = p.stare;
      // 桌子后面的客人
      [['scribe', 264], ['elder', 306]].forEach(([w, x], n) => person(w, x, F - 14, { k: 0.88, face: st > 0.4 ? -1 : n ? -1 : 1, sit: 1, seat: 14, nod: 0.02, lean: n && st > 0.4 ? 0.2 : 0.05, h1: [22, st > 0.4 ? -24 : lerp(-24, -48, eat(n))], breath: br(now, n) }));
      poly([[232, F - 24], [354, F - 24], [364, F - 12], [222, F - 12]], '#a5764a'); poly([[250, F - 24], [336, F - 24], [342, F - 12], [244, F - 12]], '#efe4cc'); box(222, F - 12, 142, 5, '#7d5436', 1); for (const x of [230, 350]) box(x, F - 8, 7, 14, '#5f4230'); A.loaf(276, F - 15, 0.8); A.loaf(318, F - 15, 0.7); X.cup(298, F - 15, 0.8); oval(340, F - 18, 9, 2.6, '#b8743f'); oval(256, F - 18, 9, 2.6, '#b8743f'); oval(256, F - 19, 6, 1.6, '#6f7f4a');
      // 主人西门，在桌子那一头
      const H = p.host; X.couch(386, F + 4, 70, 'day', '#4f6a7a'); person('host', 384, F + 2, { face: -1, sit: 1, seat: 26, lean: 0.1 - 0.12 * p.turn, nod: 0.12 * H * p.turn, h1: H > 0.05 && p.turn < 0.5 ? [20, -58] : p.turn > 0.5 ? [20, -30] : [22, lerp(-34, -58, eat(4))], h2: [14, -30], breath: br(now, 5) }); if (p.turn < 0.5) A.loaf(384 - 23, F + 2 - (H > 0.05 ? 57 : lerp(33, 57, eat(4))), 0.55);
      // 光：靠在席上，脚伸在后面（左边）
      if (!(p.gone > 0.5 && p.wx < -150 && false)) { if (sat > 0.5) { box(p.jx - 20, F - 6, 52, 9, '#c98a4a', 4); box(p.jx + 14, F - 14, 18, 11, '#e0b878', 4); } X.jesus(p.jx + 4 * sat, F - 3 * sat, now, { h: lerp(LIGHT.stand, LIGHT.sit, sat), lean: 0.2 * sat - 0.42 * p.turn, bright: 1.05 }); if (sat > 0.6) { g.save(); g.translate(p.jx - 20, F - 3); g.scale(1.9, 0.7); glow(0, 0, 17, 1, '255,232,170'); glow(0, 0, 11, 1, '255,250,230'); g.restore(); } }
      // 那个女人
      const x = p.wx, k = p.kneel, who = p.hair > 0.4 ? 'herhair' : 'her', sway = Math.sin(now * 2.2) * 3 * k;
      if (x > -160) {
        const wk = gait('her' + p.gone, x), away = p.gone > 0.5 && k < 0.1;
        if (k < 0.97) person(who, x, F + 6, { face: away ? -1 : 1, step: wk, sit: k, seat: lerp(47, 15, k), legs: k > 0.5 ? 'cross' : 'front', lean: lerp(0.06 + 0.12 * p.weep, 0.86, k), nod: lerp(0.1 + 0.34 * p.weep, 0.3, k), h1: away ? null : [lerp(16, 44, k), lerp(-56, -10, k)], h2: away ? null : [lerp(12, 38, k), lerp(-52, -8, k)], breath: Math.sin(now * 2.8) * (0.5 + p.weep), ...lit });
        else person(who, x, F + 6, { sit: 1, seat: 15, legs: 'cross', lean: 0.86, nod: 0.3, h1: [46 + sway, -9], h2: [38 + sway, -7], breath: Math.sin(now * 2.6) * 1.2, ...lit });
        if (p.hair > 0.4 && k > 0.6) { const hx = x + 33, hy = F - 42; for (const [a, b, w] of [[-7, 4, 8], [0, 9, 7], [6, 15, 6]]) limb([[hx + a, hy - 6], [hx + a + b * 0.4, hy + 18], [hx + b + sway, hy + 41]], w > 7 ? '#2c1712' : '#3a1f18', w); }
        if (p.hair > 0.4 && k < 0.4) limb([[x + (away ? 6 : -6), F - 86], [x + (away ? 11 : -11), F - 58]], '#3a1f18', 11);
        const setDown = k > 0.5 || p.gone > 0.5; if (!setDown) flask(x + 18, F - 46, 0.95); if (p.weep > 0.05 && k < 0.5) for (let n = 0; n < 4; n++) { const u = fr(now * 0.55 + n / 4); oval(x + 17 + n * 1.5, F - 86 + u * 82, 1.5, 2.4, `rgba(214,238,250,${0.95 * p.weep * Math.sin(Math.PI * Math.min(1, u + 0.1))})`); } if (p.weep > 0.05 && k > 0.5) for (let n = 0; n < 3; n++) { const u = fr(now * 0.6 + n / 3); oval(x + 46 + n * 2, F - 36 + u * 32, 1.4, 2.2, `rgba(224,242,252,${p.weep * Math.sin(Math.PI * u)})`); }
      }
      if (k > 0.5 || p.gone > 0.5) flask(150, F + 20, 1);
      if (p.oil > 0.05) for (let n = 0; n < 14; n++) { const u = fr(now * 0.09 + n / 14), y = F - 20 - u * 150, a = 0.42 * p.oil * Math.sin(Math.PI * u), x0 = 180 + (RN[n] - 0.4) * 260 * u; limb([[x0, y], [x0 + 8 * Math.sin(now + n), y - 12], [x0 + 4, y - 26]], `rgba(255,226,170,${a})`, 3); }
    });
  };
  /** 泪水落在光上，在尘土里冲出印子 */
  const tears = ({ s, now, p }) => {
    const v = cam(p, now); wash(['#4a2a3a', '#74384a', '#8c5f52'], -60, 230);
    lens(v, 1, () => {
      box(-1600, 200, 3600, 900, '#6d3546'); limb([[-1600, 206], [1900, 206]], '#e0b878', 2.4); glow(226, 200, 230, 0.8, '255,214,130'); g.save(); g.translate(228, 206); g.scale(1.75, 0.62); glow(0, 0, 92, 1, '255,226,152'); glow(0, 0, 66, 1, '255,246,214'); g.restore();
      for (let n = 0; n < 46; n++) { const x = 128 + RN[n] * 200, w = 1 - Math.abs(x - 228) / 120, y = 206 + (RN[n + 60] - 0.5) * 66 * w, gone = [170, 206, 242, 280].some((q, i) => Math.abs(x - q) < 9) && s > 1.5 ? p.track : 0; oval(x, y, 5 + RN[n + 9] * 5, 2.2, `rgba(150,104,66,${0.5 * (1 - gone)})`); }
      [170, 206, 242, 280].forEach((x, i) => { const t = fr(now * 0.4 + i * 0.27), on = ramp(s, 0.6 + i * 0.9, 1.6 + i * 0.9) * p.track; if (on > 0.02) limb(Array.from({ length: 7 }, (_, m) => [x + Math.sin(m * 1.1 + i) * 1.5, 190 + m * 6.2 * on]), `rgba(255,253,244,${0.95 * on})`, 4.4); const y = 62 + t * t * 132; if (t < 0.93) { g.beginPath(); g.moveTo(x, y - 9); g.quadraticCurveTo(x + 6.4, y + 2, x, y + 6); g.quadraticCurveTo(x - 6.4, y + 2, x, y - 9); g.fillStyle = '#d6eefa'; g.fill(); oval(x - 1.4, y + 1.4, 1.3, 2, '#fff'); } else for (const f of [-1, 1]) oval(x + f * 9, 188, 2, 2, '#e6f4fb'); });
      // 垂下来的袖口和头巾的边
      const w = Math.sin(now * 1.3) * 2; g.beginPath(); g.moveTo(-1500, -900); g.lineTo(330, -900); g.lineTo(318, -30); g.quadraticCurveTo(300, 24 + w, 250, 40 + w); g.quadraticCurveTo(190, 60 + w, 140, 58 + w); g.quadraticCurveTo(80, 56, 20, 84); g.lineTo(-1500, 130); g.closePath(); g.fillStyle = '#d3a0ae'; g.fill(); for (const [a, b, c, d] of [[262, 30, 280, -60], [206, 44, 236, -60], [140, 54, 180, -60], [80, 62, 120, -60], [20, 80, 60, -60]]) limb([[a, b], [lerp(a, c, 0.4) - 3, lerp(b, d, 0.5)], [c, d]], '#c08d9b', 2.4); limb([[318, -30], [300, 12 + w], [250, 40 + w], [190, 54 + w], [140, 58 + w], [80, 62], [20, 84], [-1500, 130]], '#763a50', 4);
    });
  };
  const tally = (x, y, n, now, mark) => { box(x - 62, y - 62, 124, 124, '#8a6442', 5); box(x - 54, y - 54, 108, 108, '#d9b98a', 3); for (let q = 0; q < n; q++) { const c = q % 10, r = Math.floor(q / 10); limb([[x - 45 + c * 10, y - 45 + r * 19], [x - 45 + c * 10, y - 33 + r * 19]], '#5f3f30', 2.6); } if (mark > 0.02) limb([[x - 50, y + 44], [lerp(x - 50, x + 50, mark), lerp(y + 44, y - 46, mark)]], '#b8433a', 7); };
  const lane = (t) => (v, now) => { sky(t, v, now, { sun: [80, 142, 19], hills: null }); lens(v, 0.7, () => { flat(212, tone('#c2a983', t)); for (let n = 0; n < 12; n++) A.block(-420 + n * 92, 224, 84, 84 + RN[n + 3] * 40, { time: t, seed: n + 2, dome: n % 4 === 0, door: n % 2, lit: n % 3 === 0 ? 0.7 : 0 }); }); lens(v, 1, () => { flat(228, tone('#c9b088', t)); for (let n = 0; n < 40; n++) oval(-560 + n * 40, 240 + RN[n] * 50, 10 + RN[n + 9] * 10, 2.4, tone(n % 2 ? '#b0966e' : '#dcc7a0', t)); }); };
  const evening = lane('dusk'), noon = lane('day');

  return {
    night: bedside, door: bedside, well: bedside, roof, roof2: roof, meet, wonder: meet, order,
    plead: ({ now, p }) => { const v = cam(p, now); X.town(v, now, { time: 'day', open: 0, crowd: 5 }); lens(v, 1, () => { const F = TOWN.floor + 6; X.jesus(268, F, now); person('peter', 310, F - 4, { face: -1, breath: br(now, 2) }); [['elder', 206, 1], ['jairus', 166, 0], ['lender', 126, 1]].forEach(([w, x, h], n) => person(w, x, F + (n % 2) * 7, { lean: 0.16, nod: 0.12, h1: h ? [28, -62 + Math.sin(now * 2.2 + n) * 4] : [18, -56], h2: h ? [22, -54] : [14, -54], breath: br(now, n), ...(n === 0 ? lit : {}) })); }); },
    joy: ({ now, p }) => { const v = cam(p, now); X.road(v, now, { time: 'day', city: 1 }); lens(v, 0.86, () => A.crowd(-330 + p.jx * 0.5, p.jx - 60, 240, 14, now, { k: 1.6, face: 1, seed: 4, spread: 6 })); lens(v, 1, () => { [['peter', -48], ['child', -74], ['woman2', -100], ['andrew', -134], ['john', 40]].forEach(([w, o], n) => { const x = p.jx + o, hop = w === 'child' ? Math.abs(Math.sin(now * 6)) * 6 : 0; person(w, x, 256 + (n % 2) * 6 - hop, { k: w === 'child' ? 0.66 : 1, step: gait('jo' + n, x), face: w === 'john' ? 1 : 1, h1: n === 3 || w === 'child' ? [20, -78 + Math.sin(now * 4 + n) * 5] : null }); }); X.jesus(p.jx, 256, now, { lean: 0.15 }); }); },
    nain, before: nain, nain2: nain, rise: nain, awe: nain,
    empty: widowRoom(0), home: widowRoom(1),
    arms({ now, p }) { const v = cam(p, now); nainBack(v, now, 'day'); lens(v, 1, () => { const F = 254, q = p.near; X.jesus(120, F - 4, now, { lean: 0.15 }); person('bearer3', 312, F - 6, { face: -1, h1: [16, -84], h2: [8, -80] }); person('woman', 344, F - 2, { face: -1, h1: [16, -70] }); put(296, F + 12, 1, () => { limb([[-70, -6], [80, -6]], '#5f4230', 4); box(-46, -12, 104, 6, '#8a6442', 2); poly([[-30, -12], [-10, -20], [30, -17], [56, -10], [60, 2], [20, -2], [-20, 3]], '#f6f0e2'); }); person('son', 232, F, { face: -1, nod: 0.24, h1: [lerp(12, 20, q), -52], h2: [16, -48], ...lit }); const x = lerp(168, 194, q); person('mourner', x, F + 3, { step: gait('mo', x), nod: -0.1, lean: 0.06, h1: [lerp(16, 27, q), lerp(-60, -88 + Math.sin(now * 1.6) * 2, q)], h2: [lerp(12, 20, q), lerp(-54, -53, q)], breath: Math.sin(now * 2.6), ...lit }); }); },
    cell({ now, p }) { const v = cam(p, now); A.prison(v, now, { torch: 0.5, open: 0, day: 0.3 }); lens(v, 1, () => { poly([[92, 40], [128, 40], [214, 242], [120, 242]], 'rgba(214,226,255,.13)'); box(88, 22, 44, 34, '#4a4458', 2); box(93, 27, 34, 24, '#a9c4dc'); for (const x of [102, 111, 120]) limb([[x, 27], [x, 51]], '#3a3448', 3); const a = p.ask; person('baptist', 150, 244, { sit: 1, seat: 13, nod: lerp(-0.3, 0.02, a), lean: 0.08 * a, h1: a > 0.3 ? [28, -44 + Math.sin(now * 2) * 3] : [18, -24], breath: br(now, 1) }); A.chainOf(70, 150, 146, 226, 20); if (a > 0.05) fade(ramp(a, 0, 0.4), () => { person('disc1', 214, 246, { face: -1, sit: 0.55, seat: 32, lean: 0.2, breath: br(now, 2) }); person('disc2', 250, 244, { face: -1, nod: 0.2, lean: 0.1, breath: br(now, 3) }); }); }); },
    river: jordan, reeds: jordan,
    heal({ now, p }) { const v = cam(p, now); X.hillside(v, now, { time: 'day', crowd: 18 }); lens(v, 1, () => { const Y = 254, se = p.see, tl = p.tell; [['elder', 20, 0.3], ['woman', 56, 0], ['man', 92, 0.5]].forEach(([w, a, st], n) => { const x = a - 90 + 90 * p.n; person(w, x, Y + (n % 2) * 6, { step: gait('hq' + n, x), sit: 0, lean: n === 0 ? 0.24 : 0.06, nod: 0.12, h1: n === 0 ? [22, -46] : null }); if (n === 0) S.staff(x + 23, Y, 52); void st; }); X.jesus(142, Y - 2, now, { lean: 0.22 * (1 - tl), to: [186, Y - 88], grip: (1 - se) * p.n }); person('blind', 196, Y, { face: se > 0.4 ? 1 : -1, nod: se > 0.4 ? 0.2 : 0.02, h1: se > 0.4 ? [25, -66 + Math.sin(now * 2) * 3] : [16, -50], h2: se > 0.4 ? [21, -58] : [12, -46], breath: br(now, 4), ...lit }); [['disc1', 254], ['disc2', 290]].forEach(([w, x], n) => person(w, x, HILL.y(x) + 8 + n * 2, { face: -1, nod: 0.06, h1: n === 1 ? [16, -64] : null, breath: br(now, n + 6), ...(tl > 0.4 ? lit : {}) })); }); },
    back({ now, p }) { const v = cam(p, now); X.road(v, now, { time: 'dusk', city: 0 }); lens(v, 1, () => { const x = p.x, st = gait('bk', x); person('disc2', x - 40, 252, { step: st, h1: [20, -60], h2: [15, -56] }); person('disc1', x, 258, { step: st, nod: 0.16, h1: [22, -64], h2: [19, -57] }); for (let n = 0; n < 4; n++) limb([[x + 21, 196], [x + 25 + n * 1.6, 187 - (n % 2) * 2 - (Math.floor(now * 1.2) % 4 >= n ? 5 : 0)]], FOLK.andrew.skin, 2.2); }); },
    silk({ now, p }) { const v = cam(p, now); A.audience(v, now, { chair: false }); lens(v, 1, () => { put(36, 0, 1, () => { X.couch(262, 238, 130, 'day', '#8f3f6f'); person('rich', 262, 226, { sit: 1, seat: 12, lean: -0.5, nod: -0.2, h1: [22, lerp(-34, -50, 0.5 + 0.5 * Math.sin(now))], breath: br(now, 1) }); X.cup(288, 226 - lerp(26, 42, 0.5 + 0.5 * Math.sin(now)), 0.8); poly([[214, 216], [250, 214], [262, 240], [244, 256], [206, 250]], '#b98ad0'); limb([[208, 249], [244, 255], [260, 240]], '#f4cf7d', 2.4); }); person('maid', 150, 246, { h1: [28, -56], h2: [22, -54], nod: 0.14, breath: br(now, 2) }); limb([[166, 191], [194, 191]], '#d9a03f', 4); for (const u of [-7, 1, 8]) oval(180 + u, 186, 5, 5, u ? '#6d2f5a' : '#8f3f6f'); }); },
    ahead({ now, p }) { const v = cam(p, now); X.desert(v, now, { time: 'dawn' }); lens(v, 1, () => { poly([[-1600, 250], [1900, 250], [1900, 268], [-1600, 268]], '#dcb890'); const x = p.x; X.jesus(x - 180, 258, now, { lean: 0.14 }); person('baptist', x, 260, { step: gait('ah', x), h1: [26, -62], lean: 0.06 }); S.staff(x + 26, 260, 100); }); },
    hear({ now, p }) { const v = cam(p, now); X.hillside(v, now, { time: 'day', crowd: 30, sit: 1 }); lens(v, 1, () => { X.jesus(306, HILL.y(306), now, { lean: -0.12 }); [['taxman', 206], ['farmer', 172], ['woman2', 140], ['taxman2', 236]].forEach(([w, x], n) => person(w, x, HILL.y(x) + 5 + (n % 2) * 4, { sit: 1, seat: 13, nod: 0.1 + 0.14 * Math.max(0, Math.sin(now * 2.4 + n)), breath: br(now, n), ...lit })); [['pharisee', 74], ['scribe', 40], ['scribe2', 8]].forEach(([w, x], n) => person(w, x, 250 + (n % 2) * 6, { lean: -0.06, nod: -0.06, h1: [14, -56], h2: [12, -50], breath: br(now, n + 3) })); }); },
    market({ s, now, p }) { const v = cam(p, now), sad = ramp(s, 3.2, 4.4) * p.sad; noon(v, now); if (sad > 0.02) A.dim(0.2 * sad, '30,30,90'); lens(v, 1, () => { const F = 250; for (const [x, c] of [[36, '#b8563f'], [330, '#4f7f86']]) { for (const u of [0, 70]) limb([[x + u, F - 14], [x + u, 150]], '#7d5a3e', 4); poly([[x - 10, 152], [x + 6, 136], [x + 66, 136], [x + 80, 152]], c); box(x - 2, F - 38, 74, 6, '#9a6d47', 1); for (let n = 0; n < 5; n++) oval(x + 8 + n * 14, F - 42, 6, 5, n % 2 ? '#c2413c' : '#e0a040'); } const kid = (w, x, o) => person(w, x, F + 6, { k: 0.7, ...o }); kid('boy', 128, { h1: sad < 0.5 ? [20, -76] : [12, -74], h2: sad < 0.5 ? [24, -70] : [15, -70], nod: 0.36 * sad, lean: 0.05 * Math.sin(now * 4) * (1 - sad) }); if (sad < 0.5) limb([[139, F - 48], [153, F - 40]], '#e0b478', 3.4); kid('girl', 164, { h1: sad < 0.5 ? [16, -86 + Math.sin(now * 6) * 5] : [14, -78], h2: sad < 0.5 ? [6, -88] : [12, -74], nod: 0.4 * sad, step: null }); [['child', 236], ['boy', 268], ['girl', 298]].forEach(([w, x], n) => kid(w, x, { face: -1, sit: 1, seat: 12, nod: n === 1 ? 0.34 : 0.05, h1: [18, n === 0 ? -56 : -24], breath: br(now, n) })); if (sad < 0.5) for (let n = 0; n < 5; n++) { const u = fr(now * 0.4 + n / 5); oval(156 + u * 50, F - 46 - u * 40 + Math.sin(u * 9) * 5, 2, 2, `rgba(255,236,180,${0.9 * Math.sin(Math.PI * u)})`); } }); },
    fast({ now, p }) { const v = cam(p, now); X.desert(v, now, { time: 'day' }); lens(v, 1, () => { person('baptist', 266, 252, { face: -1, sit: 1, seat: 14, legs: 'cross', breath: br(now, 1) }); poly([[222, 254], [246, 254], [242, 262], [226, 262]], '#8a5f3f'); oval(234, 254, 12, 3, '#4a3028'); [['hired2', 150], ['woman', 112]].forEach(([w, x], n) => person(w, x, 252 + n * 6, { h1: n ? [15, -78] : [34, -66], lean: n ? -0.05 : 0.06, breath: br(now, n + 2) })); }); },
    eat({ now, p }) { const v = cam(p, now); X.supper(v, now, { time: 'dusk', guests: () => { [['taxman', 96, 1], ['levi', 140, 1], ['woman2', 262, -1], ['taxman2', 306, -1]].forEach(([w, x, f], n) => person(w, x, 236, { face: f, sit: 1, seat: 12, h1: [22, lerp(-24, -50, 0.5 + 0.5 * Math.sin(now * 1.1 + n * 1.8))], breath: br(now, n), ...lit })); X.jesus(200, 238, now, { h: LIGHT.sit }); } }); lens(v, 1, () => { [['pharisee', 48], ['scribe', 12]].forEach(([w, x], n) => person(w, x, 276 + n * 4, { h1: n ? [15, -80] : [34, -68], breath: br(now, n + 5) })); }); },
    arrive: dinner, din: dinner, enter: dinner, wipe: dinner, say: dinner, kiss: dinner, leave: dinner, jar: dinner, tears,
    lane({ now, p }) { const v = cam(p, now); evening(v, now); lens(v, 1, () => { const F = 252, x = p.x, d = cl(1 - (x - 196) / 134); person('her', x, F, { face: -1, step: gait('ln', x), nod: 0.34 }); [['woman', 118, -1], ['child', 92, -1], ['man2', 60, -1], ['pharisee', 296, 1], ['elder', 332, 1]].forEach(([w, a, f], n) => { const u = a + f * 26 * d; person(w, u, F + (n % 2) * 9 - 3, { k: w === 'child' ? 0.66 : 1, face: d < 0.5 ? -f : n === 3 ? -1 : f, step: gait('lf' + n, u), lean: 0.05, h1: n === 0 ? [20, -44] : n === 3 ? [16, -80] : null, breath: br(now, n) }); }); }); },
    chest({ now, p }) { const v = cam(p, now), o = p.open; X.bethany(v, now, { time: 'dusk', lit: 0.8, open: 0 }); lens(v, 1, () => { const F = BETHANY.floor; box(224, F - 28, 72, 34, '#7d5436', 3); box(224, F - 12, 72, 4, '#d9a95c'); put(296, F - 28, 1, () => box(-72, -10, 72, 12, '#8f6242', 4), 0.95 * ramp(o, 0, 0.5)); if (o > 0.2) { poly([[232, F - 28], [250, F - 34], [276, F - 32], [290, F - 28]], '#c9a0a8'); } const u = ramp(o, 0.45, 1); person('her', 192, F + 6, { sit: 1, seat: 15, legs: 'cross', lean: lerp(0.42, 0.12, u), nod: 0.26, h1: [lerp(44, 27, u), lerp(-32, -46, u)], h2: [lerp(38, 23, u), lerp(-30, -40, u)], breath: br(now, 1) }); if (o > 0.4) { flask(192 + lerp(46, 28, u), F + 6 - lerp(26, 40, u), 1.05); glow(192 + 28, F - 46, 34, 0.35 * u, '255,244,220'); } }); },
    sill({ now, p }) { const v = cam(p, now); X.town(v, now, { time: 'dusk', open: 1, lit: 1, crowd: 0, lake: 0 }); lens(v, 1, () => { const F = TOWN.floor + 6; for (const [x, c] of [[222, '#6d4a3a'], [236, '#5a4a5f'], [250, '#6d4a3a']]) { oval(x, 184, 6, 7, c); box(x - 8, 190, 16, 30, c, 4); } person('her', p.x, F, { step: gait('sl', p.x), nod: 0.2, h1: [16, -56], h2: [13, -52], breath: Math.sin(now * 2.4), ...lit }); flask(p.x + 18, F - 46, 0.95); }); },
    debt({ now, p }) { const v = cam(p, now); X.bethany(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { const F = BETHANY.floor, h = p.show; A.table(268, F + 6, 110); person('lender', 316, F, { face: -1, sit: 1, seat: 26, h1: [32, -40], h2: [26, -38], breath: br(now, 1) }); for (const [x, n] of [[232, 4], [246, 7], [258, 3]]) for (let m = 0; m < n; m++) oval(x, F - 19 - m * 2.6, 5.4, 2.2, m % 2 ? '#e3c069' : '#c49a44'); box(274, F - 24, 30, 7, '#8a6442', 1); [['hired2', 176], ['farmer', 128]].forEach(([w, x], n) => { person(w, x, F + 4 + n * 7, { nod: 0.3, lean: 0.06, h1: [lerp(10, 25, h), lerp(-40, -54, h)], h2: [lerp(4, 19, h), lerp(-40, -62, h)], breath: br(now, n + 2) }); if (h > 0.4) { const y = F + 4 + n * 7 - 54; poly([[x + 17, y - 10], [x + 28, y - 4], [x + 33, y + 14 + Math.sin(now * 2 + n) * 1.5], [x + 24, y + 18], [x + 17, y + 6]], '#b08a5a'); limb([[x + 19, y - 6], [x + 28, y + 1]], '#6b4a32', 1.8); } }); }); },
    book({ s, now, p }) { const v = cam(p, now); void now; wash(['#6d4a3a', '#8a6248', '#a57a58'], -60, 230); lens(v, 1, () => { for (let n = -4; n < 12; n++) limb([[-1500, 10 + n * 34], [1900, 14 + n * 34]], 'rgba(60,34,26,.2)', 2); const a = ramp(s, 1, 2.4) * p.mark, b = ramp(s, 3, 4.6) * p.mark; tally(128, 146, 5, now, a); tally(272, 146, 50, now, b); const t = b > 0.02 ? b : a, x0 = b > 0.02 ? 272 : 128, hx = lerp(x0 - 50, x0 + 50, t), hy = lerp(190, 100, t); limb([[hx, hy], [hx + 24, hy + 34]], '#e6d8b4', 5); limb([[hx + 20, hy + 26], [hx + 58, hy + 84]], FOLK.elder.skin, 17); limb([[hx + 54, hy + 78], [hx + 130, hy + 200]], '#6f4a7a', 32); for (let n = 0; n < 3; n++) limb([[hx + 10 + n * 5, hy + 24 + n * 6], [hx + 26 + n * 4, hy + 20 + n * 6]], FOLK.elder.skin, 6); }); },
    free({ now, p }) { const v = cam(p, now), o = p.off; noon(v, now); lens(v, 1, () => { const F = 252, x = lerp(250, 420, ramp(o, 0.4, 1)); person('hired2', x, F - 4, { face: o < 0.4 ? -1 : 1, step: gait('f1', x), h1: o < 0.4 ? [22, -66] : null }); person('farmer', 168, F + 4, { nod: 0.24, h1: [21, -56], h2: [17, -50], breath: Math.sin(now * 2.8) * 1.4 }); poly([[184, F - 58], [196, F - 54], [200, F - 36], [190, F - 34], [184, F - 44]], '#b08a5a'); }); },
    basin({ s, now, p }) { const v = cam(p, now); hall(v, now); void s; lens(v, 1, () => { put(200, 236, 2.4, () => { oval(0, 1, 30, 5, 'rgba(40,14,24,.35)'); poly([[-26, -13], [26, -13], [17, 0], [-17, 0]], '#b8743f'); oval(0, -13, 26, 6.4, '#8a4f2a'); oval(0, -12, 22, 4.8, '#6b3a22'); limb([[-8, -11.4], [-2, -13], [5, -11.6]], '#4f2a1a', 0.9); limb([[-25, -13], [-17, -1]], '#d99a5c', 1.4); }); X.towel(284, 238, 1.6); S.jar(118, 238, 1.5, '#a85c34'); }); },
    women({ now, p }) { const v = cam(p, now); X.road(v, now, { time: 'dawn', city: 1 }); lens(v, 1, () => { const F = 256, x = p.x; [['peter', -50], ['john', -76]].forEach(([w, o], n) => person(w, x + o, F - 5 + n * 3, { step: gait('wp' + n, x + o) })); [['magdalene', -112], ['joanna', -142], ['woman2', -174]].forEach(([w, o], n) => { const u = x + o; person(w, u, F + (n % 2) * 8, { step: gait('ww' + n, u), h1: n === 1 ? [20, -50] : null, h2: n === 1 ? [15, -46] : null, ...lit }); if (n === 1) X.basket(u + 20, F - 34, 0.6, { loaf: 4, time: 'dawn' }); }); X.jesus(x, F, now, { lean: 0.14 }); }); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
