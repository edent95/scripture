// 《列王纪上》第 17 章，「讲成故事」的写法：以利亚说了一句「不会有雨」，自己也得在那片天底下渴；最后一把面、断了气的孩子，都压在他说过的话上。
// 人是平涂的（people.js），长相与布景在 bible-stage.js；上帝只用上面来的光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { IVORY, KINGS_FOLK, kingsStage } from './kings-stage.js';

const MORE = { northguard: KINGS_FOLK.northguard, boy: { ...FOLK.child, top: '#d99a5a', cloth: '#d99a5a', shade: '#b57a3f', sash: '#6b6675' } };
const HOME = { cx: 200, cy: 170, z: 1, night: 0, cut: 0, hand: 0, full: 0, cake: 0, m: 0, out: 0, look: 0 };
const SICK = { cx: 200, cy: 180, z: 1, night: 0.6, ask: 0, reach: 0, head: 0 };
const UP = { cx: 200, cy: 180, z: 1, night: 1, t: 0, pose: 0, beam: 0, life: 0 };
const GATE = { cx: 200, cy: 150, z: 1, ex: 40, wx: 262, bend: 0, turn: 0, show: 0, call: 0, beam: 0, dusk: 0 };
const START = {
  palace: { cx: 60, cy: 190, z: 1.6, ex: -40, say: 0, look: 0 },
  under: { cx: 200, cy: 170, z: 1.3, ex: 60, beam: 0, up: 0 },
  raven: { cx: 200, cy: 150, z: 1, eat: 0 },
  brook: { cx: 200, cy: 150, z: 0.9, ex: 420, lie: 0, wake: 0, water: 1, time: 0.5, bird: 0, drink: 0, beam: 0 },
  dry: { cx: 200, cy: 190, z: 1.8, ex: 236, lie: 0, wake: 1, water: 0.1, time: 0.5, bird: 0, drink: 1, beam: 0 },
  walk: { cx: 60, cy: 150, z: 1.1, ex: 20 },
  gate: GATE, ask: { ...GATE, ex: 128, wx: 286, show: 1, call: 0 }, gate2: { ...GATE, ex: -400, wx: 262, show: 1, dusk: 1, z: 1.3 },
  home: HOME, fire: { ...HOME, cx: 120, m: 1, z: 1.8, cy: 200 }, home2: { ...HOME, m: 2, out: 0, cut: 1, z: 2, cx: 250, cy: 200 },
  pour: { cx: 200, cy: 150, z: 1.1, tip: 0, day: 0 },
  meal: { cx: 200, cy: 180, z: 1.3, night: 0.2 },
  mat: { cx: 200, cy: 190, z: 1.4, drop: 0 },
  sick: SICK,
  climb: UP, bed: { ...UP, t: 1, cx: 190, cy: 80, z: 1.5 }, down: { ...UP, t: 1, life: 1, cx: 330, cy: 120, z: 1.3 },
  finger: { cx: 200, cy: 150, z: 1.2, move: 0 },
  alive: { cx: 200, cy: 180, z: 1.3, give: 0, hug: 0, look: 0, night: 0.8 },
  jar2: { ...HOME, m: 3, night: 1, cut: 1, full: 1, z: 1.4, cx: 262, cy: 200 },
  roof: { cx: 200, cy: 150, z: 1.4, far: 0 },
};
export const BEATS = chain(START, [
  ['王宫的石板擦得很亮', 'palace', 6, { cx: 96, cy: 196, z: 1.9, ex: 92 }],
  ['他叫以利亚', 'palace', 7, { cx: 216, cy: 152, z: 1.12, ex: 128 }],
  ['以利亚站着就开了口', 'palace', 7, { cx: 150, cy: 152, z: 1.55, say: 1 }],
  ['亚哈往窗外看了一眼', 'palace', 6, { cx: 252, cy: 128, z: 1.7, say: 0.2, look: 1 }],
  ['话说出去，收不回来了', 'under', 7, { cx: 220, cy: 116, z: 0.72, ex: 150 }],
  ['你离开这里，转向东去', 'under', 6, { cx: 190, cy: 134, z: 1.25, beam: 1, up: 1 }],
  ['那种鸟见了吃的', 'raven', 6, { cx: 205, cy: 128, z: 1.7, eat: 1 }],
  ['他还是去了', 'brook', 8, { cx: 240, cy: 140, z: 0.8, ex: 300, lie: 1 }],
  ['天刚亮，头顶有翅膀拍下来', 'brook', 7, { cx: 286, cy: 176, z: 1.5, time: 0, bird: 1, wake: 1 }],
  ['天黑以前，它们又来了', 'brook', 8, { cx: 250, cy: 150, z: 1.0, time: 1, bird: 2 }],
  ['水每天都浅一点', 'dry', 6, { cx: 214, cy: 200, z: 1.7, water: 0.5, drink: 1 }],
  ['起先没过手腕', 'dry', 6, { cx: 212, cy: 232, z: 2.8, water: 0 }],
  ['现在轮到他渴了', 'dry', 7, { cx: 200, cy: 130, z: 0.75, drink: 0, water: 0 }],
  ['耶和华的话又来了', 'dry', 6, { cx: 214, cy: 146, z: 1.35, beam: 1 }],
  ['路边的田裂开了', 'walk', 8, { cx: 230, cy: 140, z: 0.8, ex: 250 }],
  ['一个女人弯着腰，在地上找柴', 'gate', 7, { cx: 250, cy: 158, z: 1.15, bend: 1 }],
  ['他对她喊，嗓子是哑的', 'gate', 6, { cx: 190, cy: 160, z: 1.3, ex: 128, bend: 0.2, call: 1 }],
  ['她直起身，看了看这个满身是灰的外乡人', 'gate', 6, { cx: 252, cy: 156, z: 1.9, bend: 0, call: 0 }],
  ['他又在后面喊', 'gate', 5, { cx: 222, cy: 150, z: 1.05, wx: 322, turn: 1, call: 1 }],
  ['她站住了', 'gate', 7, { cx: 308, cy: 154, z: 1.85, turn: 0, call: 0 }],
  ['她把手摊开，手里是两根柴', 'ask', 7, { cx: 268, cy: 184, z: 3.1 }],
  ['这顿饭，她早就算过了', 'ask', 6, { cx: 206, cy: 146, z: 0.95 }],
  ['以利亚看着那两根柴', 'ask', 6, { cx: 146, cy: 156, z: 1.9 }],
  ['先用那点面给我做一个小饼', 'ask', 7, { cx: 206, cy: 162, z: 1.4, call: 1 }],
  ['他还没有说完', 'ask', 7, { cx: 200, cy: 124, z: 0.85, beam: 1 }],
  ['她手里能掂量的，只有这些', 'ask', 6, { cx: 278, cy: 158, z: 2.1, call: 0, beam: 0.3 }],
  ['儿子坐在炉子边等', 'home', 8, { cx: 262, cy: 204, z: 2.1, cut: 1, hand: 1 }],
  ['把那一把面揉成一个小饼', 'fire', 7, { cx: 118, cy: 202, z: 2.0, cake: 0.6 }],
  ['儿子看着那个饼熟了', 'fire', 7, { cx: 170, cy: 176, z: 1.05, cake: 1, out: 1, look: 1 }],
  ['她回来，又去看那个瓮', 'home2', 7, { cx: 262, cy: 206, z: 2.3, hand: 1, full: 1 }],
  ['瓶子斜过来，油还是那样细细的一条', 'pour', 8, { cx: 200, cy: 148, z: 1.45, tip: 1, day: 1 }],
  ['吃了许多日子', 'meal', 8, { cx: 204, cy: 160, z: 1.05, night: 0.4 }],
  ['后来，儿子病了', 'mat', 6, { cx: 196, cy: 182, z: 1.5 }],
  ['病得很重，到后来他身上', 'mat', 6, { cx: 150, cy: 214, z: 2.6, drop: 1 }],
  ['瓮里有面，瓶里有油', 'sick', 7, { cx: 224, cy: 196, z: 1.75 }],
  ['上帝的人啊', 'sick', 6, { cx: 170, cy: 172, z: 1.25, ask: 0.5 }],
  ['是要提起我的罪孽', 'sick', 6, { cx: 206, cy: 188, z: 2.2, ask: 1 }],
  ['他伸出两只手', 'sick', 6, { cx: 162, cy: 182, z: 1.7, reach: 1, ask: 0.4 }],
  ['一级一级往楼上走', 'climb', 7, { cx: 330, cy: 130, z: 1.15, t: 0.68 }],
  ['他把孩子放在自己的床上', 'bed', 6, { cx: 176, cy: 88, z: 1.75 }],
  ['现在他是在喊了', 'bed', 7, { cx: 180, cy: 62, z: 1.3, pose: 1 }],
  ['他伏下去，整个人盖住那个孩子', 'bed', 6, { cx: 172, cy: 96, z: 2.0, pose: 2 }],
  ['又伏下去，又起来', 'bed', 7, { cx: 200, cy: 128, z: 0.92 }],
  ['让这孩子的生命回到他里面', 'bed', 7, { cx: 178, cy: 82, z: 1.6, beam: 0.35 }],
  ['耶和华听了以利亚的声音', 'bed', 6, { cx: 190, cy: 100, z: 0.85, pose: 0, beam: 1 }],
  ['先是一根手指动了一下', 'finger', 7, { cx: 206, cy: 150, z: 1.6, move: 1 }],
  ['楼下，她还坐在原来的地方', 'down', 6, { cx: 214, cy: 196, z: 1.9 }],
  ['楼梯响了', 'down', 7, { cx: 334, cy: 156, z: 1.4, t: 0.42 }],
  ['看，你的儿子活了', 'alive', 6, { cx: 214, cy: 172, z: 1.55 }],
  ['她把儿子抱住，脸埋在他的头发里', 'alive', 7, { cx: 240, cy: 182, z: 2.2, give: 1, hug: 1 }],
  ['现在我知道你是上帝的人', 'alive', 7, { cx: 204, cy: 168, z: 1.4, hug: 0.4, look: 1 }],
  ['她什么都还不知道，就去做了那个饼', 'gate2', 6, { cx: 252, cy: 150, z: 0.95 }],
  ['那天晚上，瓮里还是有面', 'jar2', 6, { cx: 268, cy: 210, z: 2.3 }],
  ['雨还没有来', 'roof', 9, { cx: 236, cy: 126, z: 0.85, far: 1 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };
const fr = (x) => ((x % 1) + 1) % 1;

const sets = (K) => {
  const S0 = bibleStage(K, MORE), G = kingsStage(S0), S = { ...S0, person: (who, x, y, o) => (who === 'elijah' ? G.elijah(x, y, o) : S0.person(who, x, y, o)) }, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, flat, ridge, sky, above, house, rock, bush, jar, oil, blaze, seaY, soldier } = S, { g } = K; void seaY;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const skies = (a, b, t, v, now, o = {}, o2 = o) => { if (t < 0.99) sky(a, v, now, o); if (t > 0.01) fade(t, () => sky(b, v, now, o2)); };
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, y + 6 + RN[n + 50] * 80], [-410 + RN[n] * 1240 + RN[n + 90] * 12, y + 6 + RN[n + 50] * 80]], c, 1.8); };
  const crack = (y, c = 'rgba(96,58,38,.45)') => { for (let n = 0; n < 34; n++) { const x = -560 + n * 44, t = y + 10 + RN[n] * 74; limb([[x, t], [x + 10, t + 5], [x + 22, t + 2], [x + 36, t + 9]], c, 2); limb([[x + 22, t + 2], [x + 27, t - 7]], c, 1.5); } };
  const sticks = (x, y, k = 1) => put(x, y, k, () => { limb([[-15, 3], [14, -4]], '#6b4530', 3); limb([[-13, -4], [16, 4]], '#8a5a3a', 2.8); limb([[4, -1], [8, -7]], '#6b4530', 1.8); });
  const cake = (x, y, k = 1, done = 1) => put(x, y, k, () => { oval(0, 0, 11, 4.4, mix('#efe0bd', '#c98a45', done)); oval(0, -1.6, 9.4, 3, mix('#f6ecd2', '#e0ab66', done)); });
  /** 乌鸦，头朝右；fly 1 = 张着翅膀；food 嘴里叼着 'bread' | 'meat' */
  const raven = (x, y, k, now, { fly = 0, face = 1, food, dip = 0 } = {}) => put(x, y, k, () => {
    const f = Math.sin(now * 9 + x * 0.05) * 14;
    if (fly) { poly([[-2, -13], [-24, -30 - f], [-40, -26 - f * 1.3], [-20, -8]], '#1a1a2a'); }
    else { limb([[-1, -5], [0, 0]], '#3a3340', 1.8); limb([[4, -5], [5, 0]], '#3a3340', 1.8); }
    poly([[-12, -13], [-32, -8], [-30, -3], [-10, -6]], '#1f1f31'); oval(0, -11, 15, 8, '#2a2a3f', 0.12);
    const hx = 14, hy = lerp(-19, -6, dip); limb([[8, -13], [hx, hy]], '#2a2a3f', 9); oval(hx, hy, 6.2, 5.8, '#2a2a3f'); poly([[hx + 3, hy - 3], [hx + 16, hy + 1.6], [hx + 3, hy + 3.4]], '#14141f'); oval(hx + 2, hy - 1.4, 1.1, 1.1, '#e9e2d0');
    if (food === 'bread') oval(hx + 16, hy + 4, 8, 4.4, '#d9a35c'); if (food === 'meat') { poly([[hx + 10, hy + 1], [hx + 23, hy + 2], [hx + 20, hy + 12], [hx + 12, hy + 11]], '#9c4a3a'); limb([[hx + 13, hy + 4], [hx + 19, hy + 5]], '#e0b0a0', 1.6); }
    if (fly) poly([[4, -14], [-10, -36 - f], [-26, -42 - f * 1.4], [-10, -8]], '#33334c'); else poly([[7, -15], [-10, -17], [-26, -7], [-4, -5]], '#33334c');
  }, 0, face);
  /** 横着的孩子：头在左边，脚在 (x, y)；k 大小；up 头比脚高多少 */
  const lying = (x, y, k, up = 0, o = {}) => put(x, y, 1, () => person('boy', 0, 0, { k, h1: [7, -38], h2: [2, -36], ...o }), -Math.PI / 2 + up);
  const sleeve = (pts, c, skin) => { limb(pts, c, 8); const e = pts[pts.length - 1]; oval(e[0], e[1], 4, 4, skin); };

  /** 巴力国的海边城：城墙和门，右边是海 */
  const zGate = ({ now, p }) => {
    const v = cam(p, now); skies('noon', 'dusk', p.dusk, v, now, { hills: null }, { hills: null, sun: [330, 130, 15] });
    lens(v, 0.6, () => { box(-1500, 192, 3400, 60, mix('#4f93b0', '#5a4a7a', p.dusk)); for (let n = -12; n < 12; n++) limb([[320 + n * 60 + Math.sin(now + n) * 5, 201 + Math.abs(n % 3) * 5], [344 + n * 60 + Math.sin(now + n) * 5, 201 + Math.abs(n % 3) * 5]], 'rgba(240,250,250,.5)', 1.6); });
    lens(v, 1, () => {
      flat(222, mix('#dcb884', '#8d5f58', p.dusk)); const W = mix('#d8bd92', '#8a6468', p.dusk), D = mix('#b99b70', '#6d4c58', p.dusk);
      box(330, 92, 1400, 132, W); for (let n = 0; n < 22; n++) box(332 + n * 34, 80, 20, 14, W); box(318, 60, 40, 164, W); box(448, 60, 40, 164, W); for (const x of [318, 448]) for (let n = 0; n < 3; n++) box(x - 2 + n * 16, 50, 11, 12, W); box(348, 60, 10, 164, D); box(478, 60, 10, 164, D);
      g.beginPath(); g.moveTo(362, 224); g.lineTo(362, 150); g.quadraticCurveTo(403, 108, 444, 150); g.lineTo(444, 224); g.closePath(); g.fillStyle = mix('#5a4438', '#30222f', p.dusk); g.fill(); poly([[362, 224], [376, 196], [430, 196], [444, 224]], mix('#a5835c', '#5f4048', p.dusk)); for (let n = 0; n < 26; n++) box(500 + RN[n] * 500, 104 + RN[n + 30] * 104, 22, 3, D, 1);
      crack(222, 'rgba(110,70,46,.35)'); S.tree(520, 232, 0, '#000', '#000');
      // 路边一棵枯树
      limb([[20, 226], [24, 176], [10, 150]], '#6b5044', 6); limb([[23, 182], [44, 148]], '#6b5044', 4); limb([[14, 160], [-6, 146]], '#6b5044', 3); limb([[36, 160], [54, 158]], '#6b5044', 2.4);
      if (p.beam > 0.01) above(212, 200, p.beam, now);
      const b = p.bend, x = p.wx, back = p.turn > 0.5, wk = gait('w' + p.show, x); for (const [a, c] of [[298, 244], [232, 248], [310, 256]]) if (!p.show) put(a, c, 0.8, () => limb([[-10, 0], [10, -2]], '#6b4530', 2.6));
      const q = p.show;
      const hx = q ? 25 : lerp(14, 34, b), hy = q ? -58 : lerp(-44, -8 + Math.sin(now * 2.4) * 4 * b, b);
      person('widow', x, 240, { face: back ? 1 : -1, step: wk, lean: b * 1.0, nod: lerp(q ? 0.12 : 0, 0.25, b), h1: [hx, hy], h2: q ? [19, -54] : b > 0.3 ? [14, -40] : [16, -46], breath: Math.sin(now * 1.6) * 0.6 });
      { const f = back ? 1 : -1; if (q) sticks(x + f * 27, 240 - 62, 0.9); else sticks(x + f * (b > 0.3 ? 14 : 16), 240 + (b > 0.3 ? -40 : -48), 0.8); }
      if (p.ex > -200) { const e = p.ex; person('elijah', e, 240, { step: gait('e' + p.show, e), h1: p.call > 0.02 ? [lerp(8, 30, p.call), lerp(-40, -72, p.call)] : null, lean: q ? 0.05 : 0.08, nod: q ? 0.14 * (1 - p.call) : 0, breath: Math.sin(now * 2) * 0.8 }); }
    });
  };

  // ── 寡妇的家：剖开来看，楼下炉子、瓮、瓶，楼上一间，右边是楼梯 ──
  const F0 = 240, F1 = 118;
  const rooms = (v, now, { night = 0, fire = 0.5, lampUp = 0, lampDown = 0 } = {}) => {
    skies('noon', 'night', night, v, now, { hills: ['#c4ab90', '#ad9076'] }, { hills: ['#2a2c54', '#20224a'] });
    lens(v, 0.7, () => { flat(214, mix('#d3b080', '#2c2a4a', night)); for (let n = 0; n < 9; n++) house(-420 + n * 150, 222, 0.9 + RN[n] * 0.3, night > 0.5 && n % 3 === 0 ? 0.8 : 0, mix('#cfb48a', '#4a4468', night), mix('#b0946a', '#3b3658', night)); });
    lens(v, 1, () => {
      flat(F0, mix('#c9a676', '#35304f', night)); const out = mix('#d8bd92', '#6b5d74', night), warm = mix('#a5795a', '#5c4250', night), deep = mix('#8c6249', '#48323f', night);
      box(-26, -14, 480, 256, out); box(-34, -22, 496, 12, mix('#c0a274', '#584c66', night), 2); box(-14, -4, 456, 116, deep); box(-14, 126, 456, 114, warm); box(300, 100, 142, 40, warm); // 楼梯口
      for (let n = 0; n < 24; n++) box(-6 + RN[n + 40] * 420, (n % 2 ? 6 : 134) + RN[n + 70] * 86, 17, 3, 'rgba(40,20,24,.13)', 1);
      const pane = mix('#bfe0e6', '#27305e', night); box(60, 26, 28, 32, '#4a352c', 2); box(63, 29, 22, 26, pane, 1); box(20, 150, 26, 28, '#4a352c', 2); box(23, 153, 20, 22, pane, 1);
      box(-14, 112, 314, 14, '#6b4a3a'); for (let n = 0; n < 11; n++) box(-8 + n * 29, 115, 8, 8, '#4f3429', 1);
      for (let n = 0; n < 11; n++) { const x = 300 + n * 11, y = 118 + n * 11.1; box(x, y, 12, F0 - y, n % 2 ? '#a88a6c' : '#b5977a'); limb([[x, y], [x + 12, y]], '#d9bf98', 1.8); }
      box(-14, 236, 456, 6, '#7a5644');
      // 炉子
      if (fire > 0.02) glow(76, 214, 120, 0.42 * fire, '255,160,80'); poly([[46, 238], [50, 216], [62, 210], [92, 210], [104, 216], [108, 238]], '#6b4a40'); poly([[58, 238], [62, 220], [92, 220], [96, 238]], '#2c1a1c'); if (fire > 0.05) blaze(77, 238, 24, 16 * fire, now); limb([[50, 211], [104, 211]], '#8a6654', 5);
      if (lampDown > 0.02) { box(384, 0, 0, 0, '#000'); oil(150, 150, 0.9, now, lampDown); box(138, 151, 26, 4, '#6b4530', 1); } if (lampUp > 0.02) { box(20, 84, 22, 34, '#6b4530', 2); oil(30, 83, 1, now, lampUp); }
      // 床
      box(112, 104, 100, 8, '#8a5f45', 2); box(116, 110, 6, 8, '#6b4530'); box(202, 110, 6, 8, '#6b4530'); box(110, 98, 104, 8, '#cbb89a', 3); box(110, 94, 20, 9, '#e6d8ba', 4);
    });
  };
  /** 大瓮，剖开能看见里面还有多少面；瓶子在旁边 */
  const store = (cut, full, x = 278) => { put(x, F0, 1, () => { g.beginPath(); g.moveTo(-14, -52); g.lineTo(14, -52); g.bezierCurveTo(32, -40, 26, -8, 14, 0); g.lineTo(-14, 0); g.bezierCurveTo(-26, -8, -32, -40, -14, -52); g.fillStyle = '#b3693e'; g.fill(); limb([[-16, -52], [16, -52]], '#8a4a2a', 4); limb([[-24, -32], [24, -32]], '#e0a872', 1.8);
    if (cut > 0.02) fade(cut, () => { g.beginPath(); g.moveTo(-11, -49); g.lineTo(11, -49); g.bezierCurveTo(26, -39, 21, -9, 11, -4); g.lineTo(-11, -4); g.bezierCurveTo(-21, -9, -26, -39, -11, -49); g.fillStyle = '#4a2a22'; g.fill(); const h = lerp(2.4, 15, full); poly([[-13 - h * 0.45, -4 - h * 0.7], [-4, -5 - h], [6, -4 - h * 0.92], [13 + h * 0.45, -4 - h * 0.6], [11, -4], [-11, -4]], '#f4ead2'); }); });
    put(x + 40, F0, 1, () => { g.beginPath(); g.moveTo(-4, -30); g.lineTo(4, -30); g.lineTo(4, -23); g.bezierCurveTo(15, -18, 12, -2, 7, 0); g.lineTo(-7, 0); g.bezierCurveTo(-12, -2, -15, -18, -4, -23); g.closePath(); g.fillStyle = '#8a5a3f'; g.fill(); limb([[-5, -30], [5, -30]], '#5f3a28', 3); }); };
  const kitchen = ({ s, now, p }) => {
    const v = cam(p, now), M = Math.round(p.m); rooms(v, now, { night: p.night, fire: M === 1 ? 1 : 0.55, lampDown: p.night });
    lens(v, 1, () => {
      if (M === 0 || M === 2) { store(p.cut, p.full); const x = 226, h = ramp(p.hand, 0.2, 1), dip = Math.sin(now * 2.2) * 1.4; person('widow', x, F0, { k: 0.92, lean: 0.62 * h, nod: 0.22 * h, h1: [lerp(16, 52, h), lerp(-44, (p.full > 0.5 ? -22 : -9) / 0.92 + dip, h)], h2: [lerp(8, 38, h), lerp(-42, -56, h)] });
        person('boy', 132, F0, { k: 0.62, sit: 1, seat: 12, face: M === 0 ? -1 : 1, nod: 0.15, h1: [16, -20] }); if (M === 2) { person('elijah', 20, F0, { k: 0.92 }); } }
      if (M === 1) { store(0, 0); const o = p.out, wx = lerp(136, 18, ramp(o, 0.15, 1)), out = o > 0.12; if (!out) cake(77, 206, 1.1, p.cake); person('widow', wx, F0, { k: 0.92, face: -1, step: gait('k', wx), lean: out ? 0 : 0.42, nod: out ? 0 : 0.2, h1: out ? [27, -54] : [lerp(38, 50, 0.5 + 0.5 * Math.sin(now * 2)), -40], h2: out ? [22, -52] : [36, -42] }); if (out) cake(wx - 28, F0 - 54, 1, 1);
        person('boy', 176, F0, { k: 0.62, face: -1, nod: -0.05, h1: p.look > 0.5 ? [16, -46] : null }); }
      if (M === 3) { store(p.cut, p.full); person('boy', 180, F0, { k: 0.62, sit: 1, seat: 12, nod: 0.1, h1: [22, -28] }); cake(195, F0 - 20, 0.7, 1); person('widow', 214, F0, { k: 0.92, nod: 0.3, h1: [20, -50], h2: [14, -48] }); }
    }); void s;
  };
  /** 母亲坐在地上；full 1 = 怀里抱着不动的孩子 */
  const mother = (x, now, full, nod = 0.35, h1) => { person('widow', x, F0, { k: 0.92, face: -1, sit: 1, seat: 12, nod, lean: 0.12, h1: h1 ?? [20, -20], h2: [14, -20], breath: Math.sin(now * 1.8) * 0.8 }); if (full) { put(x, F0, 1, () => { lying(38, -20, 0.58, 0.32); sleeve([[4, -46], [15, -30], [30, -26]], FOLK.widow.cloth, FOLK.widow.skin); }, 0, -1); } };
  const carry = (x, y, face, now, st, alive) => { person('elijah', x, y, { k: 0.92, face, step: st, h1: [25, -50], h2: [18, -46], nod: 0.14 }); put(x, y, 1, () => { if (alive) { put(20, -44, 1, () => person('boy', 0, 0, { k: 0.56, face: -1, sit: 1, seat: 9, nod: 0.2, h1: [30, -58], h2: [22, -54] })); sleeve([[3, -72], [10, -54], [28, -42]], FOLK.elijah.cloth, FOLK.elijah.skin); } else { lying(46, -46, 0.56, 0.12); sleeve([[4, -72], [9, -54], [26, -42]], FOLK.elijah.cloth, FOLK.elijah.skin); } }, 0, face); };
  /** 从楼下 (240) 走到楼梯底，再折回来上楼，到床边 */
  const path = (t) => { if (t < 0.3) return [lerp(190, 408, t / 0.3), F0, 1]; if (t < 0.85) { const k = (t - 0.3) / 0.55; return [lerp(408, 296, k), lerp(F0, F1, k), -1]; } return [lerp(296, 232, (t - 0.85) / 0.15), F1, -1]; };
  const upstairs = (mode) => ({ s, now, p }) => {
    const v = cam(p, now); rooms(v, now, { night: 1, fire: 0.25, lampUp: 1, lampDown: 0.7 });
    lens(v, 1, () => {
      store(0, 0, 60 + 178 + 12); if (p.beam > 0.01) above(170, 108, p.beam, now);
      mother(178, now, 0, mode === 'down' ? 0.3 - ramp(cl(1 - p.t), 0.3, 0.5) * 0.5 : 0.36);
      if (mode === 'bed') {
        const po = p.pose, cry = cl(1 - Math.abs(po - 1)); let low = ramp(po, 1.1, 2); if (B2(p, s, now)) low *= 0.5 + 0.5 * Math.cos(cl(s / 6) * Math.PI * 2);
        lying(190, 100, 0.6, 0); const x = lerp(232, 198, low);
        person('elijah', x, F1, { k: 0.92, face: -1, sit: low * 0.55, seat: 30, lean: low * 1.32, nod: lerp(0.2, 0.1, low) - cry * 0.5, h1: low > 0.05 ? [lerp(14, 58, low), lerp(-46, -20, low)] : [lerp(14, 22, cry), lerp(-46, -104, cry)], h2: low > 0.05 ? [lerp(8, 44, low), lerp(-44, -18, low)] : [lerp(8, 4, cry), lerp(-44, -106, cry)], breath: Math.sin(now * 2.4) });
      } else { const [x, y, f] = path(p.t), st = gait('c' + mode, x), F = mode === 'down' ? -f : f; carry(x, y, F, now, st, p.life > 0.5); }
    });
  };
  const B2 = (p) => p.z < 1 && p.beam < 0.02; // 全景那一刻：再伏一次，再起来

  return {
    /** 亚哈的王宫：石板亮得照出人影，窗外是葡萄园 */
    palace({ now, p }) {
      const v = cam(p, now); G.ivory(v, now, { time: 'day' });
      lens(v, 1, () => {
        for (let n = 0; n < 5; n++) { const x = p.ex - 14 - n * 30; if (x > -60) oval(x, 247 + (n % 2) * 3, 6, 1.8, 'rgba(236,220,190,.5)'); } // 脚上的灰，一步一个印子
        fade(0.2, () => { g.save(); g.translate(0, 492); g.scale(1, -1); S0.person('elijah', p.ex, 246, { step: p.ex < 126 ? p.ex * 0.13 : null }); g.restore(); });
        for (const x of [386, 420]) person('northguard', x, 246, { face: -1, h1: [18, -58] });
        person('ahab', IVORY.seat, IVORY.dais, { face: -1, sit: 1, seat: IVORY.sitH, nod: lerp(0, -0.12, p.look), lean: lerp(0.02, 0.12, p.say) });
        const x = p.ex; person('elijah', x, 246, { step: gait('p', x), h1: p.say > 0.02 ? [lerp(8, 27, p.say), lerp(-40, -86, p.say)] : null, breath: Math.sin(now * 1.6) * 0.7 });
      });
    },
    /** 同一片天底下 */
    under({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [310, 24, 15], hills: ['#8aa58a', '#6f9468'] });
      lens(v, 0.6, () => { flat(206, '#86a860'); for (let r = 0; r < 3; r++) for (let n = 0; n < 26; n++) oval(-420 + n * 42 + r * 12, 212 + r * 7, 11, 5, r % 2 ? '#5f8c48' : '#6f9c52'); put(-70, 212, 1, () => { box(-60, -40, 120, 42, '#d8c09a'); box(-34, -64, 40, 30, '#cbb088'); for (let n = 0; n < 6; n++) box(-60 + n * 21, -46, 12, 8, '#d8c09a'); }); });
      lens(v, 1, () => { flat(230, '#cda873'); grit(230); for (let n = 0; n < 9; n++) bush(-300 + n * 104, 232, 0.6 + RN[n] * 0.3, '#6f9a52'); if (p.beam > 0.01) above(p.ex, 224, p.beam, now); const x = p.ex; person('elijah', x, 246, { step: gait('u', x), nod: -0.3 * p.up, breath: Math.sin(now * 1.7) * 0.7 }); });
    },
    /** 乌鸦自己抢自己吃 */
    raven({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#b7a48e', '#9d8a74'] }); const d = 0.5 + 0.5 * Math.sin(now * 3.4);
      lens(v, 1, () => { limb([[-300, 190], [60, 182], [200, 172], [420, 178]], '#6b4e3e', 14); limb([[250, 174], [330, 120], [350, 60]], '#6b4e3e', 7); limb([[90, 180], [60, 130]], '#6b4e3e', 5); oval(228, 166, 17, 6, '#d9a35c'); oval(228, 164, 14, 4, '#e9bd7c'); raven(188, 170, 1.5, now, { dip: d * p.eat, food: d < 0.35 ? 'bread' : null }); const x = lerp(420, 292, ramp(s, 0.8, 2.6)); raven(x, 160 - Math.sin(ramp(s, 0.8, 2.6) * Math.PI) * 30, 1.25, now, { face: -1, fly: s < 2.6 ? 1 : 0 }); });
    },
    brook: (o) => gorge(o), dry: (o) => gorge(o),
    walk({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [300, 20, 17], hills: ['#c7a284', '#ad8566'] });
      lens(v, 0.6, () => { flat(208, '#d6ac74'); for (let n = 0; n < 9; n++) put(-300 + n * 100, 212, 0.55, () => { limb([[0, 0], [2, -46], [-14, -74]], '#7d5f4e', 6); limb([[1, -40], [20, -70]], '#7d5f4e', 4); limb([[-8, -62], [-26, -70]], '#7d5f4e', 3); }); });
      lens(v, 1, () => { flat(228, '#d9ae78'); crack(226); for (const [x, k] of [[60, 1.05], [390, 1.25], [-150, 1]]) put(x, 232, k, () => { limb([[0, 0], [3, -52], [-16, -86]], '#6b5044', 8); limb([[2, -46], [24, -84]], '#6b5044', 5); limb([[-10, -72], [-32, -82]], '#6b5044', 3.6); limb([[14, -66], [34, -66]], '#6b5044', 3); });
        put(330, 262, 1, () => { limb([[-24, 0], [-14, -14], [6, -16], [22, -4]], '#efe4cc', 3); for (let n = 0; n < 5; n++) limb([[-12 + n * 6, -14], [-10 + n * 6, -2]], '#efe4cc', 2.4); oval(30, -4, 8, 5, '#efe4cc'); }); // 牲畜的骨架
        const x = p.ex; person('elijah', x, 250, { step: gait('l', x), lean: 0.16, nod: 0.14 }); });
      S.dust(210, now, 0.18);
    },
    gate: zGate, ask: zGate, gate2: zGate,
    home: kitchen, fire: kitchen, home2: kitchen, jar2: kitchen,
    /** 油：瓶子斜过来，一条细线，一天又一天 */
    pour({ now, p }) {
      const v = cam(p, now), cyc = 0.5 - 0.5 * Math.cos(now * 1.1 * p.day), nt = cyc; wash(['#6b4a48', '#8a6250', '#a5795a'], -60, 230);
      lens(v, 1, () => { box(214, 40, 86, 78, '#4a352c', 4); box(221, 47, 72, 64, mix('#8fd0e4', '#1c2452', nt)); if (nt < 0.5) oval(274, lerp(62, 100, nt * 2), 8, 8, '#fff0bc'); else { oval(244, lerp(100, 60, nt * 2 - 1), 7, 7, '#f1ecd8'); for (let n = 0; n < 6; n++) oval(228 + RN[n] * 58, 54 + RN[n + 9] * 48, 1, 1, '#fff'); } box(255, 47, 4, 64, '#4a352c');
        flat(218, '#6b4530'); box(-1500, 214, 3400, 7, '#8f6242'); poly([[142, 194], [226, 194], [212, 218], [156, 218]], '#b3693e'); oval(184, 194, 42, 8, '#8a4a2a'); oval(184, 195, 36, 6, '#f1e4c4'); oval(184, 195, lerp(6, 22, p.tip), lerp(1.5, 4, p.tip), '#e0b03c');
        const t = p.tip; put(130, 118, 1.5, () => { g.beginPath(); g.moveTo(-6, -38); g.lineTo(6, -38); g.lineTo(6, -28); g.bezierCurveTo(22, -20, 18, 8, 10, 12); g.lineTo(-10, 12); g.bezierCurveTo(-18, 8, -22, -20, -6, -28); g.closePath(); g.fillStyle = '#8a5a3f'; g.fill(); limb([[-7, -38], [7, -38]], '#5f3a28', 4); limb([[-15, -12], [15, -12]], '#c98f64', 2); }, t * 1.75);
        limb([[-40, 190], [40, 152], [104, 126]], FOLK.widow.cloth, 30); limb([[86, 134], [112, 124]], FOLK.widow.band, 25); limb([[104, 126], [128, 116]], FOLK.widow.skin, 17); for (let n = 0; n < 4; n++) limb([[126, 106 + n * 7], [144, 108 + n * 7]], FOLK.widow.skin, 7);
        if (t > 0.9) { const x = 186 + Math.sin(now * 2) * 0.6; limb([[186, 130], [x, 194]], '#f0c04a', 3); limb([[186.6, 130], [x + 0.6, 194]], '#ffe79a', 1); } glow(184, 160, 70, 0.25); });
    },
    meal({ now, p }) {
      const v = cam(p, now); rooms(v, now, { night: p.night, fire: 0.7 }); lens(v, 1, () => { store(1, 1, 300); poly([[150, 236], [250, 236], [262, 246], [138, 246]], '#8c3a4a'); cake(184, 238, 1); cake(208, 239, 1); cake(196, 234, 1); person('elijah', 126, F0 + 2, { k: 0.92, sit: 1, seat: 12, legs: 'cross', h1: [24, lerp(-26, -48, 0.5 + 0.5 * Math.sin(now * 1.1))] }); person('widow', 268, F0 + 2, { k: 0.92, face: -1, sit: 1, seat: 12, h1: [26, -24] }); person('boy', 222, F0, { k: 0.62, face: -1, sit: 1, seat: 12, h1: [15, lerp(-30, -48, 0.5 + 0.5 * Math.sin(now * 2.1))] }); cake(222 - 10, F0 - 24 - 6 * (0.5 + 0.5 * Math.sin(now * 2.1)), 0.5); });
    },
    /** 躺在垫子上的孩子 */
    mat({ now, p }) {
      const v = cam(p, now); rooms(v, now, { night: 0.45, fire: 0.3 }); lens(v, 1, () => { store(0, 0, 300); box(88, 234, 108, 9, '#7a5f7a', 4); box(88, 226, 24, 10, '#cbb89a', 4); lying(182, 230, 0.68, 0, { breath: (1 - p.drop) * Math.sin(now * 3) * 1.2, h2: [2, -34] }); poly([[132, 224], [186, 224], [192, 238], [128, 238]], '#a88a9a');
        const d = p.drop; limb([[126, 224], [lerp(134, 122, d), lerp(218, 240, d)]], FOLK.child.skin, 5); oval(lerp(134, 122, d), lerp(218, 242, d), 3, 3, FOLK.child.skin); person('widow', 222, F0, { k: 0.92, face: -1, sit: 0.8, seat: 15, lean: 0.55, nod: 0.25, h1: [lerp(64, 60, d), lerp(-22 + Math.sin(now * 1.6) * 2, -18, d)], h2: [46, -16] }); jar(70, 242, 0.55); });
    },
    sick({ now, p }) {
      const v = cam(p, now); rooms(v, now, { night: p.night, fire: 0.3, lampDown: 0.8 }); const a = p.ask, r = p.reach;
      lens(v, 1, () => { store(1, 1); person('elijah', lerp(84, 118, r), F0, { k: 0.92, step: gait('s', lerp(84, 118, r)), lean: r * 0.35, nod: 0.12, h1: [lerp(8, 38, r), lerp(-40, -48, r)], h2: [lerp(-4, 32, r), lerp(-40, -44, r)] }); mother(204, now, 1, lerp(0.4, -0.22, a)); });
    },
    climb: upstairs('climb'), bed: upstairs('bed'), down: upstairs('down'),
    /** 孩子的手 */
    finger({ s, now, p }) {
      const v = cam(p, now), m = ramp(p.move, 0.3, 0.6), tw = Math.max(0, Math.sin((s - 1.4) * 3)) * m, br = ramp(s, 3, 4) * (0.5 - 0.5 * Math.cos((s - 3) * 1.9)); wash(['#3a2838', '#5c4250', '#7a5a58'], -60, 230);
      lens(v, 1, () => { glow(290, 60, 200, 0.5, '255,206,130'); flat(196, '#cbb89a'); for (let n = 0; n < 8; n++) limb([[-300 + n * 120, 214 + (n % 3) * 12], [-240 + n * 120, 210 + (n % 3) * 12]], 'rgba(120,96,80,.35)', 2); const h = 10 * br; g.beginPath(); g.moveTo(-1200, 200); g.lineTo(-40, 170); g.quadraticCurveTo(70, 92 - h, 176, 122 - h * 0.7); g.quadraticCurveTo(236, 150, 250, 200); g.closePath(); g.fillStyle = MORE.boy.cloth; g.fill(); for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(20 + n * 46, 124 - h * 0.8 + n * 4); g.quadraticCurveTo(30 + n * 46, 160, 14 + n * 50, 196); g.strokeStyle = MORE.boy.shade; g.lineWidth = 3; g.stroke(); }
        const sk = FOLK.child.skin; limb([[120, 150 - h * 0.5], [176, 178], [226, 186]], MORE.boy.shade, 27); limb([[214, 185], [250, 188]], sk, 15); oval(262, 188, 17, 12, sk); for (let n = 0; n < 4; n++) { const up = n === 1 ? tw * 13 : n === 2 ? tw * 4 : 0; limb([[270, 182 + n * 4], [286, 180 + n * 5 - up], [299, 186 + n * 4 - up * 0.7]], n % 2 ? sk : '#a5683f', 6.4); } limb([[256, 180], [268, 170], [278, 172]], sk, 6.4); });
    },
    alive({ now, p }) {
      const v = cam(p, now); rooms(v, now, { night: p.night, fire: 0.6, lampDown: 1 }); const gv = p.give, h = p.hug;
      lens(v, 1, () => { store(0, 0, 330); glow(220, 180, 120, 0.3, '255,214,150');
        if (gv < 0.5) { carry(168, F0, 1, now, null, 1); person('widow', 244, F0, { k: 0.92, face: -1, lean: 0.12, h1: [34, -58], h2: [28, -62] }); }
        else { person('elijah', 150, F0, { k: 0.92, nod: 0.12 }); person('widow', 256, F0, { k: 0.92, face: -1, sit: 0.75, seat: 15, lean: 0.12, nod: lerp(-0.15 * p.look, 0.5, ramp(h, 0.4, 1)), h1: [20, -32], h2: [14, -38], breath: Math.sin(now * 2.6) }); person('boy', 234, F0, { k: 0.62, face: 1, h1: [26, -66], h2: [22, -70], nod: 0.15 }); sleeve([[253, 193], [240, 200], [226, 202]], FOLK.widow.cloth, FOLK.widow.skin); } });
    },
    /** 屋顶上往南看 */
    roof({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [120, 128, 14], hills: ['#6a4a70', '#523a5e'] });
      lens(v, 0.45, () => { flat(208, '#7a5060'); for (let n = 0; n < 7; n++) { const x = 262 + n * 13 + Math.sin(now * 0.5 + n) * 2; soldier(x, 199 - Math.sin(n) * 1.5, 0.9, '#5a2f4a', '#3a2432', 0.7 * p.far); } });
      lens(v, 0.7, () => { for (let n = 0; n < 11; n++) house(-460 + n * 112, 258, 0.9 + RN[n] * 0.2, n % 3 === 1 ? 1 : 0, '#8a6470', '#6d4c5e'); });
      lens(v, 1, () => { box(-1500, 236, 1760, 400, '#a57c74'); box(-1500, 230, 1768, 10, '#c49a86', 2); for (let n = 0; n < 40; n++) box(-600 + RN[n] * 840, 250 + RN[n + 40] * 80, 20, 3, 'rgba(70,40,50,.2)', 1); jar(80, 230, 0.9, '#a5613c'); person('elijah', 210, 230, { h1: [lerp(8, 14, p.far), lerp(-40, -96, p.far)], breath: Math.sin(now * 1.5) * 0.7 }); });
    },
  };

  /** 基立溪：两边石壁，中间一条水。water 1 满 → 0 干；time 0 清早 0.5 白天 1 傍晚 */
  function gorge({ s, now, p, B }) {
    const v = cam(p, now), w = p.water, T = p.time, dk = ramp(T, 0.55, 1), dn = 1 - ramp(T, 0, 0.45);
    sky('day', v, now, { hills: null }); if (dn > 0.01) fade(dn, () => sky('dawn', v, now, { hills: null })); if (dk > 0.01) fade(dk, () => sky('dusk', v, now, { hills: null }));
    const tone = (c, d) => mix(c, d, Math.max(dk * 0.8, dn * 0.45));
    lens(v, 0.6, () => { poly([[-1500, 600], [-1500, -300], [40, -300], [70, -20], [120, 60], [134, 150], [170, 220], [170, 600]], tone('#c09a78', '#6a4560')); poly([[1900, 600], [1900, -300], [330, -300], [300, -30], [262, 40], [256, 140], [226, 220], [226, 600]], tone('#a88264', '#5a3a56')); });
    lens(v, 1, () => {
      flat(232, tone('#c9a27a', '#7a5262')); poly([[-1500, 236], [-1500, -300], [-60, -300], [-30, -20], [16, 70], [6, 150], [48, 236]], tone('#a87f60', '#563650')); for (const [x, y] of [[-80, 40], [-40, 110], [-90, 170], [-20, 190]]) limb([[x, y], [x + 30, y + 6], [x + 52, y]], tone('#8c674c', '#452a42'), 3);
      // 右边石壁，伸出来一块岩檐
      poly([[1900, 238], [1900, -300], [440, -300], [424, -20], [392, 40], [402, 96], [280, 116], [262, 132], [280, 142], [392, 150], [410, 190], [416, 238]], tone('#97704f', '#4a2f48')); poly([[402, 96], [280, 116], [262, 132], [400, 122]], tone('#c09a74', '#6d4860')); poly([[280, 142], [392, 150], [410, 190], [416, 238], [330, 238]], 'rgba(40,20,30,.16)');
      // 水：窄窄一条，从后面弯到前面
      const bed = [[196, 232], [216, 232], [214, 240], [180, 250], [196, 262], [240, 276], [250, 420], [40, 420], [90, 282], [120, 262], [128, 248], [180, 238]]; poly(bed, tone('#a37a58', '#5c3c4c'));
      if (w > 0.02) { const mx = (y) => (y < 240 ? 204 : y < 262 ? lerp(172, 158, (y - 240) / 22) : 160); poly(bed.map(([x, y]) => [lerp(mx(y), x, 0.25 + 0.7 * w), y + (1 - w) * 2]), tone('#5fa8bc', '#4a5a86')); for (let n = 0; n < 12; n++) { const u = fr(now * 0.3 + n / 12), y = 246 + u * 60, x = lerp(168, 160, u) + (RN[n] - 0.5) * (20 + u * 80) * w; limb([[x - 6, y], [x + 7, y + 1]], `rgba(236,250,250,${0.7 * Math.sin(Math.PI * u)})`, 1.8); } }
      else for (let n = 0; n < 9; n++) { const x = 118 + (n % 3) * 34, y = 256 + Math.floor(n / 3) * 18; limb([[x, y], [x + 11, y + 5], [x + 26, y + 1]], 'rgba(70,40,30,.5)', 2); limb([[x + 11, y + 5], [x + 8, y + 12]], 'rgba(70,40,30,.5)', 1.6); }
      for (const [x, y, k] of [[94, 250, 0.7], [246, 252, 0.5], [70, 276, 1], [268, 290, 0.9]]) rock(x, y, k, tone('#a88f78', '#6a5064'), tone('#8c7460', '#523c50')); if (w > 0.4) for (const [x, y] of [[104, 238], [236, 236], [58, 240]]) bush(x, y, 0.5, tone('#6f9a5a', '#4a5a56')); else for (const [x, y] of [[104, 238], [236, 236]]) for (let n = 0; n < 4; n++) limb([[x, y], [x - 8 + n * 5, y - 14]], '#a58a5a', 1.6);
      // 石头桌
      rock(266, 240, 1.0, tone('#b59c84', '#745668'), tone('#957c66', '#5a4254'));
      if (p.beam > 0.01) above(p.ex, 226, p.beam, now);
      const lie = p.lie, x = p.ex, dr = p.drink, wake = p.wake;
      if (lie > 0.02 && lie < 0.98 || lie <= 0.02) { if (dr > 0.02) { const hh = 0.5 + 0.5 * Math.sin(now * 1.7), dip = lerp(4, 10, 1 - w); person('elijah', x, 240, { face: -1, sit: 0.62 * dr, seat: 20, lean: 0.92 * dr, nod: 0.1, h1: [lerp(8, 40, dr), lerp(-40, dip - 9 * hh * (w < 0.1 ? 1 : 0.4), dr)], h2: [lerp(-4, 34, dr), lerp(-40, dip - 9 * hh * (w < 0.1 ? 1 : 0.4), dr)] }); if (w < 0.1) for (let n = 0; n < 7; n++) { const u = fr(now * 0.9 + n / 7); oval(x - 38 + (RN[n] - 0.5) * 10, 240 + dip - 8 + u * 14, 1.8, 1.8, `rgba(130,86,58,${Math.sin(Math.PI * u) * dr})`); } } else { const k = ramp(lie, 0.55, 1); person('elijah', lerp(x, 322, k), 240, { face: k > 0 ? -1 : -1, step: k > 0 ? null : gait('b', x), sit: k, seat: 12, nod: lie < 0.02 && B.set === 'dry' ? -0.25 : 0.1 }); } }
      else { person('elijah', 326, 240, { face: -1, sit: 1, seat: 12, nod: wake > 0.5 ? -0.2 : 0.4, h1: wake > 0.5 ? [26, -34] : null, breath: Math.sin(now * 1.4) * 0.8 }); }
      if (lie > 0.5) poly([[300, 238], [368, 238], [374, 245], [296, 245]], '#5a4632');
      // 乌鸦：1 清早送来，2 傍晚又来
      const bd = p.bird; if (bd > 0.05) { const go = (t0, sx, sy, tx, ty, food, id) => { const u = ramp(s, t0, t0 + 1.8), y = lerp(sy, ty, u) + Math.sin(u * Math.PI) * 10; raven(lerp(sx, tx, u), y, 0.95, now + id, { fly: u < 0.98 ? 1 : 0, face: tx > sx ? 1 : -1, food: u < 0.98 ? food : null, dip: u > 0.98 ? 0.3 : 0 }); if (u > 0.98) (food === 'bread' ? oval(id === 1 ? 262 : 270, 215, 8, 4, '#d9a35c') : poly([[272, 211], [286, 212], [283, 220], [274, 219]], '#9c4a3a')); }; go(0.4, 90, -40, 232, 236, 'bread', 1); go(1.3, 150, -70, 206, 240, 'meat', 2); if (bd > 1.5) { go(2.4, 40, 10, 178, 238, 'bread', 3); raven(60 + Math.sin(now * 0.5) * 60, 40 + Math.sin(now) * 8, 0.7, now, { fly: 1 }); } }
    });
  }
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
