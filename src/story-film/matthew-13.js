// 《马太福音》第 13 章，「讲成故事」：从前收税的马太坐在人群后面，听了一天的比喻，一笔一笔地算。耶稣只画成一团光。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { BETHANY, BOAT, GOSPEL_FOLK, HOUSE, LAKE, LIGHT, SYN, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 146, z: 1 };
const START = {
  shore: { ...C, aboard: 0, bag: 0, more: 0, peb: 0 }, tale: { ...C, aboard: 1, bag: 1, more: 1, peb: 3 },
  field: { ...C, x: -70, bird: 0, rock: 0, burn: 0, thorn: 0, good: 0 }, fieldLate: { ...C, x: 900, bird: 0, rock: 1, burn: 0, thorn: 0.4, good: 0 }, fieldGood: { ...C, x: 900, bird: 1, rock: 1, burn: 1, thorn: 1, good: 0.3 },
  ask: { ...C, look: 0, rub: 0 }, desk: { ...C, thorn: 0, nod: 0 }, deskLeft: { ...C, go: 0 },
  dark: { ...C, x: 430, seed: 0 }, farm: { ...C, grow: 0, ear: 0, run: 0, sleeve: 0, wind: 0 }, farmTalk: { ...C, grow: 1, ear: 1, run: 1, sleeve: 1, wind: 0 }, shoreLate: { ...C, aboard: 1, bag: 1, more: 1, up: 0 },
  mustard: { ...C, grow: 0, bird: 0 }, dough: { ...C, cover: 0, rise: 0, away: 0 },
  room: { ...C, ask: 0, nod: 0, count: 0 }, roomLate: { ...C, ask: 0, nod: 0, count: 0 },
  reap: { ...C, down: 0, fire: 0, shine: 0, pull: 0 }, dig: { ...C, hit: 0, look: 0, cover: 0 }, sell: { ...C, x: 330, pile: 0 },
  pearl: { ...C, open: 0, pay: 0 }, net: { ...C, haul: 0, sort: 0 }, syn: { ...C, hush: 0, shut: 0, dim: 0 }, away: { ...C, x: 0 },
};
export const BEATS = chain(START, [
  ['马太坐在湖边的沙地上', 'shore', 8, { cx: 170, cy: 160, z: 1.15 }],
  ['坐在他前面的一个女人', 'shore', 6, { bag: 1, cx: 142, cy: 204, z: 2.3 }],
  ['在船上坐下', 'shore', 7, { aboard: 1, more: 1, cx: 220, cy: 140, z: 0.8 }],
  ['马太习惯数数', 'shore', 6, { cx: 122, cy: 196, z: 2 }],
  ['有一个撒种的人出去撒种', 'shore', 6, { cx: 292, cy: 150, z: 1.6 }],
  ['有的种子落在路边', 'field', 7, { x: 74, bird: 1, cx: 60, cy: 178, z: 1.5 }],
  ['有的落在石头多', 'field', 8, { x: 330, rock: 1, burn: 1, cx: 222, cy: 200, z: 1.9 }],
  ['有的落在荆棘丛里', 'field', 7, { x: 470, thorn: 1, cx: 400, cy: 194, z: 1.7 }],
  ['到这里就该收手了', 'tale', 6, { cx: 124, cy: 210, z: 2.7 }],
  ['还有的落在好土里', 'field', 8, { x: 660, good: 1, cx: 612, cy: 156, z: 1.05 }],
  ['一百倍。马太收了', 'tale', 6, { peb: 0, cx: 118, cy: 186, z: 2.2 }],
  ['故事到这里就完了', 'tale', 5, { cx: 220, cy: 142, z: 0.85 }],
  ['门徒过来问他', 'ask', 7, { cx: 216, cy: 156, z: 1.2 }],
  ['的奥秘是给你们知道的', 'ask', 6, { cx: 190, cy: 160, z: 1.7 }],
  ['马太朝岸上看过去', 'ask', 7, { look: 1, cx: -40, cy: 170, z: 1.35 }],
  ['先知以赛亚的一段话', 'ask', 7, { look: 0, cx: 168, cy: 142, z: 0.9 }],
  ['马太揉了揉自己的眼睛', 'ask', 6, { rub: 1, cx: 132, cy: 168, z: 2.7 }],
  ['耶稣把撒种的故事又讲了一遍', 'fieldLate', 6, { cx: 330, cy: 146, z: 0.72 }],
  ['路边是听了不明白的人', 'fieldLate', 8, { bird: 1, burn: 1, cx: 130, cy: 190, z: 1.5 }],
  ['荆棘呢', 'desk', 8, { thorn: 1, cx: 182, cy: 172, z: 1.35 }],
  ['马太低下头', 'desk', 6, { nod: 1, cx: 170, cy: 164, z: 2.5 }],
  ['好土是听了', 'fieldGood', 6, { good: 1, cx: 600, cy: 170, z: 1.4 }],
  ['有一个人，把好种子', 'farm', 6, { cx: 110, cy: 166, z: 1.35 }],
  ['他的仇人弯着腰', 'dark', 8, { x: 60, seed: 1, cx: 140, cy: 180, z: 1.5 }],
  ['谁也没有发觉', 'farm', 6, { grow: 1, cx: 80, cy: 196, z: 1.7 }],
  ['等到结了穗', 'farm', 8, { ear: 1, run: 1, cx: 240, cy: 160, z: 1.25 }],
  ['这是仇人干的', 'farm', 5, { cx: 298, cy: 156, z: 2 }],
  ['有个仆人已经把袖子卷起来了', 'farm', 6, { sleeve: 1, cx: 216, cy: 172, z: 2.2 }],
  ['马太坐直了', 'shoreLate', 6, { up: 1, cx: 138, cy: 188, z: 2.2 }],
  ['免得你们拔稗子的时候', 'farmTalk', 7, { cx: 100, cy: 208, z: 2.8 }],
  ['让两样一起长', 'farmTalk', 6, { cx: 236, cy: 158, z: 1.3 }],
  ['仆人把袖子放下来', 'farmTalk', 8, { sleeve: 0, run: 0, wind: 1, cx: 60, cy: 178, z: 1.1 }],
  ['好像一粒芥菜种子', 'mustard', 9, { grow: 1, bird: 1, cx: 204, cy: 132, z: 1 }],
  ['好像酵', 'dough', 7, { cx: 206, cy: 176, z: 1.7 }],
  ['她把面团盖上布', 'dough', 9, { cover: 1, rise: 1, away: 1, cx: 200, cy: 178, z: 1.9 }],
  ['他对人群讲的全是这样的故事', 'shoreLate', 6, { cx: 210, cy: 140, z: 0.8 }],
  ['离开人群，进了屋子', 'room', 7, { ask: 1, cx: 190, cy: 150, z: 1.05 }],
  ['撒好种子的，他说', 'room', 7, { ask: 0, cx: 226, cy: 174, z: 1.7 }],
  ['收割是这世代的终结', 'reap', 7, { down: 1, cx: 200, cy: 130, z: 0.85 }],
  ['收割的人，不是那些', 'reap', 6, { cx: 130, cy: 160, z: 1.6 }],
  ['扔进火炉里，「', 'reap', 7, { fire: 1, pull: 1, cx: 320, cy: 170, z: 1.3 }],
  ['义人要在他们的父的国里发光', 'reap', 8, { fire: 0, shine: 1, cx: 200, cy: 136, z: 0.95 }],
  ['碰到一样硬东西', 'dig', 7, { hit: 1, cx: 206, cy: 196, z: 1.9 }],
  ['把土盖了回去', 'dig', 6, { look: 1, cover: 1, cx: 190, cy: 176, z: 1.4 }],
  ['邻居看着他把锅和床', 'sell', 8, { x: 184, pile: 1, cx: 110, cy: 182, z: 1.5 }],
  ['还有一个商人', 'pearl', 6, { cx: 200, cy: 150, z: 1.1 }],
  ['他打开一块布', 'pearl', 7, { open: 1, cx: 200, cy: 172, z: 1.9 }],
  ['把它买了下来', 'pearl', 7, { pay: 1, cx: 190, cy: 166, z: 1.35 }],
  ['别人算不通这笔账', 'deskLeft', 8, { go: 1, cx: 262, cy: 164, z: 1.15 }],
  ['最后一个讲给打鱼的人听', 'net', 7, { haul: 0.35, cx: 220, cy: 150, z: 0.9 }],
  ['他们拉上岸，坐下来挑', 'net', 8, { haul: 1, sort: 1, cx: 170, cy: 196, z: 1.7 }],
  ['这世代终结的时候也要这样', 'net', 6, { cx: 200, cy: 130, z: 0.85 }],
  ['这一切你们都明白了吗', 'roomLate', 6, { nod: 1, cx: 200, cy: 160, z: 1.3 }],
  ['把今天的故事从头数了一遍', 'roomLate', 8, { count: 1, cx: 134, cy: 214, z: 2.8 }],
  ['后来耶稣回到自己的家乡', 'syn', 7, { cx: 206, cy: 150, z: 1 }],
  ['起先大家都很惊奇', 'syn', 6, { hush: 1, cx: 84, cy: 168, z: 1.9 }],
  ['他母亲叫马利亚', 'syn', 6, { cx: 196, cy: 168, z: 1.5 }],
  ['马太看着那些脸', 'syn', 7, { shut: 1, cx: 330, cy: 176, z: 1.8 }],
  ['先知到哪里都受人尊敬', 'syn', 7, { cx: 214, cy: 160, z: 1.35 }],
  ['他们离开了那座小城', 'away', 9, { x: 1, cx: 210, cy: 146, z: 0.9 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, sower: { ...GOSPEL_FOLK.farmer }, enemy: { ...GOSPEL_FOLK.graveman, top: '#4a4462', cloth: '#4a4462', shade: '#37324c', wrap: '#5d5678', band: '#221e2e', sash: '#4a3a4a', edge: '#4a4258', gown: 1 }, owner: { ...GOSPEL_FOLK.zebedee, top: '#4f7f6f', cloth: '#4f7f6f', shade: '#3a6154', sash: '#e9c27a' }, merchant: { ...GOSPEL_FOLK.rich, top: '#2f6f8f', cloth: '#2f6f8f', shade: '#22536c', beard: '#3a2a22' } }), X = gospelStage(S, K);
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, flat, bush, rock } = S, { tone, crowd, little } = X.A;
  const RIM = { rim: 0.5, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, W1 = (n) => ((n % 1) + 1) % 1;
  const walks = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.4 ? now * 7 : null);
  const sit = (w, x, y, face, now, o = {}) => person(w, x, y, { sit: 1, seat: 12, legs: 'cross', face, breath: br(now, x), ...o });
  const stone = (x, y, k = 1, c = '#8f8780') => { oval(x, y + 1, 4.6 * k, 2.6 * k, 'rgba(60,40,30,.35)'); oval(x, y, 4.4 * k, 3 * k, c); oval(x - 1, y - 1, 1.8 * k, 1 * k, 'rgba(255,255,255,.4)'); };

  /** 湖边：马太坐在最后面，脚前几颗石子 */
  function shore({ now, p, B }) {
    const v = cam(p, now), up = p.up ?? 0; X.lake(v, now, { boat: 0, nets: 0, far: 3 }); const by = 206 + Math.sin(now * 0.9) * 1.6, a = p.aboard, peb = p.peb ?? 0;
    lens(v, 0.9, () => { crowd(-380, 30, 226, Math.round(lerp(9, 20, p.more)), now, { k: 1.25, seed: 4, spread: 8, face: 1 }); crowd(430, 760, 226, Math.round(lerp(6, 16, p.more)), now, { k: 1.25, seed: 31, spread: 8, face: -1 }); });
    lens(v, 1, () => {
      X.boat(318, by, 0.8, { now, rot: Math.sin(now * 0.7) * 0.012, crew: () => { if (a > 0.55) X.jesus(-10, BOAT.floor - 6, now, { h: 88, a: ramp(a, 0.55, 0.9) }); } }); if (a < 0.8) X.jesus(lerp(250, 296, ramp(a, 0, 0.55)), 240, now, { h: 96, a: 1 - ramp(a, 0.5, 0.8), lean: 0.1 });
      for (const [w, x, y, f] of [['man2', 236, 254, 1], ['bearer3', 384, 252, -1], ['widowp', 420, 256, -1], ['shepherd', 282, 262, 1]]) sit(w, x, y, f, now, { nod: 0.04 });
      sit('boy', 212, 258, 1, now, { k: 0.72 });
      const bx = lerp(150, 206, p.bag), look = Math.sin(Math.PI * cl(p.bag)) > 0.25 && B.p.cx < 160; sit('woman', 180, 262, look ? -1 : 1, now, { h1: look ? [24, -20] : [24, -18], nod: 0.06 });
      X.basket(bx, 268, 0.62, { loaf: 2 });
      sit('levi', 104, 266, 1, now, { nod: 0.14 - up * 0.2, lean: 0.1 - 0.14 * up, h1: [26, -14 - 6 * Math.max(0, Math.sin(now * 1.4))], h2: [14, -18], breath: br(now) + up * 2 });
      for (let n = 0; n < 4; n++) { const gone = n < peb ? cl(peb - n) : 0; stone(134 + n * 9, 268 + gone * 9 + (n % 2), 1, gone > 0.5 ? '#6a5a50' : '#cfc4b4'); }
    });
  }

  const FY = 238;
  const stalk = (x, y, h, now, { ear = 0, c = '#6f9a4a', weed = 0, wind = 0 } = {}) => { if (h < 0.6) return; const w = Math.sin(now * (1.2 + wind) + x * 0.03) * h * (0.08 + 0.12 * wind) + wind * h * 0.16, col = ear > 0.5 ? (weed ? '#8a9a4a' : '#e0b550') : c; limb([[x, y], [x + w * 0.4, y - h * 0.5], [x + w, y - h]], col, 2.2); if (h > 7) for (const f of [-1, 1]) limb([[x + w * 0.3, y - h * 0.35], [x + w * 0.4 + f * Math.min(7, h * 0.35), y - h * 0.6]], col, 1.6); if (ear > 0.05) { if (weed) for (let n = 0; n < 4; n++) oval(x + w + (n % 2 ? 2.6 : -2.6), y - h + n * 4 - 5, 1.7 * ear, 3 * ear, '#4a3a4f', n % 2 ? 0.5 : -0.5); else { oval(x + w, y - h - 4 * ear, 2.9 * ear, 6.8 * ear, '#f0cf74', 0.15); limb([[x + w, y - h - 8 * ear], [x + w + 2, y - h - 15 * ear]], '#e6bd58', 1); } } };
  const thorns = (x, y, k, now) => { if (k < 0.03) return; put(x, y, k, () => { for (let n = 0; n < 7; n++) { const t = (n - 3) / 3, w = Math.sin(now * 0.8 + n) * 1.4, P = [[t * 6, 0], [t * 20, -26 - RN[n] * 8], [t * 30 + w, -50 - RN[n + 9] * 14 + Math.abs(t) * 16], [t * 42 + w, -46 + Math.abs(t) * 20]]; limb(P, n % 2 ? '#6a5a3c' : '#57693c', 3); for (let m = 1; m < 4; m++) { const [a, b] = P[m]; limb([[a, b], [a + 6, b - 5]], '#4a4030', 1.6); limb([[a, b], [a - 5, b - 6]], '#4a4030', 1.6); } } }); };
  const bird = (x, y, k, now, fly = 1, c = '#3a3344', f = 1) => put(x, y, k, () => { const w = Math.sin(now * 10 + x * 0.1) * 9 * fly; if (fly > 0.3) for (const s of [-1, 1]) poly([[-3, -4], [s * 8 - 2, -16 - w], [s * 18 - 4, -13 - w * 1.3], [5, -2]], c); oval(0, -3, 9, 4.6, c, -0.1); poly([[-7, -4], [-18, -7], [-17, -1]], c); oval(8, -7, 4.2, 4, c); poly([[11, -8], [17, -6], [11, -5]], '#d9a03f'); if (fly < 0.3) { limb([[-1, 1], [-1, 6]], '#8a6a34', 1.2); limb([[3, 1], [3, 6]], '#8a6a34', 1.2); } }, 0, f);
  const bag = (x, y) => { limb([[x - 6, y - 78], [x + 12, y - 46]], '#7a5a3a', 2.4); poly([[x + 2, y - 52], [x + 20, y - 52], [x + 23, y - 34], [x + 12, y - 29], [x, y - 34]], '#d9c08a'); };
  const throwSeed = (x, y, now, c = '248,222,140', f = 1) => { for (let n = 0; n < 11; n++) { const u = W1(now * 0.75 + n * 0.09); oval(x + f * (32 + u * (26 + RN[n] * 34)), y - 68 - Math.sin(u * 2.2) * 14 + u * u * 74, 1.7, 1.5, `rgba(${c},${1 - u * 0.4})`); } };
  /** 四样地：路 x -20–110、石头 160–290、荆棘 330–470、好土 510 往右 */
  function field({ now, p, B }) {
    const v = cam(p, now), t = B.set === 'field' ? 'dawn' : 'dusk'; sky(t, v, now, { sun: [250, lerp(120, 40, p.burn), 18], hills: [tone('#a5a08c', t), tone('#94936a', t)], y: 180 });
    lens(v, 0.55, () => { flat(194, tone('#b0ad6c', t)); for (let n = 0; n < 9; n++) S.house(-420 + n * 38, 204 - (n % 3) * 6, 0.42, 0, tone('#d8bd92', t), tone('#b99b70', t)); for (let n = 0; n < 6; n++) X.olive(120 + n * 170, 204, 0.5 + RN[n] * 0.2, now, t); });
    const st = walks(p, B, 'x', now), sw = Math.sin(now * 2.4);
    lens(v, 1, () => {
      flat(226, tone('#a0744a', t)); for (let r = 0; r < 4; r++) limb([[-1500, 234 + r * r * 5 + r * 5], [1900, 234 + r * r * 5 + r * 5]], 'rgba(90,54,34,.2)', 2.4);
      poly([[-20, 226], [104, 226], [70, 340], [-110, 340]], tone('#dcc294', t)); for (const u of [6, 60]) limb([[u + 8, 228], [u - 30, 340]], 'rgba(130,92,56,.35)', 3);
      poly([[152, 228], [292, 228], [300, 340], [126, 340]], tone('#bfa283', t)); for (let n = 0; n < 12; n++) rock(158 + n * 11.6, 240 + (n % 3) * 12, 0.42 + RN[n + 3] * 0.42, tone('#b3a592', t), tone('#8f8272', t));
      for (let n = 0; n < 11; n++) { const a = 160 + n * 11.5, h = p.rock * (15 + RN[n] * 9), d = p.burn; put(a, FY + (n % 2) * 7, 1, () => { if (h > 1) { const q = d * 9; limb([[0, 0], [q * 0.2, -h * 0.6 * (1 - d * 0.3)], [q, -h * (1 - d * 0.55)]], X.mix('#6fae4a', '#a5763a', d), 2.4); for (const f of [-1, 1]) limb([[q * 0.4, -h * 0.55 * (1 - d * 0.4)], [f * 6 + q * 0.6, -h * 0.78 * (1 - d * 0.7)]], X.mix('#83c258', '#b98a4a', d), 2.4); } }); }
      for (let n = 0; n < 10; n++) stalk(336 + n * 14, FY, 20 * (1 - 0.3 * p.thorn), now, { c: X.mix('#7fb055', '#a8a060', p.thorn) }); for (let n = 0; n < 5; n++) thorns(338 + n * 30, FY + 6 + (n % 2) * 6, lerp(0.3, 1.05, p.thorn) + RN[n] * 0.12, now);
      for (let r = 0; r < 2; r++) for (let n = 0; n < 34; n++) stalk(512 + n * 12 + r * 6, FY - 6 + r * 16, p.good * (46 + RN[n + r * 20] * 14), now, { ear: cl(p.good * 2 - 1) });
      if (p.x < 850) { person('sower', p.x, FY + 12, { step: st, h1: [lerp(16, 36, 0.5 + sw * 0.5), lerp(-44, -70, 0.5 + sw * 0.5)], h2: [14, -42], breath: br(now), nod: 0.08 }); bag(p.x, FY + 12); if (p.good < 0.5 || st) throwSeed(p.x, FY + 12, now); }
      if (p.bird > 0.02) { for (let n = 0; n < 9; n++) if (n / 9 > p.bird * 0.7) oval(6 + n * 9, FY + 6 + (n % 3) * 5, 2, 1.6, '#f3d98a'); for (let n = 0; n < 5; n++) { const k = cl(p.bird * 1.4 - n * 0.1), tx = [2, 34, 62, 88, 18][n], pk = k > 0.98 ? Math.max(0, Math.sin(now * 5 + n)) * 4 : 0; bird(lerp(tx - 190, tx, k), lerp(20, FY + 4 + (n % 3) * 9, k) + pk, 1, now + n, k > 0.98 ? 0 : 1, '#3a3344', n % 2 ? -1 : 1); } }
    });
  }
  /** 门徒围上来问；左边是散开的人 */
  function ask({ now, p }) {
    const v = cam(p, now), f = LAKE.floor; X.lake(v, now, { nets: 0 });
    lens(v, 0.9, () => crowd(-520, -170, 226, 14, now, { k: 1.25, seed: 9, spread: 8, face: -1 }));
    lens(v, 1, () => {
      person('man2', -90, f, { face: 1, h1: [14, -88], nod: -0.24, breath: br(now, 1) * 2 }); person('brother2', -38, f + 2, { face: 1, h1: [24, -62 + Math.sin(now * 2) * 3], breath: br(now, 2) }); person('woman2', 4, f, { face: -1, breath: br(now, 3), h1: [18, -44] }); X.basket(-16, f + 4, 0.6);
      const wx = -190 - W1(now * 0.02) * 60; person('shepherd2', wx, f, { face: -1, step: now * 5 }); person('jairuswife', wx + 34, f + 3, { face: -1, step: now * 5 + 1 });
      X.jesus(208, f, now, { h: LIGHT.stand }); person('peter', 262, f + 4, { face: -1, h1: [26, -66], breath: br(now), ...RIM }); person('john', 300, f, { face: -1, breath: br(now, 4), ...RIM }); person('andrew', 334, f + 6, { face: -1, breath: br(now, 5), nod: 0.05 });
      person('thomas', 92, f - 2, { face: 1, breath: br(now, 6) });
      const r = p.rub; person('levi', 136, f + 6, { face: p.look > 0.5 ? -1 : 1, h1: r > 0.05 ? [lerp(10, 17 + Math.sin(now * 5) * 1.5, r), lerp(-42, -91, r)] : null, nod: 0.2 * r, breath: br(now), ...RIM });
    });
  }
  /** 税关：马太从前的桌子。thorn 荆棘从桌子四周长起来；go 他站起来走了 */
  function booth({ now, p }) {
    const v = cam(p, now), th = p.thorn ?? 0, go = p.go ?? 0; X.town(v, now, { crowd: 6, open: 0 });
    lens(v, 1, () => {
      for (const x of [86, 262]) limb([[x, 246], [x, 112]], '#6b4a32', 6); poly([[74, 118], [92, 92], [256, 92], [274, 118]], '#b8503f'); for (let n = 0; n < 6; n += 2) poly([[74 + n * 33.3, 118], [92 + n * 27.3, 92], [119 + n * 27.3, 92], [107 + n * 33.3, 118]], '#efdcb4');
      if (go < 0.02) person('levi', 150, 242, { sit: 1, seat: 26, face: 1, nod: 0.12 + 0.34 * (p.nod ?? 0), lean: 0.12, h1: (p.nod ?? 0) > 0.5 ? [22, -36] : [32 + Math.sin(now * 2) * 3, -40], h2: [22, -38], breath: br(now) }); else { const x = lerp(150, 322, go); box(136, 216, 26, 26, '#7d5a3e', 2); person('levi', x, 246, { face: 1, step: go < 0.98 ? now * 6 : null, breath: br(now), ...RIM }); X.jesus(lerp(330, 378, go), 246, now, { h: 106, lean: 0.12 }); }
      if (go < 0.02) box(136, 222, 24, 20, '#7d5a3e', 2);
      box(156, 204, 84, 7, '#a87c50', 2); for (const u of [162, 228]) box(u, 210, 6, 34, '#6b4a32'); for (let n = 0; n < 5; n++) for (let m = 0; m < 3 + (n % 3); m++) oval(184 + n * 11, 202 - m * 2.8, 5.4, 2.2, m % 2 ? '#e3e6e8' : '#b4bac0');
      put(234, 204, 1, () => { limb([[0, 0], [0, -34]], '#8a6a3c', 3); limb([[-18, -31 + Math.sin(now) * 2], [18, -31 - Math.sin(now) * 2]], '#c9a04a', 2.4); for (const f of [-1, 1]) { const y = -31 - f * Math.sin(now) * 2; limb([[f * 18 - 7, y + 16], [f * 18, y], [f * 18 + 7, y + 16]], '#c9a04a', 1); oval(f * 18, y + 17, 8, 2.6, '#c9a04a'); } });
      if (th > 0.02) for (let n = 0; n < 8; n++) { const x = [84, 118, 206, 238, 268, 60, 296, 176][n]; thorns(x, 252 + (n % 2) * 6, th * [1.5, 0.8, 0.75, 1, 1.5, 1.2, 1.2, 0.5][n], now); }
    });
  }

  /** 庄园的田：左边是地，右边主人的房子 */
  const land = (v, now, time, lit = 0) => { sky(time, v, now, { sun: time === 'night' ? [96, 24, 12] : [110, 16, 15], hills: [tone('#a5a08c', time), tone('#94936a', time)], y: 180 }); lens(v, 0.55, () => { flat(194, tone('#aeb06c', time)); for (let n = 0; n < 7; n++) X.olive(-330 + n * 170, 204, 0.55 + RN[n] * 0.2, now, time); }); lens(v, 1, () => { flat(226, tone('#a57a4e', time)); for (let r = 0; r < 5; r++) limb([[-1500, 234 + r * 13], [1900, 234 + r * 13]], 'rgba(80,48,34,.2)', 2.4); S.house(410, 238, 2, lit, tone('#d8bd92', time), tone('#b99b70', time)); S.jar(356, 242, 0.9, tone('#b8683c', time)); }); };
  const isWeed = (n) => RN[(n * 13 + 5) % 590] > 0.62;
  const crop = (now, x0, x1, y, h, o, s = 0, keep = 1) => { for (let n = 0, x = x0; x < x1; x += 11, n++) if (keep > 0.5 || !isWeed(n + s)) stalk(x, y + RN[n + s] * 5, h * (0.88 + RN[n + s + 40] * 0.24), now, { ...o, weed: isWeed(n + s) }); };
  function farm({ now, p }) {
    const v = cam(p, now), sg = p.grow * lerp(26, 62, p.ear), o = { ear: p.ear, wind: p.wind }; land(v, now, 'day');
    lens(v, 1, () => {
      crop(now, -420, 170, 236, sg * 0.9, o, 0);
      if (p.grow < 0.03) { const x = 60 + Math.sin(now * 0.3) * 20; person('owner', x, 248, { h1: [30 + Math.sin(now * 2.4) * 6, -62], h2: [14, -42], breath: br(now) }); bag(x, 248); throwSeed(x, 248, now); }
      else if (p.run > 0.01 || p.wind > 0) {
        const r = p.run, m = p.run < 0.97 && p.run > 0.03 ? now * 8 : null, sl = p.sleeve, back = p.wind > 0.02;
        person('owner', 306, 246, { face: -1, breath: br(now, 2), h1: sl > 0.5 && !back ? [24, -64] : [18, -46] });
        person('servant', lerp(back ? 60 : 90, 222, r), 246, { face: back ? -1 : 1, step: m, breath: br(now), h1: [lerp(24, 18, sl), lerp(-66, -58, sl)], h2: [lerp(12, 14, sl), lerp(-44, -62 + Math.sin(now * 4) * 3, sl)], lean: 0.08 }); person('hired2', lerp(back ? 20 : 60, 182, r), 250, { face: back ? -1 : 1, step: m && m + 1, breath: br(now, 1), h1: [24, -54] });
      }
      crop(now, -420, 150, 266, sg, o, 60);
    });
  }
  function dark({ now, p, B }) {
    const v = cam(p, now), st = walks(p, B, 'x', now); land(v, now, 'night', 0);
    lens(v, 1, () => { crop(now, -420, 300, 234, 4, {}, 0); for (let n = 0; n < 30; n++) if (180 - n * 9 > p.x - 300) oval(300 - n * 11, 244 + (n % 3) * 7, 1.7, 1.4, `rgba(190,180,220,${p.seed * 0.7})`); person('enemy', p.x, 252, { face: -1, step: st, lean: 0.48, nod: 0.1, h1: [30 + Math.sin(now * 3) * 6, -42], h2: [16, -34], rim: 0.9, rimC: '150,170,230' }); throwSeed(p.x + 8, 270, now, '196,184,226', -1); });
    X.dim(0.16, '10,12,50');
  }

  function mustard({ now, p }) {
    const v = cam(p, now), k = p.grow, X0 = 208; land(v, now, 'day');
    lens(v, 1, () => {
      for (let n = 0; n < 9; n++) { const x = 40 + n * 34; if (Math.abs(x - X0) > 26 && x < 340) bush(x, 242, 0.42, n % 2 ? '#8fae5a' : '#6f8f4a'); }
      if (k > 0.02) put(X0, 246, Math.max(0.02, k), () => { limb([[0, 0], [-2, -50], [4, -104]], '#6f7f3f', 11); for (const [a, b, c, d] of [[-2, -44, -74, -84], [0, -56, 76, -92], [2, -78, -56, -132], [3, -88, 58, -140], [4, -100, 6, -164]]) limb([[a, b], [(a + c) / 2, (b + d) / 2 - 8], [c, d]], '#7f8f4a', 6); for (const [x, y, r, c] of [[-78, -92, 29, '#5f8a42'], [80, -98, 30, '#5f8a42'], [-40, -112, 28, '#74a04e'], [44, -118, 30, '#6a9648'], [-56, -140, 27, '#7fae56'], [60, -146, 26, '#7fae56'], [4, -138, 30, '#74a04e'], [6, -168, 25, '#8aba5e']]) oval(x + Math.sin(now * 0.8 + x) * 1.6, y, r * 1.12, r * 0.86, c); for (let n = 0; n < 46; n++) { const t = RN[n + 7] * 6.283, r = Math.sqrt(RN[n + 60]); oval(2 + Math.cos(t) * r * 100 + Math.sin(now * 0.8 + n) * 1.6, -126 + Math.sin(t) * r * 58, 2.6, 2.6, n % 3 ? '#f4d24a' : '#ffe98a'); } });
      if (p.bird > 0.5) { const q = ramp(p.bird, 0.5, 0.95); [[-190, 40, 128, 158, 1], [430, 20, 290, 152, -1], [330, -30, 214, 112, -1]].forEach(([a, b, c, d, f], n) => { const u = cl(q * 1.25 - n * 0.12); bird(lerp(a, c, u), lerp(b, d, u), 0.95, now + n, u > 0.98 ? 0 : 1, ['#4f7fa0', '#a8503f', '#7a6a5a'][n], f); }); fade(q, () => { for (const [x, y] of [[156, 166], [262, 158]]) for (let n = 0; n < 7; n++) limb([[x - 12 + n * 2, y - 2 + (n % 2) * 3], [x + 2 + n * 2, y + 3 - (n % 3)]], n % 2 ? '#8a6a3c' : '#a8844c', 1.8); }); }
      person('farmer', 74, 252, { face: 1, nod: -0.24, h1: [22, -90], breath: br(now, 2) });
    });
  }
  /** 厨房：面团鼓起来 */
  function dough({ now, p }) {
    const v = cam(p, now), c = p.cover, r = ramp(p.rise, 0.45, 1); X.bethany(v, now, { time: 'day', fire: 0.8, open: 1 });
    lens(v, 1, () => {
      const away = ramp(p.away, 0.1, 0.45) * (1 - ramp(p.away, 0.62, 0.95)), x = lerp(150, 60, away); if (c < 0.05) { const q = Math.sin(now * 3); person('woman2', 150, 242, { lean: 0.22 + q * 0.05, nod: 0.16, h1: [48, -50 + q * 4], h2: [38, -50 - q * 4], breath: br(now) }); } else person('woman2', x, 242, { face: away > 0.05 && p.away < 0.45 ? -1 : 1, step: away > 0.05 && away < 0.95 ? now * 6 : null, h1: p.away > 0.95 ? [22, -66] : [22, -52], breath: br(now), nod: 0.1 });
      const tx = 214; box(tx - 54, 204, 108, 7, '#9a6d47', 2); for (const u of [-44, 38]) box(tx + u, 210, 7, 34, '#6b4a32');
      const h = lerp(18, 25, c * 0.3) + 9 * r; g.beginPath(); g.moveTo(tx - 36, 192); g.bezierCurveTo(tx - 34, 192 - h * 1.25, tx + 34, 192 - h * 1.25, tx + 36, 192); g.closePath(); g.fillStyle = '#f0dfb8'; g.fill(); poly([[tx - 44, 188], [tx + 44, 188], [tx + 36, 205], [tx - 36, 205]], '#8a5f3c'); limb([[tx - 44, 188], [tx + 44, 188]], '#c08a58', 3);
      if (c > 0.02) fade(c, () => { g.beginPath(); g.moveTo(tx - 48, 196); g.bezierCurveTo(tx - 40, 190 - h * 1.4, tx + 40, 190 - h * 1.4, tx + 48, 196); g.lineTo(tx + 42, 199); g.quadraticCurveTo(tx, 192, tx - 42, 199); g.closePath(); g.fillStyle = '#7fa8b0'; g.fill(); for (const u of [-22, 0, 22]) limb([[tx + u * 1.6, 195], [tx + u, 188 - h * (0.86 - Math.abs(u) * 0.008)]], '#b9d4d6', 2.2); });
      X.basket(282, 244, 0.8); for (let n = 0; n < 3; n++) oval(256 - n * 9, 203, 3, 1.4, '#f6ecd2');
    });
  }
  /** 屋子里，门关着 */
  function room({ now, p, B }) {
    const v = cam(p, now), f = HOUSE.floor, late = B.set === 'roomLate'; X.house(v, now, { time: 'night', lit: 1 });
    lens(v, 1, () => {
      box(0, 120, 60, 120, '#6e4a34'); for (const u of [15, 30, 45]) limb([[u, 122], [u, 238]], '#523524', 1.6); limb([[2, 180], [58, 180]], '#8a6442', 5);
      sit('andrew', 270, f + 2, -1, now, { ...RIM }); sit('bartholomew', 306, f + 4, -1, now, { ...RIM }); sit('thomas', 90, f + 2, 1, now, { ...RIM });
      X.jesus(196, f + 6, now, { h: LIGHT.sit + 10 });
      sit('peter', 248, f + 18, -1, now, { ...RIM, h1: p.ask > 0.5 ? [30, -44] : null, nod: p.nod * Math.max(0, Math.sin(now * 2)) * 0.12 }); sit('james', 296, f + 20, -1, now, { ...RIM, nod: p.nod * Math.max(0, Math.sin(now * 2 + 1)) * 0.12 });
      sit('levi', 118, f + 22, 1, now, { ...RIM, nod: 0.06 + 0.2 * p.count, lean: 0.1 * p.count, h1: late && p.count > 0.1 ? [lerp(20, 44, cl(p.count * 1.1)), -7] : null });
      if (late) for (let n = 0; n < 7; n++) if (p.count * 7.4 > n) stone(128 + n * 7.6, f + 24 + (n % 2) * 2, 0.8, ['#cfc4b4', '#8f9a8a', '#d9b060', '#e9dcc0', '#c98a4a', '#f4efe4', '#8fa9b8'][n]);
    });
  }
  /** 收割：使者画成光；right 那边火炉；shine 天亮，人站在田里发光 */
  function reap({ now, p }) {
    const v = cam(p, now), sh = p.shine; sky('dusk', v, now, { sun: null, hills: ['#6e4a62', '#7f5a4c'], y: 184 }); if (sh > 0.02) fade(sh, () => sky('dawn', v, now, { sun: [200, 96, 26], hills: ['#c79a7a', '#c0a060'], y: 184 }));
    lens(v, 0.6, () => { flat(200, X.mix('#8a5f3c', '#d9b45a', sh)); for (let x = -500, n = 0; x < 900; x += 13, n++) stalk(x, 214, 26, now, { ear: 1 }); });
    lens(v, 1, () => {
      flat(226, X.mix('#8f6238', '#d2a552', sh)); crop(now, -420, 800, 238, 46, { ear: 1 }, 0, 1 - p.pull);
      const fr = p.fire * (1 - sh); if (fr > 0.02) { poly([[296, 246], [302, 150], [330, 132], [372, 132], [400, 150], [406, 246]], '#5a3f3a'); poly([[318, 246], [318, 190], [334, 172], [368, 172], [384, 190], [384, 246]], '#2a1420'); S.blaze(351, 246, 56, 70 * fr, now); for (let n = 0; n < 4; n++) { const u = W1(now * 0.3 + n / 4); put(lerp(230, 340, u), lerp(180, 214, u) - Math.sin(u * 3.1) * 26, 0.7 * (1 - u * 0.5), () => { for (let m = 0; m < 5; m++) limb([[(m - 2) * 2, 12], [(m - 2) * 5, -14]], '#6f7f3f', 2.4); limb([[-6, 2], [6, 2]], '#a5764a', 3); }); } }
      for (const [x, k, d] of [[62, 1, 0], [168, 1.1, 0.12], [272, 1, 0.2]]) { const u = cl(p.down * 1.25 - d); X.angel(x + Math.sin(now * 0.5 + x) * 6, lerp(20, 250, u), now, { h: 112 * k, a: u * (1 - sh) }); }
      if (sh > 0.02) for (const [w, x, y, d] of [['widowp', 60, 250, 1], ['farmer', 110, 254, 1], ['girl', 146, 254, 1], ['motherlaw', 256, 252, -1], ['deaf', 300, 254, -1], ['leperwell', 344, 250, -1]]) person(w, x, lerp(270, y, sh), { a: ramp(sh, 0.3, 0.8), k: w === 'girl' ? 0.72 : 1, face: d, nod: -0.12, breath: br(now, x), rim: 1.3, rimC: '255,226,140', h1: [20, -62] });
      if (sh < 0.98) crop(now, -420, 800, 276, 50, { ear: 1 }, 60, 1 - p.pull); else crop(now, -420, 800, 286, 40, { ear: 1 }, 60, 0);
    });
  }
  /** 地里挖到东西 */
  function dig({ now, p }) {
    const v = cam(p, now), h = p.hit, c = p.cover; land(v, now, 'day');
    lens(v, 1, () => {
      crop(now, -420, 60, 236, 14, {}, 0); const tx = 216;
      poly([[tx - 40, 244], [tx + 40, 244], [tx + 28, 274], [tx - 28, 274]], '#6b4730');
      if (c < 0.8) put(tx, 272 + c * 16, 1.25, () => { S.jar(0, 0, 1, '#a8683c'); for (let n = 0; n < 9; n++) oval(-7 + (n % 4) * 5, -30 - Math.floor(n / 4) * 3, 3.4, 1.8, n % 2 ? '#f4d27a' : '#d9a83c'); }); if (h > 0.5) glow(tx, 240, 58, 0.7 * h * (1 - c), '255,220,130');
      if (c > 0.02) { poly([[tx - 44, 246], [tx + 44, 246], [tx + 30, 276], [tx - 30, 276]].map(([x, y]) => [x, lerp(274, y, ramp(c, 0, 0.85))]), '#a57a4e'); g.beginPath(); g.moveTo(tx - 44, 248); g.quadraticCurveTo(tx, 248 - 20 * c, tx + 44, 248); g.fillStyle = '#94693f'; g.fill(); }
      for (const [x, k] of [[tx + 58, 1]]) { g.beginPath(); g.moveTo(x - 26, 250); g.quadraticCurveTo(x, 250 - 26 * k * (1 - c * 0.8), x + 26, 250); g.fillStyle = '#8a5f3c'; g.fill(); }
      const q = Math.max(0, Math.sin(now * 3.2)); if (c < 0.05) { person('hired', 158, 250, { lean: 0.3 + 0.12 * (1 - q) * (1 - h), nod: 0.2, h1: [40, lerp(-34, -54, q * (1 - h))], h2: [28, lerp(-34, -50, q * (1 - h))], breath: br(now) }); const hy = 250 + lerp(-34, -54, q * (1 - h)); limb([[176, hy - 24], [214, hy + 22]], '#8a5a34', 3.6); poly([[208, hy + 16], [222, hy + 18], [214, hy + 34]], '#9aa0a8'); }
      else { const left = Math.sin(now * 1.6) > 0; person('hired', 158, 250, { face: 1, lean: 0.34, nod: left ? -0.3 : 0.1, h1: [44, -20 + Math.sin(now * 5) * 3], h2: [34, -18 - Math.sin(now * 5) * 3], breath: br(now) }); limb([[112, 250], [146, 246]], '#8a5a34', 3.6); }
    });
  }
  /** 把家里的东西全搬出来 */
  function sell({ now, p, B }) {
    const v = cam(p, now), st = walks(p, B, 'x', now); X.town(v, now, { open: 1, crowd: 8 });
    lens(v, 1, () => {
      person('widowp', 26, 248, { face: 1, h1: [14, -84], breath: br(now, 1) }); person('man2', -8, 250, { face: 1, h1: [22, -52 + Math.sin(now * 2) * 3], breath: br(now, 2) });
      X.couch(88, 254, 78); S.jar(142, 254, 1); S.jar(126, 256, 0.7, '#a85c34'); X.basket(334, 252, 0.8); put(362, 252, 1, () => { box(-14, -22, 28, 22, '#7d5a3e', 2); limb([[-14, -12], [14, -12]], '#b98a5a', 2); });
      person('hired', p.x, 250, { face: -1, step: st, h1: [20, -58], h2: [16, -56], lean: -0.04, breath: br(now), nod: -0.05 }); put(p.x - 22, 200, 1, () => { oval(0, 0, 17, 13, '#4a4038'); oval(0, -11, 15, 4.4, '#2f2822'); limb([[-15, -8], [-19, -14]], '#4a4038', 3); });
      person('mourner', 402, 250, { face: -1, h1: [18, -60], breath: br(now, 4) });
    });
  }
  /** 珍珠商 */
  function pearl({ now, p }) {
    const v = cam(p, now), o = p.open; X.town(v, now, { time: 'dusk', crowd: 5 });
    lens(v, 1, () => {
      box(150, 210, 116, 8, '#a87c50', 2); for (const u of [158, 250]) box(u, 216, 7, 34, '#6b4a32'); box(150, 218, 116, 15, '#7a3f5f'); limb([[150, 232], [266, 232]], '#e9c27a', 2);
      const L = (n) => [160 + n * 11, 207]; for (let n = 0; n < 4; n++) { const [x, y] = L(n); oval(x, y, 3, 2.8, '#d9d2c8'); oval(x - 0.8, y - 1, 1, 0.9, '#fff'); }
      person('magus2', 300, 250, { face: -1, h1: [66, -44], h2: [44, -42], lean: 0.12, breath: br(now, 2) });
      const wide = lerp(8, 26, o); poly([[228 - wide, 210], [228 - wide * 0.6, 204], [228 + wide * 0.6, 204], [228 + wide, 210]], '#3f3a6f'); limb([[228 - wide, 210], [228 + wide, 210]], '#e9c27a', 1.4); if (o > 0.2 && p.pay < 0.6) { glow(228, 200, 46, 0.9 * o, '240,240,255'); oval(228, 200, 6.4 * o, 6.4 * o, '#f6f2ea'); oval(226, 198, 2.2 * o, 2 * o, '#fff'); oval(230, 202.6, 3 * o, 2 * o, 'rgba(190,176,214,.6)'); }
      const still = o > 0.5; person('merchant', 120, 250, { face: 1, lean: 0.1 + 0.14 * o * (1 - p.pay), nod: 0.14 * o, h1: p.pay > 0.6 ? [22, -72] : still ? [28, -52] : [36 + Math.sin(now * 2) * 3, -46], h2: [18, -46], breath: still && p.pay < 0.1 ? 0 : br(now) }); if (p.pay > 0.6) { glow(142, 176, 40, 0.9, '240,240,255'); oval(143, 175, 5.6, 5.6, '#f6f2ea'); oval(141.4, 173.4, 1.8, 1.6, '#fff'); }
      if (p.pay > 0.05) { const q = ramp(p.pay, 0, 0.6); for (let n = 0; n < 4; n++) put(lerp(130, 176 + n * 22, q), lerp(236, 210, q) - Math.sin(q * 3.1) * 26 - (n % 2) * 1, 0.8, () => { poly([[-11, 0], [-14, -12], [-5, -20], [5, -20], [14, -12], [11, 0]], '#b98a4e'); limb([[-6, -19], [6, -19]], '#6b4a32', 3); oval(0, -22, 5, 3, '#d9ae6c'); }); }
    });
  }
  /** 大网拉上岸，坐下来挑 */
  function net({ now, p }) {
    const v = cam(p, now), h = p.haul, s = p.sort, f = LAKE.floor; X.lake(v, now, { time: 'day', nets: 0, far: 2 });
    lens(v, 1, () => {
      const nx = lerp(300, 178, h), ny = lerp(214, 258, h), sorting = h > 0.96;
      if (!sorting) { X.net(nx, ny, 66, lerp(1, 0.75, h), now); for (let n = 0; n < 12; n++) X.fish(nx + (RN[n] - 0.5) * 80, ny - 6 + RN[n + 9] * 16 + Math.sin(now * 7 + n) * 2, 0.7, (RN[n + 4] - 0.5) * 2, ['#a9bcc4', '#c98a5a', '#8fa07a', '#7f8a9f'][n % 4]); const q = Math.sin(now * 2.4) * 4; [['hired', 90], ['zebedee', 54], ['james', 124]].forEach(([w, x], n) => { person(w, x + q * 0.4, f + 4 + n * 3, { face: 1, lean: -0.24, h1: [32, -50], h2: [26, -46], step: h > 0.4 && h < 0.96 ? -now * 4 + n : null, breath: br(now, n) }); }); limb([[84 + q, f - 42], [124 + q, f - 36], [nx - 60, ny - 6]], '#8a6a48', 2.6); }
      else {
        X.net(178, 262, 74, 0.9, now * 0.2); for (let n = 0; n < 16; n++) X.fish(178 + (RN[n] - 0.5) * 92, 254 + RN[n + 9] * 14, 0.72, (RN[n + 4] - 0.5) * 2 + Math.sin(now * 6 + n) * 0.08, ['#a9bcc4', '#c98a5a', '#8fa07a', '#7f8a9f'][n % 4]);
        const u = W1(now * 0.45), arc = (x0, y0, x1, y1, k) => [lerp(x0, x1, k), lerp(y0, y1, k) - Math.sin(k * 3.14) * 34];
        sit('james', 96, 264, 1, now, { h1: [34, -26 - 10 * Math.sin(u * 3.14)], h2: [20, -24], nod: 0.16 }); sit('zebedee', 262, 264, -1, now, { h1: [34, -24 - 10 * Math.sin(W1(u + 0.5) * 3.14)], h2: [20, -22], nod: 0.16 }); person('hired', 312, f, { face: -1, breath: br(now), h1: [20, -46] });
        X.basket(132, 252, 0.9, { fish: 4 }); X.basket(226, 252, 0.9, { fish: 3 }); if (s > 0.5) { const [a, b] = arc(170, 250, 132, 234, u); X.fish(a, b, 0.8, -1 + u * 2); const [c, d] = arc(200, 252, 352, 268, W1(u + 0.5)); X.fish(c, d, 0.7, u * 5, '#7a7a5a'); } for (const [x, r] of [[340, 0.3], [360, -0.4], [330, 1.2]]) X.fish(x, 266 + r * 4, 0.62, r, '#7a7a5a');
      }
    });
  }
  /** 家乡的会堂 */
  function syn({ now, p }) {
    const v = cam(p, now), f = SYN.floor, sh = p.shut; X.synagogue(v, now, { seated: 5 });
    lens(v, 1, () => {
      X.jesus(262, f, now, { h: LIGHT.stand, bright: 1 - 0.1 * sh });
      person('levi', 208, f + 4, { face: sh > 0.4 && p.cx > 260 ? 1 : 1, breath: br(now), nod: 0.1 * sh, ...RIM }); person('peter', 178, f, { face: 1, breath: br(now, 1), ...RIM });
      const w = p.hush; person('man', 74, f + 8, { face: 1, breath: br(now, 2), lean: 0.12 * w, h1: w > 0.4 ? [18, -82] : null }); person('elder', 110, f + 10, { face: w > 0.4 && sh < 0.5 ? -1 : 1, breath: br(now, 3), nod: 0.08 }); person('woman', 34, f + 6, { face: 1, breath: br(now, 4) });
      [['brother', 340], ['zebedee', 372], ['bearer4', 404], ['widowp', 436]].forEach(([q, x], n) => { const t = cl(sh * 1.5 - n * 0.14) > 0.5; person(q, x, f + 8 + (n % 2) * 6, { face: t ? 1 : -1, breath: br(now, x), nod: t ? 0.12 : -0.04, h1: t ? null : [16, -58], h2: null }); });
    });
    if (sh > 0.02) X.dim(0.12 * sh, '20,16,50');
  }
  /** 离开小城的路；远处的宫殿亮着灯 */
  function away({ now, p }) {
    const v = cam(p, now); X.road(v, now, { time: 'dusk' });
    lens(v, 0.5, () => { for (let n = 0; n < 8; n++) S.house(-120 + n * 26, 198 - (n % 3) * 9, 0.44, n % 3 ? 0 : 0.8, tone('#d8bd92', 'dusk'), tone('#b99b70', 'dusk')); poly([[330, 206], [366, 164], [470, 160], [520, 206]], tone('#a08468', 'dusk')); box(376, 122, 84, 42, tone('#d9c49a', 'dusk')); for (const x of [370, 448]) { box(x, 108, 18, 56, tone('#e6d3a8', 'dusk')); } for (let n = 0; n < 4; n++) { box(392 + n * 14, 134, 6, 12, '#ffcf82', 2); glow(395 + n * 14, 140, 16, 0.5); } });
    lens(v, 1, () => { const x = lerp(20, 190, p.x), m = p.x < 0.98 ? now * 6 : now * 2.4, k = p.x < 0.98 ? 1 : 0; X.jesus(x + 60, 252, now, { h: 106, lean: 0.14 }); [['peter', 10], ['levi', -28], ['john', -62], ['andrew', -98], ['thomas', -132]].forEach(([w, d], n) => person(w, x + d, 252 + (n % 2) * 5, { face: 1, step: k ? m + n : null, breath: br(now, n), ...(n < 2 ? RIM : {}) })); });
  }
  return { shore, tale: shore, shoreLate: shore, field, fieldLate: field, fieldGood: field, ask, desk: booth, deskLeft: booth, farm, farmTalk: farm, dark, mustard, dough, room, roomLate: room, reap, dig, sell, pearl, net, syn, away };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
