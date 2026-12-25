// 《路加福音》第 9 章，「讲成故事」的写法：跟着安得烈走。他总是被叫做「彼得的兄弟」：空着手出门，手里的饼掰不完，山上没有叫他，孩子的病他治不好，最后面向耶路撒冷，没有回头。
// 耶稣只画光。布景在 gospel-stage.js，王宫、草地上的人、上山的路、山顶、撒玛利亚的村子和犁地写在这里；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, HILL, LIGHT, gospelStage } from './gospel-stage.js';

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
/** 还在走就迈步 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);
const wrap = (n) => ((n % 1) + 1) % 1;

const C0 = { cx: 200, cy: 150, z: 1 };
const { START, BEATS: ROWS } = visits({
  meet: { ...C0, x: 60 }, ring: { ...C0, give: 0, drop: 0 }, doorway: { ...C0, shake: 0, x: 190 }, sick: { ...C0, u: 0 }, palace: { ...C0, talk: 0, up: 0 },
  back: { ...C0 }, meadow: { ...C0, sit: 0, ask: 0, pour: 0, bread: 0, x: 262, done: 0 }, serve: { ...C0, x: -40, end: 0 }, hill: { ...C0, ask: 0, pt: 0, dim: 0 },
  beam: { ...C0, u: 0 }, two: { ...C0, u: 0 }, world: { ...C0, u: 0 }, glory: { ...C0, u: 0 }, climb: { ...C0, u: 0 }, top: { ...C0, lit: 0, men: 0, wake: 0, cloud: 0, gone: 0 },
  foot: { ...C0, fit: 0, try: 0, down: 0, cry: 0, hide: 0, heal: 0, hug: 0 }, talk: { ...C0, x: 0, argue: 0, kid: 0, low: 0 }, other: { ...C0, u: 0 },
  jeru: { ...C0, u: 0 }, village: { ...C0, u: 0, fire: 0, turn: 0 }, way: { ...C0, a: 0, b: 0, c: 0 }, fox: { ...C0 }, plow: { ...C0, u: 0 }, last: { ...C0, u: 0 }, many: { ...C0, u: 0 },
}, [
  ['安得烈走到哪里', 'meet', 6, { x: 150, cx: 200, cy: 154, z: 1.3 }],
  ['耶稣把十二个门徒叫到一起', 'ring', 8, { give: 1, cx: 200, cy: 150, z: 1 }],
  ['路上什么都不要带', 'ring', 7, { give: 0, drop: 1, cx: 126, cy: 184, z: 2.3 }],
  ['哪座城不接待他们', 'doorway', 7, { shake: 1, cx: 200, cy: 170, z: 1.5 }],
  ['他们空着两只手，一村一村地走', 'sick', 8, { u: 1, cx: 200, cy: 184, z: 1.8 }],
  ['这些事传进了加利利的王宫', 'palace', 6, { cx: 200, cy: 146, z: 0.95 }],
  ['有人说是约翰从死人中复活了', 'palace', 7, { talk: 1, cx: 116, cy: 160, z: 1.6 }],
  ['约翰我已经砍了头', 'palace', 7, { talk: 0, up: 1, cx: 300, cy: 150, z: 1.6 }],
  ['门徒回来了，一个抢着一个', 'back', 7, { cx: 214, cy: 156, z: 1.25 }],
  ['耶稣带着他们，悄悄退到伯赛大', 'meadow', 7, { cx: 190, cy: 150, z: 0.95 }],
  ['请让人群散了吧', 'meadow', 6, { ask: 1, cx: 276, cy: 152, z: 1.7 }],
  ['安得烈把篮子翻了个底朝天', 'meadow', 7, { pour: 1, cx: 224, cy: 190, z: 2.1 }],
  ['让他们一组一组地坐下', 'meadow', 7, { sit: 1, ask: 0, cx: 130, cy: 150, z: 0.9 }],
  ['耶稣拿起饼和鱼', 'meadow', 7, { bread: 1, cx: 306, cy: 156, z: 2 }],
  ['安得烈捧着一块饼', 'serve', 8, { x: 82, cx: 118, cy: 186, z: 2.1 }],
  ['他走完第一组', 'serve', 8, { x: 330, cx: 290, cy: 160, z: 1.2 }],
  ['大家都吃饱了', 'serve', 7, { x: 270, end: 1, cx: 200, cy: 164, z: 1.05 }],
  ['有一次，耶稣独自祷告', 'hill', 7, { cx: 250, cy: 146, z: 1.1 }],
  ['这个好回答', 'hill', 6, { ask: 1, cx: 150, cy: 160, z: 1.5 }],
  ['那你们呢，你们说我是谁', 'hill', 6, { ask: 0, cx: 220, cy: 152, z: 0.95 }],
  ['「是上帝的基督。」开口的', 'hill', 7, { pt: 1, cx: 206, cy: 170, z: 2 }],
  ['耶稣吩咐他们不要告诉任何人', 'hill', 7, { dim: 1, cx: 200, cy: 148, z: 1.15 }],
  ['谁想跟在我后面', 'beam', 8, { u: 1, cx: 200, cy: 156, z: 1.3 }],
  ['谁想保住自己的性命', 'two', 8, { u: 1, cx: 200, cy: 158, z: 1.2 }],
  ['有一个人，粮仓是他的', 'world', 8, { u: 1, cx: 200, cy: 156, z: 1.15 }],
  ['谁把他和他的话当作可耻的', 'glory', 7, { u: 1, cx: 200, cy: 140, z: 1 }],
  ['过了大约八天，耶稣上山去', 'climb', 6, { u: 0.35, cx: 190, cy: 150, z: 1.05 }],
  ['安得烈和另外八个人留在山脚下', 'climb', 8, { u: 1, cx: 110, cy: 158, z: 1.7 }],
  ['山上，三个人困得睁不开眼', 'top', 6, { cx: 120, cy: 184, z: 1.8 }],
  ['耶稣正祷告着，脸的样子变了', 'top', 7, { lit: 1, cx: 270, cy: 146, z: 1.4 }],
  ['有两个人在荣光里同他说话', 'top', 7, { men: 1, cx: 270, cy: 150, z: 1.1 }],
  ['三个人一下子清醒了', 'top', 8, { wake: 1, cx: 170, cy: 160, z: 1.35 }],
  ['话没有说完，一朵云罩了下来', 'top', 7, { cloud: 1, cx: 200, cy: 150, z: 0.95 }],
  ['这是我的儿子，我所拣选的', 'top', 7, { gone: 1, cx: 170, cy: 156, z: 1.6 }],
  ['声音过去了，只剩下耶稣', 'top', 7, { cloud: 0, lit: 0, cx: 220, cy: 148, z: 1 }],
  ['山脚下，有个父亲带来了', 'foot', 7, { fit: 1, cx: 210, cy: 180, z: 1.7 }],
  ['九个人都试过了', 'foot', 8, { try: 1, cx: 214, cy: 210, z: 2.3 }],
  ['第二天，耶稣下了山', 'foot', 7, { try: 0, fit: 0, down: 1, cry: 1, cx: 230, cy: 150, z: 0.98 }],
  ['我求过你的门徒把它赶出去', 'foot', 6, { hide: 1, cx: 96, cy: 172, z: 2.2 }],
  ['唉，这不信又扭曲的世代啊', 'foot', 6, { cry: 0, cx: 300, cy: 154, z: 1.6 }],
  ['孩子正走过来，又给摔在', 'foot', 8, { fit: 0.2, heal: 1, cx: 270, cy: 184, z: 1.8 }],
  ['父亲抱着孩子，抱了很久', 'foot', 7, { fit: 0, hug: 1, cx: 212, cy: 184, z: 2.4 }],
  ['人人都在惊奇。耶稣却对门徒', 'talk', 7, { x: 40, cx: 230, cy: 150, z: 1.05 }],
  ['过后他们争了起来', 'talk', 7, { argue: 1, x: 90, cx: 196, cy: 158, z: 1.5 }],
  ['他领过一个小孩子来', 'talk', 7, { argue: 0, kid: 1, cx: 300, cy: 176, z: 1.9 }],
  ['孩子抬头看着这一圈大人', 'talk', 7, { low: 1, cx: 268, cy: 196, z: 2.4 }],
  ['门徒约翰说，他们看见有个人', 'other', 7, { u: 1, cx: 210, cy: 160, z: 1.4 }],
  ['他被接上去的日子快到了', 'jeru', 8, { u: 1, cx: 210, cy: 148, z: 0.95 }],
  ['他派人先进了撒玛利亚人', 'village', 7, { u: 1, cx: 230, cy: 156, z: 1.2 }],
  ['雅各和约翰火了', 'village', 6, { fire: 1, cx: 130, cy: 156, z: 1.8 }],
  ['耶稣转过身来，责备了他们', 'village', 7, { fire: 0, turn: 1, cx: 110, cy: 154, z: 1.2 }],
  ['路上，有个人追上来', 'way', 6, { a: 1, cx: 190, cy: 158, z: 1.4 }],
  ['狐狸有洞，天上的飞鸟有窝', 'fox', 8, { cx: 200, cy: 154, z: 1.15 }],
  ['他又对另一个人说', 'way', 7, { b: 1, cx: 332, cy: 176, z: 1.55 }],
  ['第三个人说：', 'way', 7, { c: 1, cx: 330, cy: 158, z: 1.4 }],
  ['手扶着犁又往后看的人', 'plow', 8, { u: 1, cx: 290, cy: 166, z: 1.15 }],
  ['安得烈走在队伍中间', 'last', 8, { u: 1, cx: 200, cy: 158, z: 1.5 }],
  ['走着走着，耶稣又停下来', 'many', 8, { u: 1, cx: 200, cy: 150, z: 0.95 }],
]);
export const BEATS = ROWS;

const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const MORE = {
  fatherb: { ...GOSPEL_FOLK.fatherb, wrap: '#e6d3a8', band: '#8a5a34' }, // 和安得烈站在一起，加一块头巾才分得开
  oldsick: robe(FOLK.elder, '#cfc3a6', '#a99d80', { wrap: undefined }), owner: robe(FOLK.laban, '#7a3f8f', '#5c2e6d', { wrap: undefined, turban: '#f0d9a0', edge: '#f4cf7d', sash: '#f0b451' }), courtier: robe(FOLK.potiphar, '#3f7f8a', '#2e606a', { sash: '#f0b451' }), courtier2: robe(FOLK.wiseman, '#7a4f3f', '#5c392c', { turban: '#e6d8b4' }),
  follow1: robe(FOLK.philip, '#d0a03f', '#a67d2c', { sash: '#7a2f3a' }), follow2: robe(FOLK.brother2, '#5f6a7a', '#48515e', { beard: undefined, sash: '#c9b48a' }), follow3: robe(FOLK.brother, '#a8543f', '#82402f', { wrap: '#ecd9b0', band: '#82402f' }),
  bearer: robe(FOLK.man, '#8a9a6a', '#697850', { sash: '#6b4a30' }), clutch: robe(FOLK.lot, '#9a7a4a', '#775d36', {}), stranger: robe(FOLK.brother2, '#c98a4a', '#a06c36', { turban: '#e9dcc0' }), samwoman: robe(FOLK.woman, '#c0744a', '#985835', { wrap: '#f0c9a8', band: '#985835' }), samold: robe(FOLK.elder, '#8f6a4a', '#6e5037', { wrap: '#e6cba6', band: '#985835' }), plowman: robe(FOLK.brother, '#b88f4f', '#927038', { gown: 0, turban: '#e6d8b4' }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, jar, oil, rock, ridge, tree, bush } = S, { tone, jesus, go, olive } = X, { crowd, little, loaf, block, pillar } = X.A;
  const rim = (a) => ({ rim: 0.6 * a, rimC: LIGHT.rim }), br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, cross = { legs: 'cross', sit: 1, seat: 10 };
  const NINE = ['philipg', 'bartholomew', 'levi', 'thomas', 'jamesalph', 'thaddaeus', 'simonz', 'judas'];
  const bundle = (x, y, k = 1) => put(x, y, k, () => { oval(0, -9, 15, 10, '#b98a5a'); limb([[-5, -17], [0, -22], [6, -17]], '#8a6034', 4); limb([[-13, -6], [12, -12]], '#8a6034', 2); });

  /** 一座山，路弯弯地上去。at(t) 是路上的点 */
  const WAY = [[250, 226], [330, 206], [262, 178], [334, 150], [292, 122], [318, 96]], at = (t) => { const u = cl(t) * (WAY.length - 1), i = Math.min(WAY.length - 2, Math.floor(u)), k = u - i; return [lerp(WAY[i][0], WAY[i + 1][0], k), lerp(WAY[i][1], WAY[i + 1][1], k)]; };
  const mount = (time) => { poly([[90, 232], [170, 190], [214, 146], [262, 112], [296, 70], [322, 62], [350, 84], [386, 120], [440, 160], [520, 200], [620, 232]], tone('#7f8f6a', time)); poly([[322, 62], [350, 84], [386, 120], [440, 160], [520, 200], [620, 232], [400, 232], [352, 160]], tone('#66755a', time)); limb(WAY.map((q) => q), tone('#d3bd8f', time), 4); for (let n = 0; n < 9; n++) bush(190 + RN[n] * 260, 200 + RN[n + 9] * 24, 0.5, tone('#5f7350', time)); };
  const plain = (time, v, now) => { sky(time, v, now, { sun: time === 'dusk' ? [70, 140, 20] : time === 'dawn' ? [70, 140, 20] : [80, 30, 16], hills: [tone('#a3a090', time), tone('#8f9474', time)], y: 184 }); };

  const palaceBack = (v, now) => { S.wash(['#5c2f42', '#7d4450', '#94604f']); lens(v, 0.8, () => { for (let n = -5; n < 9; n++) { const x = n * 96 + 30; box(x - 26, 40, 52, 130, '#3a2234', 26); box(x - 21, 46, 42, 124, '#26244f', 22); for (let q = 0; q < 5; q++) oval(x - 14 + RN[q + n + 20] * 30, 58 + RN[q + n + 40] * 60, 1, 1, '#f1ecd8'); } for (let n = -5; n < 10; n++) pillar(n * 96 - 18, 214, 236, 22, '#c98a5a'); }); lens(v, 1, () => { X.A.paving(224, '#7a4a44', 'day', 70); poly([[40, 238], [420, 238], [460, 290], [0, 290]], '#8f2f3f'); limb([[34, 246], [426, 246]], '#f0b451', 2); box(262, 208, 1400, 34, '#a8705a'); limb([[262, 209], [1600, 209]], '#e0b060', 3); }); };

  const top = ({ now, p }) => {
    const v = cam(p, now), L = p.lit, C = p.cloud; sky('night', v, now, { sun: null, hills: ['#2f3566', '#262b56'], y: 210 }); lens(v, 0.4, () => { ridge(228, 20, '#1f2450', 0.02, 2); for (let n = 0; n < 8; n++) oval(-180 + n * 110, 222 + (n % 3) * 8, 80, 9, 'rgba(150,160,214,.2)'); });
    lens(v, 1, () => {
      poly([[-1600, 420], [-300, 300], [-40, 256], [60, 244], [160, 240], [260, 236], [350, 240], [440, 256], [700, 300], [1900, 420], [1900, 1200], [-1600, 1200]], '#4a5070'); poly([[160, 240], [260, 236], [350, 240], [330, 250], [190, 252]], '#646b8c'); rock(30, 252, 1.1, '#6b7092', '#4f5476'); rock(392, 252, 1, '#6b7092', '#4f5476'); for (let n = 0; n < 24; n++) limb([[-20 + RN[n] * 440, 262 + RN[n + 30] * 30], [-18 + RN[n] * 440, 255 + RN[n + 30] * 30]], '#7a80a4', 1.6);
      const jx = 280; if (L > 0.02) { glow(jx, 170, 260, 0.55 * L, '255,246,220'); for (let n = 0; n < 10; n++) { const t = (n / 10) * 6.283 + 0.2, r = 90 + (n % 2) * 26 + Math.sin(now * 1.5 + n) * 5; poly([[jx, 184], [jx + Math.cos(t - 0.05) * r, 184 + Math.sin(t - 0.05) * r * 0.95], [jx + Math.cos(t + 0.05) * r, 184 + Math.sin(t + 0.05) * r * 0.95]], `rgba(255,248,222,${0.13 * L})`); } }
      const men = p.men * (1 - p.gone); if (men > 0.02) { const off = 1 - p.men, rise = -30 * p.gone; fade(men, () => { for (const [w, x, f] of [['mosesold', jx - 62, 1], ['elijah', jx + 62, -1]]) { glow(x, 180, 84, 0.7, '255,246,214'); person(w, x + f * -20 * off, 244 + rise, { face: f, breath: br(now, x), h1: [24, -56 + Math.sin(now * 1.6 + x) * 2], rim: 1, rimC: '255,250,226' }); } }); }
      X.light(jx, 246, now, { h: L > 0.3 ? 112 : 106, bright: 1 + 0.6 * L }); if (L > 0.02) X.light(jx, 246, now, { h: 112, a: L, bright: 1.4, c: ['236,242,255', '246,249,255', '255,255,255', '255,255,255', '255,255,255'] });
      const w = p.wake, fear = C; [['james', 66], ['john', 104], ['peter', 146]].forEach(([n, x], i) => { const st = i === 2 && w > 0.5, nodz = Math.sin(now * 0.9 + i) * 0.03; if (st && fear < 0.5) person(n, x, 252, { h1: [30, -62 + Math.sin(now * 3) * 4], h2: [22, -70], lean: 0.08, breath: br(now), ...rim(1) }); else person(n, x, 256, { ...cross, lean: lerp(0.42, fear > 0.3 ? 0.5 : -0.08, w) * (i === 1 && w < 0.5 ? -0.5 : 1), nod: lerp(0.55, fear > 0.3 ? 0.5 : -0.12, w) + nodz, h1: fear > 0.3 ? [16, -56] : [20, -16], h2: fear > 0.3 ? [10, -58] : [16, -14], ...rim(w) }); });
      if (C > 0.02) { for (let n = 0; n < 22; n++) { const x = -60 + n * 26 + Math.sin(now * 0.4 + n) * 9, y = lerp(-60, 120 + (n % 5) * 34, C) + Math.sin(now * 0.6 + n * 2) * 4; oval(x, y, 62, 28, `rgba(226,230,250,${0.24 * C})`); } glow(210, 96, 240, 0.6 * C * p.gone, '255,246,214'); }
    });
    if (p.gone > 0.02) lens(v, 1, () => S.above(200, 214, 0.8 * p.gone * C, now));
  };

  const foot = ({ now, p }) => {
    const v = cam(p, now); plain('day', v, now); lens(v, 0.6, () => { put(150, 22, 0.95, () => mount('day')); }); lens(v, 0.85, () => { flat(222, '#a8a866'); if (p.down > 0.05) crowd(200, 560, 226, Math.round(26 * p.down), now, { k: 1, seed: 11, spread: 8, face: -1 }); });
    lens(v, 1, () => {
      flat(232, '#c0b478'); for (let n = 0; n < 60; n++) { const x = -600 + RN[n] * 1600, y = 242 + RN[n + 70] * 60; limb([[x, y], [x + Math.sin(now + n) * 1.4, y - 7]], n % 2 ? '#94994e' : '#d6cd94', 1.7); } tree(-60, 240, 1.3, '#6f8a56', '#5c7547');
      NINE.slice(0, 5).forEach((w, i) => person(w, [8, 40, 60, 96, 126][i], 240 - (i % 2) * 5, { breath: br(now, i), nod: 0.16 + 0.12 * p.try, h1: i === 1 ? [10, -70] : undefined }));
      const jx = lerp(470, 334, p.down); if (p.down > 0.02) { for (const [w, u] of [['peter', 34], ['john', 62], ['james', 90]]) person(w, jx + u, 244 + (u % 4) * 2, { face: -1, step: p.down < 0.97 ? now * 5 + u : null }); jesus(jx, 250, now, { lean: -0.2 * p.heal, to: [246, 214], grip: p.heal * (1 - p.hug) }); }
      const f = p.fit > 0.45, F = f ? Math.sin(now * 16) : 0, hug = p.hug > 0.45, fx = 236; const hl = p.heal;
      // 孩子：发作时倒在地上，好了坐起来，最后在父亲怀里
      if (hug) { X.kneel('fatherb', 226, 260, { lean: 0.2, nod: 0.36, h1: [30, -44], h2: [26, -52], ...rim(0.7) }); person('boy', 252, 262, { k: 0.7, face: -1, sit: 0, lean: 0.14, nod: 0.24, h1: [28, -84], h2: [24, -76], ...rim(0.7) }); }
      else { const cryy = p.cry > 0.4; if (cryy) person('fatherb', 200, 256, { h1: [28, -100 + Math.sin(now * 5) * 4], h2: [20, -92 - Math.sin(now * 5) * 4], lean: 0.06 }); else X.kneel('fatherb', 184, 262, { lean: 0.36, nod: 0.2, h1: [30, -26 + F], h2: [26, -20 - F] });
        const lie = f || (hl > 0.02 && hl < 0.6); if (lie) put(0, 0, 1, () => { X.lying('boy', 244 + F, 258, { k: 0.74, h1: [24 + F * 3, -56], h2: [-16 - F * 3, -60] }); }); else person('boy', p.down > 0.4 && hl < 0.5 ? 244 : 250, 258, { k: 0.74, face: hl > 0.6 ? 1 : p.down > 0.4 ? 1 : -1, nod: hl > 0.6 ? -0.12 : 0.3, breath: br(now), ...rim(hl) }); }
      const tr = p.try; person('andrew', lerp(150, 214, tr), 250 + 2 * tr, tr > 0.5 ? { sit: 1, seat: 22, legs: 'cross', lean: 0.42, nod: 0.26, h1: [32, -14 + Math.sin(now * 2) * 1.2], h2: [28, -10] } : { h1: p.hide > 0.3 ? [9, -48] : undefined, h2: p.hide > 0.3 ? [14, -47] : undefined, nod: 0.12 + 0.36 * p.hide, breath: br(now, 6) });
    });
  };

  const talk = ({ now, p, B }) => {
    const v = cam(p, now); X.road(v, now, { time: 'day' }); lens(v, 1, () => {
      const st = going(p, B, 'x', now, 5), o = p.x, A = p.argue > 0.4, q = Math.sin(now * 3.4), kid = p.kid; const jx = 320 + (o - 90) * 0.7;
      [['simonz', -30], ['thaddaeus', 2], ['levi', 34]].forEach(([w, u], i) => person(w, u + o * 0.7, 244 + (i % 2) * 5, { step: st && st + i, breath: br(now, i), h1: A && i === 1 ? [30, -64 + q * 5] : undefined }));
      person('peter', 84 + o * 0.7, 250, { face: 1, step: st, h1: A ? [18, -66 - q * 3] : undefined, h2: A ? [8, -60] : undefined, nod: kid > 0.5 ? 0.12 : 0 }); person('james', 128 + o * 0.7, 246, { face: A ? -1 : 1, step: st && st + 2, h1: A ? [32, -66 + q * 6] : undefined }); person('john', 158 + o * 0.7, 252, { face: A ? -1 : 1, step: st && st + 3, h1: A ? [24, -52 - q * 4] : undefined });
      jesus(jx, 250, now, { lean: kid > 0.3 ? -0.14 : 0.1, to: [286, 222], grip: kid });
      if (kid > 0.03) { const u = ramp(kid, 0, 0.85), low = p.low > 0.5; person('child', lerp(480, 292, u), 258, { k: 0.68, face: u < 0.95 ? -1 : low ? -1 : -1, step: u < 0.95 ? now * 7 : null, nod: -0.3, breath: br(now), ...rim(1) }); person('thomas', 372, 246, { face: -1, nod: 0.16 }); person('judas', 400, 250, { face: -1, nod: 0.12 }); }
      const L = p.low; if (L > 0.5) X.kneel('andrew', 246, 264, { lean: 0.1, nod: 0.02, h1: [24, -32], h2: [18, -30], ...rim(0.6) }); else person('andrew', lerp(262, 246, kid) + (kid > 0.02 ? 0 : (o - 90) * 0.7), 262, { step: kid > 0.02 && kid < 0.97 ? now * 5 : st, face: 1, nod: A ? 0.26 : 0.1, h1: A ? [11, -64] : undefined });
    });
  };

  const way = ({ now, p }) => {
    const v = cam(p, now); X.road(v, now, { time: 'dusk' }); lens(v, 1, () => {
      S.house(520, 236, 1.2, 1, '#a8845f', '#8a6a4c'); jesus(238, 252, now, { lean: 0.05 }); person('peter', 160 + 0, 246, { breath: br(now) }); person('john', 186, 250, { breath: br(now, 2) }); person('andrew', 132, 254, { breath: br(now, 4) }); person('james', 104, 246, { breath: br(now, 5) });
      if (p.b < 0.5 && p.c < 0.5) { const u = ramp(p.a, 0, 0.8); person('follow1', lerp(20, 206, u), 262, { step: u < 0.98 ? now * 8 : null, lean: u < 0.98 ? 0.2 : 0.04, h1: [30, -70 + Math.sin(now * 3) * 3], ...rim(u) }); }
      else if (p.c < 0.5) person('follow2', 292, 258, { face: -1, nod: 0.3, h1: [20, -44], h2: [16, -42], breath: br(now), ...rim(0.7) });
      if (p.b > 0.5 && p.c < 0.5) { limb([[330, 244], [420, 244]], '#6b4a32', 3); person('mourner', 402, 248, { nod: 0.4, face: -1, h1: [12, -66] }); person('mourner', 430, 252, { nod: 0.36, face: -1 }); X.A.matt(356, 254, 0.9, 0, 'dusk'); poly([[322, 250], [330, 240], [384, 240], [392, 250]], '#efe6d2'); for (const x of [340, 356, 372]) limb([[x, 241], [x - 1, 249]], '#c9bda4', 1.4); }
      if (p.c >= 0.5) { person('follow3', 304, 258, { face: -1, breath: br(now), h1: [22, -46], h2: [-20, -70 + Math.sin(now * 3) * 2], ...rim(0.7) }); person('woman2', 452, 250, { face: -1, h1: [24, -98 + Math.sin(now * 5) * 6] }); person('child', 424, 254, { k: 0.66, face: -1, h1: [20, -100 + Math.sin(now * 6) * 6] }); }
    });
  };

  const ox = (x, y, k, now, go = 0, c = '#a8714a', d = '#865636') => put(x, y, k, () => { const q = go ? Math.sin(now * 4) * 5 : 0; for (const [u, w] of [[-24, d], [18, d], [-17, c], [25, c]]) limb([[u, -26], [u + (w === c ? q : -q), -2]], w, 7); oval(0, -36, 34, 15, c); oval(18, -44, 14, 11, c); poly([[24, -52], [40, -54], [54, -40], [48, -31], [30, -32]], c); oval(50, -36, 6, 5, '#d8b08c'); limb([[36, -54], [38, -64], [46, -67]], '#efe3c8', 3); limb([[-33, -40], [-40, -20]], d, 3); });

  return named(START, {
    top, foot, talk, way,
    meet({ now, p, B }) {
      const v = cam(p, now); X.lake(v, now, { time: 'day', boat: 1, nets: 1 }); lens(v, 1, () => { const st = going(p, B, 'x', now, 5); person('peter', p.x + 44, 252, { step: st, h1: [12, -50] }); person('andrew', p.x, 256, { step: st && st + 2 }); person('zebedee', 276, 250, { face: -1, breath: br(now), h1: [26, -58 + Math.sin(now * 2) * 2] }); person('hired2', 308, 254, { face: -1, breath: br(now, 2), h1: [36, -70 + Math.sin(now * 2.4) * 3] }); });
    },
    ring({ now, p }) {
      const v = cam(p, now); X.town(v, now, { time: 'dawn', open: 1 }); lens(v, 1, () => { [['peter', 178, 244, 1], ['james', 144, 244, 1], ['philipg', 78, 244, 1], ['john', 276, 244, -1], ['levi', 308, 246, -1], ['thomas', 340, 244, -1], ['simonz', 374, 246, -1], ['bartholomew', 46, 246, 1]].forEach(([w, x, y, f], i) => person(w, x, y, { face: f, breath: br(now, i), h1: [23, -46], h2: [19, -44], ...rim(0.5) })); jesus(226, 252, now, { bright: 1.1 + 0.3 * p.give, to: [150, 206], grip: p.give, to2: [292, 204], grip2: p.give });
        const d = p.drop; person('andrew', 120, 262, { lean: 0.5 * Math.sin(Math.PI * cl(d)), nod: 0.14, breath: br(now, 8), h1: d < 0.04 ? [24, -46] : [lerp(28, 14, d), lerp(-20, -40, d)], h2: d < 0.04 ? undefined : [lerp(24, 10, d), lerp(-18, -40, d)], ...rim(0.9) }); if (d > 0.02) bundle(152, lerp(236, 264, ramp(d, 0, 0.4)), 1.15); [['thaddaeus', 24, 262, 1], ['judas', 404, 262, -1], ['jamesalph', 344, 266, -1]].forEach(([w, x, y, f], i) => person(w, x, y, { face: f, breath: br(now, i + 3) })); });
    },
    /** 关着的门前，两个人把脚上的土跺掉 */
    doorway({ now, p }) {
      const v = cam(p, now), t = Math.max(0, Math.sin(now * 5)) * p.shake; X.town(v, now, { time: 'day', open: 0 }); lens(v, 1, () => { person('andrew', 176, 256 - t * 3, { face: -1, step: t > 0.05 ? 1.2 + t * 0.7 : null, h1: [12, -46] }); person('philipg', 140, 260, { face: -1, step: t < 0.05 && p.shake > 0.2 ? 1.6 + Math.sin(now * 5) * 0.6 : null, h1: [14, -48] }); for (let n = 0; n < 12; n++) { const u = wrap(now * 0.7 + n * 0.09); oval(186 - n * 6 + (RN[n] - 0.5) * 30 * u, 258 - u * 16, 3 + u * 8, 2 + u * 4, `rgba(232,210,166,${0.6 * p.shake * (1 - u)})`); } });
      lens(v, 1, () => { box(328, 108, 26, 26, '#5a5150', 1); box(331, 111, 20, 20, '#3a2f2c'); g.save(); g.beginPath(); g.rect(331, 111, 20, 20); g.clip(); person('elder', 338, 196, { k: 0.82, face: -1 }); g.restore(); });
    },
    sick({ now, p }) {
      const v = cam(p, now), u = p.u, up = ramp(u, 0.45, 0.9); X.house(v, now, { time: 'day' }); lens(v, 1, () => { X.couch(216, 246, 120, 'day', '#7a8a6a'); person('woman2', 316, 250, { face: -1, h1: up > 0.6 ? [14, -78] : [16, -46], h2: up > 0.6 ? [8, -78] : [12, -46], nod: 0.12 }); if (up < 0.1) X.lying('oldsick', 214, 224, { k: 0.95 }); else person('oldsick', 196, 244, { sit: 1, seat: 22, lean: lerp(-0.9, 0.02, up), h1: [26, -32], nod: 0.05 }); person('philipg', 96, 250, { breath: br(now) }); person('andrew', 138, 254, { lean: lerp(0.42, 0.04, up), nod: lerp(0.2, 0.36, up), h1: lerp(0, 1, up) < 0.4 ? [40, -44] : [25, -58], h2: up > 0.6 ? [20, -52] : undefined }); });
    },
    palace({ now, p }) {
      const v = cam(p, now); palaceBack(v, now); lens(v, 1, () => { const up = p.up, q = Math.sin(now * 3); box(322, 128, 50, 80, '#7a2f3a', 8); box(328, 134, 38, 70, '#a8434f', 5); limb([[322, 130], [347, 116], [372, 130]], '#f0b451', 4); box(318, 180, 58, 28, '#c98a3c', 3); if (up < 0.5) person('herod', 342, 208, { face: -1, sit: 1, seat: 28, nod: 0.1, h1: [18, -64] }); else person('herod', 304, 210, { face: -1, h1: [14, -76], h2: [24, -52], nod: 0.16, lean: 0.06, breath: br(now) }); for (const x of [246, 414]) X.A.torch(x, x > 300 ? 208 : 244, 1.5, now, 1);
        [['courtier', 60, 1], ['courtier2', 96, 1], ['wiseman', 156, -1]].forEach(([w, x, f], i) => person(w, x, 254 + (i % 2) * 8, { face: up > 0.4 ? 1 : f, breath: br(now, i), nod: up > 0.4 ? 0.42 : 0.04, h1: p.talk > 0.3 ? [26, -58 + (i === 1 ? -q : q) * 7] : [16, -46], h2: p.talk > 0.3 && i === 1 ? [20, -70 + q * 5] : [12, -44] })); person('servant', 204, 254, { nod: 0.3, h1: [22, -52], h2: [18, -50] }); X.cup(226, 204, 0.8); });
    },
    back({ now, p }) {
      const v = cam(p, now); X.lake(v, now, { time: 'dusk', boat: 1, nets: 0, far: 1 }); lens(v, 1, () => { const q = Math.sin(now * 3.6); jesus(236, 252, now, {}); [['peter', 190, 252, 1, [30, -84 + q * 6]], ['james', 156, 246, 1, [26, -60 - q * 5]], ['levi', 124, 252, 1, [24, -52 + q * 5]], ['john', 284, 250, -1, [28, -78 - q * 6]], ['simonz', 316, 254, -1, [28, -62 + q * 5]], ['philipg', 348, 248, -1, [16, -46]]].forEach(([w, x, y, f, h], i) => person(w, x, y, { face: f, h1: h, lean: 0.08, breath: br(now, i), ...rim(0.6) })); rock(74, 262, 0.9); person('andrew', 78, 262, { sit: 1, seat: 18, nod: 0.05, h1: [20, -30], h2: [16, -28], breath: br(now, 8) }); });
    },
    meadow({ now, p }) {
      const v = cam(p, now), st = p.sit > 0.5; X.hillside(v, now, { time: 'dusk', crowd: 0 }); lens(v, 0.86, () => { if (!st) crowd(-330, 190, 226, 54, now, { k: 0.92, time: 'dusk', seed: 3, spread: 22 }); else for (let q = 0; q < 9; q++) { const x = -260 + (q % 5) * 104 + (q > 4 ? 50 : 0), y = q > 4 ? 252 : 226; oval(x, y + 4, 46, 9, 'rgba(70,50,60,.18)'); crowd(x - 40, x + 40, y - 3, 8, now, { k: 0.88, time: 'dusk', seed: q * 9, spread: 9, sit: 1 }); } });
      lens(v, 1, () => { const jx = 326, y = HILL.y(jx) + 6; jesus(jx, y, now, { to: [304, y - 56], grip: p.bread, bright: 1 + 0.2 * p.bread }); if (p.bread > 0.3) { S.above(312, y - 40, 0.5 * p.bread, now); loaf(306, y - 56, 1.2, 1); }
        [['peter', 284, 1], ['philipg', 372, -1], ['thomas', 402, -1]].forEach(([w, x, f], i) => person(w, x, HILL.y(x) + 9, { face: f, breath: br(now, i), h1: p.ask > 0.4 ? [28, -56 + Math.sin(now * 3 + i) * 5] : p.bread > 0.3 ? [22, -46] : undefined, h2: p.bread > 0.3 ? [17, -44] : undefined, ...rim(0.6) }));
        const P = p.pour, ax = 214, ay = HILL.y(ax) + 12; person('andrew', ax, ay, { lean: 0.2 * P, nod: 0.2 * P, h1: P > 0.2 ? [26, -40] : undefined, h2: P > 0.2 ? [20, -52] : undefined, breath: br(now, 7), ...rim(0.3) }); if (P > 0.1) { put(ax + 28, ay - 48, 1, () => X.basket(0, 0, 0.8, { time: 'dusk' }), 2.4 * P); for (let n = 0; n < 5; n++) loaf(ax + 26 + n * 11, lerp(ay - 40, ay + 6 + (n % 2) * 5, ramp(P, 0.3 + n * 0.06, 0.8)), 0.7); X.fish(ax + 32, ay + 15, 0.7, 0.1); X.fish(ax + 58, ay + 17, 0.7, -0.1); } X.basket(ax - 24, ay + 4, 0.8, { time: 'dusk' }); });
    },
    /** 一组一组坐着的人；安得烈从左边走到右边 */
    serve({ now, p, B }) {
      const v = cam(p, now), E = p.end, st = going(p, B, 'x', now, 5); X.hillside(v, now, { time: 'dusk', crowd: 44 }); lens(v, 1, () => {
        box(-1600, 256, 3600, 900, '#a49a62'); for (let n = 0; n < 40; n++) limb([[-300 + n * 24, 268 + (n % 4) * 7], [-299 + n * 24, 261 + (n % 4) * 7]], '#bdb47c', 1.7);
        const eat = (w, x, y, f, i, k = 1) => { const e = E > 0.4 ? 0 : Math.max(0, Math.sin(now * 2 + i)); person(w, x, y, { ...cross, k, face: f, breath: br(now, i), nod: E > 0.4 ? -0.1 : 0.08, lean: E > 0.4 ? -0.12 : 0.05, h1: E > 0.4 ? [18, -22] : [18, -48 - e * 12] }); if (E < 0.4) loaf(x + f * 21 * k, y - (49 + e * 12) * k, 0.55); };
        eat('woman', 122, 262, -1, 1); eat('elder', 24, 262, 1, 2); eat('child', 148, 268, -1, 3, 0.7); eat('man2', 210, 260, 1, 4); eat('woman2', 292, 262, -1, 5); eat('farmer', 372, 262, -1, 6); eat('widowp', 420, 268, -1, 7); eat('boy', 248, 270, 1, 8, 0.74);
        const x = p.x; if (E < 0.5) { person('andrew', x, 254, { step: st, h1: [25, -52], h2: [18, -56], nod: st ? 0 : 0.18, lean: 0.06, ...rim(0.4) }); loaf(x + 24, 201, 0.95, 1); } else { person('andrew', x, 256, { h1: [24, -34], h2: [18, -34], lean: 0.05, nod: 0.12, ...rim(0.4) }); X.basket(x + 26, 236, 0.8, { loaf: 6, time: 'day' }); }
        if (E > 0.02) for (let n = 0; n < 11; n++) { const u = ramp(E, n * 0.05, 0.4 + n * 0.05); fade(u, () => X.basket(60 + (n % 6) * 40 + (n > 5 ? 20 : 0), 276 + (n > 5 ? 14 : 0), 0.85, { loaf: 5, time: 'day' })); }
      });
    },
    hill({ now, p }) {
      const v = cam(p, now), D = p.dim; X.hillside(v, now, { time: 'dawn', crowd: 0 }); lens(v, 1, () => { const q = Math.sin(now * 3.2) * p.ask; jesus(330, HILL.y(330) + 5, now, { h: lerp(LIGHT.stand, 96, D), bright: 1 }); [['levi', 20], ['philipg', 56], ['thomas', 92], ['james', 128], ['john', 262], ['simonz', 392]].forEach(([w, x], i) => person(w, x, HILL.y(x) + 8, { ...cross, face: x > 330 ? -1 : 1, breath: br(now, i), nod: 0.42 * D - 0.05, h1: p.ask > 0.3 && i < 4 ? [28, -46 + (i % 2 ? q : -q) * 7] : undefined })); person('andrew', 178, HILL.y(178) + 14, { ...cross, breath: br(now, 7), nod: 0.42 * D - 0.02 }); person('peter', 224, HILL.y(224) + 12, p.pt > 0.4 && D < 0.5 ? { breath: br(now), h1: [16, -62], h2: [12, -58], ...rim(1) } : { ...cross, breath: br(now), nod: 0.4 * D }); });
      if (D > 0.02) lens(v, 0.9, () => { fade(0.5 * D, () => { for (let n = 0; n < 8; n++) oval(-120 + n * 90 + Math.sin(now * 0.3 + n) * 9, 6 + (n % 3) * 15, 90, 20, '#6f6480'); }); });
    },
    /** 肩上扛着木头，一个跟一个往前走 */
    beam({ now, p }) {
      const v = cam(p, now); X.desert(v, now, { time: 'dusk' }); lens(v, 1, () => { const o = lerp(-70, 30, p.u); jesus(290 + o * 0.7, 252, now, { lean: 0.16 }); [['bearer', 176], ['woman2', 104], ['andrew', 40]].forEach(([w, x0], i) => { const x = x0 + o, y = 256; limb([[x + 34, y - 96 + i], [x - 46, y - 32]], '#6b4530', 9); limb([[x + 8, y - 96], [x + 26, y - 68]], '#6b4530', 8); person(w, x, y, { step: now * 4 + i * 2, lean: 0.3, nod: -0.1, h1: [24, -78], ...rim(0.4) }); }); });
    },
    /** 一个人死死抱住自己的东西站着不动；另一个松开手跟上去 */
    two({ now, p }) {
      const v = cam(p, now), u = p.u; X.road(v, now, { time: 'dusk' }); lens(v, 1, () => { jesus(lerp(230, 350, u), 252, now, { lean: 0.14 }); for (let n = 0; n < 5; n++) { const k = wrap(now * 0.3 + n / 5); oval(92 + (n - 2) * 5, 210 + k * 50, 1.8, 1.8, `rgba(240,204,130,${(1 - k) * u})`); } person('clutch', 90, 256, { nod: 0.4, lean: 0.16, h1: [13, -52], h2: [18, -46] }); bundle(104, 214, 1.2); const x = lerp(150, 296, u); person('follow1', x, 258, { step: u > 0.03 && u < 0.97 ? now * 5 : null, h1: [22, -56], h2: [-12, -48], ...rim(u) }); bundle(158, 268, 1); });
    },
    /** 什么都是他的，最后只剩一件空袍子 */
    world({ now, p }) {
      const v = cam(p, now), u = p.u, e = ramp(u, 0.6, 0.95); sky('dusk', v, now, { sun: [320, 140, 20], hills: null }); lens(v, 0.5, () => { box(-1600, 178, 3600, 60, '#96687c'); X.ripples(180, 204, now, 'dusk', 0.5, 20); for (const [x, k] of [[60, 0.36], [160, 0.42], [270, 0.34]]) put(x, 196, k, () => X.boat(0, 0, 1, { sail: ramp(u, 0, 0.3), now, time: 'dusk' })); box(-1600, 204, 3600, 900, '#a5805f'); }); lens(v, 0.8, () => { for (let n = 0; n < 7; n++) { const k = ramp(u, n * 0.05, 0.2 + n * 0.05), x = [-40, 26, 92, 158, 262, 328, 394][n]; block(x, 226, 58, (44 + RN[n + 3] * 40) * k + 1, { time: 'dusk', seed: n, dome: n % 3 === 1, lit: 0.8 }); } });
      lens(v, 1, () => { flat(228, '#b98f6a'); for (let n = 0; n < 9; n++) { const k = ramp(u, 0.1 + n * 0.03, 0.3 + n * 0.03); if (k > 0.02) put(60 + n * 34 + (n > 3 ? 18 : 0), 262, k, () => { if (n % 3 === 0) { box(-15, -22, 30, 22, '#8a5a3a', 2); box(-15, -26, 30, 8, '#a5764a', 2); box(-3, -20, 6, 7, '#f0c04a'); } else if (n % 3 === 1) { oval(0, -14, 15, 15, '#c9a468'); limb([[-5, -28], [5, -28]], '#8a6a3c', 3); } else jar(0, 0, 0.9, '#d9a35c'); }); } X.coins(200, 268, 16, 1, 90); if (e < 0.98) fade(1 - e, () => person('owner', 200, 252, { h1: [lerp(24, 36, u), lerp(-46, -84, u)], h2: [lerp(-10, -34, u), lerp(-44, -80, u)], breath: br(now) })); if (e > 0.02) fade(e, () => { X.cloak(200, 254, 0.9, '#7a3f8f', '#5c2e6d'); oval(206, 236, 13, 7, '#f0d9a0'); oval(202, 232, 9, 5, '#f0d9a0'); }); });
    },
    glory({ now, p }) {
      const v = cam(p, now), u = p.u; sky('dawn', v, now, { sun: null, hills: ['#7a6a8f', '#5f5676'], y: 210 }); lens(v, 0.4, () => { glow(200, 90, 260 * u, 0.9 * u, '255,240,200'); for (const f of [-1, 1]) for (let n = 0; n < 6; n++) oval(200 + f * (70 + n * 44), 130 - n * 8 + Math.sin(now * 0.5 + n) * 3, 60, 17, `rgba(255,232,206,${0.5 * u})`); X.light(200, 158, now, { h: 118, a: u, bright: 1.5 }); }); lens(v, 0.6, () => { for (const [x, y] of [[76, 160], [114, 140], [286, 140], [324, 160]]) X.angel(x, y, now, { a: 0.8 * u, h: 62 }); }); lens(v, 1, () => { flat(236, '#7d7462'); crowd(-140, 540, 262, 30, now, { k: 1.35, seed: 8, spread: 24, time: 'dawn', face: 0, arms: 0.3 * u }); });
    },
    climb({ now, p }) {
      const v = cam(p, now), u = p.u; plain('dusk', v, now); lens(v, 0.86, () => { mount('dusk'); const [jx, jy] = at(u), k = lerp(0.5, 0.2, u); [['peter', 0.05], ['john', 0.09], ['james', 0.13]].forEach(([w, d]) => { const [x, y] = at(u - d); person(w, x, y, { k, face: at(u)[0] > at(u - 0.02)[0] ? 1 : -1, step: now * 5 + d * 40 }); }); jesus(jx, jy, now, { h: 106 * k * 1.05 }); });
      lens(v, 1, () => { flat(232, tone('#a8a866', 'dusk')); for (let n = 0; n < 40; n++) { const x = -500 + RN[n] * 1400, y = 244 + RN[n + 70] * 50; limb([[x, y], [x, y - 7]], '#7a7a50', 1.7); } person('andrew', 112, 258, { breath: br(now), nod: -0.14, h1: [15, -84], h2: undefined }); [['philipg', 72, 250, 1], ['thomas', 40, 256, 1], ['levi', 8, 250, 1], ['simonz', -26, 256, 1]].forEach(([w, x, y, f], i) => person(w, x, y, { face: f, breath: br(now, i), nod: -0.05 })); [['judas', 352, 258], ['thaddaeus', 384, 262]].forEach(([w, x, y], i) => person(w, x, y, { ...cross, face: -1, breath: br(now, i) })); });
    },
    /** 那个不跟他们一起走的人 */
    other({ now, p }) {
      const v = cam(p, now), u = p.u; X.town(v, now, { time: 'day', open: 0.6 }); lens(v, 1, () => { X.kneel('man', 288, 258, { face: -1, nod: 0.24, h1: [20, -20], h2: [14, -18] }); person('stranger', 236, 254, { lean: 0.22, h1: [36, -66 + Math.sin(now * 2)], nod: 0.14, h2: [16, -50] }); go('john', 40, 178, ramp(u, 0, 0.7), 260, now, { h1: [36, -76 + Math.sin(now * 5) * 4], lean: 0.1 }); go('james', 0, 134, ramp(u, 0.05, 0.75), 256, now, { h1: [30, -60] }); person('woman2', 340, 250, { face: -1, breath: br(now) }); });
    },
    jeru({ now, p }) {
      const v = cam(p, now), o = lerp(-60, 40, p.u); X.road(v, now, { time: 'dusk', city: 0 }); lens(v, 0.4, () => { glow(330, 156, 130, 0.45); box(262, 150, 150, 30, '#8f6a6f'); for (let n = 0; n < 4; n++) box(262 + n * 42, 143, 22, 10, '#8f6a6f'); X.A.holy(330, 154, 0.34, 'dusk'); }); lens(v, 1, () => { jesus(262 + o, 252, now, { lean: 0.16, bright: 1.1 }); [['peter', -46], ['james', -76], ['john', -104], ['andrew', -138], ['levi', -170], ['thomas', -200], ['magdalene', -236], ['joanna2', 0], ['simonz', -268], ['philipg', -300]].forEach(([w, u], i) => { if (w === 'joanna2') return; person(w, 262 + o + u, 250 + (i % 2) * 10, { step: now * 5 + i * 1.4, breath: br(now, i) }); }); });
    },
    village({ now, p }) {
      const v = cam(p, now), F = p.fire, T = p.turn, u = p.u; sky('dusk', v, now, { sun: [60, 146, 18] }); lens(v, 0.8, () => { flat(214, '#a5805f'); for (let n = 0; n < 5; n++) block(250 + n * 88, 224, 76, 66 + RN[n + 6] * 40, { time: 'dusk', c: '#cfa67c', seed: n * 5, door: 1, dome: n % 2 }); });
      lens(v, 1, () => { flat(230, '#b98f6a'); box(292, 118, 1300, 118, '#a87a5c'); for (let n = 0; n < 20; n++) box(300 + RN[n] * 420, 128 + RN[n + 20] * 90, 26, 10, 'rgba(80,46,40,.18)', 2); box(286, 110, 1310, 12, '#c99a74'); box(328, 142, 70, 96, '#5f4030', 2); box(334, 148, 58, 90, '#8a5f42'); limb([[363, 150], [363, 236]], '#5f4030', 2); 
        person('samold', 312, 252, { face: -1, h1: [30, -70], h2: [12, -52], breath: br(now) }); person('samwoman', 344, 256, { face: -1, h1: [16, -56], h2: [20, -52], breath: br(now, 2) }); person('samaritan', 378, 252, { face: -1, h1: [16, -56], h2: [20, -52], breath: br(now, 4) });
        if (T < 0.5) go('philipg', 200, 262, u, 260, now, { h1: [26, -52] }); jesus(lerp(36, -10, T), 254, now, { lean: T > 0.3 ? 0.14 : 0.06 }); const up = F > 0.4, q = Math.sin(now * 5) * 3; person('james', lerp(112, 96, T), 256, { face: up ? 1 : T > 0.4 ? -1 : 1, h1: up ? [20, -116 + q] : undefined, h2: up ? [28, -74] : undefined, lean: up ? -0.06 : 0, nod: T > 0.4 ? 0.42 : 0 }); person('john', lerp(152, 132, T), 260, { face: up ? 1 : T > 0.4 ? -1 : 1, h1: up ? [26, -112 - q] : undefined, nod: T > 0.4 ? 0.42 : 0 }); person('andrew', -46, 250, { breath: br(now) }); person('peter', -78, 254, { breath: br(now) }); });
    },
    fox({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [70, 30, 13], hills: ['#2c3260', '#262b56'] }); lens(v, 1, () => {
        poly([[-1600, 236], [40, 236], [90, 214], [150, 200], [196, 214], [216, 236], [1900, 236], [1900, 1200], [-1600, 1200]], '#454b62'); g.beginPath(); g.ellipse(138, 230, 24, 17, 0, Math.PI, 0); g.fillStyle = '#17182e'; g.fill(); box(114, 229, 48, 3, '#454b62');
        put(136, 232, 1, () => { const b = Math.sin(now * 1.2) * 0.8; oval(0, -6, 15, 7 + b * 0.4, '#b8622f'); poly([[8, -9], [20, -13], [26, -5], [12, -1]], '#c8703a'); poly([[12, -11], [14, -18], [18, -12]], '#b8622f'); poly([[20, -8], [27, -5], [20, -3]], '#f0e2cc'); g.beginPath(); g.moveTo(-13, -5); g.quadraticCurveTo(-24, 4, 2, 2); g.quadraticCurveTo(-6, -4, -13, -5); g.fillStyle = '#d08a54'; g.fill(); });
        put(262, 238, 1.25, () => { olive(0, 0, 1, now, 'night'); }); const nx = 236, ny = 128; for (let n = 0; n < 7; n++) limb([[nx - 17 + n * 2, ny - 3 + (n % 2) * 3], [nx + 15 - n, ny + 2 - (n % 3) * 3]], n % 2 ? '#a5835a' : '#7d6040', 2.4); oval(nx, ny - 8, 10, 6.6, '#7f8fb0'); oval(nx + 8, ny - 13, 4.6, 4.6, '#7f8fb0'); poly([[nx + 12, ny - 14], [nx + 18, ny - 12], [nx + 12, ny - 10]], '#e0a040');
        rock(352, 250, 1.1, '#6b7092', '#4f5476'); jesus(352, 236, now, { h: 76 }); person('follow1', 306, 256, { ...cross, breath: br(now), ...rim(0.8) }); });
    },
    plow({ now, p }) {
      const v = cam(p, now), o = lerp(-50, 50, p.u), bend = p.u; sky('dusk', v, now, { sun: [70, 140, 19], hills: ['#8f7a86', '#7a6a5f'] }); lens(v, 0.7, () => { flat(204, '#8a7a4c'); S.house(-20, 218, 0.9, 1, '#a8845f', '#8a6a4c'); person('woman2', 26, 220, { k: 0.5, face: 1, h1: [24, -96 + Math.sin(now * 5) * 6] }); });
      lens(v, 1, () => { flat(222, '#7f5238'); for (let r = 0; r < 3; r++) limb([[-1600, 228 + r * 9], [1900, 228 + r * 9]], '#64402c', 3); const bx = 196 + o; limb([[-300, 268], [bx - 120, 268], [bx - 82, 268 - 4 * bend], [bx - 54, 268 + 14 * bend], [bx - 30, 268 + 18 * bend], [bx - 4, 264]], '#4a2c20', 9); limb([[-300, 264], [bx - 120, 264], [bx - 82, 264 - 4 * bend], [bx - 54, 264 + 14 * bend], [bx - 30, 264 + 18 * bend], [bx - 6, 260]], '#a5714c', 3);
        ox(bx + 122, 258, 1.15, now, 1); limb([[bx + 142, 214], [bx + 34, 236], [bx + 2, 262]], '#6b4530', 5); poly([[bx - 4, 254], [bx + 20, 264], [bx - 12, 268]], '#8f8f98'); limb([[bx + 8, 256], [bx - 18, 214]], '#6b4530', 5); person('plowman', bx - 46, 258, { face: 1, step: now * 3.4, h1: [28, -44], lean: 0.08 }); if (p.u > 0.45) turnHead(bx - 46, 258); });
    },
    /** 队伍中间的安得烈，湖在背后 */
    last({ now, p }) {
      const v = cam(p, now), o = lerp(-40, 40, p.u); X.road(v, now, { time: 'dusk' }); lens(v, 0.42, () => { box(-1600, 176, 1610, 26, '#96687c'); poly([[10, 176], [60, 202], [10, 202]], '#96687c'); X.ripples(178, 196, now, 'dusk', 0.4, 14); put(-60, 194, 0.24, () => X.boat(0, 0, 1, { time: 'dusk', now })); for (let n = 0; n < 5; n++) block(-190 + n * 24, 178, 20, 14, { time: 'dusk', seed: n, lit: 1 }); }); lens(v, 1, () => { jesus(360 + o, 250, now, { lean: 0.14 }); [['peter', 316, 246], ['john', 284, 250], ['magdalene', 104, 246], ['levi', 68, 250], ['thomas', 32, 246]].forEach(([w, x, y], i) => person(w, x + o, y, { step: now * 5 + i * 1.6 })); person('andrew', 190 + o, 258, { k: 1.06, step: now * 5 + 2, nod: -0.05, ...rim(0.8) }); });
    },
    many({ now, p }) {
      const v = cam(p, now); X.hillside(v, now, { time: 'dawn', crowd: 0 }); lens(v, 0.86, () => { for (let n = 0; n < 34; n++) { const u = ramp(p.u, (n % 9) * 0.05, 0.45 + (n % 9) * 0.05), x = lerp(-420, -300 + (n % 9) * 62 + Math.floor(n / 9) * 20, u), y = 224 + Math.floor(n / 9) * 11; for (const d of [0, 10]) little(x + d, y + d * 0.1, 0.95, tone(['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94', '#b98a4a', '#7f8f5a'][(n + d) % 6], 'dawn'), { wrap: (n + d) % 3 ? tone('#e6dcc4', 'dawn') : null, skin: '#94603d' }); } }); lens(v, 1, () => { jesus(330, HILL.y(330) + 5, now, { to: [220, 206], grip: p.u, bright: 1.15 }); [['peter', 366], ['andrew', 396], ['john', 428]].forEach(([w, x], i) => person(w, x, HILL.y(x) + 8, { face: -1, breath: br(now, i) })); });
    },
  });
  /** 回头看的脸：把朝前的头换成朝后的 */
  function turnHead(x, y) { put(x + 3, y - 97, 1, () => { oval(2, -1.4, 11, 11.8, '#2f211c'); oval(-2, 0.8, 8.8, 10.2, '#a56b45'); poly([[3, 4], [-10.8, 2], [-9.4, 13], [-4, 22], [1, 12]], '#2f211c'); oval(0, -8, 12, 6.4, '#e6d8b4', 0.12); oval(3, -12, 8, 4.4, '#e6d8b4', 0.2); }); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
