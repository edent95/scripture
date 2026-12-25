// 《民数记》第 23 章，「讲成故事」的写法：巴勒换一座山，再换一座山，等的是一句咒诅；巴兰一开口，出来的都是祝福。
// 上帝只用上面来的光。献祭只画坛、火和烟，不画牲畜被杀。诗里的比方（野牛的角、狮子）画成光里的影子。镜头：p 里的 cx、cy、z。
// 人物长相在 bible-stage.js 的 FOLK（balaam、balak），首领和长老与第 22 章同一套颜色。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  moabite: { ...FOLK.elder, top: '#b07a5a', cloth: '#b07a5a', shade: '#8c5c42', wrap: '#e8d2ae', band: '#8c5c42', sash: '#5a3a2a' },
  prince: { ...FOLK.man, top: '#8c3f5a', cloth: '#8c3f5a', shade: '#6b2d44', sash: '#f0b451', turban: '#e6c27a', edge: '#f4cf7d' },
  prince2: { ...FOLK.brother2, top: '#3f6a8c', cloth: '#3f6a8c', shade: '#2e5070', sash: '#f0b451', turban: '#e8dcc0', edge: '#f4cf7d' },
};
const V = { cx: 200, cy: 150, z: 1 };
const HILL = { ...V, t: 0, n: 7, fire: 1, wind: 0.12, lit: 0, bx: 130, bf: -1, sing: 0, kx: 250, kf: -1, rage: 0, hush: 0, pace: 0, peb: 0, carry: 0 };
const BARE = { ...V, beam: 0, show: 0, up: 0 };
const START = {
  h1: { ...HILL, n: 0, fire: 0, bx: 170, kx: 260, bf: 1 }, h1wait: { ...HILL, bx: -300 }, h1sing: { ...HILL, bx: 90 }, h1low: { ...HILL, sing: 0.6 }, bare: BARE, bareGo: { ...BARE, show: 0, up: 1 }, journey: { ...V, z: 0.8 }, dust: { ...V, z: 1 }, oldman: { ...V, z: 1 },
  climb: { ...V, z: 0.8 }, h2: { ...HILL, t: 1, bx: 150 }, h2wait: { ...HILL, t: 1, bx: -300, peb: 1 }, h2sing: { ...HILL, t: 1, bx: 120 }, h2sing2: { ...HILL, t: 1, bx: 130, sing: 1 }, recall: { ...V, z: 1, back: 0 }, wild: { ...V, z: 0.9 }, purse: { ...V, z: 1 }, lion: { ...V, z: 0.9, rise: 0, day: 0 }, home: { ...V, z: 0.9, rise: 1, day: 0 }, h2end: { ...HILL, t: 1, bx: 130 },
  h2dusk: { ...HILL, t: 2, bx: 110, fire: 0.4, kf: 1, lit: 0 }, h3: { ...HILL, t: 2, n: 0, fire: 0, bx: 150, bf: 1, lit: 0.6 }, three: { ...V, z: 0.8, on: 0 }, h3end: { ...HILL, t: 2, bx: 140, kx: 230, kf: -1, lit: 1 },
};
export const BEATS = chain(START, [
  ['给我筑七座坛，」巴兰说，「在这里给我预备', 'h1', 7, { cx: 220, cy: 160, z: 1.35 }],
  ['巴勒照着做了，一句也没有多问', 'h1', 8, { cx: 270, cy: 156, z: 0.95, n: 7, fire: 1, carry: 1 }],
  ['他是摩押的王', 'h1', 7, { cx: 180, cy: 156, z: 1.25, kx: 120, bx: 210, carry: 0 }],
  ['你站在你的燔祭旁边，」巴兰对他说', 'h1', 7, { cx: 200, cy: 158, z: 1.6, kx: 256, bx: 206 }],
  ['巴兰一个人上了一处光秃的山头', 'bare', 7, { cx: 200, cy: 170, z: 0.95, up: 1 }],
  ['巴兰先说坛的事', 'bare', 6, { cx: 214, cy: 146, z: 1.4, show: 1, beam: 0.5 }],
  ['上帝没有接这句话', 'bareGo', 7, { cx: 200, cy: 136, z: 1.1, beam: 1 }],
  ['他走回来。巴勒和所有的首领', 'h1wait', 7, { cx: 260, cy: 158, z: 1.1, bx: 90, bf: 1 }],
  ['巴勒把我从亚兰领来', 'journey', 8, { cx: 200, cy: 150, z: 1.05 }],
  ['巴勒点点头', 'h1sing', 5, { cx: 262, cy: 146, z: 2, bx: 130 }],
  ['来，替我咒诅雅各；来，怒骂', 'h1sing', 7, { cx: 196, cy: 156, z: 1.25, sing: 0.7, kx: 218 }],
  ['上帝没有咒诅的，我怎么咒诅', 'h1sing', 7, { cx: 150, cy: 148, z: 1.8, sing: 1 }],
  ['巴勒的脚停住了', 'h1sing', 5, { cx: 220, cy: 176, z: 2, rage: 0.15 }],
  ['巴兰没有看他，看着山下', 'h1low', 7, { cx: 100, cy: 166, z: 1.15 }],
  ['谁能数清雅各的尘土', 'dust', 8, { cx: 210, cy: 156, z: 1.15 }],
  ['像在替自己求', 'oldman', 8, { cx: 200, cy: 172, z: 1.45 }],
  ['你对我做了什么！」巴勒喊道', 'h1low', 7, { cx: 200, cy: 152, z: 1.5, kx: 210, rage: 1, sing: 0, bf: 1 }],
  ['巴兰只回了一句', 'h1low', 6, { cx: 144, cy: 146, z: 2, rage: 0.4, hush: 0.6 }],
  ['巴勒来来回回地走', 'h1low', 7, { cx: 260, cy: 160, z: 1.2, rage: 0, pace: 1, kx: 260, hush: 0, bf: -1 }],
  ['你只会看见他们的边缘，看不见全部', 'climb', 8, { cx: 200, cy: 156, z: 0.95 }],
  ['又是七座坛，七头公牛', 'h2', 7, { cx: 290, cy: 154, z: 1 }],
  ['他又一个人走开了', 'h2', 6, { cx: 120, cy: 158, z: 1.4, bx: -60 }],
  ['把一块小石头在手里转来转去', 'h2wait', 7, { cx: 238, cy: 188, z: 2.3 }],
  ['巴兰刚走回来，还没有站稳', 'h2wait', 6, { cx: 200, cy: 158, z: 1.4, bx: 130, bf: 1, kx: 214, peb: 0 }],
  ['巴勒啊，起来听', 'h2sing', 7, { cx: 160, cy: 150, z: 1.6, sing: 1, bf: 1, bx: 130 }],
  ['也不是人的子孙，不会后悔', 'h2sing', 7, { cx: 180, cy: 140, z: 1.05, sing: 1, bf: -1 }],
  ['王说出去的话，自己可以收回来', 'recall', 7, { cx: 200, cy: 158, z: 1.2, back: 1 }],
  ['他祝福了，我不能把它收回', 'h2sing2', 7, { cx: 172, cy: 150, z: 1.55, bf: 1, kx: 218 }],
  ['七缕烟全歪到了一边', 'h2sing2', 6, { cx: 300, cy: 130, z: 1.05, wind: 1 }],
  ['他说上帝领他们出了埃及', 'wild', 8, { cx: 200, cy: 146, z: 1.05 }],
  ['正是别人捧着占卜酬金去请来的人', 'purse', 7, { cx: 200, cy: 170, z: 1.4 }],
  ['看哪，这一族像母狮起身', 'lion', 8, { cx: 200, cy: 150, z: 1.05, rise: 1 }],
  ['巴勒往山下看。炊烟', 'home', 8, { cx: 190, cy: 186, z: 1.3, rise: 0.6, day: 1 }],
  ['你既然不咒诅他们，」巴勒说', 'h2end', 7, { cx: 196, cy: 152, z: 1.7, kx: 200, hush: 1, bf: 1 }],
  ['只求巴兰闭上嘴', 'h2end', 6, { cx: 216, cy: 142, z: 2.2, hush: 1 }],
  ['我不是告诉过你吗：」巴兰说', 'h2end', 6, { cx: 144, cy: 150, z: 1.8, hush: 0.3, sing: 0.3 }],
  ['巴勒背过身去', 'h2dusk', 8, { cx: 170, cy: 160, z: 1.05, lit: 1 }],
  ['他还是不肯罢手', 'h2dusk', 7, { cx: 200, cy: 150, z: 1.65, kf: -1, kx: 190, bf: 1 }],
  ['第三座山叫毗珥', 'h3', 7, { cx: 180, cy: 150, z: 0.85 }],
  ['和第一座山上那句话一模一样', 'h3', 7, { cx: 176, cy: 154, z: 1.75, sing: 0.35 }],
  ['石头又搬上来，火又点起来', 'three', 8, { cx: 200, cy: 146, z: 0.95, on: 1 }],
  ['巴勒走到他的燔祭旁边', 'h3end', 6, { cx: 240, cy: 158, z: 1.5, kx: 262 }],
  ['巴兰没有动', 'h3end', 8, { cx: 126, cy: 150, z: 1.7, kx: 262 }],
]);

const ROBE = [['#c9b48a', '#a6916a', '#e6d8b4'], ['#8a9a8f', '#6a7a70', '#d8d2c0'], ['#a86a7a', '#86505f', '#dcb0ba'], ['#5a8a94', '#437079', '#b4d0d4'], ['#b98a4a', '#936b34', '#ecd6a8'], ['#7a8f5a', '#5d7042', '#d3dcb8'], ['#7f7a9f', '#625d80', '#d0cce0']];
const FACE = ['#a26a44', '#94603d', '#ad7449', '#8f5a3a', '#b07850'];
const mix = (a, b, t) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), q = h(b); return `#${h(a).map((v, i) => Math.round(lerp(v, q[i], cl(t))).toString(16).padStart(2, '0')).join('')}`; };
const fr = (x) => ((x % 1) + 1) % 1;

const sets = (K) => {
  const S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, ridge, sky, above, tent, rock, sheep, camel, blaze, wash, palm } = S, { g } = K, last = {};
  const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 44; n++) { const x = -420 + RN[n] * 1240, t = y + 6 + RN[n + 50] * 80; limb([[x, t], [x + 10 + RN[n + 90] * 12, t]], c, 1.8); } };
  /** 巴兰的母驴，头朝右，蹄子在 y。ears 耳朵竖起来，head 低头（负的是抬头），lie 趴下，talk 嘴一张一合，saddle 鞍子 */
  const jenny = (x, y, k, now, { face = 1, go = 0, ears = 0, head = 0, lie = 0, talk = 0, saddle = 1 } = {}) => put(x, y, k, () => {
    const c = '#a3948c', d = '#7d6f69', m = '#d9cdc2', dr = lie * 20, st = (u, q, col, o) => { const w = go ? Math.sin(now * 5 + o) * 7 : 0; if (lie > 0.5) limb(u < 0 ? [[u, -14], [u - 5, -4], [u + 12, -2.5]] : [[u, -14], [u + 13, -4], [u + 1, -2.5]], col, 5); else { limb([[u, -26 + dr], [u + w * 0.4 + lie * 5, -13 + dr * 0.5], [u + w, -1]], col, 5); limb([[u + w, -2], [u + w + 2.4, -1]], '#4a3f3c', 4.4); } };
    st(-17, 0, d, 0); st(13, 0, d, Math.PI); limb([[-22, -36 + dr], [-29, -24 + dr + Math.sin(now * 2) * 1.5], [-28, -15 + dr]], d, 2.4); oval(-28, -14 + dr, 2.4, 4, '#4a3f3c'); st(-12, 0, c, Math.PI + 0.7); st(18, 0, c, 0.7);
    oval(0, -33 + dr, 23, 11.4, c); oval(1, -26 + dr, 17, 4.6, m);
    const hx = 26 + head * 5, hy = -55 + dr + head * 18; poly([[7, -41 + dr], [hx - 5, hy - 4], [hx + 5, hy + 3], [23, -27 + dr]], c); limb([[8, -43 + dr], [hx - 5, hy - 5]], '#5a4e4a', 3.4);
    put(hx, hy, 1, () => { limb([[-3, -4], [lerp(-13, -7, ears), lerp(-15, -21, ears)]], d, 4); limb([[1, -4], [lerp(-7, 1, ears), lerp(-18, -22, ears)]], c, 4.4); limb([[1, -4], [lerp(-6, 1, ears), lerp(-15, -18, ears)]], '#d9b8a8', 1.6); const j = talk ? 0.32 * Math.abs(Math.sin(now * 5.2)) * talk : 0; put(2, 3, 1, () => limb([[0, 0], [9, 7]], d, 4.4), j * 1.7 + 0.12); limb([[0, 0], [12, 7]], c, 8.4); oval(12.4, 7, 4.8, 4, m, 0.5); oval(14, 5.6, 0.9, 0.8, '#4a3f3c'); oval(4, -0.4, 1.5, 1.8, '#241c1c'); oval(4.5, -1, 0.5, 0.5, '#fff'); limb([[4, -5.4], [9, 6]], '#8c4f7a', 1.5); }, head * 0.5);
    if (saddle) { poly([[-13, -44 + dr], [11, -44 + dr], [14, -29 + dr], [-16, -29 + dr]], '#6f5a9a'); limb([[-16, -29 + dr], [14, -29 + dr]], '#e9c27a', 2); limb([[-1, -29 + dr], [0, -22 + dr]], '#5a3a2a', 2.6); }
  }, 0, face);
  /** 骑着母驴的巴兰。hit 正在打它；sore 弯腰去摸脚；sway 晃；其余给母驴 */
  const riding = (x, y, now, { k = 1.3, face = 1, hit = 0, sore = 0, sway = 0, lie = 0, nod = 0, ...o } = {}) => { jenny(x, y, k, now, { face, lie, ...o }); put(x - 3 * face, y - (44 - lie * 20) * k + 36 - (o.go ? Math.abs(Math.sin(now * 5)) * 1.6 : 0), 1, () => { const h = hit ? Math.pow(0.5 + 0.5 * Math.sin(now * 5), 0.8) : 0, hand = [lerp(2, 6, h), lerp(-56, -104, h)], an = lerp(2.5, 4.1, h);
      if (hit) limb([[hand[0] - Math.cos(an) * 8, hand[1] - Math.sin(an) * 8], [hand[0] + Math.cos(an) * 52, hand[1] + Math.sin(an) * 52]], '#7a4c2c', 3.4);
      person('balaam', 0, 0, { sit: 1, seat: 36, lean: sore * 0.75 + Math.sin(now * 4) * 0.16 * sway - hit * 0.05, nod: nod + hit * 0.25 + sore * 0.2, h1: hit ? hand : sore ? [24, -16] : [23, -48], h2: [20, -46] }); if (!hit) limb([[23, -48], [30, -50]], '#7a4c2c', 2.4); }, 0, face); };
  /** 站在路上的使者：只有光，和一道刀一样的亮。不是人的样子。(x, y) 是地上；a 有多亮；dir 刀尖朝哪边 */
  const presence = (x, y, a, now, dir = -1) => { if (a <= 0.01) return; const w = 1 + 0.04 * Math.sin(now * 1.7); glow(x, y - 70, 210, 0.55 * a, '255,236,180'); g.save(); g.translate(x, y - 66); g.scale(0.36 * w, 1.05); glow(0, 0, 118, 0.95 * a, '255,248,222'); glow(0, 0, 70, 0.9 * a, '255,255,246'); g.restore(); g.save(); g.translate(x, y); g.scale(1, 0.2); glow(0, 0, 90, 0.7 * a, '255,240,190'); g.restore();
    for (let n = 0; n < 14; n++) { const u = fr(RN[n] + now * 0.07); oval(x + (RN[n + 20] - 0.5) * 66, y - u * 150, 1.5, 1.5, `rgba(255,250,224,${0.8 * a * Math.sin(Math.PI * u)})`); }
    const s = 0.8 + 0.2 * Math.sin(now * 2.6); fade(a, () => put(x + dir * 12, y - 74, 1, () => { glow(28, 0, 44, 0.55 * s, '255,255,240'); poly([[-6, -3.4], [44, -2.6], [60, 0], [44, 2.6], [-6, 3.4]], '#fffdf2'); limb([[-4, 0], [50, 0]], `rgba(214,190,130,${0.6 + 0.3 * s})`, 1); }, dir * -0.12, dir)); };
  const crags = (pts, c, d) => { poly(pts, c); if (d) poly(d[0], d[1]); };
  const folk = (x, y, k, i, { face = 1, bend = 0, step = null, load = 0 } = {}) => put(x, y - (step === null ? 0 : Math.abs(Math.cos(step)) * 2 * k), k, () => { const [c, d, w] = ROBE[i % 7], q = FACE[i % 5], s = step === null ? 0 : Math.sin(step) * 8; limb([[-3 - s, -14], [-4 - s, -1], [1 - s, -1]], q, 5); limb([[3 + s, -14], [3 + s, -1], [8 + s, -1]], q, 5); put(0, 0, 1, () => { poly([[-11 - Math.abs(s) * 0.5, -5], [-9, -46], [-11, -76], [-5, -82], [6, -82], [11, -76], [9, -46], [12 + Math.abs(s) * 0.5, -5]], c); poly([[-11 - Math.abs(s) * 0.5, -5], [-9, -46], [-11, -76], [-5, -82], [-2, -46], [-3, -5]], d); limb([[-9, -46], [9, -46]], '#5a4636', 3.4); oval(-2.4, -95, 11, 12.4, w); poly([[-13, -94], [-4, -88], [-6, -72], [-14, -74]], w); oval(2.4, -94, 8.4, 9.6, q); poly([[-9, -97], [-4, -105], [5, -106], [11, -100], [3, -100.6], [-3, -96]], w); if (load) { box(8, -68, 24, 17, '#a08c78', 4); limb([[5, -74], [14, -56], [26, -51]], c, 6.4); oval(27, -51, 3.8, 3.8, q); } else limb([[5, -74], [9, -58], [8, -42]], d, 6); }, bend); }, 0, face);
  /** 山下平原上的一大片帐篷；lit 点灯 */
  const camp = (now, y = 226, x1 = 260, lit = 0, c = ['#5b4450', '#6e4a4c', '#4c4058']) => { for (let r = 0; r < 7; r++) { const k = 0.1 + r * 0.032, step = 160 * k + 6; for (let x = -620 + (r % 2) * step * 0.5, i = 0; x < x1 + r * 6; x += step, i++) { const q = RN[(r * 31 + i) % 300], X = x + q * 5, Y = y + r * r * 1.5 + r * 3; tent(X, Y, k, 0, c[(i + r) % 3], '#3d3038'); if (lit > 0.02 && q < 0.4) { const a = ramp(lit, q * 1.6, q * 1.6 + 0.3); poly([[X - 5 * k, Y], [X + 3 * k, Y - 37 * k], [X + 31 * k, Y - 39 * k], [X + 40 * k, Y]], `rgba(255,206,122,${a})`); poly([[X - 6 * k, Y], [X + 41 * k, Y], [X + 66 * k, Y + 16 * k], [X - 20 * k, Y + 16 * k]], `rgba(255,190,100,${0.28 * a})`); } } } };
  /** 一缕烟，底在 (x, y)；wind 往左歪多少 */
  const thread = (x, y, h, now, wind, a, c = '236,230,226') => { if (a < 0.02) return; const l = [], r = []; for (let n = 0; n <= 14; n++) { const u = n / 14, X = x + Math.sin(u * 7 - now * 1.6 + x) * 5 * u - wind * u * u * 190, Y = y - h * u * (1 - wind * 0.55 * u), w = 2 + u * 11; l.push([X - w, Y - wind * w * 0.5]); r.unshift([X + w, Y + wind * w * 0.5]); } const q = g.createLinearGradient(0, y, 0, y - h * (1 - wind * 0.5)); q.addColorStop(0, `rgba(${c},${0.62 * a})`); q.addColorStop(1, `rgba(${c},0)`); poly([...l, ...r], q); };
  const HILLS = [{ sky: 'day', sun: [90, 50, 14], hills: ['#a8a088', '#94886e'], plain: '#c2b07c', top: '#c49a6c', side: '#8f6a50' }, { sky: 'noon', sun: [70, 24, 15], hills: ['#c0a488', '#ab8c70'], plain: '#d6bc8c', top: '#b8805c', side: '#845644' }, { sky: 'dusk', sun: [60, 140, 16], hills: ['#8c5068', '#704058'], plain: '#a8705a', top: '#8a5650', side: '#5c343c' }];
  /** 山顶：左边是断崖，看得见山下的营地；右边一排七座坛。p.t 第几座山，n 筑好几座，fire 火，wind 风 */
  const summit = (v, now, p, mid) => { const H = HILLS[Math.round(p.t)]; sky(H.sky, v, now, { sun: H.sun, hills: H.hills, y: 192 }); lens(v, 0.6, () => { flat(206, H.plain); if (p.t > 0.5 && p.t < 1.5) { for (let n = 0; n < 9; n++) tent(-150 + n * 17, 226 + (n % 2) * 5, 0.11 + (n % 3) * 0.02, 0, '#5b4450', '#3d3038'); } else camp(now, 224, 210, p.lit ?? 0); }); lens(v, 1, () => { poly([[-40, 460], [30, 330], [52, 268], [66, 246], [240, 240], [1900, 234], [1900, 1100], [-120, 1100]], H.top); poly([[-40, 460], [30, 330], [52, 268], [66, 246], [72, 284], [60, 350], [30, 460]], H.side); grit(246, 'rgba(70,40,34,.24)');
    for (let i = 6; i >= 0; i--) { const x = 246 + i * 43, on = cl(p.n - i); if (on < 0.05) continue; put(x, 243, 1, () => { g.scale(1, on); S.altar(0, 0, 0.62, now + i, 0); }); const f = cl(p.fire * 7 - i); if (f > 0.05) { if (on > 0.9) blaze(x, 222, 17, 20 * f, now + i * 3); thread(x, 208, 190, now + i, p.wind, f); } } mid(H); }); };
  const princes = (o = {}) => { for (const [w, x] of [['prince', 384], ['prince2', 420], ['moabite', 456]]) person(w, x, 262, { face: -1, ...o }); };
  const hill = ({ now, p }) => { const v = cam(p, now); summit(v, now, p, () => {
    if (p.carry > 0.05 && p.n < 6.8) for (let i = 0; i < 4; i++) folk(200 + i * 62 + Math.sin(now * 0.6 + i) * 20, 266 + (i % 2) * 5, 0.92, i + 1, { step: now * 4.4 + i, load: 1, face: i % 2 ? -1 : 1, bend: 0.08 });
    if (p.n > 6.5) princes({ nod: 0.05 });
    const pw = Math.sin(now * 0.9), kx = p.kx + p.pace * pw * 34, ks = p.pace > 0.3 ? kx * 0.13 : gait('k', kx), kf = p.pace > 0.3 ? (Math.cos(now * 0.9) > 0 ? 1 : -1) : p.kf >= 0 ? 1 : -1, r = p.rage, hs = p.hush, j = Math.sin(now * 7) * 3 * r;
    person('balak', kx, 262, { face: kf, step: ks, lean: 0.12 * r + 0.1 * hs, nod: p.pace > 0.3 ? 0.3 : p.peb > 0.5 ? 0.35 : 0, h1: r > 0.3 ? [34, -88 + j] : hs > 0.3 ? [33, -66 + Math.sin(now * 3) * 3] : p.peb > 0.5 ? [22, -54 + Math.sin(now * 2) * 1.6] : p.pace > 0.3 ? [16, -88] : undefined, h2: r > 0.3 ? [30, -56 - j] : hs > 0.3 ? [31, -56 - Math.sin(now * 3) * 3] : p.peb > 0.5 ? [20, -49 - Math.sin(now * 2) * 1.6] : undefined, breath: Math.sin(now * 2) * 0.7 });
    if (p.peb > 0.5) put(kx + kf * 24, 262 - 59 + Math.sin(now * 2) * 1.6, 1, () => poly([[-5, 2], [-4, -3], [1, -5], [5, -1], [4, 3]], '#8c7a6e'), now * 1.4);
    const bs = gait('b', p.bx), sg = p.sing; person('balaam', p.bx, 262, { face: p.bf >= 0 ? 1 : -1, step: bs, nod: -0.16 * sg, h1: sg > 0.05 ? [lerp(8, 33, sg), lerp(-42, -86 + Math.sin(now * 1.4) * 4, sg)] : undefined, h2: sg > 0.05 ? [lerp(-5, -26, sg), lerp(-40, -72 - Math.sin(now * 1.4) * 4, sg)] : undefined, breath: Math.sin(now * 1.5) * (0.7 + sg) }); }); };

  const bare = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: null, hills: ['#a8a088', '#94886e'], y: 214 }); lens(v, 0.6, () => { flat(226, '#c2b07c'); poly([[300, 250], [330, 212], [420, 206], [560, 250]], '#a88a68'); for (let i = 0; i < 7; i++) { box(338 + i * 12, 204, 7, 6, '#8c7a6a', 1); thread(341 + i * 12, 203, 90, now + i, 0.15, 0.9); } }); lens(v, 1, () => { poly([[-300, 460], [20, 330], [96, 262], [150, 244], [250, 242], [306, 262], [400, 340], [700, 460]], '#b89068'); poly([[250, 242], [306, 262], [400, 340], [700, 460], [340, 460], [280, 330]], '#92704f'); rock(126, 256, 0.6, '#a08468', '#806850'); above(204, 224, p.beam, now); const s = p.show * (1 - p.beam * 0.4); const bx = lerp(40, 204, p.up), st = gait('u', bx), by = bx < 96 ? lerp(330, 262, (bx - 20) / 76) : bx < 150 ? lerp(262, 246, (bx - 96) / 54) : 246; person('balaam', bx, by + 1, { face: 1, step: st, nod: -0.3 * p.beam, h1: [lerp(8, 36, s), lerp(-42, -70, s)], breath: Math.sin(now * 1.5) * 0.7 }); }); };

  const journey = ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 110, 15], hills: null }); lens(v, 0.3, () => { for (let n = 0; n < 9; n++) { const x = -260 + n * 110, h = 70 + RN[n] * 60; poly([[x - 90, 220], [x, 210 - h], [x + 96, 220]], n % 2 ? '#8f6a8a' : '#9f7894'); poly([[x, 210 - h], [x + 14, 216 - h + 18], [x + 96, 220], [x + 30, 220]], '#7a5878'); poly([[x - 14, 210 - h + 13], [x, 210 - h], [x + 13, 210 - h + 13], [x, 210 - h + 18]], '#f0e2dc'); } }); lens(v, 1, () => { flat(220, '#cfa27c'); for (let n = 0; n < 26; n++) { const x = -500 + fr(RN[n] + now * 0.025) * 1400; limb([[x, 228 + RN[n + 50] * 66], [x + 18, 228 + RN[n + 50] * 66]], 'rgba(120,70,50,.25)', 2); } riding(206, 260, now, { face: -1, go: 1, ears: 0.2, k: 1.35 }); camel(60, 252, 0.95, now, { go: 1, face: -1 }); poly([[40, 188], [80, 188], [84, 212], [36, 212]], '#8c3f5a'); person('prince', 62, 197, { face: -1, sit: 1, seat: 30 }); const s = now * 4.6; folk(312, 262, 0.94, 4, { face: -1, step: s }); folk(346, 264, 0.94, 5, { face: -1, step: s + 2 }); }); };

  const dust = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { sun: [250, 126, 18], hills: ['#a8707a', '#8f5a68'] }); lens(v, 1, () => { flat(214, '#b98060'); camp(now, 222, 900); for (let n = 0; n < 5; n++) folk(60 + n * 74 + RN[n] * 20, 256 + (n % 2) * 6, 0.6, n, { step: now * 4 + n, face: n % 2 ? 1 : -1 }); sheep(330, 262, 0.9, now); sheep(300, 268, 0.9, now, '#e6dcc6', -1); for (let r = 0; r < 4; r++) for (let n = 0; n < 7; n++) { const x = -300 + fr(RN[r * 7 + n] + now * (0.02 + r * 0.008)) * 1000; oval(x, 210 + r * 22, 110, 13, `rgba(255,214,160,${0.1 + r * 0.02})`); } for (let n = 0; n < 130; n++) { const u = fr(RN[n] + now * (0.02 + RN[n + 130] * 0.03)), x = -160 + u * 720, y = 60 + RN[n + 260] * 220 + Math.sin(now + n) * 8; oval(x, y, 0.8 + RN[n + 300] * 1.5, 0.8 + RN[n + 300] * 1.5, `rgba(255,236,196,${0.75 * Math.sin(Math.PI * u)})`); } }); };

  const oldman = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { sun: [100, 150, 18], hills: ['#8c5a70', '#734860'] }); lens(v, 1, () => { flat(222, '#a87058'); tent(330, 250, 1.7, 0.8, '#5a4450', '#43343f'); poly([[140, 262], [150, 250], [246, 250], [256, 262]], '#8c4f4a'); limb([[146, 256], [250, 256]], '#d8a860', 2); person('elder', 206, 258, { face: -1, sit: 1, seat: 14, lean: 0.06, nod: 0.12 + Math.sin(now * 0.8) * 0.03, h1: [20, -20], h2: [17, -20], breath: Math.sin(now * 1.2) * 0.9 }); person('child', 148, 264, { k: 0.58, sit: 1, seat: 12, h1: [20, -30], nod: -0.1 }); person('woman', 260, 256, { face: -1, k: 0.96, nod: 0.18, h1: [30, -66] }); S.jar(300, 260, 0.7); }); };

  const climb = ({ now, p }) => { const v = cam(p, now); sky('noon', v, now, { sun: [80, 26, 15], hills: ['#c0a488', '#ab8c70'], y: 226 }); const yAt = (x) => 300 - cl((x + 80) / 560, -2, 1.2) * 130; lens(v, 1, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 520; x += 20) q.push([x, yAt(x) + Math.sin(x * 0.05) * 1.5]); q.push([1900, 150], [1900, 1100]); poly(q, '#b8805c'); for (let n = 0; n < 24; n++) { const x = -300 + n * 40, y = yAt(x) + 26 + RN[n] * 70; limb([[x, y], [x + 22, y - 5]], 'rgba(90,50,40,.3)', 2.4); } const mv = now * 4.4, put1 = (x, f) => f(x, yAt(x) + 5); put1(330, (x, y) => person('balak', x, y, { step: mv, lean: 0.22, h1: [34, -84] })); put1(270, (x, y) => person('balaam', x, y, { step: mv + 1, lean: 0.18 })); put1(214, (x, y) => person('prince', x, y, { step: mv + 2, lean: 0.16 })); for (let i = 0; i < 6; i++) put1(160 - i * 46, (x, y) => folk(x, y, 0.94, i, { step: mv + i * 1.7, load: 1, bend: 0.2 })); }); };

  const recall = ({ now, p }) => { const v = cam(p, now); wash(['#5a3a3c', '#8a5a48'], -60, 240); lens(v, 0.8, () => { for (const x of [-150, 6, 180, 366, 520]) { box(x, 20, 22, 220, '#7a4a42'); box(x - 5, 20, 32, 9, '#e0b060'); } box(40, 70, 100, 170, '#e8b080'); }); lens(v, 1, () => { flat(236, '#a8765a'); poly([[250, 252], [258, 238], [386, 238], [398, 252]], '#8c5444'); box(318, 170, 36, 68, '#6b3440', 4); limb([[318, 172], [354, 172]], '#f0b451', 4); box(300, 212, 40, 28, '#7a3f4a', 3); const b = p.back; person('balak', 314, 240, { face: -1, sit: 1, seat: 28, lean: 0.1, h1: [33, -86 + Math.sin(now * 5) * 4 * b], h2: [18, -44] }); const x = 190 - Math.sin(ramp(b, 0, 1) * Math.PI) * 120, s = gait('m', x); person('prince2', x, 256, { face: b > 0.5 ? 1 : -1, step: s, h1: [26, -54], h2: [22, -50] }); limb([[x + (b > 0.5 ? 1 : -1) * 18, 200], [x + (b > 0.5 ? 1 : -1) * 36, 197]], '#e9d6a8', 7); }); };

  /** 野牛，头朝右，两只大角 */
  const wildOx = (x, y, k, c, h) => put(x, y, k, () => {
    const d = '#a8683c', q = (pts, f) => { g.beginPath(); g.moveTo(...pts[0]); for (const s of pts.slice(1)) g.quadraticCurveTo(...s); g.closePath(); g.fillStyle = f; g.fill(); };
    for (const u of [-28, 30]) limb([[u, -36], [u + 2, -18], [u, -3]], d, 7); limb([[-49, -62], [-58, -44], [-55, -22]], c, 3); oval(-55, -19, 3.4, 6, d);
    q([[-50, -58], [-52, -74, -30, -74], [-8, -72, 10, -82], [30, -90, 44, -72], [52, -56, 46, -40], [38, -26, 18, -32], [-8, -28, -30, -32], [-50, -34, -50, -58]], c);
    for (const u of [-38, 20]) limb([[u, -40], [u + 1, -20], [u - 1, -3]], c, 8.5); for (const u of [-39, 19, -28, 30]) box(u - 4, -4, 9, 5, '#5a3a2a');
    q([[50, -76], [54, -100, 40, -106], [64, -100, 62, -74]], '#e8d6a8'); poly([[36, -76], [60, -80], [70, -68], [80, -48], [76, -40], [64, -42], [44, -50]], c); poly([[73, -56], [80, -48], [76, -40], [67, -42]], d); poly([[46, -72], [30, -76], [34, -66], [46, -65]], d); q([[56, -76], [82, -84, 78, -108], [92, -84, 64, -70]], h);
  });
  const wild = ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: null }); lens(v, 0.4, () => { glow(270, 120, 260, 0.8, '255,232,170'); poly([[-120, 220], [-40, 110], [44, 220]], '#a87a6a'); poly([[-40, 110], [44, 220], [-10, 220]], '#8a5f56'); poly([[20, 220], [74, 146], [130, 220]], '#a87a6a'); poly([[74, 146], [130, 220], [92, 220]], '#8a5f56'); wildOx(262, 226, 1.35, '#dba068', '#fff4d0'); glow(368, 74, 60, 0.5 + 0.1 * Math.sin(now * 2), '255,248,214'); }); lens(v, 1, () => { flat(222, '#c99a72'); for (let r = 0; r < 3; r++) for (let n = 0; n < 22 - r * 5; n++) { const k = 0.3 + r * 0.16; folk(-160 + fr((n + RN[n + r * 30] * 0.5) / (22 - r * 5) + now * 0.008) * 720, 232 + r * 17, k, n + r, { step: now * 5 + n }); } S.dust(266, now, 0.16); }); };

  const purse = ({ now, p }) => { const v = cam(p, now); sky('noon', v, now, { sun: [70, 24, 15], hills: ['#c0a488', '#ab8c70'] }); lens(v, 1, () => { flat(222, '#b8805c'); grit(230); person('balaam', 170, 262, { face: -1, nod: -0.14, h1: [31, -86 + Math.sin(now * 1.4) * 4], h2: [-24, -74] }); person('moabite', 248, 262, { face: -1, nod: 0.35, h1: [24, -52], h2: [22, -49] }); put(222, 208, 1, () => { glow(0, -6, 34, 0.6); poly([[-15, 4], [-11, -8], [11, -8], [15, 4], [0, 9]], '#a8433f'); for (let n = 0; n < 8; n++) oval(-9 + n * 2.6, -8 - RN[n] * 4, 3.4, 2.6, n % 3 ? '#f0b84a' : '#e6e6e0'); }); person('prince', 296, 260, { face: -1 }); }); };

  /** 狮子，头朝左；rise 0 卧着 → 1 站起来；mane 公狮 */
  const lion = (x, y, k, rise, mane, now, c = '#f0b45a', d = '#d08a3a') => put(x, y, k, () => { const h = lerp(16, 44, rise), t = Math.sin(now * 1.4) * 5; limb([[40, -h - 2], [62, -h + 6 + t], [70, -h - 12 + t]], c, 4.6); oval(71, -h - 15 + t, 5, 6, d); for (const [u, q] of [[30, d], [-22, d], [38, c], [-30, c]]) limb(rise > 0.3 ? [[u, -h], [u + 2, -h * 0.5], [u - 3, -3], [u - 9, -3]] : [[u, -h], [u - 6, -4], [u - 24, -3]], q, 9); oval(4, -h - 4, 43, 15, c); oval(-28, -h - 6, 18, 17, c); if (mane) { oval(-42, -h - 20, 24, 25, d); } oval(-48, -h - 22, 13, 13, c); oval(-58, -h - 17, 8, 6.4, c); oval(-64, -h - 19, 2.6, 2, '#6b3a24'); oval(-42, -h - 34, 4.6, 5, c); });
  const lions = ({ now, p }) => { const v = cam(p, now), d = p.day; sky('day', v, now, { sun: [90, 50, 14], hills: ['#a8a088', '#94886e'] }); lens(v, 0.8, () => { flat(210, '#c9b27c'); glow(210, 190, 260, 0.5 * p.rise * (1 - d * 0.5), '255,214,130'); lion(90, 232, 1.35, ramp(p.rise, 0.3, 1), 1, now + 2, mix('#e8a850', '#dccca0', d * 0.6), mix('#b8702c', '#c0a878', d * 0.6)); lion(250, 236, 1.7, p.rise, 0, now, mix('#f0b45a', '#e2d6ac', d * 0.6), mix('#d08a3a', '#cdb888', d * 0.6)); }); lens(v, 1, () => { poly([[-1500, 232], [1900, 228], [1900, 1100], [-1500, 1100]], '#bfa56c'); camp(now, 236, 900); if (d > 0.02) { for (let c = 0; c < 4; c++) thread(60 + c * 90, 240 + (c % 2) * 14, 80, now + c, 0.08, d); for (const [x, s] of [[0, 1], [26, 1.4]]) { const q = Math.sin(now * 0.5 + x * 0.004) * 70; person('child', 210 + q + x * Math.sign(Math.cos(now * 0.5 + x * 0.004) || 1), 268, { k: 0.42, face: Math.cos(now * 0.5) > 0 ? 1 : -1, step: now * 9 * s, h1: [26, -70] }); } sheep(120, 270, 0.7, now); sheep(96, 274, 0.7, now, '#e6dcc6', -1, 1); sheep(300, 272, 0.7, now, '#f2ead9', 1, 1); folk(330, 270, 0.46, 2); } }); };

  const three = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { sun: [60, 150, 14], hills: ['#8c5068', '#704058'], y: 214 }); lens(v, 1, () => { flat(236, '#6f4450'); for (const [x, h, k, n0, c, d] of [[60, 120, 0.7, 0, '#8a5660', '#6b404e'], [196, 146, 0.85, 1, '#7d4a50', '#5c343c'], [344, 176, 1, 2, '#6b3c44', '#4c2a34']]) { const y = 262 - h * 0.6; poly([[x - 130 * k, 300], [x - 60 * k, y + 14], [x - 46 * k, y], [x + 46 * k, y], [x + 62 * k, y + 16], [x + 130 * k, 300]], c); poly([[x + 46 * k, y], [x + 62 * k, y + 16], [x + 130 * k, 300], [x + 50 * k, 300]], d); for (let i = 0; i < 7; i++) { const X = x - 38 * k + i * 12.6 * k, a = n0 === 2 ? cl(p.on * 7 - i) : 1; if (a < 0.03) continue; box(X - 3.4 * k, y - 7 * k * a, 6.8 * k, 7 * k * a, '#a08c78', 1); if (n0 === 2) blaze(X, y - 6 * k, 5 * k, 10 * a, now + i); else oval(X, y - 8 * k, 1.8, 1.8, '#c2502c'); thread(X, y - 10 * k, n0 === 2 ? 110 : 60, now + i, 0.1, a * (n0 === 2 ? 0.8 : 0.35)); } } poly([[-1500, 300], [1900, 296], [1900, 1100], [-1500, 1100]], '#4c2a34'); }); };

  return { h1: hill, h1wait: hill, h1sing: hill, h1low: hill, bare, bareGo: bare, journey, dust, oldman, climb, h2: hill, h2wait: hill, h2sing: hill, h2sing2: hill, recall, wild, purse, lion: lions, home: lions, h2end: hill, h2dusk: hill, h3: hill, three, h3end: hill };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
