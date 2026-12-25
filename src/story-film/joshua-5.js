// 《约书亚记》第 5 章「讲成故事」：在敌人的城外停下来。火石刀、第一顿本地的粮食，和站在对面拿刀的那一位（只画成人高的光）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage, FOLK } from './bible-stage.js';
import { JOSHUA_FOLK, GILGAL, JERICHO, joshuaStage } from './joshua-stage.js';

/** 本章的配角：报信的人、山地的王、海边的王、站起来的年轻人、拿罐子的母亲和孩子 */
const CASTS = {
  ...JOSHUA_FOLK,
  runner: { ...FOLK.servant, skin: '#96603c', cloth: '#d9b46a', top: '#d9b46a', shade: '#b39148', sash: '#6a3f7a', beard: '#1d1518' },
  hillking: { ...JOSHUA_FOLK.jericho, cloth: '#8c3f3a', top: '#8c3f3a', shade: '#6b2e2a' }, seaking: { ...JOSHUA_FOLK.jericho, skin: '#a26a44', cloth: '#2f6f8a', top: '#2f6f8a', shade: '#225569', hair: '#4a3024', beard: '#4a3024' },
  youth: { ...FOLK.servant, skin: '#b07850', cloth: '#7f9f5a', top: '#7f9f5a', shade: '#617f42', sash: '#e9dcc0', hair: '#3a231c' },
  mother: { ...FOLK.woman, cloth: '#5a8a94', top: '#5a8a94', shade: '#437079', sash: '#f0d9a0', wrap: '#e9d3a8', band: '#c98a4a' }, boy: { ...FOLK.child, cloth: '#c98a4a', top: '#c98a4a', shade: '#a56c34' },
  slaver: { ...FOLK.servant, top: '#af9a77', cloth: '#c2ab84', shade: '#9f8a66', skin: '#a06a45', beard: '#2a1c1a' },
};
const F = GILGAL.floor, WF = JERICHO.floor;
const EDGE = { cx: 200, cy: 150, z: 1, light: 0, nod: 0 }, KNAP = { cx: 200, cy: 170, z: 1.2, chips: 0 }, MEET = { cx: 200, cy: 150, z: 1, x: 90, on: 1, bow: 0 };
const DAWN = { cx: 200, cy: 170, z: 1, x: 130, bend: 0, lift: 0 };
const START = {
  palace: { cx: 200, cy: 160, z: 1, lean: 0, x: 60 }, palace2: { cx: 230, cy: 168, z: 1.3, lean: 0, x: 150 }, news: { cx: 204, cy: 170, z: 0.9 }, relay: { cx: 40, cy: 150, z: 1.1, x: 70 }, ready: { cx: 200, cy: 150, z: 0.9, go: 0 },
  edge: EDGE, edge2: { ...EDGE, cx: 160, z: 1.6 }, abram: { cx: 200, cy: 140, z: 1 }, knap: KNAP, road: { cx: 100, cy: 160, z: 1, x: 40, n: 0 }, border: { cx: 200, cy: 150, z: 0.95, turn: 0 },
  road2: { cx: 300, cy: 160, z: 1, x: 250, n: 1 }, sons: { cx: 200, cy: 160, z: 1 }, knives: { cx: 200, cy: 190, z: 1.1 }, quiet: { cx: 200, cy: 160, z: 1, x: 10 }, healing: { cx: 200, cy: 160, z: 1, x: 250 }, knoll: { cx: 200, cy: 150, z: 1 },
  told: { ...EDGE, cx: 210 }, roll: { cx: 160, cy: 170, z: 1, x: 90 }, slaves: { cx: 200, cy: 160, z: 1 }, stand: { cx: 250, cy: 160, z: 1.1, up: 0, x: 262 },
  feast: { cx: 200, cy: 150, z: 0.9 }, flee: { cx: 200, cy: 160, z: 1, x: 60 }, food: { cx: 200, cy: 190, z: 1.2 }, eat: { cx: 200, cy: 180, z: 1.3, bite: 0 },
  manna: { ...DAWN, white: 1 }, bare: { ...DAWN, white: 0 }, field: { cx: 200, cy: 150, z: 1, x: 90 },
  wall: { cx: 200, cy: 150, z: 0.9, x: 130, look: 0 }, meet: MEET, meet2: { ...MEET, x: 150, bow: 1 }, sandal: { cx: 200, cy: 150, z: 1, a: 0, b: 0 }, bush: { cx: 200, cy: 160, z: 1 }, last: { cx: 180, cy: 180, z: 1.5 },
};
export const BEATS = chain(START, [
  ['报信的人跑进王宫', 'palace', 6, { x: 150, z: 1.15, cy: 170 }],
  ['约旦河干了', 'news', 6, { z: 1.05, cx: 220 }],
  ['王叫他再说一遍', 'palace2', 6, { lean: 1, cx: 240, cy: 172, z: 1.8 }],
  ['消息从山地传到海边', 'relay', 9, { cx: 640, x: 700 }],
  ['没有比现在更好的时候了', 'ready', 7, { go: 1, z: 1.1, cx: 210 }],
  ['约书亚站在吉甲的营边上', 'edge', 6, { z: 1.3, cx: 230, cy: 160 }],
  ['耶和华吩咐他的，是另一件事', 'edge', 7, { light: 1, z: 1.55, cx: 176, cy: 146 }],
  ['割礼是割去男子包皮的仪式', 'abram', 8, { z: 1.25, cy: 150 }],
  ['在敌人的城外面', 'edge2', 7, { cx: 214, cy: 156, z: 2.1 }],
  ['他坐下来，拿起一块火石', 'knap', 7, { chips: 1, cx: 214, cy: 198, z: 2.3 }],
  ['为什么到现在才做', 'road', 7, { n: 0.6, x: 160, cx: 190 }],
  ['那一代人走到过这片地的边上', 'border', 8, { turn: 1, z: 1.1 }],
  ['他们的孩子是在路上出生的', 'sons', 6, { z: 1.2 }],
  ['他们的儿子，耶和华立起来接替他们的', 'knives', 6, { z: 1.7, cy: 206 }],
  ['然后，整个营安静了下来', 'quiet', 7, { x: 96, z: 1.2, cx: 170 }],
  ['他们就这样等着', 'healing', 6, { cx: 250, cy: 172, z: 1.5 }],
  ['约书亚每天都去看那座城的门', 'knoll', 7, { cx: 240, cy: 160, z: 1.5 }],
  ['今天我把埃及的羞辱', 'told', 7, { light: 1, z: 1.35, cx: 180, cy: 146 }],
  ['他们的父母在埃及做过奴隶', 'slaves', 7, { z: 1.25, cx: 180, cy: 170 }],
  ['那个地方从此叫吉甲', 'roll', 7, { x: 420, cx: 300, z: 1.15 }],
  ['一个年轻人扶着帐篷的杆子', 'stand', 7, { up: 1, x: 300, cx: 270, cy: 170, z: 1.6 }],
  ['正月十四日傍晚', 'feast', 7, { z: 1.1 }],
  ['那一夜，他们的父母', 'flee', 7, { x: 190, z: 1.3, cx: 210 }],
  ['第二天，他们吃了这片地', 'food', 7, { z: 1.8, cy: 206 }],
  ['一个孩子抓了一把谷粒', 'eat', 6, { bite: 1, cx: 206, cy: 194, z: 2.2 }],
  ['吗哪是旷野里上帝每天给的食物', 'manna', 7, { bend: 1, cx: 170, cy: 204, z: 1.7 }],
  ['天刚亮，孩子的母亲照旧', 'bare', 5, { x: 206, z: 1.2 }],
  ['地上只有草', 'bare', 5, { cx: 250, cy: 238, z: 3 }],
  ['她站了一会儿，把空罐子', 'bare', 6, { cx: 212, cy: 190, z: 2, lift: 1 }],
  ['她抬起头。远处', 'field', 7, { x: 130, z: 1.1 }],
  ['约书亚一个人走到耶利哥外面', 'wall', 7, { x: 156, look: 1, cx: 130, cy: 130, z: 1.05 }],
  ['有一个人站在他对面', 'meet', 7, { z: 1.15, cx: 210, cy: 156 }],
  ['约书亚朝他走了过去', 'meet', 6, { x: 178, z: 1.4, cx: 228, cy: 168 }],
  ['你是站在我们这一边的', 'meet', 6, { cx: 200, cy: 164, z: 2.1 }],
  ['约书亚给了他两个答案', 'meet', 6, { cx: 262, cy: 166, z: 1.75 }],
  ['我是耶和华军队的统帅', 'meet', 7, { cx: 236, cy: 140, z: 0.95 }],
  ['约书亚自己也带过兵', 'meet', 7, { bow: 1, x: 150, cx: 200, cy: 196, z: 1.6 }],
  ['怎么攻城？从哪一面上去', 'meet2', 6, { cx: 150, cy: 214, z: 2.4 }],
  ['把你脚上的鞋脱下来', 'meet2', 7, { cx: 230, cy: 150, z: 1.05 }],
  ['从前在旷野里', 'bush', 8, { z: 1.35, cx: 210, cy: 170 }],
  ['约书亚弯下腰，解开带子', 'sandal', 8, { a: 1, b: 1, z: 1.1 }],
  ['他光着脚站在地上', 'last', 9, { cx: 150, cy: 140, z: 0.95 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, CASTS), J = joshuaStage(S, K), { poly, limb, box, oval, glow, put, lens, person, cam, flat, above, rock, jar, blaze } = S;
  const br = (now, i = 0) => Math.sin(now * 1.5 + i) * 0.5, un = (x) => ((x % 1) + 1) % 1;
  const row = (list, y, now, o = {}) => list.forEach(([w, x, k = 1, q = {}], i) => person(w, x, y + (i % 2) * 3, { k, breath: br(now, i), ...o, ...q }));
  const bowing = (who, x, y, b, o = {}) => { const q = cl(b); person(who, x, y, { ...o, sit: q, seat: lerp(24, 15, q), legs: q > 0.5 ? 'cross' : 'front', lean: 1.42 * q, nod: 0.42 * q, h1: [lerp(8, 47, q), lerp(-40, -3, q)], h2: [lerp(4, 43, q), lerp(-40, -3, q)] }); };
  /** 拿刀的那一位：成人高的一团光，没有脸、没有手脚；旁边是一把拔出来的刀。(x, y) 是地面 */
  const radiant = (x, y, now, a = 1) => {
    const w = 1 + 0.03 * Math.sin(now * 1.3); oval(x, y + 2, 46, 7, `rgba(255,236,180,${0.4 * a})`); glow(x, y - 58, 190, 0.6 * a, '255,232,176');
    const soft = (dx, dy, sx, sy, R, o, c) => { g.save(); g.translate(x + dx, y + dy); g.scale(sx, sy); glow(0, 0, R, o, c); g.restore(); };
    soft(0, -56, 0.62 * w, 1.25, 74, 0.75, '255,226,160'); soft(0, -54, 0.42 * w, 1.15, 66, 0.95, '255,240,206'); soft(0, -50, 0.3 * w, 1, 62, 1, '255,252,240'); soft(0, -88, 0.6, 0.66, 32, 0.95, '255,252,240');
    for (let n = 0; n < 12; n++) { const u = un(RN[n] + now * 0.08); oval(x + (RN[n + 30] - 0.5) * 84, y - 4 - u * 128, 1.5, 1.5, `rgba(255,248,220,${0.8 * a * Math.sin(Math.PI * u)})`); }
    put(x - 21, y - 50, 1, () => { poly([[-3.4, 0], [-3.4, -58], [0, -68], [3.4, -58], [3.4, 0]], '#eef3f6'); poly([[0, 0], [0, -68], [3.4, -58], [3.4, 0]], '#b9c8d2'); limb([[-9, 1], [9, 1]], '#f0c46a', 4); limb([[0, 3], [0, 14]], '#c98a3c', 4); glow(0, -34, 40, 0.5 * a, '255,250,230'); }, -0.3);
  };
  const cairn = (x, y, k = 1) => put(x, y, k, () => { for (const [u, v, r, c] of [[-10, -4, 9, '#a08c78'], [9, -4, 10, '#8c7a6a'], [0, -5, 9, '#b09c86'], [-4, -13, 8, '#958270'], [6, -13, 7, '#a8947f'], [1, -20, 6, '#b8a48c']]) oval(u, v, r, r * 0.66, c); });
  const waste = (v, now, time) => { J.air(v, now, time); lens(v, 0.6, () => S.ridge(214, 20, J.tone('#b08a68', time), 0.012, 2)); lens(v, 1, () => { flat(222, J.tone('#d0a874', time)); for (let n = 0; n < 34; n++) oval(-700 + RN[n] * 1900, 232 + RN[n + 50] * 90, 18 + RN[n + 90] * 20, 2.4, 'rgba(112,72,46,.16)'); poly([[-1500, 240], [1900, 240], [1900, 262], [-1500, 262]], J.tone('#dcbc8c', time)); }); };
  /** 走了四十年的路，路边一堆堆石头 */
  const road = ({ now, p, s, B }) => {
    const v = cam(p, now), late = B.set === 'road2'; waste(v, now, 'dusk');
    lens(v, 1, () => {
      for (let n = 0; n < 12; n++) { const a = late ? 1 : cl(p.n * 12 * 1.6 - n * 0.7); if (a > 0.05) cairn(-90 + n * 62, 236 - (n % 3) * 3, 0.95 * a); }
      if (!late) J.folk(p.x - 220, p.x - 60 + (1 - p.n) * 120, 250, Math.round(lerp(14, 6, p.n)), now, { k: 2.1, walk: 1, time: 'dusk', seed: 4 });
      else { row([['youth', p.x - 74, 0.86], ['woman2', p.x - 108, 0.86]], 256, now, { step: s < 3.2 ? now * 4 : null }); J.folk(p.x - 330, p.x - 130, 252, 6, now, { k: 2.9, walk: s < 3.2 ? 1 : 0, time: 'dusk', seed: 9 }); }
      person('joshua', p.x, 256, { k: 1, step: s < 3.2 ? now * 4 : null, nod: late ? 0.3 : 0.1, breath: br(now) });
    });
  };
  const edge = ({ now, p, B }) => { const v = cam(p, now); J.gilgal(v, now, { time: B.set === 'told' ? 'dawn' : 'day' }); lens(v, 1, () => { above(170, F - 16, p.light, now); person('joshua', 170, F + 4, { k: 1, nod: p.light > 0.3 ? -0.16 : p.nod, breath: br(now) }); }); };
  /** 躺着养伤的营：帐篷关着，兵器靠在一起 */
  const camp = (time) => ({ now, p, s }) => {
    const v = cam(p, now); J.gilgal(v, now, { time, stones: 12 });
    lens(v, 1, () => {
      for (const u of [-14, -6, 3, 12]) { limb([[206 + u * 1.5, 238], [206 - u * 0.4, 142]], '#7a5236', 2.6); poly([[202 - u * 0.4, 144], [206 - u * 0.4, 128], [210 - u * 0.4, 144]], '#cfd4d4'); } for (const [x, c] of [[186, '#8c4f3a'], [228, '#5f7a86']]) { oval(x, 228, 14, 15, c); oval(x, 228, 4, 4, '#d9b060'); }
      if (time === 'day') { for (const [w, x, k] of [['mother', p.x + 36, 0.92], ['woman2', p.x - 8, 0.88]]) { jar(x + 3, F + 6 - 104 * k, 0.55); person(w, x, F + 12, { k, step: s < 3.2 ? now * 4.2 + x : null, h1: [9, -112] }); } person('boy', p.x + 74, F + 14, { k: 0.56, step: s < 3.2 ? now * 5 : null }); }
      else { person('youth', 262, F + 12, { k: 0.92, sit: 1, seat: 9, legs: 'cross', nod: 0.35, breath: br(now) }); person('boy', 306, F + 14, { k: 0.56, face: -1, h1: [28, -46] }); jar(318, F + 14, 0.5); person('woman', 340, F + 8, { k: 0.9, face: -1, h1: [18, -48] }); }
    });
  };
  /** 清早的地上 */
  const morning = ({ now, p, s }) => {
    const v = cam(p, now), wh = p.white; if (wh) waste(v, now, 'dawn'); else J.gilgal(v, now, { time: 'dawn', fires: 0 });
    lens(v, 1, () => {
      if (wh) { S.tent(-70, 234, 0.9, 0); S.tent(420, 234, 1, 0); for (let n = 0; n < 60; n++) oval(-500 + n * 24, 236 + RN[n] * 60, 40, 7, 'rgba(255,250,236,.34)'); for (let n = 0; n < 420; n++) { const y = 230 + RN[n] * 78, k = (y - 210) / 60; oval(-300 + ((n * 97) % 1000), y, 3 * k + 0.8, 1.5 * k + 0.4, '#fffdf4'); } for (const [w, x, k] of [['man2', 330, 0.8], ['woman', 366, 0.78]]) person(w, x, 238, { k, lean: 0.9, h1: [36, -18], face: -1 }); }
      else for (let n = 0; n < 70; n++) { const x = -200 + n * 12 + RN[n] * 8, y = 236 + RN[n + 70] * 34; for (const u of [-4, 0, 4]) limb([[x + u, y], [x + u * 1.9 + Math.sin(now + n) * 0.8, y - 10 - Math.abs(4 - u)]], n % 2 ? '#7f9455' : '#93a562', 1.7); const t = 0.6 + 0.4 * Math.sin(now * 2 + n); oval(x + 7.4, y - 10, 1.4, 1.7, `rgba(244,252,255,${t})`); }
      const b = p.bend, l = p.lift, X = p.x; if (wh) { person('mother', X, 254, { k: 1, lean: 0.95 * b, nod: 0.15 * b, h1: [lerp(8, 34 + Math.sin(now * 3) * 3, b), lerp(-42, -10, b)], h2: [lerp(4, 24, b), lerp(-42, -22, b)] }); jar(X + 52, 256, 0.62); person('boy', X + 84, 256, { k: 0.56, face: -1, lean: 0.7, h1: [22, -12] }); }
      else { jar(X + lerp(18, 13, l), 258 - lerp(20, 44, l), 0.7); person('mother', X, 258, { k: 1, step: s < 3 && X < 204 ? now * 4 : null, nod: lerp(0.22, 0.34, l), h1: [lerp(24, 22, l), lerp(-34, -50, l)], h2: [lerp(8, 24, l), lerp(-30, -58, l)], breath: br(now) }); }
    });
  };
  const meet = ({ now, p, s, B }) => {
    const v = cam(p, now); J.jericho(v, now, { time: 'dusk', men: 0, cord: 1, open: 0 });
    lens(v, 1, () => { radiant(300, WF + 8, now); glow(p.x + 10, WF - 20, 70, 0.22, '255,232,176'); if (p.bow > 0.03) bowing('joshua', p.x, WF + 10, p.bow); else person('joshua', p.x, WF + 10, { k: 1, step: s < 3 && B.p.x > 170 && B.at.startsWith('约书亚没有') ? now * 4.4 : null, h1: B.at.startsWith('你是站在') ? [30, -62] : undefined, breath: br(now) }); });
  };

  /** 耶利哥的王宫 */
  const palace = ({ now, p }) => {
      const v = cam(p, now); S.wash(['#4a2f4c', '#7a4a4c', '#a86a4c'], -120, 230);
      lens(v, 0.6, () => { box(-1500, -300, 3400, 520, '#8a5a48'); for (let n = -8; n < 14; n++) { box(n * 110 + 10, 40, 26, 190, '#a87050'); box(n * 110 + 4, 34, 38, 9, '#c98f62'); box(n * 110 + 4, 212, 38, 14, '#c98f62'); if (n % 2) { box(n * 110 + 62, 84, 34, 56, '#e9a870', 2); for (const u of [10, 22]) box(n * 110 + 62 + u, 84, 3, 56, '#8a5a48'); } } box(-1500, 16, 3400, 12, '#c98f62'); for (let n = -30; n < 50; n++) poly([[n * 32, 28], [n * 32 + 16, 40], [n * 32 + 32, 28]], n % 2 ? '#6a3f7a' : '#e0a040'); });
      lens(v, 1, () => {
        flat(226, '#6b4038'); for (let n = -10; n < 20; n++) limb([[n * 70, 228], [n * 70 - 40, 330]], 'rgba(40,20,26,.25)', 2); poly([[40, 236], [330, 236], [350, 262], [10, 262]], '#8c3a4a'); limb([[22, 256], [344, 256]], '#e0a040', 2);
        box(270, 220, 150, 18, '#a87050', 2); box(270, 218, 150, 5, '#d9a36a', 2); box(322, 122, 44, 98, '#5a2f5c', 4); box(326, 128, 36, 80, '#7a4a7c', 3); oval(344, 120, 24, 8, '#e0a040'); box(304, 190, 56, 12, '#e0a040', 2);
        for (const x of [250, 420]) { limb([[x, 236], [x, 176]], '#3a2420', 4); blaze(x, 176, 14, 22, now); }
        person('cguard', 392, 222, { k: 0.96, face: -1 }); const l = p.lean; person('jericho', 330, 220, { k: 1, face: -1, sit: 1, seat: 28, lean: 0.42 * l, h1: [lerp(22, 38, l), lerp(-38, -56, l)], breath: br(now) });
        const kn = p.x > 146; person('runner', p.x, 246, kn ? { k: 0.96, sit: 1, seat: 20, lean: 0.35 + Math.sin(now * 5) * 0.03, nod: -0.25, h1: [30, -34], h2: [6, -14] } : { k: 0.96, step: now * 8, lean: 0.2, h1: [20, -58] });
      });
    };

  return {
    palace, palace2: palace,
    news({ now, p }) { const v = cam(p, now); J.jordan(v, now, { time: 'day', dry: 1 }); lens(v, 1, () => { for (let i = 0; i < 14; i++) { const u = un(i / 14 + now * 0.03), x = lerp(-260, 640, u); J.wee(x, 284 + (i % 3) * 8, 2, ['#c9b48a', '#a8543a', '#5a8a94', '#8f9a5a', '#a86a7a'][i % 5], now + i, { walk: 1, load: i % 4 === 0 }); } J.arkTeam(204, 258, now, { k: 0.56, go: 0 }); }); },
    /** 消息从山地传到海边 */
    relay({ now, p, s }) {
      const v = cam(p, now); S.sky('dusk', v, now, { sun: [330, 150, 20], hills: ['#7f5a80', '#64456a'] });
      lens(v, 1, () => {
        poly([[-1500, 420], [-1500, 190], [-120, 176], [60, 180], [240, 210], [420, 226], [560, 232], [760, 236], [860, 258], [900, 420]], '#8a6a5a'); for (let n = 0; n < 12; n++) J.olive(-280 + n * 66, 190 + n * 4.4, 0.5, 'dusk');
        box(846, 240, 1600, 500, '#5f5a86'); for (let n = 0; n < 18; n++) limb([[870 + RN[n] * 500, 250 + RN[n + 20] * 60], [894 + RN[n] * 500, 250 + RN[n + 20] * 60]], 'rgba(250,210,180,.5)', 1.8);
        J.town(20, 186, 1.05, { time: 'dusk', lit: 1 }); J.town(740, 240, 1.05, { time: 'dusk', lit: 1, c: '#c9a58a', d: '#a07c68' });
        person('hillking', 22, 158, { k: 0.62, nod: 0.3, h1: [10, -66], breath: br(now) }); person('seaking', 742, 212, { k: 0.62, face: -1, nod: 0.3, h1: [10, -66], breath: br(now) });
        const x = p.x, y = x < 240 ? lerp(196, 216, cl((x - 60) / 180)) : lerp(216, 246, cl((x - 240) / 380)); if (s < 3.1) person('runner', x, y + 4, { k: 0.72, step: now * 9, lean: 0.24, h1: [22, -58], h2: [-14, -52] }); else person('runner', x - 26, y + 8, { k: 0.72, sit: 1, seat: 20, lean: 0.4, h1: [30, -30] });
      });
    },
    ready({ now, p }) { const v = cam(p, now); J.gilgal(v, now, { time: 'day' }); lens(v, 1, () => { J.folk(-420, -20 + 30 * p.go, 236, 20, now, { k: 2, spears: 1, seed: 12 }); row([['eastman', 78, 0.92], ['spy1', 120, 0.95], ['reuben', 164, 0.95], ['simeon', 208, 0.95]].map(([w, x, k]) => [w, x, k, { h2: [15, -62] }]), F + 8, now); [[78, 0], [120, 3], [164, 0], [208, 3]].forEach(([x, d]) => { limb([[x + 14, F + 8 + d], [x + 14, F - 106]], '#8a5a34', 2.8); poly([[x + 9, F - 104], [x + 14, F - 122], [x + 19, F - 104]], '#d3d8da'); }); }); },
    edge, edge2: edge, told: edge, road, road2: road, quiet: camp('day'), healing: camp('dusk'), manna: morning, bare: morning, meet, meet2: meet,
    /** 亚伯拉罕看着满天的星 */
    abram({ now, p }) { const v = cam(p, now); S.sky('night', v, now, { sun: null }); lens(v, 1, () => { flat(222, '#3a3a5a'); S.tent(90, 236, 1.1, 1); above(224, F - 16, 0.5, now); person('abraham', 224, F + 2, { k: 1, nod: -0.3, h1: [24, -62], h2: [18, -58], breath: br(now) }); }); },
    /** 敲火石 */
    knap({ now, p }) {
      const v = cam(p, now); J.gilgal(v, now, { time: 'day' }); const q = Math.sin(now * 4.2), hit = Math.max(0, q);
      lens(v, 1, () => { rock(184, F + 8, 1, '#a8947f', '#8c7a6a'); poly([[216, 244], [226, 240], [240, 242], [236, 248]], '#4a4c56'); person('joshua', 186, F + 8, { k: 1, sit: 1, seat: 19, lean: 0.34, nod: 0.2, h2: [34, -33], h1: [32, -46 - 14 * hit] }); poly([[217, 208], [225, 204], [232, 212], [224, 219], [216, 216]], '#565a66'); limb([[219, 209], [225, 206]], '#9aa0ae', 1.4); oval(219, F + 8 - 53 - 14 * hit, 6, 5, '#a08c78');
        const m = Math.floor(3 + p.chips * 14); for (let n = 0; n < m; n++) { const x = 206 + RN[n] * 56, y = F + 9 + RN[n + 20] * 12; poly([[x, y], [x + 7, y - 3], [x + 10, y + 1]], n % 2 ? '#565a66' : '#7d8290'); } for (let n = 0; n < 3; n++) { const u = un(now * 0.67 + n * 0.1); if (u < 0.6) poly([[226 + u * 34 + n * 6, 212 + u * u * 90], [231 + u * 34 + n * 6, 210 + u * u * 90], [229 + u * 34 + n * 6, 216 + u * u * 90]], '#8d92a0'); }
      });
    },
    /** 四十年前，站在这片地的边上，掉头走了 */
    border({ now, p }) {
      const v = cam(p, now), t = p.turn; J.hills(v, now, { time: 'dusk', road: 0 }); lens(v, 1, () => { poly([[-1500, 222], [150, 222], [190, 420], [-1500, 420]], '#c49468'); S.dust(250, now, 0.12); const f = t > 0.4 ? -1 : 1, d = -46 * cl((t - 0.4) / 0.6); J.folk(-420 + d, 70 + d, 236, 20, now, { k: 2, face: f, walk: t > 0.4 && t < 0.99 ? 1 : 0, time: 'dusk', seed: 6 }); row([['elder', 60 + d, 0.92], ['man', 100 + d, 0.94], ['brother', 140 + d, 0.94]], 254, now, { face: f, step: t > 0.4 && t < 0.99 ? now * 4 : null, nod: f < 0 ? 0.2 : 0 }); person('joshua', 214, 254, { k: 0.96, face: t > 0.6 ? -1 : 1, h1: t > 0.5 ? [34, -66] : [8, -42], breath: br(now) }); });
    },
    sons({ now, p }) { const v = cam(p, now); J.gilgal(v, now, { time: 'day' }); lens(v, 1, () => { J.folk(170, 700, 232, 22, now, { k: 1.9, face: -1, seed: 15 }); row([['youth', 190, 0.95], ['spy2', 228, 0.96], ['spy1', 266, 0.95], ['judah', 304, 0.96], ['eastman', 342, 0.95]], F + 8, now, { face: -1 }); person('joshua', 112, F + 8, { k: 1, breath: br(now) }); }); },
    knives({ now, p }) {
      const v = cam(p, now); J.gilgal(v, now, { time: 'day', stones: 0, city: 0 });
      lens(v, 1, () => { oval(200, 262, 120, 9, 'rgba(90,60,34,.25)'); poly([[96, 232], [304, 232], [330, 262], [70, 262]], '#e9dcc0'); limb([[72, 259], [328, 259]], '#c9b48a', 2); for (let n = 0; n < 6; n++) put(116 + n * 33, 254, 1, () => { poly([[-5, 0], [-7, -10], [-1, -24], [6, -10], [5, 0]], '#5f6472'); poly([[-1, -24], [6, -10], [5, 0], [1, -4]], '#8b91a0'); limb([[-4, -10], [0, -14], [2, -8]], '#a9afbd', 1.2); }, 0.35 - n * 0.02); rock(352, 256, 0.8); });
    },
    knoll({ now, p }) {
      const v = cam(p, now); J.air(v, now, 'dusk'); lens(v, 0.55, () => { box(-1500, 200, 3400, 400, J.tone('#c4b27c', 'dusk')); J.farJericho(310, 206, 1.05, 'dusk', { lit: 1 }); for (let n = 0; n < 8; n++) S.palm(210 + n * 30, 212, 0.24, now); });
      lens(v, 1, () => { poly([[-1500, 236], [60, 232], [190, 236], [280, 264], [340, 420], [-1500, 420]], J.tone('#a88a5c', 'dusk')); person('joshua', 164, 238, { k: 1, breath: br(now) }); });
    },
    /** 一块大石头滚走了 */
    roll({ now, p }) { const v = cam(p, now); J.gilgal(v, now, { time: 'dawn', stones: 0 }); lens(v, 1, () => { const x = p.x, a = x / 40; limb([[-300, F + 13], [x - 20, F + 13]], 'rgba(96,60,44,.3)', 5); S.dust(F + 10, now, 0.12); oval(x, F + 14, 44, 5, 'rgba(70,40,34,.3)'); put(x, F - 28, 1, () => { oval(0, 0, 42, 41, '#8f8478'); poly([[-26, -20], [-8, -36], [16, -34], [4, -14]], '#a69a8c'); poly([[8, 8], [34, 2], [30, 24], [12, 32]], '#766c62'); limb([[-30, 6], [-14, 12], [-10, 28]], '#6a6058', 2.4); limb([[4, -14], [18, -6], [34, -12]], '#6a6058', 2.2); }, a); }); },
    /** 在埃及做砖的那些年 */
    slaves({ now, p }) {
      const v = cam(p, now); S.sky('fire', v, now, { sun: [300, 40, 20], hills: null });
      lens(v, 0.6, () => { box(-1500, 200, 3400, 400, '#a8663c'); for (let r = 0; r < 5; r++) for (let n = 0; n < 9 - r; n++) box(230 + n * 26 + r * 13, 190 - r * 13, 24, 12, (n + r) % 2 ? '#c98a58' : '#b87a4a'); });
      lens(v, 1, () => { flat(226, '#8f5434'); for (let n = 0; n < 24; n++) box(-300 + n * 34, 232 + (n % 3) * 9, 24, 8, '#a8683f', 1); [[70, 0], [130, 1], [196, 2]].forEach(([x, i]) => { for (let q = 0; q < 3; q++) box(x - 26 + (q === 2 ? 6 : 0), F - 72 - (q === 2 ? 10 : 0) + (q % 2) * 0, q === 2 ? 14 : 28 - q * 10, 10, q % 2 ? '#c98a58' : '#b87a4a', 1); person('slaver', x, F + 14, { k: 0.95, lean: 0.62, nod: 0.3, step: now * 2.6 + i, h1: [2, -70], h2: [-2, -66] }); }); person('taskmaster', 300, F + 12, { k: 1, face: -1, h1: [26, -84] }); limb([[270, F - 74], [262, F - 112]], '#5a3a28', 3.4); });
    },
    stand({ now, p, s }) {
      const v = cam(p, now); J.gilgal(v, now, { time: 'dawn', stones: 0 }); const u = p.up; lens(v, 1, () => { S.tent(214, 238, 1.35, 0, '#7a5a48', '#594034'); limb([[252, 250], [252, 158]], '#8a5a34', 4.6); person('mother', 352, F + 8, { k: 0.92, face: -1, h1: [16, -56], h2: [12, -54] }); person('youth', p.x, F + 12, { k: 0.95, sit: cl(1 - u * 1.6), seat: 14, lean: 0.12 + 0.2 * Math.sin(Math.PI * cl(u)), step: u > 0.65 && s < 3.3 ? now * 3.4 : null, h1: u < 0.65 ? [-6, -64] : [16, -84], h2: u < 0.65 ? undefined : [-18, -70], breath: br(now) }); });
    },
    /** 逾越节的晚上，月亮圆了 */
    feast({ now, p }) {
      const v = cam(p, now); J.gilgal(v, now, { time: 'night' });
      lens(v, 1, () => { glow(200, 236, 200, 0.42, '255,180,100'); const sit = (w, x, k, f, y = F + 12) => person(w, x, y, { k, face: f, sit: 1, seat: 9, legs: 'cross', nod: 0.05, h1: [30, -26], breath: br(now, x) }); sit('elder', 96, 0.95, 1); sit('mother', 130, 0.9, 1, F + 8); sit('man', 288, 0.94, -1); sit('woman2', 254, 0.9, -1, F + 8); box(158, 242, 74, 6, '#8a5a34', 2); for (const x of [164, 224]) box(x, 247, 4, 10, '#6b4530'); oval(180, 240, 12, 3.4, '#e6cf9a'); oval(180, 237, 11, 3.2, '#f0deb0'); oval(210, 240, 9, 3, '#8f4a2a'); S.oil(196, 241, 0.8, now); sit('boy', 176, 0.56, 1, F + 24); person('joshua', 330, F + 6, { k: 0.98, face: -1, sit: 1, seat: 9, legs: 'cross', breath: br(now) }); });
    },
    /** 四十年前那一夜，吃完就走 */
    flee({ now, p }) {
      const v = cam(p, now); S.sky('dark', v, now, { sun: null, hills: null }); lens(v, 0.7, () => { box(-1500, 206, 3400, 500, '#1f1a2e'); for (let n = -6; n < 12; n++) S.house(n * 92 + 10, 214, 1.3, n % 3 === 0 ? 0.7 : 0, '#4a3f58', '#39304a'); });
      lens(v, 1, () => { flat(228, '#2c2438'); box(24, 118, 92, 112, '#5a4a5a', 2); box(46, 140, 46, 90, '#ffcf82', 1); glow(70, 190, 120, 0.6); for (const x of [40, 90]) box(x, 134, 8, 96, '#8a3a30', 1); box(36, 126, 66, 10, '#8a3a30', 1); const X = p.x; person('man', X + 60, F + 6, { k: 0.98, step: now * 6.4, lean: 0.16, h1: [28, -58] }); S.oil(X + 92, F - 48, 0.9, now); person('woman', X, F + 6, { k: 0.92, step: now * 6.4 + 1, lean: 0.16 }); person('boy', X + 28, F + 10, { k: 0.52, step: now * 7.4, h1: [16, -92] }); oval(X - 10, F - 88, 13, 9, '#c9b48a'); person('elder', X - 46, F + 4, { k: 0.92, step: now * 6 + 2, lean: 0.2 }); });
    },
    food({ now, p }) {
      const v = cam(p, now); J.gilgal(v, now, { time: 'day', stones: 0 });
      lens(v, 1, () => { oval(200, 264, 130, 9, 'rgba(90,60,34,.25)'); poly([[90, 236], [310, 236], [336, 264], [64, 264]], '#c96a4c'); for (let n = 0; n < 5; n++) limb([[104 + n * 48, 237], [86 + n * 56, 263]], '#e6b070', 3); for (let n = 0; n < 4; n++) { oval(146, 250 - n * 5, 34, 7.4, n % 2 ? '#e2c48a' : '#f0d8a4'); for (let q = 0; q < 4; q++) oval(126 + q * 13 + n * 2, 249 - n * 5, 3, 1.2, '#b98a4c'); } poly([[214, 236], [286, 236], [274, 258], [226, 258]], '#a8543a'); oval(250, 236, 36, 8, '#7a3a28'); for (let n = 0; n < 60; n++) oval(222 + RN[n] * 56, 236 - RN[n + 60] * 9 * Math.sin(Math.PI * RN[n]), 3, 2, n % 3 ? '#d9a545' : '#b97e2c', RN[n + 9] * 3); for (let n = 0; n < 4; n++) { const u = un(now * 0.2 + n / 4); oval(250 + Math.sin(u * 5 + n) * 6, 226 - u * 34, 4 + u * 5, 3 + u * 4, `rgba(255,250,240,${0.25 * (1 - u)})`); } });
    },
    eat({ now, p }) { const v = cam(p, now); J.gilgal(v, now, { time: 'day' }); const b = p.bite; lens(v, 1, () => { person('mother', 150, F + 10, { k: 0.95, sit: 1, seat: 9, legs: 'cross', nod: 0.12, h1: [26, -22] }); person('boy', 206, F + 14, { k: 0.72, sit: 1, seat: 9, legs: 'cross', h1: [lerp(28, 15, b), lerp(-20, -56 + Math.sin(now * 6) * 1.2, b)], nod: 0.04 }); poly([[216, 238], [250, 238], [244, 252], [222, 252]], '#a8543a'); oval(233, 238, 17, 4, '#d9a545'); for (let n = 0; n < 6; n++) oval(214 + n * 7, F + 15 + (n % 3) * 3, 2, 1.4, '#d9a545'); }); },
    field({ now, p, s }) { const v = cam(p, now); J.air(v, now, 'day', { sun: [300, 30, 16] }); lens(v, 0.6, () => { box(-1500, 204, 3400, 400, '#d8b050'); for (let n = 0; n < 9; n++) S.palm(-160 + n * 80, 206, 0.3, now); }); lens(v, 0.8, () => { box(-1500, 216, 3400, 400, '#c99a3e'); S.wheat(-300, 760, 226, 34, now); }); lens(v, 1, () => { flat(238, '#b98f4a'); S.wheat(180, 900, 246, 62, now); person('boy', p.x + 46, 254, { k: 0.58, step: s < 3 ? now * 5 : null, h1: [30, -70] }); jar(p.x + 20, 236, 0.62); person('mother', p.x, 256, { k: 1, step: s < 3 ? now * 4 : null, h1: [24, -36], nod: -0.08 }); S.wheat(-400, 40, 270, 50, now); }); },
    wall({ now, p, s }) { const v = cam(p, now); J.jericho(v, now, { time: 'day', men: 5, cord: 1 }); lens(v, 1, () => { person('joshua', p.x, WF + 10, { k: 0.86, face: -1, nod: lerp(0, -0.34, p.look), step: s < 2.6 && B0(p) ? now * 4 : null, breath: br(now) }); }); },
    /** 烧不坏的荆棘，摩西光着脚 */
    bush({ now, p }) {
      const v = cam(p, now); waste(v, now, 'dusk'); lens(v, 1, () => { glow(290, 200, 170, 0.6, '255,190,100'); for (let n = 0; n < 9; n++) { const a = -Math.PI * (0.12 + n * 0.095); limb([[290, 252], [290 + Math.cos(a) * 24, 252 + Math.sin(a) * 34], [290 + Math.cos(a) * 46, 252 + Math.sin(a) * 66]], '#5a3a2a', 3.4); } blaze(290, 250, 74, 92, now); for (let n = 0; n < 16; n++) { const a = -Math.PI * (0.1 + (n / 16) * 0.8), r = 34 + (n % 3) * 13; oval(290 + Math.cos(a) * r, 246 + Math.sin(a) * r * 1.3, 6, 4, '#5f8a4a', a); } person('moses', 152, 254, { k: 1, lean: 0.24, nod: 0.24, h1: [16, -92], h2: [22, -86] }); for (const x of [100, 118]) { oval(x, 258, 9, 3, '#6b4530'); limb([[x - 4, 256], [x + 3, 253], [x + 6, 257]], '#a8743f', 1.6); } });
    },
    /** 解鞋带：两只脚 */
    sandal({ now, p }) {
      const v = cam(p, now); S.wash(['#7d4672', '#df7f58', '#f6c27a'], -160, 200);
      lens(v, 1, () => {
        flat(196, '#a8744c'); glow(420, 130, 260, 0.7, '255,236,186'); for (let n = 0; n < 40; n++) oval(-300 + RN[n] * 1000, 206 + RN[n + 40] * 100, 12, 3, 'rgba(90,50,36,.2)');
        const foot = (x, y, off, sk, cloth) => { limb([[x, -60], [x - 2, y - 26]], sk, 30); limb([[x, -80], [x + 1, 70]], cloth, 52); limb([[x - 26, 74], [x + 28, 74]], '#c9a26a', 6); limb([[x - 6, y - 14], [x + 22, y - 12], [x + 58, y - 6]], sk, 24); oval(x - 8, y - 12, 16, 14, sk); for (let q = 0; q < 4; q++) oval(x + 66 - q * 1.5, y - 14 + q * 5, 5, 4, sk); const ox = x + off * 118, oy = y + off * 24; const shoe = () => { limb([[ox - 20, oy + 3], [ox + 68, oy + 3]], '#6b4028', 9); const k = 1 - off * 0.7; limb([[ox + 44, oy], [ox + 40, oy - 22 * k], [ox + 30, oy]], '#8a5a34', 6); limb([[ox - 18, oy], [ox - 4, oy - 32 * k], [ox + 14, oy]], '#8a5a34', 6); if (off < 0.05) limb([[ox - 18, oy - 40], [ox + 14, oy - 34]], '#8a5a34', 5); else limb([[ox - 4, oy - 32 * k], [ox - 26, oy - 14], [ox - 32, oy + 2]], '#8a5a34', 4); }; shoe(); };
        foot(130, 214, p.b, '#8f5c3c', '#476136'); foot(196, 244, p.a, '#a56b45', '#5f7f4a');
        // 手：先解前面一只
        const t = p.a < 0.98 ? [196 + 24 + p.a * 104, 244 - 34 + p.a * 20] : [130 + 24 + p.b * 104, 214 - 34 + p.b * 20]; const done = p.b > 0.98; if (!done) { limb([[t[0] + 120, -70], [t[0] + 60, 90], [t[0], t[1]]], '#a56b45', 22); limb([[t[0] + 122, -80], [t[0] + 84, 26]], '#5f7f4a', 42); oval(t[0], t[1], 13, 12, '#a56b45'); for (let q = 0; q < 3; q++) limb([[t[0] - 4, t[1] + q * 5 - 3], [t[0] - 15, t[1] + 5 + q * 5]], '#a56b45', 6); }
      });
    },
    last({ now, p }) { const v = cam(p, now); J.jericho(v, now, { time: 'dusk', men: 2, cord: 1, open: 0 }); lens(v, 1, () => { glow(330, WF - 60, 170, 0.6, '255,232,176'); person('joshua', 168, WF + 10, { k: 1, face: -1, nod: -0.1, breath: br(now) }); for (const x of [196, 214]) { oval(x, WF + 14, 9, 3, '#6b4028'); limb([[x - 5, WF + 12], [x + 1, WF + 8], [x + 6, WF + 13]], '#8a5a34', 1.6); } }); },
  };
};
const B0 = (p) => p.x > 131 && p.x < 155;
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
